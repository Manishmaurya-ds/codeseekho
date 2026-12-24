// DSA › Trees › 5. Building, saving, copying and editing trees. Original lesson for CodeSeekho.
import { c, p, h, tip, warn, ex, quiz, mcq, out, fn, cls, prog, lesson } from '../kit.js';

const withRun = (stub, sol, runner) => ({
  starter: `${stub.trim()}\n\n\n# test helper: leave this part as it is\n${runner.trim()}\n`,
  sol: `${sol.trim()}\n\n\n${runner.trim()}`,
});
const NODE = c`class Node:
    def __init__(self, element, parent=None, left=None, right=None):
        self.element, self.parent, self.left, self.right = element, parent, left, right
`;
const NARY = c`class Node:
    """A node of a general tree."""

    def __init__(self, val, children=None):
        self.val, self.children = val, children or []


def make(nested):
    """make(["a", ["b"], ["c", ["d"]]]) builds a with the children b and c, and d below c."""
    return Node(nested[0], [make(x) for x in nested[1:]]) if nested else None


def unmake(node):
    return [node.val] + [unmake(x) for x in node.children] if node else []
`;
const NESTED = '(lambda f: f(f, R.randint(0, 3)))(lambda f, d: [R.choice("abcdefgh")] + [f(f, d - 1) for _ in range(R.randint(0, 3) if d > 0 else 0)])';
const INPRE = '(lambda f: (lambda n: f(f, list(range(1, n + 1))))(R.randint(0, 9)))(lambda f, v: ([], [], []) if not v else (lambda k: (lambda a, b: ([v[k]] + a[0] + b[0], a[1] + [v[k]] + b[1], a[2] + b[2] + [v[k]]))(f(f, v[:k]), f(f, v[k + 1:])))(R.randrange(len(v))))';

export default lesson('binary-tree-construct', 'Building, saving and editing trees', 'Trees banana, save karna aur badalna',
  p(`Trees live in memory as objects joined by links. But files, networks and databases only know rows of characters. So two skills are needed all the time:

- **serialize**: turn a tree into a string or list,
- **deserialize**: build exactly the same tree again.

Your browser does this with HTML, every game does it with its save files, scikit-learn does it when it stores a decision tree.

A second classic: a tree is described only by its **traversals**; rebuild it. That's a wonderful exercise in recursion and a favourite of interviewers.`,
    `Trees memory mein links se jude objects hote hain. Par files, network aur databases sirf characters ki line jaante hain. Isliye do skills hamesha chahiye:

- **serialize**: tree ko string ya list banao,
- **deserialize**: bilkul wahi tree dobara banao.

Tumhara browser HTML ke saath yahi karta hai, har game apni save files ke saath, scikit-learn decision tree store karte waqt.

Doosra classic: tree sirf apne **traversals** se bataya gaya hai; use dobara banao. Recursion ki shandaar kasrat aur interviewers ka pasandida sawaal.`),

  h('How much do traversals tell?', 'Traversals kitna batate hain?'),
  p(`Is one traversal enough? No: \`1 2\` as preorder could be "2 is the left child" or "2 is the right child". Two traversals can be enough, if the values are different:

| Known | Unique tree? |
|---|---|
| preorder + inorder | yes |
| postorder + inorder | yes |
| level order + inorder | yes |
| preorder + postorder | only for **full** trees; a single child could be on either side |
| one traversal **with marks for empty places** | yes |

**The idea for preorder + inorder.** The first value of the preorder is the root. Look it up in the inorder: everything left of it belongs to the left subtree, everything right of it to the right subtree. The sizes tell you how to cut the preorder. Now do the same with both parts.

Example: preorder \`4 2 1 3 6 5\`, inorder \`1 2 3 4 5 6\`. Root 4; left part \`1 2 3\` (three values), so the preorder of the left subtree is \`2 1 3\`, and that of the right one \`6 5\`.`,
    `Kya ek traversal kaafi hai? Nahi: preorder \`1 2\` mein "2 left child hai" ya "2 right child hai" dono ho sakte hain. Values alag hon to do traversals kaafi ho sakte hain:

| Pata hai | Tree ek hi? |
|---|---|
| preorder + inorder | haan |
| postorder + inorder | haan |
| level order + inorder | haan |
| preorder + postorder | sirf **full** trees ke liye; akela child kisi bhi taraf ho sakta hai |
| ek traversal **khaali jagah ke nishaan ke saath** | haan |

**Preorder + inorder ka idea.** Preorder ki pehli value root hai. Use inorder mein dhoondho: uske left ka sab left subtree ka, right ka sab right subtree ka. Sizes batati hain preorder ko kahan kaatna hai. Phir dono hisson ke saath wahi karo.

Example: preorder \`4 2 1 3 6 5\`, inorder \`1 2 3 4 5 6\`. Root 4; left hissa \`1 2 3\` (teen values), to left subtree ka preorder \`2 1 3\`, aur right ka \`6 5\`.`),
  ex('Rebuild from preorder and inorder in O(n)', 'Preorder aur inorder se O(n) mein dobara banao', c`class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val, self.left, self.right = val, left, right

def build(preorder, inorder):
    place = {v: i for i, v in enumerate(inorder)}   # value -> index in inorder
    values = iter(preorder)                         # hands out the roots one by one

    def make(low, high):
        """Build the tree of inorder[low:high]."""
        if low == high:
            return None
        root = TreeNode(next(values))
        middle = place[root.val]
        root.left = make(low, middle)               # left first: that is the preorder rule
        root.right = make(middle + 1, high)
        return root

    return make(0, len(inorder))

def show(t, depth=0):
    if t:
        show(t.right, depth + 1)
        print("    " * depth + str(t.val))
        show(t.left, depth + 1)

show(build([4, 2, 1, 3, 6, 5], [1, 2, 3, 4, 5, 6]))`,
    `- The dictionary avoids searching the inorder again and again (that would be O(n²) for chain-like trees).
- We never cut lists. \`low\` and \`high\` describe the part of the inorder, and the iterator always knows the next root.
- The order of the two recursive calls matters: after a root, preorder lists its whole left subtree first. For postorder + inorder read the postorder **backwards**, and build the **right** side first.`,
    `- Dictionary inorder mein baar-baar dhoondhne se bachati hai (chain jaise trees mein wo O(n²) hota).
- Hum lists kabhi nahi kaat-te. \`low\` aur \`high\` inorder ka hissa batate hain, aur iterator ko hamesha agla root pata hai.
- Dono recursive calls ka kram zaroori hai: root ke baad preorder pehle poora left subtree likhta hai. Postorder + inorder ke liye postorder **ulta** padho aur **right** side pehle banao.`),
  ex('Save and load with marks for empty places', 'Khaali jagah ke nishaan ke saath save aur load', c`class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val, self.left, self.right = val, left, right

def save(t):
    return "#" if t is None else f"{t.val} {save(t.left)} {save(t.right)}"

def load(text):
    words = iter(text.split())
    def read():
        w = next(words)
        return None if w == "#" else TreeNode(int(w), read(), read())
    return read()

root = TreeNode(1, TreeNode(2), TreeNode(3, TreeNode(4), TreeNode(-5)))
text = save(root)
print(text)
print(save(load(text)) == text)`,
    `- The marks \`#\` for empty subtrees make one preorder enough. n nodes always produce n + 1 marks.
- \`load\` is the mirror of \`save\`: read one word; a mark means "nothing here", a number means "a node, followed by its left tree and its right tree".
- Python evaluates arguments from left to right, so the first \`read()\` builds the left subtree. That's exactly the order in the text.`,
    `- Khaali subtrees ke nishaan \`#\` se ek preorder kaafi ho jaata hai. n nodes se hamesha n + 1 nishaan bante hain.
- \`load\`, \`save\` ka aaina hai: ek shabd padho; nishaan matlab "yahan kuch nahi", number matlab "node, phir uska left tree aur right tree".
- Python arguments left se right nikaalta hai, isliye pehla \`read()\` left subtree banata hai. Text mein bhi yahi kram hai.`),

  h('A linked tree class that can be edited', 'Badalne layak linked tree class'),
  p(`A tree class for real programs offers safe operations. With a \`parent\` link in every node they are all O(1):

- **add_root, add_left, add_right**: put a new node into an empty place.
- **replace(p, e)**: change the element.
- **delete(p)**: remove a node with at most one child; the child moves up into its place. (With two children it isn't clear who should move up, so that's an error.)
- **attach(p, T1, T2)**: hang two whole trees under the leaf p.
- **delete_subtree(p)**: cut everything below and including p. Counting the removed nodes takes time proportional to their number, otherwise the size would be wrong.
- **swap(p, q)**: two nodes trade places. Special care when one is the parent of the other!`,
    `Asli programs ki tree class surakshit operations deti hai. Har node mein \`parent\` link ho to sab O(1):

- **add_root, add_left, add_right**: khaali jagah naya node.
- **replace(p, e)**: element badlo.
- **delete(p)**: zyada se zyada ek child wala node hatao; child uski jagah upar aata hai. (Do children ho to saaf nahi ki kaun upar aaye, isliye error.)
- **attach(p, T1, T2)**: leaf p ke neeche do poore trees latkao.
- **delete_subtree(p)**: p aur uske neeche ka sab kaato. Hataye nodes ginne mein unki ginti jitna time lagta hai, warna size galat hoga.
- **swap(p, q)**: do nodes jagah badalte hain. Ek doosre ka parent ho to khaas dhyaan!`),
  tip(`A general tree fits into a binary tree: the **left** link means "my first child", the **right** link means "my next brother or sister". Nothing is lost, and every node needs only two links, however many children it has.`,
    `General tree binary tree mein fit ho jaata hai: **left** link matlab "mera pehla child", **right** link matlab "mera agla bhai ya behen". Kuch nahi khota, aur har node ko sirf do links chahiye, children kitne bhi hon.`),
  warn(`Copying a tree with \`copy = root\` copies nothing: both names mean the same objects. A real copy needs a new node for every node.`,
    `\`copy = root\` se tree copy nahi hota: dono naam unhi objects ke hain. Asli copy ke liye har node ka naya node chahiye.`),

  quiz(
    mcq('Preorder 7 3 1 5 9, inorder 1 3 5 7 9. The postorder?', 'Preorder 7 3 1 5 9, inorder 1 3 5 7 9. Postorder?', ['1 5 3 9 7', '1 3 5 9 7', '5 1 3 9 7', '9 5 1 3 7'], 0, 'Root 7; left tree 3 with 1 and 5; right tree 9.', 'Root 7; left tree 3 jiske 1 aur 5; right tree 9.'),
    mcq('Preorder 1 2 3 and postorder 3 2 1. How many different binary trees fit?', 'Preorder 1 2 3 aur postorder 3 2 1. Kitne alag binary trees fit hote hain?', ['4', '1', '2', '5'], 0, 'A chain of three; the two single children can each be left or right: 2 · 2.', 'Teen ki chain; dono akele children left ya right ho sakte hain: 2 · 2.'),
    mcq('Can a binary tree have preorder A B D C E F and inorder D B F A E C?', 'Kya binary tree ka preorder A B D C E F aur inorder D B F A E C ho sakta hai?', [['No: F belongs to the left subtree by the inorder, but preorder lists it after C', 'Nahi: inorder ke hisaab se F left subtree mein hai, par preorder use C ke baad likhta hai'], ['Yes', 'Haan'], ['Only if it is full', 'Sirf full ho to']], 0, 'The left subtree is {D, B, F}: these three must follow A directly in the preorder.', 'Left subtree {D, B, F} hai: preorder mein ye teeno A ke turant baad hone chahiye.'),
    mcq('Serialized with marks for empty places: how many marks for a tree with 100 nodes?', 'Khaali jagah ke nishaan ke saath: 100 nodes ke tree mein kitne nishaan?', ['101', '100', '99', '200'], 0, '200 links, 99 of them used by the non-root nodes: 101 empty.', '200 links, 99 non-root nodes use karte hain: 101 khaali.'),
    mcq('In the "first child / next sibling" form of a general tree, a node has no left child. What does this mean?', 'General tree ke "pehla child / agla sibling" roop mein node ka left child nahi hai. Matlab?', [['It is a leaf in the general tree', 'Wo general tree mein leaf hai'], ['It is the last sibling', 'Wo aakhri sibling hai'], ['It is the root', 'Wo root hai']], 0, 'Left = first child. No first child, no children.', 'Left = pehla child. Pehla child nahi to koi child nahi.'),
    mcq('Why is a cached `size` good, and what does it make harder?', '`size` yaad rakhna kyun accha, aur kya mushkil hota hai?', [['len is O(1), but cutting off a subtree must count the removed nodes', 'len O(1) hai, par subtree kaatne par hataye nodes ginne padte hain'], ['Nothing gets harder', 'Kuch mushkil nahi'], ['It makes adding slower: O(n)', 'Jodna dheema: O(n)']], 0, 'A typical trade-off between fast questions and more work on changes.', 'Tez sawaal aur badlaav par zyada kaam ke beech aam samjhauta.'),
  ),

  h('Practice: from traversals to trees', 'Practice: traversals se tree'),
  fn({ en: 'Build the tree from its preorder and inorder (different values).', hi: 'Preorder aur inorder se tree banao (alag values).', sig: 'from_pre_in(preorder, inorder)', out: 'T',
    sol: c`def from_pre_in(preorder, inorder):
    place = {v: i for i, v in enumerate(inorder)}
    values = iter(preorder)

    def make(low, high):
        if low == high:
            return None
        root = TreeNode(next(values))
        k = place[root.val]
        root.left = make(low, k)
        root.right = make(k + 1, high)
        return root

    return make(0, len(inorder))`, ref: c`def from_pre_in(preorder, inorder):
    if not preorder:
        return None
    k = inorder.index(preorder[0])
    return TreeNode(preorder[0], from_pre_in(preorder[1:k + 1], inorder[:k]), from_pre_in(preorder[k + 1:], inorder[k + 1:]))`, gen: `(lambda t: (t[0], t[1]))(${INPRE})`, ex: ['from_pre_in([4, 2, 1, 3, 5], [1, 2, 3, 4, 5]) == [4, 2, 5, 1, 3]', 'from_pre_in([1, 2], [1, 2]) == [1, None, 2]'] }),
  fn({ en: 'Build the tree from its inorder and postorder.', hi: 'Inorder aur postorder se tree banao.', sig: 'from_in_post(inorder, postorder)', out: 'T',
    sol: c`def from_in_post(inorder, postorder):
    place = {v: i for i, v in enumerate(inorder)}
    values = reversed(postorder)              # node, right tree, left tree

    def make(low, high):
        if low == high:
            return None
        root = TreeNode(next(values))
        k = place[root.val]
        root.right = make(k + 1, high)        # right side first!
        root.left = make(low, k)
        return root

    return make(0, len(inorder))`, ref: c`def from_in_post(inorder, postorder):
    if not postorder:
        return None
    k = inorder.index(postorder[-1])
    return TreeNode(postorder[-1], from_in_post(inorder[:k], postorder[:k]), from_in_post(inorder[k + 1:], postorder[k:-1]))`, gen: `(lambda t: (t[1], t[2]))(${INPRE})`, ex: ['from_in_post([1, 2, 3, 4, 5], [1, 3, 2, 5, 4]) == [4, 2, 5, 1, 3]', 'from_in_post([1, 2], [2, 1]) == [1, None, 2]'] }),
  fn({ en: 'Build a tree from its preorder and postorder. When a node has only one child, make it the **left** child.', hi: 'Preorder aur postorder se tree banao. Node ka ek hi child ho to use **left** child banao.', sig: 'from_pre_post(preorder, postorder)', out: 'T', hint: ['The second value of the preorder is the root of the left subtree; its place in the postorder tells you how big that subtree is.', 'Preorder ki doosri value left subtree ka root hai; postorder mein uski jagah batati hai wo subtree kitna bada hai.'],
    sol: c`def from_pre_post(preorder, postorder):
    place = {v: i for i, v in enumerate(postorder)}

    def make(i, j, size):
        """Tree of preorder[i:i+size] and postorder[j:j+size]."""
        if size == 0:
            return None
        root = TreeNode(preorder[i])
        if size > 1:
            left = place[preorder[i + 1]] - j + 1          # size of the left subtree
            root.left = make(i + 1, j, left)
            root.right = make(i + 1 + left, j + left, size - 1 - left)
        return root

    return make(0, 0, len(preorder))`, gen: `(lambda t: (t[0], t[2]))(${INPRE})`, ex: ['from_pre_post([4, 2, 1, 3, 5], [1, 3, 2, 5, 4]) == [4, 2, 5, 1, 3]', 'from_pre_post([2, 1, 3], [1, 3, 2]) == [2, 1, 3]'] }),
  fn({ en: 'How many different binary trees have this preorder **and** this postorder? (Both come from a real tree.) Every node with exactly one child doubles the number.', hi: 'Kitne alag binary trees ka ye preorder **aur** ye postorder hai? (Dono asli tree se hain.) Bilkul ek child wala har node ginti ko dugna karta hai.', sig: 'count_pre_post(preorder, postorder)', hint: ['A node has exactly one child when "a b" next to each other in the preorder appears as "b a" next to each other in the postorder.', 'Node ka bilkul ek child tab hota hai jab preorder mein paas-paas "a b", postorder mein paas-paas "b a" ho.'],
    sol: c`def count_pre_post(preorder, postorder):
    pairs = set(zip(postorder[1:], postorder))        # (later, earlier) neighbours
    return 2 ** sum(pair in pairs for pair in zip(preorder, preorder[1:]))`, ref: c`def count_pre_post(pre, post):
    if len(pre) <= 1:
        return 1
    k = post.index(pre[1]) + 1
    a = count_pre_post(pre[1:k + 1], post[:k])
    return 2 * a if k == len(pre) - 1 else a * count_pre_post(pre[k + 1:], post[k:-1])`, gen: `(lambda t: (t[0], t[2]))(${INPRE})`, ex: ['count_pre_post([1, 2, 3], [3, 2, 1]) == 4', 'count_pre_post([1, 2, 3], [2, 3, 1]) == 1'] }),
  fn({ en: 'Build the tree from its **level order** and its inorder.', hi: '**Level order** aur inorder se tree banao.', sig: 'from_level_in(level, inorder)', out: 'T',
    sol: c`def from_level_in(level, inorder):
    place = {v: i for i, v in enumerate(inorder)}
    root = None
    for v in level:                       # insert like into a search tree, comparing inorder places
        if root is None:
            root = TreeNode(v)
            continue
        node = root
        while True:
            side = "left" if place[v] < place[node.val] else "right"
            nxt = getattr(node, side)
            if nxt is None:
                setattr(node, side, TreeNode(v))
                break
            node = nxt
    return root`, ref: c`def from_level_in(level, inorder):
    if not level:
        return None
    k = inorder.index(level[0])
    a, b = set(inorder[:k]), set(inorder[k + 1:])
    return TreeNode(level[0], from_level_in([v for v in level if v in a], inorder[:k]), from_level_in([v for v in level if v in b], inorder[k + 1:]))`, gen: '(lambda t: ([v for v in t if v is not None], (lambda nodes: (lambda f: f(f, 0))(lambda f, k: (f(f, nodes.index(t[2 * k + 1])) if 2 * k + 1 < len(t) and t[2 * k + 1] is not None else []) + [nodes[k]] + (f(f, nodes.index(t[2 * k + 2])) if 2 * k + 2 < len(t) and t[2 * k + 2] is not None else [])))([v for v in t if v is not None])))([None if v is None else i + 1 for i, v in enumerate(rand_tree(R, R.randint(1, 9)))])', ex: ['from_level_in([4, 2, 6, 1, 3], [1, 2, 3, 4, 6]) == [4, 2, 6, 1, 3]', 'from_level_in([1, 3, 2], [1, 2, 3]) == [1, None, 3, 2]'] }),
  fn({ en: 'The text is a preorder in which each value is preceded by as many dashes as its depth: `"1-2--3--4-5--6--7"`. A single child is a left child. Rebuild the tree.', hi: 'Text aisa preorder hai jisme har value se pehle utne dashes hain jitni uski depth: `"1-2--3--4-5--6--7"`. Akela child left child hai. Tree dobara banao.', sig: 'recover_from_preorder(text)', one: true, out: 'T',
    sol: c`import re

def recover_from_preorder(text):
    path = []                                      # path[d] is the latest node at depth d
    for dashes, number in re.findall(r"(-*)(\d+)", text):
        node = TreeNode(int(number))
        del path[len(dashes):]
        if path:
            parent = path[-1]
            if parent.left is None:
                parent.left = node
            else:
                parent.right = node
        path.append(node)
    return path[0]`, gen: '(lambda f: f(f, 0))(lambda f, d: "-" * d + str(R.randint(1, 30)) + "".join(f(f, d + 1) for _ in range(R.randint(0, 2) if d < 4 else 0)))', ex: ['recover_from_preorder(\'7-15--18-15--2--4\') == [7, 15, 15, 18, None, 2, 4]', 'recover_from_preorder(\'9-17--15-5\') == [9, 17, 5, 15]'] }),
  fn({ en: 'From a list of different numbers: the root is the maximum; the part before it gives the left subtree, the part after it the right one. O(n) with a monotonic stack.', hi: 'Alag numbers ki list se: root maximum hai; usse pehle ka hissa left subtree, baad ka right. Monotonic stack se O(n).', sig: 'max_binary_tree(nums)', one: true, out: 'T',
    sol: c`def max_binary_tree(nums):
    stack = []                       # values fall from bottom to top
    for v in nums:
        node = TreeNode(v)
        while stack and stack[-1].val < v:
            node.left = stack.pop()  # the last popped one is the biggest smaller part
        if stack:
            stack[-1].right = node
        stack.append(node)
    return stack[0] if stack else None`, ref: c`def max_binary_tree(nums):
    if not nums:
        return None
    k = nums.index(max(nums))
    return TreeNode(nums[k], max_binary_tree(nums[:k]), max_binary_tree(nums[k + 1:]))`, gen: 'R.sample(range(30), R.randint(0, 10))', ex: ['max_binary_tree([8, 1, 15, 18]) == [18, 15, None, 8, None, None, 1]', 'max_binary_tree([10, 0, 3]) == [10, None, 3, 0]'] }),
  fn({ en: 'The maximum tree of some list is given (see above). Return the maximum tree of the same list with `val` appended at the end.', hi: 'Kisi list ka maximum tree diya hai (upar dekho). Usi list ke ant mein `val` jodne par bana maximum tree return karo.', sig: 'insert_into_max_tree(root, val)', io: 'T', out: 'T',
    sol: c`def insert_into_max_tree(root, val):
    if root is None or root.val < val:
        return TreeNode(val, root)             # everything so far stands before val
    root.right = insert_into_max_tree(root.right, val)
    return root`, gen: 'R.choice([([4, 1, 3, None, None, 2], 5), ([5, 2, 4, None, 1], R.choice([3, 6, 0])), ([5, 2, 3, None, 1], 4), ([9], R.choice([1, 12])), ([8, 6, 7, 1, 2, None, 3], R.choice([4, 5, 0, 10]))])', ex: ['insert_into_max_tree([5, 2, 4, None, 1], 0) == [5, 2, 4, None, 1, None, 0]', 'insert_into_max_tree([9], 1) == [9, None, 1]'] }),
  fn({ en: 'Every description is `[parent, child, is_left]` with `is_left` 1 or 0. Build the tree and return its root.', hi: 'Har description `[parent, child, is_left]` hai, `is_left` 1 ya 0. Tree banao aur root return karo.', sig: 'from_descriptions(descriptions)', one: true, out: 'T',
    sol: c`def from_descriptions(descriptions):
    node, children = {}, set()
    for parent, child, is_left in descriptions:
        for v in (parent, child):
            if v not in node:
                node[v] = TreeNode(v)
        if is_left:
            node[parent].left = node[child]
        else:
            node[parent].right = node[child]
        children.add(child)
    root = next(v for v in node if v not in children)      # the only one without a parent
    return node[root]`, gen: '(lambda t: (lambda nodes: R.sample([[nodes[(j - 1) // 2], v, j % 2] for j, v in enumerate(t) if j and v is not None], len(nodes) - 1))([v for v in t if v is not None]))([None if v is None else i + 1 for i, v in enumerate(rand_tree(R, R.randint(2, 10)))])', ex: ['from_descriptions([[1, 3, 0], [2, 4, 1], [1, 2, 1]]) == [1, 2, 3, 4]', 'from_descriptions([[1, 3, 0]]) == [1, None, 3]'] }),

  h('Practice: save and load', 'Practice: save aur load'),
  fn({ en: 'Write `serialize(root)` (tree → string) and `deserialize(text)` (string → tree). The format is your choice; values can be negative. The helper sends the tree through both, using only the string.', hi: '`serialize(root)` (tree → string) aur `deserialize(text)` (string → tree) likho. Format tumhari marzi; values negative ho sakti hain. Helper tree ko dono se guzaarta hai, sirf string use karke.', sig: 'run(root)', one: true, io: 'T', out: 'T',
    ...withRun(c`def serialize(root):
    pass


def deserialize(text):
    pass`, c`def serialize(root):
    parts = []

    def write(t):
        if t is None:
            parts.append("#")
        else:
            parts.append(str(t.val))
            write(t.left)
            write(t.right)

    write(root)
    return ",".join(parts)


def deserialize(text):
    words = iter(text.split(","))

    def read():
        w = next(words)
        return None if w == "#" else TreeNode(int(w), read(), read())

    return read()`, c`def run(root):
    text = serialize(root)
    assert isinstance(text, str), "serialize must return a string"
    return deserialize(text)`), gen: 'rand_tree(R)', ex: ['run([2, -3, None, None, -9]) == [2, -3, None, None, -9]', 'run([-5, None, 6]) == [-5, None, 6]'] }),
  fn({ en: 'The same for **general** trees with values that are lowercase letters: every node has a list `children`.', hi: 'Wahi **general** trees ke liye, values lowercase letters: har node mein `children` list.', sig: 'run(nested)', one: true,
    starter: `${NARY}

def serialize(root):
    pass


def deserialize(text):
    pass


# test helper: leave this part as it is
def run(nested):
    text = serialize(make(nested))
    assert isinstance(text, str), "serialize must return a string"
    return unmake(deserialize(text))
`,
    sol: `${NARY}

def serialize(root):
    """a(b)(c(d)) : each child stands in its own brackets"""
    return root.val + "".join("(" + serialize(x) + ")" for x in root.children)


def deserialize(text):
    stack, root = [], None
    for ch in text:
        if ch == ")":
            stack.pop()
        elif ch != "(":
            node = Node(ch)
            if stack:
                stack[-1].children.append(node)
            else:
                root = node
            stack.append(node)
    return root


def run(nested):
    text = serialize(make(nested))
    assert isinstance(text, str), "serialize must return a string"
    return unmake(deserialize(text))`, gen: NESTED, ex: ['run([\'g\', [\'b\', [\'a\'], [\'g\']]]) == [\'g\', [\'b\', [\'a\'], [\'g\']]]', 'run([\'a\', [\'e\']]) == [\'a\', [\'e\']]'] }),
  fn({ en: 'Write the tree as `value(left)(right)`. Leave out empty brackets, except the empty left pair when only a right child exists.', hi: 'Tree ko `value(left)(right)` likho. Khaali brackets chhodo, sivaye khaali left pair ke jab sirf right child ho.', sig: 'tree_to_text(root)', one: true, io: 'T',
    sol: c`def tree_to_text(root):
    if root is None:
        return ""
    text = str(root.val)
    if root.left or root.right:
        text += "(" + tree_to_text(root.left) + ")"
    if root.right:
        text += "(" + tree_to_text(root.right) + ")"
    return text`, gen: 'rand_tree(R)', ex: ['tree_to_text([6, 8, None, 0, None, None, -8]) == \'6(8(0()(-8)))\'', 'tree_to_text([8, 9, 2, -5]) == \'8(9(-5))(2)\''] }),
  fn({ en: 'The way back: read `"4(2(3)(1))(6(5))"` (numbers may be negative; an empty left pair `()` is possible) and build the tree. The empty text gives None.', hi: 'Wapsi: `"4(2(3)(1))(6(5))"` padho (numbers negative ho sakte hain; khaali left pair `()` ho sakta hai) aur tree banao. Khaali text se None.', sig: 'text_to_tree(s)', one: true, out: 'T',
    sol: c`import re

def text_to_tree(s):
    tokens = re.findall(r"-?\d+|[()]", s)
    pos = 0

    def node():
        nonlocal pos
        if pos == len(tokens) or tokens[pos] == ")":
            return None                          # empty text or empty brackets
        t = TreeNode(int(tokens[pos]))
        pos += 1
        for side in ("left", "right"):
            if pos < len(tokens) and tokens[pos] == "(":
                pos += 1                         # skip "("
                setattr(t, side, node())
                pos += 1                         # skip ")"
        return t

    return node()`, gen: '(lambda f: "" if R.random() < 0.05 else f(f, 3))(lambda f, d: str(R.randint(-9, 20)) + (R.choice(["", "(" + f(f, d - 1) + ")", "()(" + f(f, d - 1) + ")", "(" + f(f, d - 1) + ")(" + f(f, d - 1) + ")"]) if d else ""))', ex: ['text_to_tree(\'-5()(-5(17(16)))\') == [-5, None, -5, 17, None, 16]', 'text_to_tree(\'-1()(20)\') == [-1, None, 20]'] }),
  fn({ en: 'Return the root values of all subtrees that occur at least twice (same shape, same values): one entry for each repeated kind, in any order.', hi: 'Un saare subtrees ke root values return karo jo kam se kam do baar aate hain (same shape, same values): har dohraaye prakaar ka ek entry, kisi bhi kram mein.', sig: 'duplicate_subtrees(root)', one: true, io: 'T', mode: 'sorted',
    sol: c`from collections import Counter

def duplicate_subtrees(root):
    ids, count, found = {}, Counter(), []

    def name(t):
        """Equal subtrees get the same small number."""
        if t is None:
            return 0
        key = (t.val, name(t.left), name(t.right))
        i = ids.setdefault(key, len(ids) + 1)
        count[i] += 1
        if count[i] == 2:
            found.append(t.val)
        return i

    name(root)
    return found`, gen: 'rand_tree(R, nmax=16, lo=1, hi=2)', cases: '[[1, 2, 2, 2, 1, 1, 1, None, 2, None, 2], [2, 1, 1, None, None, 2]]' }),
  fn({ en: 'Draw the tree in a grid of strings with height + 1 rows and 2^(height+1) − 1 columns. The root is in the middle of the first row; the children of a node at (r, c) are at c ∓ 2^(height − r − 1) in the next row. Empty cells are `""`.', hi: 'Tree ko strings ki grid mein banao: height + 1 rows aur 2^(height+1) − 1 columns. Root pehli row ke beech; (r, c) wale node ke children agli row mein c ∓ 2^(height − r − 1) par. Khaali cells `""`.', sig: 'tree_grid(root)', one: true, io: 'T',
    sol: c`def tree_grid(root):
    def height(t):
        return -1 if t is None else 1 + max(height(t.left), height(t.right))

    h = height(root)
    width = 2 ** (h + 1) - 1
    grid = [[""] * width for _ in range(h + 1)]

    def put(t, r, c):
        if t:
            grid[r][c] = str(t.val)
            step = 2 ** (h - r - 1) if r < h else 0
            put(t.left, r + 1, c - step)
            put(t.right, r + 1, c + step)

    put(root, 0, (width - 1) // 2)
    return grid`, gen: 'rand_tree(R, R.randint(1, 7))', ex: ['tree_grid([-6, -1, -9]) == [[\'\', \'-6\', \'\'], [\'-1\', \'\', \'-9\']]', 'tree_grid([3, 5]) == [[\'\', \'3\', \'\'], [\'5\', \'\', \'\']]'] }),

  h('Practice: generate, merge, copy', 'Practice: banao, milao, copy karo'),
  fn({ en: 'Return all **full** binary trees with n nodes, each as a string: a leaf is `"0"`, an inner node `"0(left)(right)"`. Any order. (How many are there for even n?)', hi: 'n nodes ke saare **full** binary trees return karo, har ek string mein: leaf `"0"`, andar ka node `"0(left)(right)"`. Kram koi bhi. (Even n ke liye kitne?)', sig: 'full_trees(n)', one: true, mode: 'sorted',
    sol: c`from functools import lru_cache

@lru_cache(None)
def full_trees(n):
    if n == 1:
        return ["0"]
    return [f"0({a})({b})" for left in range(1, n - 1, 2)      # odd sizes only
            for a in full_trees(left) for b in full_trees(n - 1 - left)] if n % 2 else []`, gen: 'R.randint(1, 11)', n: 11, cases: '[5, 1]' }),
  fn({ en: 'Lay the trees on top of each other: where both have a node, add the values; otherwise take the node that exists.', hi: 'Trees ek doosre ke upar rakho: jahan dono mein node ho, values jodo; warna jo node hai wahi lo.', sig: 'merge_trees(a, b)', io: 'TT', out: 'T',
    sol: c`def merge_trees(a, b):
    if a is None or b is None:
        return a or b
    return TreeNode(a.val + b.val, merge_trees(a.left, b.left), merge_trees(a.right, b.right))`, gen: '(rand_tree(R), rand_tree(R))', ex: ['merge_trees([6, -9, 9, None, -5], [7]) == [13, -9, 9, None, -5]', 'merge_trees([8, 0, -2], [5]) == [13, 0, -2]'] }),
  fn({ en: 'Write `clone(root)` for a binary tree: a complete copy with **new** nodes. The helper checks that no node is shared, and that changing the copy leaves the original alone.', hi: 'Binary tree ke liye `clone(root)` likho: **naye** nodes wali poori copy. Helper jaanchta hai ki koi node saanjha nahi, aur copy badalne se original nahi badalta.', sig: 'run(root)', one: true, io: 'T', forbid: ['copy', 'deepcopy'],
    ...withRun(c`def clone(root):
    pass`, c`def clone(root):
    if root is None:
        return None
    return TreeNode(root.val, clone(root.left), clone(root.right))`, c`def run(root):
    def nodes(t):
        return [t] + nodes(t.left) + nodes(t.right) if t else []

    def text(t):
        return (t.val, text(t.left), text(t.right)) if t else None

    before, twin = text(root), clone(root)
    same_look = text(twin) == before
    shared = {id(t) for t in nodes(root)} & {id(t) for t in nodes(twin)}
    for t in nodes(twin):
        t.val = "changed"
    return same_look, len(shared), text(root) == before`), gen: 'rand_tree(R)', ex: ['run([-3, -2, -1, None, None, -4, 0]) == (True, 0, True)', 'run([-3, -2, 9]) == (True, 0, True)'] }),
  fn({ en: '`original` and `cloned` are equal trees with separate nodes; `target` is a node of the original. Return the node at the same place in the clone. Values may repeat, so compare nodes with `is`. The helper returns whether you found the right one.', hi: '`original` aur `cloned` alag nodes wale barabar trees hain; `target` original ka node hai. Clone mein usi jagah ka node return karo. Values dohra sakti hain, isliye nodes `is` se compare karo. Helper batata hai ki sahi mila ya nahi.', sig: 'run(root, k)', io: 'T',
    ...withRun(c`def get_target_copy(original, cloned, target):
    pass`, c`def get_target_copy(original, cloned, target):
    if original is None or original is target:
        return cloned if original else None
    return (get_target_copy(original.left, cloned.left, target)
            or get_target_copy(original.right, cloned.right, target))`, c`def run(root, k):
    def twin(t):
        return TreeNode(t.val, twin(t.left), twin(t.right)) if t else None

    def nodes(t):
        return [t] + nodes(t.left) + nodes(t.right) if t else []

    other = twin(root)
    a, b = nodes(root), nodes(other)
    return get_target_copy(root, other, a[k % len(a)]) is b[k % len(b)]`), gen: '(rand_tree(R, R.randint(1, 9), lo=1, hi=2), R.randint(0, 30))', ex: ['run([2, 2, 1, 2, None, 2, 1, None, None, 1], 6) is True', 'run([1, 1, 1, None, 1], 20) is True'] }),
  fn({ en: 'Every right node is a leaf with a left sibling. Turn the tree upside down: the left child becomes the parent; its new left child is the old right sibling, its new right child the old parent. Return the new root.', hi: 'Har right node ek leaf hai jiska left sibling hai. Tree ulta karo: left child parent ban jaata hai; uska naya left child purana right sibling, naya right child purana parent. Naya root return karo.', sig: 'upside_down(root)', one: true, io: 'T', out: 'T',
    sol: c`def upside_down(root):
    parent = sibling = None
    node = root
    while node:                                    # walk down the left edge, relinking like a list
        next_node, next_sibling = node.left, node.right
        node.left, node.right = sibling, parent
        parent, sibling, node = node, next_sibling, next_node
    return parent`, ref: c`def upside_down(root):
    if root is None or root.left is None:
        return root
    new = upside_down(root.left)
    root.left.left, root.left.right = root.right, root
    root.left = root.right = None
    return new`, gen: 'R.choice([[], [1], [1, 2], [1, 2, 3], [1, 2, 3, 4, 5], [1, 2, None, 3], [1, 2, 3, 4, 5, None, None, 6, 7], [1, 2, 3, 4, None, None, None, 5, 6]])', ex: ['upside_down([1, 2, None, 3]) == [3, None, 2, None, 1]', 'upside_down([1, 2]) == [2, None, 1]'] }),
  fn({ en: 'You may flip nodes (swap left and right). Return the values of the fewest nodes to flip, in preorder, so that the preorder becomes `voyage`; return `[-1]` if it is impossible. Values are different.', hi: 'Tum nodes flip kar sakte ho (left-right swap). Kam se kam nodes ki values, preorder mein, return karo taaki preorder `voyage` ban jaaye; na ho sake to `[-1]`. Values alag hain.', sig: 'flip_match(root, voyage)', io: 'T',
    sol: c`def flip_match(root, voyage):
    flips, pos = [], 0

    def walk(t):
        nonlocal pos
        if t is None:
            return True
        if t.val != voyage[pos]:
            return False
        pos += 1
        first, second = t.left, t.right
        if first and second and first.val != voyage[pos]:
            flips.append(t.val)
            first, second = second, first
        return walk(first) and walk(second)

    return flips if walk(root) else [-1]`, gen: '(lambda t: (lambda nodes: (lambda kids: (t, (lambda f: f(f, t[0]))(lambda f, v: [v] + [x for w in (kids[v][::-1] if R.random() < 0.5 else kids[v]) for x in f(f, w)]) if R.random() < 0.8 else R.sample(nodes, len(nodes))))({v: [t[j] for j in (2 * k + 1, 2 * k + 2) if j < len(t) and t[j] is not None] for k, v in enumerate(nodes)}))([v for v in t if v is not None]))([None if v is None else i + 1 for i, v in enumerate(rand_tree(R, R.randint(1, 8)))])', ex: ['flip_match([1, 2, 3, 4, 5, 6, 7], [1, 2, 5, 4, 3, 6, 7]) == [2]', 'flip_match([1, None, 3], [3, 1]) == [-1]'] }),
  cls({ name: 'CompleteInserter', en: '`CompleteInserter(values)` starts with a complete tree (level-order list, not empty). `insert(v)` adds a node so that the tree stays complete and returns the value of its **parent**; O(1). `values()` returns the level order.', hi: '`CompleteInserter(values)` complete tree se shuru (level-order list, khaali nahi). `insert(v)` node jodta hai taaki tree complete rahe aur uske **parent** ki value return karta hai; O(1). `values()` level order deta hai.',
    starter: c`class CompleteInserter:
    def __init__(self, values):
        pass

    def insert(self, v):
        pass

    def values(self):
        pass
`,
    sol: c`class CompleteInserter:
    def __init__(self, values):
        self._slots = list(values)          # a complete tree has no gaps: a list is enough

    def insert(self, v):
        self._slots.append(v)
        return self._slots[(len(self._slots) - 2) // 2]

    def values(self):
        return self._slots[:]`,
    ops: '[[([5, 7, 3, 3],), (\'insert\', 0), (\'insert\', 1), (\'insert\', 4), (\'insert\', 0), (\'insert\', 2), (\'insert\', 9), (\'values\',)]]', gen: '[([R.randint(0, 9) for _ in range(R.randint(1, 6))],)] + [("insert", R.randint(0, 9)) for _ in range(6)] + [("values",)]' }),
  cls({ name: 'FindElements', en: 'The rule was: root 0, left child 2x + 1, right child 2x + 2. All values were lost; only the shape is left (a level-order list with −1 for nodes and None for gaps; the function `build` is given). `find(target)`: was target in the tree? Can you do it without storing a set, only from the digits of target + 1 in binary?', hi: 'Rule tha: root 0, left child 2x + 1, right child 2x + 2. Saari values kho gayi; sirf shape bachi hai (level-order list, nodes −1, khaali None; function `build` diya hai). `find(target)`: kya target tree mein tha? Kya bina set rakhe, sirf target + 1 ke binary digits se kar sakte ho?',
    starter: c`class TreeNode:
    def __init__(self, val=0):
        self.val, self.left, self.right = val, None, None


def build(values):
    nodes = [TreeNode(v) for v in values if v is not None]
    for j in range(1, len(values)):
        if values[j] is not None:
            child = next(x for x in nodes[1:] if not hasattr(x, "used"))
            child.used = True
            setattr(nodes[(j - 1) // 2], "left" if j % 2 else "right", child)
    return nodes[0]


class FindElements:
    def __init__(self, values):
        self._root = build(values)

    def find(self, target):
        pass
`,
    sol: c`class TreeNode:
    def __init__(self, val=0):
        self.val, self.left, self.right = val, None, None


def build(values):
    nodes = [TreeNode(v) for v in values if v is not None]
    for j in range(1, len(values)):
        if values[j] is not None:
            child = next(x for x in nodes[1:] if not hasattr(x, "used"))
            child.used = True
            setattr(nodes[(j - 1) // 2], "left" if j % 2 else "right", child)
    return nodes[0]


class FindElements:
    def __init__(self, values):
        self._root = build(values)

    def find(self, target):
        node = self._root
        for bit in bin(target + 1)[3:]:       # after the leading 1: 0 = left, 1 = right
            node = node.right if bit == "1" else node.left
            if node is None:
                return False
        return True`,
    ops: '[[([-1, -1, -1, -1, -1, None, -1, None, None, None, None, -1],), (\'find\', 9), (\'find\', 9), (\'find\', 7), (\'find\', 4), (\'find\', 3), (\'find\', 14), (\'find\', 8), (\'find\', 3)], [([-1, -1, -1, -1, -1],), ("find", 1), ("find", 3), ("find", 5)]]',
    gen: '[([None if v is None else -1 for v in rand_tree(R, R.randint(1, 8))],)] + [("find", R.randint(0, 14)) for _ in range(8)]' }),

  h('Practice: tree classes', 'Practice: tree classes'),
  cls({ name: 'EditTree', en: '**A tree class with all update methods.** Positions are **handles**: the numbers 0, 1, 2, … in the order in which nodes were created. `add_root(e)`, `add_left(p, e)`, `add_right(p, e)` return the new handle (`ValueError` if the place is taken); `replace(p, e)` returns the old element; `delete(p)` removes a node with at most one child, moves the child up and returns the element (`ValueError` for two children); `delete_subtree(p)` returns how many nodes were removed; `swap(p, q)` lets the two **nodes** trade places (also if one is the parent of the other); `len(tree)` as `size()`; `preorder()` returns the elements. A handle that was removed gives `KeyError`.', hi: '**Saare update methods wali tree class.** Positions **handles** hain: nodes banne ke kram mein numbers 0, 1, 2, … `add_root(e)`, `add_left(p, e)`, `add_right(p, e)` naya handle dete hain (jagah bhari ho to `ValueError`); `replace(p, e)` purana element deta hai; `delete(p)` zyada se zyada ek child wala node hatata hai, child ko upar laata hai aur element deta hai (do children par `ValueError`); `delete_subtree(p)` batata hai kitne nodes hate; `swap(p, q)` mein do **nodes** jagah badalte hain (tab bhi jab ek doosre ka parent ho); `size()`; `preorder()` elements deta hai. Hataya handle `KeyError` deta hai.',
    starter: `${NODE}

class EditTree:
    def __init__(self):
        self._root = None
        self._nodes = {}          # handle -> node
        self._next = 0            # the next handle
`,
    sol: `${NODE}
${c`
class EditTree:
    def __init__(self):
        self._root = None
        self._nodes = {}
        self._next = 0

    def _new(self, e, parent):
        node = Node(e, parent)
        node.handle = self._next
        self._nodes[self._next] = node
        self._next += 1
        return node

    def add_root(self, e):
        if self._root:
            raise ValueError("root exists")
        self._root = self._new(e, None)
        return self._root.handle

    def _add(self, p, side, e):
        node = self._nodes[p]
        if getattr(node, side):
            raise ValueError("child exists")
        child = self._new(e, node)
        setattr(node, side, child)
        return child.handle

    def add_left(self, p, e):
        return self._add(p, "left", e)

    def add_right(self, p, e):
        return self._add(p, "right", e)

    def replace(self, p, e):
        node = self._nodes[p]
        old, node.element = node.element, e
        return old

    def _hang(self, node, other):
        """Let other take the place of node below node's parent."""
        if node.parent is None:
            self._root = other
        elif node.parent.left is node:
            node.parent.left = other
        else:
            node.parent.right = other
        if other:
            other.parent = node.parent

    def delete(self, p):
        node = self._nodes[p]
        if node.left and node.right:
            raise ValueError("two children")
        self._hang(node, node.left or node.right)
        del self._nodes[p]
        return node.element

    def delete_subtree(self, p):
        top = self._nodes[p]
        self._hang(top, None)
        stack, removed = [top], 0
        while stack:
            node = stack.pop()
            if node:
                removed += 1
                del self._nodes[node.handle]
                stack += [node.left, node.right]
        return removed

    def swap(self, p, q):
        # Trick: exchange what the two boxes contain (element and handle) instead of relinking.
        # Handles keep pointing to "their" node, so from outside the nodes have traded places.
        a, b = self._nodes[p], self._nodes[q]
        a.element, b.element = b.element, a.element
        a.handle, b.handle = b.handle, a.handle
        self._nodes[p], self._nodes[q] = b, a

    def size(self):
        return len(self._nodes)

    def preorder(self):
        out, stack = [], [self._root]
        while stack:
            node = stack.pop()
            if node:
                out.append(node.element)
                stack += [node.right, node.left]
        return out`}`,
    ops: '[[(), ("add_root", "a"), ("add_left", 0, "b"), ("add_right", 0, "c"), ("add_left", 1, "d"), ("add_right", 1, "e"), ("preorder",), ("delete", 1), ("swap", 0, 1), ("preorder",), ("add_left", 2, "f"), ("add_left", 1, "x"), ("delete_subtree", 0), ("preorder",), ("size",), ("replace", 1, "z"), ("replace", 0, "z"), ("delete", 2), ("preorder",)]]',
    gen: '[(), ("add_root", "r")] + [R.choice([("add_left", R.randint(0, i), "abcdefghij"[i % 10]), ("add_right", R.randint(0, i), "ABCDEFGHIJ"[i % 10]), ("add_left", R.randint(0, i), "k"), ("swap", R.randint(0, 3), R.randint(0, 3)), ("delete", R.randint(0, 6)), ("preorder",), ("size",)]) for i in range(20)] + [("preorder",), ("delete_subtree", R.randint(0, 6)), ("preorder",), ("size",)]' }),
  cls({ name: 'SentinelTree', en: '**No special cases with a sentinel.** One dummy node stands above the root (the real root is its left child), and the same dummy replaces `None` everywhere. `SentinelTree(values)` builds from a level-order list of **different** values (given). Write `delete(v)`: remove the node with value v if it has at most one child (else `ValueError`), and `attach(v, left_values, right_values)`: hang two new trees under the leaf v (`ValueError` if v is no leaf). There must be no `is None` in your code. `preorder()` and `root_value()` are given.', hi: '**Sentinel se koi khaas case nahi.** Ek dummy node root ke upar khada hai (asli root uska left child hai), aur wahi dummy har jagah `None` ki jagah hai. `SentinelTree(values)` **alag** values ki level-order list se banata hai (diya hai). `delete(v)` likho: value v wala node hatao agar zyada se zyada ek child ho (warna `ValueError`), aur `attach(v, left_values, right_values)`: leaf v ke neeche do naye trees latkao (v leaf na ho to `ValueError`). Tumhare code mein `is None` nahi hona chahiye. `preorder()` aur `root_value()` diye hain.',
    starter: `${NODE}
${c`
class SentinelTree:
    def __init__(self, values):
        self._sentinel = Node(None)
        self._sentinel.left = self._sentinel.right = self._sentinel
        self._where = {}
        self._sentinel.left = self._build(values, self._sentinel)

    def _build(self, values, parent):
        if not values:
            return self._sentinel
        s = self._sentinel
        nodes = [Node(values[0], parent, s, s)]
        i = 1
        for node in nodes:
            for side in ("left", "right"):
                if i < len(values) and values[i] is not None:
                    child = Node(values[i], node, s, s)
                    setattr(node, side, child)
                    nodes.append(child)
                i += 1
        for node in nodes:
            self._where[node.element] = node
        return nodes[0]

    def preorder(self):
        out, stack = [], [self._sentinel.left]
        while stack:
            node = stack.pop()
            if node is not self._sentinel:
                out.append(node.element)
                stack += [node.right, node.left]
        return out

    def root_value(self):
        return self._sentinel.left.element

    def delete(self, v):
        node = self._where[v]
        # your code

    def attach(self, v, left_values, right_values):
        node = self._where[v]
        # your code`}
`,
    sol: `${NODE}
${c`
class SentinelTree:
    def __init__(self, values):
        self._sentinel = Node(None)
        self._sentinel.left = self._sentinel.right = self._sentinel
        self._where = {}
        self._sentinel.left = self._build(values, self._sentinel)

    def _build(self, values, parent):
        if not values:
            return self._sentinel
        s = self._sentinel
        nodes = [Node(values[0], parent, s, s)]
        i = 1
        for node in nodes:
            for side in ("left", "right"):
                if i < len(values) and values[i] is not None:
                    child = Node(values[i], node, s, s)
                    setattr(node, side, child)
                    nodes.append(child)
                i += 1
        for node in nodes:
            self._where[node.element] = node
        return nodes[0]

    def preorder(self):
        out, stack = [], [self._sentinel.left]
        while stack:
            node = stack.pop()
            if node is not self._sentinel:
                out.append(node.element)
                stack += [node.right, node.left]
        return out

    def root_value(self):
        return self._sentinel.left.element

    def delete(self, v):
        node, s = self._where[v], self._sentinel
        if node.left is not s and node.right is not s:
            raise ValueError("two children")
        child = node.left if node.left is not s else node.right
        child.parent = node.parent                 # harmless if child is the sentinel
        if node.parent.left is node:               # also true for the root: no special case
            node.parent.left = child
        else:
            node.parent.right = child
        del self._where[v]

    def attach(self, v, left_values, right_values):
        node, s = self._where[v], self._sentinel
        if node.left is not s or node.right is not s:
            raise ValueError("not a leaf")
        node.left = self._build(left_values, node)
        node.right = self._build(right_values, node)`}`,
    ops: '[[([1, 2, 3, 4],), ("delete", 1), ("delete", 2), ("preorder",), ("attach", 3, [7, 8], []), ("preorder",), ("attach", 3, [9], [9]), ("delete", 4), ("delete", 1), ("root_value",), ("preorder",)], [([5],), ("delete", 5), ("root_value",), ("preorder",)]]',
    gen: '[([None if v is None else i for i, v in enumerate(rand_tree(R, R.randint(3, 8)))],), ("attach", R.randint(0, 5), [20, 21, 22], [23, None, 24]), ("preorder",)] + [R.choice([("delete", R.randint(0, 8)), ("delete", R.randint(20, 24)), ("root_value",), ("attach", R.randint(0, 8), [], [30 + i])]) for i in range(8)] + [("preorder",)]' }),
  cls({ name: 'PathTree', en: '**Positions that know their way.** The nodes store no parent link (saves memory). Instead a position is the way from the root, a string of `L` and `R`; the root is `""`. `PathTree(e)` has one node. `add(pos, side, e)` with side `"L"` or `"R"` returns the new position (`ValueError` if taken); `get(pos)` (`KeyError` if there is no such node); `parent(pos)` (None for the root); `sibling(pos)` (its position or None); `depth(pos)`; `common_ancestor(p, q)`: the lowest one, found from the strings alone.', hi: '**Apna raasta jaanne wali positions.** Nodes mein parent link nahi (memory bachti hai). Position root se raasta hai, `L` aur `R` ki string; root `""`. `PathTree(e)` mein ek node. `add(pos, side, e)`, side `"L"` ya `"R"`, nayi position deta hai (bhari ho to `ValueError`); `get(pos)` (node na ho to `KeyError`); `parent(pos)` (root ka None); `sibling(pos)` (position ya None); `depth(pos)`; `common_ancestor(p, q)`: sabse neeche wala, sirf strings se.',
    starter: c`class PathTree:
    def __init__(self, e):
        self._root = [e, None, None]      # [element, left, right]
`,
    sol: c`class PathTree:
    def __init__(self, e):
        self._root = [e, None, None]

    def _node(self, pos):
        """Walk down from the root. None if the way ends early."""
        node = self._root
        for step in pos:
            node = node and node[1 if step == "L" else 2]
        return node

    def get(self, pos):
        node = self._node(pos)
        if node is None:
            raise KeyError(pos)
        return node[0]

    def add(self, pos, side, e):
        self.get(pos)                       # the parent must exist
        node, slot = self._node(pos), 1 if side == "L" else 2
        if node[slot]:
            raise ValueError("child exists")
        node[slot] = [e, None, None]
        return pos + side

    def parent(self, pos):
        return pos[:-1] if pos else None

    def sibling(self, pos):
        if not pos:
            return None
        other = pos[:-1] + ("R" if pos[-1] == "L" else "L")
        return other if self._node(other) else None

    def depth(self, pos):
        return len(pos)

    def common_ancestor(self, p, q):
        k = 0
        while k < min(len(p), len(q)) and p[k] == q[k]:
            k += 1
        return p[:k]`,
    ops: '[[("a",), ("add", "", "L", "b"), ("add", "", "R", "c"), ("add", "L", "R", "d"), ("add", "L", "R", "x"), ("get", "LR"), ("get", "RR"), ("parent", "LR"), ("parent", ""), ("sibling", "R"), ("sibling", "LR"), ("depth", "LR"), ("common_ancestor", "LRLL", "LRR"), ("common_ancestor", "L", "LRR")]]',
    gen: '[("r",), ("add", "", "L", 1), ("add", "", "R", 2), ("add", "R", "L", 3)] + [R.choice([("add", R.choice(["", "L", "R", "RL", "LR"]), R.choice("LR"), i), ("get", rand_str(R, R.randint(0, 3), "LR")), ("sibling", rand_str(R, R.randint(0, 3), "LR")), ("parent", rand_str(R, R.randint(0, 3), "LR")), ("common_ancestor", rand_str(R, R.randint(0, 5), "LR"), rand_str(R, R.randint(0, 5), "LR")), ("depth", rand_str(R, R.randint(0, 5), "LR"))]) for i in range(16)]' }),

  h('Practice: general trees as binary trees', 'Practice: general trees binary trees ke roop mein'),
  fn({ en: 'A general tree comes as a nested list `[value, child, child, …]`. Return its binary form: **left** = first child, **right** = next sibling (as a TreeNode; the checker shows it in level order).', hi: 'General tree nested list `[value, child, child, …]` mein aata hai. Uska binary roop return karo: **left** = pehla child, **right** = agla sibling (TreeNode; checker level order dikhata hai).', sig: 'to_binary_tree(nested)', one: true, out: 'T',
    sol: c`def to_binary_tree(nested):
    def make(siblings, i):
        """Binary tree for siblings[i:] : the first one, with the rest on its right."""
        if i == len(siblings):
            return None
        value, *children = siblings[i]
        return TreeNode(value, make(children, 0), make(siblings, i + 1))
    return make([nested], 0)`, gen: NESTED, ex: ['to_binary_tree([\'e\', [\'f\'], [\'g\']]) == [\'e\', \'f\', None, None, \'g\']', 'to_binary_tree([\'b\', [\'a\']]) == [\'b\', \'a\']'] }),
  fn({ en: 'The way back: from the binary form (left = first child, right = next sibling) to the nested list.', hi: 'Wapsi: binary roop (left = pehla child, right = agla sibling) se nested list.', sig: 'from_binary_tree(root)', one: true, io: 'T',
    sol: c`def from_binary_tree(root):
    children, node = [], root.left
    while node:                              # follow the chain of siblings
        children.append(from_binary_tree(node))
        node = node.right
    return [root.val] + children`, gen: '(lambda t: t[:1] if len(t) < 2 or t[1] is None else [t[0], t[1], None] + t[3:])(R.choice([["a"], ["a", "b"], ["a", "b", None, "e", "c", None, None, None, "d"], ["a", "b", None, "c", "d", "e", "f"], ["r", "s", None, None, "t", None, "u"], ["r", "s", None, "t", None, "u", "v"]]))', n: 12, ex: ['from_binary_tree(["a", "b", None, "e", "c", None, None, None, "d"]) == ["a", ["b", ["e"]], ["c"], ["d"]]'] }),
  cls({ name: 'SiblingTree', en: '**A general tree class with only two links per node** (first child, next sibling) plus a parent link. Handles are numbers in the order of creation. `SiblingTree(e)` creates the root (handle 0). `add_child(p, e)` appends a last child and returns its handle; `children(p)` → list of handles; `num_children(p)`; `parent(p)` (None for the root); `element(p)`; `is_leaf(p)`; `depth(p)`; `height()`; `preorder()` → elements. No Python lists of children inside the nodes!', hi: '**General tree class, har node mein sirf do links** (pehla child, agla sibling) aur parent link. Handles banne ke kram mein numbers. `SiblingTree(e)` root banata hai (handle 0). `add_child(p, e)` aakhri child jodta hai aur handle deta hai; `children(p)` → handles ki list; `num_children(p)`; `parent(p)` (root ka None); `element(p)`; `is_leaf(p)`; `depth(p)`; `height()`; `preorder()` → elements. Nodes ke andar children ki Python list nahi!',
    starter: c`class SiblingTree:
    def __init__(self, e):
        # one row per node: [element, parent, first child, next sibling]
        self._rows = [[e, None, None, None]]
`,
    sol: c`class SiblingTree:
    def __init__(self, e):
        self._rows = [[e, None, None, None]]

    def children(self, p):
        out, k = [], self._rows[p][2]
        while k is not None:
            out.append(k)
            k = self._rows[k][3]
        return out

    def add_child(self, p, e):
        kids, new = self.children(p), len(self._rows)
        self._rows.append([e, p, None, None])
        if kids:
            self._rows[kids[-1]][3] = new
        else:
            self._rows[p][2] = new
        return new

    def num_children(self, p):
        return len(self.children(p))

    def parent(self, p):
        return self._rows[p][1]

    def element(self, p):
        return self._rows[p][0]

    def is_leaf(self, p):
        return self._rows[p][2] is None

    def depth(self, p):
        return 0 if p == 0 else 1 + self.depth(self.parent(p))

    def height(self, p=0):
        return max((1 + self.height(k) for k in self.children(p)), default=0)

    def preorder(self, p=0):
        out = [self.element(p)]
        for k in self.children(p):
            out += self.preorder(k)
        return out`,
    ops: '[[("a",), ("add_child", 0, "b"), ("add_child", 0, "c"), ("add_child", 1, "d"), ("add_child", 0, "e"), ("children", 0), ("num_children", 1), ("parent", 3), ("parent", 0), ("is_leaf", 2), ("depth", 3), ("height",), ("preorder",)]]',
    gen: '[("r",)] + [("add_child", R.randint(0, i), chr(97 + i)) for i in range(R.randint(1, 9))] + [("children", 0), ("children", 1), ("depth", 1), ("parent", 1), ("is_leaf", 1), ("element", 1), ("num_children", 0), ("height",), ("preorder",)]' }),
  prog({ en: '**Postorder from two traversals.** The first line is the preorder, the second the inorder of a tree whose nodes are different capital letters. Print the postorder.', hi: '**Do traversals se postorder.** Pehli line preorder, doosri inorder; nodes alag capital letters hain. Postorder print karo.',
    sol: c`preorder, inorder = input().strip(), input().strip()

def post(pre, ino):
    if not pre:
        return ""
    k = ino.index(pre[0])
    return post(pre[1:k + 1], ino[:k]) + post(pre[k + 1:], ino[k + 1:]) + pre[0]

print(post(preorder, inorder))`, inputs: ['ABDECF\nDBEAFC', 'X\nX'], gen: `(lambda t: "".join(chr(64 + v) for v in t[0]) + "\\n" + "".join(chr(64 + v) for v in t[1]))((lambda f: (lambda n: f(f, list(range(1, n + 1))))(R.randint(1, 9)))(lambda f, v: ([], []) if not v else (lambda k: (lambda a, b: ([v[k]] + a[0] + b[0], a[1] + [v[k]] + b[1]))(f(f, v[:k]), f(f, v[k + 1:])))(R.randrange(len(v)))))` }),
);
