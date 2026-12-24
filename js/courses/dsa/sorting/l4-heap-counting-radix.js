// DSA › Sorting › 4. Heap sort and linear-time sorts (counting, radix, bucket). Original lesson for CodeSeekho.
import { c, p, h, tip, warn, ex, show, quiz, mcq, out, fn, lesson } from '../kit.js';

const NOSORT = ['sorted', 'sort', 'heapq'];

export default lesson('heap-counting-radix', 'Heap sort, counting sort, radix sort and bucket sort', 'Heap sort, counting sort, radix sort aur bucket sort',
  p(`**Heap sort** stores the list as a **binary max-heap** inside the array itself: the children of index i are 2i + 1 and 2i + 2, and every parent is ≥ its children. Build the heap in O(n) by "sifting down" from the last parent to the root; then repeatedly swap the maximum (index 0) to the end and sift the new root down. O(n log n) in every case, O(1) extra memory, not stable. (Heaps get their own section later.)

Comparison sorts can't beat O(n log n), but if you know something about the **keys**, you don't have to compare:

- **Counting sort**: keys are integers in a small range [0, k]. Count each value, turn the counts into starting positions with a prefix sum, and place items. O(n + k), and **stable** if you place items in input order.
- **Radix sort (LSD)**: sort numbers digit by digit, from the least significant digit to the most, each time with a stable counting sort. O(d·(n + b)) for d digits in base b. Used for fixed-length keys: IDs, dates, IP addresses, strings of equal length.
- **Bucket sort**: values spread roughly uniformly over a range (like floats in [0, 1)). Drop each into one of n buckets, sort each small bucket, concatenate. O(n) on average.

These ideas appear in databases (counting/radix sorts on integer columns), GPUs (parallel radix sort), and in "O(n)" interview tricks like the maximum-gap problem.`,
    `**Heap sort** list ko array ke andar hi **binary max-heap** ki tarah rakhta hai: index i ke bachche 2i + 1 aur 2i + 2 hain, aur har parent apne bachchon se ≥ hai. Aakhri parent se root tak "sift down" karke heap O(n) mein banao; phir baar-baar maximum (index 0) ko aakhir mein swap karo aur naye root ko sift down karo. Har case mein O(n log n), O(1) extra memory, stable nahi. (Heaps ka apna section aage hai.)

Comparison sorts O(n log n) se behtar nahi ho sakte, lekin agar **keys** ke baare mein kuch pata ho to compare karna zaroori nahi:

- **Counting sort**: keys chhoti range [0, k] ke integers hain. Har value gino, counts ko prefix sum se shuruaati positions banao, aur items rakho. O(n + k), aur input kram mein rakho to **stable**.
- **Radix sort (LSD)**: numbers ko digit dar digit sort karo, sabse kam significant se sabse zyada tak, har baar stable counting sort se. Base b mein d digits ke liye O(d·(n + b)). Fixed-length keys ke liye: IDs, dates, IP addresses, barabar lambai ki strings.
- **Bucket sort**: values ek range mein lagbhag barabar faili hain (jaise [0, 1) ke floats). Har ek ko n buckets mein se ek mein daalo, har chhota bucket sort karo, jodo. Ausat O(n).

Ye ideas databases (integer columns par counting/radix sorts), GPUs (parallel radix sort), aur maximum-gap jaise "O(n)" interview tricks mein dikhte hain.`),

  h('Heap sort in place', 'Jagah par heap sort'),
  ex('Build a max-heap and sort', 'Max-heap banao aur sort karo', c`def sift_down(a, i, n):
    while True:
        largest, l, r = i, 2 * i + 1, 2 * i + 2
        if l < n and a[l] > a[largest]:
            largest = l
        if r < n and a[r] > a[largest]:
            largest = r
        if largest == i:
            return
        a[i], a[largest] = a[largest], a[i]
        i = largest                       # keep sifting the same value down

def heap_sort(nums):
    a = nums[:]
    n = len(a)
    for i in range(n // 2 - 1, -1, -1):   # build: from the last parent up to the root
        sift_down(a, i, n)
    print("heap:", a)
    for end in range(n - 1, 0, -1):
        a[0], a[end] = a[end], a[0]       # move the max to its final place
        sift_down(a, 0, end)              # restore the heap on a[:end]
    return a

print(heap_sort([4, 10, 3, 5, 1]))`,
    `- In the array, node i's children are 2i + 1 and 2i + 2. Leaves (the second half) are already heaps, so building starts at the last parent, n // 2 − 1.
- \`sift_down\` swaps a value with its larger child until both children are smaller. Building costs O(n) overall; each of the n extractions costs O(log n).
- After building, a[0] is the maximum (10). Swapping it to the end and shrinking the heap places the largest items from the back forward.`,
    `- Array mein node i ke bachche 2i + 1 aur 2i + 2 hain. Leaves (doosra aadha) pehle se heaps hain, isliye banana aakhri parent n // 2 − 1 se shuru hota hai.
- \`sift_down\` value ko uske bade bachche se tab tak swap karta hai jab tak dono bachche chhote na hon. Banana kul O(n) leta hai; n extractions mein se har ek O(log n).
- Banane ke baad a[0] maximum (10) hai. Use aakhir mein swap karke heap chhota karne se sabse bade items peeche se aage jagah paate hain.`),

  h('Counting and radix sort', 'Counting aur radix sort'),
  ex('Stable counting sort, then LSD radix sort', 'Stable counting sort, phir LSD radix sort', c`def counting_sort_by(items, key, k):
    count = [0] * (k + 1)
    for it in items:
        count[key(it)] += 1
    start, total = [0] * (k + 1), 0
    for v in range(k + 1):               # prefix sums: where each key's block starts
        start[v], total = total, total + count[v]
    out = [None] * len(items)
    for it in items:                     # input order -> stable
        out[start[key(it)]] = it
        start[key(it)] += 1
    return out

def radix_sort(nums):
    a, exp = nums[:], 1
    while a and max(a) // exp > 0:
        a = counting_sort_by(a, lambda x: x // exp % 10, 9)   # sort by one digit
        exp *= 10
    return a

print(counting_sort_by([3, 1, 2, 3, 0], lambda x: x, 3))
print(radix_sort([170, 45, 75, 90, 802, 24, 2, 66]))`,
    `- Counting sort never compares two items; it uses each key as an index. The prefix sums turn counts into the first free slot for every key.
- Placing items in input order keeps equal keys in order: stability is exactly what radix sort needs.
- Radix sort applies the stable counting sort to the ones digit, then tens, then hundreds. After the last pass the numbers are fully sorted, because ties on a higher digit keep the order from the lower digits.`,
    `- Counting sort kabhi do items compare nahi karta; ye har key ko index ki tarah use karta hai. Prefix sums counts ko har key ke pehle khaali slot mein badalte hain.
- Items ko input kram mein rakhne se barabar keys kram mein rehti hain: radix sort ko bilkul yahi stability chahiye.
- Radix sort stable counting sort ko ones digit par, phir tens, phir hundreds par lagata hai. Aakhri pass ke baad numbers poore sorted hain, kyunki oonche digit par barabari neeche ke digits wala kram rakhti hai.`),
  tip(`Counting sort is only worth it when the key range k is not much larger than n. For values up to 10⁹, use radix sort (or just Python's sort).`,
    `Counting sort tabhi faayde ka hai jab key range k, n se bahut badi na ho. 10⁹ tak ki values ke liye radix sort (ya bas Python ka sort) use karo.`),
  warn(`LSD radix sort **depends** on the per-digit sort being stable. With an unstable inner sort, the order established by earlier digits is destroyed.`,
    `LSD radix sort is par **nirbhar** hai ki har digit ka sort stable ho. Unstable andar ke sort se pehle ke digits ka banaya kram toot jaata hai.`),

  quiz(
    mcq('Children of array index i in a binary heap?', 'Binary heap mein array index i ke bachche?', ['2i + 1 and 2i + 2', '2i and 2i + 1', 'i + 1 and i + 2', 'i // 2'], 0, '0-based indexing.', '0-based indexing.'),
    mcq('Counting sort of n integers in [0, k] costs…', '[0, k] ke n integers ka counting sort…', ['O(n + k)', 'O(n log n)', 'O(nk)', 'O(k log k)'], 0, 'One pass to count, one to place.', 'Ek pass ginne, ek rakhne.'),
    mcq('Why must the per-digit sort in LSD radix sort be stable?', 'LSD radix sort mein har digit ka sort stable kyun hona chahiye?', [['To keep the order from earlier (lower) digits', 'Pehle (neeche) ke digits ka kram rakhne'], ['To save memory', 'Memory bachane'], ['To handle negatives', 'Negatives sambhaalne']], 0, 'Ties on the current digit must stay ordered by lower digits.', 'Current digit par barabari neeche ke digits se kram mein rahe.'),
    mcq('Is heap sort stable?', 'Kya heap sort stable hai?', [['No', 'Nahi'], ['Yes', 'Haan']], 0, 'Swaps jump over equal items.', 'Swaps barabar items ke upar se koodte hain.'),
    out('cnt = [0] * 4\nfor x in [3, 0, 3, 1]:\n    cnt[x] += 1\nprint([v for v in range(4) for _ in range(cnt[v])])', '[0, 1, 3, 3]', 'Counting sort of plain integers.', 'Saade integers ka counting sort.'),
  ),

  h('Practice: heap sort', 'Practice: heap sort'),
  fn({ en: 'Build a **max-heap** from the list in O(n) (sift down from index n // 2 − 1 to 0, swapping with the larger child) and return the resulting array.', hi: 'List se O(n) mein **max-heap** banao (index n // 2 − 1 se 0 tak sift down, bade bachche se swap) aur resulting array return karo.', sig: 'build_max_heap(nums)', one: true, forbid: NOSORT,
    sol: c`def build_max_heap(nums):
    a = nums[:]
    n = len(a)
    def sift(i):
        while True:
            big, l, r = i, 2 * i + 1, 2 * i + 2
            if l < n and a[l] > a[big]:
                big = l
            if r < n and a[r] > a[big]:
                big = r
            if big == i:
                return
            a[i], a[big] = a[big], a[i]
            i = big
    for i in range(n // 2 - 1, -1, -1):
        sift(i)
    return a`, gen: 'rand_list(R, R.randint(0, 10), lo=0, hi=20)', ex: ['build_max_heap([4, 10, 3, 5, 1]) == [10, 5, 3, 4, 1]', 'build_max_heap([1, 2, 3]) == [3, 2, 1]'] }),
  fn({ en: 'Return `True` if the list is a valid max-heap (every parent ≥ its children at 2i + 1 and 2i + 2).', hi: 'Agar list valid max-heap hai (har parent 2i + 1 aur 2i + 2 wale bachchon se ≥) to `True`.', sig: 'is_max_heap(nums)', one: true,
    sol: c`def is_max_heap(nums):
    n = len(nums)
    return all(nums[i] >= nums[c] for i in range(n) for c in (2 * i + 1, 2 * i + 2) if c < n)`, gen: 'R.choice([rand_list(R, R.randint(0, 8), lo=0, hi=9), (lambda a: [a[i] for i in range(len(a))])(sorted(rand_list(R, R.randint(0, 8), lo=0, hi=9), reverse=True))])', ex: ['is_max_heap([90, 15, 10, 7, 12, 2]) is True', 'is_max_heap([9, 15, 10, 7, 12, 11]) is False'] }),
  fn({ en: 'Sort the list with **heap sort** (build a max-heap in place, then repeatedly move the max to the end and sift down). Return the sorted list. No built-in sorting or heapq.', hi: '**Heap sort** se list sort karo (jagah par max-heap banao, phir baar-baar max ko aakhir mein le jao aur sift down karo). Sorted list return karo. Built-in sorting ya heapq nahi.', sig: 'heap_sort(nums)', one: true, forbid: NOSORT,
    sol: c`def heap_sort(nums):
    a = nums[:]
    def sift(i, n):
        while True:
            big, l, r = i, 2 * i + 1, 2 * i + 2
            if l < n and a[l] > a[big]:
                big = l
            if r < n and a[r] > a[big]:
                big = r
            if big == i:
                return
            a[i], a[big] = a[big], a[i]
            i = big
    n = len(a)
    for i in range(n // 2 - 1, -1, -1):
        sift(i, n)
    for end in range(n - 1, 0, -1):
        a[0], a[end] = a[end], a[0]
        sift(0, end)
    return a`, ref: c`def heap_sort(nums):
    return sorted(nums)`, gen: 'rand_list(R, nmax=20)', big: '[R.randint(-10**9, 10**9) for _ in range(30000)]', limit: 4, ex: ['heap_sort([12, 11, 13, 5, 6, 7]) == [5, 6, 7, 11, 12, 13]'] }),

  h('Practice: counting, radix and bucket sort', 'Practice: counting, radix aur bucket sort'),
  fn({ en: 'Counting sort: all values are integers in [0, k]. Return the sorted list in O(n + k) without comparisons between elements.', hi: 'Counting sort: saari values [0, k] ke integers hain. Elements ke beech comparisons ke bina O(n + k) mein sorted list return karo.', sig: 'counting_sort(nums, k)', forbid: NOSORT.concat(['min', 'max']),
    sol: c`def counting_sort(nums, k):
    count = [0] * (k + 1)
    for x in nums:
        count[x] += 1
    out = []
    for v in range(k + 1):
        out.extend([v] * count[v])
    return out`, ref: c`def counting_sort(nums, k):
    return sorted(nums)`, gen: '(lambda k: (rand_list(R, lo=0, hi=k), k))(R.randint(0, 9))', big: '([R.randint(0, 100) for _ in range(300000)], 100)', limit: 2, ex: ['counting_sort([4, 2, 2, 8, 3, 3, 1], 8) == [1, 2, 2, 3, 3, 4, 8]'] }),
  fn({ en: '**Stable** counting sort of (key, label) pairs with keys in [0, k]: compute starting positions with prefix sums and place items in input order.', hi: 'Keys [0, k] wale (key, label) jodon ka **stable** counting sort: prefix sums se shuruaati positions nikaalo aur items input kram mein rakho.', sig: 'stable_counting_sort(pairs, k)', forbid: NOSORT,
    sol: c`def stable_counting_sort(pairs, k):
    count = [0] * (k + 1)
    for key, _ in pairs:
        count[key] += 1
    start, total = [0] * (k + 1), 0
    for v in range(k + 1):
        start[v], total = total, total + count[v]
    out = [None] * len(pairs)
    for p in pairs:
        out[start[p[0]]] = p
        start[p[0]] += 1
    return out`, ref: c`def stable_counting_sort(pairs, k):
    return sorted(pairs, key=lambda p: p[0])`, gen: '(lambda k: ([(R.randint(0, k), ch) for ch in rand_str(R, R.randint(0, 9), "abcdefghij")], k))(R.randint(0, 4))', ex: ['stable_counting_sort([(1, "x"), (0, "y"), (1, "z"), (0, "w")], 1) == [(0, "y"), (0, "w"), (1, "x"), (1, "z")]'] }),
  fn({ en: 'Counting sort for integers that may be **negative**: shift by the minimum so keys start at 0. Return the sorted list in O(n + range).', hi: '**Negative** ho sakne wale integers ke liye counting sort: minimum se khiskaao taaki keys 0 se shuru hon. O(n + range) mein sorted list.', sig: 'counting_sort_signed(nums)', one: true, forbid: NOSORT,
    sol: c`def counting_sort_signed(nums):
    if not nums:
        return []
    lo, hi = min(nums), max(nums)
    count = [0] * (hi - lo + 1)
    for x in nums:
        count[x - lo] += 1
    out = []
    for offset, c in enumerate(count):
        out.extend([offset + lo] * c)
    return out`, ref: c`def counting_sort_signed(nums):
    return sorted(nums)`, gen: 'rand_list(R, lo=-10, hi=10)', ex: ['counting_sort_signed([-5, -10, 0, -3, 8, 5, -1, 10]) == [-10, -5, -3, -1, 0, 5, 8, 10]'] }),
  fn({ en: '**LSD radix sort** for non-negative integers in base 10, using a stable distribution by each digit (list of 10 buckets, appended in order). Return the sorted list. No built-in sorting.', hi: 'Base 10 mein non-negative integers ke liye **LSD radix sort**, har digit se stable distribution (10 buckets ki list, kram se append). Sorted list return karo. Built-in sorting nahi.', sig: 'radix_sort(nums)', one: true, forbid: NOSORT,
    sol: c`def radix_sort(nums):
    a = nums[:]
    if not a:
        return a
    exp = 1
    while max(a) // exp > 0:
        buckets = [[] for _ in range(10)]
        for x in a:
            buckets[x // exp % 10].append(x)     # appending in order keeps it stable
        a = [x for b in buckets for x in b]
        exp *= 10
    return a`, ref: c`def radix_sort(nums):
    return sorted(nums)`, gen: '[R.randint(0, 10**R.randint(1, 6)) for _ in range(R.randint(0, 12))]', big: '[R.randint(0, 10**9) for _ in range(50000)]', limit: 4, ex: ['radix_sort([170, 45, 75, 90, 802, 24, 2, 66]) == [2, 24, 45, 66, 75, 90, 170, 802]', 'radix_sort([0, 0]) == [0, 0]'] }),
  fn({ en: 'Radix-sort strings of **equal length** over a–z: stable distribution by the last character, then the second last, …, then the first. Return the sorted list.', hi: 'a–z par **barabar lambai** ki strings ko radix-sort karo: aakhri character se stable distribution, phir upaanty, …, phir pehla. Sorted list return karo.', sig: 'radix_sort_strings(words)', one: true, forbid: NOSORT,
    sol: c`def radix_sort_strings(words):
    a = words[:]
    if not a:
        return a
    for pos in range(len(a[0]) - 1, -1, -1):
        buckets = [[] for _ in range(26)]
        for w in a:
            buckets[ord(w[pos]) - 97].append(w)
        a = [w for b in buckets for w in b]
    return a`, ref: c`def radix_sort_strings(words):
    return sorted(words)`, gen: '(lambda L: [rand_str(R, L, "abcz") for _ in range(R.randint(0, 8))])(R.randint(1, 4))', ex: ['radix_sort_strings(["cab", "abc", "bca", "aab"]) == ["aab", "abc", "bca", "cab"]'] }),
  fn({ en: '**Bucket sort** for floats in [0, 1): put each value x into bucket int(x · n) of n buckets, sort each bucket (insertion sort), and concatenate. Return the sorted list.', hi: '[0, 1) ke floats ke liye **bucket sort**: har value x ko n buckets mein se bucket int(x · n) mein daalo, har bucket sort karo (insertion sort), aur jodo. Sorted list return karo.', sig: 'bucket_sort(nums)', one: true, forbid: NOSORT,
    sol: c`def bucket_sort(nums):
    n = len(nums)
    buckets = [[] for _ in range(n)]
    for x in nums:
        buckets[int(x * n)].append(x)
    out = []
    for b in buckets:
        for i in range(1, len(b)):                # insertion sort inside the bucket
            key, j = b[i], i - 1
            while j >= 0 and b[j] > key:
                b[j + 1] = b[j]
                j -= 1
            b[j + 1] = key
        out.extend(b)
    return out`, ref: c`def bucket_sort(nums):
    return sorted(nums)`, gen: '[round(R.random(), 3) for _ in range(R.randint(0, 12))]', ex: ['bucket_sort([0.897, 0.565, 0.656, 0.1234, 0.665, 0.3434]) == [0.1234, 0.3434, 0.565, 0.656, 0.665, 0.897]'] }),
  fn({ en: 'Sort a list containing values 1..k ("k colours") in O(n + k) with counting. Return the sorted list. (A generalised Dutch flag.)', hi: '1..k values ("k rang") wali list ko counting se O(n + k) mein sort karo. Sorted list return karo. (Dutch flag ka general roop.)', sig: 'sort_k_colors(colors, k)', forbid: NOSORT,
    sol: c`def sort_k_colors(colors, k):
    count = [0] * (k + 1)
    for c in colors:
        count[c] += 1
    return [v for v in range(1, k + 1) for _ in range(count[v])]`, ref: c`def sort_k_colors(colors, k):
    return sorted(colors)`, gen: '(lambda k: (rand_list(R, lo=1, hi=k), k))(R.randint(1, 5))', ex: ['sort_k_colors([3, 2, 2, 1, 4], 4) == [1, 2, 2, 3, 4]'] }),
  fn({ en: 'Return the maximum difference between successive elements in sorted order (0 if fewer than 2 elements), in O(n) with buckets: with n − 1 gaps over [min, max], the maximum gap is at least ceil((max − min)/(n − 1)), so it never occurs inside one bucket of that size; compare each bucket\'s min with the previous non-empty bucket\'s max.', hi: 'Sorted kram mein lagaatar elements ka maximum farak (2 se kam elements ho to 0), buckets se O(n) mein: [min, max] par n − 1 gaps ke saath maximum gap kam se kam ceil((max − min)/(n − 1)) hai, isliye ye us size ke ek bucket ke andar nahi hota; har bucket ka min pichhle non-empty bucket ke max se compare karo.', sig: 'maximum_gap(nums)', one: true, forbid: NOSORT,
    sol: c`def maximum_gap(nums):
    n = len(nums)
    if n < 2:
        return 0
    lo, hi = min(nums), max(nums)
    if lo == hi:
        return 0
    size = max(1, (hi - lo) // (n - 1))
    count = (hi - lo) // size + 1
    bmin = [None] * count
    bmax = [None] * count
    for x in nums:
        b = (x - lo) // size
        bmin[b] = x if bmin[b] is None else min(bmin[b], x)
        bmax[b] = x if bmax[b] is None else max(bmax[b], x)
    best, prev = 0, bmax[0]
    for b in range(1, count):
        if bmin[b] is not None:
            best = max(best, bmin[b] - prev)
            prev = bmax[b]
    return best`, ref: c`def maximum_gap(nums):
    a = sorted(nums)
    return max((y - x for x, y in zip(a, a[1:])), default=0)`, gen: 'rand_list(R, R.randint(0, 12), lo=0, hi=50)', big: '[R.randint(0, 10**9) for _ in range(100000)]', limit: 3, ex: ['maximum_gap([14, 13, 27, 13, 40, 28, 12, 34, 28, 40, 33]) == 13', 'maximum_gap([10, 29, 50, 33, 24, 17]) == 17'] }),
  fn({ en: 'Return the k most frequent words, sorted by frequency (highest first) and alphabetically on ties. Use buckets indexed by frequency, sorting only within each bucket.', hi: 'k sabse zyada aane wale words, frequency (sabse zyada pehle) aur barabari mein alphabetical kram se sorted. Frequency se indexed buckets use karo, sirf har bucket ke andar sort karte hue.', sig: 'top_k_frequent_words(words, k)',
    sol: c`from collections import Counter

def top_k_frequent_words(words, k):
    count = Counter(words)
    buckets = [[] for _ in range(len(words) + 1)]
    for w, c in count.items():
        buckets[c].append(w)
    out = []
    for c in range(len(words), 0, -1):
        for w in sorted(buckets[c]):
            out.append(w)
            if len(out) == k:
                return out
    return out`, ref: c`from collections import Counter

def top_k_frequent_words(words, k):
    c = Counter(words)
    return sorted(c, key=lambda w: (-c[w], w))[:k]`, gen: '(lambda ws: (ws, R.randint(1, len(set(ws)))))([R.choice(["i", "love", "notebook", "coding", "day"]) for _ in range(R.randint(1, 10))])', ex: ['top_k_frequent_words([\'love\', \'i\', \'love\', \'love\'], 2) == [\'love\', \'i\']', 'top_k_frequent_words([\'notebook\'], 1) == [\'notebook\']'] }),
  fn({ en: 'Bar prices are at most 10⁵. With `coins` coins, return the maximum number of bars you can buy (cheapest first). Use counting sort on the prices.', hi: 'Bar prices zyada se zyada 10⁵ hain. `coins` coins se maximum kitne bars khareed sakte ho (saste pehle). Prices par counting sort use karo.', sig: 'max_ice_cream(costs, coins)', forbid: NOSORT,
    sol: c`def max_ice_cream(costs, coins):
    count = [0] * (max(costs) + 1)
    for c in costs:
        count[c] += 1
    bought = 0
    for price in range(1, len(count)):
        take = min(count[price], coins // price)   # buy as many as we can at this price
        bought += take
        coins -= take * price
        if take < count[price]:
            break
    return bought`, ref: c`def max_ice_cream(costs, coins):
    bought = 0
    for c in sorted(costs):
        if c > coins:
            break
        coins -= c
        bought += 1
    return bought`, gen: '(rand_list(R, R.randint(1, 10), lo=1, hi=10), R.randint(0, 30))', ex: ['max_ice_cream([4, 2, 4, 8, 10, 9, 3, 6, 10, 10], 28) == 6', 'max_ice_cream([3, 9, 10, 9, 4, 6, 8], 1) == 0'] }),
  fn({ en: 'All strings in `nums` are digit strings of equal length. For each query [k, trim], keep only the last `trim` digits of every string and return the index of the k-th smallest (ties: the smaller index). A stable sort by the trimmed value with index as tie-breaker does it; radix sort builds all trims incrementally.', hi: '`nums` ki saari strings barabar lambai ki digit strings hain. Har query [k, trim] ke liye har string ke sirf aakhri `trim` digits rakho aur k-ve sabse chhote ka index return karo (barabari: chhota index). Trimmed value se stable sort, index tie-breaker ke saath; radix sort saare trims dheere-dheere banata hai.', sig: 'smallest_trimmed_numbers(nums, queries)',
    sol: c`def smallest_trimmed_numbers(nums, queries):
    L = len(nums[0])
    order = list(range(len(nums)))
    by_trim = {}
    for t in range(1, L + 1):                  # LSD radix: add one digit at a time
        buckets = [[] for _ in range(10)]
        for i in order:
            buckets[int(nums[i][L - t])].append(i)
        order = [i for b in buckets for i in b]
        by_trim[t] = order
    return [by_trim[t][k - 1] for k, t in queries]`, ref: c`def smallest_trimmed_numbers(nums, queries):
    out = []
    for k, t in queries:
        idx = sorted(range(len(nums)), key=lambda i: (nums[i][-t:], i))
        out.append(idx[k - 1])
    return out`, gen: '(lambda L: (lambda nums: (nums, [[R.randint(1, len(nums)), R.randint(1, L)] for _ in range(R.randint(1, 4))]))([rand_str(R, L, "0123") for _ in range(R.randint(1, 6))]))(R.randint(1, 4))', ex: ['smallest_trimmed_numbers([\'01\', \'20\'], [[1, 2], [1, 2], [2, 1]]) == [0, 0, 0]', 'smallest_trimmed_numbers([\'22\', \'01\'], [[2, 2]]) == [0]'] }),
  fn({ en: 'Rearrange the digits of num (no leading zeros) to get the smallest value, keeping the sign. Positive: smallest non-zero digit first, then the rest ascending. Negative: digits descending.', hi: 'num ke digits ko dobara sajao (aage zeros nahi) taaki sabse chhoti value mile, sign rakhte hue. Positive: sabse chhota non-zero digit pehle, phir baaki badhte kram mein. Negative: digits ghatte kram mein.', sig: 'smallest_number(num)', one: true,
    sol: c`def smallest_number(num):
    if num < 0:
        return -int("".join(sorted(str(-num), reverse=True)))
    digits = sorted(str(num))
    for i, d in enumerate(digits):
        if d != "0":
            digits[0], digits[i] = digits[i], digits[0]   # move the first non-zero to the front
            break
    return int("".join(digits))`, ref: c`from itertools import permutations

def smallest_number(num):
    s = str(abs(num))
    cands = [int("".join(p)) for p in set(permutations(s)) if p[0] != "0" or len(s) == 1 or set(s) == {"0"}]
    return min(cands) if num >= 0 else -max(cands)`, gen: 'R.randint(-10**5, 10**5)', ex: ['smallest_number(-29857) == -98752', 'smallest_number(-36044) == -64430'] }),
);
