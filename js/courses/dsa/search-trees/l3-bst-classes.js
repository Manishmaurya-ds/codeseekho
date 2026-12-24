// DSA › Search trees › 3. Building your own sorted dictionary. Original lesson for CodeSeekho.
import { c, p, h, tip, warn, ex, quiz, mcq, out, fn, cls, prog, lesson } from '../kit.js';
import { BST } from './l1-bst-basics.js';

const withRun = (stub, sol, runner) => ({
  starter: `${stub.trim()}\n\n\n# test helper: leave this part as it is\n${runner.trim()}\n`,
  sol: `${sol.trim()}\n\n\n${runner.trim()}`,
});

export default lesson('bst-classes', 'Your own sorted dictionary: a map built from a search tree', 'Apni sorted dictionary: search tree se bana map',
  p(`Python's \`dict\` answers "what is stored under k?" in O(1). But ask it "which key comes after k?" and it must look at **all** keys. A **sorted map** answers both kinds of questions. Its operations:

| Operation | Meaning |
|---|---|
| \`m[k] = v\`, \`m[k]\`, \`del m[k]\` | as in a dictionary |
| \`first()\`, \`last()\` | smallest and largest key |
| \`before(k)\`, \`after(k)\` | next smaller, next larger key |
| \`range(a, b)\` | all entries with a ≤ key < b |

Real uses: timetables ("the next train after 14:05"), leaderboards, price lists in an exchange, booking calendars, database indexes.

In this lesson we build one from a search tree and extend it step by step: ranks, constant-time neighbours, duplicates.`,
    `Python ka \`dict\` "k ke neeche kya hai?" O(1) mein batata hai. Par poochho "k ke baad kaunsi key?" to use **saari** keys dekhni padti hain. **Sorted map** dono tarah ke sawaalon ka jawab deta hai. Uske operations:

| Operation | Matlab |
|---|---|
| \`m[k] = v\`, \`m[k]\`, \`del m[k]\` | dictionary jaisa |
| \`first()\`, \`last()\` | sabse chhoti aur sabse badi key |
| \`before(k)\`, \`after(k)\` | agli chhoti, agli badi key |
| \`range(a, b)\` | a ≤ key < b wali saari entries |

Asli use: timetable ("14:05 ke baad agli train"), leaderboards, exchange ki price lists, booking calendars, database indexes.

Is lesson mein hum search tree se ek banate hain aur kadam-kadam badhate hain: ranks, constant-time padosi, duplicates.`),
  ex('A small sorted map', 'Chhota sorted map', c`class SortedMap:
    class _Node:
        __slots__ = "key", "value", "left", "right"

        def __init__(self, key, value):
            self.key, self.value, self.left, self.right = key, value, None, None

    def __init__(self):
        self._root, self._size = None, 0

    def __len__(self):
        return self._size

    def __setitem__(self, key, value):
        parent, node = None, self._root
        while node and node.key != key:
            parent, node = node, node.left if key < node.key else node.right
        if node:
            node.value = value                       # the key exists: only a new value
            return
        self._size += 1
        new = self._Node(key, value)
        if parent is None:
            self._root = new
        elif key < parent.key:
            parent.left = new
        else:
            parent.right = new

    def __getitem__(self, key):
        node = self._root
        while node and node.key != key:
            node = node.left if key < node.key else node.right
        if node is None:
            raise KeyError(key)
        return node.value

    def __iter__(self):
        def walk(t):
            if t:
                yield from walk(t.left)
                yield t.key
                yield from walk(t.right)
        return walk(self._root)

    def after(self, key):
        best, node = None, self._root
        while node:
            if node.key > key:
                best, node = node.key, node.left     # a candidate; maybe there is a closer one
            else:
                node = node.right
        return best

trains = SortedMap()
for time, city in [("14:05", "Patna"), ("09:30", "Delhi"), ("18:45", "Pune"), ("11:20", "Agra")]:
    trains[time] = city
print(list(trains), len(trains))
nxt = trains.after("12:00")
print("next train:", nxt, trains[nxt])`,
    `- The special methods \`__setitem__\`, \`__getitem__\`, \`__iter__\`, \`__len__\` let us use square brackets, \`for\`, \`list\` and \`len\` as with a dictionary.
- Loops instead of recursion: a long chain can't cause a RecursionError when searching.
- Times written as \`"HH:MM"\` compare correctly as strings. Keys can be anything with a \`<\`.`,
    `- Khaas methods \`__setitem__\`, \`__getitem__\`, \`__iter__\`, \`__len__\` se square brackets, \`for\`, \`list\` aur \`len\` dictionary jaise chalte hain.
- Recursion ki jagah loops: lambi chain par search karte waqt RecursionError nahi.
- \`"HH:MM"\` mein likhe times string ki tarah sahi compare hote hain. Key kuch bhi ho sakti hai jisme \`<\` chale.`),

  h('Ranks: store the size of every subtree', 'Ranks: har subtree ka size rakho'),
  p(`"Which key has index 500?" "How many keys are between a and b?" With an additional number in every node, the **size of its subtree**, both questions need only one walk down:

- **at_index(i)**: let s be the size of the left subtree. i < s: go left. i = s: this is it. i > s: go right with i − s − 1.
- **index_of(k)**: go down and add up s + 1 every time you turn right.
- **count_range(a, b)** = index of b − index of a.

The price: insert and delete must correct the sizes along their path. Rotations (next lesson) must repair two sizes. This is called **augmenting** a tree: any value that a node can calculate from its children (size, height, sum, maximum) can be stored like this.`,
    `"Index 500 par kaunsi key hai?" "a aur b ke beech kitni keys?" Har node mein ek extra number, **uske subtree ka size**, ho to dono sawaal ek baar neeche jaane mein hal:

- **at_index(i)**: s left subtree ka size. i < s: left. i = s: yahi hai. i > s: right, i − s − 1 ke saath.
- **index_of(k)**: neeche jao aur har baar right mudne par s + 1 jodo.
- **count_range(a, b)** = b ka index − a ka index.

Keemat: insert aur delete ko apne raaste ke sizes theek karne padte hain. Rotations (agla lesson) ko do sizes. Ise tree ko **augment** karna kehte hain: jo value node apne children se nikaal sake (size, height, sum, maximum), aise rakhi ja sakti hai.`),
  tip(`Constant-time \`before\` and \`after\`: let every node also be a member of a **doubly linked list** in sorted order. A new leaf goes into the list directly before or after its parent; deleting is the usual unlinking.`,
    `Constant-time \`before\` aur \`after\`: har node ko sorted kram ki **doubly linked list** ka bhi member banao. Naya leaf list mein apne parent ke theek pehle ya baad jaata hai; delete wahi aam unlinking.`),
  warn(`Copying the predecessor's **key** into a node with two children is short, but dangerous if somebody holds a reference to the predecessor node: their reference now points to a dead node, and the reference to the "deleted" node suddenly shows another key. Safe libraries relink nodes instead of copying contents.`,
    `Do children wale node mein predecessor ki **key** copy karna chhota code hai, par khatarnak jab kisi ke paas predecessor node ka reference ho: uska reference ab mare hue node par hai, aur "deleted" node ka reference achanak doosri key dikhata hai. Surakshit libraries content copy karne ki jagah nodes ke links badalti hain.`),
  quiz(
    mcq('A program calls `after` again and again to list s neighbouring keys. One call costs up to O(h). What is the total cost?', 'Program s padosi keys ke liye baar-baar `after` bulata hai. Ek call O(h) tak. Kul kharcha?', [['O(s + h): together the calls walk along each edge at most twice', 'O(s + h): sab calls milkar har edge par zyada se zyada do baar chalti hain'], ['O(s · h), and nothing better', 'O(s · h), isse behtar nahi'], ['O(n)', 'O(n)']], 0, 'With parent links, the steps form one connected piece of the walk around the tree. (Searching from the root every time would really cost O(s · h).)', 'Parent links ke saath kadam tree ke chakkar ka ek juda hua hissa hain. (Har baar root se khojna sach mein O(s · h) hota.)'),
    mcq('If `before` and `after` take O(1), how long does it take to delete a node that you already hold?', '`before` aur `after` O(1) hon, to haath mein pakde node ko delete karne mein kitna time?', ['O(1)', 'O(h)', 'O(log n)', 'O(n)'], 0, 'The only slow step was finding the predecessor; everything else changes a few links. (With subtree sizes it is O(h) again.)', 'Dheema kadam sirf predecessor dhoondhna tha; baaki kuch links hain. (Subtree sizes ho to phir O(h).)'),
    mcq('Which of these can NOT be kept up to date by looking only at the two children?', 'Kaunsi cheez sirf dono children dekhkar up-to-date nahi rakhi ja sakti?', [['the depth of the node', 'node ki depth'], ['the size of the subtree', 'subtree ka size'], ['the largest key in the subtree', 'subtree ki sabse badi key'], ['the sum of the values in the subtree', 'subtree ki values ka jod']], 0, 'The depth depends on what is above. One rotation at the root would change it for all nodes.', 'Depth upar wale par depend karti hai. Root par ek rotation saare nodes ki badal deta.'),
    mcq('We store a reference to the node with the smallest key. When does `delete` have to change it?', 'Hum sabse chhoti key ke node ka reference rakhte hain. `delete` ko ise kab badalna padta hai?', [['Only when the smallest key itself is deleted: then its successor becomes the first', 'Sirf jab sabse chhoti key khud delete ho: tab uska successor pehla banta hai'], ['Always', 'Hamesha'], ['When the root is deleted', 'Jab root delete ho'], ['Never', 'Kabhi nahi']], 0, 'And `insert` changes it when the new key is smaller than the present first one. Rotations don\'t change any key, so balanced trees need no extra work.', 'Aur `insert` tab badalta hai jab nayi key abhi ki pehli se chhoti ho. Rotations koi key nahi badalti, isliye balanced trees ko extra kaam nahi.'),
  ),

  h('Practice: the complete map', 'Practice: poora map'),
  cls({ name: 'TreeMap', en: '**The complete sorted map.** `set(k, v)`; `get(k)` (`KeyError`); `delete(k)` (`KeyError`); `contains(k)`; `size()`; `first()` and `last()` as `(key, value)` or None; `before(k)` and `after(k)` as (key, value) of the next smaller / larger key or None (k need not exist); `items()` sorted; `items_down()` in reverse; `range(a, b)`: entries with a ≤ key < b, where None means "no limit". Build it from linked nodes, without `sorted`, `dict` or `bisect`.', hi: '**Poora sorted map.** `set(k, v)`; `get(k)` (`KeyError`); `delete(k)` (`KeyError`); `contains(k)`; `size()`; `first()` aur `last()`: `(key, value)` ya None; `before(k)` aur `after(k)`: agli chhoti / badi key ka (key, value) ya None (k hona zaroori nahi); `items()` sorted; `items_down()` ulta; `range(a, b)`: a ≤ key < b wali entries, None yaani "koi limit nahi". Linked nodes se banao, `sorted`, `dict` ya `bisect` ke bina.', forbid: ['sorted', 'bisect', 'dict'],
    starter: c`class TreeMap:
    def __init__(self):
        self._root = None
        self._size = 0
`,
    sol: c`class _Node:
    def __init__(self, key, value):
        self.key, self.value, self.left, self.right = key, value, None, None


class TreeMap:
    def __init__(self):
        self._root = None
        self._size = 0

    def _find(self, k):
        t = self._root
        while t and t.key != k:
            t = t.left if k < t.key else t.right
        return t

    def set(self, k, v):
        parent, t = None, self._root
        while t and t.key != k:
            parent, t = t, t.left if k < t.key else t.right
        if t:
            t.value = v
            return
        self._size += 1
        if parent is None:
            self._root = _Node(k, v)
        elif k < parent.key:
            parent.left = _Node(k, v)
        else:
            parent.right = _Node(k, v)

    def get(self, k):
        t = self._find(k)
        if t is None:
            raise KeyError(k)
        return t.value

    def contains(self, k):
        return self._find(k) is not None

    def delete(self, k):
        if not self.contains(k):
            raise KeyError(k)

        def cut(t, k):
            if k < t.key:
                t.left = cut(t.left, k)
            elif k > t.key:
                t.right = cut(t.right, k)
            elif t.left is None:
                return t.right
            elif t.right is None:
                return t.left
            else:
                p = t.left
                while p.right:
                    p = p.right
                t.key, t.value = p.key, p.value
                t.left = cut(t.left, p.key)
            return t

        self._root = cut(self._root, k)
        self._size -= 1

    def size(self):
        return self._size

    def _end(self, side):
        t = self._root
        while t and getattr(t, side):
            t = getattr(t, side)
        return (t.key, t.value) if t else None

    def first(self):
        return self._end("left")

    def last(self):
        return self._end("right")

    def before(self, k):
        best, t = None, self._root
        while t:
            if t.key < k:
                best, t = t, t.right
            else:
                t = t.left
        return (best.key, best.value) if best else None

    def after(self, k):
        best, t = None, self._root
        while t:
            if t.key > k:
                best, t = t, t.left
            else:
                t = t.right
        return (best.key, best.value) if best else None

    def range(self, a, b):
        out = []

        def walk(t):
            if t is None:
                return
            if a is None or a < t.key:
                walk(t.left)
            if (a is None or a <= t.key) and (b is None or t.key < b):
                out.append((t.key, t.value))
            if b is None or t.key < b:
                walk(t.right)

        walk(self._root)
        return out

    def items(self):
        return self.range(None, None)

    def items_down(self):
        return self.items()[::-1]`,
    ops: '[[(), ("first",), ("set", 5, "e"), ("set", 2, "b"), ("set", 8, "h"), ("set", 2, "B"), ("size",), ("get", 2), ("get", 3), ("before", 5), ("after", 5), ("after", 8), ("before", 4), ("range", 2, 8), ("range", None, 5), ("range", 3, None), ("delete", 5), ("delete", 5), ("items",), ("items_down",), ("last",)]]',
    gen: '[()] + [R.choice([("set", R.randint(0, 20), i), ("set", R.randint(0, 20), i), ("set", R.randint(0, 20), i), ("delete", R.randint(0, 20)), ("get", R.randint(0, 20)), ("contains", R.randint(0, 20)), ("before", R.randint(0, 20)), ("after", R.randint(0, 20)), ("range", R.randint(0, 10), R.randint(8, 21)), ("first",), ("last",)]) for i in range(30)] + [("size",), ("items",), ("items_down",)]' }),
  fn({ en: '**One search is enough.** `m.setdefault(k, d)` returns the value of k; if k is missing, it first stores d. The simple way (try `get`, then `set`) searches twice for a new key. The class `Tree` is given. Write `setdefault(tree, k, d)` that searches only **once**. The helper counts the comparisons `<`; a second search is noticed.', hi: '**Ek khoj kaafi hai.** `m.setdefault(k, d)` k ki value deta hai; k na ho to pehle d rakhta hai. Saada tareeka (`get`, phir `set`) nayi key ke liye do baar khojta hai. Class `Tree` diya hai. `setdefault(tree, k, d)` likho jo sirf **ek baar** khoje. Helper `<` comparisons ginta hai; doosri khoj pakdi jaati hai.', sig: 'run(keys, k)',
    ...withRun(c`class Node:
    def __init__(self, key, value):
        self.key, self.value, self.left, self.right = key, value, None, None


class Tree:
    root = None


def setdefault(tree, k, d):
    pass`, c`class Node:
    def __init__(self, key, value):
        self.key, self.value, self.left, self.right = key, value, None, None


class Tree:
    root = None


def setdefault(tree, k, d):
    parent, node, went_left = None, tree.root, False
    while node:
        if k < node.key:
            parent, node, went_left = node, node.left, True
        elif node.key < k:
            parent, node, went_left = node, node.right, False
        else:
            return node.value                     # found
    new = Node(k, d)                              # we already stand in the right place
    if parent is None:
        tree.root = new
    elif went_left:
        parent.left = new
    else:
        parent.right = new
    return d`, c`class Counted:
    """A number that counts how often it is compared."""
    count = 0

    def __init__(self, x):
        self.x = x

    def __lt__(self, other):
        Counted.count += 1
        return self.x < other.x

    def __gt__(self, other):
        Counted.count += 1
        return self.x > other.x

    def __eq__(self, other):
        return isinstance(other, Counted) and self.x == other.x

    __hash__ = None


def run(keys, k):
    tree, depth = Tree(), {}
    for x in keys:
        setdefault(tree, Counted(x), "v%d" % x)
    node, steps = tree.root, 0
    while node:
        steps += 1
        if node.key.x == k:
            break
        node = node.left if k < node.key.x else node.right
    Counted.count = 0
    first = setdefault(tree, Counted(k), "new")
    cheap = Counted.count <= 2 * steps
    second = setdefault(tree, Counted(k), "other")

    def inorder(t):
        return inorder(t.left) + [t.key.x] + inorder(t.right) if t else []
    return first, second, inorder(tree.root), cheap`), gen: '(R.sample(range(15), R.randint(1, 8)), R.randint(0, 14))', ex: ['run([5, 2, 8], 6) == ("new", "new", [2, 5, 6, 8], True)', 'run([5, 2, 8], 2) == ("v2", "v2", [2, 5, 8], True)'] }),
  cls({ name: 'RankTree', en: '**Ranks in O(h).** Every node stores the size of its subtree. `add(k)` → True, or False if k exists; `remove(k)` → True/False; `at_index(i)` → key with index i (0 = smallest, `IndexError` outside); `index_of(k)` → its index (`KeyError` if missing); `count_range(a, b)` → number of keys with a ≤ key < b, **without** listing them.', hi: '**O(h) mein ranks.** Har node apne subtree ka size rakhta hai. `add(k)` → True, k ho to False; `remove(k)` → True/False; `at_index(i)` → index i wali key (0 = sabse chhoti, bahar ho to `IndexError`); `index_of(k)` → uska index (na ho to `KeyError`); `count_range(a, b)` → a ≤ key < b wali keys ki ginti, unhe list kiye **bina**.',
    starter: c`class RankTree:
    def __init__(self):
        self._root = None
`,
    sol: c`class _Node:
    def __init__(self, key):
        self.key, self.left, self.right, self.size = key, None, None, 1


def _size(t):
    return t.size if t else 0


class RankTree:
    def __init__(self):
        self._root = None

    def _contains(self, k):
        t = self._root
        while t and t.key != k:
            t = t.left if k < t.key else t.right
        return t is not None

    def add(self, k):
        if self._contains(k):
            return False

        def put(t):
            if t is None:
                return _Node(k)
            t.size += 1                              # the new key ends up below t
            if k < t.key:
                t.left = put(t.left)
            else:
                t.right = put(t.right)
            return t

        self._root = put(self._root)
        return True

    def remove(self, k):
        if not self._contains(k):
            return False

        def cut(t, k):
            if t.key == k:
                if t.left is None or t.right is None:
                    return t.left or t.right
                p = t.left
                while p.right:
                    p = p.right
                t.key = p.key
                t.left = cut(t.left, p.key)
            elif k < t.key:
                t.left = cut(t.left, k)
            else:
                t.right = cut(t.right, k)
            t.size = 1 + _size(t.left) + _size(t.right)
            return t

        self._root = cut(self._root, k)
        return True

    def at_index(self, i):
        if not 0 <= i < _size(self._root):
            raise IndexError(i)
        t = self._root
        while i != _size(t.left):
            if i < _size(t.left):
                t = t.left
            else:
                i -= _size(t.left) + 1
                t = t.right
        return t.key

    def _smaller(self, k):
        """How many keys are smaller than k?"""
        count, t = 0, self._root
        while t:
            if t.key < k:
                count += _size(t.left) + 1
                t = t.right
            else:
                t = t.left
        return count

    def index_of(self, k):
        if not self._contains(k):
            raise KeyError(k)
        return self._smaller(k)

    def count_range(self, a, b):
        return max(0, self._smaller(b) - self._smaller(a))`,
    ops: '[[(), ("at_index", 0), ("add", 50), ("add", 20), ("add", 70), ("add", 20), ("add", 60), ("at_index", 2), ("index_of", 70), ("index_of", 55), ("count_range", 20, 70), ("remove", 50), ("remove", 51), ("at_index", 1), ("count_range", 0, 100), ("at_index", 3)]]',
    gen: '[()] + [R.choice([("add", R.randint(0, 25)), ("add", R.randint(0, 25)), ("remove", R.randint(0, 25)), ("at_index", R.randint(0, 8)), ("index_of", R.randint(0, 25)), ("count_range", R.randint(0, 25), R.randint(0, 26))]) for _ in range(35)]' }),
  cls({ name: 'ThreadedTree', en: '**Neighbours in O(1).** Every node also has the links `prev` and `next` to its neighbours in sorted order, and the tree remembers its first node. `insert(k)` (nothing happens if k exists), `delete(k)` → True/False, `first()` → smallest key or None in O(1), `after(k)`, `before(k)` → neighbouring key or None, read from the links (`KeyError` if k is missing), `forward()` and `backward()` → lists made by following only `next` / `prev` links.', hi: '**O(1) mein padosi.** Har node mein sorted kram ke padosiyon ke links `prev` aur `next` bhi hain, aur tree apna pehla node yaad rakhta hai. `insert(k)` (k ho to kuch nahi), `delete(k)` → True/False, `first()` → O(1) mein sabse chhoti key ya None, `after(k)`, `before(k)` → links se padhi padosi key ya None (k na ho to `KeyError`), `forward()` aur `backward()` → sirf `next` / `prev` links follow karke bani lists.',
    starter: c`class Node:
    def __init__(self, key):
        self.key = key
        self.left = self.right = None        # links of the tree
        self.prev = self.next = None         # links of the sorted list


class ThreadedTree:
    def __init__(self):
        self._root = None
        self._first = None
`,
    sol: c`class Node:
    def __init__(self, key):
        self.key = key
        self.left = self.right = None
        self.prev = self.next = None


class ThreadedTree:
    def __init__(self):
        self._root = None
        self._first = None

    def _find(self, k):
        """(node or None, its parent or the last node on the way)"""
        parent, t = None, self._root
        while t and t.key != k:
            parent, t = t, t.left if k < t.key else t.right
        return t, parent

    def insert(self, k):
        t, parent = self._find(k)
        if t:
            return
        new = Node(k)
        if parent is None:
            self._root = self._first = new
            return
        if k < parent.key:                         # directly before the parent in sorted order
            parent.left = new
            a, b = parent.prev, parent
        else:
            parent.right = new
            a, b = parent, parent.next
        new.prev, new.next = a, b
        if a:
            a.next = new
        else:
            self._first = new
        if b:
            b.prev = new

    def _replace(self, parent, old, new):
        if parent is None:
            self._root = new
        elif parent.left is old:
            parent.left = new
        else:
            parent.right = new

    def delete(self, k):
        t, parent = self._find(k)
        if t is None:
            return False
        if t.left and t.right:
            p, above = t.left, t                   # the predecessor and its parent
            while p.right:
                p, above = p.right, p
            if above is not t:
                above.right = p.left
                p.left = t.left
            p.right = t.right
            self._replace(parent, t, p)
        else:
            self._replace(parent, t, t.left or t.right)
        if t.prev:
            t.prev.next = t.next
        else:
            self._first = t.next
        if t.next:
            t.next.prev = t.prev
        return True

    def first(self):
        return self._first.key if self._first else None

    def after(self, k):
        t, _ = self._find(k)
        if t is None:
            raise KeyError(k)
        return t.next.key if t.next else None

    def before(self, k):
        t, _ = self._find(k)
        if t is None:
            raise KeyError(k)
        return t.prev.key if t.prev else None

    def forward(self):
        out, t = [], self._first
        while t:
            out.append(t.key)
            t = t.next
        return out

    def backward(self):
        t = self._first
        while t and t.next:
            t = t.next
        out = []
        while t:
            out.append(t.key)
            t = t.prev
        return out`,
    ops: '[[(), ("first",), ("insert", 40), ("insert", 20), ("insert", 60), ("insert", 30), ("insert", 10), ("first",), ("after", 30), ("before", 10), ("after", 60), ("after", 35), ("delete", 40), ("delete", 10), ("delete", 99), ("first",), ("forward",), ("backward",)]]',
    gen: '[()] + [R.choice([("insert", R.randint(0, 20)), ("insert", R.randint(0, 20)), ("delete", R.randint(0, 20)), ("first",), ("after", R.randint(0, 20)), ("before", R.randint(0, 20)), ("forward",)]) for _ in range(35)] + [("forward",), ("backward",)]' }),
  fn({ en: '**Deleting without copying.** Delete the node with key k by changing **links** only, so that every remaining node keeps its key. `remove_node(root, k)` returns the new root; for two children the predecessor **node** moves into the gap. The helper keeps references to all nodes and checks that they still show the same keys and that the tree is in order.', hi: '**Copy kiye bina delete.** Key k wala node sirf **links** badal kar delete karo, taaki har bacha node apni key rakhe. `remove_node(root, k)` naya root return kare; do children par predecessor **node** khaali jagah aata hai. Helper saare nodes ke references rakhta hai aur jaanchta hai ki wo wahi keys dikhate hain aur tree kram mein hai.', sig: 'run(root, k)', io: 'T',
    ...withRun(c`def remove_node(root, k):
    pass`, c`def remove_node(root, k):
    if root is None:
        return None
    if k < root.val:
        root.left = remove_node(root.left, k)
        return root
    if k > root.val:
        root.right = remove_node(root.right, k)
        return root
    if root.left is None or root.right is None:
        return root.left or root.right
    above, p = None, root.left
    while p.right:
        above, p = p, p.right
    if above:                              # p is not directly the left child
        above.right = p.left
        p.left = root.left
    p.right = root.right
    return p`, c`def run(root, k):
    def nodes(t):
        return nodes(t.left) + [t] + nodes(t.right) if t else []
    before = [(t, t.val) for t in nodes(root) if t.val != k]
    after = nodes(remove_node(root, k))
    same_nodes = [t for t, _ in before] == after
    same_keys = all(t.val == v for t, v in before)
    return [t.val for t in after], same_nodes, same_keys`), gen: `(lambda t: (t, R.choice([v for v in t if v is not None] + [99])))(${BST('R.randint(1, 11)')})`, n: 40, ex: ['run([5, 3, 8, 2, 4], 5) == ([2, 3, 4, 8], True, True)'] }),
  fn({ en: '**Remove a whole range** in O(s + h): delete all keys with a ≤ key < b, where s is the number of removed keys. `remove_range(root, a, b)` returns the new root. The helper checks the remaining keys, the order, and that the tree did not become higher.', hi: 'O(s + h) mein **poori range hatao**: a ≤ key < b wali saari keys delete, s hatayi keys ki ginti. `remove_range(root, a, b)` naya root return kare. Helper bachi keys, kram, aur ye jaanchta hai ki tree ooncha na hua ho.', sig: 'run(root, a, b)', io: 'T', hint: ['Clean both subtrees first. If the root itself must go, join the two cleaned subtrees: hang one of them below the predecessor or lift the predecessor node.', 'Pehle dono subtrees saaf karo. Root khud jaana ho to dono saaf subtrees jodo: predecessor node ko upar lao.'],
    ...withRun(c`def remove_range(root, a, b):
    pass`, c`def remove_range(root, a, b):
    if root is None or a >= b:
        return root
    if root.val < a:                                  # the range lies on the right
        root.right = remove_range(root.right, a, b)
        return root
    if root.val >= b:
        root.left = remove_range(root.left, a, b)
        return root
    left = remove_range(root.left, a, b)              # the root goes
    right = remove_range(root.right, a, b)
    if left is None or right is None:
        return left or right
    if left.right is None:
        left.right = right
        return left
    above, p = left, left.right
    while p.right:
        above, p = p, p.right
    above.right = p.left
    p.left, p.right = left, right
    return p`, c`def run(root, a, b):
    def keys(t):
        return keys(t.left) + [t.val] + keys(t.right) if t else []

    def height(t):
        return 1 + max(height(t.left), height(t.right)) if t else -1

    old = height(root)
    root = remove_range(root, a, b)
    return keys(root), height(root) <= old`), gen: `(${BST('R.randint(0, 12)')}, R.randint(0, 20), R.randint(8, 30))`, n: 40, ex: ['run([4, 2, 6, 1, 3, 5, 7], 3, 6) == ([1, 2, 6, 7], True)'] }),
  cls({ name: 'TreeMultiMap', en: '**A multimap from a search tree**: every pair has its own node, and equal keys are allowed (left ≤ node ≤ right). `add(k, v)`; `find(k)` → one value (the one added first) or `KeyError`; `find_all(k)` → all values of k in the order in which they were added; `pop(k)` → removes and returns `(k, value)` of the pair added first (`KeyError`); `size()`; `items()` → all pairs sorted by key, equal keys in order of adding.', hi: '**Search tree se multimap**: har pair ka apna node, barabar keys allowed (left ≤ node ≤ right). `add(k, v)`; `find(k)` → ek value (jo pehle judi) ya `KeyError`; `find_all(k)` → k ki saari values, judne ke kram mein; `pop(k)` → sabse pehle jude pair `(k, value)` ko hatakar return (`KeyError`); `size()`; `items()` → saare pairs key se sorted, barabar keys judne ke kram mein.',
    starter: c`class TreeMultiMap:
    def __init__(self):
        self._root = None
        self._size = 0
`,
    sol: c`class _Node:
    def __init__(self, key, value):
        self.key, self.value, self.left, self.right = key, value, None, None


class TreeMultiMap:
    def __init__(self):
        self._root = None
        self._size = 0

    def add(self, k, v):
        self._size += 1
        if self._root is None:
            self._root = _Node(k, v)
            return
        t = self._root
        while True:                                # equal keys go right: later in sorted order
            side = "left" if k < t.key else "right"
            if getattr(t, side) is None:
                setattr(t, side, _Node(k, v))
                return
            t = getattr(t, side)

    def _first(self, k):
        """(node, parent) of the first pair with key k in sorted order."""
        best, best_parent, parent, t = None, None, None, self._root
        while t:
            if t.key == k:
                best, best_parent = t, parent      # maybe there is an earlier one on the left
            parent, t = t, t.right if t.key < k else t.left
        if best is None:
            raise KeyError(k)
        return best, best_parent

    def find(self, k):
        return self._first(k)[0].value

    def find_all(self, k):
        out = []

        def walk(t):
            if t:
                if k <= t.key:
                    walk(t.left)
                if t.key == k:
                    out.append(t.value)
                if t.key <= k:
                    walk(t.right)

        walk(self._root)
        return out

    def pop(self, k):
        t, parent = self._first(k)
        answer = t.key, t.value
        if t.left and t.right:
            parent, p = t, t.left
            while p.right:
                parent, p = p, p.right
            t.key, t.value = p.key, p.value
            t = p                                  # now remove p instead
        child = t.left or t.right
        if parent is None:
            self._root = child
        elif parent.left is t:
            parent.left = child
        else:
            parent.right = child
        self._size -= 1
        return answer

    def size(self):
        return self._size

    def items(self):
        def walk(t):
            return walk(t.left) + [(t.key, t.value)] + walk(t.right) if t else []
        return walk(self._root)`,
    ops: '[[(), ("add", 5, "a"), ("add", 3, "b"), ("add", 5, "c"), ("add", 5, "d"), ("add", 4, "e"), ("find", 5), ("find_all", 5), ("find_all", 9), ("pop", 5), ("find_all", 5), ("pop", 5), ("pop", 5), ("pop", 5), ("items",), ("size",)]]',
    gen: '[()] + [R.choice([("add", R.randint(0, 6), i), ("add", R.randint(0, 6), i), ("add", R.randint(0, 6), i), ("find", R.randint(0, 6)), ("find_all", R.randint(0, 6)), ("pop", R.randint(0, 6))]) for i in range(30)] + [("items",), ("size",)]' }),
  fn({ en: 'For every number in the list return how many numbers **before** it are strictly smaller. Insert the numbers into a search tree whose nodes count equal numbers and the size of the left subtree. (Average O(n log n) for a random order.)', hi: 'List ke har number ke liye batao usse **pehle** kitne numbers strictly chhote hain. Numbers search tree mein daalo jiske nodes barabar numbers aur left subtree ka size ginte hain. (Random kram ke liye ausat O(n log n).)', sig: 'smaller_before(nums)', one: true,
    sol: c`def smaller_before(nums):
    out, root = [], None              # node = [key, copies, size of left subtree, left, right]
    for x in nums:
        count, node = 0, root
        if root is None:
            root = [x, 1, 0, None, None]
        while node:
            if x == node[0]:
                count += node[2]
                node[1] += 1
                break
            if x < node[0]:
                node[2] += 1
                side = 3
            else:
                count += node[1] + node[2]
                side = 4
            if node[side] is None:
                node[side] = [x, 1, 0, None, None]
                break
            node = node[side]
        out.append(count)
    return out`, ref: c`def smaller_before(nums):
    return [sum(y < x for y in nums[:i]) for i, x in enumerate(nums)]`, gen: 'rand_list(R, nmax=14, lo=0, hi=9)', ex: ['smaller_before([5, 2, 6, 1, 6, 5]) == [0, 0, 2, 0, 3, 2]'] }),
  prog({ en: '**Timetable.** Commands until `end`: `add HH:MM text…`, `cancel HH:MM` (print `cancelled` or `nothing there`), `next HH:MM` (the first entry at or after this time, as `HH:MM text`, or `none`), `between A B` (all entries with A ≤ time < B, one per line, or `none`). Times are different. Use any sorted structure.', hi: '**Timetable.** Commands `end` tak: `add HH:MM text…`, `cancel HH:MM` (`cancelled` ya `nothing there` print), `next HH:MM` (is time par ya baad ki pehli entry `HH:MM text`, ya `none`), `between A B` (A ≤ time < B wali entries, har line par ek, ya `none`). Times alag hain. Koi bhi sorted structure use karo.',
    sol: c`from bisect import bisect_left, insort

times, what = [], {}
while True:
    command, *rest = input().split(maxsplit=2)
    if command == "end":
        break
    t = rest[0]
    i = bisect_left(times, t)
    if command == "add":
        insort(times, t)
        what[t] = rest[1]
    elif command == "cancel":
        if t in what:
            times.pop(i)
            del what[t]
            print("cancelled")
        else:
            print("nothing there")
    elif command == "next":
        print(f"{times[i]} {what[times[i]]}" if i < len(times) else "none")
    else:
        found = times[i:bisect_left(times, rest[1])]
        for x in found:
            print(x, what[x])
        if not found:
            print("none")`, inputs: ['add 14:05 Patna express\nadd 09:30 Delhi mail\nnext 10:00\ncancel 14:05\nnext 10:00\nbetween 08:00 10:00\nend'], gen: '"\\n".join([f"add {t} train {i}" for i, t in enumerate(R.sample([f"{a:02d}:{b:02d}" for a in range(8, 20) for b in (0, 30)], R.randint(2, 6)))] + [R.choice([f"next {R.randint(8, 20):02d}:15", f"cancel {R.randint(8, 19):02d}:00", f"between {R.randint(8, 12):02d}:00 {R.randint(13, 20):02d}:00"]) for _ in range(5)] + ["end"])' }),
);
