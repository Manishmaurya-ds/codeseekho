// DSA › Linked lists › 4. Advanced linked list problems: k-groups, sorting lists, merging k lists, arithmetic. Original lesson for CodeSeekho.
import { c, p, h, tip, warn, ex, show, quiz, mcq, out, fn, lesson } from '../kit.js';

const NOSORT = ['sorted', 'sort'];

export default lesson('linked-list-advanced', 'Advanced linked lists: k-groups, sorting and merging k lists', 'Advanced linked lists: k-groups, sorting aur k lists merge karna',
  p(`The harder linked-list problems combine the basic moves:

- **Work in groups.** Reverse every k nodes, keep m and delete n, reverse alternate groups. The pattern: a dummy node, a pointer \`group_prev\` to the node before the current group, find the group's end (stop if the group is short), process it, reconnect, move \`group_prev\` to the group's new last node.
- **Sorting a list.** Arrays like quick sort; lists like **merge sort**: splitting needs no copying (find the middle with fast/slow), and merging just relinks nodes, so it runs in O(n log n) time with only the recursion stack (a bottom-up version needs O(1) extra space). Insertion sort works too but is O(n²).
- **Merge k sorted lists** with a min-heap of the current heads: O(N log k) for N nodes. This is exactly how databases and big-data tools do an external merge of many sorted runs (and how Lucene merges index segments).
- **Numbers as lists** of digits: add, subtract, multiply, double, plus one. The digits-reversed format (ones digit first) makes the carry easy; most-significant-first needs a stack, recursion or reversing.
- **Prefix sums on a list:** a dict from prefix sum to the last node with that sum lets you cut out zero-sum stretches in two passes.

Tip for interviews: say the invariant out loud ("\`prev\` is always the node before the part I haven't processed yet") and draw the three or four nodes around every pointer change.`,
    `Mushkil linked-list problems basic chaalon ko jodte hain:

- **Groups mein kaam.** Har k nodes ulto, m rakho aur n hatao, baari-baari groups ulto. Pattern: dummy node, current group se pehle wale node ka pointer \`group_prev\`, group ka ant dhoondho (group chhota ho to ruko), use process karo, dobara jodo, \`group_prev\` ko group ke naye aakhri node par le jao.
- **List sort karna.** Arrays ko quick sort pasand hai; lists ko **merge sort**: todne mein copy nahi (fast/slow se middle), aur merge sirf nodes dobara jodta hai, isliye O(n log n) time mein sirf recursion stack ke saath chalta hai (bottom-up version O(1) extra space leta hai). Insertion sort bhi chalta hai par O(n²).
- **k sorted lists merge** karo current heads ke min-heap se: N nodes ke liye O(N log k). Databases aur big-data tools bahut saare sorted runs ka external merge bilkul aise karte hain (aur Lucene index segments aise merge karta hai).
- **Digits ki lists ke roop mein numbers**: jodna, ghatana, guna, double, plus one. Ulte digits wala format (ones digit pehle) carry aasaan banata hai; sabse-significant-pehle ke liye stack, recursion ya ulatna chahiye.
- **List par prefix sums:** prefix sum se us sum wale aakhri node ka dict do passes mein zero-sum hisse kaat deta hai.

Interview tip: invariant zor se bolo ("\`prev\` hamesha us hisse se pehle wala node hai jo maine abhi process nahi kiya") aur har pointer badlaav ke aas-paas ke teen-chaar nodes banao.`),

  h('Groups and sorting', 'Groups aur sorting'),
  ex('Reverse nodes in groups of k', 'k ke groups mein nodes ulto', c`class ListNode:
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

def reverse_k_group(head, k):
    dummy = ListNode(0, head)
    group_prev = dummy
    while True:
        kth = group_prev
        for _ in range(k):                 # find the k-th node of this group
            kth = kth.next
            if kth is None:
                return dummy.next          # fewer than k left: keep them as they are
        group_next = kth.next
        prev, cur = group_next, group_prev.next
        while cur is not group_next:       # reverse the group; its first node will point to group_next
            cur.next, prev, cur = prev, cur, cur.next
        first = group_prev.next            # old first node is now the group's last
        group_prev.next = kth              # kth is the group's new first node
        group_prev = first

print(to_list(reverse_k_group(build([1, 2, 3, 4, 5]), 2)))
print(to_list(reverse_k_group(build([1, 2, 3, 4, 5]), 3)))`,
    `- Starting the reversal with \`prev = group_next\` means the old first node ends up pointing at the next group: the reversed group is already connected on its right side.
- Then \`group_prev.next = kth\` connects the left side. The old first node is now last, so it becomes \`group_prev\` for the next round.
- Each node is touched a constant number of times: O(n) time, O(1) space.`,
    `- Ulatna \`prev = group_next\` se shuru karne ka matlab purana pehla node agle group ki taraf point karega: ulta group right side se pehle hi juda hai.
- Phir \`group_prev.next = kth\` left side jodta hai. Purana pehla node ab aakhri hai, isliye agle round ka \`group_prev\` banta hai.
- Har node par constant baar kaam hota hai: O(n) time, O(1) space.`),
  ex('Merge sort on a linked list', 'Linked list par merge sort', c`class ListNode:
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

def sort_list(head):
    if head is None or head.next is None:
        return head
    slow, fast = head, head.next          # slow ends at the first middle
    while fast and fast.next:
        slow, fast = slow.next, fast.next.next
    right = slow.next
    slow.next = None                      # cut the list in two
    return merge(sort_list(head), sort_list(right))

print(to_list(sort_list(build([4, 2, 1, 3, 2]))))`,
    `- Starting \`fast\` at \`head.next\` puts \`slow\` on the first middle, so a 2-node list splits into 1 + 1 (starting both at head would loop forever on 2 nodes).
- \`slow.next = None\` really separates the halves; each recursive call sorts its own half.
- Depth is log n, so even 10⁵ nodes are safe for Python's recursion limit.`,
    `- \`fast\` ko \`head.next\` se shuru karne par \`slow\` pehle middle par aata hai, isliye 2-node list 1 + 1 mein tootti hai (dono head se shuru hon to 2 nodes par loop kabhi khatam nahi hota).
- \`slow.next = None\` sach mein aadhon ko alag karta hai; har recursive call apna aadha sort karti hai.
- Gehraai log n hai, isliye 10⁵ nodes bhi Python ki recursion limit ke liye surakshit hain.`),
  ex('Merge k sorted lists with a heap', 'Heap se k sorted lists merge karo', c`import heapq

class ListNode:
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

def merge_k(lists):
    heap = [(h.val, i, h) for i, h in enumerate(lists) if h]
    heapq.heapify(heap)
    dummy = tail = ListNode()
    while heap:
        _, i, node = heapq.heappop(heap)  # smallest current head
        tail.next = node
        tail = node
        if node.next:
            heapq.heappush(heap, (node.next.val, i, node.next))
    return dummy.next

print(to_list(merge_k([build([1, 4, 5]), build([1, 3, 4]), build([2, 6])])))`,
    `- The heap holds at most one node per list, so each push/pop costs O(log k). With N nodes in total: O(N log k).
- The index \`i\` breaks ties: when two values are equal Python compares the next tuple item, and comparing two ListNode objects would raise a TypeError.`,
    `- Heap har list ka zyada se zyada ek node rakhta hai, isliye har push/pop O(log k). Kul N nodes ke saath: O(N log k).
- Index \`i\` barabari todta hai: do values barabar hon to Python tuple ka agla item compare karta hai, aur do ListNode objects compare karne par TypeError aata.`),
  tip(`Merging k lists by merging them in pairs (1+2, 3+4, …, then the results) is also O(N log k) and needs no heap: that is divide and conquer.`,
    `k lists ko jodiyon mein merge karna (1+2, 3+4, …, phir nateeje) bhi O(N log k) hai aur heap nahi chahiye: ye divide and conquer hai.`),
  warn(`After splitting or regrouping, always set the last node's \`next\` (to \`None\` or to the next group). A forgotten link silently creates a cycle or drops nodes.`,
    `Todne ya dobara group karne ke baad hamesha aakhri node ka \`next\` set karo (\`None\` ya agle group par). Bhoola hua link chupchaap cycle bana deta hai ya nodes gira deta hai.`),

  quiz(
    mcq('Best general sort for a linked list?', 'Linked list ke liye sabse accha general sort?', [['Merge sort', 'Merge sort'], ['Heap sort', 'Heap sort'], ['Binary insertion sort', 'Binary insertion sort']], 0, 'No random access needed; merging relinks nodes.', 'Random access nahi chahiye; merge nodes dobara jodta hai.'),
    mcq('Merging k sorted lists with N nodes in total using a heap costs…', 'Heap se kul N nodes wali k sorted lists merge karna…', ['O(N log k)', 'O(N k)', 'O(N log N)'], 0, 'One heap operation of size k per node.', 'Har node par size k ka ek heap operation.'),
    mcq('Why push (val, i, node) instead of (val, node) into the heap?', 'Heap mein (val, node) ki jagah (val, i, node) kyun?', [['Nodes cannot be compared on ties', 'Barabari par nodes compare nahi ho sakte'], ['It is faster', 'Ye tez hai'], ['heapq needs three items', 'heapq ko teen items chahiye']], 0, 'The index decides ties.', 'Index barabari tay karta hai.'),
    mcq('Reverse in groups of k; the last group has fewer than k nodes. It is…', 'k ke groups mein ulto; aakhri group mein k se kam nodes. Wo…', [['Left as it is', 'Waisa hi chhoda jaata hai'], ['Reversed too', 'Wo bhi ulta hota hai'], ['Deleted', 'Delete hota hai']], 0, 'Per the usual problem statement.', 'Aam problem statement ke anusaar.'),
    out('import heapq\nh = [(3, 0), (1, 1), (2, 2)]\nheapq.heapify(h)\nprint(heapq.heappop(h)[1], heapq.heappop(h)[1])', '1 2', 'Pops by value: 1 then 2.', 'Value se pop: pehle 1 phir 2.'),
  ),

  h('Practice: groups and sorting', 'Practice: groups aur sorting'),
  fn({ en: 'Reverse the nodes k at a time; a final group with fewer than k nodes stays as it is. Change links, not values. Return the head.', hi: 'Nodes ko k-k karke ulto; k se kam nodes wala aakhri group waisa hi rahe. Links badlo, values nahi. Head return karo.', sig: 'reverse_k_group(head, k)', io: 'L', out: 'L',
    sol: c`def reverse_k_group(head, k):
    dummy = ListNode(0, head)
    group_prev = dummy
    while True:
        kth = group_prev
        for _ in range(k):
            kth = kth.next
            if kth is None:
                return dummy.next
        group_next = kth.next
        prev, cur = group_next, group_prev.next
        while cur is not group_next:
            cur.next, prev, cur = prev, cur, cur.next
        first = group_prev.next
        group_prev.next = kth
        group_prev = first`, ref: c`def reverse_k_group(head, k):
    vals = []
    while head:
        vals.append(head.val)
        head = head.next
    out = []
    for i in range(0, len(vals), k):
        part = vals[i:i + k]
        out += part[::-1] if len(part) == k else part
    dummy = tail = ListNode()
    for v in out:
        tail.next = ListNode(v)
        tail = tail.next
    return dummy.next`, gen: '(rand_list(R), R.randint(1, 4))', ex: ['reverse_k_group([2, -1, 12, -5, 6, 9], 3) == [12, -1, 2, 9, 6, -5]', 'reverse_k_group([-1, 4, 15], 1) == [-1, 4, 15]'] }),
  fn({ en: 'Reverse **alternate** groups of k: reverse the first k nodes, keep the next k, reverse the next k, and so on (a short final group is reversed too if it is a "reverse" turn). Return the head.', hi: '**Baari-baari** k ke groups ulto: pehle k nodes ulto, agle k waise hi, agle k ulto, aur aage (chhota aakhri group bhi ulta hota hai agar "ulatne" ki baari ho). Head return karo.', sig: 'reverse_alternate_k(head, k)', io: 'L', out: 'L',
    sol: c`def reverse_alternate_k(head, k):
    dummy = ListNode(0, head)
    prev, reverse = dummy, True
    while prev.next:
        if reverse:
            first, cur, nxt_prev, count = prev.next, prev.next, None, 0
            while cur and count < k:              # reverse up to k nodes
                cur.next, nxt_prev, cur = nxt_prev, cur, cur.next
                count += 1
            prev.next = nxt_prev
            first.next = cur
            prev = first
        else:
            for _ in range(k):
                if prev.next is None:
                    break
                prev = prev.next
        reverse = not reverse
    return dummy.next`, ref: c`def reverse_alternate_k(head, k):
    vals = []
    while head:
        vals.append(head.val)
        head = head.next
    out = []
    for g, i in enumerate(range(0, len(vals), k)):
        part = vals[i:i + k]
        out += part[::-1] if g % 2 == 0 else part
    dummy = tail = ListNode()
    for v in out:
        tail.next = ListNode(v)
        tail = tail.next
    return dummy.next`, gen: '(rand_list(R, nmax=12), R.randint(1, 4))', ex: ['reverse_alternate_k([1, 2, 3, 4, 5, 6, 7, 8, 9], 3) == [3, 2, 1, 4, 5, 6, 9, 8, 7]', 'reverse_alternate_k([1, 2, 3, 4, 5], 2) == [2, 1, 3, 4, 5]'] }),
  fn({ en: 'Split the list into groups of sizes 1, 2, 3, … (the last group may be shorter). Reverse every group whose **actual** length is even. Return the head.', hi: 'List ko 1, 2, 3, … size ke groups mein todo (aakhri group chhota ho sakta hai). Jis group ki **asli** lambai even ho use ulto. Head return karo.', sig: 'reverse_even_length_groups(head)', one: true, io: 'L', out: 'L',
    sol: c`def reverse_even_length_groups(head):
    prev, size = head, 2                     # the first group (size 1) never changes
    while prev and prev.next:
        count, node = 0, prev.next
        while node and count < size:         # actual length of this group
            node, count = node.next, count + 1
        if count % 2 == 0:
            first, cur, rev = prev.next, prev.next, node
            for _ in range(count):
                cur.next, rev, cur = rev, cur, cur.next
            prev.next = rev
            prev = first
        else:
            for _ in range(count):
                prev = prev.next
        size += 1
    return head`, ref: c`def reverse_even_length_groups(head):
    vals = []
    while head:
        vals.append(head.val)
        head = head.next
    out, i, size = [], 0, 1
    while i < len(vals):
        part = vals[i:i + size]
        out += part[::-1] if len(part) % 2 == 0 else part
        i, size = i + size, size + 1
    dummy = tail = ListNode()
    for v in out:
        tail.next = ListNode(v)
        tail = tail.next
    return dummy.next`, gen: 'rand_list(R, nmax=15)', ex: ['reverse_even_length_groups([-5, 5, -5, -19, -9, 8]) == [-5, -5, 5, -19, -9, 8]', 'reverse_even_length_groups([-7, -5, -10]) == [-7, -10, -5]'] }),
  fn({ en: 'Keep m nodes, then delete the next n nodes, and repeat until the end. Return the head.', hi: 'm nodes rakho, phir agle n nodes delete karo, aur ant tak dohraao. Head return karo.', sig: 'delete_nodes_m_n(head, m, n)', io: 'L', out: 'L',
    sol: c`def delete_nodes_m_n(head, m, n):
    cur = head
    while cur:
        for _ in range(m - 1):               # walk to the last kept node
            if cur is None:
                break
            cur = cur.next
        if cur is None:
            break
        nxt = cur.next
        for _ in range(n):                   # skip n nodes
            if nxt is None:
                break
            nxt = nxt.next
        cur.next = nxt
        cur = nxt
    return head`, ref: c`def delete_nodes_m_n(head, m, n):
    vals = []
    while head:
        vals.append(head.val)
        head = head.next
    out = [v for i, v in enumerate(vals) if i % (m + n) < m]
    dummy = tail = ListNode()
    for v in out:
        tail.next = ListNode(v)
        tail = tail.next
    return dummy.next`, gen: '(rand_list(R, nmax=14), R.randint(1, 3), R.randint(1, 3))', ex: ['delete_nodes_m_n([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13], 2, 3) == [1, 2, 6, 7, 11, 12]', 'delete_nodes_m_n([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11], 1, 3) == [1, 5, 9]'] }),
  fn({ en: 'Split the list into k consecutive parts whose sizes differ by at most 1, earlier parts at least as long as later ones (some parts may be empty). Return a Python list of k heads (None for an empty part).', hi: 'List ko k lagaatar hisson mein todo jinke size mein zyada se zyada 1 ka farak ho, pehle hisse baad walon se chhote nahi (kuch hisse khaali ho sakte hain). k heads ki Python list return karo (khaali hisse ke liye None).', sig: 'split_list_to_parts(head, k)', io: 'L', out: 'K',
    sol: c`def split_list_to_parts(head, k):
    n, node = 0, head
    while node:
        n, node = n + 1, node.next
    size, extra = divmod(n, k)
    parts, cur = [], head
    for i in range(k):
        parts.append(cur)
        length = size + (1 if i < extra else 0)
        for _ in range(length - 1):
            cur = cur.next
        if cur:                              # cut after this part
            cur.next, cur = None, cur.next
    return parts`, gen: '(rand_list(R, nmax=12), R.randint(1, 5))', ex: ['split_list_to_parts([8, -9, 4, -6, -4], 4) == [[8, -9], [4], [-6], [-4]]', 'split_list_to_parts([], 5) == [[], [], [], [], []]'] }),
  fn({ en: 'Sort the list in O(n log n) with **merge sort** (fast/slow split, merge by relinking). Return the head. No built-in sorting.', hi: 'List ko **merge sort** se O(n log n) mein sort karo (fast/slow se todo, links badalkar merge). Head return karo. Built-in sorting nahi.', sig: 'sort_list(head)', one: true, io: 'L', out: 'L', forbid: NOSORT,
    sol: c`def sort_list(head):
    if head is None or head.next is None:
        return head
    slow, fast = head, head.next
    while fast and fast.next:
        slow, fast = slow.next, fast.next.next
    right, slow.next = slow.next, None
    a, b = sort_list(head), sort_list(right)
    dummy = tail = ListNode()
    while a and b:
        if a.val <= b.val:
            tail.next, a = a, a.next
        else:
            tail.next, b = b, b.next
        tail = tail.next
    tail.next = a or b
    return dummy.next`, ref: c`def sort_list(head):
    vals = []
    while head:
        vals.append(head.val)
        head = head.next
    dummy = tail = ListNode()
    for v in sorted(vals):
        tail.next = ListNode(v)
        tail = tail.next
    return dummy.next`, gen: 'rand_list(R, nmax=15)', big: '[R.randint(-10**6, 10**6) for _ in range(50000)]', limit: 4, ex: ['sort_list([8, 20, -1, 8, -1, -19]) == [-19, -1, -1, 8, 8, 20]', 'sort_list([-6, -6, -16]) == [-16, -6, -6]'] }),
  fn({ en: 'Sort the list with **insertion sort**: take nodes one by one and insert each into a growing sorted list (use a dummy head). Return the head. No built-in sorting.', hi: 'List ko **insertion sort** se sort karo: nodes ek-ek karke lo aur har ek ko badhti sorted list mein daalo (dummy head use karo). Head return karo. Built-in sorting nahi.', sig: 'insertion_sort_list(head)', one: true, io: 'L', out: 'L', forbid: NOSORT,
    sol: c`def insertion_sort_list(head):
    dummy = ListNode()
    while head:
        nxt = head.next
        prev = dummy
        while prev.next and prev.next.val <= head.val:   # <= keeps it stable
            prev = prev.next
        head.next = prev.next
        prev.next = head
        head = nxt
    return dummy.next`, ref: c`def insertion_sort_list(head):
    vals = []
    while head:
        vals.append(head.val)
        head = head.next
    dummy = tail = ListNode()
    for v in sorted(vals):
        tail.next = ListNode(v)
        tail = tail.next
    return dummy.next`, gen: 'rand_list(R, nmax=12)', ex: ['insertion_sort_list([4, 0, 5, -6, -20, -15]) == [-20, -15, -6, 0, 4, 5]', 'insertion_sort_list([-7, 12, -10]) == [-10, -7, 12]'] }),
  fn({ en: 'Sort the list with **quick sort** on nodes: use the head as pivot, split the rest into three lists (< pivot, = pivot, > pivot) by relinking, sort the outer two recursively and join. Return the head. No built-in sorting.', hi: 'Nodes par **quick sort** se list sort karo: head ko pivot lo, baaki ko links badalkar teen lists (< pivot, = pivot, > pivot) mein baanto, bahar ki do ko recursively sort karo aur jodo. Head return karo. Built-in sorting nahi.', sig: 'quick_sort_list(head)', one: true, io: 'L', out: 'L', forbid: NOSORT,
    sol: c`def quick_sort_list(head):
    def qs(head):                            # returns (first, last) of the sorted list
        if head is None:
            return None, None
        pivot = head.val
        less = lt = ListNode()
        equal = eq = ListNode()
        more = gt = ListNode()
        while head:
            if head.val < pivot:
                lt.next = head; lt = head
            elif head.val > pivot:
                gt.next = head; gt = head
            else:
                eq.next = head; eq = head
            head = head.next
        lt.next = eq.next = gt.next = None   # end all three lists
        l_first, l_last = qs(less.next)
        g_first, g_last = qs(more.next)
        eq.next = g_first                    # equal part, then the larger part
        last = g_last or eq
        if l_first:
            l_last.next = equal.next
            return l_first, last
        return equal.next, last
    return qs(head)[0]`, ref: c`def quick_sort_list(head):
    vals = []
    while head:
        vals.append(head.val)
        head = head.next
    dummy = tail = ListNode()
    for v in sorted(vals):
        tail.next = ListNode(v)
        tail = tail.next
    return dummy.next`, gen: 'rand_list(R, nmax=14, lo=0, hi=6)', ex: ['quick_sort_list([3, 1, 2, 3, 0]) == [0, 1, 2, 3, 3]', 'quick_sort_list([]) == []'] }),
  fn({ en: 'The list holds only 0s, 1s and 2s. Sort it **by relinking nodes** in one pass (three dummy lists), not by counting and overwriting values. Return the head.', hi: 'List mein sirf 0, 1 aur 2 hain. Use ek pass mein **nodes dobara jodkar** sort karo (teen dummy lists), gin kar values overwrite karke nahi. Head return karo.', sig: 'sort_012_list(head)', one: true, io: 'L', out: 'L', forbid: NOSORT,
    sol: c`def sort_012_list(head):
    dummies = [ListNode(), ListNode(), ListNode()]
    tails = dummies[:]
    while head:
        tails[head.val].next = head
        tails[head.val] = head
        head = head.next
    tails[2].next = None
    tails[1].next = dummies[2].next
    tails[0].next = dummies[1].next
    return dummies[0].next`, ref: c`def sort_012_list(head):
    vals = []
    while head:
        vals.append(head.val)
        head = head.next
    dummy = tail = ListNode()
    for v in sorted(vals):
        tail.next = ListNode(v)
        tail = tail.next
    return dummy.next`, gen: 'rand_list(R, lo=0, hi=2, nmax=12)', ex: ['sort_012_list([1, 2, 0, 1, 0]) == [0, 0, 1, 1, 2]', 'sort_012_list([2, 2]) == [2, 2]'] }),
  fn({ en: 'Rearrange so that all **even values** come first and then all odd values, each group in its original order. Return the head.', hi: 'Aise sajao ki saari **even values** pehle aur phir saari odd values aayen, har group apne asli kram mein. Head return karo.', sig: 'segregate_even_odd(head)', one: true, io: 'L', out: 'L',
    sol: c`def segregate_even_odd(head):
    even = e = ListNode()
    odd = o = ListNode()
    while head:
        if head.val % 2 == 0:
            e.next = head; e = head
        else:
            o.next = head; o = head
        head = head.next
    o.next = None
    e.next = odd.next
    return even.next`, gen: 'rand_list(R, lo=0, hi=9)', ex: ['segregate_even_odd([17, 15, 8, 12, 10, 5, 4, 1, 7, 6]) == [8, 12, 10, 4, 6, 17, 15, 5, 1, 7]', 'segregate_even_odd([1, 3]) == [1, 3]'] }),
  fn({ en: 'The values are sorted by **absolute value** (e.g. 0, 2, −5, 5, 10, −10). Return the list sorted by actual value in O(n): every negative value, met in this order, belongs at the front.', hi: 'Values **absolute value** se sorted hain (jaise 0, 2, −5, 5, 10, −10). List ko asli value se O(n) mein sorted return karo: har negative value, is kram mein mili, aage jaati hai.', sig: 'sort_abs_sorted(head)', one: true, io: 'L', out: 'L', forbid: NOSORT,
    sol: c`def sort_abs_sorted(head):
    if head is None:
        return None
    prev, cur = head, head.next
    while cur:
        if cur.val < 0:                      # move it to the front
            prev.next = cur.next
            cur.next = head
            head = cur
            cur = prev.next
        else:
            prev, cur = cur, cur.next
    return head`, ref: c`def sort_abs_sorted(head):
    vals = []
    while head:
        vals.append(head.val)
        head = head.next
    dummy = tail = ListNode()
    for v in sorted(vals):
        tail.next = ListNode(v)
        tail = tail.next
    return dummy.next`, gen: 'sorted(rand_list(R, lo=-9, hi=9), key=abs)', ex: ['sort_abs_sorted([0, 2, -5, 5, 10, -10]) == [-10, -5, 0, 2, 5, 10]', 'sort_abs_sorted([-1]) == [-1]'] }),

  h('Practice: merging and set operations', 'Practice: merging aur set operations'),
  fn({ en: 'Merge k sorted lists into one sorted list. Use a min-heap of (value, index, node) so the total cost is O(N log k). Return the head.', hi: 'k sorted lists ko ek sorted list mein merge karo. (value, index, node) ka min-heap use karo taaki kul keemat O(N log k) ho. Head return karo.', sig: 'merge_k_lists(lists)', one: true, io: 'K', out: 'L', forbid: NOSORT,
    sol: c`import heapq

def merge_k_lists(lists):
    heap = [(h.val, i, h) for i, h in enumerate(lists) if h]
    heapq.heapify(heap)
    dummy = tail = ListNode()
    while heap:
        _, i, node = heapq.heappop(heap)
        tail.next = tail = node
        if node.next:
            heapq.heappush(heap, (node.next.val, i, node.next))
    return dummy.next`, ref: c`def merge_k_lists(lists):
    vals = []
    for h in lists:
        while h:
            vals.append(h.val)
            h = h.next
    dummy = tail = ListNode()
    for v in sorted(vals):
        tail.next = ListNode(v)
        tail = tail.next
    return dummy.next`, gen: '[sorted(rand_list(R, lo=0, hi=20, nmax=5)) for _ in range(R.randint(0, 5))]', big: '[sorted(R.randint(0, 10**6) for _ in range(100)) for _ in range(500)]', limit: 4, ex: ['merge_k_lists([[1], [1, 7, 7, 9, 11], []]) == [1, 1, 7, 7, 9, 11]', 'merge_k_lists([[9], [13], [0]]) == [0, 9, 13]'] }),
  fn({ en: 'Remove list1\'s nodes from index a to index b (0-based, 1 ≤ a ≤ b < length − 1) and put list2 in their place. Return the head of list1.', hi: 'list1 ke index a se index b tak ke nodes (0-based, 1 ≤ a ≤ b < length − 1) hatao aur unki jagah list2 rakho. list1 ka head return karo.', sig: 'merge_in_between(list1, a, b, list2)', io: 'L..L', out: 'L',
    sol: c`def merge_in_between(list1, a, b, list2):
    before = list1
    for _ in range(a - 1):
        before = before.next                 # node at a - 1
    after = before
    for _ in range(b - a + 2):
        after = after.next                   # node at b + 1
    before.next = list2
    tail = list2
    while tail.next:
        tail = tail.next
    tail.next = after
    return list1`, gen: '(lambda l1: (lambda a: (l1, a, R.randint(a, len(l1) - 2), rand_list(R, R.randint(1, 4), lo=100, hi=200)))(R.randint(1, len(l1) - 2)))(rand_list(R, R.randint(3, 9)))', ex: ['merge_in_between([9, 15, -3], 1, 1, [193, 135]) == [9, 193, 135, -3]', 'merge_in_between([-13, 17, 0], 1, 1, [162]) == [-13, 162, 0]'] }),
  fn({ en: 'Both lists are sorted (values may repeat). Return a new sorted list of their **union** with every value once.', hi: 'Dono lists sorted hain (values dohra sakti hain). Unke **union** ki nayi sorted list return karo, har value ek baar.', sig: 'sorted_union(a, b)', io: 'LL', out: 'L', forbid: NOSORT.concat(['set']),
    sol: c`def sorted_union(a, b):
    dummy = tail = ListNode()
    while a or b:
        if b is None or (a is not None and a.val <= b.val):
            v, a = a.val, a.next
        else:
            v, b = b.val, b.next
        if tail is dummy or tail.val != v:   # skip repeats
            tail.next = ListNode(v)
            tail = tail.next
    return dummy.next`, ref: c`def sorted_union(a, b):
    vals = set()
    for h in (a, b):
        while h:
            vals.add(h.val)
            h = h.next
    dummy = tail = ListNode()
    for v in sorted(vals):
        tail.next = ListNode(v)
        tail = tail.next
    return dummy.next`, gen: '(sorted(rand_list(R, lo=0, hi=9, nmax=7)), sorted(rand_list(R, lo=0, hi=9, nmax=7)))', ex: ['sorted_union([1, 2, 2, 4], [2, 3, 4, 4]) == [1, 2, 3, 4]', 'sorted_union([], [5, 5]) == [5]'] }),
  fn({ en: 'Both lists are sorted (values may repeat). Return a new sorted list of the values present in **both**, each once. O(n + m) with two pointers.', hi: 'Dono lists sorted hain (values dohra sakti hain). **Dono** mein maujood values ki nayi sorted list return karo, har ek ek baar. Do pointers se O(n + m).', sig: 'sorted_intersection(a, b)', io: 'LL', out: 'L', forbid: NOSORT.concat(['set']),
    sol: c`def sorted_intersection(a, b):
    dummy = tail = ListNode()
    while a and b:
        if a.val < b.val:
            a = a.next
        elif a.val > b.val:
            b = b.next
        else:
            if tail is dummy or tail.val != a.val:
                tail.next = ListNode(a.val)
                tail = tail.next
            a, b = a.next, b.next
    return dummy.next`, ref: c`def sorted_intersection(a, b):
    def vals(h):
        out = set()
        while h:
            out.add(h.val)
            h = h.next
        return out
    dummy = tail = ListNode()
    for v in sorted(vals(a) & vals(b)):
        tail.next = ListNode(v)
        tail = tail.next
    return dummy.next`, gen: '(sorted(rand_list(R, lo=0, hi=9, nmax=7)), sorted(rand_list(R, lo=0, hi=9, nmax=7)))', ex: ['sorted_intersection([1, 2, 2, 3, 4, 6], [2, 4, 6, 8]) == [2, 4, 6]', 'sorted_intersection([1], [2]) == []'] }),
  fn({ en: 'The list is **unsorted**. Delete every node whose value appears more than once anywhere in the list (keep only values that occur exactly once). Return the head.', hi: 'List **unsorted** hai. Har wo node hatao jiski value list mein kahin bhi ek se zyada baar aaye (sirf ek baar aane wali values rakho). Head return karo.', sig: 'delete_duplicates_unsorted(head)', one: true, io: 'L', out: 'L',
    sol: c`from collections import Counter

def delete_duplicates_unsorted(head):
    count, node = Counter(), head
    while node:
        count[node.val] += 1
        node = node.next
    dummy = ListNode(0, head)
    prev = dummy
    while prev.next:
        if count[prev.next.val] > 1:
            prev.next = prev.next.next
        else:
            prev = prev.next
    return dummy.next`, gen: 'rand_list(R, lo=0, hi=6)', ex: ['delete_duplicates_unsorted([1, 2, 3, 2]) == [1, 3]', 'delete_duplicates_unsorted([2, 1, 1, 2]) == []', 'delete_duplicates_unsorted([3, 2, 2, 1, 3, 2, 4]) == [1, 4]'] }),
  fn({ en: 'Repeatedly delete consecutive runs of nodes whose sum is 0 until none remain. Return the head (any valid final answer is accepted). Two passes with prefix sums: map each prefix sum to the **last** node having it, then link every node to the node after that last occurrence.', hi: 'Jin lagaatar nodes ka jod 0 ho unke runs baar-baar hatao jab tak koi na bache. Head return karo (koi bhi sahi aakhri jawab chalega). Prefix sums ke saath do passes: har prefix sum ko us sum wale **aakhri** node se map karo, phir har node ko us aakhri occurrence ke baad wale node se jodo.', sig: 'remove_zero_sum_sublists(head)', one: true, io: 'L', out: 'L',
    mode: 'lambda g, w, a: isinstance(g, list) and all(sum(g[i:j]) != 0 for i in range(len(g)) for j in range(i + 1, len(g) + 1)) and sum(g) == sum(a[0]) and (lambda it: all(x in it for x in g))(iter(a[0]))',
    sol: c`def remove_zero_sum_sublists(head):
    dummy = ListNode(0, head)
    last, total, node = {}, 0, dummy
    while node:
        total += node.val
        last[total] = node                   # the last node with this prefix sum
        node = node.next
    total, node = 0, dummy
    while node:
        total += node.val
        node.next = last[total].next         # jump over everything that sums to 0
        node = node.next
    return dummy.next`, gen: 'rand_list(R, lo=-3, hi=3, nmax=9)', cases: '[[-1, -2, -1, -3, -1, 2], [1, -2, 1, -3, -2]]' }),
  fn({ en: 'Fill an m × n matrix in clockwise spiral order (from the top-left) with the list\'s values; cells left over get −1. Return the matrix.', hi: 'm × n matrix ko list ki values se clockwise spiral kram mein (upar-left se) bharo; bache cells mein −1. Matrix return karo.', sig: 'spiral_matrix(m, n, head)', io: '..L',
    sol: c`def spiral_matrix(m, n, head):
    grid = [[-1] * n for _ in range(m)]
    r, c, dr, dc = 0, 0, 0, 1
    for _ in range(m * n):
        if head is None:
            break
        grid[r][c] = head.val
        head = head.next
        nr, nc = r + dr, c + dc
        if not (0 <= nr < m and 0 <= nc < n and grid[nr][nc] == -1):
            dr, dc = dc, -dr                 # turn right
            nr, nc = r + dr, c + dc
        r, c = nr, nc
    return grid`, gen: '(lambda m, n: (m, n, rand_list(R, R.randint(1, m * n), lo=0, hi=9)))(R.randint(1, 4), R.randint(1, 4))', ex: ['spiral_matrix(2, 3, [7, 2, 8, 0, 8, 7]) == [[7, 2, 8], [7, 8, 0]]', 'spiral_matrix(3, 1, [2]) == [[2], [-1], [-1]]'] }),

  h('Practice: numbers stored in lists', 'Practice: lists mein rakhe numbers'),
  fn({ en: 'Go through the list **once** from front to back and exchange the **values** of neighbours that are in the wrong order, so that the list goes up and down in turns: a₀ ≤ a₁ ≥ a₂ ≤ a₃ ≥ … (Look at places 0 and 1: must be ≤; then 1 and 2: must be ≥; and so on.) Return the head. Why does a later exchange never spoil an earlier pair?', hi: 'List mein aage se peeche **ek baar** chalo aur galat kram wale padosiyon ki **values** badlo, taaki list baari-baari upar-neeche jaaye: a₀ ≤ a₁ ≥ a₂ ≤ a₃ ≥ … (Jagah 0 aur 1: ≤ chahiye; phir 1 aur 2: ≥ chahiye; aise hi aage.) Head return karo. Baad ki adla-badli pehle wale pair ko kabhi kyun nahi bigaadti?', sig: 'up_and_down(head)',
    sol: c`def up_and_down(head):
    node, up = head, True
    while node and node.next:
        a, b = node.val, node.next.val
        if (a > b) if up else (a < b):
            node.val, node.next.val = b, a
        node, up = node.next, not up
    return head`, ref: c`def up_and_down(head):
    values, node = [], head
    while node:
        values.append(node.val)
        node = node.next
    for i in range(len(values) - 1):
        pair = sorted(values[i:i + 2], reverse=i % 2 == 1)
        values[i:i + 2] = pair
    node = head
    for x in values:
        node.val = x
        node = node.next
    return head`, io: 'L', out: 'L', gen: 'rand_list(R, R.randint(0, 9), 0, 9)', one: true, ex: ['up_and_down([4, 3, 7, 8, 6, 2, 1]) == [3, 7, 4, 8, 2, 6, 1]', 'up_and_down([5]) == [5]'] }),
  fn({ en: 'The number is stored most significant digit first (no leading zeros). Return the list for twice the number. One pass works: a digit gets +1 whenever the next digit is ≥ 5.', hi: 'Number sabse significant digit pehle rakha hai (aage zeros nahi). Do guna number ki list return karo. Ek pass chalta hai: digit mein +1 tab aata hai jab agla digit ≥ 5 ho.', sig: 'double_it(head)', one: true, io: 'L', out: 'L', forbid: ['int', 'str'],
    sol: c`def double_it(head):
    if head.val >= 5:
        head = ListNode(0, head)          # room for the carry
    node = head
    while node:
        node.val = node.val * 2 % 10
        if node.next and node.next.val >= 5:
            node.val += 1                 # carry coming from the next digit
        node = node.next
    return head`, gen: '[int(d) for d in str(R.randint(0, 10**R.randint(1, 9)))]', ex: ['double_it([5, 7, 5, 3, 9, 9, 0]) == [1, 1, 5, 0, 7, 9, 8, 0]', 'double_it([6, 5, 6, 6]) == [1, 3, 1, 3, 2]'] }),
  fn({ en: 'Two non-negative numbers are stored most significant digit first, with a ≥ b. Return a − b in the same format, without leading zeros ([0] for zero). Do the subtraction digit by digit with a borrow (reverse the lists or use stacks), not by converting to int.', hi: 'Do non-negative numbers sabse significant digit pehle rakhe hain, a ≥ b ke saath. a − b usi format mein return karo, aage zeros ke bina (zero ke liye [0]). Ghatana digit dar digit borrow ke saath karo (lists ulto ya stacks use karo), int mein badal kar nahi.', sig: 'subtract_lists(a, b)', io: 'LL', out: 'L', forbid: ['int', 'str'],
    sol: c`def subtract_lists(a, b):
    da, db = [], []
    while a:
        da.append(a.val); a = a.next
    while b:
        db.append(b.val); b = b.next
    head, borrow = None, 0
    while da:
        d = da.pop() - borrow - (db.pop() if db else 0)
        borrow = 1 if d < 0 else 0
        head = ListNode(d + 10 * borrow, head)
    while head.next and head.val == 0:        # strip leading zeros
        head = head.next
    return head`, gen: '(lambda x, y: ([int(d) for d in str(max(x, y))], [int(d) for d in str(min(x, y))]))(R.randint(0, 10**R.randint(1, 7)), R.randint(0, 10**R.randint(1, 7)))', ex: ['subtract_lists([1, 0, 0], [1]) == [9, 9]', 'subtract_lists([5, 4], [5, 4]) == [0]', 'subtract_lists([7, 2, 3], [9, 9]) == [6, 2, 4]'] }),
  fn({ en: 'Two non-negative numbers are stored most significant digit first. Return their **product** in the same format (no leading zeros). Use grade-school multiplication on digit arrays, not int conversion of the whole lists.', hi: 'Do non-negative numbers sabse significant digit pehle rakhe hain. Unka **guna** usi format mein return karo (aage zeros nahi). Digit arrays par school wala guna use karo, poori lists ko int mein badal kar nahi.', sig: 'multiply_lists(a, b)', io: 'LL', out: 'L', forbid: ['int', 'str'],
    sol: c`def multiply_lists(a, b):
    da, db = [], []
    while a:
        da.append(a.val); a = a.next
    while b:
        db.append(b.val); b = b.next
    res = [0] * (len(da) + len(db))
    for i in range(len(da) - 1, -1, -1):
        for j in range(len(db) - 1, -1, -1):
            total = res[i + j + 1] + da[i] * db[j]
            res[i + j + 1] = total % 10
            res[i + j] += total // 10
    k = 0
    while k < len(res) - 1 and res[k] == 0:
        k += 1
    head = None
    for d in reversed(res[k:]):
        head = ListNode(d, head)
    return head`, gen: '([int(d) for d in str(R.randint(0, 10**R.randint(1, 6)))], [int(d) for d in str(R.randint(0, 10**R.randint(1, 6)))])', ex: ['multiply_lists([1, 2], [3]) == [3, 6]', 'multiply_lists([9, 9], [9, 9]) == [9, 8, 0, 1]', 'multiply_lists([5], [0]) == [0]'] }),
  fn({ en: 'A polynomial is a list of [coefficient, power] terms with distinct powers in decreasing order. Add two polynomials and return the result in the same form, dropping terms whose coefficient becomes 0. Merge like two sorted lists.', hi: 'Polynomial [coefficient, power] terms ki list hai, alag powers ghatte kram mein. Do polynomials jodo aur nateeja usi roop mein return karo, jin terms ka coefficient 0 ho jaaye unhe hata do. Do sorted lists ki tarah merge karo.', sig: 'add_polynomials(p, q)', io: 'LL', out: 'L',
    sol: c`def add_polynomials(p, q):
    dummy = tail = ListNode()
    while p or q:
        if q is None or (p is not None and p.val[1] > q.val[1]):
            term, p = p.val, p.next
        elif p is None or q.val[1] > p.val[1]:
            term, q = q.val, q.next
        else:
            term = [p.val[0] + q.val[0], p.val[1]]
            p, q = p.next, q.next
        if term[0] != 0:
            tail.next = ListNode(list(term))
            tail = tail.next
    return dummy.next`, gen: '([[R.choice([-2, -1, 1, 2, 3]), e] for e in sorted(R.sample(range(6), R.randint(0, 4)), reverse=True)], [[R.choice([-2, -1, 1, 2, 3]), e] for e in sorted(R.sample(range(6), R.randint(0, 4)), reverse=True)])', ex: ['add_polynomials([[5, 3], [4, 1], [-7, 0]], [[3, 3], [-4, 1], [2, 0]]) == [[8, 3], [-5, 0]]', 'add_polynomials([[1, 1]], [[-1, 1]]) == []'] }),
);
