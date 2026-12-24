// DSA › Search trees › 4. AVL trees and rotations. Original lesson for CodeSeekho.
import { c, p, h, tip, warn, ex, quiz, mcq, out, fn, cls, prog, lesson } from '../kit.js';
import { BST } from './l1-bst-basics.js';

const withRun = (stub, sol, runner) => ({
  starter: `${stub.trim()}\n\n\n# test helper: leave this part as it is\n${runner.trim()}\n`,
  sol: `${sol.trim()}\n\n\n${runner.trim()}`,
});
// reference code used by several exercises (heights calculated afresh: slow but clearly right)
const REF = c`def _h(t):
    return 0 if t is None else 1 + max(_h(t.left), _h(t.right))

def _right(t):
    a = t.left
    t.left, a.right = a.right, t
    return a

def _left(t):
    b = t.right
    t.right, b.left = b.left, t
    return b

def _fix(t):
    d = _h(t.left) - _h(t.right)
    if d > 1:
        if _h(t.left.left) < _h(t.left.right):
            t.left = _left(t.left)
        return _right(t)
    if d < -1:
        if _h(t.right.right) < _h(t.right.left):
            t.right = _right(t.right)
        return _left(t)
    return t
`;
const REF_INSERT = REF + c`
def _insert(t, k):
    if t is None:
        return TreeNode(k)
    if k < t.val:
        t.left = _insert(t.left, k)
    elif k > t.val:
        t.right = _insert(t.right, k)
    return _fix(t)
`;
// a balanced BST as a level-order list (middle or middle+1 as root: always an AVL tree)
const AVL = (n = 'R.randint(0, 12)', top = 40) => `(lambda f, ks: f(f, [ks]) if ks else [])(lambda f, row: [k[len(k) // 2] if k else None for k in row] + (f(f, [q for k in row if k for q in (k[:len(k) // 2], k[len(k) // 2 + 1:])]) if any(len(k) > 1 for k in row) else []), sorted(R.sample(range(${top}), ${n})))`;

export default lesson('avl-trees', 'AVL trees: search trees that balance themselves', 'AVL trees: khud balance hone wale search trees',
  p(`Insert the keys 1, 2, 3, …, 1000 into a plain search tree and you get a chain: searching takes 1000 steps instead of 10. In 1962 two Soviet mathematicians, Adelson-Velsky and Landis, found the first cure, and it carries their initials: the **AVL tree**.

**The AVL rule:** at every node the heights of the left and the right subtree differ by **at most 1**.

It doesn't ask for perfection, only for "not too crooked", and that is already enough: the height stays below **1.45 · log₂ n**. A million keys: at most 28 levels.

Keeping the rule after an insert or delete needs one tool: the **rotation**.`,
    `Saade search tree mein 1, 2, 3, …, 1000 insert karo to chain milti hai: khojne mein 10 ki jagah 1000 kadam. 1962 mein do Soviet mathematicians, Adelson-Velsky aur Landis, ne pehla ilaaj dhoondha, aur naam unke initials se hai: **AVL tree**.

**AVL rule:** har node par left aur right subtree ki heights ka farak **zyada se zyada 1**.

Wo perfection nahi maangta, bas "zyada tedha nahi", aur itna kaafi hai: height **1.45 · log₂ n** se neeche rehti hai. Das lakh keys: zyada se zyada 28 levels.

Insert ya delete ke baad rule banaye rakhne ke liye ek auzaar chahiye: **rotation**.`),

  h('Why is the height small?', 'Height chhoti kyun?'),
  p(`Ask the question the other way round: how **few** nodes can an AVL tree of height h have? The root, one subtree of height h − 1, and the other one as poor as allowed: height h − 2. So

\`N(h) = 1 + N(h − 1) + N(h − 2)\`, with N(0) = 1, N(1) = 2: **1, 2, 4, 7, 12, 20, 33, 54, 88, …**

That grows like the Fibonacci numbers, by a factor of about 1.618 per level. If the number of nodes grows exponentially with the height, then the height grows only logarithmically with the number of nodes.`,
    `Sawaal ulta poochho: height h ke AVL tree mein **kam se kam** kitne nodes ho sakte hain? Root, height h − 1 ka ek subtree, aur doosra utna gareeb jitna allowed: height h − 2. Yaani

\`N(h) = 1 + N(h − 1) + N(h − 2)\`, N(0) = 1, N(1) = 2: **1, 2, 4, 7, 12, 20, 33, 54, 88, …**

Ye Fibonacci numbers jaisa badhta hai, har level par lagbhag 1.618 guna. Nodes height ke saath exponentially badhte hain, to height nodes ke saath sirf logarithmically badhti hai.`),

  h('Rotations', 'Rotations'),
  p(`A rotation lifts a child above its parent. Only three links change, so it takes O(1), and the inorder (the sorted order!) stays the same:

\`\`\`
      y                     x
     / \\    right →       / \\
    x   C                 A   y
   / \\      ← left           / \\
  A   B                       B   C
\`\`\`

A < x < B < y < C holds on both sides. The middle subtree B changes its parent.

After an insert, walk up from the new node and stop at the **first unbalanced** node z. Let y be its higher child and x the higher child of y. Two situations:

- **zig-zig** (x and y on the same side): **one** rotation at z.
- **zig-zag** (x and y on different sides): first rotate at y, then at z: a **double rotation**.

In both cases the **middle key** of the three becomes the root of this part.`,
    `Rotation child ko parent ke upar uthata hai. Sirf teen links badalte hain, yaani O(1), aur inorder (sorted kram!) wahi rehta hai:

\`\`\`
      y                     x
     / \\    right →       / \\
    x   C                 A   y
   / \\      ← left           / \\
  A   B                       B   C
\`\`\`

Dono taraf A < x < B < y < C sach hai. Beech wale subtree B ka parent badalta hai.

Insert ke baad naye node se upar chalo aur **pehle unbalanced** node z par ruko. y uska ooncha child, x y ka ooncha child. Do haalat:

- **zig-zig** (x aur y ek hi taraf): z par **ek** rotation.
- **zig-zag** (x aur y alag taraf): pehle y par, phir z par rotate: **double rotation**.

Dono mein teeno ki **beech wali key** is hisse ka root banti hai.`),
  ex('An AVL tree in 40 lines', '40 lines mein AVL tree', c`class Node:
    def __init__(self, key):
        self.key, self.left, self.right, self.height = key, None, None, 0

def height(t):
    return t.height if t else -1

def update(t):
    t.height = 1 + max(height(t.left), height(t.right))

def rotate_right(y):
    x = y.left
    y.left, x.right = x.right, y          # B moves over, y goes below x
    update(y)                             # y is lower now: update it first
    update(x)
    return x

def rotate_left(x):
    y = x.right
    x.right, y.left = y.left, x
    update(x)
    update(y)
    return y

def rebalance(z):
    update(z)
    diff = height(z.left) - height(z.right)
    if diff > 1:                                        # too high on the left
        if height(z.left.left) < height(z.left.right):
            z.left = rotate_left(z.left)                # zig-zag: straighten first
        return rotate_right(z)
    if diff < -1:
        if height(z.right.right) < height(z.right.left):
            z.right = rotate_right(z.right)
        return rotate_left(z)
    return z

def insert(t, key):
    if t is None:
        return Node(key)
    if key < t.key:
        t.left = insert(t.left, key)
    elif key > t.key:
        t.right = insert(t.right, key)
    return rebalance(t)                                 # on the way back up

root = None
for key in range(1, 1001):
    root = insert(root, key)                            # sorted keys: the worst case before
print("1000 sorted keys, height", root.height, "root", root.key)`,
    `- \`insert\` is the ordinary BST insert with one extra word: \`rebalance\` on the way back.
- Every node stores its height; so a check costs O(1), and the whole insert O(log n).
- \`<\` in the zig-zag test means: if both grandchildren are equally high (possible after a **delete**), choose the straight case. The crooked one would leave the part unbalanced.`,
    `- \`insert\` aam BST insert hai, bas ek shabd extra: wapsi mein \`rebalance\`.
- Har node apni height rakhta hai; isliye jaanch O(1), aur poora insert O(log n).
- Zig-zag test mein \`<\` ka matlab: dono pote barabar oonche hon (**delete** ke baad sambhav) to seedha case chuno. Tedha wala us hisse ko unbalanced chhodta.`),
  h('Deleting', 'Delete karna'),
  p(`Delete as in any BST, then rebalance on the whole way up. There's one difference:

- After an **insert**, one (single or double) rotation is enough: the part gets its old height back, and nothing above notices.
- After a **delete**, the repaired part can be **one level lower** than before. Then the node above can become unbalanced, and so on up to the root: up to O(log n) rotations.

Both operations are O(log n) in total.`,
    `Kisi bhi BST ki tarah delete karo, phir poore raaste upar rebalance. Ek farak hai:

- **Insert** ke baad ek (single ya double) rotation kaafi hai: hissa apni purani height wapas pata hai, upar kisi ko pata nahi chalta.
- **Delete** ke baad theek kiya hissa pehle se **ek level neecha** ho sakta hai. Tab upar wala node unbalanced ho sakta hai, aur aise hi root tak: O(log n) rotations tak.

Dono operations kul O(log n) hain.`),
  tip(`Instead of the height, 2 bits per node are enough: the **balance factor** −1, 0 or +1. You'll build that version below.`,
    `Height ki jagah har node mein 2 bits kaafi hain: **balance factor** −1, 0 ya +1. Wo version neeche banaoge.`),
  warn(`The most frequent rotation bugs: forgetting that the rotation returns a **new root** (\`t.left = rotate(t.left)\`), and updating the heights in the wrong order.`,
    `Rotation ki sabse aam galtiyan: bhoolna ki rotation **naya root** return karta hai (\`t.left = rotate(t.left)\`), aur heights galat kram mein update karna.`),

  quiz(
    mcq('How many nodes does an AVL tree of height 5 have at least?', 'Height 5 ke AVL tree mein kam se kam kitne nodes?', ['20', '12', '32', '6'], 0, 'N(5) = 1 + N(4) + N(3) = 1 + 12 + 7.', 'N(5) = 1 + N(4) + N(3) = 1 + 12 + 7.'),
    mcq('Insert 1, 2, 3 in the orders 2 1 3 and 1 2 3. Do the AVL trees differ? And 1 2 3 4 versus 2 1 3 4 … is the shape always the same?', 'Insert 1, 2, 3 kram 2 1 3 aur 1 2 3 mein. Kya AVL trees alag hain? Kya shape hamesha same hoti hai?', [['These two are equal, but in general the order matters: 1, 2 gives root 1; 2, 1 gives root 2', 'Ye do barabar hain, par aam taur par kram maayne rakhta hai: 1, 2 ka root 1; 2, 1 ka root 2'], ['The shape never depends on the order', 'Shape kabhi kram par depend nahi karti'], ['They are always different', 'Hamesha alag']], 0, 'Two keys already show it.', 'Do keys hi dikha deti hain.'),
    mcq('Path z → y → x: z = 50, y = 20 (left child), x = 35 (right child of 20). Which key ends up on top?', 'Raasta z → y → x: z = 50, y = 20 (left child), x = 35 (20 ka right child). Kaunsi key upar aati hai?', ['35, after a double rotation', '20, after one rotation', '35, after one rotation', '50, nothing happens'], 0, 'The middle one of 20, 35, 50.', '20, 35, 50 mein beech wali.'),
    mcq('Deleting makes z unbalanced. Its higher child y has two equally high children. Which x do we take, and how does the height of this part change?', 'Delete se z unbalanced hua. Uske oonche child y ke dono children barabar oonche hain. Kaunsa x len, aur is hisse ki height kaise badalti hai?', [['The one on the same side as y; the height does not change', 'y wali side ka; height nahi badalti'], ['The one on the other side; the height falls by 1', 'Doosri side ka; height 1 ghatti hai'], ['It makes no difference', 'Koi farak nahi']], 0, 'One rotation is enough and the part keeps its old height, so nothing above has to change. With the crooked choice, the other child of y would hang too deep: still unbalanced.', 'Ek rotation kaafi hai aur hisse ki height wahi rehti hai, upar kuch nahi badalta. Tedha chuno to y ka doosra child bahut gehra latakta: phir bhi unbalanced.'),
    mcq('… and if y\'s children have **different** heights?', '… aur y ke children ki heights **alag** hon to?', [['The part becomes one level lower, and the repair may have to go on above', 'Hissa ek level neecha hota hai, aur marammat upar jaari reh sakti hai'], ['The height stays the same', 'Height wahi rehti hai'], ['The part becomes one level higher', 'Ek level ooncha hota hai']], 0, 'This is the reason why a delete can need O(log n) rotations.', 'Isi wajah se delete ko O(log n) rotations lag sakti hain.'),
    mcq('Directly after an ordinary **delete** (before any repair), how many nodes can be unbalanced?', 'Aam **delete** ke turant baad (marammat se pehle) kitne nodes unbalanced ho sakte hain?', [['At most one', 'Zyada se zyada ek'], ['All on the path', 'Raaste ke saare'], ['Exactly two', 'Bilkul do']], 0, 'If a node becomes unbalanced, its lower side got lower; its own height (from the higher side) did not change, so the nodes above notice nothing.', 'Node unbalanced hua matlab uski neechi side aur neechi hui; uski apni height (oonchi side se) nahi badli, isliye upar kisi ko pata nahi chalta.'),
    mcq('… and directly after an ordinary **insert**?', '… aur aam **insert** ke turant baad?', [['Several nodes on the path, and not necessarily neighbours', 'Raaste ke kai nodes, aur zaroori nahi ki padosi hon'], ['At most one', 'Zyada se zyada ek'], ['Only the root', 'Sirf root']], 0, 'Going up from the new leaf, a node that was already higher on this side becomes unbalanced; one that was level becomes +1 and passes the growth on. So a node in between can stay fine while one above it breaks.', 'Naye leaf se upar jaate hue, jo node is side pehle se ooncha tha wo unbalanced hota hai; jo barabar tha wo +1 hokar badhat aage bhejta hai. Yaani beech ka node theek reh sakta hai jabki usse upar wala toot jaaye.'),
    mcq('Why is a rotation expensive if the tree is stored in an array with level numbers (2i + 1, 2i + 2)?', 'Tree level numbers (2i + 1, 2i + 2) wale array mein ho to rotation mehnga kyun hai?', [['Whole subtrees change their level numbers and must be moved: Ω(n)', 'Poore subtrees ke level numbers badalte hain aur unhe sarkana padta hai: Ω(n)'], ['It is O(1) there too', 'Wahan bhi O(1) hai'], ['Arrays can not store trees', 'Array mein tree nahi rakh sakte']], 0, 'With links only three references change.', 'Links ke saath sirf teen references badalte hain.'),
    mcq('In a plain search tree a whole range of s keys can be removed in O(s + h). Why can an AVL tree not simply use the same function and then repair once?', 'Saade search tree mein s keys ki poori range O(s + h) mein hat sakti hai. AVL tree wahi function chalakar ek baar marammat kyun nahi kar sakta?', [['Afterwards heights can differ by much more than 2, and one rotation repairs only a difference of 2', 'Uske baad heights ka farak 2 se kahin zyada ho sakta hai, aur ek rotation sirf 2 ka farak theek karta hai'], ['Because AVL trees have no ranges', 'Kyunki AVL trees mein ranges nahi hoti'], ['It can, without any problem', 'Kar sakta hai, bina problem ke']], 0, 'The simple safe way: s single deletions, O(s log n). (With split and join, as for red-black trees in the next lesson, it can even be done in O(s + log n).)', 'Saada surakshit tareeka: s alag deletions, O(s log n). (Split aur join se, jaise agle lesson mein red-black trees ke liye, O(s + log n) bhi ho sakta hai.)'),
    mcq('Any BST with n nodes can be turned into any other BST with the same keys by rotations. How many are enough?', 'n nodes ka koi bhi BST rotations se same keys ke kisi bhi doosre BST mein badla ja sakta hai. Kitne kaafi?', ['O(n)', 'O(n²)', 'O(log n)', 'It is not always possible'], 0, 'At most n − 1 right rotations turn the first into a chain to the right; do the same with the second and play it backwards.', 'Zyada se zyada n − 1 right rotations pehle ko right chain banati hain; doosre ke saath wahi karo aur ulta chalao.'),
  ),

  h('Practice: the rule and its limits', 'Practice: rule aur uski seema'),
  fn({ en: 'Is the tree an AVL tree: a search tree with different keys **and** height differences of at most 1 everywhere? One pass.', hi: 'Kya tree AVL tree hai: alag keys ka search tree **aur** har jagah height ka farak zyada se zyada 1? Ek pass.', sig: 'is_avl(root)', one: true, io: 'T',
    sol: c`def is_avl(root):
    def look(t, low, high):
        """Height of t, or None if a rule is broken."""
        if t is None:
            return 0
        if not low < t.val < high:
            return None
        a = look(t.left, low, t.val)
        b = look(t.right, t.val, high)
        if a is None or b is None or abs(a - b) > 1:
            return None
        return 1 + max(a, b)
    return look(root, float("-inf"), float("inf")) is not None`, gen: `R.choice([${AVL()}, ${BST()}, [5, 2, 8, 1, 6], [5, 2, 8, 1, 3, None, 9, None, None, None, 4]])`, n: 50, ex: ['is_avl([4, 2, 6, 1, 3]) is True', 'is_avl([1, None, 2, None, 3]) is False', 'is_avl([4, 2, 6, 1, 5]) is False'] }),
  fn({ en: 'Return `(lowest, highest)`: the smallest and the largest height that an AVL tree with n ≥ 1 nodes can have.', hi: '`(lowest, highest)` return karo: n ≥ 1 nodes ke AVL tree ki sabse kam aur sabse zyada sambhav height.', sig: 'avl_heights(n)', one: true,
    sol: c`def avl_heights(n):
    h, need, need_next = 0, 1, 2            # need = fewest nodes for height h
    while need_next <= n:
        h, need, need_next = h + 1, need_next, 1 + need_next + need
    return n.bit_length() - 1, h`, ref: c`def avl_heights(n):
    def fewest(h):
        return h + 1 if h < 1 else (2 if h == 1 else 1 + fewest(h - 1) + fewest(h - 2))
    h = 0
    while fewest(h + 1) <= n:
        h += 1
    low = 0
    while 2 ** (low + 1) - 1 < n:
        low += 1
    return low, h`, gen: 'R.randint(1, 300)', ex: ['avl_heights(7) == (2, 3)', 'avl_heights(1) == (0, 0)', 'avl_heights(1000000) == (19, 27)'] }),
  fn({ en: 'Build the **poorest** AVL tree of height h ≥ −1 (as few nodes as possible) with the keys 1, 2, 3, … in sorted order; at every node the left side is the higher one. For h = −1 return None.', hi: 'Height h ≥ −1 ka **sabse gareeb** AVL tree (kam se kam nodes) keys 1, 2, 3, … sorted kram mein ke saath banao; har node par left side oonchi ho. h = −1 par None.', sig: 'poorest_avl(h)', one: true, out: 'T',
    sol: c`def poorest_avl(h):
    key = 0

    def make(h):
        nonlocal key
        if h < 0:
            return None
        left = make(h - 1)               # build in sorted order: left, node, right
        key += 1
        node = TreeNode(key, left)
        node.right = make(h - 2)
        return node

    return make(h)`, gen: 'R.randint(-1, 7)', n: 9, ex: ['poorest_avl(1) == [2, 1]', 'poorest_avl(2) == [3, 2, 4, 1]'] }),
  fn({ en: 'Do an **ordinary** BST insert of the new key `k` (no repair!) into an AVL tree. Return the keys of all nodes that are unbalanced now, from the bottom to the top.', hi: 'AVL tree mein nayi key `k` ka **aam** BST insert karo (marammat nahi!). Ab jo nodes unbalanced hain unki keys neeche se upar return karo.', sig: 'crooked_after_insert(root, k)', io: 'T',
    sol: c`def crooked_after_insert(root, k):
    found = []

    def put(t):
        """New height of t after k was inserted below it."""
        if t is None:
            return 1
        if k < t.val:
            a, b = put(t.left), height(t.right)
        else:
            a, b = height(t.left), put(t.right)
        if abs(a - b) > 1:
            found.append(t.val)
        return 1 + max(a, b)

    def height(t):
        return 0 if t is None else 1 + max(height(t.left), height(t.right))

    put(root)
    return found`, gen: `(lambda t: (t, R.choice([v for v in range(40) if v not in t])))(${AVL('R.randint(2, 12)')})`, n: 40, ex: ['crooked_after_insert([2, 1], 0) == [2]', 'crooked_after_insert([50, 30, 70, 20, 40, 60, None, 10, None, 35], 5) == [20, 50]'] }),

  h('Practice: rotations', 'Practice: rotations'),
  fn({ en: 'Rotate at the **root**: `side` is `"right"` (the left child comes to the top) or `"left"` (the right child comes to the top). If the needed child doesn\'t exist, change nothing. Return the new root.', hi: '**Root** par rotate karo: `side` `"right"` (left child upar aata hai) ya `"left"` (right child upar). Zaroori child na ho to kuch mat badlo. Naya root return karo.', sig: 'rotate_root(root, side)', io: 'T', out: 'T',
    sol: c`def rotate_root(root, side):
    if side == "right" and root.left:
        top = root.left
        root.left, top.right = top.right, root
        return top
    if side == "left" and root.right:
        top = root.right
        root.right, top.left = top.left, root
        return top
    return root`, gen: `(${BST('R.randint(1, 9)')}, R.choice(["left", "right"]))`, ex: ['rotate_root([4, 2, 5, 1, 3], "right") == [2, 1, 4, None, None, 3, 5]', 'rotate_root([2, 1, 4, None, None, 3, 5], "left") == [4, 2, 5, 1, 3]'] }),
  fn({ en: 'Rotate the node with key k **above its parent** (nothing happens if k is the root). Return the root of the whole tree. k is in the tree.', hi: 'Key k wale node ko **uske parent ke upar** rotate karo (k root ho to kuch nahi). Poore tree ka root return karo. k tree mein hai.', sig: 'lift(root, k)', io: 'T', out: 'T',
    sol: c`def lift(root, k):
    if root.val == k:
        return root
    side, other = ("left", "right") if k < root.val else ("right", "left")
    child = getattr(root, side)
    if child.val != k:
        setattr(root, side, lift(child, k))
        return root
    setattr(root, side, getattr(child, other))       # the middle subtree changes its parent
    setattr(child, other, root)
    return child`, gen: `(lambda t: (t, R.choice([v for v in t if v is not None])))(${BST('R.randint(1, 10)')})`, ex: ['lift([4, 2, 5, 1, 3], 3) == [4, 3, 5, 2, None, None, None, 1]', 'lift([4, 2, 5, 1, 3], 2) == [2, 1, 4, None, None, 3, 5]'] }),
  fn({ en: 'z, y, x are the keys of an unbalanced node, its higher child and its higher grandchild. Return `(kind, new_top)`: kind is `"single"` or `"double"`, new_top the key that ends up on top.', hi: 'z, y, x unbalanced node, uske oonche child aur oonche pote ki keys hain. `(kind, new_top)` return karo: kind `"single"` ya `"double"`, new_top wo key jo upar aati hai.', sig: 'rotation_kind(z, y, x)',
    sol: c`def rotation_kind(z, y, x):
    same_side = (y < z) == (x < y)
    return ("single", y) if same_side else ("double", x)`, ref: c`def rotation_kind(z, y, x):
    top = sorted([x, y, z])[1]
    return ("single" if top == y else "double", top)`, gen: '(lambda a, b, d: R.choice([(d, b, a), (d, a, b), (a, b, d), (a, d, b)]))(*sorted(R.sample(range(100), 3)))', ex: ['rotation_kind(50, 20, 35) == ("double", 35)', 'rotation_kind(10, 20, 30) == ("single", 20)'] }),
  fn({ en: '**Rebalance one node.** Both subtrees of the root are AVL trees whose heights differ by at most 2. Return the balanced tree (single or double rotation; if the grandchildren are equally high, use the single one).', hi: '**Ek node theek karo.** Root ke dono subtrees AVL trees hain jinki heights ka farak zyada se zyada 2 hai. Balanced tree return karo (single ya double rotation; pote barabar oonche hon to single).', sig: 'rebalance_root(root)', one: true, io: 'T', out: 'T',
    sol: c`def rebalance_root(root):
    def height(t):
        return 0 if t is None else 1 + max(height(t.left), height(t.right))

    def right(t):
        top = t.left
        t.left, top.right = top.right, t
        return top

    def left(t):
        top = t.right
        t.right, top.left = top.left, t
        return top

    if root is None:
        return None
    diff = height(root.left) - height(root.right)
    if diff == 2:
        y = root.left
        if height(y.left) < height(y.right):
            root.left = left(y)
        return right(root)
    if diff == -2:
        y = root.right
        if height(y.right) < height(y.left):
            root.right = right(y)
        return left(root)
    return root`, ref: `${REF}\ndef rebalance_root(root):\n    return _fix(root) if root else None`, gen: 'R.choice([[3, 2, None, 1], [1, None, 3, 2], [3, 1, None, None, 2], [5, 3, 6, 2, 4, None, None, 1], [5, 2, 6, 1, 3, None, None, None, None, None, 4], [5, 2, 6, 1, 4, None, None, None, None, 3], [2, 1, 6, None, None, 4, 7, 3], [2, 1, 6, None, None, 4, 7, None, None, None, 9], [2, 1, 4, None, None, 3, 5, None, None, None, 6], [2, 1], [4, 2, None, 1, 3], []])', n: 24, ex: ['rebalance_root([3, 1, None, None, 2]) == [2, 1, 3]', 'rebalance_root([4, 2, None, 1, 3]) == [2, 1, 4, None, None, 3]'] }),
  fn({ en: 'Turn any BST into a **chain to the right** by right rotations: as long as the present node has a left child, rotate it to the top; then go one step to the right. Return `(keys from top to bottom, number of rotations)`.', hi: 'Kisi bhi BST ko right rotations se **right ki chain** banao: jab tak current node ka left child ho, use upar rotate karo; phir ek kadam right. `(keys upar se neeche, rotations ki ginti)` return karo.', sig: 'to_vine(root)', one: true, io: 'T',
    sol: c`def to_vine(root):
    keys, rotations, t = [], 0, root
    while t:
        while t.left:
            top = t.left
            t.left, top.right = top.right, t
            t = top
            rotations += 1
        keys.append(t.val)               # nothing smaller is left: t is in its final place
        t = t.right
    return keys, rotations`, ref: c`def to_vine(root):
    def go(t):
        return go(t.left) + [t.val] + go(t.right) if t else []
    spine, t = 0, root
    while t:
        spine, t = spine + 1, t.right
    keys = go(root)
    return keys, len(keys) - spine      # every rotation brings one node to the right edge`, gen: BST('R.randint(0, 12)'), ex: ['to_vine([4, 2, 6, 1, 3, 5, 7]) == ([1, 2, 3, 4, 5, 6, 7], 4)', 'to_vine([1, None, 2]) == ([1, 2], 0)'] }),

  h('Practice: insert and delete', 'Practice: insert aur delete'),
  fn({ en: 'Insert the new key k into an AVL tree and return the balanced tree.', hi: 'AVL tree mein nayi key k daalo aur balanced tree return karo.', sig: 'avl_insert(root, k)', io: 'T', out: 'T',
    sol: c`def avl_insert(root, k):
    def height(t):
        return 0 if t is None else 1 + max(height(t.left), height(t.right))

    def right(t):
        top = t.left
        t.left, top.right = top.right, t
        return top

    def left(t):
        top = t.right
        t.right, top.left = top.left, t
        return top

    def put(t):
        if t is None:
            return TreeNode(k)
        if k < t.val:
            t.left = put(t.left)
        else:
            t.right = put(t.right)
        diff = height(t.left) - height(t.right)
        if diff > 1:
            if k > t.left.val:
                t.left = left(t.left)            # k went left, then right
            return right(t)
        if diff < -1:
            if k < t.right.val:
                t.right = right(t.right)
            return left(t)
        return t

    return put(root)`, ref: `${REF_INSERT}\ndef avl_insert(root, k):\n    return _insert(root, k)`, gen: `(lambda t: (t, R.choice([v for v in range(40) if v not in t])))(${AVL()})`, n: 40, ex: ['avl_insert([2, 1], 0) == [1, 0, 2]', 'avl_insert([50, 30, 70, 20, 40], 35) == [40, 30, 50, 20, 35, None, 70]'] }),
  fn({ en: 'Insert the keys one after the other into an empty AVL tree. Return the tree. Trace 8, 19, 27, 51, 4, 13 on paper first!', hi: 'Keys ek-ek karke khaali AVL tree mein daalo. Tree return karo. Pehle kaagaz par 8, 19, 27, 51, 4, 13 chalao!', sig: 'avl_from_keys(keys)', one: true, out: 'T',
    sol: c`def avl_from_keys(keys):
    height = {None: 0}                      # node -> height

    def update(t):
        height[t] = 1 + max(height[t.left], height[t.right])

    def right(t):
        top = t.left
        t.left, top.right = top.right, t
        update(t)
        update(top)
        return top

    def left(t):
        top = t.right
        t.right, top.left = top.left, t
        update(t)
        update(top)
        return top

    def put(t, k):
        if t is None:
            t = TreeNode(k)
        elif k < t.val:
            t.left = put(t.left, k)
        elif k > t.val:
            t.right = put(t.right, k)
        update(t)
        diff = height[t.left] - height[t.right]
        if diff > 1:
            if k > t.left.val:
                t.left = left(t.left)
            return right(t)
        if diff < -1:
            if k < t.right.val:
                t.right = right(t.right)
            return left(t)
        return t

    root = None
    for k in keys:
        root = put(root, k)
    return root`, ref: `${REF_INSERT}\ndef avl_from_keys(keys):\n    root = None\n    for k in keys:\n        root = _insert(root, k)\n    return root`, gen: 'R.choice([R.sample(range(40), R.randint(0, 14)), list(range(R.randint(1, 14))), list(range(R.randint(1, 14), 0, -1))])', ex: ['avl_from_keys([1, 2, 3, 4, 5, 6, 7]) == [4, 2, 6, 1, 3, 5, 7]', 'avl_from_keys([8, 19, 27, 51, 4, 13]) == [19, 8, 27, 4, 13, None, 51]'] }),
  fn({ en: 'Delete the key k (nothing happens if it is missing) from an AVL tree and return the balanced tree. Two children: replace by the largest key on the left. Rebalance on the whole way up.', hi: 'AVL tree se key k delete karo (na ho to kuch nahi) aur balanced tree return karo. Do children: left ki sabse badi key se badlo. Poore raaste upar rebalance.', sig: 'avl_delete(root, k)', io: 'T', out: 'T',
    sol: c`def avl_delete(root, k):
    def height(t):
        return 0 if t is None else 1 + max(height(t.left), height(t.right))

    def right(t):
        top = t.left
        t.left, top.right = top.right, t
        return top

    def left(t):
        top = t.right
        t.right, top.left = top.left, t
        return top

    def fix(t):
        diff = height(t.left) - height(t.right)
        if diff > 1:
            if height(t.left.left) < height(t.left.right):    # equal heights: single rotation
                t.left = left(t.left)
            return right(t)
        if diff < -1:
            if height(t.right.right) < height(t.right.left):
                t.right = right(t.right)
            return left(t)
        return t

    def cut(t, k):
        if t is None:
            return None
        if k < t.val:
            t.left = cut(t.left, k)
        elif k > t.val:
            t.right = cut(t.right, k)
        elif t.left is None or t.right is None:
            return t.left or t.right
        else:
            p = t.left
            while p.right:
                p = p.right
            t.val = p.val
            t.left = cut(t.left, p.val)
        return fix(t)

    return cut(root, k)`, gen: `(lambda t: (t, R.choice([v for v in t if v is not None] + [99])))(${AVL('R.randint(1, 14)')})`, n: 40, ex: ['avl_delete([2, 1, 4, None, None, 3, 5], 1) == [4, 2, 5, None, 3]', 'avl_delete([5, 3, 8, 2, 4, 7, 10, 1, None, None, None, 6, None, 9, 11], 4) == [5, 2, 8, 1, 3, 7, 10, None, None, None, None, 6, None, 9, 11]'] }),
  fn({ en: '**The worst delete.** Take the poorest AVL tree of height h (keys 1, 2, 3, …, left side always higher), and delete the **largest** key. Count the rebalancings (each single or double rotation counts once) on the way up. Watch how the number grows with h.', hi: '**Sabse bura delete.** Height h ka sabse gareeb AVL tree lo (keys 1, 2, 3, …, left side hamesha oonchi), aur **sabse badi** key delete karo. Upar jaate hue rebalancings gino (har single ya double rotation ek baar). Dekho h ke saath ginti kaise badhti hai.', sig: 'repairs_after_worst_delete(h)', one: true,
    sol: c`def repairs_after_worst_delete(h):
    # Trees as nested tuples (height, left, right); keys are not needed here.
    def make(h):
        return None if h < 0 else (h, make(h - 1), make(h - 2))

    def height(t):
        return -1 if t is None else t[0]

    def node(a, b):
        return (1 + max(height(a), height(b)), a, b)

    repairs = 0

    def cut_largest(t):
        nonlocal repairs
        _, a, b = t
        if b is None:
            return a
        b = cut_largest(b)
        if height(a) - height(b) <= 1:
            return node(a, b)
        repairs += 1
        _, aa, ab = a
        if height(aa) >= height(ab):                      # single rotation
            return node(aa, node(ab, b))
        return node(node(aa, ab[1]), node(ab[2], b))      # double rotation

    cut_largest(make(h))
    return repairs`, ref: `${REF.replace('def _fix(t):', 'count = [0]\n\ndef _fix(t):')}
def repairs_after_worst_delete(h):
    key = [0]
    def make(h):
        if h < 0:
            return None
        left = make(h - 1)
        key[0] += 1
        t = TreeNode(key[0], left)
        t.right = make(h - 2)
        return t
    done = 0
    def cut(t):
        nonlocal done
        if t.right is None:
            return t.left
        t.right = cut(t.right)
        if abs(_h(t.left) - _h(t.right)) > 1:
            done += 1
        return _fix(t)
    cut(make(h))
    return done`, gen: 'R.randint(0, 10)', n: 11, ex: ['repairs_after_worst_delete(2) == 1', 'repairs_after_worst_delete(4) == 2'] }),
  fn({ en: 'Sort the list (duplicates allowed!) with an AVL tree in O(n log n) in **every** case: insert all, then read inorder. Give each number a counter.', hi: 'List (duplicates allowed!) ko AVL tree se **har** haal mein O(n log n) mein sort karo: sab insert, phir inorder padho. Har number ko counter do.', sig: 'avl_sort(nums)', one: true, forbid: ['sorted', 'sort'], big: 'list(range(3000))', limit: 4,
    sol: c`def avl_sort(nums):
    # node = [key, copies, height, left, right]
    def h(t):
        return t[2] if t else 0

    def update(t):
        t[2] = 1 + max(h(t[3]), h(t[4]))

    def rotate(t, down, up):
        """The child at index down comes to the top."""
        top = t[down]
        t[down], top[up] = top[up], t
        update(t)
        update(top)
        return top

    def put(t, k):
        if t is None:
            return [k, 1, 1, None, None]
        if k == t[0]:
            t[1] += 1
            return t
        side, other = (3, 4) if k < t[0] else (4, 3)
        t[side] = put(t[side], k)
        update(t)
        if h(t[side]) - h(t[other]) > 1:
            child = t[side]
            if h(child[side]) < h(child[other]):
                t[side] = rotate(child, other, side)
            return rotate(t, side, other)
        return t

    def walk(t):
        if t:
            yield from walk(t[3])
            yield from [t[0]] * t[1]
            yield from walk(t[4])

    root = None
    for k in nums:
        root = put(root, k)
    return list(walk(root))`, ref: c`def avl_sort(nums):
    return sorted(nums)`, gen: 'rand_list(R, nmax=20)', ex: ['avl_sort([3, 1, 3, 2]) == [1, 2, 3, 3]'] }),

  h('Practice: AVL classes', 'Practice: AVL classes'),
  cls({ name: 'RankAVL', en: '**Balanced and with ranks.** `add(k)` → True/False (exists already); `remove(k)` → True/False; `size()`; `at_index(i)` (`IndexError`); `index_of(k)` (`KeyError`); `count_range(a, b)` for a ≤ key < b; `height_ok()` → True if the height is at most 1.45 · log₂(n + 2). Every node stores height **and** size; a rotation must repair both.', hi: '**Balanced aur ranks ke saath.** `add(k)` → True/False (pehle se ho); `remove(k)` → True/False; `size()`; `at_index(i)` (`IndexError`); `index_of(k)` (`KeyError`); `count_range(a, b)` a ≤ key < b; `height_ok()` → True agar height zyada se zyada 1.45 · log₂(n + 2). Har node height **aur** size rakhta hai; rotation dono theek kare.',
    starter: c`class RankAVL:
    def __init__(self):
        self._root = None
`,
    sol: c`from math import log2

class _Node:
    def __init__(self, key):
        self.key, self.left, self.right, self.height, self.size = key, None, None, 0, 1


def _h(t):
    return t.height if t else -1


def _n(t):
    return t.size if t else 0


def _update(t):
    t.height = 1 + max(_h(t.left), _h(t.right))
    t.size = 1 + _n(t.left) + _n(t.right)


def _rotate(t, side, other):
    top = getattr(t, side)
    setattr(t, side, getattr(top, other))
    setattr(top, other, t)
    _update(t)
    _update(top)
    return top


def _fix(t):
    _update(t)
    if abs(_h(t.left) - _h(t.right)) < 2:
        return t
    side, other = ("left", "right") if _h(t.left) > _h(t.right) else ("right", "left")
    child = getattr(t, side)
    if _h(getattr(child, side)) < _h(getattr(child, other)):
        setattr(t, side, _rotate(child, other, side))
    return _rotate(t, side, other)


class RankAVL:
    def __init__(self):
        self._root = None

    def _smaller(self, k):
        count, t = 0, self._root
        while t:
            if t.key < k:
                count, t = count + _n(t.left) + 1, t.right
            else:
                t = t.left
        return count

    def _has(self, k):
        t = self._root
        while t and t.key != k:
            t = t.left if k < t.key else t.right
        return t is not None

    def add(self, k):
        if self._has(k):
            return False

        def put(t):
            if t is None:
                return _Node(k)
            if k < t.key:
                t.left = put(t.left)
            else:
                t.right = put(t.right)
            return _fix(t)

        self._root = put(self._root)
        return True

    def remove(self, k):
        if not self._has(k):
            return False

        def cut(t, k):
            if k < t.key:
                t.left = cut(t.left, k)
            elif k > t.key:
                t.right = cut(t.right, k)
            elif t.left is None or t.right is None:
                return t.left or t.right
            else:
                p = t.left
                while p.right:
                    p = p.right
                t.key = p.key
                t.left = cut(t.left, p.key)
            return _fix(t)

        self._root = cut(self._root, k)
        return True

    def size(self):
        return _n(self._root)

    def at_index(self, i):
        if not 0 <= i < self.size():
            raise IndexError(i)
        t = self._root
        while i != _n(t.left):
            if i < _n(t.left):
                t = t.left
            else:
                i, t = i - _n(t.left) - 1, t.right
        return t.key

    def index_of(self, k):
        if not self._has(k):
            raise KeyError(k)
        return self._smaller(k)

    def count_range(self, a, b):
        return max(0, self._smaller(b) - self._smaller(a))

    def height_ok(self):
        return _h(self._root) <= 1.45 * log2(self.size() + 2)`,
    ops: '[[()] + [("add", k) for k in range(1, 40)] + [("height_ok",), ("at_index", 10), ("index_of", 20), ("count_range", 5, 15), ("remove", 11), ("remove", 11), ("at_index", 10), ("at_index", 38)] + [("remove", k) for k in range(20, 40)] + [("height_ok",), ("size",)]]',
    gen: '[()] + [R.choice([("add", R.randint(0, 60)), ("add", R.randint(0, 60)), ("remove", R.randint(0, 60)), ("at_index", R.randint(0, 12)), ("index_of", R.randint(0, 60)), ("count_range", R.randint(0, 60), R.randint(0, 60)), ("height_ok",)]) for _ in range(50)] + [("size",)]' }),
  cls({ name: 'SmallAVL', en: '**Only a balance factor** (left height − right height: −1, 0, +1) in each node, no heights. `insert(k)` returns True if the whole tree became higher (False also for an existing key). `shape()` returns the preorder as a list of `(key, balance)`. Idea: a recursive insert reports "this subtree grew", and the parent updates its factor.', hi: 'Har node mein **sirf balance factor** (left height − right height: −1, 0, +1), heights nahi. `insert(k)` True deta hai agar poora tree ooncha hua (key pehle se ho to bhi False). `shape()` preorder `(key, balance)` ki list mein deta hai. Idea: recursive insert batata hai "ye subtree badha", aur parent apna factor update karta hai.',
    starter: c`class SmallAVL:
    def __init__(self):
        self._root = None                 # a node is a list [key, balance, left, right]

    def insert(self, k):
        pass

    def shape(self):
        def walk(t):
            return [(t[0], t[1])] + walk(t[2]) + walk(t[3]) if t else []
        return walk(self._root)
`,
    sol: c`class SmallAVL:
    def __init__(self):
        self._root = None

    def insert(self, k):
        self._root, grew = self._put(self._root, k)
        return grew

    def _put(self, t, k):
        """(new root of this subtree, did it become higher?)"""
        if t is None:
            return [k, 0, None, None], True
        if k == t[0]:
            return t, False
        side, sign = (2, 1) if k < t[0] else (3, -1)
        t[side], grew = self._put(t[side], k)
        if not grew:
            return t, False
        if t[1] != sign:                    # it was level or lower on this side
            t[1] += sign
            return t, t[1] != 0
        return self._repair(t, side, sign), False

    def _repair(self, z, side, sign):
        other = 5 - side
        y = z[side]
        if y[1] == sign:                    # straight: single rotation
            z[side], y[other] = y[other], z
            z[1] = y[1] = 0
            return y
        x = y[other]                        # crooked: x comes to the top
        y[other], z[side] = x[side], x[other]
        x[side], x[other] = y, z
        z[1] = -sign if x[1] == sign else 0
        y[1] = sign if x[1] == -sign else 0
        x[1] = 0
        return x

    def shape(self):
        def walk(t):
            return [(t[0], t[1])] + walk(t[2]) + walk(t[3]) if t else []
        return walk(self._root)`,
    ops: '[[(), ("insert", 5), ("insert", 3), ("insert", 4), ("shape",), ("insert", 4), ("insert", 8), ("insert", 9), ("insert", 10), ("shape",)]]',
    gen: '[()] + [("insert", k) for k in R.choice([R.sample(range(50), R.randint(3, 20)), list(range(R.randint(3, 16)))])] + [("shape",)]' }),
  prog({ en: '**Watch the repairs.** Read a line of different numbers and insert them into an AVL tree. After every insert that needs a repair print `insert k: single at z` or `insert k: double at z`, where z is the key of the unbalanced node. At the end print `root r height h`.', hi: '**Marammat dekho.** Alag numbers ki line padho aur AVL tree mein insert karo. Har us insert ke baad jisme marammat lagi, `insert k: single at z` ya `insert k: double at z` print karo, z unbalanced node ki key. Ant mein `root r height h`.',
    sol: c`class Node:
    def __init__(self, key):
        self.key, self.left, self.right, self.h = key, None, None, 0

def h(t):
    return t.h if t else -1

def update(t):
    t.h = 1 + max(h(t.left), h(t.right))

def rotate(t, side, other):
    top = getattr(t, side)
    setattr(t, side, getattr(top, other))
    setattr(top, other, t)
    update(t)
    update(top)
    return top

def insert(t, k):
    if t is None:
        return Node(k)
    side, other = ("left", "right") if k < t.key else ("right", "left")
    setattr(t, side, insert(getattr(t, side), k))
    update(t)
    child = getattr(t, side)
    if h(child) - h(getattr(t, other)) < 2:
        return t
    kind = "single"
    if h(getattr(child, side)) < h(getattr(child, other)):
        kind = "double"
        setattr(t, side, rotate(child, other, side))
    print(f"insert {k}: {kind} at {t.key}")
    return rotate(t, side, other)

root = None
for k in map(int, input().split()):
    root = insert(root, k)
print("root", root.key, "height", root.h)`, inputs: ['10 20 30 40 50 25', '8 19 27 51 4 13 21 33 60 15 2'], gen: '" ".join(map(str, R.sample(range(60), R.randint(1, 14))))' }),
);
