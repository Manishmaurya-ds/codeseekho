// DSA › Search trees › 7. Skip lists and treaps: balance by chance. Original lesson for CodeSeekho.
import { c, p, h, tip, warn, ex, quiz, mcq, out, fn, cls, prog, lesson } from '../kit.js';

const LEVELS = '(lambda ks: (lambda f: f(f, ks))(lambda f, row: [row] + (f(f, [k for k in row if R.random() < 0.5]) if row else [])))(sorted(R.sample(range(50), R.randint(0, 12))))';
const TREAP = (n = 'R.randint(0, 12)') => `(lambda f, ps: f(f, ps))(lambda f, ps: None if not ps else (lambda i: (f(f, ps[:i]), ps[i][0], ps[i][1], f(f, ps[i + 1:])))(min(range(len(ps)), key=lambda i: ps[i][1])), (lambda ks: list(zip(sorted(ks), R.sample(range(100), len(ks)))))(R.sample(range(40), ${n})))`;

export default lesson('skip-lists', 'Skip lists and treaps: balanced by chance', 'Skip lists aur treaps: kismat se balance',
  p(`A long railway line with 1000 small stations. If your train stops everywhere, the trip takes forever. So there is also an **express** line that stops at every second station, a faster one that stops at every fourth, and so on. You take the fastest train as far as possible, change to a slower one, and only at the end you ride the slow local train for a stop or two.

A **skip list** is this railway for a sorted linked list. And who decides which key gets an express stop? **A coin.** Each new key flips: heads, it also appears one level higher; heads again, one more; tails, stop. No rotations, no colours, no case distinctions, and still O(log n) expected time for searching, inserting and deleting.

Skip lists are at work in Redis (sorted sets), in LevelDB and RocksDB, and in Java's \`ConcurrentSkipListMap\`.`,
    `Lambi railway line, 1000 chhote stations. Train har jagah ruke to safar khatam hi nahi hota. Isliye ek **express** line bhi hai jo har doosre station par rukti hai, ek aur tez jo har chauthe par, aur aise hi. Tum sabse tez train jitna ho sake lete ho, phir dheemi mein badalte ho, aur sirf ant mein local train ke ek-do stop.

**Skip list** sorted linked list ki yahi railway hai. Aur kaun tay karta hai kis key ko express stop milega? **Ek sikka.** Har nayi key sikka uchhalti hai: heads, to ek level upar bhi; phir heads, ek aur; tails, bas. Rotations nahi, rang nahi, cases nahi, phir bhi search, insert aur delete ka expected time O(log n).

Skip lists Redis (sorted sets), LevelDB, RocksDB aur Java ke \`ConcurrentSkipListMap\` mein kaam karti hain.`),
  h('The numbers', 'Numbers'),
  p(`- Level 0 has all n keys, level 1 about n/2, level 2 about n/4…: together about **2n** entries.
- A key reaches level i with probability 1/2ⁱ. So the expected number of keys on level log₂ n is 1: the height is about log₂ n, and it is very improbable that it's more than 3 · log₂ n.
- **Searching**: start at the top left. Go right while the next key isn't too big; otherwise go down. On each level we expect only about 2 steps to the right, because after a "step" key that also stood on the level above we would have come from there. So about 2 · log₂ n steps.

"Expected" refers to the coins, not to the data: there are no bad inputs, only improbable bad luck.`,
    `- Level 0 mein saari n keys, level 1 mein lagbhag n/2, level 2 mein lagbhag n/4…: kul lagbhag **2n** entries.
- Key level i tak probability 1/2ⁱ se pahunchti hai. Yaani level log₂ n par expected 1 key: height lagbhag log₂ n, aur 3 · log₂ n se zyada hona bahut mushkil.
- **Search**: upar left se shuru. Jab tak agli key zyada badi nahi, right jao; warna neeche. Har level par expected sirf lagbhag 2 kadam right, kyunki jo key upar wale level par bhi khadi hoti, hum wahin se aate. Yaani lagbhag 2 · log₂ n kadam.

"Expected" sikkon ke baare mein hai, data ke nahi: koi buri input nahi hoti, sirf bahut kam sambhav buri kismat.`),
  ex('A complete skip list in 40 lines', '40 lines mein poori skip list', c`import random

class SkipList:
    MAX = 20

    def __init__(self, seed=None):
        self._coin = random.Random(seed)
        self._head = [None, [None] * self.MAX]        # a node is [key, next node for each level]

    def _before(self, key):
        """For every level: the last node with a smaller key."""
        way, node = [None] * self.MAX, self._head
        for level in reversed(range(self.MAX)):
            while node[1][level] and node[1][level][0] < key:
                node = node[1][level]                 # scan forward
            way[level] = node                         # drop down
        return way

    def __contains__(self, key):
        node = self._before(key)[0][1][0]
        return node is not None and node[0] == key

    def add(self, key):
        way = self._before(key)
        height = 1
        while height < self.MAX and self._coin.random() < 0.5:
            height += 1
        node = [key, [None] * height]
        for level in range(height):                   # link it in on each of its levels
            node[1][level] = way[level][1][level]
            way[level][1][level] = node

    def remove(self, key):
        way = self._before(key)
        node = way[0][1][0]
        if node is None or node[0] != key:
            return False
        for level in range(len(node[1])):
            way[level][1][level] = node[1][level]
        return True

    def rows(self):
        out = []
        for level in range(self.MAX):
            row, node = [], self._head[1][level]
            while node:
                row.append(node[0])
                node = node[1][level]
            if row:
                out.append(row)
        return out[::-1]

s = SkipList(seed=4)
for key in [7, 15, 18, 26, 33, 41, 42, 49, 57, 63]:
    s.add(key)
s.remove(41)
print(*s.rows(), sep="\n")
print(26 in s, 27 in s)`,
    `- \`_before\` is the heart: one walk from the top left to the bottom, remembering on every level where we turned down. These are exactly the nodes whose links must change.
- Inserting and removing are then as simple as in a linked list, once per level.
- The seed makes the "chance" repeatable. In real use leave it out, so that nobody can prepare bad data.`,
    `- \`_before\` dil hai: upar left se neeche tak ek safar, har level par yaad rakhte hue ki hum kahan neeche mude. Bilkul inhi nodes ke links badalne hote hain.
- Phir insert aur remove linked list jitne saade hain, har level par ek baar.
- Seed "kismat" ko dohraane layak banata hai. Asli use mein mat do, taaki koi bura data taiyaar na kar sake.`),

  h('Treaps: tree plus heap', 'Treaps: tree aur heap'),
  p(`The same idea for trees. A plain BST is fine if the keys arrive in **random order**. We can't choose the order, but we can **pretend**: every key gets a random **priority**, and we keep the tree in the shape it would have if the keys had come by increasing priority:

- by **key** it is a search tree,
- by **priority** it is a heap: every parent has a smaller priority than its children.

For given keys and priorities there is **exactly one** such tree. Two short functions do everything:

- **split(t, k)** → a treap with the keys < k and one with the keys ≥ k,
- **merge(a, b)** (all keys of a smaller): the root with the smaller priority becomes the root.

Insert = split + merge twice. Delete = split twice + merge. It's the favourite balanced tree of contest programmers, because it is short and can cut and paste whole pieces.`,
    `Trees ke liye wahi idea. Saada BST theek hai agar keys **random kram** mein aayen. Kram hum nahi chunte, par **dikhawa** kar sakte hain: har key ko random **priority** milti hai, aur tree ko us shape mein rakhte hain jo hoti agar keys badhti priority ke kram mein aati:

- **key** ke hisaab se search tree,
- **priority** ke hisaab se heap: har parent ki priority children se chhoti.

Di hui keys aur priorities ke liye **bilkul ek** aisa tree hai. Do chhoti functions sab kar deti hain:

- **split(t, k)** → k se chhoti keys ka treap aur k se badi-ya-barabar keys ka treap,
- **merge(a, b)** (a ki saari keys chhoti): chhoti priority wala root, root banta hai.

Insert = split + do baar merge. Delete = do baar split + merge. Contest programmers ka pasandida balanced tree, kyunki chhota hai aur poore tukde cut-paste kar sakta hai.`),
  tip(`In an **implicit** treap the key is not stored at all: the "key" of a node is its position, found from subtree sizes. So you get a list that can insert, delete, cut, paste and even reverse pieces in O(log n).`,
    `**Implicit** treap mein key rakhi hi nahi jaati: node ki "key" uski position hai, jo subtree sizes se milti hai. Isse aisi list milti hai jo insert, delete, cut, paste aur tukde ulta karna bhi O(log n) mein karti hai.`),
  warn(`Don't derive the coin flips from the key itself (for example \`key % 2\`). Then the levels depend on the data, and an unlucky or malicious input makes the structure slow.`,
    `Sikke key se hi mat nikaalo (jaise \`key % 2\`). Tab levels data par depend karte hain, aur buri ya shaitani input structure ko dheema kar deti hai.`),

  quiz(
    mcq('How many entries (over all levels) does a skip list with 1000 keys have on average?', '1000 keys ki skip list mein (saare levels milakar) ausatan kitni entries?', ['about 2000', 'about 1000', 'about 10 000', 'about 1500'], 0, '1000 + 500 + 250 + … ≈ 2000.', '1000 + 500 + 250 + … ≈ 2000.'),
    mcq('A key flips H, H, T. On which levels does it stand?', 'Key ke flips H, H, T. Wo kin levels par khadi hai?', ['0, 1, 2', '0, 1', '1, 2', '0, 1, 2, 3'], 0, 'Level 0 always, plus one level per head.', 'Level 0 hamesha, aur har head par ek aur level.'),
    mcq('Do we need links to the left and upwards to insert into a skip list?', 'Skip list mein insert ke liye kya left aur upar ke links chahiye?', [['No: decide the height first, then link the key in on the way down', 'Nahi: pehle height tay karo, phir neeche jaate hue key jodo'], ['Yes, always', 'Haan, hamesha'], ['Only upwards', 'Sirf upar ke']], 0, 'On every level that is lower than the height, the turning point is exactly the left neighbour of the new key.', 'Height se neeche ke har level par mudne ki jagah hi nayi key ka left padosi hai.'),
    mcq('Treap keys and priorities: (1, 5), (2, 3), (3, 8), (4, 1). Which key is the root, and what is its left child?', 'Treap keys aur priorities: (1, 5), (2, 3), (3, 8), (4, 1). Root kaunsi key, aur uska left child?', ['4 and 2', '4 and 3', '2 and 1', '1 and nothing'], 0, 'The smallest priority 1 belongs to 4; among 1, 2, 3 the smallest priority is 3 (key 2).', 'Sabse chhoti priority 1 key 4 ki; 1, 2, 3 mein sabse chhoti priority 3 (key 2).'),
    mcq('Worst-case time of one search in a skip list?', 'Skip list mein ek search ka worst-case time?', [['O(n), but with a vanishingly small probability', 'O(n), par probability na ke barabar'], ['O(log n) guaranteed', 'O(log n) pakka'], ['O(1)', 'O(1)']], 0, 'If all coins showed tails, it would be a plain linked list.', 'Saare sikke tails dikhaate to ye saadi linked list hoti.'),
  ),

  h('Practice: walk through levels', 'Practice: levels mein chalo'),
  p(`In the next exercises a skip list is given as a list of rows: \`rows[0]\` is the bottom level with all keys, each further row is a part of the row below.`,
    `Agle exercises mein skip list rows ki list hai: \`rows[0]\` neeche ka level, saari keys ke saath; har agli row neeche wali ka hissa hai.`),
  fn({ en: 'Is this a correct skip list: every row strictly increasing, and every row contained in the row below it?', hi: 'Kya ye sahi skip list hai: har row strictly badhti, aur har row apne neeche wali row mein shamil?', sig: 'is_skip_list(rows)', one: true,
    sol: c`def is_skip_list(rows):
    for level, row in enumerate(rows):
        if any(a >= b for a, b in zip(row, row[1:])):
            return False
        if level and not set(row) <= set(rows[level - 1]):
            return False
    return True`, gen: `R.choice([${LEVELS}, [[1, 2, 3], [2], [2, 3]], [[1, 3, 2]], [[1, 1]], [[1, 5, 9], [1, 6]]])`, ex: ['is_skip_list([[1, 4, 7], [4, 7], [7]]) is True', 'is_skip_list([[1, 4], [5]]) is False'] }),
  fn({ en: 'Each key flips a coin until the first tail. `flips` is a text of `H` and `T` for all keys one after the other, for example `"HTTHHT"`: the first key has height 2, the second 1, the third 3. Return the list of heights.', hi: 'Har key pehli tail tak sikka uchhalti hai. `flips` saari keys ke liye ek ke baad ek `H` aur `T` ka text, jaise `"HTTHHT"`: pehli key ki height 2, doosri 1, teesri 3. Heights ki list return karo.', sig: 'tower_heights(flips)', one: true,
    sol: c`def tower_heights(flips):
    return [len(part) + 1 for part in flips.split("T")[:-1]]`, ref: c`def tower_heights(flips):
    out, h = [], 1
    for f in flips:
        if f == "H":
            h += 1
        else:
            out.append(h)
            h = 1
    return out`, gen: '"".join("H" * min(R.choice([0, 0, 1, 1, 2, 4]), 5) + "T" for _ in range(R.randint(0, 8)))', ex: ['tower_heights("HTTHHT") == [2, 1, 3]', 'tower_heights("") == []'] }),
  fn({ en: 'Return the way of a search for k as text moves: start at the top row before its first key; `"right to x"` when you step to the key x (allowed while the next key is ≤ k), `"down"` when you go to the next lower row. Stop at the bottom when you can\'t go right any more.', hi: 'k ki khoj ka raasta text moves mein return karo: sabse upar wali row mein pehli key se pehle shuru; key x par jaao to `"right to x"` (jab tak agli key ≤ k), neeche wali row par jaao to `"down"`. Sabse neeche jab aur right na ja sako, ruko.', sig: 'search_moves(rows, k)',
    sol: c`def search_moves(rows, k):
    moves, now = [], float("-inf")
    for level in reversed(range(len(rows))):
        for x in rows[level]:
            if now < x <= k:
                moves.append(f"right to {x}")
                now = x
        if level:
            moves.append("down")
    return moves`, gen: `(${LEVELS}, R.randint(0, 50))`, ex: ['search_moves([[1, 4, 7, 9], [4, 9], [9]], 8) == ["down", "right to 4", "down", "right to 7"]'] }),
  fn({ en: 'Return the numbers `[steps for k in keys]`: how many keys of the lists are looked at (compared with k) in a search for each bottom key? On every level the keys are compared one after another from the present position, until one is larger than k or the row ends.', hi: 'Neeche ki har key ke liye uski khoj mein kitni keys dekhi (k se compare ki) jaati hain, unki list return karo. Har level par current position se keys ek-ek compare hoti hain, jab tak koi k se badi na ho ya row khatam na ho.', sig: 'comparisons_per_key(rows)', one: true,
    sol: c`def comparisons_per_key(rows):
    result = []
    for k in rows[0]:
        count, now = 0, float("-inf")
        for row in reversed(rows):
            for x in row:
                if x <= now:
                    continue                  # behind us
                count += 1
                if x > k:
                    break
                now = x
        result.append(count)
    return result`, gen: LEVELS, ex: ['comparisons_per_key([[1, 4, 7, 9], [4, 9]]) == [3, 3, 4, 2]', 'comparisons_per_key([[]]) == []'] }),

  h('Practice: skip list classes', 'Practice: skip list classes'),
  cls({ name: 'SkipMap', en: '**A sorted map as a skip list.** To make the tests repeatable, the height of a new key is given: `put(k, v, height)` → True if new; for an existing key only the value changes (height ignored). `get(k)` (`KeyError`), `remove(k)` → value (`KeyError`), `first()`, `last()` → (k, v) or None, `after(k)`, `before(k)` → next key or None, `items(a, b)` → pairs with a ≤ key < b, `rows()` → the keys of each non-empty level, bottom first. Use linked nodes.', hi: '**Skip list ke roop mein sorted map.** Tests dohraane layak hon, isliye nayi key ki height di jaati hai: `put(k, v, height)` → nayi ho to True; maujood key ki sirf value badalti hai (height ignore). `get(k)` (`KeyError`), `remove(k)` → value (`KeyError`), `first()`, `last()` → (k, v) ya None, `after(k)`, `before(k)` → agli key ya None, `items(a, b)` → a ≤ key < b wale pairs, `rows()` → har non-empty level ki keys, neeche wala pehle. Linked nodes use karo.', forbid: ['sorted', 'bisect'],
    starter: c`class SkipMap:
    MAX = 12

    def __init__(self):
        self._head = [None, None, [None] * self.MAX]     # [key, value, next node per level]
`,
    sol: c`class SkipMap:
    MAX = 12

    def __init__(self):
        self._head = [None, None, [None] * self.MAX]

    def _before(self, k):
        """The last node with a key < k on every level."""
        way, node = [None] * self.MAX, self._head
        for level in reversed(range(self.MAX)):
            while node[2][level] and node[2][level][0] < k:
                node = node[2][level]
            way[level] = node
        return way

    def _find(self, k):
        way = self._before(k)
        node = way[0][2][0]
        return way, node if node and node[0] == k else None

    def put(self, k, v, height):
        way, node = self._find(k)
        if node:
            node[1] = v
            return False
        node = [k, v, [None] * height]
        for level in range(height):
            node[2][level] = way[level][2][level]
            way[level][2][level] = node
        return True

    def get(self, k):
        node = self._find(k)[1]
        if node is None:
            raise KeyError(k)
        return node[1]

    def remove(self, k):
        way, node = self._find(k)
        if node is None:
            raise KeyError(k)
        for level, nxt in enumerate(node[2]):
            way[level][2][level] = nxt
        return node[1]

    def first(self):
        node = self._head[2][0]
        return (node[0], node[1]) if node else None

    def last(self):
        node = self._head
        for level in reversed(range(self.MAX)):
            while node[2][level]:
                node = node[2][level]
        return (node[0], node[1]) if node is not self._head else None

    def before(self, k):
        return self._before(k)[0][0]                # the head has the key None

    def after(self, k):
        node = self._before(k)[0][2][0]
        if node and node[0] == k:
            node = node[2][0]
        return node[0] if node else None

    def items(self, a, b):
        out, node = [], self._before(a)[0][2][0]
        while node and node[0] < b:
            out.append((node[0], node[1]))
            node = node[2][0]
        return out

    def rows(self):
        out = []
        for level in range(self.MAX):
            row, node = [], self._head[2][level]
            while node:
                row.append(node[0])
                node = node[2][level]
            if row:
                out.append(row)
        return out`,
    ops: '[[(), ("first",), ("put", 40, "a", 2), ("put", 10, "b", 1), ("put", 70, "c", 3), ("put", 22, "d", 1), ("put", 70, "x", 1), ("rows",), ("remove", 40), ("remove", 40), ("get", 70), ("before", 22), ("before", 10), ("after", 22), ("after", 30), ("items", 10, 70), ("rows",), ("last",)]]',
    gen: '[()] + [R.choice([("put", R.randint(0, 20), i, R.choice([1, 1, 1, 2, 2, 3, 4])), ("put", R.randint(0, 20), i, R.choice([1, 1, 2, 3])), ("remove", R.randint(0, 20)), ("get", R.randint(0, 20)), ("before", R.randint(0, 20)), ("after", R.randint(0, 20)), ("items", R.randint(0, 9), R.randint(8, 21))]) for i in range(30)] + [("rows",), ("first",), ("last",)]' }),
  cls({ name: 'Skiplist', en: 'Now with your own coin. Equal numbers may occur several times. `add(num)`, `search(num)` → True/False, `erase(num)` removes **one** copy → True/False. Expected O(log n) each.', hi: 'Ab apne sikke ke saath. Barabar numbers kai baar ho sakte hain. `add(num)`, `search(num)` → True/False, `erase(num)` **ek** copy hatata hai → True/False. Har ek expected O(log n).', forbid: ['sorted', 'bisect', 'dict', 'Counter'],
    starter: c`import random

class Skiplist:
    def __init__(self):
        pass

    def add(self, num):
        pass

    def search(self, num):
        pass

    def erase(self, num):
        pass
`,
    sol: c`import random

class Skiplist:
    MAX = 16

    def __init__(self):
        self._head = [None, [None] * self.MAX]

    def _before(self, num):
        way, node = [None] * self.MAX, self._head
        for level in reversed(range(self.MAX)):
            while node[1][level] and node[1][level][0] < num:
                node = node[1][level]
            way[level] = node
        return way

    def add(self, num):
        way, height = self._before(num), 1
        while height < self.MAX and random.random() < 0.5:
            height += 1
        node = [num, [None] * height]
        for level in range(height):
            node[1][level] = way[level][1][level]
            way[level][1][level] = node

    def search(self, num):
        node = self._before(num)[0][1][0]
        return node is not None and node[0] == num

    def erase(self, num):
        way = self._before(num)
        node = way[0][1][0]
        if node is None or node[0] != num:
            return False
        for level, nxt in enumerate(node[1]):
            way[level][1][level] = nxt       # node is the first copy on each of its levels
        return True`,
    ops: '[[(), (\'add\', 12), (\'add\', 8), (\'add\', 5), (\'search\', 0), (\'add\', 11), (\'add\', 0), (\'erase\', 12), (\'search\', 9), (\'add\', 10), (\'add\', 12), (\'add\', 12), (\'add\', 10), (\'add\', 5), (\'search\', 11), (\'search\', 7), (\'search\', 1), (\'add\', 6), (\'erase\', 8), (\'add\', 7), (\'add\', 6), (\'erase\', 1), (\'add\', 5), (\'add\', 7), (\'search\', 8), (\'erase\', 11), (\'erase\', 8), (\'erase\', 9), (\'search\', 2), (\'add\', 11), (\'erase\', 0), (\'add\', 5), (\'add\', 3), (\'search\', 5), (\'add\', 5), (\'erase\', 4), (\'erase\', 5), (\'add\', 5), (\'add\', 3), (\'add\', 8), (\'add\', 11), (\'add\', 7), (\'add\', 7), (\'add\', 9), (\'add\', 6), (\'add\', 5), (\'search\', 0), (\'erase\', 8), (\'add\', 4), (\'add\', 12), (\'erase\', 11)]]',
    gen: '[()] + [R.choice([("add", R.randint(0, 12)), ("add", R.randint(0, 12)), ("search", R.randint(0, 12)), ("erase", R.randint(0, 12))]) for _ in range(50)]' }),
  cls({ name: 'PositionList', en: '**A skip list with positions.** Not sorted by keys: a list where `insert(i, x, height)` puts x at index i (0 ≤ i ≤ length, else `IndexError`), `get(i)` and `pop(i)` work with indexes, all in expected O(log n). Every link also stores its **width**: how many positions it jumps. `to_list()` and `widths(level)` (the widths of the links on a level, starting at the head, without the last link to nowhere) show the inside.', hi: '**Positions wali skip list.** Keys se sorted nahi: aisi list jahan `insert(i, x, height)` x ko index i par rakhta hai (0 ≤ i ≤ length, warna `IndexError`), `get(i)` aur `pop(i)` index se chalte hain, sab expected O(log n). Har link apni **width** bhi rakhta hai: kitni positions kood-ta hai. `to_list()` aur `widths(level)` (us level ke links ki widths, head se, aakhri "kahin nahi" wale link ke bina) andar dikhate hain.',
    starter: c`class PositionList:
    MAX = 10

    def __init__(self):
        # a node is [value, next nodes, widths]
        self._head = [None, [None] * self.MAX, [0] * self.MAX]
        self._size = 0
`,
    sol: c`class PositionList:
    MAX = 10

    def __init__(self):
        self._head = [None, [None] * self.MAX, [0] * self.MAX]
        self._size = 0

    def _before(self, i):
        """On every level the last node whose position is < i + 1 (head = 0, first item = 1),
        and that position."""
        way, at, node, pos = [None] * self.MAX, [0] * self.MAX, self._head, 0
        for level in reversed(range(self.MAX)):
            while node[1][level] and pos + node[2][level] <= i:
                pos += node[2][level]
                node = node[1][level]
            way[level], at[level] = node, pos
        return way, at

    def insert(self, i, x, height):
        if not 0 <= i <= self._size:
            raise IndexError(i)
        way, at = self._before(i)
        node = [x, [None] * height, [0] * height]
        for level in range(self.MAX):
            left = way[level]
            if level < height:
                node[1][level] = left[1][level]
                if left[1][level]:
                    node[2][level] = at[level] + left[2][level] - i      # the rest of the old jump
                left[1][level] = node
                left[2][level] = i + 1 - at[level]
            elif left[1][level]:
                left[2][level] += 1                                      # jumps over the new item
        self._size += 1

    def _check(self, i):
        if not 0 <= i < self._size:
            raise IndexError(i)

    def get(self, i):
        self._check(i)
        return self._before(i)[0][0][1][0][0]

    def pop(self, i):
        self._check(i)
        way, _ = self._before(i)
        node = way[0][1][0]
        for level in range(self.MAX):
            left = way[level]
            if left[1][level] is node:
                left[1][level] = node[1][level]
                left[2][level] = left[2][level] + node[2][level] - 1 if node[1][level] else 0
            elif left[1][level]:
                left[2][level] -= 1
        self._size -= 1
        return node[0]

    def to_list(self):
        out, node = [], self._head[1][0]
        while node:
            out.append(node[0])
            node = node[1][0]
        return out

    def widths(self, level):
        out, node = [], self._head
        while node[1][level]:
            out.append(node[2][level])
            node = node[1][level]
        return out`,
    ops: '[[(), ("insert", 0, "a", 1), ("insert", 1, "c", 2), ("insert", 1, "b", 1), ("insert", 3, "d", 3), ("widths", 0), ("widths", 1), ("widths", 2), ("get", 2), ("get", 4), ("pop", 1), ("widths", 1), ("to_list",), ("insert", 9, "z", 1)]]',
    gen: '(lambda n: [()] + [x for i in range(30) for x in [(lambda r: (n.__setitem__(0, n[0] + 1), ("insert", R.randint(0, n[0] - 1), i, R.choice([1, 1, 2, 3, 4])))[1] if r < 0.55 or not n[0] else ("get", R.randint(0, n[0])) if r < 0.75 else (n.__setitem__(0, n[0] - 1), ("pop", R.randint(0, n[0])))[1])(R.random())]] + [("to_list",), ("widths", 0), ("widths", 1), ("widths", 2)])([0])' }),
  prog({ en: '**Skip list film.** Read commands until `end`: `add k h` (key k with height h), `del k`, `find k`. After `add` and `del` print the levels from the top to the bottom, one line per non-empty level, as columns: every key of the bottom level has a column of width 4 (right-aligned), and an upper level shows the key in its column or spaces; remove spaces at the line end. An empty list prints `(empty)`. For `find` print the visited keys, for example `12 25 31: found` or `12 25: missing` (every key you step onto; for no keys only `missing`).', hi: '**Skip list film.** `end` tak commands padho: `add k h` (key k, height h), `del k`, `find k`. `add` aur `del` ke baad levels upar se neeche print karo, har non-empty level ki ek line, columns mein: neeche ke level ki har key ka 4 chauda column (right-aligned), upar ka level apne column mein key ya spaces dikhata hai; line ke ant ke spaces hatao. Khaali list par `(empty)`. `find` par jin keys par kadam rakha wo print karo, jaise `12 25 31: found` ya `12 25: missing` (koi key na ho to sirf `missing`).',
    sol: c`height = {}

def draw():
    keys = sorted(height)
    if not keys:
        print("(empty)")
        return
    for level in range(max(height.values()), 0, -1):
        cells = [f"{k:4d}" if height[k] >= level else "    " for k in keys]
        print("".join(cells).rstrip())

while True:
    command, *nums = input().split()
    if command == "end":
        break
    k = int(nums[0])
    if command == "add":
        height[k] = int(nums[1])
        draw()
    elif command == "del":
        height.pop(k, None)
        draw()
    else:
        steps, now = [], float("-inf")
        for level in range(max(height.values(), default=0), 0, -1):
            for x in sorted(height):
                if height[x] >= level and now < x <= k:
                    steps.append(x)
                    now = x
        answer = "found" if now == k else "missing"
        print(" ".join(map(str, steps)) + ": " + answer if steps else answer)`, inputs: ['add 12 1\nadd 31 3\nadd 25 2\nfind 25\nfind 30\ndel 31\nfind 5\nend'], gen: '"\\n".join([f"add {k} {R.choice([1, 1, 2, 3])}" for k in R.sample(range(1, 99), R.randint(1, 5))] + [f"find {R.randint(1, 99)}" for _ in range(2)] + [f"del {R.randint(1, 99)}", "end"])' }),

  h('Practice: treaps', 'Practice: treaps'),
  p(`A treap is a nested tuple \`(left, key, priority, right)\` or None here. Smaller priorities stand higher.`,
    `Yahan treap nested tuple \`(left, key, priority, right)\` hai ya None. Chhoti priority upar.`),
  fn({ en: '`pairs` is a list of (key, priority), sorted by key; all priorities are different. Build the only possible treap in O(n) with a stack.', hi: '`pairs` (key, priority) ki list hai, key se sorted; saari priorities alag. Ek hi sambhav treap O(n) mein stack se banao.', sig: 'build_treap(pairs)', one: true,
    sol: c`def build_treap(pairs):
    # stack of [left, key, priority]; their right parts are still open
    stack = []

    def close(limit):
        """Finish all open nodes with a priority above limit; return them as one tree."""
        right = None
        while stack and stack[-1][2] > limit:
            left, key, priority = stack.pop()
            right = (left, key, priority, right)
        return right

    for key, priority in pairs:
        stack.append([close(priority), key, priority])
    return close(float("-inf"))`, ref: c`def build_treap(pairs):
    if not pairs:
        return None
    i = min(range(len(pairs)), key=lambda i: pairs[i][1])
    return build_treap(pairs[:i]), pairs[i][0], pairs[i][1], build_treap(pairs[i + 1:])`, gen: '(lambda ks: list(zip(sorted(ks), R.sample(range(100), len(ks)))))(R.sample(range(40), R.randint(0, 12)))', ex: ['build_treap([(1, 5), (2, 3), (4, 1)]) == (((None, 1, 5, None), 2, 3, None), 4, 1, None)', 'build_treap([]) is None'] }),
  fn({ en: '**Split**: return `(a, b)`: the treap of all keys < k and the treap of all keys ≥ k. Follow only the search path.', hi: '**Split**: `(a, b)` return karo: k se chhoti saari keys ka treap aur k se badi-ya-barabar keys ka treap. Sirf search ke raaste par chalo.', sig: 'treap_split(t, k)',
    sol: c`def treap_split(t, k):
    if t is None:
        return None, None
    left, key, priority, right = t
    if key < k:
        a, b = treap_split(right, k)
        return (left, key, priority, a), b
    a, b = treap_split(left, k)
    return a, (b, key, priority, right)`, gen: `(${TREAP()}, R.randint(0, 40))`, ex: ['treap_split((((None, 1, 5, None), 2, 3, None), 4, 1, None), 2) == ((None, 1, 5, None), ((None, 2, 3, None), 4, 1, None))'] }),
  fn({ en: '**Merge**: all keys of a are smaller than all keys of b, all priorities are different. Return one treap.', hi: '**Merge**: a ki saari keys b ki saari keys se chhoti, saari priorities alag. Ek treap return karo.', sig: 'treap_merge(a, b)',
    sol: c`def treap_merge(a, b):
    if a is None or b is None:
        return a or b
    if a[2] < b[2]:                                   # a's root stays on top
        left, key, priority, right = a
        return left, key, priority, treap_merge(right, b)
    left, key, priority, right = b
    return treap_merge(a, left), key, priority, right`, ref: c`def treap_merge(a, b):
    def pairs(t):
        return pairs(t[0]) + [(t[1], t[2])] + pairs(t[3]) if t else []
    def build(ps):
        if not ps:
            return None
        i = min(range(len(ps)), key=lambda i: ps[i][1])
        return build(ps[:i]), ps[i][0], ps[i][1], build(ps[i + 1:])
    return build(pairs(a) + pairs(b))`, gen: `(lambda f, n, ks, ps: (f(f, list(zip(ks[:n], ps))), f(f, list(zip(ks[n:], ps[n:])))))(lambda f, ps: None if not ps else (lambda i: (f(f, ps[:i]), ps[i][0], ps[i][1], f(f, ps[i + 1:])))(min(range(len(ps)), key=lambda i: ps[i][1])), R.randint(0, 6), sorted(R.sample(range(40), 9)), R.sample(range(100), 9))`, ex: ['treap_merge((None, 1, 5, None), (None, 4, 1, None)) == ((None, 1, 5, None), 4, 1, None)', 'treap_merge(None, None) is None'] }),
  cls({ name: 'Treap', en: 'A sorted set. `add(k, priority)` → True (False if k exists, nothing changes), `remove(k)` → True/False, `at_index(i)` (`IndexError`), `count_below(k)`, `shape()` → preorder of the keys. Priorities are given and different, so the shape is unique.', hi: 'Sorted set. `add(k, priority)` → True (k ho to False, kuch nahi badalta), `remove(k)` → True/False, `at_index(i)` (`IndexError`), `count_below(k)`, `shape()` → keys ka preorder. Priorities di hui aur alag hain, isliye shape ek hi hai.',
    starter: c`class Treap:
    def __init__(self):
        self._root = None
`,
    sol: c`class _Node:
    def __init__(self, key, priority):
        self.key, self.priority, self.left, self.right, self.size = key, priority, None, None, 1


def _n(t):
    return t.size if t else 0


def _update(t):
    t.size = 1 + _n(t.left) + _n(t.right)
    return t


def _split(t, k):
    """(keys < k, keys >= k)"""
    if t is None:
        return None, None
    if t.key < k:
        t.right, b = _split(t.right, k)
        return _update(t), b
    a, t.left = _split(t.left, k)
    return a, _update(t)


def _merge(a, b):
    if a is None or b is None:
        return a or b
    if a.priority < b.priority:
        a.right = _merge(a.right, b)
        return _update(a)
    b.left = _merge(a, b.left)
    return _update(b)


class Treap:
    def __init__(self):
        self._root = None

    def _has(self, k):
        t = self._root
        while t and t.key != k:
            t = t.left if k < t.key else t.right
        return t is not None

    def add(self, k, priority):
        if self._has(k):
            return False
        a, b = _split(self._root, k)
        self._root = _merge(_merge(a, _Node(k, priority)), b)
        return True

    def remove(self, k):
        def cut(t):
            if t.key == k:
                return _merge(t.left, t.right)
            if k < t.key:
                t.left = cut(t.left)
            else:
                t.right = cut(t.right)
            return _update(t)

        if not self._has(k):
            return False
        self._root = cut(self._root)
        return True

    def at_index(self, i):
        if not 0 <= i < _n(self._root):
            raise IndexError(i)
        t = self._root
        while i != _n(t.left):
            if i < _n(t.left):
                t = t.left
            else:
                i, t = i - _n(t.left) - 1, t.right
        return t.key

    def count_below(self, k):
        count, t = 0, self._root
        while t:
            if t.key < k:
                count, t = count + _n(t.left) + 1, t.right
            else:
                t = t.left
        return count

    def shape(self):
        def walk(t):
            return [t.key] + walk(t.left) + walk(t.right) if t else []
        return walk(self._root)`,
    ops: '[[(), ("add", 5, 50), ("add", 3, 20), ("add", 8, 70), ("add", 4, 10), ("add", 5, 1), ("shape",), ("at_index", 2), ("count_below", 6), ("remove", 4), ("remove", 4), ("shape",), ("at_index", 3)]]',
    gen: '(lambda pr: [()] + [R.choice([("add", R.randint(0, 25), pr.pop()), ("add", R.randint(0, 25), pr.pop()), ("remove", R.randint(0, 25)), ("at_index", R.randint(0, 8)), ("count_below", R.randint(0, 26)), ("shape",)]) for _ in range(30)] + [("shape",)])(R.sample(range(1000), 200))' }),
  fn({ en: '**Cut and paste** (contest classic). `text` is a string, and each operation `(a, b)` (1-based, inclusive) cuts out the characters a…b and puts them at the end. Return the final text. Lists with slices are fine for small inputs; write it with an implicit treap so that 5 000 operations on a long text are fast.', hi: '**Cut aur paste** (contest classic). `text` string hai, har operation `(a, b)` (1 se ginti, inclusive) characters a…b kaat kar ant mein lagata hai. Aakhri text return karo. Chhoti input par slices chalte hain; implicit treap se likho taaki lambe text par 5 000 operations tez hon.', sig: 'cut_paste(text, ops)', big: '("abcdefghij" * 1500, [(lambda a, b: (min(a, b), max(a, b)))(R.randint(1, 15000), R.randint(1, 15000)) for _ in range(300)])', limit: 5,
    sol: c`import random

def cut_paste(text, ops):
    # node = [priority, size, char, left, right]; the "key" is the position
    def size(t):
        return t[1] if t else 0

    def update(t):
        t[1] = 1 + size(t[3]) + size(t[4])
        return t

    def split(t, n):
        """The first n characters, and the rest."""
        if t is None:
            return None, None
        if size(t[3]) < n:
            t[4], rest = split(t[4], n - size(t[3]) - 1)
            return update(t), rest
        first, t[3] = split(t[3], n)
        return first, update(t)

    def merge(a, b):
        if a is None or b is None:
            return a or b
        if a[0] < b[0]:
            a[4] = merge(a[4], b)
            return update(a)
        b[3] = merge(a, b[3])
        return update(b)

    def build(lo, hi, low):
        """A balanced start with increasing priorities downwards."""
        if lo == hi:
            return None
        mid = (lo + hi) // 2
        priority = low + (1 - low) * random.random() / (hi - lo + 1)
        return update([priority, 1, text[mid], build(lo, mid, priority), build(mid + 1, hi, priority)])

    root = build(0, len(text), 0.0)
    for a, b in ops:
        first, rest = split(root, a - 1)
        middle, last = split(rest, b - a + 1)
        root = merge(merge(first, last), middle)

    out, stack, t = [], [], root
    while stack or t:
        while t:
            stack.append(t)
            t = t[3]
        t = stack.pop()
        out.append(t[2])
        t = t[4]
    return "".join(out)`, ref: c`def cut_paste(text, ops):
    for a, b in ops:
        text = text[:a - 1] + text[b:] + text[a - 1:b]
    return text`, gen: '(lambda s: (s, [(lambda a, b: (min(a, b), max(a, b)))(R.randint(1, len(s)), R.randint(1, len(s))) for _ in range(R.randint(0, 4))]))(rand_str(R, R.randint(1, 10)))', ex: ['cut_paste("AYBABTU", [(3, 5), (3, 5)]) == "AYABTUB"'] }),
);
