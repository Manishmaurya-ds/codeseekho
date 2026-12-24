// DSA › Linked lists › 2. Classic techniques: fast/slow pointers, cycles, merging, reversing parts. Original lesson for CodeSeekho.
import { c, p, h, tip, warn, ex, show, quiz, mcq, out, fn, lesson } from '../kit.js';

const NODE = c`class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next
`;

export default lesson('linked-list-classics', 'Linked list classics: fast/slow pointers, cycles and merging', 'Linked list classics: fast/slow pointers, cycles aur merging',
  p(`A handful of techniques solve almost every linked-list interview problem:

1. **Fast and slow pointers.** Move \`slow\` one step and \`fast\` two steps. When fast reaches the end, slow is at the **middle**. If there is a **cycle**, fast eventually laps slow and they meet (Floyd's tortoise and hare), using O(1) memory instead of a set of visited nodes.
2. **A gap of k.** Move one pointer k steps ahead, then move both together: when the front one hits the end, the back one is **k from the end**. One pass, no length needed.
3. **Dummy head + tail pointer** to build an output list: merging sorted lists, partitioning, removing duplicates.
4. **Reverse a part** of a list with the three-pointer loop, then reconnect the pieces: palindromes, reorder, reverse between positions, swap pairs.
5. **Digits as nodes**: adding big numbers digit by digit with a carry (how arbitrary-precision arithmetic works).

**Why Floyd's cycle start trick works.** Say the tail before the cycle has length a and the cycle has length L. When slow and fast meet, slow has walked a + b and fast 2(a + b), and the extra a + b is a whole number of laps. So walking a more steps from the meeting point lands exactly on the cycle start, and a is also the distance from the head. Restart one pointer at the head, move both one step at a time, and they meet at the start.

Real systems: cycle detection is used to find loops in pointer graphs (garbage collectors, deadlock detection in "who waits for whom" chains) and in Pollard's rho factorisation and pseudo-random sequence analysis.`,
    `Kuch techniques lagbhag har linked-list interview problem hal karti hain:

1. **Fast aur slow pointers.** \`slow\` ek kadam aur \`fast\` do kadam chalao. Jab fast ant tak pahunche, slow **beech** mein hota hai. Agar **cycle** hai, fast aakhir mein slow ko lap karke milta hai (Floyd ka tortoise aur hare), visited nodes ke set ki jagah O(1) memory mein.
2. **k ka gap.** Ek pointer ko k kadam aage le jao, phir dono saath chalao: jab aage wala ant chhoota hai, peeche wala **ant se k** par hota hai. Ek pass, lambai ki zaroorat nahi.
3. Output list banane ke liye **dummy head + tail pointer**: sorted lists merge karna, partition, duplicates hatana.
4. List ka **ek hissa ulto** teen-pointer loop se, phir tukdon ko jodo: palindromes, reorder, positions ke beech ulatna, pairs swap karna.
5. **Digits nodes ke roop mein**: bade numbers ko digit dar digit carry ke saath jodna (arbitrary-precision arithmetic aise hi kaam karta hai).

**Floyd ki cycle start trick kyun chalti hai.** Maano cycle se pehle ki poonchh ki lambai a hai aur cycle ki lambai L. Jab slow aur fast milte hain, slow a + b chala aur fast 2(a + b), aur extra a + b poore laps ki ginti hai. To milan bindu se a kadam aur chalne par theek cycle start aata hai, aur a head se bhi doori hai. Ek pointer ko head par dobara shuru karo, dono ko ek-ek kadam chalao, wo start par milenge.

Asli systems: cycle detection pointer graphs mein loops dhoondhne mein use hota hai (garbage collectors, "kaun kiska intezaar kar raha hai" chains mein deadlock detection) aur Pollard's rho factorisation aur pseudo-random sequences ke analysis mein.`),

  h('Fast and slow pointers', 'Fast aur slow pointers'),
  ex('Middle node and cycle detection', 'Beech ka node aur cycle detection', c`class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next

def build(values, pos=-1):            # pos: index the tail links back to (-1 = no cycle)
    nodes = [ListNode(v) for v in values]
    for a, b in zip(nodes, nodes[1:]):
        a.next = b
    if pos >= 0:
        nodes[-1].next = nodes[pos]
    return nodes[0] if nodes else None

def middle(head):
    slow = fast = head
    while fast and fast.next:
        slow = slow.next
        fast = fast.next.next
    return slow

def cycle_start(head):
    slow = fast = head
    while fast and fast.next:
        slow, fast = slow.next, fast.next.next
        if slow is fast:               # they met inside the cycle
            slow = head
            while slow is not fast:    # walk a steps from both places
                slow, fast = slow.next, fast.next
            return slow
    return None

print(middle(build([1, 2, 3, 4, 5])).val, middle(build([1, 2, 3, 4])).val)
print(cycle_start(build([3, 2, 0, -4], 1)).val, cycle_start(build([1, 2])))`,
    `- For 5 nodes, slow stops on the 3rd; for 4 nodes on the 3rd too (the **second** middle). Using \`while fast.next and fast.next.next\` instead gives the first middle.
- \`slow is fast\` compares node identity, not values (two nodes may hold equal values).
- After the meeting, restarting slow at the head and moving both one step at a time meets at the node where the cycle begins (value 2 here).`,
    `- 5 nodes ke liye slow 3rd par rukta hai; 4 nodes ke liye bhi 3rd par (**doosra** middle). \`while fast.next and fast.next.next\` likhne se pehla middle milta hai.
- \`slow is fast\` node ki pehchaan compare karta hai, values nahi (do nodes ki values barabar ho sakti hain).
- Milne ke baad slow ko head par dobara shuru karke dono ko ek-ek kadam chalane se wo us node par milte hain jahan cycle shuru hoti hai (yahan value 2).`),
  ex('Merge two sorted lists with a dummy head', 'Dummy head se do sorted lists merge karo', c`class ListNode:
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
        if a.val <= b.val:            # <= keeps the merge stable
            tail.next, a = a, a.next
        else:
            tail.next, b = b, b.next
        tail = tail.next
    tail.next = a or b                # attach whatever is left, in one step
    return dummy.next

print(to_list(merge(build([1, 2, 4]), build([1, 3, 4]))))`,
    `- No new nodes are created: we relink the existing ones, so the extra space is O(1).
- \`tail\` always points at the last node of the output, so appending is O(1).
- When one list is empty the other is already sorted, so it is attached whole.`,
    `- Koi naya node nahi banta: maujooda nodes dobara jode jaate hain, isliye extra space O(1).
- \`tail\` hamesha output ke aakhri node par hota hai, isliye append O(1) hai.
- Jab ek list khaali ho, doosri pehle se sorted hai, isliye poori jod di jaati hai.`),
  tip(`In these exercises a list with a cycle is given to the tests as [values, pos]: the tail links back to the node at index pos (−1 means no cycle). Your function still receives a normal head node.`,
    `In exercises mein cycle wali list tests ko [values, pos] ke roop mein di jaati hai: tail index pos wale node se judti hai (−1 matlab cycle nahi). Tumhara function phir bhi normal head node paata hai.`),
  warn(`Never loop with \`while head:\` on a list that may have a cycle: it never ends. Use the fast/slow loop, which stops at the end or at the meeting point.`,
    `Jis list mein cycle ho sakti hai us par kabhi \`while head:\` loop mat chalao: wo kabhi khatam nahi hota. Fast/slow loop use karo, jo ant ya milan bindu par rukta hai.`),

  quiz(
    mcq('Slow moves 1, fast moves 2. Where is slow when fast reaches the end?', 'Slow 1 chalta hai, fast 2. Fast ant par ho to slow kahan?', [['At the middle', 'Beech mein'], ['At the start', 'Shuru mein'], ['One from the end', 'Ant se ek pehle']], 0, 'It covered half the distance.', 'Usne aadhi doori tay ki.'),
    mcq('Extra memory of Floyd\'s cycle detection?', 'Floyd ki cycle detection ki extra memory?', ['O(1)', 'O(n)', 'O(log n)'], 0, 'Two pointers only.', 'Sirf do pointers.'),
    mcq('To remove the n-th node from the end in one pass…', 'Ek pass mein ant se n-va node hatane ke liye…', [['Keep two pointers n apart', 'Do pointers n ki doori par rakho'], ['Sort the list', 'List sort karo'], ['Reverse twice', 'Do baar ulto']], 0, 'When the front hits the end, the back is in place.', 'Jab aage wala ant chhoota hai, peeche wala sahi jagah hota hai.'),
    mcq('Why compare nodes with `is` in cycle detection?', 'Cycle detection mein nodes ko `is` se kyun compare karte hain?', [['Different nodes may hold equal values', 'Alag nodes ki values barabar ho sakti hain'], ['It is faster to type', 'Likhna tez hai'], ['== does not work on objects', '== objects par kaam nahi karta']], 0, 'We need the same node, not the same value.', 'Same node chahiye, same value nahi.'),
    out('a = [1, 2, 3, 4, 5, 6]\nslow = fast = 0\nwhile fast + 1 < len(a):\n    slow += 1\n    fast += 2\nprint(a[slow])', '4', 'The second middle of an even-length list.', 'Even lambai ki list ka doosra middle.'),
  ),

  h('Practice: fast/slow pointers and cycles', 'Practice: fast/slow pointers aur cycles'),
  fn({ en: 'Return the middle node (the second middle when the length is even). The test reads the list from the node you return.', hi: 'Beech ka node return karo (lambai even ho to doosra middle). Test tumhare return kiye node se list padhta hai.', sig: 'middle_node(head)', one: true, io: 'L', out: 'L',
    sol: c`def middle_node(head):
    slow = fast = head
    while fast and fast.next:
        slow, fast = slow.next, fast.next.next
    return slow`, gen: 'rand_list(R, R.randint(1, 10))', ex: ['middle_node([-1, -8, -2, -19, -4, -10, 4]) == [-19, -4, -10, 4]', 'middle_node([12, -1, -20, 13]) == [-20, 13]'] }),
  fn({ en: 'Return the value of the **first** middle node (for 4 nodes, the 2nd). The list is non-empty.', hi: '**Pehle** middle node ki value return karo (4 nodes ke liye 2nd). List non-empty hai.', sig: 'first_middle(head)', one: true, io: 'L',
    sol: c`def first_middle(head):
    slow = fast = head
    while fast.next and fast.next.next:
        slow, fast = slow.next, fast.next.next
    return slow.val`, gen: 'rand_list(R, R.randint(1, 10))', ex: ['first_middle([1, 2, 3, 4]) == 2', 'first_middle([1, 2, 3]) == 2', 'first_middle([9]) == 9'] }),
  fn({ en: 'Return `True` if the list has a cycle. Use O(1) memory (fast/slow pointers).', hi: 'Agar list mein cycle hai to `True`. O(1) memory use karo (fast/slow pointers).', sig: 'has_cycle(head)', one: true, io: 'C', forbid: ['set'],
    sol: c`def has_cycle(head):
    slow = fast = head
    while fast and fast.next:
        slow, fast = slow.next, fast.next.next
        if slow is fast:
            return True
    return False`, gen: '(lambda a: [a, R.randint(-1, len(a) - 1)])(rand_list(R))', ex: ['has_cycle([[-15, -2, -15, 9, -6, 0, -18, 5, -15], 6]) is True', 'has_cycle([[-18, -15, -13], -1]) is False'] }),
  fn({ en: 'Return the node where the cycle begins, or `None` if there is no cycle. O(1) memory. (The test reports the index of the node you return, −1 for None.)', hi: 'Jis node par cycle shuru hoti hai wo return karo, cycle na ho to `None`. O(1) memory. (Test tumhare return kiye node ka index batata hai, None ke liye −1.)', sig: 'detect_cycle(head)', one: true, io: 'C', out: 'I', forbid: ['set'],
    sol: c`def detect_cycle(head):
    slow = fast = head
    while fast and fast.next:
        slow, fast = slow.next, fast.next.next
        if slow is fast:
            slow = head
            while slow is not fast:
                slow, fast = slow.next, fast.next
            return slow
    return None`, gen: '(lambda a: [a, R.randint(-1, len(a) - 1)])(rand_list(R))', ex: ['detect_cycle([[12, -7, -17, 7, -8, 13, -10, 13, 9, -4], 9]) == 9', 'detect_cycle([[9, -17, -16, 4, -5], 4]) == 4'] }),
  fn({ en: 'Return the number of nodes in the cycle, or 0 if there is no cycle.', hi: 'Cycle mein nodes ki ginti, cycle na ho to 0.', sig: 'cycle_length(head)', one: true, io: 'C',
    sol: c`def cycle_length(head):
    slow = fast = head
    while fast and fast.next:
        slow, fast = slow.next, fast.next.next
        if slow is fast:
            length, node = 1, slow.next
            while node is not slow:          # walk once around the loop
                length += 1
                node = node.next
            return length
    return 0`, gen: '(lambda a: [a, R.randint(-1, len(a) - 1)])(rand_list(R))', ex: ['cycle_length([[3, 2, 0, -4], 1]) == 3', 'cycle_length([[1, 2, 3], -1]) == 0'] }),
  fn({ en: 'If the list has a cycle, break it by setting the last node\'s `next` to `None` so the list becomes a normal list with all nodes. Return the head.', hi: 'Agar list mein cycle hai to aakhri node ka `next` `None` karke use todo taaki list saare nodes wali normal list ban jaaye. Head return karo.', sig: 'remove_cycle(head)', one: true, io: 'C', out: 'L',
    sol: c`def remove_cycle(head):
    slow = fast = head
    while fast and fast.next:
        slow, fast = slow.next, fast.next.next
        if slow is fast:
            slow = head
            while slow is not fast:
                slow, fast = slow.next, fast.next
            start = slow                     # find the node that points back to the start
            node = start
            while node.next is not start:
                node = node.next
            node.next = None
            break
    return head`, gen: '(lambda a: [a, R.randint(-1, len(a) - 1)])(rand_list(R, R.randint(1, 10)))', ex: ['remove_cycle([[3, 2, 0, -4], 1]) == [3, 2, 0, -4]', 'remove_cycle([[1, 2], 0]) == [1, 2]', 'remove_cycle([[5], 0]) == [5]'] }),
  fn({ en: 'Remove the n-th node from the end (1 ≤ n ≤ length) in one pass and return the head.', hi: 'Ant se n-va node (1 ≤ n ≤ length) ek pass mein hatao aur head return karo.', sig: 'remove_nth_from_end(head, n)', io: 'L', out: 'L',
    sol: c`def remove_nth_from_end(head, n):
    dummy = ListNode(0, head)
    front = back = dummy
    for _ in range(n):
        front = front.next               # front is n nodes ahead
    while front.next:
        front, back = front.next, back.next
    back.next = back.next.next           # back is just before the target
    return dummy.next`, gen: '(lambda a: (a, R.randint(1, len(a))))(rand_list(R, R.randint(1, 9)))', ex: ['remove_nth_from_end([-5, 6, -6, -4, -14, 3], 1) == [-5, 6, -6, -4, -14]', 'remove_nth_from_end([11, 1, 4, 9], 3) == [11, 4, 9]'] }),
  fn({ en: 'Return the value of the k-th node from the end (k = 1 is the last node), in one pass. Assume 1 ≤ k ≤ length.', hi: 'Ant se k-ve node ki value (k = 1 aakhri node), ek pass mein. Maano 1 ≤ k ≤ length.', sig: 'kth_from_end(head, k)', io: 'L',
    sol: c`def kth_from_end(head, k):
    front = back = head
    for _ in range(k):
        front = front.next
    while front:
        front, back = front.next, back.next
    return back.val`, gen: '(lambda a: (a, R.randint(1, len(a))))(rand_list(R, R.randint(1, 9)))', ex: ['kth_from_end([1, 2, 3, 4, 5], 2) == 4', 'kth_from_end([7], 1) == 7'] }),
  fn({ en: 'Return `True` if the values read the same forwards and backwards. Aim for O(1) extra space: find the middle, reverse the second half, compare.', hi: 'Agar values aage aur peeche se same padhi jaayen to `True`. O(1) extra space ka lakshya: middle dhoondho, doosra aadha ulto, compare karo.', sig: 'is_palindrome_list(head)', one: true, io: 'L',
    sol: c`def is_palindrome_list(head):
    slow = fast = head
    while fast and fast.next:
        slow, fast = slow.next, fast.next.next
    prev = None
    while slow:                          # reverse the second half
        slow.next, prev, slow = prev, slow, slow.next
    left, right = head, prev
    while right:
        if left.val != right.val:
            return False
        left, right = left.next, right.next
    return True`, gen: 'R.choice([rand_list(R, lo=0, hi=2, nmax=7), (lambda a: a + a[::-1][R.randint(0, 1):])(rand_list(R, lo=0, hi=3, nmax=4))])', ex: ['is_palindrome_list([1, 1, 1, 0, 0, 1, 1, 1]) is True', 'is_palindrome_list([1, 0, 1, 0, 1, 1, 1]) is False'] }),
  fn({ en: 'Two lists may merge into a shared tail. Write `get_intersection_node(headA, headB)` returning the first shared **node** (or `None`) in O(1) memory: walk A then B, and B then A; the pointers meet at the junction after at most lenA + lenB steps. The test builds the lists from (onlyA, onlyB, shared) and reports the index of your node in list A (−1 for None).', hi: 'Do lists ek shared tail mein mil sakti hain. `get_intersection_node(headA, headB)` likho jo pehla shared **node** (ya `None`) O(1) memory mein return kare: A phir B chalo, aur B phir A; pointers zyada se zyada lenA + lenB kadmon mein milan par milte hain. Test lists (onlyA, onlyB, shared) se banata hai aur list A mein tumhare node ka index batata hai (None ke liye −1).', sig: 'run(only_a, only_b, shared)', forbid: ['set'],
    starter: NODE + c`
def get_intersection_node(headA, headB):
    pass


# test helper: builds A = only_a + shared and B = only_b + shared (the shared nodes are the same objects)
def run(only_a, only_b, shared):
    def chain(values, tail):
        for v in reversed(values):
            tail = ListNode(v, tail)
        return tail
    common = chain(shared, None)
    a, b = chain(only_a, common), chain(only_b, common)
    node, i = a, 0
    found = get_intersection_node(a, b)
    while node is not None:
        if node is found:
            return i
        node, i = node.next, i + 1
    return -1 if found is None else "a node that is not in list A"
`,
    sol: NODE + c`
def get_intersection_node(headA, headB):
    p, q = headA, headB
    while p is not q:
        p = p.next if p else headB
        q = q.next if q else headA
    return p                             # the junction, or None when both reach the end


def run(only_a, only_b, shared):
    def chain(values, tail):
        for v in reversed(values):
            tail = ListNode(v, tail)
        return tail
    common = chain(shared, None)
    a, b = chain(only_a, common), chain(only_b, common)
    node, i = a, 0
    found = get_intersection_node(a, b)
    while node is not None:
        if node is found:
            return i
        node, i = node.next, i + 1
    return -1 if found is None else "a node that is not in list A"`, gen: '(rand_list(R, lo=1, hi=5, nmax=5), rand_list(R, lo=1, hi=5, nmax=5), rand_list(R, lo=1, hi=5, nmax=4))', ex: ['run([2, 4, 3, 5, 1], [2, 5, 5, 3, 5], [1, 4, 2, 5]) == 5', 'run([1], [3, 2, 5, 1, 1], []) == -1'] }),

  h('Practice: building output lists', 'Practice: output lists banana'),
  fn({ en: 'Merge two sorted lists into one sorted list by relinking nodes. Return the head.', hi: 'Do sorted lists ko nodes dobara jodkar ek sorted list mein merge karo. Head return karo.', sig: 'merge_two_lists(a, b)', io: 'LL', out: 'L', forbid: ['sorted', 'sort'],
    sol: c`def merge_two_lists(a, b):
    dummy = tail = ListNode()
    while a and b:
        if a.val <= b.val:
            tail.next, a = a, a.next
        else:
            tail.next, b = b, b.next
        tail = tail.next
    tail.next = a or b
    return dummy.next`, gen: '(sorted(rand_list(R, lo=0, hi=9, nmax=6)), sorted(rand_list(R, lo=0, hi=9, nmax=6)))', ex: ['merge_two_lists([6], [1, 2, 6, 6, 7, 7]) == [1, 2, 6, 6, 6, 7, 7]', 'merge_two_lists([3], [1, 1, 8]) == [1, 1, 3, 8]'] }),
  fn({ en: 'The list is sorted. Delete **every** value that appears more than once, keeping only values that were unique. Return the head.', hi: 'List sorted hai. Jo value ek se zyada baar aaye use **poori tarah** hatao, sirf unique values rakho. Head return karo.', sig: 'delete_all_duplicates(head)', one: true, io: 'L', out: 'L',
    sol: c`def delete_all_duplicates(head):
    dummy = ListNode(0, head)
    prev = dummy
    while prev.next:
        cur = prev.next
        if cur.next and cur.next.val == cur.val:
            while cur.next and cur.next.val == cur.val:
                cur = cur.next
            prev.next = cur.next          # drop the whole run
        else:
            prev = cur
    return dummy.next`, gen: 'sorted(rand_list(R, lo=0, hi=5))', ex: ['delete_all_duplicates([0, 1, 2, 3, 3, 4, 5, 5, 5, 5]) == [0, 1, 2, 4]', 'delete_all_duplicates([0, 0, 1, 1, 2, 2, 3, 3]) == []'] }),
  fn({ en: 'Rearrange so that all nodes with value < x come before nodes with value ≥ x, keeping the original relative order inside each part. Return the head.', hi: 'Aise sajao ki value < x wale saare nodes value ≥ x walon se pehle aayen, har hisse ke andar asli kram rakhte hue. Head return karo.', sig: 'partition_list(head, x)', io: 'L', out: 'L',
    sol: c`def partition_list(head, x):
    small = s_tail = ListNode()
    big = b_tail = ListNode()
    while head:
        if head.val < x:
            s_tail.next = head
            s_tail = head
        else:
            b_tail.next = head
            b_tail = head
        head = head.next
    b_tail.next = None                   # important: cut the old link
    s_tail.next = big.next
    return small.next`, gen: '(rand_list(R, lo=0, hi=9), R.randint(0, 9))', ex: ['partition_list([6, 4, 1, 9, 3, 7, 4], 4) == [1, 3, 6, 4, 9, 7, 4]', 'partition_list([0, 6, 2, 7], 7) == [0, 6, 2, 7]'] }),
  fn({ en: 'Group the nodes at odd positions (1st, 3rd, …) first, followed by the nodes at even positions, keeping order within each group. O(1) extra space. Return the head.', hi: 'Odd positions (1st, 3rd, …) ke nodes pehle, phir even positions ke nodes, har group mein kram rakhte hue. O(1) extra space. Head return karo.', sig: 'odd_even_list(head)', one: true, io: 'L', out: 'L',
    sol: c`def odd_even_list(head):
    if head is None:
        return None
    odd, even = head, head.next
    even_head = even
    while even and even.next:
        odd.next = even.next
        odd = odd.next
        even.next = odd.next
        even = even.next
    odd.next = even_head
    return head`, gen: 'rand_list(R)', ex: ['odd_even_list([8, 19, 0, 14, 15, -18]) == [8, 0, 15, 19, 14, -18]', 'odd_even_list([-16, -19, 1]) == [-16, 1, -19]'] }),
  fn({ en: 'Rotate the list to the right by k places (k can be larger than the length). Return the new head.', hi: 'List ko k jagah right rotate karo (k lambai se bada ho sakta hai). Naya head return karo.', sig: 'rotate_right(head, k)', io: 'L', out: 'L',
    sol: c`def rotate_right(head, k):
    if head is None:
        return None
    n, tail = 1, head
    while tail.next:
        tail, n = tail.next, n + 1
    k %= n
    if k == 0:
        return head
    tail.next = head                     # close the ring, then cut it at the right place
    new_tail = head
    for _ in range(n - k - 1):
        new_tail = new_tail.next
    new_head = new_tail.next
    new_tail.next = None
    return new_head`, gen: '(rand_list(R), R.randint(0, 25))', ex: ['rotate_right([3, 6, -13, 8, 12, 4], 25) == [4, 3, 6, -13, 8, 12]', 'rotate_right([17, 10, 0], 23) == [10, 0, 17]'] }),
  fn({ en: 'Swap every two adjacent nodes (by relinking, not by swapping values). Return the head.', hi: 'Har do padosi nodes swap karo (links badalkar, values swap karke nahi). Head return karo.', sig: 'swap_pairs(head)', one: true, io: 'L', out: 'L',
    sol: c`def swap_pairs(head):
    dummy = ListNode(0, head)
    prev = dummy
    while prev.next and prev.next.next:
        a, b = prev.next, prev.next.next
        prev.next, a.next, b.next = b, b.next, a
        prev = a
    return dummy.next`, gen: 'rand_list(R)', ex: ['swap_pairs([-4, 10, -18, 6, 18, 2]) == [10, -4, 6, -18, 2, 18]', 'swap_pairs([-1, -3, -17]) == [-3, -1, -17]'] }),
  fn({ en: 'Reverse the nodes from position left to position right (1-based, inclusive) in one pass. Return the head.', hi: 'Position left se right (1-based, inclusive) tak ke nodes ek pass mein ulto. Head return karo.', sig: 'reverse_between(head, left, right)', io: 'L', out: 'L',
    sol: c`def reverse_between(head, left, right):
    dummy = ListNode(0, head)
    before = dummy
    for _ in range(left - 1):
        before = before.next
    cur = before.next
    for _ in range(right - left):        # move cur.next to the front of the reversed part
        nxt = cur.next
        cur.next = nxt.next
        nxt.next = before.next
        before.next = nxt
    return dummy.next`, gen: '(lambda a: (lambda l: (a, l, R.randint(l, len(a))))(R.randint(1, len(a))))(rand_list(R, R.randint(1, 9)))', ex: ['reverse_between([13, 8, 14, -5, -13], 5, 5) == [13, 8, 14, -5, -13]', 'reverse_between([-11, -20], 1, 1) == [-11, -20]'] }),
  fn({ en: 'Reorder L0, L1, …, Ln into L0, Ln, L1, Ln−1, L2, … **in place** (return nothing). Find the middle, reverse the second half, then interleave.', hi: 'L0, L1, …, Ln ko **jagah par** L0, Ln, L1, Ln−1, L2, … mein badlo (kuch return mat karo). Middle dhoondho, doosra aadha ulto, phir baari-baari jodo.', sig: 'reorder_list(head)', one: true, io: 'L', mutate: 0,
    sol: c`def reorder_list(head):
    if head is None:
        return
    slow = fast = head
    while fast.next and fast.next.next:
        slow, fast = slow.next, fast.next.next
    second, slow.next = slow.next, None  # split after the first middle
    prev = None
    while second:
        second.next, prev, second = prev, second, second.next
    first, second = head, prev
    while second:
        nxt1, nxt2 = first.next, second.next
        first.next, second.next = second, nxt1
        first, second = nxt1, nxt2`, gen: 'rand_list(R)', ex: ['reorder_list([-11, -9, 5, 2, 1, -18]) == [-11, -18, -9, 1, 5, 2]', 'reorder_list([6, 19, 6, 6]) == [6, 6, 19, 6]'] }),
  fn({ en: 'Delete the middle node (index n // 2, 0-based) and return the head. A one-node list becomes empty.', hi: 'Beech ka node (index n // 2, 0-based) delete karo aur head return karo. Ek node ki list khaali ho jaati hai.', sig: 'delete_middle(head)', one: true, io: 'L', out: 'L',
    sol: c`def delete_middle(head):
    if head.next is None:
        return None
    slow, fast = head, head.next.next    # slow stops just before the middle
    while fast and fast.next:
        slow, fast = slow.next, fast.next.next
    slow.next = slow.next.next
    return head`, gen: 'rand_list(R, R.randint(1, 10))', ex: ['delete_middle([6, -14, 10, 14, 2, 1, 7]) == [6, -14, 10, 2, 1, 7]', 'delete_middle([-6, 11, 17, 3]) == [-6, 11, 3]'] }),

  h('Practice: numbers and values along the list', 'Practice: list par numbers aur values'),
  fn({ en: 'Two non-negative numbers are stored with their digits in **reverse** order (ones digit first). Return their sum as a list in the same format.', hi: 'Do non-negative numbers apne digits **ulte** kram mein rakhte hain (ones digit pehle). Unka jod usi format ki list mein return karo.', sig: 'add_two_numbers(a, b)', io: 'LL', out: 'L',
    sol: c`def add_two_numbers(a, b):
    dummy = tail = ListNode()
    carry = 0
    while a or b or carry:
        total = carry + (a.val if a else 0) + (b.val if b else 0)
        carry, digit = divmod(total, 10)
        tail.next = ListNode(digit)
        tail = tail.next
        a = a.next if a else None
        b = b.next if b else None
    return dummy.next`, gen: '([int(d) for d in str(R.randint(0, 10**R.randint(1, 8)))[::-1]], [int(d) for d in str(R.randint(0, 10**R.randint(1, 8)))[::-1]])', ex: ['add_two_numbers([9, 4, 5, 8, 3, 6, 9], [2]) == [1, 5, 5, 8, 3, 6, 9]', 'add_two_numbers([0, 0, 2], [0, 1]) == [0, 1, 2]'] }),
  fn({ en: 'Same as before but the digits are stored **most significant first**. Return the sum in the same format (no leading zeros except for 0 itself). Use stacks or reverse the lists.', hi: 'Pehle jaisa, lekin digits **sabse significant pehle** rakhe hain. Jod usi format mein return karo (0 ke alawa aage zeros nahi). Stacks use karo ya lists ulto.', sig: 'add_two_numbers_ii(a, b)', io: 'LL', out: 'L',
    sol: c`def add_two_numbers_ii(a, b):
    s1, s2 = [], []
    while a:
        s1.append(a.val); a = a.next
    while b:
        s2.append(b.val); b = b.next
    head, carry = None, 0
    while s1 or s2 or carry:
        total = carry + (s1.pop() if s1 else 0) + (s2.pop() if s2 else 0)
        carry, digit = divmod(total, 10)
        head = ListNode(digit, head)         # build from the back
    return head`, gen: '([int(d) for d in str(R.randint(0, 10**R.randint(1, 8)))], [int(d) for d in str(R.randint(0, 10**R.randint(1, 8)))])', ex: ['add_two_numbers_ii([7], [3, 8, 1, 7, 0, 3, 8]) == [3, 8, 1, 7, 0, 4, 5]', 'add_two_numbers_ii([3, 9], [8, 8, 7]) == [9, 2, 6]'] }),
  fn({ en: 'For an even-length list, node i and node n − 1 − i are twins. Return the maximum twin sum. Reverse the second half and walk both halves together.', hi: 'Even lambai ki list mein node i aur node n − 1 − i twins hain. Maximum twin sum return karo. Doosra aadha ulto aur dono aadhon par saath chalo.', sig: 'pair_sum(head)', one: true, io: 'L',
    sol: c`def pair_sum(head):
    slow = fast = head
    while fast and fast.next:
        slow, fast = slow.next, fast.next.next
    prev = None
    while slow:
        slow.next, prev, slow = prev, slow, slow.next
    best = 0
    while prev:
        best = max(best, head.val + prev.val)
        head, prev = head.next, prev.next
    return best`, gen: '[R.randint(1, 20) for _ in range(2 * R.randint(1, 5))]', ex: ['pair_sum([15, 16, 10, 18, 13, 15, 5, 18, 16, 10]) == 32', 'pair_sum([14, 16, 18, 16, 10, 11]) == 34'] }),
  fn({ en: 'Swap the **values** of the k-th node from the start and the k-th node from the end (1-based). Return the head.', hi: 'Shuru se k-ve node aur ant se k-ve node (1-based) ki **values** swap karo. Head return karo.', sig: 'swap_nodes(head, k)', io: 'L', out: 'L',
    sol: c`def swap_nodes(head, k):
    first = head
    for _ in range(k - 1):
        first = first.next
    front, second = first, head          # gap trick for the k-th from the end
    while front.next:
        front, second = front.next, second.next
    first.val, second.val = second.val, first.val
    return head`, gen: '(lambda a: (a, R.randint(1, len(a))))(rand_list(R, R.randint(1, 9)))', ex: ['swap_nodes([-1, -19, 14, -13, -2], 2) == [-1, -13, 14, -19, -2]', 'swap_nodes([-14, 15, 6], 3) == [6, 15, -14]'] }),
  fn({ en: 'Remove every node that has a node with a **strictly greater** value anywhere to its right. Return the head. (Reverse, keep a running maximum, reverse back.)', hi: 'Har wo node hatao jiske right mein kahin **strictly badi** value wala node ho. Head return karo. (Ulto, running maximum rakho, wapas ulto.)', sig: 'remove_nodes(head)', one: true, io: 'L', out: 'L',
    sol: c`def remove_nodes(head):
    def reverse(node):
        prev = None
        while node:
            node.next, prev, node = prev, node, node.next
        return prev
    head = reverse(head)
    cur = head
    while cur and cur.next:
        if cur.next.val < cur.val:       # smaller than something to its (original) right
            cur.next = cur.next.next
        else:
            cur = cur.next
    return reverse(head)`, gen: 'rand_list(R, lo=1, hi=9)', ex: ['remove_nodes([3, 6, 8, 5, 8, 8, 5, 3, 3]) == [8, 8, 8, 5, 3, 3]', 'remove_nodes([7, 1, 3, 7, 2, 7]) == [7, 7, 7]'] }),
  fn({ en: 'For each node, find the value of the first node after it with a strictly larger value (0 if none). Return the answers as a Python list. Use a stack of indices waiting for their answer.', hi: 'Har node ke liye uske baad pehle strictly badi value wale node ki value (na ho to 0). Jawab Python list mein. Apne jawab ka intezaar kar rahe indices ka stack use karo.', sig: 'next_larger_nodes(head)', one: true, io: 'L',
    sol: c`def next_larger_nodes(head):
    ans, stack, i = [], [], 0
    while head:
        ans.append(0)
        while stack and stack[-1][1] < head.val:
            ans[stack.pop()[0]] = head.val
        stack.append((i, head.val))
        head, i = head.next, i + 1
    return ans`, ref: c`def next_larger_nodes(head):
    vals = []
    while head:
        vals.append(head.val)
        head = head.next
    return [next((y for y in vals[i + 1:] if y > x), 0) for i, x in enumerate(vals)]`, gen: 'rand_list(R, lo=1, hi=9)', ex: ['next_larger_nodes([6, 7, 7, 3, 8, 1, 4, 8]) == [7, 8, 8, 8, 0, 4, 8, 0]', 'next_larger_nodes([5, 1, 1, 5]) == [0, 5, 5, 0]'] }),
  fn({ en: 'The list has distinct values; `nums` is a subset of them. Return the number of connected components: maximal runs of consecutive nodes whose values are all in `nums`.', hi: 'List ki values alag hain; `nums` unka subset hai. Connected components ki ginti: lagaatar nodes ke sabse lambe runs jinki saari values `nums` mein hon.', sig: 'num_components(head, nums)', io: 'L',
    sol: c`def num_components(head, nums):
    wanted = set(nums)
    count = 0
    while head:
        if head.val in wanted and (head.next is None or head.next.val not in wanted):
            count += 1                       # a run ends here
        head = head.next
    return count`, gen: '(lambda a: (a, R.sample(a, R.randint(0, len(a)))))(R.sample(range(15), R.randint(1, 9)))', ex: ['num_components([11, 3, 14, 0, 5, 4, 9], [11, 5, 9, 3, 14, 0]) == 2', 'num_components([10, 13, 8, 4, 7, 3], [7]) == 1'] }),
  fn({ en: 'A critical point is a node (not first or last) that is a strict local maximum or minimum. Return [min distance, max distance] between any two critical points (distance = difference of positions), or [−1, −1] if there are fewer than two.', hi: 'Critical point wo node hai (pehla ya aakhri nahi) jo strict local maximum ya minimum ho. Kinhi do critical points ke beech [min doori, max doori] (doori = positions ka farak), do se kam hon to [−1, −1].', sig: 'nodes_between_critical_points(head)', one: true, io: 'L',
    sol: c`def nodes_between_critical_points(head):
    first = last = None
    best = None
    prev, cur, i = head, head.next, 1
    while cur and cur.next:
        if (prev.val < cur.val > cur.next.val) or (prev.val > cur.val < cur.next.val):
            if first is None:
                first = i
            else:
                gap = i - last
                best = gap if best is None else min(best, gap)
            last = i
        prev, cur, i = cur, cur.next, i + 1
    return [-1, -1] if best is None else [best, last - first]`, gen: 'rand_list(R, R.randint(2, 10), lo=1, hi=5)', ex: ['nodes_between_critical_points([5, 1, 1, 5, 4, 2, 2, 3, 3, 3]) == [-1, -1]', 'nodes_between_critical_points([4, 1, 3, 4, 5, 2, 4]) == [1, 4]'] }),
);
