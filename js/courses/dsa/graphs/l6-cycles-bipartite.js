// DSA › Graphs › 6. Cycles, two colours, functional graphs. Original lesson for CodeSeekho.
import { c, p, h, tip, warn, ex, quiz, mcq, fn, prog, lesson } from '../kit.js';

const FUN = (n = 8, dead = false) => `(lambda n: [R.choice([v for v in range(${dead ? '-1' : '0'}, n) if v != u]) for u in range(n)])(R.randint(2, ${n}))`;

export default lesson('cycles-bipartite', 'Cycles and two-colour graphs', 'Cycles aur do-colour graphs',
  p(`Three questions belong together:

1. **Is there a cycle?** Two programs that wait for each other (*deadlock*), a course that needs itself in the end, a friend-of-a-friend ring.
2. **Can the vertices be painted with two colours so that neighbours always differ?** Two teams, two shifts, two rooms.
3. **What happens if everybody points to exactly one other?** Then you always run into a cycle.`,
    `Teen sawaal saath aate hain:

1. **Kya cycle hai?** Do programs jo ek doosre ka intezaar karein (*deadlock*), course jo ant mein khud ko hi maange, doston ka ring.
2. **Kya vertices do colours se aise rang sakte hain ki neighbours hamesha alag hon?** Do teams, do shifts, do kamre.
3. **Agar har koi theek ek doosre par ishaara kare to kya hota hai?** Tab hamesha cycle mein ja girte ho.`),
  h('Finding a cycle', 'Cycle dhoondhna'),
  p(`**Undirected graph.** A DFS (or BFS) meets a visited vertex that is not the parent it came from → cycle. Short test without search: a connected part with k vertices and at least k edges has a cycle.

**Directed graph.** Here "visited already" isn't enough! In 1→2, 1→3, 2→3 the vertex 3 is met twice, but there is no cycle. What counts is whether the vertex is **still open**, that is, on the current path. So we use **three colours**:

- white: not visited yet
- grey: entered, not left (on the current path)
- black: finished

An edge to a **grey** vertex is a back edge = a directed cycle. An edge to a black one is harmless.`,
    `**Undirected graph.** DFS (ya BFS) aise visited vertex se mile jo uska parent nahi jahan se aaya → cycle. Bina search ka chhota test: k vertices wale connected hisse mein k ya zyada edges hon to cycle hai.

**Directed graph.** Yahan "pehle visit hua" kaafi nahi! 1→2, 1→3, 2→3 mein vertex 3 do baar milta hai, par cycle nahi. Maayne ye rakhta hai ki vertex **abhi khula** hai ya nahi, yaani abhi ke path par. Isliye **teen colours**:

- white: abhi visit nahi
- grey: ghus gaye, nikle nahi (abhi ke path par)
- black: khatam

**Grey** vertex tak edge = back edge = directed cycle. Black tak edge se koi dikkat nahi.`),
  ex('Three colours show the cycle itself', 'Teen colours cycle bhi dikhate hain', c`WHITE, GREY, BLACK = 0, 1, 2

def find_cycle(adj):
    colour = {u: WHITE for u in adj}
    path = []                                   # the grey vertices in order

    def visit(u):
        colour[u] = GREY
        path.append(u)
        for v in adj[u]:
            if colour[v] == GREY:               # an arrow back onto our own path
                return path[path.index(v):]
            if colour[v] == WHITE:
                found = visit(v)
                if found:
                    return found
        path.pop()
        colour[u] = BLACK

    for u in adj:
        if colour[u] == WHITE:
            found = visit(u)
            if found:
                return found
    return []

print(find_cycle({"A": ["B", "C"], "B": ["C"], "C": []}))
print(find_cycle({"A": ["B"], "B": ["C", "D"], "C": ["E"], "D": [], "E": ["B"]}))`,
    `- First graph: C is reached twice, but the second time it is black. No cycle.
- Second graph: the path is A, B, C, E, and E points to B, which is grey. The cycle is the part of the path from B on: B → C → E → B. A isn't part of it.`,
    `- Pehla graph: C do baar milta hai, par doosri baar black hai. Cycle nahi.
- Doosra graph: path A, B, C, E, aur E B ki taraf ishaara karta hai jo grey hai. Cycle = path ka B se aage ka hissa: B → C → E → B. A uska hissa nahi.`),
  h('Two colours: bipartite graphs', 'Do colours: bipartite graphs'),
  p(`A graph is **bipartite** if its vertices can be split into two groups so that every edge goes from one group to the other. Paint the start red, its neighbours blue, their neighbours red, … There is no choice at all: the whole component is decided by the first colour. If two neighbours end up with the same colour, it is impossible.

**Theorem: a graph is bipartite exactly if it has no cycle of odd length.** On a cycle the colours alternate, so an odd cycle can't close properly. And if BFS finds an edge between two vertices of the same colour, their two tree paths plus this edge contain an odd cycle.

Trees and grids are always bipartite (think of a chess board).`,
    `Graph **bipartite** hai agar vertices do groups mein aise baant sakein ki har edge ek group se doosre mein jaye. Start ko laal, uske neighbours neela, unke neighbours laal, … Koi choice hai hi nahi: pehle colour se poora component tay. Do neighbours ka colour same nikle to asambhav.

**Theorem: graph theek tabhi bipartite hai jab usme odd length ka cycle na ho.** Cycle par colours baari-baari aate hain, to odd cycle sahi band nahi ho sakta. Aur BFS same colour ke do vertices ke beech edge paaye, to unke do tree paths + ye edge mein odd cycle hota hai.

Trees aur grids hamesha bipartite hote hain (chess board socho).`),
  ex('Paint with BFS', 'BFS se rango', c`from collections import deque

def two_groups(adj):
    side = {}
    for start in adj:                           # the graph may have several parts
        if start in side:
            continue
        side[start] = 0
        queue = deque([start])
        while queue:
            u = queue.popleft()
            for v in adj[u]:
                if v not in side:
                    side[v] = 1 - side[u]
                    queue.append(v)
                elif side[v] == side[u]:
                    return None                 # neighbours with the same colour
    return side

square = {1: [2, 4], 2: [1, 3], 3: [2, 4], 4: [1, 3]}
triangle = {1: [2, 3], 2: [1, 3], 3: [1, 2]}
print(two_groups(square))
print(two_groups(triangle))`,
    `- The square (length 4) works: {1, 3} and {2, 4}. The triangle (length 3) doesn't.
- Cost O(n + m), like any BFS.`,
    `- Square (length 4) chalta hai: {1, 3} aur {2, 4}. Triangle (length 3) nahi.
- Kharcha O(n + m), har BFS jaisa.`),
  h('Everybody points to one other: functional graphs', 'Har koi ek par ishaara kare: functional graphs'),
  p(`If every vertex has **exactly one** outgoing edge (a list \`nxt\`), then from any start the way is fixed: \`i, nxt[i], nxt[nxt[i]], …\` Since there are only finitely many vertices, the way must run into a cycle. The picture is always the same: some **cycles**, with **trees** hanging on them whose arrows lead to the cycle. Each component has exactly one cycle.

To handle all vertices in O(n) together: walk from each unvisited vertex, note the step number, and stop at a visited one. If it was visited **in this same walk**, you have found a new cycle, and the difference of the step numbers is its length.`,
    `Har vertex ki **theek ek** nikalti edge ho (list \`nxt\`), to kisi bhi start se raasta pakka hai: \`i, nxt[i], nxt[nxt[i]], …\` Vertices ginti ke hain, to raasta cycle mein girega hi. Tasveer hamesha ek jaisi: kuch **cycles**, un par latakte **trees** jinke teer cycle ki taraf jaate hain. Har component mein theek ek cycle.

Saare vertices ek saath O(n) mein: har unvisited vertex se chalo, step number likho, visited par ruko. Wo **isi walk** mein visit hua ho to naya cycle mila, aur step numbers ka antar uski length hai.`),
  warn(`Undirected cycle test: don't confuse the edge back to the **parent** with a cycle. With parallel edges it isn't enough to compare vertices; then remember the number of the edge you came by.`,
    `Undirected cycle test: **parent** tak wapas jaane wali edge ko cycle mat samjho. Parallel edges hon to vertices compare karna kaafi nahi; tab jis edge se aaye uska number yaad rakho.`),

  quiz(
    mcq('Which of these is NOT always bipartite?', 'Inme se kaun hamesha bipartite NAHI hai?', [['A complete graph with 3 or more vertices', '3 ya zyada vertices ka complete graph'], ['A tree', 'Tree'], ['A cycle of length 10', '10 length ka cycle'], ['A grid', 'Grid']], 0, 'It contains triangles.', 'Usme triangles hote hain.'),
    mcq('Directed graph 1→2, 1→3, 2→4, 3→4. DFS meets 4 for the second time. A cycle?', 'Directed graph 1→2, 1→3, 2→4, 3→4. DFS 4 se doosri baar milta hai. Cycle?', [['No: 4 is finished (black)', 'Nahi: 4 khatam (black) hai'], ['Yes', 'Haan'], ['Only if 4 has no neighbours', 'Sirf agar 4 ke neighbours na hon']], 0, 'Only an edge to an open (grey) vertex closes a cycle.', 'Sirf khule (grey) vertex tak edge cycle banati hai.'),
    mcq('A tree with 7 vertices is painted with 2 colours: 3 red, 4 blue. How many edges can still be added so that it stays bipartite?', '7 vertices ka tree 2 colours mein: 3 laal, 4 neela. Bipartite rakhte hue aur kitni edges jod sakte hain?', ['6', '12', '15', '1'], 0, 'At most 3 · 4 = 12 edges, 6 are there already.', 'Zyada se zyada 3 · 4 = 12 edges, 6 pehle se hain.'),
    mcq('nxt = [2, 0, 1, 1, 3]. From vertex 4: 4, 3, 1, 0, 2, 1, … How long is the cycle?', 'nxt = [2, 0, 1, 1, 3]. Vertex 4 se: 4, 3, 1, 0, 2, 1, … Cycle kitna lamba?', ['3', '5', '4', '2'], 0, '1 → 0 → 2 → 1.', '1 → 0 → 2 → 1.'),
    mcq('How many directed cycles can a component of a functional graph have?', 'Functional graph ke ek component mein kitne directed cycles ho sakte hain?', [['exactly one', 'theek ek'], ['none or one', 'koi nahi ya ek'], ['any number', 'kitne bhi']], 0, 'k vertices and k edges, all ways end in the same cycle.', 'k vertices aur k edges, saare raaste ek hi cycle mein.'),
  ),

  h('Practice: cycles', 'Practice: cycles'),
  fn({ en: 'Return some **directed cycle** as a list of vertices `[v0, v1, …]` (each points to the next, the last one to v0), or `[]`. Every correct cycle is accepted.', hi: 'Koi **directed cycle** vertices ki list `[v0, v1, …]` ke roop mein return karo (har ek agle ki taraf, aakhri v0 ki taraf), ya `[]`. Har sahi cycle chalega.', sig: 'directed_cycle(adj)', one: true, mode: 'lambda g, w, a: g == [] if w == [] else isinstance(g, list) and len(g) > 0 and len(set(g)) == len(g) and all(v in a[0][u] for u, v in zip(g, g[1:] + g[:1]))',
    sol: c`def directed_cycle(adj):
    state, path = [0] * len(adj), []            # 0 new, 1 open, 2 finished

    def visit(u):
        state[u] = 1
        path.append(u)
        for v in adj[u]:
            if state[v] == 1:
                return path[path.index(v):]
            if state[v] == 0:
                found = visit(v)
                if found:
                    return found
        path.pop()
        state[u] = 2
        return []

    for u in range(len(adj)):
        if state[u] == 0:
            found = visit(u)
            if found:
                return found
    return []`, gen: '(lambda g: [[v for x, v in g[1] if x == u] for u in range(g[0])])(rand_graph(R, directed=True, m=R.randint(0, 9)))', ex: ['sorted(directed_cycle([[1, 2], [2], [3], [1]])) == [1, 2, 3]', 'directed_cycle([[1, 2], [2], []]) == []'] }),
  fn({ en: 'The same for a simple **undirected** graph: return the vertices of a cycle (at least 3, neighbours joined, last joined with first) or `[]`.', hi: 'Wahi simple **undirected** graph ke liye: cycle ke vertices (kam se kam 3, paas wale jude, aakhri pehle se juda) ya `[]` return karo.', sig: 'undirected_cycle(n, edges)', mode: 'lambda g, w, a: g == [] if w == [] else isinstance(g, list) and len(g) > 2 and len(set(g)) == len(g) and all([u, v] in a[1] or [v, u] in a[1] for u, v in zip(g, g[1:] + g[:1]))',
    sol: c`def undirected_cycle(n, edges):
    adj = [[] for _ in range(n)]
    for u, v in edges:
        adj[u].append(v)
        adj[v].append(u)
    parent = [None] * n
    for start in range(n):
        if parent[start] is not None:
            continue
        parent[start], stack = -1, [start]
        while stack:
            u = stack.pop()
            for v in adj[u]:
                if parent[v] is None:
                    parent[v] = u
                    stack.append(v)
                elif v != parent[u] and parent[v] != u:      # an edge that is not in the tree
                    up = [u]                                 # both ways up to the common ancestor
                    while parent[up[-1]] != -1:
                        up.append(parent[up[-1]])
                    side = [v]
                    while side[-1] not in up:
                        side.append(parent[side[-1]])
                    return up[:up.index(side[-1]) + 1] + side[-2::-1]
    return []`, gen: 'rand_graph(R, m=R.randint(0, 9))', ex: ['sorted(undirected_cycle(5, [[0, 1], [1, 2], [2, 3], [3, 1], [3, 4]])) == [1, 2, 3]', 'undirected_cycle(3, [[0, 1], [1, 2]]) == []'] }),
  fn({ en: 'A tree with vertices 1 … n got one extra edge. Return the edge whose removal gives a tree again; if there are several, the one that comes **last** in the list. Use DFS here (union-find follows in a later lesson).', hi: 'Vertices 1 … n ke tree mein ek extra edge judi. Wo edge return karo jise hatane se phir tree bane; kai hon to list mein **aakhri** wali. Yahan DFS se karo (union-find aage ke lesson mein).', sig: 'extra_edge(edges)', one: true,
    sol: c`def extra_edge(edges):
    adj = {}
    for u, v in edges:
        seen, stack = {u}, [u]                  # is there a way from u to v already?
        while stack:
            for w in adj.get(stack.pop(), []):
                if w not in seen:
                    seen.add(w)
                    stack.append(w)
        if v in seen:
            return [u, v]                       # this edge closes the only cycle
        adj.setdefault(u, []).append(v)
        adj.setdefault(v, []).append(u)`, ref: c`def extra_edge(edges):
    n = len(edges)
    for e in reversed(edges):
        rest = [x for x in edges if x != e]
        seen, todo = {1}, [1]
        for u in todo:
            for x in rest:
                if u in x:
                    v = sum(x) - u
                    if v not in seen:
                        seen.add(v)
                        todo.append(v)
        if len(seen) == n:
            return e`, gen: '(lambda n: (lambda t: R.sample(t + [R.choice([[a, b] for a in range(1, n + 1) for b in range(a + 1, n + 1) if [a, b] not in t])], n))([[R.randint(1, i - 1), i] for i in range(2, n + 1)]))(R.randint(3, 7))', ex: ['extra_edge([[1, 3], [2, 4], [1, 2], [1, 5], [2, 3]]) == [2, 3]', 'extra_edge([[1, 2], [2, 3], [1, 3]]) == [1, 3]'] }),
  fn({ en: 'Now **directed**: a rooted tree (edges from parent to child, vertices 1 … n) got one extra directed edge. Return the edge to remove so that a rooted tree remains; if there are several, the last one in the list. (Either some vertex has two parents, or there is a cycle, or both.)', hi: 'Ab **directed**: rooted tree (edges parent se child, vertices 1 … n) mein ek extra directed edge judi. Jo edge hatane se rooted tree bache wo return karo; kai hon to list mein aakhri. (Ya to kisi vertex ke do parents hain, ya cycle hai, ya dono.)', sig: 'extra_arrow(edges)', one: true,
    sol: c`def extra_arrow(edges):
    n = len(edges)
    parent, first, second = {}, None, None
    for u, v in edges:
        if v in parent:
            first, second = [parent[v], v], [u, v]      # v has two parents
        else:
            parent[v] = u

    def is_tree(skip):
        up = {v: u for u, v in edges if [u, v] != skip}
        if len(up) != n - 1:
            return False
        for v in range(1, n + 1):                       # everybody must get up to a root
            for _ in range(n):
                v = up.get(v, v)
            if v in up:
                return False
        return True

    if second:
        return second if is_tree(second) else first
    v = 1                                               # nobody has two parents: there is just a cycle
    for _ in range(n):
        v = parent[v]                                   # now v is on the cycle
    ring, x = set(), v
    while x not in ring:
        ring.add(x)
        x = parent[x]
    return next([a, b] for a, b in reversed(edges) if a in ring and b in ring)`, ref: c`def extra_arrow(edges):
    n = len(edges)
    for e in reversed(edges):
        rest = [x for x in edges if x != e]
        kids = [v for _, v in rest]
        if len(set(kids)) != n - 1:
            continue
        root = (set(range(1, n + 1)) - set(kids)).pop()
        todo = [root]
        for u in todo:
            todo += [v for x, v in rest if x == u]
            if len(todo) > n:
                break
        if len(todo) == n:
            return e`, gen: '(lambda n: (lambda t: (lambda q: R.sample([[q[a], q[b]] for a, b in t + [R.choice([[a, b] for a in range(n) for b in range(n) if a != b and [a, b] not in t])]], n))(R.sample(range(1, n + 1), n)))([[R.randrange(i), i] for i in range(1, n)]))(R.randint(3, 6))', ex: ['extra_arrow([[2, 5], [1, 4], [5, 3], [1, 2], [2, 1]]) == [2, 1]', 'extra_arrow([[1, 2], [3, 2], [1, 3]]) == [3, 2]'] }),
  fn({ en: 'Is there a cycle of at least 4 neighbouring cells (up, down, left, right) that all contain the same letter?', hi: 'Kya kam se kam 4 padosi cells (upar, neeche, baayen, daayen) ka cycle hai jin sab mein same letter ho?', sig: 'letter_ring(grid)', one: true,
    sol: c`def letter_ring(grid):
    rows, cols, seen = len(grid), len(grid[0]), set()
    for r in range(rows):
        for c in range(cols):
            if (r, c) in seen:
                continue
            seen.add((r, c))
            stack = [(r, c, -1, -1)]                  # cell and the cell we came from
            while stack:
                x, y, px, py = stack.pop()
                for a, b in ((x + 1, y), (x - 1, y), (x, y + 1), (x, y - 1)):
                    if 0 <= a < rows and 0 <= b < cols and grid[a][b] == grid[r][c] and (a, b) != (px, py):
                        if (a, b) in seen:
                            return True
                        seen.add((a, b))
                        stack.append((a, b, x, y))
    return False`, ref: c`def letter_ring(grid):
    cells = {(r, c): x for r, row in enumerate(grid) for c, x in enumerate(row)}
    g = {q: q for q in cells}
    for r, c in cells:
        for q in ((r + 1, c), (r, c + 1)):
            if q in cells and cells[q] == cells[r, c]:
                a, b = g[r, c], g[q]
                if a == b:
                    return True
                g = {k: a if v == b else v for k, v in g.items()}
    return False`, gen: '(lambda r, k: [[R.choice("aaab") for _ in range(k)] for _ in range(r)])(R.randint(1, 4), R.randint(1, 4))', ex: ['letter_ring([[\'a\', \'a\', \'a\', \'a\'], [\'a\', \'a\', \'a\', \'b\']]) is True', 'letter_ring([[\'a\'], [\'a\'], [\'b\']]) is False'] }),
  fn({ en: 'Return the length of the shortest cycle of a simple undirected graph, or -1. BFS from every vertex: an edge that isn\'t in the tree closes a cycle of length dist[u] + dist[v] + 1.', hi: 'Simple undirected graph ke sabse chhote cycle ki length ya -1 return karo. Har vertex se BFS: jo edge tree mein nahi wo dist[u] + dist[v] + 1 length ka cycle banati hai.', sig: 'shortest_ring(n, edges)',
    sol: c`from collections import deque

def shortest_ring(n, edges):
    adj = [[] for _ in range(n)]
    for u, v in edges:
        adj[u].append(v)
        adj[v].append(u)
    best = float("inf")
    for start in range(n):
        dist, parent = [-1] * n, [-1] * n
        dist[start], queue = 0, deque([start])
        while queue:
            u = queue.popleft()
            for v in adj[u]:
                if dist[v] == -1:
                    dist[v], parent[v] = dist[u] + 1, u
                    queue.append(v)
                elif parent[u] != v:
                    best = min(best, dist[u] + dist[v] + 1)
    return best if best < float("inf") else -1`, ref: c`def shortest_ring(n, edges):
    from itertools import permutations
    e = {tuple(x) for x in edges} | {(b, a) for a, b in edges}
    for k in range(3, n + 1):
        for q in permutations(range(n), k):
            if all((a, b) in e for a, b in zip(q, q[1:] + q[:1])):
                return k
    return -1`, gen: 'rand_graph(R, nmax=6)', ex: ['shortest_ring(5, [[1, 3], [0, 3], [1, 2], [2, 4], [1, 4]]) == 3', 'shortest_ring(5, [[1, 3], [2, 3], [0, 3]]) == -1'] }),
  fn({ en: 'A connected undirected graph with **exactly one** cycle (n edges). Return for each vertex the distance to the cycle. (Pluck leaves until none is left: the rest is the cycle.)', hi: 'Connected undirected graph jisme **theek ek** cycle hai (n edges). Har vertex ke liye cycle tak ki distance return karo. (Leaves todte jao jab tak koi na bache: jo bacha wo cycle hai.)', sig: 'cycle_distances(n, edges)',
    sol: c`def cycle_distances(n, edges):
    adj = [[] for _ in range(n)]
    for u, v in edges:
        adj[u].append(v)
        adj[v].append(u)
    degree = [len(a) for a in adj]
    leaves = [v for v in range(n) if degree[v] == 1]
    above = {}                                   # leaf -> the neighbour that stays
    for v in leaves:
        for u in adj[v]:
            if u not in above and degree[u] > 0:
                above[v] = u
                degree[u] -= 1
                if degree[u] == 1:
                    leaves.append(u)
        degree[v] = 0
    dist = [0] * n
    for v in reversed(leaves):                   # last plucked = nearest to the cycle
        dist[v] = dist[above[v]] + 1
    return dist`, ref: c`def cycle_distances(n, edges):
    ring = set(range(n))
    while True:
        leaf = [v for v in ring if sum(v in e and set(e) <= ring for e in edges) == 1]
        if not leaf:
            break
        ring -= set(leaf)
    d = {v: 0 for v in ring}
    todo = list(ring)
    for u in todo:
        for e in edges:
            if u in e and sum(e) - u not in d:
                d[sum(e) - u] = d[u] + 1
                todo.append(sum(e) - u)
    return [d[v] for v in range(n)]`, gen: '(lambda n, k, q: (n, [[q[i], q[(i + 1) % k]] for i in range(k)] + [[q[R.randrange(i)], q[i]] for i in range(k, n)]))(*(lambda n: (n, R.randint(3, n), R.sample(range(n), n)))(R.randint(3, 9)))', ex: ['cycle_distances(4, [[3, 2], [2, 0], [0, 1], [1, 3]]) == [0, 0, 0, 0]', 'cycle_distances(3, [[2, 1], [1, 0], [0, 2]]) == [0, 0, 0]'] }),
  fn({ en: 'Directed graph (maybe with loops). Does **every** way from `s` end at `t`? That means: t has no outgoing edge, every other vertex reached from s has one, and no cycle can be reached from s.', hi: 'Directed graph (loops bhi ho sakte hain). Kya `s` se **har** raasta `t` par khatam hota hai? Matlab: t se koi edge nahi nikalti, s se pahunche har doosre vertex ki ek edge hai, aur s se koi cycle nahi milta.', sig: 'always_ends_at(n, edges, s, t)',
    sol: c`def always_ends_at(n, edges, s, t):
    adj = [[] for _ in range(n)]
    for u, v in edges:
        adj[u].append(v)
    state = [0] * n

    def good(u):
        if state[u]:
            return state[u] == 2                 # open again: a cycle
        if not adj[u]:
            return u == t
        state[u] = 1
        if all(good(v) for v in adj[u]):
            state[u] = 2
            return True
        return False

    return not adj[t] and good(s)`, ref: c`def always_ends_at(n, edges, s, t):
    level = {s}
    for _ in range(n + 1):
        ends = {u for u in level if not any(a == u for a, _ in edges)}
        if ends - {t}:
            return False
        level = {b for a, b in edges if a in level}
    return not level`, gen: '(lambda n: (n, [[R.randrange(n), R.randrange(n)] if R.random() < 0.15 else sorted(R.sample(range(n), 2)) for _ in range(R.randint(1, 7))], 0, n - 1))(R.randint(2, 5))', ex: ['always_ends_at(2, [[0, 1], [0, 1], [1, 1], [0, 1]], 0, 1) is False', 'always_ends_at(4, [[0, 3], [0, 3]], 0, 3) is True'] }),

  h('Practice: two colours', 'Practice: do colours'),
  fn({ en: 'Is this undirected graph (adjacency lists, maybe several parts) bipartite?', hi: 'Kya ye undirected graph (adjacency lists, shayad kai hisse) bipartite hai?', sig: 'is_bipartite(adj)', one: true,
    sol: c`def is_bipartite(adj):
    side = [None] * len(adj)
    for start in range(len(adj)):
        if side[start] is not None:
            continue
        side[start], stack = 0, [start]
        while stack:
            u = stack.pop()
            for v in adj[u]:
                if side[v] is None:
                    side[v] = 1 - side[u]
                    stack.append(v)
                elif side[v] == side[u]:
                    return False
    return True`, ref: c`def is_bipartite(adj):
    n = len(adj)
    return any(all((m >> u & 1) != (m >> v & 1) for u in range(n) for v in adj[u]) for m in range(1 << n))`, gen: '(lambda g: [[a + b - u for a, b in g[1] if u in (a, b)] for u in range(g[0])])(rand_graph(R, m=R.randint(0, 7)))', ex: ['is_bipartite([[3, 1], [0], [3], [2, 0, 4], [5, 3], [4]]) is True', 'is_bipartite([[2, 1], [2, 0], [1, 0]]) is False'] }),
  fn({ en: 'Return the two groups `[X, Y]` of a **bipartite** graph as sorted lists, where in each component the smallest vertex belongs to X; if the graph isn\'t bipartite, return the vertices of a **proof**: an odd cycle, as a list of numbers. Any odd cycle is accepted.', hi: '**Bipartite** graph ke do groups `[X, Y]` sorted lists mein return karo, har component ka sabse chhota vertex X mein; bipartite na ho to **saboot** return karo: odd cycle ke vertices ki list. Koi bhi odd cycle chalega.', sig: 'groups_or_proof(n, edges)', mode: 'lambda g, w, a: g == w if w == [] or isinstance(w[0], list) else isinstance(g, list) and len(g) % 2 == 1 and len(set(g)) == len(g) and all([u, v] in a[1] or [v, u] in a[1] for u, v in zip(g, g[1:] + g[:1]))',
    sol: c`from collections import deque

def groups_or_proof(n, edges):
    adj = [[] for _ in range(n)]
    for u, v in edges:
        adj[u].append(v)
        adj[v].append(u)
    ring, parent = [None] * n, [None] * n
    for start in range(n):
        if ring[start] is not None:
            continue
        ring[start], queue = 0, deque([start])
        while queue:
            u = queue.popleft()
            for v in adj[u]:
                if ring[v] is None:
                    ring[v], parent[v] = ring[u] + 1, u
                    queue.append(v)
                elif ring[v] == ring[u]:              # an edge inside a ring: walk up on both sides
                    left, right = [u], [v]
                    while left[-1] != right[-1]:
                        left.append(parent[left[-1]])
                        right.append(parent[right[-1]])
                    return left + right[-2::-1]
    return [[v for v in range(n) if ring[v] % 2 == 0], [v for v in range(n) if ring[v] % 2]]`, gen: 'rand_graph(R, m=R.randint(0, 7))', ex: ['groups_or_proof(4, [[0, 1], [2, 1], [2, 3]]) == [[0, 2], [1, 3]]', 'len(groups_or_proof(3, [[0, 1], [1, 2], [0, 2]])) == 3'] }),
  fn({ en: 'People 1 … n, `dislikes` = pairs that must not be in the same group. Can they be split into two groups?', hi: 'Log 1 … n, `dislikes` = pairs jo ek group mein nahi hone chahiye. Kya do groups mein baant sakte hain?', sig: 'can_split_people(n, dislikes)',
    sol: c`def can_split_people(n, dislikes):
    adj = [[] for _ in range(n + 1)]
    for a, b in dislikes:
        adj[a].append(b)
        adj[b].append(a)
    side = {}
    for start in range(1, n + 1):
        if start in side:
            continue
        side[start], stack = 0, [start]
        while stack:
            u = stack.pop()
            for v in adj[u]:
                if v not in side:
                    side[v] = 1 - side[u]
                    stack.append(v)
                elif side[v] == side[u]:
                    return False
    return True`, gen: '(lambda g: (g[0], [[a + 1, b + 1] for a, b in g[1]]))(rand_graph(R, m=R.randint(0, 7)))', ex: ['can_split_people(5, [[3, 5], [2, 5], [1, 3], [2, 4], [1, 2]]) is True', 'can_split_people(3, [[2, 3], [1, 3], [1, 2]]) is False'] }),
  prog({ en: '**More friends between two teams.** A tree with n vertices (1 … n) is given: n, then n − 1 edges. Print how many edges can be added at most so that the graph stays simple and bipartite.', hi: '**Do teams ke beech aur edges.** n vertices (1 … n) ka tree: n, phir n − 1 edges. Zyada se zyada kitni edges jod sakte hain ki graph simple aur bipartite rahe, print karo.',
    sol: c`n = int(input())
adj = [[] for _ in range(n + 1)]
for _ in range(n - 1):
    u, v = map(int, input().split())
    adj[u].append(v)
    adj[v].append(u)
side, stack = {1: 0}, [1]
while stack:
    u = stack.pop()
    for v in adj[u]:
        if v not in side:
            side[v] = 1 - side[u]
            stack.append(v)
ones = sum(side.values())
print(ones * (n - ones) - (n - 1))`, inputs: ['4\n1 2\n2 3\n2 4', '2\n1 2'], gen: '(lambda n: f"{n}\\n" + "".join(f"{R.randint(1, i - 1)} {i}\\n" for i in range(2, n + 1)))(R.randint(1, 9))' }),
  fn({ en: 'Put the vertices 1 … n into groups 1, 2, 3, … so that every edge joins **neighbouring** group numbers. Return the largest possible number of groups, or -1. (Per component: impossible if not bipartite; otherwise the largest number of BFS rings over all starts.)', hi: 'Vertices 1 … n ko groups 1, 2, 3, … mein aise rakho ki har edge **padosi** group numbers jode. Groups ki sabse badi mumkin ginti ya -1 return karo. (Har component: bipartite nahi to asambhav; warna saare starts mein BFS rings ki sabse badi ginti.)', sig: 'most_layers(n, edges)',
    sol: c`def most_layers(n, edges):
    adj = [[] for _ in range(n + 1)]
    for u, v in edges:
        adj[u].append(v)
        adj[v].append(u)
    best = {}                                     # smallest vertex of the component -> rings
    for start in range(1, n + 1):
        dist, order = {start: 0}, [start]
        for u in order:
            for v in adj[u]:
                if v not in dist:
                    dist[v] = dist[u] + 1
                    order.append(v)
                elif dist[v] == dist[u]:
                    return -1                     # an odd cycle
        name = min(order)
        best[name] = max(best.get(name, 0), dist[order[-1]] + 1)
    return sum(best.values())`, ref: c`def most_layers(n, edges):
    from itertools import product
    best = -1
    for q in product(range(n), repeat=n):
        if all(abs(q[u - 1] - q[v - 1]) == 1 for u, v in edges) and set(q) == set(range(max(q) + 1)):
            best = max(best, max(q) + 1)
    return best`, n: 25, gen: '(lambda g: (g[0], [[a + 1, b + 1] for a, b in g[1]]))(rand_graph(R, nmax=5, m=R.randint(0, 6)))', ex: ['most_layers(5, [[2, 3], [1, 2], [2, 5], [1, 4], [3, 4]]) == 4', 'most_layers(5, [[1, 3], [4, 5], [2, 5]]) == 5'] }),

  h('Practice: functional graphs', 'Practice: functional graphs'),
  fn({ en: '`a` is a permutation of 0 … n − 1. From i you go to a[i], then a[a[i]], … Return the length of the longest cycle, O(n).', hi: '`a` 0 … n − 1 ka permutation hai. i se a[i], phir a[a[i]], … Sabse lambe cycle ki length O(n) mein return karo.', sig: 'longest_permutation_ring(a)', one: true,
    sol: c`def longest_permutation_ring(a):
    seen, best = [False] * len(a), 0
    for i in range(len(a)):
        k = 0
        while not seen[i]:                # in a permutation every vertex lies on a cycle
            seen[i] = True
            i = a[i]
            k += 1
        best = max(best, k)
    return best`, gen: '(lambda n: R.sample(range(n), n))(R.randint(1, 10))', ex: ['longest_permutation_ring([7, 5, 9, 8, 6, 0, 3, 2, 1, 4]) == 10', 'longest_permutation_ring([1, 7, 3, 2, 4, 6, 5, 0]) == 3'] }),
  fn({ en: 'Each vertex i has at most one outgoing edge, to `nxt[i]` (-1 = none). Return the length of the longest cycle or -1.', hi: 'Har vertex i ki zyada se zyada ek nikalti edge, `nxt[i]` tak (-1 = nahi). Sabse lambe cycle ki length ya -1 return karo.', sig: 'longest_ring(nxt)', one: true,
    sol: c`def longest_ring(nxt):
    time, clock, best = {}, 0, -1
    for start in range(len(nxt)):
        begin, u = clock, start
        while u != -1 and u not in time:
            time[u] = clock
            clock += 1
            u = nxt[u]
        if u != -1 and time[u] >= begin:          # visited in this very walk: a new cycle
            best = max(best, clock - time[u])
    return best`, ref: c`def longest_ring(nxt):
    best = -1
    for s in range(len(nxt)):
        u, k = nxt[s], 1
        while u not in (-1, s) and k <= len(nxt):
            u, k = nxt[u], k + 1
        if u == s:
            best = max(best, k)
    return best`, gen: FUN(9, true), ex: ['longest_ring([-1, 6, 4, -1, -1, 2, 1, 2, 3]) == 2', 'longest_ring([-1, 6, 1, 5, 1, 1, 4, 3]) == 3'] }),
  fn({ en: 'Same kind of graph. Return the vertex that can be reached from both a and b and for which the **larger** of the two distances is smallest (ties: smaller number), or -1.', hi: 'Usi tarah ka graph. Wo vertex return karo jahan a aur b dono se pahunch sakein aur jiske liye do distances mein se **badi** sabse kam ho (barabari: chhota number), ya -1.', sig: 'meeting_point(nxt, a, b)',
    sol: c`def meeting_point(nxt, a, b):
    def walk(u):
        dist, k = {}, 0
        while u != -1 and u not in dist:
            dist[u] = k
            u, k = nxt[u], k + 1
        return dist

    da, db = walk(a), walk(b)
    return min((v for v in da if v in db), key=lambda v: (max(da[v], db[v]), v), default=-1)`, gen: `(lambda f: (f, R.randrange(len(f)), R.randrange(len(f))))(${FUN(8, true)})`, ex: ['meeting_point([7, -1, 3, -1, 6, 7, 7, 4], 6, 4) == 6', 'meeting_point([2, 4, 5, 2, -1, 1], 3, 4) == 4'] }),
  fn({ en: 'Every vertex has exactly one outgoing edge. For each start return how many **different** vertices its walk visits. O(n) for all together.', hi: 'Har vertex ki theek ek nikalti edge. Har start ke liye uski walk kitne **alag** vertices dekhti hai, return karo. Sabke liye milkar O(n).', sig: 'walk_sizes(nxt)', one: true,
    sol: c`def walk_sizes(nxt):
    size = [0] * len(nxt)
    for start in range(len(nxt)):
        way, at, u = [], {}, start
        while not size[u] and u not in at:
            at[u] = len(way)
            way.append(u)
            u = nxt[u]
        if not size[u]:                              # a new cycle, beginning at place at[u]
            k = len(way) - at[u]
            for v in way[at[u]:]:
                size[v] = k
            del way[at[u]:]
        for v in reversed(way):                      # the way to it: one more each
            size[v] = size[nxt[v]] + 1
    return size`, ref: c`def walk_sizes(nxt):
    out = []
    for u in range(len(nxt)):
        seen = set()
        while u not in seen:
            seen.add(u)
            u = nxt[u]
        out.append(len(seen))
    return out`, gen: FUN(10), big: '[(i + 1) % 50000 if i < 50000 else i - 1 for i in range(100000)]', limit: 3, ex: ['walk_sizes([6, 5, 7, 7, 2, 4, 2, 5]) == [6, 5, 4, 5, 4, 4, 5, 4]', 'walk_sizes([3, 0, 1, 2]) == [4, 4, 4, 4]'] }),
  fn({ en: 'Each employee i sits at a **round** table only next to `favourite[i]` (≠ i). Return the largest number that can be invited. (Either one long cycle alone, or all pairs of mutual favourites, each with the longest chains that lead to its two members.)', hi: 'Har employee i **gol** table par tabhi baithta hai jab paas mein `favourite[i]` (≠ i) ho. Zyada se zyada kitne bula sakte hain? (Ya to ek lamba cycle akela, ya aapas ke saare favourite pairs, har ek ke dono taraf aane wali sabse lambi chains ke saath.)', sig: 'round_table(favourite)', one: true,
    sol: c`def round_table(favourite):
    n = len(favourite)
    fans = [0] * n
    for f in favourite:
        fans[f] += 1
    chain = [1] * n                                 # longest chain that ends in i
    leaves = [i for i in range(n) if fans[i] == 0]
    for i in leaves:                                # peel off everything that isn't on a cycle
        f = favourite[i]
        chain[f] = max(chain[f], chain[i] + 1)
        fans[f] -= 1
        if fans[f] == 0:
            leaves.append(f)
    ring, pairs, seen = 0, 0, set(leaves)
    for i in range(n):
        if i in seen:
            continue
        k, u = 0, i
        while u not in seen:
            seen.add(u)
            u, k = favourite[u], k + 1
        if k == 2:
            pairs += chain[i] + chain[favourite[i]]
        else:
            ring = max(ring, k)
    return max(ring, pairs)`, ref: c`def round_table(favourite):
    from itertools import permutations
    n = len(favourite)
    for k in range(n, 1, -1):
        for q in permutations(range(n), k):
            if all(favourite[x] in (q[i - 1], q[(i + 1) % k]) for i, x in enumerate(q)):
                return k
    return 0`, n: 25, gen: FUN(6), ex: ['round_table([1, 2, 1, 1, 1, 4]) == 4', 'round_table([4, 3, 4, 1, 5, 2]) == 3'] }),
  prog({ en: '**Who is to blame?** Each of the n pupils blames exactly one pupil (maybe himself). The teacher begins with pupil a, goes to the one he blames, and so on; the first pupil who is visited for the second time is punished. Read n and the list (1 … n). Print for a = 1 … n who is punished.', hi: '**Kasoor kiska?** n mein se har pupil theek ek pupil (shayad khud) ko dosh deta hai. Teacher pupil a se shuru karta hai, jise wo dosh de uske paas jaata hai, aur aise hi; jo pehla pupil doosri baar mile use saza. n aur list (1 … n) padho. a = 1 … n ke liye print karo kise saza milti hai.',
    sol: c`n = int(input())
nxt = [0] + list(map(int, input().split()))
out = []
for a in range(1, n + 1):
    seen = set()
    while a not in seen:
        seen.add(a)
        a = nxt[a]
    out.append(a)
print(*out)`, inputs: ['5\n3 1 4 3 5', '2\n2 1'], gen: '(lambda n: f"{n}\\n" + " ".join(str(R.randint(1, n)) for _ in range(n)))(R.randint(1, 9))' }),
  fn({ en: 'A trio = three vertices that are all joined with each other. Its degree = number of edges from the trio to other vertices. Return the smallest degree of a trio, or -1.', hi: 'Trio = teen vertices jo sab aapas mein jude hon. Uski degree = trio se baaki vertices tak ki edges. Kisi trio ki sabse chhoti degree ya -1 return karo.', sig: 'loneliest_trio(n, edges)',
    sol: c`def loneliest_trio(n, edges):
    near = [set() for _ in range(n)]
    for u, v in edges:
        near[u].add(v)
        near[v].add(u)
    best = float("inf")
    for u, v in edges:
        for w in near[u] & near[v]:
            best = min(best, len(near[u]) + len(near[v]) + len(near[w]) - 6)
    return best if best < float("inf") else -1`, ref: c`def loneliest_trio(n, edges):
    from itertools import combinations
    e = {frozenset(x) for x in edges}
    d = [sum(1 for x in e if len(x & set(t)) == 1) for t in combinations(range(n), 3) if all(frozenset(q) in e for q in combinations(t, 2))]
    return min(d, default=-1)`, gen: 'rand_graph(R)', ex: ['loneliest_trio(5, [[0, 2], [1, 2], [3, 4], [0, 1], [1, 3]]) == 1', 'loneliest_trio(3, [[0, 1], [1, 2], [0, 2]]) == 0'] }),
);
