// DSA › Range queries › 1. Blocks, sparse tables, Fenwick trees. Original lesson for CodeSeekho.
import { c, p, h, tip, warn, ex, quiz, mcq, out, fn, cls, prog, lesson } from '../kit.js';

const LIST = (n = 12, lo = -9, hi = 9) => `rand_list(R, R.randint(1, ${n}), ${lo}, ${hi})`;

export default lesson('fenwick-sparse', 'Range queries: blocks, sparse table, Fenwick tree', 'Range queries: blocks, sparse table, Fenwick tree',
  p(`A shop has the sales of 100 000 days in a list. The boss asks: "Sum from day 5000 to day 62 000?" "Largest day between 100 and 40 000?" And meanwhile corrections come in: "Day 777 was really 350." Thousands of such questions.

- Adding up each time: O(n) per question. Too slow.
- Prefix sums: questions O(1), but **one correction** changes up to n prefix sums: O(n). Too slow, if there are many corrections.

This lesson shows three structures that keep the balance:

| Structure | Question | Change | Works for |
|---|---|---|---|
| prefix sums | O(1) | O(n) | sums, XOR |
| **blocks of √n** | O(√n) | O(1) – O(√n) | nearly everything; easiest idea |
| **sparse table** | O(1) | not possible | min, max, gcd |
| **Fenwick tree** | O(log n) | O(log n) | sums, XOR; tiny code |
| segment tree (next lesson) | O(log n) | O(log n), also whole ranges | everything |`,
    `Dukaan ki 1,00,000 dinon ki sales ek list mein hain. Boss poochhta hai: "Din 5000 se 62,000 tak ka jod?" "100 aur 40,000 ke beech sabse bada din?" Aur beech mein sudhaar: "Din 777 asal mein 350 tha." Aise hazaaron sawaal.

- Har baar jodna: har sawaal O(n). Bahut slow.
- Prefix sums: sawaal O(1), par **ek sudhaar** n tak prefix sums badalta hai: O(n). Bahut sudhaar hon to slow.

Ye lesson teen structures dikhata hai jo santulan rakhte hain:

| Structure | Sawaal | Badlaav | Kiske liye |
|---|---|---|---|
| prefix sums | O(1) | O(n) | jod, XOR |
| **√n ke blocks** | O(√n) | O(1) – O(√n) | lagbhag sab; sabse aasaan idea |
| **sparse table** | O(1) | nahi ho sakta | min, max, gcd |
| **Fenwick tree** | O(log n) | O(log n) | jod, XOR; chhota sa code |
| segment tree (agla lesson) | O(log n) | O(log n), poori range bhi | sab kuch |`),
  h('Idea 1: blocks', 'Idea 1: blocks'),
  p(`Cut the list into blocks of about √n elements and keep the sum of each block. A question from l to r takes the **whole blocks** in the middle (at most √n of them) and the few single elements at the two ends (fewer than 2√n). For n = 100 000 that is about 900 steps instead of 100 000. A correction changes one element and one block sum. This is called **square root decomposition**.`,
    `List ko lagbhag √n elements ke blocks mein kaato aur har block ka jod rakho. l se r tak ka sawaal beech ke **poore blocks** (zyada se zyada √n) aur dono siron ke kuch akele elements (2√n se kam) leta hai. n = 1,00,000 mein 1,00,000 ke bajaye lagbhag 900 kadam. Sudhaar ek element aur ek block jod badalta hai. Ise **square root decomposition** kehte hain.`),
  h('Idea 2: the sparse table (nothing changes)', 'Idea 2: sparse table (kuch nahi badalta)'),
  ex('Two overlapping blocks are enough', 'Do overlap karte blocks kaafi hain', c`a = [5, 2, 8, 6, 1, 9, 4, 7]
table = [a]                                    # table[k][i] = min of the 2^k elements from i on
k = 1
while 2 ** k <= len(a):
    last, half = table[-1], 2 ** (k - 1)
    table.append([min(last[i], last[i + half]) for i in range(len(a) - 2 ** k + 1)])
    k += 1
for k, row in enumerate(table):
    print(f"length {2 ** k}: {row}")

def smallest(l, r):                            # both ends included
    k = (r - l + 1).bit_length() - 1           # largest power of two that fits
    x, y = table[k][l], table[k][r - 2 ** k + 1]
    print(f"[{l}..{r}]: {2 ** k} elements from {l} -> {x}, {2 ** k} elements up to {r} -> {y}")
    return min(x, y)

print(smallest(1, 6))
print(smallest(5, 7))`,
    `- Each row is built from the row above: a block of length 8 consists of two blocks of length 4.
- A question takes two blocks of the same length, one from the left end, one to the right end. They **overlap**, but for a minimum this does no harm: min(x, x) = x. For sums it would count things twice.
- Building O(n log n), every question O(1).`,
    `- Har row upar wali se banti hai: 8 lambai ka block = 4 lambai ke do blocks.
- Sawaal same lambai ke do blocks leta hai, ek baayen sire se, ek daayen sire tak. Wo **overlap** karte hain, par minimum mein nuksaan nahi: min(x, x) = x. Jod mein cheezein do baar gin jaati.
- Banana O(n log n), har sawaal O(1).`),
  h('Idea 3: the Fenwick tree', 'Idea 3: Fenwick tree'),
  p(`Also called **binary indexed tree (BIT)**. It is a single list \`t\` (counted from **1**), in which place i stores the sum of a block that **ends** at i. How long is the block? As long as the **lowest set bit** of i, \`i & -i\`:

\`\`\`
i      1    2     3    4      5    6     7    8
bits   0001 0010  0011 0100   0101 0110  0111 1000
length 1    2     1    4      1    2     1    8
covers 1    1–2   3    1–4    5    5–6   7    1–8
\`\`\`

- **Sum of the first i elements**: take t[i], then jump to i minus its lowest bit, and so on until 0. For 7 = 0111: t[7] + t[6] + t[4]. That is exactly the binary representation of 7: 1 + 2 + 4.
- **Change at place i**: all blocks that cover i must change: jump to i **plus** its lowest bit, as long as you are inside. For 5: 5, 6, 8.

Both ways have at most log₂ n steps.`,
    `**Binary indexed tree (BIT)** bhi kehte hain. Ek hi list \`t\` (ginti **1** se), jisme jagah i us block ka jod rakhti hai jo i par **khatam** hota hai. Block kitna lamba? i ke **sabse neeche ke set bit** jitna, \`i & -i\`:

\`\`\`
i      1    2     3    4      5    6     7    8
bits   0001 0010  0011 0100   0101 0110  0111 1000
length 1    2     1    4      1    2     1    8
covers 1    1–2   3    1–4    5    5–6   7    1–8
\`\`\`

- **Pehle i elements ka jod**: t[i] lo, phir i minus uska sabse neeche ka bit, aur aise hi 0 tak. 7 = 0111 ke liye: t[7] + t[6] + t[4]. Ye theek 7 ka binary roop hai: 1 + 2 + 4.
- **Jagah i par badlaav**: i ko dhakne wale saare blocks badlenge: i **plus** sabse neeche ka bit, jab tak andar ho. 5 ke liye: 5, 6, 8.

Dono mein zyada se zyada log₂ n kadam.`),
  ex('Ten lines that you should know by heart', 'Das lines jo yaad honi chahiye', c`class Fenwick:
    def __init__(self, n):
        self.t = [0] * (n + 1)

    def add(self, i, x):                 # element i (from 0) grows by x
        i += 1
        while i < len(self.t):
            self.t[i] += x
            i += i & -i

    def total(self, i):                  # sum of the first i elements
        s = 0
        while i:
            s += self.t[i]
            i -= i & -i
        return s

f = Fenwick(8)
for i, x in enumerate([3, 1, 4, 1, 5, 9, 2, 6]):
    f.add(i, x)
print("t =", f.t[1:])
print("first 7:", f.total(7), "   elements 2..5:", f.total(6) - f.total(2))
f.add(4, 10)                             # 5 becomes 15
print("after the change:", f.total(6) - f.total(2))`,
    `- A range sum is a difference of two prefix sums, as usual.
- \`add\` **adds**; to *set* a value, add the difference to the old one.
- The place inside the list is one larger than the index: 0 has no lowest bit, the loop would never end.`,
    `- Range ka jod hamesha ki tarah do prefix sums ka antar.
- \`add\` **jodta** hai; value *set* karni ho to purani se antar jodo.
- List mein jagah index se ek zyada: 0 ka koi sabse neeche ka bit nahi, loop kabhi khatam nahi hota.`),
  tip(`**Counting with a Fenwick tree.** Let the places be the *values*: \`add(x, 1)\` when x appears, \`total(x)\` = how many smaller ones have appeared so far. This counts inversions, ranks in a stream, "how many to the left are smaller" – all in O(log n). If the values are huge, first replace them by their ranks (**coordinate compression**).`,
    `**Fenwick tree se ginna.** Jagah ko *values* maano: x aaye to \`add(x, 1)\`, \`total(x)\` = ab tak kitne chhote aaye. Isse inversions, stream mein rank, "baayen kitne chhote" – sab O(log n) mein. Values bahut badi hon to pehle unhe unke rank se badlo (**coordinate compression**).`),
  warn(`A Fenwick tree needs an operation that can be **undone** (sum ↔ difference, XOR ↔ XOR). For minimum and maximum over any range use a sparse table (no changes) or a segment tree.`,
    `Fenwick tree ko aisa operation chahiye jo **wapas** ho sake (jod ↔ antar, XOR ↔ XOR). Kisi bhi range ke min aur max ke liye sparse table (bina badlaav) ya segment tree lo.`),

  quiz(
    mcq('Which places of a Fenwick tree are added for the sum of the first 12 elements? (12 = 1100)', 'Pehle 12 elements ke jod ke liye Fenwick tree ki kaunsi jagah judti hain? (12 = 1100)', ['12, 8', '12, 10, 8', '12, 6, 3', '1, 2, 4, 8, 12'], 0, '12 − 4 = 8, 8 − 8 = 0.', '12 − 4 = 8, 8 − 8 = 0.'),
    mcq('Element at place 6 changes (n = 16). Which places are updated?', 'Jagah 6 ka element badla (n = 16). Kaunsi jagah update?', ['6, 8, 16', '6, 7, 8', '6, 4', '6, 12'], 0, '6 + 2 = 8, 8 + 8 = 16.', '6 + 2 = 8, 8 + 8 = 16.'),
    mcq('Why can\'t the sparse table answer sums with two overlapping blocks?', 'Do overlap karte blocks se sparse table jod kyun nahi de sakta?', [['The overlap would be counted twice', 'Overlap do baar gina jaata'], ['Sums are too large', 'Jod bahut bade'], ['It can', 'De sakta hai']], 0, 'min, max, gcd, and, or don\'t mind repetition; sums do.', 'min, max, gcd, and, or ko dohrana farak nahi padta; jod ko padta hai.'),
    mcq('A million questions for the maximum of a range, the list never changes. Best choice?', 'Range ke max ke das lakh sawaal, list kabhi nahi badalti. Sabse achha?', [['Sparse table', 'Sparse table'], ['Fenwick tree', 'Fenwick tree'], ['Prefix sums', 'Prefix sums'], ['Sort first', 'Pehle sort']], 0, 'O(1) per question.', 'Har sawaal O(1).'),
    out('print([i & -i for i in range(1, 9)])', '[1, 2, 1, 4, 1, 2, 1, 8]', 'The lowest set bit of each number.', 'Har number ka sabse neeche ka set bit.'),
  ),

  h('Practice: the structures', 'Practice: structures'),
  cls({ name: 'BlockSum', en: '**Square root decomposition.** `BlockSum(a)`; `change(i, x)` sets a[i] = x in O(1); `total(l, r)` = sum of a[l..r] (both included) in O(√n).', hi: '**Square root decomposition.** `BlockSum(a)`; `change(i, x)` a[i] = x set karta hai O(1) mein; `total(l, r)` = a[l..r] (dono shaamil) ka jod O(√n) mein.',
    starter: c`class BlockSum:
    def __init__(self, a):
        pass

    def change(self, i, x):
        pass

    def total(self, l, r):
        pass
`,
    sol: c`class BlockSum:
    def __init__(self, a):
        self._a = a[:]
        self._b = max(1, int(len(a) ** 0.5))
        self._sums = [sum(a[i:i + self._b]) for i in range(0, len(a), self._b)]

    def change(self, i, x):
        self._sums[i // self._b] += x - self._a[i]
        self._a[i] = x

    def total(self, l, r):
        s, b = 0, self._b
        while l <= r and l % b:                 # single elements up to the next block
            s += self._a[l]
            l += 1
        while l + b - 1 <= r:                   # whole blocks
            s += self._sums[l // b]
            l += b
        while l <= r:                           # the rest
            s += self._a[l]
            l += 1
        return s`,
    ops: '[[([3, 1, 4, 1, 5, 9, 2, 6, 5, 3],), ("total", 2, 8), ("change", 4, 0), ("total", 2, 8), ("total", 9, 9), ("total", 0, 9)]]', gen: '(lambda n: [(rand_list(R, n, -9, 9),)] + [R.choice([("total", *sorted([R.randrange(n), R.randrange(n)])), ("change", R.randrange(n), R.randint(-9, 9))]) for _ in range(16)])(R.randint(1, 14))' }),
  cls({ name: 'RangeMin', en: '**Sparse table.** `RangeMin(a)` prepares in O(n log n); `query(l, r)` = minimum of a[l..r] in O(1).', hi: '**Sparse table.** `RangeMin(a)` O(n log n) mein taiyaar; `query(l, r)` = a[l..r] ka minimum O(1) mein.',
    starter: c`class RangeMin:
    def __init__(self, a):
        pass

    def query(self, l, r):
        pass
`,
    sol: c`class RangeMin:
    def __init__(self, a):
        self._table, width = [a[:]], 1
        while 2 * width <= len(a):
            last = self._table[-1]
            self._table.append([min(last[i], last[i + width]) for i in range(len(a) - 2 * width + 1)])
            width *= 2

    def query(self, l, r):
        k = (r - l + 1).bit_length() - 1
        return min(self._table[k][l], self._table[k][r - (1 << k) + 1])`,
    ops: '[[([5, 2, 8, 6, 1, 9],), ("query", 0, 3), ("query", 2, 5), ("query", 5, 5), ("query", 0, 5)]]', gen: '(lambda n: [(rand_list(R, n, -20, 20),)] + [("query", *sorted([R.randrange(n), R.randrange(n)])) for _ in range(12)])(R.randint(1, 14))' }),
  cls({ name: 'ChangingList', en: '**Fenwick tree.** `ChangingList(a)`; `update(i, x)` sets a[i] = x; `sum_range(l, r)`; both O(log n).', hi: '**Fenwick tree.** `ChangingList(a)`; `update(i, x)` a[i] = x set karta hai; `sum_range(l, r)`; dono O(log n).',
    starter: c`class ChangingList:
    def __init__(self, a):
        pass

    def update(self, i, x):
        pass

    def sum_range(self, l, r):
        pass
`,
    sol: c`class ChangingList:
    def __init__(self, a):
        self._a, self._t = [0] * len(a), [0] * (len(a) + 1)
        for i, x in enumerate(a):
            self.update(i, x)

    def update(self, i, x):
        change = x - self._a[i]
        self._a[i] = x
        i += 1
        while i < len(self._t):
            self._t[i] += change
            i += i & -i

    def _first(self, i):
        s = 0
        while i:
            s += self._t[i]
            i &= i - 1                     # clears the lowest bit
        return s

    def sum_range(self, l, r):
        return self._first(r + 1) - self._first(l)`,
    ops: '[[([-7, 0, 8, -2],), (\'update\', 2, 1), (\'update\', 1, 3), (\'sum_range\', 0, 0), (\'sum_range\', 0, 0), (\'update\', 0, -7), (\'sum_range\', 1, 3), (\'sum_range\', 2, 3), (\'sum_range\', 1, 1), (\'sum_range\', 0, 3), (\'sum_range\', 1, 3), (\'sum_range\', 1, 3), (\'update\', 0, 5), (\'update\', 0, 6), (\'update\', 0, 0), (\'update\', 0, 0), (\'update\', 2, 8)]]', gen: '(lambda n: [(rand_list(R, n, -9, 9),)] + [R.choice([("sum_range", *sorted([R.randrange(n), R.randrange(n)])), ("update", R.randrange(n), R.randint(-9, 9))]) for _ in range(16)])(R.randint(1, 14))' }),
  fn({ en: '**Build it in O(n).** Return the Fenwick list `t` (length n + 1, t[0] = 0) for `a`: each place passes its finished sum on to `i + (i & -i)`.', hi: '**O(n) mein banao.** `a` ke liye Fenwick list `t` (length n + 1, t[0] = 0) return karo: har jagah apna poora jod `i + (i & -i)` ko deti hai.', sig: 'fenwick_list(a)', one: true,
    sol: c`def fenwick_list(a):
    t = [0] + a[:]
    for i in range(1, len(t)):
        up = i + (i & -i)
        if up < len(t):
            t[up] += t[i]
    return t`, ref: c`def fenwick_list(a):
    return [0] + [sum(a[i - (i & -i):i]) for i in range(1, len(a) + 1)]`, gen: LIST(), ex: ['fenwick_list([3, 1, 4, 1, 5]) == [0, 3, 4, 4, 9, 5]'] }),
  cls({ name: 'RangeAdder', en: '**The other way round.** All n values start with 0. `add_range(l, r, x)` adds x to a[l..r]; `get(i)` → a[i]; both O(log n). (Fenwick tree over the *differences*: + x at l, − x at r + 1.)', hi: '**Ulta.** Saari n values 0 se shuru. `add_range(l, r, x)` a[l..r] mein x jodta hai; `get(i)` → a[i]; dono O(log n). (*Differences* par Fenwick tree: l par + x, r + 1 par − x.)',
    starter: c`class RangeAdder:
    def __init__(self, n):
        pass

    def add_range(self, l, r, x):
        pass

    def get(self, i):
        pass
`,
    sol: c`class RangeAdder:
    def __init__(self, n):
        self._t = [0] * (n + 2)

    def _add(self, i, x):
        i += 1
        while i < len(self._t):
            self._t[i] += x
            i += i & -i

    def add_range(self, l, r, x):
        self._add(l, x)
        self._add(r + 1, -x)

    def get(self, i):
        s, i = 0, i + 1
        while i:
            s += self._t[i]
            i &= i - 1
        return s`,
    ops: '[[(6,), ("add_range", 1, 3, 5), ("get", 1), ("get", 4), ("add_range", 3, 5, -2), ("get", 3), ("get", 5)]]', gen: '(lambda n: [(n,)] + [R.choice([("add_range", *sorted([R.randrange(n), R.randrange(n)]), R.randint(-5, 9)), ("get", R.randrange(n))]) for _ in range(16)])(R.randint(1, 12))' }),
  cls({ name: 'Matrix2D', en: '**Two dimensions.** `Matrix2D(m)`; `update(r, c, x)`; `region(r1, c1, r2, c2)` = sum of the rectangle (corners included). A Fenwick tree of Fenwick trees: O(log R · log C).', hi: '**Do dimensions.** `Matrix2D(m)`; `update(r, c, x)`; `region(r1, c1, r2, c2)` = rectangle (kone shaamil) ka jod. Fenwick trees ka Fenwick tree: O(log R · log C).',
    starter: c`class Matrix2D:
    def __init__(self, m):
        pass

    def update(self, r, c, x):
        pass

    def region(self, r1, c1, r2, c2):
        pass
`,
    sol: c`class Matrix2D:
    def __init__(self, m):
        self._m = [[0] * len(m[0]) for _ in m]
        self._t = [[0] * (len(m[0]) + 1) for _ in range(len(m) + 1)]
        for r, row in enumerate(m):
            for c, x in enumerate(row):
                self.update(r, c, x)

    def update(self, r, c, x):
        change = x - self._m[r][c]
        self._m[r][c] = x
        i = r + 1
        while i < len(self._t):
            j = c + 1
            while j < len(self._t[0]):
                self._t[i][j] += change
                j += j & -j
            i += i & -i

    def _corner(self, r, c):                    # sum of the first r rows and c columns
        s, i = 0, r
        while i:
            j = c
            while j:
                s += self._t[i][j]
                j &= j - 1
            i &= i - 1
        return s

    def region(self, r1, c1, r2, c2):
        f = self._corner
        return f(r2 + 1, c2 + 1) - f(r1, c2 + 1) - f(r2 + 1, c1) + f(r1, c1)`,
    ops: '[[([[-3, -5], [3, 0], [0, -5]],), (\'update\', 0, 1, -2), (\'region\', 1, 0, 2, 1), (\'update\', 0, 0, 3), (\'update\', 2, 1, 5), (\'update\', 0, 0, -4), (\'update\', 1, 1, -2), (\'update\', 1, 0, 0), (\'region\', 1, 0, 1, 1), (\'update\', 1, 0, 5), (\'update\', 2, 0, -3), (\'region\', 0, 0, 1, 1), (\'region\', 2, 0, 2, 1)]]', gen: '(lambda r, k: [([[R.randint(-5, 5) for _ in range(k)] for _ in range(r)],)] + [R.choice([("region", *(lambda a, b: (a[0], b[0], a[1], b[1]))(sorted([R.randrange(r), R.randrange(r)]), sorted([R.randrange(k), R.randrange(k)]))), ("update", R.randrange(r), R.randrange(k), R.randint(-5, 5))]) for _ in range(12)])(R.randint(1, 5), R.randint(1, 5))' }),

  h('Practice: counting with a Fenwick tree', 'Practice: Fenwick tree se ginna'),
  fn({ en: 'Return for each element how many elements **to its left** are smaller. O(n log n) with coordinate compression.', hi: 'Har element ke liye return karo ki uske **baayen** kitne elements chhote hain. Coordinate compression ke saath O(n log n).', sig: 'count_smaller_left(a)', one: true,
    sol: c`def count_smaller_left(a):
    rank = {x: i for i, x in enumerate(sorted(set(a)), 1)}
    t, out = [0] * (len(rank) + 1), []
    for x in a:
        i, s = rank[x] - 1, 0                  # how many smaller values were seen?
        while i:
            s += t[i]
            i &= i - 1
        out.append(s)
        i = rank[x]                            # now x itself is seen
        while i < len(t):
            t[i] += 1
            i += i & -i
    return out`, ref: c`def count_smaller_left(a):
    return [sum(y < x for y in a[:i]) for i, x in enumerate(a)]`, gen: LIST(), big: '[(i * 7919) % 10007 for i in range(20000)]', limit: 4, ex: ['count_smaller_left([5, 2, 8, 2, 6]) == [0, 0, 2, 0, 3]'] }),
  prog({ en: '**Stream of commands.** Read q, then q commands: `add x` puts x (0 … 10⁵) into a bag, `del x` removes one x (it is there), `rank x` prints how many numbers in the bag are smaller than x, `kth k` prints the k-th smallest (k from 1, it exists). All O(log).', hi: '**Commands ki stream.** q padho, phir q commands: `add x` x (0 … 10⁵) bag mein daalta hai, `del x` ek x hatata hai (hota hai), `rank x` print karta hai bag mein x se chhote kitne hain, `kth k` k-va sabse chhota (k 1 se, hota hai). Sab O(log).',
    sol: c`SIZE = 1 << 17
t = [0] * (SIZE + 1)

def change(x, by):
    i = x + 1
    while i <= SIZE:
        t[i] += by
        i += i & -i

for _ in range(int(input())):
    command, x = input().split()
    x = int(x)
    if command == "add":
        change(x, 1)
    elif command == "del":
        change(x, -1)
    elif command == "rank":
        i, s = x, 0
        while i:
            s += t[i]
            i &= i - 1
        print(s)
    else:
        place, step = 0, SIZE                 # go down: the largest prefix with fewer than k numbers
        while step:
            if place + step <= SIZE and t[place + step] < x:
                place += step
                x -= t[place]
            step //= 2
        print(place)                          # the element behind this prefix`, inputs: ['7\nadd 5\nadd 9\nadd 5\nkth 2\nkth 3\nrank 9\nrank 5'], gen: '(lambda s: f"{len(s)}\\n" + "\\n".join(s))((lambda bag: [(lambda r: (lambda x: (bag.append(x), f"add {x}")[1])(R.randint(0, 30)) if r < 0.45 or not bag else (lambda x: f"del {x}")(bag.pop(R.randrange(len(bag)))) if r < 0.6 else f"rank {R.randint(0, 31)}" if r < 0.8 else f"kth {R.randint(1, len(bag))}")(R.random()) for _ in range(R.randint(2, 16))])([]))' }),
  fn({ en: 'The list P = [1, 2, …, m]. For each query x: note the index of x in P, then move x to the front. Return the noted indices. m up to 10⁵: put P into the right half of a long Fenwick tree and use a new free place on the left for each move.', hi: 'List P = [1, 2, …, m]. Har query x: P mein x ka index likho, phir x ko aage le jao. Likhe indices return karo. m 10⁵ tak: P ko lambe Fenwick tree ke daayen hisse mein rakho aur har move ke liye baayen nayi khaali jagah lo.', sig: 'move_front_queries(queries, m)',
    sol: c`def move_front_queries(queries, m):
    q = len(queries)
    size = q + m
    t = [0] * (size + 1)

    def change(i, by):
        while i <= size:
            t[i] += by
            i += i & -i

    place = {}
    for x in range(1, m + 1):
        place[x] = q + x
        change(q + x, 1)
    out, free = [], q                          # places 1 … q are free at first
    for x in queries:
        i, before = place[x] - 1, 0
        while i:
            before += t[i]
            i &= i - 1
        out.append(before)
        change(place[x], -1)
        place[x] = free
        change(free, 1)
        free -= 1
    return out`, ref: c`def move_front_queries(queries, m):
    p, out = list(range(1, m + 1)), []
    for x in queries:
        out.append(p.index(x))
        p.remove(x)
        p.insert(0, x)
    return out`, gen: '(lambda m: ([R.randint(1, m) for _ in range(R.randint(1, 8))], m))(R.randint(1, 8))', big: '([(i * 7919) % 20000 + 1 for i in range(8000)], 20000)', limit: 4, ex: ['move_front_queries([4, 4, 2, 2, 4, 3, 4], 4) == [3, 0, 2, 0, 1, 3, 1]', 'move_front_queries([1, 2, 2, 2], 2) == [0, 1, 0, 0]'] }),
  fn({ en: '`num` is a string of digits. With at most k exchanges of **neighbouring** digits make the smallest possible string (leading zeros allowed). Greedy: always bring the smallest digit that is near enough to the front; a Fenwick tree tells how many digits before it have already been taken.', hi: '`num` digits ki string hai. Zyada se zyada k **padosi** digits ke exchanges se sabse chhoti string banao (aage zeros chalenge). Greedy: hamesha sabse chhota digit jo kaafi paas ho aage lao; Fenwick tree batata hai uske pehle ke kitne digits nikal chuke hain.', sig: 'smallest_with_swaps(num, k)',
    sol: c`from collections import deque

def smallest_with_swaps(num, k):
    n = len(num)
    places = {d: deque() for d in "0123456789"}
    for i, d in enumerate(num):
        places[d].append(i)
    t = [0] * (n + 1)                          # 1 = this digit has been taken
    out = []
    for _ in range(n):
        for d in "0123456789":
            if not places[d]:
                continue
            i = places[d][0]
            j, gone = i, 0
            while j:
                gone += t[j]
                j &= j - 1
            if i - gone <= k:                  # so many digits still stand before it
                k -= i - gone
                places[d].popleft()
                out.append(d)
                j = i + 1
                while j <= n:
                    t[j] += 1
                    j += j & -j
                break
    return "".join(out)`, ref: c`def smallest_with_swaps(num, k):
    s, out = list(num), []
    while s:
        w = s[:k + 1]
        i = w.index(min(w))
        out.append(s.pop(i))
        k -= i
    return "".join(out)`, gen: '(rand_str(R, R.randint(1, 9), "0123456789"), R.randint(0, 12))', ex: ['smallest_with_swaps(\'140706670\', 11) == \'000147667\'', 'smallest_with_swaps(\'958463825\', 10) == \'249586385\''] }),

  h('Practice: ranges that never change', 'Practice: ranges jo kabhi nahi badalti'),
  fn({ en: 'Return the number of contiguous subarrays whose **maximum minus minimum** is at most `d`. Count them with a sparse table and, for each left end, a binary search for the farthest right end.', hi: 'Un contiguous subarrays ki ginti return karo jinka **max minus min** zyada se zyada `d` ho. Sparse table se gino, aur har baayen sire ke liye sabse door ka daayan sira binary search se.', sig: 'calm_subarrays(a, d)',
    sol: c`def calm_subarrays(a, d):
    n = len(a)
    low, high, width = [a[:]], [a[:]], 1
    while 2 * width <= n:
        x, y = low[-1], high[-1]
        low.append([min(x[i], x[i + width]) for i in range(n - 2 * width + 1)])
        high.append([max(y[i], y[i + width]) for i in range(n - 2 * width + 1)])
        width *= 2

    def spread(l, r):
        k = (r - l + 1).bit_length() - 1
        j = r - (1 << k) + 1
        return max(high[k][l], high[k][j]) - min(low[k][l], low[k][j])

    count = 0
    for l in range(n):
        lo, hi = l, n                      # first r that is too wild
        while lo < hi:
            mid = (lo + hi) // 2
            if spread(l, mid) <= d:
                lo = mid + 1
            else:
                hi = mid
        count += lo - l
    return count`, ref: c`def calm_subarrays(a, d):
    return sum(max(a[i:j]) - min(a[i:j]) <= d for i in range(len(a)) for j in range(i + 1, len(a) + 1))`, gen: `(${LIST()}, R.randint(0, 12))`, ex: ['calm_subarrays([1, 3, 2, 8], 2) == 7'] }),
  fn({ en: 'Return the length of the longest contiguous subarray whose **gcd is greater than 1** (0 if none). gcd allows overlapping, so a sparse table works.', hi: 'Us sabse lambe contiguous subarray ki length return karo jiska **gcd 1 se bada** ho (na ho to 0). gcd mein overlap chalta hai, to sparse table kaam karta hai.', sig: 'longest_common_divisor_run(a)', one: true,
    sol: c`from math import gcd

def longest_common_divisor_run(a):
    n, table, width = len(a), [a[:]], 1
    while 2 * width <= n:
        x = table[-1]
        table.append([gcd(x[i], x[i + width]) for i in range(n - 2 * width + 1)])
        width *= 2
    best = left = 0
    for right in range(n):
        while left <= right:
            k = (right - left + 1).bit_length() - 1
            if gcd(table[k][left], table[k][right - (1 << k) + 1]) > 1:
                break
            left += 1
        best = max(best, right - left + 1)
    return best`, ref: c`def longest_common_divisor_run(a):
    from math import gcd
    from functools import reduce
    return max((j - i for i in range(len(a)) for j in range(i + 1, len(a) + 1) if reduce(gcd, a[i:j]) > 1), default=0)`, gen: 'rand_list(R, R.randint(1, 10), 1, 24)', ex: ['longest_common_divisor_run([7, 6, 9, 12, 5]) == 3', 'longest_common_divisor_run([1, 1]) == 0'] }),
  fn({ en: 'f(l, r) = bitwise AND of a[l..r]. Return the smallest `|f(l, r) − target|`. For a fixed r there are only few different values f(l, r) (each step to the left can only clear bits): carry the set along.', hi: 'f(l, r) = a[l..r] ka bitwise AND. Sabse chhota `|f(l, r) − target|` return karo. Pakke r ke liye f(l, r) ki kuch hi alag values hoti hain (baayen har kadam sirf bits mita sakta hai): set saath le chalo.', sig: 'closest_and(a, target)',
    sol: c`def closest_and(a, target):
    best, ends = float("inf"), set()
    for x in a:
        ends = {x} | {y & x for y in ends}          # values of all subarrays that end here: at most ~30
        best = min(best, min(abs(v - target) for v in ends))
    return best`, ref: c`def closest_and(a, target):
    from functools import reduce
    return min(abs(reduce(lambda x, y: x & y, a[i:j]) - target) for i in range(len(a)) for j in range(i + 1, len(a) + 1))`, gen: '(rand_list(R, R.randint(1, 9), 1, 63), R.randint(0, 63))', ex: ['closest_and([21, 51, 14, 46, 37, 38, 38, 30, 63], 61) == 2', 'closest_and([22, 13, 22, 38, 47], 58) == 11'] }),
  prog({ en: '**Smallest in a range.** Read n and q, the n numbers, then q lines `l r` (from 1). Print the minimum of each range.', hi: '**Range ka sabse chhota.** n aur q, n numbers, phir q lines `l r` (1 se) padho. Har range ka minimum print karo.',
    sol: c`n, q = map(int, input().split())
table, width = [list(map(int, input().split()))], 1
while 2 * width <= n:
    last = table[-1]
    table.append([min(last[i], last[i + width]) for i in range(n - 2 * width + 1)])
    width *= 2
for _ in range(q):
    l, r = map(int, input().split())
    k = (r - l + 1).bit_length() - 1
    print(min(table[k][l - 1], table[k][r - (1 << k)]))`, inputs: ['6 3\n7 3 9 4 6 5\n1 3\n3 5\n4 4'], gen: '(lambda n, q: f"{n} {q}\\n" + " ".join(str(R.randint(1, 50)) for _ in range(n)) + "\\n" + "\\n".join("{} {}".format(*sorted([R.randint(1, n), R.randint(1, n)])) for _ in range(q)))(R.randint(1, 9), R.randint(1, 5))' }),
);
