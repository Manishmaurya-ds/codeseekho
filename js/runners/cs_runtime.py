"""Runs a learner's program inside Pyodide (or plain CPython in our tests).

Every program starts as if Python had just been opened: settings that an earlier program changed for everybody
(logging, warnings, chart styles, number formats, folder, files ...) are put back first. The module also handles
input() from the Input box, shows errors with a short traceback, collects charts as PNG images, the drawing made
with our turtle module and the files a program has written.
"""
import atexit
import ast
import base64
import builtins
import copy
import importlib
import importlib.util
import io
import json
import linecache
import os
import re
import shutil
import sys
import time
import traceback

os.environ.setdefault("MPLBACKEND", "AGG")

import warnings  # noqa: E402

FILENAME = "main.py"
IN_BROWSER = sys.platform == "emscripten" or os.environ.get("CS_BROWSER") == "1"  # the second one: our tests
MARK = "\x1e"  # around a table or page that display() sends to the site between the printed lines


def _site_warnings():
    """Python's own rules, plus: notes about the browser set-up are not about the learner's program."""
    warnings.resetwarnings()
    if not sys.warnoptions:
        for kind in (ResourceWarning, ImportWarning, PendingDeprecationWarning, DeprecationWarning):
            warnings.filterwarnings("ignore", category=kind)
        warnings.filterwarnings("default", category=DeprecationWarning, module="__main__")
    warnings.filterwarnings("ignore", message=r"[\s\S]*(non-interactive|non-GUI backend)")
    warnings.filterwarnings("ignore", message=r"The [xy] parameter as float was deprecated")
    warnings.filterwarnings("ignore", message=r"\s*Pyarrow will become a required dependency|pandas only supports SQLAlchemy")


_site_warnings()

if IN_BROWSER:
    os.environ.setdefault("SEABORN_DATA", "/lib/seaborn-data")
_ENV0, _PATH0, _DEPTH0 = dict(os.environ), list(sys.path), sys.getrecursionlimit()
_TIME0 = {k: getattr(time, k) for k in ("time", "time_ns", "perf_counter", "perf_counter_ns", "monotonic", "monotonic_ns", "sleep")}
_HOME = os.environ.get("CS_HOME") or ("/home/learner" if IN_BROWSER else None)  # programs run in this empty folder


def display(*things):
    """Like in Jupyter: shows a table (DataFrame), a chart or any other value."""
    for x in things:
        html = getattr(x, "_repr_html_", None)
        text = html() if callable(html) else None
        if text is None:
            print(x if isinstance(x, str) else repr(x))
        else:
            sys.stdout.write(MARK + json.dumps({"html": text}) + MARK + "\n")


builtins.display = display
_BUILTINS0 = dict(vars(builtins))


def _restore(module, saved):
    for k, v in saved.items():
        if getattr(module, k, None) is not v:
            setattr(module, k, v)


def _fresh(keep_files=False):
    """Undo what an earlier program changed for the whole of Python."""
    _undo_changes()
    for k in [k for k in vars(builtins) if k not in _BUILTINS0 and k != "_"]:
        delattr(builtins, k)
    _restore(builtins, _BUILTINS0)
    _restore(time, _TIME0)
    _Clock.ahead = 0.0
    sys.settrace(None)
    sys.setprofile(None)
    sys.setrecursionlimit(_DEPTH0)
    sys.excepthook, sys.displayhook = sys.__excepthook__, sys.__displayhook__
    sys.argv[:] = [FILENAME]
    if os.environ != _ENV0:
        os.environ.clear()
        os.environ.update(_ENV0)
    if _HOME:
        os.makedirs(_HOME, exist_ok=True)
        os.environ["HOME"] = _HOME
        os.chdir(_HOME)
        if not keep_files:
            for name in os.listdir(_HOME):
                full = os.path.join(_HOME, name)
                shutil.rmtree(full, ignore_errors=True) if os.path.isdir(full) and not os.path.islink(full) else os.remove(full)
        # Modules that the learner wrote are read again; an edited file must not be taken from memory.
        for name, mod in list(sys.modules.items()):
            if str(getattr(mod, "__file__", None) or "").startswith(_HOME + "/"):
                del sys.modules[name]
        importlib.invalidate_caches()
        linecache.clearcache()
    sys.path[:] = ([_HOME] if _HOME else []) + _PATH0
    _site_warnings()
    m = sys.modules
    for name in ("cs_web", "cs_gui"):  # the app or window of an earlier program is closed
        if name in m:
            m[name]._now["app"] = None
    for name in [k for k in m if k.partition(".")[0] == "tkinter"]:  # our stand-in; other libraries must not find it
        del m[name]
    if "logging" in m:
        lg = m["logging"]
        lg.disable(lg.NOTSET)
        lg.captureWarnings(False)
        lg.raiseExceptions = True
        root = lg.getLogger()
        for log in [root] + [x for x in lg.Logger.manager.loggerDict.values() if isinstance(x, lg.Logger)]:
            for old in [h for h in log.handlers if not isinstance(h, lg.NullHandler)]:
                log.removeHandler(old)
                old.close()
            log.filters.clear()
            log.setLevel(lg.WARNING if log is root else lg.NOTSET)
            log.propagate, log.disabled = True, False
    if "random" in m:
        m["random"].seed()
    if "decimal" in m:
        d = m["decimal"]
        d.setcontext(d.Context(prec=28, rounding=d.ROUND_HALF_EVEN, traps=[d.InvalidOperation, d.DivisionByZero, d.Overflow]))
    if "locale" in m:
        try:
            m["locale"].setlocale(m["locale"].LC_ALL, "C" if IN_BROWSER else "")
        except Exception:  # noqa: BLE001
            pass
    np = m.get("numpy")
    if np is not None and hasattr(np, "set_printoptions"):
        np.set_printoptions(precision=8, threshold=1000, edgeitems=3, linewidth=75, suppress=False, nanstr="nan", infstr="inf",
                            sign="-", floatmode="maxprec", formatter=None)
        np.seterr(divide="warn", over="warn", under="ignore", invalid="warn")
        np.random.seed()
    with warnings.catch_warnings():
        warnings.simplefilter("ignore")
        pd = m.get("pandas")
        if pd is not None and hasattr(pd, "reset_option"):
            pd.reset_option("display")
        mpl = m.get("matplotlib")
        if mpl is not None and hasattr(mpl, "rcdefaults"):
            mpl.rcdefaults()
            if "matplotlib.pyplot" in m:
                m["matplotlib.pyplot"].close("all")
                if pd is not None:
                    pd.reset_option("plotting")
        sk = m.get("sklearn")
        if sk is not None and hasattr(sk, "set_config"):
            sk.set_config(assume_finite=False, working_memory=1024, print_changed_only=True, display="diagram", transform_output="default")


class _Clock:
    """Time that a program slept without anybody having to wait (asyncio.sleep in the browser)."""

    ahead = 0.0

    @classmethod
    def skip(cls, seconds):
        if cls.ahead == 0.0:
            real = _TIME0
            time.time = lambda: real["time"]() + cls.ahead
            time.monotonic = lambda: real["monotonic"]() + cls.ahead
            time.perf_counter = lambda: real["perf_counter"]() + cls.ahead
            time.time_ns = lambda: real["time_ns"]() + int(cls.ahead * 1e9)
            time.monotonic_ns = lambda: real["monotonic_ns"]() + int(cls.ahead * 1e9)
            time.perf_counter_ns = lambda: real["perf_counter_ns"]() + int(cls.ahead * 1e9)
        cls.ahead += seconds


def _asyncio_ready():
    """asyncio.run() with the real asyncio, but with an event loop that needs no sockets and no threads.

    Nothing can arrive from outside, so when every task sleeps, the clock jumps to the next one that wakes up.
    """
    import asyncio
    from asyncio import base_events, runners

    if getattr(asyncio, "_cs_ready", False):
        return
    asyncio._cs_ready = True

    class Selector:
        def select(self, timeout):
            if timeout is None:
                raise RuntimeError("Every task waits for something that never comes (deadlock).")
            if timeout > 0:
                _Clock.skip(timeout)
            return []

        def get_map(self):
            return {}

        def close(self):
            pass

    class Loop(base_events.BaseEventLoop):
        def __init__(self):
            super().__init__()
            self._selector = Selector()

        def time(self):
            return time.monotonic()

        def _process_events(self, events):
            pass

        def _write_to_self(self):
            pass

        def run_in_executor(self, executor, func, *args):  # no threads here: do it at once
            fut = self.create_future()
            try:
                fut.set_result(func(*args))
            except Exception as exc:  # noqa: BLE001
                fut.set_exception(exc)
            return fut

        async def shutdown_default_executor(self, timeout=None):
            pass

    Loop.__name__ = Loop.__qualname__ = "PracticeEventLoop"

    def run(main, *, debug=None, loop_factory=None):
        old = asyncio.events._get_running_loop()
        if isinstance(old, Loop):
            main.close()
            raise RuntimeError("asyncio.run() cannot be called from a running event loop")
        asyncio._set_running_loop(None)  # the browser's own loop
        try:
            with runners.Runner(debug=debug, loop_factory=loop_factory or Loop) as runner:
                return runner.run(main)
        finally:
            asyncio._set_running_loop(old)

    asyncio.run = run
    asyncio.new_event_loop = asyncio.events.new_event_loop = Loop


def _hashes_ready():
    """hashlib.pbkdf2_hmac and scrypt, which the browser's Python leaves out."""
    import hashlib

    if not hasattr(hashlib, "pbkdf2_hmac"):
        def pbkdf2_hmac(hash_name, password, salt, iterations, dklen=None):
            if iterations < 1:
                raise ValueError("iteration value must be great than 0.")
            size = hashlib.new(hash_name).digest_size
            dklen = size if dklen is None else dklen
            if dklen < 1:
                raise ValueError("key length must be greater than 0.")
            block = hashlib.new(hash_name).block_size
            key = bytes(password) if len(password) <= block else hashlib.new(hash_name, password).digest()
            key = key.ljust(block, b"\0")
            inner, outer = hashlib.new(hash_name, bytes(b ^ 0x36 for b in key)), hashlib.new(hash_name, bytes(b ^ 0x5C for b in key))

            def prf(data):
                i, o = inner.copy(), outer.copy()
                i.update(data)
                o.update(i.digest())
                return o.digest()

            out = b""
            for n in range(1, -(-dklen // size) + 1):
                u = prf(bytes(salt) + n.to_bytes(4, "big"))
                total = int.from_bytes(u, "big")
                for _ in range(iterations - 1):
                    u = prf(u)
                    total ^= int.from_bytes(u, "big")
                out += total.to_bytes(size, "big")
            return out[:dklen]

        hashlib.pbkdf2_hmac = pbkdf2_hmac
    if not hasattr(hashlib, "scrypt"):
        def scrypt(password, *, salt, n, r, p, maxmem=0, dklen=64):
            from cryptography.hazmat.primitives.kdf.scrypt import Scrypt

            return Scrypt(salt=bytes(salt), length=dklen, n=n, r=r, p=p).derive(bytes(password))

        hashlib.scrypt = scrypt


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
        fig.savefig(buf, format="png", dpi=144, bbox_inches="tight")
        images.append(base64.b64encode(buf.getvalue()).decode())
    mpl.close("all")
    return images


_given = {}  # the files that the exercise puts into the folder: a check starts every run with them again


def _write_files(files):
    for name, text in (files or {}).items():
        folder = os.path.dirname(name)
        if folder:
            os.makedirs(folder, exist_ok=True)
        if isinstance(text, dict) and "sqlite" in text:  # a database file made from SQL text
            import sqlite3

            if os.path.exists(name):
                os.remove(name)
            db = sqlite3.connect(name)
            db.executescript(text["sqlite"])
            db.commit()
            db.close()
            continue
        if isinstance(text, dict):  # {"b64": "..."}: a file that is not text
            text = base64.b64decode(text["b64"])
        with open(name, "wb") as f:
            f.write(text if isinstance(text, bytes) else str(text).encode("utf-8"))


def _pools_ready():
    """The browser cannot start threads: the pools of concurrent.futures do every job at once, one after the other."""
    from concurrent import futures

    if getattr(futures, "_cs_ready", False):
        return
    futures._cs_ready = True

    def submit(self, fn, /, *args, **kwargs):
        if self._shutdown:
            raise RuntimeError("cannot schedule new futures after shutdown")
        f = futures.Future()
        f.set_running_or_notify_cancel()
        try:
            f.set_result(fn(*args, **kwargs))
        except BaseException as exc:  # noqa: BLE001 - result() raises it again
            f.set_exception(exc)
        return f

    futures.ThreadPoolExecutor.submit = submit

    class ProcessPoolExecutor(futures.ThreadPoolExecutor):
        pass

    futures.ProcessPoolExecutor = ProcessPoolExecutor


def _lazy_files_ready():
    """The browser's Polars was built without the part that reads files lazily: read the file, then go on lazily."""
    try:
        import polars as pl
    except ImportError:
        return
    if getattr(pl.scan_csv, "__name__", "") == "scan_csv":
        for kind in ("csv", "parquet", "ndjson"):
            read = getattr(pl, f"read_{kind}")
            setattr(pl, f"scan_{kind}", lambda source, _read=read, **k: _read(source, **k).lazy())


_notes = []  # for the tests of the course
_changed = []  # (module, name, was it there, its value): what the last program changed in a library


def _undo_changes():
    while _changed:
        mod, name, had, value = _changed.pop()
        if had:
            setattr(mod, name, value)
        elif hasattr(mod, name):
            delattr(mod, name)


def _note_changes(code):
    """`plt.title = "Sales"` is a usual slip. The libraries stay loaded, so without this all later charts would be broken, too."""
    if "=" not in code or not re.search(r"^\s*(import|from)\s", code, re.M):
        return
    try:
        nodes = list(ast.walk(ast.parse(code)))
    except (SyntaxError, ValueError, RecursionError):
        return
    names = {}
    for n in nodes:
        if isinstance(n, ast.Import):
            for a in n.names:
                names[a.asname or a.name.split(".")[0]] = a.name if a.asname else a.name.split(".")[0]
        elif isinstance(n, ast.ImportFrom) and n.module and not n.level:
            for a in n.names:
                names[a.asname or a.name] = f"{n.module}.{a.name}"
    for n in nodes:
        if not isinstance(n, ast.Attribute) or isinstance(n.ctx, ast.Load):
            continue
        way, v = [], n.value
        while isinstance(v, ast.Attribute):
            way.insert(0, v.attr)
            v = v.value
        if not isinstance(v, ast.Name) or v.id not in names:
            continue
        try:
            mod = importlib.import_module(".".join([names[v.id], *way]))
        except Exception:  # noqa: BLE001 - a class or an object, not a module
            continue
        if not str(getattr(mod, "__file__", None) or "").startswith(str(_HOME) + "/"):
            _changed.append((mod, n.attr, hasattr(mod, n.attr), getattr(mod, n.attr, None)))


def _exec_main(code, extra=None):
    """Runs code as the module __main__ (so pickle, doctest and unittest find its classes and functions)."""
    _undo_changes()
    _note_changes(code)
    main = type(sys)("__main__")
    main.__file__ = FILENAME
    main.__dict__.update(extra or {})
    sys.modules["__main__"] = main
    exec(compile(code, FILENAME, "exec"), main.__dict__)
    return main.__dict__


def _databases_fresh(text):
    """Our own modules behind psycopg2, mysql.connector, web servers: every program finds them as new."""
    for word, name in (("psycopg", "cs_pg"), ("mysql", "cs_mysql"), ("MySQL", "cs_mysql"), ("tkinter", "cs_gui")):
        if word in text and importlib.util.find_spec(name):
            importlib.import_module(name).fresh()
    if importlib.util.find_spec("cs_web") and re.search(r"flask|fastapi|django|starlette|wsgi|asgi|http\.server", text):
        web = importlib.import_module("cs_web")
        web.fresh()
        web.patch(text)


def _turtle_sleep(seconds):
    mod = sys.modules.get("turtle")
    if mod is not None and hasattr(mod, "_ops"):
        mod._ops.append(["sleep", min(float(seconds), 5)])


def _seaborn_steady(text):
    """Seaborn's error bars and scattered points use random samples: the same program shall always give the same chart."""
    if not re.search(r"^\s*(?:import|from)\s+seaborn\b", text, re.M):
        return
    try:
        import numpy
        from seaborn import _statistics, algorithms
    except ImportError:
        return
    numpy.random.seed(0)
    real = algorithms.bootstrap
    if not hasattr(real, "steady"):
        def bootstrap(*args, **kwargs):
            if kwargs.get("seed") is None:
                kwargs["seed"] = 0
            return real(*args, **kwargs)

        bootstrap.steady = True
        algorithms.bootstrap = _statistics.bootstrap = bootstrap


def _make_rerun(code):
    """For checks: run the learner's code again with some variables changed and return what it printed.

    rerun(age=70) replaces the first line that assigns `age` with `age = 70`, so a check can try many values.
    """

    def rerun(_input=None, _files=None, _argv=None, **values):
        """_input: what the user "types" (a list or a newline-separated string), read silently, one item per input()."""
        lines = code.splitlines()
        env = {}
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
        old_out, old_in, old_stdin, old_main, old_argv = sys.stdout, builtins.input, sys.stdin, sys.modules.get("__main__"), sys.argv[:]
        sys.stdout = _Limited(buf)
        answers = [] if _input is None else (_input.splitlines() if isinstance(_input, str) else [str(v) for v in _input])

        def _silent_input(prompt=""):
            if not answers:
                raise EOFError("input() needs a value. Type it in the Input box above the Run button, one answer per line.")
            return answers.pop(0)

        builtins.input = _silent_input
        sys.stdin = io.StringIO("".join(a + "\n" for a in answers))
        if _argv is not None:
            sys.argv[1:] = [str(a) for a in _argv]
        _write_files(_files)
        _databases_fresh(code)
        try:
            _exec_main("\n".join(lines), env)
        except SystemExit:
            pass
        finally:
            sys.stdout, builtins.input, sys.stdin, sys.argv[:] = old_out, old_in, old_stdin, old_argv
            sys.modules["__main__"] = old_main
        # Trailing spaces at line ends (from print(x, end=" ")) are invisible, so they never fail a check.
        return "\n".join(line.rstrip() for line in buf.getvalue().strip().splitlines())

    return rerun


def _loosen():
    """Takes long chains of the learner's objects apart, one by one.

    The browser's Python breaks down when it has to throw away a linked list with thousands of nodes in one go.
    """
    import gc

    mine = [o for o in gc.get_objects() if type(o).__module__ == "__main__" and not isinstance(o, type)]
    if len(mine) > 1500:
        for o in mine:
            try:
                o.__dict__.clear()
            except AttributeError:
                for name in ("next", "prev", "left", "right"):
                    try:
                        setattr(o, name, None)
                    except AttributeError:
                        pass


def _unlink(head):
    """The same for one linked list: no node holds the next one any more."""
    while head is not None and hasattr(head, "next"):
        head.next, head = None, head.next


def _seen_files():
    """Name -> (size, time) of everything in the learner's folder."""
    out = {}
    if _HOME:
        for folder, dirs, names in os.walk(_HOME):
            dirs[:] = [d for d in dirs if d != "__pycache__"]
            for n in names:
                full = os.path.join(folder, n)
                st = os.stat(full)
                out[os.path.relpath(full, _HOME)] = (st.st_size, st.st_mtime_ns)
    return out


def _new_files(before, most=12, size=3_000_000):
    """The files the program wrote, for the list with download buttons below the output."""
    out = []
    for name, info in sorted(_seen_files().items()):
        if before.get(name) == info or len(out) >= most:
            continue
        item = {"name": name, "size": info[0]}
        if info[0] <= size:
            with open(os.path.join(_HOME, name), "rb") as f:
                item["b64"] = base64.b64encode(f.read()).decode()
        out.append(item)
    return out


def run(code, stdin="", test=None, sol=None, files=None, argv=None, keep=False, lang="en"):
    """Run code; return dict(ok, error, images, turtle, files, test_ok, test_error). Output goes to sys.stdout.

    test: Python code of the check; sol: the model answer (for checks that compare with it); files, argv: what the
    program finds in its folder and in sys.argv; keep: leave files of earlier programs (the Practice page).
    """
    files = files.to_py() if hasattr(files, "to_py") else files
    argv = argv.to_py() if hasattr(argv, "to_py") else argv
    result = {"ok": True, "error": None, "images": [], "turtle": None, "files": [], "app": None, "test_ok": None,
              "test_error": None, "too_much": False}
    real_main = sys.modules.get("__main__")
    _notes.clear()
    _fresh(keep)
    _given.clear()
    _given.update(files or {})
    _write_files(files)
    sys.argv[1:] = [str(a) for a in argv or []]
    both = f"{code}\n{test or ''}\n{sol or ''}"
    if IN_BROWSER and re.search(r"\basync(io)?\b|fastapi|starlette|httpx|django", both):
        _asyncio_ready()
    if IN_BROWSER and any(w in both for w in ("pbkdf2", "scrypt", "password_hash")):
        _hashes_ready()
    if IN_BROWSER and "concurrent" in both and "futures" in both:
        _pools_ready()
    if IN_BROWSER and re.search(r"\bscan_(csv|parquet|ndjson)\b", both):
        _lazy_files_ready()
    _databases_fresh(both)
    _seaborn_steady(both)
    before = _seen_files()
    real_input, real_stdin, real_stdout, real_stderr = builtins.input, sys.stdin, sys.stdout, sys.stderr
    sys.stdout = _Limited(real_stdout)
    builtins.input = _make_input(stdin.splitlines() if stdin else [])
    sys.stdin = io.StringIO((stdin or "") + ("\n" if stdin and not stdin.endswith("\n") else ""))  # for sys.stdin.readline()
    turtle_mod = sys.modules.get("turtle")
    if turtle_mod is not None and hasattr(turtle_mod, "_reset_all"):
        turtle_mod._reset_all()
    if IN_BROWSER and re.search(r"^\s*(?:import|from)\s+turtle\b", code, re.M):
        time.sleep = _turtle_sleep  # the drawing is shown after the program: the pauses belong into the film
    linecache.cache[FILENAME] = (len(code), None, code.splitlines(True), FILENAME)  # so tracebacks show the line
    ns, at_end, real_register = {}, [], atexit.register

    def register(func, *args, **kwargs):  # what the program wants to do at its end; libraries keep their own
        f = getattr(func, "__func__", func)
        mine = getattr(f, "__module__", "__main__") in ("__main__", "builtins", None)
        return (at_end.append((func, args, kwargs)), func)[1] if mine else real_register(func, *args, **kwargs)

    atexit.register = register
    try:
        try:
            ns = _exec_main(code)
        finally:
            while at_end:
                func, args, kwargs = at_end.pop()
                func(*args, **kwargs)
    except SystemExit as exc:
        ns = sys.modules["__main__"].__dict__
        if exc.code not in (None, 0) and not isinstance(exc.code, int):
            print(exc.code, file=sys.stderr)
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
        atexit.register = real_register
        builtins.input, sys.stdin = real_input, real_stdin
        sys.stdout, sys.stderr = real_stdout, real_stderr
    sys.stdout.flush()
    sys.stderr.flush()
    if test and result["ok"]:
        sys.stdout = _Limited(real_stdout)
        ns["rerun"] = _make_rerun(code)
        ns["check_fn"], ns["check_cls"], ns["check_io"] = _make_checks(ns, code)
        if re.match(r"\s*auto\(", test):
            import cs_checks

            cs_checks.LANG = lang
            ns["auto"] = cs_checks.make(ns, code, sol, sys.modules[__name__])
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
            sys.stdout, sys.stderr = real_stdout, real_stderr
    try:
        result["images"] = _figures()
    except BaseException:  # noqa: BLE001
        pass
    turtle_mod = sys.modules.get("turtle")
    if turtle_mod is not None and hasattr(turtle_mod, "_export"):
        result["turtle"] = turtle_mod._export()
        if not test and result["ok"]:
            result["app"] = turtle_mod._live()
    if not test:
        result["files"] = _new_files(before)
        for name in ("cs_web", "cs_gui"):
            if name in sys.modules and result["app"] is None:
                result["app"] = sys.modules[name].found(ns)
    if real_main is not None:
        sys.modules["__main__"] = real_main
    if IN_BROWSER:
        _loosen()
    if _notes:
        result["notes"] = list(_notes)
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
            chains = [v for i, kind in enumerate(args_in or "") if i < len(args) and kind in "LCK" for v in (args[i] if kind == "K" else [args[i]])]
            chains += [res] if out == "L" else list(res or []) if out == "K" else []
            if out == "L":
                res = list_values(res)
            elif out == "T":
                res = tree_values(res)
            elif out == "K":
                res = None if res is None else [list_values(h) for h in res]
            elif out == "I":
                res = _node_index(first, res)
            return res, args, chains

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
            res, args, chains = call(*_copy(a))
            if mutate is not None:
                res = args[mutate]
                if args_in and mutate < len(args_in) and args_in[mutate] == "L":
                    res = list_values(res)
            for head in chains:
                _unlink(head)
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
