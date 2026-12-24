// DSA › Linked lists › 1. Singly linked lists: nodes, traversal, insert, delete. Original lesson written for CodeSeekho.
import { c, p, h, tip, warn, ex, show, quiz, mcq, out, fn, cls, lesson } from '../kit.js';

const NODE = c`class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next
`;

export default lesson('linked-lists', 'Linked lists: nodes, traversal, insert and delete', 'Linked lists: nodes, traversal, insert aur delete',
  p(`A **linked list** stores items in separate **nodes**. Each node holds a value and a reference (\`next\`) to the following node; the last node's \`next\` is \`None\`. The list is known only through its first node, the **head**.

Compare with a Python list (a dynamic array):

| Operation | Array (Python list) | Singly linked list |
|---|---|---|
| read item i | O(1) | O(i): walk from the head |
| insert/delete at the front | O(n): shift everything | **O(1)** |
| insert/delete after a known node | O(n) | **O(1)** |
| append at the end | O(1) amortised | O(n), or O(1) if you keep a tail pointer |
| memory | compact, cache-friendly | one extra reference per node, scattered |

So linked lists win when you **splice** things in and out at known positions and never need random access. That's why they appear inside other structures: the bucket chains of a hash table, adjacency lists of graphs, the free-block list of a memory allocator, LRU caches (a doubly linked list plus a dict), undo histories and music playlists. Python's \`collections.deque\` is a doubly linked list of fixed-size blocks.

In interviews linked lists test **pointer discipline**: never lose the rest of the list, handle \`None\` (empty list, one node, the last node), and update links in the right order. This section uses the usual interview class, the \`ListNode(val, next)\` class shown below; the tests build lists for you from Python lists like [1, 2, 3].`,
    `**Linked list** items ko alag-alag **nodes** mein rakhti hai. Har node ek value aur agle node ka reference (\`next\`) rakhta hai; aakhri node ka \`next\` \`None\` hai. List sirf apne pehle node, **head**, se pehchaani jaati hai.

Python list (dynamic array) se tulna:

| Operation | Array (Python list) | Singly linked list |
|---|---|---|
| item i padhna | O(1) | O(i): head se chalo |
| aage insert/delete | O(n): sab khiskaao | **O(1)** |
| jaane-maane node ke baad insert/delete | O(n) | **O(1)** |
| aakhir mein append | O(1) amortised | O(n), ya tail pointer rakho to O(1) |
| memory | compact, cache-friendly | har node par ek extra reference, bikhri hui |

To linked lists tab jeetti hain jab tum jaani-pehchaani jagahon par cheezein **jodte-nikaalte** ho aur random access nahi chahiye. Isiliye ye doosre structures ke andar dikhti hain: hash table ki bucket chains, graphs ki adjacency lists, memory allocator ki free-block list, LRU caches (doubly linked list plus dict), undo histories aur music playlists. Python ka \`collections.deque\` fixed-size blocks ki doubly linked list hai.

Interviews mein linked lists **pointer discipline** test karti hain: baaki list kabhi mat khona, \`None\` sambhaalo (khaali list, ek node, aakhri node), aur links sahi kram mein badlo. Is section mein interviews wala \`ListNode(val, next)\` class use hota hai (neeche); tests tumhare liye [1, 2, 3] jaisi Python lists se lists banate hain.`),

  h('Building and walking a list', 'List banana aur us par chalna'),
  ex('Nodes, build and traverse', 'Nodes, build aur traverse', c`class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next

def build(values):
    head = None
    for v in reversed(values):        # build from the back: each new node points to the old head
        head = ListNode(v, head)
    return head

def to_list(head):
    out = []
    node = head
    while node is not None:           # the standard traversal loop
        out.append(node.val)
        node = node.next
    return out

head = build([3, 1, 4])
print(head.val, head.next.val, head.next.next.val, head.next.next.next)
print(to_list(head), to_list(None))`,
    `- \`build\` goes through the values backwards, so each new node can point at the list built so far. The result's head is the first value.
- \`to_list\` is the pattern you will write a hundred times: start at the head, do something with \`node\`, move with \`node = node.next\`, stop at \`None\`.
- An empty list is just \`None\`. Every function must handle that case.`,
    `- \`build\` values ko ulta chalta hai, taaki har naya node ab tak bani list ki taraf point kar sake. Nateeje ka head pehli value hai.
- \`to_list\` wo pattern hai jo tum sau baar likhoge: head se shuru, \`node\` ke saath kuch karo, \`node = node.next\` se aage badho, \`None\` par ruko.
- Khaali list bas \`None\` hai. Har function ko ye case sambhaalna hai.`),
  ex('Insert and delete with a dummy head', 'Dummy head ke saath insert aur delete', c`class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next

def build(values):
    head = None
    for v in reversed(values):
        head = ListNode(v, head)
    return head

def to_list(head):
    out = []
    while head:
        out.append(head.val)
        head = head.next
    return out

def insert_at(head, i, x):
    dummy = ListNode(0, head)          # a fake node before the head
    prev = dummy
    for _ in range(i):                 # stop at the node BEFORE position i
        prev = prev.next
    prev.next = ListNode(x, prev.next) # new node points to the old node at i
    return dummy.next

def remove_value(head, x):
    dummy = ListNode(0, head)
    prev = dummy
    while prev.next:
        if prev.next.val == x:
            prev.next = prev.next.next # skip the node: it is now unreachable
        else:
            prev = prev.next
    return dummy.next

h = build([1, 2, 3])
h = insert_at(h, 0, 9)
h = insert_at(h, 4, 7)
print(to_list(h))
print(to_list(remove_value(build([2, 1, 2, 2, 3]), 2)))`,
    `- A **dummy** (sentinel) node before the head means "insert at 0" and "delete the head" are no longer special cases: there is always a \`prev\`.
- To insert, create the new node pointing to \`prev.next\` **first**, then link \`prev\` to it. In the other order you'd lose the rest of the list.
- To delete, link \`prev\` past the node. Only move \`prev\` forward when you did not delete, so runs like 2, 2 are all removed.
- Return \`dummy.next\`: the head may have changed.`,
    `- Head se pehle ek **dummy** (sentinel) node ka matlab "0 par insert" aur "head delete" ab special case nahi: hamesha ek \`prev\` hota hai.
- Insert ke liye naya node **pehle** \`prev.next\` ki taraf point karao, phir \`prev\` ko usse jodo. Ulte kram mein baaki list kho jaati.
- Delete ke liye \`prev\` ko node ke aage jodo. \`prev\` sirf tab aage badhao jab delete na kiya ho, taaki 2, 2 jaise runs saare hat jaayen.
- \`dummy.next\` return karo: head badal sakta hai.`),
  ex('Reverse a list: three pointers', 'List ulto: teen pointers', c`class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next

def build(values):
    head = None
    for v in reversed(values):
        head = ListNode(v, head)
    return head

def to_list(head):
    out = []
    while head:
        out.append(head.val)
        head = head.next
    return out

def reverse(head):
    prev, cur = None, head
    while cur:
        nxt = cur.next      # 1. remember the rest
        cur.next = prev     # 2. turn this arrow around
        prev = cur          # 3. step both pointers forward
        cur = nxt
    return prev             # the old tail is the new head

def reverse_rec(head):
    if head is None or head.next is None:
        return head
    new_head = reverse_rec(head.next)   # reverse the rest
    head.next.next = head               # the node after head now points back
    head.next = None
    return new_head

print(to_list(reverse(build([1, 2, 3, 4]))), to_list(reverse_rec(build([5, 6, 7]))))`,
    `- Iterative: at every step one arrow is turned around. \`nxt\` must be saved before \`cur.next\` is overwritten. O(n) time, O(1) space.
- Recursive: trust the call to reverse everything after head; then head's old successor (now the tail of the reversed part) must point back to head. O(n) stack space, so deep lists hit Python's recursion limit.`,
    `- Iterative: har kadam par ek arrow ulta hota hai. \`cur.next\` overwrite hone se pehle \`nxt\` save karna zaroori hai. O(n) time, O(1) space.
- Recursive: bharosa karo ki call head ke baad sab ulta kar degi; phir head ka purana agla node (ab ulte hisse ki tail) head ki taraf point kare. O(n) stack space, isliye gehri lists Python ki recursion limit chhoo leti hain.`),
  tip(`Draw boxes and arrows on paper for 3 nodes before coding any pointer change. Most linked-list bugs are an arrow updated in the wrong order.`,
    `Koi bhi pointer badalne se pehle kaagaz par 3 nodes ke boxes aur arrows banao. Zyaadatar linked-list bugs galat kram mein badla gaya arrow hote hain.`),
  warn(`\`while node.next:\` crashes with AttributeError when \`node\` itself is \`None\` (an empty list). Check \`head is None\` first or use a dummy node.`,
    `\`while node.next:\` AttributeError deta hai jab \`node\` khud \`None\` ho (khaali list). Pehle \`head is None\` jaancho ya dummy node use karo.`),

  quiz(
    mcq('Cost of reading the i-th item of a singly linked list?', 'Singly linked list ka i-va item padhne ki keemat?', ['O(i)', 'O(1)', 'O(log i)'], 0, 'You must walk i links from the head.', 'Head se i links chalne padte hain.'),
    mcq('Cost of inserting at the front?', 'Aage insert karne ki keemat?', ['O(1)', 'O(n)', 'O(log n)'], 0, 'New node points to the old head.', 'Naya node purane head ki taraf point karta hai.'),
    mcq('Why use a dummy node before the head?', 'Head se pehle dummy node kyun?', [['So the head needs no special case', 'Taaki head ka special case na ho'], ['To save memory', 'Memory bachane'], ['To make the list circular', 'List circular banane']], 0, 'There is always a previous node.', 'Hamesha ek pichhla node hota hai.'),
    mcq('Reversing a list iteratively needs extra space…', 'List ko iteratively ulatne mein extra space…', ['O(1)', 'O(n)', 'O(log n)'], 0, 'Three pointers only.', 'Sirf teen pointers.'),
    out('class N:\n    def __init__(s, v, n=None):\n        s.val, s.next = v, n\nhead = N(1, N(2, N(3)))\nhead.next = head.next.next\nprint(head.val, head.next.val, head.next.next)', '1 3 None', 'Node 2 was skipped.', 'Node 2 skip ho gaya.'),
    out('class N:\n    def __init__(s, v, n=None):\n        s.val, s.next = v, n\nhead = None\nfor v in [1, 2, 3]:\n    head = N(v, head)\nprint(head.val)', '3', 'Inserting at the front reverses the order.', 'Aage insert karne se kram ulat jaata hai.'),
  ),

  h('Practice: walking the list', 'Practice: list par chalna'),
  fn({ en: 'Return the number of nodes in the list.', hi: 'List mein nodes ki ginti return karo.', sig: 'length(head)', one: true, io: 'L',
    sol: c`def length(head):
    count = 0
    while head:
        count += 1
        head = head.next
    return count`, gen: 'rand_list(R)', ex: ['length([1, 2, 3]) == 3', 'length([]) == 0'] }),
  fn({ en: 'Return the values of the list as a Python list (in order).', hi: 'List ki values Python list mein (kram se) return karo.', sig: 'to_python_list(head)', one: true, io: 'L',
    sol: c`def to_python_list(head):
    out = []
    while head:
        out.append(head.val)
        head = head.next
    return out`, gen: 'rand_list(R)', ex: ['to_python_list([4, 5]) == [4, 5]'] }),
  fn({ en: 'Build a linked list from a Python list and return its head (None for an empty list).', hi: 'Python list se linked list banao aur uska head return karo (khaali list ke liye None).', sig: 'from_values(values)', one: true, out: 'L',
    sol: c`def from_values(values):
    dummy = ListNode()
    tail = dummy
    for v in values:
        tail.next = ListNode(v)
        tail = tail.next
    return dummy.next`, gen: 'rand_list(R)', ex: ['from_values([1, 2, 3]) == [1, 2, 3]', 'from_values([]) == []'] }),
  fn({ en: 'Return `True` if x appears in the list.', hi: 'Agar x list mein hai to `True`.', sig: 'contains(head, x)', io: 'L',
    sol: c`def contains(head, x):
    while head:
        if head.val == x:
            return True
        head = head.next
    return False`, gen: '(rand_list(R, lo=0, hi=5), R.randint(0, 6))', ex: ['contains([1, 2, 3], 2) is True', 'contains([], 1) is False'] }),
  fn({ en: 'Return the 0-based index of the first node with value x, or −1.', hi: 'Value x wale pehle node ka 0-based index, ya −1.', sig: 'index_of(head, x)', io: 'L',
    sol: c`def index_of(head, x):
    i = 0
    while head:
        if head.val == x:
            return i
        head, i = head.next, i + 1
    return -1`, gen: '(rand_list(R, lo=0, hi=5), R.randint(0, 6))', ex: ['index_of([5, 3, 3], 3) == 1', 'index_of([5], 9) == -1'] }),
  fn({ en: 'Return the value at 0-based position k, or `None` if the list is too short.', hi: '0-based position k ki value, ya list chhoti ho to `None`.', sig: 'get_kth(head, k)', io: 'L',
    sol: c`def get_kth(head, k):
    while head and k > 0:
        head, k = head.next, k - 1
    return head.val if head else None`, gen: '(rand_list(R), R.randint(0, 11))', ex: ['get_kth([7, 8, 9], 2) == 9', 'get_kth([7, 8, 9], 3) is None'] }),
  fn({ en: 'Return the sum of all values (0 for an empty list).', hi: 'Saari values ka jod (khaali list ke liye 0).', sig: 'sum_list(head)', one: true, io: 'L',
    sol: c`def sum_list(head):
    total = 0
    while head:
        total += head.val
        head = head.next
    return total`, gen: 'rand_list(R)', ex: ['sum_list([1, 2, 3]) == 6'] }),
  fn({ en: 'Return the largest value in a non-empty list.', hi: 'Non-empty list ki sabse badi value.', sig: 'max_value(head)', one: true, io: 'L', forbid: ['max'],
    sol: c`def max_value(head):
    best = head.val
    while head:
        if head.val > best:
            best = head.val
        head = head.next
    return best`, gen: 'rand_list(R, R.randint(1, 10))', ex: ['max_value([3, 9, 2]) == 9', 'max_value([-5]) == -5'] }),
  fn({ en: 'Return how many nodes have value x.', hi: 'Kitne nodes ki value x hai.', sig: 'count_value(head, x)', io: 'L',
    sol: c`def count_value(head, x):
    count = 0
    while head:
        count += head.val == x
        head = head.next
    return count`, gen: '(rand_list(R, lo=0, hi=3), R.randint(0, 3))', ex: ['count_value([1, 2, 1, 1], 1) == 3'] }),
  fn({ en: 'Return `True` if the values are in non-decreasing order.', hi: 'Agar values non-decreasing kram mein hain to `True`.', sig: 'is_sorted_list(head)', one: true, io: 'L',
    sol: c`def is_sorted_list(head):
    while head and head.next:
        if head.val > head.next.val:
            return False
        head = head.next
    return True`, gen: 'R.choice([rand_list(R, lo=0, hi=5), sorted(rand_list(R, lo=0, hi=5))])', ex: ['is_sorted_list([1, 2, 2, 5]) is True', 'is_sorted_list([2, 1]) is False', 'is_sorted_list([]) is True'] }),
  fn({ en: 'Return a string like "1 -> 2 -> 3 -> None" (just "None" for an empty list).', hi: '"1 -> 2 -> 3 -> None" jaisi string return karo (khaali list ke liye sirf "None").', sig: 'list_to_string(head)', one: true, io: 'L',
    sol: c`def list_to_string(head):
    parts = []
    while head:
        parts.append(str(head.val))
        head = head.next
    return " -> ".join(parts + ["None"])`, gen: 'rand_list(R, nmax=5)', ex: ['list_to_string([1, 2, 3]) == "1 -> 2 -> 3 -> None"', 'list_to_string([]) == "None"'] }),
  fn({ en: 'Return `True` if two lists have the same values in the same order.', hi: 'Agar do lists mein same values same kram mein hain to `True`.', sig: 'lists_equal(a, b)', io: 'LL',
    sol: c`def lists_equal(a, b):
    while a and b:
        if a.val != b.val:
            return False
        a, b = a.next, b.next
    return a is None and b is None`, gen: 'R.choice([(lambda x: (x, x[:]))(rand_list(R, lo=0, hi=3, nmax=5)), (rand_list(R, lo=0, hi=3, nmax=5), rand_list(R, lo=0, hi=3, nmax=5))])', ex: ['lists_equal([1, 2], [1, 2]) is True', 'lists_equal([1, 2], [1, 2, 3]) is False'] }),
  fn({ en: 'The list holds the bits of a binary number, most significant first. Return its value.', hi: 'List ek binary number ke bits rakhti hai, sabse significant pehle. Uski value return karo.', sig: 'get_decimal_value(head)', one: true, io: 'L', forbid: ['int'],
    sol: c`def get_decimal_value(head):
    value = 0
    while head:
        value = value * 2 + head.val     # shift left, add the new bit
        head = head.next
    return value`, gen: '[1] + [R.randint(0, 1) for _ in range(R.randint(0, 12))]', ex: ['get_decimal_value([1, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 1, 1]) == 4131', 'get_decimal_value([1, 0, 0, 1, 0, 0, 1, 1]) == 147'] }),

  h('Practice: inserting and deleting', 'Practice: insert aur delete'),
  fn({ en: 'Insert x at the front and return the new head.', hi: 'x ko aage insert karo aur naya head return karo.', sig: 'insert_head(head, x)', io: 'L', out: 'L',
    sol: c`def insert_head(head, x):
    return ListNode(x, head)`, gen: '(rand_list(R, nmax=5), R.randint(0, 9))', ex: ['insert_head([2, 3], 1) == [1, 2, 3]', 'insert_head([], 5) == [5]'] }),
  fn({ en: 'Append x at the end and return the head.', hi: 'x ko aakhir mein jodo aur head return karo.', sig: 'insert_tail(head, x)', io: 'L', out: 'L',
    sol: c`def insert_tail(head, x):
    node = ListNode(x)
    if head is None:
        return node
    cur = head
    while cur.next:
        cur = cur.next
    cur.next = node
    return head`, gen: '(rand_list(R, nmax=5), R.randint(0, 9))', ex: ['insert_tail([1, 2], 3) == [1, 2, 3]', 'insert_tail([], 4) == [4]'] }),
  fn({ en: 'Insert x so that it ends up at 0-based position i (0 ≤ i ≤ length). Return the head.', hi: 'x aise insert karo ki wo 0-based position i par aaye (0 ≤ i ≤ length). Head return karo.', sig: 'insert_at(head, i, x)', io: 'L', out: 'L',
    sol: c`def insert_at(head, i, x):
    dummy = ListNode(0, head)
    prev = dummy
    for _ in range(i):
        prev = prev.next
    prev.next = ListNode(x, prev.next)
    return dummy.next`, gen: '(lambda a: (a, R.randint(0, len(a)), R.randint(10, 20)))(rand_list(R, nmax=6))', ex: ['insert_at([1, 2, 3], 1, 9) == [1, 9, 2, 3]', 'insert_at([1], 1, 5) == [1, 5]', 'insert_at([], 0, 7) == [7]'] }),
  fn({ en: 'Insert x into a list sorted in non-decreasing order so it stays sorted. Return the head.', hi: 'Non-decreasing sorted list mein x aise daalo ki wo sorted rahe. Head return karo.', sig: 'insert_sorted(head, x)', io: 'L', out: 'L',
    sol: c`def insert_sorted(head, x):
    dummy = ListNode(0, head)
    prev = dummy
    while prev.next and prev.next.val < x:
        prev = prev.next
    prev.next = ListNode(x, prev.next)
    return dummy.next`, gen: '(sorted(rand_list(R, lo=0, hi=9, nmax=6)), R.randint(0, 10))', ex: ['insert_sorted([1, 3, 5], 4) == [1, 3, 4, 5]', 'insert_sorted([2], 1) == [1, 2]'] }),
  fn({ en: 'Delete the first node and return the new head (None stays None).', hi: 'Pehla node delete karo aur naya head return karo (None, None hi rahe).', sig: 'delete_head(head)', one: true, io: 'L', out: 'L',
    sol: c`def delete_head(head):
    return head.next if head else None`, gen: 'rand_list(R, nmax=5)', ex: ['delete_head([1, 2, 3]) == [2, 3]', 'delete_head([]) == []'] }),
  fn({ en: 'Delete the last node and return the head.', hi: 'Aakhri node delete karo aur head return karo.', sig: 'delete_tail(head)', one: true, io: 'L', out: 'L',
    sol: c`def delete_tail(head):
    if head is None or head.next is None:
        return None
    cur = head
    while cur.next.next:          # stop at the second-to-last node
        cur = cur.next
    cur.next = None
    return head`, gen: 'rand_list(R, nmax=5)', ex: ['delete_tail([1, 2, 3]) == [1, 2]', 'delete_tail([1]) == []', 'delete_tail([]) == []'] }),
  fn({ en: 'Delete the node at 0-based position i (0 ≤ i < length) and return the head.', hi: '0-based position i (0 ≤ i < length) wala node delete karo aur head return karo.', sig: 'delete_at(head, i)', io: 'L', out: 'L',
    sol: c`def delete_at(head, i):
    dummy = ListNode(0, head)
    prev = dummy
    for _ in range(i):
        prev = prev.next
    prev.next = prev.next.next
    return dummy.next`, gen: '(lambda a: (a, R.randrange(len(a))))(rand_list(R, R.randint(1, 6)))', ex: ['delete_at([1, 2, 3], 1) == [1, 3]', 'delete_at([1, 2, 3], 0) == [2, 3]'] }),
  fn({ en: 'Delete only the **first** node with value x (if any) and return the head.', hi: 'Value x wala sirf **pehla** node (agar ho) delete karo aur head return karo.', sig: 'delete_first(head, x)', io: 'L', out: 'L',
    sol: c`def delete_first(head, x):
    dummy = ListNode(0, head)
    prev = dummy
    while prev.next:
        if prev.next.val == x:
            prev.next = prev.next.next
            break
        prev = prev.next
    return dummy.next`, gen: '(rand_list(R, lo=0, hi=3, nmax=6), R.randint(0, 3))', ex: ['delete_first([1, 2, 1], 1) == [2, 1]', 'delete_first([1, 2], 5) == [1, 2]'] }),
  fn({ en: 'Remove **all** nodes with value `val` and return the new head.', hi: 'Value `val` wale **saare** nodes hatao aur naya head return karo.', sig: 'remove_elements(head, val)', io: 'L', out: 'L',
    sol: c`def remove_elements(head, val):
    dummy = ListNode(0, head)
    prev = dummy
    while prev.next:
        if prev.next.val == val:
            prev.next = prev.next.next
        else:
            prev = prev.next
    return dummy.next`, gen: '(rand_list(R, lo=0, hi=3), R.randint(0, 3))', ex: ['remove_elements([1, 1, 0, 1, 0, 2, 0, 2], 2) == [1, 1, 0, 1, 0, 0]', 'remove_elements([1, 0, 0, 0, 0, 1], 0) == [1, 1]'] }),
  fn({ en: 'The list is sorted. Delete duplicates so each value appears once; return the head.', hi: 'List sorted hai. Duplicates hatao taaki har value ek baar aaye; head return karo.', sig: 'delete_duplicates(head)', one: true, io: 'L', out: 'L',
    sol: c`def delete_duplicates(head):
    cur = head
    while cur and cur.next:
        if cur.next.val == cur.val:
            cur.next = cur.next.next      # stay on cur: there may be more copies
        else:
            cur = cur.next
    return head`, gen: 'sorted(rand_list(R, lo=0, hi=4))', ex: ['delete_duplicates([0, 0, 0, 1, 2, 3, 3, 3, 4, 4]) == [0, 1, 2, 3, 4]', 'delete_duplicates([0, 0, 1, 3, 3, 3]) == [0, 1, 3]'] }),
  fn({ en: 'You get **only** a node that is not the tail (no head). Delete it from the list: copy the next node\'s value into it and skip the next node. Return nothing. The test calls your function on the node at position k and checks the whole list.', hi: 'Tumhe **sirf** ek node milta hai jo tail nahi hai (head nahi). Use list se delete karo: agle node ki value isme copy karo aur agla node skip karo. Kuch return mat karo. Test position k wale node par tumhara function bulata hai aur poori list jaanchta hai.', sig: 'run(values, k)',
    starter: NODE + c`
def delete_node(node):
    pass


# test helper: builds the list, deletes the node at position k, returns the values
def run(values, k):
    head = None
    for v in reversed(values):
        head = ListNode(v, head)
    node = head
    for _ in range(k):
        node = node.next
    delete_node(node)
    out = []
    while head:
        out.append(head.val)
        head = head.next
    return out
`,
    sol: NODE + c`
def delete_node(node):
    node.val = node.next.val
    node.next = node.next.next


def run(values, k):
    head = None
    for v in reversed(values):
        head = ListNode(v, head)
    node = head
    for _ in range(k):
        node = node.next
    delete_node(node)
    out = []
    while head:
        out.append(head.val)
        head = head.next
    return out`, gen: '(lambda a: (a, R.randrange(len(a) - 1)))(R.sample(range(20), R.randint(2, 7)))', ex: ['run([6, 1, 9, 5, 4, 14, 19], 4) == [6, 1, 9, 5, 14, 19]', 'run([9, 5, 1, 19], 1) == [9, 1, 19]'] }),

  h('Practice: reversing and rebuilding', 'Practice: ulatna aur dobara banana'),
  fn({ en: 'Reverse the list **iteratively** in O(1) extra space and return the new head.', hi: 'List ko **iteratively** O(1) extra space mein ulto aur naya head return karo.', sig: 'reverse_list(head)', one: true, io: 'L', out: 'L',
    sol: c`def reverse_list(head):
    prev = None
    while head:
        head.next, prev, head = prev, head, head.next
    return prev`, gen: 'rand_list(R)', big: 'list(range(100000))', limit: 2, ex: ['reverse_list([8, 9, -19, -18, 15, 1]) == [1, 15, -18, -19, 9, 8]', 'reverse_list([-14, -5, -1]) == [-1, -5, -14]'] }),
  fn({ en: 'Reverse the list **recursively** (no loops) and return the new head.', hi: 'List ko **recursively** (bina loops) ulto aur naya head return karo.', sig: 'reverse_recursive(head)', one: true, io: 'L', out: 'L', forbid: ['while', 'for'],
    sol: c`def reverse_recursive(head):
    if head is None or head.next is None:
        return head
    new_head = reverse_recursive(head.next)
    head.next.next = head
    head.next = None
    return new_head`, gen: 'rand_list(R)', ex: ['reverse_recursive([1, 2, 3]) == [3, 2, 1]', 'reverse_recursive([1]) == [1]'] }),
  fn({ en: 'Return a **new** list with the same values (do not reuse the input nodes). The test only checks the values.', hi: 'Same values wali **nayi** list return karo (input nodes dobara use mat karo). Test sirf values jaanchta hai.', sig: 'copy_list(head)', one: true, io: 'L', out: 'L',
    sol: c`def copy_list(head):
    dummy = ListNode()
    tail = dummy
    while head:
        tail.next = ListNode(head.val)
        tail, head = tail.next, head.next
    return dummy.next`, gen: 'rand_list(R)', ex: ['copy_list([1, 2]) == [1, 2]'] }),
  fn({ en: 'Interleave two lists: a1, b1, a2, b2, …; when one runs out, append the rest of the other. Reuse the nodes and return the head.', hi: 'Do lists ko baari-baari jodo: a1, b1, a2, b2, …; ek khatam ho to doosri ka baaki jod do. Nodes dobara use karo aur head return karo.', sig: 'interleave(a, b)', io: 'LL', out: 'L',
    sol: c`def interleave(a, b):
    dummy = ListNode()
    tail = dummy
    while a and b:
        tail.next, a = a, a.next
        tail = tail.next
        tail.next, b = b, b.next
        tail = tail.next
    tail.next = a or b
    return dummy.next`, gen: '(rand_list(R, nmax=5), rand_list(R, nmax=5))', ex: ['interleave([1, 3, 5], [2, 4]) == [1, 2, 3, 4, 5]', 'interleave([], [7]) == [7]'] }),
  fn({ en: 'Between every pair of adjacent nodes insert a new node holding their GCD. Return the head.', hi: 'Har do padosi nodes ke beech unka GCD rakhne wala naya node daalo. Head return karo.', sig: 'insert_gcds(head)', one: true, io: 'L', out: 'L',
    sol: c`from math import gcd

def insert_gcds(head):
    cur = head
    while cur and cur.next:
        cur.next = ListNode(gcd(cur.val, cur.next.val), cur.next)
        cur = cur.next.next            # jump over the node we just added
    return head`, gen: 'rand_list(R, lo=1, hi=30, nmax=6)', ex: ['insert_gcds([4, 8, 25, 13, 1]) == [4, 4, 8, 1, 25, 1, 13, 1, 1]', 'insert_gcds([9, 9, 29]) == [9, 9, 9, 1, 29]'] }),
  fn({ en: 'Remove every node whose value appears in `nums` and return the head. Use a set for O(1) lookups.', hi: 'Jis node ki value `nums` mein hai use hatao aur head return karo. O(1) lookups ke liye set use karo.', sig: 'modified_list(nums, head)', io: '.L', out: 'L',
    sol: c`def modified_list(nums, head):
    bad = set(nums)
    dummy = ListNode(0, head)
    prev = dummy
    while prev.next:
        if prev.next.val in bad:
            prev.next = prev.next.next
        else:
            prev = prev.next
    return dummy.next`, gen: '(rand_list(R, lo=0, hi=5, nmax=3), rand_list(R, lo=0, hi=5))', ex: ['modified_list([], [4, 5, 1, 4, 1, 4, 1]) == [4, 5, 1, 4, 1, 4, 1]', 'modified_list([2, 1], [5, 1, 0, 1]) == [5, 0]'] }),
  fn({ en: 'The list starts and ends with 0 and has no two adjacent zeros. Replace every block between two zeros by one node holding the block\'s sum, and drop the zeros. Return the head.', hi: 'List 0 se shuru aur khatam hoti hai aur do padosi zeros nahi hain. Do zeros ke beech ke har block ko uske jod wale ek node se badlo, aur zeros hata do. Head return karo.', sig: 'merge_nodes(head)', one: true, io: 'L', out: 'L',
    sol: c`def merge_nodes(head):
    dummy = ListNode()
    tail = dummy
    cur, total = head.next, 0
    while cur:
        if cur.val == 0:
            tail.next = ListNode(total)
            tail, total = tail.next, 0
        else:
            total += cur.val
        cur = cur.next
    return dummy.next`, gen: '[0] + [x for _ in range(R.randint(1, 4)) for x in [R.randint(1, 9) for _ in range(R.randint(1, 3))] + [0]]', ex: ['merge_nodes([0, 6, 0, 9, 0, 9, 2, 7, 0, 4, 0]) == [6, 9, 18, 4]', 'merge_nodes([0, 9, 5, 0, 6, 0]) == [14, 6]'] }),

  h('Design: a linked list class', 'Design: linked list class'),
  cls({ name: 'MyLinkedList', en: 'Implement a singly linked list with `get(index)` (value or −1), `addAtHead(val)`, `addAtTail(val)`, `addAtIndex(index, val)` (insert before position index; index == length appends; index > length does nothing) and `deleteAtIndex(index)` (ignore invalid indices). Keep a size counter and a dummy head.', hi: '`get(index)` (value ya −1), `addAtHead(val)`, `addAtTail(val)`, `addAtIndex(index, val)` (position index se pehle daalo; index == length append karta hai; index > length kuch nahi karta) aur `deleteAtIndex(index)` (galat index ignore) wali singly linked list banao. Size counter aur dummy head rakho.',
    starter: NODE + c`
class MyLinkedList:
    def __init__(self):
        pass

    def get(self, index):
        pass

    def addAtHead(self, val):
        pass

    def addAtTail(self, val):
        pass

    def addAtIndex(self, index, val):
        pass

    def deleteAtIndex(self, index):
        pass
`,
    sol: NODE + c`
class MyLinkedList:
    def __init__(self):
        self.dummy = ListNode()
        self.size = 0

    def _prev(self, index):            # node just before position index
        node = self.dummy
        for _ in range(index):
            node = node.next
        return node

    def get(self, index):
        if not 0 <= index < self.size:
            return -1
        return self._prev(index).next.val

    def addAtHead(self, val):
        self.addAtIndex(0, val)

    def addAtTail(self, val):
        self.addAtIndex(self.size, val)

    def addAtIndex(self, index, val):
        if not 0 <= index <= self.size:
            return
        prev = self._prev(index)
        prev.next = ListNode(val, prev.next)
        self.size += 1

    def deleteAtIndex(self, index):
        if not 0 <= index < self.size:
            return
        prev = self._prev(index)
        prev.next = prev.next.next
        self.size -= 1`,
    ops: '[[(), (\'deleteAtIndex\', 1), (\'get\', -1), (\'addAtHead\', 7), (\'addAtTail\', 8), (\'get\', 2), (\'addAtIndex\', 3, 3)]]',
    gen: '[()] + [R.choice([("addAtHead", R.randint(0, 9)), ("addAtTail", R.randint(0, 9)), ("addAtIndex", R.randint(0, 5), R.randint(0, 9)), ("get", R.randint(-1, 4)), ("deleteAtIndex", R.randint(-1, 4))]) for _ in range(R.randint(1, 14))]' }),
);
