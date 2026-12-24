// DSA › Graphs › 10. Dijkstra problems and 0-1 BFS. Original lesson for CodeSeekho.
import { c, p, h, tip, warn, ex, quiz, mcq, fn, lesson } from '../kit.js';

export default lesson('dijkstra-problems', 'Dijkstra problems: more state, zero weights', 'Dijkstra problems: bade state, zero weights',
  p(`Interview problems rarely say "run Dijkstra". They add a twist: at most k stops, a budget, coupons, doors that open later. There are three ideas that solve nearly all of them:

1. **More state.** The place alone isn't enough; you need (place, coupons left) or (place, time used). Then each pair is a vertex of a bigger graph, and Dijkstra runs on that.
2. **Several Dijkstras.** From the start, from the goal (on the reversed graph), and then combine: the best way *through* x costs \`from_start[x] + to_goal[x]\`.
3. **Only weights 0 and 1.** Then a heap is unnecessary: use a **deque**. A step with weight 0 goes to the **front**, a step with weight 1 to the **back**. The deque stays sorted by itself. This is **0-1 BFS**, O(n + m).`,
    `Interview problems shayad hi kehte hain "Dijkstra chalao". Wo twist dete hain: zyada se zyada k stops, budget, coupons, baad mein khulne wale darwaze. Teen ideas lagbhag sab hal kar dete hain:

1. **Bada state.** Sirf jagah kaafi nahi; (jagah, bache coupons) ya (jagah, laga time) chahiye. Tab har pair bade graph ka vertex hai, aur Dijkstra us par chalta hai.
2. **Kai Dijkstra.** Start se, goal se (ulte graph par), phir jodo: x *ke zariye* best raasta \`from_start[x] + to_goal[x]\` ka.
3. **Sirf weights 0 aur 1.** Tab heap ki zaroorat nahi: **deque** lo. Weight 0 wala step **aage**, weight 1 wala **peeche**. Deque khud sorted rehta hai. Ye **0-1 BFS** hai, O(n + m).`),
  ex('0-1 BFS: break as few walls as possible', '0-1 BFS: kam se kam deewarein todo', c`from collections import deque

grid = ["..#..",
        "#.#.#",
        "..#..",
        ".##.."]
R, C = len(grid), len(grid[0])
dist, queue = {(0, 0): 0}, deque([(0, 0)])
done = set()
while queue:
    r, c = queue.popleft()
    if (r, c) in done:
        continue
    done.add((r, c))
    for a, b in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):
        if 0 <= a < R and 0 <= b < C:
            w = int(grid[a][b] == "#")                 # 0 for a free cell, 1 for a wall
            if dist[r, c] + w < dist.get((a, b), 99):
                dist[a, b] = dist[r, c] + w
                if w:
                    queue.append((a, b))               # more expensive: wait at the back
                else:
                    queue.appendleft((a, b))           # just as cheap: handle it next
for r in range(R):
    print(*[dist[r, c] for c in range(C)])`,
    `- In the deque there are never more than two different distances d and d + 1, first all with d, then all with d + 1. That is why front and back are enough.
- The column of walls costs exactly 1: every free cell on the right side has the distance 1, a wall there costs one more.`,
    `- Deque mein kabhi do se zyada alag distances nahi hoti, d aur d + 1: pehle saare d wale, phir d + 1 wale. Isiliye aage aur peeche kaafi hain.
- Deewaron ki column ka kharcha theek 1: daayin taraf ke har khaali cell ki distance 1, wahan ki deewar ek aur leti hai.`),
  tip(`**How big does the graph become?** Places × values of the extra state. 1000 cities with at most 5 coupons: 6000 vertices, no problem. With a budget up to 10⁹ as extra state: impossible; think of something else.`,
    `**Graph kitna bada hoga?** Jagah × extra state ki values. 1000 shehar aur zyada se zyada 5 coupons: 6000 vertices, aasaan. Extra state mein 10⁹ tak ka budget: asambhav; kuch aur socho.`),
  warn(`With two values (cost **and** time) a vertex may have to be handled several times: a more expensive way can be faster. Skip an entry only if it is worse in **both** values.`,
    `Do values (cost **aur** time) ho to vertex kai baar handle karna pad sakta hai: mehnga raasta tez ho sakta hai. Entry tabhi chhodo jab wo **dono** values mein bura ho.`),

  quiz(
    mcq('Cheapest flight with at most 2 stops. Why may "each city only once" be wrong?', 'Zyada se zyada 2 stops wali sabse sasti flight. "Har shehar ek hi baar" galat kyun ho sakta hai?', [['A cheap way to the city may have used up the stops; a dearer one with fewer stops can still be needed', 'Shehar tak sasta raasta stops kha chuka ho sakta hai; kam stops wala mehnga raasta ab bhi chahiye ho sakta hai'], ['Flights may be cancelled', 'Flights cancel ho sakti hain'], ['Because of negative prices', 'Negative daam ki wajah se']], 0, 'The state is (city, stops used).', 'State (shehar, use kiye stops) hai.'),
    mcq('Edge (u, v, w) lies on some shortest way from s to t exactly if…', 'Edge (u, v, w) kisi s–t shortest way par theek tabhi hai jab…', ['ds[u] + w + dt[v] == ds[t]', 'ds[u] + w == dt[v]', 'ds[u] == dt[v]', 'w is the smallest weight'], 0, 'ds: distances from s, dt: distances to t. Then the way s … u → v … t has the best length.', 'ds: s se distances, dt: t tak. Tab raasta s … u → v … t ki length best hai.'),
    mcq('In 0-1 BFS, where does a neighbour go that costs nothing extra?', '0-1 BFS mein bina extra kharche wala neighbour kahan jaata hai?', [['to the front', 'aage'], ['to the back', 'peeche'], ['into a heap', 'heap mein']], 0, 'It has the same distance as the vertex just taken out.', 'Uski distance abhi nikle vertex jitni hi hai.'),
  ),

  h('Practice: weights 0 and 1', 'Practice: weights 0 aur 1'),
  fn({ en: '0 free, 1 obstacle. Return the fewest obstacles to remove to get from the top left to the bottom right (both free).', hi: '0 khaali, 1 rukawat. Upar baayen se neeche daayen (dono khaali) jaane ke liye kam se kam kitni rukawatein hataani hain?', sig: 'fewest_obstacles(grid)', one: true,
    sol: c`from collections import deque

def fewest_obstacles(grid):
    rows, cols = len(grid), len(grid[0])
    dist, queue = [[None] * cols for _ in range(rows)], deque([(0, 0, 0)])
    while queue:
        r, c, d = queue.popleft()
        if dist[r][c] is not None:
            continue
        dist[r][c] = d
        for a, b in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):
            if 0 <= a < rows and 0 <= b < cols and dist[a][b] is None:
                if grid[a][b]:
                    queue.append((a, b, d + 1))
                else:
                    queue.appendleft((a, b, d))
    return dist[-1][-1]`, ref: c`def fewest_obstacles(grid):
    R, C = len(grid), len(grid[0])
    d = [[999] * C for _ in range(R)]
    d[0][0] = 0
    for _ in range(R * C):
        for r in range(R):
            for c in range(C):
                for a, b in ((r+1,c),(r-1,c),(r,c+1),(r,c-1)):
                    if 0 <= a < R and 0 <= b < C:
                        d[r][c] = min(d[r][c], d[a][b] + grid[r][c])
    return d[-1][-1]`, gen: '(lambda r, k: [[0 if (i, j) in ((0, 0), (r - 1, k - 1)) else R.choice([0, 1, 1]) for j in range(k)] for i in range(r)])(R.randint(1, 5), R.randint(1, 5))', ex: ['fewest_obstacles([[0, 1, 1], [0, 1, 0], [1, 1, 0], [0, 1, 0]]) == 1', 'fewest_obstacles([[0], [1], [1], [1], [0]]) == 3'] }),
  fn({ en: 'Each cell carries a sign: 1 → right, 2 → left, 3 → down, 4 → up. Turning a sign costs 1 (once per cell). Return the smallest cost so that following the signs leads from the top left to the bottom right.', hi: 'Har cell par ek nishaan: 1 → daayen, 2 → baayen, 3 → neeche, 4 → upar. Nishaan badalne ka kharcha 1 (har cell ek baar). Sabse kam kharcha return karo taaki nishaan follow karke upar baayen se neeche daayen pahunchein.', sig: 'turn_signs(grid)', one: true,
    sol: c`from collections import deque

def turn_signs(grid):
    rows, cols = len(grid), len(grid[0])
    done, queue = set(), deque([(0, 0, 0)])
    while queue:
        r, c, d = queue.popleft()
        if (r, c) == (rows - 1, cols - 1):
            return d
        if (r, c) in done:
            continue
        done.add((r, c))
        for sign, a, b in ((1, r, c + 1), (2, r, c - 1), (3, r + 1, c), (4, r - 1, c)):
            if 0 <= a < rows and 0 <= b < cols and (a, b) not in done:
                if grid[r][c] == sign:
                    queue.appendleft((a, b, d))
                else:
                    queue.append((a, b, d + 1))`, ref: c`def turn_signs(grid):
    R, C = len(grid), len(grid[0])
    d = {(0, 0): 0}
    for _ in range(R * C):
        for (r, c), x in list(d.items()):
            for s, a, b in ((1, r, c + 1), (2, r, c - 1), (3, r + 1, c), (4, r - 1, c)):
                if 0 <= a < R and 0 <= b < C:
                    d[a, b] = min(d.get((a, b), 999), x + (grid[r][c] != s))
    return d[R - 1, C - 1]`, gen: '(lambda r, k: [[R.randint(1, 4) for _ in range(k)] for _ in range(r)])(R.randint(1, 4), R.randint(1, 4))', ex: ['turn_signs([[1, 4, 4], [3, 4, 1], [2, 2, 1], [2, 4, 2]]) == 4', 'turn_signs([[1, 3], [2, 2], [2, 3]]) == 1'] }),

  h('Practice: more state', 'Practice: bada state'),
  fn({ en: '`flights[i] = [from, to, price]`. Return the cheapest price from `s` to `t` with at most `k` stops in between, or -1.', hi: '`flights[i] = [from, to, price]`. `s` se `t` tak beech mein zyada se zyada `k` stops ke saath sabse sasta daam ya -1 return karo.', sig: 'cheapest_flight(n, flights, s, t, k)',
    sol: c`def cheapest_flight(n, flights, s, t, k):
    INF = float("inf")
    price = [INF] * n
    price[s] = 0
    for _ in range(k + 1):                    # after round i: best prices with at most i flights
        new = price[:]
        for u, v, w in flights:
            if price[u] + w < new[v]:         # the old list: at most one more flight per round
                new[v] = price[u] + w
        price = new
    return price[t] if price[t] < INF else -1`, ref: c`def cheapest_flight(n, flights, s, t, k):
    best = [float("inf")]
    def go(u, cost, left):
        if u == t:
            best[0] = min(best[0], cost)
        if left:
            for a, b, w in flights:
                if a == u:
                    go(b, cost + w, left - 1)
    go(s, 0, k + 1)
    return best[0] if best[0] < float("inf") else -1`, gen: '(lambda g: (*g, *R.sample(range(g[0]), 2), R.randint(0, 3)))(rand_graph(R, n=R.randint(2, 5), weighted=True, directed=True))', ex: ['cheapest_flight(3, [[2, 0, 7], [1, 0, 4], [0, 1, 8]], 2, 0, 2) == 7', 'cheapest_flight(2, [[0, 1, 9]], 1, 0, 3) == -1'] }),
  fn({ en: 'Undirected toll roads `[u, v, toll]`. You own `coupons` coupons; each halves (rounded down) the toll of one road, at most one per road used. Return the smallest cost from city 0 to n − 1, or -1.', hi: 'Undirected toll roads `[u, v, toll]`. Tumhare paas `coupons` coupons; har ek kisi road ka toll aadha (neeche round) karta hai, ek road par ek hi. City 0 se n − 1 tak sabse kam kharcha ya -1 return karo.', sig: 'toll_with_coupons(n, roads, coupons)',
    sol: c`import heapq

def toll_with_coupons(n, roads, coupons):
    adj = [[] for _ in range(n)]
    for u, v, w in roads:
        adj[u].append((v, w))
        adj[v].append((u, w))
    done, heap = set(), [(0, 0, coupons)]
    while heap:
        cost, u, left = heapq.heappop(heap)
        if u == n - 1:
            return cost
        if (u, left) in done:
            continue
        done.add((u, left))
        for v, w in adj[u]:
            heapq.heappush(heap, (cost + w, v, left))
            if left:
                heapq.heappush(heap, (cost + w // 2, v, left - 1))
    return -1`, ref: c`def toll_with_coupons(n, roads, coupons):
    INF = 10 ** 9
    d = [[0] * (coupons + 1)] + [[INF] * (coupons + 1) for _ in range(n - 1)]
    for _ in range(n * (coupons + 1)):
        for a, b, w in roads:
            for u, v in ((a, b), (b, a)):
                for k in range(coupons + 1):
                    d[v][k] = min(d[v][k], d[u][k] + w)
                    if k:
                        d[v][k] = min(d[v][k], d[u][k - 1] + w // 2)
    return min(d[-1]) if min(d[-1]) < INF else -1`, gen: '(lambda g: (*g, R.randint(0, 3)))(rand_graph(R, weighted=True, whi=20))', ex: ['toll_with_coupons(3, [[0, 2, 10], [1, 2, 17], [0, 1, 17]], 1) == 5', 'toll_with_coupons(6, [[0, 5, 4], [3, 4, 14]], 0) == 4'] }),
  fn({ en: 'Roads `[u, v, minutes]` (undirected, maybe parallel); entering or starting in city i costs `fee[i]`. Return the smallest total fee for a trip from 0 to n − 1 in at most `limit` minutes, or -1.', hi: 'Roads `[u, v, minutes]` (undirected, shayad parallel); shehar i mein jaane ya shuru karne ki fees `fee[i]`. 0 se n − 1 tak zyada se zyada `limit` minutes mein trip ki sabse kam kul fees ya -1 return karo.', sig: 'cheapest_in_time(limit, roads, fee)',
    sol: c`import heapq

def cheapest_in_time(limit, roads, fee):
    n = len(fee)
    adj = [[] for _ in range(n)]
    for u, v, w in roads:
        adj[u].append((v, w))
        adj[v].append((u, w))
    fastest, heap = [float("inf")] * n, [(fee[0], 0, 0)]
    while heap:
        cost, time, u = heapq.heappop(heap)
        if u == n - 1:
            return cost
        if time >= fastest[u]:                # we were here before, cheaper AND not slower
            continue
        fastest[u] = time
        for v, w in adj[u]:
            if time + w <= limit:
                heapq.heappush(heap, (cost + fee[v], time + w, v))
    return -1`, ref: c`def cheapest_in_time(limit, roads, fee):
    n, INF = len(fee), 10 ** 9
    best = [[INF] * n for _ in range(limit + 1)]
    best[0][0] = fee[0]
    for t in range(1, limit + 1):
        for a, b, w in roads:
            for u, v in ((a, b), (b, a)):
                if w <= t:
                    best[t][v] = min(best[t][v], best[t - w][u] + fee[v])
    r = min(row[-1] for row in best)
    return r if r < INF else -1`, gen: '(lambda g: (R.randint(1, 25), g[1], rand_list(R, g[0], 1, 9)))(rand_graph(R, n=R.randint(2, 6), weighted=True))', ex: ['cheapest_in_time(7, [[0, 5, 7], [1, 3, 1]], [5, 1, 9, 3, 2, 1]) == 6', 'cheapest_in_time(6, [[1, 2, 2]], [6, 1, 1]) == -1'] }),
  fn({ en: 'Undirected graph (vertices 1 … n, connected), every edge takes `time` minutes. All lights show green for `change` minutes, then red for `change` minutes, and so on; you can leave a vertex only at green (and must then leave at once). Return the **second smallest** (strictly larger) time to get from 1 to n.', hi: 'Undirected graph (vertices 1 … n, connected), har edge `time` minutes. Saari lights `change` minutes green, phir `change` minutes red, aur aise hi; vertex se sirf green par nikal sakte ho (aur tab turant nikalna hoga). 1 se n tak ka **doosra sabse chhota** (sach mein bada) time return karo.', sig: 'second_best_time(n, edges, time, change)',
    sol: c`from collections import deque

def second_best_time(n, edges, time, change):
    adj = [[] for _ in range(n + 1)]
    for u, v in edges:
        adj[u].append(v)
        adj[v].append(u)
    first, second = [None] * (n + 1), [None] * (n + 1)      # two smallest different numbers of edges
    first[1], queue = 0, deque([(1, 0)])
    while queue:
        u, k = queue.popleft()
        for v in adj[u]:
            if first[v] is None:
                first[v] = k + 1
                queue.append((v, k + 1))
            elif second[v] is None and k + 1 > first[v]:
                second[v] = k + 1
                queue.append((v, k + 1))
    clock = 0
    for _ in range(second[n]):
        if clock // change % 2:                              # red: wait for the next green
            clock = (clock // change + 1) * change
        clock += time
    return clock`, ref: c`def second_best_time(n, edges, time, change):
    level, k, hits = {1}, 0, []
    while len(hits) < 2:
        level = {v for u in level for a, b in edges for v in ((b,) if a == u else (a,) if b == u else ())}
        k += 1
        if n in level:
            hits.append(k)
    t = 0
    for _ in range(hits[1]):
        while (t // change) % 2:
            t += 1
        t += time
    return t`, gen: '(lambda g: (g[0], [[u + 1, v + 1] for u, v in g[1]], R.randint(1, 5), R.randint(1, 7)))(rand_graph(R, n=R.randint(2, 6), connected=True))', ex: ['second_best_time(5, [[2, 3], [3, 5], [1, 2], [3, 4]], 2, 5) == 14', 'second_best_time(3, [[1, 3], [1, 2]], 1, 3) == 3'] }),
  fn({ en: 'On each edge `[u, v, k]` lie k extra small nodes in a row. You start at 0 and can make at most `moves` moves (one per small edge). How many nodes (old and small) can you reach?', hi: 'Har edge `[u, v, k]` par k chhote extra nodes ek line mein hain. 0 se shuru, zyada se zyada `moves` moves (har chhoti edge par ek). Kitne nodes (purane aur chhote) tak pahunch sakte ho?', sig: 'reach_with_moves(edges, moves, n)',
    sol: c`import heapq

def reach_with_moves(edges, moves, n):
    adj = [[] for _ in range(n)]
    for u, v, k in edges:
        adj[u].append((v, k + 1))
        adj[v].append((u, k + 1))
    dist, heap = {}, [(0, 0)]
    while heap:
        d, u = heapq.heappop(heap)
        if u in dist or d > moves:
            continue
        dist[u] = d
        for v, w in adj[u]:
            heapq.heappush(heap, (d + w, v))
    total = len(dist)
    for u, v, k in edges:                     # how far do we get into the edge from both ends?
        total += min(k, max(0, moves - dist.get(u, moves)) + max(0, moves - dist.get(v, moves)))
    return total`, ref: c`def reach_with_moves(edges, moves, n):
    e = []
    for i, (u, v, k) in enumerate(edges):
        way = [u] + [(i, j) for j in range(k)] + [v]
        e += zip(way, way[1:])
    seen, level = {0}, {0}
    for _ in range(moves):
        level = {y for a, b in e for x, y in ((a, b), (b, a)) if x in level} - seen
        seen |= level
    return len(seen)`, gen: '(lambda g: (g[1], R.randint(0, 9), g[0]))(rand_graph(R, nmax=5, weighted=True, wlo=0, whi=4))', ex: ['reach_with_moves([[1, 2, 4], [0, 1, 2], [0, 2, 4]], 7, 3) == 13', 'reach_with_moves([[0, 3, 2], [0, 1, 4]], 9, 4) == 9'] }),
  fn({ en: 'A ball rolls until it hits a wall (1) or the border, then may change its direction. Return the smallest number of cells it rolls over (start not counted) until it **stops** at `goal`, or -1.', hi: 'Gend deewar (1) ya border tak ludhakti hai, phir direction badal sakti hai. `goal` par **rukne** tak kam se kam kitne cells par ludhakti hai (start nahi gina), ya -1, return karo.', sig: 'rolling_distance(maze, start, goal)',
    sol: c`import heapq

def rolling_distance(maze, start, goal):
    rows, cols = len(maze), len(maze[0])
    done, heap = set(), [(0, *start)]
    while heap:
        d, r, c = heapq.heappop(heap)
        if [r, c] == goal:
            return d
        if (r, c) in done:
            continue
        done.add((r, c))
        for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            a, b, k = r, c, 0
            while 0 <= a + dr < rows and 0 <= b + dc < cols and not maze[a + dr][b + dc]:
                a, b, k = a + dr, b + dc, k + 1
            if (a, b) not in done:
                heapq.heappush(heap, (d + k, a, b))
    return -1`, ref: c`def rolling_distance(maze, start, goal):
    R, C = len(maze), len(maze[0])
    d = {tuple(start): 0}
    for _ in range(R * C):
        for (r, c), x in list(d.items()):
            for i, j in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                a, b, k = r, c, 0
                while 0 <= a + i < R and 0 <= b + j < C and maze[a + i][b + j] == 0:
                    a, b, k = a + i, b + j, k + 1
                d[a, b] = min(d.get((a, b), 10 ** 9), x + k)
    return d.get(tuple(goal), -1)`, gen: '(lambda g: (lambda free: (g, R.choice(free), R.choice(free)))([[r, c] for r, row in enumerate(g) for c, x in enumerate(row) if not x]))((lambda r, k: [[0 if (i, j) == (0, 0) else R.choice([0, 0, 1]) for j in range(k)] for i in range(r)])(R.randint(1, 5), R.randint(1, 5)))', ex: ['rolling_distance([[0, 0, 0, 0], [0, 1, 0, 0]], [0, 3], [1, 2]) == 2', 'rolling_distance([[0], [0]], [0, 0], [0, 0]) == 0'] }),

  h('Practice: waiting and doors', 'Practice: intezaar aur darwaze'),
  fn({ en: 'You may start to move **into** room (r, c) only from second `opens[r][c]` on; a move to a neighbouring room takes 1 second. You are in room (0, 0) at time 0. Return the smallest time to reach the last room.', hi: 'Room (r, c) **mein** jaana second `opens[r][c]` se hi shuru kar sakte ho; padosi room tak move 1 second. Time 0 par room (0, 0) mein ho. Aakhri room tak ka sabse kam time return karo.', sig: 'room_time(opens)', one: true,
    sol: c`import heapq

def room_time(opens):
    rows, cols = len(opens), len(opens[0])
    done, heap = set(), [(0, 0, 0)]
    while heap:
        t, r, c = heapq.heappop(heap)
        if (r, c) == (rows - 1, cols - 1):
            return t
        if (r, c) in done:
            continue
        done.add((r, c))
        for a, b in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):
            if 0 <= a < rows and 0 <= b < cols:
                heapq.heappush(heap, (max(t, opens[a][b]) + 1, a, b))      # wait at the door if necessary`, ref: c`def room_time(opens):
    R, C = len(opens), len(opens[0])
    d = {(0, 0): 0}
    for _ in range(R * C):
        for (r, c), t in list(d.items()):
            for a, b in ((r+1,c),(r-1,c),(r,c+1),(r,c-1)):
                if 0 <= a < R and 0 <= b < C:
                    d[a, b] = min(d.get((a, b), 10 ** 9), max(t, opens[a][b]) + 1)
    return d[R - 1, C - 1]`, gen: '(lambda r, k: [[R.randint(0, 9) for _ in range(k)] for _ in range(r)])(R.randint(1, 4), R.randint(1, 4))', ex: ['room_time([[4, 9, 5], [7, 6, 4], [3, 9, 1], [0, 4, 5]]) == 12', 'room_time([[2, 0], [8, 4], [0, 9]]) == 10'] }),
  fn({ en: 'As before, but your moves take 1, 2, 1, 2, … seconds in turn. (What else belongs to the state?)', hi: 'Pehle jaisa, par tumhare moves baari-baari 1, 2, 1, 2, … seconds lete hain. (State mein aur kya aata hai?)', sig: 'room_time_slow(opens)', one: true,
    sol: c`import heapq

def room_time_slow(opens):
    rows, cols = len(opens), len(opens[0])
    done, heap = set(), [(0, 0, 0)]
    while heap:
        t, r, c = heapq.heappop(heap)
        if (r, c) == (rows - 1, cols - 1):
            return t
        if (r, c) in done:
            continue
        done.add((r, c))
        cost = 1 + (r + c) % 2            # like a chess board: the parity of the cell tells the parity of the move
        for a, b in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):
            if 0 <= a < rows and 0 <= b < cols:
                heapq.heappush(heap, (max(t, opens[a][b]) + cost, a, b))`, ref: c`def room_time_slow(opens):
    R, C = len(opens), len(opens[0])
    d = {(0, 0, 0): 0}
    for _ in range(2 * R * C):
        for (r, c, k), t in list(d.items()):
            for a, b in ((r+1,c),(r-1,c),(r,c+1),(r,c-1)):
                if 0 <= a < R and 0 <= b < C:
                    q = (a, b, 1 - k)
                    d[q] = min(d.get(q, 10 ** 9), max(t, opens[a][b]) + 1 + k)
    return min(d.get((R - 1, C - 1, k), 10 ** 9) for k in (0, 1))`, gen: '(lambda r, k: [[R.randint(0, 9) for _ in range(k)] for _ in range(r)])(R.randint(1, 4), R.randint(1, 4))', ex: ['room_time_slow([[2, 7, 0], [5, 8, 8], [7, 3, 9], [7, 6, 1]]) == 13', 'room_time_slow([[8, 7], [6, 9], [1, 3]]) == 10'] }),
  fn({ en: 'You are at (0, 0) at time 0 and **must** move to a neighbouring cell each second (going back is allowed). Cell (r, c) may be entered only at time ≥ `grid[r][c]`. Return the smallest time to get to the bottom right, or -1. (`grid[0][0] = 0`. Going to and fro costs 2 seconds each time: watch even and odd.)', hi: 'Time 0 par (0, 0) par ho aur har second padosi cell par jaana **zaroori** hai (wapas jaana allowed). Cell (r, c) mein sirf time ≥ `grid[r][c]` par ja sakte ho. Neeche daayen tak sabse kam time ya -1 return karo. (`grid[0][0] = 0`. Aana-jaana har baar 2 seconds: even aur odd dekho.)', sig: 'restless_walk(grid)', one: true,
    sol: c`import heapq

def restless_walk(grid):
    rows, cols = len(grid), len(grid[0])
    if rows * cols == 1:
        return 0
    first = [grid[r][c] for r, c in ((0, 1), (1, 0)) if r < rows and c < cols]
    if min(first) > 1:
        return -1                                    # we can't make the very first step
    done, heap = set(), [(0, 0, 0)]
    while heap:
        t, r, c = heapq.heappop(heap)
        if (r, c) == (rows - 1, cols - 1):
            return t
        if (r, c) in done:
            continue
        done.add((r, c))
        for a, b in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):
            if 0 <= a < rows and 0 <= b < cols:
                wait = max(0, grid[a][b] - t - 1)
                heapq.heappush(heap, (t + 1 + wait + wait % 2, a, b))     # to and fro: an even number of seconds`, ref: c`def restless_walk(grid):
    R, C = len(grid), len(grid[0])
    level = {(0, 0)}
    for t in range(80):
        if (R - 1, C - 1) in level:
            return t
        level = {(a, b) for r, c in level for a, b in ((r+1,c),(r-1,c),(r,c+1),(r,c-1)) if 0 <= a < R and 0 <= b < C and grid[a][b] <= t + 1}
    return -1`, gen: '(lambda r, k: [[0 if i == j == 0 else R.randint(0, 12) if i + j > 1 else R.randint(0, 2) for j in range(k)] for i in range(r)])(R.randint(1, 4), R.randint(1, 4))', ex: ['restless_walk([[0, 0, 10, 7], [2, 12, 1, 7], [8, 3, 7, 8]]) == 11', 'restless_walk([[0, 2, 12], [1, 11, 0]]) == 13'] }),
  fn({ en: 'Undirected edges `[u, v, minutes]`; vertex i vanishes at time `gone[i]` and can be entered only **before**. Return the list of the smallest times to reach each vertex from 0 (-1 if impossible).', hi: 'Undirected edges `[u, v, minutes]`; vertex i time `gone[i]` par gayab ho jaata hai, usse **pehle** hi ja sakte ho. 0 se har vertex tak ke sabse kam times ki list return karo (asambhav ho to -1).', sig: 'before_it_vanishes(n, edges, gone)',
    sol: c`import heapq

def before_it_vanishes(n, edges, gone):
    adj = [[] for _ in range(n)]
    for u, v, w in edges:
        adj[u].append((v, w))
        adj[v].append((u, w))
    dist, heap = [-1] * n, [(0, 0)]
    while heap:
        d, u = heapq.heappop(heap)
        if dist[u] != -1 or d >= gone[u]:
            continue
        dist[u] = d
        for v, w in adj[u]:
            if dist[v] == -1:
                heapq.heappush(heap, (d + w, v))
    return dist`, ref: c`def before_it_vanishes(n, edges, gone):
    INF = 10 ** 9
    d = [0] + [INF] * (n - 1)
    for _ in range(n):
        for a, b, w in edges:
            for u, v in ((a, b), (b, a)):
                if d[u] + w < min(d[v], gone[v]):
                    d[v] = d[u] + w
    return [x if x < INF else -1 for x in d]`, gen: '(lambda g: (*g, rand_list(R, g[0], 1, 20)))(rand_graph(R, weighted=True))', ex: ['before_it_vanishes(3, [[0, 1, 5], [0, 2, 1]], [4, 2, 20]) == [0, -1, 1]', 'before_it_vanishes(3, [], [9, 8, 20]) == [0, -1, -1]'] }),
  fn({ en: 'Directed edges `[u, v, start, end]`: usable if you depart at a whole time t with start ≤ t ≤ end; you arrive at t + 1. You may wait anywhere. Return the smallest arrival time at n − 1 (start: vertex 0, time 0), or -1.', hi: 'Directed edges `[u, v, start, end]`: tab use ho sakti hai jab poore time t par niklo, start ≤ t ≤ end; t + 1 par pahunchte ho. Kahin bhi ruk sakte ho. n − 1 par pahunchne ka sabse kam time (start: vertex 0, time 0) ya -1 return karo.', sig: 'timed_edges(n, edges)',
    sol: c`import heapq

def timed_edges(n, edges):
    adj = [[] for _ in range(n)]
    for u, v, a, b in edges:
        adj[u].append((v, a, b))
    done, heap = set(), [(0, 0)]
    while heap:
        t, u = heapq.heappop(heap)
        if u == n - 1:
            return t
        if u in done:
            continue
        done.add(u)
        for v, a, b in adj[u]:
            if t <= b:
                heapq.heappush(heap, (max(t, a) + 1, v))
    return -1`, ref: c`def timed_edges(n, edges):
    here = {0}
    for t in range(60):
        if n - 1 in here:
            return t
        here = here | {v for u, v, a, b in edges if u in here and a <= t <= b}
    return -1`, gen: '(lambda n: (n, [(lambda q, a: [*q, a, a + R.randint(0, 6)])(R.sample(range(n), 2), R.randint(0, 9)) for _ in range(R.randint(1, 8))]))(R.randint(2, 5))', ex: ['timed_edges(3, [[0, 2, 3, 6], [0, 2, 3, 8], [1, 2, 1, 7]]) == 4', 'timed_edges(3, [[0, 2, 8, 9], [1, 0, 3, 8]]) == 9'] }),

  h('Practice: counting and combining', 'Practice: ginna aur jodna'),
  fn({ en: 'Undirected connected graph, edges `[u, v, minutes]`, minutes ≥ 1. In how many ways can you get from 0 to n − 1 in the shortest time? (mod 10⁹ + 7)', hi: 'Undirected connected graph, edges `[u, v, minutes]`, minutes ≥ 1. 0 se n − 1 tak sabse kam time mein kitne tareekon se ja sakte ho? (mod 10⁹ + 7)', sig: 'count_fastest_ways(n, roads)',
    sol: c`import heapq

def count_fastest_ways(n, roads):
    adj = [[] for _ in range(n)]
    for u, v, w in roads:
        adj[u].append((v, w))
        adj[v].append((u, w))
    dist, ways, done = [float("inf")] * n, [0] * n, set()
    dist[0], ways[0], heap = 0, 1, [(0, 0)]
    while heap:
        d, u = heapq.heappop(heap)
        if u in done:
            continue
        done.add(u)
        for v, w in adj[u]:
            if d + w < dist[v]:
                dist[v], ways[v] = d + w, ways[u]         # a better way: forget the old ones
                heapq.heappush(heap, (d + w, v))
            elif d + w == dist[v]:
                ways[v] += ways[u]                        # equally good ways are added
    return ways[-1] % (10 ** 9 + 7)`, ref: c`def count_fastest_ways(n, roads):
    if n == 1:
        return 1
    found = {}
    def go(u, cost, seen):
        if u == n - 1:
            found[cost] = found.get(cost, 0) + 1
            return
        for a, b, w in roads:
            for x, y in ((a, b), (b, a)):
                if x == u and y not in seen:
                    go(y, cost + w, seen | {y})
    go(0, 0, {0})
    return found[min(found)]`, gen: 'rand_graph(R, nmax=6, weighted=True, whi=3, connected=True)', ex: ['count_fastest_ways(4, [[0, 3, 2], [1, 3, 2], [1, 2, 3], [0, 1, 2]]) == 1', 'count_fastest_ways(3, [[0, 1, 1], [1, 2, 1], [0, 2, 2]]) == 2'] }),
  fn({ en: 'Undirected connected graph (vertices 1 … n, weights ≥ 1). Let D(x) be the shortest distance from x to n. Count the paths from 1 to n on which D gets strictly **smaller** at every step (mod 10⁹ + 7).', hi: 'Undirected connected graph (vertices 1 … n, weights ≥ 1). D(x) = x se n tak shortest distance. 1 se n tak ke wo paths gino jin par D har step par sach mein **ghatta** hai (mod 10⁹ + 7).', sig: 'downhill_paths(n, edges)',
    sol: c`import heapq

def downhill_paths(n, edges):
    adj = [[] for _ in range(n + 1)]
    for u, v, w in edges:
        adj[u].append((v, w))
        adj[v].append((u, w))
    dist, heap, ways = {}, [(0, n)], {n: 1}
    while heap:                                       # Dijkstra from the goal finishes in growing distance
        d, u = heapq.heappop(heap)
        if u in dist:
            continue
        dist[u] = d
        if u != n:
            ways[u] = sum(ways[v] for v, _ in adj[u] if dist.get(v, d) < d)
        for v, w in adj[u]:
            if v not in dist:
                heapq.heappush(heap, (d + w, v))
    return ways[1] % (10 ** 9 + 7)`, ref: c`def downhill_paths(n, edges):
    INF = 10 ** 9
    d = {v: INF for v in range(1, n + 1)}
    d[n] = 0
    for _ in range(n):
        for u, v, w in edges:
            d[u] = min(d[u], d[v] + w)
            d[v] = min(d[v], d[u] + w)
    def go(u):
        if u == n:
            return 1
        return sum(go(y) for a, b, _ in edges for x, y in ((a, b), (b, a)) if x == u and d[y] < d[u])
    return go(1) % (10 ** 9 + 7)`, gen: '(lambda g: (g[0], [[u + 1, v + 1, w] for u, v, w in g[1]]))(rand_graph(R, nmax=6, weighted=True, whi=4, connected=True))', ex: ['downhill_paths(5, [[1, 4, 1], [1, 3, 1], [1, 2, 2], [2, 5, 2]]) == 1', 'downhill_paths(3, [[1, 3, 4], [1, 2, 3], [2, 3, 3]]) == 2'] }),
  fn({ en: 'Undirected graph, edges `[u, v, w]`, w ≥ 1. Return for each edge whether it lies on **some** shortest path from 0 to n − 1 (all False if there is no path).', hi: 'Undirected graph, edges `[u, v, w]`, w ≥ 1. Har edge ke liye return karo kya wo 0 se n − 1 ke **kisi** shortest path par hai (path na ho to sab False).', sig: 'useful_edges(n, edges)',
    sol: c`import heapq

def useful_edges(n, edges):
    adj = [[] for _ in range(n)]
    for u, v, w in edges:
        adj[u].append((v, w))
        adj[v].append((u, w))

    def distances(s):
        dist, heap = [float("inf")] * n, [(0, s)]
        done = set()
        while heap:
            d, u = heapq.heappop(heap)
            if u not in done:
                done.add(u)
                dist[u] = d
                for v, w in adj[u]:
                    heapq.heappush(heap, (d + w, v))
        return dist

    a, b = distances(0), distances(n - 1)
    best = a[n - 1]
    if best == float("inf"):
        return [False] * len(edges)
    return [min(a[u] + w + b[v], a[v] + w + b[u]) == best for u, v, w in edges]`, ref: c`def useful_edges(n, edges):
    best, on = [10 ** 9], [set()]
    def go(u, cost, seen, used):
        if u == n - 1:
            if cost < best[0]:
                best[0], on[0] = cost, set()
            if cost == best[0]:
                on[0] |= used
            return
        for i, (a, b, w) in enumerate(edges):
            for x, y in ((a, b), (b, a)):
                if x == u and y not in seen:
                    go(y, cost + w, seen | {y}, used | {i})
    go(0, 0, {0}, set())
    return [i in on[0] for i in range(len(edges))]`, gen: 'rand_graph(R, n=R.randint(2, 6), weighted=True, whi=4)', ex: ['useful_edges(4, [[0, 1, 3], [0, 2, 4]]) == [False, False]', 'useful_edges(3, [[1, 2, 3]]) == [False]'] }),
  fn({ en: 'Directed graph. Choose edges of the smallest total weight so that `t` can be reached from **both** a and b. Return this weight or -1. (The two ways meet at some x and go on together: three Dijkstras.)', hi: 'Directed graph. Sabse kam kul weight ki edges chuno ki **a aur b dono** se `t` tak pahunch sakein. Ye weight ya -1 return karo. (Do raaste kisi x par milte hain aur saath chalte hain: teen Dijkstra.)', sig: 'joint_way(n, edges, a, b, t)',
    sol: c`import heapq

def joint_way(n, edges, a, b, t):
    out, back = [[] for _ in range(n)], [[] for _ in range(n)]
    for u, v, w in edges:
        out[u].append((v, w))
        back[v].append((u, w))

    def distances(adj, s):
        dist, heap = {}, [(0, s)]
        while heap:
            d, u = heapq.heappop(heap)
            if u not in dist:
                dist[u] = d
                for v, w in adj[u]:
                    heapq.heappush(heap, (d + w, v))
        return dist

    da, db, dt = distances(out, a), distances(out, b), distances(back, t)
    return min((da[x] + db[x] + dt[x] for x in range(n) if x in da and x in db and x in dt), default=-1)`, ref: c`def joint_way(n, edges, a, b, t):
    from itertools import combinations
    best = -1
    def ok(es, s):
        seen, todo = {s}, [s]
        for u in todo:
            for x, y, _ in es:
                if x == u and y not in seen:
                    seen.add(y)
                    todo.append(y)
        return t in seen
    for k in range(len(edges) + 1):
        for es in combinations(edges, k):
            w = sum(e[2] for e in es)
            if (best == -1 or w < best) and ok(es, a) and ok(es, b):
                best = w
    return best`, n: 30, gen: '(lambda g: (*g, *R.sample(range(g[0]), 3)))(rand_graph(R, n=R.randint(3, 5), m=R.randint(2, 7), weighted=True, directed=True))', ex: ['joint_way(3, [[0, 1, 2], [1, 2, 7], [2, 1, 4]], 2, 0, 1) == 6', 'joint_way(3, [[0, 2, 5], [2, 1, 4]], 0, 2, 1) == 9'] }),
  fn({ en: 'City i (1 … n) sells apples for `price[i - 1]`. Roads `[a, b, cost]` (undirected). From each city: drive to some city, buy one apple, drive back; the way back costs k times as much per road. Return the smallest total cost for each home city. One Dijkstra with **all** cities as starts is enough.', hi: 'Shehar i (1 … n) `price[i - 1]` mein apple bechta hai. Roads `[a, b, cost]` (undirected). Har shehar se: kisi shehar jao, ek apple lo, wapas aao; wapasi mein har road k guna mehngi. Har home city ke liye sabse kam kul kharcha return karo. **Saare** shehron se shuru ek Dijkstra kaafi hai.', sig: 'apple_trips(n, roads, price, k)',
    sol: c`import heapq

def apple_trips(n, roads, price, k):
    adj = [[] for _ in range(n)]
    for a, b, w in roads:
        adj[a - 1].append((b - 1, w * (k + 1)))        # there and back over the same road
        adj[b - 1].append((a - 1, w * (k + 1)))
    best, heap = [None] * n, [(x, i) for i, x in enumerate(price)]
    heapq.heapify(heap)
    while heap:
        d, u = heapq.heappop(heap)
        if best[u] is None:
            best[u] = d
            for v, w in adj[u]:
                if best[v] is None:
                    heapq.heappush(heap, (d + w, v))
    return best`, ref: c`def apple_trips(n, roads, price, k):
    d = price[:]
    for _ in range(n):
        for a, b, w in roads:
            d[a - 1] = min(d[a - 1], d[b - 1] + w * (k + 1))
            d[b - 1] = min(d[b - 1], d[a - 1] + w * (k + 1))
    return d`, gen: '(lambda g: (g[0], [[u + 1, v + 1, w] for u, v, w in g[1]], rand_list(R, g[0], 1, 60), R.randint(1, 3)))(rand_graph(R, weighted=True))', ex: ['apple_trips(4, [[1, 4, 4]], [51, 58, 5, 9], 1) == [17, 58, 5, 9]', 'apple_trips(2, [], [48, 55], 2) == [48, 55]'] }),
  fn({ en: 'In the plane a step from (x, y) to (a, b) costs |x − a| + |y − b|. Special one-way roads `[x1, y1, x2, y2, cost]` may be used any number of times. Return the smallest cost from `start` to `target`. Vertices: only the start, the target and the ends of the special roads.', hi: 'Plane mein (x, y) se (a, b) tak step ka kharcha |x − a| + |y − b|. Special one-way roads `[x1, y1, x2, y2, cost]` kitni bhi baar le sakte ho. `start` se `target` tak sabse kam kharcha return karo. Vertices: sirf start, target aur special roads ke ant.', sig: 'special_roads(start, target, roads)',
    sol: c`import heapq

def special_roads(start, target, roads):
    start, target = tuple(start), tuple(target)
    done, heap = set(), [(0, start)]
    while heap:
        d, (x, y) = heapq.heappop(heap)
        if (x, y) == target:
            return d
        if (x, y) in done:
            continue
        done.add((x, y))
        heapq.heappush(heap, (d + abs(x - target[0]) + abs(y - target[1]), target))
        for a, b, p, q, w in roads:                   # walk to the entrance, then use the road
            heapq.heappush(heap, (d + abs(x - a) + abs(y - b) + w, (p, q)))`, ref: c`def special_roads(start, target, roads):
    pts = [tuple(start), tuple(target)] + [tuple(r[2:4]) for r in roads]
    d = {q: abs(q[0] - start[0]) + abs(q[1] - start[1]) for q in pts}
    for _ in pts:
        for a, b, p, q, w in roads:
            for x, y in pts:
                d[p, q] = min(d[p, q], d[x, y] + abs(x - a) + abs(y - b) + w)
        for x, y in pts:
            for s, t in pts:
                d[x, y] = min(d[x, y], d[s, t] + abs(s - x) + abs(t - y))
    return d[tuple(target)]`, gen: '([R.randint(0, 4), R.randint(0, 4)], [R.randint(5, 12), R.randint(5, 12)], [[R.randint(0, 12), R.randint(0, 12), R.randint(0, 12), R.randint(0, 12), R.randint(1, 5)] for _ in range(R.randint(0, 4))])', ex: ['special_roads([4, 1], [7, 5], [[7, 0, 1, 2, 3], [7, 10, 4, 1, 1]]) == 7', 'special_roads([4, 2], [12, 11], []) == 17'] }),
);
