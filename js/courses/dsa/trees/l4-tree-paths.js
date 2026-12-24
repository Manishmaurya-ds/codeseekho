// DSA › Trees › 4. Paths in binary trees: root-to-leaf, any-to-any, diameter, rerooting. Original lesson for CodeSeekho.
import { c, p, h, tip, warn, ex, quiz, mcq, out, fn, prog, lesson } from '../kit.js';

export default lesson('binary-tree-paths', 'Paths, sums and diameters in trees', 'Trees mein paths, sums aur diameters',
  p(`A **path** walks along edges without visiting a node twice. Tree problems about paths come in three families. If you can name the family, you know the program:

| Family | The path… | Method |
|---|---|---|
| 1 | starts at the **root** and ends at a leaf | carry the state **down** (sum so far, list so far) |
| 2 | goes only downwards, but starts **anywhere** | carry down + remember prefix sums in a dictionary |
| 3 | may go **up and then down** again (any two nodes) | return the best **arm** upwards, combine two arms at the top node |

Real uses: the longest delay between two computers in a network is a diameter; the cheapest way from a supplier to a shop is a root-to-leaf sum; the "distance" of two species in a family tree is a path through their common ancestor.`,
    `**Path** edges par chalta hai aur kisi node par dobara nahi jaata. Paths wale tree problems teen parivaaron mein aate hain. Parivaar pehchaan lo to program pata hai:

| Parivaar | Path… | Tareeka |
|---|---|---|
| 1 | **root** se shuru, leaf par khatam | state **neeche** le jao (ab tak ka sum, ab tak ki list) |
| 2 | sirf neeche jaata hai, par **kahin se bhi** shuru | neeche le jao + prefix sums dictionary mein yaad rakho |
| 3 | **upar jaakar phir neeche** aa sakta hai (koi bhi do nodes) | sabse acchi **baazu** upar return karo, upar wale node par do baazu jodo |

Asli use: network mein do computers ke beech sabse lambi deri diameter hai; supplier se dukaan tak ka sabse sasta raasta root-to-leaf sum hai; family tree mein do species ki "doori" unke common ancestor se hokar jaane wala path hai.`),

  h('Family 1: from the root to a leaf', 'Parivaar 1: root se leaf tak'),
  ex('Collect all paths with one shared list', 'Ek saanjhi list se saare paths', c`class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val, self.left, self.right = val, left, right

root = TreeNode(5, TreeNode(4, TreeNode(11, TreeNode(7), TreeNode(2))), TreeNode(8, TreeNode(13), TreeNode(4)))

def paths_with_sum(root, target):
    found, path = [], []

    def walk(t, rest):
        if t is None:
            return
        path.append(t.val)                      # choose
        if t.left is None and t.right is None and rest == t.val:
            found.append(path[:])               # save a COPY
        walk(t.left, rest - t.val)              # explore
        walk(t.right, rest - t.val)
        path.pop()                              # undo

    walk(root, target)
    return found

print(paths_with_sum(root, 22), paths_with_sum(root, 26))`,
    `- \`path\` always holds the nodes from the root to the current node: push on the way in, pop on the way out. This choose / explore / undo pattern is **backtracking**.
- \`path[:]\` is essential. Without the copy, all results would be the same list, and it would be empty at the end.
- The rest of the sum travels down as a parameter, so nothing has to be undone for it.`,
    `- \`path\` mein hamesha root se current node tak ke nodes hain: andar jaate push, bahar aate pop. Ye choose / explore / undo pattern **backtracking** hai.
- \`path[:]\` zaroori hai. Copy ke bina saare results wahi ek list hote, aur ant mein wo khaali hoti.
- Bacha hua sum parameter bankar neeche jaata hai, isliye uske liye kuch undo nahi karna padta.`),

  h('Family 3: up and down again', 'Parivaar 3: upar jaakar neeche'),
  p(`Take any path between two nodes. It has exactly one **highest** node. Seen from there, the path is two arms: one going down into the left subtree, one into the right (each may be empty).

So visit every node, pretend it is the highest one, and combine the two best arms. The function has to do two different things:

- **return** to the parent the best *single* arm (a parent can't use a path that already bends here),
- **record** the best *bent* path in an outer variable.

Mixing up these two is the most common mistake in this family.`,
    `Do nodes ke beech koi bhi path lo. Uska bilkul ek **sabse ooncha** node hota hai. Wahan se dekho to path do baazu hai: ek left subtree mein neeche, ek right mein (dono khaali bhi ho sakti hain).

To har node par jao, maano wahi sabse ooncha hai, aur do sabse acchi baazu jodo. Function ko do alag kaam karne hain:

- parent ko sabse acchi *akeli* baazu **return** karo (jo path yahan mud chuka, parent use nahi kar sakta),
- sabse accha *muda hua* path bahar ke variable mein **likho**.

In dono ko milaana is parivaar ki sabse aam galti hai.`),
  ex('Diameter: the longest path between two nodes', 'Diameter: do nodes ke beech sabse lamba path', c`class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val, self.left, self.right = val, left, right

root = TreeNode(1, TreeNode(2, TreeNode(4, TreeNode(6)), TreeNode(5, None, TreeNode(7, TreeNode(8)))), TreeNode(3))

def diameter(root):
    best = 0
    def arm(t):
        """Number of edges of the longest way down that starts at t's parent."""
        nonlocal best
        if t is None:
            return 0
        left, right = arm(t.left), arm(t.right)
        best = max(best, left + right)          # bend here
        return 1 + max(left, right)             # only one arm for the parent
    arm(root)
    return best

print(diameter(root))`,
    `- The longest path here is 6–4–2–5–7–8: five edges. It doesn't go through the root! That is why every node must be tried as the top.
- One visit per node, so O(n). Checking all pairs of nodes would be O(n²) or worse.
- If a and b are any two nodes with lowest common ancestor c, their distance is depth(a) + depth(b) − 2·depth(c): the same "two arms" idea.`,
    `- Yahan sabse lamba path 6–4–2–5–7–8: paanch edges. Wo root se hokar nahi jaata! Isiliye har node ko "sabse ooncha" maan kar dekhna padta hai.
- Har node par ek visit, yaani O(n). Saare node pairs jaanchna O(n²) ya usse bura.
- a aur b koi do nodes, lowest common ancestor c: doori depth(a) + depth(b) − 2·depth(c): wahi "do baazu" ka idea.`),

  h('Rerooting: the answer for every node', 'Rerooting: har node ke liye jawab'),
  p(`"For **every** node: the sum of distances to all other nodes." Starting n searches costs O(n²). The rerooting trick needs two passes:

1. **Up**: for every node the size of its subtree. For the root also the sum of distances.
2. **Down**: move from a parent to its child with subtree size s. The s nodes below the child get 1 closer, the other n − s nodes get 1 further away: \`ans[child] = ans[parent] - s + (n - s)\`.`,
    `"**Har** node ke liye: baaki saare nodes tak ki doori ka jod." n baar search O(n²) hai. Rerooting trick mein do pass:

1. **Upar**: har node ke subtree ka size. Root ke liye doori ka jod bhi.
2. **Neeche**: parent se uske child par jao, jiska subtree size s hai. Child ke neeche ke s nodes 1 paas aate hain, baaki n − s nodes 1 door jaate hain: \`ans[child] = ans[parent] - s + (n - s)\`.`),
  tip(`Negative values? Then an arm can be harmful. \`max(0, arm)\` means "or take no arm at all".`,
    `Negative values? Tab baazu nuksaan kar sakti hai. \`max(0, arm)\` matlab "ya koi baazu mat lo".`),
  warn(`\`if t is None: return target == 0\` is wrong for "root to **leaf**" problems: a node with only one child would count its empty side as the end of a path. Check for a real leaf.`,
    `\`if t is None: return target == 0\` "root se **leaf**" problems mein galat hai: ek child wala node apni khaali side ko path ka ant maan lega. Asli leaf jaancho.`),

  quiz(
    mcq('How many paths (between two different nodes, direction ignored) does a tree with 10 nodes have?', '10 nodes ke tree mein (do alag nodes ke beech, disha chhodkar) kitne paths hain?', ['45', '9', '100', '55'], 0, 'Every pair of nodes has exactly one path: 10 · 9 / 2.', 'Har node pair ka bilkul ek path: 10 · 9 / 2.'),
    mcq('Depth of a = 5, depth of b = 7, depth of their lowest common ancestor = 3. Distance?', 'a ki depth 5, b ki 7, unke lowest common ancestor ki 3. Doori?', ['6', '12', '9', '4'], 0, '(5 − 3) + (7 − 3) = 6.', '(5 − 3) + (7 − 3) = 6.'),
    mcq('A perfect binary tree of height h: its diameter?', 'Height h ka perfect binary tree: diameter?', ['2h', 'h', 'h + 1', '2^h'], 0, 'From a leaf on the far left over the root to the far right.', 'Sabse left leaf se root hokar sabse right tak.'),
    mcq('In the diameter function, what goes wrong with `return left + right` instead of `1 + max(left, right)`?', 'Diameter function mein `1 + max(left, right)` ki jagah `return left + right` se kya galat?', [['The parent would extend a path that already uses both sides: not a path any more', 'Parent us path ko badhayega jo dono taraf use kar chuka: wo path nahi rehta'], ['Only the speed changes', 'Sirf speed badalti hai'], ['Nothing', 'Kuch nahi']], 0, 'At the node there would be three edges of the "path".', 'Us node par "path" ki teen edges ho jaati.'),
    mcq('n = 6 and the sum of distances of the root is 9. A child of the root has a subtree of 4 nodes. Its sum?', 'n = 6 aur root ki dooriyon ka jod 9. Root ke ek child ke subtree mein 4 nodes. Uska jod?', ['7', '11', '5', '9'], 0, '9 − 4 + (6 − 4) = 7.', '9 − 4 + (6 − 4) = 7.'),
    mcq('Counting downward paths with sum k using prefix sums: why must the current prefix be removed from the dictionary when leaving a node?', 'Prefix sums se sum k wale neeche ke paths ginte waqt: node chhodte hue current prefix dictionary se kyun hatana hai?', [['It belongs to this branch only; other branches must not see it', 'Wo sirf isi branch ka hai; doosri branches ko nahi dikhna chahiye'], ['To save memory only', 'Sirf memory bachane ko'], ['It must not be removed', 'Hatana nahi chahiye']], 0, 'Otherwise "paths" from the left branch into the right branch would be counted.', 'Warna left branch se right branch wale "paths" bhi gin liye jaate.'),
  ),

  h('Practice: root to leaf', 'Practice: root se leaf'),
  fn({ en: 'Is there a root-to-**leaf** path whose values add up to `target`? The empty tree has none.', hi: 'Kya koi root-se-**leaf** path hai jiski values ka jod `target` ho? Khaali tree mein nahi.', sig: 'has_path_sum(root, target)', io: 'T',
    sol: c`def has_path_sum(root, target):
    if root is None:
        return False
    if root.left is None and root.right is None:
        return root.val == target
    rest = target - root.val
    return has_path_sum(root.left, rest) or has_path_sum(root.right, rest)`, gen: '(rand_tree(R, lo=1, hi=6), R.randint(1, 16))', n: 40, ex: ['has_path_sum([6, 3, 6, 1, 3, 1, 3, 1, None, None, 5], 5) is False', 'has_path_sum([3, 1, 6, 6, 3, None, 3], 7) is True'] }),
  fn({ en: 'Return all root-to-leaf paths with sum `target` (as lists of values, from left to right).', hi: 'Sum `target` wale saare root-se-leaf paths (values ki lists, left se right) return karo.', sig: 'path_sum_lists(root, target)', io: 'T',
    sol: c`def path_sum_lists(root, target):
    found, path = [], []

    def walk(t, rest):
        if t is None:
            return
        path.append(t.val)
        if t.left is None and t.right is None and rest == t.val:
            found.append(path[:])
        walk(t.left, rest - t.val)
        walk(t.right, rest - t.val)
        path.pop()

    walk(root, target)
    return found`, gen: '(rand_tree(R, lo=1, hi=4), R.randint(1, 10))', n: 40, ex: ['path_sum_lists([4, 1, 1, 2, 2, 4, 4], 7) == [[4, 1, 2], [4, 1, 2]]', 'path_sum_lists([3, 3, 2, None, 2, 3], 9) == []'] }),
  fn({ en: 'Return all root-to-leaf paths as strings like `"1->2->5"`, from left to right.', hi: 'Saare root-se-leaf paths `"1->2->5"` jaise strings mein, left se right, return karo.', sig: 'binary_tree_paths(root)', one: true, io: 'T',
    sol: c`def binary_tree_paths(root):
    if root is None:
        return []
    if root.left is None and root.right is None:
        return [str(root.val)]
    below = binary_tree_paths(root.left) + binary_tree_paths(root.right)
    return [f"{root.val}->{s}" for s in below]`, gen: 'rand_tree(R)', ex: ['binary_tree_paths([-6, -3, None, 2, 9]) == [\'-6->-3->2\', \'-6->-3->9\']', 'binary_tree_paths([5, None, 2, 5]) == [\'5->2->5\']'] }),
  fn({ en: 'Every node holds a digit. A root-to-leaf path spells a number (4 → 9 → 5 is 495). Return the sum of all these numbers.', hi: 'Har node mein ek ank hai. Root-se-leaf path ek number banata hai (4 → 9 → 5 yaani 495). Saare numbers ka jod return karo.', sig: 'sum_numbers(root)', one: true, io: 'T',
    sol: c`def sum_numbers(root):
    def go(t, number):
        if t is None:
            return 0
        number = 10 * number + t.val
        if t.left is None and t.right is None:
            return number
        return go(t.left, number) + go(t.right, number)
    return go(root, 0)`, ref: c`def sum_numbers(root):
    out = []
    def go(t, s):
        if t:
            s += str(t.val)
            if not t.left and not t.right:
                out.append(int(s))
            go(t.left, s)
            go(t.right, s)
    go(root, "")
    return sum(out)`, gen: 'rand_tree(R, lo=0, hi=9)', ex: ['sum_numbers([3, 0, 6, 5, 5, None, None, 2, None, 1, 0]) == 9189', 'sum_numbers([0, 4, 4, 2, 0, None, 0]) == 122'] }),
  fn({ en: 'Now the digits are bits: every path is a binary number, the root is the most significant bit. Return the sum.', hi: 'Ab ank bits hain: har path binary number hai, root sabse bada bit. Jod return karo.', sig: 'sum_root_to_leaf_bits(root)', one: true, io: 'T',
    sol: c`def sum_root_to_leaf_bits(root):
    def go(t, number):
        if t is None:
            return 0
        number = number << 1 | t.val
        if t.left is t.right:              # both None: a leaf
            return number
        return go(t.left, number) + go(t.right, number)
    return go(root, 0)`, gen: 'rand_tree(R, lo=0, hi=1)', ex: ['sum_root_to_leaf_bits([0, 0, 0, 1, 0, None, None, None, None, 0, 1]) == 2', 'sum_root_to_leaf_bits([1, 1, 0, 0, None, 1, 1]) == 16'] }),
  fn({ en: 'The values 0…25 stand for a…z. Every leaf gives a string read from the **leaf up to the root**. Return the alphabetically smallest.', hi: 'Values 0…25 yaani a…z. Har leaf ek string deti hai, **leaf se root tak** padhi gayi. Alphabet mein sabse chhoti return karo.', sig: 'smallest_from_leaf(root)', one: true, io: 'T', hint: ['Comparing only the best child string is not enough ("ab" < "abab", but adding letters at the end changes it). Collect complete strings.', 'Sirf children ki best string compare karna kaafi nahi ("ab" < "abab", par ant mein letters judne se badalta hai). Poori strings jamaa karo.'],
    sol: c`def smallest_from_leaf(root):
    best = None

    def walk(t, below):
        nonlocal best
        if t is None:
            return
        word = chr(97 + t.val) + below
        if t.left is None and t.right is None and (best is None or word < best):
            best = word
        walk(t.left, word)
        walk(t.right, word)

    walk(root, "")
    return best`, gen: 'rand_tree(R, R.randint(1, 10), lo=0, hi=2)', n: 40, ex: ['smallest_from_leaf([2, 0, 0, 0, 2, None, None, None, 2, 1, 2]) == \'ac\'', 'smallest_from_leaf([0, 1, None, None, 0]) == \'aba\''] }),
  fn({ en: 'The values are 1…9. Count the root-to-leaf paths whose values can be rearranged into a palindrome (at most one value occurs an odd number of times). Keep the parities in the bits of one number.', hi: 'Values 1…9. Un root-se-leaf paths ko gino jinki values ko aage-peeche karke palindrome ban sake (zyada se zyada ek value odd baar). Parity ek number ke bits mein rakho.', sig: 'palindromic_paths(root)', one: true, io: 'T',
    sol: c`def palindromic_paths(root):
    def go(t, odd):
        if t is None:
            return 0
        odd ^= 1 << t.val                            # flip the parity of this value
        if t.left is None and t.right is None:
            return int(odd & (odd - 1) == 0)         # zero or one bit is set
        return go(t.left, odd) + go(t.right, odd)
    return go(root, 0)`, ref: c`from collections import Counter
def palindromic_paths(root):
    def go(t, path):
        if t is None:
            return 0
        path = path + [t.val]
        if not t.left and not t.right:
            return int(sum(v % 2 for v in Counter(path).values()) <= 1)
        return go(t.left, path) + go(t.right, path)
    return go(root, [])`, gen: 'rand_tree(R, R.randint(1, 12), lo=1, hi=3)', ex: ['palindromic_paths([1, 2, 1, 1, 3, None, None, 2, None, None, 3]) == 2', 'palindromic_paths([1, 2, 2, None, None, 1]) == 1'] }),
  fn({ en: 'Return the largest |a − b| where a is an ancestor of b. Carry the smallest and the largest value of the path down.', hi: 'Sabse bada |a − b| return karo jahan a, b ka ancestor ho. Path ki sabse chhoti aur sabse badi value neeche le jao.', sig: 'max_ancestor_diff(root)', one: true, io: 'T',
    sol: c`def max_ancestor_diff(root):
    def go(t, low, high):
        if t is None:
            return high - low
        low, high = min(low, t.val), max(high, t.val)
        return max(go(t.left, low, high), go(t.right, low, high))
    return go(root, root.val, root.val)`, ref: c`def max_ancestor_diff(root):
    def go(t, above):
        if t is None:
            return 0
        here = max((abs(a - t.val) for a in above), default=0)
        return max(here, go(t.left, above + [t.val]), go(t.right, above + [t.val]))
    return go(root, [])`, gen: 'rand_tree(R, R.randint(2, 12))', ex: ['max_ancestor_diff([3, -3, 4, 0, None, None, None, -8, None, 3]) == 11', 'max_ancestor_diff([7, 3, -9, -6, 4, 7, -4]) == 16'] }),
  fn({ en: 'Delete every node for which **all** root-to-leaf paths through it have a sum below `limit`. Return the root or None.', hi: 'Har wo node delete karo jisse guzarne wale **saare** root-se-leaf paths ka jod `limit` se kam ho. Root ya None return karo.', sig: 'sufficient_subset(root, limit)', io: 'T', out: 'T',
    sol: c`def sufficient_subset(root, limit):
    if root is None:
        return None
    rest = limit - root.val
    if root.left is None and root.right is None:
        return None if rest > 0 else root
    root.left = sufficient_subset(root.left, rest)
    root.right = sufficient_subset(root.right, rest)
    return root if root.left or root.right else None   # lost all children: useless`, gen: '(rand_tree(R, R.randint(1, 10), lo=-3, hi=6), R.randint(-2, 10))', n: 40, ex: ['sufficient_subset([3, None, 2, None, 1], -1) == [3, None, 2, None, 1]', 'sufficient_subset([-1, 5, None, -2, -3], 6) == []'] }),

  h('Practice: paths that go down from anywhere', 'Practice: kahin se bhi neeche jaane wale paths'),
  fn({ en: 'Count the paths that only go **downwards** (starting and ending anywhere) with sum `target`. O(n) with prefix sums in a dictionary.', hi: 'Sirf **neeche** jaane wale (kahin se shuru, kahin khatam) sum `target` ke paths gino. Dictionary mein prefix sums se O(n).', sig: 'count_path_sums(root, target)', io: 'T',
    sol: c`from collections import defaultdict

def count_path_sums(root, target):
    seen = defaultdict(int, {0: 1})        # prefix sums on the way from the root

    def walk(t, total):
        if t is None:
            return 0
        total += t.val
        found = seen[total - target]
        seen[total] += 1
        found += walk(t.left, total) + walk(t.right, total)
        seen[total] -= 1                    # leave this branch
        return found

    return walk(root, 0)`, ref: c`def count_path_sums(root, target):
    def down(t, rest):
        return 0 if t is None else (t.val == rest) + down(t.left, rest - t.val) + down(t.right, rest - t.val)
    return 0 if root is None else down(root, target) + count_path_sums(root.left, target) + count_path_sums(root.right, target)`, gen: '(rand_tree(R, nmax=14, lo=-3, hi=3), R.randint(-3, 4))', n: 40, ex: ['count_path_sums([-1, -1, 1, None, None, -3, None, None, 1], 0) == 1', 'count_path_sums([2, None, 0, None, -3], 3) == 0'] }),
  fn({ en: 'A zigzag path goes down and alternates between left and right. Return the largest number of edges.', hi: 'Zigzag path neeche jaata hai aur left-right badalta rehta hai. Sabse zyada edges return karo.', sig: 'longest_zigzag(root)', one: true, io: 'T',
    sol: c`def longest_zigzag(root):
    def go(t, came_left, length):
        """length = edges of the zigzag that ends in t"""
        if t is None:
            return length - 1
        return max(go(t.left, True, 1 if came_left else length + 1),
                   go(t.right, False, length + 1 if came_left else 1))
    return max(go(root.left, True, 1), go(root.right, False, 1))`, ref: c`def longest_zigzag(root):
    def run(t, left):
        nxt = t.left if left else t.right
        return 0 if nxt is None else 1 + run(nxt, not left)
    def nodes(t):
        return [] if t is None else [t] + nodes(t.left) + nodes(t.right)
    return max(max(run(t, True), run(t, False)) for t in nodes(root))`, gen: 'rand_tree(R, R.randint(1, 14))', n: 40, ex: ['longest_zigzag([-4, 0, -8, None, 8, 0, None, None, None, -7]) == 2', 'longest_zigzag([-4, None, -6, None, -2]) == 1'] }),
  fn({ en: 'Return the number of nodes on the longest downward path where every value is exactly 1 more than its parent.', hi: 'Neeche jaane wale sabse lambe path ke nodes jisme har value apne parent se bilkul 1 zyada ho.', sig: 'longest_consecutive_path(root)', one: true, io: 'T',
    sol: c`def longest_consecutive_path(root):
    def go(t, wanted, length):
        if t is None:
            return length
        now = length + 1 if t.val == wanted else 1
        return max(length, go(t.left, t.val + 1, now), go(t.right, t.val + 1, now))
    return go(root, None, 0)`, ref: c`def longest_consecutive_path(root):
    best = 0
    def arm(t):
        nonlocal best
        if t is None:
            return 0
        a, b = arm(t.left), arm(t.right)
        here = 1 + max(a if t.left and t.left.val == t.val + 1 else 0, b if t.right and t.right.val == t.val + 1 else 0)
        best = max(best, here)
        return here
    arm(root)
    return best`, gen: 'rand_tree(R, nmax=14, lo=1, hi=4)', n: 40, ex: ['longest_consecutive_path([3, 4, 2, 2, 1, 2, 4, None, None, 3, None, 2]) == 2', 'longest_consecutive_path([2, 4, 3, None, 4, 3, 4]) == 3'] }),

  h('Practice: any two nodes', 'Practice: koi bhi do nodes'),
  fn({ en: 'Return the number of **edges** on the longest path between any two nodes. O(n).', hi: 'Kisi bhi do nodes ke beech sabse lambe path ki **edges** return karo. O(n).', sig: 'tree_diameter(root)', one: true, io: 'T',
    sol: c`def tree_diameter(root):
    best = 0

    def arm(t):
        nonlocal best
        if t is None:
            return 0
        a, b = arm(t.left), arm(t.right)
        best = max(best, a + b)
        return 1 + max(a, b)

    arm(root)
    return best`, ref: c`def tree_diameter(root):
    def h(t):
        return 0 if t is None else 1 + max(h(t.left), h(t.right))
    return 0 if root is None else max(h(root.left) + h(root.right), tree_diameter(root.left), tree_diameter(root.right))`, gen: 'rand_tree(R, nmax=14)', ex: ['tree_diameter([-2, 6, 3, 0, None, -5, 3, None, None, 3, -4]) == 5', 'tree_diameter([3, 7, -4, None, None, 6]) == 3'] }),
  fn({ en: 'Values are different. Return the **list of values** on a longest path, from its left end to its right end. (If several are longest, any one is accepted.)', hi: 'Values alag hain. Kisi sabse lambe path ki **values ki list**, left sire se right sire tak, return karo. (Kai ho to koi bhi chalega.)', sig: 'diameter_path(root)', one: true, io: 'T', mode: 'lambda g, w, a: isinstance(g, list) and len(g) == len(w) == len(set(g)) and set(g) <= set(a[0]) and (lambda nodes: all(any({x, y} == {v, nodes[(j - 1) // 2]} for j, v in enumerate(a[0]) if j and v is not None) for x, y in zip(g, g[1:])))([v for v in a[0] if v is not None])',
    starter: c`def diameter_path(root):
    pass
`,
    sol: c`def diameter_path(root):
    best = []

    def arm(t):
        """The longest way down from t, as a list that starts at t."""
        nonlocal best
        if t is None:
            return []
        a, b = arm(t.left), arm(t.right)
        if len(a) + len(b) + 1 > len(best):
            best = a[::-1] + [t.val] + b
        return [t.val] + max(a, b, key=len)

    arm(root)
    return best`, gen: '[None if v is None else i for i, v in enumerate(rand_tree(R, R.randint(1, 12)))]', ex: ['len(diameter_path([1, 2, 3, 4, 5])) == 4'] }),
  fn({ en: 'Return the largest sum of a (non-empty) path between any two nodes. Values can be negative.', hi: 'Kisi bhi do nodes ke beech (non-empty) path ka sabse bada sum. Values negative ho sakti hain.', sig: 'max_path_total(root)', one: true, io: 'T',
    sol: c`def max_path_total(root):
    best = float("-inf")

    def arm(t):
        nonlocal best
        if t is None:
            return 0
        a, b = max(0, arm(t.left)), max(0, arm(t.right))    # a harmful arm is dropped
        best = max(best, a + t.val + b)
        return t.val + max(a, b)

    arm(root)
    return best`, ref: c`def max_path_total(root):
    def down(t):
        return 0 if t is None else max(0, t.val + max(down(t.left), down(t.right)))
    def nodes(t):
        return [] if t is None else [t] + nodes(t.left) + nodes(t.right)
    return max(t.val + down(t.left) + down(t.right) for t in nodes(root))`, gen: 'rand_tree(R, R.randint(1, 14), lo=-9, hi=9)', n: 40, ex: ['max_path_total([3, 9, 4, None, -7, 2, None, None, None, -2]) == 18', 'max_path_total([1, 7, -5, None, None, 1]) == 8'] }),
  fn({ en: 'Return the number of edges of the longest path in which all nodes have the same value.', hi: 'Sabse lambe path ki edges jisme saare nodes ki value same ho.', sig: 'longest_univalue_path(root)', one: true, io: 'T',
    sol: c`def longest_univalue_path(root):
    best = 0

    def arm(t, parent_val):
        nonlocal best
        if t is None:
            return 0
        a, b = arm(t.left, t.val), arm(t.right, t.val)
        best = max(best, a + b)
        return 1 + max(a, b) if t.val == parent_val else 0

    arm(root, None)
    return best`, ref: c`def longest_univalue_path(root):
    def down(t, v):
        return 0 if t is None or t.val != v else 1 + max(down(t.left, v), down(t.right, v))
    def nodes(t):
        return [] if t is None else [t] + nodes(t.left) + nodes(t.right)
    return max((down(t.left, t.val) + down(t.right, t.val) for t in nodes(root)), default=0)`, gen: 'rand_tree(R, nmax=14, lo=1, hi=2)', n: 40, ex: ['longest_univalue_path([2, 2, 1, 2, None, 2, 1, 2, 1, None, None, 2]) == 3', 'longest_univalue_path([1, 2, 2, None, 1, 2, 2]) == 2'] }),
  fn({ en: 'Count the pairs of leaves whose distance is at most `limit`. Return from each subtree a list (or counter) of leaf distances.', hi: 'Leaves ke pairs gino jinki doori zyada se zyada `limit` ho. Har subtree se leaf dooriyon ki list (ya counter) return karo.', sig: 'good_leaf_pairs(root, limit)', io: 'T',
    sol: c`def good_leaf_pairs(root, limit):
    pairs = 0

    def leaves(t):
        """Distances from t's parent to all leaves below, if still useful."""
        nonlocal pairs
        if t is None:
            return []
        if t.left is None and t.right is None:
            return [1]
        a, b = leaves(t.left), leaves(t.right)
        pairs += sum(x + y <= limit for x in a for y in b)
        return [d + 1 for d in a + b if d + 1 < limit]

    leaves(root)
    return pairs`, ref: c`def good_leaf_pairs(root, limit):
    paths = []
    def go(t, path):
        if t:
            path = path + [id(t)]
            if not t.left and not t.right:
                paths.append(path)
            go(t.left, path)
            go(t.right, path)
    go(root, [])
    count = 0
    for i in range(len(paths)):
        for j in range(i):
            common = sum(x == y for x, y in zip(paths[i], paths[j]))
            count += len(paths[i]) + len(paths[j]) - 2 * common <= limit
    return count`, gen: '(rand_tree(R, R.randint(1, 14)), R.randint(1, 7))', n: 40, ex: ['good_leaf_pairs([-2, None, 7, -1, 4, None, None, None, -2], 6) == 1', 'good_leaf_pairs([4, -1, None, None, 3], 1) == 0'] }),
  fn({ en: 'Remove one edge so that the tree falls into two parts; the score is the product of the two sums. Return the largest score modulo 10⁹ + 7 (compare **before** taking the modulo).', hi: 'Ek edge hatao, tree do hisson mein toot-ta hai; score = dono jodon ka product. Sabse bada score 10⁹ + 7 modulo (compare modulo **se pehle** karo).', sig: 'max_split_product(root)', one: true, io: 'T',
    sol: c`def max_split_product(root):
    sums = []

    def total(t):
        if t is None:
            return 0
        s = t.val + total(t.left) + total(t.right)
        sums.append(s)
        return s

    whole = total(root)
    return max(s * (whole - s) for s in sums) % (10 ** 9 + 7)`, gen: 'rand_tree(R, R.randint(2, 12), lo=1)', ex: ['max_split_product([6, 1, 8, None, 6, None, 8, None, 9, 2, 7]) == 550', 'max_split_product([2, 4, 2, None, None, 2]) == 24'] }),
  fn({ en: 'Now for a **general** tree: `children[v]` lists the children of node v, node 0 is the root. Return the diameter in edges. Keep the two longest arms of every node.', hi: 'Ab **general** tree: `children[v]` node v ke children, node 0 root. Diameter edges mein return karo. Har node ki do sabse lambi baazu rakho.', sig: 'general_diameter(children)', one: true,
    sol: c`def general_diameter(children):
    best = 0
    order = [0]
    for v in order:
        order += children[v]
    arm = [0] * len(children)
    for v in reversed(order):                 # children before parents
        first = second = 0
        for w in children[v]:
            length = arm[w] + 1
            if length > first:
                first, second = length, first
            elif length > second:
                second = length
        arm[v] = first
        best = max(best, first + second)
    return best`, ref: c`def general_diameter(children):
    n = len(children)
    adj = [list(c) for c in children]
    for v in range(n):
        for w in children[v]:
            adj[w].append(v)
    best = 0
    for s in range(n):
        dist, q = {s: 0}, [s]
        for v in q:
            for w in adj[v]:
                if w not in dist:
                    dist[w] = dist[v] + 1
                    q.append(w)
        best = max(best, max(dist.values()))
    return best`, gen: '(lambda par: [[i for i in range(1, len(par)) if par[i] == v] for v in range(len(par))])([0] + [R.randint(0, i) for i in range(R.randint(0, 11))])', ex: ['general_diameter([[1, 2, 3], [], [4], [5], [], [6], []]) == 5', 'general_diameter([[]]) == 0'] }),

  h('Practice: exchange and rerooting', 'Practice: len-den aur rerooting'),
  fn({ en: 'The tree has n nodes and n coins in total; the value is the number of coins on a node. One move brings one coin over one edge. Return the fewest moves so that every node has exactly one coin.', hi: 'Tree mein n nodes aur kul n coins; value = node par coins. Ek move ek coin ko ek edge paar le jaata hai. Kam se kam moves return karo taaki har node par bilkul ek coin ho.', sig: 'distribute_coins(root)', one: true, io: 'T', hint: ['Let a function return the surplus of a subtree: coins − nodes. Exactly |surplus| coins must cross the edge above it.', 'Function subtree ka surplus return kare: coins − nodes. Upar wali edge ko bilkul |surplus| coins paar karte hain.'],
    sol: c`def distribute_coins(root):
    moves = 0

    def surplus(t):
        nonlocal moves
        if t is None:
            return 0
        a, b = surplus(t.left), surplus(t.right)
        moves += abs(a) + abs(b)
        return t.val + a + b - 1

    surplus(root)
    return moves`, gen: '(lambda t: (lambda idx, q: [None if v is None else sum(1 for x in q if x == i) for i, v in enumerate(t)])([i for i, v in enumerate(t) if v is not None], [R.choice([i for i, v in enumerate(t) if v is not None]) for v in t if v is not None]))(rand_tree(R, R.randint(1, 9)))', ex: ['distribute_coins([1, 0, 2, 3, 0, 0, 1, None, None, None, 1, 1]) == 4', 'distribute_coins([2, None, 0, 2, 1, 0, 1]) == 2'] }),
  fn({ en: 'A camera on a node watches the node itself, its parent and its children. Return the smallest number of cameras that watch all nodes. Greedy from the leaves: put a camera on the **parent** of an unwatched node.', hi: 'Node par laga camera khud node, uske parent aur children ko dekhta hai. Saare nodes dekhne ke liye kam se kam cameras return karo. Leaves se greedy: un-dekhe node ke **parent** par camera lagao.', sig: 'min_cameras(root)', one: true, io: 'T',
    sol: c`def min_cameras(root):
    cameras = 0
    ALONE, WATCHED, CAMERA = 0, 1, 2

    def state(t):
        nonlocal cameras
        if t is None:
            return WATCHED                     # an empty tree needs nothing
        kids = {state(t.left), state(t.right)}
        if ALONE in kids:
            cameras += 1
            return CAMERA
        return WATCHED if CAMERA in kids else ALONE

    return cameras + 1 if state(root) == ALONE else cameras`, ref: c`def min_cameras(root):
    nodes, nb = [], {}
    def go(t, par):
        if t:
            nodes.append(t)
            nb[id(t)] = {id(t)} | ({id(par)} if par else set()) | {id(k) for k in (t.left, t.right) if k}
            go(t.left, t)
            go(t.right, t)
    go(root, None)
    from itertools import combinations
    for k in range(1, len(nodes) + 1):
        for pick in combinations(nodes, k):
            if len(set().union(*[nb[id(t)] for t in pick])) == len(nodes):
                return k`, gen: 'rand_tree(R, R.randint(1, 9))', n: 40, ex: ['min_cameras([-5, -1, -8, None, None, 1, -9, -4, None, -3]) == 3', 'min_cameras([8, 7, -2, None, None, 5]) == 2'] }),
  fn({ en: 'The nodes are houses with money; two directly connected houses must not both be robbed. Return the largest amount. Return two numbers from every subtree: the best **with** and the best **without** its root.', hi: 'Nodes ghar hain jinme paisa hai; seedhe jude do gharon mein chori ek saath nahi ho sakti. Sabse badi rakam return karo. Har subtree se do numbers: root **ke saath** best aur root **ke bina** best.', sig: 'rob_tree(root)', one: true, io: 'T',
    sol: c`def rob_tree(root):
    def go(t):
        if t is None:
            return 0, 0
        with_l, without_l = go(t.left)
        with_r, without_r = go(t.right)
        return t.val + without_l + without_r, max(with_l, without_l) + max(with_r, without_r)
    return max(go(root))`, ref: c`def rob_tree(root):
    def best(t, allowed):
        if t is None:
            return 0
        skip = best(t.left, True) + best(t.right, True)
        return max(skip, t.val + best(t.left, False) + best(t.right, False)) if allowed else skip
    return best(root, True)`, gen: 'rand_tree(R, nmax=10, lo=0)', ex: ['rob_tree([7, 2, 9, 6, None, 6, 4, None, None, None, 4]) == 23', 'rob_tree([8, 8, 9, None, None, 8]) == 17'] }),
  fn({ en: 'A tree with n nodes 0…n−1 is given by its edges. Return for every node the sum of its distances to all others. O(n) with rerooting.', hi: 'n nodes 0…n−1 ka tree edges se diya hai. Har node ke liye baaki sabse dooriyon ka jod return karo. Rerooting se O(n).', sig: 'sum_of_distances(n, edges)',
    sol: c`def sum_of_distances(n, edges):
    near = [[] for _ in range(n)]
    for a, b in edges:
        near[a].append(b)
        near[b].append(a)
    parent, order = [-1] * n, [0]
    for v in order:                              # parents first
        for w in near[v]:
            if w != parent[v]:
                parent[w] = v
                order.append(w)
    size, answer = [1] * n, [0] * n
    for v in reversed(order[1:]):                # pass 1: upwards
        size[parent[v]] += size[v]
    answer[0] = sum(size) - n                    # each node counts once per ancestor
    for v in order[1:]:                          # pass 2: downwards
        answer[v] = answer[parent[v]] - size[v] + (n - size[v])
    return answer`, ref: c`def sum_of_distances(n, edges):
    near = [[] for _ in range(n)]
    for a, b in edges:
        near[a].append(b)
        near[b].append(a)
    out = []
    for s in range(n):
        dist, q = {s: 0}, [s]
        for v in q:
            for w in near[v]:
                if w not in dist:
                    dist[w] = dist[v] + 1
                    q.append(w)
        out.append(sum(dist.values()))
    return out`, gen: '(lambda n: (n, [[R.randint(0, i - 1), i] for i in range(1, n)]))(R.randint(1, 10))', ex: ['sum_of_distances(5, [[0, 1], [0, 2], [0, 3], [3, 4]]) == [5, 8, 8, 6, 9]', 'sum_of_distances(3, [[0, 1], [0, 2]]) == [2, 3, 3]'] }),
  fn({ en: 'Values are different; `start` is a value in the tree. Return the values of all nodes at distance exactly k from it, in any order. Remember the parents first, then search in all three directions.', hi: 'Values alag hain; `start` tree ki ek value. Usse bilkul k doori wale saare nodes ki values, kisi bhi kram mein, return karo. Pehle parents yaad karo, phir teeno dishaon mein khojo.', sig: 'distance_k(root, start, k)', io: 'T', mode: 'sorted',
    sol: c`def distance_k(root, start, k):
    near = {}                                    # value -> neighbours (parent and children)

    def link(t, parent):
        if t:
            near[t.val] = [x.val for x in (parent, t.left, t.right) if x]
            link(t.left, t)
            link(t.right, t)

    link(root, None)
    seen, ring = {start}, [start]
    for _ in range(k):
        ring = [w for v in ring for w in near[v] if w not in seen]
        seen.update(ring)
    return ring`, gen: '(lambda t: (t, R.choice([v for v in t if v is not None]), R.randint(0, 5)))([None if v is None else i for i, v in enumerate(rand_tree(R, R.randint(1, 12)))])', cases: '[([0, 1, 2, 3, 4, None, 6, None, 8], 4, 3), ([0, 1, None, 3, 4], 0, 5)]' }),
  fn({ en: 'An infection starts at the node with value `start` (values are different) and spreads each minute to all direct neighbours. After how many minutes is the whole tree infected?', hi: 'Infection value `start` wale node se shuru (values alag) aur har minute saare seedhe padosiyon mein failta hai. Kitne minute baad poora tree infected?', sig: 'infection_time(root, start)', io: 'T',
    sol: c`def infection_time(root, start):
    longest = 0

    def go(t):
        """(height in nodes, distance to the start node if it is in here else None)"""
        nonlocal longest
        if t is None:
            return 0, None
        (a, da), (b, db) = go(t.left), go(t.right)
        if t.val == start:
            longest = max(longest, a, b)
            return 1 + max(a, b), 0
        if da is not None:
            longest = max(longest, da + 1 + b)         # up from start, then down the other side
            return 1 + max(a, b), da + 1
        if db is not None:
            longest = max(longest, db + 1 + a)
            return 1 + max(a, b), db + 1
        return 1 + max(a, b), None

    go(root)
    return longest`, ref: c`def infection_time(root, start):
    near = {}
    def link(t, parent):
        if t:
            near[t.val] = [x.val for x in (parent, t.left, t.right) if x]
            link(t.left, t)
            link(t.right, t)
    link(root, None)
    dist, q = {start: 0}, [start]
    for v in q:
        for w in near[v]:
            if w not in dist:
                dist[w] = dist[v] + 1
                q.append(w)
    return max(dist.values())`, gen: '(lambda t: (t, R.choice([v for v in t if v is not None])))([None if v is None else i for i, v in enumerate(rand_tree(R, R.randint(1, 12)))])', n: 40, ex: ['infection_time([0, 1, 2, None, None, 5, 6, None, None, 9], 1) == 4', 'infection_time([0, 1, None, None, 4], 0) == 2'] }),
  prog({ en: '**Longest cable.** The first line is n, the next n − 1 lines contain `a b w`: a cable of length w between the computers a and b (numbered from 1; the network is a tree). Print the largest total cable length between two computers.', hi: '**Sabse lambi cable.** Pehli line n, agli n − 1 lines mein `a b w`: computers a aur b ke beech w length ki cable (1 se number; network tree hai). Do computers ke beech sabse badi kul cable length print karo.',
    sol: c`n = int(input())
near = [[] for _ in range(n + 1)]
for _ in range(n - 1):
    a, b, w = map(int, input().split())
    near[a].append((b, w))
    near[b].append((a, w))

def farthest(start):
    dist = {start: 0}
    stack = [start]
    while stack:
        v = stack.pop()
        for w, length in near[v]:
            if w not in dist:
                dist[w] = dist[v] + length
                stack.append(w)
    end = max(dist, key=dist.get)
    return end, dist[end]

one_end, _ = farthest(1)              # the farthest node from anywhere is an end of a diameter
print(farthest(one_end)[1])`, inputs: ['5\n1 2 3\n2 3 4\n2 4 10\n1 5 6', '1'], gen: '(lambda n: "\\n".join([str(n)] + [f"{R.randint(1, i - 1)} {i} {R.randint(1, 20)}" for i in range(2, n + 1)]))(R.randint(1, 9))' }),
);
