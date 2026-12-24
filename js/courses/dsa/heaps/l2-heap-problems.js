// DSA › Priority queues and heaps › 2. Classic heap problems. Original lesson for CodeSeekho.
import { c, p, h, tip, warn, ex, quiz, mcq, out, fn, cls, prog, lesson } from '../kit.js';

export default lesson('heap-problems', 'Heap patterns: top k, merging, two heaps, schedules', 'Heap patterns: top k, merge, do heaps, schedules',
  p(`Almost every heap problem is one of five patterns:

| Pattern | Signal words | Idea |
|---|---|---|
| **Top k** | "the k largest / closest / most frequent" | min-heap that never has more than k elements |
| **k-way merge** | "k sorted lists", "the k smallest sums" | heap with the next candidate of each source |
| **Two heaps** | "median", "balance" | max-heap of the small half, min-heap of the large half |
| **Greedy with a heap** | "each time choose the best available" | sort by one property, heap for the other |
| **Schedule / sweep** | "rooms", "workers", "at time t" | sort by start, heap of end times |

Learn to see the pattern, and the code writes itself.`,
    `Lagbhag har heap problem paanch patterns mein se ek hai:

| Pattern | Ishaare | Idea |
|---|---|---|
| **Top k** | "k sabse bade / paas / zyada baar" | min-heap jisme kabhi k se zyada elements nahi |
| **k-way merge** | "k sorted lists", "k sabse chhote sums" | har source ka agla candidate heap mein |
| **Do heaps** | "median", "balance" | chhote aadhe ka max-heap, bade aadhe ka min-heap |
| **Greedy + heap** | "har baar sabse accha available chuno" | ek cheez se sort, doosri ke liye heap |
| **Schedule / sweep** | "rooms", "workers", "time t par" | start se sort, end times ka heap |

Pattern dekhna seekho, code khud likha jaata hai.`),
  h('Top k: why a MIN-heap for the LARGEST?', 'Top k: SABSE BADE ke liye MIN-heap kyun?'),
  p(`You want the 10 best of a million applicants, reading one application after the other. Keep a shortlist with 10 names. When number 11 comes, you compare with the **weakest on the shortlist**. If the new one is better, the weakest goes. So the shortlist must quickly show its weakest member: that's a min-heap.

Cost: O(n log k) time and only O(k) memory; it works for endless streams. The alternative: heapify everything as a max-heap and pop k times, O(n + k log n), which needs all data in memory. An airline that wants to reward its top log n customers among n can use either: both are O(n) then, no full sort needed.`,
    `Das lakh applicants mein se 10 sabse acche chahiye, ek ke baad ek application padhte hue. 10 naam ki shortlist rakho. Number 11 aaye to **shortlist ke sabse kamzor** se compare karo. Naya behtar ho to kamzor bahar. Yaani shortlist ko apna sabse kamzor jaldi dikhana hai: wahi min-heap hai.

Kharcha: O(n log k) time aur sirf O(k) memory; anant streams par bhi chalta hai. Doosra tareeka: sabka max-heap banao aur k baar pop, O(n + k log n), par saara data memory mein chahiye. Airline n customers mein se apne top log n ko inaam dena chahe to dono chalte hain: dono O(n), poora sort nahi chahiye.`),
  ex('Top k and running median', 'Top k aur chalta median', c`import heapq
import random

def top_k(stream, k):
    short = []
    for x in stream:
        if len(short) < k:
            heapq.heappush(short, x)
        elif x > short[0]:                 # better than the weakest on the list
            heapq.heapreplace(short, x)
    return sorted(short, reverse=True)

R = random.Random(3)
print(top_k((R.randrange(10 ** 6) for _ in range(100000)), 5))

class RunningMedian:
    def __init__(self):
        self.low, self.high = [], []       # low: max-heap (negative), high: min-heap

    def add(self, x):
        heapq.heappush(self.low, -x)
        heapq.heappush(self.high, -heapq.heappop(self.low))     # the largest of low moves over
        if len(self.high) > len(self.low):
            heapq.heappush(self.low, -heapq.heappop(self.high))

    def median(self):
        if len(self.low) > len(self.high):
            return -self.low[0]
        return (self.high[0] - self.low[0]) / 2

m = RunningMedian()
for x in [5, 2, 8, 1, 9]:
    m.add(x)
    print("add", x, "median", m.median())`,
    `- In \`top_k\` most numbers are thrown away after a single comparison with \`short[0]\`: in practice it's almost O(n).
- Two heaps look at each other with their best sides: the largest of the small half, the smallest of the large half. The median is between them.
- The three lines in \`add\` keep both rules (order between the halves, sizes equal or \`low\` one more) without any case distinction.`,
    `- \`top_k\` mein zyadatar numbers \`short[0]\` se ek hi comparison ke baad phenk diye jaate hain: practice mein lagbhag O(n).
- Do heaps apni sabse acchi side se ek doosre ko dekhte hain: chhote aadhe ka sabse bada, bade aadhe ka sabse chhota. Median inke beech hai.
- \`add\` ki teen lines dono niyam (aadhon ka kram, sizes barabar ya \`low\` mein ek zyada) bina kisi case ke rakhti hain.`),
  ex('k-way merge: the k smallest sums', 'k-way merge: k sabse chhote sums', c`import heapq

def smallest_sums(a, b, k):
    """The k smallest a[i] + b[j] of two sorted lists."""
    heap = [(a[i] + b[0], i, 0) for i in range(min(k, len(a)))]      # one candidate per row
    out = []
    while heap and len(out) < k:
        total, i, j = heapq.heappop(heap)
        out.append((total, a[i], b[j]))
        if j + 1 < len(b):
            heapq.heappush(heap, (a[i] + b[j + 1], i, j + 1))        # the next one of this row
    return out

print(smallest_sums([1, 7, 11], [2, 4, 6], 5))
print(list(heapq.merge([1, 4, 9], [2, 3, 10], [5])))`,
    `- Imagine a table with a[i] + b[j]: every row is sorted. We merge the rows, but look only at one candidate of each.
- A million possible sums are never produced; only about k of them.
- \`heapq.merge\` does this for any number of sorted sources, lazily: it even works for files larger than your memory (external sorting).`,
    `- a[i] + b[j] ki table socho: har row sorted. Hum rows merge karte hain, par har ek ka sirf ek candidate dekhte hain.
- Das lakh sambhav sums kabhi bante hi nahi; sirf lagbhag k.
- \`heapq.merge\` kitne bhi sorted sources ke liye yahi karta hai, zaroorat par: memory se badi files par bhi chalta hai (external sorting).`),
  tip(`Ties need care. Put everything that decides into the tuple, in the right order: \`(-count, word)\` means "more frequent first, then alphabetical".`,
    `Barabari mein dhyaan. Jo kuch decide karta hai sab tuple mein sahi kram mein rakho: \`(-count, word)\` matlab "zyada baar pehle, phir alphabet".`),
  warn(`Don't sort inside a loop when a heap would do. \`nums.sort()\` in every step makes O(n² log n) out of O(n log n).`,
    `Jahan heap chale wahan loop ke andar sort mat karo. Har kadam par \`nums.sort()\` O(n log n) ko O(n² log n) bana deta hai.`),
  quiz(
    mcq('You want the 5 **smallest** numbers of a stream. Which heap?', 'Stream ke 5 **sabse chhote** numbers chahiye. Kaunsa heap?', [['A max-heap with 5 elements', '5 elements ka max-heap'], ['A min-heap with 5 elements', '5 elements ka min-heap'], ['A min-heap with all elements is the only way', 'Sirf saare elements ka min-heap']], 0, 'The weakest candidate is now the largest one.', 'Ab sabse kamzor candidate sabse bada hai.'),
    mcq('Merging k sorted lists with n elements altogether: time?', 'k sorted lists, kul n elements, merge: time?', ['O(n log k)', 'O(nk)', 'O(n log n)', 'O(k log n)'], 0, 'Each element passes once through a heap with k entries.', 'Har element k entries wale heap se ek baar guzarta hai.'),
    mcq('In the two-heap median, low has 4 and high has 3 elements. Where is the median?', 'Do-heap median mein low mein 4, high mein 3 elements. Median kahan?', [['On top of low', 'low ke upar'], ['On top of high', 'high ke upar'], ['Between both tops', 'Dono ke beech']], 0, 'Seven numbers: the fourth, which is the largest of the low half.', 'Saat numbers: chautha, yaani low half ka sabse bada.'),
    mcq('Trading: buy orders and sell orders. A deal is possible if the highest bid ≥ the lowest ask. Which structures?', 'Trading: buy orders aur sell orders. Sauda tab jab sabse oonchi boli ≥ sabse kam maang. Kaunse structures?', [['A max-heap for buy, a min-heap for sell', 'Buy ke liye max-heap, sell ke liye min-heap'], ['Two stacks', 'Do stacks'], ['One sorted list by time', 'Time se ek sorted list']], 0, 'Only the best order of each side matters at any moment.', 'Har waqt dono taraf ka sirf sabse accha order maayne rakhta hai.'),
  ),

  h('Practice: top k', 'Practice: top k'),
  fn({ en: 'Return the k largest numbers in falling order, reading `nums` as a **stream** with only O(k) extra memory. (No `nlargest`, no sorting of the whole list.)', hi: 'k sabse bade numbers ghatte kram mein, `nums` ko **stream** ki tarah padhte hue sirf O(k) extra memory ke saath. (`nlargest` nahi, poori list ka sort nahi.)', sig: 'k_largest(nums, k)', forbid: ['nlargest'],
    sol: c`import heapq

def k_largest(nums, k):
    short = []
    for x in nums:
        if len(short) < k:
            heapq.heappush(short, x)
        elif short and x > short[0]:
            heapq.heapreplace(short, x)
    return [heapq.heappop(short) for _ in range(len(short))][::-1]`, ref: c`def k_largest(nums, k):
    return sorted(nums, reverse=True)[:k]`, gen: '([R.randint(-20, 20) for _ in range(R.randint(0, 14))], R.randint(0, 6))', ex: ['k_largest([5, 1, 9, 9, 3], 3) == [9, 9, 5]'] }),
  fn({ en: 'Now the other way: heapify **all** numbers as a max-heap in O(n), then pop k times: O(n + k log n). Return `(k-th largest, number of pops)`; the numbers are given as strings without leading zeros and can be very long.', hi: 'Ab doosra tareeka: **saare** numbers ka O(n) mein max-heap, phir k baar pop: O(n + k log n). `(k-va sabse bada, pops ki ginti)` return karo; numbers strings hain, aage zero nahi, bahut lambe ho sakte hain.', sig: 'kth_by_heapify(nums, k)',
    sol: c`import heapq

def kth_by_heapify(nums, k):
    heap = [-int(x) for x in nums]
    heapq.heapify(heap)
    for _ in range(k - 1):
        heapq.heappop(heap)
    return str(-heapq.heappop(heap)), k`, gen: '(lambda a: (a, R.randint(1, len(a))))([str(R.randint(0, 10 ** R.randint(1, 15))) for _ in range(R.randint(1, 8))])', ex: ['kth_by_heapify(["3", "6", "7", "10"], 4) == ("3", 4)'] }),
  fn({ en: 'Return the k points closest to the origin, sorted by distance (ties: by the point itself).', hi: 'Origin ke sabse paas ke k points, doori se sorted (barabari: point khud) return karo.', sig: 'closest_points(points, k)',
    sol: c`import heapq

def closest_points(points, k):
    far = []                                   # max-heap of the k best: negative keys
    for x, y in points:
        key = (-(x * x + y * y), -x, -y)
        if len(far) < k:
            heapq.heappush(far, key)
        else:
            heapq.heappushpop(far, key)
    return [[-x, -y] for _, x, y in sorted(far, reverse=True)]`, ref: c`def closest_points(points, k):
    return sorted(points, key=lambda q: (q[0] ** 2 + q[1] ** 2, q[0], q[1]))[:k]`, gen: '(lambda ps: (ps, R.randint(1, len(ps))))([[R.randint(-5, 5), R.randint(-5, 5)] for _ in range(R.randint(1, 8))])', ex: ['closest_points([[1, 3], [-2, 2]], 1) == [[-2, 2]]'] }),
  fn({ en: 'Rearrange the barcodes so that no two neighbours are equal (always possible here). Any correct arrangement is accepted.', hi: 'Barcodes aise lagao ki koi do padosi barabar na hon (yahan hamesha sambhav). Koi bhi sahi arrangement chalega.', sig: 'spread_barcodes(codes)', one: true, mode: 'lambda g, w, a: isinstance(g, list) and sorted(g) == sorted(a[0]) and all(x != y for x, y in zip(g, g[1:]))',
    sol: c`import heapq
from collections import Counter

def spread_barcodes(codes):
    heap = [(-n, x) for x, n in Counter(codes).items()]
    heapq.heapify(heap)
    out, waiting = [], None
    while heap:
        n, x = heapq.heappop(heap)                # the most frequent that is allowed
        out.append(x)
        if waiting:
            heapq.heappush(heap, waiting)
        waiting = (n + 1, x) if n + 1 else None   # must pause for one round
    return out`, gen: '(lambda n: (lambda c: R.sample(c, len(c)))([1] * R.randint(1, (n + 1) // 2) + [i for i in range(2, 2 + n // 2) for _ in range(R.randint(1, 2))]))(R.randint(1, 8))', cases: '[[1, 4, 1, 1, 4, 1, 2, 3], [3, 2, 3, 1]]' }),
  fn({ en: 'The same for a string, but return `""` if it is impossible. Any correct arrangement is accepted.', hi: 'Wahi string ke liye, par sambhav na ho to `""` return karo. Koi bhi sahi arrangement chalega.', sig: 'reorganize(s)', one: true, mode: 'lambda g, w, a: isinstance(g, str) and len(g) == len(w) and (g == "" or (sorted(g) == sorted(a[0]) and all(x != y for x, y in zip(g, g[1:]))))',
    sol: c`import heapq
from collections import Counter

def reorganize(s):
    heap = [(-n, ch) for ch, n in Counter(s).items()]
    heapq.heapify(heap)
    out, waiting = "", (0, "")
    while heap:
        n, ch = heapq.heappop(heap)
        out += ch
        if waiting[0]:
            heapq.heappush(heap, waiting)
        waiting = (n + 1, ch)
    return "" if waiting[0] else out              # somebody is left who can't be placed`, gen: 'rand_str(R, R.randint(1, 8), "aaabc")', n: 40, cases: '[\'bbbaaaba\', \'aabcbbba\']' }),
  fn({ en: 'Return a longest string with at most a letters `a`, b letters `b`, c letters `c` and without `aaa`, `bbb`, `ccc`. Any longest one is accepted.', hi: 'Sabse lambi string jisme zyada se zyada a `a`, b `b`, c `c` hon aur `aaa`, `bbb`, `ccc` na ho. Koi bhi sabse lambi chalegi.', sig: 'happy_string(a, b, c)', mode: 'lambda g, w, a: isinstance(g, str) and len(g) == len(w) and all(g.count(ch) <= n for ch, n in zip("abc", a)) and set(g) <= set("abc") and not any(t in g for t in ("aaa", "bbb", "ccc"))',
    sol: c`import heapq

def happy_string(a, b, c):
    heap = [(-n, ch) for n, ch in ((a, "a"), (b, "b"), (c, "c")) if n]
    heapq.heapify(heap)
    out = ""
    while heap:
        n, ch = heapq.heappop(heap)
        if out[-2:] == ch * 2:                       # the best one is blocked: take the second
            if not heap:
                break
            m, other = heapq.heapreplace(heap, (n, ch))
            out += other
            if m + 1:
                heapq.heappush(heap, (m + 1, other))
        else:
            out += ch
            if n + 1:
                heapq.heappush(heap, (n + 1, ch))
    return out`, gen: '(R.randint(0, 6), R.randint(0, 6), R.randint(1, 6))', cases: '[(6, 5, 6), (5, 6, 5)]' }),
  fn({ en: 'Build the alphabetically **largest** string from letters of s (you needn\'t use all) in which no letter appears more than `limit` times in a row.', hi: 's ke letters se (saare zaroori nahi) alphabet mein **sabse badi** string banao jisme koi letter lagatar `limit` se zyada baar na aaye.', sig: 'repeat_limited(s, limit)',
    sol: c`import heapq
from collections import Counter

def repeat_limited(s, limit):
    left = Counter(s)
    heap = [-ord(ch) for ch in left]
    heapq.heapify(heap)
    out = []
    while heap:
        ch = chr(-heapq.heappop(heap))
        take = min(limit, left[ch])
        out.append(ch * take)
        left[ch] -= take
        if left[ch]:                               # one letter of the next kind as a separator
            if not heap:
                break
            other = chr(-heap[0])
            out.append(other)
            left[other] -= 1
            if left[other] == 0:
                heapq.heappop(heap)
            heapq.heappush(heap, -ord(ch))
    return "".join(out)`, ref: c`def repeat_limited(s, limit):
    s, out = sorted(s, reverse=True), ""
    while s:
        ok = [ch for ch in s if out[-limit:] != ch * limit]
        if not ok:
            break
        out += ok[0]
        s.remove(ok[0])
    return out`, gen: '(rand_str(R, R.randint(1, 10), "abcz"), R.randint(1, 3))', ex: ['repeat_limited(\'ccbcbbzzac\', 1) == \'zczcbcbcba\'', 'repeat_limited(\'caazaczczz\', 2) == \'zzczzccaa\''] }),

  h('Practice: merging sources', 'Practice: sources milaana'),
  fn({ en: 'Two sorted lists. Return the k pairs `[a, b]` with the smallest sums, ordered by (sum, index in a, index in b).', hi: 'Do sorted lists. Sabse chhote sums wale k pairs `[a, b]`, (sum, a ka index, b ka index) ke kram mein.', sig: 'k_smallest_pairs(a, b, k)',
    sol: c`import heapq

def k_smallest_pairs(a, b, k):
    heap = [(x + b[0], i, 0) for i, x in enumerate(a[:k])]
    out = []
    while heap and len(out) < k:
        _, i, j = heapq.heappop(heap)
        out.append([a[i], b[j]])
        if j + 1 < len(b):
            heapq.heappush(heap, (a[i] + b[j + 1], i, j + 1))
    return out`, ref: c`def k_smallest_pairs(a, b, k):
    allp = sorted((x + y, i, j) for i, x in enumerate(a) for j, y in enumerate(b))
    return [[a[i], b[j]] for _, i, j in allp[:k]]`, gen: '(sorted(R.randint(0, 15) for _ in range(R.randint(1, 6))), sorted(R.randint(0, 15) for _ in range(R.randint(1, 6))), R.randint(1, 10))', ex: ['k_smallest_pairs([0, 3, 6, 9, 10], [2, 4, 4], 2) == [[0, 2], [0, 4]]', 'k_smallest_pairs([1], [0, 2, 11], 1) == [[1, 0]]'] }),
  fn({ en: 'Every row is sorted. Choose exactly one element of each row. Return the k-th smallest possible sum. Combine row by row and keep only the k smallest sums.', hi: 'Har row sorted. Har row se bilkul ek element chuno. k-va sabse chhota sambhav sum return karo. Row by row jodo aur sirf k sabse chhote sums rakho.', sig: 'kth_row_sum(mat, k)',
    sol: c`import heapq

def kth_row_sum(mat, k):
    def combine(a, b):
        heap = [(x + b[0], x, 0) for x in a[:k]]
        heapq.heapify(heap)
        out = []
        while heap and len(out) < k:
            total, x, j = heapq.heappop(heap)
            out.append(total)
            if j + 1 < len(b):
                heapq.heappush(heap, (x + b[j + 1], x, j + 1))
        return out

    sums = [0]
    for row in mat:
        sums = combine(sums, row)
    return sums[k - 1]`, ref: c`from itertools import product
def kth_row_sum(mat, k):
    return sorted(map(sum, product(*mat)))[k - 1]`, gen: '(lambda r, w: ([sorted(R.randint(1, 12) for _ in range(w)) for _ in range(r)], R.randint(1, w ** r)))(R.randint(1, 4), R.randint(1, 4))', ex: ['kth_row_sum([[6, 9, 10], [5, 8, 11], [10, 11, 12]], 10) == 26', 'kth_row_sum([[11], [1], [3], [4]], 1) == 19'] }),
  fn({ en: 'Numbers whose only prime factors are 2, 3 and 5: 1, 2, 3, 4, 5, 6, 8, 9, 10, 12, … Return the n-th one.', hi: 'Numbers jinke prime factors sirf 2, 3, 5 hain: 1, 2, 3, 4, 5, 6, 8, 9, 10, 12, … n-va return karo.', sig: 'nth_ugly(n)', one: true,
    sol: c`import heapq

def nth_ugly(n):
    heap, seen = [1], {1}
    for _ in range(n):
        x = heapq.heappop(heap)
        for f in (2, 3, 5):
            if x * f not in seen:
                seen.add(x * f)
                heapq.heappush(heap, x * f)
    return x`, ref: c`def nth_ugly(n):
    k = 0
    while n:
        k += 1
        x = k
        for f in (2, 3, 5):
            while x % f == 0:
                x //= f
        n -= x == 1
    return k`, gen: 'R.randint(1, 60)', ex: ['nth_ugly(49) == 240', 'nth_ugly(56) == 320'] }),
  fn({ en: 'The same for any list of primes.', hi: 'Wahi primes ki kisi bhi list ke liye.', sig: 'nth_super_ugly(n, primes)',
    sol: c`import heapq

def nth_super_ugly(n, primes):
    ugly = [1]
    heap = [(q, q, 0) for q in primes]            # (candidate, prime, index of its partner)
    heapq.heapify(heap)
    while len(ugly) < n:
        ugly.append(heap[0][0])
        while heap[0][0] == ugly[-1]:             # move all sources that gave this number
            _, q, i = heap[0]
            heapq.heapreplace(heap, (ugly[i + 1] * q, q, i + 1))
    return ugly[-1]`, ref: c`def nth_super_ugly(n, primes):
    row, k = {1}, 0
    out = []
    while len(out) < n:
        x = min(row)
        row.remove(x)
        out.append(x)
        row |= {x * q for q in primes}
    return out[-1]`, gen: '(R.randint(1, 40), sorted(R.sample([2, 3, 5, 7, 11, 13, 19], R.randint(1, 4))))', ex: ['nth_super_ugly(38, [11]) == 340039485861577398992406882305761986971', 'nth_super_ugly(40, [3]) == 4052555153018976267'] }),
  fn({ en: '`arr` is sorted: 1 and different primes. Return the k-th smallest fraction arr[i] / arr[j] with i < j as `[arr[i], arr[j]]`.', hi: '`arr` sorted: 1 aur alag primes. i < j wali fractions arr[i] / arr[j] mein k-vi sabse chhoti `[arr[i], arr[j]]` return karo.', sig: 'kth_fraction(arr, k)',
    sol: c`import heapq

def kth_fraction(arr, k):
    heap = [(arr[0] / arr[j], 0, j) for j in range(1, len(arr))]     # one row per denominator
    heapq.heapify(heap)
    for _ in range(k - 1):
        _, i, j = heapq.heappop(heap)
        if i + 1 < j:
            heapq.heappush(heap, (arr[i + 1] / arr[j], i + 1, j))
    _, i, j = heap[0]
    return [arr[i], arr[j]]`, ref: c`from fractions import Fraction
def kth_fraction(arr, k):
    f = sorted(Fraction(a, b) for i, b in enumerate(arr) for a in arr[:i])[k - 1]
    return [f.numerator, f.denominator]`, gen: '(lambda n: ([1] + sorted(R.sample([2, 3, 5, 7, 11, 13, 17, 19, 23], n)), R.randint(1, n * (n + 1) // 2)))(R.randint(1, 6))', ex: ['kth_fraction([1, 5, 7, 11, 17, 19, 23], 17) == [11, 17]', 'kth_fraction([1, 3, 7, 11, 17], 8) == [3, 7]'] }),
  cls({ name: 'Feed', en: '`post(user, tweet_id)`; `news(user)` → the 10 most recent tweet ids of the user and the people they follow, newest first; `follow(a, b)`, `unfollow(a, b)`. Merge the newest tweets of all sources with a heap.', hi: '`post(user, tweet_id)`; `news(user)` → user aur jinhe wo follow karta hai unke 10 sabse naye tweet ids, naya pehle; `follow(a, b)`, `unfollow(a, b)`. Saare sources ke naye tweets heap se merge karo.',
    starter: c`class Feed:
    def __init__(self):
        pass

    def post(self, user, tweet_id):
        pass

    def news(self, user):
        pass

    def follow(self, a, b):
        pass

    def unfollow(self, a, b):
        pass
`,
    sol: c`import heapq
from collections import defaultdict

class Feed:
    def __init__(self):
        self._tweets, self._follows, self._time = defaultdict(list), defaultdict(set), 0

    def post(self, user, tweet_id):
        self._time -= 1                                  # newer = smaller
        self._tweets[user].append((self._time, tweet_id))

    def news(self, user):
        heap = []
        for u in self._follows[user] | {user}:
            if self._tweets[u]:
                i = len(self._tweets[u]) - 1
                heap.append((*self._tweets[u][i], u, i))
        heapq.heapify(heap)
        out = []
        while heap and len(out) < 10:
            _, tweet, u, i = heapq.heappop(heap)
            out.append(tweet)
            if i:
                heapq.heappush(heap, (*self._tweets[u][i - 1], u, i - 1))
        return out

    def follow(self, a, b):
        self._follows[a].add(b)

    def unfollow(self, a, b):
        self._follows[a].discard(b)`,
    ops: '[[(), (\'post\', 3, 100), (\'post\', 2, 101), (\'post\', 2, 102), (\'post\', 3, 103), (\'news\', 3), (\'unfollow\', 3, 3), (\'post\', 1, 106), (\'post\', 2, 107), (\'post\', 1, 108), (\'post\', 3, 109), (\'follow\', 3, 1), (\'post\', 2, 111), (\'follow\', 1, 3), (\'news\', 3), (\'unfollow\', 3, 2), (\'post\', 1, 115), (\'news\', 3), (\'news\', 1), (\'follow\', 2, 1), (\'news\', 1), (\'post\', 1, 120), (\'follow\', 3, 2), (\'unfollow\', 2, 2), (\'follow\', 1, 3), (\'follow\', 2, 1), (\'post\', 3, 125), (\'news\', 2), (\'follow\', 3, 1), (\'news\', 3), (\'post\', 1, 129), (\'post\', 3, 130), (\'unfollow\', 1, 2), (\'post\', 1, 132), (\'post\', 1, 133), (\'unfollow\', 2, 1)]]', gen: '[()] + [R.choice([("post", R.randint(1, 3), 100 + i), ("post", R.randint(1, 3), 100 + i), ("news", R.randint(1, 3)), ("follow", R.randint(1, 3), R.randint(1, 3)), ("unfollow", R.randint(1, 3), R.randint(1, 3))]) for i in range(35)]' }),
  fn({ en: '`nums` has 3n elements. Remove any n elements; the first n of the rest form the first part, the last n the second. Return the smallest possible (sum of first part − sum of second part).', hi: '`nums` mein 3n elements. Koi n hatao; bache hue ke pehle n pehla hissa, aakhri n doosra. (Pehle ka jod − doosre ka jod) ka sabse chhota sambhav maan return karo.', sig: 'min_part_difference(nums)', one: true, hint: ['Fix the border i between n and 2n: the first part takes the n smallest of nums[:i], the second the n largest of nums[i:].', 'n aur 2n ke beech border i pakdo: pehla hissa nums[:i] ke n sabse chhote, doosra nums[i:] ke n sabse bade.'],
    sol: c`import heapq

def min_part_difference(nums):
    n = len(nums) // 3
    heap = [-x for x in nums[:n]]                 # the n smallest so far
    heapq.heapify(heap)
    total = sum(nums[:n])
    small = [total]                               # small[i]: border after n + i elements
    for x in nums[n:2 * n]:
        total += x + heapq.heappushpop(heap, -x)
        small.append(total)
    heap = nums[2 * n:]
    heapq.heapify(heap)
    total = sum(heap)
    best = small[n] - total
    for i in reversed(range(n)):
        x = nums[n + i]
        total += x - heapq.heappushpop(heap, x)
        best = min(best, small[i] - total)
    return best`, ref: c`def min_part_difference(nums):
    n = len(nums) // 3
    return min(sum(sorted(nums[:i])[:n]) - sum(sorted(nums[i:])[-n:]) for i in range(n, 2 * n + 1))`, gen: '[R.randint(1, 15) for _ in range(3 * R.randint(1, 4))]', ex: ['min_part_difference([13, 13, 2, 8, 10, 14, 15, 2, 4, 12, 15, 7]) == -23', 'min_part_difference([12, 1, 12, 10, 11, 12]) == -12'] }),

  h('Practice: two heaps', 'Practice: do heaps'),
  cls({ name: 'MedianFinder', en: '`add_num(x)`, `find_median()` (float; for an even count the mean of the two middle ones).', hi: '`add_num(x)`, `find_median()` (float; even ginti par beech ke do ka ausat).',
    starter: c`class MedianFinder:
    def __init__(self):
        pass

    def add_num(self, x):
        pass

    def find_median(self):
        pass
`,
    sol: c`import heapq

class MedianFinder:
    def __init__(self):
        self._low, self._high = [], []

    def add_num(self, x):
        heapq.heappush(self._high, -heapq.heappushpop(self._low, -x))
        if len(self._high) > len(self._low):
            heapq.heappush(self._low, -heapq.heappop(self._high))

    def find_median(self):
        if len(self._low) > len(self._high):
            return float(-self._low[0])
        return (self._high[0] - self._low[0]) / 2`,
    ops: '[[(), (\'add_num\', -4), (\'find_median\',), (\'add_num\', 14), (\'find_median\',), (\'add_num\', -9), (\'find_median\',), (\'add_num\', -2), (\'find_median\',), (\'add_num\', 8), (\'find_median\',), (\'add_num\', -15), (\'find_median\',), (\'add_num\', 0), (\'find_median\',), (\'add_num\', 6), (\'find_median\',), (\'add_num\', 1), (\'find_median\',), (\'add_num\', 6), (\'find_median\',), (\'add_num\', -11), (\'find_median\',), (\'add_num\', -16), (\'find_median\',), (\'add_num\', 17), (\'find_median\',), (\'add_num\', 20), (\'find_median\',)]]', gen: '[()] + [x for _ in range(14) for x in (("add_num", R.randint(-20, 20)), ("find_median",))]' }),
  fn({ en: 'You have capital w and may do at most k projects one after the other. Project i needs capital[i] to start and then adds profits[i] to your capital. Return the largest final capital.', hi: 'Tumhare paas capital w hai aur ek ke baad ek zyada se zyada k projects. Project i ko shuru karne ke liye capital[i] chahiye, phir profits[i] capital mein judta hai. Sabse badi aakhri capital return karo.', sig: 'final_capital(k, w, profits, capital)',
    sol: c`import heapq

def final_capital(k, w, profits, capital):
    locked = sorted(zip(capital, profits), reverse=True)     # cheapest at the end
    open_now = []
    for _ in range(k):
        while locked and locked[-1][0] <= w:
            heapq.heappush(open_now, -locked.pop()[1])
        if not open_now:
            break
        w -= heapq.heappop(open_now)                          # the best profit we can start
    return w`, ref: c`from itertools import permutations
def final_capital(k, w, profits, capital):
    best = w
    n = len(profits)
    for r in range(min(k, n) + 1):
        for q in permutations(range(n), r):
            money = w
            for i in q:
                if capital[i] > money:
                    break
                money += profits[i]
            else:
                best = max(best, money)
    return best`, gen: '(lambda n: (R.randint(1, 4), R.randint(0, 4), [R.randint(0, 5) for _ in range(n)], [R.randint(0, 8) for _ in range(n)]))(R.randint(1, 5))', ex: ['final_capital(3, 4, [3, 1, 2, 3, 3], [3, 5, 1, 1, 5]) == 13', 'final_capital(4, 3, [5, 1, 0], [5, 7, 5]) == 3'] }),
  fn({ en: 'k rounds: in each, hire the cheapest worker among the first `c` and the last `c` people still in the line (ties: smaller index). Return the total cost.', hi: 'k rounds: har baar line ke pehle `c` aur aakhri `c` logon mein se sabse sasta worker rakho (barabari: chhota index). Kul kharcha return karo.', sig: 'hire_cost(costs, k, c)',
    sol: c`import heapq

def hire_cost(costs, k, c):
    n = len(costs)
    i, j = min(c, n), max(n - c, min(c, n))        # everybody in [i, j) is still waiting
    front, back, total = costs[:i], costs[j:], 0
    heapq.heapify(front)
    heapq.heapify(back)
    for _ in range(k):
        if not back or (front and front[0] <= back[0]):
            total += heapq.heappop(front)
            if i < j:
                heapq.heappush(front, costs[i])
                i += 1
        else:
            total += heapq.heappop(back)
            if i < j:
                j -= 1
                heapq.heappush(back, costs[j])
    return total`, ref: c`def hire_cost(costs, k, c):
    line, total = list(costs), 0
    for _ in range(k):
        ids = sorted(set(range(min(c, len(line)))) | set(range(max(0, len(line) - c), len(line))))
        i = min(ids, key=lambda i: (line[i], i))
        total += line.pop(i)
    return total`, gen: '(lambda n: ([R.randint(1, 9) for _ in range(n)], R.randint(1, n), R.randint(1, n)))(R.randint(1, 9))', n: 40, ex: ['hire_cost([5, 5, 4, 2, 7, 3, 8, 7, 3], 5, 7) == 17', 'hire_cost([5, 2, 6, 9, 8, 3], 6, 6) == 33'] }),

  h('Practice: greedy with a heap', 'Practice: greedy aur heap'),
  fn({ en: 'Going up from building i to a higher building i + 1 costs one ladder (any height) or as many bricks as the difference. Return the largest index you can reach.', hi: 'Building i se oonchi building i + 1 par jaane mein ek ladder (koi bhi height) ya farak jitni bricks lagti hain. Sabse bada index return karo jahan tak pahunch sakte ho.', sig: 'furthest_building(heights, bricks, ladders)',
    sol: c`import heapq

def furthest_building(heights, bricks, ladders):
    climbs = []                                  # the largest climbs, done with ladders
    for i in range(len(heights) - 1):
        up = heights[i + 1] - heights[i]
        if up <= 0:
            continue
        heapq.heappush(climbs, up)
        if len(climbs) > ladders:
            bricks -= heapq.heappop(climbs)      # the smallest of them gets bricks after all
            if bricks < 0:
                return i
    return len(heights) - 1`, ref: c`def furthest_building(h, bricks, ladders):
    best = 0
    for e in range(len(h)):
        ups = sorted((h[i + 1] - h[i] for i in range(e) if h[i + 1] > h[i]), reverse=True)
        if sum(ups[ladders:]) <= bricks:
            best = e
    return best`, gen: '([R.randint(1, 15) for _ in range(R.randint(1, 9))], R.randint(0, 15), R.randint(0, 2))', ex: ['furthest_building([11, 15, 7, 11, 8, 15, 15, 1, 9], 12, 2) == 8', 'furthest_building([3, 10, 13, 3, 10], 12, 2) == 4'] }),
  fn({ en: 'A car needs 1 litre per km, starts with `fuel` litres and must reach km `target`. `stations` = sorted `[position, litres]`. Return the fewest stops, or −1. (Pass the stations, and only when the tank is empty decide **afterwards** where you had refuelled: the largest one.)', hi: 'Car ko har km 1 litre chahiye, `fuel` litres se shuru, km `target` tak jaana hai. `stations` = sorted `[position, litres]`. Kam se kam stops, ya −1. (Stations se guzarte jao; tank khaali ho tab **baad mein** tay karo kahan bharwaya tha: sabse bade par.)', sig: 'fewest_stops(target, fuel, stations)',
    sol: c`import heapq

def fewest_stops(target, fuel, stations):
    passed, stops, i = [], 0, 0                  # fuel = the farthest point we can reach
    while fuel < target:
        while i < len(stations) and stations[i][0] <= fuel:
            heapq.heappush(passed, -stations[i][1])
            i += 1
        if not passed:
            return -1
        fuel -= heapq.heappop(passed)
        stops += 1
    return stops`, ref: c`from itertools import combinations
def fewest_stops(target, fuel, stations):
    for r in range(len(stations) + 1):
        for pick in combinations(stations, r):
            reach = fuel
            for pos, l in pick:
                if pos > reach:
                    break
                reach += l
            else:
                if reach >= target:
                    return r
    return -1`, gen: '(lambda t: (t, R.randint(1, 15), [[q, R.randint(1, 12)] for q in sorted(R.sample(range(1, t), R.randint(0, 5)))]))(R.randint(8, 30))', n: 40, ex: ['fewest_stops(28, 13, [[3, 9], [12, 1], [15, 10], [16, 12]]) == 2', 'fewest_stops(9, 13, [[3, 12], [4, 11]]) == 0'] }),
  fn({ en: '`courses[i] = [duration, last_day]`: a course must be finished on or before last_day; one course at a time, starting on day 1. Return the largest number of courses.', hi: '`courses[i] = [duration, last_day]`: course last_day tak khatam hona chahiye; ek waqt mein ek course, din 1 se shuru. Zyada se zyada kitne courses, return karo.', sig: 'most_courses(courses)', one: true,
    sol: c`import heapq

def most_courses(courses):
    taken, day = [], 0
    for duration, last in sorted(courses, key=lambda c: c[1]):
        heapq.heappush(taken, -duration)
        day += duration
        if day > last:                               # too late: drop the longest course
            day += heapq.heappop(taken)
    return len(taken)`, ref: c`from itertools import combinations
def most_courses(courses):
    for r in range(len(courses), 0, -1):
        for pick in combinations(sorted(courses, key=lambda c: c[1]), r):
            day = 0
            for d, last in pick:
                day += d
                if day > last:
                    break
            else:
                return r
    return 0`, gen: '[[R.randint(1, 8), R.randint(1, 20)] for _ in range(R.randint(1, 7))]', ex: ['most_courses([[7, 20], [8, 13], [6, 12], [8, 20], [2, 20]]) == 3', 'most_courses([[4, 14], [5, 7], [7, 6]]) == 2'] }),
  fn({ en: 'On day i a tree grows `apples[i]` apples that rot `days[i]` days later (on day i + days[i] they are no longer edible). You eat at most one apple per day, also after the last day. Return the largest number of eaten apples.', hi: 'Din i par ped `apples[i]` apples deta hai jo `days[i]` din baad sad jaate hain (din i + days[i] par khaane layak nahi). Roz zyada se zyada ek apple, aakhri din ke baad bhi. Sabse zyada kitne apples kha sakte ho?', sig: 'eaten_apples(apples, days)',
    sol: c`import heapq

def eaten_apples(apples, days):
    heap, eaten, day = [], 0, 0                  # (rots on day, how many)
    while day < len(apples) or heap:
        if day < len(apples) and apples[day]:
            heapq.heappush(heap, [day + days[day], apples[day]])
        while heap and (heap[0][0] <= day or heap[0][1] == 0):
            heapq.heappop(heap)
        if heap:
            heap[0][1] -= 1                      # eat the one that would rot first
            eaten += 1
        day += 1
    return eaten`, ref: c`def eaten_apples(apples, days):
    items = sorted(((i + d, i) for i, (a, d) in enumerate(zip(apples, days)) for _ in range(a)))
    eaten, last = 0, max([e for e, _ in items], default=0)
    for day in range(last):
        for x in items:
            if x[1] <= day < x[0]:
                items.remove(x)
                eaten += 1
                break
    return eaten`, gen: '(lambda n: ([R.randint(0, 4) for _ in range(n)], [R.randint(1, 5) for _ in range(n)]))(R.randint(1, 7))', ex: ['eaten_apples([2, 1, 1, 4, 2, 3, 4], [2, 5, 3, 2, 2, 1, 5]) == 10', 'eaten_apples([1, 2, 4, 2], [5, 4, 4, 4]) == 7'] }),
  fn({ en: 'Event `[start, end]` can be attended on any one day from start to end; one event per day. Return the largest number of events.', hi: 'Event `[start, end]` start se end tak kisi ek din attend ho sakta hai; din mein ek event. Zyada se zyada kitne events?', sig: 'most_events(events)', one: true,
    sol: c`import heapq

def most_events(events):
    events = sorted(events, reverse=True)         # the earliest start at the end
    ends, day, count = [], 0, 0
    while events or ends:
        if not ends:
            day = max(day, events[-1][0])         # nothing to do: jump ahead
        while events and events[-1][0] <= day:
            heapq.heappush(ends, events.pop()[1])
        if heapq.heappop(ends) >= day:            # the most urgent one, if it is not over
            count += 1
            day += 1
    return count`, ref: c`def most_events(events):
    from functools import lru_cache
    last = max(e for _, e in events)
    match = {}
    def go(i, seen):
        for d in range(events[i][0], events[i][1] + 1):
            if d not in seen:
                seen.add(d)
                if d not in match or go(match[d], seen):
                    match[d] = i
                    return True
        return False
    return sum(go(i, set()) for i in range(len(events)))`, gen: '[(lambda a: [a, a + R.randint(0, 4)])(R.randint(1, 8)) for _ in range(R.randint(1, 8))]', n: 40, ex: ['most_events([[8, 12], [2, 6], [8, 10], [7, 11], [8, 12]]) == 5', 'most_events([[8, 11], [3, 4], [3, 6]]) == 3'] }),
  fn({ en: 'Start with a list of n ones. In each step replace one element by the sum of the whole list. Can you reach `target`? Think backwards from the largest element, and use the remainder to be fast.', hi: 'n ones ki list se shuru. Har kadam mein ek element ko poori list ke jod se badlo. Kya `target` tak pahunch sakte ho? Sabse bade element se ulta socho, aur tez hone ke liye remainder use karo.', sig: 'can_reach_target(target)', one: true,
    sol: c`import heapq

def can_reach_target(target):
    total, heap = sum(target), [-x for x in target]
    heapq.heapify(heap)
    while True:
        x = -heapq.heappop(heap)
        rest = total - x                       # the sum of all the others
        if x == 1 or rest == 1:
            return True
        if rest == 0 or x <= rest or x % rest == 0:
            return False
        x %= rest                              # many backward steps at once
        total = rest + x
        heapq.heappush(heap, -x)`, ref: c`def can_reach_target(target):
    t = sorted(target)
    while t[-1] > 1:
        x = t.pop()
        old = x - sum(t)
        if old < 1 or not t:
            return False
        t = sorted(t + [old])
    return True`, gen: '(lambda a: [(a.__setitem__(R.randrange(len(a)), sum(a)) if sum(a) < 60 else None) for _ in range(R.randint(0, 5))] and (a if R.random() < 0.6 else [R.randint(1, 9) for _ in range(R.randint(1, 4))]) or a)([1] * R.randint(1, 4))', n: 40, ex: ['can_reach_target([37, 22, 13, 1]) is True', 'can_reach_target([6, 9, 3, 5]) is False'] }),
  fn({ en: 'Hire exactly k workers. All are paid in proportion to their quality, and everyone must get at least their minimum wage. Return the smallest total cost.', hi: 'Bilkul k workers rakho. Sabko quality ke anupaat mein paisa, aur har ek ko kam se kam uska minimum wage. Sabse kam kul kharcha return karo.', sig: 'min_hire_cost(quality, wage, k)', mode: 'float', hint: ['The highest ratio wage / quality in the group decides the price per quality. Sort by ratio, keep the k smallest qualities in a max-heap.', 'Group ka sabse bada wage / quality ratio daam tay karta hai. Ratio se sort karo, k sabse chhoti qualities max-heap mein rakho.'],
    sol: c`import heapq

def min_hire_cost(quality, wage, k):
    best, total, heap = float("inf"), 0, []
    for ratio, q in sorted((w / q, q) for q, w in zip(quality, wage)):
        heapq.heappush(heap, -q)
        total += q
        if len(heap) > k:
            total += heapq.heappop(heap)          # the largest quality is too expensive
        if len(heap) == k:
            best = min(best, total * ratio)
    return best`, ref: c`from itertools import combinations
def min_hire_cost(quality, wage, k):
    return min(max(wage[i] / quality[i] for i in c) * sum(quality[i] for i in c) for c in combinations(range(len(wage)), k))`, gen: '(lambda n: ([R.randint(1, 20) for _ in range(n)], [R.randint(1, 50) for _ in range(n)], R.randint(1, n)))(R.randint(1, 7))', cases: '[([10, 20, 12, 6, 6], [21, 34, 18, 6, 23], 2), ([16, 20], [27, 21], 2)]' }),
  fn({ en: 'Choose at most k engineers. Performance = (sum of speeds) · (smallest efficiency). Return the largest performance (exact number).', hi: 'Zyada se zyada k engineers chuno. Performance = (speeds ka jod) · (sabse kam efficiency). Sabse badi performance (exact) return karo.', sig: 'best_team(speed, efficiency, k)',
    sol: c`import heapq

def best_team(speed, efficiency, k):
    best, total, heap = 0, 0, []
    for e, s in sorted(zip(efficiency, speed), reverse=True):
        heapq.heappush(heap, s)
        total += s
        if len(heap) > k:
            total -= heapq.heappop(heap)
        best = max(best, total * e)
    return best`, ref: c`from itertools import combinations
def best_team(speed, efficiency, k):
    n = len(speed)
    return max(sum(speed[i] for i in c) * min(efficiency[i] for i in c) for r in range(1, k + 1) for c in combinations(range(n), r))`, gen: '(lambda n: ([R.randint(1, 10) for _ in range(n)], [R.randint(1, 10) for _ in range(n)], R.randint(1, n)))(R.randint(1, 7))', ex: ['best_team([9, 10, 9, 10, 1, 4], [8, 1, 1, 9, 3, 3], 4) == 152', 'best_team([5, 3, 7], [10, 4, 7], 3) == 84'] }),

  h('Practice: schedules', 'Practice: schedules'),
  fn({ en: '`tasks[i] = [enqueue_time, duration]`. The CPU takes the available task with the shortest duration (ties: smaller index), finishes it, then chooses again; if nothing is available, it waits. Return the order of the indices.', hi: '`tasks[i] = [enqueue_time, duration]`. CPU available tasks mein sabse chhoti duration wala (barabari: chhota index) leta hai, poora karta hai, phir chunta hai; kuch na ho to intezaar. Indices ka kram return karo.', sig: 'cpu_order(tasks)', one: true,
    sol: c`import heapq

def cpu_order(tasks):
    order = sorted(range(len(tasks)), key=lambda i: tasks[i][0])
    ready, out, now, k = [], [], 0, 0
    while len(out) < len(tasks):
        if not ready:
            now = max(now, tasks[order[k]][0])        # sleep until the next task arrives
        while k < len(order) and tasks[order[k]][0] <= now:
            heapq.heappush(ready, (tasks[order[k]][1], order[k]))
            k += 1
        duration, i = heapq.heappop(ready)
        now += duration
        out.append(i)
    return out`, ref: c`def cpu_order(tasks):
    left, now, out = set(range(len(tasks))), 0, []
    while left:
        ready = [i for i in left if tasks[i][0] <= now]
        if not ready:
            now += 1
            continue
        i = min(ready, key=lambda i: (tasks[i][1], i))
        left.remove(i)
        now += tasks[i][1]
        out.append(i)
    return out`, gen: '[[R.randint(1, 12), R.randint(1, 6)] for _ in range(R.randint(1, 8))]', ex: ['cpu_order([[8, 2], [11, 4], [6, 6], [11, 4]]) == [2, 0, 1, 3]', 'cpu_order([[12, 1], [10, 3]]) == [1, 0]'] }),
  fn({ en: 'Server i has a weight. Task j arrives at second j and takes `tasks[j]` seconds. It gets the free server with the smallest (weight, index); if none is free, tasks wait in order for the first server that becomes free (if several at once: again the smallest). Return the server of every task.', hi: 'Server i ka weight hai. Task j second j par aata hai aur `tasks[j]` seconds leta hai. Use sabse chhote (weight, index) wala free server milta hai; koi free na ho to tasks kram se pehle free hone wale server ka intezaar karte hain (ek saath kai: phir sabse chhota). Har task ka server return karo.', sig: 'assign_tasks(weights, tasks)',
    sol: c`import heapq

def assign_tasks(weights, tasks):
    free = [(w, i) for i, w in enumerate(weights)]
    heapq.heapify(free)
    busy, out, now = [], [], 0
    for j, length in enumerate(tasks):
        now = max(now, j)
        if not free and busy[0][0] > now:
            now = busy[0][0]                        # wait for the next server
        while busy and busy[0][0] <= now:
            _, w, i = heapq.heappop(busy)
            heapq.heappush(free, (w, i))
        w, i = heapq.heappop(free)
        out.append(i)
        heapq.heappush(busy, (now + length, w, i))
    return out`, ref: c`def assign_tasks(weights, tasks):
    until, out, queue, t, j = [0] * len(weights), [], [], 0, 0
    while len(out) < len(tasks):
        if t < len(tasks):
            queue.append(t)
        while queue:
            free = [i for i in range(len(weights)) if until[i] <= t]
            if not free:
                break
            i = min(free, key=lambda i: (weights[i], i))
            until[i] = t + tasks[queue.pop(0)]
            out.append(i)
        t += 1
    return out`, gen: '([R.randint(1, 4) for _ in range(R.randint(1, 4))], [R.randint(1, 6) for _ in range(R.randint(1, 9))])', n: 40, ex: ['assign_tasks([3], [4, 5, 3, 3, 2, 1, 1]) == [0, 0, 0, 0, 0, 0, 0]', 'assign_tasks([1, 3], [6, 1, 1]) == [0, 1, 1]'] }),
  fn({ en: 'n rooms 0…n−1, meetings `[start, end)` with different starts. Each meeting takes the free room with the smallest number; if none is free, it is delayed until one is (same length); earlier original starts go first. Return the room that held the most meetings (ties: smallest number).', hi: 'n rooms 0…n−1, meetings `[start, end)`, starts alag. Har meeting sabse chhote number ka free room leti hai; free na ho to tab tak deri (length wahi); pehle ka asli start pehle. Sabse zyada meetings wala room (barabari: chhota number) return karo.', sig: 'busiest_room(n, meetings)',
    sol: c`import heapq

def busiest_room(n, meetings):
    free, busy, count = list(range(n)), [], [0] * n
    for start, end in sorted(meetings):
        while busy and busy[0][0] <= start:
            heapq.heappush(free, heapq.heappop(busy)[1])
        if free:
            room = heapq.heappop(free)
        else:
            ready, room = heapq.heappop(busy)      # delayed until this room is free
            end += ready - start
        heapq.heappush(busy, (end, room))
        count[room] += 1
    return count.index(max(count))`, gen: '(R.randint(1, 4), [[s, s + R.randint(1, 8)] for s in R.sample(range(15), R.randint(1, 9))])', ex: ['busiest_room(2, [[4, 7], [0, 8], [7, 8], [2, 7], [6, 13]]) == 1', 'busiest_room(1, [[0, 8], [6, 8], [7, 9]]) == 0'] }),
  fn({ en: 'Friend i is there from times[i][0] to times[i][1] and takes the free chair with the smallest number (a chair becomes free at the moment of leaving). Return the chair of friend `target`. All arrivals are different.', hi: 'Dost i times[i][0] se times[i][1] tak hai aur sabse chhote number ki khaali kursi leta hai (jaate hi kursi khaali). Dost `target` ki kursi return karo. Saare arrivals alag.', sig: 'chair_of(times, target)',
    sol: c`import heapq

def chair_of(times, target):
    order = sorted(range(len(times)), key=lambda i: times[i][0])
    free, taken = list(range(len(times))), []          # a sorted list is a heap
    for i in order:
        arrive, leave = times[i]
        while taken and taken[0][0] <= arrive:
            heapq.heappush(free, heapq.heappop(taken)[1])
        chair = heapq.heappop(free)
        if i == target:
            return chair
        heapq.heappush(taken, (leave, chair))`, gen: '(lambda ts: (ts, R.randrange(len(ts))))([[s, s + R.randint(1, 9)] for s in R.sample(range(1, 16), R.randint(2, 8))])', ex: ['chair_of([[2, 4], [9, 14], [4, 9], [1, 7], [13, 21]], 0) == 1', 'chair_of([[15, 22], [12, 16]], 1) == 0'] }),
  fn({ en: 'Buildings `[left, right, height]`, sorted by left. Return the outline as key points `[x, height]`: every place where the height of the silhouette changes; the last point has height 0.', hi: 'Buildings `[left, right, height]`, left se sorted. Outline key points `[x, height]` mein return karo: har jagah jahan silhouette ki height badle; aakhri point ki height 0.', sig: 'skyline(buildings)', one: true,
    sol: c`import heapq

def skyline(buildings):
    xs = sorted({x for l, r, _ in buildings for x in (l, r)})
    out, live, i = [], [], 0                       # live: (-height, right end)
    for x in xs:
        while i < len(buildings) and buildings[i][0] <= x:
            l, r, h = buildings[i]
            heapq.heappush(live, (-h, r))
            i += 1
        while live and live[0][1] <= x:            # lazily remove buildings that have ended
            heapq.heappop(live)
        height = -live[0][0] if live else 0
        if not out or out[-1][1] != height:
            out.append([x, height])
    return out`, ref: c`def skyline(buildings):
    out = []
    for x in range(0, max(r for _, r, _ in buildings) + 1):
        h = max((h for l, r, h in buildings if l <= x < r), default=0)
        if h != (out[-1][1] if out else 0):
            out.append([x, h])
    return out`, gen: 'sorted((lambda l: [l, l + R.randint(1, 7), R.randint(1, 9)])(R.randint(0, 12)) for _ in range(R.randint(1, 7)))', n: 40, ex: ['skyline([[2, 8, 7], [6, 8, 9]]) == [[2, 7], [6, 9], [8, 0]]', 'skyline([[3, 6, 9]]) == [[3, 9], [6, 0]]'] }),
);
