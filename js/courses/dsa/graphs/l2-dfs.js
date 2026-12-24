// DSA › Graphs › 2. Depth-first search. Original lesson for CodeSeekho.
import { c, p, h, tip, warn, ex, quiz, mcq, fn, prog, lesson } from '../kit.js';

const ADJ = (opt = '') => `(lambda g: [[b for a, b in g[1] if a == u]${opt.includes('directed') ? '' : ' + [a for a, b in g[1] if b == u]'} for u in range(g[0])])(rand_graph(R${opt ? ', ' + opt : ''}))`;

export default lesson('graph-dfs', 'Depth-first search (DFS): go deep, then come back', 'Depth-first search (DFS): gehre jao, phir wapas',
  p(`You are in a maze with a ball of string and a piece of chalk. Tie the string at the entrance. At each crossing: mark it with chalk, then take **some passage you haven't tried**. If it leads to a marked crossing or a dead end, go back along the string to the last crossing and try the next passage. When all passages of the first crossing are tried, you have seen everything that can be reached.

That is **depth-first search**. The chalk is a set of visited vertices, the string is the call stack.`,
    `Tum maze mein ho, dhaage ka gola aur chalk ka tukda haath mein. Dhaaga entrance par baandho. Har crossing par: chalk se nishaan lagao, phir **koi raasta lo jo abhi nahi aazmaya**. Wo nishaan wali crossing ya dead end par le jaye, to dhaage ke saath pichhli crossing par wapas jao aur agla raasta aazmao. Jab pehli crossing ke saare raaste ho jaayein, tab tumne wo sab dekh liya jahan pahuncha ja sakta hai.

Yahi **depth-first search** hai. Chalk = visited vertices ka set, dhaaga = call stack.`),
  ex('DFS with a protocol', 'DFS, har kadam ke saath', c`adj = {"A": ["B", "C"], "B": ["A", "C", "D"], "C": ["A", "B"], "D": ["B", "E"], "E": ["D"], "F": []}

visited = set()

def dfs(u, depth=0):
    visited.add(u)                            # chalk mark, BEFORE looking at the neighbours
    print("   " * depth + "enter", u)
    for v in adj[u]:
        if v not in visited:
            dfs(v, depth + 1)                 # u-v becomes a tree edge
        else:
            print("   " * depth + f"  ({v} is marked already)")
    print("   " * depth + "leave", u)

dfs("A")
print("reached:", sorted(visited), " not reached:", sorted(set(adj) - visited))`,
    `- Each vertex is entered **once** and left once. Each edge is looked at from both ends. So the time is **O(n + m)** with adjacency lists.
- F isn't reached: DFS finds exactly the connected component of the start.
- The indentation shows the **DFS tree**: B hangs under A, C and D under B, E under D. The edges by which a new vertex was found are the **tree edges**.`,
    `- Har vertex mein **ek baar** ghuste hain aur ek baar nikalte. Har edge dono siron se dekhi jaati hai. To adjacency lists ke saath time **O(n + m)**.
- F tak nahi pahunche: DFS theek start ka connected component dhoondhta hai.
- Khaali jagah **DFS tree** dikhati hai: B A ke neeche, C aur D B ke neeche, E D ke neeche. Jin edges se naya vertex mila wo **tree edges** hain.`),
  h('Tree edges and the others', 'Tree edges aur baaki'),
  p(`In books you see DFS pictures with **solid** lines for tree edges and **dashed** lines for the rest, arrows showing in which direction an edge was tried, and grey vertices for finished ones. The dashed ones have names:

- **Back edge**: leads to an ancestor in the DFS tree (up).
- **Forward edge**: leads to a descendant that has been visited already (down). Only in directed graphs.
- **Cross edge**: leads to a finished vertex in another branch. Only in directed graphs.

**Why are there only back edges in an undirected graph?** Take an edge u–v that isn't in the tree, and let u be entered first. While we are in u, *all* its edges are tried before we leave it. So v is entered before u is left, that is, somewhere below u. So u is an ancestor of v. There is no way for v to land in another branch.

**A complete graph** (everybody joined to everybody) therefore gives a DFS tree that is one long path: from each vertex you can always go on to some new one.`,
    `Kitaabon mein DFS ki tasveeron mein tree edges ki **poori** lines aur baaki ki **dashed** lines hoti hain, teer batate hain ki edge kis taraf aazmai gayi, aur khatam vertices grey. Dashed ke naam hain:

- **Back edge**: DFS tree mein ancestor tak (upar).
- **Forward edge**: aise descendant tak jo pehle hi visit ho chuka (neeche). Sirf directed graphs mein.
- **Cross edge**: doosri branch ke khatam vertex tak. Sirf directed graphs mein.

**Undirected graph mein sirf back edges kyun?** Koi edge u–v lo jo tree mein nahi, aur maan lo u mein pehle ghuse. u mein rehte hue uski *saari* edges aazmai jaati hain, tab hi nikalte hain. To v mein u se nikalne se pehle ghusenge, yaani u ke neeche kahin. To u, v ka ancestor hai. v kisi aur branch mein ja hi nahi sakta.

**Complete graph** (sab sabse jude) ka DFS tree isliye ek lamba path hota hai: har vertex se hamesha kisi naye par ja sakte ho.`),
  h('Without recursion', 'Bina recursion'),
  ex('An explicit stack', 'Apna stack', c`def reachable(adj, start):
    seen, stack = {start}, [start]
    while stack:
        u = stack.pop()
        for v in adj[u]:
            if v not in seen:
                seen.add(v)                   # mark when PUSHING, so nothing lies on the stack twice
                stack.append(v)
    return seen

n = 200_000                                   # one long chain: recursion would be 200 000 calls deep
chain = [[i + 1] if i + 1 < n else [] for i in range(n)]
print(len(reachable(chain, 0)))

import sys
print("recursion limit of Python:", sys.getrecursionlimit())`,
    `- This finds the same **set** as DFS. The order of the visits is a little different from the recursive one, and for most questions that doesn't matter.
- If the exact DFS order is needed (for example entering and leaving times), put **iterators** on the stack: \`stack = [iter(adj[start])]\` and use \`next(...)\`. You will practise it below.
- Python allows about 1000 nested calls. For graphs that may be long chains use the stack.`,
    `- Ye DFS wala hi **set** dhoondhta hai. Visit ka kram recursive se thoda alag hai, aur zyadatar sawaalon mein farak nahi padta.
- Theek DFS kram chahiye (jaise entry aur exit time), to stack par **iterators** rakho: \`stack = [iter(adj[start])]\` aur \`next(...)\`. Neeche practice karoge.
- Python lagbhag 1000 nested calls deta hai. Lambi chains wale graphs mein stack lo.`),
  tip(`**Four questions, one tool.** Is there a way from s to t? Which vertices hang together? Is everything connected? Is there a cycle? All of them are a DFS plus one line. For all components: loop over all vertices and start a new DFS at each one that isn't marked yet.`,
    `**Chaar sawaal, ek tool.** Kya s se t tak raasta hai? Kaunse vertices saath jude hain? Kya sab connected hai? Kya cycle hai? Sab ek DFS + ek line. Saare components ke liye: saare vertices par loop, aur jo mark nahi use naya DFS.`),
  warn(`With an adjacency **matrix** DFS takes O(n²): to find the neighbours of one vertex a whole row of n cells must be read, even if it has only two neighbours.`,
    `Adjacency **matrix** ke saath DFS O(n²) leta hai: ek vertex ke neighbours ke liye n cells ki poori row padhni padti hai, chahe do hi neighbours hon.`),

  quiz(
    mcq('Neighbours are visited in the given order: 1: 2, 5 · 2: 1, 3, 4 · 3: 2, 5 · 4: 2 · 5: 1, 3. In which order does DFS from 1 enter the vertices?', 'Neighbours diye kram mein: 1: 2, 5 · 2: 1, 3, 4 · 3: 2, 5 · 4: 2 · 5: 1, 3. 1 se DFS kis kram mein ghusta hai?', ['1 2 3 5 4', '1 2 5 3 4', '1 2 3 4 5', '1 5 3 2 4'], 0, 'From 3 it goes on to 5; back in 2 the vertex 4 follows.', '3 se 5 par; wapas 2 mein aakar 4.'),
    mcq('Running time of DFS on n vertices and m edges with adjacency lists?', 'Adjacency lists ke saath DFS ka time (n vertices, m edges)?', ['O(n + m)', 'O(n · m)', 'O(n²)', 'O(m²)'], 0, 'Each vertex once, each edge twice.', 'Har vertex ek baar, har edge do baar.'),
    mcq('What does the DFS tree of a complete graph with 6 vertices look like?', '6 vertices ke complete graph ka DFS tree kaisa?', [['A path with 5 edges', '5 edges ka path'], ['A star with 5 leaves', '5 leaves ka star'], ['A balanced binary tree', 'Balanced binary tree']], 0, 'There is always an unvisited neighbour to go on to.', 'Aage jaane ke liye hamesha ek unvisited neighbour hota hai.'),
    mcq('An undirected connected graph has 10 vertices and 14 edges. How many back edges does any DFS find?', 'Undirected connected graph: 10 vertices, 14 edges. Koi bhi DFS kitni back edges paata hai?', ['5', '4', '14', 'it depends'], 0, 'The tree has 9 edges; all others, 14 − 9, are back edges.', 'Tree mein 9 edges; baaki 14 − 9 back edges.'),
    mcq('The one-way path 1 → 2 → … → n. How many ordered pairs (u, v), u ≠ v, are there with a way from u to v?', 'One-way path 1 → 2 → … → n. Kitne ordered pairs (u, v), u ≠ v, mein u se v tak raasta hai?', ['n(n − 1)/2', 'n − 1', 'n(n − 1)', 'n²'], 0, 'From each vertex all later ones. These pairs are the edges of the transitive closure.', 'Har vertex se saare baad wale. Yahi pairs transitive closure ki edges hain.'),
    mcq('A complete binary tree with n nodes, edges only from parent to child. About how many pairs (ancestor, descendant)?', 'n nodes ka complete binary tree, edges sirf parent se child. Lagbhag kitne pairs (ancestor, descendant)?', ['O(n log n)', 'O(n)', 'O(n²)', 'O(2ⁿ)'], 0, 'Each node has at most log n ancestors.', 'Har node ke zyada se zyada log n ancestors.'),
  ),

  h('Practice: DFS itself', 'Practice: DFS khud'),
  fn({ en: 'Return the vertices reachable from `start` in the order in which recursive DFS **enters** them (neighbours in the listed order). Depth is small here.', hi: '`start` se pahunchne wale vertices us kram mein return karo jisme recursive DFS unme **ghusta** hai (neighbours diye kram mein). Yahan depth kam hai.', sig: 'dfs_enter_order(adj, start)',
    sol: c`def dfs_enter_order(adj, start):
    order, seen = [], set()

    def visit(u):
        seen.add(u)
        order.append(u)
        for v in adj[u]:
            if v not in seen:
                visit(v)

    visit(start)
    return order`, gen: `(${ADJ()}, 0)`, ex: ['dfs_enter_order([[1, 4], [0, 2, 3], [1, 4], [1], [0, 2]], 0) == [0, 1, 2, 4, 3]'] }),
  fn({ en: 'The same order **without recursion**, also for chains of 100 000 vertices: keep a stack of iterators.', hi: 'Wahi kram **bina recursion**, 1,00,000 vertices ki chains par bhi: iterators ka stack rakho.', sig: 'dfs_iterative(adj, start)',
    sol: c`def dfs_iterative(adj, start):
    order, seen, stack = [start], {start}, [iter(adj[start])]
    while stack:
        for v in stack[-1]:                  # goes on where this iterator stopped last time
            if v not in seen:
                seen.add(v)
                order.append(v)
                stack.append(iter(adj[v]))
                break
        else:
            stack.pop()                      # all neighbours done: go back
    return order`, ref: c`def dfs_iterative(adj, start):
    order = []
    def visit(u):
        order.append(u)
        for v in adj[u]:
            if v not in order:
                visit(v)
    visit(start)
    return order`, gen: `(${ADJ()}, 0)`, big: '([[i - 1, i + 1] if 0 < i < 99999 else [abs(i - 1) if i == 0 else i - 1] for i in range(100000)], 0)', limit: 3, ex: ['dfs_iterative([[1, 4], [0, 2, 3], [1, 4], [1], [0, 2]], 0) == [0, 1, 2, 4, 3]'] }),
  fn({ en: '**Clock times.** A clock starts at 0 and goes up by 1 at every entering and every leaving. Run DFS over the whole directed graph (starts 0, 1, 2, … as far as not visited; neighbours in the listed order). Return a list of `(enter, leave)` for all vertices; the first entry gets the time 1.', hi: '**Clock times.** Clock 0 se shuru, har ghusne aur nikalne par 1 badhti hai. Poore directed graph par DFS chalao (starts 0, 1, 2, … jo visit na hue hon; neighbours diye kram mein). Saare vertices ke liye `(enter, leave)` ki list return karo; pehli entry ka time 1.', sig: 'dfs_times(adj)', one: true,
    sol: c`def dfs_times(adj):
    n, clock = len(adj), 0
    enter, leave = [0] * n, [0] * n

    def visit(u):
        nonlocal clock
        clock += 1
        enter[u] = clock
        for v in adj[u]:
            if not enter[v]:
                visit(v)
        clock += 1
        leave[u] = clock

    for u in range(n):
        if not enter[u]:
            visit(u)
    return list(zip(enter, leave))`, gen: ADJ('directed=True'), ex: ['dfs_times([[1], [2], [], [2]]) == [(1, 6), (2, 5), (3, 4), (7, 8)]'] }),
  fn({ en: '**Name the edges.** Run DFS over the whole directed graph as in the problem before. Return a list `(u, v, kind)` for every edge in the order in which it is looked at; kind is `"tree"`, `"back"` (v is still open: an ancestor or u itself), `"forward"` (v is finished and was entered after u) or `"cross"`.', hi: '**Edges ko naam do.** Pichhle problem jaisa poore directed graph par DFS. Har edge ke liye, jis kram mein dekhi jaye, `(u, v, kind)` ki list return karo; kind `"tree"`, `"back"` (v abhi khula: ancestor ya u khud), `"forward"` (v khatam aur u ke baad ghuse the) ya `"cross"`.', sig: 'edge_kinds(adj)', one: true,
    sol: c`def edge_kinds(adj):
    n, clock, out = len(adj), 0, []
    enter, open_ = [0] * n, [False] * n

    def visit(u):
        nonlocal clock
        clock += 1
        enter[u], open_[u] = clock, True
        for v in adj[u]:
            if not enter[v]:
                out.append((u, v, "tree"))
                visit(v)
            elif open_[v]:
                out.append((u, v, "back"))
            elif enter[v] > enter[u]:
                out.append((u, v, "forward"))
            else:
                out.append((u, v, "cross"))
        open_[u] = False

    for u in range(n):
        if not enter[u]:
            visit(u)
    return out`, gen: ADJ('directed=True, nmax=6'), ex: ['edge_kinds([[1, 2], [2], [0], [2]]) == [(0, 1, "tree"), (1, 2, "tree"), (2, 0, "back"), (0, 2, "forward"), (3, 2, "cross")]'] }),
  fn({ en: 'Return the path from s to t that DFS finds (neighbours in the listed order), or `[]`. Stop the whole search **as soon as t is found**, and don\'t look at anything afterwards.', hi: 's se t tak wo path return karo jo DFS paata hai (neighbours diye kram mein), ya `[]`. **t milte hi** poori search roko, uske baad kuch mat dekho.', sig: 'dfs_path(adj, s, t)',
    sol: c`def dfs_path(adj, s, t):
    seen, path = {s}, [s]

    def search(u):
        if u == t:
            return True                      # True goes up through all calls: everybody stops
        for v in adj[u]:
            if v not in seen:
                seen.add(v)
                path.append(v)
                if search(v):
                    return True
                path.pop()
        return False

    return path if search(s) else []`, gen: `(lambda a: (a, R.randrange(len(a)), R.randrange(len(a))))(${ADJ('directed=True')})`, ex: ['dfs_path([[1, 2], [3], [3], []], 0, 3) == [0, 1, 3]', 'dfs_path([[1], [], [0]], 1, 2) == []'] }),
  fn({ en: 'Walk along **every edge of a connected undirected graph exactly once in each direction**, starting and ending at vertex 0. Return the list of visited vertices (2m + 1 entries). Any correct walk is accepted. (Ariadne\'s rule: a tree edge is used down and up; at a back edge go there and at once back.)', hi: '**Connected undirected graph ki har edge par har direction mein theek ek baar** chalo, vertex 0 se shuru aur wahi khatam. Visited vertices ki list (2m + 1 entries) return karo. Koi bhi sahi walk chalegi. (Niyam: tree edge neeche aur upar; back edge par jao aur turant wapas.)', sig: 'both_ways(adj)', one: true, mode: 'lambda g, w, a: isinstance(g, list) and len(g) == 1 + sum(map(len, a[0])) and g[0] == g[-1] == 0 and all(v in a[0][u] for u, v in zip(g, g[1:])) and len(set(zip(g, g[1:]))) == len(g) - 1',
    sol: c`def both_ways(adj):
    walk, seen, used = [0], {0}, set()

    def visit(u):
        for v in adj[u]:
            if (u, v) in used:
                continue
            used.add((u, v))
            used.add((v, u))                 # the way back is made right here
            walk.append(v)
            if v not in seen:
                seen.add(v)
                visit(v)
            walk.append(u)

    visit(0)
    return walk`, gen: ADJ('connected=True'), ex: ['len(both_ways([[1, 2], [0, 2], [0, 1]])) == 7'] }),

  h('Practice: reachable or not?', 'Practice: pahunch sakte hain?'),
  fn({ en: 'Undirected graph with n vertices: is there a path from `source` to `target`? Up to 200 000 vertices and edges.', hi: 'n vertices ka undirected graph: `source` se `target` tak path hai? 2,00,000 vertices aur edges tak.', sig: 'has_path(n, edges, source, target)',
    sol: c`def has_path(n, edges, source, target):
    adj = [[] for _ in range(n)]
    for u, v in edges:
        adj[u].append(v)
        adj[v].append(u)
    seen, stack = {source}, [source]
    while stack:
        u = stack.pop()
        if u == target:
            return True
        for v in adj[u]:
            if v not in seen:
                seen.add(v)
                stack.append(v)
    return False`, gen: '(lambda g: (g[0], g[1], R.randrange(g[0]), R.randrange(g[0])))(rand_graph(R))', ex: ['has_path(7, [[2, 4], [0, 6], [3, 4], [2, 5]], 3, 0) is False', 'has_path(3, [[0, 1], [1, 2]], 0, 0) is True'] }),
  fn({ en: 'Room 0 is open. `rooms[i]` = keys lying in room i. Can you enter every room?', hi: 'Room 0 khula hai. `rooms[i]` = room i mein padi chaabiyan. Kya har room mein ja sakte ho?', sig: 'can_open_all(rooms)', one: true,
    sol: c`def can_open_all(rooms):
    seen, stack = {0}, [0]
    while stack:
        for key in rooms[stack.pop()]:
            if key not in seen:
                seen.add(key)
                stack.append(key)
    return len(seen) == len(rooms)`, gen: '(lambda n: [[R.randrange(n) for _ in range(R.randint(0, 3))] for _ in range(n)])(R.randint(2, 6))', ex: ['can_open_all([[0], [3, 3, 0], [], [1, 5], [0, 4], [4]]) is False', 'can_open_all([[0, 0, 1], [1, 1, 0]]) is True'] }),
  fn({ en: 'A tree with n nodes; the nodes in `closed` may not be entered (0 is open). How many nodes can be reached from 0?', hi: 'n nodes ka tree; `closed` wale nodes mein jaana mana (0 khula hai). 0 se kitne nodes tak pahunch sakte hain?', sig: 'open_nodes(n, edges, closed)',
    sol: c`def open_nodes(n, edges, closed):
    adj = [[] for _ in range(n)]
    for u, v in edges:
        adj[u].append(v)
        adj[v].append(u)
    seen, stack = set(closed) | {0}, [0]     # closed nodes count as seen
    while stack:
        for v in adj[stack.pop()]:
            if v not in seen:
                seen.add(v)
                stack.append(v)
    return len(seen) - len(closed)`, gen: '(lambda n: (n, [[R.randrange(i), i] for i in range(1, n)], R.sample(range(1, n), R.randint(0, n // 2))))(R.randint(2, 9))', ex: ['open_nodes(6, [[0, 1], [1, 2], [2, 3], [1, 4], [3, 5]], []) == 6', 'open_nodes(3, [[0, 1], [1, 2]], [2]) == 2'] }),
  fn({ en: 'Methods 0 … n − 1; `calls[i] = [a, b]`: a calls b. Method k has a bug; k and all methods it reaches directly or indirectly are suspicious. They can be removed only if no method outside calls one of them. Return the sorted methods that remain (all n if removing is impossible).', hi: 'Methods 0 … n − 1; `calls[i] = [a, b]`: a b ko call karta hai. Method k mein bug hai; k aur wo saare methods jinhe wo seedhe ya ghum kar call karta hai suspicious hain. Unhe tabhi hata sakte ho jab bahar ka koi method unhe call na kare. Bache methods sorted return karo (hatana asambhav ho to saare n).', sig: 'remaining_methods(n, k, calls)',
    sol: c`def remaining_methods(n, k, calls):
    adj = [[] for _ in range(n)]
    for a, b in calls:
        adj[a].append(b)
    bad, stack = {k}, [k]
    while stack:
        for v in adj[stack.pop()]:
            if v not in bad:
                bad.add(v)
                stack.append(v)
    if any(a not in bad and b in bad for a, b in calls):
        return list(range(n))
    return [v for v in range(n) if v not in bad]`, gen: '(lambda g: (g[0], R.randrange(g[0]), g[1]))(rand_graph(R, directed=True, m=R.randint(0, 6)))', ex: ['remaining_methods(6, 2, [[3, 4], [4, 3], [2, 4], [4, 2]]) == [0, 1, 5]', 'remaining_methods(7, 3, []) == [0, 1, 2, 4, 5, 6]'] }),
  fn({ en: 'Bomb `[x, y, r]` sets off all bombs whose centre is at a distance ≤ r. You light one bomb. How many explode at most? (Careful: the relation is directed.)', hi: 'Bomb `[x, y, r]` un saare bombs ko phodta hai jinka centre r ya kam doori par ho. Tum ek bomb jalaate ho. Zyada se zyada kitne phatenge? (Dhyaan: rishta directed hai.)', sig: 'most_explosions(bombs)', one: true,
    sol: c`def most_explosions(bombs):
    n = len(bombs)
    adj = [[j for j in range(n) if j != i and (bombs[i][0] - bombs[j][0]) ** 2 + (bombs[i][1] - bombs[j][1]) ** 2 <= bombs[i][2] ** 2] for i in range(n)]
    best = 0
    for start in range(n):
        seen, stack = {start}, [start]
        while stack:
            for v in adj[stack.pop()]:
                if v not in seen:
                    seen.add(v)
                    stack.append(v)
        best = max(best, len(seen))
    return best`, gen: '[[R.randint(0, 9), R.randint(0, 9), R.randint(1, 5)] for _ in range(R.randint(1, 7))]', ex: ['most_explosions([[8, 4, 5], [7, 8, 4], [6, 6, 5], [7, 5, 3]]) == 4', 'most_explosions([[2, 5, 1], [5, 6, 4]]) == 2'] }),
  fn({ en: '**Reachability table** (transitive closure). Return the matrix T of a directed graph with `T[u][v] = True` if there is a path from u to v with **at least one edge**. One DFS per vertex: O(n · (n + m)).', hi: '**Reachability table** (transitive closure). Directed graph ki matrix T return karo: `T[u][v] = True` agar u se v tak **kam se kam ek edge** ka path ho. Har vertex se ek DFS: O(n · (n + m)).', sig: 'reach_table(adj)', one: true,
    sol: c`def reach_table(adj):
    n = len(adj)
    table = []
    for u in range(n):
        seen, stack = [False] * n, [u]       # u itself is not marked: it counts only if we come back
        while stack:
            for v in adj[stack.pop()]:
                if not seen[v]:
                    seen[v] = True
                    stack.append(v)
        table.append(seen)
    return table`, ref: c`def reach_table(adj):
    n = len(adj)
    t = [[v in adj[u] for v in range(n)] for u in range(n)]
    for k in range(n):
        for i in range(n):
            for j in range(n):
                t[i][j] = t[i][j] or (t[i][k] and t[k][j])
    return t`, gen: ADJ('directed=True'), ex: ['reach_table([[1], [2], []]) == [[False, True, True], [False, False, True], [False, False, False]]'] }),
  fn({ en: 'A directed graph is **strongly connected** if from every vertex you can reach every other. Decide it with only **two** searches: from vertex 0 in the graph and from vertex 0 in the reversed graph.', hi: 'Directed graph **strongly connected** hai agar har vertex se har doosre tak pahunch sakein. Sirf **do** searches se batao: vertex 0 se graph mein aur vertex 0 se ulte graph mein.', sig: 'is_strongly_connected(adj)', one: true,
    sol: c`def is_strongly_connected(adj):
    back = [[] for _ in adj]
    for u, targets in enumerate(adj):
        for v in targets:
            back[v].append(u)

    def reaches_all(g):
        seen, stack = {0}, [0]
        while stack:
            for v in g[stack.pop()]:
                if v not in seen:
                    seen.add(v)
                    stack.append(v)
        return len(seen) == len(g)

    return reaches_all(adj) and reaches_all(back)      # u -> 0 -> v works for all pairs`, ref: c`def is_strongly_connected(adj):
    def r(s):
        seen, todo = {s}, [s]
        for u in todo:
            for v in adj[u]:
                if v not in seen:
                    seen.add(v)
                    todo.append(v)
        return len(seen)
    return all(r(s) == len(adj) for s in range(len(adj)))`, gen: ADJ('directed=True, nmax=4'), ex: ['is_strongly_connected([[1], [2], [0]]) == True', 'is_strongly_connected([[1], [2], []]) == False'] }),
  fn({ en: 'In a directed graph without cycles return **all** paths from 0 to n − 1, sorted.', hi: 'Bina cycle wale directed graph mein 0 se n − 1 tak ke **saare** paths sorted return karo.', sig: 'all_ways(adj)', one: true,
    sol: c`def all_ways(adj):
    out, path = [], [0]

    def go(u):
        if u == len(adj) - 1:
            out.append(path[:])
            return
        for v in adj[u]:                     # no "seen" set: a vertex may lie on many paths
            path.append(v)
            go(v)
            path.pop()

    go(0)
    return sorted(out)`, gen: '(lambda n: [sorted(R.sample(range(u + 1, n), R.randint(0, n - u - 1))) for u in range(n)])(R.randint(2, 6))', ex: ['all_ways([[1, 2, 3], [2, 3], [], []]) == [[0, 1, 3], [0, 3]]', 'all_ways([[3], [2], [], []]) == [[0, 3]]'] }),

  h('Practice: components', 'Practice: components'),
  fn({ en: 'Return a dictionary vertex → number of its connected component. Components are numbered 0, 1, 2, … in the order of the keys of `graph` (dictionary vertex → list of neighbours, undirected).', hi: 'Dictionary vertex → uske connected component ka number return karo. Components `graph` (dictionary vertex → neighbours ki list, undirected) ki keys ke kram mein 0, 1, 2, … number paate hain.', sig: 'component_numbers(graph)', one: true,
    sol: c`def component_numbers(graph):
    number, count = {}, 0
    for start in graph:
        if start in number:
            continue
        number[start] = count                 # the dictionary is the visited set, too
        stack = [start]
        while stack:
            for v in graph[stack.pop()]:
                if v not in number:
                    number[v] = count
                    stack.append(v)
        count += 1
    return number`, gen: '(lambda g: {"ABCDEFG"[u]: ["ABCDEFG"[a + b - u] for a, b in g[1] if u in (a, b)] for u in range(g[0])})(rand_graph(R, m=R.randint(0, 6)))', ex: ['component_numbers({"A": ["C"], "B": [], "C": ["A"]}) == {"A": 0, "B": 1, "C": 0}'] }),
  fn({ en: '`linked[i][j] == 1` if cities i and j are joined directly. Return the number of groups of cities that hang together.', hi: '`linked[i][j] == 1` agar shehar i aur j seedhe jude hon. Saath jude shehron ke groups ki ginti return karo.', sig: 'count_provinces(linked)', one: true,
    sol: c`def count_provinces(linked):
    n, seen, groups = len(linked), set(), 0
    for start in range(n):
        if start in seen:
            continue
        groups += 1
        seen.add(start)
        stack = [start]
        while stack:
            u = stack.pop()
            for v in range(n):
                if linked[u][v] and v not in seen:
                    seen.add(v)
                    stack.append(v)
    return groups`, gen: '(lambda g: [[int(u == v or [min(u, v), max(u, v)] in g[1]) for v in range(g[0])] for u in range(g[0])])(rand_graph(R, m=R.randint(0, 6)))', ex: ['count_provinces([[1, 0, 0, 0], [0, 1, 0, 0], [0, 0, 1, 0], [0, 0, 0, 1]]) == 4', 'count_provinces([[1, 1, 1], [1, 1, 1], [1, 1, 1]]) == 1'] }),
  fn({ en: 'Count the pairs of different vertices that cannot reach each other.', hi: 'Un alag vertices ke pairs gino jo ek doosre tak nahi pahunch sakte.', sig: 'separate_pairs(n, edges)',
    sol: c`def separate_pairs(n, edges):
    adj = [[] for _ in range(n)]
    for u, v in edges:
        adj[u].append(v)
        adj[v].append(u)
    seen, pairs, before = [False] * n, 0, 0
    for start in range(n):
        if seen[start]:
            continue
        seen[start], size, stack = True, 0, [start]
        while stack:
            size += 1
            for v in adj[stack.pop()]:
                if not seen[v]:
                    seen[v] = True
                    stack.append(v)
        pairs += size * before               # each one with everybody from earlier components
        before += size
    return pairs`, ref: c`def separate_pairs(n, edges):
    g = [{i} for i in range(n)]
    for _ in range(n):
        for u, v in edges:
            g[u] |= g[v]
            g[v] |= g[u]
    return sum(v not in g[u] for u in range(n) for v in range(u))`, gen: 'rand_graph(R, m=R.randint(0, 6))', ex: ['separate_pairs(7, [[2, 4], [5, 6], [2, 5], [0, 6], [3, 6]]) == 6', 'separate_pairs(3, [[0, 2], [0, 1], [1, 2]]) == 0'] }),
  fn({ en: 'How many connected components are **complete** (every two of their vertices are joined)?', hi: 'Kitne connected components **complete** hain (unke har do vertices jude hue)?', sig: 'complete_components(n, edges)',
    sol: c`def complete_components(n, edges):
    adj = [[] for _ in range(n)]
    for u, v in edges:
        adj[u].append(v)
        adj[v].append(u)
    seen, good = [False] * n, 0
    for start in range(n):
        if seen[start]:
            continue
        seen[start], size, degrees, stack = True, 0, 0, [start]
        while stack:
            u = stack.pop()
            size += 1
            degrees += len(adj[u])
            for v in adj[u]:
                if not seen[v]:
                    seen[v] = True
                    stack.append(v)
        good += degrees == size * (size - 1)          # everybody knows all the others
    return good`, gen: 'rand_graph(R, m=R.randint(0, 6))', ex: ['complete_components(7, [[4, 6], [3, 6], [0, 5], [1, 5], [3, 4]]) == 2', 'complete_components(6, [[4, 5], [1, 2], [0, 3]]) == 3'] }),
  fn({ en: 'Cities 1 … n, `roads[i] = [a, b, length]`; 1 and n are connected. A path may use roads repeatedly; its score is the length of its shortest road. Return the smallest score of a path from 1 to n.', hi: 'Shehar 1 … n, `roads[i] = [a, b, length]`; 1 aur n jude hain. Path roads dobara le sakta hai; score = uski sabse chhoti road ki lambai. 1 se n tak ke path ka sabse chhota score return karo.', sig: 'smallest_road_score(n, roads)',
    sol: c`def smallest_road_score(n, roads):
    adj = [[] for _ in range(n + 1)]
    for a, b, length in roads:
        adj[a].append((b, length))
        adj[b].append((a, length))
    seen, stack, best = {1}, [1], float("inf")
    while stack:                               # every road of the component can be visited on the way
        for v, length in adj[stack.pop()]:
            best = min(best, length)
            if v not in seen:
                seen.add(v)
                stack.append(v)
    return best`, gen: '(lambda n: (n, [[R.randint(1, i - 1), i, R.randint(1, 50)] for i in range(2, n + 1) if i == n or R.random() < 0.8] + [[1, n, 40]]))(R.randint(2, 7))', ex: ['smallest_road_score(5, [[1, 2, 3], [1, 3, 1], [4, 5, 40], [1, 5, 40]]) == 1', 'smallest_road_score(2, [[1, 2, 3], [1, 2, 40]]) == 3'] }),
  prog({ en: '**Teams for a trip.** Read n and p, then p lines with two persons (0 … n − 1) from the same country. Print the number of ways to choose two persons from **different** countries.', hi: '**Trip ki teams.** n aur p padho, phir p lines mein ek hi desh ke do log (0 … n − 1). **Alag** deshon ke do log chunne ke tareekon ki ginti print karo.',
    sol: c`n, m = map(int, input().split())
adj = [[] for _ in range(n)]
for _ in range(m):
    u, v = map(int, input().split())
    adj[u].append(v)
    adj[v].append(u)
seen, ways, before = [False] * n, 0, 0
for start in range(n):
    if not seen[start]:
        seen[start], size, stack = True, 0, [start]
        while stack:
            size += 1
            for v in adj[stack.pop()]:
                if not seen[v]:
                    seen[v] = True
                    stack.append(v)
        ways += size * before
        before += size
print(ways)`, inputs: ['6 3\n0 3\n3 5\n1 4', '3 0'], gen: '(lambda g: f"{g[0]} {len(g[1])}\\n" + "".join(f"{u} {v}\\n" for u, v in g[1]))(rand_graph(R, m=R.randint(0, 6)))' }),

  h('Practice: more with DFS', 'Practice: DFS se aur'),
  fn({ en: 'Do n vertices with these undirected edges form a tree?', hi: 'Kya n vertices in undirected edges ke saath tree banate hain?', sig: 'forms_tree(n, edges)',
    sol: c`def forms_tree(n, edges):
    if len(edges) != n - 1:
        return False                          # a tree has exactly n - 1 edges
    adj = [[] for _ in range(n)]
    for u, v in edges:
        adj[u].append(v)
        adj[v].append(u)
    seen, stack = {0}, [0]
    while stack:
        for v in adj[stack.pop()]:
            if v not in seen:
                seen.add(v)
                stack.append(v)
    return len(seen) == n                     # connected with n - 1 edges: no cycle possible`, ref: c`def forms_tree(n, edges):
    g = list(range(n))
    for u, v in edges:
        if g[u] == g[v]:
            return False
        a, b = g[u], g[v]
        g = [a if x == b else x for x in g]
    return len(set(g)) == 1`, gen: '(lambda n: rand_graph(R, n=n, m=R.choice([n - 1, n - 1, n, max(n - 2, 0)]), connected=R.random() < 0.6))(R.randint(1, 7))', ex: ['forms_tree(6, [[0, 2], [2, 3], [2, 5], [4, 5], [1, 2]]) is True', 'forms_tree(4, [[2, 3], [0, 3]]) is False'] }),
  fn({ en: 'n cities joined like a tree by one-way roads `[a, b]` (a → b). How many roads must be turned round so that every city can reach city 0?', hi: 'n shehar tree ki tarah one-way roads `[a, b]` (a → b) se jude. Kitni roads palatni hongi taaki har shehar se 0 tak pahunch sakein?', sig: 'roads_to_turn(n, roads)',
    sol: c`def roads_to_turn(n, roads):
    adj = [[] for _ in range(n)]
    for a, b in roads:
        adj[a].append((b, 1))                 # walking away from 0 along the arrow: wrong direction
        adj[b].append((a, 0))
    seen, stack, wrong = {0}, [0], 0
    while stack:
        for v, cost in adj[stack.pop()]:
            if v not in seen:
                seen.add(v)
                wrong += cost
                stack.append(v)
    return wrong`, ref: c`def roads_to_turn(n, roads):
    done, wrong, left = {0}, 0, [tuple(r) for r in roads]
    while left:
        for r in left:
            a, b = r
            if a in done or b in done:
                wrong += a in done
                done |= {a, b}
                left.remove(r)
                break
    return wrong`, gen: '(lambda n: (n, [R.sample([R.randrange(i), i], 2) for i in range(1, n)]))(R.randint(2, 8))', ex: ['roads_to_turn(6, [[1, 0], [0, 2], [3, 1], [4, 0], [1, 5]]) == 2', 'roads_to_turn(4, [[1, 0], [0, 2], [3, 1]]) == 1'] }),
  fn({ en: '**Party without quarrels.** Vertices are guests, an edge means that two can\'t stand each other. Return a list of guests without such a pair to which **nobody else can be added** (a *maximal independent set*, not necessarily the largest one) in O(n + m). Any correct answer is accepted.', hi: '**Bina jhagde ki party.** Vertices mehmaan hain, edge matlab do ek doosre ko jhel nahi sakte. Aise mehmaanon ki list return karo jisme aisa koi pair na ho aur jisme **koi aur joda na ja sake** (*maximal independent set*, zaroori nahi sabse bada) O(n + m) mein. Koi bhi sahi jawab chalega.', sig: 'peaceful_guests(n, edges)', mode: 'lambda g, w, a: isinstance(g, list) and len(set(g)) == len(g) and all(0 <= u < a[0] for u in g) and not any(u in g and v in g for u, v in a[1]) and all(u in g or any((u == x and y in g) or (u == y and x in g) for x, y in a[1]) for u in range(a[0]))',
    sol: c`def peaceful_guests(n, edges):
    adj = [[] for _ in range(n)]
    for u, v in edges:
        adj[u].append(v)
        adj[v].append(u)
    blocked, chosen = [False] * n, []
    for u in range(n):
        if not blocked[u]:                    # nobody chosen so far quarrels with u
            chosen.append(u)
            for v in adj[u]:
                blocked[v] = True
    return chosen`, gen: UG(), ex: ['len(peaceful_guests(3, [[0, 1], [1, 2], [0, 2]])) == 1'] }),
);

function UG() { return 'rand_graph(R)'; }
