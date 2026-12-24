// DSA › Search trees › 6. Splay trees. Original lesson for CodeSeekho.
import { c, p, h, tip, warn, ex, quiz, mcq, out, fn, cls, prog, lesson } from '../kit.js';
import { BST } from './l1-bst-basics.js';

const withRun = (stub, sol, runner) => ({
  starter: `${stub.trim()}\n\n\n# test helper: leave this part as it is\n${runner.trim()}\n`,
  sol: `${sol.trim()}\n\n\n${runner.trim()}`,
});
// recursive bottom-up splay, clearly different from the solutions: used as reference
const REF = c`def _splay(root, key):
    way, t = [], root
    while t:
        way.append(t)
        if key == t.val:
            break
        t = t.left if key < t.val else t.right
    if not way:
        return None
    x = way.pop()

    def up(child, parent):
        if parent.left is child:
            parent.left, child.right = child.right, parent
        else:
            parent.right, child.left = child.left, parent

    while way:
        y = way.pop()
        if not way:
            up(x, y)
            break
        z = way.pop()
        above = way[-1] if way else None
        if (z.left is y) == (y.left is x):
            up(y, z)
            up(x, y)
        else:
            up(x, y)
            if x.val < z.val:
                z.left = x
            else:
                z.right = x
            up(x, z)
        if above:
            if x.val < above.val:
                above.left = x
            else:
                above.right = x
    return x
`;
export default lesson('splay-trees', 'Splay trees: the last one used goes to the top', 'Splay trees: jo abhi use hua wo upar',
  p(`Look at your phone: the apps you used last are at the top of the list. You don't care whether the list is "balanced"; you care that things you need **again and again** are close.

The **splay tree** (Sleator and Tarjan, 1985) does exactly this with a search tree. It stores no heights, no colours, nothing extra. It has only one habit: **after every operation, the node that was used is rotated all the way up to the root.** This is called *splaying*.

A single operation can be slow, up to O(n). But any long series of m operations costs only O(m log n) in total: O(log n) **amortized**. And if a few keys are used most of the time, it becomes even faster than a perfectly balanced tree. Good for caches, compression programs and network routers.`,
    `Apna phone dekho: jo apps abhi use kiye wo list mein upar hain. Tumhe farak nahi padta ki list "balanced" hai; farak padta hai ki **baar-baar** chahiye cheezein paas hon.

**Splay tree** (Sleator aur Tarjan, 1985) search tree ke saath bilkul yahi karta hai. Heights nahi, rang nahi, kuch extra nahi rakhta. Bas ek aadat: **har operation ke baad, use hua node ghumakar root tak laaya jaata hai.** Ise *splaying* kehte hain.

Ek akela operation dheema ho sakta hai, O(n) tak. Par m operations ki koi bhi lambi series kul sirf O(m log n): O(log n) **amortized**. Aur agar kuch hi keys zyada use hon to ye perfectly balanced tree se bhi tez ho jaata hai. Caches, compression programs aur network routers ke liye accha.`),
  h('Three kinds of steps', 'Teen tarah ke kadam'),
  p(`Let x be the node on its way up, y its parent, z its grandparent.

| Case | Situation | Do |
|---|---|---|
| **zig-zig** | x and y are on the same side | first rotate **y** above z, then x above y |
| **zig-zag** | x and y are on different sides | rotate x above y, then x above z |
| **zig** | y is the root | rotate x above y (only as the last step) |

The order in zig-zig looks strange, but it is the whole secret. If you simply rotated x upwards step by step, a chain would stay a chain. With zig-zig, the depth of the nodes on the path is roughly **halved** each time.

**Which node is splayed?**

- search: the node found; if the key is missing, the **last node visited**,
- insert: the new node,
- delete: the parent of the node that really disappeared.`,
    `x upar jaane wala node, y uska parent, z grandparent.

| Case | Haalat | Karo |
|---|---|---|
| **zig-zig** | x aur y ek hi taraf | pehle **y** ko z ke upar, phir x ko y ke upar |
| **zig-zag** | x aur y alag taraf | x ko y ke upar, phir x ko z ke upar |
| **zig** | y root hai | x ko y ke upar (sirf aakhri kadam) |

Zig-zig ka kram ajeeb lagta hai, par poora raaz wahi hai. x ko bas kadam-kadam upar ghumate to chain chain hi rehti. Zig-zig se raaste ke nodes ki depth har baar lagbhag **aadhi** ho jaati hai.

**Kaunsa node splay hota hai?**

- search: mila hua node; key na ho to **aakhri dekha gaya node**,
- insert: naya node,
- delete: us node ka parent jo sach mein gayab hua.`),
  ex('A chain folds itself up', 'Chain khud simat jaati hai', c`class Node:
    def __init__(self, key, left=None, right=None):
        self.key, self.left, self.right = key, left, right

def splay(root, key):
    way, t = [], root                          # the search path
    while t:
        way.append(t)
        if key == t.key:
            break
        t = t.left if key < t.key else t.right
    if not way:
        return None
    x = way.pop()

    def lift(child, parent):                   # one rotation: child goes above parent
        if parent.left is child:
            parent.left, child.right = child.right, parent
        else:
            parent.right, child.left = child.left, parent

    while way:
        y = way.pop()
        if way:
            z = way.pop()
            if (z.left is y) == (y.left is x):
                lift(y, z)                     # zig-zig: the parent first
                lift(x, y)
            else:
                lift(x, y)                     # zig-zag
                if z.left is y:
                    z.left = x
                else:
                    z.right = x
                lift(x, z)
            if way:                            # hang the result below the next ancestor
                if way[-1].left is z:
                    way[-1].left = x
                else:
                    way[-1].right = x
        else:
            lift(x, y)                         # zig
    return x

def height(t):
    return 1 + max(height(t.left), height(t.right)) if t else -1

root = None
for key in range(1, 17):
    root = Node(key, root)                     # a chain: 16 on top, 1 at the very bottom
print("height", height(root))
for key in [1, 3, 1, 3]:
    root = splay(root, key)
    print("access", key, "-> root", root.key, "height", height(root))`,
    `- The first access to 1 walks through all 16 nodes. That's expensive, but it repairs the tree: the height falls from 15 to 9.
- The next access is much cheaper. The expensive one has "paid" for the cheap ones: that's what *amortized* means.
- No node stores anything besides key and links.`,
    `- 1 tak pehli pahunch saare 16 nodes se guzarti hai. Mehngi hai, par tree theek kar deti hai: height 15 se 9.
- Agli pahunch bahut sasti. Mehngi wali ne sasti waalon ka "kharcha bhar diya": *amortized* ka yahi matlab.
- Koi node key aur links ke alawa kuch nahi rakhta.`),
  h('Why is it fast? The idea of the proof', 'Ye tez kyun hai? Proof ka idea'),
  p(`Imagine a savings account for the tree. For each node w let size(w) be the number of nodes in its subtree, and its **rank** r(w) = log₂ size(w). The rule: the account must always contain the sum of all ranks. A chain has large ranks (many nodes with big subtrees), a balanced tree has small ones.

- An expensive splay happens only when x is deep. But then the splaying **lowers** the ranks of many nodes on the path, and the money set free pays for the rotations.
- One can show for each zig-zig or zig-zag: work + change of the account ≤ 3 · (new rank of x − old rank of x). For the last zig it's at most one coin more.
- Added up over all steps, the ranks of x **telescope**: only the last minus the first remains, and that is at most 3 · log₂ n + 1.

So every operation has to pay in only O(log n) coins, however long its path was. A series of m operations costs O(m log n). And one can show even more: a key that is requested f times in m operations costs only O(log(m / f)) per request. Frequent keys are cheap.`,
    `Tree ke liye ek bachat khaata socho. Har node w ke liye size(w) uske subtree ke nodes, aur uska **rank** r(w) = log₂ size(w). Niyam: khaate mein hamesha saare ranks ka jod hona chahiye. Chain ke ranks bade hote hain (bade subtrees wale bahut nodes), balanced tree ke chhote.

- Mehnga splay sirf tab hota hai jab x gehra ho. Par tab splaying raaste ke bahut nodes ke ranks **ghatata** hai, aur jo paisa chhoota wo rotations ka kharcha deta hai.
- Har zig-zig ya zig-zag ke liye dikha sakte hain: kaam + khaate ka badlaav ≤ 3 · (x ka naya rank − x ka purana rank). Aakhri zig mein zyada se zyada ek sikka aur.
- Saare kadam jodne par x ke ranks **telescope** ho jaate hain: sirf aakhri minus pehla bachta hai, aur wo zyada se zyada 3 · log₂ n + 1.

Yaani har operation ko sirf O(log n) sikke dene hain, raasta kitna bhi lamba ho. m operations ki series O(m log n). Aur isse bhi zyada dikha sakte hain: m operations mein f baar maangi gayi key ka har request ka kharcha sirf O(log(m / f)). Baar-baar wali keys sasti.`),
  tip(`**Top-down splaying** needs only one walk: on the way down you cut the tree into three parts (smaller keys, the rest, larger keys) and glue them together at the end. No parent links, no list of the path. You'll write it below.`,
    `**Top-down splaying** mein sirf ek baar neeche jaana hota hai: raaste mein tree ko teen hisson mein kaato (chhoti keys, baaki, badi keys) aur ant mein jodo. Parent links nahi, raaste ki list nahi. Neeche likhoge.`),
  warn(`In a splay tree even **searching** changes the tree. Two threads can't search at the same time without a lock, and a loop over the tree must not search in between.`,
    `Splay tree mein **search** bhi tree badalta hai. Do threads bina lock ke ek saath search nahi kar sakte, aur tree par loop ke beech search nahi karna chahiye.`),

  quiz(
    mcq('All keys are accessed once in increasing order. What does the splay tree look like afterwards?', 'Saari keys ek-ek baar badhte kram mein access hui. Splay tree kaisa dikhega?', [['A chain: the largest key on top, every node has only a left child', 'Chain: sabse badi key upar, har node ka sirf left child'], ['A perfect tree', 'Perfect tree'], ['A chain to the right', 'Right ki chain']], 0, 'After accessing k, the nodes up to k form a chain below k on the left.', 'k ko access karne ke baad k tak ke nodes k ke left mein chain bante hain.'),
    mcq('Can a splay tree sort n numbers in O(n log n) in the worst case?', 'Kya splay tree n numbers ko worst case mein O(n log n) mein sort kar sakta hai?', [['Yes: n inserts cost O(n log n) together, then one inorder walk', 'Haan: n inserts milkar O(n log n), phir ek inorder walk'], ['No, a single insert can take O(n)', 'Nahi, ek insert O(n) le sakta hai'], ['Only on average', 'Sirf ausatan']], 0, 'The amortized bound is a guarantee for the whole series, not an average over luck.', 'Amortized bound poori series ki guarantee hai, kismat ka ausat nahi.'),
    mcq('The worst height of a splay tree with n keys?', 'n keys ke splay tree ki sabse buri height?', ['n − 1', 'about 2 log n', 'about 1.44 log n', 'log n'], 0, 'It can be a chain at times; only the total cost of many operations is bounded.', 'Kabhi-kabhi chain ho sakta hai; sirf bahut operations ka kul kharcha seemit hai.'),
    mcq('x is the left child of y, y is the left child of z. The order of rotations?', 'x, y ka left child; y, z ka left child. Rotations ka kram?', [['y above z, then x above y', 'y z ke upar, phir x y ke upar'], ['x above y, then x above z', 'x y ke upar, phir x z ke upar'], ['only x above y', 'sirf x y ke upar']], 0, 'Zig-zig starts with the parent.', 'Zig-zig parent se shuru hota hai.'),
    mcq('A variant, "half-splaying", stops when the node has reached half of its old depth. What happens to the amortized cost?', 'Ek roop, "half-splaying", tab rukta hai jab node apni purani depth ke aadhe par pahunche. Amortized cost?', [['Still O(log n): each step halves the depth of the path enough to pay for itself', 'Phir bhi O(log n): har kadam raaste ki depth itni ghatata hai ki apna kharcha nikaal le'], ['It becomes O(n)', 'O(n) ho jaati hai'], ['It becomes O(1)', 'O(1) ho jaati hai']], 0, 'The same potential argument works with at most double the constants: the steps that are done still release potential in proportion to the depth.', 'Wahi potential wala tark zyada se zyada dugne constants ke saath chalta hai: jo kadam hote hain wo depth ke anupaat mein potential chhodte hain.'),
    mcq('Can a splay tree and a red-black tree with the same ten keys have exactly the same shape?', 'Kya same das keys ka splay tree aur red-black tree bilkul same shape ke ho sakte hain?', [['Yes: a splay tree can take any shape, for example a balanced one that can also be coloured', 'Haan: splay tree koi bhi shape le sakta hai, jaise balanced, jise rang bhi sakte hain'], ['No, never', 'Nahi, kabhi nahi'], ['Only with 7 keys', 'Sirf 7 keys par']], 0, 'Equal preorders of two search trees with the same keys mean equal trees. Below you search for such a series of inserts by computer.', 'Same keys ke do search trees ke preorder barabar yaani trees barabar. Neeche aisi insert series computer se dhoondhoge.'),
  ),

  h('Practice: splaying', 'Practice: splaying'),
  fn({ en: '**Splay.** Search for `key`, then bring the node found (or the last node visited, if the key is missing) to the root with zig-zig, zig-zag and zig steps from the bottom up. Return the new root (None for the empty tree).', hi: '**Splay.** `key` khojo, phir mila hua node (ya key na ho to aakhri dekha gaya node) zig-zig, zig-zag aur zig kadmon se neeche se upar root tak laao. Naya root return karo (khaali tree par None).', sig: 'splay_tree(root, key)', io: 'T', out: 'T',
    sol: c`def splay_tree(root, key):
    way, t = [], root
    while t:
        way.append(t)
        if key == t.val:
            break
        t = t.left if key < t.val else t.right
    if not way:
        return None
    x = way.pop()

    def lift(child, parent):
        if parent.left is child:
            parent.left, child.right = child.right, parent
        else:
            parent.right, child.left = child.left, parent

    while way:
        y = way.pop()
        top = y
        if not way:
            lift(x, y)
        else:
            z = top = way.pop()
            if (z.left is y) == (y.left is x):
                lift(y, z)
                lift(x, y)
            else:
                lift(x, y)
                if z.left is y:
                    z.left = x
                else:
                    z.right = x
                lift(x, z)
        if way:
            if way[-1].left is top:
                way[-1].left = x
            else:
                way[-1].right = x
    return x`, ref: `${REF}\ndef splay_tree(root, key):\n    return _splay(root, key)`, gen: `(${BST('R.randint(0, 12)')}, R.randint(0, 29))`, n: 40, ex: ['splay_tree([4, 3, 5, 2, None, None, None, 1], 1) == [1, None, 4, 2, 5, None, 3]', 'splay_tree([2, 1, 3], 9) == [3, 2, None, 1]'] }),
  fn({ en: 'Only the names: return the list of steps (`"zig"`, `"zig-zig"`, `"zig-zag"`, in the order in which they are done, so from the bottom up) that splaying the existing key k needs.', hi: 'Sirf naam: maujood key k ko splay karne ke kadam (`"zig"`, `"zig-zig"`, `"zig-zag"`, jis kram mein hote hain, yaani neeche se upar) ki list return karo.', sig: 'splay_steps(root, k)', io: 'T',
    sol: c`def splay_steps(root, k):
    turns, t = [], root
    while t.val != k:
        turns.append(k < t.val)
        t = t.left if k < t.val else t.right
    steps = []
    while len(turns) >= 2:
        a, b = turns.pop(), turns.pop()
        steps.append("zig-zig" if a == b else "zig-zag")
    return steps + ["zig"] * len(turns)`, gen: `(lambda t: (t, R.choice([v for v in t if v is not None])))(${BST('R.randint(1, 14)')})`, ex: ['splay_steps([4, 3, 5, 2, None, None, None, 1], 1) == ["zig-zig", "zig"]', 'splay_steps([5], 5) == []'] }),
  fn({ en: 'Access the keys in `keys` one after the other (splay each time). Return the final tree and look at it: first a sorted list of all keys, then the same key many times.', hi: '`keys` ki keys ek-ek karke access karo (har baar splay). Aakhri tree return karo aur dekho: pehle saari keys sorted, phir same key kai baar.', sig: 'access_all(root, keys)', io: 'T.', out: 'T',
    sol: c`def access_all(root, keys):
    def lift(child, parent):
        if parent.left is child:
            parent.left, child.right = child.right, parent
        else:
            parent.right, child.left = child.left, parent

    for key in keys:
        way, x = [], root
        while x.val != key:
            way.append(x)
            x = x.left if key < x.val else x.right
        while way:
            y = top = way.pop()
            if way:
                z = top = way.pop()
                if (z.left is y) == (y.left is x):
                    lift(y, z)                        # zig-zig
                else:
                    lift(x, y)                        # zig-zag
                    if z.left is y:
                        z.left = x
                    else:
                        z.right = x
                    y = z
            lift(x, y)
            if way:
                if way[-1].left is top:
                    way[-1].left = x
                else:
                    way[-1].right = x
        root = x
    return root`, ref: `${REF}\ndef access_all(root, keys):\n    for k in keys:\n        root = _splay(root, k)\n    return root`, gen: `(lambda t: (lambda v: (t, R.choice([sorted(v), [R.choice(v) for _ in range(4)], [R.choice(v)]])))([x for x in t if x is not None]))(${BST('R.randint(1, 10)')})`, n: 40, ex: ['access_all([2, 1, 4, None, None, 3, 5], [1, 2, 3, 4, 5]) == [5, 4, None, 3, None, 2, None, 1]'] }),
  cls({ name: 'SplayTree', en: '**The class.** `insert(k)` → True and splay the new node, or False and splay the existing one; `find(k)` → True/False, splay the node found or the last node visited; `delete(k)` → True/False: remove k (two children: replace by the largest key of the left subtree) and splay the **parent** of the node that disappeared (if it has one); if k is missing, splay the last node visited; `preorder()` → list of keys.', hi: '**Class.** `insert(k)` → True aur naya node splay, ya False aur maujood node splay; `find(k)` → True/False, mila hua ya aakhri dekha node splay; `delete(k)` → True/False: k hatao (do children: left subtree ki sabse badi key se badlo) aur gayab hue node ka **parent** splay (ho to); k na ho to aakhri dekha node splay; `preorder()` → keys ki list.',
    starter: c`class SplayTree:
    def __init__(self):
        self._root = None
`,
    sol: c`class _Node:
    def __init__(self, key, parent):
        self.key, self.parent, self.left, self.right = key, parent, None, None


class SplayTree:
    def __init__(self):
        self._root = None

    def _lift(self, x):
        """Rotate x above its parent, with parent links."""
        y, z = x.parent, x.parent.parent
        if y.left is x:
            y.left, x.right, middle = x.right, y, x.right
        else:
            y.right, x.left, middle = x.left, y, x.left
        if middle:
            middle.parent = y
        x.parent, y.parent = z, x
        if z is None:
            self._root = x
        elif z.left is y:
            z.left = x
        else:
            z.right = x

    def _splay(self, x):
        while x and x.parent:
            y, z = x.parent, x.parent.parent
            if z:
                self._lift(y if (z.left is y) == (y.left is x) else x)
            self._lift(x)

    def _last(self, k):
        """The node with key k, or the last node on the way to it."""
        last, t = None, self._root
        while t:
            last = t
            if t.key == k:
                break
            t = t.left if k < t.key else t.right
        return last

    def find(self, k):
        t = self._last(k)
        self._splay(t)
        return t is not None and t.key == k

    def insert(self, k):
        t = self._last(k)
        if t is None:
            self._root = _Node(k, None)
            return True
        if t.key == k:
            self._splay(t)
            return False
        new = _Node(k, t)
        if k < t.key:
            t.left = new
        else:
            t.right = new
        self._splay(new)
        return True

    def delete(self, k):
        t = self._last(k)
        if t is None:
            return False
        if t.key != k:
            self._splay(t)
            return False
        if t.left and t.right:
            p = t.left
            while p.right:
                p = p.right
            t.key, t = p.key, p
        child, up = t.left or t.right, t.parent
        if child:
            child.parent = up
        if up is None:
            self._root = child
        elif up.left is t:
            up.left = child
        else:
            up.right = child
        self._splay(up)
        return True

    def preorder(self):
        out, stack = [], [self._root]
        while stack:
            t = stack.pop()
            if t:
                out.append(t.key)
                stack += [t.right, t.left]
        return out`,
    ops: '[[()] + [("insert", k) for k in range(3, 30, 3)] + [("preorder",)] + [("find", k) for k in (4, 28, 13, 1, 22)] + [("preorder",)] + [("delete", k) for k in (15, 3, 27, 12)] + [("preorder",), ("delete", 99), ("preorder",)]]',
    gen: '[()] + [x for _ in range(20) for x in (R.choice([("insert", R.randint(0, 20)), ("insert", R.randint(0, 20)), ("find", R.randint(0, 20)), ("delete", R.randint(0, 20))]), ("preorder",))]' }),

  h('Practice: cost and shapes', 'Practice: cost aur shapes'),
  fn({ en: 'Count the cost: start with an empty splay tree, insert the different keys in the given order, then access the keys in `keys` again in the same order. Return the total number of **nodes visited** by all the searches (for an insert: the nodes on the way to the empty place). Try sorted keys: how large is the total for n = 1000?', hi: 'Kharcha gino: khaali splay tree se shuru, alag keys diye kram mein insert, phir `keys` ko usi kram mein dobara access. Saari khojon mein **dekhe gaye nodes** ki kul ginti return karo (insert mein: khaali jagah tak ke nodes). Sorted keys aazmao: n = 1000 par kul kitna?', sig: 'total_visits(keys)', one: true,
    sol: c`def total_visits(keys):
    visits, root = 0, None                 # node = [key, left, right]

    def lift(x, y):
        a, b = (1, 2) if y[1] is x else (2, 1)
        y[a], x[b] = x[b], y

    def replace(way, old, new):
        if way:
            way[-1][1 if way[-1][1] is old else 2] = new

    def access(root, key, create):
        nonlocal visits
        way, t = [], root
        while t:
            way.append(t)
            if t[0] == key:
                break
            t = t[1] if key < t[0] else t[2]
        visits += len(way)
        if create:
            new = [key, None, None]
            if way:
                way[-1][1 if key < way[-1][0] else 2] = new
            way.append(new)
        x = way.pop()
        while way:
            y = way.pop()
            if not way:
                lift(x, y)
                break
            z = way.pop()
            replace(way, z, x)
            if (z[1] is y) == (y[1] is x):
                lift(y, z)
                lift(x, y)
            else:
                lift(x, y)
                z[1 if z[1] is y else 2] = x
                lift(x, z)
        return x

    for k in keys:
        root = access(root, k, True)
    for k in keys:
        root = access(root, k, False)
    return visits`, ref: `${REF}
def total_visits(keys):
    visits, root = 0, None
    for again in (0, 1):
        for k in keys:
            last, t = None, root
            while t:
                visits += 1
                last = t
                if t.val == k:
                    break
                t = t.left if k < t.val else t.right
            if not again:
                n = TreeNode(k)
                if last is None:
                    root = n
                elif k < last.val:
                    last.left = n
                else:
                    last.right = n
            root = _splay(root, k)
    return visits`, gen: 'R.choice([R.sample(range(40), R.randint(1, 15)), list(range(R.randint(1, 30)))])', ex: ['total_visits([1, 2, 3]) == 9', 'total_visits([7]) == 1'] }),
  fn({ en: '**Top-down splaying**, one walk only. Keep two extra trees: L (keys smaller than the target) and R (larger keys). At node t, with the target on the left: if the target is also smaller than the left child, rotate the left child above t first; then hang t as the new leftmost node into R and go on with t.left. (Mirror image for the right.) Stop when the key is found or the way ends. At the end: t.left goes to the right edge of L, t.right to the left edge of R, and L, R become the children of t. Return t.', hi: '**Top-down splaying**, sirf ek baar neeche. Do extra trees rakho: L (target se chhoti keys) aur R (badi keys). Node t par target left mein ho: agar target left child se bhi chhota ho to pehle left child ko t ke upar rotate karo; phir t ko R ke naye sabse-left node ki tarah latkao aur t.left ke saath aage badho. (Right ke liye ulta.) Key mile ya raasta khatam ho to ruko. Ant mein: t.left L ke right kinare par, t.right R ke left kinare par, aur L, R t ke children bante hain. t return karo.', sig: 'splay_top_down(root, key)', io: 'T', out: 'T',
    sol: c`def splay_top_down(root, key):
    if root is None:
        return None
    header = small_edge = large_edge = TreeNode()      # header.right = L, header.left = R
    t = root
    while t.val != key:
        if key < t.val:
            if t.left and key < t.left.val:            # zig-zig: rotate first
                y = t.left
                t.left, y.right = y.right, t
                t = y
            if t.left is None:
                break
            large_edge.left = t                        # t and its right side are larger
            large_edge = t
            t = t.left
        else:
            if t.right and key > t.right.val:
                y = t.right
                t.right, y.left = y.left, t
                t = y
            if t.right is None:
                break
            small_edge.right = t
            small_edge = t
            t = t.right
    small_edge.right, large_edge.left = t.left, t.right
    t.left, t.right = header.right, header.left
    return t`, ref: c`def splay_top_down(root, key):
    # the same algorithm with nested tuples: L and R are built by recursion
    def tup(t):
        return (tup(t.left), t.val, tup(t.right)) if t else None
    def tree(t):
        return TreeNode(t[1], tree(t[0]), tree(t[2])) if t else None
    def add_right(L, t):
        return t if L is None else (L[0], L[1], add_right(L[2], t))
    def add_left(R, t):
        return t if R is None else (add_left(R[0], t), R[1], R[2])
    if root is None:
        return None
    t, L, R = tup(root), None, None
    while t[1] != key:
        a, k, b = t
        if key < k:
            if a and key < a[1]:
                t = (a[0], a[1], (a[2], k, b))
            if t[0] is None:
                break
            R = add_left(R, (None, t[1], t[2]))
            t = t[0]
        else:
            if b and key > b[1]:
                t = ((a, k, b[0]), b[1], b[2])
            if t[2] is None:
                break
            L = add_right(L, (t[0], t[1], None))
            t = t[2]
    return tree((add_right(L, t[0]), t[1], add_left(R, t[2])))`, gen: `(${BST('R.randint(0, 12)')}, R.randint(0, 29))`, n: 50, ex: ['splay_top_down([2, 1, 3], 3) == [3, 2, None, 1]', 'splay_top_down([4, 3, 5, 2, None, None, None, 1], 1) == [1, None, 3, 2, 4, None, None, None, 5]'] }),
  fn({ en: '**Half-splaying**: like ordinary splaying of an existing key at depth d, but stop as soon as the depth of the node is at most d / 2. Return the root of the tree.', hi: '**Half-splaying**: depth d wali maujood key ka aam splaying, par jaise hi node ki depth zyada se zyada d / 2 ho, ruk jao. Tree ka root return karo.', sig: 'half_splay(root, key)', io: 'T', out: 'T',
    sol: c`def half_splay(root, key):
    way, t = [], root
    while t.val != key:
        way.append(t)
        t = t.left if key < t.val else t.right
    x, goal = t, len(way) / 2

    def lift(child, parent):
        if parent.left is child:
            parent.left, child.right = child.right, parent
        else:
            parent.right, child.left = child.left, parent

    while len(way) > goal:
        y = way.pop()
        if not way:
            lift(x, y)
            break
        z = way.pop()
        if way:                                    # put x below the next ancestor
            if way[-1].left is z:
                way[-1].left = x
            else:
                way[-1].right = x
        if (z.left is y) == (y.left is x):
            lift(y, z)
            lift(x, y)
        else:
            lift(x, y)
            if z.left is y:
                z.left = x
            else:
                z.right = x
            lift(x, z)
    return way[0] if way else x`, gen: `(lambda t: (t, R.choice([v for v in t if v is not None])))(${BST('R.randint(1, 14)')})`, n: 40, ex: ['half_splay([5, 4, None, 3, None, 2, None, 1], 1) == [5, 4, None, 1, None, None, 2, None, 3]', 'half_splay([2, 1, 3], 1) == [1, None, 2, None, 3]'] }),
  fn({ en: '**A zigzag on purpose** (hard). Start: a splay tree with the keys 1…n (n odd, n ≥ 5) that is a chain to the right. Return a list of accesses after which the tree is **one chain that alternates** between right and left children. Any correct list with at most n² accesses is accepted; the function `splay` for nested tuples is given for experiments.', hi: '**Jaanbujhkar zigzag** (mushkil). Shuru: keys 1…n (n odd, n ≥ 5) ka splay tree jo right ki chain hai. Aise accesses ki list return karo jiske baad tree **ek chain ho jo baari-baari** right aur left children se jaati ho. n² tak accesses wali koi bhi sahi list chalegi; experiments ke liye nested tuples ki function `splay` di hai.', sig: 'run(n)', one: true, hint: ['Work from the middle outwards: access m−1, m+1, then m−2, m+2, m−1, m+1, … For small n you can also let the computer search: all shapes are few.', 'Beech se bahar ki taraf: m−1, m+1, phir m−2, m+2, m−1, m+1, … Chhote n ke liye computer se bhi khoj sakte ho: shapes kam hain.'],
    ...withRun(c`def zigzag_accesses(n):
    pass`, c`def zigzag_accesses(n):
    m = (n + 1) // 2
    order = []
    for e in range(1, m):                       # rounds that reach further and further out
        for d in range(e, 0, -1):
            order += [m - d, m + d]
    for d in range(1, m):                       # one last sweep from the middle outwards
        order += [m - d, m + d]
    return order`, c`def splay(tree, key):
    """Nested tuples (left, key, right); bottom-up splaying of an existing key."""
    way, t = [], tree
    while t[1] != key:
        way.append(t)
        t = t[0] if key < t[1] else t[2]
    a, _, b = t
    while way:
        l, y, r = way.pop()
        if not way:                                     # zig
            return (a, key, (b, y, r)) if key < y else ((l, y, a), key, b)
        zl, z, zr = way.pop()
        if key < y < z:
            b = (b, y, (r, z, zr))
        elif key > y > z:
            a = ((zl, z, l), y, a)
        elif y < key < z:
            a, b = (l, y, a), (b, z, zr)
        else:
            a, b = (zl, z, a), (b, y, r)
    return a, key, b


def run(n):
    accesses = list(zigzag_accesses(n))
    tree = None
    for k in range(n, 0, -1):
        tree = (None, k, tree)
    for k in accesses:
        tree = splay(tree, k)
    turns = []
    while tree[0] or tree[2]:
        if tree[0] and tree[2]:
            return "not a chain"
        turns.append("L" if tree[0] else "R")
        tree = tree[0] or tree[2]
    alternating = all(a != b for a, b in zip(turns, turns[1:]))
    return ("alternating" if alternating else "a chain, but not alternating") if len(accesses) <= n * n else "too many accesses"`), gen: 'R.choice([5, 7, 9, 11, 13, 15, 21])', n: 8, ex: ['run(5) == "alternating"', 'run(9) == "alternating"'] }),
  fn({ en: '**Twins.** Find an order of the keys 1…n (n ≤ 7) such that inserting them into an empty **splay tree** gives exactly the tree `target` (a search tree with these keys, as nested tuples `(left, key, right)`), or None if no order does. `insert(tree, key)` for splay trees is given. Search over trees, not over all n! orders.', hi: '**Judwa.** Keys 1…n (n ≤ 7) ka aisa kram dhoondho ki unhe khaali **splay tree** mein insert karne se bilkul tree `target` bane (in keys ka search tree, nested tuples `(left, key, right)`), koi kram na ho to None. Splay trees ka `insert(tree, key)` diya hai. Trees par khojo, saare n! kram par nahi.', sig: 'run(target)', one: true, hint: ['Breadth-first over states: a state is a tree. From a tree with some keys, insert any missing key. Remember every tree only once, with one order that leads to it.', 'States par breadth-first: state ek tree hai. Kuch keys wale tree mein koi bhi bachi key insert karo. Har tree ek hi baar yaad rakho, us tak pahunchane wale ek kram ke saath.'],
    ...withRun(c`def order_for(target):
    pass`, c`def order_for(target):
    def keys(t):
        return keys(t[0]) + [t[1]] + keys(t[2]) if t else []

    wanted = keys(target)
    states = {None: []}                         # tree -> one order that builds it
    for _ in wanted:
        bigger = {}
        for tree, order in states.items():
            for k in wanted:
                if k not in order:
                    bigger.setdefault(insert(tree, k), order + [k])
        states = bigger
    return states.get(target)`, c`def insert(tree, key):
    """Ordinary insert, then splay the new key to the root (bottom-up)."""
    way, t = [], tree
    while t:
        way.append(t)
        t = t[0] if key < t[1] else t[2]
    a = b = None
    while way:
        l, y, r = way.pop()
        if not way:
            return (a, key, (b, y, r)) if key < y else ((l, y, a), key, b)
        zl, z, zr = way.pop()
        if key < y < z:
            b = (b, y, (r, z, zr))
        elif key > y > z:
            a = ((zl, z, l), y, a)
        elif y < key < z:
            a, b = (l, y, a), (b, z, zr)
        else:
            a, b = (zl, z, a), (b, y, r)
    return a, key, b


def run(target):
    order = order_for(target)
    if order is None:
        return None
    tree = None
    for k in order:
        tree = insert(tree, k)
    return tree == target`), gen: '(lambda f: (lambda n: f(f, 1, n))(R.randint(1, 5)))(lambda f, a, b: None if a > b else (lambda k: (f(f, a, k - 1), k, f(f, k + 1, b)))(R.randint(a, b)))', n: 20, ex: ['run(((None, 1, None), 2, (None, 3, None))) is True', 'run((None, 1, None)) is True'] }),
  prog({ en: '**Recently used first.** Read a line of commands for a splay tree: `+k` insert, `?k` search, `-k` delete (rules as in the class above). After each command print the root key (or `empty`) and the depth of the smallest key.', hi: '**Abhi use hua pehle.** Splay tree ke commands ki line padho: `+k` insert, `?k` search, `-k` delete (rules upar wali class jaise). Har command ke baad root key (ya `empty`) aur sabse chhoti key ki depth print karo.',
    sol: c`class Node:
    def __init__(self, key, parent):
        self.key, self.parent, self.left, self.right = key, parent, None, None

root = None

def lift(x):
    global root
    y, z = x.parent, x.parent.parent
    if y.left is x:
        middle, y.left, x.right = x.right, x.right, y
    else:
        middle, y.right, x.left = x.left, x.left, y
    if middle:
        middle.parent = y
    x.parent, y.parent = z, x
    if z is None:
        root = x
    elif z.left is y:
        z.left = x
    else:
        z.right = x

def splay(x):
    while x and x.parent:
        y, z = x.parent, x.parent.parent
        if z:
            lift(y if (z.left is y) == (y.left is x) else x)
        lift(x)

for command in input().split():
    what, k = command[0], int(command[1:])
    last, t = None, root
    while t:
        last = t
        if t.key == k:
            break
        t = t.left if k < t.key else t.right
    if what == "+" and t is None:
        new = Node(k, last)
        if last is None:
            root = new
        elif k < last.key:
            last.left = new
        else:
            last.right = new
        last = new
    elif what == "-" and t:
        if t.left and t.right:
            p = t.left
            while p.right:
                p = p.right
            t.key, t = p.key, p
        child, up = t.left or t.right, t.parent
        if child:
            child.parent = up
        if up is None:
            root = child
        elif up.left is t:
            up.left = child
        else:
            up.right = child
        last = up
    splay(last)
    if root is None:
        print("empty")
        continue
    depth, t = 0, root
    while t.left:
        depth, t = depth + 1, t.left
    print(root.key, depth)`, inputs: ['+5 +3 +8 +1 ?5 -3 ?9 -5', '+4 -4 +2'], gen: '" ".join(R.choice(["+", "+", "?", "-"]) + str(R.randint(1, 12)) for _ in range(R.randint(1, 14)))' }),
);
