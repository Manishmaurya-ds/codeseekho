// DSA › Trees › 1. Trees from zero: words, representations, depth, height, traversing general trees. Original lesson for CodeSeekho.
import { c, p, h, tip, warn, ex, quiz, mcq, out, fn, cls, prog, lesson } from '../kit.js';

const withRun = (stub, sol, runner) => ({
  starter: `${stub.trim()}\n\n\n# test helper: leave this part as it is\n${runner.trim()}\n`,
  sol: `${sol.trim()}\n\n\n${runner.trim()}`,
});
// Random general tree written as [value, [child trees...]]
const GEN = '(lambda f: f(f, 3))(lambda f, d: [R.randint(1, 9), [f(f, d - 1) for _ in range(R.choice([0, 1, 2, 3]) if d else 0)]])';
// Random parent list: parents[0] = -1, every other parent has a smaller index
const PAR = '(lambda n: [-1] + [R.randrange(i) for i in range(1, n)])(R.randint(1, 10))';

export default lesson('trees', 'Trees from zero: roots, children, depth and height', 'Trees zero se: root, children, depth aur height',
  p(`Everything so far was a **line**: list, stack, queue. But many things aren't a line. A family has grandparents, parents and children. A computer has folders inside folders. A company has a boss, managers, and their teams. A web page has a body, with sections, with paragraphs. This shape is called a **tree**.

A computer-science tree grows **upside down**: the root is at the top, the leaves at the bottom.

**The words** (learn them once, you'll use them forever). Take this company:

- Meera (boss)
- under Meera: Arjun, Bina
- under Arjun: Chetan, Divya
- under Bina: nobody

| Word | Meaning | Example |
|---|---|---|
| node | one item of the tree | Arjun |
| root | the only node without a parent | Meera |
| parent / child | directly above / directly below | Meera is Arjun's parent |
| siblings | children of the same parent | Arjun and Bina |
| leaf (external node) | a node without children | Bina, Chetan, Divya |
| internal node | a node with at least one child | Meera, Arjun |
| ancestor / descendant | anywhere above / below on the way | Meera is an ancestor of Divya |
| subtree | a node with everything below it | Arjun, Chetan, Divya |
| edge | the line between parent and child | Meera–Arjun |
| depth of a node | steps from the root down to it | Divya: 2, Meera: 0 |
| height of the tree | the largest depth | 2 |

Two facts that are always true: a tree with n nodes has exactly **n − 1 edges** (every node except the root has one line to its parent), and there is exactly **one way** between any two nodes.`,
    `Ab tak sab kuch ek **line** tha: list, stack, queue. Lekin bahut cheezein line nahi hoti. Family mein grandparents, parents aur children hote hain. Computer mein folders ke andar folders. Company mein boss, managers aur unki teams. Web page mein body, usme sections, unme paragraphs. Is shape ko **tree** kehte hain.

Computer-science ka tree **ulta** ugta hai: root upar, leaves neeche.

**Shabd** (ek baar seekho, hamesha kaam aayenge). Ye company lo:

- Meera (boss)
- Meera ke neeche: Arjun, Bina
- Arjun ke neeche: Chetan, Divya
- Bina ke neeche: koi nahi

| Shabd | Matlab | Example |
|---|---|---|
| node | tree ka ek item | Arjun |
| root | akela node jiska parent nahi | Meera |
| parent / child | theek upar / theek neeche | Meera, Arjun ki parent hai |
| siblings | ek hi parent ke children | Arjun aur Bina |
| leaf (external node) | jiske children nahi | Bina, Chetan, Divya |
| internal node | jiska kam se kam ek child ho | Meera, Arjun |
| ancestor / descendant | raaste mein kahin bhi upar / neeche | Meera, Divya ki ancestor hai |
| subtree | node aur uske neeche ka sab | Arjun, Chetan, Divya |
| edge | parent aur child ke beech ki line | Meera–Arjun |
| node ki depth | root se us tak kitne kadam | Divya: 2, Meera: 0 |
| tree ki height | sabse badi depth | 2 |

Do baatein hamesha sach: n nodes wale tree mein bilkul **n − 1 edges** hote hain (root ke alawa har node ki apne parent tak ek line), aur kinhi do nodes ke beech bilkul **ek raasta** hota hai.`),

  h('Three ways to store a tree', 'Tree store karne ke teen tareeke'),
  ex('Nodes with a list of children', 'Children ki list wale nodes', c`class TreeNode:
    def __init__(self, value):
        self.value = value
        self.children = []            # any number of children, in order

    def add(self, value):
        child = TreeNode(value)
        self.children.append(child)
        return child

boss = TreeNode("Meera")
arjun = boss.add("Arjun")
bina = boss.add("Bina")
arjun.add("Chetan")
arjun.add("Divya")

def show(node, depth=0):
    print("    " * depth + node.value)
    for child in node.children:
        show(child, depth + 1)        # the same job for every smaller tree

show(boss)`,
    `- Each node knows its children. There is no big "tree object" that knows everything; the root is the entrance.
- \`show\` prints a node and then asks every child to show itself, one step further in. This is **recursion on a tree**: a tree is a root plus smaller trees.
- There is no visible base case: for a leaf the loop simply has nothing to do.`,
    `- Har node apne children jaanta hai. Koi bada "tree object" nahi jo sab jaanta ho; root hi darwaza hai.
- \`show\` node print karta hai aur phir har child se khud ko dikhane kehta hai, ek kadam aur andar. Yahi **tree par recursion** hai: tree matlab ek root aur chhote trees.
- Base case dikhta nahi: leaf ke liye loop ke paas kuch karne ko hota hi nahi.`),
  p(`**The other two ways**

- **Parent list.** Number the nodes 0..n−1 and store only each node's parent: \`[-1, 0, 0, 1, 1]\` means 0 is the root (−1 = no parent), 1 and 2 hang under 0, 3 and 4 under 1. Very compact, and perfect for walking **up**. To walk down, first build lists of children.
- **Nested lists.** \`["Meera", [["Arjun", [["Chetan", []], ["Divya", []]]], ["Bina", []]]]\`: each tree is a pair \`[value, list of child trees]\`. Easy to write in tests, so many exercises below use it.`,
    `**Baaki do tareeke**

- **Parent list.** Nodes ko 0..n−1 number do aur sirf har node ka parent rakho: \`[-1, 0, 0, 1, 1]\` matlab 0 root hai (−1 = parent nahi), 1 aur 2, 0 ke neeche, 3 aur 4, 1 ke neeche. Bahut compact, aur **upar** chalne ke liye perfect. Neeche chalna ho to pehle children ki lists banao.
- **Nested lists.** \`["Meera", [["Arjun", [["Chetan", []], ["Divya", []]]], ["Bina", []]]]\`: har tree ek jodi \`[value, child trees ki list]\` hai. Tests mein likhna aasaan, isliye neeche kai exercises ise use karte hain.`),

  h('Depth and height', 'Depth aur height'),
  ex('Going up for depth, going down for height', 'Depth ke liye upar, height ke liye neeche', c`parent = [-1, 0, 0, 1, 1, 3]            # 5 hangs under 3, 3 under 1, 1 under 0

def depth(v):
    steps = 0
    while parent[v] != -1:              # climb until the root
        v = parent[v]
        steps += 1
    return steps

children = [[] for _ in parent]
for v, p in enumerate(parent):
    if p != -1:
        children[p].append(v)

def height(v):
    if not children[v]:
        return 0                        # a leaf
    return 1 + max(height(ch) for ch in children[v])

print([depth(v) for v in range(6)], [height(v) for v in range(6)])`,
    `- **Depth** looks upwards: count the steps to the root. The cost is the depth itself, at worst O(n) for a tree that is one long chain.
- **Height** looks downwards: a leaf has height 0; any other node has 1 + the largest height among its children. Every node is visited once: O(n) for the whole tree.
- A tempting but slow way is "height = maximum of depth(v) over all leaves": in a bad tree that climbs the same long way again and again, O(n²).`,
    `- **Depth** upar dekhti hai: root tak kadam gino. Keemat khud depth jitni, sabse bure (ek lambi chain) mein O(n).
- **Height** neeche dekhti hai: leaf ki height 0; baaki node ki 1 + uske children mein sabse badi height. Har node ek baar: poore tree ke liye O(n).
- Lubhaavna par dheema tareeka hai "height = saari leaves ki depth ka maximum": bure tree mein wo same lamba raasta baar-baar chadhta hai, O(n²).`),

  h('Visiting every node: preorder, postorder, level by level', 'Har node par jaana: preorder, postorder, level by level'),
  p(`A **traversal** visits every node once. Three orders matter most:

- **Preorder**: first the node, then its children's trees. Use it when a parent must come before its children: printing a table of contents, copying a tree.
- **Postorder**: first the children's trees, then the node. Use it when a parent needs the answers of its children: the size of a folder is the sum of what is inside.
- **Breadth-first** (level by level): the root, then all nodes at depth 1, then depth 2… It needs a **queue**: take a node from the front, add its children at the back.

All three are O(n).`,
    `**Traversal** har node par ek baar jaata hai. Teen kram sabse zaroori hain:

- **Preorder**: pehle node, phir uske children ke trees. Jab parent ko children se pehle aana ho: table of contents print karna, tree copy karna.
- **Postorder**: pehle children ke trees, phir node. Jab parent ko children ke jawab chahiye: folder ka size andar ki cheezon ka jod hai.
- **Breadth-first** (level by level): root, phir depth 1 ke saare nodes, phir depth 2… Iske liye **queue** chahiye: aage se node lo, uske children peeche jodo.

Teeno O(n) hain.`),
  ex('All three on one tree', 'Teeno ek hi tree par', c`from collections import deque

tree = ["A", [["B", [["E", []], ["F", []]]], ["C", []], ["D", [["G", []]]]]]

def preorder(t):
    yield t[0]
    for child in t[1]:
        yield from preorder(child)

def postorder(t):
    for child in t[1]:
        yield from postorder(child)
    yield t[0]

def levels(t):
    q, out = deque([t]), []
    while q:
        node = q.popleft()
        out.append(node[0])
        q.extend(node[1])               # all children join the back of the queue
    return out

print("preorder :", *preorder(tree))
print("postorder:", *postorder(tree))
print("levels   :", *levels(tree))`,
    `- The only difference between pre and post is **where** \`yield t[0]\` stands: before or after the loop.
- \`yield from\` passes on everything the smaller generator produces.
- In \`levels\` the queue after A holds B C D; after B it holds C D E F: children always wait behind everybody from their parent's level.`,
    `- Pre aur post mein farak sirf itna hai ki \`yield t[0]\` **kahan** hai: loop se pehle ya baad.
- \`yield from\` chhote generator ki har cheez aage bhej deta hai.
- \`levels\` mein A ke baad queue mein B C D; B ke baad C D E F: children hamesha apne parent ke level ke sab logon ke peeche rukte hain.`),
  tip(`Almost every tree function answers one question: "If all my children give me their answers, how do I make mine?" Write that sentence first, then the code.`,
    `Lagbhag har tree function ek sawaal ka jawab hai: "Agar mere saare children apne jawab de den, to main apna kaise banaun?" Pehle ye vaakya likho, phir code.`),
  warn(`Python stops at a recursion depth of about 1000. A tree that is one long chain of 10,000 nodes breaks a recursive solution. Then use an explicit stack, or process a parent list from the end to the beginning.`,
    `Python lagbhag 1000 ki recursion depth par ruk jaata hai. 10,000 nodes ki ek lambi chain wala tree recursive solution tod deta hai. Tab explicit stack use karo, ya parent list ko ant se shuru tak process karo.`),

  quiz(
    mcq('A tree has 50 nodes. How many edges?', 'Tree mein 50 nodes. Kitne edges?', ['49', '50', '25', '100'], 0, 'Every node except the root has exactly one edge to its parent.', 'Root ke alawa har node ka parent tak bilkul ek edge.'),
    mcq('Root R has children X, Y. X has children P, Q, S. Q has child T. Which are the internal nodes?', 'Root R ke children X, Y. X ke children P, Q, S. Q ka child T. Internal nodes kaun hain?', ['R, X, Q', 'R only', 'X, Y, Q', 'P, S, T, Y'], 0, 'They have at least one child.', 'Inka kam se kam ek child hai.'),
    mcq('Same tree: depth of T and height of the tree?', 'Wahi tree: T ki depth aur tree ki height?', ['3 and 3', '2 and 3', '3 and 4', '4 and 3'], 0, 'R–X–Q–T is three steps, and nothing is deeper.', 'R–X–Q–T teen kadam hai, aur isse gehra kuch nahi.'),
    mcq('Which tree with n nodes is the worst for a depth function that climbs to the root?', 'Root tak chadhne wale depth function ke liye n nodes ka sabse bura tree?', [['One long chain', 'Ek lambi chain'], ['A root with n − 1 children', 'n − 1 children wala root'], ['Any tree with two levels', 'Do levels wala koi bhi tree']], 0, 'The last node has depth n − 1.', 'Aakhri node ki depth n − 1 hai.'),
    mcq('Every internal node has exactly 3 children, and there are k internal nodes. How many leaves?', 'Har internal node ke bilkul 3 children hain, aur k internal nodes. Kitni leaves?', ['2k + 1', '3k', 'k + 2', '3k − 1'], 0, 'All nodes: 3k children plus the root = 3k + 1. Subtract the k internal ones.', 'Kul nodes: 3k children aur root = 3k + 1. k internal ghatao.'),
    mcq('Can preorder and postorder of a tree with at least two nodes be the **same**?', 'Kya kam se kam do nodes wale tree ka preorder aur postorder **same** ho sakta hai?', [['No: preorder starts with the root, postorder ends with it', 'Nahi: preorder root se shuru, postorder root par khatam'], ['Yes, for a chain', 'Haan, chain ke liye'], ['Yes, always', 'Haan, hamesha']], 0, 'But for a chain, postorder is exactly the reverse of preorder.', 'Lekin chain ke liye postorder bilkul preorder ka ulta hai.'),
    mcq('Which traversal fits "delete a folder: first everything inside, then the folder"?', '"Folder delete karo: pehle andar ka sab, phir folder" ke liye kaunsa traversal?', ['postorder', 'preorder', 'breadth-first'], 0, 'Children before the parent.', 'Children parent se pehle.'),
    out('from collections import deque\nq = deque([1])\nkids = {1: [2, 3], 2: [4], 3: [5, 6]}\nsizes = []\nwhile q:\n    sizes.append(len(q))\n    q.extend(kids.get(q.popleft(), []))\nprint(sizes)', '[1, 2, 2, 3, 2, 1]', 'The queue before each step: 1 | 2 3 | 3 4 | 4 5 6 | 5 6 | 6.', 'Har kadam se pehle queue: 1 | 2 3 | 3 4 | 4 5 6 | 5 6 | 6.'),
  ),

  h('Practice: parent lists', 'Practice: parent lists'),
  fn({ en: 'A tree is given as a parent list (−1 marks the root). Return `(root, sorted list of leaves)`.', hi: 'Tree parent list mein hai (−1 root). `(root, leaves ki sorted list)` return karo.', sig: 'root_and_leaves(parent)', one: true,
    sol: c`def root_and_leaves(parent):
    has_child = set(parent)
    leaves = [v for v in range(len(parent)) if v not in has_child]
    return parent.index(-1), leaves`, gen: PAR, ex: ['root_and_leaves([-1, 0, 0, 1, 1]) == (0, [2, 3, 4])', 'root_and_leaves([-1]) == (0, [0])'] }),
  fn({ en: 'Answer a question about node v of a parent list: return a dict with its `"siblings"` (sorted, without v), `"ancestors"` (from its parent up to the root) and `"descendants"` (sorted, without v).', hi: 'Parent list ke node v ke baare mein: dict return karo jisme uske `"siblings"` (sorted, v ke bina), `"ancestors"` (parent se root tak) aur `"descendants"` (sorted, v ke bina) hon.', sig: 'relatives(parent, v)',
    sol: c`def relatives(parent, v):
    def ups(x):
        out = []
        while parent[x] != -1:
            x = parent[x]
            out.append(x)
        return out

    n = len(parent)
    siblings = [x for x in range(n) if x != v and parent[x] == parent[v] and parent[v] != -1]
    return {"siblings": siblings, "ancestors": ups(v),
            "descendants": [x for x in range(n) if v in ups(x)]}`, gen: `(lambda p: (p, R.randrange(len(p))))(${PAR})`, ex: ['relatives([-1, 0, 0, 1, 1], 1) == {"siblings": [2], "ancestors": [0], "descendants": [3, 4]}'] }),
  fn({ en: 'Return the depth of **every** node of a parent list in O(n) total. The nodes may be in any order (a parent can have a larger index than its child), so remember depths you already know.', hi: 'Parent list ke **har** node ki depth kul O(n) mein return karo. Nodes kisi bhi kram mein ho sakte hain (parent ka index child se bada ho sakta hai), isliye pata depths yaad rakho.', sig: 'all_depths(parent)', one: true, big: '[-1] + list(range(0, 99999))', limit: 3,
    sol: c`def all_depths(parent):
    depth = [None] * len(parent)
    for v in range(len(parent)):
        path = []
        while v != -1 and depth[v] is None:
            path.append(v)                       # climb until something known (or above the root)
            v = parent[v]
        d = -1 if v == -1 else depth[v]
        for u in reversed(path):                 # come back down
            d += 1
            depth[u] = d
    return depth`, ref: c`def all_depths(parent):
    def d(v):
        k = 0
        while parent[v] != -1:
            v = parent[v]
            k += 1
        return k
    return [d(v) for v in range(len(parent))]`, gen: '(lambda p, s: [(-1 if p[s[i]] == -1 else s.index(p[s[i]])) for i in range(len(p))])(*(lambda n: ([-1] + [R.randrange(i) for i in range(1, n)], R.sample(range(n), n)))(R.randint(1, 10)))', ex: ['all_depths([-1, 0, 0, 1, 1]) == [0, 1, 1, 2, 2]', 'all_depths([2, 0, -1]) == [1, 2, 0]'] }),
  fn({ en: 'Return the height of **every** node (0 for a leaf). Here every parent has a **smaller** index than its children, so one loop from the last node to the first is enough.', hi: '**Har** node ki height (leaf ki 0) return karo. Yahan har parent ka index apne children se **chhota** hai, isliye aakhri node se pehle tak ek loop kaafi hai.', sig: 'all_heights(parent)', one: true,
    sol: c`def all_heights(parent):
    height = [0] * len(parent)
    for v in range(len(parent) - 1, 0, -1):       # children are finished before their parent
        p = parent[v]
        height[p] = max(height[p], height[v] + 1)
    return height`, ref: c`def all_heights(parent):
    def h(v):
        return max((1 + h(u) for u in range(len(parent)) if parent[u] == v), default=0)
    return [h(v) for v in range(len(parent))]`, gen: PAR, ex: ['all_heights([-1, 0, 0, 1, 1, 3]) == [3, 2, 0, 1, 0, 0]'] }),
  fn({ en: 'Return the **path length** of the tree: the sum of the depths of all nodes, in O(n) (parents have smaller indexes).', hi: 'Tree ki **path length** return karo: saare nodes ki depths ka jod, O(n) mein (parents ke index chhote hain).', sig: 'path_length(parent)', one: true,
    sol: c`def path_length(parent):
    depth, total = [0] * len(parent), 0
    for v in range(1, len(parent)):
        depth[v] = depth[parent[v]] + 1
        total += depth[v]
    return total`, gen: PAR, ex: ['path_length([-1, 0, 0, 1, 1]) == 6', 'path_length([-1]) == 0'] }),
  fn({ en: 'Company tree as a list `manager` (−1 for the head). Employee i needs inform_time[i] minutes to tell all direct reports. Return the minutes until everyone knows: the longest way from the head down.', hi: 'Company tree list `manager` mein (head ke liye −1). Employee i ko apne seedhe logon ko bataane mein inform_time[i] minute lagte hain. Sabko pata chalne tak ke minutes return karo: head se neeche ka sabse lamba raasta.', sig: 'num_of_minutes(n, head_id, manager, inform_time)',
    sol: c`def num_of_minutes(n, head_id, manager, inform_time):
    reports = [[] for _ in range(n)]
    for v, m in enumerate(manager):
        if m != -1:
            reports[m].append(v)
    longest, stack = 0, [(head_id, 0)]
    while stack:
        v, t = stack.pop()
        longest = max(longest, t)
        for r in reports[v]:
            stack.append((r, t + inform_time[v]))
    return longest`, gen: `(lambda p: (len(p), 0, p, [R.randint(1, 9) if v in p else 0 for v in range(len(p))]))(${PAR})`, ex: ['num_of_minutes(6, 0, [-1, 0, 0, 0, 2, 0], [8, 0, 1, 0, 0, 0]) == 9', 'num_of_minutes(3, 0, [-1, 0, 0], [6, 0, 0]) == 6'] }),
  fn({ en: 'Process pid[i] has parent ppid[i] (0 for the root). Killing a process kills everything below it. Return all killed ids for `kill`, in any order. Build a dict parent → children first.', hi: 'Process pid[i] ka parent ppid[i] hai (root ke liye 0). Process ko kill karne par uske neeche ka sab kill hota hai. `kill` ke liye saare killed ids, kisi bhi kram mein. Pehle parent → children dict banao.', sig: 'kill_process(pid, ppid, kill)', mode: 'sorted',
    sol: c`from collections import defaultdict

def kill_process(pid, ppid, kill):
    children = defaultdict(list)
    for v, p in zip(pid, ppid):
        children[p].append(v)
    killed, stack = [], [kill]
    while stack:
        v = stack.pop()
        killed.append(v)
        stack.extend(children[v])
    return killed`, gen: `(lambda p, ids: (ids, [0 if q == -1 else ids[q] for q in p], R.choice(ids)))(*(lambda p: (p, R.sample(range(1, 40), len(p))))(${PAR}))`, cases: '[([19, 2, 23, 31, 18], [0, 19, 2, 2, 19], 18), ([2, 21], [0, 2], 2)]' }),
  fn({ en: 'Binary tree as a parent list. Removing a node splits the rest into parts: its subtrees and everything above. The score is the product of the sizes of the non-empty parts. Return how many nodes have the highest score.', hi: 'Binary tree parent list mein. Node hataane se baaki hisson mein tootta hai: uske subtrees aur upar ka sab. Score = non-empty hisson ke sizes ka product. Kitne nodes ka score sabse zyada hai, return karo.', sig: 'count_highest_score(parents)', one: true,
    sol: c`def count_highest_score(parents):
    n = len(parents)
    children = [[] for _ in range(n)]
    for v in range(1, n):
        children[parents[v]].append(v)
    order = [0]
    for v in order:                      # parents before children (the list grows while we read it)
        order.extend(children[v])
    size, best, count = [1] * n, 0, 0
    for v in reversed(order):            # children before parents
        score = 1
        for ch in children[v]:
            size[v] += size[ch]
            score *= size[ch]
        score *= max(1, n - size[v])
        if score > best:
            best, count = score, 1
        elif score == best:
            count += 1
    return count`, ref: c`def count_highest_score(parents):
    n = len(parents)
    def score(gone):
        left, total = {v for v in range(n) if v != gone}, 1
        while left:
            part, grew = {left.pop()}, True
            while grew:
                more = {v for v in left if parents[v] in part or any(parents[u] == v for u in part)}
                grew = bool(more)
                part |= more
                left -= more
            total *= len(part)
        return total
    s = [score(v) for v in range(n)]
    return s.count(max(s))`, gen: '(lambda n: (lambda free, out: [out.append(free.pop(R.randrange(len(free)))) or free.extend([i, i]) for i in range(1, n)] and out or out)([0, 0], [-1]))(R.randint(2, 9))', cases: '[[-1, 2, 0, 2, 0], [-1, 2, 0]]', ex: ['count_highest_score([-1, 0, 1, 0, 3, 2, 4, 1, 4]) == 1', 'count_highest_score([-1, 0, 1, 2, 3, 4, 0, 6]) == 2'] }),

  h('Practice: trees as nested lists', 'Practice: nested lists wale trees'),
  fn({ en: 'A tree is `[value, [child trees…]]`. Return `(number of nodes, number of leaves, height)`.', hi: 'Tree `[value, [child trees…]]` hai. `(nodes ki ginti, leaves ki ginti, height)` return karo.', sig: 'tree_facts(tree)', one: true,
    sol: c`def tree_facts(tree):
    if not tree[1]:
        return 1, 1, 0
    facts = [tree_facts(child) for child in tree[1]]
    return (1 + sum(f[0] for f in facts), sum(f[1] for f in facts), 1 + max(f[2] for f in facts))`, gen: GEN, ex: ['tree_facts([5, [[1, []], [2, [[3, []]]]]]) == (4, 2, 2)', 'tree_facts([7, []]) == (1, 1, 0)'] }),
  fn({ en: 'For every node, in **preorder**, return the pair `(value, height of its subtree)`. O(n): compute the heights once, on the way back up.', hi: 'Har node ke liye **preorder** mein jodi `(value, uske subtree ki height)` return karo. O(n): heights ek hi baar, wapas aate hue nikaalo.', sig: 'values_with_heights(tree)', one: true,
    sol: c`def values_with_heights(tree):
    out = []

    def visit(t):
        place = len(out)
        out.append(None)                        # keep the preorder place free
        height = max((visit(ch) + 1 for ch in t[1]), default=0)
        out[place] = (t[0], height)
        return height

    visit(tree)
    return out`, gen: GEN, ex: ['values_with_heights([5, [[1, []], [2, [[3, []]]]]]) == [(5, 2), (1, 0), (2, 1), (3, 0)]'] }),
  fn({ en: 'Return the preorder list of values of `[value, [children]]` **without recursion**: use a stack and push the children in reverse order.', hi: '`[value, [children]]` ki preorder list **recursion ke bina** return karo: stack use karo aur children ulte kram mein push karo.', sig: 'preorder_list(tree)', one: true,
    sol: c`def preorder_list(tree):
    out, stack = [], [tree]
    while stack:
        value, children = stack.pop()
        out.append(value)
        stack.extend(reversed(children))      # the first child ends on top
    return out`, ref: c`def preorder_list(tree):
    return [tree[0]] + [v for ch in tree[1] for v in preorder_list(ch)]`, gen: GEN, ex: ['preorder_list([9, [[8, []], [9, []], [9, []]]]) == [9, 8, 9, 9]', 'preorder_list([2, [[5, [[6, []]]]]]) == [2, 5, 6]'] }),
  fn({ en: 'Return the postorder list without recursion. Trick: "node, then children from right to left" is the postorder read backwards.', hi: 'Postorder list recursion ke bina return karo. Trick: "node, phir children right se left" postorder ka ulta hai.', sig: 'postorder_list(tree)', one: true,
    sol: c`def postorder_list(tree):
    out, stack = [], [tree]
    while stack:
        value, children = stack.pop()
        out.append(value)
        stack.extend(children)                # the last child is visited first
    return out[::-1]`, ref: c`def postorder_list(tree):
    return [v for ch in tree[1] for v in postorder_list(ch)] + [tree[0]]`, gen: GEN, ex: ['postorder_list([8, [[4, []], [4, []], [2, []]]]) == [4, 4, 2, 8]', 'postorder_list([9, [[6, [[9, []]]]]]) == [9, 6, 9]'] }),
  fn({ en: 'Return the values level by level, as a list of lists. Use a deque and `extend` to add all children of a node at once.', hi: 'Values level by level, lists ki list mein return karo. Deque aur `extend` use karo taaki node ke saare children ek saath judein.', sig: 'level_lists(tree)', one: true,
    sol: c`from collections import deque

def level_lists(tree):
    out, q = [], deque([tree])
    while q:
        level = []
        for _ in range(len(q)):               # exactly the nodes of this level
            value, children = q.popleft()
            level.append(value)
            q.extend(children)
        out.append(level)
    return out`, gen: GEN, ex: ['level_lists([1, [[9, [[4, []]]], [4, []]]]) == [[1], [9, 4], [4]]', 'level_lists([6, [[4, []]]]) == [[6], [4]]'] }),
  fn({ en: 'Return the text form of a tree: a leaf is just its value; any other node is its value followed by its children in brackets, e.g. `"1(3(5, 6), 2, 4)"`. O(n) with a list of pieces.', hi: 'Tree ka text roop return karo: leaf bas uski value; baaki node uski value aur phir brackets mein children, jaise `"1(3(5, 6), 2, 4)"`. Tukdon ki list se O(n).', sig: 'to_text(tree)', one: true,
    sol: c`def to_text(tree):
    value, children = tree
    if not children:
        return str(value)
    return f"{value}(" + ", ".join(to_text(ch) for ch in children) + ")"`, gen: GEN, ex: ['to_text([1, [[3, [[5, []], [6, []]]], [2, []]]]) == "1(3(5, 6), 2)"', 'to_text([4, []]) == "4"'] }),
  fn({ en: 'Print-ready version with indentation: return a list of lines. A leaf gives its value; an internal node gives `value (`, then the lines of its children, then `)`. Each depth adds 2 spaces (the closing bracket is as far in as the children).', hi: 'Indentation wala roop: lines ki list return karo. Leaf apni value deti hai; internal node `value (`, phir children ki lines, phir `)`. Har depth 2 spaces jodti hai (closing bracket children jitna andar).', sig: 'indented(tree)', one: true,
    sol: c`def indented(tree, depth=0):
    space = "  " * depth
    value, children = tree
    if not children:
        return [f"{space}{value}"]
    lines = [f"{space}{value} ("]
    for ch in children:
        lines += indented(ch, depth + 1)
    lines.append(f"{space}  )")
    return lines`, gen: GEN, ex: ['indented([1, [[2, [[5, []]]], [3, []]]]) == ["1 (", "  2 (", "    5", "    )", "  3", "  )"]'] }),
  fn({ en: 'A table of contents: number the nodes like `1`, `1.1`, `1.2`, `1.2.1`. The root itself has no number and is not listed. Return lines such as `"1.2 Trees"` in preorder for a tree of titles.', hi: 'Table of contents: nodes ko `1`, `1.1`, `1.2`, `1.2.1` jaise number do. Root ka number nahi aur wo list mein nahi. Titles ke tree ke liye preorder mein `"1.2 Trees"` jaisi lines return karo.', sig: 'contents(tree)', one: true,
    sol: c`def contents(tree):
    lines = []

    def visit(t, number):
        for k, child in enumerate(t[1], 1):
            label = f"{number}.{k}" if number else str(k)
            lines.append(f"{label} {child[0]}")
            visit(child, label)

    visit(tree, "")
    return lines`, gen: GEN, ex: ['contents(["Book", [["Intro", []], ["Lists", [["Stacks", []], ["Queues", []]]]]]) == ["1 Intro", "2 Lists", "2.1 Stacks", "2.2 Queues"]'] }),
  fn({ en: 'Do two ordered trees have the same **shape** (values don\'t matter)? Same number of children everywhere, compared in order.', hi: 'Kya do ordered trees ka **shape** same hai (values maayne nahi rakhti)? Har jagah children ki ginti same, kram se compare.', sig: 'same_shape(a, b)',
    sol: c`def same_shape(a, b):
    return len(a[1]) == len(b[1]) and all(same_shape(x, y) for x, y in zip(a[1], b[1]))`, gen: `R.choice([(lambda t: (t, (lambda f: f(f, t))(lambda f, t: [0, [f(f, x) for x in t[1]]])))(${GEN}), (${GEN}, ${GEN})])`, ex: ['same_shape([1, [[2, []]]], [9, [[8, []]]]) is True', 'same_shape([1, [[2, []], [3, []]]], [1, [[2, [[3, []]]]]]) is False'] }),
  fn({ en: 'The **diameter** is the number of edges on the longest path between any two nodes. Return it. At every node add the two largest child heights + 1.', hi: '**Diameter** kinhi do nodes ke beech sabse lambe raaste ke edges ki ginti hai. Return karo. Har node par do sabse badi (child height + 1) jodo.', sig: 'diameter(tree)', one: true,
    sol: c`def diameter(tree):
    best = 0

    def down(t):                              # edges on the longest way down from t
        nonlocal best
        first = second = 0
        for ch in t[1]:
            d = down(ch) + 1
            if d > first:
                first, second = d, first
            elif d > second:
                second = d
        best = max(best, first + second)
        return first

    down(tree)
    return best`, ref: c`def diameter(tree):
    nodes, edges = [], []
    def number(t, up):
        me = len(nodes)
        nodes.append([])
        if up is not None:
            nodes[me].append(up)
            nodes[up].append(me)
        for ch in t[1]:
            number(ch, me)
    number(tree, None)
    def far(s):
        dist, todo = {s: 0}, [s]
        for v in todo:
            for u in nodes[v]:
                if u not in dist:
                    dist[u] = dist[v] + 1
                    todo.append(u)
        return max(dist.values())
    return max(far(s) for s in range(len(nodes)))`, gen: GEN, ex: ['diameter([2, [[1, [[4, []], [6, [[6, []], [5, []]]]]]]]) == 3', 'diameter([3, [[7, []], [7, []]]]) == 2'] }),
  fn({ en: 'Each employee is `[id, importance, [ids of direct reports]]`. Return the total importance of the given employee and everybody below.', hi: 'Har employee `[id, importance, [seedhe reports ke ids]]` hai. Diye employee aur uske neeche sabki kul importance return karo.', sig: 'get_importance(employees, id)',
    sol: c`def get_importance(employees, id):
    info = {e[0]: e for e in employees}

    def total(i):
        _, importance, reports = info[i]
        return importance + sum(total(r) for r in reports)
    return total(id)`, gen: `(lambda p: ([[i + 1, R.randint(-9, 9), [j + 1 for j in range(len(p)) if p[j] == i]] for i in range(len(p))], R.randint(1, len(p))))(${PAR})`, ex: ['get_importance([[1, -8, [2, 3]], [2, 6, []], [3, -4, []]], 2) == 6', 'get_importance([[1, 8, [2]], [2, 4, []]], 2) == 4'] }),
  fn({ en: '**Folder walk, two directions.** `walk(folder, path, topdown)` is a generator over a nested dict of folders (dict = folder, anything else = file). It yields `(path, [sub-folder names], [file names])` for every folder: with `topdown=True` the folder before its sub-folders (preorder), with `False` after them (postorder).', hi: '**Folder walk, do dishaayein.** `walk(folder, path, topdown)` folders ke nested dict (dict = folder, baaki = file) par generator hai. Har folder ke liye `(path, [sub-folder names], [file names])` yield karta hai: `topdown=True` par folder apne sub-folders se pehle (preorder), `False` par baad mein (postorder).', sig: 'run(folder, topdown)',
    ...withRun(c`def walk(folder, path, topdown=True):
    pass`, c`def walk(folder, path, topdown=True):
    dirs = [n for n, x in folder.items() if isinstance(x, dict)]
    here = (path, dirs, [n for n in folder if n not in dirs])
    if topdown:
        yield here
    for n in dirs:
        yield from walk(folder[n], path + "/" + n, topdown)
    if not topdown:
        yield here`, c`def run(folder, topdown):
    return list(walk(folder, "root", topdown) or [])`), gen: '((lambda f: f(f, 0))(lambda f, d: {k: (f(f, d + 1) if d < 3 and R.random() < 0.5 else 1) for k in R.sample(["a", "b", "docs", "img", "z"], R.randint(0, 3))}), R.random() < 0.5)', ex: ['run({"x": 1, "d": {"y": 2}}, True) == [("root", ["d"], ["x"]), ("root/d", [], ["y"])]', 'run({"d": {"y": 2}}, False) == [("root/d", [], ["y"]), ("root", ["d"], [])]'] }),

  h('Practice: a tree class and drawing', 'Practice: tree class aur drawing'),
  cls({ name: 'GeneralTree', en: 'Build a **general tree** with linked nodes; nodes are named by different strings. `GeneralTree(root)`. `add(parent, child)` adds child as the **last** child (`ValueError` if parent is unknown or child already exists). `parent(x)` (`None` for the root), `children(x)`, `depth(x)`, `height()`, `size()`. `remove(x)` removes the whole subtree of x and returns how many nodes disappeared (`ValueError` for the root). Unknown names raise `KeyError`.', hi: 'Linked nodes se **general tree** banao; nodes alag-alag strings se pehchaane jaate hain. `GeneralTree(root)`. `add(parent, child)` child ko **aakhri** child banata hai (parent anjaana ho ya child pehle se ho to `ValueError`). `parent(x)` (root ke liye `None`), `children(x)`, `depth(x)`, `height()`, `size()`. `remove(x)` x ka poora subtree hata kar kitne nodes gaye wo deta hai (root ke liye `ValueError`). Anjaane naam `KeyError`.',
    starter: c`class GeneralTree:
    def __init__(self, root):
        pass

    def add(self, parent, child):
        pass

    def parent(self, x):
        pass

    def children(self, x):
        pass

    def depth(self, x):
        pass

    def height(self):
        pass

    def size(self):
        pass

    def remove(self, x):
        pass
`,
    sol: c`class _Node:
    def __init__(self, name, parent):
        self.name, self.parent, self.children = name, parent, []


class GeneralTree:
    def __init__(self, root):
        self._root = _Node(root, None)
        self._nodes = {root: self._root}          # name -> node, for quick access

    def add(self, parent, child):
        if parent not in self._nodes or child in self._nodes:
            raise ValueError("bad names")
        up = self._nodes[parent]
        node = _Node(child, up)
        up.children.append(node)
        self._nodes[child] = node

    def parent(self, x):
        up = self._nodes[x].parent
        return up.name if up else None

    def children(self, x):
        return [ch.name for ch in self._nodes[x].children]

    def depth(self, x):
        node, d = self._nodes[x], 0
        while node.parent:
            node, d = node.parent, d + 1
        return d

    def height(self):
        def h(node):
            return max((1 + h(ch) for ch in node.children), default=0)
        return h(self._root)

    def size(self):
        return len(self._nodes)

    def remove(self, x):
        node = self._nodes[x]
        if node is self._root:
            raise ValueError("cannot remove the root")
        node.parent.children.remove(node)
        stack, gone = [node], 0
        while stack:
            v = stack.pop()
            del self._nodes[v.name]
            gone += 1
            stack.extend(v.children)
        return gone`,
    ops: '[[("Meera",), ("add", "Meera", "Arjun"), ("add", "Meera", "Bina"), ("add", "Arjun", "Chetan"), ("add", "Zoya", "Om"), ("add", "Bina", "Arjun"), ("children", "Meera"), ("depth", "Chetan"), ("height",), ("size",), ("parent", "Meera"), ("remove", "Arjun"), ("size",), ("depth", "Chetan"), ("remove", "Meera")]]',
    gen: '[("a",)] + [x for _ in range(16) for x in (R.choice([("add", R.choice("abcde"), R.choice("bcdefg")), ("add", R.choice("abc"), R.choice("bcdefg")), ("parent", R.choice("abcd")), ("children", R.choice("abc")), ("depth", R.choice("abcdef")), ("remove", R.choice("bcdef"))]), ("height",), ("size",))]' }),
  fn({ en: '**Change the root.** An undirected tree is given by its edges on nodes 0..n−1. Return its parent list when node r is the root (−1 for r). Imagine lifting the tree at r: everything else hangs down.', hi: '**Root badlo.** Undirected tree nodes 0..n−1 par edges se diya hai. Node r root ho to parent list return karo (r ke liye −1). Socho ki tree ko r se utha liya: baaki sab neeche latak jaata hai.', sig: 'hang_from(n, edges, r)',
    sol: c`def hang_from(n, edges, r):
    near = [[] for _ in range(n)]
    for a, b in edges:
        near[a].append(b)
        near[b].append(a)
    parent, order = [None] * n, [r]
    parent[r] = -1
    for v in order:
        for u in near[v]:
            if u != parent[v]:              # don't go back up
                parent[u] = v
                order.append(u)
    return parent`, gen: `(lambda p: (len(p), [[v, p[v]] if R.random() < 0.5 else [p[v], v] for v in range(1, len(p))], R.randrange(len(p))))(${PAR})`, ex: ['hang_from(5, [[0, 1], [0, 2], [1, 3], [1, 4]], 3) == [1, 3, 0, -1, 1]'] }),
  fn({ en: '**Coordinates for drawing.** Give every node of a nested-list tree a position: y = its depth; x = for a leaf the number of leaves before it (from left to right), for any other node the **middle** between the x of its first and last child. Return a list of `(value, x, y)` in preorder. This draws trees without crossing lines.', hi: '**Drawing ke liye coordinates.** Nested-list tree ke har node ko position do: y = uski depth; x = leaf ke liye usse pehle ki leaves ki ginti (left se right), baaki node ke liye apne pehle aur aakhri child ke x ka **beech**. Preorder mein `(value, x, y)` ki list return karo. Isse tree bina lines kaate banta hai.', sig: 'layout(tree)', one: true,
    sol: c`def layout(tree):
    out, leaves = [], 0

    def place(t, depth):
        nonlocal leaves
        spot = len(out)
        out.append(None)
        if not t[1]:
            x = leaves
            leaves += 1
        else:
            xs = [place(ch, depth + 1) for ch in t[1]]
            x = (xs[0] + xs[-1]) / 2
        out[spot] = (t[0], x, depth)
        return x

    place(tree, 0)
    return out`, gen: GEN, ex: ['layout([1, [[2, []], [3, [[4, []], [5, []]]]]]) == [(1, 0.75, 0), (2, 0, 1), (3, 1.5, 1), (4, 1, 2), (5, 2, 2)]'] }),
  prog({ en: '**Folder sizes.** Read n, then n lines `name parent size` (parent `-` for the root; parents come before children). Each folder also contains everything below it. Print for each folder, in input order, `name total`, where total is its own size plus the totals of its sub-folders.', hi: '**Folder sizes.** n padho, phir n lines `name parent size` (root ke liye parent `-`; parents children se pehle). Har folder mein uske neeche ka sab bhi hai. Har folder ke liye input kram mein `name total` print karo, total = apna size plus sub-folders ke totals.',
    sol: c`n = int(input())
names, parent, total = [], {}, {}
for _ in range(n):
    name, up, size = input().split()
    names.append(name)
    parent[name], total[name] = up, int(size)
for name in reversed(names):                # children first
    if parent[name] != "-":
        total[parent[name]] += total[name]
for name in names:
    print(name, total[name])`, inputs: ['5\nhome - 1\ndocs home 4\npics home 10\ntrip pics 100\nwork docs 6'], gen: `(lambda p: f"{len(p)}\\n" + "\\n".join(f"f{i} {'-' if q == -1 else 'f' + str(q)} {R.randint(0, 20)}" for i, q in enumerate(p)))(${PAR})` }),
);
