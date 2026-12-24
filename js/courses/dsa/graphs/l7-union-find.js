// DSA › Graphs › 7. Union-find from zero. Original lesson for CodeSeekho.
import { c, p, h, tip, warn, ex, quiz, mcq, out, fn, cls, prog, lesson } from '../kit.js';

export const UF = c`class Groups:
    def __init__(self, n):
        self.parent, self.size, self.count = list(range(n)), [1] * n, n

    def find(self, x):
        while self.parent[x] != x:
            self.parent[x] = self.parent[self.parent[x]]
            x = self.parent[x]
        return x

    def union(self, a, b):
        a, b = self.find(a), self.find(b)
        if a == b:
            return False
        if self.size[a] < self.size[b]:
            a, b = b, a
        self.parent[b] = a
        self.size[a] += self.size[b]
        self.count -= 1
        return True`;

export default lesson('union-find', 'Union-find: groups that grow together', 'Union-find: jo groups judte jaate hain',
  p(`At the beginning of a school trip nobody knows anybody. Then news comes in: "Asha and Ravi are friends", "Ravi and Meena are friends", … After each piece of news somebody asks: "Do Asha and Meena belong to the same circle?"

You could run a DFS for each question. But there may be 100 000 pieces of news and 100 000 questions, mixed. **Union-find** (also: disjoint sets, DSU, partition) answers both practically in constant time. It knows only two operations:

- \`union(a, b)\`: join the group of a with the group of b.
- \`find(x)\`: return the **representative** of x's group. Two elements are in the same group exactly if their representatives are the same.`,
    `School trip ki shuruaat mein koi kisi ko nahi jaanta. Phir khabrein aati hain: "Asha aur Ravi dost hain", "Ravi aur Meena dost hain", … Har khabar ke baad koi poochhta hai: "Kya Asha aur Meena ek hi group mein hain?"

Har sawaal par DFS chala sakte ho. Par 1,00,000 khabrein aur 1,00,000 sawaal mile-jule ho sakte hain. **Union-find** (disjoint sets, DSU, partition bhi) dono lagbhag constant time mein karta hai. Usme sirf do operations:

- \`union(a, b)\`: a ka group b ke group se jodo.
- \`find(x)\`: x ke group ka **representative** return karo. Do elements ek group mein theek tabhi hain jab unke representatives same hon.`),
  h('The idea: everybody has a boss', 'Idea: har kisi ka ek boss'),
  ex('Trees of parents', 'Parents ke trees', c`parent = list(range(8))                 # everybody is his own boss: 8 groups

def find(x):
    while parent[x] != x:               # climb up until somebody is his own boss
        x = parent[x]
    return x

def union(a, b):
    ra, rb = find(a), find(b)
    if ra != rb:
        parent[rb] = ra                 # the boss of one group gets a boss: ONE assignment
    return ra != rb

for a, b in [(0, 1), (2, 3), (1, 3), (5, 6), (3, 0)]:
    print(f"union({a}, {b}) -> {union(a, b)!s:<5} parent = {parent}")
print("0 and 2 together?", find(0) == find(2), "   0 and 5?", find(0) == find(5))
print("groups:", sum(parent[x] == x for x in range(8)))`,
    `- A group is a tree whose arrows point **up** to the root. The root is the representative.
- \`union\` changes a single pointer: the root of one tree gets the root of the other as parent. Always join the **roots**, never a and b themselves.
- The last call returns False: 3 and 0 were together already. In a graph that means: this edge closes a **cycle**.`,
    `- Group ek tree hai jiske teer **upar** root ki taraf hain. Root representative hai.
- \`union\` sirf ek pointer badalta hai: ek tree ke root ka parent doosre tree ka root. Hamesha **roots** jodo, a aur b ko seedhe nahi.
- Aakhri call False deta hai: 3 aur 0 pehle se saath the. Graph mein iska matlab: ye edge **cycle** banati hai.`),
  h('Two tricks that make it fast', 'Do tricks jo ise tez banate hain'),
  p(`Without care the tree can become a long chain, and find needs n steps. Two small ideas prevent it:

1. **Union by size**: hang the **smaller** tree below the root of the larger one. Each time an element gets one level deeper, its group at least doubles. So the depth is at most log₂ n.
2. **Path compression**: after climbing from x to the root, let **all** vertices on the way point directly to the root. The next question about them takes one step.

With both together, m operations on n elements cost O(m · α(n)), where α is the inverse Ackermann function. α(n) ≤ 4 for every number of elements that fits into the universe. The function log* n (how often must you take the logarithm until you reach 1?) is nearly as small: log*(65 536) = 4.`,
    `Dhyaan na do to tree lambi chain ban sakta hai, aur find ko n kadam lagte hain. Do chhote ideas ise rokte hain:

1. **Union by size**: **chhote** tree ko bade ke root ke neeche latkao. Har baar jab element ek level neeche jaata hai, uska group kam se kam double hota hai. To depth zyada se zyada log₂ n.
2. **Path compression**: x se root tak chadhne ke baad raaste ke **saare** vertices ko seedha root par point karwao. Unke baare mein agla sawaal ek kadam mein.

Dono saath mein: n elements par m operations ka kharcha O(m · α(n)), jahan α inverse Ackermann function hai. Duniya mein samaane wali har ginti ke liye α(n) ≤ 4. log* n function (kitni baar logarithm lein ki 1 aa jaye?) bhi lagbhag itna hi chhota: log*(65,536) = 4.`),
  ex('The version to learn by heart', 'Yaad karne wala version', c`class Groups:
    def __init__(self, n):
        self.parent = list(range(n))
        self.size = [1] * n
        self.count = n                       # number of groups

    def find(self, x):
        root = x
        while self.parent[root] != root:
            root = self.parent[root]
        while x != root:                     # second walk: everybody points to the root now
            self.parent[x], x = root, self.parent[x]
        return root

    def union(self, a, b):
        a, b = self.find(a), self.find(b)
        if a == b:
            return False
        if self.size[a] < self.size[b]:
            a, b = b, a                      # a is the larger one
        self.parent[b] = a
        self.size[a] += self.size[b]
        self.count -= 1
        return True

g = Groups(6)
for a, b in [(0, 1), (2, 3), (4, 5), (1, 3), (3, 5)]:
    g.union(a, b)
print(g.parent, "groups:", g.count)
print(g.find(5), g.parent)`,
    `- \`count\` and \`size\` cost nothing extra and answer the most common questions: how many groups? how big is mine?
- The compression changes the tree but never the groups.
- \`self.parent[x], x = root, self.parent[x]\`: the right side is computed first, so x still knows its old parent.`,
    `- \`count\` aur \`size\` ka alag kharcha nahi, aur sabse aam sawaalon ka jawab dete hain: kitne groups? mera kitna bada?
- Compression tree badalta hai, groups kabhi nahi.
- \`self.parent[x], x = root, self.parent[x]\`: daayan side pehle nikalta hai, to x ko apna purana parent abhi pata hai.`),
  p(`**Variants of compression.** *Path halving* lets every second vertex on the way point to its **grandparent** while you climb: \`parent[x] = parent[parent[x]]; x = parent[x]\`. One walk, one line, and just as good. (A single walk that gives everybody only the grandparent halves the path; it isn't flat at once, but repeated finds flatten it quickly.)

But beware of clumsy versions: if you keep a list of all vertices seen so far and update **all of them at every step**, a path of length h costs 1 + 2 + … + h, that is about h²/2 steps.`,
    `**Compression ke prakaar.** *Path halving* chadhte waqt raaste ke har doosre vertex ko uske **grandparent** par point karwata hai: \`parent[x] = parent[parent[x]]; x = parent[x]\`. Ek walk, ek line, aur utna hi achha. (Ek walk jo sabko sirf grandparent de, path aadha karti hai; turant flat nahi, par baar-baar find se jaldi flat hota hai.)

Par bhaddi versions se bacho: agar ab tak dekhe saare vertices ki list rakho aur **har kadam par un sabko** update karo, to h length ka path 1 + 2 + … + h, yaani lagbhag h²/2 kadam leta hai.`),
  tip(`**When union-find, when DFS?** Edges arrive one after another and questions come in between → union-find. The graph is fixed and you need paths, orders or distances → DFS/BFS. Union-find can only **join**. If edges are deleted, try to process everything **backwards**: then deleting becomes joining.`,
    `**Kab union-find, kab DFS?** Edges ek ke baad ek aati hain aur beech mein sawaal → union-find. Graph pakka hai aur paths, orders ya distances chahiye → DFS/BFS. Union-find sirf **jod** sakta hai. Edges delete hoti hon to sab **ulta** chalao: tab delete karna jodna ban jaata hai.`),
  warn(`Compare \`find(a) == find(b)\`, never \`parent[a] == parent[b]\`. The parent need not be the root.`,
    `\`find(a) == find(b)\` compare karo, \`parent[a] == parent[b]\` kabhi nahi. Parent root ho ye zaroori nahi.`),

  quiz(
    mcq('100 elements, 60 calls of union returned True and 25 returned False. How many groups are left?', '100 elements, union ke 60 calls True aur 25 False. Kitne groups bache?', ['40', '15', '75', '60'], 0, 'Each True reduces the number by one: 100 − 60.', 'Har True ginti ek ghatata hai: 100 − 60.'),
    mcq('With union by size: how deep can a tree with 1000 elements be at most (edges)?', 'Union by size: 1000 elements ka tree zyada se zyada kitna gehra (edges)?', ['9', '999', '31', '500'], 0, 'Depth k needs at least 2ᵏ elements; 2⁹ = 512 ≤ 1000 < 1024.', 'Depth k ke liye kam se kam 2ᵏ elements; 2⁹ = 512 ≤ 1000 < 1024.'),
    mcq('Somebody collects the vertices of the way in a list and, at each step up, sets the parent of **every** vertex in the list again. Cost for a path of length h?', 'Koi raaste ke vertices list mein rakhta hai aur har kadam upar list ke **har** vertex ka parent phir set karta hai. h length ke path ka kharcha?', ['Θ(h²)', 'Θ(h)', 'Θ(log h)', 'Θ(h log h)'], 0, '1 + 2 + … + h assignments. Two separate walks need only 2h.', '1 + 2 + … + h assignments. Do alag walks ko sirf 2h.'),
    out('parent = [0, 0, 1, 2, 3]\ndef find(x):\n    while parent[x] != x:\n        parent[x] = parent[parent[x]]\n        x = parent[x]\n    return x\nfind(4)\nprint(parent)', '[0, 0, 0, 2, 2]', '4 gets the grandparent 2, then 2 gets the grandparent 0. The vertices 3 and 1 are skipped.', '4 ko grandparent 2 milta hai, phir 2 ko grandparent 0. Vertices 3 aur 1 chhoot jaate hain.'),
  ),

  h('Practice: the structure', 'Practice: structure'),
  cls({ name: 'QuickFind', en: '**The other way: labels.** Each element knows the label of its group, so `find(x)` is one look. `union(a, b)` gives all members of the **smaller** group the label of the larger one (equal sizes: the group of a wins), using a list of members per label. Start: x has the label x. `union` → True/False; `members(x)` → sorted list of x\'s group.', hi: '**Doosra tareeka: labels.** Har element apne group ka label jaanta hai, to `find(x)` ek nazar. `union(a, b)` **chhote** group ke saare members ko bade ka label deta hai (barabar size: a ka group jeetta hai), har label ke members ki list se. Shuru: x ka label x. `union` → True/False; `members(x)` → x ke group ki sorted list.',
    starter: c`class QuickFind:
    def __init__(self, n):
        pass

    def find(self, x):
        pass

    def union(self, a, b):
        pass

    def members(self, x):
        pass
`,
    sol: c`class QuickFind:
    def __init__(self, n):
        self._label = list(range(n))
        self._members = [[x] for x in range(n)]

    def find(self, x):
        return self._label[x]

    def union(self, a, b):
        a, b = self._label[a], self._label[b]
        if a == b:
            return False
        if len(self._members[a]) < len(self._members[b]):
            a, b = b, a
        for x in self._members[b]:                 # each element is relabelled at most log n times
            self._label[x] = a
        self._members[a] += self._members[b]
        self._members[b] = []
        return True

    def members(self, x):
        return sorted(self._members[self._label[x]])`,
    ops: '[[(6,), ("union", 0, 1), ("union", 2, 1), ("find", 2), ("union", 3, 4), ("union", 4, 0), ("find", 3), ("members", 2), ("union", 1, 3)]]', gen: '[(8,)] + [R.choice([("union", R.randrange(8), R.randrange(8)), ("union", R.randrange(8), R.randrange(8)), ("find", R.randrange(8)), ("members", R.randrange(8))]) for _ in range(16)]' }),
  cls({ name: 'UnionFind', en: '**Union-find with names.** Elements are any hashable values that appear for the first time when they are used. `union(a, b)` → True if two groups were joined; `same(a, b)`; `size(a)` of the group; `count()` = number of groups of all elements seen so far. Union by size and path compression.', hi: '**Naamon wala union-find.** Elements koi bhi hashable values jo pehli baar use hone par bante hain. `union(a, b)` → do groups jude to True; `same(a, b)`; `size(a)` group ka size; `count()` = ab tak dekhe saare elements ke groups ki ginti. Union by size aur path compression.',
    starter: c`class UnionFind:
    def __init__(self):
        pass

    def union(self, a, b):
        pass

    def same(self, a, b):
        pass

    def size(self, a):
        pass

    def count(self):
        pass
`,
    sol: c`class UnionFind:
    def __init__(self):
        self._parent, self._size, self._count = {}, {}, 0

    def _find(self, x):
        if x not in self._parent:
            self._parent[x], self._size[x] = x, 1
            self._count += 1
        root = x
        while self._parent[root] != root:
            root = self._parent[root]
        while x != root:
            self._parent[x], x = root, self._parent[x]
        return root

    def union(self, a, b):
        a, b = self._find(a), self._find(b)
        if a == b:
            return False
        if self._size[a] < self._size[b]:
            a, b = b, a
        self._parent[b] = a
        self._size[a] += self._size[b]
        self._count -= 1
        return True

    def same(self, a, b):
        return self._find(a) == self._find(b)

    def size(self, a):
        return self._size[self._find(a)]

    def count(self):
        return self._count`,
    ops: '[[(), ("union", "Asha", "Ravi"), ("union", "Meena", "John"), ("same", "Asha", "John"), ("count",), ("union", "Ravi", "John"), ("size", "Meena"), ("same", "Asha", "John"), ("union", "Asha", "Meena"), ("count",), ("size", "Tara"), ("count",)]]', gen: '[()] + [R.choice([("union", R.choice("ABCDEFGH"), R.choice("ABCDEFGH")), ("same", R.choice("ABCDEFGH"), R.choice("ABCDEFGH")), ("size", R.choice("ABCDEFGH")), ("count",)]) for _ in range(22)]' }),
  fn({ en: 'Return the parent list after a `find(x)` with full **path compression**.', hi: 'Poore **path compression** wale `find(x)` ke baad parent list return karo.', sig: 'after_find(parent, x)',
    sol: c`def after_find(parent, x):
    parent = parent[:]
    root = x
    while parent[root] != root:
        root = parent[root]
    while x != root:
        parent[x], x = root, parent[x]
    return parent`, ref: c`def after_find(parent, x):
    way = [x]
    while parent[way[-1]] != way[-1]:
        way.append(parent[way[-1]])
    return [way[-1] if v in way else u for v, u in enumerate(parent)]`, gen: '(lambda n: ([R.choice([max(v - 1, 0), R.randint(0, v)]) for v in range(n)], n - 1))(R.randint(1, 9))', ex: ['after_find([0, 0, 1, 2, 2], 3) == [0, 0, 0, 0, 2]'] }),
  fn({ en: '**Everybody one step up.** First collect all vertices on the way from x to the root, then set the parent of each of them (as read before the change) to its old **grandparent**. Return the new parent list. Does one such find make the path flat? Compare with the problem above.', hi: '**Sab ek kadam upar.** Pehle x se root tak ke saare vertices ikatthe karo, phir har ek ka parent (badlav se pehle ki values se) uska purana **grandparent** banao. Nayi parent list return karo. Kya aisa ek find path ko flat banata hai? Upar wale se compare karo.', sig: 'one_step_up(parent, x)',
    sol: c`def one_step_up(parent, x):
    way = [x]
    while parent[way[-1]] != way[-1]:
        way.append(parent[way[-1]])
    new = parent[:]
    for v in way:
        new[v] = parent[parent[v]]            # the path of length h becomes two paths of length h / 2
    return new`, gen: '(lambda n: ([R.choice([max(v - 1, 0), R.randint(0, v)]) for v in range(n)], n - 1))(R.randint(1, 9))', ex: ['one_step_up([0, 0, 1, 2, 3], 4) == [0, 0, 0, 1, 2]'] }),

  h('Practice: connected or not?', 'Practice: juda ya nahi?'),
  fn({ en: 'Return the number of connected components, with union-find.', hi: 'Union-find se connected components ki ginti return karo.', sig: 'count_components(n, edges)',
    sol: c`${UF}

def count_components(n, edges):
    g = Groups(n)
    for u, v in edges:
        g.union(u, v)
    return g.count`, ref: c`def count_components(n, edges):
    lab = list(range(n))
    for _ in range(n):
        for u, v in edges:
            lab[u] = lab[v] = min(lab[u], lab[v])
    return len(set(lab))`, gen: 'rand_graph(R, m=R.randint(0, 7))', ex: ['count_components(5, [[2, 3], [3, 4], [0, 4], [2, 4], [1, 3]]) == 1', 'count_components(5, [[0, 2], [0, 1], [1, 3]]) == 2'] }),
  fn({ en: 'The numbers of **groups after each edge**: edges arrive one after another; return the list of the numbers of components after 1, 2, … edges.', hi: '**Har edge ke baad groups** ki ginti: edges ek ke baad ek aati hain; 1, 2, … edges ke baad components ki ginti ki list return karo.', sig: 'groups_over_time(n, edges)',
    sol: c`${UF}

def groups_over_time(n, edges):
    g, out = Groups(n), []
    for u, v in edges:
        g.union(u, v)
        out.append(g.count)
    return out`, gen: 'rand_graph(R)', ex: ['groups_over_time(4, [[0, 1], [2, 3], [1, 0], [1, 2]]) == [3, 2, 2, 1]'] }),
  fn({ en: '`logs[i] = [time, a, b]`: at this time a and b become friends (n persons 0 … n − 1, times different, not sorted). Return the first time at which all belong to one circle, or -1. (n ≥ 2)', hi: '`logs[i] = [time, a, b]`: is time a aur b dost bante hain (n log 0 … n − 1, times alag, sorted nahi). Pehla time return karo jab sab ek group mein hon, ya -1. (n ≥ 2)', sig: 'all_friends_at(logs, n)',
    sol: c`${UF}

def all_friends_at(logs, n):
    g = Groups(n)
    for time, a, b in sorted(logs):
        g.union(a, b)
        if g.count == 1:
            return time
    return -1`, gen: '(lambda g: ([[t, *e] for t, e in zip(R.sample(range(100), len(g[1])), g[1])], g[0]))(rand_graph(R, n=R.randint(2, 6)))', ex: ['all_friends_at([[11, 0, 2], [74, 0, 1], [18, 1, 3]], 4) == 74', 'all_friends_at([[67, 1, 3], [9, 0, 4]], 5) == -1'] }),
  fn({ en: 'n computers, `cables` between them. You may pull out a cable and plug it in elsewhere. Return the fewest moves to connect all, or -1.', hi: 'n computers, unke beech `cables`. Cable nikaalkar kahin aur laga sakte ho. Sabko jodne ke kam se kam moves ya -1 return karo.', sig: 'cables_to_move(n, cables)',
    sol: c`${UF}

def cables_to_move(n, cables):
    if len(cables) < n - 1:
        return -1
    g = Groups(n)
    for u, v in cables:
        g.union(u, v)
    return g.count - 1                     # there are enough spare cables, each joins two groups`, gen: 'rand_graph(R)', ex: ['cables_to_move(5, [[2, 3], [2, 4], [0, 4], [0, 3], [3, 4]]) == 1', 'cables_to_move(3, [[1, 2], [0, 2], [0, 1]]) == 0'] }),
  fn({ en: 'Equations like `"a==b"` and `"b!=c"` (small letters). Can all be true at once?', hi: '`"a==b"` aur `"b!=c"` jaisi equations (chhote letters). Kya sab ek saath sach ho sakti hain?', sig: 'equations_ok(equations)', one: true,
    sol: c`def equations_ok(equations):
    parent = {}

    def find(x):
        parent.setdefault(x, x)
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x

    for e in equations:
        if e[1] == "=":
            parent[find(e[0])] = find(e[3])
    return all(find(e[0]) != find(e[3]) for e in equations if e[1] == "!")      # only now check the others`, ref: c`def equations_ok(equations):
    from itertools import product
    ls = sorted({e[0] for e in equations} | {e[3] for e in equations})
    for q in product(range(len(ls)), repeat=len(ls)):
        v = dict(zip(ls, q))
        if all((v[e[0]] == v[e[3]]) == (e[1] == "=") for e in equations):
            return True
    return not ls`, gen: '[R.choice("abcd") + R.choice(["==", "==", "!="]) + R.choice("abcd") for _ in range(R.randint(1, 6))]', ex: ['equations_ok([\'b==c\', \'c!=a\', \'a==d\', \'a==c\', \'c==d\']) is False', 'equations_ok([\'c==c\', \'b!=c\', \'a!=c\']) is True'] }),
  prog({ en: '**Communities.** Read n and q, then q queries: `M a b` merges the communities of the persons a and b (1 … n), `Q a` asks for the size of a\'s community. Print the answers.', hi: '**Communities.** n aur q padho, phir q queries: `M a b` insaan a aur b (1 … n) ki communities jodta hai, `Q a` a ki community ka size poochhta hai. Jawab print karo.',
    sol: c`n, q = map(int, input().split())
parent, size = list(range(n + 1)), [1] * (n + 1)

def find(x):
    while parent[x] != x:
        parent[x] = parent[parent[x]]
        x = parent[x]
    return x

for _ in range(q):
    kind, *who = input().split()
    a = find(int(who[0]))
    if kind == "Q":
        print(size[a])
    else:
        b = find(int(who[1]))
        if a != b:
            if size[a] < size[b]:
                a, b = b, a
            parent[b] = a
            size[a] += size[b]`, inputs: ['5 6\nM 1 4\nQ 4\nM 2 5\nM 5 4\nQ 1\nQ 3'], gen: '(lambda n, q: f"{n} {q}\\n" + "".join(R.choice([f"M {R.randint(1, n)} {R.randint(1, n)}\\n", f"Q {R.randint(1, n)}\\n"]) for _ in range(q)))(R.randint(1, 8), R.randint(1, 12))' }),
  prog({ en: '**Languages.** n employees; line i holds k and then k languages (1 … m) that employee i knows. Employees can talk directly if they share a language, or through others. A company pays 1 coin to teach one language to one employee. Print the fewest coins so that everybody can talk with everybody. (First line: n m.)', hi: '**Languages.** n employees; line i mein k aur phir k languages (1 … m) jo employee i jaanta hai. Common language ho to seedhe baat, ya doosron ke zariye. Ek employee ko ek language sikhane ka 1 coin. Kam se kam coins print karo taaki sab sabse baat kar sakein. (Pehli line: n m.)',
    sol: c`n, m = map(int, input().split())
parent = list(range(n + m + 1))                 # employees 0..n-1, languages n+1..n+m

def find(x):
    while parent[x] != x:
        parent[x] = parent[parent[x]]
        x = parent[x]
    return x

nobody_speaks = True
for i in range(n):
    for lang in list(map(int, input().split()))[1:]:
        parent[find(i)] = find(n + lang)        # a language is just another member of the group
        nobody_speaks = False
groups = len({find(i) for i in range(n)})
print(groups if nobody_speaks else groups - 1)`, inputs: ['4 4\n1 1\n2 1 3\n1 4\n0', '3 2\n1 2\n1 2\n1 1', '3 2\n0\n0\n0'], gen: '(lambda n, m: f"{n} {m}\\n" + "\\n".join((lambda ls: " ".join(map(str, [len(ls)] + ls)))(R.sample(range(1, m + 1), R.randint(0, min(m, 2)))) for _ in range(n)))(R.randint(1, 6), R.randint(1, 5))' }),
);
