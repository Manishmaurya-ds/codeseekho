// Python › Loops › 4. Nested loops and patterns. Original lesson written for CodeSeekho.
const c = String.raw;

export default {
  id: 'nested-loops',
  title: { en: 'Nested loops, grids and star patterns', hi: 'Nested loops, grids aur star patterns' },
  blocks: [
    { en: `A **nested loop** is a loop inside another loop. For **every** round of the outer loop, the inner loop runs **completely**. If the outer loop runs 3 times and the inner 4 times, the inner body runs 3 × 4 = **12** times.

Nested loops are how you work with anything two-dimensional: rows and columns of a table, pixels of an image (height × width), a chessboard, a seating plan, a matrix in maths and machine learning. They are also how you compare **every pair** of items (all students with all other students).

**Cost:** with n items, comparing every pair takes about n × n steps. For 1,000 items that's a million steps (fine); for 1,000,000 items it's a trillion (too slow). In algorithm language this is **O(n²)** ("order n squared"). Later, the DSA course shows faster ways for many such problems.`,
      hi: `**Nested loop** ek loop ke andar doosra loop hai. Bahar wale loop ke **har** round ke liye andar wala loop **poora** chalta hai. Bahar wala 3 baar aur andar wala 4 baar chale to andar ki body 3 × 4 = **12** baar chalti hai.

Kuch bhi do-dimensional ho uske saath nested loops se hi kaam hota hai: table ki rows aur columns, image ke pixels (height × width), chessboard, seating plan, maths aur machine learning ka matrix. **Har jodi** compare karne ka tareeka bhi yahi hai (sab students ko baaki sab se).

**Kharcha:** n items mein har jodi compare karne mein lagbhag n × n steps lagte hain. 1,000 items ke liye das lakh steps (theek); 1,000,000 items ke liye ek trillion (bahut dheema). Algorithm ki bhasha mein ye **O(n²)** ("order n squared") hai. Aage DSA course aise kai problems ke tez tareeke dikhata hai.` },

    { h: { en: 'How the inner loop repeats', hi: 'Andar wala loop kaise repeat hota hai' } },
    { title: { en: 'Watching both counters', hi: 'Dono counters dekhna' },
      code: c`for i in range(1, 4):
    for j in range(1, 3):
        print(f"i={i}, j={j}")
    print("--- end of row", i)

count = 0
for i in range(3):
    for j in range(4):
        count += 1
print("Inner body ran", count, "times")` },
    { how: { en: `- **Lines 1–4** for i = 1 the inner loop prints j = 1 and j = 2, then "end of row 1"; then i = 2 does the same, then i = 3. The inner loop **restarts** from the beginning for every i.
- **Line 4** is indented once (inside the outer loop only), so it runs once per row.
- **Lines 6–10** 3 × 4 = 12.`,
      hi: `- **Line 1–4** i = 1 ke liye andar wala loop j = 1 aur j = 2 print karta hai, phir "end of row 1"; phir i = 2 wahi karta hai, phir i = 3. Andar wala loop har i ke liye shuru se **dobara** chalta hai.
- **Line 4** ek baar indent hai (sirf bahar wale loop ke andar), isliye har row mein ek baar chalti hai.
- **Line 6–10** 3 × 4 = 12.` } },

    { h: { en: 'Tables and grids', hi: 'Tables aur grids' } },
    { title: { en: 'A multiplication grid', hi: 'Guna ki grid' },
      code: c`n = 5
for i in range(1, n + 1):
    for j in range(1, n + 1):
        print(f"{i * j:4}", end="")
    print()` },
    { how: { en: `- The outer loop picks the **row** i, the inner loop walks the **columns** j.
- \`end=""\` keeps a row on one line; \`:4\` gives every number 4 characters so the columns line up.
- The empty \`print()\` after the inner loop moves to the next line. Forgetting it puts all 25 numbers on one line!`,
      hi: `- Bahar wala loop **row** i chunta hai, andar wala **columns** j par chalta hai.
- \`end=""\` ek row ek line mein rakhta hai; \`:4\` har number ko 4 characters deta hai taaki columns seedhe rahein.
- Andar wale loop ke baad khaali \`print()\` agli line par le jaata hai. Ise bhoolne par saare 25 numbers ek line mein!` } },
    { title: { en: 'Looping over a list of lists', hi: 'Lists ki list par loop' },
      code: c`marks = [
    [72, 88, 95],
    [64, 70, 58],
    [90, 92, 99],
]
for row in marks:
    total = 0
    for m in row:
        total += m
    print(row, "total", total)

grand = 0
for row in marks:
    for m in row:
        grand += m
print("Grand total:", grand)` },
    { how: { en: `- **Lines 1–5** a **2-D list**: each item is itself a list (one student's three marks). This is how a table or matrix is stored in plain Python.
- **Lines 6–10** the outer loop gives one row; the inner loop adds that row's marks. \`total = 0\` sits **inside** the outer loop so it resets for each student.
- **Lines 12–15** to total everything, the starting value goes **before both** loops → 728.`,
      hi: `- **Line 1–5** **2-D list**: har item khud ek list hai (ek student ke teen marks). Saade Python mein table ya matrix aise hi rakha jaata hai.
- **Line 6–10** bahar wala loop ek row deta hai; andar wala us row ke marks jodta hai. \`total = 0\` bahar wale loop ke **andar** hai taaki har student ke liye reset ho.
- **Line 12–15** sab kuch jodne ke liye shuruaati value **dono** loops se **pehle** → 728.` } },

    { h: { en: 'Star patterns', hi: 'Star patterns' } },
    { en: `Pattern printing is a favourite way to practise nested loops (and a common first-round test question). The trick: work out **how many** spaces and stars row \`i\` needs, as a formula in \`i\`. In Python, string repetition (\`"*" * i\`) often replaces the inner loop entirely, but writing the inner loop yourself is good practice.`,
      hi: `Pattern printing nested loops ki practice ka pasandida tareeka hai (aur pehle round ka aam test sawaal). Trick: row \`i\` ko **kitne** spaces aur stars chahiye, ye \`i\` ke formula ki tarah nikaalo. Python mein string repetition (\`"*" * i\`) aksar andar wale loop ki jagah le leta hai, par andar wala loop khud likhna acchi practice hai.` },
    { title: { en: 'Right triangle, two ways', hi: 'Right triangle, do tareeke se' },
      code: c`n = 4
for i in range(1, n + 1):
    for j in range(i):
        print("*", end="")
    print()

for i in range(1, n + 1):
    print("*" * i)` },
    { how: { en: `- **Lines 2–5** row i prints i stars with an inner loop.
- **Lines 7–8** the same triangle using repetition. Output for both:
\`\`\`
*
**
***
****
\`\`\``,
      hi: `- **Line 2–5** row i andar wale loop se i stars print karti hai.
- **Line 7–8** wahi triangle repetition se. Dono ka output:
\`\`\`
*
**
***
****
\`\`\`` } },
    { title: { en: 'Pyramid and inverted triangle', hi: 'Pyramid aur ulta triangle' },
      code: c`n = 4
for i in range(1, n + 1):
    print(" " * (n - i) + "*" * (2 * i - 1))

for i in range(n, 0, -1):
    print("*" * i)` },
    { how: { en: `- **Lines 2–3** row i of a pyramid has \`n - i\` spaces then \`2i - 1\` stars: (3, 1), (2, 3), (1, 5), (0, 7).
- **Lines 5–6** count i down from n to make an upside-down triangle.
\`\`\`
   *
  ***
 *****
*******
****
***
**
*
\`\`\``,
      hi: `- **Line 2–3** pyramid ki row i mein \`n - i\` spaces phir \`2i - 1\` stars: (3, 1), (2, 3), (1, 5), (0, 7).
- **Line 5–6** ulta triangle banane ke liye i ko n se neeche gino.
\`\`\`
   *
  ***
 *****
*******
****
***
**
*
\`\`\`` } },
    { title: { en: 'Number patterns', hi: 'Number patterns' },
      code: c`n = 4
for i in range(1, n + 1):
    for j in range(1, i + 1):
        print(j, end=" ")
    print()

num = 1
for i in range(1, n + 1):
    for j in range(i):
        print(num, end=" ")
        num += 1
    print()` },
    { how: { en: `- **Lines 2–5** row i counts 1 to i: "1", "1 2", "1 2 3", "1 2 3 4".
- **Lines 7–12** **Floyd's triangle**: one counter that keeps growing across rows: 1 / 2 3 / 4 5 6 / 7 8 9 10. Because \`num\` is created before both loops, it is never reset.`,
      hi: `- **Line 2–5** row i 1 se i tak ginti: "1", "1 2", "1 2 3", "1 2 3 4".
- **Line 7–12** **Floyd's triangle**: ek counter jo rows ke paar badhta rehta hai: 1 / 2 3 / 4 5 6 / 7 8 9 10. \`num\` dono loops se pehle bana hai, isliye kabhi reset nahi hota.` } },

    { h: { en: 'Every pair', hi: 'Har jodi' } },
    { en: `To look at every **pair** of different items once, let the inner loop start **after** the outer index: \`for i in range(n): for j in range(i + 1, n):\`. This visits n(n−1)/2 pairs, never pairing an item with itself and never repeating (a, b) as (b, a).`,
      hi: `Har alag items ki **jodi** ek baar dekhne ke liye andar wala loop bahar wale index ke **baad** se shuru karo: \`for i in range(n): for j in range(i + 1, n):\`. Ye n(n−1)/2 jodiyaan dekhta hai, item ko khud se kabhi nahi jodta aur (a, b) ko (b, a) ki tarah dobara nahi.` },
    { title: { en: 'Pairs that add up to a target', hi: 'Target ke barabar jodne wali jodiyaan' },
      code: c`nums = [2, 7, 11, 15, 4, 5]
target = 9
for i in range(len(nums)):
    for j in range(i + 1, len(nums)):
        if nums[i] + nums[j] == target:
            print(f"nums[{i}] + nums[{j}] = {nums[i]} + {nums[j]}")

players = ["A", "B", "C", "D"]
matches = 0
for i in range(len(players)):
    for j in range(i + 1, len(players)):
        matches += 1
print("Matches in a round robin:", matches)` },
    { how: { en: `- **Lines 3–6** this is the straightforward solution of [LeetCode 1](https://leetcode.com/problems/two-sum/) "Two Sum": try every pair → (0, 1) 2 + 7 and (4, 5) 4 + 5. (The DSA course shows a one-pass solution with a dictionary.)
- **Lines 10–12** each pair of players meets once: 4 × 3 / 2 = 6 matches.`,
      hi: `- **Line 3–6** ye [LeetCode 1](https://leetcode.com/problems/two-sum/) "Two Sum" ka seedha solution hai: har jodi try karo → (0, 1) 2 + 7 aur (4, 5) 4 + 5. (DSA course dictionary wala one-pass solution dikhata hai.)
- **Line 10–12** har jodi khiladi ek baar milte hain: 4 × 3 / 2 = 6 matches.` } },
    { tip: { en: `Use clear names: \`row\`/\`col\` or \`i\`/\`j\` for grids, \`outer\`/\`inner\` when you're unsure. When a nested loop doesn't behave, add a temporary \`print(i, j)\` inside to watch the order in which things happen.`,
      hi: `Saaf naam rakho: grids ke liye \`row\`/\`col\` ya \`i\`/\`j\`, confused ho to \`outer\`/\`inner\`. Jab nested loop theek na chale, andar ek temporary \`print(i, j)\` daal kar dekho cheezein kis kram mein ho rahi hain.` } },

    { h: { en: 'Practice: quick check', hi: 'Practice: jaldi check' } },
    { quiz: [
      { q: { en: 'How many times is "x" printed?', hi: '"x" kitni baar print hoga?' }, code: 'for i in range(3):\n    for j in range(5):\n        print("x")', options: ['8', '15', '5', '3'], answer: 1, why: { en: '3 × 5.', hi: '3 × 5.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'for i in range(2):\n    for j in range(2):\n        print(i, j, end=" | ")', answer: '0 0 | 0 1 | 1 0 | 1 1 |', out: true, why: { en: 'The inner loop finishes before i changes.', hi: 'i badalne se pehle andar wala loop poora hota hai.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'for i in range(1, 4):\n    print("#" * i)', answer: '#\n##\n###', out: true, why: { en: 'Row i has i signs.', hi: 'Row i mein i signs.' } },
      { q: { en: 'How many pairs does this loop visit?', hi: 'Ye loop kitni jodiyaan dekhta hai?' }, code: 'n = 5\ncount = 0\nfor i in range(n):\n    for j in range(i + 1, n):\n        count += 1\nprint(count)', answer: '10', out: true, why: { en: '5 × 4 / 2.', hi: '5 × 4 / 2.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'grid = [[1, 2], [3, 4]]\ns = 0\nfor row in grid:\n    for x in row:\n        s += x\nprint(s)', answer: '10', out: true, why: { en: '1 + 2 + 3 + 4.', hi: '1 + 2 + 3 + 4.' } },
      { q: { en: 'In a pyramid of height n, how many stars are in row i?', hi: 'Height n ke pyramid ki row i mein kitne stars?' }, options: ['i', '2 * i - 1', 'n - i', '2 * i'], answer: 1, why: { en: '1, 3, 5, 7...', hi: '1, 3, 5, 7...' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'for i in range(3):\n    for j in range(i):\n        print(j, end="")\n    print("/", end="")', answer: '/0/01/', out: true, why: { en: 'Row 0 prints nothing, row 1 prints 0, row 2 prints 01.', hi: 'Row 0 kuch nahi, row 1 "0", row 2 "01".' } },
      { q: { en: 'Comparing every pair of n items takes roughly how many steps?', hi: 'n items ki har jodi compare karne mein lagbhag kitne steps?' }, options: ['n', 'n × n', '2n', 'log n'], answer: 1, why: { en: 'That\'s O(n²).', hi: 'Ye O(n²) hai.' } },
    ] },

    { h: { en: 'Practice: write the code', hi: 'Practice: code likho' } },
    { exercise: { task: { en: 'Print a right triangle of `n` rows using **nested loops** (row i has i stars, no spaces).', hi: '**Nested loops** se `n` rows ka right triangle print karo (row i mein i stars, bina spaces).' }, starter: 'n = 4\n',
      test: c`import linecache
assert "".join(linecache.getlines("main.py")).count("for") >= 2, "Use two loops"
for v in [4, 1, 6]:
    assert rerun(n=v) == "\n".join("*" * i for i in range(1, v + 1))`, solution: 'n = 4\nfor i in range(1, n + 1):\n    for j in range(i):\n        print("*", end="")\n    print()' } },
    { exercise: { task: { en: 'Print an inverted right triangle of `n` rows: the first row has n `#`, the last has 1.', hi: '`n` rows ka ulta right triangle print karo: pehli row mein n `#`, aakhri mein 1.' }, starter: 'n = 4\n',
      test: c`for v in [4, 1, 5]:
    assert rerun(n=v) == "\n".join("#" * i for i in range(v, 0, -1))`, solution: 'n = 4\nfor i in range(n, 0, -1):\n    print("#" * i)' } },
    { exercise: { task: { en: 'Print a square of `n` × `n` stars separated by spaces (`* * *`).', hi: '`n` × `n` stars ka square spaces ke saath print karo (`* * *`).' }, starter: 'n = 3\n',
      test: c`for v in [3, 1, 5]:
    assert rerun(n=v) == "\n".join(" ".join("*" * v) for _ in range(v))`, solution: 'n = 3\nfor i in range(n):\n    for j in range(n):\n        print("*", end=" ")\n    print()' } },
    { exercise: { task: { en: 'Print a pyramid of `n` rows, centred with spaces on the left (row i: `n - i` spaces and `2i - 1` stars). Rows have no trailing spaces. Use `.` instead of space so you can see it: `...*`, `..***`, ...', hi: '`n` rows ka pyramid print karo, left mein padding (row i: `n - i` padding aur `2i - 1` stars). Padding ke liye space ki jagah `.` use karo taaki dikhe: `...*`, `..***`, ...' }, starter: 'n = 4\n',
      test: c`for v in [4, 1, 3]:
    assert rerun(n=v) == "\n".join("." * (v - i) + "*" * (2 * i - 1) for i in range(1, v + 1))`, solution: 'n = 4\nfor i in range(1, n + 1):\n    print("." * (n - i) + "*" * (2 * i - 1))' } },
    { exercise: { task: { en: 'Print the number triangle: row i contains the numbers 1 to i separated by spaces.', hi: 'Number triangle print karo: row i mein 1 se i tak numbers spaces ke saath.' }, starter: 'n = 4\n',
      test: c`for v in [4, 1, 6]:
    assert rerun(n=v) == "\n".join(" ".join(str(j) for j in range(1, i + 1)) for i in range(1, v + 1))`, solution: 'n = 4\nfor i in range(1, n + 1):\n    for j in range(1, i + 1):\n        print(j, end=" ")\n    print()' } },
    { exercise: { task: { en: 'Print the triangle where row i repeats the number i, i times (`1`, `2 2`, `3 3 3`...).', hi: 'Aisa triangle print karo jisme row i mein number i, i baar ho (`1`, `2 2`, `3 3 3`...).' }, starter: 'n = 4\n',
      test: c`for v in [4, 1, 5]:
    assert rerun(n=v) == "\n".join(" ".join([str(i)] * i) for i in range(1, v + 1))`, solution: 'n = 4\nfor i in range(1, n + 1):\n    for _ in range(i):\n        print(i, end=" ")\n    print()' } },
    { exercise: { task: { en: "Print Floyd's triangle with `n` rows: consecutive numbers starting at 1, row i has i numbers.", hi: '`n` rows ka Floyd\'s triangle print karo: 1 se lagaatar numbers, row i mein i numbers.' }, starter: 'n = 4\n',
      test: c`for v in [4, 1, 5]:
    rows, k = [], 1
    for i in range(1, v + 1):
        rows.append(" ".join(str(x) for x in range(k, k + i)))
        k += i
    assert rerun(n=v) == "\n".join(rows)`, solution: 'n = 4\nnum = 1\nfor i in range(1, n + 1):\n    for _ in range(i):\n        print(num, end=" ")\n        num += 1\n    print()' } },
    { exercise: { task: { en: 'Print the `n` × `n` multiplication grid, each number right-aligned in width 4.', hi: '`n` × `n` guna grid print karo, har number width 4 mein right-aligned.' }, starter: 'n = 5\n',
      test: c`for v in [5, 1, 10]:
    assert rerun(n=v) == "\n".join("".join(f"{i * j:4}" for j in range(1, v + 1)) for i in range(1, v + 1)).strip()`, solution: 'n = 5\nfor i in range(1, n + 1):\n    for j in range(1, n + 1):\n        print(f"{i * j:4}", end="")\n    print()' } },
    { exercise: { task: { en: 'Print an `n` × `n` chessboard of `#` (dark) and `.` (light): the top-left square is `#`, and squares alternate along rows and columns.', hi: '`#` (dark) aur `.` (light) ka `n` × `n` chessboard print karo: upar-left square `#`, aur rows aur columns mein baari-baari.' }, starter: 'n = 4\n',
      test: c`for v in [4, 1, 5]:
    assert rerun(n=v) == "\n".join("".join("#" if (r + col) % 2 == 0 else "." for col in range(v)) for r in range(v))`, solution: 'n = 4\nfor r in range(n):\n    for col in range(n):\n        if (r + col) % 2 == 0:\n            print("#", end="")\n        else:\n            print(".", end="")\n    print()' } },
    { exercise: { task: { en: 'Print the total of each row of the 2-D list `marks`, one per line.', hi: '2-D list `marks` ki har row ka total, har line mein ek print karo.' }, starter: 'marks = [[72, 88, 95], [64, 70, 58], [90, 92, 99]]\n',
      test: c`for v in [[[72, 88, 95], [64, 70, 58], [90, 92, 99]], [[1]], [[1, 2], [3, 4], [5, 6]]]:
    assert rerun(marks=v) == "\n".join(str(sum(r)) for r in v)`, solution: 'marks = [[72, 88, 95], [64, 70, 58], [90, 92, 99]]\nfor row in marks:\n    total = 0\n    for m in row:\n        total += m\n    print(total)' } },
    { exercise: { task: { en: '[LeetCode 1672](https://leetcode.com/problems/richest-customer-wealth/) Richest Customer Wealth: each row of `accounts` is one customer\'s money in different banks. Print the largest row total, using nested loops.', hi: '[LeetCode 1672](https://leetcode.com/problems/richest-customer-wealth/) Richest Customer Wealth: `accounts` ki har row ek customer ka alag banks mein paisa hai. Nested loops se sabse bada row total print karo.' }, starter: 'accounts = [[1, 5], [7, 3], [3, 5]]\n',
      test: c`for v in [[[1, 5], [7, 3], [3, 5]], [[1, 2, 3], [3, 2, 1]], [[2, 8, 7], [7, 1, 3], [1, 9, 5]]]:
    assert rerun(accounts=v) == str(max(sum(r) for r in v))`, solution: 'accounts = [[1, 5], [7, 3], [3, 5]]\nrichest = 0\nfor customer in accounts:\n    wealth = 0\n    for money in customer:\n        wealth += money\n    if wealth > richest:\n        richest = wealth\nprint(richest)' } },
    { exercise: { task: { en: 'Print the sum of the main diagonal (top-left to bottom-right) of the square grid `m`.', hi: 'Square grid `m` ke main diagonal (upar-left se neeche-right) ka jod print karo.' }, starter: 'm = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]\n',
      test: c`for v in [[[1, 2, 3], [4, 5, 6], [7, 8, 9]], [[5]], [[1, 1], [1, 1]]]:
    assert rerun(m=v) == str(sum(v[i][i] for i in range(len(v))))`, solution: 'm = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]\ntotal = 0\nfor i in range(len(m)):\n    total += m[i][i]\nprint(total)' } },
    { exercise: { task: { en: 'Print every pair of positions `(i, j)` with `i < j` whose numbers add up to `target`, one pair per line like `0 1`.', hi: 'Har positions ki jodi `(i, j)` jahan `i < j` aur numbers ka jod `target` ho, har line mein ek jodi `0 1` ki tarah print karo.' }, starter: 'nums = [2, 7, 11, 15, 4, 5]\ntarget = 9\n',
      test: c`for nums, t in [([2, 7, 11, 15, 4, 5], 9), ([3, 3], 6), ([1, 2], 10)]:
    out = [f"{i} {j}" for i in range(len(nums)) for j in range(i + 1, len(nums)) if nums[i] + nums[j] == t]
    assert rerun(nums=nums, target=t) == "\n".join(out)`, solution: 'nums = [2, 7, 11, 15, 4, 5]\ntarget = 9\nfor i in range(len(nums)):\n    for j in range(i + 1, len(nums)):\n        if nums[i] + nums[j] == target:\n            print(i, j)' } },
    { exercise: { task: { en: '[LeetCode 1512](https://leetcode.com/problems/number-of-good-pairs/) Number of Good Pairs: count pairs `i < j` with `nums[i] == nums[j]`.', hi: '[LeetCode 1512](https://leetcode.com/problems/number-of-good-pairs/) Number of Good Pairs: aisi jodiyaan `i < j` gino jahan `nums[i] == nums[j]`.' }, starter: 'nums = [1, 2, 3, 1, 1, 3]\n',
      test: c`for v in [[1, 2, 3, 1, 1, 3], [1, 1, 1, 1], [1, 2, 3]]:
    assert rerun(nums=v) == str(sum(1 for i in range(len(v)) for j in range(i + 1, len(v)) if v[i] == v[j]))`, solution: 'nums = [1, 2, 3, 1, 1, 3]\ncount = 0\nfor i in range(len(nums)):\n    for j in range(i + 1, len(nums)):\n        if nums[i] == nums[j]:\n            count += 1\nprint(count)' } },
    { exercise: { task: { en: '[LeetCode 1365](https://leetcode.com/problems/how-many-numbers-are-smaller-than-the-current-number/): for each number, count how many numbers in the list are smaller than it, and print the counts as a list.', hi: '[LeetCode 1365](https://leetcode.com/problems/how-many-numbers-are-smaller-than-the-current-number/): har number ke liye gino ki list mein kitne numbers usse chhote hain, aur counts list ki tarah print karo.' }, starter: 'nums = [8, 1, 2, 2, 3]\n',
      test: c`for v in [[8, 1, 2, 2, 3], [6, 5, 4, 8], [7, 7, 7]]:
    assert rerun(nums=v) == str([sum(1 for y in v if y < x) for x in v])`, solution: 'nums = [8, 1, 2, 2, 3]\nresult = []\nfor x in nums:\n    count = 0\n    for y in nums:\n        if y < x:\n            count += 1\n    result.append(count)\nprint(result)' } },
    { exercise: { task: { en: 'Print every combination of a shirt colour and a pant colour as `red-black`, one per line, shirts in the outer loop.', hi: 'Shirt colour aur pant colour ka har combination `red-black` ki tarah, har line mein ek print karo, shirts bahar wale loop mein.' }, starter: 'shirts = ["red", "blue"]\npants = ["black", "grey", "white"]\n',
      test: c`for s, p in [(["red", "blue"], ["black", "grey", "white"]), (["x"], ["y"])]:
    assert rerun(shirts=s, pants=p) == "\n".join(f"{a}-{b}" for a in s for b in p)`, solution: 'shirts = ["red", "blue"]\npants = ["black", "grey", "white"]\nfor s in shirts:\n    for p in pants:\n        print(f"{s}-{p}")' } },
    { exercise: { task: { en: 'Print a hollow square of size `n` (n ≥ 2): `#` on the border, `.` inside.', hi: 'Size `n` (n ≥ 2) ka khokhla square print karo: border par `#`, andar `.`.' }, starter: 'n = 4\n',
      test: c`for v in [4, 2, 5]:
    rows = []
    for r in range(v):
        rows.append("".join("#" if r in (0, v - 1) or col in (0, v - 1) else "." for col in range(v)))
    assert rerun(n=v) == "\n".join(rows)`, solution: 'n = 4\nfor r in range(n):\n    for col in range(n):\n        if r == 0 or r == n - 1 or col == 0 or col == n - 1:\n            print("#", end="")\n        else:\n            print(".", end="")\n    print()' } },
  ],
};
