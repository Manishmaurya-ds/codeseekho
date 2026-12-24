// DSA › Arrays › 3. Prefix sums and difference arrays. Original lesson written for CodeSeekho.
import { c, p, h, tip, warn, ex, show, quiz, mcq, out, fn, cls, lesson } from '../kit.js';

export default lesson('prefix-sums', 'Prefix sums and difference arrays', 'Prefix sums aur difference arrays',
  p(`A **prefix sum** array stores running totals: \`pre[i]\` = nums[0] + … + nums[i − 1], with \`pre[0] = 0\`. Building it takes one O(n) pass, and afterwards the sum of **any** range nums[l..r] is just \`pre[r + 1] − pre[l]\`, in O(1). If you have q range queries, that turns O(n·q) into O(n + q).

The same idea works for anything you can "undo": counts (how many vowels in this range?), XOR (because x ^ x = 0), and in 2D for rectangle sums:
\`S(r1..r2, c1..c2) = P[r2+1][c2+1] − P[r1][c2+1] − P[r2+1][c1] + P[r1][c1]\` (inclusion–exclusion).

The **difference array** is the reverse trick. To add v to every element in [l, r] for many updates, record \`diff[l] += v\` and \`diff[r + 1] −= v\`; at the end, one prefix-sum pass over diff gives the final values. Each update is O(1) instead of O(r − l + 1).

Where you see it: databases answer "total sales between two dates" with cumulative tables; image processing uses 2D prefix sums ("integral images") for fast box blurs and face detection (Viola–Jones); calendar and booking systems use difference arrays to count overlaps.`,
    `**Prefix sum** array running totals rakhta hai: \`pre[i]\` = nums[0] + … + nums[i − 1], aur \`pre[0] = 0\`. Ise banane mein ek O(n) pass lagta hai, aur uske baad **kisi bhi** range nums[l..r] ka jod bas \`pre[r + 1] − pre[l]\` hai, O(1) mein. Agar q range queries hain, to O(n·q) O(n + q) ban jaata hai.

Yahi idea har us cheez par chalta hai jise "undo" kar sakein: counts (is range mein kitne vowels?), XOR (kyunki x ^ x = 0), aur 2D mein rectangle sums:
\`S(r1..r2, c1..c2) = P[r2+1][c2+1] − P[r1][c2+1] − P[r2+1][c1] + P[r1][c1]\` (inclusion–exclusion).

**Difference array** ulta trick hai. Bahut saare updates mein [l, r] ke har element mein v jodne ke liye \`diff[l] += v\` aur \`diff[r + 1] −= v\` likho; aakhir mein diff par ek prefix-sum pass final values de deta hai. Har update O(r − l + 1) ki jagah O(1).

Kahan dikhta hai: databases "do taareekhon ke beech kul sales" cumulative tables se nikaalte hain; image processing tez box blur aur face detection (Viola–Jones) ke liye 2D prefix sums ("integral images") use karti hai; calendar aur booking systems overlaps ginne ke liye difference arrays use karte hain.`),

  h('Range sums in O(1)', 'O(1) mein range sums'),
  ex('Build once, answer many queries', 'Ek baar banao, bahut saari queries ka jawab do', c`nums = [3, -1, 4, 1, 5, 9, 2]
pre = [0]
for x in nums:
    pre.append(pre[-1] + x)      # pre[i] = sum of the first i numbers
print(pre)

def range_sum(l, r):             # inclusive l..r
    return pre[r + 1] - pre[l]

print(range_sum(0, 2), range_sum(2, 5), range_sum(6, 6))`,
    `- \`pre\` has n + 1 entries; the extra leading 0 means a range starting at index 0 needs no special case.
- sum(nums[2..5]) = (sum of first 6) − (sum of first 2) = 18 − 2 = 19. Everything before index 2 cancels out.
- \`itertools.accumulate(nums, initial=0)\` builds the same list in one line.`,
    `- \`pre\` mein n + 1 entries hain; shuru ka extra 0 matlab index 0 se shuru hone wali range ke liye alag case nahi.
- sum(nums[2..5]) = (pehle 6 ka jod) − (pehle 2 ka jod) = 18 − 2 = 19. Index 2 se pehle ka sab cancel ho jaata hai.
- \`itertools.accumulate(nums, initial=0)\` ek line mein wahi list banata hai.`),
  ex('Difference array: many range updates', 'Difference array: bahut saare range updates', c`n = 6
updates = [(1, 3, 10), (2, 5, 5), (0, 0, 7)]   # add v to every index in [l, r]
diff = [0] * (n + 1)
for l, r, v in updates:
    diff[l] += v
    diff[r + 1] -= v                             # stop adding after r
values, running = [], 0
for i in range(n):
    running += diff[i]
    values.append(running)
print(values)`,
    `- Each update touches only two cells of \`diff\`. Think of diff[i] as "how much the value changes when you step onto index i".
- The prefix sum of diff rebuilds the actual values: index 2 gets 10 (from the first update) + 5 (from the second) = 15.
- q updates on n cells cost O(n + q) instead of O(n·q).`,
    `- Har update \`diff\` ke sirf do cells chhoota hai. diff[i] ko aise socho: "index i par kadam rakhne par value kitni badalti hai".
- diff ka prefix sum asli values dobara banata hai: index 2 ko 10 (pehle update se) + 5 (doosre se) = 15 milta hai.
- n cells par q updates O(n·q) ki jagah O(n + q).`),
  ex('2D prefix sums', '2D prefix sums', c`grid = [[1, 2, 3],
        [4, 5, 6],
        [7, 8, 9]]
R, C = len(grid), len(grid[0])
P = [[0] * (C + 1) for _ in range(R + 1)]
for r in range(R):
    for c in range(C):
        P[r + 1][c + 1] = grid[r][c] + P[r][c + 1] + P[r + 1][c] - P[r][c]

def rect(r1, c1, r2, c2):
    return P[r2 + 1][c2 + 1] - P[r1][c2 + 1] - P[r2 + 1][c1] + P[r1][c1]

print(rect(0, 0, 2, 2), rect(1, 1, 2, 2), rect(0, 1, 1, 2))`,
    `- P[r][c] is the sum of the rectangle from (0, 0) to (r − 1, c − 1). Building it adds the cell, the block above, the block to the left, and subtracts the overlap counted twice.
- A query subtracts the strip above and the strip to the left, then adds back the corner removed twice. 5 + 6 + 8 + 9 = 28.`,
    `- P[r][c] (0, 0) se (r − 1, c − 1) tak ke rectangle ka jod hai. Banate waqt cell, upar ka block, left ka block jodte hain, aur do baar gina overlap ghatate hain.
- Query upar ki patti aur left ki patti ghatati hai, phir do baar hata kona wapas jodti hai. 5 + 6 + 8 + 9 = 28.`),
  tip(`Prefix sums need an **inverse** operation (subtract for +, XOR for XOR). There is no "un-max", so range maximum needs other tools (sparse tables, segment trees), covered later.`,
    `Prefix sums ko ek **ulta** operation chahiye (+ ke liye ghatana, XOR ke liye XOR). "Un-max" nahi hota, isliye range maximum ke liye doosre tools (sparse tables, segment trees) chahiye, jo aage aayenge.`),
  warn(`Off-by-one errors are the classic bug here. Decide once: \`pre\` has length n + 1 and \`pre[i]\` is the sum of the first i items. Then the sum of [l, r] inclusive is always \`pre[r + 1] − pre[l]\`.`,
    `Yahan off-by-one galtiyan classic bug hain. Ek baar tay karo: \`pre\` ki lambai n + 1 aur \`pre[i]\` pehle i items ka jod. Tab [l, r] inclusive ka jod hamesha \`pre[r + 1] − pre[l]\`.`),

  quiz(
    mcq('With pre[i] = sum of the first i numbers, sum of nums[l..r] is…', 'pre[i] = pehle i numbers ka jod ho to nums[l..r] ka jod…', ['pre[r + 1] − pre[l]', 'pre[r] − pre[l]', 'pre[r] − pre[l − 1] + 1', 'pre[r + 1] + pre[l]'], 0, 'First r + 1 minus first l.', 'Pehle r + 1 minus pehle l.'),
    mcq('Adding v to range [l, r] in a difference array touches…', 'Difference array mein range [l, r] mein v jodna kitne cells chhoota hai?', [['Two cells', 'Do cells'], ['r − l + 1 cells', 'r − l + 1 cells'], ['All cells', 'Saare cells']], 0, 'diff[l] += v, diff[r + 1] −= v.', 'diff[l] += v, diff[r + 1] −= v.'),
    mcq('Which range query can a prefix array NOT answer directly?', 'Kaunsi range query prefix array seedhe nahi de sakta?', [['Range maximum', 'Range maximum'], ['Range sum', 'Range sum'], ['Range XOR', 'Range XOR'], ['Count of vowels in a range', 'Range mein vowels ki ginti']], 0, 'max has no inverse.', 'max ka ulta nahi hota.'),
    out('from itertools import accumulate\nprint(list(accumulate([2, 3, 5], initial=0)))', '[0, 2, 5, 10]', 'Running totals with a leading 0.', 'Shuru mein 0 ke saath running totals.'),
    out('pre = [0, 1, 3, 6, 10]\nprint(pre[4] - pre[1])', 9, 'Sum of items 1..3 = 2 + 3 + 4.', 'Items 1..3 ka jod = 2 + 3 + 4.'),
    out('d = [0] * 5\nd[1] += 3; d[3] -= 3\nrun, out = 0, []\nfor x in d[:4]:\n    run += x\n    out.append(run)\nprint(out)', '[0, 3, 3, 0]', '+3 on indices 1..2.', 'Indices 1..2 par +3.'),
  ),

  h('Practice: prefix sums', 'Practice: prefix sums'),
  fn({ en: 'Return the running sum: out[i] = nums[0] + … + nums[i].', hi: 'Running sum return karo: out[i] = nums[0] + … + nums[i].', sig: 'running_sum(nums)', one: true,
    sol: c`def running_sum(nums):
    out, total = [], 0
    for x in nums:
        total += x
        out.append(total)
    return out`, gen: 'rand_list(R)', ex: ['running_sum([-18, -8, -16, 0, 20]) == [-18, -26, -42, -42, -22]', 'running_sum([-17, 0, -4]) == [-17, -17, -21]'] }),
  cls({ name: 'NumArray', en: '`NumArray(nums)` precomputes prefix sums so that `sum_range(left, right)` returns nums[left] + … + nums[right] in O(1).', hi: '`NumArray(nums)` prefix sums pehle se nikaale taaki `sum_range(left, right)` nums[left] + … + nums[right] O(1) mein de.',
    starter: c`class NumArray:
    def __init__(self, nums):
        pass

    def sum_range(self, left, right):
        pass
`,
    sol: c`class NumArray:
    def __init__(self, nums):
        self.pre = [0]
        for x in nums:
            self.pre.append(self.pre[-1] + x)

    def sum_range(self, left, right):
        return self.pre[right + 1] - self.pre[left]`,
    ops: '[[([-9, -14, 14, -3, -2, -10],), (\'sum_range\', 2, 4), (\'sum_range\', 0, 4), (\'sum_range\', 2, 3), (\'sum_range\', 4, 4), (\'sum_range\', 1, 5), (\'sum_range\', 5, 5)]]', gen: '(lambda a: [(a,)] + [("sum_range", *sorted((R.randrange(len(a)), R.randrange(len(a))))) for _ in range(R.randint(1, 8))])(rand_list(R, R.randint(1, 10)))', n: 25 }),
  cls({ name: 'NumMatrix', en: '`NumMatrix(matrix)` builds a 2D prefix table so `sum_region(r1, c1, r2, c2)` returns the sum of the rectangle (inclusive corners) in O(1).', hi: '`NumMatrix(matrix)` 2D prefix table banaye taaki `sum_region(r1, c1, r2, c2)` rectangle (kone inclusive) ka jod O(1) mein de.',
    starter: c`class NumMatrix:
    def __init__(self, matrix):
        pass

    def sum_region(self, r1, c1, r2, c2):
        pass
`,
    sol: c`class NumMatrix:
    def __init__(self, matrix):
        R, C = len(matrix), len(matrix[0])
        self.P = [[0] * (C + 1) for _ in range(R + 1)]
        for r in range(R):
            for c in range(C):
                self.P[r + 1][c + 1] = matrix[r][c] + self.P[r][c + 1] + self.P[r + 1][c] - self.P[r][c]

    def sum_region(self, r1, c1, r2, c2):
        P = self.P
        return P[r2 + 1][c2 + 1] - P[r1][c2 + 1] - P[r2 + 1][c1] + P[r1][c1]`,
    ops: '[[([[2], [-5], [-5], [3], [-4]],), (\'sum_region\', 0, 0, 3, 0), (\'sum_region\', 0, 0, 2, 0), (\'sum_region\', 2, 0, 3, 0), (\'sum_region\', 2, 0, 2, 0), (\'sum_region\', 1, 0, 2, 0), (\'sum_region\', 3, 0, 4, 0)]]', gen: '(lambda m, n: [([[R.randint(-5, 9) for _ in range(n)] for _ in range(m)],)] + [("sum_region", *(lambda r, c: (r[0], c[0], r[1], c[1]))(sorted((R.randrange(m), R.randrange(m))), sorted((R.randrange(n), R.randrange(n))))) for _ in range(R.randint(1, 6))])(R.randint(1, 5), R.randint(1, 5))', n: 25 }),
  fn({ en: 'Return `out` where out[i] is the product of all numbers except nums[i], in O(n) **without division**: multiply a prefix product (left of i) by a suffix product (right of i).', hi: '`out` return karo jahan out[i], nums[i] ke alawa sab numbers ka guna ho, O(n) mein **bina bhaag**: prefix product (i ke left) ko suffix product (i ke right) se guna karo.', sig: 'product_except_self(nums)', one: true, forbid: ['/', 'prod'],
    sol: c`def product_except_self(nums):
    n = len(nums)
    out = [1] * n
    left = 1
    for i in range(n):
        out[i] = left
        left *= nums[i]
    right = 1
    for i in range(n - 1, -1, -1):
        out[i] *= right
        right *= nums[i]
    return out`, ref: c`import math

def product_except_self(nums):
    return [math.prod(nums[:i] + nums[i + 1:]) for i in range(len(nums))]`, gen: 'rand_list(R, R.randint(2, 9), lo=-4, hi=4)', big: '[R.choice([1, -1]) for _ in range(100000)]', limit: 3, ex: ['product_except_self([-3, 0, 4, 2, 1, -4, 4]) == [0, 384, 0, 0, 0, 0, 0]', 'product_except_self([3, -1, 0, -3]) == [0, 0, 9, 0]'] }),
  fn({ en: 'A biker starts at altitude 0; gain[i] is the change between points i and i + 1. Return the highest altitude reached.', hi: 'Biker altitude 0 se shuru karta hai; gain[i] points i aur i + 1 ke beech ka badlaav hai. Sabse oonchi altitude return karo.', sig: 'largest_altitude(gain)', one: true,
    sol: c`def largest_altitude(gain):
    best = alt = 0
    for g in gain:
        alt += g
        best = max(best, alt)
    return best`, gen: 'rand_list(R, lo=-10, hi=10)', ex: ['largest_altitude([-8, 0, 3, 7, -5, -10, 9, 6, 10, -5]) == 12', 'largest_altitude([3, -1, 0, 7, -5, 7, -5]) == 11'] }),
  fn({ en: 'Return the minimum positive start value such that start + nums[0] + … + nums[i] stays ≥ 1 for every i.', hi: 'Sabse chhoti positive start value jisse har i ke liye start + nums[0] + … + nums[i] ≥ 1 rahe.', sig: 'min_start_value(nums)', one: true,
    sol: c`def min_start_value(nums):
    total = lowest = 0
    for x in nums:
        total += x
        lowest = min(lowest, total)
    return 1 - lowest`, ref: c`def min_start_value(nums):
    s = 1
    while True:
        t, ok = s, True
        for x in nums:
            t += x
            if t < 1:
                ok = False
                break
        if ok:
            return s
        s += 1`, gen: 'rand_list(R, R.randint(1, 10), lo=-10, hi=10)', ex: ['min_start_value([-10, -2, -7, -10, -10, 2, -9, -5, -10, -7]) == 69', 'min_start_value([6, 10, -2, -8, 3, 5, -6]) == 1'] }),
  fn({ en: 'Return `answer` with answer[i] = |leftSum[i] − rightSum[i]|, where leftSum is the sum of items before i and rightSum after i. O(n).', hi: '`answer` return karo jahan answer[i] = |leftSum[i] − rightSum[i]|, leftSum i se pehle ke items ka jod aur rightSum baad ke. O(n).', sig: 'left_right_diff(nums)', one: true,
    sol: c`def left_right_diff(nums):
    total, left, out = sum(nums), 0, []
    for x in nums:
        out.append(abs(left - (total - left - x)))
        left += x
    return out`, ref: c`def left_right_diff(nums):
    return [abs(sum(nums[:i]) - sum(nums[i + 1:])) for i in range(len(nums))]`, gen: 'rand_list(R, lo=1, hi=20)', ex: ['left_right_diff([19, 1, 19, 14, 5, 20]) == [59, 39, 19, 14, 33, 58]', 'left_right_diff([1, 4, 1, 13]) == [18, 13, 8, 6]'] }),
  fn({ en: 'For each query [l, r] return arr[l] ^ … ^ arr[r], in O(1) per query with a prefix-XOR array.', hi: 'Har query [l, r] ke liye arr[l] ^ … ^ arr[r], prefix-XOR array se har query O(1).', sig: 'xor_queries(arr, queries)',
    sol: c`def xor_queries(arr, queries):
    px = [0]
    for x in arr:
        px.append(px[-1] ^ x)
    return [px[r + 1] ^ px[l] for l, r in queries]`, ref: c`from functools import reduce

def xor_queries(arr, queries):
    return [reduce(lambda a, b: a ^ b, arr[l:r + 1]) for l, r in queries]`, gen: '(lambda a: (a, [sorted((R.randrange(len(a)), R.randrange(len(a)))) for _ in range(R.randint(1, 6))]))(rand_list(R, R.randint(1, 10), lo=0, hi=30))', ex: ['xor_queries([26, 13], [[1, 1], [1, 1], [0, 0]]) == [13, 13, 26]', 'xor_queries([21, 7, 9, 6], [[1, 3]]) == [8]'] }),
  fn({ en: 'Start with `length` zeros. Each update [l, r, v] adds v to every index in [l, r]. Return the final list using a difference array (O(length + updates)).', hi: '`length` zeros se shuru. Har update [l, r, v] [l, r] ke har index mein v jodta hai. Difference array se final list return karo (O(length + updates)).', sig: 'range_addition(length, updates)',
    sol: c`def range_addition(length, updates):
    diff = [0] * (length + 1)
    for l, r, v in updates:
        diff[l] += v
        diff[r + 1] -= v
    out, run = [], 0
    for i in range(length):
        run += diff[i]
        out.append(run)
    return out`, ref: c`def range_addition(length, updates):
    a = [0] * length
    for l, r, v in updates:
        for i in range(l, r + 1):
            a[i] += v
    return a`, gen: '(lambda n: (n, [[*sorted((R.randrange(n), R.randrange(n))), R.randint(-5, 5)] for _ in range(R.randint(0, 6))]))(R.randint(1, 10))', big: '(100000, [[*sorted((R.randrange(100000), R.randrange(100000))), R.randint(-5, 5)] for _ in range(100000)])', limit: 3, ex: ['range_addition(5, [[0, 3, -4], [2, 2, -2]]) == [-4, -4, -6, -4, 0]', 'range_addition(7, []) == [0, 0, 0, 0, 0, 0, 0]'] }),
  fn({ en: 'Flights are numbered 1..n. Booking [first, last, seats] reserves `seats` on every flight first..last. Return the total seats reserved per flight.', hi: 'Flights 1..n numbered hain. Booking [first, last, seats] first..last ki har flight par `seats` reserve karti hai. Har flight par kul reserved seats return karo.', sig: 'corp_flight_bookings(bookings, n)',
    sol: c`def corp_flight_bookings(bookings, n):
    diff = [0] * (n + 2)
    for first, last, seats in bookings:
        diff[first] += seats
        diff[last + 1] -= seats
    out, run = [], 0
    for i in range(1, n + 1):
        run += diff[i]
        out.append(run)
    return out`, ref: c`def corp_flight_bookings(bookings, n):
    a = [0] * (n + 1)
    for f, l, s in bookings:
        for i in range(f, l + 1):
            a[i] += s
    return a[1:]`, gen: '(lambda n: ([[*sorted((R.randint(1, n), R.randint(1, n))), R.randint(1, 20)] for _ in range(R.randint(0, 6))], n))(R.randint(1, 8))', ex: ['corp_flight_bookings([[1, 2, 11], [4, 6, 7]], 6) == [11, 11, 0, 7, 7, 7]', 'corp_flight_bookings([], 7) == [0, 0, 0, 0, 0, 0, 0]'] }),
  fn({ en: 'A car with `capacity` seats drives east only. trips[i] = [passengers, from, to]: they board at `from` and leave at `to`. Return `True` if the car never exceeds capacity. Use a difference array over locations (0..1000).', hi: '`capacity` seats wali car sirf east chalti hai. trips[i] = [passengers, from, to]: wo `from` par chadhte aur `to` par utarte hain. Agar car kabhi capacity paar na kare to `True`. Locations (0..1000) par difference array use karo.', sig: 'car_pooling(trips, capacity)',
    sol: c`def car_pooling(trips, capacity):
    diff = [0] * 1002
    for num, start, end in trips:
        diff[start] += num
        diff[end] -= num
    load = 0
    for change in diff:
        load += change
        if load > capacity:
            return False
    return True`, ref: c`def car_pooling(trips, capacity):
    for x in range(1001):
        if sum(n for n, s, e in trips if s <= x < e) > capacity:
            return False
    return True`, gen: '([[R.randint(1, 5), *(lambda a, b: (a, a + b))(R.randint(0, 15), R.randint(1, 8))] for _ in range(R.randint(1, 5))], R.randint(1, 10))', ex: ['car_pooling([[3, 11, 16], [5, 15, 19], [2, 5, 11]], 4) is False', 'car_pooling([[2, 3, 4], [1, 0, 3]], 5) is True'] }),
  fn({ en: 'logs[i] = [birth, death]: the person counts in years birth..death − 1. Return the earliest year (1950..2050) with the maximum population.', hi: 'logs[i] = [birth, death]: insaan saal birth..death − 1 mein gina jaata hai. Maximum population wala sabse pehla saal (1950..2050).', sig: 'maximum_population(logs)', one: true,
    sol: c`def maximum_population(logs):
    diff = [0] * 102
    for b, d in logs:
        diff[b - 1950] += 1
        diff[d - 1950] -= 1
    best_year, best, run = 1950, 0, 0
    for i in range(101):
        run += diff[i]
        if run > best:
            best, best_year = run, 1950 + i
    return best_year`, ref: c`def maximum_population(logs):
    return max(range(1950, 2051), key=lambda y: (sum(b <= y < d for b, d in logs), -y))`, gen: '[(lambda b: [b, b + R.randint(1, 30)])(R.randint(1950, 2019)) for _ in range(R.randint(1, 6))]', ex: ['maximum_population([[2007, 2017], [1959, 1982], [1981, 1994]]) == 1981', 'maximum_population([[1962, 1965], [1984, 2003]]) == 1962'] }),
  fn({ en: 'ranges[i] = [start, end] covers every integer in it. Return `True` if every integer in [left, right] is covered by at least one range.', hi: 'ranges[i] = [start, end] apne andar ka har integer cover karta hai. Agar [left, right] ka har integer kam se kam ek range se cover ho to `True`.', sig: 'is_covered(ranges, left, right)',
    sol: c`def is_covered(ranges, left, right):
    diff = [0] * 52
    for s, e in ranges:
        diff[s] += 1
        diff[e + 1] -= 1
    run = 0
    for x in range(1, 51):
        run += diff[x]
        if left <= x <= right and run == 0:
            return False
    return True`, ref: c`def is_covered(ranges, left, right):
    return all(any(s <= x <= e for s, e in ranges) for x in range(left, right + 1))`, gen: '([sorted([R.randint(1, 20), R.randint(1, 20)]) for _ in range(R.randint(1, 4))], *sorted([R.randint(1, 20), R.randint(1, 20)]))', ex: ['is_covered([[8, 11], [5, 16], [4, 5], [7, 14]], 5, 13) is True', 'is_covered([[9, 15], [4, 5]], 3, 9) is False'] }),
  fn({ en: 'Count indices i (0 ≤ i < n − 1) where the sum of nums[0..i] is ≥ the sum of nums[i + 1..n − 1].', hi: 'Indices i (0 ≤ i < n − 1) gino jahan nums[0..i] ka jod ≥ nums[i + 1..n − 1] ka jod ho.', sig: 'ways_to_split(nums)', one: true,
    sol: c`def ways_to_split(nums):
    total, left, count = sum(nums), 0, 0
    for x in nums[:-1]:
        left += x
        if left >= total - left:
            count += 1
    return count`, ref: c`def ways_to_split(nums):
    return sum(1 for i in range(len(nums) - 1) if sum(nums[:i + 1]) >= sum(nums[i + 1:]))`, gen: 'rand_list(R, R.randint(2, 10))', ex: ['ways_to_split([-16, 17, 13, -13, 13, 15, -10, -8, 13, -2]) == 6', 'ways_to_split([-20, -2, 5, -12, -6, -6]) == 2'] }),
  fn({ en: 'A word is "vowel" if it starts and ends with a vowel. For each query [l, r] return how many words in words[l..r] are vowel words, using a prefix count.', hi: 'Word "vowel" hai agar vowel se shuru aur khatam ho. Har query [l, r] ke liye words[l..r] mein kitne vowel words hain, prefix count se.', sig: 'vowel_strings(words, queries)',
    sol: c`def vowel_strings(words, queries):
    pre = [0]
    for w in words:
        pre.append(pre[-1] + (w[0] in "aeiou" and w[-1] in "aeiou"))
    return [pre[r + 1] - pre[l] for l, r in queries]`, ref: c`def vowel_strings(words, queries):
    return [sum(1 for w in words[l:r + 1] if w[0] in "aeiou" and w[-1] in "aeiou") for l, r in queries]`, gen: '(lambda ws: (ws, [sorted((R.randrange(len(ws)), R.randrange(len(ws)))) for _ in range(R.randint(1, 5))]))([rand_str(R, R.randint(1, 4), "abe") for _ in range(R.randint(1, 8))])', ex: ['vowel_strings([\'b\', \'aeb\', \'ebae\', \'baae\', \'b\'], [[3, 4]]) == [0]', 'vowel_strings([\'ae\', \'abbb\'], [[0, 0]]) == [1]'] }),
  fn({ en: 'Return `answer` where answer[i][j] is the sum of mat[r][c] for all r in [i − k, i + k] and c in [j − k, j + k] that lie inside the matrix. Use a 2D prefix table.', hi: '`answer` return karo jahan answer[i][j], matrix ke andar ke saare r in [i − k, i + k] aur c in [j − k, j + k] ke mat[r][c] ka jod ho. 2D prefix table use karo.', sig: 'matrix_block_sum(mat, k)',
    sol: c`def matrix_block_sum(mat, k):
    m, n = len(mat), len(mat[0])
    P = [[0] * (n + 1) for _ in range(m + 1)]
    for r in range(m):
        for c in range(n):
            P[r + 1][c + 1] = mat[r][c] + P[r][c + 1] + P[r + 1][c] - P[r][c]
    out = [[0] * n for _ in range(m)]
    for i in range(m):
        for j in range(n):
            r1, c1 = max(0, i - k), max(0, j - k)
            r2, c2 = min(m - 1, i + k), min(n - 1, j + k)
            out[i][j] = P[r2 + 1][c2 + 1] - P[r1][c2 + 1] - P[r2 + 1][c1] + P[r1][c1]
    return out`, ref: c`def matrix_block_sum(mat, k):
    m, n = len(mat), len(mat[0])
    return [[sum(mat[r][c] for r in range(max(0, i - k), min(m, i + k + 1)) for c in range(max(0, j - k), min(n, j + k + 1))) for j in range(n)] for i in range(m)]`, gen: '((lambda m, n: [[R.randint(0, 9) for _ in range(n)] for _ in range(m)])(R.randint(1, 5), R.randint(1, 5)), R.randint(0, 3))', ex: ['matrix_block_sum([[0, 2, 8], [5, 0, 7]], 0) == [[0, 2, 8], [5, 0, 7]]', 'matrix_block_sum([[4, 2, 7]], 1) == [[6, 13, 9]]'] }),
  fn({ en: 'Start with an n × n zero matrix. Each query [r1, c1, r2, c2] adds 1 to every cell of that rectangle. Return the final matrix using a **2D difference array** (+1 at (r1, c1), −1 at (r1, c2 + 1) and (r2 + 1, c1), +1 at (r2 + 1, c2 + 1), then 2D prefix sums).', hi: 'n × n zero matrix se shuru. Har query [r1, c1, r2, c2] us rectangle ke har cell mein 1 jodti hai. **2D difference array** se final matrix return karo ((r1, c1) par +1, (r1, c2 + 1) aur (r2 + 1, c1) par −1, (r2 + 1, c2 + 1) par +1, phir 2D prefix sums).', sig: 'range_add_queries(n, queries)',
    sol: c`def range_add_queries(n, queries):
    d = [[0] * (n + 1) for _ in range(n + 1)]
    for r1, c1, r2, c2 in queries:
        d[r1][c1] += 1
        d[r1][c2 + 1] -= 1
        d[r2 + 1][c1] -= 1
        d[r2 + 1][c2 + 1] += 1
    for r in range(n):
        for c in range(n):
            if r:
                d[r][c] += d[r - 1][c]
            if c:
                d[r][c] += d[r][c - 1]
            if r and c:
                d[r][c] -= d[r - 1][c - 1]
    return [row[:n] for row in d[:n]]`, ref: c`def range_add_queries(n, queries):
    g = [[0] * n for _ in range(n)]
    for r1, c1, r2, c2 in queries:
        for r in range(r1, r2 + 1):
            for c in range(c1, c2 + 1):
                g[r][c] += 1
    return g`, gen: '(lambda n: (n, [(lambda a, b: [a[0], b[0], a[1], b[1]])(sorted((R.randrange(n), R.randrange(n))), sorted((R.randrange(n), R.randrange(n)))) for _ in range(R.randint(0, 5))]))(R.randint(1, 5))', ex: ['range_add_queries(2, [[1, 1, 1, 1], [0, 0, 1, 1]]) == [[1, 1], [1, 2]]', 'range_add_queries(1, [[0, 0, 0, 0]]) == [[1]]'] }),
  fn({ en: 'Return the maximum absolute value of the sum of any (possibly empty) subarray. It equals max(prefix) − min(prefix) over all prefix sums including 0.', hi: 'Kisi bhi (khaali bhi) subarray ke jod ki maximum absolute value. Ye 0 samet saare prefix sums par max(prefix) − min(prefix) hai.', sig: 'max_absolute_sum(nums)', one: true,
    sol: c`def max_absolute_sum(nums):
    hi = lo = run = 0
    for x in nums:
        run += x
        hi = max(hi, run)
        lo = min(lo, run)
    return hi - lo`, ref: c`def max_absolute_sum(nums):
    n = len(nums)
    return max([0] + [abs(sum(nums[i:j])) for i in range(n) for j in range(i + 1, n + 1)])`, gen: 'rand_list(R, nmax=12)', big: '[R.randint(-10**4, 10**4) for _ in range(200000)]', limit: 2, ex: ['max_absolute_sum([14, 4, -2, -19, -18, -18, 14, -19, 18, -19]) == 63', 'max_absolute_sum([-16, -18, -19, 18, -17]) == 53'] }),
  fn({ en: 'For the sorted list `nums`, return result[i] = Σ |nums[i] − nums[j]| over all j, in O(n): elements to the left contribute nums[i]·i − (sum of left), elements to the right (sum of right) − nums[i]·(count right).', hi: 'Sorted list `nums` ke liye result[i] = saare j par Σ |nums[i] − nums[j]|, O(n) mein: left ke elements nums[i]·i − (left ka jod), right ke (right ka jod) − nums[i]·(right ki ginti).', sig: 'abs_diff_sums(nums)', one: true,
    sol: c`def abs_diff_sums(nums):
    n, total, left, out = len(nums), sum(nums), 0, []
    for i, x in enumerate(nums):
        right = total - left - x
        out.append(x * i - left + right - x * (n - 1 - i))
        left += x
    return out`, ref: c`def abs_diff_sums(nums):
    return [sum(abs(x - y) for y in nums) for x in nums]`, gen: 'sorted(rand_list(R, lo=1, hi=30))', ex: ['abs_diff_sums([4, 5, 12, 16, 19, 29]) == [61, 57, 43, 43, 49, 89]', 'abs_diff_sums([11, 15, 21]) == [14, 10, 16]'] }),
  fn({ en: '`customers[i]` is "Y" if customers come in hour i, else "N". Closing at hour j costs 1 for each "N" before j (open with no one) plus 1 for each "Y" from j on (closed while people come). Return the earliest j (0..n) with the minimum penalty.', hi: '`customers[i]` "Y" hai agar ghante i mein customers aaye, warna "N". Ghante j par band karne ki keemat: j se pehle har "N" ke liye 1 (khula lekin koi nahi) plus j se aage har "Y" ke liye 1 (band jab log aaye). Sabse kam penalty wala sabse pehla j (0..n).', sig: 'best_closing_time(customers)', one: true,
    sol: c`def best_closing_time(customers):
    penalty = customers.count("Y")      # closing at hour 0
    best, best_j = penalty, 0
    for j, ch in enumerate(customers, 1):
        penalty += -1 if ch == "Y" else 1
        if penalty < best:
            best, best_j = penalty, j
    return best_j`, ref: c`def best_closing_time(customers):
    n = len(customers)
    cost = [customers[:j].count("N") + customers[j:].count("Y") for j in range(n + 1)]
    return cost.index(min(cost))`, gen: 'rand_str(R, R.randint(1, 12), "YN")', ex: ['best_closing_time(\'YNNYYYYYYYYN\') == 11', 'best_closing_time(\'YYNYYYYYYYYY\') == 12'] }),
  fn({ en: 'A 2 × n grid of points. Robot 1 goes from (0, 0) to (1, n − 1) moving right/down, collecting and zeroing points; then robot 2 does the same and collects what is left. Robot 1 minimises robot 2\'s score. Return robot 2\'s score. (If robot 1 goes down at column i, robot 2 gets max(top suffix after i, bottom prefix before i).)', hi: '2 × n points ka grid. Robot 1 (0, 0) se (1, n − 1) tak right/down chalta hai, points lekar zero karta hai; phir robot 2 wahi karta hai aur bacha hua leta hai. Robot 1 robot 2 ka score kam se kam karta hai. Robot 2 ka score return karo. (Agar robot 1 column i par neeche jaaye, robot 2 ko max(i ke baad ka top suffix, i se pehle ka bottom prefix) milta hai.)', sig: 'grid_game(grid)', one: true,
    sol: c`def grid_game(grid):
    top = sum(grid[0])
    bottom = 0
    best = None
    for i in range(len(grid[0])):
        top -= grid[0][i]
        second = max(top, bottom)
        best = second if best is None else min(best, second)
        bottom += grid[1][i]
    return best`, ref: c`def grid_game(grid):
    n = len(grid[0])
    return min(max(sum(grid[0][i + 1:]), sum(grid[1][:i])) for i in range(n))`, gen: '(lambda n: [[R.randint(1, 9) for _ in range(n)] for _ in range(2)])(R.randint(1, 8))', ex: ['grid_game([[7, 8, 8, 4, 1, 3, 9], [9, 6, 3, 4, 8, 5, 4]]) == 17', 'grid_game([[1, 1, 6], [4, 4, 8]]) == 6'] }),
  fn({ en: 'For each i, shift the first i + 1 letters of `s` by shifts[i] (z wraps to a). Return the final string in O(n) using suffix sums: letter i moves by shifts[i] + shifts[i + 1] + ….', hi: 'Har i ke liye `s` ke pehle i + 1 letters ko shifts[i] se shift karo (z ke baad a). Suffix sums se O(n) mein final string: letter i shifts[i] + shifts[i + 1] + … se khiskta hai.', sig: 'shifting_letters(s, shifts)',
    sol: c`def shifting_letters(s, shifts):
    out = []
    total = 0
    for i in range(len(s) - 1, -1, -1):
        total += shifts[i]
        out.append(chr((ord(s[i]) - 97 + total) % 26 + 97))
    return "".join(reversed(out))`, ref: c`def shifting_letters(s, shifts):
    a = [ord(ch) - 97 for ch in s]
    for i, k in enumerate(shifts):
        for j in range(i + 1):
            a[j] = (a[j] + k) % 26
    return "".join(chr(x + 97) for x in a)`, gen: '(lambda w: (w, [R.randint(0, 30) for _ in w]))(rand_str(R, R.randint(1, 8), "abcxyz"))', ex: ['shifting_letters(\'zbxybxx\', [21, 8, 12, 18, 30, 5, 10]) == \'zgujumh\'', 'shifting_letters(\'xxyc\', [4, 1, 13, 0]) == \'pllc\''] }),
  fn({ en: 'Each shift [l, r, d] moves the letters s[l..r] forward (d = 1) or backward (d = 0) by one, wrapping around. Apply all shifts with a difference array and return the string.', hi: 'Har shift [l, r, d] letters s[l..r] ko ek aage (d = 1) ya peeche (d = 0) khiskaata hai, ghoomkar. Saare shifts difference array se lagao aur string return karo.', sig: 'shifting_letters_two(s, shifts)',
    sol: c`def shifting_letters_two(s, shifts):
    diff = [0] * (len(s) + 1)
    for l, r, d in shifts:
        v = 1 if d == 1 else -1
        diff[l] += v
        diff[r + 1] -= v
    out, run = [], 0
    for i, ch in enumerate(s):
        run += diff[i]
        out.append(chr((ord(ch) - 97 + run) % 26 + 97))
    return "".join(out)`, ref: c`def shifting_letters_two(s, shifts):
    a = [ord(ch) - 97 for ch in s]
    for l, r, d in shifts:
        for i in range(l, r + 1):
            a[i] = (a[i] + (1 if d else -1)) % 26
    return "".join(chr(x + 97) for x in a)`, gen: '(lambda w: (w, [[*sorted((R.randrange(len(w)), R.randrange(len(w)))), R.randint(0, 1)] for _ in range(R.randint(0, 6))]))(rand_str(R, R.randint(1, 8), "abyz"))', ex: ['shifting_letters_two(\'bza\', [[0, 1, 0], [0, 2, 0], [0, 1, 1]]) == \'ayz\'', 'shifting_letters_two(\'azbzy\', [[1, 4, 0]]) == \'ayayx\''] }),
  fn({ en: '`s` has plates "*" and candles "|". For each query [l, r], count the plates in s[l..r] that have a candle somewhere to their left **and** right inside the substring. Precompute plate prefix counts, the nearest candle to the left, and the nearest candle to the right.', hi: '`s` mein plates "*" aur candles "|" hain. Har query [l, r] ke liye s[l..r] ki wo plates gino jinke substring ke andar left **aur** right dono taraf koi candle ho. Plate prefix counts, left ki sabse paas candle, aur right ki sabse paas candle pehle se nikaalo.', sig: 'plates_between(s, queries)',
    sol: c`def plates_between(s, queries):
    n = len(s)
    pre = [0] * (n + 1)
    for i, ch in enumerate(s):
        pre[i + 1] = pre[i] + (ch == "*")
    left = [-1] * n
    last = -1
    for i, ch in enumerate(s):
        if ch == "|":
            last = i
        left[i] = last
    right = [n] * n
    nxt = n
    for i in range(n - 1, -1, -1):
        if s[i] == "|":
            nxt = i
        right[i] = nxt
    out = []
    for l, r in queries:
        a, b = right[l], left[r]          # first candle inside, last candle inside
        out.append(pre[b] - pre[a] if a < b else 0)
    return out`, ref: c`def plates_between(s, queries):
    out = []
    for l, r in queries:
        sub = s[l:r + 1]
        if sub.count("|") < 2:
            out.append(0)
        else:
            a, b = sub.index("|"), sub.rindex("|")
            out.append(sub[a:b].count("*"))
    return out`, gen: '(lambda w: (w, [sorted((R.randrange(len(w)), R.randrange(len(w)))) for _ in range(R.randint(1, 5))]))(rand_str(R, R.randint(1, 12), "**|"))', ex: ['plates_between(\'*|*|**||*\', [[0, 2], [1, 3], [2, 2]]) == [0, 1, 0]', 'plates_between(\'|\', [[0, 0], [0, 0]]) == [0, 0]'] }),
  fn({ en: 'For each query [l, r, k]: you may rearrange s[l..r] and replace up to k letters. Can it become a palindrome? Keep a prefix **parity mask** (bit c flips each time letter c appears); the number of odd letters is popcount(mask[r + 1] ^ mask[l]), and you need odd // 2 ≤ k. Return a list of booleans.', hi: 'Har query [l, r, k]: s[l..r] ko dobara saja sakte ho aur k tak letters badal sakte ho. Kya palindrome ban sakta hai? Prefix **parity mask** rakho (letter c aane par bit c palatti hai); odd letters ki ginti popcount(mask[r + 1] ^ mask[l]) hai, aur odd // 2 ≤ k chahiye. Booleans ki list return karo.', sig: 'can_make_pali_queries(s, queries)',
    sol: c`def can_make_pali_queries(s, queries):
    masks = [0]
    for ch in s:
        masks.append(masks[-1] ^ (1 << (ord(ch) - 97)))
    out = []
    for l, r, k in queries:
        odd = bin(masks[r + 1] ^ masks[l]).count("1")
        out.append(odd // 2 <= k)
    return out`, ref: c`from collections import Counter

def can_make_pali_queries(s, queries):
    return [sum(v % 2 for v in Counter(s[l:r + 1]).values()) // 2 <= k for l, r, k in queries]`, gen: '(lambda w: (w, [[*sorted((R.randrange(len(w)), R.randrange(len(w)))), R.randint(0, 2)] for _ in range(R.randint(1, 6))]))(rand_str(R, R.randint(1, 12), "abcd"))', ex: ['can_make_pali_queries(\'abadcaaa\', [[0, 5, 2], [3, 5, 1]]) == [True, True]', 'can_make_pali_queries(\'accaa\', [[0, 1, 1]]) == [True]'] }),
  fn({ en: 'For each i, the average difference is |floor(avg of first i + 1) − floor(avg of the rest)| (the average of zero items is 0). Return the index with the minimum, the smallest index on ties.', hi: 'Har i ke liye average difference |floor(pehle i + 1 ka avg) − floor(baaki ka avg)| hai (zero items ka average 0). Minimum wala index, barabari mein sabse chhota.', sig: 'minimum_average_difference(nums)', one: true,
    sol: c`def minimum_average_difference(nums):
    n, total, left = len(nums), sum(nums), 0
    best, best_i = None, 0
    for i, x in enumerate(nums):
        left += x
        right_count = n - i - 1
        right_avg = (total - left) // right_count if right_count else 0
        diff = abs(left // (i + 1) - right_avg)
        if best is None or diff < best:
            best, best_i = diff, i
    return best_i`, ref: c`def minimum_average_difference(nums):
    n = len(nums)
    def d(i):
        a = sum(nums[:i + 1]) // (i + 1)
        b = sum(nums[i + 1:]) // (n - i - 1) if n - i - 1 else 0
        return abs(a - b)
    return min(range(n), key=lambda i: (d(i), i))`, gen: 'rand_list(R, R.randint(1, 10), lo=0, hi=20)', ex: ['minimum_average_difference([1, 10, 12, 6, 18, 12, 12, 12, 15, 18]) == 4', 'minimum_average_difference([18, 2, 17, 16, 13, 8, 3]) == 1'] }),
);
