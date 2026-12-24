// DSA › Range queries › 2. Segment trees. Original lesson for CodeSeekho.
import { c, p, h, tip, warn, ex, quiz, mcq, fn, cls, prog, lesson } from '../kit.js';

export default lesson('segment-trees', 'Segment trees: one structure for all range questions', 'Segment trees: range ke saare sawaalon ka ek structure',
  p(`Think of a knockout tournament. 8 players play in pairs, the winners again, until the final. If you ask "who is the best among players 0 … 7?", the answer is at the top. If **one** player suddenly becomes stronger, only **his** matches on the way to the final must be played again: 3 of 7.

A **segment tree** is such a tournament for a list. The leaves are the elements; every inner node stores the result (sum, minimum, maximum, …) of the segment below it.

\`\`\`
                 [0..7] 31
            ┌───────┴────────┐
        [0..3] 9         [4..7] 22
        ┌──┴──┐           ┌──┴──┐
     [0..1]4 [2..3]5  [4..5]14 [6..7]8
      3   1   4   1    5   9    2   6
\`\`\`

- **Change** an element: repair the nodes above it: log₂ n steps.
- **Question** [l..r]: put it together from few complete nodes. [1..6] = [1] + [2..3] + [4..5] + [6]: at most 2 nodes on each level, so O(log n).`,
    `Knockout tournament socho. 8 khiladi jodon mein khelte hain, jeetne wale phir, final tak. Poocho "khiladi 0 … 7 mein best kaun?", jawab sabse upar hai. **Ek** khiladi achanak mazboot ho jaye to sirf final tak ke **uske** matches dobara: 7 mein se 3.

**Segment tree** list ke liye aisa hi tournament hai. Leaves = elements; har andar wala node apne neeche ke segment ka result (jod, min, max, …) rakhta hai.

\`\`\`
                 [0..7] 31
            ┌───────┴────────┐
        [0..3] 9         [4..7] 22
        ┌──┴──┐           ┌──┴──┐
     [0..1]4 [2..3]5  [4..5]14 [6..7]8
      3   1   4   1    5   9    2   6
\`\`\`

- Element **badla**: uske upar ke nodes theek karo: log₂ n kadam.
- **Sawaal** [l..r]: kuch poore nodes se jodo. [1..6] = [1] + [2..3] + [4..5] + [6]: har level par zyada se zyada 2 nodes, to O(log n).`),
  h('The short version', 'Chhota version'),
  ex('A segment tree in a list, without recursion', 'List mein segment tree, bina recursion', c`class SegTree:
    def __init__(self, a, join, neutral):
        self.n, self.join, self.neutral = len(a), join, neutral
        self.t = [neutral] * self.n + a[:]                # leaves at the places n .. 2n-1
        for i in range(self.n - 1, 0, -1):
            self.t[i] = join(self.t[2 * i], self.t[2 * i + 1])

    def change(self, i, x):
        i += self.n
        self.t[i] = x
        while i > 1:
            i //= 2                                       # go up to the parent and compute it again
            self.t[i] = self.join(self.t[2 * i], self.t[2 * i + 1])

    def query(self, l, r):                                # both ends included
        left, right = self.neutral, self.neutral
        l, r = l + self.n, r + self.n + 1
        while l < r:
            if l & 1:                                     # l is a right child: take it alone
                left = self.join(left, self.t[l])
                l += 1
            if r & 1:                                     # the node before r is a left child: take it
                r -= 1
                right = self.join(self.t[r], right)
            l, r = l // 2, r // 2
        return self.join(left, right)

a = [3, 1, 4, 1, 5, 9, 2, 6]
sums = SegTree(a, lambda x, y: x + y, 0)
best = SegTree(a, max, float("-inf"))
print("tree of sums:", sums.t[1:8])
print("sum 1..6:", sums.query(1, 6), "  max 1..4:", best.query(1, 4))
best.change(2, 20)
print("max 1..4 after a[2] = 20:", best.query(1, 4))`,
    `- The children of node i are 2i and 2i + 1, exactly as in a heap. The leaves are the places n … 2n − 1.
- The structure only needs to know **how to join two results** and a **neutral element** (0 for sums, −∞ for max, +∞ for min, 0 for gcd, "" for joining strings).
- \`left\` and \`right\` are kept apart, so that the order stays right. That matters if a join b isn't the same as b join a.`,
    `- Node i ke children 2i aur 2i + 1, bilkul heap jaisa. Leaves jagah n … 2n − 1 par.
- Structure ko bas ye pata hona chahiye ki **do results kaise jodein** aur **neutral element** kya hai (jod ke liye 0, max ke liye −∞, min ke liye +∞, gcd ke liye 0, strings jodne ke liye "").
- \`left\` aur \`right\` alag rakhe jaate hain taaki kram sahi rahe. Ye tab zaroori hai jab a join b aur b join a same na hon.`),
  h('What may a node store?', 'Node kya rakh sakta hai?'),
  p(`Everything that can be **computed from the two halves**. That is the creative part. Example: the largest sum of a contiguous subarray. From the maxima of the two halves alone you can't compute it, because the best subarray may cross the middle. So store four numbers: total sum, best sum that begins at the left edge, best sum that ends at the right edge, best sum anywhere. Then

- best = max(left.best, right.best, left.end + right.begin)
- begin = max(left.begin, left.total + right.begin), and so on.

If you are stuck: ask "what must I additionally know about both halves so that I can join them?"`,
    `Wo sab jo **do aadhon se nikala ja sake**. Yahi creative hissa hai. Example: contiguous subarray ka sabse bada jod. Do aadhon ke max se akele nahi nikal sakta, kyunki best subarray beech paar kar sakta hai. To chaar numbers rakho: kul jod, baayen kinare se shuru hone wala best, daayen kinare par khatam hone wala best, kahin bhi best. Phir

- best = max(left.best, right.best, left.end + right.begin)
- begin = max(left.begin, left.total + right.begin), aur aise hi.

Atak jao to poochho: "dono aadhon ke baare mein aur kya pata hona chahiye taaki jod sakoon?"`),
  h('Changing whole ranges: be lazy', 'Poori range badalna: lazy bano'),
  ex('Lazy propagation', 'Lazy propagation', c`class LazyMax:                                    # add x to a range, maximum of a range
    def __init__(self, n):
        self.n = n
        self.best = [0] * (4 * n)
        self.note = [0] * (4 * n)                # "everything below me still has to get this much"

    def add(self, l, r, x, node=1, a=0, b=None):
        if b is None:
            b = self.n - 1
        if r < a or b < l:
            return
        if l <= a and b <= r:                    # the node is completely inside: only write a note
            self.best[node] += x
            self.note[node] += x
            return
        m = (a + b) // 2
        self.add(l, r, x, 2 * node, a, m)
        self.add(l, r, x, 2 * node + 1, m + 1, b)
        self.best[node] = max(self.best[2 * node], self.best[2 * node + 1]) + self.note[node]

    def max(self, l, r, node=1, a=0, b=None):
        if b is None:
            b = self.n - 1
        if r < a or b < l:
            return float("-inf")
        if l <= a and b <= r:
            return self.best[node]
        m = (a + b) // 2
        return max(self.max(l, r, 2 * node, a, m), self.max(l, r, 2 * node + 1, m + 1, b)) + self.note[node]

t = LazyMax(8)
t.add(0, 5, 3)
t.add(4, 7, 2)
print("max 0..7:", t.max(0, 7), "  max 0..3:", t.max(0, 3), "  max 6..7:", t.max(6, 7))
print("notes at the first nodes:", t.note[1:8])`,
    `- To raise 100 000 elements by 3 you don't touch them. You write a **note** at a few big nodes: "all below me + 3".
- A question collects the notes on its way down (here simply by adding \`note[node]\` on the way back).
- For operations such as "set the range to x" the note must be **pushed down** to the children before you go below the node. Same idea, a little more care.`,
    `- 1,00,000 elements mein 3 jodne ke liye unhe chhoote nahi. Kuch bade nodes par **note** likhte ho: "mere neeche sab + 3".
- Sawaal neeche jaate hue notes jodta hai (yahan wapasi mein \`note[node]\` jodkar).
- "Range ko x par set karo" jaise operations mein node ke neeche jaane se pehle note ko children tak **push down** karna padta hai. Wahi idea, thoda aur dhyaan.`),
  tip(`**Searching in the tree.** "First place from l on with a value ≥ x": start at the top of a max tree; if the left half contains a value ≥ x go left, otherwise right. O(log n) without a binary search around it.`,
    `**Tree mein khojna.** "l se aage pehli jagah jahan value ≥ x": max tree ke upar se shuru; baayen aadhe mein ≥ x value ho to baayen, warna daayen. Bina alag binary search ke O(log n).`),
  warn(`Don't take a segment tree if nothing changes (prefix sums or sparse table are simpler), or for plain sums with single changes (Fenwick: ten lines). The segment tree is the big tool for the rest.`,
    `Segment tree mat lo agar kuch badalta nahi (prefix sums ya sparse table aasaan), ya akele badlaav wale simple jod ke liye (Fenwick: das lines). Segment tree baaki sab ke liye bada tool hai.`),

  quiz(
    mcq('A segment tree over 1024 elements. How many inner nodes are computed again if one element changes?', '1024 elements ka segment tree. Ek element badle to kitne andar ke nodes dobara nikalte hain?', ['10', '1023', '512', '1'], 0, 'One per level: log₂ 1024.', 'Har level par ek: log₂ 1024.'),
    mcq('What is the neutral element for the minimum?', 'Minimum ka neutral element kya hai?', ['+∞', '0', '−∞', '1'], 0, 'min(x, +∞) = x.', 'min(x, +∞) = x.'),
    mcq('A node stores (minimum, how often it occurs). Left (2, 3), right (2, 1). The parent?', 'Node (minimum, kitni baar) rakhta hai. Baayan (2, 3), daayan (2, 1). Parent?', ['(2, 4)', '(2, 3)', '(4, 4)', '(2, 1)'], 0, 'Equal minima: add the counts.', 'Barabar min: ginti jodo.'),
    mcq('Lazy propagation makes "add x to a range" cost…', 'Lazy propagation se "range mein x jodo" ka kharcha…', ['O(log n)', 'O(n)', 'O(1)', 'O(√n)'], 0, 'Only O(log n) nodes get a note.', 'Sirf O(log n) nodes ko note milta hai.'),
  ),

  h('Practice: the tree itself', 'Practice: tree khud'),
  fn({ en: 'Return the list `t` of length 2n of a **maximum** segment tree: t[n … 2n−1] = the elements, t[i] = max(t[2i], t[2i+1]) for 0 < i < n, t[0] = 0.', hi: '**Maximum** segment tree ki 2n lambi list `t` return karo: t[n … 2n−1] = elements, 0 < i < n ke liye t[i] = max(t[2i], t[2i+1]), t[0] = 0.', sig: 'max_tree_list(a)', one: true,
    sol: c`def max_tree_list(a):
    n = len(a)
    t = [0] * n + a[:]
    for i in range(n - 1, 0, -1):
        t[i] = max(t[2 * i], t[2 * i + 1])
    return t`, gen: 'rand_list(R, R.randint(1, 10), 1, 30)', ex: ['max_tree_list([3, 1, 4, 1]) == [0, 4, 3, 4, 3, 1, 4, 1]'] }),
  cls({ name: 'MinCount', en: '`MinCount(a)`; `change(i, x)`; `query(l, r)` → `(minimum of a[l..r], how often it occurs there)`. All O(log n).', hi: '`MinCount(a)`; `change(i, x)`; `query(l, r)` → `(a[l..r] ka minimum, wahan kitni baar)`. Sab O(log n).',
    starter: c`class MinCount:
    def __init__(self, a):
        pass

    def change(self, i, x):
        pass

    def query(self, l, r):
        pass
`,
    sol: c`class MinCount:
    def __init__(self, a):
        self._n = n = len(a)
        self._t = [None] * n + [(x, 1) for x in a]
        for i in range(n - 1, 0, -1):
            self._t[i] = self._join(self._t[2 * i], self._t[2 * i + 1])

    @staticmethod
    def _join(x, y):
        if x is None or (y is not None and y[0] < x[0]):
            return y
        if y is None or x[0] < y[0]:
            return x
        return x[0], x[1] + y[1]

    def change(self, i, x):
        i += self._n
        self._t[i] = (x, 1)
        while i > 1:
            i //= 2
            self._t[i] = self._join(self._t[2 * i], self._t[2 * i + 1])

    def query(self, l, r):
        out, l, r = None, l + self._n, r + self._n + 1
        while l < r:
            if l & 1:
                out = self._join(out, self._t[l])
                l += 1
            if r & 1:
                r -= 1
                out = self._join(out, self._t[r])
            l, r = l // 2, r // 2
        return out`,
    ops: '[[([3, 4, 3, 5, 2],), ("query", 0, 2), ("change", 1, 2), ("query", 0, 3), ("query", 0, 4)]]', gen: '(lambda n: [(rand_list(R, n, 1, 4),)] + [R.choice([("query", *sorted([R.randrange(n), R.randrange(n)])), ("change", R.randrange(n), R.randint(1, 5))]) for _ in range(14)])(R.randint(1, 10))' }),
  cls({ name: 'FirstAtLeast', en: '`FirstAtLeast(a)`; `change(i, x)`; `find(l, x)` → smallest index i ≥ l with a[i] ≥ x, or -1. O(log n) by going down in a max tree.', hi: '`FirstAtLeast(a)`; `change(i, x)`; `find(l, x)` → sabse chhota index i ≥ l jahan a[i] ≥ x, ya -1. Max tree mein neeche jaakar O(log n).',
    starter: c`class FirstAtLeast:
    def __init__(self, a):
        pass

    def change(self, i, x):
        pass

    def find(self, l, x):
        pass
`,
    sol: c`class FirstAtLeast:
    def __init__(self, a):
        self._size = 1
        while self._size < len(a):
            self._size *= 2                       # a power of two: the leaves stand in the right order
        self._t = [float("-inf")] * (2 * self._size)
        self._t[self._size:self._size + len(a)] = a
        for i in range(self._size - 1, 0, -1):
            self._t[i] = max(self._t[2 * i], self._t[2 * i + 1])

    def change(self, i, x):
        i += self._size
        self._t[i] = x
        while i > 1:
            i //= 2
            self._t[i] = max(self._t[2 * i], self._t[2 * i + 1])

    def find(self, l, x):
        i = l + self._size
        while self._t[i] < x:                     # go up / right until a node contains such a value
            while i & 1:                          # right child: the next segment belongs to an uncle
                i //= 2
            if i == 0:
                return -1
            i += 1
        while i < self._size:                     # and down again, as far left as possible
            i *= 2
            if self._t[i] < x:
                i += 1
        return i - self._size`,
    ops: '[[([2, 7, 1, 8, 3],), ("find", 0, 5), ("find", 2, 5), ("find", 4, 5), ("change", 4, 9), ("find", 4, 5), ("find", 0, 10)]]', gen: '(lambda n: [(rand_list(R, n, 1, 20),)] + [R.choice([("find", R.randrange(n), R.randint(1, 22)), ("find", R.randrange(n), R.randint(1, 22)), ("change", R.randrange(n), R.randint(1, 20))]) for _ in range(16)])(R.randint(1, 12))' }),
  cls({ name: 'BestSubarray', en: '`BestSubarray(a)`; `change(i, x)`; `query(l, r)` → largest sum of a **non-empty** contiguous part of a[l..r]. Each node stores (total, best begin, best end, best).', hi: '`BestSubarray(a)`; `change(i, x)`; `query(l, r)` → a[l..r] ke **non-empty** contiguous hisse ka sabse bada jod. Har node (kul, best shuruaat, best ant, best) rakhta hai.',
    starter: c`class BestSubarray:
    def __init__(self, a):
        pass

    def change(self, i, x):
        pass

    def query(self, l, r):
        pass
`,
    sol: c`class BestSubarray:
    def __init__(self, a):
        self._n = n = len(a)
        self._t = [None] * n + [(x, x, x, x) for x in a]
        for i in range(n - 1, 0, -1):
            self._t[i] = self._join(self._t[2 * i], self._t[2 * i + 1])

    @staticmethod
    def _join(x, y):
        if x is None or y is None:
            return x or y
        return (x[0] + y[0], max(x[1], x[0] + y[1]), max(y[2], y[0] + x[2]), max(x[3], y[3], x[2] + y[1]))

    def change(self, i, x):
        i += self._n
        self._t[i] = (x, x, x, x)
        while i > 1:
            i //= 2
            self._t[i] = self._join(self._t[2 * i], self._t[2 * i + 1])

    def query(self, l, r):
        left = right = None                       # the order of the parts matters
        l, r = l + self._n, r + self._n + 1
        while l < r:
            if l & 1:
                left = self._join(left, self._t[l])
                l += 1
            if r & 1:
                r -= 1
                right = self._join(self._t[r], right)
            l, r = l // 2, r // 2
        return self._join(left, right)[3]`,
    ops: '[[([2, -5, 3, 4, -1],), ("query", 0, 4), ("query", 0, 1), ("change", 1, 1), ("query", 0, 4), ("query", 4, 4)]]', gen: '(lambda n: [(rand_list(R, n, -9, 9),)] + [R.choice([("query", *sorted([R.randrange(n), R.randrange(n)])), ("change", R.randrange(n), R.randint(-9, 9))]) for _ in range(14)])(R.randint(1, 10))' }),
  prog({ en: '**OR, then XOR.** Read n and m and 2ⁿ numbers. Neighbours are joined by OR, then neighbours of the result by XOR, then OR, … until one number is left. Then m commands `p b`: set a_p = b (p from 1, permanently) and print the final number.', hi: '**OR, phir XOR.** n aur m aur 2ⁿ numbers padho. Padosi OR se judte hain, phir result ke padosi XOR se, phir OR, … jab tak ek number bache. Phir m commands `p b`: a_p = b set karo (p 1 se, hamesha ke liye) aur aakhri number print karo.',
    sol: c`n, m = map(int, input().split())
size = 1 << n
t = [0] * size + list(map(int, input().split()))

def compute(i):
    height = n + 1 - i.bit_length()             # 1 directly above the leaves
    return t[2 * i] | t[2 * i + 1] if height % 2 else t[2 * i] ^ t[2 * i + 1]

for i in range(size - 1, 0, -1):
    t[i] = compute(i)
for _ in range(m):
    place, b = map(int, input().split())
    i = place - 1 + size
    t[i] = b
    while i > 1:
        i //= 2
        t[i] = compute(i)
    print(t[1])`, inputs: ['2 3\n2 5 4 1\n2 7\n3 0\n1 1'], gen: '(lambda n, m: f"{n} {m}\\n" + " ".join(str(R.randint(0, 15)) for _ in range(1 << n)) + "\\n" + "\\n".join(f"{R.randint(1, 1 << n)} {R.randint(0, 15)}" for _ in range(m)))(R.randint(1, 4), R.randint(1, 5))' }),

  h('Practice: whole ranges change', 'Practice: poori range badalti hai'),
  cls({ name: 'RangeAddMax', en: '`RangeAddMax(a)`; `add(l, r, x)` adds x to a[l..r]; `max(l, r)`. Both O(log n) with lazy notes.', hi: '`RangeAddMax(a)`; `add(l, r, x)` a[l..r] mein x jodta hai; `max(l, r)`. Dono lazy notes se O(log n).',
    starter: c`class RangeAddMax:
    def __init__(self, a):
        pass

    def add(self, l, r, x):
        pass

    def max(self, l, r):
        pass
`,
    sol: c`class RangeAddMax:
    def __init__(self, a):
        self._n = len(a)
        self._best, self._note = [0] * (4 * len(a)), [0] * (4 * len(a))
        self._build(a, 1, 0, len(a) - 1)

    def _build(self, a, node, lo, hi):
        if lo == hi:
            self._best[node] = a[lo]
            return
        mid = (lo + hi) // 2
        self._build(a, 2 * node, lo, mid)
        self._build(a, 2 * node + 1, mid + 1, hi)
        self._best[node] = max(self._best[2 * node], self._best[2 * node + 1])

    def add(self, l, r, x):
        def go(node, lo, hi):
            if r < lo or hi < l:
                return
            if l <= lo and hi <= r:
                self._best[node] += x
                self._note[node] += x
                return
            mid = (lo + hi) // 2
            go(2 * node, lo, mid)
            go(2 * node + 1, mid + 1, hi)
            self._best[node] = max(self._best[2 * node], self._best[2 * node + 1]) + self._note[node]

        go(1, 0, self._n - 1)

    def max(self, l, r):
        def go(node, lo, hi):
            if r < lo or hi < l:
                return float("-inf")
            if l <= lo and hi <= r:
                return self._best[node]
            mid = (lo + hi) // 2
            return max(go(2 * node, lo, mid), go(2 * node + 1, mid + 1, hi)) + self._note[node]

        return go(1, 0, self._n - 1)`,
    ops: '[[([1, 5, 2, 4],), ("max", 0, 3), ("add", 2, 3, 4), ("max", 0, 2), ("max", 2, 2), ("add", 0, 3, -5), ("max", 0, 3)]]', gen: '(lambda n: [(rand_list(R, n, -9, 9),)] + [R.choice([("max", *sorted([R.randrange(n), R.randrange(n)])), ("add", *sorted([R.randrange(n), R.randrange(n)]), R.randint(-5, 5))]) for _ in range(14)])(R.randint(1, 10))' }),
  cls({ name: 'RangeSetSum', en: '`RangeSetSum(a)`; `fill(l, r, x)` sets a[l..r] to x; `total(l, r)`. O(log n) each: before you go below a node, push its note down to the children.', hi: '`RangeSetSum(a)`; `fill(l, r, x)` a[l..r] ko x karta hai; `total(l, r)`. Har ek O(log n): node ke neeche jaane se pehle uska note children tak push down karo.',
    starter: c`class RangeSetSum:
    def __init__(self, a):
        pass

    def fill(self, l, r, x):
        pass

    def total(self, l, r):
        pass
`,
    sol: c`class RangeSetSum:
    def __init__(self, a):
        self._n = len(a)
        self._sum, self._note = [0] * (4 * len(a)), [None] * (4 * len(a))
        for i, x in enumerate(a):
            self.fill(i, i, x)

    def _set(self, node, count, x):
        self._sum[node] = count * x
        self._note[node] = x

    def _push(self, node, lo, mid, hi):
        if self._note[node] is not None:
            self._set(2 * node, mid - lo + 1, self._note[node])
            self._set(2 * node + 1, hi - mid, self._note[node])
            self._note[node] = None

    def fill(self, l, r, x):
        def go(node, lo, hi):
            if r < lo or hi < l:
                return
            if l <= lo and hi <= r:
                self._set(node, hi - lo + 1, x)
                return
            mid = (lo + hi) // 2
            self._push(node, lo, mid, hi)
            go(2 * node, lo, mid)
            go(2 * node + 1, mid + 1, hi)
            self._sum[node] = self._sum[2 * node] + self._sum[2 * node + 1]

        go(1, 0, self._n - 1)

    def total(self, l, r):
        def go(node, lo, hi):
            if r < lo or hi < l:
                return 0
            if l <= lo and hi <= r:
                return self._sum[node]
            mid = (lo + hi) // 2
            self._push(node, lo, mid, hi)
            return go(2 * node, lo, mid) + go(2 * node + 1, mid + 1, hi)

        return go(1, 0, self._n - 1)`,
    ops: '[[([1, 2, 3, 4, 5],), ("total", 0, 4), ("fill", 1, 3, 10), ("total", 0, 2), ("fill", 2, 4, 0), ("total", 0, 4), ("total", 1, 1)]]', gen: '(lambda n: [(rand_list(R, n, -9, 9),)] + [R.choice([("total", *sorted([R.randrange(n), R.randrange(n)])), ("fill", *sorted([R.randrange(n), R.randrange(n)]), R.randint(-5, 5))]) for _ in range(14)])(R.randint(1, 10))' }),
  fn({ en: '`nums1` consists of 0/1. Queries: `[1, l, r]` flips nums1[l..r] (0 ↔ 1); `[2, p, 0]`: nums2[i] += nums1[i] · p for all i; `[3, 0, 0]`: report the sum of nums2. Return the reported sums. (Only the **number of ones** matters: a segment tree with flip notes, or in Python one big integer!)', hi: '`nums1` mein 0/1. Queries: `[1, l, r]` nums1[l..r] flip (0 ↔ 1); `[2, p, 0]`: sab i ke liye nums2[i] += nums1[i] · p; `[3, 0, 0]`: nums2 ka jod batao. Bataye jod return karo. (Sirf **ones ki ginti** maayne rakhti hai: flip notes wala segment tree, ya Python mein ek bada integer!)', sig: 'flip_and_add(nums1, nums2, queries)',
    sol: c`def flip_and_add(nums1, nums2, queries):
    bits = int("".join(map(str, reversed(nums1))), 2)      # bit i = nums1[i]
    total, out = sum(nums2), []
    for kind, x, y in queries:
        if kind == 1:
            bits ^= (1 << y + 1) - (1 << x)                # ones at the places x … y
        elif kind == 2:
            total += x * bits.bit_count()
        else:
            out.append(total)
    return out`, ref: c`def flip_and_add(nums1, nums2, queries):
    a, b, out = nums1[:], nums2[:], []
    for k, x, y in queries:
        if k == 1:
            for i in range(x, y + 1):
                a[i] ^= 1
        elif k == 2:
            b = [q + p * x for q, p in zip(b, a)]
        else:
            out.append(sum(b))
    return out`, gen: '(lambda n: ([R.randint(0, 1) for _ in range(n)], rand_list(R, n, 0, 9), [R.choice([[1, *sorted([R.randrange(n), R.randrange(n)])], [2, R.randint(0, 5), 0], [3, 0, 0]]) for _ in range(R.randint(1, 9))]))(R.randint(1, 8))', ex: ['flip_and_add([1, 1], [8, 7], [[3, 0, 0], [3, 0, 0]]) == [15, 15]', 'flip_and_add([1], [3], [[3, 0, 0]]) == [3]'] }),
  fn({ en: 'Squares `[left, side]` fall one after another onto the x-axis or onto squares lying there (touching only at the edges doesn\'t count) and stick. Return after each square the height of the highest stack. (Compress the coordinates.)', hi: 'Squares `[left, side]` ek ke baad ek x-axis ya wahan pade squares par girte aur chipak jaate hain (sirf kinaare se chhoona nahi gina jaata). Har square ke baad sabse oonche dher ki height return karo. (Coordinates compress karo.)', sig: 'stack_heights(squares)', one: true,
    sol: c`from bisect import bisect_left

def stack_heights(squares):
    xs = sorted({x for l, s in squares for x in (l, l + s)})
    height = [0] * len(xs)                        # height[i]: over the strip xs[i] … xs[i + 1]
    out, best = [], 0
    for l, s in squares:
        a, b = bisect_left(xs, l), bisect_left(xs, l + s)
        top = max(height[a:b]) + s                # a tree with "max" and "fill" makes this O(log n)
        height[a:b] = [top] * (b - a)
        best = max(best, top)
        out.append(best)
    return out`, ref: c`def stack_heights(squares):
    h, out = {}, []
    for l, s in squares:
        t = max(h.get(x, 0) for x in range(l, l + s)) + s
        for x in range(l, l + s):
            h[x] = t
        out.append(max(h.values()))
    return out`, gen: '[[R.randint(1, 12), R.randint(1, 6)] for _ in range(R.randint(1, 8))]', ex: ['stack_heights([[10, 2], [1, 3], [12, 1], [7, 4]]) == [2, 3, 3, 6]', 'stack_heights([[10, 5], [10, 4]]) == [5, 9]'] }),
  cls({ name: 'PaintedWall', en: 'A long wall 0 … 50 000. `paint(l, r)` paints the piece from l to r (l < r) and returns how many **new** units were painted (already painted ones are skipped). Jump over painted pieces with union-find or a tree.', hi: 'Lambi deewar 0 … 50,000. `paint(l, r)` l se r (l < r) tak ka hissa rangta hai aur return karta hai kitni **nayi** units rangi (pehle se rangi chhodo). Rangi hui jagah ko union-find ya tree se koodo.',
    starter: c`class PaintedWall:
    def __init__(self):
        pass

    def paint(self, l, r):
        pass
`,
    sol: c`class PaintedWall:
    def __init__(self):
        self._next = {}                       # next[x]: from x on, the first unit that may be free

    def _free(self, x):
        root = x
        while self._next.get(root, root) != root:
            root = self._next[root]
        while x != root:
            self._next[x], x = root, self._next[x]
        return root

    def paint(self, l, r):
        new, x = 0, self._free(l)
        while x < r:
            self._next[x] = x + 1
            new += 1
            x = self._free(x)
        return new`,
    ops: '[[(), (\'paint\', 6, 7), (\'paint\', 13, 20), (\'paint\', 7, 13), (\'paint\', 14, 19), (\'paint\', 9, 13), (\'paint\', 17, 22), (\'paint\', 12, 16), (\'paint\', 11, 20), (\'paint\', 2, 7), (\'paint\', 19, 25), (\'paint\', 0, 5), (\'paint\', 18, 20)]]', gen: '[()] + [("paint", *(lambda l: (l, l + R.randint(1, 9)))(R.randint(0, 20))) for _ in range(12)]' }),
  fn({ en: 'Rectangles `[x1, y1, x2, y2]` may overlap. Return the area covered by at least one of them, modulo 10⁹ + 7. Sweep from left to right; between two x-values the covered length of the y-axis is constant.', hi: 'Rectangles `[x1, y1, x2, y2]` overlap ho sakte hain. Kam se kam ek se dhaka area modulo 10⁹ + 7 return karo. Baayen se daayen sweep; do x-values ke beech y-axis ki dhaki lambai same rehti hai.', sig: 'covered_area(rects)', one: true,
    sol: c`def covered_area(rects):
    ys = sorted({y for r in rects for y in (r[1], r[3])})
    index = {y: i for i, y in enumerate(ys)}
    events = sorted([(x1, 1, y1, y2) for x1, y1, x2, y2 in rects] + [(x2, -1, y1, y2) for x1, y1, x2, y2 in rects])
    count = [0] * len(ys)                    # how many open rectangles cover the strip ys[i] … ys[i + 1]
    area, covered, last = 0, 0, events[0][0]
    for x, by, y1, y2 in events:
        area += covered * (x - last)
        last = x
        for i in range(index[y1], index[y2]):
            before = count[i] > 0
            count[i] += by
            covered += ((count[i] > 0) - before) * (ys[i + 1] - ys[i])
    return area % (10 ** 9 + 7)`, ref: c`def covered_area(rects):
    return len({(x, y) for a, b, p, q in rects for x in range(a, p) for y in range(b, q)}) % (10 ** 9 + 7)`, gen: '[(lambda x, y: [x, y, x + R.randint(1, 6), y + R.randint(1, 6)])(R.randint(0, 8), R.randint(0, 8)) for _ in range(R.randint(1, 6))]', ex: ['covered_area([[1, 8, 4, 11], [7, 5, 8, 6], [4, 7, 9, 12]]) == 35', 'covered_area([[5, 1, 9, 7], [0, 5, 4, 9]]) == 40'] }),

  h('Practice: problems that need a tree', 'Practice: problems jinhe tree chahiye'),
  fn({ en: 'Fruits go from left to right into baskets: each kind i takes the **leftmost** free basket with capacity ≥ fruits[i] (one kind per basket). Return the number of kinds without a basket. n up to 10⁵.', hi: 'Fruits baayen se daayen baskets mein jaate hain: har kind i **sabse baayi** khaali basket leta hai jiski capacity ≥ fruits[i] (ek basket mein ek kind). Bina basket wale kinds ki ginti return karo. n 10⁵ tak.', sig: 'kinds_left_over(fruits, baskets)',
    sol: c`def kinds_left_over(fruits, baskets):
    size = 1
    while size < len(baskets):
        size *= 2
    t = [0] * size + baskets + [0] * (size - len(baskets))
    for i in range(size - 1, 0, -1):
        t[i] = max(t[2 * i], t[2 * i + 1])
    left = 0
    for x in fruits:
        if t[1] < x:
            left += 1
            continue
        i = 1
        while i < size:                         # down to the leftmost basket that is large enough
            i *= 2
            if t[i] < x:
                i += 1
        t[i] = 0
        while i > 1:
            i //= 2
            t[i] = max(t[2 * i], t[2 * i + 1])
    return left`, ref: c`def kinds_left_over(fruits, baskets):
    b, left = baskets[:], 0
    for x in fruits:
        i = next((i for i, y in enumerate(b) if y >= x), None)
        if i is None:
            left += 1
        else:
            b[i] = 0
    return left`, gen: '(lambda n: (rand_list(R, n, 1, 12), rand_list(R, n, 1, 12)))(R.randint(1, 10))', big: '([20001 - i for i in range(1, 20001)], list(range(1, 20001)))', limit: 5, ex: ['kinds_left_over([12, 5, 1, 7, 3, 1, 1], [1, 5, 6, 3, 5, 5, 5]) == 2', 'kinds_left_over([1, 9, 4, 7], [3, 9, 2, 8]) == 1'] }),
  fn({ en: 'Return the length of the longest strictly increasing subsequence in which neighbours differ by **at most k**. (Max tree over the values: best length that ends with value v.)', hi: 'Us sabse lambi strictly increasing subsequence ki length return karo jisme padosi **zyada se zyada k** alag hon. (Values par max tree: value v par khatam hone wali best length.)', sig: 'lis_with_gap(a, k)',
    sol: c`def lis_with_gap(a, k):
    n = max(a) + 1
    t = [0] * (2 * n)
    for x in a:
        l, r, best = max(0, x - k) + n, x + n, 0          # values x - k … x - 1
        while l < r:
            if l & 1:
                best = max(best, t[l])
                l += 1
            if r & 1:
                r -= 1
                best = max(best, t[r])
            l, r = l // 2, r // 2
        i = x + n
        while i and t[i] < best + 1:
            t[i] = best + 1
            i //= 2
    return t[1]`, ref: c`def lis_with_gap(a, k):
    d = []
    for i, x in enumerate(a):
        d.append(1 + max((d[j] for j in range(i) if 0 < x - a[j] <= k), default=0))
    return max(d)`, gen: '(rand_list(R, R.randint(1, 12), 1, 20), R.randint(1, 8))', ex: ['lis_with_gap([10, 9, 19, 8, 19, 1, 4, 11, 1, 11, 4, 10], 7) == 3', 'lis_with_gap([9, 16, 7, 16, 18, 17], 6) == 2'] }),
  cls({ name: 'MajorityChecker', en: '`MajorityChecker(a)`; `query(l, r, k)` → the value that occurs at least k times in a[l..r], or -1 (2k > r − l + 1 always holds, so there is at most one). Node: Boyer–Moore candidate; then count with position lists.', hi: '`MajorityChecker(a)`; `query(l, r, k)` → a[l..r] mein kam se kam k baar aane wali value, ya -1 (2k > r − l + 1 hamesha, to zyada se zyada ek). Node: Boyer–Moore candidate; phir position lists se gino.',
    starter: c`class MajorityChecker:
    def __init__(self, a):
        pass

    def query(self, l, r, k):
        pass
`,
    sol: c`from bisect import bisect_left, bisect_right

class MajorityChecker:
    def __init__(self, a):
        self._n = n = len(a)
        self._places = {}
        for i, x in enumerate(a):
            self._places.setdefault(x, []).append(i)
        self._t = [(0, 0)] * n + [(x, 1) for x in a]
        for i in range(n - 1, 0, -1):
            self._t[i] = self._join(self._t[2 * i], self._t[2 * i + 1])

    @staticmethod
    def _join(x, y):                              # different candidates cancel each other
        if x[0] == y[0]:
            return x[0], x[1] + y[1]
        return (x[0], x[1] - y[1]) if x[1] >= y[1] else (y[0], y[1] - x[1])

    def query(self, l, r, k):
        best, i, j = (0, 0), l + self._n, r + self._n + 1
        while i < j:
            if i & 1:
                best = self._join(best, self._t[i])
                i += 1
            if j & 1:
                j -= 1
                best = self._join(best, self._t[j])
            i, j = i // 2, j // 2
        places = self._places.get(best[0], [])
        return best[0] if bisect_right(places, r) - bisect_left(places, l) >= k else -1`,
    ops: '[[([3, 1, 3, 1, 2],), (\'query\', 1, 4, 3), (\'query\', 1, 1, 1), (\'query\', 2, 4, 2), (\'query\', 1, 4, 3), (\'query\', 2, 4, 2), (\'query\', 4, 4, 1), (\'query\', 3, 4, 2), (\'query\', 0, 2, 2), (\'query\', 0, 1, 2), (\'query\', 0, 0, 1), (\'query\', 0, 4, 3), (\'query\', 3, 4, 2)]]', gen: '(lambda n: [(rand_list(R, n, 1, 3),)] + [(lambda l, r: ("query", l, r, (r - l + 1) // 2 + 1))(*sorted([R.randrange(n), R.randrange(n)])) for _ in range(12)])(R.randint(1, 12))' }),
  fn({ en: 'Query i sets the letter at place `places[i]` to `letters[i]` (permanently). Return after each query the length of the longest run of equal letters. Each node stores: best run, run at the left edge, run at the right edge.', hi: 'Query i jagah `places[i]` ka letter `letters[i]` karti hai (hamesha ke liye). Har query ke baad same letters ki sabse lambi run ki length return karo. Har node: best run, baayen kinare ki run, daayen kinare ki run.', sig: 'runs_after_changes(s, letters, places)',
    sol: c`def runs_after_changes(s, letters, places):
    s, size = list(s), 1
    while size < len(s):
        size *= 2
    s += [None] * (size - len(s))                   # filler
    t = [None] * (2 * size)

    def leaf(i):
        k = int(s[i] is not None)
        t[size + i] = (k, k, k, 1)                  # best, left, right, length of the segment

    def join(i, mid):
        a, b = t[2 * i], t[2 * i + 1]
        together = s[mid] is not None and s[mid] == s[mid + 1]
        best = max(a[0], b[0], (a[2] + b[1]) * together)
        left = a[1] + b[1] * (together and a[1] == a[3])
        right = b[2] + a[2] * (together and b[2] == b[3])
        t[i] = (best, left, right, a[3] + b[3])

    def middle(i):                                  # last index of the left half of node i
        width = size >> i.bit_length() - 1
        return (i << size.bit_length() - i.bit_length()) - size + width // 2 - 1

    for i in range(size):
        leaf(i)
    for i in range(size - 1, 0, -1):
        join(i, middle(i))
    out = []
    for ch, at in zip(letters, places):
        s[at] = ch
        leaf(at)
        i = (size + at) // 2
        while i:
            join(i, middle(i))
            i //= 2
        out.append(t[1][0])
    return out`, ref: c`def runs_after_changes(s, letters, places):
    from itertools import groupby
    s, out = list(s), []
    for ch, i in zip(letters, places):
        s[i] = ch
        out.append(max(len(list(g)) for _, g in groupby(s)))
    return out`, gen: '(lambda n, q: (rand_str(R, n, "ab"), rand_str(R, q, "ab"), [R.randrange(n) for _ in range(q)]))(R.randint(1, 10), R.randint(1, 8))', ex: ['runs_after_changes(\'abaababaab\', \'bbab\', [4, 1, 0, 7]) == [2, 2, 2, 2]', 'runs_after_changes(\'aabb\', \'ba\', [3, 0]) == [2, 2]'] }),
  fn({ en: 'Each query `[i, x]` sets nums[i] = x (permanently). Return the sum over all queries of the largest sum of a subsequence (maybe empty) without neighbouring elements. Node: four values, "is the first / last element allowed?".', hi: 'Har query `[i, x]` nums[i] = x karti hai (hamesha). Saari queries par, bina padosi elements wali subsequence (khaali bhi) ke sabse bade jod ka jod return karo. Node: chaar values, "pehla / aakhri element allowed hai?".', sig: 'skip_neighbours(nums, queries)',
    sol: c`def skip_neighbours(nums, queries):
    size = 1
    while size < len(nums):
        size *= 2
    empty = (0, 0, 0, 0)
    t = [empty] * (2 * size)                 # (free first, free last): 00, 01, 10, 11; 0 = must not be used

    def leaf(i, x):
        t[size + i] = (0, 0, 0, max(0, x))

    def join(i):
        a, b = t[2 * i], t[2 * i + 1]
        t[i] = tuple(max(a[2 * f] + b[2 + e], a[2 * f + 1] + b[e]) for f in (0, 1) for e in (0, 1))

    for i, x in enumerate(nums):
        leaf(i, x)
    for i in range(size - 1, 0, -1):
        join(i)
    total = 0
    for i, x in queries:
        leaf(i, x)
        i = (i + size) // 2
        while i:
            join(i)
            i //= 2
        total += t[1][3]
    return total % (10 ** 9 + 7)`, ref: c`def skip_neighbours(nums, queries):
    a, total = nums[:], 0
    for i, x in queries:
        a[i] = x
        use, skip = 0, 0
        for y in a:
            use, skip = skip + y, max(use, skip)
        total += max(use, skip)
    return total % (10 ** 9 + 7)`, gen: '(lambda n: (rand_list(R, n, -9, 9), [[R.randrange(n), R.randint(-9, 9)] for _ in range(R.randint(1, 6))]))(R.randint(1, 9))', ex: ['skip_neighbours([4, 8, 8], [[2, 3], [2, -5], [1, 5], [2, 4]]) == 29', 'skip_neighbours([2, 7], [[0, 2], [0, 0]]) == 14'] }),
  fn({ en: 'A *peak* is an inner element larger than both neighbours. Queries: `[1, l, r]` → number of peaks of the subarray a[l..r] (its ends are no peaks); `[2, i, x]` sets a[i] = x. Return the answers. Fenwick tree over 0/1; a change touches at most three peaks.', hi: '*Peak* = andar ka element jo dono padosiyon se bada ho. Queries: `[1, l, r]` → subarray a[l..r] ke peaks ki ginti (uske sire peak nahi); `[2, i, x]` a[i] = x. Jawab return karo. 0/1 par Fenwick tree; ek badlaav zyada se zyada teen peaks chhoota hai.', sig: 'peak_queries(a, queries)',
    sol: c`def peak_queries(a, queries):
    a, n = a[:], len(a)
    t, peak = [0] * (n + 1), [0] * n

    def refresh(i):
        if 0 < i < n - 1:
            now = int(a[i - 1] < a[i] > a[i + 1])
            change = now - peak[i]
            if change:
                peak[i] = now
                j = i + 1
                while j <= n:
                    t[j] += change
                    j += j & -j

    def first(i):
        s = 0
        while i:
            s += t[i]
            i &= i - 1
        return s

    for i in range(n):
        refresh(i)
    out = []
    for kind, x, y in queries:
        if kind == 1:
            out.append(first(y) - first(x + 1) if y - x > 1 else 0)
        else:
            a[x] = y
            for i in (x - 1, x, x + 1):
                refresh(i)
    return out`, ref: c`def peak_queries(a, queries):
    a, out = a[:], []
    for k, x, y in queries:
        if k == 1:
            out.append(sum(a[i - 1] < a[i] > a[i + 1] for i in range(x + 1, y)))
        else:
            a[x] = y
    return out`, gen: '(lambda n: (rand_list(R, n, 1, 6), [R.choice([[1, *sorted([R.randrange(n), R.randrange(n)])], [2, R.randrange(n), R.randint(1, 7)]]) for _ in range(R.randint(1, 9))]))(R.randint(3, 10))', ex: ['peak_queries([6, 2, 4, 5, 2, 6, 5, 4, 5, 6], [[1, 3, 5]]) == [0]', 'peak_queries([5, 4, 2, 2], [[2, 1, 1]]) == []'] }),
  fn({ en: 'Points (a[i], b[i]). For each query `[x, y]` return the largest a[i] + b[i] with a[i] ≥ x and b[i] ≥ y, or -1. Sort points and queries by the first coordinate (descending); keep the best sum for each b in a tree.', hi: 'Points (a[i], b[i]). Har query `[x, y]` ke liye a[i] ≥ x aur b[i] ≥ y wala sabse bada a[i] + b[i] ya -1 return karo. Points aur queries pehle coordinate se ghatte kram mein sort karo; har b ka best sum tree mein rakho.', sig: 'best_sum_above(a, b, queries)',
    sol: c`from bisect import bisect_left

def best_sum_above(a, b, queries):
    ys = sorted(set(b))
    m = len(ys)
    t = [-1] * (m + 1)                          # Fenwick tree for "best of all b >= y", counted from the top
    points = sorted(zip(a, b), reverse=True)
    out, i = [-1] * len(queries), 0
    for q in sorted(range(len(queries)), key=lambda q: -queries[q][0]):
        x, y = queries[q]
        while i < len(points) and points[i][0] >= x:
            s = sum(points[i])
            j = m - bisect_left(ys, points[i][1])
            while j <= m:
                t[j] = max(t[j], s)
                j += j & -j
            i += 1
        j = m - bisect_left(ys, y)
        while j:
            out[q] = max(out[q], t[j])
            j &= j - 1
    return out`, ref: c`def best_sum_above(a, b, queries):
    return [max((p + q for p, q in zip(a, b) if p >= x and q >= y), default=-1) for x, y in queries]`, gen: '(lambda n: (rand_list(R, n, 1, 12), rand_list(R, n, 1, 12), [[R.randint(1, 13), R.randint(1, 13)] for _ in range(5)]))(R.randint(1, 9))', ex: ['best_sum_above([4], [3], [[3, 1], [2, 6], [10, 5], [8, 3], [5, 6]]) == [7, -1, -1, -1, -1]', 'best_sum_above([4], [9], [[8, 3], [8, 2], [1, 4], [9, 8], [1, 5]]) == [-1, -1, 13, -1, 13]'] }),
  fn({ en: 'An endless line from 0 on. `[1, x]`: build a wall at x (none there yet). `[2, x, size]`: is there a free place for a block of length `size` inside [0, x] (it may touch walls)? Return the answers. Idea: sorted walls; for each wall the gap **before** it; maximum over the gaps up to x plus the last piece.', hi: '0 se shuru ant-heen line. `[1, x]`: x par deewar (pehle se nahi). `[2, x, size]`: kya [0, x] mein `size` lambe block ki khaali jagah hai (deewar chhoo sakta hai)? Jawab return karo. Idea: sorted deewarein; har deewar ke liye **pehle** ka gap; x tak ke gaps ka max + aakhri tukda.', sig: 'place_blocks(queries)', one: true,
    sol: c`from bisect import bisect_left

def place_blocks(queries):
    n = max(q[1] for q in queries) + 1
    t = [0] * (2 * n)                          # max tree: t[n + w] = gap directly before wall w

    def put(i, x):
        i += n
        t[i] = x
        while i > 1:
            i //= 2
            t[i] = max(t[2 * i], t[2 * i + 1])

    walls, out = [0], []
    for q in queries:
        i = bisect_left(walls, q[1])
        if q[0] == 1:
            put(q[1], q[1] - walls[i - 1])
            if i < len(walls):
                put(walls[i], walls[i] - q[1])   # the gap of the next wall gets smaller
            walls.insert(i, q[1])
        else:
            x, size = q[1], q[2]
            if i == len(walls) or walls[i] > x:
                i -= 1                           # last wall <= x
            best, l, r = x - walls[i], n, n + walls[i] + 1
            while l < r:
                if l & 1:
                    best = max(best, t[l])
                    l += 1
                if r & 1:
                    r -= 1
                    best = max(best, t[r])
                l, r = l // 2, r // 2
            out.append(best >= size)
    return out`, ref: c`def place_blocks(queries):
    w, out = {0}, []
    for q in queries:
        if q[0] == 1:
            w.add(q[1])
        else:
            pts = sorted(v for v in w if v <= q[1]) + [q[1]]
            out.append(any(b - a >= q[2] for a, b in zip(pts, pts[1:])))
    return out`, gen: '(lambda ws: [([1, ws.pop()] if ws and R.random() < 0.5 else (lambda x: [2, x, R.randint(1, x)])(R.randint(1, 25))) for _ in range(R.randint(1, 10))])(R.sample(range(1, 25), 10))', ex: ['place_blocks([[2, 16, 14], [2, 11, 4], [1, 10]]) == [True, True]', 'place_blocks([[1, 2], [2, 15, 8]]) == [True]'] }),
  fn({ en: '**How many different values in the range?** All questions `[l, r]` are known beforehand. Sort them by r; walk through the list and keep in a Fenwick tree a 1 only at the **last** place of each value so far. Return the answers in the given order.', hi: '**Range mein kitni alag values?** Saare sawaal `[l, r]` pehle se pata hain. r se sort karo; list par chalo aur Fenwick tree mein ab tak ki har value ki sirf **aakhri** jagah par 1 rakho. Jawab diye kram mein return karo.', sig: 'distinct_in_ranges(a, questions)',
    sol: c`def distinct_in_ranges(a, questions):
    n = len(a)
    t, last = [0] * (n + 1), {}

    def change(i, by):
        i += 1
        while i <= n:
            t[i] += by
            i += i & -i

    def first(i):
        s = 0
        while i:
            s += t[i]
            i &= i - 1
        return s

    out, r = [0] * len(questions), -1
    for q in sorted(range(len(questions)), key=lambda q: questions[q][1]):
        while r < questions[q][1]:
            r += 1
            if a[r] in last:
                change(last[a[r]], -1)
            last[a[r]] = r
            change(r, 1)
        out[q] = first(r + 1) - first(questions[q][0])
    return out`, ref: c`def distinct_in_ranges(a, questions):
    return [len(set(a[l:r + 1])) for l, r in questions]`, gen: '(lambda n: (rand_list(R, n, 1, 5), [sorted([R.randrange(n), R.randrange(n)]) for _ in range(5)]))(R.randint(1, 12))', ex: ['distinct_in_ranges([1, 2, 1, 3, 2], [[0, 4], [0, 2], [2, 3]]) == [3, 2, 2]'] }),
  prog({ en: '**Brackets in ranges.** Read a string of `(` and `)`, then m, then m lines `l r` (from 1). For each print the length of the longest correct bracket **subsequence** of s[l..r]. Node: (matched pairs, open left over, closed left over).', hi: '**Range mein brackets.** `(` aur `)` ki string, phir m, phir m lines `l r` (1 se) padho. Har ek ke liye s[l..r] ki sabse lambi sahi bracket **subsequence** ki length print karo. Node: (jude pairs, bache open, bache close).',
    sol: c`s = input().strip()
n = len(s)
t = [(0, 0, 0)] * n + [(0, int(ch == "("), int(ch == ")")) for ch in s]

def join(x, y):
    new = min(x[1], y[2])                       # open ones on the left meet closed ones on the right
    return x[0] + y[0] + new, x[1] + y[1] - new, x[2] + y[2] - new

for i in range(n - 1, 0, -1):
    t[i] = join(t[2 * i], t[2 * i + 1])
for _ in range(int(input())):
    l, r = map(int, input().split())
    l, r = l - 1 + n, r + n
    left = right = (0, 0, 0)
    while l < r:
        if l & 1:
            left = join(left, t[l])
            l += 1
        if r & 1:
            r -= 1
            right = join(t[r], right)
        l, r = l // 2, r // 2
    print(2 * join(left, right)[0])`, inputs: ['(()))(()\n3\n1 4\n3 7\n1 8'], gen: '(lambda s, m: s + f"\\n{m}\\n" + "\\n".join("{} {}".format(*sorted([R.randint(1, len(s)), R.randint(1, len(s))])) for _ in range(m)))(rand_str(R, R.randint(1, 12), "()"), R.randint(1, 5))' }),
  cls({ name: 'Fancy', en: '`append(x)`; `add_all(d)` and `mult_all(m)` change **all** present elements; `get(i)` → element i modulo 10⁹ + 7, or -1. O(1) each: keep one common formula value = mul · stored + plus; when appending, store the number that gives x (division modulo a prime = multiplication by the inverse).', hi: '`append(x)`; `add_all(d)` aur `mult_all(m)` **saare** maujood elements badalte hain; `get(i)` → element i modulo 10⁹ + 7, ya -1. Har ek O(1): ek common formula rakho value = mul · stored + plus; append karte waqt wo number rakho jo x de (prime modulo mein division = inverse se multiply).',
    starter: c`class Fancy:
    MOD = 10 ** 9 + 7

    def __init__(self):
        pass

    def append(self, x):
        pass

    def add_all(self, d):
        pass

    def mult_all(self, m):
        pass

    def get(self, i):
        pass
`,
    sol: c`class Fancy:
    MOD = 10 ** 9 + 7

    def __init__(self):
        self._stored, self._mul, self._plus = [], 1, 0

    def append(self, x):
        inverse = pow(self._mul, -1, self.MOD)
        self._stored.append((x - self._plus) * inverse % self.MOD)

    def add_all(self, d):
        self._plus = (self._plus + d) % self.MOD

    def mult_all(self, m):
        self._mul = self._mul * m % self.MOD
        self._plus = self._plus * m % self.MOD

    def get(self, i):
        if i >= len(self._stored):
            return -1
        return (self._mul * self._stored[i] + self._plus) % self.MOD`, ref: c`class Fancy:
    MOD = 10 ** 9 + 7
    def __init__(self):
        self.a = []
    def append(self, x):
        self.a.append(x)
    def add_all(self, d):
        self.a = [x + d for x in self.a]
    def mult_all(self, m):
        self.a = [x * m for x in self.a]
    def get(self, i):
        return self.a[i] % self.MOD if i < len(self.a) else -1`,
    ops: '[[(), (\'get\', 6), (\'mult_all\', 90), (\'get\', 0), (\'mult_all\', 91), (\'get\', 5), (\'append\', 75), (\'get\', 5), (\'get\', 0), (\'append\', 60), (\'append\', 9), (\'get\', 2), (\'mult_all\', 65), (\'append\', 94), (\'append\', 94), (\'get\', 3), (\'mult_all\', 84), (\'mult_all\', 93), (\'get\', 2), (\'append\', 5), (\'get\', 4), (\'append\', 90), (\'append\', 46), (\'add_all\', 25), (\'append\', 93)]]', gen: '[()] + [R.choice([("append", R.randint(1, 100)), ("append", R.randint(1, 100)), ("add_all", R.randint(1, 100)), ("mult_all", R.randint(1, 100)), ("get", R.randint(0, 6)), ("get", R.randint(0, 6))]) for _ in range(24)]' }),
);
