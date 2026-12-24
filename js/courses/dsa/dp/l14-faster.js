// DSA › Dynamic programming › 14. Making a DP faster, hard problems. Original lesson for CodeSeekho.
import { c, p, h, tip, warn, ex, quiz, mcq, fn, prog, lesson } from '../kit.js';

export default lesson('dp-faster', 'Making a DP faster', 'DP ko tez banana',
  p(`Your DP is correct, but too slow. The work is always **(number of cells) · (work per cell)**, so there are two places to save.

**Less work per cell**

- The cell is a **sum over a range** of old cells → prefix sums or a running sum: O(1).
- The cell is a **max/min over a sliding window** of old cells → a monotonic deque: O(1) on average.
- The cell is the best of all old cells **with a smaller key** → binary search (as in the fast LIS) or a Fenwick tree: O(log n).
- From one split place to the next only little changes → grow the last piece step by step and keep its data up to date.

**Fewer cells**

- An index that follows from the others can go (the number of ones in the mask).
- **Turn value and index round**: not "smallest number of throws for n floors", but "most floors with m throws".
- Only few states can really be reached → a dict instead of a table.
- n is huge (10¹⁸), but the step is always the same → the step is a **matrix**; take its power: O(k³ · log n).`,
    `Tumhara DP sahi hai, par slow. Kaam hamesha **(cells ki ginti) · (har cell ka kaam)**, to bachat do jagah.

**Har cell mein kam kaam**

- Cell purane cells ki **range ka jod** → prefix sums ya running sum: O(1).
- Cell purane cells ki **sliding window ka max/min** → monotonic deque: average O(1).
- Cell **chhoti key wale** saare purane cells mein sabse achha → binary search (tez LIS ki tarah) ya Fenwick tree: O(log n).
- Ek split se agle split tak thoda hi badalta hai → aakhri tukda step by step badhao aur data update rakho.

**Kam cells**

- Jo index baaki se nikalta hai wo hata do (mask mein ones ki ginti).
- **Value aur index palto**: "n floors ke liye kam se kam throws" nahi, "m throws se zyada se zyada floors".
- Kam states hi sach mein pahunchti hain → table ki jagah dict.
- n bahut bada (10¹⁸), par kadam hamesha same → kadam ek **matrix**; uski power lo: O(k³ · log n).`),
  ex('A window maximum inside a DP', 'DP ke andar window maximum', c`from collections import deque

points, k = [4, -7, -2, 3, -9, 1, 5], 2          # jump 1 … k places ahead, collect the points

slow = [points[0]]
for i in range(1, len(points)):
    slow.append(points[i] + max(slow[max(0, i - k):i]))        # O(k) per cell
print(slow)

best, window = [points[0]], deque([0])             # places; their best values fall from left to right
for i in range(1, len(points)):
    if window[0] < i - k:
        window.popleft()                           # too far away
    best.append(points[i] + best[window[0]])       # the front is the maximum
    while window and best[window[-1]] <= best[i]:
        window.pop()                               # weaker and older: never needed again
    window.append(i)
    print(i, best[i], "window:", list(window))
print(best == slow)`,
    `- The formula is the same; only "max of the last k cells" is answered by the deque in O(1).
- Every place goes in once and out at most once, so the whole DP is O(n), even for k = 100 000.`,
    `- Formula wahi hai; bas "pichhle k cells ka max" deque O(1) mein deta hai.
- Har jagah ek baar andar, zyada se zyada ek baar bahar, to poora DP O(n), k = 100 000 par bhi.`),
  ex('A step as a matrix', 'Kadam ek matrix', c`# strings of n letters a, b, c without two equal neighbours AND without "ac" / "ca"
step = [[0, 1, 0],        # after a: only b
        [1, 0, 1],        # after b: a or c
        [0, 1, 0]]        # after c: only b
MOD = 10 ** 9 + 7

def times(A, B):
    return [[sum(x * y for x, y in zip(row, col)) % MOD for col in zip(*B)] for row in A]

def power(M, e):
    R = [[int(i == j) for j in range(len(M))] for i in range(len(M))]
    while e:
        if e & 1:
            R = times(R, M)
        M, e = times(M, M), e >> 1
    return R

for n in (1, 2, 3, 4, 10 ** 18):
    print(n, sum(map(sum, power(step, n - 1))) % MOD)`,
    `- Entry (i, j) of step¹ says: in one step from i to j. Entry (i, j) of stepᵐ: the number of ways in m steps.
- All strings of length n: all entries of stepⁿ⁻¹ added up.
- 10¹⁸ needs only 60 squarings.`,
    `- step¹ ki entry (i, j): ek kadam mein i se j. stepᵐ ki entry (i, j): m kadam mein kitne tareeke.
- n length ki saari strings: stepⁿ⁻¹ ki saari entries ka jod.
- 10¹⁸ ke liye sirf 60 baar square.`),
  warn(`First make it correct, then fast. Keep the slow version and compare both on hundreds of small random inputs. That is how every problem on this page was checked.`,
    `Pehle sahi, phir tez. Slow version rakho aur dono ko saikdon chhote random inputs par compare karo. Is page ka har problem aise hi check hua.`),
  quiz(
    mcq('best[i] = x[i] + min(best[i − k … i − 1]). Which tool makes it O(n)?', 'best[i] = x[i] + min(best[i − k … i − 1]). O(n) kaunsa tool banata hai?', [['A monotonic deque', 'Monotonic deque'], ['Prefix sums', 'Prefix sums'], ['Recursion', 'Recursion']], 0, 'A minimum of a sliding window.', 'Sliding window ka minimum.'),
    mcq('ways[i] = ways[i − 1] + … + ways[i − k]. Which tool?', 'ways[i] = ways[i − 1] + … + ways[i − k]. Kaunsa tool?', [['A running sum', 'Running sum'], ['A matrix of size 10⁵', '10⁵ size ki matrix'], ['A bit mask', 'Bit mask']], 0, 'Add the new one, subtract the one that falls out.', 'Naya jodo, bahar jaane wala ghatao.'),
    mcq('A recurrence with 3 states and n = 10¹⁸?', '3 states wali recurrence aur n = 10¹⁸?', [['Matrix power: about 60 squarings', 'Matrix power: lagbhag 60 squares'], ['A loop with 10¹⁸ steps', '10¹⁸ steps ka loop'], ['A table of size 10¹⁸', '10¹⁸ size ka table']], 0, '3³ · 60 multiplications.', '3³ · 60 multiplications.'),
  ),

  h('Practice: fewer steps per cell', 'Practice: har cell mein kam steps'),
  fn({ en: 'Boxes must be delivered in order; `boxes[i] = [port, weight]`. One trip takes at most `max_boxes` boxes of at most `max_weight` together. A trip: load, drive to the port of each box (equal neighbouring ports: one drive), drive back. Return the fewest drives. O(n) with a deque, or O(n · window).', hi: 'Boxes kram mein pahunchane hain; `boxes[i] = [port, weight]`. Ek trip mein zyada se zyada `max_boxes` boxes, kul `max_weight` tak. Trip: load, har box ke port par jao (lagatar same port: ek drive), wapas. Kam se kam drives return karo. Deque se O(n), ya O(n · window).', sig: 'fewest_drives(boxes, max_boxes, max_weight)',
    sol: c`from collections import deque

def fewest_drives(boxes, max_boxes, max_weight):
    n = len(boxes)
    weight, change = [0] * (n + 1), [0] * (n + 1)          # change[i]: port changes among the boxes 1 … i
    for i, (port, w) in enumerate(boxes, 1):
        weight[i] = weight[i - 1] + w
        change[i] = change[i - 1] + (i > 1 and boxes[i - 2][0] != port)
    best = [0] * (n + 1)
    # last trip j + 1 … i costs change[i] - change[j + 1] + 2
    window = deque([0])
    key = lambda j: best[j] - change[j + 1]
    for i in range(1, n + 1):
        while i - window[0] > max_boxes or weight[i] - weight[window[0]] > max_weight:
            window.popleft()
        best[i] = key(window[0]) + change[i] + 2
        if i < n:
            while window and key(window[-1]) >= key(i):
                window.pop()
            window.append(i)
    return best[n]`, ref: c`def fewest_drives(boxes, max_boxes, max_weight):
    from functools import lru_cache
    @lru_cache(None)
    def go(i):
        if i == len(boxes):
            return 0
        b = None
        for j in range(i + 1, min(len(boxes), i + max_boxes) + 1):
            if sum(w for _, w in boxes[i:j]) > max_weight:
                break
            t = 2 + sum(boxes[x][0] != boxes[x + 1][0] for x in range(i, j - 1)) + go(j)
            b = t if b is None else min(b, t)
        return b
    return go(0)`, gen: '([[R.randint(1, 3), R.randint(1, 4)] for _ in range(R.randint(1, 10))], R.randint(1, 5), R.randint(4, 12))', ex: ['fewest_drives([[3, 2], [1, 4], [2, 4], [1, 3], [2, 4]], 4, 9) == 8', 'fewest_drives([[3, 4], [2, 3]], 3, 11) == 3'] }),
  fn({ en: 'Tyres `[f, r]`: the x-th lap in a row on the same tyre takes f · rˣ⁻¹ seconds (r ≥ 2). Before any lap you may change to a new tyre of any kind for `change` seconds. Return the smallest time for `laps` laps. (Nobody drives more than about 17 laps on one tyre. Why?)', hi: 'Tyres `[f, r]`: ek hi tyre par lagatar x-va lap f · rˣ⁻¹ second leta hai (r ≥ 2). Kisi bhi lap se pehle `change` second mein kisi bhi tarah ka naya tyre. `laps` laps ka sabse kam time return karo. (Ek tyre par koi lagbhag 17 se zyada laps nahi chalata. Kyun?)', sig: 'race_time(tyres, change, laps)', hint: ['When the next lap costs more than a change plus a first lap, a new tyre is better.', 'Jab agla lap, change plus pehle lap se mehnga ho, to naya tyre behtar.'],
    sol: c`def race_time(tyres, change, laps):
    INF = float("inf")
    stint = [INF] * (laps + 1)                           # stint[x]: fastest x laps on one tyre
    for f, r in tyres:
        lap, total, x = f, 0, 0
        while x < laps and lap <= change + f:
            x, total = x + 1, total + lap
            stint[x] = min(stint[x], total)
            lap *= r
    longest = max(x for x in range(1, laps + 1) if stint[x] < INF)
    best = [-change] + [INF] * laps                      # the first tyre needs no change
    for i in range(1, laps + 1):
        best[i] = change + min(best[i - x] + stint[x] for x in range(1, min(i, longest) + 1))
    return best[laps]`, ref: c`def race_time(tyres, change, laps):
    b = [0] * (laps + 1)
    for i in range(1, laps + 1):
        b[i] = min((b[i - x] + change if x < i else 0) + sum(f * r ** e for e in range(x)) for f, r in tyres for x in range(1, i + 1))
    return b[laps]`, gen: '([[R.randint(1, 9), R.randint(2, 4)] for _ in range(R.randint(1, 4))], R.randint(1, 20), R.randint(1, 12))', ex: ['race_time([[2, 3], [6, 4], [6, 2], [1, 4]], 19, 12) == 125', 'race_time([[3, 3], [6, 4]], 17, 9) == 119'] }),
  fn({ en: 'Rooms 0 … n − 1, day 0 in room 0. If today\'s visit is the odd-th one in room i, tomorrow you go to `back[i]` ≤ i; if it is the even-th one, to room (i + 1) mod n. Return the first day on which every room has been visited, mod 10⁹ + 7.', hi: 'Rooms 0 … n − 1, din 0 par room 0. Aaj room i mein odd-vi baar ho to kal `back[i]` ≤ i mein jao; even-vi baar ho to room (i + 1) mod n mein. Pehla din return karo jab har room dekha ja chuka ho, mod 10⁹ + 7.', sig: 'first_full_day(back)', one: true, hint: ['When you first enter room i, all rooms before it have been visited an even number of times. So the way back[i] … i repeats exactly as the first time.', 'Room i mein pehli baar aate hi, pehle ke saare rooms even baar dekhe ja chuke hain. To back[i] … i ka raasta theek pehli baar jaisa dohrata hai.'],
    sol: c`def first_full_day(back):
    MOD, day = 10 ** 9 + 7, [0]                          # day[i]: first day in room i
    for i in range(len(back) - 1):
        again = day[i] - day[back[i]]                    # from back[i] up to i once more
        day.append((day[i] + 1 + again + 1) % MOD)
    return day[-1]`, ref: c`def first_full_day(back):
    n = len(back)
    c = [0] * n
    i = d = 0
    while True:
        c[i] += 1
        if all(c):
            return d % (10 ** 9 + 7)
        i = back[i] if c[i] % 2 else (i + 1) % n
        d += 1`, gen: '[R.randint(0, i) for i in range(R.randint(1, 10))]', ex: ['first_full_day([0, 1, 1, 2, 2, 2, 1, 1, 5, 6]) == 376', 'first_full_day([0, 0, 0, 1, 3, 5, 6, 2]) == 48'] }),
  fn({ en: 'Robots at places on a line; factories `[place, limit]` can repair at most `limit` robots. Return the smallest total distance (there is always enough room). Sorted robots go to sorted factories in groups.', hi: 'Line par robots; factories `[jagah, limit]` zyada se zyada `limit` robots theek karti hain. Sabse kam kul doori return karo (jagah hamesha kaafi). Sorted robots sorted factories mein groups mein jaate hain.', sig: 'robot_distance(robots, factories)',
    sol: c`def robot_distance(robots, factories):
    robots, INF = sorted(robots), float("inf")
    n = len(robots)
    best = [0] + [INF] * n                              # best[i]: the first i robots are served
    for place, limit in sorted(factories):
        for i in range(n, 0, -1):                       # the last t of them come here
            way = 0
            for t in range(1, min(limit, i) + 1):
                way += abs(robots[i - t] - place)
                best[i] = min(best[i], best[i - t] + way)
    return best[n]`, ref: c`def robot_distance(robots, factories):
    from itertools import permutations
    spots = [p for p, k in factories for _ in range(min(k, len(robots)))]
    return min(sum(abs(a - b) for a, b in zip(robots, q)) for q in set(permutations(spots, len(robots))))`, n: 25, gen: '(lambda n: (rand_list(R, n, -9, 9), [[R.randint(-9, 9), R.randint(0, 2)] for _ in range(R.randint(1, 2))] + [[R.randint(-9, 9), n]]))(R.randint(1, 4))', ex: ['robot_distance([-4, -7, -6, -2], [[-3, 0], [-7, 2], [2, 4]]) == 11', 'robot_distance([0, 7], [[8, 1], [-8, 2]]) == 9'] }),
  fn({ en: 'Count the pairs of lists (a, b) with a[i] + b[i] = nums[i], all ≥ 0, a never falling, b never rising, mod 10⁹ + 7. Use prefix sums.', hi: 'Lists (a, b) ke wo pairs gino jinme a[i] + b[i] = nums[i], sab ≥ 0, a kabhi na ghate, b kabhi na badhe, mod 10⁹ + 7. Prefix sums lo.', sig: 'monotone_splits(nums)', one: true,
    sol: c`def monotone_splits(nums):
    MOD = 10 ** 9 + 7
    ways = [1] * (nums[0] + 1)                          # ways[x]: a[i] = x
    for old, new in zip(nums, nums[1:]):
        extra = max(0, new - old)                       # a must grow by at least this much, so that b doesn't rise
        prefix, s = [], 0
        for w in ways:
            s += w
            prefix.append(s % MOD)
        ways = [prefix[min(x - extra, old)] if x >= extra else 0 for x in range(new + 1)]
    return sum(ways) % MOD`, ref: c`def monotone_splits(nums):
    from functools import lru_cache
    @lru_cache(None)
    def go(i, a, b):
        if i == len(nums):
            return 1
        return sum(go(i + 1, x, nums[i] - x) for x in range(a, nums[i] + 1) if nums[i] - x <= b)
    return go(0, 0, 10 ** 9) % (10 ** 9 + 7)`, gen: 'rand_list(R, R.randint(1, 6), 0, 8)', ex: ['monotone_splits([6, 6, 7, 6, 6, 7]) == 462', 'monotone_splits([0, 8, 6, 8, 3, 0]) == 0'] }),
  fn({ en: '`rules`: pairs `[end, count]`. Count the orders of 0 … n − 1 (n ≤ 300) such that for every rule the first end + 1 numbers have exactly `count` inversions, mod 10⁹ + 7.', hi: '`rules`: pairs `[end, count]`. 0 … n − 1 (n ≤ 300) ke wo kram gino jinme har rule ke liye pehle end + 1 numbers mein theek `count` inversions hon, mod 10⁹ + 7.', sig: 'orders_with_rules(n, rules)', hint: ['Same table as "k inversions", but at a rule every other cell becomes 0.', '"k inversions" wala table, bas rule par baaki saare cells 0.'],
    sol: c`def orders_with_rules(n, rules):
    MOD, rule = 10 ** 9 + 7, dict(map(tuple, rules))
    top = max(rule.values(), default=0)
    ways = [1] + [0] * top
    for i in range(n):
        if i:
            new, window = [], 0
            for s in range(top + 1):
                window += ways[s] - (ways[s - i - 1] if s > i else 0)       # the new number makes 0 … i inversions
                new.append(window % MOD)
            ways = new
        if i in rule:
            ways = [w if s == rule[i] else 0 for s, w in enumerate(ways)]
    return sum(ways) % MOD`, ref: c`def orders_with_rules(n, rules):
    from itertools import permutations
    return sum(all(sum(q[i] > q[j] for i in range(e + 1) for j in range(i + 1, e + 1)) == k for e, k in rules) for q in permutations(range(n)))`, gen: '(lambda n: (n, [[e, R.randint(0, 4)] for e in sorted(R.sample(range(n - 1), R.randint(0, n - 1)))[:2]] + [[n - 1, R.randint(0, 7)]]))(R.randint(2, 6))', ex: ['orders_with_rules(6, [[0, 0], [2, 2], [5, 7]]) == 34', 'orders_with_rules(6, [[0, 1], [1, 1], [5, 5]]) == 0'] }),
  fn({ en: 'Sticks 1 … n in a row; from the left you see a stick if it is longer than all before it. Count the orders with exactly k visible ones, mod 10⁹ + 7. Where can the **shortest** stick stand?', hi: '1 … n ki lakdiyan line mein; baayen se lakdi dikhti hai agar pehle ki sab se lambi ho. Theek k dikhne wale kram mod 10⁹ + 7 gino. **Sabse chhoti** lakdi kahan ho sakti hai?', sig: 'visible_sticks(n, k)',
    sol: c`def visible_sticks(n, k):
    ways = [1] + [0] * k                                # ways[j]: orders of m sticks with j visible
    for m in range(1, n + 1):
        # the shortest one in front is visible; at one of the other m - 1 places it is hidden
        ways = [0] + [(ways[j - 1] + ways[j] * (m - 1)) % (10 ** 9 + 7) for j in range(1, k + 1)]
    return ways[k]`, ref: c`def visible_sticks(n, k):
    from functools import lru_cache
    from math import comb, factorial
    @lru_cache(None)
    def go(n, k):                       # where does the tallest one stand? behind it nothing is visible
        if n == 0 or k == 0:
            return int(n == k)
        return sum(comb(n - 1, p) * go(p, k - 1) * factorial(n - 1 - p) for p in range(n))
    return go(n, k) % (10 ** 9 + 7)`, gen: '(lambda n: (n, R.randint(1, n)))(R.randint(1, 25))', ex: ['visible_sticks(22, 12) == 822346764', 'visible_sticks(24, 20) == 168423871'] }),

  h('Practice: turn it round, choose the state well', 'Practice: palto, state achhi chuno'),
  fn({ en: 'Exactly 2 eggs and n floors: return the smallest number of throws that is always enough. Is there a formula without a DP?', hi: 'Theek 2 ande aur n floors: hamesha kaafi hone wale kam se kam throws return karo. Bina DP ka formula hai?', sig: 'two_egg_throws(n)', one: true,
    sol: c`def two_egg_throws(n):
    m = 0
    while m * (m + 1) // 2 < n:                         # first throw at floor m, then m - 1 higher, …
        m += 1
    return m`, ref: c`def two_egg_throws(n):
    b = [0]
    for i in range(1, n + 1):
        b.append(1 + min(max(x - 1, b[i - x]) for x in range(1, i + 1)))
    return b[n]`, gen: 'R.randint(1, 150)', ex: ['two_egg_throws(112) == 15', 'two_egg_throws(132) == 16'] }),
  fn({ en: 'Roads `dist` (km) at `speed` km/h, one after the other; after each road (not the last) you must wait until the next **full hour**, unless you skip this rest. Arrive within `hours`; return the fewest skips or −1. Count in units of 1/speed hours to stay with integers!', hi: 'Sadkein `dist` (km), `speed` km/h, ek ke baad ek; har sadak ke baad (aakhri nahi) agle **poore ghante** tak ruko, jab tak rest skip na karo. `hours` mein pahuncho; kam se kam skips ya −1. Integers ke liye 1/speed ghante ki units mein gino!', sig: 'fewest_skips(dist, speed, hours)',
    sol: c`def fewest_skips(dist, speed, hours):
    n, INF = len(dist), float("inf")
    time = [0] + [INF] * n                               # time[k]: earliest, with k skips, in units of 1/speed hours
    for i, d in enumerate(dist):
        new = [INF] * (n + 1)
        for k in range(i + 2):
            if k <= i:
                t = time[k] + d
                new[k] = t if i == n - 1 else -(-t // speed) * speed        # rest: up to the full hour
            if k:
                new[k] = min(new[k], time[k - 1] + d)
        time = new
    return next((k for k, t in enumerate(time) if t <= hours * speed), -1)`, ref: c`def fewest_skips(dist, speed, hours):
    from itertools import product
    from fractions import Fraction
    from math import ceil
    b = -1
    for q in product((0, 1), repeat=len(dist) - 1):
        t = Fraction(0)
        for d, skip in zip(dist, q):
            t += Fraction(d, speed)
            if not skip:
                t = Fraction(ceil(t))
        t += Fraction(dist[-1], speed)
        if t <= hours and (b < 0 or sum(q) < b):
            b = sum(q)
    return b`, gen: '(rand_list(R, R.randint(1, 7), 1, 9), R.randint(1, 6), R.randint(1, 16))', ex: ['fewest_skips([1, 7, 5, 3, 3, 9, 1], 5, 6) == 5', 'fewest_skips([7, 8, 2, 7, 2, 5], 6, 12) == 0'] }),
  fn({ en: 'Change as few numbers as possible so that **every** segment of length k has XOR 0. (Then nums[i] = nums[i + k], so there are k columns.) Numbers < 2¹⁰, here < 16.', hi: 'Kam se kam numbers badlo taaki k length ke **har** segment ka XOR 0 ho. (Tab nums[i] = nums[i + k], to k columns hain.) Numbers < 2¹⁰, yahan < 16.', sig: 'zero_segments(nums, k)',
    sol: c`from collections import Counter

def zero_segments(nums, k):
    size = 1
    while size <= max(nums):
        size *= 2
    INF = float("inf")
    best = [0] + [INF] * (size - 1)                     # best[x]: the chosen values so far have XOR x
    for c in range(k):
        column = nums[c::k]
        count = Counter(column)
        change_all = min(best) + len(column)            # a value that doesn't occur: come from the cheapest x
        new = [change_all] * size
        for x in range(size):
            if best[x] < INF:
                for v, m in count.items():
                    new[x ^ v] = min(new[x ^ v], best[x] + len(column) - m)
        best = new
    return best[0]`, ref: c`def zero_segments(nums, k):
    from itertools import product
    b = len(nums)
    for q in product(range(8), repeat=k):
        t = 0
        for v in q:
            t ^= v
        if t == 0:
            b = min(b, sum(nums[i] != q[i % k] for i in range(len(nums))))
    return b`, gen: '(lambda k: (rand_list(R, R.randint(k, 9), 0, 7), k))(R.randint(1, 3))', ex: ['zero_segments([7, 6, 4, 3, 4, 5, 0, 7, 3], 3) == 6', 'zero_segments([1, 7, 1, 5, 7, 5, 3], 2) == 5'] }),
  fn({ en: 'Houses in a row, `colours[i]` (0: not painted yet, else 1 … n), `cost[i][c]` for painting house i with colour c + 1. In the end there must be exactly `target` groups of equal neighbouring colours. Return the smallest cost or −1.', hi: 'Line mein ghar, `colours[i]` (0: abhi nahi ranga, warna 1 … n), `cost[i][c]`: ghar i ko rang c + 1 se rangne ka kharcha. Ant mein ek jaise padosi rangon ke theek `target` groups hon. Sabse kam kharcha ya −1.', sig: 'colour_groups(colours, cost, target)',
    sol: c`def colour_groups(colours, cost, target):
    n, INF = len(cost[0]), float("inf")
    best = {}                                            # (colour of the last house, groups) -> cost
    for i, fixed in enumerate(colours):
        new = {}
        options = [(fixed - 1, 0)] if fixed else list(enumerate(cost[i]))
        for c, price in options:
            if i == 0:
                new[c, 1] = price
                continue
            for (last, g), old in best.items():
                state = (c, g + (c != last))
                if state[1] <= target and old + price < new.get(state, INF):
                    new[state] = old + price
        best = new
    r = min((v for (c, g), v in best.items() if g == target), default=INF)
    return r if r < INF else -1`, ref: c`def colour_groups(colours, cost, target):
    from itertools import product, groupby
    n, b = len(cost[0]), -1
    for q in product(*[[x] if x else range(1, n + 1) for x in colours]):
        if len(list(groupby(q))) == target:
            t = sum(cost[i][x - 1] for i, x in enumerate(q) if not colours[i])
            b = t if b < 0 else min(b, t)
    return b`, gen: '(lambda n, m: ([R.randint(0, n) if R.random() < .5 else 0 for _ in range(m)], [rand_list(R, n, 1, 12) for _ in range(m)], R.randint(1, m)))(R.randint(1, 3), R.randint(1, 6))', ex: ['colour_groups([0, 0, 1, 0, 1], [[3], [7], [1], [4], [7]], 1) == 14', 'colour_groups([0, 0], [[10], [11]], 1) == 21'] }),
  fn({ en: 'Floor string of 0 (black) and 1 (white). `count` carpets, each covers `size` neighbouring tiles. Return the fewest white tiles that stay visible.', hi: 'Floor string 0 (kaala) aur 1 (safed). `count` carpets, har ek `size` lagatar tiles dhakta hai. Dikhne wale kam se kam safed tiles return karo.', sig: 'white_left(floor, count, size)',
    sol: c`def white_left(floor, count, size):
    n = len(floor)
    best = [0]
    for ch in floor:
        best.append(best[-1] + (ch == "1"))              # no carpet
    for _ in range(count):
        new = [0]
        for i in range(1, n + 1):                        # leave tile i open, or a carpet ends at i
            new.append(min(new[-1] + (floor[i - 1] == "1"), best[max(0, i - size)]))
        best = new
    return best[n]`, ref: c`def white_left(floor, count, size):
    from itertools import combinations_with_replacement
    n = len(floor)
    return min(sum(ch == "1" and not any(s <= i < s + size for s in q) for i, ch in enumerate(floor)) for q in combinations_with_replacement(range(n), count))`, gen: '(rand_str(R, R.randint(1, 9), "01"), R.randint(1, 3), R.randint(1, 4))', ex: ['white_left(\'101010000\', 1, 2) == 2', 'white_left(\'011101111\', 3, 4) == 0'] }),
  fn({ en: 'At time i the array must hold `nums[i]` elements. You choose a size at the start and may resize at most k times. Waste at time i: size − nums[i]. Return the smallest total waste.', hi: 'Time i par array mein `nums[i]` elements aane chahiye. Shuru mein size chuno, zyada se zyada k baar resize karo. Time i ki waste: size − nums[i]. Sabse kam kul waste return karo.', sig: 'least_waste(nums, k)',
    sol: c`def least_waste(nums, k):
    n, INF = len(nums), float("inf")
    best = [0] + [INF] * n
    for _ in range(k + 1):                               # one more block of constant size
        new = [0]
        for j in range(1, n + 1):
            top, s, low = 0, 0, best[j]
            for i in range(j - 1, -1, -1):
                top, s = max(top, nums[i]), s + nums[i]
                low = min(low, best[i] + top * (j - i) - s)
            new.append(low)
        best = new
    return best[n]`, ref: c`def least_waste(nums, k):
    def go(a, k):
        b = max(a) * len(a) - sum(a)
        if k:
            for j in range(1, len(a)):
                b = min(b, max(a[:j]) * j - sum(a[:j]) + go(a[j:], k - 1))
        return b
    return go(nums, k)`, gen: '(rand_list(R, R.randint(1, 8), 1, 20), R.randint(0, 3))', ex: ['least_waste([11, 10, 13, 6, 17, 13, 12, 15], 1) == 23', 'least_waste([17, 10, 5, 7, 13, 4], 1) == 26'] }),
  fn({ en: 'Words of equal length. Delete as few **columns** as possible so that afterwards every single word has its letters in order. An LIS in which "smaller" means: in all words.', hi: 'Barabar length ke words. Kam se kam **columns** delete karo taaki baad mein har ek word ke letters kram mein hon. LIS jisme "chhota" matlab: saare words mein.', sig: 'delete_columns(words)', one: true,
    sol: c`def delete_columns(words):
    m = len(words[0])
    best = [1] * m
    for j in range(m):
        for i in range(j):
            if best[i] + 1 > best[j] and all(w[i] <= w[j] for w in words):
                best[j] = best[i] + 1
    return m - max(best)`, ref: c`def delete_columns(words):
    m = len(words[0])
    b = m
    for k in range(1 << m):
        t = [[w[i] for i in range(m) if k >> i & 1] for w in words]
        if all(x == sorted(x) for x in t):
            b = min(b, m - k.bit_count())
    return b`, gen: '(lambda n, m: [rand_str(R, m, "abcd") for _ in range(n)])(R.randint(1, 4), R.randint(1, 8))', ex: ['delete_columns([\'bbcabdd\', \'cabbbcc\', \'dddbaab\', \'caacaba\']) == 5', 'delete_columns([\'acbc\', \'abaa\', \'ddac\']) == 2'] }),
  fn({ en: 'In one step replace a number of `a` by any number of `b` (each as often as you like). Fewest steps until `a` is strictly increasing, or −1. State: last value → fewest steps.', hi: 'Ek step mein `a` ka number `b` ke kisi number se badlo (jitni baar chaho). `a` strictly increasing hone tak kam se kam steps, ya −1. State: aakhri value → kam se kam steps.', sig: 'steps_to_rise(a, b)',
    sol: c`from bisect import bisect_right

def steps_to_rise(a, b):
    b = sorted(set(b))
    best = {float("-inf"): 0}
    for x in a:
        new = {}
        for last, k in best.items():
            if x > last:
                new[x] = min(new.get(x, float("inf")), k)
            i = bisect_right(b, last)                    # the smallest possible replacement is the best one
            if i < len(b):
                new[b[i]] = min(new.get(b[i], float("inf")), k + 1)
        best = new
    return min(best.values(), default=-1)`, ref: c`def steps_to_rise(a, b):
    from itertools import product
    r = -1
    for q in product(*[[(x, 0)] + [(y, 1) for y in set(b)] for x in a]):
        if all(s[0] < t[0] for s, t in zip(q, q[1:])):
            k = sum(z[1] for z in q)
            r = k if r < 0 else min(r, k)
    return r`, n: 25, gen: '(rand_list(R, R.randint(1, 5), 0, 9), rand_list(R, R.randint(1, 4), 0, 9))', ex: ['steps_to_rise([9, 6, 0, 8, 8], [9, 1, 3, 6]) == 4', 'steps_to_rise([1, 2, 0, 4], [9, 4, 7, 9]) == 2'] }),
  fn({ en: 'A ring of letters; `ring[0]` is at 12 o\'clock. To spell `key`, turn the ring left or right (1 step per place) until the wanted letter is on top, then press (1 step). Return the fewest steps.', hi: 'Letters ki ring; `ring[0]` 12 baje par. `key` likhne ke liye ring baayen/daayen ghumao (har jagah 1 step) jab tak letter upar na aaye, phir dabao (1 step). Kam se kam steps return karo.', sig: 'ring_steps(ring, key)',
    sol: c`def ring_steps(ring, key):
    n = len(ring)
    places = {}
    for i, ch in enumerate(ring):
        places.setdefault(ch, []).append(i)
    best = {0: 0}                                         # place on top -> fewest steps
    for ch in key:
        best = {j: 1 + min(k + min(abs(i - j), n - abs(i - j)) for i, k in best.items()) for j in places[ch]}
    return min(best.values())`, ref: c`def ring_steps(ring, key):
    level, seen, k, n = {(0, 0)}, {(0, 0)}, 0, len(ring)
    while not any(j == len(key) for _, j in level):
        new = set()
        for i, j in level:
            new |= {((i + 1) % n, j), ((i - 1) % n, j)}
            if ring[i] == key[j]:
                new.add((i, j + 1))
        level = new - seen
        seen |= new
        k += 1
    return k`, gen: '(lambda r: (r, "".join(R.choice(r) for _ in range(R.randint(1, 6)))))(rand_str(R, R.randint(1, 9), "abcd"))', ex: ['ring_steps(\'abcdacbcd\', \'babacc\') == 12', 'ring_steps(\'cbbabcdca\', \'cacdca\') == 11'] }),

  h('Practice: counting, matrices and hard strings', 'Practice: ginti, matrices aur hard strings'),
  fn({ en: 'One transformation replaces the k-th letter of the alphabet by the next `step[k]` letters (cyclic: after z comes a). Return the length of `s` after t transformations, mod 10⁹ + 7, t up to 10⁹: a 26 × 26 matrix.', hi: 'Ek transformation alphabet ke k-ve letter ko agle `step[k]` letters se badalta hai (gol: z ke baad a). t transformations ke baad `s` ki length mod 10⁹ + 7 return karo, t 10⁹ tak: 26 × 26 matrix.', sig: 'length_after(s, t, step)', n: 10,
    sol: c`def length_after(s, t, step):
    MOD = 10 ** 9 + 7

    def times(A, B):
        cols = list(zip(*B))
        return [[sum(x * y for x, y in zip(row, col)) % MOD for col in cols] for row in A]

    M = [[int((j - i - 1) % 26 < step[i]) for j in range(26)] for i in range(26)]
    length = [[1] for _ in range(26)]                     # length of what letter i becomes
    while t:
        if t & 1:
            length = times(M, length)
        M, t = times(M, M), t >> 1
    return sum(length[ord(ch) - 97][0] for ch in s) % MOD`, ref: c`def length_after(s, t, step):
    if t > 5000:
        return None
    c = [s.count(chr(97 + i)) for i in range(26)]
    for _ in range(t):
        d = [0] * 26
        for i, x in enumerate(c):
            for k in range(1, step[i] + 1):
                d[(i + k) % 26] = (d[(i + k) % 26] + x) % (10 ** 9 + 7)
        c = d
    return sum(c) % (10 ** 9 + 7)`, gen: '(rand_str(R, R.randint(1, 8), "abcxyz"), R.randint(0, 60), [R.randint(1, 5) for _ in range(26)])', ex: ['length_after(\'a\', 1, [3, 4, 4, 3, 1, 3, 5, 1, 2, 3, 4, 5, 1, 4, 2, 3, 3, 4, 2, 5, 3, 4, 4, 1, 3, 3]) == 3', 'length_after(\'b\', 2, [4, 4, 2, 2, 1, 4, 3, 3, 4, 5, 1, 2, 1, 5, 3, 2, 5, 1, 5, 1, 3, 1, 3, 2, 4, 4]) == 9'] }),
  fn({ en: '**Walks of length k.** `matrix[i][j]` is 1 if there is an edge i → j. Count all walks with exactly k edges (any start, any end), mod 10⁹ + 7, k up to 10¹⁸.', hi: '**k length ke walks.** `matrix[i][j]` 1 hai agar edge i → j. Theek k edges wale saare walks (koi bhi shuruaat, koi bhi ant) mod 10⁹ + 7 gino, k 10¹⁸ tak.', sig: 'count_all_walks(matrix, k)', n: 25,
    sol: c`def count_all_walks(matrix, k):
    MOD = 10 ** 9 + 7

    def times(A, B):
        cols = list(zip(*B))
        return [[sum(x * y for x, y in zip(row, col)) % MOD for col in cols] for row in A]

    ways = [[1] for _ in matrix]
    while k:
        if k & 1:
            ways = times(matrix, ways)
        matrix, k = times(matrix, matrix), k >> 1
    return sum(w[0] for w in ways) % MOD`, ref: c`def count_all_walks(matrix, k):
    w = [1] * len(matrix)
    for _ in range(k):
        w = [sum(a * b for a, b in zip(r, w)) for r in matrix]
    return sum(w) % (10 ** 9 + 7)`, gen: '(lambda n: ([rand_list(R, n, 0, 1) for _ in range(n)], R.randint(0, 40)))(R.randint(1, 5))', ex: ['count_all_walks([[0, 1, 0, 0], [0, 0, 1, 1], [0, 0, 0, 1], [1, 0, 0, 0]], 2) == 6'] }),
  fn({ en: 'Count the **different** non-empty palindromic subsequences of a string of a, b, c, d, mod 10⁹ + 7. Cell: (part i … j, first letter).', hi: 'a, b, c, d ki string ki **alag** non-empty palindrome subsequences mod 10⁹ + 7 gino. Cell: (hissa i … j, pehla letter).', sig: 'different_palindromes(s)', one: true,
    sol: c`from functools import lru_cache

def different_palindromes(s):
    n = len(s)
    after = [None] * n + [dict.fromkeys("abcd", n)]       # next place ≥ i with this letter
    for i in range(n - 1, -1, -1):
        after[i] = {**after[i + 1], s[i]: i}
    before = [dict.fromkeys("abcd", -1)]
    for i, ch in enumerate(s):
        before.append({**before[-1], ch: i})              # before[j + 1]: last place ≤ j

    @lru_cache(None)
    def go(i, j):                                          # different ones inside s[i … j], also the empty one
        total = 1
        for ch in "abcd":
            a, b = after[i][ch], before[j + 1][ch]
            if a <= j and a <= b:
                total += 1                                 # the letter alone
                if a < b:
                    total += go(a + 1, b - 1)              # ch … ch around everything between
        return total % (10 ** 9 + 7)

    return (go(0, n - 1) - 1) % (10 ** 9 + 7)`, ref: c`def different_palindromes(s):
    t = set()
    for m in range(1, 1 << len(s)):
        q = "".join(s[i] for i in range(len(s)) if m >> i & 1)
        if q == q[::-1]:
            t.add(q)
    return len(t) % (10 ** 9 + 7)`, gen: 'rand_str(R, R.randint(1, 10), "abcd" if R.random() < .5 else "ab")', ex: ['different_palindromes(\'dbdbcaaada\') == 19', 'different_palindromes(\'abaabbbabb\') == 23'] }),
  fn({ en: 'A string of digits was a list of positive numbers without leading zeros, **never falling**, written without commas. Count the possible lists mod 10⁹ + 7. Compare two neighbouring pieces quickly with a table "longest common beginning".', hi: 'Digits ki string positive numbers ki list thi, aage zero nahi, **kabhi ghat-ti nahi**, commas ke bina. Mumkin lists mod 10⁹ + 7 gino. Do padosi tukdon ko "sabse lambi common shuruaat" table se jaldi compare karo.', sig: 'separate_numbers(num)', one: true,
    sol: c`def separate_numbers(num):
    n, MOD = len(num), 10 ** 9 + 7
    common = [[0] * (n + 1) for _ in range(n + 1)]
    for i in range(n - 1, -1, -1):
        for j in range(n - 1, i, -1):
            if num[i] == num[j]:
                common[i][j] = common[i + 1][j + 1] + 1

    def not_larger(i, j, size):                             # num[i:i + size] <= num[j:j + size] ?
        k = common[i][j]
        return k >= size or num[i + k] <= num[j + k]

    # ways[j][size]: the last number ends before j and has AT MOST this length
    ways = [[0] * (n + 1) for _ in range(n + 1)]
    ways[0] = [1] * (n + 1)
    for j in range(1, n + 1):
        for size in range(1, j + 1):
            i, new = j - size, 0
            if num[i] != "0":
                if i - size >= 0 and not_larger(i - size, i, size):
                    new = ways[i][size]
                else:
                    new = ways[i][min(size - 1, i)] if i else 1
            ways[j][size] = (ways[j][size - 1] + new) % MOD
        for size in range(j + 1, n + 1):
            ways[j][size] = ways[j][j]
    return ways[n][n]`, ref: c`def separate_numbers(num):
    def go(i, last):
        if i == len(num):
            return 1
        if num[i] == "0":
            return 0
        return sum(go(j, int(num[i:j])) for j in range(i + 1, len(num) + 1) if int(num[i:j]) >= last)
    return go(0, 0) % (10 ** 9 + 7)`, gen: 'rand_str(R, R.randint(1, 11), R.choice(["123", "01239", "12"]))', ex: ['separate_numbers(\'30232299909\') == 10', 'separate_numbers(\'32231231133\') == 14'] }),
  fn({ en: 'Lists of n numbers 1 … m in which a search for the maximum finds a new maximum exactly k times. Count them mod 10⁹ + 7. State: (new maxima so far, the maximum).', hi: '1 … m ke n numbers ki lists jinme maximum dhoondhne par theek k baar naya maximum milta hai. Mod 10⁹ + 7 gino. State: (ab tak naye maxima, maximum).', sig: 'maximum_lists(n, m, k)',
    sol: c`def maximum_lists(n, m, k):
    MOD = 10 ** 9 + 7
    ways = [[0] * (m + 1) for _ in range(k + 1)]
    if k:
        ways[1] = [0] + [1] * m
    for _ in range(n - 1):
        new = [[0] * (m + 1) for _ in range(k + 1)]
        for q in range(1, k + 1):
            below = 0                                        # sum of ways[q - 1][1 … top - 1]
            for top in range(1, m + 1):
                new[q][top] = (ways[q][top] * top + below) % MOD
                below += ways[q - 1][top]
        ways = new
    return sum(ways[k]) % MOD`, ref: c`def maximum_lists(n, m, k):
    from itertools import product
    return sum(sum(x > max((0,) + q[:i]) for i, x in enumerate(q)) == k for q in product(range(1, m + 1), repeat=n)) % (10 ** 9 + 7)`, n: 25, gen: '(R.randint(1, 5), R.randint(1, 4), R.randint(0, 4))', ex: ['maximum_lists(5, 4, 3) == 160', 'maximum_lists(5, 4, 1) == 354'] }),
  fn({ en: 'Numbers 1 … 30. Count the non-empty subsets (by places) whose product has no square number > 1 as a divisor, mod 10⁹ + 7. There are only 10 primes below 30: a mask.', hi: 'Numbers 1 … 30. Non-empty subsets (jagah ke hisaab se) gino jinke product ko 1 se bada koi square divide na kare, mod 10⁹ + 7. 30 se neeche sirf 10 primes: mask.', sig: 'square_free_sets(nums)', one: true,
    sol: c`def square_free_sets(nums):
    primes, MOD = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29], 10 ** 9 + 7
    ways = {0: 1}                                             # used primes -> number of subsets
    for x in nums:
        if any(x % (q * q) == 0 for q in primes):
            continue
        own = sum(1 << i for i, q in enumerate(primes) if x % q == 0)
        for mask, w in list(ways.items()):
            if mask & own == 0:
                ways[mask | own] = (ways.get(mask | own, 0) + w) % MOD
    return (sum(ways.values()) - 1) % MOD`, ref: c`def square_free_sets(nums):
    t = 0
    for m in range(1, 1 << len(nums)):
        x = 1
        for i, y in enumerate(nums):
            if m >> i & 1:
                x *= y
        t += all(x % (q * q) for q in (2, 3, 5, 7, 11, 13, 17, 19, 23, 29))
    return t % (10 ** 9 + 7)`, gen: 'rand_list(R, R.randint(1, 9), 1, 30)', ex: ['square_free_sets([23, 10, 13, 21, 11, 25, 10, 26, 25]) == 55', 'square_free_sets([18, 22, 2, 8, 3, 26, 14]) == 9'] }),
  prog({ en: '**Sweets for children.** Read n and k, then a₁ … aₙ: child i gets 0 … aᵢ sweets, together exactly k. Print the number of ways mod 10⁹ + 7. (n ≤ 100, k ≤ 10⁵ in the contest: a running sum is needed.)', hi: '**Bachchon ke liye mithai.** n aur k, phir a₁ … aₙ padho: bachche i ko 0 … aᵢ mithai, kul theek k. Tareeke mod 10⁹ + 7 print karo. (Contest mein n ≤ 100, k ≤ 10⁵: running sum chahiye.)',
    sol: c`n, k = map(int, input().split())
MOD = 10 ** 9 + 7
ways = [1] + [0] * k
for a in map(int, input().split()):
    new, window = [], 0
    for s in range(k + 1):
        window += ways[s]
        if s > a:
            window -= ways[s - a - 1]
        new.append(window % MOD)
    ways = new
print(ways[k])`, inputs: ['3 5\n2 2 4', '2 7\n3 3', '2 0\n0 0'], gen: '(lambda n: f"{n} {R.randint(0, 25)}\\n" + " ".join(str(R.randint(0, 9)) for _ in range(n)))(R.randint(1, 6))' }),
);
