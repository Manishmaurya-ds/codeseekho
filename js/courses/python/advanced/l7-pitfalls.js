// Python › Advanced Python › 7. Common pitfalls, Pythonic idioms, warnings, stderr and exception groups. Original lesson for CodeSeekho.
const c = String.raw;

export default {
  id: 'pitfalls-idioms',
  title: { en: 'Common pitfalls and Pythonic idioms (interview favourites)', hi: 'Aam galtiyan aur Pythonic idioms (interview ke pasandida)' },
  blocks: [
    { en: `This lesson collects the surprises that trip up beginners **and** experienced programmers. Interviewers love them because each one tests whether you really understand how Python works: names and objects, mutability, evaluation order and iteration.

| Pitfall | What goes wrong | Fix |
|---|---|---|
| Mutable default argument | \`def f(x, items=[])\` shares **one** list across calls | default \`None\`, create inside |
| Late-binding closures | \`[lambda: i for i in range(3)]\` all return 2 | bind now: \`lambda i=i: i\` |
| \`is\` vs \`==\` | \`is\` = same object, \`==\` = equal value; small ints/strings may be cached | use \`is\` only for \`None\`, \`True\`/\`False\`, sentinels |
| Aliasing | \`b = a\` copies the **reference**, not the list | \`a.copy()\`, \`list(a)\`, \`copy.deepcopy\` for nested data |
| \`[[0] * 3] * 3\` | three references to **one** row | \`[[0] * 3 for _ in range(3)]\` |
| Changing a list while looping over it | items get skipped | build a new list, or loop over a copy |
| Iterators get used up | \`zip\`, \`map\`, \`filter\`, generators, files work **once** | convert to a list if you need it twice |
| Shadowing built-ins | \`list = [1, 2]\` breaks \`list()\` later | never name variables \`list\`, \`dict\`, \`str\`, \`sum\`, \`id\`, \`input\` |
| \`and\`/\`or\` return operands | \`0 or "x"\` is \`"x"\`, not True | know it; use it for defaults (\`name or "Guest"\`) |
| Chained comparisons | \`a == b in c\` means \`a == b and b in c\` | add brackets when mixing operators |
| Too-broad except | \`except:\` hides bugs (even Ctrl+C) | catch specific exceptions |
| Float equality | \`0.1 + 0.2 != 0.3\` | \`math.isclose\`, \`Decimal\` |

Plus three tools professionals use every day: **\`print(..., file=sys.stderr, flush=True)\`** for errors and progress, the **\`warnings\`** module for "this still works but is going away", and **exception groups** (\`except*\`, Python 3.11+) for reporting several errors at once.`,
      hi: `Ye lesson un jhatkon ko ikattha karta hai jo naye **aur** anubhavi programmers dono ko girate hain. Interviewers inhe pasand karte hain kyunki har ek jaanchta hai ki aap sach mein samajhte ho Python kaise kaam karta hai: names aur objects, mutability, evaluation ka kram aur iteration.

| Galti | Kya bigadta hai | Hal |
|---|---|---|
| Mutable default argument | \`def f(x, items=[])\` calls ke beech **ek** list share karta hai | default \`None\`, andar banao |
| Late-binding closures | \`[lambda: i for i in range(3)]\` sab 2 lautate hain | abhi bandho: \`lambda i=i: i\` |
| \`is\` vs \`==\` | \`is\` = wahi object, \`==\` = barabar value; chhote ints/strings cache ho sakte hain | \`is\` sirf \`None\`, \`True\`/\`False\`, sentinels ke liye |
| Aliasing | \`b = a\` list nahi, **reference** copy karta hai | \`a.copy()\`, \`list(a)\`, nested data ke liye \`copy.deepcopy\` |
| \`[[0] * 3] * 3\` | **ek** row ke teen references | \`[[0] * 3 for _ in range(3)]\` |
| Loop karte hue list badalna | items chhoot jaate hain | nayi list banao, ya copy par loop |
| Iterators khatam ho jaate hain | \`zip\`, \`map\`, \`filter\`, generators, files **ek baar** chalte hain | do baar chahiye to list banao |
| Built-ins ko dhakna | \`list = [1, 2]\` baad mein \`list()\` tod deta hai | variables ke naam \`list\`, \`dict\`, \`str\`, \`sum\`, \`id\`, \`input\` kabhi mat rakho |
| \`and\`/\`or\` operands lautate hain | \`0 or "x"\` \`"x"\` hai, True nahi | jaano; defaults ke liye use karo (\`name or "Guest"\`) |
| Chained comparisons | \`a == b in c\` ka matlab \`a == b and b in c\` | operators milaate waqt brackets lagao |
| Bahut chauda except | \`except:\` bugs chhupata hai (Ctrl+C bhi) | khaas exceptions pakdo |
| Float barabari | \`0.1 + 0.2 != 0.3\` | \`math.isclose\`, \`Decimal\` |

Saath mein teen tools jo professionals roz use karte hain: errors aur progress ke liye **\`print(..., file=sys.stderr, flush=True)\`**, "ye abhi chalta hai par jaane wala hai" ke liye **\`warnings\`** module, aur ek saath kai errors batane ke liye **exception groups** (\`except*\`, Python 3.11+).` },

    { h: { en: 'Surprises with names, objects and iteration', hi: 'Names, objects aur iteration ke jhatke' } },
    { title: { en: 'Predict each line before you run it', hi: 'Chalaane se pehle har line ka andaaza lagao' },
      code: c`funcs = [lambda: i for i in range(3)]
print([f() for f in funcs])
funcs = [lambda i=i: i for i in range(3)]
print([f() for f in funcs])

a, b = 256, 256
x, y = int("257"), int("257")
print(a is b, x is y, x == y)

nums = [1, 2, 2, 3, 4]
for n in nums:
    if n % 2 == 0:
        nums.remove(n)
print(nums)
nums = [1, 2, 2, 3, 4]
print([n for n in nums if n % 2])

t = ([1], 2)
try:
    t[0] += [3]
except TypeError:
    print("TypeError, but", t)

pairs = zip([1, 2], "ab")
print(list(pairs), list(pairs))
print(False == False in [False], (False == False) in [False])
print(0 or [] or "x", 3 and 0 and 5, [] or None)` },
    { how: { en: `- **Lines 1–2** each lambda looks up \`i\` **when it is called**, after the loop finished with i = 2 → [2, 2, 2]. **Line 3** a default value is evaluated **when the lambda is created**, so each keeps its own → [0, 1, 2]. Same problem with functions defined in loops, callbacks and buttons in GUIs.
- **Lines 6–8** CPython caches small ints (-5 to 256), so two 256s are the same object; 257 built at runtime are two objects → True False True. Never rely on this: compare numbers and strings with \`==\`.
- **Lines 10–14** removing while iterating shifts items left, so the loop skips the second 2 → [1, 2, 3]. **Line 16** build a new list instead → [1, 3].
- **Lines 18–22** \`t[0] += [3]\` first **extends the list** (allowed), then tries to **assign** into the tuple (not allowed): you get a TypeError **and** the change → TypeError, but ([1, 3], 2).
- **Lines 24–25** a zip object is an iterator: the second \`list()\` finds it empty → [(1, 'a'), (2, 'b')] [].
- **Line 26** chained: \`False == False and False in [False]\` → True; with brackets → \`True in [False]\` → False.
- **Line 27** \`or\` returns the first truthy operand (or the last one), \`and\` the first falsy (or the last) → x 0 None.`,
      hi: `- **Line 1–2** har lambda \`i\` ko **bulaye jaane par** dekhta hai, loop i = 2 par khatam hone ke baad → [2, 2, 2]. **Line 3** default value **lambda bante waqt** nikalti hai, isliye har ek apni rakhta hai → [0, 1, 2]. Loops mein bane functions, callbacks aur GUI buttons mein yahi problem.
- **Line 6–8** CPython chhote ints (-5 se 256) cache karta hai, isliye do 256 ek hi object; runtime par bane 257 do objects → True False True. Is par kabhi bharosa mat karo: numbers aur strings \`==\` se compare karo.
- **Line 10–14** loop karte hue hataane se items baayein khisakte hain, isliye loop doosra 2 chhod deta hai → [1, 2, 3]. **Line 16** nayi list banao → [1, 3].
- **Line 18–22** \`t[0] += [3]\` pehle **list badhata hai** (chalta hai), phir tuple mein **assign** karne ki koshish (nahi chalta): TypeError **aur** badlaav dono milte hain → TypeError, but ([1, 3], 2).
- **Line 24–25** zip object iterator hai: doosri \`list()\` use khaali paati hai → [(1, 'a'), (2, 'b')] [].
- **Line 26** chained: \`False == False and False in [False]\` → True; brackets ke saath → \`True in [False]\` → False.
- **Line 27** \`or\` pehla truthy operand (ya aakhri) lautata hai, \`and\` pehla falsy (ya aakhri) → x 0 None.` } },

    { h: { en: 'stderr, flush, warnings and exception groups', hi: 'stderr, flush, warnings aur exception groups' } },
    { title: { en: 'Reporting problems the professional way', hi: 'Professional tareeke se problems batana' },
      code: c`import sys
import warnings

print("normal output")
print("progress...", end="", flush=True)
print(" done")
print("something went wrong", file=sys.stderr)

def old_api(x):
    warnings.warn("old_api is deprecated; use new_api", DeprecationWarning, stacklevel=2)
    return x * 2

with warnings.catch_warnings(record=True) as caught:
    warnings.simplefilter("always")
    print(old_api(5))
print(len(caught), caught[0].category.__name__, str(caught[0].message))

def validate(row):
    errors = []
    if not row.get("name"):
        errors.append(ValueError("name missing"))
    if not isinstance(row.get("age"), int):
        errors.append(TypeError("age must be int"))
    if errors:
        raise ExceptionGroup("invalid row", errors)

try:
    validate({"name": "", "age": "x"})
except* ValueError as eg:
    print("value problems:", [str(e) for e in eg.exceptions])
except* TypeError as eg:
    print("type problems:", [str(e) for e in eg.exceptions])` },
    { how: { en: `- **Line 5** \`flush=True\` pushes text out immediately; without it, output can sit in a buffer, so progress messages appear late (important in long scripts, logs and Docker containers).
- **Line 7** \`file=sys.stderr\` writes to the **error stream**. Programs keep normal output (stdout) and errors (stderr) separate so that \`python app.py > result.txt\` still shows errors on screen.
- **Lines 9–11** \`warnings.warn\` reports a problem that is **not** an error: the code continues. Libraries use \`DeprecationWarning\` before removing a feature (pandas and NumPy do this all the time); \`stacklevel=2\` points the message at the caller's line.
- **Lines 13–16** \`catch_warnings(record=True)\` collects warnings (useful in tests); \`simplefilter("always")\` shows repeats; \`"error"\` would turn warnings into exceptions, \`"ignore"\` hides them → 10 then 1 DeprecationWarning old_api is deprecated; use new_api.
- **Lines 18–25** \`ExceptionGroup\` (3.11+) raises **several** exceptions together, e.g. all validation errors in a form, or failures from many parallel tasks (asyncio's TaskGroup does this).
- **Lines 27–32** \`except*\` handles each **type** inside the group; both blocks run → value problems: ['name missing'] / type problems: ['age must be int'].`,
      hi: `- **Line 5** \`flush=True\` text turant bahar bhejta hai; iske bina output buffer mein ruk sakta hai, isliye progress messages der se dikhte hain (lambi scripts, logs aur Docker containers mein zaroori).
- **Line 7** \`file=sys.stderr\` **error stream** mein likhta hai. Programs normal output (stdout) aur errors (stderr) alag rakhte hain taaki \`python app.py > result.txt\` ke baad bhi errors screen par dikhein.
- **Line 9–11** \`warnings.warn\` aisi problem batata hai jo error **nahi** hai: code chalta rehta hai. Libraries feature hataane se pehle \`DeprecationWarning\` deti hain (pandas aur NumPy hamesha karti hain); \`stacklevel=2\` message ko bulaane wale ki line par dikhata hai.
- **Line 13–16** \`catch_warnings(record=True)\` warnings ikattha karta hai (tests mein kaam ka); \`simplefilter("always")\` dohraav dikhata hai; \`"error"\` warnings ko exceptions banata, \`"ignore"\` chhupata → 10 phir 1 DeprecationWarning old_api is deprecated; use new_api.
- **Line 18–25** \`ExceptionGroup\` (3.11+) **kai** exceptions ek saath raise karta hai, jaise form ke saare validation errors, ya kai parallel tasks ki failures (asyncio ka TaskGroup yahi karta hai).
- **Line 27–32** \`except*\` group ke andar har **type** sambhalta hai; dono blocks chalte hain → value problems: ['name missing'] / type problems: ['age must be int'].` } },

    { h: { en: 'Pythonic idioms, Python 2 and JavaScript', hi: 'Pythonic idioms, Python 2 aur JavaScript' } },
    { en: `**Write it the Pythonic way**

| Instead of | Write |
|---|---|
| \`for i in range(len(a)): print(a[i])\` | \`for x in a:\` or \`for i, x in enumerate(a):\` |
| \`if len(items) > 0:\` / \`if flag == True:\` | \`if items:\` / \`if flag:\` |
| \`if x == None:\` | \`if x is None:\` |
| \`type(x) == list\` | \`isinstance(x, list)\` |
| \`temp = a; a = b; b = temp\` | \`a, b = b, a\` |
| \`d[k] if k in d else 0\` | \`d.get(k, 0)\` |
| manual counting dict | \`Counter(items)\` |
| \`x > 0 and x < 10\` | \`0 < x < 10\` |
| a "found" flag in a loop | \`any(...)\`, or \`for ... else\` |
| \`f = open(p)\` … \`f.close()\` | \`with open(p) as f:\` |
| \`{**a, **b}\` | \`a \\| b\` (3.9+) |
| \`sum(list_of_lists, [])\` (slow) | \`[x for sub in lists for x in sub]\` or \`itertools.chain.from_iterable\` |

**Old Python 2 code** (ended in 2020, still in old tutorials): \`print "x"\` → \`print("x")\`; \`7 / 2\` was 3, now 3.5; \`raw_input\` → \`input\`; \`xrange\` → \`range\`; \`except E, e\` → \`except E as e\`; \`d.has_key(k)\` → \`k in d\`; strings are now Unicode by default.

**Python vs JavaScript** (same-looking code, different meaning): \`[1, 2] + [3]\` is a list in Python but the string "1,23" in JS; \`"5" + 3\` is a TypeError in Python but "53" in JS; \`[] == []\` is True in Python (equal values) but false in JS (different objects); Python's \`and\`/\`or\`/\`not\` are JS's \`&&\`/\`||\`/\`!\`; integer division is \`//\` in Python and \`Math.floor(a / b)\` in JS.`,
      hi: `**Pythonic tareeke se likho**

| Iski jagah | Ye likho |
|---|---|
| \`for i in range(len(a)): print(a[i])\` | \`for x in a:\` ya \`for i, x in enumerate(a):\` |
| \`if len(items) > 0:\` / \`if flag == True:\` | \`if items:\` / \`if flag:\` |
| \`if x == None:\` | \`if x is None:\` |
| \`type(x) == list\` | \`isinstance(x, list)\` |
| \`temp = a; a = b; b = temp\` | \`a, b = b, a\` |
| \`d[k] if k in d else 0\` | \`d.get(k, 0)\` |
| haath se ginti wala dict | \`Counter(items)\` |
| \`x > 0 and x < 10\` | \`0 < x < 10\` |
| loop mein "found" flag | \`any(...)\`, ya \`for ... else\` |
| \`f = open(p)\` … \`f.close()\` | \`with open(p) as f:\` |
| \`{**a, **b}\` | \`a \\| b\` (3.9+) |
| \`sum(list_of_lists, [])\` (dheema) | \`[x for sub in lists for x in sub]\` ya \`itertools.chain.from_iterable\` |

**Purana Python 2 code** (2020 mein khatam, purane tutorials mein abhi bhi): \`print "x"\` → \`print("x")\`; \`7 / 2\` 3 tha, ab 3.5; \`raw_input\` → \`input\`; \`xrange\` → \`range\`; \`except E, e\` → \`except E as e\`; \`d.has_key(k)\` → \`k in d\`; strings ab default Unicode.

**Python vs JavaScript** (dikhne mein same, matlab alag): \`[1, 2] + [3]\` Python mein list par JS mein string "1,23"; \`"5" + 3\` Python mein TypeError par JS mein "53"; \`[] == []\` Python mein True (barabar values) par JS mein false (alag objects); Python ke \`and\`/\`or\`/\`not\` JS ke \`&&\`/\`||\`/\`!\`; integer division Python mein \`//\` aur JS mein \`Math.floor(a / b)\`.` },

    { h: { en: 'Practice: quick check', hi: 'Practice: jaldi check' } },
    { quiz: [
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'def f(x, acc=[]):\n    acc.append(x)\n    return acc\nf(1)\nprint(f(2))', answer: '[1, 2]', out: true, why: { en: 'The default list is shared.', hi: 'Default list share hoti hai.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'a = [1, 2]\nb = a\nb += [3]\nprint(a)', answer: '[1, 2, 3]', out: true, why: { en: 'a and b are the same list.', hi: 'a aur b ek hi list hain.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'grid = [[0] * 2] * 2\ngrid[0][0] = 5\nprint(grid)', answer: '[[5, 0], [5, 0]]', out: true, why: { en: 'Both rows are one list.', hi: 'Dono rows ek hi list.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'm = map(str, [1, 2])\nprint(list(m), list(m))', answer: "['1', '2'] []", out: true, why: { en: 'map is used up after one pass.', hi: 'map ek baar mein khatam.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print("" or "Guest", 5 and "ok", None or 0)', answer: 'Guest ok 0', out: true, why: { en: 'and/or return operands.', hi: 'and/or operands lautate hain.' } },
      { q: { en: 'Where should error messages from a command-line script go?', hi: 'Command-line script ke error messages kahan jaane chahiye?' }, options: ['sys.stderr', 'sys.stdout', { en: 'a file called errors.txt always', hi: 'hamesha errors.txt file' }], answer: 0, why: { en: 'So they stay visible when stdout is redirected.', hi: 'Taaki stdout redirect hone par bhi dikhein.' } },
    ] },

    { h: { en: 'Practice: find and fix the bug', hi: 'Practice: bug dhoondho aur theek karo' } },
    { exercise: { task: { en: 'Fix the mutable default: `add_tag(tag, tags=[])` must return a **new** list each call unless a list is passed in.', hi: 'Mutable default theek karo: `add_tag(tag, tags=[])` har call par **nayi** list lautaye jab tak list na di jaaye.' }, starter: 'def add_tag(tag, tags=[]):\n    tags.append(tag)\n    return tags\n',
      test: c`assert add_tag("a") == ["a"] and add_tag("b") == ["b"]
mine = ["x"]
assert add_tag("y", mine) == ["x", "y"] and mine == ["x", "y"]`, solution: 'def add_tag(tag, tags=None):\n    if tags is None:\n        tags = []\n    tags.append(tag)\n    return tags' } },
    { exercise: { task: { en: 'Fix the late binding: `make_multipliers()` should return 5 functions where the k-th multiplies its argument by k (k = 0..4).', hi: 'Late binding theek karo: `make_multipliers()` 5 functions lautaye jahan k-va apne argument ko k (k = 0..4) se guna kare.' }, starter: 'def make_multipliers():\n    return [lambda x: x * k for k in range(5)]\n',
      test: c`fs = make_multipliers()
assert [f(10) for f in fs] == [0, 10, 20, 30, 40]`, solution: 'def make_multipliers():\n    return [lambda x, k=k: x * k for k in range(5)]' } },
    { exercise: { task: { en: 'Fix the aliasing bug: `with_bonus(marks)` must return a new list with 5 added to each mark **without changing** the original list.', hi: 'Aliasing bug theek karo: `with_bonus(marks)` har mark mein 5 jodi nayi list lautaye, asli list **badle bina**.' }, starter: 'def with_bonus(marks):\n    result = marks\n    for i in range(len(result)):\n        result[i] += 5\n    return result\n',
      test: c`m = [60, 70]
assert with_bonus(m) == [65, 75] and m == [60, 70]`, solution: 'def with_bonus(marks):\n    return [m + 5 for m in marks]' } },
    { exercise: { task: { en: 'Fix the shallow-copy bug: `reset_scores(team)` receives a dict of player → list of scores and must return a copy where every list is emptied, leaving the original untouched (use `copy.deepcopy` or build new lists).', hi: 'Shallow-copy bug theek karo: `reset_scores(team)` player → scores list ka dict leta hai aur aisi copy lautaye jisme har list khaali ho, asli ko chhue bina (`copy.deepcopy` ya nayi lists).' }, starter: 'def reset_scores(team):\n    new = team.copy()\n    for player in new:\n        new[player].clear()\n    return new\n',
      test: c`t = {"Asha": [10, 20], "Ravi": [5]}
assert reset_scores(t) == {"Asha": [], "Ravi": []} and t == {"Asha": [10, 20], "Ravi": [5]}`, solution: 'def reset_scores(team):\n    return {player: [] for player in team}' } },
    { exercise: { task: { en: 'Fix the grid: `make_board(n)` must return an n × n board of "." where changing one cell changes only that cell.', hi: 'Grid theek karo: `make_board(n)` "." ka n × n board lautaye jahan ek cell badalne se sirf wahi cell badle.' }, starter: 'def make_board(n):\n    return [["."] * n] * n\n',
      test: c`b = make_board(3)
b[0][0] = "X"
assert b == [["X", ".", "."], [".", ".", "."], [".", ".", "."]] and make_board(0) == []`, solution: 'def make_board(n):\n    return [["."] * n for _ in range(n)]' } },
    { exercise: { task: { en: 'Fix the loop: `remove_negatives(nums)` must remove **all** negative numbers from the list **in place** (the same list object) and return it.', hi: 'Loop theek karo: `remove_negatives(nums)` list se **saare** negative numbers **usi list mein** (wahi list object) hataye aur use lautaye.' }, starter: 'def remove_negatives(nums):\n    for n in nums:\n        if n < 0:\n            nums.remove(n)\n    return nums\n',
      test: c`a = [-1, -2, 3, -4, -5, 6]
r = remove_negatives(a)
assert r == [3, 6] and r is a and remove_negatives([]) == []`, solution: 'def remove_negatives(nums):\n    nums[:] = [n for n in nums if n >= 0]\n    return nums' } },
    { exercise: { task: { en: 'Fix the used-up iterator: `stats(numbers)` receives **any iterable** (maybe a generator) and must return `(count, total, maximum)`.', hi: 'Khatam iterator theek karo: `stats(numbers)` **koi bhi iterable** (shaayad generator) leta hai aur `(count, total, maximum)` lautaye.' }, starter: 'def stats(numbers):\n    count = sum(1 for _ in numbers)\n    total = sum(numbers)\n    return count, total, max(numbers)\n',
      test: c`assert stats(x * 2 for x in range(5)) == (5, 20, 8) and stats([3, 1, 2]) == (3, 6, 3) and stats(iter([7])) == (1, 7, 7)`, solution: 'def stats(numbers):\n    values = list(numbers)\n    return len(values), sum(values), max(values)' } },
    { exercise: { task: { en: 'Fix the identity checks: `classify(x)` uses `is` where it should use `==`. It must return "zero" for 0 or 0.0, "big" for exactly 1000, "empty" for an empty string, "none" for None, else "other".', hi: 'Identity checks theek karo: `classify(x)` `==` ki jagah `is` use karta hai. 0 ya 0.0 ke liye "zero", bilkul 1000 ke liye "big", khaali string ke liye "empty", None ke liye "none", warna "other" lautaye.' }, starter: 'def classify(x):\n    if x is None:\n        return "none"\n    if x is 0:\n        return "zero"\n    if x is 1000:\n        return "big"\n    if x is "":\n        return "empty"\n    return "other"\n',
      test: c`import linecache
src = "".join(linecache.getlines("main.py"))
assert src.count(" is ") == 1
assert [classify(v) for v in [None, 0, 0.0, int("1000"), "", "x", 5]] == ["none", "zero", "zero", "big", "empty", "other", "other"]`, solution: 'def classify(x):\n    if x is None:\n        return "none"\n    if x == 0:\n        return "zero"\n    if x == 1000:\n        return "big"\n    if x == "":\n        return "empty"\n    return "other"' } },
    { exercise: { task: { en: 'Fix the shadowed built-in: this code names a variable `list` and then can\'t call `list()`. Rename the variable so `unique_sorted(words)` works and returns the sorted unique words as a list.', hi: 'Dhake built-in ko theek karo: ye code variable ka naam `list` rakhta hai aur phir `list()` bula nahi pata. Variable ka naam badlo taaki `unique_sorted(words)` chale aur sorted unique words list mein lautaye.' }, starter: 'def unique_sorted(words):\n    list = set(words)\n    return sorted(list(list))\n',
      test: c`import linecache
src = "".join(linecache.getlines("main.py"))
assert "list =" not in src
assert unique_sorted(["b", "a", "b", "c"]) == ["a", "b", "c"]`, solution: 'def unique_sorted(words):\n    unique = set(words)\n    return sorted(list(unique))' } },
    { exercise: { task: { en: 'Fix the too-broad except: `parse_age(text)` should return the int, or None **only** for a ValueError (bad text). Other bugs, like passing a list (TypeError), must still raise.', hi: 'Bahut chauda except theek karo: `parse_age(text)` int lautaye, ya None **sirf** ValueError (galat text) par. Doosre bugs, jaise list dena (TypeError), raise hone chahiye.' }, starter: 'def parse_age(text):\n    try:\n        return int(text)\n    except:\n        return None\n',
      test: c`assert parse_age("21") == 21 and parse_age("abc") is None
try:
    parse_age([1]); ok = False
except TypeError:
    ok = True
assert ok`, solution: 'def parse_age(text):\n    try:\n        return int(text)\n    except ValueError:\n        return None' } },
    { exercise: { task: { en: 'Fix the float comparison: `is_right_triangle(a, b, c)` must return True when a² + b² equals c² within floating-point error (use `math.isclose`).', hi: 'Float comparison theek karo: `is_right_triangle(a, b, c)` True lautaye jab a² + b², c² ke barabar ho floating-point galti ke andar (`math.isclose` use karo).' }, starter: 'import math\n\ndef is_right_triangle(a, b, c):\n    return a * a + b * b == c * c\n',
      test: c`assert is_right_triangle(3, 4, 5) and is_right_triangle(0.3, 0.4, 0.5) and is_right_triangle(1, 1, 2 ** 0.5) and not is_right_triangle(2, 3, 4)`, solution: 'import math\n\ndef is_right_triangle(a, b, c):\n    return math.isclose(a * a + b * b, c * c)' } },
    { exercise: { task: { en: 'Rewrite in Pythonic style (no `range(len(...))`, no `== True`, no manual index): `report(names, marks)` returns lines "1. Asha: 91" for students who passed (marks ≥ 33), numbered from 1 in the original order.', hi: 'Pythonic style mein dobara likho (na `range(len(...))`, na `== True`, na haath ka index): `report(names, marks)` pass hue students (marks ≥ 33) ke liye "1. Asha: 91" lines lautaye, asli kram mein 1 se numbered.' }, starter: 'def report(names, marks):\n    lines = []\n    n = 1\n    for i in range(len(names)):\n        passed = marks[i] >= 33\n        if passed == True:\n            lines.append(str(n) + ". " + names[i] + ": " + str(marks[i]))\n            n = n + 1\n    return lines\n',
      test: c`import linecache
src = "".join(linecache.getlines("main.py"))
assert "range(len" not in src and "== True" not in src and "zip(" in src
assert report(["Asha", "Ravi", "Meena"], [91, 20, 45]) == ["1. Asha: 91", "2. Meena: 45"] and report([], []) == []`, solution: 'def report(names, marks):\n    passed = [(name, m) for name, m in zip(names, marks) if m >= 33]\n    return [f"{i}. {name}: {m}" for i, (name, m) in enumerate(passed, 1)]' } },
    { exercise: { task: { en: 'Write `log_progress(steps)` that prints "step i/n" for i = 1..n on **stdout** with `flush=True`, and if steps is 0 prints "nothing to do" to **stderr** instead. Return the number of lines printed to stdout.', hi: '`log_progress(steps)` likho jo i = 1..n ke liye "step i/n" **stdout** par `flush=True` ke saath print kare, aur steps 0 ho to "nothing to do" **stderr** par print kare. stdout par chhapi lines ki ginti lautao.' }, starter: 'import sys\n\ndef log_progress(steps):\n    pass\n',
      test: c`import io, sys, contextlib
out, err = io.StringIO(), io.StringIO()
with contextlib.redirect_stdout(out), contextlib.redirect_stderr(err):
    n1 = log_progress(3); n2 = log_progress(0)
assert out.getvalue() == "step 1/3\nstep 2/3\nstep 3/3\n" and err.getvalue() == "nothing to do\n" and (n1, n2) == (3, 0)`, solution: 'import sys\n\ndef log_progress(steps):\n    if steps == 0:\n        print("nothing to do", file=sys.stderr)\n        return 0\n    for i in range(1, steps + 1):\n        print(f"step {i}/{steps}", flush=True)\n    return steps' } },
    { exercise: { task: { en: 'Write `average(values, round_to=None)` returning the average; if `round_to` is given, warn with `warnings.warn("round_to is deprecated; round the result yourself", DeprecationWarning)` and still round.', hi: '`average(values, round_to=None)` likho jo average lautaye; `round_to` diya ho to `warnings.warn("round_to is deprecated; round the result yourself", DeprecationWarning)` se chetaavni do aur phir bhi round karo.' }, starter: 'import warnings\n\ndef average(values, round_to=None):\n    pass\n',
      test: c`import warnings
with warnings.catch_warnings(record=True) as w:
    warnings.simplefilter("always")
    assert average([1, 2, 2]) == 5 / 3 and len(w) == 0
    assert average([1, 2, 2], round_to=2) == 1.67 and len(w) == 1 and w[0].category is DeprecationWarning and "round_to" in str(w[0].message)`, solution: 'import warnings\n\ndef average(values, round_to=None):\n    result = sum(values) / len(values)\n    if round_to is not None:\n        warnings.warn("round_to is deprecated; round the result yourself", DeprecationWarning)\n        result = round(result, round_to)\n    return result' } },
    { exercise: { task: { en: 'Form validation with an exception group: `check_signup(form)` raises `ExceptionGroup("signup invalid", [...])` with a `ValueError` for each problem: missing/empty "name", "email" without "@", "password" shorter than 8. If there are no problems return True. Then write `problems(form)` that calls it and uses `except* ValueError` to collect the messages into a list and return it (empty if valid; note `return` is not allowed **inside** an `except*` block).', hi: 'Exception group se form validation: `check_signup(form)` har problem ke liye `ValueError` ke saath `ExceptionGroup("signup invalid", [...])` raise kare: gayab/khaali "name", "@" ke bina "email", 8 se chhota "password". Koi problem na ho to True. Phir `problems(form)` likho jo use bulaye aur `except* ValueError` se messages list mein ikattha karke lautaye (valid ho to khaali; dhyaan do `except*` block ke **andar** `return` mana hai).' }, starter: 'def check_signup(form):\n    pass\n\ndef problems(form):\n    pass\n',
      test: c`import linecache
assert "except*" in "".join(linecache.getlines("main.py"))
assert problems({"name": "Asha", "email": "a@x.in", "password": "secret123"}) == []
assert problems({"name": "", "email": "ax.in", "password": "123"}) == ["name is required", "email must contain @", "password must be at least 8 characters"]
assert problems({"email": "a@b", "password": "12345678"}) == ["name is required"]`, solution: 'def check_signup(form):\n    errors = []\n    if not form.get("name"):\n        errors.append(ValueError("name is required"))\n    if "@" not in form.get("email", ""):\n        errors.append(ValueError("email must contain @"))\n    if len(form.get("password", "")) < 8:\n        errors.append(ValueError("password must be at least 8 characters"))\n    if errors:\n        raise ExceptionGroup("signup invalid", errors)\n    return True\n\ndef problems(form):\n    found = []\n    try:\n        check_signup(form)\n    except* ValueError as eg:\n        found = [str(e) for e in eg.exceptions]\n    return found' } },
    { exercise: { task: { en: 'Port this old Python 2 function to Python 3 so it runs and returns the same results: it uses `print` statements, `xrange`, `has_key` and `/` meaning integer division.', hi: 'Is purane Python 2 function ko Python 3 mein badlo taaki chale aur wahi results de: ye `print` statements, `xrange`, `has_key` aur integer division wala `/` use karta hai.' }, starter: '# Python 2 code: make it work in Python 3\ndef bucket_counts(nums, size):\n    counts = {}\n    for i in xrange(len(nums)):\n        b = nums[i] / size\n        if counts.has_key(b):\n            counts[b] += 1\n        else:\n            counts[b] = 1\n    print "buckets:", len(counts)\n    return counts\n',
      test: c`assert bucket_counts([1, 5, 12, 15, 27], 10) == {0: 2, 1: 2, 2: 1}`, solution: 'def bucket_counts(nums, size):\n    counts = {}\n    for n in nums:\n        b = n // size\n        counts[b] = counts.get(b, 0) + 1\n    print("buckets:", len(counts))\n    return counts' } },
  ],
};
