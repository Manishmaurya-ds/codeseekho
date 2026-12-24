// DSA › Dynamic programming › 12. Digit DP. Original lesson for CodeSeekho.
import { c, p, h, tip, warn, ex, quiz, mcq, out, fn, prog, lesson } from '../kit.js';

export default lesson('dp-digit', 'Counting numbers: digit DP', 'Numbers ginna: digit DP',
  p(`How many numbers from 1 to 1 000 000 000 000 000 000 have no digit 4? A loop would take thirty years. But the **digits** are only 19! We build the numbers digit by digit, from left to right, and count how many ways there are.

The only difficulty is the limit N. Take N = 5 3 7:

- Put a **smaller** digit than 5 in front, e.g. 2: then the rest is **free**, each digit may be 0 … 9.
- Put exactly the 5: then the next digit may be at most 3. We are **tight**: until now everything equals N.

So there are just two situations. The state: (place, tight or free, *what I must remember about the digits so far*). The last part depends on the question: the digit sum, the last digit, the remainder modulo k, the set of used digits.`,
    `1 se 1 000 000 000 000 000 000 tak kitne numbers mein digit 4 nahi? Loop tees saal lega. Par **digits** sirf 19 hain! Hum numbers digit by digit, baayen se daayen banate hain, aur tareeke ginte hain.

Mushkil sirf limit N hai. N = 5 3 7 lo:

- Aage 5 se **chhota** digit rakho, jaise 2: baaki **free**, har digit 0 … 9.
- Theek 5 rakho: agla digit zyada se zyada 3. Hum **tight** hain: ab tak sab N ke barabar.

To bas do haalatein. State: (jagah, tight ya free, *ab tak ke digits ke baare mein kya yaad rakhna hai*). Aakhri hissa sawaal par depend karta hai: digit sum, aakhri digit, k se remainder, use hue digits ka set.`),
  h('The template', 'Template'),
  ex('Numbers with a given digit sum', 'Diye hue digit sum wale numbers', c`from functools import lru_cache

def count_sum(n, s):
    """How many numbers 0 … n have the digit sum s?"""
    digits = list(map(int, str(n)))

    @lru_cache(None)
    def go(i, tight, left):                # place i, left: digit sum still missing
        if left < 0:
            return 0
        if i == len(digits):
            return int(left == 0)
        top = digits[i] if tight else 9
        return sum(go(i + 1, tight and d == top, left - d) for d in range(top + 1))

    answer = go(0, True, s)
    print("calls:", go.cache_info().misses)
    return answer

print(count_sum(537, 5))
print(sum(sum(map(int, str(x))) == 5 for x in range(538)))
print(count_sum(10 ** 18, 40))`,
    `- \`tight and d == top\`: we stay tight only if we were tight **and** take the largest allowed digit.
- Leading zeros don't disturb the digit sum, so 007 simply stands for 7.
- 10¹⁸ numbers, but fewer than 1000 calls.`,
    `- \`tight and d == top\`: tight tabhi rehte hain jab pehle tight the **aur** sabse bada allowed digit lein.
- Aage ke zeros digit sum nahi badalte, to 007 bas 7 hai.
- 10¹⁸ numbers, par 1000 se kam calls.`),
  h('From a to b, and leading zeros', 'a se b tak, aur aage ke zeros'),
  p(`**A range:** count(a … b) = count(0 … b) − count(0 … a − 1). So a function for "0 … n" is enough.

**Leading zeros:** sometimes they matter! "All digits different": 007 has two zeros, but it means 7, which is fine. Then a second flag \`started\` helps: as long as only zeros came, nothing has been written yet.

**The same without recursion:** a dictionary from state to number of ways, one step per digit. This is often shorter, and for very long numbers (N with 10 000 digits) there is no recursion limit.`,
    `**Range:** count(a … b) = count(0 … b) − count(0 … a − 1). To "0 … n" ka function kaafi hai.

**Aage ke zeros:** kabhi matter karte hain! "Saare digits alag": 007 mein do zeros hain, par matlab 7 hai, jo theek hai. Tab doosra flag \`started\` madad karta hai: jab tak sirf zeros aaye, kuch likha hi nahi.

**Bina recursion:** state se tareekon ki ginti ka dictionary, har digit ek step. Aksar chhota code, aur bahut lambe numbers (10 000 digits wala N) par recursion limit nahi.`),
  ex('Never two equal digits side by side', 'Kabhi do barabar digits saath nahi', c`def no_twins(n):
    """Numbers 1 … n without two equal neighbouring digits"""
    ways = {(True, None): 1}                       # (tight, last digit); None: nothing written yet
    for x in map(int, str(n)):
        new = {}
        for (tight, last), w in ways.items():
            for d in range((x if tight else 9) + 1):
                if d == last:
                    continue
                state = (tight and d == x, None if last is None and d == 0 else d)
                new[state] = new.get(state, 0) + w
        ways = new
    return sum(w for (tight, last), w in ways.items() if last is not None)

print(no_twins(100), no_twins(1000), no_twins(10 ** 15))
print(sum(all(a != b for a, b in zip(str(x), str(x)[1:])) for x in range(1, 1001)))`,
    `- The state "nothing written yet" is \`last = None\`: a leading 0 keeps it, any other digit ends it.
- 100 has two zeros next to each other, 1000 as well: they are not counted.`,
    `- "Abhi kuch nahi likha" state \`last = None\` hai: aage ka 0 use rakhta hai, koi aur digit khatam karta hai.
- 100 mein do zeros saath hain, 1000 mein bhi: wo nahi gine jaate.`),
  tip(`Always check a digit DP against a simple loop for all n up to 2000. Mistakes hide at the limit itself (is n counted?) and at 0.`,
    `Digit DP ko hamesha 2000 tak ke saare n par simple loop se check karo. Galtiyan limit par (n gina?) aur 0 par chhupti hain.`),
  quiz(
    mcq('N = 537. The first digit is 5, the second 1. How many digits are allowed in the third place?', 'N = 537. Pehla digit 5, doosra 1. Teesri jagah kitne digits allowed?', ['10', '8', '7', '3'], 0, '51_ is already smaller than 53_, so the rest is free.', '51_ pehle hi 53_ se chhota, to baaki free.'),
    mcq('count(n) counts in 0 … n. How many are there from a to b?', 'count(n), 0 … n mein ginta hai. a se b tak kitne?', ['count(b) − count(a − 1)', 'count(b) − count(a)', 'count(b − a)', 'count(b) − count(a + 1)'], 0, 'a itself must stay in.', 'a khud rehna chahiye.'),
    mcq('Which task needs the flag "started"?', 'Kis task mein "started" flag chahiye?', [['All digits different', 'Saare digits alag'], ['Digit sum equal to s', 'Digit sum s'], ['No digit 4', 'Digit 4 nahi']], 0, 'Leading zeros must not count as used zeros.', 'Aage ke zeros use hue zeros nahi ginne chahiye.'),
  ),

  h('Practice: the template', 'Practice: template'),
  fn({ en: 'Count the numbers from a to b (0 ≤ a ≤ b ≤ 10¹⁸) with the digit sum s.', hi: 'a se b (0 ≤ a ≤ b ≤ 10¹⁸) tak digit sum s wale numbers gino.', sig: 'digit_sum_between(a, b, s)',
    sol: c`from functools import lru_cache

def digit_sum_between(a, b, s):
    def upto(n):
        if n < 0:
            return 0
        digits = list(map(int, str(n)))

        @lru_cache(None)
        def go(i, tight, left):
            if left < 0:
                return 0
            if i == len(digits):
                return int(left == 0)
            top = digits[i] if tight else 9
            return sum(go(i + 1, tight and d == top, left - d) for d in range(top + 1))

        return go(0, True, s)

    return upto(b) - upto(a - 1)`, ref: c`def digit_sum_between(a, b, s):
    if b < 5000:
        return sum(sum(map(int, str(x))) == s for x in range(a, b + 1))
    def up(n):
        t, w = [0] * 200, 0
        for x in map(int, str(n)):
            u = [0] * 200
            for q in range(190):
                if t[q]:
                    for d in range(10):
                        u[q + d] += t[q]
            for d in range(x):
                u[w + d] += 1
            t, w = u, w + x
        t[w] += 1
        return t[s]
    return up(b) - (up(a - 1) if a else 0)`, gen: '(lambda a, b: (min(a, b), max(a, b), R.randint(0, 25)))(*(R.randint(0, 3000), R.randint(0, 3000)) if R.random() < .6 else (R.randint(0, 10 ** 15), R.randint(0, 10 ** 15)))', ex: ['digit_sum_between(0, 20, 2) == 3', 'digit_sum_between(10, 11, 1) == 1'] }),
  fn({ en: 'Digit sum a multiple of d: `text` is a number n with up to 10 000 digits. Count the numbers 1 … n whose digit sum is divisible by d (≤ 100), mod 10⁹ + 7. No recursion.', hi: 'Digit sum d ka multiple: `text` 10 000 digits tak ka number n. 1 … n mein d (≤ 100) se divide hone wale digit sum ke numbers mod 10⁹ + 7 gino. Recursion nahi.', sig: 'sum_divisible(text, d)',
    sol: c`def sum_divisible(text, d):
    MOD = 10 ** 9 + 7
    free, tight = [0] * d, 0                         # free[r]: ways with remainder r; tight: remainder of n's own digits
    for x in map(int, text):
        new = [0] * d
        for r, w in enumerate(free):
            if w:
                for q in range(10):
                    new[(r + q) % d] += w
        for q in range(x):
            new[(tight + q) % d] += 1
        free, tight = [w % MOD for w in new], (tight + x) % d
    return (free[0] + (tight == 0) - 1) % MOD        # without 0`, ref: c`def sum_divisible(text, d):
    return sum(sum(map(int, str(x))) % d == 0 for x in range(1, int(text) + 1)) % (10 ** 9 + 7)`, gen: '(str(R.randint(1, 5000)), R.randint(1, 12))', big: '("9" * 400, 7)', ex: ['sum_divisible("30", 4) == 6', 'sum_divisible("9", 3) == 3'] }),
  fn({ en: 'How often is the digit 1 written when you write all numbers 1 … n? Count place by place, or by digit DP with the number of ones so far.', hi: '1 … n saare numbers likho to digit 1 kitni baar likha jaata hai? Jagah by jagah gino, ya ab tak ke ones ki ginti wale digit DP se.', sig: 'ones_written(n)', one: true,
    sol: c`def ones_written(n):
    total, place = 0, 1
    while place <= n:
        high, rest = divmod(n, place * 10)
        total += high * place + min(max(rest - place + 1, 0), place)
        place *= 10
    return total`, ref: c`def ones_written(n):
    from functools import lru_cache
    D = list(map(int, str(n)))
    @lru_cache(None)
    def go(i, t, k):
        if i == len(D):
            return k
        top = D[i] if t else 9
        return sum(go(i + 1, t and d == top, k + (d == 1)) for d in range(top + 1))
    return go(0, True, 0)`, gen: 'R.choice([R.randint(0, 3000), R.randint(0, 10 ** 9)])', ex: ['ones_written(612297146) == 591746329', 'ones_written(297304533) == 338452414'] }),
  fn({ en: 'How often does the digit d (0 … 9) occur in the numbers from `low` ≥ 1 to `high`? Careful with leading zeros for d = 0.', hi: '`low` ≥ 1 se `high` tak ke numbers mein digit d (0 … 9) kitni baar aata hai? d = 0 par aage ke zeros ka dhyaan.', sig: 'digit_occurrences(d, low, high)',
    sol: c`from functools import lru_cache

def digit_occurrences(d, low, high):
    def upto(n):
        digits = list(map(int, str(n)))

        @lru_cache(None)
        def go(i, tight, started, k):
            if i == len(digits):
                return k
            top = digits[i] if tight else 9
            total = 0
            for x in range(top + 1):
                now = started or x > 0
                total += go(i + 1, tight and x == top, now, k + (now and x == d))
            return total

        return go(0, True, False, 0)

    return upto(high) - upto(low - 1)`, ref: c`def digit_occurrences(d, low, high):
    return sum(str(x).count(str(d)) for x in range(low, high + 1))`, gen: '(lambda a, b: (R.randint(0, 9), min(a, b), max(a, b)))(R.randint(1, 2500), R.randint(1, 2500))', ex: ['digit_occurrences(1, 1216, 2488) == 1135', 'digit_occurrences(2, 1243, 2089) == 311'] }),
  prog({ en: '**The sum of all digits.** Every line holds two numbers a b (0 ≤ a ≤ b ≤ 10¹⁵); the line `-1 -1` ends the input. For each line print the sum of the digits of all numbers from a to b.', hi: '**Saare digits ka jod.** Har line mein do numbers a b (0 ≤ a ≤ b ≤ 10¹⁵); line `-1 -1` input khatam karti hai. Har line ke liye a se b tak ke saare numbers ke digits ka jod print karo.',
    sol: c`def upto(n):
    total, place = 0, 1
    while place <= n:
        high, rest = divmod(n, place * 10)
        digit, low = divmod(rest, place)
        total += high * 45 * place                       # full rounds 0 … 9
        total += digit * (digit - 1) // 2 * place        # the smaller digits of the last round
        total += digit * (low + 1)
        place *= 10
    return total

while True:
    a, b = map(int, input().split())
    if a == -1:
        break
    print(upto(b) - (upto(a - 1) if a else 0))`, inputs: ['5 23\n340 1200\n-1 -1', '0 0\n-1 -1'], gen: '"".join(f"{min(a, b)} {max(a, b)}\\n" for a, b in [(R.randint(0, 2000), R.randint(0, 2000)) for _ in range(R.randint(1, 3))]) + "-1 -1"' }),

  h('Practice: allowed digits', 'Practice: allowed digits'),
  fn({ en: '`digits`: sorted different characters from 1 … 9, each may be used as often as you like. How many numbers ≤ n (≥ 1) can you write?', hi: '`digits`: 1 … 9 ke sorted alag characters, har ek jitni baar chaho. n tak ke (≥ 1) kitne numbers likh sakte ho?', sig: 'writable_numbers(digits, n)',
    sol: c`def writable_numbers(digits, n):
    text, k = str(n), len(digits)
    total = sum(k ** size for size in range(1, len(text)))          # shorter numbers: everything is allowed
    for i, ch in enumerate(text):
        total += sum(d < ch for d in digits) * k ** (len(text) - i - 1)
        if ch not in digits:
            return total                                              # no longer tight
    return total + 1                                                  # n itself`, ref: c`def writable_numbers(digits, n):
    return sum(set(str(x)) <= set(digits) for x in range(1, n + 1))`, gen: '(sorted(R.sample("123456789", R.randint(1, 6))), R.randint(1, 5000))', ex: ['writable_numbers([\'1\', \'3\', \'5\', \'7\', \'8\', \'9\'], 1381) == 319', 'writable_numbers([\'3\', \'5\', \'6\', \'8\'], 85) == 18'] }),
  fn({ en: 'Rotate each digit by 180°: 0, 1, 8 stay, 2 ↔ 5, 6 ↔ 9; 3, 4, 7 become nonsense. Count the numbers 1 … n that become a valid **different** number. n up to 10¹⁵.', hi: 'Har digit 180° ghumao: 0, 1, 8 wahi, 2 ↔ 5, 6 ↔ 9; 3, 4, 7 bekaar. 1 … n ke wo numbers gino jo valid **alag** number bante hain. n 10¹⁵ tak.', sig: 'good_rotations(n)', one: true,
    sol: c`def good_rotations(n):
    def with_digits(allowed):                       # numbers 0 … n that use only these digits
        text, total = str(n), 0
        for i, ch in enumerate(text):
            total += sum(d < ch for d in allowed) * len(allowed) ** (len(text) - i - 1)
            if ch not in allowed:
                return total
        return total + 1

    return with_digits("0125689") - with_digits("018")`, ref: c`def good_rotations(n):
    return sum(not set(str(x)) & set("347") and bool(set(str(x)) & set("2569")) for x in range(1, n + 1))`, gen: 'R.randint(1, 5000)', ex: ['good_rotations(3457) == 975', 'good_rotations(1157) == 376'] }),
  fn({ en: 'Rotate the **whole** number by 180° (the order of the digits is reversed too, 0 1 6 8 9 → 0 1 9 8 6). Count the numbers 1 … n that use only these digits and become a different number. (n ≤ 10⁶ here: generate them.)', hi: '**Poora** number 180° ghumao (digits ka kram bhi ulta, 0 1 6 8 9 → 0 1 9 8 6). 1 … n ke wo numbers gino jo sirf ye digits rakhein aur alag number ban jaayein. (Yahan n ≤ 10⁶: generate karo.)', sig: 'confusing_numbers(n)', one: true,
    sol: c`def confusing_numbers(n):
    turned = {0: 0, 1: 1, 6: 9, 8: 8, 9: 6}
    total, stack = 0, [(1, 1, 10), (6, 9, 10), (8, 8, 10), (9, 6, 10)]     # number, its rotation, next place
    while stack:
        x, r, place = stack.pop()
        if x > n:
            continue
        total += x != r
        for d, t in turned.items():
            stack.append((x * 10 + d, t * place + r, place * 10))           # a new last digit becomes the first one
    return total`, ref: c`def confusing_numbers(n):
    t = str.maketrans("01689", "01986")
    return sum(set(str(x)) <= set("01689") and int(str(x)[::-1].translate(t)) != x for x in range(1, n + 1))`, gen: 'R.randint(1, 9000)', ex: ['confusing_numbers(5092) == 226', 'confusing_numbers(1210) == 154'] }),
  prog({ en: '**The k-th number without a 4.** House numbers with a digit 4 are left out: 1, 2, 3, 5, …, 13, 15, …. Read k (up to 10¹⁵), print the k-th house number. Is that base 9 in disguise?', hi: '**Bina 4 wala k-va number.** Digit 4 wale ghar ke numbers chhode jaate hain: 1, 2, 3, 5, …, 13, 15, …. k (10¹⁵ tak) padho, k-va number print karo. Kya ye chhupa hua base 9 hai?',
    sol: c`k = int(input())
digits = []
while k:
    k, d = divmod(k, 9)
    digits.append("012356789"[d])
print("".join(reversed(digits)))`, inputs: ['4', '13', '1000000000'], gen: 'str(R.randint(1, 10 ** R.randint(1, 12)))' }),
  fn({ en: 'Count the numbers 0 … n whose **binary** form has no two 1s side by side. Digit DP in base 2; the free part is Fibonacci.', hi: '0 … n ke wo numbers gino jinke **binary** mein do 1 saath nahi. Base 2 ka digit DP; free hissa Fibonacci.', sig: 'no_double_ones(n)', one: true,
    sol: c`def no_double_ones(n):
    bits = bin(n)[2:]
    free = [1, 2]                                  # free[k]: bit strings of length k without 11
    while len(free) <= len(bits):
        free.append(free[-1] + free[-2])
    total, before = 0, "0"
    for i, b in enumerate(bits):
        if b == "1":
            total += free[len(bits) - i - 1]       # put a 0 here, the rest is free
            if before == "1":
                return total                       # n itself has 11 here
        before = b
    return total + 1`, ref: c`def no_double_ones(n):
    return sum("11" not in bin(x) for x in range(n + 1))`, gen: 'R.randint(0, 3000)', ex: ['no_double_ones(1423) == 233', 'no_double_ones(2484) == 322'] }),

  h('Practice: remember more', 'Practice: zyada yaad rakho'),
  fn({ en: 'Count the numbers 0 ≤ x < 10ᵏ with all digits different. No DP over the limit needed: choose the digits one by one.', hi: '0 ≤ x < 10ᵏ ke saare alag digits wale numbers gino. Limit ka DP nahi chahiye: digits ek-ek chuno.', sig: 'different_digits(k)', one: true,
    sol: c`def different_digits(k):
    total, ways = 1, 9                             # the number 0; one digit: 1 … 9
    for size in range(1, k + 1):
        total += ways
        ways *= 10 - size                          # 9, 9·9, 9·9·8, …
    return total`, ref: c`def different_digits(k):
    from itertools import permutations
    return 1 + sum(sum(q[0] != "0" for q in permutations("0123456789", s)) for s in range(1, k + 1))`, cases: '[0, 1, 2, 3, 4, 5]', ex: ['different_digits(2) == 91', 'different_digits(0) == 1'] }),
  fn({ en: 'Count the numbers 1 … n with all digits different, n up to 10⁹. Remember the set of used digits as a mask. (All the others: n minus this.)', hi: '1 … n (n 10⁹ tak) ke saare alag digits wale numbers gino. Use hue digits ka set mask mein yaad rakho. (Baaki sab: n minus ye.)', sig: 'special_numbers(n)', one: true,
    sol: c`from functools import lru_cache

def special_numbers(n):
    digits = list(map(int, str(n)))

    @lru_cache(None)
    def go(i, tight, used):                        # used == 0: nothing written yet
        if i == len(digits):
            return int(used > 0)
        top, total = digits[i] if tight else 9, 0
        for d in range(top + 1):
            if used >> d & 1:
                continue
            new = used | 1 << d if used or d else 0
            total += go(i + 1, tight and d == top, new)
        return total

    return go(0, True, 0)`, ref: c`def special_numbers(n):
    return sum(len(set(str(x))) == len(str(x)) for x in range(1, n + 1))`, gen: 'R.randint(1, 6000)', ex: ['special_numbers(4782) == 2631', 'special_numbers(3226) == 1872'] }),
  fn({ en: '`low` and `high` are numbers as **strings** (up to 22 digits). Count x with low ≤ x ≤ high and min_sum ≤ digit sum ≤ max_sum, mod 10⁹ + 7.', hi: '`low` aur `high` **strings** (22 digits tak). low ≤ x ≤ high aur min_sum ≤ digit sum ≤ max_sum wale x mod 10⁹ + 7 gino.', sig: 'sums_in_band(low, high, min_sum, max_sum)',
    sol: c`from functools import lru_cache

def sums_in_band(low, high, min_sum, max_sum):
    low = low.zfill(len(high))

    @lru_cache(None)
    def go(i, at_low, at_high, s):                  # tight on both sides at once
        if s > max_sum:
            return 0
        if i == len(high):
            return int(s >= min_sum)
        a = int(low[i]) if at_low else 0
        b = int(high[i]) if at_high else 9
        return sum(go(i + 1, at_low and d == a, at_high and d == b, s + d) for d in range(a, b + 1))

    return go(0, True, True, 0) % (10 ** 9 + 7)`, ref: c`def sums_in_band(low, high, min_sum, max_sum):
    return sum(min_sum <= sum(map(int, str(x))) <= max_sum for x in range(int(low), int(high) + 1)) % (10 ** 9 + 7)`, gen: '(lambda a, b, s: (str(min(a, b)), str(max(a, b)), s, s + R.randint(0, 9)))(R.randint(1, 4000), R.randint(1, 4000), R.randint(1, 20))', ex: ['sums_in_band(\'1440\', \'3371\', 10, 18) == 1197', 'sums_in_band(\'1516\', \'3886\', 11, 20) == 1632'] }),
  fn({ en: '`low`, `high`: numbers as strings (up to 100 digits). In a *stepping number* neighbouring digits differ by exactly 1 (one digit is always fine). Count them in the range, mod 10⁹ + 7.', hi: '`low`, `high`: strings (100 digits tak). *Stepping number* mein padosi digits theek 1 se alag (ek digit hamesha theek). Range mein mod 10⁹ + 7 gino.', sig: 'stepping_between(low, high)',
    sol: c`def stepping_between(low, high):
    def upto(text):                                         # stepping numbers 1 … text
        ways = {(True, None): 1}
        for x in map(int, text):
            new = {}
            for (tight, last), w in ways.items():
                for d in range((x if tight else 9) + 1):
                    if last is not None and abs(d - last) != 1:
                        continue
                    state = (tight and d == x, None if last is None and d == 0 else d)
                    new[state] = new.get(state, 0) + w
            ways = new
        return sum(w for (_, last), w in ways.items() if last is not None)

    itself = all(abs(int(a) - int(b)) == 1 for a, b in zip(low, low[1:]))
    return (upto(high) - upto(low) + itself) % (10 ** 9 + 7)`, ref: c`def stepping_between(low, high):
    return sum(all(abs(int(a) - int(b)) == 1 for a, b in zip(str(x), str(x)[1:])) for x in range(int(low), int(high) + 1)) % (10 ** 9 + 7)`, gen: '(lambda a, b: (str(min(a, b)), str(max(a, b))))(R.randint(1, 5000), R.randint(1, 5000))', ex: ['stepping_between(\'1556\', \'4118\') == 15', 'stepping_between(\'2406\', \'4860\') == 16'] }),
  fn({ en: 'Count the numbers from low to high with as many even as odd digits **and** divisible by k (≤ 20). State: remainder and (even − odd).', hi: 'low se high tak ke wo numbers gino jinme even aur odd digits barabar **aur** k (≤ 20) se divide hon. State: remainder aur (even − odd).', sig: 'balanced_multiples(low, high, k)',
    sol: c`from functools import lru_cache

def balanced_multiples(low, high, k):
    def upto(n):
        digits = list(map(int, str(n)))

        @lru_cache(None)
        def go(i, tight, started, diff, rest):
            if i == len(digits):
                return int(started and diff == 0 and rest == 0)
            top, total = digits[i] if tight else 9, 0
            for d in range(top + 1):
                now = started or d > 0
                step = 0 if not now else 1 if d % 2 == 0 else -1
                total += go(i + 1, tight and d == top, now, diff + step, (rest * 10 + d) % k)
            return total

        return go(0, True, False, 0, 0)

    return upto(high) - upto(low - 1)`, ref: c`def balanced_multiples(low, high, k):
    return sum(x % k == 0 and 2 * sum(int(d) % 2 for d in str(x)) == len(str(x)) for x in range(low, high + 1))`, gen: '(lambda a, b: (min(a, b), max(a, b), R.randint(1, 20)))(R.randint(1, 4000), R.randint(1, 4000))', ex: ['balanced_multiples(1415, 3699, 11) == 117', 'balanced_multiples(1253, 3764, 11) == 128'] }),
  fn({ en: 'Count the x with start ≤ x ≤ finish whose digits are all ≤ `limit` and which **end** with the string `suffix` (no leading 0, its digits are ≤ limit).', hi: 'start ≤ x ≤ finish wale x gino jinke saare digits ≤ `limit` aur jo string `suffix` par **khatam** hon (aage 0 nahi, digits ≤ limit).', sig: 'ending_numbers(start, finish, limit, suffix)',
    sol: c`def ending_numbers(start, finish, limit, suffix):
    def upto(n):
        text = str(n)
        if len(text) < len(suffix):
            return 0
        front = len(text) - len(suffix)
        total = 0
        for i in range(front):
            d = int(text[i])
            total += min(d, limit + 1) * (limit + 1) ** (front - i - 1)      # a smaller digit here, then free
            if d > limit:
                return total
        return total + (text[front:] >= suffix)

    return upto(finish) - upto(start - 1)`, ref: c`def ending_numbers(start, finish, limit, suffix):
    return sum(str(x).endswith(suffix) and max(map(int, str(x))) <= limit for x in range(start, finish + 1))`, gen: '(lambda a, b, s: (min(a, b), max(a, b), R.randint(max(map(int, s)), 9), s))(R.randint(1, 5000), R.randint(1, 5000), str(R.randint(1, 60)))', ex: ['ending_numbers(1327, 2735, 9, \'56\') == 14', 'ending_numbers(2543, 4949, 6, \'56\') == 16'] }),
  fn({ en: 'The price of a number: its 1 bits at the places x, 2x, 3x, … (places from 1). Return the largest m such that the prices of 1 … m together are ≤ k. Count bits, then binary search.', hi: 'Number ki price: jagah x, 2x, 3x, … (1 se) par uske 1 bits. Sabse bada m return karo jiske liye 1 … m ki prices ka jod ≤ k. Bits gino, phir binary search.', sig: 'cheap_limit(k, x)',
    sol: c`def cheap_limit(k, x):
    def price(m):                                    # all prices of 1 … m
        total, bit = 0, 1 << x - 1
        while bit <= m:
            rounds, rest = divmod(m + 1, 2 * bit)
            total += rounds * bit + max(0, rest - bit)
            bit <<= x
        return total

    low, high = 0, 1 << 60
    while low < high:
        mid = (low + high + 1) // 2
        if price(mid) <= k:
            low = mid
        else:
            high = mid - 1
    return low`, ref: c`def cheap_limit(k, x):
    m, t = 0, 0
    while True:
        t += sum(b == "1" for b in bin(m + 1)[2:][::-1][x - 1::x])
        if t > k:
            return m
        m += 1`, gen: '(R.randint(0, 300), R.randint(1, 5))', ex: ['cheap_limit(140, 3) == 155', 'cheap_limit(262, 2) == 161'] }),
  fn({ en: '`s`: a binary number n (up to 800 bits). One step replaces x by its number of 1 bits. Count the numbers 1 ≤ x < n that reach 1 in at most k steps, mod 10⁹ + 7. First: which bit counts are good?', hi: '`s`: binary number n (800 bits tak). Ek step x ko uske 1 bits ki ginti se badalta hai. 1 ≤ x < n ke wo numbers mod 10⁹ + 7 gino jo zyada se zyada k steps mein 1 banein. Pehle: kaunsi bit counts achhi hain?', sig: 'k_reducible(s, k)',
    sol: c`from math import comb

def k_reducible(s, k):
    n = len(s)
    steps = [0, 0] + [0] * n
    for x in range(2, n + 1):
        steps[x] = steps[x.bit_count()] + 1
    good = [c for c in range(1, n + 1) if steps[c] + 1 <= k]          # a number with c ones needs 1 + steps[c]
    total, ones = 0, 0
    for i, b in enumerate(s):
        if b == "1":                                                  # put a 0 here: the rest is free
            free = n - i - 1
            total += sum(comb(free, c - ones) for c in good if 0 <= c - ones <= free)
            ones += 1
    return total % (10 ** 9 + 7)`, ref: c`def k_reducible(s, k):
    def st(x):
        t = 0
        while x != 1:
            x, t = bin(x).count("1"), t + 1
        return t
    return sum(st(x) <= k for x in range(1, int(s, 2)))`, gen: '(bin(R.randint(1, 1500))[2:], R.randint(1, 5))', ex: ['k_reducible(\'10011000110\', 3) == 1088', 'k_reducible(\'10001101101\', 3) == 1010'] }),
  fn({ en: 'Two strings a ≤ b of the same length n (small letters). Count the strings of length n between them (both included) that do **not** contain `evil`, mod 10⁹ + 7. Digit DP with letters; the state is the KMP state of `evil`.', hi: 'Same length n ki do strings a ≤ b (chhote letters). Unke beech (dono shaamil) n length ki wo strings gino jinme `evil` **nahi**, mod 10⁹ + 7. Letters par digit DP; state `evil` ki KMP state.', sig: 'strings_without(a, b, evil)',
    sol: c`from functools import lru_cache

def strings_without(a, b, evil):
    letters, m = "abcdefghijklmnopqrstuvwxyz", len(evil)

    @lru_cache(None)
    def step(state, ch):                              # longest beginning of evil that is an end of the text
        text = evil[:state] + ch
        for k in range(min(m, len(text)), -1, -1):
            if text.endswith(evil[:k]):
                return k

    @lru_cache(None)
    def go(i, at_a, at_b, state):
        if state == m:
            return 0
        if i == len(a):
            return 1
        low = letters.index(a[i]) if at_a else 0
        high = letters.index(b[i]) if at_b else 25
        return sum(go(i + 1, at_a and d == low, at_b and d == high, step(state, letters[d])) for d in range(low, high + 1)) % (10 ** 9 + 7)

    return go(0, True, True, 0)`, ref: c`def strings_without(a, b, evil):
    from itertools import product
    return sum(a <= "".join(q) <= b and evil not in "".join(q) for q in product("abcdefghijklmnopqrstuvwxyz", repeat=len(a))) % (10 ** 9 + 7)`, n: 12, gen: '(lambda n: (*sorted([rand_str(R, n, "abcdz"), rand_str(R, n, "abcdz")]), rand_str(R, R.randint(1, 2), "abc")))(R.randint(1, 3))', ex: ['strings_without(\'caz\', \'zab\', \'cc\') == 15477', 'strings_without(\'dbd\', \'zaa\', \'cc\') == 14822'] }),
  fn({ en: '`num`: a string of digits (≤ 80). Count its **different** orders in which the digits at even places have the same sum as those at odd places, mod 10⁹ + 7. Go through the digit values 0 … 9 and decide how many copies go to the even places.', hi: '`num`: digits ki string (≤ 80). Uske wo **alag** kram gino jinme even jagahon ke digits ka jod odd jagahon ke barabar ho, mod 10⁹ + 7. Digit values 0 … 9 par chalo aur tay karo kitni copies even jagahon par jaayein.', sig: 'balanced_orders(num)', one: true,
    sol: c`from math import comb

def balanced_orders(num):
    n, total = len(num), sum(map(int, num))
    if total % 2:
        return 0
    even = (n + 1) // 2
    ways, placed = {(0, 0): 1}, 0                       # (digits on even places, their sum)
    for d in range(10):
        c = num.count(str(d))
        new = {}
        for (e, s), w in ways.items():
            o = placed - e                              # digits on odd places so far
            for x in range(c + 1):                      # x copies go to even places
                if e + x <= even and o + c - x <= n - even and s + x * d <= total // 2:
                    key = (e + x, s + x * d)
                    new[key] = new.get(key, 0) + w * comb(e + x, x) * comb(o + c - x, c - x)
        ways, placed = new, placed + c
    return ways.get((even, total // 2), 0) % (10 ** 9 + 7)`, ref: c`def balanced_orders(num):
    from itertools import permutations
    return sum(sum(map(int, q[::2])) == sum(map(int, q[1::2])) for q in set(permutations(num)))`, gen: 'rand_str(R, R.randint(2, 7), "0123")', ex: ['balanced_orders(\'0102131\') == 108', 'balanced_orders(\'3211203\') == 162'] }),
);
