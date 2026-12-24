// DSA › Arrays › 7. 2D arrays and matrix traversal. Original lesson written for CodeSeekho.
import { c, p, h, tip, warn, ex, show, quiz, mcq, out, fn, lesson } from '../kit.js';

const GRID = (lo, hi) => `(lambda r, c: [[R.randint(${lo}, ${hi}) for _ in range(c)] for _ in range(r)])(R.randint(1, 5), R.randint(1, 5))`;
const SQUARE = (lo, hi) => `(lambda n: [[R.randint(${lo}, ${hi}) for _ in range(n)] for _ in range(n)])(R.randint(1, 5))`;

export default lesson('matrices-2d', '2D arrays: traversal, rotation and in-place tricks', '2D arrays: traversal, rotation aur in-place tricks',
  p(`A matrix (grid) is a list of rows: \`grid[r][c]\` is row r, column c, with \`R = len(grid)\` rows and \`C = len(grid[0])\` columns. Grids model images, game boards, spreadsheets, maps and the "board" in many interview questions.

Core skills for grid problems:
- **Index arithmetic**: neighbours of (r, c) are (r ± 1, c) and (r, c ± 1); always check \`0 <= r < R and 0 <= c < C\`. A direction list \`[(1, 0), (-1, 0), (0, 1), (0, -1)]\` keeps the code short.
- **Diagonals**: cells on the same main diagonal share \`r − c\`; on the same anti-diagonal they share \`r + c\`. That turns diagonal problems into dictionary grouping.
- **Transformations**: transpose swaps (r, c) ↔ (c, r). Rotating 90° clockwise = transpose, then reverse each row. Counter-clockwise = transpose, then reverse the row order.
- **Layer-by-layer traversal** for spirals: keep four boundaries top, bottom, left, right and shrink them after each side.
- **In-place state encoding**: when updates must not affect each other (Game of Life, set zeroes), store the "next" state in spare bits or in the first row/column instead of a second grid.
- **Staircase search** in a matrix sorted by rows and columns: start top-right; go left if too big, down if too small, O(R + C).`,
    `Matrix (grid) rows ki list hai: \`grid[r][c]\` row r, column c hai, \`R = len(grid)\` rows aur \`C = len(grid[0])\` columns ke saath. Grids images, game boards, spreadsheets, maps aur kai interview sawaalon ke "board" ko darshaate hain.

Grid problems ke mool hunar:
- **Index arithmetic**: (r, c) ke padosi (r ± 1, c) aur (r, c ± 1) hain; hamesha \`0 <= r < R and 0 <= c < C\` check karo. Direction list \`[(1, 0), (-1, 0), (0, 1), (0, -1)]\` code chhota rakhti hai.
- **Diagonals**: ek hi main diagonal ke cells ka \`r − c\` same hota hai; ek hi anti-diagonal par \`r + c\` same. Isse diagonal problems dictionary grouping ban jaate hain.
- **Transformations**: transpose (r, c) ↔ (c, r) badalta hai. 90° clockwise rotate = transpose, phir har row ulti. Counter-clockwise = transpose, phir rows ka kram ulta.
- Spirals ke liye **layer-by-layer traversal**: chaar boundaries top, bottom, left, right rakho aur har side ke baad chhoti karo.
- **In-place state encoding**: jab updates ek doosre ko prabhavit na karein (Game of Life, set zeroes), "agli" state doosre grid ke bajaye khaali bits mein ya pehli row/column mein rakho.
- Rows aur columns dono se sorted matrix mein **staircase search**: top-right se shuru; bada ho to left, chhota ho to neeche, O(R + C).`),

  h('Spiral order with four boundaries', 'Chaar boundaries ke saath spiral order'),
  ex('Walking a matrix in a spiral', 'Matrix ko spiral mein chalna', c`def spiral(m):
    out = []
    top, bottom, left, right = 0, len(m) - 1, 0, len(m[0]) - 1
    while top <= bottom and left <= right:
        for c in range(left, right + 1):        # top row, left to right
            out.append(m[top][c])
        top += 1
        for r in range(top, bottom + 1):        # right column, downwards
            out.append(m[r][right])
        right -= 1
        if top <= bottom:
            for c in range(right, left - 1, -1):  # bottom row, right to left
                out.append(m[bottom][c])
            bottom -= 1
        if left <= right:
            for r in range(bottom, top - 1, -1):  # left column, upwards
                out.append(m[r][left])
            left += 1
    return out

print(spiral([[1, 2, 3, 4], [5, 6, 7, 8], [9, 10, 11, 12]]))`,
    `- After each side we move that boundary inwards, so every cell is visited exactly once: O(R·C).
- The two \`if\` checks stop a single remaining row or column from being walked twice (try a 1 × 4 or 4 × 1 matrix).`,
    `- Har side ke baad wo boundary andar khiskaate hain, isliye har cell bilkul ek baar: O(R·C).
- Do \`if\` checks bachi akeli row ya column ko do baar chalne se rokte hain (1 × 4 ya 4 × 1 matrix aazmaao).`),
  ex('Rotate 90° clockwise in place', 'Jagah par 90° clockwise rotate', c`def rotate(m):
    n = len(m)
    for r in range(n):                    # transpose: swap across the main diagonal
        for c in range(r + 1, n):
            m[r][c], m[c][r] = m[c][r], m[r][c]
    for row in m:                         # then mirror each row
        row.reverse()

grid = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]
rotate(grid)
print(grid)`,
    `- Transposing turns rows into columns: [[1, 4, 7], [2, 5, 8], [3, 6, 9]]. Reversing each row then gives [[7, 4, 1], [8, 5, 2], [9, 6, 3]], the clockwise rotation.
- Only cells above the diagonal are swapped (c > r), otherwise each pair would be swapped twice and nothing would change. O(n²) time, O(1) extra space.`,
    `- Transpose rows ko columns bana deta hai: [[1, 4, 7], [2, 5, 8], [3, 6, 9]]. Phir har row ulti karne se [[7, 4, 1], [8, 5, 2], [9, 6, 3]], clockwise rotation.
- Sirf diagonal ke upar ke cells swap hote hain (c > r), warna har jodi do baar swap hoti aur kuch na badalta. O(n²) time, O(1) extra space.`),
  ex('Grouping cells by diagonal', 'Cells ko diagonal se group karna', c`from collections import defaultdict

m = [[1, 2, 3],
     [4, 5, 6],
     [7, 8, 9]]
main, anti = defaultdict(list), defaultdict(list)
for r, row in enumerate(m):
    for c, x in enumerate(row):
        main[r - c].append(x)      # same r - c: same "\\" diagonal
        anti[r + c].append(x)      # same r + c: same "/" diagonal
print(dict(main))
print(dict(anti))`,
    `- Moving down-right along a "\\" diagonal increases r and c together, so r − c stays fixed; along a "/" diagonal r goes up while c goes down, so r + c stays fixed.
- Grouping by these keys solves Toeplitz checks, sorting each diagonal, diagonal traversal and the N-Queens attack test.`,
    `- "\\" diagonal par neeche-right chalne se r aur c saath badhte hain, isliye r − c fixed; "/" diagonal par r badhta aur c ghatta hai, isliye r + c fixed.
- In keys se grouping Toeplitz check, har diagonal sort karna, diagonal traversal aur N-Queens attack test hal karti hai.`),
  warn(`For an R × C grid, \`len(grid)\` is the number of **rows**. Mixing up R and C only shows up on non-square inputs, so always test a rectangular grid.`,
    `R × C grid mein \`len(grid)\` **rows** ki ginti hai. R aur C ki gadbad sirf non-square inputs par dikhti hai, isliye hamesha rectangular grid test karo.`),
  tip(`\`list(zip(*grid))\` transposes a grid in one line (giving tuples), and \`[list(row) for row in zip(*grid[::-1])]\` rotates clockwise. Use them when extra memory is fine.`,
    `\`list(zip(*grid))\` ek line mein grid transpose karta hai (tuples deta hai), aur \`[list(row) for row in zip(*grid[::-1])]\` clockwise rotate karta hai. Jab extra memory theek ho tab use karo.`),

  quiz(
    mcq('Rotating a square matrix 90° clockwise equals…', 'Square matrix ko 90° clockwise rotate karna barabar hai…', [['Transpose, then reverse each row', 'Transpose, phir har row ulti'], ['Reverse each row only', 'Sirf har row ulti'], ['Transpose twice', 'Do baar transpose']], 0, 'Try it on a 2 × 2.', '2 × 2 par aazmaao.'),
    mcq('Cells on the same "/" anti-diagonal share…', 'Ek hi "/" anti-diagonal ke cells kya share karte hain?', ['r + c', 'r − c', 'r · c', 'r'], 0, 'One goes up, the other down.', 'Ek badhta, doosra ghatta.'),
    mcq('Staircase search in a row- and column-sorted R × C matrix costs…', 'Row aur column dono se sorted R × C matrix mein staircase search ki keemat…', ['O(R + C)', 'O(R·C)', 'O(log(R·C))', 'O(R log C)'], 0, 'Each step removes a row or a column.', 'Har kadam ek row ya column hataata hai.'),
    out('g = [[1, 2], [3, 4], [5, 6]]\nprint([list(r) for r in zip(*g)])', '[[1, 3, 5], [2, 4, 6]]', '3 × 2 becomes 2 × 3.', '3 × 2 ban jaata hai 2 × 3.'),
    out('g = [[1, 2], [3, 4]]\nprint([list(r) for r in zip(*g[::-1])])', '[[3, 1], [4, 2]]', 'Clockwise rotation.', 'Clockwise rotation.'),
    out('g = [[1, 2, 3], [4, 5, 6]]\nprint(len(g), len(g[0]), g[1][2])', '2 3 6', 'Rows, columns, row 1 column 2.', 'Rows, columns, row 1 column 2.'),
  ),

  h('Practice: grids', 'Practice: grids'),
  fn({ en: 'Return the transpose of the R × C matrix (a C × R matrix with out[c][r] = matrix[r][c]).', hi: 'R × C matrix ka transpose (C × R matrix jahan out[c][r] = matrix[r][c]).', sig: 'transpose(matrix)', one: true,
    sol: c`def transpose(matrix):
    R, C = len(matrix), len(matrix[0])
    return [[matrix[r][c] for r in range(R)] for c in range(C)]`, gen: GRID(0, 9), ex: ['transpose([[1, 2, 3], [0, 5, 2]]) == [[1, 0], [2, 5], [3, 2]]', 'transpose([[0], [9], [6]]) == [[0, 9, 6]]'] }),
  fn({ en: 'Rotate the n × n matrix 90° clockwise **in place** (no new matrix). Return nothing.', hi: 'n × n matrix ko 90° clockwise **jagah par** rotate karo (nayi matrix nahi). Kuch return mat karo.', sig: 'rotate_image(matrix)', one: true, mutate: 0, forbid: ['zip'],
    sol: c`def rotate_image(matrix):
    n = len(matrix)
    for r in range(n):
        for c in range(r + 1, n):
            matrix[r][c], matrix[c][r] = matrix[c][r], matrix[r][c]
    for row in matrix:
        row.reverse()`, ref: c`def rotate_image(matrix):
    matrix[:] = [list(r) for r in zip(*matrix[::-1])]`, gen: SQUARE(0, 9), ex: ['rotate_image([[6, 3], [0, 6]]) == [[0, 6], [6, 3]]', 'rotate_image([[9, 9], [0, 7]]) == [[0, 9], [7, 9]]'] }),
  fn({ en: 'Return all elements of the matrix in clockwise spiral order, starting top-left.', hi: 'Matrix ke saare elements clockwise spiral kram mein, top-left se shuru.', sig: 'spiral_order(matrix)', one: true,
    sol: c`def spiral_order(matrix):
    out = []
    top, bottom, left, right = 0, len(matrix) - 1, 0, len(matrix[0]) - 1
    while top <= bottom and left <= right:
        for c in range(left, right + 1):
            out.append(matrix[top][c])
        top += 1
        for r in range(top, bottom + 1):
            out.append(matrix[r][right])
        right -= 1
        if top <= bottom:
            for c in range(right, left - 1, -1):
                out.append(matrix[bottom][c])
            bottom -= 1
        if left <= right:
            for r in range(bottom, top - 1, -1):
                out.append(matrix[r][left])
            left += 1
    return out`, ref: c`def spiral_order(matrix):
    m = [row[:] for row in matrix]
    out = []
    while m:
        out += m.pop(0)
        m = [list(r) for r in zip(*m)][::-1]
    return out`, gen: GRID(0, 9), ex: ['spiral_order([[7, 2], [9, 4], [5, 4]]) == [7, 2, 4, 4, 5, 9]', 'spiral_order([[7, 2, 1, 8]]) == [7, 2, 1, 8]'] }),
  fn({ en: 'Return an n × n matrix filled with 1..n² in clockwise spiral order.', hi: 'n × n matrix jo 1..n² se clockwise spiral kram mein bhari ho.', sig: 'generate_spiral(n)', one: true,
    sol: c`def generate_spiral(n):
    m = [[0] * n for _ in range(n)]
    r = c = 0
    dr, dc = 0, 1
    for k in range(1, n * n + 1):
        m[r][c] = k
        nr, nc = r + dr, c + dc
        if not (0 <= nr < n and 0 <= nc < n) or m[nr][nc]:
            dr, dc = dc, -dr            # turn right
            nr, nc = r + dr, c + dc
        r, c = nr, nc
    return m`, gen: 'R.randint(1, 7)', ex: ['generate_spiral(4) == [[1, 2, 3, 4], [12, 13, 14, 5], [11, 16, 15, 6], [10, 9, 8, 7]]', 'generate_spiral(2) == [[1, 2], [4, 3]]'] }),
  fn({ en: 'Start at (r_start, c_start) facing east in an R × C grid and walk a growing clockwise spiral (steps 1, 1, 2, 2, 3, 3, …), possibly leaving the grid. Return the coordinates [r, c] of the grid cells in the order visited.', hi: 'R × C grid mein (r_start, c_start) se east ki taraf mukh karke badhte clockwise spiral mein chalo (kadam 1, 1, 2, 2, 3, 3, …), grid se bahar bhi ja sakte ho. Grid cells ke coordinates [r, c] jis kram mein dekhe gaye.', sig: 'spiral_matrix_iii(rows, cols, r_start, c_start)',
    sol: c`def spiral_matrix_iii(rows, cols, r_start, c_start):
    out = [[r_start, c_start]]
    r, c = r_start, c_start
    dirs = [(0, 1), (1, 0), (0, -1), (-1, 0)]
    step, d = 1, 0
    while len(out) < rows * cols:
        for _ in range(2):              # two sides per step length
            dr, dc = dirs[d]
            for _ in range(step):
                r, c = r + dr, c + dc
                if 0 <= r < rows and 0 <= c < cols:
                    out.append([r, c])
            d = (d + 1) % 4
        step += 1
    return out`, gen: '(lambda R_, C_: (R_, C_, R.randrange(R_), R.randrange(C_)))(R.randint(1, 5), R.randint(1, 5))', ex: ['spiral_matrix_iii(1, 4, 0, 1) == [[0, 1], [0, 2], [0, 0], [0, 3]]', 'spiral_matrix_iii(2, 1, 1, 0) == [[1, 0], [0, 0]]'] }),
  fn({ en: 'If a cell is 0, set its whole row and column to 0. Do it **in place**; for O(1) extra space, use the first row and column as markers. Return nothing.', hi: 'Agar cell 0 hai, to uski poori row aur column 0 karo. **Jagah par** karo; O(1) extra space ke liye pehli row aur column ko markers banao. Kuch return mat karo.', sig: 'set_zeroes(matrix)', one: true, mutate: 0,
    sol: c`def set_zeroes(matrix):
    R, C = len(matrix), len(matrix[0])
    first_row = any(matrix[0][c] == 0 for c in range(C))
    first_col = any(matrix[r][0] == 0 for r in range(R))
    for r in range(1, R):
        for c in range(1, C):
            if matrix[r][c] == 0:
                matrix[r][0] = matrix[0][c] = 0     # mark row r and column c
    for r in range(1, R):
        for c in range(1, C):
            if matrix[r][0] == 0 or matrix[0][c] == 0:
                matrix[r][c] = 0
    if first_row:
        for c in range(C):
            matrix[0][c] = 0
    if first_col:
        for r in range(R):
            matrix[r][0] = 0`, ref: c`def set_zeroes(matrix):
    rows = {r for r, row in enumerate(matrix) for x in row if x == 0}
    cols = {c for row in matrix for c, x in enumerate(row) if x == 0}
    for r in range(len(matrix)):
        for c in range(len(matrix[0])):
            if r in rows or c in cols:
                matrix[r][c] = 0`, gen: GRID(0, 4), ex: ['set_zeroes([[3, 2], [2, 4], [0, 0]]) == [[0, 0], [0, 0], [0, 0]]', 'set_zeroes([[3, 0, 2, 4]]) == [[0, 0, 0, 0]]'] }),
  fn({ en: 'Apply one step of Conway\'s Game of Life to the 0/1 board **in place**: a live cell with 2 or 3 live neighbours lives, a dead cell with exactly 3 becomes alive, all others die. Encode the next state in bit 1 (value 2) while reading bit 0. Return nothing.', hi: '0/1 board par Conway ke Game of Life ka ek kadam **jagah par** lagao: 2 ya 3 zinda padosiyon wala zinda cell jeeta hai, bilkul 3 wala mara cell zinda hota hai, baaki sab marte hain. Bit 0 padhte hue agli state bit 1 (value 2) mein rakho. Kuch return mat karo.', sig: 'game_of_life(board)', one: true, mutate: 0,
    sol: c`def game_of_life(board):
    R, C = len(board), len(board[0])
    for r in range(R):
        for c in range(C):
            live = 0
            for dr in (-1, 0, 1):
                for dc in (-1, 0, 1):
                    if (dr or dc) and 0 <= r + dr < R and 0 <= c + dc < C:
                        live += board[r + dr][c + dc] & 1     # current state only
            if live == 3 or (live == 2 and board[r][c] & 1):
                board[r][c] |= 2                              # next state: alive
    for r in range(R):
        for c in range(C):
            board[r][c] >>= 1`, ref: c`def game_of_life(board):
    R, C = len(board), len(board[0])
    old = [row[:] for row in board]
    for r in range(R):
        for c in range(C):
            n = sum(old[i][j] for i in range(max(0, r - 1), min(R, r + 2)) for j in range(max(0, c - 1), min(C, c + 2))) - old[r][c]
            board[r][c] = 1 if n == 3 or (n == 2 and old[r][c]) else 0`, gen: GRID(0, 1), ex: ['game_of_life([[0, 0, 0], [1, 0, 1]]) == [[0, 0, 0], [0, 0, 0]]', 'game_of_life([[1, 1, 0, 0]]) == [[0, 0, 0, 0]]'] }),
  fn({ en: 'Each row and each column is sorted ascending. Return `True` if `target` is in the matrix, in O(R + C) with a staircase search from the top-right corner.', hi: 'Har row aur har column badhte kram mein sorted hai. Agar `target` matrix mein hai to `True`, top-right kone se staircase search se O(R + C) mein.', sig: 'search_matrix_ii(matrix, target)',
    sol: c`def search_matrix_ii(matrix, target):
    r, c = 0, len(matrix[0]) - 1
    while r < len(matrix) and c >= 0:
        x = matrix[r][c]
        if x == target:
            return True
        if x > target:
            c -= 1          # everything below in this column is even bigger
        else:
            r += 1          # everything left in this row is even smaller
    return False`, ref: c`def search_matrix_ii(matrix, target):
    return any(target in row for row in matrix)`, gen: '((lambda r, c: [[i * 3 + j * 2 + R.randint(0, 1) for j in range(c)] for i in range(r)])(R.randint(1, 5), R.randint(1, 5)), R.randint(0, 20))', ex: ['search_matrix_ii([[1, 2, 4, 6, 9], [4, 6, 8, 10, 12]], 19) is False', 'search_matrix_ii([[1], [3], [7], [9]], 1) is True'] }),
  fn({ en: 'Rows and columns are sorted in **non-increasing** order. Count the negative numbers in O(R + C) with a staircase walk.', hi: 'Rows aur columns **non-increasing** kram mein sorted hain. Staircase walk se O(R + C) mein negative numbers gino.', sig: 'count_negatives(grid)', one: true,
    sol: c`def count_negatives(grid):
    R, C = len(grid), len(grid[0])
    r, c, count = R - 1, 0, 0
    while r >= 0 and c < C:
        if grid[r][c] < 0:
            count += C - c        # the rest of this row is negative too
            r -= 1
        else:
            c += 1
    return count`, ref: c`def count_negatives(grid):
    return sum(1 for row in grid for x in row if x < 0)`, gen: '(lambda r, c: [[5 - 2 * i - 3 * j + R.randint(0, 1) for j in range(c)] for i in range(r)])(R.randint(1, 5), R.randint(1, 5))', ex: ['count_negatives([[6, 3], [4, 1], [2, -2], [-1, -4], [-2, -5]]) == 5', 'count_negatives([[6, 2], [3, 0], [2, -2]]) == 1'] }),
  fn({ en: 'Check whether a 9 × 9 Sudoku board (strings "1"–"9" or ".") is valid: no digit repeats in any row, column or 3 × 3 box (empty cells are fine; it need not be solvable).', hi: 'Check karo ki 9 × 9 Sudoku board (strings "1"–"9" ya ".") valid hai: kisi row, column ya 3 × 3 box mein koi digit dohraaya na ho (khaali cells theek; hal hona zaroori nahi).', sig: 'is_valid_sudoku(board)', one: true,
    sol: c`def is_valid_sudoku(board):
    seen = set()
    for r in range(9):
        for c in range(9):
            d = board[r][c]
            if d == ".":
                continue
            keys = (("row", r, d), ("col", c, d), ("box", r // 3, c // 3, d))
            if any(k in seen for k in keys):
                return False
            seen.update(keys)
    return True`, ref: c`def is_valid_sudoku(board):
    def ok(cells):
        d = [x for x in cells if x != "."]
        return len(d) == len(set(d))
    rows = all(ok(row) for row in board)
    cols = all(ok([board[r][c] for r in range(9)]) for c in range(9))
    boxes = all(ok([board[r][c] for r in range(br, br + 3) for c in range(bc, bc + 3)]) for br in (0, 3, 6) for bc in (0, 3, 6))
    return rows and cols and boxes`, gen: '(lambda base: [[R.choice([str(x), "."]) for x in row] for row in base] if R.random() < 0.6 else [[R.choice("123456789" + "......") for _ in range(9)] for _ in range(9)])([[(3 * (r % 3) + r // 3 + c) % 9 + 1 for c in range(9)] for r in range(9)])', ex: ['is_valid_sudoku([[\'.\', \'2\', \'3\', \'.\', \'.\', \'.\', \'.\', \'8\', \'9\'], [\'4\', \'.\', \'6\', \'7\', \'8\', \'9\', \'.\', \'.\', \'3\'], [\'.\', \'.\', \'9\', \'.\', \'.\', \'3\', \'.\', \'.\', \'6\'], [\'.\', \'3\', \'4\', \'5\', \'6\', \'7\', \'.\', \'9\', \'.\'], [\'.\', \'.\', \'7\', \'8\', \'9\', \'.\', \'.\', \'.\', \'.\'], [\'8\', \'9\', \'1\', \'.\', \'3\', \'4\', \'5\', \'6\', \'7\'], [\'.\', \'.\', \'.\', \'6\', \'7\', \'8\', \'9\', \'.\', \'2\'], [\'6\', \'.\', \'8\', \'.\', \'1\', \'.\', \'3\', \'4\', \'.\'], [\'9\', \'.\', \'2\', \'3\', \'4\', \'.\', \'6\', \'7\', \'.\']]) is True', 'is_valid_sudoku([[\'8\', \'6\', \'7\', \'2\', \'2\', \'7\', \'.\', \'3\', \'4\'], [\'7\', \'9\', \'2\', \'3\', \'2\', \'.\', \'.\', \'4\', \'9\'], [\'5\', \'6\', \'7\', \'4\', \'8\', \'6\', \'5\', \'5\', \'.\'], [\'8\', \'.\', \'8\', \'2\', \'1\', \'3\', \'6\', \'.\', \'3\'], [\'.\', \'.\', \'4\', \'4\', \'3\', \'.\', \'.\', \'.\', \'2\'], [\'3\', \'.\', \'.\', \'2\', \'.\', \'.\', \'.\', \'3\', \'9\'], [\'.\', \'.\', \'1\', \'1\', \'4\', \'3\', \'5\', \'4\', \'8\'], [\'.\', \'.\', \'.\', \'.\', \'.\', \'6\', \'.\', \'4\', \'7\'], [\'3\', \'2\', \'3\', \'.\', \'3\', \'.\', \'3\', \'6\', \'8\']]) is False'] }),
  fn({ en: 'Return `True` if every top-left-to-bottom-right diagonal has equal elements (matrix[r][c] == matrix[r − 1][c − 1] everywhere).', hi: 'Agar har top-left se bottom-right diagonal ke elements barabar hon (har jagah matrix[r][c] == matrix[r − 1][c − 1]) to `True`.', sig: 'is_toeplitz(matrix)', one: true,
    sol: c`def is_toeplitz(matrix):
    return all(matrix[r][c] == matrix[r - 1][c - 1] for r in range(1, len(matrix)) for c in range(1, len(matrix[0])))`, gen: 'R.choice([(lambda r, c, base: [[base[j - i + r] for j in range(c)] for i in range(r)])(R.randint(1, 4), R.randint(1, 4), [R.randint(0, 3) for _ in range(10)]), ' + GRID(0, 1) + '])', ex: ['is_toeplitz([[3, 2, 1, 1], [2, 3, 2, 1], [1, 2, 3, 2]]) is True', 'is_toeplitz([[1, 0, 1], [1, 0, 1]]) is False'] }),
  fn({ en: 'Return all elements in zigzag diagonal order: anti-diagonal 0 upwards, then anti-diagonal 1 downwards, and so on (group by r + c, reverse the even groups).', hi: 'Saare elements zigzag diagonal kram mein: anti-diagonal 0 upar ki taraf, phir anti-diagonal 1 neeche, aise hi (r + c se group karo, even groups ulte).', sig: 'find_diagonal_order(mat)', one: true,
    sol: c`def find_diagonal_order(mat):
    R, C = len(mat), len(mat[0])
    out = []
    for s in range(R + C - 1):
        diag = [mat[r][s - r] for r in range(max(0, s - C + 1), min(R, s + 1))]   # top to bottom
        out.extend(diag[::-1] if s % 2 == 0 else diag)
    return out`, gen: GRID(0, 9), ex: ['find_diagonal_order([[5, 4], [8, 7], [7, 4]]) == [5, 4, 8, 7, 7, 4]', 'find_diagonal_order([[7, 5, 9, 8]]) == [7, 5, 9, 8]'] }),
  fn({ en: '`nums` is a list of rows of **different lengths**. Return the elements anti-diagonal by anti-diagonal (by r + c), each anti-diagonal from bottom to top.', hi: '`nums` **alag lambaiyon** wali rows ki list hai. Elements anti-diagonal dar anti-diagonal (r + c se), har anti-diagonal neeche se upar.', sig: 'diagonal_order_ii(nums)', one: true,
    sol: c`from collections import defaultdict

def diagonal_order_ii(nums):
    groups = defaultdict(list)
    for r, row in enumerate(nums):
        for c, x in enumerate(row):
            groups[r + c].append(x)
    out = []
    for s in sorted(groups):
        out.extend(reversed(groups[s]))
    return out`, gen: '[[R.randint(0, 9) for _ in range(R.randint(1, 4))] for _ in range(R.randint(1, 4))]', ex: ['diagonal_order_ii([[1, 5, 0, 5], [2, 7, 8]]) == [1, 2, 5, 7, 0, 8, 5]', 'diagonal_order_ii([[9, 2, 0, 6]]) == [9, 2, 0, 6]'] }),
  fn({ en: 'Sort every top-left-to-bottom-right diagonal of the matrix in ascending order and return the result.', hi: 'Matrix ke har top-left se bottom-right diagonal ko badhte kram mein sort karke result return karo.', sig: 'diagonal_sort(mat)', one: true,
    sol: c`from collections import defaultdict

def diagonal_sort(mat):
    groups = defaultdict(list)
    for r, row in enumerate(mat):
        for c, x in enumerate(row):
            groups[r - c].append(x)
    for k in groups:
        groups[k].sort(reverse=True)     # pop() then gives the smallest first
    return [[groups[r - c].pop() for c in range(len(mat[0]))] for r in range(len(mat))]`, gen: GRID(0, 9), ex: ['diagonal_sort([[5, 1], [1, 5], [3, 0]]) == [[5, 1], [0, 5], [3, 1]]', 'diagonal_sort([[4, 5, 8, 8]]) == [[4, 5, 8, 8]]'] }),
  fn({ en: 'For a binary image, reverse each row and then invert it (0 ↔ 1). Return the new image.', hi: 'Binary image ki har row ulti karo phir invert (0 ↔ 1). Nayi image return karo.', sig: 'flip_and_invert(image)', one: true,
    sol: c`def flip_and_invert(image):
    return [[1 - x for x in reversed(row)] for row in image]`, gen: GRID(0, 1), ex: ['flip_and_invert([[0, 0], [0, 1], [1, 1]]) == [[1, 1], [0, 1], [0, 0]]', 'flip_and_invert([[1, 1, 0, 1]]) == [[0, 1, 0, 0]]'] }),
  fn({ en: 'A lucky number is the minimum of its row and the maximum of its column (all values distinct). Return them in row order.', hi: 'Lucky number apni row ka minimum aur apne column ka maximum hota hai (saari values alag). Unhe row ke kram mein return karo.', sig: 'lucky_numbers(matrix)', one: true,
    sol: c`def lucky_numbers(matrix):
    col_max = [max(col) for col in zip(*matrix)]
    out = []
    for row in matrix:
        x = min(row)
        if x == col_max[row.index(x)]:
            out.append(x)
    return out`, gen: '(lambda r, c: (lambda vals: [vals[i * c:(i + 1) * c] for i in range(r)])(R.sample(range(1, 60), r * c)))(R.randint(1, 4), R.randint(1, 4))', ex: ['lucky_numbers([[11, 51, 31], [55, 42, 35], [53, 57, 44]]) == [44]', 'lucky_numbers([[2], [4], [12], [28]]) == [28]'] }),
  fn({ en: 'Return `True` if `target` equals `mat` rotated by 0°, 90°, 180° or 270°.', hi: 'Agar `target`, `mat` ko 0°, 90°, 180° ya 270° rotate karne ke barabar ho to `True`.', sig: 'find_rotation(mat, target)',
    sol: c`def find_rotation(mat, target):
    for _ in range(4):
        if mat == target:
            return True
        mat = [list(row) for row in zip(*mat[::-1])]
    return False`, gen: '(lambda n: (lambda m: (m, R.choice([m, [list(r) for r in zip(*m[::-1])], [row[::-1] for row in m[::-1]], [[R.randint(0, 1) for _ in range(n)] for _ in range(n)]])))([[R.randint(0, 1) for _ in range(n)] for _ in range(n)]))(R.randint(1, 4))', ex: ['find_rotation([[1, 0], [1, 1]], [[0, 1], [1, 0]]) is False', 'find_rotation([[1]], [[1]]) is True'] }),
  fn({ en: 'For a binary grid, diff[r][c] = onesRow[r] + onesCol[c] − zerosRow[r] − zerosCol[c]. Return diff using precomputed row and column counts.', hi: 'Binary grid ke liye diff[r][c] = onesRow[r] + onesCol[c] − zerosRow[r] − zerosCol[c]. Pehle se nikaale row aur column counts se diff return karo.', sig: 'ones_minus_zeros(grid)', one: true,
    sol: c`def ones_minus_zeros(grid):
    R, C = len(grid), len(grid[0])
    row_ones = [sum(row) for row in grid]
    col_ones = [sum(col) for col in zip(*grid)]
    return [[2 * row_ones[r] + 2 * col_ones[c] - R - C for c in range(C)] for r in range(R)]`, ref: c`def ones_minus_zeros(grid):
    R, C = len(grid), len(grid[0])
    out = []
    for r in range(R):
        row = []
        for c in range(C):
            col = [grid[i][c] for i in range(R)]
            row.append(grid[r].count(1) + col.count(1) - grid[r].count(0) - col.count(0))
        out.append(row)
    return out`, gen: GRID(0, 1), ex: ['ones_minus_zeros([[0, 1, 0], [1, 1, 1]]) == [[-1, 1, -1], [3, 5, 3]]', 'ones_minus_zeros([[0, 1, 0]]) == [[-2, 0, -2]]'] }),
  fn({ en: 'A position is special if it holds 1 and every other cell in its row and column is 0. Count special positions.', hi: 'Position special hai agar usme 1 ho aur uski row aur column ka baaki har cell 0 ho. Special positions gino.', sig: 'num_special(mat)', one: true,
    sol: c`def num_special(mat):
    rows = [sum(r) for r in mat]
    cols = [sum(c) for c in zip(*mat)]
    return sum(1 for r, row in enumerate(mat) for c, x in enumerate(row) if x == 1 and rows[r] == 1 and cols[c] == 1)`, gen: GRID(0, 1), ex: ['num_special([[0, 0, 1], [0, 0, 1], [0, 1, 0], [1, 0, 0]]) == 2', 'num_special([[1], [0], [1], [1], [0]]) == 0'] }),
  fn({ en: 'An m × n zero matrix receives operations [r, c]: add 1 to all of row r and all of column c. Return how many cells end up odd. (Count row and column increments; a cell is odd when exactly one of its row/col counts is odd.)', hi: 'm × n zero matrix ko operations [r, c] milte hain: row r aur column c ke sab cells mein 1 jodo. Aakhir mein kitne cells odd hain. (Row aur column increments gino; cell tab odd jab uski row/col counts mein se bilkul ek odd ho.)', sig: 'odd_cells(m, n, indices)',
    sol: c`def odd_cells(m, n, indices):
    rows, cols = [0] * m, [0] * n
    for r, c in indices:
        rows[r] ^= 1
        cols[c] ^= 1
    odd_r, odd_c = sum(rows), sum(cols)
    return odd_r * (n - odd_c) + (m - odd_r) * odd_c`, ref: c`def odd_cells(m, n, indices):
    g = [[0] * n for _ in range(m)]
    for r, c in indices:
        for j in range(n):
            g[r][j] += 1
        for i in range(m):
            g[i][c] += 1
    return sum(x % 2 for row in g for x in row)`, gen: '(lambda m, n: (m, n, [[R.randrange(m), R.randrange(n)] for _ in range(R.randint(0, 6))]))(R.randint(1, 5), R.randint(1, 5))', ex: ['odd_cells(2, 2, [[0, 1], [1, 0], [0, 0], [1, 0], [1, 0]]) == 2', 'odd_cells(5, 5, [[3, 1], [4, 0]]) == 12'] }),
  fn({ en: 'Each output cell is the floor of the average of the cell and its (up to 8) neighbours that exist. Return the smoothed image.', hi: 'Har output cell, cell aur uske (8 tak) maujood padosiyon ke average ka floor hai. Smooth ki hui image return karo.', sig: 'image_smoother(img)', one: true,
    sol: c`def image_smoother(img):
    R, C = len(img), len(img[0])
    out = [[0] * C for _ in range(R)]
    for r in range(R):
        for c in range(C):
            total = count = 0
            for i in range(max(0, r - 1), min(R, r + 2)):
                for j in range(max(0, c - 1), min(C, c + 2)):
                    total += img[i][j]
                    count += 1
            out[r][c] = total // count
    return out`, gen: GRID(0, 255), ex: ['image_smoother([[26, 104], [218, 67]]) == [[103, 103], [103, 103]]', 'image_smoother([[39], [214]]) == [[126], [126]]'] }),
  fn({ en: 'For an n × n grid (n ≥ 3), return the (n − 2) × (n − 2) matrix where out[i][j] is the maximum of the 3 × 3 block with top-left (i, j).', hi: 'n × n grid (n ≥ 3) ke liye (n − 2) × (n − 2) matrix jahan out[i][j], top-left (i, j) wale 3 × 3 block ka maximum hai.', sig: 'largest_local(grid)', one: true,
    sol: c`def largest_local(grid):
    n = len(grid)
    return [[max(grid[r][c] for r in range(i, i + 3) for c in range(j, j + 3)) for j in range(n - 2)] for i in range(n - 2)]`, gen: '(lambda n: [[R.randint(1, 20) for _ in range(n)] for _ in range(n)])(R.randint(3, 6))', ex: ['largest_local([[15, 18, 20], [5, 11, 20], [18, 9, 15]]) == [[20]]', 'largest_local([[2, 11, 11], [9, 8, 7], [1, 2, 2]]) == [[11]]'] }),
  fn({ en: 'Return `True` if every row and every column of the n × n matrix contains all numbers 1..n.', hi: 'Agar n × n matrix ki har row aur har column mein saare numbers 1..n hon to `True`.', sig: 'check_valid_latin(matrix)', one: true,
    sol: c`def check_valid_latin(matrix):
    need = set(range(1, len(matrix) + 1))
    return all(set(row) == need for row in matrix) and all(set(col) == need for col in zip(*matrix))`, gen: '(lambda n: R.choice([[[(r + c) % n + 1 for c in range(n)] for r in range(n)], [[R.randint(1, n) for _ in range(n)] for _ in range(n)]]))(R.randint(1, 5))', ex: ['check_valid_latin([[3, 1, 2], [2, 3, 3], [3, 1, 3]]) is False', 'check_valid_latin([[1, 2], [2, 1]]) is True'] }),
  fn({ en: 'Return all cells [r, c] of an R × C grid sorted by Manhattan distance from (r0, c0); break ties by row, then column.', hi: 'R × C grid ke saare cells [r, c] (r0, c0) se Manhattan distance ke kram mein; barabari mein row, phir column se.', sig: 'all_cells_dist_order(rows, cols, r0, c0)',
    sol: c`def all_cells_dist_order(rows, cols, r0, c0):
    cells = [[r, c] for r in range(rows) for c in range(cols)]
    return sorted(cells, key=lambda p: (abs(p[0] - r0) + abs(p[1] - c0), p[0], p[1]))`, gen: '(lambda R_, C_: (R_, C_, R.randrange(R_), R.randrange(C_)))(R.randint(1, 4), R.randint(1, 4))', ex: ['all_cells_dist_order(2, 2, 1, 1) == [[1, 1], [0, 1], [1, 0], [0, 0]]', 'all_cells_dist_order(1, 2, 0, 1) == [[0, 1], [0, 0]]'] }),
  fn({ en: 'Count the square submatrices that contain only 1s. Let side[r][c] be the largest all-ones square with bottom-right corner (r, c): it is 1 + min(top, left, top-left); sum all sides.', hi: 'Sirf 1s wale square submatrices gino. side[r][c] ko bottom-right kone (r, c) wala sabse bada all-ones square maano: ye 1 + min(upar, left, upar-left) hai; saare sides jodo.', sig: 'count_squares(matrix)', one: true,
    sol: c`def count_squares(matrix):
    R, C = len(matrix), len(matrix[0])
    side = [[0] * C for _ in range(R)]
    total = 0
    for r in range(R):
        for c in range(C):
            if matrix[r][c]:
                if r and c:
                    side[r][c] = 1 + min(side[r - 1][c], side[r][c - 1], side[r - 1][c - 1])
                else:
                    side[r][c] = 1
                total += side[r][c]
    return total`, ref: c`def count_squares(matrix):
    R, C = len(matrix), len(matrix[0])
    return sum(1 for r in range(R) for c in range(C) for k in range(1, min(R - r, C - c) + 1) if all(matrix[i][j] for i in range(r, r + k) for j in range(c, c + k)))`, gen: GRID(0, 1), ex: ['count_squares([[1, 1, 1], [1, 1, 1], [1, 1, 1], [0, 1, 1]]) == 17', 'count_squares([[1], [1], [1], [0], [0]]) == 3'] }),
  fn({ en: 'Two n × n binary images. Slide one over the other by any (dx, dy) and count positions where both have 1. Return the maximum overlap. (Count shift vectors between every pair of 1-cells.)', hi: 'Do n × n binary images. Ek ko doosre par kisi bhi (dx, dy) se khiskaao aur gino kitni jagah dono mein 1 hai. Maximum overlap return karo. (1-cells ki har jodi ke beech shift vectors gino.)', sig: 'largest_overlap(img1, img2)',
    sol: c`from collections import Counter

def largest_overlap(img1, img2):
    n = len(img1)
    a = [(r, c) for r in range(n) for c in range(n) if img1[r][c]]
    b = [(r, c) for r in range(n) for c in range(n) if img2[r][c]]
    shifts = Counter((r2 - r1, c2 - c1) for r1, c1 in a for r2, c2 in b)
    return max(shifts.values(), default=0)`, ref: c`def largest_overlap(img1, img2):
    n = len(img1)
    best = 0
    for dr in range(-n + 1, n):
        for dc in range(-n + 1, n):
            cnt = 0
            for r in range(n):
                for c in range(n):
                    if 0 <= r + dr < n and 0 <= c + dc < n and img1[r][c] and img2[r + dr][c + dc]:
                        cnt += 1
            best = max(best, cnt)
    return best`, gen: '(lambda n: ([[R.randint(0, 1) for _ in range(n)] for _ in range(n)], [[R.randint(0, 1) for _ in range(n)] for _ in range(n)]))(R.randint(1, 4))', ex: ['largest_overlap([[1, 1], [0, 0]], [[1, 0], [0, 0]]) == 1', 'largest_overlap([[1, 1], [1, 0]], [[0, 1], [1, 0]]) == 2'] }),
  fn({ en: 'Rotate every layer (ring) of the R × C grid (R, C even) counter-clockwise k times. Read each layer into a list, rotate the list, write it back.', hi: 'R × C grid (R, C even) ki har layer (ring) ko k baar counter-clockwise rotate karo. Har layer list mein padho, list rotate karo, wapas likho.', sig: 'rotate_grid(grid, k)',
    sol: c`def rotate_grid(grid, k):
    g = [row[:] for row in grid]
    R, C = len(g), len(g[0])
    for layer in range(min(R, C) // 2):
        top, left, bottom, right = layer, layer, R - 1 - layer, C - 1 - layer
        cells = [(top, c) for c in range(left, right)]
        cells += [(r, right) for r in range(top, bottom)]
        cells += [(bottom, c) for c in range(right, left, -1)]
        cells += [(r, left) for r in range(bottom, top, -1)]
        values = [g[r][c] for r, c in cells]
        shift = k % len(values)
        values = values[shift:] + values[:shift]       # counter-clockwise
        for (r, c), v in zip(cells, values):
            g[r][c] = v
    return g`, ref: c`def rotate_grid(grid, k):
    g = [row[:] for row in grid]
    R, C = len(g), len(g[0])
    for _ in range(k):
        new = [row[:] for row in g]
        for layer in range(min(R, C) // 2):
            t, l, b, r = layer, layer, R - 1 - layer, C - 1 - layer
            for c in range(l, r):
                new[t][c] = g[t][c + 1]
            for i in range(t, b):
                new[i][r] = g[i + 1][r]
            for c in range(r, l, -1):
                new[b][c] = g[b][c - 1]
            for i in range(b, t, -1):
                new[i][l] = g[i - 1][l]
        g = new
    return g`, gen: '((lambda r, c: [[R.randint(0, 9) for _ in range(c)] for _ in range(r)])(2 * R.randint(1, 3), 2 * R.randint(1, 3)), R.randint(0, 12))', ex: ['rotate_grid([[0, 2], [4, 0]], 12) == [[0, 2], [4, 0]]', 'rotate_grid([[7, 6], [7, 9]], 1) == [[6, 9], [7, 7]]'] }),
);
