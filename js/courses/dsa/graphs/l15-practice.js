// DSA › Graphs › 15. Mixed graph practice. Original lesson for CodeSeekho.
import { c, p, h, tip, warn, quiz, mcq, fn, prog, lesson } from '../kit.js';

const T = (n = 9) => `(lambda n, q: (n, [R.sample([q[R.randrange(i)], q[i]], 2) for i in range(1, n)]))(*(lambda n: (n, R.sample(range(n), n)))(R.randint(1, ${n})))`;
const TXT1 = (g) => `(lambda g: f"{g[0]} {len(g[1])}\\n" + "".join(f"{u + 1} {v + 1}\\n" for u, v in g[1]))(${g})`;

export default lesson('graph-practice', 'Graph practice: choose the tool yourself', 'Graph practice: tool khud chuno',
  p(`In the lessons before you knew which tool was coming. In an exam or interview nobody tells you. Use this table before you write any code:

| The question says … | First thought |
|---|---|
| fewest steps, all steps equal | BFS |
| shortest / cheapest with weights ≥ 0 | Dijkstra |
| weights may be negative, or "is there a gain in a circle?" | Bellman–Ford |
| distances between all pairs, n ≤ 400 | Floyd–Warshall |
| groups, "is connected with", edges arrive one by one | union-find |
| order with "before / after" | topological sort |
| two teams, two colours | bipartite test |
| connect everything as cheaply as possible | MST |
| every edge exactly once | Euler tour |
| how vulnerable is the network | bridges, cut vertices |
| back and forth in one-way streets | strong components |
| n ≤ 15 and "visit all" | BFS or DP over subsets |

Then ask: What are the vertices? What are the edges? Directed? Weighted? How large?`,
    `Pichhle lessons mein pata tha kaunsa tool aa raha hai. Exam ya interview mein koi nahi batata. Code likhne se pehle ye table dekho:

| Sawaal kehta hai … | Pehla khayal |
|---|---|
| sabse kam steps, saare steps barabar | BFS |
| weights ≥ 0 ke saath sabse chhota / sasta | Dijkstra |
| weights negative ho sakte hain, ya "circle mein fayda?" | Bellman–Ford |
| saare pairs ki distances, n ≤ 400 | Floyd–Warshall |
| groups, "juda hai", edges ek-ek karke aati hain | union-find |
| "pehle / baad" wala kram | topological sort |
| do teams, do colours | bipartite test |
| sabko sabse saste mein jodo | MST |
| har edge theek ek baar | Euler tour |
| network kitna kamzor | bridges, cut vertices |
| one-way sadkon mein aana-jaana | strong components |
| n ≤ 15 aur "sab visit karo" | subsets par BFS ya DP |

Phir poochho: Vertices kya hain? Edges kya? Directed? Weighted? Kitna bada?`),
  tip(`Write the size next to your idea: n = 10⁵ and m = 2 · 10⁵ allow O((n + m) log n), but not O(n²). This excludes half of the tools at once.`,
    `Idea ke saath size likho: n = 10⁵ aur m = 2 · 10⁵ mein O((n + m) log n) chalega, O(n²) nahi. Isse aadhe tools turant bahar.`),
  h('How to read pictures of graph algorithms', 'Graph algorithms ki tasveerein kaise padhein'),
  p(`Books and videos show these algorithms as a row of pictures. The same few signs come again and again:

| Picture | Thick / solid lines | Dashed or thin lines | Grey, numbers, arrows |
|---|---|---|---|
| **DFS, undirected** | tree edges | back edges | arrow = direction in which the edge was tried first; grey = finished vertex |
| **DFS, directed** | tree edges | back, forward and cross edges | edges that weren't tried yet are usually pale |
| **BFS** | tree edges to new vertices | cross edges | the vertices stand in rings (levels) 0, 1, 2, … |
| **Topological sort** | – | edges of vertices that are done | small number = remaining in-degree; big number = place in the order |
| **Dijkstra** | shortest-path tree so far | not used yet | number at a vertex = best known distance; coloured region = final |
| **Prim** | edges of the growing tree | not used yet | number at a vertex = cheapest single **edge** to the tree, not a distance from the start |
| **Kruskal** | chosen edges (several pieces!) | rejected, because they close a circle | the edge being tested now is marked |
| **Floyd–Warshall** | original edges | – | new edges of this round are marked with the vertex k in the middle |

Draw such a row yourself for a graph with 5 vertices. Nothing helps more to understand an algorithm.`,
    `Kitaabein aur videos in algorithms ko tasveeron ki line mein dikhate hain. Wahi kuch nishaan baar-baar aate hain:

| Tasveer | Moti / poori lines | Dashed ya patli lines | Grey, numbers, teer |
|---|---|---|---|
| **DFS, undirected** | tree edges | back edges | teer = edge pehle kis taraf aazmai gayi; grey = khatam vertex |
| **DFS, directed** | tree edges | back, forward aur cross edges | jo edges abhi nahi aazmai wo aksar halki |
| **BFS** | naye vertices tak tree edges | cross edges | vertices rings (levels) 0, 1, 2, … mein |
| **Topological sort** | – | ho chuke vertices ki edges | chhota number = bachi in-degree; bada number = order mein jagah |
| **Dijkstra** | ab tak ka shortest-path tree | abhi use nahi | vertex par number = best jaani distance; rangeen hissa = pakka |
| **Prim** | badhte tree ki edges | abhi use nahi | vertex par number = tree tak sabse sasti akeli **edge**, start se distance nahi |
| **Kruskal** | chuni edges (kai tukde!) | reject, kyunki circle banati hain | abhi jaanchi ja rahi edge marked |
| **Floyd–Warshall** | asli edges | – | is round ki nayi edges beech wale vertex k ke saath marked |

5 vertices ke graph ke liye aisi line khud banao. Algorithm samajhne mein isse zyada kuch madad nahi karta.`),
  quiz(
    mcq('In a row of pictures several separate pieces of thick lines grow and join later. Which algorithm is it?', 'Tasveeron ki line mein moti lines ke kai alag tukde badhte hain aur baad mein judte hain. Kaunsa algorithm?', ['Kruskal', 'Prim', 'Dijkstra', 'BFS'], 0, 'Prim, Dijkstra and BFS always have one connected tree.', 'Prim, Dijkstra aur BFS mein hamesha ek juda tree hota hai.'),
    mcq('"Tasks with durations; some must wait for others; workers without limit. When is everything finished?"', '"Durations wale tasks; kuch doosron ka intezaar karte hain; workers ki seema nahi. Sab kab khatam?"', [['Longest path in topological order', 'Topological order mein longest path'], ['MST', 'MST'], ['BFS', 'BFS'], ['Union-find', 'Union-find']], 0, 'The longest chain of waiting decides (critical path).', 'Intezaar ki sabse lambi chain tay karti hai (critical path).'),
    mcq('"Which friends could be suggested: people with whom I have most friends in common?"', '"Kaunse dost suggest karein: jinke saath sabse zyada common dost?"', [['Look at the neighbours of my neighbours and count', 'Mere neighbours ke neighbours dekho aur gino'], ['Dijkstra from me', 'Mujhse Dijkstra'], ['Topological sort', 'Topological sort']], 0, 'Two steps from me, with a counter.', 'Mujhse do kadam, counter ke saath.'),
    mcq('"A rumour spreads along one-way channels. How many people must be told so that all hear it?"', '"Afwaah one-way channels par failti hai. Kitne logon ko batana hoga taaki sab sunein?"', [['Number of strong components without incoming edges', 'Bina aane wali edges ke strong components ki ginti'], ['Number of vertices without outgoing edges', 'Bina jaane wali edges ke vertices'], ['Always one', 'Hamesha ek']], 0, 'Inside a component everybody hears it; components without input need their own start.', 'Component ke andar sab sunte hain; jin components mein kuch nahi aata unhe apna start chahiye.'),
    mcq('"100 000 wires are cut one after another; after each cut: how many separate networks?"', '"1,00,000 taar ek ke baad ek kaate jaate hain; har baar: kitne alag networks?"', [['Union-find, backwards in time', 'Union-find, time mein ulta'], ['DFS after every cut', 'Har baar DFS'], ['Floyd–Warshall', 'Floyd–Warshall']], 0, 'Deleting read backwards is joining.', 'Delete ulta padho to jodna hai.'),
  ),

  h('Full programs', 'Poore programs'),
  prog({ en: '**Roads and libraries.** Read q. Each case: n, m, costLib, costRoad, then m possible roads `u v`. Every city needs a library or a (new) road connection to one. Print the smallest cost for each case.', hi: '**Roads aur libraries.** q padho. Har case: n, m, costLib, costRoad, phir m mumkin roads `u v`. Har shehar ko library ya library tak (nayi) road chahiye. Har case ka sabse kam kharcha print karo.',
    sol: c`for _ in range(int(input())):
    n, m, lib, road = map(int, input().split())
    adj = [[] for _ in range(n + 1)]
    for _ in range(m):
        u, v = map(int, input().split())
        adj[u].append(v)
        adj[v].append(u)
    seen, parts = [False] * (n + 1), 0
    for s in range(1, n + 1):
        if not seen[s]:
            parts += 1
            seen[s], stack = True, [s]
            while stack:
                for v in adj[stack.pop()]:
                    if not seen[v]:
                        seen[v] = True
                        stack.append(v)
    print(min(n * lib, parts * lib + (n - parts) * road))      # one library per part, or one per city`, inputs: ['2\n3 3 2 1\n1 2\n3 1\n2 3\n6 6 2 5\n1 3\n3 4\n2 4\n1 2\n2 3\n5 6'], gen: '"2\\n" + "".join((lambda g: f"{g[0]} {len(g[1])} {R.randint(1, 5)} {R.randint(1, 5)}\\n" + "".join(f"{u + 1} {v + 1}\\n" for u, v in g[1]))(rand_graph(R)) for _ in range(2))' }),
  prog({ en: '**News in rounds.** Read n and m, then m one-way connections `u v` (1 … n), then a start s. In round 0 only s knows the news; in every round everybody who just heard it passes it on. Print for each round one line with those who hear it for the first time, in growing order.', hi: '**Khabar rounds mein.** n aur m, phir m one-way connections `u v` (1 … n), phir start s padho. Round 0 mein sirf s ko khabar; har round mein jinhe abhi pata chala woh aage batate hain. Har round ke liye ek line: jinhe pehli baar pata chala, badhte kram mein.',
    sol: c`n, m = map(int, input().split())
adj = [[] for _ in range(n + 1)]
for _ in range(m):
    u, v = map(int, input().split())
    adj[u].append(v)
now = [int(input())]
heard = set(now)
while now:
    print(*sorted(now))
    after = []
    for u in now:
        for v in adj[u]:
            if v not in heard:
                heard.add(v)
                after.append(v)
    now = after`, inputs: ['6 6\n2 5\n2 1\n5 3\n1 3\n3 2\n6 4\n2', '1 0\n1'], gen: '(lambda n: (lambda E: "\\n".join([f"{n} {len(E)}"] + [f"{a} {b}" for a, b in E] + [str(R.randint(1, n))]))([(R.randint(1, n), R.randint(1, n)) for _ in range(R.randint(0, 2 * n))]))(R.randint(1, 8))' }),
  prog({ en: '**Decisions in the forest.** Read R, C and R lines: `M` start, `*` portkey, `.` free, `X` tree. There is exactly one way (no circles). Then k. Count on the way from M to `*` the cells (M included) with **more than one** possible next direction (without the one we came from). Print `Impressed` if this is k, otherwise `Oops!`.', hi: '**Forest mein faisle.** R, C aur R lines padho: `M` start, `*` portkey, `.` khaali, `X` ped. Theek ek raasta hai (circles nahi). Phir k. M se `*` tak ke raaste par un cells (M bhi) ko gino jinme **ek se zyada** agli directions hon (jahan se aaye uske alawa). Ye k ho to `Impressed` print karo, warna `Oops!`.',
    sol: c`rows, cols = map(int, input().split())
grid = [input().strip() for _ in range(rows)]
k = int(input())
start = next((r, c) for r in range(rows) for c in range(cols) if grid[r][c] == "M")
parent, stack, goal = {start: None}, [start], None
exits = {}
while stack:
    r, c = stack.pop()
    if grid[r][c] == "*":
        goal = (r, c)
    options = [(a, b) for a, b in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1))
               if 0 <= a < rows and 0 <= b < cols and grid[a][b] != "X" and (a, b) not in parent]
    exits[r, c] = len(options)
    for q in options:
        parent[q] = (r, c)
        stack.append(q)
decisions, q = 0, parent[goal]
while q is not None:
    decisions += exits[q] > 1
    q = parent[q]
print("Impressed" if decisions == k else "Oops!")`, inputs: ['2 3\n*.M\n.XX\n1', '5 6\nM.X..*\nX..X.X\n.X...X\n.XX.XX\nX....X\n4', '5 6\nM.X..*\nX..X.X\n.X...X\n.XX.XX\nX....X\n2', '1 2\nM*\n0', '3 5\n..M..\n.X.X.\nXX.X*\n1'] }),
  prog({ en: '**Knight(i, j)** moves by (±i, ±j) or (±j, ±i). Read n. For i, j = 1 … n − 1 print the fewest moves from the top left to the bottom right corner of an n × n board (-1 if impossible) as an (n − 1) × (n − 1) table. Use the symmetry in i and j.', hi: '**Knight(i, j)** (±i, ±j) ya (±j, ±i) se chalta hai. n padho. i, j = 1 … n − 1 ke liye n × n board ke upar baayen se neeche daayen kone tak kam se kam moves (asambhav ho to -1) (n − 1) × (n − 1) table mein print karo. i aur j ki symmetry lo.',
    sol: c`from collections import deque

n = int(input())

def moves(i, j):
    dist, queue = {(0, 0): 0}, deque([(0, 0)])
    steps = {(a * x, b * y) for x, y in ((i, j), (j, i)) for a in (1, -1) for b in (1, -1)}
    while queue:
        r, c = queue.popleft()
        if r == c == n - 1:
            return dist[r, c]
        for dr, dc in steps:
            q = (r + dr, c + dc)
            if 0 <= q[0] < n and 0 <= q[1] < n and q not in dist:
                dist[q] = dist[r, c] + 1
                queue.append(q)
    return -1

table = {(i, j): moves(i, j) for i in range(1, n) for j in range(i, n)}
for i in range(1, n):
    print(*[table[min(i, j), max(i, j)] for j in range(1, n)])`, inputs: ['5', '3'], gen: 'str(R.randint(2, 7))', n: 5 }),
  fn({ en: '**The missing roads.** n cities (1 … n); between every two there is a small path **except** for the pairs in `main`. Return the fewest small paths from `s` to every other city in order. n up to 100 000, few pairs in `main`: the graph of small paths is huge, so never build it. Keep the set of cities that haven\'t been reached.', hi: '**Gayab roads.** n shehar (1 … n); har do ke beech chhota raasta hai, `main` ke pairs ko **chhodkar**. `s` se har doosre shehar tak kam se kam chhote raaste kram se return karo. n 1,00,000 tak, `main` mein kam pairs: chhote raaston ka graph bahut bada hai, kabhi mat banao. Jo shehar abhi nahi mile unka set rakho.', sig: 'small_paths(n, main, s)',
    sol: c`def small_paths(n, main, s):
    blocked = {}
    for a, b in main:
        blocked.setdefault(a, set()).add(b)
        blocked.setdefault(b, set()).add(a)
    dist, left, ring, k = {s: 0}, set(range(1, n + 1)) - {s}, [s], 0
    while ring:
        k += 1
        following = []
        for u in ring:
            new = left - blocked.get(u, set())       # everybody who isn't blocked for u
            for v in new:
                dist[v] = k
            left -= new
            following += new
        ring = following
    return [dist[v] for v in range(1, n + 1) if v != s]`, ref: c`def small_paths(n, main, s):
    e = {frozenset(x) for x in main}
    d, todo = {s: 0}, [s]
    for u in todo:
        for v in range(1, n + 1):
            if v not in d and frozenset((u, v)) not in e:
                d[v] = d[u] + 1
                todo.append(v)
    return [d[v] for v in range(1, n + 1) if v != s]`, gen: '(lambda n: (n, [q for q in R.sample([[a, b] for a in range(1, n + 1) for b in range(a + 1, n + 1)], R.randint(0, n)) if sum(q) % 5], R.randint(1, n)) if n > 5 else (n, [], R.randint(1, n)))(R.randint(2, 9))', cases: '[(4, [[1, 2], [2, 3], [1, 4]], 1)]', ex: ['small_paths(4, [[1, 2], [2, 3], [1, 4]], 1) == [3, 1, 2]'] }),
  fn({ en: '**Penalty by OR.** Undirected edges `[u, v, c]`, 0 ≤ c < 1024 (vertices 1 … n, maybe loops and parallel edges). The penalty of a walk is the bitwise **OR** of its edge costs. Return the smallest penalty from a to b or -1. State: (vertex, OR so far).', hi: '**OR se penalty.** Undirected edges `[u, v, c]`, 0 ≤ c < 1024 (vertices 1 … n, loops aur parallel edges ho sakti hain). Walk ki penalty = uski edge costs ka bitwise **OR**. a se b tak sabse kam penalty ya -1 return karo. State: (vertex, ab tak ka OR).', sig: 'or_penalty(n, edges, a, b)',
    sol: c`def or_penalty(n, edges, a, b):
    adj = [[] for _ in range(n + 1)]
    for u, v, x in edges:
        adj[u].append((v, x))
        adj[v].append((u, x))
    seen, stack = {(a, 0)}, [(a, 0)]
    while stack:                                    # any search will do: we collect all reachable states
        u, mask = stack.pop()
        for v, x in adj[u]:
            state = (v, mask | x)
            if state not in seen:
                seen.add(state)
                stack.append(state)
    return min((mask for u, mask in seen if u == b), default=-1)`, ref: c`def or_penalty(n, edges, a, b):
    for allowed in range(16):
        seen, todo = {a}, [a]
        for w in todo:
            for u, v, x in edges:
                if x | allowed == allowed and w in (u, v) and u + v - w not in seen:
                    seen.add(u + v - w)
                    todo.append(u + v - w)
        if b in seen:
            return allowed
    return -1`, gen: '(lambda n: (n, [[R.randint(1, n), R.randint(1, n), R.randint(0, 15)] for _ in range(R.randint(1, 8))], R.randint(1, n), R.randint(1, n)))(R.randint(2, 5))', ex: ['or_penalty(3, [[1, 2, 4], [2, 3, 2], [1, 3, 9]], 1, 3) == 6'] }),
  prog({ en: '**Shopping for two.** Read n, m, k: n shops, m roads, k ≤ 10 kinds of fish. Then n lines: t and t kinds sold in shop i. Then m roads `u v minutes`. Two cats start at shop 1 and must both end at shop n; together they must buy all kinds (buying takes no time). Print the time until the later one arrives. (Dijkstra on (shop, set of kinds), then combine two sets at shop n.)', hi: '**Do ki shopping.** n, m, k padho: n shops, m roads, k ≤ 10 tarah ki machhli. Phir n lines: t aur shop i mein milne wali t kinds. Phir m roads `u v minutes`. Do billiyan shop 1 se shuru, dono shop n par khatam; milkar saari kinds lena hai (khareedne mein time nahi). Baad wali ke pahunchne ka time print karo. ((shop, kinds ka set) par Dijkstra, phir shop n par do sets jodo.)',
    sol: c`import heapq

n, m, k = map(int, input().split())
sells = [0] * (n + 1)
for i in range(1, n + 1):
    for x in list(map(int, input().split()))[1:]:
        sells[i] |= 1 << x - 1
adj = [[] for _ in range(n + 1)]
for _ in range(m):
    u, v, w = map(int, input().split())
    adj[u].append((v, w))
    adj[v].append((u, w))
dist, heap = {}, [(0, 1, sells[1])]
while heap:
    d, u, have = heapq.heappop(heap)
    if (u, have) in dist:
        continue
    dist[u, have] = d
    for v, w in adj[u]:
        if (v, have | sells[v]) not in dist:
            heapq.heappush(heap, (d + w, v, have | sells[v]))
ends = [(d, have) for (u, have), d in dist.items() if u == n]
full = (1 << k) - 1
print(min(max(d, e) for d, a in ends for e, b in ends if a | b == full))`, inputs: ['4 4 3\n1 1\n1 2\n1 3\n0\n1 2 4\n1 3 6\n2 4 5\n3 4 2', '2 1 1\n1 1\n0\n1 2 7', '3 2 2\n1 1\n0\n1 2\n1 2 3\n1 3 8'] }),

  h('Contest style', 'Contest style'),
  prog({ en: '**Odd and even ways.** Read n and m, then m two-way roads of length 1 (1 … n). You may use roads several times and turn round. Print for every place v a line with two numbers: the length of the shortest walk from 1 to v with an **even** length and with an **odd** length (-1 if there is none). (BFS over pairs (place, parity).)', hi: '**Odd aur even raaste.** n aur m, phir m dono-taraf ki length 1 wali roads (1 … n) padho. Road kai baar le sakte ho aur mud bhi sakte ho. Har jagah v ke liye ek line, do numbers: 1 se v tak **even** length ke sabse chhote raaste ki length aur **odd** length ki (na ho to -1). ((jagah, parity) pairs par BFS.)',
    sol: c`from collections import deque

n, m = map(int, input().split())
adj = [[] for _ in range(n + 1)]
for _ in range(m):
    u, v = map(int, input().split())
    adj[u].append(v)
    adj[v].append(u)
dist, queue = {(1, 0): 0}, deque([(1, 0)])
while queue:
    u, odd = queue.popleft()
    for v in adj[u]:
        if (v, 1 - odd) not in dist:
            dist[v, 1 - odd] = dist[u, odd] + 1
            queue.append((v, 1 - odd))
for v in range(1, n + 1):
    print(dist.get((v, 0), -1), dist.get((v, 1), -1))`, inputs: ['5 4\n1 2\n2 3\n3 4\n4 2', '2 0'], gen: '(lambda n: (lambda E: "\\n".join([f"{n} {len(E)}"] + [f"{a} {b}" for a, b in E]))(sorted({tuple(sorted(R.sample(range(1, n + 1), 2))) for _ in range(R.randint(1, 2 * n))})))(R.randint(2, 7))' }),
  fn({ en: '**Ice skating.** Snow heaps at different integer points. Starting on a heap you slide north, south, east or west until the next heap stops you. Return how many heaps must be **added** (anywhere) so that every heap can be reached from every other. (Heaps in the same row or column hang together.)', hi: '**Ice skating.** Alag integer points par barf ke dher. Dher se north, south, east ya west slide karte ho jab tak agla dher na roke. Kitne dher (kahin bhi) **jodne** honge taaki har dher se har doosre tak pahunch sakein? (Same row ya column ke dher saath jude hain.)', sig: 'heaps_to_add(points)', one: true,
    sol: c`def heaps_to_add(points):
    left, parts = {tuple(q) for q in points}, 0
    while left:
        parts += 1
        stack = [left.pop()]
        while stack:
            x, y = stack.pop()
            near = [q for q in left if q[0] == x or q[1] == y]
            left.difference_update(near)
            stack += near
    return parts - 1                       # one new heap at (x of one part, y of another) joins two parts`, gen: '[list(q) for q in {(R.randint(1, 6), R.randint(1, 6)) for _ in range(R.randint(1, 8))}]', ex: ['heaps_to_add([[2, 1], [1, 2]]) == 1', 'heaps_to_add([[2, 1], [4, 1]]) == 0'] }),
  fn({ en: '**Could this be a BFS?** Tree with vertices 1 … n and a sequence of all vertices that begins with 1. Could BFS from 1 visit the vertices in this order, if the neighbours may be tried in any order? O(n).', hi: '**Kya ye BFS ho sakta hai?** Vertices 1 … n ka tree aur saare vertices ka kram jo 1 se shuru ho. Neighbours kisi bhi kram mein aazmaye jaayein to kya 1 se BFS is kram mein visit kar sakta hai? O(n).', sig: 'is_bfs_order(n, edges, order)',
    sol: c`def is_bfs_order(n, edges, order):
    if order[0] != 1:
        return False
    near = [set() for _ in range(n + 1)]
    for u, v in edges:
        near[u].add(v)
        near[v].add(u)
    place, seen = 1, {1}
    for u in order:                              # the children of u must be the next ones, in any order
        children = near[u] - seen
        if set(order[place:place + len(children)]) != children:
            return False
        seen |= children
        place += len(children)
    return True`, ref: c`def is_bfs_order(n, edges, order):
    from itertools import permutations
    near = {v: [a + b - v for a, b in edges if v in (a, b)] for v in range(1, n + 1)}
    level = [[1]]
    for i in range(n):
        level = [q + list(z) for q in level for z in permutations([v for v in near[q[i]] if v not in q])]
    return order in level`, n: 30, gen: '(lambda n, t, ok: (n, t, (lambda near: (lambda f: f(f, [1], 0))(lambda f, q, i: q if i == n else f(f, q + R.sample([v for v in near[q[i]] if v not in q], len([v for v in near[q[i]] if v not in q])), i + 1)))({v: [a + b - v for a, b in t if v in (a, b)] for v in range(1, n + 1)}) if ok else [1] + R.sample(range(2, n + 1), n - 1)))(*(lambda n: (n, [[R.randint(1, i - 1), i] for i in range(2, n + 1)], R.random() < 0.6))(R.randint(1, 6)))', ex: ['is_bfs_order(4, [[1, 2], [1, 3], [2, 4]], [1, 2, 3, 4]) == True', 'is_bfs_order(4, [[1, 2], [1, 3], [2, 4]], [1, 2, 4, 3]) == False'] }),
  fn({ en: '**Could this be a DFS?** The same question for depth-first search from 1 (tree, neighbours in any order).', hi: '**Kya ye DFS ho sakta hai?** Wahi sawaal 1 se depth-first search ke liye (tree, neighbours kisi bhi kram mein).', sig: 'is_dfs_order(n, edges, order)',
    sol: c`def is_dfs_order(n, edges, order):
    if order[0] != 1:
        return False
    near = [set() for _ in range(n + 1)]
    for u, v in edges:
        near[u].add(v)
        near[v].add(u)
    stack = [1]
    left = [len(s) for s in near]                # neighbours not visited yet
    for v in order[1:]:
        while stack and left[stack[-1]] == 0:    # finished vertices are left
            stack.pop()
        if not stack or v not in near[stack[-1]]:
            return False                         # DFS would have to go on from the top of the stack
        left[stack[-1]] -= 1
        left[v] -= 1                             # the edge back to the parent
        stack.append(v)
    return True`, ref: c`def is_dfs_order(n, edges, order):
    from itertools import permutations, product
    def go(u, up):
        kids = [a + b - u for a, b in edges if u in (a, b) and a + b - u != up]
        out = []
        for q in permutations(kids):
            for parts in product(*[go(v, u) for v in q]):
                out.append([u] + [x for y in parts for x in y])
        return out
    return order in go(1, 0)`, n: 30, gen: '(lambda n, t, ok: (n, t, (lambda f: f(f, 1, 0))(lambda f, u, up: [u] + [x for v in R.sample([a + b - u for a, b in t if u in (a, b) and a + b - u != up], len([1 for a, b in t if u in (a, b) and a + b - u != up])) for x in f(f, v, u)]) if ok else [1] + R.sample(range(2, n + 1), n - 1)))(*(lambda n: (n, [[R.randint(1, i - 1), i] for i in range(2, n + 1)], R.random() < 0.6))(R.randint(1, 6)))', ex: ['is_dfs_order(4, [[1, 2], [1, 3], [2, 4]], [1, 2, 4, 3]) == True', 'is_dfs_order(4, [[1, 2], [1, 3], [2, 4]], [1, 2, 3, 4]) == False'] }),
  prog({ en: '**Octopus.** Read n and m and the m edges of a simple undirected graph (1 … n). Print `YES` if it consists of **one** cycle (≥ 3 vertices) with trees hanging on it, all connected; otherwise `NO`.', hi: '**Octopus.** n, m aur simple undirected graph (1 … n) ki m edges padho. `YES` print karo agar graph mein **ek** cycle (≥ 3 vertices) ho jis par trees latke hon, sab juda; warna `NO`.',
    sol: c`n, m = map(int, input().split())
adj = [[] for _ in range(n + 1)]
for _ in range(m):
    u, v = map(int, input().split())
    adj[u].append(v)
    adj[v].append(u)
seen, stack = {1}, [1]
while stack:
    for v in adj[stack.pop()]:
        if v not in seen:
            seen.add(v)
            stack.append(v)
print("YES" if m == n and len(seen) == n else "NO")      # connected with n edges: a tree plus one edge`, inputs: ['6 6\n6 3\n6 4\n5 1\n2 5\n1 4\n5 4', '6 5\n5 6\n4 6\n3 1\n5 1\n1 2'], gen: TXT1('rand_graph(R, n=R.randint(1, 6), connected=R.random() < 0.7, m=R.randint(3, 6))') }),
  prog({ en: '**Closing the stations.** Read n and m, then m two-way tracks `u v` (1 … n), then the order in which **all** n stations are closed. After each closing print into how many connected groups the stations that are still open fall. Do it backwards: open the stations in the reverse order and join groups with union-find: O((n + m) α).', hi: '**Stations band.** n aur m, phir m dono-taraf ke tracks `u v` (1 … n), phir woh kram jisme **saare** n stations band hote hain. Har baar band karne ke baad: bache khule stations kitne connected groups mein hain? Ulta karo: ulte kram mein stations kholo aur union-find se groups jodo: O((n + m) α).',
    sol: c`n, m = map(int, input().split())
adj = [[] for _ in range(n + 1)]
for _ in range(m):
    u, v = map(int, input().split())
    adj[u].append(v)
    adj[v].append(u)
order = [int(input()) for _ in range(n)]
parent = list(range(n + 1))

def find(x):
    while parent[x] != x:
        parent[x] = parent[parent[x]]
        x = parent[x]
    return x

is_open, groups, answers = [False] * (n + 1), 0, []
for s in reversed(order):
    answers.append(groups)                 # the state after s was closed
    is_open[s] = True
    groups += 1
    for t in adj[s]:
        if is_open[t] and find(s) != find(t):
            parent[find(s)] = find(t)
            groups -= 1
print("\n".join(map(str, reversed(answers))))`, inputs: ['5 4\n1 2\n2 3\n2 4\n4 5\n2\n5\n1\n3\n4', '1 0\n1'], gen: '(lambda n: (lambda E: "\\n".join([f"{n} {len(E)}"] + [f"{a} {b}" for a, b in E] + [str(x) for x in R.sample(range(1, n + 1), n)]))(sorted({tuple(sorted(R.sample(range(1, n + 1), 2))) for _ in range(R.randint(0, 2 * n))})))(R.randint(2, 8))' }),
  prog({ en: '**A random journey.** A tree of cities 1 … n; a horse starts in 1 and in each step goes to a random **new** neighbour (all equally likely) until there is none. Read n and the edges and print the expected number of steps with 6 decimals.', hi: '**Random journey.** Shehar 1 … n ka tree; ghoda 1 se shuru aur har step mein kisi random **naye** neighbour (sab barabar mumkin) par jaata hai jab tak koi na bache. n aur edges padho aur steps ki expected ginti 6 decimals mein print karo.',
    sol: c`n = int(input())
adj = [[] for _ in range(n + 1)]
for _ in range(n - 1):
    u, v = map(int, input().split())
    adj[u].append(v)
    adj[v].append(u)
expected, stack = 0.0, [(1, 0, 1.0, 0)]
while stack:
    u, up, chance, depth = stack.pop()
    children = [v for v in adj[u] if v != up]
    if not children:
        expected += chance * depth
    for v in children:
        stack.append((v, u, chance / len(children), depth + 1))
print(f"{expected:.6f}")`, inputs: ['4\n1 2\n1 3\n2 4', '5\n1 2\n1 3\n3 4\n2 5'], gen: '(lambda n: f"{n}\\n" + "".join(f"{R.randint(1, i - 1)} {i}\\n" for i in range(2, n + 1)))(R.randint(1, 8))' }),
  fn({ en: '**The king\'s way.** Allowed cells are given as segments `[row, from, to]` on a board with 10⁹ rows and columns (at most 10⁵ cells in total). Return the fewest king moves (8 directions, only allowed cells) from `s` to `t`, or -1.', hi: '**Raja ka raasta.** 10⁹ rows aur columns wale board par allowed cells segments `[row, from, to]` mein diye hain (kul zyada se zyada 10⁵ cells). `s` se `t` tak raja ke kam se kam moves (8 directions, sirf allowed cells) ya -1 return karo.', sig: 'king_way(segments, s, t)',
    sol: c`from collections import deque

def king_way(segments, s, t):
    left = {(r, x) for r, a, b in segments for x in range(a, b + 1)}
    s, t = tuple(s), tuple(t)
    queue = deque([(s, 0)])
    left.discard(s)
    while queue:
        (r, x), k = queue.popleft()
        if (r, x) == t:
            return k
        for a in (r - 1, r, r + 1):
            for b in (x - 1, x, x + 1):
                if (a, b) in left:
                    left.remove((a, b))
                    queue.append(((a, b), k + 1))
    return -1`, gen: '(lambda sg: (sg, [sg[0][0], sg[0][1]], [sg[-1][0], sg[-1][2]]))([[10 ** 6 + R.randint(0, 3), a, a + R.randint(0, 3)] for a in [R.randint(1, 6) for _ in range(R.randint(1, 5))]])', ex: ['king_way([[5, 3, 8], [6, 7, 11], [5, 2, 5]], [5, 7], [6, 11]) == 4', 'king_way([[1, 1, 2], [9, 1, 2]], [1, 1], [9, 1]) == -1'] }),

  h('Real life, AI and machine learning', 'Asli zindagi, AI aur machine learning'),
  fn({ en: '**How cliquish is a network?** For each vertex: clustering coefficient = (edges among its neighbours) / (possible edges among them), 0.0 with fewer than 2 neighbours. Return the list.', hi: '**Network kitna guton mein hai?** Har vertex ke liye: clustering coefficient = (uske neighbours ke beech ki edges) / (unke beech mumkin edges), 2 se kam neighbours par 0.0. List return karo.', sig: 'clustering(n, edges)', mode: 'lambda g, w, a: isinstance(g, list) and len(g) == len(w) and all(abs(x - y) < 1e-6 for x, y in zip(g, w))',
    sol: c`def clustering(n, edges):
    near = [set() for _ in range(n)]
    for u, v in edges:
        near[u].add(v)
        near[v].add(u)
    out = []
    for u in range(n):
        k = len(near[u])
        links = sum(len(near[u] & near[v]) for v in near[u]) // 2      # each link is seen from both ends
        out.append(links / (k * (k - 1) / 2) if k > 1 else 0.0)
    return out`, ref: c`def clustering(n, edges):
    from itertools import combinations
    e = {frozenset(x) for x in edges}
    out = []
    for u in range(n):
        ns = [v for v in range(n) if frozenset((u, v)) in e and v != u]
        ps = list(combinations(ns, 2))
        out.append(sum(frozenset(q) in e for q in ps) / len(ps) if ps else 0.0)
    return out`, gen: 'rand_graph(R)', ex: ['clustering(4, [[0, 1], [0, 2], [1, 2], [0, 3]]) == [1 / 3, 1.0, 1.0, 0.0]'] }),
  fn({ en: '**People you may know.** Return for person x up to k suggestions: persons who aren\'t friends of x yet (and not x), sorted by the number of common friends (at least 1), larger first, ties by name. `friends` maps name → list of friends (both directions).', hi: '**People you may know.** Insaan x ke liye k tak suggestions return karo: jo abhi x ke dost nahi (aur x nahi), common doston ki ginti (kam se kam 1) se sorted, zyada pehle, barabari naam se. `friends` naam → doston ki list (dono taraf).', sig: 'suggest_friends(friends, x, k)',
    sol: c`from collections import Counter

def suggest_friends(friends, x, k):
    count = Counter(z for y in friends[x] for z in friends[y])
    for y in [x, *friends[x]]:
        count.pop(y, None)
    return sorted(count, key=lambda z: (-count[z], z))[:k]`, gen: '(lambda g: ({"ABCDEFG"[u]: ["ABCDEFG"[a + b - u] for a, b in g[1] if u in (a, b)] for u in range(g[0])}, "A", R.randint(1, 4)))(rand_graph(R))', ex: ['suggest_friends({"A": ["B", "C"], "B": ["A", "D", "E"], "C": ["A", "D"], "D": ["B", "C"], "E": ["B"]}, "A", 5) == ["D", "E"]'] }),
  fn({ en: '**Label propagation** (community detection). `labels[v]` is the start label. In each round **all** vertices at the same time take the label that is most frequent among their neighbours (ties: the smallest label; no neighbours: keep it). Return the labels after `rounds` rounds.', hi: '**Label propagation** (community detection). `labels[v]` shuru ka label. Har round mein **saare** vertices ek saath wo label lete hain jo unke neighbours mein sabse zyada ho (barabari: sabse chhota; neighbours nahi: wahi rakho). `rounds` rounds ke baad labels return karo.', sig: 'spread_labels(n, edges, labels, rounds)',
    sol: c`from collections import Counter

def spread_labels(n, edges, labels, rounds):
    adj = [[] for _ in range(n)]
    for u, v in edges:
        adj[u].append(v)
        adj[v].append(u)
    for _ in range(rounds):
        new = labels[:]                              # all look at the OLD labels
        for u in range(n):
            if adj[u]:
                count = Counter(labels[v] for v in adj[u])
                new[u] = min(count, key=lambda x: (-count[x], x))
        labels = new
    return labels`, gen: '(lambda g: (*g, rand_list(R, g[0], 1, 4), R.randint(0, 4)))(rand_graph(R))', ex: ['spread_labels(4, [[0, 1], [0, 2], [1, 2], [2, 3]], [1, 1, 2, 3], 1) == [1, 1, 1, 2]'] }),
  fn({ en: '**One layer of a graph neural network.** Each vertex has a feature vector `x[v]`. New vector = component-wise **mean** over the vertex itself and its neighbours; then negative numbers become 0 (ReLU). Return the new vectors.', hi: '**Graph neural network ki ek layer.** Har vertex ka feature vector `x[v]`. Naya vector = vertex khud aur uske neighbours par component-wise **mean**; phir negative numbers 0 (ReLU). Naye vectors return karo.', sig: 'gnn_layer(edges, x)', mode: 'lambda g, w, a: len(g) == len(w) and all(len(p) == len(q) and all(abs(i - j) < 1e-6 for i, j in zip(p, q)) for p, q in zip(g, w))',
    sol: c`def gnn_layer(edges, x):
    n = len(x)
    group = [[v] for v in range(n)]                  # itself ...
    for u, v in edges:                               # ... and the neighbours
        group[u].append(v)
        group[v].append(u)
    out = []
    for g in group:
        columns = zip(*[x[v] for v in g])
        out.append([max(0, sum(col) / len(g)) for col in columns])
    return out`, gen: '(lambda g: (g[1], [[R.randint(-9, 9) for _ in range(2)] for _ in range(g[0])]))(rand_graph(R, nmax=6))', ex: ['gnn_layer([[0, 1]], [[2, -4], [4, 0], [5, 5]]) == [[3.0, 0], [3.0, 0], [5.0, 5.0]]'] }),
  fn({ en: '**Random surfer.** `links[i]` = pages linked from i. Start at page 0; in each step choose one of the links with equal chance; without links stay. Return the list of probabilities to be on each page after k steps.', hi: '**Random surfer.** `links[i]` = i se jude pages. Page 0 se shuru; har step mein kisi link ko barabar chance se chuno; link na ho to wahi raho. k steps ke baad har page par hone ki probabilities ki list return karo.', sig: 'surf(links, k)', mode: 'lambda g, w, a: isinstance(g, list) and len(g) == len(w) and all(abs(x - y) < 1e-6 for x, y in zip(g, w))',
    sol: c`def surf(links, k):
    chance = [1.0] + [0.0] * (len(links) - 1)
    for _ in range(k):
        new = [0.0] * len(links)
        for i, targets in enumerate(links):
            for j in targets or [i]:
                new[j] += chance[i] / len(targets or [i])
        chance = new
    return chance`, gen: '(lambda n: ([R.sample(range(n), R.randint(0, min(3, n))) for _ in range(n)], R.randint(0, 6)))(R.randint(1, 5))', ex: ['surf([[1, 2], [2], []], 2) == [0.0, 0.0, 1.0]'] }),
  fn({ en: '**Critical path.** Task i takes `days[i]`; `[a, b]` = a must end before b begins (no circles). Everything starts as early as possible. Return the sorted list of the **critical** tasks: those whose delay by one day delays the whole project.', hi: '**Critical path.** Task i `days[i]` leta hai; `[a, b]` = b shuru hone se pehle a khatam (circles nahi). Sab jitna jaldi ho sake shuru. **Critical** tasks ki sorted list return karo: jinki ek din ki deri poore project ko deri karti hai.', sig: 'critical_tasks(days, rules)',
    sol: c`def critical_tasks(days, rules):
    n = len(days)
    after, waiting = [[] for _ in range(n)], [0] * n
    for a, b in rules:
        after[a].append(b)
        waiting[b] += 1
    start, order = [0] * n, [v for v in range(n) if waiting[v] == 0]
    for a in order:                                   # forwards: earliest start
        for b in after[a]:
            start[b] = max(start[b], start[a] + days[a])
            waiting[b] -= 1
            if waiting[b] == 0:
                order.append(b)
    total = max(s + d for s, d in zip(start, days))
    latest = [0] * n
    for a in reversed(order):                         # backwards: latest start without delaying the end
        latest[a] = min((latest[b] for b in after[a]), default=total) - days[a]
    return [v for v in range(n) if start[v] == latest[v]]`, ref: c`def critical_tasks(days, rules):
    def total(d):
        def end(v):
            return d[v] + max((end(a) for a, b in rules if b == v), default=0)
        return max(end(v) for v in range(len(d)))
    t = total(days)
    return [i for i in range(len(days)) if total(days[:i] + [days[i] + 1] + days[i + 1:]) > t]`, gen: '(lambda g: (rand_list(R, g[0], 1, 6), g[1]))(rand_graph(R, nmax=6))', ex: ['critical_tasks([3, 2, 4, 1], [[0, 2], [1, 2], [0, 3]]) == [0, 2]'] }),
  fn({ en: '**Follow the pointer.** `next_[i]` is the one person that person i passes the ball to. Whoever starts, sooner or later the ball runs in a circle. Return the lengths of **all** circles, sorted. O(n).', hi: '**Pointer ke peeche.** `next_[i]` woh ek insaan hai jise i ball deta hai. Kahin se bhi shuru karo, kabhi na kabhi ball circle mein ghoomti hai. **Saare** circles ki lengths sorted return karo. O(n).', sig: 'circle_lengths(next_)', one: true,
    sol: c`def circle_lengths(next_):
    round_of, out = [None] * len(next_), []
    for start in range(len(next_)):
        i, step = start, 0
        first = {}                               # person -> step in this round
        while round_of[i] is None:
            round_of[i], first[i] = start, step
            i, step = next_[i], step + 1
        if round_of[i] == start:                 # we ran into our own track: a new circle
            out.append(step - first[i])
    return sorted(out)`, ref: c`def circle_lengths(next_):
    seen = set()
    for i in range(len(next_)):
        for _ in next_:
            i = next_[i]                         # now i certainly lies on a circle
        ring = {i}
        while next_[i] not in ring:
            i = next_[i]
            ring.add(i)
        seen.add(frozenset(ring))
    return sorted(map(len, seen))`, gen: '(lambda n: [R.randrange(n) for _ in range(n)])(R.randint(1, 10))', ex: ['circle_lengths([1, 0, 1, 3]) == [1, 2]', 'circle_lengths([0]) == [1]'] }),
  fn({ en: '**Deadlock?** Program p holds the resources `holds[p]` and waits for `wants[p]` (a resource name or `None`); each resource is held by at most one program. Return the sorted list of programs that stand **on a circle** of waiting.', hi: '**Deadlock?** Program p ke paas `holds[p]` resources hain aur wo `wants[p]` (resource naam ya `None`) ka intezaar karta hai; har resource zyada se zyada ek program ke paas. Un programs ki sorted list return karo jo intezaar ke **circle par** hain.', sig: 'deadlocked(holds, wants)',
    sol: c`def deadlocked(holds, wants):
    owner = {r: p for p, rs in holds.items() for r in rs}
    waits = {p: owner.get(r) for p, r in wants.items()}       # at most one arrow per program: a functional graph
    out = set()
    for p in waits:
        seen, q = [], p
        while q is not None and q not in seen:
            seen.append(q)
            q = waits.get(q)
        if q is not None:
            out.update(seen[seen.index(q):])
    return sorted(out)`, gen: '(lambda n, rs: ({f"p{i}": rs[2 * i:2 * i + 2] for i in range(n)}, {f"p{i}": R.choice([None] + [r for r in rs + ["free"] if r not in rs[2 * i:2 * i + 2]]) for i in range(n)}))(*(lambda n: (n, R.sample("ABCDEFGHIJ", 2 * n)))(R.randint(1, 5)))', ex: ['deadlocked({"p1": ["A"], "p2": ["B"], "p3": []}, {"p1": "B", "p2": "A", "p3": "A"}) == ["p1", "p2"]'] }),
  fn({ en: '**Web crawler.** `pages` maps a URL → list of URLs on that page. Start at `start` and visit only pages with the **same host** (the part between `http://` and the next `/`). Return all found URLs sorted (URLs that aren\'t keys have no links).', hi: '**Web crawler.** `pages` URL → us page ke URLs ki list. `start` se shuru karo aur sirf **same host** (`http://` aur agle `/` ke beech ka hissa) wale pages dekho. Saare mile URLs sorted return karo (jo URLs keys nahi unme links nahi).', sig: 'crawl(pages, start)',
    sol: c`def crawl(pages, start):
    def host(url):
        return url.split("/")[2]

    seen, stack = {start}, [start]
    while stack:
        for url in pages.get(stack.pop(), []):
            if url not in seen and host(url) == host(start):
                seen.add(url)
                stack.append(url)
    return sorted(seen)`, gen: '(lambda us: ({u: R.sample(us, R.randint(0, 3)) for u in us if R.random() < 0.8}, us[0]))(["http://a.in", "http://a.in/x", "http://a.in/y", "http://b.in/x", "http://b.in", "http://a.in/x/z"])', ex: ['crawl({\'http://a.in/x\': [], \'http://b.in\': [\'http://b.in\']}, \'http://a.in\') == [\'http://a.in\']', 'crawl({\'http://a.in\': [\'http://a.in/y\'], \'http://a.in/x\': [], \'http://b.in/x\': [\'http://a.in/x\']}, \'http://a.in\') == [\'http://a.in\', \'http://a.in/y\']'] }),
  fn({ en: '**Install order.** `needs` maps package → list of packages it needs (every package is a key). Return the list of packages to install for `target`, in an order in which each one comes after all it needs: go through the needed packages alphabetically and depth-first. Return `[]` if the needs run in a circle.', hi: '**Install order.** `needs` package → use chahiye packages ki list (har package key hai). `target` ke liye install karne wale packages ki list return karo, aise kram mein ki har ek apni zarooraton ke baad aaye: zaroori packages alphabet kram mein, depth-first. Zarooratein circle mein hon to `[]`.', sig: 'install_order(needs, target)',
    sol: c`def install_order(needs, target):
    state, order = {}, []

    def visit(x):
        if state.get(x) == "open":
            return False
        if x not in state:
            state[x] = "open"
            for y in sorted(needs[x]):
                if not visit(y):
                    return False
            state[x] = "done"
            order.append(x)
        return True

    return order if visit(target) else []`, gen: '(lambda g: ({"abcdefg"[u]: ["abcdefg"[v] for x, v in g[1] if x == u] for u in range(g[0])}, "a"))(R.choice([rand_graph(R, m=R.randint(0, 8)), rand_graph(R, directed=True, nmax=4)]))', ex: ['install_order({"app": ["web", "db"], "web": ["net"], "db": ["net"], "net": []}, "app") == ["net", "db", "web", "app"]', 'install_order({"a": ["b"], "b": ["a"]}, "a") == []'] }),
);
