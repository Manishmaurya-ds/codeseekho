// DSA › Graphs › 11. Negative weights and all pairs. Original lesson for CodeSeekho.
import { c, p, h, tip, warn, ex, quiz, mcq, fn, prog, lesson } from '../kit.js';

export default lesson('shortest-paths-more', 'Bellman–Ford, Floyd–Warshall and matrices', 'Bellman–Ford, Floyd–Warshall aur matrices',
  p(`Dijkstra needs weights ≥ 0 and answers "from **one** vertex to all". Two more tools complete the box:

| Tool | Weights | Answers | Time |
|---|---|---|---|
| BFS | all 1 | one → all | O(n + m) |
| Dijkstra | ≥ 0 | one → all | O(m log n) |
| **Bellman–Ford** | any | one → all, finds negative cycles | O(n · m) |
| DAG in topological order | any | one → all | O(n + m) |
| **Floyd–Warshall** | any, no negative cycle | **all → all** | O(n³) |`,
    `Dijkstra ko weights ≥ 0 chahiye aur wo "**ek** vertex se sab tak" batata hai. Do aur tools box poora karte hain:

| Tool | Weights | Batata hai | Time |
|---|---|---|---|
| BFS | sab 1 | ek → sab | O(n + m) |
| Dijkstra | ≥ 0 | ek → sab | O(m log n) |
| **Bellman–Ford** | koi bhi | ek → sab, negative cycles bhi dhoondhta hai | O(n · m) |
| DAG topological order mein | koi bhi | ek → sab | O(n + m) |
| **Floyd–Warshall** | koi bhi, negative cycle nahi | **sab → sab** | O(n³) |`),
  h('Bellman–Ford: just repeat', 'Bellman–Ford: bas dohrao'),
  p(`Where do negative weights come from? Gains and losses of money, height differences, discounts, chemical energy.

The idea couldn't be simpler: **relax all edges, n − 1 times**. After round 1 all distances with at most 1 edge are right, after round 2 those with at most 2 edges, … A shortest path has at most n − 1 edges (with more it would visit a vertex twice, and a cycle can't help if there are no negative cycles).

Then one **extra round**: if some edge can still be relaxed, there is a **negative cycle**. You could run round and round for ever and get cheaper each time; then no shortest path exists.`,
    `Negative weights kahan se aate hain? Paise ka fayda-nuksaan, height ka antar, discounts, chemical energy.

Idea isse aasaan ho hi nahi sakta: **saari edges ko n − 1 baar relax karo**. Round 1 ke baad zyada se zyada 1 edge wali saari distances sahi, round 2 ke baad 2 edges wali, … Shortest path mein zyada se zyada n − 1 edges hoti hain (zyada ho to koi vertex do baar aata, aur negative cycle na ho to cycle se fayda nahi).

Phir ek **extra round**: koi edge ab bhi relax ho sake to **negative cycle** hai. Gol-gol ghoomkar har baar aur sasta kar sakte ho; tab shortest path hai hi nahi.`),
  ex('Round by round', 'Round by round', c`edges = [("S", "A", 4), ("S", "B", 6), ("B", "A", -3), ("A", "C", 2), ("C", "D", 1)]
INF = float("inf")
dist = {v: INF for v in "SABCD"}
dist["S"] = 0
for r in range(1, len(dist)):
    changed = False
    for u, v, w in reversed(edges):              # a bad order on purpose
        if dist[u] + w < dist[v]:
            dist[v] = dist[u] + w
            changed = True
    print(f"round {r}:", dist)
    if not changed:                              # nothing new: we may stop early
        break
print("negative cycle:", any(dist[u] + w < dist[v] for u, v, w in edges))`,
    `- A first gets 4 directly and later 3 = 6 − 3 over B. Dijkstra would have fixed A too early.
- With a good order of the edges one round may be enough; with a bad one up to n − 1 rounds are needed. The flag \`changed\` saves the useless ones.`,
    `- A ko pehle seedha 4 milta hai aur baad mein B ke zariye 3 = 6 − 3. Dijkstra A ko bahut jaldi pakka kar deta.
- Edges ka achha kram ho to ek round kaafi; bura ho to n − 1 rounds tak. \`changed\` flag bekaar rounds bachata hai.`),
  h('Floyd–Warshall: three loops', 'Floyd–Warshall: teen loops'),
  p(`Now we want the distances between **all** pairs. Question for each vertex k: *does it help to pass through k?*

\`\`\`
for k in range(n):
    for i in range(n):
        for j in range(n):
            dist[i][j] = min(dist[i][j], dist[i][k] + dist[k][j])
\`\`\`

**Why is it right?** After the round for k, \`dist[i][j]\` is the length of the best way from i to j that uses only vertices 0 … k in between. For the next k either the best way doesn't use it (value stays), or it uses it exactly once: i ⇝ k ⇝ j, and both halves use only smaller ones. That's why **k must be the outermost loop**. To put it inside is the classic mistake.

The same loops with "or" and "and" instead of min and + answer "can j be reached from i?" for all pairs. The result is the **transitive closure**: the graph with a direct edge wherever there is a way.`,
    `Ab **saare** pairs ki distances chahiye. Har vertex k ke liye sawaal: *k ke zariye jaane se fayda?*

\`\`\`
for k in range(n):
    for i in range(n):
        for j in range(n):
            dist[i][j] = min(dist[i][j], dist[i][k] + dist[k][j])
\`\`\`

**Sahi kyun hai?** k ke round ke baad \`dist[i][j]\` i se j tak us best raaste ki length hai jo beech mein sirf vertices 0 … k use kare. Agle k ke liye ya to best raasta use nahi karta (value wahi), ya theek ek baar karta hai: i ⇝ k ⇝ j, aur dono hisse sirf chhote wale use karte hain. Isiliye **k sabse bahar ka loop** hona chahiye. Use andar rakhna classic galti hai.

Yahi loops min aur + ke bajaye "or" aur "and" ke saath sab pairs ke liye batate hain "kya i se j tak pahunch sakte hain?". Result **transitive closure** hai: jahan raasta ho wahan seedhi edge wala graph.`),
  h('Matrices count walks', 'Matrices walks ginti hain'),
  p(`Let M be the adjacency matrix (0/1). In the product M · M the entry (i, j) is the sum over all k of M[i][k] · M[k][j]: exactly the number of walks i → k → j. So **Mᵖ contains the number of walks with exactly p edges**. With "or/and" instead of "+/·" it says only *whether* there is such a walk; and if the diagonal is set to 1 (staying is allowed), it means "with **at most** p edges". By squaring again and again (M², M⁴, M⁸, …) a power needs only log p multiplications.`,
    `M adjacency matrix (0/1) ho. M · M mein entry (i, j) = saare k par M[i][k] · M[k][j] ka jod: theek i → k → j walks ki ginti. To **Mᵖ mein theek p edges wali walks ki ginti hoti hai**. "+/·" ke bajaye "or/and" ho to sirf *hai ya nahi*; aur diagonal 1 kar do (rukna allowed) to matlab "**zyada se zyada** p edges". Baar-baar square karke (M², M⁴, M⁸, …) power ko sirf log p multiplications chahiye.`),
  ex('Repeated DFS or Floyd–Warshall?', 'Baar-baar DFS ya Floyd–Warshall?', c`import random

def dfs_steps(adj):
    steps = 0
    for s in range(len(adj)):
        seen, stack = {s}, [s]
        while stack:
            u = stack.pop()
            steps += 1
            for v in adj[u]:
                steps += 1
                if v not in seen:
                    seen.add(v)
                    stack.append(v)
    return steps

random.seed(1)
n = 60
print("  edges   DFS from everywhere   three loops")
for m in (60, 300, 1500, 3500):
    pairs = random.sample([(u, v) for u in range(n) for v in range(n) if u != v], m)
    adj = [[] for _ in range(n)]
    for u, v in pairs:
        adj[u].append(v)
    print(f"{m:>7} {dfs_steps(adj):>14} {n ** 3:>19}")`,
    `- n searches cost O(n · (n + m)): for sparse graphs far less than n³ = 216 000, for a complete graph about the same.
- Floyd–Warshall is still popular: five lines, no queue, no recursion, and its inner loop is very simple. In Python, rows stored as **big integers** (bit masks) make the transitive closure really fast.`,
    `- n searches ka kharcha O(n · (n + m)): sparse graphs mein n³ = 2,16,000 se bahut kam, complete graph mein lagbhag barabar.
- Floyd–Warshall phir bhi pasand kiya jaata hai: paanch lines, queue nahi, recursion nahi, aur andar ka loop bahut simple. Python mein rows ko **bade integers** (bit masks) mein rakho to transitive closure sach mein tez ho jaata hai.`),
  tip(`**All pairs in a sparse graph with weights ≥ 0:** run Dijkstra n times, O(n m log n). With negative weights **Johnson's trick** first makes all weights ≥ 0 without changing which paths are shortest: run Bellman–Ford once from an extra vertex joined to all by edges of weight 0; its distances h give new weights w + h[u] − h[v] ≥ 0.`,
    `**Weights ≥ 0 wale sparse graph mein saare pairs:** n baar Dijkstra, O(n m log n). Negative weights hon to **Johnson ki trick** pehle saare weights ≥ 0 karti hai bina ye badle ki kaunse paths shortest hain: ek extra vertex (0 weight ki edges se sabse juda) se ek baar Bellman–Ford; uski distances h se naye weights w + h[u] − h[v] ≥ 0.`),
  warn(`An **undirected** edge with a negative weight is already a negative cycle (there and back). Bellman–Ford with negative weights makes sense only for directed graphs.`,
    `Negative weight ki **undirected** edge khud negative cycle hai (jao aur wapas aao). Negative weights wala Bellman–Ford sirf directed graphs ke liye.`),

  quiz(
    mcq('A graph has 100 vertices and no negative cycle. How many rounds does Bellman–Ford need at most?', 'Graph mein 100 vertices, negative cycle nahi. Bellman–Ford ko zyada se zyada kitne rounds?', ['99', '100²', '7', '50'], 0, 'A shortest path has at most 99 edges.', 'Shortest path mein zyada se zyada 99 edges.'),
    mcq('Edges A→B 1, B→C −3, C→A 1. What does Bellman–Ford report?', 'Edges A→B 1, B→C −3, C→A 1. Bellman–Ford kya batata hai?', [['A negative cycle (sum −1)', 'Negative cycle (jod −1)'], ['Distance A→C = −2', 'Distance A→C = −2'], ['Nothing special', 'Kuch khaas nahi']], 0, 'Each round trip makes it cheaper by 1.', 'Har chakkar 1 sasta karta hai.'),
    mcq('Which is the outermost loop of Floyd–Warshall?', 'Floyd–Warshall ka sabse bahar wala loop kaunsa?', [['k, the vertex in between', 'k, beech wala vertex'], ['i, the start', 'i, start'], ['j, the goal', 'j, goal'], ['the order does not matter', 'kram se farak nahi']], 0, 'First all pairs over 0, then over 0 and 1, …', 'Pehle 0 ke zariye saare pairs, phir 0 aur 1 ke zariye, …'),
    mcq('M is the 0/1 adjacency matrix of a directed graph. (M³)[2][5] = 4 means…', 'M directed graph ki 0/1 adjacency matrix hai. (M³)[2][5] = 4 ka matlab…', [['4 walks with exactly 3 edges from 2 to 5', '2 se 5 tak theek 3 edges wali 4 walks'], ['the distance is 4', 'distance 4 hai'], ['3 walks with 4 edges', '4 edges wali 3 walks']], 0, 'The power is the number of edges, the entry the number of walks.', 'Power = edges ki ginti, entry = walks ki ginti.'),
    mcq('With "or/and" (M²)[i][j] = 0. What do you know?', '"or/and" ke saath (M²)[i][j] = 0. Kya pata chala?', [['No walk with exactly 2 edges from i to j', 'i se j tak theek 2 edges ki walk nahi'], ['j can\'t be reached from i', 'i se j tak pahunch hi nahi sakte'], ['There is a direct edge', 'Seedhi edge hai']], 0, 'There may be an edge or a longer walk.', 'Edge ya lambi walk ho sakti hai.'),
  ),

  h('Practice: Bellman–Ford', 'Practice: Bellman–Ford'),
  fn({ en: 'Directed edges `[u, v, w]`, w may be negative. Return the distances from s (`None` for vertices that can\'t be reached), or the string `"cycle"` if a negative cycle can be reached from s.', hi: 'Directed edges `[u, v, w]`, w negative ho sakta hai. s se distances return karo (na pahunche to `None`), ya s se negative cycle mile to string `"cycle"`.', sig: 'bellman_ford(n, edges, s)',
    sol: c`def bellman_ford(n, edges, s):
    dist = [None] * n
    dist[s] = 0
    for r in range(n):
        changed = False
        for u, v, w in edges:
            if dist[u] is not None and (dist[v] is None or dist[u] + w < dist[v]):
                dist[v] = dist[u] + w
                changed = True
        if not changed:
            return dist
    return "cycle"                          # still changing in round n`, ref: c`def bellman_ford(n, edges, s):
    level, best = {s: 0}, {s: 0}
    for k in range(1, 2 * n + 1):
        new = {}
        for u, v, w in edges:
            if u in level:
                new[v] = min(new.get(v, 10 ** 9), level[u] + w)
        for v, d in new.items():
            if d < best.get(v, 10 ** 9):
                best[v] = d
                if k >= n:
                    return "cycle"
        level = new
    return [best.get(v) for v in range(n)]`, gen: '(lambda g: (*g, R.randrange(g[0])))(rand_graph(R, nmax=6, directed=True, weighted=True, wlo=-2, whi=8))', ex: ['bellman_ford(4, [[0, 1, 4], [0, 2, 6], [2, 1, -3]], 0) == [0, 3, 6, None]', 'bellman_ford(2, [[0, 1, 1], [1, 0, -2]], 0) == "cycle"'] }),
  fn({ en: 'Return the vertices of some **negative cycle** in order (each points to the next, the last to the first), or `[]`. Any one is accepted. (Start with distance 0 everywhere, remember parents; a vertex that still changes in round n leads backwards into the cycle.)', hi: 'Kisi **negative cycle** ke vertices kram mein (har ek agle ki taraf, aakhri pehle ki) ya `[]` return karo. Koi bhi chalega. (Har jagah distance 0 se shuru, parents yaad rakho; round n mein bhi badalne wala vertex peeche jaakar cycle mein le jaata hai.)', sig: 'negative_cycle(n, edges)', mode: 'lambda g, w, a: g == [] if w == [] else isinstance(g, list) and len(g) > 1 and len(set(g)) == len(g) and (lambda e: all((u, v) in e for u, v in zip(g, g[1:] + g[:1])) and sum(e[u, v] for u, v in zip(g, g[1:] + g[:1])) < 0)({(u, v): x for u, v, x in a[1]})',
    sol: c`def negative_cycle(n, edges):
    dist, parent, last = [0] * n, [-1] * n, -1
    for _ in range(n):
        last = -1
        for u, v, w in edges:
            if dist[u] + w < dist[v]:
                dist[v], parent[v], last = dist[u] + w, u, v
    if last == -1:
        return []
    for _ in range(n):                      # walk back until we are certainly on the cycle
        last = parent[last]
    ring, v = [last], parent[last]
    while v != last:
        ring.append(v)
        v = parent[v]
    return ring[::-1]`, gen: 'rand_graph(R, nmax=6, directed=True, weighted=True, wlo=-3, whi=8)', ex: ['sorted(negative_cycle(4, [[0, 1, 2], [1, 2, -4], [2, 0, 1], [2, 3, -9]])) == [0, 1, 2]', 'negative_cycle(2, [[0, 1, -5]]) == []'] }),
  fn({ en: '**Free money.** `rates[i][j]` = how much of currency j you get for one unit of currency i (`rates[i][i] = 1`). Is there a round trip that turns 1 unit into more than 1.000001? (Products of rates: work like Floyd–Warshall with "largest product".)', hi: '**Muft ka paisa.** `rates[i][j]` = currency i ki ek unit ke badle currency j kitni milti hai (`rates[i][i] = 1`). Kya aisa chakkar hai jo 1 unit ko 1.000001 se zyada bana de? (Rates ke products: "sabse bada product" ke saath Floyd–Warshall jaisa.)', sig: 'free_money(rates)', one: true,
    sol: c`def free_money(rates):
    n = len(rates)
    best = [row[:] for row in rates]
    for k in range(n):
        for i in range(n):
            for j in range(n):
                best[i][j] = max(best[i][j], best[i][k] * best[k][j])
    return any(best[i][i] > 1.000001 for i in range(n))`, ref: c`def free_money(rates):
    from itertools import permutations
    n = len(rates)
    for k in range(2, n + 1):
        for q in permutations(range(n), k):
            x = 1
            for a, b in zip(q, q[1:] + q[:1]):
                x *= rates[a][b]
            if x > 1.000001:
                return True
    return False`, gen: '(lambda n, val: [[1 if i == j else val[i] / val[j] * R.choice([1, 0.99, 0.95, 0.9, 1.02 if R.random() < 0.3 else 0.97]) for j in range(n)] for i in range(n)])(*(lambda n: (n, [R.choice([1, 2, 5, 80, 90]) for _ in range(n)]))(R.randint(1, 4)))', ex: ['free_money([[1, 0.5, 40], [1.9, 1, 85], [0.024, 0.0115, 1]]) == True', 'free_money([[1, 0.5], [1.9, 1]]) == False'] }),
  fn({ en: '**Rules about times.** Each rule `[i, j, c]` says: x_j − x_i ≤ c (whole numbers). Return a list x_0 … x_{n−1} that fulfils all rules, or `[]`. Any correct list is accepted. (Edges i → j with weight c, start with 0 everywhere: the Bellman–Ford distances are a solution!)', hi: '**Times ke niyam.** Har niyam `[i, j, c]` kehta hai: x_j − x_i ≤ c (poore numbers). Saare niyam maanne wali list x_0 … x_{n−1} ya `[]` return karo. Koi bhi sahi list chalegi. (Edges i → j weight c ke saath, har jagah 0 se shuru: Bellman–Ford distances hi solution hain!)', sig: 'fit_times(n, rules)', mode: 'lambda g, w, a: g == [] if w == [] else isinstance(g, list) and len(g) == a[0] and all(g[j] - g[i] <= x for i, j, x in a[1])',
    sol: c`def fit_times(n, rules):
    x = [0] * n
    for _ in range(n + 1):
        changed = False
        for i, j, limit in rules:
            if x[i] + limit < x[j]:
                x[j] = x[i] + limit
                changed = True
        if not changed:
            return x
    return []                                # a negative cycle: the rules contradict each other`, gen: '(lambda g: (g[0], g[1]))(rand_graph(R, nmax=6, directed=True, weighted=True, wlo=-3, whi=6))', ex: ['fit_times(2, [[0, 1, -3]]) != []', 'fit_times(2, [[0, 1, -3], [1, 0, 2]]) == []'] }),

  h('Practice: all pairs', 'Practice: saare pairs'),
  fn({ en: 'Directed graph, weights may be negative, but there is no negative cycle. Return the matrix of all shortest distances (`None` = no way; distance to itself 0).', hi: 'Directed graph, weights negative ho sakte hain par negative cycle nahi. Saari shortest distances ki matrix return karo (`None` = raasta nahi; khud tak 0).', sig: 'floyd_warshall(n, edges)',
    sol: c`def floyd_warshall(n, edges):
    INF = float("inf")
    dist = [[0 if i == j else INF for j in range(n)] for i in range(n)]
    for u, v, w in edges:
        dist[u][v] = min(dist[u][v], w)
    for k in range(n):
        for i in range(n):
            for j in range(n):
                if dist[i][k] + dist[k][j] < dist[i][j]:
                    dist[i][j] = dist[i][k] + dist[k][j]
    return [[d if d < INF else None for d in row] for row in dist]`, ref: c`def floyd_warshall(n, edges):
    out = []
    for s in range(n):
        d = [None] * n
        d[s] = 0
        for _ in range(n):
            for u, v, w in edges:
                if d[u] is not None and (d[v] is None or d[u] + w < d[v]):
                    d[v] = d[u] + w
        out.append(d)
    return out`, gen: '(lambda g, z: (g[0], [[u, v, w + z[u] - z[v]] for u, v, w in g[1]]))(*(lambda g: (g, rand_list(R, g[0], 0, 6)))(rand_graph(R, nmax=6, directed=True, weighted=True)))', ex: ['floyd_warshall(3, [[0, 1, 4], [1, 2, -2], [0, 2, 3]]) == [[0, 4, 2], [None, 0, -2], [None, None, 0]]'] }),
  fn({ en: '**In which order do the new edges appear?** Transitive closure: for k = 0, 1, …, for i, for j (each growing): if i, j, k are different, i→k and k→j are there and i→j isn\'t, add i→j. Return the added edges `(i, j)` in this order.', hi: '**Nayi edges kis kram mein aati hain?** Transitive closure: k = 0, 1, …, phir i, phir j (sab badhte): agar i, j, k alag hon, i→k aur k→j hon aur i→j na ho, to i→j jodo. Judi edges `(i, j)` isi kram mein return karo.', sig: 'closure_log(n, edges)',
    sol: c`def closure_log(n, edges):
    there, log = {tuple(e) for e in edges}, []
    for k in range(n):
        for i in range(n):
            if i != k and (i, k) in there:
                for j in range(n):
                    if j not in (i, k) and (k, j) in there and (i, j) not in there:
                        there.add((i, j))
                        log.append((i, j))
    return log`, gen: 'rand_graph(R, directed=True, m=R.randint(0, 10))', ex: ['closure_log(4, [[0, 1], [1, 2], [2, 3]]) == [(0, 2), (0, 3), (1, 3)]'] }),
  fn({ en: '**Fast closure with bit masks.** Return the list `reach`, `reach[i]` = integer whose bit j is 1 if j can be reached from i over at least one edge. n up to 400: use `reach[i] |= reach[k]` for whole rows.', hi: '**Bit masks se tez closure.** List `reach` return karo, `reach[i]` = integer jiska bit j 1 hai agar i se j tak kam se kam ek edge se pahunch sakein. n 400 tak: poori rows ke liye `reach[i] |= reach[k]`.', sig: 'closure_masks(n, edges)',
    sol: c`def closure_masks(n, edges):
    reach = [0] * n
    for u, v in edges:
        reach[u] |= 1 << v
    for k in range(n):
        row, bit = reach[k], 1 << k
        for i in range(n):
            if reach[i] & bit:               # i gets to k, so also to everything k gets to
                reach[i] |= row
    return reach`, ref: c`def closure_masks(n, edges):
    out = []
    for s in range(n):
        seen, todo = set(), [s]
        for u in todo:
            for a, b in edges:
                if a == u and b not in seen:
                    seen.add(b)
                    todo.append(b)
        out.append(sum(1 << v for v in seen))
    return out`, gen: 'rand_graph(R, directed=True)', big: '(400, [[i, (i * 7 + 1) % 400] for i in range(400)] + [[i, (i * 3 + 2) % 400] for i in range(400)])', limit: 3, ex: ['closure_masks(3, [[0, 1], [1, 2]]) == [6, 4, 0]'] }),
  fn({ en: 'A new two-way road u–v of length w is opened. `dist` is the symmetric matrix of the shortest distances before (all pairs connected). Return the new matrix in O(n²).', hi: 'Nayi two-way road u–v, length w, khuli. `dist` pehle ki shortest distances ki symmetric matrix hai (sab jude). Nayi matrix O(n²) mein return karo.', sig: 'open_road(dist, u, v, w)',
    sol: c`def open_road(dist, u, v, w):
    n = len(dist)
    return [[min(dist[i][j], dist[i][u] + w + dist[v][j], dist[i][v] + w + dist[u][j]) for j in range(n)] for i in range(n)]`, gen: '(lambda g: (lambda d: ([[d[min(i, j)][max(i, j)] for j in range(g[0])] for i in range(g[0])], *R.sample(range(g[0]), 2), R.randint(1, 5)))((lambda x: [[abs(x[i] - x[j]) for j in range(g[0])] for i in range(g[0])])([R.randint(0, 40) for _ in range(g[0])])))(rand_graph(R, n=R.randint(2, 6)))', ex: ['open_road([[0, 9, 5], [9, 0, 4], [5, 4, 0]], 0, 1, 2) == [[0, 2, 5], [2, 0, 4], [5, 4, 0]]'] }),
  fn({ en: 'Undirected weighted roads. Return the city from which the fewest other cities can be reached within distance `limit` (ties: the **largest** number).', hi: 'Undirected weighted roads. Wo city return karo jahan se `limit` distance mein sabse kam doosri cities tak pahunchein (barabari: **sabse bada** number).', sig: 'quietest_city(n, edges, limit)',
    sol: c`def quietest_city(n, edges, limit):
    INF = float("inf")
    d = [[0 if i == j else INF for j in range(n)] for i in range(n)]
    for u, v, w in edges:
        d[u][v] = d[v][u] = w
    for k in range(n):
        for i in range(n):
            for j in range(n):
                d[i][j] = min(d[i][j], d[i][k] + d[k][j])
    return min(range(n), key=lambda i: (sum(x <= limit for x in d[i]), -i))`, gen: '(lambda g: (*g, R.randint(1, 15)))(rand_graph(R, weighted=True))', ex: ['quietest_city(4, [[1, 3, 6], [0, 3, 3], [2, 3, 5], [0, 1, 7]], 2) == 3', 'quietest_city(3, [[0, 2, 6], [1, 2, 5]], 1) == 2'] }),
  fn({ en: 'Changing letter `a[i]` into `b[i]` costs `cost[i]` (any number of times). Return the smallest cost to turn `source` into `target` (same length), or -1.', hi: 'Letter `a[i]` ko `b[i]` banane ka kharcha `cost[i]` (kitni bhi baar). `source` ko `target` (same length) banane ka sabse kam kharcha ya -1 return karo.', sig: 'conversion_cost(source, target, a, b, cost)',
    sol: c`def conversion_cost(source, target, a, b, cost):
    letters = sorted(set(source + target) | set(a) | set(b))
    INF = float("inf")
    d = {x: {y: 0 if x == y else INF for y in letters} for x in letters}
    for x, y, w in zip(a, b, cost):
        d[x][y] = min(d[x][y], w)
    for k in letters:
        for i in letters:
            for j in letters:
                d[i][j] = min(d[i][j], d[i][k] + d[k][j])
    total = sum(d[x][y] for x, y in zip(source, target))
    return total if total < INF else -1`, ref: c`def conversion_cost(source, target, a, b, cost):
    def best(x, y):
        d = {x: 0}
        for _ in range(8):
            for p, q, w in zip(a, b, cost):
                if p in d:
                    d[q] = min(d.get(q, 10 ** 9), d[p] + w)
        return d.get(y, 10 ** 9)
    t = sum(best(x, y) for x, y in zip(source, target))
    return t if t < 10 ** 9 else -1`, gen: '(lambda n, m: (rand_str(R, n, "abcd"), rand_str(R, n, "abcd"), [R.choice("abcde") for _ in range(m)], [R.choice("abcde") for _ in range(m)], rand_list(R, m, 1, 20)))(R.randint(1, 4), R.randint(3, 12))', ex: ['conversion_cost(\'c\', \'d\', [\'c\', \'a\', \'a\'], [\'d\', \'a\', \'c\'], [5, 2, 3]) == 5', 'conversion_cost(\'b\', \'b\', [\'e\', \'e\', \'d\'], [\'b\', \'a\', \'d\'], [8, 8, 9]) == 0'] }),
  fn({ en: 'n ≤ 6 branches, undirected roads `[u, v, w]` (maybe parallel). Some branches (also none or all) may be closed; their roads vanish. In how many ways can that be done so that all remaining ones are at distance ≤ `limit` from each other?', hi: 'n ≤ 6 branches, undirected roads `[u, v, w]` (shayad parallel). Kuch branches (koi nahi ya saari bhi) band kar sakte hain; unki roads gayab. Kitne tareekon se ki baaki sab ek doosre se ≤ `limit` distance par hon?', sig: 'closing_sets(n, limit, roads)', n: 30,
    sol: c`def closing_sets(n, limit, roads):
    INF, good = float("inf"), 0
    for mask in range(1 << n):
        stay = [v for v in range(n) if mask >> v & 1]
        d = [[0 if i == j else INF for j in range(n)] for i in range(n)]
        for u, v, w in roads:
            if mask >> u & 1 and mask >> v & 1:
                d[u][v] = d[v][u] = min(d[u][v], w)
        for k in stay:
            for i in stay:
                for j in stay:
                    d[i][j] = min(d[i][j], d[i][k] + d[k][j])
        good += all(d[i][j] <= limit for i in stay for j in stay)
    return good`, gen: '(lambda g: (g[0], R.randint(1, 12), g[1]))(rand_graph(R, nmax=5, weighted=True))', ex: ['closing_sets(4, 11, [[0, 3, 3], [0, 2, 1], [1, 3, 3]]) == 11', 'closing_sets(3, 5, [[1, 2, 2], [0, 2, 6]]) == 5'] }),
  fn({ en: 'Return the length of the **cheapest round trip** (directed cycle, at least one edge) in a directed graph with positive weights, or -1.', hi: 'Positive weights wale directed graph mein **sabse saste round trip** (directed cycle, kam se kam ek edge) ki length ya -1 return karo.', sig: 'cheapest_round_trip(n, edges)',
    sol: c`def cheapest_round_trip(n, edges):
    INF = float("inf")
    d = [[INF] * n for _ in range(n)]              # the diagonal starts with infinity, not 0
    for u, v, w in edges:
        d[u][v] = min(d[u][v], w)
    for k in range(n):
        for i in range(n):
            for j in range(n):
                d[i][j] = min(d[i][j], d[i][k] + d[k][j])
    best = min(d[i][i] for i in range(n))
    return best if best < INF else -1`, ref: c`def cheapest_round_trip(n, edges):
    from itertools import permutations
    e = {(u, v): w for u, v, w in edges}
    best = -1
    for k in range(2, n + 1):
        for q in permutations(range(n), k):
            ps = list(zip(q, q[1:] + q[:1]))
            if all(x in e for x in ps):
                s = sum(e[x] for x in ps)
                best = s if best == -1 else min(best, s)
    return best`, gen: 'rand_graph(R, nmax=5, weighted=True, directed=True)', ex: ['cheapest_round_trip(3, [[0, 1, 2], [1, 2, 3], [2, 0, 1], [1, 0, 7]]) == 6', 'cheapest_round_trip(2, [[0, 1, 2]]) == -1'] }),
  prog({ en: '**City lights.** Read n and m, then m directed roads `u v w` (from 1; a later road u v **replaces** an earlier one), then q and q questions `a b`. Print the shortest distance for each, -1 if there is no way.', hi: '**City lights.** n aur m padho, phir m directed roads `u v w` (1 se; baad ki road u v pehle wali ko **badal** deti hai), phir q aur q sawaal `a b`. Har ek ki shortest distance print karo, raasta na ho to -1.',
    sol: c`n, m = map(int, input().split())
INF = float("inf")
d = [[0 if i == j else INF for j in range(n + 1)] for i in range(n + 1)]
for _ in range(m):
    u, v, w = map(int, input().split())
    if u != v:
        d[u][v] = w
for k in range(1, n + 1):
    for i in range(1, n + 1):
        if d[i][k] < INF:
            for j in range(1, n + 1):
                if d[i][k] + d[k][j] < d[i][j]:
                    d[i][j] = d[i][k] + d[k][j]
for _ in range(int(input())):
    a, b = map(int, input().split())
    print(d[a][b] if d[a][b] < INF else -1)`, inputs: ['3 4\n1 2 8\n2 3 5\n1 2 6\n3 1 4\n3\n1 3\n2 1\n3 2'], gen: '(lambda g, q: f"{g[0]} {len(g[1])}\\n" + "".join(f"{u + 1} {v + 1} {w}\\n" for u, v, w in g[1]) + f"{q}\\n" + "".join(f"{R.randint(1, g[0])} {R.randint(1, g[0])}\\n" for _ in range(q)))(rand_graph(R, weighted=True, directed=True), R.randint(1, 6))' }),
  prog({ en: '**Routing tables.** Each line `node : neighbour neighbour …` describes a computer network (links work in both directions; the names are addresses). For every node print a line `node` and then, for each **other** reachable node in sorted order, `  target via next`, where `next` is the neighbour to which the packet must be sent first on a way with the fewest hops (ties: the alphabetically smallest neighbour). Nodes in sorted order. Read until the input ends.', hi: '**Routing tables.** Har line `node : neighbour neighbour …` ek computer network batati hai (links dono taraf; naam addresses hain). Har node ke liye line `node` print karo, phir har **doosre** pahunchne wale node ke liye sorted kram mein `  target via next`, jahan `next` wo neighbour hai jise packet pehle bhejna hai sabse kam hops wale raaste par (barabari: alphabet mein sabse chhota). Nodes sorted. Input khatam hone tak padho.',
    sol: c`import sys
from collections import deque

near = {}
for line in sys.stdin:
    if not line.strip():
        continue
    node, _, rest = line.split(None, 2) if len(line.split()) > 2 else (*line.split()[:2], "")
    near.setdefault(node, set())
    for x in rest.split():
        near[node].add(x)
        near.setdefault(x, set()).add(node)
for start in sorted(near):
    print(start)
    dist, first = {start: 0}, {}
    queue = deque([start])
    while queue:
        u = queue.popleft()
        for v in sorted(near[u]):
            hop = v if u == start else first[u]
            if v not in dist:
                dist[v], first[v] = dist[u] + 1, hop
                queue.append(v)
            elif dist[v] == dist[u] + 1:
                first[v] = min(first[v], hop)          # an equally short way over a smaller neighbour
    for v in sorted(first):
        print(f"  {v} via {first[v]}")`, inputs: ['10.0.0.1 : 10.0.0.2 10.0.0.3\n10.0.0.2 : 10.0.0.4\n10.0.0.3 : 10.0.0.4', 'a : b\nc :'], gen: '(lambda g: "\\n".join("10.0.0." + str(u + 1) + " : " + " ".join("10.0.0." + str(b + 1) for a, b in g[1] if a == u) for u in range(g[0])))(rand_graph(R, nmax=6))' }),

  h('Practice: powers of matrices', 'Practice: matrices ki powers'),
  fn({ en: 'Return the matrix that gives for all pairs the number of walks with **exactly** p edges (directed 0/1 adjacency matrix, p ≥ 0 up to 10⁹) modulo 10⁹ + 7.', hi: 'Saare pairs ke liye **theek** p edges wali walks ki ginti ki matrix return karo (directed 0/1 adjacency matrix, p ≥ 0, 10⁹ tak) modulo 10⁹ + 7.', sig: 'walks_with_edges(matrix, p)',
    sol: c`def walks_with_edges(matrix, p):
    n, MOD = len(matrix), 10 ** 9 + 7

    def times(a, b):
        cols = list(zip(*b))
        return [[sum(x * y for x, y in zip(row, col)) % MOD for col in cols] for row in a]

    out = [[int(i == j) for j in range(n)] for i in range(n)]       # 0 edges: only staying
    while p:
        if p & 1:
            out = times(out, matrix)
        matrix = times(matrix, matrix)
        p >>= 1
    return out`, ref: c`def walks_with_edges(matrix, p):
    n = len(matrix)
    out = [[int(i == j) for j in range(n)] for i in range(n)]
    for _ in range(p):
        out = [[sum(out[i][k] * matrix[k][j] for k in range(n)) % (10 ** 9 + 7) for j in range(n)] for i in range(n)]
    return out`, gen: '(lambda n: ([[R.randint(0, 1) for _ in range(n)] for _ in range(n)], R.randint(0, 9)))(R.randint(1, 4))', big: '([[1, 1, 0], [0, 1, 1], [1, 0, 1]], 10 ** 9)', ex: ['walks_with_edges([[0, 1], [1, 1]], 3) == [[1, 2], [2, 3]]'] }),
  fn({ en: 'Shortest distances with **exactly** p edges: `w[i][j]` = weight of the edge i → j or `None`. Return the matrix (`None` = no such walk). Use "min and +" instead of "+ and ·", and squaring.', hi: '**Theek** p edges ke saath shortest distances: `w[i][j]` = edge i → j ka weight ya `None`. Matrix return karo (`None` = aisi walk nahi). "+ aur ·" ke bajaye "min aur +", aur squaring.', sig: 'exact_edges(w, p)',
    sol: c`def exact_edges(w, p):
    n, INF = len(w), float("inf")

    def times(a, b):
        return [[min(a[i][k] + b[k][j] for k in range(n)) for j in range(n)] for i in range(n)]

    base = [[INF if x is None else x for x in row] for row in w]
    out = [[0 if i == j else INF for j in range(n)] for i in range(n)]
    while p:
        if p & 1:
            out = times(out, base)
        base = times(base, base)
        p >>= 1
    return [[None if x == INF else x for x in row] for row in out]`, ref: c`def exact_edges(w, p):
    n = len(w)
    out = []
    for s in range(n):
        d = {s: 0}
        for _ in range(p):
            new = {}
            for u, x in d.items():
                for v in range(n):
                    if w[u][v] is not None:
                        new[v] = min(new.get(v, 10 ** 9), x + w[u][v])
            d = new
        out.append([d.get(v) for v in range(n)])
    return out`, gen: '(lambda n: ([[R.choice([None, R.randint(1, 9)]) for _ in range(n)] for _ in range(n)], R.randint(0, 8)))(R.randint(1, 4))', ex: ['exact_edges([[None, 2, 9], [None, None, 3], [1, None, None]], 2) == [[10, None, 5], [4, None, None], [None, 3, 10]]'] }),
);
