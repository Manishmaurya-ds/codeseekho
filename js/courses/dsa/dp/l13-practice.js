// DSA › Dynamic programming › 13. DP practice: which pattern is it? Original lesson for CodeSeekho.
import { c, p, h, tip, warn, ex, quiz, mcq, fn, prog, lesson } from '../kit.js';

export default lesson('dp-practice', 'DP practice: which pattern is it?', 'DP practice: ye kaunsa pattern hai?',
  p(`You know all the big DP patterns now. In a test nobody tells you which one to use. So here is a map: look at the **input** and at the **question**, and find the state.

| What you see | State to try first |
|---|---|
| a row, "take or leave", neighbours forbidden | \`best[i]\`: the first i things |
| a row cut into pieces | \`best[i]\`: the last piece is j … i |
| exactly k pieces, at most k actions | add k: \`best[k][i]\` |
| a sum or weight limit | \`best[weight]\` (knapsack) |
| two strings or two lists | \`best[i][j]\`: two beginnings |
| one string, both ends count, palindromes | \`best[i][j]\`: the part i … j |
| subsequence that must fit to its last element | \`best[i]\`: ends exactly at i |
| "yesterday I did …" | one number per state (state machine) |
| n ≤ 20 and "each exactly once" | bit mask |
| a tree | values per vertex, children first |
| numbers up to 10¹⁸, a property of digits | digit DP |

Then five questions: **What does a cell mean** (one full sentence)? **Which last step** is possible? **Where do I begin?** **In which order** do I fill? **Where is the answer?**`,
    `Ab tum saare bade DP patterns jaante ho. Test mein koi nahi batata kaunsa lena hai. To ye raha naksha: **input** aur **sawaal** dekho, aur state dhoondho.

| Kya dikhta hai | Pehle ye state aazmao |
|---|---|
| line, "lo ya chhodo", padosi mana | \`best[i]\`: pehli i cheezein |
| line ko tukdon mein kaatna | \`best[i]\`: aakhri tukda j … i |
| theek k tukde, zyada se zyada k actions | k jodo: \`best[k][i]\` |
| jod ya weight ki limit | \`best[weight]\` (knapsack) |
| do strings ya do lists | \`best[i][j]\`: do shuruaatein |
| ek string, dono sire, palindromes | \`best[i][j]\`: hissa i … j |
| subsequence jo aakhri element se fit ho | \`best[i]\`: theek i par khatam |
| "kal maine … kiya" | har state ka ek number (state machine) |
| n ≤ 20 aur "har ek theek ek baar" | bit mask |
| tree | har vertex ki values, bachche pehle |
| 10¹⁸ tak ke numbers, digits ki property | digit DP |

Phir paanch sawaal: **Cell ka matlab** (ek poora vaakya)? **Aakhri kadam** kaunse ho sakte hain? **Kahan se shuru?** **Kis kram mein** bharna? **Jawab kahan hai?**`),
  ex('From a slow recursion to a fast table', 'Slow recursion se tez table tak', c`# Task: visit places from left to right, beginning at place 0; each visited place gives its points,
# but going from an even number to an odd one (or back) costs x points.
points, x = [2, 3, 6, 1, 9, 2], 5

# Step 1: the plain recursion. "best(i, parity)": most points from place i on, last visited number had this parity
def best(i, parity):
    if i == len(points):
        return 0
    skip = best(i + 1, parity)
    cost = 0 if points[i] % 2 == parity else x
    take = points[i] - cost + best(i + 1, points[i] % 2)
    return max(skip, take)

print(points[0] + best(1, points[0] % 2))

# Step 2: only two parities matter, so two numbers are enough
even, odd = float("-inf"), float("-inf")
if points[0] % 2 == 0:
    even = points[0]
else:
    odd = points[0]
for v in points[1:]:
    if v % 2 == 0:
        even = max(even, odd - x) + v
    else:
        odd = max(odd, even - x) + v
print(max(even, odd))`,
    `- Always write the slow recursion first. It is a direct translation of the task, and later it tests your fast version.
- Look at its parameters: \`i\` and \`parity\`. So there are only 2 · n different calls, that is the whole DP.
- Points are never negative, so an equal parity is always taken: \`even + v\`, no "skip" needed.`,
    `- Hamesha pehle slow recursion likho. Wo task ka seedha translation hai, aur baad mein tez version ko test karta hai.
- Uske parameters dekho: \`i\` aur \`parity\`. To sirf 2 · n alag calls, wahi poora DP hai.
- Points kabhi negative nahi, to barabar parity hamesha li jaati hai: \`even + v\`, "skip" ki zaroorat nahi.`),
  tip(`Stuck? Solve the **smallest cases by hand** (n = 0, 1, 2, 3), then ask: "If somebody gave me the answers for all smaller inputs, how would I get this one?"`,
    `Atak gaye? **Sabse chhote cases haath se** karo (n = 0, 1, 2, 3), phir poochho: "Agar koi mujhe saare chhote inputs ke jawab de de, to ye kaise nikaloon?"`),
  quiz(
    mcq('"Cut a string into as few palindromes as possible." Which state?', '"String ko kam se kam palindromes mein kaato." Kaunsi state?', [['best[i]: the first i letters', 'best[i]: pehle i letters'], ['a bit mask of letters', 'letters ka bit mask'], ['best[weight]', 'best[weight]']], 0, 'A row cut into pieces: look at the last piece.', 'Line ko tukdon mein kaatna: aakhri tukda dekho.'),
    mcq('"12 workers, 12 jobs, each worker one job." Which pattern?', '"12 workers, 12 kaam, har worker ek kaam." Kaunsa pattern?', [['Bit mask over the jobs', 'Kaamon par bit mask'], ['Digit DP', 'Digit DP'], ['Two strings', 'Do strings'], ['Knapsack', 'Knapsack']], 0, 'n is small and each is used exactly once.', 'n chhota aur har ek theek ek baar.'),
    mcq('"At most k changes" appears in a task with best[i]. What do you do?', 'best[i] wale task mein "zyada se zyada k changes". Kya karoge?', [['Add k as a second index', 'k ko doosra index banao'], ['Ignore it', 'Ignore karo'], ['Sort first', 'Pehle sort karo']], 0, 'What you must remember goes into the state.', 'Jo yaad rakhna hai wo state mein jaata hai.'),
  ),

  h('Practice: along a row', 'Practice: line par'),
  fn({ en: 'The task of the example above: start at 0, go only forward, a change between even and odd costs x. Return the most points.', hi: 'Upar ke example ka task: 0 se shuru, sirf aage, even-odd badalne ka kharcha x. Sabse zyada points return karo.', sig: 'visit_places(points, x)',
    sol: c`def visit_places(points, x):
    best = [float("-inf")] * 2
    best[points[0] % 2] = points[0]
    for v in points[1:]:
        q = v % 2
        best[q] = max(best[q], best[1 - q] - x) + v
    return max(best)`, ref: c`def visit_places(points, x):
    n = len(points)
    b = [0] * n
    for i in range(n - 1, -1, -1):
        b[i] = points[i] + max([0] + [b[j] - (x if (points[i] + points[j]) % 2 else 0) for j in range(i + 1, n)])
    return b[0]`, gen: '(rand_list(R, R.randint(1, 10), 1, 12), R.randint(1, 10))', ex: ['visit_places([11, 11, 8, 12, 1, 8, 10, 9, 3, 11], 10) == 63', 'visit_places([9, 4, 11, 11, 5, 3], 10) == 39'] }),
  fn({ en: 'Replace **exactly one** number by its square. Return the largest possible sum of a non-empty subarray.', hi: '**Theek ek** number ko uske square se badlo. Non-empty subarray ka sabse bada mumkin jod return karo.', sig: 'sum_after_square(nums)', one: true, hint: ['Two states: the subarray that ends here has used the square, or not yet.', 'Do states: yahan khatam hone wale subarray ne square use kiya, ya abhi nahi.'],
    sol: c`def sum_after_square(nums):
    plain, used, best = 0, float("-inf"), float("-inf")
    for x in nums:
        used = max(used + x, max(plain, 0) + x * x)
        plain = max(plain, 0) + x
        best = max(best, used)
    return best`, ref: c`def sum_after_square(nums):
    n, b = len(nums), None
    for k in range(n):
        a = nums[:k] + [nums[k] ** 2] + nums[k + 1:]
        for i in range(n):
            for j in range(i + 1, n + 1):
                t = sum(a[i:j])
                b = t if b is None else max(b, t)
    return b`, gen: 'rand_list(R, R.randint(1, 9), -6, 6)', ex: ['sum_after_square([-4, -6, -3, 5, -5, -2, -5, -4, -2]) == 38', 'sum_after_square([2, 0, -5, -1, 4, 1, -2]) == 31'] }),
  fn({ en: 'The alternating sum of a subarray: first − second + third − …. Return the largest one.', hi: 'Subarray ka alternating sum: pehla − doosra + teesra − …. Sabse bada return karo.', sig: 'alternating_best(nums)', one: true, hint: ['Two numbers per place: the last one was added, or subtracted.', 'Har jagah do numbers: aakhri joda gaya, ya ghataya.'],
    sol: c`def alternating_best(nums):
    plus, minus, best = float("-inf"), float("-inf"), float("-inf")
    for x in nums:
        plus, minus = max(x, minus + x), plus - x
        best = max(best, plus, minus)
    return best`, ref: c`def alternating_best(nums):
    n = len(nums)
    return max(sum(x if k % 2 == 0 else -x for k, x in enumerate(nums[i:j])) for i in range(n) for j in range(i + 1, n + 1))`, gen: 'rand_list(R, R.randint(1, 10), -9, 9)', ex: ['alternating_best([-1, -2, -7, 1, -8, -2, -1, -3, -2, 2]) == 14', 'alternating_best([-1, 6, 2, -1, 6, -5, 2]) == 16'] }),
  fn({ en: 'Two drinks A and B; `a[i]`, `b[i]`: energy in hour i. Drink one of them every hour; changing to the other costs one hour without a drink. Return the most energy.', hi: 'Do drinks A aur B; `a[i]`, `b[i]`: ghante i ki energy. Har ghanta ek piyo; doosre par jaane mein ek ghanta bina drink. Sabse zyada energy return karo.', sig: 'energy_boost(a, b)',
    sol: c`def energy_boost(a, b):
    x = y = pause_x = pause_y = 0                      # pause_x: this hour empty, next one A
    for p, q in zip(a, b):
        x, y, pause_x, pause_y = max(x, pause_x) + p, max(y, pause_y) + q, y, x
    return max(x, y)`, ref: c`def energy_boost(a, b):
    n = len(a)
    from functools import lru_cache
    @lru_cache(None)
    def go(i, k):
        if i >= n:
            return 0
        return (a, b)[k][i] + max(go(i + 1, k), go(i + 2, 1 - k))
    return max(go(0, 0), go(0, 1))`, gen: '(lambda n: (rand_list(R, n, 1, 12), rand_list(R, n, 1, 12)))(R.randint(1, 10))', ex: ['energy_boost([10, 10, 1, 8, 8, 12], [11, 1, 9, 12, 1, 10]) == 49', 'energy_boost([10, 5, 3], [10, 12, 10]) == 32'] }),
  fn({ en: 'Three lanes and points 0 … n; `blocks[i]` is the lane (1 – 3) with a stone at point i, 0 for none. A frog starts in lane 2 at point 0; running forward is free, jumping to any other free lane at the same point costs 1. Fewest jumps to reach point n?', hi: 'Teen lanes aur points 0 … n; `blocks[i]` point i par patthar wali lane (1 – 3), 0 = koi nahi. Mendhak lane 2, point 0 se; aage daudna free, usi point par kisi doosri khaali lane mein koodna 1. Point n tak kam se kam jumps?', sig: 'lane_jumps(blocks)', one: true,
    sol: c`def lane_jumps(blocks):
    INF = float("inf")
    cost = [1, 0, 1]
    for stone in blocks:
        if stone:
            cost[stone - 1] = INF
        low = min(cost)
        for lane in range(3):
            if lane != stone - 1:
                cost[lane] = min(cost[lane], low + 1)
    return min(cost)`, ref: c`def lane_jumps(blocks):
    n = len(blocks) - 1
    level, seen, k = {(0, 2)}, {(0, 2)}, 0
    while True:
        st = list(level)
        while st:
            i, l = st.pop()
            if i < n and blocks[i + 1] != l and (i + 1, l) not in level:
                level.add((i + 1, l))
                st.append((i + 1, l))
        if any(i == n for i, l in level):
            return k
        seen |= level
        level = {(i, m) for i, l in level for m in (1, 2, 3) if blocks[i] != m} - seen
        k += 1`, gen: '[0] + [R.randint(0, 3) for _ in range(R.randint(0, 9))] + [0]', ex: ['lane_jumps([0, 0, 2, 1, 1, 1, 2, 3, 1, 3, 0]) == 3', 'lane_jumps([0, 0, 3, 3, 2, 2, 3, 0]) == 1'] }),
  fn({ en: '`prices[i]`, i from 1. If you **buy** fruit i, you may take the next i fruits for free (you may still buy one of them to get its offer). Return the smallest sum to get all.', hi: '`prices[i]`, i 1 se. Fruit i **khareedo** to agle i fruits free le sakte ho (phir bhi unme se ek khareed kar uska offer le sakte ho). Sab lene ka sabse kam jod return karo.', sig: 'fruit_cost(prices)', one: true, hint: ['best[i]: cheapest way for the fruits from i on, if i is bought.', 'best[i]: i se aage ke fruits ka sabse sasta tareeka, agar i khareeda.'],
    sol: c`def fruit_cost(prices):
    n = len(prices)
    best = [0] * (2 * n + 3)                          # best[i]: i is bought (i > n: nothing left to pay)
    for i in range(n, 0, -1):
        best[i] = prices[i - 1] + min(best[i + 1:2 * i + 2])
    return best[1]`, ref: c`def fruit_cost(prices):
    n, b = len(prices), None
    for m in range(1 << n):
        ok, free = True, 0
        for i in range(1, n + 1):
            if m >> i - 1 & 1:
                free = max(free, 2 * i)
            elif i > free:
                ok = False
        if ok:
            t = sum(prices[i] for i in range(n) if m >> i & 1)
            b = t if b is None else min(b, t)
    return b`, gen: 'rand_list(R, R.randint(1, 10), 1, 20)', ex: ['fruit_cost([18, 17, 13, 20, 16, 15, 16, 1, 12, 14]) == 46', 'fruit_cost([8, 19, 14, 6, 8, 20, 8]) == 28'] }),
  fn({ en: 'One step adds 1 to a number. In every subarray of length ≥ 3 the largest number must be ≥ k. Return the fewest steps.', hi: 'Ek step kisi number mein 1 jodta hai. Length ≥ 3 ke har subarray ka sabse bada number ≥ k ho. Kam se kam steps return karo.', sig: 'raise_to_k(nums, k)', hint: ['Enough: in any three neighbours one is ≥ k. State: the last raised place.', 'Kaafi: har teen padosiyon mein ek ≥ k. State: aakhri uthayi gayi jagah.'],
    sol: c`def raise_to_k(nums, k):
    a = b = c = 0                        # cheapest if the last raised one is 3, 2, 1 places back
    for x in nums:
        a, b, c = b, c, min(a, b, c) + max(0, k - x)
    return min(a, b, c)`, ref: c`def raise_to_k(nums, k):
    n, best = len(nums), None
    for m in range(1 << n):
        if all(m >> i & 7 for i in range(n - 2)):
            t = sum(max(0, k - nums[i]) for i in range(n) if m >> i & 1)
            best = t if best is None else min(best, t)
    return best`, gen: '(rand_list(R, R.randint(3, 10), 0, 9), R.randint(0, 10))', ex: ['raise_to_k([3, 3, 1, 2, 1, 5, 0, 6, 9, 5], 10) == 15', 'raise_to_k([9, 3, 1, 6, 8, 8, 8], 10) == 7'] }),
  fn({ en: 'On an old phone the key 2 has three letters (2, 22, 222), and so on; 7 and 9 have four letters, the others three. `keys` are the pressed keys. How many texts could it be, mod 10⁹ + 7?', hi: 'Purane phone par key 2 ke teen letters (2, 22, 222), waise hi aage; 7 aur 9 ke chaar, baaki ke teen. `keys` dabayi gayi keys. Kitne texts ho sakte hain, mod 10⁹ + 7?', sig: 'count_texts(keys)', one: true,
    sol: c`def count_texts(keys):
    MOD, ways = 10 ** 9 + 7, [1]
    for i, ch in enumerate(keys):
        total = 0
        for size in range(1, (4 if ch in "79" else 3) + 1):       # the last letter used the last "size" presses
            if size > i + 1 or keys[i - size + 1] != ch:
                break
            total += ways[i + 1 - size]
        ways.append(total % MOD)
    return ways[-1]`, ref: c`def count_texts(keys):
    def go(s):
        if not s:
            return 1
        return sum(go(s[k:]) for k in range(1, 5 if s[0] in "79" else 4) if s[:k] == s[0] * k)
    return go(keys) % (10 ** 9 + 7)`, gen: 'rand_str(R, R.randint(1, 11), R.choice(["27", "9", "2", "2379"]))', ex: ['count_texts(\'99999999999\') == 773', 'count_texts(\'22222222222\') == 504'] }),
  fn({ en: 'A street with n plots on each side. Two houses must not be direct neighbours on the same side. Count the ways (also "no house") mod 10⁹ + 7.', hi: 'Sadak ke har taraf n plots. Same side par do ghar seedhe padosi nahi. Tareeke ("koi ghar nahi" bhi) mod 10⁹ + 7 gino.', sig: 'house_ways(n)', one: true,
    sol: c`def house_ways(n):
    empty, house = 1, 0
    for _ in range(n):
        empty, house = empty + house, empty
    return (empty + house) ** 2 % (10 ** 9 + 7)        # the two sides are independent`, ref: c`def house_ways(n):
    one = sum(not m & m << 1 for m in range(1 << n))
    return one * one % (10 ** 9 + 7)`, gen: 'R.randint(1, 13)', ex: ['house_ways(13) == 372100', 'house_ways(12) == 142129'] }),
  fn({ en: 'String of 0 (office) and 1 (shop). Choose three buildings, no two chosen neighbours of the same kind (patterns 010 and 101). Count the ways.', hi: '0 (office) aur 1 (dukaan) ki string. Teen buildings chuno, koi do lagatar chuni hui ek tarah ki nahi (patterns 010 aur 101). Tareeke gino.', sig: 'three_buildings(s)', one: true,
    sol: c`def three_buildings(s):
    ones, zeros, zero_one, one_zero, total = 0, 0, 0, 0, 0
    for ch in s:
        if ch == "0":
            total += zero_one
            one_zero += ones
            zeros += 1
        else:
            total += one_zero
            zero_one += zeros
            ones += 1
    return total`, ref: c`def three_buildings(s):
    from itertools import combinations
    return sum(a != b and b != d for a, b, d in combinations(s, 3))`, gen: 'rand_str(R, R.randint(3, 14), "01")', ex: ['three_buildings(\'01011011010011\') == 108', 'three_buildings(\'10110101000111\') == 110'] }),

  h('Practice: cut into pieces', 'Practice: tukdon mein kaato'),
  fn({ en: 'Cut the list into at most k non-empty pieces; the score is the sum of the averages. Return the largest score.', hi: 'List ko zyada se zyada k non-empty tukdon mein kaato; score = averages ka jod. Sabse bada score return karo.', sig: 'average_pieces(nums, k)', mode: 'float',
    sol: c`def average_pieces(nums, k):
    n, prefix = len(nums), [0]
    for x in nums:
        prefix.append(prefix[-1] + x)
    best = [0.0] + [prefix[i] / i for i in range(1, n + 1)]           # one piece
    for _ in range(k - 1):
        best = [0.0] + [max([best[i]] + [best[j] + (prefix[i] - prefix[j]) / (i - j) for j in range(1, i)]) for i in range(1, n + 1)]
    return best[n]`, ref: c`def average_pieces(nums, k):
    def go(a, k):
        b = sum(a) / len(a)
        if k > 1:
            for j in range(1, len(a)):
                b = max(b, sum(a[:j]) / j + go(a[j:], k - 1))
        return b
    return go(nums, k)`, gen: '(rand_list(R, R.randint(1, 8), 1, 12), R.randint(1, 4))', cases: '[([4, 8, 3, 8, 4, 11, 5, 3], 2), ([7, 6, 4, 11, 3, 7], 2)]' }),
  fn({ en: 'Cut the string into as few pieces as possible such that in every piece all occurring letters occur equally often. Return the number of pieces.', hi: 'String ko kam se kam tukdon mein kaato taaki har tukde mein aane wale saare letters barabar baar aayein. Tukdon ki ginti return karo.', sig: 'equal_count_pieces(s)', one: true, hint: ['A piece is balanced if (most frequent count) · (different letters) = its length.', 'Tukda balanced hai agar (sabse zyada count) · (alag letters) = uski length.'],
    sol: c`def equal_count_pieces(s):
    best = [0]
    for i in range(len(s)):
        count, top, low = {}, 0, float("inf")
        for j in range(i, -1, -1):
            count[s[j]] = count.get(s[j], 0) + 1
            top = max(top, count[s[j]])
            if top * len(count) == i - j + 1:
                low = min(low, best[j] + 1)
        best.append(low)
    return best[-1]`, ref: c`def equal_count_pieces(s):
    def go(t):
        if not t:
            return 0
        return min(1 + go(t[k:]) for k in range(1, len(t) + 1) if len({t[:k].count(x) for x in t[:k]}) == 1)
    return go(s)`, gen: 'rand_str(R, R.randint(1, 10), "abc")', ex: ['equal_count_pieces(\'caaabbcbca\') == 2', 'equal_count_pieces(\'ccabaabacb\') == 4'] }),
  fn({ en: 'Choose as many non-overlapping substrings as possible that are palindromes of length ≥ k. Return the number. (It is enough to look at the lengths k and k + 1. Why?)', hi: 'Jitne ho sakein non-overlapping substrings chuno jo length ≥ k ke palindromes hon. Ginti return karo. (Sirf length k aur k + 1 dekhna kaafi. Kyun?)', sig: 'separate_palindromes(s, k)', hint: ['A longer palindrome contains a shorter one around the same middle.', 'Lambe palindrome mein usi beech ke aas-paas chhota palindrome hota hai.'],
    sol: c`def separate_palindromes(s, k):
    best = [0] * (len(s) + 1)
    for i in range(1, len(s) + 1):
        best[i] = best[i - 1]
        for size in (k, k + 1):
            if size <= i and s[i - size:i] == s[i - size:i][::-1]:
                best[i] = max(best[i], best[i - size] + 1)
    return best[-1]`, ref: c`def separate_palindromes(s, k):
    from functools import lru_cache
    @lru_cache(None)
    def go(i):
        if i >= len(s):
            return 0
        return max([go(i + 1)] + [1 + go(j) for j in range(i + k, len(s) + 1) if s[i:j] == s[i:j][::-1]])
    return go(0)`, gen: '(lambda s: (s, R.randint(1, min(4, len(s)))))(rand_str(R, R.randint(1, 14), "ab"))', ex: ['separate_palindromes(\'aaaabbaaabbbba\', 1) == 14', 'separate_palindromes(\'bbbaabaabaaaab\', 2) == 5'] }),
  fn({ en: 'Cut the list into pieces. A piece costs k + (number of its elements whose value occurs more than once **in the piece**). Return the smallest total cost.', hi: 'List ko tukdon mein kaato. Tukde ka kharcha k + (uske wo elements jinki value **tukde mein** ek se zyada baar aati hai). Sabse kam kul kharcha return karo.', sig: 'split_cost(nums, k)',
    sol: c`def split_cost(nums, k):
    best = [0]
    for i in range(len(nums)):
        count, extra, low = {}, 0, float("inf")
        for j in range(i, -1, -1):
            c = count[nums[j]] = count.get(nums[j], 0) + 1
            extra += 2 if c == 2 else c > 2             # the second one makes two elements "not single"
            low = min(low, best[j] + k + extra)
        best.append(low)
    return best[-1]`, ref: c`def split_cost(nums, k):
    from functools import lru_cache
    @lru_cache(None)
    def go(i):
        if i == len(nums):
            return 0
        return min(k + sum(nums[i:j].count(x) > 1 for x in nums[i:j]) + go(j) for j in range(i + 1, len(nums) + 1))
    return go(0)`, gen: '(rand_list(R, R.randint(1, 10), 0, 3), R.randint(1, 6))', ex: ['split_cost([2, 2, 2, 1, 3, 2, 1, 1, 0, 0], 6) == 15', 'split_cost([2, 3, 0, 2, 2, 0, 1], 5) == 10'] }),
  fn({ en: 'A string of length L is a *semi-palindrome* if there is a divisor d < L of L such that for every r the letters at the places r, r + d, r + 2d, … form a palindrome. Cut `s` into k pieces (each of length ≥ 2) and change as few letters as possible so that all are semi-palindromes.', hi: 'L length ki string *semi-palindrome* hai agar L ka koi divisor d < L ho jisme har r ke liye jagah r, r + d, r + 2d, … ke letters palindrome banayein. `s` ko k tukdon (har ek length ≥ 2) mein kaato aur kam se kam letters badlo taaki sab semi-palindrome hon.', sig: 'semi_pieces(s, k)', n: 25,
    sol: c`def semi_pieces(s, k):
    n, INF = len(s), float("inf")

    def changes(t):
        size, low = len(t), INF
        for d in range(1, size):
            if size % d == 0:
                bad = 0
                for r in range(d):
                    row = t[r::d]
                    bad += sum(row[i] != row[-1 - i] for i in range(len(row) // 2))
                low = min(low, bad)
        return low

    cost = {(i, j): changes(s[i:j]) for i in range(n) for j in range(i + 2, n + 1)}
    best = [0] + [INF] * n
    for _ in range(k):
        best = [INF] + [min([best[i] + cost[i, j] for i in range(j - 1)], default=INF) for j in range(1, n + 1)]
    return best[n]`, ref: c`def semi_pieces(s, k):
    def ch(t):
        L = len(t)
        return min(sum(t[i] != t[(L // d - 1 - i // d) * d + i % d] for i in range(L)) // 2 for d in range(1, L) if L % d == 0)
    def go(t, k):
        if k == 1:
            return ch(t)
        return min(ch(t[:j]) + go(t[j:], k - 1) for j in range(2, len(t) - 2 * (k - 1) + 1))
    return go(s, k)`, gen: '(lambda s: (s, R.randint(1, len(s) // 2)))(rand_str(R, R.randint(2, 11), "abc"))', ex: ['semi_pieces(\'cbbabacbabc\', 2) == 1', 'semi_pieces(\'ccababcaaab\', 1) == 4'] }),
  fn({ en: 'Cut the list into pieces such that no value occurs in two different pieces. Count the ways mod 10⁹ + 7. (First find the smallest pieces, then think.)', hi: 'List ko aise tukdon mein kaato ki koi value do alag tukdon mein na aaye. Tareeke mod 10⁹ + 7 gino. (Pehle sabse chhote tukde dhoondho, phir socho.)', sig: 'good_cuts(nums)', one: true,
    sol: c`def good_cuts(nums):
    last = {x: i for i, x in enumerate(nums)}
    ways, end = 1, 0
    for i, x in enumerate(nums):
        if i > end:                                  # everything before i is closed: cut or don't cut here
            ways = ways * 2 % (10 ** 9 + 7)
        end = max(end, last[x])
    return ways`, ref: c`def good_cuts(nums):
    def go(i, seen):
        if i == len(nums):
            return 1
        return sum(go(j, seen | set(nums[i:j])) for j in range(i + 1, len(nums) + 1) if not seen & set(nums[i:j]))
    return go(0, frozenset()) % (10 ** 9 + 7)`, gen: 'rand_list(R, R.randint(1, 10), 1, 9)', ex: ['good_cuts([2, 1, 6, 5, 6, 6, 4, 3, 8, 7]) == 64', 'good_cuts([3, 3, 6, 8, 1, 1, 2, 4]) == 32'] }),

  h('Practice: subsequences and limits', 'Practice: subsequences aur limits'),
  fn({ en: 'Return the length of the longest subsequence in which each next number is larger by exactly d (d may be negative). O(n) with a dict.', hi: 'Sabse lambi subsequence ki length return karo jisme har agla number theek d bada ho (d negative ho sakta hai). Dict se O(n).', sig: 'fixed_step_run(nums, d)',
    sol: c`def fixed_step_run(nums, d):
    best = {}
    for x in nums:
        best[x] = best.get(x - d, 0) + 1
    return max(best.values())`, ref: c`def fixed_step_run(nums, d):
    b = [1] * len(nums)
    for i in range(len(nums)):
        for j in range(i):
            if nums[i] - nums[j] == d:
                b[i] = max(b[i], b[j] + 1)
    return max(b)`, gen: '(rand_list(R, R.randint(1, 14), -4, 8), R.randint(-2, 2))', ex: ['fixed_step_run([3, -3, 1, 3, -2, 6, 7, 1, 2, 1, 5, 7, -3], 1) == 2', 'fixed_step_run([2, 4, 1, 3, -1, 2, 4], -1) == 3'] }),
  fn({ en: 'All numbers > 0. Return the length of the longest subsequence with the sum exactly `target`, or −1.', hi: 'Saare numbers > 0. Theek `target` jod wali sabse lambi subsequence ki length return karo, ya −1.', sig: 'longest_with_sum(nums, target)',
    sol: c`def longest_with_sum(nums, target):
    best = [0] + [float("-inf")] * target
    for x in nums:
        for s in range(target, x - 1, -1):
            best[s] = max(best[s], best[s - x] + 1)
    return best[target] if best[target] > 0 else -1`, ref: c`def longest_with_sum(nums, target):
    return max([m.bit_count() for m in range(1 << len(nums)) if sum(x for i, x in enumerate(nums) if m >> i & 1) == target], default=-1)`, gen: '(rand_list(R, R.randint(1, 10), 1, 9), R.randint(1, 30))', ex: ['longest_with_sum([4, 1, 6, 6, 8, 2, 6, 5, 4, 7], 21) == 5', 'longest_with_sum([8, 9, 6, 6, 4, 8, 3], 20) == 3'] }),
  fn({ en: 'A subsequence is valid if all sums of two neighbours have the **same** remainder modulo k. Return the longest length.', hi: 'Subsequence valid hai agar do padosiyon ke saare jod ka k se **same** remainder ho. Sabse lambi length return karo.', sig: 'same_rest_run(nums, k)', hint: ['Then every second number has the same remainder. State: (remainder of the last, remainder of the one before).', 'Tab har doosre number ka remainder same hai. State: (aakhri ka remainder, usse pehle wale ka).'],
    sol: c`def same_rest_run(nums, k):
    best = [[0] * k for _ in range(k)]               # best[a][b]: ends with remainder a, before it b
    longest = 0
    for x in nums:
        a = x % k
        for b in range(k):
            best[a][b] = best[b][a] + 1
            longest = max(longest, best[a][b])
    return longest`, ref: c`def same_rest_run(nums, k):
    r = 1
    for m in range(1, 1 << len(nums)):
        s = [x for i, x in enumerate(nums) if m >> i & 1]
        if len({(a + b) % k for a, b in zip(s, s[1:])}) <= 1:
            r = max(r, len(s))
    return r`, gen: '(rand_list(R, R.randint(2, 9), 1, 9), R.randint(1, 5))', ex: ['same_rest_run([2, 3, 3, 7, 1, 8, 1, 9, 1], 5) == 4', 'same_rest_run([9, 7, 1, 6, 5, 3, 8], 2) == 5'] }),
  fn({ en: 'Return the length of the longest subsequence in which at most k neighbours are different (seq[i] ≠ seq[i + 1]).', hi: 'Sabse lambi subsequence ki length return karo jisme zyada se zyada k padosi alag hon (seq[i] ≠ seq[i + 1]).', sig: 'few_changes(nums, k)',
    sol: c`def few_changes(nums, k):
    ends = [{} for _ in range(k + 1)]               # ends[j][x]: longest with j changes that ends with x
    top = [0] * (k + 1)                             # the longest with j changes, any end
    for x in nums:
        for j in range(k, -1, -1):
            same = ends[j].get(x, 0) + 1
            other = top[j - 1] + 1 if j else 1
            ends[j][x] = max(same, other)
            top[j] = max(top[j], ends[j][x])
    return max(top)`, ref: c`def few_changes(nums, k):
    r = 0
    for m in range(1, 1 << len(nums)):
        s = [x for i, x in enumerate(nums) if m >> i & 1]
        if sum(a != b for a, b in zip(s, s[1:])) <= k:
            r = max(r, len(s))
    return r`, gen: '(rand_list(R, R.randint(1, 10), 1, 4), R.randint(0, 3))', ex: ['few_changes([4, 4, 4, 4, 4, 4, 2, 4, 4, 2], 3) == 10', 'few_changes([4, 2, 3, 1, 3, 3, 3], 1) == 5'] }),
  fn({ en: '`a` has 4 numbers. Choose places i0 < i1 < i2 < i3 in `b` and return the largest a[0]·b[i0] + a[1]·b[i1] + a[2]·b[i2] + a[3]·b[i3].', hi: '`a` mein 4 numbers. `b` mein jagah i0 < i1 < i2 < i3 chuno aur sabse bada a[0]·b[i0] + … + a[3]·b[i3] return karo.', sig: 'four_products(a, b)',
    sol: c`def four_products(a, b):
    best = [0] + [float("-inf")] * 4
    for x in b:
        for k in range(4, 0, -1):
            best[k] = max(best[k], best[k - 1] + a[k - 1] * x)
    return best[4]`, ref: c`def four_products(a, b):
    from itertools import combinations
    return max(sum(x * y for x, y in zip(a, q)) for q in combinations(b, 4))`, gen: '(rand_list(R, 4, -9, 9), rand_list(R, R.randint(4, 10), -9, 9))', ex: ['four_products([3, 0, -9, -5], [8, 6, -2, 6, 1, -7, 2, -9]) == 132', 'four_products([7, 1, 3, -9], [9, -7, 2, 6]) == 8'] }),
  fn({ en: 'Count the subsequences of **length 5** that are palindromes in a string of digits, mod 10⁹ + 7. (Middle, and pairs of digits before and after.)', hi: 'Digits ki string mein **length 5** ki palindrome subsequences mod 10⁹ + 7 gino. (Beech wala, aur pehle/baad ke digit pairs.)', sig: 'five_palindromes(s)', one: true,
    sol: c`def five_palindromes(s):
    nums = list(map(int, s))

    def pairs(a):                                    # pairs[i][x][y]: how often x, y in this order before i
        one, two, out = [0] * 10, [[0] * 10 for _ in range(10)], []
        for d in a:
            out.append([row[:] for row in two])
            for x in range(10):
                two[x][d] += one[x]
            one[d] += 1
        return out

    left, right = pairs(nums), pairs(nums[::-1])[::-1]
    total = 0
    for a, b in zip(left, right):
        total += sum(a[x][y] * b[x][y] for x in range(10) for y in range(10))
    return total % (10 ** 9 + 7)`, ref: c`def five_palindromes(s):
    from itertools import combinations
    return sum(q[0] == q[4] and q[1] == q[3] for q in combinations(s, 5)) % (10 ** 9 + 7)`, gen: 'rand_str(R, R.randint(1, 12), "0123")', ex: ['five_palindromes(\'212220121212\') == 163', 'five_palindromes(\'030302130200\') == 101'] }),

  h('Practice: grids', 'Practice: grids'),
  fn({ en: 'Start in any cell of the first column; move to the next column in the same row or one row up/down, only to a **larger** value. Return the most moves.', hi: 'Pehle column ke kisi bhi cell se shuru; agle column mein usi row ya ek row upar/neeche, sirf **badi** value par. Zyada se zyada moves return karo.', sig: 'grid_moves(grid)', one: true,
    sol: c`def grid_moves(grid):
    n, m = len(grid), len(grid[0])
    here = set(range(n))                               # rows that can be reached in this column
    for j in range(1, m):
        here = {i + d for i in here for d in (-1, 0, 1) if 0 <= i + d < n and grid[i + d][j] > grid[i][j - 1]}
        if not here:
            return j - 1
    return m - 1`, ref: c`def grid_moves(grid):
    n, m = len(grid), len(grid[0])
    def go(i, j):
        return max([1 + go(a, j + 1) for a in (i - 1, i, i + 1) if j + 1 < m and 0 <= a < n and grid[a][j + 1] > grid[i][j]], default=0)
    return max(go(i, 0) for i in range(n))`, gen: '(lambda n, m: [rand_list(R, m, 1, 15) for _ in range(n)])(R.randint(1, 4), R.randint(1, 6))', ex: ['grid_moves([[1, 1, 11, 3], [9, 2, 9, 10], [5, 10, 2, 6]]) == 3', 'grid_moves([[9, 14, 8], [10, 11, 2]]) == 1'] }),
  fn({ en: 'Start in any cell and go down or right (any distance) at least once; a step from a to b scores b − a. Return the largest total. (The middle values cancel out!)', hi: 'Kisi bhi cell se shuru, kam se kam ek baar neeche ya daayen (kitna bhi door) jao; a se b ka score b − a. Sabse bada kul return karo. (Beech ki values kat jaati hain!)', sig: 'difference_score(grid)', one: true,
    sol: c`def difference_score(grid):
    INF, best = float("inf"), float("-inf")
    low = [INF] * (len(grid[0]) + 1)                   # low[j + 1]: smallest value above-left of (i, j), including the row above
    for row in grid:
        left = INF
        for j, x in enumerate(row):
            before = min(low[j + 1], left)
            best = max(best, x - before)
            left = low[j + 1] = min(before, x)
    return best`, ref: c`def difference_score(grid):
    n, m = len(grid), len(grid[0])
    return max(grid[a][b] - grid[i][j] for i in range(n) for j in range(m) for a in range(i, n) for b in range(j, m) if (a, b) != (i, j))`, gen: '(lambda n, m: [rand_list(R, m, 1, 20) for _ in range(n)])(*R.choice([(1, 2), (2, 1), (2, 2), (3, 4), (4, 3), (1, 6), (5, 5)]))', ex: ['difference_score([[3, 9, 5, 15], [9, 1, 5, 8], [1, 15, 7, 8]]) == 14', 'difference_score([[19, 7, 10, 11, 10, 12]]) == 5'] }),
  fn({ en: 'Grid of ( and ). Is there a way from top left to bottom right (only right or down) whose brackets are correct? State: the possible numbers of open brackets in a cell.', hi: '( aur ) ki grid. Upar-baayen se neeche-daayen (sirf daayen/neeche) koi raasta jiske brackets sahi hon? State: cell mein khule brackets ki mumkin gintiyan.', sig: 'bracket_path(grid)', one: true,
    sol: c`def bracket_path(grid):
    n, m = len(grid), len(grid[0])
    if (n + m - 1) % 2 or grid[0][0] == ")":
        return False
    row = [set() for _ in range(m)]
    for i in range(n):
        for j in range(m):
            before = {0} if i == j == 0 else row[j] | (row[j - 1] if j else set())
            step = 1 if grid[i][j] == "(" else -1
            row[j] = {k + step for k in before if 0 <= k + step <= n + m}
    return 0 in row[-1]`, ref: c`def bracket_path(grid):
    n, m = len(grid), len(grid[0])
    def go(i, j, k):
        k += 1 if grid[i][j] == "(" else -1
        if k < 0:
            return False
        if i == n - 1 and j == m - 1:
            return k == 0
        return (i + 1 < n and go(i + 1, j, k)) or (j + 1 < m and go(i, j + 1, k))
    return go(0, 0, 0)`, gen: '(lambda n, m: [[R.choice("((())") if (i, j) != (0, 0) else "(" for j in range(m)] for i in range(n)])(R.randint(1, 4), R.randint(1, 5))', ex: ['bracket_path([[\'(\', \'(\', \'(\', \')\'], [\'(\', \')\', \'(\', \'(\']]) is False', 'bracket_path([[\'(\', \')\', \'(\', \')\']]) is True'] }),

  h('Practice: contest programs', 'Practice: contest programs'),
  prog({ en: '**One or two tickets** (contest style). n people queue for tickets. Person i alone needs a[i] seconds; persons i and i + 1 together need b[i] seconds. Read n, the n values a and (if n > 1) the n − 1 values b. Print the smallest total time.', hi: '**Ek ya do tickets** (contest style). n log tickets ki line mein. Insaan i akela a[i] seconds leta hai; i aur i + 1 saath b[i] seconds. n, n values a aur (n > 1 ho to) n − 1 values b padho. Sabse kam kul time print karo.',
    sol: c`n = int(input())
a = list(map(int, input().split()))
b = list(map(int, input().split())) if n > 1 else []
before, now = 0, a[0]                    # smallest time for the first i - 1 / the first i people
for i in range(1, n):
    before, now = now, min(now + a[i], before + b[i - 1])
print(now)`, inputs: ['4\n10 20 5 8\n25 12 9', '1\n7'], gen: '(lambda n: f"{n}\\n" + " ".join(str(R.randint(1, 20)) for _ in range(n)) + ("\\n" + " ".join(str(R.randint(1, 30)) for _ in range(n - 1)) if n > 1 else ""))(R.randint(1, 10))' }),
  prog({ en: '**Climbing in turns.** A wall has n sections, 1 = hard, 0 = easy. Your friend begins and climbs the next 1 or 2 sections as the leader, then you lead 1 or 2, and so on in turns. Hard sections frighten only the friend. Read n and the row; print the smallest number of hard sections the friend must lead.', hi: '**Baari-baari chadhai.** Deewar ke n hisse, 1 = mushkil, 0 = aasaan. Dost shuru karta hai aur agle 1 ya 2 hisse lead karta hai, phir tum 1 ya 2, aise baari-baari. Mushkil hisse sirf dost ko daraate hain. n aur line padho; dost ko kam se kam kitne mushkil hisse lead karne honge, print karo.',
    sol: c`n = int(input())
hard = list(map(int, input().split()))
INF = float("inf")
friend, me = [INF] * (n + 1), [INF] * (n + 1)      # cost of the first i sections; who led last
me[0] = 0
for i in range(1, n + 1):
    for size in (1, 2):
        if size <= i:
            friend[i] = min(friend[i], me[i - size] + sum(hard[i - size:i]))
            me[i] = min(me[i], friend[i - size])
print(min(friend[n], me[n]))`, inputs: ['7\n1 1 0 1 1 1 0', '1\n1', '5\n0 1 0 1 0'], gen: '(lambda n: f"{n}\\n" + " ".join(str(R.randint(0, 1)) for _ in range(n)))(R.randint(1, 14))' }),
  prog({ en: '**OPPE-style: the hill path.** Read n ≥ 2 heights on one line. A walker goes from the first to the last stone and may jump at most 3 stones ahead; a jump costs the height difference. Print the smallest cost, and on the second line the stones (numbers from 0) of a cheapest way. If two previous stones are equally good, always take the one with the smaller number.', hi: '**OPPE-style: pahadi raasta.** Ek line mein n ≥ 2 heights padho. Chalne wala pehle se aakhri patthar tak jaata hai, ek jump mein zyada se zyada 3 patthar aage; kharcha height ka farq. Sabse kam kharcha, aur doosri line mein sabse saste raaste ke patthar (0 se) print karo. Do pichhle patthar barabar achhe hon to hamesha chhote number wala lo.',
    sol: c`h = list(map(int, input().split()))
n = len(h)
best, before = [0] * n, [None] * n
for i in range(1, n):
    best[i], before[i] = min((best[j] + abs(h[i] - h[j]), j) for j in range(max(0, i - 3), i))
print(best[-1])
way, i = [], n - 1
while i is not None:
    way.append(i)
    i = before[i]
print(*reversed(way))`, inputs: ['10 30 40 20', '10 10', '10 50 20 60 30 30'], gen: '" ".join(str(R.randint(1, 30)) for _ in range(R.randint(2, 10)))' }),
);
