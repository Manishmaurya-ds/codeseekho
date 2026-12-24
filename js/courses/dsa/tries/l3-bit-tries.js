// DSA › Tries and text indexes › 3. Bit tries and XOR. Original lesson for CodeSeekho.
import { c, p, h, tip, warn, ex, quiz, mcq, fn, cls, lesson } from '../kit.js';

export default lesson('bit-tries', 'Bit tries: the best XOR partner', 'Bit tries: sabse achha XOR partner',
  p(`Numbers are words, too: words over the alphabet {0, 1}. If we write every number with the same number of bits (say 5: 9 = \`01001\`, 22 = \`10110\`), we can put them into a trie with at most two children per node.

What for? For questions with **XOR** (\`^\`). Remember: a bit of \`a ^ b\` is 1 exactly where a and b **differ**. So the partner of x that gives the largest XOR is the number that differs from x **as early as possible** (the front bits are worth the most: one front bit is worth more than all bits behind it together).

In a bit trie this is a simple walk from the top: at each level take the child with the **opposite** bit if it exists, otherwise the same bit. With b bits: b steps, no matter how many numbers are stored.`,
    `Numbers bhi shabd hain: alphabet {0, 1} ke shabd. Har number ko barabar bits mein likho (maan lo 5: 9 = \`01001\`, 22 = \`10110\`), to unhe aise trie mein daal sakte hain jisme har node ke zyada se zyada do children hon.

Kis kaam ka? **XOR** (\`^\`) wale sawaalon ke liye. Yaad rahe: \`a ^ b\` ka bit 1 wahi hota hai jahan a aur b **alag** hain. To x ka wo partner jo sabse bada XOR de, wo number hai jo x se **jitna jaldi ho sake** alag ho (aage ke bits sabse keemti: ek aage ka bit uske peeche ke sab bits ke jod se zyada).

Bit trie mein ye upar se ek seedhi walk hai: har level par **ulta** bit wala child lo agar ho, warna same bit. b bits ho to b kadam, chahe kitne bhi numbers rakhe hon.`),
  ex('Find the best partner, bit by bit', 'Best partner, ek-ek bit karke', c`BITS = 5

def add(root, x):
    node = root
    for b in range(BITS - 1, -1, -1):          # from the front bit to the last one
        node = node.setdefault(x >> b & 1, {})

def best_xor(root, x):
    node, result = root, 0
    for b in range(BITS - 1, -1, -1):
        bit = x >> b & 1
        want = 1 - bit                         # the opposite bit would be great
        if want in node:
            result |= 1 << b
            node = node[want]
            print(f"  bit {b}: x has {bit}, take {want}  -> result {result:05b}")
        else:
            node = node[bit]
            print(f"  bit {b}: x has {bit}, no {want} there -> result {result:05b}")
    return result

root = {}
numbers = [3, 10, 5, 25, 2]
for x in numbers:
    add(root, x)
print("x = 5 =", f"{5:05b}")
print(best_xor(root, 5), "check:", max(5 ^ y for y in numbers))`,
    `- Bit 4: x has 0, and the 1-child exists (because of 25 = 11001). We go there: 16 points are safe.
- After that only 25 is left on this way, so all further steps are forced. 5 ^ 25 = 28.
- Greedy is right here, because bit 4 alone (16) beats bits 3 … 0 together (15).`,
    `- Bit 4: x mein 0, aur 1-child hai (25 = 11001 ki wajah se). Wahan jao: 16 points pakke.
- Uske baad is raaste par sirf 25 bachta hai, to baaki kadam majboori ke. 5 ^ 25 = 28.
- Greedy yahan sahi hai, kyunki akela bit 4 (16) bits 3 … 0 ke jod (15) se bada hai.`),
  tip(`**Subarrays and XOR.** With prefix XORs \`P[i] = a[0] ^ … ^ a[i-1]\` the XOR of \`a[i:j]\` is \`P[j] ^ P[i]\`. So each question about XORs of subarrays becomes a question about **pairs** of numbers, and pairs are what the bit trie can do.`,
    `**Subarrays aur XOR.** Prefix XORs \`P[i] = a[0] ^ … ^ a[i-1]\` ke saath \`a[i:j]\` ka XOR \`P[j] ^ P[i]\` hai. To subarrays ke XOR ka har sawaal numbers ke **pairs** ka sawaal ban jaata hai, aur pairs hi bit trie ka kaam hain.`),
  p(`**Counting instead of maximising.** Put a counter into each node (how many numbers pass). "How many stored y have x ^ y < limit?" is again one walk, following the bits of \`limit\`:

- bit of limit is **1**: all y whose XOR bit is 0 here are certainly smaller → add the whole counter of that child; go on with XOR bit 1.
- bit of limit is **0**: the XOR bit must be 0, too → go on with that child.

**Deleting** is easy as well: walk down and decrease the counters. A child with counter 0 counts as not there.`,
    `**Maximum ke bajaye ginti.** Har node mein counter rakho (kitne numbers guzre). "Kitne rakhe y ke liye x ^ y < limit?" phir ek hi walk hai, \`limit\` ke bits ke saath:

- limit ka bit **1**: jin y ka XOR bit yahan 0 hai wo pakka chhote → us child ka poora counter jodo; XOR bit 1 ke saath aage badho.
- limit ka bit **0**: XOR bit bhi 0 hona chahiye → usi child mein jao.

**Delete** bhi aasaan: neeche chalo aur counters ghatao. Counter 0 wala child na hone ke barabar.`),
  warn(`All numbers must have the **same number of bits**, with zeros in front. Otherwise the front bits of different numbers don't lie on the same level, and the comparison is senseless.`,
    `Saare numbers ke **bits barabar** hone chahiye, aage zeros ke saath. Warna alag numbers ke aage ke bits ek level par nahi honge aur comparison bekaar.`),

  quiz(
    mcq('The numbers go up to 10⁹. How many levels does the bit trie need?', 'Numbers 10⁹ tak. Bit trie ko kitne levels chahiye?', ['30', '9', '64', '10'], 0, '2³⁰ = 1 073 741 824 is just above 10⁹.', '2³⁰ = 1,07,37,41,824, 10⁹ se thoda upar.'),
    mcq('Which partner of 12 = 1100 gives the largest XOR: 3 = 0011, 7 = 0111 or 15 = 1111?', '12 = 1100 ka kaunsa partner sabse bada XOR deta hai: 3 = 0011, 7 = 0111 ya 15 = 1111?', ['3', '7', '15'], 0, '3 differs in every bit: 1111 = 15.', '3 har bit mein alag: 1111 = 15.'),
    mcq('Best XOR of any pair among n numbers with b bits: how long with a trie?', 'n numbers (b bits) mein kisi bhi pair ka best XOR: trie se kitna?', ['O(n · b)', 'O(n²)', 'O(2ᵇ)', 'O(n log n · b²)'], 0, 'For each number one insertion and one walk.', 'Har number ke liye ek insert aur ek walk.'),
    mcq('What is the XOR of a[2:5], if the prefix XORs are P = [0, 4, 6, 7, 3, 9]?', 'Prefix XORs P = [0, 4, 6, 7, 3, 9] hon to a[2:5] ka XOR?', ['15', '9', '6', '3'], 0, 'P[5] ^ P[2] = 9 ^ 6 = 1001 ^ 0110 = 1111.', 'P[5] ^ P[2] = 9 ^ 6 = 1001 ^ 0110 = 1111.'),
  ),

  h('Practice', 'Practice'),
  cls({ name: 'XorBag', en: 'A bag of numbers 0 … 2³⁰ − 1 (repetitions allowed). `add(x)`; `remove(x)` → True/False; `best(x)` → largest `x ^ y` over all y in the bag (-1 if it is empty); `below(x, limit)` → how many y have `x ^ y < limit`. Every operation at most 30 steps.', hi: 'Numbers 0 … 2³⁰ − 1 ka bag (repeat allowed). `add(x)`; `remove(x)` → True/False; `best(x)` → bag ke saare y par sabse bada `x ^ y` (khaali ho to -1); `below(x, limit)` → kitne y ke liye `x ^ y < limit`. Har operation zyada se zyada 30 kadam.',
    starter: c`class XorBag:
    BITS = 30

    def __init__(self):
        self._root = [0, None, None]          # [how many numbers below, child 0, child 1]

    def add(self, x):
        pass

    def remove(self, x):
        pass

    def best(self, x):
        pass

    def below(self, x, limit):
        pass
`,
    sol: c`class XorBag:
    BITS = 30

    def __init__(self):
        self._root = [0, None, None]          # [how many numbers below, child 0, child 1]

    def _way(self, x):
        return [x >> b & 1 for b in range(self.BITS - 1, -1, -1)]

    def add(self, x):
        node = self._root
        node[0] += 1
        for bit in self._way(x):
            if node[bit + 1] is None:
                node[bit + 1] = [0, None, None]
            node = node[bit + 1]
            node[0] += 1

    def remove(self, x):
        nodes = [self._root]
        for bit in self._way(x):
            child = nodes[-1][bit + 1]
            if child is None or child[0] == 0:
                return False
            nodes.append(child)
        for node in nodes:
            node[0] -= 1
        return True

    def best(self, x):
        node, result = self._root, 0
        if node[0] == 0:
            return -1
        for bit in self._way(x):
            other = node[2 - bit]                       # child with the opposite bit
            good = other is not None and other[0] > 0
            node = other if good else node[bit + 1]
            result = result * 2 + good
        return result

    def below(self, x, limit):
        if limit >> self.BITS:
            return self._root[0]
        node, count = self._root, 0
        for bit, border in zip(self._way(x), self._way(limit)):
            if border and node[bit + 1] is not None:
                count += node[bit + 1][0]               # XOR bit 0 < 1: all of them are smaller
            node = node[(bit ^ border) + 1]
            if node is None:
                break
        return count`,
    ops: '[[(), ("best", 5), ("add", 3), ("add", 10), ("add", 25), ("best", 5), ("below", 5, 16), ("remove", 25), ("remove", 25), ("best", 5), ("below", 3, 1)]]', gen: '[()] + [R.choice([("add", R.randint(0, 9)), ("add", R.randint(0, 9)), ("remove", R.randint(0, 9)), ("best", R.randint(0, 20)), ("below", R.randint(0, 9), R.randint(0, 17))]) for _ in range(28)]' }),
  fn({ en: 'For each query `[x, m]` return the largest `x ^ y` with y in `nums` and **y ≤ m**, or -1. Hint in the box.', hi: 'Har query `[x, m]` ke liye `nums` ke **y ≤ m** par sabse bada `x ^ y`, ya -1, return karo. Hint box mein.', sig: 'xor_up_to(nums, queries)', hint: ['Answer the queries in the order of growing m, and add the numbers to the trie in growing order.', 'Queries ko badhte m ke kram mein answer karo, aur numbers trie mein badhte kram mein daalo.'],
    sol: c`def xor_up_to(nums, queries):
    nums = sorted(nums)
    trie, i, out = {}, 0, [-1] * len(queries)
    for q in sorted(range(len(queries)), key=lambda q: queries[q][1]):
        x, m = queries[q]
        while i < len(nums) and nums[i] <= m:           # now all allowed numbers are in
            node = trie
            for b in range(30, -1, -1):
                node = node.setdefault(nums[i] >> b & 1, {})
            i += 1
        if i:
            node, best = trie, 0
            for b in range(30, -1, -1):
                bit = x >> b & 1
                if 1 - bit in node:
                    best |= 1 << b
                    node = node[1 - bit]
                else:
                    node = node[bit]
            out[q] = best
    return out`, ref: c`def xor_up_to(nums, queries):
    return [max((x ^ y for y in nums if y <= m), default=-1) for x, m in queries]`, gen: '(rand_list(R, R.randint(1, 8), 0, 15), [[R.randint(0, 15), R.randint(0, 15)] for _ in range(5)])', ex: ['xor_up_to([5], [[5, 9], [7, 15], [9, 4], [5, 10], [7, 0]]) == [0, 2, -1, 0, -1]', 'xor_up_to([1], [[6, 1], [9, 15], [13, 0], [1, 4], [6, 12]]) == [7, 8, -1, 0, 7]'] }),
  fn({ en: 'Count the pairs i < j with `low ≤ nums[i] ^ nums[j] ≤ high`.', hi: 'Pairs i < j gino jinme `low ≤ nums[i] ^ nums[j] ≤ high`.', sig: 'xor_in_range(nums, low, high)',
    sol: c`def xor_in_range(nums, low, high):
    BITS = max(nums + [high + 1]).bit_length()

    def smaller(limit):                               # pairs with XOR < limit
        root, count = [0, None, None], 0
        for x in nums:
            node = root
            for b in range(BITS - 1, -1, -1):
                bit, border = x >> b & 1, limit >> b & 1
                if border and node[bit + 1]:
                    count += node[bit + 1][0]
                node = node[(bit ^ border) + 1]
                if node is None:
                    break
            node = root
            for b in range(BITS - 1, -1, -1):
                bit = x >> b & 1
                if node[bit + 1] is None:
                    node[bit + 1] = [0, None, None]
                node = node[bit + 1]
                node[0] += 1
        return count

    return smaller(high + 1) - smaller(low)`, ref: c`def xor_in_range(nums, low, high):
    return sum(low <= nums[i] ^ nums[j] <= high for j in range(len(nums)) for i in range(j))`, gen: '(lambda a, b: (rand_list(R, R.randint(1, 9), 0, 15), min(a, b), max(a, b)))(R.randint(0, 16), R.randint(0, 16))', ex: ['xor_in_range([8, 13, 0, 10, 13, 12, 13, 13, 13], 5, 9) == 12', 'xor_in_range([1, 1, 13, 4, 10], 11, 11) == 2'] }),
  fn({ en: 'A rooted tree is given by `parents` (-1 for the root); node v carries the number v. For a query `[v, x]` return the largest `x ^ u`, u on the way from v to the root (both included). Walk through the tree; the trie always holds exactly the numbers of the current way: add when entering, remove when leaving.', hi: 'Rooted tree `parents` se diya hai (root ke liye -1); node v ka number v hai. Query `[v, x]` ke liye v se root tak ke raaste ke u (dono shaamil) par sabse bada `x ^ u` return karo. Tree par chalo; trie mein hamesha bas abhi ke raaste ke numbers hon: ghuste waqt add, nikalte waqt remove.', sig: 'way_xor(parents, queries)',
    sol: c`def way_xor(parents, queries):
    n = len(parents)
    children, asked = [[] for _ in range(n)], [[] for _ in range(n)]
    root = -1
    for v, q in enumerate(parents):
        if q == -1:
            root = v
        else:
            children[q].append(v)
    BITS = max([n] + [x for _, x in queries]).bit_length()
    for i, (v, x) in enumerate(queries):
        asked[v].append((i, x))
    trie, out = [0, None, None], [0] * len(queries)

    def change(x, by):
        node = trie
        for b in range(BITS - 1, -1, -1):
            k = (x >> b & 1) + 1
            if node[k] is None:
                node[k] = [0, None, None]
            node = node[k]
            node[0] += by

    stack = [(root, True)]
    while stack:
        v, entering = stack.pop()
        if not entering:
            change(v, -1)
            continue
        change(v, 1)
        for i, x in asked[v]:
            node, best = trie, 0
            for b in range(BITS - 1, -1, -1):
                bit = x >> b & 1
                good = node[2 - bit] is not None and node[2 - bit][0] > 0
                node = node[2 - bit] if good else node[bit + 1]
                best = best * 2 + good
            out[i] = best
        stack.append((v, False))
        stack.extend((w, True) for w in children[v])
    return out`, ref: c`def way_xor(parents, queries):
    out = []
    for v, x in queries:
        best = 0
        while v != -1:
            best = max(best, x ^ v)
            v = parents[v]
        out.append(best)
    return out`, gen: '(lambda n: ([-1] + [R.randrange(i) for i in range(1, n)], [[R.randrange(n), R.randint(0, 15)] for _ in range(4)]))(R.randint(1, 10))', ex: ['way_xor([-1], [[0, 9], [0, 8], [0, 9], [0, 9]]) == [9, 8, 9, 9]', 'way_xor([-1], [[0, 8], [0, 0], [0, 9], [0, 7]]) == [8, 0, 9, 7]'] }),
  fn({ en: 'Return the largest XOR of a non-empty contiguous subarray in O(n · bits).', hi: 'Kisi non-empty contiguous subarray ka sabse bada XOR O(n · bits) mein return karo.', sig: 'best_subarray_xor(a)', one: true,
    sol: c`def best_subarray_xor(a):
    BITS = max(max(a).bit_length(), 1)
    trie, best, prefix = {}, 0, 0

    def add(x):
        node = trie
        for b in range(BITS - 1, -1, -1):
            node = node.setdefault(x >> b & 1, {})

    add(0)                                         # the empty prefix
    for x in a:
        prefix ^= x
        node, value = trie, 0
        for b in range(BITS - 1, -1, -1):
            bit = prefix >> b & 1
            good = 1 - bit in node
            node = node[1 - bit if good else bit]
            value = value * 2 + good
        best = max(best, value)
        add(prefix)
    return best`, ref: c`def best_subarray_xor(a):
    best = 0
    for i in range(len(a)):
        x = 0
        for v in a[i:]:
            x ^= v
            best = max(best, x)
    return best`, gen: 'rand_list(R, R.randint(1, 10), 0, 20)', big: 'rand_list(R, 8000, 0, 10**6)', limit: 5, ex: ['best_subarray_xor([8, 1, 2, 12]) == 15'] }),
  fn({ en: 'Count the contiguous subarrays with XOR **less than** `k`.', hi: 'Un contiguous subarrays ko gino jinka XOR `k` se **kam** hai.', sig: 'subarrays_xor_below(a, k)',
    sol: c`def subarrays_xor_below(a, k):
    BITS = max(a + [k]).bit_length()
    root = [0, None, None]
    count = prefix = 0

    def add(x):
        node = root
        for b in range(BITS - 1, -1, -1):
            i = (x >> b & 1) + 1
            if node[i] is None:
                node[i] = [0, None, None]
            node = node[i]
            node[0] += 1

    add(0)
    for x in a:
        prefix ^= x
        node = root
        for b in range(BITS - 1, -1, -1):
            bit, border = prefix >> b & 1, k >> b & 1
            if border and node[bit + 1]:
                count += node[bit + 1][0]
            node = node[(bit ^ border) + 1]
            if node is None:
                break
        add(prefix)
    return count`, ref: c`def subarrays_xor_below(a, k):
    n = 0
    for i in range(len(a)):
        x = 0
        for v in a[i:]:
            x ^= v
            n += x < k
    return n`, gen: '(rand_list(R, R.randint(1, 9), 0, 12), R.randint(1, 16))', ex: ['subarrays_xor_below([4, 1, 3, 2, 7], 3) == 5'] }),
  fn({ en: 'A pair (x, y), also x = y, is *strong* if `|x − y| ≤ min(x, y)`. Return the largest XOR of a strong pair. In sorted order the allowed partners of y form a sliding window: add on the right, remove on the left.', hi: 'Pair (x, y), x = y bhi, *strong* hai agar `|x − y| ≤ min(x, y)`. Strong pair ka sabse bada XOR return karo. Sorted kram mein y ke allowed partners sliding window banate hain: daayen jodo, baayen hatao.', sig: 'strong_pair_xor(nums)', one: true,
    sol: c`def strong_pair_xor(nums):
    a = sorted(nums)
    BITS = a[-1].bit_length()
    root = [0, None, None]

    def change(x, by):
        node = root
        for b in range(BITS - 1, -1, -1):
            i = (x >> b & 1) + 1
            if node[i] is None:
                node[i] = [0, None, None]
            node = node[i]
            node[0] += by

    best = left = 0
    for y in a:
        change(y, 1)
        while y > 2 * a[left]:                 # for x <= y the condition means y <= 2x
            change(a[left], -1)
            left += 1
        node, value = root, 0
        for b in range(BITS - 1, -1, -1):
            bit = y >> b & 1
            good = node[2 - bit] is not None and node[2 - bit][0] > 0
            node = node[2 - bit] if good else node[bit + 1]
            value = value * 2 + good
        best = max(best, value)
    return best`, ref: c`def strong_pair_xor(nums):
    return max(x ^ y for x in nums for y in nums if abs(x - y) <= min(x, y))`, gen: 'rand_list(R, R.randint(1, 9), 1, 40)', ex: ['strong_pair_xor([39, 22, 15, 23, 20, 30, 25, 17, 13]) == 62', 'strong_pair_xor([31, 31, 15, 20, 27, 20]) == 27'] }),
  fn({ en: 'Count the contiguous subarrays with XOR **at least** `k` (k ≥ 0). `a` has up to 5000 elements.', hi: 'Un contiguous subarrays ko gino jinka XOR **kam se kam** `k` hai (k ≥ 0). `a` mein 5000 elements tak.', sig: 'subarrays_xor_at_least(a, k)',
    sol: c`def subarrays_xor_at_least(a, k):
    BITS = max(a + [k, 1]).bit_length()
    groups = {}                                  # (length of the beginning, front bits) -> count: a flat bit trie
    count = prefix = 0

    def add(x):
        for b in range(BITS + 1):
            key = (b, x >> b)
            groups[key] = groups.get(key, 0) + 1

    add(0)
    for x in a:
        prefix ^= x
        need = prefix ^ k
        count += groups.get((0, need), 0)                     # XOR equal to k
        for b in range(BITS):
            if not k >> b & 1:                                # first difference at bit b, where k has a 0
                count += groups.get((b, need >> b ^ 1), 0)
        add(prefix)
    return count`, ref: c`def subarrays_xor_at_least(a, k):
    n = 0
    for i in range(len(a)):
        x = 0
        for v in a[i:]:
            x ^= v
            n += x >= k
    return n`, gen: '(rand_list(R, R.randint(1, 9), 0, 12), R.randint(0, 17))', big: '(rand_list(R, 5000, 0, 10**6), 500000)', limit: 5, ex: ['subarrays_xor_at_least([9, 10, 2, 7, 7, 12, 11, 6, 10], 11) == 13', 'subarrays_xor_at_least([7, 8, 5, 7, 6, 0, 3], 1) == 27'] }),
);
