// DSA › Search trees › 5. (2,4) trees and red-black trees. Original lesson for CodeSeekho.
import { c, p, h, tip, warn, ex, quiz, mcq, out, fn, cls, prog, lesson } from '../kit.js';

const withRun = (stub, sol, runner) => ({
  starter: `${stub.trim()}\n\n\n# test helper: leave this part as it is\n${runner.trim()}\n`,
  sol: `${sol.trim()}\n\n\n${runner.trim()}`,
});
// insert into a (2,4) tree of nested tuples (keys, children); third key goes up
const T24 = c`def _ins(t, k):
    """None or (left, key, right) if this node had to split; t = [keys, children] is changed."""
    from bisect import bisect_left, insort
    keys, kids = t
    if k in keys:
        return None
    i = bisect_left(keys, k)
    if not kids:
        insort(keys, k)
    else:
        up = _ins(kids[i], k)
        if up:
            a, m, b = up
            keys.insert(i, m)
            kids[i:i + 1] = [a, b]
    if len(keys) < 4:
        return None
    return [keys[:2], kids[:3]], keys[2], [keys[3:], kids[3:]]

def _t24(ks):
    root = [[], []]
    for k in ks:
        up = _ins(root, k)
        if up:
            root = [[up[1]], [up[0], up[2]]]
    return root
`;
// the same as one lambda for generators
const G24 = (keys) => `(lambda ins, ks: __import__("functools").reduce(lambda root, k: (lambda up: [[up[1]], [up[0], up[2]]] if up else root)(ins(ins, root, k)), ks, [[], []]))(lambda ins, t, k: None if k in t[0] else (lambda i: ((t[0].insert(i, k) if not t[1] else (lambda up: (t[0].insert(i, up[1]), t[1].__setitem__(slice(i, i + 1), [up[0], up[2]])) if up else None)(ins(ins, t[1][i], k))), None if len(t[0]) < 4 else ([t[0][:2], t[1][:3]], t[0][2], [t[0][3:], t[1][3:]]))[1])(sum(x < k for x in t[0])), ${keys})`;
// (2,4) tree -> red-black tuple (color, left, key, right); 3-nodes lean left
const TORB = (t) => `(lambda conv, t: conv(conv, t) if t[0] else None)(lambda conv, t: (lambda ks, cs: ("B", cs[0], ks[0], cs[1]) if len(ks) == 1 else ("B", ("R", cs[0], ks[0], cs[1]), ks[1], cs[2]) if len(ks) == 2 else ("B", ("R", cs[0], ks[0], cs[1]), ks[1], ("R", cs[2], ks[2], cs[3])))(t[0], [conv(conv, x) for x in t[1]] or [None] * 4), ${t})`;
const KEYS = (lo = 0, hi = 14, top = 40) => `R.sample(range(${top}), R.randint(${lo}, ${hi}))`;

const RB_CHECK = c`def check(tree):
    """'ok' or the first broken rule of a red-black tree made of nodes with key, red, left, right."""
    def look(t, low, high, parent_red):
        if t is None:
            return 1
        if not low < t.key < high:
            raise ValueError("order")
        if t.red and parent_red:
            raise ValueError("red below red")
        a, b = look(t.left, low, t.key, t.red), look(t.right, t.key, high, t.red)
        if a != b:
            raise ValueError("black depth")
        return a + (not t.red)
    if tree.root and tree.root.red:
        return "red root"
    try:
        look(tree.root, float("-inf"), float("inf"), False)
    except ValueError as e:
        return str(e)
    return "ok"
`;
const RB_NODE = c`class Node:
    def __init__(self, key):
        self.key, self.red, self.left, self.right, self.parent = key, True, None, None, None
`;
const RB_INSERT = c`class RBTree:
    def __init__(self):
        self.root = None

    def _put_in_place_of(self, old, new):
        """new takes the place of old below old's parent."""
        up = old.parent
        if up is None:
            self.root = new
        elif up.left is old:
            up.left = new
        else:
            up.right = new
        if new:
            new.parent = up

    def _lift(self, x):
        """Rotate x above its parent."""
        y = x.parent
        self._put_in_place_of(y, x)
        if y.left is x:
            y.left, middle, x.right = x.right, x.right, y
        else:
            y.right, middle, x.left = x.left, x.left, y
        if middle:
            middle.parent = y
        y.parent = x

    def insert(self, key):
        parent, t = None, self.root
        while t:
            if key == t.key:
                return False
            parent, t = t, t.left if key < t.key else t.right
        x = Node(key)
        x.parent = parent
        if parent is None:
            self.root = x
        elif key < parent.key:
            parent.left = x
        else:
            parent.right = x
        while x.parent and x.parent.red:              # red below red
            y, z = x.parent, x.parent.parent
            uncle = z.right if z.left is y else z.left
            if uncle and uncle.red:                   # recolour, the problem moves up
                y.red = uncle.red = False
                z.red = True
                x = z
                continue
            if (z.left is y) == (y.left is x):        # straight: y becomes the top
                top = y
                self._lift(y)
            else:                                     # crooked: x becomes the top
                top = x
                self._lift(x)
                self._lift(x)
            top.red, z.red = False, True
            break
        self.root.red = False
        return True
`;

const RB_RUN = c`def run(keys, gone):
    tree, reports = RBTree(), []
    for k in keys:
        tree.insert(k)
    for k in gone:
        delete(tree, k)
        reports.append(check(tree))

    def inorder(t):
        return inorder(t.left) + [t.key] + inorder(t.right) if t else []
    return inorder(tree.root), reports
`;
const TUPLE_LOOK = c`def look(t, low=float("-inf"), high=float("inf"), parent_red=False):
    if t is None:
        return 0, []
    colour, a, key, b = t
    assert low < key < high, "wrong order"
    assert not (parent_red and colour == "R"), "red below red"
    (x, ka), (y, kb) = look(a, low, key, colour == "R"), look(b, key, high, colour == "R")
    assert x == y, "different black heights"
    return x + (colour == "B"), ka + [key] + kb
`;

export default lesson('red-black-trees', '(2,4) trees and red-black trees', '(2,4) trees aur red-black trees',
  p(`AVL trees balance by rotating **binary** nodes. Another idea: let nodes hold **more than one key**. If a node can grow a bit, the tree doesn't have to become crooked at all. That's the **(2,4) tree**, the small sister of the B-trees that sit in every database and file system.

Its binary disguise is the **red-black tree**, the workhorse of practice: \`TreeMap\` in Java, \`std::map\` in C++ and the process scheduler of Linux have used it for many years. If you understand the (2,4) tree, the strange colour rules of the red-black tree suddenly make sense.`,
    `AVL trees **binary** nodes ghumakar balance karte hain. Doosra idea: nodes mein **ek se zyada keys** rakho. Node thoda badh sake to tree ko tedha hona hi nahi padta. Yahi **(2,4) tree** hai, B-trees ki chhoti behen, jo har database aur file system mein hain.

Uska binary bhes **red-black tree** hai, practice ka mazdoor: Java ka \`TreeMap\`, C++ ka \`std::map\` aur Linux ka process scheduler ise saalon se use karte aaye hain. (2,4) tree samajh lo to red-black tree ke ajeeb rang-rules achanak samajh aate hain.`),
  h('The (2,4) tree', '(2,4) tree'),
  p(`Two rules:

1. **Size**: a node has 1, 2 or 3 keys (sorted); an inner node with d − 1 keys has d children. So 2, 3 or 4 children: hence the name.
2. **Depth**: all leaves are on the **same** level.

Between two neighbouring keys hangs the child whose keys lie between them. Searching: in each node, find the right gap and go down. The height is at most log₂(n + 1).

**Insert**: always into a leaf. If the node now has 4 keys (one too many), it **splits**: keys 1 and 2 stay, key 3 goes **up** to the parent, key 4 becomes a new node. The parent may overflow in turn, and so on. When the root splits, a new root appears on top: the tree grows at the **root**, so all leaves stay on one level.

**Delete**: take the key out of a leaf (an inner key is first replaced by its predecessor). If the node is empty, either **borrow** a key through the parent from a neighbour with at least 2 keys, or **fuse** with a neighbour and pull one key down from the parent; then the parent may become empty, and so on.`,
    `Do rules:

1. **Size**: node mein 1, 2 ya 3 keys (sorted); d − 1 keys wale andar ke node ke d children. Yaani 2, 3 ya 4 children: naam wahin se.
2. **Depth**: saari leaves **same** level par.

Do padosi keys ke beech wo child latakta hai jiski keys unke beech hain. Search: har node mein sahi jagah dhoondho aur neeche jao. Height zyada se zyada log₂(n + 1).

**Insert**: hamesha leaf mein. Node mein 4 keys ho gayi (ek zyada) to wo **split** hota hai: keys 1 aur 2 rehti hain, key 3 parent mein **upar** jaati hai, key 4 naya node banti hai. Parent bhi bhar sakta hai, aur aise hi aage. Root split ho to upar naya root aata hai: tree **root** par badhta hai, isliye leaves ek level par rehti hain.

**Delete**: leaf se key nikaalo (andar ki key pehle predecessor se badli jaati hai). Node khaali ho jaaye to ya to kam se kam 2 keys wale padosi se parent ke raaste ek key **udhaar** lo, ya padosi ke saath **jud** jao aur parent se ek key neeche laao; tab parent khaali ho sakta hai, aur aise hi aage.`),
  ex('Insert into a (2,4) tree', '(2,4) tree mein insert', c`def insert(node, key):
    """node = [keys, children]. Returns (left, middle key, right) if the node had to split."""
    keys, children = node
    i = sum(k < key for k in keys)                # the right gap
    if children:
        up = insert(children[i], key)
        if up:
            left, middle, right = up
            keys.insert(i, middle)                # the child sent a key upwards
            children[i:i + 1] = [left, right]
    else:
        keys.insert(i, key)                       # a leaf
    if len(keys) == 4:                            # too full: split
        return [keys[:2], children[:3]], keys[2], [keys[3:], children[3:]]

root = [[], []]
for key in [8, 19, 27, 51, 4, 13, 21, 33, 60, 15, 2]:
    up = insert(root, key)
    if up:                                        # the root was split: one more level
        root = [[up[1]], [up[0], up[2]]]
    print(key, root)`,
    `- Follow 51: the leaf [8, 19, 27] gets a fourth key; 8 and 19 stay together, 27 goes up, 51 stands alone.
- No rotations, no heights. The depth rule holds by itself, because new levels only appear at the top.
- Every insert touches one path: O(log n).`,
    `- 51 dekho: leaf [8, 19, 27] mein chauthi key aati hai; 8 aur 19 saath, 27 upar, 51 akela.
- Rotations nahi, heights nahi. Depth rule apne aap rehta hai, kyunki naye levels sirf upar bante hain.
- Har insert ek raasta chhoota hai: O(log n).`),

  h('The red-black tree', 'Red-black tree'),
  p(`Take a (2,4) tree and turn each node into a tiny binary tree: one **black** node, and the other keys as its **red** children.

| (2,4) node | Red-black form |
|---|---|
| 1 key | a black node |
| 2 keys | a black node with **one** red child (left or right: two possibilities) |
| 3 keys | the middle key black with **two** red children |

So "red" means: *"I belong to the same (2,4) node as my parent."* From this the rules follow:

1. The root is black.
2. A red node has no red child. *(A (2,4) node has only one black centre.)*
3. Every way from the root down to an empty place contains the **same number of black nodes**. *(All leaves of the (2,4) tree are on one level.)*

At worst black and red alternate, so the height is at most **2 · log₂(n + 1)**.

**Insert**: the new node is **red** (it joins the node of its parent). If the parent is red too, look at the uncle:

- uncle **black** or missing: the (2,4) node still has room, it is just drawn wrongly: one rotation (single or double), then colour the top black, the others red. Done.
- uncle **red**: the (2,4) node is overfull: split it by **recolouring**: parent and uncle black, grandparent red. The problem may continue at the grandparent.`,
    `(2,4) tree lo aur har node ko chhota binary tree banao: ek **black** node, baaki keys uske **red** children.

| (2,4) node | Red-black roop |
|---|---|
| 1 key | ek black node |
| 2 keys | black node, **ek** red child (left ya right: do sambhavna) |
| 3 keys | beech wali key black, **do** red children |

Yaani "red" matlab: *"main apne parent ke saath ek hi (2,4) node mein hoon."* Isse rules nikalte hain:

1. Root black hai.
2. Red node ka red child nahi hota. *((2,4) node mein ek hi black kendra hota hai.)*
3. Root se khaali jagah tak ke har raaste mein **black nodes ki ginti same**. *((2,4) tree ki saari leaves ek level par hain.)*

Sabse bura jab black aur red baari-baari aayen, isliye height zyada se zyada **2 · log₂(n + 1)**.

**Insert**: naya node **red** hota hai (parent ke node mein judta hai). Parent bhi red ho to uncle (chacha) dekho:

- uncle **black** ya nahi hai: (2,4) node mein jagah hai, bas galat bana hai: ek rotation (single ya double), phir upar wala black, baaki red. Khatam.
- uncle **red**: (2,4) node bhar gaya: **recolour** se split: parent aur uncle black, grandparent red. Problem grandparent par jaari reh sakti hai.`),
  ex('Red-black insert', 'Red-black insert', RB_NODE + '\n' + RB_INSERT + c`
def show(t, depth=0):
    if t:
        show(t.right, depth + 1)
        print("      " * depth + str(t.key) + ("r" if t.red else "b"))
        show(t.left, depth + 1)

tree = RBTree()
for key in [8, 19, 27, 51, 4, 13, 21, 33]:
    tree.insert(key)
show(tree.root)`,
    `- \`_lift(x)\` rotates x above its parent, whichever side it is on. A double rotation is \`_lift(x)\` twice.
- The loop runs up at most half the height, and only recolours. At the first rotation it stops: at most **2 rotations per insert** (one double).
- Compare the result with the (2,4) tree above: put every red key into the node of its parent.`,
    `- \`_lift(x)\` x ko parent ke upar ghumata hai, kisi bhi side par ho. Double rotation yaani do baar \`_lift(x)\`.
- Loop zyada se zyada aadhi height upar jaata hai aur sirf rang badalta hai. Pehli rotation par ruk jaata hai: **har insert mein zyada se zyada 2 rotations** (ek double).
- Result ko upar ke (2,4) tree se milao: har red key ko uske parent ke node mein rakho.`),
  h('Deleting from a red-black tree', 'Red-black tree se delete'),
  p(`Remove the node as usual; the node that really disappears has at most one child.

- It was **red**: nothing to do.
- It was black with one **red** child: colour this child black. Done.
- It was a **black leaf**: now one black node is missing on this side, a "black deficit". Look at the sibling y (its child x is red if possible):
  1. **y black with a red child x** → *borrow*: rotate x, y and the parent; the top takes the parent's colour, its children become black. Done.
  2. **y black without red children** → *fuse*: colour y red. If the parent was red, colour it black: done. Otherwise the deficit moves up to the parent.
  3. **y red** → rotate y above the parent and swap their colours. Now the sibling is black: case 1 or 2.

Never more than 3 rotations per delete. That's why red-black trees are preferred when there are many changes; AVL trees are a little flatter and so a little faster for searching.`,
    `Node ko aam tareeke se hatao; jo node sach mein gayab hota hai uska zyada se zyada ek child hota hai.

- Wo **red** tha: kuch nahi karna.
- Wo black tha aur ek **red** child: child ko black karo. Khatam.
- Wo **black leaf** tha: is side ek black node kam hai, "black deficit". Sibling y dekho (uska child x, ho sake to red):
  1. **y black, red child x ke saath** → *udhaar*: x, y aur parent ko rotate karo; upar wala parent ka rang leta hai, uske children black. Khatam.
  2. **y black, koi red child nahi** → *jodna*: y ko red karo. Parent red tha to use black karo: khatam. Warna deficit parent par upar jaata hai.
  3. **y red** → y ko parent ke upar rotate karo aur rang badlo. Ab sibling black hai: case 1 ya 2.

Har delete mein kabhi 3 se zyada rotations nahi. Isliye bahut badlaav ho to red-black trees pasand kiye jaate hain; AVL trees thode chapte hain, yaani search mein thode tez.`),
  tip(`You'll hardly ever write a red-black delete by hand in an exam. But you should be able to **check** a coloured tree and to do inserts on paper. Practise with the converter exercises.`,
    `Exam mein red-black delete haath se shayad hi likhna pade. Par rang wala tree **jaanchna** aur kaagaz par insert karna aana chahiye. Converter wale exercises se practice karo.`),
  warn(`Rule 3 speaks about ways to **every** empty place, not only to leaves. A black node with a single black child breaks it, because one of its ways ends early.`,
    `Rule 3 **har** khaali jagah tak ke raaston ki baat karta hai, sirf leaves ki nahi. Akele black child wala black node ise todta hai, kyunki uska ek raasta jaldi khatam hota hai.`),

  quiz(
    mcq('A tree whose nodes have 1 to 3 keys and matching children, but whose leaves are on levels 2 and 3. Is it a (2,4) tree?', 'Tree jiske nodes mein 1 se 3 keys aur sahi children hain, par leaves level 2 aur 3 par. Kya ye (2,4) tree hai?', [['No, all leaves must be on one level', 'Nahi, saari leaves ek level par honi chahiye'], ['Yes, the sizes are right', 'Haan, sizes sahi hain'], ['Only if it is sorted', 'Sirf sorted ho to']], 0, 'The depth rule is broken.', 'Depth rule toota hai.'),
    mcq('An overfull node has the keys k1 k2 k3 k4. We usually send k3 up. Which key goes up if the left part shall have one key and the right part two?', 'Bhare node mein keys k1 k2 k3 k4. Aam taur par k3 upar jaati hai. Left mein ek aur right mein do keys chahiye to kaunsi upar?', ['k2', 'k1', 'k3', 'k4'], 0, 'k1 | k2 up | k3 k4. The key that goes up must separate the two parts.', 'k1 | k2 upar | k3 k4. Upar jaane wali key dono hisson ko alag karti hai.'),
    mcq('Insert 1, 2, 3, 4 and then the same keys as 4, 3, 2, 1. Are the (2,4) trees equal?', '1, 2, 3, 4 insert karo, phir wahi keys 4, 3, 2, 1. Kya (2,4) trees barabar hain?', [['Yes, here; but with 5 keys 1 2 3 4 5 and 5 4 3 2 1 give different trees', 'Haan, yahan; par 5 keys mein 1 2 3 4 5 aur 5 4 3 2 1 alag trees dete hain'], ['No, already here they differ', 'Nahi, yahin alag hain'], ['They are always equal', 'Hamesha barabar']], 0, 'Four keys: root 3 with [1, 2] and [4] both times. Then 1…5 gives [1, 2] 3 [4, 5]; and 5…1 gives root 4 with [1, 2, 3] and [5].', 'Chaar keys: dono baar root 3, [1, 2] aur [4]. Phir 1…5 se [1, 2] 3 [4, 5]; aur 5…1 se root 4, [1, 2, 3] aur [5].'),
    mcq('How many different red-black trees belong to one (2,4) tree that has exactly two nodes with 2 keys?', 'Us (2,4) tree ke kitne alag red-black trees hain jisme bilkul do nodes 2 keys wale hain?', ['4', '2', '1', '8'], 0, 'Each such node can lean left or right: 2 · 2.', 'Aisa har node left ya right jhuk sakta hai: 2 · 2.'),
    mcq('15 keys in a (2,4) tree: the fewest and the most nodes?', '(2,4) tree mein 15 keys: kam se kam aur zyada se zyada nodes?', ['5 and 15', '4 and 15', '5 and 8', '3 and 15'], 0, 'One root with 3 keys and 4 children with 3 keys each; or 15 nodes with one key each (a perfect binary tree).', 'Ek root 3 keys ka aur 3-3 keys ke 4 children; ya ek-ek key ke 15 nodes (perfect binary tree).'),
    mcq('A search tree (binary or with wide nodes) holds n different keys. In how many different empty places can an unsuccessful search end?', 'Search tree (binary ya chaude nodes wala) mein n alag keys. Na milne wali khoj kitni alag khaali jagahon par khatam ho sakti hai?', ['n + 1', 'n', '2n', 'It depends on the shape'], 0, 'Each empty place stands for one gap in the sorted list of keys: before the first, between two neighbours, after the last. That makes n + 1, whatever the tree looks like. The height proof uses it: 2ʰ ≤ n + 1 ≤ 4ʰ, where h is the number of levels of a (2,4) tree.', 'Har khaali jagah keys ki sorted list ka ek gap hai: pehli se pehle, do padosiyon ke beech, aakhri ke baad. Yaani n + 1, tree kaisa bhi ho. Height ka proof yahi use karta hai: 2ʰ ≤ n + 1 ≤ 4ʰ, h (2,4) tree ke levels ki ginti.'),
    mcq('Which statement about red-black trees is **false**?', 'Red-black trees ke baare mein kaunsa kathan **galat** hai?', [['Every subtree of a red-black tree is a red-black tree', 'Red-black tree ka har subtree red-black tree hai'], ['A node without a sibling is red (except the root)', 'Bina sibling wala node red hai (root ke alawa)'], ['Every red-black tree belongs to exactly one (2,4) tree', 'Har red-black tree bilkul ek (2,4) tree ka hai'], ['The root is black', 'Root black hai']], 0, 'The root of a subtree can be red. The other statements are true: a black only child would have more black nodes on its side than the empty other side.', 'Subtree ka root red ho sakta hai. Baaki sach hain: akela black child apni taraf doosri khaali side se zyada black nodes deta.'),
    mcq('100 000 keys. Which tree can have the smallest **worst-case** height?', '1,00,000 keys. Kis tree ki **worst-case** height sabse kam hai?', [['The (2,4) tree: at most 16 levels', '(2,4) tree: zyada se zyada 16 levels'], ['The red-black tree', 'Red-black tree'], ['The AVL tree', 'AVL tree'], ['The splay tree', 'Splay tree']], 0, 'log₂(n + 1) ≈ 16.6 for (2,4); about 1.44 · log₂ n ≈ 24 for AVL; up to about 2 · log₂ n ≈ 33 for red-black; up to n − 1 for plain search trees and splay trees.', '(2,4) mein log₂(n + 1) ≈ 16.6; AVL mein lagbhag 1.44 · log₂ n ≈ 24; red-black mein lagbhag 2 · log₂ n ≈ 33 tak; saade search trees aur splay trees mein n − 1 tak.'),
    mcq('A red-black tree that is not an AVL tree: which one?', 'Red-black tree jo AVL tree nahi hai: kaunsa?', [['Root 2b, left 1b, right 4r with children 3b and 5b, and 6r below 5', 'Root 2b, left 1b, right 4r jiske children 3b aur 5b, aur 5 ke neeche 6r'], ['Root 2b with children 1r and 3r', 'Root 2b, children 1r aur 3r'], ['Root 2b with left child 1r', 'Root 2b, left child 1r']], 0, 'Left height 1, right height 3: the difference is 2. The colours are fine: every way has 2 black nodes.', 'Left height 1, right height 3: farak 2. Rang theek hain: har raaste mein 2 black nodes.'),
    mcq('Delete in a red-black tree, seen from the parent p of the removed node: p now has **no** child at all. What was removed?', 'Red-black tree mein delete, hataye node ke parent p se dekho: p ka ab **koi** child nahi. Kya hata tha?', [['A red leaf: a black one would have needed an equally black sibling', 'Red leaf: black hota to barabar black sibling chahiye tha'], ['A black leaf', 'Black leaf'], ['Impossible to say', 'Keh nahi sakte']], 0, 'So there is no deficit and nothing to repair.', 'Isliye koi deficit nahi, kuch theek nahi karna.'),
    mcq('… p now has **one** child, and it is black or has black below it. What happened?', '… p ka ab **ek** child hai, jo black hai ya jiske neeche black hai. Kya hua?', [['A black leaf was removed: there is a black deficit', 'Black leaf hati: black deficit hai'], ['A red leaf was removed', 'Red leaf hati'], ['Nothing special', 'Kuch khaas nahi']], 0, 'Only if the remaining child is a red **leaf**, the removed one was a red leaf too, and all is well.', 'Sirf jab bacha child red **leaf** ho, hataya node bhi red leaf tha, aur sab theek hai.'),
    mcq('… and if p still has **two** children after the removal?', '… aur hatane ke baad p ke **do** children hon?', [['The removed node was black and its red child moved up: colour it black', 'Hataya node black tha aur uska red child upar aaya: use black karo'], ['The removed node was red', 'Hataya node red tha'], ['The tree was broken before', 'Tree pehle se toota tha']], 0, 'A red node never has exactly one child, so a node with one child is black, and the child is a red leaf.', 'Red node ka kabhi bilkul ek child nahi hota, yaani ek child wala node black hai, aur child red leaf.'),
    mcq('Different trees (plain, AVL, red-black, splay) store the same keys. What is equal in all of them?', 'Alag trees (saada, AVL, red-black, splay) same keys rakhte hain. Sabme kya barabar hai?', [['The inorder', 'Inorder'], ['The preorder', 'Preorder'], ['The height', 'Height'], ['The root', 'Root']], 0, 'All of them are search trees.', 'Sab search trees hain.'),
  ),

  h('Practice: (2,4) trees', 'Practice: (2,4) trees'),
  p(`In these exercises a (2,4) tree is a nested list \`[keys, children]\`; a leaf has \`children == []\`. The empty tree is \`[[], []]\`.`,
    `In exercises mein (2,4) tree nested list \`[keys, children]\` hai; leaf ka \`children == []\`. Khaali tree \`[[], []]\`.`),
  fn({ en: 'Check all rules: 1 to 3 increasing keys per node (0 only for the empty tree), the right number of children, all keys in the right gap, all leaves on one level.', hi: 'Saare rules jaancho: har node mein 1 se 3 badhti keys (0 sirf khaali tree mein), children ki sahi ginti, saari keys sahi jagah, saari leaves ek level par.', sig: 'is_two_four(tree)', one: true,
    sol: c`def is_two_four(tree):
    if tree == [[], []]:
        return True

    def depth(node, low, high):
        """Depth of the leaves below node, or None if a rule is broken."""
        keys, children = node
        line = [low] + keys + [high]
        if not 1 <= len(keys) <= 3 or any(a >= b for a, b in zip(line, line[1:])):
            return None
        if not children:
            return 0
        if len(children) != len(keys) + 1:
            return None
        depths = {depth(ch, line[i], line[i + 1]) for i, ch in enumerate(children)}
        return None if len(depths) > 1 or None in depths else 1 + depths.pop()

    return depth(tree, float("-inf"), float("inf")) is not None`, gen: `R.choice([${G24(KEYS())}, [[5], [[[2], []], [[7, 8, 9], []]]], [[5], [[[2], []], [[7, 8, 9, 10], []]]], [[5], [[[6], []], [[7], []]]], [[5, 9], [[[2], []], [[7], []]]], [[5], [[[2], []], [[7], [[[6], []], [[8], []]]]]], [[3, 1], []]])`, n: 40, ex: ['is_two_four([[5], [[[2], []], [[7, 8], []]]]) is True', 'is_two_four([[5], [[[2], []], [[4, 8], []]]]) is False'] }),
  fn({ en: 'Return the list of the key lists of all nodes that a search for k looks at.', hi: 'k ki khoj jin nodes ko dekhti hai unki key lists ki list return karo.', sig: 'search_nodes(tree, k)',
    sol: c`from bisect import bisect_left

def search_nodes(tree, k):
    seen, node = [], tree
    while True:
        keys, children = node
        seen.append(keys)
        i = bisect_left(keys, k)
        if k in keys or not children:
            return seen
        node = children[i]`, gen: `(${G24(KEYS(1, 16))}, R.randint(0, 39))`, ex: ['search_nodes([[5], [[[2], []], [[7, 8], []]]], 7) == [[5], [7, 8]]', 'search_nodes([[5], [[[2], []], [[7, 8], []]]], 5) == [[5]]'] }),
  fn({ en: 'Insert the different keys one after the other into an empty (2,4) tree and return it. An overfull node keeps its first two keys, sends the **third** up, and the fourth becomes a new node.', hi: 'Alag keys ek-ek karke khaali (2,4) tree mein daalo aur return karo. Bhara node apni pehli do keys rakhta hai, **teesri** upar bhejta hai, chauthi naya node banti hai.', sig: 'two_four_from_keys(keys)', one: true,
    sol: c`def two_four_from_keys(keys):
    def insert(node, key):
        ks, children = node
        i = sum(k < key for k in ks)
        if children:
            up = insert(children[i], key)
            if up:
                left, middle, right = up
                ks.insert(i, middle)
                children[i:i + 1] = [left, right]
        else:
            ks.insert(i, key)
        if len(ks) == 4:
            return [ks[:2], children[:3]], ks[2], [ks[3:], children[3:]]

    root = [[], []]
    for key in keys:
        up = insert(root, key)
        if up:
            root = [[up[1]], [up[0], up[2]]]
    return root`, ref: `${T24}\ndef two_four_from_keys(keys):\n    return _t24(keys)`, gen: `R.choice([${KEYS(0, 16)}, list(range(R.randint(0, 16))), list(range(R.randint(1, 16), 0, -1))])`, ex: ['two_four_from_keys([1, 2, 3, 4]) == [[3], [[[1, 2], []], [[4], []]]]', 'two_four_from_keys([5, 4, 3, 2, 1]) == [[4], [[[1, 2, 3], []], [[5], []]]]'] }),
  fn({ en: 'For n ≥ 1 keys return `(fewest, most)`: the possible numbers of nodes of a (2,4) tree.', hi: 'n ≥ 1 keys ke liye `(kam se kam, zyada se zyada)` return karo: (2,4) tree ke sambhav nodes ki ginti.', sig: 'node_limits(n)', one: true, hint: ['For a fixed height, the numbers of nodes that are possible with n keys come from the root: it has 1, 2 or 3 keys, and its children have height h − 1. Use memoization over (n, h).', 'Pakki height ke liye, n keys ke saath sambhav nodes root se aate hain: usme 1, 2 ya 3 keys, aur children ki height h − 1. (n, h) par memoization.'],
    sol: c`from functools import lru_cache

@lru_cache(None)
def limits(n, h, trees=1):
    """(fewest, most) nodes of a forest of 'trees' trees of height h with n keys together, or None."""
    low_keys, high_keys = (2 ** (h + 1) - 1) * trees, (4 ** (h + 1) - 1) * trees
    if not low_keys <= n <= high_keys:
        return None
    if trees > 1:
        options = [(limits(a, h), limits(n - a, h, trees - 1)) for a in range(1, n)]
        options = [(x[0] + y[0], x[1] + y[1]) for x, y in options if x and y]
    elif h == 0:
        return 1, 1
    else:
        options = [limits(n - k, h - 1, k + 1) for k in (1, 2, 3)]
        options = [(1 + x[0], 1 + x[1]) for x in options if x]
    return min(a for a, _ in options), max(b for _, b in options)

def node_limits(n):
    found = [x for x in (limits(n, h) for h in range(n.bit_length())) if x]
    return min(a for a, _ in found), max(b for _, b in found)`, gen: 'R.randint(1, 24)', n: 12, ex: ['node_limits(15) == (5, 15)', 'node_limits(3) == (1, 3)', 'node_limits(4) == (3, 3)'] }),
  cls({ name: 'TwoFourMap', en: '**A complete sorted map in a (2,4) tree.** `set(k, v)`, `get(k)` (`KeyError`), `delete(k)` (`KeyError`), `size()`, `items()` (sorted), `first()`, `last()`, `before(k)`, `after(k)` → key or None, and `ok()` → True if all rules of a (2,4) tree hold (function `rules_hold` is given; keep your tree as nested lists `[keys, children]` in `self._root` and the values in the dictionary `self._value`).', hi: '**(2,4) tree mein poora sorted map.** `set(k, v)`, `get(k)` (`KeyError`), `delete(k)` (`KeyError`), `size()`, `items()` (sorted), `first()`, `last()`, `before(k)`, `after(k)` → key ya None, aur `ok()` → True agar (2,4) tree ke saare rules sahi hain (function `rules_hold` diya hai; apna tree `self._root` mein nested lists `[keys, children]` ki tarah rakho aur values dictionary `self._value` mein).',
    starter: c`def rules_hold(tree):
    if tree == [[], []]:
        return True

    def depth(node, low, high):
        keys, children = node
        line = [low] + keys + [high]
        if not 1 <= len(keys) <= 3 or any(a >= b for a, b in zip(line, line[1:])):
            return None
        if not children:
            return 0
        if len(children) != len(keys) + 1:
            return None
        depths = {depth(ch, line[i], line[i + 1]) for i, ch in enumerate(children)}
        return None if len(depths) > 1 or None in depths else 1 + depths.pop()

    return depth(tree, float("-inf"), float("inf")) is not None


class TwoFourMap:
    def __init__(self):
        self._root = [[], []]
        self._value = {}

    def ok(self):
        return rules_hold(self._root)
`,
    sol: c`def rules_hold(tree):
    if tree == [[], []]:
        return True

    def depth(node, low, high):
        keys, children = node
        line = [low] + keys + [high]
        if not 1 <= len(keys) <= 3 or any(a >= b for a, b in zip(line, line[1:])):
            return None
        if not children:
            return 0
        if len(children) != len(keys) + 1:
            return None
        depths = {depth(ch, line[i], line[i + 1]) for i, ch in enumerate(children)}
        return None if len(depths) > 1 or None in depths else 1 + depths.pop()

    return depth(tree, float("-inf"), float("inf")) is not None


def gap(keys, k):
    return sum(x < k for x in keys)


class TwoFourMap:
    def __init__(self):
        self._root = [[], []]
        self._value = {}

    def ok(self):
        return rules_hold(self._root)

    def size(self):
        return len(self._value)

    def get(self, k):
        return self._value[k]

    def set(self, k, v):
        if k not in self._value:
            up = self._insert(self._root, k)
            if up:
                self._root = [[up[1]], [up[0], up[2]]]
        self._value[k] = v

    def _insert(self, node, k):
        keys, children = node
        i = gap(keys, k)
        if children:
            up = self._insert(children[i], k)
            if up:
                keys.insert(i, up[1])
                children[i:i + 1] = [up[0], up[2]]
        else:
            keys.insert(i, k)
        if len(keys) == 4:
            return [keys[:2], children[:3]], keys[2], [keys[3:], children[3:]]

    def delete(self, k):
        del self._value[k]                          # KeyError if it is missing
        self._remove(self._root, k)
        if not self._root[0] and self._root[1]:     # the root became empty: one level less
            self._root = self._root[1][0]

    def _remove(self, node, k):
        keys, children = node
        i = gap(keys, k)
        if not children:
            keys.remove(k)
            return
        if k in keys:                               # replace by the predecessor, remove that one
            p = children[i]
            while p[1]:
                p = p[1][-1]
            keys[i] = k = p[0][-1]
        self._remove(children[i], k)
        if not children[i][0]:
            self._repair(node, i)

    def _repair(self, node, i):
        """Child i has no keys left (and at most one child)."""
        keys, children = node
        empty = children[i]
        if i > 0 and len(children[i - 1][0]) > 1:                      # borrow from the left
            left = children[i - 1]
            empty[0].append(keys[i - 1])
            keys[i - 1] = left[0].pop()
            if left[1]:
                empty[1].insert(0, left[1].pop())
        elif i + 1 < len(children) and len(children[i + 1][0]) > 1:    # borrow from the right
            right = children[i + 1]
            empty[0].append(keys[i])
            keys[i] = right[0].pop(0)
            if right[1]:
                empty[1].append(right[1].pop(0))
        else:                                                          # fuse with a neighbour
            j = i - 1 if i else 0                                      # children j and j + 1
            a, b = children[j], children[j + 1]
            children[j:j + 2] = [[a[0] + [keys.pop(j)] + b[0], a[1] + b[1]]]

    def items(self):
        def walk(node):
            keys, children = node
            if not children:
                return keys[:]
            out = walk(children[0])
            for key, child in zip(keys, children[1:]):
                out += [key] + walk(child)
            return out
        return [(k, self._value[k]) for k in walk(self._root)]

    def before(self, k):
        best, node = None, self._root
        while True:
            keys, children = node
            i = gap(keys, k)
            if i:
                best = keys[i - 1]                  # deeper candidates are closer
            if not children:
                return best
            node = children[i]

    def after(self, k):
        best, node = None, self._root
        while True:
            keys, children = node
            i = sum(x <= k for x in keys)
            if i < len(keys):
                best = keys[i]
            if not children:
                return best
            node = children[i]

    def first(self):
        return self.after(float("-inf"))

    def last(self):
        return self.before(float("inf"))`,
    ops: '[[()] + [("set", k, k * k) for k in range(12)] + [("ok",), ("before", 5), ("after", 5), ("delete", 5), ("delete", 5), ("ok",), ("before", 6), ("get", 7), ("get", 5), ("first",), ("last",)] + [("delete", k) for k in (0, 1, 2, 3, 4)] + [("ok",), ("items",), ("size",)]]',
    gen: '[()] + [R.choice([("set", R.randint(0, 25), i), ("set", R.randint(0, 25), i), ("delete", R.randint(0, 25)), ("get", R.randint(0, 25)), ("before", R.randint(0, 26)), ("after", R.randint(0, 25)), ("first",), ("last",), ("ok",)]) for i in range(60)] + [("ok",), ("items",)]' }),
  fn({ en: '**Join two trees.** All keys of the (2,4) tree a are smaller than those of b. `join(a, b)` returns one (2,4) tree with all keys in O(log n): take the smallest key m out of b first; then hang the lower tree with the separator m into the edge of the higher one at the right level, and split upwards if needed. To keep it short, `take_min(tree)` → `(key, rest)` is given. The helper checks the rules and the keys.', hi: '**Do trees jodo.** (2,4) tree a ki saari keys b ki keys se chhoti hain. `join(a, b)` O(log n) mein saari keys ka ek (2,4) tree return kare: pehle b se sabse chhoti key m nikaalo; phir neeche wale tree ko separator m ke saath oonche wale ke kinare sahi level par latkao, aur zaroorat ho to upar split karo. Chhota rakhne ke liye `take_min(tree)` → `(key, baaki)` diya hai. Helper rules aur keys jaanchta hai.', sig: 'run(a, b)', hint: ['Recursion: join3(a, m, b). Same height: new root [m] with the two trees (that is always allowed). a higher: join the last child of a with m and b; if the result is one level too high, take its single root key into a.', 'Recursion: join3(a, m, b). Same height: naya root [m] dono trees ke saath (hamesha allowed). a ooncha: a ke aakhri child ko m aur b se jodo; result ek level zyada ooncha ho to uski akeli root key a mein lo.'],
    ...withRun(c`def take_min(tree):
    """Remove the smallest key of a non-empty (2,4) tree. Returns (key, new tree)."""
    def flat(node):
        keys, children = node
        if not children:
            return keys[:]
        out = flat(children[0])
        for k, ch in zip(keys, children[1:]):
            out += [k] + flat(ch)
        return out
    ks = flat(tree)                      # (kept simple: O(n); a real delete would be O(log n))
    root = [[], []]
    for k in ks[1:]:
        up = insert(root, k)
        if up:
            root = [[up[1]], [up[0], up[2]]]
    return ks[0], root


def insert(node, key):
    ks, children = node
    i = sum(k < key for k in ks)
    if children:
        up = insert(children[i], key)
        if up:
            ks.insert(i, up[1])
            children[i:i + 1] = [up[0], up[2]]
    else:
        ks.insert(i, key)
    if len(ks) == 4:
        return [ks[:2], children[:3]], ks[2], [ks[3:], children[3:]]


def join(a, b):
    pass`, c`def take_min(tree):
    def flat(node):
        keys, children = node
        if not children:
            return keys[:]
        out = flat(children[0])
        for k, ch in zip(keys, children[1:]):
            out += [k] + flat(ch)
        return out
    ks = flat(tree)
    root = [[], []]
    for k in ks[1:]:
        up = insert(root, k)
        if up:
            root = [[up[1]], [up[0], up[2]]]
    return ks[0], root


def insert(node, key):
    ks, children = node
    i = sum(k < key for k in ks)
    if children:
        up = insert(children[i], key)
        if up:
            ks.insert(i, up[1])
            children[i:i + 1] = [up[0], up[2]]
    else:
        ks.insert(i, key)
    if len(ks) == 4:
        return [ks[:2], children[:3]], ks[2], [ks[3:], children[3:]]


def height(t):
    h = 0
    while t[1]:
        t, h = t[1][0], h + 1
    return h


def split_if_full(node):
    """A tree again, perhaps one level higher."""
    ks, children = node
    if len(ks) < 4:
        return node
    return [[ks[2]], [[ks[:2], children[:3]], [ks[3:], children[3:]]]]


def join3(a, m, b):
    ha, hb = height(a), height(b)
    if ha == hb:
        return [[m], [a, b]]
    if ha > hb:
        part = join3(a[1][-1], m, b)                 # join at the right edge of a
        if height(part) == ha:                       # one level too high: take its root key in
            return split_if_full([a[0] + part[0], a[1][:-1] + part[1]])
        return [a[0], a[1][:-1] + [part]]
    part = join3(a, m, b[1][0])
    if height(part) == hb:
        return split_if_full([part[0] + b[0], part[1] + b[1][1:]])
    return [b[0], [part] + b[1][1:]]


def join(a, b):
    if not b[0]:
        return a
    if not a[0]:
        return b
    m, b = take_min(b)
    if not b[0]:                                     # b had one key only
        up = insert(a, m)
        return [[up[1]], [up[0], up[2]]] if up else a
    return join3(a, m, b)`, c`def run(a, b):
    def look(node, low, high, top=False):
        keys, children = node
        line = [low] + keys + [high]
        assert 1 <= len(keys) <= 3, "wrong number of keys"
        assert all(x < y for x, y in zip(line, line[1:])), "wrong order"
        if not children:
            return 0, keys[:]
        assert len(children) == len(keys) + 1, "wrong number of children"
        parts = [look(ch, line[i], line[i + 1]) for i, ch in enumerate(children)]
        assert len({d for d, _ in parts}) == 1, "leaves on different levels"
        out = parts[0][1]
        for k, (_, more) in zip(keys, parts[1:]):
            out += [k] + more
        return parts[0][0] + 1, out
    t = join(a, b)
    return look(t, float("-inf"), float("inf"))[1] if t != [[], []] else []`),
    gen: `(lambda ks, m: (${G24('[k for k in ks if k < m]')}, ${G24('[k for k in ks if k >= m]')}))(${KEYS(1, 26)}, R.randint(0, 40))`, n: 40, ex: ['run([[1, 2], []], [[5, 6], []]) == [1, 2, 5, 6]', 'run([[], []], [[7], []]) == [7]'] }),

  h('Practice: colours', 'Practice: rang'),
  p(`From here on a red-black tree is a nested tuple \`(colour, left, key, right)\` with the colours \`"R"\` and \`"B"\`; an empty place is \`None\`. Example: \`("B", ("R", None, 1, None), 2, None)\`.`,
    `Yahan se red-black tree nested tuple \`(rang, left, key, right)\` hai, rang \`"R"\` aur \`"B"\`; khaali jagah \`None\`. Example: \`("B", ("R", None, 1, None), 2, None)\`.`),
  fn({ en: 'Check a red-black tree: search order, black root, no red child of a red node, equal black depth to all empty places. The empty tree is fine.', hi: 'Red-black tree jaancho: search order, black root, red node ka red child nahi, saari khaali jagahon tak barabar black depth. Khaali tree theek hai.', sig: 'is_red_black(tree)', one: true,
    sol: c`def is_red_black(tree):
    def blacks(t, low, high, parent_red):
        """Number of black nodes on every way down, or None."""
        if t is None:
            return 0
        colour, left, key, right = t
        if not low < key < high or (parent_red and colour == "R"):
            return None
        a = blacks(left, low, key, colour == "R")
        b = blacks(right, key, high, colour == "R")
        if a is None or a != b:
            return None
        return a + (colour == "B")

    if tree and tree[0] == "R":
        return False
    return blacks(tree, float("-inf"), float("inf"), False) is not None`, gen: `R.choice([${TORB(G24(KEYS(0, 14)))}, ("B", None, 1, ("B", None, 2, None)), ("B", None, 1, ("R", None, 2, ("R", None, 3, None))), ("R", None, 1, None), ("B", ("R", ("B", None, 1, None), 2, ("B", None, 3, None)), 4, ("B", None, 5, None)), ("B", ("R", ("B", None, 1, None), 2, None), 4, ("B", None, 5, None)), ("B", ("R", None, 7, None), 5, None)])`, n: 40, ex: ['is_red_black(("B", ("R", None, 1, None), 2, None)) is True', 'is_red_black(("B", ("B", None, 1, None), 2, None)) is False'] }),
  fn({ en: 'Convert a red-black tree into its (2,4) tree `[keys, children]` (leaves with `[]`, empty tree `[[], []]`): every black node swallows its red children.', hi: 'Red-black tree ko uske (2,4) tree `[keys, children]` mein badlo (leaves mein `[]`, khaali tree `[[], []]`): har black node apne red children ko nigal jaata hai.', sig: 'to_two_four(tree)', one: true,
    sol: c`def to_two_four(tree):
    if tree is None:
        return [[], []]

    def parts(t):
        """Keys and hanging subtrees that t gives to the (2,4) node it belongs to."""
        if t is None or t[0] == "B":
            return [], [t]
        _, left, key, right = t
        return [key], [left, right]

    _, left, key, right = tree
    (k1, c1), (k2, c2) = parts(left), parts(right)
    children = c1 + c2
    return [k1 + [key] + k2, [to_two_four(ch) for ch in children] if children[0] else []]`, gen: TORB(G24(KEYS(0, 18))), ex: ['to_two_four(("B", ("R", None, 1, None), 2, None)) == [[1, 2], []]', 'to_two_four(("B", ("B", None, 1, None), 2, ("B", None, 3, ("R", None, 4, None)))) == [[2], [[[1], []], [[3, 4], []]]]'] }),
  fn({ en: 'The way back: (2,4) tree to red-black tree. A node with 2 keys: the **larger** key is black, the smaller one its red left child.', hi: 'Wapsi: (2,4) tree se red-black tree. 2 keys wala node: **badi** key black, chhoti uska red left child.', sig: 'to_red_black(tree)', one: true,
    sol: c`def to_red_black(tree):
    keys, children = tree
    if not keys:
        return None
    subs = [to_red_black(ch) for ch in children] or [None] * 4
    if len(keys) == 1:
        return ("B", subs[0], keys[0], subs[1])
    left = ("R", subs[0], keys[0], subs[1])
    if len(keys) == 2:
        return ("B", left, keys[1], subs[2])
    return ("B", left, keys[1], ("R", subs[2], keys[2], subs[3]))`, gen: G24(KEYS(0, 18)), ex: ['to_red_black([[1, 2], []]) == ("B", ("R", None, 1, None), 2, None)', 'to_red_black([[], []]) is None'] }),
  fn({ en: 'How many **different** red-black trees belong to this (2,4) tree?', hi: 'Is (2,4) tree ke kitne **alag** red-black trees hain?', sig: 'count_disguises(tree)', one: true,
    sol: c`def count_disguises(tree):
    keys, children = tree
    ways = 2 if len(keys) == 2 else 1           # it can lean to the left or to the right
    for ch in children:
        ways *= count_disguises(ch)
    return ways`, gen: G24(KEYS(0, 20)), ex: ['count_disguises([[3], [[[1, 2], []], [[4, 5], []]]]) == 4', 'count_disguises([[1, 2, 3], []]) == 1'] }),
  fn({ en: 'The shape of a search tree is given (level order). In how many ways can its nodes be coloured so that it becomes a red-black tree? 0 means: impossible.', hi: 'Search tree ka shape (level order) diya hai. Nodes ko kitne tareekon se rang sakte hain ki wo red-black tree ban jaaye? 0 matlab: nahi ho sakta.', sig: 'count_colourings(root)', one: true, io: 'T',
    sol: c`from collections import Counter

def count_colourings(root):
    def go(t):
        """Two counters black depth -> number of colourings: t black, t red."""
        if t is None:
            return Counter({0: 1}), Counter()
        (lb, lr), (rb, rr) = go(t.left), go(t.right)
        black, red = Counter(), Counter()
        for d in set(lb) | set(lr):
            black[d + 1] = (lb[d] + lr[d]) * (rb[d] + rr[d])
            red[d] = lb[d] * rb[d]                      # both children black or empty
        return +black, +red

    return sum(go(root)[0].values())`, ref: c`def count_colourings(root):
    from itertools import product
    nodes = []
    def num(t):
        if t:
            nodes.append(t)
            t.n = len(nodes) - 1
            num(t.left)
            num(t.right)
    num(root)
    if root is None:
        return 1
    def ok(t, col, red):
        if t is None:
            return 0
        r = col[t.n]
        if r and red:
            return None
        a, b = ok(t.left, col, r), ok(t.right, col, r)
        return None if a is None or a != b else a + (not r)
    return sum(not col[0] and ok(root, col, False) is not None for col in product((True, False), repeat=len(nodes)))`, gen: 'rand_tree(R, nmax=7) if R.random() < 0.5 else list(range(R.randint(0, 9)))', n: 30, ex: ['count_colourings([2, 1, 3]) == 2', 'count_colourings([3, 2, None, 1]) == 0'] }),
  fn({ en: 'Every AVL tree can be coloured as a red-black tree. Return such a colouring for the AVL tree as a dict key → `"R"` or `"B"`. Any correct colouring is accepted.', hi: 'Har AVL tree ko red-black tree ki tarah rang sakte hain. AVL tree ke liye aisa rang-dict key → `"R"` ya `"B"` return karo. Koi bhi sahi colouring chalegi.', sig: 'colour_avl(root)', one: true, io: 'T', hint: ['Let a single node have height 1. If the height h is even, a black root with h/2 black nodes on every way works. If h is odd, there are two possibilities: a black root with (h + 1)/2, or a red root with (h − 1)/2. Decide from the top down.', 'Akele node ki height 1 maano. Height h even ho to black root aur har raaste mein h/2 black nodes chalta hai. h odd ho to do sambhavna: black root ke saath (h + 1)/2, ya red root ke saath (h − 1)/2. Upar se neeche tay karo.'],
    mode: 'lambda g, w, a: (lambda t: (lambda nodes: (lambda ch: isinstance(g, dict) and set(g) == set(nodes) and set(g.values()) <= {"R", "B"} and (not nodes or g[nodes[0]] == "B") and all(not (g[v] == "R" and g[k] == "R") for v in nodes for k in ch[v] if k is not None) and (lambda f: f(f, nodes[0]) >= 0 if nodes else True)(lambda f, v: 0 if v is None else (lambda x, y: -99 if x != y or x < 0 else x + (g[v] == "B"))(f(f, ch[v][0]), f(f, ch[v][1]))))({v: [t[j] if j < len(t) else None for j in (2 * k + 1, 2 * k + 2)] for k, v in enumerate(nodes)}))([v for v in t if v is not None]))(a[0])',
    sol: c`def colour_avl(root):
    colour = {}

    def height(t):
        return 0 if t is None else 1 + max(height(t.left), height(t.right))

    def paint(t, blacks):
        """Colour t so that every way down from t has exactly 'blacks' black nodes."""
        if t is None:
            return
        red = height(t) == 2 * blacks + 1        # odd height, and one black too few for a black root
        colour[t.val] = "R" if red else "B"
        for child in (t.left, t.right):
            paint(child, blacks if red else blacks - 1)

    if root:
        paint(root, (height(root) + 1) // 2)
    return colour`, gen: `(lambda f, ks: f(f, [ks]) if ks else [])(lambda f, row: [k[len(k) // 2] if k else None for k in row] + (f(f, [q for k in row if k for q in (k[:len(k) // 2], k[len(k) // 2 + 1:])]) if any(len(k) > 1 for k in row) else []), sorted(R.sample(range(40), R.randint(0, 14)))) if R.random() < 0.6 else R.choice([[5, 3, 8, 2, 4, 7, 10, 1, None, None, None, 6, None, 9, 11, None, None, None, None, None, None, None, 12], [3, 2, 4, 1], [5, 3, 7, 2, 4, 6, None, 1]])`, n: 40, ex: ['colour_avl([]) == {}'] }),
  fn({ en: '**Colours without extra memory.** In a red-black tree a node with exactly one child is always black. So the colour can hide in the **links**: a red node with two children has its links swapped (`a` leads to the larger child); a red leaf has both links pointing **to itself**. Write `is_red(node)` and `children(node)` → (left child, right child) for nodes with the fields `key`, `a`, `b`. A single child is stored in `a`, whichever side it belongs to; the other link is None.', hi: '**Extra memory ke bina rang.** Red-black tree mein bilkul ek child wala node hamesha black hota hai. Isliye rang **links** mein chhup sakta hai: do children wale red node ke links swap hote hain (`a` bade child par jaata hai); red leaf ke dono links **khud par** jaate hain. Fields `key`, `a`, `b` wale nodes ke liye `is_red(node)` aur `children(node)` → (left child, right child) likho. Akela child `a` mein hota hai, kisi bhi side ka ho; doosra link None.', sig: 'run(tree)', one: true,
    ...withRun(c`def is_red(node):
    pass


def children(node):
    pass`, c`def is_red(node):
    if node.a is node:
        return True                                   # a red leaf
    return bool(node.a and node.b and node.a.key > node.b.key)


def children(node):
    if node.a is node or node.a is None:
        return None, None
    if node.b:
        return (node.b, node.a) if is_red(node) else (node.a, node.b)
    return (node.a, None) if node.a.key < node.key else (None, node.a)`, c`class Node:
    def __init__(self, key):
        self.key, self.a, self.b = key, None, None


def hide(t):
    if t is None:
        return None
    colour, left, key, right = t
    node = Node(key)
    x, y = hide(left), hide(right)
    if x is None and y is None:
        if colour == "R":
            node.a = node.b = node
    elif x and y:
        node.a, node.b = (y, x) if colour == "R" else (x, y)
    else:
        node.a = x or y
    return node


def run(tree):
    def show(node):
        if node is None:
            return None
        left, right = children(node)
        return ("R" if is_red(node) else "B", show(left), node.key, show(right))
    return show(hide(tree))`), gen: TORB(G24(KEYS(0, 16))), ex: ['run(("B", ("R", None, 1, None), 2, None)) == ("B", ("R", None, 1, None), 2, None)'] }),

  h('Practice: insert, delete, join, split', 'Practice: insert, delete, jodo, baanto'),
  cls({ name: 'RedBlackTree', en: '**Insert** as described above. `insert(k)` → True, or False if k exists. `shape()` → the preorder as a list of `(key, "R" or "B")`. Uncle red: recolour and continue at the grandparent; uncle black or missing: rotate, the top black, its children red.', hi: '**Insert** jaisa upar bataya. `insert(k)` → True, k ho to False. `shape()` → preorder, `(key, "R" ya "B")` ki list. Uncle red: recolour aur grandparent par jaari; uncle black ya na ho: rotate, upar wala black, uske children red.',
    starter: c`class RedBlackTree:
    def __init__(self):
        self.root = None

    def insert(self, k):
        pass

    def shape(self):
        pass
`,
    sol: c`class _Node:
    def __init__(self, key):
        self.key, self.red, self.left, self.right = key, True, None, None


class RedBlackTree:
    def __init__(self):
        self.root = None

    def insert(self, k):
        way, t = [], self.root                     # all nodes from the root to the new place
        while t:
            if t.key == k:
                return False
            way.append(t)
            t = t.left if k < t.key else t.right
        x = _Node(k)
        self._link(way, x)
        while len(way) > 1 and way[-1].red:
            y, z = way.pop(), way.pop()
            uncle = z.right if z.left is y else z.left
            if uncle and uncle.red:
                y.red = uncle.red = False
                z.red = True
                x = z
                continue
            self._link(way, self._straighten(z, y, x))
            break
        self.root.red = False
        return True

    def _link(self, way, node):
        """Hang node below the last node of the way (or make it the root)."""
        if not way:
            self.root = node
        elif node.key < way[-1].key:
            way[-1].left = node
        else:
            way[-1].right = node

    def _straighten(self, z, y, x):
        small, top, big = sorted((x, y, z), key=lambda n: n.key)
        if top is x:                                 # crooked: x gives its subtrees away
            small.right, big.left = x.left, x.right
        elif y is z.left:
            z.left = y.right
        else:
            z.right = y.left
        top.left, top.right = small, big
        top.red, small.red, big.red = False, True, True
        return top

    def shape(self):
        def walk(t):
            return [(t.key, "R" if t.red else "B")] + walk(t.left) + walk(t.right) if t else []
        return walk(self.root)`,
    ops: '[[()] + [("insert", k) for k in (8, 19, 27, 51, 4, 13, 21, 33, 60, 15, 2, 15)] + [("shape",)], [()] + [("insert", k) for k in range(1, 12)] + [("shape",)]]',
    gen: '[()] + [("insert", R.randint(0, 40)) for _ in range(R.randint(1, 20))] + [("shape",)]' }),
  fn({ en: '**Delete.** The classes `Node` (`key`, `red`, `left`, `right`, `parent`) and `RBTree` with `insert`, `_put_in_place_of(old, new)` and `_lift(x)` are given. Write `delete(tree, key)`: remove the key (if it exists) and repair the tree. The helper inserts `keys`, deletes `gone` one by one, and checks all the rules after every step.', hi: '**Delete.** Classes `Node` (`key`, `red`, `left`, `right`, `parent`) aur `RBTree` (`insert`, `_put_in_place_of(old, new)` aur `_lift(x)` ke saath) diye hain. `delete(tree, key)` likho: key hatao (ho to) aur tree theek karo. Helper `keys` insert karta hai, `gone` ek-ek karke delete, aur har kadam ke baad saare rules jaanchta hai.', sig: 'run(keys, gone)',
    starter: `${RB_NODE}

${RB_INSERT}

def delete(tree, key):
    pass


# test helper: leave this part as it is
${RB_CHECK}

${RB_RUN}`,
    sol: `${RB_NODE}

${RB_INSERT}

${c`def delete(tree, key):
    t = tree.root
    while t and t.key != key:
        t = t.left if key < t.key else t.right
    if t is None:
        return
    if t.left and t.right:                        # move the predecessor's key up
        p = t.left
        while p.right:
            p = p.right
        t.key, t = p.key, p
    child, up = t.left or t.right, t.parent
    if child:                                     # t is black, its child is a red leaf
        tree._put_in_place_of(t, child)
        child.red = False
        return
    if t.red or up is None:
        tree._put_in_place_of(t, None)
        return
    on_left = up.left is t
    tree._put_in_place_of(t, None)
    while True:                                   # one black node is missing on this side of up
        y = up.right if on_left else up.left
        if y.red:                                 # case 3: get a black sibling
            tree._lift(y)
            y.red, up.red = False, True
            continue
        far, near = (y.right, y.left) if on_left else (y.left, y.right)
        if (far and far.red) or (near and near.red):          # case 1: borrow
            colour = up.red
            if far and far.red:
                top = y
                tree._lift(y)
            else:
                top = near
                tree._lift(near)
                tree._lift(near)
            top.red, top.left.red, top.right.red = colour, False, False
            return
        y.red = True                              # case 2: fuse
        if up.red or up.parent is None:
            up.red = False
            return
        on_left, up = up.parent.left is up, up.parent`}


${RB_CHECK}

${RB_RUN}`, ref: c`def run(keys, gone):
    return sorted(set(keys) - set(gone)), ["ok"] * len(gone)`, gen: '(lambda ks: (ks, R.sample(ks, R.randint(0, len(ks))) + [99]))(R.choice([R.sample(range(60), R.randint(1, 30)), list(range(R.randint(1, 25)))]))', n: 60, ex: ['run([6, 9, 20, 25, 5, 8, 23, 31, 26, 30], [9, 5, 31, 20, 8]) == ([6, 23, 25, 26, 30], ["ok"] * 5)'] }),
  fn({ en: '**Join** (nested tuples, no changes in place). `join(left, k, right)`: all keys of `left` are smaller than k, all keys of `right` larger. Return one red-black tree in O(difference of the black heights). Idea: walk down the edge of the higher tree to a black node with the black height of the lower one; hang `("R", that node, k, lower tree)` there; repair red-red on the way up by a rotation.', hi: '**Join** (nested tuples, kuch badla nahi jaata). `join(left, k, right)`: `left` ki saari keys k se chhoti, `right` ki badi. Ek red-black tree O(black heights ke farak) mein return karo. Idea: oonche tree ke kinare par us black node tak jao jiski black height neeche wale tree jitni ho; wahan `("R", wo node, k, neecha tree)` latkao; upar aate hue red-red ko rotation se theek karo.', sig: 'run(left, k, right)',
    ...withRun(c`def join(left, k, right):
    pass`, c`def blacken(t):
    return ("B",) + t[1:] if t else None


def black_height(t):
    n = 0
    while t:
        n += t[0] == "B"
        t = t[1]
    return n


def join(left, k, right):
    left, right = blacken(left), blacken(right)
    a, b = black_height(left), black_height(right)
    if a == b:
        return ("B", left, k, right)

    def on_the_right(t, h):
        """h is the black height of t. Hang the lower tree into the right edge."""
        if h == b and (t is None or t[0] == "B"):
            return ("R", t, k, right)
        colour, x, key, y = t
        new = on_the_right(y, h - (colour == "B"))
        if colour == "B" and new[0] == "R" and new[3] and new[3][0] == "R":
            _, p, key2, q = new                                  # two reds in a row: rotate
            return ("R", ("B", x, key, p), key2, blacken(q))
        return (colour, x, key, new)

    def on_the_left(t, h):
        if h == a and (t is None or t[0] == "B"):
            return ("R", left, k, t)
        colour, x, key, y = t
        new = on_the_left(x, h - (colour == "B"))
        if colour == "B" and new[0] == "R" and new[1] and new[1][0] == "R":
            _, p, key2, q = new
            return ("R", blacken(p), key2, ("B", q, key, y))
        return (colour, new, key, y)

    return blacken(on_the_right(left, a) if a > b else on_the_left(right, b))`, `${TUPLE_LOOK}

${c`def run(left, k, right):
    t = join(left, k, right)
    assert t[0] == "B", "the root must be black"
    return look(t)[1]`}`), gen: `(lambda ks, m: (${TORB(G24('[k for k in ks if k < m]'))}, m, ${TORB(G24('[k for k in ks if k > m]'))}))(${KEYS(1, 26)}, R.randint(0, 40))`, n: 50, ex: ['run(None, 5, None) == [5]', 'run(("B", None, 1, None), 5, None) == [1, 5]'] }),
  fn({ en: '**Split** in O(log n). `join(left, k, right)` is given. Write `split(tree, k)` → two red-black trees: all keys < k and all keys > k (k itself disappears). Go down like a search; on the way back join the parts that were cut off.', hi: 'O(log n) mein **split**. `join(left, k, right)` diya hai. `split(tree, k)` likho → do red-black trees: k se chhoti saari keys aur k se badi saari keys (k khud gayab). Search ki tarah neeche jao; wapsi mein kate hue hisse jodo.', sig: 'run(tree, k)',
    ...withRun(c`def split(tree, k):
    pass`, c`def split(tree, k):
    if tree is None:
        return None, None
    _, left, key, right = tree
    if k == key:
        return left, right
    if k < key:
        small, large = split(left, k)
        return small, join(large, key, right)      # key and everything on the right are larger
    small, large = split(right, k)
    return join(left, key, small), large`, `${c`def blacken(t):
    return ("B",) + t[1:] if t else None


def join(left, k, right):
    left, right = blacken(left), blacken(right)

    def black_height(t):
        n = 0
        while t:
            n, t = n + (t[0] == "B"), t[1]
        return n

    a, b = black_height(left), black_height(right)

    def go(t, h, goal, far):                     # far: position of the subtree on the edge
        if h == goal and (t is None or t[0] == "B"):
            return ("R", t, k, right) if far == 3 else ("R", left, k, t)
        new = go(t[far], h - (t[0] == "B"), goal, far)
        if t[0] == "B" and new[0] == "R" and new[far] and new[far][0] == "R":
            if far == 3:
                return ("R", ("B", t[1], t[2], new[1]), new[2], blacken(new[3]))
            return ("R", blacken(new[1]), new[2], ("B", new[3], t[2], t[3]))
        return t[:far] + (new,) + t[far + 1:]

    if a == b:
        return ("B", left, k, right)
    return blacken(go(left, a, b, 3) if a > b else go(right, b, a, 1))`}


${TUPLE_LOOK}

${c`def run(tree, k):
    return tuple(look(blacken(t))[1] for t in split(tree, k))`}`), gen: `(${TORB(G24(KEYS(0, 26)))}, R.randint(0, 40))`, n: 50, ex: ['run(("B", ("R", None, 1, None), 2, ("R", None, 3, None)), 2) == ([1], [3])'] }),
  prog({ en: '**(2,4) tree level by level.** Read a line of different numbers, insert them into a (2,4) tree (third key goes up) and print each level on a line: the nodes as `[1,2]`, separated by spaces.', hi: '**(2,4) tree level by level.** Alag numbers ki line padho, (2,4) tree mein insert karo (teesri key upar) aur har level ek line mein print karo: nodes `[1,2]` jaise, space se alag.',
    sol: c`def insert(node, key):
    keys, children = node
    i = sum(k < key for k in keys)
    if children:
        up = insert(children[i], key)
        if up:
            keys.insert(i, up[1])
            children[i:i + 1] = [up[0], up[2]]
    else:
        keys.insert(i, key)
    if len(keys) == 4:
        return [keys[:2], children[:3]], keys[2], [keys[3:], children[3:]]

root = [[], []]
for k in map(int, input().split()):
    up = insert(root, k)
    if up:
        root = [[up[1]], [up[0], up[2]]]

row = [root]
while row:
    print(*["[" + ",".join(map(str, keys)) + "]" for keys, _ in row])
    row = [ch for _, children in row for ch in children]`, inputs: ['8 19 27 51 4 13 21 33 60 15 2', '7'], gen: '" ".join(map(str, R.sample(range(60), R.randint(1, 18))))' }),
  prog({ en: '**Red-black diary.** Read a line of different numbers and insert them into a red-black tree. After each insert print how it was repaired: `k: ok`, `k: recolour x times`, `k: rotate` or `k: recolour x times, rotate` (a double rotation also counts as `rotate`; colouring the root black at the end is not counted).', hi: '**Red-black diary.** Alag numbers ki line padho aur red-black tree mein insert karo. Har insert ke baad marammat print karo: `k: ok`, `k: recolour x times`, `k: rotate` ya `k: recolour x times, rotate` (double rotation bhi `rotate`; ant mein root ko black karna nahi ginte).',
    sol: `${RB_NODE}
${c`root = None

def replace(old, new):
    global root
    up = old.parent
    if up is None:
        root = new
    elif up.left is old:
        up.left = new
    else:
        up.right = new
    if new:
        new.parent = up

def lift(x):
    y = x.parent
    replace(y, x)
    if y.left is x:
        middle, y.left, x.right = x.right, x.right, y
    else:
        middle, y.right, x.left = x.left, x.left, y
    if middle:
        middle.parent = y
    y.parent = x

for k in map(int, input().split()):
    parent, t = None, root
    while t:
        parent, t = t, t.left if k < t.key else t.right
    x = Node(k)
    x.parent = parent
    if parent is None:
        root = x
    elif k < parent.key:
        parent.left = x
    else:
        parent.right = x
    recolours, notes = 0, []
    while x.parent and x.parent.red:
        y, z = x.parent, x.parent.parent
        uncle = z.right if z.left is y else z.left
        if uncle and uncle.red:
            y.red = uncle.red = False
            z.red = True
            x, recolours = z, recolours + 1
            continue
        top = y if (z.left is y) == (y.left is x) else x
        lift(top)
        if top is x:
            lift(top)
        top.red, z.red = False, True
        notes = ["rotate"]
        break
    root.red = False
    if recolours:
        notes.insert(0, f"recolour {recolours} times")
    print(f"{k}:", ", ".join(notes) or "ok")`}`, inputs: ['1 2 3 4 5 6 7 8', '10 5 7'], gen: '" ".join(map(str, R.choice([R.sample(range(60), R.randint(1, 16)), list(range(1, R.randint(2, 20)))])))' }),
);
