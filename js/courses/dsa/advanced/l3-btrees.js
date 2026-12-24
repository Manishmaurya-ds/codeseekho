// DSA › Memory, flows and hard problems › 3. B-trees. Original lesson for CodeSeekho.
import { c, p, h, tip, warn, ex, quiz, mcq, fn, cls, prog, lesson } from '../kit.js';

const withRun = (stub, sol, runner) => ({
  starter: `${stub.trim()}\n\n\n# test helper: leave this part as it is\n${runner.trim()}\n`,
  sol: `${sol.trim()}\n\n\n${runner.trim()}`,
});

// a random (4,8) tree of the given depth; keys are 1, 2, 3, … in order
const FOUR_EIGHT = c`(lambda it, f: f(f, it, R.randint(0, 1), True))(iter(range(1, 10 ** 6)), lambda f, it, d, top: (lambda s, last: [[x[1] for x in s], [x[0] for x in s] + [last] if d else []])([(f(f, it, d - 1, False) if d else None, next(it)) for _ in range(R.randint(1 if top else 3, 7))], f(f, it, d - 1, False) if d else None))`;

const RULES = c`def rules_hold(tree, a, b):
    if tree == [[], []]:
        return True

    def depth(node, low, high, top):
        keys, children = node
        line = [low] + keys + [high]
        if not (1 if top else a - 1) <= len(keys) <= b - 1 or any(x >= y for x, y in zip(line, line[1:])):
            return None
        if not children:
            return 0
        if len(children) != len(keys) + 1:
            return None
        depths = {depth(ch, line[i], line[i + 1], False) for i, ch in enumerate(children)}
        return None if len(depths) > 1 or None in depths else 1 + depths.pop()

    return depth(tree, float("-inf"), float("inf"), True) is not None`;

const GROW = c`def split(node):
    """An overfull node becomes left half, middle key, right half."""
    keys, children = node
    m = len(keys) // 2
    return [keys[:m], children[:m + 1]], keys[m], [keys[m + 1:], children[m + 1:]]

def insert(node, k, d):
    """Returns None, or (left, key, right) if the node had to be split."""
    keys, children = node
    i = sum(x < k for x in keys)                 # in which gap does k belong?
    if i < len(keys) and keys[i] == k:
        return None
    if children:
        parts = insert(children[i], k, d)
        if parts:
            left, middle, right = parts
            keys.insert(i, middle)
            children[i:i + 1] = [left, right]
    else:
        keys.insert(i, k)
    return split(node) if len(keys) == d else None`;

export default lesson('b-trees', 'B-trees: search trees for the disk', 'B-trees: disk ke liye search trees',
  p(`A bank has one billion accounts on disk. A balanced binary search tree has 30 levels, so a search needs 30 walks to the disk, 10 ms each: a third of a second for **one** account. Too slow.

But each walk brings a whole **block** of maybe 4000 bytes, and the binary tree uses only one key of it! The idea: make the nodes as **fat** as a block. A node with 200 children has 199 keys. Then 4 levels are enough for 200⁴ = 1.6 billion accounts. And the root stays in memory, so there are only **three** walks.

Such trees are in every database (MySQL, PostgreSQL, SQLite) and in most file systems. You use them each time you open a file.`,
    `Bank ke ek arab accounts disk par hain. Balanced binary search tree ke 30 levels, to ek search mein disk ke 30 chakkar, har ek 10 ms: **ek** account ke liye ek tihai second. Bahut slow.

Par har chakkar ek poora **block** laata hai, shayad 4000 bytes, aur binary tree uski sirf ek key use karta hai! Idea: nodes ko block jitna **mota** banao. 200 bachchon wale node mein 199 keys. Tab 200⁴ = 1.6 arab accounts ke liye 4 levels kaafi. Aur root memory mein rehta hai, to sirf **teen** chakkar.

Aise trees har database (MySQL, PostgreSQL, SQLite) aur zyadatar file systems mein hain. Har baar file kholte waqt tum inhe use karte ho.`),
  h('The rules of an (a, b) tree', '(a, b) tree ke niyam'),
  p(`You know the (2,4) tree from the section on search trees. The general version has two numbers a and b:

- Every node has at most **b** children.
- Every node except the root has at least **a** children; the root at least 2 (if it is no leaf).
- A node with c children has c − 1 keys, sorted; the children lie in the gaps between the keys.
- All leaves are on the same level.
- **2 ≤ a ≤ (b + 1) / 2**. Why? When a node becomes too full (b + 1 children), it is cut into two halves, and each half must still have at least a children.

A **B-tree of order d** is the (a, b) tree with a = ⌈d/2⌉ and b = d. The order is chosen so that one node just fits into one block. So every block (except the root) is always at least half full.

Height: at most about log n / log a. For a = 100 and a billion keys: less than 5.`,
    `(2,4) tree tum search trees section se jaante ho. General version mein do numbers a aur b:

- Har node ke zyada se zyada **b** bachche.
- Root ke alaawa har node ke kam se kam **a** bachche; root ke kam se kam 2 (agar leaf nahi).
- c bachchon wale node mein c − 1 sorted keys; bachche keys ke beech ki jagahon mein.
- Saare leaves ek hi level par.
- **2 ≤ a ≤ (b + 1) / 2**. Kyun? Node zyada bhar jaaye (b + 1 bachche) to do aadhon mein kat-ta hai, aur har aadhe mein phir bhi kam se kam a bachche hone chahiye.

**Order d ka B-tree** = (a, b) tree jisme a = ⌈d/2⌉ aur b = d. Order aisa chunte hain ki ek node theek ek block mein aaye. To har block (root chhodkar) hamesha kam se kam aadha bhara.

Height: zyada se zyada lagbhag log n / log a. a = 100 aur ek arab keys par: 5 se kam.`),
  h('Insert: split upwards', 'Insert: upar ki taraf split'),
  p(`1. Search the key; you end in a leaf. Put the key there.
2. If the node now has too many keys (d keys in a tree of order d), **split** it: the middle key goes **up** to the parent, the left and right halves become two nodes.
3. Now the parent may be too full: split it too, and so on. If the root is split, a new root with one key is born. Only then the tree grows, and it grows **at the top**, so all leaves stay on one level.`,
    `1. Key search karo; leaf par khatam. Key wahan daalo.
2. Ab node mein zyada keys hain (order d ke tree mein d keys)? **Split** karo: beech ki key **upar** parent mein, baayan aur daayan aadha do nodes.
3. Ab parent zyada bhar sakta hai: use bhi split karo, aur aage. Root split ho to ek key wala naya root janam leta hai. Tree sirf tab badhta hai, aur **upar** badhta hai, isliye saare leaves ek level par rehte hain.`),
  ex('A B-tree of order 5 grows', 'Order 5 ka B-tree badhta hai', c`${GROW}

root = [[], []]                                  # [keys, children]
for k in (14, 3, 27, 8, 31, 19, 45, 6, 22, 38, 11, 50, 17, 29, 41, 33, 48):
    parts = insert(root, k, 5)
    if parts:
        left, middle, right = parts
        root = [[middle], [left, right]]
        print(f"after {k}: the root was split, new root key {middle}")

def show(node, level=0):
    print("    " * level, node[0])
    for child in node[1]:
        show(child, level + 1)

show(root)`,
    `- Order 5: at most 5 children, at most 4 keys. With the fifth key the node is cut.
- The recursion brings the split upwards by itself: \`insert\` returns the three parts to the parent.
- Every node on the way is read once and written at most once: O(height) transfers.`,
    `- Order 5: zyada se zyada 5 bachche, 4 keys. Paanchvi key par node kat-ta hai.
- Recursion split ko khud upar le jaata hai: \`insert\` teen hisse parent ko lautata hai.
- Raaste ka har node ek baar padha, zyada se zyada ek baar likha: O(height) transfers.`),
  h('Delete: borrow or fuse', 'Delete: udhaar ya jodna'),
  p(`1. If the key is in an inner node, swap it with its predecessor (the largest key in the subtree to its left). That one lies in a leaf. So we always delete from a leaf.
2. If the node still has at least a − 1 keys, we are done.
3. Otherwise look at a direct brother. Has he more than a − 1 keys? Then **borrow**: his nearest key goes up to the parent, the parent's key between you two comes down to you (and his nearest child moves over).
4. If no brother can give anything, **fuse**: you + the key between you in the parent + the brother become one node. It has (a − 1) + 1 + (a − 2) = 2a − 2 keys, which is allowed because 2a − 1 ≤ b. The parent has lost a key: repeat the check there.
5. If the root loses its last key, its only child becomes the root, and the tree is one level lower.`,
    `1. Key andar ke node mein ho to use predecessor (baayein subtree ki sabse badi key) se badlo. Wo leaf mein hai. To hum hamesha leaf se delete karte hain.
2. Node mein ab bhi kam se kam a − 1 keys: kaam khatam.
3. Warna seedhe bhai ko dekho. Uske paas a − 1 se zyada keys? **Udhaar lo**: uski sabse paas wali key upar parent mein, parent ki tum dono ke beech wali key neeche tumhare paas (aur uska sabse paas wala bachcha idhar).
4. Koi bhai kuch nahi de sakta to **jodo**: tum + parent ki beech wali key + bhai = ek node. Usme (a − 1) + 1 + (a − 2) = 2a − 2 keys, jo allowed hai kyunki 2a − 1 ≤ b. Parent ki ek key kam hui: wahan phir check karo.
5. Root ki aakhri key chali jaaye to uska akela bachcha root ban jaata hai, aur tree ek level chhota.`),
  h('Variants you will meet', 'Variants jo milenge'),
  p(`- **B+ tree**: all records lie in the leaves; the inner nodes hold only signposts; the leaves are linked like a list. So "all orders from Monday to Friday" = one search, then walk along the leaves. This is what databases really use.
- **Fuller blocks.** Instead of splitting at once, first give keys to the brothers. Only if **all** k brothers are full, split and spread the keys of k full blocks evenly over k + 1 blocks. Then every block is about k / (k + 1) full. A node has at least about d/2 children, so with a large d that is nearly 100 % instead of 50 %.
- **B-skip list.** A skip list with 2 as branching factor jumps from block to block at every step. Let a key rise to the next level only with chance 1/B instead of 1/2, and keep B neighbours of a level in one block (between ⌈d/2⌉ and d nodes; split when too full, fuse when too empty, as in a B-tree). Expected height: log n / log B.
- **Red-black trees for (4,8).** A (2,4) node is a black node with up to two red children. Allow **two reds in a row** (never three), and demand that both children of every black node except the root are red. Then a black node and its red descendants hold 1 + 2 = 3 up to 1 + 2 + 4 = 7 keys: exactly a (4,8) node.
- **Groups (union–find) on disk.** Every group is a tree with fat nodes, whose leaves are the members and which has links to the parents. *find*: walk up, log n / log B blocks. *union*: hang the lower tree into the taller one at the right level, and split upwards like an insertion.`,
    `- **B+ tree**: saare records leaves mein; andar ke nodes mein sirf raasta batane wali keys; leaves list ki tarah jude. To "Monday se Friday ke saare orders" = ek search, phir leaves par chalo. Databases sach mein yahi use karte hain.
- **Zyada bhare blocks.** Turant split ke bajaye pehle bhaiyon ko keys do. Jab **saare** k bhai bhare hon tabhi split, aur k bhare blocks ki keys k + 1 blocks mein barabar baanto. Tab har block lagbhag k / (k + 1) bhara. Node ke kam se kam lagbhag d/2 bachche hote hain, to bade d par 50 % ki jagah lagbhag 100 %.
- **B-skip list.** 2 branching factor wali skip list har kadam par block badalti hai. Key ko agle level par 1/2 ke bajaye 1/B chance se bhejo, aur level ke B padosi ek block mein rakho (⌈d/2⌉ se d nodes; zyada bhare to split, kam ho to jodo, B-tree ki tarah). Expected height: log n / log B.
- **(4,8) ke liye red-black trees.** (2,4) node ek black node hai jiske do tak red bachche. **Do red lagatar** allowed karo (teen kabhi nahi), aur root ke alaawa har black node ke dono bachche red hone chahiye. Tab black node aur uske red descendants mein 1 + 2 = 3 se 1 + 2 + 4 = 7 keys: theek ek (4,8) node.
- **Disk par groups (union–find).** Har group mote nodes wala tree, jiske leaves members hain aur parents ke links hain. *find*: upar chalo, log n / log B blocks. *union*: chhote tree ko bade mein sahi level par latkao, aur insertion ki tarah upar split karo.`),
  tip(`Inside a node you search with **binary search**: log₂ d steps in memory. Over all levels: (log n / log d) · log d = log n comparisons, just as in a binary tree. The B-tree doesn't save comparisons, it saves **walks to the disk**.`,
    `Node ke andar **binary search**: memory mein log₂ d kadam. Saare levels par: (log n / log d) · log d = log n comparisons, binary tree jitne hi. B-tree comparisons nahi bachata, **disk ke chakkar** bachata hai.`),
  quiz(
    mcq('In a tree all nodes except the root have between 4 and 7 children. For which (a, b) is it certainly a valid (a, b) tree?', 'Ek tree mein root ke alaawa saare nodes ke 4 se 7 bachche. Kis (a, b) ke liye ye pakka valid (a, b) tree hai?', ['(3, 7)', '(5, 9)', '(4, 6)', '(1, 8)'], 0, 'We need 2 ≤ a ≤ 4, b ≥ 7 and a ≤ (b + 1) / 2. For (3, 7): 3 ≤ 4.', '2 ≤ a ≤ 4, b ≥ 7 aur a ≤ (b + 1) / 2 chahiye. (3, 7): 3 ≤ 4.'),
    mcq('The same tree: for which orders d is it a valid B-tree of order d?', 'Wahi tree: kin orders d ke liye ye order d ka valid B-tree hai?', [['7 and 8', '7 aur 8'], ['only 7', 'sirf 7'], ['4, 5, 6, 7', '4, 5, 6, 7'], ['8 and 9', '8 aur 9']], 0, 'd ≥ 7 and ⌈d/2⌉ ≤ 4. For 9: ⌈9/2⌉ = 5, too much.', 'd ≥ 7 aur ⌈d/2⌉ ≤ 4. 9 ke liye: ⌈9/2⌉ = 5, zyada.'),
    mcq('Where does a B-tree grow in height?', 'B-tree ki height kahan badhti hai?', [['At the root', 'Root par'], ['At the leaves', 'Leaves par'], ['Anywhere', 'Kahin bhi']], 0, 'Only a split of the root makes a new level.', 'Sirf root ka split naya level banata hai.'),
    mcq('Searching inside a node of order d takes log d steps. The running time of a whole search?', 'Order d ke node ke andar search log d steps leta hai. Poore search ka running time?', ['O(log n)', 'O(d · log n)', 'O(log n / log d)', 'O(log d)'], 0, 'log n / log d levels, log d each: the d cancels out.', 'log n / log d levels, har ek log d: d kat jaata hai.'),
    mcq('Why must a ≤ (b + 1) / 2 hold?', 'a ≤ (b + 1) / 2 kyun chahiye?', [['Both halves of a split node need at least a children', 'Split node ke dono aadhon ko kam se kam a bachche chahiye'], ['Otherwise the keys are not sorted', 'Warna keys sorted nahi'], ['To save memory', 'Memory bachane ke liye']], 0, 'A node is split when it has b + 1 children.', 'Node tab split hota hai jab b + 1 bachche hon.'),
    mcq('Two reds in a row are allowed, three are not, and both children of a black node (not the root) are red. The most keys in one black node with its reds?', 'Do red lagatar allowed, teen nahi, aur black node (root nahi) ke dono bachche red. Ek black node aur uske reds mein zyada se zyada keys?', ['7', '3', '4', '8'], 0, '1 + 2 + 4: a node with 8 children.', '1 + 2 + 4: 8 bachchon wala node.'),
  ),

  h('Practice: rules and sizes', 'Practice: niyam aur sizes'),
  fn({ en: 'All nodes except the root have between `low` and `high` children, and both numbers occur. Return the sorted list of all pairs (a, b) with b ≤ `top` for which this is a valid (a, b) tree.', hi: 'Root ke alaawa saare nodes ke `low` se `high` bachche, aur dono numbers aate hain. b ≤ `top` wale saare pairs (a, b) sorted return karo jinke liye ye valid (a, b) tree hai.', sig: 'ab_pairs(low, high, top)',
    sol: c`def ab_pairs(low, high, top):
    return [(a, b) for a in range(2, low + 1) for b in range(high, top + 1) if 2 * a <= b + 1]`, gen: '(lambda x: (x, x + R.randint(0, 6), x + R.randint(0, 12)))(R.randint(2, 7))', ex: ['ab_pairs(4, 7, 8) == [(2, 7), (2, 8), (3, 7), (3, 8), (4, 7), (4, 8)]', 'ab_pairs(3, 4, 4) == [(2, 4)]'] }),
  fn({ en: 'Same tree: return the sorted list of all orders d for which it is a valid B-tree of order d.', hi: 'Wahi tree: wo saare orders d sorted return karo jinke liye ye order d ka valid B-tree hai.', sig: 'btree_orders(low, high)',
    sol: c`def btree_orders(low, high):
    return list(range(high, 2 * low + 1))            # d >= high and ceil(d / 2) <= low`, ref: c`def btree_orders(low, high):
    return [d for d in range(1, 100) if d >= high and (d + 1) // 2 <= low]`, gen: '(lambda x: (x, x + R.randint(0, 9)))(R.randint(2, 9))', ex: ['btree_orders(4, 7) == [7, 8]', 'btree_orders(2, 5) == []'] }),
  fn({ en: '**The right order.** A block has `block` bytes, a key `key` bytes, a link to a child `link` bytes. A node with d children holds d − 1 keys and d links. Return the largest order d that fits.', hi: '**Sahi order.** Block `block` bytes, key `key` bytes, bachche ka link `link` bytes. d bachchon wale node mein d − 1 keys aur d links. Sabse bada fit hone wala order d return karo.', sig: 'largest_order(block, key, link)',
    sol: c`def largest_order(block, key, link):
    return (block + key) // (key + link)`, ref: c`def largest_order(block, key, link):
    d = 1
    while d * key + (d + 1) * link <= block:
        d += 1
    return d`, gen: '(R.randint(200, 5000), R.randint(1, 40), R.randint(1, 16))', ex: ['largest_order(4096, 8, 8) == 256', 'largest_order(100, 10, 10) == 5'] }),
  fn({ en: '**How many levels?** n ≥ 1 keys in a B-tree of order d ≥ 3. Return `(fewest, most)` possible levels. Fullest: every node has d − 1 keys. Emptiest: the root 1 key, all others ⌈d/2⌉ − 1.', hi: '**Kitne levels?** n ≥ 1 keys order d ≥ 3 ke B-tree mein. Mumkin levels `(kam se kam, zyada se zyada)` return karo. Sabse bhara: har node d − 1 keys. Sabse khaali: root 1 key, baaki ⌈d/2⌉ − 1.', sig: 'level_range(n, d)',
    sol: c`def level_range(n, d):
    fewest = 1
    while d ** fewest - 1 < n:                      # h full levels hold d^h - 1 keys
        fewest += 1
    a, most = (d + 1) // 2, 1
    while 2 * a ** most - 1 <= n:                   # h levels need at least 2 a^(h-1) - 1 keys
        most += 1
    return fewest, most`, ref: c`def level_range(n, d):
    a = (d + 1) // 2
    ok = []
    for h in range(1, 40):
        nodes, lo, hi, w, m = 0, 0, 0, 1, 1
        for i in range(h):
            lo += w * (1 if i == 0 else a - 1)
            w = 2 if i == 0 else w * a
            hi += m * (d - 1)
            m *= d
        if lo <= n <= hi:
            ok.append(h)
    return ok[0], ok[-1]`, gen: '(R.randint(1, 10 ** R.randint(1, 9)), R.randint(3, 60))', ex: ['level_range(10 ** 9, 200) == (4, 5)', 'level_range(1, 3) == (1, 1)'] }),
  fn({ en: 'A tree is a nested list `[keys, children]` (a leaf has `[]` as children; an empty tree is `[[], []]`). Is it a valid (a, b) tree?', hi: 'Tree nested list `[keys, children]` hai (leaf ke children `[]`; khaali tree `[[], []]`). Kya ye valid (a, b) tree hai?', sig: 'is_ab_tree(tree, a, b)',
    sol: c`def is_ab_tree(tree, a, b):
    if tree == [[], []]:
        return True
    leaf_levels = set()

    def good(node, low, high, level):
        keys, children = node
        line = [low] + keys + [high]
        if any(x >= y for x, y in zip(line, line[1:])):
            return False
        if not (2 if level == 0 else a) <= len(keys) + 1 <= b:
            return False
        if not children:
            leaf_levels.add(level)
            return True
        return len(children) == len(keys) + 1 and all(good(ch, line[i], line[i + 1], level + 1) for i, ch in enumerate(children))

    return good(tree, float("-inf"), float("inf"), 0) and len(leaf_levels) == 1`, gen: `(${FOUR_EIGHT}, *R.choice([(4, 8), (4, 7), (3, 6), (2, 8), (4, 9)]))`, ex: ['is_ab_tree([[10], [[[1, 5], []], [[20, 30], []]]], 3, 5) == True', 'is_ab_tree([[10], [[[1, 12], []], [[20, 30], []]]], 3, 5) == False', 'is_ab_tree([[10], [[[1], []], [[20, 30], []]]], 3, 5) == False'] }),

  h('Practice: search and insert', 'Practice: search aur insert'),
  fn({ en: 'Search the key k. Return `(found, reads)`: is it in the tree, and how many nodes did you have to read (also the root)?', hi: 'Key k search karo. `(found, reads)` return karo: tree mein hai kya, aur kitne nodes padhne pade (root bhi)?', sig: 'read_nodes(tree, k)',
    sol: c`from bisect import bisect_left

def read_nodes(tree, k):
    reads = 0
    while True:
        keys, children = tree
        reads += 1
        i = bisect_left(keys, k)
        if i < len(keys) and keys[i] == k:
            return True, reads
        if not children:
            return False, reads
        tree = children[i]`, gen: `(${FOUR_EIGHT}, R.randint(0, 40))`, ex: ['read_nodes([[10, 20], [[[3, 7], []], [[12], []], [[25, 30], []]]], 12) == (True, 2)', 'read_nodes([[5], []], 6) == (False, 1)'] }),
  fn({ en: '**Grow it yourself.** Insert the keys one after the other into an empty B-tree of order d ≥ 3 (a key that is already there: nothing happens). A node with d keys is split, the key at place d // 2 goes up. Return the tree as a nested list.', hi: '**Khud ugao.** Keys ek-ek karke order d ≥ 3 ke khaali B-tree mein daalo (key pehle se ho: kuch nahi). d keys wala node split hota hai, jagah d // 2 wali key upar jaati hai. Tree nested list mein return karo.', sig: 'grow_btree(keys, d)',
    sol: c`${GROW}

def grow_btree(numbers, d):
    root = [[], []]
    for k in numbers:
        parts = insert(root, k, d)
        if parts:
            root = [[parts[1]], [parts[0], parts[2]]]
    return root`.replace('def grow_btree(numbers', 'def grow_btree(keys').replace('in numbers:', 'in keys:'), gen: '(rand_list(R, R.randint(0, 30), 1, 60), R.randint(3, 7))', ex: ['grow_btree([5, 2, 8], 3) == [[5], [[[2], []], [[8], []]]]', 'grow_btree([1, 2, 3], 5) == [[1, 2, 3], []]'] }),
  fn({ en: '**Count the disk transfers.** Start with an empty B-tree of order d (splitting rule as above). `ops`: k > 0 inserts the key k, −k searches it. Every node on the way down costs one **read** (also the root). In an insertion each node that is changed or newly made costs one **write**. A key that is already there: only reads. Return `(reads, writes)`.', hi: '**Disk transfers gino.** Order d ke khaali B-tree se shuru (split ka niyam upar wala). `ops`: k > 0 key k insert, −k search. Neeche jaate har node ka ek **read** (root bhi). Insertion mein har badla ya naya bana node ek **write**. Key pehle se ho: sirf reads. `(reads, writes)` return karo.', sig: 'disk_report(d, ops)',
    sol: c`def disk_report(d, ops):
    root, reads, writes = [[], []], 0, 0

    def insert(node, k):
        nonlocal reads, writes
        keys, children = node
        reads += 1
        i = sum(x < k for x in keys)
        if i < len(keys) and keys[i] == k:
            return None
        if children:
            parts = insert(children[i], k)
            if not parts:
                return None                             # nothing changed here
            keys.insert(i, parts[1])
            children[i:i + 1] = [parts[0], parts[2]]
        else:
            keys.insert(i, k)
        if len(keys) < d:
            writes += 1
            return None
        writes += 2                                     # both halves
        m = d // 2
        return [keys[:m], children[:m + 1]], keys[m], [keys[m + 1:], children[m + 1:]]

    for op in ops:
        if op > 0:
            parts = insert(root, op)
            if parts:
                root = [[parts[1]], [parts[0], parts[2]]]
                writes += 1                             # the new root
        else:
            node = root
            while True:
                reads += 1
                keys, children = node
                if -op in keys or not children:
                    break
                node = children[sum(x < -op for x in keys)]
    return reads, writes`, gen: '(R.randint(3, 6), [R.choice([1, 1, 1, -1]) * R.randint(1, 40) for _ in range(R.randint(0, 40))])', ex: ['disk_report(3, [5, 2, 8, -2]) == (5, 5)', 'disk_report(4, []) == (0, 0)'] }),
  cls({ name: 'ABTreeMap', en: '**The complete sorted map in an (a, b) tree.** `ABTreeMap(a, b)` with 2 ≤ a ≤ (b + 1)/2. `set(k, v)`, `get(k)` (None if missing), `delete(k)` → True/False, `size()`, `items()` sorted, `first()`, `last()`, `floor(k)` (largest key ≤ k), `ceiling(k)` (smallest key ≥ k), all → key or None, `between(low, high)`: the items with low ≤ key < high, and `ok()`: all rules hold (given). Keep the tree as nested lists in `self._root`.', hi: '**(a, b) tree mein poora sorted map.** `ABTreeMap(a, b)`, 2 ≤ a ≤ (b + 1)/2. `set(k, v)`, `get(k)` (na ho to None), `delete(k)` → True/False, `size()`, `items()` sorted, `first()`, `last()`, `floor(k)` (sabse badi key ≤ k), `ceiling(k)` (sabse chhoti key ≥ k), sab → key ya None, `between(low, high)`: low ≤ key < high wale items, aur `ok()`: saare niyam sahi (diya hua). Tree `self._root` mein nested lists mein rakho.',
    starter: c`${RULES}


class ABTreeMap:
    def __init__(self, a, b):
        self._a, self._b = a, b
        self._root = [[], []]                 # [keys, children]
        self._value = {}                      # key -> value

    def ok(self):
        def count(node):
            return len(node[0]) + sum(count(ch) for ch in node[1])
        return rules_hold(self._root, self._a, self._b) and count(self._root) == self.size()
`,
    sol: c`${RULES}


from bisect import bisect_left, bisect_right

class ABTreeMap:
    def __init__(self, a, b):
        self._a, self._b = a, b
        self._root = [[], []]                 # [keys, children]
        self._value = {}                      # key -> value

    def ok(self):
        def count(node):
            return len(node[0]) + sum(count(ch) for ch in node[1])
        return rules_hold(self._root, self._a, self._b) and count(self._root) == self.size()

    def size(self):
        return len(self._value)

    def get(self, k):
        return self._value.get(k)

    # ---- insert ----
    def set(self, k, v):
        if k not in self._value:
            parts = self._insert(self._root, k)
            if parts:
                self._root = [[parts[1]], [parts[0], parts[2]]]
        self._value[k] = v

    def _insert(self, node, k):
        keys, children = node
        i = bisect_left(keys, k)
        if children:
            parts = self._insert(children[i], k)
            if parts:
                keys.insert(i, parts[1])
                children[i:i + 1] = [parts[0], parts[2]]
        else:
            keys.insert(i, k)
        if len(keys) == self._b:                                     # b + 1 children: too many
            m = self._b // 2
            return [keys[:m], children[:m + 1]], keys[m], [keys[m + 1:], children[m + 1:]]

    # ---- delete ----
    def delete(self, k):
        if k not in self._value:
            return False
        del self._value[k]
        self._remove(self._root, k)
        if not self._root[0] and self._root[1]:
            self._root = self._root[1][0]                            # one level less
        return True

    def _remove(self, node, k):
        keys, children = node
        i = bisect_left(keys, k)
        if not children:
            keys.pop(i)
            return
        if i < len(keys) and keys[i] == k:                           # take the predecessor instead
            leaf = children[i]
            while leaf[1]:
                leaf = leaf[1][-1]
            keys[i] = k = leaf[0][-1]
        self._remove(children[i], k)
        if len(children[i][0]) < self._a - 1:
            self._repair(node, i)

    def _repair(self, node, i):
        keys, children = node
        poor = children[i]
        if i > 0 and len(children[i - 1][0]) >= self._a:             # borrow from the left brother
            rich = children[i - 1]
            poor[0].insert(0, keys[i - 1])
            keys[i - 1] = rich[0].pop()
            if rich[1]:
                poor[1].insert(0, rich[1].pop())
        elif i < len(keys) and len(children[i + 1][0]) >= self._a:   # borrow from the right brother
            rich = children[i + 1]
            poor[0].append(keys[i])
            keys[i] = rich[0].pop(0)
            if rich[1]:
                poor[1].append(rich[1].pop(0))
        else:                                                        # fuse j and j + 1
            j = i - 1 if i else 0
            x, y = children[j], children[j + 1]
            children[j:j + 2] = [[x[0] + [keys.pop(j)] + y[0], x[1] + y[1]]]

    # ---- order ----
    def _walk(self, node, low, high):
        """All keys k with low <= k < high; skips subtrees that lie outside."""
        keys, children = node
        i, j = bisect_left(keys, low), bisect_left(keys, high)
        for t in range(i, j + 1):
            if children:
                yield from self._walk(children[t], low, high)
            if t < j:
                yield keys[t]

    def between(self, low, high):
        return [(k, self._value[k]) for k in self._walk(self._root, low, high)] if low < high else []

    def items(self):
        return self.between(float("-inf"), float("inf"))

    def _near(self, k, left):
        best, node = None, self._root
        while True:
            keys, children = node
            if left:
                i = bisect_right(keys, k)
                best = keys[i - 1] if i else best
            else:
                i = bisect_left(keys, k)
                best = keys[i] if i < len(keys) else best
            if not children:
                return best
            node = children[i]

    def floor(self, k):
        return self._near(k, True)

    def ceiling(self, k):
        return self._near(k, False)

    def first(self):
        return self.ceiling(float("-inf"))

    def last(self):
        return self.floor(float("inf"))`,
    ops: '[[(2, 3), ("set", 5, "a"), ("set", 2, "b"), ("set", 8, "c"), ("items",), ("floor", 7), ("ceiling", 6), ("delete", 5), ("delete", 5), ("ok",), ("between", 2, 8), ("first",), ("last",), ("size",)], [(3, 5), ("first",), ("floor", 1), ("items",), ("ok",), ("delete", 1)]]',
    n: 60, gen: '[R.choice([(2, 3), (2, 4), (3, 5), (3, 6), (4, 8), (2, 7)])] + [("set", k, R.randint(1, 9)) for k in rand_list(R, R.randint(0, 40), 1, 40)] + [("ok",)] + [x for _ in range(30) for x in ([("delete", R.randint(1, 40))] if R.random() < .7 else [R.choice([("floor", R.randint(0, 41)), ("ceiling", R.randint(0, 41)), ("get", R.randint(1, 40)), ("set", R.randint(1, 40), 0)]), ("ok",)])] + [("ok",), ("items",), ("size",), ("first",), ("last",), ("between", R.randint(1, 20), R.randint(15, 41))]' }),

  h('Practice: variants', 'Practice: variants'),
  fn({ en: '**Ask the brothers first.** `blocks`: the blocks of one parent, each a sorted list with at most `cap` keys, and all keys sorted from left to right. Put x into the last block whose first key is ≤ x (else the first block). If that block is now too full: spread **all** keys evenly over the same number of blocks if they fit, otherwise over one block more. "Evenly": sizes differ by at most 1, larger ones first. Return the new blocks.', hi: '**Pehle bhaiyon se poochho.** `blocks`: ek parent ke blocks, har ek sorted list, zyada se zyada `cap` keys, aur saari keys baayen se daayen sorted. x ko us aakhri block mein daalo jiski pehli key ≤ x (warna pehle block mein). Block ab zyada bhara ho to **saari** keys utne hi blocks mein barabar baanto agar aa jaayein, warna ek zyada block mein. "Barabar": sizes mein zyada se zyada 1 ka farq, bade pehle. Naye blocks return karo.', sig: 'spread_insert(blocks, cap, x)',
    sol: c`def spread_insert(blocks, cap, x):
    blocks = [row[:] for row in blocks]
    i = max([0] + [j for j, row in enumerate(blocks) if row[0] <= x])
    blocks[i] = sorted(blocks[i] + [x])
    if len(blocks[i]) <= cap:
        return blocks
    keys = [k for row in blocks for k in row]
    k = len(blocks) if len(keys) <= cap * len(blocks) else len(blocks) + 1
    small, extra = divmod(len(keys), k)
    out, start = [], 0
    for j in range(k):
        size = small + (j < extra)
        out.append(keys[start:start + size])
        start += size
    return out`, gen: '(lambda cap, k: (lambda q: ([q[i * cap:i * cap + (R.randint(max(1, cap - 1), cap) if R.random() < .5 else cap)] for i in range(k)], cap, R.randint(0, 99)))(sorted(R.sample(range(1, 99), cap * k))))(R.randint(2, 5), R.randint(1, 4))', ex: ['spread_insert([[1, 2, 3], [5, 6]], 3, 4) == [[1, 2, 3], [4, 5, 6]]', 'spread_insert([[1, 2, 3], [5, 6, 7]], 3, 4) == [[1, 2, 3], [4, 5], [6, 7]]'] }),
  fn({ en: '**From a (4,8) tree to colours.** Turn the multiway tree `[keys, children]` into a binary tree `[key, colour, left, right]` ("black"/"red", empty = None) with the new rules: the keys of one node become a small tree; the key at place len // 2 of the row is the root of the small tree and black, then the halves in the same way, all red. The children of the node hang below, in order.', hi: '**(4,8) tree se colours.** Multiway tree `[keys, children]` ko binary tree `[key, colour, left, right]` ("black"/"red", khaali = None) mein badlo, naye niyam ke saath: ek node ki keys ek chhota tree; line ki jagah len // 2 wali key chhote tree ka root aur black, phir aadhe isi tarah, sab red. Node ke bachche neeche kram mein latakte hain.', sig: 'paint_tree(tree)', one: true,
    sol: c`def paint_tree(tree):
    if tree is None:
        return None
    keys, children = tree
    children = children or [None] * (len(keys) + 1)

    def build(low, high, colour):                     # the keys low … high - 1; child i lies before key i
        if low == high:
            return paint_tree(children[low])
        m = (low + high) // 2
        return [keys[m], colour, build(low, m, "red"), build(m + 1, high, "red")]

    return build(0, len(keys), "black")`, gen: FOUR_EIGHT, n: 25, ex: ['paint_tree([[1, 2, 3], []]) == [2, "black", [1, "red", None, None], [3, "red", None, None]]', 'paint_tree([[5], []]) == [5, "black", None, None]'] }),
  fn({ en: '**B-skip list.** Level 0 holds all n keys 1 … n, level i those divisible by dⁱ (so about one of d goes up). Each level is stored in blocks of d keys (the last one may be smaller). Return the list of block counts per level, up to the last level that isn\'t empty.', hi: '**B-skip list.** Level 0 mein saari n keys 1 … n, level i mein dⁱ se divide hone wali (to lagbhag d mein se ek upar). Har level d keys ke blocks mein (aakhri chhota ho sakta hai). Har level ke blocks ki ginti ki list, aakhri non-empty level tak, return karo.', sig: 'bskip_levels(n, d)',
    sol: c`def bskip_levels(n, d):
    out = []
    while n:
        out.append(-(-n // d))
        n //= d
    return out`, ref: c`def bskip_levels(n, d):
    out, i = [], 0
    while True:
        k = sum(x % d ** i == 0 for x in range(1, n + 1))
        if not k:
            return out
        out.append((k + d - 1) // d)
        i += 1`, gen: '(R.randint(1, 1500), R.randint(2, 12))', ex: ['bskip_levels(1000, 10) == [100, 10, 1, 1]', 'bskip_levels(3, 5) == [1]'] }),
  fn({ en: '**B+ tree: range scan.** `leaves`: the linked leaf blocks (non-empty sorted lists, all keys increasing). Return `(keys, blocks)`: all keys with low ≤ key ≤ high, and the number of leaf blocks read. Reading begins with the last leaf whose first key is ≤ low (else the first leaf) and stops as soon as a key > high was seen or the list ends.', hi: '**B+ tree: range scan.** `leaves`: jude hue leaf blocks (non-empty sorted lists, saari keys badhti hui). `(keys, blocks)` return karo: low ≤ key ≤ high wali keys, aur padhe gaye leaf blocks. Padhna us aakhri leaf se shuru jiski pehli key ≤ low (warna pehla leaf) aur rukta hai jaise hi > high wali key dikhe ya list khatam.', sig: 'range_scan(leaves, low, high)',
    sol: c`from bisect import bisect_right

def range_scan(leaves, low, high):
    b = max(0, bisect_right([row[0] for row in leaves], low) - 1)       # the job of the inner nodes
    out, blocks = [], 0
    while b < len(leaves):
        blocks += 1
        for k in leaves[b]:
            if k > high:
                return out, blocks
            if k >= low:
                out.append(k)
        b += 1
    return out, blocks`, gen: '(lambda q, s: ([q[i:i + s] for i in range(0, len(q), s)], *sorted([R.randint(0, 60), R.randint(0, 60)])))(sorted(R.sample(range(1, 60), R.randint(1, 25))), R.randint(1, 5))', ex: ['range_scan([[1, 4], [7, 9], [12, 15]], 5, 9) == ([7, 9], 3)', 'range_scan([[1, 4], [7, 9]], 2, 3) == ([], 1)'] }),
  fn({ en: '**Groups in fat trees (hard).** Write the class `BlockGroups(n, b)`, b ≥ 4, for the members 0 … n − 1. Each group is a tree with links to the parent: all members lie at the same depth, a node has at most b children, and at least ⌈b/2⌉ unless it is a root. `find(x)`: the root; `union(x, y)` → False if they are together already; `steps(x)`: number of links from x to the root. The helper checks that no member has more than 1 + log(n/2) / log ⌈b/2⌉ steps.', hi: '**Mote trees mein groups (hard).** Class `BlockGroups(n, b)`, b ≥ 4, members 0 … n − 1. Har group parent links wala tree: saare members ek hi depth par, node ke zyada se zyada b bachche, aur root na ho to kam se kam ⌈b/2⌉. `find(x)`: root; `union(x, y)` → pehle se saath hon to False; `steps(x)`: x se root tak links. Helper check karta hai ki kisi member ke 1 + log(n/2) / log ⌈b/2⌉ se zyada steps na hon.', sig: 'run(n, b, pairs)',
    ...withRun(c`class BlockGroups:
    def __init__(self, n, b):
        pass

    def find(self, x):
        pass

    def union(self, x, y):
        pass

    def steps(self, x):
        pass`, c`class Node:
    def __init__(self, level):
        self.kids, self.up, self.level = [], None, level


class BlockGroups:
    def __init__(self, n, b):
        self._a, self._b = (b + 1) // 2, b
        self._leaf = [Node(0) for _ in range(n)]

    def find(self, x):
        v = self._leaf[x]
        while v.up:
            v = v.up
        return v

    def steps(self, x):
        v, k = self._leaf[x], 0
        while v.up:
            v, k = v.up, k + 1
        return k

    def union(self, x, y):
        r, s = self.find(x), self.find(y)
        if r is s:
            return False
        if r.level < s.level:
            r, s = s, r                                  # r is at least as tall
        if r.level == s.level:
            top = Node(r.level + 1)
            self._take(top, [r])
            self._hang(top, s)
            if len(top.kids) == 1:                       # s was melted into r
                r.up = None
        else:
            v = r
            while v.level > s.level + 1:
                v = v.kids[-1]
            self._hang(v, s)
        return True

    def _take(self, v, kids):
        v.kids += kids
        for k in kids:
            k.up = v

    def _hang(self, v, s):
        """Put the tree s below v, on the level just under v."""
        last = v.kids[-1]
        if s.level and min(len(s.kids), len(last.kids)) < self._a:
            self._take(last, s.kids)                     # too thin on its own: melt it into the neighbour
            if len(last.kids) > self._b:
                self._split(last)
            return
        self._take(v, [s])
        if len(v.kids) > self._b:
            self._split(v)

    def _split(self, v):
        half = Node(v.level)
        m = len(v.kids) // 2
        moved, v.kids = v.kids[m:], v.kids[:m]
        self._take(half, moved)
        if v.up is None:
            self._take(Node(v.level + 1), [v])
        self._take(v.up, [half])
        if len(v.up.kids) > self._b:
            self._split(v.up)`, c`from math import log

def run(n, b, pairs):
    groups = BlockGroups(n, b)
    answers = [groups.union(x, y) for x, y in pairs]
    limit = 1 + log(max(n, 2) / 2) / log((b + 1) // 2) + 1e-9
    assert all(groups.steps(x) <= limit for x in range(n)), "a member is too deep"
    same = [groups.find(x) is groups.find(0) for x in range(n)]
    return answers, same`), ref: c`def run(n, b, pairs):
    name = list(range(n))
    out = []
    for x, y in pairs:
        p, q = name[x], name[y]
        out.append(p != q)
        name = [p if z == q else z for z in name]
    return out, [z == name[0] for z in name]`, gen: '(lambda n: (n, R.randint(4, 7), [(R.randrange(n), R.randrange(n)) for _ in range(R.randint(0, 2 * n))]))(R.randint(1, 60))', n: 60, ex: ['run(4, 4, [(0, 1), (2, 3), (1, 0)]) == ([True, True, False], [True, True, False, False])'] }),
  prog({ en: '**OPPE-style: library index.** Read the order d, then one line with book numbers. Insert them into a B-tree of order d (rule as above). Print the tree level by level: one line per level, the nodes separated by ` | `, the keys by spaces.', hi: '**OPPE-style: library index.** Order d, phir ek line mein book numbers padho. Order d ke B-tree mein daalo (niyam upar wala). Tree level by level print karo: har level ek line, nodes ` | ` se, keys space se alag.',
    sol: c`d = int(input())
numbers = list(map(int, input().split()))

def insert(node, k):
    keys, children = node
    i = sum(x < k for x in keys)
    if k in keys:
        return None
    if children:
        parts = insert(children[i], k)
        if parts:
            keys.insert(i, parts[1])
            children[i:i + 1] = [parts[0], parts[2]]
    else:
        keys.insert(i, k)
    if len(keys) == d:
        m = d // 2
        return [keys[:m], children[:m + 1]], keys[m], [keys[m + 1:], children[m + 1:]]

root = [[], []]
for k in numbers:
    parts = insert(root, k)
    if parts:
        root = [[parts[1]], [parts[0], parts[2]]]

level = [root]
while level:
    print(" | ".join(" ".join(map(str, keys)) for keys, _ in level))
    level = [child for _, children in level for child in children]`, inputs: ['4\n10 20 30 40 50 60 70', '3\n5'], gen: 'f"{R.randint(3, 6)}\\n" + " ".join(map(str, R.sample(range(1, 100), R.randint(1, 25))))' }),
);
