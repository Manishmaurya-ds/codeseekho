// Python, part 1: the core language in depth. Original lessons. Code is written with String.raw.
const c = String.raw;

export const pyCore = {
  title: { en: 'Core Python in depth', hi: 'Core Python gehraai se' },
  lessons: [
    {
      id: 'data-types-deep',
      title: { en: 'Data types in depth: numbers, None, mutable and hashable', hi: 'Data types gehraai se: numbers, None, mutable aur hashable' },
      blocks: [
        { en: `Python's built-in types:

| Kind | Types | Example |
|---|---|---|
| Numbers | \`int\` (any size), \`float\` (64-bit decimal), \`complex\` | \`10**30\`, \`3.14\`, \`2+3j\` |
| Truth | \`bool\` (\`True\`/\`False\`, really the ints 1 and 0) | \`True + True == 2\` |
| Nothing | \`None\` (the only value of \`NoneType\`) | a function with no \`return\` gives \`None\` |
| Text and bytes | \`str\`, \`bytes\`, \`bytearray\` | \`"नमस्ते"\`, \`b"\\x00\\xff"\` |
| Sequences | \`list\`, \`tuple\`, \`range\` | \`[1, 2]\`, \`(1, 2)\`, \`range(5)\` |
| Mapping and sets | \`dict\`, \`set\`, \`frozenset\` | \`{"a": 1}\`, \`{1, 2}\` |

- \`type(x)\` gives the exact type; \`isinstance(x, (int, float))\` checks "is it one of these (or a subclass)", which is what you usually want.
- Integers can be written in other bases: \`0b1010\`, \`0o17\`, \`0xff\`, and with underscores for readability: \`1_00_000\`. \`int("ff", 16)\` parses; \`bin()\`, \`oct()\`, \`hex()\` format.
- Floats: \`float("inf")\`, \`float("nan")\`; \`0.1 + 0.2 != 0.3\`, so compare with \`math.isclose\`.
- \`complex\` numbers have \`.real\`, \`.imag\`, and \`abs(z)\` is the magnitude.`,
          hi: `Python ke built-in types:

| Kism | Types | Example |
|---|---|---|
| Numbers | \`int\` (koi bhi size), \`float\` (64-bit decimal), \`complex\` | \`10**30\`, \`3.14\`, \`2+3j\` |
| Sach | \`bool\` (\`True\`/\`False\`, asal mein ints 1 aur 0) | \`True + True == 2\` |
| Kuch nahi | \`None\` (\`NoneType\` ki ek hi value) | bina \`return\` wala function \`None\` deta hai |
| Text aur bytes | \`str\`, \`bytes\`, \`bytearray\` | \`"नमस्ते"\`, \`b"\\x00\\xff"\` |
| Sequences | \`list\`, \`tuple\`, \`range\` | \`[1, 2]\`, \`(1, 2)\`, \`range(5)\` |
| Mapping aur sets | \`dict\`, \`set\`, \`frozenset\` | \`{"a": 1}\`, \`{1, 2}\` |

- \`type(x)\` sahi type deta hai; \`isinstance(x, (int, float))\` check karta hai "kya ye inme se ek hai (ya subclass)", aam taur par yahi chahiye.
- Integers doosre bases mein: \`0b1010\`, \`0o17\`, \`0xff\`, aur padhne ke liye underscores: \`1_00_000\`. \`int("ff", 16)\` parse karta hai; \`bin()\`, \`oct()\`, \`hex()\` format.
- Floats: \`float("inf")\`, \`float("nan")\`; \`0.1 + 0.2 != 0.3\`, isliye \`math.isclose\` se compare karo.
- \`complex\` numbers mein \`.real\`, \`.imag\`, aur \`abs(z)\` magnitude hai.` },
        { code: c`import math

big = 2 ** 100
print(big, type(big).__name__)
print(0b1010, 0o17, 0xff, 1_00_000, int("ff", 16), int("1010", 2))
print(bin(10), oct(15), hex(255))
print(0.1 + 0.2, 0.1 + 0.2 == 0.3, math.isclose(0.1 + 0.2, 0.3))
print(float("inf") > 10**300, float("nan") == float("nan"))

z = 3 + 4j
print(z.real, z.imag, abs(z), z * 1j)

print(True + True, isinstance(True, int), type(None).__name__)
for value in [42, 4.2, "42", [4, 2], (4, 2), {4: 2}, {4, 2}, None, b"42"]:
    print(repr(value).ljust(8), type(value).__name__, isinstance(value, (int, float)))` },
        { en: `**Mutable vs immutable**: lists, dicts, sets and bytearrays can be changed in place; ints, floats, strings, tuples, frozensets and bytes can't. "Changing" an immutable value really creates a new object. That matters because variables are just **names for objects**: two names can point to the same list, and changing it through one name shows through the other.

- \`id(x)\` is the object's identity; \`a is b\` asks "same object?", \`a == b\` asks "equal values?". Use \`is\` only for \`None\` (\`x is None\`).
- Only **hashable** values can be dict keys or set members. Immutable built-ins are hashable (a tuple only if everything inside is); lists, dicts and sets aren't. Use a \`tuple\` or \`frozenset\` when you need a fixed, hashable collection.`,
          hi: `**Mutable vs immutable**: lists, dicts, sets aur bytearrays jagah par badle ja sakte hain; ints, floats, strings, tuples, frozensets aur bytes nahi. Immutable value ko "badalna" asal mein naya object banata hai. Ye isliye zaroori hai kyunki variables bas **objects ke naam** hain: do naam ek hi list ki taraf ishara kar sakte hain, aur ek naam se badlo to doosre se bhi dikhta hai.

- \`id(x)\` object ki pehchaan hai; \`a is b\` poochhta hai "same object?", \`a == b\` poochhta hai "values barabar?". \`is\` sirf \`None\` ke liye (\`x is None\`).
- Sirf **hashable** values dict keys ya set members ban sakti hain. Immutable built-ins hashable hain (tuple tabhi jab andar sab ho); lists, dicts aur sets nahi. Fixed, hashable collection chahiye to \`tuple\` ya \`frozenset\` use karo.` },
        { code: c`a = [1, 2, 3]
b = a                 # same list, two names
b.append(4)
print(a, a is b, id(a) == id(b))

s = "hi"
t = s
t += "!"              # makes a NEW string; s is unchanged
print(s, t, s is t)

c = a.copy()          # a real copy
print(c == a, c is a)

visits = {("Delhi", "2026-01-01"): 3}          # a tuple key is fine
print(visits)
for key in [5, "x", (1, 2), frozenset({1}), [1, 2], {"a": 1}, (1, [2])]:
    try:
        hash(key)
        print(repr(key), "hashable")
    except TypeError as e:
        print(repr(key), "NOT hashable:", e)` },
        {
          exercise: {
            task: { en: 'Write `is_hashable(x)` that returns `True` if `x` can be used as a dictionary key, otherwise `False`. (Hint: try `hash(x)`.)', hi: '`is_hashable(x)` likho jo `True` lautaye agar `x` dictionary key ban sakta hai, warna `False`. (Hint: `hash(x)` try karo.)' },
            starter: 'def is_hashable(x):\n    pass\n',
            test: 'assert is_hashable(5) and is_hashable("a") and is_hashable((1, 2)) and is_hashable(frozenset())\nassert not is_hashable([1]) and not is_hashable({"a": 1}) and not is_hashable((1, [2])) and not is_hashable({1})',
            solution: 'def is_hashable(x):\n    try:\n        hash(x)\n        return True\n    except TypeError:\n        return False',
          },
        },
      ],
    },
    {
      id: 'operators-deep',
      title: { en: 'Operators in depth: division, comparisons, boolean, bitwise, walrus', hi: 'Operators gehraai se: division, comparisons, boolean, bitwise, walrus' },
      blocks: [
        { en: `**Arithmetic**: \`/\` always gives a float; \`//\` is **floor** division (rounds down, so \`-7 // 2\` is \`-4\`); \`%\` is the remainder with the sign of the divisor (\`-7 % 2\` is \`1\`); \`**\` is power. \`divmod(a, b)\` gives \`(a // b, a % b)\` at once; \`pow(a, b, m)\` is a fast \`(a ** b) % m\`; \`abs\`, \`round(x, 2)\` (rounds halves to even: \`round(2.5) == 2\`).

**Comparisons** chain naturally: \`0 <= marks <= 100\`. \`==\` compares values, \`is\` compares identity, \`in\` checks membership.

**Boolean operators** \`and\`, \`or\`, \`not\` **short-circuit** and return one of their operands, not just True/False: \`name or "Guest"\` gives a default. \`any(...)\` and \`all(...)\` test many values.

**Bitwise**: \`&\` \`|\` \`^\` \`~\` \`<<\` \`>>\` on the binary form of ints. Handy for flags and tricks like "is a power of two".

**Assignment expression (walrus)** \`:=\` assigns inside an expression: \`while (line := input()) != "stop":\`.

**Precedence** (high to low): \`**\` → unary \`-\` → \`* / // %\` → \`+ -\` → shifts → \`&\` → \`^\` → \`|\` → comparisons → \`not\` → \`and\` → \`or\`. When unsure, use parentheses.`,
          hi: `**Ganit**: \`/\` hamesha float deta hai; \`//\` **floor** division hai (neeche round, isliye \`-7 // 2\` = \`-4\`); \`%\` remainder hai divisor ke sign ke saath (\`-7 % 2\` = \`1\`); \`**\` power. \`divmod(a, b)\` ek saath \`(a // b, a % b)\` deta hai; \`pow(a, b, m)\` tez \`(a ** b) % m\`; \`abs\`, \`round(x, 2)\` (aadhe ko even ki taraf: \`round(2.5) == 2\`).

**Comparisons** natural tareeke se jud-te hain: \`0 <= marks <= 100\`. \`==\` values compare karta hai, \`is\` pehchaan, \`in\` membership.

**Boolean operators** \`and\`, \`or\`, \`not\` **short-circuit** karte hain aur apne operands mein se ek lautate hain, sirf True/False nahi: \`name or "Guest"\` default deta hai. \`any(...)\` aur \`all(...)\` kai values test karte hain.

**Bitwise**: ints ke binary roop par \`&\` \`|\` \`^\` \`~\` \`<<\` \`>>\`. Flags aur "power of two hai?" jaise tricks ke liye.

**Assignment expression (walrus)** \`:=\` expression ke andar assign karta hai: \`while (line := input()) != "stop":\`.

**Precedence** (upar se neeche): \`**\` → unary \`-\` → \`* / // %\` → \`+ -\` → shifts → \`&\` → \`^\` → \`|\` → comparisons → \`not\` → \`and\` → \`or\`. Shak ho to brackets lagao.` },
        { code: c`print(7 / 2, 7 // 2, -7 // 2, 7 % 2, -7 % 2, 2 ** 10, 2 ** -1)
print(divmod(17, 5), pow(3, 200, 1000), abs(-4.5), round(2.5), round(3.5), round(3.14159, 2))
minutes = 135
h, m = divmod(minutes, 60)
print(f"{h}h {m}m")

marks = 87
print(0 <= marks <= 100, 1 < 2 > 1.5, "a" in "chai", 3 not in [1, 2])
name = ""
print(name or "Guest", 0 or None or "last", 5 and 7, None and 7, not [])
print(any(m < 40 for m in [55, 30, 90]), all(m >= 40 for m in [55, 30, 90]))

print(5 & 3, 5 | 3, 5 ^ 3, ~5, 1 << 4, 64 >> 2, bin(5 & 3))
READ, WRITE, EXEC = 1, 2, 4
perms = READ | EXEC
print("can write?", bool(perms & WRITE), "can exec?", bool(perms & EXEC))

data = [3, 8, 12, 5]
if (n := len(data)) > 3:
    print(f"list has {n} items")
print(2 + 3 * 4 ** 2, (2 + 3) * 4 ** 2, -2 ** 2, (-2) ** 2)` },
        {
          exercise: {
            task: { en: 'Write `is_power_of_two(n)` using bitwise operators: a positive `n` is a power of two exactly when `n & (n - 1) == 0`.', hi: 'Bitwise operators se `is_power_of_two(n)` likho: positive `n` tabhi power of two hai jab `n & (n - 1) == 0`.' },
            starter: 'def is_power_of_two(n):\n    pass\n',
            test: 'assert all(is_power_of_two(2 ** k) for k in range(20))\nassert not any(is_power_of_two(x) for x in [0, -4, 3, 6, 12, 100])',
            solution: 'def is_power_of_two(n):\n    return n > 0 and n & (n - 1) == 0',
          },
        },
      ],
    },
    {
      id: 'scope-namespaces',
      title: { en: 'Scope, namespaces, global, nonlocal and closures', hi: 'Scope, namespaces, global, nonlocal aur closures' },
      blocks: [
        { en: `Python looks up a name in four places, in this order (**LEGB**):

1. **Local**: names assigned inside the current function.
2. **Enclosing**: names in outer functions (for nested functions).
3. **Global**: names at the top level of the module (file).
4. **Built-in**: \`print\`, \`len\`, \`sum\`…

Assigning to a name inside a function makes it **local** by default. To change a module-level variable, declare \`global name\`; to change a variable of an enclosing function, declare \`nonlocal name\`. Use both sparingly: returning values is clearer.

A **closure** is an inner function that remembers variables from its enclosing function even after that function has returned.

Two traps:
- **Shadowing built-ins**: \`list = [1, 2]\` hides the built-in \`list\` for the rest of the file.
- **Late binding**: functions created in a loop look up the loop variable when they're **called**, so they all see its last value. Capture the current value with a default argument (\`lambda x, i=i: …\`).`,
          hi: `Python ek naam ko chaar jagah is order mein dhundhta hai (**LEGB**):

1. **Local**: abhi ke function ke andar assign hue naam.
2. **Enclosing**: bahar ke functions ke naam (nested functions ke liye).
3. **Global**: module (file) ke top level ke naam.
4. **Built-in**: \`print\`, \`len\`, \`sum\`…

Function ke andar kisi naam ko assign karna use default se **local** bana deta hai. Module-level variable badalna ho to \`global name\` likho; bahar wale function ka variable badalna ho to \`nonlocal name\`. Dono kam use karo: values lautana zyada saaf hai.

**Closure** andar ka function hai jo bahar wale function ke variables yaad rakhta hai, us function ke return hone ke baad bhi.

Do jaal:
- **Built-ins ko chhupana**: \`list = [1, 2]\` file ke baaki hisse ke liye built-in \`list\` chhupa deta hai.
- **Late binding**: loop mein bane functions loop variable ko tab dekhte hain jab **call** hote hain, isliye sab aakhri value dekhte hain. Abhi ki value default argument se pakdo (\`lambda x, i=i: …\`).` },
        { code: c`count = 0                      # global

def visit():
    global count
    count += 1

def make_counter():
    total = 0                  # enclosing
    def step(by=1):
        nonlocal total
        total += by
        return total
    return step

for _ in range(3):
    visit()
c = make_counter()
c(); c(5)
print("global count:", count, "| closure total:", c(0))

def outer():
    x = "enclosing"
    def inner():
        return x               # found in the enclosing scope
    return inner()
print(outer(), "| built-in len:", len("abc"))

def broken():
    try:
        print(count)           # UnboundLocalError: count is local below
        count = 99
    except UnboundLocalError as e:
        print("Error:", e)
broken()

funcs = [lambda x: x * i for i in range(3)]
print("late binding:", [f(10) for f in funcs])            # all use i = 2
funcs = [lambda x, i=i: x * i for i in range(3)]
print("captured now:", [f(10) for f in funcs])
print("globals has 'count'?", "count" in globals(), "| locals here:", sorted(locals())[:3])` },
        {
          exercise: {
            task: { en: 'Write `make_multipliers(n)` that returns a list of `n` functions where `fs[i](x)` returns `i * x`. Avoid the late-binding trap.', hi: '`make_multipliers(n)` likho jo `n` functions ki list lautaye jahan `fs[i](x)` `i * x` de. Late-binding jaal se bacho.' },
            starter: 'def make_multipliers(n):\n    return [lambda x: i * x for i in range(n)]\n',
            test: 'fs = make_multipliers(5)\nassert len(fs) == 5\nassert [f(10) for f in fs] == [0, 10, 20, 30, 40]',
            solution: 'def make_multipliers(n):\n    return [lambda x, i=i: i * x for i in range(n)]',
          },
        },
      ],
    },
    {
      id: 'strings-deep',
      title: { en: 'Strings in depth: methods, Unicode and bytes', hi: 'Strings gehraai se: methods, Unicode aur bytes' },
      blocks: [
        { en: `Strings are **immutable** sequences of Unicode characters. Every method returns a new string.

| Job | Methods |
|---|---|
| Case | \`upper\`, \`lower\`, \`title\`, \`capitalize\`, \`swapcase\`, \`casefold\` (best for comparing) |
| Clean | \`strip\`, \`lstrip\`, \`rstrip\` (optionally with characters: \`strip(".,")\`), \`removeprefix\`, \`removesuffix\` |
| Search | \`find\` (−1 if missing), \`index\` (error if missing), \`count\`, \`startswith\`, \`endswith\` (accept tuples) |
| Split/join | \`split()\`, \`split(",", 1)\`, \`rsplit\`, \`splitlines\`, \`partition\`, \`"-".join(list)\` |
| Replace | \`replace(old, new, count)\`, \`translate\` with \`str.maketrans\` |
| Check | \`isdigit\`, \`isalpha\`, \`isalnum\`, \`isspace\`, \`isupper\`, \`isidentifier\` |
| Align | \`center\`, \`ljust\`, \`rjust\`, \`zfill\` |

Build long strings with \`"".join(parts)\`, not \`+=\` in a loop. The \`string\` module has handy constants: \`ascii_letters\`, \`digits\`, \`punctuation\`.`,
          hi: `Strings Unicode characters ke **immutable** sequences hain. Har method nayi string lautata hai.

| Kaam | Methods |
|---|---|
| Case | \`upper\`, \`lower\`, \`title\`, \`capitalize\`, \`swapcase\`, \`casefold\` (compare ke liye best) |
| Saaf karna | \`strip\`, \`lstrip\`, \`rstrip\` (characters ke saath bhi: \`strip(".,")\`), \`removeprefix\`, \`removesuffix\` |
| Dhundhna | \`find\` (na mile to −1), \`index\` (na mile to error), \`count\`, \`startswith\`, \`endswith\` (tuples bhi lete hain) |
| Todna/jodna | \`split()\`, \`split(",", 1)\`, \`rsplit\`, \`splitlines\`, \`partition\`, \`"-".join(list)\` |
| Replace | \`replace(old, new, count)\`, \`str.maketrans\` ke saath \`translate\` |
| Check | \`isdigit\`, \`isalpha\`, \`isalnum\`, \`isspace\`, \`isupper\`, \`isidentifier\` |
| Align | \`center\`, \`ljust\`, \`rjust\`, \`zfill\` |

Lambi strings \`"".join(parts)\` se banao, loop mein \`+=\` se nahi. \`string\` module mein kaam ke constants hain: \`ascii_letters\`, \`digits\`, \`punctuation\`.` },
        { code: c`import string

s = "  Learn Python at CodeSeekho!  "
t = s.strip()
print(t.upper(), "|", t.lower(), "|", t.title(), "|", t.swapcase())
print(t.find("Python"), t.find("Java"), t.count("o"), t.startswith(("Learn", "Study")))
print(t.split(), t.split(" ", 1), "a,b,,c".split(","))
print("user@mail.in".partition("@"), "report.final.pdf".rsplit(".", 1))
print(" - ".join(["chai", "samosa", "jalebi"]))
print(t.replace("Python", "SQL"), "|", "v1.2.3".removeprefix("v"))
print("42".isdigit(), "abc".isalpha(), "abc1".isalnum(), "my_var".isidentifier())
print("7".zfill(3), "hi".center(10, "*"), "Total".ljust(8, ".") + "₹99")
leet = str.maketrans("aeio", "4310")
print("hello coder".translate(leet))
print("Straße".lower(), "Straße".casefold(), "STRASSE".casefold() == "Straße".casefold())
print(string.digits, string.punctuation[:10])` },
        { en: `**Unicode and bytes.** A \`str\` holds characters; a \`bytes\` object holds raw bytes (0 to 255). Files, networks and hashes work with bytes, so you convert:
- \`"नमस्ते".encode("utf-8")\` → bytes; \`b.decode("utf-8")\` → str. UTF-8 uses 1 byte for English letters and 3 for Devanagari.
- \`ord("A")\` → 65 and \`chr(8377)\` → "₹" convert between characters and code points.
- \`len("नमस्ते")\` counts code points (6), which may differ from what you see on screen because of combining marks.`,
          hi: `**Unicode aur bytes.** \`str\` characters rakhta hai; \`bytes\` object kachche bytes (0 se 255). Files, network aur hashes bytes ke saath kaam karte hain, isliye badalte ho:
- \`"नमस्ते".encode("utf-8")\` → bytes; \`b.decode("utf-8")\` → str. UTF-8 English letters ke liye 1 byte aur Devanagari ke liye 3 use karta hai.
- \`ord("A")\` → 65 aur \`chr(8377)\` → "₹" characters aur code points ke beech badalte hain.
- \`len("नमस्ते")\` code points ginta hai (6), jo screen par dikhne se alag ho sakta hai combining marks ki wajah se.` },
        { code: c`word = "नमस्ते"
data = word.encode("utf-8")
print(len(word), "characters →", len(data), "bytes:", data[:6], "…")
print(data.decode("utf-8") == word)
print(ord("A"), ord("₹"), chr(65), chr(0x0928), [hex(ord(ch)) for ch in "Hi"])
print("Rupee: \u20B9 · Smile: \U0001F600 · Tab:[\t] · Backslash: \\")
print(b"abc" + bytes([100, 101]), bytearray(b"hi").upper(), "café".encode("ascii", errors="replace"))
raw = r"C:\new\table"          # raw string: backslashes stay
print(raw, len(raw))` },
        {
          exercise: {
            task: { en: 'Write `is_palindrome(s)` that ignores case, spaces and punctuation: `"Never odd or even!"` is a palindrome.', hi: '`is_palindrome(s)` likho jo case, spaces aur punctuation ignore kare: `"Never odd or even!"` palindrome hai.' },
            starter: 'def is_palindrome(s):\n    return s == s[::-1]\n',
            test: 'assert is_palindrome("Never odd or even!")\nassert is_palindrome("A man, a plan, a canal: Panama")\nassert is_palindrome("racecar") and is_palindrome("")\nassert not is_palindrome("Python")',
            solution: 'def is_palindrome(s):\n    clean = "".join(ch.lower() for ch in s if ch.isalnum())\n    return clean == clean[::-1]',
          },
        },
      ],
    },
    {
      id: 'string-formatting',
      title: { en: 'String formatting: f-strings, format(), % and templates', hi: 'String formatting: f-strings, format(), % aur templates' },
      blocks: [
        { en: `**f-strings** (\`f"…{expression}…"\`) are the modern way. After the expression, \`:spec\` controls the look with the **format mini-language**: \`[fill][align][sign][width][,][.precision][type]\`.

| Spec | Result |
|---|---|
| \`{x:10}\` / \`{x:<10}\` / \`{x:>10}\` / \`{x:^10}\` | width 10, left / right / centre |
| \`{x:*^11}\` | centre, padded with \`*\` |
| \`{n:05d}\` | zero-padded integer: 00042 |
| \`{f:.2f}\` | 2 decimals |
| \`{n:,}\` / \`{n:_}\` | thousands separators |
| \`{p:.1%}\` | percentage |
| \`{n:+d}\` | always show the sign |
| \`{n:b}\` \`{n:o}\` \`{n:x}\` \`{n:#x}\` | binary, octal, hex, hex with 0x |
| \`{f:.3e}\` | scientific notation |
| \`{d:%d %b %Y}\` | dates use \`strftime\` codes |
| \`{x!r}\` / \`{x=}\` | the \`repr\`, or "x=value" for debugging |

Older styles you'll still read: \`"{} scored {:.1f}".format(name, marks)\` (also \`{0}\`, \`{name}\`), and \`"%s scored %.1f" % (name, marks)\`. For user-supplied templates use \`string.Template\` with \`$name\` placeholders: it can't run code.`,
          hi: `**f-strings** (\`f"…{expression}…"\`) aaj ka tareeka hai. Expression ke baad \`:spec\` **format mini-language** se roop tay karta hai: \`[fill][align][sign][width][,][.precision][type]\`.

| Spec | Result |
|---|---|
| \`{x:10}\` / \`{x:<10}\` / \`{x:>10}\` / \`{x:^10}\` | width 10, left / right / beech |
| \`{x:*^11}\` | beech mein, \`*\` se bhara |
| \`{n:05d}\` | zero-padded integer: 00042 |
| \`{f:.2f}\` | 2 decimals |
| \`{n:,}\` / \`{n:_}\` | hazaar ke separators |
| \`{p:.1%}\` | percentage |
| \`{n:+d}\` | sign hamesha dikhao |
| \`{n:b}\` \`{n:o}\` \`{n:x}\` \`{n:#x}\` | binary, octal, hex, 0x ke saath hex |
| \`{f:.3e}\` | scientific notation |
| \`{d:%d %b %Y}\` | dates \`strftime\` codes use karti hain |
| \`{x!r}\` / \`{x=}\` | \`repr\`, ya debugging ke liye "x=value" |

Purane styles jo ab bhi padhoge: \`"{} scored {:.1f}".format(name, marks)\` (\`{0}\`, \`{name}\` bhi), aur \`"%s scored %.1f" % (name, marks)\`. User ke diye templates ke liye \`$name\` placeholders wala \`string.Template\` use karo: ye code nahi chala sakta.` },
        { code: c`from datetime import date
from string import Template

name, marks, n, p = "Diya", 92.456, 1234567, 0.8765
print(f"[{name:10}] [{name:>10}] [{name:^10}] [{name:*^11}]")
print(f"{42:05d} | {marks:.2f} | {n:,} | {n:_} | {p:.1%} | {7:+d} | {-7:+d}")
print(f"{255:b} {255:o} {255:x} {255:#x} {255:#010b} | {123456.789:.3e}")
print(f"{date(2026, 1, 26):%d %b %Y, %A}")
print(f"{name!r} {marks=} {len(name) * 2 = }")
width = 12
print(f"{'nested width':>{width}}|")

# A neat table
rows = [("Notebook", 3, 60), ("Gel pens", 2, 120), ("Calculator", 1, 950)]
print(f"{'Item':<12}{'Qty':>4}{'Price':>10}")
for item, qty, price in rows:
    print(f"{item:<12}{qty:>4}{price * qty:>10,.2f}")
print(f"{'Total':<16}{sum(q * pr for _, q, pr in rows):>10,.2f}")

print("{} scored {:.1f} ({grade})".format(name, marks, grade="A+"), "|", "%s is %d years old" % ("Kabir", 22))
msg = Template("Namaste $name, your order #$order_id is on its way.")
print(msg.substitute(name="Ravi", order_id=501))
print(Template("Hi $name, $missing").safe_substitute(name="Asha"))` },
        {
          exercise: {
            task: { en: 'Write `receipt_line(item, qty, price)` returning the item left-aligned in 12 characters, the quantity right-aligned in 4, and `qty * price` right-aligned in 10 with 2 decimals and thousands separators. `receipt_line("Bag", 2, 1499)` → `"Bag            2  2,998.00"`.', hi: '`receipt_line(item, qty, price)` likho jo item 12 characters mein left-aligned, quantity 4 mein right-aligned, aur `qty * price` 10 mein right-aligned, 2 decimals aur hazaar ke separators ke saath lautaye. `receipt_line("Bag", 2, 1499)` → `"Bag            2  2,998.00"`.' },
            starter: 'def receipt_line(item, qty, price):\n    return item + " " + str(qty) + " " + str(qty * price)\n',
            test: 'assert receipt_line("Bag", 2, 1499) == "Bag            2  2,998.00", repr(receipt_line("Bag", 2, 1499))\nassert receipt_line("Pen", 10, 5.5) == "Pen           10     55.00"',
            solution: 'def receipt_line(item, qty, price):\n    return f"{item:<12}{qty:>4}{qty * price:>10,.2f}"',
          },
        },
      ],
    },
    {
      id: 'print-input-deep',
      title: { en: 'print() and input() in depth', hi: 'print() aur input() gehraai se' },
      blocks: [
        { en: `**print(*objects, sep=" ", end="\\n", file=sys.stdout, flush=False)**
- \`sep\` goes between items; \`end\` goes after the last one (use \`end=""\` to stay on the same line).
- \`print(*items)\` prints a list's items separated by spaces.
- \`file=sys.stderr\` sends errors to the error stream; \`flush=True\` shows output immediately (progress bars).

**input(prompt)** always returns a **string** (without the newline). Convert it yourself:
- one number: \`int(input())\`, \`float(input())\`
- several on one line: \`a, b = map(int, input().split())\`, or a list: \`nums = list(map(int, input().split()))\`
- protect against bad input with \`try/except ValueError\`.

In this editor, type the inputs into the **Input** box, one answer per line, before pressing Run.`,
          hi: `**print(*objects, sep=" ", end="\\n", file=sys.stdout, flush=False)**
- \`sep\` items ke beech jaata hai; \`end\` aakhri ke baad (ek hi line par rehne ke liye \`end=""\`).
- \`print(*items)\` list ke items space se alag print karta hai.
- \`file=sys.stderr\` errors ko error stream mein bhejta hai; \`flush=True\` output turant dikhata hai (progress bars).

**input(prompt)** hamesha **string** lautata hai (newline ke bina). Khud convert karo:
- ek number: \`int(input())\`, \`float(input())\`
- ek line par kai: \`a, b = map(int, input().split())\`, ya list: \`nums = list(map(int, input().split()))\`
- galat input se \`try/except ValueError\` se bacho.

Is editor mein Run dabane se pehle inputs **Input** box mein likho, har line par ek jawab.` },
        { code: c`import sys
print("a", "b", "c")
print("a", "b", "c", sep="-")
print("no newline", end=" → ")
print("same line")
marks = [72, 88, 95]
print(*marks)
print(*marks, sep=", ")
print("Loading", end="")
for _ in range(5):
    print(".", end="", flush=True)
print(" done")
print(f"{'Name':<8}|{'Marks':>6}")
print("-" * 15)
print("this goes to the error stream", file=sys.stderr)

name = input("Your name: ")
a, b = map(int, input("Two numbers: ").split())
scores = list(map(float, input("Scores: ").split()))
print(f"\nHi {name}! {a} + {b} = {a + b}; average score {sum(scores) / len(scores):.1f}")
try:
    age = int(input("Age: "))
except ValueError:
    age = None
print("age:", age)`, stdin: 'Meera\n7 35\n80 90 85.5\ntwenty' },
        {
          exercise: {
            task: { en: 'Read a name on the first line and three marks (separated by spaces) on the second. Print `<name>: <average>` with the average to 1 decimal place. (The editor echoes each input line into the output, so the first two lines of output are your inputs.)', hi: 'Pehli line par naam aur doosri par teen marks (space se alag) padho. `<name>: <average>` print karo, average 1 decimal tak. (Editor har input line ko output mein dikhata hai, isliye output ki pehli do lines aapke inputs hain.)' },
            stdin: 'Arjun\n80 91 76',
            starter: 'name = input()\nmarks = input()\nprint(name, marks)\n',
            expect: 'Arjun\n80 91 76\nArjun: 82.3',
            solution: 'name = input()\nmarks = list(map(int, input().split()))\nprint(f"{name}: {sum(marks) / len(marks):.1f}")',
          },
        },
      ],
    },
    {
      id: 'match-case',
      title: { en: 'match/case and alternatives to switch', hi: 'match/case aur switch ke vikalp' },
      blocks: [
        { en: `Python 3.10 added **structural pattern matching**, which is far more powerful than a \`switch\`:

\`\`\`python
match value:
    case pattern:
        ...
\`\`\`

| Pattern | Matches |
|---|---|
| \`case 200:\` / \`case "quit":\` | a literal value |
| \`case 401 | 403:\` | any of several |
| \`case x:\` | anything, and binds it to \`x\` |
| \`case _:\` | anything (the default) |
| \`case [x, y]:\` / \`case [first, *rest]:\` | sequences of a certain shape |
| \`case {"type": "click", "x": x}:\` | dicts containing those keys |
| \`case Point(x=0, y=y):\` | objects of a class with those attributes |
| \`case n if n < 0:\` | add a **guard** condition |
| \`case [_, _] as pair:\` | bind the whole match with \`as\` |

**Before 3.10** (and still useful): an \`if/elif\` chain, or a **dictionary of functions** ("dispatch table"): \`actions.get(cmd, unknown)()\`.`,
          hi: `Python 3.10 ne **structural pattern matching** joda, jo \`switch\` se kahin zyada taakatwar hai:

\`\`\`python
match value:
    case pattern:
        ...
\`\`\`

| Pattern | Kya match karta hai |
|---|---|
| \`case 200:\` / \`case "quit":\` | ek literal value |
| \`case 401 | 403:\` | kai mein se koi |
| \`case x:\` | kuch bhi, aur use \`x\` mein rakhta hai |
| \`case _:\` | kuch bhi (default) |
| \`case [x, y]:\` / \`case [first, *rest]:\` | ek khaas shape ke sequences |
| \`case {"type": "click", "x": x}:\` | wo keys wale dicts |
| \`case Point(x=0, y=y):\` | un attributes wale class ke objects |
| \`case n if n < 0:\` | **guard** shart jodo |
| \`case [_, _] as pair:\` | poora match \`as\` se pakdo |

**3.10 se pehle** (aur ab bhi kaam ka): \`if/elif\` chain, ya **functions ki dictionary** ("dispatch table"): \`actions.get(cmd, unknown)()\`.` },
        { code: c`from dataclasses import dataclass

def http_status(code):
    match code:
        case 200 | 201:
            return "OK"
        case 404:
            return "Not found"
        case 401 | 403:
            return "Not allowed"
        case n if 500 <= n < 600:
            return "Server error"
        case _:
            return "Unknown"

print([http_status(c) for c in [200, 404, 403, 503, 999]])

@dataclass
class Point:
    x: int
    y: int

def where(p):
    match p:
        case Point(x=0, y=0):
            return "origin"
        case Point(x=0, y=y):
            return f"on the y-axis at {y}"
        case Point(x=x, y=0):
            return f"on the x-axis at {x}"
        case Point():
            return "somewhere else"

print(where(Point(0, 0)), "|", where(Point(0, 5)), "|", where(Point(3, 0)), "|", where(Point(2, 2)))

def handle(event):
    match event:
        case {"type": "click", "x": x, "y": y}:
            return f"click at ({x}, {y})"
        case {"type": "key", "key": "Escape" | "q"}:
            return "close"
        case {"type": "key", "key": str(k)}:
            return f"typed {k}"
        case [first, *rest]:
            return f"batch of {1 + len(rest)} events, first: {first}"
        case _:
            return "ignored"

for e in [{"type": "click", "x": 10, "y": 20}, {"type": "key", "key": "q"}, {"type": "key", "key": "a"}, ["e1", "e2", "e3"], 42]:
    print(handle(e))

# The dictionary-dispatch alternative
actions = {"start": lambda: "starting…", "stop": lambda: "stopping…"}
for cmd in ["start", "jump"]:
    print(actions.get(cmd, lambda: f"unknown command {cmd!r}")())` },
        {
          exercise: {
            task: { en: 'Write `command(text)` with `match` on `text.split()`: `["go", d]` → `"going d"`, `["pick", "up", item]` → `"took item"`, `["quit"]` → `"bye"`, anything else → `"unknown"`.', hi: '`text.split()` par `match` se `command(text)` likho: `["go", d]` → `"going d"`, `["pick", "up", item]` → `"took item"`, `["quit"]` → `"bye"`, baaki kuch bhi → `"unknown"`.' },
            starter: 'def command(text):\n    match text.split():\n        case _:\n            return "unknown"\n',
            test: 'assert command("go north") == "going north"\nassert command("pick up lamp") == "took lamp"\nassert command("quit") == "bye"\nassert command("dance wildly") == "unknown" and command("") == "unknown"',
            solution: 'def command(text):\n    match text.split():\n        case ["go", direction]:\n            return f"going {direction}"\n        case ["pick", "up", item]:\n            return f"took {item}"\n        case ["quit"]:\n            return "bye"\n        case _:\n            return "unknown"',
          },
        },
      ],
    },
    {
      id: 'loops-deep',
      title: { en: 'Loops in depth: range, enumerate, zip, else, early exits', hi: 'Loops gehraai se: range, enumerate, zip, else, jaldi nikalna' },
      blocks: [
        { en: `- \`range(stop)\`, \`range(start, stop)\`, \`range(start, stop, step)\` (step can be negative: \`range(10, 0, -2)\`). It is lazy: \`range(10**9)\` costs nothing until used.
- \`enumerate(items, start=1)\` gives \`(index, item)\` pairs, so you never need \`range(len(items))\`.
- \`zip(a, b)\` walks lists side by side, stopping at the shortest; \`zip(a, b, strict=True)\` raises if lengths differ.
- \`reversed(seq)\` and \`sorted(seq)\` loop backwards or in order without changing the list.
- Loop over a dict with \`.items()\`.
- \`break\` leaves the loop; \`continue\` jumps to the next round.
- A loop's **\`else\`** runs only if the loop **didn't** \`break\`: perfect for "search, and report if not found".
- Inside a function, \`return\` exits every loop at once: often the cleanest way out of nested loops.
- Don't add or remove items from a list while looping over it; loop over a copy (\`for x in items[:]\`) or build a new list.`,
          hi: `- \`range(stop)\`, \`range(start, stop)\`, \`range(start, stop, step)\` (step negative ho sakta hai: \`range(10, 0, -2)\`). Ye lazy hai: \`range(10**9)\` use hone tak kuch kharch nahi karta.
- \`enumerate(items, start=1)\` \`(index, item)\` jode deta hai, isliye \`range(len(items))\` ki zaroorat nahi.
- \`zip(a, b)\` lists ko saath-saath chalata hai, sabse chhoti par rukta hai; \`zip(a, b, strict=True)\` lambai alag ho to error deta hai.
- \`reversed(seq)\` aur \`sorted(seq)\` list badle bina ulta ya order mein loop karte hain.
- Dict par \`.items()\` se loop karo.
- \`break\` loop se nikalta hai; \`continue\` agle round par koodta hai.
- Loop ka **\`else\`** tabhi chalta hai jab loop ne \`break\` **nahi** kiya: "dhundho, aur na mile to batao" ke liye perfect.
- Function ke andar \`return\` saare loops se ek saath nikal jaata hai: nested loops se nikalne ka aksar sabse saaf tareeka.
- Loop karte waqt list mein items mat jodo ya hatao; copy par loop karo (\`for x in items[:]\`) ya nayi list banao.` },
        { code: c`print(list(range(5)), list(range(2, 10, 3)), list(range(10, 0, -3)))
fruits = ["mango", "banana", "guava"]
prices = [60, 40, 30]
for i, f in enumerate(fruits, start=1):
    print(i, f)
for f, p in zip(fruits, prices):
    print(f"{f}: ₹{p}")
for f in reversed(fruits):
    print("reversed:", f)
for name, marks in sorted({"Zoya": 85, "Asha": 91}.items()):
    print(name, marks)

def find_first_fail(marks):
    for i, m in enumerate(marks):
        if m < 40:
            print(f"first fail at position {i}: {m}")
            break
    else:
        print("nobody failed")

find_first_fail([55, 72, 38, 90])
find_first_fail([55, 72, 90])

n = 0
while True:
    n += 1
    if n % 2:
        continue
    if n > 8:
        break
    print("even", n)

def find_pair(nums, target):
    for i in range(len(nums)):
        for j in range(i + 1, len(nums)):
            if nums[i] + nums[j] == target:
                return i, j          # leaves both loops
    return None
print(find_pair([3, 9, 4, 7], 11))

items = [1, 2, 3, 4, 5, 6]
evens_removed = [x for x in items if x % 2]    # build a new list instead of removing while looping
print(evens_removed)` },
        {
          exercise: {
            task: { en: 'Write `first_negative_index(nums)` that returns the index of the first negative number, or `-1` if there is none. Use a `for … else`.', hi: '`first_negative_index(nums)` likho jo pehle negative number ka index lautaye, ya na ho to `-1`. `for … else` use karo.' },
            starter: 'def first_negative_index(nums):\n    pass\n',
            test: 'assert first_negative_index([4, 2, -1, -5]) == 2\nassert first_negative_index([3, 4]) == -1\nassert first_negative_index([]) == -1\nassert first_negative_index([-9]) == 0',
            solution: 'def first_negative_index(nums):\n    for i, n in enumerate(nums):\n        if n < 0:\n            break\n    else:\n        return -1\n    return i',
          },
        },
      ],
    },
    {
      id: 'unpacking',
      title: { en: 'Packing and unpacking (destructuring)', hi: 'Packing aur unpacking (destructuring)' },
      blocks: [
        { en: `Python can split a sequence into names in one assignment:

- \`x, y = (3, 4)\`; swap without a temp: \`a, b = b, a\`.
- **Starred** name collects the rest: \`first, *middle, last = [1, 2, 3, 4, 5]\`.
- **Nested**: \`(name, (lat, lon)) = ("Delhi", (28.6, 77.2))\`.
- Ignore parts with \`_\`: \`_, month, _ = "2026-01-26".split("-")\`.
- In loops: \`for name, marks in pairs:\` and \`for i, (a, b) in enumerate(pairs):\`.
- Returning "several values" from a function is really returning a tuple that the caller unpacks.

**At a call**: \`f(*args_list)\` spreads a sequence into positional arguments, \`f(**options_dict)\` spreads a dict into keyword arguments.
**In literals**: \`[*a, *b]\`, \`{*set1, *set2}\`, \`{**defaults, **choices}\` (later keys win).`,
          hi: `Python ek hi assignment mein sequence ko naamon mein baant sakta hai:

- \`x, y = (3, 4)\`; temp ke bina swap: \`a, b = b, a\`.
- **Starred** naam baaki sab jama karta hai: \`first, *middle, last = [1, 2, 3, 4, 5]\`.
- **Nested**: \`(name, (lat, lon)) = ("Delhi", (28.6, 77.2))\`.
- Hisse \`_\` se chhodo: \`_, month, _ = "2026-01-26".split("-")\`.
- Loops mein: \`for name, marks in pairs:\` aur \`for i, (a, b) in enumerate(pairs):\`.
- Function se "kai values" lautana asal mein ek tuple lautana hai jise call karne wala kholta hai.

**Call par**: \`f(*args_list)\` sequence ko positional arguments mein failata hai, \`f(**options_dict)\` dict ko keyword arguments mein.
**Literals mein**: \`[*a, *b]\`, \`{*set1, *set2}\`, \`{**defaults, **choices}\` (baad ki keys jeetti hain).` },
        { code: c`x, y = 3, 4
x, y = y, x
print(x, y)

first, *middle, last = [10, 20, 30, 40, 50]
print(first, middle, last)
*init, tail = "abc"
print(init, tail)
head, *_ = range(5)
print(head)

city, (lat, lon) = ("Delhi", (28.61, 77.21))
print(city, lat, lon)
_, month, _ = "2026-01-26".split("-")
print("month:", month)

def min_max_avg(nums):
    return min(nums), max(nums), sum(nums) / len(nums)
low, high, avg = min_max_avg([4, 9, 2, 7])
print(low, high, avg)

for i, (name, marks) in enumerate([("Asha", 91), ("Ravi", 85)], start=1):
    print(i, name, marks)

def order(item, qty, *, express=False):
    return f"{qty} × {item}{' (express)' if express else ''}"
args, opts = ["pen", 3], {"express": True}
print(order(*args, **opts))
defaults, choices = {"theme": "light", "size": 16}, {"theme": "dark"}
print({**defaults, **choices}, [*range(3), *"ab"], {*[1, 2], *[2, 3]})` },
        {
          exercise: {
            task: { en: 'Write `ends_and_middle(seq)` that returns a tuple `(first, last, middle_list)` using starred unpacking. `ends_and_middle([1, 2, 3, 4])` → `(1, 4, [2, 3])`.', hi: 'Starred unpacking se `ends_and_middle(seq)` likho jo tuple `(first, last, middle_list)` lautaye. `ends_and_middle([1, 2, 3, 4])` → `(1, 4, [2, 3])`.' },
            starter: 'def ends_and_middle(seq):\n    return seq[0], seq[-1], seq\n',
            test: 'assert ends_and_middle([1, 2, 3, 4]) == (1, 4, [2, 3])\nassert ends_and_middle("abc") == ("a", "c", ["b"])\nassert ends_and_middle((7, 8)) == (7, 8, [])',
            solution: 'def ends_and_middle(seq):\n    first, *middle, last = seq\n    return first, last, middle',
          },
        },
      ],
    },
    {
      id: 'lists-arrays',
      title: { en: 'Lists in depth, copying, 2D lists and the array module', hi: 'Lists gehraai se, copying, 2D lists aur array module' },
      blocks: [
        { en: `| Method | Does |
|---|---|
| \`append(x)\` / \`extend(iterable)\` / \`insert(i, x)\` | add one / many / at a position |
| \`pop()\` / \`pop(i)\` / \`remove(x)\` / \`del a[i]\` / \`clear()\` | remove last / at i / first equal to x / by index or slice / all |
| \`index(x)\`, \`count(x)\` | position, how many |
| \`sort(key=…, reverse=True)\` vs \`sorted(a)\` | sort **in place** (returns None) vs a **new** sorted list |
| \`reverse()\` vs \`a[::-1]\` | in place vs new |

A list works as a **stack** (\`append\` + \`pop\`). For a **queue** (adding at one end, removing at the other) use \`collections.deque\`; \`pop(0)\` on a big list is slow.

**Copying** (very common bug):
- \`b = a\` copies nothing: both names point to the same list.
- \`a.copy()\`, \`a[:]\`, \`list(a)\` make a **shallow** copy: a new outer list, but inner lists are still shared.
- \`copy.deepcopy(a)\` copies everything, all the way down.

**2D lists (matrices)**: make rows with a comprehension, \`[[0] * cols for _ in range(rows)]\`. Never \`[[0] * cols] * rows\`: that repeats the **same** row object. \`zip(*matrix)\` transposes.

The **\`array\`** module stores numbers of one type compactly (\`array("i", [1, 2, 3])\`). For real numeric work (multidimensional arrays, maths on whole arrays) use **NumPy**, covered in the data science section.`,
          hi: `| Method | Kaam |
|---|---|
| \`append(x)\` / \`extend(iterable)\` / \`insert(i, x)\` | ek / kai / kisi jagah jodo |
| \`pop()\` / \`pop(i)\` / \`remove(x)\` / \`del a[i]\` / \`clear()\` | aakhri / i par / x ke barabar pehla / index ya slice se / sab hatao |
| \`index(x)\`, \`count(x)\` | jagah, kitne |
| \`sort(key=…, reverse=True)\` vs \`sorted(a)\` | **jagah par** sort (None lautata hai) vs **nayi** sorted list |
| \`reverse()\` vs \`a[::-1]\` | jagah par vs naya |

List **stack** ki tarah chalti hai (\`append\` + \`pop\`). **Queue** (ek taraf jodna, doosri se nikalna) ke liye \`collections.deque\` use karo; badi list par \`pop(0)\` dheema hai.

**Copy karna** (bahut aam bug):
- \`b = a\` kuch copy nahi karta: dono naam ek hi list ki taraf.
- \`a.copy()\`, \`a[:]\`, \`list(a)\` **shallow** copy banate hain: nayi bahar ki list, lekin andar ki lists ab bhi share.
- \`copy.deepcopy(a)\` sab kuch, bilkul neeche tak copy karta hai.

**2D lists (matrices)**: rows comprehension se banao, \`[[0] * cols for _ in range(rows)]\`. Kabhi \`[[0] * cols] * rows\` nahi: ye **ek hi** row object dohrata hai. \`zip(*matrix)\` transpose karta hai.

**\`array\`** module ek type ke numbers ko chhoti jagah mein rakhta hai (\`array("i", [1, 2, 3])\`). Asli numeric kaam (multidimensional arrays, poore arrays par ganit) ke liye **NumPy**, data science section mein.` },
        { code: c`import copy
from array import array
from collections import deque

a = [5, 3, 8]
a.append(1); a.extend([9, 2]); a.insert(0, 7)
print(a, a.pop(), a.pop(0), a)
a.remove(8); del a[0]
print(a, a.index(1), a.count(1), sorted(a, reverse=True), a)
a.sort(); print("sorted in place:", a, "| returns:", a.sort())

stack = []; stack.append("page1"); stack.append("page2"); print("back to", stack.pop())
queue = deque(["Asha", "Ravi"]); queue.append("Zoya"); print("next:", queue.popleft(), list(queue))

marks = [[90, 80], [70, 60]]
alias = marks
shallow = marks.copy()
deep = copy.deepcopy(marks)
marks[0][0] = 0
print(alias[0][0], shallow[0][0], deep[0][0])        # 0 0 90

bad = [[0] * 3] * 2
bad[0][0] = 1
good = [[0] * 3 for _ in range(2)]
good[0][0] = 1
print("bad:", bad, "| good:", good)

grid = [[1, 2, 3], [4, 5, 6]]
print("transposed:", [list(row) for row in zip(*grid)])
print("row sums:", [sum(r) for r in grid], "| column sums:", [sum(col) for col in zip(*grid)])
for row in grid:
    print(" ".join(f"{v:3}" for v in row))

nums = array("i", [10, 20, 30])
nums.append(40)
print(nums, nums.itemsize, "bytes each", sum(nums))` },
        {
          exercise: {
            task: { en: 'Write `transpose(matrix)` that returns a new list of lists with rows and columns swapped. `transpose([[1, 2, 3], [4, 5, 6]])` → `[[1, 4], [2, 5], [3, 6]]`.', hi: '`transpose(matrix)` likho jo rows aur columns badli hui lists ki nayi list lautaye. `transpose([[1, 2, 3], [4, 5, 6]])` → `[[1, 4], [2, 5], [3, 6]]`.' },
            starter: 'def transpose(matrix):\n    return matrix\n',
            test: 'assert transpose([[1, 2, 3], [4, 5, 6]]) == [[1, 4], [2, 5], [3, 6]]\nassert transpose([[1]]) == [[1]]\nm = [[1, 2], [3, 4]]\nt = transpose(m)\nassert t == [[1, 3], [2, 4]] and m == [[1, 2], [3, 4]] and all(isinstance(r, list) for r in t)',
            solution: 'def transpose(matrix):\n    return [list(row) for row in zip(*matrix)]',
          },
        },
      ],
    },
    {
      id: 'dicts-sets-deep',
      title: { en: 'Dictionaries and sets in depth', hi: 'Dictionaries aur sets gehraai se' },
      blocks: [
        { en: `**Dictionaries** keep insertion order (since Python 3.7) and look keys up in constant time.

| Method | Does |
|---|---|
| \`d[k]\` / \`d.get(k, default)\` | read (KeyError if missing) / read with a fallback |
| \`d.setdefault(k, [])\` | get, or insert and return a default |
| \`d.update(other)\`, \`d | other\`, \`d |= other\` | merge (right side wins) |
| \`d.pop(k, default)\`, \`d.popitem()\`, \`del d[k]\` | remove |
| \`d.keys()\`, \`d.values()\`, \`d.items()\` | live **views** that update with the dict |
| \`dict.fromkeys(keys, 0)\`, \`dict(zip(keys, values))\` | build from lists |
| \`{k: v for …}\` | dict comprehension |

Sort a dict by value: \`sorted(d.items(), key=lambda kv: kv[1], reverse=True)\`. Nested dicts model records: \`students["S1"]["marks"]["maths"]\`.

**Sets** hold unique, hashable values with fast membership tests:
- \`add\`, \`update\`, \`remove\` (error if missing), \`discard\` (no error), \`pop\`.
- Maths: \`a | b\` union, \`a & b\` intersection, \`a - b\` difference, \`a ^ b\` symmetric difference; \`a <= b\` subset, \`a.isdisjoint(b)\`.
- \`frozenset\` is the immutable (and hashable) version, usable as a dict key or inside another set.`,
          hi: `**Dictionaries** daalne ka order rakhti hain (Python 3.7 se) aur keys ko constant time mein dhundhti hain.

| Method | Kaam |
|---|---|
| \`d[k]\` / \`d.get(k, default)\` | padho (na ho to KeyError) / fallback ke saath padho |
| \`d.setdefault(k, [])\` | lo, ya default daal kar lautao |
| \`d.update(other)\`, \`d | other\`, \`d |= other\` | jodo (right wala jeetta hai) |
| \`d.pop(k, default)\`, \`d.popitem()\`, \`del d[k]\` | hatao |
| \`d.keys()\`, \`d.values()\`, \`d.items()\` | live **views** jo dict ke saath badalte hain |
| \`dict.fromkeys(keys, 0)\`, \`dict(zip(keys, values))\` | lists se banao |
| \`{k: v for …}\` | dict comprehension |

Dict ko value se sort: \`sorted(d.items(), key=lambda kv: kv[1], reverse=True)\`. Nested dicts records dikhate hain: \`students["S1"]["marks"]["maths"]\`.

**Sets** unique, hashable values rakhte hain, tez membership test ke saath:
- \`add\`, \`update\`, \`remove\` (na ho to error), \`discard\` (error nahi), \`pop\`.
- Ganit: \`a | b\` union, \`a & b\` intersection, \`a - b\` difference, \`a ^ b\` symmetric difference; \`a <= b\` subset, \`a.isdisjoint(b)\`.
- \`frozenset\` immutable (aur hashable) roop hai, dict key ya doosre set ke andar use ho sakta hai.` },
        { code: c`stock = {"pen": 120, "book": 40}
print(stock.get("bag", 0), stock.setdefault("bag", 5), stock)
stock.update(pen=100, eraser=60)
print(stock | {"book": 0}, "| original:", stock)
keys = stock.keys()
stock["ruler"] = 15
print(list(keys))                                  # the view sees the new key
print(stock.pop("ruler"), stock.pop("missing", "n/a"), stock.popitem())

students = ["Asha", "Ravi", "Zoya"]
print(dict.fromkeys(students, 0), dict(zip(students, [91, 85, 78])))
marks = {"Asha": 91, "Ravi": 85, "Zoya": 78, "Om": 85}
print(sorted(marks.items(), key=lambda kv: kv[1], reverse=True))
print({name: m for name, m in marks.items() if m >= 85})
inverted = {}
for name, m in marks.items():
    inverted.setdefault(m, []).append(name)
print(inverted)

report = {"S1": {"name": "Asha", "marks": {"maths": 95, "hindi": 88}}}
print(report["S1"]["marks"]["maths"], report.get("S2", {}).get("name", "unknown"))

a, b = {"python", "sql", "css"}, {"css", "js", "python"}
print(a | b, a & b, a - b, a ^ b, {"sql"} <= a, a.isdisjoint({"go"}))
a.add("go"); a.discard("nothing"); a.remove("go")
print({x * x for x in range(5)}, frozenset({1, 2}) in {frozenset({1, 2}), frozenset()})` },
        {
          exercise: {
            task: { en: 'Write `group_by_grade(grades)` that turns `{"Asha": "A", "Ravi": "B", "Om": "A"}` into `{"A": ["Asha", "Om"], "B": ["Ravi"]}` with each list sorted alphabetically.', hi: '`group_by_grade(grades)` likho jo `{"Asha": "A", "Ravi": "B", "Om": "A"}` ko `{"A": ["Asha", "Om"], "B": ["Ravi"]}` bana de, har list alphabetical order mein.' },
            starter: 'def group_by_grade(grades):\n    return {}\n',
            test: 'assert group_by_grade({"Asha": "A", "Ravi": "B", "Om": "A"}) == {"A": ["Asha", "Om"], "B": ["Ravi"]}\nassert group_by_grade({"Zed": "C", "Amy": "C"}) == {"C": ["Amy", "Zed"]}\nassert group_by_grade({}) == {}',
            solution: 'def group_by_grade(grades):\n    groups = {}\n    for name, grade in grades.items():\n        groups.setdefault(grade, []).append(name)\n    return {g: sorted(names) for g, names in groups.items()}',
          },
        },
      ],
    },
    {
      id: 'searching-sorting-counting',
      title: { en: 'Searching, sorting, min/max and counting', hi: 'Dhundhna, sorting, min/max aur ginti' },
      blocks: [
        { en: `**Searching**
- \`x in items\`: simple membership (fast for sets and dicts, a scan for lists).
- \`items.index(x)\` (error if missing), \`text.find(sub)\` (−1 if missing).
- \`next((x for x in items if cond(x)), None)\`: the first item matching a condition.
- On a **sorted** list, \`bisect.bisect_left(a, x)\` finds the position by binary search; \`bisect.insort(a, x)\` inserts while keeping it sorted.

**Sorting**: \`sorted(items, key=…, reverse=…)\` returns a new list; \`list.sort\` sorts in place. \`key\` is a function giving the sort value: \`key=len\`, \`key=str.lower\`, \`key=lambda s: s["marks"]\`. Sort by several things with a tuple: \`key=lambda s: (-s["marks"], s["name"])\` (marks high-to-low, then name A–Z). Python's sort is **stable**: equal items keep their order.

**min / max** take \`key\` too, and \`default\` for empty inputs. \`heapq.nlargest(3, items, key=…)\` is efficient for "top 3" in big data.

**Counting**: \`list.count\`, \`str.count\`, \`sum(1 for x in items if cond)\`, and \`collections.Counter\` with \`.most_common(n)\`.`,
          hi: `**Dhundhna**
- \`x in items\`: saadi membership (sets aur dicts ke liye tez, lists ke liye scan).
- \`items.index(x)\` (na mile to error), \`text.find(sub)\` (na mile to −1).
- \`next((x for x in items if cond(x)), None)\`: shart poori karne wala pehla item.
- **Sorted** list par \`bisect.bisect_left(a, x)\` binary search se jagah dhundhta hai; \`bisect.insort(a, x)\` sorted rakhte hue daalta hai.

**Sorting**: \`sorted(items, key=…, reverse=…)\` nayi list lautata hai; \`list.sort\` jagah par sort karta hai. \`key\` ek function hai jo sort value deta hai: \`key=len\`, \`key=str.lower\`, \`key=lambda s: s["marks"]\`. Kai cheezon se sort tuple se: \`key=lambda s: (-s["marks"], s["name"])\` (marks bade se chhote, phir naam A–Z). Python ka sort **stable** hai: barabar items apna order rakhte hain.

**min / max** bhi \`key\` lete hain, aur khaali input ke liye \`default\`. Bade data mein "top 3" ke liye \`heapq.nlargest(3, items, key=…)\` tez hai.

**Ginti**: \`list.count\`, \`str.count\`, \`sum(1 for x in items if cond)\`, aur \`.most_common(n)\` ke saath \`collections.Counter\`.` },
        { code: c`import bisect, heapq
from collections import Counter

students = [
    {"name": "Asha", "marks": 91, "city": "Delhi"},
    {"name": "ravi", "marks": 85, "city": "Pune"},
    {"name": "Zoya", "marks": 91, "city": "Kochi"},
    {"name": "Om", "marks": 64, "city": "Delhi"},
]
print("Pune" in {s["city"] for s in students})
print(next((s["name"] for s in students if s["marks"] < 70), None))

print([s["name"] for s in sorted(students, key=lambda s: s["name"])])           # case matters
print([s["name"] for s in sorted(students, key=lambda s: s["name"].lower())])
print([(s["name"], s["marks"]) for s in sorted(students, key=lambda s: (-s["marks"], s["name"]))])
print(max(students, key=lambda s: s["marks"])["name"], min([], default="empty"))
print([s["name"] for s in heapq.nlargest(2, students, key=lambda s: s["marks"])])
print(sorted(["banana", "kiwi", "apple", "fig"], key=len), sorted("hello", reverse=True))

scores = [35, 50, 62, 75, 88]
for m in [70, 88, 100]:
    print(m, "→ would be at position", bisect.bisect_left(scores, m))
bisect.insort(scores, 70)
print(scores)

words = "the cat and the hat and the bat".split()
print(words.count("the"), Counter(words).most_common(2), sum(1 for w in words if len(w) == 3))
print(Counter("mississippi"))` },
        {
          exercise: {
            task: { en: 'Write `top_words(text, k)` returning the `k` most common lowercase words, most common first; ties are broken alphabetically.', hi: '`top_words(text, k)` likho jo `k` sabse aam lowercase words lautaye, sabse aam pehle; barabari ho to alphabetical.' },
            starter: 'def top_words(text, k):\n    return text.split()[:k]\n',
            test: 'assert top_words("b a c b a d b", 2) == ["b", "a"]\nassert top_words("Dog cat dog CAT bird", 3) == ["cat", "dog", "bird"]\nassert top_words("x", 5) == ["x"]',
            solution: 'from collections import Counter\n\ndef top_words(text, k):\n    counts = Counter(text.lower().split())\n    ranked = sorted(counts.items(), key=lambda kv: (-kv[1], kv[0]))\n    return [word for word, _ in ranked[:k]]',
          },
        },
      ],
    },
    {
      id: 'iterators-itertools',
      title: { en: 'Iterables, iterators and itertools', hi: 'Iterables, iterators aur itertools' },
      blocks: [
        { en: `An **iterable** is anything you can loop over (lists, strings, dicts, files, ranges, generators). \`iter(x)\` gets an **iterator** from it; \`next(it)\` gives the next item and raises \`StopIteration\` at the end. A \`for\` loop does exactly that for you. Iterators are **one-shot**: once used up, they stay empty.

Your own class becomes iterable by defining \`__iter__\` (return an iterator, often \`self\`) and \`__next__\`. Generators (\`yield\`) are usually an easier way.

**itertools**, the iterator toolbox (all lazy):

| Tool | Gives |
|---|---|
| \`count(10, 5)\`, \`cycle("AB")\`, \`repeat(x, 3)\` | endless counting, looping, repeating |
| \`islice(it, 5)\`, \`takewhile\`, \`dropwhile\` | slices and conditional cut-offs of any iterator |
| \`chain(a, b)\`, \`chain.from_iterable(lists)\` | join iterables |
| \`accumulate(nums)\` | running totals (or running max with \`func=max\`) |
| \`product\`, \`permutations\`, \`combinations\`, \`combinations_with_replacement\` | combinatorics |
| \`groupby(sorted_items, key)\` | groups of **consecutive** equal keys (sort first!) |
| \`zip_longest\`, \`pairwise\`, \`batched\` | zip to the longest, neighbouring pairs, fixed-size chunks |`,
          hi: `**Iterable** wo hai jispar loop ho sake (lists, strings, dicts, files, ranges, generators). \`iter(x)\` usse **iterator** leta hai; \`next(it)\` agla item deta hai aur ant mein \`StopIteration\` uthata hai. \`for\` loop aapke liye bilkul yahi karta hai. Iterators **ek baar ke** hote hain: khatam hone par khaali rehte hain.

Apni class \`__iter__\` (iterator lautao, aksar \`self\`) aur \`__next__\` define karke iterable banti hai. Generators (\`yield\`) aam taur par aasaan raasta hain.

**itertools**, iterator ka auzaar-ghar (sab lazy):

| Tool | Kya deta hai |
|---|---|
| \`count(10, 5)\`, \`cycle("AB")\`, \`repeat(x, 3)\` | anant ginti, ghoomna, dohrana |
| \`islice(it, 5)\`, \`takewhile\`, \`dropwhile\` | kisi bhi iterator ke slices aur shart par rokna |
| \`chain(a, b)\`, \`chain.from_iterable(lists)\` | iterables jodna |
| \`accumulate(nums)\` | running totals (\`func=max\` se running max) |
| \`product\`, \`permutations\`, \`combinations\`, \`combinations_with_replacement\` | combinatorics |
| \`groupby(sorted_items, key)\` | **lagataar** barabar keys ke groups (pehle sort karo!) |
| \`zip_longest\`, \`pairwise\`, \`batched\` | sabse lambe tak zip, paas ke jode, fixed size ke tukde |` },
        { code: c`it = iter([10, 20])
print(next(it), next(it), next(it, "done"))

class Countdown:
    def __init__(self, start):
        self.n = start
    def __iter__(self):
        return self
    def __next__(self):
        if self.n <= 0:
            raise StopIteration
        self.n -= 1
        return self.n + 1

cd = Countdown(3)
print(list(cd), list(cd))          # one-shot: the second list is empty` },
        { code: c`from itertools import (count, cycle, islice, takewhile, dropwhile, chain, accumulate, product,
                       permutations, combinations, groupby, zip_longest, pairwise, batched)
import operator

print(list(islice(count(10, 5), 4)), list(islice(cycle("AB"), 5)))
print(list(takewhile(lambda x: x < 5, [1, 3, 6, 2])), list(dropwhile(lambda x: x < 5, [1, 3, 6, 2])))
print(list(chain([1, 2], "ab")), list(chain.from_iterable([[1], [2, 3]])))
print(list(accumulate([3, 1, 4, 1, 5])), list(accumulate([3, 1, 4, 1, 5], max)), list(accumulate([1, 2, 3, 4], operator.mul)))
print(list(product("AB", [1, 2])), len(list(product(range(10), repeat=3))))
print(list(permutations("abc", 2)), list(combinations([1, 2, 3, 4], 2)))

words = ["apple", "avocado", "banana", "blueberry", "cherry", "apricot"]
for letter, group in groupby(sorted(words), key=lambda w: w[0]):
    print(letter, list(group))

print(list(zip_longest("abc", [1], fillvalue="-")), list(pairwise([1, 4, 9, 16])))
print(list(batched(range(7), 3)))` },
        {
          exercise: {
            task: { en: 'Write `group_by_first_letter(words)` using `itertools.groupby` that returns a dict from first letter to the list of words, words sorted alphabetically.', hi: '`itertools.groupby` se `group_by_first_letter(words)` likho jo pehle letter se words ki list tak ki dict lautaye, words alphabetical order mein.' },
            starter: 'from itertools import groupby\n\ndef group_by_first_letter(words):\n    return {}\n',
            test: 'assert group_by_first_letter(["banana", "apple", "blueberry", "avocado", "cherry"]) == {"a": ["apple", "avocado"], "b": ["banana", "blueberry"], "c": ["cherry"]}\nassert group_by_first_letter([]) == {}',
            solution: 'from itertools import groupby\n\ndef group_by_first_letter(words):\n    return {k: list(g) for k, g in groupby(sorted(words), key=lambda w: w[0])}',
          },
        },
      ],
    },
    {
      id: 'functools-operator',
      title: { en: 'functools and operator: partial, reduce, caching, dispatch', hi: 'functools aur operator: partial, reduce, caching, dispatch' },
      blocks: [
        { en: `**functools** helps you build and adapt functions:

| Tool | Does |
|---|---|
| \`partial(f, x=1)\` | a new function with some arguments pre-filled |
| \`reduce(f, items, start)\` | folds a list into one value: \`reduce(operator.mul, [1, 2, 3, 4])\` → 24 |
| \`@lru_cache(maxsize=…)\` / \`@cache\` | remembers results of a pure function (memoisation) |
| \`@wraps(func)\` | keeps the name and docstring when writing decorators |
| \`@total_ordering\` | define \`__eq__\` and one of \`__lt__\` etc., get the other comparisons free |
| \`@cached_property\` | a property computed once, then stored |
| \`@singledispatch\` | one function name, different implementations per argument type |

**operator** gives functions for operators and lookups, faster and clearer than small lambdas: \`operator.add\`, \`mul\`, \`itemgetter("marks")\` (like \`lambda d: d["marks"]\`), \`attrgetter("name")\`, \`methodcaller("upper")\`.

**map and filter** (recap): \`map(f, items)\` applies a function to each item, \`filter(pred, items)\` keeps those where it's true. Both are lazy; comprehensions are often more readable.`,
          hi: `**functools** functions banane aur dhaalne mein madad karta hai:

| Tool | Kaam |
|---|---|
| \`partial(f, x=1)\` | kuch arguments pehle se bhare naya function |
| \`reduce(f, items, start)\` | list ko ek value mein modta hai: \`reduce(operator.mul, [1, 2, 3, 4])\` → 24 |
| \`@lru_cache(maxsize=…)\` / \`@cache\` | pure function ke results yaad rakhta hai (memoisation) |
| \`@wraps(func)\` | decorators likhte waqt naam aur docstring rakhta hai |
| \`@total_ordering\` | \`__eq__\` aur \`__lt__\` waghera mein se ek likho, baaki comparisons muft |
| \`@cached_property\` | ek baar calculate hone wali property, phir store |
| \`@singledispatch\` | ek function naam, argument ke type ke hisaab se alag implementation |

**operator** operators aur lookups ke functions deta hai, chhote lambdas se tez aur saaf: \`operator.add\`, \`mul\`, \`itemgetter("marks")\` (\`lambda d: d["marks"]\` jaisa), \`attrgetter("name")\`, \`methodcaller("upper")\`.

**map aur filter** (dohraav): \`map(f, items)\` har item par function lagata hai, \`filter(pred, items)\` jahan true ho unhe rakhta hai. Dono lazy; comprehensions aksar zyada padhne layak hain.` },
        { code: c`from functools import partial, reduce, lru_cache, wraps, total_ordering, cached_property, singledispatch
import operator, time

def power(base, exp):
    return base ** exp
square, cube = partial(power, exp=2), partial(power, exp=3)
print(square(7), cube(3))
int_from_binary = partial(int, base=2)
print(int_from_binary("1011"))

print(reduce(operator.mul, [1, 2, 3, 4, 5]), reduce(lambda acc, w: acc + len(w), ["hi", "hello"], 0))

@lru_cache(maxsize=None)
def fib(n):
    return n if n < 2 else fib(n - 1) + fib(n - 2)
t = time.perf_counter(); print(fib(200)); print(f"{(time.perf_counter() - t) * 1000:.2f} ms", fib.cache_info())

def shout(func):
    @wraps(func)
    def wrapper(*a, **k):
        return func(*a, **k).upper()
    return wrapper
@shout
def greet(name):
    """Say hello."""
    return f"hello {name}"
print(greet("asha"), greet.__name__, greet.__doc__)

@total_ordering
class Version:
    def __init__(self, s): self.parts = tuple(map(int, s.split(".")))
    def __eq__(self, o): return self.parts == o.parts
    def __lt__(self, o): return self.parts < o.parts
    def __repr__(self): return ".".join(map(str, self.parts))
print(sorted([Version("1.10.0"), Version("1.2.0"), Version("1.9.3")]), Version("2.0") >= Version("1.9"))

class Report:
    def __init__(self, data): self.data = data
    @cached_property
    def total(self):
        print("  (computing once)")
        return sum(self.data)
r = Report([1, 2, 3]); print(r.total, r.total)

@singledispatch
def describe(x): return f"something: {x!r}"
@describe.register
def _(x: int): return f"an int, doubled = {x * 2}"
@describe.register
def _(x: list): return f"a list of {len(x)}"
print(describe(21), "|", describe([1, 2]), "|", describe("hi"))

people = [{"name": "Zoya", "marks": 78}, {"name": "Asha", "marks": 91}]
print(sorted(people, key=operator.itemgetter("marks")), list(map(operator.methodcaller("upper"), ["a", "b"])))
print(list(map(lambda x: x * 2, [1, 2, 3])), list(filter(None, [0, 1, "", "a", None])))` },
        {
          exercise: {
            task: { en: 'Count the paths from the top-left to the bottom-right of an `r × c` grid moving only right or down. Make `count_paths(r, c)` fast with `@lru_cache` so `count_paths(16, 16)` returns instantly.', hi: '`r × c` grid ke top-left se bottom-right tak sirf right ya down chal kar raaste gino. `@lru_cache` se `count_paths(r, c)` ko tez banao taaki `count_paths(16, 16)` turant lautaye.' },
            starter: 'def count_paths(r, c):\n    if r == 1 or c == 1:\n        return 1\n    return count_paths(r - 1, c) + count_paths(r, c - 1)\n',
            test: 'assert hasattr(count_paths, "cache_info"), "use functools.lru_cache"\nimport time\nt = time.perf_counter()\nassert count_paths(16, 16) == 155117520\nassert count_paths(3, 3) == 6\nassert time.perf_counter() - t < 0.5, "too slow"',
            solution: 'from functools import lru_cache\n\n@lru_cache(maxsize=None)\ndef count_paths(r, c):\n    if r == 1 or c == 1:\n        return 1\n    return count_paths(r - 1, c) + count_paths(r, c - 1)',
          },
        },
      ],
    },
  ],
};
