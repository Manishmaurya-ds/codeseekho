// DSA › Getting ready › 2. Time and space complexity, Big-O. Original lesson written for CodeSeekho.
import { c, p, h, tip, warn, ex, show, quiz, mcq, out, fn, lesson } from '../kit.js';

export default lesson('big-o', 'Time and space complexity: Big-O, Big-Ω, Big-Θ', 'Time aur space complexity: Big-O, Big-Ω, Big-Θ',
  p(`Two correct programs can differ hugely in speed. To compare algorithms without depending on a particular computer, we count **how the number of basic steps grows with the input size n**. This growth rate is the algorithm's **time complexity**; the extra memory it needs is its **space complexity**.

Why not just time it? Timing (an **experimental study**) is useful, but results change with the machine, the language and the input, and you can't time every possible input. Counting steps gives an answer that holds everywhere, and lets you predict, before writing code, whether an idea will pass the time limit of a contest, an online assessment or a real system serving millions of users.`,
    `Do sahi programs ki speed mein bahut fark ho sakta hai. Kisi khaas computer par nirbhar hue bina algorithms milane ke liye hum gintate hain ki **input size n ke saath basic kadmon ki ginti kaise badhti hai**. Ye growth rate algorithm ki **time complexity** hai; jo extra memory chahiye wo **space complexity**.

Sirf time kyun na naapein? Timing (**experimental study**) kaam ki hai, lekin result machine, language aur input ke saath badalta hai, aur har sambhav input ko time nahi kar sakte. Kadam gin ne se aisa jawab milta hai jo har jagah sach hai, aur code likhne se pehle andaaza lagne deta hai ki koi idea contest, online assessment ya laakhon users wale asli system ki time limit paar karega ya nahi.`),

  h('The seven functions you will meet', 'Saat functions jo baar-baar milenge'),
  p(`| Growth | Name | Typical code | n = 10 | n = 1,000 | n = 1,000,000 |
|---|---|---|---|---|---|
| 1 | constant | \`a[i]\`, arithmetic, dict lookup | 1 | 1 | 1 |
| log n | logarithmic | binary search, halving loops | 3 | 10 | 20 |
| n | linear | one loop over the data | 10 | 1,000 | 10⁶ |
| n log n | linearithmic | merge sort, \`sorted()\` | 33 | 10⁴ | 2 × 10⁷ |
| n² | quadratic | a loop inside a loop | 100 | 10⁶ | 10¹² |
| n³ | cubic | three nested loops (matrix multiply) | 1,000 | 10⁹ | 10¹⁸ |
| 2ⁿ | exponential | trying every subset | 1,024 | 10³⁰¹ | (never finishes) |

In Python a computer does roughly **10⁷ simple steps per second**. So for n = 10⁵: O(n) and O(n log n) are fine, O(n²) (10¹⁰ steps, ~20 minutes) is not.`,
    `| Growth | Naam | Aam code | n = 10 | n = 1,000 | n = 1,000,000 |
|---|---|---|---|---|---|
| 1 | constant | \`a[i]\`, arithmetic, dict lookup | 1 | 1 | 1 |
| log n | logarithmic | binary search, aadha karne wale loops | 3 | 10 | 20 |
| n | linear | data par ek loop | 10 | 1,000 | 10⁶ |
| n log n | linearithmic | merge sort, \`sorted()\` | 33 | 10⁴ | 2 × 10⁷ |
| n² | quadratic | loop ke andar loop | 100 | 10⁶ | 10¹² |
| n³ | cubic | teen nested loops (matrix multiply) | 1,000 | 10⁹ | 10¹⁸ |
| 2ⁿ | exponential | har subset try karna | 1,024 | 10³⁰¹ | (kabhi khatam nahi) |

Python mein computer lagbhag **har second 10⁷ saade kadam** karta hai. Isliye n = 10⁵ par: O(n) aur O(n log n) theek, O(n²) (10¹⁰ kadam, ~20 minute) nahi.`),

  h('Big-O, Big-Ω and Big-Θ', 'Big-O, Big-Ω aur Big-Θ'),
  p(`- **Big-O, f(n) = O(g(n))**: f grows **at most** like g. Formally, there are constants c > 0 and n₀ such that f(n) ≤ c·g(n) for all n ≥ n₀. It's an upper bound, and the one interviews ask for.
- **Big-Omega, f(n) = Ω(g(n))**: f grows **at least** like g (a lower bound). Example: any comparison sort needs Ω(n log n) comparisons in the worst case.
- **Big-Theta, f(n) = Θ(g(n))**: both, so f grows **exactly** like g. 3n² + 5n + 7 = Θ(n²).

Rules for simplifying: **drop constant factors** (5n → n), **keep only the fastest-growing term** (n² + n log n + 100 → n²), and logs of any base are the same up to a constant (log₂ n vs log₁₀ n).

**Best, average and worst case.** Searching a list for x is 1 step if x is first (best), about n/2 on average, n if x is last or missing (worst). Unless told otherwise, give the **worst case**.`,
    `- **Big-O, f(n) = O(g(n))**: f **zyada se zyada** g jitna badhta hai. Formal roop: constants c > 0 aur n₀ hain jinke liye saare n ≥ n₀ par f(n) ≤ c·g(n). Ye upper bound hai, aur interviews yahi poochhte hain.
- **Big-Omega, f(n) = Ω(g(n))**: f **kam se kam** g jitna badhta hai (lower bound). Example: koi bhi comparison sort worst case mein Ω(n log n) comparisons maangta hai.
- **Big-Theta, f(n) = Θ(g(n))**: dono, yaani f **bilkul** g jitna badhta hai. 3n² + 5n + 7 = Θ(n²).

Saral karne ke niyam: **constant factors chhodo** (5n → n), **sirf sabse tez badhne wala term rakho** (n² + n log n + 100 → n²), aur kisi bhi base ka log constant ke farak se same hai (log₂ n vs log₁₀ n).

**Best, average aur worst case.** List mein x dhoondhna 1 kadam hai agar x pehla ho (best), average mein lagbhag n/2, aur n agar x aakhri ho ya na ho (worst). Jab tak na kaha jaaye, **worst case** batao.`),

  h('Reading complexity from code', 'Code se complexity padhna'),
  ex('Sequential, nested and halving loops', 'Sequential, nested aur aadha karne wale loops', c`def steps(n):
    count = 0
    for i in range(n):            # n steps
        count += 1
    for i in range(n):            # n · n steps
        for j in range(n):
            count += 1
    k = n
    while k > 1:                  # about log₂ n steps
        k //= 2
        count += 1
    return count

for n in (8, 16, 32):
    print(n, steps(n))`,
    `- Loops one **after** another add up: n + n² + log n. Loops one **inside** another multiply: n · n = n².
- A loop that **halves** k each time runs about log₂ n times (8 → 4 → 2 → 1 is 3 steps).
- Total = n² + n + log₂ n = **O(n²)**: doubling n roughly quadruples the steps (8 → 75, 16 → 276, 32 → 1061).`,
    `- Ek ke **baad** ek loops jud jaate hain: n + n² + log n. Ek ke **andar** ek loops guna hote hain: n · n = n².
- Har baar k ko **aadha** karne wala loop lagbhag log₂ n baar chalta hai (8 → 4 → 2 → 1 = 3 kadam).
- Kul = n² + n + log₂ n = **O(n²)**: n dugna karne par kadam lagbhag chaar guna (8 → 75, 16 → 276, 32 → 1061).`),
  ex('A triangle loop is still O(n²)', 'Triangle loop bhi O(n²) hai', c`def pair_steps(n):
    count = 0
    for i in range(n):
        for j in range(i + 1, n):     # n-1, n-2, ..., 0 steps
            count += 1
    return count

print(pair_steps(10), 10 * 9 // 2)
print(pair_steps(100), 100 * 99 // 2)`,
    `- The inner loop runs n−1, then n−2, … then 0 times. The sum is n(n−1)/2 (45 for n = 10, 4950 for n = 100).
- n(n−1)/2 = ½n² − ½n, and after dropping constants and the smaller term it is **O(n²)**: half the work of the full double loop, but the same growth.`,
    `- Andar ka loop n−1, phir n−2, … phir 0 baar chalta hai. Jod n(n−1)/2 hai (n = 10 par 45, n = 100 par 4950).
- n(n−1)/2 = ½n² − ½n, aur constants aur chhota term chhodne par **O(n²)**: poore double loop ka aadha kaam, lekin wahi growth.`),
  ex('Experimental study: measure how time grows', 'Experimental study: time kaise badhta hai naapo', c`import time

def quadratic_has_dup(a):
    return any(a[i] == a[j] for i in range(len(a)) for j in range(i + 1, len(a)))

def linear_has_dup(a):
    return len(set(a)) != len(a)

for n in (500, 1000, 2000):
    data = list(range(n))
    t = time.perf_counter(); quadratic_has_dup(data); tq = time.perf_counter() - t
    t = time.perf_counter(); linear_has_dup(data); tl = time.perf_counter() - t
    print(n, "quadratic slower:", tq > tl)`,
    `- Doubling n makes the quadratic version about **4×** slower each time, the linear one about **2×**. Measuring at a few sizes and looking at the ratio is a quick way to guess an unknown algorithm's complexity.
- The exact seconds differ on every computer (so we only print the comparison), which is exactly why we analyse growth instead.`,
    `- n dugna karne par quadratic version har baar lagbhag **4×** dheema hota hai, linear lagbhag **2×**. Kuch sizes par naap kar ratio dekhna kisi anjaan algorithm ki complexity ka andaaza lagane ka jaldi tareeka hai.
- Asli seconds har computer par alag hote hain (isliye hum sirf tulna print karte hain), isi wajah se hum growth ka analysis karte hain.`),

  h('Space complexity', 'Space complexity'),
  p(`Count the **extra** memory, not the input. \`total = sum(a)\` uses O(1) extra space; \`seen = set(a)\` uses O(n); a recursive function that goes n calls deep uses O(n) **stack space** even if it creates no lists. Many problems trade memory for time: a set of size n (O(n) space) turns an O(n²) search into O(n).`,
    `**Extra** memory gino, input nahi. \`total = sum(a)\` O(1) extra space leta hai; \`seen = set(a)\` O(n); n calls gehra jaane wala recursive function O(n) **stack space** leta hai chahe koi list na banaye. Kai problems memory ke badle time lete hain: n size ka set (O(n) space) O(n²) search ko O(n) bana deta hai.`),
  tip(`Interview script: "The brute force checks every pair, O(n²) time, O(1) space. With a hash set we look each value up in O(1), so it becomes O(n) time and O(n) space." Always say both time and space.`,
    `Interview script: "Brute force har jodi check karta hai, O(n²) time, O(1) space. Hash set se har value O(1) mein dekhte hain, to ye O(n) time aur O(n) space ho jaata hai." Hamesha time aur space dono batao.`),
  warn(`Hidden costs count too: \`x in list\`, \`list.index\`, \`s1 + s2\` on strings, slicing \`a[1:]\` and \`sorted()\` are not O(1). A loop that does \`a = a[1:]\` each time is O(n²) even though it looks like one loop.`,
    `Chhupi keemat bhi gini jaati hai: \`x in list\`, \`list.index\`, strings par \`s1 + s2\`, slicing \`a[1:]\` aur \`sorted()\` O(1) nahi hain. Har baar \`a = a[1:]\` karne wala loop ek loop jaisa dikhta hai lekin O(n²) hai.`),

  quiz(
    mcq('Complexity of `for i in range(n): for j in range(5): ...`?', '`for i in range(n): for j in range(5): ...` ki complexity?', ['O(n)', 'O(n²)', 'O(5ⁿ)', 'O(log n)'], 0, '5 is a constant: 5n = O(n).', '5 constant hai: 5n = O(n).'),
    mcq('Complexity of `while n > 0: n //= 3`?', '`while n > 0: n //= 3` ki complexity?', ['O(log n)', 'O(n)', 'O(n/3)', 'O(1)'], 0, 'Dividing by a constant each time is logarithmic.', 'Har baar constant se bhaag logarithmic hai.'),
    mcq('Simplify 4n³ + 100n² + 7.', '4n³ + 100n² + 7 ko saral karo.', ['O(n³)', 'O(n²)', 'O(4n³)', 'O(n⁵)'], 0, 'Keep the dominant term, drop constants.', 'Dominant term rakho, constants chhodo.'),
    mcq('Worst case of linear search in a list of n items?', 'n items ki list mein linear search ka worst case?', ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)'], 2, 'The item may be last or missing.', 'Item aakhri ya gayab ho sakta hai.'),
    mcq('Which grows fastest?', 'Kaun sabse tez badhta hai?', ['n log n', 'n²', '2ⁿ', 'n³'], 2, 'Exponential beats every polynomial eventually.', 'Exponential aakhir mein har polynomial ko peeche chhod deta hai.'),
    mcq('f(n) = Θ(g(n)) means…', 'f(n) = Θ(g(n)) ka matlab…', [['f is both O(g) and Ω(g)', 'f O(g) aur Ω(g) dono hai'], ['f is faster than g', 'f g se tez hai'], ['f equals g', 'f g ke barabar hai']], 0, 'Same growth up to constants.', 'Constants ke farak se same growth.'),
    mcq('Extra space of a recursive function that calls itself n levels deep (no lists)?', 'n level gehra recursive function (koi list nahi) ka extra space?', ['O(1)', 'O(log n)', 'O(n)', 'O(n²)'], 2, 'Each active call keeps a stack frame.', 'Har chalti call ek stack frame rakhti hai.'),
    mcq('About how many steps is n log₂ n for n = 1,048,576 (2²⁰)?', 'n = 1,048,576 (2²⁰) ke liye n log₂ n lagbhag kitne kadam?', ['2 × 10⁷', '10¹²', '20', '10⁶'], 0, '2²⁰ × 20 ≈ 2.1 × 10⁷.', '2²⁰ × 20 ≈ 2.1 × 10⁷.'),
    out('n = 16\ncount = 0\nwhile n > 1:\n    n //= 2\n    count += 1\nprint(count)', 4, '16 → 8 → 4 → 2 → 1.', '16 → 8 → 4 → 2 → 1.'),
    out('count = 0\nfor i in range(4):\n    for j in range(i):\n        count += 1\nprint(count)', 6, '0 + 1 + 2 + 3.', '0 + 1 + 2 + 3.'),
  ),

  h('Practice: count steps and write fast code', 'Practice: kadam gino aur tez code likho'),
  fn({ en: 'Return how many times the inner line runs in `for i in range(n): for j in range(i + 1, n): ...` **without looping** (use the formula). It is tested with n up to 10¹², so a loop would never finish.', hi: '`for i in range(n): for j in range(i + 1, n): ...` mein andar ki line kitni baar chalti hai, **bina loop** (formula se) return karo. n = 10¹² tak test hota hai, loop kabhi khatam nahi hoga.', sig: 'pair_steps(n)', one: true,
    sol: c`def pair_steps(n):
    return n * (n - 1) // 2`, cases: '[0, 1, 2, 10, 10**12]', gen: 'R.randint(0, 10**6)', ex: ['pair_steps(4) == 6', 'pair_steps(10**12) == 499999999999500000000000'] }),
  fn({ en: 'Return how many times `while n > 1: n //= 2` runs, for n ≥ 1. (Hint: it is the number of bits of n minus 1.)', hi: '`while n > 1: n //= 2` kitni baar chalta hai, n ≥ 1 ke liye. (Hint: n ke bits ki ginti minus 1.)', sig: 'halving_steps(n)', one: true,
    sol: c`def halving_steps(n):
    return n.bit_length() - 1`, ref: c`def halving_steps(n):
    count = 0
    while n > 1:
        n //= 2
        count += 1
    return count`, cases: '[1, 2, 3, 1024, 10**18]', gen: 'R.randint(1, 10**9)', ex: ['halving_steps(16) == 4', 'halving_steps(17) == 4'] }),
  fn({ en: 'Return how many times the innermost line runs in `for i in range(n): for j in range(n): for k in range(n): ...`, in O(1).', hi: '`for i in range(n): for j in range(n): for k in range(n): ...` mein sabse andar ki line kitni baar chalti hai, O(1) mein.', sig: 'cube_steps(n)', one: true,
    sol: c`def cube_steps(n):
    return n ** 3`, cases: '[0, 1, 3, 10**6]', gen: 'R.randint(0, 1000)', ex: ['cube_steps(3) == 27'] }),
  fn({ en: 'Return 1 + 2 + … + n in O(1) (Gauss\'s formula). Tested with n = 10¹⁵.', hi: '1 + 2 + … + n O(1) mein (Gauss formula). n = 10¹⁵ ke saath test.', sig: 'sum_to(n)', one: true,
    sol: c`def sum_to(n):
    return n * (n + 1) // 2`, cases: '[0, 1, 100, 10**15]', gen: 'R.randint(0, 10**9)', ex: ['sum_to(100) == 5050'] }),
  fn({ en: 'Return the sum of all numbers below `n` that are multiples of 3 or 5, in **O(1)** (add the multiples of 3 and of 5, subtract the multiples of 15 counted twice).', hi: '`n` se neeche ke 3 ya 5 ke saare multiples ka jod **O(1)** mein (3 aur 5 ke multiples jodo, do baar gine 15 ke multiples ghatao).', sig: 'multiples_3_5(n)', one: true,
    sol: c`def multiples_3_5(n):
    def s(k):
        m = (n - 1) // k
        return k * m * (m + 1) // 2
    return s(3) + s(5) - s(15)`, ref: c`def multiples_3_5(n):
    if n <= 10**5:
        return sum(x for x in range(n) if x % 3 == 0 or x % 5 == 0)
    t = lambda k: k * ((n - 1) // k) * ((n - 1) // k + 1) // 2
    return t(3) + t(5) - t(15)`, cases: '[0, 1, 10, 1000]', gen: 'R.randint(0, 5000)', ex: ['multiples_3_5(10) == 23', 'multiples_3_5(10**18) == 233333333333333333166666666666666668'] }),
  fn({ en: 'Return how many integers in the closed range `[a, b]` are divisible by `k` (a ≤ b, k ≥ 1), in O(1).', hi: 'Band range `[a, b]` mein kitne integers `k` se divisible hain (a ≤ b, k ≥ 1), O(1) mein.', sig: 'count_divisible(a, b, k)',
    sol: c`def count_divisible(a, b, k):
    return b // k - (a - 1) // k`, ref: c`def count_divisible(a, b, k):
    return sum(1 for x in range(a, b + 1) if x % k == 0)`, gen: '(lambda a: (a, a + R.randint(0, 60), R.randint(1, 9)))(R.randint(-40, 40))', ex: ['count_divisible(6, 11, 2) == 3', 'count_divisible(1, 10, 3) == 3'] }),
  fn({ en: 'Return the number of decimal digits of the non-negative integer `n` with a loop that divides by 10 (O(log n)). `0` has 1 digit.', hi: 'Non-negative integer `n` ke decimal digits ki ginti, 10 se bhaag dene wale loop se (O(log n)). `0` ka 1 digit.', sig: 'digit_count(n)', one: true,
    sol: c`def digit_count(n):
    count = 1
    while n >= 10:
        n //= 10
        count += 1
    return count`, ref: c`def digit_count(n):
    return len(str(n))`, forbid: ['str', 'len'], cases: '[0, 9, 10, 10**30]', gen: 'R.randint(0, 10**R.randint(1, 15))', ex: ['digit_count(12345) == 5'] }),
  fn({ en: 'Return `x ** n` for an integer `n ≥ 0` using **fast exponentiation** (square and halve n), O(log n) multiplications. Don\'t use `**` or `pow`.', hi: 'Integer `n ≥ 0` ke liye `x ** n` **fast exponentiation** se (square karo aur n aadha karo), O(log n) multiplications. `**` ya `pow` mat use karo.', sig: 'fast_power(x, n)',
    sol: c`def fast_power(x, n):
    result = 1
    while n > 0:
        if n % 2 == 1:
            result *= x
        x *= x
        n //= 2
    return result`, ref: c`def fast_power(x, n):
    r = 1
    for _ in range(n):
        r *= x
    return r`, forbid: ['**', 'pow'], gen: '(R.randint(-3, 3), R.randint(0, 40))', ex: ['fast_power(3, 40) == 12157665459056928801', 'fast_power(-3, 37) == -450283905890997363'] }),
  fn({ en: 'Return the n-th Fibonacci number modulo 1,000,000,007 (F(0) = 0, F(1) = 1) in O(n) time and O(1) space. Tested with n = 100,000.', hi: 'n-va Fibonacci number modulo 1,000,000,007 (F(0) = 0, F(1) = 1) O(n) time aur O(1) space mein. n = 100,000 ke saath test.', sig: 'fib_mod(n)', one: true,
    sol: c`def fib_mod(n):
    a, b = 0, 1
    for _ in range(n):
        a, b = b, (a + b) % 1_000_000_007
    return a`, cases: '[0, 1, 2, 10, 100000]', gen: 'R.randint(0, 500)', ex: ['fib_mod(10) == 55'] }),
  fn({ en: 'Return `True` if the list is sorted in non-decreasing order, in one pass (O(n)).', hi: 'Agar list non-decreasing kram mein sorted hai to `True`, ek pass (O(n)) mein.', sig: 'is_sorted(nums)', one: true,
    sol: c`def is_sorted(nums):
    return all(nums[i] <= nums[i + 1] for i in range(len(nums) - 1))`, gen: 'sorted(rand_list(R)) if R.random() < 0.4 else rand_list(R, lo=0, hi=4)', ex: ['is_sorted([1, 2, 2, 5]) is True', 'is_sorted([3, 1]) is False', 'is_sorted([]) is True'] }),
  fn({ en: 'Return the largest jump |a[i] − a[i + 1]| between two neighbours, in one pass (O(n) time, O(1) memory); 0 for fewer than two items.', hi: 'Do padosiyon ke beech ki sabse badi chhalaang |a[i] − a[i + 1]| ek pass mein return karo (O(n) time, O(1) memory); do se kam items par 0.', sig: 'biggest_jump(nums)', one: true,
    sol: c`def biggest_jump(nums):
    best = 0
    for i in range(len(nums) - 1):
        jump = abs(nums[i] - nums[i + 1])
        if jump > best:
            best = jump
    return best`, ref: c`def biggest_jump(nums):
    return max([abs(a - b) for a, b in zip(nums, nums[1:])], default=0)`, gen: 'rand_list(R, R.randint(0, 12), -20, 20)', ex: ['biggest_jump([4, 7, 1, 2]) == 6', 'biggest_jump([5]) == 0'] }),
  fn({ en: 'Given daily `prices`, return the best profit from buying on one day and selling on a later day (0 if no profit). O(n): track the cheapest price so far. Tested on 200,000 prices.', hi: 'Daily `prices` diye hain; ek din khareed kar baad ke din bechne ka sabse achha munafa (munafa na ho to 0). O(n): ab tak ka sabse sasta price yaad rakho. 200,000 prices par test.', sig: 'max_profit(prices)', one: true,
    sol: c`def max_profit(prices):
    best, low = 0, float("inf")
    for p in prices:
        low = min(low, p)
        best = max(best, p - low)
    return best`, ref: c`def max_profit(prices):
    best, low = 0, float("inf")
    for p in prices:
        if p < low:
            low = p
        elif p - low > best:
            best = p - low
    return best`, gen: 'rand_list(R, lo=1, hi=20)', big: '[R.randint(1, 10**6) for _ in range(200000)]', limit: 3, ex: ['max_profit([10, 19, 17, 16, 16, 20, 19, 11, 1, 19]) == 18', 'max_profit([10, 3, 6, 14, 15, 1, 9]) == 12'] }),
  fn({ en: 'Return `True` if two **different** positions of `nums` add up to `target`. Must be O(n) (a set of seen values); tested on 200,000 numbers.', hi: 'Agar `nums` ki do **alag** positions ka jod `target` ho to `True`. O(n) hona chahiye (dekhe values ka set); 200,000 numbers par test.', sig: 'has_pair_sum(nums, target)',
    sol: c`def has_pair_sum(nums, target):
    seen = set()
    for x in nums:
        if target - x in seen:
            return True
        seen.add(x)
    return False`, ref: c`def has_pair_sum(nums, target):
    seen = set()
    for x in nums:
        if target - x in seen:
            return True
        seen.add(x)
    return False`, gen: '(rand_list(R), R.randint(-30, 30))', big: '(list(range(0, 400000, 2)), 1)', limit: 3, ex: ['has_pair_sum([1, 4, 6], 10) is True', 'has_pair_sum([5], 10) is False'] }),
  fn({ en: 'Move all zeros of `nums` to the end **in place**, keeping the order of the other numbers, in O(n). Return nothing (the list is checked).', hi: '`nums` ke saare zeros ko **jagah par** aakhir mein le jao, baaki numbers ka kram rakhte hue, O(n) mein. Kuch return mat karo (list check hoti hai).', sig: 'move_zeroes(nums)', one: true, mutate: 0,
    sol: c`def move_zeroes(nums):
    k = 0
    for x in nums:
        if x != 0:
            nums[k] = x
            k += 1
    for i in range(k, len(nums)):
        nums[i] = 0`, gen: 'rand_list(R, lo=0, hi=3)', ex: ['move_zeroes([2, 0, 1, 3, 1, 2, 0, 0]) == [2, 1, 3, 1, 2, 0, 0, 0]', 'move_zeroes([1, 0, 0, 2]) == [1, 2, 0, 0]'] }),
  fn({ en: '`nums` is sorted (may contain negatives). Return the squares in sorted order in **O(n)** with two pointers from both ends (no sorting).', hi: '`nums` sorted hai (negatives ho sakte hain). Squares sorted kram mein **O(n)** mein, dono siron se two pointers (sort nahi).', sig: 'sorted_squares(nums)', one: true,
    sol: c`def sorted_squares(nums):
    out = [0] * len(nums)
    i, j = 0, len(nums) - 1
    for k in range(len(nums) - 1, -1, -1):
        if abs(nums[i]) > abs(nums[j]):
            out[k] = nums[i] * nums[i]
            i += 1
        else:
            out[k] = nums[j] * nums[j]
            j -= 1
    return out`, ref: c`def sorted_squares(nums):
    return sorted(x * x for x in nums)`, forbid: ['sorted', 'sort'], gen: 'sorted(rand_list(R))', ex: ['sorted_squares([-8, 3, 8, 8, 10, 20]) == [9, 64, 64, 64, 100, 400]', 'sorted_squares([-20, -3, 16]) == [9, 256, 400]'] }),
  fn({ en: 'Two sorted lists a and b. Count the pairs (x from a, y from b) with **x < y** in O(n + m). Comparing every x with every y would be O(n · m); but if y grows, the number of smaller x can only grow, too.', hi: 'Do sorted lists a aur b. **x < y** wale pairs (x a se, y b se) O(n + m) mein gino. Har x ko har y se compare karna O(n · m) hota; par y badhe to chhote x ki ginti bhi sirf badh sakti hai.', sig: 'smaller_pairs(a, b)',
    sol: c`def smaller_pairs(a, b):
    i = pairs = 0                      # i: how many numbers of a are smaller than y
    for y in b:
        while i < len(a) and a[i] < y:
            i += 1                     # i never goes back: n steps in total
        pairs += i
    return pairs`, ref: c`def smaller_pairs(a, b):
    return sum(x < y for x in a for y in b)`, gen: '(sorted(rand_list(R, R.randint(0, 9), 0, 12)), sorted(rand_list(R, R.randint(0, 9), 0, 12)))', ex: ['smaller_pairs([1, 4, 4], [2, 5]) == 4', 'smaller_pairs([3], [3]) == 0'] }),
  fn({ en: 'Two lists are sorted, the values inside each list are different. Return the values of a that are **not** in b, in O(n + m) with two indices (no `set`, no `in`).', hi: 'Do sorted lists, har list ke andar values alag. a ki woh values return karo jo b mein **nahi** hain, do indices se O(n + m) mein (`set` nahi, `in` test nahi).', sig: 'only_in_a(a, b)',
    sol: c`def only_in_a(a, b):
    out, j = [], 0
    for x in a:
        while j < len(b) and b[j] < x:
            j += 1                          # too small for x and for every later number
        if j == len(b) or b[j] != x:
            out.append(x)
    return out`, ref: c`def only_in_a(a, b):
    return [x for x in a if x not in b]`, forbid: ['set'], gen: '(sorted(R.sample(range(20), R.randint(0, 9))), sorted(R.sample(range(20), R.randint(0, 9))))', ex: ['only_in_a([1, 3, 5, 8], [3, 4, 8]) == [1, 5]', 'only_in_a([2], []) == [2]'] }),
  fn({ en: 'Answer range-sum queries fast. `queries` is a list of `(i, j)`; return the list of `sum(nums[i..j])` (inclusive) for each. Build a prefix-sum list once (O(n)) so each query is O(1). Tested with 50,000 numbers and 50,000 queries.', hi: 'Range-sum queries jaldi jawab do. `queries` `(i, j)` ki list hai; har ek ke liye `sum(nums[i..j])` (shaamil) ki list return karo. Ek baar prefix-sum list banao (O(n)) taaki har query O(1) ho. 50,000 numbers aur 50,000 queries par test.', sig: 'range_sums(nums, queries)',
    sol: c`def range_sums(nums, queries):
    prefix = [0]
    for x in nums:
        prefix.append(prefix[-1] + x)
    return [prefix[j + 1] - prefix[i] for i, j in queries]`, ref: c`def range_sums(nums, queries):
    prefix = [0]
    for x in nums:
        prefix.append(prefix[-1] + x)
    return [prefix[j + 1] - prefix[i] for i, j in queries]`, gen: '(lambda a: (a, [sorted((R.randrange(len(a)), R.randrange(len(a)))) for _ in range(R.randint(0, 6))]))(rand_list(R, R.randint(1, 10)))', big: '(lambda a: (a, [sorted((R.randrange(50000), R.randrange(50000))) for _ in range(50000)]))([R.randint(-100, 100) for _ in range(50000)])', limit: 3, ex: ['range_sums([1, 2, 3, 4], [(0, 1), (1, 3)]) == [3, 9]'] }),
  fn({ en: '`nums` has n+1 items, each between 1 and n, so at least one value repeats. Return a repeated value in O(n) (a set). Any repeated value is accepted.', hi: '`nums` mein n+1 items hain, har ek 1 se n ke beech, isliye kam se kam ek value dohrati hai. O(n) mein koi dohrati value (set se). Koi bhi dohrati value maani jaayegi.', sig: 'find_repeat(nums)', one: true,
    sol: c`def find_repeat(nums):
    seen = set()
    for x in nums:
        if x in seen:
            return x
        seen.add(x)`, mode: 'lambda g, w, a: a[0].count(g) >= 2', gen: '(lambda n: [R.randint(1, n) for _ in range(n + 1)])(R.randint(1, 9))', ex: ['find_repeat([1, 3, 4, 2, 2]) == 2'] }),
  fn({ en: 'Count pairs `i < j` with `nums[i] + nums[j] == k` in O(n) using a Counter of values seen so far (the brute force is O(n²)).', hi: '`i < j` wali jodiyan gino jahan `nums[i] + nums[j] == k`, ab tak dekhi values ke Counter se O(n) mein (brute force O(n²) hai).', sig: 'count_pairs(nums, k)',
    sol: c`from collections import Counter

def count_pairs(nums, k):
    seen = Counter()
    total = 0
    for x in nums:
        total += seen[k - x]
        seen[x] += 1
    return total`, ref: c`def count_pairs(nums, k):
    return sum(nums[i] + nums[j] == k for i in range(len(nums)) for j in range(i + 1, len(nums)))`, gen: '(rand_list(R, lo=-3, hi=5), R.randint(-2, 6))', big: '([R.randint(0, 50) for _ in range(100000)], 50)', limit: 3, ex: ['count_pairs([1, 5, 7, -1, 5], 6) == 3', 'count_pairs([1, 1, 1, 1], 2) == 6'] }),
  fn({ en: 'Count distinct values in `nums` in O(n) (no sorting needed).', hi: '`nums` mein distinct values O(n) mein gino (sorting ki zaroorat nahi).', sig: 'count_distinct(nums)', one: true,
    sol: c`def count_distinct(nums):
    return len(set(nums))`, gen: 'rand_list(R, lo=0, hi=6)', ex: ['count_distinct([1, 2, 2, 3, 3, 3]) == 3'] }),
  fn({ en: 'Return the length of the longest run of **consecutive integers** (in any order) in `nums` in O(n): put everything in a set and only start counting at values whose `x − 1` is missing.', hi: '`nums` mein **lagaatar integers** (kisi bhi kram mein) ke sabse lambe silsile ki lambai O(n) mein: sab set mein daalo aur sirf un values se ginna shuru karo jinka `x − 1` gayab hai.', sig: 'longest_consecutive(nums)', one: true,
    sol: c`def longest_consecutive(nums):
    s = set(nums)
    best = 0
    for x in s:
        if x - 1 not in s:
            y = x
            while y + 1 in s:
                y += 1
            best = max(best, y - x + 1)
    return best`, ref: c`def longest_consecutive(nums):
    u = sorted(set(nums))
    best = run = 0
    for i, x in enumerate(u):
        run = run + 1 if i and x == u[i - 1] + 1 else 1
        best = max(best, run)
    return best`, gen: 'rand_list(R, lo=0, hi=15)', big: 'R.sample(range(10**6), 100000)', limit: 3, ex: ['longest_consecutive([14, 14, 11, 6, 2, 15, 12, 7, 10, 12]) == 3', 'longest_consecutive([10, 1, 13, 10, 5, 15, 3]) == 1'] }),
  fn({ en: 'Return the value that appears most often together with its count as a tuple `(value, count)`; ties → smallest value. One pass with a dict, O(n).', hi: 'Sabse zyada aane wali value aur uski ginti tuple `(value, count)` mein; barabari → sabse chhoti value. Dict ke saath ek pass, O(n).', sig: 'mode_with_count(nums)', one: true,
    sol: c`def mode_with_count(nums):
    count = {}
    for x in nums:
        count[x] = count.get(x, 0) + 1
    best = max(count.values())
    return (min(x for x in count if count[x] == best), best)`, gen: 'rand_list(R, R.randint(1, 10), 0, 4)', ex: ['mode_with_count([2, 1, 2, 1, 3]) == (1, 2)'] }),
  fn({ en: 'Move every item one place to the left **in place**; the first item goes to the end. O(n) time, O(1) extra memory (one variable; no slicing, no `pop`, no `insert`). Return nothing.', hi: 'Har item ko **jagah par** ek jagah baayen khiskao; pehla item ant mein jaata hai. O(n) time, O(1) extra memory (ek variable; slicing, `pop`, `insert` nahi). Kuch return mat karo.', sig: 'shift_left_once(nums)', one: true, mutate: 0, forbid: ['pop', 'insert', 'append'],
    sol: c`def shift_left_once(nums):
    if not nums:
        return
    first = nums[0]                     # the only thing we have to remember
    for i in range(len(nums) - 1):
        nums[i] = nums[i + 1]
    nums[-1] = first`, ref: c`def shift_left_once(nums):
    nums[:] = nums[1:] + nums[:1]`, gen: 'rand_list(R, R.randint(0, 9), 0, 30)', ex: ['shift_left_once([4, 7, 9]) == [7, 9, 4]', 'shift_left_once([]) == []'] }),
  fn({ en: 'Return the number of **inversions** in `nums` (pairs i < j with nums[i] > nums[j]) for lists of up to 100 items. The O(n²) double loop is fine here; you\'ll learn an O(n log n) method in the merge-sort lesson.', hi: '`nums` mein **inversions** ki ginti (i < j jodiyan jahan nums[i] > nums[j]), 100 items tak ki lists ke liye. Yahan O(n²) double loop theek hai; O(n log n) tareeka merge-sort lesson mein seekhoge.', sig: 'inversions(nums)', one: true,
    sol: c`def inversions(nums):
    n = len(nums)
    return sum(nums[i] > nums[j] for i in range(n) for j in range(i + 1, n))`, gen: 'rand_list(R, nmax=12)', ex: ['inversions([2, 4, 1, 3, 5]) == 3', 'inversions([1, 2, 3]) == 0'] }),
  fn({ en: 'Classify an algorithm by its step count: given step counts measured at n and at 2n, return `"linear"` if steps roughly double (ratio < 3), `"quadratic"` if they roughly quadruple (3 ≤ ratio < 6), else `"cubic or worse"`.', hi: 'Step count se algorithm pehchaano: n aur 2n par naape steps diye hain; agar steps lagbhag dugne (ratio < 3) to `"linear"`, lagbhag chaar guna (3 ≤ ratio < 6) to `"quadratic"`, warna `"cubic or worse"`.', sig: 'classify_growth(steps_n, steps_2n)',
    sol: c`def classify_growth(steps_n, steps_2n):
    ratio = steps_2n / steps_n
    if ratio < 3:
        return "linear"
    if ratio < 6:
        return "quadratic"
    return "cubic or worse"`, gen: '(lambda n, e: (n ** e, (2 * n) ** e))(R.randint(5, 100), R.randint(1, 3))', ex: ['classify_growth(100, 205) == "linear"', 'classify_growth(100, 400) == "quadratic"', 'classify_growth(1000, 8000) == "cubic or worse"'] }),
  fn({ en: 'Given an O(n²) algorithm that takes `t` seconds for `n` items, return the predicted seconds for `m` items (scale by (m/n)²), rounded to 2 decimals.', hi: 'Ek O(n²) algorithm `n` items par `t` seconds leta hai; `m` items ke liye anumanit seconds ((m/n)² se scale karo), 2 decimal tak round.', sig: 'predict_quadratic(t, n, m)',
    sol: c`def predict_quadratic(t, n, m):
    return round(t * (m / n) ** 2, 2)`, gen: '(round(R.uniform(0.1, 5), 2), R.randint(100, 1000), R.randint(100, 10000))', ex: ['predict_quadratic(2.0, 1000, 2000) == 8.0'] }),
);
