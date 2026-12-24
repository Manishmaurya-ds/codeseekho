// DSA › Dynamic programming › 3. Knapsack. Original lesson for CodeSeekho.
import { c, p, h, tip, warn, ex, quiz, mcq, fn, prog, lesson } from '../kit.js';

export default lesson('dp-knapsack', 'Knapsack: choose under a limit', 'Knapsack: limit ke andar chunna',
  p(`A trekking bag holds 7 kg. Tent 4 kg (value 9), cooker 3 kg (value 6), camera 2 kg (value 5), book 5 kg (value 10). Things can't be cut. What do you pack?

Trying all subsets costs 2ⁿ. With DP we ask: **best[c] = largest value with a bag of size c**, and we allow the things **one after another**. For each new thing there are two possibilities: leave it (value stays), or take it (its value + the best for the space that is left, *without* this thing).

Time: number of things × capacity, O(n · C). So knapsack is fast if the capacity is a moderate number (up to some hundred thousand). For C = 10¹² it doesn't help.`,
    `Trekking bag mein 7 kg aata hai. Tent 4 kg (value 9), cooker 3 kg (value 6), camera 2 kg (value 5), kitaab 5 kg (value 10). Cheezein kaat nahi sakte. Kya pack karoge?

Saare subsets aazmana 2ⁿ. DP mein poochhte hain: **best[c] = c size ke bag mein sabse badi value**, aur cheezein **ek-ek karke** allow karte hain. Har nayi cheez ke do option: chhodo (value wahi), ya lo (uski value + bachi jagah ka best, *is cheez ke bina*).

Time: cheezon ki ginti × capacity, O(n · C). To knapsack tab tez hai jab capacity theek-thaak ho (kuch lakh tak). C = 10¹² mein madad nahi.`),
  ex('One row that is overwritten', 'Ek row jo overwrite hoti hai', c`things = [("tent", 4, 9), ("cooker", 3, 6), ("camera", 2, 5), ("book", 5, 10)]
C = 7

best = [0] * (C + 1)
print("start  ", best)
for name, kg, value in things:
    for c in range(C, kg - 1, -1):                       # from LARGE to small: each thing only once
        best[c] = max(best[c], best[c - kg] + value)
    print(f"{name:<7}", best)

wrong = [0] * (C + 1)
for name, kg, value in things:
    for c in range(kg, C + 1):                           # from small to large: each thing any number of times
        wrong[c] = max(wrong[c], wrong[c - kg] + value)
print("upwards", wrong)`,
    `- The **direction of the inner loop** decides everything. Downwards, best[c − kg] is still the value *without* this thing: every thing at most once (**0/1 knapsack**).
- Upwards, best[c − kg] may contain the thing already: any number of copies (**unbounded knapsack**). Both are useful, but you must know which one you want.
- Result: 15 (tent + cooker). With copies 16 is possible (2 cameras + 1 cooker).`,
    `- **Andar ke loop ki direction** sab tay karti hai. Neeche ki taraf best[c − kg] abhi bhi *is cheez ke bina* wali value hai: har cheez zyada se zyada ek baar (**0/1 knapsack**).
- Upar ki taraf best[c − kg] mein cheez pehle se ho sakti hai: kitni bhi copies (**unbounded knapsack**). Dono kaam ke hain, par pata hona chahiye kaunsa chahiye.
- Result: 15 (tent + cooker). Copies ke saath 16 mumkin hai (2 camera + 1 cooker).`),
  h('The family', 'Parivaar'),
  p(`| Question | Cell | Formula |
|---|---|---|
| largest value | best[c] | max(…, best[c − w] + v) |
| can the sum be hit exactly? | ok[c] | ok[c] or ok[c − w] |
| in how many ways? | ways[c] | ways[c] + ways[c − w] |
| fewest things | few[c] | min(…, few[c − w] + 1) |

**Order of the loops when counting.** Things outside, amounts inside: 1 + 2 and 2 + 1 are counted **once** (combinations). Amounts outside, things inside: they are counted **twice** (ordered lists).

**Bitset trick.** "Which sums are possible?" fits into one big integer: bit s = 1 means "s is possible". Adding a number x is one line: \`bits |= bits << x\`. In Python that is dozens of times faster than a loop.`,
    `| Sawaal | Cell | Formula |
|---|---|---|
| sabse badi value | best[c] | max(…, best[c − w] + v) |
| kya theek jod ban sakta hai? | ok[c] | ok[c] or ok[c − w] |
| kitne tareekon se? | ways[c] | ways[c] + ways[c − w] |
| kam se kam cheezein | few[c] | min(…, few[c − w] + 1) |

**Ginte waqt loops ka kram.** Cheezein bahar, rakam andar: 1 + 2 aur 2 + 1 **ek baar** (combinations). Rakam bahar, cheezein andar: **do baar** (kram wali lists).

**Bitset trick.** "Kaunse jod mumkin hain?" ek bade integer mein aa jaata hai: bit s = 1 matlab "s mumkin". Number x jodna ek line: \`bits |= bits << x\`. Python mein ye loop se dusiyon guna tez hai.`),
  warn(`"Exactly" and "at most" need different beginnings. At most c: all cells start with 0. Exactly c: only cell 0 is allowed, all others start with "impossible" (−∞ or False).`,
    `"Theek" aur "zyada se zyada" ki shuruaat alag hai. Zyada se zyada c: saare cells 0 se. Theek c: sirf cell 0 allowed, baaki "asambhav" (−∞ ya False) se.`),

  quiz(
    mcq('The inner loop of a 0/1 knapsack runs upwards by mistake. What goes wrong?', '0/1 knapsack ka andar ka loop galti se upar ki taraf chala. Kya galat?', [['A thing can be used several times', 'Ek cheez kai baar use ho sakti hai'], ['Nothing', 'Kuch nahi'], ['The program doesn\'t end', 'Program khatam nahi hota']], 0, 'That is the unbounded version.', 'Wo unbounded version hai.'),
    mcq('Numbers 3, 5, 9. bits starts as 1. After `bits |= bits << x` for all of them, how many bits are set?', 'Numbers 3, 5, 9. bits 1 se shuru. Sab par `bits |= bits << x` ke baad kitne bits set?', ['8', '3', '18', '4'], 0, 'Sums 0, 3, 5, 8, 9, 12, 14, 17: all different.', 'Jod 0, 3, 5, 8, 9, 12, 14, 17: sab alag.'),
    mcq('100 things, capacity 10¹⁵, but all values ≤ 100. What could you do?', '100 cheezein, capacity 10¹⁵, par saari values ≤ 100. Kya karoge?', [['Turn the table round: least[v] = smallest weight for the value v', 'Table palto: least[v] = value v ke liye sabse kam weight'], ['Nothing', 'Kuch nahi'], ['Greedy', 'Greedy']], 0, 'The total value is at most 10 000: small table.', 'Kul value zyada se zyada 10,000: chhoti table.'),
  ),

  h('Practice: the classics', 'Practice: classics'),
  fn({ en: '**0/1 knapsack.** Return `(largest value, sorted indices of the chosen things)`; any best choice is accepted. For walking back you need the whole table.', hi: '**0/1 knapsack.** `(sabse badi value, chuni cheezon ke sorted indices)` return karo; koi bhi best choice chalegi. Peeche chalne ke liye poori table chahiye.', sig: 'pack_bag(weights, values, capacity)', mode: 'lambda g, w, a: g[0] == w[0] == sum(a[1][i] for i in g[1]) and len(set(g[1])) == len(g[1]) and sum(a[0][i] for i in g[1]) <= a[2]',
    sol: c`def pack_bag(weights, values, capacity):
    n = len(weights)
    best = [[0] * (capacity + 1)]                      # best[i][c]: only the first i things are allowed
    for w, v in zip(weights, values):
        last = best[-1]
        best.append([last[c] if c < w else max(last[c], last[c - w] + v) for c in range(capacity + 1)])
    chosen, left = [], capacity
    for i in range(n, 0, -1):
        if best[i][left] != best[i - 1][left]:         # thing i made a difference: it was taken
            chosen.append(i - 1)
            left -= weights[i - 1]
    return best[n][capacity], chosen[::-1]`, ref: c`def pack_bag(weights, values, capacity):
    n = len(weights)
    ms = [m for m in range(1 << n) if sum(w for i, w in enumerate(weights) if m >> i & 1) <= capacity]
    m = max(ms, key=lambda m: sum(v for i, v in enumerate(values) if m >> i & 1))
    t = [i for i in range(n) if m >> i & 1]
    return sum(values[i] for i in t), t`, gen: '(lambda n: (rand_list(R, n, 1, 8), rand_list(R, n, 1, 20), R.randint(0, 20)))(R.randint(1, 8))', ex: ['pack_bag([4, 3, 2, 5], [9, 6, 5, 10], 7) == (15, [0, 1])'] }),
  fn({ en: '**Unbounded.** Each thing any number of times. Return the largest value.', hi: '**Unbounded.** Har cheez kitni bhi baar. Sabse badi value return karo.', sig: 'pack_copies(weights, values, capacity)',
    sol: c`def pack_copies(weights, values, capacity):
    best = [0] * (capacity + 1)
    for w, v in zip(weights, values):
        for c in range(w, capacity + 1):
            best[c] = max(best[c], best[c - w] + v)
    return best[capacity]`, ref: c`def pack_copies(weights, values, capacity):
    return max([0] + [v + pack_copies(weights, values, capacity - w) for w, v in zip(weights, values) if w <= capacity])`, gen: '(lambda n: (rand_list(R, n, 2, 7), rand_list(R, n, 1, 20), R.randint(0, 14)))(R.randint(1, 4))', ex: ['pack_copies([4, 3, 2], [9, 6, 5], 7) == 16'] }),
  fn({ en: '**Bounded.** Thing i exists `count[i]` times. Pack bundles of 1, 2, 4, … copies, so that O(log count) things replace count of them. Return the largest value.', hi: '**Bounded.** Cheez i `count[i]` baar hai. 1, 2, 4, … copies ke bundle banao, taaki count ki jagah O(log count) cheezein ho. Sabse badi value return karo.', sig: 'pack_limited(weights, values, count, capacity)',
    sol: c`def pack_limited(weights, values, count, capacity):
    best = [0] * (capacity + 1)
    for w, v, k in zip(weights, values, count):
        size = 1
        while k > 0:
            take = min(size, k)                      # bundles 1, 2, 4, …, rest: every number up to k is a sum of some
            for c in range(capacity, take * w - 1, -1):
                best[c] = max(best[c], best[c - take * w] + take * v)
            k -= take
            size *= 2
    return best[capacity]`, ref: c`def pack_limited(weights, values, count, capacity):
    if not weights:
        return 0
    return max(k * values[0] + pack_limited(weights[1:], values[1:], count[1:], capacity - k * weights[0]) for k in range(count[0] + 1) if k * weights[0] <= capacity)`, gen: '(lambda n: (rand_list(R, n, 1, 5), rand_list(R, n, 1, 9), rand_list(R, n, 0, 7), R.randint(0, 25)))(R.randint(1, 4))', ex: ['pack_limited([2, 3], [3, 5], [2, 1], 6) == 8'] }),
  fn({ en: '**Huge capacity, small values.** Capacity up to 10⁹, but the sum of the values is at most some thousand. least[v] = smallest weight with value exactly v.', hi: '**Badi capacity, chhoti values.** Capacity 10⁹ tak, par values ka jod kuch hazaar tak. least[v] = theek value v ke liye sabse kam weight.', sig: 'pack_heavy(weights, values, capacity)',
    sol: c`def pack_heavy(weights, values, capacity):
    total = sum(values)
    least = [0] + [float("inf")] * total
    for w, v in zip(weights, values):
        for x in range(total, v - 1, -1):
            least[x] = min(least[x], least[x - v] + w)
    return max(x for x in range(total + 1) if least[x] <= capacity)`, ref: c`def pack_heavy(weights, values, capacity):
    n = len(weights)
    return max(sum(values[i] for i in range(n) if m >> i & 1) for m in range(1 << n) if sum(weights[i] for i in range(n) if m >> i & 1) <= capacity)`, gen: '(lambda n: (rand_list(R, n, 1, 10 ** 9), rand_list(R, n, 1, 20), R.randint(1, 3 * 10 ** 9)))(R.randint(1, 8))', ex: ['pack_heavy([500000000, 700000000, 600000000], [5, 8, 4], 1100000000) == 9'] }),
  fn({ en: 'Can the numbers be split into two groups with the same sum? Use one big integer as bitset.', hi: 'Kya numbers same jod wale do groups mein bant sakte hain? Ek bade integer ko bitset ki tarah lo.', sig: 'two_equal_halves(nums)', one: true,
    sol: c`def two_equal_halves(nums):
    total, bits = sum(nums), 1
    if total % 2:
        return False
    for x in nums:
        bits |= bits << x
    return bool(bits >> total // 2 & 1)`, ref: c`def two_equal_halves(nums):
    return any(2 * sum(x for i, x in enumerate(nums) if m >> i & 1) == sum(nums) for m in range(1 << len(nums)))`, gen: 'rand_list(R, R.randint(1, 9), 1, 12)', big: '[(i * 37) % 100 + 1 for i in range(200)]', ex: ['two_equal_halves([2, 10, 12, 10, 2, 10, 11, 5, 5]) is False', 'two_equal_halves([8, 11, 4, 5, 9, 9, 4]) is True'] }),
  fn({ en: 'Put + or − before each stone weight. Return the smallest possible |result| (= smallest difference of two groups).', hi: 'Har stone weight ke aage + ya − rakho. Sabse chhota mumkin |result| return karo (= do groups ka sabse kam antar).', sig: 'smallest_difference(stones)', one: true,
    sol: c`def smallest_difference(stones):
    total, bits = sum(stones), 1
    for x in stones:
        bits |= bits << x
    half = total // 2
    while not bits >> half & 1:              # the possible sum nearest to the middle
        half -= 1
    return total - 2 * half`, ref: c`def smallest_difference(stones):
    s = {0}
    for x in stones:
        s = {y + x for y in s} | {y - x for y in s}
    return min(map(abs, s))`, gen: 'rand_list(R, R.randint(1, 10), 1, 25)', ex: ['smallest_difference([19, 14, 10, 11, 2, 16, 16, 19, 21, 23]) == 1', 'smallest_difference([7, 25, 6, 7, 3, 1, 9, 6]) == 0'] }),

  h('Practice: counting', 'Practice: ginna'),
  fn({ en: 'Put + or − before each number (≥ 0). In how many ways is the result `target`? (plus − minus = target and plus + minus = total, so plus is known.)', hi: 'Har number (≥ 0) ke aage + ya −. Kitne tareekon se result `target`? (plus − minus = target aur plus + minus = total, to plus pata hai.)', sig: 'sign_ways(nums, target)',
    sol: c`def sign_ways(nums, target):
    double = sum(nums) + target
    if double < 0 or double % 2:
        return 0
    goal = double // 2
    ways = [1] + [0] * goal
    for x in nums:
        for s in range(goal, x - 1, -1):
            ways[s] += ways[s - x]
    return ways[goal]`, ref: c`def sign_ways(nums, target):
    from itertools import product
    return sum(sum(a * b for a, b in zip(nums, q)) == target for q in product((1, -1), repeat=len(nums)))`, gen: '(rand_list(R, R.randint(1, 8), 0, 5), R.randint(-8, 8))', ex: ['sign_ways([1, 4, 4, 2, 4, 5, 3, 5], -4) == 17', 'sign_ways([2, 1, 3, 4, 5, 1, 3], 3) == 11'] }),
  prog({ en: '**Making change.** Read the amount n and the number m, then m different coins. Print the number of ways to make n (order doesn\'t matter, any number of each coin).', hi: '**Chhutta banana.** Rakam n aur m, phir m alag sikke padho. n banane ke tareekon ki ginti print karo (kram ka matlab nahi, har sikka kitni bhi baar).',
    sol: c`n, m = map(int, input().split())
ways = [1] + [0] * n
for coin in map(int, input().split()):          # coins outside: every combination is counted once
    for a in range(coin, n + 1):
        ways[a] += ways[a - coin]
print(ways[n])`, inputs: ['7 3\n2 3 4', '6 2\n1 5'], gen: '(lambda m: f"{R.randint(0, 60)} {m}\\n" + " ".join(map(str, R.sample(range(1, 15), m))))(R.randint(1, 5))' }),
  fn({ en: 'n dice with k faces each. Count the rolls with the sum `target`, mod 10⁹ + 7.', hi: 'k faces wale n dice. `target` jod wale rolls mod 10⁹ + 7 gino.', sig: 'dice_ways(n, k, target)',
    sol: c`def dice_ways(n, k, target):
    MOD = 10 ** 9 + 7
    ways = [1] + [0] * target
    for _ in range(n):
        new, window = [0] * (target + 1), 0          # window = ways[s - k] + … + ways[s - 1]
        for s in range(1, target + 1):
            window += ways[s - 1]
            if s > k:
                window -= ways[s - k - 1]
            new[s] = window % MOD
        ways = new
    return ways[target]`, ref: c`def dice_ways(n, k, target):
    from itertools import product
    return sum(sum(q) == target for q in product(range(1, k + 1), repeat=n)) % (10 ** 9 + 7)`, gen: '(R.randint(1, 5), R.randint(1, 6), R.randint(1, 25))', ex: ['dice_ways(5, 5, 19) == 185', 'dice_ways(4, 6, 15) == 140'] }),
  fn({ en: 'In how many ways is n a sum of x-th powers of **different** positive whole numbers? (mod 10⁹ + 7)', hi: 'n kitne tareekon se **alag** positive poore numbers ki x-vi powers ka jod hai? (mod 10⁹ + 7)', sig: 'power_sums(n, x)',
    sol: c`def power_sums(n, x):
    ways, b = [1] + [0] * n, 1
    while b ** x <= n:
        w = b ** x
        for s in range(n, w - 1, -1):
            ways[s] += ways[s - w]
        b += 1
    return ways[n] % (10 ** 9 + 7)`, ref: c`def power_sums(n, x):
    def go(left, b):
        if left == 0:
            return 1
        if b ** x > left:
            return 0
        return go(left - b ** x, b + 1) + go(left, b + 1)
    return go(n, 1) % (10 ** 9 + 7)`, gen: '(R.randint(1, 60), R.randint(1, 3))', ex: ['power_sums(60, 1) == 10880', 'power_sums(40, 1) == 1113'] }),
  fn({ en: '`types[i] = [count, marks]`: count questions of equal marks (not distinguished). In how many ways can you get exactly `target` points? (mod 10⁹ + 7)', hi: '`types[i] = [count, marks]`: same marks ke count sawaal (aapas mein farak nahi). Theek `target` points kitne tareekon se? (mod 10⁹ + 7)', sig: 'exam_ways(target, types)',
    sol: c`def exam_ways(target, types):
    ways = [1] + [0] * target
    for count, marks in types:
        new = ways[:]
        for s in range(marks, target + 1):
            for k in range(1, min(count, s // marks) + 1):
                new[s] += ways[s - k * marks]
        ways = [x % (10 ** 9 + 7) for x in new]
    return ways[target]`, ref: c`def exam_ways(target, types):
    from itertools import product
    return sum(sum(k * m for k, (_, m) in zip(q, types)) == target for q in product(*[range(n + 1) for n, _ in types])) % (10 ** 9 + 7)`, gen: '(R.randint(1, 20), [[R.randint(1, 4), R.randint(1, 6)] for _ in range(R.randint(1, 4))])', ex: ['exam_ways(19, [[4, 4], [3, 1], [4, 3], [3, 2]]) == 20', 'exam_ways(1, [[4, 2], [3, 2], [2, 1]]) == 1'] }),
  fn({ en: 'For each subset of the positions of `nums`: how many sub-subsets of it have the sum k? Return the total over all subsets, mod 10⁹ + 7. (Each number: not chosen, chosen but not used, used.)', hi: '`nums` ki positions ke har subset ke liye: uske kitne sub-subsets ka jod k hai? Saare subsets par total mod 10⁹ + 7 return karo. (Har number: chuna nahi, chuna par use nahi, use kiya.)', sig: 'subset_power(nums, k)',
    sol: c`def subset_power(nums, k):
    ways = [1] + [0] * k
    for x in nums:
        for s in range(k, -1, -1):
            ways[s] = 2 * ways[s] + (ways[s - x] if s >= x else 0)
    return ways[k] % (10 ** 9 + 7)`, ref: c`def subset_power(nums, k):
    n, total = len(nums), 0
    for m in range(1 << n):
        if sum(x for i, x in enumerate(nums) if m >> i & 1) == k:
            total += 2 ** (n - bin(m).count("1"))
    return total % (10 ** 9 + 7)`, gen: '(rand_list(R, R.randint(1, 8), 1, 6), R.randint(1, 12))', ex: ['subset_power([5, 3, 3, 2, 3, 3, 1, 1], 10) == 368', 'subset_power([1, 3, 1, 4, 5, 1, 6], 2) == 96'] }),

  h('Practice: two limits', 'Practice: do limits'),
  fn({ en: 'Choose as many of the binary strings as possible with at most m zeros and n ones altogether.', hi: 'Binary strings mein se zyada se zyada chuno, kul milakar zyada se zyada m zeros aur n ones.', sig: 'most_strings(strs, m, n)',
    sol: c`def most_strings(strs, m, n):
    best = [[0] * (n + 1) for _ in range(m + 1)]
    for s in strs:
        z = s.count("0")
        o = len(s) - z
        for a in range(m, z - 1, -1):
            for b in range(n, o - 1, -1):
                best[a][b] = max(best[a][b], best[a - z][b - o] + 1)
    return best[m][n]`, ref: c`def most_strings(strs, m, n):
    best = 0
    for q in range(1 << len(strs)):
        t = "".join(s for i, s in enumerate(strs) if q >> i & 1)
        if t.count("0") <= m and t.count("1") <= n:
            best = max(best, bin(q).count("1"))
    return best`, gen: '([rand_str(R, R.randint(1, 4), "01") for _ in range(R.randint(1, 8))], R.randint(0, 7), R.randint(0, 7))', ex: ['most_strings([\'1\', \'0111\', \'0\', \'0000\', \'0111\', \'0\'], 6, 3) == 4', 'most_strings([\'1\', \'000\', \'010\'], 2, 5) == 2'] }),
  fn({ en: 'Crime i needs `group[i]` members and brings `profit[i]`. Members can take part only once. Count the plans with at most n members and at least `goal` profit, mod 10⁹ + 7. (All profits ≥ goal share one cell.)', hi: 'Scheme i ko `group[i]` members chahiye aur `profit[i]` deti hai. Member ek hi baar. Zyada se zyada n members aur kam se kam `goal` profit wale plans mod 10⁹ + 7 gino. (goal ya zyada wale saare profits ek cell mein.)', sig: 'count_schemes(n, goal, group, profit)',
    sol: c`def count_schemes(n, goal, group, profit):
    ways = [[0] * (goal + 1) for _ in range(n + 1)]
    ways[0][0] = 1
    for g, x in zip(group, profit):
        for people in range(n, g - 1, -1):
            for have in range(goal, -1, -1):
                ways[people][min(goal, have + x)] += ways[people - g][have]
    return sum(row[goal] for row in ways) % (10 ** 9 + 7)`, ref: c`def count_schemes(n, goal, group, profit):
    k = len(group)
    return sum(sum(group[i] for i in range(k) if m >> i & 1) <= n and sum(profit[i] for i in range(k) if m >> i & 1) >= goal for m in range(1 << k)) % (10 ** 9 + 7)`, gen: '(lambda k: (R.randint(1, 10), R.randint(0, 9), rand_list(R, k, 1, 5), rand_list(R, k, 0, 5)))(R.randint(1, 7))', ex: ['count_schemes(8, 5, [5, 1, 4, 5, 2, 3], [0, 5, 3, 1, 4, 0]) == 13', 'count_schemes(3, 4, [2, 3, 4], [3, 1, 3]) == 0'] }),
  fn({ en: 'From the top of the piles you take exactly k coins altogether (`piles[i][0]` is on top). Return the largest sum. (*Group knapsack*: from each pile one of the choices 0, 1, 2, … coins.)', hi: 'Dheron ke upar se kul theek k sikke lete ho (`piles[i][0]` upar). Sabse bada jod return karo. (*Group knapsack*: har dher se 0, 1, 2, … sikkon mein se ek choice.)', sig: 'coins_from_piles(piles, k)',
    sol: c`def coins_from_piles(piles, k):
    best = [0] * (k + 1)
    for pile in piles:
        prefix = [0]
        for x in pile:
            prefix.append(prefix[-1] + x)
        for c in range(k, 0, -1):
            best[c] = max(best[c - t] + prefix[t] for t in range(min(c, len(pile)) + 1))
    return best[k]`, ref: c`def coins_from_piles(piles, k):
    from itertools import product
    return max(sum(sum(p[:t]) for p, t in zip(piles, q)) for q in product(*[range(len(p) + 1) for p in piles]) if sum(q) == k)`, gen: '(lambda ps: (ps, R.randint(1, sum(map(len, ps)))))([rand_list(R, R.randint(1, 4), 1, 20) for _ in range(R.randint(1, 4))])', ex: ['coins_from_piles([[4], [17], [18, 17, 14], [16, 5, 2, 12]], 2) == 35', 'coins_from_piles([[1, 8, 18, 20], [7]], 5) == 54'] }),
  fn({ en: 'Choose one number from each row. Return the smallest |sum − target|. Bitset!', hi: 'Har row se ek number chuno. Sabse chhota |jod − target| return karo. Bitset!', sig: 'closest_row_sum(matrix, target)',
    sol: c`def closest_row_sum(matrix, target):
    bits = 1
    for row in matrix:
        new = 0
        for x in set(row):
            new |= bits << x
        bits = new
    d = 0
    while True:
        if bits >> target + d & 1 or (target >= d and bits >> target - d & 1):
            return d
        d += 1`, ref: c`def closest_row_sum(matrix, target):
    from itertools import product
    return min(abs(sum(q) - target) for q in product(*matrix))`, gen: '(lambda r, k: ([[R.randint(1, 15) for _ in range(k)] for _ in range(r)], R.randint(1, 50)))(R.randint(1, 5), R.randint(1, 4))', ex: ['closest_row_sum([[13, 15, 13], [14, 11, 10], [10, 2, 9]], 9) == 16', 'closest_row_sum([[6], [8], [4], [3]], 39) == 18'] }),
  fn({ en: 'Exactly one ice cream (`base`), and each topping 0, 1 or 2 times. Return the total cost closest to `target` (ties: the cheaper one).', hi: 'Theek ek ice cream (`base`), aur har topping 0, 1 ya 2 baar. `target` ke sabse paas ka kul kharcha return karo (barabari: sasta wala).', sig: 'dessert_cost(base, toppings, target)',
    sol: c`def dessert_cost(base, toppings, target):
    sums = {0}
    for x in toppings:
        sums |= {s + k * x for s in sums for k in (1, 2)}
    return min((b + s for b in base for s in sums), key=lambda t: (abs(t - target), t))`, ref: c`def dessert_cost(base, toppings, target):
    from itertools import product
    return min((b + sum(k * x for k, x in zip(q, toppings)) for b in base for q in product(range(3), repeat=len(toppings))), key=lambda t: (abs(t - target), t))`, gen: '(rand_list(R, R.randint(1, 4), 1, 15), rand_list(R, R.randint(1, 5), 1, 9), R.randint(1, 40))', ex: ['dessert_cost([14, 3, 13, 13], [9, 3, 9, 4, 4], 29) == 29', 'dessert_cost([12], [9, 3, 9, 1, 3], 1) == 12'] }),
  fn({ en: 'Weld rods together to two supports of the **same** height (not all rods must be used). Return the largest height, 0 if impossible. State: difference of the two → largest height of the lower one.', hi: 'Rods jodkar **same** height ke do khambe banao (saari rods zaroori nahi). Sabse badi height return karo, asambhav ho to 0. State: dono ka antar → chhote wale ki sabse badi height.', sig: 'two_supports(rods)', one: true,
    sol: c`def two_supports(rods):
    best = {0: 0}                                # difference -> height of the lower one
    for x in rods:
        for d, low in list(best.items()):
            best[d + x] = max(best.get(d + x, 0), low)                       # onto the higher one
            new = abs(d - x)                                                 # onto the lower one
            best[new] = max(best.get(new, 0), low + min(d, x))
    return best[0]`, ref: c`def two_supports(rods):
    from itertools import product
    best = 0
    for q in product((0, 1, 2), repeat=len(rods)):
        a, b = (sum(x for x, y in zip(rods, q) if y == k) for k in (1, 2))
        if a == b:
            best = max(best, a)
    return best`, n: 25, gen: 'rand_list(R, R.randint(1, 7), 1, 9)', ex: ['two_supports([1, 9, 5, 1, 1, 8, 6]) == 15', 'two_supports([7, 6, 6, 2, 5, 2, 5]) == 14'] }),
  fn({ en: 'The paid painter needs `time[i]` for wall i and gets `cost[i]`; meanwhile a free painter paints other walls, one per unit of time (only while the paid one works). Return the smallest cost for all walls. (Wall i by the paid painter "covers" 1 + time[i] walls.)', hi: 'Paid painter wall i ko `time[i]` mein `cost[i]` lekar rangta hai; us dauran free painter doosri walls rangta hai, har unit time ek (sirf jab paid wala kaam kare). Saari walls ka sabse kam kharcha return karo. (Paid painter ki wall i 1 + time[i] walls "dhakti" hai.)', sig: 'painting_cost(cost, time)',
    sol: c`def painting_cost(cost, time):
    n = len(cost)
    best = [0] + [float("inf")] * n              # best[k]: cheapest way to cover at least k walls
    for x, t in zip(cost, time):
        for k in range(n, 0, -1):
            best[k] = min(best[k], best[max(0, k - 1 - t)] + x)
    return best[n]`, ref: c`def painting_cost(cost, time):
    n = len(cost)
    return min(sum(cost[i] for i in range(n) if m >> i & 1) for m in range(1, 1 << n) if sum(1 + time[i] for i in range(n) if m >> i & 1) >= n)`, gen: '(lambda n: (rand_list(R, n, 1, 20), rand_list(R, n, 1, 3)))(R.randint(1, 9))', ex: ['painting_cost([17, 10, 16, 15, 19, 11], [1, 3, 1, 2, 3, 3]) == 21', 'painting_cost([19, 12, 11], [2, 1, 3]) == 11'] }),
  fn({ en: 'Start with x = 0. You may take a reward r (each at most once) only if r > x; then x += r. Return the largest x. Sort; bitset with only the bits below r.', hi: 'x = 0 se shuru. Reward r (har ek zyada se zyada ek baar) tabhi lo jab r > x; phir x += r. Sabse bada x return karo. Sort; r se neeche ke bits wala bitset.', sig: 'grow_rewards(rewards)', one: true,
    sol: c`def grow_rewards(rewards):
    bits = 1
    for r in sorted(set(rewards)):
        small = bits & ((1 << r) - 1)            # only totals smaller than r may take it
        bits |= small << r
    return bits.bit_length() - 1`, ref: c`def grow_rewards(rewards):
    s = {0}
    for r in sorted(rewards):
        s |= {x + r for x in s if x < r}
    return max(s)`, gen: 'rand_list(R, R.randint(1, 9), 1, 30)', ex: ['grow_rewards([13, 27, 7, 28, 13, 21, 13, 21, 20]) == 55', 'grow_rewards([24, 6, 5, 13, 10, 7, 5]) == 47'] }),
  fn({ en: 'Painting digit d (1 … 9) costs `cost[d - 1]`. Return the largest number (as string, no 0) with total cost exactly `target`, or "0". (First as many digits as possible, then greedily large ones.)', hi: 'Digit d (1 … 9) likhne ka kharcha `cost[d - 1]`. Theek `target` kharche wala sabse bada number (string, 0 nahi) ya "0" return karo. (Pehle zyada se zyada digits, phir greedy bade digits.)', sig: 'largest_painted(cost, target)',
    sol: c`def largest_painted(cost, target):
    most = [0] + [float("-inf")] * target         # most digits with cost exactly c
    for c in range(1, target + 1):
        most[c] = 1 + max((most[c - x] for x in cost if x <= c), default=float("-inf"))
    if most[target] < 0:
        return "0"
    out, left = "", target
    for d in range(9, 0, -1):
        x = cost[d - 1]
        while left >= x and most[left - x] == most[left] - 1:      # still the same number of digits
            out += str(d)
            left -= x
    return out`, ref: c`def largest_painted(cost, target):
    best = [0] + [None] * target
    for c in range(1, target + 1):
        for d in range(1, 10):
            x = cost[d - 1]
            if x <= c and best[c - x] is not None:
                v = max(best[c - x] * 10 + d, int(str(d) + (str(best[c - x]) if c > x else "")))
                if best[c] is None or v > best[c]:
                    best[c] = v
    return str(best[target]) if best[target] is not None else "0"`, gen: '(rand_list(R, 9, 2, 9), R.randint(1, 30))', ex: ['largest_painted([8, 7, 9, 6, 7, 7, 2, 5, 2], 29) == \'9999999999998\'', 'largest_painted([6, 6, 3, 4, 2, 3, 9, 4, 9], 3) == \'6\''] }),
  prog({ en: '**Ribbon pieces.** Read n, a, b, c. Cut a ribbon of length n into the largest number of pieces, each of length a, b or c. Print this number (a solution exists).', hi: '**Ribbon ke tukde.** n, a, b, c padho. n lambi ribbon ko a, b ya c lambai ke zyada se zyada tukdon mein kaato. Ginti print karo (solution hota hai).',
    sol: c`n, *sizes = map(int, input().split())
most = [0] + [float("-inf")] * n
for length in range(1, n + 1):
    for s in sizes:
        if s <= length:
            most[length] = max(most[length], most[length - s] + 1)
print(most[n])`, inputs: ['11 4 3 6', '8 5 3 4'], gen: '(lambda a, b, k: f"{a * R.randint(0, 3) + b * R.randint(0, 3) + k} {a} {b} {k}")(R.randint(2, 9), R.randint(2, 9), R.randint(2, 9))' }),
);
