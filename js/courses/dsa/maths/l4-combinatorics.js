// DSA › Maths for coding › 4. Counting: permutations, combinations and the contribution technique. Original lesson.
import { c, p, h, tip, warn, ex, show, quiz, mcq, out, fn, lesson } from '../kit.js';

export default lesson('combinatorics', 'Counting: permutations, combinations and clever counting', 'Ginti: permutations, combinations aur hoshiyaar counting',
  p(`Many problems ask "how many ways…?" and the answer is far too large to list. **Combinatorics** counts without listing. The core rules:

- **Product rule**: if a choice has a options and an independent second choice has b, together there are a · b. Passwords of 4 digits: 10⁴.
- **Sum rule**: if you do one thing OR another (not both), add the counts.
- **Permutations** (order matters): arranging r of n distinct items = n! / (n − r)!, written P(n, r).
- **Combinations** (order doesn't matter): choosing r of n = C(n, r) = n! / (r! (n − r)!). C(5, 2) = 10.
- **Pascal's rule**: C(n, r) = C(n − 1, r − 1) + C(n − 1, r): either item n is chosen or it isn't. This builds Pascal's triangle and is a tiny DP.
- **Stars and bars**: putting n identical items into k boxes = C(n + k − 1, k − 1).
- **Inclusion–exclusion**: |A ∪ B| = |A| + |B| − |A ∩ B|, extended with alternating signs for more sets.

In code, counts are usually needed **modulo a prime** p = 10⁹ + 7. Precompute factorials fact[i] and their inverses inv_fact[i] once in O(N); then each C(n, r) = fact[n] · inv_fact[r] · inv_fact[n − r] is O(1).

The **contribution technique** flips a sum around: instead of looping over all subarrays (O(n²)), ask "in how many subarrays does element i appear?" (answer: (i + 1)(n − i)) and add element i's contribution once. This turns many O(n²) or O(2ⁿ) sums into O(n).`,
    `Bahut problems "kitne tareeke…?" poochhte hain aur jawab list karne ke liye bahut bada hota hai. **Combinatorics** bina list kiye ginta hai. Mool niyam:

- **Product rule**: agar ek choice ke a vikalp hain aur ek independent doosri choice ke b, to saath mein a · b. 4 digit ke passwords: 10⁴.
- **Sum rule**: agar ek kaam YA doosra karte ho (dono nahi), to ginti jodo.
- **Permutations** (kram maayne rakhta hai): n distinct items mein se r ko sajaana = n! / (n − r)!, P(n, r) likhte hain.
- **Combinations** (kram maayne nahi): n mein se r chunna = C(n, r) = n! / (r! (n − r)!). C(5, 2) = 10.
- **Pascal ka niyam**: C(n, r) = C(n − 1, r − 1) + C(n − 1, r): item n chuna gaya ya nahi. Isse Pascal ka triangle banta hai aur ye ek chhota DP hai.
- **Stars and bars**: n ek jaise items ko k boxes mein daalna = C(n + k − 1, k − 1).
- **Inclusion–exclusion**: |A ∪ B| = |A| + |B| − |A ∩ B|, zyada sets ke liye badalte signs ke saath.

Code mein ginti aksar **ek prime p = 10⁹ + 7 ke modulo** chahiye. Factorials fact[i] aur unke inverses inv_fact[i] ek baar O(N) mein pehle nikaal lo; phir har C(n, r) = fact[n] · inv_fact[r] · inv_fact[n − r] O(1) hai.

**Contribution technique** jod ko palat deti hai: saare subarrays par loop (O(n²)) ke bajaye poochho "element i kitne subarrays mein aata hai?" (jawab: (i + 1)(n − i)) aur element i ka yogdaan ek baar jodo. Isse kai O(n²) ya O(2ⁿ) jod O(n) ban jaate hain.`),

  h('nCr: exact, Pascal and modulo a prime', 'nCr: exact, Pascal aur prime ke modulo'),
  ex('Three ways to compute C(n, r)', 'C(n, r) nikaalne ke teen tareeke', c`import math

def ncr_exact(n, r):
    if r < 0 or r > n:
        return 0
    r = min(r, n - r)
    result = 1
    for i in range(1, r + 1):
        result = result * (n - r + i) // i   # stays an integer at every step
    return result

def pascal(rows):
    tri = [[1]]
    for _ in range(rows - 1):
        prev = tri[-1]
        tri.append([1] + [prev[i] + prev[i + 1] for i in range(len(prev) - 1)] + [1])
    return tri

MOD = 10**9 + 7
N = 10**5
fact = [1] * (N + 1)
for i in range(1, N + 1):
    fact[i] = fact[i - 1] * i % MOD
inv_fact = [1] * (N + 1)
inv_fact[N] = pow(fact[N], MOD - 2, MOD)      # one inverse...
for i in range(N, 0, -1):
    inv_fact[i - 1] = inv_fact[i] * i % MOD    # ...then walk down

def ncr_mod(n, r):
    if r < 0 or r > n:
        return 0
    return fact[n] * inv_fact[r] % MOD * inv_fact[n - r] % MOD

print(ncr_exact(52, 5), math.comb(52, 5))
print(pascal(5))
print(ncr_mod(100000, 50000))`,
    `- **ncr_exact** multiplies and divides alternately; after step i the value is C(n − r + i, i), always an integer, so \`//\` is exact. There are 2,598,960 five-card poker hands.
- **pascal** builds each row from the one above with Pascal's rule.
- **ncr_mod**: fact[i] = i! mod p. Instead of n separate inverses, take one inverse of fact[N] with Fermat, then 1/(i − 1)! = i / i!, walking down. After O(N) setup, every query is O(1).`,
    `- **ncr_exact** baari-baari guna aur bhaag karta hai; step i ke baad value C(n − r + i, i) hai, hamesha integer, isliye \`//\` sateek hai. Paanch patton ke 2,598,960 poker hands hote hain.
- **pascal** har row upar wali se Pascal ke niyam se banata hai.
- **ncr_mod**: fact[i] = i! mod p. n alag inverses ke bajaye fact[N] ka ek inverse Fermat se lo, phir 1/(i − 1)! = i / i!, neeche chalte hue. O(N) setup ke baad har query O(1).`),

  h('The contribution technique', 'Contribution technique'),
  ex('Sum of all subarray sums in O(n)', 'Saare subarray sums ka jod O(n) mein', c`def brute(a):
    n = len(a)
    return sum(sum(a[i:j + 1]) for i in range(n) for j in range(i, n))

def fast(a):
    n = len(a)
    # a[i] is inside every subarray that starts at 0..i and ends at i..n-1
    return sum(x * (i + 1) * (n - i) for i, x in enumerate(a))

a = [1, 2, 3]
print(brute(a), fast(a))   # subarrays: 1, 2, 3, 1+2, 2+3, 1+2+3`,
    `- A subarray containing index i must start at one of i + 1 places (0..i) and end at one of n − i places (i..n − 1): (i + 1)(n − i) subarrays by the product rule.
- So a[i] contributes a[i]·(i + 1)(n − i). For [1, 2, 3]: 1·3 + 2·4 + 3·3 = 20, matching the brute force.
- The same idea answers "sum of XOR of all subsets", "vowels in all substrings", and many hard problems where you count how often each element is the minimum or maximum.`,
    `- Index i wala subarray i + 1 jagahon (0..i) mein se kahin shuru aur n − i jagahon (i..n − 1) mein se kahin khatam hona chahiye: product rule se (i + 1)(n − i) subarrays.
- Isliye a[i] ka yogdaan a[i]·(i + 1)(n − i). [1, 2, 3] ke liye: 1·3 + 2·4 + 3·3 = 20, brute force se mel.
- Yahi idea "saare subsets ke XOR ka jod", "saare substrings mein vowels" aur kai hard problems ka jawab hai jahan gino ki har element kitni baar minimum ya maximum hai.`),
  tip(`Python has \`math.comb(n, r)\`, \`math.perm(n, r)\` and \`math.factorial(n)\`, all exact. Use them in real code; the exercises below sometimes forbid them so you practise the formulas.`,
    `Python mein \`math.comb(n, r)\`, \`math.perm(n, r)\` aur \`math.factorial(n)\` hain, sab exact. Asli code mein use karo; neeche kuch exercises inhe mana karti hain taaki aap formulas practise karo.`),

  quiz(
    mcq('In how many ways can 3 people sit in 5 chairs in a row?', '5 kursiyon ki line mein 3 log kitne tareekon se baith sakte hain?', ['60', '10', '125', '15'], 0, 'P(5, 3) = 5·4·3.', 'P(5, 3) = 5·4·3.'),
    mcq('How many ways to choose a team of 3 from 5 people?', '5 logon mein se 3 ki team kitne tareekon se?', ['10', '60', '15', '20'], 0, 'C(5, 3) = 10; order doesn\'t matter.', 'C(5, 3) = 10; kram maayne nahi.'),
    mcq('Ways to put 5 identical balls into 3 boxes (boxes may be empty)?', '5 ek jaisi gendein 3 boxes mein (box khaali ho sakte hain)?', ['21', '15', '243', '10'], 0, 'Stars and bars: C(7, 2).', 'Stars and bars: C(7, 2).'),
    mcq('Numbers 1..100 divisible by 2 or 3?', '1..100 mein 2 ya 3 se divisible numbers?', ['67', '83', '50', '33'], 0, '50 + 33 − 16.', '50 + 33 − 16.'),
    mcq('Distinct arrangements of the letters of "AABB"?', '"AABB" ke letters ke distinct arrangements?', ['6', '24', '4', '12'], 0, '4! / (2!·2!).', '4! / (2!·2!).'),
    mcq('In how many subarrays of an array of length 5 does index 2 appear?', 'Lambai 5 ke array ke kitne subarrays mein index 2 aata hai?', ['9', '6', '15', '5'], 0, '(2 + 1)·(5 − 2).', '(2 + 1)·(5 − 2).'),
    out('import math\nprint(math.comb(6, 2), math.perm(6, 2), math.comb(3, 5))', '15 30 0', 'C(n, r) is 0 when r > n.', 'r > n ho to C(n, r) 0.'),
    out('row = [1]\nfor _ in range(4):\n    row = [1] + [row[i] + row[i + 1] for i in range(len(row) - 1)] + [1]\nprint(row)', '[1, 4, 6, 4, 1]', 'Row 4 of Pascal\'s triangle.', 'Pascal triangle ki row 4.'),
  ),

  h('Practice: counting', 'Practice: counting'),
  fn({ en: 'Return C(n, r) exactly with the multiplicative formula (0 if r < 0 or r > n). Don\'t use `math.comb`/`factorial`.', hi: 'Multiplicative formula se exact C(n, r) (r < 0 ya r > n ho to 0). `math.comb`/`factorial` nahi.', sig: 'ncr(n, r)', forbid: ['comb', 'factorial', 'math'],
    sol: c`def ncr(n, r):
    if r < 0 or r > n:
        return 0
    r = min(r, n - r)
    result = 1
    for i in range(1, r + 1):
        result = result * (n - r + i) // i
    return result`, ref: c`import math

def ncr(n, r):
    return math.comb(n, r) if 0 <= r <= n else 0`, gen: '(R.randint(0, 60), R.randint(-2, 62))', ex: ['ncr(5, 2) == 10', 'ncr(52, 5) == 2598960', 'ncr(3, 5) == 0'] }),
  fn({ en: 'Return P(n, r) = n! / (n − r)!, the number of ordered arrangements of r out of n items (0 if r > n). Don\'t use `math`.', hi: 'P(n, r) = n! / (n − r)!, n items mein se r ke kram wale arrangements (r > n ho to 0). `math` nahi.', sig: 'npr(n, r)', forbid: ['math'],
    sol: c`def npr(n, r):
    if r > n:
        return 0
    result = 1
    for k in range(n - r + 1, n + 1):
        result *= k
    return result`, ref: c`import math

def npr(n, r):
    return math.perm(n, r)`, gen: '(R.randint(0, 30), R.randint(0, 32))', ex: ['npr(5, 3) == 60', 'npr(4, 0) == 1'] }),
  fn({ en: 'Return the first `num_rows` rows of Pascal\'s triangle.', hi: 'Pascal triangle ki pehli `num_rows` rows.', sig: 'generate_pascal(num_rows)', one: true,
    sol: c`def generate_pascal(num_rows):
    tri = []
    for r in range(num_rows):
        row = [1] * (r + 1)
        for i in range(1, r):
            row[i] = tri[r - 1][i - 1] + tri[r - 1][i]
        tri.append(row)
    return tri`, ref: c`import math

def generate_pascal(num_rows):
    return [[math.comb(r, i) for i in range(r + 1)] for r in range(num_rows)]`, gen: 'R.randint(0, 25)', ex: ['generate_pascal(4) == [[1], [1, 1], [1, 2, 1], [1, 3, 3, 1]]', 'generate_pascal(3) == [[1], [1, 1], [1, 2, 1]]'] }),
  fn({ en: 'Return row `k` (0-indexed) of Pascal\'s triangle using O(k) extra space (update one list from right to left).', hi: 'Pascal triangle ki row `k` (0-indexed) O(k) extra space se (ek list right se left update karo).', sig: 'pascal_row(k)', one: true,
    sol: c`def pascal_row(k):
    row = [1] * (k + 1)
    for r in range(2, k + 1):
        for i in range(r - 1, 0, -1):
            row[i] += row[i - 1]
    return row`, ref: c`import math

def pascal_row(k):
    return [math.comb(k, i) for i in range(k + 1)]`, gen: 'R.randint(0, 40)', ex: ['pascal_row(10) == [1, 10, 45, 120, 210, 252, 210, 120, 45, 10, 1]', 'pascal_row(6) == [1, 6, 15, 20, 15, 6, 1]'] }),
  fn({ en: 'Answer many queries C(n, r) mod 10⁹ + 7 for n up to 10⁵ (up to 10⁵ queries). Precompute factorials and inverse factorials once, then answer each query in O(1). Return the list of answers.', hi: 'n 10⁵ tak ke bahut saare queries C(n, r) mod 10⁹ + 7 (10⁵ queries tak). Factorials aur inverse factorials ek baar pehle nikaalo, phir har query O(1) mein. Jawabon ki list return karo.', sig: 'ncr_queries(queries)', one: true,
    sol: c`def ncr_queries(queries):
    MOD = 10**9 + 7
    N = max((n for n, _ in queries), default=0)
    fact = [1] * (N + 1)
    for i in range(1, N + 1):
        fact[i] = fact[i - 1] * i % MOD
    inv = [1] * (N + 1)
    inv[N] = pow(fact[N], MOD - 2, MOD)
    for i in range(N, 0, -1):
        inv[i - 1] = inv[i] * i % MOD
    out = []
    for n, r in queries:
        out.append(0 if r < 0 or r > n else fact[n] * inv[r] % MOD * inv[n - r] % MOD)
    return out`, ref: c`import math

def ncr_queries(queries):
    return [math.comb(n, r) % (10**9 + 7) if 0 <= r <= n else 0 for n, r in queries]`, gen: '[(lambda n: (n, R.randint(-1, n + 1)))(R.randint(0, 300)) for _ in range(R.randint(1, 8))]', big: '[(lambda n: (n, R.randint(0, n)))(R.randint(0, 10**5)) for _ in range(10**5)]', limit: 4, ex: ['ncr_queries([(5, 2), (10, 3), (3, 4)]) == [10, 120, 0]', 'ncr_queries([(100000, 50000)]) == [149033233]'] }),
  fn({ en: 'Stars and bars: return the number of ways to give `n` identical sweets to `k` children (k ≥ 1) if every child must get **at least one** sweet. (Give each child one first, then distribute the rest freely.)', hi: 'Stars and bars: `n` ek jaisi mithaiyan `k` bachchon (k ≥ 1) mein baantne ke tareeke agar har bachche ko **kam se kam ek** mile. (Pehle har bachche ko ek do, phir baaki aazaadi se baanto.)', sig: 'distribute_at_least_one(n, k)',
    sol: c`import math

def distribute_at_least_one(n, k):
    return math.comb(n - 1, k - 1) if n >= k else 0`, ref: c`from itertools import product

def distribute_at_least_one(n, k):
    return sum(1 for t in product(range(1, n + 1), repeat=k) if sum(t) == n)`, gen: '(R.randint(0, 9), R.randint(1, 4))', ex: ['distribute_at_least_one(5, 3) == 6', 'distribute_at_least_one(2, 3) == 0'] }),
  fn({ en: 'Return the number of strings of length n made of vowels a, e, i, o, u that are in non-decreasing (sorted) order. (It is choosing a multiset of size n from 5 letters: C(n + 4, 4).)', hi: 'Vowels a, e, i, o, u se bani lambai n ki wo strings jo non-decreasing (sorted) kram mein hon. (Ye 5 letters se size n ka multiset chunna hai: C(n + 4, 4).)', sig: 'count_vowel_strings(n)', one: true,
    sol: c`import math

def count_vowel_strings(n):
    return math.comb(n + 4, 4)`, ref: c`from itertools import combinations_with_replacement

def count_vowel_strings(n):
    return sum(1 for _ in combinations_with_replacement("aeiou", n))`, gen: 'R.randint(1, 12)', ex: ['count_vowel_strings(10) == 1001', 'count_vowel_strings(11) == 1365'] }),
  fn({ en: 'A **derangement** is a permutation where no item stays in its original place. Return D(n) mod 10⁹ + 7 using D(0) = 1, D(1) = 0, D(n) = (n − 1)(D(n − 1) + D(n − 2)).', hi: '**Derangement** wo permutation hai jisme koi item apni asli jagah par na rahe. D(0) = 1, D(1) = 0, D(n) = (n − 1)(D(n − 1) + D(n − 2)) se D(n) mod 10⁹ + 7 return karo.', sig: 'derangements(n)', one: true,
    sol: c`def derangements(n):
    MOD = 10**9 + 7
    a, b = 1, 0          # D(0), D(1)
    if n == 0:
        return 1
    for k in range(2, n + 1):
        a, b = b, (k - 1) * (a + b) % MOD
    return b`, ref: c`from itertools import permutations

def derangements(n):
    if n > 8:
        a, b = 1, 0
        for k in range(2, n + 1):
            a, b = b, (k - 1) * (a + b)
        return (b if n else 1) % (10**9 + 7)
    return sum(1 for p in permutations(range(n)) if all(p[i] != i for i in range(n)))`, gen: 'R.randint(0, 40)', ex: ['derangements(3) == 2', 'derangements(4) == 9', 'derangements(0) == 1'] }),
  fn({ en: 'Inclusion–exclusion: return how many numbers in 1..n are divisible by **at least one** number in `divs` (up to 10 divisors, n up to 10¹⁸). Loop over all non-empty subsets, using the lcm of each subset with sign (−1)^(size+1).', hi: 'Inclusion–exclusion: 1..n mein kitne numbers `divs` ke **kam se kam ek** number se divisible hain (10 divisors tak, n 10¹⁸ tak). Saare non-empty subsets par loop karo, har subset ka lcm aur sign (−1)^(size+1) ke saath.', sig: 'count_divisible_any(n, divs)',
    sol: c`import math

def count_divisible_any(n, divs):
    total = 0
    k = len(divs)
    for mask in range(1, 1 << k):
        l, bits = 1, 0
        for i in range(k):
            if mask >> i & 1:
                l = l // math.gcd(l, divs[i]) * divs[i]
                bits += 1
        total += n // l if bits % 2 else -(n // l)
    return total`, ref: c`def count_divisible_any(n, divs):
    return sum(1 for x in range(1, n + 1) if any(x % d == 0 for d in divs))`, gen: '(R.randint(0, 2000), [R.randint(2, 15) for _ in range(R.randint(1, 4))])', ex: ['count_divisible_any(100, [2, 3]) == 67', 'count_divisible_any(30, [2, 3, 5]) == 22'] }),
  fn({ en: 'Return the k-th (1-indexed) permutation of the digits 1..n in lexicographic order, as a string. Use the factorial number system: the first digit is chosen by (k − 1) // (n − 1)!.', hi: 'Digits 1..n ki lexicographic kram mein k-vi (1-indexed) permutation string ke roop mein. Factorial number system use karo: pehla digit (k − 1) // (n − 1)! se chuna jaata hai.', sig: 'get_permutation(n, k)',
    sol: c`import math

def get_permutation(n, k):
    digits = [str(d) for d in range(1, n + 1)]
    k -= 1
    out = []
    for i in range(n, 0, -1):
        f = math.factorial(i - 1)
        idx, k = divmod(k, f)
        out.append(digits.pop(idx))
    return "".join(out)`, ref: c`from itertools import permutations, islice

def get_permutation(n, k):
    return "".join(map(str, next(islice(permutations(range(1, n + 1)), k - 1, None))))`, gen: '(lambda n: (n, R.randint(1, __import__("math").factorial(n))))(R.randint(1, 7))', ex: ['get_permutation(7, 1896) == \'3567421\'', 'get_permutation(7, 1444) == \'3124675\''] }),
  fn({ en: 'Return the 1-based **rank** of the string `s` (distinct letters) among all its permutations in lexicographic order. For each position, count the unused letters smaller than s[i] and multiply by (remaining)!.', hi: 'String `s` (distinct letters) ka uski saari permutations mein lexicographic kram mein 1-based **rank**. Har position par s[i] se chhote ab tak na use hue letters gino aur (bache hue)! se guna karo.', sig: 'perm_rank(s)', one: true,
    sol: c`import math

def perm_rank(s):
    rank = 1
    n = len(s)
    for i, ch in enumerate(s):
        smaller = sum(1 for x in s[i + 1:] if x < ch)
        rank += smaller * math.factorial(n - 1 - i)
    return rank`, ref: c`from itertools import permutations

def perm_rank(s):
    return sorted("".join(p) for p in permutations(s)).index(s) + 1`, gen: '"".join(R.sample("abcdefg", R.randint(1, 6)))', ex: ['perm_rank("acb") == 2', 'perm_rank("cba") == 6'] }),
  fn({ en: 'Return the number of distinct arrangements of the letters of `word` (letters may repeat): n! / (c₁! · c₂! · …). "MISSISSIPPI" → 34650.', hi: '`word` ke letters (dohra sakte hain) ke distinct arrangements: n! / (c₁! · c₂! · …). "MISSISSIPPI" → 34650.', sig: 'distinct_arrangements(word)', one: true,
    sol: c`import math
from collections import Counter

def distinct_arrangements(word):
    result = math.factorial(len(word))
    for count in Counter(word).values():
        result //= math.factorial(count)
    return result`, ref: c`import math
from collections import Counter

def distinct_arrangements(word):
    left, ways = len(word), 1
    for count in Counter(word).values():
        ways *= math.comb(left, count)   # choose the places for this letter
        left -= count
    return ways`, gen: 'rand_str(R, chars="aabcd", nmax=12)', ex: ['distinct_arrangements("AABB") == 6', 'distinct_arrangements("MISSISSIPPI") == 34650'] }),
  fn({ en: 'Return how many structurally different BSTs store the values 1..n. (Choose the root i: left subtree has i − 1 values, right has n − i. It is the Catalan number C(2n, n)/(n + 1).)', hi: 'Values 1..n rakhne wale kitne structurally alag BSTs hain. (Root i chuno: left subtree mein i − 1 values, right mein n − i. Ye Catalan number C(2n, n)/(n + 1) hai.)', sig: 'num_trees(n)', one: true,
    sol: c`def num_trees(n):
    g = [1] + [0] * n
    for nodes in range(1, n + 1):
        for root in range(1, nodes + 1):
            g[nodes] += g[root - 1] * g[nodes - root]
    return g[n]`, ref: c`import math

def num_trees(n):
    return math.comb(2 * n, n) // (n + 1)`, gen: 'R.randint(0, 19)', ex: ['num_trees(19) == 1767263190', 'num_trees(18) == 477638700'] }),
  fn({ en: 'n orders each have a pickup Pᵢ and a delivery Dᵢ, and Dᵢ must come after Pᵢ. Count valid sequences of all 2n events mod 10⁹ + 7. (Adding order i into a sequence of 2(i − 1) events gives (2i − 1)·i new ways.)', hi: 'n orders ka har ek pickup Pᵢ aur delivery Dᵢ hai, aur Dᵢ Pᵢ ke baad aani chahiye. Saare 2n events ke sahi kram mod 10⁹ + 7 gino. (2(i − 1) events ke kram mein order i jodne se (2i − 1)·i naye tareeke.)', sig: 'count_orders(n)', one: true,
    sol: c`def count_orders(n):
    MOD = 10**9 + 7
    ans = 1
    for i in range(1, n + 1):
        ans = ans * (2 * i - 1) * i % MOD
    return ans`, ref: c`import math

def count_orders(n):
    return math.factorial(2 * n) // 2**n % (10**9 + 7)`, gen: 'R.randint(1, 500)', ex: ['count_orders(349) == 185577098', 'count_orders(446) == 155337953'] }),
  fn({ en: 'You start at `start` on a number line and take exactly k steps of ±1. Count the ways to end at `end`, mod 10⁹ + 7. (You need r right steps with r − (k − r) = end − start.)', hi: 'Number line par `start` se shuru karke bilkul k kadam ±1 lete ho. `end` par khatam hone ke tareeke, mod 10⁹ + 7. (r right kadam chahiye jahan r − (k − r) = end − start.)', sig: 'ways_k_steps(start, end, k)',
    sol: c`import math

def ways_k_steps(start, end, k):
    d = abs(end - start)
    if d > k or (k - d) % 2:
        return 0
    return math.comb(k, (k + d) // 2) % (10**9 + 7)`, ref: c`from functools import lru_cache

def ways_k_steps(start, end, k):
    @lru_cache(maxsize=None)
    def go(pos, left):
        if left == 0:
            return int(pos == end)
        return go(pos + 1, left - 1) + go(pos - 1, left - 1)
    return go(start, k) % (10**9 + 7)`, gen: '(R.randint(1, 10), R.randint(1, 10), R.randint(1, 20))', ex: ['ways_k_steps(10, 10, 18) == 48620', 'ways_k_steps(4, 8, 20) == 125970'] }),
  fn({ en: 'Return the number of diagonals of a convex polygon with n ≥ 3 sides, and the number of triangles you can draw using its vertices, as a tuple `(diagonals, triangles)`.', hi: 'n ≥ 3 bhujaon wale convex polygon ke diagonals ki ginti, aur uske vertices se ban sakne wale triangles ki ginti, tuple `(diagonals, triangles)` ke roop mein.', sig: 'polygon_counts(n)', one: true,
    sol: c`def polygon_counts(n):
    return n * (n - 3) // 2, n * (n - 1) * (n - 2) // 6`, ref: c`from itertools import combinations

def polygon_counts(n):
    diag = sum(1 for a, b in combinations(range(n), 2) if (b - a) % n not in (1, n - 1))
    return diag, sum(1 for _ in combinations(range(n), 3))`, gen: 'R.randint(3, 30)', ex: ['polygon_counts(4) == (2, 4)', 'polygon_counts(6) == (9, 20)'] }),
  fn({ en: 'Contribution technique: return the sum of the sums of **all** subarrays of `nums` in O(n).', hi: 'Contribution technique: `nums` ke **saare** subarrays ke jodon ka jod O(n) mein.', sig: 'sum_all_subarrays(nums)', one: true,
    sol: c`def sum_all_subarrays(nums):
    n = len(nums)
    return sum(x * (i + 1) * (n - i) for i, x in enumerate(nums))`, ref: c`def sum_all_subarrays(nums):
    return sum(sum(nums[i:j + 1]) for i in range(len(nums)) for j in range(i, len(nums)))`, gen: 'rand_list(R, nmax=12)', big: '[R.randint(-10**4, 10**4) for _ in range(200000)]', limit: 2, ex: ['sum_all_subarrays([1, 2, 3]) == 20', 'sum_all_subarrays([]) == 0'] }),
  fn({ en: 'Return the total number of vowels (a, e, i, o, u) in all substrings of `word`, in O(n).', hi: '`word` ke saare substrings mein vowels (a, e, i, o, u) ki kul ginti, O(n) mein.', sig: 'count_vowels_all(word)', one: true,
    sol: c`def count_vowels_all(word):
    n = len(word)
    return sum((i + 1) * (n - i) for i, ch in enumerate(word) if ch in "aeiou")`, ref: c`def count_vowels_all(word):
    return sum(sum(ch in "aeiou" for ch in word[i:j]) for i in range(len(word)) for j in range(i + 1, len(word) + 1))`, gen: 'rand_str(R, chars="abeio", nmax=12)', big: '"".join(R.choice("aebcd") for _ in range(200000))', limit: 2, ex: ['count_vowels_all(\'eebaobbobeee\') == 214', 'count_vowels_all(\'aaeabaaioeeo\') == 324'] }),
  fn({ en: 'Return the sum of the XOR of every subset of `nums`. Fast trick: each bit set in any number is set in exactly half of the subsets, so the answer is (OR of all) · 2ⁿ⁻¹.', hi: '`nums` ke har subset ke XOR ka jod. Tez trick: kisi bhi number mein set har bit theek aadhe subsets mein set hoti hai, isliye jawab (sabka OR) · 2ⁿ⁻¹.', sig: 'subset_xor_sum(nums)', one: true,
    sol: c`def subset_xor_sum(nums):
    total = 0
    for x in nums:
        total |= x
    return total << (len(nums) - 1) if nums else 0`, ref: c`from itertools import combinations
from functools import reduce

def subset_xor_sum(nums):
    return sum(reduce(lambda a, b: a ^ b, c, 0) for k in range(len(nums) + 1) for c in combinations(nums, k))`, gen: 'rand_list(R, lo=0, hi=20, nmax=10)', ex: ['subset_xor_sum([17, 17, 15, 11, 10, 15, 20, 3, 1, 20]) == 15872', 'subset_xor_sum([19, 13, 7, 10, 15, 11]) == 992'] }),
  fn({ en: 'Split the binary string `s` into 3 non-empty parts with the same number of 1s. Return the number of ways mod 10⁹ + 7. (With no 1s: C(n − 1, 2). Otherwise count the gaps of zeros where each cut can go.)', hi: 'Binary string `s` ko barabar 1s wale 3 non-empty hisson mein todo. Tareekon ki ginti mod 10⁹ + 7. (Koi 1 nahi: C(n − 1, 2). Warna zeros ke gaps gino jahan har cut ja sakta hai.)', sig: 'num_ways_split(s)', one: true,
    sol: c`def num_ways_split(s):
    MOD = 10**9 + 7
    ones = [i for i, ch in enumerate(s) if ch == "1"]
    n, t = len(s), len(ones)
    if t % 3:
        return 0
    if t == 0:
        return (n - 1) * (n - 2) // 2 % MOD
    k = t // 3
    first_gap = ones[k] - ones[k - 1]
    second_gap = ones[2 * k] - ones[2 * k - 1]
    return first_gap * second_gap % MOD`, ref: c`def num_ways_split(s):
    n = len(s)
    return sum(1 for i in range(1, n) for j in range(i + 1, n) if s[:i].count("1") == s[i:j].count("1") == s[j:].count("1")) % (10**9 + 7)`, gen: 'rand_str(R, R.randint(3, 12), "0001")', ex: ['num_ways_split(\'010001001000\') == 12', 'num_ways_split(\'010100000010\') == 14'] }),
  fn({ en: 'A corridor string has seats "S" and plants "P". Place dividers between positions so that every section has exactly two seats. Return the number of ways mod 10⁹ + 7 (0 if impossible). Between seat pair k and pair k + 1, the divider can go in (gap + 1) places.', hi: 'Corridor string mein seats "S" aur plants "P" hain. Positions ke beech dividers aise lagao ki har section mein bilkul do seats hon. Tareekon ki ginti mod 10⁹ + 7 (namumkin ho to 0). Seat jodi k aur jodi k + 1 ke beech divider (gap + 1) jagahon par ja sakta hai.', sig: 'corridor_ways(corridor)', one: true,
    sol: c`def corridor_ways(corridor):
    MOD = 10**9 + 7
    seats = [i for i, ch in enumerate(corridor) if ch == "S"]
    if not seats or len(seats) % 2:
        return 0
    ans = 1
    for k in range(2, len(seats), 2):
        ans = ans * (seats[k] - seats[k - 1]) % MOD
    return ans`, ref: c`from itertools import combinations

def corridor_ways(corridor):
    n = len(corridor)
    count = 0
    for r in range(n):
        for cuts in combinations(range(1, n), r):
            bounds = [0, *cuts, n]
            if all(corridor[a:b].count("S") == 2 for a, b in zip(bounds, bounds[1:])):
                count += 1
    return count`, gen: 'rand_str(R, R.randint(1, 9), "SPP")', ex: ['corridor_ways(\'SPPPSPSPS\') == 2', 'corridor_ways(\'PPPPPPPPS\') == 0'] }),
  fn({ en: 'Return the number of shortest grid paths in 3D from (0, 0, 0) to (a, b, c), moving +1 along one axis per step: the multinomial (a + b + c)! / (a! b! c!).', hi: '3D mein (0, 0, 0) se (a, b, c) tak sabse chhote grid raaston ki ginti, har kadam ek axis par +1: multinomial (a + b + c)! / (a! b! c!).', sig: 'paths_3d(a, b, c)',
    sol: c`import math

def paths_3d(a, b, c):
    return math.factorial(a + b + c) // (math.factorial(a) * math.factorial(b) * math.factorial(c))`, ref: c`from functools import lru_cache

def paths_3d(a, b, c):
    @lru_cache(maxsize=None)
    def go(x, y, z):
        if x < 0 or y < 0 or z < 0:
            return 0
        if x == y == z == 0:
            return 1
        return go(x - 1, y, z) + go(x, y - 1, z) + go(x, y, z - 1)
    return go(a, b, c)`, gen: '(R.randint(0, 6), R.randint(0, 6), R.randint(0, 6))', ex: ['paths_3d(1, 1, 1) == 6', 'paths_3d(2, 0, 0) == 1'] }),
  fn({ en: '**Lucas\'s theorem**: for a small prime p, C(n, r) mod p is the product of C(nᵢ, rᵢ) mod p over the base-p digits of n and r. Return C(n, r) mod p for n up to 10¹⁸.', hi: '**Lucas ka theorem**: chhote prime p ke liye, C(n, r) mod p, n aur r ke base-p digits par C(nᵢ, rᵢ) mod p ka guna hai. n 10¹⁸ tak ke liye C(n, r) mod p return karo.', sig: 'lucas(n, r, p)',
    sol: c`import math

def lucas(n, r, p):
    result = 1
    while n or r:
        ni, ri = n % p, r % p
        if ri > ni:
            return 0
        result = result * math.comb(ni, ri) % p
        n //= p
        r //= p
    return result`, ref: c`import math

def lucas(n, r, p):
    return math.comb(n, r) % p if 0 <= r <= n else 0`, gen: '(lambda n: (n, R.randint(0, n), R.choice([2, 3, 5, 7, 13])))(R.randint(0, 2000))', ex: ['lucas(10, 3, 7) == 1', 'lucas(1000, 3, 13) == 166167000 % 13', 'lucas(1000, 500, 13) == 0'] }),
  fn({ en: 'Coupon collector: there are n kinds of coupons, each draw gives a uniformly random kind. Return the **expected** number of draws to collect all n kinds: n · (1 + 1/2 + … + 1/n). Floats compared with tolerance.', hi: 'Coupon collector: n tarah ke coupons hain, har draw ek barabar sambhavna wala random kind deta hai. Saare n kinds ikattha karne ke liye draws ki **expected** ginti: n · (1 + 1/2 + … + 1/n). Floats tolerance ke saath compare.', sig: 'coupon_expected(n)', one: true, mode: 'float',
    sol: c`def coupon_expected(n):
    return n * sum(1 / k for k in range(1, n + 1))`, gen: 'R.randint(1, 1000)', ex: ['coupon_expected(1) == 1.0', 'abs(coupon_expected(2) - 3.0) < 1e-9', 'abs(coupon_expected(6) - 14.7) < 1e-9'] }),
  fn({ en: 'Birthday problem: with d equally likely days, return the probability that among n people **at least two** share a birthday: 1 − Π (d − i)/d for i in 0..n−1. (Returns 1.0 when n > d.)', hi: 'Birthday problem: d barabar sambhavna wale dinon ke saath, n logon mein **kam se kam do** ka janamdin same hone ki sambhavna: 1 − Π (d − i)/d, i in 0..n−1. (n > d ho to 1.0.)', sig: 'birthday_prob(n, d)', mode: 'float',
    sol: c`def birthday_prob(n, d):
    all_different = 1.0
    for i in range(n):
        all_different *= (d - i) / d
    return 1 - all_different`, gen: '(R.randint(0, 60), R.randint(1, 365))', ex: ['birthday_prob(1, 365) == 0.0', 'abs(birthday_prob(23, 365) - 0.5072972343239854) < 1e-9'] }),
);
