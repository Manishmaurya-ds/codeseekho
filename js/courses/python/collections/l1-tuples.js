// Python › Tuples, sets and dictionaries › 1. Tuples. Original lesson written for CodeSeekho.
const c = String.raw;

export default {
  id: 'tuples',
  title: { en: 'Tuples: fixed groups of values and unpacking', hi: 'Tuples: values ke pakke group aur unpacking' },
  blocks: [
    { en: `A **tuple** is an ordered group of values in round brackets: \`point = (3, 4)\`. It works like a list for **reading** (indexing, slicing, \`len\`, \`in\`, loops), but it is **immutable**: once made, you can't change, add or remove items.

Why have a list that can't change?
- **Safety:** a tuple says "this group belongs together and shouldn't change": coordinates (x, y), an RGB colour (255, 136, 0), a date (2025, 8, 15), a database row.
- **Dictionary keys and set members** must be unchangeable, so tuples can be keys (\`{(28.6, 77.2): "Delhi"}\`) but lists can't.
- **Returning several values** from a function is done with a tuple: \`return total, average\`.
- **Unpacking**: \`name, age = ("Asha", 21)\`, swapping \`a, b = b, a\`, and \`for name, mark in pairs:\` all rely on tuples.

Tuples are also slightly faster and smaller than lists. In data science, \`df.shape\` in pandas returns a tuple (rows, columns), and NumPy uses tuples for array shapes.`,
      hi: `**Tuple** round brackets mein values ka kram wala group hai: \`point = (3, 4)\`. **Padhne** ke liye list jaisa chalta hai (indexing, slicing, \`len\`, \`in\`, loops), par ye **immutable** hai: ek baar bana to items badal, jod ya hata nahi sakte.

Aisi list kyun jo badal na sake?
- **Suraksha:** tuple kehta hai "ye group saath hai aur badalna nahi chahiye": coordinates (x, y), RGB colour (255, 136, 0), date (2025, 8, 15), database row.
- **Dictionary keys aur set members** na badalne wale hone chahiye, isliye tuples keys ban sakte hain (\`{(28.6, 77.2): "Delhi"}\`) par lists nahi.
- Function se **kai values lautana** tuple se hota hai: \`return total, average\`.
- **Unpacking**: \`name, age = ("Asha", 21)\`, adla-badli \`a, b = b, a\`, aur \`for name, mark in pairs:\` sab tuples par chalte hain.

Tuples lists se thode tez aur chhote bhi hain. Data science mein pandas ka \`df.shape\` tuple (rows, columns) lautata hai, aur NumPy array shapes ke liye tuples use karta hai.` },

    { h: { en: 'Creating and reading tuples', hi: 'Tuples banana aur padhna' } },
    { title: { en: 'Tuples behave like read-only lists', hi: 'Tuples read-only lists jaise' },
      code: c`point = (3, 4)
date = (2025, 8, 15)
print(point[0], date[-1], date[1:], len(date))
print(2025 in date, type(date))

single = (5,)
not_a_tuple = (5)
print(type(single), type(not_a_tuple))

packed = 1, 2, 3
print(packed, tuple([4, 5]), tuple("ab"), ())` },
    { how: { en: `- **Lines 3–4** indexing, slicing, len and \`in\` work exactly as with lists → 3 15 (8, 15) 3, True <class 'tuple'>.
- **Lines 6–8** a one-item tuple needs a **comma**: \`(5,)\`. Without it, \`(5)\` is just the number 5 in brackets.
- **Line 10** it's the **commas** that make a tuple; brackets are often optional (\`1, 2, 3\` is "tuple packing"). \`tuple()\` converts other sequences; \`()\` is the empty tuple.`,
      hi: `- **Line 3–4** indexing, slicing, len aur \`in\` bilkul lists jaise → 3 15 (8, 15) 3, True <class 'tuple'>.
- **Line 6–8** ek item wale tuple ko **comma** chahiye: \`(5,)\`. Iske bina \`(5)\` bas brackets mein number 5 hai.
- **Line 10** tuple **commas** se banta hai; brackets aksar optional hain (\`1, 2, 3\` "tuple packing" hai). \`tuple()\` doosri sequences badalta hai; \`()\` khaali tuple hai.` } },
    { run: false, title: { en: 'Error: tuples cannot change', hi: 'Error: tuples badal nahi sakte' },
      code: c`point = (3, 4)
point[0] = 10        # TypeError: 'tuple' object does not support item assignment
point.append(5)      # AttributeError: 'tuple' object has no attribute 'append'` },

    { h: { en: 'Unpacking', hi: 'Unpacking' } },
    { en: `**Unpacking** assigns the items of a tuple (or list, or any sequence) to several variables at once. The number of names must match the number of items, unless you use a **starred** name, which collects "the rest" into a list: \`first, *rest = (1, 2, 3, 4)\`.`,
      hi: `**Unpacking** tuple (ya list, ya kisi bhi sequence) ke items ek saath kai variables mein daalta hai. Naamon ki ginti items ki ginti ke barabar honi chahiye, jab tak **star** wala naam na ho, jo "baaki" ko list mein ikattha karta hai: \`first, *rest = (1, 2, 3, 4)\`.` },
    { title: { en: 'Unpacking, swapping and starred names', hi: 'Unpacking, adla-badli aur star wale naam' },
      code: c`name, age, city = ("Asha", 21, "Delhi")
print(name, age, city)

a, b = 5, 9
a, b = b, a
print(a, b)

first, *middle, last = (10, 20, 30, 40, 50)
print(first, middle, last)

head, *tail = "python"
print(head, tail)

year, month, day = map(int, "2025-08-15".split("-"))
print(day, month, year)` },
    { how: { en: `- **Line 1** three names, three items.
- **Lines 4–5** the right side \`b, a\` makes a tuple (9, 5) first, which is then unpacked: a clean swap without a temporary variable.
- **Line 8** \`*middle\` collects everything between the first and the last → 10 [20, 30, 40] 50.
- **Line 11** works with any sequence → p ['y', 't', 'h', 'o', 'n'].
- **Line 14** \`map(int, ...)\` converts each piece, and unpacking names them → 15 8 2025.`,
      hi: `- **Line 1** teen naam, teen items.
- **Line 4–5** right side \`b, a\` pehle tuple (9, 5) banata hai, phir unpack: temporary variable ke bina saaf adla-badli.
- **Line 8** \`*middle\` pehle aur aakhri ke beech sab ikattha karta hai → 10 [20, 30, 40] 50.
- **Line 11** kisi bhi sequence ke saath → p ['y', 't', 'h', 'o', 'n'].
- **Line 14** \`map(int, ...)\` har tukda badalta hai, aur unpacking unhe naam deti hai → 15 8 2025.` } },
    { title: { en: 'Unpacking in loops', hi: 'Loops mein unpacking' },
      code: c`students = [("Asha", 91), ("Ravi", 78), ("Meera", 85)]
for name, mark in students:
    print(f"{name}: {mark}")

best = max(students, key=lambda s: s[1])
print("Topper:", best[0])

points = [(0, 0), (3, 4), (6, 8)]
for x, y in points:
    print((x, y), "distance from origin:", (x * x + y * y) ** 0.5)` },
    { how: { en: `- **Lines 1–3** a list of tuples is the simplest "table" in Python; unpacking in the \`for\` gives each column a name.
- **Line 5** \`key=lambda s: s[1]\` means "compare by item 1 (the mark)". A **lambda** is a tiny one-line function; it gets its own lesson in the Functions chapter → Topper: Asha.
- **Lines 8–10** (x, y) points with their distance from (0, 0): 0.0, 5.0, 10.0.`,
      hi: `- **Line 1–3** tuples ki list Python ki sabse saadi "table" hai; \`for\` mein unpacking har column ko naam deti hai.
- **Line 5** \`key=lambda s: s[1]\` matlab "item 1 (mark) se compare karo". **lambda** chhota ek-line function hai; Functions chapter mein iska lesson hai → Topper: Asha.
- **Line 8–10** (x, y) points aur (0, 0) se unki doori: 0.0, 5.0, 10.0.` } },

    { h: { en: 'Tuple methods, comparison and uses', hi: 'Tuple methods, comparison aur use' } },
    { en: `Tuples have only two methods, because they can't change: \`t.count(v)\` and \`t.index(v)\`. Functions like \`len\`, \`min\`, \`max\`, \`sum\`, \`sorted\` (which returns a **list**) all work.

Tuples compare **item by item** from the left, like words in a dictionary: \`(2025, 1, 5) < (2025, 3, 1)\` is True because the first difference is 1 < 3. That's why sorting a list of (year, month, day) tuples sorts dates correctly, and why sorting (marks, name) pairs sorts by marks first, then by name.`,
      hi: `Tuples ke sirf do methods hain, kyunki wo badal nahi sakte: \`t.count(v)\` aur \`t.index(v)\`. \`len\`, \`min\`, \`max\`, \`sum\`, \`sorted\` (jo **list** lautata hai) jaise functions sab chalte hain.

Tuples baayein se **item-by-item** compare hote hain, dictionary ke shabdon ki tarah: \`(2025, 1, 5) < (2025, 3, 1)\` True hai kyunki pehla farak 1 < 3 hai. Isiliye (year, month, day) tuples ki list sort karne se dates sahi sort hoti hain, aur (marks, name) jodiyaan pehle marks phir naam se sort hoti hain.` },
    { title: { en: 'count, index, comparing and tuples as keys', hi: 'count, index, comparing aur tuples keys ki tarah' },
      code: c`rolls = (6, 2, 6, 3, 6, 1)
print(rolls.count(6), rolls.index(3), max(rolls), sorted(rolls))

dates = [(2025, 3, 1), (2024, 12, 25), (2025, 1, 5)]
print(sorted(dates))
print((1, 2, 3) < (1, 3), ("b", 1) > ("a", 99))

cities = {(28.61, 77.21): "Delhi", (19.08, 72.88): "Mumbai"}
print(cities[(19.08, 72.88)])

def stats(nums):
    return min(nums), max(nums), sum(nums) / len(nums)
low, high, avg = stats([4, 8, 15, 16])
print(low, high, avg)` },
    { how: { en: `- **Line 2** three 6s; 3 is at index 3; max 6; \`sorted\` gives a list.
- **Line 5** dates sorted correctly as tuples: 2024-12-25, 2025-01-05, 2025-03-01.
- **Line 6** first difference decides: 2 < 3 → True; "b" > "a" → True (the 99 is never looked at).
- **Lines 8–9** a tuple of coordinates as a dictionary key → Mumbai.
- **Lines 11–14** a function returns a tuple, unpacked into three names → 4 16 10.75. (Functions are covered in detail later.)`,
      hi: `- **Line 2** teen 6; 3 index 3 par; max 6; \`sorted\` list deta hai.
- **Line 5** tuples ki tarah dates sahi sort: 2024-12-25, 2025-01-05, 2025-03-01.
- **Line 6** pehla farak tay karta hai: 2 < 3 → True; "b" > "a" → True (99 kabhi dekha nahi gaya).
- **Line 8–9** coordinates ka tuple dictionary key ki tarah → Mumbai.
- **Line 11–14** function tuple lautata hai, teen naamon mein unpack → 4 16 10.75. (Functions detail mein aage.)` } },
    { tip: { en: `For records with many fields, \`collections.namedtuple\` gives names to tuple positions: \`Point = namedtuple("Point", "x y")\`, then \`p = Point(3, 4)\` and \`p.x\`. It stays an immutable tuple but is far more readable than \`p[0]\`.`,
      hi: `Kai fields wale records ke liye \`collections.namedtuple\` tuple positions ko naam deta hai: \`Point = namedtuple("Point", "x y")\`, phir \`p = Point(3, 4)\` aur \`p.x\`. Ye immutable tuple hi rehta hai par \`p[0]\` se kahin zyada padhne layak.` } },

    { h: { en: 'Practice: quick check', hi: 'Practice: jaldi check' } },
    { quiz: [
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 't = (10, 20, 30)\nprint(t[1], t[-1], len(t))', answer: '20 30 3', out: true, why: { en: 'Same indexing as lists.', hi: 'Lists jaisi indexing.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print(type((7,)), type((7)))', answer: "<class 'tuple'> <class 'int'>", out: true, why: { en: 'The comma makes the tuple.', hi: 'Comma tuple banata hai.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'a, b = 1, 2\na, b = b, a\nprint(a, b)', answer: '2 1', out: true, why: { en: 'Swap with tuple packing and unpacking.', hi: 'Tuple packing-unpacking se adla-badli.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'x, *y = (1, 2, 3)\nprint(x, y)', answer: '1 [2, 3]', out: true, why: { en: 'The starred name collects a list.', hi: 'Star wala naam list ikattha karta hai.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print((1, 9) < (2, 0))', options: ['True', 'False'], answer: 0, out: true, why: { en: '1 < 2 decides it.', hi: '1 < 2 tay karta hai.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 't = (3, 1, 3)\nprint(t.count(3), t.index(1))', answer: '2 1', out: true, why: { en: 'The only two tuple methods.', hi: 'Tuple ke sirf do methods.' } },
      { q: { en: 'Which can be a dictionary key? (choose all)', hi: 'Kaun dictionary key ban sakta hai? (sab chuno)' }, options: ['(1, 2)', '[1, 2]', '"ab"', '5'], answer: [0, 2, 3], why: { en: 'Keys must be immutable; lists are not.', hi: 'Keys immutable honi chahiye; lists nahi hain.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print(sorted((3, 1, 2)))', answer: '[1, 2, 3]', out: true, why: { en: 'sorted always returns a list.', hi: 'sorted hamesha list lautata hai.' } },
    ] },

    { h: { en: 'Practice: write the code', hi: 'Practice: code likho' } },
    { exercise: { task: { en: 'Unpack the tuple `person` into `name`, `age` and `city`, then print `Asha (21) from Delhi`.', hi: 'Tuple `person` ko `name`, `age` aur `city` mein unpack karo, phir `Asha (21) from Delhi` print karo.' }, starter: 'person = ("Asha", 21, "Delhi")\n',
      test: c`for p in [("Asha", 21, "Delhi"), ("Ravi", 30, "Pune")]:
    assert rerun(person=p) == f"{p[0]} ({p[1]}) from {p[2]}"`, solution: 'person = ("Asha", 21, "Delhi")\nname, age, city = person\nprint(f"{name} ({age}) from {city}")' } },
    { exercise: { task: { en: 'Swap the values of `a` and `b` in one line (no temporary variable) and print them.', hi: 'Ek line mein (temporary variable ke bina) `a` aur `b` ki values adla-badli karo aur print karo.' }, starter: 'a = 5\nb = 9\n',
      test: c`for a, b in [(5, 9), ("x", "y"), (0, -1)]:
    assert rerun(a=a, b=b) == f"{b} {a}"`, solution: 'a = 5\nb = 9\na, b = b, a\nprint(a, b)' } },
    { exercise: { task: { en: 'Print the first item, the list of middle items and the last item of `scores` using a starred name.', hi: 'Star wale naam se `scores` ka pehla item, beech ke items ki list aur aakhri item print karo.' }, starter: 'scores = (55, 70, 82, 91, 60)\n',
      test: c`import linecache
assert "*" in "".join(linecache.getlines("main.py")), "Use a starred name like *middle"
for v in [(55, 70, 82, 91, 60), (1, 2), (1, 2, 3)]:
    assert rerun(scores=v) == f"{v[0]} {list(v[1:-1])} {v[-1]}"`, solution: 'scores = (55, 70, 82, 91, 60)\nfirst, *middle, last = scores\nprint(first, middle, last)' } },
    { exercise: { task: { en: 'Make a one-item tuple containing `x` and print it and its type.', hi: '`x` wala ek-item tuple banao aur use aur uska type print karo.' }, starter: 'x = 7\n',
      test: c`for v in [7, "a"]:
    assert rerun(x=v) == f"{(v,)} <class 'tuple'>"`, solution: 'x = 7\nt = (x,)\nprint(t, type(t))' } },
    { exercise: { task: { en: 'Print every student and mark from the list of tuples as `Asha scored 91`, unpacking in the `for` line.', hi: 'Tuples ki list se har student aur mark `Asha scored 91` ki tarah print karo, `for` line mein unpack karke.' }, starter: 'students = [("Asha", 91), ("Ravi", 78), ("Meera", 85)]\n',
      test: c`for v in [[("Asha", 91), ("Ravi", 78), ("Meera", 85)], [("X", 0)]]:
    assert rerun(students=v) == "\n".join(f"{n} scored {m}" for n, m in v)`, solution: 'students = [("Asha", 91), ("Ravi", 78), ("Meera", 85)]\nfor name, mark in students:\n    print(name, "scored", mark)' } },
    { exercise: { task: { en: 'Print the name of the student with the highest mark in `students` (a list of `(name, mark)` tuples) using a loop.', hi: 'Loop se `students` (`(name, mark)` tuples ki list) mein sabse zyada mark wale student ka naam print karo.' }, starter: 'students = [("Asha", 91), ("Ravi", 95), ("Meera", 85)]\n',
      test: c`for v in [[("Asha", 91), ("Ravi", 95), ("Meera", 85)], [("X", 1)], [("A", 5), ("B", 5)]]:
    best = v[0]
    for s in v:
        if s[1] > best[1]:
            best = s
    assert rerun(students=v) == best[0]`, solution: 'students = [("Asha", 91), ("Ravi", 95), ("Meera", 85)]\nbest_name, best_mark = students[0]\nfor name, mark in students:\n    if mark > best_mark:\n        best_name, best_mark = name, mark\nprint(best_name)' } },
    { exercise: { task: { en: 'Sort the list of `(year, month, day)` tuples and print each date as `YYYY-MM-DD`, one per line.', hi: '`(year, month, day)` tuples ki list sort karo aur har date `YYYY-MM-DD` ki tarah, har line mein ek, print karo.' }, starter: 'dates = [(2025, 3, 1), (2024, 12, 25), (2025, 1, 5)]\n',
      test: c`for v in [[(2025, 3, 1), (2024, 12, 25), (2025, 1, 5)], [(2000, 1, 1)]]:
    assert rerun(dates=v) == "\n".join(f"{y}-{m:02d}-{d:02d}" for y, m, d in sorted(v))`, solution: 'dates = [(2025, 3, 1), (2024, 12, 25), (2025, 1, 5)]\nfor y, m, d in sorted(dates):\n    print(f"{y}-{m:02d}-{d:02d}")' } },
    { exercise: { task: { en: 'Print how many times 6 was rolled and the position of the first 1 in the tuple `rolls`.', hi: 'Tuple `rolls` mein 6 kitni baar aaya aur pehle 1 ki position print karo.' }, starter: 'rolls = (6, 2, 6, 3, 6, 1, 1)\n',
      test: c`for v in [(6, 2, 6, 3, 6, 1, 1), (1, 6)]:
    assert rerun(rolls=v) == f"{v.count(6)} {v.index(1)}"`, solution: 'rolls = (6, 2, 6, 3, 6, 1, 1)\nprint(rolls.count(6), rolls.index(1))' } },
    { exercise: { task: { en: 'Convert the list `nums` to a tuple, then print the tuple, its sum and its largest item.', hi: 'List `nums` ko tuple banao, phir tuple, uska jod aur sabse bada item print karo.' }, starter: 'nums = [4, 8, 15, 16, 23, 42]\n',
      test: c`for v in [[4, 8, 15, 16, 23, 42], [1]]:
    assert rerun(nums=v) == f"{tuple(v)} {sum(v)} {max(v)}"`, solution: 'nums = [4, 8, 15, 16, 23, 42]\nt = tuple(nums)\nprint(t, sum(t), max(t))' } },
    { exercise: { task: { en: 'Print the distance between the points `p` and `q` (tuples `(x, y)`), unpacking each point first.', hi: 'Points `p` aur `q` (tuples `(x, y)`) ke beech ki doori print karo, pehle har point unpack karke.' }, starter: 'p = (1, 2)\nq = (4, 6)\n',
      test: c`import math
for p, q in [((1, 2), (4, 6)), ((0, 0), (0, 0)), ((-1, -1), (2, 3))]:
    assert rerun(p=p, q=q) == str(math.dist(p, q))`, solution: 'p = (1, 2)\nq = (4, 6)\nx1, y1 = p\nx2, y2 = q\nprint(((x2 - x1) ** 2 + (y2 - y1) ** 2) ** 0.5)' } },
    { exercise: { task: { en: 'Read a date `DD-MM-YYYY` with `input()`, unpack it into three ints with `map`, and print the year, month and day on one line.', hi: '`input()` se date `DD-MM-YYYY` padho, `map` se teen ints mein unpack karo, aur saal, mahina aur din ek line mein print karo.' }, starter: '', stdin: '15-08-2025',
      test: c`for v in ["15-08-2025", "01-01-2000"]:
    d, m, y = map(int, v.split("-"))
    assert rerun(_input=[v]) == f"{y} {m} {d}"`, solution: 'day, month, year = map(int, input().split("-"))\nprint(year, month, day)' } },
    { exercise: { task: { en: 'Each item of `pairs` is a tuple `(a, b)`. Print a list of the tuples swapped to `(b, a)` using a comprehension with unpacking.', hi: '`pairs` ka har item tuple `(a, b)` hai. Unpacking wale comprehension se tuples ko `(b, a)` banakar list print karo.' }, starter: 'pairs = [(1, "a"), (2, "b"), (3, "c")]\n',
      test: c`for v in [[(1, "a"), (2, "b"), (3, "c")], [(0, 0)]]:
    assert rerun(pairs=v) == str([(b, a) for a, b in v])`, solution: 'pairs = [(1, "a"), (2, "b"), (3, "c")]\nprint([(b, a) for a, b in pairs])' } },
    { exercise: { task: { en: 'Sort the list of `(name, mark)` tuples by mark from highest to lowest; for equal marks keep alphabetical order. Hint: sort by name first, then sort that list with `key=lambda s: s[1], reverse=True` (Python\'s sort is stable, so equal marks keep the name order). Print the names, one per line.', hi: '`(name, mark)` tuples ki list ko mark ke hisaab se zyada se kam sort karo; barabar marks mein alphabetical kram rakho. Hint: pehle naam se sort karo, phir us list ko `key=lambda s: s[1], reverse=True` se sort karo (Python ka sort stable hai, isliye barabar marks naam ka kram rakhte hain). Naam, har line mein ek, print karo.' }, starter: 'students = [("Ravi", 85), ("Asha", 91), ("Kabir", 85), ("Meera", 70)]\n',
      test: c`for v in [[("Ravi", 85), ("Asha", 91), ("Kabir", 85), ("Meera", 70)], [("B", 1), ("A", 1)]]:
    order = sorted(v, key=lambda s: (-s[1], s[0]))
    assert rerun(students=v) == "\n".join(n for n, _ in order)`, solution: 'students = [("Ravi", 85), ("Asha", 91), ("Kabir", 85), ("Meera", 70)]\nby_name = sorted(students)\nfor name, mark in sorted(by_name, key=lambda s: s[1], reverse=True):\n    print(name)' } },
    { exercise: { task: { en: 'Store city coordinates in a dictionary with tuple keys and print the city at `spot`, or `Unknown` if the spot is not stored.', hi: 'Tuple keys wali dictionary mein shehron ke coordinates rakho aur `spot` wala shehar print karo, na ho to `Unknown`.' }, starter: 'cities = {(28.61, 77.21): "Delhi", (19.08, 72.88): "Mumbai"}\nspot = (19.08, 72.88)\n',
      test: c`for s in [(19.08, 72.88), (28.61, 77.21), (0, 0)]:
    want = {(28.61, 77.21): "Delhi", (19.08, 72.88): "Mumbai"}.get(s, "Unknown")
    assert rerun(spot=s) == want`, solution: 'cities = {(28.61, 77.21): "Delhi", (19.08, 72.88): "Mumbai"}\nspot = (19.08, 72.88)\nif spot in cities:\n    print(cities[spot])\nelse:\n    print("Unknown")' } },
    { exercise: { task: { en: 'Print the min, max and average (1 decimal) of the readings tuple, by unpacking a tuple of three results into three names.', hi: 'Readings tuple ka min, max aur average (1 decimal) print karo, teen results ka tuple teen naamon mein unpack karke.' }, starter: 'readings = (12.5, 9.0, 15.25, 11.0)\n',
      test: c`for v in [(12.5, 9.0, 15.25, 11.0), (5,)]:
    assert rerun(readings=v) == f"{min(v)} {max(v)} {round(sum(v) / len(v), 1)}"`, solution: 'readings = (12.5, 9.0, 15.25, 11.0)\nlow, high, avg = min(readings), max(readings), sum(readings) / len(readings)\nprint(low, high, round(avg, 1))' } },
  ],
};
