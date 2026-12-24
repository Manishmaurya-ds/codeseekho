// DSA › Maths for coding › 3. GCD, LCM and modular arithmetic. Original lesson written for CodeSeekho.
import { c, p, h, tip, warn, ex, show, quiz, mcq, out, fn, lesson } from '../kit.js';

export default lesson('gcd-modular', 'GCD, LCM and modular arithmetic', 'GCD, LCM aur modular arithmetic',
  p(`The **greatest common divisor** gcd(a, b) is the largest number dividing both a and b; the **least common multiple** lcm(a, b) is the smallest positive number both divide. They are linked by gcd(a, b) · lcm(a, b) = a · b.

**Euclid's algorithm** (about 2300 years old and still the best) rests on one fact: any number dividing a and b also divides a − b, and so a % b. Hence gcd(a, b) = gcd(b, a % b), and gcd(a, 0) = a. Each two steps at least halve the larger number, so it takes O(log min(a, b)) steps.

**Modular arithmetic** is "clock arithmetic": we keep only the remainder after dividing by m. Contest and interview problems say "return the answer modulo 10⁹ + 7" because the true answer is astronomically large. The rules:
- (a + b) % m, (a − b) % m and (a · b) % m can be reduced **at every step**, keeping numbers small.
- **Division is different**: to divide by b you multiply by the **modular inverse** b⁻¹, which exists only when gcd(b, m) = 1. For a prime m, b⁻¹ = b^(m−2) (Fermat's little theorem).
- Powers are computed by **fast exponentiation** (repeated squaring) in O(log e) multiplications. Python's \`pow(a, e, m)\` does this, and \`pow(b, -1, m)\` gives the inverse.`,
    `**Greatest common divisor** gcd(a, b) wo sabse bada number hai jo a aur b dono ko divide kare; **least common multiple** lcm(a, b) wo sabse chhota positive number hai jise dono divide karein. Ye judte hain: gcd(a, b) · lcm(a, b) = a · b.

**Euclid ka algorithm** (lagbhag 2300 saal purana aur ab bhi sabse accha) ek tathya par tika hai: jo number a aur b ko divide kare wo a − b ko bhi, aur isliye a % b ko bhi divide karta hai. Isliye gcd(a, b) = gcd(b, a % b), aur gcd(a, 0) = a. Har do kadam bade number ko kam se kam aadha karte hain, isliye O(log min(a, b)) kadam.

**Modular arithmetic** "ghadi wala ganit" hai: m se bhaag ke baad sirf remainder rakhte hain. Contest aur interview problems "answer modulo 10⁹ + 7 return karo" kehte hain kyunki asli jawab bahut bada hota hai. Niyam:
- (a + b) % m, (a − b) % m aur (a · b) % m **har kadam par** chhote kiye ja sakte hain, numbers chhote rehte hain.
- **Bhaag alag hai**: b se bhaag dene ke liye **modular inverse** b⁻¹ se guna karte ho, jo sirf gcd(b, m) = 1 hone par hota hai. Prime m ke liye b⁻¹ = b^(m−2) (Fermat ka chhota theorem).
- Powers **fast exponentiation** (baar-baar square) se O(log e) multiplications mein. Python ka \`pow(a, e, m)\` yahi karta hai, aur \`pow(b, -1, m)\` inverse deta hai.`),

  h('Euclid and extended Euclid', 'Euclid aur extended Euclid'),
  ex('gcd, lcm and Bézout coefficients', 'gcd, lcm aur Bézout coefficients', c`def gcd(a, b):
    while b:
        a, b = b, a % b       # gcd(a, b) = gcd(b, a % b)
    return a

def lcm(a, b):
    return a // gcd(a, b) * b  # divide first to keep numbers small

def ext_gcd(a, b):
    """Return (g, x, y) with a*x + b*y == g == gcd(a, b)."""
    if b == 0:
        return a, 1, 0
    g, x, y = ext_gcd(b, a % b)
    return g, y, x - (a // b) * y

print(gcd(48, 18), lcm(4, 6))
g, x, y = ext_gcd(240, 46)
print(g, x, y, 240 * x + 46 * y)`,
    `- **gcd**: 48, 18 → 18, 12 → 12, 6 → 6, 0 → answer 6.
- **lcm** uses a·b / gcd, dividing before multiplying so the intermediate stays small.
- **ext_gcd** also finds integers x, y with a·x + b·y = gcd (**Bézout's identity**). If b·x' + (a % b)·y' = g and a % b = a − (a//b)·b, then rearranging gives a·y' + b·(x' − (a//b)·y') = g, exactly the line in the return. For 240 and 46: 240·(−9) + 46·47 = 2.`,
    `- **gcd**: 48, 18 → 18, 12 → 12, 6 → 6, 0 → jawab 6.
- **lcm** a·b / gcd use karta hai, guna se pehle bhaag deta hai taaki beech ki value chhoti rahe.
- **ext_gcd** aise integers x, y bhi dhoondhta hai ki a·x + b·y = gcd (**Bézout identity**). Agar b·x' + (a % b)·y' = g aur a % b = a − (a//b)·b, to dobara jamaane par a·y' + b·(x' − (a//b)·y') = g, bilkul return wali line. 240 aur 46 ke liye: 240·(−9) + 46·47 = 2.`),

  h('Fast power and modular inverse', 'Fast power aur modular inverse'),
  ex('Binary exponentiation', 'Binary exponentiation', c`def power_mod(base, exp, mod):
    result = 1
    base %= mod
    while exp > 0:
        if exp & 1:                 # this bit of the exponent is set
            result = result * base % mod
        base = base * base % mod    # base^1, base^2, base^4, base^8, ...
        exp >>= 1
    return result

MOD = 10**9 + 7
print(power_mod(2, 10, 1000), pow(2, 10, 1000))
print(power_mod(3, 10**18, MOD) == pow(3, 10**18, MOD))
inv = power_mod(5, MOD - 2, MOD)    # Fermat: 5^(p-2) is 1/5 mod p
print(inv, 5 * inv % MOD, pow(5, -1, MOD) == inv)`,
    `- Write the exponent in binary: 10 = 1010₂, so 2¹⁰ = 2⁸ · 2². We square the base each round (2, 2², 2⁴, 2⁸…) and multiply it in when the current bit is 1.
- 10¹⁸ has 60 bits, so only about 120 multiplications instead of 10¹⁸.
- For a prime p, a^(p−1) ≡ 1, so a · a^(p−2) ≡ 1: a^(p−2) is the inverse. Check: 5 · 400000003 = 2000000015 ≡ 1 (mod 10⁹ + 7).`,
    `- Exponent ko binary mein likho: 10 = 1010₂, isliye 2¹⁰ = 2⁸ · 2². Har round base square karte hain (2, 2², 2⁴, 2⁸…) aur jab current bit 1 ho to guna karte hain.
- 10¹⁸ mein 60 bits hain, isliye 10¹⁸ ki jagah sirf lagbhag 120 multiplications.
- Prime p ke liye a^(p−1) ≡ 1, isliye a · a^(p−2) ≡ 1: a^(p−2) inverse hai. Check: 5 · 400000003 = 2000000015 ≡ 1 (mod 10⁹ + 7).`),
  tip(`Python's \`%\` always returns a result with the sign of the divisor, so \`(a - b) % m\` is never negative. In C++ or Java you must write \`((a - b) % m + m) % m\`; remember this when reading solutions in other languages.`,
    `Python ka \`%\` hamesha divisor ke sign wala result deta hai, isliye \`(a - b) % m\` kabhi negative nahi hota. C++ ya Java mein \`((a - b) % m + m) % m\` likhna padta hai; doosri languages ke solutions padhte waqt yaad rakho.`),
  warn(`Never compute a huge product and take % at the end in a loop: reduce after every multiplication. Python won't overflow, but numbers with millions of digits make each step slow.`,
    `Loop mein kabhi bahut bada guna nikaal kar aakhir mein % mat lo: har multiplication ke baad chhota karo. Python overflow nahi hoga, lekin laakhon digits wale numbers har kadam dheema kar dete hain.`),

  quiz(
    out('import math\nprint(math.gcd(84, 36), math.lcm(4, 6, 10))', '12 60', 'math.gcd and math.lcm accept several numbers (Python 3.9+).', 'math.gcd aur math.lcm kai numbers lete hain (Python 3.9+).'),
    out('print(pow(3, 4, 5), pow(3, -1, 7))', '1 5', '81 % 5 = 1; 3·5 = 15 ≡ 1 (mod 7).', '81 % 5 = 1; 3·5 = 15 ≡ 1 (mod 7).'),
    out('print(-7 % 3, (2 - 5) % 7)', '2 4', 'Python results are non-negative for a positive modulus.', 'Positive modulus ke liye Python results non-negative.'),
    mcq('How many steps does Euclid\'s algorithm take?', 'Euclid ka algorithm kitne kadam leta hai?', ['O(log min(a, b))', 'O(min(a, b))', 'O(a·b)', 'O(√a)'], 0, 'Remainders shrink at least by half every two steps.', 'Remainders har do kadam mein kam se kam aadhe.'),
    mcq('When does the inverse of b modulo m exist?', 'b ka modulo m inverse kab hota hai?', [['When gcd(b, m) = 1', 'Jab gcd(b, m) = 1'], ['Always', 'Hamesha'], ['When m is even', 'Jab m even ho']], 0, 'Bézout: b·x + m·y = 1 needs gcd 1.', 'Bézout: b·x + m·y = 1 ke liye gcd 1 chahiye.'),
    mcq('gcd(a, b) · lcm(a, b) equals…', 'gcd(a, b) · lcm(a, b) kiske barabar?', ['a·b', 'a + b', 'max(a, b)', '1'], 0, 'For positive a, b.', 'Positive a, b ke liye.'),
    mcq('Which operation can NOT be reduced mod m directly?', 'Kaunsa operation seedha mod m se chhota NAHI kar sakte?', [['Division', 'Bhaag'], ['Addition', 'Jod'], ['Multiplication', 'Guna'], ['Subtraction', 'Ghatana']], 0, 'Use the modular inverse instead.', 'Iske bajaye modular inverse.'),
    mcq('How many multiplications does `pow(a, 2**40, m)` need roughly?', '`pow(a, 2**40, m)` ko lagbhag kitne multiplications?', ['About 40–80', 'About 2⁴⁰', 'About 40²', '1'], 0, 'One squaring per bit.', 'Har bit ek squaring.'),
  ),

  h('Practice: gcd, lcm and modular arithmetic', 'Practice: gcd, lcm aur modular arithmetic'),
  fn({ en: 'Return gcd(a, b) for non-negative integers with Euclid\'s algorithm (no `math`). gcd(0, 0) = 0.', hi: 'Non-negative integers ka gcd(a, b) Euclid algorithm se (`math` nahi). gcd(0, 0) = 0.', sig: 'gcd(a, b)', forbid: ['math'],
    sol: c`def gcd(a, b):
    while b:
        a, b = b, a % b
    return a`, ref: c`import math

def gcd(a, b):
    return math.gcd(a, b)`, gen: '(R.randint(0, 10**6), R.randint(0, 10**6))', ex: ['gcd(48, 18) == 6', 'gcd(0, 5) == 5', 'gcd(17, 5) == 1'] }),
  fn({ en: 'Return lcm(a, b) for positive integers (no `math.lcm`).', hi: 'Positive integers ka lcm(a, b) (`math.lcm` nahi).', sig: 'lcm(a, b)', forbid: ['math'],
    sol: c`def lcm(a, b):
    x, y = a, b
    while y:
        x, y = y, x % y
    return a // x * b`, ref: c`import math

def lcm(a, b):
    return a * b // math.gcd(a, b)`, gen: '(R.randint(1, 10**6), R.randint(1, 10**6))', ex: ['lcm(4, 6) == 12', 'lcm(7, 5) == 35'] }),
  fn({ en: 'Return the gcd of all numbers in the non-empty list `nums`.', hi: 'Non-empty list `nums` ke saare numbers ka gcd.', sig: 'gcd_list(nums)', one: true,
    sol: c`import math

def gcd_list(nums):
    g = 0
    for x in nums:
        g = math.gcd(g, x)
    return g`, gen: '(lambda k: [k * R.randint(1, 30) for _ in range(R.randint(1, 6))])(R.randint(1, 12))', ex: ['gcd_list([12, 18, 24]) == 6'] }),
  fn({ en: 'Return the lcm of all numbers in the non-empty list `nums` (it can be huge; Python ints are fine).', hi: 'Non-empty list `nums` ke saare numbers ka lcm (bahut bada ho sakta hai; Python ints theek hain).', sig: 'lcm_list(nums)', one: true,
    sol: c`import math

def lcm_list(nums):
    l = 1
    for x in nums:
        l = l // math.gcd(l, x) * x
    return l`, gen: '[R.randint(1, 30) for _ in range(R.randint(1, 8))]', ex: ['lcm_list([2, 3, 4]) == 12', 'lcm_list(list(range(1, 11))) == 2520'] }),
  fn({ en: 'Return the gcd of the smallest and the largest number in `nums`.', hi: '`nums` ke sabse chhote aur sabse bade number ka gcd.', sig: 'find_gcd(nums)', one: true,
    sol: c`import math

def find_gcd(nums):
    return math.gcd(min(nums), max(nums))`, gen: 'rand_list(R, lo=1, hi=100, n=R.randint(1, 8))', ex: ['find_gcd([23, 42, 14, 100, 65, 75, 65, 78]) == 2', 'find_gcd([81, 85, 61, 30, 90, 30]) == 30'] }),
  fn({ en: 'String t "divides" s if s is t repeated some times. Return the longest string that divides both `s1` and `s2` ("" if none). Hint: if s1 + s2 == s2 + s1, the answer has length gcd(len(s1), len(s2)).', hi: 'String t s ko "divide" karti hai agar s, t ko kuch baar dohraane se bane. `s1` aur `s2` dono ko divide karne wali sabse lambi string ("" agar koi nahi). Hint: agar s1 + s2 == s2 + s1, to jawab ki lambai gcd(len(s1), len(s2)) hai.', sig: 'gcd_of_strings(s1, s2)',
    sol: c`import math

def gcd_of_strings(s1, s2):
    if s1 + s2 != s2 + s1:
        return ""
    return s1[:math.gcd(len(s1), len(s2))]`, ref: c`def gcd_of_strings(s1, s2):
    for k in range(min(len(s1), len(s2)), 0, -1):
        t = s1[:k]
        if len(s1) % k == 0 and len(s2) % k == 0 and t * (len(s1) // k) == s1 and t * (len(s2) // k) == s2:
            return t
    return ""`, gen: '(lambda u: (u * R.randint(1, 4) + (R.choice("ab") if R.random() < 0.3 else ""), u * R.randint(1, 4)))(rand_str(R, R.randint(1, 3), "ab"))', ex: ['gcd_of_strings(\'aabaabaabaab\', \'aabaabaabaab\') == \'aabaabaabaab\'', 'gcd_of_strings(\'baabaabaabaa\', \'baa\') == \'baa\''] }),
  fn({ en: 'Can the deck (a list of card values) be split into groups of the same size X ≥ 2, each group holding equal cards? True when the gcd of all value counts is ≥ 2.', hi: 'Kya deck (card values ki list) ek hi size X ≥ 2 ke groups mein bant sakta hai, har group mein barabar cards? Tab True jab saari value counts ka gcd ≥ 2 ho.', sig: 'has_groups_size_x(deck)', one: true,
    sol: c`import math
from collections import Counter

def has_groups_size_x(deck):
    g = 0
    for count in Counter(deck).values():
        g = math.gcd(g, count)
    return g >= 2`, ref: c`from collections import Counter

def has_groups_size_x(deck):
    counts = Counter(deck).values()
    return any(all(c % x == 0 for c in counts) for x in range(2, len(deck) + 1))`, gen: '(lambda k: [v for v in range(R.randint(1, 4)) for _ in range(k * R.randint(1, 3))] + ([9] if R.random() < 0.3 else []))(R.randint(1, 3))', ex: ['has_groups_size_x([0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 2, 2, 2, 2]) is True', 'has_groups_size_x([0, 1, 1, 1, 2, 2, 2]) is False'] }),
  fn({ en: 'Count the subarrays of `nums` whose gcd is exactly `k`. (Extend each start to the right, stop early when the gcd is no longer a multiple of k.)', hi: '`nums` ke wo subarrays gino jinka gcd bilkul `k` ho. (Har start ko right ki taraf badhao, jab gcd k ka multiple na rahe to jaldi ruko.)', sig: 'subarray_gcd(nums, k)',
    sol: c`import math

def subarray_gcd(nums, k):
    count = 0
    for i in range(len(nums)):
        g = 0
        for j in range(i, len(nums)):
            g = math.gcd(g, nums[j])
            if g % k:
                break
            if g == k:
                count += 1
    return count`, ref: c`import math
from functools import reduce

def subarray_gcd(nums, k):
    return sum(1 for i in range(len(nums)) for j in range(i, len(nums)) if reduce(math.gcd, nums[i:j + 1]) == k)`, gen: '(lambda k: ([k * R.randint(1, 6) if R.random() < 0.8 else R.randint(1, 30) for _ in range(R.randint(1, 8))], k))(R.randint(1, 4))', ex: ['subarray_gcd([10, 19, 12, 2, 12, 10, 2, 12], 2) == 17', 'subarray_gcd([18, 12, 15, 2, 18, 6], 3) == 2'] }),
  fn({ en: 'Extended Euclid: return a tuple `(g, x, y)` with a·x + b·y = g = gcd(a, b), for a, b ≥ 0 not both 0. Any valid x, y are accepted.', hi: 'Extended Euclid: tuple `(g, x, y)` return karo jahan a·x + b·y = g = gcd(a, b), a, b ≥ 0 dono 0 nahi. Koi bhi sahi x, y chalega.', sig: 'ext_gcd(a, b)',
    mode: 'lambda g, w, a: isinstance(g, tuple) and len(g) == 3 and g[0] == w[0] and a[0] * g[1] + a[1] * g[2] == g[0]',
    sol: c`def ext_gcd(a, b):
    if b == 0:
        return a, 1, 0
    g, x, y = ext_gcd(b, a % b)
    return g, y, x - (a // b) * y`, ref: c`def ext_gcd(a, b):
    x0, y0, x1, y1 = 1, 0, 0, 1
    while b:
        q = a // b
        a, b = b, a - q * b
        x0, x1 = x1, x0 - q * x1
        y0, y1 = y1, y0 - q * y1
    return a, x0, y0`, gen: '(R.randint(0, 10**6), R.randint(1, 10**6))', ex: ['ext_gcd(240, 46)[0] == 2', '(lambda g, x, y: 240 * x + 46 * y == g)(*ext_gcd(240, 46))'] }),
  fn({ en: 'Return the modular inverse of `a` modulo `m` (a value x in [0, m) with a·x ≡ 1 mod m), or −1 if it doesn\'t exist. Use extended Euclid (m need not be prime). Don\'t use `pow(a, -1, m)`.', hi: '`a` ka modulo `m` inverse (aisa x [0, m) mein ki a·x ≡ 1 mod m), ya −1 agar na ho. Extended Euclid use karo (m prime hona zaroori nahi). `pow(a, -1, m)` nahi.', sig: 'mod_inverse(a, m)', forbid: ['pow'],
    sol: c`def mod_inverse(a, m):
    def ext(a, b):
        if b == 0:
            return a, 1, 0
        g, x, y = ext(b, a % b)
        return g, y, x - (a // b) * y
    g, x, _ = ext(a % m, m)
    return x % m if g == 1 else -1`, ref: c`def mod_inverse(a, m):
    for x in range(m):
        if a * x % m == 1:
            return x
    return -1`, gen: '(R.randint(0, 200), R.randint(2, 200))', ex: ['mod_inverse(3, 11) == 4', 'mod_inverse(2, 4) == -1', 'mod_inverse(10, 17) == 12'] }),
  fn({ en: 'Return base^exp mod m using **binary exponentiation** (exp up to 10¹⁸, m ≥ 1). Don\'t use `pow` or `**`.', hi: '**Binary exponentiation** se base^exp mod m (exp 10¹⁸ tak, m ≥ 1). `pow` ya `**` nahi.', sig: 'power_mod(base, exp, m)', forbid: ['pow', '**'],
    sol: c`def power_mod(base, exp, m):
    result = 1 % m
    base %= m
    while exp > 0:
        if exp & 1:
            result = result * base % m
        base = base * base % m
        exp >>= 1
    return result`, ref: c`def power_mod(base, exp, m):
    return pow(base, exp, m)`, gen: '(R.randint(0, 10**9), R.randint(0, 10**18), R.randint(1, 10**9 + 7))', ex: ['power_mod(2, 10, 1000) == 24', 'power_mod(5, 0, 1) == 0', 'power_mod(3, 200, 13) == 9'] }),
  fn({ en: 'Return x raised to the integer power n (n may be negative or up to 2³¹) with fast exponentiation. Floats are compared with a small tolerance. Don\'t use `pow` or `**`.', hi: 'x ki integer power n (n negative ya 2³¹ tak ho sakta hai) fast exponentiation se. Floats thodi tolerance ke saath compare honge. `pow` ya `**` nahi.', sig: 'my_pow(x, n)', mode: 'float', forbid: ['pow', '**'],
    sol: c`def my_pow(x, n):
    if n < 0:
        x, n = 1 / x, -n
    result = 1.0
    while n:
        if n & 1:
            result *= x
        x *= x
        n >>= 1
    return result`, ref: c`def my_pow(x, n):
    return float(x) ** n`, gen: '(round(R.uniform(0.5, 1.5), 3) * R.choice([1, -1]), R.randint(-30, 30))', cases: '[(-1.483, -21), (1.148, 15)]' }),
  fn({ en: 'Return a^b mod 1337 where the huge exponent b is given as a list of its decimal digits. Use a^(10·q + d) = (a^q)^10 · a^d.', hi: 'a^b mod 1337 return karo jahan bahut bada exponent b uske decimal digits ki list ke roop mein hai. a^(10·q + d) = (a^q)^10 · a^d use karo.', sig: 'super_pow(a, b)',
    sol: c`def super_pow(a, b):
    result = 1
    for d in b:
        result = pow(result, 10, 1337) * pow(a, d, 1337) % 1337
    return result`, ref: c`def super_pow(a, b):
    return pow(a, int("".join(map(str, b))), 1337)`, gen: '(R.randint(1, 2**31 - 1), [R.randint(1, 9)] + [R.randint(0, 9) for _ in range(R.randint(0, 12))])', ex: ['super_pow(1606974595, [4, 6, 9, 3, 9, 8, 1, 7, 2, 2]) == 1051', 'super_pow(472164610, [6, 5, 0, 2]) == 400'] }),
  fn({ en: 'Return (a / b) mod p for a prime p, i.e. a · b⁻¹ mod p, using Fermat\'s little theorem. b is not a multiple of p.', hi: 'Prime p ke liye (a / b) mod p, yaani a · b⁻¹ mod p, Fermat ke chhote theorem se. b p ka multiple nahi.', sig: 'mod_divide(a, b, p)',
    sol: c`def mod_divide(a, b, p):
    return a % p * pow(b, p - 2, p) % p`, ref: c`def mod_divide(a, b, p):
    return a * pow(b, -1, p) % p`, gen: '(lambda p: (R.randint(0, 10**6), R.choice([k for k in range(1, 3 * p) if k % p]), p))(R.choice([2, 3, 5, 7, 11, 13, 97, 101]))', ex: ['mod_divide(6, 3, 7) == 2', 'mod_divide(1, 2, 1000000007) == 500000004'] }),
  fn({ en: 'Return `True` if the equation a·x + b·y = c has an integer solution (x, y). (a, b not both 0.)', hi: 'Agar a·x + b·y = c ka integer solution (x, y) hai to `True`. (a, b dono 0 nahi.)', sig: 'has_integer_solution(a, b, c)',
    sol: c`import math

def has_integer_solution(a, b, c):
    return c % math.gcd(a, b) == 0`, ref: c`def has_integer_solution(a, b, c):
    return any((c - a * x) % b == 0 if b else a * x == c for x in range(-60, 61))`, gen: '(R.randint(1, 20), R.randint(1, 20), R.randint(-50, 50))', ex: ['has_integer_solution(6, 9, 21) is True', 'has_integer_solution(6, 9, 20) is False'] }),
  fn({ en: 'Chinese Remainder Theorem: given lists `rems` and pairwise-coprime `mods`, return the smallest x ≥ 0 with x % mods[i] == rems[i] for all i.', hi: 'Chinese Remainder Theorem: lists `rems` aur pairwise-coprime `mods` diye hain, sabse chhota x ≥ 0 jahan har i ke liye x % mods[i] == rems[i].', sig: 'crt(rems, mods)',
    sol: c`def crt(rems, mods):
    x, M = 0, 1
    for r, m in zip(rems, mods):
        # find t with x + M*t ≡ r (mod m)
        t = (r - x) * pow(M, -1, m) % m
        x += M * t
        M *= m
    return x % M`, ref: c`import math

def crt(rems, mods):
    M = math.prod(mods)
    for x in range(M):
        if all(x % m == r for r, m in zip(rems, mods)):
            return x`, gen: '(lambda ms: ([R.randrange(m) for m in ms], ms))(R.sample([2, 3, 5, 7, 11, 13], R.randint(1, 3)))', ex: ['crt([2, 3, 2], [3, 5, 7]) == 23', 'crt([1], [4]) == 1'] }),
  fn({ en: 'General CRT for two congruences x ≡ r1 (mod m1), x ≡ r2 (mod m2) where m1, m2 need not be coprime. Return the smallest x ≥ 0 that works, or −1 if none does.', hi: 'Do congruences x ≡ r1 (mod m1), x ≡ r2 (mod m2) ke liye general CRT jahan m1, m2 coprime hona zaroori nahi. Sabse chhota x ≥ 0 jo chale, ya −1 agar koi nahi.', sig: 'crt_two(r1, m1, r2, m2)',
    sol: c`import math

def crt_two(r1, m1, r2, m2):
    g = math.gcd(m1, m2)
    if (r2 - r1) % g:
        return -1
    l = m1 // g * m2
    t = (r2 - r1) // g * pow(m1 // g, -1, m2 // g) % (m2 // g)
    return (r1 + m1 * t) % l`, ref: c`import math

def crt_two(r1, m1, r2, m2):
    for x in range(m1 * m2 // math.gcd(m1, m2)):
        if x % m1 == r1 and x % m2 == r2:
            return x
    return -1`, gen: '(lambda m1, m2: (R.randrange(m1), m1, R.randrange(m2), m2))(R.randint(1, 30), R.randint(1, 30))', ex: ['crt_two(2, 4, 4, 6) == 10', 'crt_two(1, 4, 2, 6) == -1'] }),
  fn({ en: 'With jugs of capacities x and y litres (fill, empty, pour between them), can you measure exactly `target` litres in total across both jugs? True iff target ≤ x + y and target is a multiple of gcd(x, y).', hi: 'x aur y litre ke jugs (bharo, khaali karo, ek se doosre mein daalo) se kya dono jugs mein kul bilkul `target` litre naap sakte ho? Tabhi True jab target ≤ x + y ho aur target gcd(x, y) ka multiple ho.', sig: 'can_measure(x, y, target)',
    sol: c`import math

def can_measure(x, y, target):
    if target > x + y:
        return False
    if target == 0:
        return True
    return target % math.gcd(x, y) == 0`, ref: c`def can_measure(x, y, target):
    seen, stack = set(), [(0, 0)]
    while stack:
        a, b = stack.pop()
        if (a, b) in seen:
            continue
        seen.add((a, b))
        if a + b == target:
            return True
        pour1 = min(a, y - b)
        pour2 = min(b, x - a)
        stack += [(x, b), (a, y), (0, b), (a, 0), (a - pour1, b + pour1), (a + pour2, b - pour2)]
    return False`, gen: '(R.randint(1, 15), R.randint(1, 15), R.randint(0, 32))', ex: ['can_measure(15, 13, 30) is False', 'can_measure(14, 14, 14) is True'] }),
  fn({ en: 'An array is "good" if some subset, with integer multipliers, can sum to 1. By Bézout this holds iff the gcd of the whole array is 1. Return `True` if `nums` is good.', hi: 'Array "good" hai agar koi subset, integer multipliers ke saath, 1 jod sake. Bézout se ye tabhi jab poore array ka gcd 1 ho. `nums` good ho to `True`.', sig: 'is_good_array(nums)', one: true,
    sol: c`import math

def is_good_array(nums):
    g = 0
    for x in nums:
        g = math.gcd(g, x)
        if g == 1:
            return True
    return g == 1`, gen: '(lambda k: [k * R.randint(1, 20) for _ in range(R.randint(1, 6))])(R.choice([1, 1, 2, 3, 6]))', ex: ['is_good_array([114, 114, 60, 114, 18, 36]) is False', 'is_good_array([17, 8, 8, 18, 10, 12]) is True'] }),
  fn({ en: 'Return how many positive integers divide both a and b (= number of divisors of gcd(a, b)).', hi: 'Kitne positive integers a aur b dono ko divide karte hain (= gcd(a, b) ke divisors ki ginti).', sig: 'common_factors(a, b)',
    sol: c`import math

def common_factors(a, b):
    g = math.gcd(a, b)
    count, d = 0, 1
    while d * d <= g:
        if g % d == 0:
            count += 1 if d * d == g else 2
        d += 1
    return count`, ref: c`def common_factors(a, b):
    return sum(1 for d in range(1, min(a, b) + 1) if a % d == 0 and b % d == 0)`, gen: '(R.randint(1, 3000), R.randint(1, 3000))', ex: ['common_factors(2120, 1968) == 4', 'common_factors(2768, 1246) == 2'] }),
  fn({ en: 'Add two fractions a/b + c/d (b, d > 0) and return the result reduced to lowest terms as a tuple `(numerator, denominator)` with denominator > 0. Don\'t use `fractions`.', hi: 'Do fractions a/b + c/d (b, d > 0) jodo aur result ko lowest terms mein tuple `(numerator, denominator)` ke roop mein return karo, denominator > 0. `fractions` nahi.', sig: 'add_fractions(a, b, c, d)', forbid: ['fractions', 'Fraction'],
    sol: c`import math

def add_fractions(a, b, c, d):
    num = a * d + c * b
    den = b * d
    g = math.gcd(num, den)
    return num // g, den // g`, ref: c`from fractions import Fraction

def add_fractions(a, b, c, d):
    f = Fraction(a, b) + Fraction(c, d)
    return f.numerator, f.denominator`, gen: '(R.randint(-20, 20), R.randint(1, 20), R.randint(-20, 20), R.randint(1, 20))', ex: ['add_fractions(1, 2, 1, 3) == (5, 6)', 'add_fractions(1, 2, -1, 2) == (0, 1)'] }),
  fn({ en: 'Evaluate a string like `"-1/2+1/3-1/6"` (fractions with + and −) and return the reduced result as `"num/den"` (an integer like 2 is `"2/1"`, zero is `"0/1"`).', hi: '`"-1/2+1/3-1/6"` jaisi string (+ aur − wale fractions) nikaalo aur reduced result `"num/den"` ke roop mein return karo (2 jaisa integer `"2/1"`, zero `"0/1"`).', sig: 'fraction_math(expr)', one: true, forbid: ['eval', 'Fraction'],
    sol: c`import math
import re

def fraction_math(expr):
    num, den = 0, 1
    for sign, a, b in re.findall(r"([+-]?)(\d+)/(\d+)", expr):
        a, b = int(a), int(b)
        if sign == "-":
            a = -a
        num, den = num * b + a * den, den * b
        g = math.gcd(num, den)
        num, den = num // g, den // g
    return f"{num}/{den}"`, ref: c`from fractions import Fraction
import re

def fraction_math(expr):
    f = sum((Fraction(int(s + a), int(b)) for s, a, b in re.findall(r"([+-]?)(\d+)/(\d+)", expr)), Fraction(0))
    return f"{f.numerator}/{f.denominator}"`, gen: '"".join(R.choice(["+", "-"]) + f"{R.randint(1, 10)}/{R.randint(1, 10)}" for _ in range(R.randint(1, 5))).lstrip("+")', ex: ['fraction_math(\'-4/4-1/10-8/9-8/7-7/8\') == \'-10097/2520\'', 'fraction_math(\'-2/3-1/4-1/9-5/3\') == \'-97/36\''] }),
  fn({ en: 'Return all fractions strictly between 0 and 1, in lowest terms, with denominator ≤ n, as strings like `"1/2"`. Any order is accepted.', hi: '0 aur 1 ke beech (strictly) ke saare fractions, lowest terms mein, denominator ≤ n, `"1/2"` jaisi strings. Koi bhi kram chalega.', sig: 'simplified_fractions(n)', one: true, mode: 'sorted',
    sol: c`import math

def simplified_fractions(n):
    return [f"{a}/{b}" for b in range(2, n + 1) for a in range(1, b) if math.gcd(a, b) == 1]`, gen: 'R.randint(1, 30)', cases: '[4, 2]' }),
  fn({ en: 'A digit string is "good" if digits at even indices are even (0, 2, 4, 6, 8) and digits at odd indices are prime (2, 3, 5, 7). Count good strings of length n (up to 10¹⁵) modulo 10⁹ + 7.', hi: 'Digit string "good" hai agar even indices ke digits even (0, 2, 4, 6, 8) hon aur odd indices ke digits prime (2, 3, 5, 7). Lambai n (10¹⁵ tak) ki good strings modulo 10⁹ + 7 gino.', sig: 'count_good_numbers(n)', one: true,
    sol: c`def count_good_numbers(n):
    MOD = 10**9 + 7
    return pow(5, (n + 1) // 2, MOD) * pow(4, n // 2, MOD) % MOD`, ref: c`def count_good_numbers(n):
    MOD = 10**9 + 7
    ans = 1
    for i in range(n):
        ans = ans * (5 if i % 2 == 0 else 4) % MOD
    return ans`, gen: 'R.randint(1, 2000)', big: '10**15', limit: 1, ex: ['count_good_numbers(1954) == 309450393', 'count_good_numbers(1373) == 115786095'] }),
  fn({ en: 'Return the length of the smallest number made only of the digit 1 (1, 11, 111, …) that is divisible by k, or −1 if none. Track the remainder only: r = (r·10 + 1) % k; at most k steps.', hi: 'Sirf digit 1 se bane (1, 11, 111, …) sabse chhote number ki lambai jo k se divisible ho, ya −1 agar koi nahi. Sirf remainder rakho: r = (r·10 + 1) % k; zyada se zyada k kadam.', sig: 'smallest_repunit_div(k)', one: true,
    sol: c`def smallest_repunit_div(k):
    r = 0
    for length in range(1, k + 1):
        r = (r * 10 + 1) % k
        if r == 0:
            return length
    return -1`, ref: c`def smallest_repunit_div(k):
    if k % 2 == 0 or k % 5 == 0:
        return -1
    n = 1
    while int("1" * n) % k:
        n += 1
    return n`, gen: 'R.randint(1, 300)', ex: ['smallest_repunit_div(109) == 108', 'smallest_repunit_div(177) == 174'] }),
  fn({ en: 'In one operation pick adjacent i, i+1 and replace one of them by their gcd. Return the minimum operations to make every element 1, or −1 if impossible. (If there are ones, answer = n − ones; else find the shortest subarray with gcd 1, of length L: answer = L − 1 + n − 1.)', hi: 'Ek operation mein padosi i, i+1 chuno aur unme se ek ko unke gcd se badlo. Har element 1 banane ke kam se kam operations, ya −1 agar namumkin. (Ones hon to jawab = n − ones; warna gcd 1 wala sabse chhota subarray dhoondho, lambai L: jawab = L − 1 + n − 1.)', sig: 'min_ops_to_ones(nums)', one: true,
    sol: c`import math

def min_ops_to_ones(nums):
    n = len(nums)
    ones = nums.count(1)
    if ones:
        return n - ones
    best = None
    for i in range(n):
        g = 0
        for j in range(i, n):
            g = math.gcd(g, nums[j])
            if g == 1:
                if best is None or j - i < best:
                    best = j - i
                break
    return -1 if best is None else best + n - 1`, gen: '[R.randint(1, 12) * R.choice([1, 2]) for _ in range(R.randint(1, 7))]', ex: ['min_ops_to_ones([14, 18, 10, 16, 2, 7, 16]) == 7', 'min_ops_to_ones([18, 24, 10, 14, 16, 10]) == -1'] }),
  fn({ en: 'Count pairs i < j with nums[i]·nums[j] divisible by k. Fast idea: replace each number by gcd(x, k); two gcd values g1, g2 work iff g1·g2 % k == 0, and there are few distinct divisors of k. Must handle 10⁵ numbers.', hi: 'i < j wale wo jode gino jinme nums[i]·nums[j] k se divisible ho. Tez idea: har number ko gcd(x, k) se badlo; do gcd values g1, g2 tabhi chalti hain jab g1·g2 % k == 0, aur k ke distinct divisors kam hote hain. 10⁵ numbers sambhaalne hain.', sig: 'count_pairs_div(nums, k)',
    sol: c`import math
from collections import Counter

def count_pairs_div(nums, k):
    cnt = Counter(math.gcd(x, k) for x in nums)
    keys = list(cnt)
    total = 0
    for i, a in enumerate(keys):
        for b in keys[i:]:
            if a * b % k == 0:
                if a == b:
                    total += cnt[a] * (cnt[a] - 1) // 2
                else:
                    total += cnt[a] * cnt[b]
    return total`, ref: c`def count_pairs_div(nums, k):
    return sum(1 for i in range(len(nums)) for j in range(i + 1, len(nums)) if nums[i] * nums[j] % k == 0)`, gen: '([R.randint(1, 30) for _ in range(R.randint(1, 10))], R.randint(1, 20))', big: '([R.randint(1, 10**5) for _ in range(100000)], 720720)', limit: 3, ex: ['count_pairs_div([15, 19, 26, 21, 21, 17, 21, 29, 10, 18], 17) == 9', 'count_pairs_div([12, 18, 9, 28, 15, 1], 8) == 3'] }),
);
