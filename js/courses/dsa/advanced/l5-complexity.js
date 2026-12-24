// DSA › Memory, flows and hard problems › 5. P, NP and what to do with hard problems. Original lesson for CodeSeekho.
import { c, p, h, tip, warn, ex, quiz, mcq, fn, prog, lesson } from '../kit.js';

const G = (n = 7, q = 0.4) => `(lambda n: (n, [(a, b) for a in range(n) for b in range(a + 1, n) if R.random() < ${q}]))(R.randint(1, ${n}))`;

export default lesson('complexity-classes', 'P, NP and hard problems', 'P, NP aur mushkil problems',
  p(`A solved Sudoku is easy to **check**: look at each row, column and box. An empty one is hard to **solve**. Is that a law of nature, or are we just not clever enough? Nobody knows. This is the most famous open question of computer science, with a prize of one million dollars: **P = NP?**

The words, one after the other. We look at **yes/no questions** ("Is there a tour shorter than 100 km?"):

- **P**: questions that a program can **answer** in polynomial time (n, n², n³ …). Shortest paths, sorting, matching, maximum flow.
- **NP**: questions whose *yes* can be **checked** in polynomial time, if somebody shows you a proof (a *certificate*). For Sudoku: the filled grid. For the tour: the tour itself. (NP means "nondeterministic polynomial", **not** "not polynomial"!)
- Everything in P is also in NP: a checker can simply solve the question itself.
- **NP-hard**: at least as hard as everything in NP.
- **NP-complete**: NP-hard and in NP. The hardest ones in NP. If you find a polynomial algorithm for **one** of them, you have one for **all**.`,
    `Hal kiya Sudoku **check** karna aasaan hai: har row, column aur box dekho. Khaali wala **solve** karna mushkil. Kya ye kudrat ka niyam hai, ya hum utne hoshiyaar nahi? Koi nahi jaanta. Ye computer science ka sabse mashhoor khula sawaal hai, das lakh dollar ka inaam: **P = NP?**

Shabd ek-ek karke. Hum **haan/na sawaal** dekhte hain ("Kya 100 km se chhota tour hai?"):

- **P**: sawaal jinka program polynomial time (n, n², n³ …) mein **jawab** de sakta hai. Shortest paths, sorting, matching, maximum flow.
- **NP**: sawaal jinka *haan* polynomial time mein **check** ho sake, agar koi saboot (*certificate*) dikhaye. Sudoku ke liye: bhari grid. Tour ke liye: tour khud. (NP matlab "nondeterministic polynomial", "not polynomial" **nahi**!)
- P ki har cheez NP mein bhi hai: checker khud sawaal solve kar sakta hai.
- **NP-hard**: kam se kam NP ki har cheez jitna mushkil.
- **NP-complete**: NP-hard aur NP mein. NP ke sabse mushkil. **Ek** ka polynomial algorithm mil jaaye to **sabka** mil gaya.`),
  h('Reductions: the same difficulty in different clothes', 'Reductions: alag kapdon mein wahi mushkil'),
  p(`How do we know that a problem is hard? By a **reduction**: we show how to translate every input of a known hard problem A into an input of B, quickly, with the same yes/no answer. Then a fast algorithm for B would also solve A. So B is at least as hard as A.

**Example.** *Independent set*: k people of whom no two are enemies. *Clique*: k people who all know each other. Take the graph with the **opposite** edges: independent sets become cliques. One line of code, and both problems are equally hard.

**Example.** An independent set and the rest: if S contains no edge, then every edge has an end **outside** S. So the rest is a *vertex cover*. "Independent set of size k" = "vertex cover of size n − k".

The first proved NP-complete problem was **SAT** (Cook and Levin, 1971): can a formula like (x or y) and (not x or z) become true? From it, thousands of others were reached by reductions.

| NP-complete | Its easy relative in P |
|---|---|
| 3-SAT | 2-SAT |
| longest simple path | shortest path |
| Hamilton tour (each vertex once) | Euler tour (each edge once) |
| travelling salesman | minimum spanning tree |
| 3 colours for a graph | 2 colours (bipartite) |
| knapsack | fractional knapsack |
| integer programming | linear programming |

Small changes decide! That is why you must read a task very carefully.`,
    `Kaise pata ki problem mushkil hai? **Reduction** se: dikhate hain ki jaani-maani mushkil problem A ke har input ko jaldi B ke input mein badal sakte hain, same haan/na jawab ke saath. Tab B ka tez algorithm A ko bhi solve karta. To B kam se kam A jitni mushkil.

**Example.** *Independent set*: k log jinme koi do dushman nahi. *Clique*: k log jo sab ek doosre ko jaante hain. **Ulte** edges wala graph lo: independent sets cliques ban jaate hain. Ek line code, aur dono barabar mushkil.

**Example.** Independent set aur baaki: S mein koi edge nahi to har edge ka ek sira S ke **bahar** hai. To baaki *vertex cover* hai. "Size k ka independent set" = "size n − k ka vertex cover".

Pehli saabit NP-complete problem **SAT** thi (Cook aur Levin, 1971): kya (x or y) and (not x or z) jaisa formula true ho sakta hai? Usse reductions ke zariye hazaron aur tak pahunche.

| NP-complete | P mein uska aasaan rishtedaar |
|---|---|
| 3-SAT | 2-SAT |
| sabse lamba simple path | shortest path |
| Hamilton tour (har vertex ek baar) | Euler tour (har edge ek baar) |
| travelling salesman | minimum spanning tree |
| graph ke 3 rang | 2 rang (bipartite) |
| knapsack | fractional knapsack |
| integer programming | linear programming |

Chhote badlaav faisla karte hain! Isiliye task bahut dhyaan se padhna chahiye.`),
  ex('Check fast, search slowly', 'Check tez, khoj dheere', c`from itertools import product

# a formula: list of clauses; 3 means x3, -3 means "not x3"
clauses = [(1, 2, 3), (-1, -2, 3), (1, -3, 2), (-2, -3, 1), (-1, 2, -3)]
n = 3

def check(values):                                  # O(length of the formula)
    return all(any(values[abs(x)] == (x > 0) for x in clause) for clause in clauses)

tries = 0
for bits in product([False, True], repeat=n):       # up to 2^n possibilities
    tries += 1
    values = dict(enumerate(bits, 1))
    if check(values):
        print("solution after", tries, "tries:", values)
        break
print("for n = 100 there would be", 2 ** 100, "possibilities")`,
    `- The certificate is the assignment. The check is one pass over the formula.
- The search tries everything. Real SAT solvers are much cleverer and handle millions of variables in many practical cases, but in the worst case they too are exponential.`,
    `- Certificate assignment hai. Check formula par ek pass.
- Khoj sab kuch aazmati hai. Asli SAT solvers bahut hoshiyaar hain aur practice ke bahut cases mein lakhon variables sambhalte hain, par worst case mein wo bhi exponential.`),
  h('My problem is NP-hard. And now?', 'Meri problem NP-hard hai. Ab?'),
  p(`Nobody sends you home because a problem is NP-hard. The choices:

1. **Is n small?** Backtracking with pruning, or bitmask DP: 2ⁿ for n ≤ 20. With **meet in the middle** up to n ≈ 40: solve both halves (2²⁰ each) and combine.
2. **Are the numbers small?** Knapsack in O(n · W) is *pseudo-polynomial*: polynomial in the number W, but not in its length.
3. **Is something else small?** "Is there a vertex cover with at most k = 10 vertices?" can be answered in 2ᵏ · n, even for huge n.
4. **Is a special case enough?** Trees, bipartite graphs, intervals: suddenly it's easy.
5. **Is nearly optimal enough?** *Approximation algorithms* give a guarantee: "at most twice the optimum".
6. **Heuristics**: local search, simulated annealing. No guarantee, often very good.`,
    `NP-hard hone par koi tumhe ghar nahi bhejta. Raaste:

1. **n chhota hai?** Pruning wala backtracking, ya bitmask DP: n ≤ 20 ke liye 2ⁿ. **Meet in the middle** se n ≈ 40 tak: dono aadhe solve karo (2²⁰ har ek) aur jodo.
2. **Numbers chhote hain?** O(n · W) knapsack *pseudo-polynomial* hai: number W mein polynomial, uski length mein nahi.
3. **Kuch aur chhota hai?** "Kya zyada se zyada k = 10 vertices ka vertex cover hai?" ka jawab 2ᵏ · n mein, bade n par bhi.
4. **Special case kaafi hai?** Trees, bipartite graphs, intervals: achanak aasaan.
5. **Lagbhag optimal kaafi hai?** *Approximation algorithms* guarantee dete hain: "optimum ka zyada se zyada double".
6. **Heuristics**: local search, simulated annealing. Guarantee nahi, aksar bahut achha.`),
  ex('A guarantee: at most twice the optimum', 'Guarantee: optimum ka zyada se zyada double', c`edges = [(0, 1), (0, 2), (0, 3), (3, 4), (4, 5), (5, 6), (2, 6)]

cover = set()
chosen = []
for a, b in edges:
    if a not in cover and b not in cover:           # nobody watches this road yet
        cover |= {a, b}                             # take BOTH ends
        chosen.append((a, b))
print("cover:", sorted(cover), "from the edges", chosen)

from itertools import combinations
for k in range(8):
    best = [q for q in combinations(range(7), k) if all(a in q or b in q for a, b in edges)]
    if best:
        print("optimum:", best[0])
        break`,
    `- The chosen edges have no common vertex. **Every** cover must contain at least one end of each: so the optimum ≥ number of chosen edges.
- We take two per chosen edge: at most 2 · optimum. A proof in two lines, for a problem that nobody can solve exactly fast.`,
    `- Chune hue edges ka koi common vertex nahi. **Har** cover mein har ek ka kam se kam ek sira hoga: to optimum ≥ chune edges ki ginti.
- Hum har chune edge ke do lete hain: zyada se zyada 2 · optimum. Do line ka saboot, us problem ke liye jo koi exactly jaldi solve nahi kar sakta.`),
  warn(`There are even problems that **no** program can solve, however long it runs. The most famous one: the **halting problem**. "Does this program stop on this input?" Suppose a function \`stops(p, x)\` existed. Write \`def trick(p): loop for ever if stops(p, p), else stop\`. What does \`trick(trick)\` do? If it stops, it runs for ever; if it runs for ever, it stops. A contradiction, so \`stops\` can't exist.`,
    `Aisi problems bhi hain jo **koi** program solve nahi kar sakta, chahe kitna bhi chale. Sabse mashhoor: **halting problem**. "Kya ye program is input par rukta hai?" Maan lo \`stops(p, x)\` function hota. Likho \`def trick(p): stops(p, p) ho to hamesha chalo, warna ruko\`. \`trick(trick)\` kya karega? Ruke to hamesha chalta hai; hamesha chale to rukta hai. Contradiction, to \`stops\` ho hi nahi sakta.`),
  quiz(
    mcq('What does NP mean?', 'NP ka matlab?', [['A yes can be checked in polynomial time with a certificate', 'Haan ko certificate ke saath polynomial time mein check kar sakte hain'], ['Not polynomial', 'Polynomial nahi'], ['Impossible to solve', 'Solve karna namumkin']], 0, 'So everything in P is in NP too.', 'To P ki har cheez NP mein bhi hai.'),
    mcq('You reduce problem A to problem B in polynomial time, and A is NP-hard. Then …', 'Problem A ko polynomial time mein B mein badla, aur A NP-hard hai. To …', [['B is NP-hard', 'B NP-hard hai'], ['A is in P', 'A, P mein hai'], ['B is easy', 'B aasaan hai']], 0, 'A fast B would give a fast A.', 'Tez B se tez A mil jaata.'),
    mcq('Knapsack in O(n · W). Why doesn\'t this prove P = NP?', 'O(n · W) knapsack. Isse P = NP saabit kyun nahi hota?', [['W can be exponential in the length of the input', 'W input ki length mein exponential ho sakta hai'], ['The algorithm is wrong', 'Algorithm galat hai'], ['Knapsack is not in NP', 'Knapsack NP mein nahi']], 0, 'W = 10¹⁸ needs only 19 digits.', 'W = 10¹⁸ ko sirf 19 digits chahiye.'),
    mcq('Which of these is in P?', 'Inme se P mein kaunsa hai?', [['An Euler tour (each edge once)', 'Euler tour (har edge ek baar)'], ['A Hamilton tour (each vertex once)', 'Hamilton tour (har vertex ek baar)'], ['3-SAT', '3-SAT']], 0, 'Only the degrees must be checked.', 'Sirf degrees check karni hoti hain.'),
    mcq('"Is there a program that decides for every program whether it stops?"', '"Kya koi program hai jo har program ke liye bataye ki wo rukega?"', [['No, provably not', 'Nahi, saabit ho chuka hai'], ['Yes, but it is slow', 'Haan, par slow'], ['Nobody knows', 'Koi nahi jaanta']], 0, 'The halting problem.', 'Halting problem.'),
  ),

  h('Practice: check a certificate', 'Practice: certificate check karo'),
  fn({ en: '**SAT check.** `clauses`: lists of numbers (k = xₖ, −k = not xₖ); `values`: list of True/False for x₁, x₂, …. Is every clause true?', hi: '**SAT check.** `clauses`: numbers ki lists (k = xₖ, −k = not xₖ); `values`: x₁, x₂, … ke True/False ki list. Kya har clause true hai?', sig: 'satisfies(clauses, values)',
    sol: c`def satisfies(clauses, values):
    return all(any(values[abs(x) - 1] == (x > 0) for x in clause) for clause in clauses)`, gen: '(lambda n: ([[R.choice([-1, 1]) * R.randint(1, n) for _ in range(R.randint(1, 3))] for _ in range(R.randint(0, 5))], [R.random() < 0.5 for _ in range(n)]))(R.randint(1, 5))', ex: ['satisfies([[1, 2], [-1, 3]], [True, False, True]) == True', 'satisfies([[1], [-1]], [True]) == False'] }),
  fn({ en: '**Tour check.** Undirected graph with n vertices. Is `tour` a Hamilton cycle: a list of all n vertices, each exactly once, in which neighbours are connected and the last one with the first? (n ≥ 3)', hi: '**Tour check.** n vertices ka undirected graph. Kya `tour` Hamilton cycle hai: saare n vertices, har ek theek ek baar, padosi jude hue aur aakhri pehle se? (n ≥ 3)', sig: 'is_round_tour(n, edges, tour)',
    sol: c`def is_round_tour(n, edges, tour):
    roads = {frozenset(e) for e in edges}
    return sorted(tour) == list(range(n)) and all(frozenset((a, b)) in roads for a, b in zip(tour, tour[1:] + tour[:1]))`, gen: '(lambda n: (n, [(a, b) for a in range(n) for b in range(a + 1, n) if R.random() < 0.85], R.sample(range(n), n) if R.random() < .8 else rand_list(R, n, 0, n - 1)))(R.randint(3, 6))', ex: ['is_round_tour(4, [(0, 1), (1, 2), (2, 3), (3, 0)], [1, 2, 3, 0]) == True', 'is_round_tour(4, [(0, 1), (1, 2), (2, 3)], [0, 1, 2, 3]) == False'] }),

  h('Practice: reductions', 'Practice: reductions'),
  fn({ en: '**Three equal groups, checked fast.** A certificate for "can `nums` be cut into three groups with equal sums?" is a list `group` with `group[i]` in 0, 1, 2. Write the verifier: return `True` only if the certificate has the right length, uses only 0, 1, 2 and gives three equal sums. O(n). (Finding such a list is NP-complete; checking it isn\'t hard: that is what NP means.)', hi: '**Teen barabar groups, jaldi check.** "Kya `nums` teen barabar jod wale groups mein bant sakta hai?" ka certificate ek list `group` hai, `group[i]` 0, 1 ya 2. Verifier likho: `True` tabhi jab certificate ki lambai sahi ho, sirf 0, 1, 2 ho aur teeno jod barabar hon. O(n). (Aisi list dhoondhna NP-complete hai; check karna mushkil nahi: NP ka matlab yahi hai.)', sig: 'three_groups_ok(nums, group)',
    sol: c`def three_groups_ok(nums, group):
    if len(group) != len(nums):
        return False
    sums = [0, 0, 0]
    for x, g in zip(nums, group):
        if g not in (0, 1, 2):
            return False
        sums[g] += x
    return sums[0] == sums[1] == sums[2]`, ref: c`def three_groups_ok(nums, group):
    if len(group) != len(nums) or not set(group) <= {0, 1, 2}:
        return False
    return len({sum(x for x, g in zip(nums, group) if g == k) for k in range(3)}) == 1`, gen: '(lambda t: ([x for x in t] * 3, [k for k in (0, 1, 2) for _ in t][: 3 * len(t) - (R.random() < .15)] if R.random() < .6 else [R.randint(0, 3) for _ in range(3 * len(t))]))(rand_list(R, R.randint(1, 3), 1, 4))', ex: ['three_groups_ok([3, 1, 2, 3], [0, 1, 1, 2]) is True', 'three_groups_ok([3, 3], [0, 1]) is False'] }),
  fn({ en: '**Hamilton → travelling salesman.** Return `(dist, limit)`: an n × n table with 1 for a road, 2 for no road, 0 on the diagonal, and the limit such that "is there a tour of length ≤ limit?" answers "is there a Hamilton cycle?".', hi: '**Hamilton → travelling salesman.** `(dist, limit)` return karo: n × n table, sadak ho to 1, na ho to 2, diagonal 0, aur wo limit jisse "kya ≤ limit ka tour hai?" ka jawab "kya Hamilton cycle hai?" ho.', sig: 'tour_to_salesman(n, edges)',
    sol: c`def tour_to_salesman(n, edges):
    dist = [[0 if a == b else 2 for b in range(n)] for a in range(n)]
    for a, b in edges:
        dist[a][b] = dist[b][a] = 1
    return dist, n`, gen: G(), ex: ['tour_to_salesman(3, [(0, 1)]) == ([[0, 1, 2], [1, 0, 2], [2, 2, 0]], 3)'] }),
  fn({ en: '**Partition → subset sum.** "Can `nums` be split into two groups with equal sums?" Translate into subset sum: return `(nums, target)`; if the total is odd, return `([], 1)`, which certainly means no.', hi: '**Partition → subset sum.** "Kya `nums` do barabar jod ke groups mein bant sakti hai?" Subset sum mein badlo: `(nums, target)` return karo; kul odd ho to `([], 1)`, jo pakka na hai.', sig: 'partition_to_subset(nums)', one: true,
    sol: c`def partition_to_subset(nums):
    return ([], 1) if sum(nums) % 2 else (nums, sum(nums) // 2)`, gen: 'rand_list(R, R.randint(1, 8), 1, 20)', ex: ['partition_to_subset([1, 5, 6]) == ([1, 5, 6], 6)', 'partition_to_subset([1, 2]) == ([], 1)'] }),
  fn({ en: '**3-SAT → independent set.** Every literal (place j in clause i) becomes the vertex 3·i + j; each clause has exactly 3 literals. Edges: all pairs inside a clause, and every pair xₖ / not xₖ. The formula can be true exactly if there is an independent set of size k = number of clauses. Return `(number of vertices, sorted edges, k)`, edges (a, b) with a < b.', hi: '**3-SAT → independent set.** Har literal (clause i mein jagah j) vertex 3·i + j banta hai; har clause mein theek 3 literals. Edges: clause ke andar saare pairs, aur har xₖ / not xₖ pair. Formula theek tab true ho sakta hai jab k = clauses ki ginti size ka independent set ho. `(vertices ki ginti, sorted edges, k)` return karo, edges (a, b), a < b.', sig: 'sat_to_graph(clauses)', one: true,
    sol: c`def sat_to_graph(clauses):
    words = [x for clause in clauses for x in clause]
    n = len(words)
    edges = [(a, b) for a in range(n) for b in range(a + 1, n) if a // 3 == b // 3 or words[a] == -words[b]]
    return n, edges, len(clauses)`, gen: '[[R.choice([-1, 1]) * R.randint(1, 3) for _ in range(3)] for _ in range(R.randint(1, 4))]', ex: ['sat_to_graph([[1, 2, 3]]) == (3, [(0, 1), (0, 2), (1, 2)], 1)', 'sat_to_graph([[1, 2, 2], [-1, 3, 3]]) == (6, [(0, 1), (0, 2), (0, 3), (1, 2), (3, 4), (3, 5), (4, 5)], 2)'] }),
  fn({ en: '**Colours → SAT.** Can a graph be coloured with k colours (neighbours different)? Write it as clauses. Variable number of "vertex v has colour c" (both from 0): v·k + c + 1. Clauses, in this order: for each vertex "at least one colour"; then for each edge and each colour "not both". Return the list of lists.', hi: '**Rang → SAT.** Kya graph k rangon se rang sakta hai (padosi alag)? Clauses mein likho. "Vertex v ka rang c" (dono 0 se) ka variable number: v·k + c + 1. Clauses is kram mein: har vertex ke liye "kam se kam ek rang"; phir har edge aur har rang ke liye "dono nahi". Lists ki list return karo.', sig: 'colours_to_sat(n, edges, k)',
    sol: c`def colours_to_sat(n, edges, k):
    name = lambda v, colour: v * k + colour + 1
    clauses = [[name(v, x) for x in range(k)] for v in range(n)]
    for a, b in edges:
        for x in range(k):
            clauses.append([-name(a, x), -name(b, x)])
    return clauses`, gen: `(*${G(5)}, R.randint(1, 3))`, ex: ['colours_to_sat(2, [(0, 1)], 2) == [[1, 2], [3, 4], [-1, -3], [-2, -4]]'] }),

  h('Practice: exact, but clever', 'Practice: exact, par hoshiyaari se'),
  fn({ en: '**A small SAT solver** (DPLL). Return a list of True/False for x₁ … xₙ that makes all clauses true (any one), or None. If a clause has only one literal left, it is forced (*unit propagation*); otherwise try both values.', hi: '**Chhota SAT solver** (DPLL). x₁ … xₙ ke True/False ki list return karo jo saare clauses true kare (koi bhi), ya None. Clause mein ek hi literal bacha ho to wo zaroori hai (*unit propagation*); warna dono values aazmao.', sig: 'solve_sat(n, clauses)', mode: 'lambda g, w, a: (g is None) == (w is None) and (g is None or len(g) == a[0] and all(any(g[abs(x) - 1] == (x > 0) for x in cl) for cl in a[1]))',
    sol: c`def solve_sat(n, clauses):
    def go(clauses, values):
        while True:
            unit = next((cl[0] for cl in clauses if len(cl) == 1), None)
            if unit is None:
                break
            clauses, values = choose(clauses, unit), {**values, abs(unit): unit > 0}
            if clauses is None:
                return None
        if not clauses:
            return values
        x = clauses[0][0]
        for guess in (x, -x):
            rest = choose(clauses, guess)
            if rest is not None:
                found = go(rest, {**values, abs(guess): guess > 0})
                if found is not None:
                    return found
        return None

    def choose(clauses, x):
        """The formula after x became true; None if a clause is empty now."""
        out = []
        for cl in clauses:
            if x in cl:
                continue
            cl = [y for y in cl if y != -x]
            if not cl:
                return None
            out.append(cl)
        return out

    if any(not cl for cl in clauses):
        return None
    found = go([list(dict.fromkeys(cl)) for cl in clauses], {})
    return None if found is None else [found.get(k, False) for k in range(1, n + 1)]`, ref: c`def solve_sat(n, clauses):
    from itertools import product
    for q in product([False, True], repeat=n):
        if all(any(q[abs(x) - 1] == (x > 0) for x in cl) for cl in clauses):
            return list(q)
    return None`, gen: '(lambda n: (n, [[R.choice([-1, 1]) * R.randint(1, n) for _ in range(R.randint(1, 3))] for _ in range(R.randint(0, 5 * n))]))(R.randint(1, 6))', ex: ['solve_sat(2, [[1], [-1, 2]]) == [True, True]', 'solve_sat(1, [[1], [-1]]) == None'] }),
  fn({ en: '**Is k enough?** Is there a vertex cover with at most k vertices? n may be large, but k is small. Take any uncovered edge (a, b): a or b **must** be in the cover. Two branches, depth k: O(2ᵏ · edges).', hi: '**k kaafi hai?** Kya zyada se zyada k vertices ka vertex cover hai? n bada ho sakta hai, k chhota. Koi bhi na dhaka edge (a, b) lo: a ya b cover mein **hona hi chahiye**. Do branches, depth k: O(2ᵏ · edges).', sig: 'cover_with(edges, k)',
    sol: c`def cover_with(edges, k):
    if not edges:
        return True
    if k == 0:
        return False
    a, b = edges[0]
    return any(cover_with([e for e in edges if v not in e], k - 1) for v in (a, b))`, ref: c`def cover_with(edges, k):
    from itertools import combinations
    vs = sorted({v for e in edges for v in e})
    return any(all(a in q or b in q for a, b in edges) for j in range(min(k, len(vs)) + 1) for q in combinations(vs, j))`, gen: `(${G(8, 0.35)}[1], R.randint(0, 5))`, big: '([(0, i) for i in range(1, 2000)] + [(5000, i) for i in range(1, 2000)], 2)', ex: ['cover_with([(0, 1), (0, 2), (0, 3)], 1) == True', 'cover_with([(0, 1), (1, 2), (2, 0)], 1) == False'] }),
  fn({ en: '**Meet in the middle.** Up to 40 numbers (also negative), a huge goal. Return the smallest |sum of a subsequence − goal|. All 2²⁰ sums of the left half, all of the right half, sort one side, binary search.', hi: '**Meet in the middle.** 40 tak numbers (negative bhi), bahut bada goal. Sabse chhota |subsequence ka jod − goal| return karo. Baayein aadhe ke saare 2²⁰ jod, daayein ke saare, ek side sort, binary search.', sig: 'closest_sum(nums, goal)',
    sol: c`from bisect import bisect_left

def closest_sum(nums, goal):
    def sums(part):
        out = {0}
        for x in part:
            out |= {s + x for s in out}
        return out

    half = len(nums) // 2
    right = sorted(sums(nums[half:]))
    best = abs(goal)
    for s in sums(nums[:half]):
        i = bisect_left(right, goal - s)
        for j in (i - 1, i):
            if 0 <= j < len(right):
                best = min(best, abs(s + right[j] - goal))
    return best`, ref: c`def closest_sum(nums, goal):
    s = {0}
    for x in nums:
        s |= {y + x for y in s}
    return min(abs(x - goal) for x in s)`, gen: '(rand_list(R, R.randint(1, 10), -20, 20), R.randint(-60, 60))', ex: ['closest_sum([6, 5, 14, -9, -10, -10, -2, -11, -9, -2], 24) == 1', 'closest_sum([-10, -19, 1, 9, -9], -45) == 7'] }),
  fn({ en: '2n numbers (n ≤ 15). Split them into two groups of **n** numbers each; return the smallest possible difference of the two sums. Meet in the middle: take k from the left half and n − k from the right half.', hi: '2n numbers (n ≤ 15). **n** numbers ke do groups mein baanto; dono jodon ka sabse kam farq return karo. Meet in the middle: baayein aadhe se k, daayein se n − k.', sig: 'fair_teams(nums)', one: true,
    sol: c`from bisect import bisect_left

def fair_teams(nums):
    n, total = len(nums) // 2, sum(nums)

    def by_size(part):
        rows = [{0}] + [set() for _ in part]               # rows[k]: sums of k numbers
        for x in part:
            for k in range(len(part) - 1, -1, -1):
                rows[k + 1] |= {s + x for s in rows[k]}
        return rows

    left, right = by_size(nums[:n]), [sorted(r) for r in by_size(nums[n:])]
    best = float("inf")
    for k in range(n + 1):
        row = right[n - k]
        for s in left[k]:
            i = bisect_left(row, total / 2 - s)            # the group should be near half of the total
            for j in (i - 1, i):
                if 0 <= j < len(row):
                    best = min(best, abs(total - 2 * (s + row[j])))
    return best`, ref: c`def fair_teams(nums):
    from itertools import combinations
    return min(abs(sum(nums) - 2 * sum(q)) for q in combinations(nums, len(nums) // 2))`, gen: 'rand_list(R, 2 * R.randint(1, 5), -30, 30)', ex: ['fair_teams([-8, -26, -17, -14, 12, 18, 18, 28, -28, -26]) == 1', 'fair_teams([-5, 22, -4, 6, -29, 22]) == 14'] }),
  fn({ en: 'Can the list (≤ 30 numbers ≥ 0) be split into two non-empty groups with the same average? Subtract the average (multiply by n to stay with integers): then look for a non-empty, not complete group with sum 0.', hi: 'Kya list (≤ 30 numbers ≥ 0) same average wale do non-empty groups mein bant sakti hai? Average ghatao (integers ke liye n se guna): phir jod 0 wala non-empty, adhoora group dhoondho.', sig: 'same_average(nums)', one: true,
    sol: c`def same_average(nums):
    n, total = len(nums), sum(nums)
    if n < 2:
        return False
    a = [x * n - total for x in nums]                        # sum of all is 0 now

    def sums(part):                                            # sums of the non-empty groups; and of the not complete ones
        out = set()
        for x in part:
            out |= {s + x for s in out} | {x}
        return out

    left, right = sums(a[:n // 2]), sums(a[n // 2:])
    if 0 in left or 0 in right:
        return True
    whole = sum(a[:n // 2])                                    # whole left + whole right is always 0: not allowed

    def partial(part, full):
        """Sums that can be made without taking the whole part."""
        out = set()
        for i in range(len(part)):
            out |= sums(part[:i] + part[i + 1:])
        return out

    if any(-s in right for s in left if s != whole):
        return True
    return whole in partial(a[:n // 2], whole) and -whole in right or -whole in partial(a[n // 2:], -whole) and whole in left`, ref: c`def same_average(nums):
    n, t = len(nums), sum(nums)
    return any(sum(x for i, x in enumerate(nums) if m >> i & 1) * n == t * m.bit_count() for m in range(1, (1 << n) - 1))`, gen: 'rand_list(R, R.randint(1, 10), 0, 15)', ex: ['same_average([11, 11, 15, 10, 1, 6, 15, 12, 13, 14]) is True', 'same_average([3, 3, 15, 14, 15, 3]) is False'] }),

  h('Practice: nearly optimal', 'Practice: lagbhag optimal'),
  fn({ en: '**Cover with guarantee.** Return a vertex cover (list of vertices) with at most **twice** as many vertices as the smallest one, in O(edges).', hi: '**Guarantee wala cover.** Vertex cover (vertices ki list) return karo jisme sabse chhote cover se zyada se zyada **double** vertices hon, O(edges) mein.', sig: 'double_cover(n, edges)', mode: 'lambda g, w, a: len(set(g)) == len(g) <= 2 * len(w) and all(x in g or y in g for x, y in a[1])',
    sol: c`def double_cover(n, edges):
    inside = [False] * n
    for a, b in edges:
        if not inside[a] and not inside[b]:
            inside[a] = inside[b] = True
    return [v for v in range(n) if inside[v]]`, ref: c`def double_cover(n, edges):
    from itertools import combinations
    for k in range(n + 1):
        for q in combinations(range(n), k):
            if all(a in q or b in q for a, b in edges):
                return list(q)`, gen: G(8), ex: ['double_cover(2, []) == []'] }),
  fn({ en: '**A tour at most twice as long.** `points`: places in the plane (distances satisfy the triangle rule). Return a tour (order of all indices, beginning with 0) that is at most twice as long as the best one: build a minimum spanning tree and walk it in preorder.', hi: '**Zyada se zyada double lamba tour.** `points`: plane mein jagahein (triangle rule sahi). Tour (saare indexes ka kram, 0 se shuru) return karo jo sabse achhe se zyada se zyada double lamba ho: minimum spanning tree banao aur preorder mein chalo.', sig: 'tree_tour(points)', one: true, mode: 'lambda g, w, a: sorted(g) == list(range(len(a[0]))) and g[0] == 0 and (lambda L: L(g) <= 2 * L(w) + 1e-9)(lambda t: sum(((a[0][x][0] - a[0][y][0]) ** 2 + (a[0][x][1] - a[0][y][1]) ** 2) ** 0.5 for x, y in zip(t, t[1:] + t[:1])))',
    sol: c`def tree_tour(points):
    n = len(points)
    far = lambda a, b: ((points[a][0] - points[b][0]) ** 2 + (points[a][1] - points[b][1]) ** 2) ** 0.5
    children = [[] for _ in range(n)]
    near = {v: (far(0, v), 0) for v in range(1, n)}          # Prim: distance to the tree, neighbour in the tree
    while near:
        v = min(near, key=near.get)
        children[near.pop(v)[1]].append(v)
        for w in near:
            near[w] = min(near[w], (far(v, w), v))
    tour, stack = [], [0]
    while stack:
        v = stack.pop()
        tour.append(v)
        stack.extend(reversed(children[v]))
    return tour`, ref: c`def tree_tour(points):
    from itertools import permutations
    n = len(points)
    d = lambda a, b: ((points[a][0] - points[b][0]) ** 2 + (points[a][1] - points[b][1]) ** 2) ** 0.5
    return list(min(((0,) + q for q in permutations(range(1, n))), key=lambda t: sum(d(x, y) for x, y in zip(t, t[1:] + t[:1]))))`, n: 25, gen: '[(R.randint(0, 20), R.randint(0, 20)) for _ in range(R.randint(1, 7))]', ex: ['tree_tour([(0, 0), (5, 5)]) == [0, 1]'] }),
  fn({ en: '**Bins** (first fit decreasing). Things with sizes ≤ `room` go into bins of size `room`: largest first, each into the **first** bin with enough place, else a new one. Return the bins as lists. (Never worse than about 11/9 of the optimum.)', hi: '**Dabbe** (first fit decreasing). `room` tak size ki cheezein `room` size ke dabbon mein: badi pehle, har ek **pehle** dabbe mein jisme jagah ho, warna naya. Dabbe lists mein return karo. (Optimum ke lagbhag 11/9 se kabhi bura nahi.)', sig: 'fill_bins(sizes, room)',
    sol: c`def fill_bins(sizes, room):
    bins = []
    for x in sorted(sizes, reverse=True):
        for b in bins:
            if sum(b) + x <= room:
                b.append(x)
                break
        else:
            bins.append([x])
    return bins`, gen: '(rand_list(R, R.randint(0, 12), 1, 10), R.randint(10, 20))', ex: ['fill_bins([4, 8, 1, 4, 2, 1], 10) == [[8, 2], [4, 4, 1, 1]]'] }),
  fn({ en: '**A cut that is at least half.** Split the vertices into two groups so that at least **half** of all edges run between the groups. Return the list of the vertices of one group. Local search: as long as some vertex has more neighbours in its own group than in the other one, move it.', hi: '**Kam se kam aadha cut.** Vertices ko do groups mein baanto taaki kam se kam **aadhe** edges groups ke beech hon. Ek group ke vertices ki list return karo. Local search: jab tak kisi vertex ke apne group mein doosre se zyada padosi hon, use hatao.', sig: 'half_cut(n, edges)', mode: 'lambda g, w, a: len(set(g)) == len(g) and all(0 <= v < a[0] for v in g) and 2 * sum((x in g) != (y in g) for x, y in a[1]) >= len(a[1])',
    sol: c`def half_cut(n, edges):
    nb = [[] for _ in range(n)]
    for a, b in edges:
        nb[a].append(b)
        nb[b].append(a)
    side = [0] * n
    moved = True
    while moved:                                          # every move makes the cut larger: it must end
        moved = False
        for v in range(n):
            same = sum(side[w] == side[v] for w in nb[v])
            if 2 * same > len(nb[v]):
                side[v] ^= 1
                moved = True
    return [v for v in range(n) if side[v]]`, gen: G(9), ex: ['half_cut(2, []) == []'] }),
  prog({ en: '**Contest style: is it hard?** Read T, then T lines with a problem name. Print `P` or `NP-complete` for each. Names that occur: shortest path, longest simple path, euler tour, hamilton tour, 2-sat, 3-sat, matching, 3-colouring, 2-colouring, spanning tree, travelling salesman, subset sum, maximum flow, vertex cover, sorting. (For the yes/no versions.)', hi: '**Contest style: kya mushkil hai?** T, phir T lines mein problem ka naam padho. Har ek ke liye `P` ya `NP-complete` print karo. Aane wale naam: shortest path, longest simple path, euler tour, hamilton tour, 2-sat, 3-sat, matching, 3-colouring, 2-colouring, spanning tree, travelling salesman, subset sum, maximum flow, vertex cover, sorting. (Haan/na versions ke liye.)',
    sol: c`hard = {"longest simple path", "hamilton tour", "3-sat", "3-colouring", "travelling salesman", "subset sum", "vertex cover"}
for _ in range(int(input())):
    print("NP-complete" if input().strip() in hard else "P")`, inputs: ['3\neuler tour\nhamilton tour\n2-sat', '15\nshortest path\nlongest simple path\neuler tour\nhamilton tour\n2-sat\n3-sat\nmatching\n3-colouring\n2-colouring\nspanning tree\ntravelling salesman\nsubset sum\nmaximum flow\nvertex cover\nsorting'] }),
);
