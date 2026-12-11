// Python › Advanced Python › 2. Functions as objects, closures and decorators. Original lesson for CodeSeekho.
const c = String.raw;

export default {
  id: 'decorators-in-depth',
  title: { en: 'Closures and decorators: functions that wrap functions', hi: 'Closures aur decorators: functions ko lapetne wale functions' },
  blocks: [
    { en: `You've already used decorators: \`@property\`, \`@classmethod\`, \`@dataclass\`, \`@total_ordering\`. A **decorator** is a function that takes a function and returns a new, improved one: same job, plus something extra (logging, timing, caching, checking permissions…), **without changing the original code**.

To understand them, you need three ideas, one at a time:

1. **Functions are objects.** You can store a function in a variable, pass it to another function, return it, or keep it in a dict.
2. **Closures.** A function defined inside another function remembers the outer function's variables, even after the outer one has finished.
3. **The \`@\` syntax.** Writing \`@timer\` above \`def train():\` simply means \`train = timer(train)\`.

Decorators in real code:

| Decorator | Library | What it adds |
|---|---|---|
| \`@app.route("/")\`, \`@app.get("/items")\` | Flask, FastAPI | registers the function as a web page or API endpoint |
| \`@login_required\` | Django, Flask | blocks users who aren't logged in |
| \`@functools.cache\` | standard library | remembers results |
| \`@pytest.fixture\`, \`@pytest.mark.parametrize\` | pytest | test setup and test data |
| \`@torch.no_grad()\` | PyTorch | turns off gradient tracking during prediction |
| \`@tool\` | AI agent libraries | turns a Python function into a tool an AI model can call |`,
      hi: `Tum decorators pehle hi use kar chuke ho: \`@property\`, \`@classmethod\`, \`@dataclass\`, \`@total_ordering\`. **Decorator** ek function hai jo function leta hai aur naya, behtar function lautata hai: wahi kaam, plus kuch extra (logging, timing, caching, permissions check…), **original code badle bina**.

Inhe samajhne ke liye teen vichaar chahiye, ek-ek karke:

1. **Functions objects hain.** Function ko variable mein rakh sakte ho, doosre function ko de sakte ho, lauta sakte ho, ya dict mein rakh sakte ho.
2. **Closures.** Doosre function ke andar bana function bahar wale function ke variables yaad rakhta hai, bahar wala khatam hone ke baad bhi.
3. **\`@\` syntax.** \`def train():\` ke upar \`@timer\` likhne ka matlab bas \`train = timer(train)\` hai.

Asli code mein decorators:

| Decorator | Library | Kya jodta hai |
|---|---|---|
| \`@app.route("/")\`, \`@app.get("/items")\` | Flask, FastAPI | function ko web page ya API endpoint ki tarah register karta hai |
| \`@login_required\` | Django, Flask | bina login wale users ko rokta hai |
| \`@functools.cache\` | standard library | results yaad rakhta hai |
| \`@pytest.fixture\`, \`@pytest.mark.parametrize\` | pytest | test setup aur test data |
| \`@torch.no_grad()\` | PyTorch | prediction ke waqt gradient tracking band karta hai |
| \`@tool\` | AI agent libraries | Python function ko aisa tool banata hai jise AI model bula sake |` },

    { h: { en: 'Step 1: functions are objects', hi: 'Step 1: functions objects hain' } },
    { title: { en: 'Storing and passing functions', hi: 'Functions rakhna aur bhejna' },
      code: c`def shout(text):
    return text.upper() + "!"


def whisper(text):
    return text.lower() + "..."


speak = shout
print(speak("hello"), speak.__name__)


def greet(style, name):
    return style(f"Hello {name}")


print(greet(whisper, "Asha"))
actions = {"loud": shout, "soft": whisper}
print(actions["soft"]("Namaste"))
print(sorted(["banana", "Apple", "cherry"], key=str.lower))` },
    { how: { en: `- **Line 9** no brackets: we don't **call** \`shout\`, we give it a second name. Both names point to the same function object.
- **Line 10** → HELLO! shout.
- **Lines 13–14** \`style\` is a function passed in as an argument (a **callback**). \`greet\` calls whatever it's given.
- **Line 17** → hello asha...
- **Lines 18–19** a dict of functions (a "dispatch table") picks behaviour by name → namaste...
- **Line 20** you've done this before: \`key=str.lower\` passes a function to \`sorted\` → ['Apple', 'banana', 'cherry'].`,
      hi: `- **Line 9** brackets nahi: hum \`shout\` ko **bula nahi** rahe, use doosra naam de rahe hain. Dono naam ek hi function object ki taraf ishara karte hain.
- **Line 10** → HELLO! shout.
- **Line 13–14** \`style\` argument ki tarah bheja gaya function hai (**callback**). \`greet\` jo mile use bulata hai.
- **Line 17** → hello asha...
- **Line 18–19** functions ki dict ("dispatch table") naam se behaviour chunti hai → namaste...
- **Line 20** ye tum pehle kar chuke ho: \`key=str.lower\` \`sorted\` ko function deta hai → ['Apple', 'banana', 'cherry'].` } },

    { h: { en: 'Step 2: closures', hi: 'Step 2: closures' } },
    { title: { en: 'Functions that remember', hi: 'Yaad rakhne wale functions' },
      code: c`def make_multiplier(n):
    def multiply(x):
        return x * n
    return multiply


double = make_multiplier(2)
triple = make_multiplier(3)
print(double(5), triple(5), double.__closure__[0].cell_contents)


def make_counter():
    count = 0

    def counter():
        nonlocal count
        count += 1
        return count
    return counter


c1 = make_counter()
c2 = make_counter()
print(c1(), c1(), c1(), c2())` },
    { how: { en: `- **Lines 1–4** \`make_multiplier\` builds and **returns** a new function. The inner \`multiply\` uses \`n\` from the outer function.
- **Lines 7–8** \`make_multiplier\` has finished, yet \`double\` still knows n = 2. A function that carries variables from where it was created is a **closure**.
- **Line 9** → 10 15 2. (\`__closure__\` shows the remembered values; you'll rarely need it.)
- **Line 16** to **change** a remembered variable you must say \`nonlocal count\`; otherwise \`count += 1\` would try to make a new local variable and fail.
- **Line 24** each counter has its own \`count\` → 1 2 3 1.

Closures are like tiny objects with one method. A decorator is built from exactly this pattern.`,
      hi: `- **Line 1–4** \`make_multiplier\` naya function banata aur **lautata** hai. Andar wala \`multiply\` bahar ke function ka \`n\` use karta hai.
- **Line 7–8** \`make_multiplier\` khatam ho chuka, phir bhi \`double\` jaanta hai n = 2. Jo function apne banne ki jagah ke variables saath rakhe use **closure** kehte hain.
- **Line 9** → 10 15 2. (\`__closure__\` yaad rakhi values dikhata hai; iski kam zaroorat padegi.)
- **Line 16** yaad rakhe variable ko **badalne** ke liye \`nonlocal count\` likhna padta hai; warna \`count += 1\` naya local variable banane ki koshish karke fail hota.
- **Line 24** har counter ka apna \`count\` → 1 2 3 1.

Closures ek method wale chhote objects jaise hain. Decorator bilkul isi pattern se banta hai.` } },

    { h: { en: 'Step 3: your first decorator', hi: 'Step 3: pehla decorator' } },
    { title: { en: 'Wrapping a function, by hand and with @', hi: 'Function ko lapetna, haath se aur @ se' },
      code: c`def announce(func):
    def wrapper():
        print("Before", func.__name__)
        func()
        print("After", func.__name__)
    return wrapper


def say_hi():
    print("Hi!")


say_hi = announce(say_hi)
say_hi()


@announce
def say_bye():
    print("Bye!")


say_bye()
print(say_bye.__name__)` },
    { how: { en: `- **Lines 1–6** \`announce\` takes a function and returns \`wrapper\`, a closure that remembers \`func\` and runs extra code around it.
- **Line 13** replace \`say_hi\` with its wrapped version.
- **Line 14** → Before say_hi / Hi! / After say_hi.
- **Lines 17–19** \`@announce\` above the \`def\` does **exactly** what line 13 does, in a cleaner way.
- **Line 22** → Before say_bye / Bye! / After say_bye.
- **Line 23** → wrapper. Two problems: the function's name (and docstring) got lost, and this wrapper only works for functions with **no arguments**. Next example fixes both.`,
      hi: `- **Line 1–6** \`announce\` function leta hai aur \`wrapper\` lautata hai, ek closure jo \`func\` yaad rakhta hai aur uske aas-paas extra code chalata hai.
- **Line 13** \`say_hi\` ko uske lipte hue version se badlo.
- **Line 14** → Before say_hi / Hi! / After say_hi.
- **Line 17–19** \`def\` ke upar \`@announce\` **bilkul wahi** karta hai jo line 13, saaf tareeke se.
- **Line 22** → Before say_bye / Bye! / After say_bye.
- **Line 23** → wrapper. Do dikkatein: function ka naam (aur docstring) kho gaya, aur ye wrapper sirf **bina arguments** wale functions par chalta hai. Agla example dono theek karta hai.` } },
    { title: { en: 'A proper decorator: *args, **kwargs and wraps', hi: 'Sahi decorator: *args, **kwargs aur wraps' },
      code: c`import functools
import time


def log_calls(func):
    @functools.wraps(func)
    def wrapper(*args, **kwargs):
        parts = [repr(a) for a in args] + [f"{k}={v!r}" for k, v in kwargs.items()]
        result = func(*args, **kwargs)
        print(f"{func.__name__}({', '.join(parts)}) -> {result!r}")
        return result
    return wrapper


def timer(func):
    @functools.wraps(func)
    def wrapper(*args, **kwargs):
        start = time.perf_counter()
        result = func(*args, **kwargs)
        print(f"{func.__name__} took {time.perf_counter() - start:.4f} s")
        return result
    return wrapper


@log_calls
def add(a, b=0):
    """Add two numbers."""
    return a + b


add(2, 3)
add(5, b=10)
print(add.__name__, "|", add.__doc__)


@timer
def total_upto(n):
    return sum(range(n))


print(total_upto(1_000_000))` },
    { how: { en: `- **Line 7** \`*args, **kwargs\` accepts **any** arguments, and line 9 passes them on unchanged. Now the decorator fits every function.
- **Line 11** always **return the result**, or the decorated function would return None.
- **Line 6** \`@functools.wraps(func)\` copies the original name, docstring and other details onto the wrapper. Always use it.
- **Lines 31–32** → add(2, 3) -> 5 / add(5, b=10) -> 15.
- **Line 33** → add | Add two numbers.
- **Lines 36–41** → total_upto took 0.0123 s (your time will differ), then 499999500000. \`time.perf_counter()\` is the right clock for measuring short durations.`,
      hi: `- **Line 7** \`*args, **kwargs\` **koi bhi** arguments leta hai, aur line 9 unhe bina badle aage deti hai. Ab decorator har function par fit hota hai.
- **Line 11** result **hamesha lautao**, warna decorate hua function None lautayega.
- **Line 6** \`@functools.wraps(func)\` original naam, docstring aur baaki details wrapper par copy karta hai. Hamesha use karo.
- **Line 31–32** → add(2, 3) -> 5 / add(5, b=10) -> 15.
- **Line 33** → add | Add two numbers.
- **Line 36–41** → total_upto took 0.0123 s (tumhara time alag hoga), phir 499999500000. Chhote samay naapne ke liye \`time.perf_counter()\` sahi ghadi hai.` } },

    { h: { en: 'Decorators that keep state: counting and caching', hi: 'State rakhne wale decorators: ginti aur caching' },},
    { title: { en: 'Why caching matters', hi: 'Caching kyun zaroori hai' },
      code: c`import functools


def count_calls(func):
    @functools.wraps(func)
    def wrapper(*args, **kwargs):
        wrapper.calls += 1
        return func(*args, **kwargs)
    wrapper.calls = 0
    return wrapper


def memoize(func):
    cache = {}

    @functools.wraps(func)
    def wrapper(n):
        if n not in cache:
            cache[n] = func(n)
        return cache[n]
    return wrapper


@count_calls
def fib_slow(n):
    return n if n < 2 else fib_slow(n - 1) + fib_slow(n - 2)


@count_calls
@memoize
def fib_fast(n):
    return n if n < 2 else fib_fast(n - 1) + fib_fast(n - 2)


print(fib_slow(20), fib_slow.calls)
print(fib_fast(20), fib_fast.calls)
print(fib_fast(30), fib_fast.calls)` },
    { how: { en: `- **Lines 7, 9** functions are objects, so the wrapper can carry its own attribute \`calls\`.
- **Lines 14–20** \`cache\` lives in the closure: one dict per decorated function, kept between calls.
- **Lines 29–31** **stacking**: decorators apply from the bottom up, so this is \`count_calls(memoize(fib_fast))\`. The recursive calls go through both wrappers too.
- **Line 35** the plain recursive version makes 21,891 calls for n = 20 → 6765 21891.
- **Line 36** with caching, each n is computed once → 6765 39.
- **Line 37** fib(21)…fib(30) are new, everything below is cached → 832040 60.

The standard library already has this: \`@functools.cache\` (and \`@functools.lru_cache(maxsize=128)\` with a size limit). Use those in real code; writing your own once shows you how they work.`,
      hi: `- **Line 7, 9** functions objects hain, isliye wrapper apna attribute \`calls\` rakh sakta hai.
- **Line 14–20** \`cache\` closure mein rehta hai: har decorate hue function ki ek dict, calls ke beech bachi rehti hai.
- **Line 29–31** **stacking**: decorators neeche se upar lagte hain, to ye \`count_calls(memoize(fib_fast))\` hai. Recursive calls bhi dono wrappers se guzarti hain.
- **Line 35** saada recursive version n = 20 ke liye 21,891 calls karta hai → 6765 21891.
- **Line 36** caching ke saath har n ek baar calculate hota hai → 6765 39.
- **Line 37** fib(21)…fib(30) naye hain, neeche ka sab cache mein hai → 832040 60.

Standard library mein ye pehle se hai: \`@functools.cache\` (aur size limit ke saath \`@functools.lru_cache(maxsize=128)\`). Asli code mein wahi use karo; ek baar khud likhne se samajh aata hai ki wo kaise kaam karte hain.` } },

    { h: { en: 'Decorators with arguments', hi: 'Arguments wale decorators' } },
    { title: { en: 'retry(times=3): three layers', hi: 'retry(times=3): teen parat' },
      code: c`import functools


def retry(times, exceptions=(Exception,)):
    def decorator(func):
        @functools.wraps(func)
        def wrapper(*args, **kwargs):
            for attempt in range(1, times + 1):
                try:
                    return func(*args, **kwargs)
                except exceptions as e:
                    print(f"attempt {attempt} failed: {e}")
            raise RuntimeError(f"{func.__name__} failed after {times} attempts")
        return wrapper
    return decorator


state = {"calls": 0}


@retry(times=3, exceptions=(ConnectionError,))
def download():
    state["calls"] += 1
    if state["calls"] < 3:
        raise ConnectionError("network down")
    return "data received"


print(download())` },
    { how: { en: `- **Line 21** \`@retry(times=3, ...)\` has brackets, so \`retry(...)\` is **called first** and must return the real decorator. That's why there are three nested functions:
  1. \`retry(times, exceptions)\` takes the settings and returns \`decorator\`;
  2. \`decorator(func)\` takes the function and returns \`wrapper\`;
  3. \`wrapper(*args, **kwargs)\` runs on every call.
- **Lines 8–12** try up to \`times\` times; catch only the listed exceptions (a bug like \`TypeError\` should fail immediately, not be retried).
- **Line 13** all attempts failed → raise a clear error.
- **Line 29** → attempt 1 failed: network down / attempt 2 failed: network down / data received.

Retrying network calls like this is standard practice when calling web APIs, including AI model APIs, which sometimes fail for a moment.`,
      hi: `- **Line 21** \`@retry(times=3, ...)\` mein brackets hain, isliye \`retry(...)\` **pehle bulaya** jaata hai aur use asli decorator lautana padta hai. Isiliye teen nested functions hain:
  1. \`retry(times, exceptions)\` settings leta hai aur \`decorator\` lautata hai;
  2. \`decorator(func)\` function leta hai aur \`wrapper\` lautata hai;
  3. \`wrapper(*args, **kwargs)\` har call par chalta hai.
- **Line 8–12** \`times\` baar tak koshish; sirf di gayi exceptions pakdo (\`TypeError\` jaisa bug turant fail hona chahiye, retry nahi).
- **Line 13** saari koshishein fail → saaf error raise karo.
- **Line 29** → attempt 1 failed: network down / attempt 2 failed: network down / data received.

Network calls ko aise retry karna web APIs bulate waqt aam tareeka hai, AI model APIs samet, jo kabhi-kabhi pal bhar ke liye fail hoti hain.` } },
    { title: { en: 'Registering functions (how web frameworks route URLs)', hi: 'Functions register karna (web frameworks URLs kaise route karte hain)' },
      code: c`routes = {}


def route(path):
    def decorator(func):
        routes[path] = func
        return func
    return decorator


@route("/")
def home():
    return "Welcome to CodeSeekho"


@route("/about")
def about():
    return "Learn coding in English and Hinglish"


def handle(path):
    view = routes.get(path)
    return view() if view else "404 Not Found"


for p in ["/", "/about", "/xyz"]:
    print(p, "->", handle(p))
print(list(routes))` },
    { how: { en: `- **Lines 5–7** this decorator doesn't wrap anything: it **records** the function in a dict and returns it unchanged.
- **Lines 11, 16** decorating = registering. This is the idea behind Flask's \`@app.route("/")\` and FastAPI's \`@app.get("/")\`.
- **Lines 21–23** look up the function for a path and call it.
- **Lines 26–28** → / -> Welcome to CodeSeekho / /about -> Learn coding in English and Hinglish / /xyz -> 404 Not Found / ['/', '/about'].`,
      hi: `- **Line 5–7** ye decorator kuch nahi lapetta: function ko dict mein **darj** karta hai aur bina badle lauta deta hai.
- **Line 11, 16** decorate karna = register karna. Flask ke \`@app.route("/")\` aur FastAPI ke \`@app.get("/")\` ke peeche yahi vichaar hai.
- **Line 21–23** path ke liye function dhoondho aur bulao.
- **Line 26–28** → / -> Welcome to CodeSeekho / /about -> Learn coding in English and Hinglish / /xyz -> 404 Not Found / ['/', '/about'].` } },
    { tip: { en: `**Decorator checklist:** (1) use \`*args, **kwargs\` in the wrapper; (2) return the function's result; (3) add \`@functools.wraps(func)\`; (4) if the decorator takes settings, add one more outer layer. A class with \`__call__\` can also be a decorator when you need lots of state.`,
      hi: `**Decorator checklist:** (1) wrapper mein \`*args, **kwargs\` use karo; (2) function ka result lautao; (3) \`@functools.wraps(func)\` lagao; (4) decorator settings le to ek aur bahari parat jodo. Bahut state chahiye ho to \`__call__\` wali class bhi decorator ban sakti hai.` } },

    { h: { en: 'Practice: quick check', hi: 'Practice: jaldi check' } },
    { quiz: [
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'def outer(n):\n    def inner(x):\n        return x + n\n    return inner\n\nadd5 = outer(5)\nprint(add5(10), outer(1)(1))', answer: '15 2', out: true, why: { en: 'Each inner function remembers its own n.', hi: 'Har inner function apna n yaad rakhta hai.' } },
      { q: { en: '`@deco` above `def f(): ...` is the same as…', hi: '`def f(): ...` ke upar `@deco` kiske barabar hai?' }, options: ['f = deco', 'f = deco(f)', 'deco = f(deco)', 'f = f(deco)'], answer: 1, why: { en: 'The decorator receives the function and its result replaces it.', hi: 'Decorator function leta hai aur uska result use badal deta hai.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'def twice(f):\n    def w(x):\n        return f(f(x))\n    return w\n\n@twice\ndef inc(x):\n    return x + 1\n\nprint(inc(5))', answer: '7', out: true, why: { en: 'The wrapper calls inc two times.', hi: 'Wrapper inc ko do baar bulata hai.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'def a(f):\n    return lambda: "a" + f()\n\ndef b(f):\n    return lambda: "b" + f()\n\n@a\n@b\ndef g():\n    return "g"\n\nprint(g())', answer: 'abg', out: true, why: { en: 'Bottom decorator first: g = a(b(g)).', hi: 'Neeche wala pehle: g = a(b(g)).' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'def deco(f):\n    def wrapper(*args):\n        f(*args)\n    return wrapper\n\n@deco\ndef square(x):\n    return x * x\n\nprint(square(4))', answer: 'None', out: true, why: { en: 'The wrapper forgot to return the result.', hi: 'Wrapper result lautana bhool gaya.' } },
      { q: { en: 'What does `functools.wraps(func)` do?', hi: '`functools.wraps(func)` kya karta hai?' }, options: [{ en: 'Makes the function faster', hi: 'Function ko tez banata hai' }, { en: 'Copies the name and docstring of func onto the wrapper', hi: 'func ka naam aur docstring wrapper par copy karta hai' }, { en: 'Catches exceptions', hi: 'Exceptions pakadta hai' }], answer: 1, why: { en: 'Without it, debugging tools see "wrapper" everywhere.', hi: 'Iske bina debugging tools har jagah "wrapper" dekhte hain.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'def make():\n    total = 0\n    def add(x):\n        nonlocal total\n        total += x\n        return total\n    return add\n\nacc = make()\nacc(5)\nprint(acc(10))', answer: '15', out: true, why: { en: 'nonlocal lets the closure change total.', hi: 'nonlocal closure ko total badalne deta hai.' } },
    ] },

    { h: { en: 'Practice: write the code', hi: 'Practice: code likho' } },
    { exercise: { task: { en: 'Write `make_multiplier(n)` that returns a function multiplying its argument by `n`.', hi: '`make_multiplier(n)` likho jo aisa function lautaye jo apne argument ko `n` se guna kare.' }, starter: 'def make_multiplier(n):\n    pass\n',
      test: c`d, t = make_multiplier(2), make_multiplier(3)
assert callable(d) and d(5) == 10 and t(5) == 15 and d(t(1)) == 6
assert list(map(make_multiplier(10), [1, 2])) == [10, 20]`, solution: 'def make_multiplier(n):\n    def multiply(x):\n        return x * n\n    return multiply' } },
    { exercise: { task: { en: 'Write `make_counter(start=0)` returning a function that returns start+1, start+2, … on each call (use `nonlocal`).', hi: '`make_counter(start=0)` likho jo aisa function lautaye jo har call par start+1, start+2, … lautaye (`nonlocal` use karo).' }, starter: 'def make_counter(start=0):\n    pass\n',
      test: c`a = make_counter()
b = make_counter(10)
assert [a(), a(), a()] == [1, 2, 3] and [b(), b()] == [11, 12] and a() == 4, "Each counter keeps its own count"`, solution: 'def make_counter(start=0):\n    count = start\n\n    def counter():\n        nonlocal count\n        count += 1\n        return count\n    return counter' } },
    { exercise: { task: { en: 'Write `compose(f, g)` returning a new function that computes `f(g(x))`, and `apply_n(f, n, x)` that applies `f` to `x` n times.', hi: '`compose(f, g)` likho jo naya function lautaye jo `f(g(x))` nikaale, aur `apply_n(f, n, x)` jo `x` par `f` n baar lagaye.' }, starter: 'def compose(f, g):\n    pass\n\ndef apply_n(f, n, x):\n    pass\n',
      test: c`inc = lambda x: x + 1
dbl = lambda x: x * 2
assert compose(inc, dbl)(5) == 11 and compose(dbl, inc)(5) == 12
assert compose(str.upper, str.strip)("  hi ") == "HI"
assert apply_n(dbl, 10, 1) == 1024 and apply_n(inc, 0, 7) == 7`, solution: 'def compose(f, g):\n    def h(x):\n        return f(g(x))\n    return h\n\ndef apply_n(f, n, x):\n    for _ in range(n):\n        x = f(x)\n    return x' } },
    { exercise: { task: { en: 'Write `calc(a, op, b)` using a **dict of functions** (`"+"`, `"-"`, `"*"`, `"/"`, `"**"`) instead of if/elif. Raise `ValueError` for an unknown operator.', hi: 'if/elif ki jagah **functions ki dict** (`"+"`, `"-"`, `"*"`, `"/"`, `"**"`) se `calc(a, op, b)` likho. Anjaan operator par `ValueError` do.' }, starter: 'def calc(a, op, b):\n    pass\n',
      test: c`import linecache
assert "elif" not in "".join(linecache.getlines("main.py")), "Use a dict of functions, not if/elif"
assert [calc(6, o, 3) for o in ["+", "-", "*", "/", "**"]] == [9, 3, 18, 2.0, 216]
try:
    calc(1, "%", 2)
    raise AssertionError("Unknown operator should raise ValueError")
except ValueError:
    pass`, solution: 'import operator\n\nOPS = {"+": operator.add, "-": operator.sub, "*": operator.mul, "/": operator.truediv, "**": operator.pow}\n\ndef calc(a, op, b):\n    if op not in OPS:\n        raise ValueError(f"Unknown operator {op}")\n    return OPS[op](a, b)' } },
    { exercise: { task: { en: 'Write a decorator `shout` that turns a function\'s string result into uppercase with `"!"` added. Use `functools.wraps` and support any arguments.', hi: 'Decorator `shout` likho jo function ke string result ko uppercase karke `"!"` jode. `functools.wraps` use karo aur koi bhi arguments support karo.' }, starter: 'import functools\n\ndef shout(func):\n    pass\n',
      test: c`@shout
def greet(name, greeting="hello"):
    """Greets someone."""
    return f"{greeting} {name}"
assert greet("asha") == "HELLO ASHA!" and greet("ravi", greeting="namaste") == "NAMASTE RAVI!"
assert greet.__name__ == "greet" and greet.__doc__ == "Greets someone.", "Use functools.wraps"`, solution: 'import functools\n\ndef shout(func):\n    @functools.wraps(func)\n    def wrapper(*args, **kwargs):\n        return func(*args, **kwargs).upper() + "!"\n    return wrapper' } },
    { exercise: { task: { en: 'Write a decorator `log_calls` that appends `"name(arg1, arg2, key=value) -> result"` (values with `repr`) to the global list `LOG` on every call and returns the result.', hi: 'Decorator `log_calls` likho jo har call par global list `LOG` mein `"name(arg1, arg2, key=value) -> result"` (values `repr` se) jode aur result lautaye.' }, starter: 'import functools\n\nLOG = []\n\ndef log_calls(func):\n    pass\n',
      test: c`LOG.clear()
@log_calls
def add(a, b=0):
    return a + b
@log_calls
def hello(name):
    return "hi " + name
assert add(2, 3) == 5 and add(5, b=10) == 15 and hello("Asha") == "hi Asha"
assert LOG == ["add(2, 3) -> 5", "add(5, b=10) -> 15", "hello('Asha') -> 'hi Asha'"], f"LOG is {LOG}"
assert add.__name__ == "add"`, solution: 'import functools\n\nLOG = []\n\ndef log_calls(func):\n    @functools.wraps(func)\n    def wrapper(*args, **kwargs):\n        parts = [repr(a) for a in args] + [f"{k}={v!r}" for k, v in kwargs.items()]\n        result = func(*args, **kwargs)\n        LOG.append(f"{func.__name__}({\', \'.join(parts)}) -> {result!r}")\n        return result\n    return wrapper' } },
    { exercise: { task: { en: 'Write a decorator `count_calls` that gives the decorated function an attribute `calls` counting how many times it was called.', hi: 'Decorator `count_calls` likho jo decorate hue function ko attribute `calls` de jo gine ki wo kitni baar bulaya gaya.' }, starter: 'import functools\n\ndef count_calls(func):\n    pass\n',
      test: c`@count_calls
def ping():
    return "pong"
@count_calls
def fact(n):
    return 1 if n <= 1 else n * fact(n - 1)
assert ping.calls == 0
ping(); ping()
assert ping.calls == 2 and fact(5) == 120 and fact.calls == 5 and ping.__name__ == "ping"`, solution: 'import functools\n\ndef count_calls(func):\n    @functools.wraps(func)\n    def wrapper(*args, **kwargs):\n        wrapper.calls += 1\n        return func(*args, **kwargs)\n    wrapper.calls = 0\n    return wrapper' } },
    { exercise: { task: { en: 'Write a decorator `memoize` (don\'t use `functools.cache`/`lru_cache`) that caches results by the positional arguments tuple, so each different input is computed only once.', hi: 'Decorator `memoize` likho (`functools.cache`/`lru_cache` mat use karo) jo positional arguments ke tuple se results cache kare, taaki har alag input ek hi baar calculate ho.' }, starter: 'import functools\n\ndef memoize(func):\n    pass\n',
      test: c`import linecache
src = "".join(linecache.getlines("main.py"))
assert "lru_cache" not in src and "functools.cache" not in src
work = []
@memoize
def slow_add(a, b):
    work.append((a, b))
    return a + b
assert slow_add(1, 2) == 3 and slow_add(1, 2) == 3 and slow_add(2, 1) == 3
assert work == [(1, 2), (2, 1)], "Each different input should run only once"
@memoize
def paths(r, c):
    return 1 if r == 0 or c == 0 else paths(r - 1, c) + paths(r, c - 1)
assert paths(16, 16) == 601080390`, solution: 'import functools\n\ndef memoize(func):\n    cache = {}\n\n    @functools.wraps(func)\n    def wrapper(*args):\n        if args not in cache:\n            cache[args] = func(*args)\n        return cache[args]\n    return wrapper' } },
    { exercise: { task: { en: 'Write a decorator `timer` that measures each call with `time.perf_counter()`, stores the seconds in `wrapper.last_time`, and returns the function\'s result (don\'t print).', hi: 'Decorator `timer` likho jo har call ko `time.perf_counter()` se naape, seconds `wrapper.last_time` mein rakhe, aur function ka result lautaye (print mat karo).' }, starter: 'import functools\nimport time\n\ndef timer(func):\n    pass\n',
      test: c`@timer
def total(n):
    return sum(range(n))
assert total(100000) == 4999950000
assert isinstance(total.last_time, float) and 0 <= total.last_time < 5
first = total.last_time
total(10)
assert total.last_time != first or total.last_time >= 0
assert total.__name__ == "total"`, solution: 'import functools\nimport time\n\ndef timer(func):\n    @functools.wraps(func)\n    def wrapper(*args, **kwargs):\n        start = time.perf_counter()\n        result = func(*args, **kwargs)\n        wrapper.last_time = time.perf_counter() - start\n        return result\n    wrapper.last_time = None\n    return wrapper' } },
    { exercise: { task: { en: 'Write a decorator `positive_only` that raises `ValueError` if any argument (positional or keyword) is a number below 0, otherwise calls the function.', hi: 'Decorator `positive_only` likho jo koi bhi argument (positional ya keyword) 0 se kam number ho to `ValueError` de, warna function bulaye.' }, starter: 'import functools\n\ndef positive_only(func):\n    pass\n',
      test: c`@positive_only
def area(w, h=1):
    return w * h
assert area(3, 4) == 12 and area(5) == 5 and area(0, h=2) == 0
for bad in [lambda: area(-1, 2), lambda: area(2, h=-3)]:
    try:
        bad()
        raise AssertionError("Negative numbers should raise ValueError")
    except ValueError:
        pass`, solution: 'import functools\n\ndef positive_only(func):\n    @functools.wraps(func)\n    def wrapper(*args, **kwargs):\n        for value in list(args) + list(kwargs.values()):\n            if isinstance(value, (int, float)) and value < 0:\n                raise ValueError(f"Negative value: {value}")\n        return func(*args, **kwargs)\n    return wrapper' } },
    { exercise: { task: { en: 'Write a decorator **with an argument**, `fallback(default)`: if the function raises any `Exception`, return `default` instead.', hi: '**Argument wala** decorator `fallback(default)` likho: function koi bhi `Exception` de to uski jagah `default` lautao.' }, starter: 'import functools\n\ndef fallback(default):\n    pass\n',
      test: c`@fallback(0)
def to_int(s):
    return int(s)
@fallback("unknown")
def first_word(text):
    return text.split()[0]
assert to_int("42") == 42 and to_int("abc") == 0
assert first_word("hello world") == "hello" and first_word("") == "unknown"
assert to_int.__name__ == "to_int"`, solution: 'import functools\n\ndef fallback(default):\n    def decorator(func):\n        @functools.wraps(func)\n        def wrapper(*args, **kwargs):\n            try:\n                return func(*args, **kwargs)\n            except Exception:\n                return default\n        return wrapper\n    return decorator' } },
    { exercise: { task: { en: 'Write `repeat(times)`: a decorator that calls the function `times` times and returns a list of the results.', hi: '`repeat(times)` likho: aisa decorator jo function ko `times` baar bulaye aur results ki list lautaye.' }, starter: 'import functools\n\ndef repeat(times):\n    pass\n',
      test: c`counter = {"n": 0}
@repeat(3)
def tick(step=1):
    counter["n"] += step
    return counter["n"]
assert tick() == [1, 2, 3] and tick(step=10) == [13, 23, 33]
@repeat(0)
def never():
    return 1
assert never() == [] and tick.__name__ == "tick"`, solution: 'import functools\n\ndef repeat(times):\n    def decorator(func):\n        @functools.wraps(func)\n        def wrapper(*args, **kwargs):\n            return [func(*args, **kwargs) for _ in range(times)]\n        return wrapper\n    return decorator' } },
    { exercise: { task: { en: 'Write `retry(times)`: call the function again when it raises an exception, up to `times` attempts in total. If every attempt fails, re-raise the **last** exception.', hi: '`retry(times)` likho: function exception de to use dobara bulao, kul `times` koshishon tak. Har koshish fail ho to **aakhri** exception phir se raise karo.' }, starter: 'import functools\n\ndef retry(times):\n    pass\n',
      test: c`attempts = []
@retry(4)
def flaky():
    attempts.append(1)
    if len(attempts) < 3:
        raise ConnectionError(f"fail {len(attempts)}")
    return "ok"
assert flaky() == "ok" and len(attempts) == 3
@retry(2)
def always_bad():
    attempts.append(2)
    raise TimeoutError("slow")
try:
    always_bad()
    raise AssertionError("Should re-raise after all attempts")
except TimeoutError:
    pass
assert attempts.count(2) == 2, "Exactly 2 attempts for retry(2)"`, solution: 'import functools\n\ndef retry(times):\n    def decorator(func):\n        @functools.wraps(func)\n        def wrapper(*args, **kwargs):\n            for attempt in range(times):\n                try:\n                    return func(*args, **kwargs)\n                except Exception:\n                    if attempt == times - 1:\n                        raise\n        return wrapper\n    return decorator' } },
    { exercise: { task: { en: 'Write `require_role(role)`: the decorated function\'s first argument is a user dict; raise `PermissionError` unless `user["role"] == role`.', hi: '`require_role(role)` likho: decorate hue function ka pehla argument user dict hai; jab tak `user["role"] == role` na ho, `PermissionError` do.' }, starter: 'import functools\n\ndef require_role(role):\n    pass\n',
      test: c`@require_role("admin")
def delete_user(user, target):
    return f"{user['name']} deleted {target}"
admin = {"name": "Asha", "role": "admin"}
student = {"name": "Ravi", "role": "student"}
assert delete_user(admin, "spam_bot") == "Asha deleted spam_bot"
try:
    delete_user(student, "Asha")
    raise AssertionError("A student must not delete users")
except PermissionError:
    pass`, solution: 'import functools\n\ndef require_role(role):\n    def decorator(func):\n        @functools.wraps(func)\n        def wrapper(user, *args, **kwargs):\n            if user.get("role") != role:\n                raise PermissionError(f"{role} only")\n            return func(user, *args, **kwargs)\n        return wrapper\n    return decorator' } },
    { exercise: { task: { en: 'Write a registering decorator `command(name)` that stores functions in the dict `COMMANDS`, and `run(line)` that splits a line like `"add 2 3"` into a command name and int arguments and calls the right function (`"unknown command"` otherwise). Register `add` and `mul`.', hi: 'Register karne wala decorator `command(name)` likho jo functions dict `COMMANDS` mein rakhe, aur `run(line)` jo `"add 2 3"` jaisi line ko command naam aur int arguments mein tod kar sahi function bulaye (warna `"unknown command"`). `add` aur `mul` register karo.' }, starter: 'COMMANDS = {}\n',
      test: c`assert set(COMMANDS) >= {"add", "mul"}
assert run("add 2 3") == 5 and run("mul 4 5 2") == 40 and run("pow 2 3") == "unknown command"
assert COMMANDS["add"].__name__ != "wrapper", "Return the function unchanged"`, solution: 'COMMANDS = {}\n\n\ndef command(name):\n    def decorator(func):\n        COMMANDS[name] = func\n        return func\n    return decorator\n\n\n@command("add")\ndef add(*nums):\n    return sum(nums)\n\n\n@command("mul")\ndef mul(*nums):\n    result = 1\n    for n in nums:\n        result *= n\n    return result\n\n\ndef run(line):\n    name, *args = line.split()\n    if name not in COMMANDS:\n        return "unknown command"\n    return COMMANDS[name](*map(int, args))' } },
    { exercise: { task: { en: 'Write `limit_calls(n)`: the function may be called at most `n` times; after that, raise `RuntimeError`.', hi: '`limit_calls(n)` likho: function zyada se zyada `n` baar bulaya ja sake; uske baad `RuntimeError` do.' }, starter: 'import functools\n\ndef limit_calls(n):\n    pass\n',
      test: c`@limit_calls(2)
def free_trial(x):
    return x * 2
assert free_trial(1) == 2 and free_trial(5) == 10
try:
    free_trial(3)
    raise AssertionError("The third call should raise RuntimeError")
except RuntimeError:
    pass
@limit_calls(1)
def other():
    return "ok"
assert other() == "ok", "Each decorated function has its own limit"`, solution: 'import functools\n\ndef limit_calls(n):\n    def decorator(func):\n        calls = 0\n\n        @functools.wraps(func)\n        def wrapper(*args, **kwargs):\n            nonlocal calls\n            if calls >= n:\n                raise RuntimeError("Call limit reached")\n            calls += 1\n            return func(*args, **kwargs)\n        return wrapper\n    return decorator' } },
    { exercise: { task: { en: 'Write a **class** decorator `CallCounter`: `__init__(self, func)` stores the function and `count = 0`; `__call__` increases the count and calls the function. Use it on `greet`.', hi: '**Class** decorator `CallCounter` likho: `__init__(self, func)` function aur `count = 0` rakhe; `__call__` count badhaaye aur function bulaye. Ise `greet` par lagao.' }, starter: 'class CallCounter:\n    pass\n\n\ndef greet(name):\n    return "Hi " + name\n',
      test: c`assert isinstance(greet, CallCounter), "Decorate greet with @CallCounter"
start = greet.count
assert greet("Asha") == "Hi Asha" and greet("Ravi") == "Hi Ravi" and greet.count == start + 2`, solution: 'class CallCounter:\n    def __init__(self, func):\n        self.func = func\n        self.count = 0\n\n    def __call__(self, *args, **kwargs):\n        self.count += 1\n        return self.func(*args, **kwargs)\n\n\n@CallCounter\ndef greet(name):\n    return "Hi " + name' } },
    { exercise: { task: { en: 'Write decorators `bold` (wraps the result in `<b>…</b>`) and `italic` (`<i>…</i>`). Decorate `title()` so that it returns `<b><i>CodeSeekho</i></b>`, then print it.', hi: 'Decorators `bold` (result ko `<b>…</b>` mein lapete) aur `italic` (`<i>…</i>`) likho. `title()` ko aise decorate karo ki wo `<b><i>CodeSeekho</i></b>` lautaye, phir print karo.' }, starter: 'def title():\n    return "CodeSeekho"\n',
      test: c`assert bold(lambda: "x")() == "<b>x</b>" and italic(lambda: "x")() == "<i>x</i>"
assert title() == "<b><i>CodeSeekho</i></b>", "Check the order of stacked decorators"
assert rerun() == "<b><i>CodeSeekho</i></b>"`, solution: 'import functools\n\n\ndef bold(func):\n    @functools.wraps(func)\n    def wrapper(*args, **kwargs):\n        return f"<b>{func(*args, **kwargs)}</b>"\n    return wrapper\n\n\ndef italic(func):\n    @functools.wraps(func)\n    def wrapper(*args, **kwargs):\n        return f"<i>{func(*args, **kwargs)}</i>"\n    return wrapper\n\n\n@bold\n@italic\ndef title():\n    return "CodeSeekho"\n\n\nprint(title())' } },
  ],
};
