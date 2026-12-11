// Python › Functions › 4. Functions as values: lambda, map, filter, sorted, reduce. Original lesson written for CodeSeekho.
const c = String.raw;

export default {
  id: 'lambda-map-filter',
  title: { en: 'Functions as values: lambda, map, filter, sorted, reduce', hi: 'Functions values ki tarah: lambda, map, filter, sorted, reduce' },
  blocks: [
    { en: `In Python, a function is a **value**, just like a number or a list. You can store it in a variable, put it in a list or dict, pass it to another function, and return it from a function. Functions that take other functions are called **higher-order functions**; you've already used one: \`sorted(words, key=len)\` passes the function \`len\`.

- **lambda** makes a small, unnamed, one-expression function: \`lambda x: x * 2\` is the same as \`def f(x): return x * 2\`.
- **map(f, seq)** applies f to every item.
- **filter(f, seq)** keeps the items where f returns True.
- **sorted / min / max with key=f** compare items by f(item).
- **functools.reduce(f, seq)** combines items pairwise into one value.

\`map\` and \`filter\` return lazy **iterators**; wrap them in \`list()\` to see the items. In modern Python, list comprehensions are often clearer than map/filter, but you'll read map/filter/lambda in a lot of code, especially in pandas (\`df["col"].apply(lambda x: ...)\`) and sorting.`,
      hi: `Python mein function ek **value** hai, bilkul number ya list ki tarah. Use variable mein rakh sakte ho, list ya dict mein daal sakte ho, doosre function ko de sakte ho, aur function se return kar sakte ho. Jo functions doosre functions lete hain unhe **higher-order functions** kehte hain; aap ek use kar chuke ho: \`sorted(words, key=len)\` function \`len\` deta hai.

- **lambda** chhota, bina naam ka, ek-expression wala function banata hai: \`lambda x: x * 2\` aur \`def f(x): return x * 2\` same hain.
- **map(f, seq)** har item par f lagata hai.
- **filter(f, seq)** wo items rakhta hai jahan f True lautaaye.
- **key=f ke saath sorted / min / max** items ko f(item) se compare karte hain.
- **functools.reduce(f, seq)** items ko jodi-jodi milakar ek value banata hai.

\`map\` aur \`filter\` lazy **iterators** lautate hain; items dekhne ke liye \`list()\` mein lapeto. Modern Python mein list comprehensions aksar map/filter se saaf hoti hain, par map/filter/lambda bahut code mein padhoge, khaas kar pandas (\`df["col"].apply(lambda x: ...)\`) aur sorting mein.` },

    { h: { en: 'Functions are values', hi: 'Functions values hain' } },
    { title: { en: 'Storing and passing functions', hi: 'Functions rakhna aur dena' },
      code: c`def shout(text):
    return text.upper() + "!"

def whisper(text):
    return text.lower() + "..."

speak = shout
print(speak("hello"))

for style in [shout, whisper]:
    print(style("Python"))

ops = {"+": lambda a, b: a + b, "-": lambda a, b: a - b, "*": lambda a, b: a * b}
print(ops["*"](6, 7), ops["-"](10, 4))

def apply_twice(f, x):
    return f(f(x))
print(apply_twice(lambda n: n + 3, 10))` },
    { how: { en: `- **Line 7** no brackets: \`speak\` now names the same function as \`shout\` → HELLO!
- **Lines 10–11** a list of functions, each called in turn → PYTHON! then python...
- **Lines 13–14** a dict from operator symbol to function: a tiny calculator → 42 6.
- **Lines 16–18** a function that takes a function: (10 + 3) + 3 = 16.`,
      hi: `- **Line 7** brackets nahi: \`speak\` ab \`shout\` wale function ka hi naam hai → HELLO!
- **Line 10–11** functions ki list, har ek baari-baari call → PYTHON! phir python...
- **Line 13–14** operator symbol se function wali dict: chhota calculator → 42 6.
- **Line 16–18** function jo function leta hai: (10 + 3) + 3 = 16.` } },

    { h: { en: 'lambda', hi: 'lambda' } },
    { en: `\`lambda parameters: expression\` — no \`def\`, no name, no \`return\` (the expression's value is returned automatically), and only **one expression** (no statements, no loops). Use it for short throwaway functions passed to \`sorted\`, \`map\`, \`filter\`, \`max\`. If it gets long or you need it in several places, write a normal \`def\` with a name.`,
      hi: `\`lambda parameters: expression\` — \`def\` nahi, naam nahi, \`return\` nahi (expression ki value apne aap return hoti hai), aur sirf **ek expression** (statements nahi, loops nahi). \`sorted\`, \`map\`, \`filter\`, \`max\` ko diye jaane wale chhote functions ke liye. Lamba ho jaaye ya kai jagah chahiye to naam wala normal \`def\` likho.` },
    { title: { en: 'Sorting records with lambda keys', hi: 'Lambda keys se records sort karna' },
      code: c`students = [("Asha", 91, 20), ("Ravi", 78, 22), ("Meera", 91, 19), ("Om", 60, 21)]

print(sorted(students, key=lambda s: s[1], reverse=True))
print(sorted(students, key=lambda s: (-s[1], s[0])))
print(min(students, key=lambda s: s[2])[0])

words = ["banana", "Apple", "cherry", "date"]
print(sorted(words, key=lambda w: w.lower()))
print(sorted(words, key=lambda w: (len(w), w)))
print(max(words, key=lambda w: w.count("a")))` },
    { how: { en: `- **Line 3** by marks, highest first.
- **Line 4** a **tuple key** sorts by several things: marks descending (negate the number), then name ascending → Asha, Meera (both 91), Ravi, Om.
- **Line 5** youngest student → Meera.
- **Line 8** case-insensitive alphabetical order.
- **Line 9** by length, then alphabetically for equal lengths → ['date', 'Apple', 'banana', 'cherry'].
- **Line 10** the word with the most "a"s → banana.`,
      hi: `- **Line 3** marks se, sabse zyada pehle.
- **Line 4** **tuple key** kai cheezon se sort karti hai: marks ghat-te (number negate karo), phir naam badhte → Asha, Meera (dono 91), Ravi, Om.
- **Line 5** sabse chhota student → Meera.
- **Line 8** case-insensitive alphabetical kram.
- **Line 9** lambai se, phir barabar lambai mein alphabetically → ['date', 'Apple', 'banana', 'cherry'].
- **Line 10** sabse zyada "a" wala shabd → banana.` } },

    { h: { en: 'map and filter', hi: 'map aur filter' } },
    { title: { en: 'Transform and select', hi: 'Badlo aur chuno' },
      code: c`prices = ["120", "45.5", "300"]
print(list(map(float, prices)))
print(list(map(lambda p: round(float(p) * 1.18, 2), prices)))

nums = [5, 12, 7, 20, 3, 18]
print(list(filter(lambda n: n % 2 == 0, nums)))
print(list(filter(lambda n: n > 10, nums)))

names = ["  asha", "", "Ravi  ", "   "]
print(list(filter(None, map(str.strip, names))))

print(list(map(lambda a, b: a * b, [1, 2, 3], [10, 20, 30])))
print([n for n in nums if n % 2 == 0] == list(filter(lambda n: n % 2 == 0, nums)))` },
    { how: { en: `- **Line 2** \`map(float, ...)\` converts every string → [120.0, 45.5, 300.0].
- **Line 3** map with a lambda: add 18% GST to each.
- **Lines 6–7** filter keeps the items where the lambda is True: evens [12, 20, 18], and items > 10.
- **Line 10** strip every name, then \`filter(None, ...)\` drops "falsy" items (the empty strings) → ['asha', 'Ravi'].
- **Line 12** map can walk several sequences together → [10, 40, 90].
- **Line 13** a list comprehension does the same as filter → True.`,
      hi: `- **Line 2** \`map(float, ...)\` har string badalta hai → [120.0, 45.5, 300.0].
- **Line 3** lambda ke saath map: har ek par 18% GST.
- **Line 6–7** filter wo items rakhta hai jahan lambda True ho: evens [12, 20, 18], aur 10 se bade.
- **Line 10** har naam strip karo, phir \`filter(None, ...)\` "falsy" items (khaali strings) hata deta hai → ['asha', 'Ravi'].
- **Line 12** map kai sequences saath chala sakta hai → [10, 40, 90].
- **Line 13** list comprehension filter jaisa hi karti hai → True.` } },

    { h: { en: 'reduce', hi: 'reduce' } },
    { title: { en: 'Combining a list into one value', hi: 'List ko ek value mein milaana' },
      code: c`from functools import reduce

nums = [3, 5, 2, 8]
print(reduce(lambda acc, x: acc + x, nums))
print(reduce(lambda acc, x: acc * x, nums, 1))
print(reduce(lambda a, b: a if a > b else b, nums))

digits = [2, 0, 2, 5]
print(reduce(lambda acc, d: acc * 10 + d, digits))

import math
print(reduce(math.gcd, [24, 36, 60]))` },
    { how: { en: `\`reduce(f, seq, start)\` keeps an **accumulator**: acc = f(acc, next item), until the items run out.
- **Line 4** ((3 + 5) + 2) + 8 = 18 (same as \`sum\`). **Line 5** product with start 1 → 240.
- **Line 6** the larger of each pair → 8 (same as \`max\`).
- **Line 9** build a number from digits: 2 → 20 → 202 → 2025.
- **Line 12** GCD of many numbers → 12.
For sums, max, min and joining, prefer the built-ins; reduce is for custom combinations.`,
      hi: `\`reduce(f, seq, start)\` ek **accumulator** rakhta hai: acc = f(acc, agla item), items khatam hone tak.
- **Line 4** ((3 + 5) + 2) + 8 = 18 (\`sum\` jaisa). **Line 5** start 1 ke saath guna → 240.
- **Line 6** har jodi ka bada → 8 (\`max\` jaisa).
- **Line 9** digits se number banao: 2 → 20 → 202 → 2025.
- **Line 12** kai numbers ka GCD → 12.
Jod, max, min aur join ke liye built-ins behtar; reduce custom milaan ke liye hai.` } },
    { tip: { en: `Readability first: \`[x * 2 for x in nums]\` is usually clearer than \`list(map(lambda x: x * 2, nums))\`. But \`map(int, input().split())\` and \`sorted(..., key=lambda ...)\` are idiomatic and short, so learn them well.`,
      hi: `Pehle padhne mein aasaani: \`[x * 2 for x in nums]\` aam taur par \`list(map(lambda x: x * 2, nums))\` se saaf hai. Par \`map(int, input().split())\` aur \`sorted(..., key=lambda ...)\` idiomatic aur chhote hain, isliye inhe acche se seekho.` } },

    { h: { en: 'Practice: quick check', hi: 'Practice: jaldi check' } },
    { quiz: [
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'f = lambda x, y: x * y + 1\nprint(f(3, 4))', answer: '13', out: true, why: { en: '3 × 4 + 1.', hi: '3 × 4 + 1.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print(list(map(lambda x: x ** 2, [1, 2, 3])))', answer: '[1, 4, 9]', out: true, why: { en: 'Square of each.', hi: 'Har ek ka square.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print(list(filter(lambda w: len(w) > 2, ["a", "abc", "de", "xyz"])))', answer: "['abc', 'xyz']", out: true, why: { en: 'Keeps words longer than 2.', hi: '2 se lambe shabd rakhta hai.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print(sorted([3, -5, 1], key=lambda n: abs(n)))', answer: '[1, 3, -5]', out: true, why: { en: 'By distance from 0.', hi: '0 se doori se.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'from functools import reduce\nprint(reduce(lambda a, b: a + b, ["x", "y", "z"]))', answer: 'xyz', out: true, why: { en: 'Joins pairwise.', hi: 'Jodi-jodi jodta hai.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'def twice(f):\n    return lambda x: f(f(x))\nprint(twice(lambda n: n * 3)(2))', answer: '18', out: true, why: { en: '2 → 6 → 18.', hi: '2 → 6 → 18.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print(type(map(str, [1])))', answer: "<class 'map'>", out: true, why: { en: 'map returns a lazy iterator, not a list.', hi: 'map lazy iterator lautata hai, list nahi.' } },
    ] },

    { h: { en: 'Practice: write the code', hi: 'Practice: code likho' } },
    { exercise: { task: { en: 'Create `square = lambda ...` and `add = lambda ...` (two arguments), then print `square(7)` and `add(2, 3)` on one line.', hi: '`square = lambda ...` aur `add = lambda ...` (do arguments) banao, phir `square(7)` aur `add(2, 3)` ek line mein print karo.' }, starter: '',
      test: c`import linecache
assert "lambda" in "".join(linecache.getlines("main.py")), "Use lambda"
assert square(7) == 49 and add(2, 3) == 5 and add(-1, 1) == 0
assert rerun() == "49 5"`, solution: 'square = lambda x: x * x\nadd = lambda a, b: a + b\nprint(square(7), add(2, 3))' } },
    { exercise: { task: { en: 'Convert the strings in `prices` to floats with `map` and print their total.', hi: '`map` se `prices` ki strings ko floats banao aur unka total print karo.' }, starter: 'prices = ["120", "45.5", "300", "9.5"]\n',
      test: c`import linecache
assert "map(" in "".join(linecache.getlines("main.py")), "Use map"
for v in [["120", "45.5", "300", "9.5"], ["1"]]:
    assert rerun(prices=v) == str(sum(float(x) for x in v))`, solution: 'prices = ["120", "45.5", "300", "9.5"]\nprint(sum(map(float, prices)))' } },
    { exercise: { task: { en: 'Read numbers separated by spaces with `input()`, convert them with `map(int, ...)`, and print the largest and the sum.', hi: '`input()` se spaces wale numbers padho, `map(int, ...)` se badlo, aur sabse bada aur jod print karo.' }, starter: '', stdin: '4 17 9 2',
      test: c`for vals in [[4, 17, 9, 2], [5], [-3, -1]]:
    assert rerun(_input=[" ".join(map(str, vals))]) == f"{max(vals)} {sum(vals)}"`, solution: 'nums = list(map(int, input().split()))\nprint(max(nums), sum(nums))' } },
    { exercise: { task: { en: 'Keep only the words of `words` that are palindromes, using `filter` with a lambda. Print the list.', hi: '`filter` aur lambda se `words` ke sirf palindrome shabd rakho. List print karo.' }, starter: 'words = ["level", "python", "madam", "data", "noon"]\n',
      test: c`import linecache
assert "filter(" in "".join(linecache.getlines("main.py")), "Use filter"
for v in [["level", "python", "madam", "data", "noon"], ["ab"]]:
    assert rerun(words=v) == str([w for w in v if w == w[::-1]])`, solution: 'words = ["level", "python", "madam", "data", "noon"]\nprint(list(filter(lambda w: w == w[::-1], words)))' } },
    { exercise: { task: { en: 'Sort the `(name, marks)` tuples by marks from highest to lowest, ties by name A–Z, using `sorted` with a tuple key in a lambda. Print the names as a list.', hi: 'Lambda mein tuple key wale `sorted` se `(name, marks)` tuples ko marks ke hisaab se zyada se kam, barabari mein naam A–Z, sort karo. Naam list ki tarah print karo.' }, starter: 'students = [("Ravi", 85), ("Asha", 91), ("Kabir", 85), ("Meera", 70)]\n',
      test: c`for v in [[("Ravi", 85), ("Asha", 91), ("Kabir", 85), ("Meera", 70)], [("B", 1), ("A", 1)]]:
    assert rerun(students=v) == str([n for n, _ in sorted(v, key=lambda s: (-s[1], s[0]))])`, solution: 'students = [("Ravi", 85), ("Asha", 91), ("Kabir", 85), ("Meera", 70)]\nprint([name for name, m in sorted(students, key=lambda s: (-s[1], s[0]))])' } },
    { exercise: { task: { en: 'Print the product with the best rating, and on the next line the cheapest product, from the list of dicts (use `max`/`min` with lambda keys).', hi: 'Dicts ki list se sabse acchi rating wala product, aur agli line mein sabse sasta product print karo (lambda keys ke saath `max`/`min`).' }, starter: 'products = [{"name": "Phone A", "price": 12999, "rating": 4.3}, {"name": "Phone B", "price": 9999, "rating": 4.1}, {"name": "Phone C", "price": 15999, "rating": 4.6}]\n',
      test: c`assert rerun() == "Phone C\nPhone B"`, solution: 'products = [{"name": "Phone A", "price": 12999, "rating": 4.3}, {"name": "Phone B", "price": 9999, "rating": 4.1}, {"name": "Phone C", "price": 15999, "rating": 4.6}]\nprint(max(products, key=lambda p: p["rating"])["name"])\nprint(min(products, key=lambda p: p["price"])["name"])' } },
    { exercise: { task: { en: 'Write `apply_to_all(f, items)` that returns a new list with f applied to each item (don\'t use `map`). Then print `apply_to_all(str.upper, ["a", "b"])`.', hi: '`apply_to_all(f, items)` likho jo har item par f lagakar nayi list return kare (`map` nahi). Phir `apply_to_all(str.upper, ["a", "b"])` print karo.' }, starter: 'def apply_to_all(f, items):\n    pass\n',
      test: c`assert apply_to_all(lambda x: x * 2, [1, 2, 3]) == [2, 4, 6]
assert apply_to_all(len, ["ab", "c"]) == [2, 1]
assert apply_to_all(str.upper, []) == []`, solution: 'def apply_to_all(f, items):\n    return [f(x) for x in items]\n\nprint(apply_to_all(str.upper, ["a", "b"]))' } },
    { exercise: { task: { en: 'Write `my_filter(pred, items)` that returns the items for which `pred(item)` is True (don\'t use `filter`).', hi: '`my_filter(pred, items)` likho jo wo items return kare jinke liye `pred(item)` True ho (`filter` nahi).' }, starter: 'def my_filter(pred, items):\n    pass\n',
      test: c`import linecache
assert "filter(" not in "".join(linecache.getlines("main.py")).replace("my_filter(", ""), "Write it yourself"
assert my_filter(lambda n: n > 2, [1, 5, 2, 7]) == [5, 7]
assert my_filter(str.isdigit, ["1", "a", "22"]) == ["1", "22"]`, solution: 'def my_filter(pred, items):\n    result = []\n    for x in items:\n        if pred(x):\n            result.append(x)\n    return result' } },
    { exercise: { task: { en: 'Build a calculator dict `ops` mapping `"+"`, `"-"`, `"*"`, `"/"` to lambdas, then evaluate `expr` (like `"12 * 3"`: number, space, symbol, space, number) and print the result.', hi: 'Calculator dict `ops` banao jo `"+"`, `"-"`, `"*"`, `"/"` ko lambdas se jode, phir `expr` (jaise `"12 * 3"`: number, space, symbol, space, number) evaluate karke result print karo.' }, starter: 'expr = "12 * 3"\n',
      test: c`for e in ["12 * 3", "10 - 4", "7 + 8", "9 / 2"]:
    a, op, b = e.split()
    want = {"+": float(a) + float(b), "-": float(a) - float(b), "*": float(a) * float(b), "/": float(a) / float(b)}[op]
    out = rerun(expr=e)
    assert float(out) == want, f"For {e!r} print {want}"`, solution: 'expr = "12 * 3"\nops = {"+": lambda a, b: a + b, "-": lambda a, b: a - b, "*": lambda a, b: a * b, "/": lambda a, b: a / b}\na, op, b = expr.split()\nprint(ops[op](float(a), float(b)))' } },
    { exercise: { task: { en: 'Use `reduce` to compute the product of `nums`, and print it.', hi: '`reduce` se `nums` ka guna nikaalo aur print karo.' }, starter: 'from functools import reduce\nnums = [2, 3, 4, 5]\n',
      test: c`import math, linecache
assert "reduce(" in "".join(linecache.getlines("main.py")), "Use reduce"
for v in [[2, 3, 4, 5], [7], [1, -1, 2]]:
    assert rerun(nums=v) == str(math.prod(v))`, solution: 'from functools import reduce\nnums = [2, 3, 4, 5]\nprint(reduce(lambda a, b: a * b, nums, 1))' } },
    { exercise: { task: { en: 'Use `reduce` to turn the list of digits into a number (`[2, 0, 2, 5]` → `2025`), and print the number + 1.', hi: '`reduce` se digits ki list ko number banao (`[2, 0, 2, 5]` → `2025`), aur number + 1 print karo.' }, starter: 'from functools import reduce\ndigits = [2, 0, 2, 5]\n',
      test: c`for v in [[2, 0, 2, 5], [9], [1, 0, 0]]:
    assert rerun(digits=v) == str(int("".join(map(str, v))) + 1)`, solution: 'from functools import reduce\ndigits = [2, 0, 2, 5]\nprint(reduce(lambda acc, d: acc * 10 + d, digits) + 1)' } },
    { exercise: { task: { en: 'Write `compose(f, g)` that returns a new function `h` with `h(x) = f(g(x))`. Print `compose(str.upper, str.strip)("  hi ")`.', hi: '`compose(f, g)` likho jo naya function `h` return kare jahan `h(x) = f(g(x))`. `compose(str.upper, str.strip)("  hi ")` print karo.' }, starter: 'def compose(f, g):\n    pass\n',
      test: c`inc = lambda x: x + 1
dbl = lambda x: x * 2
assert compose(inc, dbl)(5) == 11 and compose(dbl, inc)(5) == 12
assert rerun() == "HI"`, solution: 'def compose(f, g):\n    def h(x):\n        return f(g(x))\n    return h\n\nprint(compose(str.upper, str.strip)("  hi "))' } },
    { exercise: { task: { en: 'Clean the list: strip spaces from each name with `map`, drop empty results with `filter`, then title-case them; print the final list.', hi: 'List saaf karo: `map` se har naam ke spaces hatao, `filter` se khaali results hatao, phir title-case karo; final list print karo.' }, starter: 'names = ["  asha", "", "RAVI  ", "   ", "mEEra"]\n',
      test: c`for v in [["  asha", "", "RAVI  ", "   ", "mEEra"], ["x"]]:
    assert rerun(names=v) == str([n.strip().title() for n in v if n.strip()])`, solution: 'names = ["  asha", "", "RAVI  ", "   ", "mEEra"]\nstripped = map(str.strip, names)\nnon_empty = filter(None, stripped)\nprint(list(map(str.title, non_empty)))' } },
    { exercise: { task: { en: 'Print the element-wise sum of the two lists using `map` with a two-argument lambda.', hi: 'Do-argument lambda wale `map` se do lists ka element-wise jod print karo.' }, starter: 'a = [1, 2, 3]\nb = [10, 20, 30]\n',
      test: c`for a, b in [([1, 2, 3], [10, 20, 30]), ([5], [-5])]:
    assert rerun(a=a, b=b) == str([x + y for x, y in zip(a, b)])`, solution: 'a = [1, 2, 3]\nb = [10, 20, 30]\nprint(list(map(lambda x, y: x + y, a, b)))' } },
    { exercise: { task: { en: 'Write `make_sorter(field)` that returns a function sorting a list of dicts by that field (ascending). Use it to print the names sorted by `"age"`.', hi: '`make_sorter(field)` likho jo aisa function return kare jo dicts ki list ko us field se sort kare (badhta). Usse `"age"` se sorted naam print karo.' }, starter: 'people = [{"name": "Asha", "age": 21}, {"name": "Om", "age": 19}, {"name": "Ravi", "age": 25}]\n\ndef make_sorter(field):\n    pass\n',
      test: c`p = [{"name": "Asha", "age": 21}, {"name": "Om", "age": 19}, {"name": "Ravi", "age": 25}]
assert [x["name"] for x in make_sorter("age")(p)] == ["Om", "Asha", "Ravi"]
assert [x["name"] for x in make_sorter("name")(p)] == ["Asha", "Om", "Ravi"]
assert rerun() == "['Om', 'Asha', 'Ravi']"`, solution: 'people = [{"name": "Asha", "age": 21}, {"name": "Om", "age": 19}, {"name": "Ravi", "age": 25}]\n\ndef make_sorter(field):\n    def sorter(items):\n        return sorted(items, key=lambda d: d[field])\n    return sorter\n\nprint([p["name"] for p in make_sorter("age")(people)])' } },
  ],
};
