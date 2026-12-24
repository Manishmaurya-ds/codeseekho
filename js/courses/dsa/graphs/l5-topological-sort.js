// DSA › Graphs › 5. DAGs and topological sorting. Original lesson for CodeSeekho.
import { c, p, h, tip, warn, ex, quiz, mcq, fn, prog, lesson } from '../kit.js';

// a random DAG on shuffled numbers: (n, edges)
const DAG = (nmax = 7, extra = '') => `(lambda g, q: (g[0], [[q[u], q[v]${extra}] for u, v in g[1]]))(*(lambda g: (g, R.sample(range(g[0]), g[0])))(rand_graph(R, nmax=${nmax})))`;
const TOPO_OK = 'isinstance(g, list) and sorted(g) == list(range(a[0])) and all(g.index(u) < g.index(v) for u, v, *_ in a[1])';

export default lesson('topological-sort', 'What comes first? Topological sorting', 'Pehle kya? Topological sorting',
  p(`Socks before shoes. Shirt before tie, tie before jacket. Trousers before shoes and before the belt. In which order can you get dressed? There are many right answers, but some orders are wrong.

Such "A must come before B" rules form a **directed graph** with an edge A → B. An order of all vertices in which every edge points **forward** is called a **topological order**.

When does one exist? If the rules contain a circle (A before B, B before C, C before A), nobody can begin: impossible. Without a directed cycle there is always one. A directed graph without cycles is called a **DAG** (*directed acyclic graph*).

You meet DAGs everywhere: courses with prerequisites, cells of a spreadsheet, installing packages, build systems, the steps of a machine-learning pipeline, tasks of a project.`,
    `Joote se pehle moze. Tie se pehle shirt, jacket se pehle tie. Joote aur belt se pehle pant. Kis kram mein kapde pehen sakte ho? Kai sahi jawab hain, par kuch kram galat hain.

Aise "A, B se pehle" niyam **directed graph** banate hain, edge A → B. Saare vertices ka aisa kram jisme har edge **aage** ki taraf ho, **topological order** kehlata hai.

Kab hota hai? Niyamon mein circle ho (A, B se pehle; B, C se pehle; C, A se pehle) to koi shuru hi nahi kar sakta: asambhav. Directed cycle na ho to hamesha hota hai. Bina cycle ka directed graph **DAG** (*directed acyclic graph*) kehlata hai.

DAGs har jagah hain: prerequisites wale courses, spreadsheet ki cells, packages install karna, build systems, machine-learning pipeline ke steps, project ke tasks.`),
  h('Method 1: take what is free (Kahn)', 'Tareeka 1: jo free ho use lo (Kahn)'),
  ex('Getting dressed', 'Kapde pehenna', c`from collections import deque

rules = [("shirt", "tie"), ("tie", "jacket"), ("trousers", "shoes"), ("trousers", "belt"),
         ("belt", "jacket"), ("socks", "shoes")]
after, waiting = {}, {}                          # vertex -> successors;  vertex -> open conditions
for a, b in rules:
    after.setdefault(a, []).append(b)
    after.setdefault(b, [])
    waiting[b] = waiting.get(b, 0) + 1
    waiting.setdefault(a, 0)

free = deque(v for v in after if waiting[v] == 0)
order = []
while free:
    v = free.popleft()                           # nothing must come before v any more
    order.append(v)
    for w in after[v]:
        waiting[w] -= 1                          # one condition of w is fulfilled
        if waiting[w] == 0:
            free.append(w)
print(order)
print("complete:", len(order) == len(after))`,
    `- \`waiting[v]\` is the in-degree: how many things must still be done before v. Vertices with 0 are free.
- Taking v out is like deleting it together with its arrows. Its successors may become free.
- If the list ends up shorter than the number of vertices, the rest waits for each other in a circle: **there is a cycle**. So this is a cycle test at the same time.
- Each vertex and each edge once: O(n + m). With a **heap** instead of the queue you get the alphabetically smallest order.`,
    `- \`waiting[v]\` in-degree hai: v se pehle abhi kitni cheezein karni hain. 0 wale free hain.
- v ko nikaalna matlab use uske teeron ke saath mita dena. Uske baad wale free ho sakte hain.
- List vertices ki ginti se chhoti reh jaye to baaki circle mein ek doosre ka intezaar kar rahe hain: **cycle hai**. To ye saath mein cycle test bhi hai.
- Har vertex aur har edge ek baar: O(n + m). Queue ke bajaye **heap** lo to alphabet mein sabse chhota order milta hai.`),
  h('Method 2: DFS, then reverse', 'Tareeka 2: DFS, phir ulta'),
  p(`Run DFS and write down each vertex when you **leave** it. At this moment everything that must come after it has been written down already. So the list, read **backwards**, is a topological order.

Why? Take an edge u → v. When DFS looks at it, v is either finished (written already) or new (then it is finished before u). The third case, v is still open, would be a back edge, that is a cycle, and there is none in a DAG. So v is always written before u.`,
    `DFS chalao aur har vertex ko **nikalte waqt** likho. Us pal tak jo kuch uske baad aana chahiye wo sab likha ja chuka hai. To list **ulti** padho: topological order.

Kyun? Edge u → v lo. DFS jab ise dekhta hai, v ya to khatam hai (likha ja chuka) ya naya (tab wo u se pehle khatam hoga). Teesra case, v abhi khula, back edge hota yaani cycle, aur DAG mein wo hai hi nahi. To v hamesha u se pehle likha jaata hai.`),
  h('Why DAGs are pleasant', 'DAGs aaram ke kyun hain'),
  p(`In topological order everything that v depends on is finished when v's turn comes. So you can compute values **along the order**, each from its predecessors, in O(n + m):

- the **longest path** (in general graphs extremely hard, in a DAG easy!),
- the number of paths from s to t,
- the earliest end of each task, if tasks run in parallel,
- shortest paths, even with negative weights.

This is dynamic programming on a graph. Remember it: whenever a problem has a direction in which nothing ever comes back, there is a DAG behind it.`,
    `Topological order mein v ki baari aane tak wo sab ho chuka hota hai jis par v nirbhar hai. To values **order ke saath-saath** nikaal sakte ho, har ek apne predecessors se, O(n + m) mein:

- **longest path** (aam graphs mein bahut mushkil, DAG mein aasaan!),
- s se t tak paths ki ginti,
- parallel tasks mein har task ka sabse jaldi ant,
- shortest paths, negative weights ke saath bhi.

Ye graph par dynamic programming hai. Yaad rakho: jab bhi problem mein aisi direction ho jisse kuch wapas nahi aata, peeche DAG hai.`),
  tip(`Reading a problem: "before", "depends on", "requires", "prerequisite", "larger than" (as a rule between things) → draw an arrow for each rule and think of topological sorting. Be careful with the direction: \`[a, b]\` = "a needs b" is the arrow **b → a**.`,
    `Problem padhte waqt: "se pehle", "par nirbhar", "chahiye", "prerequisite", "se bada" (cheezon ke beech niyam) → har niyam ka teer banao aur topological sorting socho. Direction par dhyaan: \`[a, b]\` = "a ko b chahiye" ka teer **b → a** hai.`),
  warn(`A topological order is usually **not unique**. Don't compare your order with a friend's; check that every arrow points forward. It is unique exactly if at every moment only one vertex is free.`,
    `Topological order aam taur par **ek hi nahi** hota. Apna order dost ke order se compare mat karo; jaancho ki har teer aage ho. Wo tabhi ek hi hai jab har pal sirf ek vertex free ho.`),

  quiz(
    mcq('Edges: 1→3, 2→3, 3→4, 2→5, 4→5. Which is NOT a topological order?', 'Edges: 1→3, 2→3, 3→4, 2→5, 4→5. Kaunsa topological order NAHI hai?', ['1 3 2 4 5', '1 2 3 4 5', '2 1 3 4 5'], 0, '2 must stand before 3.', '2 ko 3 se pehle hona chahiye.'),
    mcq('Courses: M1 (none), M2 needs M1, S1 (none), S2 needs S1 and M2, P needs M1. Which can be the very last?', 'Courses: M1 (kuch nahi), M2 ko M1, S1 (kuch nahi), S2 ko S1 aur M2, P ko M1. Sabse aakhir mein kaun ho sakta hai?', [['S2 or P', 'S2 ya P'], ['only S2', 'sirf S2'], ['M2 or P', 'M2 ya P'], ['any of them', 'koi bhi']], 0, 'The last one must have no arrow going out.', 'Aakhri wale se koi teer nahi nikalna chahiye.'),
    mcq('How many topological orders has a DAG with n vertices and no edges?', 'n vertices aur bina edge wale DAG ke kitne topological orders?', ['n!', '1', 'n', '2ⁿ'], 0, 'Every order is fine.', 'Har order theek hai.'),
    mcq('Pictures of the algorithm show small numbers next to the vertices that fall step by step. What are they?', 'Algorithm ki tasveeron mein vertices ke paas chhote numbers kadam-kadam ghatte hain. Wo kya hain?', [['The remaining in-degrees: how many predecessors are not done yet', 'Bachi hui in-degrees: kitne predecessors abhi baaki'], ['Distances from the start', 'Start se distances'], ['Weights of the edges', 'Edges ke weights']], 0, 'A vertex with 0 can be numbered next.', '0 wala vertex agla number pa sakta hai.'),
  ),

  h('Practice: finding an order', 'Practice: order dhoondhna'),
  fn({ en: 'Return a topological order of the vertices 0 … n − 1, or `[]` if there is a cycle. Every correct order is accepted.', hi: 'Vertices 0 … n − 1 ka ek topological order return karo, cycle ho to `[]`. Har sahi order chalega.', sig: 'topo_order(n, edges)', mode: `lambda g, w, a: g == [] if w == [] else ${TOPO_OK}`,
    sol: c`from collections import deque

def topo_order(n, edges):
    after, waiting = [[] for _ in range(n)], [0] * n
    for u, v in edges:
        after[u].append(v)
        waiting[v] += 1
    free = deque(v for v in range(n) if waiting[v] == 0)
    order = []
    while free:
        u = free.popleft()
        order.append(u)
        for v in after[u]:
            waiting[v] -= 1
            if waiting[v] == 0:
                free.append(v)
    return order if len(order) == n else []`, gen: `R.choice([${DAG()}, rand_graph(R, directed=True, nmax=5)])`, ex: ['topo_order(3, [[2, 1], [1, 0]]) == [2, 1, 0]', 'topo_order(2, [[0, 1], [1, 0]]) == []'] }),
  fn({ en: 'The same with **DFS**: write each vertex when leaving it, reverse at the end. The graph is a DAG. You may assume a small depth.', hi: 'Wahi **DFS** se: har vertex nikalte waqt likho, ant mein ulta karo. Graph DAG hai. Depth kam maan sakte ho.', sig: 'topo_by_dfs(n, edges)', mode: `lambda g, w, a: ${TOPO_OK}`, forbid: ['deque'],
    sol: c`def topo_by_dfs(n, edges):
    after = [[] for _ in range(n)]
    for u, v in edges:
        after[u].append(v)
    seen, order = [False] * n, []

    def visit(u):
        seen[u] = True
        for v in after[u]:
            if not seen[v]:
                visit(v)
        order.append(u)                 # everything behind u is already in the list

    for u in range(n):
        if not seen[u]:
            visit(u)
    return order[::-1]`, gen: DAG(), ex: ['topo_by_dfs(3, [[2, 1], [1, 0]]) == [2, 1, 0]'] }),
  fn({ en: 'Return the **smallest** topological order (compare like words: first number as small as possible, then the second, …), or `[]` if there is a cycle.', hi: '**Sabse chhota** topological order return karo (shabdon ki tarah compare: pehla number jitna chhota ho sake, phir doosra, …), cycle ho to `[]`.', sig: 'smallest_topo_order(n, edges)',
    sol: c`import heapq

def smallest_topo_order(n, edges):
    after, waiting = [[] for _ in range(n)], [0] * n
    for u, v in edges:
        after[u].append(v)
        waiting[v] += 1
    free = [v for v in range(n) if waiting[v] == 0]      # sorted, so it is a heap already
    order = []
    while free:
        u = heapq.heappop(free)
        order.append(u)
        for v in after[u]:
            waiting[v] -= 1
            if waiting[v] == 0:
                heapq.heappush(free, v)
    return order if len(order) == n else []`, ref: c`def smallest_topo_order(n, edges):
    order, left = [], set(range(n))
    while left:
        free = [v for v in left if not any(w == v and u in left for u, w in edges)]
        if not free:
            return []
        order.append(min(free))
        left.remove(min(free))
    return order`, gen: `R.choice([${DAG()}, ${DAG()}, rand_graph(R, directed=True, nmax=4)])`, ex: ['smallest_topo_order(4, [[3, 0], [2, 1]]) == [2, 1, 3, 0]'] }),
  fn({ en: 'n courses; `[a, b]` means: b must be done before a. Can all courses be finished?', hi: 'n courses; `[a, b]` matlab: a se pehle b karna hoga. Kya saare courses pure ho sakte hain?', sig: 'can_finish_all(n, needs)',
    sol: c`def can_finish_all(n, needs):
    after, waiting = [[] for _ in range(n)], [0] * n
    for a, b in needs:
        after[b].append(a)
        waiting[a] += 1
    free = [v for v in range(n) if waiting[v] == 0]
    for b in free:                          # the list grows while we walk through it
        for a in after[b]:
            waiting[a] -= 1
            if waiting[a] == 0:
                free.append(a)
    return len(free) == n`, gen: 'rand_graph(R, directed=True, m=R.randint(0, 6))', ex: ['can_finish_all(5, [[4, 2], [1, 4], [1, 3], [3, 4], [1, 2]]) is True', 'can_finish_all(2, [[0, 1], [1, 0]]) is False'] }),
  fn({ en: 'As before (`[a, b]`: b before a), but return an order in which all courses can be taken, or `[]`. Any correct order is accepted.', hi: 'Pehle jaisa (`[a, b]`: b, a se pehle), par saare courses ka ek sahi order ya `[]` return karo. Koi bhi sahi order chalega.', sig: 'course_order(n, needs)', mode: 'lambda g, w, a: g == [] if w == [] else isinstance(g, list) and sorted(g) == list(range(a[0])) and all(g.index(y) < g.index(x) for x, y in a[1])',
    sol: c`def course_order(n, needs):
    after, waiting = [[] for _ in range(n)], [0] * n
    for a, b in needs:
        after[b].append(a)
        waiting[a] += 1
    order = [v for v in range(n) if waiting[v] == 0]
    for b in order:
        for a in after[b]:
            waiting[a] -= 1
            if waiting[a] == 0:
                order.append(a)
    return order if len(order) == n else []`, gen: `R.choice([${DAG()}, rand_graph(R, directed=True, nmax=4)])`, cases: '[(4, [[2, 3], [3, 1], [2, 1], [1, 0]]), (5, [[1, 3]])]' }),
  prog({ en: '**Study plan.** Each input line has the form `course: needed courses…` (names separated by spaces; maybe none after the colon). Every course has its own line. Print the alphabetically smallest possible order in one line, or `IMPOSSIBLE`. Read until the input ends.', hi: '**Study plan.** Har input line `course: zaroori courses…` (naam space se alag; colon ke baad kuch na bhi ho). Har course ki apni line hai. Alphabet mein sabse chhota mumkin order ek line mein print karo, ya `IMPOSSIBLE`. Input khatam hone tak padho.',
    sol: c`import heapq
import sys

after, waiting = {}, {}
for line in sys.stdin:
    if not line.strip():
        continue
    name, needs = line.split(":")
    needs = needs.split()
    waiting[name] = len(needs)
    for x in needs:
        after.setdefault(x, []).append(name)
free = [v for v in waiting if waiting[v] == 0]
heapq.heapify(free)
order = []
while free:
    v = heapq.heappop(free)
    order.append(v)
    for w in after.get(v, []):
        waiting[w] -= 1
        if waiting[w] == 0:
            heapq.heappush(free, w)
print(*order if len(order) == len(waiting) else ["IMPOSSIBLE"])`, inputs: ['HI20: HI10\nHI10:\nFR10:\nFR30: HI20 FR20\nFR20: FR10\nLIT: FR30 HI10', 'A: B\nB: A'], gen: '(lambda n, q: "\\n".join(f"{q[v]}: " + " ".join(q[u] for u in R.sample(range(v), R.randint(0, min(v, 2)))) for v in R.sample(range(n), n)))(*(lambda n: (n, R.sample("ABCDEFGH", n)))(R.randint(1, 7)))' }),
  fn({ en: '`words` is sorted by the unknown alphabet of another planet. Return its letters (all that occur) in a possible order as a string, or `""` if the list is contradictory. Any correct order is accepted. (Compare neighbours; the first different letter gives a rule. A word before its own beginning is a contradiction.)', hi: '`words` kisi doosre planet ki anjaani alphabet se sorted hai. Uske letters (jo aate hain) ek mumkin order mein string ke roop mein return karo, list galat ho to `""`. Koi bhi sahi order chalega. (Padosi compare karo; pehla alag letter niyam deta hai. Shabd apni hi shuruaat se pehle ho to galat.)', sig: 'alien_letters(words)', one: true, mode: 'lambda g, w, a: g == "" if w == "" else isinstance(g, str) and sorted(g) == sorted(set("".join(a[0]))) and a[0] == sorted(a[0], key=lambda x: [g.index(ch) for ch in x])',
    sol: c`def alien_letters(words):
    after = {ch: set() for w in words for ch in w}
    for a, b in zip(words, words[1:]):
        for x, y in zip(a, b):
            if x != y:
                after[x].add(y)
                break
        else:
            if len(a) > len(b):
                return ""
    waiting = {ch: 0 for ch in after}
    for x in after:
        for y in after[x]:
            waiting[y] += 1
    order = [ch for ch in waiting if waiting[ch] == 0]
    for x in order:
        for y in after[x]:
            waiting[y] -= 1
            if waiting[y] == 0:
                order.append(y)
    return "".join(order) if len(order) == len(after) else ""`, ref: c`def alien_letters(words):
    from itertools import permutations
    for q in permutations(sorted(set("".join(words)))):
        if words == sorted(words, key=lambda x: [q.index(ch) for ch in x]):
            return "".join(q)
    return ""`, gen: 'R.choice([sorted, sorted, sorted, list])([rand_str(R, R.randint(1, 3), "abcd") for _ in range(R.randint(1, 6))]) if R.random() < 0.4 else (lambda q: sorted([rand_str(R, R.randint(1, 3), "abcd") for _ in range(R.randint(1, 6))], key=lambda w: [q.index(ch) for ch in w]))(R.sample("abcd", 4))', cases: '[[\'c\', \'cdb\', \'bcb\', \'bbc\', \'bda\', \'dca\'], [\'aba\', \'ad\', \'cbb\']]' }),
  fn({ en: '`nums` is a permutation of 1 … n, `parts` are subsequences of it. Do the parts leave **only one** possible order, namely `nums`? (That is so exactly if every two neighbours of `nums` are neighbours in some part.)', hi: '`nums` 1 … n ka permutation hai, `parts` uske subsequences. Kya parts se **sirf ek** order mumkin hai, yaani `nums`? (Ye tabhi hai jab `nums` ke har do padosi kisi part mein padosi hon.)', sig: 'only_one_order(nums, parts)',
    sol: c`def only_one_order(nums, parts):
    rules = {(a, b) for q in parts for a, b in zip(q, q[1:])}
    return all(pair in rules for pair in zip(nums, nums[1:])) and (len(nums) > 1 or any(parts))`, ref: c`def only_one_order(nums, parts):
    from itertools import permutations
    ok = [q for q in permutations(nums) if all(q.index(a) < q.index(b) for s in parts for a, b in zip(s, s[1:]))]
    return len(ok) == 1`, gen: '(lambda q: (q, [[x for x in q if R.random() < 0.7] or q[:1] for _ in range(R.randint(1, 4))]))((lambda n: R.sample(range(1, n + 1), n))(R.randint(1, 5)))', ex: ['only_one_order([4, 1, 5, 3, 2], [[4, 1, 5, 3], [1, 3, 2]]) is True', 'only_one_order([1, 2, 3], [[3], [3]]) is False'] }),
  fn({ en: 'Count the topological orders of a DAG with n ≤ 15 vertices. Idea: number of ways for a **set** of vertices that are already placed; the next one must have all its predecessors in the set.', hi: 'n ≤ 15 vertices wale DAG ke topological orders gino. Idea: pehle se rakhe vertices ke **set** ke tareeke; agle vertex ke saare predecessors set mein hone chahiye.', sig: 'count_topo_orders(n, edges)',
    sol: c`def count_topo_orders(n, edges):
    before = [0] * n                             # predecessors as bit masks
    for u, v in edges:
        before[v] |= 1 << u
    ways = [0] * (1 << n)
    ways[0] = 1
    for done in range(1 << n):
        if ways[done]:
            for v in range(n):
                if not done >> v & 1 and before[v] & done == before[v]:
                    ways[done | 1 << v] += ways[done]
    return ways[-1]`, ref: c`def count_topo_orders(n, edges):
    from itertools import permutations
    return sum(all(q.index(u) < q.index(v) for u, v in edges) for q in permutations(range(n)))`, gen: DAG(6), ex: ['count_topo_orders(4, [[0, 1], [2, 3]]) == 6', 'count_topo_orders(3, []) == 6'] }),
  fn({ en: '**Can the vertices be numbered so that exactly all pairs (i, j) with i < j are edges?** Decide it for a DAG in O(n + m) or O(n²).', hi: '**Kya vertices ko aise number de sakte hain ki theek saare pairs (i, j), i < j, edges hon?** DAG ke liye O(n + m) ya O(n²) mein batao.', sig: 'is_complete_order(n, edges)',
    sol: c`def is_complete_order(n, edges):
    out = [0] * n
    for u, _ in edges:
        out[u] += 1
    return sorted(out) == list(range(n))          # the first one beats all, the next all but one, ...`, ref: c`def is_complete_order(n, edges):
    from itertools import permutations
    e = {tuple(x) for x in edges}
    return any(e == {(q[i], q[j]) for i in range(n) for j in range(i + 1, n)} for q in permutations(range(n)))`, gen: `R.choice([${DAG(5)}, (lambda n: (lambda q: (n, [[q[i], q[j]] for i in range(n) for j in range(i + 1, n)]))(R.sample(range(n), n)))(R.randint(1, 5))])`, ex: ['is_complete_order(3, [[2, 0], [2, 1], [1, 0]]) == True', 'is_complete_order(3, [[0, 1], [1, 2]]) == False'] }),

  h('Practice: values along the order', 'Practice: order ke saath values'),
  fn({ en: '**The way to the most gold.** Corridors are one-way edges `[u, v, gold]`, and there is no way to walk in a circle. Return the largest amount of gold on a way from `s` to `t`, or -1 if t can\'t be reached.', hi: '**Sabse zyada sone ka raasta.** Corridors one-way edges `[u, v, gold]` hain, aur circle mein chalna mumkin nahi. `s` se `t` tak ke raaste par zyada se zyada sona return karo, t tak na pahunche to -1.', sig: 'most_gold(n, corridors, s, t)',
    sol: c`def most_gold(n, corridors, s, t):
    after, waiting = [[] for _ in range(n)], [0] * n
    for u, v, g in corridors:
        after[u].append((v, g))
        waiting[v] += 1
    best = [-1] * n                                # -1: can't be reached from s
    best[s] = 0
    order = [v for v in range(n) if waiting[v] == 0]
    for u in order:
        for v, g in after[u]:
            if best[u] >= 0:
                best[v] = max(best[v], best[u] + g)
            waiting[v] -= 1
            if waiting[v] == 0:
                order.append(v)
    return best[t]`, ref: c`def most_gold(n, corridors, s, t):
    def go(u):
        if u == t:
            return 0
        v = [g + go(w) for x, w, g in corridors if x == u]
        return max(v, default=-10 ** 9)
    r = go(s)
    return r if r >= 0 else -1`, gen: `(lambda g: (*g, R.randrange(g[0]), R.randrange(g[0])))(${DAG(7, ', R.randint(1, 9)')})`, ex: ['most_gold(4, [[0, 1, 5], [1, 3, 1], [0, 2, 2], [2, 3, 9], [1, 2, 4]], 0, 3) == 18', 'most_gold(2, [[1, 0, 3]], 0, 1) == -1'] }),
  fn({ en: 'Return a **longest directed path** (number of edges) of a DAG as a list of vertices. Any longest path is accepted. (n ≥ 1)', hi: 'DAG ka ek **longest directed path** (edges ki ginti) vertices ki list ke roop mein return karo. Koi bhi longest path chalega. (n ≥ 1)', sig: 'longest_chain_path(n, edges)', mode: 'lambda g, w, a: isinstance(g, list) and len(g) == len(w) and all([u, v] in a[1] for u, v in zip(g, g[1:]))',
    sol: c`def longest_chain_path(n, edges):
    after, waiting = [[] for _ in range(n)], [0] * n
    for u, v in edges:
        after[u].append(v)
        waiting[v] += 1
    length, came = [0] * n, [-1] * n
    order = [v for v in range(n) if waiting[v] == 0]
    for u in order:
        for v in after[u]:
            if length[u] + 1 > length[v]:
                length[v], came[v] = length[u] + 1, u
            waiting[v] -= 1
            if waiting[v] == 0:
                order.append(v)
    v = max(range(n), key=length.__getitem__)
    path = []
    while v != -1:
        path.append(v)
        v = came[v]
    return path[::-1]`, gen: DAG(), ex: ['len(longest_chain_path(4, [[0, 1], [1, 3], [0, 2], [2, 3], [1, 2]])) == 4'] }),
  fn({ en: 'Count the different paths from s to t in a DAG (s = t: 1). The number may be huge, so counting them one by one is impossible.', hi: 'DAG mein s se t tak alag paths gino (s = t: 1). Ginti bahut badi ho sakti hai, ek-ek karke ginna asambhav.', sig: 'count_dag_paths(n, edges, s, t)',
    sol: c`def count_dag_paths(n, edges, s, t):
    after, waiting = [[] for _ in range(n)], [0] * n
    for u, v in edges:
        after[u].append(v)
        waiting[v] += 1
    ways = [0] * n
    ways[s] = 1
    order = [v for v in range(n) if waiting[v] == 0]
    for u in order:
        for v in after[u]:
            ways[v] += ways[u]
            waiting[v] -= 1
            if waiting[v] == 0:
                order.append(v)
    return ways[t]`, ref: c`def count_dag_paths(n, edges, s, t):
    if s == t:
        return 1
    return sum(count_dag_paths(n, edges, v, t) for u, v in edges if u == s)`, gen: `(lambda g: (*g, R.randrange(g[0]), R.randrange(g[0])))(${DAG()})`, big: '(301, [e for i in range(0, 300, 3) for e in ([i, i + 1], [i, i + 2], [i + 1, i + 3], [i + 2, i + 3])], 0, 300)', ex: ['count_dag_paths(4, [[0, 1], [0, 2], [1, 3], [2, 3]], 0, 3) == 2'] }),
  fn({ en: 'Courses 1 … n, `[a, b]`: a before b. In one semester you can take any number of courses whose prerequisites are done. Return the fewest semesters, or -1.', hi: 'Courses 1 … n, `[a, b]`: a, b se pehle. Ek semester mein kitne bhi courses le sakte ho jinke prerequisites ho chuke hon. Kam se kam semesters ya -1 return karo.', sig: 'fewest_semesters(n, rules)',
    sol: c`def fewest_semesters(n, rules):
    after, waiting = [[] for _ in range(n + 1)], [0] * (n + 1)
    for a, b in rules:
        after[a].append(b)
        waiting[b] += 1
    now, taken, semesters = [v for v in range(1, n + 1) if waiting[v] == 0], 0, 0
    while now:
        semesters += 1
        taken += len(now)
        following = []
        for a in now:
            for b in after[a]:
                waiting[b] -= 1
                if waiting[b] == 0:
                    following.append(b)
        now = following
    return semesters if taken == n else -1`, gen: `(lambda g: (g[0], [[u + 1, v + 1] for u, v in g[1]]))(R.choice([${DAG()}, rand_graph(R, directed=True, nmax=4)]))`, ex: ['fewest_semesters(4, [[1, 2], [2, 4], [2, 3], [3, 4], [1, 3]]) == 4', 'fewest_semesters(6, [[4, 3], [4, 6], [4, 5]]) == 2'] }),
  fn({ en: 'As before, but course i takes `time[i - 1]` months, and all possible courses run in parallel. Return the number of months until everything is finished (the graph is a DAG).', hi: 'Pehle jaisa, par course i `time[i - 1]` months leta hai, aur saare mumkin courses parallel chalte hain. Sab khatam hone tak ke months return karo (graph DAG hai).', sig: 'months_needed(n, rules, time)',
    sol: c`def months_needed(n, rules, time):
    after, waiting = [[] for _ in range(n + 1)], [0] * (n + 1)
    for a, b in rules:
        after[a].append(b)
        waiting[b] += 1
    end = [0] + time[:]                             # earliest end, if there were no conditions
    start = [0] * (n + 1)
    order = [v for v in range(1, n + 1) if waiting[v] == 0]
    for a in order:
        end[a] = start[a] + time[a - 1]
        for b in after[a]:
            start[b] = max(start[b], end[a])
            waiting[b] -= 1
            if waiting[b] == 0:
                order.append(b)
    return max(end)`, ref: c`def months_needed(n, rules, time):
    def end(v):
        return time[v - 1] + max((end(a) for a, b in rules if b == v), default=0)
    return max(end(v) for v in range(1, n + 1))`, gen: `(lambda g: (g[0], [[u + 1, v + 1] for u, v in g[1]], rand_list(R, g[0], 1, 9)))(${DAG(6)})`, ex: ['months_needed(5, [[4, 2], [4, 3], [1, 5]], [6, 7, 7, 4, 1]) == 11', 'months_needed(6, [], [3, 3, 4, 8, 5, 5]) == 8'] }),
  fn({ en: '`[a, b]`: a is a direct prerequisite of b (DAG). For each query `[u, v]`: is u a direct or indirect prerequisite of v?', hi: '`[a, b]`: a, b ka seedha prerequisite (DAG). Har query `[u, v]` ke liye: kya u, v ka seedha ya ghum kar prerequisite hai?', sig: 'is_prerequisite(n, rules, queries)',
    sol: c`def is_prerequisite(n, rules, queries):
    after, waiting = [[] for _ in range(n)], [0] * n
    for a, b in rules:
        after[a].append(b)
        waiting[b] += 1
    before = [set() for _ in range(n)]
    order = [v for v in range(n) if waiting[v] == 0]
    for a in order:
        for b in after[a]:
            before[b] |= before[a] | {a}          # all that a needs, b needs too
            waiting[b] -= 1
            if waiting[b] == 0:
                order.append(b)
    return [u in before[v] for u, v in queries]`, ref: c`def is_prerequisite(n, rules, queries):
    def r(u, v):
        return any(b == v or r(b, v) for a, b in rules if a == u)
    return [r(u, v) for u, v in queries]`, gen: `(lambda g: (*g, [[R.randrange(g[0]), R.randrange(g[0])] for _ in range(5)]))(${DAG()})`, ex: ['is_prerequisite(2, [], [[1, 0], [0, 0], [1, 0], [1, 0], [0, 1]]) == [False, False, False, False, False]', 'is_prerequisite(2, [[1, 0]], [[0, 1], [1, 0], [1, 0], [1, 0], [1, 0]]) == [False, True, True, True, True]'] }),
  fn({ en: 'Return for each vertex of a DAG the sorted list of all vertices from which it can be reached.', hi: 'DAG ke har vertex ke liye un saare vertices ki sorted list return karo jinse us tak pahunch sakein.', sig: 'dag_ancestors(n, edges)',
    sol: c`def dag_ancestors(n, edges):
    after = [[] for _ in range(n)]
    for u, v in edges:
        after[u].append(v)
    out = [[] for _ in range(n)]
    for start in range(n):                       # growing starts: the lists get sorted by themselves
        seen, stack = {start}, [start]
        while stack:
            for v in after[stack.pop()]:
                if v not in seen:
                    seen.add(v)
                    out[v].append(start)
                    stack.append(v)
    return out`, gen: DAG(), ex: ['dag_ancestors(6, [[3, 0], [1, 2]]) == [[3], [], [1], [], [], []]', 'dag_ancestors(5, []) == [[], [], [], [], []]'] }),
  fn({ en: 'Vertex i has the colour `colors[i]` (a letter). The value of a path = how often its most frequent colour occurs on it. Return the largest value of any path, or -1 if there is a cycle.', hi: 'Vertex i ka colour `colors[i]` (letter). Path ki value = us par sabse zyada aane wala colour kitni baar. Kisi bhi path ki sabse badi value return karo, cycle ho to -1.', sig: 'best_colour_path(colors, edges)',
    sol: c`def best_colour_path(colors, edges):
    n = len(colors)
    after, waiting = [[] for _ in range(n)], [0] * n
    for u, v in edges:
        after[u].append(v)
        waiting[v] += 1
    letters = sorted(set(colors))
    count = [dict.fromkeys(letters, 0) for _ in range(n)]     # best number of each colour on paths that end in v
    order, best = [v for v in range(n) if waiting[v] == 0], 0
    for u in order:
        count[u][colors[u]] += 1
        best = max(best, count[u][colors[u]])
        for v in after[u]:
            for x in letters:
                count[v][x] = max(count[v][x], count[u][x])
            waiting[v] -= 1
            if waiting[v] == 0:
                order.append(v)
    return best if len(order) == n else -1`, ref: c`def best_colour_path(colors, edges):
    n, best = len(colors), 0
    paths = [[v] for v in range(n)]
    while paths:
        best = max(best, max(max(sum(colors[x] == k for x in q) for k in colors) for q in paths))
        paths = [q + [v] for q in paths for u, v in edges if u == q[-1]]
        if paths and len(paths[0]) > n:
            return -1
    return best`, gen: `(lambda g: (rand_str(R, g[0], "abc"), g[1]))(R.choice([${DAG(6)}, ${DAG(6)}, rand_graph(R, directed=True, n=3, m=3)]))`, ex: ['best_colour_path(\'baaa\', [[2, 0], [3, 0], [3, 2], [1, 2], [3, 1]]) == 3', 'best_colour_path(\'accaa\', [[1, 3], [0, 4]]) == 2'] }),
  fn({ en: '`richer[i] = [a, b]`: a is richer than b (no contradictions). `quiet[x]` = noise level of x, all different. Return for each x the quietest person among all who are certainly at least as rich as x (x included).', hi: '`richer[i] = [a, b]`: a, b se ameer (koi virodh nahi). `quiet[x]` = x ka noise level, sab alag. Har x ke liye un sab mein se sabse shaant insaan return karo jo pakka x jitne ya zyada ameer hain (x bhi).', sig: 'quietest_rich(richer, quiet)',
    sol: c`def quietest_rich(richer, quiet):
    n = len(quiet)
    after, waiting = [[] for _ in range(n)], [0] * n
    for a, b in richer:
        after[a].append(b)
        waiting[b] += 1
    answer = list(range(n))
    order = [v for v in range(n) if waiting[v] == 0]
    for a in order:                                # from rich to poor
        for b in after[a]:
            if quiet[answer[a]] < quiet[answer[b]]:
                answer[b] = answer[a]
            waiting[b] -= 1
            if waiting[b] == 0:
                order.append(b)
    return answer`, ref: c`def quietest_rich(richer, quiet):
    def up(x):
        s = {x}
        for a, b in richer:
            if b == x:
                s |= up(a)
        return s
    return [min(up(x), key=lambda y: quiet[y]) for x in range(len(quiet))]`, gen: `(lambda g: (g[1], R.sample(range(g[0]), g[0])))(${DAG(6)})`, ex: ['quietest_rich([[3, 2]], [5, 0, 1, 4, 3, 2]) == [0, 1, 2, 3, 4, 5]', 'quietest_rich([[2, 0]], [2, 1, 0]) == [2, 1, 2]'] }),

  h('Practice: DAGs in disguise', 'Practice: chhupe hue DAGs'),
  fn({ en: '`recipes[i]` needs the `ingredients[i]`; an ingredient may be another recipe. You have the `supplies` in any amount. Return the sorted list of all recipes you can make.', hi: '`recipes[i]` ko `ingredients[i]` chahiye; ingredient koi aur recipe bhi ho sakti hai. `supplies` jitni chaho hain. Jo recipes bana sakte ho unki sorted list return karo.', sig: 'possible_recipes(recipes, ingredients, supplies)',
    sol: c`def possible_recipes(recipes, ingredients, supplies):
    used_in, missing = {}, {}
    for name, needs in zip(recipes, ingredients):
        missing[name] = len(needs)
        for x in needs:
            used_in.setdefault(x, []).append(name)
    have, made = list(supplies), []
    for x in have:                              # whatever we can make is a new supply
        for name in used_in.get(x, []):
            missing[name] -= 1
            if missing[name] == 0:
                made.append(name)
                have.append(name)
    return sorted(made)`, ref: c`def possible_recipes(recipes, ingredients, supplies):
    have = set(supplies)
    for _ in recipes:
        have |= {n for n, i in zip(recipes, ingredients) if set(i) <= have}
    return sorted(set(recipes) & have)`, gen: '(lambda rs: (rs, [R.sample([x for x in ["a", "b", "c", "R1", "R2", "R3", "R4"] if x != r], R.randint(1, 3)) for r in rs], R.sample(["a", "b", "c"], R.randint(1, 3))))(R.sample(["R1", "R2", "R3", "R4"], R.randint(1, 4)))', ex: ['possible_recipes([\'R1\', \'R2\'], [[\'c\'], [\'b\']], [\'a\', \'b\']) == [\'R2\']', 'possible_recipes([\'R3\'], [[\'R2\']], [\'c\']) == []'] }),
  fn({ en: 'Return the length (cells) of the longest path in the matrix that moves up, down, left or right to a **larger** number each time. ("Larger" never comes back: a DAG.)', hi: 'Matrix ka sabse lamba path (cells ki ginti) return karo jo har baar upar, neeche, baayen ya daayen **bade** number par jaye. ("Bada" kabhi wapas nahi aata: DAG.)', sig: 'longest_climb(matrix)', one: true,
    sol: c`def longest_climb(matrix):
    rows, cols = len(matrix), len(matrix[0])
    best = {}
    for r, c in sorted(((r, c) for r in range(rows) for c in range(cols)), key=lambda q: matrix[q[0]][q[1]]):
        # sorted by value = a topological order: all smaller neighbours are finished
        best[r, c] = 1 + max((best[q] for q in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)) if q in best and matrix[q[0]][q[1]] < matrix[r][c]), default=0)
    return max(best.values())`, ref: c`def longest_climb(matrix):
    R, C = len(matrix), len(matrix[0])
    def go(r, c):
        return 1 + max((go(a, b) for a, b in ((r+1,c),(r-1,c),(r,c+1),(r,c-1)) if 0 <= a < R and 0 <= b < C and matrix[a][b] > matrix[r][c]), default=0)
    return max(go(r, c) for r in range(R) for c in range(C))`, gen: '(lambda r, k: [[R.randint(0, 9) for _ in range(k)] for _ in range(r)])(R.randint(1, 4), R.randint(1, 4))', ex: ['longest_climb([[2, 1, 5], [1, 1, 3], [1, 6, 6], [8, 6, 5]]) == 3', 'longest_climb([[8, 4], [6, 7], [5, 3]]) == 4'] }),
  fn({ en: 'Count all strictly increasing paths in the grid (each single cell is a path, too), modulo 10⁹ + 7.', hi: 'Grid ke saare strictly badhte paths gino (akela cell bhi path hai), modulo 10⁹ + 7.', sig: 'count_climbs(grid)', one: true,
    sol: c`def count_climbs(grid):
    rows, cols = len(grid), len(grid[0])
    ways = {}
    for r, c in sorted(((r, c) for r in range(rows) for c in range(cols)), key=lambda q: grid[q[0]][q[1]]):
        ways[r, c] = 1 + sum(ways[q] for q in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)) if q in ways and grid[q[0]][q[1]] < grid[r][c])
    return sum(ways.values()) % (10 ** 9 + 7)`, ref: c`def count_climbs(grid):
    R, C = len(grid), len(grid[0])
    def go(r, c):
        return 1 + sum(go(a, b) for a, b in ((r+1,c),(r-1,c),(r,c+1),(r,c-1)) if 0 <= a < R and 0 <= b < C and grid[a][b] > grid[r][c])
    return sum(go(r, c) for r in range(R) for c in range(C)) % (10 ** 9 + 7)`, gen: '(lambda r, k: [[R.randint(0, 9) for _ in range(k)] for _ in range(r)])(R.randint(1, 4), R.randint(1, 4))', ex: ['count_climbs([[9, 9, 8], [1, 9, 0], [1, 8, 5], [6, 8, 1]]) == 33', 'count_climbs([[9, 9], [4, 5], [4, 1]]) == 13'] }),
  fn({ en: 'A vertex of a directed graph is *safe* if every way starting there ends sooner or later (at a vertex without outgoing edges). Return the sorted safe vertices. (Kahn on the reversed graph.)', hi: 'Directed graph ka vertex *safe* hai agar wahan se har raasta kabhi na kabhi khatam ho (bina nikalti edge wale vertex par). Sorted safe vertices return karo. (Ulte graph par Kahn.)', sig: 'safe_vertices(adj)', one: true,
    sol: c`def safe_vertices(adj):
    back = [[] for _ in adj]
    for u, targets in enumerate(adj):
        for v in targets:
            back[v].append(u)
    open_ = [len(targets) for targets in adj]       # ways out that are not known to be safe
    safe = [u for u, k in enumerate(open_) if k == 0]
    for v in safe:
        for u in back[v]:
            open_[u] -= 1
            if open_[u] == 0:
                safe.append(u)
    return sorted(safe)`, ref: c`def safe_vertices(adj):
    s = set()
    for _ in adj:
        s |= {u for u in range(len(adj)) if set(adj[u]) <= s}
    return sorted(s)`, gen: '(lambda g: [[v for x, v in g[1] if x == u] for u in range(g[0])])(rand_graph(R, directed=True, m=R.randint(0, 9)))', ex: ['safe_vertices([[4], [2], [5], [], [], [0]]) == [0, 1, 2, 3, 4, 5]', 'safe_vertices([[2, 1], [2, 0], [1, 0]]) == []'] }),
  fn({ en: 'Place the numbers 1 … k in a k × k matrix (each once, other cells 0). `rows_`: `[a, b]` = a in a row above b; `cols_`: `[a, b]` = a in a column left of b. Return a possible matrix or `[]`.', hi: 'Numbers 1 … k ko k × k matrix mein rakho (har ek ek baar, baaki cells 0). `rows_`: `[a, b]` = a, b se upar ki row mein; `cols_`: `[a, b]` = a, b se baayen column mein. Ek mumkin matrix ya `[]` return karo.', sig: 'place_numbers(k, rows_, cols_)', mode: 'lambda g, w, a: g == [] if w == [] else (lambda pos: isinstance(g, list) and len(g) == a[0] and all(len(r) == a[0] for r in g) and sorted(pos) == list(range(1, a[0] + 1)) and sum(x != 0 for r in g for x in r) == a[0] and all(pos[x][0] < pos[y][0] for x, y in a[1]) and all(pos[x][1] < pos[y][1] for x, y in a[2]))({x: (i, j) for i, r in enumerate(g) for j, x in enumerate(r) if x})',
    sol: c`def place_numbers(k, rows_, cols_):
    def order(rules):
        after, waiting = [[] for _ in range(k + 1)], [0] * (k + 1)
        for a, b in rules:
            after[a].append(b)
            waiting[b] += 1
        out = [v for v in range(1, k + 1) if waiting[v] == 0]
        for a in out:
            for b in after[a]:
                waiting[b] -= 1
                if waiting[b] == 0:
                    out.append(b)
        return out

    down, right = order(rows_), order(cols_)            # two independent sorting problems
    if len(down) < k or len(right) < k:
        return []
    matrix = [[0] * k for _ in range(k)]
    for i, x in enumerate(down):
        matrix[i][right.index(x)] = x
    return matrix`, gen: '(lambda k: (k, *[[[a + 1, b + 1] for a, b in rand_graph(R, n=k, m=R.randint(0, 3), directed=True)[1]] for _ in range(2)]))(R.randint(2, 5))', cases: '[(3, [[2, 3]], []), (2, [], [[2, 1], [1, 2]])]' }),
  fn({ en: 'n items; `group[i]` in 0 … m − 1 or -1 (no group). `before[i]` = items that must stand before i. Order all items so that the rules hold **and** the items of each group stand together. Return any such order or `[]`. (Sort the groups and sort the items.)', hi: 'n items; `group[i]` 0 … m − 1 mein ya -1 (koi group nahi). `before[i]` = items jo i se pehle hone chahiye. Saare items aise lagao ki niyam poore hon **aur** har group ke items saath hon. Koi bhi aisa order ya `[]` return karo. (Groups sort karo aur items sort karo.)', sig: 'group_order(n, m, group, before)', mode: 'lambda g, w, a: g == [] if w == [] else isinstance(g, list) and sorted(g) == list(range(a[0])) and all(g.index(x) < g.index(i) for i in range(a[0]) for x in a[3][i]) and all((lambda q: max(q) - min(q) == len(q) - 1)([g.index(i) for i in range(a[0]) if a[2][i] == z]) for z in set(a[2]) - {-1})',
    sol: c`def group_order(n, m, group, before):
    group = [m + i if z == -1 else z for i, z in enumerate(group)]    # a group of its own for lonely items

    def topo(size, rules):
        after, waiting = [[] for _ in range(size)], [0] * size
        for a, b in rules:
            after[a].append(b)
            waiting[b] += 1
        out = [v for v in range(size) if waiting[v] == 0]
        for a in out:
            for b in after[a]:
                waiting[b] -= 1
                if waiting[b] == 0:
                    out.append(b)
        return out if len(out) == size else []

    rules = [(x, i) for i in range(n) for x in before[i]]
    items = topo(n, rules)
    groups = topo(m + n, [(group[x], group[i]) for x, i in rules if group[x] != group[i]])
    if not items or not groups:
        return []
    members = [[] for _ in range(m + n)]
    for i in items:                                   # inside a group: the order of the items
        members[group[i]].append(i)
    return [i for z in groups for i in members[z]]`, ref: c`def group_order(n, m, group, before):
    from itertools import permutations
    for q in permutations(range(n)):
        at = {x: i for i, x in enumerate(q)}
        if all(at[x] < at[i] for i in range(n) for x in before[i]):
            ok = True
            for z in set(group) - {-1}:
                w = [at[i] for i in range(n) if group[i] == z]
                ok &= max(w) - min(w) == len(w) - 1
            if ok:
                return list(q)
    return []`, gen: '(lambda n: (n, 2, [R.randint(-1, 1) for _ in range(n)], (lambda q: [[q[j] for j in range(n) if j < q.index(i) and R.random() < 0.3] for i in range(n)])(R.sample(range(n), n))))(R.randint(1, 5))', cases: '[(3, 2, [0, 0, -1], [[], [], [1, 0]]), (2, 2, [1, 0], [[], []])]' }),
  fn({ en: 'A printer prints filled rectangles, each in one colour, later ones over earlier ones, and each colour **at most once**. Can this picture be printed? (Colour a covers the bounding rectangle of colour b somewhere: b before a.)', hi: 'Printer bhare hue rectangles chhaapta hai, har ek ek colour mein, baad wale pehle walon ke upar, aur har colour **zyada se zyada ek baar**. Kya ye picture chhap sakti hai? (Colour a kahin colour b ke bounding rectangle ko dhake: b, a se pehle.)', sig: 'can_print(picture)', one: true,
    sol: c`def can_print(picture):
    box = {}
    for r, row in enumerate(picture):
        for c, x in enumerate(row):
            t, l, b, k = box.get(x, (r, c, r, c))
            box[x] = (min(t, r), min(l, c), max(b, r), max(k, c))
    after = {x: set() for x in box}
    for x, (t, l, b, k) in box.items():
        for r in range(t, b + 1):
            for c in range(l, k + 1):
                if picture[r][c] != x:
                    after[x].add(picture[r][c])
    waiting = {x: sum(x in s for s in after.values()) for x in box}
    order = [x for x in box if waiting[x] == 0]
    for x in order:
        for y in after[x]:
            waiting[y] -= 1
            if waiting[y] == 0:
                order.append(y)
    return len(order) == len(box)`, ref: c`def can_print(picture):
    from itertools import permutations
    R, C = len(picture), len(picture[0])
    cs = sorted({x for r in picture for x in r})
    for q in permutations(cs):
        g = [[0] * C for _ in range(R)]
        for x in q:
            cells = [(r, c) for r in range(R) for c in range(C) if picture[r][c] == x]
            for r in range(min(a for a, _ in cells), max(a for a, _ in cells) + 1):
                for c in range(min(b for _, b in cells), max(b for _, b in cells) + 1):
                    g[r][c] = x
        if g == picture:
            return True
    return False`, gen: '(lambda r, k: [[R.choice([1, 1, 2, 3]) for _ in range(k)] for _ in range(r)])(R.randint(1, 3), R.randint(1, 4))', ex: ['can_print([[1, 1, 2, 1], [1, 1, 3, 1], [1, 1, 1, 1]]) is True', 'can_print([[2, 1, 1], [1, 2, 1]]) is False'] }),
);
