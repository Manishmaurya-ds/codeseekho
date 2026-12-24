// DSA › Sorting › 2. Merge sort, merging and counting with merges. Original lesson written for CodeSeekho.
import { c, p, h, tip, warn, ex, show, quiz, mcq, out, fn, lesson } from '../kit.js';

const NOSORT = ['sorted', 'sort', 'heapq'];

export default lesson('merge-sort', 'Merge sort and the power of merging', 'Merge sort aur merging ki taakat',
  p(`**Merge sort** is divide and conquer in its purest form:
1. **Divide** the list into two halves.
2. **Conquer**: sort each half recursively (a list of 0 or 1 items is already sorted).
3. **Combine**: **merge** the two sorted halves by repeatedly taking the smaller front element.

Merging two sorted lists of total length n takes O(n). The recursion has log₂ n levels and each level merges n elements in total, so merge sort is **O(n log n) in every case**, best and worst. It is **stable** (take from the left half on ties) but needs O(n) extra memory for merging.

Why it matters beyond sorting:
- **External sorting**: when data doesn't fit in memory (sorting a 100 GB log file), databases sort chunks that fit, write them as runs, then merge the runs. That is merge sort.
- **Merging is a tool by itself**: merging sorted lists, intersecting sorted lists, and k-way merges (with a heap) in search engines and log processors.
- **Counting during the merge**: when an element from the right half is taken before remaining left-half elements, it forms an inversion with all of them. Adding these counts gives the number of inversions in O(n log n), and the same trick answers "how many smaller elements are after me", "reverse pairs", and more. This is a favourite interview hard problem.

Python's Timsort is a refined merge sort that detects already-sorted runs and merges them cleverly.`,
    `**Merge sort** apne sabse shuddh roop mein divide and conquer hai:
1. **Divide**: list ko do aadhon mein todo.
2. **Conquer**: har aadhe ko recursively sort karo (0 ya 1 item ki list pehle se sorted hai).
3. **Combine**: do sorted aadhon ko baar-baar chhota aage wala element lekar **merge** karo.

Kul lambai n ki do sorted lists merge karna O(n) leta hai. Recursion ke log₂ n levels hain aur har level kul n elements merge karta hai, isliye merge sort **har case mein O(n log n)** hai, best aur worst dono. Ye **stable** hai (barabari mein left aadhe se lo) lekin merging ke liye O(n) extra memory chahiye.

Sorting se aage kyun zaroori:
- **External sorting**: jab data memory mein na aaye (100 GB log file sort karna), databases memory mein aane wale chunks sort karke runs likhte hain, phir runs merge karte hain. Yahi merge sort hai.
- **Merging khud ek tool hai**: sorted lists milaana, sorted lists ka intersection, aur search engines aur log processors mein k-way merges (heap ke saath).
- **Merge ke dauraan ginti**: jab right aadhe ka element left aadhe ke bache elements se pehle liya jaata hai, wo un sabke saath inversion banata hai. Ye counts jodne se O(n log n) mein inversions ki ginti milti hai, aur yahi trick "mere baad kitne chhote elements hain", "reverse pairs" aur aur bhi sawaalon ka jawab deti hai. Ye interview ka pasandeeda hard problem hai.

Python ka Timsort ek sudhra hua merge sort hai jo pehle se sorted runs pakadta hai aur unhe hoshiyaari se merge karta hai.`),

  h('Merge sort', 'Merge sort'),
  ex('Top-down merge sort', 'Top-down merge sort', c`def merge(left, right):
    out, i, j = [], 0, 0
    while i < len(left) and j < len(right):
        if left[i] <= right[j]:         # <= keeps the sort stable
            out.append(left[i]); i += 1
        else:
            out.append(right[j]); j += 1
    out.extend(left[i:])                # one of these is empty
    out.extend(right[j:])
    return out

def merge_sort(a):
    if len(a) <= 1:
        return a[:]
    mid = len(a) // 2
    return merge(merge_sort(a[:mid]), merge_sort(a[mid:]))

print(merge_sort([38, 27, 43, 3, 9, 82, 10]))`,
    `- \`merge\` walks both lists once with two pointers, so it is O(len(left) + len(right)).
- The recursion splits until pieces have one element, then merges back up: [38] [27] → [27, 38], and so on.
- Depth log₂ n × O(n) work per level = O(n log n). Extra memory O(n) for the merged lists.`,
    `- \`merge\` two pointers ke saath dono lists ek baar chalta hai, isliye O(len(left) + len(right)).
- Recursion tab tak todta hai jab tak tukdon mein ek element na ho, phir upar merge karta hai: [38] [27] → [27, 38], aise hi.
- Gehraai log₂ n × har level O(n) kaam = O(n log n). Merged lists ke liye O(n) extra memory.`),
  ex('Counting inversions while merging', 'Merge karte hue inversions ginna', c`def sort_count(a):
    if len(a) <= 1:
        return a[:], 0
    mid = len(a) // 2
    left, inv_l = sort_count(a[:mid])
    right, inv_r = sort_count(a[mid:])
    out, i, j, inv = [], 0, 0, inv_l + inv_r
    while i < len(left) and j < len(right):
        if left[i] <= right[j]:
            out.append(left[i]); i += 1
        else:
            out.append(right[j]); j += 1
            inv += len(left) - i         # right[j] is smaller than all remaining left items
    out += left[i:] + right[j:]
    return out, inv

print(sort_count([2, 4, 1, 3, 5]))`,
    `- Inversions are counted in three groups: inside the left half, inside the right half, and "split" pairs with one element on each side.
- Split pairs are found during the merge: when right[j] goes out before left[i], it is smaller than left[i], left[i + 1], …, so it adds len(left) − i inversions at once.
- (2, 1), (4, 1), (4, 3): 3 inversions, in O(n log n) instead of O(n²).`,
    `- Inversions teen groups mein gine jaate hain: left aadhe ke andar, right aadhe ke andar, aur "split" jode jinka ek element har taraf ho.
- Split jode merge ke dauraan milte hain: jab right[j], left[i] se pehle nikalta hai, wo left[i], left[i + 1], … se chhota hai, isliye ek saath len(left) − i inversions jodta hai.
- (2, 1), (4, 1), (4, 3): 3 inversions, O(n²) ki jagah O(n log n) mein.`),
  tip(`Bottom-up merge sort avoids recursion: merge runs of width 1, then 2, 4, 8, … until one run covers everything. It's how external sorts merge files.`,
    `Bottom-up merge sort recursion se bachta hai: width 1 ke runs merge karo, phir 2, 4, 8, … jab tak ek run sab na dhak le. External sorts files aise hi merge karte hain.`),
  warn(`Slicing \`a[:mid]\` copies data at every level. That is fine for learning; production code merges into a single buffer with index ranges to avoid the extra copies.`,
    `\`a[:mid]\` slicing har level par data copy karta hai. Seekhne ke liye theek hai; production code extra copies se bachne ke liye index ranges ke saath ek hi buffer mein merge karta hai.`),

  quiz(
    mcq('Worst-case time of merge sort?', 'Merge sort ka worst-case time?', ['O(n log n)', 'O(n²)', 'O(n)', 'O(log n)'], 0, 'log n levels of O(n) merging.', 'O(n) merging ke log n levels.'),
    mcq('Why compare with `<=` when merging?', 'Merge karte waqt `<=` se kyun compare karein?', [['To take equal items from the left first, keeping the sort stable', 'Barabar items pehle left se lene, sort stable rakhne'], ['It is faster', 'Ye tez hai'], ['To avoid an IndexError', 'IndexError se bachne']], 0, 'Equal keys keep their order.', 'Barabar keys apna kram rakhti hain.'),
    mcq('During the merge, right[j] is taken while 3 items remain in the left half. How many inversions does that add?', 'Merge ke dauraan right[j] liya jaata hai jab left aadhe mein 3 items bache hain. Ye kitne inversions jodta hai?', ['3', '1', '0', 'j'], 0, 'It is smaller than all 3.', 'Ye teeno se chhota hai.'),
    out('a, b = [1, 4, 9], [2, 3, 10, 11]\ni = j = 0\nout = []\nwhile i < len(a) and j < len(b):\n    if a[i] <= b[j]:\n        out.append(a[i]); i += 1\n    else:\n        out.append(b[j]); j += 1\nprint(out + a[i:] + b[j:])', '[1, 2, 3, 4, 9, 10, 11]', 'A two-pointer merge.', 'Two-pointer merge.'),
  ),

  h('Practice: merging and merge sort', 'Practice: merging aur merge sort'),
  fn({ en: 'Merge two sorted lists into one sorted list with two pointers in O(m + n) (no sorting, no heapq.merge).', hi: 'Do sorted lists ko two pointers se O(m + n) mein ek sorted list mein merge karo (sorting nahi, heapq.merge nahi).', sig: 'merge_two(a, b)', forbid: NOSORT,
    sol: c`def merge_two(a, b):
    out, i, j = [], 0, 0
    while i < len(a) and j < len(b):
        if a[i] <= b[j]:
            out.append(a[i]); i += 1
        else:
            out.append(b[j]); j += 1
    return out + a[i:] + b[j:]`, ref: c`def merge_two(a, b):
    return sorted(a + b)`, gen: '(sorted(rand_list(R)), sorted(rand_list(R)))', ex: ['merge_two([1, 4, 9], [2, 3, 10, 11]) == [1, 2, 3, 4, 9, 10, 11]', 'merge_two([], [5]) == [5]'] }),
  fn({ en: 'Sort the list with **merge sort** (top-down, recursive) and return a new list. No built-in sorting.', hi: 'List ko **merge sort** (top-down, recursive) se sort karke nayi list return karo. Built-in sorting nahi.', sig: 'merge_sort(nums)', one: true, forbid: NOSORT,
    sol: c`def merge_sort(nums):
    if len(nums) <= 1:
        return nums[:]
    mid = len(nums) // 2
    left, right = merge_sort(nums[:mid]), merge_sort(nums[mid:])
    out, i, j = [], 0, 0
    while i < len(left) and j < len(right):
        if left[i] <= right[j]:
            out.append(left[i]); i += 1
        else:
            out.append(right[j]); j += 1
    return out + left[i:] + right[j:]`, ref: c`def merge_sort(nums):
    return sorted(nums)`, gen: 'rand_list(R, nmax=20)', big: '[R.randint(-10**9, 10**9) for _ in range(50000)]', limit: 4, ex: ['merge_sort([17, 20, 2, 13, 3, -20]) == [-20, 2, 3, 13, 17, 20]', 'merge_sort([-5, 8, 1, 4]) == [-5, 1, 4, 8]'] }),
  fn({ en: 'Sort with **bottom-up** merge sort: merge adjacent runs of width 1, 2, 4, … iteratively (no recursion, no built-in sorting).', hi: '**Bottom-up** merge sort se sort karo: width 1, 2, 4, … ke padosi runs ko iteratively merge karo (recursion nahi, built-in sorting nahi).', sig: 'merge_sort_bottom_up(nums)', one: true, forbid: NOSORT,
    sol: c`def merge_sort_bottom_up(nums):
    a = nums[:]
    n = len(a)
    width = 1
    while width < n:
        out = []
        for lo in range(0, n, 2 * width):
            left, right = a[lo:lo + width], a[lo + width:lo + 2 * width]
            i = j = 0
            while i < len(left) and j < len(right):
                if left[i] <= right[j]:
                    out.append(left[i]); i += 1
                else:
                    out.append(right[j]); j += 1
            out += left[i:] + right[j:]
        a = out
        width *= 2
    return a`, ref: c`def merge_sort_bottom_up(nums):
    return sorted(nums)`, gen: 'rand_list(R, nmax=20)', ex: ['merge_sort_bottom_up([5, 2, 4, 6, 1, 3, 2, 6]) == [1, 2, 2, 3, 4, 5, 6, 6]'] }),
  fn({ en: 'Trace merge sort: return the list of merged results in the order they are produced by the top-down recursion (left half fully first, then the right half, then their merge). Lists of length ≤ 1 are not reported.', hi: 'Merge sort trace karo: top-down recursion jis kram mein merged results banata hai (pehle left aadha poora, phir right aadha, phir unka merge) unki list return karo. Lambai ≤ 1 ki lists report nahi hoti.', sig: 'merge_trace(nums)', one: true, forbid: NOSORT,
    sol: c`def merge_trace(nums):
    trace = []
    def ms(a):
        if len(a) <= 1:
            return a
        mid = len(a) // 2
        left, right = ms(a[:mid]), ms(a[mid:])
        out, i, j = [], 0, 0
        while i < len(left) and j < len(right):
            if left[i] <= right[j]:
                out.append(left[i]); i += 1
            else:
                out.append(right[j]); j += 1
        out += left[i:] + right[j:]
        trace.append(out)
        return out
    ms(nums[:])
    return trace`, gen: 'rand_list(R, R.randint(0, 7), lo=0, hi=9)', ex: ['merge_trace([4, 3, 2, 1]) == [[3, 4], [1, 2], [1, 2, 3, 4]]', 'merge_trace([2, 1, 3]) == [[1, 3], [1, 2, 3]]'] }),
  fn({ en: 'Return the number of inversions (pairs i < j with nums[i] > nums[j]) in O(n log n) with merge sort (tested on 10⁵ numbers).', hi: 'Merge sort se O(n log n) mein inversions (jode i < j jahan nums[i] > nums[j]) ki ginti (10⁵ numbers par test).', sig: 'count_inversions(nums)', one: true,
    sol: c`def count_inversions(nums):
    def sort_count(a):
        if len(a) <= 1:
            return a, 0
        mid = len(a) // 2
        left, x = sort_count(a[:mid])
        right, y = sort_count(a[mid:])
        out, i, j, inv = [], 0, 0, x + y
        while i < len(left) and j < len(right):
            if left[i] <= right[j]:
                out.append(left[i]); i += 1
            else:
                out.append(right[j]); j += 1
                inv += len(left) - i
        out += left[i:] + right[j:]
        return out, inv
    return sort_count(nums)[1]`, ref: c`def count_inversions(nums):
    return sum(1 for i in range(len(nums)) for j in range(i + 1, len(nums)) if nums[i] > nums[j])`, gen: 'rand_list(R, R.randint(0, 12), lo=0, hi=8)', big: '[R.randint(0, 10**9) for _ in range(100000)]', limit: 4, ex: ['count_inversions([2, 4, 1, 3, 5]) == 3', 'count_inversions([5, 4, 3, 2, 1]) == 10', 'count_inversions([1, 1, 1]) == 0'] }),
  fn({ en: 'Return counts where counts[i] is the number of elements to the right of i that are smaller than nums[i]. Merge sort (value, index) pairs; when a left item is placed, add how many right items were placed before it.', hi: 'counts return karo jahan counts[i], i ke right mein nums[i] se chhote elements ki ginti ho. (value, index) jode merge sort karo; jab left item rakha jaaye, jodo ki usse pehle kitne right items rakhe gaye.', sig: 'count_smaller_after(nums)', one: true,
    sol: c`def count_smaller_after(nums):
    counts = [0] * len(nums)
    def ms(items):
        if len(items) <= 1:
            return items
        mid = len(items) // 2
        left, right = ms(items[:mid]), ms(items[mid:])
        out, i, j = [], 0, 0
        while i < len(left) or j < len(right):
            if j == len(right) or (i < len(left) and left[i][0] <= right[j][0]):
                counts[left[i][1]] += j          # right items already placed are smaller
                out.append(left[i]); i += 1
            else:
                out.append(right[j]); j += 1
        return out
    ms([(v, i) for i, v in enumerate(nums)])
    return counts`, ref: c`def count_smaller_after(nums):
    return [sum(1 for y in nums[i + 1:] if y < x) for i, x in enumerate(nums)]`, gen: 'rand_list(R, R.randint(0, 12), lo=-5, hi=5)', big: '[R.randint(-10**4, 10**4) for _ in range(50000)]', limit: 4, ex: ['count_smaller_after([4, 1, -4, 3, -2, -2, -5]) == [6, 4, 1, 3, 1, 1, 0]', 'count_smaller_after([-2, 5, -3, 5]) == [1, 1, 0, 0]'] }),
  fn({ en: 'Count pairs i < j with nums[i] > 2 · nums[j]. In merge sort, before merging two sorted halves, count for each left item how many right items satisfy the condition with a moving pointer.', hi: 'i < j wale jode gino jahan nums[i] > 2 · nums[j]. Merge sort mein do sorted aadhe merge karne se pehle, har left item ke liye moving pointer se gino kitne right items shart poori karte hain.', sig: 'reverse_pairs(nums)', one: true,
    sol: c`def reverse_pairs(nums):
    def ms(a):
        if len(a) <= 1:
            return a, 0
        mid = len(a) // 2
        left, x = ms(a[:mid])
        right, y = ms(a[mid:])
        count, j = x + y, 0
        for v in left:                          # both halves sorted: j only moves forward
            while j < len(right) and v > 2 * right[j]:
                j += 1
            count += j
        out, i, k = [], 0, 0
        while i < len(left) and k < len(right):
            if left[i] <= right[k]:
                out.append(left[i]); i += 1
            else:
                out.append(right[k]); k += 1
        return out + left[i:] + right[k:], count
    return ms(nums)[1]`, ref: c`def reverse_pairs(nums):
    return sum(1 for i in range(len(nums)) for j in range(i + 1, len(nums)) if nums[i] > 2 * nums[j])`, gen: 'rand_list(R, R.randint(0, 12), lo=-6, hi=10)', big: '[R.randint(-10**9, 10**9) for _ in range(50000)]', limit: 4, ex: ['reverse_pairs([5, -1, 5, -4, 7, -4, -4, 5, -1, -4, -4, 10]) == 39', 'reverse_pairs([4, 0, 2, 4, -6, -4, -4]) == 16'] }),
  fn({ en: 'Count the subarrays whose sum lies in [lower, upper]. With prefix sums P, count pairs i < j with lower ≤ P[j] − P[i] ≤ upper; merge sort the prefix sums and count with two moving pointers before each merge.', hi: 'Wo subarrays gino jinka jod [lower, upper] mein ho. Prefix sums P ke saath i < j wale jode gino jahan lower ≤ P[j] − P[i] ≤ upper; prefix sums merge sort karo aur har merge se pehle do moving pointers se gino.', sig: 'count_range_sum(nums, lower, upper)',
    sol: c`def count_range_sum(nums, lower, upper):
    pre = [0]
    for x in nums:
        pre.append(pre[-1] + x)
    def ms(a):
        if len(a) <= 1:
            return a, 0
        mid = len(a) // 2
        left, x = ms(a[:mid])
        right, y = ms(a[mid:])
        count, lo, hi = x + y, 0, 0
        for v in left:
            while lo < len(right) and right[lo] - v < lower:
                lo += 1
            while hi < len(right) and right[hi] - v <= upper:
                hi += 1
            count += hi - lo
        out, i, k = [], 0, 0
        while i < len(left) and k < len(right):
            if left[i] <= right[k]:
                out.append(left[i]); i += 1
            else:
                out.append(right[k]); k += 1
        return out + left[i:] + right[k:], count
    return ms(pre)[1]`, ref: c`def count_range_sum(nums, lower, upper):
    n = len(nums)
    return sum(1 for i in range(n) for j in range(i + 1, n + 1) if lower <= sum(nums[i:j]) <= upper)`, gen: '(rand_list(R, R.randint(0, 10), lo=-4, hi=4), *sorted((R.randint(-4, 4), R.randint(-4, 4))))', ex: ['count_range_sum([-2, -2, -1, 3, -3, -3, -4, 1, -2, 1], -4, 1) == 23', 'count_range_sum([-3, 3, -1, 1, 3], -1, 3) == 12'] }),
  fn({ en: 'Merge k sorted lists into one sorted list by **pairwise merging** (divide and conquer: merge lists 0+1, 2+3, …, then repeat), which costs O(N log k) for N total items. No built-in sorting or heapq.', hi: 'k sorted lists ko **pairwise merging** se ek sorted list banao (divide and conquer: lists 0+1, 2+3, … merge karo, phir dohrao), jo N kul items ke liye O(N log k) leta hai. Built-in sorting ya heapq nahi.', sig: 'merge_k_lists(lists)', one: true, forbid: NOSORT,
    sol: c`def merge_k_lists(lists):
    def two(a, b):
        out, i, j = [], 0, 0
        while i < len(a) and j < len(b):
            if a[i] <= b[j]:
                out.append(a[i]); i += 1
            else:
                out.append(b[j]); j += 1
        return out + a[i:] + b[j:]
    if not lists:
        return []
    while len(lists) > 1:
        nxt = []
        for k in range(0, len(lists), 2):
            nxt.append(two(lists[k], lists[k + 1]) if k + 1 < len(lists) else lists[k])
        lists = nxt
    return lists[0]`, ref: c`def merge_k_lists(lists):
    return sorted(x for l in lists for x in l)`, gen: '[sorted(rand_list(R, R.randint(0, 5))) for _ in range(R.randint(0, 6))]', ex: ['merge_k_lists([[1, 4, 5], [1, 3, 4], [2, 6]]) == [1, 1, 2, 3, 4, 4, 5, 6]', 'merge_k_lists([]) == []'] }),
  fn({ en: '**External sort simulation**: given k sorted runs, merging two runs at a time per pass (pairs 0+1, 2+3, …, an odd run carries over), return the number of passes needed until one run remains (0 if k ≤ 1). It equals ceil(log₂ k).', hi: '**External sort simulation**: k sorted runs diye hain, har pass mein do-do runs merge karte hue (jode 0+1, 2+3, …, odd run aage chala jaata hai), ek run bachne tak passes ki ginti (k ≤ 1 ho to 0). Ye ceil(log₂ k) hai.', sig: 'merge_passes(k)', one: true,
    sol: c`def merge_passes(k):
    passes = 0
    while k > 1:
        k = (k + 1) // 2
        passes += 1
    return passes`, ref: c`import math

def merge_passes(k):
    return math.ceil(math.log2(k)) if k > 1 else 0`, gen: 'R.randint(0, 5000)', ex: ['merge_passes(8) == 3', 'merge_passes(9) == 4', 'merge_passes(1) == 0'] }),
  fn({ en: '**Merge without extra space** (gap method): a and b are sorted. Rearrange them **in place** so that a holds the smallest len(a) values and b the rest, both sorted. Treat a + b as one array and compare elements `gap` apart, starting with gap = ceil((m + n) / 2) and halving (rounding up) until gap 1 is done. Return the pair [a, b].', hi: '**Bina extra space merge** (gap method): a aur b sorted hain. Unhe **jagah par** aise sajao ki a mein sabse chhoti len(a) values aur b mein baaki hon, dono sorted. a + b ko ek array maano aur `gap` door ke elements compare karo, gap = ceil((m + n) / 2) se shuru karke aadha karte hue (upar round) jab tak gap 1 poora na ho. Jodi [a, b] return karo.', sig: 'merge_no_extra(a, b)', forbid: NOSORT,
    sol: c`def merge_no_extra(a, b):
    a, b = a[:], b[:]
    m, n = len(a), len(b)
    def get(i):
        return a[i] if i < m else b[i - m]
    def put(i, v):
        if i < m:
            a[i] = v
        else:
            b[i - m] = v
    gap = (m + n + 1) // 2
    while gap > 0:
        for i in range(m + n - gap):
            j = i + gap
            if get(i) > get(j):
                vi, vj = get(i), get(j)
                put(i, vj)
                put(j, vi)
        if gap == 1:
            break
        gap = (gap + 1) // 2
    return [a, b]`, ref: c`def merge_no_extra(a, b):
    c = sorted(a + b)
    return [c[:len(a)], c[len(a):]]`, gen: '(sorted(rand_list(R, R.randint(0, 6), lo=0, hi=20)), sorted(rand_list(R, R.randint(0, 6), lo=0, hi=20)))', ex: ['merge_no_extra([1, 3, 5, 7], [0, 2, 6, 8, 9]) == [[0, 1, 2, 3], [5, 6, 7, 8, 9]]', 'merge_no_extra([10, 12], [5, 18, 20]) == [[5, 10], [12, 18, 20]]'] }),
  fn({ en: 'Three strictly increasing lists. Return, in order, the values present in all three, using three pointers (advance the one with the smallest value).', hi: 'Teen strictly badhti lists. Teeno mein maujood values kram se, teen pointers se (sabse chhoti value wala aage badhao).', sig: 'arrays_intersection(a, b, c)', forbid: ['set', '&'],
    sol: c`def arrays_intersection(a, b, c):
    i = j = k = 0
    out = []
    while i < len(a) and j < len(b) and k < len(c):
        if a[i] == b[j] == c[k]:
            out.append(a[i])
            i += 1; j += 1; k += 1
        else:
            m = min(a[i], b[j], c[k])
            if a[i] == m:
                i += 1
            if b[j] == m:
                j += 1
            if c[k] == m:
                k += 1
    return out`, ref: c`def arrays_intersection(a, b, c):
    return sorted(set(a) & set(b) & set(c))`, gen: 'tuple(sorted(R.sample(range(12), R.randint(0, 8))) for _ in range(3))', ex: ['arrays_intersection([1, 3, 5, 6], [0, 6, 8, 9], [0, 2, 3, 6, 9]) == [6]', 'arrays_intersection([1, 4, 6, 8], [4, 7], []) == []'] }),
  fn({ en: 'Each list holds [id, value] pairs sorted by id with unique ids. Merge them into one id-sorted list, adding values for ids present in both. Two pointers.', hi: 'Har list mein id se sorted [id, value] jode hain, ids unique. Unhe ek id-sorted list mein milao, dono mein maujood ids ki values jodte hue. Two pointers.', sig: 'merge_arrays_sum(nums1, nums2)', forbid: ['sorted', 'sort', 'dict', 'Counter'],
    sol: c`def merge_arrays_sum(nums1, nums2):
    i = j = 0
    out = []
    while i < len(nums1) or j < len(nums2):
        if j == len(nums2) or (i < len(nums1) and nums1[i][0] < nums2[j][0]):
            out.append(nums1[i][:]); i += 1
        elif i == len(nums1) or nums2[j][0] < nums1[i][0]:
            out.append(nums2[j][:]); j += 1
        else:
            out.append([nums1[i][0], nums1[i][1] + nums2[j][1]])
            i += 1; j += 1
    return out`, ref: c`from collections import Counter

def merge_arrays_sum(nums1, nums2):
    c = Counter()
    for k, v in nums1 + nums2:
        c[k] += v
    return [[k, c[k]] for k in sorted(c)]`, gen: '([[k, R.randint(1, 9)] for k in sorted(R.sample(range(1, 10), R.randint(1, 5)))], [[k, R.randint(1, 9)] for k in sorted(R.sample(range(1, 10), R.randint(1, 5)))])', ex: ['merge_arrays_sum([[4, 7], [8, 2]], [[8, 9]]) == [[4, 7], [8, 11]]', 'merge_arrays_sum([[3, 3]], [[3, 5]]) == [[3, 8]]'] }),
  fn({ en: 'Compute the sums of all n(n + 1)/2 non-empty subarrays of the positive list, sort them, and return the sum of positions left..right (1-indexed) modulo 10⁹ + 7.', hi: 'Positive list ke saare n(n + 1)/2 non-empty subarrays ke jod nikaalo, unhe sort karo, aur positions left..right (1-indexed) ka jod modulo 10⁹ + 7 return karo.', sig: 'range_sum_sorted_subarrays(nums, n, left, right)',
    sol: c`def range_sum_sorted_subarrays(nums, n, left, right):
    sums = []
    for i in range(n):
        s = 0
        for j in range(i, n):
            s += nums[j]
            sums.append(s)
    sums.sort()
    return sum(sums[left - 1:right]) % (10**9 + 7)`, gen: '(lambda a: (lambda m: (a, len(a), *sorted((R.randint(1, m), R.randint(1, m)))))(len(a) * (len(a) + 1) // 2))(rand_list(R, R.randint(1, 6), lo=1, hi=10))', ex: ['range_sum_sorted_subarrays([10, 5, 10, 1, 2, 6], 6, 13, 20) == 171', 'range_sum_sorted_subarrays([8, 5, 9, 7, 5], 5, 1, 5) == 34'] }),
);
