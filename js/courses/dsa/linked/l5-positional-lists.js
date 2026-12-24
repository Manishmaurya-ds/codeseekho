// DSA › Linked lists › 5. Positional lists, cursors, move-to-front and favourites. Original lesson written for CodeSeekho.
import { c, p, h, tip, warn, ex, quiz, mcq, out, fn, cls, lesson } from '../kit.js';

// The given class: our own small positional list (positions are nodes, with sentinels at both ends).
const PLIST = c`class Node:
    def __init__(self, value):
        self.value, self.prev, self.next = value, None, None


class PositionalList:
    """A doubly linked list. first(), last(), before(p), after(p) return a node (a position) or None."""

    def __init__(self, values=()):
        self._head, self._tail = Node(None), Node(None)      # sentinels
        self._head.next, self._tail.prev = self._tail, self._head
        self._n = 0
        for v in values:
            self.add_last(v)

    def __len__(self):
        return self._n

    def _real(self, node):
        return None if node is self._head or node is self._tail else node

    def first(self):
        return self._real(self._head.next)

    def last(self):
        return self._real(self._tail.prev)

    def before(self, p):
        return self._real(p.prev)

    def after(self, p):
        return self._real(p.next)

    def _link(self, a, node, b):
        a.next, node.prev, node.next, b.prev = node, a, b, node
        self._n += 1
        return node

    def add_first(self, v):
        return self._link(self._head, Node(v), self._head.next)

    def add_last(self, v):
        return self._link(self._tail.prev, Node(v), self._tail)

    def add_before(self, p, v):
        return self._link(p.prev, Node(v), p)

    def add_after(self, p, v):
        return self._link(p, Node(v), p.next)

    def delete(self, p):
        p.prev.next, p.next.prev = p.next, p.prev
        self._n -= 1
        return p.value

    def __iter__(self):
        node = self._head.next
        while node is not self._tail:
            yield node.value
            node = node.next
`;
const CHECK = c`def check_links(L):
    """Values from front to back; also makes sure that every prev link and the length are right."""
    out, last, node = [], L._head, L._head.next
    while node is not L._tail:
        if node is None or node.prev is not last or len(out) > 500:
            return "the links are broken near position " + str(len(out))
        out.append(node.value)
        last, node = node, node.next
    if L._tail.prev is not last or len(out) != len(L):
        return "the links or the length at the end are wrong"
    return out`;

const withList = (stub, sol, runner, check = true) => ({
  starter: `${PLIST}\n\n${stub.trim()}\n\n\n# test helper: leave this part as it is\n${check ? CHECK + '\n\n\n' : ''}${runner.trim()}\n`,
  sol: `${PLIST}\n\n${sol.trim()}\n\n\n${check ? CHECK + '\n\n\n' : ''}${runner.trim()}`,
});

export default lesson('positional-lists', 'Positional lists, cursors and move-to-front', 'Positional lists, cursors aur move-to-front',
  p(`With an array you say "item number 5". But numbers change: insert something in front, and item 5 becomes item 6. In a text editor you don't think "insert at character 3817"; you think "insert **here**, where my cursor is". In a waiting line you don't remember your number either; you remember the person you're standing next to.

A **position** is such a "here": a small object that points to one place in a list and stays correct while other items come and go. A list that works with positions is called a **positional list**. With a doubly linked list underneath, a position can simply be a node.

| Operation | Meaning | Cost |
|---|---|---|
| \`first()\`, \`last()\` | the position at one end, or None | O(1) |
| \`before(p)\`, \`after(p)\` | the neighbour, or None | O(1) |
| \`add_first(v)\`, \`add_last(v)\` | add at an end; returns the new position | O(1) |
| \`add_before(p, v)\`, \`add_after(p, v)\` | add next to p | O(1) |
| \`delete(p)\` | remove that item | O(1) |

Compare: an array needs O(n) to insert or delete in the middle, because it must shift items. The price of a linked list is that you can't jump to "item number 5" in O(1), and each item needs extra memory for its links.

**Which one should I use?** Array: much reading by index, adding mostly at the end, compact memory. Linked list: many insertions and deletions at places you already hold a position for, or a guaranteed O(1) per operation (an array's append is O(1) only *on average*; now and then it copies everything, which matters in real-time systems).`,
    `Array mein tum kehte ho "item number 5". Lekin numbers badalte hain: aage kuch daala to item 5, item 6 ban gaya. Text editor mein tum "character 3817 par daalo" nahi sochte; tum sochte ho "**yahan** daalo, jahan mera cursor hai". Line mein khade hokar bhi apna number nahi, apne paas khada vyakti yaad rakhte ho.

**Position** aisa hi "yahan" hai: chhota object jo list ki ek jagah ki taraf ishaara karta hai aur doosre items ke aane-jaane par bhi sahi rehta hai. Positions se chalne wali list **positional list** kehlati hai. Neeche doubly linked list ho to position bas ek node ho sakti hai.

| Operation | Matlab | Keemat |
|---|---|---|
| \`first()\`, \`last()\` | ek sire ki position, ya None | O(1) |
| \`before(p)\`, \`after(p)\` | padosi, ya None | O(1) |
| \`add_first(v)\`, \`add_last(v)\` | sire par jodo; nayi position milti hai | O(1) |
| \`add_before(p, v)\`, \`add_after(p, v)\` | p ke paas jodo | O(1) |
| \`delete(p)\` | wo item hatao | O(1) |

Tulna: array ko beech mein insert ya delete ke liye O(n) chahiye, kyunki items khiskaane padte hain. Linked list ki keemat ye hai ki "item number 5" par O(1) mein nahi kood sakte, aur har item ko links ke liye extra memory chahiye.

**Kaunsa use karoon?** Array: index se bahut padhna, zyaadatar aakhir mein jodna, kam memory. Linked list: un jagahon par bahut insert aur delete jinki position haath mein hai, ya har operation ka pakka O(1) (array ka append sirf *ausat* mein O(1) hai; kabhi-kabhi wo sab copy karta hai, jo real-time systems mein maayne rakhta hai).`),

  h('A small positional list', 'Ek chhoti positional list'),
  ex('Positions stay valid while the list changes', 'List badalti hai, positions sahi rehti hain', c`class Node:
    def __init__(self, value):
        self.value, self.prev, self.next = value, None, None

class PositionalList:
    def __init__(self):
        self._head, self._tail = Node(None), Node(None)    # sentinels: never hold data
        self._head.next, self._tail.prev = self._tail, self._head

    def _link(self, a, node, b):                           # put node between a and b
        a.next, node.prev, node.next, b.prev = node, a, b, node
        return node

    def add_last(self, v):
        return self._link(self._tail.prev, Node(v), self._tail)

    def add_before(self, p, v):
        return self._link(p.prev, Node(v), p)

    def delete(self, p):
        p.prev.next, p.next.prev = p.next, p.prev
        return p.value

    def __iter__(self):
        node = self._head.next
        while node is not self._tail:
            yield node.value
            node = node.next

line = PositionalList()
line.add_last("Asha")
ravi = line.add_last("Ravi")          # keep Ravi's position
line.add_last("Bina")
line.add_before(ravi, "Dev")          # Dev stands in front of Ravi
print(list(line))
print("leaves:", line.delete(ravi), "->", list(line))`,
    `- \`add_last\` returns the new node. We store it in \`ravi\`: that is Ravi's position, and it stays right even after Dev squeezes in.
- \`_link\` changes four arrows. Because of the two sentinels there is always a node on both sides, so no special cases are needed.
- \`delete(ravi)\` needs no search: the node knows its neighbours, and they are connected to each other directly.`,
    `- \`add_last\` naya node return karta hai. Hum use \`ravi\` mein rakhte hain: wahi Ravi ki position hai, aur Dev ke beech mein aane par bhi sahi rehti hai.
- \`_link\` chaar arrows badalta hai. Dono sentinels ki wajah se dono taraf hamesha ek node hota hai, isliye special cases nahi chahiye.
- \`delete(ravi)\` ko dhoondhna nahi padta: node apne padosi jaanta hai, aur wo dono seedhe jud jaate hain.`),

  h('Keeping favourites near the front', 'Pasandida cheezein aage rakhna'),
  p(`Think of the apps on your phone or the tabs in a browser. A few are used all the time, most almost never. Two ways to keep such a list:

1. **Count and keep sorted.** Store a counter with each item; after each use, move the item left past items with smaller counts. Finding the top k is then trivial.
2. **Move-to-front (MTF).** After using an item, simply put it at the front. No counting needed. If uses come in bursts (today you open the same document ten times), the item is found almost at once from the second time on.

MTF adapts to what is popular **now**; counting remembers what was popular **overall**. Worst case, both cost O(n) per use: for MTF that happens if you always ask for the item at the very end.`,
    `Phone ki apps ya browser ke tabs socho. Kuch hamesha use hote hain, zyaadatar lagbhag kabhi nahi. Aisi list rakhne ke do tareeke:

1. **Gino aur sorted rakho.** Har item ke saath counter rakho; har use ke baad item ko kam count wale items se left le jao. Phir top k nikaalna aasaan hai.
2. **Move-to-front (MTF).** Item use karne ke baad bas use sabse aage rakh do. Ginti ki zaroorat nahi. Agar use jhund mein aate hain (aaj ek hi document das baar khola), to doosri baar se item turant mil jaata hai.

MTF **abhi** kya popular hai uske hisaab se dhalta hai; ginti **kul mila kar** kya popular tha yaad rakhti hai. Worst case mein dono har use par O(n) lete hain: MTF mein tab jab tum hamesha bilkul aakhri item maango.`),
  ex('Move-to-front at work', 'Move-to-front kaam par', c`def use(items, x):
    steps = items.index(x) + 1        # how many items we look at to find x
    items.remove(x)
    items.insert(0, x)                # put it at the front
    return steps

shelf = list("abcdef")
print([use(shelf, x) for x in "fffeef"], shelf)
shelf = list("abcdef")
print([use(shelf, x) for x in "fedcba"], shelf)`,
    `- The first \`f\` costs 6 steps, the next two only 1 each: a burst becomes cheap.
- In the second run we always ask for the last item: every use costs 6. That is the worst case for this rule.
- We used a Python list for brevity; with a doubly linked list the move itself is O(1) once the node is found.`,
    `- Pehla \`f\` 6 kadam leta hai, agle do sirf 1-1: jhund sasta ho jaata hai.
- Doosri baar hum hamesha aakhri item maangte hain: har use 6 kadam. Is niyam ka yahi worst case hai.
- Chhota rakhne ke liye Python list use ki; doubly linked list mein node milne ke baad hilana O(1) hai.`),
  tip(`In the exercises the class \`PositionalList\` is given at the top of the starter code. A position is a node: read its item with \`p.value\`. Write your part below it, and leave the test helper alone.`,
    `Exercises mein class \`PositionalList\` starter code ke upar di hui hai. Position ek node hai: uska item \`p.value\` se padho. Apna hissa uske neeche likho, aur test helper ko mat chhuo.`),
  warn(`After \`delete(p)\` the position p is dead. Using it again (for example \`add_after(p, …)\`) would attach new items to a node that is no longer in the list.`,
    `\`delete(p)\` ke baad position p khatam hai. Use dobara use karna (jaise \`add_after(p, …)\`) naye items ko aise node se jod dega jo ab list mein hai hi nahi.`),

  quiz(
    mcq('Why does the ADT offer add_first, although add_before(first(), v) seems to do the same?', 'ADT add_first kyun deta hai, jab add_before(first(), v) wahi karta lagta hai?', [['On an empty list first() is None, so there is nothing to add before', 'Khaali list par first() None hai, isliye kiske pehle jodenge'], ['It is shorter to type', 'Type karna chhota hai'], ['add_before is O(n)', 'add_before O(n) hai']], 0, 'Without add_first or add_last an empty list could never get its first item.', 'add_first ya add_last ke bina khaali list ko pehla item kabhi nahi milta.'),
    mcq('Items p q r s t are kept with move-to-front, then used in the order p, q, r, s, t, r, p, t, q. Final order?', 'Items p q r s t move-to-front se rakhe hain, phir p, q, r, s, t, r, p, t, q kram mein use hue. Aakhri kram?', ['q t p r s', 'r p t q s', 't s r q p', 'p q r s t'], 0, 'With MTF the final order is "most recent use first".', 'MTF mein aakhri kram "sabse naya use pehle" hota hai.'),
    mcq('A list has n items and there were exactly k·n uses in total (k ≥ 1). How many items can have been used **fewer than k** times?', 'List mein n items hain aur kul bilkul k·n use hue (k ≥ 1). Kitne items **k se kam** baar use hue ho sakte hain?', [['From 0 up to n − 1', '0 se n − 1 tak'], ['Always 0', 'Hamesha 0'], ['Exactly n / 2', 'Theek n / 2'], ['From 1 up to n', '1 se n tak']], 0, 'All equal: 0. One item gets everything: the other n − 1. Not all n, because the average is k.', 'Sab barabar: 0. Ek item ko sab: baaki n − 1. Saare n nahi, kyunki ausat k hai.'),
    mcq('Which uses reverse a move-to-front list x₁ x₂ … xₙ with O(n) uses?', 'Kaunse use move-to-front list x₁ x₂ … xₙ ko O(n) use mein ulta kar dete hain?', [['Use x₁, x₂, …, xₙ in this order', 'x₁, x₂, …, xₙ isi kram mein use karo'], ['Use xₙ n times', 'xₙ ko n baar'], ['Use xₙ, …, x₁', 'xₙ, …, x₁']], 0, 'The most recent, xₙ, ends in front and x₁ at the back.', 'Sabse naya xₙ aage, aur x₁ peeche.'),
    mcq('n² uses on a move-to-front list of n items can take Ω(n³) steps if you always…', 'n items ki move-to-front list par n² use Ω(n³) kadam le sakte hain agar tum hamesha…', [['ask for the item that is last at that moment', 'us waqt ka aakhri item maango'], ['ask for the first item', 'pehla item maango'], ['ask for the same item', 'wahi item maango']], 0, 'Each use then walks past all n items: n² · n.', 'Tab har use saare n items se guzarta hai: n² · n.'),
    mcq('You must insert in the middle of a list 10⁶ times, always next to a place you already hold. Best choice?', 'Tumhe list ke beech mein 10⁶ baar daalna hai, hamesha us jagah ke paas jo haath mein hai. Sabse accha?', [['A positional (doubly linked) list', 'Positional (doubly linked) list'], ['A Python list', 'Python list'], ['A string', 'String']], 0, 'O(1) each, against O(n) shifting in an array.', 'Har ek O(1), array mein O(n) khiskaana.'),
    out('a = list("pqr")\nfor x in "rqp":\n    a.remove(x)\n    a.insert(0, x)\nprint("".join(a))', 'pqr', 'After r, q, p the most recent is p, then q, then r.', 'r, q, p ke baad sabse naya p, phir q, phir r.'),
  ),

  h('Practice: using positions', 'Practice: positions ka use'),
  fn({ en: 'Write a function `biggest(L)` that returns the largest value of a non-empty positional list, walking with `first()` and `after(p)`.', hi: 'Function `biggest(L)` likho jo non-empty positional list ki sabse badi value de, `first()` aur `after(p)` se chalte hue.', sig: 'run(values)', one: true,
    ...withList(c`def biggest(L):
    pass`, c`def biggest(L):
    p = L.first()
    best = p.value
    while p is not None:
        if p.value > best:
            best = p.value
        p = L.after(p)
    return best`, c`def run(values):
    return biggest(PositionalList(values))`, false), gen: 'rand_list(R, R.randint(1, 9))', ex: ['run([3, 9, 4]) == 9', 'run([-2]) == -2'] }),
  fn({ en: 'Extend the class with two methods: `max()` returns the largest value (`None` for an empty list), and `find(v)` returns the **position** of the first item equal to v, or `None`.', hi: 'Class mein do methods jodo: `max()` sabse badi value de (khaali list par `None`), aur `find(v)` v ke barabar pehle item ki **position**, ya `None`.', sig: 'run(values, v)',
    ...withList(c`class SearchList(PositionalList):
    def max(self):
        pass

    def find(self, v):
        pass`, c`class SearchList(PositionalList):
    def max(self):
        best = None
        for v in self:                      # __iter__ gives the values
            if best is None or v > best:
                best = v
        return best

    def find(self, v):
        p = self.first()
        while p is not None and p.value != v:
            p = self.after(p)
        return p`, c`def run(values, v):
    L = SearchList(values)
    p = L.find(v)
    if p is None:
        return L.max(), None
    steps, q = 0, L.before(p)               # count how many items stand in front
    while q is not None:
        steps, q = steps + 1, L.before(q)
    return L.max(), steps`, false), gen: '(rand_list(R, lo=0, hi=6, nmax=8), R.randint(0, 7))', ex: ['run([4, 7, 7, 1], 7) == (7, 1)', 'run([], 3) == (None, None)'] }),
  fn({ en: 'Write `find_recursive(L, v, p)` **without any loop**: is v at position p? If not, look from the next position on. Start is `L.first()`; return the position or `None`. (It needs O(n) stack space: one waiting call per item.)', hi: '`find_recursive(L, v, p)` **bina kisi loop ke** likho: kya v position p par hai? Nahi to agli position se dekho. Shuru `L.first()` se; position ya `None` return karo. (Isme O(n) stack jagah lagti hai: har item ki ek intezaar karti call.)', sig: 'run(values, v)',
    ...withList(c`def find_recursive(L, v, p):
    pass`, c`def find_recursive(L, v, p):
    if p is None or p.value == v:
        return p
    return find_recursive(L, v, L.after(p))`, c`def run(values, v):
    L = PositionalList(values)
    p = find_recursive(L, v, L.first())
    return None if p is None else (p.value, len(list(L)), L.before(p).value if L.before(p) else "front")`, false), gen: '(rand_list(R, lo=0, hi=6, nmax=8), R.randint(0, 7))', ex: ['run([5, 8, 2], 2) == (2, 3, 8)', 'run([5], 5) == (5, 1, "front")', 'run([5], 6) is None'] }),
  fn({ en: 'Add a method `__reversed__` (a generator) so that `reversed(L)` gives the values from back to front.', hi: 'Method `__reversed__` (generator) jodo taaki `reversed(L)` values peeche se aage de.', sig: 'run(values)', one: true,
    ...withList(c`class TwoWayList(PositionalList):
    def __reversed__(self):
        pass`, c`class TwoWayList(PositionalList):
    def __reversed__(self):
        p = self.last()
        while p is not None:
            yield p.value
            p = self.before(p)`, c`def run(values):
    L = TwoWayList(values)
    back = reversed(L)
    return None if back is None else (list(back), list(L))`, false), gen: 'rand_list(R, nmax=8)', ex: ['run([1, 2, 3]) == ([3, 2, 1], [1, 2, 3])', 'run([]) == ([], [])'] }),
  fn({ en: 'The class offers iteration with `yield`. Write the same thing by hand: a class `ListWalker(L)` with `__next__` (raise `StopIteration` at the end) and `__iter__`, storing only the list and the next position.', hi: 'Class `yield` se iteration deti hai. Wahi cheez haath se likho: class `ListWalker(L)` jisme `__next__` (ant par `StopIteration`) aur `__iter__` ho, aur wo sirf list aur agli position rakhe.', sig: 'run(values)', one: true,
    ...withList(c`class ListWalker:
    def __init__(self, L):
        pass

    def __iter__(self):
        return self

    def __next__(self):
        raise StopIteration`, c`class ListWalker:
    def __init__(self, L):
        self._L = L
        self._p = L.first()

    def __iter__(self):
        return self

    def __next__(self):
        if self._p is None:
            raise StopIteration
        value = self._p.value
        self._p = self._L.after(self._p)
        return value`, c`def run(values):
    L = PositionalList(values)
    a, b = ListWalker(L), ListWalker(L)
    head = next(a, None)
    return head, list(a), list(b)`, false), gen: 'rand_list(R, nmax=7)', ex: ['run([4, 5, 6]) == (4, [5, 6], [4, 5, 6])', 'run([]) == (None, [], [])'] }),
  fn({ en: 'Suppose a list class gives you **only** `is_empty()`, `first()`, `last()`, `before(p)`, `after(p)`, `add_first(v)` and `add_after(p, v)`. Write the two missing operations as functions: `add_at_end(L, v)` and `add_in_front(L, p, v)`. Both must work in every case.', hi: 'Maano list class **sirf** `is_empty()`, `first()`, `last()`, `before(p)`, `after(p)`, `add_first(v)` aur `add_after(p, v)` deti hai. Baaki do operations functions ki tarah likho: `add_at_end(L, v)` aur `add_in_front(L, p, v)`. Dono har case mein chalne chahiye.', sig: 'run(values, k, v)',
    starter: c`def add_at_end(L, v):
    pass


def add_in_front(L, p, v):
    pass


# test helper: a list class with only a few public operations
class Limited:
    def __init__(self, values):
        self.__v = [[v] for v in values]

    def __at(self, p):
        return next(i for i, q in enumerate(self.__v) if q is p)

    def is_empty(self):
        return not self.__v

    def first(self):
        return self.__v[0] if self.__v else None

    def last(self):
        return self.__v[-1] if self.__v else None

    def before(self, p):
        i = self.__at(p)
        return self.__v[i - 1] if i else None

    def after(self, p):
        i = self.__at(p)
        return self.__v[i + 1] if i + 1 < len(self.__v) else None

    def add_first(self, v):
        self.__v.insert(0, [v])

    def add_after(self, p, v):
        self.__v.insert(self.__at(p) + 1, [v])

    def values(self):
        return [q[0] for q in self.__v]


def run(values, k, v):
    L = Limited(values)
    add_at_end(L, v)
    p = L.first()
    if p is None:
        return "nothing was added"
    for _ in range(k):
        p = L.after(p)
    add_in_front(L, p, v + 100)
    return L.values()
`,
    sol: c`def add_at_end(L, v):
    if L.is_empty():
        L.add_first(v)
    else:
        L.add_after(L.last(), v)


def add_in_front(L, p, v):
    q = L.before(p)
    if q is None:
        L.add_first(v)                  # p was the first item
    else:
        L.add_after(q, v)


class Limited:
    def __init__(self, values):
        self.__v = [[v] for v in values]

    def __at(self, p):
        return next(i for i, q in enumerate(self.__v) if q is p)

    def is_empty(self):
        return not self.__v

    def first(self):
        return self.__v[0] if self.__v else None

    def last(self):
        return self.__v[-1] if self.__v else None

    def before(self, p):
        i = self.__at(p)
        return self.__v[i - 1] if i else None

    def after(self, p):
        i = self.__at(p)
        return self.__v[i + 1] if i + 1 < len(self.__v) else None

    def add_first(self, v):
        self.__v.insert(0, [v])

    def add_after(self, p, v):
        self.__v.insert(self.__at(p) + 1, [v])

    def values(self):
        return [q[0] for q in self.__v]


def run(values, k, v):
    L = Limited(values)
    add_at_end(L, v)
    p = L.first()
    if p is None:
        return "nothing was added"
    for _ in range(k):
        p = L.after(p)
    add_in_front(L, p, v + 100)
    return L.values()`, gen: '(lambda a: (a, R.randint(0, len(a)), R.randint(1, 9)))(rand_list(R, nmax=5))', ex: ['run([1, 2], 1, 7) == [1, 107, 2, 7]', 'run([], 0, 3) == [103, 3]'] }),

  h('Practice: relinking nodes', 'Practice: nodes dobara jodna'),
  fn({ en: 'Add `move_to_front(p)`: the item at position p becomes the first, all others keep their order. **Relink the existing node** (no new node, so p stays a valid position), O(1).', hi: '`move_to_front(p)` jodo: position p ka item pehla ban jaaye, baaki apna kram rakhen. **Maujooda node ko dobara jodo** (naya node nahi, taaki p sahi position rahe), O(1).', sig: 'run(values, k)',
    ...withList(c`class MoveList(PositionalList):
    def move_to_front(self, p):
        pass`, c`class MoveList(PositionalList):
    def move_to_front(self, p):
        if p is self._head.next:
            return                                      # already in front
        p.prev.next, p.next.prev = p.next, p.prev       # take p out
        first = self._head.next
        self._head.next, p.prev = p, self._head         # put p between head and the old first
        p.next, first.prev = first, p`, c`def run(values, k):
    L = MoveList(values)
    p = L.first()
    for _ in range(k):
        p = L.after(p)
    L.move_to_front(p)
    if L.first() is not p:
        return "the same node must be in front"
    return check_links(L)`), gen: '(lambda a: (a, R.randrange(len(a))))(rand_list(R, R.randint(1, 7)))', ex: ['run([1, 2, 3, 4], 2) == [3, 1, 2, 4]', 'run([1, 2], 0) == [1, 2]'] }),
  fn({ en: 'Add `swap(p, q)`: the **nodes** at positions p and q change places (don\'t just swap the values, and make no new nodes). Think about neighbours: p directly before q, q directly before p, and p == q.', hi: '`swap(p, q)` jodo: positions p aur q ke **nodes** jagah badlen (sirf values swap mat karo, naye nodes mat banao). Padosiyon ka socho: p theek q se pehle, q theek p se pehle, aur p == q.', sig: 'run(values, i, j)', hint: ['If q is right before p, swap the two names first; then only one neighbour case is left.', 'Agar q theek p se pehle hai to pehle dono naam badlo; phir padosi ka ek hi case bachta hai.'],
    ...withList(c`class SwapList(PositionalList):
    def swap(self, p, q):
        pass`, c`class SwapList(PositionalList):
    def swap(self, p, q):
        if p is q:
            return
        if q.next is p:
            p, q = q, p
        if p.next is q:                       # neighbours: a p q b  ->  a q p b
            a, b = p.prev, q.next
            a.next, q.prev, q.next, p.prev, p.next, b.prev = q, a, p, q, b, p
            return
        a, b, c, d = p.prev, p.next, q.prev, q.next
        a.next, q.prev, q.next, b.prev = q, a, b, q
        c.next, p.prev, p.next, d.prev = p, c, d, p`, c`def run(values, i, j):
    L = SwapList(values)
    nodes = []
    p = L.first()
    while p is not None:
        nodes.append(p)
        p = L.after(p)
    L.swap(nodes[i], nodes[j])
    nodes[i], nodes[j] = nodes[j], nodes[i]
    p, same = L.first(), True
    for node in nodes:
        same = same and p is node
        p = L.after(p) if p is not None else None
    return check_links(L), same`), gen: '(lambda a: (a, R.randrange(len(a)), R.randrange(len(a))))(rand_list(R, R.randint(1, 6)))', n: 60, ex: ['run([1, 2, 3, 4], 0, 3) == ([4, 2, 3, 1], True)', 'run([1, 2, 3], 2, 1) == ([1, 3, 2], True)'] }),
  fn({ en: '**Insertion sort with positions.** Sort the list in increasing order: keep a marker at the end of the sorted part; take the next item (the pivot). If it is not smaller than the marker, the marker moves on. Otherwise delete it and walk left from the marker to find the place to insert it.', hi: '**Positions se insertion sort.** List ko badhte kram mein sort karo: sorted hisse ke ant par marker rakho; agla item (pivot) lo. Wo marker se chhota nahi to marker aage badhe. Warna use delete karo aur marker se left chalkar sahi jagah daalo.', sig: 'run(values)', one: true, forbid: ['sorted', 'sort'],
    ...withList(c`def insertion_sort(L):
    pass`, c`def insertion_sort(L):
    if len(L) < 2:
        return
    marker = L.first()
    while marker is not L.last():
        pivot = L.after(marker)
        value = pivot.value
        if value >= marker.value:
            marker = pivot                       # already in order
        else:
            walk = marker                        # find the leftmost item bigger than value
            while walk is not L.first() and L.before(walk).value > value:
                walk = L.before(walk)
            L.delete(pivot)
            L.add_before(walk, value)`, c`def run(values):
    L = PositionalList(values)
    insertion_sort(L)
    return check_links(L)`), gen: 'rand_list(R, nmax=9)', ex: ['run([5, 2, 8, 2]) == [2, 2, 5, 8]', 'run([]) == []'] }),
  fn({ en: '**Bubble sort with positions.** Make passes from front to back; compare each item with the next one and swap their **values** if they are out of order. Stop when a whole pass made no swap. With a doubly linked list each step is O(1), so the worst case is O(n²), the same as with an array.', hi: '**Positions se bubble sort.** Aage se peeche passes karo; har item ko agle se compare karo aur kram galat ho to unki **values** swap karo. Jab poore pass mein koi swap na ho to ruko. Doubly linked list mein har kadam O(1), isliye worst case O(n²), array jitna hi.', sig: 'run(values)', one: true, forbid: ['sorted', 'sort'],
    ...withList(c`def bubble_sort(L):
    pass`, c`def bubble_sort(L):
    swapped = len(L) > 1
    while swapped:
        swapped = False
        p = L.first()
        while L.after(p) is not None:
            q = L.after(p)
            if p.value > q.value:
                p.value, q.value = q.value, p.value
                swapped = True
            p = q`, c`def run(values):
    L = PositionalList(values)
    bubble_sort(L)
    return check_links(L)`), gen: 'rand_list(R, nmax=9)', ex: ['run([5, 2, 8, 2]) == [2, 2, 5, 8]', 'run([1]) == [1]'] }),
  fn({ en: '**Perfect card shuffle.** The list has 2n items. Cut it into two halves and merge them by taking turns: first of half 1, first of half 2, second of half 1, … Do it with positions: walk one position to the middle, then keep moving the front item of the second half to its new place with `delete` and `add_after`.', hi: '**Perfect card shuffle.** List mein 2n items hain. Use do aadhon mein kaato aur baari-baari jodo: aadhe 1 ka pehla, aadhe 2 ka pehla, aadhe 1 ka doosra, … Positions se karo: ek position beech tak le jao, phir doosre aadhe ke pehle item ko `delete` aur `add_after` se nayi jagah le jaate raho.', sig: 'run(values)', one: true,
    ...withList(c`def card_shuffle(L):
    pass`, c`def card_shuffle(L):
    half = len(L) // 2
    if half == 0:
        return
    left = right = L.first()
    for _ in range(half):
        right = L.after(right)               # first card of the second half
    for _ in range(half):
        nxt = L.after(right)
        value = L.delete(right)
        spot = L.add_after(left, value)      # right behind the card of the first half
        left = L.after(spot)
        right = nxt`, c`def run(values):
    L = PositionalList(values)
    card_shuffle(L)
    return check_links(L)`), gen: 'rand_list(R, 2 * R.randint(0, 6))', ex: ['run([1, 2, 3, 4, 5, 6]) == [1, 4, 2, 5, 3, 6]', 'run([]) == []'] }),

  h('Practice: designs built on positions', 'Practice: positions par bane designs'),
  fn({ en: '**A line people can leave.** Build `FlexQueue` on top of the given list: `join(name)` adds at the back and returns a **ticket** (the position); `serve()` removes and returns the front person or `None`; `leave(ticket)` removes that person from anywhere in O(1). The helper gets events: a name joins, `"serve"`, or a number i meaning "the i-th person who ever joined leaves" (only used while that person is still waiting).', hi: '**Aisi line jise log chhod saken.** Di gayi list par `FlexQueue` banao: `join(name)` peeche jodta hai aur **ticket** (position) deta hai; `serve()` aage wale ko hata kar deta hai ya `None`; `leave(ticket)` us vyakti ko kahin se bhi O(1) mein hataata hai. Helper ko events milte hain: naam judta hai, `"serve"`, ya number i yaani "jo i-va vyakti juda tha wo chala gaya" (sirf tab jab wo abhi line mein ho).', sig: 'run(events)', one: true,
    ...withList(c`class FlexQueue:
    def __init__(self):
        self._line = PositionalList()

    def join(self, name):
        pass

    def serve(self):
        pass

    def leave(self, ticket):
        pass`, c`class FlexQueue:
    def __init__(self):
        self._line = PositionalList()

    def join(self, name):
        return self._line.add_last(name)

    def serve(self):
        front = self._line.first()
        return None if front is None else self._line.delete(front)

    def leave(self, ticket):
        self._line.delete(ticket)`, c`def run(events):
    q, tickets, served, waiting = FlexQueue(), [], [], []
    for e in events:
        if e == "serve":
            served.append(q.serve())
            if waiting:
                waiting.pop(0)
        elif isinstance(e, int):
            if e in waiting:
                q.leave(tickets[e])
                waiting.remove(e)
        else:
            waiting.append(len(tickets))
            tickets.append(q.join(e))
    return served`, false), gen: '[R.choice(["serve", R.choice("abcdefgh"), R.choice("abcdefgh"), R.randint(0, 5)]) for _ in range(R.randint(1, 14))]', n: 40, ex: ['run(["asha", "ravi", "bina", 1, "serve", "serve", "serve"]) == ["asha", "bina", None]'] }),
  cls({ name: 'Favourites', en: '**Sorted by use.** `Favourites()` keeps items ordered by how often they were used, most used first. `use(x)` adds x with count 1 or increases its count, then moves it left past items with a **smaller** count (items with an equal count stay ahead). `top(k)` returns the first k items, `counts()` the list of `(item, count)`, `forget(x)` removes x if present, `reset()` sets all counts to 0 but keeps the order, and `clear()` empties the list.', hi: '**Use ke hisaab se sorted.** `Favourites()` items ko kitni baar use hue us kram mein rakhta hai, sabse zyada pehle. `use(x)` x ko count 1 ke saath jodta hai ya count badhata hai, phir use **chhote** count walon se left le jaata hai (barabar count wale aage hi rehte hain). `top(k)` pehle k items, `counts()` `(item, count)` ki list, `forget(x)` x ho to hataata hai, `reset()` saare counts 0 karta hai par kram rakhta hai, aur `clear()` list khaali karta hai.', forbid: ['sorted', 'sort', 'Counter'],
    starter: c`class Favourites:
    def __init__(self):
        pass

    def use(self, x):
        pass

    def top(self, k):
        pass

    def counts(self):
        pass

    def forget(self, x):
        pass

    def reset(self):
        pass

    def clear(self):
        pass
`,
    sol: c`class Favourites:
    def __init__(self):
        self._items = []                       # [item, count] pairs, highest count first

    def _find(self, x):
        for i, pair in enumerate(self._items):
            if pair[0] == x:
                return i
        return -1

    def use(self, x):
        i = self._find(x)
        if i == -1:
            self._items.append([x, 0])
            i = len(self._items) - 1
        self._items[i][1] += 1
        pair = self._items[i]
        while i > 0 and self._items[i - 1][1] < pair[1]:
            self._items[i] = self._items[i - 1]      # smaller counts move right
            i -= 1
        self._items[i] = pair

    def top(self, k):
        return [x for x, _ in self._items[:k]]

    def counts(self):
        return [(x, n) for x, n in self._items]

    def forget(self, x):
        i = self._find(x)
        if i != -1:
            self._items.pop(i)

    def reset(self):
        for pair in self._items:
            pair[1] = 0

    def clear(self):
        self._items = []`,
    ops: '[[(), ("use", "maps"), ("use", "mail"), ("use", "mail"), ("counts",), ("use", "maps"), ("counts",), ("top", 1), ("reset",), ("use", "maps"), ("counts",), ("forget", "mail"), ("top", 5), ("clear",), ("counts",)]]',
    gen: '[()] + [R.choice([("use", R.choice("abcde")), ("use", R.choice("abc")), ("top", R.randint(0, 5)), ("counts",), ("counts",), ("forget", R.choice("abcde")), ("reset",)]) for _ in range(20)]' }),
  fn({ en: 'Simulate **move-to-front**: `items` is the starting list and `uses` the items used one after another. Return `(final order, total steps)`, where using the item at index i costs i + 1 steps.', hi: '**Move-to-front** simulate karo: `items` shuruaati list hai aur `uses` ek ke baad ek use hue items. `(aakhri kram, kul kadam)` return karo, jahan index i ka item use karna i + 1 kadam leta hai.', sig: 'mtf(items, uses)',
    sol: c`def mtf(items, uses):
    order, steps = list(items), 0
    for x in uses:
        i = order.index(x)
        steps += i + 1
        order.insert(0, order.pop(i))
    return order, steps`, gen: '(lambda a: (a, [R.choice(a) for _ in range(R.randint(0, 12))]))(R.sample(list("abcdefg"), R.randint(1, 7)))', ex: ['mtf(["a", "b", "c"], ["c", "c", "a"]) == (["a", "c", "b"], 6)', 'mtf(["x"], []) == (["x"], 0)'] }),
  fn({ en: '**Favourites that expire.** Keep a move-to-front list, but drop every item that was not used in the most recent `keep` uses. Items never used at all are not stored. Return the list after all `uses` (most recent first). Do it in O(1) extra work per use: only the item used exactly `keep` + 1 uses ago can expire now.', hi: '**Expire hone wale favourites.** Move-to-front list rakho, lekin jo item pichhle `keep` uses mein use nahi hua use hata do. Jo kabhi use nahi hua wo rakha hi nahi jaata. Saare `uses` ke baad list (sabse naya pehle) return karo. Har use par O(1) extra kaam: ab sirf wahi item expire ho sakta hai jo theek `keep` + 1 use pehle use hua tha.', sig: 'recent_items(uses, keep)', big: '([i % 700 for i in range(200000)], 1000)', limit: 3,
    sol: c`from collections import OrderedDict

def recent_items(uses, keep):
    last = OrderedDict()                       # item -> time of last use, oldest first
    for t, x in enumerate(uses):
        last.pop(x, None)
        last[x] = t                            # now the newest
        if t - keep >= 0:
            old = uses[t - keep]
            if last.get(old) == t - keep:      # not used again since then
                del last[old]
    return list(reversed(last))`, ref: c`def recent_items(uses, keep):
    out = []
    for x in reversed(uses[max(0, len(uses) - keep):]):
        if x not in out:
            out.append(x)
    return out`, gen: '([R.choice("abcdefg") for _ in range(R.randint(0, 15))], R.randint(1, 8))', ex: ['recent_items(["a", "b", "a", "c", "d"], 3) == ["d", "c", "a"]', 'recent_items([], 2) == []'] }),
  cls({ name: 'LineEditor', en: '**One-line editor with a cursor.** `LineEditor()` starts empty. `left()` and `right()` move the cursor one character (nothing happens at the ends). `insert(ch)` puts ch just **after** the cursor; the cursor stays where it is, so the new character is on its right. `delete()` removes the character just after the cursor (nothing at the end). `show()` returns two lines joined by "\\n": the text, and a line with a `^` under the character after the cursor (or one place past the end).', hi: '**Cursor wala one-line editor.** `LineEditor()` khaali shuru hota hai. `left()` aur `right()` cursor ko ek character hilaate hain (siron par kuch nahi). `insert(ch)` ch ko cursor ke theek **baad** rakhta hai; cursor wahin rehta hai, isliye naya character uske right mein. `delete()` cursor ke theek baad wala character hataata hai (ant par kuch nahi). `show()` "\\n" se judi do lines deta hai: text, aur cursor ke baad wale character ke neeche `^` (ya ant se ek jagah aage).',
    starter: c`class LineEditor:
    def __init__(self):
        pass

    def left(self):
        pass

    def right(self):
        pass

    def insert(self, ch):
        pass

    def delete(self):
        pass

    def show(self):
        pass
`,
    sol: c`class Node:
    def __init__(self, value):
        self.value, self.prev, self.next = value, None, None


class LineEditor:
    def __init__(self):
        self._head, self._tail = Node(None), Node(None)
        self._head.next, self._tail.prev = self._tail, self._head
        self._cursor = self._tail          # the node right after the cursor

    def left(self):
        if self._cursor.prev is not self._head:
            self._cursor = self._cursor.prev

    def right(self):
        if self._cursor is not self._tail:
            self._cursor = self._cursor.next

    def insert(self, ch):
        node, b = Node(ch), self._cursor
        a = b.prev
        a.next, node.prev, node.next, b.prev = node, a, b, node
        self._cursor = node                # the new character is after the cursor

    def delete(self):
        node = self._cursor
        if node is self._tail:
            return
        node.prev.next, node.next.prev = node.next, node.prev
        self._cursor = node.next

    def show(self):
        text, place = [], 0
        node = self._head.next
        while node is not self._tail:
            if node is self._cursor:
                place = len(text)
            text.append(node.value)
            node = node.next
        if self._cursor is self._tail:
            place = len(text)
        return "".join(text) + "\n" + " " * place + "^"`,
    ops: '[[(), ("insert", "t"), ("insert", "a"), ("insert", "c"), ("show",), ("right",), ("delete",), ("insert", "u"), ("show",), ("left",), ("left",), ("show",), ("right",), ("right",), ("right",), ("right",), ("delete",), ("show",)]]',
    gen: '[()] + [x for _ in range(R.randint(1, 14)) for x in (R.choice([("left",), ("right",), ("insert", R.choice("abcxyz")), ("insert", R.choice("abcxyz")), ("delete",)]), ("show",))]' }),
  cls({ name: 'CardHand', en: '**Sorting cards in your hand.** Cards of one suit are kept together in one list, and four "fingers" remember where each suit ends, so both main operations are O(1). Suits are `"S"`, `"H"`, `"C"`, `"D"`. `add_card(rank, suit)`: put the card at the **end** of its suit\'s group (a new suit starts at the back of the hand). `play(suit)`: remove and return `(rank, suit)` of the **last** card of that suit; if you have none, play the very last card in the hand; `None` if the hand is empty. `hand()` lists all cards as `(rank, suit)`, `all_of_suit(suit)` only the ranks of that suit.', hi: '**Haath ke cards sambhaalna.** Ek suit ke cards ek list mein saath rakhe jaate hain, aur chaar "fingers" yaad rakhte hain ki har suit kahan khatam hota hai, isliye dono mukhya operations O(1). Suits `"S"`, `"H"`, `"C"`, `"D"`. `add_card(rank, suit)`: card ko uske suit ke group ke **ant** mein rakho (naya suit haath ke peeche shuru hota hai). `play(suit)`: us suit ka **aakhri** card `(rank, suit)` hata kar return karo; na ho to haath ka bilkul aakhri card khelo; haath khaali ho to `None`. `hand()` saare cards `(rank, suit)`, `all_of_suit(suit)` sirf us suit ke ranks.',
    starter: PLIST + c`

class CardHand:
    def __init__(self):
        self._cards = PositionalList()
        self._finger = {"S": None, "H": None, "C": None, "D": None}

    def add_card(self, rank, suit):
        pass

    def play(self, suit):
        pass

    def hand(self):
        pass

    def all_of_suit(self, suit):
        pass
`,
    sol: PLIST + c`

class CardHand:
    def __init__(self):
        self._cards = PositionalList()
        self._finger = {"S": None, "H": None, "C": None, "D": None}    # last card of each suit

    def add_card(self, rank, suit):
        at = self._finger[suit]
        card = (rank, suit)
        self._finger[suit] = self._cards.add_last(card) if at is None else self._cards.add_after(at, card)

    def play(self, suit):
        p = self._finger[suit]
        if p is None:
            p = self._cards.last()
            if p is None:
                return None
            suit = p.value[1]                 # the last card of the hand ends its own group
        q = self._cards.before(p)
        self._finger[suit] = q if q is not None and q.value[1] == suit else None
        return self._cards.delete(p)

    def hand(self):
        return list(self._cards)

    def all_of_suit(self, suit):
        ranks, p = [], self._finger[suit]
        while p is not None and p.value[1] == suit:
            ranks.append(p.value[0])
            p = self._cards.before(p)
        return ranks[::-1]`,
    ops: '[[(), ("add_card", "K", "S"), ("add_card", "3", "H"), ("add_card", "7", "S"), ("hand",), ("play", "S"), ("play", "D"), ("hand",), ("add_card", "A", "H"), ("all_of_suit", "S"), ("play", "S"), ("play", "S"), ("play", "C")]]',
    gen: '[()] + [R.choice([("add_card", R.choice("A23456789"), R.choice("SHCD")), ("add_card", R.choice("A23456789"), R.choice("SH")), ("play", R.choice("SHCD")), ("hand",), ("all_of_suit", R.choice("SHCD"))]) for _ in range(20)]' }),
  fn({ en: '**The same ADT on an array.** Implement a positional list whose items sit in a Python list; every item is an object that also stores its **current index**. Write `ArrayPositional` with `first()`, `last()`, `before(p)`, `after(p)`, `add_last(v)`, `add_after(p, v)` and `delete(p)` (return the value). After inserting or deleting, correct the stored indexes behind that place. (So these are O(n) in the worst case, while reading is O(1).)', hi: '**Wahi ADT array par.** Aisi positional list banao jiske items Python list mein baithen; har item ek object hai jo apna **current index** bhi rakhta hai. `ArrayPositional` likho jisme `first()`, `last()`, `before(p)`, `after(p)`, `add_last(v)`, `add_after(p, v)` aur `delete(p)` (value return) ho. Insert ya delete ke baad us jagah ke peeche ke indexes theek karo. (Isliye ye worst case mein O(n) hain, jabki padhna O(1).)', sig: 'run(values, steps)',
    starter: c`class Item:
    def __init__(self, value, index):
        self.value, self.index = value, index


class ArrayPositional:
    def __init__(self):
        self._data = []

    def first(self):
        pass

    def last(self):
        pass

    def before(self, p):
        pass

    def after(self, p):
        pass

    def add_last(self, v):
        pass

    def add_after(self, p, v):
        pass

    def delete(self, p):
        pass


# test helper: leave this part as it is
def run(values, steps):
    L = ArrayPositional()
    held = [L.add_last(v) for v in values]          # positions we keep holding
    gone = set()
    for kind, k in steps:
        if k >= len(held) or k in gone:
            continue
        if kind == "add":
            held.append(L.add_after(held[k], 100 + len(held)))
        else:
            L.delete(held[k])
            gone.add(k)
    out, p = [], L.first()
    while p is not None:
        out.append(p.value)
        p = L.after(p)
    back, p = [], L.last()
    while p is not None:
        back.append(p.value)
        p = L.before(p)
    return out, back == out[::-1]
`,
    sol: c`class Item:
    def __init__(self, value, index):
        self.value, self.index = value, index


class ArrayPositional:
    def __init__(self):
        self._data = []

    def _at(self, i):
        return self._data[i] if 0 <= i < len(self._data) else None

    def first(self):
        return self._at(0)

    def last(self):
        return self._at(len(self._data) - 1)

    def before(self, p):
        return self._at(p.index - 1)

    def after(self, p):
        return self._at(p.index + 1)

    def _insert(self, i, v):
        item = Item(v, i)
        self._data.insert(i, item)
        self._renumber(i + 1)
        return item

    def _renumber(self, start):
        for j in range(start, len(self._data)):
            self._data[j].index = j

    def add_last(self, v):
        return self._insert(len(self._data), v)

    def add_after(self, p, v):
        return self._insert(p.index + 1, v)

    def delete(self, p):
        self._data.pop(p.index)
        self._renumber(p.index)
        return p.value


def run(values, steps):
    L = ArrayPositional()
    held = [L.add_last(v) for v in values]          # positions we keep holding
    gone = set()
    for kind, k in steps:
        if k >= len(held) or k in gone:
            continue
        if kind == "add":
            held.append(L.add_after(held[k], 100 + len(held)))
        else:
            L.delete(held[k])
            gone.add(k)
    out, p = [], L.first()
    while p is not None:
        out.append(p.value)
        p = L.after(p)
    back, p = [], L.last()
    while p is not None:
        back.append(p.value)
        p = L.before(p)
    return out, back == out[::-1]`, gen: '(rand_list(R, R.randint(1, 5)), [(R.choice(["add", "add", "delete"]), R.randint(0, 7)) for _ in range(R.randint(0, 9))])', n: 40, ex: ['run([1, 2, 3], [("add", 0), ("delete", 1), ("add", 3)]) == ([1, 103, 104, 3], True)'] }),
);
