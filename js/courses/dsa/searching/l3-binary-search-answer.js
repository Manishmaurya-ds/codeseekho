// DSA › Searching › 3. Binary search on the answer (parametric search). Original lesson for CodeSeekho.
import { c, p, h, tip, warn, ex, show, quiz, mcq, out, fn, lesson } from '../kit.js';

export default lesson('binary-search-answer', 'Binary search on the answer', 'Answer par binary search',
  p(`Many optimisation problems ask for "the minimum X such that something is possible" or "the maximum X such that something is still possible": the slowest eating speed that finishes in time, the smallest ship capacity, the largest minimum distance between cows. Searching for X directly is hard, but **checking** a given X is often easy (a greedy pass in O(n)).

If feasibility is **monotone** (once X works, every larger X works too), the values look like  no, no, no, **yes**, yes, yes. Binary search finds the first "yes" in O(log(range)) checks. This is called **binary search on the answer** or **parametric search**. Total cost: O(n · log(range)).

The recipe:
1. Identify the answer variable X and its range [lo, hi] (a safe lower and upper bound).
2. Write \`feasible(X)\` with a simple greedy check, and convince yourself it is monotone.
3. Run the lower-bound template: \`while lo < hi: mid = (lo + hi) // 2; if feasible(mid): hi = mid else: lo = mid + 1\`.
4. For "maximum X that is feasible", flip it: \`mid = (lo + hi + 1) // 2; if feasible(mid): lo = mid else: hi = mid − 1\` (round up so the loop can't get stuck).
5. For real-valued answers, loop a fixed number of times (say 60–100) or until hi − lo < ε.

Interviewers love this pattern because the code is short but recognising it is the real skill. Signals: "minimise the maximum", "maximise the minimum", "at least k", "within d days", large answer ranges (up to 10⁹) with small n.`,
    `Bahut optimisation problems poochhte hain "sabse chhota X jisse kuch sambhav ho" ya "sabse bada X jisse kuch ab bhi sambhav ho": sabse dheemi khaane ki speed jo samay par khatam kare, sabse chhoti ship capacity, cows ke beech sabse badi minimum doori. X ko seedhe dhoondhna mushkil hai, lekin diye X ko **check** karna aksar aasaan hai (O(n) mein ek greedy pass).

Agar feasibility **monotone** hai (ek baar X chala to har bada X bhi chalega), to values aisi dikhti hain: na, na, na, **haan**, haan, haan. Binary search pehla "haan" O(log(range)) checks mein dhoondhta hai. Ise **answer par binary search** ya **parametric search** kehte hain. Kul keemat: O(n · log(range)).

Nuskha:
1. Answer variable X aur uski range [lo, hi] pehchaano (surakshit lower aur upper bound).
2. Saade greedy check ke saath \`feasible(X)\` likho, aur khud ko yakeen dilao ki ye monotone hai.
3. Lower-bound template chalao: \`while lo < hi: mid = (lo + hi) // 2; if feasible(mid): hi = mid else: lo = mid + 1\`.
4. "Sabse bada feasible X" ke liye ulta karo: \`mid = (lo + hi + 1) // 2; if feasible(mid): lo = mid else: hi = mid − 1\` (upar round karo taaki loop atke nahi).
5. Real-valued answers ke liye fixed baar loop chalao (maan lo 60–100) ya hi − lo < ε tak.

Interviewers ye pattern pasand karte hain kyunki code chhota hai lekin pehchaanna asli hunar hai. Ishaare: "maximum ko minimum karo", "minimum ko maximum karo", "kam se kam k", "d dinon ke andar", badi answer ranges (10⁹ tak) aur chhota n.`),

  h('Minimise the maximum: ship capacity', 'Maximum ko minimum karo: ship capacity'),
  ex('Smallest capacity that ships everything in d days', 'Sabse chhoti capacity jo d dinon mein sab bhej de', c`def ship_within_days(weights, days):
    def feasible(cap):                  # greedy: fill each day as much as possible
        used, load = 1, 0
        for w in weights:
            if load + w > cap:
                used += 1
                load = 0
            load += w
        return used <= days

    lo, hi = max(weights), sum(weights)   # capacity must hold the heaviest package
    while lo < hi:
        mid = (lo + hi) // 2
        if feasible(mid):
            hi = mid                    # mid works: maybe something smaller works too
        else:
            lo = mid + 1
    return lo

print(ship_within_days([1, 2, 3, 4, 5, 6, 7, 8, 9, 10], 5), ship_within_days([3, 2, 2, 4, 1, 4], 3))`,
    `- **Answer range**: at least the heaviest package, at most everything in one day.
- **Check**: packages go in order, so greedily packing each day until the next one doesn't fit uses the fewest days for that capacity.
- **Monotone**: a bigger ship never needs more days. So "feasible" goes from False to True once, and the lower-bound loop finds the first True: 15 and 6.`,
    `- **Answer range**: kam se kam sabse bhaari package, zyada se zyada ek din mein sab.
- **Check**: packages kram se jaate hain, isliye har din tab tak bharna jab tak agla na aaye, us capacity ke liye sabse kam din leta hai.
- **Monotone**: badi ship ko kabhi zyada din nahi chahiye. Isliye "feasible" ek baar False se True hota hai, aur lower-bound loop pehla True dhoondhta hai: 15 aur 6.`),
  h('Maximise the minimum: spacing out', 'Minimum ko maximum karo: door-door rakhna'),
  ex('Largest minimum distance between k items', 'k items ke beech sabse badi minimum doori', c`def max_min_distance(positions, k):
    pos = sorted(positions)
    def feasible(d):                    # can we place k items at least d apart?
        count, last = 1, pos[0]
        for x in pos[1:]:
            if x - last >= d:
                count += 1
                last = x
        return count >= k

    lo, hi = 0, pos[-1] - pos[0]
    while lo < hi:
        mid = (lo + hi + 1) // 2        # round UP when lo = mid
        if feasible(mid):
            lo = mid                    # mid works: try larger
        else:
            hi = mid - 1
    return lo

print(max_min_distance([1, 2, 8, 4, 9], 3))`,
    `- Greedy check: put the first item at the leftmost position and every next one at the first position at least d further. If even this greedy can't fit k items, nothing can.
- Smaller d is always easier, so feasibility is True, True, …, False. We want the **last** True, so we use the "round up" template. Answer: 3 (positions 1, 4, 8).`,
    `- Greedy check: pehla item sabse left position par aur har agla item kam se kam d door pehli position par. Agar ye greedy bhi k items na rakh sake to kuch nahi rakh sakta.
- Chhota d hamesha aasaan hai, isliye feasibility True, True, …, False hai. Hume **aakhri** True chahiye, isliye "upar round" template. Jawab: 3 (positions 1, 4, 8).`),
  tip(`Write \`feasible\` first and test it on a few values by hand. Most bugs in these problems are in the greedy check (forgetting the last group, an off-by-one in counting), not in the binary search.`,
    `Pehle \`feasible\` likho aur kuch values par haath se test karo. In problems ke zyaadatar bugs greedy check mein hote hain (aakhri group bhoolna, ginti mein off-by-one), binary search mein nahi.`),
  warn(`With \`lo = mid\` you **must** round mid up, otherwise when hi = lo + 1 the loop sets lo = mid = lo forever.`,
    `\`lo = mid\` ke saath mid ko **upar round karna zaroori** hai, warna hi = lo + 1 hone par loop hamesha lo = mid = lo karta rahega.`),

  quiz(
    mcq('Binary search on the answer needs the feasibility test to be…', 'Answer par binary search ko feasibility test kaisa chahiye?', [['monotone in X', 'X mein monotone'], ['O(1)', 'O(1)'], ['sorted', 'sorted']], 0, 'One switch from false to true (or true to false).', 'False se true (ya true se false) ek hi badlaav.'),
    mcq('n = 10⁵ items, answer range up to 10⁹, O(n) check. Total work?', 'n = 10⁵ items, answer range 10⁹ tak, O(n) check. Kul kaam?', ['About 3·10⁶', 'About 10¹⁴', 'About 10⁵', 'About 10⁹'], 0, '30 checks × 10⁵.', '30 checks × 10⁵.'),
    mcq('"Maximise the minimum distance" uses which template?', '"Minimum doori maximise karo" kaunsa template?', [['mid = (lo + hi + 1) // 2 with lo = mid', 'mid = (lo + hi + 1) // 2 aur lo = mid'], ['mid = (lo + hi) // 2 with hi = mid', 'mid = (lo + hi) // 2 aur hi = mid'], ['Linear scan', 'Linear scan']], 0, 'We want the last feasible value.', 'Hume aakhri feasible value chahiye.'),
    out('import math\npiles, h = [3, 6, 7, 11], 8\nprint([sum(math.ceil(p / k) for p in piles) <= h for k in (3, 4, 5)])', '[False, True, True]', 'Speed 4 is the first that finishes in 8 hours.', 'Speed 4 pehli hai jo 8 ghante mein khatam karti hai.'),
  ),

  h('Practice: minimise the maximum / smallest feasible value', 'Practice: maximum ko minimum / sabse chhota feasible'),
  fn({ en: 'Koko eats at speed k bananas per hour; each hour she eats from one pile (ceil(pile / k) hours per pile). Return the minimum k to finish within h hours.', hi: 'Koko k kele per ghanta ki speed se khaati hai; har ghante ek pile se (har pile ceil(pile / k) ghante). h ghanton mein khatam karne ke liye sabse chhota k.', sig: 'min_eating_speed(piles, h)',
    sol: c`def min_eating_speed(piles, h):
    lo, hi = 1, max(piles)
    while lo < hi:
        k = (lo + hi) // 2
        hours = sum((p + k - 1) // k for p in piles)
        if hours <= h:
            hi = k
        else:
            lo = k + 1
    return lo`, ref: c`def min_eating_speed(piles, h):
    k = 1
    while sum(-(-p // k) for p in piles) > h:
        k += 1
    return k`, gen: '(lambda p: (p, R.randint(len(p), len(p) + 8)))(rand_list(R, R.randint(1, 6), lo=1, hi=30))', big: '([R.randint(1, 10**9) for _ in range(10**4)], 10**5)', limit: 3, ex: ['min_eating_speed([20, 22, 17, 16, 21, 23], 13) == 11', 'min_eating_speed([16, 6, 22, 15, 6, 7], 7) == 16'] }),
  fn({ en: 'Packages must ship in the given order; each day the ship carries a contiguous group whose total weight ≤ capacity. Return the least capacity that ships all within `days` days.', hi: 'Packages diye kram mein jaane chahiye; har din ship lagaatar group le jaati hai jiska kul wazan ≤ capacity. `days` dinon mein sab bhejne wali sabse kam capacity.', sig: 'ship_within_days(weights, days)',
    sol: c`def ship_within_days(weights, days):
    def feasible(cap):
        used, load = 1, 0
        for w in weights:
            if load + w > cap:
                used += 1
                load = 0
            load += w
        return used <= days
    lo, hi = max(weights), sum(weights)
    while lo < hi:
        mid = (lo + hi) // 2
        if feasible(mid):
            hi = mid
        else:
            lo = mid + 1
    return lo`, ref: c`def ship_within_days(weights, days):
    cap = max(weights)
    while True:
        used, load = 1, 0
        for w in weights:
            if load + w > cap:
                used, load = used + 1, 0
            load += w
        if used <= days:
            return cap
        cap += 1`, gen: '(lambda w: (w, R.randint(1, len(w))))(rand_list(R, R.randint(1, 8), lo=1, hi=10))', ex: ['ship_within_days([3, 7, 7, 9, 10, 10, 10, 6], 6) == 16', 'ship_within_days([6, 2, 4, 7, 6, 3, 3], 3) == 12'] }),
  fn({ en: 'Split the non-negative list into k non-empty contiguous parts to minimise the largest part sum. Return that minimum. (Same check as shipping: how many parts does a limit need?)', hi: 'Non-negative list ko k non-empty lagaatar hisson mein aise todo ki sabse bade hisse ka jod minimum ho. Wo minimum return karo. (Shipping jaisa check: ek limit ko kitne hisse chahiye?)', sig: 'split_array(nums, k)',
    sol: c`def split_array(nums, k):
    def parts_needed(limit):
        parts, cur = 1, 0
        for x in nums:
            if cur + x > limit:
                parts += 1
                cur = 0
            cur += x
        return parts
    lo, hi = max(nums), sum(nums)
    while lo < hi:
        mid = (lo + hi) // 2
        if parts_needed(mid) <= k:
            hi = mid
        else:
            lo = mid + 1
    return lo`, ref: c`from functools import lru_cache

def split_array(nums, k):
    n = len(nums)
    @lru_cache(maxsize=None)
    def best(i, parts):
        if parts == 1:
            return sum(nums[i:])
        res = float("inf")
        for j in range(i + 1, n - parts + 2):
            res = min(res, max(sum(nums[i:j]), best(j, parts - 1)))
        return res
    return best(0, k)`, gen: '(lambda a: (a, R.randint(1, len(a))))(rand_list(R, R.randint(1, 8), lo=0, hi=10))', ex: ['split_array([5, 1, 2, 6, 9, 3, 10, 10], 2) == 23', 'split_array([4, 8, 7, 9, 7, 3, 1], 3) == 16'] }),
  fn({ en: '**Painters and boards** (OPPE style): `boards[i]` is the length of board i; k painters each paint a contiguous run of boards, taking `t` time units per unit length, all working in parallel. Return the minimum time to paint everything.', hi: '**Painters aur boards** (OPPE style): `boards[i]` board i ki lambai hai; k painters har ek boards ki lagaatar line paint karta hai, har unit lambai par `t` time, sab saath kaam karte hain. Sab paint karne ka kam se kam time.', sig: 'painters_partition(boards, k, t)',
    sol: c`def painters_partition(boards, k, t):
    def painters_needed(limit):
        count, cur = 1, 0
        for b in boards:
            if cur + b > limit:
                count += 1
                cur = 0
            cur += b
        return count
    lo, hi = max(boards), sum(boards)
    while lo < hi:
        mid = (lo + hi) // 2
        if painters_needed(mid) <= k:
            hi = mid
        else:
            lo = mid + 1
    return lo * t`, ref: c`def painters_partition(boards, k, t):
    from functools import lru_cache
    n = len(boards)
    @lru_cache(maxsize=None)
    def best(i, p):
        if i == n:
            return 0
        if p == 0:
            return float("inf")
        res, s = float("inf"), 0
        for j in range(i, n):
            s += boards[j]
            res = min(res, max(s, best(j + 1, p - 1)))
        return res
    return best(0, k) * t`, gen: '(rand_list(R, R.randint(1, 7), lo=1, hi=10), R.randint(1, 4), R.randint(1, 3))', ex: ['painters_partition([10, 20, 30, 40], 2, 1) == 60', 'painters_partition([5, 10, 30, 20, 15], 3, 2) == 70'] }),
  fn({ en: 'Return the smallest positive divisor d such that Σ ceil(nums[i] / d) ≤ threshold (threshold ≥ len(nums)).', hi: 'Sabse chhota positive divisor d jisse Σ ceil(nums[i] / d) ≤ threshold ho (threshold ≥ len(nums)).', sig: 'smallest_divisor(nums, threshold)',
    sol: c`def smallest_divisor(nums, threshold):
    lo, hi = 1, max(nums)
    while lo < hi:
        d = (lo + hi) // 2
        if sum((x + d - 1) // d for x in nums) <= threshold:
            hi = d
        else:
            lo = d + 1
    return lo`, ref: c`def smallest_divisor(nums, threshold):
    d = 1
    while sum(-(-x // d) for x in nums) > threshold:
        d += 1
    return d`, gen: '(lambda a: (a, R.randint(len(a), len(a) + 10)))(rand_list(R, R.randint(1, 6), lo=1, hi=40))', ex: ['smallest_divisor([35, 19, 32, 36, 35, 20], 14) == 18', 'smallest_divisor([33, 10, 9, 9, 13, 1], 11) == 9'] }),
  fn({ en: 'Bus i needs time[i] for one trip and buses run independently and repeatedly. Return the minimum time T such that the total number of trips Σ T // time[i] is at least total_trips.', hi: 'Bus i ko ek trip mein time[i] lagta hai aur buses alag-alag baar-baar chalti hain. Sabse kam time T jisse kul trips Σ T // time[i] kam se kam total_trips hon.', sig: 'minimum_time_trips(time, total_trips)',
    sol: c`def minimum_time_trips(time, total_trips):
    lo, hi = 1, min(time) * total_trips
    while lo < hi:
        mid = (lo + hi) // 2
        if sum(mid // t for t in time) >= total_trips:
            hi = mid
        else:
            lo = mid + 1
    return lo`, ref: c`def minimum_time_trips(time, total_trips):
    T = 1
    while sum(T // t for t in time) < total_trips:
        T += 1
    return T`, gen: '(rand_list(R, R.randint(1, 5), lo=1, hi=6), R.randint(1, 20))', ex: ['minimum_time_trips([4, 2, 5, 6, 6], 18) == 16', 'minimum_time_trips([4, 5, 6, 3, 5], 13) == 12'] }),
  fn({ en: 'Flower i blooms on day bloom_day[i]. A bouquet needs k **adjacent** bloomed flowers. Return the minimum day on which m bouquets can be made, or −1.', hi: 'Phool i din bloom_day[i] par khilta hai. Guldaste ko k **paas-paas** khile phool chahiye. Wo sabse chhota din jab m guldaste ban sakein, ya −1.', sig: 'min_days_bouquets(bloom_day, m, k)',
    sol: c`def min_days_bouquets(bloom_day, m, k):
    if m * k > len(bloom_day):
        return -1
    def bouquets(day):
        made = run = 0
        for b in bloom_day:
            run = run + 1 if b <= day else 0
            if run == k:
                made += 1
                run = 0
        return made
    lo, hi = min(bloom_day), max(bloom_day)
    while lo < hi:
        mid = (lo + hi) // 2
        if bouquets(mid) >= m:
            hi = mid
        else:
            lo = mid + 1
    return lo`, ref: c`def min_days_bouquets(bloom_day, m, k):
    for day in sorted(set(bloom_day)):
        made = run = 0
        for b in bloom_day:
            run = run + 1 if b <= day else 0
            if run == k:
                made, run = made + 1, 0
        if made >= m:
            return day
    return -1`, gen: '(rand_list(R, R.randint(1, 9), lo=1, hi=10), R.randint(1, 3), R.randint(1, 3))', ex: ['min_days_bouquets([5, 10, 3, 10, 9, 2, 8, 10, 7], 3, 2) == 10', 'min_days_bouquets([6, 10, 9, 8, 5, 2], 2, 2) == 9'] }),
  fn({ en: 'Distribute product types to n stores: each store gets at most one type; quantities[i] of type i may be split across stores. Minimise the maximum amount any store gets. Feasible(x): Σ ceil(q / x) ≤ n.', hi: 'Product types n stores mein baanto: har store ko zyada se zyada ek type; type i ki quantities[i] kai stores mein bant sakti hai. Kisi store ko milne wali maximum maatra minimum karo. Feasible(x): Σ ceil(q / x) ≤ n.', sig: 'minimized_maximum(n, quantities)',
    sol: c`def minimized_maximum(n, quantities):
    lo, hi = 1, max(quantities)
    while lo < hi:
        mid = (lo + hi) // 2
        if sum((q + mid - 1) // mid for q in quantities) <= n:
            hi = mid
        else:
            lo = mid + 1
    return lo`, ref: c`def minimized_maximum(n, quantities):
    x = 1
    while sum(-(-q // x) for q in quantities) > n:
        x += 1
    return x`, gen: '(lambda q: (R.randint(len(q), len(q) + 6), q))(rand_list(R, R.randint(1, 5), lo=1, hi=20))', ex: ['minimized_maximum(10, [16, 16, 20, 17, 17]) == 10', 'minimized_maximum(6, [18, 11, 11, 14, 19]) == 18'] }),
  fn({ en: 'In one operation split a bag into two bags. With at most max_operations splits, minimise the largest bag. A bag of size b needs (b − 1) // x splits to get all parts ≤ x.', hi: 'Ek operation mein ek bag ko do bags mein todo. Zyada se zyada max_operations splits ke saath sabse bade bag ko minimum karo. Size b ke bag ko saare hisse ≤ x paane ke liye (b − 1) // x splits chahiye.', sig: 'minimum_size_bags(nums, max_operations)',
    sol: c`def minimum_size_bags(nums, max_operations):
    lo, hi = 1, max(nums)
    while lo < hi:
        mid = (lo + hi) // 2
        if sum((b - 1) // mid for b in nums) <= max_operations:
            hi = mid
        else:
            lo = mid + 1
    return lo`, ref: c`def minimum_size_bags(nums, max_operations):
    x = 1
    while sum((b - 1) // x for b in nums) > max_operations:
        x += 1
    return x`, gen: '(rand_list(R, R.randint(1, 5), lo=1, hi=30), R.randint(0, 8))', ex: ['minimum_size_bags([20, 22, 18, 25, 14], 2) == 20', 'minimum_size_bags([11, 10, 30, 24, 11], 1) == 24'] }),
  fn({ en: 'A robber takes at least k non-adjacent houses; his capability is the maximum amount among the houses he robs. Return the minimum capability. Feasible(c): greedily take every house ≤ c, skipping the next one after a take.', hi: 'Chor kam se kam k non-adjacent ghar lootta hai; uski capability loote gharon mein maximum rakam hai. Minimum capability return karo. Feasible(c): greedy tareeke se har ≤ c wala ghar lo, lene ke baad agla chhodo.', sig: 'min_capability(nums, k)',
    sol: c`def min_capability(nums, k):
    def can(cap):
        taken, i = 0, 0
        while i < len(nums):
            if nums[i] <= cap:
                taken += 1
                i += 2
            else:
                i += 1
        return taken >= k
    lo, hi = min(nums), max(nums)
    while lo < hi:
        mid = (lo + hi) // 2
        if can(mid):
            hi = mid
        else:
            lo = mid + 1
    return lo`, ref: c`from itertools import combinations

def min_capability(nums, k):
    best = None
    for idx in combinations(range(len(nums)), k):
        if all(b - a > 1 for a, b in zip(idx, idx[1:])):
            cap = max(nums[i] for i in idx)
            best = cap if best is None else min(best, cap)
    return best`, gen: '(lambda a: (a, R.randint(1, (len(a) + 1) // 2)))(rand_list(R, R.randint(1, 8), lo=1, hi=10))', ex: ['min_capability([10, 10, 10, 2, 10, 1, 1, 6], 1) == 1', 'min_capability([5, 10, 2, 3, 6, 6, 9], 4) == 9'] }),
  fn({ en: 'Choose p disjoint pairs of indices to minimise the maximum |nums[i] − nums[j]| among the pairs. Sort; feasible(d): greedily pair adjacent elements with difference ≤ d.', hi: 'Indices ke p alag jode chuno taaki jodon mein maximum |nums[i] − nums[j]| minimum ho. Sort karo; feasible(d): greedy tareeke se d se ≤ farak wale padosi elements jodo.', sig: 'minimize_max_pair_diff(nums, p)',
    sol: c`def minimize_max_pair_diff(nums, p):
    a = sorted(nums)
    def can(d):
        pairs, i = 0, 0
        while i < len(a) - 1:
            if a[i + 1] - a[i] <= d:
                pairs += 1
                i += 2
            else:
                i += 1
        return pairs >= p
    lo, hi = 0, a[-1] - a[0]
    while lo < hi:
        mid = (lo + hi) // 2
        if can(mid):
            hi = mid
        else:
            lo = mid + 1
    return lo`, ref: c`def minimize_max_pair_diff(nums, p):
    def go(rest, left):
        if left == 0:
            return 0
        best = float("inf")
        for i in range(len(rest)):
            for j in range(i + 1, len(rest)):
                others = rest[:i] + rest[i + 1:j] + rest[j + 1:]
                best = min(best, max(abs(rest[i] - rest[j]), go(others, left - 1)))
        return best
    return go(list(nums), p)`, gen: '(lambda a: (a, R.randint(0, len(a) // 2)))(rand_list(R, R.randint(1, 6), lo=0, hi=15))', ex: ['minimize_max_pair_diff([12, 1, 11, 10, 14, 14], 3) == 9', 'minimize_max_pair_diff([11, 11, 14, 11, 5, 9], 3) == 4'] }),
  fn({ en: 'Gas stations sit at sorted positions. Add k new stations anywhere to minimise the maximum distance between adjacent stations. Return that distance (float; answers within 1e-6 are accepted). A gap g needs ceil(g / d) − 1 new stations for max distance ≤ d.', hi: 'Gas stations sorted positions par hain. Kahin bhi k naye stations jodo taaki padosi stations ke beech maximum doori minimum ho. Wo doori return karo (float; 1e-6 tak ke jawab chalte hain). Gap g ko max doori ≤ d ke liye ceil(g / d) − 1 naye stations chahiye.', sig: 'min_max_gas_dist(stations, k)', mode: 'float',
    sol: c`import math

def min_max_gas_dist(stations, k):
    gaps = [b - a for a, b in zip(stations, stations[1:])]
    lo, hi = 0.0, max(gaps)
    for _ in range(100):                       # real-valued search: fixed iterations
        mid = (lo + hi) / 2
        need = sum(math.ceil(g / mid) - 1 for g in gaps) if mid > 0 else float("inf")
        if need <= k:
            hi = mid
        else:
            lo = mid
    return hi`, ref: c`import heapq

def min_max_gas_dist(stations, k):
    heap = [(-(b - a), b - a, 1) for a, b in zip(stations, stations[1:])]
    heapq.heapify(heap)
    for _ in range(k):
        _, gap, parts = heapq.heappop(heap)
        parts += 1
        heapq.heappush(heap, (-(gap / parts), gap, parts))
    return -heap[0][0]`, gen: '(sorted(R.sample(range(0, 50), R.randint(2, 7))), R.randint(1, 6))', cases: '[([9, 11, 12, 28, 40, 44, 45], 4), ([10, 25, 26, 33, 41], 4)]' }),
  fn({ en: 'Ride trains with distances `dist` in order at the same integer speed; every train except the last departs at an integer hour, so you wait until ceil of the time so far. Return the minimum speed to arrive within `hour` (a float with at most two decimals), or −1. Use speeds up to 10⁷.', hi: '`dist` ki trains kram se same integer speed se chalao; aakhri ke alawa har train integer ghante par chhoot ti hai, isliye ab tak ke time ka ceil tak intezaar. `hour` (zyada se zyada do decimals wala float) ke andar pahunchne ki sabse kam speed, ya −1. Speeds 10⁷ tak.', sig: 'min_speed_on_time(dist, hour)',
    sol: c`def min_speed_on_time(dist, hour):
    def time_at(v):
        t = sum((d + v - 1) // v for d in dist[:-1])   # whole hours for all but the last
        return t + dist[-1] / v
    lo, hi = 1, 10**7
    if time_at(hi) > hour:
        return -1
    while lo < hi:
        mid = (lo + hi) // 2
        if time_at(mid) <= hour:
            hi = mid
        else:
            lo = mid + 1
    return lo`, ref: c`def min_speed_on_time(dist, hour):
    if len(dist) - 1 >= hour:
        return -1
    v = 1
    while sum(-(-d // v) for d in dist[:-1]) + dist[-1] / v > hour:
        v += 1
    return v`, gen: '(lambda d: (d, round(R.uniform(len(d) - 0.9, len(d) + 6), 2)))(rand_list(R, R.randint(1, 5), lo=1, hi=20))', ex: ['min_speed_on_time([20, 19, 17, 11, 12], 10.76) == 10', 'min_speed_on_time([5, 20, 8, 14, 12], 10.06) == 7'] }),

  h('Practice: maximise the minimum / largest feasible value', 'Practice: minimum ko maximum / sabse bada feasible'),
  fn({ en: '**Aggressive cows**: place m balls in the given baskets (positions) to maximise the minimum distance between any two balls. Return that distance.', hi: '**Aggressive cows**: m gendein diye baskets (positions) mein aise rakho ki kinhi do gendon ke beech minimum doori maximum ho. Wo doori return karo.', sig: 'max_distance_balls(position, m)',
    sol: c`def max_distance_balls(position, m):
    pos = sorted(position)
    def can(d):
        count, last = 1, pos[0]
        for x in pos[1:]:
            if x - last >= d:
                count += 1
                last = x
        return count >= m
    lo, hi = 1, pos[-1] - pos[0]
    while lo < hi:
        mid = (lo + hi + 1) // 2
        if can(mid):
            lo = mid
        else:
            hi = mid - 1
    return lo`, ref: c`from itertools import combinations

def max_distance_balls(position, m):
    return max(min(b - a for a, b in zip(c, c[1:])) for c in combinations(sorted(position), m))`, gen: '(lambda p: (p, R.randint(2, len(p))))(R.sample(range(1, 40), R.randint(2, 8)))', ex: ['max_distance_balls([15, 31, 37, 38, 26, 10, 16, 30], 2) == 28', 'max_distance_balls([21, 25, 6, 39, 9, 13], 6) == 3'] }),
  fn({ en: 'Piles of candies can be split but not merged. Give each of k children one pile of the **same** size x. Return the largest x (0 if impossible). Feasible(x): Σ pile // x ≥ k.', hi: 'Candies ke piles tod sakte ho, jod nahi. k bachchon mein har ek ko **same** size x ka ek pile do. Sabse bada x (namumkin ho to 0). Feasible(x): Σ pile // x ≥ k.', sig: 'maximum_candies(candies, k)',
    sol: c`def maximum_candies(candies, k):
    lo, hi = 0, max(candies)
    while lo < hi:
        mid = (lo + hi + 1) // 2
        if sum(c // mid for c in candies) >= k:
            lo = mid
        else:
            hi = mid - 1
    return lo`, ref: c`def maximum_candies(candies, k):
    x = max(candies)
    while x > 0 and sum(c // x for c in candies) < k:
        x -= 1
    return x`, gen: '(rand_list(R, R.randint(1, 5), lo=1, hi=20), R.randint(1, 15))', ex: ['maximum_candies([19, 13, 15, 19, 12], 1) == 19', 'maximum_candies([18, 12, 10, 16, 19], 2) == 18'] }),
  fn({ en: 'Cut the ribbons into pieces of one equal integer length x (leftovers are discarded). Return the maximum x that yields at least k pieces, or 0.', hi: 'Ribbons ko ek barabar integer lambai x ke tukdon mein kaato (bacha hissa phenka). Kam se kam k tukde dene wala sabse bada x, ya 0.', sig: 'max_ribbon_length(ribbons, k)',
    sol: c`def max_ribbon_length(ribbons, k):
    lo, hi = 0, max(ribbons)
    while lo < hi:
        mid = (lo + hi + 1) // 2
        if sum(r // mid for r in ribbons) >= k:
            lo = mid
        else:
            hi = mid - 1
    return lo`, ref: c`def max_ribbon_length(ribbons, k):
    return max([x for x in range(1, max(ribbons) + 1) if sum(r // x for r in ribbons) >= k], default=0)`, gen: '(rand_list(R, R.randint(1, 5), lo=1, hi=20), R.randint(1, 12))', ex: ['max_ribbon_length([17, 14, 14, 12, 18], 5) == 12', 'max_ribbon_length([19, 18, 10, 14, 20], 8) == 9'] }),
  fn({ en: '**Wood cutting** (contest classic): a saw at height H cuts every tree taller than H, giving tree − H wood each. Return the highest integer H that still gives at least `need` wood (need ≤ total wood).', hi: '**Lakdi kaatna** (contest classic): height H par aari har H se lambe ped ko kaatti hai, har ek se ped − H lakdi. Sabse ooncha integer H jo ab bhi kam se kam `need` lakdi de (need ≤ kul lakdi).', sig: 'max_saw_height(trees, need)',
    sol: c`def max_saw_height(trees, need):
    lo, hi = 0, max(trees)
    while lo < hi:
        mid = (lo + hi + 1) // 2
        if sum(t - mid for t in trees if t > mid) >= need:
            lo = mid
        else:
            hi = mid - 1
    return lo`, ref: c`def max_saw_height(trees, need):
    H = max(trees)
    while sum(t - H for t in trees if t > H) < need:
        H -= 1
    return H`, gen: '(lambda t: (t, R.randint(0, sum(t))))(rand_list(R, R.randint(1, 6), lo=1, hi=30))', ex: ['max_saw_height([20, 15, 10, 17], 7) == 15', 'max_saw_height([4, 42, 40, 26, 46], 20) == 36'] }),
  fn({ en: 'Cut the chocolate bar (sweetness values in a row) into k + 1 contiguous pieces; you eat the piece with the **least** total sweetness. Maximise what you get. Feasible(x): greedily cut whenever a piece reaches x; need ≥ k + 1 pieces.', hi: 'Chocolate bar (line mein sweetness values) ko k + 1 lagaatar tukdon mein kaato; aap **sabse kam** kul sweetness wala tukda khaate ho. Jo milta hai use maximum karo. Feasible(x): jab tukda x tak pahunche greedy kaato; ≥ k + 1 tukde chahiye.', sig: 'maximize_sweetness(sweetness, k)',
    sol: c`def maximize_sweetness(sweetness, k):
    def pieces(x):
        count, cur = 0, 0
        for s in sweetness:
            cur += s
            if cur >= x:
                count += 1
                cur = 0
        return count
    lo, hi = min(sweetness), sum(sweetness) // (k + 1)
    while lo < hi:
        mid = (lo + hi + 1) // 2
        if pieces(mid) >= k + 1:
            lo = mid
        else:
            hi = mid - 1
    return lo`, ref: c`from itertools import combinations

def maximize_sweetness(sweetness, k):
    n = len(sweetness)
    best = 0
    for cuts in combinations(range(1, n), k):
        b = [0, *cuts, n]
        best = max(best, min(sum(sweetness[b[i]:b[i + 1]]) for i in range(k + 1)))
    return best`, gen: '(lambda a: (a, R.randint(0, len(a) - 1)))(rand_list(R, R.randint(1, 8), lo=1, hi=9))', ex: ['maximize_sweetness([5, 2, 5, 2, 1, 3, 4, 3], 1) == 12', 'maximize_sweetness([3, 1, 6, 3, 6, 9, 3], 1) == 13'] }),
  fn({ en: 'Build an array of n positive integers whose adjacent values differ by at most 1 and whose sum ≤ max_sum. Maximise nums[index]. For a peak value v, the cheapest array decreases by 1 on both sides down to 1; binary search v.', hi: 'n positive integers ka array banao jisme padosi values ka farak zyada se zyada 1 aur jod ≤ max_sum ho. nums[index] maximum karo. Peak value v ke liye sabse sasta array dono taraf 1 se ghatta hai 1 tak; v binary search karo.', sig: 'max_value_at_index(n, index, max_sum)',
    sol: c`def max_value_at_index(n, index, max_sum):
    def side_sum(v, length):          # v-1, v-2, ... over 'length' cells, never below 1
        if length == 0:
            return 0
        if v - 1 >= length:
            top, bottom = v - 1, v - length
            return (top + bottom) * length // 2
        return (v - 1) * v // 2 + (length - (v - 1))     # down to 1, then ones
    lo, hi = 1, max_sum
    while lo < hi:
        mid = (lo + hi + 1) // 2
        total = mid + side_sum(mid, index) + side_sum(mid, n - 1 - index)
        if total <= max_sum:
            lo = mid
        else:
            hi = mid - 1
    return lo`, ref: c`def max_value_at_index(n, index, max_sum):
    v = 1
    while True:
        nxt = v + 1
        total = sum(max(nxt - abs(i - index), 1) for i in range(n))
        if total > max_sum:
            return v
        v = nxt`, gen: '(lambda n: (n, R.randrange(n), R.randint(n, n + 40)))(R.randint(1, 8))', ex: ['max_value_at_index(2, 0, 21) == 11', 'max_value_at_index(1, 0, 35) == 35'] }),
  fn({ en: 'Run n computers simultaneously using batteries (each battery can power one computer at a time, and you may swap batteries freely). Return the maximum number of minutes all n can run. Feasible(T): Σ min(b, T) ≥ n · T.', hi: 'Batteries se n computers saath chalao (har battery ek waqt mein ek computer chalati hai, aur batteries aazaadi se badal sakte ho). Saare n kitne maximum minute chal sakte hain. Feasible(T): Σ min(b, T) ≥ n · T.', sig: 'max_run_time(n, batteries)',
    sol: c`def max_run_time(n, batteries):
    lo, hi = 0, sum(batteries) // n
    while lo < hi:
        mid = (lo + hi + 1) // 2
        if sum(min(b, mid) for b in batteries) >= n * mid:
            lo = mid
        else:
            hi = mid - 1
    return lo`, ref: c`def max_run_time(n, batteries):
    T = sum(batteries) // n
    while sum(min(b, T) for b in batteries) < n * T:
        T -= 1
    return T`, gen: '(lambda b: (R.randint(1, len(b)), b))(rand_list(R, R.randint(1, 6), lo=1, hi=20))', ex: ['max_run_time(2, [12, 12, 20, 12, 19, 13]) == 44', 'max_run_time(6, [2, 14, 14, 6, 11, 16]) == 2'] }),
  fn({ en: 'An operation picks i ≥ 1 with nums[i] > 0, decreases nums[i] by 1 and increases nums[i − 1] by 1. Minimise the maximum value. (Feasible(x): sweep from the right carrying excess above x to the left; nothing may remain at index 0. Equivalently the answer is max over prefixes of ceil(prefix_sum / length).)', hi: 'Operation i ≥ 1 chunta hai jahan nums[i] > 0, nums[i] ek ghatata aur nums[i − 1] ek badhata hai. Maximum value minimum karo. (Feasible(x): right se sweep karo, x se upar ka zyada left le jao; index 0 par kuch na bache. Barabar: jawab prefixes par ceil(prefix_sum / lambai) ka max.)', sig: 'minimize_array_value(nums)', one: true,
    sol: c`def minimize_array_value(nums):
    def can(x):
        carry = 0
        for v in reversed(nums[1:]):
            carry = max(0, v + carry - x)
        return nums[0] + carry <= x
    lo, hi = 0, max(nums)
    while lo < hi:
        mid = (lo + hi) // 2
        if can(mid):
            hi = mid
        else:
            lo = mid + 1
    return lo`, ref: c`def minimize_array_value(nums):
    best = s = 0
    for i, v in enumerate(nums):
        s += v
        best = max(best, -(-s // (i + 1)))
    return best`, gen: 'rand_list(R, R.randint(1, 8), lo=0, hi=20)', ex: ['minimize_array_value([13, 16, 13, 3, 10, 17, 18, 13]) == 15', 'minimize_array_value([8, 1, 6, 16, 1, 4, 6, 7]) == 8'] }),
  fn({ en: '`p` is a subsequence of `s`. `removable` lists distinct indices of s. Return the largest k such that after removing s[removable[0..k − 1]], p is still a subsequence of s.', hi: '`p`, `s` ki subsequence hai. `removable` s ke alag indices ki list hai. Sabse bada k jisse s[removable[0..k − 1]] hataane ke baad bhi p, s ki subsequence rahe.', sig: 'maximum_removals(s, p, removable)',
    sol: c`def maximum_removals(s, p, removable):
    def ok(k):
        gone = set(removable[:k])
        j = 0
        for i, ch in enumerate(s):
            if i not in gone and j < len(p) and ch == p[j]:
                j += 1
        return j == len(p)
    lo, hi = 0, len(removable)
    while lo < hi:
        mid = (lo + hi + 1) // 2
        if ok(mid):
            lo = mid
        else:
            hi = mid - 1
    return lo`, ref: c`def maximum_removals(s, p, removable):
    best = 0
    for k in range(len(removable) + 1):
        t = "".join(ch for i, ch in enumerate(s) if i not in set(removable[:k]))
        it = iter(t)
        if all(ch in it for ch in p):
            best = k
        else:
            break
    return best`, gen: '(lambda s: (s, "".join(ch for ch in s if R.random() < 0.4), R.sample(range(len(s)), R.randint(0, len(s)))))(rand_str(R, R.randint(1, 10), "abc"))', ex: ['maximum_removals(\'bcccabaccb\', \'ccacb\', [5, 1, 8, 2, 7, 4, 3]) == 3', 'maximum_removals(\'aaccaaaca\', \'ac\', [8, 0]) == 2'] }),

  h('Practice: k-th values by counting', 'Practice: ginti se k-vi values'),
  fn({ en: 'In the m × n multiplication table (entry i·j), return the k-th smallest value. Count entries ≤ x as Σ min(x // i, n) and binary search x.', hi: 'm × n multiplication table (entry i·j) mein k-vi sabse chhoti value. x se ≤ entries Σ min(x // i, n) ke roop mein gino aur x binary search karo.', sig: 'find_kth_mult_table(m, n, k)',
    sol: c`def find_kth_mult_table(m, n, k):
    lo, hi = 1, m * n
    while lo < hi:
        mid = (lo + hi) // 2
        if sum(min(mid // i, n) for i in range(1, m + 1)) >= k:
            hi = mid
        else:
            lo = mid + 1
    return lo`, ref: c`def find_kth_mult_table(m, n, k):
    return sorted(i * j for i in range(1, m + 1) for j in range(1, n + 1))[k - 1]`, gen: '(lambda m, n: (m, n, R.randint(1, m * n)))(R.randint(1, 9), R.randint(1, 9))', ex: ['find_kth_mult_table(5, 8, 25) == 15', 'find_kth_mult_table(4, 8, 19) == 12'] }),
  fn({ en: 'Return the k-th smallest |nums[i] − nums[j]| over all pairs i < j. Sort, binary search the distance d, and count pairs with distance ≤ d using two pointers.', hi: 'Saare jodon i < j par k-va sabse chhota |nums[i] − nums[j]|. Sort karo, doori d binary search karo, aur two pointers se ≤ d doori wale jode gino.', sig: 'smallest_distance_pair(nums, k)',
    sol: c`def smallest_distance_pair(nums, k):
    a = sorted(nums)
    def count_le(d):
        count, left = 0, 0
        for right in range(len(a)):
            while a[right] - a[left] > d:
                left += 1
            count += right - left
        return count
    lo, hi = 0, a[-1] - a[0]
    while lo < hi:
        mid = (lo + hi) // 2
        if count_le(mid) >= k:
            hi = mid
        else:
            lo = mid + 1
    return lo`, ref: c`def smallest_distance_pair(nums, k):
    return sorted(abs(nums[i] - nums[j]) for i in range(len(nums)) for j in range(i + 1, len(nums)))[k - 1]`, gen: '(lambda a: (a, R.randint(1, len(a) * (len(a) - 1) // 2)))(rand_list(R, R.randint(2, 8), lo=0, hi=20))', ex: ['smallest_distance_pair([14, 14, 9, 7, 17, 12, 11, 20], 27) == 11', 'smallest_distance_pair([1, 19, 20, 12, 7, 18], 7) == 7'] }),
  fn({ en: 'A number is magical if it is divisible by a or b. Return the n-th magical number mod 10⁹ + 7. Count magical numbers ≤ x as x//a + x//b − x//lcm and binary search x.', hi: 'Number magical hai agar a ya b se divisible ho. n-va magical number mod 10⁹ + 7. x se ≤ magical numbers x//a + x//b − x//lcm ke roop mein gino aur x binary search karo.', sig: 'nth_magical_number(n, a, b)',
    sol: c`import math

def nth_magical_number(n, a, b):
    l = a * b // math.gcd(a, b)
    lo, hi = 1, n * min(a, b)
    while lo < hi:
        mid = (lo + hi) // 2
        if mid // a + mid // b - mid // l >= n:
            hi = mid
        else:
            lo = mid + 1
    return lo % (10**9 + 7)`, ref: c`def nth_magical_number(n, a, b):
    x, count = 0, 0
    while count < n:
        x += 1
        if x % a == 0 or x % b == 0:
            count += 1
    return x % (10**9 + 7)`, gen: '(R.randint(1, 40), R.randint(2, 9), R.randint(2, 9))', ex: ['nth_magical_number(33, 9, 5) == 115', 'nth_magical_number(37, 8, 8) == 296'] }),
  fn({ en: 'Return the n-th positive integer divisible by a, b **or** c. Count with inclusion–exclusion (x//a + x//b + x//c − x//lcm(a,b) − x//lcm(a,c) − x//lcm(b,c) + x//lcm(a,b,c)) and binary search.', hi: 'n-va positive integer jo a, b **ya** c se divisible ho. Inclusion–exclusion se gino (x//a + x//b + x//c − x//lcm(a,b) − x//lcm(a,c) − x//lcm(b,c) + x//lcm(a,b,c)) aur binary search karo.', sig: 'nth_ugly_number_iii(n, a, b, c)',
    sol: c`import math

def nth_ugly_number_iii(n, a, b, c):
    lcm = lambda x, y: x * y // math.gcd(x, y)
    ab, ac, bc = lcm(a, b), lcm(a, c), lcm(b, c)
    abc = lcm(ab, c)
    def count(x):
        return x // a + x // b + x // c - x // ab - x // ac - x // bc + x // abc
    lo, hi = 1, n * min(a, b, c)
    while lo < hi:
        mid = (lo + hi) // 2
        if count(mid) >= n:
            hi = mid
        else:
            lo = mid + 1
    return lo`, ref: c`def nth_ugly_number_iii(n, a, b, c):
    x = count = 0
    while count < n:
        x += 1
        if x % a == 0 or x % b == 0 or x % c == 0:
            count += 1
    return x`, gen: '(R.randint(1, 40), R.randint(2, 9), R.randint(2, 9), R.randint(2, 9))', ex: ['nth_ugly_number_iii(15, 7, 7, 7) == 105', 'nth_ugly_number_iii(39, 6, 9, 9) == 174'] }),
  fn({ en: 'Return the integer k-th root of x: the largest r ≥ 0 with rᵏ ≤ x (x up to 10¹⁸, k ≥ 1), by binary search with integer arithmetic only (no floats, no `**` with fractional exponents).', hi: 'x ka integer k-va root: sabse bada r ≥ 0 jahan rᵏ ≤ x (x 10¹⁸ tak, k ≥ 1), sirf integer arithmetic ke saath binary search se (floats nahi, fractional exponent wala `**` nahi).', sig: 'integer_root(x, k)', forbid: ['math', 'float', 'round', 'sqrt'],
    sol: c`def integer_root(x, k):
    lo, hi = 0, 1
    while hi ** k <= x:
        hi *= 2                        # find an upper bound first
    while lo < hi:
        mid = (lo + hi + 1) // 2
        if mid ** k <= x:
            lo = mid
        else:
            hi = mid - 1
    return lo`, ref: c`def integer_root(x, k):
    r = int(round(x ** (1.0 / k))) if x else 0
    while r ** k > x:
        r -= 1
    while (r + 1) ** k <= x:
        r += 1
    return r`, gen: '(R.randint(0, 10**6), R.randint(1, 5))', ex: ['integer_root(27, 3) == 3', 'integer_root(26, 3) == 2', 'integer_root(10, 1) == 10', 'integer_root(0, 4) == 0'] }),
);
