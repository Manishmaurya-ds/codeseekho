// DSA › Trees › 6. Ancestors: lowest common ancestor, distances, binary lifting. Original lesson for CodeSeekho.
import { c, p, h, tip, warn, ex, quiz, mcq, out, fn, cls, prog, lesson } from '../kit.js';

const IDS = '[None if v is None else i for i, v in enumerate(rand_tree(R, R.randint(2, 12)))]';
const PAR = '([-1] + [R.randint(0, i) for i in range(R.randint(1, 12))])';

export default lesson('lca-ancestors', 'Lowest common ancestor and ancestor questions', 'Lowest common ancestor aur ancestor ke sawaal',
  p(`Two people look for their closest common grandparent. Two git branches look for the commit where they split (\`git merge-base\`). Two web elements look for the smallest box that contains both. All three ask for the **lowest common ancestor**, LCA for short: the **deepest** node that has both p and q in its subtree. A node counts as its own descendant, so if p is above q, the LCA is p itself.

Why is it so useful? Because in a tree, the only way from p to q goes up to the LCA and down again. So distance, path, path sum… all need the LCA.`,
    `Do log apne sabse kareebi common dada-dadi dhoondhte hain. Do git branches wo commit dhoondhti hain jahan wo alag hui (\`git merge-base\`). Do web elements sabse chhota box dhoondhte hain jisme dono hon. Teeno **lowest common ancestor** (LCA) poochhte hain: sabse **gehra** node jiske subtree mein p aur q dono hain. Node khud apna descendant gina jaata hai, to p agar q ke upar hai, LCA khud p hai.

Itna kaam ka kyun? Kyunki tree mein p se q tak ka akela raasta LCA tak upar jaata hai aur phir neeche. Isliye doori, path, path sum… sabko LCA chahiye.`),

  h('Four ways', 'Chaar tareeke'),
  p(`| Method | Needs | Time per question |
|---|---|---|
| Mark all ancestors of p, climb from q to the first marked node | parent links | O(h), O(h) memory |
| Lift the deeper node to the same depth, then climb together | parent links, depths | O(h), O(1) memory |
| One recursion over the tree: "what did my children find?" | only the root | O(n) |
| **Binary lifting**: table of the 2ᵏ-th ancestors | O(n log n) preparation | **O(log n)** |

For one question the recursion is the interview standard. For a hundred thousand questions on the same tree you prepare a table.`,
    `| Tareeka | Kya chahiye | Har sawaal ka time |
|---|---|---|
| p ke saare ancestors par nishaan, q se pehle nishaan wale tak chadho | parent links | O(h), O(h) memory |
| Gehre node ko same depth tak uthao, phir saath chadho | parent links, depths | O(h), O(1) memory |
| Tree par ek recursion: "mere children ne kya paaya?" | sirf root | O(n) |
| **Binary lifting**: 2ᵏ-ve ancestors ki table | O(n log n) taiyaari | **O(log n)** |

Ek sawaal ke liye recursion interview ka standard hai. Usi tree par ek lakh sawaalon ke liye table taiyaar karo.`),
  ex('LCA with one recursion', 'Ek recursion se LCA', c`class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val, self.left, self.right = val, left, right

n4, n7 = TreeNode(4), TreeNode(7)
n2 = TreeNode(2, n7, n4)
n5 = TreeNode(5, TreeNode(6), n2)
root = TreeNode(3, n5, TreeNode(1, TreeNode(0), TreeNode(8)))

def lca(t, p, q):
    if t is None or t is p or t is q:
        return t                                # found one of them (or nothing)
    left = lca(t.left, p, q)
    right = lca(t.right, p, q)
    if left and right:
        return t                                # one on each side: we are the meeting point
    return left or right                        # pass the find upwards

print(lca(root, n7, n4).val, lca(root, n5, n4).val, lca(root, n7, root.right).val)`,
    `- Read the return value as a message to the parent: "None: nothing here", "a node: I found p, or q, or already the answer".
- If both children report something, p and q are on different sides, so this node is the LCA.
- When we meet p we stop at once. If q is below p, nobody else reports anything, and p travels up: correct, because p is the LCA then.`,
    `- Return value ko parent ke naam message samjho: "None: yahan kuch nahi", "node: mujhe p, ya q, ya jawab hi mil gaya".
- Dono children kuch batayein to p aur q alag taraf hain, yaani yahi node LCA hai.
- p milte hi hum ruk jaate hain. q agar p ke neeche ho to aur koi kuch nahi batata, aur p upar pahunchta hai: sahi, kyunki tab p hi LCA hai.`),
  ex('Binary lifting: jumps of 1, 2, 4, 8, …', 'Binary lifting: 1, 2, 4, 8, … ki chhalaang', c`parent = [0, 0, 0, 1, 1, 2, 4, 6, 7]        # node 0 is the root; it points to itself
n, LOG = len(parent), 4
depth = [0] * n
for v in range(1, n):                       # here every parent has a smaller number
    depth[v] = depth[parent[v]] + 1

up = [parent]                               # up[k][v] = the 2^k-th ancestor of v
for k in range(1, LOG):
    up.append([up[k - 1][up[k - 1][v]] for v in range(n)])

def lca(a, b):
    if depth[a] < depth[b]:
        a, b = b, a
    for k in range(LOG):                    # 1. lift a to the depth of b
        if (depth[a] - depth[b]) >> k & 1:
            a = up[k][a]
    if a == b:
        return a
    for k in reversed(range(LOG)):          # 2. jump as far as they stay different
        if up[k][a] != up[k][b]:
            a, b = up[k][a], up[k][b]
    return parent[a]

print(up[2][8], lca(8, 3), lca(8, 5), lca(7, 4))`,
    `- The 4th ancestor is the 2nd ancestor of the 2nd ancestor: each row of the table comes from the previous one.
- Lifting by 5 = 4 + 1 means one jump of 4 and one of 1: use the binary digits of the difference.
- In step 2 we take only jumps after which the nodes are still **different**. In the end they stand directly below the LCA.`,
    `- 4th ancestor = 2nd ancestor ka 2nd ancestor: table ki har row pichli se banti hai.
- 5 = 4 + 1 upar jaana yaani ek chhalaang 4 ki aur ek 1 ki: farak ke binary digits use karo.
- Step 2 mein sirf wo chhalaang lete hain jiske baad nodes **alag** rahen. Ant mein wo LCA ke theek neeche khade hote hain.`),
  h('LCA in level numbering', 'Level numbering mein LCA'),
  p(`If the root has number 1 and the children of i have 2i and 2i + 1, then in **binary** a child has the digits of its parent plus one more digit. So the ancestors of a node are the prefixes of its binary number, and the LCA is the **longest common prefix**. As code: while a and b differ, halve the larger one. No tree is needed at all.`,
    `Root ka number 1 ho aur i ke children 2i aur 2i + 1, to **binary** mein child ke digits = parent ke digits + ek aur. Yaani node ke ancestors uske binary number ke prefixes hain, aur LCA **sabse lamba common prefix** hai. Code mein: jab tak a aur b alag hain, bade ko aadha karo. Tree chahiye hi nahi.`),
  tip(`Values can repeat. LCA functions compare **nodes** with \`is\`, not values with \`==\`.`,
    `Values dohra sakti hain. LCA functions **nodes** ko \`is\` se compare karte hain, values ko \`==\` se nahi.`),
  warn(`The short recursion trusts that p and q are both in the tree. If q is missing it happily returns p. When that is possible, count how many of the two were really found.`,
    `Chhoti recursion maan leti hai ki p aur q dono tree mein hain. q na ho to bhi wo khushi se p return karti hai. Aisa ho sakta ho to gino ki dono mein se kitne sach mein mile.`),

  quiz(
    mcq('Level numbering from 1: LCA of 13 and 7?', '1 se level numbering: 13 aur 7 ka LCA?', ['3', '1', '6', '7'], 0, '13 = 1101, 7 = 111: common prefix 11 = 3.', '13 = 1101, 7 = 111: common prefix 11 = 3.'),
    mcq('p is an ancestor of q. Their LCA is…', 'p, q ka ancestor hai. LCA…', ['p', 'q', [ 'the parent of p', 'p ka parent' ], [ 'the root', 'root' ]], 0, 'A node is counted among its own descendants.', 'Node khud apne descendants mein gina jaata hai.'),
    mcq('How many rows does the lifting table need for up to 100 000 nodes?', '1,00,000 nodes tak ke liye lifting table mein kitni rows chahiye?', ['17', '100', '10', '316'], 0, '2¹⁷ = 131072 > 100000: jumps of 2⁰ … 2¹⁶.', '2¹⁷ = 131072 > 100000: 2⁰ … 2¹⁶ ki chhalaang.'),
    mcq('In-/out-times of a depth-first walk: u is an ancestor of v exactly when…', 'Depth-first walk ke in-/out-times: u, v ka ancestor tab aur sirf tab hai jab…', ['tin[u] ≤ tin[v] and tout[v] ≤ tout[u]', 'tin[u] ≥ tin[v]', 'tout[u] < tin[v]', 'depth[u] < depth[v]'], 0, 'The visit of v lies completely inside the visit of u.', 'v ki visit poori tarah u ki visit ke andar hai.'),
    mcq('Lowest common ancestor of **all** leaves of a full binary tree with more than one node?', 'Ek se zyada nodes wale full binary tree ki **saari** leaves ka LCA?', [['The root', 'Root'], ['A leaf', 'Koi leaf'], ['It depends', 'Depend karta hai']], 0, 'The root has two children and there are leaves on both sides.', 'Root ke do children hain aur dono taraf leaves hain.'),
    out('def meet(a, b):\n    while a != b:\n        if a > b:\n            a //= 2\n        else:\n            b //= 2\n    return a\nprint(meet(9, 11), meet(8, 5), meet(6, 12))', '2 2 6', '9 → 4 → 2 and 11 → 5 → 2; 8 → 4 → 2 and 5 → 2; 12 → 6.', '9 → 4 → 2 aur 11 → 5 → 2; 8 → 4 → 2 aur 5 → 2; 12 → 6.'),
  ),

  h('Practice: the LCA itself', 'Practice: khud LCA'),
  fn({ en: 'Values are different; `a` and `b` are values in the tree. Return the value of their lowest common ancestor. One recursion, O(n).', hi: 'Values alag; `a` aur `b` tree ki values. Unke lowest common ancestor ki value return karo. Ek recursion, O(n).', sig: 'lca_value(root, a, b)', io: 'T',
    sol: c`def lca_value(root, a, b):
    def find(t):
        if t is None or t.val in (a, b):
            return t
        left, right = find(t.left), find(t.right)
        return t if left and right else left or right
    return find(root).val`, ref: c`def lca_value(root, a, b):
    def path(t, v):
        if t is None:
            return None
        if t.val == v:
            return [v]
        below = path(t.left, v) or path(t.right, v)
        return [t.val] + below if below else None
    last = None
    for x, y in zip(path(root, a), path(root, b)):
        if x == y:
            last = x
    return last`, gen: `(lambda t: (t, *[R.choice([v for v in t if v is not None]) for _ in range(2)]))(${IDS})`, ex: ['lca_value([0, 1, 2, 3, 4, None, None, None, 8, 9], 8, 8) == 8', 'lca_value([0, 1, 2, 3, 4, 5], 4, 1) == 1'] }),
  fn({ en: 'The same, but a or b may be missing in the tree: then return None.', hi: 'Wahi, par a ya b tree mein na bhi ho: tab None return karo.', sig: 'lca_or_none(root, a, b)', io: 'T',
    sol: c`def lca_or_none(root, a, b):
    wanted, answer = {a, b}, None

    def count(t):
        """How many of the wanted values are in this subtree?"""
        nonlocal answer
        if t is None:
            return 0
        k = count(t.left) + count(t.right) + (t.val in wanted)
        if k == len(wanted) and answer is None:
            answer = t.val                   # the first (lowest) node with all of them
        return k

    count(root)
    return answer`, ref: c`def lca_or_none(root, a, b):
    def path(t, v):
        if t is None:
            return None
        if t.val == v:
            return [v]
        below = path(t.left, v) or path(t.right, v)
        return [t.val] + below if below else None
    pa, pb = path(root, a), path(root, b)
    if pa is None or pb is None:
        return None
    return [x for x, y in zip(pa, pb) if x == y][-1]`, gen: `(${IDS}, R.randint(0, 9), R.randint(0, 9))`, n: 40, ex: ['lca_or_none([0, 1, 2, None, None, 5, 6, None, 8, 9], 5, 9) == 2', 'lca_or_none([0, None, 2, 3], 5, 3) is None'] }),
  fn({ en: 'Now a whole list of (existing, different) values: return the value of the lowest node that has all of them below or at itself.', hi: 'Ab values (tree mein maujood, alag) ki poori list: us sabse neeche wale node ki value return karo jiske neeche ya khud par sab hon.', sig: 'lca_of_many(root, values)', io: 'T.',
    sol: c`def lca_of_many(root, values):
    wanted = set(values)

    def find(t):
        if t is None or t.val in wanted:
            return t
        left, right = find(t.left), find(t.right)
        return t if left and right else left or right

    return find(root).val`, ref: c`def lca_of_many(root, values):
    def inside(t):
        return set() if t is None else {t.val} | inside(t.left) | inside(t.right)
    t = root
    while True:
        for child in (t.left, t.right):
            if child and set(values) <= inside(child):
                t = child
                break
        else:
            return t.val`, gen: `(lambda t: (lambda v: (t, R.sample(v, R.randint(1, min(4, len(v))))))([v for v in t if v is not None]))(${IDS})`, ex: ['lca_of_many([0, 1, 2, 3, None, 5, 6, 7, 8, None, 10], [1]) == 1', 'lca_of_many([0, 1, None, 3], [1, 3, 0]) == 0'] }),
  fn({ en: 'Only parent information: `parent[v]` for nodes 0…n−1, −1 for the root. Return the LCA with O(1) extra memory. Beautiful trick: two climbers; whoever passes the root continues at the **other** start node.', hi: 'Sirf parent ki jaankari: nodes 0…n−1 ke liye `parent[v]`, root ka −1. O(1) extra memory mein LCA return karo. Sundar trick: do chadhne wale; jo root paar kare wo **doosre** ke start node se aage chale.', sig: 'lca_by_parents(parent, a, b)',
    sol: c`def lca_by_parents(parent, a, b):
    x, y = a, b
    while x != y:                         # both walk depth(a) + depth(b) + something equal steps
        x = parent[x] if x != -1 else b
        y = parent[y] if y != -1 else a
    return x`, ref: c`def lca_by_parents(parent, a, b):
    seen = set()
    while a != -1:
        seen.add(a)
        a = parent[a]
    while b not in seen:
        b = parent[b]
    return b`, gen: `(lambda t: (t, R.randrange(len(t)), R.randrange(len(t))))(${PAR})`, ex: ['lca_by_parents([-1, 0, 1, 2, 3, 2, 4, 3, 5, 1, 1, 1, 6], 6, 6) == 6', 'lca_by_parents([-1, 0, 0, 0, 2, 3], 0, 1) == 0'] }),
  fn({ en: 'Nodes are numbered level by level **starting with 0** (children 2i + 1 and 2i + 2). Given two node numbers, return the number of their LCA. No tree, O(log).', hi: 'Nodes level by level number hain, **0 se shuru** (children 2i + 1 aur 2i + 2). Do node numbers diye hain; unke LCA ka number return karo. Tree nahi, O(log).', sig: 'lca_level_number(a, b)',
    sol: c`def lca_level_number(a, b):
    while a != b:
        if a > b:
            a = (a - 1) // 2          # the bigger number cannot be an ancestor of the smaller
        else:
            b = (b - 1) // 2
    return a`, ref: c`def lca_level_number(a, b):
    x, y = bin(a + 1)[2:], bin(b + 1)[2:]
    k = 0
    while k < min(len(x), len(y)) and x[k] == y[k]:
        k += 1
    return int(x[:k], 2) - 1`, gen: '(R.randint(0, 10 ** 6), R.randint(0, 10 ** 6)) if R.random() < 0.5 else (R.randint(0, 40), R.randint(0, 40))', ex: ['lca_level_number(3, 4) == 1', 'lca_level_number(7, 1) == 1', 'lca_level_number(10 ** 18, 0) == 0'] }),
  fn({ en: 'In an endless binary tree the rows are labelled 1, 2 3, 4 5 6 7, …, but every second row (starting with row 2) runs from **right to left**. Return the labels from the root to `label`.', hi: 'Anant binary tree mein rows par labels 1, 2 3, 4 5 6 7, … hain, par har doosri row (row 2 se) **right se left** chalti hai. Root se `label` tak ke labels return karo.', sig: 'zigzag_path(label)', one: true,
    sol: c`def zigzag_path(label):
    path = []
    while label:
        path.append(label)
        low = 1 << (label.bit_length() - 1)              # first label of this row
        mirrored = low + (2 * low - 1) - label           # the label at this place in a normal row
        label = mirrored // 2
    return path[::-1]`, ref: c`def zigzag_path(label):
    rows, start, n = [], 1, 1
    while start <= label:
        row = list(range(start, start + n))
        rows.append(row if len(rows) % 2 == 0 else row[::-1])
        start += n
        n *= 2
    i = rows[-1].index(label)
    out = []
    for row in reversed(rows):
        out.append(row[i])
        i //= 2
    return out[::-1]`, gen: 'R.randint(1, 500)', ex: ['zigzag_path(428) == [1, 2, 6, 10, 26, 42, 107, 169, 428]', 'zigzag_path(73) == [1, 3, 4, 14, 18, 59, 73]'] }),
  fn({ en: 'Return the subtree whose root is the LCA of **all deepest** leaves. One pass: every subtree reports (height, its answer).', hi: 'Wo subtree return karo jiska root **saari sabse gehri** leaves ka LCA hai. Ek pass: har subtree (height, apna jawab) batata hai.', sig: 'lca_deepest_leaves(root)', one: true, io: 'T', out: 'T',
    sol: c`def lca_deepest_leaves(root):
    def go(t):
        if t is None:
            return 0, None
        (a, x), (b, y) = go(t.left), go(t.right)
        if a == b:
            return a + 1, t                  # deepest leaves on both sides (or t is a leaf)
        return (a + 1, x) if a > b else (b + 1, y)
    return go(root)[1]`, gen: 'rand_tree(R, R.randint(1, 12))', ex: ['lca_deepest_leaves([7, -4, -2, None, 8, 7]) == [7, -4, -2, None, 8, 7]', 'lca_deepest_leaves([9, None, 2, None, -5]) == [-5]'] }),

  h('Practice: ancestors and kinship', 'Practice: ancestors aur rishtedaari'),
  fn({ en: 'Return the number of edges between the nodes with values a and b (different values, both exist).', hi: 'Values a aur b wale nodes ke beech ki edges return karo (alag values, dono maujood).', sig: 'node_distance(root, a, b)', io: 'T',
    sol: c`def node_distance(root, a, b):
    def way(t, v):
        """Values from t down to v, or None."""
        if t is None:
            return None
        if t.val == v:
            return [v]
        below = way(t.left, v) or way(t.right, v)
        return [t.val] + below if below else None
    x, y = way(root, a), way(root, b)
    same = sum(p == q for p, q in zip(x, y))       # length of the common start
    return len(x) + len(y) - 2 * same`, gen: `(lambda t: (t, *[R.choice([v for v in t if v is not None]) for _ in range(2)]))(${IDS})`, ex: ['node_distance([0, 1, 2, 3, None, None, None, None, 8], 0, 3) == 2', 'node_distance([0, 1, 2, 3, 4, 5], 2, 2) == 0'] }),
  fn({ en: 'Return the shortest way from value a to value b as a string of `U` (up), `L` and `R` (down).', hi: 'Value a se value b tak ka sabse chhota raasta `U` (upar), `L` aur `R` (neeche) ki string mein return karo.', sig: 'directions(root, a, b)', io: 'T',
    sol: c`def directions(root, a, b):
    def way(t, v, path):
        if t is None:
            return None
        if t.val == v:
            return path
        found = way(t.left, v, path + "L")
        return found if found is not None else way(t.right, v, path + "R")

    x, y = way(root, a, ""), way(root, b, "")
    k = 0
    while k < min(len(x), len(y)) and x[k] == y[k]:
        k += 1                                       # the common part leads to the LCA
    return "U" * (len(x) - k) + y[k:]`, gen: `(lambda t: (t, *R.sample([v for v in t if v is not None], 2)))(${IDS})`, ex: ['directions([0, None, 2, 3, 4, 5, None, None, 8], 8, 2) == \'UU\'', 'directions([0, 1, 2, 3, 4], 4, 3) == \'UL\''] }),
  cls({ name: 'TreeAncestor', en: '**Binary lifting.** `TreeAncestor(parent)` prepares a table (node 0 is the root, `parent[0] = -1`; every parent has a smaller number). `kth(v, k)` returns the k-th ancestor or −1; `lca(a, b)`; `distance(a, b)`. All in O(log n).', hi: '**Binary lifting.** `TreeAncestor(parent)` table banata hai (node 0 root, `parent[0] = -1`; har parent ka number chhota). `kth(v, k)` k-va ancestor ya −1; `lca(a, b)`; `distance(a, b)`. Sab O(log n).',
    starter: c`class TreeAncestor:
    def __init__(self, parent):
        pass

    def kth(self, v, k):
        pass

    def lca(self, a, b):
        pass

    def distance(self, a, b):
        pass
`,
    sol: c`class TreeAncestor:
    def __init__(self, parent):
        n = len(parent)
        self._depth = [0] * n
        for v in range(1, n):
            self._depth[v] = self._depth[parent[v]] + 1
        # an extra slot at the end: index -1 means "above the root", and its ancestors are -1 too
        self._up = [parent + [-1]]
        for _ in range(max(1, n.bit_length()) - 1):
            last = self._up[-1]
            self._up.append([last[last[v]] for v in range(n + 1)])

    def kth(self, v, k):
        if k > self._depth[v]:
            return -1
        for j, row in enumerate(self._up):
            if k >> j & 1:
                v = row[v]
        return v

    def lca(self, a, b):
        if self._depth[a] < self._depth[b]:
            a, b = b, a
        a = self.kth(a, self._depth[a] - self._depth[b])
        if a == b:
            return a
        for row in reversed(self._up):
            if row[a] != row[b]:
                a, b = row[a], row[b]
        return self._up[0][a]

    def distance(self, a, b):
        return self._depth[a] + self._depth[b] - 2 * self._depth[self.lca(a, b)]`,
    ops: '[[([-1, 0, 0, 0, 0, 4, 2],), (\'lca\', 6, 3), (\'kth\', 1, 2), (\'distance\', 6, 1), (\'kth\', 1, 6), (\'lca\', 1, 2), (\'lca\', 2, 4), (\'distance\', 5, 6), (\'lca\', 1, 1), (\'distance\', 4, 2), (\'distance\', 3, 0), (\'lca\', 0, 1), (\'distance\', 1, 4)], [([-1],), ("kth", 0, 1), ("lca", 0, 0)]]',
    gen: `(lambda t: [(t,)] + [R.choice([("kth", R.randrange(len(t)), R.randint(0, 6)), ("lca", R.randrange(len(t)), R.randrange(len(t))), ("distance", R.randrange(len(t)), R.randrange(len(t)))]) for _ in range(12)])(${PAR})` }),
  fn({ en: 'Answer many ancestor questions: `parent` as above (root 0, parents have smaller numbers); for every pair (u, v) in `questions` say whether u is an ancestor of v (a node is its own ancestor). O(n + q): use the entry and exit times of a depth-first walk.', hi: 'Bahut saare ancestor sawaalon ke jawab: `parent` upar jaisa (root 0, parents ke number chhote); `questions` ke har pair (u, v) ke liye batao kya u, v ka ancestor hai (node khud apna ancestor hai). O(n + q): depth-first walk ke entry aur exit times use karo.', sig: 'ancestor_answers(parent, questions)',
    sol: c`def ancestor_answers(parent, questions):
    n = len(parent)
    size = [1] * n
    for v in range(n - 1, 0, -1):             # children have bigger numbers
        size[parent[v]] += size[v]
    start, free = [0] * n, [1] * n            # free[v]: the next entry time (relative) inside v
    for v in range(1, n):
        u = parent[v]
        start[v] = start[u] + free[u]
        free[u] += size[v]
    return [start[u] <= start[v] < start[u] + size[u] for u, v in questions]`, ref: c`def ancestor_answers(parent, questions):
    def up(v):
        while v != -1:
            yield v
            v = parent[v]
    return [u in up(v) for u, v in questions]`, gen: `(lambda t: (t, [(R.randrange(len(t)), R.randrange(len(t))) for _ in range(8)]))(${PAR})`, ex: ['ancestor_answers([-1, 0, 0, 1], [(1, 3), (2, 3), (0, 2), (3, 3)]) == [True, False, True, True]'] }),
  fn({ en: 'Return the **distance** from the node with value v to the nearest leaf of the whole tree (it may be up and down again). Values are different.', hi: 'Value v wale node se poore tree ki sabse paas wali leaf ki **doori** return karo (upar jaakar neeche bhi ho sakta hai). Values alag.', sig: 'nearest_leaf_distance(root, v)', io: 'T',
    sol: c`def nearest_leaf_distance(root, v):
    near, leaves = {}, set()

    def link(t, parent):
        if t:
            near[t.val] = [x.val for x in (parent, t.left, t.right) if x]
            if not t.left and not t.right:
                leaves.add(t.val)
            link(t.left, t)
            link(t.right, t)

    link(root, None)
    ring, seen, steps = [v], {v}, 0
    while not leaves & set(ring):
        ring = [w for u in ring for w in near[u] if w not in seen]
        seen.update(ring)
        steps += 1
    return steps`, gen: `(lambda t: (t, R.choice([v for v in t if v is not None])))(${IDS})`, ex: ['nearest_leaf_distance([0, 1, 2, None, 4, None, 6, None, None, 9], 6) == 1', 'nearest_leaf_distance([0, None, 2, None, 4], 0) == 2'] }),
  fn({ en: 'Every row of `regions` starts with a region; the others in the row are directly inside it. Return the smallest region that contains both a and b.', hi: '`regions` ki har row ek region se shuru hoti hai; row ke baaki seedhe uske andar hain. Sabse chhota region return karo jisme a aur b dono hon.', sig: 'smallest_common_region(regions, a, b)',
    sol: c`def smallest_common_region(regions, a, b):
    outer = {inner: row[0] for row in regions for inner in row[1:]}
    around = set()
    while a is not None:
        around.add(a)
        a = outer.get(a)
    while b not in around:
        b = outer[b]
    return b`, gen: '([["Earth", "Asia", "Europe"], ["Asia", "India", "Japan"], ["India", "Bihar", "Kerala"], ["Bihar", "Patna", "Gaya"], ["Europe", "France", "Spain"]], *R.sample(["Earth", "Asia", "Europe", "India", "Japan", "Bihar", "Kerala", "Patna", "Gaya", "France", "Spain"], 2))', ex: ['smallest_common_region([[\'Earth\', \'Asia\', \'Europe\'], [\'Asia\', \'India\', \'Japan\'], [\'India\', \'Bihar\', \'Kerala\'], [\'Bihar\', \'Patna\', \'Gaya\'], [\'Europe\', \'France\', \'Spain\']], \'Asia\', \'Gaya\') == \'Asia\'', 'smallest_common_region([[\'Earth\', \'Asia\', \'Europe\'], [\'Asia\', \'India\', \'Japan\'], [\'India\', \'Bihar\', \'Kerala\'], [\'Bihar\', \'Patna\', \'Gaya\'], [\'Europe\', \'France\', \'Spain\']], \'Gaya\', \'Bihar\') == \'Bihar\''] }),
  fn({ en: 'The values are different. For every value in `queries` (never the root): the height (edges) of the tree if the subtree of this node were cut off. The queries are independent. O(n + q).', hi: 'Values alag hain. `queries` ki har value (root kabhi nahi) ke liye: tree ki height (edges) agar is node ka subtree kaat diya jaaye. Queries alag-alag hain. O(n + q).', sig: 'heights_after_cut(root, queries)', io: 'T.', hint: ['Carry down "the best height of everything outside this subtree".', '"Is subtree ke bahar ki sabse acchi height" neeche le jao.'],
    sol: c`def heights_after_cut(root, queries):
    height, answer = {None: -1}, {}

    def measure(t):
        if t is None:
            return -1
        height[t.val] = 1 + max(measure(t.left), measure(t.right))
        return height[t.val]

    def spread(t, depth, outside):
        """outside = height of the tree without the subtree of t"""
        if t is None:
            return
        answer[t.val] = outside
        for child, other in ((t.left, t.right), (t.right, t.left)):
            across = depth + 1 + height[other.val] if other else depth
            spread(child, depth + 1, max(outside, across))

    measure(root)
    spread(root, 0, 0)
    return [answer[q] for q in queries]`, ref: c`def heights_after_cut(root, queries):
    def h(t, cut):
        return -1 if t is None or t.val == cut else 1 + max(h(t.left, cut), h(t.right, cut))
    return [h(root, q) for q in queries]`, gen: `(lambda t: (t, R.sample([v for v in t if v is not None][1:], 1) + [R.choice([v for v in t if v is not None][1:]) for _ in range(3)]))(${IDS})`, ex: ['heights_after_cut([0, 1, 2, 3, None, 5], [2, 5, 1, 2]) == [2, 2, 2, 2]', 'heights_after_cut([0, 1], [1, 1, 1, 1]) == [0, 0, 0, 0]'] }),
  prog({ en: '**Distance service.** The first line: n and q. The second: the parents of the nodes 2…n (node 1 is the root). Then q lines `a b`. Print for each the number of edges between a and b.', hi: '**Doori service.** Pehli line: n aur q. Doosri: nodes 2…n ke parents (node 1 root). Phir q lines `a b`. Har ek ke liye a aur b ke beech ki edges print karo.',
    sol: c`n, q = map(int, input().split())
parent = [0, 0] + list(map(int, input().split()))

def ancestors(v):
    way = []
    while v:
        way.append(v)
        v = parent[v]
    return way[::-1]                      # from the root down

for _ in range(q):
    a, b = map(int, input().split())
    x, y = ancestors(a), ancestors(b)
    common = 0
    for s, t in zip(x, y):
        if s != t:
            break
        common += 1
    print(len(x) + len(y) - 2 * common)`, inputs: ['5 3\n1 1 2 2\n4 5\n4 3\n1 1'], gen: '(lambda n: f"{n} 4\\n" + " ".join(str(R.randint(1, i - 1)) for i in range(2, n + 1)) + "\\n" + "\\n".join(f"{R.randint(1, n)} {R.randint(1, n)}" for _ in range(4)))(R.randint(2, 9))' }),
);
