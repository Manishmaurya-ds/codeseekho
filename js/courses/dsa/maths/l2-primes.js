// DSA › Maths for coding › 2. Primes, sieves and factorisation. Original lesson written for CodeSeekho.
import { c, p, h, tip, warn, ex, show, quiz, mcq, out, fn, lesson } from '../kit.js';

export default lesson('primes', 'Primes, sieves and factorisation', 'Primes, sieves aur factorisation',
  p(`A **prime** is an integer greater than 1 whose only divisors are 1 and itself: 2, 3, 5, 7, 11, 13, … Every integer above 1 is a product of primes in exactly one way (the **fundamental theorem of arithmetic**), so primes are the "atoms" of number theory.

Primes power real systems: **RSA** encryption multiplies two huge primes, hash tables often use a prime size so keys spread evenly, and random-number generators and hashing schemes (like polynomial string hashing) work modulo a large prime such as 10⁹ + 7.

Three techniques cover nearly every coding problem:
1. **Trial division up to √n**: if n has a divisor d > √n, then n/d < √n is also a divisor, so checking up to √n is enough. O(√n) per number.
2. **Sieve of Eratosthenes**: find all primes up to N at once in O(N log log N), almost linear.
3. **Smallest-prime-factor (SPF) sieve**: store each number's smallest prime factor, then factorise any number ≤ N in O(log n).`,
    `**Prime** 1 se bada wo integer hai jiske divisors sirf 1 aur wo khud hain: 2, 3, 5, 7, 11, 13, … Har 1 se bada integer primes ka guna bilkul ek tarah se hai (**fundamental theorem of arithmetic**), isliye primes number theory ke "atoms" hain.

Primes asli systems chalate hain: **RSA** encryption do bahut bade primes ka guna karta hai, hash tables aksar prime size use karti hain taaki keys barabar failein, aur random-number generators aur hashing (jaise polynomial string hashing) 10⁹ + 7 jaise bade prime ke modulo kaam karte hain.

Teen techniques lagbhag har coding problem sambhaalti hain:
1. **√n tak trial division**: agar n ka divisor d > √n hai, to n/d < √n bhi divisor hai, isliye √n tak check kaafi hai. Har number O(√n).
2. **Sieve of Eratosthenes**: N tak ke saare primes ek saath O(N log log N) mein, lagbhag linear.
3. **Smallest-prime-factor (SPF) sieve**: har number ka sabse chhota prime factor rakho, phir N tak ka koi bhi number O(log n) mein factorise karo.`),

  h('Checking one number', 'Ek number check karna'),
  ex('Trial division with the 6k ± 1 trick', '6k ± 1 trick ke saath trial division', c`def is_prime(n):
    if n < 2:
        return False
    if n < 4:
        return True                 # 2 and 3
    if n % 2 == 0 or n % 3 == 0:
        return False
    i = 5
    while i * i <= n:               # only up to sqrt(n)
        if n % i == 0 or n % (i + 2) == 0:
            return False
        i += 6                      # every prime > 3 is 6k - 1 or 6k + 1
    return True

print([x for x in range(30) if is_prime(x)])
print(is_prime(1_000_000_007))`,
    `- Numbers below 2 are not prime; 2 and 3 are.
- After removing multiples of 2 and 3, every remaining candidate has the form 6k ± 1, so we test i and i + 2 and jump by 6: three times fewer checks than testing every number.
- \`i * i <= n\` avoids floating-point \`sqrt\`. For 10⁹ + 7 the loop runs about 5,000 times, instantly.`,
    `- 2 se chhote numbers prime nahi; 2 aur 3 hain.
- 2 aur 3 ke multiples hataane ke baad har bacha candidate 6k ± 1 roop ka hai, isliye i aur i + 2 test karke 6 se kudte hain: har number test karne se teen guna kam checks.
- \`i * i <= n\` floating-point \`sqrt\` se bachata hai. 10⁹ + 7 ke liye loop lagbhag 5,000 baar chalta hai, turant.`),

  h('All primes up to N: the sieve', 'N tak saare primes: sieve'),
  ex('Sieve of Eratosthenes', 'Sieve of Eratosthenes', c`def sieve(n):
    is_p = [True] * (n + 1)
    is_p[0] = is_p[1] = False
    i = 2
    while i * i <= n:
        if is_p[i]:
            for j in range(i * i, n + 1, i):   # cross out multiples, starting at i*i
                is_p[j] = False
        i += 1
    return [x for x in range(n + 1) if is_p[x]]

print(sieve(50))
print(len(sieve(1_000_000)))`,
    `- Start with everything marked prime. For each prime i, cross out i·i, i·i + i, … Smaller multiples like 2·i were already crossed out by smaller primes, which is why we start at i·i.
- Total work is N·(1/2 + 1/3 + 1/5 + …) = O(N log log N). There are **78,498** primes below one million and the sieve finds them in well under a second.
- Faster still in Python: slice assignment \`is_p[i*i::i] = [False] * len(range(i*i, n+1, i))\` does the inner loop in C.`,
    `- Shuru mein sab prime mark karo. Har prime i ke liye i·i, i·i + i, … kaato. 2·i jaise chhote multiples chhote primes pehle hi kaat chuke, isliye i·i se shuru.
- Kul kaam N·(1/2 + 1/3 + 1/5 + …) = O(N log log N). Das lakh se neeche **78,498** primes hain aur sieve unhe ek second se kaafi kam mein dhoondhta hai.
- Python mein aur tez: slice assignment \`is_p[i*i::i] = [False] * len(range(i*i, n+1, i))\` inner loop C mein karta hai.`),
  ex('Smallest prime factor sieve and fast factorisation', 'Smallest prime factor sieve aur tez factorisation', c`def spf_sieve(n):
    spf = list(range(n + 1))            # spf[x] = smallest prime factor of x
    i = 2
    while i * i <= n:
        if spf[i] == i:                 # i is prime
            for j in range(i * i, n + 1, i):
                if spf[j] == j:
                    spf[j] = i
        i += 1
    return spf

spf = spf_sieve(100)
def factorise(x):
    out = []
    while x > 1:
        out.append(spf[x])
        x //= spf[x]
    return out

print(factorise(84), factorise(97), factorise(64))`,
    `- The SPF sieve is the same loop but records *which* prime crossed each number out first: its smallest prime factor.
- To factorise x, repeatedly divide by spf[x]. Each step at least halves x, so it takes O(log x) steps: 84 = 2·2·3·7.
- Use it when you must factorise many numbers (say 10⁵ queries up to 10⁶): one sieve, then each query is almost free.`,
    `- SPF sieve wahi loop hai lekin record karta hai ki *kis* prime ne har number ko pehle kaata: uska sabse chhota prime factor.
- x factorise karne ke liye baar-baar spf[x] se bhaag do. Har kadam x ko kam se kam aadha karta hai, isliye O(log x) kadam: 84 = 2·2·3·7.
- Jab bahut saare numbers factorise karne hon (maan lo 10⁶ tak ke 10⁵ queries) tab use karo: ek sieve, phir har query lagbhag muft.`),
  tip(`From a factorisation n = p₁^a₁ · p₂^a₂ · … you get everything: the number of divisors is (a₁ + 1)(a₂ + 1)…, the sum of divisors is Π (p^(a+1) − 1)/(p − 1), and Euler's totient φ(n) = n · Π (1 − 1/p) counts the numbers ≤ n that share no factor with n.`,
    `Factorisation n = p₁^a₁ · p₂^a₂ · … se sab milta hai: divisors ki ginti (a₁ + 1)(a₂ + 1)…, divisors ka jod Π (p^(a+1) − 1)/(p − 1), aur Euler ka totient φ(n) = n · Π (1 − 1/p) un numbers ko ginta hai jo ≤ n hain aur n ke saath koi factor share nahi karte.`),
  warn(`1 is **not** prime, and 2 is the only even prime. Forgetting these two facts is the most common bug in prime problems.`,
    `1 prime **nahi** hai, aur 2 akela even prime hai. Ye do baatein bhoolna prime problems ka sabse aam bug hai.`),

  quiz(
    mcq('Why does trial division stop at √n?', 'Trial division √n par kyun rukta hai?', [['A divisor above √n pairs with one below √n', '√n se upar ka divisor √n se neeche wale ke saath jodi banata hai'], ['Primes are rare above √n', '√n se upar primes kam hain'], ['To save memory', 'Memory bachane ke liye']], 0, 'd · (n/d) = n, so one of them is ≤ √n.', 'd · (n/d) = n, isliye ek ≤ √n hai.'),
    mcq('Time complexity of the sieve of Eratosthenes up to N?', 'N tak sieve of Eratosthenes ki time complexity?', ['O(N log log N)', 'O(N²)', 'O(N √N)', 'O(log N)'], 0, 'Sum of N/p over primes p.', 'Primes p par N/p ka jod.'),
    mcq('Where does the sieve start crossing out multiples of prime i?', 'Sieve prime i ke multiples kahan se kaatna shuru karta hai?', ['i·i', '2·i', 'i + 1', '0'], 0, 'Smaller multiples have a smaller prime factor.', 'Chhote multiples ka chhota prime factor hai.'),
    mcq('How many divisors does 72 = 2³·3² have?', '72 = 2³·3² ke kitne divisors?', ['12', '6', '5', '9'], 0, '(3 + 1)(2 + 1).', '(3 + 1)(2 + 1).'),
    mcq('φ(12)?', 'φ(12)?', ['4', '6', '11', '3'], 0, '1, 5, 7, 11 are coprime to 12.', '1, 5, 7, 11 12 ke coprime hain.'),
    mcq('Which is prime?', 'Kaunsa prime hai?', ['97', '91', '87', '1'], 0, '91 = 7·13, 87 = 3·29.', '91 = 7·13, 87 = 3·29.'),
    out('n, f, d = 60, [], 2\nwhile d * d <= n:\n    while n % d == 0:\n        f.append(d)\n        n //= d\n    d += 1\nif n > 1:\n    f.append(n)\nprint(f)', '[2, 2, 3, 5]', 'Divide out each factor; what remains > 1 is prime.', 'Har factor bhaag se nikaalo; jo > 1 bache wo prime.'),
    out('print(sum(1 for x in range(2, 20) if all(x % d for d in range(2, x))))', 8, '2, 3, 5, 7, 11, 13, 17, 19.', '2, 3, 5, 7, 11, 13, 17, 19.'),
  ),

  h('Practice: primes and factors', 'Practice: primes aur factors'),
  fn({ en: 'Return `True` if n is prime, in O(√n).', hi: 'Agar n prime hai to `True`, O(√n) mein.', sig: 'is_prime(n)', one: true,
    sol: c`def is_prime(n):
    if n < 2:
        return False
    d = 2
    while d * d <= n:
        if n % d == 0:
            return False
        d += 1
    return True`, ref: c`def is_prime(n):
    return n > 1 and all(n % d for d in range(2, n))`, cases: '[-7, 0, 1, 2, 3, 4, 25, 97]', gen: 'R.randint(-5, 3000)', big: '1000000007', limit: 2, ex: ['is_prime(97) is True', 'is_prime(1) is False', 'is_prime(91) is False'] }),
  fn({ en: 'Return the list of all primes ≤ n using the sieve of Eratosthenes (n can be 10⁶).', hi: 'Sieve of Eratosthenes se n tak ke saare primes ki list (n 10⁶ ho sakta hai).', sig: 'sieve(n)', one: true,
    sol: c`def sieve(n):
    if n < 2:
        return []
    is_p = [True] * (n + 1)
    is_p[0] = is_p[1] = False
    i = 2
    while i * i <= n:
        if is_p[i]:
            is_p[i * i::i] = [False] * len(range(i * i, n + 1, i))
        i += 1
    return [x for x in range(n + 1) if is_p[x]]`, ref: c`def sieve(n):
    return [x for x in range(2, n + 1) if all(x % d for d in range(2, int(x ** 0.5) + 1))]`, gen: 'R.randint(0, 500)', big: '1000000', limit: 3, ex: ['sieve(20) == [2, 3, 5, 7, 11, 13, 17, 19]', 'sieve(1) == []'] }),
  fn({ en: 'Return how many primes are **strictly less** than n (n up to 5·10⁶).', hi: 'n se **strictly kam** kitne primes hain (n 5·10⁶ tak).', sig: 'count_primes(n)', one: true,
    sol: c`def count_primes(n):
    if n < 3:
        return 0
    is_p = bytearray([1]) * n
    is_p[0] = is_p[1] = 0
    i = 2
    while i * i < n:
        if is_p[i]:
            is_p[i * i::i] = bytes(len(range(i * i, n, i)))
        i += 1
    return sum(is_p)`, ref: c`def count_primes(n):
    return sum(1 for x in range(2, n) if all(x % d for d in range(2, int(x ** 0.5) + 1)))`, gen: 'R.randint(0, 2000)', big: '5000000', limit: 4, ex: ['count_primes(1181) == 193', 'count_primes(1768) == 274'] }),
  fn({ en: 'Return the prime factorisation of n ≥ 2 as a sorted list of primes with repetition (84 → [2, 2, 3, 7]). O(√n).', hi: 'n ≥ 2 ka prime factorisation dohrav ke saath primes ki sorted list (84 → [2, 2, 3, 7]). O(√n).', sig: 'prime_factors(n)', one: true,
    sol: c`def prime_factors(n):
    out = []
    d = 2
    while d * d <= n:
        while n % d == 0:
            out.append(d)
            n //= d
        d += 1
    if n > 1:
        out.append(n)
    return out`, ref: c`def prime_factors(n):
    out, d = [], 2
    while n > 1:
        if n % d == 0:
            out.append(d)
            n //= d
        else:
            d += 1
    return out`, gen: 'R.randint(2, 20000)', big: '999999999989 * 2', limit: 3, ex: ['prime_factors(84) == [2, 2, 3, 7]', 'prime_factors(97) == [97]'] }),
  fn({ en: 'Return a dict `{prime: exponent}` for n ≥ 2 (360 → {2: 3, 3: 2, 5: 1}).', hi: 'n ≥ 2 ke liye dict `{prime: exponent}` (360 → {2: 3, 3: 2, 5: 1}).', sig: 'factor_counts(n)', one: true,
    sol: c`def factor_counts(n):
    out = {}
    d = 2
    while d * d <= n:
        while n % d == 0:
            out[d] = out.get(d, 0) + 1
            n //= d
        d += 1
    if n > 1:
        out[n] = out.get(n, 0) + 1
    return out`, gen: 'R.randint(2, 100000)', ex: ['factor_counts(360) == {2: 3, 3: 2, 5: 1}'] }),
  fn({ en: 'Return the **largest prime factor** of n ≥ 2 (fast for n up to 10¹²).', hi: 'n ≥ 2 ka **sabse bada prime factor** (n 10¹² tak tez).', sig: 'largest_prime_factor(n)', one: true,
    sol: c`def largest_prime_factor(n):
    last = 1
    d = 2
    while d * d <= n:
        while n % d == 0:
            last = d
            n //= d
        d += 1
    return n if n > 1 else last`, ref: c`def largest_prime_factor(n):
    best, d = 1, 2
    while n > 1:
        if n % d == 0:
            best = d
            n //= d
        else:
            d += 1
    return best`, gen: 'R.randint(2, 50000)', ex: ['largest_prime_factor(13195) == 29', 'largest_prime_factor(600851475143) == 6857'] }),
  fn({ en: 'Return the number of **distinct** prime factors of n ≥ 1 (1 → 0, 12 → 2).', hi: 'n ≥ 1 ke **distinct** prime factors ki ginti (1 → 0, 12 → 2).', sig: 'distinct_prime_count(n)', one: true,
    sol: c`def distinct_prime_count(n):
    count, d = 0, 2
    while d * d <= n:
        if n % d == 0:
            count += 1
            while n % d == 0:
                n //= d
        d += 1
    return count + (1 if n > 1 else 0)`, gen: 'R.randint(1, 10**6)', ex: ['distinct_prime_count(12) == 2', 'distinct_prime_count(30030) == 6'] }),
  fn({ en: 'Return the **smallest prime factor** array `spf` of length n + 1 (spf[0] = 0, spf[1] = 1, spf[x] = smallest prime dividing x). Must handle n = 10⁶.', hi: 'Lambai n + 1 ka **smallest prime factor** array `spf` (spf[0] = 0, spf[1] = 1, spf[x] = x ko divide karne wala sabse chhota prime). n = 10⁶ sambhaalna hai.', sig: 'spf_sieve(n)', one: true,
    sol: c`def spf_sieve(n):
    spf = list(range(n + 1))
    i = 2
    while i * i <= n:
        if spf[i] == i:
            for j in range(i * i, n + 1, i):
                if spf[j] == j:
                    spf[j] = i
        i += 1
    return spf`, ref: c`def spf_sieve(n):
    out = [0, 1][:n + 1]
    for x in range(2, n + 1):
        d = 2
        while x % d:
            d += 1
        out.append(d)
    return out`, gen: 'R.randint(1, 300)', big: '1000000', limit: 4, ex: ['spf_sieve(10) == [0, 1, 2, 3, 2, 5, 2, 7, 2, 3, 2]'] }),
  fn({ en: 'Factorise every number in `nums` (each 2 ≤ x ≤ 10⁶, up to 10⁵ numbers) and return the list of their **largest** prime factors. Build one SPF sieve up to max(nums) first.', hi: '`nums` ke har number (har 2 ≤ x ≤ 10⁶, 10⁵ numbers tak) ko factorise karke unke **sabse bade** prime factors ki list return karo. Pehle max(nums) tak ek SPF sieve banao.', sig: 'largest_factors(nums)', one: true,
    sol: c`def largest_factors(nums):
    n = max(nums)
    spf = list(range(n + 1))
    i = 2
    while i * i <= n:
        if spf[i] == i:
            for j in range(i * i, n + 1, i):
                if spf[j] == j:
                    spf[j] = i
        i += 1
    out = []
    for x in nums:
        best = 1
        while x > 1:
            best = max(best, spf[x])
            x //= spf[x]
        out.append(best)
    return out`, ref: c`def largest_factors(nums):
    out = []
    for n in nums:
        best, d = 1, 2
        while d * d <= n:
            while n % d == 0:
                best, n = d, n // d
            d += 1
        out.append(n if n > 1 else best)
    return out`, gen: '[R.randint(2, 5000) for _ in range(R.randint(1, 8))]', big: '[R.randint(2, 10**6) for _ in range(100000)]', limit: 6, ex: ['largest_factors([84, 97, 64]) == [7, 97, 2]'] }),
  fn({ en: 'Return **Euler\'s totient** φ(n): how many integers in 1..n are coprime to n. Use φ(n) = n · Π(1 − 1/p) over the distinct primes p dividing n, with integer arithmetic.', hi: '**Euler ka totient** φ(n): 1..n mein kitne integers n ke coprime hain. n ko divide karne wale distinct primes p par φ(n) = n · Π(1 − 1/p), integer arithmetic se.', sig: 'phi(n)', one: true,
    sol: c`def phi(n):
    result = n
    d = 2
    while d * d <= n:
        if n % d == 0:
            while n % d == 0:
                n //= d
            result -= result // d
        d += 1
    if n > 1:
        result -= result // n
    return result`, ref: c`import math

def phi(n):
    return sum(1 for k in range(1, n + 1) if math.gcd(k, n) == 1)`, gen: 'R.randint(1, 3000)', ex: ['phi(12) == 4', 'phi(13) == 12', 'phi(1) == 1'] }),
  fn({ en: 'Return the **sum of all divisors** of n ≥ 1 using its factorisation: Π (p^(a+1) − 1) / (p − 1). Fast for n up to 10¹².', hi: 'n ≥ 1 ke **saare divisors ka jod** factorisation se: Π (p^(a+1) − 1) / (p − 1). n 10¹² tak tez.', sig: 'sigma(n)', one: true,
    sol: c`def sigma(n):
    total = 1
    d = 2
    while d * d <= n:
        if n % d == 0:
            power = 1
            while n % d == 0:
                n //= d
                power *= d
            total *= (power * d - 1) // (d - 1)
        d += 1
    if n > 1:
        total *= n + 1
    return total`, ref: c`def sigma(n):
    return sum(d for d in range(1, n + 1) if n % d == 0)`, gen: 'R.randint(1, 3000)', ex: ['sigma(12) == 28', 'sigma(1) == 1', 'sigma(360) == 1170'] }),
  fn({ en: 'Return the n-th prime (1-indexed: nth_prime(1) = 2), for n up to 10⁵. Sieve up to a bound that is big enough (n·(ln n + ln ln n) works for n ≥ 6).', hi: 'n-va prime (1-indexed: nth_prime(1) = 2), n 10⁵ tak. Kaafi bade bound tak sieve karo (n ≥ 6 ke liye n·(ln n + ln ln n) chalta hai).', sig: 'nth_prime(n)', one: true,
    sol: c`import math

def nth_prime(n):
    limit = 15 if n < 6 else int(n * (math.log(n) + math.log(math.log(n)))) + 1
    is_p = bytearray([1]) * (limit + 1)
    is_p[0] = is_p[1] = 0
    i = 2
    while i * i <= limit:
        if is_p[i]:
            is_p[i * i::i] = bytes(len(range(i * i, limit + 1, i)))
        i += 1
    count = 0
    for x in range(limit + 1):
        if is_p[x]:
            count += 1
            if count == n:
                return x`, ref: c`def nth_prime(n):
    x, count = 1, 0
    while count < n:
        x += 1
        if all(x % d for d in range(2, int(x ** 0.5) + 1)):
            count += 1
    return x`, gen: 'R.randint(1, 300)', ex: ['nth_prime(1) == 2', 'nth_prime(6) == 13', 'nth_prime(1000) == 7919'] }),
  fn({ en: 'In `[left, right]`, return `[p, q]`, the two consecutive primes with the smallest gap (the first such pair if tied), or `[-1, -1]` if there are fewer than two primes.', hi: '`[left, right]` mein `[p, q]` return karo, sabse chhote gap wale do lagaatar primes (barabari mein pehli jodi), ya do se kam primes hon to `[-1, -1]`.', sig: 'closest_primes(left, right)',
    sol: c`def closest_primes(left, right):
    is_p = [True] * (right + 1)
    is_p[0] = False
    if right >= 1:
        is_p[1] = False
    i = 2
    while i * i <= right:
        if is_p[i]:
            for j in range(i * i, right + 1, i):
                is_p[j] = False
        i += 1
    primes = [x for x in range(left, right + 1) if is_p[x]]
    best = [-1, -1]
    for a, b in zip(primes, primes[1:]):
        if best[0] == -1 or b - a < best[1] - best[0]:
            best = [a, b]
    return best`, gen: '(lambda a: (a, a + R.randint(0, 60)))(R.randint(1, 2000))', ex: ['closest_primes(1885, 1943) == [1931, 1933]', 'closest_primes(1567, 1576) == [1567, 1571]'] }),
  fn({ en: 'Goldbach: every even n ≥ 4 is a sum of two primes. Return `[p, q]` with p ≤ q, p + q = n and **p as small as possible**.', hi: 'Goldbach: har even n ≥ 4 do primes ka jod hai. `[p, q]` return karo jahan p ≤ q, p + q = n aur **p jitna ho sake chhota**.', sig: 'goldbach(n)', one: true,
    sol: c`def goldbach(n):
    def is_prime(x):
        if x < 2:
            return False
        d = 2
        while d * d <= x:
            if x % d == 0:
                return False
            d += 1
        return True
    p = 2
    while not (is_prime(p) and is_prime(n - p)):
        p += 1
    return [p, n - p]`, gen: '2 * R.randint(2, 50000)', ex: ['goldbach(28) == [5, 23]', 'goldbach(4) == [2, 2]'] }),
  fn({ en: 'Return the list of **twin prime** pairs `(p, p + 2)` with p + 2 ≤ n, in order.', hi: 'p + 2 ≤ n wale **twin prime** jode `(p, p + 2)` kram mein.', sig: 'twin_primes(n)', one: true,
    sol: c`def twin_primes(n):
    is_p = [False, False] + [True] * max(0, n - 1)
    i = 2
    while i * i <= n:
        if is_p[i]:
            for j in range(i * i, n + 1, i):
                is_p[j] = False
        i += 1
    return [(p, p + 2) for p in range(2, n - 1) if is_p[p] and is_p[p + 2]]`, gen: 'R.randint(0, 400)', ex: ['twin_primes(20) == [(3, 5), (5, 7), (11, 13), (17, 19)]'] }),
  fn({ en: 'Count numbers in `[left, right]` whose binary representation has a **prime number of 1-bits**.', hi: '`[left, right]` ke wo numbers gino jinke binary roop mein **1-bits ki ginti prime** ho.', sig: 'prime_set_bits(left, right)',
    sol: c`def prime_set_bits(left, right):
    primes = {2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31}
    return sum(1 for x in range(left, right + 1) if bin(x).count("1") in primes)`, gen: '(lambda a: (a, a + R.randint(0, 500)))(R.randint(1, 10**6))', ex: ['prime_set_bits(749046, 749426) == 167', 'prime_set_bits(548356, 548725) == 108'] }),
  fn({ en: 'Count the permutations of 1..n in which every prime number sits at a prime index (1-indexed). Answer modulo 10⁹ + 7. (Primes go to prime slots: p! · (n − p)!.)', hi: '1..n ki wo permutations gino jinme har prime number prime index (1-indexed) par ho. Jawab modulo 10⁹ + 7. (Primes prime jagahon par: p! · (n − p)!.)', sig: 'prime_arrangements(n)', one: true,
    sol: c`def prime_arrangements(n):
    MOD = 10**9 + 7
    p = sum(1 for x in range(2, n + 1) if all(x % d for d in range(2, int(x ** 0.5) + 1)))
    ans = 1
    for k in range(1, p + 1):
        ans = ans * k % MOD
    for k in range(1, n - p + 1):
        ans = ans * k % MOD
    return ans`, gen: 'R.randint(1, 100)', ex: ['prime_arrangements(57) == 541336889', 'prime_arrangements(33) == 610613205'] }),
  fn({ en: 'Return the largest prime on either diagonal of the square matrix `nums` (0 if none).', hi: 'Square matrix `nums` ke kisi bhi diagonal par sabse bada prime (koi na ho to 0).', sig: 'diagonal_prime(nums)', one: true,
    sol: c`def diagonal_prime(nums):
    def is_prime(x):
        if x < 2:
            return False
        d = 2
        while d * d <= x:
            if x % d == 0:
                return False
            d += 1
        return True
    n = len(nums)
    best = 0
    for i in range(n):
        for x in (nums[i][i], nums[i][n - 1 - i]):
            if x > best and is_prime(x):
                best = x
    return best`, gen: '(lambda n: [[R.randint(1, 200) for _ in range(n)] for _ in range(n)])(R.randint(1, 6))', ex: ['diagonal_prime([[66, 135, 22], [135, 39, 41], [71, 51, 77]]) == 71', 'diagonal_prime([[142, 63], [159, 101]]) == 101'] }),
  fn({ en: 'Return the number of distinct primes that divide the **product** of all numbers in `nums` (don\'t compute the product: union the prime sets).', hi: '`nums` ke saare numbers ke **guna** ko divide karne wale distinct primes ki ginti (guna mat nikaalo: prime sets ka union lo).', sig: 'distinct_primes_product(nums)', one: true,
    sol: c`def distinct_primes_product(nums):
    primes = set()
    for n in nums:
        d = 2
        while d * d <= n:
            while n % d == 0:
                primes.add(d)
                n //= d
            d += 1
        if n > 1:
            primes.add(n)
    return len(primes)`, gen: '[R.randint(2, 1000) for _ in range(R.randint(1, 8))]', ex: ['distinct_primes_product([189, 933, 340, 555, 137, 172, 275, 369]) == 11', 'distinct_primes_product([798, 730, 166, 120, 604]) == 8'] }),
  fn({ en: 'For each number in `nums` that has **exactly four** divisors, add up its divisors; return the total (0 if none).', hi: '`nums` ke har us number ke liye jiske **bilkul chaar** divisors hon, uske divisors jodo; kul jod return karo (koi na ho to 0).', sig: 'sum_four_divisors(nums)', one: true,
    sol: c`def sum_four_divisors(nums):
    total = 0
    for n in nums:
        divs = set()
        d = 1
        while d * d <= n:
            if n % d == 0:
                divs.add(d)
                divs.add(n // d)
                if len(divs) > 4:
                    break
            d += 1
        if len(divs) == 4:
            total += sum(divs)
    return total`, gen: '[R.randint(1, 500) for _ in range(R.randint(1, 8))]', ex: ['sum_four_divisors([114, 316, 482, 449, 394, 334, 180, 168]) == 1824', 'sum_four_divisors([272, 452, 132, 479, 452]) == 0'] }),
  fn({ en: 'A notepad holds one "A". Each step you may **Copy All** or **Paste**. Return the minimum steps to get exactly n "A"s. (It equals the sum of n\'s prime factors.)', hi: 'Notepad mein ek "A" hai. Har kadam **Copy All** ya **Paste** kar sakte ho. Bilkul n "A" paane ke kam se kam kadam. (Ye n ke prime factors ka jod hai.)', sig: 'min_steps(n)', one: true,
    sol: c`def min_steps(n):
    steps, d = 0, 2
    while n > 1:
        while n % d == 0:
            steps += d
            n //= d
        d += 1
    return steps`, ref: c`def min_steps(n):
    dp = [0] * (n + 1)
    for i in range(2, n + 1):
        dp[i] = i
        for j in range(2, i):
            if i % j == 0:
                dp[i] = min(dp[i], dp[j] + i // j)
    return dp[n]`, gen: 'R.randint(1, 300)', ex: ['min_steps(131) == 131', 'min_steps(223) == 223'] }),
  fn({ en: 'Repeatedly replace n by the sum of its prime factors (with repetition) until it stops changing; return the final value. (n ≥ 2.)', hi: 'n ko uske prime factors (dohrav samet) ke jod se tab tak badlo jab tak wo badalna band na kare; aakhri value return karo. (n ≥ 2.)', sig: 'smallest_value(n)', one: true,
    sol: c`def smallest_value(n):
    while True:
        x, total, d = n, 0, 2
        while d * d <= x:
            while x % d == 0:
                total += d
                x //= d
            d += 1
        if x > 1:
            total += x
        if total == n:
            return n
        n = total`, gen: 'R.randint(2, 10**5)', ex: ['smallest_value(22391) == 22391', 'smallest_value(92683) == 92683'] }),
  fn({ en: 'Return the smallest number ≥ n that is both prime and a palindrome (n ≤ 10⁷). Note every even-length palindrome is divisible by 11, so you can skip 8-digit numbers.', hi: 'n (≤ 10⁷) se bada ya barabar sabse chhota number jo prime aur palindrome dono ho. Dhyaan: har even-length palindrome 11 se divisible hai, isliye 8-digit numbers chhod sakte ho.', sig: 'prime_palindrome(n)', one: true,
    sol: c`def prime_palindrome(n):
    def is_prime(x):
        if x < 2:
            return False
        d = 2
        while d * d <= x:
            if x % d == 0:
                return False
            d += 1
        return True
    while True:
        s = str(n)
        if s == s[::-1] and is_prime(n):
            return n
        n += 1
        if 10**7 < n < 10**8:
            n = 10**8`, gen: 'R.randint(1, 20000)', ex: ['prime_palindrome(12977) == 13331', 'prime_palindrome(17746) == 17971'] }),
  fn({ en: 'Return `True` if n is a **semiprime**: a product of exactly two primes (not necessarily distinct): 4, 6, 9, 10, 14, 15, …', hi: 'Agar n **semiprime** hai to `True`: bilkul do primes ka guna (alag hona zaroori nahi): 4, 6, 9, 10, 14, 15, …', sig: 'is_semiprime(n)', one: true,
    sol: c`def is_semiprime(n):
    count, d = 0, 2
    while d * d <= n and count < 3:
        while n % d == 0:
            n //= d
            count += 1
        d += 1
    if n > 1:
        count += 1
    return count == 2`, gen: 'R.randint(1, 5000)', ex: ['is_semiprime(15) is True', 'is_semiprime(12) is False', 'is_semiprime(49) is True'] }),
  fn({ en: 'Return all primes in `[lo, hi]` where hi can be up to 10¹² but hi − lo ≤ 10⁵, using a **segmented sieve**: sieve primes up to √hi, then cross out their multiples inside the window.', hi: '`[lo, hi]` ke saare primes jahan hi 10¹² tak ho sakta hai lekin hi − lo ≤ 10⁵, **segmented sieve** se: √hi tak primes sieve karo, phir window ke andar unke multiples kaato.', sig: 'primes_in_range(lo, hi)',
    sol: c`import math

def primes_in_range(lo, hi):
    root = math.isqrt(hi)
    base = [True] * (root + 1)
    small = []
    for i in range(2, root + 1):
        if base[i]:
            small.append(i)
            for j in range(i * i, root + 1, i):
                base[j] = False
    lo = max(lo, 2)
    if lo > hi:
        return []
    seg = [True] * (hi - lo + 1)
    for p in small:
        start = max(p * p, (lo + p - 1) // p * p)
        for j in range(start, hi + 1, p):
            seg[j - lo] = False
    return [lo + i for i, ok in enumerate(seg) if ok]`, ref: c`def primes_in_range(lo, hi):
    return [x for x in range(max(lo, 2), hi + 1) if all(x % d for d in range(2, int(x ** 0.5) + 1))]`, gen: '(lambda a: (a, a + R.randint(0, 300)))(R.randint(0, 20000))', ex: ['primes_in_range(10, 30) == [11, 13, 17, 19, 23, 29]', 'primes_in_range(10**9, 10**9 + 100) == [1000000007, 1000000009, 1000000021, 1000000033, 1000000087, 1000000093, 1000000097]'] }),
  fn({ en: 'Deterministic **Miller–Rabin** primality test for n < 3.3·10²⁴: write n − 1 = d·2^s, and for each base a in (2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37) check that a^d ≡ 1 or a^(d·2^r) ≡ −1 (mod n) for some r < s. Use `pow(a, d, n)`.', hi: 'n < 3.3·10²⁴ ke liye deterministic **Miller–Rabin** primality test: n − 1 = d·2^s likho, aur har base a in (2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37) ke liye check karo ki a^d ≡ 1 ya kisi r < s ke liye a^(d·2^r) ≡ −1 (mod n). `pow(a, d, n)` use karo.', sig: 'miller_rabin(n)', one: true,
    sol: c`def miller_rabin(n):
    if n < 2:
        return False
    bases = (2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37)
    for p in bases:
        if n % p == 0:
            return n == p
    d, s = n - 1, 0
    while d % 2 == 0:
        d //= 2
        s += 1
    for a in bases:
        x = pow(a, d, n)
        if x in (1, n - 1):
            continue
        for _ in range(s - 1):
            x = x * x % n
            if x == n - 1:
                break
        else:
            return False
    return True`, ref: c`def miller_rabin(n):
    if n > 10**10:   # Fermat test is enough for the examples used here
        return all(pow(a, n - 1, n) == 1 for a in (2, 3, 5, 7))
    return n > 1 and all(n % d for d in range(2, int(n ** 0.5) + 1))`, gen: 'R.randint(0, 10**6)', ex: ['miller_rabin(561) is False', 'miller_rabin(1000000007) is True', 'miller_rabin(2**61 - 1) is True', 'miller_rabin((2**31 - 1) * (2**61 - 1)) is False'] }),
  fn({ en: 'Return the count of numbers in 1..n that are **square-free** (not divisible by any p² for prime p). n ≤ 10⁵.', hi: '1..n ke wo numbers gino jo **square-free** hain (kisi prime p ke p² se divisible nahi). n ≤ 10⁵.', sig: 'count_square_free(n)', one: true,
    sol: c`def count_square_free(n):
    ok = [True] * (n + 1)
    k = 2
    while k * k <= n:
        for j in range(k * k, n + 1, k * k):
            ok[j] = False
        k += 1
    return sum(ok[1:])`, ref: c`def count_square_free(n):
    return sum(1 for x in range(1, n + 1) if all(x % (d * d) for d in range(2, int(x ** 0.5) + 1)))`, gen: 'R.randint(1, 2000)', ex: ['count_square_free(10) == 7', 'count_square_free(1000) == 608'] }),
  fn({ en: 'Return the number of divisors of n! (n ≤ 1000), modulo 10⁹ + 7. The exponent of prime p in n! is n//p + n//p² + … (Legendre\'s formula).', hi: 'n! (n ≤ 1000) ke divisors ki ginti, modulo 10⁹ + 7. n! mein prime p ka exponent n//p + n//p² + … hai (Legendre ka formula).', sig: 'divisors_of_factorial(n)', one: true,
    sol: c`def divisors_of_factorial(n):
    MOD = 10**9 + 7
    ans = 1
    for p in range(2, n + 1):
        if all(p % d for d in range(2, int(p ** 0.5) + 1)):
            e, q = 0, p
            while q <= n:
                e += n // q
                q *= p
            ans = ans * (e + 1) % MOD
    return ans`, ref: c`import math

def divisors_of_factorial(n):
    x = math.factorial(n)
    count, d = 1, 2
    while d * d <= x and d <= n:
        e = 0
        while x % d == 0:
            x //= d
            e += 1
        count *= e + 1
        d += 1
    if x > 1:
        count *= 2
    return count % (10**9 + 7)`, gen: 'R.randint(0, 60)', ex: ['divisors_of_factorial(4) == 8', 'divisors_of_factorial(5) == 16'] }),
);
