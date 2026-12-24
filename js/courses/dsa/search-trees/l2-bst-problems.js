// DSA › Search trees › 2. Problems with binary search trees. Original lesson for CodeSeekho.
import { c, p, h, tip, warn, ex, quiz, mcq, out, fn, cls, prog, lesson } from '../kit.js';
import { BST } from './l1-bst-basics.js';

const withRun = (stub, sol, runner) => ({
  starter: `${stub.trim()}\n\n\n# test helper: leave this part as it is\n${runner.trim()}\n`,
  sol: `${sol.trim()}\n\n\n${runner.trim()}`,
});
const LEVELS = c`def level(root):
    out, row = [], [root]
    while any(row):
        out += [t.val if t else None for t in row]
        row = [x for t in row if t for x in (t.left, t.right)]
    while out and out[-1] is None:
        out.pop()
    return out
`;

export default lesson('bst-problems', 'Search tree problems: use the order', 'Search tree problems: kram ka use',
  p(`A search tree is **two things at once**: a tree (for recursion) and a sorted list (its inorder). Good solutions use the side that fits:

| Question | Think of… |
|---|---|
| repair, smallest difference, duplicates, k-th key | the **sorted list**: walk inorder and remember the last key |
| two keys with a given sum | two walkers: one from the small end, one from the big end |
| build a balanced tree | middle of the sorted list = root |
| "is this subtree a BST?" for every node | postorder: return (ok, smallest, biggest, size) |
| nearest key | the search path |

An inorder walk that can be **paused** is the most useful tool: a generator in Python, or a small class with a stack.`,
    `Search tree **ek saath do cheezein** hai: tree (recursion ke liye) aur sorted list (uska inorder). Acche solutions wahi side use karte hain jo fit ho:

| Sawaal | Socho… |
|---|---|
| repair, sabse chhota farak, duplicates, k-vi key | **sorted list**: inorder chalo aur pichli key yaad rakho |
| diye jod wali do keys | do chalne wale: ek chhote sire se, ek bade sire se |
| balanced tree banana | sorted list ka beech = root |
| har node ke liye "kya ye subtree BST hai?" | postorder: (ok, sabse chhoti, sabse badi, size) return karo |
| sabse paas ki key | search ka raasta |

**Rukne wala** inorder walk sabse kaam ka auzaar hai: Python mein generator, ya stack wali chhoti class.`),
  ex('Two walkers in one tree', 'Ek tree mein do chalne wale', c`class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val, self.left, self.right = val, left, right

root = TreeNode(8, TreeNode(3, TreeNode(1), TreeNode(6)), TreeNode(12, None, TreeNode(15)))

def walk(root, first, second):
    """Keys in order: first='left' gives them ascending, first='right' descending."""
    stack, t = [], root
    while t or stack:
        while t:
            stack.append(t)
            t = getattr(t, first)
        t = stack.pop()
        yield t.val
        t = getattr(t, second)

def pair_with_sum(root, target):
    up, down = walk(root, "left", "right"), walk(root, "right", "left")
    a, b = next(up), next(down)
    while a < b:
        if a + b == target:
            return a, b
        if a + b < target:
            a = next(up)              # we need more
        else:
            b = next(down)            # we need less
    return None

print(pair_with_sum(root, 18), pair_with_sum(root, 10), pair_with_sum(root, 99))`,
    `- This is the two-pointer method for sorted arrays, only that the "array" is a tree.
- Each generator holds at most one path of the tree: O(h) memory instead of a list with all n keys.
- Both walkers together take at most n steps, so O(n) time.`,
    `- Ye sorted arrays wala two-pointer tareeka hai, bas "array" ek tree hai.
- Har generator tree ka zyada se zyada ek raasta rakhta hai: n keys ki list ki jagah O(h) memory.
- Dono chalne wale milkar zyada se zyada n kadam lete hain: O(n) time.`),
  ex('Largest search tree inside a binary tree', 'Binary tree ke andar sabse bada search tree', c`class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val, self.left, self.right = val, left, right

root = TreeNode(10, TreeNode(5, TreeNode(1), TreeNode(8)), TreeNode(15, None, TreeNode(7)))

def largest_bst(root):
    best = 0

    def look(t):
        """(smallest key, biggest key, size); an impossible range if it is no BST."""
        nonlocal best
        if t is None:
            return float("inf"), float("-inf"), 0        # fits under every node
        lo1, hi1, n1 = look(t.left)
        lo2, hi2, n2 = look(t.right)
        if hi1 < t.val < lo2:
            size = n1 + n2 + 1
            best = max(best, size)
            return min(lo1, t.val), max(hi2, t.val), size
        return float("-inf"), float("inf"), 0            # fits under no node

    look(root)
    return best

print(largest_bst(root))`,
    `- A naive program would call "is this a BST?" at every node: O(n²) for a chain. Here each node is visited once.
- The empty tree returns the range (∞, −∞): the test \`hi1 < t.val < lo2\` is then always true.
- A failed subtree returns (−∞, ∞): the test is always false for its parent. No extra flag is needed.`,
    `- Naive program har node par "kya ye BST hai?" poochhega: chain ke liye O(n²). Yahan har node ek baar.
- Khaali tree range (∞, −∞) deta hai: tab test \`hi1 < t.val < lo2\` hamesha true.
- Fail hua subtree (−∞, ∞) deta hai: parent ke liye test hamesha false. Alag flag ki zaroorat nahi.`),
  tip(`Need sorted keys from two trees at the same time? Merge the two generators, just like in merge sort. \`heapq.merge\` does exactly that.`,
    `Do trees ki sorted keys ek saath chahiye? Dono generators ko merge karo, jaise merge sort mein. \`heapq.merge\` bilkul yahi karta hai.`),
  warn(`With equal keys you must know the rule of the tree: duplicates on the left, on the right, or a counter in the node. Read the problem statement.`,
    `Barabar keys ho to tree ka rule pata hona chahiye: duplicates left mein, right mein, ya node mein counter. Problem statement padho.`),
  quiz(
    mcq('In a sorted list exactly two elements were swapped: 1 7 3 4 5 6 2 8. How many places "bigger before smaller" of neighbours do you see?', 'Sorted list mein bilkul do elements swap hue: 1 7 3 4 5 6 2 8. Padosiyon mein "bada pehle, chhota baad" kitni jagah dikhta hai?', ['2 (7 3 and 6 2)', '1', '5', '3'], 0, 'The first of the first pair and the second of the second pair are the swapped ones: 7 and 2.', 'Pehli jodi ka pehla aur doosri jodi ka doosra swap hue hain: 7 aur 2.'),
    mcq('Why can a BST be stored with its preorder alone, without marks for empty places?', 'BST sirf apne preorder se, khaali jagah ke nishaan ke bina, kyun save ho sakta hai?', [['The inorder is known: it is the sorted list of the keys', 'Inorder pata hai: wo keys ki sorted list hai'], ['Every BST is balanced', 'Har BST balanced hota hai'], ['It can not', 'Nahi ho sakta']], 0, 'Preorder + inorder determine a tree with different keys.', 'Preorder + inorder alag keys wale tree ko tay karte hain.'),
    mcq('Keys 3, 1, 2, 5, 4 are inserted in this order. How many **other** orders give the same tree?', 'Keys 3, 1, 2, 5, 4 isi kram mein insert hui. Kitne **aur** kram same tree dete hain?', ['5', '6', '119', '3'], 0, '3 comes first; the orders 1 2 and 5 4 are fixed and can be mixed in C(4, 2) = 6 ways: 5 others.', '3 pehle; kram 1 2 aur 5 4 pakke hain aur C(4, 2) = 6 tareekon se mil sakte hain: 5 aur.'),
  ),

  h('Practice: walk in sorted order', 'Practice: sorted kram mein chalo'),
  fn({ en: 'In a search tree the keys of exactly two nodes were swapped by mistake. Repair it (change only values) and return the root.', hi: 'Search tree mein galti se bilkul do nodes ki keys swap ho gayi. Theek karo (sirf values badlo) aur root return karo.', sig: 'recover_tree(root)', one: true, io: 'T', out: 'T',
    sol: c`def recover_tree(root):
    first = second = last = None

    def walk(t):
        nonlocal first, second, last
        if t:
            walk(t.left)
            if last and last.val > t.val:
                first = first or last            # the big one that stands too early
                second = t                       # the small one that stands too late
            last = t
            walk(t.right)

    walk(root)
    first.val, second.val = second.val, first.val
    return root`, ref: c`def recover_tree(root):
    nodes = []
    def go(t):
        if t:
            go(t.left)
            nodes.append(t)
            go(t.right)
    go(root)
    for t, v in zip(nodes, sorted(t.val for t in nodes)):
        t.val = v
    return root`, gen: `(lambda t: (lambda i, j: [t[j] if k == i else t[i] if k == j else v for k, v in enumerate(t)])(*R.sample([k for k, v in enumerate(t) if v is not None], 2)))(${BST('R.randint(2, 10)')})`, ex: ['recover_tree([0, None, 13, None, 12]) == [0, None, 12, None, 13]', 'recover_tree([23, None, 1]) == [1, None, 23]'] }),
  fn({ en: 'This BST may contain equal keys (left ≤ node ≤ right). Return all most frequent keys in increasing order, without a dictionary: equal keys are neighbours in the inorder.', hi: 'Is BST mein barabar keys ho sakti hain (left ≤ node ≤ right). Sabse zyada baar aane wali saari keys badhte kram mein, dictionary ke bina: barabar keys inorder mein padosi hoti hain.', sig: 'bst_modes(root)', one: true, io: 'T', forbid: ['Counter'],
    sol: c`def bst_modes(root):
    best, modes, last, run = 0, [], None, 0
    stack, t = [], root
    while t or stack:
        while t:
            stack.append(t)
            t = t.left
        t = stack.pop()
        run = run + 1 if t.val == last else 1
        last = t.val
        if run > best:
            best, modes = run, []
        if run == best:
            modes.append(t.val)
        t = t.right
    return modes`, gen: '(lambda f, ks: f(f, [ks]) if ks else [])(lambda f, row: [None if not k else k[0] for k in row] + (f(f, [q for k in row if k for q in ([x for x in k[1:] if x <= k[0]], [x for x in k[1:] if x > k[0]])]) if any(len(k) > 1 for k in row) else []), [R.randint(1, 5) for _ in range(R.randint(0, 10))])', ex: ['bst_modes([2, 2, 5, 1, None, 4, None, 1, 2, None, 5]) == [2]', 'bst_modes([5, 3, None, None, 5]) == [5]'] }),
  fn({ en: 'Are there two **different** nodes whose keys add up to `target`? O(n) time and O(h) extra memory.', hi: 'Kya do **alag** nodes hain jinki keys ka jod `target` hai? O(n) time aur O(h) extra memory.', sig: 'has_pair(root, target)', io: 'T',
    sol: c`def has_pair(root, target):
    def walk(first, second):
        stack, t = [], root
        while t or stack:
            while t:
                stack.append(t)
                t = getattr(t, first)
            t = stack.pop()
            yield t.val
            t = getattr(t, second)

    up, down = walk("left", "right"), walk("right", "left")
    a, b = next(up), next(down)
    while a < b:
        if a + b == target:
            return True
        if a + b < target:
            a = next(up)
        else:
            b = next(down)
    return False`, ref: c`def has_pair(root, target):
    keys = []
    def go(t):
        if t:
            keys.append(t.val)
            go(t.left)
            go(t.right)
    go(root)
    return any(target - k in keys and target != 2 * k for k in keys)`, gen: `(${BST('R.randint(1, 9)', 20)}, R.randint(0, 38))`, n: 40, ex: ['has_pair([16, 15, 17, 4, None, None, None, 3, 9], 9) is False', 'has_pair([0, None, 11, 1, 15], 1) is True'] }),
  fn({ en: 'Is there a key in tree a and a key in tree b with a sum of `target`?', hi: 'Kya tree a ki koi key aur tree b ki koi key ka jod `target` hai?', sig: 'pair_in_two(a, b, target)', io: 'TT',
    sol: c`def pair_in_two(a, b, target):
    def contains(t, k):
        while t and t.val != k:
            t = t.left if k < t.val else t.right
        return t is not None

    stack = [a]
    while stack:
        t = stack.pop()
        if t:
            if contains(b, target - t.val):
                return True
            stack += [t.left, t.right]
    return False`, gen: `(${BST('R.randint(0, 7)', 20)}, ${BST('R.randint(0, 7)', 20)}, R.randint(0, 38))`, n: 40, ex: ['pair_in_two([6, 4, None], [4, None, 15, None, 17], 32) is False', 'pair_in_two([7, None, 19, 15, None], [12], 19) is True'] }),
  fn({ en: 'Return all keys of both trees in one sorted list, in O(n + m).', hi: 'Dono trees ki saari keys ek sorted list mein, O(n + m) mein, return karo.', sig: 'all_elements(a, b)', io: 'TT', forbid: ['sorted', 'sort'],
    sol: c`def all_elements(a, b):
    def keys(t):
        return keys(t.left) + [t.val] + keys(t.right) if t else []

    x, y, out, i, j = keys(a), keys(b), [], 0, 0
    while i < len(x) and j < len(y):
        if x[i] <= y[j]:
            out.append(x[i])
            i += 1
        else:
            out.append(y[j])
            j += 1
    return out + x[i:] + y[j:]`, gen: `(${BST()}, ${BST()})`, ex: ['all_elements([29, 17, None, 12, None], [18]) == [12, 17, 18, 29]', 'all_elements([9], [7, None, 9]) == [7, 9, 9]'] }),
  fn({ en: 'Return the k keys closest to `target` in increasing order (ties: the smaller key first). O(n) or better.', hi: '`target` ke sabse paas ki k keys badhte kram mein return karo (barabari: chhoti key pehle). O(n) ya behtar.', sig: 'closest_keys(root, target, k)', io: 'T',
    sol: c`from collections import deque

def closest_keys(root, target, k):
    window = deque()                      # a window over the sorted keys

    def walk(t):
        if t is None:
            return True
        if not walk(t.left):
            return False
        if len(window) == k:
            if abs(t.val - target) >= abs(window[0] - target):
                return False              # from here on it only gets worse
            window.popleft()
        window.append(t.val)
        return walk(t.right)

    walk(root)
    return list(window)`, ref: c`def closest_keys(root, target, k):
    def go(t):
        return go(t.left) + [t.val] + go(t.right) if t else []
    return sorted(sorted(go(root), key=lambda x: (abs(x - target), x))[:k])`, gen: `(lambda t: (t, R.randint(0, 60) / 2, R.randint(1, sum(v is not None for v in t))))(${BST('R.randint(1, 10)')})`, n: 40, ex: ['closest_keys([27, 3, 28, None, 14, None, None], 16.0, 1) == [14]', 'closest_keys([29, 25, None], 7.0, 1) == [25]'] }),
  fn({ en: 'For every number q in `queries` return `[a, b]`: the largest key ≤ q and the smallest key ≥ q (−1 if missing). The tree may be a long chain, so flatten it once and use binary search.', hi: '`queries` ke har number q ke liye `[a, b]` return karo: q se chhoti-ya-barabar sabse badi key aur q se badi-ya-barabar sabse chhoti key (na ho to −1). Tree lambi chain ho sakta hai, to ek baar flatten karo aur binary search use karo.', sig: 'closest_nodes(root, queries)', io: 'T.',
    sol: c`from bisect import bisect_left

def closest_nodes(root, queries):
    keys, stack, t = [], [], root
    while t or stack:
        while t:
            stack.append(t)
            t = t.left
        t = stack.pop()
        keys.append(t.val)
        t = t.right
    out = []
    for q in queries:
        i = bisect_left(keys, q)
        above = keys[i] if i < len(keys) else -1
        below = q if above == q else keys[i - 1] if i else -1
        out.append([below, above])
    return out`, ref: c`def closest_nodes(root, queries):
    def go(t):
        return go(t.left) + [t.val] + go(t.right) if t else []
    keys = go(root)
    return [[max((k for k in keys if k <= q), default=-1), min((k for k in keys if k >= q), default=-1)] for q in queries]`, gen: `(${BST('R.randint(1, 9)')}, [R.randint(0, 30) for _ in range(5)])`, ex: ['closest_nodes([5], [15, 4, 7, 4, 22]) == [[5, -1], [-1, 5], [5, -1], [-1, 5], [5, -1]]', 'closest_nodes([9], [6, 7, 14, 7, 15]) == [[-1, 9], [-1, 9], [9, -1], [-1, 9], [9, -1]]'] }),
  cls({ name: 'BSTIterator', en: '`BSTIterator(preorder)` builds the BST (function `build` is given). A pointer moves over the sorted keys; at first it stands before the smallest. `has_next()`, `next()` (move right, return the key), `has_prev()`, `prev()` (move left, return the key). Don\'t flatten the tree at the start: remember the keys already seen, and a stack for the rest.', hi: '`BSTIterator(preorder)` BST banata hai (function `build` diya hai). Pointer sorted keys par chalta hai; shuru mein sabse chhoti se pehle. `has_next()`, `next()` (right jao, key return), `has_prev()`, `prev()` (left jao, key return). Shuru mein tree flatten mat karo: dekhi hui keys yaad rakho, baaki ke liye stack.',
    starter: c`class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val, self.left, self.right = val, left, right


def build(pre):
    if not pre:
        return None
    return TreeNode(pre[0], build([k for k in pre if k < pre[0]]), build([k for k in pre if k > pre[0]]))


class BSTIterator:
    def __init__(self, preorder):
        root = build(preorder)

    def has_next(self):
        pass

    def next(self):
        pass

    def has_prev(self):
        pass

    def prev(self):
        pass
`,
    sol: c`class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val, self.left, self.right = val, left, right


def build(pre):
    if not pre:
        return None
    return TreeNode(pre[0], build([k for k in pre if k < pre[0]]), build([k for k in pre if k > pre[0]]))


class BSTIterator:
    def __init__(self, preorder):
        self._stack, self._seen, self._i = [], [], -1
        self._dive(build(preorder))

    def _dive(self, t):
        while t:
            self._stack.append(t)
            t = t.left

    def has_next(self):
        return self._i + 1 < len(self._seen) or bool(self._stack)

    def next(self):
        self._i += 1
        if self._i == len(self._seen):           # not seen yet: go on in the tree
            t = self._stack.pop()
            self._seen.append(t.val)
            self._dive(t.right)
        return self._seen[self._i]

    def has_prev(self):
        return self._i > 0

    def prev(self):
        self._i -= 1
        return self._seen[self._i]`,
    ops: '[[([4, 32],), (\'has_prev\',), (\'next\',), (\'next\',), (\'prev\',), (\'next\',), (\'prev\',), (\'next\',), (\'prev\',), (\'next\',), (\'has_next\',), (\'has_prev\',)]]',
    gen: '(lambda ks: [(ks,), ("has_prev",)] + (lambda pos: [("next",) if (d := (1 if pos[0] < 1 or (pos[0] < len(ks) - 1 and R.random() < 0.65) else -1)) == 1 and not pos.__setitem__(0, pos[0] + 1) else ("prev",) if not pos.__setitem__(0, pos[0] - 1) else None for _ in range(8)])([-1]) + [("has_next",), ("has_prev",)])(R.sample(range(40), R.randint(2, 7)))' }),

  h('Practice: rebuild and transform', 'Practice: dobara banao aur badlo'),
  fn({ en: 'Build a BST of smallest height from a sorted **linked list** in O(n), without copying the values into a list: count the nodes, then build the tree inorder while walking through the list. For the inclusive index range low…high the root is index `(low + high) // 2`.', hi: 'Sorted **linked list** se O(n) mein sabse kam height ka BST banao, values list mein copy kiye bina: nodes gino, phir list par chalte hue tree inorder mein banao. Inclusive index range low…high ka root index `(low + high) // 2`.', sig: 'list_to_bst(head)', one: true, io: 'L', out: 'T',
    sol: c`def list_to_bst(head):
    n, node = 0, head
    while node:
        n, node = n + 1, node.next
    node = head

    def make(low, high):
        nonlocal node
        if low > high:
            return None
        mid = (low + high) // 2
        left = make(low, mid - 1)           # uses up exactly the nodes before mid
        root = TreeNode(node.val, left)
        node = node.next
        root.right = make(mid + 1, high)
        return root

    return make(0, n - 1)`, gen: 'sorted(R.sample(range(50), R.randint(0, 12)))', ex: ['list_to_bst([3, 4, 5, 12, 28]) == [5, 3, 12, None, 4, None, 28]', 'list_to_bst([18, 42, 48]) == [42, 18, 48]'] }),
  fn({ en: 'Return a balanced BST with the same keys. Rule for the shape as before: root of the sorted keys low…high is index `(low + high) // 2`.', hi: 'Same keys wala balanced BST return karo. Shape ka rule pehle jaisa: sorted keys low…high ka root index `(low + high) // 2`.', sig: 'balance_bst(root)', one: true, io: 'T', out: 'T',
    sol: c`def balance_bst(root):
    nodes = []

    def collect(t):
        if t:
            collect(t.left)
            nodes.append(t)
            collect(t.right)

    def link(low, high):
        if low > high:
            return None
        mid = (low + high) // 2
        t = nodes[mid]                         # reuse the nodes
        t.left, t.right = link(low, mid - 1), link(mid + 1, high)
        return t

    collect(root)
    return link(0, len(nodes) - 1)`, gen: BST('R.randint(0, 12)', 50), ex: ['balance_bst([8, 5, 21, 1, 7, 17, None]) == [7, 1, 17, None, 5, 8, 21]', 'balance_bst([3, None, 22]) == [3, None, 22]'] }),
  fn({ en: 'Rearrange the nodes so that the smallest key is the root and every node has only a right child (keys increasing).', hi: 'Nodes aise jodo ki sabse chhoti key root ho aur har node ka sirf right child ho (keys badhti hui).', sig: 'increasing_bst(root)', one: true, io: 'T', out: 'T',
    sol: c`def increasing_bst(root):
    dummy = tail = TreeNode()

    def walk(t):
        nonlocal tail
        if t:
            walk(t.left)
            t.left = None
            tail.right = t
            tail = t
            walk(t.right)

    walk(root)
    return dummy.right`, gen: BST(), ex: ['increasing_bst([7, None, 25, 12, None]) == [7, None, 12, None, 25]', 'increasing_bst([2, None, 16]) == [2, None, 16]'] }),
  fn({ en: 'Turn the BST **in place** into a circular doubly linked list in sorted order: `left` = previous, `right` = next, the last and the first are linked. `to_ring(root)` returns the node with the smallest key (None for an empty tree). The helper walks once around in both directions.', hi: 'BST ko **wahin** sorted kram ki circular doubly linked list banao: `left` = pichla, `right` = agla, aakhri aur pehla jude. `to_ring(root)` sabse chhoti key ka node return kare (khaali par None). Helper dono dishaon mein ek chakkar lagata hai.', sig: 'run(root)', one: true, io: 'T',
    ...withRun(c`def to_ring(root):
    pass`, c`def to_ring(root):
    first = last = None

    def walk(t):
        nonlocal first, last
        if t is None:
            return
        walk(t.left)
        if last:
            last.right, t.left = t, last
        else:
            first = t                       # the smallest key
        last = t
        walk(t.right)

    walk(root)
    if first:
        first.left, last.right = last, first
    return first`, c`def run(root):
    first = to_ring(root)
    if first is None:
        return [], []
    forward, backward, t = [first.val], [first.val], first.right
    while t is not first and len(forward) < 1000:
        forward.append(t.val)
        t = t.right
    t = first.left
    while t is not first and len(backward) < 1000:
        backward.append(t.val)
        t = t.left
    return forward, backward`), gen: BST(), ex: ['run([28, 4, None, 0, None]) == ([0, 4, 28], [0, 28, 4])', 'run([3, None, 9]) == ([3, 9], [3, 9])'] }),
  fn({ en: 'Split the BST into two: all keys ≤ target and all keys > target. Relink only nodes on the search path; everything else stays as it was. `split_bst(root, target)` returns the two roots.', hi: 'BST ko do mein baanto: target se chhoti-ya-barabar keys, aur badi keys. Sirf search ke raaste ke nodes dobara jodo; baaki waisa hi. `split_bst(root, target)` do roots return kare.', sig: 'run(root, target)', io: 'T',
    ...withRun(c`def split_bst(root, target):
    pass`, c`def split_bst(root, target):
    if root is None:
        return None, None
    if root.val <= target:
        small, big = split_bst(root.right, target)     # only the right side can be mixed
        root.right = small
        return root, big
    small, big = split_bst(root.left, target)
    root.left = big
    return small, root`, `${LEVELS}\n\n${c`def run(root, target):
    small, big = split_bst(root, target)
    return level(small), level(big)`}`), gen: `(${BST()}, R.randint(0, 29))`, ex: ['run([1, None, 3, None, 19], 1) == ([1], [3, None, 19])', 'run([9, 7, None], 7) == ([7], [9])'] }),
  fn({ en: 'Save a BST as **compactly** as possible: the text may contain only the keys and single spaces (no marks for empty places). Write `save(root)` and `load(text)`.', hi: 'BST ko jitna ho sake **chhota** save karo: text mein sirf keys aur single spaces (khaali jagah ke nishaan nahi). `save(root)` aur `load(text)` likho.', sig: 'run(root)', one: true, io: 'T', out: 'T',
    ...withRun(c`def save(root):
    pass


def load(text):
    pass`, c`def save(root):
    out, stack = [], [root]
    while stack:                                   # preorder
        t = stack.pop()
        if t:
            out.append(str(t.val))
            stack += [t.right, t.left]
    return " ".join(out)


def load(text):
    keys, i = list(map(int, text.split())), 0

    def make(limit):
        nonlocal i
        if i == len(keys) or keys[i] > limit:
            return None
        t = TreeNode(keys[i])
        i += 1
        t.left = make(t.val)
        t.right = make(limit)
        return t

    return make(float("inf"))`, c`def run(root):
    def size(t):
        return 1 + size(t.left) + size(t.right) if t else 0
    n, text = size(root), save(root)
    assert set(text) <= set("0123456789 "), "only keys and spaces are allowed"
    assert len(text.split()) == n, "write every key exactly once"
    return load(text)`), gen: BST(), ex: ['run([12, 9, 20, 7, None, None, None]) == [12, 9, 20, 7]', 'run([0, None, 13]) == [0, None, 13]'] }),
  fn({ en: '`trees` contains small BSTs as `(root, left, right)` with None for a missing child; all roots are different. In one step you may replace a leaf by the tree whose root has the same key. Return the **inorder** list of the single BST that uses all trees, or None if it is impossible.', hi: '`trees` mein chhote BST `(root, left, right)` hain, child na ho to None; saare roots alag. Ek kadam mein tum leaf ko us tree se badal sakte ho jiska root same key ka ho. Saare trees use karne wale ek BST ki **inorder** list, ya sambhav na ho to None, return karo.', sig: 'merge_small_trees(trees)', one: true,
    sol: c`def merge_small_trees(trees):
    waiting = {root: (a, b) for root, a, b in trees}
    leaves = {x for _, a, b in trees for x in (a, b) if x is not None}
    tops = [root for root in waiting if root not in leaves]
    if len(tops) != 1:
        return None                                   # exactly one tree has to stay on top
    keys = []

    def walk(k, low, high):
        """Expand key k; False if the search tree rule breaks."""
        if k is None:
            return True
        if not low < k < high:
            return False
        a, b = waiting.pop(k, (None, None))
        if not walk(a, low, k):
            return False
        keys.append(k)
        return walk(b, k, high)

    ok = walk(tops[0], float("-inf"), float("inf"))
    return keys if ok and not waiting else None`, gen: 'R.choice([[(2, 1, None), (3, 2, 5), (5, 4, None)], [(5, 3, 8), (3, 2, 6)], [(5, 4, None), (3, None, None)], [(7, 4, 9), (4, 2, None), (9, 8, 12), (12, 10, None)], [(R.randint(1, 3), None, None)], [(5, 2, 7), (2, 1, 3), (7, R.choice([4, 6]), None)], [(1, None, 3), (3, 1, None)]])', n: 30, ex: ['merge_small_trees([(5, 2, 7), (2, 1, 3), (7, 6, None)]) == [1, 2, 3, 5, 6, 7]', 'merge_small_trees([(1, None, None)]) == [1]'] }),

  h('Practice: find search trees, count orders', 'Practice: search trees dhoondho, kram gino'),
  fn({ en: 'Is this list of different numbers the preorder of a BST? O(n) with a stack.', hi: 'Kya alag numbers ki ye list kisi BST ka preorder hai? Stack se O(n).', sig: 'verify_preorder(preorder)', one: true,
    sol: c`def verify_preorder(preorder):
    low, stack = float("-inf"), []
    for k in preorder:
        if k < low:
            return False                    # we already went right of something bigger
        while stack and stack[-1] < k:
            low = stack.pop()               # leaving this node's left side for good
        stack.append(k)
    return True`, ref: c`def verify_preorder(p):
    if len(p) < 2:
        return True
    i = next((i for i, x in enumerate(p) if x > p[0]), len(p))
    return all(x > p[0] for x in p[i:]) and verify_preorder(p[1:i]) and verify_preorder(p[i:])`, gen: 'R.sample(range(9), R.randint(1, 5))', n: 60, ex: ['verify_preorder([2, 6, 5, 7, 3]) is False', 'verify_preorder([3, 0, 1, 2, 5]) is True'] }),
  fn({ en: 'Now the **postorder**: is the list the postorder of a BST? (Read it backwards: node, right, left.)', hi: 'Ab **postorder**: kya list kisi BST ka postorder hai? (Ulta padho: node, right, left.)', sig: 'verify_postorder(postorder)', one: true,
    sol: c`def verify_postorder(postorder):
    high, stack = float("inf"), []
    for k in reversed(postorder):
        if k > high:
            return False
        while stack and stack[-1] > k:
            high = stack.pop()
        stack.append(k)
    return True`, ref: c`def verify_postorder(p):
    if len(p) < 2:
        return True
    r = p[-1]
    i = next(i for i, x in enumerate(p) if x >= r)
    return all(x > r for x in p[i:-1]) and verify_postorder(p[:i]) and verify_postorder(p[i:-1])`, gen: 'R.sample(range(9), R.randint(1, 5))', n: 60, ex: ['verify_postorder([1, 3, 2, 6, 5]) is True', 'verify_postorder([1, 6, 3, 2, 5]) is False'] }),
  fn({ en: 'In any binary tree, return the number of nodes of the largest subtree that is a search tree. O(n).', hi: 'Kisi bhi binary tree mein sabse bade aise subtree ke nodes ki ginti jo search tree ho. O(n).', sig: 'largest_bst_size(root)', one: true, io: 'T',
    sol: c`def largest_bst_size(root):
    best = 0

    def look(t):
        nonlocal best
        if t is None:
            return float("inf"), float("-inf"), 0
        lo1, hi1, a = look(t.left)
        lo2, hi2, b = look(t.right)
        if hi1 < t.val < lo2:
            best = max(best, a + b + 1)
            return min(lo1, t.val), max(hi2, t.val), a + b + 1
        return float("-inf"), float("inf"), 0

    look(root)
    return best`, ref: c`def largest_bst_size(root):
    def keys(t):
        return keys(t.left) + [t.val] + keys(t.right) if t else []
    if root is None:
        return 0
    k = keys(root)
    if all(a < b for a, b in zip(k, k[1:])):
        return len(k)
    return max(largest_bst_size(root.left), largest_bst_size(root.right))`, gen: 'rand_tree(R)', n: 40, ex: ['largest_bst_size([5, 9, -5, None, None, 5, -3, None, None, -8]) == 2', 'largest_bst_size([9, -3, 9, 4, 9, 5, 0, 6]) == 1'] }),
  fn({ en: 'Return the largest key sum of a subtree that is a search tree (0 if every sum is negative).', hi: 'Aise subtree ki keys ka sabse bada jod jo search tree ho (har jod negative ho to 0).', sig: 'max_sum_bst(root)', one: true, io: 'T',
    sol: c`def max_sum_bst(root):
    best = 0

    def look(t):
        nonlocal best
        if t is None:
            return float("inf"), float("-inf"), 0
        lo1, hi1, a = look(t.left)
        lo2, hi2, b = look(t.right)
        if hi1 < t.val < lo2:
            total = a + b + t.val
            best = max(best, total)
            return min(lo1, t.val), max(hi2, t.val), total
        return float("-inf"), float("inf"), 0

    look(root)
    return best`, gen: 'rand_tree(R, R.randint(1, 12))', ex: ['max_sum_bst([9, 0, 1, None, None, -7, -8, 7, 1, None, -4]) == 7', 'max_sum_bst([1, 9, -6, None, None, 3]) == 9'] }),
  fn({ en: 'How many **other** orders of the different keys in `nums` give the same BST? (Exact number.) The root is fixed; the orders of the left and the right keys can be mixed freely.', hi: '`nums` ki alag keys ke kitne **aur** kram same BST dete hain? (Bilkul sahi number.) Root pakka; left aur right keys ke kram aazadi se mil sakte hain.', sig: 'same_bst_orders(nums)', one: true,
    sol: c`from math import comb

def same_bst_orders(nums):
    def ways(keys):
        if len(keys) < 3:
            return 1
        small = [k for k in keys if k < keys[0]]
        big = [k for k in keys if k > keys[0]]
        return comb(len(keys) - 1, len(small)) * ways(small) * ways(big)
    return ways(nums) - 1`, ref: c`from itertools import permutations
def same_bst_orders(nums):
    def shape(k):
        return () if not k else (k[0], shape([x for x in k if x < k[0]]), shape([x for x in k if x > k[0]]))
    want = shape(list(nums))
    return sum(shape(q) == want for q in permutations(nums)) - 1`, gen: '(lambda n: R.sample(range(1, n + 1), n))(R.randint(1, 6))', n: 12, ex: ['same_bst_orders([5, 2, 3, 4, 1, 6]) == 14', 'same_bst_orders([3, 2, 5, 6, 1, 4]) == 19'] }),
  fn({ en: 'Of all n! orders of the keys 1…n, how many lead to a BST of height exactly h (in edges)? Build a table over (n, h).', hi: 'Keys 1…n ke saare n! kram mein se kitne bilkul height h (edges) ka BST dete hain? (n, h) ki table banao.', sig: 'orders_with_height(n, h)', hint: ['Count orders with height at most h: choose the root r, mix the orders of the two sides with a binomial number.', 'Height zyada se zyada h wale kram gino: root r chuno, dono sides ke kram binomial number se milao.'],
    sol: c`from functools import lru_cache
from math import comb

@lru_cache(None)
def at_most(n, h):
    if n == 0:
        return 1                      # the empty tree has height -1
    if h < 0:
        return 0
    return sum(comb(n - 1, r) * at_most(r, h - 1) * at_most(n - 1 - r, h - 1) for r in range(n))

def orders_with_height(n, h):
    return at_most(n, h) - at_most(n, h - 1)`, ref: c`from itertools import permutations
def orders_with_height(n, h):
    def height(k):
        return -1 if not k else 1 + max(height([x for x in k if x < k[0]]), height([x for x in k if x > k[0]]))
    return sum(height(q) == h for q in permutations(range(n)))`, gen: '(R.randint(1, 6), R.randint(0, 6))', n: 14, ex: ['orders_with_height(3, 1) == 2', 'orders_with_height(3, 2) == 4', 'orders_with_height(7, 2) == 80'] }),
  prog({ en: '**Same search tree?** (contest classic). The first line has n and k (keys per line). Then two lines with k different keys each per test: insertion orders. For every test print `YES` if both orders give the same search tree, otherwise `NO`.', hi: '**Same search tree?** (contest classic). Pehli line n aur k (har line ki keys). Phir har test ke liye k alag keys ki do lines: insert kram. Dono kram same search tree dete hon to `YES`, warna `NO` print karo.',
    sol: c`def signature(keys):
    """Parent of every key when inserted in this order: it describes the tree completely."""
    parent, placed = {}, []
    for k in keys:
        smaller = max((x for x in placed if x < k), default=None)
        bigger = min((x for x in placed if x > k), default=None)
        # k hangs below the neighbour that was inserted later
        near = [x for x in (smaller, bigger) if x is not None]
        parent[k] = max(near, key=placed.index) if near else None
        placed.append(k)
    return parent

n, k = map(int, input().split())
for _ in range(n):
    a, b = input().split(), input().split()
    print("YES" if signature(list(map(int, a))) == signature(list(map(int, b))) else "NO")`, inputs: ['2 4\n3 1 4 2\n3 4 1 2\n1 3 2 4\n1 2 3 4'], gen: '"3 4\\n" + "\\n".join((lambda a: " ".join(map(str, a)) + "\\n" + " ".join(map(str, R.choice([a, a[:1] + R.sample(a[1:], 3), R.sample(a, 4)]))))(R.sample(range(1, 9), 4)) for _ in range(3))' }),
);
