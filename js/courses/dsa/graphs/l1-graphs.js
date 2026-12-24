// DSA › Graphs › 1. Graphs from zero. Original lesson for CodeSeekho.
import { c, p, h, tip, warn, ex, quiz, mcq, out, fn, cls, prog, lesson } from '../kit.js';

const UG = 'rand_graph(R)', DG = 'rand_graph(R, directed=True)';
// operations for a small directed or undirected graph with vertices "A".."E"
const VS = '["A", "B", "C", "D"]';

export default lesson('graphs', 'Graphs from zero: dots and lines', 'Graphs shuru se: bindu aur lines',
  p(`Draw a dot for every person of your class. Draw a line between two dots if the two are friends. You have drawn a **graph**. That is all a graph is: **things** and **connections between things**.

| Things (vertices, nodes) | Connections (edges) |
|---|---|
| cities | roads |
| people | friendship |
| web pages | links |
| courses | "must be done before" |
| cells of a maze | open passages |

Lists, trees and grids are graphs, too, with special rules. A general graph has **no** rules: no root, no order, circles are allowed, parts may hang loose. That is why graphs can describe nearly everything, and why so many interview questions are graph questions in disguise.`,
    `Apni class ke har insaan ke liye ek bindu banao. Do log dost hon to unke bindu ke beech line kheencho. Tumne **graph** bana diya. Graph bas yahi hai: **cheezein** aur **cheezon ke beech connections**.

| Cheezein (vertices, nodes) | Connections (edges) |
|---|---|
| shehar | sadkein |
| log | dosti |
| web pages | links |
| courses | "pehle karna zaroori" |
| maze ki cells | khule raaste |

Lists, trees aur grids bhi graphs hain, khaas niyamon ke saath. Aam graph mein **koi** niyam nahi: root nahi, kram nahi, circles chalte hain, hisse alag latak sakte hain. Isiliye graphs lagbhag sab kuch bata sakte hain, aur isiliye itne interview sawaal chhupe hue graph sawaal hote hain.`),
  h('The words you need', 'Zaroori shabd'),
  p(`\`\`\`
   A ─── B        E           undirected graph
   │   ╱ │        │           vertices: A B C D E F    (n = 6)
   │ ╱   │        │           edges: AB AC BC BD EF    (m = 5)
   C     D        F
\`\`\`

- **Neighbours** (adjacent vertices): joined by an edge. The neighbours of B are A, C, D.
- **Degree** of a vertex: number of its edges. deg(B) = 3. The sum of all degrees is **2m**, because each edge has two ends.
- **Path**: a way along edges, A → B → D. **Cycle**: a path that comes back to its start, A → B → C → A.
- **Connected**: you can get from everywhere to everywhere. This graph is not; it has two **connected components**: {A, B, C, D} and {E, F}.
- **Directed** graph (digraph): edges are one-way streets, drawn as arrows. Then there is an **in-degree** and an **out-degree**, and the sum of all in-degrees = sum of all out-degrees = m.
- **Weighted** graph: each edge carries a number (length, price, time).
- **Simple** graph: no edge from a vertex to itself, no two parallel edges. A simple undirected graph with n vertices has at most **n(n − 1)/2** edges, a directed one n(n − 1).
- A **tree** is a connected graph without cycles. It has exactly n − 1 edges.`,
    `\`\`\`
   A ─── B        E           undirected graph
   │   ╱ │        │           vertices: A B C D E F    (n = 6)
   │ ╱   │        │           edges: AB AC BC BD EF    (m = 5)
   C     D        F
\`\`\`

- **Neighbours** (adjacent vertices, padosi): edge se jude. B ke neighbours A, C, D.
- Vertex ki **degree**: uski edges ki ginti. deg(B) = 3. Saari degrees ka jod **2m** hai, kyunki har edge ke do sire hain.
- **Path**: edges par raasta, A → B → D. **Cycle**: path jo wapas start par aaye, A → B → C → A.
- **Connected**: kahin se bhi kahin bhi ja sakte ho. Ye graph nahi hai; iske do **connected components** hain: {A, B, C, D} aur {E, F}.
- **Directed** graph (digraph): edges one-way sadkein hain, teer se dikhate hain. Tab **in-degree** aur **out-degree** hoti hain, aur saari in-degrees ka jod = saari out-degrees ka jod = m.
- **Weighted** graph: har edge par ek number (lambai, daam, time).
- **Simple** graph: vertex se khud tak edge nahi, do parallel edges nahi. n vertices wale simple undirected graph mein zyada se zyada **n(n − 1)/2** edges, directed mein n(n − 1).
- **Tree** = connected graph bina cycle. Usme theek n − 1 edges.`),
  h('How do you store a graph?', 'Graph ko store kaise karein?'),
  ex('The same graph in four ways', 'Wahi graph chaar tareekon se', c`n = 4                                              # vertices 0, 1, 2, 3
edges = [(0, 1), (0, 2), (1, 2), (2, 3)]           # 1) edge list: just write down all edges

adj = [[] for _ in range(n)]                       # 2) adjacency list: for each vertex its neighbours
for u, v in edges:
    adj[u].append(v)
    adj[v].append(u)                               # undirected: write it on both sides!
print("adjacency list:", adj)

matrix = [[0] * n for _ in range(n)]               # 3) adjacency matrix: a table, 1 = there is an edge
for u, v in edges:
    matrix[u][v] = matrix[v][u] = 1
print("matrix:")
for row in matrix:
    print("  ", *row)

near = {u: {} for u in range(n)}                   # 4) adjacency map: neighbours as dictionary keys
for u, v in edges:
    near[u][v] = near[v][u] = 5                    # the value can be the weight of the edge
print("map of 2:", near[2])

print("degree of 2:", len(adj[2]), "=", sum(matrix[2]))
print("edge 1-3?", 3 in adj[1], matrix[1][3], 3 in near[1])`,
    `- **Edge list**: smallest, but to find the neighbours of one vertex you must read all m edges.
- **Adjacency list**: the usual choice. Neighbours are at hand at once.
- **Matrix**: "is there an edge u–v?" in one step, but n² cells, even if there are few edges.
- **Adjacency map**: neighbours at hand **and** the question for one edge in O(1). The most comfortable one in Python.
- The classic mistake: for an undirected graph the edge is entered only on **one** side.`,
    `- **Edge list**: sabse chhoti, par ek vertex ke neighbours ke liye saari m edges padhni padti hain.
- **Adjacency list**: aam pasand. Neighbours turant haath mein.
- **Matrix**: "kya u–v edge hai?" ek kadam mein, par n² cells, chahe edges kam hon.
- **Adjacency map**: neighbours haath mein **aur** ek edge ka sawaal O(1) mein. Python mein sabse aaraamdaayak.
- Classic galti: undirected graph mein edge sirf **ek** taraf likhna.`),
  p(`**Which one when?** (n vertices, m edges, deg = degree)

| | Edge list | Adjacency list | Adjacency map | Matrix |
|---|---|---|---|---|
| space | n + m | n + m | n + m | **n²** |
| is there an edge u–v? | m | min deg | **1** (expected) | **1** |
| all neighbours of v | m | deg(v) | deg(v) | n |
| add an edge | 1 | 1 | 1 | 1 |
| remove an edge | m | deg | **1** | 1 |
| remove a vertex | m | deg(v) with links to the other side | **deg(v)** | n² |

A graph with few edges (m near n) is called **sparse**, one with many (m near n²) **dense**. Road maps and social networks are sparse: 10 000 cities with 20 000 roads need 100 million cells in a matrix, but only some ten thousand entries in lists.`,
    `**Kab kaunsa?** (n vertices, m edges, deg = degree)

| | Edge list | Adjacency list | Adjacency map | Matrix |
|---|---|---|---|---|
| jagah | n + m | n + m | n + m | **n²** |
| kya u–v edge hai? | m | min deg | **1** (expected) | **1** |
| v ke saare neighbours | m | deg(v) | deg(v) | n |
| edge jodna | 1 | 1 | 1 | 1 |
| edge hatana | m | deg | **1** | 1 |
| vertex hatana | m | deg(v), agar doosri taraf ka link ho | **deg(v)** | n² |

Kam edges wala graph (m lagbhag n) **sparse**, zyada wala (m lagbhag n²) **dense** kehlata hai. Road maps aur social networks sparse hain: 10,000 shehar aur 20,000 sadkon ke liye matrix mein 10 crore cells, par lists mein bas kuch dus hazaar entries.`),
  h('A graph class', 'Graph class'),
  ex('Adjacency map as a class', 'Adjacency map class ke roop mein', c`class Graph:
    def __init__(self, directed=False):
        self._out = {}                                     # vertex -> {neighbour: edge value}
        self._in = {} if directed else self._out           # undirected: both names mean the same map

    def add_vertex(self, v):
        self._out.setdefault(v, {})
        self._in.setdefault(v, {})

    def add_edge(self, u, v, value=None):
        self.add_vertex(u)
        self.add_vertex(v)
        self._out[u][v] = value
        self._in[v][u] = value

    def edges(self):
        directed = self._out is not self._in
        seen = set()
        for u, d in self._out.items():
            for v, value in d.items():
                if directed or v not in seen:              # an undirected edge only once
                    yield u, v, value
            seen.add(u)

g = Graph(directed=True)
g.add_edge("Delhi", "Pune", 1450)
g.add_edge("Pune", "Goa", 450)
g.add_edge("Goa", "Delhi", 1900)
print("from Pune:", g._out["Pune"], "  to Pune:", g._in["Pune"])
print(list(g.edges()))`,
    `- For a **directed** graph two maps are kept: who can I reach (\`_out\`), and who reaches me (\`_in\`). So incoming edges are found quickly as well.
- For an **undirected** graph both names point to the **same** dictionary. So the two lines at the end of \`add_edge\` enter the edge on both sides automatically.
- \`edges()\` must not report an undirected edge twice: it skips the neighbours that were already handled.`,
    `- **Directed** graph mein do maps: main kahan ja sakta hoon (\`_out\`), aur mujh tak kaun aata hai (\`_in\`). To aane wali edges bhi jaldi milti hain.
- **Undirected** graph mein dono naam **usi** dictionary ko dikhate hain. To \`add_edge\` ki aakhri do lines apne aap edge dono taraf likh deti hain.
- \`edges()\` undirected edge ko do baar na de: jo neighbours pehle ho chuke unhe chhod deta hai.`),
  tip(`In contests and interviews nearly every solution begins with these three lines: \`adj = [[] for _ in range(n)]\`, the loop over the edges, \`append\` on both sides (or on one, if directed). Learn them by heart. With names instead of numbers: \`defaultdict(list)\`.`,
    `Contests aur interviews mein lagbhag har solution in teen lines se shuru hota hai: \`adj = [[] for _ in range(n)]\`, edges par loop, dono taraf \`append\` (directed ho to ek taraf). Yaad kar lo. Numbers ke bajaye naam hon to \`defaultdict(list)\`.`),
  warn(`Check in every question: does the counting start at **0 or 1**? Is the graph directed? Can it have several parts, parallel edges or loops? With vertices 1 … n take \`range(n + 1)\` lists.`,
    `Har sawaal mein dekho: ginti **0 se ya 1 se**? Graph directed hai? Kai hisse, parallel edges ya loops ho sakte hain? Vertices 1 … n hon to \`range(n + 1)\` lists lo.`),

  quiz(
    mcq('A simple undirected graph has 9 vertices. How many edges can it have at most?', 'Simple undirected graph mein 9 vertices. Zyada se zyada kitni edges?', ['36', '72', '81', '8'], 0, '9 · 8 / 2 = 36.', '9 · 8 / 2 = 36.'),
    mcq('A simple undirected graph has 9 vertices and 4 connected components. The largest possible number of edges?', 'Simple undirected graph: 9 vertices, 4 connected components. Zyada se zyada edges?', ['15', '36', '32', '5'], 0, 'Best: three single vertices and all other 6 together: 6 · 5 / 2 = 15. One big part has more pairs than several middle ones.', 'Sabse achha: teen akele vertices aur baaki 6 saath: 6 · 5 / 2 = 15. Ek bade hisse mein kai beech wale hisson se zyada pairs.'),
    mcq('Six people shake hands; five of them say they shook 3 hands each. The sixth says 2. Is that possible?', 'Chhe log haath milate hain; paanch kehte hain 3-3 baar milaya. Chhatha kehta hai 2. Mumkin?', [['No: the sum 17 of the degrees would be odd', 'Nahi: degrees ka jod 17 odd ho jaata'], ['Yes', 'Haan'], ['Only with a cycle', 'Sirf cycle ke saath']], 0, 'The sum of the degrees is 2m, always even.', 'Degrees ka jod 2m, hamesha even.'),
    mcq('10 000 vertices, 30 000 edges, memory is scarce. Which structure?', '10,000 vertices, 30,000 edges, memory kam. Kaunsa structure?', [['Adjacency list', 'Adjacency list'], ['Adjacency matrix', 'Adjacency matrix'], ['Both need the same', 'Dono barabar']], 0, 'The matrix would need 100 million cells for 30 000 edges.', 'Matrix ko 30,000 edges ke liye 10 crore cells chahiye.'),
    mcq('The same 10 000 vertices, but 40 million of the possible 50 million edges, one bit per cell possible. What saves memory now?', 'Wahi 10,000 vertices, par 5 crore mumkin edges mein se 4 crore, ek cell ek bit mein. Ab memory kisme kam?', [['The matrix with bits: about 12.5 MB', 'Bits wali matrix: lagbhag 12.5 MB'], ['Adjacency lists', 'Adjacency lists'], ['The edge list', 'Edge list']], 0, 'Lists need 80 million entries of several bytes each. For dense graphs the matrix wins.', 'Lists mein 8 crore entries, har ek kai bytes ki. Dense graph mein matrix jeetti hai.'),
    mcq('Memory doesn\'t matter; only the question "is there an edge u–v?" counts, and it must take the same short time in every case.', 'Memory ki parwah nahi; sirf sawaal "kya u–v edge hai?" maayne rakhta hai, aur use har case mein same thoda time lagna chahiye.', [['Adjacency matrix', 'Adjacency matrix'], ['Adjacency lists', 'Adjacency lists'], ['Edge list', 'Edge list']], 0, 'One look into a table: O(1) also in the worst case. (A hash map is O(1) only expected.)', 'Table mein ek nazar: worst case mein bhi O(1). (Hash map sirf expected O(1).)'),
    mcq('A graph is stored as edge list. Why is adding a vertex O(1), but removing one O(m)?', 'Graph edge list mein hai. Vertex jodna O(1), par hatana O(m) kyun?', [['All edges must be searched for those that touch the vertex', 'Us vertex wali edges ke liye saari edges dekhni padti hain'], ['The list must be sorted', 'List sort karni padti hai'], ['Python lists are slow', 'Python lists slow hain']], 0, 'A new vertex has no edges; an old one may have some anywhere in the list.', 'Naye vertex ki koi edge nahi; purane ki edges list mein kahin bhi ho sakti hain.'),
    mcq('Someone keeps only the adjacency matrix and throws the extra list of all edges away. Which operation gets slower?', 'Koi sirf adjacency matrix rakhta hai aur saari edges ki alag list hata deta hai. Kaunsa kaam slow hoga?', [['Listing all edges: n² cells instead of m entries', 'Saari edges dikhana: m entries ke bajaye n² cells'], ['Asking for one edge', 'Ek edge poochhna'], ['Adding an edge', 'Edge jodna']], 0, 'With adjacency **lists** it can be dropped: running over all lists costs only O(n + m).', 'Adjacency **lists** mein use hata sakte hain: saari lists par chalna sirf O(n + m).'),
    out('adj = [[1, 2], [0], [0]]\nprint(sum(len(a) for a in adj) // 2)', '2', 'Sum of the degrees = 4, so 2 edges.', 'Degrees ka jod = 4, to 2 edges.'),
  ),

  h('Practice: building the structures', 'Practice: structures banana'),
  fn({ en: 'Build the adjacency lists of an undirected graph with vertices 0 … n − 1; each list sorted.', hi: 'Vertices 0 … n − 1 wale undirected graph ki adjacency lists banao; har list sorted.', sig: 'adjacency_list(n, edges)',
    sol: c`def adjacency_list(n, edges):
    adj = [[] for _ in range(n)]
    for u, v in edges:
        adj[u].append(v)
        adj[v].append(u)
    return [sorted(a) for a in adj]`, gen: UG, ex: ['adjacency_list(4, [(0, 1), (2, 1)]) == [[1], [0, 2], [1], []]'] }),
  fn({ en: 'Build the adjacency matrix of a **directed** graph (row = from, column = to).', hi: '**Directed** graph ki adjacency matrix banao (row = kahan se, column = kahan tak).', sig: 'adjacency_matrix(n, edges)',
    sol: c`def adjacency_matrix(n, edges):
    matrix = [[0] * n for _ in range(n)]
    for u, v in edges:
        matrix[u][v] = 1
    return matrix`, gen: DG, ex: ['adjacency_matrix(3, [(0, 1), (2, 1)]) == [[0, 1, 0], [0, 0, 0], [0, 1, 0]]'] }),
  fn({ en: 'Turn an adjacency matrix into the sorted edge list. If the matrix is symmetric, treat the graph as undirected and give each edge once as `(u, v)` with u < v; otherwise give all directed edges.', hi: 'Adjacency matrix ko sorted edge list banao. Matrix symmetric ho to graph undirected maano aur har edge ek baar `(u, v)`, u < v; warna saari directed edges do.', sig: 'matrix_to_edges(matrix)', one: true,
    sol: c`def matrix_to_edges(matrix):
    n = len(matrix)
    same = all(matrix[u][v] == matrix[v][u] for u in range(n) for v in range(n))
    return [(u, v) for u in range(n) for v in range(n) if matrix[u][v] and (not same or u < v)]`, ref: c`def matrix_to_edges(matrix):
    n = len(matrix)
    e = {(u, v) for u in range(n) for v in range(n) if matrix[u][v]}
    if all((v, u) in e for u, v in e):
        e = {(min(x), max(x)) for x in e}
    return sorted(e)`, gen: '(lambda g, both: [[int((u, v) in g[1] or (both and (v, u) in g[1])) for v in range(g[0])] for u in range(g[0])])((lambda q: (q[0], {tuple(x) for x in q[1]}))(rand_graph(R, directed=True, nmax=5)), R.random() < 0.5)', ex: ['matrix_to_edges([[0, 1], [1, 0]]) == [(0, 1)]', 'matrix_to_edges([[0, 1], [0, 0]]) == [(0, 1)]'] }),
  fn({ en: 'For a directed graph return two lists: in-degrees and out-degrees.', hi: 'Directed graph ke liye do lists return karo: in-degrees aur out-degrees.', sig: 'in_out_degrees(n, edges)',
    sol: c`def in_out_degrees(n, edges):
    into, out = [0] * n, [0] * n
    for u, v in edges:
        out[u] += 1
        into[v] += 1
    return into, out`, gen: DG, ex: ['in_out_degrees(3, [(0, 1), (0, 2), (1, 2)]) == ([0, 1, 2], [2, 1, 0])'] }),
  fn({ en: '**Turn all arrows round.** Given adjacency lists of a directed graph, return those of the reversed graph, each list sorted.', hi: '**Saare teer ulte karo.** Directed graph ki adjacency lists di hain, ulte graph ki return karo, har list sorted.', sig: 'reverse_graph(adj)', one: true,
    sol: c`def reverse_graph(adj):
    back = [[] for _ in adj]
    for u, targets in enumerate(adj):        # u grows, so the new lists are sorted
        for v in targets:
            back[v].append(u)
    return back`, gen: '(lambda g: [[v for u, v in g[1] if u == x] for x in range(g[0])])(rand_graph(R, directed=True))', ex: ['reverse_graph([[1, 2], [2], []]) == [[], [0], [0, 1]]'] }),
  fn({ en: '**Complement.** Return the sorted edge list `(u, v)`, u < v, of the graph that has exactly the missing edges of the given simple undirected graph.', hi: '**Complement.** Us graph ki sorted edge list `(u, v)`, u < v, return karo jisme diye gaye simple undirected graph ki theek gayab edges hon.', sig: 'missing_edges(n, edges)',
    sol: c`def missing_edges(n, edges):
    there = {frozenset(e) for e in edges}
    return [(u, v) for u in range(n) for v in range(u + 1, n) if frozenset((u, v)) not in there]`, gen: UG, ex: ['missing_edges(4, [(0, 1), (2, 1)]) == [(0, 2), (0, 3), (1, 3), (2, 3)]'] }),
  fn({ en: 'What kind of simple undirected graph is this? Return the first word that fits: `"empty"` (no edges), `"complete"` (all possible edges), `"regular"` (all degrees equal), otherwise `"other"`.', hi: 'Ye kaisa simple undirected graph hai? Pehla sahi shabd return karo: `"empty"` (koi edge nahi), `"complete"` (saari mumkin edges), `"regular"` (saari degrees barabar), warna `"other"`.', sig: 'graph_kind(n, edges)',
    sol: c`def graph_kind(n, edges):
    if not edges:
        return "empty"
    if len(edges) == n * (n - 1) // 2:
        return "complete"
    degree = [0] * n
    for u, v in edges:
        degree[u] += 1
        degree[v] += 1
    return "regular" if len(set(degree)) == 1 else "other"`, gen: 'R.choice([rand_graph(R, nmax=4), (4, [(0, 1), (1, 2), (2, 3), (0, 3)]), (3, [(0, 1), (0, 2), (1, 2)]), (4, [(0, 1), (2, 3)])])', ex: ['graph_kind(4, [(0, 1), (1, 2), (2, 3), (3, 0)]) == "regular"'] }),
  fn({ en: '**Build a graph to order.** Return the edges `[u, v]` of a simple undirected graph with vertices 0 … n − 1, exactly m edges and exactly k connected components, or `[]` if that is impossible (or m = 0 is right). Any correct graph is accepted. (Which m are possible? At least n − k; at most all pairs among n − k + 1 vertices.)', hi: '**Order par graph banao.** Vertices 0 … n − 1 wale simple undirected graph ki edges `[u, v]` return karo jisme theek m edges aur theek k connected components hon, ya asambhav ho (ya m = 0 sahi ho) to `[]`. Koi bhi sahi graph chalega. (Kaunse m mumkin? Kam se kam n − k; zyada se zyada n − k + 1 vertices ke saare pairs.)', sig: 'graph_to_order(n, m, k)', mode: 'lambda g, w, a: g == [] if w == [] else isinstance(g, list) and len({frozenset(e) for e in g}) == len(g) == a[1] and all(0 <= u < a[0] and 0 <= v < a[0] and u != v for u, v in g) and (lambda f: len({min(f(f, {v})) for v in range(a[0])}))(lambda f, s: s if (t := s | {x for e in g if set(e) & s for x in e}) == s else f(f, t)) == a[2]',
    sol: c`def graph_to_order(n, m, k):
    big = n - k + 1                              # k - 1 vertices stay alone, all others hang together
    if k < 1 or big < 1 or not big - 1 <= m <= big * (big - 1) // 2:
        return []
    edges = [[0, v] for v in range(1, big)]      # a star keeps them together ...
    for u in range(1, big):
        for v in range(u + 1, big):
            if len(edges) < m:
                edges.append([u, v])             # ... and the rest fills up
    return edges`, gen: '(lambda n: (n, R.randint(0, n * (n - 1) // 2), R.randint(1, n)))(R.randint(1, 8))', ex: ['len(graph_to_order(10, 15, 4)) == 15', 'graph_to_order(4, 6, 2) == []'] }),
  prog({ en: '**Read a graph** (the standard contest format). The first line has n and m, then m lines `u v` with vertices 1 … n, undirected. Print for each vertex a line `vertex: neighbours` with the neighbours in growing order; without neighbours only `vertex:`.', hi: '**Graph padho** (contest ka standard format). Pehli line mein n aur m, phir m lines `u v`, vertices 1 … n, undirected. Har vertex ke liye line `vertex: neighbours` print karo, neighbours badhte kram mein; na hon to sirf `vertex:`.',
    sol: c`n, m = map(int, input().split())
adj = [[] for _ in range(n + 1)]
for _ in range(m):
    u, v = map(int, input().split())
    adj[u].append(v)
    adj[v].append(u)
for u in range(1, n + 1):
    print(" ".join([f"{u}:"] + [str(v) for v in sorted(adj[u])]))`, inputs: ['4 3\n1 2\n3 1\n2 3'], gen: '(lambda g: f"{g[0]} {len(g[1])}\\n" + "".join(f"{u + 1} {v + 1}\\n" for u, v in g[1]))(rand_graph(R))' }),

  h('Practice: graph classes', 'Practice: graph classes'),
  cls({ name: 'MatrixGraph', en: '**Fixed graph with a matrix.** `MatrixGraph(V, E)`: a list of different names and a list of pairs of names (undirected). Give each name a number (dictionary) and fill a matrix. Methods: `vertex_count()`, `edge_count()`, `has_edge(u, v)` in O(1), `degree(v)`, `neighbours(v)` → list in the order of V.', hi: '**Matrix wala pakka graph.** `MatrixGraph(V, E)`: alag naamon ki list aur naamon ke pairs ki list (undirected). Har naam ko number do (dictionary) aur matrix bharo. Methods: `vertex_count()`, `edge_count()`, `has_edge(u, v)` O(1) mein, `degree(v)`, `neighbours(v)` → V ke kram mein list.',
    starter: c`class MatrixGraph:
    def __init__(self, V, E):
        pass

    def vertex_count(self):
        pass

    def edge_count(self):
        pass

    def has_edge(self, u, v):
        pass

    def degree(self, v):
        pass

    def neighbours(self, v):
        pass
`,
    sol: c`class MatrixGraph:
    def __init__(self, V, E):
        self._names = list(V)
        self._number = {name: i for i, name in enumerate(V)}
        n = len(self._names)
        self._matrix = [[False] * n for _ in range(n)]
        self._m = len(E)
        for u, v in E:
            i, j = self._number[u], self._number[v]
            self._matrix[i][j] = self._matrix[j][i] = True

    def vertex_count(self):
        return len(self._names)

    def edge_count(self):
        return self._m

    def has_edge(self, u, v):
        return self._matrix[self._number[u]][self._number[v]]

    def degree(self, v):
        return sum(self._matrix[self._number[v]])

    def neighbours(self, v):
        return [name for name, there in zip(self._names, self._matrix[self._number[v]]) if there]`,
    ops: '[[(["A", "B", "C", "D"], [("A", "B"), ("C", "A")]), ("vertex_count",), ("edge_count",), ("has_edge", "A", "C"), ("has_edge", "B", "C"), ("degree", "A"), ("neighbours", "A"), ("neighbours", "D")]]', gen: `[(${VS}, R.sample([("A", "B"), ("C", "A"), ("B", "D"), ("D", "C"), ("B", "C"), ("A", "D")], R.randint(0, 6)))] + [R.choice([("has_edge", R.choice("ABCD"), R.choice("ABCD")), ("degree", R.choice("ABCD")), ("neighbours", R.choice("ABCD")), ("edge_count",)]) for _ in range(12)]` }),
  cls({ name: 'EdgeListGraph', en: '**Edge list with fast look-up.** Vertices are the numbers 0 … n − 1. `EdgeListGraph(n, edges)` (undirected, no repetitions) keeps **only a sorted list** of pairs (u, v), u < v. `has_edge(u, v)` in O(log m) by halving; `neighbours(v)` → sorted list, O(m); `remove_vertex(v)` removes all edges at v and returns how many, O(m); `edge_count()`.', hi: '**Tez khoj wali edge list.** Vertices numbers 0 … n − 1. `EdgeListGraph(n, edges)` (undirected, repeat nahi) **sirf pairs (u, v), u < v, ki sorted list** rakhta hai. `has_edge(u, v)` binary search se O(log m); `neighbours(v)` → sorted list, O(m); `remove_vertex(v)` v ki saari edges hatata aur ginti return karta hai, O(m); `edge_count()`.',
    starter: c`class EdgeListGraph:
    def __init__(self, n, edges):
        pass

    def has_edge(self, u, v):
        pass

    def neighbours(self, v):
        pass

    def remove_vertex(self, v):
        pass

    def edge_count(self):
        pass
`,
    sol: c`from bisect import bisect_left

class EdgeListGraph:
    def __init__(self, n, edges):
        self._edges = sorted((min(e), max(e)) for e in edges)

    def has_edge(self, u, v):
        pair = (min(u, v), max(u, v))
        i = bisect_left(self._edges, pair)
        return i < len(self._edges) and self._edges[i] == pair

    def neighbours(self, v):
        return sorted(a + b - v for a, b in self._edges if v in (a, b))

    def remove_vertex(self, v):
        before = len(self._edges)
        self._edges = [e for e in self._edges if v not in e]
        return before - len(self._edges)

    def edge_count(self):
        return len(self._edges)`,
    ops: '[[(4, [(3, 1), (0, 1), (2, 3)]), ("has_edge", 1, 3), ("has_edge", 0, 2), ("neighbours", 1), ("remove_vertex", 1), ("edge_count",), ("neighbours", 3)]]', gen: '(lambda g: [(g[0], [tuple(R.sample(list(e), 2)) for e in g[1]])] + [R.choice([("has_edge", R.randrange(g[0]), R.randrange(g[0])), ("has_edge", R.randrange(g[0]), R.randrange(g[0])), ("neighbours", R.randrange(g[0])), ("edge_count",), ("remove_vertex", R.randrange(g[0]))]) for _ in range(12)])(rand_graph(R))' }),
  cls({ name: 'ListGraph', en: '**Adjacency lists with updates.** An undirected graph that starts empty. `add_vertex(v)` and `add_edge(u, v)` → True, or False if it exists already (add_edge adds missing vertices); `remove_edge(u, v)` → True/False; `remove_vertex(v)` → True/False; `neighbours(v)` → sorted (an unknown vertex: `[]`); `counts()` → (vertices, edges).', hi: '**Updates wali adjacency lists.** Khaali shuru hone wala undirected graph. `add_vertex(v)` aur `add_edge(u, v)` → True, ya pehle se ho to False (add_edge gayab vertices jodta hai); `remove_edge(u, v)` → True/False; `remove_vertex(v)` → True/False; `neighbours(v)` → sorted (anjaan vertex: `[]`); `counts()` → (vertices, edges).',
    starter: c`class ListGraph:
    def __init__(self):
        self._adj = {}              # vertex -> list of neighbours
        self._m = 0

    def add_vertex(self, v):
        pass

    def add_edge(self, u, v):
        pass

    def remove_edge(self, u, v):
        pass

    def remove_vertex(self, v):
        pass

    def neighbours(self, v):
        pass

    def counts(self):
        pass
`,
    sol: c`class ListGraph:
    def __init__(self):
        self._adj = {}              # vertex -> list of neighbours
        self._m = 0

    def add_vertex(self, v):
        if v in self._adj:
            return False
        self._adj[v] = []
        return True

    def add_edge(self, u, v):
        self.add_vertex(u)
        self.add_vertex(v)
        if v in self._adj[u]:
            return False
        self._adj[u].append(v)
        self._adj[v].append(u)
        self._m += 1
        return True

    def remove_edge(self, u, v):
        if u not in self._adj or v not in self._adj[u]:
            return False
        self._adj[u].remove(v)
        self._adj[v].remove(u)
        self._m -= 1
        return True

    def remove_vertex(self, v):
        if v not in self._adj:
            return False
        for u in list(self._adj[v]):           # a copy, because the list changes
            self.remove_edge(u, v)
        del self._adj[v]
        return True

    def neighbours(self, v):
        return sorted(self._adj.get(v, []))

    def counts(self):
        return len(self._adj), self._m`,
    ops: '[[(), ("add_edge", "A", "B"), ("add_edge", "B", "C"), ("add_edge", "B", "A"), ("counts",), ("neighbours", "B"), ("remove_vertex", "B"), ("counts",), ("neighbours", "A"), ("remove_edge", "A", "C")]]', gen: '[()] + [R.choice([("add_edge", *R.sample("ABCDE", 2)), ("add_edge", *R.sample("ABCDE", 2)), ("add_edge", *R.sample("ABCDE", 2)), ("remove_edge", *R.sample("ABCDE", 2)), ("remove_vertex", R.choice("ABCDE")), ("add_vertex", R.choice("ABCDE")), ("neighbours", R.choice("ABCDE")), ("counts",)]) for _ in range(28)]' }),
  cls({ name: 'MapGraph', en: '**The full adjacency map**, directed or undirected. `MapGraph(directed)`; `add_edge(u, v, w)` (adds missing vertices; an existing edge gets the new weight); `weight(u, v)` → weight or None; `degree(v, way)`, way is `"out"` or `"in"` (0 for an unknown vertex); `remove_edge(u, v)` → its weight or None, O(1); `remove_vertex(v)` → number of removed edges (-1 if there is no such vertex), O(degree); `edges()` → sorted list of (u, v, w), undirected ones once with u < v.', hi: '**Poora adjacency map**, directed ya undirected. `MapGraph(directed)`; `add_edge(u, v, w)` (gayab vertices jodta hai; maujood edge ko naya weight); `weight(u, v)` → weight ya None; `degree(v, way)`, way `"out"` ya `"in"` (anjaan vertex: 0); `remove_edge(u, v)` → uska weight ya None, O(1); `remove_vertex(v)` → hataayi edges ki ginti (vertex na ho to -1), O(degree); `edges()` → (u, v, w) ki sorted list, undirected ek baar u < v ke saath.',
    starter: c`class MapGraph:
    def __init__(self, directed):
        self._out = {}
        self._in = {} if directed else self._out
`,
    sol: c`class MapGraph:
    def __init__(self, directed):
        self._out = {}
        self._in = {} if directed else self._out

    def add_edge(self, u, v, w):
        for x in (u, v):
            self._out.setdefault(x, {})
            self._in.setdefault(x, {})
        self._out[u][v] = w
        self._in[v][u] = w

    def weight(self, u, v):
        return self._out.get(u, {}).get(v)

    def degree(self, v, way):
        return len((self._out if way == "out" else self._in).get(v, {}))

    def remove_edge(self, u, v):
        if v not in self._out.get(u, {}):
            return None
        w = self._out[u].pop(v)
        del self._in[v][u]                      # undirected: the entry on the other side
        return w

    def remove_vertex(self, v):
        if v not in self._out:
            return -1
        count = 0
        for u in list(self._out[v]):
            self.remove_edge(v, u)
            count += 1
        for u in list(self._in[v]):             # undirected: already empty
            self.remove_edge(u, v)
            count += 1
        self._out.pop(v)
        self._in.pop(v, None)
        return count

    def edges(self):
        directed = self._out is not self._in
        return sorted((u, v, w) for u, d in self._out.items() for v, w in d.items() if directed or u < v)`,
    ops: '[[(True,), ("add_edge", "A", "B", 5), ("add_edge", "B", "A", 7), ("add_edge", "C", "B", 1), ("weight", "A", "B"), ("degree", "B", "in"), ("degree", "B", "out"), ("remove_vertex", "B"), ("edges",)], [(False,), ("add_edge", "A", "B", 5), ("add_edge", "B", "C", 7), ("weight", "C", "B"), ("remove_edge", "C", "B"), ("edges",), ("remove_vertex", "A"), ("remove_vertex", "A")]]', gen: '[(R.random() < 0.5,)] + [R.choice([("add_edge", *R.sample("ABCD", 2), R.randint(1, 9)), ("add_edge", *R.sample("ABCD", 2), R.randint(1, 9)), ("add_edge", *R.sample("ABCD", 2), R.randint(1, 9)), ("remove_edge", *R.sample("ABCD", 2)), ("remove_vertex", R.choice("ABCD")), ("weight", *R.sample("ABCD", 2)), ("degree", R.choice("ABCD"), R.choice(["in", "out"])), ("edges",)]) for _ in range(30)]' }),

  h('Practice: questions about degrees and neighbours', 'Practice: degrees aur neighbours ke sawaal'),
  fn({ en: 'A star: one centre joined to all others, no other edges. Vertices 1 … n, `edges` given (at least 2). Return the centre in O(1).', hi: 'Star: ek centre sabse juda, aur koi edge nahi. Vertices 1 … n, `edges` diye (kam se kam 2). Centre O(1) mein return karo.', sig: 'star_center(edges)', one: true,
    sol: c`def star_center(edges):
    a, b = edges[0]
    return a if a in edges[1] else b          # the centre is in every edge, so also in the first two`, gen: '(lambda n, mid: R.sample([R.sample([mid, v], 2) for v in range(1, n + 1) if v != mid], n - 1))(*(lambda n: (n, R.randint(1, n)))(R.randint(3, 7)))', ex: ['star_center([[2, 7], [6, 2], [2, 1], [2, 5], [2, 3], [2, 4]]) == 2', 'star_center([[3, 1], [3, 4], [2, 3]]) == 3'] }),
  fn({ en: 'People 1 … n; `trust[i] = [a, b]`: a trusts b. The judge trusts nobody and is trusted by everybody else. Return the judge or -1.', hi: 'Log 1 … n; `trust[i] = [a, b]`: a ko b par bharosa. Judge kisi par bharosa nahi karta aur baaki sab us par karte hain. Judge ya -1 return karo.', sig: 'town_judge(n, trust)',
    sol: c`def town_judge(n, trust):
    score = [0] * (n + 1)
    for a, b in trust:
        score[a] -= 1                          # trusts somebody: can't be the judge
        score[b] += 1
    return next((v for v in range(1, n + 1) if score[v] == n - 1), -1)`, ref: c`def town_judge(n, trust):
    for v in range(1, n + 1):
        if not any(a == v for a, b in trust) and all([u, v] in trust for u in range(1, n + 1) if u != v):
            return v
    return -1`, gen: '(lambda n, j: (n, [[u, v] for u in range(1, n + 1) for v in range(1, n + 1) if u != v and ((v == j and R.random() < 0.95) or (u != j and R.random() < 0.3))]))(*(lambda n: (n, R.randint(1, n)))(R.randint(1, 5)))', ex: ['town_judge(4, [[2, 1], [3, 1], [3, 2], [3, 4], [4, 1]]) == 1', 'town_judge(4, [[1, 2], [3, 2], [4, 2]]) == 2'] }),
  fn({ en: 'In a directed graph **without cycles** return the sorted smallest set of vertices from which all vertices can be reached.', hi: '**Bina cycle** wale directed graph mein vertices ka sabse chhota set (sorted) return karo jisse saare vertices tak pahunch sakein.', sig: 'start_points(n, edges)',
    sol: c`def start_points(n, edges):
    reached = {v for _, v in edges}
    return [v for v in range(n) if v not in reached]      # nobody leads there, so we must begin there`, gen: '(lambda g: (g[0], [[u, v] for u, v in g[1]]))(rand_graph(R))', ex: ['start_points(4, [[0, 2], [0, 3], [0, 1], [1, 3], [1, 2]]) == [0]', 'start_points(7, []) == [0, 1, 2, 3, 4, 5, 6]'] }),
  fn({ en: 'The rank of two different cities = number of roads that touch at least one of them (a road between them counts once). Return the largest rank.', hi: 'Do alag shehron ki rank = un roads ki ginti jo kam se kam ek ko chhuen (unke beech ki road ek baar). Sabse badi rank return karo.', sig: 'best_city_pair(n, roads)',
    sol: c`def best_city_pair(n, roads):
    near = [set() for _ in range(n)]
    for u, v in roads:
        near[u].add(v)
        near[v].add(u)
    return max(len(near[u]) + len(near[v]) - (v in near[u]) for u in range(n) for v in range(u))`, ref: c`def best_city_pair(n, roads):
    return max(sum(u in r or v in r for r in roads) for u in range(n) for v in range(u))`, gen: '(lambda g: (g[0], [list(e) for e in g[1]]))(rand_graph(R, n=R.randint(2, 7)))', ex: ['best_city_pair(4, [[0, 3], [0, 1], [1, 3], [1, 2], [0, 2]]) == 5', 'best_city_pair(6, [[3, 5], [3, 4], [1, 4]]) == 3'] }),
  fn({ en: 'Vertex i has the value `vals[i]`. A star = one vertex and at most k of its neighbours. Return the largest sum of the values of a star.', hi: 'Vertex i ki value `vals[i]`. Star = ek vertex aur uske zyada se zyada k neighbours. Star ki values ka sabse bada jod return karo.', sig: 'best_star(vals, edges, k)',
    sol: c`import heapq

def best_star(vals, edges, k):
    near = [[] for _ in vals]
    for u, v in edges:
        if vals[v] > 0:                        # a neighbour with a negative value never helps
            near[u].append(vals[v])
        if vals[u] > 0:
            near[v].append(vals[u])
    return max(vals[u] + sum(heapq.nlargest(k, near[u])) for u in range(len(vals)))`, ref: c`def best_star(vals, edges, k):
    from itertools import combinations
    best = max(vals)
    for u in range(len(vals)):
        ns = [a + b - u for a, b in edges if u in (a, b)]
        for r in range(min(k, len(ns)) + 1):
            for c in combinations(ns, r):
                best = max(best, vals[u] + sum(vals[x] for x in c))
    return best`, gen: '(lambda g: (rand_list(R, g[0], -5, 9), [list(e) for e in g[1]], R.randint(0, 3)))(rand_graph(R))', ex: ['best_star([4, 0, 9, 2, 2], [[2, 3], [0, 3], [0, 4]], 2) == 15', 'best_star([-1, 8, -4, -1, 9], [], 2) == 9'] }),
  fn({ en: 'Each vertex i has exactly one outgoing edge, to `edges[i]`. The score of a vertex is the sum of the **labels** of all vertices that point to it. Return the vertex with the highest score (ties: the smallest).', hi: 'Har vertex i ki theek ek edge nikalti hai, `edges[i]` tak. Vertex ka score = us par point karne wale saare vertices ke **labels** ka jod. Sabse bade score wala vertex return karo (barabari: sabse chhota).', sig: 'most_pointed(edges)', one: true,
    sol: c`def most_pointed(edges):
    score = [0] * len(edges)
    for u, v in enumerate(edges):
        score[v] += u
    return score.index(max(score))`, gen: '(lambda n: [R.choice([v for v in range(n) if v != u]) for u in range(n)])(R.randint(2, 8))', ex: ['most_pointed([2, 2, 5, 0, 2, 2, 0, 5]) == 2', 'most_pointed([4, 2, 1, 5, 1, 6, 0, 0]) == 0'] }),
  fn({ en: 'Gardens 1 … n, each with **at most 3** paths to others. Plant one of the flowers 1 … 4 in each garden so that joined gardens differ. Any solution is accepted.', hi: 'Gardens 1 … n, har ek se **zyada se zyada 3** raaste. Har garden mein flower 1 … 4 mein se ek lagao taaki jude hue gardens alag hon. Koi bhi sahi solution chalega.', sig: 'plant_flowers(n, paths)', mode: 'lambda g, w, a: isinstance(g, list) and len(g) == a[0] and all(x in (1, 2, 3, 4) for x in g) and all(g[u - 1] != g[v - 1] for u, v in a[1])',
    sol: c`def plant_flowers(n, paths):
    near = [[] for _ in range(n + 1)]
    for u, v in paths:
        near[u].append(v)
        near[v].append(u)
    flower = [0] * (n + 1)
    for u in range(1, n + 1):
        used = {flower[v] for v in near[u]}
        flower[u] = next(f for f in (1, 2, 3, 4) if f not in used)      # 3 neighbours can't use up 4 colours
    return flower[1:]`, gen: '(lambda n, ps: (n, (lambda keep, d: [q for q in ps if d.setdefault(q[0], 0) < 3 and d.setdefault(q[1], 0) < 3 and not (d.update({q[0]: d[q[0]] + 1}) or d.update({q[1]: d[q[1]] + 1}))])([], {})))(*(lambda n: (n, R.sample([[u, v] for u in range(1, n + 1) for v in range(1, u)], R.randint(0, n * (n - 1) // 2))))(R.randint(1, 7)))', cases: '[(4, [[4, 2], [3, 1], [3, 2], [2, 1]]), (5, [[5, 4]])]' }),
  fn({ en: '`left[i]` and `right[i]` are the children of node i (-1 = none). Do all n nodes together form **exactly one** valid binary tree?', hi: '`left[i]` aur `right[i]` node i ke children hain (-1 = nahi). Kya saare n nodes milkar **theek ek** valid binary tree banate hain?', sig: 'is_one_tree(left, right)',
    sol: c`def is_one_tree(left, right):
    n = len(left)
    children = [v for v in left + right if v != -1]
    if len(children) != n - 1 or len(set(children)) != n - 1:
        return False                                     # n - 1 edges, nobody with two parents
    root = (set(range(n)) - set(children)).pop()
    count, stack = 0, [root]
    while stack:
        u = stack.pop()
        count += 1
        stack += [v for v in (left[u], right[u]) if v != -1]
    return count == n                                    # everything hangs on the root: no separate cycle`, ref: c`def is_one_tree(left, right):
    n = len(left)
    def size(u, seen):
        if u == -1:
            return 0
        if u in seen:
            return 10 ** 6
        seen.add(u)
        return 1 + size(left[u], seen) + size(right[u], seen)
    return any(size(r, set()) == n for r in range(n))`, gen: '(lambda n, sp: ([sp.pop() for _ in range(n)], [sp.pop() for _ in range(n)]))(*(lambda n: (n, R.sample([v for v in range(1, n)] + [R.choice([-1, -1, 0, 1 if n > 1 else 0])] + [-1] * n, 2 * n)))(R.randint(1, 4)))', ex: ['is_one_tree([3, -1, -1, 1], [-1, -1, 2, -1]) is False', 'is_one_tree([2, -1, 1], [-1, -1, -1]) is True'] }),
  fn({ en: '**Copy a graph.** A connected graph consists of `Node` objects with `val` and `neighbors` (a list). The helper builds it from adjacency lists, calls your `clone_graph(node)` for vertex 0, and checks that the copy has the same shape and shares no node with the original. Return the copy of the given node.', hi: '**Graph ki copy.** Connected graph `Node` objects se bana hai jinme `val` aur `neighbors` (list) hain. Helper use adjacency lists se banata hai, vertex 0 ke liye tumhara `clone_graph(node)` chalata hai, aur jaanchta hai ki copy ka shape same hai aur koi node original se share nahi. Diye node ki copy return karo.', sig: 'run_clone(adj)', one: true,
    starter: c`class Node:
    def __init__(self, val):
        self.val, self.neighbors = val, []


def clone_graph(node):
    pass


# test helper: leave this part as it is
def run_clone(adj):
    nodes = [Node(i) for i in range(len(adj))]
    for i, targets in enumerate(adj):
        nodes[i].neighbors = [nodes[j] for j in targets]
    copy, seen, shape = clone_graph(nodes[0]), {}, {}
    stack = [copy]
    while stack:
        x = stack.pop()
        if x.val in seen:
            assert seen[x.val] is x, "two different copies of the same node"
            continue
        assert all(x is not old for old in nodes), "the copy contains an original node"
        seen[x.val] = x
        shape[x.val] = [y.val for y in x.neighbors]
        stack += x.neighbors
    return shape
`,
    sol: c`class Node:
    def __init__(self, val):
        self.val, self.neighbors = val, []


def clone_graph(node):
    copies = {node: Node(node.val)}             # original -> copy; also tells what has been seen
    stack = [node]
    while stack:
        old = stack.pop()
        for near in old.neighbors:
            if near not in copies:
                copies[near] = Node(near.val)
                stack.append(near)
            copies[old].neighbors.append(copies[near])
    return copies[node]


def run_clone(adj):
    nodes = [Node(i) for i in range(len(adj))]
    for i, targets in enumerate(adj):
        nodes[i].neighbors = [nodes[j] for j in targets]
    copy, seen, shape = clone_graph(nodes[0]), {}, {}
    stack = [copy]
    while stack:
        x = stack.pop()
        if x.val in seen:
            assert seen[x.val] is x, "two different copies of the same node"
            continue
        assert all(x is not old for old in nodes), "the copy contains an original node"
        seen[x.val] = x
        shape[x.val] = [y.val for y in x.neighbors]
        stack += x.neighbors
    return shape`, ref: c`def run_clone(adj):
    return {i: list(t) for i, t in enumerate(adj)}`, gen: '(lambda g: [[a + b - u for a, b in g[1] if u in (a, b)] for u in range(g[0])])(rand_graph(R, connected=True))', ex: ['run_clone([[1, 2], [0], [0]]) == {0: [1, 2], 1: [0], 2: [0]}', 'run_clone([[1], [0]]) == {0: [1], 1: [0]}'] }),
  prog({ en: '**Party invitations.** Read n and m, then m lines with two names who know each other (each pair once), then a name x. Print the friends of x\'s friends that are neither x nor already friends of x, alphabetically in one line, or `nobody`.', hi: '**Party invitations.** n aur m padho, phir m lines mein do naam jo ek doosre ko jaante hain (har pair ek baar), phir naam x. x ke doston ke wo dost print karo jo na x hon na pehle se x ke dost, alphabet kram mein ek line, ya `nobody`.',
    sol: c`from collections import defaultdict

n, m = map(int, input().split())
friends = defaultdict(set)
for _ in range(m):
    a, b = input().split()
    friends[a].add(b)
    friends[b].add(a)
x = input().strip()
second = {z for y in friends[x] for z in friends[y]} - friends[x] - {x}
print(" ".join(sorted(second)) or "nobody")`, inputs: ['5 4\nAsha Ravi\nRavi Meena\nMeena John\nJohn Tara\nAsha', '2 1\nA B\nA'], gen: '(lambda g: f"{g[0]} {len(g[1])}\\n" + "".join("ABCDEFG"[u] + " " + "ABCDEFG"[v] + "\\n" for u, v in g[1]) + "ABCDEFG"[R.randrange(g[0])])(rand_graph(R))' }),
);
