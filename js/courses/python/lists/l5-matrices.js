// Python › Lists › Matrices (2-D lists): create, traverse, add, multiply, transpose, rotate, spiral. Original lesson written for CodeSeekho.
const c = String.raw;

export default {
  id: 'matrices',
  title: { en: 'Matrices with 2-D lists: add, multiply, transpose, rotate, spiral', hi: '2-D lists se matrices: add, multiply, transpose, rotate, spiral' },
  blocks: [
    { en: `A **matrix** is a grid of numbers with rows and columns. In plain Python a matrix is a **list of rows**, and each row is a list: \`m = [[1, 2, 3], [4, 5, 6]]\` has 2 rows and 3 columns (a "2 × 3" matrix). \`m[r][col]\` is the item in row r, column col (both from 0).

Matrices are everywhere in technology:
- an image is a matrix of pixel values; filters (blur, edge detection) are matrix operations,
- a spreadsheet or a pandas DataFrame is a table = matrix,
- every layer of a neural network multiplies a matrix of inputs by a matrix of **weights**; GPUs exist mainly to do this fast,
- graphs (maps, social networks) are stored as adjacency matrices; games use grids for boards.

In real data work you'll use **NumPy** (\`A @ B\` multiplies matrices in one step, thousands of times faster). Writing the loops yourself first is how you understand what NumPy does, and it is a standard interview topic.`,
      hi: `**Matrix** rows aur columns wala numbers ka grid hai. Saade Python mein matrix **rows ki list** hai, aur har row ek list: \`m = [[1, 2, 3], [4, 5, 6]]\` mein 2 rows aur 3 columns (ek "2 × 3" matrix). \`m[r][col]\` row r, column col ka item hai (dono 0 se).

Matrices technology mein har jagah hain:
- image pixel values ka matrix hai; filters (blur, edge detection) matrix operations hain,
- spreadsheet ya pandas DataFrame ek table = matrix hai,
- neural network ki har layer inputs ke matrix ko **weights** ke matrix se guna karti hai; GPUs mainly yahi tez karne ke liye bane hain,
- graphs (maps, social networks) adjacency matrix ki tarah rakhe jaate hain; games boards ke liye grids use karte hain.

Asli data kaam mein **NumPy** use karoge (\`A @ B\` ek kadam mein, hazaaron guna tez matrices guna karta hai). Pehle loops khud likhna hi samjhaata hai ki NumPy kya karta hai, aur ye standard interview topic hai.` },

    { h: { en: 'Creating and printing a matrix', hi: 'Matrix banana aur print karna' } },
    { en: `- Write it out: \`m = [[1, 2], [3, 4]]\`.
- Rows × columns of zeros: \`[[0] * cols for _ in range(rows)]\`. The part \`[... for _ in range(rows)]\` is a **list comprehension**: it builds a **new** row each time.
- **Never** write \`[[0] * cols] * rows\`: that repeats the **same** row object, so changing one cell changes the whole column (the aliasing trap from the first list lesson).
- Number of rows: \`len(m)\`; number of columns: \`len(m[0])\`.`,
      hi: `- Seedha likho: \`m = [[1, 2], [3, 4]]\`.
- Zeros ki rows × columns: \`[[0] * cols for _ in range(rows)]\`. \`[... for _ in range(rows)]\` wala hissa **list comprehension** hai: har baar **nayi** row banata hai.
- \`[[0] * cols] * rows\` **kabhi mat** likho: ye **ek hi** row object repeat karta hai, isliye ek cell badalne se poora column badal jaata hai (pehle list lesson wala aliasing jaal).
- Rows ki ginti: \`len(m)\`; columns ki ginti: \`len(m[0])\`.` },
    { title: { en: 'The right and the wrong way to make a grid', hi: 'Grid banane ka sahi aur galat tareeka' },
      code: c`rows, cols = 3, 4
good = [[0] * cols for _ in range(rows)]
bad = [[0] * cols] * rows
good[0][0] = 9
bad[0][0] = 9
print(good)
print(bad)

m = [[1, 2, 3], [4, 5, 6]]
print(len(m), "rows,", len(m[0]), "columns")
for row in m:
    print(" ".join(f"{x:3}" for x in row))` },
    { how: { en: `- **Line 2** three separate rows. **Line 3** one row, referenced three times.
- **Lines 4–7** changing [0][0] affects one cell in \`good\` but the first cell of **every** row in \`bad\`: [[9, 0, 0, 0], [9, 0, 0, 0], [9, 0, 0, 0]].
- **Line 10** 2 rows, 3 columns.
- **Lines 11–12** print each row with numbers right-aligned in width 3, so columns line up.`,
      hi: `- **Line 2** teen alag rows. **Line 3** ek row, teen baar refer.
- **Line 4–7** [0][0] badalne se \`good\` mein ek cell badla par \`bad\` mein **har** row ka pehla cell: [[9, 0, 0, 0], [9, 0, 0, 0], [9, 0, 0, 0]].
- **Line 10** 2 rows, 3 columns.
- **Line 11–12** har row width 3 mein right-aligned numbers ke saath, taaki columns seedhe rahein.` } },
    { title: { en: 'Reading a matrix from input', hi: 'Input se matrix padhna' },
      stdin: '2 3\n1 2 3\n4 5 6',
      code: c`r, cols = input().split()
r, cols = int(r), int(cols)
m = []
for _ in range(r):
    row = [int(x) for x in input().split()]
    m.append(row)
print(m)` },
    { how: { en: `The usual test-platform format: the first line gives rows and columns, then one line per row. Each line is split and converted into a row of ints, then appended → [[1, 2, 3], [4, 5, 6]].`,
      hi: `Test platforms ka aam format: pehli line rows aur columns batati hai, phir har row ki ek line. Har line split karke ints ki row banti hai, phir append → [[1, 2, 3], [4, 5, 6]].` } },

    { h: { en: 'Traversing: rows, columns, diagonals', hi: 'Traversing: rows, columns, diagonals' } },
    { title: { en: 'Row sums, column sums and both diagonals', hi: 'Row sums, column sums aur dono diagonals' },
      code: c`m = [[1, 2, 3],
     [4, 5, 6],
     [7, 8, 9]]
n = len(m)

for r in range(n):
    print("Row", r, "sum", sum(m[r]))

for col in range(len(m[0])):
    total = 0
    for r in range(n):
        total += m[r][col]
    print("Column", col, "sum", total)

main = 0
anti = 0
for i in range(n):
    main += m[i][i]
    anti += m[i][n - 1 - i]
print("Main diagonal:", main, "Anti-diagonal:", anti)` },
    { how: { en: `- **Lines 6–7** a row is a list, so \`sum(m[r])\` works: 6, 15, 24.
- **Lines 9–13** a column is spread across rows, so loop over rows with a fixed \`col\`: 12, 15, 18.
- **Lines 17–19** the main diagonal is m[0][0], m[1][1], m[2][2] (1 + 5 + 9 = 15); the anti-diagonal is m[0][2], m[1][1], m[2][0] (3 + 5 + 7 = 15).`,
      hi: `- **Line 6–7** row ek list hai, isliye \`sum(m[r])\` chalta hai: 6, 15, 24.
- **Line 9–13** column rows mein faila hai, isliye fixed \`col\` ke saath rows par loop: 12, 15, 18.
- **Line 17–19** main diagonal m[0][0], m[1][1], m[2][2] hai (1 + 5 + 9 = 15); anti-diagonal m[0][2], m[1][1], m[2][0] (3 + 5 + 7 = 15).` } },

    { h: { en: 'Addition and transpose', hi: 'Addition aur transpose' } },
    { en: `- **Addition** (same size only): add the items in the same position. Result[r][c] = A[r][c] + B[r][c].
- **Scalar multiplication**: multiply every item by a number.
- **Transpose**: rows become columns. If A is r × c, its transpose is c × r and T[j][i] = A[i][j]. The Python one-liner \`[list(row) for row in zip(*A)]\` does it (\`*A\` passes each row to zip as a separate argument).`,
      hi: `- **Addition** (sirf same size): same position ke items jodo. Result[r][c] = A[r][c] + B[r][c].
- **Scalar multiplication**: har item ko ek number se guna karo.
- **Transpose**: rows columns ban jaati hain. A r × c ho to transpose c × r hai aur T[j][i] = A[i][j]. Python one-liner \`[list(row) for row in zip(*A)]\` ye karta hai (\`*A\` har row ko zip ko alag argument ki tarah deta hai).` },
    { title: { en: 'Adding matrices and transposing', hi: 'Matrices jodna aur transpose' },
      code: c`A = [[1, 2, 3], [4, 5, 6]]
B = [[10, 20, 30], [40, 50, 60]]

S = []
for r in range(len(A)):
    row = []
    for col in range(len(A[0])):
        row.append(A[r][col] + B[r][col])
    S.append(row)
print("A + B =", S)

T = [[0] * len(A) for _ in range(len(A[0]))]
for i in range(len(A)):
    for j in range(len(A[0])):
        T[j][i] = A[i][j]
print("Transpose:", T)
print("With zip:", [list(row) for row in zip(*A)])` },
    { how: { en: `- **Lines 4–9** build the result row by row → [[11, 22, 33], [44, 55, 66]].
- **Line 12** the transpose of a 2 × 3 matrix is 3 × 2, so it has len(A[0]) = 3 rows of len(A) = 2 zeros.
- **Lines 13–15** copy A[i][j] into T[j][i] → [[1, 4], [2, 5], [3, 6]].
- **Line 17** zip pairs the first items of every row, then the second items... which are exactly the columns.`,
      hi: `- **Line 4–9** result row-by-row banao → [[11, 22, 33], [44, 55, 66]].
- **Line 12** 2 × 3 matrix ka transpose 3 × 2 hai, isliye len(A[0]) = 3 rows, har ek mein len(A) = 2 zeros.
- **Line 13–15** A[i][j] ko T[j][i] mein copy → [[1, 4], [2, 5], [3, 6]].
- **Line 17** zip har row ke pehle items jodta hai, phir doosre... jo bilkul columns hain.` } },

    { h: { en: 'Matrix multiplication', hi: 'Matrix multiplication' } },
    { en: `To multiply A (size **r × k**) by B (size **k × c**), the number of **columns of A must equal the number of rows of B** (both k). The result C is **r × c**, and

**C[i][j] = A[i][0]·B[0][j] + A[i][1]·B[1][j] + ... + A[i][k−1]·B[k−1][j]**

In words: entry (i, j) is row i of A "dotted" with column j of B: multiply matching items and add them up. That needs **three nested loops**: over i (rows of A), over j (columns of B), and over p (the shared k). For two n × n matrices that's n³ multiplications, which is why big neural networks need GPUs.

Matrix multiplication is **not** commutative: A·B is usually different from B·A (and B·A may not even be possible).`,
      hi: `A (size **r × k**) ko B (size **k × c**) se guna karne ke liye **A ke columns = B ki rows** hone chahiye (dono k). Result C **r × c** hota hai, aur

**C[i][j] = A[i][0]·B[0][j] + A[i][1]·B[1][j] + ... + A[i][k−1]·B[k−1][j]**

Shabdon mein: entry (i, j) A ki row i aur B ke column j ka "dot": matching items guna karo aur jodo. Iske liye **teen nested loops** chahiye: i par (A ki rows), j par (B ke columns), aur p par (saajha k). Do n × n matrices ke liye ye n³ guna hain, isliye bade neural networks ko GPUs chahiye.

Matrix multiplication commutative **nahi** hai: A·B aam taur par B·A se alag hota hai (aur B·A mumkin bhi na ho).` },
    { title: { en: 'Multiplying a 2 × 3 by a 3 × 2 matrix', hi: '2 × 3 ko 3 × 2 matrix se guna' },
      code: c`A = [[1, 2, 3],
     [4, 5, 6]]
B = [[7, 8],
     [9, 10],
     [11, 12]]

rows, shared, cols = len(A), len(B), len(B[0])
if len(A[0]) != shared:
    print("Cannot multiply: sizes don't match")
else:
    C = [[0] * cols for _ in range(rows)]
    for i in range(rows):
        for j in range(cols):
            for p in range(shared):
                C[i][j] += A[i][p] * B[p][j]
    for row in C:
        print(row)` },
    { how: { en: `- **Lines 7–9** A is 2 × 3 and B is 3 × 2: 3 = 3, so the product exists and is 2 × 2.
- **Line 11** start C as a 2 × 2 grid of zeros.
- **Lines 12–15** for each cell (i, j), add up A[i][p] × B[p][j] over p = 0, 1, 2:
  - C[0][0] = 1·7 + 2·9 + 3·11 = 58
  - C[0][1] = 1·8 + 2·10 + 3·12 = 64
  - C[1][0] = 4·7 + 5·9 + 6·11 = 139
  - C[1][1] = 4·8 + 5·10 + 6·12 = 154
- Output: [58, 64] and [139, 154]. In NumPy this whole block is \`A @ B\`.`,
      hi: `- **Line 7–9** A 2 × 3 aur B 3 × 2: 3 = 3, isliye product hai aur 2 × 2 hai.
- **Line 11** C ko zeros ka 2 × 2 grid banao.
- **Line 12–15** har cell (i, j) ke liye p = 0, 1, 2 par A[i][p] × B[p][j] jodo:
  - C[0][0] = 1·7 + 2·9 + 3·11 = 58
  - C[0][1] = 1·8 + 2·10 + 3·12 = 64
  - C[1][0] = 4·7 + 5·9 + 6·11 = 139
  - C[1][1] = 4·8 + 5·10 + 6·12 = 154
- Output: [58, 64] aur [139, 154]. NumPy mein ye poora block \`A @ B\` hai.` } },
    { title: { en: 'Identity matrix and A·B ≠ B·A', hi: 'Identity matrix aur A·B ≠ B·A' },
      code: c`n = 3
I = [[1 if r == col else 0 for col in range(n)] for r in range(n)]
for row in I:
    print(row)

A = [[1, 2], [3, 4]]
B = [[0, 1], [1, 0]]
AB = [[sum(A[i][p] * B[p][j] for p in range(2)) for j in range(2)] for i in range(2)]
BA = [[sum(B[i][p] * A[p][j] for p in range(2)) for j in range(2)] for i in range(2)]
print("AB =", AB)
print("BA =", BA)` },
    { how: { en: `- **Line 2** the **identity** matrix has 1 on the diagonal and 0 elsewhere; multiplying any matrix by it leaves the matrix unchanged (like multiplying a number by 1).
- **Lines 8–9** the same triple loop squeezed into nested comprehensions with \`sum\`.
- **Lines 10–11** AB = [[2, 1], [4, 3]] (columns swapped) but BA = [[3, 4], [1, 2]] (rows swapped): the order matters.`,
      hi: `- **Line 2** **identity** matrix mein diagonal par 1 aur baaki 0; kisi bhi matrix ko isse guna karne par wo nahi badalta (number ko 1 se guna jaisa).
- **Line 8–9** wahi teen loops nested comprehensions aur \`sum\` mein simte hue.
- **Line 10–11** AB = [[2, 1], [4, 3]] (columns adle-badle) par BA = [[3, 4], [1, 2]] (rows adli-badli): kram maayne rakhta hai.` } },

    { h: { en: 'Rotate and spiral', hi: 'Rotate aur spiral' } },
    { title: { en: 'Rotate 90° clockwise (LeetCode 48)', hi: '90° clockwise rotate (LeetCode 48)' },
      code: c`m = [[1, 2, 3],
     [4, 5, 6],
     [7, 8, 9]]
n = len(m)
for i in range(n):
    for j in range(i + 1, n):
        m[i][j], m[j][i] = m[j][i], m[i][j]
for row in m:
    row.reverse()
for row in m:
    print(row)` },
    { how: { en: `[LeetCode 48](https://leetcode.com/problems/rotate-image/) asks to rotate an image **in place**. Trick: **transpose** (swap across the main diagonal; \`j\` starts at \`i + 1\` so each pair is swapped once), then **reverse each row**.
- After transpose: [1, 4, 7], [2, 5, 8], [3, 6, 9].
- After reversing rows: [7, 4, 1], [8, 5, 2], [9, 6, 3], the image turned 90° clockwise.`,
      hi: `[LeetCode 48](https://leetcode.com/problems/rotate-image/) image ko **jagah par** rotate karne ko kehta hai. Trick: **transpose** (main diagonal ke paar adla-badli; \`j\` \`i + 1\` se taaki har jodi ek baar), phir **har row ulti**.
- Transpose ke baad: [1, 4, 7], [2, 5, 8], [3, 6, 9].
- Rows ulti karne ke baad: [7, 4, 1], [8, 5, 2], [9, 6, 3], image 90° clockwise ghoomi.` } },
    { title: { en: 'Spiral order (LeetCode 54)', hi: 'Spiral order (LeetCode 54)' },
      code: c`m = [[1, 2, 3, 4],
     [5, 6, 7, 8],
     [9, 10, 11, 12]]
top, bottom = 0, len(m) - 1
left, right = 0, len(m[0]) - 1
out = []
while top <= bottom and left <= right:
    for col in range(left, right + 1):
        out.append(m[top][col])
    top += 1
    for r in range(top, bottom + 1):
        out.append(m[r][right])
    right -= 1
    if top <= bottom:
        for col in range(right, left - 1, -1):
            out.append(m[bottom][col])
        bottom -= 1
    if left <= right:
        for r in range(bottom, top - 1, -1):
            out.append(m[r][left])
        left += 1
print(out)` },
    { how: { en: `[LeetCode 54](https://leetcode.com/problems/spiral-matrix/): read the matrix in a clockwise spiral. Keep four **boundaries** (top, bottom, left, right). Each lap: go right along the top row, down the right column, left along the bottom row, up the left column, shrinking the boundary after each side. The two \`if\`s stop a single leftover row or column being read twice.
→ [1, 2, 3, 4, 8, 12, 11, 10, 9, 5, 6, 7]`,
      hi: `[LeetCode 54](https://leetcode.com/problems/spiral-matrix/): matrix ko clockwise spiral mein padho. Chaar **seemaayein** rakho (top, bottom, left, right). Har chakkar: upar ki row par right, right column par neeche, neeche ki row par left, left column par upar, har side ke baad seema chhoti karte hue. Do \`if\` ek bachi row ya column ko do baar padhne se rokte hain.
→ [1, 2, 3, 4, 8, 12, 11, 10, 9, 5, 6, 7]` } },
    { tip: { en: `Grid problems share a few tools: loop over \`(r, col)\`, check boundaries with \`0 <= r < rows and 0 <= col < cols\`, and look at the 4 neighbours \`(r-1, col)\`, \`(r+1, col)\`, \`(r, col-1)\`, \`(r, col+1)\`. Those same tools power flood fill, maze solvers and the "number of islands" problem in the DSA course.`,
      hi: `Grid problems kuch tools share karte hain: \`(r, col)\` par loop, \`0 <= r < rows and 0 <= col < cols\` se seema check, aur 4 padosi \`(r-1, col)\`, \`(r+1, col)\`, \`(r, col-1)\`, \`(r, col+1)\` dekhna. Yahi tools DSA course mein flood fill, maze solvers aur "number of islands" problem chalaate hain.` } },

    { h: { en: 'Practice: quick check', hi: 'Practice: jaldi check' } },
    { quiz: [
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'm = [[1, 2, 3], [4, 5, 6]]\nprint(m[1][0], len(m), len(m[0]))', answer: '4 2 3', out: true, why: { en: 'Row 1, column 0; 2 rows; 3 columns.', hi: 'Row 1, column 0; 2 rows; 3 columns.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'g = [[0] * 2] * 2\ng[0][1] = 5\nprint(g)', answer: '[[0, 5], [0, 5]]', out: true, why: { en: 'Both rows are the same list.', hi: 'Dono rows ek hi list hain.' } },
      { q: { en: 'A is 2 × 3 and B is 3 × 4. What size is A·B?', hi: 'A 2 × 3 aur B 3 × 4 hai. A·B ka size?' }, options: ['2 × 4', '3 × 3', '4 × 2', { en: 'not possible', hi: 'mumkin nahi' }], answer: 0, why: { en: '(r × k)(k × c) = r × c.', hi: '(r × k)(k × c) = r × c.' } },
      { q: { en: 'A is 2 × 3 and B is 2 × 3. Can you compute A·B?', hi: 'A 2 × 3 aur B 2 × 3. Kya A·B nikaal sakte ho?' }, options: [{ en: 'yes, 2 × 3', hi: 'haan, 2 × 3' }, { en: 'no: 3 columns ≠ 2 rows', hi: 'nahi: 3 columns ≠ 2 rows' }, { en: 'yes, 3 × 3', hi: 'haan, 3 × 3' }], answer: 1, why: { en: 'Columns of A must equal rows of B.', hi: 'A ke columns = B ki rows hone chahiye.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'A = [[1, 2], [3, 4]]\nprint([list(r) for r in zip(*A)])', answer: '[[1, 3], [2, 4]]', out: true, why: { en: 'zip(*A) gives the columns: the transpose.', hi: 'zip(*A) columns deta hai: transpose.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'A = [[1, 2], [3, 4]]\nB = [[5, 6], [7, 8]]\nprint(sum(A[0][p] * B[p][0] for p in range(2)))', answer: '19', out: true, why: { en: 'C[0][0] = 1·5 + 2·7.', hi: 'C[0][0] = 1·5 + 2·7.' } },
      { q: { en: 'How many loops does the straightforward matrix multiplication need?', hi: 'Seedhe matrix multiplication mein kitne loops?' }, options: ['1', '2', '3', '4'], answer: 2, why: { en: 'Rows of A, columns of B, and the shared dimension.', hi: 'A ki rows, B ke columns, aur saajha dimension.' } },
    ] },

    { h: { en: 'Practice: write the code', hi: 'Practice: code likho' } },
    { exercise: { task: { en: 'Create an `r` × `c` matrix of zeros **correctly** (no shared rows), set the bottom-right cell to 1, and print the matrix.', hi: '`r` × `c` zeros ka matrix **sahi** banao (rows share na hon), neeche-right cell ko 1 karo, aur matrix print karo.' }, starter: 'r = 3\nc = 4\n',
      test: c`for r, cc in [(3, 4), (1, 1), (2, 2)]:
    g = [[0] * cc for _ in range(r)]
    g[-1][-1] = 1
    assert rerun(r=r, c=cc) == str(g)`, solution: 'r = 3\nc = 4\ngrid = [[0] * c for _ in range(r)]\ngrid[r - 1][c - 1] = 1\nprint(grid)' } },
    { exercise: { task: { en: 'Print the matrix `m` row by row, numbers separated by single spaces.', hi: 'Matrix `m` ko row-by-row print karo, numbers single spaces se alag.' }, starter: 'm = [[1, 2, 3], [4, 5, 6]]\n',
      test: c`for m in [[[1, 2, 3], [4, 5, 6]], [[7]], [[1, 2], [3, 4], [5, 6]]]:
    assert rerun(m=m) == "\n".join(" ".join(map(str, row)) for row in m)`, solution: 'm = [[1, 2, 3], [4, 5, 6]]\nfor row in m:\n    print(" ".join(str(x) for x in row))' } },
    { exercise: { task: { en: 'Print the sum of **each column** of `m` as a list.', hi: '`m` ke **har column** ka jod list ki tarah print karo.' }, starter: 'm = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]\n',
      test: c`for m in [[[1, 2, 3], [4, 5, 6], [7, 8, 9]], [[5, 1]], [[1], [2], [3]]]:
    assert rerun(m=m) == str([sum(r[j] for r in m) for j in range(len(m[0]))])`, solution: 'm = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]\nsums = []\nfor col in range(len(m[0])):\n    total = 0\n    for r in range(len(m)):\n        total += m[r][col]\n    sums.append(total)\nprint(sums)' } },
    { exercise: { task: { en: '[LeetCode 1572](https://leetcode.com/problems/matrix-diagonal-sum/) Matrix Diagonal Sum: print the sum of both diagonals of the square matrix `mat`, counting the centre only once when n is odd.', hi: '[LeetCode 1572](https://leetcode.com/problems/matrix-diagonal-sum/) Matrix Diagonal Sum: square matrix `mat` ke dono diagonals ka jod print karo, n odd ho to centre ek hi baar gino.' }, starter: 'mat = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]\n',
      test: c`for m in [[[1, 2, 3], [4, 5, 6], [7, 8, 9]], [[1, 1, 1, 1]] * 4, [[5]]]:
    n = len(m)
    s = sum(m[i][i] + m[i][n - 1 - i] for i in range(n)) - (m[n // 2][n // 2] if n % 2 else 0)
    assert rerun(mat=m) == str(s)`, solution: 'mat = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]\nn = len(mat)\ntotal = 0\nfor i in range(n):\n    total += mat[i][i]\n    if i != n - 1 - i:\n        total += mat[i][n - 1 - i]\nprint(total)' } },
    { exercise: { task: { en: 'Add the matrices `A` and `B` (same size) and print the result as a list of lists.', hi: 'Matrices `A` aur `B` (same size) jodo aur result lists ki list ki tarah print karo.' }, starter: 'A = [[1, 2], [3, 4]]\nB = [[10, 20], [30, 40]]\n',
      test: c`for A, B in [([[1, 2], [3, 4]], [[10, 20], [30, 40]]), ([[1, 2, 3]], [[3, 2, 1]]), ([[0]], [[-5]])]:
    assert rerun(A=A, B=B) == str([[a + b for a, b in zip(ra, rb)] for ra, rb in zip(A, B)])`, solution: 'A = [[1, 2], [3, 4]]\nB = [[10, 20], [30, 40]]\nresult = []\nfor r in range(len(A)):\n    row = []\n    for c in range(len(A[0])):\n        row.append(A[r][c] + B[r][c])\n    result.append(row)\nprint(result)' } },
    { exercise: { task: { en: 'Multiply every item of `m` by `k` (scalar multiplication) and print the new matrix.', hi: '`m` ke har item ko `k` se guna karo (scalar multiplication) aur naya matrix print karo.' }, starter: 'm = [[1, 2], [3, 4]]\nk = 3\n',
      test: c`for m, k in [([[1, 2], [3, 4]], 3), ([[5, -1, 0]], 2), ([[1]], 0)]:
    assert rerun(m=m, k=k) == str([[x * k for x in row] for row in m])`, solution: 'm = [[1, 2], [3, 4]]\nk = 3\nresult = []\nfor row in m:\n    new_row = []\n    for x in row:\n        new_row.append(x * k)\n    result.append(new_row)\nprint(result)' } },
    { exercise: { task: { en: '[LeetCode 867](https://leetcode.com/problems/transpose-matrix/) Transpose Matrix: print the transpose of `m` (it may be rectangular) using nested loops.', hi: '[LeetCode 867](https://leetcode.com/problems/transpose-matrix/) Transpose Matrix: nested loops se `m` ka transpose print karo (rectangular ho sakta hai).' }, starter: 'm = [[1, 2, 3], [4, 5, 6]]\n',
      test: c`for m in [[[1, 2, 3], [4, 5, 6]], [[1, 2], [3, 4]], [[7, 8, 9]]]:
    assert rerun(m=m) == str([list(r) for r in zip(*m)])`, solution: 'm = [[1, 2, 3], [4, 5, 6]]\nrows, cols = len(m), len(m[0])\nt = [[0] * rows for _ in range(cols)]\nfor i in range(rows):\n    for j in range(cols):\n        t[j][i] = m[i][j]\nprint(t)' } },
    { exercise: { task: { en: '**Matrix multiplication:** multiply `A` (r × k) by `B` (k × c) with three nested loops and print the result `C` (r × c) as a list of lists. If the sizes don\'t match, print `Not possible`.', hi: '**Matrix multiplication:** teen nested loops se `A` (r × k) ko `B` (k × c) se guna karo aur result `C` (r × c) lists ki list ki tarah print karo. Size match na ho to `Not possible` print karo.' }, starter: 'A = [[1, 2, 3], [4, 5, 6]]\nB = [[7, 8], [9, 10], [11, 12]]\n',
      test: c`def mul(A, B):
    if len(A[0]) != len(B):
        return "Not possible"
    return str([[sum(A[i][p] * B[p][j] for p in range(len(B))) for j in range(len(B[0]))] for i in range(len(A))])
for A, B in [([[1, 2, 3], [4, 5, 6]], [[7, 8], [9, 10], [11, 12]]), ([[1, 2], [3, 4]], [[5, 6], [7, 8]]), ([[2]], [[3]]), ([[1, 2]], [[1, 2]]), ([[1, 0], [0, 1]], [[4, 5, 6], [7, 8, 9]])]:
    assert rerun(A=A, B=B) == mul(A, B), f"Check A = {A}, B = {B}"`, solution: 'A = [[1, 2, 3], [4, 5, 6]]\nB = [[7, 8], [9, 10], [11, 12]]\nif len(A[0]) != len(B):\n    print("Not possible")\nelse:\n    C = [[0] * len(B[0]) for _ in range(len(A))]\n    for i in range(len(A)):\n        for j in range(len(B[0])):\n            for p in range(len(B)):\n                C[i][j] += A[i][p] * B[p][j]\n    print(C)' } },
    { exercise: { task: { en: 'Compute the square of the square matrix `A` (A · A) and print it.', hi: 'Square matrix `A` ka square (A · A) nikaal kar print karo.' }, starter: 'A = [[1, 1], [1, 0]]\n',
      test: c`for A in [[[1, 1], [1, 0]], [[2, 0], [0, 2]], [[1, 2, 3], [0, 1, 4], [5, 6, 0]]]:
    n = len(A)
    assert rerun(A=A) == str([[sum(A[i][p] * A[p][j] for p in range(n)) for j in range(n)] for i in range(n)])`, solution: 'A = [[1, 1], [1, 0]]\nn = len(A)\nC = [[0] * n for _ in range(n)]\nfor i in range(n):\n    for j in range(n):\n        for p in range(n):\n            C[i][j] += A[i][p] * A[p][j]\nprint(C)' } },
    { exercise: { task: { en: 'Print the `n` × `n` identity matrix, one row per line as a list.', hi: '`n` × `n` identity matrix print karo, har row ek line mein list ki tarah.' }, starter: 'n = 3\n',
      test: c`for n in [3, 1, 4]:
    assert rerun(n=n) == "\n".join(str([1 if r == c else 0 for c in range(n)]) for r in range(n))`, solution: 'n = 3\nfor r in range(n):\n    row = []\n    for c in range(n):\n        if r == c:\n            row.append(1)\n        else:\n            row.append(0)\n    print(row)' } },
    { exercise: { task: { en: 'Print `True` if the square matrix `m` is **symmetric** (equal to its own transpose: m[i][j] == m[j][i] for all i, j).', hi: 'Agar square matrix `m` **symmetric** hai (apne transpose ke barabar: har i, j ke liye m[i][j] == m[j][i]) to `True` print karo.' }, starter: 'm = [[1, 7, 3], [7, 4, 5], [3, 5, 6]]\n',
      test: c`for m in [[[1, 7, 3], [7, 4, 5], [3, 5, 6]], [[1, 2], [3, 4]], [[9]]]:
    assert rerun(m=m) == str(all(m[i][j] == m[j][i] for i in range(len(m)) for j in range(len(m))))`, solution: 'm = [[1, 7, 3], [7, 4, 5], [3, 5, 6]]\nn = len(m)\nsym = True\nfor i in range(n):\n    for j in range(n):\n        if m[i][j] != m[j][i]:\n            sym = False\nprint(sym)' } },
    { exercise: { task: { en: '[LeetCode 48](https://leetcode.com/problems/rotate-image/) Rotate Image: rotate the square matrix `m` 90° clockwise **in place** (transpose, then reverse each row), then print it.', hi: '[LeetCode 48](https://leetcode.com/problems/rotate-image/) Rotate Image: square matrix `m` ko **jagah par** 90° clockwise ghumao (transpose, phir har row ulti), phir print karo.' }, starter: 'm = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]\n',
      test: c`for m in [[[1, 2, 3], [4, 5, 6], [7, 8, 9]], [[5, 1, 9, 11], [2, 4, 8, 10], [13, 3, 6, 7], [15, 14, 12, 16]], [[1]]]:
    assert rerun(m=m) == str([list(r) for r in zip(*m[::-1])])`, solution: 'm = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]\nn = len(m)\nfor i in range(n):\n    for j in range(i + 1, n):\n        m[i][j], m[j][i] = m[j][i], m[i][j]\nfor row in m:\n    row.reverse()\nprint(m)' } },
    { exercise: { task: { en: '[LeetCode 54](https://leetcode.com/problems/spiral-matrix/) Spiral Matrix: print the items of `m` in clockwise spiral order as a list.', hi: '[LeetCode 54](https://leetcode.com/problems/spiral-matrix/) Spiral Matrix: `m` ke items clockwise spiral kram mein list ki tarah print karo.' }, starter: 'm = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]\n',
      test: c`def spiral(m):
    m = [row[:] for row in m]
    out = []
    while m:
        out += m.pop(0)
        m = [list(r) for r in zip(*m)][::-1]
    return out
for m in [[[1, 2, 3], [4, 5, 6], [7, 8, 9]], [[1, 2, 3, 4], [5, 6, 7, 8], [9, 10, 11, 12]], [[1], [2], [3]], [[7]]]:
    assert rerun(m=m) == str(spiral(m)), f"Check {m}"`, solution: 'm = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]\ntop, bottom = 0, len(m) - 1\nleft, right = 0, len(m[0]) - 1\nout = []\nwhile top <= bottom and left <= right:\n    for c in range(left, right + 1):\n        out.append(m[top][c])\n    top += 1\n    for r in range(top, bottom + 1):\n        out.append(m[r][right])\n    right -= 1\n    if top <= bottom:\n        for c in range(right, left - 1, -1):\n            out.append(m[bottom][c])\n        bottom -= 1\n    if left <= right:\n        for r in range(bottom, top - 1, -1):\n            out.append(m[r][left])\n        left += 1\nprint(out)' } },
    { exercise: { task: { en: '[LeetCode 59](https://leetcode.com/problems/spiral-matrix-ii/) Spiral Matrix II: build an `n` × `n` matrix filled with 1 to n² in clockwise spiral order and print it row by row (rows as lists).', hi: '[LeetCode 59](https://leetcode.com/problems/spiral-matrix-ii/) Spiral Matrix II: 1 se n² tak clockwise spiral kram mein bhara `n` × `n` matrix banao aur row-by-row print karo (rows lists ki tarah).' }, starter: 'n = 3\n',
      test: c`def gen(n):
    g = [[0] * n for _ in range(n)]
    r = c = 0
    dr, dc = 0, 1
    for k in range(1, n * n + 1):
        g[r][c] = k
        nr, nc = r + dr, c + dc
        if not (0 <= nr < n and 0 <= nc < n and g[nr][nc] == 0):
            dr, dc = dc, -dr
            nr, nc = r + dr, c + dc
        r, c = nr, nc
    return g
for n in [3, 1, 4]:
    assert rerun(n=n) == "\n".join(str(row) for row in gen(n))`, solution: 'n = 3\ngrid = [[0] * n for _ in range(n)]\ntop, bottom, left, right = 0, n - 1, 0, n - 1\nk = 1\nwhile top <= bottom and left <= right:\n    for c in range(left, right + 1):\n        grid[top][c] = k\n        k += 1\n    top += 1\n    for r in range(top, bottom + 1):\n        grid[r][right] = k\n        k += 1\n    right -= 1\n    for c in range(right, left - 1, -1):\n        grid[bottom][c] = k\n        k += 1\n    bottom -= 1\n    for r in range(bottom, top - 1, -1):\n        grid[r][left] = k\n        k += 1\n    left += 1\nfor row in grid:\n    print(row)' } },
    { exercise: { task: { en: '[LeetCode 832](https://leetcode.com/problems/flipping-an-image/) Flipping an Image: reverse each row of the 0/1 matrix `image`, then invert it (0 → 1, 1 → 0). Print the result.', hi: '[LeetCode 832](https://leetcode.com/problems/flipping-an-image/) Flipping an Image: 0/1 matrix `image` ki har row ulti karo, phir invert karo (0 → 1, 1 → 0). Result print karo.' }, starter: 'image = [[1, 1, 0], [1, 0, 1], [0, 0, 0]]\n',
      test: c`for m in [[[1, 1, 0], [1, 0, 1], [0, 0, 0]], [[1, 1, 0, 0], [1, 0, 0, 1], [0, 1, 1, 1], [1, 0, 1, 0]]]:
    assert rerun(image=m) == str([[1 - x for x in row[::-1]] for row in m])`, solution: 'image = [[1, 1, 0], [1, 0, 1], [0, 0, 0]]\nresult = []\nfor row in image:\n    new_row = []\n    for x in reversed(row):\n        new_row.append(1 - x)\n    result.append(new_row)\nprint(result)' } },
    { exercise: { task: { en: '[LeetCode 566](https://leetcode.com/problems/reshape-the-matrix/) Reshape the Matrix: reshape `mat` into `r` rows and `c` columns, reading items row by row. If r × c differs from the number of items, print the original matrix.', hi: '[LeetCode 566](https://leetcode.com/problems/reshape-the-matrix/) Reshape the Matrix: `mat` ko `r` rows aur `c` columns mein badlo, items row-by-row padh kar. Agar r × c items ki ginti se alag ho to original matrix print karo.' }, starter: 'mat = [[1, 2], [3, 4]]\nr = 1\nc = 4\n',
      test: c`for m, r, cc in [([[1, 2], [3, 4]], 1, 4), ([[1, 2], [3, 4]], 2, 4), ([[1, 2, 3, 4, 5, 6]], 3, 2)]:
    flat = [x for row in m for x in row]
    want = m if r * cc != len(flat) else [flat[i * cc:(i + 1) * cc] for i in range(r)]
    assert rerun(mat=m, r=r, c=cc) == str(want)`, solution: 'mat = [[1, 2], [3, 4]]\nr = 1\nc = 4\nflat = []\nfor row in mat:\n    flat.extend(row)\nif r * c != len(flat):\n    print(mat)\nelse:\n    result = []\n    for i in range(r):\n        result.append(flat[i * c:(i + 1) * c])\n    print(result)' } },
    { exercise: { task: { en: '[LeetCode 766](https://leetcode.com/problems/toeplitz-matrix/) Toeplitz Matrix: print `True` if every top-left to bottom-right diagonal has equal items (m[r][c] == m[r-1][c-1] everywhere).', hi: '[LeetCode 766](https://leetcode.com/problems/toeplitz-matrix/) Toeplitz Matrix: agar har upar-left se neeche-right diagonal ke items barabar hain (har jagah m[r][c] == m[r-1][c-1]) to `True` print karo.' }, starter: 'm = [[1, 2, 3, 4], [5, 1, 2, 3], [9, 5, 1, 2]]\n',
      test: c`for m in [[[1, 2, 3, 4], [5, 1, 2, 3], [9, 5, 1, 2]], [[1, 2], [2, 2]], [[7]]]:
    ok = all(m[r][c] == m[r - 1][c - 1] for r in range(1, len(m)) for c in range(1, len(m[0])))
    assert rerun(m=m) == str(ok)`, solution: 'm = [[1, 2, 3, 4], [5, 1, 2, 3], [9, 5, 1, 2]]\nok = True\nfor r in range(1, len(m)):\n    for c in range(1, len(m[0])):\n        if m[r][c] != m[r - 1][c - 1]:\n            ok = False\nprint(ok)' } },
    { exercise: { task: { en: '[LeetCode 1380](https://leetcode.com/problems/lucky-numbers-in-a-matrix/) Lucky Numbers: a lucky number is the smallest in its row **and** the largest in its column. Print the list of lucky numbers (all items are distinct).', hi: '[LeetCode 1380](https://leetcode.com/problems/lucky-numbers-in-a-matrix/) Lucky Numbers: lucky number apni row mein sabse chhota **aur** apne column mein sabse bada hota hai. Lucky numbers ki list print karo (saare items alag).' }, starter: 'm = [[3, 7, 8], [9, 11, 13], [15, 16, 17]]\n',
      test: c`for m in [[[3, 7, 8], [9, 11, 13], [15, 16, 17]], [[1, 10, 4, 2], [9, 3, 8, 7], [15, 16, 17, 12]], [[7, 8], [1, 2]]]:
    cols = [max(col) for col in zip(*m)]
    want = [x for row in m for j, x in enumerate(row) if x == min(row) and x == cols[j]]
    assert rerun(m=m) == str(want)`, solution: 'm = [[3, 7, 8], [9, 11, 13], [15, 16, 17]]\nlucky = []\nfor r in range(len(m)):\n    for c in range(len(m[0])):\n        x = m[r][c]\n        col = [m[i][c] for i in range(len(m))]\n        if x == min(m[r]) and x == max(col):\n            lucky.append(x)\nprint(lucky)' } },
    { exercise: { task: { en: 'Print the determinant of the 2 × 2 matrix `m` (ad − bc) and, on the next line, of the 3 × 3 matrix `t` (expand along the first row).', hi: '2 × 2 matrix `m` ka determinant (ad − bc) aur agli line mein 3 × 3 matrix `t` ka (pehli row ke saath expand karke) print karo.' }, starter: 'm = [[3, 8], [4, 6]]\nt = [[6, 1, 1], [4, -2, 5], [2, 8, 7]]\n',
      test: c`def d2(a):
    return a[0][0] * a[1][1] - a[0][1] * a[1][0]
def d3(t):
    return (t[0][0] * (t[1][1] * t[2][2] - t[1][2] * t[2][1])
            - t[0][1] * (t[1][0] * t[2][2] - t[1][2] * t[2][0])
            + t[0][2] * (t[1][0] * t[2][1] - t[1][1] * t[2][0]))
for m, t in [([[3, 8], [4, 6]], [[6, 1, 1], [4, -2, 5], [2, 8, 7]]), ([[1, 0], [0, 1]], [[1, 0, 0], [0, 1, 0], [0, 0, 1]])]:
    assert rerun(m=m, t=t) == f"{d2(m)}\n{d3(t)}"`, solution: 'm = [[3, 8], [4, 6]]\nt = [[6, 1, 1], [4, -2, 5], [2, 8, 7]]\nprint(m[0][0] * m[1][1] - m[0][1] * m[1][0])\ndet = (t[0][0] * (t[1][1] * t[2][2] - t[1][2] * t[2][1])\n       - t[0][1] * (t[1][0] * t[2][2] - t[1][2] * t[2][0])\n       + t[0][2] * (t[1][0] * t[2][1] - t[1][1] * t[2][0]))\nprint(det)' } },
    { exercise: { task: { en: '[LeetCode 73](https://leetcode.com/problems/set-matrix-zeroes/) Set Matrix Zeroes: wherever `m` has a 0, set that entire row and column to 0. First record which rows and columns contain a 0, then update. Print the matrix.', hi: '[LeetCode 73](https://leetcode.com/problems/set-matrix-zeroes/) Set Matrix Zeroes: jahan bhi `m` mein 0 hai, wo poori row aur column 0 karo. Pehle note karo kin rows aur columns mein 0 hai, phir update karo. Matrix print karo.' }, starter: 'm = [[1, 1, 1], [1, 0, 1], [1, 1, 1]]\n',
      test: c`for m in [[[1, 1, 1], [1, 0, 1], [1, 1, 1]], [[0, 1, 2, 0], [3, 4, 5, 2], [1, 3, 1, 5]], [[5]]]:
    zr = {r for r in range(len(m)) for c in range(len(m[0])) if m[r][c] == 0}
    zc = {c for r in range(len(m)) for c in range(len(m[0])) if m[r][c] == 0}
    want = [[0 if r in zr or c in zc else m[r][c] for c in range(len(m[0]))] for r in range(len(m))]
    assert rerun(m=m) == str(want)`, solution: 'm = [[1, 1, 1], [1, 0, 1], [1, 1, 1]]\nzero_rows = []\nzero_cols = []\nfor r in range(len(m)):\n    for c in range(len(m[0])):\n        if m[r][c] == 0:\n            zero_rows.append(r)\n            zero_cols.append(c)\nfor r in range(len(m)):\n    for c in range(len(m[0])):\n        if r in zero_rows or c in zero_cols:\n            m[r][c] = 0\nprint(m)' } },
    { exercise: { task: { en: 'Read a matrix from input: the first line has `r c`, then r lines of c numbers. Print the sum of all its items and the largest item, on two lines.', hi: 'Input se matrix padho: pehli line mein `r c`, phir c numbers ki r lines. Saare items ka jod aur sabse bada item do lines mein print karo.' }, starter: '', stdin: '2 3\n1 2 3\n4 5 6',
      test: c`for m in [[[1, 2, 3], [4, 5, 6]], [[-5]], [[3, 9], [7, 1], [0, 2]]]:
    lines = [f"{len(m)} {len(m[0])}"] + [" ".join(map(str, row)) for row in m]
    flat = [x for row in m for x in row]
    assert rerun(_input=lines) == f"{sum(flat)}\n{max(flat)}"`, solution: 'r, c = input().split()\nm = []\nfor _ in range(int(r)):\n    row = []\n    for x in input().split():\n        row.append(int(x))\n    m.append(row)\ntotal = 0\nbiggest = m[0][0]\nfor row in m:\n    for x in row:\n        total += x\n        if x > biggest:\n            biggest = x\nprint(total)\nprint(biggest)' } },
  ],
};
