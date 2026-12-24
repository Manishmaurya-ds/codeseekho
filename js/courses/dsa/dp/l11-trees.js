// DSA › Dynamic programming › 11. DP on trees and DAGs. Original lesson for CodeSeekho.
import { c, p, h, tip, warn, ex, quiz, mcq, out, fn, prog, lesson } from '../kit.js';

const TREE = c`(lambda n: (n, [(R.randint(0, i - 1), i) for i in range(1, n)]))`;

export default lesson('dp-trees', 'DP on trees and DAGs', 'Trees aur DAGs par DP',
  p(`A company party: everybody has a "fun value", but nobody should come together with his **direct boss** (nobody has fun next to the boss). Who should be invited?

The company is a tree. Look at one person v and everything below v. For the rest of the company only one thing matters: **does v come or not?** So two numbers per person:

- \`yes[v]\`: the best sum in the subtree of v, if v comes = fun[v] + sum of \`no[child]\`
- \`no[v]\`: … if v doesn't come = sum of \`max(yes[child], no[child])\` (each child may come or not)

The order: children first, then the parent. So a tree is a perfect place for DP: the subtrees are the subproblems, and they never overlap.`,
    `Company party: har ek ki ek "fun value" hai, par koi apne **direct boss** ke saath na aaye (boss ke paas mazaa nahi). Kise bulayein?

Company ek tree hai. Ek insaan v aur uske neeche sab ko dekho. Baaki company ke liye bas ek baat matter karti hai: **v aata hai ya nahi?** To har insaan ke do numbers:

- \`yes[v]\`: v ke subtree ka sabse achha jod, agar v aaye = fun[v] + saare \`no[bachcha]\` ka jod
- \`no[v]\`: … agar v na aaye = \`max(yes[bachcha], no[bachcha])\` ka jod (har bachcha aa sakta hai ya nahi)

Kram: pehle bachche, phir parent. Isliye tree DP ke liye perfect hai: subtrees hi subproblems hain, aur kabhi overlap nahi karte.`),
  h('The pattern without recursion', 'Bina recursion ka pattern'),
  ex('The party', 'Party', c`fun = [5, 6, 4, 3, 8, 7, 1]
boss = [None, 0, 0, 1, 1, 2, 5]          # boss[v]; 0 is the head of the company
n = len(fun)
children = [[] for _ in range(n)]
for v in range(1, n):
    children[boss[v]].append(v)

order = [0]                               # parents before children
for v in order:
    order.extend(children[v])

yes, no = fun[:], [0] * n
for v in reversed(order):                 # children before parents
    for ch in children[v]:
        yes[v] += no[ch]
        no[v] += max(yes[ch], no[ch])
    print(f"person {v}: comes {yes[v]:>2}, stays at home {no[v]:>2}")
print("best party:", max(yes[0], no[0]))

guests, stack = [], [(0, True)]
while stack:
    v, allowed = stack.pop()
    comes = allowed and yes[v] > no[v]
    if comes:
        guests.append(v)
    stack.extend((ch, not comes) for ch in children[v])
print("guests:", sorted(guests))`,
    `- \`order\` grows while we loop over it: a BFS in two lines. Backwards it gives every child before its parent, without recursion, so a chain of 100 000 people is no problem.
- The guest list goes from the root down: if v comes, his children may not.`,
    `- \`order\` loop ke dauraan badhta hai: do lines mein BFS. Ulta chalne par har bachcha apne parent se pehle, bina recursion, to 100 000 logon ki chain bhi theek.
- Guest list root se neeche: v aata hai to uske bachche nahi aa sakte.`),
  h('An answer for every root: rerooting', 'Har root ka jawab: rerooting'),
  p(`Often the question is asked for **every** vertex as root ("for each town: the sum of all distances"). A new DP for each root would cost O(n²). Better, two passes:

1. **Upwards** (children → parent): \`down[v]\`, the answer for the subtree of v.
2. **Downwards** (parent → child): \`up[v]\`, the answer for everything **outside** the subtree of v. It is computed from \`up[parent]\` and the \`down\` values of the **brothers**.

For "all brothers except v" you can subtract (sums), divide (dangerous modulo a number), keep the two largest (maxima), or use **prefix and suffix** results, which always works.`,
    `Aksar sawaal **har** vertex ko root maan kar poocha jaata hai ("har sheher ke liye: saare distances ka jod"). Har root ke liye naya DP O(n²) hoga. Behtar, do passes:

1. **Upar** (bachche → parent): \`down[v]\`, v ke subtree ka jawab.
2. **Neeche** (parent → bachcha): \`up[v]\`, v ke subtree ke **bahar** sab ka jawab. Ye \`up[parent]\` aur **bhaiyon** ke \`down\` se nikalta hai.

"v ke alaawa saare bhai" ke liye ghatao (sums), bhaag do (modulo mein khatarnak), do sabse bade rakho (max), ya **prefix aur suffix** results lo, jo hamesha chalta hai.`),
  h('DAGs', 'DAGs'),
  p(`A directed graph without cycles has a topological order, and that is an order for DP: \`best[v]\` from all \`best[u]\` with an edge u → v. In truth **every** DP is a walk through a DAG: the cells are the nodes, "needs" are the arrows. That is why a DP with a cycle in its recurrence never works.`,
    `Bina cycle ke directed graph ka topological order hota hai, aur wahi DP ka kram hai: \`best[v]\` un saare \`best[u]\` se jinka u → v edge ho. Sach mein **har** DP ek DAG par chalna hai: cells nodes hain, "zaroorat" teer. Isiliye recurrence mein cycle wala DP kabhi nahi chalta.`),
  warn(`Trees given as edge lists have no direction. Always remember the parent (\`if nb != parent\`), otherwise you run back and forth for ever.`,
    `Edge list wale trees mein direction nahi hoti. Hamesha parent yaad rakho (\`if nb != parent\`), warna hamesha aage-peeche ghoomte rahoge.`),
  quiz(
    mcq('A chain of three people 0 – 1 – 2 (0 is the head) with fun 4, 5, 3. The best party?', 'Teen logon ki chain 0 – 1 – 2 (0 head), fun 4, 5, 3. Sabse achhi party?', ['7', '5', '9', '12'], 0, '0 and 2 come together: 4 + 3.', '0 aur 2 saath aate hain: 4 + 3.'),
    mcq('Why do we go through `order` backwards?', '`order` ko ulta kyun chalte hain?', [['So that the children are finished before the parent', 'Taaki bachche parent se pehle taiyaar hon'], ['It is faster', 'Tez hai'], ['Because the root has number 0', 'Kyunki root ka number 0 hai']], 0, 'A parent needs the values of the children.', 'Parent ko bachchon ki values chahiye.'),
    mcq('In rerooting: what is up[v]?', 'Rerooting mein up[v] kya hai?', [['The answer for everything outside the subtree of v', 'v ke subtree ke bahar sab ka jawab'], ['The number of the parent', 'Parent ka number'], ['The depth of v', 'v ki depth']], 0, 'down[v] and up[v] together see the whole tree.', 'down[v] aur up[v] saath mein poora tree dekhte hain.'),
  ),

  h('Practice: two states per vertex', 'Practice: har vertex ki do states'),
  fn({ en: '**The party with guest list.** `boss[v]` (−1 for the head; numbers in any order), `fun[v]` (may be negative). Nobody comes together with his direct boss; the party may be empty. Return `(sum, guests)` with a sorted list; any best list is accepted.', hi: '**Guest list wali party.** `boss[v]` (head ka −1; numbers kisi bhi kram mein), `fun[v]` (negative ho sakta hai). Koi direct boss ke saath nahi; party khaali ho sakti hai. `(jod, guests)` return karo, list sorted; koi bhi sabse achhi list chalegi.', sig: 'plan_party(boss, fun)', mode: 'lambda g, w, a: g[0] == w[0] and g[1] == sorted(set(g[1])) and all(0 <= v < len(a[0]) for v in g[1]) and sum(a[1][v] for v in g[1]) == w[0] and all(a[0][v] not in g[1] for v in g[1])',
    sol: c`def plan_party(boss, fun):
    n = len(boss)
    children = [[] for _ in range(n)]
    for v, b in enumerate(boss):
        if b >= 0:
            children[b].append(v)
    order = [boss.index(-1)]
    for v in order:
        order.extend(children[v])
    yes, no = fun[:], [0] * n
    for v in reversed(order):
        for ch in children[v]:
            yes[v] += no[ch]
            no[v] += max(yes[ch], no[ch])
    guests = set()
    for v in order:
        if boss[v] not in guests and yes[v] > no[v]:
            guests.add(v)
    return max(yes[order[0]], no[order[0]]), sorted(guests)`, ref: c`def plan_party(boss, fun):
    n = len(boss)
    b = (0, [])
    for m in range(1 << n):
        g = [v for v in range(n) if m >> v & 1]
        if all(boss[v] not in g for v in g):
            b = max(b, (sum(fun[v] for v in g), g))
    return b`, gen: '(lambda n: (lambda q: ([-1 if q[v] == 0 else q.index(R.randint(0, q[v] - 1)) for v in range(n)], rand_list(R, n, -3, 9)))(R.sample(range(n), n)))(R.randint(1, 9))', ex: ['plan_party([-1, 0, 1], [4, 5, 3]) == (7, [0, 2])'] }),
  prog({ en: '**Black and white.** Read n, then n − 1 edges (1 … n) of a tree. Count the ways to paint every vertex black or white with no two **black** neighbours; print it modulo 10⁹ + 7.', hi: '**Kaala aur safed.** n, phir tree ke n − 1 edges (1 … n) padho. Har vertex ko kaala ya safed rangne ke tareeke gino, koi do **kaale** padosi nahi; modulo 10⁹ + 7 print karo.',
    sol: c`n = int(input())
nb = [[] for _ in range(n + 1)]
for _ in range(n - 1):
    a, b = map(int, input().split())
    nb[a].append(b)
    nb[b].append(a)
order, parent = [1], [0] * (n + 1)
for v in order:
    for w in nb[v]:
        if w != parent[v]:
            parent[w] = v
            order.append(w)
MOD = 10 ** 9 + 7
black, white = [1] * (n + 1), [1] * (n + 1)
for v in reversed(order[1:]):
    u = parent[v]
    black[u] = black[u] * white[v] % MOD
    white[u] = white[u] * (black[v] + white[v]) % MOD
print((black[1] + white[1]) % MOD)`, inputs: ['4\n1 2\n2 3\n3 4', '1', '3\n1 3\n2 3'], gen: '(lambda n: f"{n}\\n" + "\\n".join(f"{R.randint(1, i - 1)} {i}" for i in range(2, n + 1)))(R.randint(1, 30))' }),
  fn({ en: '`edges[v] = [parent, weight]` (root 0 has [−1, −1]). Choose edges, no two with a common vertex, with the largest sum of weights (weights may be negative; choosing none gives 0). Return the sum.', hi: '`edges[v] = [parent, weight]` (root 0 ka [−1, −1]). Edges chuno, koi do ek vertex share na karein, weights ka jod sabse bada (negative ho sakte hain; kuch na chunna = 0). Jod return karo.', sig: 'best_tree_matching(edges)', one: true,
    sol: c`def best_tree_matching(edges):
    n = len(edges)
    children = [[] for _ in range(n)]
    for v in range(1, n):
        children[edges[v][0]].append(v)
    order = [0]
    for v in order:
        order.extend(children[v])
    free, best = [0] * n, [0] * n               # v has no edge to a child / the best of all
    for v in reversed(order):
        free[v] = sum(best[ch] for ch in children[v])
        gain = max((edges[ch][1] + free[ch] - best[ch] for ch in children[v]), default=0)
        best[v] = free[v] + max(0, gain)
    return best[0]`, ref: c`def best_tree_matching(edges):
    E = [(v, u, w) for v, (u, w) in enumerate(edges) if v]
    b = 0
    for m in range(1 << len(E)):
        q = [e for i, e in enumerate(E) if m >> i & 1]
        ends = [x for a, y, _ in q for x in (a, y)]
        if len(ends) == len(set(ends)):
            b = max(b, sum(w for _, _, w in q))
    return b`, gen: '[[-1, -1]] + [[R.randint(0, i - 1), R.randint(-5, 12)] for i in range(1, R.randint(1, 9))]', ex: ['best_tree_matching([[-1, -1], [0, 8], [1, -3], [1, 1], [0, 11]]) == 12', 'best_tree_matching([[-1, -1], [0, 7], [0, 9]]) == 9'] }),
  fn({ en: '**A watchman at every road** (minimum vertex cover). Choose as few vertices as possible so that every edge has at least one chosen end. Return the number.', hi: '**Har sadak par chowkidar** (minimum vertex cover). Kam se kam vertices chuno ki har edge ka kam se kam ek sira chuna ho. Ginti return karo.', sig: 'fewest_watchmen(n, edges)',
    sol: c`def fewest_watchmen(n, edges):
    nb = [[] for _ in range(n)]
    for a, b in edges:
        nb[a].append(b)
        nb[b].append(a)
    order, parent = [0], [-1] * n
    for v in order:
        for w in nb[v]:
            if w != parent[v]:
                parent[w] = v
                order.append(w)
    there, away = [1] * n, [0] * n
    for v in reversed(order[1:]):
        u = parent[v]
        there[u] += min(there[v], away[v])
        away[u] += there[v]                       # u is not chosen: then v must be
    return min(there[0], away[0])`, ref: c`def fewest_watchmen(n, edges):
    return min(m.bit_count() for m in range(1 << n) if all(m >> a & 1 or m >> b & 1 for a, b in edges))`, gen: `${TREE}(R.randint(1, 10))`, ex: ['fewest_watchmen(4, [(0, 1), (0, 2), (0, 3)]) == 1', 'fewest_watchmen(1, []) == 0'] }),
  fn({ en: '**Cheap guards.** A guard in v costs `cost[v]` and watches v and all neighbours. Every vertex must be watched. Return the smallest total cost. Three states: v has a guard; v is watched by a child; v is not watched yet (the parent must do it).', hi: '**Saste guards.** v par guard ka kharcha `cost[v]`, wo v aur saare padosi dekhta hai. Har vertex dekha jaana chahiye. Sabse kam kul kharcha return karo. Teen states: v par guard; v ko koi bachcha dekhta hai; v abhi nahi dekha (parent ko karna hoga).', sig: 'cheapest_guards(n, edges, cost)',
    sol: c`def cheapest_guards(n, edges, cost):
    nb = [[] for _ in range(n)]
    for a, b in edges:
        nb[a].append(b)
        nb[b].append(a)
    order, parent = [0], [-1] * n
    for v in order:
        for w in nb[v]:
            if w != parent[v]:
                parent[w] = v
                order.append(w)
    INF = float("inf")
    guard, seen, open_ = cost[:], [INF] * n, [0] * n
    for v in reversed(order[1:]):
        u = parent[v]
        guard[u] += min(guard[v], seen[v], open_[v])
        # u without a guard: v must be all right on its own; one child with a guard makes u "seen"
        seen[u] = min(seen[u] + min(guard[v], seen[v]), open_[u] + guard[v])
        open_[u] += seen[v]
    return min(guard[0], seen[0])`, ref: c`def cheapest_guards(n, edges, cost):
    near = [1 << v for v in range(n)]
    for a, b in edges:
        near[a] |= 1 << b
        near[b] |= 1 << a
    return min(sum(cost[v] for v in range(n) if m >> v & 1) for m in range(1 << n) if all(m & near[v] for v in range(n)))`, gen: `(lambda t: (t[0], t[1], rand_list(R, t[0], 1, 9)))(${TREE}(R.randint(1, 9)))`, ex: ['cheapest_guards(3, [(0, 1), (1, 2)], [1, 5, 1]) == 2', 'cheapest_guards(3, [(0, 1), (1, 2)], [4, 5, 4]) == 5'] }),
  fn({ en: 'Tree with root 0 and values > 0. You may take the values of vertices (they become 0), but on every way from the root to a leaf at least one value must stay > 0. Return the most you can take.', hi: 'Root 0 aur values > 0 wala tree. Vertices ki values le sakte ho (wo 0 ho jaati hain), par root se har leaf tak ke raaste par kam se kam ek value > 0 bachni chahiye. Zyada se zyada kitna le sakte ho?', sig: 'take_values(edges, values)',
    sol: c`def take_values(edges, values):
    n = len(values)
    nb = [[] for _ in range(n)]
    for a, b in edges:
        nb[a].append(b)
        nb[b].append(a)
    order, parent = [0], [-1] * n
    for v in order:
        for w in nb[v]:
            if w != parent[v]:
                parent[w] = v
                order.append(w)
    below = [0] * n                             # what must stay in the parts below
    for v in reversed(order):
        leaf = len(nb[v]) == 1 and v != 0 or n == 1
        stay = values[v] if leaf else min(values[v], below[v])
        if v:
            below[parent[v]] += stay
        else:
            return sum(values) - stay`, ref: c`def take_values(edges, values):
    n = len(values)
    nb = [set() for _ in range(n)]
    for a, b in edges:
        nb[a].add(b)
        nb[b].add(a)
    ways = []
    def go(v, u, m):
        m |= 1 << v
        k = [w for w in nb[v] if w != u]
        if not k:
            ways.append(m)
        for w in k:
            go(w, v, m)
    go(0, -1, 0)
    return max(sum(values[v] for v in range(n) if not m >> v & 1) for m in range(1 << n) if all(m & w for w in ways))`, gen: `(lambda t: (t[1], rand_list(R, t[0], 1, 12)))(${TREE}(R.randint(2, 9)))`, ex: ['take_values([(0, 1), (0, 2), (2, 3)], [10, 6, 8, 10]) == 24', 'take_values([(0, 1), (1, 2)], [3, 3, 6]) == 9'] }),

  h('Practice: numbers of a subtree', 'Practice: subtree ke numbers'),
  fn({ en: '**All distances.** Return the sum of the distances of all pairs of vertices. One idea is enough: how many pairs use this edge?', hi: '**Saare distances.** Vertices ke saare pairs ke distances ka jod return karo. Ek hi idea kaafi: is edge ko kitne pairs use karte hain?', sig: 'sum_all_distances(n, edges)',
    sol: c`def sum_all_distances(n, edges):
    nb = [[] for _ in range(n)]
    for a, b in edges:
        nb[a].append(b)
        nb[b].append(a)
    order, parent = [0], [-1] * n
    for v in order:
        for w in nb[v]:
            if w != parent[v]:
                parent[w] = v
                order.append(w)
    size, total = [1] * n, 0
    for v in reversed(order[1:]):
        size[parent[v]] += size[v]
        total += size[v] * (n - size[v])
    return total`, ref: c`def sum_all_distances(n, edges):
    nb = [[] for _ in range(n)]
    for a, b in edges:
        nb[a].append(b)
        nb[b].append(a)
    t = 0
    for s in range(n):
        d, q = {s: 0}, [s]
        for v in q:
            for w in nb[v]:
                if w not in d:
                    d[w] = d[v] + 1
                    q.append(w)
        t += sum(d.values())
    return t // 2`, gen: `${TREE}(R.randint(1, 15))`, ex: ['sum_all_distances(3, [(0, 1), (1, 2)]) == 4', 'sum_all_distances(4, [(0, 1), (0, 2), (0, 3)]) == 9'] }),
  fn({ en: '**Pairs at distance k.** Count the pairs of vertices whose distance is exactly k (k ≤ 50). `at[v][d]`: vertices at depth d below v.', hi: '**Distance k ke pairs.** Vertices ke wo pairs gino jinka distance theek k ho (k ≤ 50). `at[v][d]`: v ke neeche depth d ke vertices.', sig: 'pairs_at_distance(n, edges, k)',
    sol: c`def pairs_at_distance(n, edges, k):
    nb = [[] for _ in range(n)]
    for a, b in edges:
        nb[a].append(b)
        nb[b].append(a)
    order, parent = [0], [-1] * n
    for v in order:
        for w in nb[v]:
            if w != parent[v]:
                parent[w] = v
                order.append(w)
    at = [[1] + [0] * k for _ in range(n)]
    total = 0
    for v in reversed(order[1:]):
        u = parent[v]
        for d in range(k):                              # d below v, k - 1 - d on the other side of u
            total += at[v][d] * at[u][k - 1 - d]
        for d in range(k):
            at[u][d + 1] += at[v][d]
        at[v] = None                                    # not needed any more: saves memory
    return total`, ref: c`def pairs_at_distance(n, edges, k):
    nb = [[] for _ in range(n)]
    for a, b in edges:
        nb[a].append(b)
        nb[b].append(a)
    t = 0
    for s in range(n):
        d, q = {s: 0}, [s]
        for v in q:
            for w in nb[v]:
                if w not in d:
                    d[w] = d[v] + 1
                    q.append(w)
        t += list(d.values()).count(k)
    return t // 2`, gen: `(*${TREE}(R.randint(1, 15)), R.randint(1, 5))`, ex: ['pairs_at_distance(5, [(0, 1), (1, 2), (2, 3), (1, 4)], 2) == 4'] }),
  fn({ en: 'Tree with root 0 and `cost`. On v lie: 1 coin if its subtree has fewer than 3 vertices; otherwise the largest product of three costs in the subtree, or 0 if that is negative. Return the list.', hi: 'Root 0 aur `cost` wala tree. v par: subtree mein 3 se kam vertices to 1 coin; warna subtree ke teen costs ka sabse bada product, ya wo negative ho to 0. List return karo.', sig: 'place_coins(edges, cost)',
    sol: c`def place_coins(edges, cost):
    n = len(cost)
    nb = [[] for _ in range(n)]
    for a, b in edges:
        nb[a].append(b)
        nb[b].append(a)
    order, parent = [0], [-1] * n
    for v in order:
        for w in nb[v]:
            if w != parent[v]:
                parent[w] = v
                order.append(w)
    keep, size, coins = [[x] for x in cost], [1] * n, [1] * n
    for v in reversed(order):
        a = sorted(keep[v])
        if size[v] >= 3:
            coins[v] = max(0, a[-1] * a[-2] * a[-3], a[0] * a[1] * a[-1])
        if len(a) > 5:
            a = a[:2] + a[-3:]                           # only the 2 smallest and 3 largest can matter
        if v:
            keep[parent[v]] += a
            size[parent[v]] += size[v]
    return coins`, ref: c`def place_coins(edges, cost):
    from itertools import combinations
    n = len(cost)
    nb = [[] for _ in range(n)]
    for a, b in edges:
        nb[a].append(b)
        nb[b].append(a)
    r = [0] * n
    def go(v, u):
        s = [cost[v]]
        for w in nb[v]:
            if w != u:
                s += go(w, v)
        r[v] = 1 if len(s) < 3 else max(0, max(a * b * c for a, b, c in combinations(s, 3)))
        return s
    go(0, -1)
    return r`, gen: `(lambda t: (t[1], rand_list(R, t[0], -9, 9)))(${TREE}(R.randint(2, 12)))`, ex: ['place_coins([(0, 1), (1, 2), (2, 3)], [0, -5, 8, 1]) == [0, 0, 1, 1]', 'place_coins([(0, 1)], [-4, -2]) == [1, 1]'] }),
  fn({ en: '`parent[v]` (root 0: −1) and `s[v]`: the letter on the edge to the parent. Count the pairs u < v such that the letters on the way between them can be **rearranged** to a palindrome. Bit mask from the root!', hi: '`parent[v]` (root 0: −1) aur `s[v]`: parent wale edge ka letter. Wo pairs u < v gino jinke beech ke letters **reorder** karke palindrome ban sakein. Root se bit mask!', sig: 'shuffled_palindrome_paths(parent, s)',
    sol: c`from collections import Counter

def shuffled_palindrome_paths(parent, s):
    n = len(parent)
    children = [[] for _ in range(n)]
    for v in range(1, n):
        children[parent[v]].append(v)
    mask, order = [0] * n, [0]                       # which letters occur an odd number of times from the root
    for v in order:
        for w in children[v]:
            mask[w] = mask[v] ^ 1 << ord(s[w]) - 97
            order.append(w)
    seen, total = Counter(), 0
    for m in mask:                                   # the common part cancels itself out: m ^ m2
        total += seen[m] + sum(seen[m ^ 1 << b] for b in range(26))
        seen[m] += 1
    return total`, ref: c`def shuffled_palindrome_paths(parent, s):
    from collections import Counter
    n = len(parent)
    def up(v):
        r = []
        while v:
            r.append(v)
            v = parent[v]
        return r
    t = 0
    for u in range(n):
        for v in range(u + 1, n):
            e = set(up(u)) ^ set(up(v))
            t += sum(k % 2 for k in Counter(s[x] for x in e).values()) <= 1
    return t`, gen: '(lambda n: ([-1] + [R.randint(0, i - 1) for i in range(1, n)], rand_str(R, n, "abc")))(R.randint(1, 12))', ex: ['shuffled_palindrome_paths([-1, 0, 0, 1, 1, 4, 0, 1, 4, 4], \'acbccbacbb\') == 36', 'shuffled_palindrome_paths([-1, 0, 1, 2, 1], \'baaba\') == 9'] }),
  fn({ en: 'Tree with root 0 (`parent[0] = −1`) and **different** values ≥ 1. For every vertex return the smallest number ≥ 1 that is missing in its subtree. Only the vertices above the value 1 get something other than 1.', hi: 'Root 0 (`parent[0] = −1`) aur **alag** values ≥ 1 wala tree. Har vertex ke liye subtree mein gayab sabse chhota number ≥ 1 return karo. Sirf value 1 ke upar wale vertices ka jawab 1 se alag hota hai.', sig: 'missing_values(parent, nums)',
    sol: c`def missing_values(parent, nums):
    n = len(nums)
    answer = [1] * n
    if 1 not in nums:
        return answer
    children = [[] for _ in range(n)]
    for v in range(1, n):
        children[parent[v]].append(v)
    seen, missing, done = set(), 1, [False] * n
    v = nums.index(1)
    while v != -1:
        stack = [v]
        while stack:                                     # add what is new in the subtree of v
            u = stack.pop()
            if not done[u]:
                done[u] = True
                seen.add(nums[u])
                stack.extend(children[u])
        while missing in seen:
            missing += 1
        answer[v] = missing
        v = parent[v]
    return answer`, ref: c`def missing_values(parent, nums):
    n = len(nums)
    s = [{x} for x in nums]
    for v in range(n):
        u = parent[v]
        while u != -1:
            s[u].add(nums[v])
            u = parent[u]
    return [next(k for k in range(1, n + 2) if k not in q) for q in s]`, gen: '(lambda n: ([-1] + [R.randint(0, i - 1) for i in range(1, n)], R.sample(range(1, n + 3), n)))(R.randint(1, 12))', ex: ['missing_values([-1, 0, 0, 2, 1], [5, 7, 3, 4, 2]) == [1, 1, 1, 1, 1]', 'missing_values([-1, 0, 1], [3, 1, 2]) == [4, 3, 1]'] }),
  fn({ en: '**Pick k courses** (tree knapsack). `parent[v]`: the course that must be taken before v (−1: none); `value[v]` ≥ 0. Take exactly k courses so that every chosen one has its parent chosen too. Return the largest total value.', hi: '**k courses chuno** (tree knapsack). `parent[v]`: v se pehle lena zaroori course (−1: koi nahi); `value[v]` ≥ 0. Theek k courses lo, har chune hue ka parent bhi chuna ho. Sabse bada kul value return karo.', sig: 'pick_courses(parent, value, k)',
    sol: c`def pick_courses(parent, value, k):
    n = len(parent)
    children = [[] for _ in range(n + 1)]                 # n: an artificial root
    for v, u in enumerate(parent):
        children[u if u >= 0 else n].append(v)
    order = [n]
    for v in order:
        order.extend(children[v])
    best = [None] * (n + 1)
    for v in reversed(order):
        row = [0]                                         # row[j]: j courses below v
        for ch in children[v]:
            other = best[ch]
            new = [float("-inf")] * min(k + 1, len(row) + len(other) - 1)
            for i, a in enumerate(row):
                for j, b in enumerate(other):
                    if i + j < len(new):
                        new[i + j] = max(new[i + j], a + b)
            row = new
        best[v] = row if v == n else [0] + [value[v] + x for x in row][:k]
    return best[n][k]`, ref: c`def pick_courses(parent, value, k):
    from itertools import combinations
    return max(sum(value[v] for v in q) for q in combinations(range(len(parent)), k) if all(parent[v] in q or parent[v] == -1 for v in q))`, gen: '(lambda n: ([R.randint(-1, i - 1) for i in range(n)], rand_list(R, n, 0, 12), R.randint(0, n)))(R.randint(1, 9))', ex: ['pick_courses([-1, 0, 0, 1, -1], [2, 1, 4, 9, 3], 3) == 12'] }),
  fn({ en: 'Root 0, `coins`. Collect from the root down; at v either get coins[v] − k, or get coins[v] // 2, but then **all** coins in its subtree are halved (rounded down). Return the most points. After 14 halvings everything is 0 (coins ≤ 10⁴).', hi: 'Root 0, `coins`. Root se neeche collect karo; v par ya to coins[v] − k lo, ya coins[v] // 2, par tab uske subtree ke **saare** coins aadhe (neeche round). Sabse zyada points return karo. 14 baar aadha karne par sab 0 (coins ≤ 10⁴).', sig: 'collect_points(edges, coins, k)',
    sol: c`def collect_points(edges, coins, k):
    n = len(coins)
    nb = [[] for _ in range(n)]
    for a, b in edges:
        nb[a].append(b)
        nb[b].append(a)
    order, parent = [0], [-1] * n
    for v in order:
        for w in nb[v]:
            if w != parent[v]:
                parent[w] = v
                order.append(w)
    H = 15
    below = [[0] * (H + 1) for _ in range(n)]          # below[v][h]: sum over the children after h halvings
    for v in reversed(order):
        best = [max((coins[v] >> h) - k + below[v][h], (coins[v] >> h + 1) + below[v][h + 1]) for h in range(H)] + [0]
        if v == 0:
            return best[0]
        for h in range(H + 1):
            below[parent[v]][h] += best[h]`, ref: c`def collect_points(edges, coins, k):
    n = len(coins)
    nb = [[] for _ in range(n)]
    for a, b in edges:
        nb[a].append(b)
        nb[b].append(a)
    def go(v, u, h):
        c = coins[v] >> h
        ch = [w for w in nb[v] if w != u]
        return max(c - k + sum(go(w, v, h) for w in ch), c // 2 + sum(go(w, v, h + 1) for w in ch))
    return go(0, -1, 0)`, gen: `(lambda t: (t[1], rand_list(R, t[0], 0, 40), R.randint(0, 12)))(${TREE}(R.randint(2, 7)))`, ex: ['collect_points([(0, 1), (0, 2), (2, 3)], [1, 34, 39, 17], 7) == 63', 'collect_points([(0, 1)], [16, 21], 12) == 14'] }),
  fn({ en: '`prev[v]`: room that must be built directly connected before v (prev[0] = −1). Rooms are built one after the other, each after its prev. Count the possible orders mod 10⁹ + 7: n! divided by the product of all subtree sizes.', hi: '`prev[v]`: v se pehle bana hona zaroori room (prev[0] = −1). Rooms ek ke baad ek bante hain, har ek apne prev ke baad. Mumkin kram mod 10⁹ + 7 gino: n! bhaag saare subtree sizes ka product.', sig: 'room_orders(prev)', one: true,
    sol: c`def room_orders(prev):
    MOD, n = 10 ** 9 + 7, len(prev)
    children = [[] for _ in range(n)]
    for v in range(1, n):
        children[prev[v]].append(v)
    order = [0]
    for v in order:
        order.extend(children[v])
    size, top, bottom = [1] * n, 1, 1
    for v in reversed(order):
        if v:
            size[prev[v]] += size[v]
        bottom = bottom * size[v] % MOD
    for i in range(2, n + 1):
        top = top * i % MOD
    return top * pow(bottom, -1, MOD) % MOD`, ref: c`def room_orders(prev):
    from functools import lru_cache
    n = len(prev)
    @lru_cache(None)
    def go(m):
        if m == (1 << n) - 1:
            return 1
        return sum(go(m | 1 << v) for v in range(n) if not m >> v & 1 and (v == 0 or m >> prev[v] & 1))
    return go(0) % (10 ** 9 + 7)`, gen: '(lambda n: [-1] + [R.randint(0, i - 1) for i in range(1, n)])(R.randint(1, 9))', ex: ['room_orders([-1, 0, 0, 0, 3, 1, 2, 5, 1]) == 1260', 'room_orders([-1, 0, 1, 0, 0, 4, 4]) == 120'] }),

  h('Practice: every vertex as root', 'Practice: har vertex root'),
  fn({ en: 'A mark spreads from vertex i to its neighbours: an **odd** vertex is reached 1 second after its neighbour, an **even** one 2 seconds after. For every i as start return the time until all are marked. Keep the two largest values below each vertex.', hi: 'Mark vertex i se padosiyon mein failta hai: **odd** vertex padosi ke 1 second baad, **even** 2 second baad. Har i ko start maan kar sabke mark hone ka time return karo. Har vertex ke neeche do sabse badi values rakho.', sig: 'marking_times(edges)', one: true,
    sol: c`def marking_times(edges):
    n = len(edges) + 1
    nb = [[] for _ in range(n)]
    for a, b in edges:
        nb[a].append(b)
        nb[b].append(a)
    wait = [1 if v % 2 else 2 for v in range(n)]
    order, parent = [0], [-1] * n
    for v in order:
        for w in nb[v]:
            if w != parent[v]:
                parent[w] = v
                order.append(w)
    first, second = [0] * n, [0] * n                       # the two longest times through different neighbours
    def put(v, t):
        if t > first[v]:
            first[v], second[v] = t, first[v]
        elif t > second[v]:
            second[v] = t
    for v in reversed(order[1:]):
        put(parent[v], first[v] + wait[v])
    for v in order[1:]:
        u = parent[v]
        rest = second[u] if first[u] == first[v] + wait[v] else first[u]      # u without the part through v
        put(v, rest + wait[u])
    return first`, ref: c`def marking_times(edges):
    n = len(edges) + 1
    nb = [[] for _ in range(n)]
    for a, b in edges:
        nb[a].append(b)
        nb[b].append(a)
    def go(v, u):
        return max([go(w, v) + (1 if w % 2 else 2) for w in nb[v] if w != u], default=0)
    return [go(v, -1) for v in range(n)]`, gen: `${TREE}(R.randint(1, 12))[1]`, ex: ['marking_times([(0, 1), (0, 2), (1, 3), (2, 4)]) == [4, 6, 4, 7, 6]', 'marking_times([(0, 1), (1, 2)]) == [3, 2, 3]'] }),
  fn({ en: '**One black island through v.** Paint some vertices black so that the black ones are connected. For every vertex v: the number of such paintings in which v is black, modulo m (**any** m, so dividing is not allowed). Prefix and suffix products over the children!', hi: '**v se guzarta ek kaala tapu.** Kuch vertices kaale rango taaki kaale wale connected hon. Har vertex v ke liye: aisi paintings jinme v kaala hai, modulo m (**koi bhi** m, to bhaag mana hai). Bachchon par prefix aur suffix products!', sig: 'islands_through(n, edges, m)',
    sol: c`def islands_through(n, edges, m):
    nb = [[] for _ in range(n)]
    for a, b in edges:
        nb[a].append(b)
        nb[b].append(a)
    order, parent = [0], [-1] * n
    for v in order:
        for w in nb[v]:
            if w != parent[v]:
                parent[w] = v
                order.append(w)
    down = [1 % m] * n                              # v black, connected part inside the subtree of v
    for v in reversed(order[1:]):
        down[parent[v]] = down[parent[v]] * (down[v] + 1) % m
    up = [1 % m] * n                                # factor from above: (island through the parent without v) + 1
    for v in order:
        kids = [w for w in nb[v] if w != parent[v]]
        after = [1 % m] * (len(kids) + 1)
        for i in range(len(kids) - 1, -1, -1):
            after[i] = after[i + 1] * (down[kids[i]] + 1) % m
        before = up[v]
        for i, w in enumerate(kids):
            up[w] = (before * after[i + 1] + 1) % m
            before = before * (down[w] + 1) % m
    return [down[v] * up[v] % m for v in range(n)]`, ref: c`def islands_through(n, edges, m):
    r = [0] * n
    for s in range(1, 1 << n):
        k = s.bit_count()
        if sum(s >> a & 1 and s >> b & 1 for a, b in edges) == k - 1:
            for v in range(n):
                r[v] += s >> v & 1
    return [x % m for x in r]`, gen: `(*${TREE}(R.randint(1, 9)), R.choice([2, 6, 10, 100, 997]))`, ex: ['islands_through(3, [(0, 1), (1, 2)], 100) == [3, 4, 3]'] }),
  fn({ en: '`coins[v]` is 0 or 1. You start at any vertex, collect in one place all coins within distance 2, or walk along an edge. Return the smallest number of edges to collect all and be back at the start. Peel off: first leaves without coins, then two layers.', hi: '`coins[v]` 0 ya 1. Kisi bhi vertex se shuru, ek jagah se distance 2 tak ke saare coins lo, ya edge par chalo. Sab lekar shuruaat par lautne ke kam se kam edges return karo. Chheelo: pehle bina coin ke leaves, phir do layers.', sig: 'coin_walk(coins, edges)',
    sol: c`def coin_walk(coins, edges):
    n = len(coins)
    nb = [set() for _ in range(n)]
    for a, b in edges:
        nb[a].add(b)
        nb[b].add(a)
    left = n - 1

    def cut(v):                                       # remove a leaf, return its neighbour
        nonlocal left
        u = nb[v].pop()
        nb[u].discard(v)
        left -= 1
        return u

    stack = [v for v in range(n) if len(nb[v]) == 1 and not coins[v]]
    while stack:
        v = stack.pop()
        if len(nb[v]) == 1:
            u = cut(v)
            if len(nb[u]) == 1 and not coins[u]:
                stack.append(u)
    for _ in range(2):
        for v in [v for v in range(n) if len(nb[v]) == 1]:
            if nb[v]:
                cut(v)
    return 2 * left`, ref: c`def coin_walk(coins, edges):
    n = len(coins)
    nb = [[] for _ in range(n)]
    for a, b in edges:
        nb[a].append(b)
        nb[b].append(a)
    near = []
    for s in range(n):
        d, q = {s: 0}, [s]
        for v in q:
            for w in nb[v]:
                if w not in d and d[v] < 2:
                    d[w] = d[v] + 1
                    q.append(w)
        near.append(set(d))
    b = None
    for m in range(1, 1 << n):
        part = [v for v in range(n) if m >> v & 1]
        if sum(x in part and y in part for x, y in edges) != len(part) - 1:
            continue
        got = set().union(*(near[v] for v in part))
        if all(v in got for v in range(n) if coins[v]):
            b = 2 * len(part) - 2 if b is None else min(b, 2 * len(part) - 2)
    return b`, gen: `(lambda t: ([R.choice([0, 0, 1]) for _ in range(t[0])], t[1]))(${TREE}(R.randint(1, 10)))`, ex: ['coin_walk([1, 0, 0, 1, 1, 0, 1], [(0, 1), (1, 2), (2, 3), (3, 4), (3, 5), (0, 6)]) == 2', 'coin_walk([0, 0, 0], [(0, 1), (0, 2)]) == 0'] }),

  h('Practice: DAGs and random walks', 'Practice: DAGs aur random walks'),
  fn({ en: '**Rich colouring** (contest style). A tree with the vertices 0 … n − 1 and k colours. Any two vertices at distance **1 or 2** must have different colours. Return the number of colourings, modulo 10⁹ + 7. (Go down from the root: how many colours are left for the children of v if v and its parent already have theirs?)', hi: '**Ameer rangai** (contest style). Tree, vertices 0 … n − 1, k rang. **1 ya 2** ki doori wale koi bhi do vertices alag rang ke hone chahiye. Rangaiyon ki ginti modulo 10⁹ + 7 return karo. (Root se neeche jaao: v aur uske parent ke rang tay hain to v ke bachchon ke liye kitne rang bache?)', sig: 'rich_colourings(n, edges, k)',
    sol: c`def rich_colourings(n, edges, k):
    MOD = 10 ** 9 + 7
    near = [0] * n
    for a, b in edges:
        near[a] += 1
        near[b] += 1
    ways = k % MOD                                     # the root
    for v in range(n):
        children = near[v] - (v != 0)                  # one neighbour is the parent
        taken = 1 if v == 0 else 2                     # colour of v (and of its parent)
        for i in range(children):
            ways = ways * max(0, k - taken - i) % MOD  # brothers must differ, too
    return ways`, ref: c`def rich_colourings(n, edges, k):
    from itertools import product
    near = [set() for _ in range(n)]
    for a, b in edges:
        near[a].add(b)
        near[b].add(a)
    bad = {(u, v) for u in range(n) for v in near[u]} | {(u, w) for v in range(n) for u in near[v] for w in near[v] if u != w}
    return sum(all(c[u] != c[v] for u, v in bad) for c in product(range(k), repeat=n))`, gen: '(lambda n: (n, [(R.randrange(i), i) for i in range(1, n)], R.randint(1, 4)))(R.randint(1, 6))', ex: ['rich_colourings(3, [(0, 1), (1, 2)], 3) == 6', 'rich_colourings(4, [(0, 1), (0, 2), (0, 3)], 3) == 0', 'rich_colourings(1, [], 5) == 5'] }),
  fn({ en: 'Tree with vertices 1 … n. Every second a frog jumps from its vertex to an unvisited neighbour (equally likely); if there is none, it stays for ever. It starts at 1. Return the chance that it is on `target` after exactly t seconds.', hi: '1 … n vertices ka tree. Har second mendhak kisi an-dekhe padosi par koodta hai (barabar chance); koi na ho to hamesha wahin. 1 se shuru. Theek t second baad `target` par hone ki chance return karo.', sig: 'frog_chance(n, edges, t, target)', mode: 'float',
    sol: c`def frog_chance(n, edges, t, target):
    nb = [[] for _ in range(n + 1)]
    for a, b in edges:
        nb[a].append(b)
        nb[b].append(a)
    level = {1: 1.0}
    seen = {1}
    for _ in range(t):
        new = {}
        for v, q in level.items():
            free = [w for w in nb[v] if w not in seen]
            if not free:
                new[v] = q                             # stays there
            for w in free:
                new[w] = q / len(free)
        seen |= new.keys()
        level = new
    return level.get(target, 0.0)`, ref: c`def frog_chance(n, edges, t, target):
    nb = [[] for _ in range(n + 1)]
    for a, b in edges:
        nb[a].append(b)
        nb[b].append(a)
    def go(v, u, left, q):
        k = [w for w in nb[v] if w != u]
        if left == 0 or not k:
            return q if v == target else 0.0
        return sum(go(w, v, left - 1, q / len(k)) for w in k)
    return go(1, 0, t, 1.0)`, gen: '(lambda n: (n, [(R.randint(1, i - 1), i) for i in range(2, n + 1)], R.randint(1, 5), R.randint(1, n)))(R.randint(1, 10))', cases: '[(5, [(1, 2), (1, 3), (1, 4), (1, 5)], 4, 5), (3, [(1, 2), (1, 3)], 4, 1)]' }),
  prog({ en: '**One lamp per part.** Read n, then n values 0/1 (1 = lamp in this vertex), then n − 1 edges (1 … n) of a tree. Count the ways to delete some edges so that every remaining part contains **exactly one** lamp, modulo 10⁹ + 7. Two numbers per vertex: its part has a lamp already, or not yet.', hi: '**Har hisse mein ek lamp.** n, phir n values 0/1 (1 = is vertex mein lamp), phir tree ke n − 1 edges (1 … n) padho. Kuch edges delete karne ke tareeke gino taaki har bache hisse mein **theek ek** lamp ho, modulo 10⁹ + 7. Har vertex ke do numbers: uske hisse mein lamp hai, ya abhi nahi.',
    sol: c`n = int(input())
lamp = list(map(int, input().split()))
near = [[] for _ in range(n)]
for _ in range(n - 1):
    a, b = map(int, input().split())
    near[a - 1].append(b - 1)
    near[b - 1].append(a - 1)
order, parent = [0], [-1] * n
for v in order:
    for w in near[v]:
        if w != parent[v]:
            parent[w] = v
            order.append(w)
MOD = 10 ** 9 + 7
one, none = lamp[:], [1 - x for x in lamp]         # ways: the part of v has one lamp / no lamp yet
for v in reversed(order[1:]):
    u = parent[v]
    # delete the edge: then the part of v must have its lamp; or keep it
    one[u] = (one[u] * (one[v] + none[v]) + none[u] * one[v]) % MOD
    none[u] = none[u] * (one[v] + none[v]) % MOD
print(one[0])`, inputs: ['4\n1 0 1 0\n1 2\n2 3\n3 4', '1\n0', '5\n1 0 0 0 1\n1 2\n2 3\n3 4\n4 5'], gen: '(lambda n: f"{n}\\n" + " ".join(str(int(R.random() < .4)) for _ in range(n)) + "".join(f"\\n{R.randint(1, i - 1)} {i}" for i in range(2, n + 1)))(R.randint(1, 14))' }),
);
