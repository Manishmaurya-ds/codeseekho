// DSA › Linked lists › 6. Mixed practice (interview and OPPE style). Original wording.
import { c, p, h, tip, warn, ex, quiz, mcq, out, fn, cls, prog, lesson } from '../kit.js';

const NODE = c`class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next
`;
const HELP = c`def build(values, tail=None):
    for v in reversed(values):
        tail = ListNode(v, tail)
    return tail


def values_of(head):
    out = []
    while head is not None and len(out) < 500:
        out.append(head.val)
        head = head.next
    return out if head is None else "the list never ends"
`;
const sll = (stub, sol, runner) => ({
  starter: `${NODE}\n\n${stub.trim()}\n\n\n# test helpers: leave this part as it is\n${HELP}\n\n${runner.trim()}\n`,
  sol: `${NODE}\n\n${sol.trim()}\n\n\n${HELP}\n\n${runner.trim()}`,
});
const RING = c`class DNode:
    def __init__(self, val=None):
        self.val, self.prev, self.next = val, None, None


def build_dll(values):
    """A doubly linked list between two sentinels. Returns (header, trailer)."""
    header, trailer = DNode(), DNode()
    last = header
    for v in values:
        node = DNode(v)
        last.next, node.prev = node, last
        last = node
    last.next, trailer.prev = trailer, last
    return header, trailer


def read_dll(header, trailer):
    out, last, node = [], header, header.next
    while node is not trailer:
        if node is None or node.prev is not last or len(out) > 500:
            return "broken links"
        out.append(node.val)
        last, node = node, node.next
    return out if trailer.prev is last else "broken link at the trailer"
`;
const dll = (stub, sol, runner) => ({
  starter: `${RING}\n\n${stub.trim()}\n\n\n# test helper: leave this part as it is\n${runner.trim()}\n`,
  sol: `${RING}\n\n${sol.trim()}\n\n\n${runner.trim()}`,
});

export default lesson('linked-list-practice', 'Linked list practice set', 'Linked list practice set',
  p(`Time to mix everything. Before you code a linked-list problem, run through this checklist:

1. **Which pointers do I need?** One walker? Two with a gap? Slow and fast? A \`prev\`?
2. **Can the head change?** Then use a dummy node.
3. **Special inputs:** empty list, one node, two nodes, the first or last node affected.
4. **Order of changes:** save \`next\` before you overwrite it.
5. **The end:** does the new last node point to \`None\`?

Most mistakes are in points 3 and 4. After writing the code, dry run it on a list of one node and on a list of two.`,
    `Ab sab kuch milaane ka waqt. Linked-list problem code karne se pehle ye checklist dekho:

1. **Kaunse pointers chahiye?** Ek chalne wala? Gap wale do? Slow aur fast? Ek \`prev\`?
2. **Kya head badal sakta hai?** To dummy node use karo.
3. **Khaas inputs:** khaali list, ek node, do nodes, pehla ya aakhri node.
4. **Badlaav ka kram:** \`next\` overwrite karne se pehle save karo.
5. **Ant:** kya naya aakhri node \`None\` ki taraf hai?

Zyaadatar galtiyan point 3 aur 4 mein hoti hain. Code likhne ke baad ek node aur do nodes ki list par dry run karo.`),
  ex('A list defined by itself', 'List jo khud se bani hai', c`class RList:
    """Either empty, or a first item plus a smaller RList."""
    def __init__(self, values=()):
        values = list(values)
        self.empty = not values
        if values:
            self.first = values[0]
            self.rest = RList(values[1:])

    def length(self):
        return 0 if self.empty else 1 + self.rest.length()

    def total(self):
        return 0 if self.empty else self.first + self.rest.total()

    def show(self):
        return "end" if self.empty else f"{self.first} -> {self.rest.show()}"

r = RList([4, 7, 1])
print(r.show(), r.length(), r.total())`,
    `- "A list is nothing, or one item followed by a list." That sentence is the class.
- Every method has the same two lines: what to do for the empty list, and how to combine the first item with the answer of the rest. No loops at all.
- Languages like Haskell and Lisp build all their lists this way. In Python it's a great way to understand recursion on data.`,
    `- "List kuch nahi hai, ya ek item jiske baad list hai." Wahi vaakya ye class hai.
- Har method mein wahi do baatein: khaali list par kya karna hai, aur pehle item ko baaki ke jawab se kaise milana hai. Ek bhi loop nahi.
- Haskell aur Lisp jaisi languages apni saari lists aise hi banati hain. Python mein ye data par recursion samajhne ka badhiya tareeka hai.`),
  tip(`Solving a list problem with a Python list first (read the values, solve, rebuild) is a fair brute force. Say it in an interview, then improve the memory to O(1) with pointers.`,
    `List problem ko pehle Python list se hal karna (values padho, hal karo, dobara banao) theek brute force hai. Interview mein bolo, phir pointers se memory O(1) karo.`),

  quiz(
    mcq('You need to delete node x of a **singly** linked list and hold only x and the head. Cost?', '**Singly** linked list ka node x delete karna hai, haath mein sirf x aur head. Keemat?', ['O(n)', 'O(1)', 'O(log n)'], 0, 'You must walk from the head to find the node before x.', 'x se pehle wala node dhoondhne ke liye head se chalna padega.'),
    mcq('Swapping two nodes x and y (relinking): which list makes it easier?', 'Do nodes x aur y swap karna (links badalna): kaunsi list mein aasaan?', [['Doubly linked: O(1), neighbours are known', 'Doubly linked: O(1), padosi pata hain'], ['Singly linked: O(1)', 'Singly linked: O(1)'], ['No difference', 'Koi farak nahi']], 0, 'In a singly linked list you first search both predecessors, O(n).', 'Singly linked list mein pehle dono ke pichhle node dhoondhne padte hain, O(n).'),
    mcq('Two references x and y point into circular lists. Fast way to test if it is the same circle?', 'Do references x aur y circular lists mein hain. Same circle hai ya nahi, tez tareeka?', [['Walk from x until you meet y or are back at x', 'x se chalo jab tak y mile ya wapas x par aao'], ['Compare x.val and y.val', 'x.val aur y.val compare karo'], ['Sort both lists', 'Dono lists sort karo']], 0, 'Values can repeat; nodes can\'t.', 'Values dohra sakti hain; nodes nahi.'),
    mcq('Joining two doubly linked lists with header and trailer sentinels costs…', 'Header aur trailer sentinels wali do doubly linked lists jodna…', ['O(1)', 'O(n + m)', 'O(n)'], 0, 'Link the last real node of the first to the first real node of the second.', 'Pehli ke aakhri asli node ko doosri ke pehle asli node se jodo.'),
    out('class N:\n    def __init__(s, v, n=None):\n        s.val, s.next = v, n\na = N(1, N(2, N(3)))\nb = a.next\na.next = b.next\nb.next = a\nprint(b.val, b.next.val, b.next.next.val)', '2 1 3', 'The first two nodes changed places.', 'Pehle do nodes ne jagah badli.'),
  ),

  h('Practice: joining, swapping, counting', 'Practice: jodna, swap, ginna'),
  fn({ en: 'You get only the first nodes of two singly linked lists. Attach the second list behind the first by relinking (no new nodes) and return the head. O(length of the first list).', hi: 'Tumhe do singly linked lists ke sirf pehle nodes milte hain. Links badalkar doosri list ko pehli ke peeche jodo (naye nodes nahi) aur head return karo. O(pehli list ki length).', sig: 'join_behind(a, b)', io: 'LL', out: 'L',
    sol: c`def join_behind(a, b):
    if a is None:
        return b
    node = a
    while node.next:
        node = node.next
    node.next = b
    return a`, gen: '(rand_list(R, nmax=5), rand_list(R, nmax=5))', ex: ['join_behind([1, 2], [3]) == [1, 2, 3]', 'join_behind([], [4]) == [4]'] }),
  fn({ en: 'Count the nodes of a singly linked list **recursively** (no loops).', hi: 'Singly linked list ke nodes **recursively** gino (loops nahi).', sig: 'count_nodes(head)', one: true, io: 'L', forbid: ['while', 'for'],
    sol: c`def count_nodes(head):
    return 0 if head is None else 1 + count_nodes(head.next)`, gen: 'rand_list(R, nmax=12)', ex: ['count_nodes([5, 5, 5]) == 3', 'count_nodes([]) == 0'] }),
  fn({ en: 'Return the value of the **second-to-last** node, or `None` if the list has fewer than two nodes. One pass.', hi: '**Aakhri se pehle** wale node ki value return karo, ya do se kam nodes ho to `None`. Ek pass.', sig: 'second_last(head)', one: true, io: 'L',
    sol: c`def second_last(head):
    if head is None or head.next is None:
        return None
    while head.next.next:
        head = head.next
    return head.val`, gen: 'rand_list(R, nmax=6)', ex: ['second_last([4, 8, 9]) == 8', 'second_last([4]) is None'] }),
  fn({ en: 'Write `swap_by_links(head, x, y)`: x and y are two different **nodes** of the singly linked list. Exchange the nodes themselves (values stay in their nodes) and return the head. Careful when they are neighbours or one is the head.', hi: '`swap_by_links(head, x, y)` likho: x aur y singly linked list ke do alag **nodes** hain. Khud nodes ki jagah badlo (values apne nodes mein hi rahen) aur head return karo. Padosi hon ya ek head ho to dhyaan.', sig: 'run(values, i, j)', hint: ['Find the node before x and the node before y with a dummy, relink those, then swap x.next and y.next.', 'Dummy se x aur y ke pehle wale nodes dhoondho, unhe jodo, phir x.next aur y.next swap karo.'],
    ...sll(c`def swap_by_links(head, x, y):
    pass`, c`def swap_by_links(head, x, y):
    dummy = ListNode(0, head)
    px = py = dummy
    while px.next is not x:
        px = px.next
    while py.next is not y:
        py = py.next
    px.next, py.next = y, x              # also right for neighbours ...
    x.next, y.next = y.next, x.next      # ... because the nexts are swapped together
    return dummy.next`, c`def run(values, i, j):
    head = build(values)
    nodes, node = [], head
    while node:
        nodes.append(node)
        node = node.next
    head = swap_by_links(head, nodes[i], nodes[j])
    nodes[i], nodes[j] = nodes[j], nodes[i]
    result, node, same = values_of(head), head, True
    if isinstance(result, str):
        return result
    for want in nodes:
        same = same and node is want
        node = node.next if node else None
    return result, same`), gen: '(lambda a: (lambda ij: (a, ij[0], ij[1]))(R.sample(range(len(a)), 2)))(rand_list(R, R.randint(2, 6)))', n: 50, ex: ['run([1, 2, 3, 4], 0, 2) == ([3, 2, 1, 4], True)', 'run([1, 2, 3], 2, 1) == ([1, 3, 2], True)'] }),
  fn({ en: 'Write `same_circle(x, y)`: x and y are nodes of circular lists. Do they belong to the **same** list? Compare nodes, not values.', hi: '`same_circle(x, y)` likho: x aur y circular lists ke nodes hain. Kya dono **ek hi** list ke hain? Nodes compare karo, values nahi.', sig: 'run(a, b, i, j, together)',
    ...sll(c`def same_circle(x, y):
    pass`, c`def same_circle(x, y):
    node = x
    while True:
        if node is y:
            return True
        node = node.next
        if node is x:                 # once around without meeting y
            return False`, c`def ring(values):
    nodes = [ListNode(v) for v in values]
    for k, node in enumerate(nodes):
        node.next = nodes[(k + 1) % len(nodes)]
    return nodes


def run(a, b, i, j, together):
    first, second = ring(a), ring(b)
    y = first[j % len(first)] if together else second[j % len(second)]
    return same_circle(first[i % len(first)], y)`), gen: '(rand_list(R, R.randint(1, 5), lo=1, hi=2), rand_list(R, R.randint(1, 5), lo=1, hi=2), R.randint(0, 9), R.randint(0, 9), R.random() < 0.5)', ex: ['run([1, 2, 3], [1, 2, 3], 0, 2, True) is True', 'run([1, 2, 3], [1, 2, 3], 0, 0, False) is False'] }),
  fn({ en: 'Write `middle_from_both_ends(header, trailer)` for a doubly linked list between two sentinels: move one pointer from the front and one from the back until they meet, **without counting**. Return the middle node\'s value (for an even length the left of the two middle nodes), or `None` for an empty list.', hi: 'Do sentinels ke beech wali doubly linked list ke liye `middle_from_both_ends(header, trailer)` likho: ek pointer aage se aur ek peeche se chalao jab tak wo milen, **bina gine**. Beech ke node ki value (even length par dono mein left wala), khaali list par `None`.', sig: 'run(values)', one: true,
    ...dll(c`def middle_from_both_ends(header, trailer):
    pass`, c`def middle_from_both_ends(header, trailer):
    left, right = header.next, trailer.prev
    if left is trailer:
        return None                      # nothing between the sentinels
    while left is not right and left.next is not right:
        left, right = left.next, right.prev
    return left.val`, c`def run(values):
    return middle_from_both_ends(*build_dll(values))`), gen: 'rand_list(R, nmax=9)', ex: ['run([1, 2, 3, 4, 5]) == 3', 'run([1, 2, 3, 4]) == 2', 'run([]) is None'] }),
  fn({ en: 'Write `concat(h1, t1, h2, t2)`: two doubly linked lists, each between its own header and trailer. Join them in **O(1)** into one list that uses header h1 and trailer t2 (the two inner sentinels are no longer used).', hi: '`concat(h1, t1, h2, t2)` likho: do doubly linked lists, har ek apne header aur trailer ke beech. Unhe **O(1)** mein ek list mein jodo jo header h1 aur trailer t2 use kare (andar ke do sentinels ab kaam ke nahi).', sig: 'run(a, b)',
    ...dll(c`def concat(h1, t1, h2, t2):
    pass`, c`def concat(h1, t1, h2, t2):
    last, first = t1.prev, h2.next       # may be sentinels when a list is empty: still fine
    last.next, first.prev = first, last`, c`def run(a, b):
    h1, t1 = build_dll(a)
    h2, t2 = build_dll(b)
    concat(h1, t1, h2, t2)
    return read_dll(h1, t2)`), gen: '(rand_list(R, nmax=4), rand_list(R, nmax=4))', ex: ['run([1, 2], [3]) == [1, 2, 3]', 'run([], []) == []', 'run([], [7]) == [7]'] }),
  fn({ en: 'Two linked lists hold pairs: A has `(name, class)`, B has `(class, teacher)`. Return a Python list of all triples `(name, class, teacher)` with the same class, any order. Read B into a dict first: O(n + m + answers).', hi: 'Do linked lists mein jodiyan hain: A mein `(name, class)`, B mein `(class, teacher)`. Same class wale saare triples `(name, class, teacher)` ki Python list return karo, koi bhi kram. Pehle B ko dict mein padho: O(n + m + jawab).', sig: 'match_lists(a, b)', io: 'LL', mode: 'sorted',
    sol: c`def match_lists(a, b):
    teachers = {}
    while b:
        room, teacher = b.val
        teachers.setdefault(room, []).append(teacher)
        b = b.next
    out = []
    while a:
        name, room = a.val
        for teacher in teachers.get(room, []):
            out.append((name, room, teacher))
        a = a.next
    return out`, gen: '([(R.choice("pqr"), R.randint(6, 9)) for _ in range(R.randint(0, 4))], [(R.randint(6, 9), R.choice("XYZ")) for _ in range(R.randint(0, 4))])', ex: ['match_lists([("asha", 7), ("dev", 9)], [(7, "Rao"), (8, "Iyer")]) == [("asha", 7, "Rao")]'] }),

  h('Practice: list classes', 'Practice: list classes'),
  fn({ en: 'Write a class `RList(values)` that is **recursive**: it is empty, or has a first item and a `rest` that is another RList. Methods without loops: `length()`, `contains(x)`, `append(x)` (adds at the end) and `to_list()`.', hi: 'Class `RList(values)` likho jo **recursive** ho: ya khaali, ya ek first item aur `rest` jo doosri RList hai. Bina loops ke methods: `length()`, `contains(x)`, `append(x)` (ant mein jodta hai) aur `to_list()`.', sig: 'run(values, x)', forbid: ['while'],
    starter: c`class RList:
    def __init__(self, values=()):
        pass

    def length(self):
        pass

    def contains(self, x):
        pass

    def append(self, x):
        pass

    def to_list(self):
        pass


# test helper: leave this part as it is
def run(values, x):
    r = RList(values)
    before = r.contains(x)
    r.append(x)
    return before, r.contains(x), r.length(), r.to_list(), isinstance(r.rest, RList)
`,
    sol: c`class RList:
    def __init__(self, values=()):
        values = list(values)
        self.empty = not values
        if values:
            self.first, self.rest = values[0], RList(values[1:])

    def length(self):
        return 0 if self.empty else 1 + self.rest.length()

    def contains(self, x):
        return not self.empty and (self.first == x or self.rest.contains(x))

    def append(self, x):
        if self.empty:                      # the empty end becomes a one-item list
            self.empty, self.first, self.rest = False, x, RList()
        else:
            self.rest.append(x)

    def to_list(self):
        return [] if self.empty else [self.first] + self.rest.to_list()


def run(values, x):
    r = RList(values)
    before = r.contains(x)
    r.append(x)
    return before, r.contains(x), r.length(), r.to_list(), isinstance(r.rest, RList)`, gen: '(rand_list(R, lo=0, hi=6, nmax=6), R.randint(0, 7))', ex: ['run([3, 1], 5) == (False, True, 3, [3, 1, 5], True)', 'run([], 2) == (False, True, 1, [2], True)'] }),
  cls({ name: 'ForwardList', en: '**A list ADT for singly linked nodes.** Because you can only walk forwards, everything happens *after* a position. The cursor starts **before** the first item. `advance()` moves it to the next item and returns True, or returns False at the end (cursor stays). `rewind()` puts it before the first item. `insert_after(x)` puts x right after the cursor, `remove_after()` removes and returns the item after the cursor (`None` if there is none), `current()` returns the item at the cursor (`None` before the first). `values()` lists everything. All except `values` are O(1).', hi: '**Singly linked nodes ke liye list ADT.** Kyunki sirf aage chal sakte ho, sab kuch position ke *baad* hota hai. Cursor pehle item se **pehle** shuru hota hai. `advance()` use agle item par le jaakar True deta hai, ant par False (cursor wahin). `rewind()` use pehle item se pehle rakhta hai. `insert_after(x)` x ko cursor ke theek baad, `remove_after()` cursor ke baad wala item hata kar deta hai (na ho to `None`), `current()` cursor wala item (shuru se pehle `None`). `values()` sab kuch. `values` ke alawa sab O(1).', forbid: ['pop'],
    starter: NODE + c`

class ForwardList:
    def __init__(self):
        pass

    def advance(self):
        pass

    def rewind(self):
        pass

    def insert_after(self, x):
        pass

    def remove_after(self):
        pass

    def current(self):
        pass

    def values(self):
        pass
`,
    sol: NODE + c`

class ForwardList:
    def __init__(self):
        self._head = ListNode(None)        # a header node: "before the first item"
        self._cursor = self._head

    def advance(self):
        if self._cursor.next is None:
            return False
        self._cursor = self._cursor.next
        return True

    def rewind(self):
        self._cursor = self._head

    def insert_after(self, x):
        self._cursor.next = ListNode(x, self._cursor.next)

    def remove_after(self):
        gone = self._cursor.next
        if gone is None:
            return None
        self._cursor.next = gone.next
        return gone.val

    def current(self):
        return self._cursor.val            # None at the header

    def values(self):
        out, node = [], self._head.next
        while node:
            out.append(node.val)
            node = node.next
        return out`,
    ops: '[[(), ("insert_after", 3), ("insert_after", 1), ("advance",), ("insert_after", 2), ("values",), ("current",), ("remove_after",), ("values",), ("advance",), ("advance",), ("remove_after",), ("rewind",), ("current",), ("remove_after",), ("values",)]]',
    gen: '[()] + [x for _ in range(16) for x in (R.choice([("advance",), ("rewind",), ("insert_after", R.randint(0, 9)), ("insert_after", R.randint(0, 9)), ("remove_after",), ("current",)]), ("values",))]' }),
  cls({ name: 'CursorRing', en: '**A circular list with a cursor.** `CursorRing()` starts empty. `add(x)` puts x right **after** the cursor item and moves the cursor to x (the first item becomes the cursor). `step(k)` moves the cursor k items forward (k ≥ 0) and returns the cursor item, or `None` if empty. `remove()` removes and returns the cursor item, and the cursor moves to the next one (`None` if empty). `around()` lists the items once around, starting at the cursor.', hi: '**Cursor wali circular list.** `CursorRing()` khaali shuru. `add(x)` x ko cursor item ke theek **baad** rakhta hai aur cursor x par le jaata hai (pehla item cursor ban jaata hai). `step(k)` cursor ko k items aage (k ≥ 0) le jaakar cursor item deta hai, khaali ho to `None`. `remove()` cursor item hata kar deta hai aur cursor agle par jaata hai (khaali ho to `None`). `around()` cursor se shuru karke ek chakkar ke items.',
    starter: c`class CursorRing:
    def __init__(self):
        pass

    def add(self, x):
        pass

    def step(self, k):
        pass

    def remove(self):
        pass

    def around(self):
        pass
`,
    sol: c`class _Node:
    def __init__(self, val):
        self.val, self.prev, self.next = val, self, self      # alone: a ring of one


class CursorRing:
    def __init__(self):
        self._cur, self._n = None, 0

    def add(self, x):
        node = _Node(x)
        if self._cur is not None:
            a, b = self._cur, self._cur.next
            a.next, node.prev, node.next, b.prev = node, a, b, node
        self._cur = node
        self._n += 1

    def step(self, k):
        if self._cur is None:
            return None
        for _ in range(k % self._n):         # whole laps change nothing
            self._cur = self._cur.next
        return self._cur.val

    def remove(self):
        if self._cur is None:
            return None
        node = self._cur
        self._n -= 1
        if self._n == 0:
            self._cur = None
        else:
            node.prev.next, node.next.prev = node.next, node.prev
            self._cur = node.next
        return node.val

    def around(self):
        out, node = [], self._cur
        for _ in range(self._n):
            out.append(node.val)
            node = node.next
        return out`,
    ops: '[[(), ("add", "a"), ("add", "b"), ("add", "c"), ("around",), ("step", 1), ("step", 5), ("remove",), ("around",), ("remove",), ("remove",), ("remove",), ("around",), ("step", 3)]]',
    gen: '[()] + [x for _ in range(14) for x in (R.choice([("add", R.randint(0, 9)), ("add", R.randint(0, 9)), ("step", R.randint(0, 12)), ("remove",)]), ("around",))]' }),
  cls({ name: 'PlainList', en: '**Doubly linked list without sentinels.** Practise the special cases once: `add_first(x)`, `add_last(x)`, `remove_first()`, `remove_last()` (return `None` when empty), `remove_value(x)` (removes the first node with value x, returns True/False), `forwards()` and `backwards()`. Keep only `head` and `tail`, which are `None` for an empty list. No Python list for storage.', hi: '**Bina sentinels ki doubly linked list.** Special cases ek baar practice karo: `add_first(x)`, `add_last(x)`, `remove_first()`, `remove_last()` (khaali ho to `None`), `remove_value(x)` (value x wala pehla node hataata hai, True/False), `forwards()` aur `backwards()`. Sirf `head` aur `tail` rakho, jo khaali list par `None` hain. Storage ke liye Python list nahi.',
    starter: c`class PlainList:
    def __init__(self):
        self.head = self.tail = None

    def add_first(self, x):
        pass

    def add_last(self, x):
        pass

    def remove_first(self):
        pass

    def remove_last(self):
        pass

    def remove_value(self, x):
        pass

    def forwards(self):
        pass

    def backwards(self):
        pass
`,
    sol: c`class _Node:
    def __init__(self, val, prev, next):
        self.val, self.prev, self.next = val, prev, next


class PlainList:
    def __init__(self):
        self.head = self.tail = None

    def add_first(self, x):
        node = _Node(x, None, self.head)
        if self.head:
            self.head.prev = node
        else:
            self.tail = node                # it is also the last node
        self.head = node

    def add_last(self, x):
        node = _Node(x, self.tail, None)
        if self.tail:
            self.tail.next = node
        else:
            self.head = node
        self.tail = node

    def _unlink(self, node):
        if node.prev:
            node.prev.next = node.next
        else:
            self.head = node.next
        if node.next:
            node.next.prev = node.prev
        else:
            self.tail = node.prev
        return node.val

    def remove_first(self):
        return self._unlink(self.head) if self.head else None

    def remove_last(self):
        return self._unlink(self.tail) if self.tail else None

    def remove_value(self, x):
        node = self.head
        while node and node.val != x:
            node = node.next
        if node is None:
            return False
        self._unlink(node)
        return True

    def forwards(self):
        out, node = [], self.head
        while node:
            out.append(node.val)
            node = node.next
        return out

    def backwards(self):
        out, node = [], self.tail
        while node:
            out.append(node.val)
            node = node.prev
        return out`,
    ops: '[[(), ("add_last", 2), ("add_first", 1), ("add_last", 3), ("forwards",), ("backwards",), ("remove_value", 2), ("remove_last",), ("remove_first",), ("remove_first",), ("add_first", 9), ("backwards",)]]',
    gen: '[()] + [x for _ in range(14) for x in (R.choice([("add_first", R.randint(0, 4)), ("add_last", R.randint(0, 4)), ("remove_first",), ("remove_last",), ("remove_value", R.randint(0, 4))]), ("forwards",), ("backwards",))]' }),
  cls({ name: 'LinkedScores', en: '**Top scores on a singly linked list.** `LinkedScores(places)` keeps the best `places` results, highest first. `add(name, score)` inserts at the right place (equal scores: the earlier one stays ahead), drops the last one if there are too many, and returns True if the new result is on the board. `board()` returns the list of `(name, score)`. No array for storage: only nodes.', hi: '**Singly linked list par top scores.** `LinkedScores(places)` sabse acche `places` results rakhta hai, sabse zyada pehle. `add(name, score)` sahi jagah daalta hai (barabar scores: pehle wala aage), zyada ho jaayen to aakhri hataata hai, aur naya result board par ho to True. `board()` `(name, score)` ki list deta hai. Storage mein array nahi: sirf nodes.',
    starter: NODE + c`

class LinkedScores:
    def __init__(self, places):
        pass

    def add(self, name, score):
        pass

    def board(self):
        pass
`,
    sol: NODE + c`

class LinkedScores:
    def __init__(self, places):
        self._places, self._n = places, 0
        self._head = ListNode(None)            # header node: no special case for first place

    def add(self, name, score):
        prev, place = self._head, 0
        while prev.next and prev.next.val[1] >= score:
            prev, place = prev.next, place + 1
        if place >= self._places:
            return False
        prev.next = ListNode((name, score), prev.next)
        self._n += 1
        if self._n > self._places:
            node = self._head
            for _ in range(self._places):      # walk to the last allowed node
                node = node.next
            node.next = None
            self._n -= 1
        return True

    def board(self):
        out, node = [], self._head.next
        while node:
            out.append(node.val)
            node = node.next
        return out`,
    ops: '[[(2,), ("add", "asha", 5), ("add", "ravi", 5), ("add", "bina", 4), ("add", "dev", 9), ("board",)]]',
    gen: '[(R.randint(1, 5),)] + [x for _ in range(12) for x in (("add", R.choice("abcdef"), R.randint(0, 9)), ("board",))]' }),
  cls({ name: 'SparseArray', en: 'An array of length n in which almost all cells are `None`. Store only the filled cells, as `(index, value)` entries in a linked list **sorted by index**. `SparseArray(n)`, `__getitem__(j)` (`None` for an empty cell), `__setitem__(j, value)` (setting `None` empties the cell), `stored()` = number of entries kept, `__len__()` = n. Raise `IndexError` unless 0 ≤ j < n. With m entries, access costs O(m) and memory is O(m) instead of O(n).', hi: 'Length n ka array jisme lagbhag saare cells `None` hain. Sirf bhare cells rakho, **index se sorted** linked list mein `(index, value)` entries ke roop mein. `SparseArray(n)`, `__getitem__(j)` (khaali cell par `None`), `__setitem__(j, value)` (`None` rakhna cell khaali karta hai), `stored()` = rakhi entries ki ginti, `__len__()` = n. 0 ≤ j < n na ho to `IndexError`. m entries ho to access O(m) aur memory O(n) ki jagah O(m).',
    starter: NODE + c`

class SparseArray:
    def __init__(self, n):
        pass

    def __len__(self):
        pass

    def __getitem__(self, j):
        pass

    def __setitem__(self, j, value):
        pass

    def stored(self):
        pass
`,
    sol: NODE + c`

class SparseArray:
    def __init__(self, n):
        self._n, self._m = n, 0
        self._head = ListNode(None)

    def __len__(self):
        return self._n

    def _before(self, j):
        """The last node whose index is smaller than j (or the header)."""
        if not 0 <= j < self._n:
            raise IndexError("index out of range")
        prev = self._head
        while prev.next and prev.next.val[0] < j:
            prev = prev.next
        return prev

    def __getitem__(self, j):
        node = self._before(j).next
        return node.val[1] if node and node.val[0] == j else None

    def __setitem__(self, j, value):
        prev = self._before(j)
        node = prev.next
        found = node is not None and node.val[0] == j
        if value is None:
            if found:
                prev.next = node.next
                self._m -= 1
        elif found:
            node.val = (j, value)
        else:
            prev.next = ListNode((j, value), node)
            self._m += 1

    def stored(self):
        return self._m`,
    ops: '[[(1000000,), ("__setitem__", 999, "x"), ("__setitem__", 5, "y"), ("__getitem__", 999), ("__getitem__", 6), ("stored",), ("__setitem__", 5, None), ("stored",), ("__getitem__", 5), ("__len__",), ("__getitem__", 1000000)]]',
    gen: '[(R.randint(1, 8),)] + [R.choice([("__setitem__", R.randint(-1, 8), R.choice([None, 1, 2, 3])), ("__setitem__", R.randint(0, 8), R.choice([None, 1, 2, 3])), ("__getitem__", R.randint(-1, 8)), ("stored",)]) for _ in range(16)]' }),

  h('Practice: interview problems', 'Practice: interview problems'),
  fn({ en: 'The list has even length; every pair (positions 0–1, 2–3, …) is a small duel: the even-position value against the odd-position value, higher value gets a point. Return `"Even"`, `"Odd"` or `"Tie"` for the higher score.', hi: 'List ki length even hai; har jodi (positions 0–1, 2–3, …) ek chhoti ladai hai: even position ki value odd position ki value ke saamne, badi value ko point. Zyada score ke hisaab se `"Even"`, `"Odd"` ya `"Tie"` return karo.', sig: 'game_result(head)', one: true, io: 'L',
    sol: c`def game_result(head):
    lead = 0
    while head:
        a, b = head.val, head.next.val
        lead += (a > b) - (a < b)
        head = head.next.next
    return "Even" if lead > 0 else "Odd" if lead < 0 else "Tie"`, gen: 'rand_list(R, 2 * R.randint(1, 5), lo=1, hi=6)', ex: ['game_result([5, 5, 4, 2, 4, 4, 6, 5, 4, 3]) == \'Even\'', 'game_result([3, 5, 2, 4, 1, 3]) == \'Odd\''] }),
  fn({ en: 'Return a linked list containing how often each different value occurs in the input list. Order: by first appearance of the value.', hi: 'Aisi linked list return karo jisme input list ki har alag value kitni baar aayi, uski ginti ho. Kram: value ke pehli baar aane ke hisaab se.', sig: 'frequencies_of_elements(head)', one: true, io: 'L', out: 'L',
    sol: c`def frequencies_of_elements(head):
    count = {}
    while head:
        count[head.val] = count.get(head.val, 0) + 1
        head = head.next
    dummy = tail = ListNode()
    for n in count.values():           # dicts remember insertion order
        tail.next = ListNode(n)
        tail = tail.next
    return dummy.next`, gen: 'rand_list(R, R.randint(1, 10), lo=1, hi=4)', ex: ['frequencies_of_elements([1, 2, 3, 2, 3, 2, 4, 4, 4, 2]) == [1, 4, 2, 3]', 'frequencies_of_elements([1, 2, 3, 2, 1, 1]) == [3, 2, 1]'] }),
  fn({ en: 'Return the values from the **last** node to the first, without changing the list and without reversing anything: use a stack or recursion.', hi: '**Aakhri** node se pehle tak ki values return karo, list badle bina aur kuch ulte bina: stack ya recursion use karo.', sig: 'values_backwards(head)', one: true, io: 'L', forbid: ['reversed', 'reverse', '::'],
    sol: c`def values_backwards(head):
    if head is None:
        return []
    out = values_backwards(head.next)    # everything behind me, already backwards
    out.append(head.val)
    return out`, gen: 'rand_list(R)', ex: ['values_backwards([1, 2, 3]) == [3, 2, 1]'] }),
  fn({ en: 'Move the last node to the front and return the new head (lists with fewer than two nodes stay the same).', hi: 'Aakhri node ko sabse aage le jao aur naya head return karo (do se kam nodes wali list waisi hi rahe).', sig: 'last_to_front(head)', one: true, io: 'L', out: 'L',
    sol: c`def last_to_front(head):
    if head is None or head.next is None:
        return head
    prev = head
    while prev.next.next:
        prev = prev.next
    last = prev.next
    prev.next, last.next = None, head
    return last`, gen: 'rand_list(R, nmax=7)', ex: ['last_to_front([1, 2, 3, 4]) == [4, 1, 2, 3]', 'last_to_front([5]) == [5]'] }),
  fn({ en: 'Rearrange the list of lowercase letters so that all vowels come before all consonants, keeping the original order in each group. Relink nodes; return the head.', hi: 'Lowercase letters ki list ko aise sajao ki saare vowels saare consonants se pehle aayen, har group mein asli kram. Nodes dobara jodo; head return karo.', sig: 'vowels_first(head)', one: true, io: 'L', out: 'L',
    sol: c`def vowels_first(head):
    v = v_tail = ListNode()
    k = k_tail = ListNode()
    while head:
        if head.val in "aeiou":
            v_tail.next = v_tail = head
        else:
            k_tail.next = k_tail = head
        head = head.next
    k_tail.next = None
    v_tail.next = k.next
    return v.next`, gen: '[R.choice("abcdeiou") for _ in range(R.randint(0, 9))]', ex: ['vowels_first(["c", "o", "d", "e"]) == ["o", "e", "c", "d"]', 'vowels_first([]) == []'] }),
  fn({ en: 'Several sorted linked lists hang in a Python list. Return **one** sorted linked list with all values, by merging the lists **two at a time** (1 with 2, 3 with 4, …) in rounds, without a heap.', hi: 'Kai sorted linked lists ek Python list mein hain. Saari values ki **ek** sorted linked list return karo, lists ko rounds mein **do-do karke** merge karke (1 ko 2 se, 3 ko 4 se, …), heap ke bina.', sig: 'merge_in_rounds(lists)', one: true, io: 'K', out: 'L', forbid: ['heapq', 'sorted', 'sort'],
    sol: c`def merge_in_rounds(lists):
    def merge(a, b):
        dummy = tail = ListNode()
        while a and b:
            if a.val <= b.val:
                tail.next, a = a, a.next
            else:
                tail.next, b = b, b.next
            tail = tail.next
        tail.next = a or b
        return dummy.next

    if not lists:
        return None
    while len(lists) > 1:
        lists = [merge(lists[i], lists[i + 1]) if i + 1 < len(lists) else lists[i]
                 for i in range(0, len(lists), 2)]
    return lists[0]`, ref: c`def merge_in_rounds(lists):
    vals = []
    for h in lists:
        while h:
            vals.append(h.val)
            h = h.next
    dummy = tail = ListNode()
    for v in sorted(vals):
        tail.next = ListNode(v)
        tail = tail.next
    return dummy.next`, gen: '[sorted(rand_list(R, nmax=5)) for _ in range(R.randint(0, 6))]', ex: ['merge_in_rounds([[1, 9], [2], [3, 4]]) == [1, 2, 3, 4, 9]'] }),
  fn({ en: 'Return the length of the longest stretch of the list that reads the same forwards and backwards. O(n²) time, O(1) extra memory: reverse the front part while you walk, and at every node compare outwards (odd and even centres).', hi: 'List ke sabse lambe hisse ki length return karo jo aage aur peeche se same padha jaaye. O(n²) time, O(1) extra memory: chalte hue aage ka hissa ulto, aur har node par bahar ki taraf compare karo (odd aur even centres).', sig: 'longest_palindrome_part(head)', one: true, io: 'L',
    sol: c`def longest_palindrome_part(head):
    def match(a, b):                      # equal values going outwards
        n = 0
        while a and b and a.val == b.val:
            n, a, b = n + 1, a.next, b.next
        return n

    best, prev = 0, None
    while head:
        nxt = head.next
        best = max(best, 2 * match(prev, nxt) + 1)      # centre on this node
        head.next = prev
        best = max(best, 2 * match(head, nxt))          # centre between this and the next node
        prev, head = head, nxt
    return best`, ref: c`def longest_palindrome_part(head):
    v = []
    while head:
        v.append(head.val)
        head = head.next
    return max((j - i for i in range(len(v)) for j in range(i + 1, len(v) + 1) if v[i:j] == v[i:j][::-1]), default=0)`, gen: 'rand_list(R, lo=1, hi=3, nmax=10)', n: 40, ex: ['longest_palindrome_part([2, 3, 7, 3, 2, 12, 24]) == 5', 'longest_palindrome_part([12, 4, 4, 3, 14]) == 2', 'longest_palindrome_part([]) == 0'] }),
  cls({ name: 'FrontMiddleBackQueue', en: 'A queue with six operations: `pushFront(x)`, `pushMiddle(x)`, `pushBack(x)`, `popFront()`, `popMiddle()`, `popBack()` (pops return −1 when empty). With two middle places the **front-most** one is used: pushing 6 into the middle of [1, 2, 3, 4, 5] gives [1, 2, 6, 3, 4, 5], popping the middle of [1, 2, 3, 4] gives 2. Keep two balanced halves so that every operation is O(1).', hi: 'Chhe operations wali queue: `pushFront(x)`, `pushMiddle(x)`, `pushBack(x)`, `popFront()`, `popMiddle()`, `popBack()` (khaali ho to pops −1). Beech ki do jagah hon to **aage wali** use hoti hai: [1, 2, 3, 4, 5] ke beech mein 6 daalne se [1, 2, 6, 3, 4, 5], [1, 2, 3, 4] ka beech pop karne se 2. Do balanced aadhe rakho taaki har operation O(1) ho.',
    starter: c`class FrontMiddleBackQueue:
    def __init__(self):
        pass

    def pushFront(self, x):
        pass

    def pushMiddle(self, x):
        pass

    def pushBack(self, x):
        pass

    def popFront(self):
        pass

    def popMiddle(self):
        pass

    def popBack(self):
        pass
`,
    sol: c`from collections import deque


class FrontMiddleBackQueue:
    def __init__(self):
        self.a, self.b = deque(), deque()          # len(b) is len(a) or len(a) + 1

    def _balance(self):
        while len(self.a) > len(self.b):
            self.b.appendleft(self.a.pop())
        while len(self.b) > len(self.a) + 1:
            self.a.append(self.b.popleft())

    def pushFront(self, x):
        self.a.appendleft(x)
        self._balance()

    def pushMiddle(self, x):
        self.a.append(x)
        self._balance()

    def pushBack(self, x):
        self.b.append(x)
        self._balance()

    def popFront(self):
        x = self.a.popleft() if self.a else self.b.popleft() if self.b else -1
        self._balance()
        return x

    def popMiddle(self):
        if not self.b:
            return -1
        x = self.a.pop() if len(self.a) == len(self.b) else self.b.popleft()
        self._balance()
        return x

    def popBack(self):
        x = self.b.pop() if self.b else -1
        self._balance()
        return x`,
    ref: c`class FrontMiddleBackQueue:
    def __init__(self):
        self.q = []

    def pushFront(self, x):
        self.q.insert(0, x)

    def pushMiddle(self, x):
        self.q.insert(len(self.q) // 2, x)

    def pushBack(self, x):
        self.q.append(x)

    def popFront(self):
        return self.q.pop(0) if self.q else -1

    def popMiddle(self):
        return self.q.pop((len(self.q) - 1) // 2) if self.q else -1

    def popBack(self):
        return self.q.pop() if self.q else -1`,
    ops: '[[(), (\'pushMiddle\', 3), (\'popFront\',), (\'popBack\',), (\'popFront\',), (\'pushFront\', 8), (\'pushBack\', 3), (\'pushBack\', 4), (\'popBack\',), (\'popMiddle\',), (\'pushMiddle\', 3), (\'popMiddle\',), (\'popBack\',), (\'pushMiddle\', 7), (\'pushFront\', 8), (\'pushFront\', 6), (\'pushFront\', 3), (\'pushFront\', 5), (\'popFront\',), (\'popBack\',), (\'popMiddle\',), (\'pushFront\', 1), (\'popMiddle\',)]]',
    gen: '[()] + [R.choice([("pushFront", R.randint(1, 9)), ("pushMiddle", R.randint(1, 9)), ("pushBack", R.randint(1, 9)), ("popFront",), ("popMiddle",), ("popBack",)]) for _ in range(22)]', n: 30 }),
  cls({ name: 'AllOne', en: 'Strings with counts, every operation in O(1): `inc(key)` adds 1 (a new key starts at 1), `dec(key)` subtracts 1 and removes the key at 0 (keys passed to dec always exist), `getMaxKey()` / `getMinKey()` return a key with the largest / smallest count, or `""`. To make the answer unique here, return the alphabetically smallest such key. Keep a doubly linked list of buckets, one per count, in increasing order.', hi: 'Counts wali strings, har operation O(1): `inc(key)` 1 jodta hai (nayi key 1 se), `dec(key)` 1 ghatata hai aur 0 par key hataata hai (dec ko di key hamesha hoti hai), `getMaxKey()` / `getMinKey()` sabse bade / chhote count wali key dete hain, ya `""`. Yahan jawab unique rakhne ke liye aisi keys mein alphabetically sabse chhoti do. Buckets ki doubly linked list rakho, har count ka ek, badhte kram mein.',
    starter: c`class AllOne:
    def __init__(self):
        pass

    def inc(self, key):
        pass

    def dec(self, key):
        pass

    def getMaxKey(self):
        pass

    def getMinKey(self):
        pass
`,
    sol: c`class _Bucket:
    def __init__(self, count):
        self.count, self.keys, self.prev, self.next = count, set(), None, None


class AllOne:
    def __init__(self):
        self.head, self.tail = _Bucket(0), _Bucket(0)      # sentinels
        self.head.next, self.tail.prev = self.tail, self.head
        self.where = {}                                    # key -> its bucket

    def _after(self, a, count):
        """The bucket for count, which belongs right after a (made if it is missing)."""
        if a.next is not self.tail and a.next.count == count:
            return a.next
        node, b = _Bucket(count), a.next
        a.next, node.prev, node.next, b.prev = node, a, b, node
        return node

    def _leave(self, bucket, key):
        bucket.keys.discard(key)
        if not bucket.keys:
            bucket.prev.next, bucket.next.prev = bucket.next, bucket.prev

    def inc(self, key):
        old = self.where.get(key)
        new = self._after(old or self.head, old.count + 1 if old else 1)
        new.keys.add(key)
        self.where[key] = new
        if old:
            self._leave(old, key)

    def dec(self, key):
        old = self.where[key]
        if old.count == 1:
            del self.where[key]
        else:
            new = old.prev
            if new is self.head or new.count != old.count - 1:
                new = self._after(old.prev, old.count - 1)
            new.keys.add(key)
            self.where[key] = new
        self._leave(old, key)

    def getMaxKey(self):
        last = self.tail.prev
        return min(last.keys) if last is not self.head else ""

    def getMinKey(self):
        first = self.head.next
        return min(first.keys) if first is not self.tail else ""`,
    ref: c`class AllOne:
    def __init__(self):
        self.c = {}

    def inc(self, key):
        self.c[key] = self.c.get(key, 0) + 1

    def dec(self, key):
        self.c[key] -= 1
        if self.c[key] == 0:
            del self.c[key]

    def getMaxKey(self):
        return min((k for k in self.c if self.c[k] == max(self.c.values())), default="")

    def getMinKey(self):
        return min((k for k in self.c if self.c[k] == min(self.c.values())), default="")`,
    ops: '[[(), ("inc", "hello"), ("inc", "hello"), ("getMaxKey",), ("getMinKey",), ("inc", "mango"), ("getMaxKey",), ("getMinKey",), ("dec", "mango"), ("getMinKey",), ("dec", "hello"), ("dec", "hello"), ("getMaxKey",)]]',
    gen: '(lambda st: [()] + [x for _ in range(20) for x in ((lambda k: (st.__setitem__(k, st.get(k, 0) - 1), ("dec", k))[1] if st.get(k, 0) > 0 and R.random() < 0.45 else (st.__setitem__(k, st.get(k, 0) + 1), ("inc", k))[1])(R.choice("abcd")), ("getMaxKey",), ("getMinKey",))])({})', n: 30 }),
  cls({ name: 'PhoneDirectory', en: 'Numbers 0..n−1 can be given out. `get()` hands out a free number (or −1 if none), `check(number)` tells whether it is free, `release(number)` makes it free again. Every operation O(1). To make the answers unique here: `get()` gives the number that has been free the **longest** (at the start 0, 1, 2, …). Releasing a free number does nothing.', hi: 'Numbers 0..n−1 diye ja sakte hain. `get()` ek free number deta hai (na ho to −1), `check(number)` batata hai free hai ya nahi, `release(number)` use phir free karta hai. Har operation O(1). Yahan jawab unique rakhne ke liye: `get()` wo number deta hai jo **sabse lambe** time se free hai (shuru mein 0, 1, 2, …). Free number ko release karna kuch nahi karta.',
    starter: c`class PhoneDirectory:
    def __init__(self, n):
        pass

    def get(self):
        pass

    def check(self, number):
        pass

    def release(self, number):
        pass
`,
    sol: c`class PhoneDirectory:
    """The free numbers form a linked list stored in an array: next_free[i] is the number after i."""
    def __init__(self, n):
        self.next_free = list(range(1, n)) + [-1]
        self.first, self.last = 0, n - 1
        self.free = [True] * n

    def get(self):
        x = self.first
        if x == -1:
            return -1
        self.first = self.next_free[x]
        if self.first == -1:
            self.last = -1
        self.free[x] = False
        return x

    def check(self, number):
        return self.free[number]

    def release(self, number):
        if self.free[number]:
            return
        self.free[number], self.next_free[number] = True, -1
        if self.last == -1:
            self.first = number
        else:
            self.next_free[self.last] = number
        self.last = number`,
    ref: c`class PhoneDirectory:
    def __init__(self, n):
        self.q = list(range(n))

    def get(self):
        return self.q.pop(0) if self.q else -1

    def check(self, number):
        return number in self.q

    def release(self, number):
        if number not in self.q:
            self.q.append(number)`,
    ops: '[[(2,), (\'check\', 1), (\'release\', 1), (\'check\', 1), (\'get\',), (\'get\',), (\'release\', 1), (\'check\', 1), (\'release\', 0), (\'get\',), (\'release\', 1), (\'get\',), (\'check\', 1), (\'get\',), (\'get\',), (\'get\',), (\'release\', 1), (\'get\',), (\'check\', 1)]]',
    gen: '(lambda n: [(n,)] + [R.choice([("get",), ("get",), ("check", R.randrange(n)), ("release", R.randrange(n))]) for _ in range(18)])(R.randint(1, 5))' }),

  h('Input/output programs', 'Input/output programs'),
  prog({ en: '**OPPE-style: playlist.** Read q, then q commands about a playlist: `add X` (at the end), `next X Y` (put Y right after the first X; ignore if X is missing), `del X` (first X; ignore if missing), `rev` (reverse the whole playlist), `show` (print the songs separated by ` -> `, or `empty`). Song names have no spaces.', hi: '**OPPE-style: playlist.** q padho, phir playlist ke q commands: `add X` (ant mein), `next X Y` (pehle X ke theek baad Y; X na ho to chhodo), `del X` (pehla X; na ho to chhodo), `rev` (poori playlist ulto), `show` (songs ` -> ` se alag karke print, ya `empty`). Song names mein space nahi.',
    sol: c`q = int(input())
songs = []
for _ in range(q):
    cmd = input().split()
    if cmd[0] == "add":
        songs.append(cmd[1])
    elif cmd[0] == "next":
        if cmd[1] in songs:
            songs.insert(songs.index(cmd[1]) + 1, cmd[2])
    elif cmd[0] == "del":
        if cmd[1] in songs:
            songs.remove(cmd[1])
    elif cmd[0] == "rev":
        songs.reverse()
    else:
        print(" -> ".join(songs) or "empty")`, inputs: ['7\nadd moon\nadd rain\nnext moon stars\nshow\nrev\ndel rain\nshow', '1\nshow'], gen: '(lambda cs: f"{len(cs) + 1}\\n" + "\\n".join(cs) + "\\nshow")([R.choice(["add " + R.choice("abc"), "add " + R.choice("abc"), "next " + R.choice("abc") + " " + R.choice("xyz"), "del " + R.choice("abcx"), "rev", "show"]) for _ in range(R.randint(1, 10))])' }),
  prog({ en: '**Shunting yard.** Two tracks A and B hold trains (wagon names, front to back). Read q, then q commands: `add T x` puts wagon x at the end of track T; `split x`: everything **behind** the first x on track A goes in the same order to the **front** of track B (nothing happens if x isn\'t on A); `join`: all wagons of B go behind those of A; `show T` prints the wagons of T joined by `-`, or `empty`. With linked lists split and join only relink one place.', hi: '**Shunting yard.** Do tracks A aur B par trains (wagon ke naam, aage se peeche). q, phir q commands padho: `add T x` wagon x ko track T ke ant mein; `split x`: track A par pehle x ke **peeche** ka sab usi kram mein track B ke **aage** (x A par na ho to kuch nahi); `join`: B ke saare wagon A ke peeche; `show T` T ke wagons `-` se jude, ya `empty`. Linked lists mein split aur join sirf ek jagah relink karte hain.',
    sol: c`class Wagon:
    def __init__(self, name, next=None):
        self.name, self.next = name, next

def last(node):
    while node.next:
        node = node.next
    return node

track = {"A": Wagon(None), "B": Wagon(None)}          # each track starts with a dummy wagon
for _ in range(int(input())):
    what, *rest = input().split()
    if what == "add":
        last(track[rest[0]]).next = Wagon(rest[1])
    elif what == "split":
        node = track["A"].next
        while node and node.name != rest[0]:
            node = node.next
        if node and node.next:
            last(node).next = track["B"].next           # the old B hangs behind the moved wagons
            track["B"].next, node.next = node.next, None
    elif what == "join":
        last(track["A"]).next = track["B"].next
        track["B"].next = None
    else:
        names, node = [], track[rest[0]].next
        while node:
            names.append(node.name)
            node = node.next
        print("-".join(names) or "empty")`, inputs: ['9\nadd A coal\nadd A milk\nadd A rice\nadd B oil\nsplit coal\nshow A\nshow B\njoin\nshow A', '2\nsplit x\nshow B'], gen: '(lambda n: f"{n}\\n" + "\\n".join(R.choice([f"add {R.choice(\'AB\')} {R.choice(\'pqrs\')}", f"add A {R.choice(\'pqrs\')}", f"split {R.choice(\'pqrs\')}", "join", "show A", "show B"]) for _ in range(n)))(R.randint(1, 16))' }),
  prog({ en: '**Broken keyboard** (contest classic). A line of text is typed on a keyboard whose Home and End keys press themselves: `[` means Home (the cursor jumps to the beginning) and `]` means End (the cursor jumps to the end). Read lines until the input ends and print what appears on the screen for each. Tip: collect pieces between the special keys; pieces after `[` go to the front.', hi: '**Broken keyboard** (contest classic). Text ki line aise keyboard par type hui jiski Home aur End keys khud dabti hain: `[` matlab Home (cursor shuru mein) aur `]` matlab End (cursor ant mein). Input khatam hone tak lines padho aur har ek ke liye screen par kya dikhta hai print karo. Tip: special keys ke beech ke tukde jamaa karo; `[` ke baad wale tukde aage jaate hain.',
    sol: c`from collections import deque
import sys

for line in sys.stdin.read().splitlines():
    pieces, current, at_front = deque(), [], False
    for ch in line + "]":                    # a final End flushes the last piece
        if ch in "[]":
            text = "".join(current)
            if at_front:
                pieces.appendleft(text)
            else:
                pieces.append(text)
            current, at_front = [], ch == "["
        else:
            current.append(ch)
    print("".join(pieces))`, inputs: ['we_[Dear]_meet\n]][[tea_]time', 'ab[cd]ef'], gen: '"\\n".join(rand_str(R, R.randint(1, 14), "abcd[]") + "z" for _ in range(R.randint(1, 3)))' }),
);
