// Python › Built-in functions › 1. Conversion, maths and sequence built-ins. Original lesson written for CodeSeekho.
const c = String.raw;

export default {
  id: 'builtins-core',
  title: { en: 'Built-in functions 1: conversion, maths and sequences', hi: 'Built-in functions 1: conversion, maths aur sequences' },
  blocks: [
    { en: `Python has about 70 **built-in functions**: always available, no import needed. You've met many already; this lesson and the next put them all in one place, grouped by job, with the details that trip people up.

**Type conversion**

| Function | Example | Result / note |
|---|---|---|
| \`int(x, base=10)\` | \`int("42")\`, \`int(3.9)\`, \`int("ff", 16)\` | 42, **3** (cuts towards 0), 255 |
| \`float(x)\` | \`float("2.5")\`, \`float("inf")\` | 2.5, inf |
| \`str(x)\` | \`str(3.0)\` | "3.0" |
| \`bool(x)\` | \`bool(0)\`, \`bool("0")\`, \`bool([])\` | False, **True** (non-empty string), False |
| \`list / tuple / set / dict\` | \`list("ab")\`, \`dict([("a", 1)])\` | ['a', 'b'], {'a': 1} |
| \`complex(a, b)\` | \`complex(2, 3)\` | (2+3j) |

**Maths:** \`abs\`, \`round\`, \`min\`, \`max\`, \`sum\`, \`pow\`, \`divmod\` (see the numbers lesson).

**Sequences and iteration:** \`len\`, \`range\`, \`sorted\`, \`reversed\`, \`enumerate\`, \`zip\`, \`map\`, \`filter\`, \`any\`, \`all\`, \`iter\`, \`next\`, \`slice\`.

**Characters and number systems:** \`ord\`, \`chr\`, \`bin\`, \`oct\`, \`hex\`, \`format\`, \`repr\`, \`ascii\`.`,
      hi: `Python mein lagbhag 70 **built-in functions** hain: hamesha maujood, import nahi chahiye. Bahut saare aap mil chuke ho; ye lesson aur agla sabko ek jagah, kaam ke hisaab se group karke, un details ke saath rakhte hain jinme log phisalte hain.

**Type conversion**

| Function | Example | Result / note |
|---|---|---|
| \`int(x, base=10)\` | \`int("42")\`, \`int(3.9)\`, \`int("ff", 16)\` | 42, **3** (0 ki taraf kaatta hai), 255 |
| \`float(x)\` | \`float("2.5")\`, \`float("inf")\` | 2.5, inf |
| \`str(x)\` | \`str(3.0)\` | "3.0" |
| \`bool(x)\` | \`bool(0)\`, \`bool("0")\`, \`bool([])\` | False, **True** (khaali nahi string), False |
| \`list / tuple / set / dict\` | \`list("ab")\`, \`dict([("a", 1)])\` | ['a', 'b'], {'a': 1} |
| \`complex(a, b)\` | \`complex(2, 3)\` | (2+3j) |

**Maths:** \`abs\`, \`round\`, \`min\`, \`max\`, \`sum\`, \`pow\`, \`divmod\` (numbers lesson dekho).

**Sequences aur iteration:** \`len\`, \`range\`, \`sorted\`, \`reversed\`, \`enumerate\`, \`zip\`, \`map\`, \`filter\`, \`any\`, \`all\`, \`iter\`, \`next\`, \`slice\`.

**Characters aur number systems:** \`ord\`, \`chr\`, \`bin\`, \`oct\`, \`hex\`, \`format\`, \`repr\`, \`ascii\`.` },

    { h: { en: 'Conversions and their traps', hi: 'Conversions aur unke jaal' } },
    { title: { en: 'int, float, str, bool', hi: 'int, float, str, bool' },
      code: c`print(int("42") + 1, int(3.99), int(-3.99))
print(int("  7 "), int("1010", 2), int("0x1f", 16))
print(float("3.5") * 2, float("1e3"), str(25) + "%")
print(bool(0), bool(0.0), bool(""), bool([]), bool(None))
print(bool(1), bool(-5), bool("0"), bool("False"), bool([0]))

text = "12.5"
print(int(float(text)))` },
    { how: { en: `- **Line 1** int() of a float **cuts off** the decimals towards zero: 3 and −3 (not rounding!).
- **Line 2** spaces around the digits are allowed; a base reads binary or hex text → 7 10 31.
- **Line 3** float() reads scientific notation too → 7.0 1000.0, and str() lets you join numbers to text.
- **Lines 4–5** **falsy** values: 0, 0.0, "", empty containers, None. Everything else is truthy, including the **strings** "0" and "False" and a list containing 0.
- **Line 8** \`int("12.5")\` would be a ValueError; go through float first → 12.`,
      hi: `- **Line 1** float ka int() decimals **kaat deta** hai zero ki taraf: 3 aur −3 (rounding nahi!).
- **Line 2** digits ke aas-paas spaces chalte hain; base binary ya hex text padhta hai → 7 10 31.
- **Line 3** float() scientific notation bhi padhta hai → 7.0 1000.0, aur str() numbers ko text se jodne deta hai.
- **Line 4–5** **falsy** values: 0, 0.0, "", khaali containers, None. Baaki sab truthy, **strings** "0" aur "False" aur 0 wali list bhi.
- **Line 8** \`int("12.5")\` ValueError hota; pehle float se jao → 12.` } },
    { run: false, title: { en: 'Conversion errors', hi: 'Conversion errors' },
      code: c`int("12.5")     # ValueError: invalid literal for int() with base 10: '12.5'
int("abc")      # ValueError
float("1,000")  # ValueError: could not convert string to float: '1,000'
int(None)       # TypeError` },

    { h: { en: 'Iteration helpers: iter, next, slice, range', hi: 'Iteration helpers: iter, next, slice, range' } },
    { en: `- \`iter(seq)\` gets an **iterator** (a "cursor" over the items); \`next(it)\` returns the next item and raises \`StopIteration\` when there are none, or returns a default: \`next(it, None)\`. A \`for\` loop does exactly this behind the scenes.
- \`next((x for x in items if cond), default)\` = "the first item that matches, or default": a neat one-line search.
- \`slice(start, stop, step)\` makes a reusable slice object: \`s[slice(1, 4)]\` is \`s[1:4]\`.
- \`range\` objects support \`len\`, \`in\` and indexing without making a list: \`5 in range(0, 10**9)\` is instant.`,
      hi: `- \`iter(seq)\` **iterator** deta hai (items par ek "cursor"); \`next(it)\` agla item lautata hai aur khatam hone par \`StopIteration\` deta hai, ya default: \`next(it, None)\`. \`for\` loop parde ke peeche bilkul yahi karta hai.
- \`next((x for x in items if cond), default)\` = "pehla match karne wala item, ya default": saaf ek-line search.
- \`slice(start, stop, step)\` dobara use hone wala slice object banata hai: \`s[slice(1, 4)]\` \`s[1:4]\` hai.
- \`range\` objects list banaye bina \`len\`, \`in\` aur indexing support karte hain: \`5 in range(0, 10**9)\` turant hai.` },
    { title: { en: 'Walking an iterator by hand', hi: 'Haath se iterator chalana' },
      code: c`it = iter(["a", "b", "c"])
print(next(it), next(it), next(it), next(it, "done"))

nums = [3, 8, 11, 4, 15]
print(next((n for n in nums if n > 10), None))
print(next((n for n in nums if n > 100), "none above 100"))

first_three = slice(0, 3)
print(nums[first_three], "python"[first_three])

r = range(0, 1_000_000_000, 7)
print(len(r), 700 in r, r[3])` },
    { how: { en: `- **Line 2** three items, then the default instead of StopIteration → a b c done.
- **Lines 5–6** the first number above 10 → 11; nothing above 100 → the default message.
- **Line 9** one slice object used on a list and a string → [3, 8, 11] pyt.
- **Line 12** a huge range costs no memory: length 142857143, membership and indexing are computed → True 21.`,
      hi: `- **Line 2** teen items, phir StopIteration ki jagah default → a b c done.
- **Line 5–6** 10 se bada pehla number → 11; 100 se upar kuch nahi → default message.
- **Line 9** ek slice object list aur string dono par → [3, 8, 11] pyt.
- **Line 12** vishaal range koi memory nahi leta: length 142857143, membership aur indexing calculate hote hain → True 21.` } },

    { h: { en: 'repr, format, ascii and number systems', hi: 'repr, format, ascii aur number systems' } },
    { title: { en: 'Showing values precisely', hi: 'Values ko sahi-sahi dikhana' },
      code: c`text = "Hi\tthere\n"
print(str(text))
print(repr(text))
print(repr(3.0), repr([1, "a"]))

print(format(1234567.891, ",.2f"), format(0.256, ".1%"), format(42, "08b"))
print(bin(42), oct(42), hex(42), int("101010", 2))
print(ascii("नमस्ते ₹"))` },
    { how: { en: `- **Lines 2–3** \`str\` is the friendly form (the tab and new line are applied); \`repr\` is the **exact, unambiguous** form with quotes and escapes, great for debugging: 'Hi\\tthere\\n'.
- **Line 4** repr shows the type clearly: 3.0 and [1, 'a'].
- **Line 6** \`format(value, spec)\` uses the same mini-language as f-strings → 1,234,567.89 25.6% 00101010.
- **Line 7** number systems both ways.
- **Line 8** \`ascii\` escapes every non-ASCII character → '\\u0928\\u092e...\\u20b9'.`,
      hi: `- **Line 2–3** \`str\` friendly roop hai (tab aur nayi line lag jaate hain); \`repr\` quotes aur escapes ke saath **bilkul saaf** roop hai, debugging ke liye badhiya: 'Hi\\tthere\\n'.
- **Line 4** repr type saaf dikhata hai: 3.0 aur [1, 'a'].
- **Line 6** \`format(value, spec)\` f-strings wali mini-language use karta hai → 1,234,567.89 25.6% 00101010.
- **Line 7** number systems dono taraf.
- **Line 8** \`ascii\` har non-ASCII character escape karta hai → '\\u0928\\u092e...\\u20b9'.` } },
    { tip: { en: `Never use a built-in name as a variable: \`list = [1, 2]\` or \`sum = 0\` hides the real function, and later \`list("ab")\` or \`sum(nums)\` fails with "object is not callable". Use \`items\`, \`total\` and so on. (If it happens, \`del list\` brings the built-in back.)`,
      hi: `Built-in naam ko kabhi variable mat banao: \`list = [1, 2]\` ya \`sum = 0\` asli function ko chhupa deta hai, aur baad mein \`list("ab")\` ya \`sum(nums)\` "object is not callable" ke saath fail hota hai. \`items\`, \`total\` waghaira use karo. (Ho jaaye to \`del list\` built-in wapas laata hai.)` } },

    { h: { en: 'Practice: quick check', hi: 'Practice: jaldi check' } },
    { quiz: [
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print(int(7.9), int(-7.9))', answer: '7 -7', out: true, why: { en: 'int() cuts towards zero.', hi: 'int() zero ki taraf kaatta hai.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print(bool("0"), bool(0), bool(" "))', answer: 'True False True', out: true, why: { en: 'Only the empty string is falsy.', hi: 'Sirf khaali string falsy hai.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print(int("z", 36))', answer: '35', out: true, why: { en: 'In base 36, z is the 36th digit (value 35).', hi: 'Base 36 mein z 36-wa digit hai (value 35).' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'it = iter([1, 2])\nnext(it)\nprint(next(it), next(it, 0))', answer: '2 0', out: true, why: { en: 'After 2 the iterator is empty, so the default is used.', hi: '2 ke baad iterator khaali, default use hua.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print(repr("a\\nb"))', answer: "'a\\nb'", out: true, why: { en: 'repr shows the escape instead of a real new line.', hi: 'repr asli nayi line ki jagah escape dikhata hai.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print(next((x for x in "hello" if x in "aeiou"), "-"))', answer: 'e', out: true, why: { en: 'The first vowel.', hi: 'Pehla vowel.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print(len(range(3, 30, 3)), 15 in range(3, 30, 3))', answer: '9 True', out: true, why: { en: '3, 6, ..., 27.', hi: '3, 6, ..., 27.' } },
    ] },

    { h: { en: 'Practice: write the code', hi: 'Practice: code likho' } },
    { exercise: { task: { en: 'The marks arrived as text with spaces (`" 72"`, `"88 "`...). Convert them to ints and print their total.', hi: 'Marks spaces wale text mein aaye (`" 72"`, `"88 "`...). Unhe ints banao aur total print karo.' }, starter: 'raw = [" 72", "88 ", " 95 ", "64"]\n',
      test: c`for v in [[" 72", "88 ", " 95 ", "64"], ["1"]]:
    assert rerun(raw=v) == str(sum(int(x) for x in v))`, solution: 'raw = [" 72", "88 ", " 95 ", "64"]\nprint(sum(int(x) for x in raw))' } },
    { exercise: { task: { en: 'Convert the price text `"₹1,299.50"` to a float (remove ₹ and commas), then print it as an int **rounded** to the nearest rupee.', hi: 'Price text `"₹1,299.50"` ko float banao (₹ aur commas hatao), phir use sabse paas ke rupaye tak **round** karke int print karo.' }, starter: 'price = "₹1,299.50"\n',
      test: c`for v in ["₹1,299.50", "₹99.49", "₹1,00,000"]:
    assert rerun(price=v) == str(round(float(v.replace("₹", "").replace(",", ""))))`, solution: 'price = "₹1,299.50"\nvalue = float(price.replace("₹", "").replace(",", ""))\nprint(round(value))' } },
    { exercise: { task: { en: 'Print how many of the values in `data` are truthy, using `bool` (or truthiness) in a loop or comprehension.', hi: 'Loop ya comprehension mein `bool` (ya truthiness) se `data` ki kitni values truthy hain print karo.' }, starter: 'data = [0, 1, "", "0", [], [0], None, "False", 0.0, -2]\n',
      test: c`for v in [[0, 1, "", "0", [], [0], None, "False", 0.0, -2], [0, ""]]:
    assert rerun(data=v) == str(sum(bool(x) for x in v))`, solution: 'data = [0, 1, "", "0", [], [0], None, "False", 0.0, -2]\nprint(sum(1 for x in data if bool(x)))' } },
    { exercise: { task: { en: 'Convert the binary text `bits`, the hex text `hx` and the octal text `oc` to ints with `int(..., base)` and print their sum.', hi: '`int(..., base)` se binary text `bits`, hex text `hx` aur octal text `oc` ko ints banao aur unka jod print karo.' }, starter: 'bits = "1011"\nhx = "1f"\noc = "17"\n',
      test: c`for b, h, o in [("1011", "1f", "17"), ("0", "0", "0"), ("11111111", "ff", "377")]:
    assert rerun(bits=b, hx=h, oc=o) == str(int(b, 2) + int(h, 16) + int(o, 8))`, solution: 'bits = "1011"\nhx = "1f"\noc = "17"\nprint(int(bits, 2) + int(hx, 16) + int(oc, 8))' } },
    { exercise: { task: { en: 'Print `n` in binary with 8 digits using `format`, and on the next line in hex with a `0x` prefix using `hex`.', hi: '`format` se `n` ko 8 digits wali binary mein, aur agli line mein `hex` se `0x` prefix ke saath hex mein print karo.' }, starter: 'n = 42\n',
      test: c`for v in [42, 0, 255]:
    assert rerun(n=v) == f"{format(v, '08b')}\n{hex(v)}"`, solution: 'n = 42\nprint(format(n, "08b"))\nprint(hex(n))' } },
    { exercise: { task: { en: 'Use `iter` and `next` to print the first two items of `queue` and then `next(..., "empty")` twice more (only 3 items exist).', hi: '`iter` aur `next` se `queue` ke pehle do items print karo, phir do baar aur `next(..., "empty")` (sirf 3 items hain).' }, starter: 'queue = ["Asha", "Ravi", "Meera"]\n',
      test: c`assert rerun() == "Asha\nRavi\nMeera\nempty"`, solution: 'queue = ["Asha", "Ravi", "Meera"]\nit = iter(queue)\nprint(next(it))\nprint(next(it))\nprint(next(it, "empty"))\nprint(next(it, "empty"))' } },
    { exercise: { task: { en: 'Print the first word in `words` that is longer than 6 letters, or `none` if there isn\'t one, using `next` with a generator.', hi: '`words` mein 6 letters se lamba pehla shabd print karo, ya na ho to `none`, generator ke saath `next` se.' }, starter: 'words = ["data", "python", "analysis", "statistics"]\n',
      test: c`import linecache
assert "next(" in "".join(linecache.getlines("main.py")), "Use next(...)"
for v in [["data", "python", "analysis", "statistics"], ["a", "bb"]]:
    assert rerun(words=v) == next((w for w in v if len(w) > 6), "none")`, solution: 'words = ["data", "python", "analysis", "statistics"]\nprint(next((w for w in words if len(w) > 6), "none"))' } },
    { exercise: { task: { en: 'Create one `slice` object for "the last 3 items" and use it on both `nums` and `name`, printing both results.', hi: '"aakhri 3 items" ke liye ek `slice` object banao aur use `nums` aur `name` dono par lagakar dono results print karo.' }, starter: 'nums = [10, 20, 30, 40, 50]\nname = "CodeSeekho"\n',
      test: c`import linecache
assert "slice(" in "".join(linecache.getlines("main.py")), "Use slice(...)"
assert rerun() == "[30, 40, 50] kho"`, solution: 'nums = [10, 20, 30, 40, 50]\nname = "CodeSeekho"\nlast3 = slice(-3, None)\nprint(nums[last3], name[last3])' } },
    { exercise: { task: { en: 'Print `repr(text)` and `len(text)` on two lines, to reveal the hidden characters in the string.', hi: 'String ke chhupe characters dikhane ke liye `repr(text)` aur `len(text)` do lines mein print karo.' }, starter: 'text = "Asha\\t91 \\n"\n',
      test: c`for v in ["Asha\t91 \n", "ok"]:
    assert rerun(text=v) == f"{repr(v)}\n{len(v)}"`, solution: 'text = "Asha\\t91 \\n"\nprint(repr(text))\nprint(len(text))' } },
    { exercise: { task: { en: 'Fix the program: a variable named `sum` hides the built-in, so the last line crashes. Rename the variable to `total`.', hi: 'Program theek karo: `sum` naam ka variable built-in ko chhupa deta hai, isliye aakhri line crash hoti hai. Variable ka naam `total` karo.' }, starter: 'nums = [4, 8, 15]\nsum = 0\nfor n in nums:\n    sum += n\nprint(sum)\nprint(sum([1, 2, 3]))\n',
      test: c`import linecache
src = "".join(linecache.getlines("main.py"))
assert "sum = " not in src and "sum +=" not in src, "Don't use sum as a variable name"
assert rerun() == "27\n6"`, solution: 'nums = [4, 8, 15]\ntotal = 0\nfor n in nums:\n    total += n\nprint(total)\nprint(sum([1, 2, 3]))' } },
    { exercise: { task: { en: 'Read a number with `input()` that may have a decimal part (e.g. `12.7`), and print the value as an int (cut off), then rounded, on one line.', hi: '`input()` se number padho jisme decimal ho sakta hai (jaise `12.7`), aur value ko int (kaat kar), phir round karke ek line mein print karo.' }, starter: '', stdin: '12.7',
      test: c`for v in ["12.7", "3", "-2.5", "9.5"]:
    x = float(v)
    assert rerun(_input=[v]) == f"{int(x)} {round(x)}"`, solution: 'x = float(input())\nprint(int(x), round(x))' } },
    { exercise: { task: { en: 'Turn the list of `(key, value)` pairs into a dict with `dict()`, the list `letters` into a set with `set()`, and the set into a sorted list; print all three on separate lines.', hi: '`dict()` se `(key, value)` jodiyon ki list ko dict banao, `set()` se list `letters` ko set, aur set ko sorted list; teeno alag lines mein print karo.' }, starter: 'pairs = [("a", 1), ("b", 2)]\nletters = ["c", "a", "c", "b"]\n',
      test: c`assert rerun() == "{'a': 1, 'b': 2}\n" + str(set(["c", "a", "c", "b"])) + "\n['a', 'b', 'c']"`, solution: 'pairs = [("a", 1), ("b", 2)]\nletters = ["c", "a", "c", "b"]\nd = dict(pairs)\ns = set(letters)\nprint(d)\nprint(s)\nprint(sorted(s))' } },
    { exercise: { task: { en: 'Print the characters for the codes in `codes` joined into one string, using `chr` with `map`.', hi: '`map` ke saath `chr` se `codes` ke codes ke characters ek string mein jod kar print karo.' }, starter: 'codes = [80, 121, 116, 104, 111, 110]\n',
      test: c`for v in [[80, 121, 116, 104, 111, 110], [72, 105]]:
    assert rerun(codes=v) == "".join(map(chr, v))`, solution: 'codes = [80, 121, 116, 104, 111, 110]\nprint("".join(map(chr, codes)))' } },
    { exercise: { task: { en: 'Print `True` if **all** values in `readings` are positive and, on the next line, `True` if **any** is above 100.', hi: 'Agar `readings` ki **saari** values positive hain to `True`, aur agli line mein agar **koi** 100 se upar hai to `True` print karo.' }, starter: 'readings = [12, 45, 101, 7]\n',
      test: c`for v in [[12, 45, 101, 7], [1, 2], [-1, 200]]:
    assert rerun(readings=v) == f"{all(x > 0 for x in v)}\n{any(x > 100 for x in v)}"`, solution: 'readings = [12, 45, 101, 7]\nprint(all(x > 0 for x in readings))\nprint(any(x > 100 for x in readings))' } },
    { exercise: { task: { en: 'Print `divmod(total_seconds, 3600)` style output as `H h M m S s` (e.g. 3725 → `1 h 2 m 5 s`) using `divmod` twice.', hi: 'Do baar `divmod` se `total_seconds` ko `H h M m S s` ki tarah print karo (jaise 3725 → `1 h 2 m 5 s`).' }, starter: 'total_seconds = 3725\n',
      test: c`for v in [3725, 59, 86399, 0]:
    h, r = divmod(v, 3600)
    m, s = divmod(r, 60)
    assert rerun(total_seconds=v) == f"{h} h {m} m {s} s"`, solution: 'total_seconds = 3725\nhours, rest = divmod(total_seconds, 3600)\nminutes, seconds = divmod(rest, 60)\nprint(hours, "h", minutes, "m", seconds, "s")' } },
  ],
};
