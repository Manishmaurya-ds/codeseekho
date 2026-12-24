// DSA › Practice sets › Set 8: endurance set. Tasks in our own words.
import { c, p, h, tip, quiz, mcq, fn, cls, lesson } from '../kit.js';

export default lesson('set-8', 'Practice set 8: endurance', 'Practice set 8: endurance',
  p(`A long mixed set, as before a test. No topics are named, and the order is random. The goal is **speed with certainty**: easy ones in ten minutes, medium ones in twenty-five.

Keep a small table while you work:

| Problem | Time | Solved alone? | Idea in one sentence |
|---|---|---|---|

The last column is the most valuable. In an interview you don't remember code, you remember **ideas**: "compare each element with its neighbours two places away", "count remainders", "go backwards". After thirty problems you have your own collection, and that is worth more than any list from the internet.`,
    `Lamba mila-jula set, test se pehle jaisa. Topics nahi bataye, kram random. Goal **pakke yakeen ke saath raftaar**: easy das minute mein, medium pachees mein.

Kaam karte waqt chhoti table rakho:

| Problem | Time | Khud kiya? | Idea ek vaakya mein |
|---|---|---|---|

Aakhri column sabse keemti hai. Interview mein code yaad nahi aata, **ideas** yaad aate hain: "har element ko do jagah door wale se compare karo", "remainders gino", "ulta chalo". Tees problems ke baad tumhara apna collection ban jaata hai, jo internet ki kisi bhi list se behtar hai.`),
  quiz(
    mcq('You solved a problem only after reading the solution. What now?', 'Problem solution padhkar hi hui. Ab?', [['Write it again from memory today and once more after a week', 'Aaj yaad se dobara likho aur ek hafte baad phir'], ['Mark it as done', 'Ho gaya mark karo'], ['Never look at it again', 'Phir kabhi mat dekho']], 0, 'Remembering actively is what makes it stay.', 'Khud yaad karna hi use tikata hai.'),
  ),

  h('Section A', 'Section A'),
  fn({ en: 'Can the list be cut into three non-empty parts with equal sums?', hi: 'Kya list barabar jod ke teen non-empty hisson mein kat sakti hai?', sig: 'three_equal_sums(nums)', one: true,
    sol: c`def three_equal_sums(nums):
    third, rest = divmod(sum(nums), 3)
    parts = now = 0
    for x in nums:
        now += x
        if now == third:
            parts, now = parts + 1, 0
    return rest == 0 and parts >= 3`, ref: c`def three_equal_sums(nums):
    n = len(nums)
    return any(sum(nums[:i]) == sum(nums[i:j]) == sum(nums[j:]) for i in range(1, n) for j in range(i + 1, n))`, gen: 'rand_list(R, R.randint(3, 9), -2, 3)', ex: ['three_equal_sums([-2, -1, -1, -2, 2, 1, -1, 2, -2]) is False', 'three_equal_sums([2, 0, -1, 2, 2, 1, 3]) is True'] }),
  fn({ en: 'Swap two numbers so that the list becomes as large as possible but **smaller** than now; if impossible, return it unchanged.', hi: 'Do numbers aise badlo ki list jitni ho sake badi par ab se **chhoti** ho; namumkin ho to waisi hi return karo.', sig: 'one_swap_smaller(nums)', one: true,
    sol: c`def one_swap_smaller(nums):
    a = nums[:]
    i = len(a) - 2
    while i >= 0 and a[i] <= a[i + 1]:
        i -= 1
    if i < 0:
        return a
    j = len(a) - 1
    while a[j] >= a[i] or a[j] == a[j - 1]:          # the largest smaller one, the leftmost copy
        j -= 1
    a[i], a[j] = a[j], a[i]
    return a`, ref: c`def one_swap_smaller(nums):
    n, b = len(nums), None
    for i in range(n):
        for j in range(i + 1, n):
            t = nums[:]
            t[i], t[j] = t[j], t[i]
            if t < nums and (b is None or t > b):
                b = t
    return b or nums`, gen: 'rand_list(R, R.randint(1, 7), 1, 5)', ex: ['one_swap_smaller([3, 3, 3, 3, 2, 2, 5]) == [3, 3, 3, 2, 3, 2, 5]', 'one_swap_smaller([1, 3, 2, 5]) == [1, 2, 3, 5]'] }),
  fn({ en: '`sweets` are given out: 1 to the first person, 2 to the second … n to the n-th, then n + 1 to the first again, …; the last one gets what is left. Return how many each has.', hi: '`sweets` baanti jaati hain: pehle ko 1, doosre ko 2 … n-ve ko n, phir pehle ko n + 1, …; aakhri ko jo bacha. Har ek ke paas kitni, return karo.', sig: 'hand_out(sweets, n)',
    sol: c`def hand_out(sweets, n):
    out, k = [0] * n, 0
    while sweets:
        give = min(k + 1, sweets)
        out[k % n] += give
        sweets -= give
        k += 1
    return out`, gen: '(R.randint(1, 200), R.randint(1, 6))', ex: ['hand_out(191, 6) == [40, 25, 27, 30, 33, 36]', 'hand_out(131, 5) == [29, 21, 24, 27, 30]'] }),
  fn({ en: 'Dominoes `[a, b]`, also turned round they are the same. Count the pairs i < j of equal ones.', hi: 'Dominoes `[a, b]`, palat kar bhi same. Barabar walon ke pairs i < j gino.', sig: 'same_dominoes(dominoes)', one: true,
    sol: c`def same_dominoes(dominoes):
    seen, pairs = {}, 0
    for a, b in dominoes:
        key = (min(a, b), max(a, b))
        pairs += seen.get(key, 0)
        seen[key] = seen.get(key, 0) + 1
    return pairs`, ref: c`def same_dominoes(dominoes):
    n = len(dominoes)
    return sum(sorted(dominoes[i]) == sorted(dominoes[j]) for i in range(n) for j in range(i))`, gen: '[[R.randint(1, 3), R.randint(1, 3)] for _ in range(R.randint(1, 9))]', ex: ['same_dominoes([[3, 1], [3, 1], [2, 1], [2, 1], [3, 3], [1, 2]]) == 4', 'same_dominoes([[1, 1], [2, 1], [2, 1]]) == 1'] }),
  fn({ en: 'One move lowers a number by 1. Fewest moves so that all even places are larger than their neighbours, **or** all odd places?', hi: 'Ek move number 1 ghatata hai. Kam se kam moves taaki saari even jagahein apne padosiyon se badi hon, **ya** saari odd?', sig: 'zigzag_moves(nums)', one: true,
    sol: c`def zigzag_moves(nums):
    INF = float("inf")
    cost = [0, 0]                                   # lower the places with this parity
    for i, x in enumerate(nums):
        left = nums[i - 1] if i else INF
        right = nums[i + 1] if i + 1 < len(nums) else INF
        cost[i % 2] += max(0, x - min(left, right) + 1) if min(left, right) < INF else 0
    return min(cost)`, ref: c`def zigzag_moves(nums):
    from itertools import product
    b = None
    for q in product(*[range(x - 6, x + 1) for x in nums]):
        ok = any(all((q[i] > q[i + 1]) == (i % 2 == p) and q[i] != q[i + 1] for i in range(len(q) - 1)) for p in (0, 1))
        if ok:
            t = sum(nums) - sum(q)
            b = t if b is None else min(b, t)
    return b`, n: 20, gen: 'rand_list(R, R.randint(1, 5), 1, 5)', ex: ['zigzag_moves([4, 3, 4, 5, 5]) == 2', 'zigzag_moves([1, 3, 2, 4, 1]) == 0'] }),
  fn({ en: 'Ring of stops, `distance[i]` from stop i to i + 1. Return the shorter way from `start` to `goal`.', hi: 'Stops ki ring, stop i se i + 1 tak `distance[i]`. `start` se `goal` ka chhota raasta return karo.', sig: 'ring_way(distance, start, goal)',
    sol: c`def ring_way(distance, start, goal):
    a, b = min(start, goal), max(start, goal)
    one = sum(distance[a:b])
    return min(one, sum(distance) - one)`, gen: '(lambda n: (rand_list(R, n, 0, 9), R.randrange(n), R.randrange(n)))(R.randint(1, 8))', ex: ['ring_way([2, 1, 5, 5, 6, 4, 8, 7], 4, 2) == 10', 'ring_way([5, 9, 9, 0, 5, 4], 0, 2) == 14'] }),
  fn({ en: 'Pairs count, value, count, value, …. Return the unpacked list.', hi: 'Pairs ginti, value, ginti, value, …. Khuli list return karo.', sig: 'unpack_runs(nums)', one: true,
    sol: c`def unpack_runs(nums):
    return [x for k, x in zip(nums[::2], nums[1::2]) for _ in range(k)]`, gen: '[x for _ in range(R.randint(1, 5)) for x in (R.randint(1, 4), R.randint(1, 9))]', ex: ['unpack_runs([3, 3, 4, 4, 2, 3]) == [3, 3, 3, 4, 4, 4, 4, 3, 3]', 'unpack_runs([1, 5, 4, 8]) == [5, 8, 8, 8, 8]'] }),
  fn({ en: 'How many intervals [start[i], end[i]] contain the time t?', hi: 'Kitne intervals [start[i], end[i]] mein time t hai?', sig: 'busy_students(start, end, t)',
    sol: c`def busy_students(start, end, t):
    return sum(a <= t <= b for a, b in zip(start, end))`, gen: '(lambda n: (lambda s: (s, [x + R.randint(0, 5) for x in s], R.randint(1, 12)))(rand_list(R, n, 1, 10)))(R.randint(1, 7))', ex: ['busy_students([10, 5, 7, 5, 3, 9], [14, 10, 9, 5, 3, 11], 7) == 2', 'busy_students([4, 8, 7], [4, 10, 11], 7) == 1'] }),
  fn({ en: 'Steps N, S, E, W from (0, 0). Does the path ever visit a place twice?', hi: '(0, 0) se kadam N, S, E, W. Kya raasta kabhi koi jagah do baar dekhta hai?', sig: 'crosses(path)', one: true,
    sol: c`def crosses(path):
    x = y = 0
    seen = {(0, 0)}
    for ch in path:
        x += (ch == "E") - (ch == "W")
        y += (ch == "N") - (ch == "S")
        if (x, y) in seen:
            return True
        seen.add((x, y))
    return False`, gen: 'rand_str(R, R.randint(1, 8), "NEEW" if R.random() < .3 else "NNESW")', ex: ['crosses(\'NNENEENE\') is False', 'crosses(\'EWEWEEEN\') is True'] }),
  fn({ en: 'Count the triples i < j < k with |a[i] − a[j]| ≤ x, |a[j] − a[k]| ≤ y, |a[i] − a[k]| ≤ z.', hi: 'i < j < k wale triples gino jinme |a[i] − a[j]| ≤ x, |a[j] − a[k]| ≤ y, |a[i] − a[k]| ≤ z.', sig: 'good_triples(a, x, y, z)',
    sol: c`def good_triples(a, x, y, z):
    n, total = len(a), 0
    for i in range(n):
        for j in range(i + 1, n):
            if abs(a[i] - a[j]) <= x:                 # leave early: most pairs fail here
                total += sum(abs(a[j] - v) <= y and abs(a[i] - v) <= z for v in a[j + 1:])
    return total`, ref: c`def good_triples(a, x, y, z):
    from itertools import combinations
    return sum(abs(p - q) <= x and abs(q - r) <= y and abs(p - r) <= z for p, q, r in combinations(a, 3))`, gen: '(rand_list(R, R.randint(3, 9), 0, 12), R.randint(0, 9), R.randint(0, 9), R.randint(0, 9))', ex: ['good_triples([10, 9, 1, 9, 12, 11, 11, 11, 9], 9, 4, 6) == 56', 'good_triples([5, 5, 12, 7, 8], 4, 6, 1) == 0'] }),
  fn({ en: 'S₁ = "0", Sₙ = Sₙ₋₁ + "1" + reverse(invert(Sₙ₋₁)). Return the k-th letter (from 1) of Sₙ without building the string.', hi: 'S₁ = "0", Sₙ = Sₙ₋₁ + "1" + reverse(invert(Sₙ₋₁)). Sₙ ka k-va letter (1 se) string banaye bina return karo.', sig: 'kth_letter(n, k)',
    sol: c`def kth_letter(n, k):
    turned, size = 0, 2 ** n - 1
    while size > 1:
        mid = size // 2 + 1
        if k == mid:
            return str(1 ^ turned)
        if k > mid:                                   # mirror into the first half, inverted
            k, turned = size + 1 - k, turned ^ 1
        size //= 2
    return str(turned)`, ref: c`def kth_letter(n, k):
    s = "0"
    for _ in range(n - 1):
        s += "1" + "".join("10"[int(x)] for x in reversed(s))
    return s[k - 1]`, gen: '(lambda n: (n, R.randint(1, 2 ** n - 1)))(R.randint(1, 9))', ex: ['kth_letter(7, 110) == \'0\'', 'kth_letter(8, 247) == \'1\''] }),

  h('Section B', 'Section B'),
  fn({ en: 'Return the number of **different** ORs of all non-empty subarrays. Keep the set of the ORs that end at i.', hi: 'Saare non-empty subarrays ke **alag** ORs ki ginti return karo. i par khatam ORs ka set rakho.', sig: 'different_ors(nums)', one: true,
    sol: c`def different_ors(nums):
    every, here = set(), set()
    for x in nums:
        here = {x} | {x | y for y in here}            # at most about 30 values
        every |= here
    return len(every)`, ref: c`def different_ors(nums):
    s = set()
    for i in range(len(nums)):
        t = 0
        for x in nums[i:]:
            t |= x
            s.add(t)
    return len(s)`, gen: 'rand_list(R, R.randint(1, 9), 0, 20)', ex: ['different_ors([16, 14, 2, 11, 16, 11, 19, 20, 11]) == 11', 'different_ors([15, 20, 4, 6, 0, 12, 4]) == 10'] }),
  cls({ name: 'RunReader', en: '`RunReader(code)`: code = count, value, count, value, …. `next(n)` uses up the next n elements and returns the **last** of them, or −1 if there aren\'t so many (then all are used up).', hi: '`RunReader(code)`: code = ginti, value, ginti, value, …. `next(n)` agle n elements khatam karta hai aur unka **aakhri** return, ya itne na hon to −1 (tab sab khatam).',
    starter: c`class RunReader:
    def __init__(self, code):
        pass

    def next(self, n):
        pass
`,
    sol: c`class RunReader:
    def __init__(self, code):
        self._code, self._at, self._used = code, 0, 0

    def next(self, n):
        while self._at < len(self._code):
            left = self._code[self._at] - self._used
            if n <= left:
                self._used += n
                return self._code[self._at + 1]
            n -= left
            self._at, self._used = self._at + 2, 0
        return -1`, ref: c`class RunReader:
    def __init__(self, code):
        self.a = [x for k, x in zip(code[::2], code[1::2]) for _ in range(k)]

    def next(self, n):
        t, self.a = self.a[:n], self.a[n:]
        return t[-1] if len(t) == n else -1`,
    ops: '[[([2, 7, 1, 3, 4, 9, 4, 9, 1, 3],), (\'next\', 1), (\'next\', 2), (\'next\', 2), (\'next\', 3), (\'next\', 3), (\'next\', 1), (\'next\', 2)]]', gen: '[([x for _ in range(R.randint(1, 5)) for x in (R.randint(0, 4), R.randint(1, 9))],)] + [("next", R.randint(1, 4)) for _ in range(7)]' }),
  fn({ en: 'Can the list (even length, also negatives) be reordered into pairs (x, 2x)?', hi: 'Kya list (even length, negatives bhi) pairs (x, 2x) mein reorder ho sakti hai?', sig: 'doubled_pairs(nums)', one: true,
    sol: c`from collections import Counter

def doubled_pairs(nums):
    count = Counter(nums)
    for x in sorted(count, key=abs):                 # the smallest absolute value must be the x of a pair
        if count[x] > count[2 * x]:
            return False
        count[2 * x] -= count[x]
    return True`, ref: c`def doubled_pairs(nums):
    if not nums:
        return True
    x = nums[0]
    for i in range(1, len(nums)):
        if nums[i] == 2 * x or x == 2 * nums[i]:
            if doubled_pairs(nums[1:i] + nums[i + 1:]):
                return True
    return False`, gen: '(lambda a: R.sample(a + [2 * x for x in a], 2 * len(a)))(rand_list(R, R.randint(1, 4), -4, 4)) if R.random() < .6 else rand_list(R, 2 * R.randint(1, 3), -4, 4)', ex: ['doubled_pairs([-8, -4, -6, -6, -3, -4, -2, -3]) is True', 'doubled_pairs([-2, -2, 4, 3, 4, -2]) is False'] }),
  fn({ en: 'Points in the plane (different). Return the area of the smallest rectangle (**any** direction) with corners in the points, or 0. Two diagonals with the same middle and the same length.', hi: 'Plane mein points (alag). Points par konon wale sabse chhote rectangle (**kisi bhi** direction) ka area ya 0 return karo. Do diagonals jinka beech aur length same.', sig: 'smallest_rectangle(points)', one: true, mode: 'float',
    sol: c`from itertools import combinations
from math import dist

def smallest_rectangle(points):
    groups = {}
    for a, b in combinations(points, 2):
        key = (a[0] + b[0], a[1] + b[1], (a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2)
        groups.setdefault(key, []).append((a, b))
    best = float("inf")
    for diagonals in groups.values():
        for (a, b), (d, _) in combinations(diagonals, 2):
            best = min(best, dist(a, d) * dist(b, d))
    return best if best < float("inf") else 0`, ref: c`def smallest_rectangle(points):
    P = {tuple(p) for p in points}
    b = None
    for x in P:
        for y in P:
            for z in P:
                if len({x, y, z}) == 3:
                    u, v = (y[0] - x[0], y[1] - x[1]), (z[0] - x[0], z[1] - x[1])
                    if u[0] * v[0] + u[1] * v[1] == 0 and (y[0] + v[0], y[1] + v[1]) in P:
                        s = abs(u[0] * v[1] - u[1] * v[0])
                        b = s if b is None else min(b, s)
    return b or 0`, gen: '[[k // 4, k % 4] for k in R.sample(range(16), R.randint(1, 8))]', cases: '[[[3, 3], [0, 2], [1, 1], [3, 1], [3, 2], [1, 2]], [[1, 1], [3, 2], [1, 0]]]' }),
  fn({ en: 'An order of 1 … n. A flip turns round the first k elements. Return a list of at most 2n flips (the k values) that sorts it. Any.', hi: '1 … n ka kram. Flip pehle k elements ulte karta hai. Zyada se zyada 2n flips (k values) ki list return karo jo sort kare. Koi bhi.', sig: 'pancake_flips(a)', one: true, mode: 'lambda g, w, a: len(g) <= 2 * len(a[0]) and (lambda q: [q.__setitem__(slice(0, k), q[:k][::-1]) for k in g] is not None and q == sorted(q))(a[0][:]) and all(1 <= k <= len(a[0]) for k in g)',
    sol: c`def pancake_flips(a):
    a, flips = a[:], []
    for size in range(len(a), 1, -1):                 # bring the largest to the front, then to its place
        i = a.index(size)
        if i == size - 1:
            continue
        for k in ((i + 1, size) if i else (size,)):
            a[:k] = a[:k][::-1]
            flips.append(k)
    return flips`, gen: '(lambda n: R.sample(range(1, n + 1), n))(R.randint(1, 8))', cases: '[[6, 4, 7, 3, 2, 1, 5, 8], [2, 4, 3, 1]]' }),
  fn({ en: 'Count the index triples (i, j, k), repeats allowed, with a[i] & a[j] & a[k] = 0.', hi: 'Index triples (i, j, k), repeat allowed, jinme a[i] & a[j] & a[k] = 0, gino.', sig: 'zero_triples(nums)', one: true,
    sol: c`from collections import Counter

def zero_triples(nums):
    pairs = Counter(x & y for x in nums for y in nums)
    return sum(k for v, k in pairs.items() for z in nums if v & z == 0)`, ref: c`def zero_triples(nums):
    return sum(x & y & z == 0 for x in nums for y in nums for z in nums)`, gen: 'rand_list(R, R.randint(1, 7), 0, 9)', ex: ['zero_triples([8, 4, 5, 6, 9, 7, 7]) == 174', 'zero_triples([5, 4, 1, 4, 1, 8, 7]) == 222'] }),
  fn({ en: 'Build a string with a letters `a` and b letters `b` without `aaa` or `bbb` (it is possible). Any.', hi: 'a baar `a` aur b baar `b` wali string banao jisme `aaa` ya `bbb` na ho (mumkin hai). Koi bhi.', sig: 'no_triple(a, b)', mode: 'lambda g, w, a: g.count("a") == a[0] and g.count("b") == a[1] and len(g) == sum(a) and "aaa" not in g and "bbb" not in g',
    sol: c`def no_triple(a, b):
    out = ""
    while a or b:
        if out[-2:] == "aa" or out[-2:] != "bb" and b > a:
            out, b = out + "b", b - 1
        else:
            out, a = out + "a", a - 1
    return out`, gen: '(lambda x: (x, R.randint(max(0, (x - 1) // 2), 2 * x + 2)))(R.randint(0, 9))', cases: '[(9, 20), (6, 13)]' }),
  fn({ en: 'Does s contain the binary form of **every** number 1 … n? n up to 10⁹. (How many different substrings can s have?)', hi: 'Kya s mein 1 … n ke **har** number ka binary roop hai? n 10⁹ tak. (s ke kitne alag substrings ho sakte hain?)', sig: 'has_all_numbers(s, n)',
    sol: c`def has_all_numbers(s, n):
    # the numbers n/2 + 1 … n contain all smaller ones as beginnings; a missing one shows up soon
    return all(bin(x)[2:] in s for x in range(n, n // 2, -1))`, ref: c`def has_all_numbers(s, n):
    if n > 3000:
        return False
    return all(bin(x)[2:] in s for x in range(1, n + 1))`, gen: '(rand_str(R, R.randint(1, 12), "01"), R.randint(1, 6))', ex: ['has_all_numbers(\'110001110000\', 6) is False', 'has_all_numbers(\'100101110111\', 5) is True'] }),
  fn({ en: 'Two numbers in base −2 as bit lists (highest first). Return the sum in the same form, without leading zeros.', hi: 'Base −2 ke do numbers bit lists mein (sabse bada pehle). Jod isi roop mein, aage zeros ke bina, return karo.', sig: 'add_negabinary(a, b)',
    sol: c`def add_negabinary(a, b):
    a, b, out, carry = a[:], b[:], [], 0
    while a or b or carry:
        carry += (a.pop() if a else 0) + (b.pop() if b else 0)
        out.append(carry & 1)
        carry = -(carry >> 1)                       # the next place counts (-2) times as much
    while len(out) > 1 and out[-1] == 0:
        out.pop()
    return out[::-1]`, ref: c`def add_negabinary(a, b):
    v = lambda q: sum(x * (-2) ** i for i, x in enumerate(reversed(q)))
    n = v(a) + v(b)
    if n == 0:
        return [0]
    o = []
    while n:
        o.append(n % 2)
        n = -(n // 2)
    return o[::-1]`, gen: '(lambda f: (f(), f()))(lambda: [1] + rand_list(R, R.randint(0, 5), 0, 1) if R.random() < .9 else [0])', ex: ['add_negabinary([1, 0, 0, 0, 1, 1], [1, 1, 1]) == [1, 0, 0, 1, 1, 0]', 'add_negabinary([1, 0, 0], [1, 0]) == [1, 1, 0]'] }),
  fn({ en: 'Board `abcde / fghij / klmno / pqrst / uvwxy / z`. Start at a. Return a shortest command string of U, D, L, R, `!` (write) for the target. Careful: next to z there is nothing. Any shortest.', hi: 'Board `abcde / fghij / klmno / pqrst / uvwxy / z`. a se shuru. Target likhne wali sabse chhoti command string U, D, L, R, `!` (likho) return karo. Dhyaan: z ke paas kuch nahi. Koi bhi sabse chhoti.', sig: 'board_path(target)', one: true, mode: 'lambda g, w, a: len(g) == len(w) and (lambda B: (lambda s: [s.__setitem__(0, (s[0][0] + (x == "D") - (x == "U"), s[0][1] + (x == "R") - (x == "L"))) if x != "!" else s.append(B.get(s[0], "?")) for x in g if s[0] in B or s.__setitem__(0, (9, 9))] is not None and "".join(s[1:]) == a[0])([(0, 0)]))({(k // 5, k % 5): chr(97 + k) for k in range(26)})',
    sol: c`def board_path(target):
    out, i, j = [], 0, 0
    for ch in target:
        x, y = divmod(ord(ch) - 97, 5)
        # up and left first, then down and right: so z is entered and left without falling off
        out.append("U" * (i - x) + "L" * (j - y) + "D" * (x - i) + "R" * (y - j) + "!")
        i, j = x, y
    return "".join(out)`, gen: 'rand_str(R, R.randint(1, 5), "azbevzm")', cases: '[\'ezmze\', \'vzva\']' }),

  h('Section C', 'Section C'),
  fn({ en: 'Return the longest beginning from which you can remove **one** element so that all remaining values occur equally often.', hi: 'Sabse lambi shuruaat ki length return karo jisme se **ek** element hatane par saari bachi values barabar baar aayein.', sig: 'equal_after_one(nums)', one: true,
    sol: c`from collections import Counter

def equal_after_one(nums):
    count, how_many, top, best = Counter(), Counter(), 0, 0      # how_many[k]: values that occur k times
    for i, x in enumerate(nums, 1):
        how_many[count[x]] -= 1
        count[x] += 1
        how_many[count[x]] += 1
        top = max(top, count[x])
        if top == 1 or top * how_many[top] == i - 1 or (top - 1) * (how_many[top - 1] + 1) + 1 == i:
            best = i
    return best`, ref: c`def equal_after_one(nums):
    def ok(a):
        return any(len({(a[:i] + a[i + 1:]).count(x) for x in a[:i] + a[i + 1:]}) <= 1 for i in range(len(a)))
    return max(k for k in range(1, len(nums) + 1) if ok(nums[:k]))`, gen: 'rand_list(R, R.randint(1, 10), 1, 4)', ex: ['equal_after_one([1, 1, 1, 2, 3, 3, 2, 2, 3, 2]) == 10', 'equal_after_one([3, 3, 1, 1, 4, 2, 3, 3]) == 5'] }),
  fn({ en: 's and t (same length) of x and y. A swap exchanges one letter of s with one of t (any places). Fewest swaps to make them equal, or −1.', hi: 'x aur y ki s aur t (same length). Swap s ka ek letter t ke ek se badalta hai (koi bhi jagah). Barabar karne ke kam se kam swaps ya −1.', sig: 'xy_swaps(s, t)',
    sol: c`def xy_swaps(s, t):
    a = sum(x + y == "xy" for x, y in zip(s, t))
    b = sum(x + y == "yx" for x, y in zip(s, t))
    if (a + b) % 2:
        return -1
    return a // 2 + b // 2 + 2 * (a % 2)             # two equal wrong pairs: 1 swap; a mixed one: 2`, ref: c`def xy_swaps(s, t):
    d, q = {(s, t): 0}, [(s, t)]
    for a, b in q:
        if a == b:
            return d[a, b]
        for i in range(len(a)):
            for j in range(len(b)):
                n = (a[:i] + b[j] + a[i + 1:], b[:j] + a[i] + b[j + 1:])
                if n not in d:
                    d[n] = d[a, b] + 1
                    q.append(n)
    return -1`, n: 25, gen: '(lambda n: (rand_str(R, n, "xy"), rand_str(R, n, "xy")))(R.randint(1, 5))', ex: ['xy_swaps(\'xxyxx\', \'yyyyy\') == 2', 'xy_swaps(\'xyyyx\', \'xxxxx\') == -1'] }),
  fn({ en: 'A 0/1 table with two rows: row sums `upper`, `lower`, column sums `cols`. Return such a table or []. Any.', hi: 'Do rows wali 0/1 table: row sums `upper`, `lower`, column sums `cols`. Aisi table ya [] return karo. Koi bhi.', sig: 'two_rows(upper, lower, cols)', mode: 'lambda g, w, a: (g == []) == (w == []) and (g == [] or [sum(r) for r in g] == [a[0], a[1]] and [x + y for x, y in zip(*g)] == a[2] and all(x in (0, 1) for r in g for x in r) and len(g) == 2)',
    sol: c`def two_rows(upper, lower, cols):
    both, one = cols.count(2), cols.count(1)
    if upper + lower != sum(cols) or min(upper, lower) < both:
        return []
    up, a, b = upper - both, [], []
    for x in cols:
        top = int(x == 2 or x == 1 and up > 0)
        up -= x == 1 and top
        a.append(top)
        b.append(x - top)
    return [a, b]`, gen: '(lambda n: (lambda t: (sum(t[0]) + (R.random() < .2), sum(t[1]), [x + y for x, y in zip(*t)]))([rand_list(R, n, 0, 1), rand_list(R, n, 0, 1)]))(R.randint(1, 7))', cases: '[(2, 1, [0, 2, 1, 0]), (6, 4, [2, 0, 2, 2, 2, 1])]' }),
  fn({ en: 'Cake h × w, cuts at the heights `across` and the widths `down` (any order). Return the area of the largest piece mod 10⁹ + 7.', hi: 'Cake h × w, `across` heights aur `down` widths par cuts (kisi bhi kram mein). Sabse bade tukde ka area mod 10⁹ + 7 return karo.', sig: 'largest_cake(h, w, across, down)',
    sol: c`def largest_cake(h, w, across, down):
    def widest(cuts, end):
        cuts = [0] + sorted(cuts) + [end]
        return max(b - a for a, b in zip(cuts, cuts[1:]))

    return widest(across, h) * widest(down, w) % (10 ** 9 + 7)`, gen: '(lambda h, w: (h, w, R.sample(range(1, h), R.randint(1, h - 1)), R.sample(range(1, w), R.randint(1, w - 1))))(R.randint(2, 20), R.randint(2, 20))', ex: ['largest_cake(11, 9, [4, 2, 3, 9, 8, 7, 5], [7, 1, 2, 4, 8]) == 6', 'largest_cake(8, 16, [7, 6, 1], [7, 9]) == 35'] }),
  fn({ en: 'Positive numbers. Find two non-overlapping subarrays, each with the sum `target`, with the smallest total length; return it or −1.', hi: 'Positive numbers. `target` jod wale do non-overlapping subarrays, kul length sabse kam; wo ya −1 return karo.', sig: 'two_targets(nums, target)',
    sol: c`def two_targets(nums, target):
    INF = float("inf")
    best = [INF] * (len(nums) + 1)                 # best[j]: shortest one inside the first j elements
    i = total = 0
    answer = INF
    for j, x in enumerate(nums):
        total += x
        while total > target:
            total -= nums[i]
            i += 1
        best[j + 1] = best[j]
        if total == target:
            answer = min(answer, best[i] + j - i + 1)
            best[j + 1] = min(best[j + 1], j - i + 1)
    return answer if answer < INF else -1`, ref: c`def two_targets(nums, target):
    n = len(nums)
    s = [(i, j) for i in range(n) for j in range(i + 1, n + 1) if sum(nums[i:j]) == target]
    return min((b - a + d - c for a, b in s for c, d in s if b <= c), default=-1)`, gen: '(rand_list(R, R.randint(1, 10), 1, 4), R.randint(1, 8))', ex: ['two_targets([1, 3, 2, 4, 2, 1, 3, 3, 3, 2], 3) == 2', 'two_targets([1, 2, 3, 1, 3, 3, 4], 2) == -1'] }),
  fn({ en: 'Remove exactly k numbers so that as few different values as possible remain. Return how many.', hi: 'Theek k numbers hatao taaki kam se kam alag values bachein. Kitni, return karo.', sig: 'fewest_kinds(nums, k)',
    sol: c`from collections import Counter

def fewest_kinds(nums, k):
    counts = sorted(Counter(nums).values())
    left = len(counts)
    for x in counts:                                 # the rarest values first
        if x > k:
            break
        k -= x
        left -= 1
    return left`, ref: c`def fewest_kinds(nums, k):
    from itertools import combinations
    return min(len(set(q)) for q in combinations(nums, len(nums) - k))`, gen: '(lambda a: (a, R.randint(0, len(a))))(rand_list(R, R.randint(1, 9), 1, 4))', ex: ['fewest_kinds([4, 2, 3, 3, 4, 4, 3, 1, 3], 7) == 1', 'fewest_kinds([2, 1, 3, 4, 3, 4, 2], 3) == 2'] }),
  fn({ en: 'In move number i (1 … k) you may choose a place not used before and shift its letter i times forwards (z → a), or do nothing. Can s become t?', hi: 'Move number i (1 … k) mein pehle use na hui jagah chuno aur uska letter i baar aage badhao (z → a), ya kuch na karo. Kya s, t ban sakti hai?', sig: 'shift_moves(s, t, k)',
    sol: c`def shift_moves(s, t, k):
    if len(s) != len(t):
        return False
    used = [0] * 26                                  # moves d, d + 26, d + 52, … for the shift d
    for a, b in zip(s, t):
        d = (ord(b) - ord(a)) % 26
        if d:
            if d + 26 * used[d] > k:
                return False
            used[d] += 1
    return True`, ref: c`def shift_moves(s, t, k):
    if len(s) != len(t):
        return False
    free = set(range(1, k + 1))
    for a, b in zip(s, t):
        d = (ord(b) - ord(a)) % 26
        if d:
            m = min((x for x in free if x % 26 == d), default=None)
            if m is None:
                return False
            free.remove(m)
    return True`, gen: '(lambda n: (rand_str(R, n, "abz"), rand_str(R, n if R.random() < .95 else n + 1, "abcz"), R.randint(0, 80)))(R.randint(1, 6))', ex: ['shift_moves(\'zbbzba\', \'zczzabc\', 14) is False', 'shift_moves(\'zaabzz\', \'bacbza\', 40) is True'] }),
  fn({ en: 'Is there a pattern of length m that occurs at least k times directly one after the other?', hi: 'Kya length m ka koi pattern hai jo seedha ek ke baad ek kam se kam k baar aata hai?', sig: 'repeated_pattern(a, m, k)',
    sol: c`def repeated_pattern(a, m, k):
    run = 0
    for i in range(len(a) - m):
        run = run + 1 if a[i] == a[i + m] else 0
        if run == m * (k - 1):
            return True
    return False`, ref: c`def repeated_pattern(a, m, k):
    return any(a[i:i + m] * k == a[i:i + m * k] for i in range(len(a) - m * k + 1))`, gen: '(rand_list(R, R.randint(2, 12), 1, 2), R.randint(1, 3), R.randint(2, 4))', ex: ['repeated_pattern([2, 1, 1, 1, 2, 1, 1, 2, 2, 1, 1, 2], 3, 2) is True', 'repeated_pattern([1, 1, 2, 1, 1], 2, 2) is False'] }),
  fn({ en: 'Count: a[i]² = b[j] · b[k] (j < k), plus b[i]² = a[j] · a[k] (j < k).', hi: 'Gino: a[i]² = b[j] · b[k] (j < k), plus b[i]² = a[j] · a[k] (j < k).', sig: 'square_products(a, b)',
    sol: c`from collections import Counter

def square_products(a, b):
    def count(x, y):
        squares, total, seen = Counter(v * v for v in x), 0, Counter()
        products = Counter()
        for v in y:                                  # products of v with everything before it
            for u, k in seen.items():
                products[u * v] += k
            seen[v] += 1
        return sum(k * products[s] for s, k in squares.items())

    return count(a, b) + count(b, a)`, ref: c`def square_products(a, b):
    from itertools import combinations
    f = lambda x, y: sum(v * v == p * q for v in x for p, q in combinations(y, 2))
    return f(a, b) + f(b, a)`, gen: '([R.choice([1, 2, 4, 8, 3, 6]) for _ in range(R.randint(1, 6))], [R.choice([1, 2, 4, 8, 3, 6]) for _ in range(R.randint(1, 6))])', ex: ['square_products([3, 2, 2, 1, 2, 8], [1, 4, 1, 4, 4, 3]) == 28', 'square_products([4, 2, 1, 4, 8, 3], [6, 8]) == 0'] }),
  fn({ en: 'Remove one element (the rest moves up). For how many choices are the sums of the even and the odd places equal afterwards? O(n).', hi: 'Ek element hatao (baaki khisakta hai). Kitni choices mein baad mein even aur odd jagahon ke jod barabar hain? O(n).', sig: 'fair_removals(nums)', one: true,
    sol: c`def fair_removals(nums):
    right = [sum(nums[::2]), sum(nums[1::2])]
    left, total = [0, 0], 0
    for i, x in enumerate(nums):
        right[i % 2] -= x
        # behind the gap even and odd change places
        total += left[0] + right[1] == left[1] + right[0]
        left[i % 2] += x
    return total`, ref: c`def fair_removals(nums):
    return sum(sum(q[::2]) == sum(q[1::2]) for q in (nums[:i] + nums[i + 1:] for i in range(len(nums))))`, gen: 'rand_list(R, R.randint(1, 9), 1, 3)', ex: ['fair_removals([2, 2, 1, 3, 1, 1, 3, 3, 3]) == 1', 'fair_removals([1, 3, 3, 2, 3, 3, 2, 2]) == 2'] }),
  fn({ en: '`likes[x]`: the other friends of x, best first; `pairs`: who is with whom. x (with y) is unhappy if there is a u (with v) such that x likes u more than y **and** u likes x more than v. Count them.', hi: '`likes[x]`: x ke baaki friends, best pehle; `pairs`: kaun kiske saath. x (y ke saath) dukhi hai agar koi u (v ke saath) hai jise x, y se zyada pasand kare **aur** u, x ko v se zyada. Gino.', sig: 'unhappy(n, likes, pairs)',
    sol: c`def unhappy(n, likes, pairs):
    rank = [{y: i for i, y in enumerate(row)} for row in likes]
    partner = {}
    for a, b in pairs:
        partner[a], partner[b] = b, a
    # x is unhappy if somebody he prefers also prefers him
    return sum(any(rank[u][x] < rank[u][partner[u]] for u in likes[x][:rank[x][partner[x]]]) for x in range(n))`, gen: '(lambda n: (n, [R.sample([y for y in range(n) if y != x], n - 1) for x in range(n)], (lambda q: [[q[i], q[i + 1]] for i in range(0, n, 2)])(R.sample(range(n), n))))(R.choice([2, 4, 6]))', ex: ['unhappy(4, [[1, 3, 2], [3, 2, 0], [0, 3, 1], [0, 1, 2]], [[1, 3], [2, 0]]) == 2', 'unhappy(2, [[1], [0]], [[0, 1]]) == 0'] }),
);
