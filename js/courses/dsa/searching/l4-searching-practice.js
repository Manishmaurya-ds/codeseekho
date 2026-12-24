// DSA › Searching › 4. Mixed searching practice (interview, contest, OPPE style). Original wording.
import { c, p, h, tip, warn, ex, show, quiz, mcq, out, fn, prog, lesson } from '../kit.js';

export default lesson('searching-practice', 'Searching practice set', 'Searching practice set',
  p(`Mixed searching problems. Very often the winning move is **sort once, then answer many questions with bisect**: "how many values are ≤ x", "the first value ≥ x", "the best item with cost ≤ budget" (sort by cost and keep a running maximum). Other problems hide a monotone predicate, so binary search the answer. One more classic appears here: the **longest increasing subsequence** in O(n log n) with "patience sorting", where \`tails[k]\` is the smallest possible tail of an increasing subsequence of length k + 1 and each new value replaces the first tail ≥ it (found with bisect).`,
    `Mixed searching problems. Aksar jeetne wali chaal hai **ek baar sort karo, phir bisect se kai sawaalon ka jawab do**: "kitni values ≤ x hain", "pehli value ≥ x", "cost ≤ budget wala sabse accha item" (cost se sort karo aur running maximum rakho). Doosre problems monotone predicate chhupaate hain, isliye answer par binary search karo. Yahan ek aur classic hai: "patience sorting" se O(n log n) mein **longest increasing subsequence**, jahan \`tails[k]\` lambai k + 1 ki badhti subsequence ki sabse chhoti sambhav tail hai aur har nayi value apne se ≥ pehli tail ko badalti hai (bisect se milti hai).`),
  ex('Longest increasing subsequence in O(n log n)', 'O(n log n) mein longest increasing subsequence', c`import bisect

def lis_length(nums):
    tails = []                          # tails[k]: smallest tail of an increasing run of length k + 1
    for x in nums:
        i = bisect.bisect_left(tails, x)
        if i == len(tails):
            tails.append(x)             # x extends the longest run
        else:
            tails[i] = x                # x is a better (smaller) tail for length i + 1
    return len(tails)

print(lis_length([10, 9, 2, 5, 3, 7, 101, 18]), lis_length([7, 7, 7]))`,
    `- \`tails\` is always sorted, so bisect finds where x fits in O(log n). Keeping tails as small as possible leaves the most room to extend later.
- \`tails\` is **not** the subsequence itself, only its length is meaningful: [2, 3, 7, 18] here, length 4. bisect_left gives strictly increasing; bisect_right would allow equal values.`,
    `- \`tails\` hamesha sorted rehta hai, isliye bisect O(log n) mein x ki jagah dhoondhta hai. Tails ko jitna ho sake chhota rakhna aage badhaane ke liye sabse zyada jagah chhodta hai.
- \`tails\` khud subsequence **nahi** hai, sirf uski lambai maayne rakhti hai: yahan [2, 3, 7, 18], lambai 4. bisect_left strictly increasing deta hai; bisect_right barabar values allow karega.`),
  quiz(
    mcq('To answer "best value among items with cost ≤ q" for many q quickly…', 'Bahut saare q ke liye "cost ≤ q wale items mein sabse acchi value" jaldi kaise?', [['Sort by cost, take a running max, bisect each q', 'Cost se sort, running max lo, har q bisect karo'], ['Loop over all items per query', 'Har query par saare items par loop'], ['Use a set', 'Set use karo']], 0, 'O((n + q) log n).', 'O((n + q) log n).'),
    out('import bisect\nt = []\nfor x in [3, 1, 4, 1, 5]:\n    i = bisect.bisect_left(t, x)\n    t[i:i + 1] = [x]\nprint(t)', '[1, 4, 5]', 'Tails after processing; LIS length 3.', 'Process ke baad tails; LIS lambai 3.'),
  ),

  h('Practice: sort + bisect', 'Practice: sort + bisect'),
  fn({ en: 'Return the length of the longest strictly increasing subsequence in O(n log n) with the tails + bisect method.', hi: 'Sabse lambi strictly badhti subsequence ki lambai, tails + bisect tareeke se O(n log n) mein.', sig: 'length_of_lis(nums)', one: true,
    sol: c`import bisect

def length_of_lis(nums):
    tails = []
    for x in nums:
        i = bisect.bisect_left(tails, x)
        if i == len(tails):
            tails.append(x)
        else:
            tails[i] = x
    return len(tails)`, ref: c`def length_of_lis(nums):
    best = [1] * len(nums)
    for i in range(len(nums)):
        for j in range(i):
            if nums[j] < nums[i]:
                best[i] = max(best[i], best[j] + 1)
    return max(best, default=0)`, gen: 'rand_list(R, R.randint(0, 12), lo=0, hi=10)', big: '[R.randint(0, 10**9) for _ in range(100000)]', limit: 2, ex: ['length_of_lis([10, 4, 10, 1, 5, 4, 8, 1, 10, 0, 9, 8]) == 4', 'length_of_lis([5, 8, 7, 0, 0, 3, 3, 10]) == 3'] }),
  fn({ en: 'Envelope [w, h] fits inside another if both its width and height are strictly smaller. Return the maximum number of nested envelopes. Sort by width ascending and height **descending**, then take the LIS of the heights.', hi: 'Envelope [w, h] doosre mein tab aata hai jab uski width aur height dono strictly chhoti hon. Maximum kitne envelopes ek ke andar ek. Width badhte aur height **ghatte** kram mein sort karo, phir heights ka LIS lo.', sig: 'max_envelopes(envelopes)', one: true,
    sol: c`import bisect

def max_envelopes(envelopes):
    envs = sorted(envelopes, key=lambda e: (e[0], -e[1]))
    tails = []
    for _, h in envs:
        i = bisect.bisect_left(tails, h)
        if i == len(tails):
            tails.append(h)
        else:
            tails[i] = h
    return len(tails)`, ref: c`def max_envelopes(envelopes):
    e = sorted(envelopes)
    best = [1] * len(e)
    for i in range(len(e)):
        for j in range(i):
            if e[j][0] < e[i][0] and e[j][1] < e[i][1]:
                best[i] = max(best[i], best[j] + 1)
    return max(best, default=0)`, gen: '[[R.randint(1, 8), R.randint(1, 8)] for _ in range(R.randint(1, 9))]', ex: ['max_envelopes([[6, 3], [1, 2], [5, 3], [1, 5], [5, 6], [7, 8]]) == 3', 'max_envelopes([[6, 6], [7, 3], [8, 8]]) == 2'] }),
  fn({ en: 'For each i, return the length of the longest **non-decreasing** subsequence ending exactly at index i. Use tails with `bisect_right`.', hi: 'Har i ke liye bilkul index i par khatam hone wali sabse lambi **non-decreasing** subsequence ki lambai. `bisect_right` ke saath tails use karo.', sig: 'longest_obstacle_course(obstacles)', one: true,
    sol: c`import bisect

def longest_obstacle_course(obstacles):
    tails, out = [], []
    for x in obstacles:
        i = bisect.bisect_right(tails, x)
        if i == len(tails):
            tails.append(x)
        else:
            tails[i] = x
        out.append(i + 1)
    return out`, ref: c`def longest_obstacle_course(obstacles):
    best = []
    for i, x in enumerate(obstacles):
        best.append(1 + max([best[j] for j in range(i) if obstacles[j] <= x], default=0))
    return best`, gen: 'rand_list(R, R.randint(1, 12), lo=1, hi=5)', ex: ['longest_obstacle_course([5, 5, 1, 5, 5, 2, 4, 1]) == [1, 2, 1, 3, 4, 2, 3, 2]', 'longest_obstacle_course([3, 1, 1, 1]) == [1, 1, 2, 3]'] }),
  fn({ en: 'For each query q, return the maximum size of a subsequence of `nums` (positive) with sum ≤ q: take the smallest numbers first, i.e. bisect the prefix sums of the sorted list.', hi: 'Har query q ke liye `nums` (positive) ki sum ≤ q wali subsequence ka maximum size: pehle sabse chhote numbers lo, yaani sorted list ke prefix sums par bisect karo.', sig: 'answer_queries_limited_sum(nums, queries)',
    sol: c`import bisect
from itertools import accumulate

def answer_queries_limited_sum(nums, queries):
    pre = list(accumulate(sorted(nums)))
    return [bisect.bisect_right(pre, q) for q in queries]`, ref: c`def answer_queries_limited_sum(nums, queries):
    out = []
    for q in queries:
        total = count = 0
        for x in sorted(nums):
            if total + x > q:
                break
            total += x
            count += 1
        out.append(count)
    return out`, gen: '(rand_list(R, R.randint(1, 8), lo=1, hi=10), [R.randint(0, 40) for _ in range(R.randint(1, 5))])', ex: ['answer_queries_limited_sum([9, 7, 8], [30, 21, 12, 12, 33]) == [3, 2, 1, 1, 3]', 'answer_queries_limited_sum([9, 2, 10], [16, 16]) == [2, 2]'] }),
  fn({ en: 'Both lists are non-increasing. Return the maximum j − i with i ≤ j and nums1[i] ≤ nums2[j] (0 if none). Two pointers, or bisect on the reversed nums2.', hi: 'Dono lists non-increasing hain. Maximum j − i jahan i ≤ j aur nums1[i] ≤ nums2[j] (koi na ho to 0). Two pointers, ya ulte nums2 par bisect.', sig: 'max_distance_pair(nums1, nums2)',
    sol: c`def max_distance_pair(nums1, nums2):
    i = j = best = 0
    while i < len(nums1) and j < len(nums2):
        if nums1[i] <= nums2[j]:
            best = max(best, j - i)
            j += 1
        else:
            i += 1
    return best`, ref: c`def max_distance_pair(nums1, nums2):
    return max([j - i for i in range(len(nums1)) for j in range(i, len(nums2)) if nums1[i] <= nums2[j]], default=0)`, gen: '(sorted(rand_list(R, R.randint(1, 8), lo=0, hi=20), reverse=True), sorted(rand_list(R, R.randint(1, 8), lo=0, hi=20), reverse=True))', ex: ['max_distance_pair([19, 14, 13, 12, 9], [17, 17, 15, 15, 13, 11]) == 2', 'max_distance_pair([16, 15, 9, 8, 5], [3, 0]) == 0'] }),
  fn({ en: 'The absolute sum difference is Σ |nums1[i] − nums2[i]|. You may replace **one** element of nums1 with any other element of nums1. Return the minimum possible sum modulo 10⁹ + 7. For each i, bisect the sorted nums1 for the value closest to nums2[i].', hi: 'Absolute sum difference Σ |nums1[i] − nums2[i]| hai. nums1 ke **ek** element ko nums1 ke kisi doosre element se badal sakte ho. Minimum sambhav jod modulo 10⁹ + 7. Har i ke liye sorted nums1 mein nums2[i] ke sabse paas ki value bisect karo.', sig: 'min_absolute_sum_diff(nums1, nums2)',
    sol: c`import bisect

def min_absolute_sum_diff(nums1, nums2):
    s = sorted(nums1)
    total = sum(abs(a - b) for a, b in zip(nums1, nums2))
    best_gain = 0
    for a, b in zip(nums1, nums2):
        cur = abs(a - b)
        i = bisect.bisect_left(s, b)
        for j in (i - 1, i):
            if 0 <= j < len(s):
                best_gain = max(best_gain, cur - abs(s[j] - b))
    return (total - best_gain) % (10**9 + 7)`, ref: c`def min_absolute_sum_diff(nums1, nums2):
    best = sum(abs(a - b) for a, b in zip(nums1, nums2))
    for i in range(len(nums1)):
        for v in nums1:
            t = nums1[:i] + [v] + nums1[i + 1:]
            best = min(best, sum(abs(a - b) for a, b in zip(t, nums2)))
    return best % (10**9 + 7)`, gen: '(lambda n: (rand_list(R, n, lo=1, hi=20), rand_list(R, n, lo=1, hi=20)))(R.randint(1, 7))', ex: ['min_absolute_sum_diff([3, 1, 11, 19, 12, 1], [12, 2, 7, 10, 17, 9]) == 27', 'min_absolute_sum_diff([16, 17, 10], [6, 3, 16]) == 23'] }),
  fn({ en: 'For each interval i (distinct starts), return the index j of the interval with the smallest start ≥ end_i, or −1. Sort the starts with their indices and bisect.', hi: 'Har interval i (alag starts) ke liye us interval j ka index jiska start end_i se ≥ sabse chhota ho, ya −1. Starts ko unke indices ke saath sort karke bisect karo.', sig: 'find_right_interval(intervals)', one: true,
    sol: c`import bisect

def find_right_interval(intervals):
    starts = sorted((s, i) for i, (s, _) in enumerate(intervals))
    keys = [s for s, _ in starts]
    out = []
    for _, e in intervals:
        k = bisect.bisect_left(keys, e)
        out.append(starts[k][1] if k < len(keys) else -1)
    return out`, ref: c`def find_right_interval(intervals):
    out = []
    for _, e in intervals:
        cand = [(s, j) for j, (s, _) in enumerate(intervals) if s >= e]
        out.append(min(cand)[1] if cand else -1)
    return out`, gen: '[[s, s + R.randint(0, 6)] for s in R.sample(range(0, 20), R.randint(1, 7))]', ex: ['find_right_interval([[6, 7], [3, 9], [11, 17], [7, 7]]) == [3, 2, -1, 3]', 'find_right_interval([[13, 18], [18, 18]]) == [1, 1]'] }),
  fn({ en: 'Job i has difficulty[i] and profit[i]; a worker with ability w can do any job with difficulty ≤ w (jobs can repeat). Return the total best profit over all workers. Sort jobs by difficulty, keep a running max profit, and bisect each worker.', hi: 'Job i ki difficulty[i] aur profit[i] hai; ability w wala worker difficulty ≤ w ka koi bhi job kar sakta hai (jobs dohra sakte hain). Saare workers ka kul sabse accha profit. Jobs difficulty se sort karo, running max profit rakho, aur har worker bisect karo.', sig: 'max_profit_assignment(difficulty, profit, worker)',
    sol: c`import bisect

def max_profit_assignment(difficulty, profit, worker):
    jobs = sorted(zip(difficulty, profit))
    diffs, best, run = [], [], 0
    for d, p in jobs:
        run = max(run, p)
        diffs.append(d)
        best.append(run)
    total = 0
    for w in worker:
        i = bisect.bisect_right(diffs, w)
        if i:
            total += best[i - 1]
    return total`, ref: c`def max_profit_assignment(difficulty, profit, worker):
    return sum(max([p for d, p in zip(difficulty, profit) if d <= w], default=0) for w in worker)`, gen: '(lambda n: ([R.randint(1, 10) for _ in range(n)], [R.randint(1, 10) for _ in range(n)], [R.randint(0, 12) for _ in range(R.randint(1, 5))]))(R.randint(1, 6))', ex: ['max_profit_assignment([5, 4, 9, 4, 8, 8], [1, 2, 5, 1, 10, 3], [9]) == 10', 'max_profit_assignment([2, 9, 1], [2, 3, 4], [2]) == 4'] }),
  fn({ en: 'items[i] = [price, beauty]. For each query q return the maximum beauty among items with price ≤ q (0 if none).', hi: 'items[i] = [price, beauty]. Har query q ke liye price ≤ q wale items mein maximum beauty (koi na ho to 0).', sig: 'maximum_beauty_queries(items, queries)',
    sol: c`import bisect

def maximum_beauty_queries(items, queries):
    items = sorted(items)
    prices, best, run = [], [], 0
    for price, beauty in items:
        run = max(run, beauty)
        prices.append(price)
        best.append(run)
    out = []
    for q in queries:
        i = bisect.bisect_right(prices, q)
        out.append(best[i - 1] if i else 0)
    return out`, ref: c`def maximum_beauty_queries(items, queries):
    return [max([b for p, b in items if p <= q], default=0) for q in queries]`, gen: '([[R.randint(1, 10), R.randint(1, 10)] for _ in range(R.randint(1, 6))], [R.randint(0, 12) for _ in range(R.randint(1, 6))])', ex: ['maximum_beauty_queries([[5, 9], [2, 9], [9, 2], [1, 9]], [3, 5]) == [9, 9]', 'maximum_beauty_queries([[3, 10]], [9, 4]) == [10, 10]'] }),
  fn({ en: 'For each query q, return the total cost Σ |nums[i] − q| (one unit per +1/−1 step). Sort nums, build prefix sums, and split at bisect(q): elements below q cost q·k − sum_left, above cost sum_right − q·(n − k).', hi: 'Har query q ke liye kul keemat Σ |nums[i] − q| (har +1/−1 kadam ek unit). nums sort karo, prefix sums banao, aur bisect(q) par baanto: q se neeche wale q·k − sum_left, upar wale sum_right − q·(n − k).', sig: 'min_operations_queries(nums, queries)',
    sol: c`import bisect

def min_operations_queries(nums, queries):
    a = sorted(nums)
    pre = [0]
    for x in a:
        pre.append(pre[-1] + x)
    n = len(a)
    out = []
    for q in queries:
        k = bisect.bisect_left(a, q)
        left = q * k - pre[k]
        right = (pre[n] - pre[k]) - q * (n - k)
        out.append(left + right)
    return out`, ref: c`def min_operations_queries(nums, queries):
    return [sum(abs(x - q) for x in nums) for q in queries]`, gen: '(rand_list(R, R.randint(1, 8), lo=1, hi=20), [R.randint(0, 22) for _ in range(R.randint(1, 5))])', big: '([R.randint(1, 10**9) for _ in range(10**5)], [R.randint(1, 10**9) for _ in range(10**5)])', limit: 3, ex: ['min_operations_queries([13, 13, 19, 15, 12, 11, 20], [19, 0]) == [32, 103]', 'min_operations_queries([13], [13, 9, 18]) == [0, 4, 5]'] }),
  fn({ en: 'Flower i blooms during [start_i, end_i] (closed). For each person arriving at time t, return how many flowers are blooming: (# starts ≤ t) − (# ends < t), with two sorted lists and bisect.', hi: 'Phool i [start_i, end_i] (band) ke dauraan khilta hai. Samay t par aane wale har insaan ke liye kitne phool khile hain: (# starts ≤ t) − (# ends < t), do sorted lists aur bisect se.', sig: 'full_bloom_flowers(flowers, people)',
    sol: c`import bisect

def full_bloom_flowers(flowers, people):
    starts = sorted(s for s, _ in flowers)
    ends = sorted(e for _, e in flowers)
    return [bisect.bisect_right(starts, t) - bisect.bisect_left(ends, t) for t in people]`, ref: c`def full_bloom_flowers(flowers, people):
    return [sum(1 for s, e in flowers if s <= t <= e) for t in people]`, gen: '([(lambda s: [s, s + R.randint(0, 6)])(R.randint(1, 15)) for _ in range(R.randint(1, 6))], [R.randint(0, 22) for _ in range(R.randint(1, 6))])', ex: ['full_bloom_flowers([[12, 13]], [13, 14, 19, 20, 1]) == [1, 0, 0, 0, 0]', 'full_bloom_flowers([[13, 18], [7, 9]], [9]) == [1]'] }),
  fn({ en: 'Split non-negative `nums` into non-empty left, mid, right with sum(left) ≤ sum(mid) ≤ sum(right). Count the ways mod 10⁹ + 7. For each end of left, bisect the valid range of mid ends on the prefix sums.', hi: 'Non-negative `nums` ko non-empty left, mid, right mein aise todo ki sum(left) ≤ sum(mid) ≤ sum(right). Tareeke mod 10⁹ + 7 gino. Left ke har ant ke liye prefix sums par mid ke sahi anton ki range bisect karo.', sig: 'ways_to_split_three(nums)', one: true,
    sol: c`import bisect

def ways_to_split_three(nums):
    pre = [0]
    for x in nums:
        pre.append(pre[-1] + x)
    n, total, count = len(nums), pre[-1], 0
    for i in range(1, n - 1):                    # left = nums[:i]
        left = pre[i]
        if 3 * left > total:
            break
        lo = bisect.bisect_left(pre, 2 * left, i + 1, n)          # mid sum >= left
        hi = bisect.bisect_right(pre, (left + total) // 2, i + 1, n) # mid sum <= right
        count += max(0, hi - lo)
    return count % (10**9 + 7)`, ref: c`def ways_to_split_three(nums):
    n = len(nums)
    return sum(1 for i in range(1, n - 1) for j in range(i + 1, n) if sum(nums[:i]) <= sum(nums[i:j]) <= sum(nums[j:])) % (10**9 + 7)`, gen: 'rand_list(R, R.randint(3, 10), lo=0, hi=5)', ex: ['ways_to_split_three([0, 1, 5, 5, 0, 1, 3, 5, 3, 4]) == 11', 'ways_to_split_three([5, 4, 0, 3, 0, 0, 0, 4]) == 0'] }),
  fn({ en: 'Choose an integer value v; replace every element larger than v by v. Return the v that makes the sum closest to `target` (the smaller v on ties). The sum is non-decreasing in v: binary search, then compare v and v − 1.', hi: 'Ek integer value v chuno; v se bada har element v se badlo. Wo v jo jod ko `target` ke sabse paas laaye (barabari mein chhota v). Jod v mein non-decreasing hai: binary search karo, phir v aur v − 1 compare karo.', sig: 'find_best_value(arr, target)',
    sol: c`def find_best_value(arr, target):
    def total(v):
        return sum(min(x, v) for x in arr)
    lo, hi = 0, max(arr)
    while lo < hi:                        # first v with total(v) >= target
        mid = (lo + hi) // 2
        if total(mid) >= target:
            hi = mid
        else:
            lo = mid + 1
    if lo > 0 and abs(total(lo - 1) - target) <= abs(total(lo) - target):
        return lo - 1
    return lo`, ref: c`def find_best_value(arr, target):
    return min(range(0, max(arr) + 1), key=lambda v: (abs(sum(min(x, v) for x in arr) - target), v))`, gen: '(rand_list(R, R.randint(1, 6), lo=1, hi=20), R.randint(1, 60))', ex: ['find_best_value([14, 12, 10, 16, 11, 15], 17) == 3', 'find_best_value([10, 18, 3, 3, 6, 11], 32) == 7'] }),
  fn({ en: 'Pick k distinct candies (by index) from `price`; the tastiness of a basket is the smallest absolute price difference between any two candies in it. Return the maximum tastiness. Sort and binary search the answer with a greedy pick.', hi: '`price` se k alag candies (index se) chuno; basket ki tastiness uske kinhi do candies ke price ka sabse chhota absolute farak hai. Maximum tastiness return karo. Sort karke greedy chunaav ke saath answer binary search karo.', sig: 'maximum_tastiness(price, k)',
    sol: c`def maximum_tastiness(price, k):
    p = sorted(price)
    def can(d):
        count, last = 1, p[0]
        for x in p[1:]:
            if x - last >= d:
                count += 1
                last = x
        return count >= k
    lo, hi = 0, p[-1] - p[0]
    while lo < hi:
        mid = (lo + hi + 1) // 2
        if can(mid):
            lo = mid
        else:
            hi = mid - 1
    return lo`, ref: c`from itertools import combinations

def maximum_tastiness(price, k):
    return max(min(b - a for a, b in zip(c, c[1:])) for c in combinations(sorted(price), k))`, gen: '(lambda p: (p, R.randint(2, len(p))))(rand_list(R, R.randint(2, 8), lo=1, hi=30))', ex: ['maximum_tastiness([23, 18, 26, 27, 22, 17, 25, 17], 4) == 2', 'maximum_tastiness([4, 27, 4, 25, 27, 19], 6) == 0'] }),
  fn({ en: 'Return any longest substring that occurs at least twice (possibly overlapping), or "". Binary search the length L (if a repeat of length L exists, one of length L − 1 does too) and check each L with rolling hashes in a set; verify candidates by comparing strings.', hi: 'Koi bhi sabse lambi substring jo kam se kam do baar aaye (overlap ho sakta hai), ya "". Lambai L binary search karo (lambai L ka dohrav ho to L − 1 ka bhi hai) aur har L ko set mein rolling hashes se check karo; candidates ko strings compare karke verify karo.', sig: 'longest_dup_substring(s)', one: true,
    mode: 'lambda g, w, a: isinstance(g, str) and len(g) == len(w) and (g == "" or a[0].find(g) != a[0].rfind(g))',
    sol: c`def longest_dup_substring(s):
    n = len(s)
    B, M = 131, (1 << 61) - 1
    pre, pw = [0] * (n + 1), [1] * (n + 1)
    for i, ch in enumerate(s):
        pre[i + 1] = (pre[i] * B + ord(ch)) % M
        pw[i + 1] = pw[i] * B % M
    def find(L):
        seen = {}
        for i in range(n - L + 1):
            h = (pre[i + L] - pre[i] * pw[L]) % M
            if h in seen and s[seen[h]:seen[h] + L] == s[i:i + L]:
                return s[i:i + L]
            seen.setdefault(h, i)
        return None
    lo, hi, best = 1, n - 1, ""
    while lo <= hi:
        mid = (lo + hi) // 2
        found = find(mid)
        if found is not None:
            best = found
            lo = mid + 1
        else:
            hi = mid - 1
    return best`, ref: c`def longest_dup_substring(s):
    n = len(s)
    for L in range(n - 1, 0, -1):
        seen = set()
        for i in range(n - L + 1):
            t = s[i:i + L]
            if t in seen:
                return t
            seen.add(t)
    return ""`, gen: 'rand_str(R, R.randint(1, 14), "ab")', cases: '[\'abbbbbbbbaaabb\', \'babbbbbbbbbb\']' }),
  fn({ en: 'Return `True` if there are indices i ≠ j with |i − j| ≤ index_diff and |nums[i] − nums[j]| ≤ value_diff. Keep the last index_diff values in a sorted list (bisect.insort / remove) and check the neighbours of each new value.', hi: 'Agar indices i ≠ j hon jahan |i − j| ≤ index_diff aur |nums[i] − nums[j]| ≤ value_diff to `True`. Aakhri index_diff values ek sorted list mein rakho (bisect.insort / remove) aur har nayi value ke padosi check karo.', sig: 'contains_nearby_almost_duplicate(nums, index_diff, value_diff)',
    sol: c`import bisect

def contains_nearby_almost_duplicate(nums, index_diff, value_diff):
    window = []
    for i, x in enumerate(nums):
        k = bisect.bisect_left(window, x - value_diff)
        if k < len(window) and window[k] <= x + value_diff:
            return True
        bisect.insort(window, x)
        if i >= index_diff:
            window.pop(bisect.bisect_left(window, nums[i - index_diff]))
    return False`, ref: c`def contains_nearby_almost_duplicate(nums, index_diff, value_diff):
    n = len(nums)
    return any(abs(nums[i] - nums[j]) <= value_diff for i in range(n) for j in range(i + 1, min(n, i + index_diff + 1)))`, gen: '(rand_list(R, R.randint(1, 10), lo=0, hi=20), R.randint(1, 4), R.randint(0, 3))', ex: ['contains_nearby_almost_duplicate([18, 11, 17, 9, 19, 13, 7, 4, 15, 7], 3, 3) is True', 'contains_nearby_almost_duplicate([19, 4, 12, 14], 2, 0) is False'] }),
  fn({ en: 'Return the minimum |nums[i] − nums[j]| over pairs with |i − j| ≥ x. Sweep j from x, insert nums[j − x] into a sorted list, and bisect for the closest value to nums[j].', hi: '|i − j| ≥ x wale jodon par minimum |nums[i] − nums[j]|. j ko x se sweep karo, nums[j − x] ko sorted list mein daalo, aur nums[j] ke sabse paas ki value bisect karo.', sig: 'min_abs_diff_constraint(nums, x)',
    sol: c`import bisect

def min_abs_diff_constraint(nums, x):
    seen = []
    best = float("inf")
    for j in range(x, len(nums)):
        bisect.insort(seen, nums[j - x])
        k = bisect.bisect_left(seen, nums[j])
        if k < len(seen):
            best = min(best, seen[k] - nums[j])
        if k:
            best = min(best, nums[j] - seen[k - 1])
    return best`, ref: c`def min_abs_diff_constraint(nums, x):
    n = len(nums)
    return min(abs(nums[i] - nums[j]) for i in range(n) for j in range(i + x, n))`, gen: '(lambda a: (a, R.randint(0, len(a) - 1)))(rand_list(R, R.randint(2, 10), lo=0, hi=30))', ex: ['min_abs_diff_constraint([14, 20, 12, 22, 5, 3, 16, 17, 25, 24], 2) == 2', 'min_abs_diff_constraint([29, 8, 8, 15, 23, 24], 4) == 5'] }),

  h('Practice: full programs', 'Practice: poore programs'),
  prog({ en: '**Interesting drink** (contest classic). The first line has n, then a line with n shop prices. The next line has q, then q lines each with a budget m. For each budget print how many shops sell the drink at price ≤ m. (Sort once, bisect per query.)', hi: '**Interesting drink** (contest classic). Pehli line mein n, phir n shop prices ki line. Agli line mein q, phir q lines har ek mein budget m. Har budget ke liye print karo kitni shops price ≤ m par drink bechti hain. (Ek baar sort, har query par bisect.)',
    sol: c`import bisect
import sys
data = sys.stdin.read().split()
n = int(data[0])
prices = sorted(map(int, data[1:1 + n]))
q = int(data[1 + n])
out = []
for m in data[2 + n:2 + n + q]:
    out.append(str(bisect.bisect_right(prices, int(m))))
print("\n".join(out))`, inputs: ['4\n20 35 15 20\n3\n19\n20\n90'], gen: '(lambda p, qs: f"{len(p)}\\n" + " ".join(map(str, p)) + f"\\n{len(qs)}\\n" + "\\n".join(map(str, qs)))(rand_list(R, R.randint(1, 8), lo=1, hi=20), [R.randint(0, 22) for _ in range(R.randint(1, 5))])' }),
  prog({ en: '**Worms** (contest classic). Piles of worms are labelled consecutively: pile 1 has labels 1..a₁, pile 2 the next a₂ labels, and so on. Read n and the n pile sizes, then m and m labels; for each label print the pile number that contains it.', hi: '**Worms** (contest classic). Worms ke piles lagaatar label hain: pile 1 mein labels 1..a₁, pile 2 mein agle a₂ labels, aise hi. n aur n pile sizes padho, phir m aur m labels; har label ke liye wo pile number print karo jisme wo hai.',
    sol: c`import bisect
import sys
data = sys.stdin.read().split()
n = int(data[0])
ends, total = [], 0
for a in data[1:1 + n]:
    total += int(a)
    ends.append(total)            # last label of each pile
m = int(data[1 + n])
print("\n".join(str(bisect.bisect_left(ends, int(x)) + 1) for x in data[2 + n:2 + n + m]))`, inputs: ['4\n3 1 5 2\n4\n3 4 9 11'], gen: '(lambda a: (lambda tot: f"{len(a)}\\n" + " ".join(map(str, a)) + "\\n" + (lambda qs: f"{len(qs)}\\n" + " ".join(map(str, qs)))([R.randint(1, tot) for _ in range(R.randint(1, 6))]))(sum(a)))(rand_list(R, R.randint(1, 6), lo=1, hi=8))' }),
  prog({ en: '**Pairs with difference k.** The first line has n and k; the second line has n distinct integers. Print the number of pairs whose difference is exactly k (k ≥ 1). Sort and bisect for x + k, or use a set.', hi: '**k difference wale jode.** Pehli line mein n aur k; doosri line mein n alag integers. Bilkul k farak wale jodon ki ginti print karo (k ≥ 1). Sort karke x + k bisect karo, ya set use karo.',
    sol: c`n, k = map(int, input().split())
values = set(map(int, input().split()))
print(sum(1 for x in values if x + k in values))`, inputs: ['6 3\n8 2 5 11 4 9'], gen: '(lambda a: f"{len(a)} {R.randint(1, 4)}\\n" + " ".join(map(str, a)))(R.sample(range(1, 30), R.randint(1, 10)))' }),
  prog({ en: '**Two scoops.** Read t trips. Each trip: a line with money m, a line with n, a line with n flavour costs. Print the 1-based indices (smaller first) of the two distinct flavours whose costs add up to m (exactly one answer exists).', hi: '**Do scoops.** t trips padho. Har trip: paise m ki line, n ki line, n flavour costs ki line. Un do alag flavours ke 1-based indices (chhota pehle) print karo jinki costs jodkar m hon (bilkul ek jawab hai).',
    sol: c`t = int(input())
for _ in range(t):
    m = int(input())
    n = int(input())
    costs = list(map(int, input().split()))
    seen = {}
    for i, c in enumerate(costs, start=1):
        if m - c in seen:
            print(seen[m - c], i)
            break
        seen.setdefault(c, i)`, inputs: ['2\n9\n4\n7 3 6 4\n10\n3\n5 1 5'], gen: '(lambda t: f"{t}\\n" + "\\n".join((lambda costs: (lambda i, j: f"{costs[i] + costs[j]}\\n{len(costs)}\\n" + " ".join(map(str, costs)))(*sorted(R.sample(range(len(costs)), 2))))(R.sample([1, 2, 4, 8, 16, 32, 64, 128], R.randint(2, 6))) for _ in range(t)))(R.randint(1, 3))' }),
  prog({ en: '**Roll-number lookup** (OPPE style). The first line has n; the next n lines have "roll name" sorted by roll number (an integer). Then a line with q and q roll numbers (one per line). For each, print the name, or "NOT FOUND". Use binary search on the roll numbers.', hi: '**Roll-number lookup** (OPPE style). Pehli line mein n; agli n lines mein roll number (integer) se sorted "roll name". Phir q ki line aur q roll numbers (har line ek). Har ek ke liye naam print karo, ya "NOT FOUND". Roll numbers par binary search use karo.',
    sol: c`import bisect
n = int(input())
rolls, names = [], []
for _ in range(n):
    r, name = input().split()
    rolls.append(int(r))
    names.append(name)
q = int(input())
for _ in range(q):
    r = int(input())
    i = bisect.bisect_left(rolls, r)
    print(names[i] if i < n and rolls[i] == r else "NOT FOUND")`, inputs: ['3\n101 Asha\n105 Ravi\n110 Meena\n3\n105\n102\n110'], gen: '(lambda rolls: f"{len(rolls)}\\n" + "\\n".join(f"{r} N{r}" for r in rolls) + (lambda qs: f"\\n{len(qs)}\\n" + "\\n".join(map(str, qs)))([R.choice(rolls + [99, 150]) for _ in range(R.randint(1, 4))]))(sorted(R.sample(range(100, 130), R.randint(1, 6))))' }),
);
