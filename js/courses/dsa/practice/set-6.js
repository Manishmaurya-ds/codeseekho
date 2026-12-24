// DSA › Practice sets › Set 6: newer contest problems. Tasks in our own words.
import { c, p, h, tip, quiz, mcq, fn, cls, lesson } from '../kit.js';

export default lesson('set-6', 'Practice set 6: contest problems', 'Practice set 6: contest problems',
  p(`These are problems of the kind you meet in weekly online contests. Such a contest often has four tasks in 90 minutes: one easy, two medium, one hard.

**A plan that works**

1. Minute 0–5: read **all** tasks.
2. Do the easy one without hurry; a wrong submission costs 5 minutes.
3. For the medium ones look at the limits first: n ≤ 10⁵ → O(n log n); n ≤ 1000 → O(n²) is fine; n ≤ 15 → bit masks.
4. Write a tiny brute force in the head: "what would the slowest correct solution do, and which work does it repeat?"`,
    `Ye problems weekly online contests wali tarah ke hain. Aise contest mein aksar 90 minute mein chaar tasks: ek easy, do medium, ek hard.

**Chalne wala plan**

1. Minute 0–5: **saare** tasks padho.
2. Easy wala bina jaldi ke; galat submission 5 minute ka nuksaan.
3. Medium ke liye pehle limits dekho: n ≤ 10⁵ → O(n log n); n ≤ 1000 → O(n²) theek; n ≤ 15 → bit masks.
4. Dimaag mein chhota brute force likho: "sabse slow sahi solution kya karega, aur kaunsa kaam dohrata hai?"`),
  quiz(
    mcq('n ≤ 100 000, "number of pairs with …". Which running time do you aim for?', 'n ≤ 100 000, "… wale pairs ki ginti". Kaunsa running time chahiye?', ['O(n log n)', 'O(n²)', 'O(2ⁿ)', 'O(n³)'], 0, 'Count with a dict or after sorting.', 'Dict se ya sort karke gino.'),
    mcq('The OR of a subarray only grows when you extend it. How many **different** values can the ORs of all subarrays ending at i take (numbers < 2³⁰)?', 'Subarray badhane par OR sirf badhta hai. i par khatam saare subarrays ke OR ki kitni **alag** values ho sakti hain (numbers < 2³⁰)?', [['At most about 30', 'Zyada se zyada lagbhag 30'], ['n', 'n'], ['2³⁰', '2³⁰']], 0, 'Each new value has at least one bit more.', 'Har nayi value mein kam se kam ek bit zyada.'),
  ),

  h('Easy to medium', 'Easy se medium'),
  fn({ en: 'Five cards with `ranks` and `suits`. Return the best: "Flush" (all suits equal), "Three of a Kind", "Pair", else "High Card".', hi: 'Paanch cards, `ranks` aur `suits`. Sabse achha return karo: "Flush" (saare suits barabar), "Three of a Kind", "Pair", warna "High Card".', sig: 'poker_hand(ranks, suits)',
    sol: c`def poker_hand(ranks, suits):
    if len(set(suits)) == 1:
        return "Flush"
    most = max(map(ranks.count, ranks))
    return "Three of a Kind" if most >= 3 else "Pair" if most == 2 else "High Card"`, gen: '(rand_list(R, 5, 1, 7), R.choice([["a"] * 5, [R.choice("abcd") for _ in range(5)]]))', ex: ['poker_hand([2, 7, 6, 4, 6], [\'d\', \'d\', \'c\', \'d\', \'b\']) == \'Pair\'', 'poker_hand([1, 5, 2, 3, 5], [\'a\', \'a\', \'a\', \'a\', \'a\']) == \'Flush\''] }),
  fn({ en: 'Two people are in a city from arrival to departure ("MM-DD", both days included, no leap year). How many days are both there?', hi: 'Do log arrival se departure tak ("MM-DD", dono din shaamil, leap year nahi) sheher mein. Kitne din dono saath?', sig: 'days_together(a1, a2, b1, b2)',
    sol: c`def days_together(a1, a2, b1, b2):
    months = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31]

    def number(day):
        return sum(months[:int(day[:2]) - 1]) + int(day[3:])

    return max(0, min(number(a2), number(b2)) - max(number(a1), number(b1)) + 1)`, ref: c`def days_together(a1, a2, b1, b2):
    from datetime import date, timedelta
    p = lambda s: date(2023, int(s[:2]), int(s[3:]))
    d, k = date(2023, 1, 1), 0
    while d.year == 2023:
        k += p(a1) <= d <= p(a2) and p(b1) <= d <= p(b2)
        d += timedelta(1)
    return k`, n: 30, gen: '(lambda f: (*sorted([f(), f()]), *sorted([f(), f()])))(lambda: f"{R.randint(1, 12):02}-{R.randint(1, 28):02}")', ex: ['days_together(\'01-01\', \'12-13\', \'01-28\', \'12-23\') == 320', 'days_together(\'08-19\', \'12-19\', \'02-01\', \'05-16\') == 0'] }),
  fn({ en: 'Return the size of the largest group of numbers whose AND is > 0.', hi: 'Sabse bade group ka size return karo jiske numbers ka AND > 0 ho.', sig: 'common_bit_group(nums)', one: true,
    sol: c`def common_bit_group(nums):
    return max(sum(x >> b & 1 for x in nums) for b in range(max(nums).bit_length()))`, ref: c`def common_bit_group(nums):
    b = 0
    for m in range(1, 1 << len(nums)):
        a = -1
        for i, x in enumerate(nums):
            if m >> i & 1:
                a &= x
        if a > 0:
            b = max(b, m.bit_count())
    return b`, gen: 'rand_list(R, R.randint(1, 8), 1, 60)', ex: ['common_bit_group([12, 35, 11, 45, 48, 16, 52, 35]) == 5', 'common_bit_group([57, 7, 31, 31, 11, 5, 16]) == 6'] }),
  fn({ en: 'XOR of a[i] ^ b[j] over **all** pairs. No double loop.', hi: '**Saare** pairs par a[i] ^ b[j] ka XOR. Double loop nahi.', sig: 'xor_all_pairs(a, b)',
    sol: c`def xor_all_pairs(a, b):
    x = 0
    if len(b) % 2:                       # each a[i] appears len(b) times
        for v in a:
            x ^= v
    if len(a) % 2:
        for v in b:
            x ^= v
    return x`, ref: c`def xor_all_pairs(a, b):
    t = 0
    for x in a:
        for y in b:
            t ^= x ^ y
    return t`, gen: '(rand_list(R, R.randint(1, 7), 0, 63), rand_list(R, R.randint(1, 7), 0, 63))', ex: ['xor_all_pairs([23, 36, 62, 9], [27, 61, 34, 44, 18, 15, 35]) == 4', 'xor_all_pairs([46, 60], [56, 58, 18, 3]) == 0'] }),
  fn({ en: 'Return the x with as many 1 bits as `b` for which x ^ a is smallest.', hi: '`b` jitne 1 bits wala x return karo jiske liye x ^ a sabse chhota ho.', sig: 'closest_bits(a, b)',
    sol: c`def closest_bits(a, b):
    need, x = b.bit_count(), 0
    for i in range(31, -1, -1):                 # first remove the high bits of a
        if a >> i & 1 and need:
            x |= 1 << i
            need -= 1
    i = 0
    while need:                                   # bits left over: the lowest free places
        if not x >> i & 1:
            x |= 1 << i
            need -= 1
        i += 1
    return x`, ref: c`def closest_bits(a, b):
    return min((x for x in range(256) if x.bit_count() == b.bit_count()), key=lambda x: x ^ a)`, gen: '(R.randint(1, 100), R.randint(1, 100))', ex: ['closest_bits(100, 55) == 103', 'closest_bits(100, 57) == 101'] }),
  fn({ en: 'Return the smallest x ≥ 0 such that the digit sum of n + x is ≤ `target` (always possible).', hi: 'Sabse chhota x ≥ 0 return karo jiske liye n + x ka digit sum ≤ `target` (hamesha mumkin).', sig: 'make_light(n, target)',
    sol: c`def make_light(n, target):
    x, place = 0, 1
    while sum(map(int, str(n + x))) > target:
        place *= 10
        x = -n % place                             # round up to the next multiple of 10, 100, …
    return x`, ref: c`def make_light(n, target):
    x = 0
    while sum(map(int, str(n + x))) > target:
        x += 1
    return x`, gen: '(R.randint(1, 5000), R.randint(1, 15))', ex: ['make_light(2513, 2) == 7487', 'make_light(3911, 3) == 6089'] }),
  fn({ en: 'Return the length of the longest chain x, x², x⁴, … whose members are all in the list (length ≥ 2, else −1).', hi: 'x, x², x⁴, … ki sabse lambi chain ki length return karo jiske saare members list mein hon (length ≥ 2, warna −1).', sig: 'square_chain(nums)', one: true,
    sol: c`def square_chain(nums):
    known, best = set(nums), -1
    for x in known:
        k = 0
        while x in known:
            x, k = x * x, k + 1
        if k > 1:
            best = max(best, k)
    return best`, gen: '[R.choice([2, 3, 4, 5, 6, 9, 16, 25, 36, 81, 256]) for _ in range(R.randint(2, 9))]', ex: ['square_chain([2, 256, 3, 6, 81, 36, 256, 256, 81]) == 2', 'square_chain([3, 256, 81, 9, 2, 81, 5]) == 3'] }),
  fn({ en: 'Binary strings of equal length. An operation on two places i, j sets s[i] = s[i] OR s[j] and s[j] = s[i] XOR s[j] (old values). Can s become `target`?', hi: 'Barabar length ki binary strings. Do jagah i, j par operation: s[i] = s[i] OR s[j], s[j] = s[i] XOR s[j] (purani values). s `target` ban sakti hai?', sig: 'can_become(s, target)',
    sol: c`def can_become(s, target):
    return s == target or ("1" in s) == ("1" in target)`, ref: c`def can_become(s, target):
    seen, st = {s}, [s]
    while st:
        t = st.pop()
        for i in range(len(t)):
            for j in range(len(t)):
                if i != j:
                    a = list(t)
                    x, y = int(t[i]), int(t[j])
                    a[i], a[j] = str(x | y), str(x ^ y)
                    u = "".join(a)
                    if u not in seen:
                        seen.add(u)
                        st.append(u)
    return target in seen`, n: 30, gen: '(lambda n: (rand_str(R, n, "0001"), rand_str(R, n, "0001")))(R.randint(2, 5))', ex: ['can_become(\'00000\', \'00001\') is False', 'can_become(\'01000\', \'01011\') is True'] }),
  fn({ en: 'Return the smallest number > 0 that is not the OR of any subsequence. (Which numbers can never be made out of smaller ones?)', hi: 'Sabse chhota number > 0 return karo jo kisi subsequence ka OR nahi. (Kaunse numbers chhoton se kabhi nahi bante?)', sig: 'impossible_or(nums)', one: true,
    sol: c`def impossible_or(nums):
    known, p = set(nums), 1
    while p in known:                     # with 1, 2, 4, …, p/2 everything below p is possible
        p *= 2
    return p`, ref: c`def impossible_or(nums):
    s = {0}
    for x in nums:
        s |= {x | y for y in s}
    k = 1
    while k in s:
        k += 1
    return k`, gen: 'rand_list(R, R.randint(1, 8), 1, 12)', ex: ['impossible_or([11, 12, 4, 10, 8, 5, 11, 10]) == 1', 'impossible_or([7, 2, 1, 3, 4, 12, 9, 7]) == 8'] }),
  fn({ en: 'In one step add or subtract any power of two. Fewest steps from n to 0?', hi: 'Ek step mein koi bhi power of two jodo ya ghatao. n se 0 tak kam se kam steps?', sig: 'powers_to_zero(n)', one: true,
    sol: c`def powers_to_zero(n):
    return (n ^ 3 * n).bit_count()               # number of signed digits; or: greedy on runs of ones`, ref: c`def powers_to_zero(n):
    if n == 0:
        return 0
    if n % 2 == 0:
        return powers_to_zero(n // 2)
    if n == 1:
        return 1
    return 1 + min(powers_to_zero(n - 1), powers_to_zero(n + 1))`, gen: 'R.randint(1, 5000)', ex: ['powers_to_zero(2727) == 6', 'powers_to_zero(1726) == 4'] }),

  h('Medium', 'Medium'),
  fn({ en: 'm × n grid with guards and walls. A guard sees along the four directions until a wall or another guard. How many free cells are seen by nobody?', hi: 'm × n grid, guards aur walls. Guard chaaron directions mein deewar ya doosre guard tak dekhta hai. Kitne khaali cells koi nahi dekhta?', sig: 'unseen_cells(m, n, guards, walls)',
    sol: c`def unseen_cells(m, n, guards, walls):
    solid, seen = {tuple(x) for x in guards + walls}, set()
    for i, j in guards:
        for a, b in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            x, y = i + a, j + b
            while 0 <= x < m and 0 <= y < n and (x, y) not in solid:
                seen.add((x, y))
                x, y = x + a, y + b
    return m * n - len(solid) - len(seen)`, gen: '(lambda m, n: (lambda q, k: (m, n, [[x // n, x % n] for x in q[:k]], [[x // n, x % n] for x in q[k:]]))(R.sample(range(m * n), R.randint(1, m * n)), 1))(R.randint(1, 5), R.randint(1, 6))', ex: ['unseen_cells(3, 3, [[0, 1]], [[1, 0], [1, 1], [0, 2], [2, 0]]) == 3', 'unseen_cells(3, 6, [[1, 3]], [[1, 2]]) == 12'] }),
  fn({ en: 'The appeal of a string: number of **different** letters. Return the sum over all substrings, O(n).', hi: 'String ki appeal: **alag** letters ki ginti. Saare substrings ka jod O(n) mein return karo.', sig: 'total_appeal(s)', one: true,
    sol: c`def total_appeal(s):
    last, here, total = {}, 0, 0
    for i, ch in enumerate(s):
        here += i - last.get(ch, -1)            # here: sum over all substrings that end at i
        last[ch] = i
        total += here
    return total`, ref: c`def total_appeal(s):
    n = len(s)
    return sum(len(set(s[i:j])) for i in range(n) for j in range(i + 1, n + 1))`, gen: 'rand_str(R, R.randint(1, 12), "abcd")', ex: ['total_appeal(\'abacdcacaccd\') == 201', 'total_appeal(\'abddbcdaadcb\') == 222'] }),
  fn({ en: 'White tiles in segments `[a, b]` (no overlaps); one carpet covers `size` neighbouring places. Return the most white tiles covered. (The carpet may begin at the start of a segment.)', hi: 'Safed tiles segments `[a, b]` mein (overlap nahi); carpet `size` lagatar jagah dhakta hai. Zyada se zyada dhake safed tiles return karo. (Carpet kisi segment ki shuruaat se shuru ho sakta hai.)', sig: 'carpet_tiles(tiles, size)',
    sol: c`from bisect import bisect_right

def carpet_tiles(tiles, size):
    tiles = sorted(tiles)
    starts, prefix = [a for a, _ in tiles], [0]
    for a, b in tiles:
        prefix.append(prefix[-1] + b - a + 1)
    best = 0
    for i, a in enumerate(starts):
        end = a + size - 1
        j = bisect_right(starts, end) - 1              # the last segment that begins under the carpet
        hangs_out = max(0, tiles[j][1] - end)
        best = max(best, prefix[j + 1] - prefix[i] - hangs_out)
    return best`, ref: c`def carpet_tiles(tiles, size):
    w = {x for a, b in tiles for x in range(a, b + 1)}
    return max(sum(x in w for x in range(s, s + size)) for s in range(max(w) + 1))`, gen: '((lambda f: f(f, 1, R.randint(1, 5)))(lambda f, at, k: [] if k == 0 else (lambda a: (lambda b: [[a, b]] + f(f, b + 1, k - 1))(a + R.randint(0, 5)))(at + R.randint(0, 4))), R.randint(1, 12))', ex: ['carpet_tiles([[5, 10], [13, 16], [18, 18], [19, 19]], 10) == 8', 'carpet_tiles([[5, 8], [10, 15]], 12) == 10'] }),
  fn({ en: 'Fewest positive numbers that all end with the digit k and have the sum `total` (0 for total = 0), or −1.', hi: 'Kam se kam positive numbers jo sab digit k par khatam hon aur jinka jod `total` ho (total = 0: 0), ya −1.', sig: 'same_ending(total, k)',
    sol: c`def same_ending(total, k):
    if total == 0:
        return 0
    return next((n for n in range(1, 11) if n * k <= total and n * k % 10 == total % 10), -1)`, ref: c`def same_ending(total, k):
    d = [0] + [999] * total
    for s in range(1, total + 1):
        for x in range(k if k else 10, s + 1, 10):
            d[s] = min(d[s], d[s - x] + 1)
    return d[total] if d[total] < 999 else -1`, gen: '(R.randint(0, 120), R.randint(0, 9))', ex: ['same_ending(110, 9) == 10', 'same_ending(118, 0) == -1'] }),
  fn({ en: 'Tasks in fixed order, one per day; between two tasks of the same type at least `pause` days must lie. Return the number of days until all are done.', hi: 'Tasks tay kram mein, din mein ek; ek hi type ke do tasks ke beech kam se kam `pause` din. Sab hone tak dinon ki ginti return karo.', sig: 'days_in_order(tasks, pause)',
    sol: c`def days_in_order(tasks, pause):
    earliest, day = {}, 0
    for t in tasks:
        day = max(day + 1, earliest.get(t, 0))
        earliest[t] = day + pause + 1
    return day`, ref: c`def days_in_order(tasks, pause):
    d, i, last = 0, 0, {}
    while i < len(tasks):
        d += 1
        if tasks[i] not in last or d - last[tasks[i]] > pause:
            last[tasks[i]] = d
            i += 1
    return d`, gen: '(rand_list(R, R.randint(1, 9), 1, 3), R.randint(1, 4))', ex: ['days_in_order([1, 2, 3, 2, 3, 3, 3, 2, 2], 4) == 24', 'days_in_order([1, 1, 1, 1, 1, 1, 1], 4) == 31'] }),
  fn({ en: 'Nice: the AND of every two numbers of the subarray is 0. Return the longest length. Window with an OR mask.', hi: 'Nice: subarray ke har do numbers ka AND 0. Sabse lambi length return karo. OR mask wali window.', sig: 'nice_window(nums)', one: true,
    sol: c`def nice_window(nums):
    used = i = best = 0
    for j, x in enumerate(nums):
        while used & x:
            used ^= nums[i]                         # the bits in the window are all different
            i += 1
        used |= x
        best = max(best, j - i + 1)
    return best`, ref: c`def nice_window(nums):
    from itertools import combinations
    n = len(nums)
    return max(j - i for i in range(n) for j in range(i + 1, n + 1) if all(x & y == 0 for x, y in combinations(nums[i:j], 2)))`, gen: 'rand_list(R, R.randint(1, 10), 1, 40)', ex: ['nice_window([25, 33, 17, 18, 12, 10, 38, 18, 19, 12]) == 2', 'nice_window([4, 30, 6, 22, 36, 6, 29]) == 1'] }),
  fn({ en: 'For each i: the length of the shortest subarray beginning at i whose OR is as large as possible (for this start).', hi: 'Har i ke liye: i se shuru sabse chhote subarray ki length jiska OR (is shuruaat ke liye) sabse bada ho.', sig: 'or_lengths(nums)', one: true,
    sol: c`def or_lengths(nums):
    n = len(nums)
    nearest, out = [0] * 31, [1] * n                # nearest[b]: next place ≥ i with bit b
    for i in range(n - 1, -1, -1):
        for b in range(31):
            if nums[i] >> b & 1:
                nearest[b] = i
        out[i] = max(1, max(nearest) - i + 1)
    return out`, ref: c`def or_lengths(nums):
    def o(a):
        t = 0
        for x in a:
            t |= x
        return t
    n = len(nums)
    return [next(k for k in range(1, n - i + 1) if o(nums[i:i + k]) == o(nums[i:])) for i in range(n)]`, gen: 'rand_list(R, R.randint(1, 9), 0, 20)', ex: ['or_lengths([12, 6, 12, 14, 4, 7, 11]) == [6, 5, 4, 3, 3, 2, 1]', 'or_lengths([8, 1, 20, 15]) == [4, 3, 2, 1]'] }),
  fn({ en: 'Changing nums[i] by 1 costs cost[i]. Return the smallest cost to make all equal. (Weighted median.)', hi: 'nums[i] ko 1 badalna cost[i] ka. Sab barabar karne ka sabse kam kharcha return karo. (Weighted median.)', sig: 'equalize_cost(nums, cost)',
    sol: c`def equalize_cost(nums, cost):
    half, seen = sum(cost) / 2, 0
    for x, k in sorted(zip(nums, cost)):
        seen += k
        if seen >= half:                          # here lies the weighted median
            return sum(abs(y - x) * c for y, c in zip(nums, cost))`, ref: c`def equalize_cost(nums, cost):
    return min(sum(abs(y - x) * c for y, c in zip(nums, cost)) for x in range(min(nums), max(nums) + 1))`, gen: '(lambda n: (rand_list(R, n, 1, 15), rand_list(R, n, 1, 9)))(R.randint(1, 8))', ex: ['equalize_cost([15, 12, 6, 12, 9, 14], [7, 2, 9, 8, 9, 7]) == 116', 'equalize_cost([15, 13, 11], [9, 8, 4]) == 26'] }),
  fn({ en: 'Count the subarrays whose least common multiple is k.', hi: 'Wo subarrays gino jinka least common multiple k ho.', sig: 'lcm_windows(nums, k)',
    sol: c`from math import lcm

def lcm_windows(nums, k):
    total = 0
    for i in range(len(nums)):
        x = 1
        for y in nums[i:]:
            x = lcm(x, y)
            if k % x:                               # x never becomes a divisor of k again
                break
            total += x == k
    return total`, ref: c`def lcm_windows(nums, k):
    from math import lcm
    n = len(nums)
    return sum(lcm(*nums[i:j]) == k for i in range(n) for j in range(i + 1, n + 1))`, gen: '([R.choice([1, 2, 3, 4, 6, 12, 5]) for _ in range(R.randint(1, 10))], R.choice([1, 2, 6, 12]))', ex: ['lcm_windows([12, 5, 3, 12, 6, 12, 12, 4, 5, 5], 12) == 19', 'lcm_windows([12, 1, 1, 5, 1, 3, 1], 1) == 5'] }),
  fn({ en: 's has only a, b, c. Each minute take the first or the last letter. Fewest minutes to have at least k of each, or −1. What stays is a **window in the middle**.', hi: 's mein sirf a, b, c. Har minute pehla ya aakhri letter lo. Har ek ke kam se kam k hone tak kam se kam minutes, ya −1. Jo bachta hai wo **beech ki window** hai.', sig: 'take_letters(s, k)',
    sol: c`from collections import Counter

def take_letters(s, k):
    have = Counter(s)
    if any(have[ch] < k for ch in "abc"):
        return -1
    i = longest = 0                                  # have: letters outside the window i … j
    for j, ch in enumerate(s):
        have[ch] -= 1
        while have[ch] < k:
            have[s[i]] += 1
            i += 1
        longest = max(longest, j - i + 1)
    return len(s) - longest`, ref: c`def take_letters(s, k):
    n = len(s)
    r = [a + b for a in range(n + 1) for b in range(n - a + 1) if all((s[:a] + s[n - b:]).count(x) >= k for x in "abc")]
    return min(r, default=-1)`, gen: '(rand_str(R, R.randint(1, 12), "abc"), R.randint(0, 3))', ex: ['take_letters(\'bbbbacabcacc\', 3) == 10', 'take_letters(\'ccaacbabccac\', 3) == -1'] }),
  fn({ en: 'Good: the subarray contains at least k pairs i < j with equal values. Count the good subarrays.', hi: 'Achha: subarray mein kam se kam k pairs i < j barabar values wale. Achhe subarrays gino.', sig: 'good_windows(nums, k)',
    sol: c`def good_windows(nums, k):
    count, pairs, i, total = {}, 0, 0, 0
    for x in nums:
        pairs += count.get(x, 0)
        count[x] = count.get(x, 0) + 1
        while pairs >= k:                            # drop from the left until it isn't good any more
            count[nums[i]] -= 1
            pairs -= count[nums[i]]
            i += 1
        total += i                                   # all starts before i give a good one
    return total`, ref: c`def good_windows(nums, k):
    n = len(nums)
    return sum(sum(nums[a] == nums[b] for a in range(i, j) for b in range(a + 1, j)) >= k for i in range(n) for j in range(i + 1, n + 1))`, gen: '(rand_list(R, R.randint(1, 9), 1, 3), R.randint(1, 5))', ex: ['good_windows([3, 1, 2, 3, 1, 2, 1, 3, 2], 3) == 10', 'good_windows([3, 3, 2, 1, 1, 3, 2], 1) == 15'] }),
  fn({ en: 'For each beginning of the digit string: 1 if its value is divisible by m, else 0.', hi: 'Digit string ki har shuruaat ke liye: value m se divide ho to 1, warna 0.', sig: 'divisible_beginnings(word, m)',
    sol: c`def divisible_beginnings(word, m):
    rest, out = 0, []
    for ch in word:
        rest = (10 * rest + int(ch)) % m
        out.append(int(rest == 0))
    return out`, ref: c`def divisible_beginnings(word, m):
    return [int(int(word[:i]) % m == 0) for i in range(1, len(word) + 1)]`, gen: '(rand_str(R, R.randint(1, 10), "0123456789"), R.randint(1, 12))', ex: ['divisible_beginnings(\'2174762396\', 12) == [0, 0, 0, 0, 0, 1, 0, 0, 0, 0]', 'divisible_beginnings(\'02985\', 10) == [1, 0, 0, 0, 0]'] }),
  fn({ en: 'Split the ranges into two groups (may be empty) such that overlapping ranges (sharing a point) are in the same group. Count the ways mod 10⁹ + 7.', hi: 'Ranges ko do groups (khaali chalega) mein baanto taaki overlap karti ranges (common point) same group mein hon. Tareeke mod 10⁹ + 7 gino.', sig: 'group_ranges(ranges)', one: true,
    sol: c`def group_ranges(ranges):
    ways, end = 1, -1
    for a, b in sorted(ranges):
        if a > end:                                   # a new block that is free to choose
            ways = ways * 2 % (10 ** 9 + 7)
        end = max(end, b)
    return ways`, ref: c`def group_ranges(ranges):
    n = len(ranges)
    return sum(all((m >> i ^ m >> j) & 1 == 0 for i in range(n) for j in range(i) if max(ranges[i][0], ranges[j][0]) <= min(ranges[i][1], ranges[j][1])) for m in range(1 << n))`, gen: '[(lambda a: [a, a + R.randint(0, 5)])(R.randint(0, 20)) for _ in range(R.randint(1, 7))]', ex: ['group_ranges([[8, 8], [1, 6], [13, 13], [19, 20], [0, 4]]) == 16', 'group_ranges([[0, 3], [9, 13], [9, 9]]) == 4'] }),
  fn({ en: 'A mechanic of rank r needs r · k² minutes for k cars. All work at the same time. Smallest time for `cars` cars? Binary search on the answer.', hi: 'Rank r ka mechanic k cars mein r · k² minute leta hai. Sab ek saath. `cars` cars ka sabse kam time? Jawab par binary search.', sig: 'repair_time(ranks, cars)',
    sol: c`from math import isqrt

def repair_time(ranks, cars):
    low, high = 1, min(ranks) * cars * cars
    while low < high:
        mid = (low + high) // 2
        if sum(isqrt(mid // r) for r in ranks) >= cars:
            high = mid
        else:
            low = mid + 1
    return low`, ref: c`def repair_time(ranks, cars):
    k = [0] * len(ranks)
    t = 0
    for _ in range(cars):
        i = min(range(len(ranks)), key=lambda i: ranks[i] * (k[i] + 1) ** 2)
        k[i] += 1
        t = max(t, ranks[i] * k[i] ** 2)
    return t`, gen: '(rand_list(R, R.randint(1, 5), 1, 9), R.randint(1, 25))', ex: ['repair_time([9, 4, 5, 8, 2], 24) == 128', 'repair_time([3, 6, 6, 3, 6], 23) == 108'] }),
  fn({ en: 'Positive numbers (≤ 18, here not always different). Count the non-empty subsets (by places) without two numbers whose difference is exactly k.', hi: 'Positive numbers (≤ 18). Non-empty subsets (jagah ke hisaab se) gino jinme koi do numbers ka farq theek k na ho.', sig: 'gap_free_sets(nums, k)', hint: ['Only x, x + k, x + 2k, … influence each other: one small DP per chain.', 'Sirf x, x + k, x + 2k, … ek doosre ko asar karte hain: har chain ka chhota DP.'],
    sol: c`from collections import Counter

def gap_free_sets(nums, k):
    count, total = Counter(nums), 1
    for x in count:
        if x - k in count:
            continue                                  # not the beginning of a chain
        without, with_ = 1, 0
        while x in count:
            without, with_ = without + with_, without * (2 ** count[x] - 1)
            x += k
        total *= without + with_
    return total - 1`, ref: c`def gap_free_sets(nums, k):
    n = len(nums)
    return sum(all(abs(nums[i] - nums[j]) != k for i in range(n) if m >> i & 1 for j in range(i) if m >> j & 1) for m in range(1, 1 << n))`, gen: '(rand_list(R, R.randint(1, 8), 1, 10), R.randint(1, 4))', ex: ['gap_free_sets([5, 8, 7, 2, 9, 10, 10, 8], 4) == 191', 'gap_free_sets([8, 5, 7, 4, 4, 1, 4], 1) == 53'] }),
  fn({ en: 'From each number you may once subtract a prime smaller than itself. Can the list become strictly increasing? Greedy from the left: as small as possible.', hi: 'Har number se ek baar apne se chhota prime ghata sakte ho. List strictly increasing ban sakti hai? Baayen se greedy: jitna ho sake chhota.', sig: 'prime_cut(nums)', one: true,
    sol: c`def prime_cut(nums):
    top = max(nums)
    primes = [x for x in range(2, top) if all(x % d for d in range(2, int(x ** 0.5) + 1))]
    before = 0
    for x in nums:
        # the largest prime p with x - p > before
        p = max((q for q in primes if q < x - before), default=0)
        x -= p
        if x <= before:
            return False
        before = x
    return True`, ref: c`def prime_cut(nums):
    P = [x for x in range(2, 40) if all(x % d for d in range(2, x))]
    can = {0}
    for x in nums:
        can = {y for y in [x] + [x - p for p in P if p < x] if any(z < y for z in can)}
    return bool(can)`, gen: 'rand_list(R, R.randint(1, 6), 1, 20)', ex: ['prime_cut([14, 20, 15, 20, 1, 18]) is False', 'prime_cut([18, 19, 11, 5, 9, 13]) is True'] }),
  fn({ en: 'Put all numbers into as few rows as possible, all numbers of a row different. Any valid answer.', hi: 'Saare numbers kam se kam rows mein rakho, row ke saare numbers alag. Koi bhi sahi jawab.', sig: 'distinct_rows(nums)', one: true, mode: 'lambda g, w, a: len(g) == len(w) and all(len(set(r)) == len(r) for r in g) and sorted(x for r in g for x in r) == sorted(a[0])',
    sol: c`def distinct_rows(nums):
    rows, count = [], {}
    for x in nums:
        k = count.get(x, 0)                           # the k-th copy goes into row k
        if k == len(rows):
            rows.append([])
        rows[k].append(x)
        count[x] = k + 1
    return rows`, gen: 'rand_list(R, R.randint(1, 10), 1, 4)', cases: '[[4, 2, 3, 1, 4, 2, 3], [2, 4, 1, 3]]' }),
  fn({ en: 'Sum of i² for all i ≤ n for which the digits of i² can be cut into pieces with the sum i. (81 = 8 + 1 = 9 → 9 counts.)', hi: 'Saare i ≤ n ke i² ka jod jinke i² ke digits aise tukdon mein kat sakein ki jod i ho. (81 = 8 + 1 = 9 → 9 ginta hai.)', sig: 'punishment(n)', one: true,
    sol: c`def punishment(n):
    def fits(x, goal):
        """Can the digits of x be cut into pieces with this sum?"""
        if x == goal:
            return True
        cut = 10
        while cut <= x:
            if x % cut <= goal and fits(x // cut, goal - x % cut):
                return True
            cut *= 10
        return False

    return sum(i * i for i in range(1, n + 1) if fits(i * i, i))`, ref: c`def punishment(n):
    t = 0
    for i in range(1, n + 1):
        s = str(i * i)
        k = len(s) - 1
        for m in range(1 << k):
            p, a = [], 0
            for j in range(k):
                if m >> j & 1:
                    p.append(int(s[a:j + 1]))
                    a = j + 1
            if sum(p) + int(s[a:]) == i:
                t += i * i
                break
    return t`, gen: 'R.randint(1, 120)', n: 15, ex: ['punishment(117) == 41334', 'punishment(85) == 13252'] }),
  fn({ en: 'Binary string. Flipping the first i + 1 letters costs i + 1, flipping the letters from i on costs n − i. Cheapest way to make all equal?', hi: 'Binary string. Pehle i + 1 letters palatna i + 1 ka, i se aage ke n − i ka. Sab barabar karne ka sabse sasta tareeka?', sig: 'all_equal_cost(s)', one: true,
    sol: c`def all_equal_cost(s):
    # every border between different neighbours must be removed: from the left or from the right
    return sum(min(i, len(s) - i) for i in range(1, len(s)) if s[i] != s[i - 1])`, ref: c`def all_equal_cost(s):
    from heapq import heappush, heappop
    n, h, seen = len(s), [(0, s)], set()
    while h:
        c, t = heappop(h)
        if len(set(t)) == 1:
            return c
        if t in seen:
            continue
        seen.add(t)
        f = t.translate(str.maketrans("01", "10"))
        for i in range(n):
            heappush(h, (c + i + 1, f[:i + 1] + t[i + 1:]))
            heappush(h, (c + n - i, t[:i] + f[i:]))`, n: 25, gen: 'rand_str(R, R.randint(1, 7), "01")', ex: ['all_equal_cost(\'0101011\') == 11', 'all_equal_cost(\'0101010\') == 12'] }),
  fn({ en: 'Each number may be replaced once by any number from [x − k, x + k]. Return the largest possible count of equal numbers. Sort, then a window with max − min ≤ 2k.', hi: 'Har number ek baar [x − k, x + k] ke kisi number se badal sakta hai. Barabar numbers ki sabse badi mumkin ginti return karo. Sort, phir max − min ≤ 2k ki window.', sig: 'most_equal(nums, k)',
    sol: c`def most_equal(nums, k):
    a, i, best = sorted(nums), 0, 0
    for j, x in enumerate(a):
        while x - a[i] > 2 * k:
            i += 1
        best = max(best, j - i + 1)
    return best`, ref: c`def most_equal(nums, k):
    return max(sum(abs(x - v) <= k for x in nums) for v in range(-10, 40))`, gen: '(rand_list(R, R.randint(1, 10), 0, 25), R.randint(0, 5))', ex: ['most_equal([15, 25, 17, 22, 19, 18, 10, 21, 14, 21], 3) == 6', 'most_equal([19, 21, 14, 3, 3, 22], 2) == 3'] }),
  fn({ en: 'Row of 0 (white) and 1 (black). Swapping neighbours: fewest swaps until all blacks are on the right?', hi: '0 (safed) aur 1 (kaale) ki line. Padosi swaps: saare kaale daayen hone tak kam se kam swaps?', sig: 'balls_right(s)', one: true,
    sol: c`def balls_right(s):
    ones = swaps = 0
    for ch in s:
        if ch == "1":
            ones += 1
        else:
            swaps += ones                  # every black before this white must pass it
    return swaps`, ref: c`def balls_right(s):
    a, k = list(s), 0
    for _ in a:
        for i in range(len(a) - 1):
            if a[i] > a[i + 1]:
                a[i], a[i + 1], k = a[i + 1], a[i], k + 1
    return k`, gen: 'rand_str(R, R.randint(1, 12), "01")', ex: ['balls_right(\'001110010010\') == 19', 'balls_right(\'111010010001\') == 26'] }),
);
