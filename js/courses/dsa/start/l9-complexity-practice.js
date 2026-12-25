// DSA › Getting ready › Complexity practice: the rules of Big-O with small proofs, experiments, and counting problems.
// Original lesson written for CodeSeekho.
import { c, p, h, tip, warn, ex, quiz, mcq, out, fn, lesson } from '../kit.js';

const withRun = (stub, sol, runner) => ({
  starter: `${stub.trim()}\n\n\n# test helper: leave this part as it is\n${runner.trim()}\n`,
  sol: `${sol.trim()}\n\n\n${runner.trim()}`,
});

export default lesson('complexity-practice', 'Complexity practice: Big-O rules, small proofs and fair experiments', 'Complexity practice: Big-O ke niyam, chhote proofs aur sahi experiments',
  p(`You know what O(n) and O(n²) mean. This lesson makes you **sure** of them: why the rules are true, how to prove or disprove a claim, how to measure real programs fairly, and how to count steps in tricky code.

**The definition in simple words.** f(n) is O(g(n)) if, after some point, f never gets above a fixed multiple of g. In symbols: there are constants **c > 0** and **n₀** such that f(n) ≤ c · g(n) for every n ≥ n₀.

Think of two runners. g is a runner who may be given shoes that make her c times faster. If with those shoes she is never overtaken after some moment n₀, then f is O(g). The shoes are the constant; the moment is n₀.

**How to prove "f is O(g)"**: find one pair (c, n₀) and show the inequality.
Example: 5n + 40 is O(n). For n ≥ 40 we have 40 ≤ n, so 5n + 40 ≤ 6n. Take c = 6, n₀ = 40. ∎

**How to disprove it**: show that no constant works. Is n² in O(n)? It would need n² ≤ c·n, that is n ≤ c, for all large n. No fixed c can do that. ∎`,
    `Tum jaante ho O(n) aur O(n²) ka matlab. Ye lesson tumhe unka **pakka yakeen** dilata hai: niyam sach kyun hain, daawe ko saabit ya galat kaise karte hain, asli programs ko sahi tareeke se kaise naapte hain, aur tricky code mein kadam kaise ginte hain.

**Definition saade shabdon mein.** f(n), O(g(n)) hai agar kisi mod ke baad f kabhi g ke ek fixed guna se upar na jaaye. Symbols mein: constants **c > 0** aur **n₀** hain jinke liye har n ≥ n₀ par f(n) ≤ c · g(n).

Do runners socho. g wo runner hai jise aise joote diye ja sakte hain jo use c guna tez kar den. Agar un jooton ke saath kisi pal n₀ ke baad use koi overtake na kare, to f, O(g) hai. Joote constant hain; wo pal n₀ hai.

**"f, O(g) hai" kaise saabit karein**: ek jodi (c, n₀) dhoondho aur inequality dikhao.
Example: 5n + 40, O(n) hai. n ≥ 40 par 40 ≤ n, isliye 5n + 40 ≤ 6n. c = 6, n₀ = 40 lo. ∎

**Galat kaise saabit karein**: dikhao ki koi constant nahi chalta. Kya n², O(n) mein hai? Uske liye n² ≤ c·n, yaani n ≤ c, saare bade n par chahiye. Koi fixed c ye nahi kar sakta. ∎`),

  h('The rules, each with a tiny proof', 'Niyam, har ek chhote proof ke saath'),
  p(`Suppose d(n) ≤ c₁·f(n) and e(n) ≤ c₂·g(n) for all large n.

1. **Constants don't matter.** a·d(n) ≤ (a·c₁)·f(n), so a·d is still O(f).
2. **One part after another adds.** d + e ≤ c₁f + c₂g ≤ max(c₁, c₂)·(f + g), so d + e is O(f + g).
3. **Only the biggest part counts.** max(f, g) ≤ f + g ≤ 2·max(f, g). So O(f + g) and O(max(f, g)) mean the same.
4. **Nested parts multiply.** d·e ≤ (c₁c₂)·(f·g): a loop running O(f) times around work O(g) costs O(f·g).
5. **Chains work.** If d is O(f) and f is O(g), then d ≤ c₁f ≤ c₁c·g, so d is O(g).
6. **Subtraction does not work.** d = 2n and e = n are both O(n), but d − e = n is not O(n − n) = O(0).
7. **Ω is O read backwards.** f ≤ c·g is the same sentence as g ≥ (1/c)·f. So f is O(g) exactly when g is Ω(f).
8. **Polynomials:** the highest power wins. (n + 1)⁵ ≤ (2n)⁵ = 32·n⁵ for n ≥ 1, so it is O(n⁵).
9. **Logs of polynomials are just log n.** log(n⁷) = 7·log n. And the **base** of a log doesn't matter: log₂ n = log₁₀ n / log₁₀ 2, a constant factor.
10. **Exponents are delicate.** 2ⁿ⁺¹ = 2·2ⁿ is O(2ⁿ), but 2²ⁿ = (2ⁿ)² is **not** O(2ⁿ).

"The running time is O(n)" already talks about the worst case: if even the worst input of size n is below c·n, every input is. So "worst case O(n)" and "always O(n)" say the same thing.`,
    `Maano saare bade n ke liye d(n) ≤ c₁·f(n) aur e(n) ≤ c₂·g(n).

1. **Constants maayne nahi rakhte.** a·d(n) ≤ (a·c₁)·f(n), isliye a·d ab bhi O(f).
2. **Ek ke baad ek hissa judta hai.** d + e ≤ c₁f + c₂g ≤ max(c₁, c₂)·(f + g), isliye d + e, O(f + g).
3. **Sirf sabse bada hissa ginte hain.** max(f, g) ≤ f + g ≤ 2·max(f, g). Isliye O(f + g) aur O(max(f, g)) ek hi baat hai.
4. **Nested hisse guna hote hain.** d·e ≤ (c₁c₂)·(f·g): O(f) baar chalne wala loop, andar O(g) kaam, kul O(f·g).
5. **Chain chalti hai.** d, O(f) hai aur f, O(g), to d ≤ c₁f ≤ c₁c·g, isliye d, O(g).
6. **Ghatana nahi chalta.** d = 2n aur e = n dono O(n) hain, par d − e = n, O(n − n) = O(0) nahi hai.
7. **Ω, O ko ulta padhna hai.** f ≤ c·g wahi baat hai jo g ≥ (1/c)·f. Isliye f, O(g) tabhi jab g, Ω(f).
8. **Polynomials:** sabse badi power jeetti hai. n ≥ 1 par (n + 1)⁵ ≤ (2n)⁵ = 32·n⁵, isliye O(n⁵).
9. **Polynomial ka log bas log n hai.** log(n⁷) = 7·log n. Aur log ka **base** maayne nahi rakhta: log₂ n = log₁₀ n / log₁₀ 2, ek constant factor.
10. **Exponents naazuk hain.** 2ⁿ⁺¹ = 2·2ⁿ, O(2ⁿ) hai, lekin 2²ⁿ = (2ⁿ)², O(2ⁿ) **nahi** hai.

"Running time O(n) hai" pehle se worst case ki baat karta hai: agar size n ka sabse bura input bhi c·n se neeche hai to har input hai. Isliye "worst case O(n)" aur "hamesha O(n)" ek hi baat hai.`),

  h('Two proofs that look right but are wrong', 'Do proofs jo sahi lagte hain par galat hain'),
  p(`**"All laptops in a room are the same brand."** Base: with 1 laptop, clear. Step: take n laptops, remove one; the other n − 1 are the same brand (by assumption). Put it back, remove another; again n − 1 have the same brand. So all n match. Wrong! For **n = 2** the two groups of 1 laptop share **no** common laptop, so nothing links the two brands. An induction step must work for every n, including the smallest.

**"Fibonacci is O(n)."** "F(n − 1) is O(n) and F(n − 2) is O(n), so their sum is O(n)." Wrong! Big-O hides a constant, and here the constant grows at every step. In an induction you must keep **one fixed c** the whole way. In truth F(n) grows exponentially: at least like 1.5ⁿ. (If F(n−1) ≥ a·1.5ⁿ⁻¹ and F(n−2) ≥ a·1.5ⁿ⁻², the sum is ≥ a·1.5ⁿ⁻²·2.5, and 2.5 > 1.5² = 2.25.)`,
    `**"Kamre ke saare laptops ek hi brand ke hain."** Base: 1 laptop, saaf hai. Step: n laptops lo, ek hatao; baaki n − 1 ek brand ke hain (maana hua). Use wapas rakho, doosra hatao; phir n − 1 ek brand ke. Isliye saare n same. Galat! **n = 2** par 1-1 laptop ke dono groups mein **koi** saanjha laptop nahi, isliye dono brands ko kuch nahi jodta. Induction step har n par chalna chahiye, sabse chhote par bhi.

**"Fibonacci O(n) hai."** "F(n − 1), O(n) hai aur F(n − 2), O(n), isliye jod O(n)." Galat! Big-O ek constant chhupata hai, aur yahan constant har kadam par badhta hai. Induction mein poore raaste **ek hi fixed c** rakhna hota hai. Sach mein F(n) exponentially badhta hai: kam se kam 1.5ⁿ jaisa. (Agar F(n−1) ≥ a·1.5ⁿ⁻¹ aur F(n−2) ≥ a·1.5ⁿ⁻², to jod ≥ a·1.5ⁿ⁻²·2.5, aur 2.5 > 1.5² = 2.25.)`),

  h('Measuring real programs fairly', 'Asli programs ko sahi se naapna'),
  p(`An **experiment** is useful, but it has limits: times depend on the computer and on what else is running, you can only test some inputs, and you must finish the program first. Counting steps on paper has none of these problems. Good engineers use both.

A fair experiment: use several sizes that **double** (1000, 2000, 4000, …), repeat each measurement and keep the smallest time, and use the same kind of input every time.

Then read the ratio when n doubles:

| Time multiplies by about | Growth |
|---|---|
| 1 | constant or log n |
| 2 | n (a bit more than 2: n log n) |
| 4 | n² |
| 8 | n³ |

On a **log-log chart** (both axes in powers of ten) the function nᵏ becomes a straight line with slope k, because log(nᵏ) = k·log n. So the slope of your measurements tells you the exponent.`,
    `**Experiment** kaam ka hai, par uski seemayein hain: time computer aur baaki chal rahe kaamon par nirbhar hai, tum sirf kuch inputs test kar sakte ho, aur program pehle poora likhna padta hai. Kaagaz par kadam ginne mein ye dikkatein nahi. Acche engineers dono karte hain.

Sahi experiment: kai sizes lo jo **dugne** hote jaayen (1000, 2000, 4000, …), har naap dohraao aur sabse chhota time rakho, aur har baar same tarah ka input do.

Phir n dugna hone par ratio padho:

| Time lagbhag kitne guna | Growth |
|---|---|
| 1 | constant ya log n |
| 2 | n (2 se thoda zyada: n log n) |
| 4 | n² |
| 8 | n³ |

**Log-log chart** (dono axes 10 ki powers mein) par function nᵏ seedhi line ban jaata hai jiska slope k hai, kyunki log(nᵏ) = k·log n. Isliye tumhare naapon ka slope exponent batata hai.`),
  ex('Three ways to compute running averages, timed', 'Running averages ke teen tareeke, time ke saath', c`import time

def averages_nested(a):                 # adds everything again for each position
    out = []
    for j in range(len(a)):
        total = 0
        for i in range(j + 1):
            total += a[i]
        out.append(total / (j + 1))
    return out

def averages_slices(a):                 # shorter code, but sum() still loops: same growth
    return [sum(a[:j + 1]) / (j + 1) for j in range(len(a))]

def averages_running(a):                # remembers the total so far
    out, total = [], 0
    for j, x in enumerate(a, 1):
        total += x
        out.append(total / j)
    return out

def average_time(f, n):
    a, runs, spent = list(range(n)), 0, 0
    start = time.perf_counter()
    while spent < 0.05:                 # repeat short jobs: one run is too quick for the clock
        f(a)
        runs += 1
        spent = time.perf_counter() - start
    return spent / runs

for f in (averages_nested, averages_slices, averages_running):
    times = [average_time(f, n) for n in (300, 600, 1200)]
    print(f.__name__, "time grows by", [round(times[i + 1] / times[i], 1) for i in range(2)])`,
    `- The first version does 1 + 2 + … + n = n(n + 1)/2 additions: O(n²). Doubling n makes it about 4 times slower.
- The second looks like one loop, but \`a[:j+1]\` and \`sum\` each walk over j + 1 items. Hidden loops count too: still O(n²), only with a smaller constant.
- The third does constant work per item: O(n). Doubling n doubles the time.
- Your exact ratios will wobble a little: that is normal for experiments.`,
    `- Pehla version 1 + 2 + … + n = n(n + 1)/2 jod karta hai: O(n²). n dugna karne par lagbhag 4 guna dheema.
- Doosra ek loop jaisa dikhta hai, par \`a[:j+1]\` aur \`sum\` dono j + 1 items par chalte hain. Chhupe loops bhi ginte hain: ab bhi O(n²), bas constant chhota.
- Teesra har item par constant kaam karta hai: O(n). n dugna karne par time dugna.
- Tumhare ratios thode idhar-udhar honge: experiments mein ye normal hai.`),
  tip(`When someone says "my O(n log n) program is slower than your O(n²) one", both can be right for **small** n: big hidden constants matter there. Big-O promises only what happens once n is large enough.`,
    `Jab koi kahe "mera O(n log n) program tumhare O(n²) wale se dheema hai", to **chhote** n par dono sahi ho sakte hain: wahan bade chhupe constants maayne rakhte hain. Big-O sirf ye vaada karta hai ki n kaafi bada hone par kya hoga.`),
  warn(`The size of a **number** is its number of digits, not its value. A loop up to r is fast-looking O(r), but for a number with b bits r is about 2ᵇ: exponential in the input size. That gap is exactly what protects encrypted messages.`,
    `Kisi **number** ka size uske digits ki ginti hai, uski value nahi. r tak ka loop O(r) tez lagta hai, par b bits wale number ke liye r lagbhag 2ᵇ hai: input size mein exponential. Yahi antar encrypted messages ko bachata hai.`),

  quiz(
    mcq('How does this code grow?', 'Ye code kaise badhta hai?', ['O(n²)', 'O(n)', 'O(n log n)', 'O(n³)'], 0, 'The inner loop runs 0 + 1 + … + (n − 1) times, about n²/2.', 'Andar ka loop 0 + 1 + … + (n − 1) baar, lagbhag n²/2.', 'for i in range(n):\n    for j in range(i):\n        work()'),
    mcq('And this one?', 'Aur ye?', ['O(n)', 'O(n²)', 'O(log n)', 'O(1)'], 0, 'A step of 3 gives n/3 rounds. A constant factor doesn\'t change the class.', 'Step 3 se n/3 rounds. Constant factor class nahi badalta.', 'for i in range(0, n, 3):\n    work()'),
    mcq('And this one?', 'Aur ye?', ['O(n)', 'O(n²)', 'O(n log n)', 'O(1)'], 0, 'Two loops one after the other add up: n + n = 2n.', 'Ek ke baad ek do loops judte hain: n + n = 2n.', 'total = 0\nfor x in a:\n    total += x\nfor x in a:\n    total -= x'),
    mcq('And this one? (a and b both have n items)', 'Aur ye? (a aur b dono mein n items)', ['O(n³)', 'O(n²)', 'O(n log n)', 'O(2ⁿ)'], 0, 'For each of n values of i, the two inner loops do about n²/2 steps.', 'i ki har n values ke liye andar ke do loops lagbhag n²/2 kadam karte hain.', 'for i in range(n):\n    total = 0\n    for j in range(n):\n        for k in range(j + 1):\n            total += a[k]\n    if total == b[i]:\n        found += 1'),
    mcq('And this one?', 'Aur ye?', ['O(n log n)', 'O(n²)', 'O(n)', 'O(log n)'], 0, 'n rounds, and in each round j doubles until n: about log n steps.', 'n rounds, aur har round mein j dugna hote hue n tak: lagbhag log n kadam.', 'for i in range(n):\n    j = 1\n    while j < n:\n        j *= 2'),
    mcq('Algorithm X picks log n random items from n and does O(n) work for each. Total?', 'Algorithm X n mein se log n random items chunta hai aur har ek par O(n) kaam. Kul?', ['O(n log n)', 'O(n²)', 'O(n + log n)', 'O(log n)'], 0, 'log n times n.', 'log n guna n.'),
    mcq('For every even value it does O(n) work, for every odd value O(log n). Best and worst case for n items?', 'Har even value par O(n) kaam, har odd par O(log n). n items ka best aur worst case?', ['O(n log n) and O(n²)', 'O(n) and O(n log n)', 'O(log n) and O(n)', 'O(n²) and O(n²)'], 0, 'All odd: n·log n. All even: n·n.', 'Sab odd: n·log n. Sab even: n·n.'),
    mcq('Helper E takes O(i) time on item number i. Calling it on all n items costs…', 'Helper E item number i par O(i) time leta hai. Saare n items par bulana…', ['O(n²)', 'O(n)', 'O(n log n)', 'O(i²)'], 0, '0 + 1 + … + (n − 1) is about n²/2.', '0 + 1 + … + (n − 1) lagbhag n²/2.'),
    mcq('Plan P takes 6n·log₂n steps, plan Q takes 2n². From which n on is P never slower?', 'Plan P 6n·log₂n kadam leta hai, plan Q 2n². Kis n se P kabhi dheema nahi?', ['n = 10', 'n = 3', 'n = 100', 'n = 6'], 0, 'We need 3·log₂n ≤ n. At n = 9: 9.51 > 9. At n = 10: 9.97 ≤ 10, and n grows faster from there.', '3·log₂n ≤ n chahiye. n = 9 par: 9.51 > 9. n = 10 par: 9.97 ≤ 10, aur aage n tez badhta hai.'),
    mcq('Which function looks the same on a normal chart and on a log-log chart (a straight line through the start with slope 1)?', 'Kaunsa function normal chart aur log-log chart dono par ek jaisa dikhta hai (shuru se slope 1 ki seedhi line)?', ['f(n) = n', 'f(n) = n²', 'f(n) = 2ⁿ', 'f(n) = log n'], 0, 'log f = log n: again y = x.', 'log f = log n: phir y = x.'),
    mcq('f(n) = n² for even n and 1 for odd n. Which is true?', 'Even n par f(n) = n² aur odd n par 1. Kya sach hai?', [['f is neither O(n) nor Ω(n)', 'f na O(n) hai na Ω(n)'], ['f is O(n)', 'f, O(n) hai'], ['f is Ω(n)', 'f, Ω(n) hai'], ['f is Θ(n)', 'f, Θ(n) hai']], 0, 'Even n break the upper bound, odd n break the lower bound. Not all functions can be compared.', 'Even n upper bound todte hain, odd n lower bound. Har function compare nahi ho sakta.'),
    mcq('Is n log n Ω(n)? Is n² Ω(n log n)?', 'Kya n log n, Ω(n) hai? Kya n², Ω(n log n) hai?', [['Yes and yes', 'Haan aur haan'], ['Yes and no', 'Haan aur nahi'], ['No and yes', 'Nahi aur haan']], 0, 'log n ≥ 1 for n ≥ 2, and n ≥ log n always.', 'n ≥ 2 par log n ≥ 1, aur n ≥ log n hamesha.'),
    mcq('log₂(n³ + 5n) is…', 'log₂(n³ + 5n) hai…', ['Θ(log n)', 'Θ(n)', 'Θ(n³)', 'Θ((log n)³)'], 0, 'n³ + 5n ≤ n⁴ for n ≥ 3, and log₂(n⁴) = 4·log₂n.', 'n ≥ 3 par n³ + 5n ≤ n⁴, aur log₂(n⁴) = 4·log₂n.'),
    mcq('1 + 2 + … + n for **odd** n, pairing smallest with largest: how many pairs, and what is left?', '**Odd** n ke liye 1 + 2 + … + n, sabse chhote ko sabse bade se jodo: kitni jodiyan, aur kya bacha?', [['(n − 1)/2 pairs of n + 1, and the middle (n + 1)/2 alone', 'n + 1 wali (n − 1)/2 jodiyan, aur beech wala (n + 1)/2 akela'], ['n/2 pairs of n, nothing left', 'n wali n/2 jodiyan, kuch nahi bacha'], ['n pairs of 1', '1 wali n jodiyan']], 0, 'Together (n + 1)·((n − 1)/2 + 1/2) = n(n + 1)/2, the same formula as for even n.', 'Kul (n + 1)·((n − 1)/2 + 1/2) = n(n + 1)/2, even n wala hi formula.'),
    mcq('Σ i² for i = 1..n is…', 'i = 1..n ke liye Σ i² hai…', ['O(n³)', 'O(n²)', 'O(n² log n)', 'O(2ⁿ)'], 0, 'n terms, each at most n². (The exact value is n(n + 1)(2n + 1)/6.)', 'n terms, har ek zyada se zyada n². (Sahi value n(n + 1)(2n + 1)/6.)'),
    mcq('Evaluating a polynomial of degree n, computing each xⁱ with fast (repeated squaring) powers, needs…', 'Degree n ka polynomial, har xⁱ fast (repeated squaring) powers se: kitne multiplications?', ['O(n log n)', 'O(n²)', 'O(log n)', 'O(2ⁿ)'], 0, 'n + 1 powers, each O(log n). Horner\'s rule below needs only n multiplications.', 'n + 1 powers, har ek O(log n). Neeche Horner\'s rule ko sirf n multiplications chahiye.'),
  ),

  h('Practice: growth and constants', 'Practice: growth aur constants'),
  fn({ en: 'Sort the given function names from slowest-growing to fastest-growing. Names come from this set: `"1000"`, `"3 log n"`, `"sqrt(n)"`, `"2^(log n)"`, `"9n + 2"`, `"n log n + 6n"`, `"4n^2"`, `"n^2 + n log n"`, `"n^3 / 100"`, `"2^n"`, `"n!"` (log is base 2). Functions of the **same** growth class must keep their input order.', hi: 'Diye function names ko sabse dheere badhne wale se sabse tez badhne wale tak sort karo. Naam is set se aate hain: `"1000"`, `"3 log n"`, `"sqrt(n)"`, `"2^(log n)"`, `"9n + 2"`, `"n log n + 6n"`, `"4n^2"`, `"n^2 + n log n"`, `"n^3 / 100"`, `"2^n"`, `"n!"` (log base 2). **Same** growth class wale apna input kram rakhen.', sig: 'by_growth(names)', one: true, hint: ['2^(log n) with base 2 is simply n.', 'Base 2 mein 2^(log n) bas n hai.'],
    sol: c`CLASS = {"1000": 0, "3 log n": 1, "sqrt(n)": 2, "2^(log n)": 3, "9n + 2": 3, "n log n + 6n": 4,
         "4n^2": 5, "n^2 + n log n": 5, "n^3 / 100": 6, "2^n": 7, "n!": 8}

def by_growth(names):
    return sorted(names, key=CLASS.get)        # sorted is stable, so ties keep their order`, gen: 'R.sample(["1000", "3 log n", "sqrt(n)", "2^(log n)", "9n + 2", "n log n + 6n", "4n^2", "n^2 + n log n", "n^3 / 100", "2^n", "n!"], R.randint(1, 11))', ex: ['by_growth(["2^n", "9n + 2", "1000", "2^(log n)"]) == ["1000", "9n + 2", "2^(log n)", "2^n"]'] }),
  fn({ en: 'You measured f(n) and g(n) for all n you care about. `pairs` is a list of `(f, g)` with positive integers. Return the smallest whole number c such that f ≤ c·g for **every** pair: a witness for "f is O(g)". Use integer arithmetic.', hi: 'Tumne apne kaam ke saare n ke liye f(n) aur g(n) naapa. `pairs` positive integers ke `(f, g)` ki list hai. Sabse chhota whole number c return karo jisse **har** jodi mein f ≤ c·g ho: "f, O(g) hai" ka gawaah. Integer arithmetic use karo.', sig: 'smallest_c(pairs)', one: true,
    sol: c`def smallest_c(pairs):
    return max(-(-f // g) for f, g in pairs)      # f / g rounded up`, ref: c`def smallest_c(pairs):
    c = 1
    while any(f > c * g for f, g in pairs):
        c += 1
    return c`, gen: '[(R.randint(1, 200), R.randint(1, 40)) for _ in range(R.randint(1, 7))]', ex: ['smallest_c([(45, 1), (50, 2), (90, 10)]) == 45', 'smallest_c([(7, 7), (8, 9)]) == 1'] }),
  fn({ en: 'Show that (n + 1)ᵏ is O(nᵏ): return the smallest whole c with (n + 1)ᵏ ≤ c·nᵏ for **all** n ≥ n0. (The ratio ((n + 1)/n)ᵏ shrinks as n grows, so one value of n decides.) Use exact integers.', hi: 'Dikhao ki (n + 1)ᵏ, O(nᵏ) hai: sabse chhota whole c return karo jisse **saare** n ≥ n0 par (n + 1)ᵏ ≤ c·nᵏ ho. (Ratio ((n + 1)/n)ᵏ n badhne par ghatta hai, isliye n ki ek value tay karti hai.) Exact integers use karo.', sig: 'power_witness(k, n0)',
    sol: c`def power_witness(k, n0):
    top, bottom = (n0 + 1) ** k, n0 ** k      # the worst ratio is at the smallest n
    return -(-top // bottom)`, ref: c`def power_witness(k, n0):
    c = 1
    while any((n + 1) ** k > c * n ** k for n in range(n0, n0 + 50)):
        c += 1
    return c`, gen: '(R.randint(1, 7), R.randint(1, 12))', ex: ['power_witness(5, 1) == 32', 'power_witness(2, 10) == 2'] }),
  fn({ en: 'An algorithm needs f(n) **microseconds**. Return the largest n it can finish within `seconds` seconds, for f given by `kind`: `"n"`, `"n log n"` (base 2), `"n^2"`, `"n^3"` or `"2^n"`. Hint: double n until it is too big, then binary search.', hi: 'Ek algorithm ko f(n) **microseconds** chahiye. `seconds` seconds mein wo zyada se zyada kitna n kar sakta hai? f `kind` se: `"n"`, `"n log n"` (base 2), `"n^2"`, `"n^3"` ya `"2^n"`. Hint: n ko dugna karo jab tak bahut bada na ho, phir binary search.', sig: 'largest_size(kind, seconds)',
    sol: c`import math

def largest_size(kind, seconds):
    cost = {"n": lambda n: n, "n log n": lambda n: n * math.log2(n), "n^2": lambda n: n ** 2,
            "n^3": lambda n: n ** 3, "2^n": lambda n: 2 ** n}[kind]
    budget = seconds * 10 ** 6
    hi = 1
    while cost(hi) <= budget:
        hi *= 2                          # find a size that is too big
    lo = hi // 2                         # this one still fits
    while hi - lo > 1:
        mid = (lo + hi) // 2
        if cost(mid) <= budget:
            lo = mid
        else:
            hi = mid
    return lo`, ref: c`import math

def largest_size(kind, seconds):
    t = seconds * 10 ** 6
    if kind == "n":
        return t
    if kind == "2^n":
        return t.bit_length() - 1
    if kind == "n log n":
        n = int(t / math.log2(t))
        ok = lambda n: n * math.log2(n) <= t
    else:
        k = int(kind[-1])
        n = int(t ** (1 / k))
        ok = lambda n: n ** k <= t
    step = 1 << 40
    while step:                          # climb as far as possible
        while ok(n + step):
            n += step
        step //= 2
    while not ok(n):
        n -= 1
    return n`, gen: '(R.choice(["n", "n log n", "n^2", "n^3", "2^n"]), R.choice([1, 5, 60, 3600, 86400, 30 * 86400]))', ex: ['largest_size("n^2", 1) == 1000', 'largest_size("2^n", 1) == 19', 'largest_size("n^3", 3600) == 1532', 'largest_size("n log n", 1) == 62746'] }),
  fn({ en: 'Return the sum of all even numbers from 0 to 2n (that is 0 + 2 + 4 + … + 2n) with a formula: no loops, no `sum`, no `range`.', hi: '0 se 2n tak ke saare even numbers ka jod (0 + 2 + 4 + … + 2n) formula se return karo: loops, `sum`, `range` nahi.', sig: 'even_total(n)', one: true, forbid: ['for', 'while', 'sum', 'range'], hint: ['Take 2 out: 2·(1 + 2 + … + n).', '2 bahar nikaalo: 2·(1 + 2 + … + n).'],
    sol: c`def even_total(n):
    return n * (n + 1)`, ref: c`def even_total(n):
    return sum(range(0, 2 * n + 1, 2))`, gen: 'R.randint(0, 200)', ex: ['even_total(3) == 12', 'even_total(0) == 0'] }),
  fn({ en: 'The sum 1/2 + 2/4 + 3/8 + … + n/2ⁿ never reaches 2. Return its value for n terms with a **formula** (no loop). Hint: compute the first few values and look at 2 minus the sum.', hi: 'Jod 1/2 + 2/4 + 3/8 + … + n/2ⁿ kabhi 2 tak nahi pahunchta. n terms ki value **formula** se return karo (loop nahi). Hint: pehli kuch values nikaalo aur 2 minus jod ko dekho.', sig: 'half_series(n)', one: true, mode: 'float', forbid: ['for', 'while', 'sum', 'range'], hint: ['2 − sum is 3/2, 4/4, 5/8, 6/16, … = (n + 2)/2ⁿ.', '2 − jod 3/2, 4/4, 5/8, 6/16, … = (n + 2)/2ⁿ hai.'],
    sol: c`def half_series(n):
    return 2 - (n + 2) / 2 ** n`, ref: c`def half_series(n):
    return sum(i / 2 ** i for i in range(1, n + 1))`, gen: 'R.randint(1, 40)', ex: ['half_series(1) == 0.5', 'half_series(3) == 1.375'] }),
  fn({ en: 'Σ log₂ i for i = 1..n is squeezed between (n/2)·log₂(n/2) (the bigger half of the terms) and n·log₂ n (every term replaced by the biggest). Return the three numbers `(lower, exact, upper)`, each rounded to 3 decimals, for n ≥ 2. This proves the sum is Θ(n log n).', hi: 'i = 1..n ka Σ log₂ i, (n/2)·log₂(n/2) (terms ka bada aadha) aur n·log₂ n (har term sabse bade se badla) ke beech dabaa hai. n ≥ 2 ke liye teeno numbers `(lower, exact, upper)`, har ek 3 decimals tak round, return karo. Isse saabit hota hai ki jod Θ(n log n) hai.', sig: 'log_sum_bounds(n)', one: true,
    sol: c`import math

def log_sum_bounds(n):
    lower = n / 2 * math.log2(n / 2)
    exact = sum(math.log2(i) for i in range(1, n + 1))
    upper = n * math.log2(n)
    return round(lower, 3), round(exact, 3), round(upper, 3)`, gen: 'R.randint(2, 300)', ex: ['log_sum_bounds(8) == (8.0, 15.299, 24.0)'] }),
  fn({ en: 'Let F(1) = 1, F(2) = 2 and F(n) = F(n − 1) + F(n − 2). To check F(n) ≥ (3/2)ⁿ⁻¹ without fractions, return the whole number F(n)·2ⁿ⁻¹ − 3ⁿ⁻¹. (It is never negative, so Fibonacci grows at least exponentially.)', hi: 'F(1) = 1, F(2) = 2 aur F(n) = F(n − 1) + F(n − 2). F(n) ≥ (3/2)ⁿ⁻¹ ko bina fractions jaanchne ke liye whole number F(n)·2ⁿ⁻¹ − 3ⁿ⁻¹ return karo. (Ye kabhi negative nahi, isliye Fibonacci kam se kam exponentially badhta hai.)', sig: 'fib_margin(n)', one: true,
    sol: c`def fib_margin(n):
    a, b = 1, 2
    for _ in range(n - 1):
        a, b = b, a + b
    return a * 2 ** (n - 1) - 3 ** (n - 1)`, gen: 'R.randint(1, 60)', ex: ['fib_margin(1) == 0', 'fib_margin(3) == 3'] }),

  h('Practice: smarter counting', 'Practice: samajhdaari se ginna'),
  fn({ en: 'Find the minimum **and** maximum of a non-empty list with few comparisons: take items in **pairs**, compare the two with each other first, then compare only the smaller with the current minimum and only the larger with the current maximum. For even n start from the first pair (1 comparison); for odd n start with the first item as both. Return `(minimum, maximum, comparisons used)`.', hi: 'Non-empty list ka minimum **aur** maximum kam comparisons mein dhoondho: items **jodiyon** mein lo, pehle dono ko aapas mein compare karo, phir sirf chhote ko current minimum se aur sirf bade ko current maximum se. Even n par pehli jodi se shuru (1 comparison); odd n par pehle item ko dono maano. `(minimum, maximum, comparisons)` return karo.', sig: 'min_max_pairs(nums)', one: true, forbid: ['min', 'max', 'sorted', 'sort'],
    sol: c`def min_max_pairs(nums):
    n, used = len(nums), 0
    if n % 2:
        lo = hi = nums[0]
        i = 1
    else:
        lo, hi = nums[0], nums[1]
        used += 1
        if lo > hi:
            lo, hi = hi, lo
        i = 2
    while i < n:
        a, b = nums[i], nums[i + 1]
        if a > b:
            a, b = b, a
        if a < lo:
            lo = a
        if b > hi:
            hi = b
        used += 3                        # 3 comparisons for 2 items instead of 4
        i += 2
    return lo, hi, used`, ref: c`def min_max_pairs(nums):
    n = len(nums)
    used = 3 * (n - 1) // 2 if n % 2 else 3 * n // 2 - 2
    return min(nums), max(nums), used`, gen: 'rand_list(R, R.randint(1, 11))', ex: ['min_max_pairs([5, 2, 9, 4]) == (2, 9, 4)', 'min_max_pairs([7]) == (7, 7, 0)', 'min_max_pairs([3, 1, 2]) == (1, 3, 3)'] }),
  fn({ en: 'Return the ten largest values (fewer if the list is shorter), biggest first, in one pass: keep a small list of at most ten winners in order, and insert each newcomer that beats the smallest winner. No `sorted`, `.sort` or `heapq`. Each item costs at most 10 steps, so this is O(n).', hi: 'Das sabse badi values (list chhoti ho to kam), sabse badi pehle, ek pass mein: zyada se zyada das winners ki chhoti sorted list rakho, aur jo naya sabse chhote winner ko haraye use sahi jagah daalo. `sorted`, `.sort` ya `heapq` nahi. Har item par zyada se zyada 10 kadam, isliye O(n).', sig: 'top_ten(nums)', one: true, forbid: ['sorted', 'sort', 'heapq'], big: '[R.randint(0, 10**9) for _ in range(200000)]', limit: 3,
    sol: c`def top_ten(nums):
    best = []
    for x in nums:
        if len(best) == 10 and x <= best[-1]:
            continue                     # not good enough
        i = len(best)
        while i > 0 and best[i - 1] < x:
            i -= 1
        best.insert(i, x)
        if len(best) > 10:
            best.pop()
    return best`, ref: c`def top_ten(nums):
    return sorted(nums, reverse=True)[:10]`, gen: 'rand_list(R, R.randint(0, 25))', ex: ['top_ten([3, 9, 1]) == [9, 3, 1]', 'top_ten(list(range(100))) == [99, 98, 97, 96, 95, 94, 93, 92, 91, 90]'] }),
  fn({ en: 'Return `True` if **no** value appears in all three lists. Checking every triple is O(n³); instead sort the three lists and walk through them with three pointers: always move the pointer at the smallest value. O(n log n).', hi: 'Agar **koi** value teeno lists mein na ho to `True`. Har triple dekhna O(n³) hai; iski jagah teeno lists sort karo aur teen pointers se chalo: hamesha sabse chhoti value wala pointer aage badhao. O(n log n).', sig: 'no_common_value(a, b, c)', forbid: ['set'], big: '(list(range(0, 90000, 3)), list(range(1, 90000, 3)), list(range(2, 90000, 3)))', limit: 3,
    sol: c`def no_common_value(a, b, c):
    a, b, c = sorted(a), sorted(b), sorted(c)
    i = j = k = 0
    while i < len(a) and j < len(b) and k < len(c):
        if a[i] == b[j] == c[k]:
            return False
        smallest = min(a[i], b[j], c[k])
        if a[i] == smallest:
            i += 1                       # this value can't match anything later
        elif b[j] == smallest:
            j += 1
        else:
            k += 1
    return True`, ref: c`def no_common_value(a, b, c):
    return not (set(a) & set(b) & set(c))`, gen: '(rand_list(R, lo=0, hi=9, nmax=6), rand_list(R, lo=0, hi=9, nmax=6), rand_list(R, lo=0, hi=9, nmax=6))', ex: ['no_common_value([1, 2], [2, 3], [3, 1]) is True', 'no_common_value([4, 1], [9, 4], [4]) is False'] }),
  fn({ en: 'A list of n numbers contains only values from 0 to 4n. Return the value that occurs most often (the smallest such value on a tie) in O(n), using a **list of counters** indexed by value: no dict, no Counter, no sorting.', hi: 'n numbers ki list mein sirf 0 se 4n tak ki values hain. Sabse zyada baar aane wali value (barabari mein sabse chhoti) O(n) mein return karo, value se indexed **counters ki list** se: dict, Counter, sorting nahi.', sig: 'most_common_small(nums)', one: true, forbid: ['Counter', 'dict', 'sorted', 'sort', '{'],
    sol: c`def most_common_small(nums):
    count = [0] * (4 * len(nums) + 1)
    for x in nums:
        count[x] += 1
    best = 0
    for v in range(len(count)):
        if count[v] > count[best]:       # strictly more, so the smaller value wins ties
            best = v
    return best`, gen: '(lambda n: [R.randint(0, min(4 * n, 8)) for _ in range(n)])(R.randint(1, 15))', ex: ['most_common_small([5, 1, 5, 2]) == 5', 'most_common_small([3, 7, 7, 3]) == 3'] }),
  fn({ en: 'A gym gives cards to n friends; friend i (1..n) may enter at most i times. The gate only counts the **total** number of entries. What is the smallest total at which you can be **sure** that some friend has used up the card? (Think: how many entries are possible with nobody finished?)', hi: 'Gym n doston ko cards deta hai; dost i (1..n) zyada se zyada i baar aa sakta hai. Gate sirf entries ka **total** ginta hai. Sabse chhota total kya hai jis par **pakka** ho ki kisi dost ka card khatam ho gaya? (Socho: kisi ka khatam hue bina kitni entries ho sakti hain?)', sig: 'sure_finished(n)', one: true,
    sol: c`def sure_finished(n):
    return n * (n - 1) // 2 + 1          # everyone can enter i - 1 times; one more finishes someone`, ref: c`def sure_finished(n):
    return sum(i - 1 for i in range(1, n + 1)) + 1`, gen: 'R.randint(1, 100)', ex: ['sure_finished(1) == 1', 'sure_finished(4) == 7'] }),
  fn({ en: 'n straight roads are drawn on a map. Every road crosses every other one, and never three of them in the same point. Return `(number of crossings, number of regions the map is cut into)`. Add roads one at a time: road k crosses the k − 1 earlier roads and creates k new regions.', hi: 'Map par n seedhi sadkein hain. Har sadak har doosri ko kaat-ti hai, aur kabhi teen ek hi point par nahi. `(crossings ki ginti, map kitne regions mein kata)` return karo. Sadkein ek-ek karke jodo: sadak k pehle ki k − 1 sadkon ko kaat-ti hai aur k naye regions banati hai.', sig: 'roads(n)', one: true,
    sol: c`def roads(n):
    return n * (n - 1) // 2, 1 + n * (n + 1) // 2`, ref: c`def roads(n):
    crossings, regions = 0, 1
    for k in range(1, n + 1):
        crossings += k - 1
        regions += k
    return crossings, regions`, gen: 'R.randint(0, 60)', ex: ['roads(3) == (3, 7)', 'roads(0) == (0, 1)'] }),
  fn({ en: 'You hear n songs in random order, all of different quality, and clap only when a song is the **best so far**. The expected number of claps is 1 + 1/2 + 1/3 + … + 1/n: song k is the best of the first k with chance 1/k. Return it as a float.', hi: 'Tum n gaane random kram mein sunte ho, sabki quality alag, aur sirf tab taali bajaate ho jab gaana **ab tak ka sabse accha** ho. Expected taaliyan 1 + 1/2 + 1/3 + … + 1/n hain: gaana k pehle k mein sabse accha hone ka chance 1/k hai. Float mein return karo.', sig: 'expected_claps(n)', one: true, mode: 'float',
    sol: c`def expected_claps(n):
    return sum(1 / k for k in range(1, n + 1))`, ref: c`from itertools import permutations

def expected_claps(n):
    total = count = 0
    for order in permutations(range(n)):      # every order once: the true average
        best = -1
        for q in order:
            if q > best:
                best = q
                total += 1
        count += 1
    return total / count`, gen: 'R.randint(1, 7)', n: 8, ex: ['expected_claps(1) == 1.0', 'expected_claps(2) == 1.5'] }),

  h('Practice: polynomials and running averages', 'Practice: polynomials aur running averages'),
  fn({ en: 'Evaluate a₀ + a₁x + a₂x² + … the slow way and **count multiplications**: for term i, start with aᵢ and multiply by x exactly i times. Return `(value, multiplications)`.', hi: 'a₀ + a₁x + a₂x² + … ki value dheeme tareeke se nikaalo aur **multiplications gino**: term i ke liye aᵢ se shuru karo aur x se bilkul i baar guna karo. `(value, multiplications)` return karo.', sig: 'poly_slow(coeffs, x)',
    sol: c`def poly_slow(coeffs, x):
    total = used = 0
    for i, a in enumerate(coeffs):
        term = a
        for _ in range(i):
            term *= x
            used += 1
        total += term
    return total, used              # used is 0 + 1 + ... + n = n(n+1)/2`, gen: '(rand_list(R, R.randint(1, 8), lo=-5, hi=5), R.randint(-3, 4))', ex: ['poly_slow([1, 2, 3], 10) == (321, 3)', 'poly_slow([7], 5) == (7, 0)'] }),
  fn({ en: '**Horner\'s rule** rewrites the polynomial as a₀ + x(a₁ + x(a₂ + …)): start with the last coefficient, then repeatedly multiply by x and add the next one to the left. Return `(value, multiplications)`: only n multiplications for degree n. `**` is not allowed.', hi: '**Horner\'s rule** polynomial ko a₀ + x(a₁ + x(a₂ + …)) likhta hai: aakhri coefficient se shuru karo, phir baar-baar x se guna karo aur left wala agla jodo. `(value, multiplications)` return karo: degree n ke liye sirf n multiplications. `**` mana hai.', sig: 'poly_horner(coeffs, x)', forbid: ['**', 'pow'],
    sol: c`def poly_horner(coeffs, x):
    total, used = coeffs[-1], 0
    for a in reversed(coeffs[:-1]):
        total = total * x + a
        used += 1
    return total, used`, ref: c`def poly_horner(coeffs, x):
    return sum(a * x ** i for i, a in enumerate(coeffs)), len(coeffs) - 1`, gen: '(rand_list(R, R.randint(1, 10), lo=-9, hi=9), R.randint(-5, 6))', ex: ['poly_horner([1, 2, 3], 10) == (321, 2)'] }),
  fn({ en: 'Return the list whose item j is the average of `nums[0..j]`, in O(n). Tested on 200,000 numbers.', hi: 'Wo list return karo jiska item j, `nums[0..j]` ka ausat ho, O(n) mein. 200,000 numbers par test.', sig: 'running_averages(nums)', one: true, mode: 'lambda g, w, a: isinstance(g, list) and len(g) == len(w) and all(abs(x - y) < 1e-6 for x, y in zip(g, w))', big: '[R.randint(0, 100) for _ in range(200000)]', limit: 2,
    sol: c`def running_averages(nums):
    out, total = [], 0
    for j, x in enumerate(nums, 1):
        total += x
        out.append(total / j)
    return out`, gen: 'rand_list(R)', ex: ['running_averages([4, 2, 6]) == [4.0, 3.0, 4.0]', 'running_averages([]) == []'] }),

  h('Practice: experiments', 'Practice: experiments'),
  fn({ en: 'You timed a program at sizes n₁, n₂, … and got `(size, time)` pairs. Estimate the exponent k in time ≈ a·nᵏ: take logarithms x = ln(size), y = ln(time) and return the slope of the best straight line, Σ(x − x̄)(y − ȳ) / Σ(x − x̄)², rounded to 2 decimals.', hi: 'Tumne program ko sizes n₁, n₂, … par time kiya aur `(size, time)` jodiyan mili. time ≈ a·nᵏ mein exponent k ka andaaza lagao: logarithms x = ln(size), y = ln(time) lo aur sabse acchi seedhi line ka slope Σ(x − x̄)(y − ȳ) / Σ(x − x̄)², 2 decimals tak round, return karo.', sig: 'growth_exponent(points)', one: true,
    sol: c`import math

def growth_exponent(points):
    xs = [math.log(n) for n, _ in points]
    ys = [math.log(t) for _, t in points]
    mx, my = sum(xs) / len(xs), sum(ys) / len(ys)
    top = sum((x - mx) * (y - my) for x, y in zip(xs, ys))
    bottom = sum((x - mx) ** 2 for x in xs)
    return round(top / bottom, 2)`, gen: '(lambda k, a: [(n, a * n ** k * (1 + R.random() / 10)) for n in (100, 200, 400, 800)])(R.choice([1, 1.5, 2, 3]), R.randint(1, 5) / 1000)', ex: ['growth_exponent([(100, 3.0), (200, 12.0), (400, 48.0)]) == 2.0', 'growth_exponent([(10, 5.0), (1000, 500.0)]) == 1.0'] }),
  fn({ en: 'How big an input can a program handle in one minute? `seconds(n)` tells you the time for size n (it never decreases). Write `biggest_input(seconds, limit)` that returns the largest n ≥ 0 with `seconds(n) <= limit`, calling `seconds` **at most 200 times** (n may be over 10¹²): double until too slow, then binary search. `seconds(0)` is always within the limit.', hi: 'Ek minute mein program kitna bada input sambhaal sakta hai? `seconds(n)` size n ka time batata hai (kabhi ghatta nahi). `biggest_input(seconds, limit)` likho jo sabse bada n ≥ 0 de jiske liye `seconds(n) <= limit` ho, `seconds` ko **zyada se zyada 200 baar** bula kar (n 10¹² se zyada ho sakta hai): bahut dheema hone tak dugna karo, phir binary search. `seconds(0)` hamesha limit mein hai.', sig: 'run(a, k, limit)',
    ...withRun(c`def biggest_input(seconds, limit):
    pass`, c`def biggest_input(seconds, limit):
    hi = 1
    while seconds(hi) <= limit:
        hi *= 2
    lo = hi // 2                         # fits (or 0)
    while hi - lo > 1:
        mid = (lo + hi) // 2
        if seconds(mid) <= limit:
            lo = mid
        else:
            hi = mid
    return lo`, c`def run(a, k, limit):
    calls = 0

    def seconds(n):
        nonlocal calls
        calls += 1
        return a * n ** k
    answer = biggest_input(seconds, limit)
    return answer if calls <= 200 else "too many calls to seconds()"`), gen: '(R.randint(1, 9), R.choice([1, 2, 3]), R.choice([0, 5, 1000, 10**6, 10**13]))', ex: ['run(2, 2, 200) == 10', 'run(1, 1, 10**13) == 10**13', 'run(7, 1, 5) == 0'] }),

  h('Practice: codes and hidden messages', 'Practice: codes aur chhupe messages'),
  fn({ en: 'A secret number r is the product of two primes p < q. Return p. Try divisors 2, 3, 4, …: since p·p < p·q = r, you never need to go beyond √r. (r can be about 10¹².)', hi: 'Secret number r do primes p < q ka product hai. p return karo. Divisors 2, 3, 4, … try karo: kyunki p·p < p·q = r, √r se aage jaane ki zaroorat kabhi nahi. (r lagbhag 10¹² ho sakta hai.)', sig: 'crack(r)', one: true, big: '999983 * 1000003', limit: 3,
    sol: c`def crack(r):
    p = 2
    while p * p <= r:
        if r % p == 0:
            return p
        p += 1`, gen: '(lambda ps: ps[0] * ps[1])(R.sample([2, 3, 5, 7, 11, 13, 101, 103, 499, 503], 2))', ex: ['crack(15) == 3', 'crack(10403) == 101'] }),
  fn({ en: 'How safe is a secret with a b-bit product r = p·q (b even)? In the worst case trial division tries about 2^(b/2) numbers. With one division per microsecond, return the needed time in **years**, rounded to 1 decimal (1 year = 31,557,600 seconds).', hi: 'b-bit product r = p·q (b even) wala secret kitna surakshit hai? Worst case mein trial division lagbhag 2^(b/2) numbers try karta hai. Ek microsecond mein ek division ho to **saalon** mein time, 1 decimal tak round, return karo (1 saal = 31,557,600 seconds).', sig: 'years_to_crack(bits)', one: true,
    sol: c`def years_to_crack(bits):
    seconds = 2 ** (bits // 2) / 10 ** 6
    return round(seconds / 31557600, 1)`, gen: '2 * R.randint(20, 128)', ex: ['years_to_crack(100) == 35.7', 'years_to_crack(110) == 1141.7'] }),
  fn({ en: 'One of n servers is faulty. A **probe** can watch any group of servers and rings if the faulty one is in its group, but the results of all probes come only once, tomorrow. How many probes are enough? Number the servers 0..n−1; probe j watches every server whose number has bit j equal to 1. Return the list of groups (lists of server numbers), using as few probes as the biggest number n − 1 has bits.', hi: 'n servers mein se ek kharab hai. **Probe** servers ke kisi bhi group ko dekh sakta hai aur kharab wala group mein ho to bajta hai, lekin saare probes ke results ek hi baar, kal aate hain. Kitne probes kaafi hain? Servers ko 0..n−1 number do; probe j har us server ko dekhta hai jiske number ka bit j 1 ho. Groups ki list (server numbers ki lists) return karo, utne hi probes jitne sabse bade number n − 1 mein bits hain.', sig: 'probe_groups(n)', one: true,
    sol: c`def probe_groups(n):
    probes = (n - 1).bit_length()              # about log2(n)
    return [[s for s in range(n) if s >> j & 1] for j in range(probes)]`, gen: 'R.randint(1, 40)', ex: ['probe_groups(4) == [[1, 3], [2, 3]]', 'probe_groups(1) == []'] }),
  fn({ en: 'The results are in: `rings[j]` is `True` if probe j (from the previous problem) rang. Return the number of the faulty server. Each pattern of rings belongs to exactly one server, which is why log₂ n probes are enough for n servers.', hi: 'Results aa gaye: `rings[j]` `True` hai agar probe j (pichhli problem wala) baja. Kharab server ka number return karo. Rings ka har pattern bilkul ek server ka hai, isiliye n servers ke liye log₂ n probes kaafi hain.', sig: 'faulty_server(rings)', one: true,
    sol: c`def faulty_server(rings):
    number = 0
    for j, rang in enumerate(rings):
        if rang:
            number += 2 ** j
    return number`, gen: '[R.random() < 0.5 for _ in range(R.randint(1, 10))]', ex: ['faulty_server([True, False, True]) == 5', 'faulty_server([False, False]) == 0'] }),
);
