// DSA › Trees › 3. Properties of binary trees: heights, balance, symmetry, counting, pruning. Original lesson for CodeSeekho.
import { c, p, h, tip, warn, ex, quiz, mcq, out, fn, prog, lesson } from '../kit.js';

export default lesson('binary-tree-properties', 'Properties of binary trees: height, balance, symmetry', 'Binary trees ke gun: height, balance, symmetry',
  p(`Is this tree balanced? Are these two trees the same? Is it its own mirror image? How many nodes does it have? Such questions are the daily bread of tree interviews, and they all follow **one recipe**:

1. What is the answer for the **empty** tree?
2. Suppose I know the answers for the left and the right subtree. How do I **combine** them with this node?

For the height: the empty tree gets −1 (so that a single node has 0); combine with 1 + max(left, right). For the number of nodes: 0; combine with 1 + left + right. That's the whole program.

Sometimes the plain answer isn't enough to combine. "Is my left tree balanced?" doesn't tell me how high it is. Then **return more**: a pair (balanced?, height). We used this trick for Fibonacci; it's the key to fast tree programs.`,
    `Kya ye tree balanced hai? Kya ye do trees same hain? Kya ye apni hi mirror image hai? Isme kitne nodes hain? Aise sawaal tree interviews ka roz ka khaana hain, aur sab **ek recipe** follow karte hain:

1. **Khaali** tree ka jawab kya hai?
2. Maano left aur right subtree ke jawab pata hain. Is node ke saath unhe kaise **milaun**?

Height ke liye: khaali tree ko −1 (taaki akele node ki 0 ho); milao 1 + max(left, right). Nodes ki ginti: 0; milao 1 + left + right. Bas yahi poora program hai.

Kabhi saada jawab milaane ke liye kaafi nahi hota. "Mera left tree balanced hai?" ye nahi batata ki wo kitna ooncha hai. Tab **zyada return karo**: jodi (balanced?, height). Fibonacci mein yahi trick thi; tez tree programs ki chaabi yahi hai.`),

  h('Numbers every binary tree obeys', 'Numbers jo har binary tree maanta hai'),
  p(`Let n be the number of nodes and h the height.

- Level d holds at most **2ᵈ** nodes (each level can at most double the one above).
- So n ≤ 1 + 2 + … + 2ʰ = **2ʰ⁺¹ − 1**, which means h ≥ log₂(n + 1) − 1: no tree with n nodes can be flatter than about log₂ n.
- The worst case is a chain: h = **n − 1**.
- In a **full** tree (every node has 0 or 2 children): **leaves = internal nodes + 1**. Think of a knockout tournament: every match (internal node) throws out one player, and with L players you need L − 1 matches.
- In a full tree h ≤ (n − 1)/2, because each level below the root has at least two nodes.

These facts tell you what to expect: an algorithm with O(h) steps is lightning fast in a balanced tree (h ≈ 20 for a million nodes) and slow in a chain.`,
    `n nodes ki ginti aur h height ho.

- Level d par zyada se zyada **2ᵈ** nodes (har level upar wale ka zyada se zyada dugna).
- Isliye n ≤ 1 + 2 + … + 2ʰ = **2ʰ⁺¹ − 1**, yaani h ≥ log₂(n + 1) − 1: n nodes ka koi tree lagbhag log₂ n se chapta nahi ho sakta.
- Sabse bura case chain hai: h = **n − 1**.
- **Full** tree mein (har node ke 0 ya 2 children): **leaves = internal nodes + 1**. Knockout tournament socho: har match (internal node) ek player ko bahar karta hai, aur L players ke liye L − 1 matches chahiye.
- Full tree mein h ≤ (n − 1)/2, kyunki root ke neeche har level par kam se kam do nodes hote hain.

Ye baatein batati hain kya ummeed rakho: O(h) kadam wala algorithm balanced tree mein bijli jaisa tez hai (das lakh nodes ke liye h ≈ 20) aur chain mein dheema.`),
  ex('Balanced or not: the slow and the fast way', 'Balanced ya nahi: dheema aur tez tareeka', c`class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val, self.left, self.right = val, left, right

visits = 0
def height(t):
    global visits
    visits += 1
    return -1 if t is None else 1 + max(height(t.left), height(t.right))

def balanced_slow(t):                     # asks for the height again at every node
    return t is None or (abs(height(t.left) - height(t.right)) <= 1
                         and balanced_slow(t.left) and balanced_slow(t.right))

def check(t):
    """Height of t if it is balanced, otherwise None: one walk is enough."""
    if t is None:
        return -1
    left, right = check(t.left), check(t.right)
    if left is None or right is None or abs(left - right) > 1:
        return None
    return 1 + max(left, right)

def perfect(h):
    return None if h < 0 else TreeNode(h, perfect(h - 1), perfect(h - 1))

big = perfect(9)                          # 1023 nodes
print(balanced_slow(big), "with", visits, "height calls;", check(big) is not None)
print(check(TreeNode(1, TreeNode(2, TreeNode(3)))) is not None)`,
    `- The slow version calculates heights from scratch at every node: a node at depth 5 is measured 5 times or more. In a chain-like tree that is O(n²).
- \`check\` visits each node once. It returns the height, and uses \`None\` as an alarm that travels up as soon as something is unbalanced.
- This is the general lesson: do the work on the way **up**, and return everything the parent needs.`,
    `- Dheema version har node par height naye sire se nikaalta hai: depth 5 ka node 5 ya zyada baar napta hai. Chain jaise tree mein O(n²).
- \`check\` har node par ek baar jaata hai. Wo height return karta hai, aur \`None\` ko alarm ki tarah use karta hai jo unbalanced milte hi upar jaata hai.
- Yahi aam seekh hai: kaam **upar** aate hue karo, aur parent ko jo chahiye sab return karo.`),
  ex('Two trees at once: mirror images', 'Do trees ek saath: mirror images', c`class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val, self.left, self.right = val, left, right

def mirrored(a, b):
    if a is None or b is None:
        return a is b                     # both empty: fine; only one empty: not a mirror
    return a.val == b.val and mirrored(a.left, b.right) and mirrored(a.right, b.left)

t = TreeNode(1, TreeNode(2, TreeNode(3), TreeNode(4)), TreeNode(2, TreeNode(4), TreeNode(3)))
u = TreeNode(1, TreeNode(2, None, TreeNode(3)), TreeNode(2, None, TreeNode(3)))
print(mirrored(t.left, t.right), mirrored(u.left, u.right))`,
    `- To compare trees, walk through both **together**. The left of one is compared with the right of the other.
- \`a is b\` when at least one is None: True only if both are None. A compact and safe way to write three cases.
- Change \`(left, right)\` to \`(left, left)\` and you have "are the trees equal?".`,
    `- Trees compare karne ke liye dono par **saath** chalo. Ek ka left doosre ke right se compare hota hai.
- Jab kam se kam ek None ho to \`a is b\`: True sirf jab dono None hon. Teen cases ka chhota aur surakshit tareeka.
- \`(left, right)\` ko \`(left, left)\` karo to "kya trees barabar hain?" mil jaata hai.`),
  tip(`Decide once what the height of an empty tree is, −1 or 0, and stay with it. "Height" counts edges (single node: 0), many interview tasks ask for the "maximum **depth**", which counts nodes (single node: 1).`,
    `Ek baar tay karo ki khaali tree ki height kya hai, −1 ya 0, aur usi par raho. "Height" edges ginti hai (akela node: 0), kai interview tasks "maximum **depth**" poochhte hain, jo nodes ginti hai (akela node: 1).`),
  warn(`Minimum depth is not 1 + min(left, right)! If the left side is empty, the way must go to the right: a path has to end in a **leaf**, and an empty side is not a leaf.`,
    `Minimum depth 1 + min(left, right) nahi hai! Left side khaali ho to raasta right jaana hi hoga: raasta **leaf** par khatam hona chahiye, aur khaali side leaf nahi hai.`),

  quiz(
    mcq('What are the smallest and the largest possible number of leaves in a binary tree with 7 nodes (not necessarily full)?', '7 nodes ke binary tree (zaroori nahi full) mein kam se kam aur zyada se zyada kitni leaves?', ['1 and 4', '1 and 7', '2 and 4', '4 and 4'], 0, 'A chain has 1 leaf; the perfect tree of height 2 has 4.', 'Chain mein 1 leaf; height 2 ke perfect tree mein 4.'),
    mcq('A full binary tree has height h. Its number of leaves lies between…', 'Full binary tree ki height h hai. Leaves ki ginti kiske beech?', ['h + 1 and 2^h', '1 and 2^h', 'h and 2h', '2 and h²'], 0, 'At least one new leaf per level (two at the bottom); at most the perfect tree.', 'Har level par kam se kam ek leaf (sabse neeche do); zyada se zyada perfect tree.'),
    mcq('Seven nodes in level numbering (root 0): the largest number a node can have?', 'Level numbering (root 0) mein saat nodes: kisi node ka sabse bada number?', ['126', '6', '14', '127'], 0, 'A chain to the right: 0, 2, 6, 14, 30, 62, 126, which is 2⁷ − 2.', 'Right ki chain: 0, 2, 6, 14, 30, 62, 126, yaani 2⁷ − 2.'),
    mcq('A tree has exactly 4 leaves and is full. How many different shapes are possible?', 'Full tree mein bilkul 4 leaves. Kitne alag shapes sambhav hain?', ['5', '4', '14', '2'], 0, 'Split the leaves 1+3, 2+2, 3+1: 1·2 + 1·1 + 2·1 = 5 (a Catalan number).', 'Leaves ko 1+3, 2+2, 3+1 baanto: 1·2 + 1·1 + 2·1 = 5 (Catalan number).'),
    mcq('In a full tree the sum of depths of all leaves E and of all internal nodes I are related by…', 'Full tree mein saari leaves ki depths ka jod E aur internal nodes ka I: rishta?', ['E = I + n − 1', 'E = I', 'E = 2I', 'E = I + 1'], 0, 'True for one node (0 = 0 + 0). Turning a leaf at depth d into an inner node with two leaves adds d + 2 to E, d to I, and 2 to n.', 'Ek node par sach (0 = 0 + 0). Depth d ki leaf ko do leaves wala inner node banane se E mein d + 2, I mein d, n mein 2 judta hai.'),
    mcq('A program calls depth(v) (climbing to the root) for every leaf. Which tree makes this Ω(n²)?', 'Program har leaf ke liye depth(v) (root tak chadhkar) bulata hai. Kaunsa tree ise Ω(n²) banata hai?', [['A chain of n/2 nodes with n/2 leaves hanging at its end', 'n/2 nodes ki chain jiske ant mein n/2 leaves latki hon'], ['A perfect tree', 'Perfect tree'], ['A chain with one leaf', 'Ek leaf wali chain']], 0, 'n/2 leaves, each at depth n/2. In a perfect tree it is only O(n log n), in a chain O(n). (In a binary tree let a comb or a bushy end play this role.)', 'n/2 leaves, har ek depth n/2 par. Perfect tree mein sirf O(n log n), chain mein O(n).'),
    mcq('A recursive height function is called on a node p that is not the root. How long does it take?', 'Recursive height function aise node p par chalti hai jo root nahi. Kitna time?', [['Proportional to the number of nodes below p (and p)', 'p aur uske neeche ke nodes ki ginti jitna'], ['Always proportional to the whole tree', 'Hamesha poore tree jitna'], ['Proportional to the depth of p', 'p ki depth jitna']], 0, 'It visits only the subtree of p, each node once.', 'Wo sirf p ke subtree par jaati hai, har node ek baar.'),
    mcq('In a binary tree with 10 nodes, how many **internal** nodes can there be at least and at most?', '10 nodes ke binary tree mein kam se kam aur zyada se zyada kitne **internal** nodes?', ['5 and 9', '4 and 9', '5 and 10', '1 and 9'], 0, 'At most (10 + 1) // 2 = 5 leaves, at least 1 leaf (a chain).', 'Zyada se zyada (10 + 1) // 2 = 5 leaves, kam se kam 1 leaf (chain).'),
    mcq('How many different **chains** of n nodes are there (each node has one child, left or right)?', 'n nodes ki kitni alag **chains** hain (har node ka ek child, left ya right)?', ['2^(n−1)', 'n', '2', 'n²'], 0, 'One free choice for each of the n − 1 links. So even without any branching the number of tree shapes grows exponentially.', 'n − 1 links mein har ek par ek azaad chunav. Yaani bina branching ke bhi tree shapes exponentially badhte hain.'),
    out('def leaves(k):\n    return 1 if k == 0 else 2 * leaves(k - 1)\ndef nodes(k):\n    return 1 if k == 0 else 1 + 2 * nodes(k - 1)\nprint(leaves(5), nodes(5))', '32 63', 'A perfect tree of height 5: 2⁵ leaves, 2⁶ − 1 nodes.', 'Height 5 ka perfect tree: 2⁵ leaves, 2⁶ − 1 nodes.'),
  ),

  h('Practice: depth and size', 'Practice: depth aur size'),
  fn({ en: 'Return the number of **nodes** on the longest way from the root down to a leaf (0 for the empty tree).', hi: 'Root se leaf tak ke sabse lambe raaste ke **nodes** ki ginti (khaali tree ke liye 0).', sig: 'tree_depth(root)', one: true, io: 'T',
    sol: c`def tree_depth(root):
    return 0 if root is None else 1 + max(tree_depth(root.left), tree_depth(root.right))`, gen: 'rand_tree(R)', ex: ['tree_depth([3, -6, 9, -6, None, None, 9, 0, 9, None, -7]) == 4', 'tree_depth([0, 9, 0, -8, None, 8, 0]) == 3'] }),
  fn({ en: 'Return the number of nodes on the **shortest** way from the root to a leaf.', hi: 'Root se leaf tak ke **sabse chhote** raaste ke nodes ki ginti return karo.', sig: 'min_depth(root)', one: true, io: 'T',
    sol: c`def min_depth(root):
    if root is None:
        return 0
    if root.left is None or root.right is None:
        return 1 + max(min_depth(root.left), min_depth(root.right))   # only one side exists
    return 1 + min(min_depth(root.left), min_depth(root.right))`, ref: c`def min_depth(root):
    row, d = [root] if root else [], 0
    while row:
        d += 1
        if any(t.left is None and t.right is None for t in row):
            return d
        row = [c for t in row for c in (t.left, t.right) if c]
    return 0`, gen: 'rand_tree(R)', ex: ['min_depth([5, 8, -8, -5, 5, -5, 1, None, None, None, 4]) == 3', 'min_depth([-7, 5, 8, None, None, 5]) == 2'] }),
  fn({ en: 'Is the tree height-balanced (at **every** node the heights of both sides differ by at most 1)? One pass, O(n).', hi: 'Kya tree height-balanced hai (**har** node par dono taraf ki heights ka farak zyada se zyada 1)? Ek pass, O(n).', sig: 'is_balanced(root)', one: true, io: 'T',
    sol: c`def is_balanced(root):
    def check(t):                        # height, or None if unbalanced
        if t is None:
            return -1
        a, b = check(t.left), check(t.right)
        if a is None or b is None or abs(a - b) > 1:
            return None
        return 1 + max(a, b)
    return check(root) is not None`, ref: c`def is_balanced(root):
    def h(t):
        return 0 if t is None else 1 + max(h(t.left), h(t.right))
    return root is None or (abs(h(root.left) - h(root.right)) <= 1 and is_balanced(root.left) and is_balanced(root.right))`, gen: 'rand_tree(R, nmax=8)', ex: ['is_balanced([4, 8, 1, None, None, -7, None, None, -7]) is False', 'is_balanced([3, 6, 8, 4, 4, -6, 9]) is True'] }),
  fn({ en: 'For every **internal** node, in inorder, return `(value, balance factor)` where the balance factor is height(right) − height(left), with height −1 for an empty side. One pass.', hi: 'Har **internal** node ke liye, inorder mein, `(value, balance factor)` return karo, balance factor = height(right) − height(left), khaali side ki height −1. Ek pass.', sig: 'balance_factors(root)', one: true, io: 'T',
    sol: c`def balance_factors(root):
    out = []

    def height(t):
        if t is None:
            return -1
        left = height(t.left)
        spot = len(out)
        if t.left or t.right:
            out.append(None)               # its place in inorder
        right = height(t.right)
        if t.left or t.right:
            out[spot] = (t.val, right - left)
        return 1 + max(left, right)

    height(root)
    return out`, gen: 'rand_tree(R)', ex: ['balance_factors([1, 2, 3, 4]) == [(2, -1), (1, -1)]', 'balance_factors([5]) == []'] }),
  fn({ en: 'The tree is **complete**. Count its nodes faster than O(n): compare the length of the leftmost and the rightmost way down; if they are equal, the tree is perfect and has 2ᵈ − 1 nodes, otherwise count both sides. O(log² n).', hi: 'Tree **complete** hai. Nodes O(n) se tez gino: sabse left aur sabse right raaste ki length compare karo; barabar ho to tree perfect hai aur 2ᵈ − 1 nodes, warna dono taraf gino. O(log² n).', sig: 'complete_size(root)', one: true, io: 'T',
    sol: c`def complete_size(root):
    if root is None:
        return 0
    left = right = 0
    a = b = root
    while a:
        a, left = a.left, left + 1
    while b:
        b, right = b.right, right + 1
    if left == right:
        return 2 ** left - 1
    return 1 + complete_size(root.left) + complete_size(root.right)`, gen: 'list(range(R.randint(0, 40)))', ex: ['complete_size([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]) == 13', 'complete_size([0, 1, 2, 3, 4, 5, 6, 7]) == 8'] }),
  fn({ en: 'Return a dict with counts for the tree: `"nodes"`, `"leaves"`, `"left_leaves"` (leaves that are the left child of their parent), `"two_children"` and `"one_child"`.', hi: 'Tree ki gintiyon ka dict return karo: `"nodes"`, `"leaves"`, `"left_leaves"` (leaves jo apne parent ki left child hain), `"two_children"` aur `"one_child"`.', sig: 'census(root)', one: true, io: 'T',
    sol: c`def census(root):
    out = {"nodes": 0, "leaves": 0, "left_leaves": 0, "two_children": 0, "one_child": 0}

    def visit(t, is_left):
        if t is None:
            return
        kids = (t.left is not None) + (t.right is not None)
        out["nodes"] += 1
        if kids == 0:
            out["leaves"] += 1
            out["left_leaves"] += is_left
        else:
            out["two_children" if kids == 2 else "one_child"] += 1
        visit(t.left, True)
        visit(t.right, False)

    visit(root, False)
    return out`, gen: 'rand_tree(R)', ex: ['census([1, 2, 3, 4]) == {"nodes": 4, "leaves": 2, "left_leaves": 1, "two_children": 1, "one_child": 1}'] }),
  fn({ en: 'Return the sum of all leaves that are a left child.', hi: 'Un saari leaves ka jod jo left child hain.', sig: 'sum_of_left_leaves(root)', one: true, io: 'T',
    sol: c`def sum_of_left_leaves(root):
    if root is None:
        return 0
    left = root.left
    if left and left.left is None and left.right is None:
        return left.val + sum_of_left_leaves(root.right)
    return sum_of_left_leaves(left) + sum_of_left_leaves(root.right)`, ref: c`def sum_of_left_leaves(root):
    def go(t, left):
        if t is None:
            return 0
        if t.left is None and t.right is None:
            return t.val if left else 0
        return go(t.left, True) + go(t.right, False)
    return go(root, False)`, gen: 'rand_tree(R)', ex: ['sum_of_left_leaves([-9, 9, -9, None, None, -5, None, 2, None, -5]) == 4', 'sum_of_left_leaves([4, -4, 3, None, None, 9]) == 5'] }),
  fn({ en: 'Return `(E, I)`: E is the sum of the depths of all leaves, I the sum of the depths of all internal nodes. For full trees check E = I + n − 1.', hi: '`(E, I)` return karo: E saari leaves ki depths ka jod, I saare internal nodes ki depths ka jod. Full trees ke liye E = I + n − 1 jaancho.', sig: 'path_sums(root)', one: true, io: 'T',
    sol: c`def path_sums(root):
    def go(t, d):
        if t is None:
            return 0, 0
        if t.left is None and t.right is None:
            return d, 0
        e1, i1 = go(t.left, d + 1)
        e2, i2 = go(t.right, d + 1)
        return e1 + e2, i1 + i2 + d
    return go(root, 0)`, gen: 'rand_tree(R)', ex: ['path_sums([1, 2, 3, 4, 5]) == (5, 1)', 'path_sums([]) == (0, 0)'] }),
  fn({ en: 'For n ≥ 1 nodes return `(smallest height, largest height, most leaves)` of a binary tree, without loops over trees: use the formulas.', hi: 'n ≥ 1 nodes ke binary tree ke liye `(sabse kam height, sabse zyada height, sabse zyada leaves)` return karo, trees par loop ke bina: formulas use karo.', sig: 'shape_limits(n)', one: true, hint: ['The flattest tree is complete: its height is floor(log2 n). It also has the most leaves: (n + 1) // 2.', 'Sabse chapta tree complete hai: height floor(log2 n). Sabse zyada leaves bhi usi mein: (n + 1) // 2.'],
    sol: c`def shape_limits(n):
    return n.bit_length() - 1, n - 1, (n + 1) // 2`, ref: c`def shape_limits(n):
    from functools import lru_cache

    @lru_cache(None)
    def go(k):                     # (min height, max height, max leaves)
        if k == 0:
            return -1, -1, 0
        if k == 1:
            return 0, 0, 1
        options = [(go(a), go(k - 1 - a)) for a in range(k)]
        return (min(1 + max(x[0], y[0]) for x, y in options), max(1 + max(x[1], y[1]) for x, y in options),
                max(x[2] + y[2] for x, y in options))
    return go(n)`, gen: 'R.randint(1, 40)', ex: ['shape_limits(7) == (2, 6, 4)', 'shape_limits(1) == (0, 0, 1)', 'shape_limits(8) == (3, 7, 4)'] }),

  h('Practice: comparing trees', 'Practice: trees compare karna'),
  fn({ en: 'Do the trees have the same shape and the same values?', hi: 'Kya trees ka shape aur values same hain?', sig: 'is_same_tree(p, q)', io: 'TT',
    sol: c`def is_same_tree(p, q):
    if p is None or q is None:
        return p is q
    return p.val == q.val and is_same_tree(p.left, q.left) and is_same_tree(p.right, q.right)`, gen: 'R.choice([(lambda t: (t, t[:]))(rand_tree(R)), (rand_tree(R, nmax=3, lo=1, hi=2), rand_tree(R, nmax=3, lo=1, hi=2))])', ex: ['is_same_tree([-1, -3, 9, None, 4], [-1, -3, 9, None, 4]) is True', 'is_same_tree([1, 2], [1, None, 1]) is False'] }),
  fn({ en: 'Is the tree a mirror image of itself?', hi: 'Kya tree khud ki mirror image hai?', sig: 'is_symmetric(root)', one: true, io: 'T',
    sol: c`def is_symmetric(root):
    def mirrored(a, b):
        if a is None or b is None:
            return a is b
        return a.val == b.val and mirrored(a.left, b.right) and mirrored(a.right, b.left)
    return root is None or mirrored(root.left, root.right)`, gen: 'R.choice([rand_tree(R, nmax=4, lo=1, hi=2), (lambda x, a, b: [x, a, a, b, None, None, b])(1, 2, R.randint(1, 3)), (lambda a, b, c: [9, a, a, b, c, c, b])(1, R.randint(1, 3), 3), [1, 2, 2, None, 3, None, 3]])', ex: ['is_symmetric([2, 1, None, 1, None, None, 2]) is False', 'is_symmetric([9, 1, 1, 1, 3, 3, 1]) is True'] }),
  fn({ en: 'Swap left and right at every node and return the root.', hi: 'Har node par left aur right swap karo aur root return karo.', sig: 'invert_tree(root)', one: true, io: 'T', out: 'T',
    sol: c`def invert_tree(root):
    if root:
        root.left, root.right = invert_tree(root.right), invert_tree(root.left)
    return root`, gen: 'rand_tree(R)', ex: ['invert_tree([2, 0, 0, 1, -6, -6]) == [2, 0, 0, None, -6, -6, 1]', 'invert_tree([-1, -9, -7]) == [-1, -7, -9]'] }),
  fn({ en: 'Is there a node in `root` whose complete subtree equals the (non-empty) tree `sub`?', hi: 'Kya `root` mein aisa node hai jiska poora subtree (non-empty) tree `sub` ke barabar hai?', sig: 'is_subtree(root, sub)', io: 'TT',
    sol: c`def is_subtree(root, sub):
    def same(a, b):
        if a is None or b is None:
            return a is b
        return a.val == b.val and same(a.left, b.left) and same(a.right, b.right)
    return root is not None and (same(root, sub) or is_subtree(root.left, sub) or is_subtree(root.right, sub))`, gen: '(rand_tree(R, R.randint(1, 9), lo=1, hi=3), rand_tree(R, R.randint(1, 3), lo=1, hi=3))', n: 50, ex: ['is_subtree([3, 2, 1, None, None, 1, 3, 3], [1, 1, 1]) is False', 'is_subtree([3, 3, 2, None, 1], [2]) is True'] }),
  fn({ en: 'A flip swaps the two subtrees of one node. Can tree a be turned into tree b with some flips? (All values in a tree are different.)', hi: 'Flip ek node ke dono subtrees swap karta hai. Kya kuch flips se tree a, tree b ban sakta hai? (Ek tree mein saari values alag.)', sig: 'flip_equiv(a, b)', io: 'TT',
    sol: c`def flip_equiv(a, b):
    if a is None or b is None:
        return a is b
    if a.val != b.val:
        return False
    return (flip_equiv(a.left, b.left) and flip_equiv(a.right, b.right)
            or flip_equiv(a.left, b.right) and flip_equiv(a.right, b.left))`, gen: 'R.choice([([1, 2, 3, 4, 5, 6, None], R.choice([[1, 3, 2, None, 6, 4, 5], [1, 2, 3, 5, 4, None, 6], [1, 3, 2, 4, 5, 6]])), ([1, 2], R.choice([[1, None, 2], [2, 1], [1, 2]]))])', ex: ['flip_equiv([1, 2, 3, 4, 5, 6, None], [1, 3, 2, 4, 5, 6]) is False', 'flip_equiv([1, 2], [1, None, 2]) is True'] }),
  fn({ en: 'Read the leaves of each tree from left to right. Are the two sequences equal?', hi: 'Har tree ki leaves left se right padho. Kya dono sequences barabar hain?', sig: 'leaf_similar(a, b)', io: 'TT',
    sol: c`def leaf_similar(a, b):
    def leaves(t):
        if t:
            if t.left is None and t.right is None:
                yield t.val
            yield from leaves(t.left)
            yield from leaves(t.right)
    return list(leaves(a)) == list(leaves(b))`, gen: '(rand_tree(R, R.randint(1, 5), lo=1, hi=2), rand_tree(R, R.randint(1, 5), lo=1, hi=2))', n: 40, ex: ['leaf_similar([1, 1, 1, None, 2, None, 1], [1, None, 1]) is False', 'leaf_similar([1, 2], [1, 1, None, 2]) is True'] }),
  fn({ en: 'Do all nodes have the same value?', hi: 'Kya saare nodes ki value same hai?', sig: 'is_unival_tree(root)', one: true, io: 'T',
    sol: c`def is_unival_tree(root):
    def all_are(t, v):
        return t is None or (t.val == v and all_are(t.left, v) and all_are(t.right, v))
    return all_are(root, root.val)`, gen: 'rand_tree(R, R.randint(1, 4), lo=1, hi=2)', ex: ['is_unival_tree([2, 1, 2, None, None, None, 2]) is False', 'is_unival_tree([1, 1, None, None, 1]) is True'] }),

  h('Practice: shape and position', 'Practice: shape aur position'),
  fn({ en: 'Is the tree complete? In a breadth-first walk that also puts empty children in the queue, no node may come after the first gap.', hi: 'Kya tree complete hai? Aisi breadth-first walk mein jo khaali children bhi queue mein daale, pehli khaali jagah ke baad koi node nahi aana chahiye.', sig: 'is_complete_tree(root)', one: true, io: 'T',
    sol: c`from collections import deque

def is_complete_tree(root):
    q = deque([root])
    while q[0]:
        node = q.popleft()
        q.append(node.left)
        q.append(node.right)
    return not any(q)                    # behind the first gap everything must be empty`, ref: c`def is_complete_tree(root):
    slots = []
    def go(t, i):
        if t:
            slots.append(i)
            go(t.left, 2 * i + 1)
            go(t.right, 2 * i + 2)
    go(root, 0)
    return max(slots) == len(slots) - 1`, gen: 'R.choice([rand_tree(R, R.randint(1, 5)), list(range(1, R.randint(2, 12)))])', n: 40, ex: ['is_complete_tree([-6, 7, 2, None, None, 7, None, None, -1]) is False', 'is_complete_tree([1, 2, 3, 4, 5, 6, 7]) is True'] }),
  fn({ en: 'The width of a level is the distance from its leftmost to its rightmost node, gaps in between counted. Return the largest width. Use level numbers 2i + 1 and 2i + 2.', hi: 'Level ki width = sabse left se sabse right node tak, beech ki khaali jagah ginkar. Sabse badi width return karo. Level numbers 2i + 1 aur 2i + 2 use karo.', sig: 'width_of_tree(root)', one: true, io: 'T',
    sol: c`def width_of_tree(root):
    row, best = [(root, 0)], 0
    while row:
        first = row[0][1]
        best = max(best, row[-1][1] - first + 1)
        row = [(ch, 2 * (i - first) + k) for t, i in row
               for ch, k in ((t.left, 1), (t.right, 2)) if ch]       # subtract first: small numbers
    return best`, ref: c`def width_of_tree(root):
    rows = {}
    def go(t, i, d):
        if t:
            rows.setdefault(d, []).append(i)
            go(t.left, 2 * i + 1, d + 1)
            go(t.right, 2 * i + 2, d + 1)
    go(root, 0, 0)
    return max(max(r) - min(r) + 1 for r in rows.values())`, gen: 'rand_tree(R, R.randint(1, 12))', ex: ['width_of_tree([-2, -8, -9, -8, 2, None, -6, -6, -3, -1, -6]) == 4', 'width_of_tree([5, 1, -4, None, None, 5]) == 2'] }),
  fn({ en: 'Two nodes are cousins if they have the same depth but different parents. The values are different; x and y are in the tree. Are they cousins?', hi: 'Do nodes cousins hain agar depth same ho par parents alag. Values alag hain; x aur y tree mein hain. Kya wo cousins hain?', sig: 'is_cousins(root, x, y)', io: 'T',
    sol: c`def is_cousins(root, x, y):
    where = {}

    def visit(t, parent, depth):
        if t:
            where[t.val] = (depth, parent)
            visit(t.left, t.val, depth + 1)
            visit(t.right, t.val, depth + 1)

    visit(root, None, 0)
    return where[x][0] == where[y][0] and where[x][1] != where[y][1]`, gen: '(lambda t: (lambda v: (t, *R.sample(v, 2)))([i + 1 for i in range(len(t)) if t[i] is not None]))([None if v is None else i + 1 for i, v in enumerate(rand_tree(R, R.randint(3, 9)))])', ex: ['is_cousins([1, 2, 3, None, 5, None, None, 8, 9], 5, 3) is False', 'is_cousins([1, 2, 3, 4, 5, 6], 4, 6) is True'] }),
  fn({ en: 'A node is good if no node on the way from the root to it has a greater value. Count the good nodes. Pass the largest value so far **down**.', hi: 'Node accha hai agar root se us tak ke raaste mein kisi node ki value usse badi na ho. Acche nodes gino. Ab tak ki sabse badi value **neeche** bhejo.', sig: 'good_nodes(root)', one: true, io: 'T',
    sol: c`def good_nodes(root):
    def count(t, top):
        if t is None:
            return 0
        top = max(top, t.val)
        return (t.val == top) + count(t.left, top) + count(t.right, top)
    return count(root, float("-inf"))`, gen: 'rand_tree(R, R.randint(1, 10))', ex: ['good_nodes([3, -8, 0, -2, -7, None, 9, -9, None, -7, -7]) == 2', 'good_nodes([-8, 7, -4, None, -6, -1]) == 4'] }),
  fn({ en: 'Return the sum of the values on the deepest level.', hi: 'Sabse gehre level ki values ka jod return karo.', sig: 'deepest_leaves_sum(root)', one: true, io: 'T',
    sol: c`def deepest_leaves_sum(root):
    row = [root]
    while row:
        total = sum(t.val for t in row)
        row = [ch for t in row for ch in (t.left, t.right) if ch]
    return total`, gen: 'rand_tree(R, R.randint(1, 10))', ex: ['deepest_leaves_sum([-2, 4, -5, -6, None, 8, 0, None, None, 2, 6]) == 8', 'deepest_leaves_sum([0, -6, -7, 3, -7, 8, -2]) == 2'] }),
  fn({ en: 'Return the sum of the nodes whose grandparent (parent of the parent) has an even value.', hi: 'Un nodes ka jod jinke grandparent (parent ka parent) ki value even hai.', sig: 'sum_even_grandparent(root)', one: true, io: 'T',
    sol: c`def sum_even_grandparent(root):
    def go(t, parent, grand):
        if t is None:
            return 0
        mine = t.val if grand is not None and grand % 2 == 0 else 0
        return mine + go(t.left, t.val, parent) + go(t.right, t.val, parent)
    return go(root, None, None)`, gen: 'rand_tree(R, R.randint(1, 12), lo=1)', ex: ['sum_even_grandparent([6, 6, 7, None, 4, 1, 4, None, None, None, 7]) == 9', 'sum_even_grandparent([2, 4, 4, 6, None, 1, 6]) == 13'] }),

  h('Practice: answers from the children', 'Practice: children se jawab'),
  fn({ en: 'The tilt of a node is |sum of its left subtree − sum of its right subtree|. Return the sum of all tilts. O(n): return sums upwards, collect tilts on the way.', hi: 'Node ka tilt = |left subtree ka jod − right subtree ka jod|. Saare tilts ka jod return karo. O(n): sums upar bhejo, tilts raaste mein jamaa karo.', sig: 'find_tilt(root)', one: true, io: 'T',
    sol: c`def find_tilt(root):
    total = 0

    def subtree_sum(t):
        nonlocal total
        if t is None:
            return 0
        a, b = subtree_sum(t.left), subtree_sum(t.right)
        total += abs(a - b)
        return a + b + t.val

    subtree_sum(root)
    return total`, gen: 'rand_tree(R)', ex: ['find_tilt([5, 7, 8, None, -4, -4, 7, None, 9, None, 0]) == 26', 'find_tilt([0, 1, 3, None, None, 9]) == 20'] }),
  fn({ en: 'Return all subtree sums that occur most often, in any order.', hi: 'Sabse zyada baar aane wale saare subtree sums, kisi bhi kram mein, return karo.', sig: 'frequent_tree_sum(root)', one: true, io: 'T', mode: 'sorted',
    sol: c`from collections import Counter

def frequent_tree_sum(root):
    count = Counter()

    def total(t):
        if t is None:
            return 0
        s = t.val + total(t.left) + total(t.right)
        count[s] += 1
        return s

    total(root)
    top = max(count.values(), default=0)
    return [s for s, k in count.items() if k == top]`, gen: 'rand_tree(R, lo=-3, hi=3)', cases: '[[-1, 0, 2, 1, None, None, None, None, 2], [-1, -3, 1, 0, -1, -2]]' }),
  fn({ en: 'Call a node **even-handed** if the numbers of nodes in its left and right subtrees differ by at most `d`. Return the values (in preorder) of the nodes that are **not** even-handed although all nodes below them are. O(n).', hi: 'Node **barabari wala** hai agar uske left aur right subtrees ke nodes ki ginti ka farak zyada se zyada `d` ho. Un nodes ki values (preorder mein) return karo jo **nahi** hain jabki unke neeche ke saare hain. O(n).', sig: 'lowest_uneven(root, d)', io: 'T',
    sol: c`def lowest_uneven(root, d):
    found = []

    def visit(t):
        """(size, is everything in this subtree even-handed?)"""
        if t is None:
            return 0, True
        spot = len(found)
        found.append(None)                      # keep preorder
        a, ok_a = visit(t.left)
        b, ok_b = visit(t.right)
        fair = abs(a - b) <= d
        if ok_a and ok_b and not fair:
            found[spot] = t.val
        return a + b + 1, ok_a and ok_b and fair

    visit(root)
    return [v for v in found if v is not None]`, ref: c`def lowest_uneven(root, d):
    def size(t):
        return 0 if t is None else 1 + size(t.left) + size(t.right)
    def fair(t):
        return abs(size(t.left) - size(t.right)) <= d
    def nodes(t):
        return [] if t is None else [t] + nodes(t.left) + nodes(t.right)
    return [t.val for t in nodes(root) if not fair(t) and all(fair(u) for u in nodes(t)[1:])]`, gen: '(rand_tree(R, nmax=14), R.randint(0, 3))', n: 40, ex: ['lowest_uneven([1, 2, None, 3, None, 4], 1) == [2]', 'lowest_uneven([1, 2, 3], 0) == []'] }),
  fn({ en: 'Return a dict value → **number of descendants** (without the node itself). All values are different.', hi: 'Dict value → **descendants ki ginti** (node khud ke bina) return karo. Saari values alag.', sig: 'descendants(root)', one: true, io: 'T',
    sol: c`def descendants(root):
    out = {}

    def size(t):
        if t is None:
            return 0
        below = size(t.left) + size(t.right)
        out[t.val] = below
        return below + 1

    size(root)
    return out`, gen: '[None if v is None else i for i, v in enumerate(rand_tree(R))]', ex: ['descendants([10, 5, 7, 1]) == {10: 3, 5: 1, 7: 0, 1: 0}'] }),

  h('Practice: changing trees', 'Practice: trees badalna'),
  fn({ en: 'The values are 0 and 1. Remove every subtree that contains no 1, and return the root (or None).', hi: 'Values 0 aur 1 hain. Har subtree jisme koi 1 nahi, hatao, aur root (ya None) return karo.', sig: 'prune_tree(root)', one: true, io: 'T', out: 'T',
    sol: c`def prune_tree(root):
    if root is None:
        return None
    root.left, root.right = prune_tree(root.left), prune_tree(root.right)
    if root.val == 0 and root.left is None and root.right is None:
        return None                       # nothing useful is left here
    return root`, gen: 'rand_tree(R, lo=0, hi=1)', ex: ['prune_tree([0, 1, 0, 0, None, 1]) == [0, 1, 0, None, None, 1]', 'prune_tree([0, 0, 0, None, None, 0]) == []'] }),
  fn({ en: 'Delete all leaves with value `target`; nodes that become such leaves are deleted too. Return the root.', hi: 'Value `target` wali saari leaves delete karo; jo nodes aisi leaves ban jaayen wo bhi. Root return karo.', sig: 'remove_leaf_nodes(root, target)', io: 'T', out: 'T',
    sol: c`def remove_leaf_nodes(root, target):
    if root is None:
        return None
    root.left = remove_leaf_nodes(root.left, target)
    root.right = remove_leaf_nodes(root.right, target)
    if root.val == target and root.left is None and root.right is None:
        return None
    return root`, gen: '(rand_tree(R, lo=1, hi=3), R.randint(1, 3))', ex: ['remove_leaf_nodes([1, None, 3, None, 2], 1) == [1, None, 3, None, 2]', 'remove_leaf_nodes([2, None, 2], 1) == [2, None, 2]'] }),
  fn({ en: 'Delete the nodes whose values are in `to_delete` (all values are different). Return the values of the **roots** of the remaining trees, in any order.', hi: 'Jin nodes ki values `to_delete` mein hain unhe delete karo (saari values alag). Bache hue trees ke **roots** ki values, kisi bhi kram mein, return karo.', sig: 'forest_roots(root, to_delete)', io: 'T.', mode: 'sorted',
    sol: c`def forest_roots(root, to_delete):
    gone, roots = set(to_delete), []

    def visit(t, has_parent):
        if t is None:
            return
        stays = t.val not in gone
        if stays and not has_parent:
            roots.append(t.val)           # nobody above it: a new tree starts here
        visit(t.left, stays)
        visit(t.right, stays)

    visit(root, False)
    return roots`, gen: '(lambda t: (t, R.sample([v for v in t if v is not None], R.randint(0, 3)) if sum(v is not None for v in t) >= 3 else []))([None if v is None else i for i, v in enumerate(rand_tree(R))])', cases: '[([0, 1, 2, None, None, None, 6, None, 8], []), ([0, 1, 2, 3], [0, 2, 1])]' }),
  fn({ en: '**Make it full.** Many algorithms are simpler if every real node has exactly two children. Give every real node its missing children as leaves with the value `"-"` (an empty tree becomes the single leaf `"-"`). A tree with n nodes gets exactly n + 1 such leaves.', hi: '**Full banao.** Kai algorithms saade ho jaate hain jab har asli node ke bilkul do children hon. Har asli node ko uske na hone wale children value `"-"` ki leaves ke roop mein do (khaali tree ek akeli leaf `"-"` banta hai). n nodes wale tree mein bilkul n + 1 aisi leaves judti hain.', sig: 'make_full(root)', one: true, io: 'T', out: 'T',
    sol: c`def make_full(root):
    if root is None:
        return TreeNode("-")
    root.left, root.right = make_full(root.left), make_full(root.right)
    return root`, gen: 'rand_tree(R)', ex: ['make_full([1, None, 2]) == [1, "-", 2, None, None, "-", "-"]', 'make_full([]) == ["-"]'] }),
  fn({ en: 'Insert a row of nodes with value `val` at depth `depth` (root = depth 1). Old left subtrees hang under the new left nodes, old right subtrees under the new right ones. For depth 1 the old tree becomes the left child of a new root.', hi: 'Depth `depth` (root = depth 1) par value `val` ke nodes ki row daalo. Purane left subtrees naye left nodes ke neeche, purane right subtrees naye right ke neeche. Depth 1 par purana tree naye root ka left child banta hai.', sig: 'add_one_row(root, val, depth)', io: 'T', out: 'T',
    sol: c`def add_one_row(root, val, depth):
    if depth == 1:
        return TreeNode(val, root)
    row = [root]
    for _ in range(depth - 2):                 # go to the row just above
        row = [ch for t in row for ch in (t.left, t.right) if ch]
    for t in row:
        t.left = TreeNode(val, t.left, None)
        t.right = TreeNode(val, None, t.right)
    return root`, gen: '(lambda t: (t, 0, R.randint(1, 1 + max(1, len(t).bit_length() - 1))))(rand_tree(R, R.randint(1, 9), lo=1))', ex: ['add_one_row([2, None, 2, 7], 0, 1) == [0, 2, None, None, 2, 7]', 'add_one_row([3, 6], 0, 1) == [0, 3, None, 6]'] }),
  fn({ en: 'Turn the tree **in place** into a chain: every left child is None and the right links give the preorder. O(1) extra memory is possible: hang the right subtree behind the last node of the left one.', hi: 'Tree ko **wahin** chain banao: har left child None aur right links preorder den. O(1) extra memory sambhav hai: right subtree ko left ke aakhri node ke peeche latkao.', sig: 'flatten_tree(root)', one: true, io: 'T', out: 'T',
    sol: c`def flatten_tree(root):
    node = root
    while node:
        if node.left:
            last = node.left
            while last.right:
                last = last.right
            last.right = node.right             # preorder: left tree, then right tree
            node.left, node.right = None, node.left
        node = node.right
    return root`, ref: c`def flatten_tree(root):
    vals = []
    def go(t):
        if t:
            vals.append(t.val)
            go(t.left)
            go(t.right)
    go(root)
    head = None
    for v in reversed(vals):
        head = TreeNode(v, None, head)
    return head`, gen: 'rand_tree(R)', ex: ['flatten_tree([1, -5, None, None, -2]) == [1, None, -5, None, -2]', 'flatten_tree([2, None, -5]) == [2, None, -5]'] }),
  prog({ en: '**Tree report.** Read a tree in level order (numbers and `None`). Print four lines: `nodes: a`, `height: b`, `leaves: c`, `balanced: yes` or `no`.', hi: '**Tree report.** Level order mein tree padho (numbers aur `None`). Chaar lines print karo: `nodes: a`, `height: b`, `leaves: c`, `balanced: yes` ya `no`.',
    sol: c`values = input().split()
kids, queue, i = {}, [0], 1
for v in queue:
    kids[v] = []
    for _ in range(2):
        if i < len(values) and values[i] != "None":
            kids[v].append(i)
            queue.append(i)
        else:
            kids[v].append(None)
        i += 1

def look(v):
    """(height, balanced?)"""
    if v is None:
        return -1, True
    (a, x), (b, y) = look(kids[v][0]), look(kids[v][1])
    return 1 + max(a, b), x and y and abs(a - b) <= 1

height, balanced = look(0)
print("nodes:", len(queue))
print("height:", height)
print("leaves:", sum(k == [None, None] for k in kids.values()))
print("balanced:", "yes" if balanced else "no")`, inputs: ['3 9 20 None None 15 7', '1 2 None 3'], gen: '" ".join(str(v) for v in rand_tree(R, R.randint(1, 9), lo=1))' }),
);
