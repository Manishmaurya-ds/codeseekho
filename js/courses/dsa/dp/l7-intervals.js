// DSA › Dynamic programming › 7. Interval DP. Original lesson for CodeSeekho.
import { c, p, h, tip, warn, ex, quiz, mcq, fn, prog, lesson } from '../kit.js';

export default lesson('dp-intervals', 'Interval DP: which step comes last?', 'Interval DP: aakhri kadam kaunsa?',
  p(`Three matrices A (10 × 30), B (30 × 5), C (5 × 60). The product A·B·C is the same however you put the brackets, but the work is not: a product of p × q and q × r costs p · q · r multiplications.

- (A·B)·C: 10·30·5 + 10·5·60 = 1500 + 3000 = **4500**
- A·(B·C): 30·5·60 + 10·30·60 = 9000 + 18 000 = **27 000**

Six times as much for a wrong bracket! With n matrices the number of bracketings grows like 4ⁿ. So: which one is best?

Ask for the **last** multiplication. It splits the chain i … j at some place k into two parts. Both parts must be done as cheaply as possible, so:

\`best[i][j] = min over k of best[i][k] + best[k+1][j] + d[i]·d[k+1]·d[j+1]\`

This is **interval DP**: a cell for each interval, and one tries all places for the last step. n²/2 intervals, up to n splits: O(n³).`,
    `Teen matrices A (10 × 30), B (30 × 5), C (5 × 60). Product A·B·C brackets kaise bhi lagao same hai, par kaam nahi: p × q aur q × r ka product p · q · r multiplications leta hai.

- (A·B)·C: 10·30·5 + 10·5·60 = 1500 + 3000 = **4500**
- A·(B·C): 30·5·60 + 10·30·60 = 9000 + 18,000 = **27,000**

Galat bracket se chhe guna kaam! n matrices mein bracketings 4ⁿ ki tarah badhti hain. To best kaunsi?

**Aakhri** multiplication poochho. Wo chain i … j ko kisi jagah k par do hisson mein baantti hai. Dono hisse jitna saste ho sake karne hain, to:

\`best[i][j] = k par min best[i][k] + best[k+1][j] + d[i]·d[k+1]·d[j+1]\`

Yahi **interval DP** hai: har interval ka ek cell, aur aakhri kadam ki saari jagah aazmate hain. n²/2 intervals, n tak splits: O(n³).`),
  ex('Fill by length, then read off the brackets', 'Length se bharo, phir brackets padho', c`d = [10, 30, 5, 60, 8]                         # matrix i has d[i] rows and d[i + 1] columns
n = len(d) - 1
best = [[0] * n for _ in range(n)]
cut = [[0] * n for _ in range(n)]
for size in range(2, n + 1):                   # short chains first
    for i in range(n - size + 1):
        j = i + size - 1
        best[i][j], cut[i][j] = min((best[i][k] + best[k + 1][j] + d[i] * d[k + 1] * d[j + 1], k) for k in range(i, j))
for row in best:
    print(*[f"{x:>6}" for x in row])

def brackets(i, j):
    if i == j:
        return "ABCD"[i]
    k = cut[i][j]
    return "(" + brackets(i, k) + brackets(k + 1, j) + ")"

print(brackets(0, n - 1), best[0][n - 1])`,
    `- The order of the loops is the important thing: when \`best[i][j]\` is computed, all shorter intervals must be ready. Either loop over the **length**, or let i run from the end to the beginning and j from i upwards.
- \`cut\` stores the best last step; with it the solution can be read off recursively.`,
    `- Loops ka kram zaroori hai: \`best[i][j]\` nikaalte waqt saare chhote intervals taiyaar hone chahiye. Ya to **length** par loop, ya i ko ant se shuru tak aur j ko i se upar chalao.
- \`cut\` best aakhri kadam rakhta hai; usse solution recursion se padh sakte ho.`),
  h('Last instead of first', 'Pehle ke bajaye aakhri'),
  p(`**Bursting balloons.** Bursting balloon k brings left · k · right, where left and right are its neighbours *at that moment*. If you ask "which one is burst **first**?", the two sides afterwards touch each other and disturb each other. If you ask "which one is burst **last** in this interval?", then its neighbours are the fixed borders of the interval, and the two sides are independent. **Whenever an interval DP doesn't work, turn the question round.**`,
    `**Balloons phodna.** Balloon k phodne par left · k · right milta hai, jahan left aur right *us waqt* ke padosi hain. "Kaunsa **pehle** phoota?" poochho to dono taraf baad mein ek doosre ko chhoote aur bigadte hain. "Is interval mein kaunsa **aakhri** phoota?" poochho to uske padosi interval ki pakki borders hain, aur dono taraf swatantra. **Interval DP na chale to sawaal palat do.**`),
  tip(`Signs for interval DP: a row or circle of things; neighbours are joined, removed or cut; the cost depends on what is left at the edges; n ≤ 500 or so. For a **circle** write the list twice and look at all intervals of length n.`,
    `Interval DP ke ishaare: cheezon ki line ya circle; padosi jodte, hatate ya kaatte hain; kharcha kinaron par bachi cheez par nirbhar; n ≤ 500 ke aas-paas. **Circle** ke liye list do baar likho aur n length ke saare intervals dekho.`),

  quiz(
    mcq('Matrices of size 2 × 10, 10 × 3, 3 × 5. Smallest number of multiplications?', 'Matrices 2 × 10, 10 × 3, 3 × 5. Kam se kam multiplications?', ['90', '250', '60', '100'], 0, '(AB)C: 60 + 30 = 90; A(BC): 150 + 100 = 250.', '(AB)C: 60 + 30 = 90; A(BC): 150 + 100 = 250.'),
    mcq('How many ways are there to put brackets on a chain of 4 matrices?', '4 matrices ki chain par brackets lagane ke kitne tareeke?', ['5', '6', '4', '14'], 0, 'The Catalan numbers 1, 1, 2, 5, 14, …', 'Catalan numbers 1, 1, 2, 5, 14, …'),
    mcq('A convex polygon with 6 corners is cut into triangles by diagonals. How many diagonals?', '6 kono wale convex polygon ko diagonals se triangles mein kaata. Kitne diagonals?', ['3', '4', '6', '9'], 0, 'Always n − 3 diagonals and n − 2 triangles.', 'Hamesha n − 3 diagonals aur n − 2 triangles.'),
    mcq('Why is the table filled by growing length?', 'Table badhti length se kyun bharte hain?', [['Every interval needs only shorter ones', 'Har interval ko sirf chhote chahiye'], ['It looks nicer', 'Achha dikhta hai'], ['Otherwise it would be O(n⁴)', 'Warna O(n⁴) hota']], 0, 'With another wrong order you would read cells that aren\'t ready.', 'Galat kram mein aise cells padhte jo taiyaar nahi.'),
  ),

  h('Practice: chains and polygons', 'Practice: chains aur polygons'),
  fn({ en: '**Matrix chain.** Matrix i has d[i] rows and d[i+1] columns. Return the smallest number of multiplications.', hi: '**Matrix chain.** Matrix i mein d[i] rows aur d[i+1] columns. Multiplications ki sabse kam ginti return karo.', sig: 'chain_cost(d)', one: true,
    sol: c`def chain_cost(d):
    n = len(d) - 1
    best = [[0] * n for _ in range(n)]
    for size in range(2, n + 1):
        for i in range(n - size + 1):
            j = i + size - 1
            best[i][j] = min(best[i][k] + best[k + 1][j] + d[i] * d[k + 1] * d[j + 1] for k in range(i, j))
    return best[0][n - 1]`, ref: c`def chain_cost(d):
    if len(d) < 3:
        return 0
    return min(d[i - 1] * d[i] * d[i + 1] + chain_cost(d[:i] + d[i + 1:]) for i in range(1, len(d) - 1))`, gen: 'rand_list(R, R.randint(2, 7), 1, 12)', ex: ['chain_cost([10, 30, 5, 60]) == 4500'] }),
  fn({ en: '**With brackets.** Return the best bracketing as string: matrix i is `A`, `B`, …; every product in one pair of round brackets, for example `"((AB)C)"`; a single matrix without brackets. Any best one is accepted.', hi: '**Brackets ke saath.** Best bracketing string mein return karo: matrix i `A`, `B`, …; har product ek jodi gol brackets mein, jaise `"((AB)C)"`; akeli matrix bina brackets. Koi bhi best chalegi.', sig: 'chain_brackets(d)', one: true, mode: 'lambda g, w, a: (lambda f: f(g) == f(w))(lambda t: (lambda st: [st.append((a[0]["ABCDEFGH".index(ch)], a[0]["ABCDEFGH".index(ch) + 1], 0)) if ch.isalpha() else (lambda y, x: st.append((x[0], y[1], x[2] + y[2] + x[0] * x[1] * y[1])) if x[1] == y[0] else st.append((0, 0, -1)))(st.pop(), st.pop()) if ch == ")" else None for ch in t] and st[0] if [ch for ch in t if ch.isalpha()] == list("ABCDEFGH"[:len(a[0]) - 1]) and len(st) <= 1 else None)([]))',
    sol: c`def chain_brackets(d):
    n = len(d) - 1
    best, cut = [[0] * n for _ in range(n)], [[0] * n for _ in range(n)]
    for i in range(n - 1, -1, -1):
        for j in range(i + 1, n):
            best[i][j], cut[i][j] = min((best[i][k] + best[k + 1][j] + d[i] * d[k + 1] * d[j + 1], k) for k in range(i, j))

    def show(i, j):
        if i == j:
            return chr(65 + i)
        k = cut[i][j]
        return "(" + show(i, k) + show(k + 1, j) + ")"

    return show(0, n - 1)`, gen: 'rand_list(R, R.randint(2, 7), 1, 12)', ex: ['chain_brackets([10, 30, 5, 60]) == "((AB)C)"', 'chain_brackets([4, 7]) == "A"'] }),
  fn({ en: '**Minimum triangulation.** Corners of a convex polygon in order, points `[x, y]`. Cut it into triangles by diagonals that don\'t cross; return the smallest total length of the **diagonals**. (Cell i, j: the part of the polygon between corner i and corner j; the triangle on the side i–j has some third corner k.)', hi: '**Minimum triangulation.** Convex polygon ke kone kram mein, points `[x, y]`. Na kaatne wale diagonals se triangles mein kaato; **diagonals** ki sabse kam kul length return karo. (Cell i, j: kone i aur j ke beech ka hissa; side i–j wale triangle ka teesra kona k.)', sig: 'cheapest_triangles(corners)', one: true, mode: 'float',
    sol: c`from math import dist

def cheapest_triangles(corners):
    n = len(corners)
    best = [[0.0] * n for _ in range(n)]

    def diagonal(i, j):                               # sides of the polygon cost nothing
        return 0.0 if (j - i) % n in (1, n - 1) else dist(corners[i], corners[j])

    for i in range(n - 1, -1, -1):
        for j in range(i + 2, n):
            best[i][j] = min(best[i][k] + best[k][j] + diagonal(i, k) + diagonal(k, j) for k in range(i + 1, j))
    return best[0][n - 1]`, ref: c`def cheapest_triangles(corners):
    from math import dist
    def go(p):
        if len(p) < 4:
            return 0.0
        return min(dist(p[i - 1], p[(i + 1) % len(p)]) + go(p[:i] + p[i + 1:]) for i in range(len(p)))
    return go(corners)`, gen: '(lambda ks: [[(0, 0), (4, -1), (9, 0), (11, 3), (10, 7), (6, 9), (1, 7), (-1, 3)][k] for k in ks])(sorted(R.sample(range(8), R.randint(3, 8))))', ex: ['cheapest_triangles([[0, 0], [3, 0], [3, 4], [0, 4]]) == 5.0', 'cheapest_triangles([[0, 0], [1, 0], [0, 1]]) == 0.0'] }),
  fn({ en: 'Each corner carries a number; a triangle costs the product of its three numbers. Return the smallest total cost of a triangulation.', hi: 'Har kone par ek number; triangle ka kharcha uske teen numbers ka product. Triangulation ka sabse kam kul kharcha return karo.', sig: 'triangle_products(v)', one: true,
    sol: c`def triangle_products(v):
    n = len(v)
    best = [[0] * n for _ in range(n)]
    for i in range(n - 1, -1, -1):
        for j in range(i + 2, n):
            best[i][j] = min(best[i][k] + best[k][j] + v[i] * v[k] * v[j] for k in range(i + 1, j))
    return best[0][-1]`, ref: c`def triangle_products(v):
    if len(v) < 3:
        return 0
    return min(v[i - 1] * v[i] * v[(i + 1) % len(v)] + triangle_products(v[:i] + v[i + 1:]) for i in range(len(v))) if len(v) > 3 else v[0] * v[1] * v[2]`, gen: 'rand_list(R, R.randint(3, 7), 1, 9)', ex: ['triangle_products([8, 8, 7, 5, 5, 7, 5]) == 1075', 'triangle_products([7, 9, 7, 5, 6, 5, 6]) == 1140'] }),
  fn({ en: 'A stick of length n must be cut at all places `cuts` in an order you choose; each cut costs the length of the piece being cut. Return the smallest total cost.', hi: 'n lambi stick ko `cuts` ki saari jagah apne kram mein kaatna hai; har cut ka kharcha us waqt ke tukde ki length. Sabse kam kul kharcha return karo.', sig: 'stick_cost(n, cuts)',
    sol: c`def stick_cost(n, cuts):
    c = [0] + sorted(cuts) + [n]
    m = len(c)
    best = [[0] * m for _ in range(m)]
    for i in range(m - 1, -1, -1):
        for j in range(i + 2, m):
            best[i][j] = c[j] - c[i] + min(best[i][k] + best[k][j] for k in range(i + 1, j))
    return best[0][-1]`, ref: c`def stick_cost(n, cuts):
    from itertools import permutations
    best = 10 ** 9
    for q in permutations(cuts):
        at, s = [0, n], 0
        for x in q:
            a, b = max(y for y in at if y < x), min(y for y in at if y > x)
            s += b - a
            at.append(x)
        best = min(best, s)
    return best`, gen: '(lambda n: (n, R.sample(range(1, n), R.randint(1, min(5, n - 1)))))(R.randint(3, 25))', ex: ['stick_cost(22, [6, 10, 16, 17, 12]) == 55', 'stick_cost(25, [13, 9, 17, 10, 12]) == 56'] }),
  fn({ en: '**Joining neighbouring heaps.** Heaps of slime in a row; joining two **neighbours** of sizes x, y costs x + y. Return the smallest total cost until one heap is left.', hi: '**Padosi dher jodna.** Slime ke dher ek line mein; x, y size ke do **padosi** jodne ka kharcha x + y. Ek dher bachne tak sabse kam kul kharcha return karo.', sig: 'join_neighbours(a)', one: true,
    sol: c`def join_neighbours(a):
    n, prefix = len(a), [0]
    for x in a:
        prefix.append(prefix[-1] + x)
    best = [[0] * n for _ in range(n)]
    for i in range(n - 1, -1, -1):
        for j in range(i + 1, n):
            best[i][j] = prefix[j + 1] - prefix[i] + min(best[i][k] + best[k + 1][j] for k in range(i, j))
    return best[0][-1]`, ref: c`def join_neighbours(a):
    if len(a) == 1:
        return 0
    return min(a[i] + a[i + 1] + join_neighbours(a[:i] + [a[i] + a[i + 1]] + a[i + 2:]) for i in range(len(a) - 1))`, gen: 'rand_list(R, R.randint(1, 7), 1, 20)', ex: ['join_neighbours([10, 20, 30, 40]) == 190'] }),
  fn({ en: 'Now always exactly **k** neighbouring piles are joined into one (cost = their sum). Return the smallest cost until one pile is left, or -1. (Possible only if (n − 1) is divisible by k − 1.)', hi: 'Ab hamesha theek **k** padosi dher ek mein judte hain (kharcha = unka jod). Ek dher bachne tak sabse kam kharcha ya -1 return karo. (Mumkin tabhi jab (n − 1), k − 1 se divide ho.)', sig: 'merge_by_k(piles, k)',
    sol: c`def merge_by_k(piles, k):
    n = len(piles)
    if (n - 1) % (k - 1):
        return -1
    prefix = [0]
    for x in piles:
        prefix.append(prefix[-1] + x)
    best = [[0] * n for _ in range(n)]            # as few piles as possible in i … j
    for i in range(n - 1, -1, -1):
        for j in range(i + k - 1, n):
            best[i][j] = min(best[i][m] + best[m + 1][j] for m in range(i, j, k - 1))
            if (j - i) % (k - 1) == 0:            # then the last k piles become one
                best[i][j] += prefix[j + 1] - prefix[i]
    return best[0][-1]`, ref: c`def merge_by_k(piles, k):
    if len(piles) == 1:
        return 0
    if len(piles) < k:
        return -1
    o = [(sum(piles[i:i + k]), merge_by_k(piles[:i] + [sum(piles[i:i + k])] + piles[i + k:], k)) for i in range(len(piles) - k + 1)]
    o = [a + b for a, b in o if b >= 0]
    return min(o, default=-1)`, gen: '(rand_list(R, R.randint(1, 7), 1, 9), R.randint(2, 4))', ex: ['merge_by_k([9, 6, 7, 1, 7, 8, 1], 2) == 108', 'merge_by_k([8, 1, 4, 9, 5, 2, 5], 4) == 53'] }),

  h('Practice: removing and printing', 'Practice: hatana aur print karna'),
  fn({ en: 'Bursting balloon i brings left · nums[i] · right (missing neighbours count as 1). Return the most coins for bursting all.', hi: 'Balloon i phodne par left · nums[i] · right (padosi na ho to 1). Saare phodne ke sabse zyada coins return karo.', sig: 'burst_all(nums)', one: true,
    sol: c`def burst_all(nums):
    a = [1] + nums + [1]
    n = len(a)
    best = [[0] * n for _ in range(n)]               # everything strictly between i and j is burst
    for i in range(n - 1, -1, -1):
        for j in range(i + 2, n):
            best[i][j] = max(best[i][k] + a[i] * a[k] * a[j] + best[k][j] for k in range(i + 1, j))     # k is the LAST one
    return best[0][-1]`, ref: c`def burst_all(nums):
    if not nums:
        return 0
    g = lambda i: nums[i] if 0 <= i < len(nums) else 1
    return max(g(i - 1) * nums[i] * g(i + 1) + burst_all(nums[:i] + nums[i + 1:]) for i in range(len(nums)))`, gen: 'rand_list(R, R.randint(1, 6), 0, 9)', ex: ['burst_all([9, 5, 9, 4, 5, 5]) == 1269', 'burst_all([3, 9, 6, 6, 7, 6]) == 1266'] }),
  fn({ en: 'A printer prints a run of one letter from place a to b in one step, over what is there. Return the fewest steps to print s.', hi: 'Printer ek step mein jagah a se b tak ek hi letter chhaapta hai, purane ke upar. s chhaapne ke kam se kam steps return karo.', sig: 'print_steps(s)', one: true,
    sol: c`def print_steps(s):
    n = len(s)
    best = [[0] * (n + 1) for _ in range(n + 1)]
    for i in range(n - 1, -1, -1):
        for j in range(i, n):
            best[i][j] = 1 + (best[i + 1][j] if i < j else 0)       # print s[i] alone
            for k in range(i + 1, j + 1):
                if s[k] == s[i]:                                    # s[i] and s[k] in the same step
                    best[i][j] = min(best[i][j], (best[i + 1][k - 1] if k > i + 1 else 0) + best[k][j])
    return best[0][n - 1]`, ref: c`def print_steps(s):
    n = len(s)
    start = "." * n
    level, seen, k = {start}, {start}, 0
    while s not in level:
        level = {t[:i] + ch * (j - i) + t[j:] for t in level for i in range(n) for j in range(i + 1, n + 1) for ch in set(s)} - seen
        seen |= level
        k += 1
    return k`, n: 25, gen: 'rand_str(R, R.randint(1, 5), "abc")', ex: ['print_steps(\'cbabc\') == 3', 'print_steps(\'cbcba\') == 4'] }),
  fn({ en: 'Remove k neighbouring boxes of the same colour: k · k points; the rest closes up. Return the most points. State: interval and how many boxes of the colour of box i hang on its left side.', hi: 'Same colour ke k padosi boxes hatao: k · k points; baaki paas aa jaate hain. Sabse zyada points return karo. State: interval aur box i ke colour ke kitne boxes uske baayen latke hain.', sig: 'box_points(boxes)', one: true,
    sol: c`from functools import lru_cache

def box_points(boxes):
    @lru_cache(None)
    def go(i, j, extra):                              # boxes i … j, with "extra" boxes like boxes[i] in front of it
        if i > j:
            return 0
        best = (extra + 1) ** 2 + go(i + 1, j, 0)     # remove box i with its group now
        for k in range(i + 1, j + 1):
            if boxes[k] == boxes[i]:                  # or clear what is between and join them
                best = max(best, go(i + 1, k - 1, 0) + go(k, j, extra + 1))
        return best

    return go(0, len(boxes) - 1, 0)`, ref: c`def box_points(boxes):
    from functools import lru_cache
    @lru_cache(None)
    def go(t):
        best, i = 0, 0
        while i < len(t):
            j = i
            while j < len(t) and t[j] == t[i]:
                j += 1
            best = max(best, (j - i) ** 2 + go(t[:i] + t[j:]))
            i = j
        return best
    return go(tuple(boxes))`, gen: 'rand_list(R, R.randint(1, 8), 1, 3)', ex: ['box_points([1, 3, 1, 1, 1, 1, 3, 3]) == 30', 'box_points([1, 3, 3, 1, 3, 2, 1, 3]) == 20'] }),
  fn({ en: 'One move removes a contiguous part that is a palindrome; the rest closes up. Return the fewest moves to remove everything.', hi: 'Ek move ek contiguous palindrome hissa hatata hai; baaki paas aata hai. Sab hatane ke kam se kam moves return karo.', sig: 'palindrome_removals(a)', one: true,
    sol: c`def palindrome_removals(a):
    n = len(a)
    best = [[1] * n for _ in range(n)]
    for i in range(n - 1, -1, -1):
        for j in range(i + 1, n):
            best[i][j] = min(best[i][k] + best[k + 1][j] for k in range(i, j))
            if a[i] == a[j]:                         # both ends go together with the last move inside
                best[i][j] = min(best[i][j], best[i + 1][j - 1] if j > i + 1 else 1)
    return best[0][-1]`, ref: c`def palindrome_removals(a):
    level, k = {tuple(a)}, 0
    while () not in level:
        level = {t[:i] + t[j:] for t in level for i in range(len(t)) for j in range(i + 1, len(t) + 1) if t[i:j] == t[i:j][::-1]}
        k += 1
    return k`, n: 40, gen: 'rand_list(R, R.randint(1, 8), 1, 3)', ex: ['palindrome_removals([3, 2, 3, 2, 3, 3, 2, 1]) == 3', 'palindrome_removals([3, 3, 3, 3, 3, 3, 2, 2]) == 2'] }),
  fn({ en: 'Encode s with `k[part]` = part repeated k times (nesting allowed), only where it makes the string shorter. Return the **length** of the shortest code.', hi: 's ko `k[part]` = part k baar (andar-andar bhi) se encode karo, sirf jahan chhoti bane. Sabse chhote code ki **length** return karo.', sig: 'packed_size(s)', one: true,
    sol: c`def packed_size(s):
    n = len(s)
    best = [[0] * (n + 1) for _ in range(n + 1)]
    for i in range(n - 1, -1, -1):
        for j in range(i + 1, n + 1):
            part, size = s[i:j], j - i
            result = min([size] + [best[i][k] + best[k][j] for k in range(i + 1, j)])
            period = (part + part).find(part, 1)                  # smallest shift that gives the same text
            if period < size:
                result = min(result, len(str(size // period)) + 2 + best[i][i + period])
            best[i][j] = result
    return best[0][n]`, ref: c`def packed_size(s):
    from functools import lru_cache
    @lru_cache(None)
    def f(t):
        o = [len(t)] + [f(t[:k]) + f(t[k:]) for k in range(1, len(t))]
        for k in range(1, len(t)):
            if len(t) % k == 0 and t[:k] * (len(t) // k) == t:
                o.append(len(str(len(t) // k)) + 2 + f(t[:k]))
        return min(o)
    return f(s)`, gen: 'R.choice([rand_str(R, R.randint(1, 8), "ab"), rand_str(R, R.randint(1, 3), "ab") * R.randint(1, 5)])', ex: ['packed_size(\'baabaabaabaabaa\') == 6', 'packed_size(\'bbbbbbbbbbbbbbb\') == 5'] }),
  fn({ en: 'In step i take a number from the left or right end of `nums` and get mult[i] · number. m = len(mult) ≤ len(nums). Return the largest total. State: step and how many were taken from the left.', hi: 'Step i mein `nums` ke baayen ya daayen sire se number lo, mult[i] · number milta hai. m = len(mult) ≤ len(nums). Sabse bada total return karo. State: step aur baayen se kitne liye.', sig: 'ends_with_factors(nums, mult)',
    sol: c`def ends_with_factors(nums, mult):
    n, m = len(nums), len(mult)
    best = [0] * (m + 1)                                 # best[left] from step i on
    for i in range(m - 1, -1, -1):
        best = [max(mult[i] * nums[left] + best[left + 1], mult[i] * nums[n - 1 - (i - left)] + best[left]) for left in range(i + 1)]
    return best[0]`, ref: c`def ends_with_factors(nums, mult):
    if not mult:
        return 0
    return max(mult[0] * nums[0] + ends_with_factors(nums[1:], mult[1:]), mult[0] * nums[-1] + ends_with_factors(nums[:-1], mult[1:]))`, gen: '(lambda n: (rand_list(R, n, -9, 9), rand_list(R, R.randint(1, n), -9, 9)))(R.randint(1, 8))', ex: ['ends_with_factors([6, 0, 2, 8, 5, -6, 3, -4], [2, -4, 6, 6, 8]) == 112', 'ends_with_factors([2, 4, 9, 8, -7], [8, 8]) == 48'] }),
);
