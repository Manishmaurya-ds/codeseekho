// DSA › Practice sets › Set 1: arrays, easy to medium. Tasks in our own words.
import { c, p, h, tip, quiz, mcq, fn, lesson } from '../kit.js';

export default lesson('set-1', 'Practice set 1: arrays', 'Practice set 1: arrays',
  p(`The next lessons are pure practice: well-known interview problems you haven't met in this course yet, told in our own words.

**How to train with them**

- 20 minutes per problem on your own. Then look at the hint or the solution, close it, and write it again **from memory**.
- Before you run it, say the running time aloud.
- Do five a day, not fifty on one Sunday.
- Mark the ones you couldn't do and try them again after a week.

This set: lists of numbers. You need loops, prefix sums, two pointers, sorting, sometimes a dict.`,
    `Agle lessons sirf practice hain: mashhoor interview problems jo is course mein ab tak nahi aaye, hamare apne shabdon mein.

**Inse kaise train karein**

- Har problem par khud 20 minute. Phir hint ya solution dekho, band karo, aur **yaad se** dobara likho.
- Chalane se pehle running time bolo.
- Din mein paanch karo, ek Sunday ko pachaas nahi.
- Jo na hue unhe mark karo aur ek hafte baad phir karo.

Ye set: numbers ki lists. Loops, prefix sums, two pointers, sorting, kabhi dict chahiye.`),
  quiz(
    mcq('"Largest sum of k neighbouring numbers." Which tool?', '"k lagatar numbers ka sabse bada jod." Kaunsa tool?', [['Sliding window', 'Sliding window'], ['Sorting', 'Sorting'], ['Recursion', 'Recursion']], 0, 'Add one, drop one.', 'Ek jodo, ek hatao.'),
    mcq('A task says "return any solution". What does that tell you?', 'Task kehta hai "koi bhi solution return karo". Matlab?', [['There may be several right answers; build one directly', 'Kai sahi jawab ho sakte hain; ek seedha banao'], ['The order of the output must be sorted', 'Output sorted hona chahiye'], ['The tests are random', 'Tests random hain']], 0, 'Often a simple construction is enough.', 'Aksar aasaan construction kaafi hai.'),
  ),

  h('Warm-up', 'Warm-up'),
  fn({ en: 'One move adds 1 to **all but one** number. How many moves until all are equal? (Turn it round: subtract 1 from one number.)', hi: 'Ek move **ek ko chhodkar** sabme 1 jodta hai. Sab barabar hone tak kitne moves? (Ulta socho: ek number se 1 ghatao.)', sig: 'equal_moves(nums)', one: true,
    sol: c`def equal_moves(nums):
    return sum(nums) - min(nums) * len(nums)`, ref: c`def equal_moves(nums):
    a, k = nums[:], 0
    while len(set(a)) > 1:
        m = a.index(max(a))
        a = [x + (i != m) for i, x in enumerate(a)]
        k += 1
    return k`, gen: 'rand_list(R, R.randint(1, 5), 0, 8)', ex: ['equal_moves([3, 0, 5, 4, 2]) == 14', 'equal_moves([4, 0, 8, 7, 7]) == 26'] }),
  fn({ en: 'At each time in `times` (sorted) a machine is switched on and then runs for d seconds (a new start sets the clock back to d). How many seconds does it run in total?', hi: '`times` (sorted) ke har time par machine on hoti hai aur d seconds chalti hai (naya start ghadi wapas d par). Kul kitne seconds chalti hai?', sig: 'running_time(times, d)',
    sol: c`def running_time(times, d):
    return sum(min(d, b - a) for a, b in zip(times, times[1:])) + (d if times else 0)`, ref: c`def running_time(times, d):
    return len({t + k for t in times for k in range(d)})`, gen: '(sorted(R.sample(range(30), R.randint(0, 7))), R.randint(0, 6))', ex: ['running_time([10, 11, 12, 13, 15, 18, 22], 3) == 14', 'running_time([2, 5, 8, 17, 18, 23], 2) == 11'] }),
  fn({ en: 'You may eat half of your n (even) sweets; `kinds` gives the type of each. Return the largest number of **different** types you can taste.', hi: 'Apni n (even) mithaiyon mein se aadhi kha sakte ho; `kinds` har ek ki type. Zyada se zyada kitni **alag** types chakh sakte ho?', sig: 'taste_kinds(kinds)', one: true,
    sol: c`def taste_kinds(kinds):
    return min(len(kinds) // 2, len(set(kinds)))`, gen: 'rand_list(R, 2 * R.randint(1, 6), 1, 6)', ex: ['taste_kinds([5, 6, 2, 2, 5, 5, 1, 2, 4, 5, 2, 4]) == 5', 'taste_kinds([3, 1, 6, 4, 5, 1, 3, 4]) == 4'] }),
  fn({ en: 'Return the length of the longest subsequence whose largest and smallest value differ by **exactly** 1 (0 if there is none).', hi: 'Sabse lambi subsequence ki length return karo jisme sabse badi aur chhoti value ka farq **theek** 1 ho (na ho to 0).', sig: 'neighbour_values(nums)', one: true,
    sol: c`from collections import Counter

def neighbour_values(nums):
    count = Counter(nums)
    return max((k + count[x + 1] for x, k in count.items() if x + 1 in count), default=0)`, ref: c`def neighbour_values(nums):
    return max([sum(y in (x, x + 1) for y in nums) for x in nums if x + 1 in nums], default=0)`, gen: 'rand_list(R, R.randint(0, 12), 0, 8)', ex: ['neighbour_values([5, 8, 8, 1, 8, 2, 5, 6, 5, 8, 4, 4]) == 5', 'neighbour_values([3, 2, 3, 2, 7, 6, 1, 8]) == 4'] }),
  fn({ en: 'An m × n table of zeros. Each operation `[a, b]` adds 1 to all cells with row < a and column < b. How many cells hold the largest value at the end?', hi: 'Zeros ka m × n table. Har operation `[a, b]`, row < a aur column < b wale cells mein 1 jodta hai. Ant mein kitne cells mein sabse badi value hai?', sig: 'top_cells(m, n, ops)',
    sol: c`def top_cells(m, n, ops):
    return min([m] + [a for a, _ in ops]) * min([n] + [b for _, b in ops])`, ref: c`def top_cells(m, n, ops):
    t = [sum(i < a and j < b for a, b in ops) for i in range(m) for j in range(n)]
    return t.count(max(t))`, gen: '(lambda m, n: (m, n, [[R.randint(1, m), R.randint(1, n)] for _ in range(R.randint(0, 5))]))(R.randint(1, 7), R.randint(1, 7))', ex: ['top_cells(3, 6, [[3, 2], [3, 4], [1, 6], [3, 5], [2, 4]]) == 2', 'top_cells(7, 3, [[6, 3], [7, 2]]) == 12'] }),
  fn({ en: '`bed`: 1 = plant, 0 = empty; no two neighbours may both be planted (true now). Can k more plants be put in?', hi: '`bed`: 1 = paudha, 0 = khaali; koi do padosi dono mein paudha nahi (abhi sahi hai). Kya k aur paudhe lag sakte hain?', sig: 'more_plants(bed, k)',
    sol: c`def more_plants(bed, k):
    row, i = [0] + bed + [0], 1
    while i <= len(bed):
        if row[i - 1] == row[i] == row[i + 1] == 0:
            row[i], k = 1, k - 1
        i += 1
    return k <= 0`, ref: c`def more_plants(bed, k):
    n = len(bed)
    b = 0
    for m in range(1 << n):
        r = [m >> i & 1 for i in range(n)]
        if all(not (x and not y) for x, y in zip(bed, r)) and not m & m << 1:
            b = max(b, sum(r) - sum(bed))
    return b >= k`, gen: '((lambda m, n: [m >> i & 1 if not (m & m << 1) >> i & 1 else 0 for i in range(n)])(R.randrange(512), R.randint(1, 9)), R.randint(0, 4))', ex: ['more_plants([1, 0, 0, 0, 0, 1, 0, 0, 1], 2) is False', 'more_plants([1, 0, 0, 0, 0, 1], 1) is True'] }),
  fn({ en: 'Several sorted lists (at least two). Take two numbers from two **different** lists; return the largest |difference|.', hi: 'Kai sorted lists (kam se kam do). Do **alag** lists se do numbers lo; sabse bada |farq| return karo.', sig: 'widest_pair(arrays)', one: true,
    sol: c`def widest_pair(arrays):
    low, high, best = arrays[0][0], arrays[0][-1], 0
    for row in arrays[1:]:
        best = max(best, row[-1] - low, high - row[0])
        low, high = min(low, row[0]), max(high, row[-1])
    return best`, ref: c`def widest_pair(arrays):
    return max(abs(x - y) for i, a in enumerate(arrays) for b in arrays[:i] for x in a for y in b)`, gen: '[sorted(rand_list(R, R.randint(1, 4), -20, 20)) for _ in range(R.randint(2, 5))]', ex: ['widest_pair([[-20, -18, 13], [-10, 5, 5, 18], [-5], [9]]) == 38', 'widest_pair([[-1, 2, 17, 18], [-12]]) == 30'] }),
  fn({ en: 'The *degree* is the count of the most frequent value. Return the length of the shortest subarray with the same degree as the whole list.', hi: '*Degree* = sabse zyada baar aane wali value ki ginti. Poori list jitni degree wale sabse chhote subarray ki length return karo.', sig: 'same_degree(nums)', one: true,
    sol: c`def same_degree(nums):
    first, count, best = {}, {}, (0, 0)               # (degree, -length)
    for i, x in enumerate(nums):
        first.setdefault(x, i)
        count[x] = count.get(x, 0) + 1
        best = max(best, (count[x], first[x] - i - 1))
    return -best[1]`, ref: c`def same_degree(nums):
    d = max(map(nums.count, nums))
    n = len(nums)
    return min(j - i for i in range(n) for j in range(i + 1, n + 1) if max(map(nums[i:j].count, nums[i:j])) == d)`, gen: 'rand_list(R, R.randint(1, 10), 1, 4)', ex: ['same_degree([3, 1, 3, 4, 3, 4, 2, 1, 1, 3]) == 10', 'same_degree([2, 1, 2, 1, 2, 1, 3, 4]) == 5'] }),
  fn({ en: 'Code words: `0`, `10`, `11`. The bits end with 0. Must the last word be the single `0`?', hi: 'Code words: `0`, `10`, `11`. Bits 0 par khatam. Kya aakhri word akela `0` hi hoga?', sig: 'ends_with_single(bits)', one: true,
    sol: c`def ends_with_single(bits):
    i = 0
    while i < len(bits) - 1:
        i += bits[i] + 1                 # 1 begins a word of two bits
    return i == len(bits) - 1`, gen: 'rand_list(R, R.randint(0, 9), 0, 1) + [0]', ex: ['ends_with_single([0, 1, 1, 0, 0, 0, 1, 0, 1, 0]) is False', 'ends_with_single([0, 1, 1, 0, 0, 0, 0]) is True'] }),
  fn({ en: 'Return the index of the largest number if it is at least twice as large as every other one, else −1. (n ≥ 2, one largest)', hi: 'Sabse bade number ka index return karo agar wo har doosre se kam se kam double ho, warna −1. (n ≥ 2, ek hi sabse bada)', sig: 'dominant_index(nums)', one: true,
    sol: c`def dominant_index(nums):
    first = second = -1
    for x in nums:
        if x > first:
            first, second = x, first
        elif x > second:
            second = x
    return nums.index(first) if first >= 2 * second else -1`, gen: '(lambda q: q + [max(q) + R.randint(1, 20)])(rand_list(R, R.randint(1, 5), 0, 12)) if R.random() < .6 else R.sample(range(30), R.randint(2, 6))', ex: ['dominant_index([10, 12, 12, 4, 12, 29]) == 5', 'dominant_index([11, 18, 22, 14, 21, 15]) == -1'] }),
  fn({ en: 'Return the largest distance between two neighbouring 1s in the binary form of n (0 if there are fewer than two).', hi: 'n ke binary roop mein do padosi 1 ke beech sabse badi doori return karo (do se kam hon to 0).', sig: 'widest_gap(n)', one: true,
    sol: c`def widest_gap(n):
    places = [i for i, b in enumerate(bin(n)) if b == "1"]
    return max((b - a for a, b in zip(places, places[1:])), default=0)`, ref: c`def widest_gap(n):
    s = bin(n)[2:].strip("0")
    return max((len(x) + 1 for x in s.split("1")[1:-1]), default=0)`, gen: 'R.randint(1, 5000)', ex: ['widest_gap(4099) == 11', 'widest_gap(2211) == 4'] }),
  fn({ en: 'Two people with boxes of sweets (`a`, `b`). They swap one box each and then have equally many. Return `[x, y]` (box of a, box of b); any solution.', hi: 'Do log mithai ke dabbon ke saath (`a`, `b`). Dono ek-ek dabba badalte hain aur barabar ho jaate hain. `[x, y]` (a ka dabba, b ka dabba) return karo; koi bhi solution.', sig: 'fair_swap(a, b)', mode: 'lambda g, w, a: g[0] in a[0] and g[1] in a[1] and sum(a[0]) - g[0] + g[1] == sum(a[1]) - g[1] + g[0]',
    sol: c`def fair_swap(a, b):
    half, other = (sum(a) - sum(b)) // 2, set(b)
    for x in a:
        if x - half in other:
            return [x, x - half]`, gen: '(lambda a, b: (a, b) if (sum(a) - sum(b)) % 2 == 0 and any(x - (sum(a) - sum(b)) // 2 in b for x in a) else ([1, 1, 5], [3, 6, 2]))(rand_list(R, R.randint(1, 5), 1, 9), rand_list(R, R.randint(1, 5), 1, 9))', cases: '[([2, 1, 1, 9, 7], [5, 2, 6, 9, 8]), ([1, 1, 5], [3, 6, 2])]' }),
  fn({ en: 'You may add any whole number from −k to k to each number (once). Return the smallest possible (max − min).', hi: 'Har number mein −k se k tak koi bhi poora number (ek baar) jod sakte ho. Sabse chhota (max − min) return karo.', sig: 'shrink_range(nums, k)',
    sol: c`def shrink_range(nums, k):
    return max(0, max(nums) - min(nums) - 2 * k)`, ref: c`def shrink_range(nums, k):
    lo, hi = min(nums), max(nums)
    return min(max(max(x - k, min(x + k, t)) for x in nums) - min(max(x - k, min(x + k, t)) for x in nums) for t in range(lo - k, hi + k + 1))`, gen: '(rand_list(R, R.randint(1, 7), 0, 15), R.randint(0, 6))', ex: ['shrink_range([11, 11, 10, 12, 10, 13, 5], 1) == 6', 'shrink_range([7, 0, 8, 14, 5, 0, 0], 6) == 2'] }),
  fn({ en: '`s` of I and D, length n. Return an order of 0 … n that rises at every I and falls at every D (any one).', hi: 'I aur D ki `s`, length n. 0 … n ka aisa kram return karo jo har I par badhe aur har D par ghate (koi bhi).', sig: 'rise_fall_order(s)', one: true, mode: 'lambda g, w, a: sorted(g) == list(range(len(a[0]) + 1)) and all((x < y) == (ch == "I") for x, y, ch in zip(g, g[1:], a[0]))',
    sol: c`def rise_fall_order(s):
    low, high, out = 0, len(s), []
    for ch in s:
        if ch == "I":
            out.append(low)
            low += 1
        else:
            out.append(high)
            high -= 1
    return out + [low]`, gen: 'rand_str(R, R.randint(0, 9), "ID")', cases: '[\'IIIDIDIII\', \'DDIDD\']' }),
  fn({ en: 'Queries `[x, i]`: add x to nums[i]. After each query: the sum of all even numbers. Return the list of these sums.', hi: 'Queries `[x, i]`: nums[i] mein x jodo. Har query ke baad: saare even numbers ka jod. In jodon ki list return karo.', sig: 'even_sums(nums, queries)',
    sol: c`def even_sums(nums, queries):
    nums, out = nums[:], []
    total = sum(x for x in nums if x % 2 == 0)
    for x, i in queries:
        if nums[i] % 2 == 0:
            total -= nums[i]
        nums[i] += x
        if nums[i] % 2 == 0:
            total += nums[i]
        out.append(total)
    return out`, ref: c`def even_sums(nums, queries):
    a, o = nums[:], []
    for x, i in queries:
        a[i] += x
        o.append(sum(y for y in a if not y & 1))
    return o`, gen: '(lambda n: (rand_list(R, n, -9, 9), [[R.randint(-5, 5), R.randrange(n)] for _ in range(R.randint(0, 6))]))(R.randint(1, 6))', ex: ['even_sums([-6, 9, 6, -2, 8, 4], [[4, 1], [-2, 3]]) == [10, 8]', 'even_sums([9, 4, 5, 9], [[1, 0]]) == [14]'] }),
  fn({ en: 'A huge number as a list of digits. Return the digit list of number + k, without converting the whole list to an int.', hi: 'Bahut bada number digits ki list mein. number + k ki digit list return karo, poori list ko int banaye bina.', sig: 'add_to_digits(digits, k)', forbid: ['int', 'join'],
    sol: c`def add_to_digits(digits, k):
    out = []
    for d in reversed(digits):
        k, r = divmod(d + k, 10)
        out.append(r)
    while k:
        k, r = divmod(k, 10)
        out.append(r)
    return out[::-1]`, ref: c`def add_to_digits(digits, k):
    n = 0
    for d in digits:
        n = n * 10 + d
    return [ord(x) - 48 for x in str(n + k)]`, gen: '([R.randint(1, 9)] + rand_list(R, R.randint(0, 6), 0, 9), R.randint(0, 3000))', ex: ['add_to_digits([5, 3, 7, 5, 9, 1, 4], 596) == [5, 3, 7, 6, 5, 1, 0]', 'add_to_digits([7, 2, 0], 655) == [1, 3, 7, 5]'] }),

  h('Medium', 'Medium'),
  fn({ en: 'Houses and heaters on a street. All heaters get the same radius. Return the smallest radius that warms every house.', hi: 'Sadak par ghar aur heaters. Saare heaters ka same radius. Har ghar garm karne wala sabse chhota radius return karo.', sig: 'heater_radius(houses, heaters)',
    sol: c`from bisect import bisect_left

def heater_radius(houses, heaters):
    heaters, radius = sorted(heaters), 0
    for x in houses:
        i = bisect_left(heaters, x)
        near = min(abs(x - y) for y in heaters[max(0, i - 1):i + 1])
        radius = max(radius, near)
    return radius`, ref: c`def heater_radius(houses, heaters):
    return max(min(abs(x - y) for y in heaters) for x in houses)`, gen: '(rand_list(R, R.randint(1, 8), 1, 50), rand_list(R, R.randint(1, 5), 1, 50))', ex: ['heater_radius([19, 8, 15, 26, 28, 42], [34, 12, 23, 10, 24]) == 8', 'heater_radius([29, 50, 41], [6, 43, 8]) == 14'] }),
  fn({ en: 'Can the list become non-falling if you change **at most one** number (to anything)?', hi: 'Kya **zyada se zyada ek** number (kuch bhi mein) badalne se list kabhi na ghatne wali ban sakti hai?', sig: 'one_change(nums)', one: true,
    sol: c`def one_change(nums):
    a, used = nums[:], False
    for i in range(1, len(a)):
        if a[i] < a[i - 1]:
            if used:
                return False
            used = True
            if i > 1 and a[i] < a[i - 2]:
                a[i] = a[i - 1]                # raise this one
            # otherwise the one before can be lowered: nothing more to do
    return True`, ref: c`def one_change(nums):
    n = len(nums)
    for i in range(n):
        b = nums[:i] + nums[i + 1:]
        if b == sorted(b):
            return True
    return n == 0`, gen: 'rand_list(R, R.randint(1, 7), 0, 9)', ex: ['one_change([9, 9, 9, 7, 7, 8, 8]) is False', 'one_change([9, 0, 2, 2, 2, 4, 5]) is True'] }),
  fn({ en: 'Return an order of 1 … n in which the differences |a[i] − a[i + 1]| take exactly k different values (1 ≤ k < n). Any one.', hi: '1 … n ka aisa kram return karo jisme |a[i] − a[i + 1]| ki theek k alag values hon (1 ≤ k < n). Koi bhi.', sig: 'k_differences(n, k)', mode: 'lambda g, w, a: sorted(g) == list(range(1, a[0] + 1)) and len({abs(x - y) for x, y in zip(g, g[1:])}) == a[1]', hint: ['1, k + 1, 2, k, 3, … gives the differences k, k − 1, k − 2, …; the rest in order.', '1, k + 1, 2, k, 3, … se differences k, k − 1, k − 2, …; baaki seedhe.'],
    sol: c`def k_differences(n, k):
    low, high, out = 1, k + 1, []
    while low <= high:
        out.append(low)
        low += 1
        if low <= high:
            out.append(high)
            high -= 1
    return out + list(range(k + 2, n + 1))`, gen: '(lambda n: (n, R.randint(1, n - 1)))(R.randint(2, 12))', cases: '[(12, 11), (7, 5)]' }),
  fn({ en: 'Heights of the ground; `v` drops fall one after the other at place k. A drop moves left as long as it doesn\'t rise and stays at the lowest (nearest) place it can reach **below** its start; if there is none on the left, the same to the right; else it stays at k. Return the heights at the end.', hi: 'Zameen ki heights; `v` boondein ek-ek karke jagah k par girti hain. Boond baayen jaati hai jab tak upar na chadhna pade aur apni shuruaat se **neeche** sabse neechi (sabse paas) jagah par rukti hai; baayen na ho to daayen wahi; warna k par. Ant ki heights return karo.', sig: 'pour_water(heights, v, k)',
    sol: c`def pour_water(heights, v, k):
    h = heights[:]
    for _ in range(v):
        for step in (-1, 1):
            best = i = k
            while 0 <= i + step < len(h) and h[i + step] <= h[i]:
                i += step
                if h[i] < h[best]:
                    best = i
            if best != k:
                break
        h[best] += 1
    return h`, gen: '(lambda n: (rand_list(R, n, 0, 5), R.randint(0, 6), R.randrange(n)))(R.randint(1, 8))', ex: ['pour_water([4, 5, 2, 3, 0, 0, 5], 0, 0) == [4, 5, 2, 3, 0, 0, 5]', 'pour_water([0, 2, 4], 2, 2) == [2, 2, 4]'] }),
  fn({ en: 'An order of 0 … n − 1. Are there exactly as many inversions (i < j, a[i] > a[j]) as neighbouring inversions (j = i + 1)? O(n).', hi: '0 … n − 1 ka kram. Kya inversions (i < j, a[i] > a[j]) theek padosi inversions (j = i + 1) jitne hain? O(n).', sig: 'only_local(a)', one: true,
    sol: c`def only_local(a):
    return all(abs(x - i) <= 1 for i, x in enumerate(a))`, ref: c`def only_local(a):
    n = len(a)
    return sum(a[i] > a[j] for i in range(n) for j in range(i + 1, n)) == sum(x > y for x, y in zip(a, a[1:]))`, gen: '(lambda n: R.sample(range(n), n))(R.randint(1, 5))', ex: ['only_local([1, 3, 2, 4, 0]) is False', 'only_local([0, 1, 2, 3, 4]) is True'] }),
  fn({ en: 'Count the subarrays whose largest number lies between `left` and `right` (both included).', hi: 'Wo subarrays gino jinka sabse bada number `left` aur `right` (dono shaamil) ke beech ho.', sig: 'bounded_max(nums, left, right)', hint: ['count(max ≤ right) − count(max < left).', 'count(max ≤ right) − count(max < left).'],
    sol: c`def bounded_max(nums, left, right):
    def at_most(limit):
        total = run = 0
        for x in nums:
            run = run + 1 if x <= limit else 0        # subarrays that end here
            total += run
        return total

    return at_most(right) - at_most(left - 1)`, ref: c`def bounded_max(nums, left, right):
    n = len(nums)
    return sum(left <= max(nums[i:j]) <= right for i in range(n) for j in range(i + 1, n + 1))`, gen: '(rand_list(R, R.randint(1, 10), 0, 9), *sorted([R.randint(0, 9), R.randint(0, 9)]))', ex: ['bounded_max([7, 2, 5, 4, 1, 7, 1, 1, 0, 2], 2, 8) == 48', 'bounded_max([6, 0, 4, 6, 4, 4], 2, 8) == 20'] }),
  fn({ en: 'A mountain rises strictly and then falls strictly (length ≥ 3). Return the length of the longest mountain subarray, or 0.', hi: 'Pahaad pehle strictly badhta, phir strictly ghat-ta hai (length ≥ 3). Sabse lambe pahaad subarray ki length ya 0 return karo.', sig: 'longest_mountain(nums)', one: true,
    sol: c`def longest_mountain(nums):
    up = down = best = 0
    for a, b in zip(nums, nums[1:]):
        if a < b:
            up, down = (1 if down else up + 1), 0
        elif a > b and up:
            down += 1
            best = max(best, up + down + 1)
        else:
            up = down = 0
    return best`, ref: c`def longest_mountain(nums):
    n, r = len(nums), 0
    for i in range(n):
        for j in range(i + 3, n + 1):
            a = nums[i:j]
            k = a.index(max(a))
            if 0 < k < len(a) - 1 and all(x < y for x, y in zip(a[:k + 1], a[1:k + 1])) and all(x > y for x, y in zip(a[k:], a[k + 1:])):
                r = max(r, j - i)
    return r`, gen: 'rand_list(R, R.randint(0, 12), 0, 6)', ex: ['longest_mountain([2, 5, 2, 4, 6, 2, 2, 2, 4, 4, 4, 1]) == 4', 'longest_mountain([2, 2, 5, 4, 3, 2, 2, 4]) == 5'] }),
  fn({ en: 'To **each** number add k or subtract k. Return the smallest possible (max − min). Sort; the first ones go up, the rest go down.', hi: '**Har** number mein k jodo ya ghatao. Sabse chhota (max − min) return karo. Sort; pehle wale upar, baaki neeche.', sig: 'squeeze_range(nums, k)',
    sol: c`def squeeze_range(nums, k):
    a = sorted(nums)
    best = a[-1] - a[0]
    for x, y in zip(a, a[1:]):                       # everything up to x goes up, from y on down
        best = min(best, max(x + k, a[-1] - k) - min(a[0] + k, y - k))
    return best`, ref: c`def squeeze_range(nums, k):
    from itertools import product
    return min(max(q) - min(q) for q in product(*[(x - k, x + k) for x in nums]))`, gen: '(rand_list(R, R.randint(1, 7), 0, 15), R.randint(0, 8))', ex: ['squeeze_range([10, 12, 11, 12, 2, 13, 13], 4) == 3', 'squeeze_range([2, 11, 10, 15, 12, 5], 5) == 5'] }),
  fn({ en: 'Cut the list into `left` + `right` (both non-empty) such that every number of left ≤ every number of right. Return the smallest length of left (a solution exists).', hi: 'List ko `left` + `right` (dono non-empty) mein kaato taaki left ka har number ≤ right ka har number. Left ki sabse chhoti length return karo (solution hai).', sig: 'first_part(nums)', one: true,
    sol: c`def first_part(nums):
    size, inside, top = 1, nums[0], nums[0]           # inside: maximum of left, top: maximum so far
    for i, x in enumerate(nums):
        top = max(top, x)
        if x < inside:                                # x must belong to left as well
            size, inside = i + 1, top
    return size`, ref: c`def first_part(nums):
    return next(k for k in range(1, len(nums)) if max(nums[:k]) <= min(nums[k:]))`, gen: '(lambda a: a + [max(a) + R.randint(0, 3)])(rand_list(R, R.randint(1, 9), 0, 12))', ex: ['first_part([12, 11, 7, 4, 5, 8, 10, 7, 11, 12]) == 9', 'first_part([7, 3, 5, 8, 7, 0, 0, 11]) == 7'] }),

  h('Tables', 'Tables'),
  fn({ en: '`grid`: heights of houses. You may raise houses, but the view from all four sides (row and column maxima) must not change. Return the largest total increase.', hi: '`grid`: gharon ki heights. Ghar unche kar sakte ho, par chaaron taraf ka drishya (row aur column maxima) na badle. Sabse zyada kul badhaav return karo.', sig: 'raise_city(grid)', one: true,
    sol: c`def raise_city(grid):
    rows, cols = [max(r) for r in grid], [max(q) for q in zip(*grid)]
    return sum(min(a, b) - x for a, row in zip(rows, grid) for b, x in zip(cols, row))`, gen: '(lambda n, m: [rand_list(R, m, 0, 9) for _ in range(n)])(R.randint(1, 5), R.randint(1, 5))', ex: ['raise_city([[3, 8, 9], [4, 4, 7], [5, 6, 8], [4, 5, 6]]) == 10', 'raise_city([[1], [0], [1], [8], [7]]) == 0'] }),
  fn({ en: 'Count the 3 × 3 squares inside the grid that contain 1 … 9 once each and have equal sums in all rows, columns and both diagonals.', hi: 'Grid ke andar wo 3 × 3 squares gino jinme 1 … 9 ek-ek baar hon aur saari rows, columns aur dono diagonals ka jod barabar ho.', sig: 'magic_squares(grid)', one: true,
    sol: c`def magic_squares(grid):
    def magic(i, j):
        s = [grid[i + a][j:j + 3] for a in range(3)]
        if sorted(sum(s, [])) != list(range(1, 10)):
            return False
        lines = s + [list(q) for q in zip(*s)] + [[s[k][k] for k in range(3)], [s[k][2 - k] for k in range(3)]]
        return all(sum(line) == 15 for line in lines)

    return sum(magic(i, j) for i in range(len(grid) - 2) for j in range(len(grid[0]) - 2))`, gen: '(lambda M: [[R.randint(0, 9)] + row + [R.randint(0, 9)] for row in M] + [rand_list(R, 5, 0, 9)] * R.randint(0, 1))(R.choice([[[4, 3, 8], [9, 5, 1], [2, 7, 6]], [[2, 7, 6], [9, 5, 1], [4, 3, 8]], [[5, 5, 5], [5, 5, 5], [5, 5, 5]], [[2, 7, 6], [9, 5, 1], [4, 8, 3]]]))', ex: ['magic_squares([[9, 2, 7, 6, 1], [9, 9, 5, 1, 4], [6, 4, 3, 8, 7]]) == 1', 'magic_squares([[2, 5, 5, 5, 8], [2, 5, 5, 5, 5], [2, 5, 5, 5, 1]]) == 0'] }),
  fn({ en: 'Table of 0/1. You may flip any rows and columns (0 ↔ 1) as often as you like. Each row is read as a binary number. Return the largest possible sum.', hi: '0/1 ka table. Kitni bhi rows aur columns flip (0 ↔ 1) kar sakte ho. Har row binary number. Sabse bada jod return karo.', sig: 'flip_score(grid)', one: true,
    sol: c`def flip_score(grid):
    n, m = len(grid), len(grid[0])
    total = n << m - 1                                # make the first column all 1 by row flips
    for j in range(1, m):
        same = sum(row[j] == row[0] for row in grid)  # these are 1 after the row flips
        total += max(same, n - same) << m - 1 - j
    return total`, ref: c`def flip_score(grid):
    n, m = len(grid), len(grid[0])
    b = 0
    for r in range(1 << n):
        t = 0
        for j in range(m):
            k = sum(grid[i][j] ^ (r >> i & 1) for i in range(n))
            t += max(k, n - k) << m - 1 - j
        b = max(b, t)
    return b`, gen: '(lambda n, m: [rand_list(R, m, 0, 1) for _ in range(n)])(R.randint(1, 5), R.randint(1, 5))', ex: ['flip_score([[1, 0, 0], [1, 1, 0], [0, 0, 1], [0, 0, 1]]) == 26', 'flip_score([[0], [1], [0], [1], [0]]) == 5'] }),
  fn({ en: 'Towers of cubes on a grid, `grid[i][j]` high. Return the sum of the areas of the three shadows (from above, from the front, from the side).', hi: 'Grid par cubes ke towers, `grid[i][j]` unche. Teen parchhaiyon (upar, saamne, side) ke area ka jod return karo.', sig: 'shadow_area(grid)', one: true,
    sol: c`def shadow_area(grid):
    return sum(x > 0 for row in grid for x in row) + sum(map(max, grid)) + sum(map(max, zip(*grid)))`, gen: '(lambda n: [rand_list(R, n, 0, 5) for _ in range(n)])(R.randint(1, 5))', ex: ['shadow_area([[3, 3, 1], [5, 2, 5], [5, 4, 2]]) == 36', 'shadow_area([[1, 5], [5, 5]]) == 24'] }),
  fn({ en: 'The same towers glued together. Return the total surface (also the bottom).', hi: 'Wahi towers chipke hue. Kul surface (neeche ka bhi) return karo.', sig: 'tower_surface(grid)', one: true,
    sol: c`def tower_surface(grid):
    n, area = len(grid), 0
    for i in range(n):
        for j in range(n):
            x = grid[i][j]
            if x:
                area += 2 + 4 * x
            if i:
                area -= 2 * min(x, grid[i - 1][j])      # touching sides disappear
            if j:
                area -= 2 * min(x, grid[i][j - 1])
    return area`, ref: c`def tower_surface(grid):
    n = len(grid)
    c = {(i, j, k) for i in range(n) for j in range(n) for k in range(grid[i][j])}
    return sum((i + a, j + b, k + d) not in c for i, j, k in c for a, b, d in ((1, 0, 0), (-1, 0, 0), (0, 1, 0), (0, -1, 0), (0, 0, 1), (0, 0, -1)))`, gen: '(lambda n: [rand_list(R, n, 0, 4) for _ in range(n)])(R.randint(1, 4))', ex: ['tower_surface([[4, 3, 1], [3, 3, 4], [1, 3, 1]]) == 62', 'tower_surface([[4, 2], [0, 2]]) == 30'] }),
);
