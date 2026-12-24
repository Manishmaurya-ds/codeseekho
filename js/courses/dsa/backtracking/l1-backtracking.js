// DSA › Backtracking › 1. Backtracking from zero. Original lesson for CodeSeekho.
import { c, p, h, tip, warn, ex, quiz, mcq, fn, prog, lesson } from '../kit.js';

export default lesson('backtracking', 'Backtracking: try, go on, take back', 'Backtracking: aazmao, aage badho, wapas lo',
  p(`You have forgotten the number of your suitcase lock: 3 digits, each 1–4, and you only remember "no digit twice, and the sum is 7". You try systematically: first digit 1; second digit 2; third digit must be 4 → 1 2 4, sum 7, possible! You note it. Then you **take back** the 4, there is no other third digit, take back the 2, try 3 …

This is **backtracking**: build a solution step by step; at each step try **every** possibility; as soon as something can't work any more, don't go on, but **undo** the last step and try the next possibility.

In a picture it is a DFS through a **tree of decisions**. The nodes are unfinished solutions, the leaves are finished ones or dead ends. You don't store this tree; the recursion walks through it.`,
    `Suitcase lock ka number bhool gaye: 3 digits, har ek 1–4, aur bas yaad hai "koi digit do baar nahi, aur jod 7". Tum system se aazmate ho: pehla digit 1; doosra 2; teesra 4 hi ho sakta hai → 1 2 4, jod 7, mumkin! Likh lete ho. Phir 4 **wapas lete** ho, koi aur teesra digit nahi, 2 wapas, 3 aazmao …

Yahi **backtracking** hai: solution kadam-kadam banao; har kadam par **har** possibility aazmao; jaise hi kuch chal hi nahi sakta, aage mat jao, aakhri kadam **undo** karo aur agli possibility aazmao.

Tasveer mein ye **faislon ke tree** par DFS hai. Nodes = adhoore solutions, leaves = poore ya dead ends. Tree store nahi karte; recursion us par chalta hai.`),
  h('The pattern', 'Pattern'),
  ex('One pattern for nearly everything', 'Lagbhag sabke liye ek pattern', c`calls = 0

def lock_numbers(digits, length, total):
    solutions, chosen = [], []

    def go(rest):
        global calls
        calls += 1
        if len(chosen) == length:                 # finished?
            if rest == 0:
                solutions.append(chosen[:])       # a COPY: the list goes on changing
            return
        for d in digits:                          # all possibilities for the next step
            if d in chosen or d > rest:           # can't work: don't even try (pruning)
                continue
            chosen.append(d)                      # 1) do it
            go(rest - d)                          # 2) go on from there
            chosen.pop()                          # 3) take it back

    go(total)
    return solutions

print(lock_numbers([1, 2, 3, 4], 3, 7))
print("calls with pruning:", calls, "  without: up to", 1 + 4 + 16 + 64)`,
    `- Do – go on – take back. After the recursive call everything must be exactly as it was before.
- \`chosen[:]\`: without the copy all solutions would be the same list, and in the end it would be empty. This is the most common mistake.
- **Pruning** (cutting off branches early) decides whether the program needs a second or a year.`,
    `- Karo – aage jao – wapas lo. Recursive call ke baad sab theek waisa hona chahiye jaisa pehle tha.
- \`chosen[:]\`: copy ke bina saare solutions ek hi list hote, aur ant mein khaali. Ye sabse aam galti hai.
- **Pruning** (branches jaldi kaatna) tay karta hai ki program ko ek second lagega ya ek saal.`),
  h('Four basic shapes', 'Chaar basic shapes'),
  p(`| Question | Decisions | Number of leaves |
|---|---|---|
| **subsets** | for each element: take it or not | 2ⁿ |
| **combinations** (order doesn't matter) | next element only from the ones **behind** the last | C(n, k) |
| **permutations** (order matters) | next element: any that isn't used | n! |
| **cutting** a string | where does the next piece end? | 2ⁿ⁻¹ |

**Equal elements.** From [1, 2, 2] the set {1, 2} should appear once, not twice. Sort first; in the loop skip an element that equals its **left neighbour on the same level**: \`if i > start and a[i] == a[i - 1]: continue\`. So of several equal elements always the first one is used first.`,
    `| Sawaal | Faisle | Leaves ki ginti |
|---|---|---|
| **subsets** | har element: lo ya nahi | 2ⁿ |
| **combinations** (kram ka matlab nahi) | agla element sirf aakhri ke **baad** walon se | C(n, k) |
| **permutations** (kram maayne rakhta hai) | agla element: koi bhi jo use na hua ho | n! |
| string **kaatna** | agla tukda kahan khatam? | 2ⁿ⁻¹ |

**Barabar elements.** [1, 2, 2] se {1, 2} ek baar aana chahiye, do baar nahi. Pehle sort; loop mein us element ko chhodo jo **same level par baayen padosi** ke barabar ho: \`if i > start and a[i] == a[i - 1]: continue\`. To kai barabar elements mein hamesha pehla pehle use hota hai.`),
  h('How to prune', 'Prune kaise karein'),
  p(`1. **Impossible already?** The sum is too large, two queens attack each other → stop.
2. **Not enough left?** Even with everything that remains the goal can't be reached → stop.
3. **Not better than the best so far?** In optimisation problems remember the best solution; stop when a branch can't beat it (**branch and bound**).
4. **Symmetry.** If two boxes are equally full, it makes no difference which one gets the next item: try only one.
5. **Order.** Decide the hardest thing first (largest item, field with the fewest possibilities). Dead ends then show up near the root, where they cost little.`,
    `1. **Pehle hi asambhav?** Jod bahut bada, do queens ek doosre par hamla → ruko.
2. **Bacha hua kam?** Baaki sab lekar bhi goal nahi milega → ruko.
3. **Ab tak ke best se behtar nahi?** Optimisation problems mein best solution yaad rakho; branch use hara na sake to ruko (**branch and bound**).
4. **Symmetry.** Do box barabar bhare hon to farak nahi agla item kise mile: ek hi aazmao.
5. **Kram.** Sabse mushkil cheez pehle tay karo (sabse bada item, sabse kam possibilities wala field). Dead ends tab root ke paas dikhte hain, jahan sasta padta hai.`),
  tip(`Backtracking finds **all** solutions or proves that there is none. If only the **number** or the **best value** is asked and the same sub-problems come again and again, dynamic programming is the better tool (next section).`,
    `Backtracking **saare** solutions dhoondhta hai ya saabit karta hai ki koi nahi. Sirf **ginti** ya **best value** poochhi ho aur wahi sub-problems baar-baar aayein, to dynamic programming behtar tool hai (agla section).`),
  warn(`Look at the limits: n ≤ 10 → permutations are possible (3.6 million), n ≤ 20 → subsets are possible (1 million). With n = 100 pure backtracking is hopeless.`,
    `Limits dekho: n ≤ 10 → permutations chalenge (36 lakh), n ≤ 20 → subsets chalenge (10 lakh). n = 100 par sirf backtracking se kuch nahi hoga.`),

  quiz(
    mcq('In `solutions.append(chosen)` the copy was forgotten. What does the list contain at the end?', '`solutions.append(chosen)` mein copy bhool gaye. Ant mein list mein kya hai?', [['the same empty list many times', 'wahi khaali list kai baar'], ['the right solutions', 'sahi solutions'], ['only the last solution', 'sirf aakhri solution']], 0, 'All entries refer to one list, and at the end everything has been taken back.', 'Saari entries ek hi list ko dikhati hain, aur ant mein sab wapas liya ja chuka hai.'),
    mcq('How many subsets with exactly 2 elements has a set of 6?', '6 elements ke set ke theek 2 elements wale kitne subsets?', ['15', '36', '30', '64'], 0, 'C(6, 2) = 15.', 'C(6, 2) = 15.'),
    mcq('Sorted list [2, 2, 2, 5] with the skip rule. How many different non-empty subsets come out?', 'Sorted list [2, 2, 2, 5], skip niyam ke saath. Kitne alag non-empty subsets?', ['7', '15', '8', '4'], 0, '0 to 3 twos and 0 or 1 five: 4 · 2 − 1.', '0 se 3 do aur 0 ya 1 paanch: 4 · 2 − 1.'),
    mcq('Items 9, 8, 7, 2, 1 shall be put into boxes. Why begin with the 9?', 'Items 9, 8, 7, 2, 1 boxes mein rakhne hain. 9 se shuru kyun?', [['It has the fewest possibilities, so dead ends show up early', 'Uski sabse kam possibilities hain, to dead ends jaldi dikhte hain'], ['Large numbers are faster', 'Bade numbers tez hote hain'], ['It makes no difference', 'Koi farak nahi']], 0, 'The small ones fit nearly everywhere; they can wait.', 'Chhote lagbhag har jagah fit hote hain; wo ruk sakte hain.'),
  ),

  h('Practice: choosing', 'Practice: chunna'),
  fn({ en: 'Return all **different** subsets of a list with repetitions, each sorted, the whole list sorted.', hi: 'Repetition wali list ke saare **alag** subsets return karo, har ek sorted, poori list sorted.', sig: 'different_subsets(a)', one: true,
    sol: c`def different_subsets(a):
    a, out, chosen = sorted(a), [], []

    def go(start):
        out.append(chosen[:])
        for i in range(start, len(a)):
            if i > start and a[i] == a[i - 1]:       # the same value was tried on this level already
                continue
            chosen.append(a[i])
            go(i + 1)
            chosen.pop()

    go(0)
    return sorted(out)`, ref: c`def different_subsets(a):
    a = sorted(a)
    return [list(t) for t in sorted({tuple(x for i, x in enumerate(a) if m >> i & 1) for m in range(1 << len(a))})]`, gen: 'rand_list(R, R.randint(0, 7), 1, 4)', ex: ['different_subsets([3, 1, 3]) == [[], [1], [1, 3], [1, 3, 3], [3], [3, 3]]', 'different_subsets([3, 1]) == [[], [1], [1, 3], [3]]'] }),
  fn({ en: 'Return all different combinations of elements of `a` (each element at most once) with the sum `target`, sorted.', hi: '`a` ke elements (har ek zyada se zyada ek baar) ke saare alag combinations jinka jod `target` ho, sorted return karo.', sig: 'sum_combinations(a, target)',
    sol: c`def sum_combinations(a, target):
    a, out, chosen = sorted(a), [], []

    def go(start, rest):
        if rest == 0:
            out.append(chosen[:])
            return
        for i in range(start, len(a)):
            if a[i] > rest:                          # sorted: all others are too large as well
                break
            if i > start and a[i] == a[i - 1]:
                continue
            chosen.append(a[i])
            go(i + 1, rest - a[i])
            chosen.pop()

    go(0, target)
    return out`, ref: c`def sum_combinations(a, target):
    a = sorted(a)
    s = {tuple(x for i, x in enumerate(a) if m >> i & 1) for m in range(1 << len(a))}
    return [list(t) for t in sorted(t for t in s if sum(t) == target)]`, gen: '(rand_list(R, R.randint(1, 8), 1, 7), R.randint(1, 14))', ex: ['sum_combinations([3, 4, 7, 6, 1], 10) == [[1, 3, 6], [3, 7], [4, 6]]', 'sum_combinations([4, 6, 1, 5, 7, 6, 7], 2) == []'] }),
  fn({ en: 'Return all sets of `k` different digits 1 … 9 with the sum n, sorted.', hi: '1 … 9 ke `k` alag digits ke saare sets jinka jod n ho, sorted return karo.', sig: 'digit_sets(k, n)',
    sol: c`def digit_sets(k, n):
    out, chosen = [], []

    def go(first, rest):
        left = k - len(chosen)
        if left == 0:
            if rest == 0:
                out.append(chosen[:])
            return
        for d in range(first, 11 - left):            # enough larger digits must remain
            if d > rest:
                break
            chosen.append(d)
            go(d + 1, rest - d)
            chosen.pop()

    go(1, n)
    return out`, ref: c`def digit_sets(k, n):
    from itertools import combinations
    return [list(q) for q in combinations(range(1, 10), k) if sum(q) == n]`, gen: '(R.randint(1, 9), R.randint(1, 45))', ex: ['digit_sets(6, 37) == [[2, 5, 6, 7, 8, 9], [3, 4, 6, 7, 8, 9]]', 'digit_sets(6, 38) == [[3, 5, 6, 7, 8, 9]]'] }),
  fn({ en: 'Return all **different** orders of a list with repetitions, sorted. Use a counter of what is left instead of "used" marks.', hi: 'Repetition wali list ke saare **alag** kram sorted return karo. "Used" marks ke bajaye bache hue ka counter rakho.', sig: 'different_orders(a)', one: true,
    sol: c`from collections import Counter

def different_orders(a):
    left, out, chosen = Counter(a), [], []

    def go():
        if len(chosen) == len(a):
            out.append(chosen[:])
            return
        for x in sorted(left):                 # every VALUE only once per level
            if left[x]:
                left[x] -= 1
                chosen.append(x)
                go()
                chosen.pop()
                left[x] += 1

    go()
    return out`, ref: c`def different_orders(a):
    from itertools import permutations
    return [list(q) for q in sorted(set(permutations(a)))]`, gen: 'rand_list(R, R.randint(1, 6), 1, 3)', ex: ['different_orders([2, 2, 3]) == [[2, 2, 3], [2, 3, 2], [3, 2, 2]]', 'different_orders([3, 3, 3, 3]) == [[3, 3, 3, 3]]'] }),
  fn({ en: 'Each letter of `s` may be upper or lower case; digits stay. Return all results sorted.', hi: '`s` ka har letter bada ya chhota ho sakta hai; digits waise hi. Saare results sorted return karo.', sig: 'case_versions(s)', one: true,
    sol: c`def case_versions(s):
    out, chosen = [], []

    def go(i):
        if i == len(s):
            out.append("".join(chosen))
            return
        for ch in sorted({s[i].lower(), s[i].upper()}):      # one possibility for a digit, two for a letter
            chosen.append(ch)
            go(i + 1)
            chosen.pop()

    go(0)
    return out`, ref: c`def case_versions(s):
    from itertools import product
    return sorted("".join(q) for q in product(*[{ch.lower(), ch.upper()} for ch in s]))`, gen: 'rand_str(R, R.randint(1, 7), "aB12c")', ex: ['case_versions(\'2a121B\') == [\'2A121B\', \'2A121b\', \'2a121B\', \'2a121b\']', 'case_versions(\'112B2\') == [\'112B2\', \'112b2\']'] }),
  fn({ en: 'Write your own **generator** inside; the function returns the list of all combinations of k letters of the sorted string `letters` in alphabetical order (no itertools).', hi: 'Apna **generator** likho; function sorted string `letters` ke k letters ke saare combinations alphabet kram mein list ki tarah return kare (itertools nahi).', sig: 'letter_combinations_k(letters, k)', forbid: ['itertools'],
    sol: c`def letter_combinations_k(letters, k):
    def gen(start, need):
        if need == 0:
            yield ""
            return
        for i in range(start, len(letters) - need + 1):
            for rest in gen(i + 1, need - 1):         # a generator inside a generator
                yield letters[i] + rest

    return list(gen(0, k))`, ref: c`def letter_combinations_k(letters, k):
    from itertools import combinations
    return ["".join(q) for q in combinations(letters, k)]`, gen: '(lambda n: ("abcdefgh"[:n], R.randint(1, n)))(R.randint(1, 7))', ex: ['letter_combinations_k(\'abcd\', 2) == [\'ab\', \'ac\', \'ad\', \'bc\', \'bd\', \'cd\']', 'letter_combinations_k(\'abc\', 2) == [\'ab\', \'ac\', \'bc\']'] }),
  fn({ en: 'Return all different subsequences with at least 2 elements that never decrease, sorted. The list must **not** be sorted here: use a set per level.', hi: 'Kam se kam 2 elements wali saari alag subsequences jo kabhi na ghatein, sorted return karo. Yahan list sort **nahi** karni: har level ka set lo.', sig: 'rising_subsequences(a)', one: true,
    sol: c`def rising_subsequences(a):
    out, chosen = [], []

    def go(start):
        if len(chosen) > 1:
            out.append(chosen[:])
        tried = set()                                  # values that were tried on this level
        for i in range(start, len(a)):
            if a[i] in tried or chosen and a[i] < chosen[-1]:
                continue
            tried.add(a[i])
            chosen.append(a[i])
            go(i + 1)
            chosen.pop()

    go(0)
    return sorted(out)`, ref: c`def rising_subsequences(a):
    s = {tuple(x for i, x in enumerate(a) if m >> i & 1) for m in range(1 << len(a))}
    return [list(t) for t in sorted(t for t in s if len(t) > 1 and list(t) == sorted(t))]`, gen: 'rand_list(R, R.randint(1, 8), 1, 5)', ex: ['rising_subsequences([2, 5, 1, 5]) == [[1, 5], [2, 5], [2, 5, 5], [5, 5]]', 'rising_subsequences([2, 1, 5]) == [[1, 5], [2, 5]]'] }),
  fn({ en: 'A string of a, b, c is *happy* if no two neighbours are equal. Return the k-th happy string of length n in alphabetical order, or `""`. Skip whole branches by counting (each has 2^(rest) leaves).', hi: 'a, b, c ki string *happy* hai agar koi do padosi barabar na hon. n length ki k-vi happy string alphabet kram mein, ya `""`, return karo. Ginkar poori branches chhodo (har ek mein 2^(baaki) leaves).', sig: 'kth_happy(n, k)',
    sol: c`def kth_happy(n, k):
    if k > 3 * 2 ** (n - 1):
        return ""
    k, out = k - 1, ""
    for left in range(n - 1, -1, -1):
        options = [ch for ch in "abc" if not out or ch != out[-1]]
        i, k = divmod(k, 2 ** left)                  # each option has 2^left happy endings
        out += options[i]
    return out`, ref: c`def kth_happy(n, k):
    from itertools import product
    h = ["".join(q) for q in product("abc", repeat=n) if all(x != y for x, y in zip(q, q[1:]))]
    return h[k - 1] if k <= len(h) else ""`, gen: '(R.randint(1, 6), R.randint(1, 60))', ex: ['kth_happy(6, 39) == \'babcba\'', 'kth_happy(6, 25) == \'acbaba\''] }),

  h('Practice: cutting strings', 'Practice: strings kaatna'),
  fn({ en: 'Return all ways to cut `s` into palindromes, sorted lists of pieces.', hi: '`s` ko palindromes mein kaatne ke saare tareeke, tukdon ki sorted lists, return karo.', sig: 'palindrome_cuts(s)', one: true,
    sol: c`def palindrome_cuts(s):
    out, pieces = [], []

    def go(start):
        if start == len(s):
            out.append(pieces[:])
            return
        for end in range(start + 1, len(s) + 1):
            piece = s[start:end]
            if piece == piece[::-1]:
                pieces.append(piece)
                go(end)
                pieces.pop()

    go(0)
    return sorted(out)`, ref: c`def palindrome_cuts(s):
    out = []
    for m in range(1 << len(s) - 1):
        ps, now = [], s[0]
        for i in range(1, len(s)):
            if m >> i - 1 & 1:
                ps.append(now)
                now = ""
            now += s[i]
        ps.append(now)
        if all(q == q[::-1] for q in ps):
            out.append(ps)
    return sorted(out)`, gen: 'rand_str(R, R.randint(1, 8), "ab")', ex: ['palindrome_cuts(\'abab\') == [[\'a\', \'b\', \'a\', \'b\'], [\'a\', \'bab\'], [\'aba\', \'b\']]', 'palindrome_cuts(\'bb\') == [[\'b\', \'b\'], [\'bb\']]'] }),
  fn({ en: 'Insert three dots into a string of digits so that a valid IPv4 address arises (four numbers 0 … 255, no leading zeros). Return all, sorted.', hi: 'Digits ki string mein teen dots daalo ki sahi IPv4 address bane (chaar numbers 0 … 255, aage zero nahi). Saare sorted return karo.', sig: 'ip_addresses(s)', one: true,
    sol: c`def ip_addresses(s):
    out, parts = [], []

    def go(start):
        left = 4 - len(parts)
        rest = len(s) - start
        if not left <= rest <= 3 * left:                 # too few or too many digits are left
            if left == rest == 0:
                out.append(".".join(parts))
            return
        if left == 0:
            out.append(".".join(parts))
            return
        for size in (1, 2, 3):
            part = s[start:start + size]
            if len(part) == size and int(part) < 256 and (size == 1 or part[0] != "0"):
                parts.append(part)
                go(start + size)
                parts.pop()

    go(0)
    return sorted(out)`, ref: c`def ip_addresses(s):
    n, out = len(s), []
    for a in range(1, n):
        for b in range(a + 1, n):
            for d in range(b + 1, n):
                q = [s[:a], s[a:b], s[b:d], s[d:]]
                if all(str(int(x)) == x and int(x) < 256 for x in q):
                    out.append(".".join(q))
    return sorted(out)`, gen: 'rand_str(R, R.randint(3, 12), "0125")', ex: ['ip_addresses(\'2202501522\') == [\'220.250.15.22\', \'220.250.152.2\']', 'ip_addresses(\'022111021\') == [\'0.221.110.21\']'] }),
  fn({ en: 'Cut a digit string into at least 3 numbers so that each (from the third on) is the sum of the two before; no leading zeros, all < 2³¹. Return such a list or `[]`. Any correct one is accepted.', hi: 'Digit string ko kam se kam 3 numbers mein kaato ki har number (teesre se) pichhle do ka jod ho; aage zero nahi, sab < 2³¹. Aisi list ya `[]` return karo. Koi bhi sahi chalegi.', sig: 'fibonacci_cut(s)', one: true, mode: 'lambda g, w, a: g == [] if w == [] else isinstance(g, list) and len(g) > 2 and "".join(map(str, g)) == a[0] and all(x + y == z for x, y, z in zip(g, g[1:], g[2:])) and max(g) < 2 ** 31',
    sol: c`def fibonacci_cut(s):
    nums = []

    def go(start):
        if start == len(s):
            return len(nums) > 2
        for end in range(start + 1, len(s) + 1):
            if s[start] == "0" and end > start + 1:
                break
            x = int(s[start:end])
            if x >= 2 ** 31:
                break
            if len(nums) > 1:
                want = nums[-1] + nums[-2]
                if x > want:
                    break
                if x < want:
                    continue
            nums.append(x)
            if go(end):
                return True                       # the first solution is enough: leave everything as it is
            nums.pop()
        return False

    return nums if go(0) else []`, gen: '(lambda a, b, k: "".join(map(str, (lambda f: f(f, [a, b], k))(lambda f, q, k: q if k == 0 else f(f, q + [q[-1] + q[-2]], k - 1)))) if R.random() < 0.7 else rand_str(R, R.randint(3, 8), "0123"))(R.randint(0, 30), R.randint(0, 30), R.randint(1, 4))', cases: '[\'25174259101160\', \'19274673\']' }),
  fn({ en: 'Cut `s` into as many **different** pieces as possible. Return the number. Prune: stop if pieces + remaining letters can\'t beat the best.', hi: '`s` ko zyada se zyada **alag** tukdon mein kaato. Ginti return karo. Prune: tukde + bache letters best ko na hara sakein to ruko.', sig: 'most_unique_pieces(s)', one: true,
    sol: c`def most_unique_pieces(s):
    best, used = 0, set()

    def go(start):
        nonlocal best
        if start == len(s):
            best = max(best, len(used))
            return
        if len(used) + len(s) - start <= best:        # even single letters wouldn't be enough
            return
        for end in range(start + 1, len(s) + 1):
            piece = s[start:end]
            if piece not in used:
                used.add(piece)
                go(end)
                used.remove(piece)

    go(0)
    return best`, ref: c`def most_unique_pieces(s):
    best = 0
    for m in range(1 << len(s) - 1):
        ps, now = [], s[0]
        for i in range(1, len(s)):
            if m >> i - 1 & 1:
                ps.append(now)
                now = ""
            now += s[i]
        ps.append(now)
        if len(set(ps)) == len(ps):
            best = max(best, len(ps))
    return best`, gen: 'rand_str(R, R.randint(1, 10), "abc")', ex: ['most_unique_pieces(\'aabcaacacc\') == 6', 'most_unique_pieces(\'aaacaaccac\') == 5'] }),
  fn({ en: 'Put `+`, `-`, `*` or nothing between the digits of `num` so that the value is `target` (no numbers with leading zeros). Return all expressions, sorted. Trick: carry the value and the **last product**, so that `*` can correct it.', hi: '`num` ke digits ke beech `+`, `-`, `*` ya kuch nahi rakho ki value `target` ho (aage zero wale numbers nahi). Saari expressions sorted return karo. Trick: value aur **aakhri product** saath rakho, taaki `*` use sudhaar sake.', sig: 'make_target(num, target)',
    sol: c`def make_target(num, target):
    out = []

    def go(start, text, value, last):
        if start == len(num):
            if value == target:
                out.append(text)
            return
        for end in range(start + 1, len(num) + 1):
            if num[start] == "0" and end > start + 1:
                break
            piece = num[start:end]
            x = int(piece)
            if start == 0:
                go(end, piece, x, x)
            else:
                go(end, text + "+" + piece, value + x, x)
                go(end, text + "-" + piece, value - x, -x)
                go(end, text + "*" + piece, value - last + last * x, last * x)     # take "last" back, add the product

    go(0, "", 0, 0)
    return sorted(out)`, ref: c`def make_target(num, target):
    from itertools import product
    import re
    out = []
    for ops in product(["", "+", "-", "*"], repeat=len(num) - 1):
        e = num[0] + "".join(o + d for o, d in zip(ops, num[1:]))
        if not re.search(r"(^|[+*-])0\d", e) and eval(e) == target:
            out.append(e)
    return sorted(out)`, gen: '(rand_str(R, R.randint(1, 5), "0123"), R.randint(-3, 9))', ex: ['make_target(\'11031\', 6) == [\'1*10-3-1\', \'1+1+0+3+1\', \'1+1-0+3+1\']', 'make_target(\'012\', 2) == [\'0*1+2\', \'0+1*2\']'] }),
  prog({ en: '**All bracket strings with two kinds** (contest style). Read n (1 … 4). Print all correct strings with n pairs of brackets of the kinds `()` and `[]`, sorted by ASCII order, one per line.', hi: '**Do tarah ke brackets ki saari strings** (contest style). n (1 … 4) padho. `()` aur `[]` ke n pairs wali saari sahi strings ASCII kram mein, har line ek, print karo.',
    sol: c`n = int(input())
out = []

def go(text, open_):
    if len(text) == 2 * n:
        out.append(text)
        return
    if len(text) + len(open_) < 2 * n:             # there is room for another opening bracket and its partner
        go(text + "(", open_ + ")")
        go(text + "[", open_ + "]")
    if open_:
        go(text + open_[-1], open_[:-1])

go("", "")
print("\n".join(sorted(out)))`, inputs: ['1', '2', '3'], gen: 'str(R.randint(1, 3))', n: 4 }),
);
