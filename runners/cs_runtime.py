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

warnings.filterwarnings("ignore", message=".*non-interactive.*")  # plt.show() on the image backend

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
        sys.stdout = buf
        answers = [] if _input is None else (_input.splitlines() if isinstance(_input, str) else [str(v) for v in _input])

        def _silent_input(prompt=""):
            if not answers:
                raise EOFError("input() needs a value. Type it in the Input box above the Run button, one answer per line.")
            return answers.pop(0)

        builtins.input = _silent_input
        try:
            exec(compile("\n".join(lines), FILENAME, "exec"), env)
        finally:
            sys.stdout, builtins.input = old_out, old_in
        # Trailing spaces at line ends (from print(x, end=" ")) are invisible, so they never fail a check.
        return "\n".join(line.rstrip() for line in buf.getvalue().strip().splitlines())

    return rerun


def run(code, stdin="", test=None):
    """Run code; return dict(ok, error, images, turtle, test_ok, test_error). Output goes to sys.stdout."""
    result = {"ok": True, "error": None, "images": [], "turtle": None, "test_ok": None, "test_error": None}
    real_input = builtins.input
    builtins.input = _make_input(stdin.splitlines() if stdin else [])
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
        if isinstance(exc, SyntaxError):
            result["error"] = "".join(traceback.format_exception_only(type(exc), exc))
        else:
            result["error"] = _short_traceback(exc)
    finally:
        builtins.input = real_input
    sys.stdout.flush()
    if test and result["ok"]:
        ns["rerun"] = _make_rerun(code)
        try:
            exec(compile(test, "check.py", "exec"), ns)
            result["test_ok"] = True
        except AssertionError as exc:
            result["test_ok"] = False
            result["test_error"] = str(exc) or None
        except BaseException as exc:  # noqa: BLE001  - also SystemExit (e.g. argparse rejecting input)
            result["test_ok"] = False
            result["test_error"] = f"{type(exc).__name__}: {exc}"
    try:
        result["images"] = _figures()
    except Exception:  # noqa: BLE001
        pass
    turtle_mod = sys.modules.get("turtle")
    if turtle_mod is not None and hasattr(turtle_mod, "_export"):
        result["turtle"] = turtle_mod._export()
    return result
