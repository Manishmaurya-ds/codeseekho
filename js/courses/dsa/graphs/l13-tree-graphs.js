// DSA › Graphs › 13. Trees as graphs. Original lesson for CodeSeekho.
import { c, p, h, tip, warn, ex, quiz, mcq, fn, prog, lesson } from '../kit.js';

const T = (n = 9) => `(lambda n, q: (n, [R.sample([q[R.randrange(i)], q[i]], 2) for i in range(1, n)]))(*(lambda n: (n, R.sample(range(n), n)))(R.randint(1, ${n})))`;

export default lesson('tree-graphs', 'Trees without a root: centre, diameter, sums', 'Bina root ke trees: centre, diameter, jod',
  p(`In the tree lessons there was a \`TreeNode\` with \`left\` and \`right\`. In contests a tree usually comes as **n and a list of n − 1 edges**: a connected graph without cycles. There is no root; you may hang the tree up at any vertex you like. Usually we take vertex 0.

The standard recipe has two passes:

1. **Down**: visit the vertices from the root (BFS or a stack) and store for each its parent and the **order**.
2. **Up**: go through this order **backwards**. Then every vertex is handled after all its children, so sizes, sums and heights of subtrees can be collected without recursion.`,
    `Tree lessons mein \`TreeNode\` tha, \`left\` aur \`right\` ke saath. Contests mein tree aam taur par **n aur n − 1 edges ki list** ke roop mein aata hai: connected graph bina cycle. Root nahi hota; kisi bhi vertex se latka sakte ho. Aam taur par vertex 0 lete hain.

Standard recipe mein do passes:

1. **Neeche**: root se vertices visit karo (BFS ya stack) aur har ek ka parent aur **order** rakho.
2. **Upar**: isi order par **ulta** chalo. Tab har vertex apne saare children ke baad aata hai, to subtrees ke size, jod aur heights bina recursion ikatthe ho jaate hain.`),
  ex('Down and up', 'Neeche aur upar', c`n = 7
edges = [(0, 1), (0, 2), (1, 3), (1, 4), (2, 5), (5, 6)]
adj = [[] for _ in range(n)]
for u, v in edges:
    adj[u].append(v)
    adj[v].append(u)

parent, order = [-1] * n, [0]
for u in order:                             # the list grows while we walk through it
    for v in adj[u]:
        if v != parent[u]:                  # in a tree this is enough: no "seen" set needed
            parent[v] = u
            order.append(v)
print("order: ", order)
print("parent:", parent)

size, height = [1] * n, [0] * n
for v in reversed(order[1:]):               # children before parents
    size[parent[v]] += size[v]
    height[parent[v]] = max(height[parent[v]], height[v] + 1)
print("size:  ", size)
print("height:", height)`,
    `- \`v != parent[u]\` replaces the visited set, because in a tree the parent is the only neighbour that has been seen already.
- No recursion: a tree can be a chain with 100 000 vertices.`,
    `- \`v != parent[u]\` visited set ki jagah leta hai, kyunki tree mein parent hi wo akela neighbour hai jo pehle dekha gaya.
- Recursion nahi: tree 1,00,000 vertices ki chain ho sakta hai.`),
  h('Diameter and centre', 'Diameter aur centre'),
  p(`The **diameter** is the length of the longest path in the tree. Two BFS are enough:

1. Start anywhere, find the farthest vertex a.
2. Start at a, find the farthest vertex b. The way a … b is a diameter.

*Why is a an end of a diameter?* Imagine the tree hung up at the start. The deepest vertex a is at least as deep as both ends of any longest path. If a weren't an end of some longest path, one end of that path could be exchanged for a without making it shorter.

The **eccentricity** of a vertex is the distance to its farthest vertex. The **centre** is the vertex (or the two neighbours) with the smallest eccentricity: exactly the **middle of the diameter**. Another way to find it: pluck all leaves at once, again and again, until one or two vertices are left.`,
    `**Diameter** tree ke sabse lambe path ki length hai. Do BFS kaafi hain:

1. Kahin se bhi shuru, sabse door ka vertex a dhoondho.
2. a se shuru, sabse door ka vertex b dhoondho. Raasta a … b diameter hai.

*a diameter ka sira kyun hai?* Socho tree start se latka hai. Sabse gehra vertex a kisi bhi longest path ke dono siron jitna ya zyada gehra hai. Agar a kisi longest path ka sira na hota, to us path ka ek sira a se badal sakte the, bina use chhota kiye.

Vertex ki **eccentricity** = uske sabse door ke vertex tak distance. **Centre** = sabse kam eccentricity wala vertex (ya do padosi): theek **diameter ka beech**. Doosra tareeka: saari leaves ek saath todo, baar-baar, jab tak ek ya do vertices bachein.`),
  h('An answer for every root: rerooting', 'Har root ke liye jawab: rerooting'),
  p(`"For **each** vertex: what is the sum of the distances to all others?" One BFS per vertex costs O(n²). Better: compute the answer for vertex 0, then **move the root** along an edge u → v. If v's side has \`size[v]\` vertices, these all come 1 nearer, and the other n − size[v] go 1 farther:

\`answer[v] = answer[u] − size[v] + (n − size[v])\`

So every further answer costs O(1), O(n) in total. This trick is called **rerooting**: one pass up, one pass down.`,
    `"**Har** vertex ke liye: baaki sab tak ki distances ka jod?" Har vertex se ek BFS O(n²). Behtar: vertex 0 ka jawab nikaalo, phir **root ko** edge u → v par **khiskao**. v ki taraf \`size[v]\` vertices hon to wo sab 1 paas aate hain, aur baaki n − size[v] 1 door jaate hain:

\`answer[v] = answer[u] − size[v] + (n − size[v])\`

To har agla jawab O(1), kul O(n). Is trick ko **rerooting** kehte hain: ek pass upar, ek pass neeche.`),
  tip(`"How many paths use this edge?" In a tree each edge splits the vertices into two sides of size s and n − s: s · (n − s) pairs. This one formula solves a surprising number of problems.`,
    `"Is edge ko kitne paths use karte hain?" Tree mein har edge vertices ko do taraf baant deti hai, size s aur n − s: s · (n − s) pairs. Ye ek formula hairaan karne wali ginti ke problems hal karta hai.`),
  warn(`n = 1 is a tree, too: no edges, diameter 0, centre itself. Test this case.`,
    `n = 1 bhi tree hai: edges nahi, diameter 0, centre khud. Ye case jaancho.`),

  quiz(
    mcq('A tree is a path with 8 vertices. How many centres has it, and what is its diameter?', 'Tree 8 vertices ka path hai. Kitne centres aur diameter kitna?', [['2 centres, diameter 7', '2 centres, diameter 7'], ['1 centre, diameter 8', '1 centre, diameter 8'], ['8 centres, diameter 1', '8 centres, diameter 1']], 0, 'An odd diameter has two middle vertices.', 'Odd diameter ke beech do vertices hote hain.'),
    mcq('Sum of the distances from the root is 20, n = 9. The child v has a subtree of size 4. Sum of the distances from v?', 'Root se distances ka jod 20, n = 9. Child v ke subtree ka size 4. v se distances ka jod?', ['21', '19', '16', '25'], 0, '20 − 4 + 5 = 21.', '20 − 4 + 5 = 21.'),
    mcq('Does "two BFS" also find the longest path in a graph with cycles?', 'Kya "do BFS" cycles wale graph mein bhi longest path deta hai?', [['No, only in trees', 'Nahi, sirf trees mein'], ['Yes', 'Haan'], ['Only if it is bipartite', 'Sirf bipartite ho to']], 0, 'The proof needs that there is just one path between two vertices.', 'Proof ko chahiye ki do vertices ke beech ek hi path ho.'),
  ),

  h('Practice: shape', 'Practice: shape'),
  fn({ en: 'Return the diameter (number of edges) of a tree with vertices 0 … n − 1, also for long chains.', hi: 'Vertices 0 … n − 1 wale tree ka diameter (edges ki ginti) return karo, lambi chains par bhi.', sig: 'tree_diameter_edges(n, edges)',
    sol: c`def tree_diameter_edges(n, edges):
    adj = [[] for _ in range(n)]
    for u, v in edges:
        adj[u].append(v)
        adj[v].append(u)

    def farthest(s):
        dist, order = {s: 0}, [s]
        for u in order:
            for v in adj[u]:
                if v not in dist:
                    dist[v] = dist[u] + 1
                    order.append(v)
        return order[-1], dist[order[-1]]

    return farthest(farthest(0)[0])[1]`, ref: c`def tree_diameter_edges(n, edges):
    best = 0
    for s in range(n):
        d, todo = {s: 0}, [s]
        for u in todo:
            for e in edges:
                if u in e and sum(e) - u not in d:
                    d[sum(e) - u] = d[u] + 1
                    todo.append(sum(e) - u)
        best = max(best, max(d.values()))
    return best`, gen: T(), big: '(50000, [[i, i + 1] for i in range(49999)])', limit: 3, ex: ['tree_diameter_edges(6, [[5, 0], [0, 2], [3, 0], [5, 1], [3, 4]]) == 4', 'tree_diameter_edges(4, [[2, 1], [0, 2], [0, 3]]) == 3'] }),
  fn({ en: 'Now with lengths: edges `[u, v, w]`, w ≥ 1. Return a longest path as `(length, list of vertices)`. Any longest path is accepted.', hi: 'Ab lambaiyon ke saath: edges `[u, v, w]`, w ≥ 1. Ek longest path `(length, vertices ki list)` return karo. Koi bhi longest path chalega.', sig: 'longest_tree_path(n, edges)', mode: 'lambda g, w, a: g[0] == w[0] and len(set(g[1])) == len(g[1]) and sum(next((x for p, q, x in a[1] if {p, q} == {u, v}), -999) for u, v in zip(g[1], g[1][1:])) == g[0]',
    sol: c`def longest_tree_path(n, edges):
    adj = [[] for _ in range(n)]
    for u, v, w in edges:
        adj[u].append((v, w))
        adj[v].append((u, w))

    def farthest(s):
        dist, parent, order = {s: 0}, {s: -1}, [s]
        for u in order:
            for v, w in adj[u]:
                if v not in dist:
                    dist[v], parent[v] = dist[u] + w, u
                    order.append(v)
        end = max(dist, key=dist.get)
        return end, dist[end], parent

    a, _, _ = farthest(0)
    b, length, parent = farthest(a)
    path = []
    while b != -1:
        path.append(b)
        b = parent[b]
    return length, path`, gen: `(lambda t: (t[0], [[*e, R.randint(1, 9)] for e in t[1]]))(${T()})`, ex: ['longest_tree_path(4, [[0, 1, 2], [0, 2, 3], [0, 3, 4]])[0] == 7'] }),
  fn({ en: '**The best place for a file server.** Return the sorted list of the centres of a tree (vertices with the smallest eccentricity) in O(n) by plucking leaves.', hi: '**File server ki sabse achhi jagah.** Tree ke centres (sabse kam eccentricity wale vertices) ki sorted list leaves todkar O(n) mein return karo.', sig: 'tree_centres(n, edges)',
    sol: c`def tree_centres(n, edges):
    near = [set() for _ in range(n)]
    for u, v in edges:
        near[u].add(v)
        near[v].add(u)
    left, leaves = n, [v for v in range(n) if len(near[v]) <= 1]
    while left > 2:
        left -= len(leaves)
        following = []
        for v in leaves:
            u = near[v].pop()
            near[u].remove(v)
            if len(near[u]) == 1:
                following.append(u)
        leaves = following
    return sorted(leaves)`, ref: c`def tree_centres(n, edges):
    ecc = []
    for s in range(n):
        d, todo = {s: 0}, [s]
        for u in todo:
            for e in edges:
                if u in e and sum(e) - u not in d:
                    d[sum(e) - u] = d[u] + 1
                    todo.append(sum(e) - u)
        ecc.append(max(d.values()))
    return [v for v in range(n) if ecc[v] == min(ecc)]`, gen: T(), ex: ['tree_centres(6, [[3, 1], [0, 3], [1, 4], [5, 3], [0, 2]]) == [3]', 'tree_centres(4, [[0, 1], [3, 0], [0, 2]]) == [0]'] }),
  fn({ en: 'Return the eccentricity of **every** vertex in O(n). (The farthest vertex is always one of the two ends of a diameter.)', hi: '**Har** vertex ki eccentricity O(n) mein return karo. (Sabse door ka vertex hamesha diameter ke do siron mein se ek hota hai.)', sig: 'eccentricities(n, edges)',
    sol: c`def eccentricities(n, edges):
    adj = [[] for _ in range(n)]
    for u, v in edges:
        adj[u].append(v)
        adj[v].append(u)

    def distances(s):
        dist, order = [-1] * n, [s]
        dist[s] = 0
        for u in order:
            for v in adj[u]:
                if dist[v] == -1:
                    dist[v] = dist[u] + 1
                    order.append(v)
        return dist, order[-1]

    _, a = distances(0)
    from_a, b = distances(a)
    from_b, _ = distances(b)
    return [max(x, y) for x, y in zip(from_a, from_b)]`, ref: c`def eccentricities(n, edges):
    ecc = []
    for s in range(n):
        d, todo = {s: 0}, [s]
        for u in todo:
            for e in edges:
                if u in e and sum(e) - u not in d:
                    d[sum(e) - u] = d[u] + 1
                    todo.append(sum(e) - u)
        ecc.append(max(d.values()))
    return ecc`, gen: T(), ex: ['eccentricities(4, [[0, 1], [1, 2], [2, 3]]) == [3, 2, 2, 3]'] }),
  fn({ en: 'Two trees (with n and m vertices; edge lists `a` and `b`) are joined by one new edge anywhere. Return the smallest possible diameter.', hi: 'Do trees (n aur m vertices; edge lists `a` aur `b`) kahin bhi ek nayi edge se jodo. Sabse chhota mumkin diameter return karo.', sig: 'joined_diameter(a, b)',
    sol: c`def joined_diameter(a, b):
    def diameter(edges):
        adj = [[] for _ in range(len(edges) + 1)]
        for u, v in edges:
            adj[u].append(v)
            adj[v].append(u)

        def farthest(s):
            dist, order = {s: 0}, [s]
            for u in order:
                for v in adj[u]:
                    if v not in dist:
                        dist[v] = dist[u] + 1
                        order.append(v)
            return order[-1], dist[order[-1]]

        return farthest(farthest(0)[0])[1]

    x, y = diameter(a), diameter(b)
    return max(x, y, (x + 1) // 2 + 1 + (y + 1) // 2)      # join centre with centre`, ref: c`def joined_diameter(a, b):
    n, m = len(a) + 1, len(b) + 1
    def dia(edges, k):
        best = 0
        for s in range(k):
            d, todo = {s: 0}, [s]
            for u in todo:
                for e in edges:
                    if u in e and sum(e) - u not in d:
                        d[sum(e) - u] = d[u] + 1
                        todo.append(sum(e) - u)
            best = max(best, max(d.values()))
        return best
    base = a + [[u + n, v + n] for u, v in b]
    return min(dia(base + [[i, n + j]], n + m) for i in range(n) for j in range(m))`, n: 25, gen: `(${T(5)}[1], ${T(5)}[1])`, ex: ['joined_diameter([[1, 2], [2, 0], [1, 3]], [[2, 1], [0, 1]]) == 4', 'joined_diameter([[1, 0], [2, 0]], [[1, 0]]) == 3'] }),

  h('Practice: sums and sizes', 'Practice: jod aur sizes'),
  fn({ en: '**The cheapest meeting city.** Tree with road lengths `[u, v, w]`; `people[i]` persons live in city i. For **every** city return the total length of all journeys if everybody travels there. O(n) with rerooting.', hi: '**Sabse sasta meeting shehar.** Road lambaiyon `[u, v, w]` wala tree; shehar i mein `people[i]` log rehte hain. **Har** shehar ke liye return karo ki sab wahan jaayein to saari yatraon ki kul lambai kitni. Rerooting se O(n).', sig: 'meeting_costs(people, roads)',
    sol: c`def meeting_costs(people, roads):
    n, everybody = len(people), sum(people)
    adj = [[] for _ in range(n)]
    for u, v, w in roads:
        adj[u].append((v, w))
        adj[v].append((u, w))
    parent, order = [(-1, 0)] * n, [0]
    for u in order:
        for v, w in adj[u]:
            if v != parent[u][0]:
                parent[v] = (u, w)
                order.append(v)
    below, cost = people[:], [0] * n
    for v in reversed(order[1:]):                 # up: persons and costs inside the subtree
        u, w = parent[v]
        below[u] += below[v]
        cost[u] += cost[v] + below[v] * w
    for v in order[1:]:                           # down: move the meeting place from the parent to v
        u, w = parent[v]
        cost[v] = cost[u] + w * (everybody - 2 * below[v])
    return cost`, ref: c`def meeting_costs(people, roads):
    out = []
    for s in range(len(people)):
        d, todo = {s: 0}, [s]
        for u in todo:
            for a, b, w in roads:
                for x, y in ((a, b), (b, a)):
                    if x == u and y not in d:
                        d[y] = d[u] + w
                        todo.append(y)
        out.append(sum(people[v] * x for v, x in d.items()))
    return out`, gen: `(lambda t: (rand_list(R, t[0], 0, 5), [[*e, R.randint(1, 9)] for e in t[1]]))(${T()})`, ex: ['meeting_costs([1, 1, 1, 1], [[0, 1, 1], [1, 2, 1], [1, 3, 1]]) == [5, 3, 5, 5]'] }),
  fn({ en: 'Bob guesses about a tree: `[u, v]` = "u is the parent of v" (always an edge; no repeated guesses). At least `k` guesses are right. For how many choices of the root can that be? (Moving the root over u → v only changes the guesses [u, v] and [v, u].)', hi: 'Bob tree ke baare mein guess karta hai: `[u, v]` = "u, v ka parent hai" (hamesha edge; guess dobara nahi). Kam se kam `k` guesses sahi hain. Kitne roots ke liye ye mumkin hai? (Root ko u → v par khiskane se sirf guesses [u, v] aur [v, u] badalte hain.)', sig: 'possible_roots(edges, guesses, k)',
    sol: c`def possible_roots(edges, guesses, k):
    n = len(edges) + 1
    adj = [[] for _ in range(n)]
    for u, v in edges:
        adj[u].append(v)
        adj[v].append(u)
    said = {tuple(g) for g in guesses}
    parent, order = [-1] * n, [0]
    for u in order:
        for v in adj[u]:
            if v != parent[u]:
                parent[v] = u
                order.append(v)
    right = [0] * n
    right[0] = sum((parent[v], v) in said for v in range(1, n))
    for v in order[1:]:
        u = parent[v]
        right[v] = right[u] - ((u, v) in said) + ((v, u) in said)
    return sum(r >= k for r in right)`, ref: c`def possible_roots(edges, guesses, k):
    n, cnt = len(edges) + 1, 0
    for s in range(n):
        par, todo = {s: -1}, [s]
        for u in todo:
            for e in edges:
                if u in e and sum(e) - u not in par:
                    par[sum(e) - u] = u
                    todo.append(sum(e) - u)
        cnt += sum(par[v] == u for u, v in guesses) >= k
    return cnt`, gen: `(lambda t: (t[1], [q for q in [R.sample(e, 2) for e in t[1]] if R.random() < 0.8], R.randint(0, 4)))(${T()})`, ex: ['possible_roots([[0, 1], [0, 3], [1, 2]], [[1, 0], [2, 1]], 2) == 1', 'possible_roots([[0, 1]], [[1, 0]], 2) == 0'] }),
  fn({ en: 'Tree with prices ≥ 1. For a root r take the largest price sum of a path that starts at r minus the smallest one (that is the price of r alone). Return the largest such difference over all roots. (= the best path without **one** of its ends.)', hi: 'Prices ≥ 1 wala tree. Root r ke liye r se shuru path ka sabse bada price jod minus sabse chhota (yaani akele r ka price). Saare roots par aisa sabse bada antar return karo. (= best path **ek** sire ke bina.)', sig: 'best_price_gap(n, edges, price)',
    sol: c`def best_price_gap(n, edges, price):
    adj = [[] for _ in range(n)]
    for u, v in edges:
        adj[u].append(v)
        adj[v].append(u)
    parent, order = [-1] * n, [0]
    for u in order:
        for v in adj[u]:
            if v != parent[u]:
                parent[v] = u
                order.append(v)
    full = price[:]                    # best path going down from v, all prices
    short = [0] * n                    # the same without the price of its last vertex
    best = 0
    for v in reversed(order):
        # the path that ends in v itself, and those that turn round in the parent
        u = parent[v]
        best = max(best, short[v], full[v] - price[v])
        if u >= 0:
            best = max(best, full[u] + short[v], short[u] + full[v])
            full[u] = max(full[u], full[v] + price[u])
            short[u] = max(short[u], short[v] + price[u])
    return best`, ref: c`def best_price_gap(n, edges, price):
    best = 0
    for s in range(n):
        d, todo = {s: 0}, [s]
        for u in todo:
            for e in edges:
                if u in e and sum(e) - u not in d:
                    d[sum(e) - u] = d[u] + price[sum(e) - u]
                    todo.append(sum(e) - u)
        best = max(best, max(d.values()))
    return best`, gen: `(lambda t: (*t, rand_list(R, t[0], 1, 9)))(${T()})`, ex: ['best_price_gap(4, [[0, 3], [1, 3], [0, 2]], [1, 8, 1, 1]) == 10', 'best_price_gap(3, [[0, 2], [2, 1]], [1, 1, 2]) == 3'] }),
  fn({ en: 'Tree with root 0. A vertex is *good* if the subtrees of all its children have the same size (no child: good). Count them.', hi: 'Root 0 wala tree. Vertex *good* hai agar uske saare children ke subtrees ka size same ho (child na ho: good). Unhe gino.', sig: 'balanced_vertices(edges)', one: true,
    sol: c`def balanced_vertices(edges):
    n = len(edges) + 1
    adj = [[] for _ in range(n)]
    for u, v in edges:
        adj[u].append(v)
        adj[v].append(u)
    parent, order = [-1] * n, [0]
    for u in order:
        for v in adj[u]:
            if v != parent[u]:
                parent[v] = u
                order.append(v)
    size, sizes = [1] * n, [set() for _ in range(n)]
    for v in reversed(order[1:]):
        size[parent[v]] += size[v]
        sizes[parent[v]].add(size[v])
    return sum(len(s) <= 1 for s in sizes)`, ref: c`def balanced_vertices(edges):
    good = 0
    def sub(u, up):
        nonlocal good
        s = [sub(sum(e) - u, u) for e in edges if u in e and sum(e) - u != up]
        good += len(set(s)) <= 1
        return 1 + sum(s)
    sub(0, -1)
    return good`, gen: `${T()}[1]`, ex: ['balanced_vertices([[3, 5], [3, 1], [6, 5], [0, 1], [5, 2], [4, 6]]) == 6', 'balanced_vertices([[2, 1], [0, 1], [3, 0]]) == 3'] }),
  fn({ en: 'Weighted tree. Servers a < b are connectable through c (different from both) if both distances to c are divisible by `speed` and the paths c–a and c–b share no edge. Return for each c the number of such pairs.', hi: 'Weighted tree. Servers a < b, c (dono se alag) ke zariye jud sakte hain agar c tak dono distances `speed` se divide hon aur paths c–a aur c–b mein koi common edge na ho. Har c ke liye aise pairs ki ginti return karo.', sig: 'connectable_pairs(edges, speed)',
    sol: c`def connectable_pairs(edges, speed):
    n = len(edges) + 1
    adj = [[] for _ in range(n)]
    for u, v, w in edges:
        adj[u].append((v, w))
        adj[v].append((u, w))
    out = []
    for center in range(n):
        pairs = before = 0
        for first, w in adj[center]:                # one search into each branch
            good, stack = 0, [(first, center, w)]
            while stack:
                u, up, d = stack.pop()
                good += d % speed == 0
                stack += [(v, u, d + x) for v, x in adj[u] if v != up]
            pairs += good * before
            before += good
        out.append(pairs)
    return out`, ref: c`def connectable_pairs(edges, speed):
    n = len(edges) + 1
    def way(a, b):
        todo = [(a, [])]
        for u, p in todo:
            if u == b:
                return p
            for i, (x, y, w) in enumerate(edges):
                if i not in p and u in (x, y):
                    todo.append((x + y - u, p + [i]))
    def ok(c, a, b):
        p, q = way(c, a), way(c, b)
        return not set(p) & set(q) and sum(edges[i][2] for i in p) % speed == 0 and sum(edges[i][2] for i in q) % speed == 0
    return [sum(ok(c, a, b) for a in range(n) for b in range(a + 1, n) if c not in (a, b)) for c in range(n)]`, n: 40, gen: `(lambda t: ([[*e, R.randint(1, 6)] for e in t[1]], R.randint(1, 3)))(${T(7)})`, ex: ['connectable_pairs([[0, 2, 2], [1, 0, 4], [2, 3, 4]], 1) == [2, 0, 2, 0]', 'connectable_pairs([[1, 0, 4]], 2) == [0, 0]'] }),
  fn({ en: 'Directed edges `[u, v]` that would form a tree without directions. Return for each vertex i the fewest edges to turn round so that all vertices can be reached from i, O(n).', hi: 'Directed edges `[u, v]` jo bina direction ke tree banati hain. Har vertex i ke liye kam se kam kitni edges palatni hongi taaki i se sab tak pahunchein, O(n) mein return karo.', sig: 'turns_per_root(n, edges)',
    sol: c`def turns_per_root(n, edges):
    adj = [[] for _ in range(n)]
    for u, v in edges:
        adj[u].append((v, 0))                     # good direction when walking away from u
        adj[v].append((u, 1))                     # against the arrow
    cost, order = [None] * n, [0]
    cost[0] = 0
    change = [0] * n
    for u in order:
        for v, against in adj[u]:
            if cost[v] is None:
                cost[v] = 0
                cost[0] += against
                change[v] = change[u] + (-1 if against else 1)     # moving the root over this edge
                order.append(v)
    return [cost[0] + d for d in change]`, ref: c`def turns_per_root(n, edges):
    out = []
    for s in range(n):
        seen, todo, c = {s}, [s], 0
        for u in todo:
            for a, b in edges:
                if a == u and b not in seen:
                    seen.add(b)
                    todo.append(b)
                elif b == u and a not in seen:
                    seen.add(a)
                    todo.append(a)
                    c += 1
        out.append(c)
    return out`, gen: T(), ex: ['turns_per_root(5, [[0, 3], [3, 2], [3, 1], [0, 4]]) == [0, 2, 2, 1, 1]', 'turns_per_root(3, [[2, 0], [1, 2]]) == [2, 0, 1]'] }),
  fn({ en: 'A tree of cities; in each city lives one person who wants to go to city 0. Every city has cars with `seats` seats; people may change into a common car on the way. One litre per edge and car. Return the smallest amount of petrol.', hi: 'Shehron ka tree; har shehar mein ek insaan jo city 0 jaana chahta hai. Har shehar mein `seats` seats wali cars; raaste mein ek car mein baith sakte hain. Har edge aur car par ek litre. Sabse kam petrol return karo.', sig: 'petrol_to_capital(roads, seats)',
    sol: c`def petrol_to_capital(roads, seats):
    n = len(roads) + 1
    adj = [[] for _ in range(n)]
    for u, v in roads:
        adj[u].append(v)
        adj[v].append(u)
    parent, order = [-1] * n, [0]
    for u in order:
        for v in adj[u]:
            if v != parent[u]:
                parent[v] = u
                order.append(v)
    people, litres = [1] * n, 0
    for v in reversed(order[1:]):
        litres += -(-people[v] // seats)          # cars needed on the edge above v
        people[parent[v]] += people[v]
    return litres`, gen: `(${T()}[1], R.randint(1, 4))`, ex: ['petrol_to_capital([[5, 4], [1, 5], [0, 1], [2, 5], [2, 3]], 1) == 13', 'petrol_to_capital([[1, 2], [3, 1], [0, 2]], 2) == 4'] }),
  fn({ en: 'A tree, vertex i has the value `nums[i]` ≥ 1. You may delete edges so that **all** resulting parts have the same sum. Return the largest number of edges that can be deleted. (Try each possible sum, a divisor of the total; count from below.)', hi: 'Tree, vertex i ki value `nums[i]` ≥ 1. Edges aise delete karo ki **saare** hisson ka jod same ho. Zyada se zyada kitni edges delete ho sakti hain? (Har mumkin jod, total ka divisor, aazmao; neeche se gino.)', sig: 'equal_parts(nums, edges)',
    sol: c`def equal_parts(nums, edges):
    n, total = len(nums), sum(nums)
    adj = [[] for _ in range(n)]
    for u, v in edges:
        adj[u].append(v)
        adj[v].append(u)
    parent, order = [-1] * n, [0]
    for u in order:
        for v in adj[u]:
            if v != parent[u]:
                parent[v] = u
                order.append(v)
    for parts in range(n, 0, -1):
        if total % parts:
            continue
        want, s = total // parts, nums[:]
        good = True
        for v in reversed(order):
            if s[v] > want:
                good = False
                break
            if s[v] < want and v:
                s[parent[v]] += s[v]              # not enough yet: stay joined with the parent
        if good and s[0] == want:
            return parts - 1`, ref: c`def equal_parts(nums, edges):
    from itertools import combinations
    for k in range(len(edges), -1, -1):
        for cut in combinations(edges, k):
            g = list(range(len(nums)))
            for e in edges:
                if e not in cut:
                    a, b = g[e[0]], g[e[1]]
                    g = [a if x == b else x for x in g]
            if len({sum(x for x, y in zip(nums, g) if y == z) for z in set(g)}) == 1:
                return k`, n: 30, gen: `(lambda t: (rand_list(R, t[0], 1, 3), t[1]))(${T(7)})`, ex: ['equal_parts([3, 3, 1, 2, 1], [[2, 4], [4, 1], [2, 0], [3, 1]]) == 1', 'equal_parts([1, 3, 1], [[1, 2], [0, 1]]) == 0'] }),

  h('Practice: paths and colours', 'Practice: paths aur colours'),
  fn({ en: 'Tree with cities 1 … n, n ≤ 12. For each d = 1 … n − 1 count the **connected** sets of cities whose largest distance is exactly d. Return the list.', hi: 'Shehar 1 … n ka tree, n ≤ 12. Har d = 1 … n − 1 ke liye shehron ke **jude hue** sets gino jinki sabse badi distance theek d ho. List return karo.', sig: 'sets_by_diameter(n, edges)', n: 25,
    sol: c`def sets_by_diameter(n, edges):
    INF = 99
    d = [[0 if i == j else INF for j in range(n)] for i in range(n)]
    for u, v in edges:
        d[u - 1][v - 1] = d[v - 1][u - 1] = 1
    for k in range(n):
        for i in range(n):
            for j in range(n):
                d[i][j] = min(d[i][j], d[i][k] + d[k][j])
    out = [0] * (n - 1)
    for mask in range(1, 1 << n):
        cities = [v for v in range(n) if mask >> v & 1]
        links = sum(d[u][v] == 1 for i, u in enumerate(cities) for v in cities[:i])
        if links == len(cities) - 1 and len(cities) > 1:           # a connected part of a tree has size - 1 edges
            out[max(d[u][v] for u in cities for v in cities) - 1] += 1
    return out`, gen: `(lambda t: (t[0], [[u + 1, v + 1] for u, v in t[1]]))(${T(7)})`, ex: ['sets_by_diameter(5, [[2, 5], [2, 1], [5, 4], [3, 2]]) == [4, 5, 3, 0]', 'sets_by_diameter(3, [[2, 3], [3, 1]]) == [2, 1]'] }),
  fn({ en: 'Tree with vertices 1 … n. Count the paths (a, b), a < b, on which **exactly one** vertex has a prime number.', hi: 'Vertices 1 … n ka tree. Un paths (a, b), a < b, ko gino jin par **theek ek** vertex ka number prime ho.', sig: 'one_prime_paths(n, edges)',
    sol: c`def one_prime_paths(n, edges):
    prime = [False, False] + [True] * (n - 1)
    for i in range(2, int(n ** 0.5) + 1):
        if prime[i]:
            for j in range(i * i, n + 1, i):
                prime[j] = False
    adj = [[] for _ in range(n + 1)]
    for u, v in edges:
        adj[u].append(v)
        adj[v].append(u)
    size = [0] * (n + 1)                          # size of the prime-free part of each vertex
    for s in range(1, n + 1):
        if not prime[s] and not size[s]:
            part, seen = [s], {s}
            for u in part:
                for v in adj[u]:
                    if not prime[v] and v not in seen:
                        seen.add(v)
                        part.append(v)
            for u in part:
                size[u] = len(part)
    total = 0
    for x in range(2, n + 1):
        if prime[x]:                              # paths whose only prime is x
            before = 1
            for v in adj[x]:
                if not prime[v]:
                    total += before * size[v]
                    before += size[v]
    return total`, ref: c`def one_prime_paths(n, edges):
    pr = {x for x in range(2, n + 1) if all(x % d for d in range(2, x))}
    total = 0
    for s in range(1, n + 1):
        c, todo = {s: int(s in pr)}, [s]
        for u in todo:
            for e in edges:
                if u in e and sum(e) - u not in c:
                    v = sum(e) - u
                    c[v] = c[u] + (v in pr)
                    todo.append(v)
                    total += v > s and c[v] == 1
    return total`, gen: `(lambda t: (t[0], [[u + 1, v + 1] for u, v in t[1]]))(${T()})`, ex: ['one_prime_paths(6, [[2, 1], [5, 2], [6, 5], [3, 1], [4, 3]]) == 5', 'one_prime_paths(4, [[1, 2], [1, 3], [3, 4]]) == 4'] }),
  fn({ en: 'Tree with `values`; the total is divisible by k. Delete edges so that every part has a sum divisible by k. Return the largest number of parts.', hi: '`values` wala tree; kul jod k se divide hota hai. Edges aise delete karo ki har hisse ka jod k se divide ho. Hisson ki sabse badi ginti return karo.', sig: 'divisible_parts(n, edges, values, k)',
    sol: c`def divisible_parts(n, edges, values, k):
    adj = [[] for _ in range(n)]
    for u, v in edges:
        adj[u].append(v)
        adj[v].append(u)
    parent, order = [-1] * n, [0]
    for u in order:
        for v in adj[u]:
            if v != parent[u]:
                parent[v] = u
                order.append(v)
    s, parts = values[:], 0
    for v in reversed(order):
        if s[v] % k == 0:
            parts += 1                            # cut above v (for the root: the last part)
        else:
            s[parent[v]] += s[v]
    return parts`, ref: c`def divisible_parts(n, edges, values, k):
    from itertools import combinations
    for m in range(len(edges), -1, -1):
        for cut in combinations(edges, m):
            g = list(range(n))
            for e in edges:
                if e not in cut:
                    a, b = g[e[0]], g[e[1]]
                    g = [a if x == b else x for x in g]
            if all(sum(x for x, y in zip(values, g) if y == z) % k == 0 for z in set(g)):
                return m + 1`, n: 30, gen: `(lambda t, k: (lambda vs: (*t, vs[:-1] + [vs[-1] + (-sum(vs)) % k], k))(rand_list(R, t[0], 0, 5)))(${T(7)}, R.randint(1, 4))`, ex: ['divisible_parts(4, [[0, 3], [3, 1], [3, 2]], [5, 4, 4, 5], 1) == 4', 'divisible_parts(2, [[1, 0]], [4, 1], 1) == 2'] }),
  prog({ en: '**Longest call.** Read n, then n − 1 lines `u v` (1 … n): a telephone network that forms a tree. Print the largest number of links between two stations, then in the next line all stations that can serve as central station (smallest largest distance), sorted.', hi: '**Sabse lambi call.** n padho, phir n − 1 lines `u v` (1 … n): telephone network jo tree hai. Do stations ke beech links ki sabse badi ginti print karo, phir agli line mein wo saare stations jo central ho sakte hain (sabse kam sabse-badi-distance), sorted.',
    sol: c`n = int(input())
adj = [[] for _ in range(n + 1)]
for _ in range(n - 1):
    u, v = map(int, input().split())
    adj[u].append(v)
    adj[v].append(u)

def bfs(s):
    parent, order = {s: 0}, [s]
    for u in order:
        for v in adj[u]:
            if v not in parent:
                parent[v] = u
                order.append(v)
    return order[-1], parent

a, _ = bfs(1)
b, parent = bfs(a)
path = [b]
while parent[path[-1]]:
    path.append(parent[path[-1]])
k = len(path) - 1
print(k)
print(*sorted({path[k // 2], path[(k + 1) // 2]}))         # the middle of the longest path`, inputs: ['6\n1 2\n2 3\n3 4\n2 5\n4 6', '2\n2 1', '1'], gen: `(lambda t: f"{t[0]}\\n" + "".join(f"{u + 1} {v + 1}\\n" for u, v in t[1]))(${T()})` }),
);
