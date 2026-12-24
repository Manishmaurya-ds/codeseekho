// DSA › Practice sets › Set 3: maths, simulation, games with numbers. Tasks in our own words.
import { c, p, h, tip, quiz, mcq, fn, cls, lesson } from '../kit.js';

export default lesson('set-3', 'Practice set 3: numbers and simulation', 'Practice set 3: numbers aur simulation',
  p(`Two kinds of problems here:

- **Simulation**: do exactly what the text says, step by step. The difficulty is not to forget a rule. Write the state down first: which variables describe the situation completely?
- **Maths**: a loop would work, but a pattern is faster. Compute the first ten results by hand or with a slow program and *look* at them.

If a simulation is too long (10⁹ steps), look for a **cycle**: when a state comes back, everything repeats.`,
    `Yahan do tarah ke problems hain:

- **Simulation**: theek wahi karo jo text kehta hai, step by step. Mushkil ye ki koi niyam na bhoolo. Pehle state likho: kaunse variables poori haalat batate hain?
- **Maths**: loop chalega, par pattern tez hai. Pehle das results haath se ya slow program se nikaalo aur unhe *dekho*.

Simulation bahut lambi ho (10⁹ steps) to **cycle** dhoondho: state wapas aaye to sab dohrata hai.`),
  quiz(
    mcq('A game has 2⁸ possible states and runs for 10⁹ days. What do you do?', 'Game ki 2⁸ mumkin states hain aur wo 10⁹ din chalta hai. Kya karoge?', [['Find the cycle and use the remainder', 'Cycle dhoondho aur remainder lo'], ['Simulate all days', 'Saare din simulate karo'], ['Guess', 'Andaza lagao']], 0, 'After at most 256 days a state repeats.', 'Zyada se zyada 256 din mein koi state dohrati hai.'),
    mcq('How many trailing binary zeros has 40?', '40 ke binary mein ant ke kitne zeros?', ['3', '2', '1', '4'], 0, '40 = 101000 in binary.', '40 = binary 101000.'),
  ),

  h('Numbers', 'Numbers'),
  fn({ en: 'Return the sorted list of all numbers ≤ `bound` of the form xⁱ + yʲ (i, j ≥ 0; x, y ≥ 1).', hi: 'xⁱ + yʲ (i, j ≥ 0; x, y ≥ 1) roop ke saare numbers ≤ `bound` sorted return karo.', sig: 'two_power_sums(x, y, bound)',
    sol: c`def two_power_sums(x, y, bound):
    def powers(b):
        out, p = [1], b
        while b > 1 and p < bound:
            out.append(p)
            p *= b
        return out

    return sorted({p + q for p in powers(x) for q in powers(y) if p + q <= bound})`, ref: c`def two_power_sums(x, y, bound):
    return sorted({x ** i + y ** j for i in range(12) for j in range(12) if x ** i + y ** j <= bound})`, gen: '(R.randint(1, 6), R.randint(1, 6), R.randint(0, 200))', ex: ['two_power_sums(4, 2, 28) == [2, 3, 5, 6, 8, 9, 12, 17, 18, 20, 24]', 'two_power_sums(6, 6, 55) == [2, 7, 12, 37, 42]'] }),
  fn({ en: 'The display shows x. Only two keys work: double, and minus 1. Fewest key presses to reach y? Go backwards from y.', hi: 'Display par x. Sirf do keys chalti hain: double, aur minus 1. y tak kam se kam presses? y se ulta chalo.', sig: 'calculator_steps(x, y)',
    sol: c`def calculator_steps(x, y):
    steps = 0
    while y > x:
        y = y // 2 if y % 2 == 0 else y + 1
        steps += 1
    return steps + x - y`, ref: c`def calculator_steps(x, y):
    d, q = {x: 0}, [x]
    for v in q:
        if v == y:
            return d[v]
        for w in (2 * v, v - 1):
            if 0 < w <= 2 * max(x, y) + 2 and w not in d:
                d[w] = d[v] + 1
                q.append(w)`, gen: '(R.randint(1, 40), R.randint(1, 60))', ex: ['calculator_steps(36, 42) == 16', 'calculator_steps(34, 16) == 18'] }),
  fn({ en: 'Return n ≥ 0 written in base **−2** (digits 0 and 1).', hi: 'n ≥ 0 ko base **−2** (digits 0 aur 1) mein likh kar return karo.', sig: 'negative_binary(n)', one: true, mode: 'lambda g, w, a: g == w and sum(int(b) * (-2) ** i for i, b in enumerate(reversed(g))) == a[0]',
    sol: c`def negative_binary(n):
    out = []
    while n:
        out.append(str(n % 2))
        n = -(n // 2)                    # n = 2q + r = (-2)(-q) + r
    return "".join(reversed(out)) or "0"`, gen: 'R.randint(0, 5000)', cases: '[4047, 1702]' }),
  fn({ en: 'For each beginning of the bit list: is the binary number divisible by 5? Return the list of answers; the list may be very long.', hi: 'Bit list ki har shuruaat ke liye: kya binary number 5 se divide hota hai? Jawabon ki list return karo; list bahut lambi ho sakti hai.', sig: 'prefixes_by_five(bits)', one: true,
    sol: c`def prefixes_by_five(bits):
    out, rest = [], 0
    for b in bits:
        rest = (2 * rest + b) % 5
        out.append(rest == 0)
    return out`, gen: 'rand_list(R, R.randint(1, 14), 0, 1)', ex: ['prefixes_by_five([0, 0, 0, 0, 1]) == [True, True, True, True, False]', 'prefixes_by_five([0, 0, 0]) == [True, True, True]'] }),
  fn({ en: 'Three stones at different places. A move takes one of the two **outer** stones and puts it on a free place strictly between the outer ones. The game ends when they are consecutive. Return `[fewest, most]` moves.', hi: 'Teen patthar alag jagahon par. Ek move do **bahar wale** pattharon mein se ek ko dono bahar walon ke beech khaali jagah rakhta hai. Lagatar hone par game khatam. `[kam se kam, zyada se zyada]` moves return karo.', sig: 'stone_moves(a, b, d)',
    sol: c`def stone_moves(a, b, d):
    x, y, z = sorted((a, b, d))
    left, right = y - x - 1, z - y - 1                 # free places
    if left == right == 0:
        return [0, 0]
    return [1 if min(left, right) <= 1 else 2, left + right]`, ref: c`def stone_moves(a, b, d):
    def go(s, f):
        x, y, z = s
        if z - x == 2:
            return 0
        return 1 + f([go(tuple(sorted((y, z, p))), f) for p in range(x + 1, z) if p != y] + [go(tuple(sorted((x, y, p))), f) for p in range(x + 1, z) if p != y])
    s = tuple(sorted((a, b, d)))
    return [go(s, min), go(s, max)]`, n: 25, gen: 'tuple(R.sample(range(1, 10), 3))', ex: ['stone_moves(2, 8, 3) == [1, 4]', 'stone_moves(5, 9, 2) == [2, 5]'] }),
  fn({ en: 'Return the largest |a[i] − a[j]| + |b[i] − b[j]| + |i − j|. O(n): resolve the bars into four sign cases.', hi: 'Sabse bada |a[i] − a[j]| + |b[i] − b[j]| + |i − j| return karo. O(n): bars ko chaar sign cases mein kholo.', sig: 'widest_triple(a, b)',
    sol: c`def widest_triple(a, b):
    best = 0
    for p in (1, -1):
        for q in (1, -1):
            values = [p * x + q * y + i for i, (x, y) in enumerate(zip(a, b))]
            best = max(best, max(values) - min(values))
    return best`, ref: c`def widest_triple(a, b):
    n = len(a)
    return max(abs(a[i] - a[j]) + abs(b[i] - b[j]) + abs(i - j) for i in range(n) for j in range(n))`, gen: '(lambda n: (rand_list(R, n, -20, 20), rand_list(R, n, -20, 20)))(R.randint(1, 9))', ex: ['widest_triple([-13, 15, -3, 11, 2], [-18, -19, 16, 2, -11]) == 54', 'widest_triple([15, 6, -10], [3, 4, 20]) == 44'] }),
  fn({ en: 'Return an order of 0 … 2ⁿ − 1 that begins with `start` and in which neighbours (also last and first) differ in exactly one bit. Any one.', hi: '0 … 2ⁿ − 1 ka kram return karo jo `start` se shuru ho aur padosi (aakhri aur pehla bhi) theek ek bit mein alag hon. Koi bhi.', sig: 'bit_circle(n, start)', mode: 'lambda g, w, a: sorted(g) == list(range(2 ** a[0])) and g[0] == a[1] and all((x ^ y).bit_count() == 1 for x, y in zip(g, g[1:] + g[:1]))',
    sol: c`def bit_circle(n, start):
    return [i ^ i >> 1 ^ start for i in range(1 << n)]       # Gray code, moved by XOR`, gen: '(lambda n: (n, R.randrange(2 ** n)))(R.randint(2, 6))', cases: '[(4, 8), (3, 0)]' }),
  fn({ en: 'A big burger needs 4 tomatoes and 1 cheese, a small one 2 tomatoes and 1 cheese. Use up everything: return `[big, small]` or `[]`.', hi: 'Bada burger: 4 tamatar, 1 cheese; chhota: 2 tamatar, 1 cheese. Sab use karo: `[bada, chhota]` ya `[]` return karo.', sig: 'burgers(tomatoes, cheese)',
    sol: c`def burgers(tomatoes, cheese):
    big, odd = divmod(tomatoes - 2 * cheese, 2)
    return [big, cheese - big] if not odd and 0 <= big <= cheese else []`, ref: c`def burgers(tomatoes, cheese):
    return next(([b, cheese - b] for b in range(cheese + 1) if 4 * b + 2 * (cheese - b) == tomatoes), [])`, gen: '(R.randint(0, 40), R.randint(0, 15))', ex: ['burgers(30, 15) == [0, 15]', 'burgers(34, 14) == [3, 11]'] }),
  fn({ en: 'Return `[a, b]` with a + b = n, both ≥ 1 and without the digit 0. Any pair (n ≥ 2).', hi: '`[a, b]`, a + b = n, dono ≥ 1 aur digit 0 ke bina, return karo. Koi bhi pair (n ≥ 2).', sig: 'no_zero_pair(n)', one: true, mode: 'lambda g, w, a: sum(g) == a[0] and len(g) == 2 and min(g) > 0 and "0" not in str(g[0]) + str(g[1])',
    sol: c`def no_zero_pair(n):
    return next([a, n - a] for a in range(1, n) if "0" not in f"{a}{n - a}")`, gen: 'R.randint(2, 9999)', cases: '[5102, 3810]' }),
  fn({ en: 'Digits in a list. Return the largest multiple of 3 (as a string) that can be built from some of them in any order, or `""`; no leading zeros.', hi: 'List mein digits. Kuch digits se kisi bhi kram mein banne wala 3 ka sabse bada multiple (string) ya `""` return karo; aage zero nahi.', sig: 'multiple_of_three(digits)', one: true, hint: ['Sum % 3 = r: remove one digit with remainder r, or two with remainder 3 − r; the smallest ones.', 'Jod % 3 = r: remainder r wala ek digit hatao, ya 3 − r wale do; sabse chhote.'],
    sol: c`def multiple_of_three(digits):
    a = sorted(digits)
    r = sum(a) % 3
    if r:
        one = [x for x in a if x % 3 == r]
        two = [x for x in a if x % 3 == 3 - r]
        for x in one[:1] if one else two[:2]:
            a.remove(x)
    text = "".join(map(str, reversed(a)))
    return "0" if text and text[0] == "0" else text`, ref: c`def multiple_of_three(digits):
    b = ""
    for m in range(1, 1 << len(digits)):
        q = sorted((str(x) for i, x in enumerate(digits) if m >> i & 1), reverse=True)
        if sum(map(int, q)) % 3 == 0:
            t = "".join(q)
            t = "0" if t[0] == "0" else t
            if (len(t), t) > (len(b), b):
                b = t
    return b`, gen: 'rand_list(R, R.randint(1, 7), 0, 9)', ex: ['multiple_of_three([1, 8, 1, 1, 8, 7, 1]) == \'8871111\'', 'multiple_of_three([9, 3, 2, 0, 7, 0]) == \'973200\''] }),
  fn({ en: 'A binary string s ≥ 1 (up to 500 digits). Even: divide by 2; odd: add 1. Steps until 1? Without converting to int.', hi: 'Binary string s ≥ 1 (500 digits tak). Even: 2 se bhaag; odd: 1 jodo. 1 tak kitne steps? Int banaye bina.', sig: 'binary_steps(s)', one: true, forbid: ['int'],
    sol: c`def binary_steps(s):
    steps = carry = 0
    for ch in reversed(s[1:]):
        bit = (ch == "1") + carry
        if bit == 1:
            steps, carry = steps + 2, 1            # odd: + 1, then / 2
        else:
            steps, carry = steps + 1, bit // 2
    return steps + carry`, ref: c`def binary_steps(s):
    n = 0
    for ch in s:
        n = 2 * n + (ch == "1")
    k = 0
    while n > 1:
        n = n // 2 if n % 2 == 0 else n + 1
        k += 1
    return k`, gen: 'bin(R.randint(1, 5000))[2:]', ex: ['binary_steps(\'1000110111100\') == 18', 'binary_steps(\'1000000010100\') == 22'] }),
  fn({ en: 'Fewest Fibonacci numbers (repeats allowed) with the sum k ≥ 1? Greedy works here: always take the largest.', hi: 'Jod k ≥ 1 wale kam se kam Fibonacci numbers (repeat allowed)? Yahan greedy chalta hai: hamesha sabse bada lo.', sig: 'fibonacci_parts(k)', one: true,
    sol: c`def fibonacci_parts(k):
    a, b = 1, 1
    while b <= k:
        a, b = b, a + b
    count = 0
    while k:
        if a <= k:
            k -= a
            count += 1
        a, b = b - a, a
    return count`, ref: c`def fibonacci_parts(k):
    f = [1, 2]
    while f[-1] < k:
        f.append(f[-1] + f[-2])
    d = [0] + [99] * k
    for s in range(1, k + 1):
        d[s] = 1 + min(d[s - x] for x in f if x <= s)
    return d[k]`, gen: 'R.randint(1, 300)', ex: ['fibonacci_parts(300) == 5', 'fibonacci_parts(293) == 3'] }),
  fn({ en: 'Return the k-th smallest divisor of n, or −1. O(√n).', hi: 'n ka k-va sabse chhota divisor ya −1 return karo. O(√n).', sig: 'kth_factor(n, k)',
    sol: c`def kth_factor(n, k):
    small, large, d = [], [], 1
    while d * d <= n:
        if n % d == 0:
            small.append(d)
            if d * d != n:
                large.append(n // d)
        d += 1
    every = small + large[::-1]
    return every[k - 1] if k <= len(every) else -1`, ref: c`def kth_factor(n, k):
    f = [d for d in range(1, n + 1) if n % d == 0]
    return f[k - 1] if k <= len(f) else -1`, gen: '(R.randint(1, 300), R.randint(1, 9))', ex: ['kth_factor(219, 4) == 219', 'kth_factor(223, 2) == 223'] }),
  fn({ en: 'A plank of length n; ants at `left` walk left, at `right` walk right, 1 unit per second; two that meet turn round. When does the last ant fall off? (Two that meet might as well walk through each other.)', hi: 'n length ka takhta; `left` wali cheentiyan baayen, `right` wali daayen, 1 unit per second; do milein to mud jaati hain. Aakhri kab girti hai? (Milne par maan lo ek doosre ke aar-paar nikal gayi.)', sig: 'last_ant(n, left, right)',
    sol: c`def last_ant(n, left, right):
    return max(left + [n - x for x in right])`, gen: '(lambda n, q: (n, [x for x in q if x % 2], [x for x in q if x % 2 == 0]))(20, R.sample(range(21), R.randint(1, 8)))', ex: ['last_ant(20, [5, 13, 15], [18, 0, 14, 12, 20]) == 20', 'last_ant(20, [17, 7], [14, 20, 8]) == 17'] }),
  fn({ en: 'Change at most three numbers to anything. Return the smallest possible (max − min).', hi: 'Zyada se zyada teen numbers kuch bhi mein badlo. Sabse chhota (max − min) return karo.', sig: 'three_changes(nums)', one: true,
    sol: c`def three_changes(nums):
    a, n = sorted(nums), len(nums)
    if n <= 4:
        return 0
    return min(a[n - 4 + k] - a[k] for k in range(4))        # k smallest and 3 - k largest are changed`, ref: c`def three_changes(nums):
    from itertools import combinations
    n = len(nums)
    if n <= 3:
        return 0
    return min(max(q) - min(q) for q in combinations(nums, n - 3))`, gen: 'rand_list(R, R.randint(1, 9), 0, 30)', ex: ['three_changes([21, 12, 30, 27, 21, 29, 14, 17, 10]) == 11', 'three_changes([5, 21, 4, 16, 18, 13, 7]) == 8'] }),
  fn({ en: '`full` bottles; `k` empty ones can be exchanged for a full one. How many can you drink?', hi: '`full` bottles; `k` khaali ke badle ek bhari. Kitni pi sakte ho?', sig: 'drink_all(full, k)',
    sol: c`def drink_all(full, k):
    total, empty = full, full
    while empty >= k:
        new, empty = divmod(empty, k)
        total += new
        empty += new
    return total`, ref: c`def drink_all(full, k):
    return full + (full - 1) // (k - 1)`, gen: '(R.randint(1, 100), R.randint(2, 9))', ex: ['drink_all(100, 8) == 114', 'drink_all(100, 2) == 199'] }),
  fn({ en: 'On Monday you save 1, on Tuesday 2, … Sunday 7; the next Monday 2, … always one more than the Monday before. The total after n days, by a formula or a loop over weeks.', hi: 'Monday 1, Tuesday 2, … Sunday 7 bachate ho; agla Monday 2, … hamesha pichhle Monday se ek zyada. n din baad kul, formula ya weeks ke loop se.', sig: 'saved_money(n)', one: true,
    sol: c`def saved_money(n):
    weeks, days = divmod(n, 7)
    total = 28 * weeks + 7 * weeks * (weeks - 1) // 2       # full weeks: 28, 35, 42, …
    return total + days * weeks + days * (days + 1) // 2`, ref: c`def saved_money(n):
    return sum(d // 7 + d % 7 + 1 for d in range(n))`, gen: 'R.randint(1, 200)', ex: ['saved_money(171) == 2682', 'saved_money(132) == 1704'] }),
  fn({ en: 'Is n a sum of **different** powers of three? Look at n in base 3.', hi: 'Kya n, three ki **alag** powers ka jod hai? n ko base 3 mein dekho.', sig: 'threes_sum(n)', one: true,
    sol: c`def threes_sum(n):
    while n:
        n, digit = divmod(n, 3)
        if digit == 2:
            return False
    return True`, ref: c`def threes_sum(n):
    s = {0}
    for k in range(9):
        s |= {x + 3 ** k for x in s}
    return n in s`, gen: 'R.randint(1, 3000)', ex: ['threes_sum(1492) is False', 'threes_sum(2308) is True'] }),

  h('Simulation', 'Simulation'),
  fn({ en: 'Eight cells, 0 or 1. The next day a cell is 1 exactly if its two neighbours are equal; the two outer cells become 0. The state after n days (n up to 10⁹)?', hi: 'Aath cells, 0 ya 1. Agle din cell 1 theek tab jab uske dono padosi barabar hon; dono kinaare 0. n din (10⁹ tak) baad state?', sig: 'cells_after(cells, n)',
    sol: c`def cells_after(cells, n):
    seen, day = {}, 0
    cells = tuple(cells)
    while day < n:
        if cells in seen:
            n = day + (n - day) % (day - seen[cells])        # skip the full circles
            seen = {}
            if day == n:
                break
        seen[cells] = day
        cells = (0,) + tuple(int(cells[i - 1] == cells[i + 1]) for i in range(1, 7)) + (0,)
        day += 1
    return list(cells)`, ref: c`def cells_after(cells, n):
    if n > 2000:
        n = (n - 1) % 14 + 1
    for _ in range(n):
        cells = [0] + [int(cells[i - 1] == cells[i + 1]) for i in range(1, 7)] + [0]
    return cells`, gen: '(rand_list(R, 8, 0, 1), R.choice([R.randint(0, 40), 10 ** 9 - R.randint(0, 30)]))', ex: ['cells_after([0, 1, 0, 1, 1, 0, 1, 1], 1) == [0, 1, 1, 0, 0, 1, 0, 0]', 'cells_after([1, 0, 1, 0, 1, 1, 0, 0], 3) == [0, 0, 1, 0, 0, 0, 0, 0]'] }),
  fn({ en: '8 × 8 board (strings): one `R`, bishops `B`, pawns `p`, `.` empty. How many pawns can the rook take in one move (no jumping)?', hi: '8 × 8 board (strings): ek `R`, bishops `B`, pawns `p`, `.` khaali. Rook ek move mein kitne pawns maar sakta hai (koodna nahi)?', sig: 'rook_hits(board)', one: true,
    sol: c`def rook_hits(board):
    i, j = next((i, j) for i in range(8) for j in range(8) if board[i][j] == "R")
    hits = 0
    for a, b in ((1, 0), (-1, 0), (0, 1), (0, -1)):
        x, y = i + a, j + b
        while 0 <= x < 8 and 0 <= y < 8 and board[x][y] == ".":
            x, y = x + a, y + b
        hits += 0 <= x < 8 and 0 <= y < 8 and board[x][y] == "p"
    return hits`, ref: c`def rook_hits(board):
    i = next(i for i in range(8) if "R" in board[i])
    j = board[i].index("R")
    return sum(("" .join(line).replace(".", "")).count(k) for line in (board[i], [r[j] for r in board]) for k in ("pR", "Rp"))`, gen: '(lambda k: ["".join("R" if 8 * i + j == k else R.choice("....pB") for j in range(8)) for i in range(8)])(R.randrange(64))', ex: ['rook_hits([\'........\', \'...Bp...\', \'..p.BpBB\', \'...B..p.\', \'BB.B..p.\', \'B..RB...\', \'..pp....\', \'.p...B..\']) == 1', 'rook_hits([\'B.pp..pp\', \'B..Bp...\', \'ppp.BpR.\', \'.B.....p\', \'.B.p....\', \'......p.\', \'.B.B.Bp.\', \'..BBp.pB\']) == 3'] }),
  fn({ en: 'Commands G (one step), L, R (turn), repeated for ever. Does the robot stay within some circle?', hi: 'Commands G (ek kadam), L, R (mudo), hamesha dohraye. Kya robot kisi circle ke andar rehta hai?', sig: 'stays_near(commands)', one: true,
    sol: c`def stays_near(commands):
    x, y, a, b = 0, 0, 0, 1
    for ch in commands:
        if ch == "G":
            x, y = x + a, y + b
        elif ch == "L":
            a, b = -b, a
        else:
            a, b = b, -a
    return (x, y) == (0, 0) or (a, b) != (0, 1)        # turned: after 4 rounds it is back`, ref: c`def stays_near(commands):
    x, y, a, b = 0, 0, 0, 1
    for ch in commands * 40:
        if ch == "G":
            x, y = x + a, y + b
        elif ch == "L":
            a, b = -b, a
        else:
            a, b = b, -a
    return abs(x) + abs(y) == 0`, gen: 'rand_str(R, R.randint(1, 8), "GGLR")', ex: ['stays_near(\'LGGLLRLL\') is False', 'stays_near(\'GGRRRLGR\') is True'] }),
  fn({ en: 'Return the sorted list of the queens `[x, y]` that directly attack the king (row, column, diagonal; the nearest in each direction).', hi: 'Raja par seedha hamla karne wali queens `[x, y]` (row, column, diagonal; har direction mein sabse paas) sorted return karo.', sig: 'attacking_queens(queens, king)',
    sol: c`def attacking_queens(queens, king):
    spots, out = {tuple(q) for q in queens}, []
    for a in (-1, 0, 1):
        for b in (-1, 0, 1):
            x, y = king[0] + a, king[1] + b
            while (a or b) and 0 <= x < 8 and 0 <= y < 8:
                if (x, y) in spots:
                    out.append([x, y])
                    break
                x, y = x + a, y + b
    return sorted(out)`, gen: '(lambda q: ([[k // 8, k % 8] for k in q[1:]], [q[0] // 8, q[0] % 8]))(R.sample(range(64), R.randint(2, 20)))', ex: ['attacking_queens([[0, 0], [6, 7], [7, 7], [7, 3]], [2, 7]) == [[6, 7]]', 'attacking_queens([[7, 5], [3, 2]], [2, 7]) == []'] }),
  fn({ en: 'Lamp `order[k]` is switched on at step k + 1. How often are after a step exactly the lamps 1 … (number of steps) on?', hi: 'Lamp `order[k]` step k + 1 par jalta hai. Kitni baar step ke baad theek lamps 1 … (steps ki ginti) jale hote hain?', sig: 'aligned_times(order)', one: true,
    sol: c`def aligned_times(order):
    top = count = 0
    for k, lamp in enumerate(order, 1):
        top = max(top, lamp)
        count += top == k
    return count`, ref: c`def aligned_times(order):
    return sum(sorted(order[:k]) == list(range(1, k + 1)) for k in range(1, len(order) + 1))`, gen: '(lambda n: R.sample(range(1, n + 1), n))(R.randint(1, 8))', ex: ['aligned_times([8, 7, 2, 5, 1, 6, 3, 4]) == 1', 'aligned_times([3, 2, 4, 1, 8, 6, 7, 5]) == 2'] }),
  fn({ en: 'n rows of 10 seats (aisles after 3 and 7). A family of 4 sits in one row on the seats 2–5, 6–9 or 4–7. `reserved`: `[row, seat]`. Return the largest number of families. n up to 10⁹: only rows with reservations are interesting.', hi: '10 seats ki n rows (3 aur 7 ke baad raasta). 4 ki family ek row mein 2–5, 6–9 ya 4–7 par. `reserved`: `[row, seat]`. Zyada se zyada families return karo. n 10⁹ tak: sirf reservations wali rows dekho.', sig: 'cinema_families(n, reserved)',
    sol: c`def cinema_families(n, reserved):
    taken = {}
    for row, seat in reserved:
        taken.setdefault(row, set()).add(seat)
    total = 2 * (n - len(taken))
    for seats in taken.values():
        left, right = not seats & {2, 3, 4, 5}, not seats & {6, 7, 8, 9}
        total += left + right or int(not seats & {4, 5, 6, 7})
    return total`, gen: '(lambda n: (n, [[R.randint(1, n), R.randint(1, 10)] for _ in range(R.randint(1, 10))]))(R.randint(1, 5))', ex: ['cinema_families(5, [[2, 7], [2, 10], [3, 5], [5, 9], [1, 7]]) == 6', 'cinema_families(2, [[2, 7], [1, 9], [1, 7]]) == 2'] }),
  fn({ en: 'A round track with sectors 1 … n. The run goes from `stops[0]` to `stops[1]` to … always forwards. Return the sorted list of the sectors visited most often (start and every stop count as visits once).', hi: 'Sectors 1 … n ka gol track. Daud `stops[0]` se `stops[1]` se … hamesha aage. Sabse zyada baar dekhe gaye sectors sorted return karo (shuruaat aur har stop ek visit).', sig: 'busy_sectors(n, stops)',
    sol: c`def busy_sectors(n, stops):
    a, b = stops[0], stops[-1]                 # full rounds count for all sectors alike
    if a <= b:
        return list(range(a, b + 1))
    return list(range(1, b + 1)) + list(range(a, n + 1))`, ref: c`def busy_sectors(n, stops):
    c = [0] * (n + 1)
    x = stops[0]
    c[x] = 1
    for s in stops[1:]:
        while True:
            x = x % n + 1
            c[x] += 1
            if x == s:
                break
    return [i for i in range(1, n + 1) if c[i] == max(c)]`, gen: '(lambda n: (n, (lambda q: [q[0]] + [y for x, y in zip(q, q[1:]) if x != y])(rand_list(R, R.randint(2, 6), 1, n))))(R.randint(2, 8))', ex: ['busy_sectors(8, [5, 2, 6, 4]) == [1, 2, 3, 4, 5, 6, 7, 8]', 'busy_sectors(6, [2, 1]) == [1, 2, 3, 4, 5, 6]'] }),
  fn({ en: '`names[i]` used the key at `times[i]` ("HH:MM", one day). Return the sorted list of people who used it at least three times within one hour (60 minutes included).', hi: '`names[i]` ne `times[i]` ("HH:MM", ek din) par key use ki. Ek ghante (60 minute shaamil) mein kam se kam teen baar use karne wale log sorted return karo.', sig: 'key_alert(names, times)',
    sol: c`def key_alert(names, times):
    uses = {}
    for name, t in zip(names, times):
        uses.setdefault(name, []).append(int(t[:2]) * 60 + int(t[3:]))
    out = []
    for name, row in uses.items():
        row.sort()
        if any(b - a <= 60 for a, b in zip(row, row[2:])):
            out.append(name)
    return sorted(out)`, gen: '(lambda n: ([R.choice(["ann", "bob", "cid"]) for _ in range(n)], [f"{R.randint(9, 11):02}:{R.randint(0, 59):02}" for _ in range(n)]))(R.randint(1, 10))', ex: ['key_alert([\'bob\', \'bob\', \'bob\'], [\'10:54\', \'10:05\', \'10:25\']) == [\'bob\']', 'key_alert([\'cid\'], [\'10:24\']) == []'] }),
  fn({ en: 'A round code. k > 0: replace each number by the sum of the next k; k < 0: by the sum of the |k| before; k = 0: by 0. All at the same time.', hi: 'Gol code. k > 0: har number ko agle k ke jod se badlo; k < 0: pichhle |k| ke jod se; k = 0: 0 se. Sab ek saath.', sig: 'defuse(code, k)',
    sol: c`def defuse(code, k):
    n = len(code)
    if k == 0:
        return [0] * n
    steps = range(1, k + 1) if k > 0 else range(k, 0)
    return [sum(code[(i + d) % n] for d in steps) for i in range(n)]`, gen: '(lambda a: (a, R.randint(1 - len(a), len(a) - 1)))(rand_list(R, R.randint(1, 8), 1, 20))', ex: ['defuse([18, 8, 5, 4, 16, 11], -1) == [11, 18, 8, 5, 4, 16]', 'defuse([12, 9, 8], -2) == [17, 20, 21]'] }),
  fn({ en: 'One cook; customers `[arrival, minutes]` sorted by arrival, served in order. Return the average waiting time (from arrival until the food is ready).', hi: 'Ek cook; customers `[arrival, minutes]` arrival se sorted, kram mein. Average intezaar (arrival se khana ready hone tak) return karo.', sig: 'average_wait(customers)', one: true, mode: 'float',
    sol: c`def average_wait(customers):
    free = total = 0
    for arrival, minutes in customers:
        free = max(free, arrival) + minutes
        total += free - arrival
    return total / len(customers)`, gen: '(lambda t: [[x, R.randint(1, 9)] for x in sorted(t)])(rand_list(R, R.randint(1, 8), 1, 30))', cases: '[[[3, 5], [5, 4], [11, 7], [13, 3], [30, 4]], [[2, 5], [2, 7], [4, 6]]]' }),
  fn({ en: 'Box with diagonal boards: 1 leads a ball to the right, −1 to the left. A ball is dropped into each column. Return the column where it comes out, or −1 if it gets stuck (V shape or wall).', hi: 'Tirchhe takhton wala box: 1 ball ko daayen, −1 baayen bhejta hai. Har column mein ek ball. Kis column se nikalti hai, ya phans jaaye (V shape ya deewar) to −1, return karo.', sig: 'ball_exits(grid)', one: true,
    sol: c`def ball_exits(grid):
    m = len(grid[0])

    def drop(j):
        for row in grid:
            k = j + row[j]
            if not 0 <= k < m or row[k] != row[j]:
                return -1
            j = k
        return j

    return [drop(j) for j in range(m)]`, gen: '(lambda n, m: [[R.choice([1, 1, -1]) for _ in range(m)] for _ in range(n)])(R.randint(1, 4), R.randint(1, 6))', ex: ['ball_exits([[-1, 1, -1, 1, 1, -1]]) == [-1, -1, -1, 4, -1, -1]', 'ball_exits([[1], [1], [-1], [-1]]) == [-1]'] }),
  fn({ en: 'All pairs of neighbours of a list of different numbers, in any order. Return the list (forwards or backwards).', hi: 'Alag numbers ki list ke saare padosi pairs, kisi bhi kram mein. List return karo (seedhi ya ulti).', sig: 'rebuild_list(pairs)', one: true, mode: 'lambda g, w, a: len(g) == len(a[0]) + 1 and sorted(sorted(x) for x in zip(g, g[1:])) == sorted(sorted(x) for x in a[0])',
    sol: c`def rebuild_list(pairs):
    near = {}
    for a, b in pairs:
        near.setdefault(a, []).append(b)
        near.setdefault(b, []).append(a)
    x = next(v for v, row in near.items() if len(row) == 1)       # an end
    out, before = [x], None
    while len(out) < len(near):
        x, before = next(y for y in near[x] if y != before), x
        out.append(x)
    return out`, gen: '(lambda q: [list(R.sample(p, 2)) for p in R.sample(list(zip(q, q[1:])), len(q) - 1)])(R.sample(range(-20, 20), R.randint(2, 8)))', cases: '[[[1, -11], [6, -11], [1, -17]], [[17, 8], [2, 8]]]' }),
  cls({ name: 'PaintedTable', en: '`PaintedTable(grid)` holds a table. `update(r1, c1, r2, c2, x)` sets the whole rectangle to x; `value(r, c)` reads a cell. Make `update` O(1): only remember the updates and look at them backwards.', hi: '`PaintedTable(grid)` ek table rakhta hai. `update(r1, c1, r2, c2, x)` poore rectangle ko x karta hai; `value(r, c)` cell padhta hai. `update` O(1) banao: bas updates yaad rakho aur ulta dekho.',
    starter: c`class PaintedTable:
    def __init__(self, grid):
        pass

    def update(self, r1, c1, r2, c2, x):
        pass

    def value(self, r, c):
        pass
`,
    sol: c`class PaintedTable:
    def __init__(self, grid):
        self._grid, self._changes = grid, []

    def update(self, r1, c1, r2, c2, x):
        self._changes.append((r1, c1, r2, c2, x))

    def value(self, r, c):
        for r1, c1, r2, c2, x in reversed(self._changes):
            if r1 <= r <= r2 and c1 <= c <= c2:
                return x
        return self._grid[r][c]`,
    ops: '[[([[3, 1, 2], [0, 8, 5], [9, 8, 8]],), (\'value\', 1, 0), (\'value\', 2, 0), (\'value\', 1, 0), (\'value\', 0, 0), (\'update\', 1, 0, 1, 2, 95), (\'update\', 1, 0, 2, 1, 31), (\'value\', 2, 1), (\'update\', 1, 1, 1, 1, 59), (\'update\', 1, 2, 1, 2, 56), (\'value\', 0, 2), (\'value\', 0, 1), (\'update\', 0, 0, 0, 1, 84), (\'update\', 1, 1, 1, 2, 20), (\'update\', 1, 2, 1, 2, 16)]]', gen: '(lambda n, m: [([rand_list(R, m, 0, 9) for _ in range(n)],)] + [(lambda a, b: ("update", a[0], b[0], a[1], b[1], R.randint(10, 99)))(sorted([R.randrange(n), R.randrange(n)]), sorted([R.randrange(m), R.randrange(m)])) if R.random() < .4 else ("value", R.randrange(n), R.randrange(m)) for _ in range(14)])(R.randint(1, 4), R.randint(1, 4))' }),
);
