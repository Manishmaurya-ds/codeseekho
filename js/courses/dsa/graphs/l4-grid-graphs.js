// DSA › Graphs › 4. Grids as graphs. Original lesson for CodeSeekho.
import { c, p, h, tip, warn, ex, quiz, mcq, fn, prog, lesson } from '../kit.js';

const GRID = (vals, r = 5, k = 5) => `(lambda r, k: [[R.choice(${vals}) for _ in range(k)] for _ in range(r)])(R.randint(1, ${r}), R.randint(1, ${k}))`;

export default lesson('grid-graphs', 'Grids: islands, mazes and floods', 'Grids: islands, mazes aur baadh',
  p(`A map made of cells, a maze, a chess board, a picture made of pixels: all of them are graphs that you never have to build.

- **Vertex** = a cell (r, c).
- **Edges** = to the 4 cells above, below, left, right (or 8 with the diagonals), as long as they are inside the grid and allowed.

So everything you know about DFS and BFS works here. A grid with R rows and C columns has R · C vertices and fewer than 4 · R · C edge ends: one search costs **O(R · C)**.`,
    `Cells se bana map, maze, chess board, pixels ki picture: ye sab graphs hain jinhe banana hi nahi padta.

- **Vertex** = cell (r, c).
- **Edges** = upar, neeche, baayen, daayen ke 4 cells tak (ya diagonals ke saath 8), jab tak wo grid ke andar aur allowed hon.

To DFS aur BFS ka sab kuch yahan chalta hai. R rows aur C columns ke grid mein R · C vertices aur 4 · R · C se kam edge sire: ek search **O(R · C)**.`),
  ex('The pattern for the four neighbours', 'Chaar neighbours ka pattern', c`grid = ["..#...",
        ".##.#.",
        "....#.",
        "##.##."]
R, C = len(grid), len(grid[0])

def neighbours(r, c):
    for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):        # down, up, right, left
        a, b = r + dr, c + dc
        if 0 <= a < R and 0 <= b < C and grid[a][b] == ".":  # first inside?, THEN look at the cell
            yield a, b

from collections import deque
dist, queue = {(0, 0): 0}, deque([(0, 0)])
while queue:
    cell = queue.popleft()
    for new in neighbours(*cell):
        if new not in dist:
            dist[new] = dist[cell] + 1
            queue.append(new)

for r in range(R):
    print(" ".join(f"{dist.get((r, c), grid[r][c])!s:>2}" for c in range(C)))`,
    `- The list of directions saves you four copies of the same code. For 8 neighbours or a chess knight only this list changes.
- The order of the test matters: \`grid[a][b]\` with a = −1 would silently read the **last** row in Python. So check the borders first.
- The output is a **distance map**: the wave from the top left corner. The way to (0, 5) is long, because the walls must be walked round.`,
    `- Directions ki list ek hi code ki chaar copies bachati hai. 8 neighbours ya chess ke ghode ke liye bas ye list badlo.
- Test ka kram zaroori: a = −1 ke saath \`grid[a][b]\` Python mein chupchaap **aakhri** row padh leta. Isliye pehle borders jaancho.
- Output ek **distance map** hai: upar baayen kone se lehar. (0, 5) tak raasta lamba hai, kyunki deewaron ke chaaron taraf ghoomna padta hai.`),
  p(`**Which search for which question?**

| Question | Tool |
|---|---|
| How many islands? How big? What shape? | DFS or BFS from every unvisited land cell |
| Fewest steps from A to B | BFS |
| Distance to the nearest … for all cells | BFS with **all** sources at once |
| Which cells can't get out / are surrounded? | start **from the border** and mark what is reached; the rest is the answer |
| "I may break k walls", "I carry keys" | BFS with a bigger state: (r, c, walls left) or (r, c, keys) |
| Steps with different costs | Dijkstra or 0-1 BFS (later lessons) |`,
    `**Kis sawaal ke liye kaunsi search?**

| Sawaal | Tool |
|---|---|
| Kitne islands? Kitne bade? Kaisa shape? | har unvisited land cell se DFS ya BFS |
| A se B tak kam se kam steps | BFS |
| Har cell ke liye sabse paas ke … ki distance | **saare** sources ke saath ek BFS |
| Kaunse cells bahar nahi ja sakte / ghire hain? | **border se** shuru karo, jo mile mark karo; baaki jawab hai |
| "k deewarein tod sakta hoon", "chaabiyan mere paas" | bade state wala BFS: (r, c, bachi deewarein) ya (r, c, chaabiyan) |
| Alag cost wale steps | Dijkstra ya 0-1 BFS (aage ke lessons) |`),
  tip(`**Think backwards.** "From which cells does the water reach the sea?" means one search per cell. "Which cells does the sea reach if it flows uphill?" is **one** search. Turning the question round is the most useful trick in this lesson.`,
    `**Ulta socho.** "Kin cells se paani samundar tak pahunchta hai?" matlab har cell se ek search. "Samundar upar ki taraf bahe to kin cells tak pahunchega?" **ek** search hai. Sawaal ko palatna is lesson ki sabse kaam ki trick hai.`),
  warn(`Marking visited cells **in the grid itself** (writing "#" or 0) saves memory, but destroys the input. In an interview ask whether that is allowed; otherwise work on a copy or use a set.`,
    `Visited cells ko **grid mein hi** mark karna ("#" ya 0 likhna) memory bachata hai, par input bigadta hai. Interview mein poochho kya allowed hai; warna copy par kaam karo ya set lo.`),

  quiz(
    mcq('How many edges has the graph of a 3 × 4 grid without walls (4 neighbours)?', 'Bina deewar ke 3 × 4 grid (4 neighbours) ke graph mein kitni edges?', ['17', '12', '24', '48'], 0, 'Horizontal 3 · 3 = 9, vertical 2 · 4 = 8.', 'Aade 3 · 3 = 9, khade 2 · 4 = 8.'),
    mcq('A perfect maze: every cell reachable, exactly one way between any two cells. How do you test it?', 'Perfect maze: har cell tak pahunch, kisi do cells ke beech theek ek raasta. Kaise jaanchoge?', [['The graph of the open cells must be a tree: connected and n − 1 open passages', 'Khule cells ka graph tree hona chahiye: connected aur n − 1 khule raaste'], ['There must be no wall', 'Koi deewar na ho'], ['BFS must end in the goal', 'BFS goal par khatam ho']], 0, 'No loops + all connected = tree.', 'Loops nahi + sab connected = tree.'),
    mcq('Ten fires burn in a forest grid. When does each cell catch fire?', 'Forest grid mein das aag. Har cell kab jalegi?', [['One BFS that starts with all ten cells', 'Ek BFS jo dason cells se shuru ho'], ['Ten BFS one after another', 'Ek ke baad ek das BFS'], ['One DFS', 'Ek DFS']], 0, 'All waves spread at the same time.', 'Saari lehren ek saath failti hain.'),
    mcq('A BFS state is (r, c, set of keys out of 6). Grid 30 × 30. How many states at most?', 'BFS state (r, c, 6 mein se chaabiyon ka set). Grid 30 × 30. Zyada se zyada states?', ['57 600', '900', '5 400', '906'], 0, '900 · 2⁶ = 57 600: no problem for BFS.', '900 · 2⁶ = 57,600: BFS ke liye aasaan.'),
  ),

  h('Practice: islands', 'Practice: islands'),
  fn({ en: '`"1"` is land, `"0"` water. Count the islands (4 neighbours).', hi: '`"1"` zameen, `"0"` paani. Islands gino (4 neighbours).', sig: 'count_islands(grid)', one: true,
    sol: c`def count_islands(grid):
    rows, cols, seen, count = len(grid), len(grid[0]), set(), 0
    for r in range(rows):
        for c in range(cols):
            if grid[r][c] == "1" and (r, c) not in seen:
                count += 1
                seen.add((r, c))
                stack = [(r, c)]
                while stack:
                    x, y = stack.pop()
                    for a, b in ((x + 1, y), (x - 1, y), (x, y + 1), (x, y - 1)):
                        if 0 <= a < rows and 0 <= b < cols and grid[a][b] == "1" and (a, b) not in seen:
                            seen.add((a, b))
                            stack.append((a, b))
    return count`, gen: GRID('"01"'), ex: ['count_islands([[\'1\', \'1\', \'1\', \'0\'], [\'0\', \'0\', \'0\', \'1\']]) == 2', 'count_islands([[\'0\', \'1\'], [\'1\', \'1\']]) == 1'] }),
  fn({ en: 'Return the area of the largest island (1 = land), 0 if there is none.', hi: 'Sabse bade island ka area (1 = zameen) return karo, na ho to 0.', sig: 'largest_island(grid)', one: true,
    sol: c`def largest_island(grid):
    land = {(r, c) for r, row in enumerate(grid) for c, x in enumerate(row) if x}
    best = 0
    while land:
        stack, area = [land.pop()], 0         # taking a cell out of the set = marking it
        while stack:
            r, c = stack.pop()
            area += 1
            for cell in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):
                if cell in land:
                    land.remove(cell)
                    stack.append(cell)
        best = max(best, area)
    return best`, gen: GRID('[0, 1]'), ex: ['largest_island([[0, 0, 1], [0, 0, 1], [0, 0, 1], [1, 1, 0]]) == 3', 'largest_island([[0], [0], [1], [1], [0]]) == 2'] }),
  fn({ en: 'The grid contains one island without lakes. Return the length of its coast (each cell side has the length 1).', hi: 'Grid mein bina lake ka ek island hai. Uske coast ki lambai return karo (har cell side ki length 1).', sig: 'coast_length(grid)', one: true,
    sol: c`def coast_length(grid):
    land = {(r, c) for r, row in enumerate(grid) for c, x in enumerate(row) if x}
    return sum((a, b) not in land for r, c in land for a, b in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)))`, ref: c`def coast_length(grid):
    cells = sum(map(sum, grid))
    inner = sum(a and b for row in grid for a, b in zip(row, row[1:])) + sum(a and b for x, y in zip(grid, grid[1:]) for a, b in zip(x, y))
    return 4 * cells - 2 * inner`, gen: GRID('[0, 1, 1]'), ex: ['coast_length([[1, 1, 1], [1, 1, 1], [1, 1, 1], [0, 1, 0]]) == 14', 'coast_length([[1], [1], [1], [0], [0]]) == 8'] }),
  fn({ en: 'Two maps of the same size. How many islands of `b` lie completely on land of `a`?', hi: 'Ek size ke do maps. `b` ke kitne islands poori tarah `a` ki zameen par hain?', sig: 'covered_islands(a, b)',
    sol: c`def covered_islands(a, b):
    land = {(r, c) for r, row in enumerate(b) for c, x in enumerate(row) if x}
    count = 0
    while land:
        stack, inside = [land.pop()], True
        while stack:
            r, c = stack.pop()
            if not a[r][c]:
                inside = False                # don't stop: the whole island must be marked
            for cell in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):
                if cell in land:
                    land.remove(cell)
                    stack.append(cell)
        count += inside
    return count`, gen: '(lambda r, k: ([[R.choice([0, 1, 1]) for _ in range(k)] for _ in range(r)], [[R.choice([0, 1]) for _ in range(k)] for _ in range(r)]))(R.randint(1, 4), R.randint(1, 4))', ex: ['covered_islands([[1, 1, 1], [1, 0, 1]], [[1, 1, 1], [1, 0, 1]]) == 1', 'covered_islands([[0, 1, 1]], [[0, 0, 0]]) == 0'] }),
  fn({ en: 'Two islands have the same shape if one can be **shifted** onto the other (no turning). Count the different shapes.', hi: 'Do islands ka shape same hai agar ek ko **khiska kar** doosre par rakh sakein (ghumana nahi). Alag shapes gino.', sig: 'island_shapes(grid)', one: true,
    sol: c`def island_shapes(grid):
    land = {(r, c) for r, row in enumerate(grid) for c, x in enumerate(row) if x}
    shapes = set()
    while land:
        stack = [land.pop()]
        cells = stack[:]
        while stack:
            r, c = stack.pop()
            for cell in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):
                if cell in land:
                    land.remove(cell)
                    stack.append(cell)
                    cells.append(cell)
        top, left = min(r for r, _ in cells), min(c for _, c in cells)
        shapes.add(frozenset((r - top, c - left) for r, c in cells))     # moved to the corner
    return len(shapes)`, gen: GRID('[0, 0, 1]'), ex: ['island_shapes([[1, 0, 0], [1, 0, 0], [0, 0, 0], [1, 0, 0]]) == 2', 'island_shapes([[0], [0], [0], [0], [1]]) == 1'] }),
  fn({ en: 'You may turn **at most one** 0 into 1. Return the largest possible island area. Give each island a number and its area; then test each 0 with its (different!) neighbouring islands.', hi: '**Zyada se zyada ek** 0 ko 1 bana sakte ho. Sabse bada mumkin island area return karo. Har island ko number aur area do; phir har 0 ko uske (alag-alag!) padosi islands ke saath jaancho.', sig: 'largest_after_fill(grid)', one: true,
    sol: c`def largest_after_fill(grid):
    rows, cols = len(grid), len(grid[0])
    number, area = {}, []
    for r in range(rows):
        for c in range(cols):
            if grid[r][c] and (r, c) not in number:
                k = len(area)
                number[r, c], stack, size = k, [(r, c)], 0
                while stack:
                    x, y = stack.pop()
                    size += 1
                    for a, b in ((x + 1, y), (x - 1, y), (x, y + 1), (x, y - 1)):
                        if 0 <= a < rows and 0 <= b < cols and grid[a][b] and (a, b) not in number:
                            number[a, b] = k
                            stack.append((a, b))
                area.append(size)
    best = max(area, default=0)
    for r in range(rows):
        for c in range(cols):
            if not grid[r][c]:
                near = {number[q] for q in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)) if q in number}
                best = max(best, 1 + sum(area[k] for k in near))
    return best`, ref: c`def largest_after_fill(grid):
    def big(cells):
        cells, best = set(cells), 0
        while cells:
            todo = [cells.pop()]
            for r, c in todo:
                for q in ((r+1,c),(r-1,c),(r,c+1),(r,c-1)):
                    if q in cells:
                        cells.remove(q)
                        todo.append(q)
            best = max(best, len(todo))
        return best
    land = {(r, c) for r, row in enumerate(grid) for c, x in enumerate(row) if x}
    return max([big(land)] + [big(land | {(r, c)}) for r in range(len(grid)) for c in range(len(grid[0]))])`, gen: GRID('[0, 1]', 4, 4), ex: ['largest_after_fill([[1, 1, 1], [1, 0, 0], [1, 1, 1], [1, 1, 1]]) == 11', 'largest_after_fill([[1, 0], [1, 1], [1, 1]]) == 6'] }),
  prog({ en: '**Biggest region.** Read R and C, then R rows of 0/1. Cells touch in **8** directions. Print the size of the largest region of ones.', hi: '**Sabse bada region.** R aur C padho, phir 0/1 ki R rows. Cells **8** directions mein judte hain. Ones ke sabse bade region ka size print karo.',
    sol: c`rows, cols = int(input()), int(input())
ones = set()
for r in range(rows):
    ones |= {(r, c) for c, x in enumerate(input().split()) if x == "1"}
best = 0
while ones:
    stack, size = [ones.pop()], 0
    while stack:
        r, c = stack.pop()
        size += 1
        for a in (r - 1, r, r + 1):
            for b in (c - 1, c, c + 1):
                if (a, b) in ones:
                    ones.remove((a, b))
                    stack.append((a, b))
    best = max(best, size)
print(best)`, inputs: ['3\n5\n1 0 0 1 1\n0 1 0 0 1\n0 0 0 1 0'], gen: `(lambda g: f"{len(g)}\\n{len(g[0])}\\n" + "\\n".join(" ".join(map(str, row)) for row in g))(${GRID('[0, 0, 1]')})` }),

  h('Practice: from the border', 'Practice: border se'),
  fn({ en: 'Each region of `"O"` that doesn\'t touch the border is captured: turn it into `"X"`. Return the new board.', hi: '`"O"` ka jo region border ko nahi chhoota wo pakda jaata hai: use `"X"` banao. Naya board return karo.', sig: 'capture(board)', one: true,
    sol: c`def capture(board):
    rows, cols = len(board), len(board[0])
    stack = [(r, c) for r in range(rows) for c in range(cols) if (r in (0, rows - 1) or c in (0, cols - 1)) and board[r][c] == "O"]
    safe = set(stack)
    while stack:
        r, c = stack.pop()
        for a, b in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):
            if 0 <= a < rows and 0 <= b < cols and board[a][b] == "O" and (a, b) not in safe:
                safe.add((a, b))
                stack.append((a, b))
    return [["O" if (r, c) in safe else "X" for c in range(cols)] for r in range(rows)]`, gen: GRID('"XO"'), ex: ['capture([[\'O\', \'X\'], [\'X\', \'O\']]) == [[\'O\', \'X\'], [\'X\', \'O\']]', 'capture([[\'X\'], [\'X\']]) == [[\'X\'], [\'X\']]'] }),
  fn({ en: 'Count the land cells (1) from which you can **not** walk off the map.', hi: 'Un zameen cells (1) ko gino jinse map ke bahar chalkar **nahi** ja sakte.', sig: 'trapped_cells(grid)', one: true,
    sol: c`def trapped_cells(grid):
    rows, cols = len(grid), len(grid[0])
    land = {(r, c) for r in range(rows) for c in range(cols) if grid[r][c]}
    stack = [(r, c) for r, c in land if r in (0, rows - 1) or c in (0, cols - 1)]
    land -= set(stack)
    while stack:
        r, c = stack.pop()
        for cell in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):
            if cell in land:
                land.remove(cell)
                stack.append(cell)
    return len(land)`, gen: GRID('[0, 1]'), ex: ['trapped_cells([[0, 1, 1], [1, 0, 1], [0, 1, 0], [0, 0, 0]]) == 1', 'trapped_cells([[1], [1], [1], [1], [0]]) == 0'] }),
  fn({ en: 'Here **0 is land** and 1 water. Count the islands that don\'t touch the border.', hi: 'Yahan **0 zameen** aur 1 paani hai. Un islands ko gino jo border ko nahi chhoote.', sig: 'closed_islands(grid)', one: true,
    sol: c`def closed_islands(grid):
    rows, cols = len(grid), len(grid[0])
    land = {(r, c) for r in range(rows) for c in range(cols) if grid[r][c] == 0}
    count = 0
    while land:
        stack, closed = [land.pop()], True
        while stack:
            r, c = stack.pop()
            if r in (0, rows - 1) or c in (0, cols - 1):
                closed = False
            for cell in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):
                if cell in land:
                    land.remove(cell)
                    stack.append(cell)
        count += closed
    return count`, gen: GRID('[0, 1, 1]', 6, 6), ex: ['closed_islands([[0, 1, 0], [0, 1, 1], [1, 0, 1], [1, 1, 0]]) == 1', 'closed_islands([[1], [1], [1], [1], [0]]) == 0'] }),
  fn({ en: 'Heights of a rectangular island. The left and upper border touch ocean P, the right and lower one ocean A. Water flows to neighbours of equal or smaller height. Return the sorted cells `[r, c]` from which water reaches **both** oceans.', hi: 'Aayat island ki heights. Baayan aur upar ka border ocean P ko, daayan aur neeche wala ocean A ko chhoota hai. Paani barabar ya kam height wale padosi mein behta hai. Wo sorted cells `[r, c]` return karo jahan se paani **dono** oceans tak pahunche.', sig: 'both_oceans(heights)', one: true,
    sol: c`def both_oceans(heights):
    rows, cols = len(heights), len(heights[0])

    def uphill(stack):                       # from the ocean against the flow
        seen = set(stack)
        while stack:
            r, c = stack.pop()
            for a, b in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):
                if 0 <= a < rows and 0 <= b < cols and (a, b) not in seen and heights[a][b] >= heights[r][c]:
                    seen.add((a, b))
                    stack.append((a, b))
        return seen

    p = uphill([(r, 0) for r in range(rows)] + [(0, c) for c in range(cols)])
    a = uphill([(r, cols - 1) for r in range(rows)] + [(rows - 1, c) for c in range(cols)])
    return sorted([r, c] for r, c in p & a)`, ref: c`def both_oceans(heights):
    R, C = len(heights), len(heights[0])
    def flow(s):
        todo, p, a = [s], False, False
        for r, c in todo:
            p |= r == 0 or c == 0
            a |= r == R - 1 or c == C - 1
            for q in ((r+1,c),(r-1,c),(r,c+1),(r,c-1)):
                if 0 <= q[0] < R and 0 <= q[1] < C and q not in todo and heights[q[0]][q[1]] <= heights[r][c]:
                    todo.append(q)
        return p and a
    return [[r, c] for r in range(R) for c in range(C) if flow((r, c))]`, gen: GRID('range(5)'), ex: ['both_oceans([[2, 0, 1, 4]]) == [[0, 0], [0, 1], [0, 2], [0, 3]]', 'both_oceans([[2], [2]]) == [[0, 0], [1, 0]]'] }),
  fn({ en: 'Take the region of equal colour that contains (row, col). Paint its **border** cells: those on the edge of the grid or with a 4-neighbour outside the region. Return the new grid.', hi: '(row, col) wala same colour ka region lo. Uske **border** cells rango: jo grid ke kinare par hon ya jinka koi 4-padosi region ke bahar ho. Naya grid return karo.', sig: 'paint_border(grid, row, col, color)',
    sol: c`def paint_border(grid, row, col, color):
    rows, cols = len(grid), len(grid[0])
    region, stack = {(row, col)}, [(row, col)]
    while stack:
        r, c = stack.pop()
        for a, b in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):
            if 0 <= a < rows and 0 <= b < cols and grid[a][b] == grid[row][col] and (a, b) not in region:
                region.add((a, b))
                stack.append((a, b))
    out = [r[:] for r in grid]
    for r, c in region:
        if not {(r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)} <= region:      # cells off the grid are never in the region
            out[r][c] = color
    return out`, gen: `(lambda g: (g, R.randrange(len(g)), R.randrange(len(g[0])), 9))(${GRID('[1, 1, 1, 2]')})`, ex: ['paint_border([[1], [2], [1], [2]], 0, 0, 9) == [[9], [2], [1], [2]]', 'paint_border([[2, 1]], 0, 0, 9) == [[9, 1]]'] }),

  h('Practice: waves', 'Practice: lehren'),
  fn({ en: '0 empty, 1 fresh orange, 2 rotten. Each minute fresh oranges next to a rotten one (4 directions) rot. Return the minutes until none is fresh, or -1.', hi: '0 khaali, 1 taaza orange, 2 sada. Har minute sade ke paas (4 directions) wale taaze sadte hain. Kitne minutes mein koi taaza nahi bachega, ya -1, return karo.', sig: 'minutes_to_rot(grid)', one: true,
    sol: c`def minutes_to_rot(grid):
    fresh = {(r, c) for r, row in enumerate(grid) for c, x in enumerate(row) if x == 1}
    ring = [(r, c) for r, row in enumerate(grid) for c, x in enumerate(row) if x == 2]
    minutes = 0
    while fresh and ring:
        minutes += 1
        following = []
        for r, c in ring:
            for cell in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):
                if cell in fresh:
                    fresh.remove(cell)
                    following.append(cell)
        ring = following
    return -1 if fresh else minutes`, gen: GRID('[0, 1, 1, 1, 2]'), ex: ['minutes_to_rot([[1, 1, 2], [1, 1, 0], [0, 2, 2], [0, 2, 1]]) == 2', 'minutes_to_rot([[2], [1], [1], [1], [1]]) == 4'] }),
  fn({ en: 'Return for each cell the distance to the nearest 0 (at least one 0 exists).', hi: 'Har cell ke liye sabse paas ke 0 ki distance return karo (kam se kam ek 0 hai).', sig: 'zero_distances(grid)', one: true,
    sol: c`from collections import deque

def zero_distances(grid):
    rows, cols = len(grid), len(grid[0])
    dist = [[0 if x == 0 else -1 for x in row] for row in grid]
    queue = deque((r, c) for r in range(rows) for c in range(cols) if grid[r][c] == 0)
    while queue:
        r, c = queue.popleft()
        for a, b in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):
            if 0 <= a < rows and 0 <= b < cols and dist[a][b] == -1:
                dist[a][b] = dist[r][c] + 1
                queue.append((a, b))
    return dist`, ref: c`def zero_distances(grid):
    z = [(r, c) for r, row in enumerate(grid) for c, x in enumerate(row) if x == 0]
    return [[min(abs(r - a) + abs(c - b) for a, b in z) for c in range(len(grid[0]))] for r in range(len(grid))]`, gen: `(lambda g: g if any(0 in row for row in g) else [[0]])(${GRID('[0, 1, 1, 1]')})`, ex: ['zero_distances([[1, 1, 1], [0, 1, 0]]) == [[1, 2, 1], [0, 1, 0]]', 'zero_distances([[0, 0, 1, 0]]) == [[0, 0, 1, 0]]'] }),
  fn({ en: '1 = land, 0 = water. Return the largest distance of a water cell to its nearest land cell; -1 if there is no water or no land.', hi: '1 = zameen, 0 = paani. Kisi paani cell ki sabse paas ki zameen se sabse badi distance return karo; paani ya zameen na ho to -1.', sig: 'farthest_water(grid)', one: true,
    sol: c`def farthest_water(grid):
    ring = [(r, c) for r, row in enumerate(grid) for c, x in enumerate(row) if x]
    water = {(r, c) for r, row in enumerate(grid) for c, x in enumerate(row) if not x}
    if not ring or not water:
        return -1
    steps = 0
    while water:
        steps += 1
        following = []
        for r, c in ring:
            for cell in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):
                if cell in water:
                    water.remove(cell)
                    following.append(cell)
        ring = following
    return steps`, ref: c`def farthest_water(grid):
    l = [(r, c) for r, row in enumerate(grid) for c, x in enumerate(row) if x]
    w = [(r, c) for r, row in enumerate(grid) for c, x in enumerate(row) if not x]
    return max(min(abs(r - a) + abs(c - b) for a, b in l) for r, c in w) if l and w else -1`, gen: GRID('[0, 0, 0, 1]'), ex: ['farthest_water([[1, 0, 1], [1, 0, 1], [0, 0, 0], [0, 0, 0]]) == 3', 'farthest_water([[0], [0], [1], [0], [0]]) == 2'] }),
  fn({ en: 'The grid has exactly two islands (1). Return the fewest 0-cells to fill so that they become one. (Mark the first island, then a BFS wave from all its cells.)', hi: 'Grid mein theek do islands (1) hain. Kam se kam kitne 0-cells bharne se wo ek ho jaayein? (Pehla island mark karo, phir uske saare cells se BFS lehar.)', sig: 'bridge_length(grid)', one: true,
    sol: c`def bridge_length(grid):
    rows, cols = len(grid), len(grid[0])
    land = {(r, c) for r in range(rows) for c in range(cols) if grid[r][c]}

    def near(r, c):
        return [(a, b) for a, b in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)) if 0 <= a < rows and 0 <= b < cols]

    first = land.pop()
    stack, ring = [first], [first]
    while stack:                                   # collect the first island
        for cell in near(*stack.pop()):
            if cell in land:
                land.remove(cell)
                stack.append(cell)
                ring.append(cell)
    seen, steps = set(ring), 0
    while True:                                    # what is left in land is the second island
        following = []
        for cell in ring:
            for new in near(*cell):
                if new in land:
                    return steps
                if new not in seen:
                    seen.add(new)
                    following.append(new)
        ring, steps = following, steps + 1`, ref: c`def bridge_length(grid):
    land = [(r, c) for r, row in enumerate(grid) for c, x in enumerate(row) if x]
    one = [land[0]]
    for r, c in one:
        one += [q for q in ((r+1,c),(r-1,c),(r,c+1),(r,c-1)) if q in land and q not in one]
    two = [q for q in land if q not in one]
    return min(abs(a - x) + abs(b - y) for a, b in one for x, y in two) - 1`, gen: '(lambda n, h1, w1, r2, c2: [[int((r < h1 and c < w1) or (r >= r2 and c >= c2)) for c in range(n)] for r in range(n)])(*(lambda n: (n, R.randint(1, n - 2), R.randint(1, n - 1), n - 1, R.randint(1, n - 1)))(R.randint(3, 6)))', ex: ['bridge_length([[1, 1, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 1, 1]]) == 3', 'bridge_length([[1, 0, 0], [0, 0, 0], [0, 1, 1]]) == 2'] }),
  fn({ en: '`.` is open, `+` a wall. Start at `entrance`. An exit is an open border cell other than the entrance. Return the fewest steps to an exit, or -1.', hi: '`.` khula, `+` deewar. `entrance` se shuru. Exit = border ka khula cell jo entrance na ho. Exit tak kam se kam steps ya -1 return karo.', sig: 'steps_to_exit(maze, entrance)',
    sol: c`from collections import deque

def steps_to_exit(maze, entrance):
    rows, cols = len(maze), len(maze[0])
    start = tuple(entrance)
    seen, queue = {start}, deque([(*start, 0)])
    while queue:
        r, c, k = queue.popleft()
        if (r, c) != start and (r in (0, rows - 1) or c in (0, cols - 1)):
            return k
        for a, b in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):
            if 0 <= a < rows and 0 <= b < cols and maze[a][b] == "." and (a, b) not in seen:
                seen.add((a, b))
                queue.append((a, b, k + 1))
    return -1`, gen: `(lambda g, r, c: ([[("." if (i, j) == (r % len(g), c % len(g[0])) else x) for j, x in enumerate(row)] for i, row in enumerate(g)], [r % len(g), c % len(g[0])]))(${GRID('"..+"')}, R.randrange(9), R.randrange(9))`, ex: ['steps_to_exit([[\'.\', \'.\'], [\'.\', \'.\'], [\'.\', \'+\']], [1, 0]) == 1', 'steps_to_exit([[\'+\', \'+\', \'.\']], [0, 2]) == -1'] }),
  fn({ en: 'Walk from the top left to the bottom right corner over 0-cells in **8** directions. Return the number of cells on the shortest path, or -1.', hi: 'Upar baayen se neeche daayen kone tak 0-cells par **8** directions mein chalo. Shortest path ke cells ki ginti ya -1 return karo.', sig: 'diagonal_path(grid)', one: true,
    sol: c`from collections import deque

def diagonal_path(grid):
    n = len(grid)
    if grid[0][0] or grid[-1][-1]:
        return -1
    seen, queue = {(0, 0)}, deque([(0, 0, 1)])
    while queue:
        r, c, k = queue.popleft()
        if r == c == n - 1:
            return k
        for a in (r - 1, r, r + 1):
            for b in (c - 1, c, c + 1):
                if 0 <= a < n and 0 <= b < n and not grid[a][b] and (a, b) not in seen:
                    seen.add((a, b))
                    queue.append((a, b, k + 1))
    return -1`, gen: '(lambda n: [[int(R.random() < 0.3) for _ in range(n)] for _ in range(n)])(R.randint(1, 5))', ex: ['diagonal_path([[0, 0, 1, 0], [0, 0, 0, 1], [0, 0, 0, 1], [0, 0, 0, 0]]) == 4', 'diagonal_path([[0, 0, 0], [1, 0, 1], [0, 1, 0]]) == 3'] }),
  fn({ en: 'An endless chess board. Return the fewest knight moves from (0, 0) to (x, y), |x| + |y| ≤ 40. Use the symmetry: only |x|, |y| matter, and cells below −2 are never needed.', hi: 'Ant-heen chess board. (0, 0) se (x, y) tak ghode ke kam se kam moves return karo, |x| + |y| ≤ 40. Symmetry lo: sirf |x|, |y| maayne rakhte hain, aur −2 se neeche ke cells kabhi nahi chahiye.', sig: 'knight_moves(x, y)',
    sol: c`from collections import deque

def knight_moves(x, y):
    goal = (abs(x), abs(y))
    seen, queue = {(0, 0)}, deque([(0, 0, 0)])
    while queue:
        a, b, k = queue.popleft()
        if (a, b) == goal:
            return k
        for i, j in ((1, 2), (2, 1), (-1, 2), (2, -1), (1, -2), (-2, 1), (-1, -2), (-2, -1)):
            new = (a + i, b + j)
            if min(new) >= -2 and new not in seen:
                seen.add(new)
                queue.append((*new, k + 1))`, n: 12, gen: '(R.randint(-9, 9), R.randint(-9, 9))', ex: ['knight_moves(-7, -4) == 5', 'knight_moves(-3, -9) == 6'] }),

  h('Practice: bigger states', 'Practice: bade states'),
  fn({ en: 'From the top left to the bottom right corner (both 0) in 4 directions; you may break at most k walls (1). Return the fewest steps or -1. It is enough to remember for each cell the **largest number of walls left** with which you came there.', hi: 'Upar baayen se neeche daayen kone (dono 0) tak 4 directions mein; zyada se zyada k deewarein (1) tod sakte ho. Kam se kam steps ya -1 return karo. Har cell ke liye **sabse zyada bachi deewar-todne ki ginti** yaad rakhna kaafi hai.', sig: 'break_walls(grid, k)',
    sol: c`from collections import deque

def break_walls(grid, k):
    rows, cols = len(grid), len(grid[0])
    left = [[-1] * cols for _ in range(rows)]
    left[0][0] = k
    queue = deque([(0, 0, k, 0)])
    while queue:
        r, c, q, steps = queue.popleft()
        if (r, c) == (rows - 1, cols - 1):
            return steps
        for a, b in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):
            if 0 <= a < rows and 0 <= b < cols and q - grid[a][b] > left[a][b]:     # better than any earlier visit
                left[a][b] = q - grid[a][b]
                queue.append((a, b, left[a][b], steps + 1))
    return -1`, ref: c`def break_walls(grid, k):
    R, C = len(grid), len(grid[0])
    todo, seen = [(0, 0, k, 0)], {(0, 0, k)}
    for r, c, q, s in todo:
        if (r, c) == (R - 1, C - 1):
            return s
        for a, b in ((r+1,c),(r-1,c),(r,c+1),(r,c-1)):
            if 0 <= a < R and 0 <= b < C:
                z = q - grid[a][b]
                if z >= 0 and (a, b, z) not in seen:
                    seen.add((a, b, z))
                    todo.append((a, b, z, s + 1))
    return -1`, gen: '(lambda r, k: ([[0 if (i, j) in ((0, 0), (r - 1, k - 1)) else R.choice([0, 1]) for j in range(k)] for i in range(r)], R.randint(0, 3)))(R.randint(1, 5), R.randint(1, 5))', ex: ['break_walls([[0, 0, 0, 1], [0, 1, 0, 0], [1, 0, 1, 0]], 2) == 5', 'break_walls([[0, 1, 1], [0, 1, 0]], 1) == 3'] }),
  fn({ en: '`@` start, `.` free, `#` wall, small letters keys, capital letters doors (need the same small letter). Return the fewest moves to collect **all** keys, or -1.', hi: '`@` start, `.` khaali, `#` deewar, chhote letters chaabiyan, bade letters darwaze (wahi chhota letter chahiye). **Saari** chaabiyan lene ke kam se kam moves ya -1 return karo.', sig: 'collect_keys(grid)', one: true,
    sol: c`from collections import deque

def collect_keys(grid):
    cells = {(r, c): x for r, row in enumerate(grid) for c, x in enumerate(row) if x != "#"}
    start = next(q for q, x in cells.items() if x == "@")
    everything = frozenset(x for x in cells.values() if x.islower())
    seen, queue = {(start, frozenset())}, deque([(start, frozenset(), 0)])
    while queue:
        (r, c), keys, k = queue.popleft()
        if keys == everything:
            return k
        for cell in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):
            x = cells.get(cell)
            if x is None or (x.isupper() and x.lower() not in keys):
                continue
            state = (cell, keys | {x} if x.islower() else keys)
            if state not in seen:
                seen.add(state)
                queue.append((*state, k + 1))
    return -1`, gen: '(lambda r, k: (lambda s: ["".join(s[i * k:i * k + k]) for i in range(r)])(R.sample((["@", "a", "b", "A", "B", "#", "#", "#"] + ["."] * 30)[:r * k], r * k)))(R.randint(2, 4), R.randint(4, 5))', ex: ['collect_keys([\'...BA\', \'..a..\', \'.#.@.\', \'#b..#\']) == 5', 'collect_keys([\'.#BA\', \'..#a\', \'b#@.\']) == -1'] }),
  fn({ en: 'A ball rolls in one direction until it hits a wall (1) or the border; only then can it choose a new direction. Can it **stop** at `goal`?', hi: 'Gend ek direction mein tab tak ludhakti hai jab tak deewar (1) ya border na aaye; tabhi nayi direction chun sakti hai. Kya wo `goal` par **ruk** sakti hai?', sig: 'ball_can_stop(maze, start, goal)',
    sol: c`def ball_can_stop(maze, start, goal):
    rows, cols = len(maze), len(maze[0])
    seen, stack = {tuple(start)}, [tuple(start)]
    while stack:
        r, c = stack.pop()
        if [r, c] == goal:
            return True
        for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            a, b = r, c
            while 0 <= a + dr < rows and 0 <= b + dc < cols and not maze[a + dr][b + dc]:
                a, b = a + dr, b + dc                 # rolls on
            if (a, b) not in seen:
                seen.add((a, b))                      # only places where it stops are vertices
                stack.append((a, b))
    return False`, gen: `(lambda g: (lambda free: (g, R.choice(free), R.choice(free)))([[r, c] for r, row in enumerate(g) for c, x in enumerate(row) if not x] or [[0, 0]]) if not all(map(all, g)) else ([[0]], [0, 0], [0, 0]))(${GRID('[0, 0, 1]')})`, ex: ['ball_can_stop([[0], [1], [0], [1], [1]], [2, 0], [0, 0]) is False', 'ball_can_stop([[0]], [0, 0], [0, 0]) is True'] }),
  fn({ en: '0 free land, 1 building, 2 obstacle. Choose a free cell for a house so that the sum of its walking distances to **all** buildings is smallest (you can walk only over free land). Return this sum or -1.', hi: '0 khaali zameen, 1 building, 2 rukawat. Ghar ke liye aisa khaali cell chuno ki **saari** buildings tak chalne ki distances ka jod sabse kam ho (sirf khaali zameen par chal sakte ho). Ye jod ya -1 return karo.', sig: 'best_house(grid)', one: true,
    sol: c`from collections import deque

def best_house(grid):
    rows, cols = len(grid), len(grid[0])
    total = {(r, c): 0 for r in range(rows) for c in range(cols) if grid[r][c] == 0}
    for r in range(rows):
        for c in range(cols):
            if grid[r][c] != 1:
                continue
            dist, queue = {(r, c): 0}, deque([(r, c)])       # one BFS per building
            while queue:
                x, y = queue.popleft()
                for cell in ((x + 1, y), (x - 1, y), (x, y + 1), (x, y - 1)):
                    if cell in total and cell not in dist:
                        dist[cell] = dist[x, y] + 1
                        queue.append(cell)
            total = {cell: t + dist[cell] for cell, t in total.items() if cell in dist}     # others are out
    return min(total.values(), default=-1)`, gen: `(lambda g: g if any(1 in row for row in g) else [[1, 0]])(${GRID('[0, 0, 0, 1, 2]', 4, 4)})`, ex: ['best_house([[0, 0, 0], [2, 2, 0], [2, 0, 0], [0, 1, 0]]) == 1', 'best_house([[2, 1], [1, 1], [2, 0]]) == -1'] }),
  fn({ en: 'Click on cell (r, c). `M` hidden mine, `E` hidden empty cell. A mine becomes `X`. An empty cell with neighbouring mines (8 directions) becomes the digit of their number; without any it becomes `B`, and all its hidden neighbours are opened as well. Return the new board.', hi: 'Cell (r, c) par click. `M` chhupi mine, `E` chhupa khaali cell. Mine `X` ban jaati hai. Padosi mines (8 directions) wala khaali cell unki ginti ka digit; bina mine wala `B`, aur uske saare chhupe padosi bhi khulte hain. Naya board return karo.', sig: 'open_cell(board, r, c)',
    sol: c`def open_cell(board, r, c):
    board = [row[:] for row in board]
    if board[r][c] == "M":
        board[r][c] = "X"
        return board
    rows, cols, stack = len(board), len(board[0]), [(r, c)]
    while stack:
        x, y = stack.pop()
        if board[x][y] != "E":
            continue
        near = [(a, b) for a in (x - 1, x, x + 1) for b in (y - 1, y, y + 1) if 0 <= a < rows and 0 <= b < cols]
        mines = sum(board[a][b] == "M" for a, b in near)
        board[x][y] = str(mines) if mines else "B"
        if not mines:
            stack += near
    return board`, gen: `(lambda g: (g, R.randrange(len(g)), R.randrange(len(g[0]))))(${GRID('"EEEEEM"')})`, ex: ['open_cell([[\'E\'], [\'E\'], [\'M\']], 0, 0) == [[\'B\'], [\'1\'], [\'M\']]', 'open_cell([[\'E\', \'E\']], 0, 1) == [[\'B\', \'B\']]'] }),
  fn({ en: '**Is the maze built correctly?** `"#"` wall, `"."` open; S = top left, F = bottom right (both open). Correct means: every open cell can be reached from S, and there are no loops, so there is exactly one way from S to F. O(cells).', hi: '**Maze sahi bana hai?** `"#"` deewar, `"."` khula; S = upar baayen, F = neeche daayen (dono khule). Sahi matlab: S se har khule cell tak pahunch, aur koi loop nahi, to S se F tak theek ek raasta. O(cells).', sig: 'good_maze(maze)', one: true,
    sol: c`def good_maze(maze):
    open_ = {(r, c) for r, row in enumerate(maze) for c, x in enumerate(row) if x == "."}
    passages = sum(((r + 1, c) in open_) + ((r, c + 1) in open_) for r, c in open_)
    if passages != len(open_) - 1:                  # a tree has n - 1 edges
        return False
    seen, stack = {(0, 0)}, [(0, 0)]
    while stack:
        r, c = stack.pop()
        for cell in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):
            if cell in open_ and cell not in seen:
                seen.add(cell)
                stack.append(cell)
    return len(seen) == len(open_)`, ref: c`def good_maze(maze):
    cells = {(r, c) for r, row in enumerate(maze) for c, x in enumerate(row) if x == "."}
    group = {q: q for q in cells}
    for r, c in cells:
        for q in ((r + 1, c), (r, c + 1)):
            if q in cells:
                a, b = group[r, c], group[q]
                if a == b:
                    return False
                group = {k: a if v == b else v for k, v in group.items()}
    return len(set(group.values())) == 1`, gen: '(lambda r, k: ["".join("." if (i, j) in ((0, 0), (r - 1, k - 1)) or i % 2 == 0 and R.random() < 0.95 or R.random() < 0.3 else "#" for j in range(k)) for i in range(r)])(R.randint(1, 4), R.randint(1, 4))', ex: ['good_maze(["..#", "#..", "..#", "#.."]) == True', 'good_maze(["..", ".."]) == False', 'good_maze([".#", "#."]) == False'] }),
  prog({ en: '**Museum tour.** Read R, C, k; then R rows (`.` free, `*` wall with a picture on each side; the border consists of walls); then k lines with a free cell (from 1). For each print how many pictures can be seen from its region: one for each pair (free cell, neighbouring wall). Many questions: compute each region only once.', hi: '**Museum tour.** R, C, k padho; phir R rows (`.` khaali, `*` deewar jiske har taraf picture; border deewaron ka); phir k lines mein khaali cell (1 se). Har ek ke liye print karo uske region se kitni pictures dikhti hain: har pair (khaali cell, padosi deewar) par ek. Bahut sawaal: har region ek hi baar nikaalo.',
    sol: c`rows, cols, k = map(int, input().split())
grid = [input() for _ in range(rows)]
result = {}                                      # cell -> [number], one shared list per region
for _ in range(k):
    start = tuple(int(x) - 1 for x in input().split())
    if start not in result:
        box = [0]
        result[start], stack = box, [start]
        while stack:
            r, c = stack.pop()
            for a, b in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):
                if grid[a][b] == "*":
                    box[0] += 1
                elif (a, b) not in result:
                    result[a, b] = box
                    stack.append((a, b))
    print(result[start][0])`, inputs: ['5 5 2\n*****\n*.*.*\n*...*\n***.*\n*****\n2 2\n4 4'], gen: '(lambda r, k, g: (lambda free: f"{r} {k} {len(free)}\\n" + "\\n".join("".join(row) for row in g) + "\\n" + "\\n".join(f"{a + 1} {b + 1}" for a, b in free))([(a, b) for a in range(r) for b in range(k) if g[a][b] == "."]))(*(lambda r, k: (r, k, [["*" if i in (0, r - 1) or j in (0, k - 1) or (R.random() < 0.4 and (i, j) != (1, 1)) else "." for j in range(k)] for i in range(r)]))(R.randint(3, 6), R.randint(3, 6)))' }),
);
