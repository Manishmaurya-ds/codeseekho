// DSA › Linked lists › 3. Doubly linked lists, circular lists and designs built on them. Original lesson for CodeSeekho.
import { c, p, h, tip, warn, ex, show, quiz, mcq, out, fn, cls, lesson } from '../kit.js';

// Doubly linked list helpers shared by the wrapper exercises (the test calls run(...)).
const DLL = c`class Node:
    def __init__(self, val=0, prev=None, next=None):
        self.val = val
        self.prev = prev
        self.next = next


def build_dll(values):
    head = last = None
    for v in values:
        node = Node(v, last)
        if last:
            last.next = node
        else:
            head = node
        last = node
    return head


def dll_values(head):
    """Values from head to tail; also checks that every prev link is right."""
    if head is not None and head.prev is not None:
        return "head.prev must be None"
    out, last, node = [], None, head
    while node is not None and len(out) <= 1000:
        if node.prev is not last:
            return "wrong prev link at the node with value " + str(node.val)
        out.append(node.val)
        last, node = node, node.next
    return out
`;
const dll = (stub, sol, runner) => ({ starter: DLL + '\n\n' + stub.trim() + '\n\n\n# test helper\n' + runner.trim() + '\n', sol: DLL + '\n\n' + sol.trim() + '\n\n\n' + runner.trim() }); // eslint-disable-line

const CNODE = c`class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next


def build_circle(values):
    """A circular list: the last node points back to the first. Returns the first node."""
    if not values:
        return None
    nodes = [ListNode(v) for v in values]
    for a, b in zip(nodes, nodes[1:] + nodes[:1]):
        a.next = b
    return nodes[0]


def circle_values(start):
    """Values once around the circle starting at start."""
    if start is None:
        return []
    out, node = [start.val], start.next
    while node is not start:
        if node is None:
            return "the list is not circular any more"
        out.append(node.val)
        node = node.next
        if len(out) > 1000:
            return "the circle does not come back to its start"
    return out
`;
const circ = (stub, sol, runner) => ({ starter: CNODE + '\n\n' + stub.trim() + '\n\n\n# test helper\n' + runner.trim() + '\n', sol: CNODE + '\n\n' + sol.trim() + '\n\n\n' + runner.trim() });

export default lesson('doubly-circular-lists', 'Doubly linked lists, circular lists and LRU caches', 'Doubly linked lists, circular lists aur LRU caches',
  p(`A **doubly linked list** gives every node two links, \`prev\` and \`next\`. That costs one more reference per node but buys a lot:
- delete a node in **O(1) when you hold the node itself** (no need to find its predecessor),
- walk backwards,
- add or remove at **both ends** in O(1) when you keep head and tail.

The cleanest implementation uses two **sentinel** nodes, \`head\` and \`tail\`, that never hold data. Real nodes always live between them, so insert and delete never check for \`None\`.

A **circular list** links the last node back to the first. There is no \`None\` at the end: you stop when you come back to where you started. Circular lists model round-robin scheduling (an OS giving each process a time slice in turn), multiplayer turn order, ring buffers and the Josephus problem.

The most famous use is the **LRU cache** (Least Recently Used): a dict maps key → node for O(1) lookup, and a doubly linked list keeps nodes in order of use. On every access the node moves to the front; when the cache is full the node at the back is evicted. Browsers, databases (buffer pools), CDNs, operating systems (page replacement) and Python's own \`functools.lru_cache\` work this way. Variants like LFU (least *frequently* used) keep one list per frequency.`,
    `**Doubly linked list** har node ko do links deti hai, \`prev\` aur \`next\`. Isme har node par ek reference zyada lagta hai lekin bahut kuch milta hai:
- **node khud haath mein ho to O(1) mein delete** (uska pichhla node dhoondhne ki zaroorat nahi),
- peeche chalna,
- head aur tail rakho to **dono siron** par O(1) mein jodna ya hatana.

Sabse saaf implementation do **sentinel** nodes, \`head\` aur \`tail\`, use karta hai jo kabhi data nahi rakhte. Asli nodes hamesha unke beech rehte hain, isliye insert aur delete kabhi \`None\` check nahi karte.

**Circular list** aakhri node ko pehle se jod deti hai. Ant mein \`None\` nahi hota: tum tab rukte ho jab shuruaat par wapas aa jao. Circular lists round-robin scheduling (OS har process ko baari-baari time slice deta hai), multiplayer turn order, ring buffers aur Josephus problem ko model karti hain.

Sabse mashhoor use **LRU cache** (Least Recently Used) hai: dict key → node ko O(1) lookup ke liye map karta hai, aur doubly linked list nodes ko use ke kram mein rakhti hai. Har access par node aage aata hai; cache bhar jaaye to peeche wala node nikaal diya jaata hai. Browsers, databases (buffer pools), CDNs, operating systems (page replacement) aur Python ka apna \`functools.lru_cache\` aise hi kaam karte hain. LFU (sabse kam *baar* use) jaise variants har frequency ki ek list rakhte hain.`),

  h('Doubly linked list with sentinels', 'Sentinels wali doubly linked list'),
  ex('A deque built from a doubly linked list', 'Doubly linked list se bana deque', c`class Node:
    def __init__(self, val=None):
        self.val, self.prev, self.next = val, None, None

class DList:
    def __init__(self):
        self.head, self.tail = Node(), Node()      # sentinels
        self.head.next, self.tail.prev = self.tail, self.head
        self.size = 0

    def _insert_after(self, node, new):
        new.prev, new.next = node, node.next
        node.next.prev = new                        # order matters: use node.next before changing it
        node.next = new
        self.size += 1

    def _unlink(self, node):
        node.prev.next, node.next.prev = node.next, node.prev
        self.size -= 1
        return node.val

    def push_front(self, x): self._insert_after(self.head, Node(x))
    def push_back(self, x): self._insert_after(self.tail.prev, Node(x))
    def pop_front(self): return self._unlink(self.head.next)
    def pop_back(self): return self._unlink(self.tail.prev)

    def items(self):
        node, out = self.head.next, []
        while node is not self.tail:
            out.append(node.val)
            node = node.next
        return out

d = DList()
for x in [2, 3]:
    d.push_back(x)
d.push_front(1)
print(d.items(), d.pop_back(), d.pop_front(), d.items(), d.size)`,
    `- Two helpers do all the work: \`_insert_after\` sets four links, \`_unlink\` sets two. Everything else is one line.
- Because of the sentinels, \`node.prev\` and \`node.next\` are never \`None\` for a real node, so there are no special cases for an empty list or the ends.
- Every operation is O(1). (Popping from an empty list is not handled here; real code checks \`size\`.)`,
    `- Do helpers saara kaam karte hain: \`_insert_after\` chaar links set karta hai, \`_unlink\` do. Baaki sab ek line hai.
- Sentinels ki wajah se asli node ke liye \`node.prev\` aur \`node.next\` kabhi \`None\` nahi hote, isliye khaali list ya siron ke special cases nahi.
- Har operation O(1) hai. (Khaali list se pop yahan sambhaala nahi gaya; asli code \`size\` jaanchta hai.)`),
  ex('LRU cache: dict + doubly linked list', 'LRU cache: dict + doubly linked list', c`class Node:
    def __init__(self, key=None, val=None):
        self.key, self.val, self.prev, self.next = key, val, None, None

class LRUCache:
    def __init__(self, capacity):
        self.cap, self.map = capacity, {}
        self.head, self.tail = Node(), Node()      # most recent after head, least recent before tail
        self.head.next, self.tail.prev = self.tail, self.head

    def _remove(self, node):
        node.prev.next, node.next.prev = node.next, node.prev

    def _add_front(self, node):
        node.prev, node.next = self.head, self.head.next
        self.head.next.prev = node
        self.head.next = node

    def get(self, key):
        if key not in self.map:
            return -1
        node = self.map[key]
        self._remove(node)                         # touch: move to the front
        self._add_front(node)
        return node.val

    def put(self, key, value):
        if key in self.map:
            self._remove(self.map[key])
        node = Node(key, value)
        self.map[key] = node
        self._add_front(node)
        if len(self.map) > self.cap:
            lru = self.tail.prev                   # least recently used
            self._remove(lru)
            del self.map[lru.key]                  # that's why nodes store their key

cache = LRUCache(2)
cache.put(1, 1); cache.put(2, 2)
print(cache.get(1))      # 1, and key 1 becomes most recent
cache.put(3, 3)          # evicts key 2
print(cache.get(2), cache.get(3))`,
    `- The dict finds a node in O(1); the list orders nodes by recency in O(1). Together every operation is O(1).
- Each node stores its key so that, when we evict the tail node, we can also delete it from the dict.
- \`collections.OrderedDict\` with \`move_to_end\` and \`popitem(last=False)\` gives the same behaviour in a few lines; interviewers usually want the hand-built version.`,
    `- Dict node ko O(1) mein dhoondhta hai; list nodes ko recency ke kram mein O(1) mein rakhti hai. Saath mein har operation O(1).
- Har node apni key rakhta hai taaki tail node nikaalte waqt use dict se bhi hata saken.
- \`collections.OrderedDict\` \`move_to_end\` aur \`popitem(last=False)\` ke saath kuch lines mein yahi vyavhaar deta hai; interviewers aksar haath se bana version chahte hain.`),
  ex('Josephus with a circular list', 'Circular list se Josephus', c`class ListNode:
    def __init__(self, val, next=None):
        self.val, self.next = val, next

def josephus(n, k):
    nodes = [ListNode(i) for i in range(1, n + 1)]
    for a, b in zip(nodes, nodes[1:] + nodes[:1]):
        a.next = b                                 # last points back to first
    prev = nodes[-1]
    order = []
    while prev.next is not prev:                   # more than one person left
        for _ in range(k - 1):
            prev = prev.next
        out = prev.next
        order.append(out.val)
        prev.next = out.next                       # remove the k-th person
    return order, prev.val

print(josephus(5, 2))`,
    `- People 1..n stand in a circle; counting k at a time, every k-th person leaves. \`prev\` stays just before the person being counted, so removing is one link change.
- The loop stops when a node points to itself: one person left. This simulation is O(n·k); the formula J(n) = (J(n − 1) + k) mod n gives the winner in O(n).`,
    `- Log 1..n gol ghere mein khade hain; k-k ginte hue har k-va vyakti nikalta hai. \`prev\` gine ja rahe vyakti se theek pehle rehta hai, isliye hatana ek link badalna hai.
- Loop tab rukta hai jab node khud ki taraf point kare: ek vyakti bacha. Ye simulation O(n·k) hai; formula J(n) = (J(n − 1) + k) mod n winner O(n) mein deta hai.`),
  tip(`Exercises with doubly linked or circular lists include a small **test helper** \`run(...)\` in the starter code. Write the function above it and leave the helper as it is: it builds the input, calls your function, and checks the links.`,
    `Doubly linked ya circular lists wale exercises ke starter code mein chhota **test helper** \`run(...)\` hai. Uske upar function likho aur helper ko waisa hi chhod do: wo input banata hai, tumhara function bulata hai, aur links jaanchta hai.`),
  warn(`In a doubly linked list every insert or delete must update **both** directions. Forgetting one \`prev\` gives a list that looks right when printed forwards but is broken backwards.`,
    `Doubly linked list mein har insert ya delete ko **dono** dishaayein badalni hain. Ek \`prev\` bhoolne se list aage se print karne par sahi dikhti hai lekin peeche se tooti hoti hai.`),

  quiz(
    mcq('Deleting a node you already hold costs O(1) in a…', 'Jo node haath mein ho use delete karna O(1) hai…', [['Doubly linked list', 'Doubly linked list mein'], ['Singly linked list', 'Singly linked list mein'], ['Python list', 'Python list mein']], 0, 'You can reach its predecessor through prev.', 'prev se uska pichhla node mil jaata hai.'),
    mcq('What do sentinel nodes remove?', 'Sentinel nodes kya hata dete hain?', [['Special cases for empty lists and ends', 'Khaali list aur siron ke special cases'], ['The need for a dict', 'Dict ki zaroorat'], ['Memory use', 'Memory use']], 0, 'Real nodes always have neighbours.', 'Asli nodes ke hamesha padosi hote hain.'),
    mcq('An LRU cache evicts…', 'LRU cache nikaalta hai…', [['The least recently used key', 'Sabse purana use hua key'], ['The smallest key', 'Sabse chhota key'], ['A random key', 'Random key']], 0, 'The node at the back of the recency list.', 'Recency list ke peeche wala node.'),
    mcq('How do you know you have walked once around a circular list?', 'Kaise pata chale ki circular list ka ek chakkar poora hua?', [['You are back at the start node', 'Wapas shuruaati node par ho'], ['You reach None', 'None par pahunche'], ['The value repeats', 'Value dohraati hai']], 0, 'Compare nodes with is.', 'Nodes ko is se compare karo.'),
    out('from collections import OrderedDict\nc = OrderedDict()\nfor k in "abc":\n    c[k] = 1\nc.move_to_end("a")\nprint("".join(c))', 'bca', 'move_to_end makes "a" the most recent.', 'move_to_end "a" ko sabse naya bana deta hai.'),
  ),

  h('Practice: doubly linked lists', 'Practice: doubly linked lists'),
  fn({ en: 'Write `dll_append(head, x)`: append x at the end of a doubly linked list (set both links) and return the head.', hi: '`dll_append(head, x)` likho: doubly linked list ke ant mein x jodo (dono links set karo) aur head return karo.', sig: 'run(values, x)',
    ...dll(c`def dll_append(head, x):
    pass`, c`def dll_append(head, x):
    node = Node(x)
    if head is None:
        return node
    cur = head
    while cur.next:
        cur = cur.next
    cur.next, node.prev = node, cur
    return head`, c`def run(values, x):
    return dll_values(dll_append(build_dll(values), x))`), gen: '(rand_list(R, nmax=6), R.randint(0, 9))', ex: ['run([1, 2], 3) == [1, 2, 3]', 'run([], 5) == [5]'] }),
  fn({ en: 'Write `dll_reverse(head)`: reverse a doubly linked list in place by swapping each node\'s prev and next. Return the new head.', hi: '`dll_reverse(head)` likho: har node ke prev aur next swap karke doubly linked list ko jagah par ulto. Naya head return karo.', sig: 'run(values)', one: true,
    ...dll(c`def dll_reverse(head):
    pass`, c`def dll_reverse(head):
    new_head = None
    while head:
        head.prev, head.next = head.next, head.prev
        new_head = head
        head = head.prev                # prev is the old next
    return new_head`, c`def run(values):
    return dll_values(dll_reverse(build_dll(values)))`), gen: 'rand_list(R)', ex: ['run([1, 2, 3, 4]) == [4, 3, 2, 1]', 'run([]) == []'] }),
  fn({ en: 'Write `dll_delete_all(head, x)`: remove every node with value x from a doubly linked list, keeping all links correct. Return the head.', hi: '`dll_delete_all(head, x)` likho: doubly linked list se value x wala har node hatao, saare links sahi rakhte hue. Head return karo.', sig: 'run(values, x)',
    ...dll(c`def dll_delete_all(head, x):
    pass`, c`def dll_delete_all(head, x):
    node = head
    while node:
        nxt = node.next
        if node.val == x:
            if node.prev:
                node.prev.next = node.next
            else:
                head = node.next          # deleting the head
            if node.next:
                node.next.prev = node.prev
        node = nxt
    return head`, c`def run(values, x):
    return dll_values(dll_delete_all(build_dll(values), x))`), gen: '(rand_list(R, lo=0, hi=3), R.randint(0, 3))', ex: ['run([2, 1, 2, 3, 2], 2) == [1, 3]', 'run([5, 5], 5) == []'] }),
  fn({ en: 'Write `dll_insert_sorted(head, x)`: insert x into a doubly linked list sorted in non-decreasing order so it stays sorted. Return the head.', hi: '`dll_insert_sorted(head, x)` likho: non-decreasing sorted doubly linked list mein x aise daalo ki wo sorted rahe. Head return karo.', sig: 'run(values, x)',
    ...dll(c`def dll_insert_sorted(head, x):
    pass`, c`def dll_insert_sorted(head, x):
    node = Node(x)
    if head is None or x <= head.val:
        node.next = head
        if head:
            head.prev = node
        return node
    cur = head
    while cur.next and cur.next.val < x:
        cur = cur.next
    node.prev, node.next = cur, cur.next
    if cur.next:
        cur.next.prev = node
    cur.next = node
    return head`, c`def run(values, x):
    return dll_values(dll_insert_sorted(build_dll(values), x))`), gen: '(sorted(rand_list(R, lo=0, hi=9, nmax=6)), R.randint(0, 10))', ex: ['run([1, 3, 4, 10], 5) == [1, 3, 4, 5, 10]', 'run([2], 1) == [1, 2]', 'run([], 4) == [4]'] }),
  fn({ en: 'Write `dll_remove_duplicates(head)` for a **sorted** doubly linked list: keep one node of each value. Return the head.', hi: '**Sorted** doubly linked list ke liye `dll_remove_duplicates(head)` likho: har value ka ek node rakho. Head return karo.', sig: 'run(values)', one: true,
    ...dll(c`def dll_remove_duplicates(head):
    pass`, c`def dll_remove_duplicates(head):
    cur = head
    while cur and cur.next:
        if cur.next.val == cur.val:
            dup = cur.next
            cur.next = dup.next
            if dup.next:
                dup.next.prev = cur
        else:
            cur = cur.next
    return head`, c`def run(values):
    return dll_values(dll_remove_duplicates(build_dll(values)))`), gen: 'sorted(rand_list(R, lo=0, hi=4))', ex: ['run([1, 1, 2, 3, 3, 3]) == [1, 2, 3]'] }),
  fn({ en: 'Write `dll_pairs_with_sum(head, target)`: the doubly linked list is sorted with **distinct** values. Return all pairs (a, b) with a < b and a + b == target, in increasing order of a. Walk one pointer from the head and one from the tail (two pointers, no extra list).', hi: '`dll_pairs_with_sum(head, target)` likho: doubly linked list **alag** values ke saath sorted hai. Saare jode (a, b) jahan a < b aur a + b == target, a ke badhte kram mein. Ek pointer head se aur ek tail se chalao (do pointers, extra list nahi).', sig: 'run(values, target)',
    ...dll(c`def dll_pairs_with_sum(head, target):
    pass`, c`def dll_pairs_with_sum(head, target):
    if head is None:
        return []
    left, right = head, head
    while right.next:
        right = right.next
    out = []
    while left is not right and right.next is not left:
        s = left.val + right.val
        if s == target:
            out.append((left.val, right.val))
            left, right = left.next, right.prev
        elif s < target:
            left = left.next
        else:
            right = right.prev
    return out`, c`def run(values, target):
    return dll_pairs_with_sum(build_dll(values), target)`), gen: '(sorted(R.sample(range(15), R.randint(0, 8))), R.randint(0, 25))', ex: ['run([1, 2, 4, 5, 6, 8, 9], 7) == [(1, 6), (2, 5)]', 'run([1, 5, 6], 6) == [(1, 5)]'] }),
  fn({ en: 'Write `dll_rotate_left(head, k)`: move the first k nodes (0 ≤ k ≤ length) to the end of the doubly linked list. Return the new head.', hi: '`dll_rotate_left(head, k)` likho: doubly linked list ke pehle k nodes (0 ≤ k ≤ length) aakhir mein le jao. Naya head return karo.', sig: 'run(values, k)',
    ...dll(c`def dll_rotate_left(head, k):
    pass`, c`def dll_rotate_left(head, k):
    if head is None or k == 0:
        return head
    tail = head
    while tail.next:
        tail = tail.next
    cut = head
    for _ in range(k - 1):
        cut = cut.next                   # last node that moves
    if cut is tail:
        return head
    new_head = cut.next
    new_head.prev = None
    cut.next = None
    tail.next, head.prev = head, tail
    return new_head`, c`def run(values, k):
    return dll_values(dll_rotate_left(build_dll(values), k))`), gen: '(lambda a: (a, R.randint(0, len(a))))(rand_list(R))', ex: ['run([1, 2, 3, 4, 5], 2) == [3, 4, 5, 1, 2]', 'run([1, 2], 2) == [1, 2]'] }),
  fn({ en: 'Nodes also have a `child` pointer to another doubly linked list (which may have children too). Write `flatten(head)` that puts each child list right after its parent, depth first, sets every `child` to `None`, and returns the head. The test describes levels as nested Python lists: a list inside a list is the child of the value just before it.', hi: 'Nodes ke paas doosri doubly linked list ka `child` pointer bhi hai (jiske bhi children ho sakte hain). `flatten(head)` likho jo har child list ko uske parent ke theek baad rakhe, depth first, har `child` ko `None` kare, aur head return kare. Test levels ko nested Python lists se batata hai: list ke andar ki list apne theek pehle wali value ka child hai.', sig: 'run(levels)', one: true,
    starter: c`class Node:
    def __init__(self, val, prev=None, next=None, child=None):
        self.val, self.prev, self.next, self.child = val, prev, next, child


def flatten(head):
    pass


# test helper
def run(levels):
    def build(items):
        head = last = None
        for it in items:
            if isinstance(it, list):
                last.child = build(it)
                continue
            node = Node(it, last)
            if last:
                last.next = node
            else:
                head = node
            last = node
        return head
    head = flatten(build(levels))
    out, last = [], None
    while head:
        if head.prev is not last or head.child is not None:
            return "wrong prev link or child left at value " + str(head.val)
        out.append(head.val)
        last, head = head, head.next
    return out
`,
    sol: c`class Node:
    def __init__(self, val, prev=None, next=None, child=None):
        self.val, self.prev, self.next, self.child = val, prev, next, child


def flatten(head):
    node = head
    while node:
        if node.child:
            child_tail = node.child
            while child_tail.next:
                child_tail = child_tail.next
            child_tail.next = node.next          # splice the child list in after node
            if node.next:
                node.next.prev = child_tail
            node.next, node.child.prev = node.child, node
            node.child = None
        node = node.next                          # children of the child are handled as we walk on
    return head


def run(levels):
    def build(items):
        head = last = None
        for it in items:
            if isinstance(it, list):
                last.child = build(it)
                continue
            node = Node(it, last)
            if last:
                last.next = node
            else:
                head = node
            last = node
        return head
    head = flatten(build(levels))
    out, last = [], None
    while head:
        if head.prev is not last or head.child is not None:
            return "wrong prev link or child left at value " + str(head.val)
        out.append(head.val)
        last, head = head, head.next
    return out`, gen: '(lambda f: f(f, 0))(lambda f, d: [x for _ in range(R.randint(1, 3)) for x in ([R.randint(1, 99)] + ([f(f, d + 1)] if d < 2 and R.random() < 0.35 else []))])', ex: ['run([56, [43, [87], 44, [81]]]) == [56, 43, 87, 44, 81]', 'run([49, [73], 19]) == [49, 73, 19]'] }),
  fn({ en: 'Each node has `next` and a `random` pointer to any node or `None`. Write `copy_random_list(head)` returning a **deep copy**: new nodes only, with next and random pointing into the copy. Use a dict old → new, or interleave copies (A → A\' → B → B\' …) for O(1) extra space. The test describes a list as [[val, random_index], …] and checks the copy shares no nodes with the original, which must stay unchanged.', hi: 'Har node ke paas `next` aur kisi bhi node ya `None` ka `random` pointer hai. `copy_random_list(head)` likho jo **deep copy** de: sirf naye nodes, next aur random copy ke andar point karein. Dict old → new use karo, ya O(1) extra space ke liye copies ko beech mein ghusao (A → A\' → B → B\' …). Test list ko [[val, random_index], …] se batata hai aur jaanchta hai ki copy original ke saath koi node share nahi karti, aur original badli nahi.', sig: 'run(spec)', one: true,
    starter: c`class Node:
    def __init__(self, val, next=None, random=None):
        self.val, self.next, self.random = val, next, random


def copy_random_list(head):
    pass


# test helper
def run(spec):
    nodes = [Node(v) for v, _ in spec]
    for i, (v, r) in enumerate(spec):
        nodes[i].next = nodes[i + 1] if i + 1 < len(nodes) else None
        nodes[i].random = nodes[r] if r is not None else None

    def dump(head):
        order, node = [], head
        while node:
            order.append(node)
            node = node.next
        pos = {id(n): i for i, n in enumerate(order)}
        return order, [[n.val, pos.get(id(n.random)) if n.random else None] for n in order]

    head = nodes[0] if nodes else None
    copy_head = copy_random_list(head)
    old_nodes, before = dump(head)
    if before != spec:
        return "the original list was changed"
    new_nodes, after = dump(copy_head)
    if {id(n) for n in old_nodes} & {id(n) for n in new_nodes}:
        return "the copy reuses nodes of the original"
    if any(n.random is not None and id(n.random) not in {id(m) for m in new_nodes} for n in new_nodes):
        return "a random pointer points outside the copy"
    return after
`,
    sol: c`class Node:
    def __init__(self, val, next=None, random=None):
        self.val, self.next, self.random = val, next, random


def copy_random_list(head):
    if head is None:
        return None
    node = head
    while node:                                   # 1. A -> A' -> B -> B' ...
        node.next = Node(node.val, node.next)
        node = node.next.next
    node = head
    while node:                                   # 2. A'.random = A.random's copy
        if node.random:
            node.next.random = node.random.next
        node = node.next.next
    new_head, node = head.next, head
    while node:                                   # 3. separate the two lists again
        copy = node.next
        node.next = copy.next
        copy.next = copy.next.next if copy.next else None
        node = node.next
    return new_head


def run(spec):
    nodes = [Node(v) for v, _ in spec]
    for i, (v, r) in enumerate(spec):
        nodes[i].next = nodes[i + 1] if i + 1 < len(nodes) else None
        nodes[i].random = nodes[r] if r is not None else None

    def dump(head):
        order, node = [], head
        while node:
            order.append(node)
            node = node.next
        pos = {id(n): i for i, n in enumerate(order)}
        return order, [[n.val, pos.get(id(n.random)) if n.random else None] for n in order]

    head = nodes[0] if nodes else None
    copy_head = copy_random_list(head)
    old_nodes, before = dump(head)
    if before != spec:
        return "the original list was changed"
    new_nodes, after = dump(copy_head)
    if {id(n) for n in old_nodes} & {id(n) for n in new_nodes}:
        return "the copy reuses nodes of the original"
    if any(n.random is not None and id(n.random) not in {id(m) for m in new_nodes} for n in new_nodes):
        return "a random pointer points outside the copy"
    return after`, gen: '(lambda n: [[R.randint(0, 9), R.choice([None] + list(range(n)))] for _ in range(n)])(R.randint(0, 7))', ex: ['run([[3, 1], [2, 2], [6, 1]]) == [[3, 1], [2, 2], [6, 1]]', 'run([[8, None]]) == [[8, None]]'] }),

  h('Practice: circular lists', 'Practice: circular lists'),
  fn({ en: 'Write `count_circle(head)`: return the number of nodes in a non-empty circular list.', hi: '`count_circle(head)` likho: non-empty circular list ke nodes ki ginti return karo.', sig: 'run(values)', one: true,
    ...circ(c`def count_circle(head):
    pass`, c`def count_circle(head):
    count, node = 1, head.next
    while node is not head:
        count += 1
        node = node.next
    return count`, c`def run(values):
    return count_circle(build_circle(values))`), gen: 'rand_list(R, R.randint(1, 10))', ex: ['run([4, 4, 4]) == 3', 'run([1]) == 1'] }),
  fn({ en: 'Write `is_circular(head)`: return `True` if following `next` from head comes back to head, and `False` if it reaches `None`. (An empty list is not circular.)', hi: '`is_circular(head)` likho: agar head se `next` chalte hue wapas head aaye to `True`, `None` aaye to `False`. (Khaali list circular nahi.)', sig: 'run(values, circular)',
    ...circ(c`def is_circular(head):
    pass`, c`def is_circular(head):
    if head is None:
        return False
    node = head.next
    while node is not None and node is not head:
        node = node.next
    return node is head`, c`def run(values, circular):
    head = build_circle(values)
    if head and not circular:                 # cut the link from the last node
        node = head
        while node.next is not head:
            node = node.next
        node.next = None
    return is_circular(head)`), gen: '(rand_list(R, nmax=6), R.random() < 0.5)', ex: ['run([1, 2, 3], True) is True', 'run([1, 2, 3], False) is False', 'run([], True) is False'] }),
  fn({ en: 'Write `insert_into_circle(head, x)`: head is some node of a circular list sorted in non-decreasing order (head is not necessarily the smallest). Insert x so the circle stays sorted and return head (or the new single node, linked to itself, if head is None). Watch for the "wrap" point where the largest value links to the smallest.', hi: '`insert_into_circle(head, x)` likho: head non-decreasing sorted circular list ka koi node hai (zaroori nahi ki sabse chhota). x aise daalo ki circle sorted rahe aur head return karo (head None ho to naya akela node, khud se juda). "Wrap" point ka dhyaan rakho jahan sabse badi value sabse chhoti se judti hai.', sig: 'run(values, start, x)',
    ...circ(c`def insert_into_circle(head, x):
    pass`, c`def insert_into_circle(head, x):
    node = ListNode(x)
    if head is None:
        node.next = node
        return node
    cur = head
    while True:
        a, b = cur.val, cur.next.val
        if a <= x <= b:                      # a normal gap
            break
        if a > b and (x >= a or x <= b):     # the wrap from largest to smallest
            break
        cur = cur.next
        if cur is head:                      # all values equal: anywhere works
            break
    node.next = cur.next
    cur.next = node
    return head`, c`def run(values, start, x):
    head = build_circle(values)
    for _ in range(start):
        head = head.next
    vals = circle_values(insert_into_circle(head, x))
    if isinstance(vals, str):
        return vals
    drops = sum(vals[i] > vals[(i + 1) % len(vals)] for i in range(len(vals)))
    return sorted(vals) if drops <= 1 else "the circle is not sorted: " + str(vals)`), gen: '(lambda a: (a, R.randint(0, max(0, len(a) - 1)), R.randint(0, 10)))(sorted(rand_list(R, lo=1, hi=9, nmax=6)))', ex: ['run([1, 3, 4], 1, 2) == [1, 2, 3, 4]', 'run([], 0, 1) == [1]', 'run([3, 3, 3], 2, 0) == [0, 3, 3, 3]'] }),
  fn({ en: 'Write `split_circle(head)`: split a circular list with at least 2 nodes into two circular lists, the first with ceil(n/2) nodes. Return the two heads as a tuple. (Fast/slow pointers find the split point.)', hi: '`split_circle(head)` likho: kam se kam 2 nodes wali circular list ko do circular lists mein todo, pehli mein ceil(n/2) nodes. Dono heads tuple mein return karo. (Fast/slow pointers todne ki jagah dhoondhte hain.)', sig: 'run(values)', one: true,
    ...circ(c`def split_circle(head):
    pass`, c`def split_circle(head):
    slow = fast = head
    while fast.next is not head and fast.next.next is not head:
        slow, fast = slow.next, fast.next.next
    if fast.next.next is head:
        fast = fast.next                     # even count: fast on the last node
    second = slow.next
    fast.next = second                       # close the second circle
    slow.next = head                         # close the first circle
    return head, second`, c`def run(values):
    a, b = split_circle(build_circle(values))
    return [circle_values(a), circle_values(b)]`), gen: 'rand_list(R, R.randint(2, 10))', ex: ['run([1, 2, 3, 4, 5]) == [[1, 2, 3], [4, 5]]', 'run([1, 2, 3, 4]) == [[1, 2], [3, 4]]', 'run([7, 8]) == [[7], [8]]'] }),
  fn({ en: 'Friends 1..n sit in a circle. Starting at friend 1, count k friends clockwise (including the start); the last one counted leaves, and counting restarts at the next friend. Return the winner. Simulate with a circular list or use the Josephus recurrence.', hi: 'Dost 1..n gol ghere mein baithe hain. Dost 1 se shuru karke k dost clockwise gino (shuruaati samet); aakhri gina gaya nikalta hai, aur ginti agle dost se dobara shuru hoti hai. Winner return karo. Circular list se simulate karo ya Josephus recurrence use karo.', sig: 'find_the_winner(n, k)',
    sol: c`def find_the_winner(n, k):
    winner = 0                       # 0-based answer for a circle of 1
    for size in range(2, n + 1):
        winner = (winner + k) % size
    return winner + 1`, ref: c`def find_the_winner(n, k):
    people = list(range(1, n + 1))
    i = 0
    while len(people) > 1:
        i = (i + k - 1) % len(people)
        people.pop(i)
    return people[0]`, gen: '(R.randint(1, 15), R.randint(1, 15))', ex: ['find_the_winner(11, 15) == 10', 'find_the_winner(11, 12) == 11'] }),

  h('Design problems', 'Design problems'),
  cls({ name: 'Deque', en: 'Build a **deque** on a doubly linked list with sentinels: `push_front(x)`, `push_back(x)`, `pop_front()`, `pop_back()` (return −1 when empty), `peek_front()`, `peek_back()` (−1 when empty), `size()` and `to_list()`. Do not use `collections.deque` or a Python list for storage.', hi: 'Sentinels wali doubly linked list par **deque** banao: `push_front(x)`, `push_back(x)`, `pop_front()`, `pop_back()` (khaali ho to −1), `peek_front()`, `peek_back()` (khaali ho to −1), `size()` aur `to_list()`. Storage ke liye `collections.deque` ya Python list mat use karo.', forbid: ['deque', 'collections'],
    starter: c`class Deque:
    def __init__(self):
        pass

    def push_front(self, x):
        pass

    def push_back(self, x):
        pass

    def pop_front(self):
        pass

    def pop_back(self):
        pass

    def peek_front(self):
        pass

    def peek_back(self):
        pass

    def size(self):
        pass

    def to_list(self):
        pass
`,
    sol: c`class _Node:
    def __init__(self, val=None):
        self.val, self.prev, self.next = val, None, None


class Deque:
    def __init__(self):
        self.head, self.tail = _Node(), _Node()
        self.head.next, self.tail.prev = self.tail, self.head
        self.n = 0

    def _insert_after(self, node, x):
        new = _Node(x)
        new.prev, new.next = node, node.next
        node.next.prev = new
        node.next = new
        self.n += 1

    def _unlink(self, node):
        if node is self.head or node is self.tail:
            return -1                             # empty deque
        node.prev.next, node.next.prev = node.next, node.prev
        self.n -= 1
        return node.val

    def push_front(self, x):
        self._insert_after(self.head, x)

    def push_back(self, x):
        self._insert_after(self.tail.prev, x)

    def pop_front(self):
        return self._unlink(self.head.next)

    def pop_back(self):
        return self._unlink(self.tail.prev)

    def peek_front(self):
        return self.head.next.val if self.n else -1

    def peek_back(self):
        return self.tail.prev.val if self.n else -1

    def size(self):
        return self.n

    def to_list(self):
        out, node = [], self.head.next
        while node is not self.tail:
            out.append(node.val)
            node = node.next
        return out`,
    ops: '[[(), ("push_back", 1), ("push_front", 0), ("push_back", 2), ("to_list",), ("pop_front",), ("pop_back",), ("size",), ("pop_back",), ("pop_back",), ("peek_front",)]]',
    gen: '[()] + [R.choice([("push_front", R.randint(0, 9)), ("push_back", R.randint(0, 9)), ("pop_front",), ("pop_back",), ("peek_front",), ("peek_back",), ("size",), ("to_list",)]) for _ in range(R.randint(1, 16))]' }),
  cls({ name: 'LRUCache', en: 'Implement an **LRU cache**: `LRUCache(capacity)`, `get(key)` (value or −1; marks the key as recently used) and `put(key, value)` (insert or update; when over capacity, evict the least recently used key). Both in O(1) with a dict and a doubly linked list. Do not use `OrderedDict`.', hi: '**LRU cache** banao: `LRUCache(capacity)`, `get(key)` (value ya −1; key ko haal hi mein use hua maanta hai) aur `put(key, value)` (insert ya update; capacity se zyada ho to sabse purana use hua key nikaalo). Dono O(1) mein dict aur doubly linked list se. `OrderedDict` mat use karo.', forbid: ['OrderedDict'],
    starter: c`class LRUCache:
    def __init__(self, capacity):
        pass

    def get(self, key):
        pass

    def put(self, key, value):
        pass
`,
    sol: c`class _Node:
    def __init__(self, key=None, val=None):
        self.key, self.val, self.prev, self.next = key, val, None, None


class LRUCache:
    def __init__(self, capacity):
        self.cap, self.map = capacity, {}
        self.head, self.tail = _Node(), _Node()
        self.head.next, self.tail.prev = self.tail, self.head

    def _remove(self, node):
        node.prev.next, node.next.prev = node.next, node.prev

    def _add_front(self, node):
        node.prev, node.next = self.head, self.head.next
        self.head.next.prev = node
        self.head.next = node

    def get(self, key):
        node = self.map.get(key)
        if node is None:
            return -1
        self._remove(node)
        self._add_front(node)
        return node.val

    def put(self, key, value):
        if key in self.map:
            self._remove(self.map.pop(key))
        node = _Node(key, value)
        self.map[key] = node
        self._add_front(node)
        if len(self.map) > self.cap:
            lru = self.tail.prev
            self._remove(lru)
            del self.map[lru.key]`,
    ops: '[[(1,), (\'get\', 5), (\'get\', 1), (\'get\', 5), (\'put\', 1, 59), (\'put\', 2, 64), (\'put\', 3, 67), (\'put\', 3, 70), (\'put\', 4, 89), (\'put\', 4, 68)]]',
    gen: '[(R.randint(1, 3),)] + [R.choice([("get", R.randint(1, 5)), ("put", R.randint(1, 5), R.randint(0, 99))]) for _ in range(R.randint(1, 20))]' }),
  cls({ name: 'BrowserHistory', en: 'Implement browser history: `BrowserHistory(homepage)`, `visit(url)` (clears all forward history), `back(steps)` and `forward(steps)` (move at most that many steps and return the current url). A doubly linked list of pages works naturally.', hi: 'Browser history banao: `BrowserHistory(homepage)`, `visit(url)` (saari forward history mita deta hai), `back(steps)` aur `forward(steps)` (zyada se zyada utne kadam chalo aur current url return karo). Pages ki doubly linked list swabhaavik roop se kaam karti hai.',
    starter: c`class BrowserHistory:
    def __init__(self, homepage):
        pass

    def visit(self, url):
        pass

    def back(self, steps):
        pass

    def forward(self, steps):
        pass
`,
    sol: c`class _Page:
    def __init__(self, url, prev=None):
        self.url, self.prev, self.next = url, prev, None


class BrowserHistory:
    def __init__(self, homepage):
        self.cur = _Page(homepage)

    def visit(self, url):
        page = _Page(url, self.cur)
        self.cur.next = page                   # drops the old forward pages
        self.cur = page

    def back(self, steps):
        while steps and self.cur.prev:
            self.cur, steps = self.cur.prev, steps - 1
        return self.cur.url

    def forward(self, steps):
        while steps and self.cur.next:
            self.cur, steps = self.cur.next, steps - 1
        return self.cur.url`,
    ops: '[[(\'home\',), (\'back\', 3), (\'back\', 2), (\'forward\', 3), (\'visit\', \'a\'), (\'forward\', 2), (\'back\', 3), (\'visit\', \'a\'), (\'forward\', 3), (\'back\', 2), (\'visit\', \'e\')]]',
    gen: '[("home",)] + [R.choice([("visit", R.choice("abcdef")), ("back", R.randint(1, 3)), ("forward", R.randint(1, 3))]) for _ in range(R.randint(1, 14))]' }),
  cls({ name: 'TextEditor', en: 'Build a text editor with a cursor: `addText(text)` inserts at the cursor (the cursor ends after it), `deleteText(k)` deletes up to k characters left of the cursor and returns how many were deleted, `cursorLeft(k)` / `cursorRight(k)` move up to k steps and return the last min(10, n) characters to the left of the cursor. A doubly linked list of characters (or two stacks) gives O(k) per call.', hi: 'Cursor wala text editor banao: `addText(text)` cursor par daalta hai (cursor uske baad aata hai), `deleteText(k)` cursor ke left ke zyada se zyada k characters hatata hai aur kitne hate wo return karta hai, `cursorLeft(k)` / `cursorRight(k)` zyada se zyada k kadam chalte hain aur cursor ke left ke aakhri min(10, n) characters return karte hain. Characters ki doubly linked list (ya do stacks) har call O(k) deti hai.',
    starter: c`class TextEditor:
    def __init__(self):
        pass

    def addText(self, text):
        pass

    def deleteText(self, k):
        pass

    def cursorLeft(self, k):
        pass

    def cursorRight(self, k):
        pass
`,
    sol: c`class TextEditor:
    # two stacks: left holds characters before the cursor, right holds those after it (reversed)
    def __init__(self):
        self.left, self.right = [], []

    def addText(self, text):
        self.left.extend(text)

    def deleteText(self, k):
        k = min(k, len(self.left))
        del self.left[len(self.left) - k:]
        return k

    def _view(self):
        return "".join(self.left[-10:])

    def cursorLeft(self, k):
        for _ in range(min(k, len(self.left))):
            self.right.append(self.left.pop())
        return self._view()

    def cursorRight(self, k):
        for _ in range(min(k, len(self.right))):
            self.left.append(self.right.pop())
        return self._view()`,
    ops: '[[(), (\'cursorLeft\', 2), (\'cursorLeft\', 2), (\'deleteText\', 6), (\'addText\', \'czxc\'), (\'deleteText\', 6), (\'cursorLeft\', 6), (\'cursorRight\', 2), (\'cursorRight\', 4)]]',
    gen: '[()] + [R.choice([("addText", rand_str(R, R.randint(1, 5), "abcxyz")), ("deleteText", R.randint(1, 6)), ("cursorLeft", R.randint(1, 8)), ("cursorRight", R.randint(1, 8))]) for _ in range(R.randint(1, 12))]' }),
  cls({ name: 'LFUCache', en: 'Implement an **LFU cache**: `get(key)` (value or −1) and `put(key, value)`. When full, evict the key used the **fewest** times; among ties, the least recently used. A `get` or `put` on a key counts as a use. Keep a dict key → (value, count), a dict count → ordered keys (doubly linked list or OrderedDict), and the current minimum count, for O(1) operations.', hi: '**LFU cache** banao: `get(key)` (value ya −1) aur `put(key, value)`. Bhar jaane par **sabse kam** baar use hua key nikaalo; barabari mein sabse purana use hua. Key par `get` ya `put` ek use ginta hai. Dict key → (value, count), dict count → ordered keys (doubly linked list ya OrderedDict), aur current minimum count rakho, O(1) operations ke liye.',
    starter: c`class LFUCache:
    def __init__(self, capacity):
        pass

    def get(self, key):
        pass

    def put(self, key, value):
        pass
`,
    sol: c`from collections import defaultdict, OrderedDict


class LFUCache:
    def __init__(self, capacity):
        self.cap = capacity
        self.val, self.count = {}, {}
        self.groups = defaultdict(OrderedDict)    # count -> keys in recency order
        self.min_count = 0

    def _touch(self, key):
        c = self.count[key]
        del self.groups[c][key]
        if not self.groups[c] and self.min_count == c:
            self.min_count = c + 1
        self.count[key] = c + 1
        self.groups[c + 1][key] = None

    def get(self, key):
        if key not in self.val:
            return -1
        self._touch(key)
        return self.val[key]

    def put(self, key, value):
        if self.cap == 0:
            return
        if key in self.val:
            self.val[key] = value
            self._touch(key)
            return
        if len(self.val) == self.cap:
            old, _ = self.groups[self.min_count].popitem(last=False)
            del self.val[old], self.count[old]
        self.val[key], self.count[key] = value, 1
        self.groups[1][key] = None
        self.min_count = 1`,
    ops: '[[(2,), (\'put\', 5, 84), (\'get\', 4), (\'get\', 3), (\'put\', 3, 70), (\'get\', 1), (\'get\', 5), (\'put\', 1, 26), (\'get\', 2), (\'get\', 4), (\'put\', 4, 35)]]',
    gen: '[(R.randint(1, 3),)] + [R.choice([("get", R.randint(1, 5)), ("put", R.randint(1, 5), R.randint(0, 99))]) for _ in range(R.randint(1, 20))]' }),
);
