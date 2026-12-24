// DSA › Getting ready › Prove it with code: counterexamples, best and worst cases, small experiments.
// Original lesson written for CodeSeekho.
import { c, p, h, tip, warn, ex, quiz, mcq, out, fn, cls, lesson } from '../kit.js';

export default lesson('prove-with-code', 'Prove it with code: test every claim', 'Code se saabit karo: har daave ki jaanch',
  p(`Books and videos are full of claims: "this is always O(n)", "this order is the worst", "this formula is right for every n". You don't have to believe them. You have a computer: **test them**.

Three tools are enough:

1. **Search for a counterexample.** A claim about *all* n is already wrong if **one** n breaks it. Try n = 1, 2, 3, … until you find one.
2. **Try everything small.** For lists of up to 7 or 8 items you can try all orders (8! = 40,320) and see the real best and worst case.
3. **Compare with a formula.** Count steps with a counter and compare the number with your formula.

But remember the limits: a test that finds nothing is **not a proof**. Up to n = 1,000 everything may be fine and n = 1,001 breaks it. For a proof you need an argument for all n, usually **induction**. Tests are good at destroying wrong ideas; proofs are needed to save the right ones.`,
    `Kitaabein aur videos daavon se bhare hain: "ye hamesha O(n) hai", "ye kram sabse bura hai", "ye formula har n ke liye sahi hai". Maan lena zaroori nahi. Tumhare paas computer hai: **test karo**.

Teen tools kaafi hain:

1. **Counterexample dhoondho.** *Har* n ka daava **ek** n se hi galat ho jaata hai. n = 1, 2, 3, … try karo jab tak ek na mile.
2. **Chhota sab kuch try karo.** 7–8 items tak ki lists ke saare kram try kar sakte ho (8! = 40,320) aur asli best aur worst case dekh sakte ho.
3. **Formula se milao.** Counter se steps gino aur number ko apne formula se milao.

Par seema yaad rakho: jis test ko kuch na mile wo **proof nahi** hai. n = 1,000 tak sab theek ho sakta hai aur n = 1,001 tod de. Proof ke liye har n ka tark chahiye, aam taur par **induction**. Tests galat ideas ko girane mein acche hain; sahi ideas ko bachane ke liye proof chahiye.`),
  h('A famous wrong proof', 'Ek mashhoor galat proof'),
  p(`"**All cats have the same colour.** One cat has the same colour as itself, fine. Now take n cats. Leave out the first: the other n − 1 have one colour. Leave out the last: again n − 1 cats of one colour. The two groups overlap, so all n have the same colour."

Obviously nonsense. But where is the mistake? Test the step for the smallest case: from 1 to **2** cats. Leave out the first: one cat is left. Leave out the last: one cat is left. These two groups **do not overlap**! The step works for n ≥ 3, but the chain from 1 to 2 is broken, so nothing after it is proved.

**Lesson:** always check the induction step for the very first values of n.`,
    `"**Sab billiyon ka rang ek hai.** Ek billi ka rang apne jaisa hai, theek. Ab n billiyan lo. Pehli ko hatao: baaki n − 1 ka rang ek. Aakhri ko hatao: phir n − 1 billiyan ek rang ki. Dono groups mein common billiyan hain, isliye sab n ka rang ek."

Saaf bakwaas hai. Par galti kahan hai? Sabse chhote case mein kadam test karo: 1 se **2** billiyan. Pehli hatao: ek bachi. Aakhri hatao: ek bachi. In do groups mein **kuch common nahi**! Kadam n ≥ 3 ke liye chalta hai, par 1 se 2 ki kadi tooti hai, isliye uske baad kuch bhi saabit nahi hua.

**Sabak:** induction step ko hamesha n ki sabse pehli values par check karo.`),
  ex('A counterexample search', 'Counterexample ki khoj', c`def claim(n):                       # "n*n + n + 11 is always a prime number"
    x = n * n + n + 11
    return all(x % d != 0 for d in range(2, int(x ** 0.5) + 1))

n = 0
while claim(n):
    n += 1
print("first failure at n =", n, "because", n * n + n + 11, "=", 11, "*", (n * n + n + 11) // 11)`,
    `- The claim is a function that returns True or False. The search is one while loop.
- It is true for n = 0, 1, …, 9. If you had only tested up to 9, you would believe it.
- At n = 10 the value is 121 = 11 × 11. One failure, and the claim is dead.`,
    `- Daava ek function hai jo True ya False deta hai. Khoj ek while loop hai.
- n = 0, 1, …, 9 ke liye sach hai. Sirf 9 tak test karte to maan lete.
- n = 10 par value 121 = 11 × 11. Ek hi failure, aur daava khatam.`),
  ex('The real best and worst case of insertion sort', 'Insertion sort ka asli best aur worst case', c`from itertools import permutations

def comparisons(a):
    a, count = list(a), 0
    for i in range(1, len(a)):
        j = i
        while j > 0:
            count += 1                    # one comparison of two items
            if a[j - 1] <= a[j]:
                break
            a[j - 1], a[j] = a[j], a[j - 1]
            j -= 1
    return count

results = {order: comparisons(order) for order in permutations(range(1, 5))}
low, high = min(results.values()), max(results.values())
print("best", low, [o for o in results if results[o] == low])
print("worst", high, "for", sum(1 for o in results if results[o] == high), "orders, e.g.",
      max(results, key=results.get))`,
    `- We don't guess which input is the worst. We try all 4! = 24 orders of 1, 2, 3, 4.
- The best case is n − 1 = 3 comparisons, only for the sorted list.
- The worst case is n(n − 1)/2 = 6 comparisons. The completely reversed list is one of the worst, but not the only one.
- "The running time is O(n²)" and "the **worst** case is O(n²)" say the same thing: if even the worst input stays below the limit, then all inputs do, and the other way round.`,
    `- Andaaza nahi lagate ki kaunsa input sabse bura hai. 1, 2, 3, 4 ke saare 4! = 24 kram try karte hain.
- Best case n − 1 = 3 comparisons, sirf sorted list ke liye.
- Worst case n(n − 1)/2 = 6 comparisons. Poori ulti list sabse buri mein se ek hai, par akeli nahi.
- "Running time O(n²) hai" aur "**worst** case O(n²) hai" ek hi baat hai: agar sabse bura input bhi seema mein hai to sab hain, aur ulta bhi.`),
  tip(`Write \`claim(n)\` as its own function. Then you can use the same search loop for every idea you have.`,
    `\`claim(n)\` ko alag function likho. Tab har idea ke liye wahi khoj wala loop chalega.`),

  quiz(
    mcq('You tested a claim for n = 1 … 10⁶ and found no failure. What do you know?', 'Tumne daave ko n = 1 … 10⁶ par test kiya aur koi failure nahi mila. Kya pata chala?', [['It holds for these n; for larger n it is still open', 'In n ke liye sahi hai; bade n ke liye abhi pata nahi'], ['It is proved for all n', 'Har n ke liye saabit ho gaya'], ['Nothing at all', 'Kuch bhi nahi']], 0, 'Only an argument for all n is a proof.', 'Sirf har n ka tark proof hai.'),
    mcq('How many counterexamples are needed to refute "for all n"?', '"Har n ke liye" ko galat karne ke liye kitne counterexamples chahiye?', ['1', '2', [ 'infinitely many', 'anant' ]], 0, 'One is enough.', 'Ek kaafi hai.'),
    mcq('Where does the "all cats" proof break?', '"Sab billiyan" wala proof kahan tootta hai?', [['at the step from 1 to 2', '1 se 2 ke kadam par'], ['at n = 100', 'n = 100 par'], ['at the base case n = 1', 'base case n = 1 par']], 0, 'The two groups of one cat don\'t overlap.', 'Ek-ek billi ke do groups mein kuch common nahi.'),
    mcq('Someone "proves" that the Fibonacci numbers are O(n): "F(n−1) and F(n−2) are O(n), and O(n) + O(n) = O(n)". What is wrong?', 'Koi "saabit" karta hai ki Fibonacci O(n) hai: "F(n−1) aur F(n−2) O(n) hain, aur O(n) + O(n) = O(n)". Galti kya hai?', [['The constant grows in every step; there is no single c for all n', 'Constant har kadam par badhta hai; sab n ke liye ek c nahi hai'], ['F(1) is wrong', 'F(1) galat hai'], ['O(n) + O(n) = O(n²)', 'O(n) + O(n) = O(n²)']], 0, 'O(n) needs one fixed constant. Adding two bounds doubles it each time.', 'O(n) ko ek tay constant chahiye. Do bounds jodne par wo har baar badhta hai.'),
    mcq('An algorithm does O(n) work for one half of the inputs and O(1) for the other half. Its worst case is…', 'Ek algorithm aadhe inputs par O(n) aur aadhe par O(1) kaam karta hai. Worst case…', ['O(n)', 'O(1)', 'O(n/2 + 1/2)'], 0, 'The worst case looks only at the most expensive input.', 'Worst case sirf sabse mehnga input dekhta hai.'),
  ),

  h('Practice: claims about numbers', 'Practice: numbers ke daave'),
  fn({ en: '**The general tool.** `claim(n)` returns True or False. Return the smallest n from `start` to `limit` for which it is **False**, or `None` if there is none.', hi: '**Aam tool.** `claim(n)` True ya False deta hai. `start` se `limit` tak ka sabse chhota n return karo jiske liye wo **False** ho, ya na ho to `None`.', sig: 'first_failure(claim, start, limit)', sol: c`def first_failure(claim, start, limit):
    for n in range(start, limit + 1):
        if not claim(n):
            return n
    return None`, cases: '[(lambda n: n < 50, 1, 100), (lambda n: n * n >= n, 0, 200), (lambda n: 2 ** n > n ** 3, 10, 30), (lambda n: 2 ** n > n ** 3, 1, 30), (lambda n: (n * n + n) % 2 == 0, 0, 300), (lambda n: n % 7 != 0, 8, 8)]', ex: ['first_failure(lambda n: n < 50, 1, 100) == 50', 'first_failure(lambda n: n >= 0, 0, 10) is None'] }),
  fn({ en: '**Fibonacci is not O(n).** With F(1) = 1, F(2) = 2, F(n) = F(n−1) + F(n−2): for every constant c ≥ 1 there is an n with F(n) > c · n. Return the smallest such n.', hi: '**Fibonacci O(n) nahi hai.** F(1) = 1, F(2) = 2, F(n) = F(n−1) + F(n−2): har constant c ≥ 1 ke liye ek n hai jisme F(n) > c · n. Sabse chhota aisa n return karo.', sig: 'fib_breaks_line(c)', one: true, sol: c`def fib_breaks_line(c):
    a, b = 1, 2            # F(1), F(2)
    n = 1
    while a <= c * n:
        a, b = b, a + b
        n += 1
    return n`, gen: 'R.randint(1, 10**6)', ex: ['fib_breaks_line(1) == 4', 'fib_breaks_line(100) == 17'] }),
  fn({ en: '**Neither one nor the other.** Build a list `[f(1), f(2), …, f(limit)]` of positive whole numbers that is neither O(n) nor Ω(n): the test asks that for every n ≥ 100, among f(n) and f(n + 1) one is **at least n² / 10** and the other is **at most 10**.', hi: '**Na ye na wo.** Positive poore numbers ki list `[f(1), f(2), …, f(limit)]` banao jo na O(n) hai na Ω(n): test maangta hai ki har n ≥ 100 ke liye f(n) aur f(n + 1) mein se ek **kam se kam n² / 10** ho aur doosra **zyada se zyada 10**.', sig: 'wild_function(limit)', one: true, cases: '[150, 1000, 5000]', mode: 'lambda got, want, args: isinstance(got, list) and len(got) == args[0] and all(isinstance(x, int) and x > 0 for x in got) and all(10 * max(got[n - 1], got[n]) >= n * n and min(got[n - 1], got[n]) <= 10 for n in range(100, args[0]))', sol: c`def wild_function(limit):
    return [n * n if n % 2 == 0 else 1 for n in range(1, limit + 1)]`, hint: ['Let it jump: one rule for even n, another for odd n.', 'Use uchhalne do: even n ke liye ek rule, odd ke liye doosra.'] }),
  fn({ en: '**The base doesn\'t matter.** log₂ n and log_b n differ only by a constant factor. Return `(smallest, largest)` of log₂(n) / log_b(n) for n = 2 … limit, both rounded to 6 digits. (Look at the result: both are the same number. Which one?)', hi: '**Base se fark nahi.** log₂ n aur log_b n mein sirf constant factor ka fark hai. n = 2 … limit ke liye log₂(n) / log_b(n) ka `(sabse chhota, sabse bada)` 6 digits tak round karke return karo. (Result dekho: dono ek hi number. Kaunsa?)', sig: 'log_ratio_range(b, limit)', sol: c`import math

def log_ratio_range(b, limit):
    ratios = [math.log2(n) / math.log(n, b) for n in range(2, limit + 1)]
    return round(min(ratios), 6), round(max(ratios), 6)`, gen: '(R.randint(3, 20), R.randint(2, 500))', ex: ['log_ratio_range(8, 100) == (3.0, 3.0)'] }),
  fn({ en: '**The picture for 1 + 2 + … + n.** Pair the smallest with the largest: `(1, n), (2, n − 1), …`; every pair has the sum n + 1. For odd n the number in the middle stays alone, as a tuple with one number. Return the list.', hi: '**1 + 2 + … + n ki tasveer.** Sabse chhote ko sabse bade ke saath jodo: `(1, n), (2, n − 1), …`; har jodi ka jod n + 1. Odd n ke liye beech wala akela rehta hai, ek number ka tuple. List return karo.', sig: 'gauss_pairs(n)', one: true, sol: c`def gauss_pairs(n):
    pairs = [(i, n + 1 - i) for i in range(1, n // 2 + 1)]
    if n % 2 == 1:
        pairs.append(((n + 1) // 2,))
    return pairs`, gen: 'R.randint(0, 30)', ex: ['gauss_pairs(4) == [(1, 4), (2, 3)]', 'gauss_pairs(5) == [(1, 5), (2, 4), (3,)]'] }),

  h('Practice: the rules of big-O, with real constants', 'Practice: big-O ke rules, asli constants ke saath'),
  p(`"d(n) is O(f(n))" means: there are numbers c and n₀ with d(n) ≤ c · f(n) for all n ≥ n₀. The pair (c, n₀) is the **witness**. The rules of big-O (sums, products, chains) are nothing but recipes that make a new witness from old ones.`,
    `"d(n) O(f(n)) hai" ka matlab: aise c aur n₀ hain ki sab n ≥ n₀ ke liye d(n) ≤ c · f(n). Jodi (c, n₀) **gawah** hai. Big-O ke rules (jod, guna, chain) bas purane gawahon se naya gawah banane ki recipes hain.`),
  fn({ en: 'You know d ≤ c1·f for n ≥ n1. Depending on `rule` you also know a second fact with (c2, n2). Return the witness `(c, n0)` for the new statement: the **smallest** c and n0 that these facts always guarantee:\n\n- `"times a"`: a·d is O(f); here c2 is the factor a > 0 and n2 plays no role\n- `"product"`: with e ≤ c2·g for n ≥ n2: d·e is O(f·g)\n- `"sum"`: with e ≤ c2·g for n ≥ n2: d + e is O(f + g)\n- `"chain"`: with f ≤ c2·g for n ≥ n2: d is O(g)\n- `"turn"`: f is Ω(d), that means f ≥ c·d (n2, c2 play no role); return c as a float', hi: 'Pata hai ki n ≥ n1 ke liye d ≤ c1·f. `rule` ke hisaab se (c2, n2) wala doosra fact bhi pata hai. Naye statement ka gawah `(c, n0)` return karo: **sabse chhota** c aur n0 jiski ye facts hamesha guarantee dete hain:\n\n- `"times a"`: a·d O(f) hai; yahan c2 factor a > 0 hai, n2 ka koi kaam nahi\n- `"product"`: n ≥ n2 par e ≤ c2·g ke saath: d·e O(f·g) hai\n- `"sum"`: n ≥ n2 par e ≤ c2·g ke saath: d + e O(f + g) hai\n- `"chain"`: n ≥ n2 par f ≤ c2·g ke saath: d O(g) hai\n- `"turn"`: f Ω(d) hai, yaani f ≥ c·d (n2, c2 ka kaam nahi); c float mein return karo', sig: 'new_witness(rule, c1, n1, c2, n2)', sol: c`def new_witness(rule, c1, n1, c2, n2):
    if rule == "times a":
        return c1 * c2, n1
    if rule == "product":
        return c1 * c2, max(n1, n2)
    if rule == "sum":
        return max(c1, c2), max(n1, n2)
    if rule == "chain":
        return c1 * c2, max(n1, n2)
    return 1 / c1, n1`, gen: '(R.choice(["times a", "product", "sum", "chain", "turn"]), R.randint(1, 9), R.randint(1, 50), R.randint(1, 9), R.randint(1, 50))', ex: ['new_witness("product", 3, 10, 2, 40) == (6, 40)', 'new_witness("sum", 3, 10, 5, 2) == (5, 10)', 'new_witness("turn", 4, 7, 1, 1) == (0.25, 7)'], hint: ['For the sum: c1·f + c2·g ≤ max(c1, c2)·(f + g). Both facts hold only from the larger n₀ on.', 'Jod ke liye: c1·f + c2·g ≤ max(c1, c2)·(f + g). Dono facts bade n₀ se hi sahi hain.'] }),
  fn({ en: '**No rule for minus.** Return two functions `(d, e)` with 0 ≤ d(n) ≤ 3n and 0 ≤ e(n) ≤ 3n for all n ≥ 1, so that d(n) − e(n) ≥ n for all n ≥ 1. Both are O(n), and O(n) − O(n) might look like "nothing is left" (n − n = 0), but the difference still grows.', hi: '**Minus ka koi rule nahi.** Do functions `(d, e)` return karo jinme sab n ≥ 1 ke liye 0 ≤ d(n) ≤ 3n aur 0 ≤ e(n) ≤ 3n ho, aur d(n) − e(n) ≥ n ho. Dono O(n) hain, aur O(n) − O(n) dekhne mein "kuch nahi bacha" (n − n = 0) lagta hai, par fark phir bhi badhta hai.', sig: 'minus_is_no_rule()', cases: '[()]', mode: 'lambda got, want, args: len(got) == 2 and all(0 <= got[0](n) <= 3 * n and 0 <= got[1](n) <= 3 * n and got[0](n) - got[1](n) >= n for n in range(1, 300))', sol: c`def minus_is_no_rule():
    def d(n):
        return 3 * n
    def e(n):
        return n
    return d, e` }),
  fn({ en: 'Return the smallest n₀ ≥ 1 such that f(n) ≤ c · g(n) for **all** n from n₀ to `limit`, or `None` if it fails at `limit`. (Try: n ≤ n·log₂ n, n·log₂ n ≤ n², 2ⁿ⁺¹ ≤ 2·2ⁿ.)', hi: 'Sabse chhota n₀ ≥ 1 return karo jisse `limit` tak **har** n ke liye f(n) ≤ c · g(n) ho, ya `limit` par fail ho to `None`. (Try karo: n ≤ n·log₂ n, n·log₂ n ≤ n², 2ⁿ⁺¹ ≤ 2·2ⁿ.)', sig: 'holds_from(f, g, c, limit)', cases: '[(lambda n: n, lambda n: n * __import__("math").log2(n), 1, 200), (lambda n: n * __import__("math").log2(n), lambda n: n * n, 1, 200), (lambda n: 2 ** (n + 1), lambda n: 2 ** n, 2, 100), (lambda n: 2 ** (n + 1), lambda n: 2 ** n, 1, 100), (lambda n: 100 * n + 5, lambda n: n * n, 1, 300), (lambda n: n ** 3, lambda n: 50 * n * n, 1, 60), (lambda n: (n + 1) ** 5, lambda n: n ** 5, 2, 90)]', sol: c`def holds_from(f, g, c, limit):
    start = None
    for n in range(limit, 0, -1):
        if f(n) > c * g(n):
            break
        start = n
    return start`, ex: ['holds_from(lambda n: 100 * n, lambda n: n * n, 1, 300) == 100', 'holds_from(lambda n: n * n, lambda n: n, 5, 50) is None'] }),
  fn({ en: '**Rounding up costs at most a factor 2.** `values` are numbers greater than 1. Return the largest ratio ⌈x⌉ / x, rounded to 4 digits. (It is always below 2. Why? ⌈x⌉ < x + 1 and 1 < x.)', hi: '**Upar round karne ka kharcha zyada se zyada factor 2.** `values` 1 se bade numbers hain. Sabse bada ratio ⌈x⌉ / x 4 digits tak round karke return karo. (Hamesha 2 se kam. Kyun? ⌈x⌉ < x + 1 aur 1 < x.)', sig: 'ceiling_factor(values)', one: true, sol: c`import math

def ceiling_factor(values):
    return round(max(math.ceil(x) / x for x in values), 4)`, gen: '[1 + R.randint(1, 5000) / 1000 for _ in range(R.randint(1, 9))]', ex: ['ceiling_factor([1.25, 3.0]) == 1.6'] }),
  fn({ en: '**The logarithm of a polynomial.** For p(n) = coeffs[0] + coeffs[1]·n + coeffs[2]·n² + … (all ≥ 0, p(n) ≥ 2 for n ≥ 2) return the largest value of log₂ p(n) / log₂ n for n = 2 … limit, rounded to 4 digits. However large the degree, this stays below a constant: log p(n) is O(log n).', hi: '**Polynomial ka logarithm.** p(n) = coeffs[0] + coeffs[1]·n + coeffs[2]·n² + … (sab ≥ 0, n ≥ 2 par p(n) ≥ 2) ke liye n = 2 … limit par log₂ p(n) / log₂ n ki sabse badi value 4 digits tak round karke return karo. Degree kitni bhi ho, ye ek constant se neeche rehta hai: log p(n) O(log n) hai.', sig: 'log_of_polynomial(coeffs, limit)', sol: c`import math

def log_of_polynomial(coeffs, limit):
    best = 0
    for n in range(2, limit + 1):
        p = sum(a * n ** k for k, a in enumerate(coeffs))
        best = max(best, math.log2(p) / math.log2(n))
    return round(best, 4)`, gen: '([R.randint(0, 9) for _ in range(R.randint(1, 5))] + [R.randint(1, 9)], R.randint(2, 200))', ex: ['log_of_polynomial([0, 0, 1], 100) == 2.0'] }),

  h('Practice: how many steps?', 'Practice: kitne steps?'),
  fn({ en: '**Best and worst by trying all.** `steps(order)` counts the work of some algorithm for one list. Return `(fewest, most)` over **all orders** of the numbers 1 … n (n ≤ 7).', hi: '**Sab try karke best aur worst.** `steps(order)` kisi algorithm ka kaam ek list ke liye ginta hai. 1 … n (n ≤ 7) ke **sab kramon** par `(sabse kam, sabse zyada)` return karo.', sig: 'extreme_steps(steps, n)', sol: c`from itertools import permutations

def extreme_steps(steps, n):
    counts = [steps(list(order)) for order in permutations(range(1, n + 1))]
    return min(counts), max(counts)`, cases: '[(lambda a: a.index(1) + 1, 5), (lambda a: sum(1 for i in range(len(a)) for j in range(i) if a[j] > a[i]), 6), (lambda a: len(a), 4), (lambda a: sum(1 for i in range(1, len(a)) if a[i] > max(a[:i])) + 1, 6)]', ex: ['extreme_steps(lambda a: a.index(1) + 1, 5) == (1, 5)'] }),
  fn({ en: 'Return how often the innermost line runs in each of these five programs, as a tuple, **without any loop** (n up to 10⁹):\n\n1. `for i in range(0, n, 2)`\n2. `for i in range(n): for j in range(i + 1)`\n3. `for i in range(n): for j in range(0, i + 1, 2)`\n4. `for i in range(n): for j in range(i): for k in range(n)`\n5. `for i in range(n): for j in range(i * i)`', hi: 'In paanch programs mein sabse andar wali line kitni baar chalti hai, tuple mein **bina loop** return karo (n 10⁹ tak):\n\n1. `for i in range(0, n, 2)`\n2. `for i in range(n): for j in range(i + 1)`\n3. `for i in range(n): for j in range(0, i + 1, 2)`\n4. `for i in range(n): for j in range(i): for k in range(n)`\n5. `for i in range(n): for j in range(i * i)`', sig: 'five_loop_counts(n)', one: true, forbid: ['for', 'while'], sol: c`def five_loop_counts(n):
    first = (n + 1) // 2
    second = n * (n + 1) // 2
    m = n // 2                          # the counts are 1, 1, 2, 2, 3, 3, ...
    third = m * (m + 1) + (m + 1 if n % 2 == 1 else 0)
    fourth = n * n * (n - 1) // 2
    fifth = (n - 1) * n * (2 * n - 1) // 6
    return first, second, third, fourth, fifth`, ref: c`def five_loop_counts(n):
    if n <= 60:
        a = sum(1 for i in range(0, n, 2))
        b = sum(1 for i in range(n) for j in range(i + 1))
        cc = sum(1 for i in range(n) for j in range(0, i + 1, 2))
        d = sum(1 for i in range(n) for j in range(i) for k in range(n))
        e = sum(1 for i in range(n) for j in range(i * i))
        return a, b, cc, d, e
    m = n // 2
    return (n + 1) // 2, n * (n + 1) // 2, m * (m + 1) + (m + 1) * (n % 2), n * n * (n - 1) // 2, (n - 1) * n * (2 * n - 1) // 6`, gen: 'R.randint(0, 30)', cases: '[0, 1, 2, 10**9, 10**9 - 1]', ex: ['five_loop_counts(3) == (2, 6, 4, 9, 5)'], hint: ['For number 3 write down the counts of the inner loop for i = 0, 1, 2, 3, 4, 5: they are 1, 1, 2, 2, 3, 3.', 'Number 3 ke liye andar wale loop ki ginti i = 0, 1, 2, 3, 4, 5 par likho: 1, 1, 2, 2, 3, 3.'] }),
  fn({ en: 'For a list of n numbers let L = ⌊log₂ n⌋ + 1. An algorithm works n steps on every **even** number and L steps on every **odd** one. Return `(steps for this list, best possible, worst possible)` for lists of this length (n ≥ 1).', hi: 'n numbers ki list ke liye L = ⌊log₂ n⌋ + 1. Algorithm har **even** number par n steps aur har **odd** par L steps karta hai. Is length (n ≥ 1) ke liye `(is list ke steps, best mumkin, worst mumkin)` return karo.', sig: 'mixed_cost(nums)', one: true, sol: c`def mixed_cost(nums):
    n = len(nums)
    L = n.bit_length()                  # floor(log2 n) + 1
    now = sum(n if x % 2 == 0 else L for x in nums)
    return now, min(n * n, n * L), max(n * n, n * L)`, gen: 'rand_list(R, R.randint(1, 20))', ex: ['mixed_cost([2, 3, 5, 7]) == (13, 12, 16)', 'mixed_cost([1, 2]) == (4, 4, 4)'], hint: ['For n = 1 and 2 the "cheap" case is not cheaper. Use min and max.', 'n = 1 aur 2 par "sasta" case sasta nahi hota. min aur max use karo.'] }),
  fn({ en: 'Three algorithms work on a list of n ≥ 1 items; L = ⌊log₂ n⌋ + 1. **A**: L steps for each item. **B**: chooses L items and does n steps for each. **D**: calls a helper on every position i = 0 … n − 1, and the helper needs i steps. Return the total steps for `kind` "A", "B" or "D". Which two are always equal?', hi: 'Teen algorithms n ≥ 1 items ki list par: L = ⌊log₂ n⌋ + 1. **A**: har item par L steps. **B**: L items chunkar har ek par n steps. **D**: har position i = 0 … n − 1 par helper bulata hai jise i steps chahiye. `kind` "A", "B" ya "D" ke kul steps return karo. Kaunse do hamesha barabar hain?', sig: 'total_work(kind, n)', sol: c`def total_work(kind, n):
    L = n.bit_length()
    if kind == "A":
        return n * L
    if kind == "B":
        return L * n
    return n * (n - 1) // 2`, gen: '(R.choice("ABD"), R.randint(1, 10**6))', ex: ['total_work("A", 8) == 32', 'total_work("D", 8) == 28'] }),

  h('Practice: stacks and queues on paper', 'Practice: kaagaz par stacks aur queues'),
  fn({ en: 'An empty stack or queue gets `adds` insertions, `looks` peeks and `removes` removals; `failed` of the removals found it empty (the error was caught, nothing changed). Return the size at the end.', hi: 'Khaali stack ya queue mein `adds` insertions, `looks` peeks aur `removes` removals hote hain; unme se `failed` removals par wo khaali tha (error pakad liya, kuch nahi badla). Ant ka size return karo.', sig: 'size_at_end(adds, looks, removes, failed)', sol: c`def size_at_end(adds, looks, removes, failed):
    return adds - (removes - failed)`, gen: '(lambda a, f: (a, R.randint(0, 20), R.randint(0, a) + f, f))(R.randint(0, 40), R.randint(0, 6))', ex: ['size_at_end(9, 4, 7, 2) == 4'], hint: ['Peeks change nothing, failed removals change nothing.', 'Peek se kuch nahi badalta, failed removal se bhi nahi.'] }),
  fn({ en: 'The queue is a **circular array** with `capacity` cells that never has to grow. It starts with the front in cell 0. After `removes` removals, `failed` of them on an empty queue, in which cell is the front?', hi: 'Queue `capacity` cells wala **circular array** hai jise kabhi badhna nahi padta. Front cell 0 se shuru. `removes` removals ke baad, jinme `failed` khaali queue par the, front kis cell mein hai?', sig: 'front_cell(capacity, removes, failed)', sol: c`def front_cell(capacity, removes, failed):
    return (removes - failed) % capacity`, gen: '(lambda f: (R.randint(1, 30), f + R.randint(0, 80), f))(R.randint(0, 6))', ex: ['front_cell(20, 9, 2) == 7', 'front_cell(5, 9, 0) == 4'] }),
  cls({ name: 'RingLine', en: '**Repair shop.** `RingLine(cells)` is a circular queue: `enter(x)`, `leave()` (first item or `None`), `items()` (list from front to back). When it is full it moves into a list twice as long. The starter works until it grows after some items have left. Find out why, then repair `_grow`.', hi: '**Marammat ki dukaan.** `RingLine(cells)` circular queue hai: `enter(x)`, `leave()` (pehla item ya `None`), `items()` (aage se peeche ki list). Bhar jaaye to do guni lambi list mein jaati hai. Starter tab tak chalta hai jab tak kuch items nikalne ke baad badhna na pade. Pata karo kyun, phir `_grow` theek karo.', starter: 'class RingLine:\n    def __init__(self, cells):\n        self.data = [None] * cells\n        self.front = 0\n        self.size = 0\n\n    def enter(self, x):\n        if self.size == len(self.data):\n            self._grow()\n        self.data[(self.front + self.size) % len(self.data)] = x\n        self.size += 1\n\n    def leave(self):\n        if self.size == 0:\n            return None\n        x = self.data[self.front]\n        self.front = (self.front + 1) % len(self.data)\n        self.size -= 1\n        return x\n\n    def items(self):\n        return [self.data[(self.front + k) % len(self.data)] for k in range(self.size)]\n\n    def _grow(self):\n        old = self.data\n        self.data = [None] * (2 * len(old))\n        for k in range(self.size):\n            self.data[k] = old[k]\n        self.front = 0\n', sol: c`class RingLine:
    def __init__(self, cells):
        self.data = [None] * cells
        self.front = 0
        self.size = 0

    def enter(self, x):
        if self.size == len(self.data):
            self._grow()
        self.data[(self.front + self.size) % len(self.data)] = x
        self.size += 1

    def leave(self):
        if self.size == 0:
            return None
        x = self.data[self.front]
        self.front = (self.front + 1) % len(self.data)
        self.size -= 1
        return x

    def items(self):
        return [self.data[(self.front + k) % len(self.data)] for k in range(self.size)]

    def _grow(self):
        old = self.data
        self.data = [None] * (2 * len(old))
        for k in range(self.size):
            # start reading at the old front and go around the end
            self.data[k] = old[(self.front + k) % len(old)]
        self.front = 0`, ops: '[[(3,), ("enter", "a"), ("enter", "b"), ("enter", "c"), ("leave",), ("enter", "d"), ("enter", "e"), ("items",)]]', gen: '[(R.randint(1, 4),)] + [R.choice([("enter", R.randint(1, 99)), ("enter", R.randint(1, 99)), ("leave",), ("items",)]) for _ in range(R.randint(4, 16))]', hint: ['Draw the cells for: enter a, b, c; leave; enter d; enter e with 3 cells. Which cell holds the front when it grows?', 'Cells banao: enter a, b, c; leave; enter d; enter e, 3 cells ke saath. Badhte waqt front kis cell mein hai?'] }),
  fn({ en: '**A definition that calls itself.** A text of brackets `()[]{}` is well formed if it is empty, or if it is `(`X`)`Y (or with `[]`, `{}`) where X and Y are well formed. Turn exactly this definition into a recursive function: a stack (list) is not allowed. (Texts have at most 30 characters.)', hi: '**Khud ko bulane wali definition.** Brackets `()[]{}` ka text sahi hai agar khaali ho, ya `(`X`)`Y ho (ya `[]`, `{}` ke saath) jahan X aur Y sahi hon. Isi definition ko recursive function banao: stack (list) mana hai. (Text mein zyada se zyada 30 characters.)', sig: 'well_formed(s)', one: true, forbid: ['append', 'pop', 'replace', '['  + ']'], sol: c`def well_formed(s):
    if s == "":
        return True
    pairs = {"(": ")", "[": "]", "{": "}"}
    if s[0] not in pairs:
        return False
    for i in range(1, len(s), 2):          # X has even length
        if s[i] == pairs[s[0]] and well_formed(s[1:i]) and well_formed(s[i + 1:]):
            return True
    return False`, gen: 'R.choice(["", "()", "([])", "([)]", "()[]{}", "{[()()]}", "(", ")(", "((())", "[({})]()"]) + R.choice(["", "()", "]"])', ex: ['well_formed("([]){}") == True', 'well_formed("([)]") == False'], hint: ['Try every possible partner of the first bracket.', 'Pehle bracket ke har mumkin saathi ko try karo.'] }),

  h('Practice: little games', 'Practice: chhote khel'),
  fn({ en: '**One comparison.** `pile` is a stack (a list, top at the end) with three different numbers in unknown order. Return one of the numbers so that you catch the **largest** in at least 4 of the 6 possible orders. You may take numbers off with `pile.pop()`, but compare only **once** and never look at the third number.', hi: '**Ek comparison.** `pile` ek stack hai (list, top ant mein) jisme teen alag numbers anjaan kram mein hain. Ek number aise return karo ki 6 mumkin kramon mein se kam se kam 4 mein **sabse bada** mile. `pile.pop()` se numbers utha sakte ho, par sirf **ek baar** compare karo aur teesra number kabhi mat dekho.', sig: 'catch_largest(pile)', one: true, cases: '[[3, 8, 5], [3, 5, 8], [8, 3, 5], [8, 5, 3], [5, 3, 8], [5, 8, 3]]', forbid: ['max', 'sorted', 'sort', 'for', 'while'], sol: c`def catch_largest(pile):
    a = pile.pop()
    b = pile.pop()
    return a if a > b else b`, ex: ['catch_largest([3, 8, 5]) == 8'], hint: ['Take two numbers and return the larger one. It fails only when the largest is the one you left: 2 of 6 orders.', 'Do numbers uthao aur bada return karo. Ye tabhi fail hota hai jab sabse bada wahi ho jo chhoda: 6 mein se 2 kram.'] }),
  fn({ en: '**Two bags.** You have `odd` odd-numbered and `even` even-numbered balls (both ≥ 1) and put **all** of them into two non-empty bags. A friend picks a bag (50 : 50) and then a random ball from it; you win if the number is **odd**. Try all ways to fill the bags and return the best winning chance, rounded to 6 digits.', hi: '**Do thaile.** Tumhare paas `odd` odd-number aur `even` even-number wali balls hain (dono ≥ 1) aur **sab** do non-empty thailon mein daalte ho. Dost ek thaila chunta hai (50 : 50) aur usme se koi bhi ball; number **odd** ho to tum jeete. Thaile bharne ke sab tareeke try karo aur jeetne ka sabse accha chance 6 digits tak round karke return karo.', sig: 'best_bag_chance(odd, even)', sol: c`def best_bag_chance(odd, even):
    best = 0
    for o in range(odd + 1):
        for e in range(even + 1):
            first, second = o + e, odd + even - o - e
            if first == 0 or second == 0:
                continue
            best = max(best, (o / first + (odd - o) / second) / 2)
    return round(best, 6)`, gen: '(R.randint(1, 12), R.randint(1, 12))', cases: '[(50, 50)]', ex: ['best_bag_chance(1, 1) == 0.5', 'best_bag_chance(2, 2) == 0.666667'], hint: ['After running it, look at the best split: one bag holds a single odd ball!', 'Chalane ke baad best bantwara dekho: ek thaile mein bas ek odd ball!'] }),
  cls({ name: 'TextBox', en: '**A piece of a text editor.** Which data and methods belong together in the box in which you type? Write class `TextBox()`: `type(text)` inserts at the cursor, `left()` and `right()` move the cursor one place (nothing happens at the ends), `backspace()` deletes the character before the cursor and returns it (`None` if there is none), `show()` returns the text with `|` at the cursor.', hi: '**Text editor ka tukda.** Jis box mein tum type karte ho usme kaunsa data aur kaunse methods saath hone chahiye? Class `TextBox()` likho: `type(text)` cursor par daalta hai, `left()` aur `right()` cursor ko ek jagah khiskate hain (siron par kuch nahi), `backspace()` cursor se pehle wala character hata kar return karta hai (na ho to `None`), `show()` cursor ki jagah `|` ke saath text return karta hai.', starter: 'class TextBox:\n    def __init__(self):\n        pass\n', sol: c`class TextBox:
    def __init__(self):
        self.before = ""        # text left of the cursor
        self.after = ""         # text right of the cursor

    def type(self, text):
        self.before += text

    def left(self):
        if self.before:
            self.after = self.before[-1] + self.after
            self.before = self.before[:-1]

    def right(self):
        if self.after:
            self.before += self.after[0]
            self.after = self.after[1:]

    def backspace(self):
        if not self.before:
            return None
        ch = self.before[-1]
        self.before = self.before[:-1]
        return ch

    def show(self):
        return self.before + "|" + self.after`, ops: '[[(), ("type", "dsa"), ("left",), ("backspace",), ("show",), ("right",), ("right",), ("type", "!"), ("show",)]]', gen: '[()] + [R.choice([("type", R.choice(["a", "bc", "x"])), ("left",), ("right",), ("backspace",), ("show",)]) for _ in range(R.randint(3, 14))]' }),
);
