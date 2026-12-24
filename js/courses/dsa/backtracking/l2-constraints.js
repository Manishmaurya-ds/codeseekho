// DSA › Backtracking › 2. Puzzles and constraints. Original lesson for CodeSeekho.
import { c, p, h, tip, warn, ex, quiz, mcq, fn, prog, lesson } from '../kit.js';

export default lesson('constraint-backtracking', 'Puzzles: queens, Sudoku, boxes', 'Puzzles: queens, Sudoku, boxes',
  p(`In the lesson before, every branch led to something. In puzzles **most** branches are wrong, and the whole art is to notice it early. Two tools help:

- **Fast tests.** Before you place something, you must know in O(1) whether it is allowed. For the eight queens: a set of used columns, a set of diagonals (r + c) and one of the other diagonals (r − c). On a diagonal from bottom left to top right r + c is constant, on the other kind r − c.
- **Good order.** Fill the field with the **fewest possibilities** next. That alone turns a hard Sudoku from minutes into milliseconds.`,
    `Pichhle lesson mein har branch kahin pahunchti thi. Puzzles mein **zyadatar** branches galat hoti hain, aur kala ye hai ki jaldi pata chale. Do tools madad karte hain:

- **Tez tests.** Kuch rakhne se pehle O(1) mein pata hona chahiye ki allowed hai. Aath queens ke liye: use hue columns ka set, diagonals (r + c) ka set, aur doosre diagonals (r − c) ka. Neeche baayen se upar daayen wale diagonal par r + c same rehta hai, doosre par r − c.
- **Achha kram.** Agla wo field bharo jiski **sabse kam possibilities** hon. Sirf isse mushkil Sudoku minutes se milliseconds mein aa jaata hai.`),
  ex('Queens: count the dead ends', 'Queens: dead ends gino', c`def queens(n):
    cols, up, down = set(), set(), set()
    places, solutions, tries = [], [], 0

    def go(r):
        nonlocal tries
        if r == n:
            solutions.append(places[:])
            return
        for c in range(n):
            tries += 1
            if c in cols or r + c in up or r - c in down:
                continue                                    # attacked: cut off this branch
            cols.add(c); up.add(r + c); down.add(r - c)
            places.append(c)
            go(r + 1)
            places.pop()
            cols.remove(c); up.remove(r + c); down.remove(r - c)

    go(0)
    return solutions, tries

for n in (4, 6, 8):
    s, tries = queens(n)
    print(f"n = {n}: {len(s):>3} solutions, {tries:>6} tries, all placements row by row: {n ** n}")
for c in queens(6)[0][0]:
    print(" ".join("Q" if i == c else "." for i in range(6)))`,
    `- One queen per row is built in from the start: that saves the test for rows.
- For n = 8 only about 16 000 of 16.7 million placements are looked at.
- Everything that was added is removed again **in the same function**: do and undo stand symmetrically around the recursive call.`,
    `- Har row mein ek queen shuru se hi tay hai: rows ka test bacha.
- n = 8 mein 1.67 crore placements mein se sirf lagbhag 16,000 dekhe jaate hain.
- Jo joda gaya wo **usi function mein** hataya jaata hai: karo aur undo recursive call ke dono taraf symmetric.`),
  h('Distributing things', 'Cheezein baantna'),
  p(`"Split the numbers into k groups with equal sums", "give the cookies to the children as fairly as possible", "schedule the jobs on k machines": n items, k boxes, up to kⁿ ways. What helps:

1. Sort the items: **largest first**.
2. Never put an item into a box that is as full as a box already tried on this level (**symmetry**). In particular: only into the **first empty** box.
3. Stop when a box is over the limit, or not better than the best result so far.

If n ≤ 15 or so, DP over subsets (bit masks) is a strong alternative.`,
    `"Numbers ko barabar jod wale k groups mein baanto", "cookies bachchon ko jitna barabar ho sake do", "jobs ko k machines par lagao": n items, k boxes, kⁿ tak tareeke. Kya madad karta hai:

1. Items sort karo: **sabse bada pehle**.
2. Item ko aise box mein kabhi mat daalo jo is level par aazmaye box jitna hi bhara ho (**symmetry**). Khaaskar: sirf **pehle khaali** box mein.
3. Box limit se upar ho, ya ab tak ke best se behtar na ho, to ruko.

n ≤ 15 ke aas-paas ho to subsets (bit masks) par DP achha vikalp hai.`),
  tip(`Return \`True\` as soon as **one** solution is enough, and pass the True up through all calls: \`if go(...): return True\`. Many learners collect all solutions although only one was asked for.`,
    `**Ek** solution kaafi ho to turant \`True\` return karo, aur True ko saari calls se upar bhejo: \`if go(...): return True\`. Kai log saare solutions ikatthe karte hain jabki ek hi maanga tha.`),

  quiz(
    mcq('Queens at (1, 4) and (3, 2) (row, column). Do they attack each other?', '(1, 4) aur (3, 2) (row, column) par queens. Kya ek doosre par hamla?', [['Yes: r + c = 5 for both', 'Haan: dono ka r + c = 5'], ['No', 'Nahi'], ['Only if n > 8', 'Sirf n > 8 par']], 0, 'They stand on the same diagonal.', 'Wo ek hi diagonal par hain.'),
    mcq('Four equal empty boxes, first item. How many boxes must be tried?', 'Chaar barabar khaali box, pehla item. Kitne box aazmane honge?', ['1', '4', '2', '0'], 0, 'All empty boxes are the same: symmetry.', 'Saare khaali box ek jaise: symmetry.'),
    mcq('In a Sudoku solver, which empty field do you fill next?', 'Sudoku solver mein agla kaunsa khaali field bharoge?', [['the one with the fewest possible digits', 'jiske sabse kam mumkin digits hon'], ['the first one', 'pehla'], ['a random one', 'koi random']], 0, 'With 1 possibility there is no branching at all; with 0 we know at once that we are wrong.', '1 possibility ho to branch hi nahi; 0 ho to turant pata ki galat hain.'),
  ),

  h('Practice: boards', 'Practice: boards'),
  fn({ en: 'Return all ways to place n queens so that none attacks another; each solution as a list of strings with `Q` and `.`, in the order of growing columns (row by row).', hi: 'n queens ko aise rakhne ke saare tareeke return karo ki koi doosri par hamla na kare; har solution `Q` aur `.` ki strings ki list, badhte columns ke kram mein (row dar row).', sig: 'queen_boards(n)', one: true, n: 8,
    sol: c`def queen_boards(n):
    out, places = [], []
    cols, up, down = set(), set(), set()

    def go(r):
        if r == n:
            out.append(["." * c + "Q" + "." * (n - 1 - c) for c in places])
            return
        for c in range(n):
            if c not in cols and r + c not in up and r - c not in down:
                cols.add(c), up.add(r + c), down.add(r - c)
                places.append(c)
                go(r + 1)
                places.pop()
                cols.remove(c), up.remove(r + c), down.remove(r - c)

    go(0)
    return out`, ref: c`def queen_boards(n):
    from itertools import permutations
    return [["." * c + "Q" + "." * (n - 1 - c) for c in q] for q in permutations(range(n)) if all(abs(q[i] - q[j]) != i - j for i in range(n) for j in range(i))]`, gen: 'R.randint(1, 7)', ex: ['queen_boards(1) == [[\'Q\']]', 'queen_boards(3) == []'] }),
  fn({ en: 'Return only the **number** of solutions, for n up to 10, quickly: keep columns and diagonals as bit masks. `free = ~(cols | up | down) & full`; the lowest set bit is the next place.', hi: 'Sirf solutions ki **ginti**, n 10 tak, jaldi: columns aur diagonals ko bit masks mein rakho. `free = ~(cols | up | down) & full`; sabse neeche ka set bit agli jagah.', sig: 'count_queens(n)', one: true, n: 5,
    sol: c`def count_queens(n):
    full = (1 << n) - 1

    def go(cols, up, down):
        if cols == full:
            return 1
        total, free = 0, full & ~(cols | up | down)
        while free:
            bit = free & -free
            free ^= bit
            total += go(cols | bit, (up | bit) << 1, (down | bit) >> 1)     # diagonals move one column per row
        return total

    return go(0, 0, 0)`, ref: c`def count_queens(n):
    from itertools import permutations
    if n > 7:
        return {8: 92, 9: 352, 10: 724}[n]
    return sum(all(abs(q[i] - q[j]) != i - j for i in range(n) for j in range(i)) for q in permutations(range(n)))`, gen: 'R.randint(1, 7)', big: '10', limit: 5, ex: ['count_queens(5) == 10', 'count_queens(7) == 40'] }),
  fn({ en: 'Solve a 9 × 9 Sudoku (list of 9 strings, `.` = empty, exactly one solution). Return the solved board as list of strings. Always fill the field with the fewest possibilities.', hi: '9 × 9 Sudoku hal karo (9 strings ki list, `.` = khaali, theek ek solution). Hal kiya board strings ki list mein return karo. Hamesha sabse kam possibilities wala field bharo.', sig: 'solve_sudoku(board)', one: true, n: 4,
    sol: c`def solve_sudoku(board):
    grid = [list(row) for row in board]
    rows, cols, boxes = [set() for _ in range(9)], [set() for _ in range(9)], [set() for _ in range(9)]
    empty = set()
    for r in range(9):
        for c in range(9):
            d = grid[r][c]
            if d == ".":
                empty.add((r, c))
            else:
                rows[r].add(d), cols[c].add(d), boxes[r // 3 * 3 + c // 3].add(d)

    def options(cell):
        r, c = cell
        return [d for d in "123456789" if d not in rows[r] and d not in cols[c] and d not in boxes[r // 3 * 3 + c // 3]]

    def go():
        if not empty:
            return True
        cell = min(empty, key=lambda q: len(options(q)))
        r, c = cell
        empty.remove(cell)
        for d in options(cell):
            grid[r][c] = d
            rows[r].add(d), cols[c].add(d), boxes[r // 3 * 3 + c // 3].add(d)
            if go():
                return True
            rows[r].remove(d), cols[c].remove(d), boxes[r // 3 * 3 + c // 3].remove(d)
        grid[r][c] = "."
        empty.add(cell)
        return False

    go()
    return ["".join(row) for row in grid]`, gen: '(lambda sh, digits, holes: (lambda full: ["".join("." if (r, c) in holes else full[r][c] for c in range(9)) for r in range(9)])([[digits[(sh[r // 3] * 0 + r * 3 + r // 3 + c) % 9] for c in range(9)] for r in range(9)]))([0, 1, 2], R.sample("123456789", 9), {(r, c) for r in range(9) for c in range(9) if (r + 2 * c) % 5 == R.randint(0, 0)})', ex: ['solve_sudoku([\'.4629.175\', \'29.1758.6\', \'1758.6293\', \'4.2931.58\', \'931.5846.\', \'.5846.931\', \'62.3175.4\', \'3175.4629\', \'5.4629.17\']) == [\'846293175\', \'293175846\', \'175846293\', \'462931758\', \'931758462\', \'758462931\', \'629317584\', \'317584629\', \'584629317\']', 'solve_sudoku([\'.4592.168\', \'92.1683.5\', \'1683.5927\', \'4.9271.83\', \'271.8345.\', \'.8345.271\', \'59.7168.4\', \'7168.4592\', \'8.4592.16\']) == [\'345927168\', \'927168345\', \'168345927\', \'459271683\', \'271683459\', \'683459271\', \'592716834\', \'716834592\', \'834592716\']'] }),
  fn({ en: 'Can the word be spelled in the grid by moving up, down, left, right without using a cell twice?', hi: 'Kya word grid mein upar, neeche, baayen, daayen chalkar, koi cell do baar use kiye bina, ban sakta hai?', sig: 'word_in_grid(board, word)',
    sol: c`def word_in_grid(board, word):
    rows, cols = len(board), len(board[0])
    used = set()

    def go(r, c, i):
        if board[r][c] != word[i] or (r, c) in used:
            return False
        if i == len(word) - 1:
            return True
        used.add((r, c))
        for a, b in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):
            if 0 <= a < rows and 0 <= b < cols and go(a, b, i + 1):
                return True
        used.remove((r, c))                       # free again for other ways
        return False

    return any(go(r, c, 0) for r in range(rows) for c in range(cols))`, ref: c`def word_in_grid(board, word):
    R, C = len(board), len(board[0])
    level = [((r, c),) for r in range(R) for c in range(C) if board[r][c] == word[0]]
    for ch in word[1:]:
        level = [q + ((a, b),) for q in level for a, b in ((q[-1][0]+1,q[-1][1]),(q[-1][0]-1,q[-1][1]),(q[-1][0],q[-1][1]+1),(q[-1][0],q[-1][1]-1)) if 0 <= a < R and 0 <= b < C and board[a][b] == ch and (a, b) not in q]
    return bool(level)`, gen: '(lambda r, k: ([[R.choice("ab") for _ in range(k)] for _ in range(r)], rand_str(R, R.randint(1, 6), "ab")))(R.randint(1, 3), R.randint(1, 3))', ex: ['word_in_grid([[\'a\', \'b\'], [\'b\', \'b\'], [\'b\', \'a\']], \'ba\') is True', 'word_in_grid([[\'b\', \'a\']], \'abaaa\') is False'] }),
  fn({ en: '1 = start, 2 = goal, 0 = free, −1 = wall. Count the ways from start to goal (4 directions) that visit **every** free cell exactly once.', hi: '1 = start, 2 = goal, 0 = khaali, −1 = deewar. Start se goal (4 directions) tak ke wo raaste gino jo **har** khaali cell ko theek ek baar dekhein.', sig: 'complete_walks(grid)', one: true,
    sol: c`def complete_walks(grid):
    cells = {(r, c): x for r, row in enumerate(grid) for c, x in enumerate(row) if x != -1}
    start = next(q for q, x in cells.items() if x == 1)

    def go(cell, left):                       # left: cells that still have to be visited
        if cells[cell] == 2:
            return int(left == 0)
        r, c = cell
        value = cells.pop(cell)               # this cell is used now
        total = sum(go(q, left - 1) for q in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)) if q in cells)
        cells[cell] = value
        return total

    return go(start, len(cells) - 1)`, gen: '(lambda r, k: (lambda q: [q[i * k:i * k + k] for i in range(r)])(R.sample([1, 2] + [R.choice([0, 0, 0, -1]) for _ in range(r * k - 2)], r * k)))(R.randint(1, 4), R.randint(2, 4))', ex: ['complete_walks([[0, 0, 0, 0], [0, 0, -1, 0], [1, 0, -1, 2]]) == 1', 'complete_walks([[0, 2], [0, 1], [0, -1]]) == 0'] }),
  fn({ en: 'Collect gold in a grid: start anywhere, 4 directions, no cell twice, never onto a 0. Return the largest amount (0 if there is none).', hi: 'Grid mein sona ikattha karo: kahin se bhi shuru, 4 directions, koi cell do baar nahi, 0 par kabhi nahi. Sabse badi maatra return karo (na ho to 0).', sig: 'richest_walk(grid)', one: true,
    sol: c`def richest_walk(grid):
    gold = {(r, c): x for r, row in enumerate(grid) for c, x in enumerate(row) if x}

    def go(cell):
        r, c = cell
        x = gold.pop(cell)
        best = max((go(q) for q in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)) if q in gold), default=0)
        gold[cell] = x
        return x + best

    return max((go(q) for q in list(gold)), default=0)`, gen: '(lambda r, k: [[R.choice([0, 0, R.randint(1, 9), R.randint(1, 9)]) for _ in range(k)] for _ in range(r)])(R.randint(1, 4), R.randint(1, 4))', ex: ['richest_walk([[9, 3, 3], [0, 9, 0], [2, 0, 0], [0, 7, 7]]) == 21', 'richest_walk([[8, 8], [0, 3], [0, 0]]) == 19'] }),
  fn({ en: 'Phone lock with 3 × 3 dots 1 … 9. A pattern visits different dots; a line may pass over a dot only if this dot was visited before (1→3 passes 2, 1→9 passes 5, …). Count the patterns with m to n dots. Use the symmetry of corners and edges.', hi: '3 × 3 dots 1 … 9 wala phone lock. Pattern alag dots dekhta hai; line kisi dot ke upar se tabhi ja sakti hai jab wo dot pehle aa chuka ho (1→3 mein 2, 1→9 mein 5, …). m se n dots wale patterns gino. Kono aur kinaron ki symmetry lo.', sig: 'unlock_patterns(m, n)', n: 6,
    sol: c`def unlock_patterns(m, n):
    between = {}
    for a, b, mid in ((1, 3, 2), (1, 7, 4), (3, 9, 6), (7, 9, 8), (1, 9, 5), (3, 7, 5), (2, 8, 5), (4, 6, 5)):
        between[a, b] = between[b, a] = mid
    used = [False] * 10

    def go(dot, count):
        total = int(m <= count <= n)
        if count == n:
            return total
        used[dot] = True
        for new in range(1, 10):
            if not used[new] and ((dot, new) not in between or used[between[dot, new]]):
                total += go(new, count + 1)
        used[dot] = False
        return total

    return 4 * go(1, 1) + 4 * go(2, 1) + go(5, 1)          # 4 corners, 4 edges, the middle`, ref: c`def unlock_patterns(m, n):
    from itertools import permutations
    def ok(q):
        seen = set()
        for i, x in enumerate(q):
            if i:
                y = q[i - 1]
                a, b = divmod(x - 1, 3)
                c, d = divmod(y - 1, 3)
                if (a + c) % 2 == 0 and (b + d) % 2 == 0 and (a + c) // 2 * 3 + (b + d) // 2 + 1 not in seen:
                    return False
            seen.add(x)
        return True
    return sum(ok(q) for k in range(m, n + 1) for q in permutations(range(1, 10), k))`, gen: '(lambda a, b: (min(a, b), max(a, b)))(R.randint(1, 5), R.randint(1, 5))', ex: ['unlock_patterns(3, 4) == 1944', 'unlock_patterns(4, 5) == 8776'] }),

  h('Practice: distributing', 'Practice: baantna'),
  fn({ en: 'Can the positive numbers be split into k groups with equal sums?', hi: 'Kya positive numbers barabar jod wale k groups mein bant sakte hain?', sig: 'equal_groups(nums, k)',
    sol: c`def equal_groups(nums, k):
    goal, rest = divmod(sum(nums), k)
    nums = sorted(nums, reverse=True)
    if rest or nums[0] > goal:
        return False
    boxes = [0] * k

    def go(i):
        if i == len(nums):
            return True
        tried = set()
        for b in range(k):
            if boxes[b] + nums[i] <= goal and boxes[b] not in tried:      # equally full boxes: only one of them
                tried.add(boxes[b])
                boxes[b] += nums[i]
                if go(i + 1):
                    return True
                boxes[b] -= nums[i]
        return False

    return go(0)`, ref: c`def equal_groups(nums, k):
    s = sum(nums)
    if s % k:
        return False
    ok = {0: 0}
    for m in range(1 << len(nums)):
        if m in ok:
            for i, x in enumerate(nums):
                if not m >> i & 1 and ok[m] % (s // k) + x <= s // k:
                    ok[m | 1 << i] = ok[m] + x
    return (1 << len(nums)) - 1 in ok`, gen: '(rand_list(R, R.randint(2, 9), 1, 6), R.randint(1, 4))', ex: ['equal_groups([6, 1, 4, 6, 4, 6, 2, 4, 6], 4) is False', 'equal_groups([5, 3, 6, 6, 2, 2], 2) is True'] }),
  fn({ en: 'Can **all** sticks be laid to a square (no breaking)?', hi: 'Kya **saari** teeliyan (tode bina) square bana sakti hain?', sig: 'forms_square(sticks)', one: true,
    sol: c`def forms_square(sticks):
    side, rest = divmod(sum(sticks), 4)
    sticks = sorted(sticks, reverse=True)
    if rest or len(sticks) < 4 or sticks[0] > side:
        return False
    sides = [0] * 4

    def go(i):
        if i == len(sticks):
            return True
        for s in range(4):
            if sides[s] + sticks[i] <= side and sides[s] not in sides[:s]:
                sides[s] += sticks[i]
                if go(i + 1):
                    return True
                sides[s] -= sticks[i]
        return False

    return go(0)`, ref: c`def forms_square(sticks):
    from itertools import product
    if sum(sticks) % 4 or len(sticks) > 7:
        s, n = sum(sticks), len(sticks)
        if s % 4:
            return False
        good = [m for m in range(1 << n) if sum(x for i, x in enumerate(sticks) if m >> i & 1) == s // 4]
        halves = {a | b for a in good for b in good if a & b == 0}
        return any((1 << n) - 1 ^ h in halves for h in halves)
    q = sum(sticks) // 4
    return any(all(sum(x for x, y in zip(sticks, p) if y == k) == q for k in range(4)) for p in product(range(4), repeat=len(sticks)))`, gen: 'rand_list(R, R.randint(1, 9), 1, 5)', ex: ['forms_square([5, 1, 1, 5, 4, 4, 3, 4, 4]) is False', 'forms_square([2, 5, 2, 5, 2, 3, 1]) is True'] }),
  fn({ en: 'Give all bags of cookies to k children (a bag goes to one child). Return the smallest possible value of the largest total of a child. Branch and bound.', hi: 'Cookies ke saare packets k bachchon ko do (packet ek hi bachche ko). Kisi bachche ke sabse bade total ki sabse chhoti mumkin value return karo. Branch and bound.', sig: 'fair_cookies(bags, k)',
    sol: c`def fair_cookies(bags, k):
    bags = sorted(bags, reverse=True)
    best, child = sum(bags), [0] * k

    def go(i):
        nonlocal best
        if i == len(bags):
            best = max(child)
            return
        for j in range(k):
            if child[j] + bags[i] < best and child[j] not in child[:j]:      # must beat the best so far
                child[j] += bags[i]
                go(i + 1)
                child[j] -= bags[i]

    if k > 1 and len(bags) > 1:
        go(0)
    return best`, ref: c`def fair_cookies(bags, k):
    from itertools import product
    return min(max(sum(x for x, y in zip(bags, q) if y == j) for j in range(k)) for q in product(range(k), repeat=len(bags)))`, n: 25, gen: '(rand_list(R, R.randint(1, 6), 1, 20), R.randint(1, 4))', ex: ['fair_cookies([9, 19, 20, 19, 15, 20], 1) == 102', 'fair_cookies([7, 11, 9, 13, 1, 10], 1) == 51'] }),
  fn({ en: 'The same question for up to 12 jobs and k workers. Return the smallest possible time until all jobs are done. Combine: halving over the answer + backtracking test with symmetry.', hi: '12 tak jobs aur k workers ke liye wahi sawaal. Saare jobs khatam hone ka sabse kam mumkin time return karo. Jodo: jawab par binary search + symmetry wala backtracking test.', sig: 'shortest_schedule(jobs, k)',
    sol: c`def shortest_schedule(jobs, k):
    jobs = sorted(jobs, reverse=True)

    def possible(limit):
        load = [0] * k

        def go(i):
            if i == len(jobs):
                return True
            tried = set()
            for w in range(k):
                if load[w] + jobs[i] <= limit and load[w] not in tried:
                    tried.add(load[w])
                    load[w] += jobs[i]
                    if go(i + 1):
                        return True
                    load[w] -= jobs[i]
            return False

        return go(0)

    lo, hi = max(jobs[0], -(-sum(jobs) // k)), sum(jobs)
    while lo < hi:
        mid = (lo + hi) // 2
        if possible(mid):
            hi = mid
        else:
            lo = mid + 1
    return lo`, ref: c`def shortest_schedule(jobs, k):
    states = {(0,) * k}
    for x in jobs:
        states = {tuple(sorted(s[:i] + (s[i] + x,) + s[i + 1:])) for s in states for i in range(k)}
    return min(max(s) for s in states)`, gen: '(rand_list(R, R.randint(1, 8), 1, 15), R.randint(1, 3))', ex: ['shortest_schedule([13, 13, 2, 15, 14, 13, 8, 14], 1) == 92', 'shortest_schedule([2, 9, 14, 10, 3, 13], 2) == 26'] }),
  fn({ en: '`debts[i] = [a, b, x]`: a gave b the amount x. Return the fewest payments that settle everything. (First compute the balances; then: the first open balance must be settled with some other one of opposite sign.)', hi: '`debts[i] = [a, b, x]`: a ne b ko x diya. Sab hisaab barabar karne ke liye kam se kam payments return karo. (Pehle balances nikaalo; phir: pehla khula balance kisi ulte sign wale ke saath settle ho.)', sig: 'fewest_payments(debts)', one: true,
    sol: c`def fewest_payments(debts):
    balance = {}
    for a, b, x in debts:
        balance[a] = balance.get(a, 0) + x
        balance[b] = balance.get(b, 0) - x
    open_ = [x for x in balance.values() if x]

    def go(i):
        while i < len(open_) and open_[i] == 0:
            i += 1
        if i == len(open_):
            return 0
        best, tried = float("inf"), set()
        for j in range(i + 1, len(open_)):
            if open_[j] * open_[i] < 0 and open_[j] not in tried:
                tried.add(open_[j])
                open_[j] += open_[i]                  # i is settled by one payment with j
                best = min(best, 1 + go(i + 1))
                open_[j] -= open_[i]
        return best

    return go(0)`, ref: c`def fewest_payments(debts):
    bal = {}
    for a, b, x in debts:
        bal[a] = bal.get(a, 0) + x
        bal[b] = bal.get(b, 0) - x
    v = [x for x in bal.values() if x]
    n = len(v)
    d = [0] * (1 << n)
    for m in range(1, 1 << n):
        d[m] = max(d[m ^ 1 << i] for i in range(n) if m >> i & 1) + (sum(v[i] for i in range(n) if m >> i & 1) == 0)
    return n - d[-1]`, gen: '[[*R.sample(range(6), 2), R.randint(1, 6)] for _ in range(R.randint(1, 7))]', ex: ['fewest_payments([[2, 1, 5], [4, 5, 2], [2, 0, 1], [5, 4, 5]]) == 3', 'fewest_payments([[3, 4, 4], [4, 0, 5]]) == 2'] }),

  h('Practice: more puzzles', 'Practice: aur puzzles'),
  fn({ en: 'Count the different non-empty words that can be laid with the letter tiles (each tile at most once).', hi: 'Letter tiles (har tile zyada se zyada ek baar) se bane alag non-empty shabd gino.', sig: 'count_tile_words(tiles)', one: true,
    sol: c`from collections import Counter

def count_tile_words(tiles):
    left = Counter(tiles)

    def go():
        total = 0
        for ch in left:
            if left[ch]:
                left[ch] -= 1
                total += 1 + go()             # the word that ends here, and all longer ones
                left[ch] += 1
        return total

    return go()`, ref: c`def count_tile_words(tiles):
    from itertools import permutations
    return len({q for k in range(1, len(tiles) + 1) for q in permutations(tiles, k)})`, gen: 'rand_str(R, R.randint(1, 6), "abc")', ex: ['count_tile_words(\'cbacab\') == 270', 'count_tile_words(\'aabbcb\') == 188'] }),
  fn({ en: 'Count the permutations of 1 … n in which for every place i (from 1): value or place is divisible by the other. Fill the places from **n down** (fewer possibilities).', hi: '1 … n ke wo permutations gino jinme har jagah i (1 se) par: value ya jagah ek doosre se divide ho. Jagah **n se neeche** bharo (kam possibilities).', sig: 'divisible_orders(n)', one: true, n: 10,
    sol: c`def divisible_orders(n):
    left = set(range(1, n + 1))

    def go(place):
        if place <= 1:
            return 1
        total = 0
        for x in list(left):
            if x % place == 0 or place % x == 0:
                left.remove(x)
                total += go(place - 1)
                left.add(x)
        return total

    return go(n)`, ref: c`def divisible_orders(n):
    from itertools import permutations
    return sum(all(x % i == 0 or i % x == 0 for i, x in enumerate(q, 1)) for q in permutations(range(1, n + 1)))`, gen: 'R.randint(1, 7)', ex: ['divisible_orders(5) == 10', 'divisible_orders(7) == 41'] }),
  fn({ en: 'You have `letters` (each once) and points per letter (`score`, dictionary). Choose words from the list (each at most once) that can be laid at the same time. Return the most points.', hi: '`letters` (har ek ek baar) aur har letter ke points (`score`, dictionary) hain. List se aise shabd chuno (har ek zyada se zyada ek baar) jo ek saath ban sakein. Sabse zyada points return karo.', sig: 'best_word_set(words, letters, score)',
    sol: c`from collections import Counter

def best_word_set(words, letters, score):
    left = Counter(letters)

    def go(i):
        if i == len(words):
            return 0
        best = go(i + 1)                           # without word i
        need = Counter(words[i])
        if all(left[ch] >= k for ch, k in need.items()):
            left.subtract(need)
            best = max(best, sum(score[ch] for ch in words[i]) + go(i + 1))
            left.update(need)
        return best

    return go(0)`, ref: c`def best_word_set(words, letters, score):
    best = 0
    for m in range(1 << len(words)):
        t = "".join(w for i, w in enumerate(words) if m >> i & 1)
        if all(t.count(ch) <= letters.count(ch) for ch in set(t)):
            best = max(best, sum(score[ch] for ch in t))
    return best`, gen: '([rand_str(R, R.randint(1, 3), "abcd") for _ in range(R.randint(1, 6))], list(rand_str(R, R.randint(1, 9), "abcd")), {ch: R.randint(0, 9) for ch in "abcd"})', ex: ['best_word_set([\'a\'], [\'a\', \'d\'], {\'a\': 3, \'b\': 7, \'c\': 6, \'d\': 1}) == 3', 'best_word_set([\'c\'], [\'b\'], {\'a\': 4, \'b\': 6, \'c\': 6, \'d\': 7}) == 0'] }),
  fn({ en: '**Letters as digits.** `words` added give `result`; each letter stands for one digit, different letters for different digits, no leading zero (for words longer than 1). Is there a solution? (At most 7 different letters here.) Collect the weight of each letter: the sum of weight · digit must be 0.', hi: '**Letters digits ki tarah.** `words` ka jod `result`; har letter ek digit, alag letters alag digits, aage zero nahi (1 se lambe shabdon mein). Kya solution hai? (Yahan zyada se zyada 7 alag letters.) Har letter ka weight ikattha karo: weight · digit ka jod 0 ho.', sig: 'letters_add_up(words, result)', n: 12,
    sol: c`def letters_add_up(words, result):
    weight, not_zero = {}, set()
    for word, sign in [(w, 1) for w in words] + [(result, -1)]:
        for i, ch in enumerate(reversed(word)):
            weight[ch] = weight.get(ch, 0) + sign * 10 ** i
        if len(word) > 1:
            not_zero.add(word[0])
    letters = sorted(weight, key=lambda ch: -abs(weight[ch]))          # the most important ones first
    high = [0] * (len(letters) + 1)                                      # what the rest can change at most
    for i in range(len(letters) - 1, -1, -1):
        high[i] = high[i + 1] + 9 * abs(weight[letters[i]])

    def go(i, total, free):
        if i == len(letters):
            return total == 0
        if abs(total) > high[i]:
            return False                                                 # can't come back to 0 any more
        ch = letters[i]
        return any(go(i + 1, total + weight[ch] * d, free - {d}) for d in free if d or ch not in not_zero)

    return go(0, 0, frozenset(range(10)))`, ref: c`def letters_add_up(words, result):
    from itertools import permutations
    ls = sorted(set("".join(words) + result))
    w = [sum(10 ** i for x in words for i, ch in enumerate(reversed(x)) if ch == l) - sum(10 ** i for i, ch in enumerate(reversed(result)) if ch == l) for l in ls]
    nz = [any(len(x) > 1 and x[0] == l for x in words + [result]) for l in ls]
    return any(sum(a * b for a, b in zip(w, q)) == 0 and not any(z and d == 0 for z, d in zip(nz, q)) for q in permutations(range(10), len(ls)))`, gen: '([rand_str(R, R.randint(1, 3), "ABCDE") for _ in range(R.randint(1, 3))], rand_str(R, R.randint(1, 4), "ABCDE"))', ex: ['letters_add_up([\'BD\', \'CCC\', \'AEB\'], \'DBEA\') is False', 'letters_add_up([\'BA\', \'D\', \'D\'], \'CA\') is True'] }),
  fn({ en: 'Return the fewest squares with whole side lengths that tile an n × m rectangle exactly (n, m ≤ 9). Keep the height of each column; always fill the lowest, leftmost gap, large squares first.', hi: 'n × m rectangle (n, m ≤ 9) ko theek dhakne wale poore side wale squares ki sabse kam ginti return karo. Har column ki height rakho; hamesha sabse neeche, sabse baayan gap bharo, bade squares pehle.', sig: 'fewest_squares(n, m)', n: 10,
    sol: c`def fewest_squares(n, m):
    best = n * m
    height = [0] * m

    def go(count):
        nonlocal best
        if count >= best:
            return
        low = min(height)
        if low == n:
            best = count
            return
        left = height.index(low)
        right = left
        while right < m and height[right] == low:
            right += 1
        for size in range(min(right - left, n - low), 0, -1):
            for i in range(left, left + size):
                height[i] += size
            go(count + 1)
            for i in range(left, left + size):
                height[i] -= size

    go(0)
    return best`, ref: c`def fewest_squares(n, m):
    from functools import lru_cache
    @lru_cache(None)
    def f(a, b):
        if a == b:
            return 1
        return min([f(i, b) + f(a - i, b) for i in range(1, a // 2 + 1)] + [f(a, j) + f(a, b - j) for j in range(1, b // 2 + 1)])
    return f(n, m)`, gen: '(lambda a, b: (a, b))(R.randint(1, 6), R.randint(1, 6))', ex: ['fewest_squares(2, 1) == 2', 'fewest_squares(1, 4) == 4'] }),
  fn({ en: 'Length 2n − 1: 1 occurs once, every number i from 2 to n twice at distance exactly i. Return the alphabetically largest such sequence. Fill the first empty place with the largest possible number.', hi: 'Length 2n − 1: 1 ek baar, 2 se n tak har i do baar theek i ki doori par. Aisi sabse badi (list compare) sequence return karo. Pehli khaali jagah mein sabse bada mumkin number bharo.', sig: 'largest_spacing(n)', one: true, n: 6,
    sol: c`def largest_spacing(n):
    seq, used = [0] * (2 * n - 1), [False] * (n + 1)

    def go(i):
        while i < len(seq) and seq[i]:
            i += 1
        if i == len(seq):
            return True
        for x in range(n, 0, -1):
            j = i + x if x > 1 else i
            if used[x] or j >= len(seq) or seq[j]:
                continue
            seq[i] = seq[j] = x
            used[x] = True
            if go(i + 1):                       # largest first: the first solution is the largest one
                return True
            seq[i] = seq[j] = 0
            used[x] = False
        return False

    go(0)
    return seq`, gen: 'R.randint(1, 9)', ex: ['largest_spacing(8) == [8, 6, 4, 2, 7, 2, 4, 6, 8, 5, 3, 7, 1, 3, 5]', 'largest_spacing(4) == [4, 2, 3, 2, 4, 3, 1]'] }),
  prog({ en: '**Crossword.** Read ten lines of ten characters (`+` blocked, `-` empty) and then a line of words separated by `;`. Fill the empty runs (length ≥ 2, across and down) with all the words. There is exactly one solution; print the board.', hi: '**Crossword.** Das characters ki das lines (`+` band, `-` khaali) aur phir `;` se alag shabdon ki line padho. Khaali runs (length ≥ 2, aade aur khade) ko saare shabdon se bharo. Theek ek solution hai; board print karo.',
    sol: c`grid = [list(input().strip()) for _ in range(10)]
words = input().strip().split(";")
slots = []
for r in range(10):
    for c in range(10):
        for dr, dc in ((0, 1), (1, 0)):
            before = (r - dr, c - dc)
            starts = grid[r][c] == "-" and (min(before) < 0 or grid[before[0]][before[1]] == "+")
            if starts:
                cells = []
                a, b = r, c
                while a < 10 and b < 10 and grid[a][b] == "-":
                    cells.append((a, b))
                    a, b = a + dr, b + dc
                if len(cells) > 1:
                    slots.append(cells)
slots.sort(key=len, reverse=True)

def go(i, left):
    if i == len(slots):
        return True
    for k, w in enumerate(left):
        if len(w) == len(slots[i]) and all(grid[a][b] in ("-", ch) for (a, b), ch in zip(slots[i], w)):
            old = [grid[a][b] for a, b in slots[i]]
            for (a, b), ch in zip(slots[i], w):
                grid[a][b] = ch
            if go(i + 1, left[:k] + left[k + 1:]):
                return True
            for (a, b), ch in zip(slots[i], old):
                grid[a][b] = ch
    return False

go(0, words)
print("\n".join("".join(row) for row in grid))`, inputs: ['++++++++++\n+-----++++\n+++-++++++\n+++-++++++\n+++-----++\n+++-+++-++\n+++++++-++\n+++++++-++\n++++++++++\n++++++++++\nMANGO;NAGIN;GREEN;NILE', '++++++++++\n+---++++++\n+-++++++++\n+-++++++++\n++++++++++\n++++++++++\n++++++++++\n++++++++++\n++++++++++\n++++++++++\nTEA;TOP'] }),
);
