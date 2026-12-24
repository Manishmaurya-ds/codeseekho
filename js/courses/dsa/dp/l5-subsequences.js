// DSA › Dynamic programming › 5. Subsequences: LIS and LCS. Original lesson for CodeSeekho.
import { c, p, h, tip, warn, ex, quiz, mcq, fn, prog, lesson } from '../kit.js';

const L = (n = 10, lo = 1, hi = 12) => `rand_list(R, R.randint(1, ${n}), ${lo}, ${hi})`;
const S = (n = 8, a = 'abc') => `rand_str(R, R.randint(1, ${n}), "${a}")`;

export default lesson('dp-subsequences', 'Subsequences: LIS and LCS', 'Subsequences: LIS aur LCS',
  p(`A **subsequence** arises by crossing out elements; the rest keeps its order. From *holiday* you get *hold*, *lay*, *oia*, but not *dayh*. (A **substring** must be in one piece.) A string of length n has 2ⁿ subsequences: trying them all is hopeless.

Two questions are the mother of a hundred others:

1. **LIS**: the longest increasing subsequence of **one** list.
2. **LCS**: the longest common subsequence of **two** strings. The command \`diff\`, the green and red lines in Git and the comparison of DNA are LCS.`,
    `**Subsequence** elements kaatne se banti hai; baaki apna kram rakhte hain. *holiday* se *hold*, *lay*, *oia* milte hain, par *dayh* nahi. (**Substring** ek tukde mein hona chahiye.) n lambi string ki 2ⁿ subsequences: sab aazmana bekaar.

Do sawaal sau doosron ki maa hain:

1. **LIS**: **ek** list ki longest increasing subsequence.
2. **LCS**: **do** strings ki longest common subsequence. \`diff\` command, Git ki hari aur laal lines, aur DNA ka comparison LCS hain.`),
  h('LIS: "ends here"', 'LIS: "yahan khatam"'),
  ex('Quadratic, then with halving', 'Quadratic, phir binary search', c`from bisect import bisect_left

a = [10, 9, 2, 5, 3, 7, 101, 18]
best = []
for i, x in enumerate(a):                      # best[i]: longest increasing subsequence that ENDS with a[i]
    best.append(1 + max((best[j] for j in range(i) if a[j] < x), default=0))
print("best:", best, "-> answer", max(best))

tails = []                                     # tails[k]: smallest last element of an increasing subsequence of length k + 1
for x in a:
    k = bisect_left(tails, x)
    if k == len(tails):
        tails.append(x)                        # longer than all before
    else:
        tails[k] = x                           # same length, but a smaller end: easier to continue
    print(f"  {x:>3}: {tails}")
print("length", len(tails))`,
    `- O(n²): for each element look at all earlier ones that may stand before it.
- O(n log n): the list \`tails\` is always sorted, so the right place is found by halving. Its **length** is right; its contents are in general **not** the subsequence itself.
- For "never decreasing" (equal allowed) use \`bisect_right\`; for **decreasing** go through −x, or through the list backwards.`,
    `- O(n²): har element ke liye saare pehle wale dekho jo uske aage aa sakte hain.
- O(n log n): \`tails\` list hamesha sorted hai, to sahi jagah binary search se. Uski **length** sahi hai; andar ki values aam taur par subsequence khud **nahi**.
- "Kabhi na ghate" (barabar allowed) ke liye \`bisect_right\`; **decreasing** ke liye −x par, ya list ulti chalo.`),
  h('LCS: compare the last letters', 'LCS: aakhri letters compare karo'),
  p(`Let L[i][j] be the length of the LCS of the first i letters of X and the first j letters of Y. Look at the last letters:

- **equal**: they can be used together: L[i][j] = L[i−1][j−1] + 1
- **different**: one of them is useless: L[i][j] = max(L[i−1][j], L[i][j−1])

The table has (n+1)(m+1) cells, each O(1): **O(n · m)**. To read off the subsequence, start in the bottom right corner: equal letters → note the letter and go diagonally; otherwise go to the larger neighbour. If both neighbours are equal, both ways are right: so there can be **several** longest common subsequences.`,
    `L[i][j] = X ke pehle i letters aur Y ke pehle j letters ki LCS ki length. Aakhri letters dekho:

- **barabar**: saath use ho sakte hain: L[i][j] = L[i−1][j−1] + 1
- **alag**: ek bekaar hai: L[i][j] = max(L[i−1][j], L[i][j−1])

Table mein (n+1)(m+1) cells, har ek O(1): **O(n · m)**. Subsequence padhne ke liye neeche daayen kone se shuru: barabar letters → letter likho aur diagonal jao; warna bade padosi par. Dono padosi barabar hon to dono raaste sahi: isliye **kai** longest common subsequences ho sakti hain.`),
  ex('The table for two words', 'Do shabdon ki table', c`X, Y = "GARDEN", "DANGER"
n, m = len(X), len(Y)
L = [[0] * (m + 1) for _ in range(n + 1)]
for i in range(1, n + 1):
    for j in range(1, m + 1):
        L[i][j] = L[i - 1][j - 1] + 1 if X[i - 1] == Y[j - 1] else max(L[i - 1][j], L[i][j - 1])
print("      " + "  ".join(Y))
for i in range(n + 1):
    print((" " + X)[i], *[f"{x:>2}" for x in L[i]])

out, i, j = [], n, m
while i and j:
    if X[i - 1] == Y[j - 1]:
        out.append(X[i - 1])
        i, j = i - 1, j - 1
    elif L[i - 1][j] >= L[i][j - 1]:
        i -= 1
    else:
        j -= 1
print("one LCS:", "".join(reversed(out)), "length", L[n][m])`,
    `- Row and column 0 are zeros: with an empty string nothing is in common.
- If you only need the length, two rows are enough.`,
    `- Row aur column 0 zeros: khaali string ke saath kuch common nahi.
- Sirf length chahiye to do rows kaafi.`),
  warn(`"Longest common **substring**" is another problem: with different letters the cell becomes **0** (the piece is broken), and the answer is the largest cell of the table.`,
    `"Longest common **substring**" alag problem hai: alag letters par cell **0** ho jaata hai (tukda toot gaya), aur jawab table ka sabse bada cell hai.`),

  quiz(
    mcq('How long is the longest increasing subsequence of 3, 1, 4, 1, 5, 9, 2, 6?', '3, 1, 4, 1, 5, 9, 2, 6 ki longest increasing subsequence kitni lambi?', ['4', '3', '5', '6'], 0, '3, 4, 5, 9 or 1, 4, 5, 6.', '3, 4, 5, 9 ya 1, 4, 5, 6.'),
    mcq('LCS of "table" and "cable"?', '"table" aur "cable" ki LCS?', ['able', 'tcable', 'ale', 'abl'], 0, 'Length 4.', 'Length 4.'),
    mcq('"AGCAT" and "GAC" have LCS length 2. Which is NOT one of the longest common subsequences?', '"AGCAT" aur "GAC" ki LCS length 2. Kaunsi longest common subsequence NAHI hai?', ['CA', 'AC', 'GA', 'GC'], 0, 'In "GAC" no A comes after the C. The other three are all correct answers.', '"GAC" mein C ke baad A nahi. Baaki teeno sahi jawab hain.'),
    mcq('Memory for the LCS **length** of two texts with 10 000 letters each?', '10,000-10,000 letters ke do texts ki LCS **length** ke liye memory?', [['two rows: 20 000 numbers', 'do rows: 20,000 numbers'], ['100 million numbers are unavoidable', '10 crore numbers zaroori'], ['none', 'kuch nahi']], 0, 'Each row only needs the one above.', 'Har row ko sirf upar wali chahiye.'),
  ),

  h('Practice: LIS and its family', 'Practice: LIS aur parivaar'),
  fn({ en: '**Longest decreasing subsequence**, the list itself (strictly decreasing). Any longest one is accepted. O(n²) with parents.', hi: '**Longest decreasing subsequence**, list khud (strictly decreasing). Koi bhi sabse lambi chalegi. Parents ke saath O(n²).', sig: 'longest_fall(a)', one: true, mode: 'lambda g, w, a: isinstance(g, list) and len(g) == len(w) and all(x > y for x, y in zip(g, g[1:])) and (lambda it: all(x in it for x in g))(iter(a[0]))',
    sol: c`def longest_fall(a):
    best, before = [], []
    for i, x in enumerate(a):
        j = max((j for j in range(i) if a[j] > x), key=best.__getitem__, default=-1)
        best.append(1 + (best[j] if j >= 0 else 0))
        before.append(j)
    i = max(range(len(a)), key=best.__getitem__)
    out = []
    while i >= 0:
        out.append(a[i])
        i = before[i]
    return out[::-1]`, gen: L(), ex: ['longest_fall([3, 8, 6, 7, 2, 1]) in ([8, 6, 2, 1], [8, 7, 2, 1])'] }),
  fn({ en: 'How many longest strictly increasing subsequences are there (different positions count)?', hi: 'Kitni longest strictly increasing subsequences hain (alag positions alag gini jaati hain)?', sig: 'count_longest_rises(a)', one: true,
    sol: c`def count_longest_rises(a):
    best, ways = [], []
    for i, x in enumerate(a):
        length, w = 1, 1
        for j in range(i):
            if a[j] < x:
                if best[j] + 1 > length:
                    length, w = best[j] + 1, ways[j]
                elif best[j] + 1 == length:
                    w += ways[j]
        best.append(length)
        ways.append(w)
    return sum(w for b, w in zip(best, ways) if b == max(best))`, ref: c`def count_longest_rises(a):
    from itertools import combinations
    for k in range(len(a), 0, -1):
        n = sum(all(x < y for x, y in zip(q, q[1:])) for q in combinations(a, k))
        if n:
            return n`, gen: L(9, 1, 7), ex: ['count_longest_rises([7, 2, 7, 6, 2, 1, 1, 6, 3]) == 10', 'count_longest_rises([5, 7, 6, 7, 6, 4, 1, 7]) == 3'] }),
  fn({ en: 'Return a largest subset of different positive numbers in which of any two one divides the other (sorted; any largest).', hi: 'Alag positive numbers ka sabse bada subset return karo jisme kisi bhi do mein ek doosre ko divide kare (sorted; koi bhi sabse bada).', sig: 'divisor_chain(nums)', one: true, mode: 'lambda g, w, a: isinstance(g, list) and len(g) == len(w) and set(g) <= set(a[0]) and len(set(g)) == len(g) and all(y % x == 0 for x, y in zip(g, g[1:]))',
    sol: c`def divisor_chain(nums):
    nums, best = sorted(nums), []
    for i, x in enumerate(nums):
        chain = max((best[j] for j in range(i) if x % nums[j] == 0), key=len, default=[])
        best.append(chain + [x])                 # sorted: it is enough to divide by the last one
    return max(best, key=len)`, gen: 'R.sample(range(1, 40), R.randint(1, 10))', cases: '[[3, 23, 1, 5, 35, 15, 24, 39, 4, 20], [5, 27, 11, 24, 31, 21]]' }),
  fn({ en: 'A word is the predecessor of another if inserting exactly **one** letter anywhere gives it. Return the length of the longest chain.', hi: 'Shabd doosre ka predecessor hai agar kahin bhi theek **ek** letter daalne se wo bane. Sabse lambi chain ki length return karo.', sig: 'word_chain(words)', one: true,
    sol: c`def word_chain(words):
    best = {}
    for w in sorted(words, key=len):
        best[w] = 1 + max((best.get(w[:i] + w[i + 1:], 0) for i in range(len(w))), default=0)
    return max(best.values())`, ref: c`def word_chain(words):
    def pre(a, b):
        return len(b) == len(a) + 1 and any(b[:i] + b[i + 1:] == a for i in range(len(b)))
    def go(w):
        return 1 + max((go(v) for v in set(words) if pre(w, v)), default=0)
    return max(go(w) for w in set(words))`, gen: `[${S(4, 'ab')} for _ in range(R.randint(1, 10))]`, ex: ['word_chain([\'aaba\', \'a\', \'aba\', \'aa\', \'bb\', \'bbab\', \'a\']) == 4', 'word_chain([\'bbb\', \'bb\', \'b\', \'abb\']) == 3'] }),
  fn({ en: 'Return the length of the longest subsequence with constant difference.', hi: 'Constant antar wali sabse lambi subsequence ki length return karo.', sig: 'even_steps(a)', one: true,
    sol: c`def even_steps(a):
    ending = []                                  # for each place: difference -> length
    for i, x in enumerate(a):
        ending.append({})
        for j in range(i):
            d = x - a[j]
            ending[i][d] = ending[j].get(d, 1) + 1
    return max((n for e in ending for n in e.values()), default=1)`, ref: c`def even_steps(a):
    from itertools import combinations
    for k in range(len(a), 0, -1):
        if any(len({y - x for x, y in zip(q, q[1:])}) < 2 for q in combinations(a, k)):
            return k`, gen: L(9, 1, 9), ex: ['even_steps([6, 1, 7, 8, 1, 9, 1, 2, 8]) == 4', 'even_steps([3, 5, 1, 9, 5, 3, 1, 8]) == 3'] }),
  fn({ en: 'Count the subsequences (different positions) with at least 3 elements and constant difference.', hi: 'Kam se kam 3 elements aur constant antar wali subsequences (alag positions) gino.', sig: 'count_even_steps(a)', one: true,
    sol: c`def count_even_steps(a):
    ending, total = [], 0                         # difference -> number of such subsequences with AT LEAST 2 elements
    for i, x in enumerate(a):
        ending.append({})
        for j in range(i):
            d = x - a[j]
            longer = ending[j].get(d, 0)
            total += longer                       # each of these becomes one with 3 or more
            ending[i][d] = ending[i].get(d, 0) + longer + 1
    return total`, ref: c`def count_even_steps(a):
    from itertools import combinations
    return sum(len({y - x for x, y in zip(q, q[1:])}) == 1 for k in range(3, len(a) + 1) for q in combinations(a, k))`, gen: L(9, 1, 6), ex: ['count_even_steps([6, 6, 2, 2, 3, 5, 5, 4, 4]) == 12', 'count_even_steps([2, 2, 1, 2, 1, 2, 2, 1]) == 17'] }),
  fn({ en: 'Strictly growing list. Return the length of the longest subsequence with x + y = z for each three in a row (at least 3 elements, else 0).', hi: 'Strictly badhti list. Us sabse lambi subsequence ki length return karo jisme har lagatar teen mein x + y = z ho (kam se kam 3 elements, warna 0).', sig: 'fibonacci_like(a)', one: true,
    sol: c`def fibonacci_like(a):
    place, length, best = {x: i for i, x in enumerate(a)}, {}, 0
    for k, z in enumerate(a):
        for j in range(k):
            i = place.get(z - a[j], k)
            if i < j:
                length[j, k] = length.get((i, j), 2) + 1       # state: the last TWO elements
                best = max(best, length[j, k])
    return best`, ref: c`def fibonacci_like(a):
    s, best = set(a), 0
    for i in range(len(a)):
        for j in range(i):
            x, y, k = a[j], a[i], 2
            while x + y in s:
                x, y, k = y, x + y, k + 1
            best = max(best, k)
    return best if best > 2 else 0`, gen: 'sorted(R.sample(range(1, 30), R.randint(3, 11)))', ex: ['fibonacci_like([10, 11, 13, 14, 15, 17, 18, 20, 21, 24, 29]) == 3', 'fibonacci_like([1, 4, 6, 11, 16, 23, 26]) == 0'] }),
  fn({ en: 'Return the fewest elements to remove so that the rest rises strictly and then falls strictly (peak not at the end). It is possible.', hi: 'Kam se kam kitne elements hatayein ki baaki strictly badhe aur phir strictly ghate (peak kinare par nahi). Mumkin hai.', sig: 'make_mountain(a)', one: true,
    sol: c`from bisect import bisect_left

def make_mountain(a):
    def rises(b):                              # length of the longest rise that ends at each place
        tails, out = [], []
        for x in b:
            k = bisect_left(tails, x)
            tails[k:k + 1] = [x]
            out.append(k + 1)
        return out

    up, down = rises(a), rises(a[::-1])[::-1]
    return len(a) - max(u + d - 1 for u, d in zip(up, down) if u > 1 and d > 1)`, ref: c`def make_mountain(a):
    from itertools import combinations
    n = len(a)
    for k in range(n, 2, -1):
        for q in combinations(a, k):
            p = q.index(max(q))
            if 0 < p < k - 1 and all(q[i] < q[i + 1] for i in range(p)) and all(q[i] > q[i + 1] for i in range(p, k - 1)):
                return n - k`, gen: '(lambda x: x[:4] + [1, 9, 2] + x[4:])(rand_list(R, R.randint(0, 6), 1, 9))', ex: ['make_mountain([4, 3, 9, 5, 1, 9, 2, 2, 9]) == 5', 'make_mountain([4, 7, 7, 7, 1, 9, 2, 5]) == 4'] }),
  fn({ en: 'Boxes `[a, b, c]` may be turned as you like. Box i may lie on j if all three measures (after turning) are ≤. Return the largest height of a stack. (Sort inside, then sort the boxes; the largest side is the height.)', hi: 'Boxes `[a, b, c]` ghuma sakte ho. Box i, j par rakh sakte ho agar (ghumane ke baad) teeno naap ≤ hon. Stack ki sabse badi height return karo. (Andar sort, phir boxes sort; sabse badi side height.)', sig: 'cuboid_tower(boxes)', one: true,
    sol: c`def cuboid_tower(boxes):
    boxes, best = sorted(sorted(b) for b in boxes), []
    for i, b in enumerate(boxes):
        best.append(b[2] + max((best[j] for j in range(i) if all(x <= y for x, y in zip(boxes[j], b))), default=0))
    return max(best)`, ref: c`def cuboid_tower(boxes):
    b = [sorted(x) for x in boxes]
    n, best = len(b), 0
    for m in range(1, 1 << n):
        s = sorted(b[i] for i in range(n) if m >> i & 1)
        if all(all(x <= y for x, y in zip(p, q)) for p, q in zip(s, s[1:])):
            best = max(best, sum(x[2] for x in s))
    return best`, gen: '[[R.randint(1, 9) for _ in range(3)] for _ in range(R.randint(1, 7))]', ex: ['cuboid_tower([[5, 4, 1], [3, 4, 9], [6, 2, 9], [4, 7, 3]]) == 21', 'cuboid_tower([[3, 2, 3], [6, 7, 4]]) == 10'] }),
  fn({ en: 'Longest subsequence of the word in which neighbouring letters are at most k apart in the alphabet.', hi: 'Shabd ki sabse lambi subsequence jisme padosi letters alphabet mein zyada se zyada k door hon.', sig: 'ideal_length(s, k)',
    sol: c`def ideal_length(s, k):
    best = [0] * 26                              # best subsequence that ends with this letter
    for ch in s:
        i = ord(ch) - 97
        best[i] = 1 + max(best[max(0, i - k):i + k + 1])
    return max(best)`, ref: c`def ideal_length(s, k):
    n, best = len(s), 0
    for m in range(1 << n):
        t = [ord(s[i]) for i in range(n) if m >> i & 1]
        if all(abs(x - y) <= k for x, y in zip(t, t[1:])):
            best = max(best, len(t))
    return best`, gen: `(${S(9, 'abcdefg')}, R.randint(0, 4))`, ex: ['ideal_length(\'accebcdgb\', 1) == 5', 'ideal_length(\'afefgggcd\', 0) == 3'] }),
  fn({ en: 'Longest subsequence whose differences alternate between + and −. O(n).', hi: 'Sabse lambi subsequence jiske antar baari-baari + aur − hon. O(n).', sig: 'zigzag_length(a)', one: true,
    sol: c`def zigzag_length(a):
    up = down = 1                              # longest one whose last step goes up / down
    for x, y in zip(a, a[1:]):
        if y > x:
            up = down + 1
        elif y < x:
            down = up + 1
    return max(up, down)`, ref: c`def zigzag_length(a):
    n, best = len(a), 1
    for m in range(1, 1 << n):
        s = [a[i] for i in range(n) if m >> i & 1]
        d = [y - x for x, y in zip(s, s[1:])]
        if all(d) and all(x * y < 0 for x, y in zip(d, d[1:])):
            best = max(best, len(s))
    return best`, gen: L(9, 1, 9), ex: ['zigzag_length([2, 5, 4, 9, 8, 7, 9, 7, 1]) == 7', 'zigzag_length([6, 4, 7, 4, 4, 3, 1, 7]) == 5'] }),
  fn({ en: '`target` has different numbers. Insert as few numbers as possible into `a` so that `target` becomes a subsequence. LCS would be too slow for 10⁵ numbers: replace each number by its place in `target`, then LIS.', hi: '`target` mein alag numbers. `a` mein kam se kam numbers daalo ki `target` subsequence ban jaye. 10⁵ numbers ke liye LCS slow: har number ko `target` mein uski jagah se badlo, phir LIS.', sig: 'numbers_to_insert(target, a)',
    sol: c`from bisect import bisect_left

def numbers_to_insert(target, a):
    place, tails = {x: i for i, x in enumerate(target)}, []
    for x in a:
        if x in place:
            k = bisect_left(tails, place[x])
            tails[k:k + 1] = [place[x]]
    return len(target) - len(tails)`, ref: c`def numbers_to_insert(target, a):
    L = [0] * (len(a) + 1)
    for x in target:
        N = [0]
        for j, y in enumerate(a):
            N.append(L[j] + 1 if x == y else max(L[j + 1], N[j]))
        L = N
    return len(target) - L[-1]`, gen: '(R.sample(range(1, 10), R.randint(1, 6)), rand_list(R, R.randint(1, 10), 1, 10))', ex: ['numbers_to_insert([6, 2, 1, 3, 9], [6, 2, 6, 10, 8, 7, 4, 3, 1]) == 2', 'numbers_to_insert([9, 6, 2, 7], [3, 10, 10]) == 4'] }),

  h('Practice: LCS and its family', 'Practice: LCS aur parivaar'),
  fn({ en: 'Return the whole **table** L (n + 1 rows, m + 1 columns).', hi: 'Poori **table** L (n + 1 rows, m + 1 columns) return karo.', sig: 'lcs_table(x, y)',
    sol: c`def lcs_table(x, y):
    L = [[0] * (len(y) + 1) for _ in range(len(x) + 1)]
    for i, a in enumerate(x, 1):
        for j, b in enumerate(y, 1):
            L[i][j] = L[i - 1][j - 1] + 1 if a == b else max(L[i - 1][j], L[i][j - 1])
    return L`, ref: c`def lcs_table(x, y):
    from functools import lru_cache
    @lru_cache(None)
    def f(i, j):
        if not i or not j:
            return 0
        return max(f(i - 1, j), f(i, j - 1), f(i - 1, j - 1) + (x[i - 1] == y[j - 1]))
    return [[f(i, j) for j in range(len(y) + 1)] for i in range(len(x) + 1)]`, gen: `(${S()}, ${S()})`, ex: ['lcs_table(\'c\', \'cbbb\') == [[0, 0, 0, 0, 0], [0, 1, 1, 1, 1]]', 'lcs_table(\'c\', \'c\') == [[0, 0], [0, 1]]'] }),
  fn({ en: 'Return **all** different longest common subsequences, sorted.', hi: '**Saari** alag longest common subsequences sorted return karo.', sig: 'all_lcs(x, y)',
    sol: c`def all_lcs(x, y):
    sets = [{""} for _ in range(len(y) + 1)]             # sets[j]: all LCS of the x-part so far and y[:j]
    for a in x:
        new = [{""}]
        for j, b in enumerate(y, 1):
            options = [sets[j], new[j - 1]]
            if a == b:
                options.append({t + a for t in sets[j - 1]})
            top = max(len(next(iter(s))) for s in options)
            new.append({t for s in options for t in s if len(t) == top})
        sets = new
    return sorted(sets[-1])`, ref: c`def all_lcs(x, y):
    from itertools import combinations
    for k in range(min(len(x), len(y)), -1, -1):
        c = {"".join(q) for q in combinations(x, k)} & {"".join(q) for q in combinations(y, k)}
        if c:
            return sorted(c)`, gen: `(${S()}, ${S()})`, ex: ['all_lcs("abcbdab", "bdcaba") == ["bcab", "bcba", "bdab"]', 'all_lcs("a", "b") == [""]'] }),
  fn({ en: 'Delete letters from both words until they are equal. Return the fewest deletions.', hi: 'Dono shabdon se letters hatao jab tak barabar na hon. Kam se kam deletions return karo.', sig: 'deletions_to_equal(x, y)',
    sol: c`def deletions_to_equal(x, y):
    last = list(range(len(y) + 1))
    for i, a in enumerate(x, 1):
        now = [i]
        for j, b in enumerate(y, 1):
            now.append(last[j - 1] if a == b else 1 + min(last[j], now[j - 1]))
        last = now
    return last[-1]`, ref: c`def deletions_to_equal(x, y):
    from itertools import combinations
    for k in range(min(len(x), len(y)), -1, -1):
        if set(combinations(x, k)) & set(combinations(y, k)):
            return len(x) + len(y) - 2 * k`, gen: `(${S()}, ${S()})`, ex: ['deletions_to_equal(\'caaacabc\', \'cbaabbca\') == 6', 'deletions_to_equal(\'cccbabba\', \'bccacab\') == 5'] }),
  fn({ en: 'As before, but deleting a letter costs its ASCII value. Return the smallest cost.', hi: 'Pehle jaisa, par letter hatane ka kharcha uski ASCII value. Sabse kam kharcha return karo.', sig: 'ascii_deletions(x, y)',
    sol: c`def ascii_deletions(x, y):
    last = [0]
    for b in y:
        last.append(last[-1] + ord(b))
    for a in x:
        now = [last[0] + ord(a)]
        for j, b in enumerate(y, 1):
            now.append(last[j - 1] if a == b else min(last[j] + ord(a), now[j - 1] + ord(b)))
        last = now
    return last[-1]`, ref: c`def ascii_deletions(x, y):
    from itertools import combinations
    v = lambda q: sum(map(ord, q))
    a = {q for k in range(len(x) + 1) for q in combinations(x, k)}
    b = {q for k in range(len(y) + 1) for q in combinations(y, k)}
    return v(x) + v(y) - 2 * max(v(q) for q in a & b)`, gen: `(${S(7)}, ${S(7)})`, ex: ['ascii_deletions(\'cabbbab\', \'cacbccc\') == 787', 'ascii_deletions(\'acbbbcc\', \'abbcabb\') == 589'] }),
  fn({ en: 'Write the lists one below the other; join equal numbers by lines that don\'t cross or share ends. Return the most lines.', hi: 'Lists ek ke neeche ek likho; barabar numbers ko lines se jodo jo na kaatein na sira share karein. Sabse zyada lines return karo.', sig: 'free_lines(a, b)',
    sol: c`def free_lines(a, b):
    last = [0] * (len(b) + 1)
    for x in a:
        now = [0]
        for j, y in enumerate(b, 1):
            now.append(last[j - 1] + 1 if x == y else max(last[j], now[j - 1]))
        last = now
    return last[-1]`, gen: `(${L(9, 1, 4)}, ${L(9, 1, 4)})`, ex: ['free_lines([1, 3, 4, 3, 4], [2, 4, 1, 2, 3, 4, 1, 4, 2]) == 4', 'free_lines([1, 2, 2, 1, 3, 3], [2, 1]) == 2'] }),
  fn({ en: 'Choose equally long **non-empty** subsequences of a and b; return the largest dot product.', hi: 'a aur b ki barabar lambi **non-empty** subsequences chuno; sabse bada dot product return karo.', sig: 'best_dot(a, b)',
    sol: c`def best_dot(a, b):
    INF = float("-inf")
    last = [INF] * (len(b) + 1)
    for x in a:
        now = [INF]
        for j, y in enumerate(b, 1):
            now.append(max(x * y + max(0, last[j - 1]), last[j], now[j - 1]))      # begin here, or continue
        last = now
    return last[-1]`, ref: c`def best_dot(a, b):
    from itertools import combinations
    return max(sum(x * y for x, y in zip(p, q)) for k in range(1, min(len(a), len(b)) + 1) for p in combinations(a, k) for q in combinations(b, k))`, gen: `(${L(6, -6, 6)}, ${L(6, -6, 6)})`, ex: ['best_dot([-2, -3, 5, -6, 1, 5], [4, -5, -5, 4, 2, 0]) == 70', 'best_dot([6], [-5, 1, 2, 1, 1, 2]) == 12'] }),
  fn({ en: 'Return a shortest string that contains both x and y as subsequences (any shortest one).', hi: 'Sabse chhoti string return karo jisme x aur y dono subsequence hon (koi bhi sabse chhoti).', sig: 'shortest_mix(x, y)', mode: 'lambda g, w, a: isinstance(g, str) and len(g) == len(w) and all((lambda it: all(ch in it for ch in s))(iter(g)) for s in a)',
    sol: c`def shortest_mix(x, y):
    n, m = len(x), len(y)
    L = [[0] * (m + 1) for _ in range(n + 1)]
    for i in range(n - 1, -1, -1):
        for j in range(m - 1, -1, -1):
            L[i][j] = L[i + 1][j + 1] + 1 if x[i] == y[j] else max(L[i + 1][j], L[i][j + 1])
    out, i, j = [], 0, 0
    while i < n and j < m:
        if x[i] == y[j]:                      # common letters are written only once
            out.append(x[i])
            i, j = i + 1, j + 1
        elif L[i + 1][j] >= L[i][j + 1]:
            out.append(x[i])
            i += 1
        else:
            out.append(y[j])
            j += 1
    return "".join(out) + x[i:] + y[j:]`, gen: `(${S()}, ${S()})`, cases: '[(\'cccbccb\', \'bbbaabaa\'), (\'bcbbb\', \'abbaa\')]' }),
  fn({ en: 'Return the length of the longest **contiguous** part that occurs in both lists.', hi: 'Us sabse lambe **contiguous** hisse ki length return karo jo dono lists mein aaye.', sig: 'common_run(a, b)',
    sol: c`def common_run(a, b):
    last, best = [0] * (len(b) + 1), 0
    for x in a:
        now = [0]
        for j, y in enumerate(b, 1):
            now.append(last[j - 1] + 1 if x == y else 0)      # broken: start again at 0
        best = max(best, max(now))
        last = now
    return best`, ref: c`def common_run(a, b):
    n = min(len(a), len(b))
    p = lambda s, k: {tuple(s[i:i + k]) for i in range(len(s) - k + 1)}
    return max((k for k in range(1, n + 1) if p(a, k) & p(b, k)), default=0)`, gen: `(${L(9, 1, 3)}, ${L(9, 1, 3)})`, ex: ['common_run([2, 2, 3, 3, 2, 2, 3, 1], [3, 1, 3, 2, 2, 3]) == 4', 'common_run([2, 2], [1, 2, 2, 2, 2, 3]) == 2'] }),
  fn({ en: '**All ends at once.** Return the table B with B[j][k] (0 ≤ j ≤ n, 0 ≤ k ≤ m): length of the longest common **substring** of the last j letters of x and the last k letters of y. O(n · m). (Helper table: common run that **starts** at two given places.)', hi: '**Saare ant ek saath.** Table B return karo, B[j][k] (0 ≤ j ≤ n, 0 ≤ k ≤ m): x ke aakhri j letters aur y ke aakhri k letters ke longest common **substring** ki length. O(n · m). (Helper table: do jagahon se **shuru** hone wali common run.)', sig: 'suffix_runs(x, y)',
    sol: c`def suffix_runs(x, y):
    n, m = len(x), len(y)
    run = [[0] * (m + 1) for _ in range(n + 1)]
    B = [[0] * (m + 1) for _ in range(n + 1)]
    for j in range(1, n + 1):
        for k in range(1, m + 1):
            if x[n - j] == y[m - k]:                       # first letters of the two endings
                run[j][k] = run[j - 1][k - 1] + 1
            B[j][k] = max(run[j][k], B[j - 1][k], B[j][k - 1])
    return B`, ref: c`def suffix_runs(x, y):
    def lcsub(a, b):
        return max((k for k in range(1, min(len(a), len(b)) + 1) if {a[i:i + k] for i in range(len(a) - k + 1)} & {b[i:i + k] for i in range(len(b) - k + 1)}), default=0)
    return [[lcsub(x[len(x) - j:], y[len(y) - k:]) for k in range(len(y) + 1)] for j in range(len(x) + 1)]`, gen: `(${S(7, 'ab')}, ${S(7, 'ab')})`, ex: ['suffix_runs("ab", "ab") == [[0, 0, 0], [0, 1, 1], [0, 1, 2]]'] }),
  prog({ en: '**The longest common word.** Read two upper case words, one per line. Print the length of the longest word that can be formed from both by deleting letters.', hi: '**Sabse lamba common shabd.** Do bade letters ke shabd, har line ek, padho. Dono se letters hatakar ban sakne wale sabse lambe shabd ki length print karo.',
    sol: c`x, y = input().strip(), input().strip()
last = [0] * (len(y) + 1)
for a in x:
    now = [0]
    for j, b in enumerate(y, 1):
        now.append(last[j - 1] + 1 if a == b else max(last[j], now[-1]))
    last = now
print(last[-1])`, inputs: ['KITAAB\nKITNAB', 'AA\nBB', 'MONSOON\nLEMON'], gen: `${S(9, 'ABC')} + "\\n" + ${S(9, 'ABC')}` }),
);
