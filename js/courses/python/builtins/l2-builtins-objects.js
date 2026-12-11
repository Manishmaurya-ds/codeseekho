// Python › Built-in functions › 2. Inspecting objects: type, isinstance, id, hash, dir, getattr... Original lesson written for CodeSeekho.
const c = String.raw;

export default {
  id: 'builtins-objects',
  title: { en: 'Built-in functions 2: type, isinstance, id, dir, getattr and more', hi: 'Built-in functions 2: type, isinstance, id, dir, getattr aur aur' },
  blocks: [
    { en: `These built-ins let a program **look at its own objects**: what type is this, is it the same object as that, what methods does it have, can I call it? They're essential for debugging, for writing functions that accept different kinds of input, and for understanding libraries.

| Function | Answers |
|---|---|
| \`type(x)\` | the exact type (class) of x |
| \`isinstance(x, T)\` | is x a T (or a subclass of T)? T may be a tuple of types |
| \`id(x)\` | a number that identifies the object while it exists; \`a is b\` ⇔ \`id(a) == id(b)\` |
| \`hash(x)\` | the hash used by dicts and sets (only for immutable objects) |
| \`callable(x)\` | can x be called with \`()\`? |
| \`dir(x)\` | the names (attributes and methods) available on x |
| \`help(x)\` | the documentation of x (docstrings) |
| \`getattr / setattr / hasattr / delattr\` | read / set / check / delete an attribute by **name** (a string) |
| \`vars(x)\` | the attribute dict of an object |
| \`eval / exec\` | run Python code from a string (⚠️ dangerous with untrusted input) |`,
      hi: `Ye built-ins program ko **apne objects dekhne** dete hain: ye kis type ka hai, kya ye usi object ke barabar hai, iske kaunse methods hain, kya ise call kar sakte hain? Debugging ke liye, alag-alag input lene wale functions likhne ke liye, aur libraries samajhne ke liye zaroori hain.

| Function | Jawab |
|---|---|
| \`type(x)\` | x ka bilkul type (class) |
| \`isinstance(x, T)\` | kya x T hai (ya T ki subclass)? T types ka tuple ho sakta hai |
| \`id(x)\` | ek number jo object ko pehchaanta hai jab tak wo hai; \`a is b\` ⇔ \`id(a) == id(b)\` |
| \`hash(x)\` | dicts aur sets ka hash (sirf immutable objects ke liye) |
| \`callable(x)\` | kya x ko \`()\` se call kar sakte hain? |
| \`dir(x)\` | x par maujood naam (attributes aur methods) |
| \`help(x)\` | x ki documentation (docstrings) |
| \`getattr / setattr / hasattr / delattr\` | attribute ko **naam** (string) se padho / set / check / delete karo |
| \`vars(x)\` | object ki attribute dict |
| \`eval / exec\` | string se Python code chalao (⚠️ untrusted input ke saath khatarnaak) |` },

    { h: { en: 'type and isinstance', hi: 'type aur isinstance' } },
    { title: { en: 'Handling different kinds of input', hi: 'Alag tarah ke input sambhalna' },
      code: c`for value in [42, 3.5, "hi", [1, 2], (1,), {"a": 1}, None, True]:
    print(repr(value), type(value).__name__)

def to_number(x):
    if isinstance(x, bool):
        return int(x)
    if isinstance(x, (int, float)):
        return x
    if isinstance(x, str):
        return float(x.replace(",", ""))
    return None

print([to_number(v) for v in [5, 2.5, "1,250", True, [1]]])
print(type(True) == int, isinstance(True, int))` },
    { how: { en: `- **Lines 1–2** \`type(x).__name__\` gives the type's name as text: int, float, str, list, tuple, dict, NoneType, bool.
- **Lines 4–11** a function that accepts several input types and converts each sensibly. \`isinstance\` takes a **tuple** to accept several types. The bool check comes first because \`True\` is also an int.
- **Line 13** [5, 2.5, 1250.0, 1, None].
- **Line 14** \`type(True) == int\` is False (its exact type is bool), but \`isinstance(True, int)\` is True, because bool is a **subclass** of int. Prefer \`isinstance\` in real code.`,
      hi: `- **Line 1–2** \`type(x).__name__\` type ka naam text mein deta hai: int, float, str, list, tuple, dict, NoneType, bool.
- **Line 4–11** function jo kai input types leta hai aur har ek ko samajhdaari se badalta hai. \`isinstance\` kai types ke liye **tuple** leta hai. bool check pehle kyunki \`True\` int bhi hai.
- **Line 13** [5, 2.5, 1250.0, 1, None].
- **Line 14** \`type(True) == int\` False hai (bilkul type bool hai), par \`isinstance(True, int)\` True, kyunki bool int ki **subclass** hai. Asli code mein \`isinstance\` behtar.` } },

    { h: { en: 'id, is and ==', hi: 'id, is aur ==' } },
    { en: `- \`==\` asks "**equal value**?"; \`is\` asks "**the very same object**?".
- Two different lists with the same items are \`==\` but not \`is\`.
- Use \`is\` only for singletons: \`x is None\`, \`x is True\`. For numbers and strings always use \`==\` (small ints and some strings happen to be shared by Python, so \`is\` may *seem* to work, then fail for bigger values).`,
      hi: `- \`==\` poochhta hai "**barabar value**?"; \`is\` poochhta hai "**bilkul wahi object**?".
- Same items wali do alag lists \`==\` hain par \`is\` nahi.
- \`is\` sirf singletons ke liye: \`x is None\`, \`x is True\`. Numbers aur strings ke liye hamesha \`==\` (chhote ints aur kuch strings Python share karta hai, isliye \`is\` chalta *dikhta* hai, phir badi values par fail hota hai).` },
    { title: { en: 'Same value vs same object', hi: 'Same value vs same object' },
      code: c`a = [1, 2, 3]
b = [1, 2, 3]
c = a
print(a == b, a is b, a is c)
print(id(a) == id(c), id(a) == id(b))

c.append(4)
print(a, b)

x = None
print(x is None, x == None)
print(hash("abc") == hash("abc"), hash((1, 2)) == hash((1, 2)))` },
    { how: { en: `- **Line 4** a and b are equal (True) but different objects (False); c is just another name for a (True).
- **Line 5** the ids confirm it.
- **Lines 7–8** changing through c changes a; b is unaffected.
- **Line 11** \`is None\` is the recommended test.
- **Line 12** equal immutable values have equal hashes, which is how dicts and sets find keys quickly. \`hash([1])\` raises TypeError: lists can change, so they can't be hashed.`,
      hi: `- **Line 4** a aur b barabar (True) par alag objects (False); c bas a ka doosra naam (True).
- **Line 5** ids isi ki pushti karte hain.
- **Line 7–8** c se badlaav a ko badalta hai; b par asar nahi.
- **Line 11** \`is None\` suggested test hai.
- **Line 12** barabar immutable values ke hash barabar hote hain, isi se dicts aur sets keys jaldi dhoondhte hain. \`hash([1])\` TypeError deta hai: lists badal sakti hain, isliye hash nahi hoti.` } },

    { h: { en: 'dir, help, callable and attributes by name', hi: 'dir, help, callable aur naam se attributes' } },
    { title: { en: 'Exploring an object', hi: 'Object ko explore karna' },
      code: c`methods = [m for m in dir("text") if not m.startswith("_")]
print(len(methods), methods[:6])
print(callable(len), callable("text"), callable(str.upper))

word = "python"
action = "upper"
print(getattr(word, action)())
print(hasattr(word, "title"), hasattr(word, "fly"))
print(getattr(word, "fly", "no such method"))

class Settings:
    pass
s = Settings()
for key, value in {"theme": "dark", "font": 14}.items():
    setattr(s, key, value)
print(s.theme, vars(s))` },
    { how: { en: `- **Line 1** \`dir\` lists every name on a string; filtering out the "_" ones leaves the 47 public methods, starting ['capitalize', 'casefold', 'center', ...].
- **Line 3** functions and methods are callable; a string is not.
- **Lines 5–7** \`getattr(obj, "upper")\` fetches the method by **name**, then \`()\` calls it → PYTHON. Useful when the name comes from data (a menu choice, a config file).
- **Lines 8–9** check before fetching, or give a default.
- **Lines 11–16** \`setattr\` creates attributes from a dict; \`vars\` shows them back → dark {'theme': 'dark', 'font': 14}. (Classes are covered in the OOP chapter.)`,
      hi: `- **Line 1** \`dir\` string ke har naam ki list deta hai; "_" wale hata kar 47 public methods bachte hain, ['capitalize', 'casefold', 'center', ...] se shuru.
- **Line 3** functions aur methods callable hain; string nahi.
- **Line 5–7** \`getattr(obj, "upper")\` method ko **naam** se laata hai, phir \`()\` call karta hai → PYTHON. Jab naam data se aaye (menu choice, config file) tab kaam ka.
- **Line 8–9** laane se pehle check, ya default do.
- **Line 11–16** \`setattr\` dict se attributes banata hai; \`vars\` unhe wapas dikhata hai → dark {'theme': 'dark', 'font': 14}. (Classes OOP chapter mein.)` } },

    { h: { en: 'eval, exec — and why to avoid them', hi: 'eval, exec — aur inse kyun bachein' } },
    { en: `\`eval("2 + 3")\` evaluates a Python **expression** in a string → 5; \`exec(code)\` runs any statements. They're handy for quick experiments, but **never** use them on text from users, files or the internet: \`eval(input())\` lets anyone run any code on your machine (delete files, steal data). For turning text into data safely use \`int()\`, \`float()\`, \`json.loads()\` or \`ast.literal_eval()\` (which only accepts literals like numbers, strings, lists, dicts).`,
      hi: `\`eval("2 + 3")\` string mein Python **expression** evaluate karta hai → 5; \`exec(code)\` koi bhi statements chalata hai. Jaldi experiments ke liye kaam ke hain, par users, files ya internet ke text par **kabhi** use mat karo: \`eval(input())\` kisi ko bhi aapki machine par koi bhi code chalane deta hai (files delete, data chori). Text ko surakshit data banane ke liye \`int()\`, \`float()\`, \`json.loads()\` ya \`ast.literal_eval()\` use karo (jo sirf numbers, strings, lists, dicts jaise literals leta hai).` },
    { title: { en: 'The safe alternative', hi: 'Surakshit vikalp' },
      code: c`import ast

print(eval("2 ** 10 + 1"))
data = ast.literal_eval("[1, 2, {'a': 3}]")
print(data, type(data))

try:
    ast.literal_eval("__import__('os').system('rm -rf /')")
except ValueError:
    print("literal_eval refused to run code")` },
    { how: { en: `- **Line 3** eval works on trusted text → 1025.
- **Line 4** literal_eval safely turns text into real Python data.
- **Lines 7–10** a malicious string is **rejected** instead of executed (this example only shows the refusal; nothing is run).`,
      hi: `- **Line 3** bharose wale text par eval chalta hai → 1025.
- **Line 4** literal_eval text ko surakshit tareeke se asli Python data banata hai.
- **Line 7–10** khatarnaak string chalne ki jagah **reject** hoti hai (ye example sirf inkaar dikhata hai; kuch nahi chalta).` } },

    { h: { en: 'Practice: quick check', hi: 'Practice: jaldi check' } },
    { quiz: [
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print(type([]).__name__, type({}).__name__, type(()).__name__)', answer: 'list dict tuple', out: true, why: { en: 'The type names.', hi: 'Type ke naam.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print(isinstance(3.0, (int, float)), isinstance("3", int))', answer: 'True False', out: true, why: { en: 'A tuple of types; "3" is a str.', hi: 'Types ka tuple; "3" str hai.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'a = [1]\nb = [1]\nprint(a == b, a is b)', answer: 'True False', out: true, why: { en: 'Equal values, different objects.', hi: 'Barabar values, alag objects.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print(isinstance(False, int))', options: ['True', 'False'], answer: 0, out: true, why: { en: 'bool is a subclass of int.', hi: 'bool int ki subclass hai.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print(getattr("abc", "upper")(), hasattr([], "append"))', answer: 'ABC True', out: true, why: { en: 'Fetch a method by name and call it.', hi: 'Naam se method laao aur call karo.' } },
      { q: { en: 'Which is the safe way to read a list typed by a user, like "[1, 2, 3]"?', hi: 'User ki type ki list, jaise "[1, 2, 3]", padhne ka surakshit tareeka?' }, options: ['eval(text)', 'exec(text)', 'ast.literal_eval(text)'], answer: 2, why: { en: 'literal_eval accepts only data, never code.', hi: 'literal_eval sirf data leta hai, code kabhi nahi.' } },
      { q: { en: 'What happens?', hi: 'Kya hoga?' }, code: 'hash([1, 2])', options: [{ en: 'returns a number', hi: 'number lautata hai' }, { en: 'TypeError: unhashable type', hi: 'TypeError: unhashable type' }], answer: 1, why: { en: 'Mutable objects are not hashable.', hi: 'Mutable objects hashable nahi hote.' } },
    ] },

    { h: { en: 'Practice: write the code', hi: 'Practice: code likho' } },
    { exercise: { task: { en: 'Print the type name of each value in `values` on one line, separated by spaces (use `type(v).__name__`).', hi: '`values` ki har value ka type naam ek line mein spaces ke saath print karo (`type(v).__name__`).' }, starter: 'values = [7, 2.5, "x", [1], (2,), {3}, {"k": 4}, None]\n',
      test: c`for v in [[7, 2.5, "x", [1], (2,), {3}, {"k": 4}, None], [True]]:
    assert rerun(values=v) == " ".join(type(x).__name__ for x in v)`, solution: 'values = [7, 2.5, "x", [1], (2,), {3}, {"k": 4}, None]\nprint(" ".join(type(v).__name__ for v in values))' } },
    { exercise: { task: { en: 'Write `describe(x)` returning `"number"` for int/float (but not bool), `"text"` for str, `"collection"` for list/tuple/set/dict, `"boolean"` for bool, and `"other"` otherwise.', hi: '`describe(x)` likho jo int/float (par bool nahi) par `"number"`, str par `"text"`, list/tuple/set/dict par `"collection"`, bool par `"boolean"`, warna `"other"` return kare.' }, starter: 'def describe(x):\n    pass\n',
      test: c`cases = [(5, "number"), (2.5, "number"), (True, "boolean"), ("hi", "text"), ([1], "collection"), ((1,), "collection"), ({1}, "collection"), ({"a": 1}, "collection"), (None, "other")]
for x, w in cases:
    assert describe(x) == w, f"describe({x!r}) should be {w!r}"`, solution: 'def describe(x):\n    if isinstance(x, bool):\n        return "boolean"\n    if isinstance(x, (int, float)):\n        return "number"\n    if isinstance(x, str):\n        return "text"\n    if isinstance(x, (list, tuple, set, dict)):\n        return "collection"\n    return "other"' } },
    { exercise: { task: { en: 'Write `total_numbers(items)` that adds up only the int and float items of a mixed list (ignore bools, strings and everything else).', hi: '`total_numbers(items)` likho jo mixed list ke sirf int aur float items jode (bools, strings aur baaki sab ignore).' }, starter: 'def total_numbers(items):\n    pass\n',
      test: c`assert total_numbers([1, "2", 3.5, True, None, [4], 10]) == 14.5
assert total_numbers([]) == 0
assert total_numbers(["a", False]) == 0`, solution: 'def total_numbers(items):\n    return sum(x for x in items if isinstance(x, (int, float)) and not isinstance(x, bool))' } },
    { exercise: { task: { en: 'Print `a == b`, `a is b` and `a is c` on one line for the given lists.', hi: 'Di gayi lists ke liye `a == b`, `a is b` aur `a is c` ek line mein print karo.' }, starter: 'a = [1, 2]\nb = [1, 2]\nc = a\n',
      test: c`assert rerun() == "True False True"`, solution: 'a = [1, 2]\nb = [1, 2]\nc = a\nprint(a == b, a is b, a is c)' } },
    { exercise: { task: { en: 'Write `first_none(items)` that returns the index of the first item that `is None`, or -1.', hi: '`first_none(items)` likho jo pehle `is None` item ka index return kare, warna -1.' }, starter: 'def first_none(items):\n    pass\n',
      test: c`assert first_none([1, 0, None, None]) == 2
assert first_none([0, "", False]) == -1, "0, '' and False are not None"
assert first_none([None]) == 0`, solution: 'def first_none(items):\n    for i, x in enumerate(items):\n        if x is None:\n            return i\n    return -1' } },
    { exercise: { task: { en: 'Print the number of public methods of a list (names from `dir([])` that don\'t start with `_`), and on the next line whether `"sort"` is one of them.', hi: 'List ke public methods ki ginti print karo (`dir([])` ke wo naam jo `_` se shuru na hon), aur agli line mein kya `"sort"` unme hai.' }, starter: '',
      test: c`m = [x for x in dir([]) if not x.startswith("_")]
assert rerun() == f"{len(m)}\nTrue"`, solution: 'methods = [m for m in dir([]) if not m.startswith("_")]\nprint(len(methods))\nprint("sort" in methods)' } },
    { exercise: { task: { en: 'Call the string method whose name is in `action` on `text` using `getattr`, and print the result. If the method doesn\'t exist, print `Unknown action`.', hi: '`getattr` se `text` par wo string method call karo jiska naam `action` mein hai, aur result print karo. Method na ho to `Unknown action` print karo.' }, starter: 'text = "  Hello World  "\naction = "strip"\n',
      test: c`for a in ["strip", "upper", "lower", "fly", "title"]:
    t = "  Hello World  "
    want = getattr(t, a)() if hasattr(t, a) else "Unknown action"
    assert rerun(action=a) == str(want).strip()`, solution: 'text = "  Hello World  "\naction = "strip"\nif hasattr(text, action):\n    print(getattr(text, action)())\nelse:\n    print("Unknown action")' } },
    { exercise: { task: { en: 'Write `apply_all(value, names)` that applies each string method named in `names` in order and returns the result, e.g. `apply_all(" hi ", ["strip", "upper"])` → `"HI"`.', hi: '`apply_all(value, names)` likho jo `names` mein diye har string method ko kram se lagakar result return kare, jaise `apply_all(" hi ", ["strip", "upper"])` → `"HI"`.' }, starter: 'def apply_all(value, names):\n    pass\n',
      test: c`assert apply_all(" hi ", ["strip", "upper"]) == "HI"
assert apply_all("PyThOn", ["lower", "capitalize"]) == "Python"
assert apply_all("x", []) == "x"`, solution: 'def apply_all(value, names):\n    for name in names:\n        value = getattr(value, name)()\n    return value' } },
    { exercise: { task: { en: 'Print `callable(x)` for each item of `things` on one line.', hi: '`things` ke har item ke liye `callable(x)` ek line mein print karo.' }, starter: 'things = [print, "print", len, 42, str.upper, lambda: 0]\n',
      test: c`assert rerun() == "True False True False True True"`, solution: 'things = [print, "print", len, 42, str.upper, lambda: 0]\nprint(*[callable(x) for x in things])' } },
    { exercise: { task: { en: 'Print whether each value in `values` is hashable (True/False), by trying `hash(v)` inside try/except TypeError, one per line.', hi: '`values` ki har value hashable hai ya nahi (True/False), try/except TypeError ke andar `hash(v)` try karke, har line mein ek print karo.' }, starter: 'values = [1, "a", (1, 2), [1, 2], {"k": 1}, frozenset({1})]\n',
      test: c`assert rerun() == "True\nTrue\nTrue\nFalse\nFalse\nTrue"`, solution: 'values = [1, "a", (1, 2), [1, 2], {"k": 1}, frozenset({1})]\nfor v in values:\n    try:\n        hash(v)\n        print(True)\n    except TypeError:\n        print(False)' } },
    { exercise: { task: { en: 'Safely parse the text `raw` (a Python-style list of numbers) with `ast.literal_eval` and print the sum. Do not use `eval`.', hi: '`ast.literal_eval` se text `raw` (numbers ki Python-style list) surakshit tareeke se padho aur jod print karo. `eval` use mat karo.' }, starter: 'import ast\nraw = "[4, 8, 15, 16, 23, 42]"\n',
      test: c`import linecache, re
src = "".join(linecache.getlines("main.py"))
assert not re.search(r"(?<![_.a-z])eval\(", src), "Use ast.literal_eval, not eval"
assert rerun() == "108"`, solution: 'import ast\nraw = "[4, 8, 15, 16, 23, 42]"\nnums = ast.literal_eval(raw)\nprint(sum(nums))' } },
    { exercise: { task: { en: 'Create an empty object of class `Box`, set the attributes from the dict `props` with `setattr`, then print `vars(box)`.', hi: 'Class `Box` ka khaali object banao, `setattr` se dict `props` ke attributes set karo, phir `vars(box)` print karo.' }, starter: 'class Box:\n    pass\n\nprops = {"width": 3, "height": 4, "color": "red"}\n',
      test: c`import linecache
assert "setattr" in "".join(linecache.getlines("main.py")), "Use setattr"
assert rerun() == "{'width': 3, 'height': 4, 'color': 'red'}"`, solution: 'class Box:\n    pass\n\nprops = {"width": 3, "height": 4, "color": "red"}\nbox = Box()\nfor key, value in props.items():\n    setattr(box, key, value)\nprint(vars(box))' } },
    { exercise: { task: { en: 'Write `safe_number(text)` that returns an int if the text is a whole number, a float if it is a decimal number, and `None` otherwise (use try/except ValueError).', hi: '`safe_number(text)` likho jo text poora number ho to int, decimal number ho to float, warna `None` return kare (try/except ValueError use karo).' }, starter: 'def safe_number(text):\n    pass\n',
      test: c`cases = [("42", 42), ("-7", -7), ("3.5", 3.5), ("1e3", 1000.0), ("abc", None), ("", None)]
for t, w in cases:
    r = safe_number(t)
    assert r == w and type(r) is type(w), f"safe_number({t!r}) should be {w!r}"`, solution: 'def safe_number(text):\n    try:\n        return int(text)\n    except ValueError:\n        pass\n    try:\n        return float(text)\n    except ValueError:\n        return None' } },
    { exercise: { task: { en: 'Write `same_object(a, b)` returning `True` only if a and b are the same object, and `equal_value(a, b)` returning `True` if they are equal.', hi: '`same_object(a, b)` likho jo sirf tab `True` de jab a aur b ek hi object hon, aur `equal_value(a, b)` jo barabar hon to `True` de.' }, starter: 'def same_object(a, b):\n    pass\n\ndef equal_value(a, b):\n    pass\n',
      test: c`x = [1]
y = [1]
assert same_object(x, x) and not same_object(x, y)
assert equal_value(x, y) and not equal_value(x, [2])`, solution: 'def same_object(a, b):\n    return a is b\n\ndef equal_value(a, b):\n    return a == b' } },
    { exercise: { task: { en: 'Write `count_by_type(items)` returning a dict from type name to how many items have that type, e.g. `{"int": 2, "str": 1}`.', hi: '`count_by_type(items)` likho jo type naam se us type ke items ki ginti wali dict return kare, jaise `{"int": 2, "str": 1}`.' }, starter: 'def count_by_type(items):\n    pass\n',
      test: c`assert count_by_type([1, "a", 2, 3.0, None, "b"]) == {"int": 2, "str": 2, "float": 1, "NoneType": 1}
assert count_by_type([]) == {}`, solution: 'def count_by_type(items):\n    counts = {}\n    for x in items:\n        name = type(x).__name__\n        counts[name] = counts.get(name, 0) + 1\n    return counts' } },
  ],
};
