// Python › Lists › 3. Searching and sorting: index, count, sort, reverse, copy. Original lesson written for CodeSeekho.
const c = String.raw;

export default {
  id: 'list-search-sort',
  title: { en: 'Searching and sorting: index, count, sort, reverse, copy', hi: 'Dhoondhna aur sort karna: index, count, sort, reverse, copy' },
  blocks: [
    { en: `The remaining list methods find things and put things in order:

| Method | What it does | Returns |
|---|---|---|
| \`x.index(v)\` | position of the **first** v (ValueError if absent) | an int |
| \`x.index(v, start)\` | search from position \`start\` | an int |
| \`x.count(v)\` | how many times v appears | an int |
| \`x.sort()\` | sorts the list **in place**, smallest first | \`None\` |
| \`x.sort(reverse=True)\` | largest first | \`None\` |
| \`x.sort(key=func)\` | sorts by \`func(item)\`, e.g. \`key=len\`, \`key=str.lower\`, \`key=abs\` | \`None\` |
| \`x.reverse()\` | reverses the list in place | \`None\` |
| \`x.copy()\` | a shallow copy | a new list |

And the built-in functions: \`sorted(x)\` (a **new** sorted list; the original stays), \`reversed(x)\`, \`min(x)\`, \`max(x)\` (both also accept \`key=\`), \`sum(x)\`, \`len(x)\`.

**sort() vs sorted():** \`x.sort()\` changes \`x\` and returns \`None\`; \`sorted(x)\` leaves \`x\` alone and returns a new list. \`sorted\` also works on strings, tuples and anything else you can loop over.`,
      hi: `Baaki list methods cheezein dhoondhte hain aur kram mein lagaate hain:

| Method | Kya karta hai | Lautata hai |
|---|---|---|
| \`x.index(v)\` | **pehle** v ki position (na ho to ValueError) | int |
| \`x.index(v, start)\` | position \`start\` se dhoondho | int |
| \`x.count(v)\` | v kitni baar aata hai | int |
| \`x.sort()\` | list ko **jagah par** sort karta hai, chhota pehle | \`None\` |
| \`x.sort(reverse=True)\` | bada pehle | \`None\` |
| \`x.sort(key=func)\` | \`func(item)\` se sort, jaise \`key=len\`, \`key=str.lower\`, \`key=abs\` | \`None\` |
| \`x.reverse()\` | list jagah par ulti | \`None\` |
| \`x.copy()\` | shallow copy | nayi list |

Aur built-in functions: \`sorted(x)\` (**nayi** sorted list; original wahi rehti hai), \`reversed(x)\`, \`min(x)\`, \`max(x)\` (dono \`key=\` bhi lete hain), \`sum(x)\`, \`len(x)\`.

**sort() vs sorted():** \`x.sort()\` \`x\` ko badalta hai aur \`None\` lautata hai; \`sorted(x)\` \`x\` ko nahi chhoota aur nayi list lautata hai. \`sorted\` strings, tuples aur jis par bhi loop chale un sab par chalta hai.` },

    { h: { en: 'index() and count()', hi: 'index() aur count()' } },
    { title: { en: 'Finding positions and frequencies', hi: 'Positions aur frequency dhoondhna' },
      code: c`votes = ["BJP", "INC", "AAP", "INC", "BJP", "INC"]
print(votes.index("INC"), votes.index("INC", 2))
print(votes.count("INC"), votes.count("BSP"))

marks = [72, 95, 88, 95]
best = max(marks)
print("Top score", best, "first at position", marks.index(best))

if "AAP" in votes:
    print("AAP first appears at", votes.index("AAP"))` },
    { how: { en: `- **Line 2** first "INC" at 1; searching from position 2 finds the next one at 3.
- **Line 3** 3 votes for INC, 0 for a value that isn't there (no error).
- **Lines 5–7** \`max\` + \`index\` = "where is the top score?" → position 1.
- **Lines 9–10** \`index\` raises ValueError for a missing value, so check with \`in\` first.`,
      hi: `- **Line 2** pehla "INC" 1 par; position 2 se dhoondhne par agla 3 par.
- **Line 3** INC ke 3 vote, jo value nahi uske 0 (error nahi).
- **Line 5–7** \`max\` + \`index\` = "top score kahan hai?" → position 1.
- **Line 9–10** missing value par \`index\` ValueError deta hai, isliye pehle \`in\` se check.` } },

    { h: { en: 'sort() and sorted()', hi: 'sort() aur sorted()' } },
    { title: { en: 'In place vs a new list', hi: 'Jagah par vs nayi list' },
      code: c`marks = [72, 95, 64, 88]
ranked = sorted(marks, reverse=True)
print(ranked, marks)

marks.sort()
print(marks)
marks.sort(reverse=True)
print(marks)

result = marks.sort()
print(result)

names = ["ravi", "Asha", "meera", "Kabir"]
print(sorted(names))
print(sorted(names, key=str.lower))` },
    { how: { en: `- **Lines 2–3** \`sorted\` makes a new list [95, 88, 72, 64]; \`marks\` is unchanged.
- **Lines 5–8** \`sort()\` changes \`marks\` itself: ascending, then descending.
- **Lines 10–11** \`sort()\` returns None, so never write \`x = x.sort()\`.
- **Line 14** plain sorting puts capitals first: ['Asha', 'Kabir', 'meera', 'ravi'].
- **Line 15** \`key=str.lower\` compares the lowercase versions, so the case doesn't matter (the items themselves keep their case).`,
      hi: `- **Line 2–3** \`sorted\` nayi list banata hai [95, 88, 72, 64]; \`marks\` nahi badla.
- **Line 5–8** \`sort()\` \`marks\` ko hi badalta hai: badhta kram, phir ghat-ta.
- **Line 10–11** \`sort()\` None lautata hai, isliye kabhi \`x = x.sort()\` mat likho.
- **Line 14** saada sorting capitals pehle rakhta hai: ['Asha', 'Kabir', 'meera', 'ravi'].
- **Line 15** \`key=str.lower\` lowercase versions compare karta hai, isliye case maayne nahi (items khud apna case rakhte hain).` } },

    { h: { en: 'Sorting with a key', hi: 'key ke saath sort' } },
    { en: `\`key\` is a function Python calls on **each item** to get the value to sort by. The items aren't changed; only the order. Useful built-in keys: \`len\` (by length), \`abs\` (by distance from 0), \`str.lower\` (ignore case), \`int\`/\`float\` (sort numeric strings as numbers). Later you'll write your own keys with \`lambda\` (e.g. sort students by marks).

Python's sort is **stable**: items with equal keys keep their original order. That lets you sort by several things in steps.`,
      hi: `\`key\` ek function hai jise Python **har item** par call karke sort ki value leta hai. Items nahi badalte; sirf kram. Kaam ki built-in keys: \`len\` (lambai se), \`abs\` (0 se doori), \`str.lower\` (case ignore), \`int\`/\`float\` (numeric strings ko numbers ki tarah sort). Aage \`lambda\` se apni keys likhoge (jaise students ko marks se sort).

Python ka sort **stable** hai: barabar key wale items apna original kram rakhte hain. Isse kai cheezon se kadam-dar-kadam sort kar sakte ho.` },
    { title: { en: 'Keys: length, distance, numbers in text', hi: 'Keys: lambai, doori, text mein numbers' },
      code: c`words = ["banana", "fig", "apple", "kiwi", "date"]
print(sorted(words, key=len))
print(max(words, key=len), min(words, key=len))

temps = [-7, 3, -1, 10, -12]
print(sorted(temps, key=abs))
print(min(temps, key=abs))

ids = ["10", "9", "100", "25"]
print(sorted(ids), sorted(ids, key=int))` },
    { how: { en: `- **Line 2** by length, equal lengths keep their order (stable): ['fig', 'kiwi', 'date', 'apple', 'banana'].
- **Line 3** longest "banana", shortest "fig" (\`max/min\` accept \`key\` too).
- **Line 6** by distance from zero: [-1, 3, -7, 10, -12]. **Line 7** the reading closest to 0 → -1.
- **Line 10** as text "100" < "25" < "9"; with \`key=int\` they sort as numbers: ['9', '10', '25', '100'].`,
      hi: `- **Line 2** lambai se, barabar lambai apna kram rakhti hai (stable): ['fig', 'kiwi', 'date', 'apple', 'banana'].
- **Line 3** sabse lamba "banana", sabse chhota "fig" (\`max/min\` bhi \`key\` lete hain).
- **Line 6** zero se doori se: [-1, 3, -7, 10, -12]. **Line 7** 0 ke sabse paas ki reading → -1.
- **Line 10** text ki tarah "100" < "25" < "9"; \`key=int\` se numbers ki tarah: ['9', '10', '25', '100'].` } },

    { h: { en: 'reverse() and what sorting is for', hi: 'reverse() aur sorting kis kaam ki' } },
    { title: { en: 'Median, top-k and duplicates after sorting', hi: 'Sorting ke baad median, top-k aur duplicates' },
      code: c`data = [7, 2, 9, 4, 5, 9, 1]
data.reverse()
print(data)

s = sorted(data)
n = len(s)
median = s[n // 2] if n % 2 else (s[n // 2 - 1] + s[n // 2]) / 2
print("Sorted:", s, "Median:", median)
print("Top 3:", s[-3:][::-1], "Bottom 2:", s[:2])

has_dup = False
for a, b in zip(s, s[1:]):
    if a == b:
        has_dup = True
print("Duplicates?", has_dup)` },
    { how: { en: `- **Line 2** reverse in place (not sorted, just backwards) → [1, 9, 5, 4, 9, 2, 7].
- **Lines 5–8** the **median** (middle value), a key statistic: sort, then take the middle item (or the average of the two middle items when the count is even) → 5.
- **Line 9** after sorting, the largest are at the end and the smallest at the start.
- **Lines 11–15** after sorting, equal values sit next to each other, so one pass over neighbours finds duplicates → True. Sorting first is a common trick to make problems easier.`,
      hi: `- **Line 2** jagah par ulta (sort nahi, bas peeche se) → [1, 9, 5, 4, 9, 2, 7].
- **Line 5–8** **median** (beech ki value), ek zaroori statistic: sort karo, phir beech ka item lo (ginti even ho to beech ke do ka average) → 5.
- **Line 9** sort ke baad sabse bade end mein aur sabse chhote shuru mein.
- **Line 11–15** sort ke baad barabar values paas-paas baithti hain, isliye padosiyon par ek pass duplicates dhoondh leta hai → True. Pehle sort karna problems aasaan karne ki aam trick hai.` } },
    { tip: { en: `Sorting n items takes about n·log n steps, much faster than comparing every pair (n²). For searching a **sorted** list quickly, the \`bisect\` module does binary search: \`bisect.bisect_left(s, x)\` finds where x belongs in about log₂ n steps. The DSA course covers how both work.`,
      hi: `n items sort karne mein lagbhag n·log n steps lagte hain, har jodi compare karne (n²) se kaafi tez. **Sorted** list mein jaldi dhoondhne ke liye \`bisect\` module binary search karta hai: \`bisect.bisect_left(s, x)\` lagbhag log₂ n steps mein batata hai x kahan aayega. Dono kaise kaam karte hain, DSA course mein.` } },

    { h: { en: 'Practice: quick check', hi: 'Practice: jaldi check' } },
    { quiz: [
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'x = ["a", "b", "a", "c"]\nprint(x.index("a"), x.count("a"))', answer: '0 2', out: true, why: { en: 'First at 0; appears twice.', hi: 'Pehla 0 par; do baar.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'x = [3, 1, 2]\nprint(sorted(x), x)', answer: '[1, 2, 3] [3, 1, 2]', out: true, why: { en: 'sorted makes a new list.', hi: 'sorted nayi list banata hai.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'x = [3, 1, 2]\nx.sort()\nprint(x)', answer: '[1, 2, 3]', out: true, why: { en: 'sort changes x.', hi: 'sort x badalta hai.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'x = [3, 1, 2]\nprint(x.sort())', answer: 'None', out: true, why: { en: 'sort returns None.', hi: 'sort None lautata hai.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print(sorted(["bb", "a", "ccc"], key=len, reverse=True))', answer: "['ccc', 'bb', 'a']", out: true, why: { en: 'Longest first.', hi: 'Sabse lamba pehle.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print(max([-9, 4, 7], key=abs))', answer: '-9', out: true, why: { en: '|-9| is the largest.', hi: '|-9| sabse bada.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print(sorted(["10", "9", "2"]))', answer: "['10', '2', '9']", out: true, why: { en: 'Strings sort character by character.', hi: 'Strings character-by-character sort hoti hain.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'x = [1, 2, 3]\nx.reverse()\nprint(x)', answer: '[3, 2, 1]', out: true, why: { en: 'Reversed in place.', hi: 'Jagah par ulta.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print(sorted("python"))', answer: "['h', 'n', 'o', 'p', 't', 'y']", out: true, why: { en: 'sorted works on any sequence and returns a list.', hi: 'sorted kisi bhi sequence par chalta hai aur list lautata hai.' } },
    ] },

    { h: { en: 'Practice: write the code', hi: 'Practice: code likho' } },
    { exercise: { task: { en: 'Print the position of the first `"Pune"` in `cities`, or `-1` if it is not there.', hi: '`cities` mein pehle `"Pune"` ki position print karo, na ho to `-1`.' }, starter: 'cities = ["Delhi", "Pune", "Goa", "Pune"]\n',
      test: c`for v in [["Delhi", "Pune", "Goa", "Pune"], ["Goa"], ["Pune"]]:
    assert rerun(cities=v) == str(v.index("Pune") if "Pune" in v else -1)`, solution: 'cities = ["Delhi", "Pune", "Goa", "Pune"]\nif "Pune" in cities:\n    print(cities.index("Pune"))\nelse:\n    print(-1)' } },
    { exercise: { task: { en: 'Print how many times `"yes"` appears in `answers` and how many times `"no"` appears, on one line.', hi: '`answers` mein `"yes"` kitni baar aur `"no"` kitni baar aata hai, ek line mein print karo.' }, starter: 'answers = ["yes", "no", "yes", "yes", "no"]\n',
      test: c`for v in [["yes", "no", "yes", "yes", "no"], [], ["no"]]:
    assert rerun(answers=v) == f"{v.count('yes')} {v.count('no')}"`, solution: 'answers = ["yes", "no", "yes", "yes", "no"]\nprint(answers.count("yes"), answers.count("no"))' } },
    { exercise: { task: { en: 'Print the position of the largest number in `nums` (first one if tied) using `max` and `index`.', hi: '`max` aur `index` se `nums` ke sabse bade number ki position print karo (barabari mein pehli).' }, starter: 'nums = [4, 9, 2, 9, 1]\n',
      test: c`for v in [[4, 9, 2, 9, 1], [5], [-1, -3]]:
    assert rerun(nums=v) == str(v.index(max(v)))`, solution: 'nums = [4, 9, 2, 9, 1]\nprint(nums.index(max(nums)))' } },
    { exercise: { task: { en: 'Sort `marks` from highest to lowest **in place** and print it.', hi: '`marks` ko sabse zyada se sabse kam tak **jagah par** sort karke print karo.' }, starter: 'marks = [72, 95, 64, 88]\n',
      test: c`import linecache
assert ".sort(" in "".join(linecache.getlines("main.py")), "Use the sort() method"
for v in [[72, 95, 64, 88], [1], [3, 3, 1]]:
    assert rerun(marks=v) == str(sorted(v, reverse=True))`, solution: 'marks = [72, 95, 64, 88]\nmarks.sort(reverse=True)\nprint(marks)' } },
    { exercise: { task: { en: 'Print a sorted **copy** of `nums`, then print `nums` to show it is unchanged.', hi: '`nums` ki sorted **copy** print karo, phir `nums` print karke dikhao ki wo nahi badli.' }, starter: 'nums = [5, 3, 8, 1]\n',
      test: c`for v in [[5, 3, 8, 1], [2, 1]]:
    assert rerun(nums=v) == f"{sorted(v)}\n{v}"`, solution: 'nums = [5, 3, 8, 1]\nprint(sorted(nums))\nprint(nums)' } },
    { exercise: { task: { en: 'Sort `names` alphabetically **ignoring case** and print the list.', hi: '`names` ko **case ignore karke** alphabetically sort karo aur list print karo.' }, starter: 'names = ["ravi", "Asha", "meera", "Kabir"]\n',
      test: c`for v in [["ravi", "Asha", "meera", "Kabir"], ["b", "A"]]:
    assert rerun(names=v) == str(sorted(v, key=str.lower))`, solution: 'names = ["ravi", "Asha", "meera", "Kabir"]\nnames.sort(key=str.lower)\nprint(names)' } },
    { exercise: { task: { en: 'Print the words of `sentence` sorted from longest to shortest (equal lengths keep their order).', hi: '`sentence` ke shabd sabse lambe se sabse chhote tak sort karke print karo (barabar lambai apna kram rakhe).' }, starter: 'sentence = "data science needs python and maths"\n',
      test: c`for v in ["data science needs python and maths", "a bb ccc"]:
    assert rerun(sentence=v) == str(sorted(v.split(), key=len, reverse=True))`, solution: 'sentence = "data science needs python and maths"\nprint(sorted(sentence.split(), key=len, reverse=True))' } },
    { exercise: { task: { en: 'Print the median of `nums` (middle value after sorting; average of the two middle values if the count is even).', hi: '`nums` ka median print karo (sort ke baad beech ki value; ginti even ho to beech ki do values ka average).' }, starter: 'nums = [7, 2, 9, 4, 5]\n',
      test: c`import statistics
for v in [[7, 2, 9, 4, 5], [1, 2, 3, 4], [5], [3, 1]]:
    assert rerun(nums=v) == str(statistics.median(v)), f"For {v}"`, solution: 'nums = [7, 2, 9, 4, 5]\ns = sorted(nums)\nn = len(s)\nif n % 2 == 1:\n    print(s[n // 2])\nelse:\n    print((s[n // 2 - 1] + s[n // 2]) / 2)' } },
    { exercise: { task: { en: 'Print the 3 smallest numbers of `nums` in ascending order, as a list.', hi: '`nums` ke 3 sabse chhote numbers badhte kram mein list ki tarah print karo.' }, starter: 'nums = [40, 10, 30, 50, 20]\n',
      test: c`for v in [[40, 10, 30, 50, 20], [3, 1, 2], [9, 9, 1, 0]]:
    assert rerun(nums=v) == str(sorted(v)[:3])`, solution: 'nums = [40, 10, 30, 50, 20]\nprint(sorted(nums)[:3])' } },
    { exercise: { task: { en: 'The IDs in `ids` are numbers stored as text. Print them sorted **as numbers** (still as text).', hi: '`ids` mein IDs text ki tarah rakhe numbers hain. Unhe **numbers ki tarah** sort karke print karo (text hi rehne do).' }, starter: 'ids = ["10", "9", "100", "25"]\n',
      test: c`for v in [["10", "9", "100", "25"], ["2", "11"]]:
    assert rerun(ids=v) == str(sorted(v, key=int))`, solution: 'ids = ["10", "9", "100", "25"]\nprint(sorted(ids, key=int))' } },
    { exercise: { task: { en: 'Print the reading in `temps` that is closest to 0 (use `min` with `key=abs`).', hi: '`temps` mein 0 ke sabse paas wali reading print karo (`key=abs` ke saath `min`).' }, starter: 'temps = [-7, 3, -1, 10, -12]\n',
      test: c`for v in [[-7, 3, -1, 10, -12], [5], [-2, 8]]:
    assert rerun(temps=v) == str(min(v, key=abs))`, solution: 'temps = [-7, 3, -1, 10, -12]\nprint(min(temps, key=abs))' } },
    { exercise: { task: { en: '[LeetCode 977](https://leetcode.com/problems/squares-of-a-sorted-array/) Squares of a Sorted Array: print the squares of `nums` in non-decreasing order.', hi: '[LeetCode 977](https://leetcode.com/problems/squares-of-a-sorted-array/) Squares of a Sorted Array: `nums` ke squares badhte kram mein print karo.' }, starter: 'nums = [-4, -1, 0, 3, 10]\n',
      test: c`for v in [[-4, -1, 0, 3, 10], [-7, -3, 2, 3, 11], [1]]:
    assert rerun(nums=v) == str(sorted(x * x for x in v))`, solution: 'nums = [-4, -1, 0, 3, 10]\nsquares = []\nfor n in nums:\n    squares.append(n * n)\nsquares.sort()\nprint(squares)' } },
    { exercise: { task: { en: '[LeetCode 1051](https://leetcode.com/problems/height-checker/) Height Checker: students should stand in non-decreasing order of height. Print how many are standing in the wrong place compared with the sorted order.', hi: '[LeetCode 1051](https://leetcode.com/problems/height-checker/) Height Checker: students ko height ke badhte kram mein khada hona chahiye. Sorted kram ke mukable kitne galat jagah khade hain print karo.' }, starter: 'heights = [1, 1, 4, 2, 1, 3]\n',
      test: c`for v in [[1, 1, 4, 2, 1, 3], [5, 1, 2, 3, 4], [1, 2, 3]]:
    assert rerun(heights=v) == str(sum(a != b for a, b in zip(v, sorted(v))))`, solution: 'heights = [1, 1, 4, 2, 1, 3]\nexpected = sorted(heights)\ncount = 0\nfor a, b in zip(heights, expected):\n    if a != b:\n        count += 1\nprint(count)' } },
    { exercise: { task: { en: '[LeetCode 1502](https://leetcode.com/problems/can-make-arithmetic-progression-from-sequence/): print `True` if the numbers can be rearranged so that every difference between neighbours is the same.', hi: '[LeetCode 1502](https://leetcode.com/problems/can-make-arithmetic-progression-from-sequence/): agar numbers ko aise lagaaya ja sake ki padosiyon ka har farak same ho to `True` print karo.' }, starter: 'arr = [3, 5, 1]\n',
      test: c`for v in [[3, 5, 1], [1, 2, 4], [7, 7, 7], [10, 0]]:
    s = sorted(v)
    assert rerun(arr=v) == str(all(b - a == s[1] - s[0] for a, b in zip(s, s[1:])))`, solution: 'arr = [3, 5, 1]\ns = sorted(arr)\ndiff = s[1] - s[0]\nok = True\nfor a, b in zip(s, s[1:]):\n    if b - a != diff:\n        ok = False\nprint(ok)' } },
    { exercise: { task: { en: '[LeetCode 2089](https://leetcode.com/problems/find-target-indices-after-sorting-array/): sort `nums` and print the list of positions where `target` appears.', hi: '[LeetCode 2089](https://leetcode.com/problems/find-target-indices-after-sorting-array/): `nums` sort karo aur jahan `target` aata hai un positions ki list print karo.' }, starter: 'nums = [1, 2, 5, 2, 3]\ntarget = 2\n',
      test: c`for v, t in [([1, 2, 5, 2, 3], 2), ([1, 2, 5, 2, 3], 5), ([1, 2], 9)]:
    s = sorted(v)
    assert rerun(nums=v, target=t) == str([i for i, x in enumerate(s) if x == t])`, solution: 'nums = [1, 2, 5, 2, 3]\ntarget = 2\nnums.sort()\nresult = []\nfor i, x in enumerate(nums):\n    if x == target:\n        result.append(i)\nprint(result)' } },
    { exercise: { task: { en: '[LeetCode 1460](https://leetcode.com/problems/make-two-arrays-equal-by-reversing-subarrays/): you may reverse any part of `arr` as often as you like. Print `True` if you can make it equal to `target` (hint: that\'s possible exactly when both have the same items).', hi: '[LeetCode 1460](https://leetcode.com/problems/make-two-arrays-equal-by-reversing-subarrays/): `arr` ka koi bhi hissa jitni baar chaho ulta kar sakte ho. Agar use `target` ke barabar bana sako to `True` print karo (hint: ye tabhi mumkin hai jab dono mein same items hon).' }, starter: 'target = [1, 2, 3, 4]\narr = [2, 4, 1, 3]\n',
      test: c`for t, a in [([1, 2, 3, 4], [2, 4, 1, 3]), ([7], [7]), ([3, 7, 9], [3, 7, 11])]:
    assert rerun(target=t, arr=a) == str(sorted(t) == sorted(a))`, solution: 'target = [1, 2, 3, 4]\narr = [2, 4, 1, 3]\nprint(sorted(target) == sorted(arr))' } },
    { exercise: { task: { en: 'Print `True` if `nums` contains any duplicate ([LeetCode 217](https://leetcode.com/problems/contains-duplicate/) idea): sort a copy and compare neighbours.', hi: 'Agar `nums` mein koi duplicate hai to `True` print karo ([LeetCode 217](https://leetcode.com/problems/contains-duplicate/) idea): copy sort karke padosi compare karo.' }, starter: 'nums = [1, 2, 3, 1]\n',
      test: c`for v in [[1, 2, 3, 1], [1, 2, 3, 4], [1, 1, 1, 3, 3, 4, 3, 2, 4, 2], [5]]:
    assert rerun(nums=v) == str(len(set(v)) != len(v))`, solution: 'nums = [1, 2, 3, 1]\ns = sorted(nums)\ndup = False\nfor a, b in zip(s, s[1:]):\n    if a == b:\n        dup = True\n        break\nprint(dup)' } },
  ],
};
