// DSA › Dynamic programming › 4. DP on grids. Original lesson for CodeSeekho.
import { c, p, h, tip, warn, ex, quiz, mcq, fn, prog, lesson } from '../kit.js';

const G = (lo, hi, r = 5, k = 5) => `(lambda r, k: [[R.randint(${lo}, ${hi}) for _ in range(k)] for _ in range(r)])(R.randint(1, ${r}), R.randint(1, ${k}))`;

export default lesson('dp-grid', 'DP on grids', 'Grid par DP',
  p(`A robot walks from the top left to the bottom right corner, only to the right or down, and pays in every cell. The cheapest way? There are astronomically many ways (for 20 × 20 about 35 billion), but only 400 **cells**. For each cell one question is enough: *what is the cheapest way that ends here?* The last step came from above or from the left:

\`cost[r][c] = grid[r][c] + min(cost[r − 1][c], cost[r][c − 1])\`

Why does DP work here? Because you can never come back: right and down only. As soon as all four directions are allowed, there is no order of the cells any more, and you need Dijkstra or BFS.`,
    `Robot upar baayen se neeche daayen kone tak chalta hai, sirf daayen ya neeche, aur har cell mein paisa deta hai. Sabse sasta raasta? Raaste bepanah hain (20 × 20 mein lagbhag 35 arab), par **cells** sirf 400. Har cell ke liye ek sawaal kaafi: *yahan khatam hone wala sabse sasta raasta kaunsa?* Aakhri kadam upar se ya baayen se aaya:

\`cost[r][c] = grid[r][c] + min(cost[r − 1][c], cost[r][c − 1])\`

DP yahan kyun chalta hai? Kyunki wapas aa hi nahi sakte: sirf daayen aur neeche. Chaaron directions allowed hote hi cells ka koi kram nahi bachta, tab Dijkstra ya BFS chahiye.`),
  ex('The cheapest way and the way itself', 'Sabse sasta raasta aur raasta khud', c`grid = [[1, 3, 1, 9],
        [1, 5, 1, 2],
        [4, 2, 8, 1]]
R, C = len(grid), len(grid[0])
cost = [[0] * C for _ in range(R)]
for r in range(R):
    for c in range(C):
        before = [cost[r - 1][c]] * (r > 0) + [cost[r][c - 1]] * (c > 0)
        cost[r][c] = grid[r][c] + min(before, default=0)
for row in cost:
    print(*[f"{x:>3}" for x in row])

r, c, way = R - 1, C - 1, [(R - 1, C - 1)]
while (r, c) != (0, 0):
    if c == 0 or r > 0 and cost[r - 1][c] <= cost[r][c - 1]:
        r -= 1                                   # we came from above
    else:
        c -= 1                                   # we came from the left
    way.append((r, c))
print(way[::-1])`,
    `- The first row and the first column have only one neighbour before them; \`min(..., default=0)\` handles the corner.
- One row is enough if you only need the number: \`row[c] = grid[r][c] + min(row[c], row[c − 1])\`. row[c] still contains the value from above, row[c − 1] is already the new one.`,
    `- Pehli row aur pehla column ke pehle ek hi padosi hai; \`min(..., default=0)\` kone ko sambhalta hai.
- Sirf number chahiye to ek row kaafi: \`row[c] = grid[r][c] + min(row[c], row[c − 1])\`. row[c] mein abhi upar wali value hai, row[c − 1] pehle se nayi hai.`),
  h('What can "ends here" mean?', '"Yahan khatam" ka kya matlab ho sakta hai?'),
  p(`- **Paths**: best / number of ways that end in this cell.
- **Shapes**: side of the largest square whose **bottom right corner** is this cell. It is 1 + the minimum of the three neighbours (above, left, diagonal): the square can only grow as far as all three allow.
- **Two walkers**: both start at the same time; the state is (row, column₁, column₂). Two people who walk one after the other become two who walk together: a very useful trick.
- **Steps with chance**: probability to be in this cell after k moves.`,
    `- **Paths**: is cell par khatam hone wala best / tareekon ki ginti.
- **Shapes**: us sabse bade square ki side jiska **neeche daayen kona** ye cell hai. Wo 1 + teen padosiyon (upar, baayen, diagonal) ka min: square utna hi badhta hai jitna teeno allow karein.
- **Do chalne wale**: dono ek saath shuru; state (row, column₁, column₂). Ek ke baad ek chalne wale do log saath chalne wale do ban jaate hain: bahut kaam ki trick.
- **Chance wale kadam**: k moves ke baad is cell mein hone ki probability.`),
  tip(`Put a border of zeros (or infinities) around the table: then the first row and column need no special treatment.`,
    `Table ke chaaron taraf zeros (ya infinities) ka border rakho: tab pehli row aur column ko alag se sambhalna nahi padta.`),
  quiz(
    mcq('Number of ways from the top left to the bottom right of a 3 × 3 grid (right / down)?', '3 × 3 grid mein upar baayen se neeche daayen tak (daayen / neeche) kitne raaste?', ['6', '9', '4', '8'], 0, 'C(4, 2) = 6.', 'C(4, 2) = 6.'),
    mcq('side = 1 + min(above 3, left 2, diagonal 2) for a cell with 1. What does the result 3 mean?', '1 wale cell ke liye side = 1 + min(upar 3, baayen 2, diagonal 2). Result 3 ka matlab?', [['The largest square of ones ending in this corner has side 3', 'Is kone par khatam hone wale ones ke sabse bade square ki side 3'], ['There are 3 ones', '3 ones hain'], ['The square is at the top left', 'Square upar baayen hai']], 0, 'And 3 squares (sides 1, 2, 3) end here.', 'Aur 3 squares (side 1, 2, 3) yahan khatam hote hain.'),
    mcq('Why can two walkers be described by (r, c₁, c₂) without r₂?', 'Do chalne walon ko r₂ ke bina (r, c₁, c₂) se kyun bata sakte hain?', [['After the same number of steps r₂ follows from the others', 'Barabar kadam ke baad r₂ baaki se nikal aata hai'], ['They are always in the same row', 'Wo hamesha ek row mein hain'], ['It is only an estimate', 'Bas andaza hai']], 0, 'r + c is the number of steps for both.', 'Dono ke liye r + c = kadam.'),
  ),

  h('Practice: cheapest and best paths', 'Practice: sabse saste aur best raaste'),
  fn({ en: 'Right / down from the top left to the bottom right. Return `(smallest sum, path)`, the path as string of `R` and `D`; any best path is accepted.', hi: 'Upar baayen se neeche daayen, daayen / neeche. `(sabse kam jod, path)` return karo, path `R` aur `D` ki string; koi bhi best path chalega.', sig: 'cheapest_way(grid)', one: true, mode: 'lambda g, w, a: g[0] == w[0] and len(g[1]) == len(a[0]) + len(a[0][0]) - 2 and g[1].count("D") == len(a[0]) - 1 and sum(a[0][g[1][:i].count("D")][g[1][:i].count("R")] for i in range(len(g[1]) + 1)) == g[0]',
    sol: c`def cheapest_way(grid):
    rows, cols = len(grid), len(grid[0])
    cost = [[0] * cols for _ in range(rows)]
    for r in range(rows):
        for c in range(cols):
            before = [cost[r - 1][c]] * (r > 0) + [cost[r][c - 1]] * (c > 0)
            cost[r][c] = grid[r][c] + min(before, default=0)
    r, c, way = rows - 1, cols - 1, []
    while r or c:
        if c == 0 or r and cost[r - 1][c] <= cost[r][c - 1]:
            r -= 1
            way.append("D")
        else:
            c -= 1
            way.append("R")
    return cost[-1][-1], "".join(reversed(way))`, ref: c`def cheapest_way(grid):
    R, C = len(grid), len(grid[0])
    def go(r, c):
        o = [(0, "")] if (r, c) == (R - 1, C - 1) else []
        if r + 1 < R:
            s, p = go(r + 1, c)
            o.append((s, "D" + p))
        if c + 1 < C:
            s, p = go(r, c + 1)
            o.append((s, "R" + p))
        s, p = min(o)
        return s + grid[r][c], p
    return go(0, 0)`, gen: G(0, 9), cases: '[[[4, 5, 2], [1, 4, 7], [0, 4, 2]], [[1, 9], [6, 4]]]' }),
  fn({ en: 'Triangle of numbers; from place i go to i or i + 1 in the next row. Return the smallest sum from top to bottom. Go from the bottom up: no special cases.', hi: 'Numbers ka triangle; jagah i se agli row mein i ya i + 1. Upar se neeche sabse kam jod return karo. Neeche se upar chalo: koi special case nahi.', sig: 'triangle_sum(t)', one: true,
    sol: c`def triangle_sum(t):
    best = t[-1][:]
    for row in reversed(t[:-1]):
        best = [x + min(a, b) for x, a, b in zip(row, best, best[1:])]
    return best[0]`, ref: c`def triangle_sum(t):
    def go(r, i):
        return t[r][i] + (min(go(r + 1, i), go(r + 1, i + 1)) if r + 1 < len(t) else 0)
    return go(0, 0)`, gen: '[[R.randint(-9, 9) for _ in range(i + 1)] for i in range(R.randint(1, 7))]', ex: ['triangle_sum([[8], [8, -9], [7, -2, -2], [-9, -5, -3, 0]]) == -8', 'triangle_sum([[9], [9, 3], [0, 4, 6]]) == 16'] }),
  fn({ en: 'Fall from any cell of the first row to the last one; each step goes down, straight or one column to the side. Return the smallest sum.', hi: 'Pehli row ke kisi cell se aakhri row tak giro; har kadam neeche, seedha ya ek column side mein. Sabse kam jod return karo.', sig: 'falling_sum(m)', one: true,
    sol: c`def falling_sum(m):
    best = m[0]
    for row in m[1:]:
        best = [x + min(best[max(0, i - 1):i + 2]) for i, x in enumerate(row)]
    return min(best)`, ref: c`def falling_sum(m):
    def go(r, c):
        return m[r][c] + (min(go(r + 1, k) for k in (c - 1, c, c + 1) if 0 <= k < len(m[0])) if r + 1 < len(m) else 0)
    return min(go(0, c) for c in range(len(m[0])))`, gen: G(-9, 9), ex: ['falling_sum([[2, -5], [-4, -1], [-6, 2], [3, 1], [8, 7]]) == -7', 'falling_sum([[9, -4, 9], [-5, 4, 1]]) == -9'] }),
  fn({ en: 'Choose one cell per row so that neighbouring rows never use the same column. Smallest sum in O(rows · cols).', hi: 'Har row se ek cell chuno ki padosi rows same column na lein. Sabse kam jod O(rows · cols) mein.', sig: 'zigzag_sum(m)', one: true,
    sol: c`def zigzag_sum(m):
    best, second, col = 0, 0, -1
    for row in m:
        now = [x + (second if c == col else best) for c, x in enumerate(row)]
        col = min(range(len(row)), key=now.__getitem__)
        best = now[col]
        second = min((x for c, x in enumerate(now) if c != col), default=float("inf"))
    return best`, ref: c`def zigzag_sum(m):
    last = m[0]
    for row in m[1:]:
        last = [x + min(y for j, y in enumerate(last) if j != k) for k, x in enumerate(row)]
    return min(last)`, gen: '(lambda n: [[R.randint(-9, 9) for _ in range(n)] for _ in range(n)])(R.choice([1, 2, 3, 4, 5]))', ex: ['zigzag_sum([[-8, -7, -5], [-4, -3, -6], [-5, 8, -6]]) == -19', 'zigzag_sum([[-3, -3], [9, -9]]) == -12'] }),
  fn({ en: 'Take one cell per row; moving from column a to column b between neighbouring rows costs |a − b|. Return the largest total. O(rows · cols) with running maxima from the left and from the right.', hi: 'Har row se ek cell lo; padosi rows ke beech column a se b jaane ka kharcha |a − b|. Sabse bada total return karo. Baayen aur daayen se running max ke saath O(rows · cols).', sig: 'points_with_moves(m)', one: true,
    sol: c`def points_with_moves(m):
    best = m[0][:]
    for row in m[1:]:
        n = len(row)
        left, right = best[:], best[:]
        for i in range(1, n):
            left[i] = max(left[i], left[i - 1] - 1)              # best way to come from the left side
        for i in range(n - 2, -1, -1):
            right[i] = max(right[i], right[i + 1] - 1)
        best = [x + max(a, b) for x, a, b in zip(row, left, right)]
    return max(best)`, ref: c`def points_with_moves(m):
    last = m[0]
    for row in m[1:]:
        last = [x + max(y - abs(i - j) for j, y in enumerate(last)) for i, x in enumerate(row)]
    return max(last)`, gen: G(0, 12), ex: ['points_with_moves([[2, 0, 1], [3, 8, 4], [5, 2, 5], [4, 3, 2]]) == 17', 'points_with_moves([[11, 11, 3], [8, 5, 5]]) == 19'] }),
  fn({ en: 'Each cell changes your health by its value; it must stay ≥ 1 all the time. Return the smallest starting health to get from the top left to the bottom right (right / down). Backwards: how much do I need when entering this cell?', hi: 'Har cell apni value se health badalta hai; wo hamesha ≥ 1 rehni chahiye. Upar baayen se neeche daayen (daayen / neeche) jaane ki sabse kam shuruaati health return karo. Ulta: is cell mein ghuste waqt kitni chahiye?', sig: 'start_health(d)', one: true,
    sol: c`def start_health(d):
    rows, cols = len(d), len(d[0])
    need = [float("inf")] * (cols + 1)
    need[cols - 1] = 1                              # behind the last cell 1 is enough
    for r in range(rows - 1, -1, -1):
        for c in range(cols - 1, -1, -1):
            after = min(need[c], need[c + 1])
            need[c] = max(1, after - d[r][c])
        need[cols] = float("inf")
    return need[0]`, ref: c`def start_health(d):
    R, C = len(d), len(d[0])
    best = [10 ** 9]
    def go(r, c, s, low):
        s += d[r][c]
        low = min(low, s)
        if (r, c) == (R - 1, C - 1):
            best[0] = min(best[0], 1 - low)
        if r + 1 < R:
            go(r + 1, c, s, low)
        if c + 1 < C:
            go(r, c + 1, s, low)
    go(0, 0, 0, 0)
    return best[0]`, gen: G(-9, 9), ex: ['start_health([[-3, 3], [-8, 1], [5, -1], [6, 2], [-6, -5]]) == 4', 'start_health([[-9, 0, -1], [1, 3, 0]]) == 10'] }),
  fn({ en: 'Right / down; return the largest non-negative **product** of a path mod 10⁹ + 7, or -1 if all are negative. Keep the smallest and the largest product of each cell.', hi: 'Daayen / neeche; path ka sabse bada non-negative **product** mod 10⁹ + 7, ya sab negative hon to -1 return karo. Har cell ka sabse chhota aur sabse bada product rakho.', sig: 'path_product(grid)', one: true,
    sol: c`def path_product(grid):
    rows, cols = len(grid), len(grid[0])
    low, high = [[0] * cols for _ in range(rows)], [[0] * cols for _ in range(rows)]
    for r in range(rows):
        for c in range(cols):
            x, before = grid[r][c], []
            if r:
                before += [low[r - 1][c], high[r - 1][c]]
            if c:
                before += [low[r][c - 1], high[r][c - 1]]
            values = [x * y for y in before or [1]]            # a negative x turns the smallest into the largest
            low[r][c], high[r][c] = min(values), max(values)
    best = high[-1][-1]
    return best % (10 ** 9 + 7) if best >= 0 else -1`, ref: c`def path_product(grid):
    R, C = len(grid), len(grid[0])
    def go(r, c, x):
        x *= grid[r][c]
        o = [x] if (r, c) == (R - 1, C - 1) else []
        if r + 1 < R:
            o.append(go(r + 1, c, x))
        if c + 1 < C:
            o.append(go(r, c + 1, x))
        return max(o)
    b = go(0, 0, 1)
    return b % (10 ** 9 + 7) if b >= 0 else -1`, gen: G(-3, 3, 4, 4), ex: ['path_product([[-2, 2, 2, -1], [3, 0, 0, 1], [-1, 2, 1, 3]]) == 36', 'path_product([[0, -1, 2], [1, -2, -3]]) == 0'] }),
  fn({ en: 'From `S` (bottom right) to `E` (top left): up, left or diagonally up-left; digits count, `X` is blocked. Return `[largest sum, number of paths with it mod 10⁹ + 7]`, `[0, 0]` if there is no path.', hi: '`S` (neeche daayen) se `E` (upar baayen): upar, baayen ya diagonal; digits gine jaate hain, `X` band. `[sabse bada jod, us jod ke paths mod 10⁹ + 7]` return karo, path na ho to `[0, 0]`.', sig: 'best_score_paths(board)', one: true,
    sol: c`def best_score_paths(board):
    n = len(board)
    best = [[(-1, 0)] * (n + 1) for _ in range(n + 1)]         # (sum, ways); -1 = can't be reached
    best[n - 1][n - 1] = (0, 1)
    for r in range(n - 1, -1, -1):
        for c in range(n - 1, -1, -1):
            if board[r][c] == "X" or (r, c) == (n - 1, n - 1):
                continue
            near = (best[r + 1][c], best[r][c + 1], best[r + 1][c + 1])
            top = max(s for s, _ in near)
            if top >= 0:
                x = 0 if board[r][c] == "E" else int(board[r][c])
                best[r][c] = (top + x, sum(w for s, w in near if s == top) % (10 ** 9 + 7))
    s, w = best[0][0]
    return [s, w] if w else [0, 0]`, ref: c`def best_score_paths(board):
    n, found = len(board), {}
    def go(r, c, s):
        ch = board[r][c]
        if ch == "X":
            return
        if ch == "E":
            found[s] = found.get(s, 0) + 1
            return
        s += 0 if ch == "S" else int(ch)
        for a, b in ((r - 1, c), (r, c - 1), (r - 1, c - 1)):
            if a >= 0 and b >= 0:
                go(a, b, s)
    go(n - 1, n - 1, 0)
    return [max(found), found[max(found)]] if found else [0, 0]`, gen: '(lambda n: ["".join("E" if r == k == 0 else "S" if r == k == n - 1 else R.choice("123X") for k in range(n)) for r in range(n)])(R.randint(2, 5))', ex: ['best_score_paths([\'EX331\', \'X2X31\', \'2X211\', \'XXX21\', \'X231S\']) == [8, 2]', 'best_score_paths([\'E13\', \'23X\', \'13S\']) == [8, 1]'] }),

  h('Practice: two walkers', 'Practice: do chalne wale'),
  fn({ en: 'Two robots start in the top corners and go down row by row (straight or one column to the side). Each cell\'s cherries count once. Return the most cherries.', hi: 'Do robots upar ke kono se shuru, row dar row neeche (seedha ya ek column side). Har cell ki cherries ek baar gini jaati hain. Sabse zyada cherries return karo.', sig: 'two_robots(grid)', one: true,
    sol: c`def two_robots(grid):
    cols = len(grid[0])
    best = {(0, cols - 1): grid[0][0] + (grid[0][-1] if cols > 1 else 0)}
    for row in grid[1:]:
        new = {}
        for (a, b), s in best.items():
            for x in (a - 1, a, a + 1):
                for y in (b - 1, b, b + 1):
                    if 0 <= x < cols and 0 <= y < cols:
                        t = s + row[x] + (row[y] if x != y else 0)
                        if t > new.get((x, y), -1):
                            new[x, y] = t
        best = new
    return max(best.values())`, ref: c`def two_robots(grid):
    R, C = len(grid), len(grid[0])
    def go(r, a, b):
        s = grid[r][a] + (grid[r][b] if a != b else 0)
        if r + 1 == R:
            return s
        return s + max(go(r + 1, x, y) for x in (a - 1, a, a + 1) for y in (b - 1, b, b + 1) if 0 <= x < C and 0 <= y < C)
    return go(0, 0, C - 1)`, gen: '(lambda r, k: [[R.randint(0, 9) for _ in range(k)] for _ in range(r)])(R.randint(1, 4), R.randint(1, 5))', ex: ['two_robots([[5, 9, 7], [4, 7, 9], [4, 8, 6], [8, 8, 8]]) == 58', 'two_robots([[5, 0], [3, 3], [2, 2]]) == 15'] }),
  fn({ en: 'n × n grid: 1 cherry, 0 empty, −1 thorn. Go from the top left to the bottom right (right / down) and back (left / up); a cherry can be picked once. Return the most cherries, 0 if there is no way. (= two walkers at the same time.)', hi: 'n × n grid: 1 cherry, 0 khaali, −1 kaanta. Upar baayen se neeche daayen (daayen / neeche) aur wapas (baayen / upar); cherry ek baar. Sabse zyada cherries return karo, raasta na ho to 0. (= ek saath do chalne wale.)', sig: 'there_and_back(grid)', one: true,
    sol: c`def there_and_back(grid):
    n = len(grid)
    best = {(0, 0): grid[0][0]}                        # rows of both walkers after k steps
    for k in range(1, 2 * n - 1):
        new = {}
        for (a, b), s in best.items():
            for x in (a, a + 1):
                for y in (b, b + 1):
                    if x < n and y < n and 0 <= k - x < n and 0 <= k - y < n:
                        p, q = grid[x][k - x], grid[y][k - y]
                        if p >= 0 and q >= 0:
                            t = s + p + (q if x != y else 0)
                            if t > new.get((x, y), -1):
                                new[x, y] = t
        best = new
    return best.get((n - 1, n - 1), 0)`, ref: c`def there_and_back(grid):
    n = len(grid)
    paths = []
    def go(r, c, p):
        if grid[r][c] < 0:
            return
        p = p | {(r, c)}
        if r == c == n - 1:
            paths.append(p)
        if r + 1 < n:
            go(r + 1, c, p)
        if c + 1 < n:
            go(r, c + 1, p)
    go(0, 0, frozenset())
    return max((sum(grid[r][c] for r, c in a | b) for a in paths for b in paths), default=0)`, gen: '(lambda n: [[R.choice([0, 1, 1]) if (r, k) in ((0, 0), (n - 1, n - 1)) else R.choice([0, 1, 1, -1]) for k in range(n)] for r in range(n)])(R.randint(1, 4))', ex: ['there_and_back([[1, 1, 1], [-1, -1, 0], [-1, -1, 1]]) == 4', 'there_and_back([[1, -1], [-1, 0]]) == 0'] }),

  h('Practice: shapes', 'Practice: shapes'),
  fn({ en: 'Return the area of the largest square of `"1"`.', hi: '`"1"` ke sabse bade square ka area return karo.', sig: 'biggest_square(m)', one: true,
    sol: c`def biggest_square(m):
    side, best = [0] * (len(m[0]) + 1), 0
    for row in m:
        diagonal = 0
        for c, x in enumerate(row, 1):
            diagonal, side[c] = side[c], 1 + min(side[c], side[c - 1], diagonal) if x == "1" else 0
            best = max(best, side[c])
    return best * best`, ref: c`def biggest_square(m):
    R, C = len(m), len(m[0])
    return max([k * k for k in range(1, min(R, C) + 1) for r in range(R - k + 1) for c in range(C - k + 1) if all(m[i][j] == "1" for i in range(r, r + k) for j in range(c, c + k))], default=0)`, gen: '(lambda r, k: [[R.choice("0111") for _ in range(k)] for _ in range(r)])(R.randint(1, 5), R.randint(1, 5))', ex: ['biggest_square([[\'1\', \'1\', \'1\', \'1\'], [\'1\', \'0\', \'1\', \'1\']]) == 4', 'biggest_square([[\'1\', \'0\'], [\'1\', \'1\']]) == 1'] }),
  fn({ en: 'n × n grid of ones, zeros at `mines`. Return the order of the largest plus sign (arm length including the centre), 0 if none. (For each cell the runs of ones in the four directions.)', hi: 'Ones ka n × n grid, `mines` par zeros. Sabse bade plus sign ka order (bhuja ki length centre ke saath) return karo, na ho to 0. (Har cell ke liye chaaron directions mein ones ki run.)', sig: 'largest_plus(n, mines)',
    sol: c`def largest_plus(n, mines):
    zero = {tuple(q) for q in mines}
    arm = [[n] * n for _ in range(n)]
    for r in range(n):
        for cells in ([(r, c) for c in range(n)], [(c, r) for c in range(n)]):       # row r and column r
            for line in (cells, cells[::-1]):
                run = 0
                for a, b in line:
                    run = 0 if (a, b) in zero else run + 1
                    arm[a][b] = min(arm[a][b], run)
    return max(map(max, arm))`, ref: c`def largest_plus(n, mines):
    z = {tuple(q) for q in mines}
    def ok(r, c, k):
        return all(0 <= a < n and 0 <= b < n and (a, b) not in z for i in range(k) for a, b in ((r + i, c), (r - i, c), (r, c + i), (r, c - i)))
    return max([k for k in range(1, n + 1) for r in range(n) for c in range(n) if ok(r, c, k)], default=0)`, gen: '(lambda n: (n, [[R.randrange(n), R.randrange(n)] for _ in range(R.randint(0, n * 2))]))(R.randint(1, 6))', ex: ['largest_plus(6, [[0, 1], [3, 0], [5, 4], [4, 2], [4, 4]]) == 3', 'largest_plus(2, [[0, 0], [1, 1], [0, 1]]) == 1'] }),
  fn({ en: 'Return the area (number of cells) of the largest square whose **border** consists only of ones.', hi: 'Us sabse bade square ka area (cells ki ginti) return karo jiski **border** sirf ones ki ho.', sig: 'framed_square(grid)', one: true,
    sol: c`def framed_square(grid):
    rows, cols = len(grid), len(grid[0])
    left, up = [[0] * (cols + 1) for _ in range(rows + 1)], [[0] * (cols + 1) for _ in range(rows + 1)]
    best = 0
    for r in range(1, rows + 1):
        for c in range(1, cols + 1):
            if grid[r - 1][c - 1]:
                left[r][c], up[r][c] = left[r][c - 1] + 1, up[r - 1][c] + 1
                k = min(left[r][c], up[r][c])                 # right and bottom side are possible up to k
                while k > best and (up[r][c - k + 1] < k or left[r - k + 1][c] < k):
                    k -= 1
                best = max(best, k)
    return best * best`, ref: c`def framed_square(grid):
    R, C = len(grid), len(grid[0])
    best = 0
    for k in range(1, min(R, C) + 1):
        for r in range(R - k + 1):
            for c in range(C - k + 1):
                if all(grid[r + i][c] and grid[r + i][c + k - 1] and grid[r][c + i] and grid[r + k - 1][c + i] for i in range(k)):
                    best = k * k
    return best`, gen: '(lambda r, k: [[R.choice([0, 1, 1, 1]) for _ in range(k)] for _ in range(r)])(R.randint(1, 5), R.randint(1, 5))', ex: ['framed_square([[1, 0, 1], [0, 0, 1], [1, 0, 0], [1, 1, 1]]) == 1', 'framed_square([[1, 1], [1, 1], [1, 1]]) == 4'] }),
  fn({ en: 'Count the right / down paths whose sum is divisible by k, mod 10⁹ + 7.', hi: 'Un daayen / neeche paths ko gino jinka jod k se divide ho, mod 10⁹ + 7.', sig: 'paths_by_k(grid, k)',
    sol: c`def paths_by_k(grid, k):
    MOD, cols = 10 ** 9 + 7, len(grid[0])
    row = [[0] * k for _ in range(cols + 1)]            # row[c][rest]
    row[1][0] = 1
    for i, values in enumerate(grid):
        for c, x in enumerate(values, 1):
            a, b = row[c], row[c - 1] if c > 1 else [0] * k
            row[c] = [(a[(rest - x) % k] + b[(rest - x) % k]) % MOD for rest in range(k)]
    return row[cols][0]`, ref: c`def paths_by_k(grid, k):
    R, C = len(grid), len(grid[0])
    def go(r, c, s):
        s += grid[r][c]
        t = int((r, c) == (R - 1, C - 1) and s % k == 0)
        if r + 1 < R:
            t += go(r + 1, c, s)
        if c + 1 < C:
            t += go(r, c + 1, s)
        return t
    return go(0, 0, 0) % (10 ** 9 + 7)`, gen: `(${G(0, 9)}, R.randint(1, 5))`, ex: ['paths_by_k([[7, 7, 9, 7], [7, 9, 9, 4], [1, 5, 5, 3]], 2) == 6', 'paths_by_k([[0, 2, 9], [8, 2, 5]], 3) == 2'] }),
  fn({ en: 'Pizza as strings, `A` = apple. Cut k − 1 times straight through the whole rest and give away the upper or the left part; every one of the k pieces must contain an apple. Count the ways mod 10⁹ + 7.', hi: 'Pizza strings mein, `A` = apple. k − 1 baar bache hisse ko seedha poora kaato aur upar ya baayan hissa de do; k mein se har tukde mein apple ho. Tareeke mod 10⁹ + 7 gino.', sig: 'cut_pizza(pizza, k)',
    sol: c`from functools import lru_cache

def cut_pizza(pizza, k):
    rows, cols = len(pizza), len(pizza[0])
    apples = [[0] * (cols + 1) for _ in range(rows + 1)]        # apples to the right of and below each corner
    for r in range(rows - 1, -1, -1):
        for c in range(cols - 1, -1, -1):
            apples[r][c] = (pizza[r][c] == "A") + apples[r + 1][c] + apples[r][c + 1] - apples[r + 1][c + 1]

    @lru_cache(None)
    def go(r, c, left):
        if apples[r][c] == 0:
            return 0
        if left == 1:
            return 1
        ways = sum(go(i, c, left - 1) for i in range(r + 1, rows) if apples[r][c] > apples[i][c])
        ways += sum(go(r, j, left - 1) for j in range(c + 1, cols) if apples[r][c] > apples[r][j])
        return ways % (10 ** 9 + 7)

    return go(0, 0, k)`, ref: c`def cut_pizza(pizza, k):
    has = lambda p: any("A" in r for r in p)
    if k == 1:
        return int(has(pizza))
    t = 0
    for i in range(1, len(pizza)):
        if has(pizza[:i]):
            t += cut_pizza(pizza[i:], k - 1)
    for j in range(1, len(pizza[0])):
        if has([r[:j] for r in pizza]):
            t += cut_pizza([r[j:] for r in pizza], k - 1)
    return t % (10 ** 9 + 7)`, gen: '(lambda r, k: (["".join(R.choice("A.") for _ in range(k)) for _ in range(r)], R.randint(1, 4)))(R.randint(1, 4), R.randint(1, 4))', ex: ['cut_pizza([\'AA.A\', \'AAAA\', \'.AA.\', \'AAAA\'], 3) == 24', 'cut_pizza([\'..A\', \'A.A\', \'AAA\'], 3) == 10'] }),
  fn({ en: 'The grid contains the numbers 0 … rows·cols − 1. From a cell with the value v you may go to **any** column j of the next row; that costs `move[v][j]`. All visited values are added, too. Return the smallest cost from the first to the last row.', hi: 'Grid mein numbers 0 … rows·cols − 1. Value v wale cell se agli row ke **kisi bhi** column j par `move[v][j]` mein ja sakte ho. Dekhi values bhi judti hain. Pehli se aakhri row tak sabse kam kharcha return karo.', sig: 'row_by_row_cost(grid, move)',
    sol: c`def row_by_row_cost(grid, move):
    best = grid[0][:]
    for last, row in zip(grid, grid[1:]):
        best = [x + min(b + move[v][j] for v, b in zip(last, best)) for j, x in enumerate(row)]
    return min(best)`, ref: c`def row_by_row_cost(grid, move):
    from itertools import product
    C = len(grid[0])
    return min(sum(grid[r][c] for r, c in enumerate(q)) + sum(move[grid[r][a]][b] for r, (a, b) in enumerate(zip(q, q[1:]))) for q in product(range(C), repeat=len(grid)))`, gen: '(lambda r, k: ((lambda q: [q[i * k:i * k + k] for i in range(r)])(R.sample(range(r * k), r * k)), [[R.randint(1, 20) for _ in range(k)] for _ in range(r * k)]))(R.randint(1, 4), R.randint(1, 4))', ex: ['row_by_row_cost([[2], [3], [0], [1]], [[16], [8], [7], [17]]) == 46', 'row_by_row_cost([[0], [1]], [[12], [10]]) == 13'] }),

  h('Practice: counting moves', 'Practice: moves ginna'),
  fn({ en: 'A ball lies at (r, c) in an m × n field. With at most `moves` moves (4 directions), in how many ways can it leave the field? (mod 10⁹ + 7)', hi: 'm × n field mein ball (r, c) par. Zyada se zyada `moves` moves (4 directions) mein field se bahar kitne tareekon se ja sakti hai? (mod 10⁹ + 7)', sig: 'ways_out(m, n, moves, r, c)',
    sol: c`def ways_out(m, n, moves, r, c):
    MOD, here, out = 10 ** 9 + 7, {(r, c): 1}, 0
    for _ in range(moves):
        new = {}
        for (a, b), w in here.items():
            for q in ((a + 1, b), (a - 1, b), (a, b + 1), (a, b - 1)):
                if 0 <= q[0] < m and 0 <= q[1] < n:
                    new[q] = (new.get(q, 0) + w) % MOD
                else:
                    out += w
        here = new
    return out % MOD`, ref: c`def ways_out(m, n, moves, r, c):
    if not (0 <= r < m and 0 <= c < n):
        return 1
    if moves == 0:
        return 0
    return sum(ways_out(m, n, moves - 1, a, b) for a, b in ((r+1,c),(r-1,c),(r,c+1),(r,c-1))) % (10 ** 9 + 7)`, gen: '(lambda m, n: (m, n, R.randint(0, 6), R.randrange(m), R.randrange(n)))(R.randint(1, 4), R.randint(1, 4))', ex: ['ways_out(2, 3, 6, 1, 2) == 189', 'ways_out(4, 4, 6, 1, 2) == 530'] }),
  fn({ en: 'A knight makes k random moves from (r, c) on an n × n board (all 8 moves equally likely, also off the board). Return the probability that it is still on the board.', hi: 'Ghoda n × n board par (r, c) se k random moves karta hai (saare 8 barabar mumkin, board ke bahar bhi). Board par bane rehne ki probability return karo.', sig: 'knight_stays(n, k, r, c)', mode: 'float',
    sol: c`def knight_stays(n, k, r, c):
    here = {(r, c): 1.0}
    for _ in range(k):
        new = {}
        for (a, b), q in here.items():
            for x, y in ((1, 2), (2, 1), (-1, 2), (2, -1), (1, -2), (-2, 1), (-1, -2), (-2, -1)):
                if 0 <= a + x < n and 0 <= b + y < n:
                    new[a + x, b + y] = new.get((a + x, b + y), 0) + q / 8
        here = new
    return sum(here.values())`, ref: c`def knight_stays(n, k, r, c):
    if not (0 <= r < n and 0 <= c < n):
        return 0.0
    if k == 0:
        return 1.0
    return sum(knight_stays(n, k - 1, r + x, c + y) for x in (-2, -1, 1, 2) for y in (-2, -1, 1, 2) if abs(x) != abs(y)) / 8`, gen: '(lambda n: (n, R.randint(0, 4), R.randrange(n), R.randrange(n)))(R.randint(1, 6))', cases: '[(6, 4, 1, 2), (6, 4, 0, 3)]' }),
  fn({ en: 'A knight jumps on the phone keys 123 / 456 / 789 / ∗0#. How many numbers of length n can it dial (start on any digit, only digits)? mod 10⁹ + 7', hi: 'Ghoda phone keys 123 / 456 / 789 / ∗0# par koodta hai. n length ke kitne numbers dial kar sakta hai (kisi bhi digit se shuru, sirf digits)? mod 10⁹ + 7', sig: 'dialled_numbers(n)', one: true,
    sol: c`def dialled_numbers(n):
    MOD = 10 ** 9 + 7
    corner, side, middle, zero = 4, 2, 2, 1       # 1 3 7 9 / 4 6 / 2 8 / 0  (5 only at the start)
    if n == 1:
        return 10
    for _ in range(n - 1):
        corner, side, middle, zero = 2 * (side + middle) % MOD, (corner + 2 * zero) % MOD, corner, side
    return (corner + side + middle + zero) % MOD`, ref: c`def dialled_numbers(n):
    j = {1: (6, 8), 2: (7, 9), 3: (4, 8), 4: (3, 9, 0), 5: (), 6: (1, 7, 0), 7: (2, 6), 8: (1, 3), 9: (2, 4), 0: (4, 6)}
    w = dict.fromkeys(j, 1)
    for _ in range(n - 1):
        w = {d: sum(w[x] for x in j[d]) for d in j}
    return sum(w.values()) % (10 ** 9 + 7)`, gen: 'R.randint(1, 60)', ex: ['dialled_numbers(39) == 290508779', 'dialled_numbers(27) == 453763451'] }),
  prog({ en: '**Grid with walls.** Read H and W, then H lines (`.` free, `#` wall; both corners free). Print the number of right / down paths from the top left to the bottom right, mod 10⁹ + 7.', hi: '**Deewaron wala grid.** H aur W, phir H lines padho (`.` khaali, `#` deewar; dono kone khaali). Upar baayen se neeche daayen ke daayen / neeche paths mod 10⁹ + 7 print karo.',
    sol: c`h, w = map(int, input().split())
ways = [1] + [0] * (w - 1)
for _ in range(h):
    line = input()
    for c in range(w):
        if line[c] == "#":
            ways[c] = 0
        elif c:
            ways[c] = (ways[c] + ways[c - 1]) % (10 ** 9 + 7)
print(ways[-1])`, inputs: ['3 3\n...\n.#.\n...'], gen: '(lambda h, w: f"{h} {w}\\n" + "\\n".join("".join("." if (r, k) in ((0, 0), (h - 1, w - 1)) else R.choice("...#") for k in range(w)) for r in range(h)))(R.randint(1, 5), R.randint(1, 5))' }),
);
