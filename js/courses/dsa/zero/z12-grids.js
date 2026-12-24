// DSA › Chapter 0 › Nested lists: grids, rows, columns, neighbours.
// Original lesson written for CodeSeekho.
import { c, p, h, tip, warn, ex, exIn, quiz, mcq, out, fn, prog, lesson } from '../kit.js';

export default lesson('zero-grids', '0.12 Grids: lists inside a list', '0.12 Grids: list ke andar lists',
  p(`A table, a chessboard, a picture, a map of islands: all are **grids**. In Python a grid is a list of rows, and each row is a list:

\`grid = [[5, 1, 8], [2, 7, 3]]\`

| | col 0 | col 1 | col 2 |
|---|---|---|---|
| **row 0** | 5 | 1 | 8 |
| **row 1** | 2 | 7 | 3 |

- \`grid[1]\` is the whole row 1: \`[2, 7, 3]\`.
- \`grid[1][2]\` is row 1, then column 2 of it: 3. **Always row first, then column.**
- number of rows: \`len(grid)\`; number of columns: \`len(grid[0])\`.

Many questions about graphs and dynamic programming use grids, so it pays to be comfortable with them.`,
    `Table, chessboard, tasveer, islands ka map: sab **grids** hain. Python mein grid rows ki list hai, aur har row ek list hai:

\`grid = [[5, 1, 8], [2, 7, 3]]\`

| | col 0 | col 1 | col 2 |
|---|---|---|---|
| **row 0** | 5 | 1 | 8 |
| **row 1** | 2 | 7 | 3 |

- \`grid[1]\` poori row 1 hai: \`[2, 7, 3]\`.
- \`grid[1][2]\` row 1, phir uska column 2: 3. **Hamesha pehle row, phir column.**
- rows ki ginti: \`len(grid)\`; columns ki ginti: \`len(grid[0])\`.

Graphs aur dynamic programming ke kai sawaal grids par hain, isliye inme aaram hona faydemand hai.`),
  ex('Walking through rows and columns', 'Rows aur columns par chalna', c`grid = [[5, 1, 8],
        [2, 7, 3]]
rows, cols = len(grid), len(grid[0])

for r in range(rows):
    for c in range(cols):
        print(f"{grid[r][c]:>3}", end="")
    print()

print("row sums:", [sum(row) for row in grid])
col_sums = []
for c in range(cols):            # the column is in the OUTER loop now
    total = 0
    for r in range(rows):
        total += grid[r][c]
    col_sums.append(total)
print("column sums:", col_sums)`,
    `- Outer loop over rows, inner loop over columns = reading order, left to right and top to bottom.
- For column sums we turn the loops around: keep the column fixed and go down through the rows.
- Rows are easy (each is a ready list), columns need a loop.`,
    `- Bahar rows ka loop, andar columns ka = padhne ka kram, left se right aur upar se neeche.
- Column sums ke liye loops ulte: column fixed rakho aur rows mein neeche jao.
- Rows aasaan hain (har ek taiyaar list), columns ke liye loop chahiye.`),
  h('Making a grid, and the famous trap', 'Grid banana, aur mashhoor jaal'),
  ex('Right and wrong', 'Sahi aur galat', c`wrong = [[0] * 3] * 2
wrong[0][0] = 9
print(wrong)

right = [[0] * 3 for _ in range(2)]
right[0][0] = 9
print(right)`,
    `- \`[[0] * 3] * 2\` makes **one** row and puts it into the list twice. It is the same row with two names, so the 9 appears in both.
- The comprehension runs \`[0] * 3\` again for each row, so every row is a separate list.
- Rule: \`[value] * n\` only for simple values (numbers, strings, True/False), a comprehension for lists of lists.`,
    `- \`[[0] * 3] * 2\` **ek** row banata hai aur use list mein do baar rakhta hai. Wahi row, do naam, isliye 9 dono mein dikhta hai.
- Comprehension har row ke liye \`[0] * 3\` dobara chalata hai, isliye har row alag list hai.
- Rule: \`[value] * n\` sirf saadi values (numbers, strings, True/False) ke liye, lists ki list ke liye comprehension.`),
  h('Neighbours of a cell', 'Cell ke padosi'),
  p(`In island, maze and picture problems you look at the cells above, below, left and right. Instead of four copies of the same code, keep the four **directions** in a list and loop over them. For each neighbour first ask: is it still inside the grid?`,
    `Island, bhool-bhulaiya aur picture wale problems mein upar, neeche, left aur right ke cells dekhte hain. Ek hi code chaar baar likhne ki jagah chaar **directions** list mein rakho aur unpar loop chalao. Har padosi ke liye pehle poocho: kya wo grid ke andar hai?`),
  ex('The direction trick', 'Direction wali trick', c`grid = [[5, 1, 8],
        [2, 7, 3],
        [4, 6, 9]]
rows, cols = 3, 3

def neighbours(r, c):
    found = []
    for dr, dc in [(-1, 0), (1, 0), (0, -1), (0, 1)]:   # up, down, left, right
        nr, nc = r + dr, c + dc
        if 0 <= nr < rows and 0 <= nc < cols:
            found.append(grid[nr][nc])
    return found

print(neighbours(1, 1))
print(neighbours(0, 0))`,
    `- \`dr\` and \`dc\` say how the row and the column change: up is row − 1, right is column + 1.
- The middle cell has four neighbours, the corner only two; the check removes the others.
- Without the check, \`grid[-1][0]\` would silently give the **last** row, because negative indexes are allowed. That bug is hard to find.
- For 8 neighbours add the four diagonal directions such as (−1, −1).`,
    `- \`dr\` aur \`dc\` batate hain ki row aur column kaise badalte hain: upar yaani row − 1, right yaani column + 1.
- Beech ke cell ke chaar padosi, kone ke sirf do; check baaki ko hata deta hai.
- Check ke bina \`grid[-1][0]\` chupchaap **aakhri** row de deta, kyunki negative index allowed hai. Ye bug dhoondhna mushkil hai.
- 8 padosiyon ke liye chaar diagonal directions jodo, jaise (−1, −1).`),
  h('Reading a grid from input', 'Input se grid padhna'),
  exIn('Rows, columns, then the rows', 'Pehle rows columns, phir rows', '2 3\n5 1 8\n2 7 3', c`r, c = map(int, input().split())
grid = [list(map(int, input().split())) for _ in range(r)]
print(grid)
for row in zip(*grid):           # the columns, one after the other
    print(*row)`,
    `- The comprehension reads one line for each row. Remember this line for the OPPE.
- \`zip(*grid)\` gives the columns as tuples: a quick way to get the **transpose**.
- \`print(*row)\` prints the items separated by spaces.`,
    `- Comprehension har row ke liye ek line padhta hai. Ye line OPPE ke liye yaad rakho.
- \`zip(*grid)\` columns ko tuples mein deta hai: **transpose** ka chhota tareeka.
- \`print(*row)\` items ko spaces ke saath print karta hai.`),

  quiz(
    out('g = [[1, 2], [3, 4], [5, 6]]\nprint(g[2][0], len(g), len(g[0]))', '5 3 2', 'Row 2, column 0; three rows with two columns.', 'Row 2, column 0; do columns ki teen rows.'),
    out('g = [[0] * 2] * 2\ng[0][1] = 7\nprint(g)', '[[0, 7], [0, 7]]', 'Both rows are the same list.', 'Dono rows ek hi list hain.'),
    mcq('How do you get the last column of row r?', 'Row r ka aakhri column kaise milega?', ['`grid[r][-1]`', '`grid[-1][r]`', '`grid[r, -1]`'], 0, 'Row first, then the last place in it.', 'Pehle row, phir uski aakhri jagah.'),
    out('g = [[1, 2], [3, 4]]\nprint(sum(g[i][i] for i in range(2)))', '5', 'The main diagonal: 1 + 4.', 'Main diagonal: 1 + 4.'),
    mcq('How many neighbours (up, down, left, right) does a cell on the edge, not in a corner, have in a big grid?', 'Bade grid mein kinaare ke (kone ke nahi) cell ke kitne padosi (upar, neeche, left, right) hote hain?', ['2', '3', '4'], 1, 'One direction leads outside.', 'Ek direction bahar jaati hai.'),
    out('print([list(col) for col in zip(*[[1, 2, 3], [4, 5, 6]])])', '[[1, 4], [2, 5], [3, 6]]', 'Rows become columns.', 'Rows columns ban jaati hain.'),
  ),

  h('Practice: grids', 'Practice: grids'),
  fn({ en: 'Return a grid with `r` rows and `c` columns in which the cell (i, j) contains i × j. The rows must be separate lists.', hi: '`r` rows aur `c` columns ka grid return karo jisme cell (i, j) mein i × j ho. Rows alag lists hon.', sig: 'product_grid(r, c)', sol: c`def product_grid(r, c):
    return [[i * j for j in range(c)] for i in range(r)]`, gen: '(R.randint(1, 5), R.randint(1, 5))', ex: ['product_grid(2, 3) == [[0, 0, 0], [0, 1, 2]]'] }),
  fn({ en: 'Return the largest value in the grid together with its position: `(value, row, column)`. Equal values: the first one in reading order.', hi: 'Grid ki sabse badi value uski position ke saath return karo: `(value, row, column)`. Barabar values: padhne ke kram mein pehli.', sig: 'highest_cell(grid)', one: true, sol: c`def highest_cell(grid):
    best = (grid[0][0], 0, 0)
    for r in range(len(grid)):
        for c in range(len(grid[0])):
            if grid[r][c] > best[0]:
                best = (grid[r][c], r, c)
    return best`, gen: '(lambda c: [rand_list(R, c, lo=0, hi=9) for _ in range(R.randint(1, 4))])(R.randint(1, 4))', ex: ['highest_cell([[5, 1], [2, 7]]) == (7, 1, 1)'] }),
  fn({ en: 'Return the sum of all cells on the **border** of the grid (each cell once).', hi: 'Grid ke **border** ke sab cells ka jod return karo (har cell ek baar).', sig: 'border_sum(grid)', one: true, sol: c`def border_sum(grid):
    rows, cols = len(grid), len(grid[0])
    total = 0
    for r in range(rows):
        for c in range(cols):
            if r == 0 or r == rows - 1 or c == 0 or c == cols - 1:
                total += grid[r][c]
    return total`, gen: '(lambda c: [rand_list(R, c, lo=0, hi=9) for _ in range(R.randint(1, 5))])(R.randint(1, 5))', ex: ['border_sum([[1, 2, 3], [4, 5, 6], [7, 8, 9]]) == 40', 'border_sum([[3]]) == 3'] }),
  fn({ en: 'Turn every row around (mirror the picture left ↔ right) and return a new grid.', hi: 'Har row ko ulta karo (tasveer left ↔ right palto) aur naya grid return karo.', sig: 'mirror_picture(grid)', one: true, sol: c`def mirror_picture(grid):
    return [row[::-1] for row in grid]`, gen: '(lambda c: [rand_list(R, c, lo=0, hi=9) for _ in range(R.randint(1, 4))])(R.randint(1, 4))', ex: ['mirror_picture([[1, 2], [3, 4]]) == [[2, 1], [4, 3]]'] }),
  fn({ en: 'In a square grid, return the sum of the **anti-diagonal**: from the top right corner to the bottom left corner.', hi: 'Square grid mein **anti-diagonal** ka jod return karo: upar right kone se neeche left kone tak.', sig: 'anti_diagonal(grid)', one: true, sol: c`def anti_diagonal(grid):
    n = len(grid)
    return sum(grid[i][n - 1 - i] for i in range(n))`, gen: '(lambda n: [rand_list(R, n) for _ in range(n)])(R.randint(1, 5))', ex: ['anti_diagonal([[1, 2], [3, 4]]) == 5'], hint: ['In row i the column is n − 1 − i.', 'Row i mein column n − 1 − i hai.'] }),
  fn({ en: 'Classroom seats: 1 = taken, 0 = free. Return the number of the **fullest row** (the first one if equal).', hi: 'Classroom ki seats: 1 = bhari, 0 = khaali. **Sabse bhari row** ka number return karo (barabar ho to pehli).', sig: 'fullest_row(seats)', one: true, sol: c`def fullest_row(seats):
    best = 0
    for r in range(len(seats)):
        if sum(seats[r]) > sum(seats[best]):
            best = r
    return best`, gen: '(lambda c: [rand_list(R, c, lo=0, hi=1) for _ in range(R.randint(1, 5))])(R.randint(1, 5))', ex: ['fullest_row([[1, 0], [1, 1], [1, 1]]) == 1'] }),
  fn({ en: 'Is every row **and** every column free of repeated numbers? (The grid has any size.)', hi: 'Kya har row **aur** har column mein koi number dohraya nahi gaya? (Grid kisi bhi size ka.)', sig: 'no_repeats_grid(grid)', one: true, sol: c`def no_repeats_grid(grid):
    for row in grid:
        if len(set(row)) != len(row):
            return False
    for c in range(len(grid[0])):
        column = [row[c] for row in grid]
        if len(set(column)) != len(column):
            return False
    return True`, gen: '(lambda n: [[(i + j) % n + (0 if R.random() < 0.95 else 1) for j in range(n)] for i in range(n)])(R.randint(1, 5))', ex: ['no_repeats_grid([[1, 2], [2, 1]]) == True', 'no_repeats_grid([[1, 2], [1, 3]]) == False'], hint: ['`set(row)` keeps each value once; compare the lengths.', '`set(row)` har value ek baar rakhta hai; lengths milao.'] }),
  fn({ en: 'Return the number of neighbours (up, down, left, right) of the cell `(r, c)` whose value is **larger** than the cell itself.', hi: 'Cell `(r, c)` ke kitne padosi (upar, neeche, left, right) us cell se **bade** hain, return karo.', sig: 'higher_around(grid, r, c)', sol: c`def higher_around(grid, r, c):
    count = 0
    for dr, dc in [(-1, 0), (1, 0), (0, -1), (0, 1)]:
        nr, nc = r + dr, c + dc
        if 0 <= nr < len(grid) and 0 <= nc < len(grid[0]) and grid[nr][nc] > grid[r][c]:
            count += 1
    return count`, gen: '(lambda n, m: ([rand_list(R, m, lo=0, hi=5) for _ in range(n)], R.randrange(n), R.randrange(m)))(R.randint(1, 4), R.randint(1, 4))', ex: ['higher_around([[5, 1, 8], [2, 7, 3]], 0, 1) == 3', 'higher_around([[4]], 0, 0) == 0'] }),
  fn({ en: 'Tic-tac-toe: a 3 × 3 board with `"X"`, `"O"` and `" "`. Return the winner (`"X"` or `"O"`) or `None`. At most one player has a full line.', hi: 'Tic-tac-toe: 3 × 3 board jisme `"X"`, `"O"` aur `" "`. Jeetne wala (`"X"` ya `"O"`) return karo, ya `None`. Zyada se zyada ek player ki poori line hai.', sig: 'winner(board)', one: true, sol: c`def winner(board):
    lines = [list(row) for row in board]
    lines += [[board[r][c] for r in range(3)] for c in range(3)]
    lines.append([board[i][i] for i in range(3)])
    lines.append([board[i][2 - i] for i in range(3)])
    for line in lines:
        if line[0] != " " and line[0] == line[1] == line[2]:
            return line[0]
    return None`, cases: '[[["X", "O", " "], ["X", "O", " "], ["X", " ", " "]], [["O", "X", "X"], ["X", "O", " "], [" ", " ", "O"]], [["X", "X", "O"], ["X", "O", " "], ["O", " ", " "]], [["X", "O", "X"], ["X", "O", "O"], ["O", "X", "X"]], [[" ", " ", " "]] * 3, [["O", "O", "O"], ["X", "X", " "], [" ", "X", " "]], [["X", " ", "O"], [" ", "X", "O"], [" ", "X", "O"]]]', ex: ['winner([["X", "O", " "], ["X", "O", " "], ["X", " ", " "]]) == "X"', 'winner([[" ", " ", " "], [" ", " ", " "], [" ", " ", " "]]) is None'], hint: ['Collect all 8 lines (3 rows, 3 columns, 2 diagonals) in a list, then check each.', 'Sab 8 lines (3 rows, 3 columns, 2 diagonals) list mein jama karo, phir har ek check karo.'] }),
  fn({ en: 'A robot starts at row 0, column 0. `moves` is a text of `U`, `D`, `L`, `R`. Moves that would leave the `rows` × `cols` grid are ignored. Return its final position `(r, c)`.', hi: 'Robot row 0, column 0 se shuru karta hai. `moves` `U`, `D`, `L`, `R` ka text hai. Jo chaal `rows` × `cols` grid ke bahar le jaaye use chhod do. Aakhri position `(r, c)` return karo.', sig: 'robot_walk(rows, cols, moves)', sol: c`def robot_walk(rows, cols, moves):
    step = {"U": (-1, 0), "D": (1, 0), "L": (0, -1), "R": (0, 1)}
    r = c = 0
    for m in moves:
        dr, dc = step[m]
        if 0 <= r + dr < rows and 0 <= c + dc < cols:
            r += dr
            c += dc
    return r, c`, gen: '(R.randint(1, 4), R.randint(1, 4), rand_str(R, R.randint(0, 12), "UDLR"))', ex: ['robot_walk(2, 3, "RRRD") == (1, 2)', 'robot_walk(1, 1, "UDLR") == (0, 0)'] }),
  fn({ en: 'Return a new grid in which every row that contains a 0 is **completely** 0; other rows stay.', hi: 'Naya grid return karo jisme jis row mein 0 hai wo **poori** 0 ho jaaye; baaki rows waisi hi.', sig: 'blank_rows(grid)', one: true, sol: c`def blank_rows(grid):
    return [[0] * len(row) if 0 in row else row[:] for row in grid]`, gen: '(lambda c: [rand_list(R, c, lo=0, hi=6) for _ in range(R.randint(1, 4))])(R.randint(1, 4))', ex: ['blank_rows([[1, 0], [3, 4]]) == [[0, 0], [3, 4]]'] }),
  prog({ en: 'Read `r c` and then the grid. Print the grid turned by 90° **to the left** (anticlockwise): the last column becomes the first row.', hi: '`r c` aur phir grid padho. Grid ko 90° **left** (anticlockwise) ghuma kar print karo: aakhri column pehli row ban jaata hai.', inputs: ['2 3\n1 2 3\n4 5 6'], gen: '(lambda r, c: f"{r} {c}\\n" + "\\n".join(" ".join(str(R.randint(0, 9)) for _ in range(c)) for _ in range(r)))(R.randint(1, 4), R.randint(1, 4))', sol: c`r, c = map(int, input().split())
grid = [list(map(int, input().split())) for _ in range(r)]
for j in range(c - 1, -1, -1):
    print(*[grid[i][j] for i in range(r)])` }),
  prog({ en: 'Read `r c` and then `r` rows of text with `#` (tree) and `.` (grass). Print the number of trees in each row on one line and the number of trees in each column on the next line.', hi: '`r c` aur phir `#` (ped) aur `.` (ghaas) ki `r` rows padho. Ek line mein har row ke ped aur agli line mein har column ke ped print karo.', inputs: ['2 4\n#..#\n.#.#'], gen: '(lambda r, c: f"{r} {c}\\n" + "\\n".join("".join(R.choice("#..") for _ in range(c)) for _ in range(r)))(R.randint(1, 5), R.randint(1, 6))', sol: c`r, c = map(int, input().split())
grid = [input() for _ in range(r)]
print(*[row.count("#") for row in grid])
print(*[sum(1 for row in grid if row[j] == "#") for j in range(c)])` }),
  prog({ en: 'Read `n` and print an n × n grid of numbers that starts with 1 in the top left corner and runs like a **snake**: the first row left to right, the second right to left, and so on.', hi: '`n` padho aur n × n grid print karo jo upar left mein 1 se shuru hokar **saanp** ki tarah chale: pehli row left se right, doosri right se left, aise hi.', inputs: ['3'], gen: 'str(R.randint(1, 8))', sol: c`n = int(input())
x = 1
for i in range(n):
    row = list(range(x, x + n))
    if i % 2 == 1:
        row = row[::-1]
    print(*row)
    x += n` }),
);
