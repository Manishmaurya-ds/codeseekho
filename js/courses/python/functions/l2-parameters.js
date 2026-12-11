// Python › Functions › 2. Parameters in depth: defaults, keyword args, *args, **kwargs. Original lesson written for CodeSeekho.
const c = String.raw;

export default {
  id: 'function-parameters',
  title: { en: 'Parameters in depth: defaults, keyword arguments, *args, **kwargs', hi: 'Parameters gehraai se: defaults, keyword arguments, *args, **kwargs' },
  blocks: [
    { en: `Python gives you flexible ways to pass values into functions. You already rely on them every day: \`print(a, b, sep="-", end="")\` takes **any number** of values (\`*args\`) and **optional keyword arguments** with defaults. Libraries like pandas and scikit-learn have functions with dozens of optional keyword parameters, e.g. \`pd.read_csv("file.csv", sep=";", header=0)\`.

| Feature | Example | Meaning |
|---|---|---|
| Positional arguments | \`area(3, 4)\` | matched by order |
| Keyword arguments | \`area(h=4, w=3)\` | matched by name; order doesn't matter |
| Default values | \`def greet(name, greeting="Hello")\` | optional; used when not given |
| \`*args\` | \`def total(*nums)\` | any number of extra positional values, as a **tuple** |
| \`**kwargs\` | \`def profile(**info)\` | any number of extra keyword values, as a **dict** |
| Keyword-only | \`def f(a, *, b)\` | b must be passed by name |
| Unpacking in a call | \`f(*my_list)\`, \`f(**my_dict)\` | spread a list/dict into arguments |

Order in a definition: normal parameters, then defaults, then \`*args\`, then keyword-only, then \`**kwargs\`.`,
      hi: `Python functions mein values bhejne ke lachile tareeke deta hai. Aap roz inpar bharosa karte ho: \`print(a, b, sep="-", end="")\` **kitni bhi** values (\`*args\`) aur defaults wale **optional keyword arguments** leta hai. pandas aur scikit-learn jaisi libraries ke functions mein darjanon optional keyword parameters hote hain, jaise \`pd.read_csv("file.csv", sep=";", header=0)\`.

| Feature | Example | Matlab |
|---|---|---|
| Positional arguments | \`area(3, 4)\` | kram se match |
| Keyword arguments | \`area(h=4, w=3)\` | naam se match; kram maayne nahi |
| Default values | \`def greet(name, greeting="Hello")\` | optional; na diya to default |
| \`*args\` | \`def total(*nums)\` | kitni bhi extra positional values, **tuple** ki tarah |
| \`**kwargs\` | \`def profile(**info)\` | kitni bhi extra keyword values, **dict** ki tarah |
| Keyword-only | \`def f(a, *, b)\` | b naam se hi dena hoga |
| Call mein unpacking | \`f(*my_list)\`, \`f(**my_dict)\` | list/dict ko arguments mein phailao |

Definition mein kram: normal parameters, phir defaults, phir \`*args\`, phir keyword-only, phir \`**kwargs\`.` },

    { h: { en: 'Keyword arguments and defaults', hi: 'Keyword arguments aur defaults' } },
    { title: { en: 'Optional settings with defaults', hi: 'Defaults se optional settings' },
      code: c`def greet(name, greeting="Namaste", punctuation="!"):
    return f"{greeting}, {name}{punctuation}"

print(greet("Asha"))
print(greet("Ravi", "Hello"))
print(greet("Meera", punctuation="."))
print(greet(punctuation="?", name="Om", greeting="Hi"))

def price_with_tax(amount, rate=18, discount=0):
    after = amount * (1 - discount / 100)
    return round(after * (1 + rate / 100), 2)

print(price_with_tax(1000), price_with_tax(1000, rate=5), price_with_tax(1000, discount=10))` },
    { how: { en: `- **Line 4** only the required \`name\`; the defaults fill in → Namaste, Asha!
- **Line 5** a second positional argument replaces the first default.
- **Line 6** skip greeting but set punctuation **by name**.
- **Line 7** all by name, in any order.
- **Lines 9–13** GST at 18% unless told otherwise → 1180.0, 1050.0, 1062.0.`,
      hi: `- **Line 4** sirf zaroori \`name\`; defaults bhar jaate hain → Namaste, Asha!
- **Line 5** doosra positional argument pehla default badalta hai.
- **Line 6** greeting chhodo par punctuation **naam se** set karo.
- **Line 7** sab naam se, kisi bhi kram mein.
- **Line 9–13** 18% GST jab tak kuch aur na kaha jaaye → 1180.0, 1050.0, 1062.0.` } },
    { warn: { en: `**Mutable default trap:** \`def add(item, items=[])\` creates the list **once**, when the function is defined, and every call shares it, so items pile up across calls. Use \`items=None\` and inside write \`if items is None: items = []\`.`,
      hi: `**Mutable default jaal:** \`def add(item, items=[])\` list **ek baar** banata hai, jab function define hota hai, aur har call use share karta hai, isliye calls ke paar items jamaa hote jaate hain. \`items=None\` use karo aur andar \`if items is None: items = []\` likho.` } },
    { title: { en: 'The mutable default trap and the fix', hi: 'Mutable default jaal aur uska ilaaj' },
      code: c`def add_bad(item, cart=[]):
    cart.append(item)
    return cart

print(add_bad("pen"))
print(add_bad("book"))

def add_good(item, cart=None):
    if cart is None:
        cart = []
    cart.append(item)
    return cart

print(add_good("pen"))
print(add_good("book"))` },
    { how: { en: `- **Lines 5–6** the second call still sees "pen": ['pen'] then ['pen', 'book']. Surprise!
- **Lines 14–15** with \`None\` as the default, each call creates a fresh list: ['pen'] then ['book'].`,
      hi: `- **Line 5–6** doosre call ko abhi bhi "pen" dikhta hai: ['pen'] phir ['pen', 'book']. Surprise!
- **Line 14–15** \`None\` default ke saath har call nayi list banata hai: ['pen'] phir ['book'].` } },

    { h: { en: '*args: any number of positional arguments', hi: '*args: kitne bhi positional arguments' } },
    { title: { en: 'Functions like sum and max', hi: 'sum aur max jaise functions' },
      code: c`def total(*nums):
    print("Received:", nums)
    return sum(nums)

print(total(1, 2, 3))
print(total())

def describe(title, *items):
    return title + ": " + ", ".join(items)

print(describe("Fruits", "apple", "mango", "kiwi"))

values = [4, 8, 15]
print(total(*values))` },
    { how: { en: `- **Line 1** the \`*\` collects all positional arguments into a **tuple** named \`nums\` (the name \`args\` is just a convention).
- **Lines 5–6** (1, 2, 3) → 6; with no arguments the tuple is empty → 0.
- **Line 8** normal parameters come first; the rest go into \`items\`.
- **Line 14** \`*values\` in a **call** does the reverse: it spreads the list into separate arguments, like calling total(4, 8, 15) → 27.`,
      hi: `- **Line 1** \`*\` saare positional arguments ko \`nums\` naam ke **tuple** mein ikattha karta hai (\`args\` naam bas ek riwaaz hai).
- **Line 5–6** (1, 2, 3) → 6; bina arguments tuple khaali → 0.
- **Line 8** normal parameters pehle; baaki \`items\` mein.
- **Line 14** **call** mein \`*values\` ulta karta hai: list ko alag arguments mein phailata hai, total(4, 8, 15) jaisa → 27.` } },

    { h: { en: '**kwargs and keyword-only parameters', hi: '**kwargs aur keyword-only parameters' } },
    { title: { en: 'Flexible named options', hi: 'Lachile named options' },
      code: c`def profile(name, **details):
    print(name, details)
    for key, value in details.items():
        print(f"  {key}: {value}")

profile("Asha", city="Delhi", age=21, skills="Python")

settings = {"sep": " | ", "end": "!\n"}
print("a", "b", "c", **settings)

def make_report(data, *, decimals=2, title="Report"):
    return f"{title}: {round(sum(data) / len(data), decimals)}"

print(make_report([1, 2, 2], decimals=1))
print(make_report([1, 2, 2], title="Avg"))` },
    { how: { en: `- **Lines 1–6** \`**details\` collects every extra **keyword** argument into a **dict** → {'city': 'Delhi', 'age': 21, 'skills': 'Python'}.
- **Lines 8–9** \`**settings\` in a call spreads a dict into keyword arguments: like print("a", "b", "c", sep=" | ", end="!\\n") → a | b | c!
- **Line 11** the bare \`*\` means everything after it is **keyword-only**: you must write \`decimals=1\`, not just \`1\`. This prevents mix-ups when a function has many options.
- Output: Report: 1.7 and Avg: 1.67.`,
      hi: `- **Line 1–6** \`**details\` har extra **keyword** argument ko **dict** mein ikattha karta hai → {'city': 'Delhi', 'age': 21, 'skills': 'Python'}.
- **Line 8–9** call mein \`**settings\` dict ko keyword arguments mein phailata hai: print("a", "b", "c", sep=" | ", end="!\\n") jaisa → a | b | c!
- **Line 11** akela \`*\` matlab uske baad sab **keyword-only** hai: \`decimals=1\` likhna hoga, sirf \`1\` nahi. Bahut options wale function mein gadbad rokta hai.
- Output: Report: 1.7 aur Avg: 1.67.` } },
    { run: false, title: { en: 'Errors with arguments', hi: 'Arguments ke errors' },
      code: c`def f(a, b=2): ...
f(b=3)              # TypeError: missing 1 required positional argument: 'a'
f(1, a=5)           # TypeError: got multiple values for argument 'a'
f(a=1, 2)           # SyntaxError: positional argument follows keyword argument
def g(a=1, b): ...  # SyntaxError: non-default argument follows default argument` },
    { tip: { en: `Use defaults for options that usually stay the same, keyword arguments at the call site when a value's meaning isn't obvious (\`resize(img, keep_ratio=True)\` beats \`resize(img, True)\`), \`*args\` for "any number of the same kind of thing", and \`**kwargs\` to accept or pass on extra options.`,
      hi: `Jo options aam taur par same rehte hain unke liye defaults, call par keyword arguments jab value ka matlab saaf na ho (\`resize(img, keep_ratio=True)\` \`resize(img, True)\` se behtar), "ek hi tarah ki kitni bhi cheezein" ke liye \`*args\`, aur extra options lene ya aage bhejne ke liye \`**kwargs\`.` } },

    { h: { en: 'Practice: quick check', hi: 'Practice: jaldi check' } },
    { quiz: [
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'def f(a, b=10):\n    return a + b\nprint(f(1), f(1, 2), f(b=5, a=1))', answer: '11 3 6', out: true, why: { en: 'Default, positional, keyword.', hi: 'Default, positional, keyword.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'def f(*a):\n    return len(a)\nprint(f(), f(1, 2, 3))', answer: '0 3', out: true, why: { en: '*a collects a tuple.', hi: '*a tuple ikattha karta hai.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'def f(**k):\n    return sorted(k)\nprint(f(x=1, a=2))', answer: "['a', 'x']", out: true, why: { en: '**k collects a dict; sorted gives its keys.', hi: '**k dict ikattha karta hai; sorted keys deta hai.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'def f(a, b, c):\n    return a * 100 + b * 10 + c\nprint(f(*[1, 2, 3]))', answer: '123', out: true, why: { en: '*list spreads into a, b, c.', hi: '*list a, b, c mein phailti hai.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'def add(x, items=[]):\n    items.append(x)\n    return items\nadd(1)\nprint(add(2))', answer: '[1, 2]', out: true, why: { en: 'The default list is shared between calls.', hi: 'Default list calls ke beech share hoti hai.' } },
      { q: { en: 'Given def f(a, *, b): which call works?', hi: 'def f(a, *, b): ke saath kaunsa call chalega?' }, options: ['f(1, 2)', 'f(1, b=2)', 'f(a=1, 2)', 'f(b=2)'], answer: 1, why: { en: 'b is keyword-only and a is required.', hi: 'b keyword-only hai aur a zaroori.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print(*["a", "b"], sep="-")', answer: 'a-b', out: true, why: { en: 'The list is spread into print.', hi: 'List print mein phaili.' } },
    ] },

    { h: { en: 'Practice: write the functions', hi: 'Practice: functions likho' } },
    { exercise: { task: { en: 'Write `power(base, exp=2)` that returns base ** exp. `power(5)` should give 25.', hi: '`power(base, exp=2)` likho jo base ** exp return kare. `power(5)` 25 de.' }, starter: 'def power(base, exp=2):\n    pass\n',
      test: c`assert power(5) == 25 and power(2, 10) == 1024 and power(exp=3, base=2) == 8`, solution: 'def power(base, exp=2):\n    return base ** exp' } },
    { exercise: { task: { en: 'Write `greet(name, greeting="Namaste")` that returns `"GREETING, NAME!"`.', hi: '`greet(name, greeting="Namaste")` likho jo `"GREETING, NAME!"` return kare.' }, starter: 'def greet(name, greeting="Namaste"):\n    pass\n',
      test: c`assert greet("Asha") == "Namaste, Asha!"
assert greet("Ravi", "Hello") == "Hello, Ravi!"
assert greet(greeting="Hi", name="Om") == "Hi, Om!"`, solution: 'def greet(name, greeting="Namaste"):\n    return f"{greeting}, {name}!"' } },
    { exercise: { task: { en: 'Write `final_price(amount, gst=18, discount=0)`: apply the discount % first, then add GST %, and return the result rounded to 2 decimals.', hi: '`final_price(amount, gst=18, discount=0)` likho: pehle discount % lagao, phir GST % jodo, aur result 2 decimal round karke return karo.' }, starter: 'def final_price(amount, gst=18, discount=0):\n    pass\n',
      test: c`def ref(a, g=18, d=0):
    return round(a * (1 - d / 100) * (1 + g / 100), 2)
assert final_price(1000) == ref(1000)
assert final_price(1000, 5) == ref(1000, 5)
assert final_price(1000, discount=10) == ref(1000, d=10)
assert final_price(250, gst=12, discount=20) == ref(250, 12, 20)`, solution: 'def final_price(amount, gst=18, discount=0):\n    after = amount * (1 - discount / 100)\n    return round(after * (1 + gst / 100), 2)' } },
    { exercise: { task: { en: 'Write `average(*nums)` that returns the average of any number of values, or `0` if none are given.', hi: '`average(*nums)` likho jo kitni bhi values ka average return kare, ya koi na di jaaye to `0`.' }, starter: 'def average(*nums):\n    pass\n',
      test: c`assert average(1, 2, 3) == 2
assert average(10) == 10
assert average() == 0
assert average(1.5, 2.5) == 2`, solution: 'def average(*nums):\n    if not nums:\n        return 0\n    return sum(nums) / len(nums)' } },
    { exercise: { task: { en: 'Write `my_max(*values)` that returns the largest of its arguments **without** using `max()`, or `None` if there are none.', hi: '`max()` **ke bina** `my_max(*values)` likho jo arguments mein sabse bada return kare, ya koi na ho to `None`.' }, starter: 'def my_max(*values):\n    pass\n',
      test: c`import linecache
assert "max(" not in "".join(linecache.getlines("main.py")).replace("my_max(", ""), "Don't use max()"
assert my_max(3, 9, 2) == 9 and my_max(-5, -2) == -2 and my_max(7) == 7 and my_max() is None`, solution: 'def my_max(*values):\n    if not values:\n        return None\n    best = values[0]\n    for v in values:\n        if v > best:\n            best = v\n    return best' } },
    { exercise: { task: { en: 'Write `join_words(*words, sep=" ")` that returns the words joined with `sep` (sep is keyword-only because it comes after *words).', hi: '`join_words(*words, sep=" ")` likho jo shabdon ko `sep` se jod kar return kare (sep keyword-only hai kyunki *words ke baad hai).' }, starter: 'def join_words(*words, sep=" "):\n    pass\n',
      test: c`assert join_words("a", "b", "c") == "a b c"
assert join_words("x", "y", sep="-") == "x-y"
assert join_words() == ""`, solution: 'def join_words(*words, sep=" "):\n    return sep.join(words)' } },
    { exercise: { task: { en: 'Write `build_profile(name, **info)` that returns a dict with `"name"` plus all the extra keyword arguments.', hi: '`build_profile(name, **info)` likho jo `"name"` aur saare extra keyword arguments wali dict return kare.' }, starter: 'def build_profile(name, **info):\n    pass\n',
      test: c`assert build_profile("Asha", city="Delhi", age=21) == {"name": "Asha", "city": "Delhi", "age": 21}
assert build_profile("Om") == {"name": "Om"}`, solution: 'def build_profile(name, **info):\n    profile = {"name": name}\n    profile.update(info)\n    return profile' } },
    { exercise: { task: { en: 'Write `format_kv(**pairs)` that returns the pairs as `"k1=v1; k2=v2"` in the order given.', hi: '`format_kv(**pairs)` likho jo jodiyon ko diye kram mein `"k1=v1; k2=v2"` ki tarah return kare.' }, starter: 'def format_kv(**pairs):\n    pass\n',
      test: c`assert format_kv(a=1, b="x") == "a=1; b=x"
assert format_kv() == ""
assert format_kv(theme="dark") == "theme=dark"`, solution: 'def format_kv(**pairs):\n    return "; ".join(f"{k}={v}" for k, v in pairs.items())' } },
    { exercise: { task: { en: 'Fix the mutable default bug so that each call without a list starts with a new empty list.', hi: 'Mutable default bug theek karo taaki bina list ke har call nayi khaali list se shuru ho.' }, starter: 'def add_task(task, tasks=[]):\n    tasks.append(task)\n    return tasks\n',
      test: c`assert add_task("a") == ["a"]
assert add_task("b") == ["b"], "The second call must not remember 'a'"
mine = ["x"]
assert add_task("y", mine) == ["x", "y"]`, solution: 'def add_task(task, tasks=None):\n    if tasks is None:\n        tasks = []\n    tasks.append(task)\n    return tasks' } },
    { exercise: { task: { en: 'Write `rect_area(w, h)`. Then call it with the list `dims` **unpacked** with `*`, and with the dict `sizes` unpacked with `**`, printing both results.', hi: '`rect_area(w, h)` likho. Phir use `*` se **unpack** ki list `dims` ke saath, aur `**` se unpack dict `sizes` ke saath call karke dono results print karo.' }, starter: 'dims = [3, 4]\nsizes = {"h": 10, "w": 2}\n',
      test: c`import linecache
src = "".join(linecache.getlines("main.py"))
assert "*dims" in src and "**sizes" in src, "Call rect_area(*dims) and rect_area(**sizes)"
assert rect_area(3, 4) == 12
assert rerun() == "12\n20"`, solution: 'dims = [3, 4]\nsizes = {"h": 10, "w": 2}\n\ndef rect_area(w, h):\n    return w * h\n\nprint(rect_area(*dims))\nprint(rect_area(**sizes))' } },
    { exercise: { task: { en: 'Write `summary(data, *, decimals=2)` (decimals is keyword-only) that returns `(min, max, mean)` with the mean rounded to `decimals`.', hi: '`summary(data, *, decimals=2)` likho (decimals keyword-only) jo `(min, max, mean)` return kare, mean `decimals` tak round.' }, starter: 'def summary(data, *, decimals=2):\n    pass\n',
      test: c`assert summary([1, 2, 2]) == (1, 2, round(5 / 3, 2))
assert summary([1, 2, 2], decimals=0) == (1, 2, round(5 / 3, 0))
try:
    summary([1, 2], 3)
    assert False, "decimals must be keyword-only (use *)"
except TypeError:
    pass`, solution: 'def summary(data, *, decimals=2):\n    return min(data), max(data), round(sum(data) / len(data), decimals)' } },
    { exercise: { task: { en: 'Write `percent(part, whole, digits=1)` that returns the percentage as text like `"45.0%"`, and returns `"N/A"` when whole is 0.', hi: '`percent(part, whole, digits=1)` likho jo percentage `"45.0%"` jaise text mein return kare, aur whole 0 ho to `"N/A"`.' }, starter: 'def percent(part, whole, digits=1):\n    pass\n',
      test: c`assert percent(9, 20) == "45.0%"
assert percent(1, 3, digits=2) == "33.33%"
assert percent(5, 0) == "N/A"
assert percent(0, 7, 0) == "0%"`, solution: 'def percent(part, whole, digits=1):\n    if whole == 0:\n        return "N/A"\n    return f"{part / whole * 100:.{digits}f}%"' } },
    { exercise: { task: { en: 'Write `log(message, *values, level="INFO")` that returns `"[LEVEL] message v1 v2 ..."` (values joined with spaces after the message; no extra space if there are none).', hi: '`log(message, *values, level="INFO")` likho jo `"[LEVEL] message v1 v2 ..."` return kare (message ke baad values spaces se; na hon to faltu space nahi).' }, starter: 'def log(message, *values, level="INFO"):\n    pass\n',
      test: c`assert log("Started") == "[INFO] Started"
assert log("Loaded", 120, "rows") == "[INFO] Loaded 120 rows"
assert log("Disk", "full", level="ERROR") == "[ERROR] Disk full"`, solution: 'def log(message, *values, level="INFO"):\n    parts = [message] + [str(v) for v in values]\n    return f"[{level}] " + " ".join(parts)' } },
    { exercise: { task: { en: 'Write `merge_settings(defaults, **overrides)` that returns a **new** dict: a copy of defaults updated with the overrides (defaults must stay unchanged).', hi: '`merge_settings(defaults, **overrides)` likho jo **nayi** dict return kare: defaults ki copy, overrides se update (defaults na badle).' }, starter: 'def merge_settings(defaults, **overrides):\n    pass\n',
      test: c`d = {"theme": "light", "font": 14}
r = merge_settings(d, theme="dark", lang="hi")
assert r == {"theme": "dark", "font": 14, "lang": "hi"}
assert d == {"theme": "light", "font": 14}, "Don't change defaults"`, solution: 'def merge_settings(defaults, **overrides):\n    result = defaults.copy()\n    result.update(overrides)\n    return result' } },
    { exercise: { task: { en: 'Write `count_args(*args, **kwargs)` that returns a tuple: (number of positional arguments, sorted list of keyword names).', hi: '`count_args(*args, **kwargs)` likho jo tuple return kare: (positional arguments ki ginti, keyword naamon ki sorted list).' }, starter: 'def count_args(*args, **kwargs):\n    pass\n',
      test: c`assert count_args(1, 2, x=3, a=4) == (2, ["a", "x"])
assert count_args() == (0, [])
assert count_args("only") == (1, [])`, solution: 'def count_args(*args, **kwargs):\n    return len(args), sorted(kwargs)' } },
    { exercise: { task: { en: 'Write `make_table(*rows, header=None)` where each row is a tuple of values; return the rows as text lines with values separated by ` | `, with the header line first if given.', hi: '`make_table(*rows, header=None)` likho jahan har row values ka tuple hai; rows ko text lines ki tarah return karo, values ` | ` se alag, header diya ho to pehle header line.' }, starter: 'def make_table(*rows, header=None):\n    pass\n',
      test: c`assert make_table(("Asha", 91), ("Ravi", 78)) == "Asha | 91\nRavi | 78"
assert make_table(("a", 1), header=("name", "n")) == "name | n\na | 1"
assert make_table() == ""`, solution: 'def make_table(*rows, header=None):\n    lines = []\n    if header is not None:\n        lines.append(" | ".join(str(v) for v in header))\n    for row in rows:\n        lines.append(" | ".join(str(v) for v in row))\n    return "\\n".join(lines)' } },
  ],
};
