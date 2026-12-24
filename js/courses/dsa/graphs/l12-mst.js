// DSA › Graphs › 12. Minimum spanning trees. Original lesson for CodeSeekho.
import { c, p, h, tip, warn, ex, quiz, mcq, fn, prog, lesson } from '../kit.js';
import { UF } from './l7-union-find.js';

const CG = (extra = '') => `rand_graph(R, connected=True, weighted=True${extra})`;

export default lesson('mst', 'Minimum spanning trees: connect everything cheaply', 'Minimum spanning trees: sabko saste mein jodo',
  p(`A village wants electricity. Between the houses cables can be laid, each possible cable has a price. Every house must be connected (directly or through others), and the total should be as cheap as possible.

The answer never contains a circle: from a circle you could take away the most expensive cable, and all would still be connected. So the answer is a **tree** that contains all vertices: a **spanning tree**, and among all spanning trees the cheapest: the **minimum spanning tree (MST)**. It always has exactly n − 1 edges.

It is not the same as shortest paths! The MST makes the **total** cable length small; the way between two single houses may be long.`,
    `Gaanv ko bijli chahiye. Gharon ke beech cables bichh sakti hain, har mumkin cable ka daam hai. Har ghar juda hona chahiye (seedha ya doosron ke zariye), aur kul kharcha jitna kam ho sake.

Jawab mein kabhi circle nahi hota: circle se sabse mehngi cable hata do, sab phir bhi jude rahenge. To jawab ek **tree** hai jisme saare vertices hon: **spanning tree**, aur sab spanning trees mein sabse sasta: **minimum spanning tree (MST)**. Usme hamesha theek n − 1 edges.

Ye shortest paths jaisa nahi! MST cable ki **kul** lambai chhoti karta hai; do akele gharon ke beech ka raasta lamba ho sakta hai.`),
  h('The one fact behind all methods', 'Saare tareekon ke peeche ek baat'),
  p(`**Cut property.** Split the vertices into any two groups. Among all edges that cross from one group to the other, the **cheapest** one belongs to an MST.

*Why?* Suppose an MST doesn't use this cheapest edge e. Add e to it: a circle arises, which crosses the border at some other edge f as well. f is at least as expensive as e. Exchange f for e: still a spanning tree, and not more expensive. So there is an MST with e.

If all weights are different, the exchange makes the tree really cheaper, so an MST without e can't exist. Therefore **with different weights there is exactly one MST**.

Three famous methods are three ways to choose the groups:

| Method | Groups | Tools | Time |
|---|---|---|---|
| **Kruskal** | sort all edges; take each one that joins two different parts | sorting, union-find | O(m log m) |
| **Prim** | one growing tree against the rest | heap (like Dijkstra) | O(m log n), or O(n²) without heap |
| **Borůvka** | every part takes its cheapest outgoing edge, all at once | union-find | O(m log n) |`,
    `**Cut property.** Vertices ko kisi bhi do groups mein baanto. Ek group se doosre mein jaane wali saari edges mein **sabse sasti** kisi MST mein hoti hai.

*Kyun?* Maan lo koi MST is sabse sasti edge e ko use nahi karta. Usme e jodo: circle banta hai, jo border ko kisi aur edge f par bhi paar karta hai. f kam se kam e jitni mehngi hai. f ki jagah e lo: phir bhi spanning tree, aur mehnga nahi. To e wala MST hai.

Saare weights alag hon to badalne se tree sach mein sasta hota, to e ke bina MST ho hi nahi sakta. Isliye **alag weights ke saath theek ek MST** hota hai.

Teen mashhoor tareeke = groups chunne ke teen dhang:

| Tareeka | Groups | Tools | Time |
|---|---|---|---|
| **Kruskal** | saari edges sort; jo do alag hisse jode use lo | sorting, union-find | O(m log m) |
| **Prim** | ek badhta tree baaki sab ke saamne | heap (Dijkstra jaisa) | O(m log n), ya bina heap O(n²) |
| **Borůvka** | har hissa apni sabse sasti bahar jaati edge leta hai, sab ek saath | union-find | O(m log n) |`),
  ex('Kruskal and Prim on the same village', 'Kruskal aur Prim ek hi gaanv par', c`import heapq

edges = [("A", "B", 6), ("A", "C", 3), ("B", "C", 4), ("B", "D", 2), ("C", "D", 7), ("C", "E", 8), ("D", "E", 5)]

# Kruskal: from cheap to expensive, skip what would close a circle
parent = {v: v for v in "ABCDE"}
def find(x):
    while parent[x] != x:
        x = parent[x]
    return x
total = 0
for u, v, w in sorted(edges, key=lambda e: e[2]):
    a, b = find(u), find(v)
    print(f"  {u}{v} {w}: {'take' if a != b else 'skip, circle'}")
    if a != b:
        parent[a] = b
        total += w
print("Kruskal:", total)

# Prim: one tree grows from A; always the cheapest edge that leaves it
adj = {}
for u, v, w in edges:
    adj.setdefault(u, []).append((w, v))
    adj.setdefault(v, []).append((w, u))
inside, heap, total, order = set(), [(0, "A")], 0, []
while heap:
    w, u = heapq.heappop(heap)
    if u in inside:
        continue
    inside.add(u)
    total += w
    order.append(f"{u}({w})")
    for edge in adj[u]:
        if edge[1] not in inside:
            heapq.heappush(heap, edge)
print("Prim:   ", total, " order:", " ".join(order))`,
    `- Kruskal jumps around in the graph; several small trees grow together. Prim always has **one** connected tree.
- Compare Prim with Dijkstra: the code is the same except for one thing. Dijkstra pushes *distance from the start* d + w, Prim only the *edge* w.
- Both find the total 14 with the edges BD, AC, BC, DE.`,
    `- Kruskal graph mein idhar-udhar koodta hai; kai chhote trees jud jaate hain. Prim ke paas hamesha **ek** juda hua tree hota hai.
- Prim ko Dijkstra se compare karo: code ek baat chhodkar same. Dijkstra *start se distance* d + w push karta hai, Prim sirf *edge* w.
- Dono kul 14 paate hain, edges BD, AC, BC, DE.`),
  ex('Which one is faster?', 'Kaunsa tez hai?', c`import heapq, random
from time import perf_counter

def kruskal(n, edges):
    parent = list(range(n))
    def find(x):
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x
    total = left = 0
    for w, u, v in sorted(edges):
        a, b = find(u), find(v)
        if a != b:
            parent[a] = b
            total, left = total + w, left + 1
            if left == n - 1:
                break
    return total

def prim(n, edges):
    adj = [[] for _ in range(n)]
    for w, u, v in edges:
        adj[u].append((w, v))
        adj[v].append((w, u))
    seen, heap, total, count = [False] * n, [(0, 0)], 0, 0
    while count < n:
        w, u = heapq.heappop(heap)
        if not seen[u]:
            seen[u] = True
            total, count = total + w, count + 1
            for e in adj[u]:
                if not seen[e[1]]:
                    heapq.heappush(heap, e)
    return total

random.seed(3)
for n, m in ((1500, 3000), (600, 12000), (250, 25000)):
    edges = [(random.randint(1, 10 ** 6), random.randrange(i), i) for i in range(1, n)]
    edges += [(random.randint(1, 10 ** 6), *random.sample(range(n), 2)) for _ in range(m - n + 1)]
    results = []
    for f in (kruskal, prim):
        start = perf_counter()
        total = f(n, edges)
        results.append((total, 1000 * (perf_counter() - start)))
    print(f"n={n:<5} m={m:<6} Kruskal {results[0][1]:6.1f} ms   Prim {results[1][1]:6.1f} ms   same total: {results[0][0] == results[1][0]}")`,
    `- Run it several times: both are of the same order of magnitude. Kruskal profits from Python's very fast \`sort\`; Prim from the fact that many edges never have to be looked at closely.
- If the edges are **already sorted** or have small whole weights (counting sort!), Kruskal is nearly linear: O(m · α(n)).`,
    `- Kai baar chalao: dono ek hi star ke hain. Kruskal ko Python ke bahut tez \`sort\` ka fayda, Prim ko isse ki kai edges ko dhyaan se dekhna hi nahi padta.
- Edges **pehle se sorted** hon ya weights chhote poore numbers hon (counting sort!), to Kruskal lagbhag linear hai: O(m · α(n)).`),
  tip(`**Maximum** spanning tree: sort the other way round. **Clusters**: stop Kruskal when k parts are left; you get the k groups with the largest distances between them. That is *single-linkage clustering* in machine learning.`,
    `**Maximum** spanning tree: ulta sort karo. **Clusters**: Kruskal ko tab roko jab k hisse bachein; wo k groups milte hain jinke beech ki doori sabse badi hai. Machine learning mein ye *single-linkage clustering* hai.`),
  warn(`If the graph isn't connected there is no spanning tree. Kruskal then ends with fewer than n − 1 edges: check it.`,
    `Graph connected na ho to spanning tree hai hi nahi. Tab Kruskal n − 1 se kam edges par khatam hota hai: ise jaancho.`),

  quiz(
    mcq('A connected graph with 20 vertices and 57 edges: how many edges does its MST leave out?', '20 vertices aur 57 edges ka connected graph: MST kitni edges chhodta hai?', ['38', '37', '19', '20'], 0, 'It keeps 19: 57 − 19 = 38.', 'Wo 19 rakhta hai: 57 − 19 = 38.'),
    mcq('Does an MST contain the shortest path between any two vertices?', 'Kya MST mein kisi do vertices ka shortest path hota hai?', [['Not necessarily', 'Zaroori nahi'], ['Yes, always', 'Haan, hamesha'], ['Only with different weights', 'Sirf alag weights par']], 0, 'Triangle with sides 2, 2, 3: the MST drops the edge 3, and the way becomes 4.', 'Triangle, sides 2, 2, 3: MST 3 wali edge chhodta hai, aur raasta 4 ho jaata hai.'),
    mcq('All weights are increased by 5. What happens to the MST?', 'Saare weights 5 badha do. MST ka kya?', [['It stays the same', 'Wahi rehta hai'], ['It may change', 'Badal sakta hai'], ['It becomes a path', 'Path ban jaata hai']], 0, 'Every spanning tree gets 5(n − 1) more. (Shortest paths, however, may change!)', 'Har spanning tree 5(n − 1) badhta hai. (Shortest paths badal sakte hain!)'),
    mcq('Borůvka: at least how much smaller does the number of parts get in each round?', 'Borůvka: har round mein hisson ki ginti kam se kam kitni ghatti hai?', [['It is at least halved, so log₂ n rounds are enough', 'Kam se kam aadhi, to log₂ n rounds kaafi'], ['By one', 'Ek'], ['Not at all sometimes', 'Kabhi bilkul nahi']], 0, 'Each part joins with at least one other.', 'Har hissa kam se kam ek aur se judta hai.'),
    mcq('Weights are whole numbers from 1 to n. What makes Kruskal faster than O(m log n)?', 'Weights 1 se n tak poore numbers. Kruskal ko O(m log n) se tez kya banata hai?', [['Counting sort instead of comparing', 'Compare ke bajaye counting sort'], ['A heap', 'Heap'], ['Matrix instead of lists', 'Lists ke bajaye matrix']], 0, 'Sorting takes O(m + n), the rest union-find: practically linear.', 'Sorting O(m + n), baaki union-find: lagbhag linear.'),
  ),

  h('Practice: the methods', 'Practice: tareeke'),
  fn({ en: '**Kruskal.** Cities 1 … n, `roads[i] = [a, b, cost]`. Return the smallest cost to connect all cities, or -1.', hi: '**Kruskal.** Shehar 1 … n, `roads[i] = [a, b, cost]`. Saare shehar jodne ka sabse kam kharcha ya -1 return karo.', sig: 'connect_cities(n, roads)',
    sol: c`${UF}

def connect_cities(n, roads):
    g, total = Groups(n), 0
    for a, b, cost in sorted(roads, key=lambda r: r[2]):
        if g.union(a - 1, b - 1):
            total += cost
    return total if g.count == 1 else -1`, ref: c`def connect_cities(n, roads):
    inside, total = {1}, 0
    while len(inside) < n:
        out = [w for a, b, w in roads if (a in inside) != (b in inside)]
        if not out:
            return -1
        w = min(out)
        a, b = next((a, b) for a, b, x in roads if x == w and (a in inside) != (b in inside))
        inside |= {a, b}
        total += w
    return total`, gen: '(lambda g: (g[0], [[u + 1, v + 1, w] for u, v, w in g[1]]))(rand_graph(R, weighted=True))', ex: ['connect_cities(4, [[2, 3, 1], [3, 4, 6], [1, 2, 1], [2, 4, 5]]) == 7', 'connect_cities(3, [[1, 3, 2], [2, 3, 1]]) == 3'] }),
  fn({ en: 'Return the **edges** `[u, v, w]` of a minimum spanning tree of a connected graph. Any MST is accepted.', hi: 'Connected graph ke ek minimum spanning tree ki **edges** `[u, v, w]` return karo. Koi bhi MST chalega.', sig: 'mst_edges(n, edges)', mode: 'lambda g, w, a: isinstance(g, list) and len(g) == a[0] - 1 and all(list(e) in a[1] for e in g) and sum(e[2] for e in g) == sum(e[2] for e in w) and (lambda f, reach: f(f, {0}))(lambda f, s: len(s) == a[0] if (t := s | {x for u, v, _ in g for x in (u, v) if u in s or v in s}) == s else f(f, t), 0)',
    sol: c`${UF}

def mst_edges(n, edges):
    g = Groups(n)
    return [e for e in sorted(edges, key=lambda e: e[2]) if g.union(e[0], e[1])]`, gen: CG(), ex: ['sorted(mst_edges(3, [[0, 1, 5], [0, 2, 6], [1, 2, 1]])) == [[0, 1, 5], [1, 2, 1]]'] }),
  fn({ en: '**Prim, step by step.** Connected graph, start at 0. Return the list `(vertex, weight of the edge by which it was added)` in the order in which the vertices join; the start is `(0, 0)`. Equal weights: smaller vertex first.', hi: '**Prim, step by step.** Connected graph, start 0. Jis kram mein vertices judte hain us kram mein `(vertex, jis edge se juda uska weight)` ki list return karo; start `(0, 0)`. Barabar weights: chhota vertex pehle.', sig: 'prim_order(n, edges)',
    sol: c`import heapq

def prim_order(n, edges):
    adj = [[] for _ in range(n)]
    for u, v, w in edges:
        adj[u].append((w, v))
        adj[v].append((w, u))
    inside, order, heap = set(), [], [(0, 0)]
    while heap:
        w, u = heapq.heappop(heap)
        if u not in inside:
            inside.add(u)
            order.append((u, w))
            for e in adj[u]:
                if e[1] not in inside:
                    heapq.heappush(heap, e)
    return order`, ref: c`def prim_order(n, edges):
    inside, order = {0}, [(0, 0)]
    while len(inside) < n:
        w, v = min((w, b if a in inside else a) for a, b, w in edges if (a in inside) != (b in inside))
        inside.add(v)
        order.append((v, w))
    return order`, gen: CG(), ex: ['prim_order(4, [[0, 1, 4], [0, 2, 3], [1, 2, 1], [1, 3, 2]]) == [(0, 0), (2, 3), (1, 1), (3, 2)]'] }),
  fn({ en: '**Bridges between islands.** The table `length[i][j]` (only j > i is filled, the rest is 0) gives the bridge length between every two islands. Return the sorted list of bridges `(i, j)`, i < j, to build so that all islands are connected and the total length is smallest. All lengths are different. Use Prim **without** a heap: O(n²).', hi: '**Islands ke beech pul.** Table `length[i][j]` (sirf j > i bhara, baaki 0) har do islands ke beech pul ki lambai deti hai. Kaunse pul `(i, j)`, i < j, banayein ki saare islands jud jaayein aur kul lambai sabse kam ho, sorted list return karo. Saari lambaiyan alag. **Bina** heap wala Prim: O(n²).', sig: 'island_bridges(length)', one: true,
    sol: c`def island_bridges(length):
    n, out = len(length), []
    near = {j: (length[0][j], 0) for j in range(1, n)}        # outside island -> (cheapest bridge, to whom)
    while near:
        j = min(near, key=near.get)
        i = near.pop(j)[1]
        out.append((min(i, j), max(i, j)))
        for k in near:
            near[k] = min(near[k], (length[min(j, k)][max(j, k)], j))
    return sorted(out)`, ref: c`def island_bridges(length):
    n = len(length)
    g, out = list(range(n)), []
    for w, i, j in sorted((length[i][j], i, j) for i in range(n) for j in range(i + 1, n)):
        if g[i] != g[j]:
            out.append((i, j))
            a, b = g[i], g[j]
            g = [a if x == b else x for x in g]
    return sorted(out)`, gen: '(lambda n, ws: [[ws.pop() if j > i else 0 for j in range(n)] for i in range(n)])(*(lambda n: (n, R.sample(range(100, 400), n * n)))(R.randint(1, 7)))', ex: ['island_bridges([[0, 24, 21, 35], [0, 0, 26, 17], [0, 0, 0, 27], [0, 0, 0, 0]]) == [(0, 1), (0, 2), (1, 3)]'] }),
  fn({ en: '**Borůvka.** Connected graph with **different** weights. In each round every part chooses its cheapest edge to another part, then all chosen edges are added. Return `(total weight, number of rounds)`.', hi: '**Borůvka.** **Alag** weights wala connected graph. Har round mein har hissa doosre hisse tak apni sabse sasti edge chunta hai, phir saari chuni edges judti hain. `(kul weight, rounds ki ginti)` return karo.', sig: 'boruvka(n, edges)',
    sol: c`${UF}

def boruvka(n, edges):
    g, total, rounds = Groups(n), 0, 0
    while g.count > 1:
        rounds += 1
        best = {}
        for e in edges:
            a, b = g.find(e[0]), g.find(e[1])
            if a != b:
                for part in (a, b):
                    if part not in best or e[2] < best[part][2]:
                        best[part] = e
        for u, v, w in best.values():
            if g.union(u, v):                 # two parts may have chosen the same edge
                total += w
    return total, rounds`, gen: '(lambda g: (g[0], [[u, v, w] for (u, v), w in zip(g[1], R.sample(range(1, 90), len(g[1])))]))(rand_graph(R, connected=True))', ex: ['boruvka(4, [[0, 1, 1], [1, 2, 5], [2, 3, 2], [3, 0, 9]]) == (8, 2)'] }),
  fn({ en: 'Weights are whole numbers 1 … n (n = number of vertices), the graph is connected. Return the MST weight **without comparing** weights: put the edges into boxes 1 … n.', hi: 'Weights poore numbers 1 … n (n = vertices ki ginti), graph connected. MST ka weight weights **compare kiye bina** return karo: edges ko dibbon 1 … n mein daalo.', sig: 'mst_small_weights(n, edges)', forbid: ['sorted', 'sort', 'heapq'],
    sol: c`${UF}

def mst_small_weights(n, edges):
    boxes = [[] for _ in range(n + 1)]
    for u, v, w in edges:
        boxes[w].append((u, v))
    g, total = Groups(n), 0
    for w, box in enumerate(boxes):
        for u, v in box:
            if g.union(u, v):
                total += w
    return total`, ref: c`def mst_small_weights(n, edges):
    inside, total = {0}, 0
    while len(inside) < n:
        w, v = min((w, b if a in inside else a) for a, b, w in edges if (a in inside) != (b in inside))
        inside.add(v)
        total += w
    return total`, gen: '(lambda g: (g[0], [[u, v, R.randint(1, g[0])] for u, v in g[1]]))(rand_graph(R, connected=True))', ex: ['mst_small_weights(3, [[0, 1, 3], [1, 2, 1], [0, 2, 2]]) == 3'] }),
  prog({ en: '**The cheapest connection.** Read n and m, then m undirected edges `u v w` (vertices from 1). Print the total weight of the MST (the graph is connected).', hi: '**Sabse sasta jod.** n aur m padho, phir m undirected edges `u v w` (vertices 1 se). MST ka kul weight print karo (graph connected hai).',
    sol: c`n, m = map(int, input().split())
edges = []
for _ in range(m):
    u, v, w = map(int, input().split())
    edges.append((w, u, v))
parent = list(range(n + 1))

def find(x):
    while parent[x] != x:
        parent[x] = parent[parent[x]]
        x = parent[x]
    return x

total = 0
for w, u, v in sorted(edges):
    a, b = find(u), find(v)
    if a != b:
        parent[a] = b
        total += w
print(total)`, inputs: ['5 6\n1 2 3\n2 3 8\n1 3 4\n3 4 6\n4 5 2\n2 5 9'], gen: `(lambda g: f"{g[0]} {len(g[1])}\\n" + "".join(f"{u + 1} {v + 1} {w}\\n" for u, v, w in g[1]))(${CG()})` }),

  h('Practice: MST in disguise', 'Practice: chhupa hua MST'),
  fn({ en: 'Points in the plane; joining two costs |x₁ − x₂| + |y₁ − y₂|. Return the smallest cost to connect all. Up to 1000 points = 500 000 pairs: use Prim in O(n²) without storing them.', hi: 'Plane mein points; do ko jodne ka kharcha |x₁ − x₂| + |y₁ − y₂|. Sabko jodne ka sabse kam kharcha return karo. 1000 points tak = 5,00,000 pairs: unhe store kiye bina O(n²) Prim lo.', sig: 'connect_points(points)', one: true,
    sol: c`def connect_points(points):
    n, total = len(points), 0
    cost, outside = [float("inf")] * n, set(range(1, n))
    u = 0
    while outside:
        x, y = points[u]
        for v in outside:
            d = abs(points[v][0] - x) + abs(points[v][1] - y)
            if d < cost[v]:
                cost[v] = d
        u = min(outside, key=cost.__getitem__)
        outside.remove(u)
        total += cost[u]
    return total`, ref: c`def connect_points(points):
    n = len(points)
    g, total = list(range(n)), 0
    for w, i, j in sorted((abs(points[i][0] - points[j][0]) + abs(points[i][1] - points[j][1]), i, j) for i in range(n) for j in range(i)):
        if g[i] != g[j]:
            total += w
            a, b = g[i], g[j]
            g = [a if x == b else x for x in g]
    return total`, gen: '[list(q) for q in {(R.randint(-9, 9), R.randint(-9, 9)) for _ in range(R.randint(1, 9))}]', big: '[[i * 37 % 1009, i * 91 % 997] for i in range(500)]', limit: 4, ex: ['connect_points([[-3, 3], [-6, 2], [-6, 6], [2, -5], [5, 2]]) == 27', 'connect_points([[6, 3], [-4, 7], [7, 0]]) == 18'] }),
  fn({ en: 'House i (1 … n) can get its own well for `wells[i - 1]` or a pipe `[a, b, cost]` to another house. Return the smallest total cost so that every house has water. (Trick: a "water source" 0, joined to each house by an edge with the price of the well.)', hi: 'Ghar i (1 … n) apna kuan `wells[i - 1]` mein ya doosre ghar tak pipe `[a, b, cost]` le sakta hai. Har ghar ko paani mile, iska sabse kam kul kharcha return karo. (Trick: ek "paani ka source" 0, har ghar se kuen ke daam wali edge se juda.)', sig: 'water_cost(n, wells, pipes)',
    sol: c`${UF}

def water_cost(n, wells, pipes):
    edges = [(cost, a, b) for a, b, cost in pipes] + [(w, 0, i) for i, w in enumerate(wells, 1)]
    g, total = Groups(n + 1), 0
    for cost, a, b in sorted(edges):
        if g.union(a, b):
            total += cost
    return total`, ref: c`def water_cost(n, wells, pipes):
    best = 10 ** 9
    for m in range(1, 1 << n):
        have = {i + 1 for i in range(n) if m >> i & 1}
        cost = sum(wells[i - 1] for i in have)
        while True:
            o = [(c, a if b in have else b) for a, b, c in pipes if (a in have) != (b in have)]
            if not o:
                break
            c, x = min(o)
            cost += c
            have.add(x)
        if len(have) == n:
            best = min(best, cost)
    return best`, gen: '(lambda g: (g[0], rand_list(R, g[0], 1, 9), [[u + 1, v + 1, w] for u, v, w in g[1]]))(rand_graph(R, nmax=5, weighted=True))', ex: ['water_cost(3, [7, 1, 9], [[1, 2, 6], [2, 3, 2], [1, 3, 8]]) == 9', 'water_cost(3, [2, 1, 5], [[1, 2, 2]]) == 8'] }),
  fn({ en: '**The strongest network.** n stations, `band[i][j]` = bandwidth of a channel between i and j (symmetric, > 0). Choose n − 1 channels that link all stations with the **largest** total bandwidth. Return the total.', hi: '**Sabse mazboot network.** n stations, `band[i][j]` = i aur j ke beech channel ki bandwidth (symmetric, > 0). n − 1 channels chuno jo saare stations jodein aur jinki kul bandwidth **sabse badi** ho. Kul return karo.', sig: 'strongest_network(band)', one: true,
    sol: c`def strongest_network(band):
    n, total = len(band), 0
    best, outside = band[0][:], set(range(1, n))
    while outside:
        u = max(outside, key=best.__getitem__)        # Prim with max instead of min
        outside.remove(u)
        total += best[u]
        for v in outside:
            best[v] = max(best[v], band[u][v])
    return total`, ref: c`def strongest_network(band):
    n = len(band)
    g, total = list(range(n)), 0
    for w, i, j in sorted(((band[i][j], i, j) for i in range(n) for j in range(i)), reverse=True):
        if g[i] != g[j]:
            total += w
            a, b = g[i], g[j]
            g = [a if x == b else x for x in g]
    return total`, gen: '(lambda n: (lambda m: [[m[min(i, j)][max(i, j)] if i != j else 0 for j in range(n)] for i in range(n)])([[R.randint(1, 20) for _ in range(n)] for _ in range(n)]))(R.randint(1, 6))', ex: ['strongest_network([[0, 5, 2], [5, 0, 4], [2, 4, 0]]) == 9'] }),
  fn({ en: '**Clusters.** Split the points of the plane into `k` groups so that the smallest distance between two points of **different** groups is as large as possible. Return the square of this distance (2 ≤ k ≤ n, all points different). Kruskal, stopped early.', hi: '**Clusters.** Plane ke points ko `k` groups mein baanto taaki **alag** groups ke do points ki sabse kam doori jitni badi ho sake. Is doori ka square return karo (2 ≤ k ≤ n, saare points alag). Jaldi roka gaya Kruskal.', sig: 'cluster_gap(points, k)',
    sol: c`${UF}

def cluster_gap(points, k):
    pairs = sorted(((a - x) ** 2 + (b - y) ** 2, i, j) for i, (a, b) in enumerate(points) for j, (x, y) in enumerate(points[:i]))
    g = Groups(len(points))
    for d, i, j in pairs:
        if g.find(i) != g.find(j):
            if g.count == k:                  # k groups are left: this is the smallest gap between them
                return d
            g.union(i, j)`, ref: c`def cluster_gap(points, k):
    from itertools import product
    n, best = len(points), 0
    for lab in product(range(k), repeat=n):
        if len(set(lab)) == k:
            best = max(best, min((points[i][0] - points[j][0]) ** 2 + (points[i][1] - points[j][1]) ** 2 for i in range(n) for j in range(i) if lab[i] != lab[j]))
    return best`, n: 25, gen: '(lambda ps: (ps, R.randint(2, min(3, len(ps)))))([list(q) for q in {(R.randint(0, 3), R.randint(0, 9)) for _ in range(R.randint(3, 6))} | {(4, 0), (4, 5)}][:6])', ex: ['cluster_gap([[0, 0], [0, 1], [5, 5], [5, 6], [9, 0]], 3) == 41'] }),
  fn({ en: 'Has the connected graph **exactly one** minimum spanning tree? (Treat all edges of equal weight together: an edge that would be useful when its group begins, but isn\'t taken, proves a second MST.)', hi: 'Kya connected graph ka **theek ek** minimum spanning tree hai? (Barabar weight ki saari edges saath dekho: jo edge apne group ki shuruaat mein kaam ki thi par li nahi gayi, wo doosre MST ka saboot hai.)', sig: 'has_one_mst(n, edges)',
    sol: c`from itertools import groupby

${UF}

def has_one_mst(n, edges):
    g = Groups(n)
    for _, same in groupby(sorted(edges, key=lambda e: e[2]), key=lambda e: e[2]):
        useful = [(u, v) for u, v, _ in same if g.find(u) != g.find(v)]
        if sum(g.union(u, v) for u, v in useful) < len(useful):
            return False
    return True`, ref: c`def has_one_mst(n, edges):
    from itertools import combinations
    ws = []
    for es in combinations(edges, n - 1):
        g = list(range(n))
        for u, v, _ in es:
            a, b = g[u], g[v]
            g = [a if x == b else x for x in g]
        if len(set(g)) == 1:
            ws.append(sum(e[2] for e in es))
    return ws.count(min(ws)) == 1`, gen: CG(', nmax=5, whi=6'), ex: ['has_one_mst(3, [[0, 1, 1], [1, 2, 2], [0, 2, 2]]) == False', 'has_one_mst(3, [[0, 1, 2], [1, 2, 2], [0, 2, 3]]) == True'] }),
  fn({ en: 'Return `[critical, pseudo]`: the sorted indices of the edges that are in **every** MST, and of those that are in some, but not in all. (Test each edge: leave it out; or force it in first.)', hi: '`[critical, pseudo]` return karo: un edges ke sorted indices jo **har** MST mein hain, aur jo kuch mein hain par sab mein nahi. (Har edge jaancho: chhod do; ya pehle zabardasti lo.)', sig: 'edge_roles(n, edges)',
    sol: c`${UF}

def edge_roles(n, edges):
    order = sorted(range(len(edges)), key=lambda i: edges[i][2])

    def weight(skip=-1, force=-1):
        g, total = Groups(n), 0
        if force >= 0:
            u, v, w = edges[force]
            g.union(u, v)
            total = w
        for i in order:
            u, v, w = edges[i]
            if i != skip and g.union(u, v):
                total += w
        return total if g.count == 1 else float("inf")

    best = weight()
    critical, pseudo = [], []
    for i in range(len(edges)):
        if weight(skip=i) > best:
            critical.append(i)
        elif weight(force=i) == best:
            pseudo.append(i)
    return [critical, pseudo]`, ref: c`def edge_roles(n, edges):
    from itertools import combinations
    best, sets = 10 ** 9, []
    for es in combinations(range(len(edges)), n - 1):
        g = list(range(n))
        for i in es:
            u, v, _ = edges[i]
            a, b = g[u], g[v]
            g = [a if x == b else x for x in g]
        if len(set(g)) == 1:
            w = sum(edges[i][2] for i in es)
            if w < best:
                best, sets = w, []
            if w == best:
                sets.append(set(es))
    every = set.intersection(*sets)
    return [sorted(every), sorted(set.union(*sets) - every)]`, n: 30, gen: CG(', n=R.randint(2, 5), whi=4'), ex: ['edge_roles(3, [[1, 2, 4], [0, 1, 1], [0, 2, 2]]) == [[1, 2], []]', 'edge_roles(2, [[0, 1, 2]]) == [[0], []]'] }),
  fn({ en: 'The **second-best** spanning tree: return the smallest total weight of a spanning tree that isn\'t the chosen MST (it may weigh the same), or -1 if there is only one spanning tree. Try to replace each MST edge.', hi: '**Doosra sabse achha** spanning tree: chune gaye MST ke alawa spanning tree ka sabse kam kul weight return karo (barabar bhi ho sakta hai), ya spanning tree ek hi ho to -1. MST ki har edge badalkar dekho.', sig: 'second_best_tree(n, edges)',
    sol: c`${UF}

def second_best_tree(n, edges):
    order = sorted(edges, key=lambda e: e[2])

    def kruskal(skip):
        g, tree = Groups(n), []
        for e in order:
            if e is not skip and g.union(e[0], e[1]):
                tree.append(e)
        return tree if g.count == 1 else None

    best = float("inf")
    for e in kruskal(None):                    # the second-best tree misses at least one of these
        tree = kruskal(e)
        if tree:
            best = min(best, sum(x[2] for x in tree))
    return best if best < float("inf") else -1`, ref: c`def second_best_tree(n, edges):
    from itertools import combinations
    ws = []
    for es in combinations(edges, n - 1):
        g = list(range(n))
        for u, v, _ in es:
            a, b = g[u], g[v]
            g = [a if x == b else x for x in g]
        if len(set(g)) == 1:
            ws.append(sum(e[2] for e in es))
    ws.sort()
    return ws[1] if len(ws) > 1 else -1`, gen: CG(', n=R.randint(2, 5)'), ex: ['second_best_tree(3, [[0, 1, 1], [1, 2, 2], [0, 2, 3]]) == 4', 'second_best_tree(2, [[0, 1, 5]]) == -1'] }),
  fn({ en: 'You know an MST (`tree`, edges `[u, v, w]`), and one **new** edge appears. Return the weight of the new MST in O(n): the new edge closes one circle; the heaviest edge on it goes.', hi: 'Ek MST (`tree`, edges `[u, v, w]`) pata hai, aur ek **nayi** edge aati hai. Naye MST ka weight O(n) mein return karo: nayi edge ek circle banati hai; us par sabse bhaari edge hat jaati hai.', sig: 'mst_with_new_edge(n, tree, new)',
    sol: c`def mst_with_new_edge(n, tree, new):
    adj = [[] for _ in range(n)]
    for u, v, w in tree:
        adj[u].append((v, w))
        adj[v].append((u, w))
    s, t, weight = new
    heaviest, stack = {s: 0}, [s]                    # heaviest edge on the tree path from s
    while stack:
        u = stack.pop()
        for v, w in adj[u]:
            if v not in heaviest:
                heaviest[v] = max(heaviest[u], w)
                stack.append(v)
    return sum(e[2] for e in tree) - max(0, heaviest[t] - weight)`, ref: c`def mst_with_new_edge(n, tree, new):
    g, total = list(range(n)), 0
    for u, v, w in sorted(tree + [new], key=lambda e: e[2]):
        if g[u] != g[v]:
            total += w
            a, b = g[u], g[v]
            g = [a if x == b else x for x in g]
    return total`, gen: '(lambda n: (n, [[R.randrange(i), i, R.randint(1, 20)] for i in range(1, n)], [*R.sample(range(n), 2), R.randint(1, 20)]))(R.randint(2, 8))', ex: ['mst_with_new_edge(4, [[0, 1, 4], [1, 2, 9], [2, 3, 2]], [0, 3, 5]) == 11'] }),
  prog({ en: '**Roads in binary.** Read n and m, then m roads `a b c`: the road between a and b has the length 2^c; all c are different. Print the sum of the shortest distances over all pairs of cities, in binary. (All shortest paths lie in the MST, because 2^c is larger than all smaller powers together. Count for each tree edge how many pairs use it.)', hi: '**Binary mein roads.** n aur m padho, phir m roads `a b c`: a aur b ke beech road ki length 2^c; saare c alag. Shehron ke saare pairs ki shortest distances ka jod binary mein print karo. (Saare shortest paths MST mein hain, kyunki 2^c saari chhoti powers ke jod se bada hai. Har tree edge ke liye gino kitne pairs use karte hain.)',
    sol: c`n, m = map(int, input().split())
roads = []
for _ in range(m):
    a, b, k = map(int, input().split())
    roads.append((k, a, b))
parent = list(range(n + 1))

def find(x):
    while parent[x] != x:
        parent[x] = parent[parent[x]]
        x = parent[x]
    return x

adj = [[] for _ in range(n + 1)]
for k, a, b in sorted(roads):
    if find(a) != find(b):
        parent[find(a)] = find(b)
        adj[a].append((b, k))
        adj[b].append((a, k))
order, up = [1], {1: (0, 0)}
for u in order:
    for v, k in adj[u]:
        if v not in up:
            up[v] = (u, k)
            order.append(v)
size, total = [1] * (n + 1), 0
for v in reversed(order[1:]):
    u, k = up[v]
    size[u] += size[v]
    total += size[v] * (n - size[v]) << k      # pairs on both sides of this edge
print(f"{total:b}")`, inputs: ['4 4\n1 2 0\n2 3 2\n1 3 3\n3 4 1'], gen: '(lambda g: f"{g[0]} {len(g[1])}\\n" + "".join(f"{u + 1} {v + 1} {k}\\n" for (u, v), k in zip(g[1], R.sample(range(len(g[1])), len(g[1])))))(rand_graph(R, n=R.randint(2, 6), connected=True))' }),
  fn({ en: '**Build a maze.** An n × n field of cells, all separated by walls. `walls` is the list of all inner walls in a random order; each is a pair of neighbouring cells `[a, b]`, cells numbered row by row. Go through the list and tear down a wall if its two cells are **not** connected yet (Kruskal on random weights). Return the drawing as a list of 2n + 1 strings: `#` wall, space = open; cell (r, c) is at line 2r + 1, column 2c + 1. The start has an opening above cell 0, the finish one below the last cell.', hi: '**Maze banao.** n × n cells ka field, sab deewaron se alag. `walls` andar ki saari deewaron ki random kram mein list hai; har ek padosi cells ka pair `[a, b]`, cells row-dar-row number. List par chalo aur deewar gira do agar uske do cells abhi jude **nahi** hain (random weights par Kruskal). Drawing 2n + 1 strings ki list return karo: `#` deewar, space = khula; cell (r, c) line 2r + 1, column 2c + 1 par. Start cell 0 ke upar khula, finish aakhri cell ke neeche.', sig: 'carve_maze(n, walls)',
    sol: c`${UF}

def carve_maze(n, walls):
    size = 2 * n + 1
    pic = [["#"] * size for _ in range(size)]
    for r in range(n):
        for c in range(n):
            pic[2 * r + 1][2 * c + 1] = " "
    pic[0][1] = pic[-1][-2] = " "                       # start and finish
    g = Groups(n * n)
    for a, b in walls:
        if g.union(a, b):
            (r, c), (x, y) = divmod(a, n), divmod(b, n)
            pic[r + x + 1][c + y + 1] = " "             # exactly between the two cells
    return ["".join(row) for row in pic]`, gen: '(lambda n: (n, R.sample([[r * n + c, r * n + c + 1] for r in range(n) for c in range(n - 1)] + [[r * n + c, r * n + n + c] for r in range(n - 1) for c in range(n)], 2 * n * (n - 1))))(R.randint(1, 4))', ex: ['carve_maze(2, [[0, 1], [1, 3], [0, 2], [2, 3]]) == ["# ###", "#   #", "# # #", "# # #", "### #"]'] }),
);
