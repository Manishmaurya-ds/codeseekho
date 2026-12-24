// DSA › Practice sets › Set 4: grids, graphs, trees. Tasks in our own words.
import { c, p, h, tip, quiz, mcq, fn, lesson } from '../kit.js';

export default lesson('set-4', 'Practice set 4: grids, graphs, trees', 'Practice set 4: grids, graphs, trees',
  p(`Before you write code, answer three questions:

1. **What is a vertex?** A cell? A cell *plus* something (keys, remaining bombs, direction)? A whole board?
2. **What is an edge**, and does every edge cost the same?
3. **What is asked**: reachable, fewest steps, cheapest, largest group, an order?

| Answer | Algorithm |
|---|---|
| fewest steps, all equal | BFS |
| costs 0 and 1 | BFS with a deque: cost 0 to the front |
| costs ≥ 0 | Dijkstra |
| the worst edge on the way counts | Dijkstra with max, or union–find on sorted edges |
| several starts at once | put all of them into the queue at the beginning |`,
    `Code se pehle teen sawaalon ka jawab do:

1. **Vertex kya hai?** Cell? Cell *plus* kuch (keys, bache bombs, direction)? Poora board?
2. **Edge kya hai**, aur kya har edge ka kharcha same?
3. **Kya poocha hai**: pahunch, sabse kam steps, sabse sasta, sabse bada group, kram?

| Jawab | Algorithm |
|---|---|
| sabse kam steps, sab barabar | BFS |
| kharcha 0 aur 1 | deque wala BFS: kharcha 0 aage |
| kharcha ≥ 0 | Dijkstra |
| raaste ka sabse bura edge ginta hai | max wala Dijkstra, ya sorted edges par union–find |
| ek saath kai starts | sabko shuru mein queue mein daalo |`),
  quiz(
    mcq('A box is pushed by a player through a warehouse. What is the state?', 'Player godown mein box dhakelta hai. State kya hai?', [['Place of the box and place of the player', 'Box ki jagah aur player ki jagah'], ['Only the place of the box', 'Sirf box ki jagah'], ['The number of pushes', 'Dhakkon ki ginti']], 0, 'Which pushes are possible depends on where the player stands.', 'Kaunse dhakke mumkin hain ye player ki jagah par depend karta hai.'),
    mcq('You want the way on which the **smallest** cell value is as large as possible. Which idea fails?', 'Wo raasta chahiye jiski **sabse chhoti** cell value jitni ho sake badi ho. Kaunsa idea fail hota hai?', [['Always step to the largest neighbour', 'Hamesha sabse bade padosi par jao'], ['Dijkstra with a max-heap', 'Max-heap wala Dijkstra'], ['Binary search on the value + BFS', 'Value par binary search + BFS']], 0, 'Greedy steps can run into a dead end.', 'Greedy kadam band gali mein jaa sakte hain.'),
  ),

  h('Grids', 'Grids'),
  fn({ en: 'Ships are straight lines of `X` (1 × k or k × 1); two ships never touch. Count them in one pass without changing the board.', hi: 'Ships `X` ki seedhi lines (1 × k ya k × 1); do ships kabhi nahi chhoote. Ek pass mein, board badle bina gino.', sig: 'count_ships(board)', one: true,
    sol: c`def count_ships(board):
    # count only the upper left end of each ship
    return sum(x == "X" and (i == 0 or board[i - 1][j] != "X") and (j == 0 or board[i][j - 1] != "X") for i, row in enumerate(board) for j, x in enumerate(row))`, gen: 'R.choice([["X..X", "...X", "...X"], ["XX.X", "....", "X.XX", "X..."], ["."], ["X"], ["X.X.X", ".....", "XXX.X"]])', ex: ['count_ships([\'XX.X\', \'....\', \'X.XX\', \'X...\']) == 4', 'count_ships([\'X..X\', \'...X\', \'...X\']) == 2'] }),
  fn({ en: 'Grid: −1 wall, 0 gate, INF = 2147483647 empty room. Return a grid with the distance to the nearest gate in every room (INF if none).', hi: 'Grid: −1 deewar, 0 gate, INF = 2147483647 khaali kamra. Har kamre mein sabse paas ke gate ki doori wali grid return karo (na ho to INF).', sig: 'gate_distances(rooms)', one: true,
    sol: c`def gate_distances(rooms):
    grid = [row[:] for row in rooms]
    queue = [(i, j) for i, row in enumerate(grid) for j, x in enumerate(row) if x == 0]
    for i, j in queue:                                  # all gates start at the same time
        for x, y in ((i + 1, j), (i - 1, j), (i, j + 1), (i, j - 1)):
            if 0 <= x < len(grid) and 0 <= y < len(grid[0]) and grid[x][y] == 2147483647:
                grid[x][y] = grid[i][j] + 1
                queue.append((x, y))
    return grid`, gen: '(lambda n, m: [[R.choice([-1, 0, 2147483647, 2147483647, 2147483647]) for _ in range(m)] for _ in range(n)])(R.randint(1, 5), R.randint(1, 5))', ex: ['gate_distances([[0, 2147483647, 0, 2147483647]]) == [[0, 1, 0, 1]]', 'gate_distances([[0, -1, -1]]) == [[0, -1, -1]]'] }),
  fn({ en: 'Picture of `B` and `W`. Count the `B` that are alone in their row **and** in their column.', hi: '`B` aur `W` ki tasveer. Wo `B` gino jo apni row **aur** column mein akele hain.', sig: 'lonely_pixels(picture)', one: true,
    sol: c`def lonely_pixels(picture):
    rows, cols = [row.count("B") for row in picture], [q.count("B") for q in zip(*picture)]
    return sum(x == "B" and rows[i] == cols[j] == 1 for i, row in enumerate(picture) for j, x in enumerate(row))`, gen: '(lambda n, m: ["".join(R.choice("BWW") for _ in range(m)) for _ in range(n)])(R.randint(1, 5), R.randint(1, 5))', ex: ['lonely_pixels([\'BWWWB\', \'WWWBB\', \'WWWWW\', \'WBWWW\', \'WWWWB\']) == 1', 'lonely_pixels([\'W\', \'W\', \'W\', \'B\', \'B\']) == 0'] }),
  fn({ en: 'Return the length of the longest line of 1s: horizontal, vertical, diagonal or anti-diagonal.', hi: '1 ki sabse lambi line ki length return karo: horizontal, vertical, diagonal ya anti-diagonal.', sig: 'longest_line(grid)', one: true,
    sol: c`def longest_line(grid):
    m, best = len(grid[0]), 0
    above = [[0] * 4 for _ in range(m + 2)]             # four directions; border columns 0 and m + 1
    for row in grid:
        here = [[0] * 4 for _ in range(m + 2)]
        for j, x in enumerate(row, 1):
            if x:
                here[j] = [here[j - 1][0] + 1, above[j][1] + 1, above[j - 1][2] + 1, above[j + 1][3] + 1]
                best = max(best, *here[j])
        above = here
    return best`, ref: c`def longest_line(grid):
    n, m, b = len(grid), len(grid[0]), 0
    for i in range(n):
        for j in range(m):
            for a, d in ((0, 1), (1, 0), (1, 1), (1, -1)):
                k, x, y = 0, i, j
                while 0 <= x < n and 0 <= y < m and grid[x][y]:
                    k, x, y = k + 1, x + a, y + d
                b = max(b, k)
    return b`, gen: '(lambda n, m: [[int(R.random() < .6) for _ in range(m)] for _ in range(n)])(R.randint(1, 5), R.randint(1, 5))', ex: ['longest_line([[0, 0, 1], [1, 1, 1], [1, 1, 0], [0, 0, 1]]) == 3', 'longest_line([[0], [0], [0], [1], [1]]) == 2'] }),
  fn({ en: 'Grid of numbers > 0 (0 = empty). Repeat: mark all cells that lie in a row or column of at least three equal neighbours; empty them **at the same time**; let everything fall down. Return the stable grid.', hi: 'Numbers > 0 ki grid (0 = khaali). Dohrao: row ya column mein kam se kam teen barabar padosiyon wale saare cells mark karo; unhe **ek saath** khaali karo; sab neeche girne do. Stable grid return karo.', sig: 'crush(grid)', one: true,
    sol: c`def crush(grid):
    g = [row[:] for row in grid]
    n, m = len(g), len(g[0])
    while True:
        gone = set()
        for i in range(n):
            for j in range(m):
                for a, b in ((0, 1), (1, 0)):
                    line = [(i + k * a, j + k * b) for k in range(3)]
                    if g[i][j] and line[2][0] < n and line[2][1] < m and len({g[x][y] for x, y in line}) == 1:
                        gone.update(line)
        if not gone:
            return g
        for j in range(m):
            column = [g[i][j] for i in range(n) if (i, j) not in gone and g[i][j]]
            column = [0] * (n - len(column)) + column
            for i in range(n):
                g[i][j] = column[i]`, gen: '(lambda n, m: [rand_list(R, m, 1, 3) for _ in range(n)])(R.randint(1, 5), R.randint(1, 5))', ex: ['crush([[3, 3, 1], [1, 2, 2]]) == [[3, 3, 1], [1, 2, 2]]', 'crush([[2, 2, 1, 1]]) == [[2, 2, 1, 1]]'] }),
  fn({ en: 'From top left to bottom right (four directions). The score of a path is its smallest cell. Return the largest score.', hi: 'Upar-baayen se neeche-daayen (chaar directions). Path ka score uska sabse chhota cell. Sabse bada score return karo.', sig: 'best_worst_cell(grid)', one: true,
    sol: c`from heapq import heappop, heappush

def best_worst_cell(grid):
    n, m = len(grid), len(grid[0])
    heap, seen = [(-grid[0][0], 0, 0)], {(0, 0)}
    while True:
        score, i, j = heappop(heap)                        # negative: the best score first
        if (i, j) == (n - 1, m - 1):
            return -score
        for x, y in ((i + 1, j), (i - 1, j), (i, j + 1), (i, j - 1)):
            if 0 <= x < n and 0 <= y < m and (x, y) not in seen:
                seen.add((x, y))
                heappush(heap, (max(score, -grid[x][y]), x, y))`, ref: c`def best_worst_cell(grid):
    n, m = len(grid), len(grid[0])
    for v in sorted({x for r in grid for x in r}, reverse=True):
        if grid[0][0] < v:
            continue
        s, q = {(0, 0)}, [(0, 0)]
        for i, j in q:
            for x, y in ((i + 1, j), (i - 1, j), (i, j + 1), (i, j - 1)):
                if 0 <= x < n and 0 <= y < m and (x, y) not in s and grid[x][y] >= v:
                    s.add((x, y))
                    q.append((x, y))
        if (n - 1, m - 1) in s:
            return v`, gen: '(lambda n, m: [rand_list(R, m, 0, 9) for _ in range(n)])(R.randint(1, 5), R.randint(1, 5))', ex: ['best_worst_cell([[9, 0, 8], [8, 3, 1], [6, 3, 2], [8, 8, 7]]) == 6', 'best_worst_cell([[9], [3], [8], [7], [0]]) == 0'] }),
  fn({ en: 'Servers (1) in a grid communicate if they are in the same row or column. How many can talk to at least one other?', hi: 'Grid mein servers (1) same row ya column mein hon to baat karte hain. Kitne kam se kam ek aur se baat kar sakte hain?', sig: 'talking_servers(grid)', one: true,
    sol: c`def talking_servers(grid):
    rows, cols = [sum(r) for r in grid], [sum(q) for q in zip(*grid)]
    return sum(x and (rows[i] > 1 or cols[j] > 1) for i, r in enumerate(grid) for j, x in enumerate(r))`, gen: '(lambda n, m: [[int(R.random() < .3) for _ in range(m)] for _ in range(n)])(R.randint(1, 5), R.randint(1, 5))', ex: ['talking_servers([[0, 0, 1], [0, 0, 0], [0, 0, 0], [0, 0, 1]]) == 2', 'talking_servers([[1], [1], [1], [0], [0]]) == 3'] }),
  fn({ en: 'Grid: `S` player, `B` box, `T` target, `#` wall, `.` floor. Return the fewest **pushes** to bring the box to T, or −1. Walking costs nothing: BFS with 0/1 costs on (box, player).', hi: 'Grid: `S` player, `B` box, `T` target, `#` deewar, `.` farsh. Box ko T tak laane ke kam se kam **dhakke** ya −1 return karo. Chalna muft: (box, player) par 0/1 kharche wala BFS.', sig: 'fewest_pushes(grid)', one: true,
    sol: c`from collections import deque

def fewest_pushes(grid):
    where = {ch: (i, j) for i, row in enumerate(grid) for j, ch in enumerate(row) if ch in "SBT"}
    free = {(i, j) for i, row in enumerate(grid) for j, ch in enumerate(row) if ch != "#"}
    start = (where["B"], where["S"])
    cost, queue = {start: 0}, deque([start])
    while queue:
        box, me = state = queue.popleft()
        if box == where["T"]:
            return cost[state]
        for a, b in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            to = (me[0] + a, me[1] + b)
            if to not in free:
                continue
            push = to == box
            new = ((box[0] + a, box[1] + b) if push else box, to)
            if new[0] in free and cost[state] + push < cost.get(new, float("inf")):
                cost[new] = cost[state] + push
                (queue.append if push else queue.appendleft)(new)
    return -1`, ref: c`def fewest_pushes(grid):
    p = {ch: (i, j) for i, row in enumerate(grid) for j, ch in enumerate(row) if ch in "SBT"}
    F = {(i, j) for i, row in enumerate(grid) for j, ch in enumerate(row) if ch != "#"}
    level, seen, k = {(p["B"], p["S"])}, set(), 0
    while level:
        st = list(level)
        full = set(level)
        nxt = set()
        while st:
            b, m = st.pop()
            if b == p["T"]:
                return k
            for x, y in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                t = (m[0] + x, m[1] + y)
                if t in F and t != b and (b, t) not in full and (b, t) not in seen:
                    full.add((b, t))
                    st.append((b, t))
                if t == b and (b[0] + x, b[1] + y) in F:
                    nxt.add(((b[0] + x, b[1] + y), b))
        seen |= full
        level = nxt - seen
        k += 1
    return -1`, gen: '(lambda n, m: (lambda q: ["".join("SBT"[q.index(i * m + j)] if i * m + j in q else R.choice("...#") for j in range(m)) for i in range(n)])(R.sample(range(n * m), 3)))(R.randint(2, 5), R.randint(2, 5))', ex: ['fewest_pushes([\'.##.#\', \'...##\', \'#.B..\', \'.T#.S\', \'.....\']) == 2', 'fewest_pushes([\'.T\', \'.#\', \'#S\', \'B#\']) == -1'] }),
  fn({ en: 'Small 0/1 grid (≤ 3 × 3). Pressing a cell flips it and its up to four neighbours. Fewest presses to all 0, or −1.', hi: 'Chhoti 0/1 grid (≤ 3 × 3). Cell dabane par wo aur uske chaar tak padosi palat-te hain. Sab 0 karne ke kam se kam presses ya −1.', sig: 'lights_out(grid)', one: true,
    sol: c`def lights_out(grid):
    n, m = len(grid), len(grid[0])
    masks = []
    for i in range(n):
        for j in range(m):
            masks.append(sum(1 << x * m + y for x, y in ((i, j), (i + 1, j), (i - 1, j), (i, j + 1), (i, j - 1)) if 0 <= x < n and 0 <= y < m))
    start = sum(x << i * m + j for i, row in enumerate(grid) for j, x in enumerate(row))
    dist, queue = {start: 0}, [start]
    for state in queue:
        for mask in masks:
            if state ^ mask not in dist:
                dist[state ^ mask] = dist[state] + 1
                queue.append(state ^ mask)
    return dist.get(0, -1)`, ref: c`def lights_out(grid):
    n, m = len(grid), len(grid[0])
    b = -1
    for p in range(1 << n * m):
        P = [[p >> i * m + j & 1 for j in range(m)] for i in range(n)]
        if all((grid[i][j] + sum(P[x][y] for x, y in ((i, j), (i + 1, j), (i - 1, j), (i, j + 1), (i, j - 1)) if 0 <= x < n and 0 <= y < m)) % 2 == 0 for i in range(n) for j in range(m)):
            k = p.bit_count()
            b = k if b < 0 else min(b, k)
    return b`, n: 30, gen: '(lambda n, m: [rand_list(R, m, 0, 1) for _ in range(n)])(R.randint(1, 3), R.randint(1, 3))', ex: ['lights_out([[0, 1, 0], [0, 1, 0], [1, 1, 1]]) == 3', 'lights_out([[0, 1], [1, 0], [0, 0]]) == -1'] }),
  fn({ en: 'Street pieces: 1 left–right, 2 up–down, 3 left–down, 4 right–down, 5 left–up, 6 right–up. Is there a way from top left to bottom right along fitting pieces?', hi: 'Sadak ke tukde: 1 baayan–daayan, 2 upar–neeche, 3 baayan–neeche, 4 daayan–neeche, 5 baayan–upar, 6 daayan–upar. Fit hote tukdon par upar-baayen se neeche-daayen raasta hai?', sig: 'street_path(grid)', one: true,
    sol: c`def street_path(grid):
    L, R, U, D = (0, -1), (0, 1), (-1, 0), (1, 0)
    ends = {1: (L, R), 2: (U, D), 3: (L, D), 4: (R, D), 5: (L, U), 6: (R, U)}
    n, m = len(grid), len(grid[0])
    seen, stack = {(0, 0)}, [(0, 0)]
    while stack:
        i, j = stack.pop()
        for a, b in ends[grid[i][j]]:
            x, y = i + a, j + b
            if 0 <= x < n and 0 <= y < m and (x, y) not in seen and (-a, -b) in ends[grid[x][y]]:
                seen.add((x, y))
                stack.append((x, y))
    return (n - 1, m - 1) in seen`, ref: c`def street_path(grid):
    e = {1: "LR", 2: "UD", 3: "LD", 4: "RD", 5: "LU", 6: "RU"}
    n, m = len(grid), len(grid[0])
    g = {(i, j): (i, j) for i in range(n) for j in range(m)}
    for i in range(n):
        for j in range(m):
            for x, y, a, b in ((i, j + 1, "R", "L"), (i + 1, j, "D", "U")):
                if (x, y) in g and a in e[grid[i][j]] and b in e[grid[x][y]]:
                    p, q = g[i, j], g[x, y]
                    g = {k: p if v == q else v for k, v in g.items()}
    return g[0, 0] == g[n - 1, m - 1]`, gen: 'R.choice([[[1] * R.randint(1, 4)], [[2], [2], [R.choice([2, 5, 6, 1])]], [[4, 1, 3], [R.randint(1, 6), 2 if R.random() < .5 else 1, 2]], (lambda n, m: [rand_list(R, m, 1, 6) for _ in range(n)])(R.randint(1, 4), R.randint(1, 4))])', ex: ['street_path([[6, 5, 4, 3], [2, 2, 6, 5], [1, 1, 6, 3]]) is False', 'street_path([[4, 1, 3], [6, 1, 2]]) is True'] }),
  fn({ en: '`water[i][j]` = 1: height 0. Give the other cells heights such that neighbours differ by at most 1 and the highest is as high as possible. Return the heights.', hi: '`water[i][j]` = 1: height 0. Baaki cells ko aisi heights do ki padosi zyada se zyada 1 alag hon aur sabse uncha jitna ho sake uncha. Heights return karo.', sig: 'highest_peak(water)', one: true,
    sol: c`def highest_peak(water):
    n, m = len(water), len(water[0])
    height = [[0 if x else None for x in row] for row in water]
    queue = [(i, j) for i in range(n) for j in range(m) if water[i][j]]
    for i, j in queue:                                     # distance to the nearest water
        for x, y in ((i + 1, j), (i - 1, j), (i, j + 1), (i, j - 1)):
            if 0 <= x < n and 0 <= y < m and height[x][y] is None:
                height[x][y] = height[i][j] + 1
                queue.append((x, y))
    return height`, ref: c`def highest_peak(water):
    W = [(i, j) for i, r in enumerate(water) for j, x in enumerate(r) if x]
    return [[min(abs(i - a) + abs(j - b) for a, b in W) for j in range(len(water[0]))] for i in range(len(water))]`, gen: '(lambda n, m: (lambda k: [[int(i * m + j in k) for j in range(m)] for i in range(n)])(R.sample(range(n * m), R.randint(1, min(3, n * m)))))(R.randint(1, 5), R.randint(1, 5))', ex: ['highest_peak([[1, 0, 1], [0, 0, 0]]) == [[0, 1, 0], [1, 2, 1]]', 'highest_peak([[1, 0, 1, 1]]) == [[0, 1, 0, 0]]'] }),
  fn({ en: 'A small warm-up version: the robot can only ask "can I move in this direction?". Here the map is given: 1 free, 0 blocked, −1 start, 2 target. Return the fewest steps or −1.', hi: 'Chhota version: robot sirf poochh sakta hai "kya is direction mein ja sakta hoon?". Yahan naksha diya hai: 1 khaali, 0 band, −1 start, 2 target. Kam se kam steps ya −1.', sig: 'hidden_steps(grid)', one: true,
    sol: c`def hidden_steps(grid):
    cells = {(i, j): x for i, row in enumerate(grid) for j, x in enumerate(row) if x}
    start = next(k for k, x in cells.items() if x == -1)
    dist, queue = {start: 0}, [start]
    for i, j in queue:
        if cells[i, j] == 2:
            return dist[i, j]
        for near in ((i + 1, j), (i - 1, j), (i, j + 1), (i, j - 1)):
            if near in cells and near not in dist:
                dist[near] = dist[i, j] + 1
                queue.append(near)
    return -1`, gen: '(lambda n, m: (lambda q: [[-1 if i * m + j == q[0] else 2 if i * m + j == q[1] else R.choice([1, 1, 0]) for j in range(m)] for i in range(n)])(R.sample(range(n * m), 2)))(R.randint(1, 5), R.randint(2, 5))', ex: ['hidden_steps([[2, 1, 1], [0, 0, 1], [1, -1, 1], [0, 0, 1]]) == 5', 'hidden_steps([[-1, 1], [0, 2], [1, 0]]) == 2'] }),

  h('Graphs', 'Graphs'),
  fn({ en: 'Neighbouring digits differ by exactly 1 (0 … 9 count). Return the sorted list of all such numbers from low to high: BFS from 1 … 9.', hi: 'Padosi digits theek 1 se alag (0 … 9 bhi ginte hain). low se high tak ke saare aise numbers sorted return karo: 1 … 9 se BFS.', sig: 'step_numbers(low, high)',
    sol: c`def step_numbers(low, high):
    queue = list(range(1, 10))
    for x in queue:                          # the queue is sorted by itself
        if x > high:
            break
        d = x % 10
        if d > 0:
            queue.append(10 * x + d - 1)
        if d < 9:
            queue.append(10 * x + d + 1)
    return [x for x in [0] + queue if low <= x <= high]`, ref: c`def step_numbers(low, high):
    return [x for x in range(low, high + 1) if all(abs(int(a) - int(b)) == 1 for a, b in zip(str(x), str(x)[1:]))]`, gen: 'tuple(sorted([R.randint(0, 3000), R.randint(0, 3000)]))', ex: ['step_numbers(1000, 1691) == [1010, 1012, 1210, 1212, 1232, 1234]', 'step_numbers(989, 1140) == [989, 1010, 1012]'] }),
  fn({ en: 'A 10⁶ × 10⁶ grid, at most 200 `blocked` cells. Can you walk from `source` to `target`? With k blocked cells at most k(k − 1)/2 cells can be shut in: stop the search as soon as more are found.', hi: '10⁶ × 10⁶ grid, zyada se zyada 200 `blocked` cells. Kya `source` se `target` chal sakte ho? k blocked cells zyada se zyada k(k − 1)/2 cells ghera sakte hain: zyada milte hi khoj roko.', sig: 'can_escape(blocked, source, target)',
    sol: c`def can_escape(blocked, source, target):
    walls, limit = {tuple(b) for b in blocked}, len(blocked) ** 2 // 2

    def free(a, b):
        """True: reached b; None: got out of any prison; False: shut in"""
        seen, stack = {tuple(a)}, [tuple(a)]
        while stack:
            if len(seen) > limit:
                return None
            i, j = stack.pop()
            for cell in ((i + 1, j), (i - 1, j), (i, j + 1), (i, j - 1)):
                if 0 <= cell[0] < 10 ** 6 and 0 <= cell[1] < 10 ** 6 and cell not in walls and cell not in seen:
                    if list(cell) == list(b):
                        return True
                    seen.add(cell)
                    stack.append(cell)
        return False

    first = free(source, target)
    return first is True or first is None and free(target, source) is not False`, ref: c`def can_escape(blocked, source, target):
    W = {tuple(b) for b in blocked}
    s, q = {tuple(source)}, [tuple(source)]
    for i, j in q:
        for c in ((i + 1, j), (i - 1, j), (i, j + 1), (i, j - 1)):
            if 0 <= c[0] < 12 and 0 <= c[1] < 12 and c not in W and c not in s:
                s.add(c)
                q.append(c)
    return tuple(target) in s`, gen: '(lambda q: ([[k // 5, k % 5] for k in q[2:]], [q[0] // 5, q[0] % 5], [q[1] // 5, q[1] % 5]))(R.sample(range(25), R.randint(2, 12)))', ex: ['can_escape([[3, 3], [1, 4], [0, 3]], [2, 3], [1, 1]) is True', 'can_escape([[0, 1], [1, 0]], [0, 0], [1, 4]) is False'] }),
  fn({ en: '`pairs` contains exactly the pairs (x, y) of which one is an ancestor of the other in some rooted tree. Return 0 (no such tree), 1 (exactly one) or 2 (more than one).', hi: '`pairs` mein theek wo pairs (x, y) hain jinme kisi rooted tree mein ek doosre ka ancestor hai. 0 (aisa tree nahi), 1 (theek ek) ya 2 (ek se zyada) return karo.', sig: 'tree_reconstructions(pairs)', one: true, n: 25,
    sol: c`def tree_reconstructions(pairs):
    near = {}
    for a, b in pairs:
        near.setdefault(a, set()).add(b)
        near.setdefault(b, set()).add(a)
    order = sorted(near, key=lambda v: -len(near[v]))
    if len(near[order[0]]) != len(near) - 1:
        return 0                                          # nobody is related to all: no root
    answer = 1
    for v in order[1:]:
        # the parent: a neighbour of at least my degree, as small as possible
        parent = min((u for u in near[v] if len(near[u]) >= len(near[v])), key=lambda u: len(near[u]), default=None)
        if parent is None or not near[v] - {parent} <= near[parent]:
            return 0
        if len(near[parent]) == len(near[v]):
            answer = 2                                    # the two could change places
    return answer`, ref: c`def tree_reconstructions(pairs):
    from itertools import product
    vs = sorted({x for q in pairs for x in q})
    goal = {frozenset(q) for q in pairs}
    count = 0
    for par in product([None] + vs, repeat=len(vs)):
        P = dict(zip(vs, par))
        if list(par).count(None) != 1:
            continue
        rel, ok = set(), True
        for v in vs:
            u, k = P[v], 0
            while u is not None and k <= len(vs):
                rel.add(frozenset((u, v)))
                u, k = P[u], k + 1
            if u is not None:
                ok = False
                break
        if ok and rel == goal:
            count += 1
    return min(count, 2)`, gen: '(lambda n: (lambda E: E or [[1, 2]])([[a, b] for a in range(1, n + 1) for b in range(a + 1, n + 1) if a == 1 or R.random() < .5]))(R.randint(2, 5))', ex: ['tree_reconstructions([[1, 2], [1, 3], [1, 4], [1, 5], [2, 3], [2, 5]]) == 1', 'tree_reconstructions([[1, 2], [1, 3], [2, 3]]) == 2'] }),
  fn({ en: 'Small version: grid with `C`, `M`, `F` (food), `#`, `.`. The mouse moves first; both may stay or go up to `cat` / `mouse` steps straight (also past each other). The mouse wins if it reaches the food first; the cat wins if it catches the mouse or reaches the food, or after `rounds` turns. Who wins (True = mouse)?', hi: 'Chhota version: `C`, `M`, `F` (khaana), `#`, `.` ki grid. Chooha pehle; dono ruk sakte hain ya `cat` / `mouse` tak seedhe kadam (ek doosre ke paar bhi). Chooha jeetta hai agar khaane par pehle pahunche; billi agar chooha pakde ya khaane par pahunche, ya `rounds` turns ke baad. Kaun jeetta hai (True = chooha)?', sig: 'mouse_wins(grid, cat, mouse, rounds)', n: 20,
    sol: c`from functools import lru_cache

def mouse_wins(grid, cat, mouse, rounds):
    where = {ch: (i, j) for i, row in enumerate(grid) for j, ch in enumerate(row) if ch in "CMF"}
    free = {(i, j) for i, row in enumerate(grid) for j, ch in enumerate(row) if ch != "#"}

    @lru_cache(None)
    def moves(spot, far):
        out = [spot]
        for a, b in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            i, j = spot
            for _ in range(far):
                i, j = i + a, j + b
                if (i, j) not in free:
                    break
                out.append((i, j))
        return out

    @lru_cache(None)
    def wins(c, m, turn):
        """Does the mouse win from here?"""
        if turn == rounds:
            return False
        if turn % 2 == 0:
            return any(to == where["F"] or to != c and wins(c, to, turn + 1) for to in moves(m, mouse))
        return all(to != where["F"] and to != m and wins(to, m, turn + 1) for to in moves(c, cat))

    return wins(where["C"], where["M"], 0)`, gen: '(lambda n, m: (lambda q: (["".join("CMF"[q.index(i * m + j)] if i * m + j in q else R.choice("..#") for j in range(m)) for i in range(n)], R.randint(1, 2), R.randint(1, 2), R.randint(1, 8)))(R.sample(range(n * m), 3)))(R.randint(2, 3), R.randint(2, 4))', ex: ['mouse_wins([\'.FC.\', \'##.#\', \'.M#.\'], 2, 2, 2) is False', 'mouse_wins([\'.M.\', \'F#C\'], 1, 2, 6) is True'] }),

  h('Trees and lists', 'Trees aur lists'),
  fn({ en: 'A number ≥ 0 as a linked list, first digit first. Add 1 and return the head.', hi: 'Number ≥ 0 linked list mein, pehla digit pehle. 1 jodo aur head return karo.', sig: 'list_plus_one(head)', one: true, io: 'L', out: 'L',
    sol: c`def list_plus_one(head):
    dummy = ListNode(0, head)
    last = dummy                               # the last digit that isn't 9
    node = head
    while node:
        if node.val != 9:
            last = node
        node = node.next
    last.val += 1
    node = last.next
    while node:
        node.val = 0
        node = node.next
    return dummy if dummy.val else head`, gen: '[R.randint(1, 9)] + [R.choice([9, 9, R.randint(0, 9)]) for _ in range(R.randint(0, 5))]', ex: ['list_plus_one([9, 9, 9, 9, 9, 9]) == [1, 0, 0, 0, 0, 0, 0]', 'list_plus_one([9, 9, 9, 9]) == [1, 0, 0, 0, 0]'] }),
  fn({ en: 'Return the length (nodes) of the longest path of consecutive values, rising or falling; it may go child – parent – child.', hi: 'Lagatar values (badhti ya ghat-ti) wale sabse lambe path ki length (nodes) return karo; bachcha – parent – bachcha bhi chalega.', sig: 'consecutive_path(root)', one: true, io: 'T',
    sol: c`def consecutive_path(root):
    best = 0

    def go(node):
        """(longest way down with rising values, … with falling values), both beginning here"""
        nonlocal best
        if node is None:
            return 0, 0
        up = down = 1
        for child in (node.left, node.right):
            a, b = go(child)
            if child and child.val == node.val + 1:
                up = max(up, a + 1)
            if child and child.val == node.val - 1:
                down = max(down, b + 1)
        best = max(best, up + down - 1)
        return up, down

    go(root)
    return best`, gen: 'rand_tree(R, R.randint(0, 9), lo=1, hi=4)', ex: ['consecutive_path([1, 1, 3, 4, 4, 1, 3, None, 2, None, None, 2]) == 2', 'consecutive_path([3, 2, 2, 1, None, 2, 2]) == 3'] }),
  fn({ en: 'Can you cut **one** edge so that the two parts have the same sum?', hi: 'Kya **ek** edge kaat kar dono hisson ka jod barabar ho sakta hai?', sig: 'cut_in_half(root)', one: true, io: 'T',
    sol: c`def cut_in_half(root):
    sums = []

    def total(node):
        if node is None:
            return 0
        s = node.val + total(node.left) + total(node.right)
        sums.append(s)
        return s

    whole = total(root)
    sums.pop()                                   # the whole tree itself is not a cut
    return any(2 * s == whole for s in sums)`, gen: 'rand_tree(R, R.randint(1, 8), lo=-3, hi=5)', ex: ['cut_in_half([0, 2, 1, None, None, None, -2, None, -1]) is False', 'cut_in_half([-1, 2, 2, 0, None, 1]) is True'] }),
  fn({ en: 'Return the value of the root of the smallest subtree that contains all the **deepest** nodes (values different).', hi: 'Sabse chhote subtree ke root ki value return karo jisme saare **sabse gehre** nodes hon (values alag).', sig: 'deepest_home(root)', one: true, io: 'T',
    sol: c`def deepest_home(root):
    def go(node):
        """depth below, root of the smallest subtree with all deepest nodes"""
        if node is None:
            return 0, None
        a, x = go(node.left)
        b, y = go(node.right)
        if a == b:
            return a + 1, node
        return (a + 1, x) if a > b else (b + 1, y)

    return go(root)[1].val`, gen: '(lambda t: (lambda it: [next(it) if x is not None else None for x in t])(iter(R.sample(range(100), 20))))(rand_tree(R, R.randint(1, 9)))', ex: ['deepest_home([84, 24, 37, 93, 95, 76, 26, None, None, 69]) == 69', 'deepest_home([63, 41, None, None, 31]) == 31'] }),
  fn({ en: 'Return the rows of the binary tree as lists, each ended by `"#"`, without a queue: while you walk along one row, link the nodes of the row below. (Any binary tree.)', hi: 'Binary tree ki rows lists mein, har ek `"#"` par khatam, bina queue return karo: ek row par chalte hue neeche wali row ke nodes jodo. (Koi bhi binary tree.)', sig: 'linked_rows(root)', one: true, io: 'T',
    sol: c`def linked_rows(root):
    out = []
    if root:
        root.next = None
    while root:
        row, node = [], root
        dummy = tail = TreeNode(0)
        while node:                               # walk this row along the links
            row.append(node.val)
            for child in (node.left, node.right):
                if child:                         # and link the row below
                    tail.next = tail = child
                    child.next = None
            node = node.next
        out.append(row + ["#"])
        root = getattr(dummy, "next", None)
    return out`, ref: c`def linked_rows(root):
    out, row = [], [root] if root else []
    while row:
        out.append([n.val for n in row] + ["#"])
        row = [k for n in row for k in (n.left, n.right) if k]
    return out`, gen: 'rand_tree(R)', ex: ['linked_rows([-9, 9, 9, 9]) == [[-9, \'#\'], [9, 9, \'#\'], [9, \'#\']]', 'linked_rows([0, 2]) == [[0, \'#\'], [2, \'#\']]'] }),
);
