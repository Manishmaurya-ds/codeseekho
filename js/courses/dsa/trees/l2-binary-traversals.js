// DSA › Trees › 2. Binary trees and their traversals. Original lesson written for CodeSeekho.
import { c, p, h, tip, warn, ex, quiz, mcq, out, fn, cls, prog, lesson } from '../kit.js';

const PNODE = c`class Node:
    """A binary tree node that also knows its parent."""

    def __init__(self, val, parent=None):
        self.val, self.parent, self.left, self.right = val, parent, None, None
`;
const PBUILD = c`def build(values):
    """Level order with None for gaps, like [1, 2, 3, None, 4]. Returns the root (or None)."""
    if not values:
        return None
    root = Node(values[0])
    queue, i = [root], 1
    for node in queue:
        for side in ("left", "right"):
            if i < len(values) and values[i] is not None:
                child = Node(values[i], node)
                setattr(node, side, child)
                queue.append(child)
            i += 1
    return root
`;
const withParents = (stub, sol, runner) => ({
  starter: `${PNODE}\n\n${stub.trim()}\n\n\n# test helpers: leave this part as it is\n${PBUILD}\n\n${runner.trim()}\n`,
  sol: `${PNODE}\n\n${sol.trim()}\n\n\n${PBUILD}\n\n${runner.trim()}`,
});

export default lesson('binary-tree-traversals', 'Binary trees and their traversals', 'Binary trees aur unke traversals',
  p(`In a **binary tree** every node has at most two children, and they have fixed names: **left** and **right**. "Only a left child" and "only a right child" are different trees.

Why are they so important? Because a yes/no question has two answers. A binary tree can guide you: *smaller → go left, bigger → go right* (search trees), *yes → left, no → right* (decision trees, the base of random forests in machine learning), *left number, operator, right number* (expressions).

**Special shapes, with their names**

| Name | Meaning |
|---|---|
| full (or proper) | every node has 0 or 2 children |
| complete | all levels are full, except perhaps the last, which is filled from the left |
| perfect | all levels completely full: 2^(h+1) − 1 nodes for height h |
| balanced | left and right heights differ by at most 1 at every node |

**In code** a node is a tiny object with a value and two links. An empty tree is simply \`None\`. Our exercises use the class \`TreeNode(val, left, right)\`, the usual form in interviews. A tree is written as a list in level order, with \`None\` for gaps: \`[1, 2, 3, None, 4]\` means 1 has the children 2 and 3, and 2 has only a right child, 4.`,
    `**Binary tree** mein har node ke zyada se zyada do children hote hain, aur unke naam tay hain: **left** aur **right**. "Sirf left child" aur "sirf right child" alag trees hain.

Ye itne zaroori kyun? Kyunki haan/nahi sawaal ke do jawab hote hain. Binary tree raasta dikha sakta hai: *chhota → left, bada → right* (search trees), *haan → left, nahi → right* (decision trees, machine learning ke random forests ki neev), *left number, operator, right number* (expressions).

**Khaas shapes, naam ke saath**

| Naam | Matlab |
|---|---|
| full (ya proper) | har node ke 0 ya 2 children |
| complete | saare levels bhare, shayad aakhri ke alawa, jo left se bharta hai |
| perfect | saare levels poore bhare: height h ke liye 2^(h+1) − 1 nodes |
| balanced | har node par left aur right heights ka farak zyada se zyada 1 |

**Code mein** node ek chhota object hai: value aur do links. Khaali tree bas \`None\` hai. Hamare exercises class \`TreeNode(val, left, right)\` use karte hain, jo interviews mein aam hai. Tree level order ki list mein likha jaata hai, khaali jagah par \`None\`: \`[1, 2, 3, None, 4]\` matlab 1 ke children 2 aur 3, aur 2 ka sirf right child 4.`),

  h('Three depth-first orders', 'Teen depth-first kram'),
  p(`At each node there are three jobs: visit the **node** (N), do the **left** tree (L), do the **right** tree (R). Left always comes before right; the name says when the node itself is visited.

| Order | Jobs | Typical use |
|---|---|---|
| **pre**order | N L R | copy a tree, save it to a file |
| **in**order | L N R | gives a search tree in **sorted** order |
| **post**order | L R N | the node needs results of its children: height, size, value of an expression |

A trick for paper: draw a line around the whole tree, starting at the left of the root and hugging every node. Each node is passed three times: on its **left** side, from **below**, on its **right** side. Write it down at the first pass: preorder. Second: inorder. Third: postorder. This walk around is called an **Euler tour**.`,
    `Har node par teen kaam hain: **node** dekho (N), **left** tree karo (L), **right** tree karo (R). Left hamesha right se pehle; naam batata hai ki khud node kab dekha jaata hai.

| Kram | Kaam | Aam use |
|---|---|---|
| **pre**order | N L R | tree copy karna, file mein save karna |
| **in**order | L N R | search tree ko **sorted** kram mein deta hai |
| **post**order | L R N | node ko children ke results chahiye: height, size, expression ki value |

Kaagaz ki trick: poore tree ke charon taraf line kheencho, root ke left se shuru karke har node se chipakte hue. Har node teen baar milta hai: **left** taraf, **neeche** se, **right** taraf. Pehli baar mein likho: preorder. Doosri: inorder. Teesri: postorder. Is chakkar ko **Euler tour** kehte hain.`),
  ex('Recursive traversals', 'Recursive traversals', c`class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val, self.left, self.right = val, left, right

#         F
#       /   \
#      B     G
#     / \     \
#    A   D     I
root = TreeNode("F",
                TreeNode("B", TreeNode("A"), TreeNode("D")),
                TreeNode("G", None, TreeNode("I")))

def preorder(t):
    return [t.val] + preorder(t.left) + preorder(t.right) if t else []

def inorder(t):
    return inorder(t.left) + [t.val] + inorder(t.right) if t else []

def postorder(t):
    return postorder(t.left) + postorder(t.right) + [t.val] if t else []

print("pre :", *preorder(root))
print("in  :", *inorder(root))
print("post:", *postorder(root))`,
    `- An empty tree gives an empty list: that is the base case, and it makes the code short, because we never have to ask "is there a left child?".
- Read \`inorder\` aloud: "everything on the left, then me, then everything on the right". The letters come out sorted, because this tree is a search tree.
- Adding lists copies them. For big trees, append to one shared list instead (as in the next example): that is O(n).`,
    `- Khaali tree khaali list deta hai: yahi base case hai, aur isse code chhota rehta hai, kyunki "kya left child hai?" kabhi poochna nahi padta.
- \`inorder\` zor se padho: "left ka sab, phir main, phir right ka sab". Letters sorted aate hain, kyunki ye search tree hai.
- Lists jodna copy karta hai. Bade trees ke liye ek saanjhi list mein append karo (agle example jaisa): wo O(n) hai.`),
  ex('Inorder without recursion', 'Recursion ke bina inorder', c`class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val, self.left, self.right = val, left, right

root = TreeNode(4, TreeNode(2, TreeNode(1), TreeNode(3)), TreeNode(6, TreeNode(5)))

def inorder(root):
    out, stack, node = [], [], root
    while node or stack:
        while node:                    # go left as far as possible
            stack.append(node)         # these nodes still wait for their own turn
            node = node.left
        node = stack.pop()             # nothing smaller is left: visit it
        out.append(node.val)
        node = node.right              # then its right tree, in the same way
    return out

print(inorder(root))`,
    `- My stack holds "nodes whose left side is in progress, and who haven't been visited yet".
- After popping a node we visit it and step into its right subtree; the outer loop repeats the same dive to the left there.
- Each node is pushed and popped once: O(n) time. The stack is never deeper than the height of the tree.`,
    `- Mere stack mein "wo nodes hain jinki left side chal rahi hai, aur jo abhi visit nahi hue".
- Node pop karke hum use visit karte hain aur uske right subtree mein jaate hain; bahar ka loop wahan wahi left ki dubki dohraata hai.
- Har node ek baar push aur pop: O(n) time. Stack kabhi tree ki height se gehra nahi.`),

  h('Level order and the array picture', 'Level order aur array wali tasveer'),
  p(`Number the nodes level by level: the root gets **0**; the left child of i gets **2i + 1**, the right child **2i + 2**. Going up: the parent of i is **(i − 1) // 2**. So a tree can live in a plain array without any links: node i is stored in slot i.

For a **complete** tree this is perfect (no holes; heaps do exactly this). For a thin, chain-like tree it's terrible: 20 nodes in a chain to the right need more than a million slots.`,
    `Nodes ko level by level number do: root ko **0**; i ke left child ko **2i + 1**, right child ko **2i + 2**. Upar jaana: i ka parent **(i − 1) // 2**. Yaani tree bina links ke ek saade array mein reh sakta hai: node i slot i mein.

**Complete** tree ke liye ye perfect hai (koi khaali jagah nahi; heaps bilkul yahi karte hain). Patle, chain jaise tree ke liye bahut bura: right ki taraf 20 nodes ki chain ko das lakh se zyada slots chahiye.`),
  ex('Level by level with a queue', 'Queue ke saath level by level', c`from collections import deque

class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val, self.left, self.right = val, left, right

root = TreeNode(3, TreeNode(9), TreeNode(20, TreeNode(15), TreeNode(7)))

def levels(root):
    out, q = [], deque([root] if root else [])
    while q:
        row = []
        for _ in range(len(q)):        # the queue holds exactly one level now
            node = q.popleft()
            row.append(node.val)
            if node.left:
                q.append(node.left)
            if node.right:
                q.append(node.right)
        out.append(row)
    return out

print(levels(root))`,
    `- The line \`for _ in range(len(q))\` freezes the size of the current level before children are added. That one line separates the levels.
- With this skeleton you can solve a whole family of problems: right side view, zigzag, average per level, largest per level, next pointers.`,
    `- Line \`for _ in range(len(q))\` children judne se pehle current level ka size pakka kar deti hai. Yahi ek line levels ko alag karti hai.
- Is dhaanche se problems ka poora parivaar hal hota hai: right side view, zigzag, har level ka ausat, har level ka sabse bada, next pointers.`),
  tip(`Choose the order by asking who needs whom: child needs information from its parent → preorder (pass it down). Parent needs results of its children → postorder (return it up). Something about rows → level order.`,
    `Kram chunne ke liye poochho kisko kiski zaroorat hai: child ko parent se jaankari chahiye → preorder (neeche bhejo). Parent ko children ke results chahiye → postorder (upar return karo). Rows ki baat hai → level order.`),
  warn(`Test for the empty tree first. \`root.left\` on \`None\` gives \`AttributeError: 'NoneType' object has no attribute 'left'\`: the most frequent tree error.`,
    `Pehle khaali tree jaancho. \`None\` par \`root.left\` \`AttributeError: 'NoneType' object has no attribute 'left'\` deta hai: trees ki sabse aam galti.`),

  quiz(
    mcq('Tree [5, 3, 8, 1, 4, None, 9]. Its inorder?', 'Tree [5, 3, 8, 1, 4, None, 9]. Iska inorder?', ['1 3 4 5 8 9', '5 3 1 4 8 9', '1 4 3 9 8 5', '5 3 8 1 4 9'], 0, 'Left, node, right.', 'Left, node, right.'),
    mcq('The same tree: its postorder?', 'Wahi tree: postorder?', ['1 4 3 9 8 5', '1 3 4 5 8 9', '5 3 1 4 8 9', '9 8 4 1 3 5'], 0, 'Left, right, node: the root is last.', 'Left, right, node: root aakhir mein.'),
    mcq('How many nodes has a perfect binary tree of height 4?', 'Height 4 ke perfect binary tree mein kitne nodes?', ['31', '16', '15', '32'], 0, '1 + 2 + 4 + 8 + 16 = 2⁵ − 1.', '1 + 2 + 4 + 8 + 16 = 2⁵ − 1.'),
    mcq('Node number 12 in the array picture (root = 0). Its parent and left child?', 'Array tasveer mein node number 12 (root = 0). Uska parent aur left child?', ['5 and 25', '6 and 24', '5 and 26', '6 and 25'], 0, '(12 − 1) // 2 = 5 and 2 · 12 + 1 = 25.', '(12 − 1) // 2 = 5 aur 2 · 12 + 1 = 25.'),
    mcq('Swap left and right everywhere in tree T to get its mirror M. The preorder of T equals…', 'Tree T mein har jagah left-right badal kar mirror M banao. T ka preorder barabar hai…', [['the postorder of M read backwards', 'M ke postorder ko ulta padhne ke'], ['the preorder of M', 'M ke preorder ke'], ['the inorder of M', 'M ke inorder ke']], 0, 'Postorder of M is (T\'s right, T\'s left, node); reversed: node, left, right.', 'M ka postorder (T ka right, T ka left, node) hai; ulta: node, left, right.'),
    mcq('A **full** binary tree with more than one node: can its preorder be exactly the reverse of its postorder?', 'Ek se zyada nodes wala **full** binary tree: kya uska preorder, postorder ka bilkul ulta ho sakta hai?', [['No: siblings keep the order left, right in both', 'Nahi: siblings dono mein left, right kram rakhte hain'], ['Yes, always', 'Haan, hamesha'], ['Only for three nodes', 'Sirf teen nodes par']], 0, 'Two siblings exist, and reversing would swap them. Only chains can do it.', 'Do siblings hote hi hain, aur ulatne se wo badal jaate. Sirf chains mein ho sakta hai.'),
    mcq('How much extra memory does a recursive traversal use?', 'Recursive traversal kitni extra memory leta hai?', [['O(height) for the waiting calls', 'Intezaar karti calls ke liye O(height)'], ['O(1)', 'O(1)'], ['Always O(n)', 'Hamesha O(n)']], 0, 'About log n in a balanced tree, n in a chain.', 'Balanced tree mein lagbhag log n, chain mein n.'),
  ),

  h('Practice: depth-first orders', 'Practice: depth-first kram'),
  fn({ en: 'Return the preorder values. Use a **stack** instead of recursion: push the right child before the left one.', hi: 'Preorder values return karo. Recursion ki jagah **stack**: right child ko left se pehle push karo.', sig: 'preorder_traversal(root)', one: true, io: 'T',
    sol: c`def preorder_traversal(root):
    out, stack = [], [root]
    while stack:
        node = stack.pop()
        if node:
            out.append(node.val)
            stack.append(node.right)
            stack.append(node.left)      # on top, so it is handled first
    return out`, ref: c`def preorder_traversal(root):
    return [root.val] + preorder_traversal(root.left) + preorder_traversal(root.right) if root else []`, gen: 'rand_tree(R)', ex: ['preorder_traversal([-6, -9, -2, -6, 0, -3]) == [-6, -9, -6, 0, -2, -3]', 'preorder_traversal([-4, 1, 9, 3]) == [-4, 1, 3, 9]'] }),
  fn({ en: 'Return the inorder values, without recursion.', hi: 'Inorder values, recursion ke bina, return karo.', sig: 'inorder_traversal(root)', one: true, io: 'T',
    sol: c`def inorder_traversal(root):
    out, stack, node = [], [], root
    while node or stack:
        while node:
            stack.append(node)
            node = node.left
        node = stack.pop()
        out.append(node.val)
        node = node.right
    return out`, ref: c`def inorder_traversal(root):
    return inorder_traversal(root.left) + [root.val] + inorder_traversal(root.right) if root else []`, gen: 'rand_tree(R)', ex: ['inorder_traversal([6, 7, -5, None, 0, -9, 7]) == [7, 0, 6, -9, -5, 7]', 'inorder_traversal([8, None, 8, -3]) == [8, -3, 8]'] }),
  fn({ en: 'Return the postorder values, without recursion. (Collect node, right, left with a stack and reverse the result.)', hi: 'Postorder values, recursion ke bina, return karo. (Stack se node, right, left jamaa karo aur result ulto.)', sig: 'postorder_traversal(root)', one: true, io: 'T',
    sol: c`def postorder_traversal(root):
    out, stack = [], [root]
    while stack:
        node = stack.pop()
        if node:
            out.append(node.val)
            stack.append(node.left)
            stack.append(node.right)
    return out[::-1]`, ref: c`def postorder_traversal(root):
    return postorder_traversal(root.left) + postorder_traversal(root.right) + [root.val] if root else []`, gen: 'rand_tree(R)', ex: ['postorder_traversal([8, 5, -9, None, None, -9, 7]) == [5, -9, 7, -9, 8]', 'postorder_traversal([2, None, 3, -5]) == [-5, 3, 2]'] }),
  fn({ en: '**Morris traversal**: inorder with O(1) extra memory. For a node with a left tree, find the last node of that left tree (its inorder predecessor) and lend it a temporary link back to the node; on the second visit remove the link. The tree must be unchanged at the end. No recursion, no stack.', hi: '**Morris traversal**: O(1) extra memory mein inorder. Left tree wale node ke liye us left tree ka aakhri node (inorder predecessor) dhoondho aur use node tak ek temporary link do; doosri baar aane par link hatao. Ant mein tree waisa hi hona chahiye. Recursion nahi, stack nahi.', sig: 'morris_inorder(root)', one: true, io: 'T',
    sol: c`def morris_inorder(root):
    out, node = [], root
    while node:
        if node.left is None:
            out.append(node.val)
            node = node.right               # a real child, or a borrowed link back up
            continue
        last = node.left
        while last.right and last.right is not node:
            last = last.right
        if last.right is None:
            last.right = node               # lend the link, then go left
            node = node.left
        else:
            last.right = None               # we came back: repair the tree
            out.append(node.val)
            node = node.right
    return out`, ref: c`def morris_inorder(root):
    return morris_inorder(root.left) + [root.val] + morris_inorder(root.right) if root else []`, gen: 'rand_tree(R, nmax=12)', ex: ['morris_inorder([4, 2, 6, 1, 3, 5]) == [1, 2, 3, 4, 5, 6]'] }),
  fn({ en: 'Return the **Euler tour**: walk around the tree and write a node\'s value every time you pass it: on the way in, between its two subtrees, and on the way out. (So each node appears three times.)', hi: '**Euler tour** return karo: tree ke ird-gird chalo aur node ki value har baar likho jab uske paas se guzro: andar jaate hue, dono subtrees ke beech, aur bahar aate hue. (Yaani har node teen baar.)', sig: 'euler_tour(root)', one: true, io: 'T',
    sol: c`def euler_tour(root):
    out = []

    def walk(t):
        if t:
            out.append(t.val)            # left side: preorder moment
            walk(t.left)
            out.append(t.val)            # from below: inorder moment
            walk(t.right)
            out.append(t.val)            # right side: postorder moment

    walk(root)
    return out`, gen: 'rand_tree(R)', ex: ['euler_tour([1, 2, 3]) == [1, 2, 2, 2, 1, 3, 3, 3, 1]', 'euler_tour([]) == []'] }),
  cls({ name: 'PreorderIterator', en: 'Write an iterator class without `yield`: `PreorderIterator(values)` gets the tree as a level-order list (the function `build` is given), `has_next()` and `next_value()` give the values in preorder. The memory must stay O(height): keep a stack of subtrees that are still to do.', hi: 'Bina `yield` ke iterator class likho: `PreorderIterator(values)` ko tree level-order list mein milta hai (function `build` diya hai), `has_next()` aur `next_value()` preorder mein values dete hain. Memory O(height) rahe: bache subtrees ka stack rakho.', forbid: ['yield'],
    starter: PNODE + '\n\n' + PBUILD + c`

class PreorderIterator:
    def __init__(self, values):
        self._root = build(values)

    def has_next(self):
        pass

    def next_value(self):
        pass
`,
    sol: PNODE + '\n\n' + PBUILD + c`

class PreorderIterator:
    def __init__(self, values):
        root = build(values)
        self._stack = [root] if root else []

    def has_next(self):
        return bool(self._stack)

    def next_value(self):
        node = self._stack.pop()
        if node.right:
            self._stack.append(node.right)
        if node.left:
            self._stack.append(node.left)
        return node.val`,
    ops: '[[([1, 2, 3, 4],), ("next_value",), ("next_value",), ("has_next",), ("next_value",), ("next_value",), ("has_next",)]]',
    gen: '(lambda t: [(t,)] + [x for _ in range(sum(v is not None for v in t)) for x in (("has_next",), ("next_value",))] + [("has_next",)])(rand_tree(R))' }),
  fn({ en: 'Nodes know their `parent`. Write `inorder_next(p)`, `preorder_next(p)` and `postorder_next(p)`: the node visited right after p in that traversal of the whole tree, or `None`. Don\'t traverse the whole tree: use only links near p.', hi: 'Nodes apna `parent` jaante hain. `inorder_next(p)`, `preorder_next(p)` aur `postorder_next(p)` likho: poore tree ke us traversal mein p ke theek baad wala node, ya `None`. Poora tree mat chalo: sirf p ke paas ke links use karo.', sig: 'run(values)', one: true, hint: ['Inorder: if p has a right child, go right once and then left as far as possible; otherwise climb until you come up from a left child.', 'Inorder: p ka right child ho to ek baar right, phir jitna ho sake left; warna tab tak upar chadho jab tak kisi left child se upar na aao.'],
    ...withParents(c`def inorder_next(p):
    pass


def preorder_next(p):
    pass


def postorder_next(p):
    pass`, c`def inorder_next(p):
    if p.right:
        p = p.right
        while p.left:
            p = p.left
        return p
    while p.parent and p is p.parent.right:
        p = p.parent                       # everything below this parent is finished
    return p.parent


def preorder_next(p):
    if p.left or p.right:
        return p.left or p.right
    while p.parent:
        if p is p.parent.left and p.parent.right:
            return p.parent.right          # the nearest right tree that is still waiting
        p = p.parent
    return None


def postorder_next(p):
    up = p.parent
    if up is None or p is up.right or up.right is None:
        return up
    p = up.right                           # the first node of the sibling's postorder
    while p.left or p.right:
        p = p.left or p.right
    return p`, c`def run(values):
    root = build(values)
    nodes = [root] if root else []
    for t in nodes:
        nodes += [x for x in (t.left, t.right) if x]
    val = lambda t: t.val if t else None
    return [(t.val, val(inorder_next(t)), val(preorder_next(t)), val(postorder_next(t))) for t in nodes]`), gen: '(lambda t: [None if v is None else i for i, v in enumerate(t)])(rand_tree(R, nmax=10))', n: 40, ex: ['run([0, None, 2]) == [(0, 2, 2, None), (2, None, None, 0)]', 'run([0]) == [(0, None, None, None)]'] }),
  fn({ en: 'Return the first k inorder values without visiting more of the tree than necessary (k ≤ number of nodes). Write it as a generator and take k values.', hi: 'Pehli k inorder values return karo, zaroorat se zyada tree dekhe bina (k ≤ nodes ki ginti). Generator likho aur usse k values lo.', sig: 'first_inorder(root, k)', io: 'T',
    sol: c`from itertools import islice

def first_inorder(root, k):
    def walk(t):
        if t:
            yield from walk(t.left)
            yield t.val
            yield from walk(t.right)
    return list(islice(walk(root), k))     # the generator stops after k values`, gen: '(lambda t: (t, R.randint(0, sum(v is not None for v in t))))(rand_tree(R))', ex: ['first_inorder([-5, 6, -6, 3, 6, None, 2, -5], 4) == [-5, 3, 6, 6]', 'first_inorder([-5, 9, None, -5, -9], 0) == []'] }),

  h('Practice: level order family', 'Practice: level order ka parivaar'),
  fn({ en: 'Return the values level by level as a list of lists.', hi: 'Values level by level, lists ki list mein return karo.', sig: 'level_order(root)', one: true, io: 'T',
    sol: c`from collections import deque

def level_order(root):
    out, q = [], deque([root] if root else [])
    while q:
        row = []
        for _ in range(len(q)):
            node = q.popleft()
            row.append(node.val)
            q.extend(ch for ch in (node.left, node.right) if ch)
        out.append(row)
    return out`, ref: c`def level_order(root):
    out = []
    def go(t, d):
        if t:
            if d == len(out):
                out.append([])
            out[d].append(t.val)
            go(t.left, d + 1)
            go(t.right, d + 1)
    go(root, 0)
    return out`, gen: 'rand_tree(R)', ex: ['level_order([5, 9, -7, None, None, -6]) == [[5], [9, -7], [-6]]', 'level_order([6, -6, -6]) == [[6], [-6, -6]]'] }),
  fn({ en: 'Show how the queue works: return the list of the queue\'s contents (as values, front first) **before each** `popleft` of a plain breadth-first traversal.', hi: 'Queue kaise chalti hai dikhao: saade breadth-first traversal ke **har** `popleft` **se pehle** queue ka saamaan (values, aage wala pehle) ki list return karo.', sig: 'queue_states(root)', one: true, io: 'T',
    sol: c`from collections import deque

def queue_states(root):
    q, states = deque([root] if root else []), []
    while q:
        states.append([t.val for t in q])
        node = q.popleft()
        q.extend(ch for ch in (node.left, node.right) if ch)
    return states`, gen: 'rand_tree(R)', ex: ['queue_states([1, 2, 3, 4]) == [[1], [2, 3], [3, 4], [4]]'] }),
  fn({ en: 'Level lists from the **bottom** level up to the root. Try it without a queue: a recursion that carries the depth and appends to the right list.', hi: 'Level lists **neeche** ke level se root tak. Queue ke bina try karo: recursion jo depth saath le jaaye aur sahi list mein append kare.', sig: 'level_order_bottom(root)', one: true, io: 'T',
    sol: c`def level_order_bottom(root):
    rows = []

    def visit(t, depth):
        if t is None:
            return
        if depth == len(rows):
            rows.append([])               # first visit to this level
        rows[depth].append(t.val)
        visit(t.left, depth + 1)
        visit(t.right, depth + 1)

    visit(root, 0)
    return rows[::-1]`, gen: 'rand_tree(R)', ex: ['level_order_bottom([8, 3, -1, -6, 9, 1]) == [[-6, 9, 1], [3, -1], [8]]', 'level_order_bottom([-7, None, -1]) == [[-1], [-7]]'] }),
  fn({ en: 'Levels alternately from left to right and from right to left.', hi: 'Levels baari-baari left se right aur right se left.', sig: 'zigzag_level_order(root)', one: true, io: 'T',
    sol: c`def zigzag_level_order(root):
    out, row = [], [root] if root else []
    while row:
        values = [t.val for t in row]
        out.append(values if len(out) % 2 == 0 else values[::-1])
        row = [ch for t in row for ch in (t.left, t.right) if ch]
    return out`, gen: 'rand_tree(R)', ex: ['zigzag_level_order([7, -5, 4, None, None, -8]) == [[7], [4, -5], [-8]]', 'zigzag_level_order([-2, None, -7]) == [[-2], [-7]]'] }),
  fn({ en: 'You stand to the right of the tree. Return the values you can see, from top to bottom (the last node of every level).', hi: 'Tum tree ke right mein khade ho. Jo values dikhti hain, upar se neeche return karo (har level ka aakhri node).', sig: 'right_side_view(root)', one: true, io: 'T',
    sol: c`def right_side_view(root):
    out, row = [], [root] if root else []
    while row:
        out.append(row[-1].val)
        row = [ch for t in row for ch in (t.left, t.right) if ch]
    return out`, ref: c`def right_side_view(root):
    out = []
    def go(t, d):
        if t:
            if d == len(out):
                out.append(t.val)
            go(t.right, d + 1)
            go(t.left, d + 1)
    go(root, 0)
    return out`, gen: 'rand_tree(R)', ex: ['right_side_view([-9, 4, 4, None, 8, None, -7, 5]) == [-9, 4, -7, 5]', 'right_side_view([8, -9, -6, -8]) == [8, -6, -8]'] }),
  fn({ en: 'Return the average of each level (floats).', hi: 'Har level ka ausat (floats) return karo.', sig: 'average_of_levels(root)', one: true, io: 'T', mode: 'lambda g, w, a: isinstance(g, list) and len(g) == len(w) and all(abs(x - y) < 1e-6 for x, y in zip(g, w))',
    sol: c`def average_of_levels(root):
    out, row = [], [root] if root else []
    while row:
        out.append(sum(t.val for t in row) / len(row))
        row = [ch for t in row for ch in (t.left, t.right) if ch]
    return out`, gen: 'rand_tree(R, R.randint(1, 10))', cases: '[[7, -1, -3, None, None, -1, 6], [-8, None, -5]]' }),
  fn({ en: 'Return the largest value of each level.', hi: 'Har level ki sabse badi value return karo.', sig: 'largest_values(root)', one: true, io: 'T',
    sol: c`def largest_values(root):
    out = []

    def visit(t, d):
        if t:
            if d == len(out):
                out.append(t.val)
            else:
                out[d] = max(out[d], t.val)
            visit(t.left, d + 1)
            visit(t.right, d + 1)

    visit(root, 0)
    return out`, gen: 'rand_tree(R)', ex: ['largest_values([-1, 6, -6, None, 5, 8, 5, -3, 6]) == [-1, 6, 8, 6]', 'largest_values([-3, 8, None, 8]) == [-3, 8, 8]'] }),
  fn({ en: 'Return the leftmost value of the deepest level. Neat trick: a breadth-first traversal that puts the **right** child in first ends exactly at that node.', hi: 'Sabse gehre level ki sabse left value return karo. Trick: jo breadth-first traversal **right** child pehle daale wo bilkul usi node par khatam hota hai.', sig: 'find_bottom_left_value(root)', one: true, io: 'T',
    sol: c`from collections import deque

def find_bottom_left_value(root):
    q = deque([root])
    while q:
        node = q.popleft()
        q.extend(ch for ch in (node.right, node.left) if ch)
    return node.val                    # the last node that was visited`, ref: c`def find_bottom_left_value(root):
    row = [root]
    while row:
        first = row[0].val
        row = [ch for t in row for ch in (t.left, t.right) if ch]
    return first`, gen: 'rand_tree(R, R.randint(1, 10))', ex: ['find_bottom_left_value([-8, -9, -3, None, -6, None, None, None, -2]) == -2', 'find_bottom_left_value([-9, -7, None, None, -9]) == -9'] }),
  fn({ en: 'The root is on level 1. Return the smallest level number with the largest sum.', hi: 'Root level 1 par hai. Sabse bade jod wale level ka sabse chhota number return karo.', sig: 'max_level_sum(root)', one: true, io: 'T',
    sol: c`def max_level_sum(root):
    best, answer, level, row = None, 0, 0, [root]
    while row:
        level += 1
        total = sum(t.val for t in row)
        if best is None or total > best:
            best, answer = total, level
        row = [ch for t in row for ch in (t.left, t.right) if ch]
    return answer`, gen: 'rand_tree(R, R.randint(1, 10))', ex: ['max_level_sum([4, 5, -6, 1, 0, 9, -1, None, None, 7, -3, 4]) == 3', 'max_level_sum([1, 0, 8, None, 9, -6, 3]) == 2'] }),
  fn({ en: 'Return the k-th largest level sum (equal sums count separately), or −1 if there are fewer than k levels.', hi: 'k-va sabse bada level sum return karo (barabar sums alag gine jaate hain), k se kam levels ho to −1.', sig: 'kth_largest_level_sum(root, k)', io: 'T',
    sol: c`def kth_largest_level_sum(root, k):
    sums, row = [], [root]
    while row:
        sums.append(sum(t.val for t in row))
        row = [ch for t in row for ch in (t.left, t.right) if ch]
    return sorted(sums, reverse=True)[k - 1] if k <= len(sums) else -1`, gen: '(rand_tree(R, R.randint(1, 12), lo=1), R.randint(1, 5))', ex: ['kth_largest_level_sum([3, 7, 7, None, 6, 2, 9, None, 2, None, 6], 4) == 3', 'kth_largest_level_sum([6, 5, 4, 2, None, 9], 1) == 11'] }),
  fn({ en: 'Check: on even levels (0, 2, …) all values are odd and strictly increasing; on odd levels all values are even and strictly decreasing.', hi: 'Jaancho: even levels (0, 2, …) par saari values odd aur strictly badhti; odd levels par saari even aur strictly ghatti.', sig: 'is_even_odd_tree(root)', one: true, io: 'T',
    sol: c`def is_even_odd_tree(root):
    row, level = [root], 0
    while row:
        v = [t.val for t in row]
        if level % 2:
            v = [-x for x in v]                       # now both cases must be increasing
        if any((x + level) % 2 == 0 for x in v) or any(a >= b for a, b in zip(v, v[1:])):
            return False
        row = [ch for t in row for ch in (t.left, t.right) if ch]
        level += 1
    return True`, ref: c`def is_even_odd_tree(root):
    row, level = [root], 0
    while row:
        v = [t.val for t in row]
        if level % 2 == 0:
            if any(x % 2 == 0 for x in v) or v != sorted(set(v)):
                return False
        elif any(x % 2 for x in v) or v != sorted(set(v), reverse=True):
            return False
        row = [ch for t in row for ch in (t.left, t.right) if ch]
        level += 1
    return True`, gen: 'R.choice([[1, 10, 4, 3, None, 7, 9], [5, 4, 2, 3, 3, 7], [5, 9, 1, 3, 5, 7], [R.choice([1, 2, 3])], [1, R.randint(2, 9), R.randint(2, 9)], [3, 8, 4, 1, 5, R.randint(5, 9)]])', ex: ['is_even_odd_tree([1, 10, 4, 3, None, 7, 9]) is True', 'is_even_odd_tree([5, 9, 1, 3, 5, 7]) is False'] }),
  fn({ en: 'The tree is perfect. Reverse the **values** on every odd level and return the root. Recursion on two mirrored nodes at a time is elegant.', hi: 'Tree perfect hai. Har odd level ki **values** ulto aur root return karo. Ek saath do mirror nodes par recursion sundar hai.', sig: 'reverse_odd_levels(root)', one: true, io: 'T', out: 'T',
    sol: c`def reverse_odd_levels(root):
    def go(a, b, level):
        if a is None:
            return
        if level % 2 == 1:
            a.val, b.val = b.val, a.val
        go(a.left, b.right, level + 1)       # outer pair
        go(a.right, b.left, level + 1)       # inner pair

    go(root.left, root.right, 1)
    return root`, ref: c`def reverse_odd_levels(root):
    row, level = [root], 0
    while row:
        if level % 2:
            for t, v in zip(row, [t.val for t in row][::-1]):
                t.val = v
        row = [ch for t in row for ch in (t.left, t.right) if ch]
        level += 1
    return root`, gen: '[R.randint(0, 9) for _ in range(2 ** R.randint(1, 4) - 1)]', ex: ['reverse_odd_levels([1, 0, 6, 4, 4, 6, 8]) == [1, 6, 0, 4, 4, 6, 8]', 'reverse_odd_levels([2, 1, 2]) == [2, 2, 1]'] }),
  fn({ en: 'Every node has an extra field `next`, now `None`. Write `connect(root)` that sets it to the neighbour on the right **in the same level** (`None` for the last). It must work for any binary tree. Aim for O(1) extra memory: walk along the finished level while linking the one below. The helper reads the levels through your `next` links.', hi: 'Har node mein extra field `next` hai, abhi `None`. `connect(root)` likho jo use **usi level** ke right wale padosi par set kare (aakhri ke liye `None`). Kisi bhi binary tree par chale. O(1) extra memory ka lakshya: bane hue level par chalo aur neeche wala jodte jao. Helper tumhare `next` links se levels padhta hai.', sig: 'run(values)', one: true,
    starter: c`class Node:
    def __init__(self, val):
        self.val, self.left, self.right, self.next = val, None, None, None


def connect(root):
    pass


# test helper: leave this part as it is
def run(values):
    if not values:
        connect(None)
        return []
    root = Node(values[0])
    queue, i = [root], 1
    for node in queue:
        for side in ("left", "right"):
            if i < len(values) and values[i] is not None:
                setattr(node, side, Node(values[i]))
                queue.append(getattr(node, side))
            i += 1
    connect(root)
    out, first = [], root
    while first:
        row, node, below = [], first, None
        while node:
            row.append(node.val)
            below = below or node.left or node.right
            node = node.next
        out.append(row)
        first = below
    return out
`,
    sol: c`class Node:
    def __init__(self, val):
        self.val, self.left, self.right, self.next = val, None, None, None


def connect(root):
    level = root
    while level:
        dummy = tail = Node(0)              # start of the linked list for the next level
        while level:
            for child in (level.left, level.right):
                if child:
                    tail.next = child
                    tail = child
            level = level.next              # move right on the finished level
        level = dummy.next
    return root


def run(values):
    if not values:
        connect(None)
        return []
    root = Node(values[0])
    queue, i = [root], 1
    for node in queue:
        for side in ("left", "right"):
            if i < len(values) and values[i] is not None:
                setattr(node, side, Node(values[i]))
                queue.append(getattr(node, side))
            i += 1
    connect(root)
    out, first = [], root
    while first:
        row, node, below = [], first, None
        while node:
            row.append(node.val)
            below = below or node.left or node.right
            node = node.next
        out.append(row)
        first = below
    return out`, gen: 'rand_tree(R, nmax=12)', n: 40, ex: ['run([3, None, 6, None, 4, -6]) == [[3], [6], [4], [-6]]', 'run([-6, None, -7]) == [[-6], [-7]]'] }),

  h('Practice: columns, numbers and drawings', 'Practice: columns, numbers aur drawings'),
  fn({ en: 'The root is in column 0; a left child is one column to the left, a right child one to the right. Return the columns from left to right; inside a column from top to bottom, and on the same level from left to right.', hi: 'Root column 0 mein; left child ek column left, right child ek column right. Columns left se right return karo; column ke andar upar se neeche, aur same level par left se right.', sig: 'vertical_order(root)', one: true, io: 'T',
    sol: c`from collections import defaultdict, deque

def vertical_order(root):
    columns, q = defaultdict(list), deque([(root, 0)] if root else [])
    while q:                                  # breadth-first gives "top to bottom" for free
        node, c = q.popleft()
        columns[c].append(node.val)
        if node.left:
            q.append((node.left, c - 1))
        if node.right:
            q.append((node.right, c + 1))
    return [columns[c] for c in sorted(columns)]`, gen: 'rand_tree(R)', ex: ['vertical_order([-9, 7, -1, None, 5, 0]) == [[7], [-9, 5, 0], [-1]]', 'vertical_order([-7, None, -3]) == [[-7], [-3]]'] }),
  fn({ en: 'Like before, but several nodes in the same column **and** the same row are sorted by value.', hi: 'Pehle jaisa, par same column **aur** same row ke nodes value se sorted hon.', sig: 'vertical_traversal(root)', one: true, io: 'T',
    sol: c`from itertools import groupby

def vertical_traversal(root):
    found = []

    def visit(t, row, col):
        if t:
            found.append((col, row, t.val))
            visit(t.left, row + 1, col - 1)
            visit(t.right, row + 1, col + 1)

    visit(root, 0, 0)
    found.sort()                              # by column, then row, then value
    return [[v for _, _, v in group] for _, group in groupby(found, key=lambda x: x[0])]`, gen: 'rand_tree(R)', ex: ['vertical_traversal([-2, 4, 4, None, -9, 8]) == [[4], [-2, -9, 8], [4]]', 'vertical_traversal([-1, None, -6]) == [[-1], [-6]]'] }),
  fn({ en: 'Return a dict value → **level number** for a tree with different values: the root has 0, the left child of number i has 2i + 1, the right child 2i + 2.', hi: 'Alag values wale tree ke liye dict value → **level number** return karo: root ka 0, number i ke left child ka 2i + 1, right child ka 2i + 2.', sig: 'level_numbers(root)', one: true, io: 'T',
    sol: c`def level_numbers(root):
    out = {}

    def visit(t, i):
        if t:
            out[t.val] = i
            visit(t.left, 2 * i + 1)
            visit(t.right, 2 * i + 2)

    visit(root, 0)
    return out`, gen: '(lambda t: [None if v is None else "n" + str(i) for i, v in enumerate(t)])(rand_tree(R))', ex: ['level_numbers(["a", "b", "c", None, "d"]) == {"a": 0, "b": 1, "c": 2, "d": 4}'] }),
  fn({ en: 'Many books give the root the number **1**: then the children of i are 2i and 2i + 1, the parent is i // 2 (slot 0 stays unused). `slots` is such an array (`slots[0]` is None, None = no node) and i the number of an existing node. Return `(parent, left, right)` as numbers, None where there is no such node.', hi: 'Kai kitaabein root ko number **1** deti hain: tab i ke children 2i aur 2i + 1, parent i // 2 (slot 0 khaali rehta hai). `slots` aisa array hai (`slots[0]` None, None = node nahi) aur i kisi maujood node ka number. `(parent, left, right)` numbers mein return karo, jahan node na ho wahan None.', sig: 'family_from_one(slots, i)',
    sol: c`def family_from_one(slots, i):
    def there(j):
        return j if j < len(slots) and slots[j] is not None else None
    return i // 2 or None, there(2 * i), there(2 * i + 1)`, gen: '(lambda s: (s, R.choice([j for j, v in enumerate(s) if v is not None])))((lambda s: [None] + s)([v if i == 0 or R.random() < 0.7 else None for i, v in enumerate("abcdefghi"[:R.randint(1, 9)])]))', ex: ['family_from_one([None, "a", "b", "c", None, "d"], 2) == (1, None, 5)', 'family_from_one([None, "a"], 1) == (None, None, None)'] }),
  cls({ name: 'ArrayTree', en: '**A binary tree in an array.** `ArrayTree(values)` stores level-numbered slots (`None` = no node). Positions are numbers. `root()`, `parent(i)`, `left(i)`, `right(i)` return a position or `None` if there is no such node; `is_root(i)`, `is_leaf(i)`, `num_children(i)`; `value(i)` (`KeyError` for an empty or missing slot); `set_left(i, v)` and `set_right(i, v)` add a child (make the array longer when needed; `ValueError` if the child exists) and return its position; `size()`. `parent(i)` is pure arithmetic, (i − 1) // 2 (`None` for 0): the class doesn\'t check whether i itself is used.', hi: '**Array mein binary tree.** `ArrayTree(values)` level-numbered slots rakhta hai (`None` = node nahi). Positions numbers hain. `root()`, `parent(i)`, `left(i)`, `right(i)` position ya node na ho to `None`; `is_root(i)`, `is_leaf(i)`, `num_children(i)`; `value(i)` (khaali ya na hone par `KeyError`); `set_left(i, v)` aur `set_right(i, v)` child jodte hain (zaroorat ho to array lamba karo; child ho to `ValueError`) aur uski position dete hain; `size()`. `parent(i)` sirf hisaab hai, (i − 1) // 2 (0 ke liye `None`): class yeh nahi dekhti ki i khud istemaal mein hai ya nahi.',
    starter: c`class ArrayTree:
    def __init__(self, values=()):
        self._slots = list(values)
`,
    sol: c`class ArrayTree:
    def __init__(self, values=()):
        self._slots = list(values)

    def _there(self, i):
        """The position i itself if a node lives there, else None."""
        return i if 0 <= i < len(self._slots) and self._slots[i] is not None else None

    def root(self):
        return self._there(0)

    def parent(self, i):
        return (i - 1) // 2 if i > 0 else None

    def left(self, i):
        return self._there(2 * i + 1)

    def right(self, i):
        return self._there(2 * i + 2)

    def is_root(self, i):
        return i == 0

    def num_children(self, i):
        return (self.left(i) is not None) + (self.right(i) is not None)

    def is_leaf(self, i):
        return self.num_children(i) == 0

    def value(self, i):
        if self._there(i) is None:
            raise KeyError(i)
        return self._slots[i]

    def _put(self, i, v):
        if self._there(i) is not None:
            raise ValueError("child exists")
        while len(self._slots) <= i:
            self._slots.append(None)
        self._slots[i] = v
        return i

    def set_left(self, i, v):
        return self._put(2 * i + 1, v)

    def set_right(self, i, v):
        return self._put(2 * i + 2, v)

    def size(self):
        return sum(v is not None for v in self._slots)`,
    ops: '[[(["a", "b", None, None, "d"],), ("root",), ("left", 0), ("right", 0), ("is_leaf", 1), ("num_children", 0), ("right", 1), ("parent", 4), ("parent", 0), ("value", 4), ("value", 2), ("set_right", 0, "c"), ("set_right", 0, "x"), ("set_left", 4, "z"), ("value", 9), ("size",)], [(), ("root",), ("size",)]]',
    gen: '[(["r", "s"],)] + [R.choice([("set_left", R.choice([0, 1]), "x"), ("set_right", R.choice([0, 1]), "y"), ("left", R.randint(0, 2)), ("right", R.randint(0, 2)), ("parent", R.randint(0, 9)), ("is_leaf", R.randint(0, 1)), ("is_root", R.randint(0, 1)), ("num_children", R.randint(0, 1)), ("value", R.randint(0, 6)), ("size",)]) for _ in range(16)]' }),
  fn({ en: 'For every node in **preorder** return `(value, pre, post, depth, size)`: its rank in preorder and in postorder (both starting at 1), its depth, and the number of nodes in its subtree. Then look at your results: post = pre + size − depth − 1, always. Can you see why?', hi: '**Preorder** mein har node ke liye `(value, pre, post, depth, size)` return karo: preorder aur postorder mein uska rank (dono 1 se), depth, aur uske subtree ke nodes. Phir results dekho: post = pre + size − depth − 1, hamesha. Kyun, dikhta hai?', sig: 'ranks(root)', one: true, io: 'T',
    sol: c`def ranks(root):
    out, done = [], 0

    def visit(t, depth):
        nonlocal done
        if t is None:
            return 0
        spot = len(out)
        out.append(None)
        size = 1 + visit(t.left, depth + 1) + visit(t.right, depth + 1)
        done += 1
        # before t in postorder: everything before it in preorder except its ancestors, plus its subtree
        out[spot] = (t.val, spot + 1, done, depth, size)
        return size

    visit(root, 0)
    return out`, gen: 'rand_tree(R)', ex: ['ranks([5, 3, 8]) == [(5, 1, 3, 0, 3), (3, 2, 1, 1, 1), (8, 3, 2, 1, 1)]'] }),
  fn({ en: '**Three ways to draw.** Give every node the coordinates (x, y) with y = depth and x = the number of nodes visited **before** it in the traversal named by `order` (`"pre"`, `"in"` or `"post"`). Return a list of `(value, x, y)` in that same order. All three drawings have no crossing edges; which looks best?', hi: '**Draw karne ke teen tareeke.** Har node ko coordinates (x, y) do: y = depth aur x = `order` (`"pre"`, `"in"` ya `"post"`) wale traversal mein usse **pehle** dekhe gaye nodes ki ginti. Usi kram mein `(value, x, y)` ki list return karo. Teeno drawings mein edges nahi kat-te; kaunsi sabse acchi lagti hai?', sig: 'draw_points(root, order)', io: 'T',
    sol: c`def draw_points(root, order):
    out = []

    def visit(t, y):
        if t is None:
            return
        if order == "pre":
            out.append((t.val, len(out), y))
        visit(t.left, y + 1)
        if order == "in":
            out.append((t.val, len(out), y))
        visit(t.right, y + 1)
        if order == "post":
            out.append((t.val, len(out), y))

    visit(root, 0)
    return out`, gen: '(rand_tree(R), R.choice(["pre", "in", "post"]))', ex: ['draw_points([2, 1, 3], "in") == [(1, 0, 1), (2, 1, 0), (3, 2, 1)]', 'draw_points([2, 1, 3], "pre") == [(2, 0, 0), (1, 1, 1), (3, 2, 1)]'] }),
  prog({ en: '**Print a tree sideways.** Read a tree in level order (numbers and `None`, separated by spaces). Print it turned by 90°: the right subtree first, then the node, then the left subtree, each node on its own line: 4 spaces per depth, then `| value` (the root is `| 5`, its children `    | 3`).', hi: '**Tree ko side mein print karo.** Level order mein tree padho (numbers aur `None`, space se alag). 90° ghuma kar print karo: pehle right subtree, phir node, phir left subtree, har node apni line par: har depth ke 4 spaces, phir `| value` (root `| 5`, uske bachche `    | 3`).',
    sol: c`values = input().split()
children = {}
queue, i = [0], 1
for v in queue:                               # find the list positions of the children
    pair = []
    for _ in range(2):
        if i < len(values) and values[i] != "None":
            pair.append(i)
            queue.append(i)
        else:
            pair.append(None)
        i += 1
    children[v] = pair

def show(v, depth):
    if v is None:
        return
    show(children[v][1], depth + 1)
    print("    " * depth + "|", values[v])
    show(children[v][0], depth + 1)

show(0, 0)`, inputs: ['1 2 3 None 4 5', '7'], gen: '" ".join(str(v) for v in rand_tree(R, R.randint(1, 9), lo=1))' }),
);
