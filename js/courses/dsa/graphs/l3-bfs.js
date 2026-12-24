// DSA › Graphs › 3. Breadth-first search. Original lesson for CodeSeekho.
import { c, p, h, tip, warn, ex, quiz, mcq, fn, prog, lesson } from '../kit.js';

const ADJ = (opt = '') => `(lambda g: [[b for a, b in g[1] if a == u]${opt.includes('directed') ? '' : ' + [a for a, b in g[1] if b == u]'} for u in range(g[0])])(rand_graph(R${opt ? ', ' + opt : ''}))`;

export default lesson('graph-bfs', 'Breadth-first search (BFS): the fewest steps', 'Breadth-first search (BFS): sabse kam kadam',
  p(`Throw a stone into a pond. The wave spreads in rings: first everything 1 metre away, then 2 metres, then 3. **Breadth-first search** does exactly that in a graph: first the start (ring 0), then all its neighbours (ring 1), then all *new* neighbours of those (ring 2), …

The ring in which a vertex is found is its **distance** from the start: the smallest number of edges you need. So BFS is the tool for every question that asks for the **fewest steps**, as long as each step costs the same.

DFS uses a stack (last in, first out), BFS a **queue** (first in, first out). That is the only difference in the code, and it changes everything.`,
    `Talaab mein patthar phenko. Lehar rings mein failti hai: pehle 1 metre, phir 2, phir 3. **Breadth-first search** graph mein theek yahi karta hai: pehle start (ring 0), phir uske saare neighbours (ring 1), phir unke saare *naye* neighbours (ring 2), …

Vertex jis ring mein mile, wahi start se uski **distance** hai: kam se kam kitni edges chahiye. To BFS har us sawaal ka tool hai jo **sabse kam kadam** poochhe, jab tak har kadam ki cost same ho.

DFS stack (last in, first out) leta hai, BFS **queue** (first in, first out). Code mein bas yahi farak hai, aur isse sab badal jaata hai.`),
  ex('Ring by ring, with the way back', 'Ring by ring, wapasi ke raaste ke saath', c`from collections import deque

adj = {"Home": ["Park", "Shop"], "Park": ["Home", "Lake", "Bank"], "Shop": ["Home", "Bank"],
       "Lake": ["Park", "Zoo"], "Bank": ["Park", "Shop", "Zoo"], "Zoo": ["Lake", "Bank"], "Island": []}

start = "Home"
dist, parent = {start: 0}, {start: None}
queue = deque([start])
while queue:
    u = queue.popleft()                       # the one that waits longest
    for v in adj[u]:
        if v not in dist:                     # found for the first time = found by a shortest way
            dist[v] = dist[u] + 1
            parent[v] = u
            queue.append(v)
    print(f"{u:<5} done, waiting: {list(queue)}")
print(dist)

way, v = [], "Zoo"
while v is not None:                          # follow the parents back to the start
    way.append(v)
    v = parent[v]
print(" -> ".join(reversed(way)))`,
    `- \`dist\` does two jobs: it stores the distance, and "v is in dist" means "seen already".
- Vertices leave the queue in the order of growing distance. When Zoo is found, no shorter way can still turn up.
- The parents form the **BFS tree**. To get the path itself, go backwards from the goal and turn the list round.
- *Island* never appears: no path. O(n + m) in total.`,
    `- \`dist\` do kaam karta hai: distance rakhta hai, aur "v dist mein hai" matlab "pehle dekha".
- Vertices badhti distance ke kram mein queue se nikalte hain. Zoo milne ke baad usse chhota raasta aa hi nahi sakta.
- Parents **BFS tree** banate hain. Path ke liye goal se peeche jao aur list ulti karo.
- *Island* kabhi nahi aata: path nahi. Kul O(n + m).`),
  h('Why is it right?', 'Ye sahi kyun hai?'),
  p(`**Claim: a vertex in ring i has distance exactly i.** It can't be more, because the tree path of i edges exists. Could there be a shorter path? Look at any path start = x₀, x₁, …, x_k = v. x₀ is in ring 0. When a vertex of ring r is handled, all its neighbours are seen at the latest in ring r + 1. So along the path the ring number grows by **at most 1** per edge, and v is in ring k or earlier: k ≥ i. No path has fewer than i edges.

**What do the other edges look like?**

- Undirected graph: an edge that isn't in the tree joins vertices of the same ring or of neighbouring rings, never an ancestor with a descendant. All of them are **cross edges**. Reason: if u is handled and v isn't seen yet, v becomes a child of u at once.
- Directed graph: there are cross edges and back edges (up to an ancestor), but **no forward edges**. A forward edge would jump from u to a descendant two or more rings below, but u would have put it into the very next ring.
- In a **complete graph** everything is in ring 1: the BFS tree is a star.`,
    `**Daava: ring i wale vertex ki distance theek i hai.** Zyada nahi ho sakti, kyunki i edges ka tree path maujood hai. Kya chhota path ho sakta hai? Koi bhi path lo: start = x₀, x₁, …, x_k = v. x₀ ring 0 mein. Ring r ka vertex handle hote hi uske saare neighbours zyada se zyada ring r + 1 mein dikh jaate hain. To path par ring number har edge par **zyada se zyada 1** badhta hai, aur v ring k ya pehle mein hai: k ≥ i. Koi path i se kam edges ka nahi.

**Baaki edges kaisi hoti hain?**

- Undirected graph: jo edge tree mein nahi, wo same ring ya padosi rings ke vertices jodti hai, ancestor ko descendant se kabhi nahi. Sab **cross edges**. Wajah: u handle ho aur v abhi na dikha ho, to v turant u ka child ban jaata hai.
- Directed graph: cross edges aur back edges (ancestor tak) hoti hain, par **forward edges nahi**. Forward edge u se do ya zyada ring neeche descendant tak jaati, par u use agli hi ring mein daal deta.
- **Complete graph** mein sab ring 1 mein: BFS tree ek star hai.`),
  h('The graph may be hidden', 'Graph chhupa ho sakta hai'),
  p(`Many BFS problems never say "graph". You have a **state** (a word, a number, the position of a lock, a board) and **moves** that turn it into other states. States are vertices, moves are edges. You don't build this graph; you compute the neighbours when you need them:

1. What is a state? Make it hashable (string, tuple, number).
2. Which moves are possible from a state?
3. What is the start, what is the goal?
4. How many states can there be at most? That tells you whether BFS is possible.`,
    `Kai BFS problems "graph" shabd bolte hi nahi. Tumhare paas **state** (shabd, number, lock ki position, board) aur **moves** hain jo use doosri states banate hain. States = vertices, moves = edges. Ye graph banate nahi; neighbours zaroorat par nikaalte ho:

1. State kya hai? Hashable banao (string, tuple, number).
2. State se kaunse moves mumkin?
3. Start kya, goal kya?
4. Zyada se zyada kitni states? Isse pata chalta hai BFS chalega ya nahi.`),
  tip(`**Several starts at once.** "How far is each city from the nearest hospital?" Put **all** hospitals into the queue with distance 0 and run one BFS. Don't start one BFS per hospital.`,
    `**Ek saath kai starts.** "Har shehar sabse paas ke hospital se kitni door?" **Saare** hospitals distance 0 ke saath queue mein daalo aur ek BFS chalao. Har hospital se alag BFS mat karo.`),
  warn(`Mark a vertex as seen when it is **put into** the queue, not when it is taken out. Otherwise it is put in many times, and in dense graphs the queue explodes. And never use \`list.pop(0)\`: it is O(n). Take \`deque.popleft()\`.`,
    `Vertex ko queue mein **daalte waqt** seen mark karo, nikaalte waqt nahi. Warna wo kai baar daala jaata hai, aur dense graphs mein queue phat jaati hai. Aur \`list.pop(0)\` kabhi nahi: O(n) hai. \`deque.popleft()\` lo.`),

  quiz(
    mcq('Neighbours in the given order: 1: 2, 5 · 2: 1, 3, 4 · 3: 2, 5 · 4: 2 · 5: 1, 3. In which order does BFS from 1 visit the vertices?', 'Neighbours diye kram mein: 1: 2, 5 · 2: 1, 3, 4 · 3: 2, 5 · 4: 2 · 5: 1, 3. 1 se BFS ka kram?', ['1 2 5 3 4', '1 2 3 5 4', '1 2 3 4 5', '1 5 2 3 4'], 0, 'Ring 1: 2, 5; ring 2: 3, 4 (both found from 2).', 'Ring 1: 2, 5; ring 2: 3, 4 (dono 2 se mile).'),
    mcq('Each road has a different length. Does BFS find the shortest route in kilometres?', 'Har road ki lambai alag. Kya BFS kilometres mein sabse chhota raasta deta hai?', [['No: it finds the route with the fewest roads', 'Nahi: wo sabse kam roads wala raasta deta hai'], ['Yes, always', 'Haan, hamesha'], ['Only in trees with a single path is it wrong', 'Sirf ek path wale trees mein galat']], 0, 'For lengths you need Dijkstra (coming soon).', 'Lambai ke liye Dijkstra chahiye (jald hi).'),
    mcq('A lock has 4 wheels with the digits 0–9. How many states has the graph?', 'Lock mein 4 wheels, digits 0–9. Graph mein kitni states?', ['10 000', '40', '5040', '1 048 576'], 0, '10⁴. Each state has 8 neighbours: a small graph for BFS.', '10⁴. Har state ke 8 neighbours: BFS ke liye chhota graph.'),
    mcq('In an undirected graph BFS finds an edge between two vertices of ring 3. What does it prove?', 'Undirected graph mein BFS ring 3 ke do vertices ke beech edge paata hai. Isse kya saabit?', [['There is a cycle of odd length', 'Odd length ka cycle hai'], ['The graph is a tree', 'Graph tree hai'], ['The graph is not connected', 'Graph connected nahi']], 0, 'Two ways of equal length up to the common ancestor plus this edge: even + 1.', 'Common ancestor tak barabar length ke do raaste + ye edge: even + 1.'),
  ),

  h('Practice: BFS itself', 'Practice: BFS khud'),
  fn({ en: 'Return the rings: a list of lists, ring i = sorted vertices with distance i from `start`.', hi: 'Rings return karo: lists ki list, ring i = `start` se distance i wale vertices sorted.', sig: 'bfs_rings(adj, start)',
    sol: c`def bfs_rings(adj, start):
    seen, ring, rings = {start}, [start], []
    while ring:
        rings.append(sorted(ring))
        following = []
        for u in ring:
            for v in adj[u]:
                if v not in seen:
                    seen.add(v)
                    following.append(v)
        ring = following
    return rings`, gen: `(${ADJ()}, 0)`, ex: ['bfs_rings([[1, 4], [0, 2, 3], [1, 4], [1], [0, 2]], 0) == [[0], [1, 4], [2, 3]]'] }),
  fn({ en: 'Return a list with the distance (number of edges) of every vertex from `start`, -1 if it can\'t be reached. Use one FIFO queue.', hi: '`start` se har vertex ki distance (edges ki ginti) ki list return karo, na pahunch sakein to -1. Ek FIFO queue lo.', sig: 'distances_from(adj, start)',
    sol: c`from collections import deque

def distances_from(adj, start):
    dist = [-1] * len(adj)
    dist[start] = 0
    queue = deque([start])
    while queue:
        u = queue.popleft()
        for v in adj[u]:
            if dist[v] == -1:
                dist[v] = dist[u] + 1
                queue.append(v)
    return dist`, gen: `(lambda a: (a, R.randrange(len(a))))(${ADJ('directed=True')})`, ex: ['distances_from([[1], [2], [], [0]], 0) == [0, 1, 2, -1]'] }),
  fn({ en: 'Return a shortest path from s to t as a list of vertices, `[]` if there is none. Any shortest path is accepted.', hi: 's se t tak ek shortest path vertices ki list ke roop mein return karo, na ho to `[]`. Koi bhi shortest path chalega.', sig: 'shortest_way(adj, s, t)', mode: 'lambda g, w, a: g == w or (isinstance(g, list) and len(g) == len(w) > 0 and g[0] == a[1] and g[-1] == a[2] and all(v in a[0][u] for u, v in zip(g, g[1:])))',
    sol: c`from collections import deque

def shortest_way(adj, s, t):
    parent, queue = {s: None}, deque([s])
    while queue:
        u = queue.popleft()
        if u == t:
            way = []
            while u is not None:
                way.append(u)
                u = parent[u]
            return way[::-1]
        for v in adj[u]:
            if v not in parent:
                parent[v] = u
                queue.append(v)
    return []`, gen: `(lambda a: (a, R.randrange(len(a)), R.randrange(len(a))))(${ADJ('directed=True')})`, ex: ['shortest_way([[1, 2], [3], [], [2]], 0, 3) == [0, 1, 3]'] }),
  fn({ en: '**Within k links.** A network of n stations, undirected links. For each station return the sorted list of the **other** stations that can be reached over at most k links.', hi: '**k links ke andar.** n stations ka network, undirected links. Har station ke liye un **doosre** stations ki sorted list return karo jahan zyada se zyada k links mein pahunch sakein.', sig: 'within_links(n, links, k)',
    sol: c`def within_links(n, links, k):
    adj = [[] for _ in range(n)]
    for u, v in links:
        adj[u].append(v)
        adj[v].append(u)
    out = []
    for start in range(n):
        seen, ring = {start}, [start]
        for _ in range(k):                      # only k rings
            following = []
            for u in ring:
                for v in adj[u]:
                    if v not in seen:
                        seen.add(v)
                        following.append(v)
            ring = following
        out.append(sorted(seen - {start}))
    return out`, gen: '(lambda g: (g[0], g[1], R.randint(0, 4)))(rand_graph(R, m=R.randint(0, 7)))', ex: ['within_links(4, [[0, 1], [1, 2], [2, 3]], 2) == [[1, 2], [0, 2, 3], [0, 1, 3], [1, 2]]'] }),
  fn({ en: 'For each vertex return the distance to the **nearest** of the `sources` (-1 if none can be reached). One BFS only.', hi: 'Har vertex ke liye `sources` mein se **sabse paas** wale tak ki distance return karo (kisi tak na pahunche to -1). Sirf ek BFS.', sig: 'nearest_source(n, edges, sources)',
    sol: c`from collections import deque

def nearest_source(n, edges, sources):
    adj = [[] for _ in range(n)]
    for u, v in edges:
        adj[u].append(v)
        adj[v].append(u)
    dist = [-1] * n
    for s in sources:
        dist[s] = 0
    queue = deque(sources)                       # all waves start at the same moment
    while queue:
        u = queue.popleft()
        for v in adj[u]:
            if dist[v] == -1:
                dist[v] = dist[u] + 1
                queue.append(v)
    return dist`, gen: '(lambda g: (g[0], g[1], R.sample(range(g[0]), R.randint(0, min(3, g[0])))))(rand_graph(R, m=R.randint(0, 7)))', ex: ['nearest_source(5, [[0, 1], [1, 2], [2, 3]], [0, 3]) == [0, 1, 1, 0, -1]'] }),
  fn({ en: '**How many shortest paths** are there from s to t? (s = t: 1; none: 0)', hi: 's se t tak **kitne shortest paths** hain? (s = t: 1; na ho: 0)', sig: 'count_shortest_ways(adj, s, t)',
    sol: c`from collections import deque

def count_shortest_ways(adj, s, t):
    dist, ways, queue = {s: 0}, {s: 1}, deque([s])
    while queue:
        u = queue.popleft()
        for v in adj[u]:
            if v not in dist:
                dist[v], ways[v] = dist[u] + 1, 0
                queue.append(v)
            if dist[v] == dist[u] + 1:             # u is a possible last step before v
                ways[v] += ways[u]
    return ways.get(t, 0)`, ref: c`def count_shortest_ways(adj, s, t):
    level = [s]
    for _ in adj:
        if t in level:
            return level.count(t)
        level = [v for u in level for v in adj[u]]
    return 0`, gen: `(lambda a: (a, R.randrange(len(a)), R.randrange(len(a))))(${ADJ('nmax=6')})`, ex: ['count_shortest_ways([[1, 2], [0, 3], [0, 3], [1, 2]], 0, 3) == 2'] }),
  prog({ en: '**Distances from the start.** Read q; for each case n and m, then m undirected edges (vertices 1 … n), then the start s. Every edge has the length 6. Print the distances of all other vertices in order, -1 if not reachable.', hi: '**Start se doori.** q padho; har case mein n aur m, phir m undirected edges (vertices 1 … n), phir start s. Har edge ki length 6. Baaki saare vertices ki distances kram se print karo, na pahunche to -1.',
    sol: c`from collections import deque

for _ in range(int(input())):
    n, m = map(int, input().split())
    adj = [[] for _ in range(n + 1)]
    for _ in range(m):
        u, v = map(int, input().split())
        adj[u].append(v)
        adj[v].append(u)
    s = int(input())
    dist = [-1] * (n + 1)
    dist[s] = 0
    queue = deque([s])
    while queue:
        u = queue.popleft()
        for v in adj[u]:
            if dist[v] == -1:
                dist[v] = dist[u] + 6
                queue.append(v)
    print(*[dist[v] for v in range(1, n + 1) if v != s])`, inputs: ['2\n5 3\n1 2\n2 3\n1 4\n1\n3 1\n2 3\n2'], gen: '"2\\n" + "".join((lambda g: f"{g[0]} {len(g[1])}\\n" + "".join(f"{u + 1} {v + 1}\\n" for u, v in g[1]) + f"{R.randint(1, g[0])}\\n")(rand_graph(R, n=R.randint(2, 6))) for _ in range(2))' }),

  h('Practice: words, locks and numbers', 'Practice: shabd, locks aur numbers'),
  fn({ en: 'Change `begin` into `end` letter by letter; every word in between (and `end`) must be in `words`. Return the number of **words** in the shortest chain (both ends included), 0 if impossible. All words have the same length.', hi: '`begin` ko ek-ek letter badalkar `end` banao; beech ka har shabd (aur `end`) `words` mein ho. Sabse chhoti chain mein **shabdon** ki ginti (dono sire shaamil) return karo, asambhav ho to 0. Saare shabd ek length ke.', sig: 'word_ladder(begin, end, words)',
    sol: c`from collections import deque

def word_ladder(begin, end, words):
    left = set(words)
    letters = {ch for w in words for ch in w}
    queue = deque([(begin, 1)])
    left.discard(begin)
    while queue:
        word, k = queue.popleft()
        if word == end:
            return k
        for i in range(len(word)):
            for ch in letters:
                new = word[:i] + ch + word[i + 1:]
                if new in left:
                    left.remove(new)               # removing = marking as seen
                    queue.append((new, k + 1))
    return 0`, ref: c`def word_ladder(begin, end, words):
    dist = {begin: 1}
    todo = [begin]
    for a in todo:
        for b in words:
            if b not in dist and sum(x != y for x, y in zip(a, b)) == 1:
                dist[b] = dist[a] + 1
                todo.append(b)
    return dist.get(end, 0)`, gen: '(lambda ws: (R.choice(["".join(R.choice("ab") for _ in range(3)), "bbb"]), R.choice(["aaa", "bab", ws[0] if ws else "aab"]), ws))(sorted({rand_str(R, 3, "abc") for _ in range(R.randint(0, 14))}))', ex: ['word_ladder(\'aaa\', \'aac\', [\'aac\', \'aba\', \'bbb\', \'cbc\']) == 2', 'word_ladder(\'bbb\', \'aaa\', [\'aac\', \'bca\']) == 0'] }),
  fn({ en: 'As before, but return **all** shortest chains, sorted (`[]` if impossible). BFS from `begin` gives the rings; then build the chains backwards from `end`, always one ring down. (begin ≠ end)', hi: 'Pehle jaisa, par **saari** sabse chhoti chains sorted return karo (asambhav ho to `[]`). `begin` se BFS rings deta hai; phir `end` se peeche chains banao, har baar ek ring neeche. (begin ≠ end)', sig: 'all_ladders(begin, end, words)',
    sol: c`def all_ladders(begin, end, words):
    dist, ring, step = {begin: 0}, [begin], 0
    words = set(words) | {begin}
    while ring and end not in dist:
        step += 1
        following = []
        for w in ring:
            for v in words:
                if v not in dist and sum(a != b for a, b in zip(w, v)) == 1:
                    dist[v] = step
                    following.append(v)
        ring = following
    out = []

    def back(chain):
        w = chain[-1]
        if w == begin:
            out.append(chain[::-1])
            return
        for v in dist:
            if dist[v] == dist[w] - 1 and sum(a != b for a, b in zip(w, v)) == 1:
                back(chain + [v])

    if end in dist:
        back([end])
    return sorted(out)`, ref: c`def all_ladders(begin, end, words):
    level, seen = [[begin]], {begin}
    while level:
        done = [q for q in level if q[-1] == end]
        if done:
            return sorted(done)
        level = [q + [v] for q in level for v in set(words) if v not in seen and sum(a != b for a, b in zip(q[-1], v)) == 1]
        seen |= {q[-1] for q in level}
    return []`, gen: '("aaa", R.choice(["bbb", "bba", "ccb"]), sorted({rand_str(R, 3, "abc") for _ in range(R.randint(0, 14))} - {"aaa"}))', ex: ['all_ladders(\'aaa\', \'bba\', [\'aab\', \'aca\', \'bba\', \'bca\', \'cba\']) == [[\'aaa\', \'aca\', \'bca\', \'bba\']]', 'all_ladders(\'aaa\', \'ccb\', [\'bca\']) == []'] }),
  fn({ en: 'Genes are strings of 8 letters from A, C, G, T. One mutation changes one letter; the result must be in `bank`. Return the smallest number of mutations from `start` to `end`, or -1.', hi: 'Genes A, C, G, T ke 8 letters ki strings hain. Ek mutation ek letter badalta hai; result `bank` mein ho. `start` se `end` tak kam se kam mutations ya -1 return karo.', sig: 'fewest_mutations(start, end, bank)',
    sol: c`from collections import deque

def fewest_mutations(start, end, bank):
    left, queue = set(bank) - {start}, deque([(start, 0)])
    while queue:
        gene, k = queue.popleft()
        if gene == end:
            return k
        near = {g for g in left if sum(a != b for a, b in zip(g, gene)) == 1}
        left -= near
        queue.extend((g, k + 1) for g in near)
    return -1`, gen: '("AAAAAAAA", R.choice(["AAAAAACC", "AAAAACCC", "AAAAAAAA"]), ["AAAAA" + rand_str(R, 3, "AC") for _ in range(R.randint(0, 9))])', ex: ['fewest_mutations(\'AAAAAAAA\', \'AAAAAACC\', [\'AAAAAACA\', \'AAAAAACC\']) == 2', 'fewest_mutations(\'AAAAAAAA\', \'AAAAAAAA\', []) == 0'] }),
  fn({ en: 'A lock with 4 wheels shows `"0000"`. One move turns one wheel by one step (0 follows 9 and the other way round). In a state of `deadends` the lock jams. Return the fewest moves to `target`, or -1.', hi: '4 wheels wala lock `"0000"` dikhata hai. Ek move ek wheel ko ek step ghumata hai (9 ke baad 0 aur ulta). `deadends` ki state mein lock jam ho jaata hai. `target` tak kam se kam moves ya -1 return karo.', sig: 'lock_moves(deadends, target)',
    sol: c`from collections import deque

def lock_moves(deadends, target):
    seen = set(deadends)
    if "0000" in seen:
        return -1
    seen.add("0000")
    queue = deque([("0000", 0)])
    while queue:
        state, k = queue.popleft()
        if state == target:
            return k
        for i in range(4):
            for step in (1, 9):                       # 9 steps up = one step down
                new = state[:i] + str((int(state[i]) + step) % 10) + state[i + 1:]
                if new not in seen:
                    seen.add(new)
                    queue.append((new, k + 1))
    return -1`, n: 6, gen: '([R.choice(["0", "0", "1", "9"]) + R.choice(["0", "1"]) + R.choice(["0", "9"]) + R.choice("019") for _ in range(R.randint(0, 9))], R.choice(["0012", "1000", "0109", "0201"]))', ex: ['lock_moves([\'1190\', \'9109\', \'9101\', \'9101\', \'0099\'], \'0201\') == 3', 'lock_moves([\'1109\', \'0000\'], \'1000\') == -1'] }),
  fn({ en: 'x starts as `start`. While 0 ≤ x ≤ 1000 you may replace it by x + a, x − a or x ^ a for any a in `nums`. Return the fewest operations to reach `goal`, or -1. (The goal may lie outside 0 … 1000; from there no further move is possible.)', hi: 'x `start` se shuru. Jab tak 0 ≤ x ≤ 1000, use `nums` ke kisi a se x + a, x − a ya x ^ a bana sakte ho. `goal` tak kam se kam operations ya -1 return karo. (Goal 0 … 1000 ke bahar ho sakta hai; wahan se aage koi move nahi.)', sig: 'fewest_operations(nums, start, goal)',
    sol: c`from collections import deque

def fewest_operations(nums, start, goal):
    seen, queue = {start}, deque([(start, 0)])
    while queue:
        x, k = queue.popleft()
        for a in nums:
            for y in (x + a, x - a, x ^ a):
                if y == goal:
                    return k + 1
                if 0 <= y <= 1000 and y not in seen:
                    seen.add(y)
                    queue.append((y, k + 1))
    return -1`, gen: '(lambda s: (rand_list(R, R.randint(1, 3), -20, 40), s, R.choice([g for g in range(-6, 60) if g != s])))(R.randint(0, 30))', ex: ['fewest_operations([-17, 28, -12], 17, -5) == 3', 'fewest_operations([21, -14, -12], 23, 54) == 2'] }),
  prog({ en: '**Red and blue button.** A display shows n. The red button doubles the number, the blue one subtracts 1 (a number that isn\'t positive breaks the device). Read n and m (1 … 10 000) and print the fewest presses to get m.', hi: '**Laal aur neela button.** Display n dikhata hai. Laal button number double karta hai, neela 1 ghatata hai (positive na rahe to device toot jaata hai). n aur m (1 … 10,000) padho aur m paane ke liye kam se kam presses print karo.',
    sol: c`from collections import deque

n, m = map(int, input().split())
dist, queue = {n: 0}, deque([n])
while m not in dist:
    x = queue.popleft()
    for y in (2 * x, x - 1):
        if 0 < y <= max(n, 2 * m) and y not in dist:
            dist[y] = dist[x] + 1
            queue.append(y)
print(dist[m])`, inputs: ['3 10', '9 4'], gen: 'f"{R.randint(1, 40)} {R.randint(1, 60)}"' }),
  fn({ en: 'A 2 × 3 board with the tiles 1 … 5 and an empty place 0. A move exchanges 0 with a neighbour. Return the fewest moves to `[[1, 2, 3], [4, 5, 0]]`, or -1. (Only 720 states.)', hi: '2 × 3 board, tiles 1 … 5 aur khaali jagah 0. Ek move 0 ko padosi se badalta hai. `[[1, 2, 3], [4, 5, 0]]` tak kam se kam moves ya -1 return karo. (Sirf 720 states.)', sig: 'puzzle_moves(board)', one: true,
    sol: c`from collections import deque

def puzzle_moves(board):
    near = [(1, 3), (0, 2, 4), (1, 5), (0, 4), (1, 3, 5), (2, 4)]     # places 0..5 in one row of text
    start = "".join(str(x) for row in board for x in row)
    seen, queue = {start}, deque([(start, 0)])
    while queue:
        s, k = queue.popleft()
        if s == "123450":
            return k
        z = s.index("0")
        for i in near[z]:
            t = list(s)
            t[z], t[i] = t[i], t[z]
            t = "".join(t)
            if t not in seen:
                seen.add(t)
                queue.append((t, k + 1))
    return -1`, n: 10, gen: '(lambda q: [q[:3], q[3:]])(R.sample(range(6), 6))', ex: ['puzzle_moves([[2, 0, 4], [3, 1, 5]]) == 16', 'puzzle_moves([[4, 1, 2], [3, 5, 0]]) == -1'] }),
  fn({ en: 'a and b consist of the same letters. Return the fewest exchanges of two places that turn a into b. Trick: always repair the **first** wrong place, so there are few moves per state.', hi: 'a aur b mein same letters hain. a ko b banane ke liye do jagah badalne ke kam se kam exchanges return karo. Trick: hamesha **pehli** galat jagah theek karo, to har state ke kam moves.', sig: 'fewest_swaps_between(a, b)',
    sol: c`from collections import deque

def fewest_swaps_between(a, b):
    seen, queue = {a}, deque([(a, 0)])
    while queue:
        s, k = queue.popleft()
        if s == b:
            return k
        i = next(i for i in range(len(s)) if s[i] != b[i])
        for j in range(i + 1, len(s)):
            if s[j] == b[i] and s[j] != b[j]:            # brings the right letter to place i, spoils nothing
                t = s[:i] + s[j] + s[i + 1:j] + s[i] + s[j + 1:]
                if t not in seen:
                    seen.add(t)
                    queue.append((t, k + 1))`, ref: c`def fewest_swaps_between(a, b):
    level, k = {a}, 0
    while b not in level:
        level = {s[:i] + s[j] + s[i + 1:j] + s[i] + s[j + 1:] for s in level for i in range(len(s)) for j in range(i + 1, len(s))}
        k += 1
    return k`, gen: '(lambda s: ("".join(s), "".join(R.sample(s, len(s)))))(list(rand_str(R, R.randint(1, 5), "abc")))', ex: ['fewest_swaps_between(\'cabaa\', \'baaca\') == 2', 'fewest_swaps_between(\'acbcc\', \'acbcc\') == 0'] }),

  h('Practice: jumping', 'Practice: jumps'),
  fn({ en: 'From index i you may jump to i + a[i] or i − a[i]. Can you get from `start` to a place with the value 0?', hi: 'Index i se i + a[i] ya i − a[i] par jump kar sakte ho. Kya `start` se value 0 wali jagah pahunch sakte ho?', sig: 'can_hit_zero(a, start)',
    sol: c`def can_hit_zero(a, start):
    seen, todo = {start}, [start]
    while todo:
        i = todo.pop()
        if a[i] == 0:
            return True
        for j in (i + a[i], i - a[i]):
            if 0 <= j < len(a) and j not in seen:
                seen.add(j)
                todo.append(j)
    return False`, gen: '(lambda n: (rand_list(R, n, 0, 5), R.randrange(n)))(R.randint(1, 9))', ex: ['can_hit_zero([5, 5, 1, 3, 5, 4, 5, 5, 5], 2) is False', 'can_hit_zero([5, 3, 0, 1, 0, 0], 2) is True'] }),
  fn({ en: 'From i you may go to i + 1, i − 1 or to any j with a[j] == a[i]. Return the fewest steps from the first to the last index. Up to 50 000 elements, maybe all equal: use each group of equal values only **once**.', hi: 'i se i + 1, i − 1 ya kisi bhi j par jahan a[j] == a[i] ja sakte ho. Pehle se aakhri index tak kam se kam steps return karo. 50,000 elements tak, shayad sab barabar: barabar values ke har group ko sirf **ek baar** use karo.', sig: 'jump_same_values(a)', one: true,
    sol: c`from collections import deque

def jump_same_values(a):
    places = {}
    for i, x in enumerate(a):
        places.setdefault(x, []).append(i)
    dist, queue = [-1] * len(a), deque([0])
    dist[0] = 0
    while queue:
        i = queue.popleft()
        if i == len(a) - 1:
            return dist[i]
        for j in (i - 1, i + 1, *places.pop(a[i], ())):       # pop: the group is used up
            if 0 <= j < len(a) and dist[j] == -1:
                dist[j] = dist[i] + 1
                queue.append(j)`, ref: c`def jump_same_values(a):
    n = len(a)
    ring, seen, k = {0}, {0}, 0
    while n - 1 not in ring:
        ring = {j for i in ring for j in range(n) if abs(i - j) == 1 or a[i] == a[j]} - seen
        seen |= ring
        k += 1
    return k`, gen: 'rand_list(R, R.randint(1, 12), 1, 6)', big: '[7] * 49999 + [3]', limit: 3, ex: ['jump_same_values([3, 3, 3, 3, 1, 4, 6, 4, 4, 3, 2, 6]) == 3', 'jump_same_values([2, 3, 3, 1, 5, 2, 2, 5]) == 2'] }),
  fn({ en: 'A bug starts at 0 and wants to go to x. It jumps `a` forward or `b` backward, never twice backward in a row, never below 0, never onto a `forbidden` place. Return the fewest jumps or -1. The state is (place, was the last jump backward?). It is enough to look at places up to 2000 + a + b (here all numbers ≤ 2000).', hi: 'Keeda 0 par hai aur x jaana hai. Wo `a` aage ya `b` peeche koodta hai, lagatar do baar peeche nahi, 0 se neeche nahi, `forbidden` jagah par nahi. Kam se kam jumps ya -1 return karo. State = (jagah, kya pichhla jump peeche tha?). 2000 + a + b tak ki jagah dekhna kaafi hai (yahan saare numbers ≤ 2000).', sig: 'bug_jumps(forbidden, a, b, x)',
    sol: c`from collections import deque

def bug_jumps(forbidden, a, b, x):
    border = max(forbidden + [x]) + a + b
    seen = {(place, back) for place in forbidden for back in (False, True)} | {(0, False)}
    queue = deque([(0, False, 0)])
    while queue:
        place, back, k = queue.popleft()
        if place == x:
            return k
        moves = [(place + a, False)]
        if not back:
            moves.append((place - b, True))
        for state in moves:
            if 0 <= state[0] <= border and state not in seen:
                seen.add(state)
                queue.append((*state, k + 1))
    return -1`, ref: c`def bug_jumps(forbidden, a, b, x):
    ring, seen, k = {(0, 0)}, {(0, 0)}, 0
    while ring:
        if any(q == x for q, _ in ring):
            return k
        new = {(q + a, 0) for q, _ in ring} | {(q - b, 1) for q, r in ring if not r}
        ring = {(q, r) for q, r in new if 0 <= q <= 200 and q not in forbidden} - seen
        seen |= ring
        k += 1
    return -1`, gen: '(lambda x: (R.sample([v for v in range(1, 25) if v != x], R.randint(1, 4)), R.randint(1, 8), R.randint(1, 8), x))(R.randint(0, 20))', ex: ['bug_jumps([22, 23, 9, 20], 2, 3, 17) == 11', 'bug_jumps([10, 3, 23, 2], 3, 7, 14) == -1'] }),
  fn({ en: 'An n × n board; the squares are numbered 1 … n² in snake lines beginning at the **bottom left**. From s you roll a die: go to s + 1 … s + 6 (at most n²); if `board` has a number there (not -1), you must slide to that square (only once per roll). Return the fewest rolls from 1 to n², or -1.', hi: 'n × n board; squares 1 … n² **neeche baayen** se shuru, saanp jaisi lines mein. s se die roll: s + 1 … s + 6 (zyada se zyada n²); wahan `board` mein number ho (-1 nahi) to us square par slide karna padega (ek roll mein ek hi baar). 1 se n² tak kam se kam rolls ya -1 return karo.', sig: 'snakes_rolls(board)', one: true,
    sol: c`from collections import deque

def snakes_rolls(board):
    n = len(board)

    def slide(s):
        row, col = divmod(s - 1, n)
        if row % 2:                                  # every second line runs from right to left
            col = n - 1 - col
        target = board[n - 1 - row][col]
        return s if target == -1 else target

    dist, queue = {1: 0}, deque([1])
    while queue:
        s = queue.popleft()
        if s == n * n:
            return dist[s]
        for t in range(s + 1, min(s + 6, n * n) + 1):
            t = slide(t)
            if t not in dist:
                dist[t] = dist[s] + 1
                queue.append(t)
    return -1`, gen: '(lambda n: [[-1 if (r in (0, n - 1) and k == 0) or (r == 0 and k == n - 1) or R.random() < 0.7 else R.randint(1, n * n) for k in range(n)] for r in range(n)])(R.randint(2, 5))', ex: ['snakes_rolls([[-1, -1, -1], [-1, -1, -1], [-1, -1, -1]]) == 2', 'snakes_rolls([[-1, -1], [-1, -1]]) == 1'] }),

  h('Practice: people, buses and boxes', 'Practice: log, buses aur boxes'),
  fn({ en: '`routes[i]` = stops of bus i, which drives in a circle for ever. You stand at stop s and want to go to t. Return the fewest **buses** you must take, or -1. (Vertices: buses, not stops!)', hi: '`routes[i]` = bus i ke stops, wo hamesha circle mein chalti hai. Tum stop s par ho aur t jaana hai. Kam se kam kitni **buses** leni hongi, ya -1. (Vertices: buses, stops nahi!)', sig: 'fewest_buses(routes, s, t)',
    sol: c`from collections import deque

def fewest_buses(routes, s, t):
    if s == t:
        return 0
    at = {}                                        # stop -> buses that stop there
    for bus, stops in enumerate(routes):
        for x in stops:
            at.setdefault(x, []).append(bus)
    used, seen, queue = set(), {s}, deque([(s, 0)])
    while queue:
        x, k = queue.popleft()
        for bus in at.get(x, []):
            if bus in used:
                continue
            used.add(bus)
            for y in routes[bus]:
                if y == t:
                    return k + 1
                if y not in seen:
                    seen.add(y)
                    queue.append((y, k + 1))
    return -1`, ref: c`def fewest_buses(routes, s, t):
    have, k = {s}, 0
    while t not in have:
        new = have | {y for r in routes if have & set(r) for y in r}
        if new == have:
            return -1
        have, k = new, k + 1
    return k`, gen: '([R.sample(range(9), R.randint(1, 4)) for _ in range(R.randint(1, 5))], R.randrange(9), R.randrange(9))', ex: ['fewest_buses([[8, 2, 3, 7], [6, 1, 5, 7], [2], [3]], 2, 5) == 2', 'fewest_buses([[0, 1], [1], [6]], 1, 7) == -1'] }),
  fn({ en: 'A directed graph with red and blue edges. For each vertex return the length of the shortest path from 0 on which the colours **alternate** (-1 if none). State: (vertex, colour of the last edge).', hi: 'Laal aur neeli edges wala directed graph. Har vertex ke liye 0 se us sabse chhote path ki length return karo jisme colours **baari-baari** aayein (na ho to -1). State: (vertex, pichhli edge ka colour).', sig: 'two_colour_distances(n, red, blue)',
    sol: c`from collections import deque

def two_colour_distances(n, red, blue):
    adj = [[[] for _ in range(n)] for _ in range(2)]
    for colour, edges in enumerate((red, blue)):
        for u, v in edges:
            adj[colour][u].append(v)
    best = [-1] * n
    seen, queue = {(0, 0), (0, 1)}, deque([(0, 0, 0), (0, 1, 0)])
    while queue:
        u, colour, k = queue.popleft()
        if best[u] == -1:
            best[u] = k
        for v in adj[1 - colour][u]:
            if (v, 1 - colour) not in seen:
                seen.add((v, 1 - colour))
                queue.append((v, 1 - colour, k + 1))
    return best`, ref: c`def two_colour_distances(n, red, blue):
    out = [0] + [-1] * (n - 1)
    for first in (0, 1):
        ring = {0}
        for k in range(1, 2 * n + 2):
            e = (red, blue)[(first + k) % 2]
            ring = {v for u, v in e if u in ring}
            for v in ring:
                if out[v] == -1 or k < out[v]:
                    out[v] = k
    return out`, gen: '(lambda n: (n, [[R.randrange(n), R.randrange(n)] for _ in range(R.randint(0, 6))], [[R.randrange(n), R.randrange(n)] for _ in range(R.randint(0, 6))]))(R.randint(1, 5))', ex: ['two_colour_distances(4, [[2, 1], [1, 2], [3, 2]], []) == [0, -1, -1, -1]', 'two_colour_distances(1, [[0, 0], [0, 0]], []) == [0]'] }),
  fn({ en: '`watched[i]` = videos of person i, `friends[i]` = friends. Take all people at distance exactly `level` from `person` and return their videos by growing frequency (ties: alphabetical).', hi: '`watched[i]` = insaan i ke videos, `friends[i]` = dost. `person` se theek `level` distance wale saare log lo aur unke videos badhti frequency (barabari: alphabet) se return karo.', sig: 'videos_at_level(watched, friends, person, level)',
    sol: c`from collections import Counter

def videos_at_level(watched, friends, person, level):
    seen, ring = {person}, [person]
    for _ in range(level):
        following = []
        for u in ring:
            for v in friends[u]:
                if v not in seen:
                    seen.add(v)
                    following.append(v)
        ring = following
    count = Counter(video for u in ring for video in watched[u])
    return sorted(count, key=lambda video: (count[video], video))`, gen: '(lambda a: ([R.sample(["A", "B", "C", "D"], R.randint(1, 3)) for _ in a], a, R.randrange(len(a)), R.randint(1, 3)))(' + ADJ('n=6') + ')', ex: ['videos_at_level([[\'C\'], [\'B\', \'A\'], [\'C\'], [\'C\', \'D\', \'B\'], [\'C\'], [\'D\']], [[2], [], [5, 0], [], [], [2]], 5, 1) == [\'C\']', 'videos_at_level([[\'A\'], [\'D\', \'C\'], [\'D\'], [\'A\'], [\'A\', \'C\'], [\'A\']], [[], [], [], [], [], []], 3, 2) == []'] }),
  fn({ en: 'Box i: `open_[i]` (1 = open), `candies[i]`, `keys[i]` = boxes whose keys lie in it, `inside[i]` = boxes lying in it. You have the boxes `start`. A box can be used if you have it **and** it is open or you have its key. Return the largest number of candies.', hi: 'Box i: `open_[i]` (1 = khula), `candies[i]`, `keys[i]` = un boxes ki chaabiyan jo isme hain, `inside[i]` = isme rakhe boxes. Tumhare paas `start` boxes hain. Box tab khulega jab wo tumhare paas ho **aur** khula ho ya uski chaabi ho. Zyada se zyada candies return karo.', sig: 'collect_candies(open_, candies, keys, inside, start)',
    sol: c`def collect_candies(open_, candies, keys, inside, start):
    can_open = [bool(x) for x in open_]
    have, used, total = set(start), set(), 0
    todo = [b for b in start if can_open[b]]
    while todo:
        b = todo.pop()
        if b in used:
            continue
        used.add(b)
        total += candies[b]
        have.update(inside[b])
        for k in keys[b]:
            can_open[k] = True
        todo += [x for x in [*inside[b], *keys[b]] if x in have and can_open[x]]     # only these can be new
    return total`, ref: c`def collect_candies(open_, candies, keys, inside, start):
    have, key, done = set(start), {i for i, x in enumerate(open_) if x}, set()
    while (have & key) - done:
        b = min((have & key) - done)
        done.add(b)
        have |= set(inside[b])
        key |= set(keys[b])
    return sum(candies[b] for b in done)`, gen: '(lambda n, q: ([R.randint(0, 1) for _ in range(n)], rand_list(R, n, 1, 20), [R.sample(range(n), R.randint(0, min(n, 2))) for _ in range(n)], [[j for j in range(i + 1, n) if q[j] == i] for i in range(n)], [j for j in range(n) if q[j] == -1]))(*(lambda n: (n, [-1] + [R.randint(-1, j - 1) for j in range(1, n)]))(R.randint(1, 7)))', ex: ['collect_candies([1, 1], [11, 6], [[1], []], [[], []], [0, 1]) == 17', 'collect_candies([0], [2], [[]], [[]], [0]) == 0'] }),
  fn({ en: 'Server 0 is the master. Each other server i sends a message to it over a shortest path at second 0 (one second per edge), and the answer comes back the same way. As long as no answer has arrived, i sends again every `patience[i]` seconds. Return the first second in which no message is on its way any more.', hi: 'Server 0 master hai. Har doosra server i second 0 par shortest path se use message bhejta hai (har edge ek second), aur jawab usi raaste wapas. Jab tak jawab na aaye, i har `patience[i]` seconds par phir bhejta hai. Pehla second return karo jab koi message raaste mein na ho.', sig: 'idle_time(edges, patience)',
    sol: c`from collections import deque

def idle_time(edges, patience):
    n = len(patience)
    adj = [[] for _ in range(n)]
    for u, v in edges:
        adj[u].append(v)
        adj[v].append(u)
    dist, queue = [0] + [-1] * (n - 1), deque([0])
    while queue:
        u = queue.popleft()
        for v in adj[u]:
            if dist[v] == -1:
                dist[v] = dist[u] + 1
                queue.append(v)
    last = 0
    for i in range(1, n):
        trip = 2 * dist[i]
        resend = (trip - 1) // patience[i] * patience[i]      # the last time it sends before the answer arrives
        last = max(last, resend + trip)
    return last + 1`, ref: c`def idle_time(edges, patience):
    n = len(patience)
    d = {0: 0}
    todo = [0]
    for u in todo:
        for e in edges:
            if u in e:
                v = sum(e) - u
                if v not in d:
                    d[v] = d[u] + 1
                    todo.append(v)
    end = 0
    for i in range(1, n):
        t = 0
        while t < 2 * d[i]:
            end = max(end, t + 2 * d[i])
            t += patience[i]
    return end + 1`, gen: '(lambda g: (g[1], [0] + rand_list(R, g[0] - 1, 1, 6)))(rand_graph(R, n=R.randint(2, 7), connected=True))', ex: ['idle_time([[1, 2], [1, 3], [0, 3], [2, 3]], [0, 4, 3, 6]) == 8', 'idle_time([[0, 1], [0, 2]], [0, 2, 1]) == 4'] }),
  fn({ en: 'Undirected connected graph with n ≤ 12 vertices. Start anywhere; vertices and edges may be used repeatedly. Return the fewest edges of a walk that visits **all** vertices. State: (vertex, set of visited vertices as a bit mask); all vertices are starts.', hi: 'n ≤ 12 vertices ka undirected connected graph. Kahin se bhi shuru; vertices aur edges dobara chalenge. **Saare** vertices dekhne wali walk ki kam se kam edges return karo. State: (vertex, visited vertices ka set bit mask mein); saare vertices starts hain.', sig: 'visit_all(adj)', one: true,
    sol: c`from collections import deque

def visit_all(adj):
    n, full = len(adj), (1 << len(adj)) - 1
    queue = deque((u, 1 << u, 0) for u in range(n))
    seen = {(u, 1 << u) for u in range(n)}
    while queue:
        u, mask, k = queue.popleft()
        if mask == full:
            return k
        for v in adj[u]:
            state = (v, mask | 1 << v)
            if state not in seen:
                seen.add(state)
                queue.append((*state, k + 1))`, ref: c`def visit_all(adj):
    from itertools import permutations
    n = len(adj)
    d = [[0 if i == j else 1 if j in adj[i] else 99 for j in range(n)] for i in range(n)]
    for k in range(n):
        for i in range(n):
            for j in range(n):
                d[i][j] = min(d[i][j], d[i][k] + d[k][j])
    return min(sum(d[a][b] for a, b in zip(q, q[1:])) for q in permutations(range(n)))`, gen: ADJ('nmax=5, connected=True'), ex: ['visit_all([[3, 2, 1], [3, 2, 0], [3, 0, 1], [1, 0, 2]]) == 3', 'visit_all([[2], [2], [3, 1, 0], [2]]) == 4'] }),
);
