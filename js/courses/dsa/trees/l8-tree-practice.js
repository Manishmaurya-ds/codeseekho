// DSA › Trees › 8. Mixed practice. Original lesson for CodeSeekho.
import { c, p, h, tip, warn, ex, exIn, quiz, mcq, out, fn, cls, prog, lesson } from '../kit.js';

const PAR = '([-1] + [R.randint(0, i) for i in range(R.randint(1, 11))])';

export default lesson('tree-practice', 'Trees: mixed practice', 'Trees: mixed practice',
  p(`You now know the tools. In an exam or interview nobody tells you which one to take. Ask these questions, in this order:

| Question | Then |
|---|---|
| Is it about rows, "nearest", "leftmost", "level"? | breadth-first with a queue |
| Does a node need results from its children? | postorder: return a value (or a tuple) upwards |
| Does a node need information from above? | preorder: pass it down as a parameter |
| A path that may bend? | return the best arm, record the best bend outside |
| Many questions about the same tree? | prepare: parents, depths, entry times, sizes |
| The input is a list of parents or edges? | build child lists; walk with an own stack or in order of depth |

**What programs often get wrong**: the empty tree, a node with one child, negative values, equal values, and very deep trees (Python's recursion limit is 1000).`,
    `Ab tumhare paas auzaar hain. Exam ya interview mein koi nahi batata kaunsa lena hai. Ye sawaal, isi kram mein, poochho:

| Sawaal | To |
|---|---|
| Rows, "sabse paas", "sabse left", "level" ki baat hai? | queue ke saath breadth-first |
| Node ko children ke results chahiye? | postorder: value (ya tuple) upar return karo |
| Node ko upar se jaankari chahiye? | preorder: parameter bankar neeche bhejo |
| Path mud sakta hai? | sabse acchi baazu return, sabse accha mod bahar likho |
| Usi tree par bahut sawaal? | taiyaari: parents, depths, entry times, sizes |
| Input parents ya edges ki list hai? | child lists banao; apne stack se ya depth ke kram mein chalo |

**Programs aksar kahan galat hote hain**: khaali tree, ek child wala node, negative values, barabar values, aur bahut gehre trees (Python ki recursion limit 1000 hai).`),
  exIn('Worked example: a company as a tree', 'Solved example: company ek tree', '7\n1 1 2 3 3 3', c`import sys

def solve(data):
    n = int(data[0])
    boss = [0, 0] + list(map(int, data[1:n]))     # boss[v] for v = 2..n; person 1 is the head
    team = [[] for _ in range(n + 1)]
    for v in range(2, n + 1):
        team[boss[v]].append(v)

    order = [1]                                   # everybody after their boss
    for v in order:
        order += team[v]

    size = [1] * (n + 1)
    for v in reversed(order[1:]):                 # children before their boss
        size[boss[v]] += size[v]
    return [s - 1 for s in size[1:]]              # without the person

print(*solve(sys.stdin.read().split()))`,
    `- The input gives parents, not links. We build child lists first.
- \`order\` grows while we loop over it: a breadth-first order without a queue. In this order every boss stands before the team.
- Going through it backwards means "children first", which replaces the recursion. That works for 200,000 people in one long chain too, where recursion would crash.`,
    `- Input parents deta hai, links nahi. Pehle child lists banate hain.
- \`order\` loop ke dauraan hi badhta hai: bina queue ka breadth-first kram. Isme har boss apni team se pehle hai.
- Use ulta chalna matlab "children pehle", recursion ki jagah. Ye 2,00,000 logon ki ek lambi chain par bhi chalta hai, jahan recursion crash hota.`),
  tip(`Test every tree function with four small trees: empty, one node, a chain to the left, a chain to the right.`,
    `Har tree function ko chaar chhote trees se jaancho: khaali, ek node, left ki chain, right ki chain.`),
  warn(`For deep trees either write your own stack, or raise the limit with \`sys.setrecursionlimit\`. The second way can still crash Python if the depth is really large.`,
    `Gehre trees ke liye ya to apna stack likho, ya \`sys.setrecursionlimit\` se limit badhao. Depth sach mein badi ho to doosra tareeka phir bhi Python crash kar sakta hai.`),
  quiz(
    mcq('"For every node: is the sum of its children\'s subtrees equal?" Which traversal?', '"Har node ke liye: kya children ke subtrees ke jod barabar hain?" Kaunsa traversal?', ['Postorder', 'Preorder', 'Level order', 'Inorder'], 0, 'The node needs results from below.', 'Node ko neeche ke results chahiye.'),
    mcq('Which question is best answered with a queue?', 'Kaunsa sawaal queue se sabse accha hal hota hai?', [['The nearest leaf to the root', 'Root ke sabse paas ki leaf'], ['The sum of all values', 'Saari values ka jod'], ['Is the tree a mirror of another one?', 'Kya tree doosre ka mirror hai?'], ['The diameter', 'Diameter']], 0, 'Breadth-first finds it first and can stop there.', 'Breadth-first use sabse pehle paata hai aur wahin ruk sakta hai.'),
    mcq('A recursive function on a chain of 5000 nodes…', '5000 nodes ki chain par recursive function…', [['raises RecursionError with the default limit', 'default limit par RecursionError deta hai'], ['is only slow', 'sirf dheema hai'], ['works normally', 'normal chalta hai']], 0, 'The depth equals the height of the tree: 5000 > 1000.', 'Depth tree ki height ke barabar: 5000 > 1000.'),
    mcq('A node has 7 nodes in its left and 4 in its right subtree; the tree has 20 nodes. If the node is removed, into which parts does the tree fall?', 'Node ke left subtree mein 7, right mein 4 nodes; tree mein 20 nodes. Node hatao to tree kin hisson mein toot-ta hai?', ['7, 4 and 8', '7, 4 and 9', '11 and 9', '7 and 13'], 0, '20 − 1 − 7 − 4 = 8 nodes are left on the parent\'s side.', '20 − 1 − 7 − 4 = 8 nodes parent ki taraf bachte hain.'),
  ),

  h('Practice: interview problems', 'Practice: interview problems'),
  fn({ en: 'Return the boundary, anticlockwise: the root; the **left edge** from top to bottom (start at the left child, always go left, or right if there is no left; without the leaf); all **leaves** from left to right; the **right edge** from bottom to top (in the same way, mirrored). No node twice.', hi: 'Boundary, ghadi ki ulti disha mein: root; **left kinara** upar se neeche (left child se shuru, hamesha left, na ho to right; leaf ke bina); saari **leaves** left se right; **right kinara** neeche se upar (waise hi, ulta). Koi node do baar nahi.', sig: 'boundary(root)', one: true, io: 'T',
    sol: c`def boundary(root):
    def leaf(t):
        return t.left is None and t.right is None

    def edge(t, first, second):
        out = []
        while t and not leaf(t):
            out.append(t.val)
            t = getattr(t, first) or getattr(t, second)
        return out

    def leaves(t):
        if t is None:
            return []
        return [t.val] if leaf(t) else leaves(t.left) + leaves(t.right)

    if root is None:
        return []
    if leaf(root):
        return [root.val]
    return ([root.val] + edge(root.left, "left", "right") + leaves(root)
            + edge(root.right, "right", "left")[::-1])`, gen: '[None if v is None else i for i, v in enumerate(rand_tree(R, nmax=14))]', ex: ['boundary([0, 1, 2, 3, None, 5, 6, 7]) == [0, 1, 3, 7, 5, 6, 2]', 'boundary([0, None, 2, 3]) == [0, 3, 2]'] }),
  fn({ en: 'Again and again collect all leaves (from left to right) and remove them, until the tree is empty. Return the list of rounds. One pass: the round of a node is its height.', hi: 'Baar-baar saari leaves (left se right) jamaa karo aur hatao, jab tak tree khaali na ho. Rounds ki list return karo. Ek pass: node ka round uski height hai.', sig: 'leaf_rounds(root)', one: true, io: 'T', mode: 'lambda g, w, a: isinstance(g, list) and [sorted(x) for x in g] == [sorted(x) for x in w]',
    sol: c`def leaf_rounds(root):
    rounds = []

    def height(t):
        if t is None:
            return -1
        k = 1 + max(height(t.left), height(t.right))
        if k == len(rounds):
            rounds.append([])
        rounds[k].append(t.val)
        return k

    height(root)
    return rounds`, gen: 'rand_tree(R)', cases: '[[4, 7, 9, None, -5, -8], [-3, -2, 1]]' }),
  fn({ en: 'Count the nodes whose value equals the average (rounded down) of all values in their subtree.', hi: 'Un nodes ko gino jinki value unke subtree ki saari values ke ausat (neeche round) ke barabar hai.', sig: 'average_nodes(root)', one: true, io: 'T',
    sol: c`def average_nodes(root):
    found = 0

    def go(t):
        nonlocal found
        if t is None:
            return 0, 0
        (s1, k1), (s2, k2) = go(t.left), go(t.right)
        s, k = s1 + s2 + t.val, k1 + k2 + 1
        found += s // k == t.val
        return s, k

    go(root)
    return found`, gen: 'rand_tree(R, lo=0, hi=8)', ex: ['average_nodes([6, 3, 5, 4, None, 8, 3, None, 5, None, 3, 4]) == 5', 'average_nodes([4, 1, 5, None, None, 0]) == 2'] }),
  fn({ en: 'Return the largest average of all values of a subtree (a node with all its descendants).', hi: 'Kisi subtree (node aur uske saare descendants) ki values ka sabse bada ausat return karo.', sig: 'best_average(root)', one: true, io: 'T', mode: 'float',
    sol: c`def best_average(root):
    best = float("-inf")

    def go(t):
        nonlocal best
        if t is None:
            return 0, 0
        (s1, k1), (s2, k2) = go(t.left), go(t.right)
        s, k = s1 + s2 + t.val, k1 + k2 + 1
        best = max(best, s / k)
        return s, k

    go(root)
    return best`, gen: 'rand_tree(R, R.randint(1, 10))', cases: '[[-7, -8, -8, 9, None, 9, None, 9, None, -1], [-5, -1, None, None, 1]]' }),
  fn({ en: 'Count the subtrees in which all values are equal.', hi: 'Un subtrees ko gino jinme saari values barabar hain.', sig: 'count_unival_subtrees(root)', one: true, io: 'T',
    sol: c`def count_unival_subtrees(root):
    count = 0

    def uniform(t):
        nonlocal count
        if t is None:
            return True
        a, b = uniform(t.left), uniform(t.right)       # both calls must happen
        ok = a and b and all(ch is None or ch.val == t.val for ch in (t.left, t.right))
        count += ok
        return ok

    uniform(root)
    return count`, gen: 'rand_tree(R, lo=1, hi=2)', ex: ['count_unival_subtrees([1, 2, 2, 1, 2, 1, None, None, None, None, 2]) == 4', 'count_unival_subtrees([2, 1, 2, None, 2, 2, 1]) == 3'] }),
  fn({ en: 'A node is lonely if it is the only child of its parent. Return the values of the lonely nodes in any order.', hi: 'Node akela hai agar wo apne parent ka akela child hai. Akele nodes ki values kisi bhi kram mein return karo.', sig: 'lonely_nodes(root)', one: true, io: 'T', mode: 'sorted',
    sol: c`def lonely_nodes(root):
    if root is None:
        return []
    here = []
    if (root.left is None) != (root.right is None):         # exactly one child
        here = [(root.left or root.right).val]
    return here + lonely_nodes(root.left) + lonely_nodes(root.right)`, gen: 'rand_tree(R)', cases: '[[-7, -4, 8, -5, -6, 1, -1, 3, None, -7], [0, 3, 2, -5, -4, -4, 5]]' }),
  fn({ en: 'Is the linked list (not empty) contained in the tree as a path that only goes downwards (starting anywhere)?', hi: 'Kya linked list (khaali nahi) tree mein sirf neeche jaane wale path (kahin se bhi shuru) ke roop mein hai?', sig: 'list_in_tree(head, root)', io: 'LT',
    sol: c`def list_in_tree(head, root):
    def matches(node, t):
        if node is None:
            return True
        return t is not None and t.val == node.val and (matches(node.next, t.left) or matches(node.next, t.right))

    return root is not None and (matches(head, root) or list_in_tree(head, root.left) or list_in_tree(head, root.right))`, gen: '([R.randint(1, 2) for _ in range(R.randint(1, 4))], rand_tree(R, R.randint(1, 14), lo=1, hi=2))', n: 40, ex: ['list_in_tree([1, 1, 1], [2, 1, 1, 1, 1, None, None, 2]) is False', 'list_in_tree([1], [2, 2, 1, None, 1]) is True'] }),
  fn({ en: 'Is the list `arr` exactly the sequence of values of a root-to-**leaf** path?', hi: 'Kya list `arr` bilkul kisi root-se-**leaf** path ki values hai?', sig: 'is_leaf_path(root, arr)', io: 'T.',
    sol: c`def is_leaf_path(root, arr):
    def go(t, i):
        if t is None or i == len(arr) or t.val != arr[i]:
            return False
        if t.left is None and t.right is None:
            return i == len(arr) - 1
        return go(t.left, i + 1) or go(t.right, i + 1)
    return go(root, 0)`, gen: '(rand_tree(R, lo=0, hi=1), [R.randint(0, 1) for _ in range(R.randint(1, 4))])', n: 50, ex: ['is_leaf_path([1, 0, 1, 0, 0, 0, 1, None, 1, 0], [1, 0]) is False', 'is_leaf_path([0, None, 1, 0, 1], [0, 1, 1]) is True'] }),
  fn({ en: 'Values are different; v is in the tree. Return the value of the next node to the right on the same level, or None.', hi: 'Values alag; v tree mein hai. Usi level par right mein agle node ki value, ya None return karo.', sig: 'right_neighbour(root, v)', io: 'T',
    sol: c`def right_neighbour(root, v):
    row = [root]
    while row:
        values = [t.val for t in row]
        if v in values:
            i = values.index(v)
            return values[i + 1] if i + 1 < len(values) else None
        row = [ch for t in row for ch in (t.left, t.right) if ch]`, gen: '(lambda t: (t, R.choice([v for v in t if v is not None])))([None if v is None else i for i, v in enumerate(rand_tree(R, R.randint(1, 12)))])', ex: ['right_neighbour([0, None, 2, 3, 4, None, None, 7, None, 9], 3) == 4', 'right_neighbour([0, 1, 2, None, 4], 2) is None'] }),
  fn({ en: 'n nodes with the different values 1…n, n odd. The first player colours node x red. The second colours any other node y blue. Then they take turns, each colouring an uncoloured neighbour of an own node; whoever is stuck passes. Can the second player choose y so that he surely gets **more** nodes?', hi: 'n nodes, alag values 1…n, n odd. Pehla player node x ko laal rangta hai. Doosra koi aur node y neela. Phir baari-baari apne kisi node ke bina-range padosi ko rangte hain; jo atke wo pass. Kya doosra player y aise chun sakta hai ki use pakka **zyada** nodes milen?', sig: 'second_wins(root, x)', io: 'T', hint: ['The best y is a neighbour of x: then the whole part behind it belongs to blue. Removing x leaves three parts.', 'Sabse accha y, x ka padosi hai: tab uske peeche ka poora hissa neele ka. x hatane par teen hisse bachte hain.'],
    sol: c`def second_wins(root, x):
    parts = None

    def size(t):
        nonlocal parts
        if t is None:
            return 0
        a, b = size(t.left), size(t.right)
        if t.val == x:
            parts = (a, b)
        return a + b + 1

    n = size(root)
    a, b = parts
    return max(a, b, n - 1 - a - b) > n // 2`, gen: '(lambda t: (t, R.randint(1, sum(v is not None for v in t))))((lambda t: (lambda c: [None if v is None else c.pop() for v in t])(list(range(sum(v is not None for v in t), 0, -1))))(rand_tree(R, R.choice([1, 3, 5, 7, 9, 11]))))', n: 40, ex: ['second_wins([1, 2, 3, 4, 5, 6, 7, None, None, 8, 9], 3) is True', 'second_wins([1, 2, None, None, 3], 2) is False'] }),
  fn({ en: 'All values are different. One operation swaps the values of two nodes on the same level. Return the fewest operations that make every level increasing from left to right. (Count the cycles of the permutation.)', hi: 'Saari values alag. Ek operation same level ke do nodes ki values swap karta hai. Kam se kam operations taaki har level left se right badhta ho. (Permutation ke cycles gino.)', sig: 'level_sort_swaps(root)', one: true, io: 'T',
    sol: c`def level_sort_swaps(root):
    swaps, row = 0, [root]
    while row:
        values = [t.val for t in row]
        target = {v: i for i, v in enumerate(sorted(values))}
        for i in range(len(values)):
            while target[values[i]] != i:             # put values[i] where it belongs
                j = target[values[i]]
                values[i], values[j] = values[j], values[i]
                swaps += 1
        row = [ch for t in row for ch in (t.left, t.right) if ch]
    return swaps`, gen: '(lambda t: (lambda c: [None if v is None else c.pop() for v in t])(R.sample(range(50), len(t))))(rand_tree(R, R.randint(1, 14)))', ex: ['level_sort_swaps([21, 9, 5, 26, 7, 24, 46, None, 29, None, 42]) == 3', 'level_sort_swaps([36, 8, 34, 40, 41, 4, 27]) == 2'] }),
  fn({ en: 'Return the size of the k-th largest perfect subtree (all levels full), or −1 if there are fewer than k.', hi: 'k-ve sabse bade perfect subtree (saare levels bhare) ka size, k se kam ho to −1.', sig: 'kth_perfect_subtree(root, k)', io: 'T',
    sol: c`def kth_perfect_subtree(root, k):
    sizes = []

    def size(t):
        """Number of nodes if the subtree is perfect, else -1."""
        if t is None:
            return 0
        a, b = size(t.left), size(t.right)
        if a != b or a < 0:
            return -1
        sizes.append(2 * a + 1)
        return 2 * a + 1

    size(root)
    return sorted(sizes, reverse=True)[k - 1] if k <= len(sizes) else -1`, gen: '(rand_tree(R, R.randint(1, 14)), R.randint(1, 4))', ex: ['kth_perfect_subtree([5, 5, -5, None, None, 4, None, None, -9], 2) == 1', 'kth_perfect_subtree([2, -6, 0, 8, 6, -4, 7], 3) == 3'] }),

  h('Practice: trees given by parents or edges', 'Practice: parents ya edges se diye trees'),
  fn({ en: '`parent[v]` and `value[v]` for nodes 0…n−1 (root 0 with parent −1; parents may have **any** number). Remove every subtree whose values add up to 0. Return the number of nodes that are left.', hi: 'Nodes 0…n−1 ke `parent[v]` aur `value[v]` (root 0, parent −1; parents ke number **kuch bhi**). Har subtree hatao jiski values ka jod 0 ho. Bache nodes ki ginti return karo.', sig: 'nodes_left(parent, value)',
    sol: c`def nodes_left(parent, value):
    children = [[] for _ in parent]
    for v, u in enumerate(parent):
        if u >= 0:
            children[u].append(v)
    order = [0]
    for v in order:
        order += children[v]
    total, alive = value[:], [1] * len(parent)
    for v in reversed(order):
        if total[v] == 0:
            alive[v] = 0
        if v:
            total[parent[v]] += total[v]
            alive[parent[v]] += alive[v]
    return alive[0]`, ref: c`def nodes_left(parent, value):
    kids = lambda u: [v for v, q in enumerate(parent) if q == u]
    def go(v):
        parts = [go(k) for k in kids(v)]
        s = value[v] + sum(a for a, _ in parts)
        return s, 0 if s == 0 else 1 + sum(b for _, b in parts)
    return go(0)[1]`, gen: '(lambda par, perm: ([(-1 if par[perm.index(v)] < 0 else perm[par[perm.index(v)]]) for v in range(len(par))], [R.randint(-2, 2) for _ in par]))(*(lambda par: (par, [0] + R.sample(range(1, len(par)), len(par) - 1)))(' + PAR + '))', n: 40, ex: ['nodes_left([-1, 6, 3, 0, 6, 0, 0], [2, -2, 1, 1, 1, 1, 2]) == 7', 'nodes_left([-1, 0, 0], [-2, -2, -1]) == 3'] }),
  fn({ en: 'A tree with root 0 is given by its edges; `labels[v]` is the letter of node v. Return for every node the number of nodes in its subtree with the same letter (itself included).', hi: 'Root 0 ka tree edges se diya hai; `labels[v]` node v ka letter. Har node ke liye uske subtree mein same letter wale nodes ki ginti (khud samet) return karo.', sig: 'same_label_counts(n, edges, labels)',
    sol: c`from collections import Counter

def same_label_counts(n, edges, labels):
    near = [[] for _ in range(n)]
    for a, b in edges:
        near[a].append(b)
        near[b].append(a)
    parent, order = [-1] * n, [0]
    for v in order:
        for w in near[v]:
            if w != parent[v]:
                parent[w] = v
                order.append(w)
    count = [Counter(ch) for ch in labels]
    answer = [0] * n
    for v in reversed(order):
        answer[v] = count[v][labels[v]]
        if v:
            count[parent[v]] += count[v]
    return answer`, gen: '(lambda n: (n, [R.sample([R.randint(0, i - 1), i], 2) for i in range(1, n)], rand_str(R, n, "ab")))(R.randint(1, 10))', ex: ['same_label_counts(4, [[1, 0], [0, 2], [0, 3]], \'abab\') == [2, 1, 1, 1]', 'same_label_counts(2, [[1, 0]], \'ab\') == [1, 1]'] }),
  fn({ en: '`parent` (root 0) and the letters `s`. Return the number of nodes on the longest path on which no two neighbours have the same letter.', hi: '`parent` (root 0) aur letters `s`. Sabse lambe path ke nodes return karo jisme koi do padosi same letter ke na hon.', sig: 'longest_varied_path(parent, s)',
    sol: c`def longest_varied_path(parent, s):
    n = len(parent)
    children = [[] for _ in range(n)]
    for v in range(1, n):
        children[parent[v]].append(v)
    order = [0]
    for v in order:
        order += children[v]
    arm, best = [1] * n, 1
    for v in reversed(order):
        first = second = 0
        for w in children[v]:
            if s[w] != s[v]:
                length = arm[w]
                if length > first:
                    first, second = length, first
                elif length > second:
                    second = length
        arm[v] = 1 + first
        best = max(best, 1 + first + second)
    return best`, gen: '(lambda t: (t, rand_str(R, len(t), "abc")))(' + PAR + ')', n: 40, ex: ['longest_varied_path([-1, 0, 0, 0, 0, 1, 1, 3, 6, 6], \'bbccaabbcb\') == 4', 'longest_varied_path([-1, 0, 1, 0, 2], \'cabaa\') == 5'] }),
  fn({ en: 'You start at node 0 of a tree and must collect all apples (`has_apple[v]`) and come back. Every edge takes one second per direction. Return the smallest time.', hi: 'Tree ke node 0 se shuru, saare apples (`has_apple[v]`) jamaa karke wapas aana hai. Har edge ek disha mein ek second. Sabse kam time return karo.', sig: 'collect_time(n, edges, has_apple)',
    sol: c`def collect_time(n, edges, has_apple):
    near = [[] for _ in range(n)]
    for a, b in edges:
        near[a].append(b)
        near[b].append(a)

    def go(v, parent):
        time = 0
        for w in near[v]:
            if w != parent:
                below = go(w, v)
                if below or has_apple[w]:
                    time += below + 2            # we must walk this edge down and up
        return time

    return go(0, -1)`, gen: '(lambda n: (n, [R.sample([R.randint(0, i - 1), i], 2) for i in range(1, n)], [R.random() < 0.35 for _ in range(n)]))(R.randint(1, 10))', ex: ['collect_time(3, [[0, 1], [2, 0]], [False, True, False]) == 2', 'collect_time(2, [[1, 0]], [True, False]) == 0'] }),
  cls({ name: 'LockingTree', en: '`LockingTree(parent)`. `lock(v, user)`: lock v if it is unlocked. `unlock(v, user)`: only if v is locked by the same user. `upgrade(v, user)`: allowed if v is unlocked, has at least one locked descendant and no locked ancestor; then v is locked and all its descendants are unlocked. All return True or False.', hi: '`LockingTree(parent)`. `lock(v, user)`: v khula ho to lock. `unlock(v, user)`: sirf jab usi user ne lock kiya ho. `upgrade(v, user)`: tab jab v khula ho, kam se kam ek descendant locked ho aur koi ancestor locked na ho; phir v lock aur saare descendants khule. Sab True ya False return karte hain.',
    starter: c`class LockingTree:
    def __init__(self, parent):
        pass

    def lock(self, v, user):
        pass

    def unlock(self, v, user):
        pass

    def upgrade(self, v, user):
        pass
`,
    sol: c`class LockingTree:
    def __init__(self, parent):
        self._parent, self._owner = parent, {}
        self._children = [[] for _ in parent]
        for v, u in enumerate(parent):
            if u >= 0:
                self._children[u].append(v)

    def lock(self, v, user):
        if v in self._owner:
            return False
        self._owner[v] = user
        return True

    def unlock(self, v, user):
        if self._owner.get(v) != user:
            return False
        del self._owner[v]
        return True

    def upgrade(self, v, user):
        u = v
        while u != -1:                           # v itself and all ancestors must be free
            if u in self._owner:
                return False
            u = self._parent[u]
        below = self._children[v][:]
        for w in below:
            below += self._children[w]
        locked = [w for w in below if w in self._owner]
        if not locked:
            return False
        for w in locked:
            del self._owner[w]
        self._owner[v] = user
        return True`,
    ops: '[[([-1, 0, 0, 0],), (\'lock\', 1, 2), (\'lock\', 0, 1), (\'lock\', 3, 1), (\'upgrade\', 1, 2), (\'upgrade\', 0, 2), (\'lock\', 3, 1), (\'lock\', 1, 2), (\'unlock\', 3, 2), (\'lock\', 1, 2), (\'upgrade\', 2, 2), (\'unlock\', 1, 1), (\'unlock\', 0, 2), (\'unlock\', 3, 1), (\'unlock\', 0, 2), (\'lock\', 0, 1), (\'upgrade\', 3, 1), (\'unlock\', 0, 1), (\'lock\', 2, 2)]]', gen: `(lambda t: [(t,)] + [(R.choice(["lock", "lock", "unlock", "upgrade"]), R.randrange(len(t)), R.randint(1, 2)) for _ in range(18)])(${PAR})` }),
  fn({ en: 'A square black-and-white picture (side a power of two, 0/1). If all pixels are equal, the result is that number; otherwise a list of the results of the four quarters: top left, top right, bottom left, bottom right. Return this nested form. (That\'s how simple image compression works.)', hi: 'Chaukor black-and-white picture (side 2 ki power, 0/1). Saare pixels barabar ho to result wahi number; warna chaaron chauthaiyon ke results ki list: upar left, upar right, neeche left, neeche right. Ye nested roop return karo. (Saadi image compression aise hi chalti hai.)', sig: 'quad_tree(grid)', one: true,
    sol: c`def quad_tree(grid):
    def make(r, c, size):
        if size == 1:
            return grid[r][c]
        half = size // 2
        parts = [make(r, c, half), make(r, c + half, half),
                 make(r + half, c, half), make(r + half, c + half, half)]
        if not isinstance(parts[0], list) and all(q == parts[0] for q in parts):
            return parts[0]                        # four equal plain quarters melt together
        return parts
    return make(0, 0, len(grid))`, ref: c`def quad_tree(grid):
    flat = {v for row in grid for v in row}
    if len(flat) == 1:
        return flat.pop()
    h = len(grid) // 2
    return [quad_tree([row[a:a + h] for row in grid[b:b + h]]) for b in (0, h) for a in (0, h)]`, gen: '(lambda n: [[int(R.random() < 0.2) if (r < n // 2) == (c < n // 2) else 1 for c in range(n)] for r in range(n)])(R.choice([1, 2, 4, 8]))', ex: ['quad_tree([[1, 1], [1, 0]]) == [1, 1, 1, 0]', 'quad_tree([[0, 1], [1, 1]]) == [0, 1, 1, 1]'] }),
  fn({ en: 'Two pictures of the same size are given in the nested form of the previous exercise. Return the nested form of the picture that is 1 wherever at least one of them is 1 — without unpacking the pixels.', hi: 'Same size ki do pictures pichle exercise ke nested roop mein di hain. Us picture ka nested roop return karo jo wahan 1 hai jahan kam se kam ek mein 1 ho — pixels khole bina.', sig: 'quad_or(a, b)',
    sol: c`def quad_or(a, b):
    if a == 1 or b == 1:
        return 1
    if a == 0:
        return b
    if b == 0:
        return a
    parts = [quad_or(x, y) for x, y in zip(a, b)]
    return 1 if parts == [1, 1, 1, 1] else parts       # may have become uniform`, gen: '(lambda g: (g(g, 3), g(g, 3)))(lambda g, d: (lambda q: q if len(set(map(str, q))) > 1 or isinstance(q[0], list) else q[0])([g(g, d - 1) for _ in range(4)]) if d and R.random() < 0.7 else R.randint(0, 1))', ex: ['quad_or([[[0, 0, 1, 1], 1, [0, 1, 1, 0], 1], 0, 1, 1], 1) == 1', 'quad_or([0, 1, 0, 0], 0) == [0, 1, 0, 0]'] }),

  h('Practice: programs with input and output', 'Practice: input-output wale programs'),
  prog({ en: '**Team sizes** (contest classic). A company has n people; person 1 is the head. The second line gives the direct boss of the persons 2…n. Print for every person the number of people below them.', hi: '**Team sizes** (contest classic). Company mein n log; person 1 head hai. Doosri line mein persons 2…n ke seedhe boss. Har person ke neeche kitne log hain, print karo.',
    sol: c`import sys
data = list(map(int, sys.stdin.read().split()))
n, boss = data[0], [0, 0] + data[1:]
size = [0] * (n + 1)
team = [[] for _ in range(n + 1)]
for v in range(2, n + 1):
    team[boss[v]].append(v)
order = [1]
for v in order:
    order += team[v]
for v in reversed(order[1:]):
    size[boss[v]] += size[v] + 1
print(*size[1:])`, inputs: ['6\n1 2 2 1 5', '1\n'], gen: '(lambda n: f"{n}\\n" + " ".join(str(R.randint(1, i - 1)) for i in range(2, n + 1)))(R.randint(1, 10))' }),
  prog({ en: '**Party groups** (contest classic). Read n, then for every person 1…n the number of their direct boss, or −1. A group may not contain a person together with any of their (direct or indirect) bosses. Print the smallest number of groups. (It is the number of levels of the forest.)', hi: '**Party groups** (contest classic). n padho, phir har person 1…n ke seedhe boss ka number, ya −1. Group mein koi person apne (seedhe ya door ke) boss ke saath nahi ho sakta. Kam se kam groups print karo. (Ye forest ke levels ki ginti hai.)',
    sol: c`n = int(input())
boss = [0] + [int(input()) for _ in range(n)]
best = 0
for v in range(1, n + 1):
    levels = 0
    while v != -1:
        v = boss[v]
        levels += 1
    best = max(best, levels)
print(best)`, inputs: ['6\n-1\n1\n1\n3\n-1\n5'], gen: '(lambda n: "\\n".join([str(n)] + [str(R.choice([-1] + list(range(1, i))) if i > 1 else -1) for i in range(1, n + 1)]))(R.randint(1, 10))' }),
  prog({ en: '**Swap levels.** Read n; then for the nodes 1…n a line `left right` (−1 = no child; node 1 is the root). Then t and t lines with a number k: swap the two subtrees of **every** node on the levels k, 2k, 3k, … (the root is on level 1) and print the inorder. The swaps stay.', hi: '**Levels swap karo.** n padho; phir nodes 1…n ke liye line `left right` (−1 = child nahi; node 1 root). Phir t aur t lines mein number k: levels k, 2k, 3k, … (root level 1) ke **har** node ke dono subtrees swap karo aur inorder print karo. Swaps bane rehte hain.',
    sol: c`import sys
sys.setrecursionlimit(5000)
n = int(input())
kids = [None] + [list(map(int, input().split())) for _ in range(n)]

def walk(v, level, k, out):
    if v == -1:
        return
    if level % k == 0:
        kids[v].reverse()
    walk(kids[v][0], level + 1, k, out)
    out.append(v)
    walk(kids[v][1], level + 1, k, out)

for _ in range(int(input())):
    k, out = int(input()), []
    walk(1, 1, k, out)
    print(*out)`, inputs: ['4\n2 3\n4 -1\n-1 -1\n-1 -1\n2\n1\n2', '5\n2 -1\n3 4\n-1 -1\n5 -1\n-1 -1\n1\n2'], gen: '(lambda t: (lambda nodes: "\\n".join([str(len(nodes))] + [" ".join(str(nodes.index(j) + 1) if j < len(t) and t[j] is not None else "-1" for j in (2 * k + 1, 2 * k + 2)) for k in range(len(nodes))] + ["2", str(R.randint(1, 3)), str(R.randint(1, 3))]))([j for j, v in enumerate(t) if v is not None]))(rand_tree(R, R.randint(1, 10)))' }),
  prog({ en: '**Top view.** Read the tree in level order (numbers and `None`). Print the nodes visible from above, from left to right: in every column only the first node (from the top).', hi: '**Top view.** Level order mein tree padho (numbers aur `None`). Upar se dikhne wale nodes left se right print karo: har column mein sirf (upar se) pehla node.',
    sol: c`values = input().split()
column, queue, top, i = {0: 0}, [0], {}, 1
for v in queue:                               # breadth-first: higher nodes come first
    top.setdefault(column[v], values[v])
    for step in (-1, 1):
        if i < len(values) and values[i] != "None":
            column[i] = column[v] + step
            queue.append(i)
        i += 1
print(*[top[c] for c in sorted(top)])`, inputs: ['4 2 7 None 3 5 8 None 9', '1 2 3'], gen: '" ".join(str(v) for v in [None if v is None else i + 1 for i, v in enumerate(rand_tree(R, R.randint(1, 12)))])' }),
  prog({ en: '**Even parts.** A tree with n nodes (n even) is given by n − 1 edges (first line: n and the number of edges). Print the largest number of edges you can remove so that every part has an even number of nodes.', hi: '**Even parts.** n nodes (n even) ka tree n − 1 edges se diya hai (pehli line: n aur edges ki ginti). Zyada se zyada kitni edges hata sakte ho taaki har hisse mein nodes ki ginti even ho, print karo.',
    sol: c`n, m = map(int, input().split())
near = [[] for _ in range(n + 1)]
for _ in range(m):
    a, b = map(int, input().split())
    near[a].append(b)
    near[b].append(a)
parent, order = [0] * (n + 1), [1]
for v in order:
    for w in near[v]:
        if w != parent[v]:
            parent[w] = v
            order.append(w)
size = [1] * (n + 1)
cut = 0
for v in reversed(order[1:]):
    if size[v] % 2 == 0:
        cut += 1                          # this even part can stand alone
    size[parent[v]] += size[v]
print(cut)`, inputs: ['6 5\n1 2\n2 3\n2 4\n1 5\n5 6'], gen: '(lambda n: "\\n".join([f"{n} {n - 1}"] + [f"{i} {R.randint(1, i - 1)}" for i in range(2, n + 1)]))(2 * R.randint(1, 6))' }),
  prog({ en: '**OPPE-style: folder sizes.** Read n, then n lines `path size` such as `/home/a/notes.txt 120`. Print for every folder (alphabetically; the top folder is `/`) one line `folder total`, where the total contains all files below it.', hi: '**OPPE-style: folder sizes.** n padho, phir n lines `path size`, jaise `/home/a/notes.txt 120`. Har folder ke liye (alphabet kram mein; sabse upar wala `/`) line `folder total` print karo, total mein neeche ki saari files.',
    sol: c`totals = {}
for _ in range(int(input())):
    path, size = input().split()
    folder = path
    while folder != "/":
        folder = folder.rsplit("/", 1)[0] or "/"      # go up one level
        totals[folder] = totals.get(folder, 0) + int(size)
for folder in sorted(totals):
    print(folder, totals[folder])`, inputs: ['3\n/home/a/notes.txt 120\n/home/b.py 30\n/readme 5'], gen: '(lambda n: "\\n".join([str(n)] + ["/" + "".join(R.choice(["docs/", "src/", "img/"]) for _ in range(R.randint(0, 3))) + f"f{i} {R.randint(1, 99)}" for i in range(n)]))(R.randint(1, 7))' }),
  prog({ en: '**OPPE-style: family questions.** Read n, then n lines `child parent` (names; everybody except one person has a parent). Then q and q questions: `depth X`, `children X` (alphabetically, `none` if there are none), `path X` (from X up to the oldest, joined by ` -> `). Print the answers.', hi: '**OPPE-style: parivaar ke sawaal.** n padho, phir n lines `child parent` (naam; ek ko chhodkar sabka parent hai). Phir q aur q sawaal: `depth X`, `children X` (alphabet kram mein, na ho to `none`), `path X` (X se sabse bade tak, ` -> ` se jude). Jawab print karo.',
    sol: c`parent, children = {}, {}
for _ in range(int(input())):
    child, par = input().split()
    parent[child] = par
    children.setdefault(par, []).append(child)

def way_up(x):
    out = [x]
    while out[-1] in parent:
        out.append(parent[out[-1]])
    return out

for _ in range(int(input())):
    what, x = input().split()
    if what == "depth":
        print(len(way_up(x)) - 1)
    elif what == "children":
        print(*(sorted(children.get(x, [])) or ["none"]))
    else:
        print(" -> ".join(way_up(x)))`, inputs: ['4\nasha ravi\nmohan ravi\nneha asha\ntina asha\n4\ndepth neha\nchildren asha\nchildren tina\npath tina'], gen: '(lambda names, n: "\\n".join([str(n)] + [f"{names[i]} {names[R.randint(0, i - 1)]}" for i in range(1, n + 1)] + ["4"] + [R.choice(["depth", "children", "path"]) + " " + names[R.randint(0, n)] for _ in range(4)]))(["ravi", "asha", "mohan", "neha", "tina", "zoya", "bala", "omi"], R.randint(1, 7))' }),
);
