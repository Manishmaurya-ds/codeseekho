// Python › Loops › 3. enumerate, zip, reversed, sorted. Original lesson written for CodeSeekho.
const c = String.raw;

export default {
  id: 'enumerate-zip',
  title: { en: 'Better loops: enumerate, zip, reversed and sorted', hi: 'Behtar loops: enumerate, zip, reversed aur sorted' },
  blocks: [
    { en: `Four built-in functions make loops shorter, clearer and less error-prone. Experienced Python programmers use them all the time, and interviewers notice when you do:

| Function | Gives you | Instead of |
|---|---|---|
| \`enumerate(seq)\` | pairs \`(index, item)\` | \`for i in range(len(seq)): item = seq[i]\` |
| \`zip(a, b)\` | pairs \`(a[i], b[i])\` from two (or more) sequences | indexing both lists with \`i\` |
| \`reversed(seq)\` | the items from last to first | \`range(len(seq) - 1, -1, -1)\` |
| \`sorted(seq)\` | a **new** sorted list of the items | sorting by hand |

All of them work with strings, lists, tuples, ranges and more. In data science you'll meet the same ideas everywhere: pandas' \`iterrows()\` is enumerate for tables, and \`zip\` pairs features with labels.`,
      hi: `Chaar built-in functions loops ko chhota, saaf aur kam galti wala banate hain. Anubhavi Python programmers inhe hamesha use karte hain, aur interviewers dhyaan dete hain jab aap karte ho:

| Function | Kya deta hai | Iski jagah |
|---|---|---|
| \`enumerate(seq)\` | jodi \`(index, item)\` | \`for i in range(len(seq)): item = seq[i]\` |
| \`zip(a, b)\` | do (ya zyada) sequences se jodi \`(a[i], b[i])\` | dono lists ko \`i\` se index karna |
| \`reversed(seq)\` | items aakhri se pehle tak | \`range(len(seq) - 1, -1, -1)\` |
| \`sorted(seq)\` | items ki **nayi** sorted list | haath se sort karna |

Ye sab strings, lists, tuples, ranges aur bahut kuch ke saath chalte hain. Data science mein yahi ideas har jagah milenge: pandas ka \`iterrows()\` tables ke liye enumerate hai, aur \`zip\` features ko labels se jodta hai.` },

    { h: { en: 'enumerate(): index and item together', hi: 'enumerate(): index aur item saath' } },
    { en: `\`for i, item in enumerate(seq):\` gives the position and the item in each round. The two names before \`in\` **unpack** each pair. Pass \`start=1\` to count from 1, which is what humans expect in a numbered list or a ranking.`,
      hi: `\`for i, item in enumerate(seq):\` har round mein position aur item deta hai. \`in\` se pehle ke do naam har jodi ko **unpack** karte hain. 1 se ginne ke liye \`start=1\` do, numbered list ya ranking mein insaan yahi ummeed karte hain.` },
    { title: { en: 'Numbered lists and positions', hi: 'Numbered lists aur positions' },
      code: c`fruits = ["apple", "mango", "kiwi"]
for i, fruit in enumerate(fruits):
    print(i, fruit)

for rank, name in enumerate(["Ravi", "Asha", "Meera"], start=1):
    print(f"{rank}. {name}")

print(list(enumerate("abc")))

text = "banana"
for i, ch in enumerate(text):
    if ch == "a":
        print("a at index", i)` },
    { how: { en: `- **Lines 2–3** index and item together: 0 apple, 1 mango, 2 kiwi.
- **Lines 5–6** \`start=1\` → 1. Ravi, 2. Asha, 3. Meera.
- **Line 8** shows what enumerate produces: [(0, 'a'), (1, 'b'), (2, 'c')], pairs (tuples) of index and item.
- **Lines 11–13** every position of "a" → 1, 3, 5. \`find\` gives only the first; a loop gives them all.`,
      hi: `- **Line 2–3** index aur item saath: 0 apple, 1 mango, 2 kiwi.
- **Line 5–6** \`start=1\` → 1. Ravi, 2. Asha, 3. Meera.
- **Line 8** dikhata hai enumerate kya banata hai: [(0, 'a'), (1, 'b'), (2, 'c')], index aur item ki jodiyaan (tuples).
- **Line 11–13** "a" ki har position → 1, 3, 5. \`find\` sirf pehli deta hai; loop sab deta hai.` } },

    { h: { en: 'zip(): walking sequences side by side', hi: 'zip(): sequences saath-saath chalna' } },
    { en: `\`zip(a, b)\` pairs the first items, then the second items, and so on. It works with any number of sequences: \`zip(names, marks, cities)\`. It **stops at the shortest** sequence, silently ignoring extra items (use \`zip(..., strict=True)\` in Python 3.10+ to get an error instead).`,
      hi: `\`zip(a, b)\` pehle items ki jodi banata hai, phir doosre items ki, aur aage. Kitni bhi sequences ke saath chalta hai: \`zip(names, marks, cities)\`. Ye **sabse chhoti** sequence par ruk jaata hai, faltu items chupchaap chhod deta hai (Python 3.10+ mein error chahiye to \`zip(..., strict=True)\`).` },
    { title: { en: 'Names with marks', hi: 'Naam ke saath marks' },
      code: c`names = ["Asha", "Ravi", "Meera"]
marks = [91, 78, 85]
for name, m in zip(names, marks):
    print(f"{name:<6} {m}")

qty = [2, 1, 3]
price = [15, 120, 40]
total = 0
for q, p in zip(qty, price):
    total += q * p
print("Bill:", total)

print(list(zip("abc", [1, 2, 3, 4])))

a = "karolin"
b = "kathrin"
diff = 0
for x, y in zip(a, b):
    if x != y:
        diff += 1
print("Different positions:", diff)` },
    { how: { en: `- **Lines 3–4** each name with its mark, neatly aligned.
- **Lines 9–10** quantity × price for each item, added up → 2×15 + 1×120 + 3×40 = 270.
- **Line 13** the 4 is dropped because "abc" has only 3 characters → [('a', 1), ('b', 2), ('c', 3)].
- **Lines 17–20** compare two equal-length words position by position: they differ in 3 places. This count is the **Hamming distance**, used in error-correcting codes and DNA comparison.`,
      hi: `- **Line 3–4** har naam apne mark ke saath, saaf aligned.
- **Line 9–10** har item ka quantity × price, joda → 2×15 + 1×120 + 3×40 = 270.
- **Line 13** 4 chhoot gaya kyunki "abc" mein sirf 3 characters → [('a', 1), ('b', 2), ('c', 3)].
- **Line 17–20** do barabar lambai ke shabd position-by-position compare: 3 jagah alag. Ye ginti **Hamming distance** hai, error-correcting codes aur DNA comparison mein use.` } },
    { title: { en: 'Neighbours with zip(s, s[1:])', hi: 'zip(s, s[1:]) se padosi' },
      code: c`temps = [30, 32, 31, 35, 36]
for today, tomorrow in zip(temps, temps[1:]):
    change = tomorrow - today
    print(f"{today} -> {tomorrow}: {change:+d}")

nums = [1, 3, 5, 7]
increasing = True
for x, y in zip(nums, nums[1:]):
    if y <= x:
        increasing = False
print("Strictly increasing:", increasing)` },
    { how: { en: `- **Line 2** \`temps[1:]\` is the list shifted by one, so zip pairs each day with the next: (30, 32), (32, 31), (31, 35), (35, 36).
- **Line 4** daily change with a forced sign: +2, -1, +4, +1.
- **Lines 7–10** a sequence is strictly increasing if every next value is bigger → True.`,
      hi: `- **Line 2** \`temps[1:]\` ek se khiski list hai, isliye zip har din ko agle se jodta hai: (30, 32), (32, 31), (31, 35), (35, 36).
- **Line 4** zabardasti sign ke saath roz ka badlaav: +2, -1, +4, +1.
- **Line 7–10** sequence strictly increasing hai agar har agli value badi ho → True.` } },

    { h: { en: 'reversed() and sorted()', hi: 'reversed() aur sorted()' } },
    { en: `- \`reversed(seq)\` goes from the last item to the first, without making a copy.
- \`sorted(seq)\` returns a **new list** in ascending order; the original is unchanged. \`sorted(seq, reverse=True)\` sorts descending. For strings it sorts by character code (capitals before small letters). \`sorted(words, key=len)\` sorts by length: \`key\` takes a function that gives each item a "sort value".
- Both combine with \`enumerate\` and \`zip\`: \`for i, x in enumerate(sorted(nums))\`.`,
      hi: `- \`reversed(seq)\` aakhri item se pehle tak chalta hai, copy banaye bina.
- \`sorted(seq)\` badhte kram mein **nayi list** lautata hai; original nahi badalta. \`sorted(seq, reverse=True)\` ghat-te kram mein. Strings ke liye character code se sort (capitals small letters se pehle). \`sorted(words, key=len)\` lambai se sort karta hai: \`key\` ek function leta hai jo har item ko "sort value" deta hai.
- Dono \`enumerate\` aur \`zip\` ke saath judte hain: \`for i, x in enumerate(sorted(nums))\`.` },
    { title: { en: 'Countdowns and rankings', hi: 'Countdown aur ranking' },
      code: c`for n in reversed(range(1, 6)):
    print(n, end=" ")
print("Go!")

for ch in reversed("abc"):
    print(ch, end="")
print()

scores = [72, 95, 88, 64]
print(sorted(scores), scores)
for rank, s in enumerate(sorted(scores, reverse=True), start=1):
    print(rank, s)

words = ["kiwi", "banana", "fig", "apple"]
print(sorted(words))
print(sorted(words, key=len))` },
    { how: { en: `- **Lines 1–3** 5 4 3 2 1 Go!
- **Lines 5–7** cba.
- **Line 10** a new sorted list [64, 72, 88, 95]; the original list is still [72, 95, 88, 64].
- **Lines 11–12** highest first, numbered from 1: 1 95, 2 88, 3 72, 4 64.
- **Line 15** alphabetical. **Line 16** by length: ['fig', 'kiwi', 'apple', 'banana'] (equal lengths keep their original order).`,
      hi: `- **Line 1–3** 5 4 3 2 1 Go!
- **Line 5–7** cba.
- **Line 10** nayi sorted list [64, 72, 88, 95]; original list abhi bhi [72, 95, 88, 64].
- **Line 11–12** sabse bada pehle, 1 se numbered: 1 95, 2 88, 3 72, 4 64.
- **Line 15** alphabetical. **Line 16** lambai se: ['fig', 'kiwi', 'apple', 'banana'] (barabar lambai apna original kram rakhti hai).` } },
    { tip: { en: `Rule of thumb: if you write \`range(len(x))\` only to do \`x[i]\`, use \`for item in x\`. If you need \`i\` too, use \`enumerate\`. If you index two lists with the same \`i\`, use \`zip\`.`,
      hi: `Seedha niyam: agar \`range(len(x))\` sirf \`x[i]\` ke liye likh rahe ho, to \`for item in x\` use karo. \`i\` bhi chahiye to \`enumerate\`. Do lists ko same \`i\` se index kar rahe ho to \`zip\`.` } },

    { h: { en: 'Practice: quick check', hi: 'Practice: jaldi check' } },
    { quiz: [
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'for i, ch in enumerate("hi"):\n    print(i, ch, end=" ")', answer: '0 h 1 i', out: true, why: { en: 'Index then item.', hi: 'Pehle index phir item.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print(list(enumerate("ab", start=1)))', answer: "[(1, 'a'), (2, 'b')]", out: true, why: { en: 'Counting starts at 1.', hi: 'Ginti 1 se.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print(list(zip([1, 2, 3], "ab")))', answer: "[(1, 'a'), (2, 'b')]", out: true, why: { en: 'zip stops at the shorter one.', hi: 'zip chhoti wali par rukta hai.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 't = 0\nfor a, b in zip([1, 2], [10, 20]):\n    t += a * b\nprint(t)', answer: '50', out: true, why: { en: '1×10 + 2×20.', hi: '1×10 + 2×20.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print(list(reversed([1, 2, 3])))', answer: '[3, 2, 1]', out: true, why: { en: 'Last to first.', hi: 'Aakhri se pehla.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'n = [3, 1, 2]\ns = sorted(n)\nprint(n, s)', answer: '[3, 1, 2] [1, 2, 3]', out: true, why: { en: 'sorted returns a new list.', hi: 'sorted nayi list lautata hai.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print(sorted(["b", "C", "a"]))', options: ["['C', 'a', 'b']", "['a', 'b', 'C']", "['a', 'C', 'b']"], answer: 0, out: true, why: { en: 'Capitals come before small letters.', hi: 'Capitals small letters se pehle.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print(sorted(["ccc", "a", "bb"], key=len))', answer: "['a', 'bb', 'ccc']", out: true, why: { en: 'Sorted by length.', hi: 'Lambai se sort.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'x = [5, 8, 6]\nfor a, b in zip(x, x[1:]):\n    print(b - a, end=" ")', answer: '3 -2', out: true, why: { en: 'Pairs (5, 8) and (8, 6).', hi: 'Jodiyaan (5, 8) aur (8, 6).' } },
    ] },

    { h: { en: 'Practice: write the code', hi: 'Practice: code likho' } },
    { exercise: { task: { en: 'Print the items of `tasks` as a numbered list starting at 1: `1. Wake up`.', hi: '`tasks` ke items 1 se shuru numbered list ki tarah print karo: `1. Wake up`.' }, starter: 'tasks = ["Wake up", "Study Python", "Practice", "Sleep"]\n',
      test: c`import linecache
assert "enumerate" in "".join(linecache.getlines("main.py")), "Use enumerate"
for v in [["Wake up", "Study Python", "Practice", "Sleep"], ["Only"]]:
    assert rerun(tasks=v) == "\n".join(f"{i}. {t}" for i, t in enumerate(v, 1))`, solution: 'tasks = ["Wake up", "Study Python", "Practice", "Sleep"]\nfor i, task in enumerate(tasks, start=1):\n    print(f"{i}. {task}")' } },
    { exercise: { task: { en: 'Print every index where `ch` appears in `text`, on one line.', hi: 'Jahan-jahan `text` mein `ch` aata hai wo har index ek line mein print karo.' }, starter: 'text = "mississippi"\nch = "s"\n',
      test: c`for t, ch in [("mississippi", "s"), ("banana", "a"), ("abc", "z")]:
    assert rerun(text=t, ch=ch) == " ".join(str(i) for i, x in enumerate(t) if x == ch)`, solution: 'text = "mississippi"\nch = "s"\nfor i, x in enumerate(text):\n    if x == ch:\n        print(i, end=" ")' } },
    { exercise: { task: { en: 'Print each student with their mark as `Asha: 91`, using `zip`.', hi: '`zip` se har student ko unke mark ke saath `Asha: 91` ki tarah print karo.' }, starter: 'names = ["Asha", "Ravi", "Meera"]\nmarks = [91, 78, 85]\n',
      test: c`import linecache
assert "zip" in "".join(linecache.getlines("main.py")), "Use zip"
for n, m in [(["Asha", "Ravi", "Meera"], [91, 78, 85]), (["X"], [1])]:
    assert rerun(names=n, marks=m) == "\n".join(f"{a}: {b}" for a, b in zip(n, m))`, solution: 'names = ["Asha", "Ravi", "Meera"]\nmarks = [91, 78, 85]\nfor name, mark in zip(names, marks):\n    print(f"{name}: {mark}")' } },
    { exercise: { task: { en: 'Compute the bill: multiply each quantity by its price and print the total.', hi: 'Bill nikaalo: har quantity ko uske price se guna karo aur total print karo.' }, starter: 'qty = [2, 1, 3]\nprice = [15, 120, 40]\n',
      test: c`for q, p in [([2, 1, 3], [15, 120, 40]), ([1], [99]), ([0, 5], [10, 2])]:
    assert rerun(qty=q, price=p) == str(sum(a * b for a, b in zip(q, p)))`, solution: 'qty = [2, 1, 3]\nprice = [15, 120, 40]\ntotal = 0\nfor q, p in zip(qty, price):\n    total += q * p\nprint(total)' } },
    { exercise: { task: { en: 'Print the Hamming distance of two equal-length strings `a` and `b`: the number of positions where they differ.', hi: 'Do barabar lambai ki strings `a` aur `b` ki Hamming distance print karo: kitni positions par alag hain.' }, starter: 'a = "karolin"\nb = "kathrin"\n',
      test: c`for a, b in [("karolin", "kathrin"), ("1011101", "1001001"), ("abc", "abc")]:
    assert rerun(a=a, b=b) == str(sum(x != y for x, y in zip(a, b)))`, solution: 'a = "karolin"\nb = "kathrin"\ndiff = 0\nfor x, y in zip(a, b):\n    if x != y:\n        diff += 1\nprint(diff)' } },
    { exercise: { task: { en: 'Print the change from each day to the next in `prices`, on one line (`[100, 104, 101]` → `4 -3`).', hi: '`prices` mein har din se agle din ka badlaav ek line mein print karo (`[100, 104, 101]` → `4 -3`).' }, starter: 'prices = [100, 104, 101, 110]\n',
      test: c`for v in [[100, 104, 101, 110], [5, 5], [1, 2, 3]]:
    assert rerun(prices=v) == " ".join(str(b - a) for a, b in zip(v, v[1:]))`, solution: 'prices = [100, 104, 101, 110]\nfor a, b in zip(prices, prices[1:]):\n    print(b - a, end=" ")' } },
    { exercise: { task: { en: 'Print `True` if `nums` is sorted in non-decreasing order (each item ≤ the next), otherwise `False`. Use `zip(nums, nums[1:])`.', hi: 'Agar `nums` non-decreasing kram mein hai (har item ≤ agla) to `True`, warna `False`. `zip(nums, nums[1:])` use karo.' }, starter: 'nums = [1, 2, 2, 5, 9]\n',
      test: c`for v in [[1, 2, 2, 5, 9], [3, 1], [7], [1, 2, 3, 2]]:
    assert rerun(nums=v) == str(all(a <= b for a, b in zip(v, v[1:]))), f"For {v}"`, solution: 'nums = [1, 2, 2, 5, 9]\nok = True\nfor a, b in zip(nums, nums[1:]):\n    if a > b:\n        ok = False\nprint(ok)' } },
    { exercise: { task: { en: 'Print a countdown from `n` to 1 on one line followed by `Liftoff!`, using `reversed(range(...))`.', hi: '`reversed(range(...))` se `n` se 1 tak countdown ek line mein, phir `Liftoff!` print karo.' }, starter: 'n = 5\n',
      test: c`import linecache
assert "reversed" in "".join(linecache.getlines("main.py")), "Use reversed"
for v in [5, 1, 3]:
    assert rerun(n=v) == " ".join(str(i) for i in range(v, 0, -1)) + " Liftoff!"`, solution: 'n = 5\nfor i in reversed(range(1, n + 1)):\n    print(i, end=" ")\nprint("Liftoff!")' } },
    { exercise: { task: { en: 'Print the top 3 scores, highest first, as `1. 95`, `2. 88`, `3. 72` (one per line). Use `sorted` and `enumerate`.', hi: 'Top 3 scores sabse bada pehle `1. 95`, `2. 88`, `3. 72` ki tarah (har line mein ek) print karo. `sorted` aur `enumerate` use karo.' }, starter: 'scores = [72, 95, 64, 88, 70]\n',
      test: c`for v in [[72, 95, 64, 88, 70], [1, 2, 3], [5, 9, 9, 1]]:
    top = sorted(v, reverse=True)[:3]
    assert rerun(scores=v) == "\n".join(f"{i}. {s}" for i, s in enumerate(top, 1))`, solution: 'scores = [72, 95, 64, 88, 70]\nfor rank, s in enumerate(sorted(scores, reverse=True)[:3], start=1):\n    print(f"{rank}. {s}")' } },
    { exercise: { task: { en: 'Print the words of `sentence` sorted by length (shortest first), one per line.', hi: '`sentence` ke shabd lambai se sort karke (chhota pehle), har line mein ek print karo.' }, starter: 'sentence = "machine learning is fun and powerful"\n',
      test: c`for v in ["machine learning is fun and powerful", "bb a ccc"]:
    assert rerun(sentence=v) == "\n".join(sorted(v.split(), key=len))`, solution: 'sentence = "machine learning is fun and powerful"\nfor w in sorted(sentence.split(), key=len):\n    print(w)' } },
    { exercise: { task: { en: 'Two lists hold the marks of the same students in two tests. Print the index (from 1) and the improvement for each student who improved, like `Student 2: +7`.', hi: 'Do lists mein same students ke do tests ke marks hain. Jo student sudhra uska index (1 se) aur sudhaar `Student 2: +7` ki tarah print karo.' }, starter: 'test1 = [60, 72, 85, 90]\ntest2 = [58, 79, 85, 95]\n',
      test: c`for a, b in [([60, 72, 85, 90], [58, 79, 85, 95]), ([1, 2], [3, 4]), ([5], [1])]:
    lines = [f"Student {i}: +{y - x}" for i, (x, y) in enumerate(zip(a, b), 1) if y > x]
    assert rerun(test1=a, test2=b) == "\n".join(lines)`, solution: 'test1 = [60, 72, 85, 90]\ntest2 = [58, 79, 85, 95]\nfor i, (a, b) in enumerate(zip(test1, test2), start=1):\n    if b > a:\n        print(f"Student {i}: +{b - a}")' } },
    { exercise: { task: { en: 'Combine two words letter by letter, alternating (`abc` + `pqrst` → `apbqcrst`). Any extra letters of the longer word go at the end. ([LeetCode 1768](https://leetcode.com/problems/merge-strings-alternately/))', hi: 'Do shabdon ko letter-by-letter baari-baari jodo (`abc` + `pqrst` → `apbqcrst`). Lambe shabd ke bache letters end mein. ([LeetCode 1768](https://leetcode.com/problems/merge-strings-alternately/))' }, starter: 'word1 = "abc"\nword2 = "pqrst"\n',
      test: c`for a, b in [("abc", "pqrst"), ("ab", "pqrs"), ("abcd", "pq"), ("a", "b")]:
    out = "".join(x + y for x, y in zip(a, b)) + a[len(b):] + b[len(a):]
    assert rerun(word1=a, word2=b) == out`, solution: 'word1 = "abc"\nword2 = "pqrst"\nresult = ""\nfor x, y in zip(word1, word2):\n    result += x + y\nn = min(len(word1), len(word2))\nresult += word1[n:] + word2[n:]\nprint(result)' } },
    { exercise: { task: { en: 'Print the running sum of `nums` as a list ([LeetCode 1480](https://leetcode.com/problems/running-sum-of-1d-array/)): `[1, 2, 3, 4]` → `[1, 3, 6, 10]`.', hi: '`nums` ka running sum list ki tarah print karo ([LeetCode 1480](https://leetcode.com/problems/running-sum-of-1d-array/)): `[1, 2, 3, 4]` → `[1, 3, 6, 10]`.' }, starter: 'nums = [1, 2, 3, 4]\n',
      test: c`import itertools
for v in [[1, 2, 3, 4], [1, 1, 1, 1, 1], [3, 1, 2, 10, 1]]:
    assert rerun(nums=v) == str(list(itertools.accumulate(v)))`, solution: 'nums = [1, 2, 3, 4]\nresult = []\ntotal = 0\nfor n in nums:\n    total += n\n    result.append(total)\nprint(result)' } },
    { exercise: { task: { en: 'Print the position (from 1) and name of every student whose name is longer than 4 letters, using `enumerate(..., start=1)`.', hi: '`enumerate(..., start=1)` se har us student ki position (1 se) aur naam print karo jiska naam 4 letters se lamba hai.' }, starter: 'names = ["Asha", "Ravi", "Meera", "Kabir", "Om"]\n',
      test: c`for v in [["Asha", "Ravi", "Meera", "Kabir", "Om"], ["Ananya"], ["Al"]]:
    assert rerun(names=v) == "\n".join(f"{i} {n}" for i, n in enumerate(v, 1) if len(n) > 4)`, solution: 'names = ["Asha", "Ravi", "Meera", "Kabir", "Om"]\nfor i, name in enumerate(names, start=1):\n    if len(name) > 4:\n        print(i, name)' } },
    { exercise: { task: { en: 'Pair three lists with one `zip` and print each line as `Asha (Delhi): 91`.', hi: 'Ek `zip` se teen lists jodo aur har line `Asha (Delhi): 91` ki tarah print karo.' }, starter: 'names = ["Asha", "Ravi"]\ncities = ["Delhi", "Pune"]\nmarks = [91, 78]\n',
      test: c`for n, c, m in [(["Asha", "Ravi"], ["Delhi", "Pune"], [91, 78]), (["X"], ["Y"], [0])]:
    assert rerun(names=n, cities=c, marks=m) == "\n".join(f"{a} ({b}): {d}" for a, b, d in zip(n, c, m))`, solution: 'names = ["Asha", "Ravi"]\ncities = ["Delhi", "Pune"]\nmarks = [91, 78]\nfor name, city, mark in zip(names, cities, marks):\n    print(f"{name} ({city}): {mark}")' } },
    { exercise: { task: { en: 'Print the characters of `word` from last to first, each followed by its original index, like `n 5` (one per line). Use `reversed(list(enumerate(word)))`.', hi: '`word` ke characters aakhri se pehle tak, har ek ke baad uska original index, jaise `n 5` (har line mein ek) print karo. `reversed(list(enumerate(word)))` use karo.' }, starter: 'word = "python"\n',
      test: c`for v in ["python", "ab"]:
    assert rerun(word=v) == "\n".join(f"{ch} {i}" for i, ch in reversed(list(enumerate(v))))`, solution: 'word = "python"\nfor i, ch in reversed(list(enumerate(word))):\n    print(ch, i)' } },
  ],
};
