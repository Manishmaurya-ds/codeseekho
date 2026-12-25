"""Runs a learner's program inside Pyodide (or plain CPython in our tests).

Handles input() from the Input box, catches errors with a short, friendly traceback, collects matplotlib
figures as PNG images and the drawing made with our browser turtle module.
"""
import base64
import builtins
import io
import linecache
import os
import re
import copy
import sys
import traceback

os.environ.setdefault("MPLBACKEND", "AGG")

import warnings  # noqa: E402

# Notes about the browser set-up, not about the learner's program: plt.show() on the image backend, pandas and pyarrow.
warnings.filterwarnings("ignore", message=r"[\s\S]*(non-interactive|non-GUI backend)")
warnings.filterwarnings("ignore", message=r"\s*Pyarrow will become a required dependency")

FILENAME = "main.py"


def _make_input(lines):
    queue = list(lines)

    def _input(prompt=""):
        print(prompt, end="")
        if not queue:
            print()
            raise EOFError("input() needs a value. Type it in the Input box above the Run button, one answer per line.")
        value = queue.pop(0)
        print(value)
        return value

    return _input


def _short_traceback(exc):
    """Only the frames from the learner's own code, plus the error line."""
    tb = traceback.extract_tb(exc.__traceback__)
    frames = [f for f in tb if f.filename == FILENAME]
    lines = ["Traceback (most recent call last):\n"]
    lines += traceback.format_list(frames)
    lines += traceback.format_exception_only(type(exc), exc)
    return "".join(lines)


MAX_LINES, MAX_CHARS = 10_000, 400_000


class TooMuchOutput(BaseException):
    """Raised by print when a program prints without end (usually an endless loop), so the page can't run full."""


class _Limited(io.TextIOBase):
    """Passes text on to another stream and stops the program after MAX_LINES lines or MAX_CHARS characters."""

    def __init__(self, inner):
        self._inner, self._lines, self._chars = inner, 0, 0

    def write(self, text):
        if self._lines > MAX_LINES or self._chars > MAX_CHARS:
            raise TooMuchOutput("the program printed too much. Is there an endless loop?")
        self._lines += text.count("\n")
        self._chars += len(text)
        return self._inner.write(text)

    def writable(self):
        return True

    def flush(self):
        self._inner.flush()

    def __getattr__(self, name):
        return getattr(self._inner, name)


def _figures():
    mpl = sys.modules.get("matplotlib.pyplot")
    if not mpl:
        return []
    images = []
    for num in mpl.get_fignums():
        fig = mpl.figure(num)
        buf = io.BytesIO()
        fig.savefig(buf, format="png", dpi=100, bbox_inches="tight")
        images.append(base64.b64encode(buf.getvalue()).decode())
    mpl.close("all")
    return images


def _make_rerun(code):
    """For checks: run the learner's code again with some variables changed and return what it printed.

    rerun(age=70) replaces the first line that assigns `age` with `age = 70`, so a check can try many values.
    """

    def rerun(_input=None, **values):
        """_input: what the user "types" (a list or a newline-separated string), read silently, one item per input()."""
        lines = code.splitlines()
        env = {"__name__": "__main__"}
        for name, value in values.items():
            pat = re.compile(rf"^(\s*){re.escape(name)}\s*=(?!=)")
            for i, line in enumerate(lines):
                m = pat.match(line)
                if m:
                    # The value is passed in directly (a private copy), so dates, sets and other objects work too.
                    try:
                        env[f"__cs_v_{name}"] = copy.deepcopy(value)
                    except Exception:
                        env[f"__cs_v_{name}"] = value
                    lines[i] = f"{m.group(1)}{name} = __cs_v_{name}"
                    break
            else:
                raise AssertionError(f"Keep the line that sets {name} (for example: {name} = ...).")
        buf = io.StringIO()
        old_out, old_in = sys.stdout, builtins.input
        sys.stdout = _Limited(buf)
        answers = [] if _input is None else (_input.splitlines() if isinstance(_input, str) else [str(v) for v in _input])

        def _silent_input(prompt=""):
            if not answers:
                raise EOFError("input() needs a value. Type it in the Input box above the Run button, one answer per line.")
            return answers.pop(0)

        builtins.input = _silent_input
        old_stdin = sys.stdin
        sys.stdin = io.StringIO("".join(a + "\n" for a in answers))
        try:
            exec(compile("\n".join(lines), FILENAME, "exec"), env)
        finally:
            sys.stdout, builtins.input, sys.stdin = old_out, old_in, old_stdin
        # Trailing spaces at line ends (from print(x, end=" ")) are invisible, so they never fail a check.
        return "\n".join(line.rstrip() for line in buf.getvalue().strip().splitlines())

    return rerun


def run(code, stdin="", test=None):
    """Run code; return dict(ok, error, images, turtle, test_ok, test_error). Output goes to sys.stdout."""
    result = {"ok": True, "error": None, "images": [], "turtle": None, "test_ok": None, "test_error": None,
              "too_much": False}
    real_input, real_stdin, real_stdout = builtins.input, sys.stdin, sys.stdout
    sys.stdout = _Limited(real_stdout)
    builtins.input = _make_input(stdin.splitlines() if stdin else [])
    sys.stdin = io.StringIO((stdin or "") + ("\n" if stdin and not stdin.endswith("\n") else ""))  # for sys.stdin.readline()
    turtle_mod = sys.modules.get("turtle")
    if turtle_mod is not None and hasattr(turtle_mod, "_reset_all"):
        turtle_mod._reset_all()
    ns = {"__name__": "__main__", "__file__": FILENAME}
    linecache.cache[FILENAME] = (len(code), None, code.splitlines(True), FILENAME)  # so tracebacks show the line
    try:
        exec(compile(code, FILENAME, "exec"), ns)
    except SystemExit:
        pass
    except BaseException as exc:  # noqa: BLE001  - show every error to the learner
        result["ok"] = False
        if isinstance(exc, TooMuchOutput):
            result["too_much"] = True
            result["error"] = f"Stopped: {exc}"
        elif isinstance(exc, SyntaxError):
            result["error"] = "".join(traceback.format_exception_only(type(exc), exc))
        else:
            result["error"] = _short_traceback(exc)
    finally:
        builtins.input, sys.stdin = real_input, real_stdin
        sys.stdout = real_stdout
    sys.stdout.flush()
    if test and result["ok"]:
        sys.stdout = _Limited(real_stdout)
        ns["rerun"] = _make_rerun(code)
        ns["check_fn"], ns["check_cls"], ns["check_io"] = _make_checks(ns, code)
        try:
            exec(compile(test, "check.py", "exec"), ns)
            result["test_ok"] = True
        except AssertionError as exc:
            result["test_ok"] = False
            result["test_error"] = str(exc) or None
        except BaseException as exc:  # noqa: BLE001  - also SystemExit (e.g. argparse rejecting input)
            result["test_ok"] = False
            result["test_error"] = f"{type(exc).__name__}: {exc}"
        finally:
            sys.stdout = real_stdout
    try:
        result["images"] = _figures()
    except Exception:  # noqa: BLE001
        pass
    turtle_mod = sys.modules.get("turtle")
    if turtle_mod is not None and hasattr(turtle_mod, "_export"):
        result["turtle"] = turtle_mod._export()
    return result


# ---------------------------------------------------------------------------------------------------------
# Checks for the DSA course. A test calls check_fn / check_cls / check_io; the learner's code is compared with
# a reference solution on worked examples, fixed cases and many random cases (a fixed seed, so it's repeatable).
# ---------------------------------------------------------------------------------------------------------
import random as _random  # noqa: E402
import time as _time  # noqa: E402


class _ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next


class _TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right


def _short(v, n=160):
    try:
        s = repr(v)
    except RecursionError:
        return "<a very deeply nested value>"
    return s if len(s) <= n else s[: n - 3] + "..."


def build_list(values, cls=None):
    """[1, 2, 3] → 1 -> 2 -> 3 (a linked list of ListNode); [] → None."""
    cls = cls or _ListNode
    head = None
    for v in reversed(list(values)):
        head = cls(v, head)
    return head


def list_values(head, limit=100000):
    out = []
    while head is not None and len(out) < limit:
        out.append(head.val)
        head = head.next
    if head is not None:
        raise AssertionError("Your linked list never ends (it has a cycle).")
    return out


def build_cycle_list(spec, cls=None):
    """[values, pos]: a linked list whose tail links back to node pos (pos = -1 means no cycle)."""
    values, pos = spec
    head = build_list(values, cls)
    if head is not None and pos is not None and pos >= 0:
        node, i, target, tail = head, 0, None, None
        while node is not None:
            if i == pos:
                target = node
            tail = node
            node = node.next
            i += 1
        tail.next = target
    return head


def _node_index(start, res):
    """Position of node res in the chain from start (cycles allowed); -1 for None."""
    if res is None:
        return -1
    node, i, seen = start, 0, set()
    while node is not None and id(node) not in seen:
        if node is res:
            return i
        seen.add(id(node))
        node = node.next
        i += 1
    return "<a node that is not in the input list>"


def build_tree(values, cls=None):
    """Level order with None for gaps: [1, 2, 3, None, 4] → a TreeNode tree."""
    cls = cls or _TreeNode
    values = list(values)
    if not values or values[0] is None:
        return None
    root = cls(values[0])
    queue, i = [root], 1
    while queue and i < len(values):
        node = queue.pop(0)
        if i < len(values) and values[i] is not None:
            node.left = cls(values[i])
            queue.append(node.left)
        i += 1
        if i < len(values) and values[i] is not None:
            node.right = cls(values[i])
            queue.append(node.right)
        i += 1
    return root


def tree_values(root):
    """A TreeNode tree → level-order list with None for gaps (trailing Nones removed)."""
    if root is None:
        return []
    out, queue, seen = [], [root], 0
    while queue:
        node = queue.pop(0)
        seen += 1
        if seen > 100000:
            raise AssertionError("Your tree has a loop.")
        if node is None:
            out.append(None)
            continue
        out.append(node.val)
        queue.append(node.left)
        queue.append(node.right)
    while out and out[-1] is None:
        out.pop()
    return out


def rand_list(R, n=None, lo=-20, hi=20, nmax=10):
    n = R.randint(0, nmax) if n is None else n
    return [R.randint(lo, hi) for _ in range(n)]


def rand_str(R, n=None, chars="abc", nmax=10):
    n = R.randint(0, nmax) if n is None else n
    return "".join(R.choice(chars) for _ in range(n))


def rand_tree(R, n=None, lo=-9, hi=9, nmax=9, bst=False):
    """A random binary tree as a level-order list; bst=True gives a valid BST with distinct values."""
    n = R.randint(0, nmax) if n is None else n
    if n == 0:
        return []
    vals = R.sample(range(lo, max(hi, lo + n) + 1), n) if bst else [R.randint(lo, hi) for _ in range(n)]
    root = _TreeNode(vals[0])
    for v in vals[1:]:
        node = root
        while True:
            go_left = (v < node.val) if bst else R.random() < 0.5
            nxt = node.left if go_left else node.right
            if nxt is None:
                if go_left:
                    node.left = _TreeNode(v)
                else:
                    node.right = _TreeNode(v)
                break
            node = nxt
    return tree_values(root)


def rand_graph(R, n=None, m=None, directed=False, nmax=7, weighted=False, wlo=1, whi=9, connected=False):
    """Returns (n, edges) with nodes 0..n-1 and no duplicate edges or self-loops."""
    n = R.randint(1, nmax) if n is None else n
    pairs = [(a, b) for a in range(n) for b in range(n) if a != b and (directed or a < b)]
    R.shuffle(pairs)
    chosen = []
    if connected and n > 1:
        order = list(range(n))
        R.shuffle(order)
        for i in range(1, n):
            a, b = order[R.randrange(i)], order[i]
            if not directed and a > b:
                a, b = b, a
            chosen.append((a, b))
    m = R.randint(0, len(pairs)) if m is None else min(m, len(pairs))
    for e in pairs:
        if len(chosen) >= m:
            break
        if e not in chosen and (directed or (e[1], e[0]) not in chosen):
            chosen.append(e)
    if weighted:
        chosen = [(a, b, R.randint(wlo, whi)) for a, b in chosen]
    return n, [list(e) for e in chosen]


_GEN_HELPERS = {"rand_list": rand_list, "rand_str": rand_str, "rand_tree": rand_tree, "rand_graph": rand_graph}


def _ref_ns(user_ns):
    env = {"__name__": "__ref__", "build_list": build_list, "list_values": list_values, "build_cycle_list": build_cycle_list,
           "build_tree": build_tree, "tree_values": tree_values}
    for k in ("ListNode", "TreeNode", "Node"):
        if k in user_ns:
            env[k] = user_ns[k]
    env.setdefault("ListNode", _ListNode)
    env.setdefault("TreeNode", _TreeNode)
    return env


def _must_raise(kind, call, label):
    """The reference raised an error of this kind here, so the learner's code must raise the same kind."""
    try:
        got = call()
    except Exception as exc:  # noqa: BLE001
        if type(exc).__name__ == kind:
            return
        raise AssertionError(f"{label} should raise {kind}, but it raised {type(exc).__name__}: {exc}") from None
    raise AssertionError(f"{label} should raise {kind}, but it returned {_short(got)}")


def _norm(v, mode):
    if mode == "sorted":
        return sorted(v, key=repr) if v is not None else v
    if mode == "deep":
        return sorted((sorted(x, key=repr) if isinstance(x, (list, tuple)) else x for x in v), key=repr) if v is not None else v
    if mode == "set":
        return set(map(lambda x: tuple(x) if isinstance(x, list) else x, v)) if v is not None else v
    if mode == "float":
        return None if v is None else round(float(v), 6)
    return v


def _make_checks(ns, code):
    def _source():
        return "".join(linecache.getlines(FILENAME)) or code

    def _forbid(words):
        src = _source()
        names = set()
        try:
            import tokenize
            for tok in tokenize.generate_tokens(io.StringIO(src).readline):
                if tok.type == tokenize.NAME:
                    names.add(tok.string)
        except Exception:  # noqa: BLE001 - fall back to plain text search
            names = None
        for w in words:
            # a plain word (like sorted or heapq) must not be used as a name; other patterns are searched as text
            hit = (w in names) if (w.isidentifier() and names is not None) else (w in src)
            if hit:
                raise AssertionError(f"Solve it without using {w} (that's the point of this exercise).")

    def _wrap(fn, args_in, out, env):
        lcls = env.get("ListNode", _ListNode)
        tcls = env.get("TreeNode", _TreeNode)

        def call(*args):
            args = list(args)
            for i, kind in enumerate(args_in or ""):
                if i < len(args):
                    if kind == "L":
                        args[i] = build_list(args[i], lcls)
                    elif kind == "T":
                        args[i] = build_tree(args[i], tcls)
                    elif kind == "C":
                        args[i] = build_cycle_list(args[i], lcls)
                    elif kind == "K":
                        args[i] = [build_list(v, lcls) for v in args[i]]
            first = args[0] if args else None
            res = fn(*args)
            if out == "L":
                res = list_values(res)
            elif out == "T":
                res = tree_values(res)
            elif out == "K":
                res = None if res is None else [list_values(h) for h in res]
            elif out == "I":
                res = _node_index(first, res)
            return res, args

        return call

    def check_fn(name, ref, cases=(), gen=None, n=25, mode="eq", one=False, args_in=None, out=None, mutate=None,
                 examples=(), forbid=(), big=None, limit=None, seed=7, bigref=None):
        if not callable(ns.get(name)):
            raise AssertionError(f"Define a function named {name}.")
        _forbid(forbid)
        renv = _ref_ns(ns)
        exec(compile(ref, "reference.py", "exec"), renv)
        user = _wrap(ns[name], args_in, out, ns)
        refc = _wrap(renv[name], args_in, out, renv)
        try:
            import inspect
            pnames = list(inspect.signature(renv[name]).parameters)
        except (TypeError, ValueError):
            pnames = []

        def show(a):
            if pnames and len(pnames) == len(a):
                return ", ".join(f"{p}={_short(v, 80)}" for p, v in zip(pnames, a))
            return ", ".join(_short(v, 80) for v in a)

        def _copy(a):
            try:
                return copy.deepcopy(list(a))
            except RecursionError:  # very deep test data: pass it as is
                return list(a)

        def result(call, a):
            res, args = call(*_copy(a))
            if mutate is not None:
                v = args[mutate]
                if args_in and mutate < len(args_in) and args_in[mutate] == "L":
                    v = list_values(v)
                return v
            return res

        custom = None
        if isinstance(mode, str) and mode.startswith("lambda"):
            custom = eval(mode, dict(_GEN_HELPERS, **{"sorted": sorted}))
        # worked examples: checked against the reference first (so the examples themselves are right)
        for expr in examples:
            for label, fn in (("reference", refc), ("your", user)):
                env = {name: (lambda *a, _f=fn: result(_f, a))}
                ok = eval(expr, env)
                if not ok:
                    if label == "reference":
                        raise AssertionError(f"[internal] example failed for the reference: {expr}")
                    raise AssertionError(f"Check failed: {expr}")
        allc = [((c,) if one else tuple(c)) for c in cases]
        if gen:
            R = _random.Random(seed)
            g = eval("lambda R: (" + gen + ")", dict(_GEN_HELPERS))
            for _ in range(n):
                c = g(R)
                allc.append((c,) if one else tuple(c))
        for a in allc:
            try:
                want = result(refc, a)
            except (ValueError, TypeError, IndexError, KeyError, ZeroDivisionError) as exc:  # must raise for this input
                _must_raise(type(exc).__name__, lambda: result(user, a), f"{name}({show(a)})")
                continue
            got = result(user, a)
            if custom is not None:
                ok = custom(got, want, _copy(a))
            else:
                ok = _norm(got, mode) == _norm(want, mode)
            if not ok:
                what = "left the input as" if mutate is not None else "returned"
                if custom is not None and not re.search(r"\bwant\b", mode.split(":", 1)[1]):  # many right answers: don't give one away
                    raise AssertionError(f"{name}({show(a)}) {what} {_short(got)}. That doesn't fulfil the task (several answers can be right).")
                raise AssertionError(f"{name}({show(a)}) {what} {_short(got)}, expected {_short(want)}")
        if big:
            R = _random.Random(seed + 1)
            a = eval("lambda R: (" + big + ")", dict(_GEN_HELPERS))(R)
            a = (a,) if one else tuple(a)
            bigc = refc
            if bigref:
                benv = _ref_ns(ns)
                exec(compile(bigref, "reference.py", "exec"), benv)
                bigc = _wrap(benv[name], args_in, out, benv)
            want = result(bigc, a)
            t = _time.perf_counter()
            got = result(user, a)
            spent = _time.perf_counter() - t
            if not (custom(got, want, list(a)) if custom else _norm(got, mode) == _norm(want, mode)):
                raise AssertionError(f"Wrong answer on a big input ({name} returned {_short(got, 60)}, expected {_short(want, 60)})")
            if limit and spent > limit:
                raise AssertionError(f"Correct but too slow on a big input ({spent:.2f}s). Use a faster method.")
        return True

    def check_cls(name, ref, ops=(), gen=None, n=15, seed=7, forbid=()):
        """ops: list of sequences [(ctor args...), ("method", args...), ...]; every method result is compared."""
        if not isinstance(ns.get(name), type):
            raise AssertionError(f"Define a class named {name}.")
        _forbid(forbid)
        renv = _ref_ns(ns)
        exec(compile(ref, "reference.py", "exec"), renv)
        seqs = [list(s) for s in ops]
        if gen:
            R = _random.Random(seed)
            g = eval("lambda R: (" + gen + ")", dict(_GEN_HELPERS))
            seqs += [list(g(R)) for _ in range(n)]
        for seq in seqs:
            ctor = tuple(seq[0]) if seq else ()
            mine, theirs = ns[name](*copy.deepcopy(ctor)), renv[name](*copy.deepcopy(ctor))
            done = [f"{name}({', '.join(map(_short, ctor))})"]
            for op in seq[1:]:
                meth, args = op[0], tuple(op[1:])
                call = f"{meth}({', '.join(_short(x, 40) for x in args)})"
                try:
                    want, err = getattr(theirs, meth)(*copy.deepcopy(args)), None
                except Exception as exc:  # noqa: BLE001 - this call is meant to raise
                    want, err = None, type(exc).__name__
                if not hasattr(mine, meth):
                    raise AssertionError(f"Your {name} class has no method {meth}().")
                if err:
                    _must_raise(err, lambda: getattr(mine, meth)(*copy.deepcopy(args)), f"After {' → '.join((done + [call])[-6:])}: {call}")
                    done.append(call)
                    continue
                got = getattr(mine, meth)(*copy.deepcopy(args))
                done.append(call)
                if got != want:
                    steps = " → ".join(done[-6:])
                    raise AssertionError(f"After {steps}: {call} returned {_short(got)}, expected {_short(want)}")
        return True

    def _run_prog(src, text):
        lines = text.splitlines()
        env = {"__name__": "__main__"}
        buf = io.StringIO()
        old_out, old_in = sys.stdout, builtins.input

        def _inp(prompt=""):
            if not lines:
                raise EOFError("no more input")
            return lines.pop(0)

        old_stdin = sys.stdin
        sys.stdout, builtins.input, sys.stdin = buf, _inp, io.StringIO("".join(l + "\n" for l in lines))
        try:
            exec(compile(src, "reference.py", "exec"), env)
        finally:
            sys.stdout, builtins.input, sys.stdin = old_out, old_in, old_stdin
        return "\n".join(l.rstrip() for l in buf.getvalue().strip().splitlines())

    def check_io(ref, inputs=(), gen=None, n=15, seed=7, forbid=()):
        """A program that reads input() and prints: run on many inputs and compare the printed output."""
        _forbid(forbid)
        rerun = ns["rerun"]
        allin = list(inputs)
        if gen:
            R = _random.Random(seed)
            g = eval("lambda R: (" + gen + ")", dict(_GEN_HELPERS))
            allin += [g(R) for _ in range(n)]
        for text in allin:
            want = _run_prog(ref, text)
            try:
                got = rerun(_input=text)
            except EOFError:
                raise AssertionError(f"Your program asked for more input than given. Input was:\n{text}")
            if got != want:
                if not text.strip():
                    raise AssertionError(f"You printed\n{got}\nbut the expected output is\n{want}")
                raise AssertionError(f"For the input\n{text}\nyou printed\n{got}\nbut the expected output is\n{want}")
        return True

    return check_fn, check_cls, check_io
