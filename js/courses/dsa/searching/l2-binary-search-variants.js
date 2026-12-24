// DSA › Searching › 2. Binary search beyond sorted arrays: rotations, peaks, two arrays. Original lesson.
import { c, p, h, tip, warn, ex, show, quiz, mcq, out, fn, cls, lesson } from '../kit.js';

const ROT = (nmax) => `(lambda a: (lambda k: a[k:] + a[:k])(R.randint(0, max(0, len(a) - 1))))(sorted(R.sample(range(0, 40), R.randint(1, ${nmax}))))`;

export default lesson('binary-search-variants', 'Binary search variants: rotated arrays, peaks and two sorted lists', 'Binary search variants: rotated arrays, peaks aur do sorted lists',
  p(`Binary search does not really need a sorted array. It needs a **yes/no question about the middle that tells you which half to keep**. Some important variants:

- **Rotated sorted array** ([4, 5, 6, 7, 0, 1, 2]): at least one half around mid is always sorted. Check whether the target lies inside that sorted half; if yes keep it, otherwise keep the other half. The minimum is found by comparing nums[mid] with nums[hi].
- **Peaks**: if nums[mid] < nums[mid + 1], a peak exists to the right (the values climb and must come down or hit the end); otherwise one exists at mid or to the left. This finds *some* peak in O(log n) without sorting.
- **Mountains / bitonic arrays**: find the peak, then binary search each side (ascending on the left, descending on the right).
- **Pairs of indices**: in a sorted array where every value appears twice except one, look at the pair containing mid: before the single element, pairs start at even indices; after it, at odd ones.
- **Two sorted lists** (median, k-th smallest): binary search how many elements to take from the first list; the partition is right when the left parts are all ≤ the right parts. O(log min(m, n)).
- **Ternary search** on a unimodal function (goes up then down): compare two inner points and drop a third each time.

The pattern is always: define the predicate, prove which side can be discarded, then make sure the loop shrinks every step.`,
    `Binary search ko asal mein sorted array nahi chahiye. Use **beech ke baare mein haan/na sawaal chahiye jo bataaye kaunsa aadha rakhein**. Kuch zaroori variants:

- **Rotated sorted array** ([4, 5, 6, 7, 0, 1, 2]): mid ke aas-paas kam se kam ek aadha hamesha sorted hota hai. Check karo target us sorted aadhe ke andar hai ya nahi; hai to use rakho, warna doosra aadha. Minimum nums[mid] ko nums[hi] se compare karke milta hai.
- **Peaks**: agar nums[mid] < nums[mid + 1], to right mein peak hai (values chadh rahi hain aur unhe neeche aana hoga ya aakhir aayega); warna mid par ya left mein hai. Isse bina sort kiye O(log n) mein *koi* peak milta hai.
- **Mountains / bitonic arrays**: peak dhoondho, phir har taraf binary search (left par badhta, right par ghatta).
- **Indices ke jode**: sorted array jisme ek ke alawa har value do baar hai, mid wali jodi dekho: akele element se pehle jode even indices par shuru hote hain; uske baad odd par.
- **Do sorted lists** (median, k-va sabse chhota): pehli list se kitne elements lene hain ye binary search karo; partition tab sahi hai jab left hisse saare right hisson se ≤ hon. O(log min(m, n)).
- Unimodal function (upar phir neeche) par **ternary search**: do andar ke points compare karo aur har baar ek tihaayi phenko.

Pattern hamesha same: predicate define karo, saabit karo kaunsi taraf phenki ja sakti hai, phir pakka karo ki loop har kadam chhota ho.`),

  h('Searching a rotated array', 'Rotated array mein search'),
  ex('Which half is sorted?', 'Kaunsa aadha sorted hai?', c`def search_rotated(nums, target):
    lo, hi = 0, len(nums) - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        if nums[mid] == target:
            return mid
        if nums[lo] <= nums[mid]:                     # left half nums[lo..mid] is sorted
            if nums[lo] <= target < nums[mid]:
                hi = mid - 1
            else:
                lo = mid + 1
        else:                                         # right half nums[mid..hi] is sorted
            if nums[mid] < target <= nums[hi]:
                lo = mid + 1
            else:
                hi = mid - 1
    return -1

print(search_rotated([4, 5, 6, 7, 0, 1, 2], 0), search_rotated([4, 5, 6, 7, 0, 1, 2], 3))`,
    `- A rotation creates one "drop". Wherever mid lands, the drop is on at most one side, so the other side is sorted, and for a sorted range a simple bounds check tells whether the target can be there.
- If the target is in the sorted half we keep it; otherwise it can only be in the other half. Still O(log n) with distinct values.`,
    `- Rotation ek "giraavat" banata hai. mid jahan bhi gire, giraavat zyada se zyada ek taraf hoti hai, isliye doosri taraf sorted hai, aur sorted range ke liye saada bounds check batata hai target wahan ho sakta hai ya nahi.
- Target sorted aadhe mein ho to use rakhte hain; warna wo sirf doosre aadhe mein ho sakta hai. Alag values ke saath ab bhi O(log n).`),
  ex('Finding a peak without sorting', 'Bina sort kiye peak dhoondhna', c`def find_peak(nums):
    lo, hi = 0, len(nums) - 1
    while lo < hi:
        mid = (lo + hi) // 2
        if nums[mid] < nums[mid + 1]:
            lo = mid + 1          # climbing: a peak is to the right
        else:
            hi = mid              # descending (or flat top): a peak is at mid or left
    return lo

print(find_peak([1, 2, 3, 1]), find_peak([1, 2, 1, 3, 5, 6, 4]))`,
    `- Treat everything outside the array as −∞. If nums[mid] < nums[mid + 1], walking right keeps climbing until it comes down or hits the end; either way there is a peak on the right.
- The second example has peaks at index 1 and 5; this loop finds 5. Any peak is a valid answer.`,
    `- Array ke bahar sab −∞ maano. Agar nums[mid] < nums[mid + 1], right chalne par chadhaai tab tak hai jab tak utaar na aaye ya aakhir na aaye; dono haalat mein right mein peak hai.
- Doosre udaharan mein peaks index 1 aur 5 par hain; ye loop 5 dhoondhta hai. Koi bhi peak sahi jawab hai.`),
  tip(`When duplicates are allowed in a rotated array, nums[lo] == nums[mid] == nums[hi] gives no information; shrink both ends by one. The worst case becomes O(n), which is unavoidable.`,
    `Rotated array mein duplicates hon to nums[lo] == nums[mid] == nums[hi] koi jaankari nahi deta; dono sire ek-ek ghatao. Worst case O(n) ho jaata hai, jo taala nahi ja sakta.`),
  warn(`For "find minimum in a rotated array", compare nums[mid] with nums[hi], not nums[lo]: comparing with nums[lo] can't tell "not rotated" apart from "minimum to the right".`,
    `"Rotated array mein minimum" ke liye nums[mid] ko nums[hi] se compare karo, nums[lo] se nahi: nums[lo] se compare karna "rotate nahi hua" ko "minimum right mein" se alag nahi kar sakta.`),

  quiz(
    mcq('In a rotated sorted array with distinct values, around any mid…', 'Alag values wale rotated sorted array mein kisi bhi mid ke aas-paas…', [['at least one half is sorted', 'kam se kam ek aadha sorted hai'], ['both halves are sorted', 'dono aadhe sorted hain'], ['no half is sorted', 'koi aadha sorted nahi']], 0, 'The single drop lies on one side.', 'Akeli giraavat ek taraf hoti hai.'),
    mcq('nums[mid] < nums[mid + 1]. Where is a peak guaranteed?', 'nums[mid] < nums[mid + 1]. Peak kahan pakka hai?', [['In mid + 1 .. end', 'mid + 1 .. end mein'], ['In 0 .. mid', '0 .. mid mein'], ['Exactly at mid', 'Bilkul mid par']], 0, 'The climb must end somewhere to the right.', 'Chadhaai right mein kahin khatam hogi.'),
    mcq('Median of two sorted lists of sizes m and n can be found in…', 'Sizes m aur n ki do sorted lists ka median kitne mein?', ['O(log min(m, n))', 'O(m + n)', 'O(m·n)', 'O(1)'], 0, 'Binary search the partition of the shorter list.', 'Chhoti list ka partition binary search karo.'),
    out('a = [4, 5, 6, 7, 0, 1, 2]\nlo, hi = 0, len(a) - 1\nwhile lo < hi:\n    mid = (lo + hi) // 2\n    if a[mid] > a[hi]:\n        lo = mid + 1\n    else:\n        hi = mid\nprint(lo, a[lo])', '4 0', 'Index of the minimum = number of rotations.', 'Minimum ka index = rotations ki ginti.'),
  ),

  h('Practice: rotated and mountain arrays', 'Practice: rotated aur mountain arrays'),
  fn({ en: 'Search `target` in a rotated sorted list of distinct numbers in O(log n). Return its index or −1.', hi: 'Alag numbers ki rotated sorted list mein `target` O(log n) mein dhoondho. Index ya −1 return karo.', sig: 'search_rotated(nums, target)', forbid: ['index', 'in nums'],
    sol: c`def search_rotated(nums, target):
    lo, hi = 0, len(nums) - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        if nums[mid] == target:
            return mid
        if nums[lo] <= nums[mid]:
            if nums[lo] <= target < nums[mid]:
                hi = mid - 1
            else:
                lo = mid + 1
        else:
            if nums[mid] < target <= nums[hi]:
                lo = mid + 1
            else:
                hi = mid - 1
    return -1`, ref: c`def search_rotated(nums, target):
    return nums.index(target) if target in nums else -1`, gen: `(${ROT(12)}, R.randint(-1, 41))`, ex: ['search_rotated([13, 16, 26, 33, 34, 35, 36, 39, 2, 5, 6], 34) == 4', 'search_rotated([30, 31, 38, 18, 22], 26) == -1'] }),
  fn({ en: 'Like above but values may repeat. Return `True` if `target` is present. When nums[lo] == nums[mid] == nums[hi], shrink both ends.', hi: 'Upar jaisa lekin values dohra sakti hain. `target` ho to `True`. Jab nums[lo] == nums[mid] == nums[hi], dono sire ghatao.', sig: 'search_rotated_dup(nums, target)', forbid: ['index', 'in nums', '.count('],
    sol: c`def search_rotated_dup(nums, target):
    lo, hi = 0, len(nums) - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        if nums[mid] == target:
            return True
        if nums[lo] == nums[mid] == nums[hi]:
            lo += 1
            hi -= 1
        elif nums[lo] <= nums[mid]:
            if nums[lo] <= target < nums[mid]:
                hi = mid - 1
            else:
                lo = mid + 1
        else:
            if nums[mid] < target <= nums[hi]:
                lo = mid + 1
            else:
                hi = mid - 1
    return False`, ref: c`def search_rotated_dup(nums, target):
    return target in nums`, gen: '((lambda a: (lambda k: a[k:] + a[:k])(R.randint(0, len(a) - 1)))(sorted(rand_list(R, R.randint(1, 12), lo=0, hi=5))), R.randint(-1, 6))', ex: ['search_rotated_dup([1, 1, 1, 1, 2, 2, 3, 3, 4, 0, 0, 1], 6) is False', 'search_rotated_dup([3, 3, 5, 0, 2, 3], 2) is True'] }),
  fn({ en: 'Return the minimum of a rotated sorted list of distinct numbers in O(log n) (no `min`).', hi: 'Alag numbers ki rotated sorted list ka minimum O(log n) mein (`min` nahi).', sig: 'find_min_rotated(nums)', one: true, forbid: ['min', 'sorted', 'sort'],
    sol: c`def find_min_rotated(nums):
    lo, hi = 0, len(nums) - 1
    while lo < hi:
        mid = (lo + hi) // 2
        if nums[mid] > nums[hi]:
            lo = mid + 1           # the drop is to the right of mid
        else:
            hi = mid
    return nums[lo]`, ref: c`def find_min_rotated(nums):
    return min(nums)`, gen: ROT(14), ex: ['find_min_rotated([34, 37, 38, 20, 21, 25, 26, 29, 30, 32, 33]) == 20', 'find_min_rotated([19, 21, 25, 30, 32, 37]) == 19'] }),
  fn({ en: 'Return the minimum of a rotated sorted list that may contain duplicates. When nums[mid] == nums[hi], drop hi by one.', hi: 'Duplicates wali rotated sorted list ka minimum. Jab nums[mid] == nums[hi], hi ek ghatao.', sig: 'find_min_rotated_dup(nums)', one: true, forbid: ['min', 'sorted', 'sort'],
    sol: c`def find_min_rotated_dup(nums):
    lo, hi = 0, len(nums) - 1
    while lo < hi:
        mid = (lo + hi) // 2
        if nums[mid] > nums[hi]:
            lo = mid + 1
        elif nums[mid] < nums[hi]:
            hi = mid
        else:
            hi -= 1                # can't tell; safely discard one copy
    return nums[lo]`, ref: c`def find_min_rotated_dup(nums):
    return min(nums)`, gen: '(lambda a: (lambda k: a[k:] + a[:k])(R.randint(0, len(a) - 1)))(sorted(rand_list(R, R.randint(1, 12), lo=0, hi=4)))', ex: ['find_min_rotated_dup([1, 1, 2, 2, 2, 3, 3, 4, 4, 4, 4, 1]) == 1', 'find_min_rotated_dup([0, 0, 0, 1, 1, 3, 4, 4]) == 0'] }),
  fn({ en: 'A sorted list of distinct numbers was rotated right k times (0 ≤ k < n). Return k (the index of the minimum) in O(log n).', hi: 'Alag numbers ki sorted list ko k baar right rotate kiya gaya (0 ≤ k < n). k (minimum ka index) O(log n) mein return karo.', sig: 'rotation_count(nums)', one: true, forbid: ['min', 'index'],
    sol: c`def rotation_count(nums):
    lo, hi = 0, len(nums) - 1
    while lo < hi:
        mid = (lo + hi) // 2
        if nums[mid] > nums[hi]:
            lo = mid + 1
        else:
            hi = mid
    return lo`, ref: c`def rotation_count(nums):
    return nums.index(min(nums))`, gen: ROT(14), ex: ['rotation_count([15, 18, 2, 3, 6, 12]) == 2', 'rotation_count([7, 9, 11, 12, 5]) == 4', 'rotation_count([1, 2, 3]) == 0'] }),
  fn({ en: 'Return the index of **any** peak (strictly greater than its neighbours; outside the list counts as −∞). Adjacent values differ. O(log n).', hi: '**Kisi bhi** peak ka index (apne padosiyon se strictly bada; list ke bahar −∞). Padosi values alag hain. O(log n).', sig: 'find_peak_element(nums)', one: true,
    mode: 'lambda g, w, a: isinstance(g, int) and 0 <= g < len(a[0]) and (g == 0 or a[0][g] > a[0][g - 1]) and (g == len(a[0]) - 1 or a[0][g] > a[0][g + 1])',
    sol: c`def find_peak_element(nums):
    lo, hi = 0, len(nums) - 1
    while lo < hi:
        mid = (lo + hi) // 2
        if nums[mid] < nums[mid + 1]:
            lo = mid + 1
        else:
            hi = mid
    return lo`, gen: '(lambda n: (lambda f: f(f, [R.randint(0, 9)], n))(lambda f, a, k: a if k == 0 else f(f, a + [R.choice([v for v in range(10) if v != a[-1]])], k - 1)))(R.randint(0, 10))', cases: '[[9, 0, 8, 2, 5, 3, 9, 0, 1, 2, 3], [3, 0, 2, 9, 2, 6, 9, 7]]' }),
  fn({ en: 'The list strictly increases then strictly decreases. Return the index of the peak in O(log n).', hi: 'List strictly badhti phir strictly ghatti hai. Peak ka index O(log n) mein.', sig: 'peak_index_in_mountain(arr)', one: true, forbid: ['max', 'index'],
    sol: c`def peak_index_in_mountain(arr):
    lo, hi = 0, len(arr) - 1
    while lo < hi:
        mid = (lo + hi) // 2
        if arr[mid] < arr[mid + 1]:
            lo = mid + 1
        else:
            hi = mid
    return lo`, ref: c`def peak_index_in_mountain(arr):
    return arr.index(max(arr))`, gen: '(lambda up: up + sorted(R.sample(range(0, up[-1]), R.randint(1, min(5, up[-1]))))[::-1])(sorted(R.sample(range(5, 40), R.randint(2, 7))))', ex: ['peak_index_in_mountain([8, 9, 10, 15, 28, 33, 34, 33, 16, 11, 10, 7]) == 6', 'peak_index_in_mountain([9, 19, 35, 37, 15, 7, 6]) == 3'] }),
  fn({ en: 'Return the **smallest** index i with arr[i] == target in a mountain list, or −1, using three binary searches: the peak, the ascending left side, then the descending right side.', hi: 'Mountain list mein **sabse chhota** index i jahan arr[i] == target, ya −1, teen binary searches se: peak, badhta left hissa, phir ghatta right hissa.', sig: 'find_in_mountain(arr, target)', forbid: ['index', 'in arr'],
    sol: c`def find_in_mountain(arr, target):
    lo, hi = 0, len(arr) - 1
    while lo < hi:                         # 1. the peak
        mid = (lo + hi) // 2
        if arr[mid] < arr[mid + 1]:
            lo = mid + 1
        else:
            hi = mid
    peak = lo
    lo, hi = 0, peak                       # 2. ascending part
    while lo <= hi:
        mid = (lo + hi) // 2
        if arr[mid] == target:
            return mid
        if arr[mid] < target:
            lo = mid + 1
        else:
            hi = mid - 1
    lo, hi = peak + 1, len(arr) - 1        # 3. descending part
    while lo <= hi:
        mid = (lo + hi) // 2
        if arr[mid] == target:
            return mid
        if arr[mid] > target:
            lo = mid + 1
        else:
            hi = mid - 1
    return -1`, ref: c`def find_in_mountain(arr, target):
    return arr.index(target) if target in arr else -1`, gen: '(lambda a: (a, R.choice(a + [99])))((lambda up: up + sorted(R.sample(range(0, up[-1]), R.randint(1, min(5, up[-1]))))[::-1])(sorted(R.sample(range(5, 40), R.randint(2, 7)))))', ex: ['find_in_mountain([7, 18, 19, 30, 31, 33, 35, 31, 16, 9, 1], 19) == 2', 'find_in_mountain([9, 11, 21, 11, 9, 0], 11) == 1'] }),
  fn({ en: 'A bitonic list strictly increases then strictly decreases (either part may be empty). Return its maximum in O(log n) (no `max`).', hi: 'Bitonic list strictly badhti phir strictly ghatti hai (koi bhi hissa khaali ho sakta hai). Uska maximum O(log n) mein (`max` nahi).', sig: 'bitonic_max(nums)', one: true, forbid: ['max', 'sorted', 'sort'],
    sol: c`def bitonic_max(nums):
    lo, hi = 0, len(nums) - 1
    while lo < hi:
        mid = (lo + hi) // 2
        if nums[mid] < nums[mid + 1]:
            lo = mid + 1
        else:
            hi = mid
    return nums[lo]`, ref: c`def bitonic_max(nums):
    return max(nums)`, gen: 'R.choice([sorted(R.sample(range(30), R.randint(1, 8))), sorted(R.sample(range(30), R.randint(1, 8)), reverse=True), (lambda up: up + [v for v in sorted(R.sample(range(30), 5), reverse=True) if v < up[-1]])(sorted(R.sample(range(30), R.randint(1, 6))))])', ex: ['bitonic_max([1, 3, 8, 12, 4, 2]) == 12', 'bitonic_max([5, 4, 3]) == 5'] }),
  fn({ en: 'Search `x` in a **nearly sorted** list of distinct numbers, where each element is at most one position away from where it would be in sorted order. Check mid − 1, mid, mid + 1, then move by 2. Return the index or −1.', hi: 'Alag numbers ki **lagbhag sorted** list mein `x` dhoondho, jahan har element sorted kram ki apni jagah se zyada se zyada ek position door hai. mid − 1, mid, mid + 1 check karo, phir 2 se khiskaao. Index ya −1.', sig: 'search_nearly_sorted(nums, x)', forbid: ['index', 'in nums'],
    sol: c`def search_nearly_sorted(nums, x):
    lo, hi = 0, len(nums) - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        for k in (mid, mid - 1, mid + 1):
            if lo <= k <= hi and nums[k] == x:
                return k
        if nums[mid] < x:
            lo = mid + 2
        else:
            hi = mid - 2
    return -1`, ref: c`def search_nearly_sorted(nums, x):
    return nums.index(x) if x in nums else -1`, gen: '(lambda a: ((lambda f: f(f, a[:], 0))(lambda f, b, i: b if i >= len(b) - 1 else (f(f, b[:i] + [b[i + 1], b[i]] + b[i + 2:], i + 2) if R.random() < 0.5 else f(f, b, i + 1))), R.choice(a + [99])))(sorted(R.sample(range(40), R.randint(1, 12))))', ex: ['search_nearly_sorted([10, 3, 40, 20, 50, 80, 70], 40) == 2', 'search_nearly_sorted([10, 3, 40, 20, 50, 80, 70], 90) == -1'] }),
  fn({ en: 'In a sorted list every value appears exactly twice except one. Return the single one in O(log n): before it, pairs start at even indices.', hi: 'Sorted list mein ek ke alawa har value bilkul do baar hai. Akeli value O(log n) mein: usse pehle jode even indices par shuru hote hain.', sig: 'single_non_duplicate(nums)', one: true, forbid: ['Counter', '.count(', '^'],
    sol: c`def single_non_duplicate(nums):
    lo, hi = 0, len(nums) - 1
    while lo < hi:
        mid = (lo + hi) // 2
        if mid % 2 == 1:
            mid -= 1                    # look at the pair starting at an even index
        if nums[mid] == nums[mid + 1]:
            lo = mid + 2                # pair intact: the single one is to the right
        else:
            hi = mid
    return nums[lo]`, ref: c`from collections import Counter

def single_non_duplicate(nums):
    return next(v for v, c in Counter(nums).items() if c == 1)`, gen: '(lambda vals, s: sorted([v for v in vals for _ in range(2)] + [s]))(R.sample(range(0, 30, 2), R.randint(0, 6)), 2 * R.randint(0, 15) + 1)', ex: ['single_non_duplicate([1, 4, 4, 6, 6, 8, 8, 10, 10, 18, 18, 24, 24]) == 1', 'single_non_duplicate([6, 6, 8, 8, 24, 24, 29]) == 29'] }),
  fn({ en: 'Given a sorted list of **distinct** integers, return the smallest index i with arr[i] == i, or −1. (arr[i] − i is non-decreasing, so binary search the first i with arr[i] − i ≥ 0.)', hi: '**Alag** integers ki sorted list mein sabse chhota index i jahan arr[i] == i, ya −1. (arr[i] − i non-decreasing hai, isliye pehla i binary search karo jahan arr[i] − i ≥ 0.)', sig: 'fixed_point(arr)', one: true,
    sol: c`def fixed_point(arr):
    lo, hi = 0, len(arr)
    while lo < hi:
        mid = (lo + hi) // 2
        if arr[mid] - mid < 0:
            lo = mid + 1
        else:
            hi = mid
    return lo if lo < len(arr) and arr[lo] == lo else -1`, ref: c`def fixed_point(arr):
    return next((i for i, v in enumerate(arr) if v == i), -1)`, gen: 'sorted(R.sample(range(-5, 15), R.randint(1, 12)))', ex: ['fixed_point([-4, -3, -2, -1, 4, 5, 6, 8, 10, 11, 12, 13]) == 4', 'fixed_point([-3, 2, 4, 6, 8, 11, 12]) == -1'] }),
  fn({ en: '`nums` is sorted with distinct values. Counting from nums[0], return the k-th missing number. Missing before index i: nums[i] − nums[0] − i; binary search the last index with fewer than k missing.', hi: '`nums` sorted aur alag values wala hai. nums[0] se gin kar k-va gaayab number return karo. Index i se pehle gaayab: nums[i] − nums[0] − i; aakhri index binary search karo jahan k se kam gaayab hon.', sig: 'missing_element(nums, k)',
    sol: c`def missing_element(nums, k):
    missing = lambda i: nums[i] - nums[0] - i
    lo, hi = 0, len(nums) - 1
    while lo < hi:
        mid = (lo + hi + 1) // 2
        if missing(mid) < k:
            lo = mid
        else:
            hi = mid - 1
    return nums[lo] + k - missing(lo)`, ref: c`def missing_element(nums, k):
    have = set(nums)
    x = nums[0]
    while k:
        x += 1
        if x not in have:
            k -= 1
    return x`, gen: '(sorted(R.sample(range(1, 30), R.randint(1, 8))), R.randint(1, 10))', ex: ['missing_element([11, 15, 16, 20, 23, 24, 27, 29], 7) == 21', 'missing_element([1, 6, 10, 14, 23, 29], 4) == 5'] }),
  fn({ en: '`citations` is sorted ascending. Return the h-index in O(log n): the largest h such that citations[n − h] ≥ h. Binary search the first index i with citations[i] ≥ n − i.', hi: '`citations` badhte kram mein sorted hai. h-index O(log n) mein: sabse bada h jahan citations[n − h] ≥ h. Pehla index i binary search karo jahan citations[i] ≥ n − i.', sig: 'h_index_sorted(citations)', one: true,
    sol: c`def h_index_sorted(citations):
    n = len(citations)
    lo, hi = 0, n
    while lo < hi:
        mid = (lo + hi) // 2
        if citations[mid] >= n - mid:
            hi = mid
        else:
            lo = mid + 1
    return n - lo`, ref: c`def h_index_sorted(citations):
    return max(h for h in range(len(citations) + 1) if sum(1 for c in citations if c >= h) >= h)`, gen: 'sorted(rand_list(R, R.randint(1, 10), lo=0, hi=12))',
    ex: ['h_index_sorted([3, 4, 4, 5, 5, 10, 11, 12, 12, 12]) == 5', 'h_index_sorted([1, 1, 2, 3, 4, 9, 9, 10]) == 4'] }),
  fn({ en: 'You may only call `get(i)`, which returns nums[i], or 2³¹ − 1 if i is out of range (you don\'t know the length). Inside your function define `get` that way, double the right end until get(hi) ≥ target, then binary search. Return the index or −1 (distinct sorted values).', hi: 'Sirf `get(i)` call kar sakte ho, jo nums[i] deta hai, ya range ke bahar ho to 2³¹ − 1 (lambai pata nahi). Function ke andar `get` aise define karo, get(hi) ≥ target hone tak right end dugna karo, phir binary search. Index ya −1 (alag sorted values).', sig: 'search_unknown_size(nums, target)', forbid: ['len', 'index', 'in nums'],
    sol: c`def search_unknown_size(nums, target):
    def get(i):
        try:
            return nums[i]
        except IndexError:
            return 2**31 - 1
    hi = 1
    while get(hi) < target:
        hi *= 2
    lo = hi // 2
    while lo <= hi:
        mid = (lo + hi) // 2
        v = get(mid)
        if v == target:
            return mid
        if v < target:
            lo = mid + 1
        else:
            hi = mid - 1
    return -1`, ref: c`def search_unknown_size(nums, target):
    return nums.index(target) if target in nums else -1`, gen: '(sorted(R.sample(range(-20, 60), R.randint(1, 20))), R.randint(-21, 61))', ex: ['search_unknown_size([-17, -15, -6, -3, 8, 17, 26, 31, 42, 52], 8) == 4', 'search_unknown_size([-11, 4, 17, 36, 58], 54) == -1'] }),

  h('Practice: two sorted lists and 2D', 'Practice: do sorted lists aur 2D'),
  fn({ en: 'Return the median of two sorted lists (not both empty) as a float in O(log min(m, n)): binary search how many elements the shorter list contributes to the left half.', hi: 'Do sorted lists (dono khaali nahi) ka median float mein O(log min(m, n)) mein: binary search karo ki chhoti list left aadhe mein kitne elements deti hai.', sig: 'find_median_sorted_arrays(a, b)', mode: 'float', forbid: ['sorted', 'sort', 'heapq', 'median'],
    sol: c`def find_median_sorted_arrays(a, b):
    if len(a) > len(b):
        a, b = b, a
    m, n = len(a), len(b)
    half = (m + n + 1) // 2
    lo, hi = 0, m
    INF = float("inf")
    while lo <= hi:
        i = (lo + hi) // 2                # elements taken from a
        j = half - i                      # elements taken from b
        a_left = a[i - 1] if i else -INF
        a_right = a[i] if i < m else INF
        b_left = b[j - 1] if j else -INF
        b_right = b[j] if j < n else INF
        if a_left <= b_right and b_left <= a_right:
            if (m + n) % 2:
                return float(max(a_left, b_left))
            return (max(a_left, b_left) + min(a_right, b_right)) / 2
        if a_left > b_right:
            hi = i - 1
        else:
            lo = i + 1`, ref: c`def find_median_sorted_arrays(a, b):
    c = sorted(a + b)
    n = len(c)
    return float(c[n // 2]) if n % 2 else (c[n // 2 - 1] + c[n // 2]) / 2`, gen: '(lambda a, b: (a, b) if a or b else ([1], []))(sorted(rand_list(R, R.randint(0, 8))), sorted(rand_list(R, R.randint(0, 8))))', cases: '[([-14, -5, -3, 4, 6, 7, 10], [-3, 1, 18, 18]), ([9, 14, 18, 20], [-13])]' }),
  fn({ en: 'Return the k-th smallest element (1-based) of the union of two sorted lists in O(log k): compare a[k//2 − 1] with b[k//2 − 1] and discard the smaller block.', hi: 'Do sorted lists ke union ka k-va sabse chhota element (1-based) O(log k) mein: a[k//2 − 1] ko b[k//2 − 1] se compare karo aur chhote block ko phenko.', sig: 'kth_of_two_sorted(a, b, k)', forbid: ['sorted', 'sort', 'heapq'],
    sol: c`def kth_of_two_sorted(a, b, k):
    i = j = 0                          # a[i:] and b[j:] are still in play
    while True:
        if i == len(a):
            return b[j + k - 1]
        if j == len(b):
            return a[i + k - 1]
        if k == 1:
            return min(a[i], b[j])
        step = k // 2
        ni = min(i + step, len(a)) - 1
        nj = min(j + step, len(b)) - 1
        if a[ni] <= b[nj]:
            k -= ni - i + 1            # these many from a are all too small
            i = ni + 1
        else:
            k -= nj - j + 1
            j = nj + 1`, ref: c`def kth_of_two_sorted(a, b, k):
    return sorted(a + b)[k - 1]`, gen: '(lambda a, b: (a, b, R.randint(1, len(a) + len(b))))(*(lambda a, b: (a, b) if a or b else ([5], []))(sorted(rand_list(R, R.randint(0, 8))), sorted(rand_list(R, R.randint(0, 8)))))', ex: ['kth_of_two_sorted([2, 3, 6, 7, 9], [1, 4, 8, 10], 5) == 6', 'kth_of_two_sorted([100, 112, 256, 349, 770], [72, 86, 113, 119, 265, 445, 892], 7) == 256'] }),
  fn({ en: 'Rows and columns of the n × n matrix are sorted. Return the k-th smallest value by binary searching on the **value**: count entries ≤ mid with a staircase walk in O(n).', hi: 'n × n matrix ki rows aur columns sorted hain. **Value** par binary search karke k-vi sabse chhoti value: staircase walk se O(n) mein mid se ≤ entries gino.', sig: 'kth_smallest_matrix(matrix, k)', forbid: ['sorted', 'sort', 'heapq'],
    sol: c`def kth_smallest_matrix(matrix, k):
    n = len(matrix)
    def count_le(x):
        r, c, cnt = n - 1, 0, 0
        while r >= 0 and c < n:
            if matrix[r][c] <= x:
                cnt += r + 1          # the whole column above is <= x too
                c += 1
            else:
                r -= 1
        return cnt
    lo, hi = matrix[0][0], matrix[-1][-1]
    while lo < hi:
        mid = (lo + hi) // 2
        if count_le(mid) < k:
            lo = mid + 1
        else:
            hi = mid
    return lo`, ref: c`def kth_smallest_matrix(matrix, k):
    return sorted(v for row in matrix for v in row)[k - 1]`, gen: '(lambda n: (lambda m: (m, R.randint(1, n * n)))([[i * 3 + j * 2 + R.randint(0, 2) for j in range(n)] for i in range(n)]))(R.randint(1, 5))', ex: ['kth_smallest_matrix([[2, 4, 6], [4, 5, 7], [6, 10, 11]], 8) == 10', 'kth_smallest_matrix([[2, 3], [3, 6]], 1) == 2'] }),
  fn({ en: 'Each row of the binary matrix is sorted (0s then 1s). Return the leftmost column index that contains a 1, or −1, in O(R + C) by walking from the top-right corner.', hi: 'Binary matrix ki har row sorted hai (0s phir 1s). Wo sabse left column index jisme 1 ho, ya −1, top-right kone se chalkar O(R + C) mein.', sig: 'leftmost_one_column(mat)', one: true,
    sol: c`def leftmost_one_column(mat):
    R, C = len(mat), len(mat[0])
    r, c, best = 0, C - 1, -1
    while r < R and c >= 0:
        if mat[r][c] == 1:
            best = c
            c -= 1               # look further left in this row
        else:
            r += 1               # row r has no 1 at column c or left of it: move down
    return best`, ref: c`def leftmost_one_column(mat):
    cols = [row.index(1) for row in mat if 1 in row]
    return min(cols) if cols else -1`, gen: '(lambda r, c: [[0] * k + [1] * (c - k) for k in [R.randint(0, c) for _ in range(r)]])(R.randint(1, 5), R.randint(1, 5))', ex: ['leftmost_one_column([[0, 0, 0], [0, 0, 0], [0, 1, 1], [0, 1, 1]]) == 1', 'leftmost_one_column([[0], [0], [1], [0], [0]]) == 0'] }),
  fn({ en: 'In a grid where no two adjacent cells are equal, return [r, c] of **any** cell strictly greater than its 4 neighbours (outside counts as −1). Binary search on columns: take the max of the middle column and move towards a bigger neighbour.', hi: 'Aise grid mein jahan koi do padosi cells barabar nahi, **kisi bhi** cell ka [r, c] jo apne 4 padosiyon se strictly bada ho (bahar −1). Columns par binary search: beech ke column ka max lo aur bade padosi ki taraf badho.', sig: 'find_peak_grid(mat)', one: true,
    mode: 'lambda g, w, a: isinstance(g, list) and len(g) == 2 and 0 <= g[0] < len(a[0]) and 0 <= g[1] < len(a[0][0]) and all(not (0 <= g[0] + dr < len(a[0]) and 0 <= g[1] + dc < len(a[0][0])) or a[0][g[0]][g[1]] > a[0][g[0] + dr][g[1] + dc] for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)))',
    sol: c`def find_peak_grid(mat):
    lo, hi = 0, len(mat[0]) - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        r = max(range(len(mat)), key=lambda i: mat[i][mid])     # best row in this column
        left = mat[r][mid - 1] if mid > 0 else -1
        right = mat[r][mid + 1] if mid + 1 < len(mat[0]) else -1
        if mat[r][mid] > left and mat[r][mid] > right:
            return [r, mid]
        if left > mat[r][mid]:
            hi = mid - 1
        else:
            lo = mid + 1`, gen: '(lambda r, c: (lambda vals: [vals[i * c:(i + 1) * c] for i in range(r)])(R.sample(range(1, 80), r * c)))(R.randint(1, 5), R.randint(1, 5))', cases: '[[[5, 46, 48], [64, 34, 73], [30, 4, 14]], [[47, 57], [28, 21]]]' }),
  fn({ en: '**Ternary search**: `vals` is strictly increasing then strictly decreasing (unimodal). Return the index of the maximum by comparing two inner points m1 < m2 and discarding a third of the range each time (finish with a small linear scan).', hi: '**Ternary search**: `vals` strictly badhti phir strictly ghatti hai (unimodal). Do andar ke points m1 < m2 compare karke aur har baar range ka ek tihaayi phenk kar maximum ka index return karo (aakhir mein chhota linear scan).', sig: 'ternary_max_index(vals)', one: true, forbid: ['max', 'index', 'sort'],
    sol: c`def ternary_max_index(vals):
    lo, hi = 0, len(vals) - 1
    while hi - lo > 2:
        m1 = lo + (hi - lo) // 3
        m2 = hi - (hi - lo) // 3
        if vals[m1] < vals[m2]:
            lo = m1 + 1           # the maximum is not in [lo, m1]
        else:
            hi = m2 - 1           # the maximum is not in [m2, hi]
    best = lo
    for i in range(lo, hi + 1):
        if vals[i] > vals[best]:
            best = i
    return best`, ref: c`def ternary_max_index(vals):
    return vals.index(max(vals))`, gen: 'R.choice([sorted(R.sample(range(40), R.randint(1, 9))), sorted(R.sample(range(40), R.randint(1, 9)), reverse=True), (lambda up: up + [v for v in sorted(R.sample(range(40), 8), reverse=True) if v < up[-1]])(sorted(R.sample(range(40), R.randint(1, 9))))])', ex: ['ternary_max_index([1, 3, 8, 12, 9, 4]) == 3', 'ternary_max_index([7]) == 0'] }),
  cls({ name: 'WeightedPicker', en: '`WeightedPicker(w)` stores prefix sums of the positive weights. `pick(r)` takes an integer r in [0, total) (a stand-in for a random number) and returns the index i whose weight interval contains r: the first i with prefix[i] > r (bisect_right).', hi: '`WeightedPicker(w)` positive weights ke prefix sums rakhe. `pick(r)` [0, total) mein integer r leta hai (random number ki jagah) aur wo index i deta hai jiske weight interval mein r ho: pehla i jahan prefix[i] > r (bisect_right).',
    starter: c`class WeightedPicker:
    def __init__(self, w):
        pass

    def pick(self, r):
        pass
`,
    sol: c`import bisect

class WeightedPicker:
    def __init__(self, w):
        self.prefix = []
        total = 0
        for x in w:
            total += x
            self.prefix.append(total)

    def pick(self, r):
        return bisect.bisect_right(self.prefix, r)`,
    ref: c`class WeightedPicker:
    def __init__(self, w):
        self.owner = [i for i, x in enumerate(w) for _ in range(x)]

    def pick(self, r):
        return self.owner[r]`,
    ops: '[[([6, 6, 3, 4, 1, 3],), (\'pick\', 8), (\'pick\', 0), (\'pick\', 4), (\'pick\', 21), (\'pick\', 3), (\'pick\', 22)], [([2, 5, 3],), ("pick", 1), ("pick", 2), ("pick", 6), ("pick", 7), ("pick", 9)]]', gen: '(lambda w: [(w,)] + [("pick", R.randrange(sum(w))) for _ in range(R.randint(1, 8))])(rand_list(R, R.randint(1, 6), lo=1, hi=6))', n: 30 }),
  cls({ name: 'SnapshotArray', en: '`SnapshotArray(length)` starts with zeros. `set(index, val)` sets a value, `snap()` returns the snapshot id (0, 1, 2, …) and freezes the current values, `get(index, snap_id)` returns the value at that index in that snapshot. Store, per index, a list of (snap_id, value) changes and bisect.', hi: '`SnapshotArray(length)` zeros se shuru. `set(index, val)` value set kare, `snap()` snapshot id (0, 1, 2, …) de aur current values jama de, `get(index, snap_id)` us snapshot mein us index ki value de. Har index ke liye (snap_id, value) badlaavon ki list rakho aur bisect karo.',
    starter: c`class SnapshotArray:
    def __init__(self, length):
        pass
`,
    sol: c`import bisect

class SnapshotArray:
    def __init__(self, length):
        self.snap_id = 0
        self.history = [[(-1, 0)] for _ in range(length)]   # (snap id, value)

    def set(self, index, val):
        h = self.history[index]
        if h[-1][0] == self.snap_id:
            h[-1] = (self.snap_id, val)                     # overwrite within this snap
        else:
            h.append((self.snap_id, val))

    def snap(self):
        self.snap_id += 1
        return self.snap_id - 1

    def get(self, index, snap_id):
        h = self.history[index]
        i = bisect.bisect_right(h, (snap_id, float("inf"))) - 1
        return h[i][1]`,
    ref: c`class SnapshotArray:
    def __init__(self, length):
        self.cur = [0] * length
        self.snaps = []

    def set(self, index, val):
        self.cur[index] = val

    def snap(self):
        self.snaps.append(self.cur[:])
        return len(self.snaps) - 1

    def get(self, index, snap_id):
        return self.snaps[snap_id][index]`,
    ops: '[[(1,), (\'snap\',), (\'set\', 0, 5), (\'get\', 0, 0), (\'snap\',), (\'set\', 0, 7), (\'set\', 0, 3)]]', gen: '(lambda n: [(n,), ("snap",)] + [R.choice([("set", R.randrange(n), R.randint(0, 9)), ("snap",), ("get", R.randrange(n), 0)]) for _ in range(R.randint(1, 15))])(R.randint(1, 4))', n: 30 }),
);

