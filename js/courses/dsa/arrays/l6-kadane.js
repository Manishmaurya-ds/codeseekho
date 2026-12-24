// DSA › Arrays › 6. Subarrays and Kadane's algorithm. Original lesson written for CodeSeekho.
import { c, p, h, tip, warn, ex, show, quiz, mcq, out, fn, lesson } from '../kit.js';

export default lesson('subarrays-kadane', "Subarrays and Kadane's algorithm", 'Subarrays aur Kadane ka algorithm',
  p(`A **subarray** is a contiguous slice \`nums[i..j]\`. An array of n items has n(n + 1)/2 of them, so checking all is O(n²) at best. Many questions, though, can be answered in **one pass** by asking: "what is the best subarray that **ends exactly here**?"

**Kadane's algorithm** answers "maximum subarray sum". Let \`best_end\` be the largest sum of a subarray ending at index i. Either it extends the best one ending at i − 1, or it starts fresh at i:

\`best_end = max(nums[i], best_end + nums[i])\`

The answer is the largest \`best_end\` seen. In words: **if the running sum has become negative, throw it away**, because it can only hurt whatever comes next. This is dynamic programming with O(1) memory, and the same "ending here" idea gives:
- maximum **product** subarray (keep both the max and the min ending here, because a negative times a negative is positive);
- **circular** maximum (either a normal subarray, or total − the minimum subarray);
- best stock profit (Kadane on day-to-day price differences);
- counting subarrays made of "runs" (a run of length L contains L(L + 1)/2 subarrays).

Kadane-style scans power real systems: finding the most profitable period in revenue data, detecting the strongest signal burst, and in genomics locating high-scoring segments of DNA.`,
    `**Subarray** ek lagaatar tukda \`nums[i..j]\` hai. n items ke array mein n(n + 1)/2 subarrays hote hain, isliye sab check karna kam se kam O(n²) hai. Lekin bahut sawaalon ka jawab **ek pass** mein milta hai yeh poochkar: "**theek yahan khatam hone wala** sabse accha subarray kaunsa hai?"

**Kadane ka algorithm** "maximum subarray sum" ka jawab deta hai. \`best_end\` ko index i par khatam hone wale subarray ka sabse bada jod maano. Ya to ye i − 1 par khatam hone wale sabse acche ko badhata hai, ya i se naya shuru karta hai:

\`best_end = max(nums[i], best_end + nums[i])\`

Jawab dekha gaya sabse bada \`best_end\` hai. Shabdon mein: **agar running sum negative ho gaya hai to use phenk do**, kyunki wo aage aane wale ko sirf nuksaan dega. Ye O(1) memory wala dynamic programming hai, aur yahi "yahan khatam" idea deta hai:
- maximum **product** subarray (yahan khatam hone wala max aur min dono rakho, kyunki negative guna negative positive hai);
- **circular** maximum (ya to saada subarray, ya total − minimum subarray);
- stock ka sabse accha munaafa (din-ba-din price ke farak par Kadane);
- "runs" se bane subarrays ginna (lambai L ki run mein L(L + 1)/2 subarrays).

Kadane-style scans asli systems chalate hain: revenue data mein sabse munaafe wala samay dhoondhna, sabse taakatwar signal burst pakadna, aur genomics mein DNA ke high-scoring hisse dhoondhna.`),

  h("Kadane's algorithm", 'Kadane ka algorithm'),
  ex('Maximum subarray sum with its position', 'Maximum subarray sum uski position ke saath', c`def max_subarray(nums):
    best = cur = nums[0]
    start = best_l = best_r = 0
    for i in range(1, len(nums)):
        if cur < 0:                 # a negative prefix only hurts: restart here
            cur, start = nums[i], i
        else:
            cur += nums[i]
        if cur > best:
            best, best_l, best_r = cur, start, i
    return best, best_l, best_r

print(max_subarray([-2, 1, -3, 4, -1, 2, 1, -5, 4]))
print(max_subarray([-3, -1, -2]))`,
    `- \`cur\` is the best sum of a subarray ending at i. When it drops below zero we restart at the next index, remembering where (\`start\`).
- For the classic example the answer is 6 from index 3 to 6: [4, −1, 2, 1].
- Starting \`best\` at nums[0] (not 0) handles all-negative input: the answer is the largest single element, −1.`,
    `- \`cur\` i par khatam hone wale subarray ka sabse accha jod hai. Jab ye zero se neeche jaata hai to agle index se dobara shuru karte hain, jagah yaad rakhte hue (\`start\`).
- Classic udaharan ka jawab 6 hai, index 3 se 6: [4, −1, 2, 1].
- \`best\` ko nums[0] se shuru karna (0 se nahi) all-negative input sambhaalta hai: jawab sabse bada akela element, −1.`),
  ex('Maximum product: track max and min', 'Maximum product: max aur min dono rakho', c`def max_product(nums):
    hi = lo = best = nums[0]
    for x in nums[1:]:
        candidates = (x, hi * x, lo * x)
        hi, lo = max(candidates), min(candidates)   # a negative x swaps roles
        best = max(best, hi)
    return best

print(max_product([2, 3, -2, 4]), max_product([-2, 3, -4]), max_product([-2, 0, -1]))`,
    `- A very negative product can become the largest after one more negative number, so we keep both the largest (\`hi\`) and smallest (\`lo\`) product ending here.
- [−2, 3, −4]: at −4, lo = −6 and −6 × −4 = 24 becomes the new maximum.
- A zero resets both to 0, which naturally starts a new subarray.`,
    `- Bahut negative product ek aur negative number ke baad sabse bada ban sakta hai, isliye yahan khatam hone wala sabse bada (\`hi\`) aur sabse chhota (\`lo\`) dono rakhte hain.
- [−2, 3, −4]: −4 par lo = −6 aur −6 × −4 = 24 naya maximum.
- Zero dono ko 0 kar deta hai, jo apne aap naya subarray shuru karta hai.`),
  tip(`"Best subarray ending at i" is the seed of many DP problems later in the course (longest increasing subarray, stock problems with states). If a brute force loops over all (i, j), ask whether the answer for j can be built from the answer for j − 1.`,
    `"i par khatam hone wala sabse accha subarray" course mein aage ke kai DP problems ka beej hai (longest increasing subarray, states wale stock problems). Agar brute force saare (i, j) par loop karta hai, poochho ki kya j ka jawab j − 1 ke jawab se ban sakta hai.`),
  warn(`For the circular version, if every number is negative, "total − minimum subarray" would describe an **empty** subarray (sum 0). Return the normal Kadane answer in that case.`,
    `Circular version mein agar har number negative ho, to "total − minimum subarray" ek **khaali** subarray (jod 0) ban jaata. Us case mein saada Kadane jawab return karo.`),

  quiz(
    mcq("Kadane's update for the best sum ending at i is…", 'i par khatam hone wale sabse acche jod ka Kadane update…', ['max(nums[i], cur + nums[i])', 'cur + nums[i]', 'max(cur, nums[i])', 'min(nums[i], cur + nums[i])'], 0, 'Extend or restart.', 'Badhao ya dobara shuru karo.'),
    mcq('Why does maximum product keep the minimum too?', 'Maximum product minimum bhi kyun rakhta hai?', [['A negative number turns the minimum into the maximum', 'Negative number minimum ko maximum bana deta hai'], ['To handle zeros only', 'Sirf zeros ke liye'], ['For speed', 'Speed ke liye']], 0, 'Negative × negative = positive.', 'Negative × negative = positive.'),
    mcq('How many subarrays does a run of 4 equal elements contain?', '4 barabar elements ki run mein kitne subarrays?', ['10', '4', '16', '6'], 0, '4·5/2.', '4·5/2.'),
    mcq('Max circular subarray sum of [5, −3, 5]?', '[5, −3, 5] ka max circular subarray sum?', ['10', '7', '5', '13'], 0, 'Total 7 − min subarray (−3) = 10.', 'Total 7 − min subarray (−3) = 10.'),
    out('best = cur = -5\nfor x in [-2, -8]:\n    cur = max(x, cur + x)\n    best = max(best, cur)\nprint(best)', -2, 'All negative: the largest single element.', 'Sab negative: sabse bada akela element.'),
    out('cur = best = 0\nfor x in [3, -4, 5, -1, 2]:\n    cur = max(x, cur + x)\n    best = max(best, cur)\nprint(best)', 6, '5 − 1 + 2.', '5 − 1 + 2.'),
  ),

  h('Practice: Kadane and friends', 'Practice: Kadane aur saathi'),
  fn({ en: 'Return the largest sum of a non-empty contiguous subarray in O(n).', hi: 'Non-empty lagaatar subarray ka sabse bada jod O(n) mein.', sig: 'max_sub_array(nums)', one: true,
    sol: c`def max_sub_array(nums):
    best = cur = nums[0]
    for x in nums[1:]:
        cur = max(x, cur + x)
        best = max(best, cur)
    return best`, ref: c`def max_sub_array(nums):
    n = len(nums)
    return max(sum(nums[i:j]) for i in range(n) for j in range(i + 1, n + 1))`, gen: 'rand_list(R, R.randint(1, 12))', big: '[R.randint(-10**4, 10**4) for _ in range(200000)]', limit: 2, ex: ['max_sub_array([9, -17, 7, -13, 9, 4, -3, -14, 12, -6, -18]) == 13', 'max_sub_array([-1, -8, -16, 2, 15, 15]) == 32'] }),
  fn({ en: 'Return `[start, end]`, the inclusive indices of a maximum-sum subarray. If several have the maximum sum, return the one that starts earliest, and among those the shortest.', hi: 'Maximum-sum subarray ke inclusive indices `[start, end]`. Agar kai ka jod maximum ho, sabse pehle shuru hone wala, aur unme sabse chhota.', sig: 'max_sub_array_range(nums)', one: true,
    sol: c`def max_sub_array_range(nums):
    best = cur = nums[0]
    start, ans = 0, [0, 0]
    for i in range(1, len(nums)):
        if cur < 0:
            cur, start = nums[i], i
        else:
            cur += nums[i]
        if cur > best or (cur == best and start < ans[0]):
            best, ans = cur, [start, i]
    return ans`, ref: c`def max_sub_array_range(nums):
    n = len(nums)
    best = max(sum(nums[i:j + 1]) for i in range(n) for j in range(i, n))
    for i in range(n):
        for j in range(i, n):
            if sum(nums[i:j + 1]) == best:
                return [i, j]`, gen: 'rand_list(R, R.randint(1, 10), lo=-6, hi=6)', ex: ['max_sub_array_range([-2, 1, -3, 4, -1, 2, 1, -5, 4]) == [3, 6]', 'max_sub_array_range([-3, -1, -2]) == [1, 1]'] }),
  fn({ en: 'Return the **smallest** (most negative) sum of a non-empty contiguous subarray (Kadane with min).', hi: 'Non-empty lagaatar subarray ka **sabse chhota** (sabse negative) jod (min wala Kadane).', sig: 'min_sub_array(nums)', one: true,
    sol: c`def min_sub_array(nums):
    best = cur = nums[0]
    for x in nums[1:]:
        cur = min(x, cur + x)
        best = min(best, cur)
    return best`, ref: c`def min_sub_array(nums):
    n = len(nums)
    return min(sum(nums[i:j]) for i in range(n) for j in range(i + 1, n + 1))`, gen: 'rand_list(R, R.randint(1, 12))', ex: ['min_sub_array([3, -4, 2, -3, -1, 7, -5]) == -6'] }),
  fn({ en: 'Return the largest product of a non-empty contiguous subarray (track the max and min product ending at each index).', hi: 'Non-empty lagaatar subarray ka sabse bada guna (har index par khatam hone wala max aur min product rakho).', sig: 'max_product(nums)', one: true,
    sol: c`def max_product(nums):
    hi = lo = best = nums[0]
    for x in nums[1:]:
        cand = (x, hi * x, lo * x)
        hi, lo = max(cand), min(cand)
        best = max(best, hi)
    return best`, ref: c`import math

def max_product(nums):
    n = len(nums)
    return max(math.prod(nums[i:j]) for i in range(n) for j in range(i + 1, n + 1))`, gen: 'rand_list(R, R.randint(1, 10), lo=-4, hi=4)', ex: ['max_product([-3, 4, -3, -2, -4, -1, -4, -3, 4, 4]) == 18432', 'max_product([-2, -3, -4, 3, -2, -2]) == 144'] }),
  fn({ en: 'The list is circular (the end connects to the start). Return the maximum sum of a non-empty subarray, which may wrap around: max(normal Kadane, total − minimum subarray), unless all numbers are negative.', hi: 'List circular hai (aakhir shuruaat se judta hai). Non-empty subarray ka maximum jod, jo ghoom sakta hai: max(saada Kadane, total − minimum subarray), jab tak saare numbers negative na hon.', sig: 'max_circular(nums)', one: true,
    sol: c`def max_circular(nums):
    best_max = cur_max = nums[0]
    best_min = cur_min = nums[0]
    for x in nums[1:]:
        cur_max = max(x, cur_max + x)
        best_max = max(best_max, cur_max)
        cur_min = min(x, cur_min + x)
        best_min = min(best_min, cur_min)
    if best_max < 0:
        return best_max
    return max(best_max, sum(nums) - best_min)`, ref: c`def max_circular(nums):
    n = len(nums)
    return max(sum(nums[(i + k) % n] for k in range(length)) for i in range(n) for length in range(1, n + 1))`, gen: 'rand_list(R, R.randint(1, 10), lo=-8, hi=8)', ex: ['max_circular([4, -8, -2, -2, 0, -7, -6, -3, 1, -3]) == 4', 'max_circular([8, 5, -7, 2, -4, 3, -1]) == 15'] }),
  fn({ en: 'Return the maximum sum of a non-empty subarray when you may delete **at most one** element from it (it must stay non-empty). Track two states: best ending here with no deletion, and with one deletion.', hi: 'Non-empty subarray ka maximum jod jab usme se **zyada se zyada ek** element hata sako (wo non-empty rehna chahiye). Do states rakho: yahan khatam, bina deletion; aur ek deletion ke saath.', sig: 'maximum_sum_one_deletion(arr)', one: true,
    sol: c`def maximum_sum_one_deletion(arr):
    keep = arr[0]          # best ending here, nothing deleted
    deleted = float("-inf")  # best ending here, one element deleted
    best = arr[0]
    for x in arr[1:]:
        deleted = max(deleted + x, keep)   # delete x itself, or an earlier element
        keep = max(x, keep + x)
        best = max(best, keep, deleted)
    return best`, ref: c`def maximum_sum_one_deletion(arr):
    n = len(arr)
    best = float("-inf")
    for i in range(n):
        for j in range(i, n):
            sub = arr[i:j + 1]
            best = max(best, sum(sub))
            if len(sub) > 1:
                best = max(best, sum(sub) - min(sub))
    return best`, gen: 'rand_list(R, R.randint(1, 10), lo=-8, hi=8)', ex: ['maximum_sum_one_deletion([-6, -6, 8, 1, -4, -7, -3, 8, -2, 3]) == 11', 'maximum_sum_one_deletion([-3, -2, 4, 0, -7, 0, 8]) == 12'] }),
  fn({ en: 'You may buy and sell many times (hold at most one share at a time). Return the maximum profit: add every positive day-to-day increase.', hi: 'Kai baar khareed-bech sakte ho (ek waqt mein zyada se zyada ek share). Maximum munaafa: har positive din-ba-din badhat jodo.', sig: 'max_profit_many(prices)', one: true,
    sol: c`def max_profit_many(prices):
    return sum(max(0, b - a) for a, b in zip(prices, prices[1:]))`, ref: c`from functools import lru_cache

def max_profit_many(prices):
    @lru_cache(maxsize=None)
    def go(i, holding):
        if i == len(prices):
            return 0
        if holding:
            return max(go(i + 1, True), prices[i] + go(i + 1, False))
        return max(go(i + 1, False), -prices[i] + go(i + 1, True))
    return go(0, False)`, gen: 'rand_list(R, R.randint(1, 12), lo=1, hi=10)', ex: ['max_profit_many([2, 6, 2, 3, 10, 7, 10, 10, 3, 1, 4, 10]) == 24', 'max_profit_many([7, 10, 9, 9, 3, 3, 4, 7]) == 7'] }),
  fn({ en: 'The score of spots i < j is values[i] + values[j] + i − j. Return the maximum score in one pass: keep the best values[i] + i seen so far.', hi: 'Spots i < j ka score values[i] + values[j] + i − j hai. Ek pass mein maximum score: ab tak ka sabse accha values[i] + i rakho.', sig: 'max_score_sightseeing(values)', one: true,
    sol: c`def max_score_sightseeing(values):
    best_left = values[0]        # max of values[i] + i for i < j
    best = float("-inf")
    for j in range(1, len(values)):
        best = max(best, best_left + values[j] - j)
        best_left = max(best_left, values[j] + j)
    return best`, ref: c`def max_score_sightseeing(values):
    n = len(values)
    return max(values[i] + values[j] + i - j for i in range(n) for j in range(i + 1, n))`, gen: 'rand_list(R, R.randint(2, 12), lo=1, hi=10)', ex: ['max_score_sightseeing([7, 4, 7, 5, 10, 10, 3, 3, 10, 8, 4, 8]) == 19', 'max_score_sightseeing([2, 4, 3, 2, 5, 7, 8, 3]) == 14'] }),
  fn({ en: 'A subarray is turbulent if the comparison sign flips between every adjacent pair (>, <, >, … or <, >, <, …). Return the length of the longest turbulent subarray.', hi: 'Subarray turbulent hai agar har padosi jodi ke beech comparison ka sign palte (>, <, >, … ya <, >, <, …). Sabse lambe turbulent subarray ki lambai.', sig: 'max_turbulence_size(arr)', one: true,
    sol: c`def max_turbulence_size(arr):
    up = down = best = 1      # longest turbulent ending here with last step up / down
    for i in range(1, len(arr)):
        if arr[i] > arr[i - 1]:
            up, down = down + 1, 1
        elif arr[i] < arr[i - 1]:
            up, down = 1, up + 1
        else:
            up = down = 1
        best = max(best, up, down)
    return best`, ref: c`def max_turbulence_size(arr):
    n = len(arr)
    def ok(i, j):
        signs = [(arr[k] > arr[k + 1]) - (arr[k] < arr[k + 1]) for k in range(i, j)]
        return all(s != 0 for s in signs) and all(signs[k] != signs[k + 1] for k in range(len(signs) - 1))
    return max(j - i + 1 for i in range(n) for j in range(i, n) if ok(i, j))`, gen: 'rand_list(R, R.randint(1, 12), lo=0, hi=5)', ex: ['max_turbulence_size([1, 2, 3, 3, 1, 1, 5, 2, 3, 5, 3, 2]) == 4', 'max_turbulence_size([3, 2, 2, 3, 0, 3, 2, 0]) == 5'] }),
  fn({ en: 'Return the maximum sum of a strictly increasing contiguous subarray (positive numbers).', hi: 'Strictly badhte lagaatar subarray ka maximum jod (positive numbers).', sig: 'max_ascending_sum(nums)', one: true,
    sol: c`def max_ascending_sum(nums):
    best = cur = nums[0]
    for a, b in zip(nums, nums[1:]):
        cur = cur + b if b > a else b
        best = max(best, cur)
    return best`, gen: 'rand_list(R, R.randint(1, 12), lo=1, hi=20)', ex: ['max_ascending_sum([20, 13, 8, 13, 2, 15, 3, 10, 16, 5, 18, 17]) == 29', 'max_ascending_sum([20, 8, 1, 6, 16, 9, 18]) == 27'] }),
  fn({ en: 'Return the length of the longest strictly increasing contiguous subarray.', hi: 'Sabse lambe strictly badhte lagaatar subarray ki lambai.', sig: 'find_length_of_lcis(nums)', one: true,
    sol: c`def find_length_of_lcis(nums):
    if not nums:
        return 0
    best = run = 1
    for a, b in zip(nums, nums[1:]):
        run = run + 1 if b > a else 1
        best = max(best, run)
    return best`, gen: 'rand_list(R, R.randint(0, 12), lo=0, hi=9)', ex: ['find_length_of_lcis([7, 0, 9, 2, 7, 6, 0, 7, 5, 6, 8, 5]) == 3', 'find_length_of_lcis([4, 3, 1, 6, 1, 8, 7, 8]) == 2'] }),
  fn({ en: 'Return the maximum length of a subarray whose product is **positive**. Track the longest positive-product and negative-product subarrays ending here.', hi: 'Us subarray ki maximum lambai jiska guna **positive** ho. Yahan khatam hone wale sabse lambe positive-product aur negative-product subarrays rakho.', sig: 'get_max_len_positive(nums)', one: true,
    sol: c`def get_max_len_positive(nums):
    pos = neg = best = 0
    for x in nums:
        if x > 0:
            pos, neg = pos + 1, neg + 1 if neg else 0
        elif x < 0:
            pos, neg = neg + 1 if neg else 0, pos + 1
        else:
            pos = neg = 0
        best = max(best, pos)
    return best`, ref: c`def get_max_len_positive(nums):
    n = len(nums)
    best = 0
    for i in range(n):
        sign = 1
        for j in range(i, n):
            sign *= (nums[j] > 0) - (nums[j] < 0)
            if sign > 0:
                best = max(best, j - i + 1)
    return best`, gen: 'rand_list(R, R.randint(1, 12), lo=-3, hi=3)', ex: ['get_max_len_positive([-1, -1, 0, 0, -3, -1, -3, -3, 0, -1, -3, -2]) == 4', 'get_max_len_positive([2, -3, 2, -3, -2, 1, -2]) == 7'] }),
  fn({ en: 'Return the maximum sum of two non-overlapping subarrays of lengths first_len and second_len (either may come first). Use prefix sums and the best earlier window of each length.', hi: 'Lambai first_len aur second_len ke do non-overlapping subarrays ka maximum jod (koi bhi pehle aa sakta hai). Prefix sums aur har lambai ki sabse acchi pehle ki window use karo.', sig: 'max_sum_two_no_overlap(nums, first_len, second_len)',
    sol: c`def max_sum_two_no_overlap(nums, first_len, second_len):
    pre = [0]
    for x in nums:
        pre.append(pre[-1] + x)
    def best(L, M):          # an L-window before an M-window
        best_l = result = 0
        for j in range(L + M, len(nums) + 1):
            best_l = max(best_l, pre[j - M] - pre[j - M - L])
            result = max(result, best_l + pre[j] - pre[j - M])
        return result
    return max(best(first_len, second_len), best(second_len, first_len))`, ref: c`def max_sum_two_no_overlap(nums, first_len, second_len):
    n, best = len(nums), 0
    for i in range(n - first_len + 1):
        for j in range(n - second_len + 1):
            if i + first_len <= j or j + second_len <= i:
                best = max(best, sum(nums[i:i + first_len]) + sum(nums[j:j + second_len]))
    return best`, gen: '(lambda a, b: (rand_list(R, a + b + R.randint(0, 6), lo=0, hi=9), a, b))(R.randint(1, 3), R.randint(1, 3))', ex: ['max_sum_two_no_overlap([5, 0, 7, 3, 3, 9, 3, 2, 8, 4, 5, 8], 3, 3) == 32', 'max_sum_two_no_overlap([3, 2, 7, 1, 0, 3], 2, 2) == 13'] }),
  fn({ en: 'Repeat `arr` k times. Return the maximum subarray sum (the empty subarray counts as 0), modulo 10⁹ + 7. Run Kadane on two copies; if the total is positive add (k − 2)·total.', hi: '`arr` ko k baar dohrao. Maximum subarray sum (khaali subarray 0 ginta hai), modulo 10⁹ + 7. Do copies par Kadane chalao; agar total positive ho to (k − 2)·total jodo.', sig: 'k_concatenation_max_sum(arr, k)',
    sol: c`def k_concatenation_max_sum(arr, k):
    MOD = 10**9 + 7
    def kadane(a):
        best = cur = 0
        for x in a:
            cur = max(0, cur + x)
            best = max(best, cur)
        return best
    if k == 1:
        return kadane(arr) % MOD
    total = sum(arr)
    two = kadane(arr * 2)
    return (two + max(0, total) * (k - 2)) % MOD`, ref: c`def k_concatenation_max_sum(arr, k):
    a = arr * k
    best = cur = 0
    for x in a:
        cur = max(0, cur + x)
        best = max(best, cur)
    return best % (10**9 + 7)`, gen: '(rand_list(R, R.randint(1, 6), lo=-5, hi=5), R.randint(1, 6))', ex: ['k_concatenation_max_sum([-5, 3, -3, -1, -5, -4], 5) == 3', 'k_concatenation_max_sum([-4, -3, 5, 4, -5, -3], 6) == 9'] }),
  fn({ en: '**Maximum sum rectangle**: return the largest sum of any non-empty sub-rectangle of the matrix. Fix a pair of rows (top, bottom), collapse the columns into sums, and run Kadane: O(rows² · cols).', hi: '**Maximum sum rectangle**: matrix ke kisi bhi non-empty sub-rectangle ka sabse bada jod. Rows ki jodi (top, bottom) fix karo, columns ko jod mein samet lo, aur Kadane chalao: O(rows² · cols).', sig: 'max_sum_rectangle(matrix)', one: true,
    sol: c`def max_sum_rectangle(matrix):
    rows, cols = len(matrix), len(matrix[0])
    best = matrix[0][0]
    for top in range(rows):
        col_sums = [0] * cols
        for bottom in range(top, rows):
            for c in range(cols):
                col_sums[c] += matrix[bottom][c]
            cur = col_sums[0]
            best = max(best, cur)
            for x in col_sums[1:]:
                cur = max(x, cur + x)
                best = max(best, cur)
    return best`, ref: c`def max_sum_rectangle(matrix):
    R, C = len(matrix), len(matrix[0])
    return max(sum(matrix[r][c] for r in range(r1, r2 + 1) for c in range(c1, c2 + 1)) for r1 in range(R) for r2 in range(r1, R) for c1 in range(C) for c2 in range(c1, C))`, gen: '(lambda r, c: [[R.randint(-6, 6) for _ in range(c)] for _ in range(r)])(R.randint(1, 4), R.randint(1, 4))', ex: ['max_sum_rectangle([[1, 2, -1, -4, -20], [-8, -3, 4, 2, 1], [3, 8, 10, 1, 3], [-4, -1, 1, 7, -6]]) == 29'] }),
  fn({ en: 'You may once swap the subarrays nums1[l..r] and nums2[l..r] (or not swap). Return the maximum possible max(sum(nums1), sum(nums2)). Run Kadane on nums2[i] − nums1[i] (and the reverse).', hi: 'Ek baar nums1[l..r] aur nums2[l..r] subarrays adla-badli kar sakte ho (ya nahi). Maximum sambhav max(sum(nums1), sum(nums2)). nums2[i] − nums1[i] (aur ulta) par Kadane chalao.', sig: 'maximums_spliced_array(nums1, nums2)',
    sol: c`def maximums_spliced_array(nums1, nums2):
    def gain(a, b):            # best increase of sum(a) by taking a slice of b
        best = cur = 0
        for x, y in zip(a, b):
            cur = max(0, cur + y - x)
            best = max(best, cur)
        return best
    return max(sum(nums1) + gain(nums1, nums2), sum(nums2) + gain(nums2, nums1))`, ref: c`def maximums_spliced_array(nums1, nums2):
    n = len(nums1)
    best = max(sum(nums1), sum(nums2))
    for l in range(n):
        for r in range(l, n):
            a = nums1[:l] + nums2[l:r + 1] + nums1[r + 1:]
            b = nums2[:l] + nums1[l:r + 1] + nums2[r + 1:]
            best = max(best, sum(a), sum(b))
    return best`, gen: '(lambda n: (rand_list(R, n, lo=1, hi=20), rand_list(R, n, lo=1, hi=20)))(R.randint(1, 8))', ex: ['maximums_spliced_array([4, 12, 11, 6, 19, 7], [10, 7, 6, 15, 9, 12]) == 70', 'maximums_spliced_array([16, 11, 16], [5, 2, 19]) == 46'] }),
  fn({ en: 'Each letter in `chars` has the given value in `vals`; any other letter is worth its alphabet position (a = 1 … z = 26). Return the maximum cost of a substring (the empty substring costs 0).', hi: '`chars` ke har letter ki value `vals` mein di hai; baaki letter apni alphabet position ke barabar (a = 1 … z = 26). Substring ki maximum cost (khaali substring ki cost 0).', sig: 'maximum_cost_substring(s, chars, vals)',
    sol: c`def maximum_cost_substring(s, chars, vals):
    value = {ch: ord(ch) - 96 for ch in "abcdefghijklmnopqrstuvwxyz"}
    value.update(zip(chars, vals))
    best = cur = 0
    for ch in s:
        cur = max(0, cur + value[ch])
        best = max(best, cur)
    return best`, gen: '(lambda cs: (rand_str(R, R.randint(1, 12), "abcxz"), cs, [R.randint(-10, 5) for _ in cs]))("".join(R.sample("abcxz", R.randint(0, 3))))', ex: ['maximum_cost_substring(\'bzzacaxzaza\', \'cxz\', [-1, -10, -2]) == 2', 'maximum_cost_substring(\'aaxa\', \'zcx\', [-5, 1, 2]) == 5'] }),
  fn({ en: 'The variance of a string is the largest difference between the counts of any two letters in it. Return the largest variance over all substrings. For each ordered pair (a, b), run Kadane with a = +1, b = −1, requiring at least one b.', hi: 'String ka variance usme kisi bhi do letters ki ginti ka sabse bada farak hai. Saari substrings par sabse bada variance. Har ordered jodi (a, b) ke liye a = +1, b = −1 ke saath Kadane chalao, kam se kam ek b zaroori.', sig: 'largest_variance(s)', one: true,
    sol: c`def largest_variance(s):
    letters = set(s)
    best = 0
    for a in letters:
        for b in letters:
            if a == b:
                continue
            cur, has_b, first_b = 0, False, False
            for ch in s:
                if ch == a:
                    cur += 1
                elif ch == b:
                    has_b = True
                    if first_b and cur >= 0:
                        first_b = False      # drop the leading b instead of resetting
                    elif cur - 1 < 0:
                        first_b = True
                        cur = -1
                        continue
                    else:
                        cur -= 1
                if has_b:
                    best = max(best, cur)
    return best`, ref: c`from collections import Counter

def largest_variance(s):
    best = 0
    for i in range(len(s)):
        cnt = Counter()
        for j in range(i, len(s)):
            cnt[s[j]] += 1
            if len(cnt) >= 2:
                best = max(best, max(cnt.values()) - min(cnt.values()))
    return best`, gen: 'rand_str(R, R.randint(1, 12), "abc")', ex: ['largest_variance(\'aaacabbcbcca\') == 3', 'largest_variance(\'cbabaaaaccbc\') == 4'] }),

  h('Practice: counting subarrays by runs', 'Practice: runs se subarrays ginna'),
  fn({ en: 'Return the number of subarrays filled only with 0. Each zero extends the current run; add the run length every step.', hi: 'Sirf 0 se bhare subarrays ki ginti. Har zero current run badhata hai; har kadam run ki lambai jodo.', sig: 'zero_filled_subarray(nums)', one: true,
    sol: c`def zero_filled_subarray(nums):
    total = run = 0
    for x in nums:
        run = run + 1 if x == 0 else 0
        total += run
    return total`, ref: c`def zero_filled_subarray(nums):
    n = len(nums)
    return sum(1 for i in range(n) for j in range(i + 1, n + 1) if not any(nums[i:j]))`, gen: 'rand_list(R, R.randint(0, 12), lo=0, hi=2)', ex: ['zero_filled_subarray([0, 1, 0, 0, 0, 2, 0, 0, 0, 0, 1, 2]) == 17', 'zero_filled_subarray([0, 0, 0, 0, 1, 0, 1, 1]) == 11'] }),
  fn({ en: 'Return the number of substrings of the binary string `s` containing only "1", modulo 10⁹ + 7.', hi: 'Binary string `s` ki sirf "1" wali substrings ki ginti, modulo 10⁹ + 7.', sig: 'num_sub_ones(s)', one: true,
    sol: c`def num_sub_ones(s):
    total = run = 0
    for ch in s:
        run = run + 1 if ch == "1" else 0
        total += run
    return total % (10**9 + 7)`, gen: 'rand_str(R, R.randint(1, 15), "011")', ex: ['num_sub_ones(\'111111111001110\') == 51', 'num_sub_ones(\'101111011110111\') == 27'] }),
  fn({ en: 'Count the subarrays of length ≥ 3 that are arithmetic (equal consecutive differences). If the current difference run allows `run` new slices ending here, add it.', hi: 'Lambai ≥ 3 ke arithmetic (barabar lagaatar farak) subarrays gino. Agar current farak run yahan khatam hone wale `run` naye slices deti hai to unhe jodo.', sig: 'number_of_arithmetic_slices(nums)', one: true,
    sol: c`def number_of_arithmetic_slices(nums):
    total = run = 0
    for i in range(2, len(nums)):
        if nums[i] - nums[i - 1] == nums[i - 1] - nums[i - 2]:
            run += 1
            total += run
        else:
            run = 0
    return total`, ref: c`def number_of_arithmetic_slices(nums):
    n = len(nums)
    return sum(1 for i in range(n) for j in range(i + 3, n + 1) if len({nums[k + 1] - nums[k] for k in range(i, j - 1)}) == 1)`, gen: 'rand_list(R, R.randint(0, 10), lo=0, hi=3)', ex: ['number_of_arithmetic_slices([0, 2, 0, 1, 3, 3, 2, 1, 3, 2]) == 1', 'number_of_arithmetic_slices([1, 0, 2, 3, 3, 1, 0, 3]) == 0'] }),
  fn({ en: 'A smooth descent period is a contiguous run where each day\'s price is exactly 1 lower than the previous day (a single day counts). Count them.', hi: 'Smooth descent period wo lagaatar run hai jahan har din ki price pichhle din se bilkul 1 kam ho (akela din bhi ginta hai). Inhe gino.', sig: 'get_descent_periods(prices)', one: true,
    sol: c`def get_descent_periods(prices):
    total = run = 0
    for i, p in enumerate(prices):
        run = run + 1 if i and prices[i - 1] - p == 1 else 1
        total += run
    return total`, ref: c`def get_descent_periods(prices):
    n = len(prices)
    return sum(1 for i in range(n) for j in range(i, n) if all(prices[k] - prices[k + 1] == 1 for k in range(i, j)))`, gen: 'rand_list(R, R.randint(1, 12), lo=1, hi=5)', ex: ['get_descent_periods([3, 5, 2, 1, 3, 2, 3, 1, 1, 2, 5, 4]) == 15', 'get_descent_periods([1, 4, 3, 2, 5, 5, 5, 4]) == 12'] }),
  fn({ en: 'Count substrings whose characters are all the same, modulo 10⁹ + 7.', hi: 'Wo substrings gino jinke saare characters same hon, modulo 10⁹ + 7.', sig: 'count_homogenous(s)', one: true,
    sol: c`def count_homogenous(s):
    total = run = 0
    for i, ch in enumerate(s):
        run = run + 1 if i and s[i - 1] == ch else 1
        total += run
    return total % (10**9 + 7)`, gen: 'rand_str(R, R.randint(1, 15), "ab")', ex: ['count_homogenous(\'bbababbabaaaaab\') == 27', 'count_homogenous(\'aabbbabbaabaabb\') == 23'] }),
  fn({ en: 'Return the number of subarrays whose sum is **odd** (LC 1524 idea): track how many prefix sums so far are even and odd; an odd prefix pairs with each earlier even one.', hi: 'Un subarrays ki ginti jinka jod **odd** ho (LC 1524 ka idea): ab tak kitne prefix sums even aur odd hain, gino; odd prefix har pehle ke even ke saath jodi banata hai.', sig: 'num_odd_sum_subarrays(arr)', one: true,
    sol: c`def num_odd_sum_subarrays(arr):
    even, odd = 1, 0       # the empty prefix (sum 0) is even
    total = prefix = 0
    for x in arr:
        prefix += x
        if prefix % 2:
            total += even
            odd += 1
        else:
            total += odd
            even += 1
    return total % (10**9 + 7)`, ref: c`def num_odd_sum_subarrays(arr):
    n = len(arr)
    return sum(1 for i in range(n) for j in range(i + 1, n + 1) if sum(arr[i:j]) % 2) % (10**9 + 7)`, gen: 'rand_list(R, R.randint(1, 12), lo=1, hi=9)', ex: ['num_odd_sum_subarrays([9, 8, 9, 5, 7, 8, 5, 3, 4, 4, 5, 4]) == 42', 'num_odd_sum_subarrays([9, 6, 1, 5, 9, 8, 6, 8]) == 18'] }),
);
