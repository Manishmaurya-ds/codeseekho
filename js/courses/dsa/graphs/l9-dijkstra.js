// DSA › Graphs › 9. Dijkstra from zero. Original lesson for CodeSeekho.
import { c, p, h, tip, warn, ex, quiz, mcq, fn, cls, prog, lesson } from '../kit.js';

const WG = (extra = '') => `rand_graph(R, weighted=True${extra})`;

export default lesson('dijkstra', 'Dijkstra: shortest ways with lengths', 'Dijkstra: lambai wale shortest raaste',
  p(`BFS counts edges. But roads have **lengths**: three short roads may be better than one long one. We need the route with the smallest **sum of weights**.

Picture water that is poured out in one city and runs along all roads at 1 km per minute. It reaches near cities first, far ones later. The moment at which a city gets wet is its shortest distance, and once a city is wet, nothing changes any more. **Dijkstra's algorithm** computes these moments in their order:

1. The start has distance 0, all others are unknown.
2. Take the vertex with the **smallest** known distance that isn't finished yet. Its distance is final.
3. Look at its edges: maybe we get to a neighbour more cheaply through it than known so far. This is called **relaxing** an edge: \`if dist[u] + w < dist[v]: dist[v] = dist[u] + w\`.
4. Go on with step 2.

"Take the smallest" is a job for a **heap**.`,
    `BFS edges ginta hai. Par sadkon ki **lambai** hoti hai: teen chhoti sadkein ek lambi se behtar ho sakti hain. Hamein **weights ka sabse chhota jod** wala raasta chahiye.

Socho ek shehar mein paani daala jo saari sadkon par 1 km per minute se behta hai. Paas ke shehar pehle geele, door ke baad mein. Jis pal shehar geela ho wahi uski shortest distance hai, aur ek baar geela hone ke baad kuch nahi badalta. **Dijkstra ka algorithm** ye pal unke kram mein nikaalta hai:

1. Start ki distance 0, baaki sab anjaani.
2. **Sabse chhoti** jaani distance wala vertex lo jo abhi khatam nahi. Uski distance ab pakki hai.
3. Uski edges dekho: shayad uske zariye kisi neighbour tak ab tak se saste mein pahunchein. Ise edge ko **relax** karna kehte hain: \`if dist[u] + w < dist[v]: dist[v] = dist[u] + w\`.
4. Step 2 se aage.

"Sabse chhota lo" **heap** ka kaam hai.`),
  ex('Dijkstra with a protocol', 'Dijkstra, har kadam ke saath', c`import heapq

roads = [("A", "B", 7), ("A", "C", 2), ("C", "B", 3), ("C", "D", 8), ("B", "D", 4), ("D", "E", 1), ("C", "E", 12)]
adj = {}
for u, v, w in roads:
    adj.setdefault(u, []).append((v, w))
    adj.setdefault(v, []).append((u, w))           # directed graph: leave this line out

dist, parent, heap = {}, {}, [(0, "A", None)]
while heap:
    d, u, came = heapq.heappop(heap)
    if u in dist:                                  # an old, worse entry: ignore it
        continue
    dist[u], parent[u] = d, came                   # the smallest one: FINAL
    print(f"{u} is final with {d} (from {came})")
    for v, w in adj[u]:
        if v not in dist:
            heapq.heappush(heap, (d + w, v, u))

way, v = [], "E"
while v:
    way.append(v)
    v = parent[v]
print(" -> ".join(way[::-1]), dist["E"])`,
    `- B is first put in with 7 (directly from A), then with 5 (through C). The 5 comes out first; the 7 is thrown away later. This is called **lazy deletion**: heapq can't change entries, so we simply add better ones.
- A vertex enters \`dist\` only when it leaves the heap. So no "infinity" is needed, and unreachable vertices never appear.
- Cost: every edge is pushed at most twice, so **O(m log m) = O(m log n)**.
- For a **directed** graph only the second \`append\` disappears; the algorithm stays the same.`,
    `- B pehle 7 (A se seedha) ke saath daala jaata hai, phir 5 (C ke zariye). 5 pehle nikalta hai; 7 baad mein phenk diya jaata hai. Ise **lazy deletion** kehte hain: heapq entries badal nahi sakta, to hum behtar entries jod dete hain.
- Vertex \`dist\` mein tabhi aata hai jab heap se nikle. To "infinity" ki zaroorat nahi, aur na pahunchne wale vertices aate hi nahi.
- Kharcha: har edge zyada se zyada do baar push, to **O(m log m) = O(m log n)**.
- **Directed** graph ke liye sirf doosra \`append\` hatta hai; algorithm wahi.`),
  h('Why may we fix the smallest one?', 'Sabse chhote ko pakka kyun kar sakte hain?'),
  p(`Let u be the unfinished vertex with the smallest known distance d. Could there be a cheaper way to u? Every way to u must leave the finished area somewhere, over an edge to some unfinished vertex x. At that point it is already at least as long as x's known distance, which is ≥ d. The rest of the way can only add more, **because no weight is negative**. So no way is shorter than d.

This shows exactly where the proof breaks: with a **negative** weight the rest of the way could make it cheaper again. Example: A→B 2, A→C 5, C→B −4. Dijkstra fixes B with 2, but the way over C costs 1. For negative weights there is Bellman–Ford (next lesson but one).`,
    `Maan lo u wo adhoora vertex hai jiski jaani distance d sabse chhoti hai. Kya u tak sasta raasta ho sakta hai? u tak har raasta kahin na kahin khatam ilaake se nikalta hai, kisi adhoore vertex x tak ki edge se. Us jagah tak wo kam se kam x ki jaani distance jitna lamba hai, jo ≥ d hai. Baaki raasta sirf jod sakta hai, **kyunki koi weight negative nahi**. To koi raasta d se chhota nahi.

Isse theek pata chalta hai proof kahan tootta hai: **negative** weight ke saath baaki raasta use phir sasta kar sakta hai. Example: A→B 2, A→C 5, C→B −4. Dijkstra B ko 2 par pakka karta hai, par C se raasta 1 ka hai. Negative weights ke liye Bellman–Ford hai (agle se agla lesson).`),
  h('Two traps', 'Do jaal'),
  p(`**Greedy walking is not Dijkstra.** "From where I stand always take the cheapest road to a new city" sounds clever, but can lead far away: S→A 1, A→T 100, S→T 5. The greedy walker goes S, A, T for 101. Dijkstra compares **whole ways** from the start, not single edges.

**Dense graphs.** A heap can be pushed up to m times. In a complete graph whose weights are chosen so that every vertex improves all later ones, there are about n²/2 useful pushes, so the heap version costs Θ(n² log n). For such graphs the simple version without a heap is better: n times search the smallest distance in a list, O(n²) in total.`,
    `**Greedy chalna Dijkstra nahi hai.** "Jahan khada hoon wahan se hamesha naye shehar ki sabse sasti sadak lo" achha lagta hai, par door le ja sakta hai: S→A 1, A→T 100, S→T 5. Greedy wala S, A, T jaata hai, 101 mein. Dijkstra start se **poore raaste** compare karta hai, akeli edges nahi.

**Dense graphs.** Heap mein m tak pushes ho sakte hain. Aise complete graph mein jiske weights aise hon ki har vertex saare baad walon ko behtar kare, lagbhag n²/2 kaam ke pushes hote hain, to heap version Θ(n² log n) leta hai. Aise graphs ke liye bina heap wala simple version behtar: n baar list mein sabse chhoti distance dhoondho, kul O(n²).`),
  ex('A graph that annoys the heap', 'Graph jo heap ko pareshan kare', c`import heapq

def pushes(n, weight):
    """Dijkstra on the complete graph; counts the useful pushes."""
    dist, done, heap, count = [float("inf")] * n, [False] * n, [(0, 0)], 1
    dist[0] = 0
    while heap:
        d, u = heapq.heappop(heap)
        if done[u]:
            continue
        done[u] = True
        for v in range(n):
            if not done[v] and d + weight(u, v) < dist[v]:
                dist[v] = d + weight(u, v)
                heapq.heappush(heap, (dist[v], v))
                count += 1
    return count

n = 60
print("all weights equal:   ", pushes(n, lambda u, v: 1))
print("every step improves: ", pushes(n, lambda u, v: 1 if v == u + 1 else 2 * n * (n - min(u, v)) + abs(u - v)))
print("n(n - 1)/2 + 1 =     ", n * (n - 1) // 2 + 1)`,
    `- In the bad graph the vertices are finished in the order 0, 1, 2, …, and each one offers **every** later vertex a cheaper way than all before.
- So the number of pushes is the largest possible: n(n − 1)/2 + 1.`,
    `- Kharab graph mein vertices 0, 1, 2, … kram mein khatam hote hain, aur har ek **har** baad wale vertex ko pehle ke sab se sasta raasta deta hai.
- To pushes ki ginti sabse badi mumkin hai: n(n − 1)/2 + 1.`),
  tip(`**The pattern for "best way" problems**: a heap with (value so far, state). Take the best, skip if finished, otherwise finish it and push its neighbours. The value may be a sum, the largest single step, a product of probabilities, an arrival time …, as long as going on **never improves** it.`,
    `**"Best raasta" problems ka pattern**: heap mein (ab tak ki value, state). Best nikaalo, khatam ho to chhodo, warna khatam karo aur neighbours push karo. Value jod, sabse bada single step, probabilities ka product, pahunchne ka time … kuch bhi ho sakti hai, bas aage jaane se wo **kabhi behtar na ho**.`),
  warn(`Mark a vertex as finished when it is **taken out** of the heap, not when it is put in (the opposite of BFS!). When it is put in, the way may still be improved.`,
    `Vertex ko khatam tab mark karo jab wo heap se **nikle**, daalte waqt nahi (BFS ka ulta!). Daalte waqt raasta abhi behtar ho sakta hai.`),

  quiz(
    mcq('Edges (undirected): AB 4, AC 1, CB 2, BD 5, CD 9. In which order does Dijkstra from A finish the vertices?', 'Edges (undirected): AB 4, AC 1, CB 2, BD 5, CD 9. A se Dijkstra vertices ko kis kram mein khatam karta hai?', ['A C B D', 'A B C D', 'A C D B', 'A B D C'], 0, 'Distances: C 1, B 3, D 8.', 'Distances: C 1, B 3, D 8.'),
    mcq('When does Dijkstra give wrong results?', 'Dijkstra kab galat result deta hai?', [['With negative weights', 'Negative weights ke saath'], ['With cycles', 'Cycles ke saath'], ['In directed graphs', 'Directed graphs mein'], ['With equal weights', 'Barabar weights ke saath']], 0, 'Going on could then make a way cheaper.', 'Tab aage jaana raasta sasta kar sakta hai.'),
    mcq('Weights: S→A 2, S→B 3, A→T 9, B→T 4. "Always take the cheapest edge from where you are" gives the cost…', 'Weights: S→A 2, S→B 3, A→T 9, B→T 4. "Jahan ho wahan se sabse sasti edge" ka kharcha…', ['11, but 7 is possible', '7, the best', '9', '6'], 0, 'S A T = 11, S B T = 7.', 'S A T = 11, S B T = 7.'),
    mcq('All weights are 1. What is simpler and faster than Dijkstra?', 'Saare weights 1. Dijkstra se aasaan aur tez kya?', ['BFS', 'DFS', 'Union-find'], 0, 'A queue instead of a heap: O(n + m).', 'Heap ke bajaye queue: O(n + m).'),
    mcq('n = 2000 vertices, all pairs joined (m ≈ 2 million). Which version?', 'n = 2000 vertices, saare pairs jude (m ≈ 20 lakh). Kaunsa version?', [['A list and n times "search the smallest": O(n²)', 'List aur n baar "sabse chhota dhoondho": O(n²)'], ['Heap: O(m log n)', 'Heap: O(m log n)'], ['It makes no difference', 'Koi farak nahi']], 0, '4 million steps against 2 million · 11.', '40 lakh kadam vs 20 lakh · 11.'),
  ),

  h('Practice: the algorithm', 'Practice: algorithm'),
  fn({ en: 'Undirected graph with edges `[u, v, w]`, w ≥ 0. Return the list of shortest distances from `s` (-1 if not reachable).', hi: 'Undirected graph, edges `[u, v, w]`, w ≥ 0. `s` se shortest distances ki list return karo (na pahunche to -1).', sig: 'dijkstra(n, edges, s)',
    sol: c`import heapq

def dijkstra(n, edges, s):
    adj = [[] for _ in range(n)]
    for u, v, w in edges:
        adj[u].append((v, w))
        adj[v].append((u, w))
    dist, heap = [-1] * n, [(0, s)]
    while heap:
        d, u = heapq.heappop(heap)
        if dist[u] != -1:
            continue                          # finished already
        dist[u] = d
        for v, w in adj[u]:
            if dist[v] == -1:
                heapq.heappush(heap, (d + w, v))
    return dist`, ref: c`def dijkstra(n, edges, s):
    INF = float("inf")
    d = [INF] * n
    d[s] = 0
    for _ in range(n):
        for u, v, w in edges:
            d[v] = min(d[v], d[u] + w)
            d[u] = min(d[u], d[v] + w)
    return [x if x < INF else -1 for x in d]`, gen: `(lambda g: (*g, R.randrange(g[0])))(${WG(', wlo=0')})`, ex: ['dijkstra(4, [[0, 1, 7], [0, 2, 2], [2, 1, 3]], 0) == [0, 5, 2, -1]'] }),
  fn({ en: '**Directed** graph: return a shortest path from s to t as `(length, list of vertices)`, or `(-1, [])`. Any shortest path is accepted.', hi: '**Directed** graph: s se t tak ek shortest path `(length, vertices ki list)` ke roop mein return karo, ya `(-1, [])`. Koi bhi shortest path chalega.', sig: 'shortest_route(n, edges, s, t)', mode: 'lambda g, w, a: list(g) == list(w) or (g[0] == w[0] >= 0 and g[1][0] == a[2] and g[1][-1] == a[3] and sum(min([x for p, q, x in a[1] if (p, q) == (u, v)] or [10 ** 9]) for u, v in zip(g[1], g[1][1:])) == w[0])',
    sol: c`import heapq

def shortest_route(n, edges, s, t):
    adj = [[] for _ in range(n)]
    for u, v, w in edges:
        adj[u].append((v, w))                      # only in the direction of the arrow
    parent, heap = {}, [(0, s, -1)]
    while heap:
        d, u, came = heapq.heappop(heap)
        if u in parent:
            continue
        parent[u] = came
        if u == t:                                 # final: we can stop here
            way = []
            while u != -1:
                way.append(u)
                u = parent[u]
            return d, way[::-1]
        for v, w in adj[u]:
            if v not in parent:
                heapq.heappush(heap, (d + w, v, u))
    return -1, []`, gen: `(lambda g: (*g, R.randrange(g[0]), R.randrange(g[0])))(${WG(', directed=True')})`, ex: ['shortest_route(4, [[0, 1, 5], [1, 3, 1], [0, 2, 1], [2, 1, 1]], 0, 3) == (3, [0, 2, 1, 3])', 'shortest_route(2, [[1, 0, 4]], 0, 1) == (-1, [])'] }),
  fn({ en: '**Watch it work.** Return the list `(vertex, distance)` in the order in which Dijkstra finishes the vertices (undirected; equal distances: smaller vertex first).', hi: '**Kaam karte dekho.** Jis kram mein Dijkstra vertices khatam karta hai us kram mein `(vertex, distance)` ki list return karo (undirected; barabar distance: chhota vertex pehle).', sig: 'finishing_order(n, edges, s)',
    sol: c`import heapq

def finishing_order(n, edges, s):
    adj = [[] for _ in range(n)]
    for u, v, w in edges:
        adj[u].append((v, w))
        adj[v].append((u, w))
    seen, order, heap = set(), [], [(0, s)]
    while heap:
        d, u = heapq.heappop(heap)
        if u not in seen:
            seen.add(u)
            order.append((u, d))
            for v, w in adj[u]:
                heapq.heappush(heap, (d + w, v))
    return order`, ref: c`def finishing_order(n, edges, s):
    INF = float("inf")
    d = [INF] * n
    d[s] = 0
    for _ in range(n):
        for u, v, w in edges:
            d[v] = min(d[v], d[u] + w)
            d[u] = min(d[u], d[v] + w)
    return [(v, x) for x, v in sorted((x, v) for v, x in enumerate(d) if x < INF)]`, gen: `(lambda g: (*g, R.randrange(g[0])))(${WG()})`, ex: ['finishing_order(3, [[0, 1, 4], [0, 2, 1], [2, 1, 2]], 0) == [(0, 0), (2, 1), (1, 3)]'] }),
  fn({ en: '**Dense graphs, no heap.** `w[i][j]` = length of the road i–j (0 = no road, symmetric). Return the distances from vertex 0 (-1 if not reachable) in O(n²): n times search the smallest unfinished distance.', hi: '**Dense graphs, bina heap.** `w[i][j]` = sadak i–j ki lambai (0 = sadak nahi, symmetric). Vertex 0 se distances (na pahunche to -1) O(n²) mein return karo: n baar sabse chhoti adhoori distance dhoondho.', sig: 'dense_distances(w)', one: true, forbid: ['heapq'],
    sol: c`def dense_distances(w):
    n = len(w)
    INF = float("inf")
    dist, done = [0] + [INF] * (n - 1), [False] * n
    for _ in range(n):
        u = min((v for v in range(n) if not done[v]), key=dist.__getitem__)
        if dist[u] == INF:
            break
        done[u] = True
        for v in range(n):
            if w[u][v] and dist[u] + w[u][v] < dist[v]:
                dist[v] = dist[u] + w[u][v]
    return [d if d < INF else -1 for d in dist]`, gen: `(lambda g: [[next((x for a, b, x in g[1] if {a, b} == {i, j} and i != j), 0) for j in range(g[0])] for i in range(g[0])])(${WG()})`, ex: ['dense_distances([[0, 7, 2], [7, 0, 3], [2, 3, 0]]) == [0, 5, 2]'] }),
  fn({ en: '**The greedy walker.** From s always take the cheapest edge to a vertex not visited yet (ties: smaller vertex) until t is reached or there is no way on. Return `(cost of the walker or -1, true shortest distance or -1)`. Undirected graph.', hi: '**Greedy chalne wala.** s se hamesha sabse sasti edge kisi na dekhe vertex tak lo (barabari: chhota vertex) jab tak t na mile ya aage raasta na ho. `(uska kharcha ya -1, asli shortest distance ya -1)` return karo. Undirected graph.', sig: 'walker_vs_best(n, edges, s, t)',
    sol: c`import heapq

def walker_vs_best(n, edges, s, t):
    adj = [[] for _ in range(n)]
    for u, v, w in edges:
        adj[u].append((w, v))
        adj[v].append((w, u))
    u, cost, seen = s, 0, {s}
    while u != t:
        options = [(w, v) for w, v in adj[u] if v not in seen]
        if not options:
            cost = -1                              # stuck, although there may be a way
            break
        w, u = min(options)
        cost += w
        seen.add(u)
    dist, heap = {}, [(0, s)]
    while heap:
        d, u = heapq.heappop(heap)
        if u not in dist:
            dist[u] = d
            for w, v in adj[u]:
                heapq.heappush(heap, (d + w, v))
    return cost, dist.get(t, -1)`, gen: `(lambda g: (*g, 0, g[0] - 1))(${WG()})`, ex: ['walker_vs_best(3, [[0, 1, 1], [1, 2, 100], [0, 2, 5]], 0, 2) == (101, 5)', 'walker_vs_best(3, [[0, 1, 1], [0, 2, 5]], 0, 2) == (-1, 5)'] }),
  prog({ en: '**Distances with weights.** Read t; for each case n and m, then m undirected edges `u v w` (vertices from 1; parallel edges possible), then the start s. Print the distances of all other vertices in order, -1 if not reachable.', hi: '**Weights ke saath doori.** t padho; har case: n aur m, phir m undirected edges `u v w` (vertices 1 se; parallel edges ho sakti hain), phir start s. Baaki vertices ki distances kram se print karo, na pahunche to -1.',
    sol: c`import heapq

for _ in range(int(input())):
    n, m = map(int, input().split())
    adj = [[] for _ in range(n + 1)]
    for _ in range(m):
        u, v, w = map(int, input().split())
        adj[u].append((v, w))
        adj[v].append((u, w))
    s = int(input())
    dist, heap = {}, [(0, s)]
    while heap:
        d, u = heapq.heappop(heap)
        if u in dist:
            continue
        dist[u] = d
        for v, w in adj[u]:
            if v not in dist:
                heapq.heappush(heap, (d + w, v))
    print(*[dist.get(v, -1) for v in range(1, n + 1) if v != s])`, inputs: ['1\n5 5\n1 2 7\n2 3 4\n1 3 15\n3 4 2\n4 1 30\n1'], gen: `"2\\n" + "".join((lambda g: f"{g[0]} {len(g[1])}\\n" + "".join(f"{u + 1} {v + 1} {w}\\n" for u, v, w in g[1]) + f"{R.randint(1, g[0])}\\n")(rand_graph(R, n=R.randint(2, 6), weighted=True)) for _ in range(2))` }),
  fn({ en: 'Directed connections `[u, v, w]` (vertices 1 … n): a signal needs w seconds. Vertex k sends a signal. After how many seconds have all received it? -1 if not all do.', hi: 'Directed connections `[u, v, w]` (vertices 1 … n): signal ko w seconds lagte hain. Vertex k signal bhejta hai. Kitne seconds mein sabko mil jaata hai? Sabko na mile to -1.', sig: 'signal_time(times, n, k)',
    sol: c`import heapq

def signal_time(times, n, k):
    adj = [[] for _ in range(n + 1)]
    for u, v, w in times:
        adj[u].append((v, w))
    dist, heap = {}, [(0, k)]
    while heap:
        d, u = heapq.heappop(heap)
        if u not in dist:
            dist[u] = d
            for v, w in adj[u]:
                heapq.heappush(heap, (d + w, v))
    return max(dist.values()) if len(dist) == n else -1`, gen: '(lambda g: ([[u + 1, v + 1, w] for u, v, w in g[1]], g[0], R.randint(1, g[0])))(rand_graph(R, weighted=True, directed=True, nmax=5))', ex: ['signal_time([[1, 3, 3], [2, 3, 7], [3, 2, 9]], 3, 1) == 12', 'signal_time([[2, 1, 4], [1, 2, 2]], 2, 1) == 2'] }),
  cls({ name: 'RoadMap', en: '`RoadMap(n, edges)`: directed edges `[from, to, cost]`; `add_edge(edge)`; `shortest(a, b)` → smallest cost or -1.', hi: '`RoadMap(n, edges)`: directed edges `[from, to, cost]`; `add_edge(edge)`; `shortest(a, b)` → sabse kam cost ya -1.',
    starter: c`class RoadMap:
    def __init__(self, n, edges):
        pass

    def add_edge(self, edge):
        pass

    def shortest(self, a, b):
        pass
`,
    sol: c`import heapq

class RoadMap:
    def __init__(self, n, edges):
        self._adj = [[] for _ in range(n)]
        for e in edges:
            self.add_edge(e)

    def add_edge(self, edge):
        u, v, w = edge
        self._adj[u].append((v, w))

    def shortest(self, a, b):
        seen, heap = set(), [(0, a)]
        while heap:
            d, u = heapq.heappop(heap)
            if u == b:
                return d
            if u not in seen:
                seen.add(u)
                for v, w in self._adj[u]:
                    heapq.heappush(heap, (d + w, v))
        return -1`,
    ops: '[[(6, [[2, 0, 7], [1, 3, 5], [5, 0, 3], [2, 1, 5], [3, 2, 7], [0, 3, 2], [4, 0, 1], [1, 2, 1], [4, 2, 4], [0, 2, 9], [3, 5, 6], [0, 5, 8], [4, 5, 6], [3, 4, 5], [0, 4, 2], [1, 4, 8], [5, 4, 7], [3, 0, 3], [1, 0, 6], [2, 4, 2], [5, 1, 6]]), (\'shortest\', 0, 4), (\'shortest\', 5, 0), (\'shortest\', 2, 0), (\'shortest\', 3, 4), (\'shortest\', 3, 2), (\'shortest\', 2, 0), (\'add_edge\', [1, 5, 3]), (\'shortest\', 5, 1), (\'add_edge\', [2, 0, 1]), (\'add_edge\', [5, 3, 5]), (\'shortest\', 3, 4), (\'add_edge\', [5, 0, 6])]]', gen: '(lambda g: [(g[0], g[1])] + [R.choice([("shortest", R.randrange(g[0]), R.randrange(g[0])), ("add_edge", [*R.sample(range(g[0]), 2), R.randint(1, 9)])]) for _ in range(12)])(rand_graph(R, n=R.randint(2, 6), weighted=True, directed=True))' }),

  h('Practice: other ways to measure a path', 'Practice: path naapne ke aur tareeke'),
  fn({ en: '**Widest path.** Each undirected line `[u, v, b]` has the bandwidth b; the bandwidth of a path is the **smallest** b on it. Return the largest bandwidth of a path from a to b (a ≠ b), or 0 if there is none.', hi: '**Sabse chauda path.** Har undirected line `[u, v, b]` ki bandwidth b; path ki bandwidth us par **sabse chhota** b. a se b (a ≠ b) tak path ki sabse badi bandwidth return karo, na ho to 0.', sig: 'widest_path(n, lines, a, b)',
    sol: c`import heapq

def widest_path(n, lines, a, b):
    adj = [[] for _ in range(n)]
    for u, v, w in lines:
        adj[u].append((v, w))
        adj[v].append((u, w))
    seen, heap = set(), [(-float("inf"), a)]          # largest first: negative numbers
    while heap:
        width, u = heapq.heappop(heap)
        if u == b:
            return -width
        if u not in seen:
            seen.add(u)
            for v, w in adj[u]:
                heapq.heappush(heap, (max(width, -w), v))
    return 0`, ref: c`def widest_path(n, lines, a, b):
    for w in sorted({x[2] for x in lines}, reverse=True):
        seen, todo = {a}, [a]
        for u in todo:
            for x, y, z in lines:
                if z >= w and u in (x, y) and x + y - u not in seen:
                    seen.add(x + y - u)
                    todo.append(x + y - u)
        if b in seen:
            return w
    return 0`, gen: '(lambda g: (*g, *R.sample(range(g[0]), 2)))(rand_graph(R, n=R.randint(2, 7), weighted=True))', ex: ['widest_path(4, [[0, 1, 5], [1, 3, 4], [0, 2, 9], [2, 3, 3]], 0, 3) == 4'] }),
  fn({ en: 'Undirected edges with success probabilities; that of a path is the product. Return the largest probability to get from `s` to `t` (0 if impossible).', hi: 'Undirected edges success probabilities ke saath; path ki = product. `s` se `t` pahunchne ki sabse badi probability return karo (asambhav ho to 0).', sig: 'safest_path(n, edges, prob, s, t)', mode: 'float',
    sol: c`import heapq

def safest_path(n, edges, prob, s, t):
    adj = [[] for _ in range(n)]
    for (u, v), q in zip(edges, prob):
        adj[u].append((v, q))
        adj[v].append((u, q))
    seen, heap = set(), [(-1.0, s)]
    while heap:
        q, u = heapq.heappop(heap)
        if u == t:
            return -q
        if u not in seen:
            seen.add(u)
            for v, r in adj[u]:                       # factors <= 1 never improve a path: Dijkstra works
                heapq.heappush(heap, (q * r, v))
    return 0.0`, ref: c`def safest_path(n, edges, prob, s, t):
    best = [0.0] * n
    best[s] = 1.0
    for _ in range(n):
        for (u, v), q in zip(edges, prob):
            best[u] = max(best[u], best[v] * q)
            best[v] = max(best[v], best[u] * q)
    return best[t]`, gen: '(lambda g: (g[0], g[1], [R.randint(0, 10) / 10 for _ in g[1]], *R.sample(range(g[0]), 2)))(rand_graph(R, n=R.randint(2, 7)))', cases: '[(5, [[1, 3], [0, 2]], [0.2, 0.9], 2, 4), (2, [[0, 1]], [0.1], 1, 0)]' }),
  fn({ en: 'Heights in a grid; walk from the top left to the bottom right (4 directions). The effort of a path is the **largest** difference between two consecutive cells. Return the smallest effort.', hi: 'Grid mein heights; upar baayen se neeche daayen tak (4 directions). Path ka effort = do lagatar cells ka **sabse bada** antar. Sabse kam effort return karo.', sig: 'least_effort(heights)', one: true,
    sol: c`import heapq

def least_effort(heights):
    rows, cols = len(heights), len(heights[0])
    seen, heap = set(), [(0, 0, 0)]
    while heap:
        effort, r, c = heapq.heappop(heap)
        if (r, c) == (rows - 1, cols - 1):
            return effort
        if (r, c) in seen:
            continue
        seen.add((r, c))
        for a, b in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):
            if 0 <= a < rows and 0 <= b < cols and (a, b) not in seen:
                heapq.heappush(heap, (max(effort, abs(heights[a][b] - heights[r][c])), a, b))`, ref: c`def least_effort(heights):
    R, C = len(heights), len(heights[0])
    for e in range(1000):
        todo, seen = [(0, 0)], {(0, 0)}
        for r, c in todo:
            for a, b in ((r+1,c),(r-1,c),(r,c+1),(r,c-1)):
                if 0 <= a < R and 0 <= b < C and (a, b) not in seen and abs(heights[a][b] - heights[r][c]) <= e:
                    seen.add((a, b))
                    todo.append((a, b))
        if (R - 1, C - 1) in seen:
            return e`, gen: '(lambda r, k: [[R.randint(1, 12) for _ in range(k)] for _ in range(r)])(R.randint(1, 4), R.randint(1, 4))', ex: ['least_effort([[5, 5, 4, 5], [3, 9, 11, 10], [12, 4, 2, 3]]) == 5', 'least_effort([[12, 1, 7], [2, 2, 11]]) == 10'] }),
  fn({ en: 'n × n grid of different heights 0 … n² − 1. At time t the water stands at height t; you can swim between neighbouring cells whose heights are both ≤ t (swimming takes no time). Return the earliest time at which you can get from the top left to the bottom right.', hi: 'Alag heights 0 … n² − 1 ka n × n grid. Time t par paani height t tak; jin padosi cells ki heights dono ≤ t hon unke beech tair sakte ho (tairne mein time nahi). Upar baayen se neeche daayen tak pahunchne ka sabse jaldi time return karo.', sig: 'swim_time(grid)', one: true,
    sol: c`import heapq

def swim_time(grid):
    n = len(grid)
    seen, heap = {(0, 0)}, [(grid[0][0], 0, 0)]
    while heap:
        t, r, c = heapq.heappop(heap)
        if r == c == n - 1:
            return t
        for a, b in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):
            if 0 <= a < n and 0 <= b < n and (a, b) not in seen:
                seen.add((a, b))                      # fine here: the first offer for a cell is the best one
                heapq.heappush(heap, (max(t, grid[a][b]), a, b))`, ref: c`def swim_time(grid):
    n = len(grid)
    for t in range(n * n):
        if grid[0][0] > t:
            continue
        todo, seen = [(0, 0)], {(0, 0)}
        for r, c in todo:
            for a, b in ((r+1,c),(r-1,c),(r,c+1),(r,c-1)):
                if 0 <= a < n and 0 <= b < n and (a, b) not in seen and grid[a][b] <= t:
                    seen.add((a, b))
                    todo.append((a, b))
        if (n - 1, n - 1) in seen:
            return t`, gen: '(lambda n: (lambda q: [q[i * n:i * n + n] for i in range(n)])(R.sample(range(n * n), n * n)))(R.randint(1, 4))', ex: ['swim_time([[7, 3, 2], [1, 0, 6], [8, 4, 5]]) == 7', 'swim_time([[4, 3, 5], [6, 0, 8], [7, 2, 1]]) == 4'] }),
  fn({ en: '**Flight plan.** `flights[i] = [from, to, departure, arrival]`; changing planes at airport x needs at least `change[x]` minutes (not for the first flight). You are at `a` and can depart at time t or later. Return the earliest arrival at `b` (a ≠ b), or -1.', hi: '**Flight plan.** `flights[i] = [from, to, departure, arrival]`; airport x par plane badalne ko kam se kam `change[x]` minutes (pehli flight ke liye nahi). Tum `a` par ho aur time t ya baad mein nikal sakte ho. `b` (a ≠ b) par sabse jaldi pahunchne ka time ya -1 return karo.', sig: 'earliest_arrival(change, flights, a, b, t)',
    sol: c`import heapq

def earliest_arrival(change, flights, a, b, t):
    leaving = {}
    for f in flights:
        leaving.setdefault(f[0], []).append(f)
    done, heap = set(), [(t, a)]
    while heap:
        time, x = heapq.heappop(heap)
        if x == b:
            return time
        if x in done:
            continue
        done.add(x)                                      # being there earlier is never worse
        ready = time if x == a else time + change[x]
        for _, y, departure, arrival in leaving.get(x, []):
            if departure >= ready and y not in done:
                heapq.heappush(heap, (arrival, y))
    return -1`, ref: c`def earliest_arrival(change, flights, a, b, t):
    best = [None]
    def go(x, ready, used):
        for i, (p, q, d, e) in enumerate(flights):
            if i not in used and p == x and d >= ready:
                if q == b:
                    best[0] = e if best[0] is None else min(best[0], e)
                go(q, e + change[q], used | {i})
    go(a, t, frozenset())
    return -1 if best[0] is None else best[0]`, gen: '(lambda n: (rand_list(R, n, 0, 5), [(lambda q, d: [*q, d, d + R.randint(1, 9)])(R.sample(range(n), 2), R.randint(0, 30)) for _ in range(R.randint(1, 8))], 0, n - 1, R.randint(0, 8)))(R.randint(2, 5))', ex: ['earliest_arrival([5, 5, 5], [[0, 1, 10, 20], [1, 2, 22, 30], [1, 2, 26, 40], [0, 2, 15, 45]], 0, 2, 8) == 40'] }),
);
