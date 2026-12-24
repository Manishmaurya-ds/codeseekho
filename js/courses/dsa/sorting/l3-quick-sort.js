// DSA › Sorting › 3. Quick sort, partitioning and quickselect. Original lesson written for CodeSeekho.
import { c, p, h, tip, warn, ex, show, quiz, mcq, out, fn, lesson } from '../kit.js';

const NOSORT = ['sorted', 'sort', 'heapq', 'nsmallest', 'nlargest', 'median'];

export default lesson('quick-sort', 'Quick sort, partitioning and quickselect', 'Quick sort, partitioning aur quickselect',
  p(`**Quick sort** is divide and conquer the other way round from merge sort: the hard work happens **before** the recursion.
1. Pick a **pivot**.
2. **Partition**: rearrange so that everything smaller than the pivot is on its left and everything larger on its right. The pivot is now in its final sorted position.
3. Recursively sort the two sides. No merge step is needed.

Two classic partition schemes:
- **Lomuto**: pivot = last element; a pointer i marks the end of the "smaller" zone; scan j and swap small items into it. Simple, but slow when there are many duplicates.
- **Hoare**: two pointers move towards each other from both ends and swap out-of-place pairs. Fewer swaps, a little trickier to get right.

Average time is **O(n log n)** with excellent constants (in-place, cache-friendly), which is why C's qsort, Java's primitive-array sort and many libraries use quick sort variants. The worst case is **O(n²)**: always picking the smallest or largest element as pivot (for example, the last element of an already-sorted list). Fixes: a **random pivot**, median-of-three, and **3-way partitioning** (< pivot, = pivot, > pivot) for many equal keys. Quick sort is not stable.

**Quickselect** uses one partition step to find the k-th smallest element: after partitioning, the pivot's index tells you which single side to recurse into. Average **O(n)**, perfect for medians, "top k" and percentiles in analytics systems.`,
    `**Quick sort** merge sort ka ulta divide and conquer hai: mehnat recursion se **pehle** hoti hai.
1. Ek **pivot** chuno.
2. **Partition**: aise sajao ki pivot se chhota sab uske left mein aur bada sab right mein ho. Pivot ab apni aakhri sorted jagah par hai.
3. Dono taraf recursively sort karo. Merge step ki zaroorat nahi.

Do classic partition schemes:
- **Lomuto**: pivot = aakhri element; pointer i "chhote" zone ka ant batata hai; j scan karo aur chhote items usme swap karo. Saral, lekin bahut duplicates hon to dheema.
- **Hoare**: do pointers dono siron se ek doosre ki taraf chalte hain aur galat jagah ke jode swap karte hain. Kam swaps, sahi likhna thoda tricky.

Ausat time **O(n log n)** bahut acche constants ke saath (in-place, cache-friendly), isiliye C ka qsort, Java ka primitive-array sort aur kai libraries quick sort ke roop use karte hain. Worst case **O(n²)** hai: hamesha sabse chhota ya sabse bada pivot chunna (jaise pehle se sorted list ka aakhri element). Ilaaj: **random pivot**, median-of-three, aur bahut barabar keys ke liye **3-way partitioning** (< pivot, = pivot, > pivot). Quick sort stable nahi hai.

**Quickselect** k-va sabse chhota element dhoondhne ke liye ek partition step use karta hai: partition ke baad pivot ka index batata hai kis ek taraf recurse karna hai. Ausat **O(n)**, analytics systems mein medians, "top k" aur percentiles ke liye perfect.`),

  h('Partition and quick sort', 'Partition aur quick sort'),
  ex('Lomuto partition and quick sort', 'Lomuto partition aur quick sort', c`def lomuto(a, lo, hi):
    pivot = a[hi]
    i = lo                               # a[lo:i] holds items < pivot
    for j in range(lo, hi):
        if a[j] < pivot:
            a[i], a[j] = a[j], a[i]
            i += 1
    a[i], a[hi] = a[hi], a[i]            # put the pivot between the two zones
    return i

def quick_sort(a, lo=0, hi=None):
    if hi is None:
        hi = len(a) - 1
    if lo < hi:
        p = lomuto(a, lo, hi)
        quick_sort(a, lo, p - 1)
        quick_sort(a, p + 1, hi)

data = [10, 80, 30, 90, 40, 50, 70]
quick_sort(data)
print(data)`,
    `- Invariant during the scan: a[lo:i] < pivot and a[i:j] ≥ pivot. A smaller a[j] is swapped to position i, growing the "smaller" zone.
- Finally the pivot swaps into position i: everything left is smaller, everything right is at least as big. Its position is final.
- The recursion sorts each side in place; no extra lists are created.`,
    `- Scan ke dauraan invariant: a[lo:i] < pivot aur a[i:j] ≥ pivot. Chhota a[j] position i par swap hota hai, "chhota" zone badhta hai.
- Aakhir mein pivot position i par swap hota hai: left ka sab chhota, right ka sab kam se kam utna bada. Uski jagah final hai.
- Recursion har taraf ko jagah par sort karti hai; koi extra list nahi banti.`),
  ex('Quickselect: k-th smallest in O(n) on average', 'Quickselect: ausatan O(n) mein k-va sabse chhota', c`import random

def quickselect(nums, k):                 # k is 1-based
    a = nums[:]
    lo, hi = 0, len(a) - 1
    target = k - 1
    while True:
        r = random.randint(lo, hi)        # random pivot avoids the O(n^2) trap
        a[r], a[hi] = a[hi], a[r]
        pivot, i = a[hi], lo
        for j in range(lo, hi):
            if a[j] < pivot:
                a[i], a[j] = a[j], a[i]
                i += 1
        a[i], a[hi] = a[hi], a[i]
        if i == target:
            return a[i]
        if i < target:
            lo = i + 1                    # the answer is on the right side only
        else:
            hi = i - 1

print(quickselect([7, 10, 4, 3, 20, 15], 3), quickselect([5, 5, 5], 2))`,
    `- After one partition the pivot sits at its sorted index i. If i is the target we are done; otherwise only one side can contain the answer, so we continue there (a loop, no recursion).
- Expected work n + n/2 + n/4 + … ≈ 2n = O(n). A random pivot makes the bad O(n²) case extremely unlikely.`,
    `- Ek partition ke baad pivot apne sorted index i par hota hai. Agar i target hai to ho gaya; warna sirf ek taraf jawab ho sakta hai, isliye wahan jaari rakhte hain (loop, recursion nahi).
- Expected kaam n + n/2 + n/4 + … ≈ 2n = O(n). Random pivot bure O(n²) case ko bahut kam sambhav banata hai.`),
  tip(`For "top k" in real code, \`heapq.nsmallest(k, data)\` (O(n log k)) or simply sorting is usually fine. Quickselect is what you write when an interviewer asks for O(n) average without sorting.`,
    `Asli code mein "top k" ke liye \`heapq.nsmallest(k, data)\` (O(n log k)) ya bas sort karna aksar theek hai. Quickselect tab likhte ho jab interviewer bina sorting ke ausat O(n) maange.`),
  warn(`With Lomuto and a fixed last-element pivot, an already-sorted list gives the worst case: every partition peels off one element, O(n²) time and n levels of recursion (Python's recursion limit is about 1000).`,
    `Lomuto aur fixed aakhri-element pivot ke saath pehle se sorted list worst case deti hai: har partition ek element alag karta hai, O(n²) time aur recursion ke n levels (Python ki recursion limit lagbhag 1000 hai).`),

  quiz(
    mcq('After a partition step, where is the pivot?', 'Partition step ke baad pivot kahan hai?', [['In its final sorted position', 'Apni aakhri sorted jagah par'], ['At index 0', 'Index 0 par'], ['In the middle of the list', 'List ke beech mein']], 0, 'Smaller items left, larger right.', 'Chhote left, bade right.'),
    mcq('Average time of quickselect?', 'Quickselect ka ausat time?', ['O(n)', 'O(n log n)', 'O(log n)', 'O(n²)'], 0, 'n + n/2 + n/4 + … ≈ 2n.', 'n + n/2 + n/4 + … ≈ 2n.'),
    mcq('Which input is worst for quick sort with last-element pivot?', 'Aakhri-element pivot wale quick sort ke liye kaunsa input sabse bura?', [['An already sorted list', 'Pehle se sorted list'], ['A random list', 'Random list'], ['A list of two items', 'Do items ki list']], 0, 'Each partition removes only the pivot.', 'Har partition sirf pivot hataata hai.'),
    mcq('Many equal keys make plain quick sort slow. The fix is…', 'Bahut barabar keys saade quick sort ko dheema karti hain. Ilaaj…', [['3-way partitioning (<, =, >)', '3-way partitioning (<, =, >)'], ['Bubble sort', 'Bubble sort'], ['A bigger recursion limit', 'Badi recursion limit']], 0, 'Equal keys are finished in one pass.', 'Barabar keys ek pass mein khatam.'),
    out('a = [4, 1, 3, 2]\npivot, i = a[-1], 0\nfor j in range(len(a) - 1):\n    if a[j] < pivot:\n        a[i], a[j] = a[j], a[i]\n        i += 1\na[i], a[-1] = a[-1], a[i]\nprint(a, i)', '[1, 2, 3, 4] 1', 'One Lomuto partition with pivot 2.', 'Pivot 2 ke saath ek Lomuto partition.'),
  ),

  h('Practice: partitioning and quick sort', 'Practice: partitioning aur quick sort'),
  fn({ en: 'Perform **one Lomuto partition** of the whole list with the last element as pivot. Return a tuple (the partitioned list, the pivot\'s final index).', hi: 'Aakhri element ko pivot lekar poori list ka **ek Lomuto partition** karo. Tuple (partition ki hui list, pivot ka aakhri index) return karo.', sig: 'lomuto_partition(nums)', one: true, forbid: NOSORT,
    sol: c`def lomuto_partition(nums):
    a = nums[:]
    lo, hi = 0, len(a) - 1
    pivot, i = a[hi], lo
    for j in range(lo, hi):
        if a[j] < pivot:
            a[i], a[j] = a[j], a[i]
            i += 1
    a[i], a[hi] = a[hi], a[i]
    return a, i`, gen: 'rand_list(R, R.randint(1, 9), lo=0, hi=9)', ex: ['lomuto_partition([10, 80, 30, 90, 40, 50, 70]) == ([10, 30, 40, 50, 70, 90, 80], 4)'] }),
  fn({ en: 'Perform **one Hoare partition** with pivot = first element: i starts before the list, j after it; repeatedly move i right while a[i] < pivot and j left while a[j] > pivot (each after one step); if i < j swap, else stop and return j. Return a tuple (the list after partitioning, j).', hi: 'Pivot = pehla element lekar **ek Hoare partition** karo: i list se pehle, j uske baad shuru; baar-baar i ko right le jao jab tak a[i] < pivot aur j ko left jab tak a[j] > pivot (har ek ek kadam ke baad); agar i < j to swap, warna ruko aur j return karo. Tuple (partition ke baad list, j) return karo.', sig: 'hoare_partition(nums)', one: true, forbid: NOSORT,
    sol: c`def hoare_partition(nums):
    a = nums[:]
    pivot = a[0]
    i, j = -1, len(a)
    while True:
        i += 1
        while a[i] < pivot:
            i += 1
        j -= 1
        while a[j] > pivot:
            j -= 1
        if i >= j:
            return a, j
        a[i], a[j] = a[j], a[i]`, gen: 'rand_list(R, R.randint(1, 9), lo=0, hi=9)', ex: ['hoare_partition([5, 3, 8, 4, 2, 7, 1, 10]) == ([1, 3, 2, 4, 8, 7, 5, 10], 3)'] }),
  fn({ en: 'Sort the list with **quick sort** using Lomuto partition (last element pivot), working in place on a copy, and return it. No built-in sorting.', hi: 'Lomuto partition (aakhri element pivot) wale **quick sort** se list sort karo, copy par jagah par kaam karte hue, aur return karo. Built-in sorting nahi.', sig: 'quick_sort(nums)', one: true, forbid: NOSORT,
    sol: c`def quick_sort(nums):
    a = nums[:]
    def qs(lo, hi):
        if lo >= hi:
            return
        pivot, i = a[hi], lo
        for j in range(lo, hi):
            if a[j] < pivot:
                a[i], a[j] = a[j], a[i]
                i += 1
        a[i], a[hi] = a[hi], a[i]
        qs(lo, i - 1)
        qs(i + 1, hi)
    qs(0, len(a) - 1)
    return a`, ref: c`def quick_sort(nums):
    return sorted(nums)`, gen: 'rand_list(R, nmax=20)', ex: ['quick_sort([10, 7, 8, 9, 1, 5]) == [1, 5, 7, 8, 9, 10]', 'quick_sort([]) == []'] }),
  fn({ en: 'Return the number of element comparisons (a[j] < pivot) made by the Lomuto quick sort above (last-element pivot) on `nums`. On a sorted list of n distinct items this is n(n − 1)/2.', hi: 'Upar wala Lomuto quick sort (aakhri-element pivot) `nums` par kitne element comparisons (a[j] < pivot) karta hai. n alag items ki sorted list par ye n(n − 1)/2 hai.', sig: 'quick_sort_comparisons(nums)', one: true,
    sol: c`def quick_sort_comparisons(nums):
    a = nums[:]
    count = 0
    def qs(lo, hi):
        nonlocal count
        if lo >= hi:
            return
        pivot, i = a[hi], lo
        for j in range(lo, hi):
            count += 1
            if a[j] < pivot:
                a[i], a[j] = a[j], a[i]
                i += 1
        a[i], a[hi] = a[hi], a[i]
        qs(lo, i - 1)
        qs(i + 1, hi)
    qs(0, len(a) - 1)
    return count`, gen: 'R.choice([sorted(R.sample(range(30), R.randint(0, 10))), R.sample(range(30), R.randint(0, 10))])', ex: ['quick_sort_comparisons([1, 2, 3, 4, 5]) == 10', 'quick_sort_comparisons([3, 1, 2]) == 2'] }),
  fn({ en: 'Sort a list with many repeated values using **3-way quick sort** (partition into < pivot, = pivot, > pivot and recurse only on the outer parts). Tested on 3·10⁴ values from {0, 1, 2, 3}, where two-way Lomuto would be quadratic. Use a random pivot.', hi: 'Bahut dohraayi values wali list ko **3-way quick sort** se sort karo (< pivot, = pivot, > pivot mein partition aur sirf bahar ke hisson par recurse). {0, 1, 2, 3} ki 3·10⁴ values par test, jahan two-way Lomuto quadratic hota. Random pivot use karo.', sig: 'quick_sort_3way(nums)', one: true, forbid: NOSORT,
    sol: c`import random

def quick_sort_3way(nums):
    a = nums[:]
    stack = [(0, len(a) - 1)]            # explicit stack: no recursion limit worries
    while stack:
        lo, hi = stack.pop()
        if lo >= hi:
            continue
        pivot = a[random.randint(lo, hi)]
        lt, i, gt = lo, lo, hi           # a[lo:lt] < p, a[lt:i] == p, a[gt+1:hi+1] > p
        while i <= gt:
            if a[i] < pivot:
                a[lt], a[i] = a[i], a[lt]
                lt += 1
                i += 1
            elif a[i] > pivot:
                a[i], a[gt] = a[gt], a[i]
                gt -= 1
            else:
                i += 1
        stack.append((lo, lt - 1))
        stack.append((gt + 1, hi))
    return a`, ref: c`def quick_sort_3way(nums):
    return sorted(nums)`, gen: 'rand_list(R, R.randint(0, 20), lo=0, hi=3)', big: '[R.randint(0, 3) for _ in range(30000)]', limit: 3, ex: ['quick_sort_3way([2, 0, 2, 1, 1, 0, 3, 3, 0]) == [0, 0, 0, 1, 1, 2, 2, 3, 3]'] }),

  h('Practice: quickselect and medians', 'Practice: quickselect aur medians'),
  fn({ en: 'Return the k-th smallest element (1-based) with **quickselect** (random pivot), average O(n). No sorting or heapq.', hi: '**Quickselect** (random pivot) se k-va sabse chhota element (1-based), ausat O(n). Sorting ya heapq nahi.', sig: 'kth_smallest(nums, k)', forbid: NOSORT.concat(['min', 'max']),
    sol: c`import random

def kth_smallest(nums, k):
    a = nums[:]
    lo, hi, target = 0, len(a) - 1, k - 1
    while True:
        r = random.randint(lo, hi)
        a[r], a[hi] = a[hi], a[r]
        pivot, i = a[hi], lo
        for j in range(lo, hi):
            if a[j] < pivot:
                a[i], a[j] = a[j], a[i]
                i += 1
        a[i], a[hi] = a[hi], a[i]
        if i == target:
            return a[i]
        if i < target:
            lo = i + 1
        else:
            hi = i - 1`, ref: c`def kth_smallest(nums, k):
    return sorted(nums)[k - 1]`, gen: '(lambda a: (a, R.randint(1, len(a))))(rand_list(R, R.randint(1, 12)))', big: '([R.randint(0, 10**9) for _ in range(100000)], 50000)', limit: 3, ex: ['kth_smallest([7, 10, 4, 3, 20, 15], 3) == 7', 'kth_smallest([5, 5, 5], 2) == 5'] }),
  fn({ en: 'Return the k-th largest element using quickselect (it is the (n − k + 1)-th smallest). No sorting or heapq.', hi: 'Quickselect se k-va sabse bada element (ye (n − k + 1)-va sabse chhota hai). Sorting ya heapq nahi.', sig: 'find_kth_largest(nums, k)', forbid: NOSORT,
    sol: c`import random

def find_kth_largest(nums, k):
    a = nums[:]
    lo, hi, target = 0, len(a) - 1, len(nums) - k
    while True:
        r = random.randint(lo, hi)
        a[r], a[hi] = a[hi], a[r]
        pivot, i = a[hi], lo
        for j in range(lo, hi):
            if a[j] < pivot:
                a[i], a[j] = a[j], a[i]
                i += 1
        a[i], a[hi] = a[hi], a[i]
        if i == target:
            return a[i]
        if i < target:
            lo = i + 1
        else:
            hi = i - 1`, ref: c`def find_kth_largest(nums, k):
    return sorted(nums, reverse=True)[k - 1]`, gen: '(lambda a: (a, R.randint(1, len(a))))(rand_list(R, R.randint(1, 12)))', ex: ['find_kth_largest([7, -17, -13, -17, -20, -14, -5, 19, -11], 3) == -5', 'find_kth_largest([0, -1, 20, 16, 9, 16], 5) == 0'] }),
  fn({ en: 'Return the median of an unsorted list as a float (the mean of the two middle values when the length is even), using quickselect (no sorting).', hi: 'Unsorted list ka median float mein (lambai even ho to do beech wali values ka ausat), quickselect se (sorting nahi).', sig: 'median_quickselect(nums)', one: true, mode: 'float', forbid: NOSORT,
    sol: c`import random

def median_quickselect(nums):
    def select(k):                         # k-th smallest, 0-based
        a = nums[:]
        lo, hi = 0, len(a) - 1
        while True:
            r = random.randint(lo, hi)
            a[r], a[hi] = a[hi], a[r]
            pivot, i = a[hi], lo
            for j in range(lo, hi):
                if a[j] < pivot:
                    a[i], a[j] = a[j], a[i]
                    i += 1
            a[i], a[hi] = a[hi], a[i]
            if i == k:
                return a[i]
            if i < k:
                lo = i + 1
            else:
                hi = i - 1
    n = len(nums)
    if n % 2:
        return float(select(n // 2))
    return (select(n // 2 - 1) + select(n // 2)) / 2`, ref: c`import statistics

def median_quickselect(nums):
    return float(statistics.median(nums))`, gen: 'rand_list(R, R.randint(1, 12))', ex: ['median_quickselect([3, 1, 2]) == 2.0', 'median_quickselect([4, 1, 3, 2]) == 2.5'] }),
  fn({ en: 'Return the k points closest to the origin (Euclidean distance; compare squared distances). Any order of the k points is accepted; the k-th distance is unique in the tests.', hi: 'Origin ke sabse paas ke k points (Euclidean doori; squared doori compare karo). k points ka koi bhi kram chalega; tests mein k-vi doori unique hai.', sig: 'k_closest(points, k)', mode: 'sorted',
    sol: c`import random

def k_closest(points, k):
    pts = points[:]
    d = lambda p: p[0] * p[0] + p[1] * p[1]
    lo, hi = 0, len(pts) - 1
    while lo < hi:                      # quickselect on squared distance
        r = random.randint(lo, hi)
        pts[r], pts[hi] = pts[hi], pts[r]
        pivot, i = d(pts[hi]), lo
        for j in range(lo, hi):
            if d(pts[j]) < pivot:
                pts[i], pts[j] = pts[j], pts[i]
                i += 1
        pts[i], pts[hi] = pts[hi], pts[i]
        if i == k - 1:
            break
        if i < k - 1:
            lo = i + 1
        else:
            hi = i - 1
    return pts[:k]`, ref: c`def k_closest(points, k):
    return sorted(points, key=lambda p: p[0] ** 2 + p[1] ** 2)[:k]`, gen: '(lambda ds: ([[R.choice([1, -1]) * d, 0] if R.random() < 0.5 else [0, R.choice([1, -1]) * d] for d in ds], R.randint(1, len(ds))))(R.sample(range(0, 10), R.randint(1, 7)))', cases: '[([[-5, 0], [3, 0], [-9, 0]], 2), ([[0, 0], [0, 9]], 1)]' }),
  fn({ en: 'One move adds or subtracts 1 from an element. Return the minimum moves to make all elements equal: move everything to the median (find it with quickselect).', hi: 'Ek move kisi element mein 1 jodta ya ghatata hai. Saare elements barabar karne ke kam se kam moves: sab ko median par le jao (quickselect se dhoondho).', sig: 'min_moves_to_median(nums)', one: true,
    sol: c`import random

def min_moves_to_median(nums):
    a = nums[:]
    k = len(a) // 2
    lo, hi = 0, len(a) - 1
    while True:
        r = random.randint(lo, hi)
        a[r], a[hi] = a[hi], a[r]
        pivot, i = a[hi], lo
        for j in range(lo, hi):
            if a[j] < pivot:
                a[i], a[j] = a[j], a[i]
                i += 1
        a[i], a[hi] = a[hi], a[i]
        if i == k:
            break
        if i < k:
            lo = i + 1
        else:
            hi = i - 1
    m = a[k]
    return sum(abs(x - m) for x in nums)`, ref: c`def min_moves_to_median(nums):
    return min(sum(abs(x - t) for x in nums) for t in range(min(nums), max(nums) + 1))`, gen: 'rand_list(R, R.randint(1, 10), lo=-10, hi=10)', ex: ['min_moves_to_median([10, 7, -5, -5, -5, -9, 2, -8, -6, -3]) == 44', 'min_moves_to_median([-8, -3, 6, 0, -4, 4, 8]) == 33'] }),
  fn({ en: 'Friends live at the cells with 1 in the grid. Find a meeting cell minimising the total Manhattan distance and return that total. Rows and columns are independent: meet at the median row and the median column.', hi: 'Dost grid ke 1 wale cells par rehte hain. Kul Manhattan doori minimum karne wala milne ka cell dhoondho aur wo kul doori return karo. Rows aur columns alag-alag hain: median row aur median column par milo.', sig: 'min_total_distance(grid)', one: true,
    sol: c`def min_total_distance(grid):
    rows = [r for r, row in enumerate(grid) for v in row if v]
    cols = sorted(c for row in grid for c, v in enumerate(row) if v)
    mr, mc = rows[len(rows) // 2], cols[len(cols) // 2]
    return sum(abs(r - mr) for r in rows) + sum(abs(c - mc) for c in cols)`, ref: c`def min_total_distance(grid):
    people = [(r, c) for r, row in enumerate(grid) for c, v in enumerate(row) if v]
    return min(sum(abs(r - i) + abs(c - j) for r, c in people) for i in range(len(grid)) for j in range(len(grid[0])))`, gen: '(lambda r, c: (lambda g: g if any(any(row) for row in g) else [[1] + row[1:] for row in g[:1]] + g[1:])([[R.choice([0, 0, 1]) for _ in range(c)] for _ in range(r)]))(R.randint(1, 5), R.randint(1, 5))', ex: ['min_total_distance([[1, 1, 0], [0, 0, 1], [0, 0, 0], [0, 0, 0]]) == 3', 'min_total_distance([[0], [1], [0], [1], [0]]) == 2'] }),
  fn({ en: 'Rearrange the list so that nums[0] ≤ nums[1] ≥ nums[2] ≤ nums[3] ≥ … in one pass: at each i, swap nums[i] and nums[i + 1] if they break the rule. Any valid answer is accepted.', hi: 'List ko aise sajao ki nums[0] ≤ nums[1] ≥ nums[2] ≤ nums[3] ≥ … ek pass mein: har i par agar niyam toote to nums[i] aur nums[i + 1] swap karo. Koi bhi sahi jawab chalega.', sig: 'wiggle_sort(nums)', one: true,
    mode: 'lambda g, w, a: isinstance(g, list) and sorted(g) == sorted(a[0]) and all((g[i] <= g[i + 1]) if i % 2 == 0 else (g[i] >= g[i + 1]) for i in range(len(g) - 1))',
    sol: c`def wiggle_sort(nums):
    a = nums[:]
    for i in range(len(a) - 1):
        if (i % 2 == 0 and a[i] > a[i + 1]) or (i % 2 == 1 and a[i] < a[i + 1]):
            a[i], a[i + 1] = a[i + 1], a[i]
    return a`, gen: 'rand_list(R, R.randint(0, 10), lo=0, hi=6)', cases: '[[4, 5, 0, 6, 4, 0, 2, 2], [1, 1, 5, 1]]' }),
  fn({ en: 'Rearrange so that nums[0] < nums[1] > nums[2] < nums[3] > … (strict). A valid answer exists in the tests. Simple method: sort, split at the middle, and interleave the two halves from their ends (smaller half reversed into even slots, larger half reversed into odd slots).', hi: 'Aise sajao ki nums[0] < nums[1] > nums[2] < nums[3] > … (strict). Tests mein sahi jawab maujood hai. Saral tareeka: sort karo, beech se todo, aur dono aadhon ko unke siron se interleave karo (chhota aadha ulta even slots mein, bada aadha ulta odd slots mein).', sig: 'wiggle_sort_strict(nums)', one: true,
    mode: 'lambda g, w, a: isinstance(g, list) and sorted(g) == sorted(a[0]) and all((g[i] < g[i + 1]) if i % 2 == 0 else (g[i] > g[i + 1]) for i in range(len(g) - 1))',
    sol: c`def wiggle_sort_strict(nums):
    a = sorted(nums)
    half = (len(a) + 1) // 2
    small, large = a[:half][::-1], a[half:][::-1]
    out = []
    for i in range(len(a)):
        out.append(small[i // 2] if i % 2 == 0 else large[i // 2])
    return out`, gen: '(lambda n: (lambda small, large: R.sample(small + large, n))(*(lambda base: (base[:(n + 1) // 2], [x + 10 for x in base[(n + 1) // 2:]]))(sorted(R.choice([0, 1, 2]) for _ in range(n)))))(R.randint(1, 9))', cases: '[[1, 0, 11, 1, 1, 12, 12], [0, 11, 11, 0]]' }),
  fn({ en: 'Numbers are given as digit strings (no leading zeros, possibly huge). Return the k-th largest as a string. Compare by (length, string).', hi: 'Numbers digit strings ke roop mein hain (aage zeros nahi, bahut bade ho sakte hain). k-va sabse bada string mein return karo. (lambai, string) se compare karo.', sig: 'kth_largest_number(nums, k)',
    sol: c`def kth_largest_number(nums, k):
    return sorted(nums, key=lambda s: (len(s), s), reverse=True)[k - 1]`, ref: c`def kth_largest_number(nums, k):
    return str(sorted(map(int, nums), reverse=True)[k - 1])`, gen: '(lambda a: (a, R.randint(1, len(a))))([str(R.randint(0, 10**R.randint(1, 20))) for _ in range(R.randint(1, 7))])', ex: ['kth_largest_number([\'7686765510828695\', \'0\'], 1) == \'7686765510828695\'', 'kth_largest_number([\'5\', \'66248760668\'], 2) == \'5\''] }),
  fn({ en: 'Let m be the median: the element at index (n − 1) // 2 of the sorted list. Value a is stronger than b if |a − m| > |b − m|, or equal and a > b. Return the k strongest values, strongest first.', hi: 'm median ho: sorted list ka index (n − 1) // 2 wala element. Value a, b se zyada strong hai agar |a − m| > |b − m|, ya barabar ho aur a > b. Sabse strong k values, sabse strong pehle.', sig: 'get_strongest(arr, k)',
    sol: c`def get_strongest(arr, k):
    a = sorted(arr)
    m = a[(len(a) - 1) // 2]
    i, j, out = 0, len(a) - 1, []
    while len(out) < k:               # the strongest are at the two ends
        if abs(a[j] - m) >= abs(a[i] - m):
            out.append(a[j]); j -= 1
        else:
            out.append(a[i]); i += 1
    return out`, ref: c`def get_strongest(arr, k):
    m = sorted(arr)[(len(arr) - 1) // 2]
    return sorted(arr, key=lambda x: (abs(x - m), x), reverse=True)[:k]`, gen: '(lambda a: (a, R.randint(1, len(a))))(rand_list(R, R.randint(1, 9), lo=-6, hi=6))', ex: ['get_strongest([4, 6, 6, 2, 2, -4, 3, 3, -1], 4) == [-4, -1, 6, 6]', 'get_strongest([5, 3, -4, 3], 3) == [-4, 5, 3]'] }),
);
