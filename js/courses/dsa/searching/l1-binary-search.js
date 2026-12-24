// DSA › Searching › 1. Binary search fundamentals. Replaces the old short lesson with the same id.
import { c, p, h, tip, warn, ex, show, quiz, mcq, out, fn, cls, lesson } from '../kit.js';

const SORTED = (lo, hi, nmax) => `sorted(rand_list(R, R.randint(0, ${nmax}), lo=${lo}, hi=${hi}))`;

export default lesson('binary-search', 'Binary search: invariants, bounds and bisect', 'Binary search: invariants, bounds aur bisect',
  p(`**Linear search** checks items one by one: O(n), and it works on anything. When the data is **sorted**, **binary search** does far better: look at the middle; if the target is smaller, it can only be in the left half, otherwise in the right half. Each step halves the range, so even 10⁹ items need only about 30 comparisons: **O(log n)**.

Binary search is famous for off-by-one bugs, so write it from an **invariant**, a statement that is true before and after every step:

- Closed range: "if the target exists, it is in nums[lo..hi]". Loop \`while lo <= hi\`, then \`lo = mid + 1\` or \`hi = mid − 1\`.
- **Lower bound** (first index with nums[i] ≥ x): half-open range, "the answer is in [lo, hi]". Loop \`while lo < hi\`; if nums[mid] < x then \`lo = mid + 1\` else \`hi = mid\`. When the loop ends, lo == hi is the answer, possibly len(nums) meaning "after everything".
- **Upper bound** (first index with nums[i] > x): the same with \`<=\` in the test.

With lower and upper bounds you can answer: does x exist, how many copies of x, where to insert x, the first/last position, the floor and ceiling of x, and how many values fall in a range. Python's \`bisect.bisect_left\` / \`bisect_right\` are exactly lower and upper bound, and \`bisect.insort\` inserts keeping order.

Where it lives: database B-tree indexes, \`git bisect\` (finding the commit that introduced a bug), version lookup in package managers, and countless "find the threshold" tasks.`,
    `**Linear search** items ek-ek karke check karta hai: O(n), aur kisi bhi data par chalta hai. Jab data **sorted** ho, **binary search** kahin behtar hai: beech mein dekho; target chhota hai to wo sirf left aadhe mein ho sakta hai, warna right aadhe mein. Har kadam range aadhi karta hai, isliye 10⁹ items ke liye bhi sirf lagbhag 30 comparisons: **O(log n)**.

Binary search off-by-one bugs ke liye mashhoor hai, isliye ise ek **invariant** se likho, aisa vaakya jo har kadam se pehle aur baad sach ho:

- Band range: "agar target hai, to wo nums[lo..hi] mein hai". Loop \`while lo <= hi\`, phir \`lo = mid + 1\` ya \`hi = mid − 1\`.
- **Lower bound** (pehla index jahan nums[i] ≥ x): half-open range, "jawab [lo, hi] mein hai". Loop \`while lo < hi\`; agar nums[mid] < x to \`lo = mid + 1\` warna \`hi = mid\`. Loop khatam hone par lo == hi jawab hai, shaayad len(nums) matlab "sabke baad".
- **Upper bound** (pehla index jahan nums[i] > x): test mein \`<=\` ke saath wahi.

Lower aur upper bounds se ye jawab milte hain: kya x hai, x ki kitni copies, x kahan daalein, pehli/aakhri position, x ka floor aur ceiling, aur ek range mein kitni values. Python ke \`bisect.bisect_left\` / \`bisect_right\` bilkul lower aur upper bound hain, aur \`bisect.insort\` kram rakhte hue daalta hai.

Kahan rehta hai: database B-tree indexes, \`git bisect\` (bug laane wala commit dhoondhna), package managers mein version lookup, aur anginat "threshold dhoondho" kaam.`),

  h('Two templates', 'Do templates'),
  ex('Exact search and lower bound', 'Exact search aur lower bound', c`def binary_search(nums, target):
    lo, hi = 0, len(nums) - 1          # invariant: target, if present, is in nums[lo..hi]
    while lo <= hi:
        mid = (lo + hi) // 2
        if nums[mid] == target:
            return mid
        if nums[mid] < target:
            lo = mid + 1               # everything up to mid is too small
        else:
            hi = mid - 1               # everything from mid on is too big
    return -1

def lower_bound(nums, x):
    lo, hi = 0, len(nums)              # answer is in [lo, hi]; hi = len means "none"
    while lo < hi:
        mid = (lo + hi) // 2
        if nums[mid] < x:
            lo = mid + 1
        else:
            hi = mid                   # mid itself may be the answer
    return lo

a = [1, 3, 3, 3, 7, 9]
print(binary_search(a, 7), binary_search(a, 4))
print(lower_bound(a, 3), lower_bound(a, 4), lower_bound(a, 10))`,
    `- In the exact search the range [lo, hi] shrinks by at least one every step, and the loop ends with lo > hi when the target is absent.
- Lower bound keeps \`hi = mid\` (not mid − 1) because nums[mid] ≥ x might be the first such element. The loop always terminates because mid < hi, so either lo grows or hi shrinks.
- For [1, 3, 3, 3, 7, 9]: the first 3 is at index 1; 4 would be inserted at index 4; 10 goes after everything, index 6.`,
    `- Exact search mein range [lo, hi] har kadam kam se kam ek ghatti hai, aur target na ho to loop lo > hi par khatam hota hai.
- Lower bound \`hi = mid\` rakhta hai (mid − 1 nahi) kyunki nums[mid] ≥ x shaayad pehla aisa element ho. Loop hamesha khatam hota hai kyunki mid < hi, isliye ya to lo badhta hai ya hi ghatta hai.
- [1, 3, 3, 3, 7, 9] ke liye: pehla 3 index 1 par; 4 index 4 par daala jaayega; 10 sabke baad, index 6.`),
  ex('bisect does the bounds for you', 'bisect bounds khud deta hai', c`import bisect

a = [1, 3, 3, 3, 7, 9]
x = 3
left, right = bisect.bisect_left(a, x), bisect.bisect_right(a, x)
print(left, right, "count:", right - left)
print("values in [2, 8]:", bisect.bisect_right(a, 8) - bisect.bisect_left(a, 2))
bisect.insort(a, 5)
print(a)`,
    `- bisect_left is the lower bound and bisect_right the upper bound. Their difference is the number of copies of x: 3.
- The count of values in [lo, hi] is \`bisect_right(hi) − bisect_left(lo)\`: here 3, 3, 3, 7 → 4.
- \`insort\` finds the position in O(log n) but inserting into a list still shifts items, O(n).`,
    `- bisect_left lower bound hai aur bisect_right upper bound. Unka farak x ki copies ki ginti: 3.
- [lo, hi] mein values ki ginti \`bisect_right(hi) − bisect_left(lo)\` hai: yahan 3, 3, 3, 7 → 4.
- \`insort\` position O(log n) mein dhoondhta hai lekin list mein daalna phir bhi items khiskaata hai, O(n).`),
  tip(`Test every binary search on: an empty list, one element, the target smaller than everything, larger than everything, and many duplicates. These five cases catch nearly all off-by-one bugs.`,
    `Har binary search ko test karo: khaali list, ek element, target sabse chhota, sabse bada, aur bahut saare duplicates. Ye paanch cases lagbhag saare off-by-one bugs pakad lete hain.`),
  warn(`Binary search needs a **monotone** condition. On unsorted data it silently returns wrong answers; sorting first costs O(n log n), which only pays off if you search many times.`,
    `Binary search ko **monotone** condition chahiye. Unsorted data par ye chupchaap galat jawab deta hai; pehle sort karna O(n log n) leta hai, jo tabhi faayda deta hai jab bahut baar search karna ho.`),

  quiz(
    mcq('About how many comparisons does binary search need for 1,000,000 items?', '1,000,000 items ke liye binary search ko lagbhag kitne comparisons?', ['20', '1000', '500,000', '6'], 0, 'log₂(10⁶) ≈ 20.', 'log₂(10⁶) ≈ 20.'),
    mcq('In the lower-bound template, why `hi = mid` and not `hi = mid − 1`?', 'Lower-bound template mein `hi = mid − 1` ki jagah `hi = mid` kyun?', [['nums[mid] could itself be the first element ≥ x', 'nums[mid] khud pehla element ≥ x ho sakta hai'], ['To avoid an infinite loop', 'Infinite loop se bachne'], ['It is faster', 'Ye tez hai']], 0, 'Never throw away a possible answer.', 'Sambhav jawab kabhi mat phenko.'),
    mcq('How many copies of x are in a sorted list?', 'Sorted list mein x ki kitni copies hain?', ['bisect_right(a, x) − bisect_left(a, x)', 'bisect_left(a, x)', 'bisect_right(a, x)', 'len(a) − bisect_left(a, x)'], 0, 'Upper bound minus lower bound.', 'Upper bound minus lower bound.'),
    out('import bisect\na = [2, 4, 4, 8]\nprint(bisect.bisect_left(a, 4), bisect.bisect_right(a, 4), bisect.bisect_left(a, 5))', '1 3 3', 'Bounds of 4, and where 5 would go.', '4 ke bounds, aur 5 kahan jaayega.'),
    out('lo, hi, steps = 0, 99, 0\nwhile lo < hi:\n    mid = (lo + hi) // 2\n    lo = mid + 1\n    steps += 1\nprint(steps)', 6, 'Always moving right halves the range each time: about log₂(100) ≈ 6.6, here 6 steps.', 'Hamesha right jaana har baar range aadhi karta hai: lagbhag log₂(100) ≈ 6.6, yahan 6 kadam.'),
  ),

  h('Practice: core binary search', 'Practice: core binary search'),
  fn({ en: 'Linear search: return the first index of `target` in `nums`, or −1 (no `index`, no `in`).', hi: 'Linear search: `nums` mein `target` ka pehla index, ya −1 (`index` nahi, `in` nahi).', sig: 'linear_search(nums, target)', forbid: ['index', 'find'],
    sol: c`def linear_search(nums, target):
    for i, x in enumerate(nums):
        if x == target:
            return i
    return -1`, ref: c`def linear_search(nums, target):
    return nums.index(target) if target in nums else -1`, gen: '(rand_list(R, lo=0, hi=9), R.randint(0, 9))', ex: ['linear_search([4, 2, 7, 2], 2) == 1', 'linear_search([], 5) == -1'] }),
  fn({ en: 'Return the index of `target` in the sorted list of **distinct** numbers, or −1, in O(log n) (no `bisect`, no `index`).', hi: '**Alag** numbers ki sorted list mein `target` ka index, ya −1, O(log n) mein (`bisect` nahi, `index` nahi).', sig: 'binary_search(nums, target)', forbid: ['bisect', 'index'],
    sol: c`def binary_search(nums, target):
    lo, hi = 0, len(nums) - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        if nums[mid] == target:
            return mid
        if nums[mid] < target:
            lo = mid + 1
        else:
            hi = mid - 1
    return -1`, ref: c`def binary_search(nums, target):
    return nums.index(target) if target in nums else -1`, gen: '(sorted(R.sample(range(-20, 20), R.randint(0, 12))), R.randint(-21, 21))', ex: ['binary_search([-20, -15, -12, -11, -10, -5, 8, 10, 19], -15) == 1', 'binary_search([-17, -11, 2, 9, 11], -2) == -1'] }),
  fn({ en: 'Now the list is sorted in **falling** order (largest first), all values different. Return the index of `target` or −1 in O(log n). Which comparison has to be turned round?', hi: 'Ab list **ghatte** kram mein sorted hai (sabse bada pehle), sab values alag. `target` ka index ya −1, O(log n) mein. Kaunsa comparison ulta karna padega?', sig: 'search_falling(nums, target)',
    sol: c`def search_falling(nums, target):
    lo, hi = 0, len(nums) - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        if nums[mid] == target:
            return mid
        if nums[mid] > target:         # bigger numbers stand on the left: go right
            lo = mid + 1
        else:
            hi = mid - 1
    return -1`, ref: c`def search_falling(nums, target):
    return nums.index(target) if target in nums else -1`, gen: '(lambda a: (a, R.choice(a) if a and R.random() < .7 else R.randint(-20, 60)))(sorted(R.sample(range(-20, 60), R.randint(0, 15)), reverse=True))', ex: ['search_falling([9, 7, 4, 1], 4) == 2', 'search_falling([9, 7, 4, 1], 8) == -1'] }),
  fn({ en: 'Implement **lower bound** (like `bisect_left`): the first index i with nums[i] ≥ x in the sorted list (len(nums) if none). No `bisect`.', hi: '**Lower bound** banao (`bisect_left` jaisa): sorted list mein pehla index i jahan nums[i] ≥ x (koi na ho to len(nums)). `bisect` nahi.', sig: 'lower_bound(nums, x)', forbid: ['bisect'],
    sol: c`def lower_bound(nums, x):
    lo, hi = 0, len(nums)
    while lo < hi:
        mid = (lo + hi) // 2
        if nums[mid] < x:
            lo = mid + 1
        else:
            hi = mid
    return lo`, ref: c`import bisect

def lower_bound(nums, x):
    return bisect.bisect_left(nums, x)`, gen: `(${SORTED(0, 6, 12)}, R.randint(-1, 7))`, ex: ['lower_bound([1, 3, 3, 7], 3) == 1', 'lower_bound([1, 3, 3, 7], 8) == 4', 'lower_bound([], 5) == 0'] }),
  fn({ en: 'Implement **upper bound** (like `bisect_right`): the first index i with nums[i] > x (len(nums) if none). No `bisect`.', hi: '**Upper bound** banao (`bisect_right` jaisa): pehla index i jahan nums[i] > x (koi na ho to len(nums)). `bisect` nahi.', sig: 'upper_bound(nums, x)', forbid: ['bisect'],
    sol: c`def upper_bound(nums, x):
    lo, hi = 0, len(nums)
    while lo < hi:
        mid = (lo + hi) // 2
        if nums[mid] <= x:
            lo = mid + 1
        else:
            hi = mid
    return lo`, ref: c`import bisect

def upper_bound(nums, x):
    return bisect.bisect_right(nums, x)`, gen: `(${SORTED(0, 6, 12)}, R.randint(-1, 7))`, ex: ['upper_bound([1, 3, 3, 7], 3) == 3', 'upper_bound([1, 3, 3, 7], 0) == 0'] }),
  fn({ en: 'Return the index of `target` if present, otherwise the index where it would be inserted to keep the distinct sorted list sorted. O(log n).', hi: 'Agar `target` ho to uska index, warna wo index jahan daalne se alag sorted list sorted rahe. O(log n).', sig: 'search_insert(nums, target)', forbid: ['bisect', 'index'],
    sol: c`def search_insert(nums, target):
    lo, hi = 0, len(nums)
    while lo < hi:
        mid = (lo + hi) // 2
        if nums[mid] < target:
            lo = mid + 1
        else:
            hi = mid
    return lo`, ref: c`def search_insert(nums, target):
    return sum(1 for x in nums if x < target)`, gen: '(sorted(R.sample(range(0, 30), R.randint(0, 10))), R.randint(-1, 31))', ex: ['search_insert([0, 1, 10, 12, 18, 19, 20, 23, 24, 28], 30) == 10', 'search_insert([0, 2, 8, 12, 26, 29], 28) == 5'] }),
  fn({ en: 'Return [first, last] index of `target` in the sorted list, or [−1, −1], in O(log n) with two bound searches.', hi: 'Sorted list mein `target` ka [pehla, aakhri] index, ya [−1, −1], do bound searches se O(log n) mein.', sig: 'search_range(nums, target)', forbid: ['index'],
    sol: c`def search_range(nums, target):
    def bound(strict):
        lo, hi = 0, len(nums)
        while lo < hi:
            mid = (lo + hi) // 2
            if nums[mid] < target or (strict and nums[mid] == target):
                lo = mid + 1
            else:
                hi = mid
        return lo
    first = bound(False)
    if first == len(nums) or nums[first] != target:
        return [-1, -1]
    return [first, bound(True) - 1]`, ref: c`def search_range(nums, target):
    idx = [i for i, x in enumerate(nums) if x == target]
    return [idx[0], idx[-1]] if idx else [-1, -1]`, gen: `(${SORTED(0, 5, 12)}, R.randint(-1, 6))`, ex: ['search_range([2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 4], 4) == [7, 11]', 'search_range([0, 0, 1, 4, 5], 2) == [-1, -1]'] }),
  fn({ en: 'Return how many times `x` occurs in the sorted list, in O(log n) using `bisect`.', hi: 'Sorted list mein `x` kitni baar aata hai, `bisect` se O(log n) mein.', sig: 'count_occurrences(nums, x)', forbid: ['.count('],
    sol: c`import bisect

def count_occurrences(nums, x):
    return bisect.bisect_right(nums, x) - bisect.bisect_left(nums, x)`, ref: c`def count_occurrences(nums, x):
    return sum(1 for v in nums if v == x)`, gen: `(${SORTED(0, 5, 14)}, R.randint(-1, 6))`, ex: ['count_occurrences([1, 2, 2, 2, 3], 2) == 3', 'count_occurrences([1, 3], 2) == 0'] }),
  fn({ en: 'Return a tuple (floor, ceil) of x in the sorted list: floor = largest value ≤ x, ceil = smallest value ≥ x; use None when it doesn\'t exist.', hi: 'Sorted list mein x ka tuple (floor, ceil): floor = x se ≤ sabse badi value, ceil = x se ≥ sabse chhoti value; na ho to None.', sig: 'floor_ceil(nums, x)',
    sol: c`import bisect

def floor_ceil(nums, x):
    i = bisect.bisect_right(nums, x)       # nums[:i] are <= x
    j = bisect.bisect_left(nums, x)        # nums[j:] are >= x
    floor = nums[i - 1] if i else None
    ceil = nums[j] if j < len(nums) else None
    return floor, ceil`, ref: c`def floor_ceil(nums, x):
    lower = [v for v in nums if v <= x]
    upper = [v for v in nums if v >= x]
    return (max(lower) if lower else None, min(upper) if upper else None)`, gen: `(${SORTED(0, 20, 10)}, R.randint(-1, 21))`, ex: ['floor_ceil([1, 2, 8, 10, 10, 12, 19], 5) == (2, 8)', 'floor_ceil([1, 2, 8], 0) == (None, 1)', 'floor_ceil([1, 2, 8], 8) == (8, 8)'] }),
  fn({ en: 'A sorted list with very many repetitions but only few different values. Return `[(value, how often), …]` **without** looking at every element: from the first place of a value jump with a binary search to the place behind its last copy. O(d · log n) for d different values. (`bisect` is allowed.)', hi: 'Sorted list jisme bahut repetitions hain par alag values kam. `[(value, kitni baar), …]` return karo **bina** har element dekhe: ek value ki pehli jagah se binary search karke uski aakhri copy ke peeche koodo. d alag values ke liye O(d · log n). (`bisect` allowed.)', sig: 'value_blocks(nums)', one: true,
    sol: c`from bisect import bisect_right

def value_blocks(nums):
    out, i = [], 0
    while i < len(nums):
        end = bisect_right(nums, nums[i], i)         # search only behind i
        out.append((nums[i], end - i))
        i = end
    return out`, ref: c`def value_blocks(nums):
    from collections import Counter
    return sorted(Counter(nums).items())`, gen: 'sorted(rand_list(R, R.randint(0, 25), 1, 5))', ex: ['value_blocks([2, 2, 2, 5, 7, 7]) == [(2, 3), (5, 1), (7, 2)]', 'value_blocks([]) == []'] }),
  fn({ en: 'Return ⌊√x⌋ for x ≥ 0 by binary searching the largest k with k·k ≤ x (no `sqrt`, `isqrt` or `**`).', hi: 'x ≥ 0 ke liye ⌊√x⌋, aisa sabse bada k binary search se dhoondhkar jahan k·k ≤ x (`sqrt`, `isqrt` ya `**` nahi).', sig: 'my_sqrt(x)', one: true, forbid: ['sqrt', 'isqrt', '**', 'pow'],
    sol: c`def my_sqrt(x):
    lo, hi = 0, x
    while lo < hi:
        mid = (lo + hi + 1) // 2        # round up: we move lo = mid
        if mid * mid <= x:
            lo = mid
        else:
            hi = mid - 1
    return lo`, ref: c`import math

def my_sqrt(x):
    return math.isqrt(x)`, gen: 'R.randint(0, 10**R.randint(1, 12))', ex: ['my_sqrt(350013827032) == 591619', 'my_sqrt(822640686438) == 906995'] }),
  fn({ en: 'Return `True` if num ≥ 1 is a perfect square, using binary search (no `sqrt`).', hi: 'Agar num ≥ 1 perfect square ho to `True`, binary search se (`sqrt` nahi).', sig: 'is_perfect_square(num)', one: true, forbid: ['sqrt', 'isqrt', '**', 'pow'],
    sol: c`def is_perfect_square(num):
    lo, hi = 1, num
    while lo <= hi:
        mid = (lo + hi) // 2
        sq = mid * mid
        if sq == num:
            return True
        if sq < num:
            lo = mid + 1
        else:
            hi = mid - 1
    return False`, ref: c`import math

def is_perfect_square(num):
    return math.isqrt(num) ** 2 == num`, gen: 'R.choice([R.randint(1, 10**6), R.randint(1, 1000) ** 2])', ex: ['is_perfect_square(396686) is False', 'is_perfect_square(202500) is True'] }),
  fn({ en: 'Build a staircase where row k has k coins. With n coins, return the number of **complete** rows: the largest k with k(k + 1)/2 ≤ n, by binary search.', hi: 'Seedhi banao jisme row k mein k coins. n coins ke saath **poori** rows ki ginti: sabse bada k jahan k(k + 1)/2 ≤ n, binary search se.', sig: 'arrange_coins(n)', one: true,
    sol: c`def arrange_coins(n):
    lo, hi = 0, n
    while lo < hi:
        mid = (lo + hi + 1) // 2
        if mid * (mid + 1) // 2 <= n:
            lo = mid
        else:
            hi = mid - 1
    return lo`, ref: c`def arrange_coins(n):
    k = 0
    while (k + 1) * (k + 2) // 2 <= n:
        k += 1
    return k`, gen: 'R.randint(0, 5000)', ex: ['arrange_coins(4573) == 95', 'arrange_coins(3905) == 87'] }),
  fn({ en: 'A guessing game: the secret is `pick` in 1..n. Simulate the standard binary search (lo = 1, hi = n, mid = (lo + hi) // 2, compare mid with pick) and return how many guesses it makes until it guesses pick.', hi: 'Andaaza khel: secret `pick` 1..n mein hai. Standard binary search simulate karo (lo = 1, hi = n, mid = (lo + hi) // 2, mid ko pick se compare) aur batao pick andaaze tak kitne andaaze lage.', sig: 'guess_count(n, pick)',
    sol: c`def guess_count(n, pick):
    lo, hi, guesses = 1, n, 0
    while True:
        mid = (lo + hi) // 2
        guesses += 1
        if mid == pick:
            return guesses
        if mid < pick:
            lo = mid + 1
        else:
            hi = mid - 1`, gen: '(lambda n: (n, R.randint(1, n)))(R.randint(1, 1000))', ex: ['guess_count(724, 139) == 10', 'guess_count(434, 251) == 8'] }),
  fn({ en: 'Versions 1..n; every version from `bad` on is bad. Find the first bad version with the half-open search (lo = 1, hi = n; while lo < hi: mid = (lo + hi) // 2; if is_bad(mid): hi = mid else lo = mid + 1). Return a tuple (first_bad, number_of_is_bad_calls).', hi: 'Versions 1..n; `bad` se aage har version kharab hai. Half-open search se pehla kharab version dhoondho (lo = 1, hi = n; while lo < hi: mid = (lo + hi) // 2; agar is_bad(mid): hi = mid warna lo = mid + 1). Tuple (first_bad, is_bad_calls_ki_ginti) return karo.', sig: 'first_bad_version(n, bad)',
    sol: c`def first_bad_version(n, bad):
    calls = 0
    def is_bad(v):
        nonlocal calls
        calls += 1
        return v >= bad
    lo, hi = 1, n
    while lo < hi:
        mid = (lo + hi) // 2
        if is_bad(mid):
            hi = mid
        else:
            lo = mid + 1
    return lo, calls`, gen: '(lambda n: (n, R.randint(1, n)))(R.randint(1, 10**6))', ex: ['first_bad_version(812065, 378432) == (378432, 20)', 'first_bad_version(482103, 100285) == (100285, 19)'] }),
  fn({ en: '`letters` is sorted. Return the smallest letter strictly greater than `target`; if none, wrap around to letters[0].', hi: '`letters` sorted hai. `target` se strictly bada sabse chhota letter; na ho to ghoomkar letters[0].', sig: 'next_greatest_letter(letters, target)',
    sol: c`import bisect

def next_greatest_letter(letters, target):
    i = bisect.bisect_right(letters, target)
    return letters[i % len(letters)]`, ref: c`def next_greatest_letter(letters, target):
    bigger = [ch for ch in letters if ch > target]
    return min(bigger) if bigger else letters[0]`, gen: '(sorted(rand_str(R, R.randint(2, 8), "cfjxz")), R.choice("acfjkz"))', ex: ['next_greatest_letter([\'c\', \'c\', \'c\', \'f\', \'j\', \'x\', \'x\', \'z\'], \'f\') == \'j\'', 'next_greatest_letter([\'f\', \'f\', \'x\', \'x\'], \'c\') == \'f\''] }),
  fn({ en: 'For the sorted list, return max(number of negatives, number of positives) in O(log n) (zeros count as neither).', hi: 'Sorted list ke liye max(negatives ki ginti, positives ki ginti) O(log n) mein (zeros dono mein nahi).', sig: 'maximum_count(nums)', one: true,
    sol: c`import bisect

def maximum_count(nums):
    neg = bisect.bisect_left(nums, 0)
    pos = len(nums) - bisect.bisect_right(nums, 0)
    return max(neg, pos)`, ref: c`def maximum_count(nums):
    return max(sum(x < 0 for x in nums), sum(x > 0 for x in nums))`, gen: SORTED(-3, 3, 12), ex: ['maximum_count([-3, -3, -3, -2, -2, -1, -1, -1, 0, 1, 1, 2]) == 8', 'maximum_count([-3, -3, -1, -1, 0, 2, 2]) == 4'] }),
  fn({ en: 'Return `True` if `target` occurs more than len(nums) / 2 times in the sorted list. Find its first index i and check nums[i + n // 2] == target.', hi: 'Agar sorted list mein `target` len(nums) / 2 se zyada baar aaye to `True`. Uska pehla index i dhoondho aur check karo nums[i + n // 2] == target.', sig: 'is_majority_element(nums, target)',
    sol: c`import bisect

def is_majority_element(nums, target):
    i = bisect.bisect_left(nums, target)
    j = i + len(nums) // 2
    return j < len(nums) and nums[j] == target`, ref: c`def is_majority_element(nums, target):
    return nums.count(target) * 2 > len(nums)`, gen: `(${SORTED(1, 3, 10)} or [1], R.randint(1, 3))`, ex: ['is_majority_element([1, 1, 1, 2, 2, 2, 3, 3, 3, 3], 3) is False', 'is_majority_element([2, 2, 3, 3, 3, 3], 3) is True'] }),
  fn({ en: 'Count the elements x of arr1 such that no y in arr2 has |x − y| ≤ d. Sort arr2 and use bisect to check the range [x − d, x + d].', hi: 'arr1 ke wo elements x gino jinke liye arr2 mein koi y aisa na ho ki |x − y| ≤ d. arr2 sort karo aur range [x − d, x + d] bisect se check karo.', sig: 'find_the_distance_value(arr1, arr2, d)',
    sol: c`import bisect

def find_the_distance_value(arr1, arr2, d):
    b = sorted(arr2)
    count = 0
    for x in arr1:
        i = bisect.bisect_left(b, x - d)
        if i == len(b) or b[i] > x + d:     # nothing inside [x - d, x + d]
            count += 1
    return count`, ref: c`def find_the_distance_value(arr1, arr2, d):
    return sum(1 for x in arr1 if all(abs(x - y) > d for y in arr2))`, gen: '(rand_list(R, lo=-10, hi=10), rand_list(R, R.randint(1, 8), lo=-10, hi=10), R.randint(0, 4))', ex: ['find_the_distance_value([-1, -2, 6, 0, 1, 4], [-9, -10, 9, 10, -8], 0) == 6', 'find_the_distance_value([9, 8, -8], [-8, 0, 9], 0) == 1'] }),
  fn({ en: 'A spell s and a potion p succeed if s·p ≥ success. For each spell return how many potions succeed with it. Sort potions; the minimum needed strength is ceil(success / s).', hi: 'Spell s aur potion p tab safal jab s·p ≥ success. Har spell ke liye kitne potions uske saath safal hain. Potions sort karo; zaroori minimum strength ceil(success / s) hai.', sig: 'successful_pairs(spells, potions, success)',
    sol: c`import bisect

def successful_pairs(spells, potions, success):
    p = sorted(potions)
    out = []
    for s in spells:
        need = -(-success // s)             # ceil division
        out.append(len(p) - bisect.bisect_left(p, need))
    return out`, ref: c`def successful_pairs(spells, potions, success):
    return [sum(1 for q in potions if s * q >= success) for s in spells]`, gen: '(rand_list(R, R.randint(1, 6), lo=1, hi=10), rand_list(R, R.randint(1, 8), lo=1, hi=10), R.randint(1, 50))', big: '([R.randint(1, 10**5) for _ in range(10**5)], [R.randint(1, 10**5) for _ in range(10**5)], 10**7)', limit: 3, ex: ['successful_pairs([6, 10, 7, 8, 9, 5], [7], 30) == [1, 1, 1, 1, 1, 1]', 'successful_pairs([1, 2, 6], [4], 4) == [1, 1, 1]'] }),
  fn({ en: 'Count pairs i < j with lower ≤ nums[i] + nums[j] ≤ upper. Sort, then for each i count partners after i in [lower − nums[i], upper − nums[i]] with bisect: O(n log n).', hi: 'i < j wale jode gino jahan lower ≤ nums[i] + nums[j] ≤ upper. Sort karo, phir har i ke liye i ke baad [lower − nums[i], upper − nums[i]] mein partners bisect se gino: O(n log n).', sig: 'count_fair_pairs(nums, lower, upper)',
    sol: c`import bisect

def count_fair_pairs(nums, lower, upper):
    a = sorted(nums)
    total = 0
    for i, x in enumerate(a):
        lo = bisect.bisect_left(a, lower - x, i + 1)
        hi = bisect.bisect_right(a, upper - x, i + 1)
        total += hi - lo
    return total`, ref: c`def count_fair_pairs(nums, lower, upper):
    return sum(1 for i in range(len(nums)) for j in range(i + 1, len(nums)) if lower <= nums[i] + nums[j] <= upper)`, gen: '(rand_list(R, lo=-5, hi=5), *sorted((R.randint(-6, 6), R.randint(-6, 6))))', big: '([R.randint(-10**9, 10**9) for _ in range(10**5)], -10**8, 10**8)', limit: 3, ex: ['count_fair_pairs([-2, -5, 3, -5, -1, 4, -2, -5, -2, 3], -1, 2) == 14', 'count_fair_pairs([-5, 5, -3, -3, -4], 3, 5) == 0'] }),
  fn({ en: '`arr` is strictly increasing positive integers. Return the k-th positive integer missing from it. Before index i, arr[i] − (i + 1) numbers are missing: binary search the first index where that count reaches k.', hi: '`arr` strictly badhte positive integers hain. Usme se gaayab k-va positive integer return karo. Index i se pehle arr[i] − (i + 1) numbers gaayab hain: pehla index binary search karo jahan ye ginti k tak pahunche.', sig: 'find_kth_positive(arr, k)',
    sol: c`def find_kth_positive(arr, k):
    lo, hi = 0, len(arr)
    while lo < hi:
        mid = (lo + hi) // 2
        if arr[mid] - (mid + 1) < k:
            lo = mid + 1
        else:
            hi = mid
    return lo + k                  # lo numbers of arr are below the answer`, ref: c`def find_kth_positive(arr, k):
    have = set(arr)
    x = 0
    while k:
        x += 1
        if x not in have:
            k -= 1
    return x`, gen: '(sorted(R.sample(range(1, 30), R.randint(1, 10))), R.randint(1, 15))', ex: ['find_kth_positive([7, 13, 15, 17, 19, 20, 21, 22, 23, 27], 10) == 11', 'find_kth_positive([13, 14, 23, 26, 28], 14) == 16'] }),
  fn({ en: 'Each row is sorted and each row starts after the previous row ends. Return `True` if `target` is in the matrix, using one binary search over the flattened index 0..R·C − 1 (row = k // C, col = k % C).', hi: 'Har row sorted hai aur har row pichhli ke khatam hone ke baad shuru hoti hai. Agar `target` matrix mein ho to `True`, flatten kiye index 0..R·C − 1 par ek binary search se (row = k // C, col = k % C).', sig: 'search_matrix(matrix, target)',
    sol: c`def search_matrix(matrix, target):
    R, C = len(matrix), len(matrix[0])
    lo, hi = 0, R * C - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        v = matrix[mid // C][mid % C]
        if v == target:
            return True
        if v < target:
            lo = mid + 1
        else:
            hi = mid - 1
    return False`, ref: c`def search_matrix(matrix, target):
    return any(target in row for row in matrix)`, gen: '(lambda r, c: ((lambda vals: [vals[i * c:(i + 1) * c] for i in range(r)])(sorted(R.sample(range(60), r * c))), R.randint(0, 60)))(R.randint(1, 4), R.randint(1, 4))', ex: ['search_matrix([[1, 6], [8, 23], [30, 33], [38, 52]], 24) is False', 'search_matrix([[0, 26, 46, 57]], 46) is True'] }),
  fn({ en: 'Return the k elements of the sorted list closest to x (ties: the smaller element), in ascending order. Binary search the left edge of the window: compare x − arr[mid] with arr[mid + k] − x.', hi: 'Sorted list ke x ke sabse paas ke k elements (barabari: chhota element), badhte kram mein. Window ka left kinara binary search karo: x − arr[mid] ko arr[mid + k] − x se compare karo.', sig: 'find_closest_elements(arr, k, x)',
    sol: c`def find_closest_elements(arr, k, x):
    lo, hi = 0, len(arr) - k
    while lo < hi:
        mid = (lo + hi) // 2
        if x - arr[mid] > arr[mid + k] - x:
            lo = mid + 1           # arr[mid] is farther than arr[mid + k]: move right
        else:
            hi = mid
    return arr[lo:lo + k]`, ref: c`def find_closest_elements(arr, k, x):
    return sorted(sorted(arr, key=lambda v: (abs(v - x), v))[:k])`, gen: '(lambda a: (a, R.randint(1, len(a)), R.randint(-3, 23)))(sorted(rand_list(R, R.randint(1, 10), lo=0, hi=20)))', ex: ['find_closest_elements([2, 7, 7, 8, 9, 11, 12, 13, 14, 20], 1, 20) == [20]', 'find_closest_elements([8, 11, 13, 13], 1, 14) == [13]'] }),
  fn({ en: 'f(s) = the count of the smallest letter in s. For each query q return how many words w have f(q) < f(w). Sort the f(w) values and use bisect.', hi: 'f(s) = s ke sabse chhote letter ki ginti. Har query q ke liye kitne words w ke liye f(q) < f(w). f(w) values sort karke bisect use karo.', sig: 'num_smaller_by_frequency(queries, words)',
    sol: c`import bisect

def num_smaller_by_frequency(queries, words):
    f = lambda s: s.count(min(s))
    fw = sorted(f(w) for w in words)
    return [len(fw) - bisect.bisect_right(fw, f(q)) for q in queries]`, ref: c`def num_smaller_by_frequency(queries, words):
    f = lambda s: s.count(min(s))
    return [sum(1 for w in words if f(q) < f(w)) for q in queries]`, gen: '([rand_str(R, R.randint(1, 6), "abc") for _ in range(R.randint(1, 4))], [rand_str(R, R.randint(1, 6), "abc") for _ in range(R.randint(1, 6))])', ex: ['num_smaller_by_frequency([\'bbca\', \'b\'], [\'bcbcab\', \'b\', \'baaccc\']) == [1, 1]', 'num_smaller_by_frequency([\'c\'], [\'a\', \'cac\', \'b\']) == [0]'] }),
  fn({ en: '**Exponential search** for a sorted list that may be huge: double i = 1, 2, 4, … until nums[i] ≥ x or i passes the end, then binary search inside [i // 2, min(i, n − 1)]. Return the index of x or −1 (distinct values).', hi: 'Bahut badi ho sakne wali sorted list ke liye **exponential search**: i = 1, 2, 4, … dugna karo jab tak nums[i] ≥ x na ho ya i aakhir paar na kare, phir [i // 2, min(i, n − 1)] ke andar binary search. x ka index ya −1 (alag values).', sig: 'exponential_search(nums, x)', forbid: ['bisect', 'index'],
    sol: c`def exponential_search(nums, x):
    n = len(nums)
    if n == 0:
        return -1
    if nums[0] == x:
        return 0
    i = 1
    while i < n and nums[i] < x:
        i *= 2
    lo, hi = i // 2, min(i, n - 1)
    while lo <= hi:
        mid = (lo + hi) // 2
        if nums[mid] == x:
            return mid
        if nums[mid] < x:
            lo = mid + 1
        else:
            hi = mid - 1
    return -1`, ref: c`def exponential_search(nums, x):
    return nums.index(x) if x in nums else -1`, gen: '(sorted(R.sample(range(0, 60), R.randint(0, 20))), R.randint(-1, 61))', ex: ['exponential_search([2, 3, 4, 10, 40], 10) == 3', 'exponential_search([1], 2) == -1'] }),
  cls({ name: 'RangeFreqQuery', en: '`RangeFreqQuery(arr)`; `query(left, right, value)` returns how many times value occurs in arr[left..right]. Store the sorted positions of each value and use two bisects per query.', hi: '`RangeFreqQuery(arr)`; `query(left, right, value)` batae value arr[left..right] mein kitni baar hai. Har value ki sorted positions rakho aur har query par do bisects.',
    starter: c`class RangeFreqQuery:
    def __init__(self, arr):
        pass

    def query(self, left, right, value):
        pass
`,
    sol: c`import bisect
from collections import defaultdict

class RangeFreqQuery:
    def __init__(self, arr):
        self.pos = defaultdict(list)
        for i, v in enumerate(arr):
            self.pos[v].append(i)          # appended in increasing order

    def query(self, left, right, value):
        p = self.pos.get(value, [])
        return bisect.bisect_right(p, right) - bisect.bisect_left(p, left)`,
    ref: c`class RangeFreqQuery:
    def __init__(self, arr):
        self.arr = arr

    def query(self, left, right, value):
        return self.arr[left:right + 1].count(value)`,
    ops: '[[([3, 2, 2, 1, 1, 1, 4, 3, 3],), (\'query\', 3, 7, 3), (\'query\', 6, 7, 4), (\'query\', 4, 8, 1), (\'query\', 3, 5, 2), (\'query\', 0, 2, 3), (\'query\', 2, 2, 4)]]', gen: '(lambda a: [(a,)] + [("query", *sorted((R.randrange(len(a)), R.randrange(len(a)))), R.randint(1, 4)) for _ in range(R.randint(1, 8))])(rand_list(R, R.randint(1, 12), lo=1, hi=4))', n: 30 }),
  cls({ name: 'TopVotedCandidate', en: '`TopVotedCandidate(persons, times)`: votes[i] for persons[i] is cast at times[i] (increasing). `q(t)` returns the leader at time t (ties go to the most recent vote). Precompute the leader after each vote, then binary search the last vote with time ≤ t.', hi: '`TopVotedCandidate(persons, times)`: persons[i] ko vote times[i] par diya gaya (badhta). `q(t)` samay t par aage chal raha candidate de (barabari mein sabse taaza vote wala). Har vote ke baad leader pehle se nikaalo, phir time ≤ t wala aakhri vote binary search karo.',
    starter: c`class TopVotedCandidate:
    def __init__(self, persons, times):
        pass

    def q(self, t):
        pass
`,
    sol: c`import bisect

class TopVotedCandidate:
    def __init__(self, persons, times):
        self.times = times
        self.leaders = []
        count, leader = {}, None
        for p in persons:
            count[p] = count.get(p, 0) + 1
            if leader is None or count[p] >= count[leader]:
                leader = p
            self.leaders.append(leader)

    def q(self, t):
        i = bisect.bisect_right(self.times, t) - 1
        return self.leaders[i]`,
    ref: c`class TopVotedCandidate:
    def __init__(self, persons, times):
        self.p, self.t = persons, times

    def q(self, t):
        count, leader = {}, None
        for p, when in zip(self.p, self.t):
            if when > t:
                break
            count[p] = count.get(p, 0) + 1
            if leader is None or count[p] >= count[leader]:
                leader = p
        return leader`,
    ops: '[[([2, 1, 1, 2, 1, 1, 2], [0, 4, 10, 18, 19, 37, 38]), (\'q\', 3), (\'q\', 18), (\'q\', 27), (\'q\', 4), (\'q\', 11), (\'q\', 13)]]', gen: '(lambda n: (lambda ts: [([R.randint(0, 2) for _ in range(n)], ts)] + [("q", R.randint(ts[0], ts[-1] + 5)) for _ in range(R.randint(1, 6))])(sorted(R.sample(range(0, 40), n))))(R.randint(1, 8))', n: 30 }),
);
