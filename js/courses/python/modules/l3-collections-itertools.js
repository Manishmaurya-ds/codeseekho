// Python › Standard library modules › 3. collections, itertools and functools. Original lesson written for CodeSeekho.
const c = String.raw;

export default {
  id: 'collections-itertools-functools',
  title: { en: 'collections, itertools and functools: power tools', hi: 'collections, itertools aur functools: power tools' },
  blocks: [
    { en: `Three modules full of ready-made tools that save you from writing tricky loops:

**collections** (besides Counter and defaultdict from the dictionary lessons):
- \`namedtuple\` — tuples with named fields: \`p.x\` instead of \`p[0]\`.
- \`deque\` — a double-ended queue: fast \`append/appendleft/pop/popleft\`; \`deque(maxlen=n)\` keeps only the last n items.
- \`ChainMap\` — look keys up in several dicts in order (e.g. user settings, then defaults).

**itertools** — building blocks for loops, all **lazy** (they produce items on demand):
- combinatorics: \`product\`, \`permutations\`, \`combinations\`, \`combinations_with_replacement\`
- infinite: \`count\`, \`cycle\`, \`repeat\` (stop them with \`islice\` or \`zip\`)
- combining/cutting: \`chain\`, \`islice\`, \`zip_longest\`, \`pairwise\` (3.10+)
- running results and grouping: \`accumulate\`, \`groupby\`

**functools** — tools for functions: \`reduce\`, \`lru_cache\`/\`cache\` (memoisation), \`partial\` (pre-fill some arguments).`,
      hi: `Teen modules bane-banaye tools se bhare hain jo aapko mushkil loops likhne se bachate hain:

**collections** (dictionary lessons ke Counter aur defaultdict ke alawa):
- \`namedtuple\` — named fields wale tuples: \`p[0]\` ki jagah \`p.x\`.
- \`deque\` — dono taraf wali queue: tez \`append/appendleft/pop/popleft\`; \`deque(maxlen=n)\` sirf aakhri n items rakhta hai.
- \`ChainMap\` — kai dicts mein kram se keys dhoondho (jaise pehle user settings, phir defaults).

**itertools** — loops ke building blocks, sab **lazy** (maangne par items dete hain):
- combinatorics: \`product\`, \`permutations\`, \`combinations\`, \`combinations_with_replacement\`
- infinite: \`count\`, \`cycle\`, \`repeat\` (\`islice\` ya \`zip\` se roko)
- jodna/kaatna: \`chain\`, \`islice\`, \`zip_longest\`, \`pairwise\` (3.10+)
- running results aur grouping: \`accumulate\`, \`groupby\`

**functools** — functions ke tools: \`reduce\`, \`lru_cache\`/\`cache\` (memoisation), \`partial\` (kuch arguments pehle se bharo).` },

    { h: { en: 'namedtuple, deque, ChainMap', hi: 'namedtuple, deque, ChainMap' } },
    { title: { en: 'Readable records and fast queues', hi: 'Padhne layak records aur tez queues' },
      code: c`from collections import namedtuple, deque, ChainMap

Student = namedtuple("Student", ["name", "marks", "city"])
s = Student("Asha", 91, "Delhi")
print(s.name, s.marks, s[2], s)
print(s._replace(marks=95), s._asdict())

recent = deque(maxlen=3)
for page in ["home", "python", "loops", "lists", "dicts"]:
    recent.append(page)
print("Recently viewed:", list(recent))

q = deque([2, 3])
q.appendleft(1)
q.append(4)
print(q.popleft(), q.pop(), list(q))
q.rotate(1)
print(list(q))

defaults = {"theme": "light", "lang": "en", "font": 14}
user = {"theme": "dark"}
settings = ChainMap(user, defaults)
print(settings["theme"], settings["lang"])` },
    { how: { en: `- **Lines 3–6** a namedtuple works like a tuple (indexing, unpacking) but fields have names; \`_replace\` makes a changed copy (tuples are immutable); \`_asdict\` gives a dict.
- **Lines 8–11** \`maxlen=3\` automatically drops the oldest item → ['loops', 'lists', 'dicts'], perfect for "last N" histories.
- **Lines 13–18** both ends are fast: popleft → 1, pop → 4, leaving [2, 3]; \`rotate(1)\` moves the last item to the front → [3, 2].
- **Lines 20–23** ChainMap looks in \`user\` first, then \`defaults\` → dark en.`,
      hi: `- **Line 3–6** namedtuple tuple jaisa chalta hai (indexing, unpacking) par fields ke naam hote hain; \`_replace\` badli hui copy banata hai (tuples immutable); \`_asdict\` dict deta hai.
- **Line 8–11** \`maxlen=3\` sabse purana item apne aap hata deta hai → ['loops', 'lists', 'dicts'], "aakhri N" history ke liye perfect.
- **Line 13–18** dono ends tez: popleft → 1, pop → 4, bacha [2, 3]; \`rotate(1)\` aakhri item aage le aata hai → [3, 2].
- **Line 20–23** ChainMap pehle \`user\` mein, phir \`defaults\` mein dekhta hai → dark en.` } },

    { h: { en: 'itertools: combinatorics', hi: 'itertools: combinatorics' } },
    { title: { en: 'All pairs, orders and outfits', hi: 'Saari jodiyaan, kram aur outfits' },
      code: c`from itertools import product, permutations, combinations, combinations_with_replacement

players = ["A", "B", "C"]
print(list(combinations(players, 2)))
print(list(permutations(players, 2)))
print(len(list(permutations(range(5)))))

shirts = ["red", "blue"]
pants = ["black", "grey"]
print(list(product(shirts, pants)))
print(["".join(p) for p in product("01", repeat=3)])

print(list(combinations_with_replacement([1, 2, 3], 2)))` },
    { how: { en: `- **Line 4** combinations: order doesn't matter (AB = BA) → 3 pairs, like choosing a team.
- **Line 5** permutations: order matters (AB ≠ BA) → 6, like gold/silver medals.
- **Line 6** all orderings of 5 items: 5! = 120.
- **Line 10** product = every combination of one item from each list (nested loops in one line).
- **Line 11** \`repeat=3\` → all 3-bit binary strings 000 … 111 (2³ = 8).
- **Line 13** pairs where items may repeat: (1, 1), (1, 2), ... like choosing 2 scoops of ice cream from 3 flavours.`,
      hi: `- **Line 4** combinations: kram maayne nahi (AB = BA) → 3 jodiyaan, team chunne jaisa.
- **Line 5** permutations: kram maayne rakhta hai (AB ≠ BA) → 6, gold/silver medals jaisa.
- **Line 6** 5 items ke saare kram: 5! = 120.
- **Line 10** product = har list se ek item ka har combination (ek line mein nested loops).
- **Line 11** \`repeat=3\` → saari 3-bit binary strings 000 … 111 (2³ = 8).
- **Line 13** jodiyaan jahan items repeat ho sakte: (1, 1), (1, 2), ... 3 flavours mein se 2 scoop ice cream chunne jaisa.` } },

    { h: { en: 'itertools: infinite, chain, slices, running totals, groups', hi: 'itertools: infinite, chain, slices, running totals, groups' } },
    { title: { en: 'Lazy loop helpers', hi: 'Lazy loop helpers' },
      code: c`from itertools import count, cycle, islice, chain, accumulate, groupby, zip_longest, pairwise

print(list(islice(count(100, 5), 4)))
turns = cycle(["Asha", "Ravi", "Meera"])
print([next(turns) for _ in range(5)])

print(list(chain([1, 2], (3, 4), "ab")))
print(list(accumulate([5, 10, 3, 7])))
print(list(accumulate([5, 10, 3, 7], max)))

print(list(zip_longest("abc", [1, 2], fillvalue="-")))
print([b - a for a, b in pairwise([10, 13, 11, 20])])

words = sorted(["apple", "avocado", "banana", "blueberry", "cherry"])
for letter, group in groupby(words, key=lambda w: w[0]):
    print(letter, list(group))` },
    { how: { en: `- **Line 3** \`count(100, 5)\` counts forever (100, 105, ...); \`islice\` takes just the first 4.
- **Lines 4–5** \`cycle\` repeats a sequence forever: perfect for taking turns → Asha, Ravi, Meera, Asha, Ravi.
- **Line 7** \`chain\` walks several sequences as one.
- **Lines 8–9** \`accumulate\` gives running totals [5, 15, 18, 25]; with \`max\` it gives the running maximum [5, 10, 10, 10].
- **Line 11** like zip but continues to the longest, filling gaps.
- **Line 12** \`pairwise\` gives neighbours (a, b), so differences → [3, -2, 9].
- **Lines 14–16** \`groupby\` groups **consecutive** items with the same key, so **sort first** by that key.`,
      hi: `- **Line 3** \`count(100, 5)\` hamesha ginta hai (100, 105, ...); \`islice\` sirf pehle 4 leta hai.
- **Line 4–5** \`cycle\` sequence hamesha dohraata hai: baari lene ke liye perfect → Asha, Ravi, Meera, Asha, Ravi.
- **Line 7** \`chain\` kai sequences ko ek ki tarah chalata hai.
- **Line 8–9** \`accumulate\` running totals deta hai [5, 15, 18, 25]; \`max\` ke saath running maximum [5, 10, 10, 10].
- **Line 11** zip jaisa par sabse lambe tak chalta hai, khaali jagah bharta hai.
- **Line 12** \`pairwise\` padosi (a, b) deta hai, isliye farak → [3, -2, 9].
- **Line 14–16** \`groupby\` same key wale **lagaatar** items group karta hai, isliye pehle us key se **sort** karo.` } },

    { h: { en: 'functools: partial, cache, reduce', hi: 'functools: partial, cache, reduce' } },
    { title: { en: 'Pre-filled functions and caching', hi: 'Pehle se bhare functions aur caching' },
      code: c`from functools import partial, cache, reduce

def price_with_tax(amount, rate):
    return round(amount * (1 + rate / 100), 2)

gst18 = partial(price_with_tax, rate=18)
gst5 = partial(price_with_tax, rate=5)
print(gst18(1000), gst5(1000))

to_int_from_binary = partial(int, base=2)
print(to_int_from_binary("1011"))

@cache
def ways(n):
    return 1 if n <= 1 else ways(n - 1) + ways(n - 2)
print(ways(60))

print(reduce(lambda a, b: a * b, range(1, 11)))` },
    { how: { en: `- **Lines 6–8** \`partial\` makes a new function with some arguments already filled in → 1180.0 1050.0.
- **Line 10** works with built-ins too: an "int from binary" function → 11.
- **Lines 13–16** \`@cache\` (Python 3.9+) memoises like \`lru_cache(maxsize=None)\` → instant answer for n = 60.
- **Line 18** reduce multiplies 1..10 → 3628800.`,
      hi: `- **Line 6–8** \`partial\` kuch arguments pehle se bhar kar naya function banata hai → 1180.0 1050.0.
- **Line 10** built-ins ke saath bhi: "binary se int" function → 11.
- **Line 13–16** \`@cache\` (Python 3.9+) \`lru_cache(maxsize=None)\` jaisa memoise karta hai → n = 60 ka turant jawab.
- **Line 18** reduce 1..10 ko guna karta hai → 3628800.` } },
    { tip: { en: `Combinatorics grows explosively: permutations of 10 items = 3,628,800; of 15 items over a trillion. Use these tools for small inputs, or count with \`math.comb\`/\`math.perm\`/\`math.factorial\` instead of listing.`,
      hi: `Combinatorics vishphot ki tarah badhta hai: 10 items ke permutations = 3,628,800; 15 items ke ek trillion se zyada. Chhote inputs ke liye ye tools use karo, ya list karne ki jagah \`math.comb\`/\`math.perm\`/\`math.factorial\` se gino.` } },

    { h: { en: 'Practice: quick check', hi: 'Practice: jaldi check' } },
    { quiz: [
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'from itertools import combinations\nprint(len(list(combinations(range(5), 2))))', answer: '10', out: true, why: { en: '5C2 = 10.', hi: '5C2 = 10.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'from itertools import permutations\nprint(len(list(permutations("abc"))))', answer: '6', out: true, why: { en: '3! = 6.', hi: '3! = 6.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'from itertools import accumulate\nprint(list(accumulate([1, 2, 3, 4])))', answer: '[1, 3, 6, 10]', out: true, why: { en: 'Running totals.', hi: 'Running totals.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'from collections import deque\nd = deque([1, 2, 3], maxlen=3)\nd.append(4)\nprint(list(d))', answer: '[2, 3, 4]', out: true, why: { en: 'maxlen drops the oldest item.', hi: 'maxlen sabse purana item hata deta hai.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'from collections import namedtuple\nP = namedtuple("P", "x y")\np = P(3, 4)\nprint(p.x + p.y, p[0])', answer: '7 3', out: true, why: { en: 'Names and indexes both work.', hi: 'Naam aur index dono chalte hain.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'from itertools import product\nprint(len(list(product("ab", repeat=3))))', answer: '8', out: true, why: { en: '2³.', hi: '2³.' } },
      { q: { en: 'Why must you sort before itertools.groupby?', hi: 'itertools.groupby se pehle sort kyun karna padta hai?' }, options: [{ en: 'it only groups consecutive equal keys', hi: 'ye sirf lagaatar barabar keys group karta hai' }, { en: 'it is faster', hi: 'ye tez hai' }, { en: 'it needs numbers', hi: 'ise numbers chahiye' }], answer: 0, why: { en: 'Unsorted data gives the same key in several groups.', hi: 'Bina sort data mein ek key kai groups mein aati hai.' } },
    ] },

    { h: { en: 'Practice: write the code', hi: 'Practice: code likho' } },
    { exercise: { task: { en: 'Create a namedtuple `Point` with fields `x` and `y`, make `p = Point(3, 4)`, and print `p.x`, `p.y` and the distance from the origin.', hi: 'Fields `x` aur `y` wala namedtuple `Point` banao, `p = Point(3, 4)` banao, aur `p.x`, `p.y` aur origin se doori print karo.' }, starter: 'from collections import namedtuple\n',
      test: c`assert rerun() == "3 4 5.0"
assert Point(1, 2).y == 2`, solution: 'from collections import namedtuple\nPoint = namedtuple("Point", ["x", "y"])\np = Point(3, 4)\nprint(p.x, p.y, (p.x ** 2 + p.y ** 2) ** 0.5)' } },
    { exercise: { task: { en: 'Turn each tuple in `rows` into a `Student(name, marks)` namedtuple and print the name of the student with the highest marks, using `s.marks`.', hi: '`rows` ke har tuple ko `Student(name, marks)` namedtuple banao aur `s.marks` se sabse zyada marks wale student ka naam print karo.' }, starter: 'from collections import namedtuple\nrows = [("Asha", 91), ("Ravi", 95), ("Meera", 85)]\n',
      test: c`assert rerun() == "Ravi"`, solution: 'from collections import namedtuple\nrows = [("Asha", 91), ("Ravi", 95), ("Meera", 85)]\nStudent = namedtuple("Student", ["name", "marks"])\nstudents = [Student(*r) for r in rows]\nprint(max(students, key=lambda s: s.marks).name)' } },
    { exercise: { task: { en: 'Keep only the last 3 search terms with `deque(maxlen=3)`: append every term in `searches` and print the deque as a list.', hi: '`deque(maxlen=3)` se sirf aakhri 3 search terms rakho: `searches` ka har term append karo aur deque list ki tarah print karo.' }, starter: 'from collections import deque\nsearches = ["python", "loops", "lists", "dicts", "files"]\n',
      test: c`for v in [["python", "loops", "lists", "dicts", "files"], ["a"]]:
    assert rerun(searches=v) == str(v[-3:])`, solution: 'from collections import deque\nsearches = ["python", "loops", "lists", "dicts", "files"]\nrecent = deque(maxlen=3)\nfor s in searches:\n    recent.append(s)\nprint(list(recent))' } },
    { exercise: { task: { en: 'Check if `s` is a palindrome using a deque: compare `popleft()` and `pop()` until fewer than 2 characters are left. Print True/False.', hi: 'Deque se `s` palindrome hai ya nahi check karo: 2 se kam characters bachne tak `popleft()` aur `pop()` compare karo. True/False print karo.' }, starter: 'from collections import deque\ns = "racecar"\n',
      test: c`for v in ["racecar", "abba", "python", "a", ""]:
    assert rerun(s=v) == str(v == v[::-1])`, solution: 'from collections import deque\ns = "racecar"\nd = deque(s)\nok = True\nwhile len(d) > 1:\n    if d.popleft() != d.pop():\n        ok = False\n        break\nprint(ok)' } },
    { exercise: { task: { en: 'Print every possible match between the teams in `teams` (each pair once) as `A vs B`, using `combinations`.', hi: '`combinations` se `teams` ki har team ke beech har sambhav match (har jodi ek baar) `A vs B` ki tarah print karo.' }, starter: 'from itertools import combinations\nteams = ["India", "Australia", "England", "Pakistan"]\n',
      test: c`from itertools import combinations
for v in [["India", "Australia", "England", "Pakistan"], ["X", "Y"]]:
    assert rerun(teams=v) == "\n".join(f"{a} vs {b}" for a, b in combinations(v, 2))`, solution: 'from itertools import combinations\nteams = ["India", "Australia", "England", "Pakistan"]\nfor a, b in combinations(teams, 2):\n    print(a, "vs", b)' } },
    { exercise: { task: { en: 'Print all 3-letter arrangements of the letters in `word` (no repeats) as strings, sorted and without duplicates, using `permutations`.', hi: '`permutations` se `word` ke letters ki saari 3-letter arrangements (repeat nahi) strings ki tarah, sorted aur duplicates ke bina print karo.' }, starter: 'from itertools import permutations\nword = "abc"\n',
      test: c`from itertools import permutations
for v in ["abc", "aab", "abcd"]:
    assert rerun(word=v) == str(sorted(set("".join(p) for p in permutations(v, 3))))`, solution: 'from itertools import permutations\nword = "abc"\nprint(sorted(set("".join(p) for p in permutations(word, 3))))' } },
    { exercise: { task: { en: 'Build every 4-digit PIN made only of the digits in `digits` (repeats allowed) with `product(..., repeat=4)`. Print the first 3 PINs (one per line) and then how many PINs there are.', hi: '`product(..., repeat=4)` se `digits` ke digits se bane har 4-digit PIN (repeat allowed) banao. Pehle 3 PINs (har line mein ek) aur phir kul kitne PINs hain print karo.' }, starter: 'from itertools import product\ndigits = "12"\n',
      test: c`from itertools import product
for v in ["12", "019"]:
    pins = ["".join(p) for p in product(v, repeat=4)]
    assert rerun(digits=v) == "\n".join(pins[:3] + [str(len(pins))])`, solution: 'from itertools import product\ndigits = "12"\npins = ["".join(p) for p in product(digits, repeat=4)]\nfor pin in pins[:3]:\n    print(pin)\nprint(len(pins))' } },
    { exercise: { task: { en: 'Find how many pairs of different items in `nums` add up to `target` using `combinations` (positions are different; values may repeat).', hi: '`combinations` se `nums` mein alag items ki kitni jodiyon ka jod `target` hai gino (positions alag; values repeat ho sakti).' }, starter: 'from itertools import combinations\nnums = [1, 5, 7, -1, 5]\ntarget = 6\n',
      test: c`from itertools import combinations
for v, t in [([1, 5, 7, -1, 5], 6), ([1, 1, 1], 2), ([1, 2], 9)]:
    assert rerun(nums=v, target=t) == str(sum(1 for a, b in combinations(v, 2) if a + b == t))`, solution: 'from itertools import combinations\nnums = [1, 5, 7, -1, 5]\ntarget = 6\nprint(sum(1 for a, b in combinations(nums, 2) if a + b == target))' } },
    { exercise: { task: { en: 'Print the running balance of `transactions` starting from 0 using `accumulate`, as a list.', hi: '`accumulate` se 0 se shuru karke `transactions` ka running balance list ki tarah print karo.' }, starter: 'from itertools import accumulate\ntransactions = [1000, -200, -50, 500, -300]\n',
      test: c`from itertools import accumulate
for v in [[1000, -200, -50, 500, -300], [5]]:
    assert rerun(transactions=v) == str(list(accumulate(v)))`, solution: 'from itertools import accumulate\ntransactions = [1000, -200, -50, 500, -300]\nprint(list(accumulate(transactions)))' } },
    { exercise: { task: { en: 'Assign the tasks in `tasks` to the people in `people` in turn (round-robin) using `cycle`, printing `task -> person` for each task.', hi: '`cycle` se `tasks` ke tasks ko `people` ke logon ko baari-baari (round-robin) do, har task ke liye `task -> person` print karo.' }, starter: 'from itertools import cycle\npeople = ["Asha", "Ravi"]\ntasks = ["design", "code", "test", "deploy", "docs"]\n',
      test: c`from itertools import cycle
assert rerun() == "\n".join(f"{t} -> {p}" for t, p in zip(["design", "code", "test", "deploy", "docs"], cycle(["Asha", "Ravi"])))`, solution: 'from itertools import cycle\npeople = ["Asha", "Ravi"]\ntasks = ["design", "code", "test", "deploy", "docs"]\nfor task, person in zip(tasks, cycle(people)):\n    print(task, "->", person)' } },
    { exercise: { task: { en: 'Print the first 5 multiples of 7 starting at 7, using `count` and `islice`.', hi: '`count` aur `islice` se 7 se shuru karke 7 ke pehle 5 multiples print karo.' }, starter: 'from itertools import count, islice\n',
      test: c`import linecache
src = "".join(linecache.getlines("main.py"))
assert "count(" in src and "islice(" in src, "Use count and islice"
assert rerun() == "[7, 14, 21, 28, 35]"`, solution: 'from itertools import count, islice\nprint(list(islice(count(7, 7), 5)))' } },
    { exercise: { task: { en: 'Group the sorted `words` by length with `groupby` and print each group as `length: [words]`.', hi: '`groupby` se sorted `words` ko lambai se group karo aur har group `length: [words]` ki tarah print karo.' }, starter: 'from itertools import groupby\nwords = ["hi", "cat", "to", "dog", "mango", "be", "apple"]\n',
      test: c`from itertools import groupby
w = sorted(["hi", "cat", "to", "dog", "mango", "be", "apple"], key=len)
assert rerun() == "\n".join(f"{k}: {list(g)}" for k, g in groupby(w, key=len))`, solution: 'from itertools import groupby\nwords = ["hi", "cat", "to", "dog", "mango", "be", "apple"]\nfor length, group in groupby(sorted(words, key=len), key=len):\n    print(f"{length}: {list(group)}")' } },
    { exercise: { task: { en: 'Compress the string `s` into run-length encoding with `groupby` (e.g. `aaabccdd` → `a3b1c2d2`).', hi: '`groupby` se string `s` ko run-length encoding mein badlo (jaise `aaabccdd` → `a3b1c2d2`).' }, starter: 'from itertools import groupby\ns = "aaabccdd"\n',
      test: c`from itertools import groupby
for v in ["aaabccdd", "abc", "zzzz"]:
    assert rerun(s=v) == "".join(f"{k}{len(list(g))}" for k, g in groupby(v))`, solution: 'from itertools import groupby\ns = "aaabccdd"\nprint("".join(f"{ch}{len(list(g))}" for ch, g in groupby(s)))' } },
    { exercise: { task: { en: 'Pair names and marks with `zip_longest` (fill missing marks with `0`) and print the list of pairs.', hi: '`zip_longest` se naam aur marks jodo (missing marks ko `0` se bharo) aur jodiyon ki list print karo.' }, starter: 'from itertools import zip_longest\nnames = ["Asha", "Ravi", "Meera"]\nmarks = [91, 78]\n',
      test: c`assert rerun() == "[('Asha', 91), ('Ravi', 78), ('Meera', 0)]"`, solution: 'from itertools import zip_longest\nnames = ["Asha", "Ravi", "Meera"]\nmarks = [91, 78]\nprint(list(zip_longest(names, marks, fillvalue=0)))' } },
    { exercise: { task: { en: 'Make `square = partial(power, exp=2)` and `cube = partial(power, exp=3)` from the given `power`, then print `square(9)` and `cube(2)`.', hi: 'Diye `power` se `square = partial(power, exp=2)` aur `cube = partial(power, exp=3)` banao, phir `square(9)` aur `cube(2)` print karo.' }, starter: 'from functools import partial\n\ndef power(base, exp):\n    return base ** exp\n',
      test: c`assert rerun() == "81 8"
assert square(4) == 16 and cube(3) == 27`, solution: 'from functools import partial\n\ndef power(base, exp):\n    return base ** exp\n\nsquare = partial(power, exp=2)\ncube = partial(power, exp=3)\nprint(square(9), cube(2))' } },
    { exercise: { task: { en: 'Flatten the list of lists `batches` with `itertools.chain.from_iterable` and print the total and the flat list.', hi: '`itertools.chain.from_iterable` se lists ki list `batches` ko flatten karo aur total aur flat list print karo.' }, starter: 'from itertools import chain\nbatches = [[3, 5], [2], [8, 1, 4]]\n',
      test: c`for v in [[[3, 5], [2], [8, 1, 4]], [[]]]:
    flat = [x for b in v for x in b]
    assert rerun(batches=v) == f"{sum(flat)} {flat}"`, solution: 'from itertools import chain\nbatches = [[3, 5], [2], [8, 1, 4]]\nflat = list(chain.from_iterable(batches))\nprint(sum(flat), flat)' } },
  ],
};
