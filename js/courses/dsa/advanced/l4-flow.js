// DSA › Memory, flows and hard problems › 4. Matching, network flow, linear programming. Original lesson for CodeSeekho.
import { c, p, h, tip, warn, ex, quiz, mcq, fn, prog, lesson } from '../kit.js';

export const FLOW = c`from collections import deque

class Network:
    """Maximum flow (Dinic). Edge e and its way back e ^ 1 are stored side by side."""

    def __init__(self, n):
        self.n, self.out, self.to, self.room = n, [[] for _ in range(n)], [], []

    def add(self, a, b, capacity):
        self.out[a].append(len(self.to))
        self.to.append(b)
        self.room.append(capacity)
        self.out[b].append(len(self.to))
        self.to.append(a)
        self.room.append(0)
        return len(self.to) - 2                       # number of the edge

    def _levels(self, s):
        level = [-1] * self.n
        level[s], queue = 0, deque([s])
        while queue:
            v = queue.popleft()
            for e in self.out[v]:
                w = self.to[e]
                if self.room[e] and level[w] < 0:
                    level[w] = level[v] + 1
                    queue.append(w)
        return level

    def flow(self, s, t):
        total = 0
        while (level := self._levels(s))[t] >= 0:
            at = [0] * self.n                         # which edges are used up already
            while True:
                path, v = [], s
                while v != t:                         # walk forwards, go back when stuck
                    while at[v] < len(self.out[v]):
                        e = self.out[v][at[v]]
                        if self.room[e] and level[self.to[e]] == level[v] + 1:
                            break
                        at[v] += 1
                    else:
                        if v == s:
                            break
                        e = path.pop()
                        v = self.to[e ^ 1]
                        at[v] += 1
                        continue
                    path.append(e)
                    v = self.to[e]
                if v != t:
                    break
                push = min(self.room[e] for e in path)
                for e in path:
                    self.room[e] -= push
                    self.room[e ^ 1] += push
                total += push
        return total`;

const REF = c`def _flow(n, edges, s, t):
    cap = [[0] * n for _ in range(n)]
    for a, b, k in edges:
        cap[a][b] += k
    total = 0
    while True:
        prev, q = {s: None}, [s]
        for v in q:
            for w in range(n):
                if cap[v][w] and w not in prev:
                    prev[w] = v
                    q.append(w)
        if t not in prev:
            return total, sorted(prev)
        w = t
        while prev[w] is not None:
            cap[prev[w]][w] -= 1
            cap[w][prev[w]] += 1
            w = prev[w]
        total += 1`;

const NET = c`(lambda n: (n, [(a, b, R.randint(1, 6)) for a in range(n) for b in range(n) if a != b and R.random() < 0.4], 0, n - 1))(R.randint(2, 7))`;

export default lesson('network-flow-lp', 'Matching, network flow and linear programming', 'Matching, network flow aur linear programming',
  p(`Water flows from a spring **s** through pipes to a town **t**. Each pipe has a **capacity**: at most so many litres per second. At every crossing, what comes in must go out. How much can arrive in the town at most?

This is the **maximum flow** problem. It looks like a problem about water, but it solves a surprising number of others: who gets which job, how many roads must be blocked, can this team still win the league, which projects pay off.

**The idea.** Look for any way from s to t on which every pipe still has room (*augmenting path*). Send as much as its narrowest pipe allows. Repeat until there is no way left.

**The trick.** A first way may be unlucky. So for each litre that flows a → b we open a **way back** b → a: "you may take back this litre". The pipes with the room that is left, together with the ways back, are the **residual network**.`,
    `Paani jharne **s** se pipes ke zariye sheher **t** tak behta hai. Har pipe ki **capacity**: zyada se zyada itne litre har second. Har crossing par jo aata hai wahi jaata hai. Sheher mein zyada se zyada kitna pahunch sakta hai?

Yahi **maximum flow** problem hai. Dikhta paani ka hai, par hairani wali cheezein solve karta hai: kise kaunsa kaam, kitni sadkein band karni hongi, kya ye team ab bhi league jeet sakti hai, kaunse projects faydemand hain.

**Idea.** s se t tak koi bhi raasta dhoondho jiske har pipe mein abhi jagah ho (*augmenting path*). Sabse patle pipe jitna bhejo. Dohrao jab tak koi raasta na bache.

**Trick.** Pehla raasta galat chuna ja sakta hai. Isliye a → b behne wale har litre ke liye **wapasi ka raasta** b → a kholte hain: "ye litre wapas le sakte ho". Bachi jagah wale pipes aur wapasi ke raaste milakar **residual network** hai.`),
  ex('Why the way back is needed', 'Wapasi ka raasta kyun chahiye', c`from collections import deque

names = "sabt"
room = {("s", "a"): 1, ("s", "b"): 1, ("a", "b"): 1, ("a", "t"): 1, ("b", "t"): 1}

def way(room):
    """BFS: a shortest way with room on every edge."""
    before, queue = {"s": None}, deque("s")
    while queue:
        v = queue.popleft()
        for w in names:
            if room.get((v, w), 0) and w not in before:
                before[w] = v
                queue.append(w)
    if "t" not in before:
        return None
    path = ["t"]
    while before[path[-1]]:
        path.append(before[path[-1]])
    return path[::-1]

def send(room, path):
    for a, b in zip(path, path[1:]):
        room[a, b] -= 1
        room[b, a] = room.get((b, a), 0) + 1       # the way back

send(room, list("sabt"))                            # an unlucky first choice
print("sent along s-a-b-t; room now:", {k: v for k, v in room.items() if v})
total = 1
while path := way(room):
    print("next way:", "-".join(path))
    send(room, path)
    total += 1
print("maximum flow:", total)`,
    `- After the first unlucky choice s–a–b–t no normal way is left. But s–b–**a**–t uses the way back over a–b: so the litre on a → b disappears again, and both litres arrive.
- With BFS (always a **shortest** way) this is the **Edmonds–Karp** algorithm: O(V · E²), no matter how large the capacities are.`,
    `- Pehle galat chunaav s–a–b–t ke baad koi normal raasta nahi bacha. Par s–b–**a**–t, a–b ki wapasi use karta hai: a → b wala litre gayab ho jaata hai, aur dono litre pahunchte hain.
- BFS ke saath (hamesha **sabse chhota** raasta) ye **Edmonds–Karp** algorithm hai: O(V · E²), capacities kitni bhi badi hon.`),
  h('Maximum flow = minimum cut', 'Maximum flow = minimum cut'),
  p(`A **cut** splits the crossings into two groups, s in one, t in the other. Its size: the sum of the capacities of all pipes that lead from the s-group into the t-group. All the water must pass the cut, so *no flow is larger than any cut*. The famous theorem says more:

**The largest flow is exactly as large as the smallest cut.**

Why? When no augmenting path is left, take S = everything that can still be reached from s in the residual network. Every pipe leaving S is full, every pipe coming in is empty. So the flow equals this cut, and neither can be improved. And that also tells you how to **find** the smallest cut.`,
    `**Cut** crossings ko do groups mein baant-ta hai, s ek mein, t doosre mein. Size: s-group se t-group jaane wale saare pipes ki capacities ka jod. Saara paani cut se guzarta hai, to *koi flow kisi cut se bada nahi*. Mashhoor theorem aur bhi kehta hai:

**Sabse bada flow theek sabse chhote cut jitna hota hai.**

Kyun? Jab koi augmenting path na bache, S = residual network mein s se ab bhi pahunch sakne wali har jagah. S se nikalta har pipe bhara, andar aata har pipe khaali. To flow is cut ke barabar, aur dono behtar nahi ho sakte. Aur isse sabse chhota cut **milta** bhi hai.`),
  h('Matching: who goes with whom', 'Matching: kaun kiske saath'),
  p(`On the left children, on the right toys, an edge = "likes". Each child gets at most one toy, each toy at most one child. The largest number of happy children is a **maximum bipartite matching**.

As a flow: s → every child (capacity 1), child → liked toy (1), every toy → t (1). The maximum flow is the answer.

There is a shorter program, often called **Kuhn's algorithm**: for each child, try its toys. If a toy is taken, ask the owner whether he can take **another** toy (recursively). That is exactly an augmenting path. O(V · E).

Two more facts for bipartite graphs:

- **König**: the largest matching is as large as the smallest *vertex cover* (the fewest vertices that touch all edges).
- So the largest *independent set* = all vertices − largest matching.`,
    `Baayen bachche, daayen khilone, edge = "pasand". Har bachche ko zyada se zyada ek khilona, har khilona zyada se zyada ek bachche ko. Khush bachchon ki sabse badi ginti **maximum bipartite matching** hai.

Flow ke roop mein: s → har bachcha (capacity 1), bachcha → pasand ka khilona (1), har khilona → t (1). Maximum flow jawab hai.

Ek chhota program bhi hai, aksar **Kuhn's algorithm** kehte hain: har bachche ke liye uske khilone aazmao. Khilona liya hua ho to maalik se poochho kya wo **koi aur** khilona le sakta hai (recursion). Yahi augmenting path hai. O(V · E).

Bipartite graphs ke do aur facts:

- **König**: sabse badi matching = sabse chhota *vertex cover* (saare edges chhoone wale kam se kam vertices).
- To sabse bada *independent set* = saare vertices − sabse badi matching.`),
  ex('Kuhn\'s algorithm', 'Kuhn ka algorithm', c`likes = [[0, 1], [0], [0, 2], [2]]         # child -> toys
owner = {}                                  # toy -> child

def try_child(child, asked):
    for toy in likes[child]:
        if toy not in asked:
            asked.add(toy)
            if toy not in owner or try_child(owner[toy], asked):
                owner[toy] = child          # free, or the old owner has moved on
                return True
    return False

for child in range(len(likes)):
    ok = try_child(child, set())
    print(f"child {child}:", "gets one " if ok else "gets none", dict(sorted(owner.items())))`,
    `- Child 1 likes only toy 0, which child 0 has. Child 0 moves on to toy 1.
- \`asked\` prevents asking for the same toy twice in one round.
- Child 3 finds no way: 4 children, only 3 toys.`,
    `- Bachche 1 ko sirf khilona 0 pasand, jo bachche 0 ke paas hai. Bachcha 0 khilone 1 par chala jaata hai.
- \`asked\` ek round mein same khilone ke liye do baar poochhne se rokta hai.
- Bachche 3 ko raasta nahi milta: 4 bachche, sirf 3 khilone.`),
  h('Linear programming', 'Linear programming'),
  p(`A workshop makes chairs (profit 30) and tables (profit 50). A chair needs 1 hour of wood work and 2 hours of painting, a table 3 and 1. There are 18 hours of wood work and 16 hours of painting. How many of each?

- Maximize 30x + 50y
- with x + 3y ≤ 18, 2x + y ≤ 16, x ≥ 0, y ≥ 0.

A linear goal and linear inequalities: a **linear program** (LP). Each inequality cuts the plane along a line; what remains is a polygon. The best point always lies in a **corner**. So we could try all corners. In many dimensions there are far too many of them; the **simplex algorithm** walks from corner to corner, always uphill, and is very fast in practice. Other methods (interior point) are polynomial for sure.

Maximum flow and shortest paths can be written as LPs. If the variables must be **whole numbers** (integer programming), the problem becomes hard: that is the next lesson.`,
    `Workshop kursiyan (profit 30) aur mez (profit 50) banata hai. Kursi ko 1 ghanta lakdi ka kaam aur 2 ghante painting, mez ko 3 aur 1. Lakdi ke 18 aur painting ke 16 ghante hain. Kitni-kitni banayein?

- 30x + 50y maximize karo
- x + 3y ≤ 18, 2x + y ≤ 16, x ≥ 0, y ≥ 0 ke saath.

Linear goal aur linear inequalities: **linear program** (LP). Har inequality plane ko ek line par kaat-ti hai; bacha hissa polygon hai. Sabse achha point hamesha **kone** par hota hai. To saare kone aazma sakte hain. Zyada dimensions mein kone bahut zyada; **simplex algorithm** kone se kone, hamesha upar ki taraf chalta hai, aur practice mein bahut tez hai. Doosre tareeke (interior point) pakka polynomial hain.

Maximum flow aur shortest paths LP ki tarah likhe ja sakte hain. Variables **poore numbers** hone chahiye (integer programming) to problem mushkil ho jaati hai: wo agla lesson hai.`),
  ex('All corners of the workshop', 'Workshop ke saare kone', c`from fractions import Fraction
from itertools import combinations

# a x + b y <= c
rules = [(1, 3, 18), (2, 1, 16), (-1, 0, 0), (0, -1, 0)]

best = None
for (a, b, e), (c, d, f) in combinations(rules, 2):
    det = a * d - b * c
    if det == 0:
        continue                                      # parallel lines
    x, y = Fraction(e * d - b * f, det), Fraction(a * f - e * c, det)
    inside = all(p * x + q * y <= r for p, q, r in rules)
    print(f"corner ({x}, {y})", "profit " + str(30 * x + 50 * y) if inside else "outside")
    if inside and (best is None or 30 * x + 50 * y > best[0]):
        best = (30 * x + 50 * y, x, y)
print("best:", *best)`,
    `- Two lines meet in one point (Cramer's rule); it is a corner of the polygon only if it satisfies **all** other rules.
- \`x ≥ 0\` is written as \`−x ≤ 0\`.
- Best: 6 chairs and 4 tables, profit 380.`,
    `- Do lines ek point par milti hain (Cramer's rule); wo polygon ka kona tabhi hai jab **saare** baaki niyam bhi maane.
- \`x ≥ 0\` ko \`−x ≤ 0\` likhte hain.
- Best: 6 kursiyan aur 4 mez, profit 380.`),
  tip(`How to see a flow problem: things are **sent**, **assigned** or **separated**, and every place or connection has a limit. A limit on a **vertex** v? Split it into v-in → v-out with that capacity.`,
    `Flow problem kaise pehchaanein: cheezein **bheji**, **baanti** ya **alag** ki jaati hain, aur har jagah ya connection ki limit hai. **Vertex** v par limit? Use v-in → v-out mein todo, us capacity ke saath.`),
  quiz(
    mcq('A flow of 12 and a cut of size 12 are known. What follows?', '12 ka flow aur size 12 ka cut pata hai. Matlab?', [['Both are the best possible', 'Dono sabse achhe hain'], ['The flow can still grow', 'Flow aur badh sakta hai'], ['Nothing', 'Kuch nahi']], 0, 'No flow is larger than any cut.', 'Koi flow kisi cut se bada nahi.'),
    mcq('Why do we add a way back to each pipe?', 'Har pipe mein wapasi ka raasta kyun jodte hain?', [['To be able to undo a bad choice', 'Galat chunaav wapas lene ke liye'], ['Water really flows back', 'Paani sach mein wapas behta hai'], ['To save memory', 'Memory bachane ke liye']], 0, 'That makes the greedy idea correct.', 'Isse greedy idea sahi ho jaata hai.'),
    mcq('A bipartite graph with 10 + 10 vertices has a largest matching of 7. The smallest vertex cover?', '10 + 10 vertices ke bipartite graph ki sabse badi matching 7. Sabse chhota vertex cover?', ['7', '13', '10', '20'], 0, 'König\'s theorem.', 'König ka theorem.'),
    mcq('Where is an optimal solution of an LP (if there is one and the region has corners)?', 'LP ka optimal solution kahan hota hai (agar ho aur region ke kone hon)?', [['In a corner', 'Kone par'], ['In the middle', 'Beech mein'], ['Anywhere outside', 'Bahar kahin bhi']], 0, 'A linear goal grows in one direction up to the border.', 'Linear goal ek direction mein border tak badhta hai.'),
  ),

  h('Practice: matching', 'Practice: matching'),
  fn({ en: '`likes[i]`: the toys child i likes. Return a largest matching as a dict child → toy (any one).', hi: '`likes[i]`: bachche i ke pasand ke khilone. Sabse badi matching dict child → toy return karo (koi bhi).', sig: 'share_toys(likes)', one: true, mode: 'lambda g, w, a: len(g) == len(w) and len(set(g.values())) == len(g) and all(t in a[0][ch] for ch, t in g.items())',
    sol: c`def share_toys(likes):
    owner = {}

    def give(child, asked):
        for toy in likes[child]:
            if toy not in asked:
                asked.add(toy)
                if toy not in owner or give(owner[toy], asked):
                    owner[toy] = child
                    return True
        return False

    for child in range(len(likes)):
        give(child, set())
    return {child: toy for toy, child in owner.items()}`, ref: c`def share_toys(likes):
    def go(i, used):
        if i == len(likes):
            return {}
        b = go(i + 1, used)
        for t in likes[i]:
            if t not in used:
                r = {i: t, **go(i + 1, used | {t})}
                if len(r) > len(b):
                    b = r
        return b
    return go(0, frozenset())`, gen: '[R.sample(range(6), R.randint(0, 3)) for _ in range(R.randint(1, 7))]', ex: ['share_toys([[0, 1], [0]]) == {0: 1, 1: 0}'] }),
  fn({ en: '`grid[i][j]` = 1: boy i can invite girl j. Everybody has at most one partner. Return the largest number of couples.', hi: '`grid[i][j]` = 1: ladka i ladki j ko invite kar sakta hai. Har ek ka zyada se zyada ek partner. Zyada se zyada couples return karo.', sig: 'party_couples(grid)', one: true,
    sol: c`def party_couples(grid):
    partner = [-1] * len(grid[0])

    def invite(i, asked):
        for j, ok in enumerate(grid[i]):
            if ok and j not in asked:
                asked.add(j)
                if partner[j] < 0 or invite(partner[j], asked):
                    partner[j] = i
                    return True
        return False

    return sum(invite(i, set()) for i in range(len(grid)))`, ref: c`def party_couples(grid):
    best = {0: 0}
    for row in grid:
        new = dict(best)
        for m, k in best.items():
            for j, x in enumerate(row):
                if x and not m >> j & 1:
                    new[m | 1 << j] = max(new.get(m | 1 << j, 0), k + 1)
        best = new
    return max(best.values())`, gen: '(lambda n, m: [[int(R.random() < 0.35) for _ in range(m)] for _ in range(n)])(R.randint(1, 7), R.randint(1, 7))', ex: ['party_couples([[0, 1, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 1]]) == 2', 'party_couples([[1], [0], [0], [0], [0]]) == 1'] }),
  fn({ en: 'Change as few 1s to 0 as possible so that no two 1s are direct neighbours (up, down, left, right). The cells form a chessboard: black and white, so the graph is bipartite. Answer: smallest vertex cover = largest matching.', hi: 'Kam se kam 1 ko 0 karo taaki koi do 1 seedhe padosi (upar, neeche, baayen, daayen) na hon. Cells shatranj ki bisaat hain: kaale aur safed, to graph bipartite. Jawab: sabse chhota vertex cover = sabse badi matching.', sig: 'separate_ones(grid)', one: true,
    sol: c`def separate_ones(grid):
    n, m = len(grid), len(grid[0])
    partner = {}

    def around(i, j):
        for x, y in ((i + 1, j), (i - 1, j), (i, j + 1), (i, j - 1)):
            if 0 <= x < n and 0 <= y < m and grid[x][y]:
                yield x, y

    def pair(cell, asked):
        for other in around(*cell):
            if other not in asked:
                asked.add(other)
                if other not in partner or pair(partner[other], asked):
                    partner[other] = cell
                    return True
        return False

    return sum(pair((i, j), set()) for i in range(n) for j in range(m) if grid[i][j] and (i + j) % 2 == 0)`, ref: c`def separate_ones(grid):
    n, m = len(grid), len(grid[0])
    level = {0: 0}
    for row in grid:
        full = sum(x << j for j, x in enumerate(row))
        new = {}
        for s in range(1 << m):
            if s & ~full or s & s >> 1:
                continue
            new[s] = min(k for t, k in level.items() if not t & s) + full.bit_count() - s.bit_count()
        level = new
    return min(level.values())`, gen: '(lambda n, m: [[int(R.random() < 0.65) for _ in range(m)] for _ in range(n)])(R.randint(1, 5), R.randint(1, 5))', ex: ['separate_ones([[0, 0, 1], [0, 1, 1], [1, 1, 0], [0, 0, 1]]) == 2', 'separate_ones([[1], [0], [0], [0], [0]]) == 0'] }),
  fn({ en: '**Rooks.** n × n chessboard, `.` free, `#` a hole (nobody can stand there, but rooks attack over it). Place as many rooks as possible so that none attacks another (at most one per row and column).', hi: '**Haathi (rooks).** n × n bisaat, `.` khaali, `#` gaddha (wahan koi khada nahi ho sakta, par rook uske paar maarta hai). Zyada se zyada rooks rakho taaki koi kisi ko na maare (har row aur column mein zyada se zyada ek).', sig: 'most_rooks(board)', one: true,
    sol: c`def most_rooks(board):
    column_of = {}

    def place(i, asked):
        for j, ch in enumerate(board[i]):
            if ch == "." and j not in asked:
                asked.add(j)
                if j not in column_of or place(column_of[j], asked):
                    column_of[j] = i
                    return True
        return False

    return sum(place(i, set()) for i in range(len(board)))`, ref: c`def most_rooks(board):
    def go(i, used):
        if i == len(board):
            return 0
        return max([go(i + 1, used)] + [1 + go(i + 1, used | {j}) for j, ch in enumerate(board[i]) if ch == "." and j not in used])
    return go(0, frozenset())`, gen: '(lambda n: ["".join(R.choice(".###" if R.random() < .7 else ".") for _ in range(n)) for _ in range(n)])(R.randint(1, 6))', ex: ['most_rooks([".##", ".##", "#.."]) == 2'] }),
  fn({ en: '**The proof for a matching.** Bipartite graph: left 0 … n − 1, right 0 … m − 1, `edges` (left, right). Return a **smallest vertex cover** as two sorted lists `(left, right)`; any smallest one is accepted. (König: from the unmatched left vertices walk along free edges to the right and matching edges back; cover = left not reached + right reached.)', hi: '**Matching ka saboot.** Bipartite graph: baayan 0 … n − 1, daayan 0 … m − 1, `edges` (baayan, daayan). **Sabse chhota vertex cover** do sorted lists `(left, right)` mein return karo; koi bhi sabse chhota chalega. (König: bina jode baayein vertices se free edges par daayen aur matching edges par wapas chalo; cover = na pahunche baayen + pahunche daayen.)', sig: 'cover_all_edges(n, m, edges)', mode: 'lambda g, w, a: len(g[0]) + len(g[1]) == len(w[0]) + len(w[1]) and len(set(g[0])) == len(g[0]) and len(set(g[1])) == len(g[1]) and all(x in g[0] or y in g[1] for x, y in a[2])',
    sol: c`def cover_all_edges(n, m, edges):
    nb = [[] for _ in range(n)]
    for a, b in edges:
        nb[a].append(b)
    owner = [-1] * m

    def pair(a, asked):
        for b in nb[a]:
            if b not in asked:
                asked.add(b)
                if owner[b] < 0 or pair(owner[b], asked):
                    owner[b] = a
                    return True
        return False

    for a in range(n):
        pair(a, set())
    alone = [a for a in range(n) if a not in owner]
    left, right, stack = set(alone), set(), alone
    while stack:
        for b in nb[stack.pop()]:
            if b not in right:
                right.add(b)
                a = owner[b]                         # b has an owner, otherwise the matching could grow
                if a not in left:
                    left.add(a)
                    stack.append(a)
    return [a for a in range(n) if a not in left], sorted(right)`, ref: c`def cover_all_edges(n, m, edges):
    best = None
    for s in range(1 << n):
        l = [i for i in range(n) if s >> i & 1]
        r = sorted({b for a, b in edges if a not in l})
        if best is None or len(l) + len(r) < len(best[0]) + len(best[1]):
            best = (l, r)
    return best`, gen: '(lambda n, m: (n, m, [(a, b) for a in range(n) for b in range(m) if R.random() < 0.3]))(R.randint(1, 6), R.randint(1, 6))', ex: ['cover_all_edges(3, 2, [(0, 0), (1, 0), (2, 0)]) == ([], [0])'] }),

  h('Practice: flows and cuts', 'Practice: flows aur cuts'),
  fn({ en: 'One step: `room[a][b]` is the residual table (n × n), `path` a list of vertices. Send as much as possible along the path: change a **copy** and return `(amount, new table)`.', hi: 'Ek kadam: `room[a][b]` residual table (n × n), `path` vertices ki list. Path par jitna ho sake bhejo: **copy** badlo aur `(kitna, nayi table)` return karo.', sig: 'push_along(room, path)',
    sol: c`def push_along(room, path):
    room = [row[:] for row in room]
    steps = list(zip(path, path[1:]))
    amount = min(room[a][b] for a, b in steps)
    for a, b in steps:
        room[a][b] -= amount
        room[b][a] += amount
    return amount, room`, gen: '(lambda n: ([[0 if i == j else R.randint(0, 9) for j in range(n)] for i in range(n)], R.sample(range(n), R.randint(2, n))))(R.randint(2, 6))', ex: ['push_along([[0, 5, 0], [0, 0, 3], [0, 0, 0]], [0, 1, 2]) == (3, [[0, 2, 0], [3, 0, 0], [0, 3, 0]])'] }),
  fn({ en: '**Maximum flow.** `edges`: `(a, b, capacity)`, directed. Return the largest flow from s to t.', hi: '**Maximum flow.** `edges`: `(a, b, capacity)`, directed. s se t tak sabse bada flow return karo.', sig: 'max_flow(n, edges, s, t)',
    sol: c`from collections import deque

def max_flow(n, edges, s, t):                       # Edmonds–Karp
    out, to, room = [[] for _ in range(n)], [], []
    for a, b, k in edges:
        out[a].append(len(to))
        to.append(b)
        room.append(k)
        out[b].append(len(to))                      # the way back has the number e ^ 1
        to.append(a)
        room.append(0)
    total = 0
    while True:
        by, queue = {s: None}, deque([s])
        while queue and t not in by:
            v = queue.popleft()
            for e in out[v]:
                if room[e] and to[e] not in by:
                    by[to[e]] = e
                    queue.append(to[e])
        if t not in by:
            return total
        path, v = [], t
        while v != s:
            path.append(by[v])
            v = to[by[v] ^ 1]
        amount = min(room[e] for e in path)
        for e in path:
            room[e] -= amount
            room[e ^ 1] += amount
        total += amount`, ref: `${REF}\n\ndef max_flow(n, edges, s, t):\n    return _flow(n, edges, s, t)[0]`, gen: NET, ex: ['max_flow(4, [(0, 1, 3), (0, 2, 2), (1, 2, 5), (1, 3, 2), (2, 3, 3)], 0, 3) == 5', 'max_flow(2, [], 0, 1) == 0'] }),
  fn({ en: '**The bottleneck.** Return `(size, side)`: the size of a smallest cut, and the sorted list of the vertices that can still be reached from s when the flow is maximal.', hi: '**Bottleneck.** `(size, side)` return karo: sabse chhote cut ka size, aur flow maximal hone par s se ab bhi pahunchne wale vertices ki sorted list.', sig: 'min_cut(n, edges, s, t)',
    sol: c`${FLOW}

def min_cut(n, edges, s, t):
    net = Network(n)
    for a, b, k in edges:
        net.add(a, b, k)
    size = net.flow(s, t)
    level = net._levels(s)
    return size, [v for v in range(n) if level[v] >= 0]`, ref: `${REF}\n\ndef min_cut(n, edges, s, t):\n    return _flow(n, edges, s, t)`, gen: NET, ex: ['min_cut(4, [(0, 1, 9), (1, 2, 1), (2, 3, 9)], 0, 3) == (1, [0, 1])'] }),
  fn({ en: '**Separate routes.** Directed roads. How many couriers can go from s to t so that no **road** is used twice?', hi: '**Alag raaste.** Directed sadkein. s se t tak kitne couriers ja sakte hain taaki koi **sadak** do baar use na ho?', sig: 'courier_routes(n, roads, s, t)', hint: ['Capacity 1 for every road.', 'Har sadak ki capacity 1.'],
    sol: c`def courier_routes(n, roads, s, t):
    out = [[0] * n for _ in range(n)]
    for a, b in roads:
        out[a][b] += 1
    total = 0

    def go(v, seen):
        if v == t:
            return True
        seen.add(v)
        for w in range(n):
            if out[v][w] and w not in seen and go(w, seen):
                out[v][w] -= 1
                out[w][v] += 1
                return True
        return False

    while go(s, set()):
        total += 1
    return total`, ref: `${REF}\n\ndef courier_routes(n, roads, s, t):\n    return _flow(n, [(a, b, 1) for a, b in roads], s, t)[0]`, gen: '(lambda n: (n, [(R.randrange(n), R.randrange(n)) for _ in range(R.randint(0, 3 * n))], 0, n - 1))(R.randint(2, 7))', ex: ['courier_routes(4, [(0, 1), (0, 2), (1, 3), (2, 3), (1, 2)], 0, 3) == 2'] }),
  fn({ en: '**Separate towns.** Undirected roads. How many ways from s to t exist that share no **town** (except s and t)? s and t are not neighbours. Split each town into in → out.', hi: '**Alag sheher.** Undirected sadkein. s se t tak kitne raaste jo koi **sheher** share na karein (s aur t chhodkar)? s aur t padosi nahi. Har sheher ko in → out mein todo.', sig: 'town_disjoint(n, roads, s, t)', hint: ['Vertex v becomes 2v (in) and 2v + 1 (out) with capacity 1 between them.', 'Vertex v, 2v (in) aur 2v + 1 (out) banta hai, beech mein capacity 1.'],
    sol: c`${FLOW}

def town_disjoint(n, roads, s, t):
    net = Network(2 * n)
    for v in range(n):
        net.add(2 * v, 2 * v + 1, 1)
    for a, b in roads:
        net.add(2 * a + 1, 2 * b, 1)
        net.add(2 * b + 1, 2 * a, 1)
    return net.flow(2 * s + 1, 2 * t)`, ref: c`def town_disjoint(n, roads, s, t):
    # Menger: the fewest towns whose removal separates s and t
    others = [v for v in range(n) if v not in (s, t)]
    best = n
    for m in range(1 << len(others)):
        gone = {v for i, v in enumerate(others) if m >> i & 1}
        seen, st = {s}, [s]
        while st:
            v = st.pop()
            for a, b in roads:
                for x, y in ((a, b), (b, a)):
                    if x == v and y not in seen and y not in gone:
                        seen.add(y)
                        st.append(y)
        if t not in seen:
            best = min(best, len(gone))
    return best`, gen: '(lambda n: (n, [(a, b) for a in range(n) for b in range(a + 1, n) if (a, b) != (0, n - 1) and R.random() < 0.5], 0, n - 1))(R.randint(2, 7))', ex: ['town_disjoint(5, [(0, 1), (0, 2), (1, 3), (2, 3), (3, 4)], 0, 4) == 1', 'town_disjoint(4, [(0, 1), (0, 2), (1, 3), (2, 3)], 0, 3) == 2'] }),
  fn({ en: '**Supply and demand.** `supply[i]`: rice in store i, `demand[j]`: need of village j, `roads`: `(i, j, limit)` from store to village. Can every village get all it needs? (An extra source and an extra sink.)', hi: '**Supply aur demand.** `supply[i]`: store i ka chawal, `demand[j]`: gaon j ki zaroorat, `roads`: `(i, j, limit)` store se gaon. Kya har gaon ko poora mil sakta hai? (Ek extra source aur ek extra sink.)', sig: 'all_fed(supply, demand, roads)',
    sol: c`${FLOW}

def all_fed(supply, demand, roads):
    n, m = len(supply), len(demand)
    s, t = n + m, n + m + 1
    net = Network(n + m + 2)
    for i, k in enumerate(supply):
        net.add(s, i, k)
    for j, k in enumerate(demand):
        net.add(n + j, t, k)
    for i, j, k in roads:
        net.add(i, n + j, k)
    return net.flow(s, t) == sum(demand)`, ref: `${REF}\n\ndef all_fed(supply, demand, roads):\n    n, m = len(supply), len(demand)\n    e = [(n + m, i, k) for i, k in enumerate(supply)] + [(n + j, n + m + 1, k) for j, k in enumerate(demand)] + [(i, n + j, k) for i, j, k in roads]\n    return _flow(n + m + 2, e, n + m, n + m + 1)[0] == sum(demand)`, gen: '(lambda n, m: (rand_list(R, n, 2, 12), rand_list(R, m, 0, 6), [(i, j, R.randint(1, 8)) for i in range(n) for j in range(m) if R.random() < 0.7]))(R.randint(1, 4), R.randint(1, 4))', ex: ['all_fed([5, 5], [4, 6], [(0, 0, 9), (0, 1, 9), (1, 1, 5)]) == True', 'all_fed([5], [6], [(0, 0, 9)]) == False'] }),
  fn({ en: '**Which projects pay off?** `profit[i]` may be negative (then it is a machine you must buy). `needs`: pairs `(i, j)`: if you do i, you must also do j. Return the largest total profit (0 if you do nothing). Smallest cut: s → i with the profit, i → t with the costs, i → j with ∞; answer = all positive profits − cut.', hi: '**Kaunse projects faydemand?** `profit[i]` negative ho sakta hai (tab wo khareedne wali machine hai). `needs`: pairs `(i, j)`: i karo to j bhi karna hoga. Sabse bada kul profit return karo (kuch na karo to 0). Sabse chhota cut: s → i profit ke saath, i → t kharche ke saath, i → j ∞; jawab = saare positive profits − cut.', sig: 'best_projects(profit, needs)',
    sol: c`${FLOW}

def best_projects(profit, needs):
    n = len(profit)
    net = Network(n + 2)
    for i, x in enumerate(profit):
        if x > 0:
            net.add(n, i, x)
        elif x < 0:
            net.add(i, n + 1, -x)
    for i, j in needs:
        net.add(i, j, 10 ** 9)
    return sum(x for x in profit if x > 0) - net.flow(n, n + 1)`, ref: c`def best_projects(profit, needs):
    n = len(profit)
    return max(sum(profit[i] for i in range(n) if m >> i & 1) for m in range(1 << n) if all(not m >> i & 1 or m >> j & 1 for i, j in needs))`, gen: '(lambda n: (rand_list(R, n, -9, 9), [(i, j) for i in range(n) for j in range(n) if i != j and R.random() < 0.2]))(R.randint(1, 8))', ex: ['best_projects([10, -4, -8], [(0, 1)]) == 6', 'best_projects([3, -5], [(0, 1)]) == 0'] }),
  fn({ en: '**Can the team still win?** `wins[i]`: points so far (one per win, no draws), `left[i][j]`: games still to be played between i and j (symmetric). Return the sorted list of all teams that can still finish with **at least as many** wins as everybody else.', hi: '**Kya team ab bhi jeet sakti hai?** `wins[i]`: ab tak ke points (har jeet ek, draw nahi), `left[i][j]`: i aur j ke bache games (symmetric). Wo saari teams sorted return karo jo ab bhi **sabse kam se kam barabar** wins ke saath khatam kar sakti hain.', sig: 'still_alive(wins, left)', hint: ['Let team x win all its games. Then: s → game (i, j) → i or j → t with the room that team i still has.', 'Team x apne saare games jeete. Phir: s → game (i, j) → i ya j → t, jitni jagah team i ke paas hai.'],
    sol: c`${FLOW}

def still_alive(wins, left):
    n, alive = len(wins), []
    for x in range(n):
        top = wins[x] + sum(left[x])
        others = [i for i in range(n) if i != x]
        if any(wins[i] > top for i in others):
            continue
        games = [(i, j) for i in others for j in others if i < j and left[i][j]]
        net = Network(n + len(games) + 2)
        s, t = n + len(games), n + len(games) + 1
        for k, (i, j) in enumerate(games):
            net.add(s, n + k, left[i][j])
            net.add(n + k, i, left[i][j])
            net.add(n + k, j, left[i][j])
        for i in others:
            net.add(i, t, top - wins[i])
        if net.flow(s, t) == sum(left[i][j] for i, j in games):
            alive.append(x)
    return alive`, ref: c`def still_alive(wins, left):
    n = len(wins)
    games = [(i, j) for i in range(n) for j in range(i + 1, n) for _ in range(left[i][j])]
    ends = {tuple(wins)}
    for i, j in games:
        ends = {e[:k] + (e[k] + 1,) + e[k + 1:] for e in ends for k in (i, j)}
    return [x for x in range(n) if any(e[x] == max(e) for e in ends)]`, n: 25, gen: '(lambda n: (rand_list(R, n, 0, 6), (lambda d: [[d.get((min(i, j), max(i, j)), 0) if i != j else 0 for j in range(n)] for i in range(n)])({(i, j): R.randint(0, 2) for i in range(n) for j in range(i + 1, n)})))(R.randint(1, 4))', ex: ['still_alive([3, 2, 0], [[0, 1, 0], [1, 0, 1], [0, 1, 0]]) == [0, 1]'] }),
  fn({ en: '**Cheapest transport.** `edges`: `(a, b, capacity, price per unit)`, prices ≥ 0. Send exactly `amount` units from s to t as cheaply as possible. Return the total price, or −1. Always augment along a **cheapest** way in the residual network (a way back has the negative price: Bellman–Ford).', hi: '**Sabse sasta transport.** `edges`: `(a, b, capacity, har unit ka price)`, prices ≥ 0. s se t theek `amount` units sabse saste mein bhejo. Kul price ya −1 return karo. Hamesha residual network ke **sabse saste** raaste par badhao (wapasi ka price negative: Bellman–Ford).', sig: 'cheapest_transport(n, edges, s, t, amount)',
    sol: c`def cheapest_transport(n, edges, s, t, amount):
    arcs = []                                          # [from, to, room, price]; e ^ 1 is the way back
    for a, b, k, q in edges:
        arcs += [[a, b, k, q], [b, a, 0, -q]]
    total, INF = 0, float("inf")
    while amount:
        cost, by = [INF] * n, [None] * n
        cost[s] = 0
        for _ in range(n):
            for e, (a, b, k, q) in enumerate(arcs):
                if k and cost[a] + q < cost[b]:
                    cost[b], by[b] = cost[a] + q, e
        if cost[t] == INF:
            return -1
        path, v = [], t
        while v != s:
            path.append(by[v])
            v = arcs[by[v]][0]
        push = min([amount] + [arcs[e][2] for e in path])
        for e in path:
            arcs[e][2] -= push
            arcs[e ^ 1][2] += push
        amount -= push
        total += push * cost[t]
    return total`, ref: c`def cheapest_transport(n, edges, s, t, amount):
    from itertools import product
    best = -1
    for q in product(*[range(e[2] + 1) for e in edges]):
        net = [0] * n
        for f, (a, b, _, _) in zip(q, edges):
            net[a] -= f
            net[b] += f
        if net[t] == amount and net[s] == -amount and all(x == 0 for v, x in enumerate(net) if v not in (s, t)):
            c = sum(f * e[3] for f, e in zip(q, edges))
            best = c if best < 0 else min(best, c)
    return best`, n: 20, gen: '(lambda n: (n, [(a, b, R.randint(1, 2), R.randint(0, 6)) for a, b in R.sample([(a, b) for a in range(n) for b in range(n) if a != b], min(R.randint(2, 7), n * n - n))], 0, n - 1, R.randint(1, 3)))(R.randint(2, 4))', ex: ['cheapest_transport(3, [(0, 1, 2, 1), (1, 2, 1, 1), (0, 2, 5, 5)], 0, 2, 2) == 7', 'cheapest_transport(2, [(0, 1, 1, 1)], 0, 1, 2) == -1'] }),
  prog({ en: '**Escape from the hall** (contest style). Read r and c, then r lines: `.` floor, `#` wall, `P` person. In the end no floor cell may have been used by **two** people (they all walk up, down, left, right). An exit is any cell at the border. Print the largest number of people who can leave.', hi: '**Hall se bhaago** (contest style). r aur c, phir r lines: `.` farsh, `#` deewar, `P` insaan. Koi farsh cell **do** logon ne use na kiya ho (sab upar, neeche, baayen, daayen chalte hain). Border ka har cell exit hai. Zyada se zyada kitne log nikal sakte hain, print karo.',
    sol: c`r, m = map(int, input().split())
grid = [input() for _ in range(r)]
cells = [(i, j) for i in range(r) for j in range(m) if grid[i][j] != "#"]
number = {cell: k for k, cell in enumerate(cells)}
S, T = 2 * len(cells), 2 * len(cells) + 1
out = [{} for _ in range(T + 1)]                    # out[a][b]: room

def add(a, b):
    out[a][b] = 1
    out[b].setdefault(a, 0)

for (i, j), k in number.items():
    add(2 * k, 2 * k + 1)                            # each cell only once
    if grid[i][j] == "P":
        add(S, 2 * k)
    if i in (0, r - 1) or j in (0, m - 1):
        add(2 * k + 1, T)
    for near in ((i + 1, j), (i - 1, j), (i, j + 1), (i, j - 1)):
        if near in number:
            add(2 * k + 1, 2 * number[near])

total = 0
while True:
    before, queue = {S: None}, [S]
    for v in queue:
        for w, room in out[v].items():
            if room and w not in before:
                before[w] = v
                queue.append(w)
    if T not in before:
        break
    v = T
    while before[v] is not None:
        u = before[v]
        out[u][v] -= 1
        out[v][u] += 1
        v = u
    total += 1
print(total)`, inputs: ['3 3\n###\n#PP\n###', '3 4\n#.##\n#PP#\n##.#', '1 1\nP'], gen: '(lambda r, m: f"{r} {m}\\n" + "\\n".join("".join(R.choice("..#PP") for _ in range(m)) for _ in range(r)))(R.randint(1, 5), R.randint(1, 5))' }),

  h('Practice: linear programs', 'Practice: linear programs'),
  fn({ en: '**Is the plan allowed?** `rows`: rules `(coefficients, limit)` meaning Σ cᵢ·xᵢ ≤ limit; all xᵢ must be ≥ 0. Return the list of the numbers of broken rules; put −1 in front if some xᵢ is negative.', hi: '**Kya plan allowed hai?** `rows`: niyam `(coefficients, limit)` matlab Σ cᵢ·xᵢ ≤ limit; saare xᵢ ≥ 0. Toote niyamon ke numbers ki list return karo; koi xᵢ negative ho to aage −1 rakho.', sig: 'broken_rules(rows, x)',
    sol: c`def broken_rules(rows, x):
    out = [-1] if min(x) < 0 else []
    for i, (coefficients, limit) in enumerate(rows):
        if sum(a * b for a, b in zip(coefficients, x)) > limit:
            out.append(i)
    return out`, gen: '(lambda n: ([(rand_list(R, n, -3, 5), R.randint(0, 25)) for _ in range(R.randint(1, 5))], rand_list(R, n, -1 if R.random() < .3 else 0, 6)))(R.randint(1, 4))', ex: ['broken_rules([([1, 3], 18), ([2, 1], 16)], [6, 4]) == []', 'broken_rules([([1, 3], 18), ([2, 1], 16)], [9, -1]) == [-1, 1]'] }),
  fn({ en: '**Two products.** `rows`: `(a, b, limit)` with a, b ≥ 0 and a + b > 0 for a·x + b·y ≤ limit; x, y ≥ 0; each product has at least one rule with a positive coefficient. Return the largest value of p·x + q·y (p, q ≥ 0) as a `Fraction`. Check all corners.', hi: '**Do products.** `rows`: `(a, b, limit)`, a, b ≥ 0, a + b > 0 : a·x + b·y ≤ limit; x, y ≥ 0; har product ka kam se kam ek niyam positive coefficient ke saath. p·x + q·y (p, q ≥ 0) ki sabse badi value `Fraction` mein return karo. Saare kone check karo.', sig: 'best_mix(rows, p, q)',
    sol: c`from fractions import Fraction
from itertools import combinations

def best_mix(rows, p, q):
    rules = rows + [(-1, 0, 0), (0, -1, 0)]
    best = Fraction(0)                                    # the corner (0, 0)
    for (a, b, e), (c, d, f) in combinations(rules, 2):
        det = a * d - b * c
        if det:
            x, y = Fraction(e * d - b * f, det), Fraction(a * f - e * c, det)
            if all(u * x + v * y <= w for u, v, w in rules):
                best = max(best, p * x + q * y)
    return best`, ref: c`def best_mix(rows, p, q):
    # duality: the smallest price of the hours; at most two rules have a price
    from fractions import Fraction
    from itertools import combinations
    best = None
    def test(ys):
        nonlocal best
        if all(y >= 0 for _, y in ys) and sum(r[0] * y for r, y in ys) >= p and sum(r[1] * y for r, y in ys) >= q:
            v = sum(r[2] * y for r, y in ys)
            best = v if best is None else min(best, v)
    test([(rows[0], Fraction(0))])
    for r in rows:
        for y in ([Fraction(p, r[0])] if r[0] else []) + ([Fraction(q, r[1])] if r[1] else []):
            test([(r, y)])
    for r, s in combinations(rows, 2):
        det = r[0] * s[1] - r[1] * s[0]
        if det:
            test([(r, Fraction(p * s[1] - q * s[0], det)), (s, Fraction(r[0] * q - r[1] * p, det))])
    return best`, gen: '([(R.randint(1, 6), R.randint(1, 6), R.randint(1, 30)) for _ in range(R.randint(1, 4))] + ([(R.randint(1, 4), 0, R.randint(1, 20))] if R.random() < .5 else []), R.randint(0, 9), R.randint(0, 9))', ex: ['best_mix([(1, 3, 18), (2, 1, 16)], 30, 50) == 380'] }),
  fn({ en: '**The simplex algorithm (hard).** Maximize Σ cᵢ·xᵢ with A·x ≤ b, x ≥ 0, all b ≥ 0 and the maximum exists. Return it as a `Fraction`. Table with one *slack* variable per rule; enter the **first** column with a positive goal coefficient (Bland\'s rule, so it never runs in circles), leave by the smallest ratio (ties: smallest variable number).', hi: '**Simplex algorithm (hard).** A·x ≤ b, x ≥ 0 ke saath Σ cᵢ·xᵢ maximize karo, saare b ≥ 0 aur maximum hai. `Fraction` return karo. Har niyam ke liye ek *slack* variable wali table; **pehla** positive goal coefficient wala column andar (Bland ka niyam, taaki gol-gol na ghoome), sabse chhota ratio bahar (barabar: chhota variable number).', sig: 'simplex(A, b, c)',
    sol: `from fractions import Fraction

def simplex(A, b, c):
    m, n = len(A), len(c)
    # each row: x coefficients, slack coefficients, right side
    rows = [[Fraction(v) for v in A[i]] + [Fraction(int(i == j)) for j in range(m)] + [Fraction(b[i])] for i in range(m)]
    goal = [Fraction(v) for v in c] + [Fraction(0)] * (m + 1)
    basis = [n + i for i in range(m)]                      # which variable belongs to which row
    while True:
        col = next((j for j in range(n + m) if goal[j] > 0), None)
        if col is None:
            return -goal[-1]                               # nothing can grow any more
        _, _, r = min((rows[i][-1] / rows[i][col], basis[i], i) for i in range(m) if rows[i][col] > 0)
        basis[r] = col
        pivot = rows[r][col]
        rows[r] = [v / pivot for v in rows[r]]
        for i in range(m):
            if i != r and rows[i][col]:
                f = rows[i][col]
                rows[i] = [v - f * w for v, w in zip(rows[i], rows[r])]
        f = goal[col]
        goal = [v - f * w for v, w in zip(goal, rows[r])]`, ref: `def simplex(A, b, c):
    # try all bases: solve for every choice of m tight rules among A x <= b and x >= 0
    from fractions import Fraction
    from itertools import combinations
    n = len(c)
    R = [(list(r), v) for r, v in zip(A, b)] + [([-int(i == j) for j in range(n)], 0) for i in range(n)]
    best = None
    for pick in combinations(R, n):
        M = [[Fraction(v) for v in r] + [Fraction(t)] for r, t in pick]
        ok = True
        for i in range(n):
            q = next((k for k in range(i, n) if M[k][i]), None)
            if q is None:
                ok = False
                break
            M[i], M[q] = M[q], M[i]
            M[i] = [v / M[i][i] for v in M[i]]
            for k in range(n):
                if k != i:
                    M[k] = [v - M[k][i] * w for v, w in zip(M[k], M[i])]
        if ok:
            x = [row[-1] for row in M]
            if all(sum(p * q for p, q in zip(r, x)) <= t for r, t in R):
                v = sum(p * q for p, q in zip(c, x))
                best = v if best is None else max(best, v)
    return best`, gen: '(lambda n, m: ([rand_list(R, n, 0, 5) for _ in range(m)] + [[1] * n], rand_list(R, m + 1, 0, 20), rand_list(R, n, -3, 9)))(R.randint(1, 3), R.randint(1, 3))', ex: ['simplex([[1, 3], [2, 1]], [18, 16], [30, 50]) == 380'] }),
);
