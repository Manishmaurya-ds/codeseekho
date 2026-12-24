// DSA › Search trees › 1. Binary search trees from zero. Original lesson for CodeSeekho.
import { c, p, h, tip, warn, ex, quiz, mcq, out, fn, prog, lesson } from '../kit.js';

const NODE = c`class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val, self.left, self.right = val, left, right
`;
// a random search tree with different keys, as a level-order list
export const BST = (n = 'R.randint(0, 9)', top = 30) => `(lambda f, ks: f(f, [ks]) if ks else [])(lambda f, row: [None if not k else k[0] for k in row] + (f(f, [q for k in row if k for q in ([x for x in k if x < k[0]], [x for x in k if x > k[0]])]) if any(len(k) > 1 for k in row) else []), R.sample(range(${top}), ${n}))`;

export default lesson('bst-basics', 'Binary search trees from zero', 'Binary search trees shuru se',
  p(`Play this game with a friend: "I'm thinking of a number from 1 to 100." You guess 50. "Smaller." You guess 25. "Bigger."… Every answer throws away half of the numbers. A **binary search tree** (BST) is this game, frozen into a tree:

- every node holds a **key**,
- all keys in its **left** subtree are **smaller**,
- all keys in its **right** subtree are **bigger**.

To look for a key, start at the root and at each node go left or right. You never look at the other side.

**Why not simply a sorted list with binary search?** Searching is just as fast there. But inserting into a sorted list moves everything behind it: O(n). In a BST, a new key only needs one new link. And why not a dictionary? It is faster for "is k there?", but it doesn't know any **order**: "the next bigger key", "all keys between 40 and 60", "the smallest one" are hard questions for a dictionary and easy ones for a search tree. Databases build their indexes on this idea.`,
    `Dost ke saath ye khel khelo: "Maine 1 se 100 ke beech ek number socha hai." Tum 50 bolte ho. "Chhota." Tum 25 bolte ho. "Bada."… Har jawab aadhe numbers phenk deta hai. **Binary search tree** (BST) yahi khel hai, tree mein jamaya hua:

- har node mein ek **key**,
- uske **left** subtree ki saari keys **chhoti**,
- uske **right** subtree ki saari keys **badi**.

Key dhoondhne ke liye root se shuru karo aur har node par left ya right jao. Doosri side kabhi nahi dekhni padti.

**Saadi sorted list aur binary search kyun nahi?** Dhoondhna wahan bhi utna hi tez hai. Par sorted list mein insert karne par peeche ka sab sarakta hai: O(n). BST mein nayi key ko bas ek naya link chahiye. Aur dictionary kyun nahi? "Kya k hai?" ke liye wo tez hai, par use **kram** nahi pata: "agli badi key", "40 aur 60 ke beech ki saari keys", "sabse chhoti" dictionary ke liye mushkil aur search tree ke liye aasan sawaal hain. Databases ke indexes isi idea par bante hain.`),
  warn(`The rule is about whole **subtrees**, not only about the two children. In \`[5, 3, 8, 1, 6]\` the 6 is bigger than its parent 3, but it stands in the left subtree of 5: not a search tree!`,
    `Rule poore **subtrees** ke baare mein hai, sirf do children ke nahi. \`[5, 3, 8, 1, 6]\` mein 6 apne parent 3 se bada hai, par wo 5 ke left subtree mein khada hai: search tree nahi!`),
  tip(`The inorder traversal of a BST gives the keys in **sorted** order. This one sentence solves about half of all BST problems.`,
    `BST ka inorder traversal keys ko **sorted** kram mein deta hai. Ye ek vaakya aadhe BST problems hal kar deta hai.`),

  h('Search and insert', 'Search aur insert'),
  ex('Follow the signs: search and insert', 'Raasta follow karo: search aur insert', NODE + c`
def search(root, key):
    steps = []
    while root and root.val != key:
        steps.append(root.val)
        root = root.left if key < root.val else root.right
    return root is not None, steps

def insert(root, key):
    """Hang the key into the empty place where a search for it would end."""
    if root is None:
        return TreeNode(key)
    if key < root.val:
        root.left = insert(root.left, key)
    elif key > root.val:
        root.right = insert(root.right, key)
    return root

root = None
for key in [40, 60, 25, 75, 66, 30, 12, 18]:
    root = insert(root, key)

def show(t, depth=0):
    if t:
        show(t.right, depth + 1)
        print("    " * depth + str(t.val))
        show(t.left, depth + 1)

show(root)
print(search(root, 66), search(root, 27))`,
    `- The picture is turned: the root 40 is on the left, bigger keys are above.
- A search for 27 visits 40, 25, 30 and then falls into an empty place. Exactly there a new 27 would be inserted.
- Look at 25 and 30, the last keys before the empty place: the next smaller and the next bigger key of a missing key are always **on the search path**.`,
    `- Tasveer ghumi hui hai: root 40 left mein, badi keys upar.
- 27 ki khoj 40, 25, 30 dekhti hai aur phir khaali jagah mein girti hai. Naya 27 bilkul wahin insert hota.
- 25 aur 30 dekho, khaali jagah se pehle ki keys: na milne wali key ki agli chhoti aur agli badi key hamesha **search ke raaste par** hoti hain.`),
  h('The order of insertion decides the shape', 'Insert ka kram shape tay karta hai'),
  p(`The first key becomes the root and stays there. Insert \`4 2 6 1 3 5 7\`: a perfect tree of height 2. Insert \`1 2 3 4 5 6 7\`: a chain of height 6, nothing better than a linked list. So all operations cost **O(h)**, where h is the height:

| Situation | Height |
|---|---|
| best case | about log₂ n |
| keys in random order | on average about 1.39 · log₂ n steps per search: good |
| keys already sorted | n − 1: terrible |

The next lessons (AVL, red-black) repair this: they turn parts of the tree whenever it becomes too crooked.`,
    `Pehli key root banti hai aur wahin rehti hai. \`4 2 6 1 3 5 7\` insert karo: height 2 ka perfect tree. \`1 2 3 4 5 6 7\` insert karo: height 6 ki chain, linked list se behtar kuch nahi. Yaani saare operations **O(h)** ke hain, h height:

| Haalat | Height |
|---|---|
| sabse accha | lagbhag log₂ n |
| keys random kram mein | har search mein ausatan lagbhag 1.39 · log₂ n kadam: accha |
| keys pehle se sorted | n − 1: bahut bura |

Agle lessons (AVL, red-black) ise theek karte hain: tree zyada tedha hone par uske hisse ghumate hain.`),
  h('Delete: three cases', 'Delete: teen cases'),
  p(`1. **No child**: just cut the node off.
2. **One child**: the child takes its place. All keys below it are on the correct side anyway.
3. **Two children**: we can't lift both. So take the **biggest key of the left subtree** (the inorder predecessor), put it into the node, and delete the predecessor from the left subtree. The predecessor has no right child, so that is case 1 or 2. (The smallest key of the right subtree would work just as well.)`,
    `1. **Koi child nahi**: node kaat do.
2. **Ek child**: child uski jagah leta hai. Uske neeche ki saari keys waise bhi sahi side par hain.
3. **Do children**: dono ko upar nahi la sakte. To **left subtree ki sabse badi key** (inorder predecessor) lo, use node mein rakho, aur predecessor ko left subtree se delete karo. Predecessor ka right child nahi hota, yaani wo case 1 ya 2 hai. (Right subtree ki sabse chhoti key bhi utni hi sahi hai.)`),
  ex('Delete a key', 'Key delete karo', NODE + c`
def delete(root, key):
    if root is None:
        return None                              # the key was not there
    if key < root.val:
        root.left = delete(root.left, key)
    elif key > root.val:
        root.right = delete(root.right, key)
    elif root.left is None:                      # no child, or only a right one
        return root.right
    elif root.right is None:
        return root.left
    else:                                        # two children
        p = root.left
        while p.right:
            p = p.right                          # the biggest key on the left
        root.val = p.val
        root.left = delete(root.left, p.val)
    return root

def inorder(t):
    return inorder(t.left) + [t.val] + inorder(t.right) if t else []

root = TreeNode(40, TreeNode(25, TreeNode(12, None, TreeNode(18)), TreeNode(30)), TreeNode(60, None, TreeNode(75)))
for key in [60, 12, 40, 99]:
    root = delete(root, key)
    print("delete", key, "-> root", root.val, inorder(root))`,
    `- The function returns the (possibly new) root of the subtree, and the parent stores it again: \`root.left = delete(root.left, key)\`. With this pattern you never need parent links.
- 60 has one child: 75 moves up. 12 has one child: 18 moves up. 40 has two: its predecessor 30 replaces it.
- After every step the inorder is still sorted. That's the best test for BST code.`,
    `- Function subtree ka (shayad naya) root return karta hai, aur parent use phir se rakhta hai: \`root.left = delete(root.left, key)\`. Is pattern mein parent links kabhi nahi chahiye.
- 60 ka ek child: 75 upar aata hai. 12 ka ek child: 18 upar aata hai. 40 ke do: uska predecessor 30 uski jagah leta hai.
- Har kadam ke baad inorder sorted hi hai. BST code ka sabse accha test yahi hai.`),

  quiz(
    mcq('Insert 1, 2, 3, 4, 5 in this order into an empty BST. What does it look like?', 'Khaali BST mein 1, 2, 3, 4, 5 isi kram mein insert karo. Kaisa dikhega?', [['A chain that always goes to the right', 'Chain jo hamesha right jaati hai'], ['A perfect tree with root 3', 'Root 3 wala perfect tree'], ['A chain to the left', 'Left ki chain']], 0, 'Every new key is the biggest so far.', 'Har nayi key ab tak ki sabse badi hai.'),
    mcq('How many different BSTs hold the keys 1, 2, 3?', 'Keys 1, 2, 3 ke kitne alag BST hain?', ['5', '6', '3', '1'], 0, 'Root 1: 2 trees, root 2: 1, root 3: 2. (There are 6 orders, but 2 1 3 and 2 3 1 give the same tree.)', 'Root 1: 2 trees, root 2: 1, root 3: 2. (Kram 6 hain, par 2 1 3 aur 2 3 1 ek hi tree dete hain.)'),
    mcq('Someone claims: "The order of insertion doesn\'t matter." The smallest counterexample?', 'Koi kehta hai: "Insert ka kram maayne nahi rakhta." Sabse chhota ulta udaharan?', ['1, 2 and 2, 1', '1, 2, 3 and 3, 2, 1', '1 and 1', '2, 1, 3 and 2, 3, 1'], 0, 'Two keys are enough: once the root is 1, once 2.', 'Do keys kaafi hain: ek baar root 1, ek baar 2.'),
    mcq('A BST has 100 000 keys. Its largest possible height?', 'BST mein 1,00,000 keys. Sabse badi sambhav height?', ['99 999', '17', '50 000', '100 000'], 0, 'A chain: n − 1.', 'Chain: n − 1.'),
    mcq('During the search for 60 the nodes 80, 40, 70, 50, 65 were visited. What can we say if the search ends here?', '60 ki khoj mein nodes 80, 40, 70, 50, 65 dekhe gaye. Khoj yahin khatam ho to kya keh sakte hain?', [['60 is missing; its neighbours are 50 and 65', '60 nahi hai; uske padosi 50 aur 65 hain'], ['60 is missing; its neighbours are 40 and 70', '60 nahi hai; padosi 40 aur 70'], ['The tree is broken', 'Tree toota hai']], 0, 'The biggest smaller and the smallest bigger key lie on the path.', 'Sabse badi chhoti aur sabse chhoti badi key raaste par hi hoti hain.'),
    mcq('Which sequence can **not** be the path of a search in a BST?', 'Kaunsi sequence BST mein search ka raasta **nahi** ho sakti?', ['50 20 40 60', '50 20 40 30', '50 80 60 70', '10 90 20 80'], 0, 'After going left at 50, no key above 50 can appear.', '50 par left jaane ke baad 50 se badi key nahi aa sakti.'),
    mcq('Why does the predecessor of a node with two children never have a right child?', 'Do children wale node ke predecessor ka right child kabhi kyun nahi hota?', [['A right child would be bigger, so the node would not be the biggest on the left side', 'Right child bada hota, to wo node left side ka sabse bada na hota'], ['It is always a leaf', 'Wo hamesha leaf hai'], ['By chance', 'Ittefaq']], 0, 'It may have a left child, though.', 'Left child ho sakta hai.'),
  ),

  h('Practice: search and check', 'Practice: search aur jaanch'),
  fn({ en: 'Is the tree a search tree (all keys strictly smaller on the left, strictly bigger on the right)? Carry allowed limits downwards.', hi: 'Kya tree search tree hai (left mein sab strictly chhoti, right mein strictly badi)? Allowed limits neeche le jao.', sig: 'is_valid_bst(root)', one: true, io: 'T',
    sol: c`def is_valid_bst(root, low=float("-inf"), high=float("inf")):
    if root is None:
        return True
    return (low < root.val < high
            and is_valid_bst(root.left, low, root.val)
            and is_valid_bst(root.right, root.val, high))`, ref: c`def is_valid_bst(root):
    out = []
    def go(t):
        if t:
            go(t.left)
            out.append(t.val)
            go(t.right)
    go(root)
    return all(a < b for a, b in zip(out, out[1:]))`, gen: `R.choice([${BST()}, rand_tree(R, nmax=4), [5, 3, 8, 1, R.choice([4, 6]), 7, 9], [2, 2], [2, None, 2]])`, n: 50, ex: ['is_valid_bst([13, 1, 23, None, 6, None, None, None, 10]) is True', 'is_valid_bst([5, 3, 8, 1, 6, 7, 9]) is False'] }),
  fn({ en: 'Return the subtree whose root has the key `val` (None if it is missing). Use a **loop**, so that a chain of 100 000 keys is no problem.', hi: 'Wo subtree return karo jiske root ki key `val` hai (na ho to None). **Loop** use karo, taaki 1,00,000 keys ki chain bhi chale.', sig: 'search_bst(root, val)', io: 'T', out: 'T',
    sol: c`def search_bst(root, val):
    while root and root.val != val:
        root = root.left if val < root.val else root.right
    return root`, gen: `(${BST()}, R.randint(0, 29))`, ex: ['search_bst([8, 0, 15, None, 6, None, None], 0) == [0, None, 6]', 'search_bst([20, 8, None, 4, 11], 23) == []'] }),
  fn({ en: 'Return the list of keys visited by a search for `key`, from the root on (including the key if it is found).', hi: '`key` ki khoj mein dekhi gayi keys ki list, root se, return karo (mil jaaye to key bhi).', sig: 'search_path(root, key)', io: 'T',
    sol: c`def search_path(root, key):
    path = []
    while root:
        path.append(root.val)
        if key == root.val:
            break
        root = root.left if key < root.val else root.right
    return path`, gen: `(${BST()}, R.randint(0, 29))`, ex: ['search_path([40, 25, 60, 12, 30], 27) == [40, 25, 30]', 'search_path([40, 25, 60, 12, 30], 25) == [40, 25]'] }),
  fn({ en: 'Could the list `path` be the visited keys of a search for `key` in some BST? (All keys are different; the search stops when it finds the key or falls into an empty place. So `key` may appear only as the last entry.)', hi: 'Kya list `path` kisi BST mein `key` ki khoj ki dekhi gayi keys ho sakti hai? (Saari keys alag; khoj key milne ya khaali jagah par rukti hai. Isliye `key` sirf aakhri entry ho sakti hai.)', sig: 'possible_path(path, key)',
    sol: c`def possible_path(path, key):
    low, high = float("-inf"), float("inf")
    for i, k in enumerate(path):
        if not low < k < high:
            return False                   # this key cannot be on this side
        if k == key:
            return i == len(path) - 1
        if key < k:
            high = k
        else:
            low = k
    return True`, ref: c`def possible_path(path, key):
    if key in path[:-1]:
        return False
    for i, k in enumerate(path):
        rest = path[i + 1:]
        if key < k and any(x > k for x in rest):
            return False
        if key > k and any(x < k for x in rest):
            return False
    return True`, gen: '(R.sample(range(12), R.randint(1, 4)), R.randint(0, 11))', n: 60, ex: ['possible_path([50, 20, 40, 60], 45) is False', 'possible_path([80, 40, 70, 50, 65], 60) is True'] }),
  fn({ en: 'Return `(before, after)`: the biggest key **smaller** than k and the smallest key **bigger** than k, None where there is none. k itself may be in the tree or not. O(h), without visiting other parts.', hi: '`(before, after)` return karo: k se **chhoti** sabse badi key aur k se **badi** sabse chhoti key, na ho to None. k khud tree mein ho ya na ho. O(h), baaki hisse dekhe bina.', sig: 'neighbour_keys(root, k)', io: 'T',
    sol: c`def neighbour_keys(root, k):
    before = after = None
    t = root
    while t:                          # search for "just below k"
        if t.val < k:
            before, t = t.val, t.right
        else:
            t = t.left
    t = root
    while t:                          # search for "just above k"
        if t.val > k:
            after, t = t.val, t.left
        else:
            t = t.right
    return before, after`, ref: c`def neighbour_keys(root, k):
    def go(t):
        return go(t.left) + [t.val] + go(t.right) if t else []
    keys = go(root)
    return max((x for x in keys if x < k), default=None), min((x for x in keys if x > k), default=None)`, gen: `(${BST()}, R.randint(0, 29))`, n: 40, ex: ['neighbour_keys([22, 14, 29, 9, None, None, None], 9) == (None, 14)', 'neighbour_keys([7, None, 22], 7) == (None, 22)'] }),
  fn({ en: 'Return the key closest to the number `target` (for two equally close keys the smaller one). O(h).', hi: 'Number `target` ke sabse paas wali key return karo (do barabar paas ho to chhoti). O(h).', sig: 'closest_value(root, target)', io: 'T',
    sol: c`def closest_value(root, target):
    best = root.val
    while root:
        if (abs(root.val - target), root.val) < (abs(best - target), best):
            best = root.val
        root = root.left if target < root.val else root.right
    return best`, ref: c`def closest_value(root, target):
    def go(t):
        return go(t.left) + [t.val] + go(t.right) if t else []
    return min(go(root), key=lambda x: (abs(x - target), x))`, gen: `(${BST('R.randint(1, 9)')}, R.randint(0, 60) / 2)`, n: 40, ex: ['closest_value([26, 7, None, 5, 13, None, None, 11, 25], 2.0) == 5', 'closest_value([1, None, 16, 3, 25], 27.5) == 25'] }),

  h('Practice: build and change', 'Practice: banao aur badlo'),
  fn({ en: 'Insert the (new) key `val` as a leaf in the place where a search for it ends. Return the root.', hi: 'Nayi key `val` ko leaf ke roop mein wahan daalo jahan uski khoj khatam hoti hai. Root return karo.', sig: 'insert_into_bst(root, val)', io: 'T', out: 'T',
    sol: c`def insert_into_bst(root, val):
    if root is None:
        return TreeNode(val)
    if val < root.val:
        root.left = insert_into_bst(root.left, val)
    else:
        root.right = insert_into_bst(root.right, val)
    return root`, gen: `(lambda t: (t, R.choice([v for v in range(30) if v not in t])))(${BST()})`, ex: ['insert_into_bst([2, 0, 16], 29) == [2, 0, 16, None, None, None, 29]', 'insert_into_bst([9, 2, None], 15) == [9, 2, 15]'] }),
  fn({ en: 'Insert the different keys one after the other into an empty BST and return it. Then find on paper: which order of 1…7 gives a perfect tree?', hi: 'Alag keys ek-ek karke khaali BST mein daalo aur use return karo. Phir kaagaz par: 1…7 ka kaunsa kram perfect tree deta hai?', sig: 'bst_from_keys(keys)', one: true, out: 'T',
    sol: c`def bst_from_keys(keys):
    root = None
    for key in keys:
        new = TreeNode(key)
        if root is None:
            root = new
            continue
        t = root
        while True:
            if key < t.val:
                if t.left is None:
                    t.left = new
                    break
                t = t.left
            else:
                if t.right is None:
                    t.right = new
                    break
                t = t.right
    return root`, ref: c`def bst_from_keys(keys):
    if not keys:
        return None
    r = keys[0]
    return TreeNode(r, bst_from_keys([k for k in keys if k < r]), bst_from_keys([k for k in keys if k > r]))`, gen: 'R.sample(range(40), R.randint(0, 10))', ex: ['bst_from_keys([40, 60, 25, 75, 66, 30, 12, 18]) == [40, 25, 60, 12, 30, None, 75, None, 18, None, None, 66]'] }),
  fn({ en: 'Do two insertion orders of the same keys give **the same** BST? Decide it without building trees: the first keys must be equal, and then the smaller keys and the bigger keys (each in their order) must agree too.', hi: 'Kya same keys ke do insert kram **same** BST dete hain? Trees banaye bina: pehli keys barabar hon, phir chhoti keys aur badi keys (apne-apne kram mein) bhi mel khayen.', sig: 'same_bst(a, b)',
    sol: c`def same_bst(a, b):
    if not a or not b:
        return a == b
    if a[0] != b[0]:
        return False
    r = a[0]
    return (same_bst([k for k in a if k < r], [k for k in b if k < r])
            and same_bst([k for k in a if k > r], [k for k in b if k > r]))`, gen: '(lambda a: (a, R.choice([a[:], R.sample(a, len(a)), a[:1] + R.sample(a[1:], len(a) - 1), [a[0]] + [x for x in a if x > a[0]] + [x for x in a if x < a[0]]])))(R.sample(range(20), R.randint(1, 6)))', n: 50, ex: ['same_bst([2, 1, 3], [2, 3, 1]) is True', 'same_bst([1, 2, 3], [2, 1, 3]) is False'] }),
  fn({ en: 'For a list of different keys return the height of the BST that results from inserting them in this order (−1 for no keys), and the average depth of a key, as `(height, average)` (average 0 for no keys). Try sorted keys and shuffled ones with 500 keys!', hi: 'Alag keys ki list ke liye, isi kram mein insert karne se bane BST ki height (khaali par −1) aur key ki ausat depth `(height, average)` return karo (khaali par average 0). 500 sorted aur shuffled keys aazmao!', sig: 'height_and_depth(keys)', one: true, mode: 'lambda g, w, a: g[0] == w[0] and abs(g[1] - w[1]) < 1e-9',
    sol: c`def height_and_depth(keys):
    if not keys:
        return -1, 0
    depth = {}
    left, right = {}, {}
    root = keys[0]
    depth[root] = 0
    for key in keys[1:]:
        t, side = root, None
        while True:
            side = left if key < t else right
            if t not in side:
                break
            t = side[t]
        side[t] = key
        depth[key] = depth[t] + 1
    return max(depth.values()), sum(depth.values()) / len(keys)`, ref: c`def height_and_depth(keys):
    d = []
    def go(ks, k):
        if ks:
            d.append(k)
            go([x for x in ks if x < ks[0]], k + 1)
            go([x for x in ks if x > ks[0]], k + 1)
    go(keys, 0)
    return max(d, default=-1), sum(d) / max(1, len(d))`, gen: 'R.sample(range(60), R.randint(0, 20))', ex: ['height_and_depth([4, 2, 6, 1, 3, 5, 7]) == (2, 10 / 7)', 'height_and_depth([1, 2, 3, 4]) == (3, 1.5)'] }),
  fn({ en: 'The same height, but for up to 100 000 keys that are a permutation of 1…n, counted in **nodes**, in O(n log n) or O(n): a new key hangs below its neighbour (next smaller or next bigger so far) with the greater depth. Trick: go through the keys **backwards** with a doubly linked list of 1…n.', hi: 'Wahi height, par 1,00,000 tak keys (1…n ka permutation), **nodes** mein ginti, O(n log n) ya O(n) mein: nayi key apne padosi (ab tak ki agli chhoti ya agli badi) mein se zyada depth wale ke neeche lagti hai. Trick: keys par **ulta** chalo, 1…n ki doubly linked list ke saath.', sig: 'max_depth_bst(order)', one: true, big: '(lambda x: (R.shuffle(x), x)[1])(list(range(1, 60001)))', limit: 3,
    sol: c`def max_depth_bst(order):
    n = len(order)
    prev = list(range(-1, n + 1))             # neighbours among the keys still present
    nxt = list(range(1, n + 3))
    around = {}
    for key in reversed(order):               # take keys out in reverse order of insertion
        a, b = prev[key], nxt[key]
        around[key] = (a, b)                  # so these were the neighbours when it came in
        nxt[a], prev[b] = b, a
    depth = [0] * (n + 2)
    for key in order:
        a, b = around[key]
        depth[key] = 1 + max(depth[a], depth[b])
    return max(depth)`, gen: '(lambda n: R.sample(range(1, n + 1), n))(R.randint(1, 10))', ex: ['max_depth_bst([10, 2, 9, 5, 7, 4, 8, 3, 6, 1]) == 6', 'max_depth_bst([2, 5, 4, 6, 3, 8, 1, 7]) == 5'] }),
  fn({ en: 'Delete `key` and return the root. For a node with two children use the biggest key of its left subtree as the replacement.', hi: '`key` delete karo aur root return karo. Do children wale node ke liye left subtree ki sabse badi key ko replacement banao.', sig: 'delete_node(root, key)', io: 'T', out: 'T',
    sol: c`def delete_node(root, key):
    if root is None:
        return None
    if key < root.val:
        root.left = delete_node(root.left, key)
    elif key > root.val:
        root.right = delete_node(root.right, key)
    elif root.left is None:
        return root.right
    elif root.right is None:
        return root.left
    else:
        p = root.left
        while p.right:
            p = p.right
        root.val = p.val
        root.left = delete_node(root.left, p.val)
    return root`, gen: `(lambda t: (t, R.choice([v for v in t if v is not None] + [99])))(${BST('R.randint(1, 10)')})`, n: 40, ex: ['delete_node([22, 2, None, 0, 13], 0) == [22, 2, None, None, 13]', 'delete_node([29, 23, None], 99) == [29, 23]'] }),
  fn({ en: 'Build a BST of smallest height from a sorted list: the middle element (index `(low + high) // 2` of the inclusive range) becomes the root, and so on.', hi: 'Sorted list se sabse kam height ka BST banao: beech ka element (inclusive range ka index `(low + high) // 2`) root banta hai, aur aise hi aage.', sig: 'sorted_to_bst(nums)', one: true, out: 'T',
    sol: c`def sorted_to_bst(nums):
    def make(low, high):
        if low > high:
            return None
        mid = (low + high) // 2
        return TreeNode(nums[mid], make(low, mid - 1), make(mid + 1, high))
    return make(0, len(nums) - 1)`, gen: 'sorted(R.sample(range(50), R.randint(0, 12)))', ex: ['sorted_to_bst([0, 1, 2, 21, 31]) == [2, 0, 21, None, 1, None, 31]', 'sorted_to_bst([24, 30, 47]) == [30, 24, 47]'] }),
  fn({ en: 'Build the BST from its preorder in O(n): every call gets an upper limit and stops when the next key is too big.', hi: 'Preorder se O(n) mein BST banao: har call ko upar ki limit milti hai aur agli key zyada badi ho to ruk jaati hai.', sig: 'bst_from_preorder(preorder)', one: true, out: 'T',
    sol: c`def bst_from_preorder(preorder):
    i = 0

    def make(limit):
        nonlocal i
        if i == len(preorder) or preorder[i] > limit:
            return None
        root = TreeNode(preorder[i])
        i += 1
        root.left = make(root.val)
        root.right = make(limit)
        return root

    return make(float("inf"))`, ref: c`def bst_from_preorder(p):
    if not p:
        return None
    return TreeNode(p[0], bst_from_preorder([x for x in p if x < p[0]]), bst_from_preorder([x for x in p if x > p[0]]))`, gen: '(lambda f, k: f(f, k))(lambda f, k: [] if not k else k[:1] + f(f, [x for x in k if x < k[0]]) + f(f, [x for x in k if x > k[0]]), R.sample(range(30), R.randint(0, 10)))', ex: ['bst_from_preorder([3, 0, 13, 23]) == [3, 0, 13, None, None, None, 23]', 'bst_from_preorder([24, 6, 0]) == [24, 6, None, 0]'] }),
  fn({ en: 'Return all BSTs with the keys 1…n, each as the tuple of its **preorder** (which determines a BST completely), in any order.', hi: 'Keys 1…n ke saare BST return karo, har ek apne **preorder** ke tuple ke roop mein (BST usse poora tay ho jaata hai), kisi bhi kram mein.', sig: 'all_bsts(n)', one: true, mode: 'sorted',
    sol: c`def all_bsts(n):
    def make(low, high):
        if low > high:
            return [()]
        return [(root,) + left + right
                for root in range(low, high + 1)
                for left in make(low, root - 1)
                for right in make(root + 1, high)]
    return make(1, n)`, gen: 'R.randint(1, 6)', n: 6, cases: '[2, 1]' }),

  h('Practice: use the order', 'Practice: kram ka use'),
  fn({ en: 'Return the k-th smallest key (k starts at 1). Stop the inorder walk as soon as you have it.', hi: 'k-vi sabse chhoti key (k 1 se) return karo. Mil jaate hi inorder rok do.', sig: 'kth_smallest_key(root, k)', io: 'T',
    sol: c`def kth_smallest_key(root, k):
    stack, node = [], root
    while True:
        while node:
            stack.append(node)
            node = node.left
        node = stack.pop()
        k -= 1
        if k == 0:
            return node.val
        node = node.right`, gen: `(lambda t: (t, R.randint(1, sum(v is not None for v in t))))(${BST('R.randint(1, 10)')})`, ex: ['kth_smallest_key([24, 11, None, 0, None, None, 7, 1, None], 4) == 11', 'kth_smallest_key([4, None, 28, 17, 29], 4) == 29'] }),
  fn({ en: 'Return the sum of all keys with low ≤ key ≤ high. Don\'t walk into subtrees that can\'t contain any.', hi: 'low ≤ key ≤ high wali saari keys ka jod return karo. Un subtrees mein mat jao jinme ho hi nahi sakti.', sig: 'range_sum(root, low, high)', io: 'T',
    sol: c`def range_sum(root, low, high):
    if root is None:
        return 0
    if root.val < low:
        return range_sum(root.right, low, high)       # everything on the left is too small
    if root.val > high:
        return range_sum(root.left, low, high)
    return root.val + range_sum(root.left, low, high) + range_sum(root.right, low, high)`, gen: `(lambda t, a, b: (t, min(a, b), max(a, b)))(${BST()}, R.randint(0, 29), R.randint(0, 29))`, ex: ['range_sum([27, 11, None, 1, 19, None, 5, None, 21], 0, 3) == 1', 'range_sum([16, None, 24], 23, 28) == 24'] }),
  fn({ en: 'Return `(keys, visited)`: the sorted list of the keys with start ≤ key < stop, and how many nodes your function looked at. It must look at a node only if the range can reach into its subtree. Rule: at a node with key k visit the left child only if start < k, the right child only if k < stop. (Then visited is O(s + h).)', hi: '`(keys, visited)` return karo: start ≤ key < stop wali keys ki sorted list, aur function ne kitne nodes dekhe. Node ko tabhi dekho jab range uske subtree tak pahunch sakti ho. Rule: key k wale node par left child sirf tab jab start < k, right child sirf tab jab k < stop. (Tab visited O(s + h) hai.)', sig: 'find_range(root, start, stop)', io: 'T',
    sol: c`def find_range(root, start, stop):
    keys, visited = [], 0

    def walk(t):
        nonlocal visited
        if t is None:
            return
        visited += 1
        if start < t.val:
            walk(t.left)
        if start <= t.val < stop:
            keys.append(t.val)
        if t.val < stop:
            walk(t.right)

    walk(root)
    return keys, visited`, gen: `(lambda t, a, b: (t, min(a, b), max(a, b)))(${BST('R.randint(0, 12)')}, R.randint(0, 29), R.randint(0, 29))`, ex: ['find_range([4, 2, 6, 1, 3, 5, 7], 3, 6) == ([3, 4, 5], 5)', 'find_range([4, 2, 6, 1, 3, 5, 7], 10, 20) == ([], 3)'] }),
  fn({ en: 'Return the smallest difference between any two keys (at least two keys). Neighbours in sorted order are enough.', hi: 'Kisi do keys ke beech sabse chhota farak (kam se kam do keys). Sorted kram ke padosi kaafi hain.', sig: 'min_key_difference(root)', one: true, io: 'T',
    sol: c`def min_key_difference(root):
    best, last = float("inf"), None

    def walk(t):
        nonlocal best, last
        if t:
            walk(t.left)
            if last is not None:
                best = min(best, t.val - last)
            last = t.val
            walk(t.right)

    walk(root)
    return best`, gen: BST('R.randint(2, 9)', 60), ex: ['min_key_difference([32, 20, 36, None, None, None, 54, 47, None]) == 4', 'min_key_difference([53, 20, None, None, 38]) == 15'] }),
  fn({ en: 'Return the key of the lowest common ancestor of the keys a and b (both exist). In a BST it is the first node on the way down whose key lies between them. O(h), no recursion needed.', hi: 'Keys a aur b (dono maujood) ke lowest common ancestor ki key return karo. BST mein ye neeche jaate hue pehla node hai jiski key dono ke beech hai. O(h), recursion ki zaroorat nahi.', sig: 'lca_in_bst(root, a, b)', io: 'T',
    sol: c`def lca_in_bst(root, a, b):
    low, high = min(a, b), max(a, b)
    while not low <= root.val <= high:
        root = root.left if high < root.val else root.right
    return root.val`, ref: c`def lca_in_bst(root, a, b):
    def path(t, k):
        out = []
        while t.val != k:
            out.append(t.val)
            t = t.left if k < t.val else t.right
        return out + [k]
    return [x for x, y in zip(path(root, a), path(root, b)) if x == y][-1]`, gen: `(lambda t: (t, *[R.choice([v for v in t if v is not None]) for _ in range(2)]))(${BST('R.randint(1, 10)')})`, ex: ['lca_in_bst([1, None, 15, 7, 18, None, 8, None, 20], 18, 1) == 1', 'lca_in_bst([3, None, 7, 5, 14], 5, 3) == 3'] }),
  fn({ en: 'Replace every key by itself plus the sum of all bigger keys. Walk in the order right, node, left.', hi: 'Har key ko uske aur saari badi keys ke jod se badlo. Right, node, left kram mein chalo.', sig: 'greater_tree(root)', one: true, io: 'T', out: 'T',
    sol: c`def greater_tree(root):
    total = 0

    def walk(t):
        nonlocal total
        if t:
            walk(t.right)
            total += t.val
            t.val = total
            walk(t.left)

    walk(root)
    return root`, gen: BST(), ex: ['greater_tree([29, 9, None, None, 24]) == [29, 62, None, None, 53]', 'greater_tree([7, None, 19]) == [26, None, 19]'] }),
  fn({ en: 'Remove all keys outside low … high (inclusive) without changing the positions of the others relative to each other. Return the new root.', hi: 'low … high (inclusive) ke bahar ki saari keys hatao, baaki ki aapsi jagah badle bina. Naya root return karo.', sig: 'trim_bst(root, low, high)', io: 'T', out: 'T',
    sol: c`def trim_bst(root, low, high):
    if root is None:
        return None
    if root.val < low:
        return trim_bst(root.right, low, high)      # root and its whole left side go
    if root.val > high:
        return trim_bst(root.left, low, high)
    root.left = trim_bst(root.left, low, high)
    root.right = trim_bst(root.right, low, high)
    return root`, gen: `(lambda t, a, b: (t, min(a, b), max(a, b)))(${BST('R.randint(0, 12)')}, R.randint(0, 29), R.randint(0, 29))`, ex: ['trim_bst([4, None, 24, 12, None, 8, 22], 22, 26) == [24, 22]', 'trim_bst([11, None, 23], 23, 28) == [23]'] }),
  prog({ en: '**Search tree machine** (contest classic). Read n, then n commands: `insert k`, `find k` (print `yes` or `no`), `delete k` (nothing happens if k is missing; two children: use the biggest key on the left), `print` (print the inorder on one line and the preorder on the next).', hi: '**Search tree machine** (contest classic). n padho, phir n commands: `insert k`, `find k` (`yes` ya `no` print), `delete k` (k na ho to kuch nahi; do children: left ki sabse badi key), `print` (ek line mein inorder, agli mein preorder).',
    sol: c`left, right, root = {}, {}, None         # child links: key -> key

def insert(t, k):
    if t is None:
        return k
    if k < t:
        left[t] = insert(left.get(t), k)
    elif k > t:
        right[t] = insert(right.get(t), k)
    return t

def delete(t, k):
    if t is None:
        return None
    if k < t:
        left[t] = delete(left.get(t), k)
    elif k > t:
        right[t] = delete(right.get(t), k)
    else:
        a, b = left.pop(t, None), right.pop(t, None)
        if a is None or b is None:
            return b if a is None else a
        p = a
        while right.get(p) is not None:
            p = right[p]
        a = delete(a, p)
        left[p], right[p] = a, b
        return p
    return t

def walk(t, inorder, preorder):
    if t is not None:
        preorder.append(t)
        walk(left.get(t), inorder, preorder)
        inorder.append(t)
        walk(right.get(t), inorder, preorder)

for _ in range(int(input())):
    what, *rest = input().split()
    if what == "print":
        a, b = [], []
        walk(root, a, b)
        print(*a)
        print(*b)
        continue
    k = int(rest[0])
    if what == "insert":
        root = insert(root, k)
    elif what == "delete":
        root = delete(root, k)
    else:
        t = root
        while t is not None and t != k:
            t = left.get(t) if k < t else right.get(t)
        print("no" if t is None else "yes")`, inputs: ['8\ninsert 40\ninsert 15\ninsert 60\ninsert 20\nfind 20\ndelete 40\nfind 40\nprint', '5\ninsert 2\ninsert 1\ninsert 3\ndelete 2\nprint'], gen: '(lambda cmds: f"{len(cmds)}\\n" + "\\n".join(cmds))([f"insert {k}" for k in R.sample(range(20), R.randint(3, 8))] + [R.choice([f"find {R.randint(0, 19)}", f"delete {R.randint(0, 19)}", f"insert {R.randint(0, 19)}"]) for _ in range(8)] + ["print"])' }),
  prog({ en: '**OPPE-style: marks book.** Read n and n lines `name marks` (different marks). Then q and q questions: `rank m` (how many students have more than m marks, plus 1), `next m` (name of the student with the smallest marks above m, or `none`), `between a b` (names with a ≤ marks ≤ b, by increasing marks, or `none`). Use the sorted order; `bisect` is allowed.', hi: '**OPPE-style: marks book.** n aur n lines `name marks` padho (marks alag). Phir q aur q sawaal: `rank m` (m se zyada marks wale students + 1), `next m` (m se upar sabse kam marks wale student ka naam, ya `none`), `between a b` (a ≤ marks ≤ b wale naam, badhte marks mein, ya `none`). Sorted kram use karo; `bisect` allowed.',
    sol: c`from bisect import bisect_left, bisect_right

book = []
for _ in range(int(input())):
    name, marks = input().split()
    book.append((int(marks), name))
book.sort()
marks = [m for m, _ in book]
names = [name for _, name in book]

for _ in range(int(input())):
    what, *nums = input().split()
    a = int(nums[0])
    i = bisect_right(marks, a)
    if what == "rank":
        print(len(marks) - i + 1)
    elif what == "next":
        print(names[i] if i < len(names) else "none")
    else:
        print(*(names[bisect_left(marks, a):bisect_right(marks, int(nums[1]))] or ["none"]))`, inputs: ['4\nasha 81\nravi 64\nneha 92\nomi 70\n4\nrank 81\nnext 81\nnext 95\nbetween 60 80'], gen: '(lambda ms: "\\n".join([str(len(ms))] + [f"s{i} {m}" for i, m in enumerate(ms)] + ["4", f"rank {R.randint(0, 30)}", f"next {R.randint(0, 30)}", f"between {R.randint(0, 15)} {R.randint(15, 30)}", f"next {R.randint(20, 30)}"]))(R.sample(range(30), R.randint(1, 8)))' }),
);
