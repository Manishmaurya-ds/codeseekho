// DSA › Getting ready › 3. Proving algorithms correct and analysing them: invariants, induction, recurrences, amortised cost.
import { c, p, h, tip, warn, ex, show, quiz, mcq, out, fn, lesson } from '../kit.js';

export default lesson('analysis-proofs', 'Proving and analysing algorithms: invariants, induction, recurrences, amortised cost', 'Algorithms ko prove aur analyse karna: invariants, induction, recurrences, amortised cost',
  p(`Writing code that passes a few tests isn't the same as knowing it is **always** right and **always** fast. This lesson gives you the tools computer scientists use to be sure:

- **Justification by example** (or counter-example): one input that breaks a claim proves the claim false.
- **Proof by contradiction**: assume the opposite and show it leads to nonsense.
- **Induction**: prove a statement for n = 1, then show "true for n ⇒ true for n + 1".
- **Loop invariants**: a fact that is true before every iteration of a loop; at the end it gives you the answer.
- **Recurrences**: equations like T(n) = 2T(n/2) + n that describe recursive algorithms, solved with a recursion tree or the **Master theorem**.
- **Amortised analysis**: the average cost per operation over a long sequence (why \`list.append\` is O(1) even though it sometimes copies everything).

These ideas also appear directly in PDSA exams and in interviews ("why does your loop terminate?", "what's the complexity of this recursion?").`,
    `Kuch tests paas karne wala code likhna aur ye jaanna ki wo **hamesha** sahi aur **hamesha** tez hai, ek baat nahi. Ye lesson wo tools deta hai jinse computer scientists pakka karte hain:

- **Example (ya counter-example) se justification**: ek input jo daawa tod de, daawe ko galat saabit karta hai.
- **Contradiction se proof**: ulta maano aur dikhao ki wo bematlab nateeje tak le jaata hai.
- **Induction**: n = 1 ke liye saabit karo, phir dikhao "n ke liye sach ⇒ n + 1 ke liye sach".
- **Loop invariants**: aisi baat jo loop ki har iteration se pehle sach ho; aakhir mein wo jawab deti hai.
- **Recurrences**: T(n) = 2T(n/2) + n jaise equations jo recursive algorithms batate hain, recursion tree ya **Master theorem** se hal hote hain.
- **Amortised analysis**: lambi sequence par har operation ki average keemat (kyun \`list.append\` O(1) hai bhale kabhi-kabhi sab kuch copy karta hai).

Ye ideas PDSA exams aur interviews mein seedhe aate hain ("tumhara loop khatam kyun hota hai?", "is recursion ki complexity kya hai?").`),

  h('Loop invariants', 'Loop invariants'),
  p(`A **loop invariant** is a statement that is (1) true before the loop starts, (2) kept true by every iteration, and (3) at the end, together with the stopping condition, gives the result. To prove a loop correct, state the invariant and check the three parts.`,
    `**Loop invariant** aisi baat hai jo (1) loop shuru hone se pehle sach ho, (2) har iteration use sach rakhe, aur (3) aakhir mein, rukne ki shart ke saath, result de. Loop sahi saabit karne ke liye invariant bolo aur teeno hisse check karo.`),
  ex('The invariant of "find the maximum"', '"Maximum dhoondhna" ka invariant', c`def find_max(a):
    best = a[0]
    # Invariant: before looking at index i, best == max(a[0..i-1])
    for i in range(1, len(a)):
        assert best == max(a[:i])      # we can even check it while learning
        if a[i] > best:
            best = a[i]
    return best                         # loop ends at i = len(a): best == max(a[0..n-1])

print(find_max([3, 9, 2, 9, 4]))`,
    `- **Start**: before index 1, best = a[0] = max of the first item. ✔
- **Keep**: if \`a[i] > best\` we update, otherwise best is still the max of a[0..i]; either way the invariant holds for i + 1. ✔
- **End**: the loop stops after the last index, so best is the max of the whole list → 9.
- The \`assert\` is only for learning (it makes the loop O(n²)); in real code you keep the invariant in your head or a comment.`,
    `- **Shuru**: index 1 se pehle best = a[0] = pehle item ka max. ✔
- **Bana rehta**: agar \`a[i] > best\` to update karte hain, warna best ab bhi a[0..i] ka max hai; dono haalat mein invariant i + 1 ke liye sach. ✔
- **Ant**: loop aakhri index ke baad rukta hai, isliye best poori list ka max → 9.
- \`assert\` sirf seekhne ke liye hai (loop ko O(n²) bana deta hai); asli code mein invariant dimaag ya comment mein rakho.`),

  h('Induction', 'Induction'),
  p(`To prove P(n) for all n ≥ 1: **base case** P(1) is true; **inductive step**: assume P(k) (the induction hypothesis) and prove P(k + 1).

Example: 1 + 3 + 5 + … + (2n − 1) = n². Base: n = 1 gives 1 = 1². Step: if the first k odd numbers sum to k², adding the next one gives k² + (2k + 1) = (k + 1)². ∎

Recursive algorithms are proved the same way: assume the recursive call is correct for smaller inputs (strong induction) and show the current call combines the answers correctly.`,
    `Saare n ≥ 1 ke liye P(n) saabit karne ko: **base case** P(1) sach hai; **inductive step**: P(k) maano (induction hypothesis) aur P(k + 1) saabit karo.

Example: 1 + 3 + 5 + … + (2n − 1) = n². Base: n = 1 par 1 = 1². Step: agar pehle k odd numbers ka jod k² hai, to agla jodne par k² + (2k + 1) = (k + 1)². ∎

Recursive algorithms bhi aise hi saabit hote hain: maano ki chhote inputs par recursive call sahi hai (strong induction) aur dikhao ki abhi ki call jawab sahi jodti hai.`),

  h('Recurrences and the Master theorem', 'Recurrences aur Master theorem'),
  p(`A recursive algorithm's time is described by a **recurrence**. Common ones:

| Recurrence | Example | Solution |
|---|---|---|
| T(n) = T(n − 1) + O(1) | factorial, linear recursion | O(n) |
| T(n) = T(n − 1) + O(n) | selection sort written recursively | O(n²) |
| T(n) = T(n/2) + O(1) | binary search | O(log n) |
| T(n) = 2T(n/2) + O(n) | merge sort | O(n log n) |
| T(n) = 2T(n/2) + O(1) | tree traversal | O(n) |
| T(n) = 2T(n − 1) + O(1) | Tower of Hanoi, naive Fibonacci (≈) | O(2ⁿ) |

**Master theorem** for T(n) = a·T(n/b) + O(n^d) with a ≥ 1, b > 1: compare d with log_b a.
- d > log_b a → **O(n^d)** (the top level dominates)
- d = log_b a → **O(n^d log n)** (every level costs the same)
- d < log_b a → **O(n^(log_b a))** (the leaves dominate)

Merge sort: a = 2, b = 2, d = 1, log₂2 = 1 = d → O(n log n).`,
    `Recursive algorithm ka time **recurrence** se bataya jaata hai. Aam wale:

| Recurrence | Example | Solution |
|---|---|---|
| T(n) = T(n − 1) + O(1) | factorial, linear recursion | O(n) |
| T(n) = T(n − 1) + O(n) | recursive selection sort | O(n²) |
| T(n) = T(n/2) + O(1) | binary search | O(log n) |
| T(n) = 2T(n/2) + O(n) | merge sort | O(n log n) |
| T(n) = 2T(n/2) + O(1) | tree traversal | O(n) |
| T(n) = 2T(n − 1) + O(1) | Tower of Hanoi, naive Fibonacci (≈) | O(2ⁿ) |

T(n) = a·T(n/b) + O(n^d) (a ≥ 1, b > 1) ke liye **Master theorem**: d ko log_b a se milao.
- d > log_b a → **O(n^d)** (upar ka level haavi)
- d = log_b a → **O(n^d log n)** (har level ki keemat same)
- d < log_b a → **O(n^(log_b a))** (leaves haavi)

Merge sort: a = 2, b = 2, d = 1, log₂2 = 1 = d → O(n log n).`),
  ex('Counting the work of a recurrence', 'Recurrence ka kaam ginna', c`from functools import lru_cache

@lru_cache(maxsize=None)
def T(n):                  # T(n) = 2T(n/2) + n, T(1) = 1  (merge sort's recurrence)
    if n <= 1:
        return 1
    return 2 * T(n // 2) + n

import math
for n in (2**10, 2**15, 2**20):
    print(n, T(n), round(T(n) / (n * math.log2(n)), 3))`,
    `- We evaluate the recurrence directly for powers of two. The ratio T(n) / (n log₂ n) settles near 1 (it is exactly 1 + 1/log₂ n), which confirms T(n) = Θ(n log n).
- This "compute and compare with a guess" trick is a quick sanity check before writing a formal proof.`,
    `- Do ki ghaaton ke liye recurrence seedha nikaalte hain. Ratio T(n) / (n log₂ n) 1 ke paas tikta hai (bilkul 1 + 1/log₂ n), jo T(n) = Θ(n log n) pakka karta hai.
- "Nikaalo aur andaaze se milao" wali ye trick formal proof likhne se pehle jaldi sanity check hai.`),

  h('Amortised analysis', 'Amortised analysis'),
  p(`A Python list keeps extra capacity. When it's full, \`append\` allocates a bigger block (roughly 1.125× in CPython; textbooks use 2×) and copies everything: an O(n) step. But that happens rarely. With doubling, appending n items costs n writes plus copies of 1 + 2 + 4 + … + n/2 < n items, so **total < 3n** and the **amortised** cost per append is O(1).

Amortised ≠ average over random inputs: it is a guarantee about **any** sequence of operations.`,
    `Python list extra capacity rakhti hai. Bhar jaane par \`append\` bada block leta hai (CPython mein lagbhag 1.125×; kitaabi example 2×) aur sab copy karta hai: ek O(n) kadam. Lekin ye kabhi-kabhi hota hai. Doubling ke saath n items append karna n writes plus 1 + 2 + 4 + … + n/2 < n items ki copies leta hai, isliye **kul < 3n** aur har append ki **amortised** keemat O(1).

Amortised ≠ random inputs par average: ye operations ki **kisi bhi** sequence ke baare mein guarantee hai.`),
  ex('Simulating a doubling array', 'Doubling array ki simulation', c`def append_costs(n):
    capacity, size, copies = 1, 0, 0
    for _ in range(n):
        if size == capacity:       # full: allocate double and copy every item
            copies += size
            capacity *= 2
        size += 1
    return copies

for n in (10, 1000, 10**6):
    total = n + append_costs(n)    # writes + copies
    print(n, total, round(total / n, 2))`,
    `- The copy count stays below n (1 + 2 + 4 + … is less than the next power of two), so total work / n stays under 3 even for a million appends: **O(1) amortised**.`,
    `- Copy count n se neeche rehta hai (1 + 2 + 4 + … agli do ki ghaat se kam), isliye das lakh appends par bhi kul kaam / n 3 se neeche: **O(1) amortised**.`),
  tip(`To disprove "every algorithm X is correct", one counter-example is enough. Testing tools like the ones checking your answers here are automated counter-example finders: they try many random inputs until one breaks your code.`,
    `"Har algorithm X sahi hai" ko galat saabit karne ke liye ek counter-example kaafi hai. Yahan aapke jawab check karne wale tools apne aap counter-example dhoondhne wale hain: wo bahut saare random inputs aazmaate hain jab tak koi aapka code na tode.`),

  quiz(
    mcq('Master theorem: T(n) = 4T(n/2) + n. The answer is…', 'Master theorem: T(n) = 4T(n/2) + n. Jawab…', ['O(n²)', 'O(n log n)', 'O(n)', 'O(n² log n)'], 0, 'log₂4 = 2 > d = 1, so leaves dominate: n².', 'log₂4 = 2 > d = 1, leaves haavi: n².'),
    mcq('T(n) = T(n/2) + O(1) solves to…', 'T(n) = T(n/2) + O(1) ka hal…', ['O(log n)', 'O(n)', 'O(1)', 'O(n log n)'], 0, 'Binary search: log n levels of O(1).', 'Binary search: O(1) ke log n levels.'),
    mcq('T(n) = 2T(n/2) + n² solves to…', 'T(n) = 2T(n/2) + n² ka hal…', ['O(n²)', 'O(n² log n)', 'O(n log n)', 'O(n³)'], 0, 'd = 2 > log₂2 = 1: top level dominates.', 'd = 2 > log₂2 = 1: upar ka level haavi.'),
    mcq('Why is list.append O(1) amortised?', 'list.append amortised O(1) kyun hai?', [['Resizes are rare and grow capacity geometrically', 'Resize kam hote hain aur capacity guna mein badhti hai'], ['It never copies', 'Kabhi copy nahi karta'], ['Lists are linked lists', 'Lists linked lists hain']], 0, 'Total copies over n appends are O(n).', 'n appends par kul copies O(n).'),
    mcq('A loop invariant must hold…', 'Loop invariant kab sach hona chahiye?', [['before the loop and after every iteration', 'loop se pehle aur har iteration ke baad'], ['only at the end', 'sirf aakhir mein'], ['only in the first iteration', 'sirf pehli iteration mein']], 0, 'Then the end state proves the result.', 'Tab aakhri haalat result saabit karti hai.'),
    mcq('In induction, the inductive step proves…', 'Induction mein inductive step kya saabit karta hai?', [['P(k) ⇒ P(k + 1)', 'P(k) ⇒ P(k + 1)'], ['P(1)', 'P(1)'], ['P(k) for one large k', 'ek bade k ke liye P(k)']], 0, 'Together with the base case it covers every n.', 'Base case ke saath har n cover hota hai.'),
    mcq('Tower of Hanoi with n disks needs how many moves?', 'n disks wale Tower of Hanoi ko kitni moves chahiye?', ['2ⁿ − 1', 'n²', '2n', 'n!'], 0, 'T(n) = 2T(n − 1) + 1.', 'T(n) = 2T(n − 1) + 1.'),
    mcq('One counter-example to a claim "for all n" shows the claim is…', '"Saare n ke liye" daawe ka ek counter-example dikhata hai ki daawa…', [['false', 'galat hai'], ['probably true', 'shayad sach'], ['unproven but true', 'bina saboot sach']], 0, 'A universal claim must hold for every case.', 'Universal daawa har case par sach hona chahiye.'),
    out('def calls(n):\n    return 1 if n <= 1 else 1 + calls(n - 1) + calls(n - 2)\nprint(calls(5))', 15, 'Naive Fibonacci makes 15 calls for n = 5: the count itself grows like Fibonacci.', 'n = 5 par naive Fibonacci 15 calls karta hai: ginti khud Fibonacci jaisi badhti hai.'),
    out('cap, copies = 1, 0\nfor size in range(8):\n    if size == cap:\n        copies += size\n        cap *= 2\nprint(copies, cap)', '7 8', 'Copies 1 + 2 + 4 = 7, capacity grew 1 → 2 → 4 → 8.', 'Copies 1 + 2 + 4 = 7, capacity 1 → 2 → 4 → 8.'),
  ),

  h('Practice: invariants, recurrences and amortised cost', 'Practice: invariants, recurrences aur amortised cost'),
  fn({ en: 'Return the sum of the first `n` odd numbers (1 + 3 + … + (2n − 1)) in O(1). Induction shows it equals n².', hi: 'Pehle `n` odd numbers ka jod (1 + 3 + … + (2n − 1)) O(1) mein. Induction dikhata hai ye n² hai.', sig: 'odd_sum(n)', one: true,
    sol: c`def odd_sum(n):
    return n * n`, ref: c`def odd_sum(n):
    return sum(2 * i - 1 for i in range(1, n + 1))`, gen: 'R.randint(0, 2000)', ex: ['odd_sum(4) == 16'] }),
  fn({ en: 'Return 1² + 2² + … + n² in O(1) using n(n + 1)(2n + 1)/6 (provable by induction).', hi: '1² + 2² + … + n² O(1) mein n(n + 1)(2n + 1)/6 se (induction se saabit).', sig: 'square_sum(n)', one: true,
    sol: c`def square_sum(n):
    return n * (n + 1) * (2 * n + 1) // 6`, ref: c`def square_sum(n):
    return sum(i * i for i in range(n + 1))`, gen: 'R.randint(0, 2000)', ex: ['square_sum(3) == 14'] }),
  fn({ en: 'Return 1 + r + r² + … + rᵏ for integers r ≥ 2, k ≥ 0 using the closed form (rᵏ⁺¹ − 1)/(r − 1).', hi: 'Integers r ≥ 2, k ≥ 0 ke liye 1 + r + r² + … + rᵏ closed form (rᵏ⁺¹ − 1)/(r − 1) se.', sig: 'geometric_sum(r, k)',
    sol: c`def geometric_sum(r, k):
    return (r ** (k + 1) - 1) // (r - 1)`, ref: c`def geometric_sum(r, k):
    return sum(r ** i for i in range(k + 1))`, gen: '(R.randint(2, 9), R.randint(0, 30))', ex: ['geometric_sum(2, 3) == 15'] }),
  fn({ en: 'Return the number of moves to solve Tower of Hanoi with `n` disks, from the recurrence T(n) = 2T(n − 1) + 1, T(0) = 0 (closed form 2ⁿ − 1).', hi: '`n` disks wale Tower of Hanoi ki moves, recurrence T(n) = 2T(n − 1) + 1, T(0) = 0 se (closed form 2ⁿ − 1).', sig: 'hanoi_moves(n)', one: true,
    sol: c`def hanoi_moves(n):
    return 2 ** n - 1`, ref: c`def hanoi_moves(n):
    t = 0
    for _ in range(n):
        t = 2 * t + 1
    return t`, gen: 'R.randint(0, 64)', ex: ['hanoi_moves(3) == 7'] }),
  fn({ en: 'Return the list of moves `(disk, from_peg, to_peg)` that move `n` disks from peg `"A"` to peg `"C"` using `"B"`, recursively (smallest disk = 1).', hi: '`n` disks ko peg `"A"` se `"C"` par `"B"` ki madad se le jaane wali moves `(disk, from_peg, to_peg)` ki list, recursively (sabse chhoti disk = 1).', sig: 'hanoi(n)', one: true,
    sol: c`def hanoi(n, src="A", dst="C", via="B"):
    if n == 0:
        return []
    return hanoi(n - 1, src, via, dst) + [(n, src, dst)] + hanoi(n - 1, via, dst, src)`, gen: 'R.randint(0, 7)', ex: ['hanoi(2) == [(1, "A", "B"), (2, "A", "C"), (1, "B", "C")]'] }),
  fn({ en: 'Evaluate the recurrence T(n) = 2·T(n // 2) + n with T(1) = 1 (merge sort) for n ≥ 1. Use memoisation so big n is fast.', hi: 'n ≥ 1 ke liye recurrence T(n) = 2·T(n // 2) + n, T(1) = 1 (merge sort) nikaalo. Memoisation lagao taaki bada n tez ho.', sig: 'merge_T(n)', one: true,
    sol: c`from functools import lru_cache

@lru_cache(maxsize=None)
def merge_T(n):
    if n <= 1:
        return 1
    return 2 * merge_T(n // 2) + n`, cases: '[1, 2, 8, 1024, 10**12]', gen: 'R.randint(1, 10**6)', ex: ['merge_T(8) == 32', 'merge_T(4) == 12'] }),
  fn({ en: 'Evaluate T(n) = T(n // 2) + 1 with T(1) = 1 (binary search\'s recurrence) for n ≥ 1.', hi: 'n ≥ 1 ke liye T(n) = T(n // 2) + 1, T(1) = 1 (binary search ki recurrence) nikaalo.', sig: 'binary_T(n)', one: true,
    sol: c`def binary_T(n):
    t = 1
    while n > 1:
        n //= 2
        t += 1
    return t`, ref: c`def binary_T(n):
    return 1 if n <= 1 else binary_T(n // 2) + 1`, gen: 'R.randint(1, 10**9)', ex: ['binary_T(1) == 1', 'binary_T(16) == 5'] }),
  fn({ en: 'Master theorem: for T(n) = a·T(n/b) + n^d, return `"n^d"`, `"n^d log n"` or `"n^log_b(a)"` depending on whether d is greater than, equal to or less than log_b(a). Compare b^d with a (exact integers).', hi: 'Master theorem: T(n) = a·T(n/b) + n^d ke liye `"n^d"`, `"n^d log n"` ya `"n^log_b(a)"` return karo, is par ki d log_b(a) se bada, barabar ya chhota hai. b^d ko a se milao (pakke integers).', sig: 'master(a, b, d)',
    sol: c`def master(a, b, d):
    if b ** d > a:
        return "n^d"
    if b ** d == a:
        return "n^d log n"
    return "n^log_b(a)"`, gen: '(R.randint(1, 16), R.randint(2, 4), R.randint(0, 3))', ex: ['master(2, 2, 1) == "n^d log n"', 'master(4, 2, 1) == "n^log_b(a)"', 'master(1, 2, 1) == "n^d"'] }),
  fn({ en: 'Count how many times the naive recursive Fibonacci `fib(n)` is **called** (including the first call) for `n`, where fib(0) and fib(1) return without recursing. Compute the count with its own recurrence C(n) = 1 + C(n−1) + C(n−2), not by running the slow function.', hi: 'Naive recursive Fibonacci `fib(n)` `n` ke liye kitni baar **call** hota hai (pehli call samet), jahan fib(0) aur fib(1) bina recursion lautte hain. Ginti apni recurrence C(n) = 1 + C(n−1) + C(n−2) se nikaalo, dheema function chala kar nahi.', sig: 'fib_calls(n)', one: true,
    sol: c`def fib_calls(n):
    a, b = 1, 1          # C(0), C(1)
    if n == 0:
        return 1
    for _ in range(n - 1):
        a, b = b, 1 + a + b
    return b`, ref: c`def fib_calls(n):
    return 1 if n <= 1 else 1 + fib_calls(n - 1) + fib_calls(n - 2)`, gen: 'R.randint(0, 18)', ex: ['fib_calls(5) == 15', 'fib_calls(1) == 1'] }),
  fn({ en: 'Simulate a dynamic array that starts with capacity 1 and **doubles** when full. Return the total number of item copies made while appending `n` items.', hi: 'Capacity 1 se shuru hone wale aur bhar jaane par **dugna** hone wale dynamic array ki simulation karo. `n` items append karte hue kul item copies return karo.', sig: 'doubling_copies(n)', one: true,
    sol: c`def doubling_copies(n):
    capacity = 1
    copies = 0
    for size in range(n):
        if size == capacity:
            copies += size
            capacity *= 2
    return copies`, cases: '[0, 1, 2, 3, 5, 9, 1000]', gen: 'R.randint(0, 5000)', ex: ['doubling_copies(5) == 7', 'doubling_copies(9) == 15'] }),
  fn({ en: 'Same as before, but the array **grows by a fixed 10 slots** (capacity starts at 10). Return the total copies for `n` appends; it grows like n², which is why real lists grow geometrically.', hi: 'Pehle jaisa, lekin array **har baar 10 slots** badhta hai (capacity 10 se shuru). `n` appends ki kul copies; ye n² ki tarah badhta hai, isiliye asli lists guna mein badhti hain.', sig: 'fixed_growth_copies(n)', one: true,
    sol: c`def fixed_growth_copies(n):
    capacity = 10
    copies = 0
    for size in range(n):
        if size == capacity:
            copies += size
            capacity += 10
    return copies`, gen: 'R.randint(0, 3000)', ex: ['fixed_growth_copies(25) == 30', 'fixed_growth_copies(10) == 0'] }),
  fn({ en: 'Return the **amortised** cost per append (total writes + copies, divided by n, rounded to 3 decimals) for the doubling array with `n ≥ 1` appends.', hi: 'Doubling array mein `n ≥ 1` appends par har append ki **amortised** keemat (kul writes + copies, n se bhaag, 3 decimal tak round).', sig: 'amortised_cost(n)', one: true,
    sol: c`def amortised_cost(n):
    capacity, copies = 1, 0
    for size in range(n):
        if size == capacity:
            copies += size
            capacity *= 2
    return round((n + copies) / n, 3)`, gen: 'R.randint(1, 5000)', ex: ['amortised_cost(4) == 1.75'] }),
  fn({ en: '**Multiply by doubling and halving** (known in Egypt 4000 years ago). Start with `(a, b, extra)` = (a, b, 0). As long as b > 0: if b is odd, add a to extra; then a doubles and b is halved (rounded down). Invariant: a · b + extra always stays the same, so at the end extra is the product. Return the list of all states, from the first to the last (b = 0).', hi: '**Doubling aur halving se guna** (Egypt mein 4000 saal pehle se). `(a, b, extra)` = (a, b, 0) se shuru. Jab tak b > 0: b odd ho to extra mein a jodo; phir a do guna, b aadha (neeche round). Invariant: a · b + extra hamesha same rehta hai, isliye ant mein extra hi product. Saare states ki list return karo, pehle se aakhri (b = 0) tak.', sig: 'doubling_states(a, b)',
    sol: c`def doubling_states(a, b):
    extra = 0
    states = [(a, b, extra)]
    while b > 0:
        if b % 2:
            extra += a
        a, b = 2 * a, b // 2
        states.append((a, b, extra))        # a * b + extra is the same in every row
    return states`, ref: c`def doubling_states(a, b):
    k = b.bit_length()
    return [(a << i, b >> i, a * (b - ((b >> i) << i))) for i in range(k + 1)]`, gen: '(R.randint(0, 30), R.randint(0, 40))', ex: ['doubling_states(5, 3) == [(5, 3, 0), (10, 1, 5), (20, 0, 15)]', 'doubling_states(7, 0) == [(7, 0, 0)]'] }),
  fn({ en: 'Return how many loop iterations Euclid\'s algorithm (`while b: a, b = b, a % b`) performs for `(a, b)`.', hi: 'Euclid ka algorithm (`while b: a, b = b, a % b`) `(a, b)` ke liye kitni loop iterations karta hai, return karo.', sig: 'euclid_steps(a, b)',
    sol: c`def euclid_steps(a, b):
    steps = 0
    while b:
        a, b = b, a % b
        steps += 1
    return steps`, gen: '(R.randint(0, 1000), R.randint(0, 1000))', ex: ['euclid_steps(48, 18) == 3', 'euclid_steps(5, 0) == 0'] }),
  fn({ en: 'Counter-example finder: return the **smallest** n ≥ 0 for which n² + n + 41 is **not** prime (it is prime for every n from 0 to 39, which fools many people).', hi: 'Counter-example dhoondho: **sabse chhota** n ≥ 0 jiske liye n² + n + 41 prime **nahi** hai (0 se 39 tak har n ke liye prime hai, jo bahut logon ko dhokha deta hai).', sig: 'euler_counterexample()',
    sol: c`def euler_counterexample():
    def is_prime(m):
        if m < 2:
            return False
        d = 2
        while d * d <= m:
            if m % d == 0:
                return False
            d += 1
        return True
    n = 0
    while is_prime(n * n + n + 41):
        n += 1
    return n`, cases: '[()]', ex: ['euler_counterexample() == 40'] }),
  fn({ en: 'Check a claim by brute force: return `True` if **every** even number from 4 to `limit` is a sum of two primes (Goldbach for small numbers), else `False`.', hi: 'Brute force se daawa check karo: agar 4 se `limit` tak **har** even number do primes ka jod hai (chhote numbers ke liye Goldbach) to `True`, warna `False`.', sig: 'goldbach_holds(limit)', one: true,
    sol: c`def goldbach_holds(limit):
    sieve = [True] * (limit + 1)
    sieve[0:2] = [False, False][: limit + 1]
    for i in range(2, int(limit ** 0.5) + 1):
        if sieve[i]:
            for j in range(i * i, limit + 1, i):
                sieve[j] = False
    for n in range(4, limit + 1, 2):
        if not any(sieve[p] and sieve[n - p] for p in range(2, n // 2 + 1)):
            return False
    return True`, gen: 'R.randint(4, 300)', ex: ['goldbach_holds(100) is True'] }),
  fn({ en: 'Loop-invariant practice: return the index of the **first** occurrence of the minimum value in a non-empty list (invariant: `best` is the index of the first minimum of a[0..i−1]). Don\'t use `min` or `index`.', hi: 'Loop-invariant practice: khaali-nahi list mein minimum value ke **pehle** aane ka index (invariant: `best` a[0..i−1] ke pehle minimum ka index hai). `min` ya `index` mat use karo.', sig: 'argmin(nums)', one: true,
    sol: c`def argmin(nums):
    best = 0
    for i in range(1, len(nums)):
        if nums[i] < nums[best]:
            best = i
    return best`, ref: c`def argmin(nums):
    return nums.index(min(nums))`, forbid: ['min', 'index'], gen: 'rand_list(R, R.randint(1, 10), 0, 5)', ex: ['argmin([4, 2, 7, 2]) == 1'] }),
  fn({ en: 'Integer square root with a proof: return ⌊√n⌋ for n ≥ 0 by binary search with the invariant `lo² ≤ n < hi²`. Don\'t use `math` or `**`.', hi: 'Proof ke saath integer square root: n ≥ 0 ke liye ⌊√n⌋, invariant `lo² ≤ n < hi²` wali binary search se. `math` ya `**` mat use karo.', sig: 'isqrt(n)', one: true,
    sol: c`def isqrt(n):
    lo, hi = 0, n + 1          # lo*lo <= n < hi*hi
    while hi - lo > 1:
        mid = (lo + hi) // 2
        if mid * mid <= n:
            lo = mid
        else:
            hi = mid
    return lo`, ref: c`import math

def isqrt(n):
    return math.isqrt(n)`, forbid: ['math', '**'], cases: '[0, 1, 2, 3, 4, 15, 16, 10**18]', gen: 'R.randint(0, 10**12)', ex: ['isqrt(17) == 4'] }),
  fn({ en: 'The number of comparisons of merge sort in the worst case, without rounding away: C(1) = 0, C(n) = C(⌊n/2⌋) + C(⌈n/2⌉) + n − 1. Return C(n) for n ≥ 1; n can be 10¹² (use memoisation: only about 2 log₂ n different values occur).', hi: 'Worst case mein merge sort ke comparisons, bina kuch round karke chhode: C(1) = 0, C(n) = C(⌊n/2⌋) + C(⌈n/2⌉) + n − 1. n ≥ 1 ke liye C(n) return karo; n 10¹² tak ho sakta hai (memoisation: sirf karib 2 log₂ n alag values aati hain).', sig: 'merge_comparisons(n)', one: true,
    sol: c`def merge_comparisons(n):
    memo = {1: 0}

    def C(k):
        if k not in memo:
            memo[k] = C(k // 2) + C(k - k // 2) + k - 1
        return memo[k]

    return C(n)`, ref: c`def merge_comparisons(n):
    # closed form: the sum of ceil(log2 k) for k = 1 ... n
    total, k, bits = 0, 1, 0
    while k <= n:
        end = min(n, 1 << bits)
        total += (end - k + 1) * bits
        k, bits = end + 1, bits + 1
    return total`, cases: '[10 ** 12, 1, 2, 3]', gen: 'R.randint(1, 3000)', ex: ['merge_comparisons(4) == 5', 'merge_comparisons(1) == 0'] }),
  fn({ en: 'Repeatedly replace n by the sum of its digits until one digit remains (the "digital root"). Return it. Bonus: prove it equals 1 + (n − 1) % 9 for n > 0.', hi: 'n ko baar-baar uske digits ke jod se badlo jab tak ek digit na bache ("digital root"). Use return karo. Bonus: saabit karo ki n > 0 ke liye ye 1 + (n − 1) % 9 hai.', sig: 'digital_root(n)', one: true,
    sol: c`def digital_root(n):
    while n >= 10:
        n = sum(int(d) for d in str(n))
    return n`, ref: c`def digital_root(n):
    return 0 if n == 0 else 1 + (n - 1) % 9`, gen: 'R.randint(0, 10**12)', ex: ['digital_root(890713094076) == 9', 'digital_root(532091838223) == 1'] }),
  fn({ en: 'The Collatz rule: if n is even, n → n/2, else n → 3n + 1. Return how many steps it takes to reach 1 from n ≥ 1. (Nobody has proved this always terminates!)', hi: 'Collatz niyam: n even ho to n → n/2, warna n → 3n + 1. n ≥ 1 se 1 tak pahunchne mein kitne kadam lagte hain return karo. (Kisi ne saabit nahi kiya ki ye hamesha khatam hota hai!)', sig: 'collatz_steps(n)', one: true,
    sol: c`def collatz_steps(n):
    steps = 0
    while n != 1:
        n = n // 2 if n % 2 == 0 else 3 * n + 1
        steps += 1
    return steps`, gen: 'R.randint(1, 10000)', ex: ['collatz_steps(6) == 8', 'collatz_steps(1) == 0'] }),
  fn({ en: 'Return the number of times `count += 1` runs in `for i in range(1, n + 1): j = i; while j <= n: count += 1; j += i` (it is Σ n//i, which is O(n log n), the harmonic series).', hi: '`for i in range(1, n + 1): j = i; while j <= n: count += 1; j += i` mein `count += 1` kitni baar chalta hai (ye Σ n//i hai, jo O(n log n) hai, harmonic series).', sig: 'harmonic_steps(n)', one: true,
    sol: c`def harmonic_steps(n):
    return sum(n // i for i in range(1, n + 1))`, ref: c`def harmonic_steps(n):
    count = 0
    for i in range(1, n + 1):
        j = i
        while j <= n:
            count += 1
            j += i
    return count`, gen: 'R.randint(0, 800)', ex: ['harmonic_steps(4) == 8'] }),
  fn({ en: 'Return how many times the inner line runs in `i = 1; while i < n: for j in range(i): ...; i *= 2` for n ≥ 1 (it is 1 + 2 + 4 + … < n, so O(n) overall even with a nested loop).', hi: '`i = 1; while i < n: for j in range(i): ...; i *= 2` mein andar ki line n ≥ 1 ke liye kitni baar chalti hai (1 + 2 + 4 + … < n, isliye nested loop ke bawajood kul O(n)).', sig: 'doubling_loop_steps(n)', one: true,
    sol: c`def doubling_loop_steps(n):
    total, i = 0, 1
    while i < n:
        total += i
        i *= 2
    return total`, gen: 'R.randint(1, 10**9)', ex: ['doubling_loop_steps(10) == 15', 'doubling_loop_steps(1) == 0'] }),
  fn({ en: 'Prove-by-code: return `True` if 2ⁿ > n² for the given n (it is false for n = 2, 3, 4 and true for every n ≥ 5, which induction proves).', hi: 'Code se saboot: diye n ke liye 2ⁿ > n² ho to `True` (n = 2, 3, 4 ke liye galat aur har n ≥ 5 ke liye sach, jo induction saabit karta hai).', sig: 'exp_beats_square(n)', one: true,
    sol: c`def exp_beats_square(n):
    return 2 ** n > n * n`, gen: 'R.randint(0, 60)', ex: ['exp_beats_square(4) is False', 'exp_beats_square(5) is True'] }),
  fn({ en: 'Return the smallest n ≥ 2 for which an algorithm costing `a·n·log₂(n)` steps becomes cheaper than one costing `b·n²` (both given as positive integers). Check n = 2, 3, 4, … in order.', hi: 'Sabse chhota n ≥ 2 jahan `a·n·log₂(n)` kadam wala algorithm `b·n²` kadam wale se sasta ho jaata hai (dono positive integers). n = 2, 3, 4, … kram se check karo.', sig: 'crossover(a, b)',
    sol: c`import math

def crossover(a, b):
    n = 2
    while a * n * math.log2(n) >= b * n * n:
        n += 1
    return n`, gen: '(R.randint(1, 60), R.randint(1, 5))', ex: ['crossover(1, 1) == 2', 'crossover(8, 1) == 44'] }),
);
