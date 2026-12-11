// Python › Advanced Python › 3. Context managers: with, __enter__/__exit__, contextlib. Original lesson for CodeSeekho.
const c = String.raw;

export default {
  id: 'context-managers-in-depth',
  title: { en: 'Context managers: setup and cleanup with "with"', hi: 'Context managers: "with" se setup aur safaai' },
  blocks: [
    { en: `You've written \`with open("notes.txt") as f:\` many times. The \`with\` statement guarantees that **cleanup code always runs**, whether the block finishes normally, returns early, or crashes with an error. The file is closed no matter what.

An object that works with \`with\` is a **context manager**. It has two methods:

- \`__enter__(self)\`: runs at the start. Whatever it returns goes into the \`as\` variable.
- \`__exit__(self, exc_type, exc, tb)\`: runs at the end, **always**. If an error happened, the three arguments describe it (otherwise they're all \`None\`). Returning \`True\` swallows the error; returning \`False\`/\`None\` lets it continue.

The pattern "set something up, do work, always undo/clean up" is everywhere:

| Code | Setup → cleanup |
|---|---|
| \`with open(path) as f:\` | open → close the file |
| \`with sqlite3.connect("app.db") as conn:\` | start → commit, or roll back on error |
| \`with threading.Lock():\` | take the lock → release it |
| \`with torch.no_grad():\` | turn gradients off → turn them back on |
| \`with pytest.raises(ValueError):\` | expect an error → fail the test if none came |
| \`with tempfile.TemporaryDirectory() as d:\` | make a folder → delete it |`,
      hi: `Tum \`with open("notes.txt") as f:\` kai baar likh chuke ho. \`with\` statement guarantee deta hai ki **safaai ka code hamesha chalega**, chahe block normal khatam ho, jaldi return kare, ya error se crash ho. File har haal mein band hogi.

Jo object \`with\` ke saath chale wo **context manager** hai. Uske do methods hote hain:

- \`__enter__(self)\`: shuru mein chalta hai. Jo lautaye wo \`as\` variable mein jaata hai.
- \`__exit__(self, exc_type, exc, tb)\`: ant mein **hamesha** chalta hai. Error hua ho to teeno arguments use batate hain (warna sab \`None\`). \`True\` lautane se error nigal liya jaata hai; \`False\`/\`None\` use aage jaane deta hai.

"Kuch set karo, kaam karo, hamesha wapas karo/saaf karo" wala pattern har jagah hai:

| Code | Setup → safaai |
|---|---|
| \`with open(path) as f:\` | kholo → file band karo |
| \`with sqlite3.connect("app.db") as conn:\` | shuru → commit, ya error par roll back |
| \`with threading.Lock():\` | lock lo → chhodo |
| \`with torch.no_grad():\` | gradients band → wapas chalu |
| \`with pytest.raises(ValueError):\` | error ki ummeed → na aaye to test fail |
| \`with tempfile.TemporaryDirectory() as d:\` | folder banao → mitao |` },

    { h: { en: 'How with works', hi: 'with kaise kaam karta hai' } },
    { title: { en: 'Watching __enter__ and __exit__', hi: '__enter__ aur __exit__ ko dekhna' },
      code: c`class Announce:
    def __init__(self, name):
        self.name = name

    def __enter__(self):
        print("enter", self.name)
        return self.name.upper()

    def __exit__(self, exc_type, exc, tb):
        print("exit", self.name, "| error:", exc_type.__name__ if exc_type else None)
        return False


with Announce("db") as value:
    print("inside, got", value)

try:
    with Announce("api"):
        print("working...")
        raise ValueError("bad data")
except ValueError as e:
    print("caught outside:", e)` },
    { how: { en: `- **Line 14** \`with Announce("db") as value:\` creates the object, calls \`__enter__\`, and puts its return value ("DB") in \`value\`.
- **Lines 14–15** → enter db / inside, got DB / exit db | error: None.
- **Lines 18–20** an error happens inside the block. \`__exit__\` **still runs** and receives the error's type → enter api / working... / exit api | error: ValueError.
- **Line 11** returning False means "don't hide the error", so it continues to the outer \`except\` → caught outside: bad data.

In plain code, \`with\` is roughly: \`value = cm.__enter__()\`, then \`try:\` the block, \`finally:\` call \`cm.__exit__(...)\`.`,
      hi: `- **Line 14** \`with Announce("db") as value:\` object banata hai, \`__enter__\` bulata hai, aur uski return value ("DB") \`value\` mein rakhta hai.
- **Line 14–15** → enter db / inside, got DB / exit db | error: None.
- **Line 18–20** block ke andar error hota hai. \`__exit__\` **phir bhi chalta hai** aur error ka type paata hai → enter api / working... / exit api | error: ValueError.
- **Line 11** False lautane ka matlab "error mat chhupao", isliye wo bahar ke \`except\` tak jaata hai → caught outside: bad data.

Saade code mein \`with\` lagbhag ye hai: \`value = cm.__enter__()\`, phir block ko \`try:\` mein, \`finally:\` mein \`cm.__exit__(...)\` bulao.` } },

    { title: { en: 'A Timer and an error-ignoring context manager', hi: 'Timer aur error ignore karne wala context manager' },
      code: c`import time
from contextlib import suppress


class Timer:
    def __enter__(self):
        self.start = time.perf_counter()
        return self

    def __exit__(self, exc_type, exc, tb):
        self.elapsed = time.perf_counter() - self.start
        return False


class IgnoreErrors:
    def __init__(self, *types):
        self.types = types

    def __enter__(self):
        return self

    def __exit__(self, exc_type, exc, tb):
        if exc_type is not None and issubclass(exc_type, self.types):
            print("ignored", exc_type.__name__)
            return True
        return False


with Timer() as t:
    total = sum(range(1_000_000))
print(total, t.elapsed < 5)

with IgnoreErrors(KeyError, IndexError):
    {}["missing"]
print("still running")

with suppress(FileNotFoundError):
    open("no_such_file.txt")
print("no crash")` },
    { how: { en: `- **Lines 6–8** \`__enter__\` returns **self**, so \`as t\` gives us the Timer object; after the block we read \`t.elapsed\`.
- **Line 31** → 499999500000 True.
- **Lines 22–26** return True only for the error types we were given: that error is swallowed and the program continues after the \`with\` block.
- **Lines 33–35** → ignored KeyError / still running.
- **Lines 37–39** the standard library's \`contextlib.suppress\` does the same → no crash.

Swallow errors **only** when you truly expect them and have nothing to do about them; hiding errors makes bugs hard to find.`,
      hi: `- **Line 6–8** \`__enter__\` **self** lautata hai, isliye \`as t\` se Timer object milta hai; block ke baad \`t.elapsed\` padhte hain.
- **Line 31** → 499999500000 True.
- **Line 22–26** sirf diye gaye error types ke liye True lautao: wo error nigal liya jaata hai aur program \`with\` block ke baad se chalta hai.
- **Line 33–35** → ignored KeyError / still running.
- **Line 37–39** standard library ka \`contextlib.suppress\` yahi karta hai → no crash.

Errors **sirf tab** nigalo jab tumhe sach mein unki ummeed ho aur unka kuch karna na ho; errors chhupane se bugs dhoondhna mushkil hota hai.` } },

    { h: { en: 'The easy way: @contextmanager', hi: 'Aasaan tareeka: @contextmanager' } },
    { title: { en: 'Generator-based context managers', hi: 'Generator se bane context managers' },
      code: c`from contextlib import contextmanager


@contextmanager
def tag(name):
    print(f"<{name}>")
    try:
        yield
    finally:
        print(f"</{name}>")


with tag("html"):
    with tag("body"):
        print("Hello")


@contextmanager
def temporary(settings, **changes):
    old = {key: settings[key] for key in changes}
    settings.update(changes)
    try:
        yield settings
    finally:
        settings.update(old)


config = {"debug": False, "lang": "en"}
with temporary(config, debug=True, lang="hi") as cfg:
    print(cfg)
print(config)` },
    { how: { en: `- **Line 4** \`@contextmanager\` turns a generator function into a context manager.
- Everything **before** \`yield\` is the setup (\`__enter__\`); the yielded value goes to \`as\`; everything **after** is the cleanup (\`__exit__\`).
- **Lines 7–10** put the \`yield\` inside \`try/finally\`, so the cleanup runs even if the block raises an error.
- **Lines 13–15** nested blocks → <html> / <body> / Hello / </body> / </html>.
- **Lines 18–25** change some settings for a while, then **always** put the old values back.
- **Lines 29–30** → {'debug': True, 'lang': 'hi'}.
- **Line 31** → {'debug': False, 'lang': 'en'}: restored.

This "temporarily change, then restore" pattern is how \`torch.no_grad()\` and test helpers like \`unittest.mock.patch\` work.`,
      hi: `- **Line 4** \`@contextmanager\` generator function ko context manager bana deta hai.
- \`yield\` se **pehle** ka sab setup hai (\`__enter__\`); yield hui value \`as\` mein jaati hai; **baad** ka sab safaai hai (\`__exit__\`).
- **Line 7–10** \`yield\` ko \`try/finally\` ke andar rakho, taaki block error de to bhi safaai chale.
- **Line 13–15** nested blocks → <html> / <body> / Hello / </body> / </html>.
- **Line 18–25** kuch settings thodi der ke liye badlo, phir purani values **hamesha** wapas rakho.
- **Line 29–30** → {'debug': True, 'lang': 'hi'}.
- **Line 31** → {'debug': False, 'lang': 'en'}: wapas aa gaya.

"Thodi der badlo, phir wapas karo" wala pattern hi \`torch.no_grad()\` aur \`unittest.mock.patch\` jaise test helpers ka kaam hai.` } },
    { title: { en: 'All-or-nothing changes (a transaction)', hi: 'Sab ya kuch nahi (transaction)' },
      code: c`import copy
from contextlib import contextmanager


@contextmanager
def transaction(data):
    backup = copy.deepcopy(data)
    try:
        yield data
    except Exception:
        data.clear()
        data.update(backup)
        raise


accounts = {"asha": 500, "ravi": 100}


def transfer(src, dst, amount):
    with transaction(accounts):
        accounts[src] -= amount
        if accounts[src] < 0:
            raise ValueError("insufficient funds")
        accounts[dst] += amount


transfer("asha", "ravi", 200)
print(accounts)
try:
    transfer("ravi", "asha", 1000)
except ValueError as e:
    print("Error:", e)
print(accounts)` },
    { how: { en: `- **Line 7** save a deep copy before any change.
- **Lines 10–13** if the block fails, put everything back, then \`raise\` the same error again so the caller still knows.
- **Line 28** → {'asha': 300, 'ravi': 300}.
- **Lines 29–32** ravi's balance went to −700 for a moment, the error fired, and the change was undone → Error: insufficient funds.
- **Line 33** → {'asha': 300, 'ravi': 300}: unchanged.

Databases call this a **transaction**: all the steps happen, or none do. \`with sqlite3.connect(...) as conn:\` works the same way.`,
      hi: `- **Line 7** koi bhi badlav se pehle deep copy rakh lo.
- **Line 10–13** block fail ho to sab wapas rakho, phir wahi error dobara \`raise\` karo taaki bulane wale ko pata chale.
- **Line 28** → {'asha': 300, 'ravi': 300}.
- **Line 29–32** ravi ka balance pal bhar ke liye −700 hua, error aaya, aur badlav ulta ho gaya → Error: insufficient funds.
- **Line 33** → {'asha': 300, 'ravi': 300}: bina badle.

Databases ise **transaction** kehte hain: saare steps hon, ya ek bhi nahi. \`with sqlite3.connect(...) as conn:\` bhi aise hi kaam karta hai.` } },

    { h: { en: 'More tools from contextlib', hi: 'contextlib ke aur tools' } },
    { title: { en: 'Capturing print output and opening many files', hi: 'print output pakadna aur kai files kholna' },
      code: c`import io
from contextlib import redirect_stdout, ExitStack

buffer = io.StringIO()
with redirect_stdout(buffer):
    print("this goes into the buffer")
    print(2 + 2)
print("captured:", repr(buffer.getvalue()))

with open("a.txt", "w") as fa, open("b.txt", "w") as fb:
    fa.write("first file")
    fb.write("second file")

names = ["a.txt", "b.txt"]
with ExitStack() as stack:
    files = [stack.enter_context(open(n)) for n in names]
    print([f.read() for f in files])
print(all(f.closed for f in files))` },
    { how: { en: `- **Lines 4–7** \`redirect_stdout\` sends everything \`print\` writes into another file-like object, here an in-memory \`StringIO\`. Useful for testing functions that print.
- **Line 8** → captured: 'this goes into the buffer\\n4\\n'.
- **Line 10** several context managers in one \`with\`, separated by commas. Both files are closed at the end.
- **Lines 15–17** \`ExitStack\` handles a **variable number** of context managers (we don't know in advance how many files there are). Each \`enter_context\` enters one and promises to exit it later → ['first file', 'second file'].
- **Line 18** → True: all closed when the stack ended.`,
      hi: `- **Line 4–7** \`redirect_stdout\` \`print\` ka likha sab kuch doosre file jaise object mein bhejta hai, yahan memory wala \`StringIO\`. Print karne wale functions test karne mein kaam aata hai.
- **Line 8** → captured: 'this goes into the buffer\\n4\\n'.
- **Line 10** ek \`with\` mein kai context managers, commas se alag. Ant mein dono files band.
- **Line 15–17** \`ExitStack\` context managers ki **badalti ginti** sambhalta hai (pehle se pata nahi kitni files hain). Har \`enter_context\` ek mein ghusta hai aur baad mein bahar nikalne ka vaada karta hai → ['first file', 'second file'].
- **Line 18** → True: stack khatam hone par sab band.` } },
    { tip: { en: `Choose the style: use **\`@contextmanager\`** for simple setup/cleanup (most cases); write a **class** with \`__enter__\`/\`__exit__\` when the object has other methods or state you want to use inside or after the block (like \`Timer.elapsed\`).`,
      hi: `Style chuno: saral setup/safaai ke liye **\`@contextmanager\`** (zyaadatar cases); **class** (\`__enter__\`/\`__exit__\`) tab likho jab object ke aur methods ya state ho jinhe block ke andar ya baad mein use karna ho (jaise \`Timer.elapsed\`).` } },

    { h: { en: 'Practice: quick check', hi: 'Practice: jaldi check' } },
    { quiz: [
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'class C:\n    def __enter__(self):\n        print("in")\n        return 5\n    def __exit__(self, *a):\n        print("out")\n\nwith C() as x:\n    print(x)', answer: 'in\n5\nout', out: true, why: { en: '__enter__ returns 5 into x; __exit__ runs at the end.', hi: '__enter__ 5 ko x mein deta hai; __exit__ ant mein chalta hai.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'class C:\n    def __enter__(self):\n        return self\n    def __exit__(self, t, e, tb):\n        return True\n\nwith C():\n    1 / 0\nprint("after")', answer: 'after', out: true, why: { en: 'Returning True swallows the ZeroDivisionError.', hi: 'True lautane se ZeroDivisionError nigal liya gaya.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'from contextlib import contextmanager\n\n@contextmanager\ndef cm():\n    print("A")\n    yield "B"\n    print("C")\n\nwith cm() as v:\n    print(v)', answer: 'A\nB\nC', out: true, why: { en: 'Before yield = enter, after = exit.', hi: 'yield se pehle = enter, baad = exit.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'from contextlib import suppress\n\nwith suppress(ValueError):\n    int("x")\n    print("never")\nprint("done")', answer: 'done', out: true, why: { en: 'The block stops at the error; suppress swallows it.', hi: 'Block error par rukta hai; suppress use nigal leta hai.' } },
      { q: { en: 'In a @contextmanager function, why wrap `yield` in try/finally?', hi: '@contextmanager function mein `yield` ko try/finally mein kyun rakhein?' }, options: [{ en: 'To make it faster', hi: 'Tez banane ke liye' }, { en: 'So the cleanup runs even if the with-block raises an error', hi: 'Taaki with-block error de to bhi safaai chale' }, { en: 'It is required syntax', hi: 'Ye zaroori syntax hai' }], answer: 1, why: { en: 'Without finally, an error skips the code after yield.', hi: 'finally ke bina error yield ke baad ka code chhod deta hai.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'import io\nfrom contextlib import redirect_stdout\n\nb = io.StringIO()\nwith redirect_stdout(b):\n    print("hi")\nprint(len(b.getvalue()))', answer: '3', out: true, why: { en: '"hi" plus a newline.', hi: '"hi" plus newline.' } },
    ] },

    { h: { en: 'Practice: write the code', hi: 'Practice: code likho' } },
    { exercise: { task: { en: 'Write a class context manager `Tag(name)` that prints `<name>` on entering and `</name>` on leaving.', hi: 'Class context manager `Tag(name)` likho jo ghuste waqt `<name>` aur nikalte waqt `</name>` print kare.' }, starter: 'class Tag:\n    pass\n',
      test: c`import io
from contextlib import redirect_stdout
buf = io.StringIO()
with redirect_stdout(buf):
    with Tag("ul"):
        with Tag("li"):
            print("chai")
assert buf.getvalue() == "<ul>\n<li>\nchai\n</li>\n</ul>\n", f"Got {buf.getvalue()!r}"`, solution: 'class Tag:\n    def __init__(self, name):\n        self.name = name\n\n    def __enter__(self):\n        print(f"<{self.name}>")\n        return self\n\n    def __exit__(self, exc_type, exc, tb):\n        print(f"</{self.name}>")\n        return False' } },
    { exercise: { task: { en: 'Write a class context manager `Timer` whose `__enter__` returns itself and whose `__exit__` stores the seconds taken in `self.elapsed` (use `time.perf_counter`). Errors must not be hidden.', hi: 'Class context manager `Timer` likho jiska `__enter__` khud ko lautaye aur `__exit__` lage seconds `self.elapsed` mein rakhe (`time.perf_counter` use karo). Errors chhupne nahi chahiye.' }, starter: 'import time\n\nclass Timer:\n    pass\n',
      test: c`with Timer() as t:
    sum(range(10000))
assert isinstance(t, Timer) and isinstance(t.elapsed, float) and 0 <= t.elapsed < 5
t2 = Timer()
try:
    with t2:
        raise KeyError("x")
    raise AssertionError("Timer must not swallow errors")
except KeyError:
    pass
assert t2.elapsed >= 0, "elapsed must be set even when an error happens"`, solution: 'import time\n\nclass Timer:\n    def __enter__(self):\n        self.start = time.perf_counter()\n        return self\n\n    def __exit__(self, exc_type, exc, tb):\n        self.elapsed = time.perf_counter() - self.start\n        return False' } },
    { exercise: { task: { en: 'Write your own `Suppress(*types)` class (like `contextlib.suppress`): swallow errors of the given types (including their children), let all others through.', hi: 'Apni `Suppress(*types)` class likho (`contextlib.suppress` jaisi): diye types (unke bacchon samet) ke errors nigal lo, baaki sab jaane do.' }, starter: 'class Suppress:\n    pass\n',
      test: c`import linecache
assert "contextlib" not in "".join(linecache.getlines("main.py"))
with Suppress(LookupError):
    [][5]
with Suppress(ValueError, KeyError):
    {}["x"]
try:
    with Suppress(KeyError):
        int("x")
    raise AssertionError("ValueError must not be swallowed by Suppress(KeyError)")
except ValueError:
    pass
with Suppress(KeyError):
    ok = 1
assert ok == 1`, solution: 'class Suppress:\n    def __init__(self, *types):\n        self.types = types\n\n    def __enter__(self):\n        return self\n\n    def __exit__(self, exc_type, exc, tb):\n        return exc_type is not None and issubclass(exc_type, self.types)' } },
    { exercise: { task: { en: 'Write a class `TempAttr(obj, name, value)` that sets `obj.name = value` while inside the `with` block and restores the old value afterwards, even after an error.', hi: 'Class `TempAttr(obj, name, value)` likho jo `with` block ke andar `obj.name = value` set kare aur baad mein purani value wapas rakhe, error ke baad bhi.' }, starter: 'class TempAttr:\n    pass\n',
      test: c`class Settings:
    debug = False
s = Settings()
s.level = 1
with TempAttr(s, "level", 5):
    assert s.level == 5
assert s.level == 1
try:
    with TempAttr(s, "level", 9):
        raise RuntimeError
except RuntimeError:
    pass
assert s.level == 1, "Restore even after an error"`, solution: 'class TempAttr:\n    def __init__(self, obj, name, value):\n        self.obj = obj\n        self.name = name\n        self.value = value\n\n    def __enter__(self):\n        self.old = getattr(self.obj, self.name)\n        setattr(self.obj, self.name, self.value)\n        return self.obj\n\n    def __exit__(self, exc_type, exc, tb):\n        setattr(self.obj, self.name, self.old)\n        return False' } },
    { exercise: { task: { en: 'Write `tag(name)` again, this time with `@contextmanager` and `try/finally`, so the closing tag prints even if the block raises.', hi: '`tag(name)` dobara likho, is baar `@contextmanager` aur `try/finally` ke saath, taaki block error de to bhi closing tag print ho.' }, starter: 'from contextlib import contextmanager\n',
      test: c`import io
from contextlib import redirect_stdout
buf = io.StringIO()
with redirect_stdout(buf):
    try:
        with tag("div"):
            print("x")
            raise ValueError
    except ValueError:
        pass
assert buf.getvalue() == "<div>\nx\n</div>\n", f"Got {buf.getvalue()!r}"`, solution: 'from contextlib import contextmanager\n\n\n@contextmanager\ndef tag(name):\n    print(f"<{name}>")\n    try:\n        yield\n    finally:\n        print(f"</{name}>")' } },
    { exercise: { task: { en: 'Write `@contextmanager` `temporary(d, **changes)`: apply the changes to dict `d` inside the block and restore it exactly afterwards (keys that didn\'t exist before must be removed again), even after an error.', hi: '`@contextmanager` `temporary(d, **changes)` likho: block ke andar dict `d` mein badlav lagao aur baad mein bilkul pehle jaisa karo (jo keys pehle nahi thi wo phir hata do), error ke baad bhi.' }, starter: 'from contextlib import contextmanager\n',
      test: c`cfg = {"debug": False, "lang": "en"}
with temporary(cfg, debug=True, theme="dark") as c2:
    assert c2 is cfg and cfg == {"debug": True, "lang": "en", "theme": "dark"}
assert cfg == {"debug": False, "lang": "en"}, f"Got {cfg}"
try:
    with temporary(cfg, lang="hi"):
        raise KeyError
except KeyError:
    pass
assert cfg == {"debug": False, "lang": "en"}`, solution: 'from contextlib import contextmanager\n\n\n@contextmanager\ndef temporary(d, **changes):\n    missing = object()\n    old = {k: d.get(k, missing) for k in changes}\n    d.update(changes)\n    try:\n        yield d\n    finally:\n        for k, v in old.items():\n            if v is missing:\n                del d[k]\n            else:\n                d[k] = v' } },
    { exercise: { task: { en: 'Write `@contextmanager` `transaction(items)` for a **list**: if the block raises, put the list back exactly as it was (same list object) and re-raise the error.', hi: '**List** ke liye `@contextmanager` `transaction(items)` likho: block error de to list ko bilkul pehle jaisa (wahi list object) karo aur error dobara raise karo.' }, starter: 'from contextlib import contextmanager\n',
      test: c`cart = ["pen"]
with transaction(cart):
    cart.append("book")
assert cart == ["pen", "book"]
alias = cart
try:
    with transaction(cart):
        cart.append("laptop")
        cart.remove("pen")
        raise ValueError("payment failed")
    raise AssertionError("The error must be re-raised")
except ValueError:
    pass
assert cart == ["pen", "book"] and cart is alias, "Restore the same list object"`, solution: 'from contextlib import contextmanager\n\n\n@contextmanager\ndef transaction(items):\n    backup = list(items)\n    try:\n        yield items\n    except Exception:\n        items[:] = backup\n        raise' } },
    { exercise: { task: { en: 'Write `capture_output(func, *args)` that calls `func(*args)` and returns everything it printed (as one string, with the final newline stripped), using `redirect_stdout` and `io.StringIO`.', hi: '`capture_output(func, *args)` likho jo `func(*args)` bulaye aur usne jo kuch print kiya wo lautaye (ek string, aakhri newline hata kar), `redirect_stdout` aur `io.StringIO` se.' }, starter: 'import io\nfrom contextlib import redirect_stdout\n\ndef capture_output(func, *args):\n    pass\n',
      test: c`def table(n):
    for i in range(1, 4):
        print(n, "x", i, "=", n * i)
assert capture_output(table, 7) == "7 x 1 = 7\n7 x 2 = 14\n7 x 3 = 21"
assert capture_output(print, "a", "b") == "a b" and capture_output(lambda: None) == ""`, solution: 'import io\nfrom contextlib import redirect_stdout\n\ndef capture_output(func, *args):\n    buf = io.StringIO()\n    with redirect_stdout(buf):\n        func(*args)\n    return buf.getvalue().rstrip("\\n")' } },
    { exercise: { task: { en: 'Write a class `Indenter` used as `with indent:` (the same object, nested). Each nested `with` adds one level; `indent.print(text)` prints the text with 4 spaces per level (level 1 = 4 spaces).', hi: 'Class `Indenter` likho jo `with indent:` (wahi object, nested) ki tarah use ho. Har nested `with` ek level jode; `indent.print(text)` text ko har level ke 4 spaces ke saath print kare (level 1 = 4 spaces).' }, starter: 'class Indenter:\n    pass\n',
      test: c`import io
from contextlib import redirect_stdout
buf = io.StringIO()
indent = Indenter()
with redirect_stdout(buf):
    with indent:
        indent.print("a")
        with indent:
            indent.print("b")
            with indent:
                indent.print("c")
        indent.print("d")
assert buf.getvalue() == "    a\n        b\n            c\n    d\n", f"Got {buf.getvalue()!r}"
assert indent.level == 0`, solution: 'class Indenter:\n    def __init__(self):\n        self.level = 0\n\n    def __enter__(self):\n        self.level += 1\n        return self\n\n    def __exit__(self, exc_type, exc, tb):\n        self.level -= 1\n        return False\n\n    def print(self, text):\n        print("    " * self.level + text)' } },
    { exercise: { task: { en: 'Write a class `LineWriter(path)`: on enter it opens the file for writing and returns itself; `write_line(text)` writes the text plus a newline; on exit it closes the file. Use it to write the lines in `lines` to `"out.txt"`, then print the file\'s contents.', hi: 'Class `LineWriter(path)` likho: ghuste waqt file likhne ke liye khole aur khud ko lautaye; `write_line(text)` text plus newline likhe; nikalte waqt file band kare. Ise use karke `lines` ki lines `"out.txt"` mein likho, phir file ka content print karo.' }, starter: 'class LineWriter:\n    pass\n\nlines = ["first", "second", "third"]\n',
      test: c`with LineWriter("t.txt") as w:
    w.write_line("x")
    w.write_line("y")
assert open("t.txt").read() == "x\ny\n"
assert w.file.closed if hasattr(w, "file") else True
assert rerun() == "first\nsecond\nthird"`, solution: 'class LineWriter:\n    def __init__(self, path):\n        self.path = path\n\n    def __enter__(self):\n        self.file = open(self.path, "w")\n        return self\n\n    def write_line(self, text):\n        self.file.write(text + "\\n")\n\n    def __exit__(self, exc_type, exc, tb):\n        self.file.close()\n        return False\n\n\nlines = ["first", "second", "third"]\nwith LineWriter("out.txt") as w:\n    for line in lines:\n        w.write_line(line)\nprint(open("out.txt").read().strip())' } },
    { exercise: { task: { en: 'Write `ExpectError(exc_type)` (like `pytest.raises`): if the block raises that type, swallow it and save it in `self.error`; if the block raises nothing, raise `AssertionError`; other errors pass through.', hi: '`ExpectError(exc_type)` likho (`pytest.raises` jaisa): block wahi type raise kare to nigal lo aur `self.error` mein rakho; block kuch raise na kare to `AssertionError` do; baaki errors aage jaane do.' }, starter: 'class ExpectError:\n    pass\n',
      test: c`with ExpectError(ValueError) as e:
    int("abc")
assert isinstance(e.error, ValueError)
try:
    with ExpectError(ValueError):
        int("5")
    raise RuntimeError("no AssertionError")
except AssertionError:
    pass
try:
    with ExpectError(ValueError):
        {}["k"]
    raise RuntimeError("KeyError should pass through")
except KeyError:
    pass`, solution: 'class ExpectError:\n    def __init__(self, exc_type):\n        self.exc_type = exc_type\n        self.error = None\n\n    def __enter__(self):\n        return self\n\n    def __exit__(self, exc_type, exc, tb):\n        if exc_type is None:\n            raise AssertionError(f"{self.exc_type.__name__} was not raised")\n        if issubclass(exc_type, self.exc_type):\n            self.error = exc\n            return True\n        return False' } },
    { exercise: { task: { en: 'Write `@contextmanager` `timed(label, log)`: after the block, append `(label, seconds)` to the list `log`, even if the block raised (the error must still propagate).', hi: '`@contextmanager` `timed(label, log)` likho: block ke baad list `log` mein `(label, seconds)` jodo, block ne error diya ho to bhi (error aage jaana chahiye).' }, starter: 'import time\nfrom contextlib import contextmanager\n',
      test: c`log = []
with timed("load", log):
    sum(range(1000))
try:
    with timed("train", log):
        raise MemoryError("too big")
except MemoryError:
    pass
assert [name for name, _ in log] == ["load", "train"] and all(isinstance(s, float) and s >= 0 for _, s in log)`, solution: 'import time\nfrom contextlib import contextmanager\n\n\n@contextmanager\ndef timed(label, log):\n    start = time.perf_counter()\n    try:\n        yield\n    finally:\n        log.append((label, time.perf_counter() - start))' } },
    { exercise: { task: { en: 'Write a class `ErrorLogger(log)` that, when the block raises, appends `"TypeName: message"` to the list `log` and lets the error continue (doesn\'t swallow it).', hi: 'Class `ErrorLogger(log)` likho jo block error de to list `log` mein `"TypeName: message"` jode aur error ko aage jaane de (nigle nahi).' }, starter: 'class ErrorLogger:\n    pass\n',
      test: c`log = []
with ErrorLogger(log):
    x = 1
for bad in [lambda: int("x"), lambda: [][1]]:
    try:
        with ErrorLogger(log):
            bad()
    except (ValueError, IndexError):
        pass
assert log == ["ValueError: invalid literal for int() with base 10: 'x'", "IndexError: list index out of range"], f"Got {log}"`, solution: 'class ErrorLogger:\n    def __init__(self, log):\n        self.log = log\n\n    def __enter__(self):\n        return self\n\n    def __exit__(self, exc_type, exc, tb):\n        if exc_type is not None:\n            self.log.append(f"{exc_type.__name__}: {exc}")\n        return False' } },
    { exercise: { task: { en: 'Write a class `Resource(name)` that can be used by one block at a time: entering while it\'s already in use raises `RuntimeError("busy")`; `in_use` is True inside the block and False after (even after an error).', hi: 'Class `Resource(name)` likho jo ek waqt mein ek hi block use kar sake: pehle se use mein ho aur ghusne ki koshish ho to `RuntimeError("busy")`; block ke andar `in_use` True aur baad mein False (error ke baad bhi).' }, starter: 'class Resource:\n    pass\n',
      test: c`printer = Resource("printer")
with printer:
    assert printer.in_use
    try:
        with printer:
            pass
        raise AssertionError("A busy resource must raise RuntimeError")
    except RuntimeError:
        pass
    assert printer.in_use, "The failed second entry must not free the resource"
assert not printer.in_use
try:
    with printer:
        raise ValueError
except ValueError:
    pass
assert not printer.in_use`, solution: 'class Resource:\n    def __init__(self, name):\n        self.name = name\n        self.in_use = False\n\n    def __enter__(self):\n        if self.in_use:\n            raise RuntimeError("busy")\n        self.in_use = True\n        return self\n\n    def __exit__(self, exc_type, exc, tb):\n        self.in_use = False\n        return False' } },
    { exercise: { task: { en: 'Write `read_all(paths)` that opens **all** the files with an `ExitStack` and returns a list of their contents. Then write `"x.txt"` and `"y.txt"` and print `read_all` for them.', hi: '`read_all(paths)` likho jo `ExitStack` se **saari** files khole aur unke contents ki list lautaye. Phir `"x.txt"` aur `"y.txt"` likho aur unke liye `read_all` print karo.' }, starter: 'from contextlib import ExitStack\n\nwith open("x.txt", "w") as f:\n    f.write("namaste")\nwith open("y.txt", "w") as f:\n    f.write("duniya")\n',
      test: c`import linecache
assert "ExitStack()" in "".join(linecache.getlines("main.py")), "Use ExitStack"
assert read_all([]) == []
assert rerun() == "['namaste', 'duniya']"`, solution: 'from contextlib import ExitStack\n\n\ndef read_all(paths):\n    with ExitStack() as stack:\n        files = [stack.enter_context(open(p)) for p in paths]\n        return [f.read() for f in files]\n\n\nwith open("x.txt", "w") as f:\n    f.write("namaste")\nwith open("y.txt", "w") as f:\n    f.write("duniya")\nprint(read_all(["x.txt", "y.txt"]))' } },
  ],
};
