// Python › Loops › Pattern printing problems. Original lesson written for CodeSeekho.
const c = String.raw;

// Every test compares after removing spaces at line ends and around the whole output.
const N = c`def norm(text):
    return "\n".join(line.rstrip() for line in text.strip().splitlines())
`;

export default {
  id: 'pattern-printing',
  title: { en: 'Pattern printing: 30+ star, number and alphabet patterns', hi: 'Pattern printing: 30+ star, number aur alphabet patterns' },
  blocks: [
    { en: `Pattern questions appear in almost every first coding test for freshers (TCS, Infosys, Wipro, Accenture...). They train exactly the skill you need for grids, matrices and image processing: turning a picture into **rows**, and each row into **counts** of spaces and symbols.

**A method that works for every pattern:**
1. Draw the pattern for a small n (say 4) and number the rows: i = 1, 2, 3, 4 (or 0, 1, 2, 3).
2. For each row, write down **how many spaces** and **how many symbols** it has, and **which** symbols.
3. Find a formula in i (and n) for each count: spaces = n − i, stars = 2i − 1, and so on.
4. Code it: one loop over rows; inside, print the spaces, then the symbols (with an inner loop or with string repetition).
5. Check with n = 1 and n = 2.

| Row i (n = 4) | Spaces | Stars | Row |
|---|---|---|---|
| 1 | 3 = n − i | 1 = 2i − 1 | \`   *\` |
| 2 | 2 | 3 | \`  ***\` |
| 3 | 1 | 5 | \` *****\` |
| 4 | 0 | 7 | \`*******\` |

Patterns can be printed with nested loops (good practice) or with \`" " * k + "*" * m\` (shorter). The exercises check only the visible output, so either works, and spaces at the **end** of a line are ignored.`,
      hi: `Pattern sawaal freshers ke lagbhag har pehle coding test (TCS, Infosys, Wipro, Accenture...) mein aate hain. Ye wahi hunar sikhate hain jo grids, matrices aur image processing ke liye chahiye: tasveer ko **rows** mein, aur har row ko spaces aur symbols ki **ginti** mein badalna.

**Har pattern par chalne wala tareeka:**
1. Chhote n (jaise 4) ke liye pattern banao aur rows ko number do: i = 1, 2, 3, 4 (ya 0, 1, 2, 3).
2. Har row ke liye likho **kitne spaces** aur **kitne symbols** hain, aur **kaunse** symbols.
3. Har ginti ka i (aur n) mein formula nikaalo: spaces = n − i, stars = 2i − 1, waghaira.
4. Code karo: rows par ek loop; andar pehle spaces, phir symbols (inner loop se ya string repetition se).
5. n = 1 aur n = 2 se check karo.

| Row i (n = 4) | Spaces | Stars | Row |
|---|---|---|---|
| 1 | 3 = n − i | 1 = 2i − 1 | \`   *\` |
| 2 | 2 | 3 | \`  ***\` |
| 3 | 1 | 5 | \` *****\` |
| 4 | 0 | 7 | \`*******\` |

Patterns nested loops se (acchi practice) ya \`" " * k + "*" * m\` se (chhota) print kar sakte ho. Exercises sirf dikhne wala output check karte hain, isliye dono chalenge, aur line ke **end** ke spaces ignore hote hain.` },

    { h: { en: 'Triangles and pyramids', hi: 'Triangles aur pyramids' } },
    { title: { en: 'Right-aligned triangle (mirror)', hi: 'Right-aligned triangle (mirror)' },
      code: c`n = 5
for i in range(1, n + 1):
    print(" " * (n - i) + "*" * i)` },
    { how: { en: `Row i has n − i spaces, then i stars, so the right edge is straight.
\`\`\`
    *
   **
  ***
 ****
*****
\`\`\``,
      hi: `Row i mein n − i spaces, phir i stars, isliye right kinaara seedha.
\`\`\`
    *
   **
  ***
 ****
*****
\`\`\`` } },
    { title: { en: 'Diamond', hi: 'Diamond' },
      code: c`n = 4
for i in range(1, n + 1):
    print(" " * (n - i) + "*" * (2 * i - 1))
for i in range(n - 1, 0, -1):
    print(" " * (n - i) + "*" * (2 * i - 1))` },
    { how: { en: `A pyramid of n rows, then the same rows **backwards** without repeating the widest row (the second loop starts at n − 1).
\`\`\`
   *
  ***
 *****
*******
 *****
  ***
   *
\`\`\``,
      hi: `n rows ka pyramid, phir wahi rows **ulte kram** mein, sabse chaudi row dohraaye bina (doosra loop n − 1 se shuru).
\`\`\`
   *
  ***
 *****
*******
 *****
  ***
   *
\`\`\`` } },

    { h: { en: 'Hollow shapes', hi: 'Khokhle shapes' } },
    { en: `For hollow shapes, decide **for each position** whether it is on the border. Use an inner loop over columns and an \`if\`: print the symbol on the first/last row and the first/last column of the shape, a space everywhere else.`,
      hi: `Khokhle shapes ke liye **har position** ke liye tay karo ki wo border par hai ya nahi. Columns par inner loop aur \`if\` lo: shape ki pehli/aakhri row aur pehle/aakhri column par symbol, baaki har jagah space.` },
    { title: { en: 'Hollow pyramid', hi: 'Khokhla pyramid' },
      code: c`n = 5
for i in range(1, n + 1):
    row = ""
    for j in range(1, 2 * i):
        if j == 1 or j == 2 * i - 1 or i == n:
            row += "*"
        else:
            row += " "
    print(" " * (n - i) + row)` },
    { how: { en: `- Row i has 2i − 1 positions (j = 1 to 2i − 1).
- A star goes at the first position, the last position, and everywhere on the last row; spaces fill the inside.
\`\`\`
    *
   * *
  *   *
 *     *
*********
\`\`\``,
      hi: `- Row i mein 2i − 1 positions (j = 1 se 2i − 1).
- Star pehli position, aakhri position, aur aakhri row mein har jagah; andar spaces.
\`\`\`
    *
   * *
  *   *
 *     *
*********
\`\`\`` } },

    { h: { en: 'Number and alphabet patterns', hi: 'Number aur alphabet patterns' } },
    { title: { en: 'Palindrome number pyramid', hi: 'Palindrome number pyramid' },
      code: c`n = 5
for i in range(1, n + 1):
    left = ""
    for j in range(1, i + 1):
        left += str(j)
    right = left[:-1][::-1]
    print(" " * (n - i) + left + right)` },
    { how: { en: `- Build the left half "12...i", then add it reversed **without** its last digit, so the middle digit isn't doubled.
\`\`\`
    1
   121
  12321
 1234321
123454321
\`\`\``,
      hi: `- Left aadha "12...i" banao, phir use ulta jodo, aakhri digit **ke bina**, taaki beech ka digit double na ho.
\`\`\`
    1
   121
  12321
 1234321
123454321
\`\`\`` } },
    { title: { en: 'Alphabet triangle with chr()', hi: 'chr() se alphabet triangle' },
      code: c`n = 5
for i in range(n):
    row = ""
    for j in range(i + 1):
        row += chr(ord("A") + j)
    print(row)

for i in range(n):
    print(chr(65 + i) * (i + 1))` },
    { how: { en: `- \`chr(ord("A") + j)\` turns 0, 1, 2... into A, B, C... (see the Unicode lesson).
- First pattern: each row counts letters from A. Second: row i repeats the i-th letter.
\`\`\`
A        A
AB       BB
ABC      CCC
ABCD     DDDD
ABCDE    EEEEE
\`\`\``,
      hi: `- \`chr(ord("A") + j)\` 0, 1, 2... ko A, B, C... banata hai (Unicode lesson dekho).
- Pehla pattern: har row A se letters ginti hai. Doosra: row i i-th letter repeat karti hai.
\`\`\`
A        A
AB       BB
ABC      CCC
ABCD     DDDD
ABCDE    EEEEE
\`\`\`` } },
    { title: { en: "Pascal's triangle", hi: "Pascal's triangle" },
      code: c`n = 6
row = [1]
for i in range(n):
    print(" " * (n - i - 1) + " ".join(str(x) for x in row))
    nxt = [1]
    for a, b in zip(row, row[1:]):
        nxt.append(a + b)
    nxt.append(1)
    row = nxt` },
    { how: { en: `Each number is the **sum of the two numbers above it**. Keep the current row as a list; the next row is 1, then the sums of neighbouring pairs (zip with \`row[1:]\`), then 1. The numbers are the binomial coefficients nCk used in probability: row 4 is 1 4 6 4 1.
\`\`\`
     1
    1 1
   1 2 1
  1 3 3 1
 1 4 6 4 1
1 5 10 10 5 1
\`\`\``,
      hi: `Har number **upar ke do numbers ka jod** hai. Current row list mein rakho; agli row 1, phir padosi jodon ke jod (\`row[1:]\` ke saath zip), phir 1. Ye numbers probability mein use hone wale binomial coefficients nCk hain: row 4 hai 1 4 6 4 1.
\`\`\`
     1
    1 1
   1 2 1
  1 3 3 1
 1 4 6 4 1
1 5 10 10 5 1
\`\`\`` } },
    { title: { en: 'Butterfly', hi: 'Butterfly' },
      code: c`n = 4
for i in list(range(1, n + 1)) + list(range(n - 1, 0, -1)):
    print("*" * i + " " * (2 * (n - i)) + "*" * i)` },
    { how: { en: `Row i: i stars, 2(n − i) spaces, i stars. The rows go up to n and back down, so we loop over the list [1, 2, 3, 4, 3, 2, 1].
\`\`\`
*      *
**    **
***  ***
********
***  ***
**    **
*      *
\`\`\``,
      hi: `Row i: i stars, 2(n − i) spaces, i stars. Rows n tak jaati hain aur wapas neeche, isliye list [1, 2, 3, 4, 3, 2, 1] par loop.
\`\`\`
*      *
**    **
***  ***
********
***  ***
**    **
*      *
\`\`\`` } },
    { title: { en: 'X pattern with a grid check', hi: 'Grid check se X pattern' },
      code: c`n = 5
for r in range(n):
    line = ""
    for col in range(n):
        if col == r or col == n - 1 - r:
            line += "*"
        else:
            line += " "
    print(line)` },
    { how: { en: `Think of an n × n grid. The main diagonal has col == r; the other diagonal has col == n − 1 − r. Any shape made of straight lines (X, plus, border, Z, N...) can be drawn by writing its **rule for (r, col)**.
\`\`\`
*   *
 * *
  *
 * *
*   *
\`\`\``,
      hi: `n × n grid socho. Main diagonal par col == r; doosre diagonal par col == n − 1 − r. Seedhi lakeeron se bana koi bhi shape (X, plus, border, Z, N...) uska **(r, col) wala niyam** likh kar banaya ja sakta hai.
\`\`\`
*   *
 * *
  *
 * *
*   *
\`\`\`` } },
    { tip: { en: `Stuck on a pattern? Make the table of row number → spaces → symbols for n = 4 and n = 5. The formula usually jumps out: something like \`n - i\`, \`2 * i - 1\`, \`i\`, or \`2 * (n - i)\`.`,
      hi: `Pattern par atke ho? n = 4 aur n = 5 ke liye row number → spaces → symbols ki table banao. Formula aksar saamne aa jaata hai: \`n - i\`, \`2 * i - 1\`, \`i\`, ya \`2 * (n - i)\` jaisa kuch.` } },

    { h: { en: 'Practice: quick check', hi: 'Practice: jaldi check' } },
    { quiz: [
      { q: { en: 'In a pyramid of height n, how many spaces come before the stars in row i (1-based)?', hi: 'Height n ke pyramid ki row i (1 se) mein stars se pehle kitne spaces?' }, options: ['i', 'n - i', '2 * i - 1', 'n + i'], answer: 1, why: { en: 'The top row has n − 1 spaces, the last has 0.', hi: 'Upar ki row mein n − 1 spaces, aakhri mein 0.' } },
      { q: { en: 'How many rows does a diamond built from a pyramid of height 4 have?', hi: 'Height 4 ke pyramid se bane diamond mein kitni rows?' }, options: ['8', '7', '4', '9'], answer: 1, why: { en: '4 going up + 3 going down; the widest row is not repeated.', hi: '4 upar + 3 neeche; sabse chaudi row dohraayi nahi.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'for i in range(3):\n    print(chr(65 + i) * (i + 1))', answer: 'A\nBB\nCCC', out: true, why: { en: 'Row i repeats letter number i.', hi: 'Row i letter number i repeat karti hai.' } },
      { q: { en: 'Which condition selects both diagonals of an n × n grid?', hi: 'n × n grid ke dono diagonal kaunsi condition chunti hai?' }, options: ['r == col', 'r == col or col == n - 1 - r', 'r + col == n', 'r == 0 or col == 0'], answer: 1, why: { en: 'Main diagonal and anti-diagonal.', hi: 'Main diagonal aur anti-diagonal.' } },
      { q: { en: 'What is row 5 (starting from row 0 = "1") of Pascal\'s triangle?', hi: 'Pascal\'s triangle ki row 5 (row 0 = "1" se) kya hai?' }, options: ['1 5 10 10 5 1', '1 4 6 4 1', '1 5 5 1', '1 6 15 20 15 6 1'], answer: 0, why: { en: 'Each number is the sum of the two above.', hi: 'Har number upar ke do ka jod.' } },
    ] },

    { h: { en: 'Practice: print the pattern', hi: 'Practice: pattern print karo' } },
    { exercise: { task: { en: 'Right-aligned triangle of `n` rows (row i: n − i spaces, i stars).\n```\n   *\n  **\n ***\n****\n```', hi: '`n` rows ka right-aligned triangle (row i: n − i spaces, i stars).\n```\n   *\n  **\n ***\n****\n```' }, starter: 'n = 4\n',
      test: N + c`for n in [4, 1, 6]:
    want = "\n".join(" " * (n - i) + "*" * i for i in range(1, n + 1))
    assert rerun(n=n) == norm(want), f"Check n = {n}"`, solution: 'n = 4\nfor i in range(1, n + 1):\n    print(" " * (n - i) + "*" * i)' } },
    { exercise: { task: { en: 'Inverted right-aligned triangle of `n` rows.\n```\n****\n ***\n  **\n   *\n```', hi: '`n` rows ka ulta right-aligned triangle.\n```\n****\n ***\n  **\n   *\n```' }, starter: 'n = 4\n',
      test: N + c`for n in [4, 1, 5]:
    want = "\n".join(" " * (n - i) + "*" * i for i in range(n, 0, -1))
    assert rerun(n=n) == norm(want), f"Check n = {n}"`, solution: 'n = 4\nfor i in range(n, 0, -1):\n    print(" " * (n - i) + "*" * i)' } },
    { exercise: { task: { en: 'Pyramid of `n` rows.\n```\n   *\n  ***\n *****\n*******\n```', hi: '`n` rows ka pyramid.\n```\n   *\n  ***\n *****\n*******\n```' }, starter: 'n = 4\n',
      test: N + c`for n in [4, 1, 6]:
    want = "\n".join(" " * (n - i) + "*" * (2 * i - 1) for i in range(1, n + 1))
    assert rerun(n=n) == norm(want), f"Check n = {n}"`, solution: 'n = 4\nfor i in range(1, n + 1):\n    print(" " * (n - i) + "*" * (2 * i - 1))' } },
    { exercise: { task: { en: 'Inverted pyramid of `n` rows.\n```\n*******\n *****\n  ***\n   *\n```', hi: '`n` rows ka ulta pyramid.\n```\n*******\n *****\n  ***\n   *\n```' }, starter: 'n = 4\n',
      test: N + c`for n in [4, 1, 3]:
    want = "\n".join(" " * (n - i) + "*" * (2 * i - 1) for i in range(n, 0, -1))
    assert rerun(n=n) == norm(want), f"Check n = {n}"`, solution: 'n = 4\nfor i in range(n, 0, -1):\n    print(" " * (n - i) + "*" * (2 * i - 1))' } },
    { exercise: { task: { en: 'Diamond with a widest row of `2n − 1` stars (2n − 1 rows in total).', hi: 'Diamond jiski sabse chaudi row mein `2n − 1` stars hon (kul 2n − 1 rows).' }, starter: 'n = 4\n',
      test: N + c`for n in [4, 1, 2, 5]:
    rows = list(range(1, n + 1)) + list(range(n - 1, 0, -1))
    want = "\n".join(" " * (n - i) + "*" * (2 * i - 1) for i in rows)
    assert rerun(n=n) == norm(want), f"Check n = {n}"`, solution: 'n = 4\nfor i in range(1, n + 1):\n    print(" " * (n - i) + "*" * (2 * i - 1))\nfor i in range(n - 1, 0, -1):\n    print(" " * (n - i) + "*" * (2 * i - 1))' } },
    { exercise: { task: { en: 'Hourglass: an inverted pyramid of `n` rows followed by a pyramid, sharing the single-star row.\n```\n*****\n ***\n  *\n ***\n*****\n```', hi: 'Hourglass: `n` rows ka ulta pyramid, phir pyramid, ek-star wali row saajhi.\n```\n*****\n ***\n  *\n ***\n*****\n```' }, starter: 'n = 3\n',
      test: N + c`for n in [3, 1, 4]:
    rows = list(range(n, 0, -1)) + list(range(2, n + 1))
    want = "\n".join(" " * (n - i) + "*" * (2 * i - 1) for i in rows)
    assert rerun(n=n) == norm(want), f"Check n = {n}"`, solution: 'n = 3\nfor i in range(n, 0, -1):\n    print(" " * (n - i) + "*" * (2 * i - 1))\nfor i in range(2, n + 1):\n    print(" " * (n - i) + "*" * (2 * i - 1))' } },
    { exercise: { task: { en: 'Half diamond (arrow) pointing right: rows with 1, 2, ..., n, ..., 2, 1 stars.\n```\n*\n**\n***\n**\n*\n```', hi: 'Right ki taraf aadha diamond (arrow): 1, 2, ..., n, ..., 2, 1 stars wali rows.\n```\n*\n**\n***\n**\n*\n```' }, starter: 'n = 3\n',
      test: N + c`for n in [3, 1, 5]:
    rows = list(range(1, n + 1)) + list(range(n - 1, 0, -1))
    assert rerun(n=n) == norm("\n".join("*" * i for i in rows)), f"Check n = {n}"`, solution: 'n = 3\nfor i in range(1, n + 1):\n    print("*" * i)\nfor i in range(n - 1, 0, -1):\n    print("*" * i)' } },
    { exercise: { task: { en: 'Hollow square of side `n` (n ≥ 2) with `*` borders and spaces inside.\n```\n****\n*  *\n*  *\n****\n```', hi: 'Side `n` (n ≥ 2) ka khokhla square, `*` border aur andar spaces.\n```\n****\n*  *\n*  *\n****\n```' }, starter: 'n = 4\n',
      test: N + c`for n in [4, 2, 5]:
    rows = ["*" * n] + ["*" + " " * (n - 2) + "*" for _ in range(n - 2)] + ["*" * n]
    assert rerun(n=n) == norm("\n".join(rows)), f"Check n = {n}"`, solution: 'n = 4\nfor r in range(n):\n    if r == 0 or r == n - 1:\n        print("*" * n)\n    else:\n        print("*" + " " * (n - 2) + "*")' } },
    { exercise: { task: { en: 'Hollow right triangle of `n` rows: stars on the left edge, the slanted edge and the bottom row.\n```\n*\n**\n* *\n*  *\n*****\n```', hi: '`n` rows ka khokhla right triangle: left kinaare, tirchhe kinaare aur neeche ki row par stars.\n```\n*\n**\n* *\n*  *\n*****\n```' }, starter: 'n = 5\n',
      test: N + c`for n in [5, 1, 2, 3]:
    rows = []
    for i in range(1, n + 1):
        rows.append("".join("*" if j in (1, i) or i == n else " " for j in range(1, i + 1)))
    assert rerun(n=n) == norm("\n".join(rows)), f"Check n = {n}"`, solution: 'n = 5\nfor i in range(1, n + 1):\n    row = ""\n    for j in range(1, i + 1):\n        if j == 1 or j == i or i == n:\n            row += "*"\n        else:\n            row += " "\n    print(row)' } },
    { exercise: { task: { en: 'Hollow pyramid of `n` rows (stars only on the two slanted edges and the bottom row).', hi: '`n` rows ka khokhla pyramid (stars sirf do tirchhe kinaaron aur neeche ki row par).' }, starter: 'n = 5\n',
      test: N + c`for n in [5, 1, 2, 4]:
    rows = []
    for i in range(1, n + 1):
        body = "".join("*" if j in (1, 2 * i - 1) or i == n else " " for j in range(1, 2 * i))
        rows.append(" " * (n - i) + body)
    assert rerun(n=n) == norm("\n".join(rows)), f"Check n = {n}"`, solution: 'n = 5\nfor i in range(1, n + 1):\n    row = ""\n    for j in range(1, 2 * i):\n        if j == 1 or j == 2 * i - 1 or i == n:\n            row += "*"\n        else:\n            row += " "\n    print(" " * (n - i) + row)' } },
    { exercise: { task: { en: 'Hollow diamond: like the diamond, but only the outline.\n```\n  *\n * *\n*   *\n * *\n  *\n```', hi: 'Khokhla diamond: diamond jaisa, par sirf bahar ki rekha.\n```\n  *\n * *\n*   *\n * *\n  *\n```' }, starter: 'n = 3\n',
      test: N + c`for n in [3, 1, 2, 5]:
    rows = []
    for i in list(range(1, n + 1)) + list(range(n - 1, 0, -1)):
        body = "".join("*" if j in (1, 2 * i - 1) else " " for j in range(1, 2 * i))
        rows.append(" " * (n - i) + body)
    assert rerun(n=n) == norm("\n".join(rows)), f"Check n = {n}"`, solution: 'n = 3\nfor i in list(range(1, n + 1)) + list(range(n - 1, 0, -1)):\n    row = ""\n    for j in range(1, 2 * i):\n        if j == 1 or j == 2 * i - 1:\n            row += "*"\n        else:\n            row += " "\n    print(" " * (n - i) + row)' } },
    { exercise: { task: { en: 'Inverted number triangle: row 1 is `1 2 ... n`, each next row drops the last number (numbers separated by spaces).\n```\n1 2 3 4\n1 2 3\n1 2\n1\n```', hi: 'Ulta number triangle: row 1 `1 2 ... n`, har agli row aakhri number chhodti hai (numbers spaces se alag).\n```\n1 2 3 4\n1 2 3\n1 2\n1\n```' }, starter: 'n = 4\n',
      test: N + c`for n in [4, 1, 6]:
    want = "\n".join(" ".join(str(j) for j in range(1, i + 1)) for i in range(n, 0, -1))
    assert rerun(n=n) == norm(want), f"Check n = {n}"`, solution: 'n = 4\nfor i in range(n, 0, -1):\n    for j in range(1, i + 1):\n        print(j, end=" ")\n    print()' } },
    { exercise: { task: { en: 'Countdown triangle: row i counts down from n, i numbers long (no spaces).\n```\n5\n54\n543\n5432\n54321\n```', hi: 'Countdown triangle: row i n se ulti ginti, i numbers lambi (bina spaces).\n```\n5\n54\n543\n5432\n54321\n```' }, starter: 'n = 5\n',
      test: N + c`for n in [5, 1, 9]:
    want = "\n".join("".join(str(n - j) for j in range(i)) for i in range(1, n + 1))
    assert rerun(n=n) == norm(want), f"Check n = {n}"`, solution: 'n = 5\nfor i in range(1, n + 1):\n    for j in range(i):\n        print(n - j, end="")\n    print()' } },
    { exercise: { task: { en: 'Palindrome number pyramid of `n` rows (n ≤ 9).\n```\n  1\n 121\n12321\n```', hi: '`n` rows (n ≤ 9) ka palindrome number pyramid.\n```\n  1\n 121\n12321\n```' }, starter: 'n = 3\n',
      test: N + c`for n in [3, 1, 5, 9]:
    rows = []
    for i in range(1, n + 1):
        left = "".join(str(j) for j in range(1, i + 1))
        rows.append(" " * (n - i) + left + left[:-1][::-1])
    assert rerun(n=n) == norm("\n".join(rows)), f"Check n = {n}"`, solution: 'n = 3\nfor i in range(1, n + 1):\n    left = ""\n    for j in range(1, i + 1):\n        left += str(j)\n    print(" " * (n - i) + left + left[:-1][::-1])' } },
    { exercise: { task: { en: 'Alphabet triangle: row i has the first i letters of the alphabet.\n```\nA\nAB\nABC\n```', hi: 'Alphabet triangle: row i mein alphabet ke pehle i letters.\n```\nA\nAB\nABC\n```' }, starter: 'n = 3\n',
      test: N + c`for n in [3, 1, 6]:
    want = "\n".join("".join(chr(65 + j) for j in range(i)) for i in range(1, n + 1))
    assert rerun(n=n) == norm(want), f"Check n = {n}"`, solution: 'n = 3\nfor i in range(1, n + 1):\n    row = ""\n    for j in range(i):\n        row += chr(ord("A") + j)\n    print(row)' } },
    { exercise: { task: { en: 'Letter pyramid: row i is A up to the i-th letter and back to A, centred.\n```\n  A\n ABA\nABCBA\n```', hi: 'Letter pyramid: row i A se i-th letter tak aur wapas A tak, beech mein.\n```\n  A\n ABA\nABCBA\n```' }, starter: 'n = 3\n',
      test: N + c`for n in [3, 1, 5]:
    rows = []
    for i in range(1, n + 1):
        left = "".join(chr(65 + j) for j in range(i))
        rows.append(" " * (n - i) + left + left[:-1][::-1])
    assert rerun(n=n) == norm("\n".join(rows)), f"Check n = {n}"`, solution: 'n = 3\nfor i in range(1, n + 1):\n    left = ""\n    for j in range(i):\n        left += chr(65 + j)\n    print(" " * (n - i) + left + left[:-1][::-1])' } },
    { exercise: { task: { en: '0-1 triangle: row i has i digits that alternate, and each row starts with 1 if i is odd, 0 if even (separated by spaces).\n```\n1\n0 1\n1 0 1\n0 1 0 1\n```', hi: '0-1 triangle: row i mein i digits baari-baari, har row i odd ho to 1 se, even ho to 0 se shuru (spaces se alag).\n```\n1\n0 1\n1 0 1\n0 1 0 1\n```' }, starter: 'n = 4\n',
      test: N + c`for n in [4, 1, 6]:
    want = "\n".join(" ".join(str((i + j) % 2) for j in range(1, i + 1)) for i in range(1, n + 1))
    assert rerun(n=n) == norm(want), f"Check n = {n}"`, solution: 'n = 4\nfor i in range(1, n + 1):\n    for j in range(1, i + 1):\n        print((i + j) % 2, end=" ")\n    print()' } },
    { exercise: { task: { en: "Pascal's triangle with `n` rows, numbers separated by single spaces, **left-aligned** (no leading spaces).\n```\n1\n1 1\n1 2 1\n1 3 3 1\n```", hi: "`n` rows ka Pascal's triangle, numbers single spaces se alag, **left-aligned** (shuru mein spaces nahi).\n```\n1\n1 1\n1 2 1\n1 3 3 1\n```" }, starter: 'n = 4\n',
      test: N + c`import math
for n in [4, 1, 7]:
    want = "\n".join(" ".join(str(math.comb(i, k)) for k in range(i + 1)) for i in range(n))
    assert rerun(n=n) == norm(want), f"Check n = {n}"`, solution: 'n = 4\nrow = [1]\nfor i in range(n):\n    print(" ".join(str(x) for x in row))\n    nxt = [1]\n    for a, b in zip(row, row[1:]):\n        nxt.append(a + b)\n    nxt.append(1)\n    row = nxt' } },
    { exercise: { task: { en: 'Butterfly with `2n − 1` rows (row i: i stars, 2(n − i) spaces, i stars).', hi: '`2n − 1` rows ka butterfly (row i: i stars, 2(n − i) spaces, i stars).' }, starter: 'n = 4\n',
      test: N + c`for n in [4, 1, 3]:
    rows = list(range(1, n + 1)) + list(range(n - 1, 0, -1))
    want = "\n".join("*" * i + " " * (2 * (n - i)) + "*" * i for i in rows)
    assert rerun(n=n) == norm(want), f"Check n = {n}"`, solution: 'n = 4\nfor i in list(range(1, n + 1)) + list(range(n - 1, 0, -1)):\n    print("*" * i + " " * (2 * (n - i)) + "*" * i)' } },
    { exercise: { task: { en: 'X pattern in an `n` × `n` grid (n odd): `*` on both diagonals, spaces elsewhere.', hi: '`n` × `n` grid (n odd) mein X pattern: dono diagonals par `*`, baaki spaces.' }, starter: 'n = 5\n',
      test: N + c`for n in [5, 1, 3, 7]:
    want = "\n".join("".join("*" if col in (r, n - 1 - r) else " " for col in range(n)) for r in range(n))
    assert rerun(n=n) == norm(want), f"Check n = {n}"`, solution: 'n = 5\nfor r in range(n):\n    line = ""\n    for col in range(n):\n        if col == r or col == n - 1 - r:\n            line += "*"\n        else:\n            line += " "\n    print(line)' } },
    { exercise: { task: { en: 'Plus sign in an `n` × `n` grid (n odd): `+` on the middle row and the middle column, `.` elsewhere.\n```\n..+..\n..+..\n+++++\n..+..\n..+..\n```', hi: '`n` × `n` grid (n odd) mein plus: beech ki row aur beech ke column par `+`, baaki `.`.\n```\n..+..\n..+..\n+++++\n..+..\n..+..\n```' }, starter: 'n = 5\n',
      test: N + c`for n in [5, 1, 3]:
    m = n // 2
    want = "\n".join("".join("+" if r == m or col == m else "." for col in range(n)) for r in range(n))
    assert rerun(n=n) == norm(want), f"Check n = {n}"`, solution: 'n = 5\nmid = n // 2\nfor r in range(n):\n    line = ""\n    for col in range(n):\n        if r == mid or col == mid:\n            line += "+"\n        else:\n            line += "."\n    print(line)' } },
    { exercise: { task: { en: 'Parallelogram (rhombus) of `n` rows: each row has `n` stars and is shifted one space less to the right than the row above.\n```\n   ****\n  ****\n ****\n****\n```', hi: '`n` rows ka parallelogram (rhombus): har row mein `n` stars aur upar wali row se ek space kam right khiski.\n```\n   ****\n  ****\n ****\n****\n```' }, starter: 'n = 4\n',
      test: N + c`for n in [4, 1, 6]:
    want = "\n".join(" " * (n - i) + "*" * n for i in range(1, n + 1))
    assert rerun(n=n) == norm(want), f"Check n = {n}"`, solution: 'n = 4\nfor i in range(1, n + 1):\n    print(" " * (n - i) + "*" * n)' } },
    { exercise: { task: { en: 'Zig-zag of 3 rows and width `w`: a `*` is drawn where (row + col) % 4 == 0 for the top row (row 0), where col % 2 == 1 for the middle row (row 1), and where (col − 2) % 4 == 0 for the bottom row (row 2). Spaces elsewhere.\n```\n*   *   *\n * * * *\n  *   *\n```', hi: '3 rows aur width `w` ka zig-zag: upar ki row (row 0) mein jahan (row + col) % 4 == 0, beech ki row (row 1) mein jahan col % 2 == 1, aur neeche ki row (row 2) mein jahan (col − 2) % 4 == 0, wahan `*`. Baaki spaces.\n```\n*   *   *\n * * * *\n  *   *\n```' }, starter: 'w = 9\n',
      test: N + c`def star(r, col):
    return (r == 0 and col % 4 == 0) or (r == 1 and col % 2 == 1) or (r == 2 and (col - 2) % 4 == 0)
for w in [9, 13, 5]:
    want = "\n".join("".join("*" if star(r, col) else " " for col in range(w)) for r in range(3))
    assert rerun(w=w) == norm(want), f"Check w = {w}"`, solution: 'w = 9\nfor r in range(3):\n    line = ""\n    for col in range(w):\n        if (r == 0 and col % 4 == 0) or (r == 1 and col % 2 == 1) or (r == 2 and (col - 2) % 4 == 0):\n            line += "*"\n        else:\n            line += " "\n    print(line)' } },
    { exercise: { task: { en: 'Concentric squares of numbers: an `(2n − 1)` × `(2n − 1)` grid where each cell shows its "distance layer" from the centre + 1, so the outer ring is n and the centre is 1. Hint: value = n − min(r, col, size − 1 − r, size − 1 − col).\n```\n33333\n32223\n32123\n32223\n33333\n```', hi: 'Numbers ke concentric squares: `(2n − 1)` × `(2n − 1)` grid jisme har cell centre se apni "layer" + 1 dikhata hai, bahar ki ring n aur centre 1. Hint: value = n − min(r, col, size − 1 − r, size − 1 − col).\n```\n33333\n32223\n32123\n32223\n33333\n```' }, starter: 'n = 3\n',
      test: N + c`for n in [3, 1, 2, 4]:
    s = 2 * n - 1
    want = "\n".join("".join(str(n - min(r, col, s - 1 - r, s - 1 - col)) for col in range(s)) for r in range(s))
    assert rerun(n=n) == norm(want), f"Check n = {n}"`, solution: 'n = 3\nsize = 2 * n - 1\nfor r in range(size):\n    line = ""\n    for col in range(size):\n        layer = min(r, col, size - 1 - r, size - 1 - col)\n        line += str(n - layer)\n    print(line)' } },
    { exercise: { task: { en: 'Multiplication triangle: row i shows `i × 1`, `i × 2`, ..., `i × i` separated by spaces.\n```\n1\n2 4\n3 6 9\n4 8 12 16\n```', hi: 'Guna triangle: row i mein `i × 1`, `i × 2`, ..., `i × i` spaces se alag.\n```\n1\n2 4\n3 6 9\n4 8 12 16\n```' }, starter: 'n = 4\n',
      test: N + c`for n in [4, 1, 6]:
    want = "\n".join(" ".join(str(i * j) for j in range(1, i + 1)) for i in range(1, n + 1))
    assert rerun(n=n) == norm(want), f"Check n = {n}"`, solution: 'n = 4\nfor i in range(1, n + 1):\n    for j in range(1, i + 1):\n        print(i * j, end=" ")\n    print()' } },
    { exercise: { task: { en: 'Number staircase: Floyd-style consecutive numbers, but every row is printed **reversed**.\n```\n1\n3 2\n6 5 4\n10 9 8 7\n```', hi: 'Number seedhi: Floyd jaise lagaatar numbers, par har row **ulti** print.\n```\n1\n3 2\n6 5 4\n10 9 8 7\n```' }, starter: 'n = 4\n',
      test: N + c`for n in [4, 1, 5]:
    rows, k = [], 1
    for i in range(1, n + 1):
        rows.append(" ".join(str(x) for x in range(k + i - 1, k - 1, -1)))
        k += i
    assert rerun(n=n) == norm("\n".join(rows)), f"Check n = {n}"`, solution: 'n = 4\nstart = 1\nfor i in range(1, n + 1):\n    end = start + i - 1\n    for x in range(end, start - 1, -1):\n        print(x, end=" ")\n    print()\n    start = end + 1' } },
  ],
};
