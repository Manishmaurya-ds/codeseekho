// DSA › Dynamic programming › 10. Sets as states (bitmask DP). Original lesson for CodeSeekho.
import { c, p, h, tip, warn, ex, quiz, mcq, out, fn, prog, lesson } from '../kit.js';

export default lesson('dp-bitmask', 'Sets as states: bitmask DP', 'Sets hi state: bitmask DP',
  p(`Four children, four jobs, and you know how long each child needs for each job. Every child gets exactly one job. What is the smallest total time?

Trying all orders costs 4! = 24, but 20! is hopeless. Look closer: when the first three children have their jobs, it does **not matter who has which**. It only matters **which set of jobs is gone**. There are only 2ⁿ sets, far fewer than n! orders (for n = 15: 32 768 instead of 1 307 674 368 000).

So the state is a **set**. We write a set as an integer, a **bit mask**: bit j is 1 if job j is taken.

| What | How |
|---|---|
| the empty set | \`0\` |
| the full set of n things | \`(1 << n) - 1\` |
| is j in the set? | \`mask >> j & 1\` |
| add j | \`mask \\| 1 << j\` |
| remove j | \`mask & ~(1 << j)\` |
| how many are in it? | \`mask.bit_count()\` |

Adding makes the number larger. So if we go through the masks from 0 upwards, every smaller set is finished before it is needed.`,
    `Chaar bachche, chaar kaam, aur pata hai kis bachche ko kis kaam mein kitna time lagta hai. Har bachche ko theek ek kaam. Sabse kam kul time?

Saare kram aazmana 4! = 24, par 20! namumkin. Dhyaan se dekho: pehle teen bachchon ko kaam mil gaya, to ye **matter nahi karta kise kaunsa** mila. Bas ye matter karta hai ki **kaunse kaamon ka set** chala gaya. Sets sirf 2ⁿ hain, n! kramon se bahut kam (n = 15: 1 307 674 368 000 ki jagah 32 768).

To state ek **set** hai. Set ko integer likhte hain, **bit mask**: bit j 1 hai agar kaam j le liya gaya.

| Kya | Kaise |
|---|---|
| khaali set | \`0\` |
| n cheezon ka poora set | \`(1 << n) - 1\` |
| j set mein hai? | \`mask >> j & 1\` |
| j jodo | \`mask \\| 1 << j\` |
| j hatao | \`mask & ~(1 << j)\` |
| kitne hain? | \`mask.bit_count()\` |

Jodne se number bada hota hai. To masks ko 0 se upar jaate hue chalo, har chhota set zaroorat se pehle taiyaar hoga.`),
  h('The assignment problem', 'Assignment problem'),
  ex('Who does which job?', 'Kaun kaunsa kaam kare?', c`time = [[9, 2, 7],            # child 0: job 0, 1, 2
        [6, 4, 3],            # child 1
        [5, 8, 1]]            # child 2
n = len(time)
INF = float("inf")
best = [0] + [INF] * ((1 << n) - 1)
last = [None] * (1 << n)

for mask in range(1 << n):
    child = mask.bit_count()              # so many jobs are given, so this child is next
    if child == n:
        break
    for job in range(n):
        if not mask >> job & 1:
            new = mask | 1 << job
            if best[mask] + time[child][job] < best[new]:
                best[new] = best[mask] + time[child][job]
                last[new] = job

for mask in range(1 << n):
    print(f"{mask:03b}", best[mask])

mask, child = (1 << n) - 1, n - 1
while mask:
    print("child", child, "-> job", last[mask])
    mask &= ~(1 << last[mask])
    child -= 1`,
    `- The number of ones in the mask tells us which child is next. So the child is **not** part of the state.
- Mask \`011\` means: jobs 0 and 1 are given, to children 0 and 1, in the better one of the two ways.
- Work: 2ⁿ masks · n jobs.`,
    `- Mask ke ones ki ginti batati hai agla bachcha kaun. To bachcha state ka hissa **nahi**.
- Mask \`011\` matlab: kaam 0 aur 1, bachche 0 aur 1 ko, dono tareekon mein se behtar.
- Kaam: 2ⁿ masks · n jobs.`),
  h('The travelling salesman', 'Travelling salesman'),
  p(`A delivery driver starts at the depot, visits every town once and comes home. The shortest tour? For the rest of the tour two things matter: the **set** of towns already visited and the **town where I am now**. That is the state (mask, last): 2ⁿ · n cells, n steps from each: O(2ⁿ · n²). This is the **Held–Karp** algorithm. No known algorithm solves every case in polynomial time; the lesson on hard problems tells you more.`,
    `Delivery driver depot se shuru karta hai, har sheher ek baar jaata hai aur ghar aata hai. Sabse chhota tour? Aage ke tour ke liye do cheezein matter karti hain: ab tak dekhe sheheron ka **set** aur **abhi kaunsa sheher**. Yahi state (mask, last) hai: 2ⁿ · n cells, har ek se n kadam: O(2ⁿ · n²). Ye **Held–Karp** algorithm hai. Har case ko polynomial time mein solve karne wala koi algorithm pata nahi; hard problems wala lesson aur batata hai.`),
  ex('Held–Karp on four towns', 'Chaar sheheron par Held–Karp', c`dist = [[0, 4, 1, 9],
        [4, 0, 6, 2],
        [1, 6, 0, 5],
        [9, 2, 5, 0]]
n = len(dist)
INF = float("inf")
best = [[INF] * n for _ in range(1 << n)]
best[1][0] = 0                                   # only town 0 visited, and we are there
for mask in range(1 << n):
    for a in range(n):
        if best[mask][a] < INF:
            for b in range(n):
                if not mask >> b & 1:
                    new = mask | 1 << b
                    best[new][b] = min(best[new][b], best[mask][a] + dist[a][b])
full = (1 << n) - 1
print([best[full][a] for a in range(n)])
print("tour:", min(best[full][a] + dist[a][0] for a in range(1, n)))`,
    `- \`best[mask][a]\`: the shortest way that begins in 0, visits exactly the towns of mask and ends in a.
- At the end we add the way home.
- 20 towns: 2²⁰ · 400 ≈ 400 million steps. In Python that is the edge; up to about 15 is comfortable.`,
    `- \`best[mask][a]\`: 0 se shuru, theek mask ke sheher dekhta, a par khatam hone wala sabse chhota raasta.
- Ant mein ghar ka raasta jodte hain.
- 20 sheher: 2²⁰ · 400 ≈ 40 crore steps. Python mein ye hadd hai; 15 ke aas-paas tak aaram se.`),
  h('All parts of a set', 'Set ke saare hisse'),
  p(`Sometimes a whole **group** is taken at once (all packages of one trip, all courses of one term). Then we need all non-empty subsets of a mask. The famous loop:

\`\`\`
part = mask
while part:
    …                      # use part, the rest is mask ^ part
    part = (part - 1) & mask
\`\`\`

Together over all masks this makes 3ⁿ steps (each thing is: in the part, in the rest, or not in the mask), not 4ⁿ.`,
    `Kabhi poora **group** ek saath liya jaata hai (ek trip ke saare packets, ek term ke saare courses). Tab mask ke saare non-empty subsets chahiye. Mashhoor loop:

\`\`\`
part = mask
while part:
    …                      # part use karo, baaki mask ^ part
    part = (part - 1) & mask
\`\`\`

Saare masks par milakar 3ⁿ steps (har cheez: part mein, baaki mein, ya mask mein nahi), 4ⁿ nahi.`),
  tip(`Signs of bitmask DP: n is at most about 20, and the task says "each exactly once", "assign", "visit all" or "cover all skills".`,
    `Bitmask DP ke nishaan: n zyada se zyada 20 ke aas-paas, aur task mein "har ek theek ek baar", "assign", "sab visit karo" ya "saari skills cover karo".`),
  warn(`Write \`(mask & part) == 0\` with brackets. In Python \`mask & part == 0\` means \`(mask & part) == 0\`, but in C, C++, Java and JavaScript it means \`mask & (part == 0)\`, a very common bug. \`mask >> j & 1\` reads the same everywhere.`,
    `\`(mask & part) == 0\` brackets ke saath likho. Python mein \`mask & part == 0\` ka matlab \`(mask & part) == 0\` hai, par C, C++, Java aur JavaScript mein \`mask & (part == 0)\`, bahut aam bug. \`mask >> j & 1\` har jagah ek jaisa hai.`),
  quiz(
    out('mask = 0b1011\nprint(mask.bit_count(), mask >> 2 & 1, bin(mask | 1 << 2))', '3 0 0b1111', 'Bits 0, 1 and 3 are set; bit 2 is not.', 'Bits 0, 1, 3 set hain; bit 2 nahi.'),
    out('mask, part, r = 0b101, 0b101, []\nwhile part:\n    r.append(part)\n    part = (part - 1) & mask\nprint(r)', '[5, 4, 1]', 'All non-empty subsets of {0, 2}.', '{0, 2} ke saare non-empty subsets.'),
    mcq('Held–Karp for n towns needs how many cells?', 'n sheheron ke liye Held–Karp ko kitne cells?', ['2ⁿ · n', 'n!', 'n²', '3ⁿ'], 0, 'One for every pair (set, last town).', 'Har (set, aakhri sheher) jode ka ek.'),
    mcq('Why is the number of the child not in the state of the assignment problem?', 'Assignment problem ki state mein bachche ka number kyun nahi?', [['It is the number of ones in the mask', 'Wo mask ke ones ki ginti hai'], ['All children are equal', 'Saare bachche barabar hain'], ['It would be too slow to store it', 'Store karna slow hoga']], 0, 'So many jobs are gone as children were served.', 'Jitne bachchon ko mila, utne kaam gaye.'),
  ),

  h('Practice: one after the other', 'Practice: ek ke baad ek'),
  fn({ en: '**The assignment problem.** `cost[i][j]`: cost if person i does job j. Everybody gets exactly one job. Return the smallest total cost.', hi: '**Assignment problem.** `cost[i][j]`: banda i kaam j kare to kharcha. Har ek ko theek ek kaam. Sabse kam kul kharcha return karo.', sig: 'cheapest_jobs(cost)', one: true,
    sol: c`def cheapest_jobs(cost):
    n = len(cost)
    best = [0] + [float("inf")] * ((1 << n) - 1)
    for mask in range((1 << n) - 1):
        row = cost[mask.bit_count()]
        for j in range(n):
            if not mask >> j & 1:
                best[mask | 1 << j] = min(best[mask | 1 << j], best[mask] + row[j])
    return best[-1]`, ref: c`def cheapest_jobs(cost):
    from itertools import permutations
    return min(sum(r[j] for r, j in zip(cost, q)) for q in permutations(range(len(cost))))`, gen: '(lambda n: [rand_list(R, n, 1, 20) for _ in range(n)])(R.randint(1, 6))', ex: ['cheapest_jobs([[9, 2, 7], [6, 4, 3], [5, 8, 1]]) == 9'] }),
  fn({ en: 'Workers and bikes are points `(x, y)`, at least as many bikes as workers (≤ 10). Each worker gets his own bike. Return the smallest sum of the Manhattan distances.', hi: 'Workers aur bikes points `(x, y)` hain, bikes kam se kam workers jitni (≤ 10). Har worker ko apni bike. Manhattan distances ka sabse chhota jod return karo.', sig: 'bikes_for_all(workers, bikes)',
    sol: c`def bikes_for_all(workers, bikes):
    level = {0: 0}                               # set of used bikes -> smallest sum
    for x, y in workers:
        new = {}
        for mask, d in level.items():
            for j, (p, q) in enumerate(bikes):
                if not mask >> j & 1:
                    m, e = mask | 1 << j, d + abs(x - p) + abs(y - q)
                    if e < new.get(m, float("inf")):
                        new[m] = e
        level = new
    return min(level.values())`, ref: c`def bikes_for_all(workers, bikes):
    from itertools import permutations
    return min(sum(abs(a[0] - b[0]) + abs(a[1] - b[1]) for a, b in zip(workers, q)) for q in permutations(bikes, len(workers)))`, gen: '(lambda w: ([(R.randint(0, 9), R.randint(0, 9)) for _ in range(w)], [(R.randint(0, 9), R.randint(0, 9)) for _ in range(w + R.randint(0, 2))]))(R.randint(1, 5))', ex: ['bikes_for_all([(9, 8), (0, 3)], [(5, 7), (8, 0), (8, 5)]) == 13', 'bikes_for_all([(6, 3)], [(5, 7), (2, 4)]) == 5'] }),
  fn({ en: 'Two lists of the same length n ≤ 14. Reorder the second one so that the sum of all `a[i] ^ b[i]` is smallest; return it.', hi: 'n ≤ 14 length ki do lists. Doosri ko aise reorder karo ki saare `a[i] ^ b[i]` ka jod sabse chhota ho; wo return karo.', sig: 'least_xor_sum(a, b)',
    sol: c`def least_xor_sum(a, b):
    n = len(a)
    best = [0] + [float("inf")] * ((1 << n) - 1)
    for mask in range((1 << n) - 1):
        x = a[mask.bit_count()]
        for j in range(n):
            if not mask >> j & 1:
                best[mask | 1 << j] = min(best[mask | 1 << j], best[mask] + (x ^ b[j]))
    return best[-1]`, ref: c`def least_xor_sum(a, b):
    from itertools import permutations
    return min(sum(x ^ y for x, y in zip(a, q)) for q in permutations(b))`, gen: '(lambda n: (rand_list(R, n, 0, 31), rand_list(R, n, 0, 31)))(R.randint(1, 6))', ex: ['least_xor_sum([17, 6, 5, 24, 3, 22], [13, 12, 3, 0, 24, 9]) == 64', 'least_xor_sum([14, 10, 22], [4, 1, 14]) == 29'] }),
  fn({ en: 'Students and mentors answered the same yes/no questions (lists of 0 and 1). The score of a pair is the number of equal answers. Pair them one to one; return the largest total score.', hi: 'Students aur mentors ne wahi haan/na sawaal jawab kiye (0 aur 1 ki lists). Jode ka score = barabar jawabon ki ginti. Ek-ek jodo; sabse bada kul score return karo.', sig: 'pair_mentors(students, mentors)',
    sol: c`def pair_mentors(students, mentors):
    n = len(students)
    best = [0] * (1 << n)
    for mask in range((1 << n) - 1):
        s = students[mask.bit_count()]
        for j in range(n):
            if not mask >> j & 1:
                score = sum(x == y for x, y in zip(s, mentors[j]))
                best[mask | 1 << j] = max(best[mask | 1 << j], best[mask] + score)
    return best[-1]`, ref: c`def pair_mentors(students, mentors):
    from itertools import permutations
    return max(sum(x == y for s, m in zip(students, q) for x, y in zip(s, m)) for q in permutations(mentors))`, gen: '(lambda n, k: ([rand_list(R, k, 0, 1) for _ in range(n)], [rand_list(R, k, 0, 1) for _ in range(n)]))(R.randint(1, 5), R.randint(1, 5))', ex: ['pair_mentors([[1, 0, 1], [1, 0, 0]], [[1, 1, 0], [1, 1, 1]]) == 4', 'pair_mentors([[0, 0, 1]], [[0, 1, 1]]) == 2'] }),
  fn({ en: '`hats[i]`: the hats (numbers 1 … 40) that person i likes; at most 10 people. Count the ways to give everybody a liked hat, all different, mod 10⁹ + 7. The mask must be over the **people**: 2¹⁰ is small, 2⁴⁰ is not.', hi: '`hats[i]`: banda i ko pasand topiyan (1 … 40); zyada se zyada 10 log. Har ek ko pasand ki, sab alag topi dene ke tareeke mod 10⁹ + 7 gino. Mask **logon** par ho: 2¹⁰ chhota, 2⁴⁰ nahi.', sig: 'hat_ways(hats)', one: true,
    sol: c`def hat_ways(hats):
    n, MOD = len(hats), 10 ** 9 + 7
    fans = {}
    for i, row in enumerate(hats):
        for hat in row:
            fans.setdefault(hat, []).append(i)
    ways = [1] + [0] * ((1 << n) - 1)                # set of people who already wear one
    for people in fans.values():                     # hat after hat: nobody gets it, or one of its fans
        for mask in range((1 << n) - 1, 0, -1):
            for i in people:
                if mask >> i & 1:
                    ways[mask] += ways[mask ^ 1 << i]
            ways[mask] %= MOD
    return ways[-1]`, ref: c`def hat_ways(hats):
    from itertools import product
    return sum(len(set(q)) == len(q) for q in product(*hats)) % (10 ** 9 + 7)`, gen: '[R.sample(range(1, 8), R.randint(1, 4)) for _ in range(R.randint(1, 5))]', ex: ['hat_ways([[1, 2, 5], [3, 5, 6, 2], [6, 7, 2], [3, 5]]) == 24', 'hat_ways([[7], [6, 4, 3], [2, 4]]) == 5'] }),
  fn({ en: 'Put the numbers into the slots 1 … s, at most **two** per slot (len ≤ 2s). A number x in slot k scores x & k. Return the largest total score. (Think of 2s half slots, or count in base 3.)', hi: 'Numbers ko slots 1 … s mein rakho, har slot mein zyada se zyada **do** (len ≤ 2s). Slot k mein x ka score x & k. Sabse bada kul score return karo. (2s aadhe slots socho, ya base 3 mein gino.)', sig: 'slot_score(nums, s)',
    sol: c`def slot_score(nums, s):
    level = {(0,) * s: 0}                            # how full each slot is -> best score
    for x in nums:
        new = {}
        for state, score in level.items():
            for k in range(s):
                if state[k] < 2:
                    t = state[:k] + (state[k] + 1,) + state[k + 1:]
                    new[t] = max(new.get(t, 0), score + (x & k + 1))
        level = new
    return max(level.values())`, ref: c`def slot_score(nums, s):
    from functools import lru_cache
    halves = [k // 2 + 1 for k in range(2 * s)]
    @lru_cache(None)
    def go(i, mask):
        if i == len(nums):
            return 0
        return max(go(i + 1, mask | 1 << j) + (nums[i] & k) for j, k in enumerate(halves) if not mask >> j & 1)
    return go(0, 0)`, gen: '(lambda s: (rand_list(R, R.randint(1, 2 * s), 1, 15), s))(R.randint(1, 4))', ex: ['slot_score([6, 6, 11, 11, 11, 14, 5, 11], 4) == 20', 'slot_score([3, 9, 15, 15, 9, 12], 3) == 10'] }),
  fn({ en: 'A list of 2n numbers (n ≤ 6). In operation i (from 1) remove two numbers x and y and score i · gcd(x, y). Return the largest total.', hi: '2n numbers ki list (n ≤ 6). Operation i (1 se) mein do numbers x, y hatao, points i · gcd(x, y). Sabse bada kul return karo.', sig: 'gcd_score(nums)', one: true, n: 25,
    sol: c`from functools import lru_cache
from math import gcd

def gcd_score(nums):
    n = len(nums)

    @lru_cache(None)
    def go(mask):
        turn = mask.bit_count() // 2 + 1
        best = 0
        for i in range(n):
            if mask >> i & 1:
                continue
            for j in range(i + 1, n):
                if not mask >> j & 1:
                    best = max(best, turn * gcd(nums[i], nums[j]) + go(mask | 1 << i | 1 << j))
        return best

    return go(0)`, ref: c`def gcd_score(nums):
    from math import gcd
    def pairs(a):
        if not a:
            yield []
            return
        for j in range(1, len(a)):
            for rest in pairs(a[1:j] + a[j + 1:]):
                yield [gcd(a[0], a[j])] + rest
    return max(sum(i * g for i, g in enumerate(sorted(q), 1)) for q in pairs(nums))`, gen: 'rand_list(R, 2 * R.randint(1, 4), 1, 24)', ex: ['gcd_score([23, 20, 11, 13, 22, 23, 14, 12]) == 134', 'gcd_score([18, 18, 15, 18, 15, 16]) == 86'] }),
  fn({ en: 'Different positive numbers (≤ 14). Count the orders in which of every two neighbours one divides the other, mod 10⁹ + 7.', hi: 'Alag positive numbers (≤ 14). Wo kram gino jinme har do padosiyon mein ek doosre ko divide kare, mod 10⁹ + 7.', sig: 'neighbours_divide(nums)', one: true,
    sol: c`def neighbours_divide(nums):
    n, MOD = len(nums), 10 ** 9 + 7
    friends = [[j for j in range(n) if j != i and (nums[i] % nums[j] == 0 or nums[j] % nums[i] == 0)] for i in range(n)]
    ways = [[0] * n for _ in range(1 << n)]              # ways[set][last]
    for i in range(n):
        ways[1 << i][i] = 1
    for mask in range(1 << n):
        for i in range(n):
            w = ways[mask][i] % MOD
            if w:
                for j in friends[i]:
                    if not mask >> j & 1:
                        ways[mask | 1 << j][j] += w
    return sum(ways[-1]) % MOD`, ref: c`def neighbours_divide(nums):
    from itertools import permutations
    return sum(all(a % b == 0 or b % a == 0 for a, b in zip(q, q[1:])) for q in permutations(nums)) % (10 ** 9 + 7)`, gen: 'R.sample([1, 2, 3, 4, 6, 8, 9, 12, 16, 18, 24, 36], R.randint(1, 6))', ex: ['neighbours_divide([12, 36, 3, 18, 24, 1]) == 180', 'neighbours_divide([24, 18, 36, 3, 6, 1]) == 288'] }),

  h('Practice: tours', 'Practice: tours'),
  fn({ en: '**The shortest tour.** `dist` is an n × n table (maybe not symmetric, n ≤ 13). Start in town 0, visit each town exactly once, return to 0. Return `(length, tour)`; the tour is a list that begins and ends with 0. Any shortest tour is accepted. For n = 1 return `(0, [0, 0])`.', hi: '**Sabse chhota tour.** `dist` n × n table (shayad symmetric nahi, n ≤ 13). Sheher 0 se shuru, har sheher theek ek baar, wapas 0. `(length, tour)` return karo; tour 0 se shuru aur 0 par khatam list. Koi bhi sabse chhota tour chalega. n = 1 par `(0, [0, 0])`.', sig: 'shortest_tour(dist)', one: true, mode: 'lambda g, w, a: g[0] == w[0] and g[1][0] == g[1][-1] == 0 and sorted(g[1][:-1]) == list(range(len(a[0]))) and sum(a[0][x][y] for x, y in zip(g[1], g[1][1:])) == w[0]',
    sol: c`def shortest_tour(dist):
    n, INF = len(dist), float("inf")
    if n == 1:
        return 0, [0, 0]
    best = [[INF] * n for _ in range(1 << n)]
    before = [[None] * n for _ in range(1 << n)]
    best[1][0] = 0
    for mask in range(1, 1 << n, 2):                     # town 0 is always in
        for a in range(n):
            d = best[mask][a]
            if d == INF:
                continue
            for b in range(1, n):
                if not mask >> b & 1 and d + dist[a][b] < best[mask | 1 << b][b]:
                    best[mask | 1 << b][b] = d + dist[a][b]
                    before[mask | 1 << b][b] = a
    mask = (1 << n) - 1
    town = min(range(1, n), key=lambda a: best[mask][a] + dist[a][0])
    length, tour = best[mask][town] + dist[town][0], [0]
    while town is not None:
        tour.append(town)
        mask, town = mask ^ 1 << town, before[mask][town]
    return length, tour[::-1]`, ref: c`def shortest_tour(dist):
    from itertools import permutations
    n = len(dist)
    return min((sum(dist[x][y] for x, y in zip((0,) + q, q + (0,))), [0] + list(q) + [0]) for q in permutations(range(1, n))) if n > 1 else (0, [0, 0])`, gen: '(lambda n: [[0 if i == j else R.randint(1, 20) for j in range(n)] for i in range(n)])(R.randint(1, 6))', ex: ['shortest_tour([[0, 5], [3, 0]]) == (8, [0, 1, 0])'] }),
  fn({ en: '**How many ways through?** Directed graph with n ≤ 12 nodes and an edge list. Count the paths that begin in 0, end in n − 1 and visit every node exactly once.', hi: '**Kitne raaste?** n ≤ 12 nodes ka directed graph, edge list. 0 se shuru, n − 1 par khatam, har node theek ek baar wale raaste gino.', sig: 'hamilton_paths(n, edges)',
    sol: c`def hamilton_paths(n, edges):
    out = [0] * n
    for a, b in edges:
        out[a] |= 1 << b
    ways = [[0] * n for _ in range(1 << n)]
    ways[1][0] = 1
    for mask in range(1, 1 << n, 2):
        for a in range(n):
            w = ways[mask][a]
            if w:
                free = out[a] & ~mask
                while free:
                    bit = free & -free
                    ways[mask | bit][bit.bit_length() - 1] += w
                    free ^= bit
    return ways[-1][n - 1]`, ref: c`def hamilton_paths(n, edges):
    from itertools import permutations
    E = {tuple(e) for e in edges}
    return sum(q[0] == 0 and q[-1] == n - 1 and all(e in E for e in zip(q, q[1:])) for q in permutations(range(n)))`, gen: '(lambda n: (n, [(a, b) for a in range(n) for b in range(n) if a != b and R.random() < 0.6]))(R.randint(1, 6))', ex: ['hamilton_paths(4, [(0, 1), (1, 2), (0, 2), (2, 1), (1, 3), (2, 3)]) == 2'] }),
  fn({ en: 'Words, none inside another (≤ 10). Return the **length** of the shortest string that contains all of them. Put them in a row; neighbours overlap as much as possible.', hi: 'Words (≤ 10), koi doosre ke andar nahi. Sabko rakhne wali sabse chhoti string ki **length** return karo. Line mein rakho; padosi jitna ho sake overlap karein.', sig: 'superstring_length(words)', one: true,
    sol: c`def superstring_length(words):
    n = len(words)

    def new_letters(a, b):                          # how much b adds behind a
        for k in range(min(len(a), len(b)), -1, -1):
            if a.endswith(b[:k]):
                return len(b) - k

    add = [[new_letters(a, b) for b in words] for a in words]
    INF = float("inf")
    best = [[INF] * n for _ in range(1 << n)]
    for i in range(n):
        best[1 << i][i] = len(words[i])
    for mask in range(1, 1 << n):
        for i in range(n):
            if best[mask][i] < INF:
                for j in range(n):
                    if not mask >> j & 1:
                        m = mask | 1 << j
                        best[m][j] = min(best[m][j], best[mask][i] + add[i][j])
    return min(best[-1])`, ref: c`def superstring_length(words):
    from itertools import permutations
    b = None
    for q in permutations(words):
        s = ""
        for w in q:
            k = min(len(s), len(w))
            while s[len(s) - k:] != w[:k]:
                k -= 1
            s += w[k:]
        b = len(s) if b is None else min(b, len(s))
    return b`, gen: '(lambda L: [w for i, w in enumerate(L) if not any(w in v for j, v in enumerate(L) if j != i and (w != v or j < i))])([rand_str(R, R.randint(2, 5), "ab" if R.random() < .5 else "abc") for _ in range(R.randint(1, 5))])', ex: ['superstring_length([\'bcca\', \'babab\', \'aab\', \'bbab\', \'bccc\']) == 14', 'superstring_length([\'bacbc\', \'acaa\', \'bba\']) == 10'] }),

  h('Practice: groups', 'Practice: groups'),
  fn({ en: 'Return the size of the smallest team that covers all `skills`; `people[i]` is the list of skills of person i (at most 16 skills). A solution always exists.', hi: 'Saari `skills` cover karne wali sabse chhoti team ka size return karo; `people[i]` banda i ki skills ki list (zyada se zyada 16 skills). Solution hamesha hai.', sig: 'team_size(skills, people)',
    sol: c`def team_size(skills, people):
    number = {s: i for i, s in enumerate(skills)}
    best = {0: 0}                                       # covered set -> fewest people
    for row in people:
        own = sum(1 << number[s] for s in row)
        for mask, k in list(best.items()):
            new = mask | own
            if k + 1 < best.get(new, float("inf")):
                best[new] = k + 1
    return best[(1 << len(skills)) - 1]`, ref: c`def team_size(skills, people):
    from itertools import combinations
    for k in range(len(people) + 1):
        for q in combinations(people, k):
            if set().union(*q) >= set(skills):
                return k`, gen: '(lambda s: (list(s), [R.sample(s, R.randint(0, min(3, len(s)))) for _ in range(R.randint(1, 5))] + [[x] for x in s]))("abcdef"[:R.randint(1, 5)])', ex: ['team_size([\'a\', \'b\', \'c\'], [[\'b\'], [\'a\'], [\'b\'], [\'c\']]) == 3', 'team_size([\'a\'], [[\'a\'], [], [\'a\']]) == 1'] }),
  fn({ en: 'Every sticker shows a word; you may cut out its letters and have as many of each sticker as you like. Fewest stickers to spell `target` (≤ 12 letters), or −1.', hi: 'Har sticker par ek word; uske letters kaat sakte ho, har sticker jitne chahiye utne. `target` (≤ 12 letters) banane ke liye kam se kam stickers, ya −1.', sig: 'fewest_stickers(stickers, target)',
    sol: c`from collections import Counter

def fewest_stickers(stickers, target):
    n, INF = len(target), float("inf")
    best = [0] + [INF] * ((1 << n) - 1)                  # which places of target are done
    counts = [Counter(s) for s in stickers]
    for mask in range(1 << n):
        if best[mask] == INF:
            continue
        for have in counts:
            left, new = dict(have), mask
            for i, ch in enumerate(target):
                if not new >> i & 1 and left.get(ch, 0):
                    left[ch] -= 1
                    new |= 1 << i
            best[new] = min(best[new], best[mask] + 1)
    return best[-1] if best[-1] < INF else -1`, ref: c`def fewest_stickers(stickers, target):
    from collections import Counter
    if not set(target) <= set("".join(stickers)):
        return -1
    level, k, seen = {"".join(sorted(target))}, 0, set()
    while "" not in level:
        new = set()
        for t in level:
            for s in stickers:
                new.add("".join(sorted((Counter(t) - Counter(s)).elements())))
        level, k = new - seen, k + 1
        seen |= new
    return k`, gen: '([rand_str(R, R.randint(1, 4), "abcd") for _ in range(R.randint(1, 4))], rand_str(R, R.randint(1, 7), "abcd"))', ex: ['fewest_stickers([\'cdca\', \'cddd\', \'aaba\', \'aa\'], \'dbabdd\') == 3', 'fewest_stickers([\'badd\', \'bb\'], \'bbaaaaa\') == 5'] }),
  fn({ en: 'Tasks (≤ 14) with their hours; a session lasts at most `limit` hours; a task is not split. Return the smallest number of sessions. Cell of a set: the pair (sessions, hours used in the last one), smaller is better.', hi: 'Tasks (≤ 14) aur unke ghante; ek session zyada se zyada `limit` ghante; task nahi toot-ta. Kam se kam sessions return karo. Set ka cell: pair (sessions, aakhri mein lage ghante), chhota behtar.', sig: 'work_sessions(tasks, limit)',
    sol: c`def work_sessions(tasks, limit):
    n = len(tasks)
    best = [(1, 0)] + [(n + 1, 0)] * ((1 << n) - 1)
    for mask in range(1 << n):
        k, used = best[mask]
        for i, t in enumerate(tasks):
            if not mask >> i & 1:
                new = (k, used + t) if used + t <= limit else (k + 1, t)
                best[mask | 1 << i] = min(best[mask | 1 << i], new)
    return best[-1][0]`, ref: c`def work_sessions(tasks, limit):
    best = [len(tasks)]
    def go(i, bins):
        if len(bins) >= best[0] and i < len(tasks):
            return
        if i == len(tasks):
            best[0] = min(best[0], len(bins))
            return
        for b in range(len(bins)):
            if bins[b] + tasks[i] <= limit:
                go(i + 1, bins[:b] + [bins[b] + tasks[i]] + bins[b + 1:])
        go(i + 1, bins + [tasks[i]])
    go(0, [])
    return best[0]`, gen: '(lambda t: (t, R.randint(max(t), 15)))(rand_list(R, R.randint(1, 7), 1, 10))', ex: ['work_sessions([10, 6, 2, 10, 4, 2, 10], 13) == 4', 'work_sessions([1, 5, 1, 4, 8, 3, 6], 12) == 3'] }),
  fn({ en: 'n ≤ 12 courses (1 … n), `needs`: pairs `[before, after]`, at most k courses per term. Return the fewest terms. Greedy is wrong here; try all groups of k among the possible ones.', hi: 'n ≤ 12 courses (1 … n), `needs`: `[pehle, baad]` pairs, ek term mein zyada se zyada k. Kam se kam terms return karo. Greedy yahan galat; mumkin courses mein k ke saare groups aazmao.', sig: 'fewest_terms(n, needs, k)', n: 25,
    sol: c`from itertools import combinations

def fewest_terms(n, needs, k):
    before = [0] * n
    for a, b in needs:
        before[b - 1] |= 1 << a - 1
    full, level, terms = (1 << n) - 1, {0}, 0
    while full not in level:                              # BFS over the sets of finished courses
        new = set()
        for done in level:
            can = [1 << i for i in range(n) if not done >> i & 1 and before[i] & ~done == 0]
            if len(can) <= k:
                new.add(done | sum(can))
            else:
                for group in combinations(can, k):
                    new.add(done | sum(group))
        level, terms = new, terms + 1
    return terms`, ref: c`def fewest_terms(n, needs, k):
    from functools import lru_cache
    pre = {i: {a for a, b in needs if b == i} for i in range(1, n + 1)}
    @lru_cache(None)
    def go(left):
        if not left:
            return 0
        can = [i for i in left if not pre[i] & left]
        b = n
        for m in range(1, 1 << len(can)):
            q = {can[i] for i in range(len(can)) if m >> i & 1}
            if len(q) <= k:
                b = min(b, 1 + go(left - q))
        return b
    return go(frozenset(range(1, n + 1)))`, gen: '(lambda n: (n, [[a, b] for a in range(1, n + 1) for b in range(a + 1, n + 1) if R.random() < 0.3], R.randint(1, n)))(R.randint(1, 6))', ex: ['fewest_terms(5, [[1, 2], [1, 5], [2, 4], [2, 5], [3, 4]], 2) == 3', 'fewest_terms(5, [[3, 4], [3, 5]], 4) == 2'] }),
  fn({ en: 'Split the numbers into k groups of equal size without equal numbers in a group. The badness of a group is max − min. Return the smallest total badness, or −1.', hi: 'Numbers ko barabar size ke k groups mein baanto, group mein barabar numbers nahi. Group ki kharabi max − min. Sabse kam kul kharabi return karo, ya −1.', sig: 'least_badness(nums, k)', n: 25,
    sol: c`from functools import lru_cache
from itertools import combinations

def least_badness(nums, k):
    n, size, INF = len(nums), len(nums) // k, float("inf")
    nums = sorted(nums)

    @lru_cache(None)
    def go(free):                                      # free: tuple of places still to be grouped
        if not free:
            return 0
        best, first = INF, free[0]                     # the first one must be in some group
        for rest in combinations(free[1:], size - 1):
            group = (first,) + rest
            if all(nums[a] < nums[b] for a, b in zip(group, group[1:])):
                left = tuple(x for x in free if x not in group)
                best = min(best, nums[group[-1]] - nums[first] + go(left))
        return best

    r = go(tuple(range(n)))
    return r if r < INF else -1`, ref: c`def least_badness(nums, k):
    s = len(nums) // k
    best = [None]
    def go(i, gs):
        if i == len(nums):
            t = sum(max(g) - min(g) for g in gs)
            best[0] = t if best[0] is None else min(best[0], t)
            return
        seen = set()
        for j in range(k):
            key = tuple(sorted(gs[j]))
            if len(gs[j]) < s and nums[i] not in gs[j] and key not in seen:
                seen.add(key)
                go(i + 1, gs[:j] + [gs[j] + [nums[i]]] + gs[j + 1:])
    go(0, [[] for _ in range(k)])
    return -1 if best[0] is None else best[0]`, gen: '(lambda k, s: (rand_list(R, k * s, 1, 8), k))(*R.choice([(1, 3), (2, 2), (2, 3), (3, 2), (4, 2), (2, 4), (4, 1)]))', ex: ['least_badness([8, 3, 2, 2, 2, 4, 1, 8], 4) == 12', 'least_badness([5, 5, 3, 3, 6, 8, 7, 4], 4) == 5'] }),
  fn({ en: 'Customer i wants `quantity[i]` equal numbers (≤ 8 customers). Can all be served from `nums`? For every different number: which **group** of customers does it serve? Loop over subsets.', hi: 'Customer i ko `quantity[i]` ek jaise numbers chahiye (≤ 8 customers). `nums` se sabko de sakte hain? Har alag number ke liye: kis customers ke **group** ko deta hai? Subsets par loop.', sig: 'serve_all(nums, quantity)',
    sol: c`from collections import Counter

def serve_all(nums, quantity):
    m = len(quantity)
    need = [sum(q for i, q in enumerate(quantity) if s >> i & 1) for s in range(1 << m)]
    done = {0}                                            # sets of customers that can be served so far
    for stock in sorted(Counter(nums).values(), reverse=True)[:m]:
        new = set(done)
        for mask in done:
            free = (1 << m) - 1 ^ mask
            part = free
            while part:
                if need[part] <= stock:
                    new.add(mask | part)
                part = (part - 1) & free
        done = new
    return (1 << m) - 1 in done`, ref: c`def serve_all(nums, quantity):
    from collections import Counter
    def go(i, st):
        if i == len(quantity):
            return True
        return any(st[j] >= quantity[i] and go(i + 1, st[:j] + (st[j] - quantity[i],) + st[j + 1:]) for j in range(len(st)))
    return go(0, tuple(Counter(nums).values()))`, gen: '(rand_list(R, R.randint(1, 14), 1, 4), rand_list(R, R.randint(1, 5), 1, 4))', ex: ['serve_all([3, 2, 3, 2, 4, 4, 1, 3], [3, 4, 3, 4, 4]) is False', 'serve_all([2, 2, 2, 4, 4, 2], [3]) is True'] }),
  fn({ en: '`cost[i][j]`: cost of a connection between i (left group) and j (right group, ≤ 12 and not larger than the left one). Everybody in both groups needs at least one connection. Return the smallest total cost.', hi: '`cost[i][j]`: i (baayan group) aur j (daayan group, ≤ 12 aur baayein se bada nahi) ke connection ka kharcha. Dono groups mein har ek ko kam se kam ek connection chahiye. Sabse kam kul kharcha return karo.', sig: 'join_groups(cost)', one: true,
    sol: c`def join_groups(cost):
    m, INF = len(cost[0]), float("inf")
    best = [0] + [INF] * ((1 << m) - 1)                   # which right ones are connected
    for row in cost:
        new = [INF] * (1 << m)
        for mask in range(1 << m):
            for j in range(m):
                # the first connection of this row (old mask) or a further one (new mask)
                t = mask | 1 << j
                new[t] = min(new[t], best[mask] + row[j], new[mask] + row[j])
        best = new
    return best[-1]`, ref: c`def join_groups(cost):
    n, m = len(cost), len(cost[0])
    b = None
    from itertools import product
    low = [min(cost[i][j] for i in range(n)) for j in range(m)]
    for q in product(range(m), repeat=n):
        t = sum(cost[i][j] for i, j in enumerate(q)) + sum(low[j] for j in range(m) if j not in q)
        b = t if b is None else min(b, t)
    return b`, gen: '(lambda n: (lambda m: [rand_list(R, m, 0, 20) for _ in range(n)])(R.randint(1, min(n, 4))))(R.randint(1, 5))', ex: ['join_groups([[20, 8], [0, 15], [3, 10], [6, 7], [20, 7]]) == 24', 'join_groups([[5, 0], [18, 2], [1, 6]]) == 3'] }),
  prog({ en: '**Rabbits in groups.** Read n (≤ 12), then an n × n table: number i j is the liking a[i][j] (symmetric, may be negative). Split the rabbits into any groups; every pair within a group counts its liking. Print the largest total. (3ⁿ: subsets of subsets.)', hi: '**Khargoshon ke groups.** n (≤ 12), phir n × n table: i j ka number unki pasand a[i][j] (symmetric, negative ho sakta hai). Khargoshon ko kisi bhi tarah groups mein baanto; group ke andar har joda apni pasand deta hai. Sabse bada kul print karo. (3ⁿ: subsets ke subsets.)',
    sol: c`n = int(input())
a = [list(map(int, input().split())) for _ in range(n)]
value = [0] * (1 << n)
for mask in range(1, 1 << n):
    top = mask.bit_length() - 1
    rest = mask ^ 1 << top
    value[mask] = value[rest] + sum(a[top][j] for j in range(top) if rest >> j & 1)
best = value[:]
for mask in range(1, 1 << n):
    part = (mask - 1) & mask
    while part:
        if value[part] + best[mask ^ part] > best[mask]:
            best[mask] = value[part] + best[mask ^ part]
        part = (part - 1) & mask
print(best[-1])`, inputs: ['3\n0 7 -3\n7 0 2\n-3 2 0', '2\n0 -4\n-4 0'], gen: '(lambda n: (lambda t: f"{n}\\n" + "\\n".join(" ".join(str(t[min(i, j), max(i, j)] if i != j else 0) for j in range(n)) for i in range(n)))({(i, j): R.randint(-9, 9) for i in range(n) for j in range(i + 1, n)}))(R.randint(1, 6))' }),

  h('Practice: row patterns', 'Practice: row patterns'),
  fn({ en: 'Classroom rows of `.` (seat) and `#` (broken). Nobody may sit where he can look at a neighbour to the left, right, upper left or upper right. Return the most students. State: the pattern of the last row.', hi: 'Classroom ki rows `.` (seat) aur `#` (tooti). Koi aise na baithe ki baayen, daayen, upar-baayen ya upar-daayen padosi dikhe. Zyada se zyada students return karo. State: pichhli row ka pattern.', sig: 'exam_students(rows)', one: true,
    sol: c`def exam_students(rows):
    m = len(rows[0])
    level = {0: 0}                                       # pattern of the row above -> most students
    for row in rows:
        seats = sum(1 << j for j, ch in enumerate(row) if ch == ".")
        new = {}
        for mask in range(1 << m):
            if mask & ~seats or mask & mask >> 1:
                continue
            new[mask] = mask.bit_count() + max(k for up, k in level.items() if not (up << 1 | up >> 1) & mask)
        level = new
    return max(level.values())`, ref: c`def exam_students(rows):
    cells = [(i, j) for i, r in enumerate(rows) for j, ch in enumerate(r) if ch == "."]
    def go(k, used):
        if k == len(cells):
            return 0
        i, j = cells[k]
        b = go(k + 1, used)
        if not used & {(i, j - 1), (i - 1, j - 1), (i - 1, j + 1)}:
            b = max(b, 1 + go(k + 1, used | {(i, j)}))
        return b
    return go(0, frozenset())`, gen: '(lambda n, m: ["".join(R.choice("..#") for _ in range(m)) for _ in range(n)])(R.randint(1, 3), R.randint(1, 5))', ex: ['exam_students([\'.....\', \'.....\', \'...##\']) == 8', 'exam_students([\'.#..\', \'..#.\', \'..#.\']) == 6'] }),
  fn({ en: '**Dominoes everywhere.** In how many ways can a board with n rows and m columns (m ≤ 8) be covered completely with dominoes 1 × 2? State: which cells of the next row are already covered from above.', hi: '**Har jagah dominoes.** n rows aur m columns (m ≤ 8) ka board 1 × 2 dominoes se poora kitne tareekon se dhak sakte hain? State: agli row ke kaunse cells upar se dhake hain.', sig: 'cover_board(n, m)',
    sol: c`def cover_board(n, m):
    def fill(j, here, down):                          # all ways to complete a row; down: what hangs over
        if j == m:
            yield down
        elif here >> j & 1:
            yield from fill(j + 1, here, down)
        else:
            yield from fill(j + 1, here, down | 1 << j)               # upright
            if j + 1 < m and not here >> j + 1 & 1:
                yield from fill(j + 2, here, down)                    # lying

    after = [list(fill(0, mask, 0)) for mask in range(1 << m)]
    ways = {0: 1}
    for _ in range(n):
        new = {}
        for mask, w in ways.items():
            for t in after[mask]:
                new[t] = new.get(t, 0) + w
        ways = new
    return ways.get(0, 0)`, ref: c`def cover_board(n, m):
    from functools import lru_cache
    @lru_cache(None)
    def go(k, mask):
        if k == n * m:
            return int(mask == 0)
        if mask & 1:
            return go(k + 1, mask >> 1)
        r = go(k + 1, (mask | 1 << m) >> 1)
        if k % m < m - 1 and not mask & 2:
            r += go(k + 1, (mask | 2) >> 1)
        return r
    return go(0, 0)`, gen: '(R.randint(1, 6), R.randint(1, 5))', ex: ['cover_board(2, 3) == 3', 'cover_board(4, 4) == 36', 'cover_board(3, 3) == 0'] }),
  fn({ en: 'Paint a grid with m rows (≤ 4) and n columns in three colours, neighbours always different. Count the ways mod 10⁹ + 7. State: the colours of one column.', hi: 'm rows (≤ 4) aur n columns ki grid teen rangon se rango, padosi hamesha alag. Tareeke mod 10⁹ + 7 gino. State: ek column ke rang.', sig: 'colour_grid(m, n)',
    sol: c`from itertools import product

def colour_grid(m, n):
    MOD = 10 ** 9 + 7
    cols = [q for q in product(range(3), repeat=m) if all(a != b for a, b in zip(q, q[1:]))]
    fits = {q: [r for r in cols if all(a != b for a, b in zip(q, r))] for q in cols}
    ways = dict.fromkeys(cols, 1)
    for _ in range(n - 1):
        ways = {q: sum(ways[r] for r in fits[q]) % MOD for q in cols}
    return sum(ways.values()) % MOD`, ref: c`def colour_grid(m, n):
    d = {(): 1}
    for k in range(m * n):
        e = {}
        for q, w in d.items():
            for x in range(3):
                if (k % m and q[-1] == x) or (k >= m and q[0] == x):
                    continue
                t = (q + (x,))[-m:]
                e[t] = e.get(t, 0) + w
        d = e
    return sum(d.values()) % (10 ** 9 + 7)`, n: 20, gen: '(R.randint(1, 4), R.randint(1, 6))', ex: ['colour_grid(4, 6) == 379602', 'colour_grid(3, 6) == 23346'] }),
);
