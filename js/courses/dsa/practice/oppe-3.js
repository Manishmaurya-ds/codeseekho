// DSA › Exam practice › Set 3: graphs. Original problems for CodeSeekho.
import { c, p, h, tip, warn, quiz, mcq, out, fn, cls, prog, lesson } from '../kit.js';

const WG = (n = 7, hi = 9) => `rand_graph(R, R.randint(1, ${n}), R.randint(0, ${2 * n}), weighted=True, wlo=1, whi=${hi})`;

export default lesson('oppe-3', 'Exam set 3: graphs', 'Exam set 3: graphs',
  p(`Weeks 4 and 5: BFS, DFS, topological order, shortest paths, minimum spanning trees. In exams graphs come in many forms: adjacency list (dict or list of lists), adjacency matrix, or edge list. **First step always: bring it into the form you like.**

| The question says | You use |
|---|---|
| fewest steps, all edges equal | BFS |
| can I reach …, how many groups | BFS or DFS |
| "must be done before" | topological order |
| cheapest way, weights ≥ 0 | Dijkstra |
| negative weights | Bellman–Ford |
| all pairs, n ≤ 200 | Floyd–Warshall |
| connect everything cheaply | Kruskal or Prim |`,
    `Week 4 aur 5: BFS, DFS, topological order, shortest paths, minimum spanning trees. Exam mein graphs kai roop mein aate hain: adjacency list (dict ya lists ki list), adjacency matrix, ya edge list. **Pehla kadam hamesha: use apne pasand ke roop mein laao.**

| Sawaal kehta hai | Tum use karo |
|---|---|
| sabse kam kadam, saare edges barabar | BFS |
| kya pahunch sakta hoon, kitne groups | BFS ya DFS |
| "pehle hona zaroori" | topological order |
| sabse sasta raasta, weights ≥ 0 | Dijkstra |
| negative weights | Bellman–Ford |
| saare pairs, n ≤ 200 | Floyd–Warshall |
| sab ko saste mein jodo | Kruskal ya Prim |`),
  quiz(
    mcq('A graph with 6 vertices is a tree. How many edges?', '6 vertices ka graph tree hai. Kitne edges?', ['5', '6', '7', '15'], 0, 'n − 1.', 'n − 1.'),
    mcq('BFS from A in a graph with weights 1, 1, 10. Does it give the cheapest way?', 'Weights 1, 1, 10 wale graph mein A se BFS. Kya sabse sasta raasta deta hai?', [['No, only the fewest edges', 'Nahi, sirf sabse kam edges'], ['Yes', 'Haan'], ['Only for trees', 'Sirf trees ke liye']], 0, 'BFS doesn\'t look at weights.', 'BFS weights nahi dekhta.'),
    mcq('Dijkstra has just taken vertex v out of the heap for the first time. Its distance is …', 'Dijkstra ne vertex v pehli baar heap se nikaala. Uski distance …', [['final (weights ≥ 0)', 'pakki (weights ≥ 0)'], ['maybe still too large', 'shayad abhi zyada hai'], ['always 0', 'hamesha 0']], 0, 'Every other way is at least as long already.', 'Har doosra raasta pehle hi utna lamba hai.'),
  ),

  h('Part A: forms of a graph', 'Part A: graph ke roop'),
  fn({ en: 'Given an adjacency **matrix** of 0/1 (directed). Return a dict vertex → sorted list of the vertices it points to.', hi: '0/1 ka adjacency **matrix** (directed). Dict vertex → jin vertices ko wo point karta hai unki sorted list return karo.', sig: 'matrix_to_dict(matrix)', one: true,
    sol: c`def matrix_to_dict(matrix):
    return {i: [j for j, x in enumerate(row) if x] for i, row in enumerate(matrix)}`, gen: '(lambda n: [rand_list(R, n, 0, 1) for _ in range(n)])(R.randint(1, 6))', ex: ['matrix_to_dict([[0, 1], [0, 0]]) == {0: [1], 1: []}'] }),
  fn({ en: 'Directed graph as a dict of lists. Return the vertex with the largest (in-degree − out-degree); the smallest name if equal.', hi: 'Lists ke dict wala directed graph. Sabse bada (in-degree − out-degree) wala vertex return karo; barabar ho to sabse chhota naam.', sig: 'most_wanted(graph)', one: true,
    sol: c`def most_wanted(graph):
    score = {v: -len(out) for v, out in graph.items()}
    for out in graph.values():
        for w in out:
            score[w] += 1
    return min(score, key=lambda v: (-score[v], v))`, gen: '(lambda V: {v: [w for w in V if w != v and R.random() < 0.4] for v in V})("ABCDEF"[:R.randint(1, 6)])', ex: ['most_wanted({"A": ["B", "C"], "B": ["C"], "C": []}) == "C"'] }),
  fn({ en: 'Return the **line graph**: its vertices are the edges (index in the list), and two of them are connected if they share an end. Return the sorted list of pairs (i, j), i < j.', hi: '**Line graph** return karo: uske vertices edges hain (list mein index), aur do jude hain agar ek sira common ho. Sorted pairs (i, j), i < j.', sig: 'line_graph(edges)', one: true,
    sol: c`def line_graph(edges):
    n = len(edges)
    return [(i, j) for i in range(n) for j in range(i + 1, n) if set(edges[i]) & set(edges[j])]`, gen: 'rand_graph(R, R.randint(2, 6), R.randint(0, 8))[1]', ex: ['line_graph([(0, 1), (1, 2), (3, 4)]) == [(0, 1)]'] }),

  h('Part B: BFS and DFS', 'Part B: BFS aur DFS'),
  fn({ en: 'Friends as a dict of lists (undirected). Return the sorted list of people at distance **exactly 2** from `me` (friends of friends who aren\'t friends).', hi: 'Friends lists ke dict mein (undirected). `me` se **theek 2** distance wale log sorted return karo (friends ke friends jo friend nahi).', sig: 'second_circle(graph, me)',
    sol: c`def second_circle(graph, me):
    first = set(graph[me])
    return sorted({y for x in first for y in graph[x]} - first - {me})`, gen: '(lambda V, E: ({v: [w for w in V if (min(v, w), max(v, w)) in E] for v in V}, V[0]))(*(lambda V: (V, {(a, b) for a in V for b in V if a < b and R.random() < 0.35}))("ABCDEFG"[:R.randint(1, 7)]))', ex: ['second_circle({"A": ["B"], "B": ["A", "C"], "C": ["B"]}, "A") == ["C"]'] }),
  fn({ en: 'Return the BFS levels from s as a list of sorted lists: [[s], [distance 1], [distance 2], …]. `edges` undirected, vertices 0 … n − 1; unreachable ones don\'t appear.', hi: 's se BFS levels sorted lists ki list mein return karo: [[s], [distance 1], [distance 2], …]. `edges` undirected, vertices 0 … n − 1; jo na pahunche wo nahi aate.', sig: 'rings_around(n, edges, s)',
    sol: c`def rings_around(n, edges, s):
    near = [[] for _ in range(n)]
    for a, b in edges:
        near[a].append(b)
        near[b].append(a)
    seen, level, out = {s}, [s], []
    while level:
        out.append(sorted(level))
        following = []
        for v in level:
            for w in near[v]:
                if w not in seen:
                    seen.add(w)
                    following.append(w)
        level = following
    return out`, gen: '(lambda g: (*g, R.randrange(g[0])))(rand_graph(R, R.randint(1, 8), R.randint(0, 10)))', ex: ['rings_around(5, [(0, 1), (0, 2), (2, 3)], 0) == [[0], [1, 2], [3]]'] }),
  fn({ en: 'Is there a way from s to t that does **not** use vertex x? (s, t, x different)', hi: 'Kya s se t tak koi raasta hai jo vertex x use **na** kare? (s, t, x alag)', sig: 'avoid_vertex(n, edges, s, t, x)',
    sol: c`def avoid_vertex(n, edges, s, t, x):
    near = [[] for _ in range(n)]
    for a, b in edges:
        near[a].append(b)
        near[b].append(a)
    seen, stack = {s, x}, [s]                 # x counts as seen: nobody walks into it
    while stack:
        for w in near[stack.pop()]:
            if w not in seen:
                seen.add(w)
                stack.append(w)
    return t in seen`, gen: '(lambda g: (*g, *R.sample(range(g[0]), 3)))(rand_graph(R, R.randint(3, 8), R.randint(0, 12)))', ex: ['avoid_vertex(4, [(0, 1), (1, 2), (0, 3), (3, 2)], 0, 2, 1) == True', 'avoid_vertex(3, [(0, 1), (1, 2)], 0, 2, 1) == False'] }),
  fn({ en: 'Return the list of the sizes of all connected components, largest first.', hi: 'Saare connected components ke sizes ki list return karo, sabse bada pehle.', sig: 'group_sizes(n, edges)',
    sol: c`def group_sizes(n, edges):
    near = [[] for _ in range(n)]
    for a, b in edges:
        near[a].append(b)
        near[b].append(a)
    seen, sizes = [False] * n, []
    for s in range(n):
        if not seen[s]:
            seen[s], stack, size = True, [s], 0
            while stack:
                size += 1
                for w in near[stack.pop()]:
                    if not seen[w]:
                        seen[w] = True
                        stack.append(w)
            sizes.append(size)
    return sorted(sizes, reverse=True)`, gen: 'rand_graph(R, R.randint(1, 9), R.randint(0, 8))', ex: ['group_sizes(5, [(0, 1), (1, 2)]) == [3, 1, 1]'] }),
  prog({ en: '**Island map.** Read r and c, then r lines with `#` (land) and `.` (water). Cells touching at an edge belong together. Print the number of islands and the size of the largest one (0 0 if there is no land).', hi: '**Tapu ka naksha.** r aur c, phir r lines `#` (zameen) aur `.` (paani). Edge se chhoone wale cells saath hain. Tapuon ki ginti aur sabse bade ka size print karo (zameen na ho to 0 0).',
    sol: c`r, m = map(int, input().split())
land = set()
for i in range(r):
    for j, ch in enumerate(input()):
        if ch == "#":
            land.add((i, j))
count = largest = 0
while land:
    stack, size = [land.pop()], 0
    while stack:
        i, j = stack.pop()
        size += 1
        for cell in ((i + 1, j), (i - 1, j), (i, j + 1), (i, j - 1)):
            if cell in land:
                land.remove(cell)
                stack.append(cell)
    count += 1
    largest = max(largest, size)
print(count, largest)`, inputs: ['3 4\n##..\n..#.\n.##.', '1 2\n..'], gen: '(lambda r, m: f"{r} {m}\\n" + "\\n".join("".join(R.choice("#..") for _ in range(m)) for _ in range(r)))(R.randint(1, 6), R.randint(1, 6))' }),

  h('Part C: order', 'Part C: kram'),
  fn({ en: '`needs[x]`: list of the things that must be finished before x (dict). Return the order in which everything can be done; if several are possible at a moment, always the **alphabetically first**. Return [] if it is impossible.', hi: '`needs[x]`: x se pehle khatam hone wali cheezein (dict). Wo kram return karo jisme sab ho sake; ek samay kai mumkin hon to hamesha **alphabet mein pehla**. Namumkin ho to [].', sig: 'recipe_order(needs)', one: true,
    sol: c`from heapq import heapify, heappop, heappush

def recipe_order(needs):
    waiting = {x: len(set(row)) for x, row in needs.items()}
    helps = {x: [] for x in needs}
    for x, row in needs.items():
        for y in set(row):
            helps[y].append(x)
    ready, order = [x for x, k in waiting.items() if k == 0], []
    heapify(ready)
    while ready:
        x = heappop(ready)
        order.append(x)
        for y in helps[x]:
            waiting[y] -= 1
            if waiting[y] == 0:
                heappush(ready, y)
    return order if len(order) == len(needs) else []`, ref: c`def recipe_order(needs):
    out = []
    while True:
        k = [x for x in sorted(needs) if x not in out and all(y in out for y in needs[x])]
        if not k:
            return out if len(out) == len(needs) else []
        out.append(k[0])`, gen: '(lambda V: {v: [w for w in V if (w < v if R.random() < .97 else w != v) and R.random() < 0.35] for v in V})(R.sample("abcdefg", R.randint(1, 7)))', ex: ['recipe_order({"cake": ["dough", "oven"], "dough": [], "oven": []}) == ["dough", "oven", "cake"]', 'recipe_order({"a": ["b"], "b": ["a"]}) == []'] }),
  fn({ en: 'Tasks 0 … n − 1 with their durations and pairs `(a, b)`: a before b. As many tasks as you like run at the same time. Return the earliest finishing time of the whole project (the graph has no cycle).', hi: 'Tasks 0 … n − 1, unke durations aur pairs `(a, b)`: a pehle b. Ek saath jitne chaho tasks. Poore project ka sabse jaldi khatam hone ka time return karo (graph mein cycle nahi).', sig: 'project_end(times, before)',
    sol: c`def project_end(times, before):
    n = len(times)
    out, waiting, start = [[] for _ in range(n)], [0] * n, [0] * n
    for a, b in before:
        out[a].append(b)
        waiting[b] += 1
    ready = [v for v in range(n) if waiting[v] == 0]
    for v in ready:
        for w in out[v]:
            start[w] = max(start[w], start[v] + times[v])
            waiting[w] -= 1
            if waiting[w] == 0:
                ready.append(w)
    return max(s + t for s, t in zip(start, times))`, ref: c`def project_end(times, before):
    def go(v):
        return times[v] + max([go(a) for a, b in before if b == v], default=0)
    return max(go(v) for v in range(len(times)))`, gen: '(lambda n: (rand_list(R, n, 1, 9), [(a, b) for a in range(n) for b in range(a + 1, n) if R.random() < 0.3]))(R.randint(1, 7))', ex: ['project_end([3, 2, 4], [(0, 2)]) == 7'] }),
  fn({ en: 'Directed graph. Return True if some vertex can be reached from **every** other vertex (a town where all roads lead to).', hi: 'Directed graph. True return karo agar koi vertex **har** doosre vertex se pahunch sakte hain (jahan saari sadkein jaati hain).', sig: 'all_roads_lead(n, edges)',
    sol: c`def all_roads_lead(n, edges):
    back = [[] for _ in range(n)]                 # turn all arrows round: then one vertex must reach all
    for a, b in edges:
        back[b].append(a)

    def reach(s):
        seen, stack = {s}, [s]
        while stack:
            for w in back[stack.pop()]:
                if w not in seen:
                    seen.add(w)
                    stack.append(w)
        return seen

    candidate, seen = 0, set()
    for v in range(n):                             # the last vertex that starts a new search is the only candidate
        if v not in seen:
            candidate = v
            seen |= reach(v)
    return len(reach(candidate)) == n`, ref: c`def all_roads_lead(n, edges):
    r = [[i == j or (i, j) in {tuple(e) for e in edges} for j in range(n)] for i in range(n)]
    for k in range(n):
        for i in range(n):
            for j in range(n):
                r[i][j] = r[i][j] or r[i][k] and r[k][j]
    return any(all(r[i][j] for i in range(n)) for j in range(n))`, gen: 'rand_graph(R, R.randint(1, 7), R.randint(0, 12), directed=True)', ex: ['all_roads_lead(3, [(0, 1), (2, 1)]) == True', 'all_roads_lead(3, [(0, 1), (0, 2)]) == False'] }),

  h('Part D: weights', 'Part D: weights'),
  fn({ en: 'Undirected weighted edges `(a, b, w)`. Return `(cost, path)` of the cheapest way from s to t (any cheapest path), or `(-1, [])`.', hi: 'Undirected weighted edges `(a, b, w)`. s se t sabse saste raaste ka `(cost, path)` return karo (koi bhi sabse sasta), ya `(-1, [])`.', sig: 'cheapest_path(n, edges, s, t)', mode: 'lambda g, w, a: g[0] == w[0] and (g[1] == [] if w[0] == -1 else g[1][0] == a[2] and g[1][-1] == a[3] and sum(min([e[2] for e in a[1] if {e[0], e[1]} == {x, y}], default=10 ** 9) for x, y in zip(g[1], g[1][1:])) == w[0])',
    sol: c`from heapq import heappop, heappush

def cheapest_path(n, edges, s, t):
    near = [[] for _ in range(n)]
    for a, b, w in edges:
        near[a].append((b, w))
        near[b].append((a, w))
    best, before, heap = {s: 0}, {s: None}, [(0, s)]
    while heap:
        d, v = heappop(heap)
        if d > best[v]:
            continue
        if v == t:
            path = []
            while v is not None:
                path.append(v)
                v = before[v]
            return d, path[::-1]
        for u, w in near[v]:
            if d + w < best.get(u, float("inf")):
                best[u], before[u] = d + w, v
                heappush(heap, (d + w, u))
    return -1, []`, gen: `(lambda g: (*g, R.randrange(g[0]), R.randrange(g[0])))(${WG()})`, ex: ['cheapest_path(3, [(0, 1, 5), (1, 2, 1), (0, 2, 9)], 0, 2) == (6, [0, 1, 2])', 'cheapest_path(2, [], 0, 1) == (-1, [])'] }),
  fn({ en: 'You are in town s with a car whose tank lasts for `range_km` km. Every town has a petrol station. Return the sorted list of all towns you can reach (each single road must not be longer than the range).', hi: 'Tum sheher s mein ho, gaadi ki tanki `range_km` km chalti hai. Har sheher mein petrol pump. Pahunch sakne wale saare sheher sorted return karo (har akeli sadak range se lambi nahi).', sig: 'car_towns(n, edges, s, range_km)',
    sol: c`def car_towns(n, edges, s, range_km):
    near = [[] for _ in range(n)]
    for a, b, w in edges:
        if w <= range_km:
            near[a].append(b)
            near[b].append(a)
    seen, stack = {s}, [s]
    while stack:
        for w in near[stack.pop()]:
            if w not in seen:
                seen.add(w)
                stack.append(w)
    return sorted(seen)`, gen: `(lambda g: (*g, R.randrange(g[0]), R.randint(0, 9)))(${WG()})`, ex: ['car_towns(3, [(0, 1, 5), (1, 2, 9)], 0, 6) == [0, 1]'] }),
  fn({ en: 'A meeting: persons live at the towns in `homes`. Return the town (smallest number if equal) for which the **sum** of all their shortest distances is smallest, or −1 if no town can be reached by all.', hi: 'Meeting: log `homes` ke sheheron mein rehte hain. Wo sheher (barabar: sabse chhota number) return karo jiske liye sabki shortest distances ka **jod** sabse kam ho, ya −1 agar koi sheher sab ke liye pahunch mein nahi.', sig: 'meeting_town(n, edges, homes)',
    sol: c`from heapq import heappop, heappush

def meeting_town(n, edges, homes):
    near = [[] for _ in range(n)]
    for a, b, w in edges:
        near[a].append((b, w))
        near[b].append((a, w))
    total = [0] * n
    for s in homes:
        best, heap = [float("inf")] * n, [(0, s)]
        best[s] = 0
        while heap:
            d, v = heappop(heap)
            if d == best[v]:
                for u, w in near[v]:
                    if d + w < best[u]:
                        best[u] = d + w
                        heappush(heap, (d + w, u))
        total = [x + y for x, y in zip(total, best)]
    v = min(range(n), key=lambda v: (total[v], v))
    return v if total[v] < float("inf") else -1`, ref: c`def meeting_town(n, edges, homes):
    I = 10 ** 9
    d = [[0 if i == j else I for j in range(n)] for i in range(n)]
    for a, b, w in edges:
        d[a][b] = min(d[a][b], w)
        d[b][a] = min(d[b][a], w)
    for k in range(n):
        for i in range(n):
            for j in range(n):
                d[i][j] = min(d[i][j], d[i][k] + d[k][j])
    t = [sum(d[h][v] for h in homes) for v in range(n)]
    return t.index(min(t)) if min(t) < I else -1`, gen: `(lambda g: (*g, [R.randrange(g[0]) for _ in range(R.randint(1, 3))]))(${WG()})`, ex: ['meeting_town(3, [(0, 1, 2), (1, 2, 2)], [0, 2]) == 0', 'meeting_town(3, [(0, 1, 2)], [0, 2]) == -1'] }),
  fn({ en: 'A company rents data lines `(a, b, price)`. It wants to cancel as many as possible, but whoever is connected now must stay connected. Return the largest amount it can save.', hi: 'Company data lines `(a, b, price)` kiraye par leti hai. Wo zyada se zyada cancel karna chahti hai, par jo abhi jude hain wo jude rahein. Sabse badi bachat return karo.', sig: 'cancel_lines(n, lines)', hint: ['Keep a minimum spanning tree of every component, cancel the rest.', 'Har component ka minimum spanning tree rakho, baaki cancel.'],
    sol: c`def cancel_lines(n, lines):
    group = list(range(n))

    def find(x):
        while group[x] != x:
            group[x] = group[group[x]]
            x = group[x]
        return x

    saved = 0
    for price, a, b in sorted((w, a, b) for a, b, w in lines):
        a, b = find(a), find(b)
        if a == b:
            saved += price                             # connected already by cheaper lines
        else:
            group[a] = b
    return saved`, ref: c`def cancel_lines(n, lines):
    def parts(keep):
        g = list(range(n))
        for a, b, _ in keep:
            g = [g[a] if x == g[b] else x for x in g]
        return len(set(g))
    k = parts(lines)
    best = 0
    for m in range(1 << len(lines)):
        keep = [e for i, e in enumerate(lines) if m >> i & 1]
        if parts(keep) == k:
            best = max(best, sum(e[2] for e in lines) - sum(e[2] for e in keep))
    return best`, n: 25, gen: 'rand_graph(R, R.randint(1, 5), R.randint(0, 8), weighted=True, wlo=1, whi=9)', ex: ['cancel_lines(3, [(0, 1, 5), (1, 2, 1), (0, 2, 9)]) == 9'] }),
  fn({ en: 'Directed edges with **changes of altitude** (also negative). `(a, b, w)`. Return the smallest total from s to every vertex as a list (None = not reachable), or the string "endless" if a negative cycle can be reached from s.', hi: '**Altitude ke badlaav** (negative bhi) wale directed edges `(a, b, w)`. s se har vertex tak sabse kam total ki list return karo (None = nahi pahunchte), ya string "endless" agar s se negative cycle tak pahunch sakte hain.', sig: 'lowest_totals(n, edges, s)',
    sol: c`def lowest_totals(n, edges, s):
    INF = float("inf")
    best = [INF] * n
    best[s] = 0
    for round_ in range(n):
        changed = False
        for a, b, w in edges:
            if best[a] + w < best[b]:
                best[b], changed = best[a] + w, True
        if not changed:
            return [None if x == INF else x for x in best]
    return "endless"                                   # still changing in round n`, ref: c`def lowest_totals(n, edges, s):
    I = 10 ** 9
    level = [[I] * n]
    level[0][s] = 0
    for _ in range(2 * n + 2):
        q = level[-1][:]
        for a, b, w in edges:
            if level[-1][a] < I:
                q[b] = min(q[b], level[-1][a] + w)
        level.append(q)
    if level[n - 1] != level[-1]:
        return "endless"
    return [None if x == I else x for x in level[-1]]`, gen: '(lambda n: (n, [(R.randrange(n), R.randrange(n), R.randint(-2, 8)) for _ in range(R.randint(0, 10))], R.randrange(n)))(R.randint(1, 6))', ex: ['lowest_totals(3, [(0, 1, 4), (1, 2, -6)], 0) == [0, 4, -2]', 'lowest_totals(2, [(0, 1, 1), (1, 0, -3)], 0) == "endless"'] }),
  prog({ en: '**Travel agency.** Read n and m; m lines `from to price` (one direction, town names); then a line `start goal k`. Print the cheapest price with at most k flights, or `no way`.', hi: '**Travel agency.** n aur m; m lines `from to price` (ek direction, sheher ke naam); phir line `start goal k`. Zyada se zyada k flights mein sabse sasta price, ya `no way` print karo.',
    sol: c`n, m = map(int, input().split())
flights = []
for _ in range(m):
    a, b, price = input().split()
    flights.append((a, b, int(price)))
start, goal, k = input().split()
best = {start: 0}
for _ in range(int(k)):
    new = dict(best)                              # exactly one more flight
    for a, b, price in flights:
        if a in best and best[a] + price < new.get(b, float("inf")):
            new[b] = best[a] + price
    best = new
print(best.get(goal, "no way"))`, inputs: ['3 3\nDelhi Goa 9\nDelhi Pune 2\nPune Goa 3\nDelhi Goa 1', '2 0\nA B 4'], gen: '(lambda V, m: f"{len(V)} {m}\\n" + "".join(f"{R.choice(V)} {R.choice(V)} {R.randint(1, 20)}\\n" for _ in range(m)) + f"{R.choice(V)} {R.choice(V)} {R.randint(0, 4)}")(["Agra", "Bhopal", "Cuttack", "Delhi", "Erode"], R.randint(0, 9))' }),
);
