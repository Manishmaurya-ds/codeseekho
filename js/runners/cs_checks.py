"""Checks that compare the learner's program with the model answer: values, functions, printed text, files, charts.

A check is one line, for example  auto(f="total", c=["[1, 2]", "[]"])  or  auto(v=["mean"])  or  auto(plot=1).
The model answer runs here too, so both results come from the same Python with the same library versions.
"""
import copy
import datetime as _dt
import decimal
import enum
import fractions
import io
import itertools
import math
import numbers
import os
import re
import sys

LANG = "en"


def say(en, hi):
    return hi if LANG == "hi" else en


# ---------------------------------------------------------------- comparing two values
def short(v, n=170):
    pd = sys.modules.get("pandas")
    try:
        if pd is not None and hasattr(pd, "DataFrame") and isinstance(v, (pd.DataFrame, pd.Series)):
            text = v.to_string(max_rows=8, max_cols=8) if isinstance(v, pd.DataFrame) else v.to_string(max_rows=8)
            return "\n" + (text if len(text) < 700 else text[:700] + " ...")
        if type(v).__module__ == "numpy" and hasattr(v, "shape") and v.ndim:
            text = repr(v)
            return ("\n" if "\n" in text else "") + (text if len(text) < 500 else text[:500] + " ...")
        text = repr(v)
    except Exception as exc:  # noqa: BLE001 - a broken __repr__
        text = f"<{type(v).__name__}: {exc}>"
    return text if len(text) <= n else text[: n - 4] + " ..."


def kind(v):
    """The type in words that a beginner knows."""
    if v is None:
        return "None"
    names = {"str": say("a text (str)", "text (str)"), "int": say("a whole number (int)", "poora number (int)"),
             "float": say("a decimal number (float)", "decimal number (float)"), "bool": "True/False (bool)",
             "ndarray": say("a NumPy array", "NumPy array"), "list": say("a list", "list"), "tuple": say("a tuple", "tuple"),
             "dict": say("a dictionary", "dictionary"), "set": say("a set", "set")}
    return names.get(type(v).__name__, type(v).__name__)


def _isbool(v):
    return isinstance(v, bool) or type(v).__name__ in ("bool_", "bool") and type(v).__module__ == "numpy"


def _isnum(v):
    return isinstance(v, numbers.Number) and not _isbool(v)


def _close(a, b):
    if a == b:
        return True
    try:
        if a != a and b != b:
            return True
        if isinstance(a, complex) or isinstance(b, complex):
            return abs(complex(a) - complex(b)) <= 1e-9 + 1e-6 * abs(complex(b))
        return math.isclose(float(a), float(b), rel_tol=1e-6, abs_tol=1e-9)
    except (TypeError, ValueError, OverflowError):
        return False


def _missing(v):
    pd = sys.modules.get("pandas")
    if pd is None or not hasattr(pd, "NaT") or isinstance(v, (str, bytes, list, tuple, dict, set)):
        return False
    return v is pd.NaT or v is pd.NA


def diff(got, want, opt=""):  # noqa: C901
    """'' when both are the same, otherwise the reason in one sentence."""
    np, pd = sys.modules.get("numpy"), sys.modules.get("pandas")
    if want is got:
        return ""
    if want is None:
        return say(f"it is {short(got)}, but it should be None", f"ye {short(got)} hai, par None hona chahiye")
    if got is None:
        return say("it is None. Did you forget return?", "ye None hai. Kya return likhna bhool gaye?")
    if _missing(want) or _missing(got):
        return "" if _missing(want) and _missing(got) else _plain(got, want)
    if pd is not None and hasattr(pd, "DataFrame"):
        if isinstance(want, pd.DataFrame):
            return _diff_frame(got, want, opt, pd)
        if isinstance(want, pd.Series):
            return _diff_series(got, want, opt, pd)
        if isinstance(want, pd.Index):
            return diff(list(got), list(want), opt) if isinstance(got, pd.Index) else _types(got, want)
        if isinstance(want, (pd.Timestamp, pd.Timedelta, pd.Period, pd.Interval)):
            return "" if type(got) is type(want) and got == want else _plain(got, want)
        if isinstance(want, pd.api.extensions.ExtensionArray):
            return diff(list(got), list(want), opt) if type(got) is type(want) else _types(got, want)
    if np is not None and isinstance(want, np.ndarray):
        return _diff_array(got, want, opt, np)
    if _isbool(want):
        return "" if _isbool(got) and bool(got) == bool(want) else _plain(got, want)
    if isinstance(want, (decimal.Decimal, fractions.Fraction)):
        return "" if type(got) is type(want) and (got == want or got != got and want != want) else _plain(got, want)
    if _isnum(want):
        if not _isnum(got):
            return _types(got, want) if not _isbool(got) else _plain(got, want)
        return "" if _close(got, want) else _plain(got, want)
    if isinstance(want, enum.Enum):
        return "" if type(got).__name__ == type(want).__name__ and getattr(got, "name", 0) == want.name else _plain(got, want)
    if isinstance(want, str):
        return _diff_text(got, want) if isinstance(got, str) else _types(got, want)
    if isinstance(want, (bytes, bytearray, memoryview)):
        return "" if isinstance(got, (bytes, bytearray, memoryview)) and bytes(got) == bytes(want) else _plain(got, want)
    if isinstance(want, (list, tuple)):
        if not isinstance(got, list if isinstance(want, list) else tuple):
            return _types(got, want)
        if "set" in opt:
            return "" if not diff(sorted(got, key=repr), sorted(want, key=repr)) else _plain(got, want)
        if hasattr(want, "_fields") and getattr(got, "_fields", None) != want._fields:
            return say(f"its fields are {getattr(got, '_fields', 'missing')}, expected {want._fields}", f"iske fields {getattr(got, '_fields', 'nahi')} hain, hone chahiye {want._fields}")
        if len(got) != len(want):
            return say(f"it has {len(got)} items, expected {len(want)}:\n{short(got)}\ninstead of\n{short(want)}", f"isme {len(got)} items hain, hone chahiye {len(want)}:\n{short(got)}\nki jagah\n{short(want)}")
        for i, (a, b) in enumerate(zip(got, want)):
            d = diff(a, b, opt)
            if d:
                return _plain(got, want) if len(short(want)) < 120 and "\n" not in short(want) else f"item [{i}]: {d}"
        return ""
    if isinstance(want, dict):
        if not isinstance(got, dict):
            return _types(got, want)
        try:
            lost, extra = [k for k in want if k not in got], [k for k in got if k not in want]
        except TypeError:
            return _plain(got, want)
        if lost or extra:
            keys = {short(k, 40) for k in want}
            if lost and {short(k, 40) for k in got} == keys:  # keys of classes from two programs (enum members, dataclasses)
                return diff(list(got.values()), list(want.values()), opt)
            return (say(f"the key {short(lost[0], 60)} is missing in {short(got)}", f"key {short(lost[0], 60)} nahi hai: {short(got)}") if lost
                    else say(f"the key {short(extra[0], 60)} should not be there: {short(got)}", f"key {short(extra[0], 60)} nahi honi chahiye: {short(got)}"))
        if "order" in opt and list(got) != list(want):
            return say(f"the keys are in the order {short(list(got))}, expected {short(list(want))}", f"keys ka order {short(list(got))} hai, hona chahiye {short(list(want))}")
        for k in want:
            d = diff(got[k], want[k], opt)
            if d:
                return _plain(got, want) if len(short(want)) < 120 and "\n" not in short(want) else say(f"at the key {short(k, 60)}: {d}", f"key {short(k, 60)} par: {d}")
        return ""
    if isinstance(want, (set, frozenset)):
        if not isinstance(got, (set, frozenset)):
            return _types(got, want)
        return "" if got == want or sorted(map(repr, got)) == sorted(map(repr, want)) else _plain(got, want)
    if isinstance(want, (_dt.date, _dt.time, _dt.timedelta, _dt.tzinfo)):
        return "" if type(got) is type(want) and got == want else _plain(got, want)
    if isinstance(want, re.Match):
        return "" if isinstance(got, re.Match) and got.group() == want.group() and got.span() == want.span() else _plain(got, want)
    if isinstance(want, BaseException):
        return "" if type(got).__name__ == type(want).__name__ and str(got) == str(want) else _plain(got, want)
    if hasattr(want, "__next__"):
        if not hasattr(got, "__iter__") or isinstance(got, (str, list, tuple, dict, set)):
            return say(f"a generator or iterator was expected, you gave {kind(got)}", f"generator ya iterator chahiye tha, mila {kind(got)}")
        return diff(list(itertools.islice(got, 5000)), list(itertools.islice(want, 5000)), opt)
    if isinstance(want, type) or callable(want) and hasattr(want, "__name__"):
        return "" if callable(got) else _types(got, want)
    if hasattr(want, "toarray") and hasattr(want, "nnz"):
        return diff(got.toarray(), want.toarray(), opt) if hasattr(got, "toarray") else _types(got, want)
    if type(want).__module__.startswith("polars"):
        if type(got).__name__ != type(want).__name__:
            return _types(got, want)
        if hasattr(want, "collect"):
            got, want = got.collect(), want.collect()
        if not hasattr(want, "columns"):
            return diff(got.to_list(), want.to_list(), opt)
        if got.columns != want.columns:
            return say(f"the columns are {got.columns}, expected {want.columns}", f"columns {got.columns} hain, hone chahiye {want.columns}")
        for c in want.columns:
            d = diff(got[c].to_list(), want[c].to_list(), opt)
            if d:
                return say(f"column {c}: {d}", f"column {c}: {d}")
        return ""
    if type(want).__module__.startswith("altair"):
        return diff(*({k: v for k, v in c.to_dict().items() if k in ("mark", "encoding", "title", "transform", "layer", "hconcat", "vconcat", "width", "height")} for c in (got, want)), opt) if hasattr(got, "to_dict") else _types(got, want)
    if type(want).__module__.startswith("PIL"):
        if getattr(got, "size", None) != want.size or got.mode != want.mode:
            return say(f"the picture is {getattr(got, 'size', '?')} {getattr(got, 'mode', '')}, expected {want.size} {want.mode}", f"picture {getattr(got, 'size', '?')} {getattr(got, 'mode', '')} hai, honi chahiye {want.size} {want.mode}")
        a, b = got.tobytes(), want.tobytes()
        far = sum(1 for x, y in zip(a[:: max(1, len(a) // 20000)], b[:: max(1, len(b) // 20000)]) if abs(x - y) > 6)
        return "" if far < 40 else say("the picture looks different", "picture alag dikhti hai")
    if type(got).__name__ != type(want).__name__:
        return _types(got, want)
    if hasattr(want, "get_params") and callable(want.get_params):
        return diff({k: repr(v) for k, v in got.get_params().items()}, {k: repr(v) for k, v in want.get_params().items()}, opt)
    try:
        if got == want:
            return ""
    except Exception:  # noqa: BLE001
        pass
    if type(want).__repr__ is not object.__repr__:
        return "" if repr(got) == repr(want) else _plain(got, want)
    a, b = _state(got), _state(want)
    return "" if a is None else diff(a, b, opt)


def _state(obj):
    if hasattr(obj, "__dict__"):
        return dict(vars(obj))
    slots = [s for c in type(obj).__mro__ for s in ([c.__dict__["__slots__"]] if isinstance(c.__dict__.get("__slots__"), str) else c.__dict__.get("__slots__", ()))]
    return {s: getattr(obj, s, None) for s in slots} if slots else None


def _plain(got, want):
    a, b = short(got), short(want)
    if a == b:
        a, b = f"{a} ({kind(got)})", f"{b} ({kind(want)})"
    return say(f"it is {a}, expected {b}", f"ye {a} hai, hona chahiye {b}")


def _types(got, want):
    return say(f"it is {kind(got)}: {short(got, 90)}, but {kind(want)} was expected: {short(want, 90)}",
               f"ye {kind(got)} hai: {short(got, 90)}, par {kind(want)} chahiye tha: {short(want, 90)}")


def _diff_text(got, want):
    if got == want:
        return ""
    if "\n" not in want and "\n" not in got:
        if got.split() == want.split():
            return say(f"look at the spaces: {got!r} instead of {want!r}", f"spaces dekho: {got!r} ki jagah {want!r}")
        if got.lower() == want.lower():
            return say(f"look at the big and small letters: {got!r} instead of {want!r}", f"bade-chhote letters dekho: {got!r} ki jagah {want!r}")
        return _plain(got, want)
    for i, (x, y) in enumerate(itertools.zip_longest(got.split("\n"), want.split("\n"))):
        if x != y:
            if x is None:
                return say(f"line {i + 1} is missing: {y!r}", f"line {i + 1} nahi hai: {y!r}")
            if y is None:
                return say(f"line {i + 1} is too much: {x!r}", f"line {i + 1} zyada hai: {x!r}")
            return say(f"line {i + 1} is {x!r}, expected {y!r}", f"line {i + 1} {x!r} hai, honi chahiye {y!r}")
    return ""


_USUAL = {"int64", "float64", "bool", "complex128", "object", "datetime64[ns]"}


def _diff_array(got, want, opt, np):
    if not isinstance(got, np.ndarray):
        return diff(got, want.item(), opt) if want.ndim == 0 else _types(got, want)
    if got.shape != want.shape:
        return say(f"its shape is {got.shape}, expected {want.shape}. Yours: {short(got)}", f"iska shape {got.shape} hai, hona chahiye {want.shape}. Aapka: {short(got)}")
    if want.dtype.names:
        if got.dtype.names != want.dtype.names:
            return say(f"its fields are {got.dtype.names}, expected {want.dtype.names}", f"iske fields {got.dtype.names} hain, hone chahiye {want.dtype.names}")
        return "" if got.tolist() == want.tolist() else _plain(got, want)
    a, b = got.dtype, want.dtype
    text = b.kind in "US"
    if a.kind != b.kind and not {a.kind, b.kind} <= {"i", "u"} and not {a.kind, b.kind} <= {"U", "O", "T"} or (str(b) not in _USUAL and not text and b.kind not in "MmT" and a != b):
        return say(f"its dtype is {a}, expected {b}. Yours: {short(got)}", f"iska dtype {a} hai, hona chahiye {b}. Aapka: {short(got)}")
    if np.ma.isMaskedArray(want):
        if not np.ma.isMaskedArray(got):
            return say("a masked array was expected", "masked array chahiye tha")
        if not np.array_equal(np.ma.getmaskarray(got), np.ma.getmaskarray(want)):
            return say(f"the mask is different: {short(got)} instead of {short(want)}", f"mask alag hai: {short(got)} ki jagah {short(want)}")
        got, want = got.filled(0), want.filled(0)
    if b.kind in "fc" or a.kind in "fc":
        ok = bool(np.allclose(got, want, rtol=1e-6, atol=1e-9, equal_nan=True))
    elif b.kind == "O":
        ok = not any(diff(x, y, opt) for x, y in zip(got.ravel().tolist(), want.ravel().tolist()))
    else:
        ok = bool(np.array_equal(got, want)) or b.kind in "Mm" and bool(np.array_equal(got, want, equal_nan=True))
    if not ok and "set" in opt and want.ndim == 1:
        ok = not diff(np.sort(got), np.sort(want))
    return "" if ok else say(f"you have {short(got)} instead of {short(want)}", f"aapke paas {short(got)} hai, hona chahiye {short(want)}")


def _group(dtype):
    """Kinds of columns that count as the same."""
    s = str(dtype)
    if s in ("str", "string", "object") or s.startswith("string"):
        return "text"
    for name in ("int", "uint", "float", "bool"):
        if s.lower().startswith(name):
            return name.lstrip("u")
    return s.split("[")[0]


def _values(s):
    return [None if v is None or _missing(v) or not isinstance(v, (list, tuple, dict, set)) and isinstance(v, float) and v != v else v for v in s.tolist()]


def _index(ix):
    one = lambda v: str(v) if type(v).__name__ in ("Timestamp", "Period", "Interval", "Timedelta") else v.item() if hasattr(v, "item") else v  # noqa: E731
    return [tuple(one(x) for x in v) if isinstance(v, tuple) else one(v) for v in ix.tolist()]


def _diff_series(got, want, opt, pd):
    if not isinstance(got, pd.Series):
        if isinstance(got, pd.DataFrame) and got.shape[1] == 1:
            return say("it is a DataFrame with one column, but a Series was expected (one pair of brackets)", "ye ek column wala DataFrame hai, Series chahiye tha (ek hi bracket)")
        return _types(got, want)
    if len(got) != len(want):
        return say(f"it has {len(got)} rows, expected {len(want)}. Yours: {short(got)}\nExpected: {short(want)}", f"isme {len(got)} rows hain, hone chahiye {len(want)}. Aapka: {short(got)}\nHona chahiye: {short(want)}")
    if "noindex" not in opt and _index(got.index) != _index(want.index):
        if "set" in opt and sorted(map(repr, _index(got.index))) == sorted(map(repr, _index(want.index))):
            got = got.reindex(want.index)
        else:
            return say(f"the index is {short(_index(got.index))}, expected {short(_index(want.index))}", f"index {short(_index(got.index))} hai, hona chahiye {short(_index(want.index))}")
    if diff(_values(got), _values(want)):
        return say(f"you have {short(got)}\ninstead of {short(want)}", f"aapke paas {short(got)}\nhona chahiye {short(want)}")
    if _group(got.dtype) != _group(want.dtype) and "dtype" not in opt and len(want):
        return say(f"the type of the values is {got.dtype}, expected {want.dtype}", f"values ka type {got.dtype} hai, hona chahiye {want.dtype}")
    return ""


def _diff_frame(got, want, opt, pd):
    if not isinstance(got, pd.DataFrame):
        return _types(got, want)
    a, b = _index(got.columns), _index(want.columns)
    if a != b:
        if "cols" in opt and sorted(map(str, a)) == sorted(map(str, b)):
            got = got[want.columns]
        else:
            return say(f"the columns are {short(a)}, expected {short(b)}", f"columns {short(a)} hain, hone chahiye {short(b)}")
    if len(got) != len(want):
        return say(f"it has {len(got)} rows, expected {len(want)}. Yours: {short(got)}\nExpected: {short(want)}", f"isme {len(got)} rows hain, hone chahiye {len(want)}. Aapka: {short(got)}\nHona chahiye: {short(want)}")
    if "set" in opt:
        got, want = (x.sort_values(list(x.columns), key=lambda s: s.astype(str)).reset_index(drop=True) for x in (got, want))
    if "noindex" not in opt and _index(got.index) != _index(want.index):
        return say(f"the index (left side) is {short(_index(got.index))}, expected {short(_index(want.index))}", f"index (left side) {short(_index(got.index))} hai, hona chahiye {short(_index(want.index))}")
    for i, c in enumerate(b):
        x, y = got.iloc[:, i], want.iloc[:, i]
        if diff(_values(x), _values(y)):
            return say(f"the column {c!r} is different. Yours: {short(got)}\nExpected: {short(want)}", f"column {c!r} alag hai. Aapka: {short(got)}\nHona chahiye: {short(want)}")
        if _group(x.dtype) != _group(y.dtype) and "dtype" not in opt and len(want):
            return say(f"the column {c!r} has the type {x.dtype}, expected {y.dtype}", f"column {c!r} ka type {x.dtype} hai, hona chahiye {y.dtype}")
    return ""


# ---------------------------------------------------------------- running both programs
class _Quiet:
    """Collects what is printed inside a with block."""

    def __enter__(self):
        self.old, self.buf = sys.stdout, io.StringIO()
        sys.stdout = self.buf
        return self

    def __exit__(self, *exc):
        sys.stdout = self.old

    @property
    def text(self):
        return "\n".join(line.rstrip() for line in self.buf.getvalue().rstrip().splitlines())


def _copy(v):
    try:
        return copy.deepcopy(v)
    except Exception:  # noqa: BLE001
        return v


def _split(src):
    """'a = 1; a + 1' -> (compiled statements, compiled last expression)."""
    import ast

    tree = ast.parse(src)
    last = tree.body.pop() if tree.body and isinstance(tree.body[-1], ast.Expr) else None
    return (compile(tree, "check.py", "exec"), compile(ast.Expression(last.value), "check.py", "eval") if last else None)


_BINARY = (".png", ".jpg", ".jpeg", ".xlsx", ".pdf", ".docx", ".zip", ".gz", ".db", ".pkl", ".npy", ".npz", ".gif")


def _result(call):
    """(value, printed text, name of the error, message)"""
    with _Quiet() as q:
        try:
            value, err, msg = call(), None, ""
        except Exception as exc:  # noqa: BLE001
            value, err, msg = None, type(exc).__name__, str(exc)
    return value, q.text, err, msg


def _keep(result):
    """A result that is still there after the database has been started again."""
    value = result[0]
    return (list(itertools.islice(value, 5000)), *result[1:]) if hasattr(value, "__next__") else result


def make(ns, code, sol, rt):  # noqa: C901
    ref = {}
    # Both programs work with the same database. So first everything of the learner is tried, then the database
    # starts again, and then the model answer does the same.
    server = bool(re.search(r"psycopg|mysql|MySQLdb|sqlite3\.connect\((?!\s*['\"]:memory:)|create_engine\(\s*['\"](?!sqlite://['\"])", sol))

    def model():
        """The names of the model answer (it runs only once)."""
        if not ref:
            if server:
                rt._write_files(rt._given)
                rt._databases_fresh(sol)
            old = sys.modules.get("__main__")
            with _Quiet() as q:
                try:
                    ref.update(rt._exec_main(sol))
                finally:
                    sys.modules["__main__"] = old
            ref["__printed__"] = q.text
        return ref

    def compare(mine, theirs, label, opt):
        (got, out, err, msg), (want, out2, err2, _) = mine, theirs
        if err2:
            if os.environ.get("CS_BUILD"):  # only while the course is built: is the error of the model answer wanted?
                rt._notes.append(f"{err2}: {theirs[3]} in {label}")
                if err2 in ("NameError", "SyntaxError"):
                    raise AssertionError(f"THE CHECK IS WRONG: {label}: {err2}")
            if err == err2:
                return
            if err:
                raise AssertionError(say(f"{label} should raise {err2}, but it raised {err}: {msg}", f"{label} ko {err2} dena chahiye, par {err} aaya: {msg}"))
            raise AssertionError(say(f"{label} should raise {err2}, but it returned {short(got)}", f"{label} ko {err2} dena chahiye, par ye mila: {short(got)}"))
        if err:
            raise AssertionError(say(f"{label} stops with {err}: {msg}", f"{label} ruk gaya, {err}: {msg}"))
        if out2 and want is None:
            if _diff_text(out, out2):
                raise AssertionError(say(f"{label} prints\n{out or '(nothing)'}\nbut should print\n{out2}", f"{label} ye print karta hai\n{out or '(kuch nahi)'}\nprint hona chahiye\n{out2}"))
            return
        d = diff(got, want, opt)
        if d:
            raise AssertionError(f"{label}: {d}")

    def auto(f=None, c=(), mut=None, x=(), v=(), out=None, io=None, prog=None, plot=None, draw=None, files=(), use=(), no=(), opt="", pre="", http=None, gui=None):
        source(use, no)
        later = []

        def both(run, label, text=()):
            if server:
                later.append((_keep(run(ns)), run, label, text))
            else:
                judge(run(ns), run(model()), label, text)

        def judge(mine, theirs, label, text):
            try:
                compare(mine, theirs, label, opt)
            except AssertionError as exc:
                raise AssertionError((say(text[0], text[-1]) + "\n" if text else "") + str(exc)) from None

        if pre:
            exec(compile(pre, "check.py", "exec"), ns)
            if not server:
                exec(compile(pre, "check.py", "exec"), model())
        if f:
            if not callable(ns.get(f)):
                raise AssertionError(say(f"Write a function with the name {f}.", f"{f} naam ka function likho."))
            for args in c:
                run_args = compile(f"(lambda *a, **k: (a, k))({args})", "check.py", "eval")

                def one(env, run_args=run_args):
                    a, k = eval(run_args, env)
                    a = [_copy(y) for y in a]

                    def call():
                        r = env[f](*a, **k)
                        return a[mut] if mut is not None else r

                    return _result(call)

                both(one, f"{f}({args})" if len(args) < 160 else f"{f}({args[:150]} ...)")
        for item in x:
            src, *text = [item] if isinstance(item, str) else item
            stm, last = _split(src)

            def go(env, stm=stm, last=last):
                env = dict(env)
                exec(stm, env)
                return eval(last, env) if last else None

            both(lambda env, go=go: _result(lambda: go(env)), src if len(src) < 200 else src[:190] + " ...", text)
        if later:
            if pre:
                exec(compile(pre, "check.py", "exec"), model())
            for mine, run, label, text in later:
                judge(mine, _keep(run(model())), label, text)
        for name in v:
            if name not in ns:
                raise AssertionError(say(f"There is no variable with the name {name}.", f"{name} naam ka variable nahi hai."))
            d = diff(ns[name], model()[name], opt)
            if d:
                raise AssertionError(f"{name}: {d}")
        if out:
            d = _diff_text(ns["rerun"](), _clean(model()["__printed__"]))
            if d:
                raise AssertionError(say(f"Look at what your program prints: {d}", f"Dekho aapka program kya print karta hai: {d}"))
        for text in io or ():
            programs({"input": text})
        for given in prog or ():
            programs(given)
        for name in files:
            check_file(name)
        if plot:
            import cs_plots

            cs_plots.compare(sol, rt, say)
        if draw:
            import cs_draw

            cs_draw.compare(sol, rt, say, draw)
        if http:
            import cs_web

            cs_web.check(ns, None if isinstance(http, dict) else model(), http, say, diff)
        if gui:
            import cs_gui

            cs_gui.check(ns, code, sol, gui, say, rt)
        return True

    def _clean(text):
        return "\n".join(line.rstrip() for line in text.strip().splitlines())

    def programs(given):
        """Runs both programs with the same input, files and arguments and compares what they print."""
        text, own, argv = given.get("input"), given.get("files"), given.get("argv")
        found = {**rt._given, **(own or {})}
        rerun, model_run = ns["rerun"], rt._make_rerun(sol)
        setup = given.get("setup")

        def prepare():
            for n in [given.get("dbfile"), *given.get("made", ())]:  # what an earlier run made
                if n and n not in found and os.path.exists(n):
                    os.remove(n)
            if setup:
                exec(compile(setup, "check.py", "exec"), {"__name__": "check"})

        prepare()
        want = model_run(_input=text, _files=found, _argv=argv)
        after, table = _read(given.get("made", ())), _table(given)
        prepare()
        case = "".join([f"\nInput:\n{text}" if text else "", "".join(f"\n{n}: {b[:300]!r}" for n, b in (own or {}).items() if isinstance(b, str)), f"\nsys.argv[1:] = {argv}" if argv else ""])
        try:
            got = rerun(_input=text, _files=found, _argv=argv)
        except EOFError:
            raise AssertionError(say(f"Your program asks for more input than there is.{case}", f"Aapka program zyada input maangta hai.{case}")) from None
        except Exception as exc:  # noqa: BLE001
            raise AssertionError(say(f"With other data your program stops with {type(exc).__name__}: {exc}{case}", f"Doosre data ke saath program ruk gaya, {type(exc).__name__}: {exc}{case}")) from None
        if got != want:
            raise AssertionError(say(f"It should print\n{want}\nbut it prints\n{got or '(nothing)'}{case}", f"Print hona chahiye\n{want}\npar print hua\n{got or '(kuch nahi)'}{case}"))
        mine = _table(given)
        if mine != table:
            raise AssertionError(say(f"After your program the database is different. {given['sql']} gives\n{mine}\nbut it should give\n{table}{case}", f"Aapke program ke baad database alag hai. {given['sql']} deta hai\n{mine}\nhona chahiye\n{table}{case}"))
        for name, content in _read(given.get("made", ())).items():
            if content != after[name]:
                raise AssertionError(say(f"The file {name} is different.{case}", f"File {name} alag hai.{case}"))

    def _table(given):
        """The rows of a query after the program has ended (did it commit?)."""
        if not given.get("sql"):
            return None
        if given.get("dbfile"):
            import sqlite3

            db = sqlite3.connect(given["dbfile"])
            try:
                return "\n".join(map(str, db.execute(given["sql"]).fetchall()[:60]))
            except sqlite3.Error as exc:
                return str(exc)
            finally:
                db.close()
        if "cs_mysql" in sys.modules and "mysql" in sol.lower():
            return sys.modules["cs_mysql"].look(given["sql"])
        import cs_pg

        cs_pg._exec("ROLLBACK")
        r = cs_pg._exec(given["sql"])
        return r["error"]["message"] if r["error"] else "\n".join(str(tuple(row)) for row in r["results"][-1]["rows"][:60])

    def _read(names):
        out = {}
        for n in names:
            try:
                with open(n, "rb") as fh:
                    data = fh.read()
                    out[n] = data if n.lower().endswith(_BINARY) else data.replace(b"\r\n", b"\n")
            except OSError:
                out[n] = None
        return out

    def check_file(name):
        mine = _read([name])[name]
        if mine is None:
            raise AssertionError(say(f"Your program did not write a file with the name {name}.", f"Aapke program ne {name} naam ki file nahi banayi."))
        try:
            os.remove(name)
        except OSError:
            pass
        ref.clear()
        model()
        theirs = _read([name])[name]
        with open(name, "wb") as fh:
            fh.write(mine)
        if name.lower().endswith(_BINARY):
            if theirs is None or "matplotlib" in sol and not name.lower().endswith((".pdf", ".docx")):
                return
            try:
                d = _inside(name, mine, theirs)
            except AssertionError:
                raise
            except Exception as exc:  # noqa: BLE001
                d = say(f"it cannot be opened ({type(exc).__name__}: {exc})", f"nahi khulti ({type(exc).__name__}: {exc})")
            if d:
                raise AssertionError(f"{name}: {d}")
            return
        try:
            d = _diff_text(mine.decode("utf-8").rstrip("\n"), theirs.decode("utf-8").rstrip("\n"))
        except UnicodeDecodeError:
            d = "" if mine == theirs else say("the bytes are different", "bytes alag hain")
        if d:
            raise AssertionError(f"{name}: {d}")

    def _inside(name, mine, theirs):
        """Compares what is in two files of a kind that is not text (dates of the making and the arrangement do not count)."""
        import io

        kind = name.lower().rsplit(".", 1)[-1]

        def words(a, b, where):
            a, b = a.split(), b.split()
            lost, more = list(b), list(a)
            for w in a:
                if w in lost:
                    lost.remove(w)
                    more.remove(w)
            if lost:
                return say(f"{where}: “{' '.join(lost[:12])}” is missing", f"{where}: “{' '.join(lost[:12])}” nahi hai")
            return say(f"{where}: “{' '.join(more[:12])}” should not be there", f"{where}: “{' '.join(more[:12])}” nahi hona chahiye") if more else ""

        if kind == "pdf":
            import pypdf

            a, b = (pypdf.PdfReader(io.BytesIO(x)) for x in (mine, theirs))
            if b.is_encrypted != a.is_encrypted:
                return say(f"it should {'' if b.is_encrypted else 'not '}have a password", f"ispar password {'hona' if b.is_encrypted else 'nahi hona'} chahiye")
            if a.is_encrypted:
                return ""
            if len(a.pages) != len(b.pages):
                return say(f"it has {len(a.pages)} pages, expected {len(b.pages)}", f"isme {len(a.pages)} pages hain, chahiye {len(b.pages)}")
            for i, (p, q) in enumerate(zip(a.pages, b.pages), 1):
                if d := words(p.extract_text(), q.extract_text(), say(f"page {i}", f"page {i}")):
                    return d
                if [round(float(v)) for v in p.mediabox] != [round(float(v)) for v in q.mediabox]:
                    return say(f"page {i} has the size {[round(float(v)) for v in p.mediabox[2:]]}, expected {[round(float(v)) for v in q.mediabox[2:]]}", f"page {i} ka size {[round(float(v)) for v in p.mediabox[2:]]} hai, chahiye {[round(float(v)) for v in q.mediabox[2:]]}")
                if len(p.images) != len(q.images) or p.rotation != q.rotation:
                    return say(f"page {i} has {len(p.images)} pictures and the rotation {p.rotation}, expected {len(q.images)} and {q.rotation}", f"page {i} mein {len(p.images)} pictures aur rotation {p.rotation}, chahiye {len(q.images)} aur {q.rotation}")
            return ""
        if kind == "docx":
            import docx

            a, b = (docx.Document(io.BytesIO(x)) for x in (mine, theirs))
            for mark, get in (("paragraphs", lambda d: [(p.style.name, p.text) for p in d.paragraphs]), ("tables", lambda d: [[[c.text for c in r.cells] for r in t.rows] for t in d.tables]), ("bold", lambda d: [r.text for p in d.paragraphs for r in p.runs if r.bold]), ("pictures", lambda d: len(d.inline_shapes))):
                if d := diff(get(a), get(b), ""):
                    return f"{mark}: {d}"
            return ""
        if kind == "xlsx":
            import openpyxl

            a, b = (openpyxl.load_workbook(io.BytesIO(x)) for x in (mine, theirs))
            if a.sheetnames != b.sheetnames:
                return say(f"the sheets are {a.sheetnames}, expected {b.sheetnames}", f"sheets {a.sheetnames} hain, chahiye {b.sheetnames}")
            for x, y in zip(a.worksheets, b.worksheets):
                if d := diff([[c.value for c in r] for r in x.iter_rows()], [[c.value for c in r] for r in y.iter_rows()], ""):
                    return f"{x.title}: {d}"
                if len(x._charts) != len(y._charts):
                    return say(f"{x.title} has {len(x._charts)} charts, expected {len(y._charts)}", f"{x.title} mein {len(x._charts)} charts hain, chahiye {len(y._charts)}")
            return ""
        if kind == "zip":
            import zipfile

            a, b = ({n: z.read(n) for n in z.namelist() if not n.endswith("/")} for z in (zipfile.ZipFile(io.BytesIO(x)) for x in (mine, theirs)))
            if sorted(a) != sorted(b):
                return say(f"it contains {sorted(a)}, expected {sorted(b)}", f"isme {sorted(a)} hai, chahiye {sorted(b)}")
            return next((say(f"{n} in it is different", f"usme {n} alag hai") for n in a if a[n] != b[n]), "")
        if kind == "gz":
            import gzip

            return "" if gzip.decompress(mine) == gzip.decompress(theirs) else say("the content is different", "content alag hai")
        if kind in ("png", "jpg", "jpeg", "gif"):
            from PIL import Image, ImageChops

            a, b = (Image.open(io.BytesIO(x)) for x in (mine, theirs))
            if a.size != b.size:
                return say(f"the picture has the size {a.size}, expected {b.size}", f"picture ka size {a.size} hai, chahiye {b.size}")
            if getattr(a, "n_frames", 1) != getattr(b, "n_frames", 1):
                return say(f"it has {getattr(a, 'n_frames', 1)} pictures, expected {getattr(b, 'n_frames', 1)}", f"isme {getattr(a, 'n_frames', 1)} pictures hain, chahiye {getattr(b, 'n_frames', 1)}")
            gap = max(hi for _, hi in ImageChops.difference(a.convert("RGBA"), b.convert("RGBA")).getextrema())
            return say("the picture looks different", "picture alag dikhti hai") if gap > (24 if kind.startswith("j") else 8) else ""
        return ""

    def source(use, no):
        """use: patterns that must be in the program, no: patterns that must not be there: 'text' or ('regex', en, hi)."""
        if not use and not no:
            return
        import tokenize

        parts = []
        try:  # comments and texts do not count
            lines = iter([line + "\n" for line in code.splitlines()] + [""])
            for tok in tokenize.generate_tokens(lambda: next(lines, "")):
                if tok.type != tokenize.COMMENT:
                    parts.append(tok.string)
            words = " ".join(parts)
        except Exception:  # noqa: BLE001
            words = code
        plain = "\n".join(re.sub(r"^\s*#.*$", "", line) for line in code.splitlines())
        for wanted, rules in ((True, use), (False, no)):
            for rule in rules:
                pat, en, hi = rule if isinstance(rule, (list, tuple)) else (None, rule, rule)
                if pat is None:
                    hit = re.search(rf"(?<!\w){re.escape(rule)}(?!\w)" if re.fullmatch(r"\w+", rule) else re.escape(rule), words if re.fullmatch(r"\w+", rule) else plain)
                    en, hi = (f"Use {rule} here.", f"Yahan {rule} use karo.") if wanted else (f"Solve it without {rule}.", f"{rule} ke bina karo.")
                else:
                    hit = re.search(pat, plain)
                if bool(hit) != wanted:
                    raise AssertionError(say(en, hi))

    return auto
