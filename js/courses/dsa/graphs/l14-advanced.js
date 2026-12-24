// DSA › Graphs › 14. Strong components, bridges, Euler tours. Original lesson for CodeSeekho.
import { c, p, h, tip, warn, ex, quiz, mcq, fn, prog, lesson } from '../kit.js';

const DADJ = (opt = '') => `(lambda g: [[v for x, v in g[1] if x == u] for u in range(g[0])])(rand_graph(R, directed=True${opt ? ', ' + opt : ''}))`;

export default lesson('advanced-graphs', 'Strong components, bridges and Euler tours', 'Strong components, bridges aur Euler tours',
  p(`Three questions about how firmly a graph holds together:

1. **Strongly connected components (SCC).** In a city with one-way streets: which places can be reached from each other **in both directions**?
2. **Bridges and cut vertices.** Which single road or which single crossing cuts the city in two if it is closed? (*Single points of failure* in a network.)
3. **Euler tour.** Can the postman walk along **every street exactly once**?

All three are solved by one DFS (or two), in O(n + m).`,
    `Graph kitna mazbooti se juda hai, is par teen sawaal:

1. **Strongly connected components (SCC).** One-way sadkon wale shehar mein: kaunsi jagah ek doosre se **dono taraf** pahunch sakti hain?
2. **Bridges aur cut vertices.** Kaunsi akeli sadak ya kaunsa akela chauraha band ho to shehar do hisson mein toot jaye? (Network mein *single point of failure*.)
3. **Euler tour.** Kya postman **har gali mein theek ek baar** chal sakta hai?

Teeno ek (ya do) DFS se, O(n + m) mein.`),
  h('Strong components with two searches', 'Do searches se strong components'),
  p(`**Kosaraju's method:**

1. Run DFS on the graph and write down the vertices when they are **left**.
2. Turn all arrows round.
3. Go through the list **backwards**; from each vertex that has no group yet, run a search in the reversed graph. Everything it finds is one component.

*Why?* Look at the components as single big vertices. Between them there is no cycle (otherwise they would be one component), so they form a **DAG**. The vertex that is left last lies in a "source" component. In the reversed graph no arrow leads out of this component any more, so the search finds exactly it. Then the next one, and so on.

Shrinking each component to one vertex gives the **condensation**: every directed graph is a DAG of strong components. Many hard problems become easy on it.`,
    `**Kosaraju ka tareeka:**

1. Graph par DFS chalao aur vertices ko **nikalte waqt** likho.
2. Saare teer ulte karo.
3. List par **ulta** chalo; jis vertex ka group abhi nahi, usse ulte graph mein search karo. Jo mile wo ek component.

*Kyun?* Components ko ek-ek bada vertex samjho. Unke beech cycle nahi (warna wo ek component hote), to wo **DAG** banate hain. Sabse aakhir mein nikla vertex "source" component mein hai. Ulte graph mein is component se koi teer bahar nahi jaata, to search theek wahi paati hai. Phir agla, aur aise hi.

Har component ko ek vertex bana do to **condensation** milta hai: har directed graph strong components ka DAG hai. Kai mushkil problems us par aasaan ho jaate hain.`),
  h('Bridges: the low trick', 'Bridges: low ki trick'),
  ex('Which road is a bridge?', 'Kaunsi sadak bridge hai?', c`adj = {1: [2, 3], 2: [1, 3], 3: [2, 1, 4], 4: [3, 5, 6], 5: [4, 6], 6: [5, 4, 7], 7: [6]}
time, low, clock = {}, {}, 0

def visit(u, parent):
    global clock
    clock += 1
    time[u] = low[u] = clock                 # when was u discovered?
    for v in adj[u]:
        if v == parent:
            continue
        if v in time:                        # back edge: from here we get up to v directly
            low[u] = min(low[u], time[v])
        else:
            visit(v, u)
            low[u] = min(low[u], low[v])     # what my child reaches, I reach too
            if low[v] > time[u]:             # nobody below v gets above the edge u-v
                print(f"bridge {u}-{v}:  low[{v}] = {low[v]} > time[{u}] = {time[u]}")

visit(1, None)
print("time", time)
print("low ", low)`,
    `- \`low[v]\` = the earliest discovery time that can be reached from the subtree of v with **one** back edge.
- If \`low[v] > time[u]\`, there is no way round the edge u–v: it is a bridge. Here 3–4 and 6–7. The two triangles have no bridge.
- **Cut vertices** are found nearly the same way: u is one if some child v has \`low[v] >= time[u]\` (for the root: if it has at least two children in the DFS tree).`,
    `- \`low[v]\` = v ke subtree se **ek** back edge ke saath sabse pehle ka discovery time jahan pahunch sakein.
- \`low[v] > time[u]\` ho to edge u–v ke aas-paas koi raasta nahi: bridge hai. Yahan 3–4 aur 6–7. Do triangles mein koi bridge nahi.
- **Cut vertices** lagbhag waise hi milte hain: u cut vertex hai agar kisi child v ke liye \`low[v] >= time[u]\` (root ke liye: DFS tree mein kam se kam do children hon).`),
  h('Euler tours', 'Euler tours'),
  p(`Every time the postman enters a crossing he must also leave it. So:

| Graph (all edges in one piece) | Tour back to the start | Path from a to b |
|---|---|---|
| undirected | all degrees **even** | exactly a and b have odd degree |
| directed | in-degree = out-degree everywhere | a has one more out, b one more in |

**Hierholzer's algorithm** finds it: walk on unused edges until you are stuck (that can only happen at the end). Write down the vertex when you are stuck, go one step back, and try again from there. The list, read backwards, is the tour. The code is a DFS that marks **edges** instead of vertices:

\`\`\`
while stack:
    u = stack[-1]
    if unused[u]:
        stack.append(unused[u].pop())     # walk on
    else:
        tour.append(stack.pop())          # stuck: write it down
\`\`\`

Don't confuse it with a **Hamilton** tour (every *vertex* exactly once): for that no fast method is known.`,
    `Postman jab bhi chaurahe mein ghuse, nikalna bhi padega. To:

| Graph (saari edges ek tukde mein) | Start par wapas tour | a se b path |
|---|---|---|
| undirected | saari degrees **even** | theek a aur b ki degree odd |
| directed | har jagah in-degree = out-degree | a ka ek out zyada, b ka ek in zyada |

**Hierholzer ka algorithm** ise dhoondhta hai: unused edges par chalo jab tak phas na jao (ye sirf ant mein ho sakta hai). Phasne par vertex likho, ek kadam peeche jao, wahan se phir koshish karo. List ulti padho: tour. Code ek DFS hai jo vertices ke bajaye **edges** mark karta hai:

\`\`\`
while stack:
    u = stack[-1]
    if unused[u]:
        stack.append(unused[u].pop())     # aage chalo
    else:
        tour.append(stack.pop())          # phas gaye: likho
\`\`\`

Ise **Hamilton** tour (har *vertex* theek ek baar) se mat milao: uske liye koi tez tareeka pata nahi.`),
  tip(`**Making a network safe.** A connected graph can always be made *biconnected* (no cut vertex) with at most n new edges: simply join the vertices in a big circle v₁–v₂–…–vₙ–v₁, leaving out the edges that exist already. If any one vertex fails, the rest of the circle still holds together.`,
    `**Network ko surakshit banana.** Connected graph ko hamesha zyada se zyada n nayi edges se *biconnected* (koi cut vertex nahi) bana sakte hain: vertices ko bade circle v₁–v₂–…–vₙ–v₁ mein jodo, jo edges pehle se hain unhe chhodo. Koi ek vertex fail ho to circle ka baaki hissa juda rehta hai.`),
  warn(`In the bridge code the parent must be skipped only **once**: with two parallel edges u–v neither of them is a bridge. Then compare the numbers of the edges, not the vertices.`,
    `Bridge wale code mein parent ko sirf **ek baar** chhodna hai: do parallel edges u–v hon to unme se koi bridge nahi. Tab vertices nahi, edges ke numbers compare karo.`),

  quiz(
    mcq('Directed edges 1→2, 2→3, 3→1, 3→4, 4→5, 5→4. How many strong components?', 'Directed edges 1→2, 2→3, 3→1, 3→4, 4→5, 5→4. Kitne strong components?', ['2', '1', '5', '3'], 0, '{1, 2, 3} and {4, 5}.', '{1, 2, 3} aur {4, 5}.'),
    mcq('How many bridges has a tree with 12 vertices?', '12 vertices ke tree mein kitne bridges?', ['11', '0', '12', '1'], 0, 'Every edge of a tree is a bridge.', 'Tree ki har edge bridge hai.'),
    mcq('An undirected connected graph has the degrees 3, 3, 2, 2, 2. What is possible?', 'Undirected connected graph ki degrees 3, 3, 2, 2, 2. Kya mumkin hai?', [['An Euler path between the two vertices of degree 3, but no round tour', 'Degree 3 wale do vertices ke beech Euler path, par gol tour nahi'], ['A round tour', 'Gol tour'], ['Neither of them', 'Dono nahi']], 0, 'Exactly two odd degrees.', 'Theek do odd degrees.'),
    mcq('In a directed graph with 8 vertices every vertex has in-degree 2 and out-degree 2, and it is connected. How many edges has its Euler tour?', '8 vertices ke directed graph mein har vertex ki in-degree 2 aur out-degree 2, aur wo connected hai. Euler tour mein kitni edges?', ['16', '8', '32', 'none exists'], 0, '8 · 2 = 16 edges, each once.', '8 · 2 = 16 edges, har ek ek baar.'),
  ),

  h('Practice: strong components', 'Practice: strong components'),
  fn({ en: 'Return the strong components of a directed graph as sorted lists, sorted by their first element. No recursion limit problems: up to 20 000 vertices.', hi: 'Directed graph ke strong components sorted lists mein return karo, pehle element se sorted. Recursion limit ki dikkat nahi: 20,000 vertices tak.', sig: 'strong_components(adj)', one: true,
    sol: c`def strong_components(adj):
    n = len(adj)
    seen, left = [False] * n, []
    for s in range(n):
        if seen[s]:
            continue
        seen[s], stack = True, [(s, iter(adj[s]))]
        while stack:
            u, it = stack[-1]
            for v in it:
                if not seen[v]:
                    seen[v] = True
                    stack.append((v, iter(adj[v])))
                    break
            else:
                left.append(u)                      # all done: we leave u
                stack.pop()
    back = [[] for _ in range(n)]
    for u in range(n):
        for v in adj[u]:
            back[v].append(u)
    out = []
    for s in reversed(left):
        if seen[s]:                                 # second round: True now means "has no group yet"
            seen[s], group = False, [s]
            for u in group:
                for v in back[u]:
                    if seen[v]:
                        seen[v] = False
                        group.append(v)
            out.append(sorted(group))
    return sorted(out)`, ref: c`def strong_components(adj):
    n = len(adj)
    def r(s):
        seen, todo = {s}, [s]
        for u in todo:
            for v in adj[u]:
                if v not in seen:
                    seen.add(v)
                    todo.append(v)
        return seen
    rs = [r(u) for u in range(n)]
    return sorted({tuple(v for v in range(n) if v in rs[u] and u in rs[v]) for u in range(n)}) and [list(t) for t in sorted({tuple(v for v in range(n) if v in rs[u] and u in rs[v]) for u in range(n)})]`, gen: DADJ('m=R.randint(0, 11)'), big: '[[(i + 1) % 20000, i // 2] for i in range(20000)]', limit: 3, ex: ['strong_components([[1], [2], [0, 3], [4], [3]]) == [[0, 1, 2], [3, 4]]'] }),
  fn({ en: '**Condensation.** `group[v]` = number of the strong component of v (0 … k − 1). Return the sorted list of the different edges `(a, b)`, a ≠ b, between the components.', hi: '**Condensation.** `group[v]` = v ke strong component ka number (0 … k − 1). Components ke beech alag edges `(a, b)`, a ≠ b, ki sorted list return karo.', sig: 'condense(adj, group)',
    sol: c`def condense(adj, group):
    return sorted({(group[u], group[v]) for u in range(len(adj)) for v in adj[u] if group[u] != group[v]})`, gen: `(lambda a: (a, (lambda rs: (lambda names: [sorted(set(names)).index(x) for x in names])([min(v for v in range(len(a)) if v in rs[u] and u in rs[v]) for u in range(len(a))]))([(lambda f: f(f, {s}))(lambda f, r: r if (t := r | {v for u in r for v in a[u]}) == r else f(f, t)) for s in range(len(a))])))(${DADJ('m=R.randint(0, 9)')})`, ex: ['condense([[1], [2], [0, 3], [4], [3]], [0, 0, 0, 1, 1]) == [(0, 1)]'] }),
  fn({ en: 'Return the smallest number of directed edges that must be **added** so that the graph becomes strongly connected. (Condensation: with a components without incoming and b without outgoing edges: max(a, b); 0 if it is one component.)', hi: 'Kam se kam kitni directed edges **jodni** hongi ki graph strongly connected ho jaye? (Condensation: a components bina aane wali aur b bina jaane wali edges ke: max(a, b); ek hi component ho to 0.)', sig: 'edges_for_strong(adj)', one: true,
    sol: c`def edges_for_strong(adj):
    n = len(adj)
    back = [[] for _ in range(n)]
    for u in range(n):
        for v in adj[u]:
            back[v].append(u)

    def reach(g, s):
        seen, todo = {s}, [s]
        for u in todo:
            for v in g[u]:
                if v not in seen:
                    seen.add(v)
                    todo.append(v)
        return seen

    group, k = [-1] * n, 0
    for s in range(n):
        if group[s] == -1:
            for v in reach(adj, s) & reach(back, s):       # simple version, fine for small graphs
                group[v] = k
            k += 1
    if k == 1:
        return 0
    has_in, has_out = set(), set()
    for u in range(n):
        for v in adj[u]:
            if group[u] != group[v]:
                has_out.add(group[u])
                has_in.add(group[v])
    return max(k - len(has_in), k - len(has_out))`, ref: c`def edges_for_strong(adj):
    from itertools import combinations
    n = len(adj)
    def strong(e):
        for d in (0, 1):
            seen, todo = {0}, [0]
            for u in todo:
                for x in e:
                    if x[d] == u and x[1 - d] not in seen:
                        seen.add(x[1 - d])
                        todo.append(x[1 - d])
            if len(seen) < n:
                return False
        return True
    base = {(u, v) for u in range(n) for v in adj[u]}
    rest = [(u, v) for u in range(n) for v in range(n) if u != v and (u, v) not in base]
    for k in range(n + 1):
        for extra in combinations(rest, k):
            if strong(base | set(extra)):
                return k`, n: 30, gen: DADJ('nmax=4'), ex: ['edges_for_strong([[1], [2], []]) == 1', 'edges_for_strong([[], [], []]) == 3'] }),
  prog({ en: '**Police posts.** n crossings with costs c₁ … cₙ, m one-way roads. A post at i protects j if i = j or there is a way from i to j **and back**. Print the smallest total cost to protect all crossings and in how many ways that is possible (mod 10⁹ + 7). Input: n, the costs, m, the roads.', hi: '**Police posts.** n chaurahe, costs c₁ … cₙ, m one-way roads. i par post j ko bachata hai agar i = j ya i se j **aur wapas** raasta ho. Saare chaurahe bachane ka sabse kam kul kharcha aur kitne tareekon se (mod 10⁹ + 7) print karo. Input: n, costs, m, roads.',
    sol: c`n = int(input())
cost = [0] + list(map(int, input().split()))
adj, back = [[] for _ in range(n + 1)], [[] for _ in range(n + 1)]
for _ in range(int(input())):
    u, v = map(int, input().split())
    adj[u].append(v)
    back[v].append(u)
seen, left = [False] * (n + 1), []
for s in range(1, n + 1):
    if not seen[s]:
        seen[s], stack = True, [(s, iter(adj[s]))]
        while stack:
            u, it = stack[-1]
            for v in it:
                if not seen[v]:
                    seen[v] = True
                    stack.append((v, iter(adj[v])))
                    break
            else:
                left.append(u)
                stack.pop()
total, ways = 0, 1
for s in reversed(left):
    if seen[s]:
        seen[s], group = False, [s]
        for u in group:
            for v in back[u]:
                if seen[v]:
                    seen[v] = False
                    group.append(v)
        costs = [cost[v] for v in group]
        total += min(costs)                       # one post per strong component, at its cheapest crossing
        ways = ways * costs.count(min(costs)) % (10 ** 9 + 7)
print(total, ways)`, inputs: ['4\n3 5 3 7\n5\n1 2\n2 3\n3 1\n3 4\n2 4', '2\n4 4\n2\n1 2\n2 1'], gen: '(lambda g: f"{g[0]}\\n" + " ".join(str(R.randint(1, 3)) for _ in range(g[0])) + f"\\n{len(g[1])}\\n" + "".join(f"{u + 1} {v + 1}\\n" for u, v in g[1]))(rand_graph(R, directed=True))' }),
  fn({ en: '**Two answers per question** (2-SAT). Each of the n switches is on or off. A wish is a pair `[a, b]`: at least one of them must be fulfilled; a = i + 1 means "switch i on", −(i + 1) "switch i off". Can all wishes be fulfilled? Each wish [a, b] gives the arrows "not a → b" and "not b → a"; impossible exactly if some x and not-x are in the same strong component.', hi: '**Har sawaal ke do jawab** (2-SAT). n switches mein har ek on ya off. Wish ek pair `[a, b]`: kam se kam ek pura ho; a = i + 1 matlab "switch i on", −(i + 1) "switch i off". Kya saari wishes puri ho sakti hain? Har wish [a, b] do teer deti hai "not a → b" aur "not b → a"; asambhav theek tab jab koi x aur not-x ek strong component mein hon.', sig: 'wishes_possible(n, wishes)',
    sol: c`def wishes_possible(n, wishes):
    adj = {x: [] for i in range(1, n + 1) for x in (i, -i)}
    for a, b in wishes:
        adj[-a].append(b)
        adj[-b].append(a)

    def leads_to(x, y):
        seen, todo = {x}, [x]
        for u in todo:
            if u == y:
                return True
            for v in adj[u]:
                if v not in seen:
                    seen.add(v)
                    todo.append(v)
        return False

    return not any(leads_to(i, -i) and leads_to(-i, i) for i in range(1, n + 1))`, ref: c`def wishes_possible(n, wishes):
    from itertools import product
    return any(all(s[abs(a) - 1] == (a > 0) or s[abs(b) - 1] == (b > 0) for a, b in wishes) for s in product((True, False), repeat=n))`, gen: '(lambda n: (n, [[R.choice([-1, 1]) * R.randint(1, n), R.choice([-1, 1]) * R.randint(1, n)] for _ in range(R.randint(1, 8))]))(R.randint(1, 4))', ex: ['wishes_possible(2, [[1, 2], [-1, 2], [1, -2]]) == True', 'wishes_possible(1, [[1, 1], [-1, -1]]) == False'] }),

  h('Practice: weak points', 'Practice: kamzor jagah'),
  fn({ en: 'Return the bridges of a connected undirected graph as sorted list of sorted pairs. O(n + m).', hi: 'Connected undirected graph ke bridges sorted pairs ki sorted list mein return karo. O(n + m).', sig: 'find_bridges(n, edges)',
    sol: c`def find_bridges(n, edges):
    adj = [[] for _ in range(n)]
    for i, (u, v) in enumerate(edges):
        adj[u].append((v, i))
        adj[v].append((u, i))
    time, low, clock, out = [0] * n, [0] * n, 0, []

    def visit(u, came):
        nonlocal clock
        clock += 1
        time[u] = low[u] = clock
        for v, i in adj[u]:
            if i == came:
                continue
            if time[v]:
                low[u] = min(low[u], time[v])
            else:
                visit(v, i)
                low[u] = min(low[u], low[v])
                if low[v] > time[u]:
                    out.append(sorted((u, v)))

    visit(0, -1)
    return sorted(out)`, ref: c`def find_bridges(n, edges):
    def connected(es):
        seen, todo = {0}, [0]
        for u in todo:
            for a, b in es:
                if u in (a, b) and a + b - u not in seen:
                    seen.add(a + b - u)
                    todo.append(a + b - u)
        return len(seen) == n
    return sorted(sorted(e) for i, e in enumerate(edges) if not connected(edges[:i] + edges[i + 1:]))`, gen: 'rand_graph(R, connected=True, nmax=8, m=R.randint(0, 9))', ex: ['find_bridges(4, [[1, 3], [0, 3], [0, 2], [0, 1]]) == [[0, 2]]', 'find_bridges(3, [[0, 1], [0, 2], [1, 2]]) == []'] }),
  fn({ en: 'Return the sorted **cut vertices** of a connected undirected graph: those whose removal leaves the rest in more than one piece.', hi: 'Connected undirected graph ke sorted **cut vertices** return karo: jinhe hatane par baaki ek se zyada tukdon mein ho.', sig: 'cut_vertices(n, edges)',
    sol: c`def cut_vertices(n, edges):
    adj = [[] for _ in range(n)]
    for u, v in edges:
        adj[u].append(v)
        adj[v].append(u)
    time, low, clock, out = [0] * n, [0] * n, 0, set()

    def visit(u, parent):
        nonlocal clock
        clock += 1
        time[u] = low[u] = clock
        children = 0
        for v in adj[u]:
            if v == parent:
                continue
            if time[v]:
                low[u] = min(low[u], time[v])
            else:
                children += 1
                visit(v, u)
                low[u] = min(low[u], low[v])
                if parent != -1 and low[v] >= time[u]:      # nobody below v gets ABOVE u
                    out.add(u)
        if parent == -1 and children > 1:
            out.add(u)

    visit(0, -1)
    return sorted(out)`, ref: c`def cut_vertices(n, edges):
    out = []
    for x in range(n):
        rest = [v for v in range(n) if v != x]
        if not rest:
            continue
        seen, todo = {rest[0]}, [rest[0]]
        for u in todo:
            for a, b in edges:
                if x not in (a, b) and u in (a, b) and a + b - u not in seen:
                    seen.add(a + b - u)
                    todo.append(a + b - u)
        if len(seen) < n - 1:
            out.append(x)
    return out`, gen: 'rand_graph(R, connected=True, nmax=8, m=R.randint(0, 9))', ex: ['cut_vertices(5, [[0, 1], [1, 2], [2, 0], [1, 3], [3, 4]]) == [1, 3]', 'cut_vertices(3, [[0, 1], [1, 2], [2, 0]]) == []'] }),
  fn({ en: '**No single point of failure.** Return a list of at most n **new** edges whose addition makes the connected graph (n ≥ 3) free of cut vertices. Any correct answer is accepted (simple graph: no existing edges, no repetitions).', hi: '**Koi single point of failure nahi.** Zyada se zyada n **nayi** edges ki list return karo jinhe jodne se connected graph (n ≥ 3) mein koi cut vertex na rahe. Koi bhi sahi jawab chalega (simple graph: maujood edges nahi, repeat nahi).', sig: 'make_safe(n, edges)', mode: 'lambda g, w, a: isinstance(g, list) and len(g) <= a[0] and (lambda s: len(s) == len(a[1]) + len(g) and all(len(e) == 2 for e in s) and all((lambda f: len(f(f, {min(v for v in range(a[0]) if v != x)}, x)))(lambda f, seen, x: seen if (t := seen | {v for e in s if x not in e and e & seen for v in e}) == seen else f(f, t, x)) == a[0] - 1 for x in range(a[0])))({frozenset(e) for e in a[1]} | {frozenset(e) for e in g})',
    sol: c`def make_safe(n, edges):
    there = {frozenset(e) for e in edges}
    circle = [[i, (i + 1) % n] for i in range(n)]            # a circle through all vertices survives any loss
    return [e for e in circle if frozenset(e) not in there]`, gen: 'rand_graph(R, n=R.randint(3, 7), connected=True)', ex: ['len(make_safe(3, [[0, 1], [1, 2], [0, 2]])) == 0'] }),
  fn({ en: 'Each day you may turn one land cell (1) into water. Return the fewest days until there isn\'t **exactly one** island (none or several). (The answer is never more than 2!)', hi: 'Har din ek zameen cell (1) ko paani bana sakte ho. Kam se kam kitne din mein **theek ek** island na rahe (koi nahi ya kai)? (Jawab kabhi 2 se zyada nahi!)', sig: 'days_to_split(grid)', one: true,
    sol: c`def days_to_split(grid):
    land = {(r, c) for r, row in enumerate(grid) for c, x in enumerate(row) if x}

    def one_island(cells):
        if not cells:
            return False
        first = next(iter(cells))
        seen, todo = {first}, [first]
        for r, c in todo:
            for q in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):
                if q in cells and q not in seen:
                    seen.add(q)
                    todo.append(q)
        return len(seen) == len(cells)

    if not one_island(land):
        return 0
    if any(not one_island(land - {q}) for q in land):       # q is a cut vertex, or the only cell
        return 1
    return 2                                                # cut off a corner cell: it has at most 2 neighbours`, ref: c`def days_to_split(grid):
    from itertools import combinations
    land = [(r, c) for r, row in enumerate(grid) for c, x in enumerate(row) if x]
    def islands(cs):
        cs, k = set(cs), 0
        while cs:
            k += 1
            todo = [cs.pop()]
            for r, c in todo:
                for q in ((r+1,c),(r-1,c),(r,c+1),(r,c-1)):
                    if q in cs:
                        cs.remove(q)
                        todo.append(q)
        return k
    for k in range(3):
        if any(islands(set(land) - set(x)) != 1 for x in combinations(land, k)):
            return k`, gen: '(lambda r, k: [[R.choice([0, 1, 1, 1]) for _ in range(k)] for _ in range(r)])(R.randint(1, 4), R.randint(1, 4))', ex: ['days_to_split([[1, 1, 0], [1, 1, 0], [1, 1, 0], [1, 1, 0]]) == 2', 'days_to_split([[1, 0], [1, 0], [1, 1]]) == 1'] }),

  h('Practice: Euler tours', 'Practice: Euler tours'),
  fn({ en: 'Directed graph, connected, in-degree = out-degree everywhere, at least one edge. Return an **Euler tour** from vertex 0 as list of m + 1 vertices. Any correct one is accepted.', hi: 'Directed graph, connected, har jagah in-degree = out-degree, kam se kam ek edge. Vertex 0 se **Euler tour** m + 1 vertices ki list mein return karo. Koi bhi sahi chalega.', sig: 'euler_tour_of(adj)', one: true, mode: 'lambda g, w, a: isinstance(g, list) and len(g) == 1 + sum(map(len, a[0])) and g[0] == g[-1] == 0 and sorted(zip(g, g[1:])) == sorted((u, v) for u in range(len(a[0])) for v in a[0][u])',
    sol: c`def euler_tour_of(adj):
    left = [targets[:] for targets in adj]       # edges that haven't been used
    tour, stack = [], [0]
    while stack:
        u = stack[-1]
        if left[u]:
            stack.append(left[u].pop())
        else:
            tour.append(stack.pop())
    return tour[::-1]`, gen: '(lambda n, ws: [[b for w in ws for a, b in zip(w, w[1:] + w[:1]) if a == u] for u in range(n)])(*(lambda n: (n, [R.sample(range(n), n)] + [[0] + R.sample(range(1, n), R.randint(1, n - 1)) for _ in range(R.randint(0, 2))]))(R.randint(2, 5)))', ex: ['len(euler_tour_of([[1, 2], [0], [0]])) == 5'] }),
  fn({ en: 'What is possible in this undirected graph? Return `"tour"` (round tour over all edges), `"path"` (only an open Euler path) or `"none"`. Vertices without edges don\'t matter; at least one edge exists.', hi: 'Is undirected graph mein kya mumkin hai? `"tour"` (saari edges par gol tour), `"path"` (sirf khula Euler path) ya `"none"` return karo. Bina edges wale vertices maayne nahi rakhte; kam se kam ek edge hai.', sig: 'euler_kind(n, edges)',
    sol: c`def euler_kind(n, edges):
    adj = [[] for _ in range(n)]
    for u, v in edges:
        adj[u].append(v)
        adj[v].append(u)
    start = edges[0][0]
    seen, todo = {start}, [start]
    for u in todo:
        for v in adj[u]:
            if v not in seen:
                seen.add(v)
                todo.append(v)
    if any(adj[v] and v not in seen for v in range(n)):
        return "none"                             # edges in different parts
    odd = sum(len(a) % 2 for a in adj)
    return {0: "tour", 2: "path"}.get(odd, "none")`, ref: c`def euler_kind(n, edges):
    best = "none"
    def go(u, used, s):
        nonlocal best
        if len(used) == len(edges):
            if u == s:
                best = "tour"
            elif best == "none":
                best = "path"
            return
        for i, (a, b) in enumerate(edges):
            if i not in used and u in (a, b):
                go(a + b - u, used | {i}, s)
    for s in range(n):
        go(s, frozenset(), s)
    return best`, n: 30, gen: '(lambda g: g if g[1] else (2, [[0, 1]]))(rand_graph(R, nmax=5, m=R.randint(1, 6)))', ex: ['euler_kind(4, [[0, 1], [1, 2], [2, 0]]) == "tour"', 'euler_kind(3, [[0, 1], [1, 2]]) == "path"', 'euler_kind(4, [[0, 1], [0, 2], [0, 3]]) == "none"'] }),
  fn({ en: 'Air tickets `[from, to]`, all belong to one journey that starts at `"JFK"` and uses **every** ticket once. Return the alphabetically smallest such journey as list of airports.', hi: 'Air tickets `[from, to]`, sab ek yatra ke jo `"JFK"` se shuru hoti hai aur **har** ticket ek baar use karti hai. Alphabet mein sabse chhoti aisi yatra airports ki list mein return karo.', sig: 'full_journey(tickets)', one: true,
    sol: c`def full_journey(tickets):
    left = {}
    for a, b in sorted(tickets, reverse=True):       # so that pop() gives the smallest one
        left.setdefault(a, []).append(b)
    tour, stack = [], ["JFK"]
    while stack:
        if left.get(stack[-1]):
            stack.append(left[stack[-1]].pop())
        else:
            tour.append(stack.pop())
    return tour[::-1]`, ref: c`def full_journey(tickets):
    def go(way, rest):
        if not rest:
            return way
        for t in sorted(rest):
            if t[0] == way[-1]:
                r = rest[:]
                r.remove(t)
                x = go(way + [t[1]], r)
                if x:
                    return x
    return go(["JFK"], [list(t) for t in tickets])`, gen: '(lambda w: R.sample([[a, b] for a, b in zip(w, w[1:]) if a != b], sum(a != b for a, b in zip(w, w[1:]))))((lambda k: ["JFK"] + [x for i in range(k) for x in [["ATL", "SFO", "KUL"][i % 3], R.choice(["JFK", "NRT", "DEL"])]])(R.randint(1, 4)))', ex: ['full_journey([[\'JFK\', \'ATL\'], [\'ATL\', \'NRT\']]) == [\'JFK\', \'ATL\', \'NRT\']', 'full_journey([[\'JFK\', \'ATL\'], [\'ATL\', \'JFK\']]) == [\'JFK\', \'ATL\', \'JFK\']'] }),
  fn({ en: 'Put the pairs in an order in which the end of each pair is the start of the next. A solution exists; any one is accepted. (Numbers up to 10⁹: use dictionaries.)', hi: 'Pairs ko aise kram mein rakho ki har pair ka ant agle ki shuruaat ho. Solution hai; koi bhi chalega. (Numbers 10⁹ tak: dictionaries lo.)', sig: 'chain_pairs(pairs)', one: true, mode: 'lambda g, w, a: isinstance(g, list) and sorted(map(list, g)) == sorted(a[0]) and all(x[1] == y[0] for x, y in zip(g, g[1:]))',
    sol: c`def chain_pairs(pairs):
    left, extra = {}, {}
    for a, b in pairs:
        left.setdefault(a, []).append(b)
        extra[a] = extra.get(a, 0) + 1
        extra[b] = extra.get(b, 0) - 1
    start = next((v for v in extra if extra[v] == 1), pairs[0][0])     # one more out than in, if there is such a vertex
    tour, stack = [], [start]
    while stack:
        if left.get(stack[-1]):
            stack.append(left[stack[-1]].pop())
        else:
            tour.append(stack.pop())
    tour.reverse()
    return [[a, b] for a, b in zip(tour, tour[1:])]`, gen: '(lambda w: (lambda e: R.sample(e, len(e)))([list(e) for e in dict.fromkeys(zip(w, w[1:])) if e[0] != e[1]]) if len(set(zip(w, w[1:]))) == len(w) - 1 and all(a != b for a, b in zip(w, w[1:])) else [[7, 3], [3, 9]])([R.randint(1, 6) for _ in range(R.randint(2, 8))])', cases: '[[[4, 3], [3, 6], [6, 2]], [[4, 3], [6, 4]]]' }),
  fn({ en: 'A safe opens as soon as the last n digits typed are its code; digits 0 … k − 1. Return the length and a shortest string that contains **every** code: return just the string (any shortest is accepted). Vertices: the last n − 1 digits; each new digit is an edge = one code.', hi: 'Safe tab khulta hai jab type kiye aakhri n digits uska code hon; digits 0 … k − 1. Sabse chhoti string return karo jisme **har** code ho (koi bhi sabse chhoti chalegi). Vertices: aakhri n − 1 digits; har naya digit ek edge = ek code.', sig: 'crack_safe(n, k)', mode: 'lambda g, w, a: isinstance(g, str) and len(g) == a[1] ** a[0] + a[0] - 1 and len({g[i:i + a[0]] for i in range(len(g) - a[0] + 1)}) == a[1] ** a[0] and set(g) <= set("0123456789"[:a[1]])', n: 12,
    sol: c`def crack_safe(n, k):
    start = "0" * (n - 1)
    left = {}                                    # vertex -> digits not used from there
    out, stack = [], [(start, "")]
    while stack:
        state, digit = stack[-1]
        digits = left.setdefault(state, [str(d) for d in range(k)])
        if digits:
            d = digits.pop()
            stack.append(((state + d)[1:] if n > 1 else "", d))
        else:
            out.append(digit)                    # Euler tour on the EDGES: we need their digits
            stack.pop()
    return start + "".join(reversed(out))`, gen: 'R.choice([(1, 1), (1, 3), (2, 2), (2, 3), (3, 2), (2, 1), (4, 2), (3, 3)])', cases: '[(3, 3), (4, 2)]' }),
  fn({ en: 'Vertices 1 … n, simple graph. Can you make all degrees even by adding **at most two** new edges (no parallel edges, no loops)?', hi: 'Vertices 1 … n, simple graph. Kya **zyada se zyada do** nayi edges (parallel ya loop nahi) jodkar saari degrees even kar sakte ho?', sig: 'can_make_even(n, edges)',
    sol: c`def can_make_even(n, edges):
    near = [set() for _ in range(n + 1)]
    for u, v in edges:
        near[u].add(v)
        near[v].add(u)
    odd = [v for v in range(1, n + 1) if len(near[v]) % 2]

    def free(a, b):
        return b not in near[a]

    if not odd:
        return True
    if len(odd) == 2:
        a, b = odd
        return free(a, b) or any(v not in odd and free(a, v) and free(b, v) for v in range(1, n + 1))
    if len(odd) == 4:
        a, b, x, y = odd
        return free(a, b) and free(x, y) or free(a, x) and free(b, y) or free(a, y) and free(b, x)
    return False`, ref: c`def can_make_even(n, edges):
    from itertools import combinations
    have = {frozenset(e) for e in edges}
    rest = [frozenset(q) for q in combinations(range(1, n + 1), 2) if frozenset(q) not in have]
    for k in range(3):
        for extra in combinations(rest, k):
            es = list(have) + list(extra)
            if all(sum(v in e for e in es) % 2 == 0 for v in range(1, n + 1)):
                return True
    return False`, gen: '(lambda g: (g[0], [[u + 1, v + 1] for u, v in g[1]]))(rand_graph(R, n=R.randint(3, 6)))', ex: ['can_make_even(6, [[1, 3], [4, 5], [3, 5], [4, 6], [1, 2]]) is True', 'can_make_even(4, [[1, 4], [2, 4], [3, 4]]) is False'] }),
);
