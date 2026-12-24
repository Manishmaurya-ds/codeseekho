// DSA › Priority queues and heaps › 1. Heaps from zero. Original lesson for CodeSeekho.
import { c, p, h, tip, warn, ex, quiz, mcq, out, fn, cls, prog, lesson } from '../kit.js';

const withRun = (stub, sol, runner) => ({
  starter: `${stub.trim()}\n\n\n# test helper: leave this part as it is\n${runner.trim()}\n`,
  sol: `${sol.trim()}\n\n\n${runner.trim()}`,
});
// a random valid min-heap as a list
export const HEAP = (n = 'R.randint(0, 15)', top = 40) => `(lambda a: [__import__("heapq").heapify(a), a][1])([R.randint(0, ${top}) for _ in range(${n})])`;

export default lesson('heaps', 'Priority queues and heaps from zero', 'Priority queues aur heaps shuru se',
  p(`In a hospital emergency room it's not "first come, first served". The patient who needs help **most urgently** is next, no matter when they arrived. New patients come in all the time. We need a container with two operations:

- **add** an item with a **key** (its priority),
- **remove the item with the smallest key**.

This is a **priority queue**. By convention a smaller number means "more urgent" (place 1 comes before place 2).

You use priority queues every day without noticing: the processes in your phone's operating system, packets in a router, the event list of a simulation or a game, route planning in a map app (Dijkstra), and the choice of the most probable next words in a language model (beam search).`,
    `Hospital ke emergency room mein "pehle aaya, pehle paaya" nahi chalta. Jise **sabse zyada zaroorat** hai wo agla, chahe kab aaya ho. Naye mareez aate rehte hain. Hamein aisa dabba chahiye jisme do operations hon:

- **add**: **key** (priority) ke saath item daalo,
- **sabse chhoti key wala item nikaalo**.

Yahi **priority queue** hai. Riwaaz se chhota number "zyada zaroori" (place 1, place 2 se pehle).

Tum roz bina jaane priority queues use karte ho: phone ke operating system ke processes, router mein packets, simulation ya game ki event list, map app ka route planning (Dijkstra), aur language model mein sabse probable agle shabd chunna (beam search).`),
  h('Two simple ways, and why they are slow', 'Do saade tareeke, aur wo dheeme kyun hain'),
  p(`| Method | add | smallest |
|---|---|---|
| unsorted list | O(1): just append | O(n): look at everything |
| sorted list | O(n): find the place and move | O(1): it's at the end |
| **heap** | **O(log n)** | **O(log n)** to remove, O(1) to look |

One of them does all the work when adding, the other when removing. For n items both need O(n²) in total. The heap finds the perfect compromise: it keeps the data **a little bit** sorted.

By the way: putting n items into a priority queue and taking them out again **sorts** them. With an unsorted list this is selection sort, with a sorted list it's insertion sort, and with a heap it's heap sort.`,
    `| Tareeka | add | sabse chhota |
|---|---|---|
| unsorted list | O(1): bas append | O(n): sab dekho |
| sorted list | O(n): jagah dhoondho aur sarkao | O(1): ant mein hai |
| **heap** | **O(log n)** | nikaalna **O(log n)**, dekhna O(1) |

Ek saara kaam add karte waqt karta hai, doosra nikaalte waqt. n items ke liye dono kul O(n²). Heap perfect samjhauta hai: data ko **thoda sa** sorted rakhta hai.

Waise: n items priority queue mein daalkar nikaalo to wo **sort** ho jaate hain. Unsorted list se ye selection sort hai, sorted list se insertion sort, aur heap se heap sort.`),
  h('The heap', 'Heap'),
  p(`A **binary heap** is a binary tree with two rules:

1. **Heap order**: every parent's key is ≤ the keys of its children. So the smallest key is at the root. (Between brothers and sisters there's no order!)
2. **Shape**: the tree is **complete**: all levels full, the last one filled from the left. So the height is only ⌊log₂ n⌋.

Because of the shape we need no links at all. Write the levels one after the other into a list: the children of index i are **2i + 1** and **2i + 2**, its parent is **(i − 1) // 2**.

**Add**: put the new item at the end of the list (the next free place in the last level). It may be too small for its place: swap it with its parent as long as it's smaller (**sift up**).

**Remove the smallest**: the root goes. Move the **last** item to the root, so the shape stays right. It's probably too big there: swap it with its **smaller** child as long as that child is smaller (**sift down**).

Both walk along one path: at most log₂ n steps. For a million items that's 20.`,
    `**Binary heap** do rules wala binary tree hai:

1. **Heap order**: har parent ki key ≤ uske children ki keys. Yaani sabse chhoti key root par. (Bhai-behen ke beech koi kram nahi!)
2. **Shape**: tree **complete** hai: saare levels bhare, aakhri left se bhara. Isliye height sirf ⌊log₂ n⌋.

Shape ki wajah se links chahiye hi nahi. Levels ek ke baad ek list mein likho: index i ke children **2i + 1** aur **2i + 2**, parent **(i − 1) // 2**.

**Add**: naya item list ke ant mein (aakhri level ki agli khaali jagah). Ho sakta hai apni jagah ke liye chhota ho: jab tak parent se chhota hai, swap karo (**sift up**).

**Sabse chhota nikaalo**: root jaata hai. **Aakhri** item root par laao, taaki shape sahi rahe. Wahan wo shayad bada hai: jab tak **chhota** child usse chhota hai, usse swap karo (**sift down**).

Dono ek raaste par chalte hain: zyada se zyada log₂ n kadam. Das lakh items ke liye 20.`),
  ex('A heap written by hand', 'Haath se likha heap', c`class MinHeap:
    def __init__(self):
        self._a = []

    def push(self, x):
        a = self._a
        a.append(x)
        i = len(a) - 1
        while i and a[i] < a[(i - 1) // 2]:                 # sift up
            up = (i - 1) // 2
            a[i], a[up] = a[up], a[i]
            i = up

    def pop(self):
        a = self._a
        smallest, last = a[0], a.pop()
        if a:
            a[0] = last                                     # the last item fills the hole
            i = 0
            while True:                                     # sift down
                child = 2 * i + 1
                if child + 1 < len(a) and a[child + 1] < a[child]:
                    child += 1                              # the smaller child
                if child >= len(a) or a[i] <= a[child]:
                    break
                a[i], a[child] = a[child], a[i]
                i = child
        return smallest

heap = MinHeap()
for x in [5, 3, 8, 1, 9, 2]:
    heap.push(x)
    print("push", x, heap._a)
print("pops:", [heap.pop() for _ in range(6)])`,
    `- Push 1: it is put at the end, below 5. It climbs over 5 and over 3 to the top.
- When popping, always compare with the **smaller** child. If the bigger one went up, it would stand above its smaller sibling: heap order broken.
- The list itself is not sorted. Only the order of the pops is.`,
    `- Push 1: ant mein, 5 ke neeche aata hai. Phir 5 aur 3 ke upar chadhkar sabse upar.
- Pop karte waqt hamesha **chhote** child se compare karo. Bada upar jaata to apne chhote sibling ke upar khada hota: heap order toota.
- List khud sorted nahi hai. Sirf pops ka kram sorted hai.`),
  h('Python has it: heapq', 'Python mein hai: heapq'),
  ex('The module heapq', 'Module heapq', c`import heapq

tasks = []                                     # an ordinary list
heapq.heappush(tasks, (2, "write report"))
heapq.heappush(tasks, (1, "call doctor"))
heapq.heappush(tasks, (3, "buy milk"))
print(tasks[0])                                # look at the smallest: index 0
print(heapq.heappop(tasks), len(tasks))

nums = [7, 2, 9, 4, 1]
heapq.heapify(nums)                            # turns any list into a heap, O(n)
print(nums)
print(heapq.heappushpop(nums, 5), heapq.heapreplace(nums, 0), nums)
print(heapq.nsmallest(2, nums), heapq.nlargest(2, nums))

biggest = [-x for x in [7, 2, 9]]              # a max-heap: store the negative numbers
heapq.heapify(biggest)
print(-heapq.heappop(biggest))`,
    `- \`heapq\` has no class. Its functions work on a normal list, and you must only change it with these functions.
- \`heappushpop(h, x)\` pushes first, then pops; \`heapreplace(h, x)\` pops first, then pushes. Both are faster than two calls.
- Tuples are compared from left to right. For equal priorities the second entry decides; add a counter there if the items themselves can't be compared.
- Python's heap is a **min**-heap. For the largest first, store negative numbers.`,
    `- \`heapq\` mein class nahi. Uski functions aam list par chalti hain, aur use sirf inhi functions se badalna chahiye.
- \`heappushpop(h, x)\` pehle push, phir pop; \`heapreplace(h, x)\` pehle pop, phir push. Dono do calls se tez.
- Tuples left se right compare hote hain. Barabar priority par doosri entry decide karti hai; items compare na ho sakein to wahan counter rakho.
- Python ka heap **min**-heap hai. Sabse bada pehle chahiye to negative numbers rakho.`),
  h('Building a heap in O(n)', 'O(n) mein heap banana'),
  p(`n pushes cost O(n log n). There's a better way if all items are known: take the list as it is and call *sift down* for all inner nodes, **from the last parent back to the root**. When a node's turn comes, both of its subtrees are already heaps.

Why only O(n)? Half of the nodes are leaves: no work. A quarter can sink 1 level, an eighth 2 levels, … Altogether at most n · (1/4 + 2/8 + 3/16 + …) = n steps. The sum 1/2 + 2/4 + 3/8 + 4/16 + … is exactly 2: write it as (1/2 + 1/4 + …) + (1/4 + 1/8 + …) + (1/8 + …) + … = 1 + 1/2 + 1/4 + … = 2.`,
    `n pushes O(n log n). Saare items pata ho to behtar tareeka: list jaisi hai waisi lo aur saare andar ke nodes ke liye *sift down* chalao, **aakhri parent se root tak ulta**. Node ki baari aane par uske dono subtrees pehle se heap hain.

Sirf O(n) kyun? Aadhe nodes leaves: koi kaam nahi. Ek chauthai 1 level doob sakte hain, aathwa hissa 2 levels, … Kul zyada se zyada n · (1/4 + 2/8 + 3/16 + …) = n kadam. Jod 1/2 + 2/4 + 3/8 + 4/16 + … bilkul 2 hai: ise (1/2 + 1/4 + …) + (1/4 + 1/8 + …) + (1/8 + …) + … = 1 + 1/2 + 1/4 + … = 2 likho.`),
  tip(`Remember the three typical uses: *always the smallest next* (schedules, Dijkstra), *the k largest of a stream* (a min-heap with k elements), *merging sorted sources* (a heap with one element per source).`,
    `Teen aam use yaad rakho: *hamesha agla sabse chhota* (schedules, Dijkstra), *stream ke k sabse bade* (k elements ka min-heap), *sorted sources milaana* (har source ka ek element heap mein).`),
  warn(`A heap can't search. "Is 17 in it?" costs O(n), and "delete this item in the middle" isn't offered by \`heapq\`. We'll solve that later with lazy deletion and locators.`,
    `Heap mein khoj nahi hoti. "Kya 17 isme hai?" O(n) hai, aur "beech ka ye item hatao" \`heapq\` nahi deta. Baad mein lazy deletion aur locators se hal karenge.`),

  quiz(
    mcq('add 6, add 9, add 2, add 5, remove, add 1, add 8, remove, remove. Which keys come out?', 'add 6, add 9, add 2, add 5, remove, add 1, add 8, remove, remove. Kaunsi keys nikalti hain?', ['2, 1, 5', '1, 2, 5', '2, 5, 6', '6, 9, 2'], 0, 'Each time the smallest that is inside at that moment.', 'Har baar us waqt andar ka sabse chhota.'),
    mcq('How long does it take to remove the log n smallest entries from a heap with n entries?', 'n entries wale heap se log n sabse chhoti entries nikaalne mein kitna time?', ['O((log n)²)', 'O(log n)', 'O(n)', 'O(n log n)'], 0, 'log n removals, each O(log n).', 'log n removals, har ek O(log n).'),
    mcq('Where can the **third smallest** of many different keys stand in a heap?', 'Bahut alag keys mein se **teesri sabse chhoti** heap mein kahan ho sakti hai?', [['On level 1 or level 2', 'Level 1 ya level 2 par'], ['Only on level 1', 'Sirf level 1 par'], ['At the root', 'Root par'], ['Anywhere', 'Kahin bhi']], 0, 'All its ancestors are smaller, and there are only two smaller keys.', 'Uske saare ancestors chhote hain, aur sirf do chhoti keys hain.'),
    mcq('And the **largest** of different keys?', 'Aur alag keys mein **sabse badi**?', [['In any leaf', 'Kisi bhi leaf mein'], ['Always at the end of the list', 'Hamesha list ke ant mein'], ['On level 1', 'Level 1 par']], 0, 'It can\'t have children, because they would have to be larger.', 'Uske children nahi ho sakte, kyunki wo usse bade hone chahiye.'),
    mcq('A complete tree whose node number i (level by level) has the key i. Is it a heap?', 'Complete tree jiske node number i (level by level) ki key i hai. Kya heap hai?', [['Yes: every parent has a smaller number than its children', 'Haan: har parent ka number children se chhota'], ['No', 'Nahi'], ['Only for n < 8', 'Sirf n < 8 par']], 0, 'So a sorted list is always a heap. The reverse is not true.', 'Yaani sorted list hamesha heap hoti hai. Ulta sach nahi.'),
    mcq('Label the nodes of a tree with their preorder rank. When is it a heap?', 'Tree ke nodes par unka preorder rank likho. Kab heap hai?', [['Whenever its shape is complete: the order is always right', 'Jab bhi shape complete ho: kram hamesha sahi'], ['Never', 'Kabhi nahi'], ['Always, with any shape', 'Hamesha, koi bhi shape']], 0, 'In preorder the parent comes before its children.', 'Preorder mein parent children se pehle aata hai.'),
    mcq('Why does sift down never have to think about "there is a right child but no left child"?', 'Sift down ko "right child hai par left nahi" kyun nahi sochna padta?', [['The last level is filled from the left', 'Aakhri level left se bharta hai'], ['Because of the heap order', 'Heap order ki wajah se'], ['It is a mistake in the program', 'Program ki galti hai']], 0, 'The shape rule excludes it.', 'Shape rule ise rokta hai.'),
    mcq('A heap with 7 different keys. In which traversals can the keys come out completely sorted (up or down)?', '7 alag keys ka heap. Kin traversals mein keys poori sorted (badhti ya ghatti) aa sakti hain?', [['Preorder increasing, postorder decreasing; inorder never', 'Preorder badhte, postorder ghatte; inorder kabhi nahi'], ['Inorder increasing', 'Inorder badhte'], ['None of them', 'Kisi mein nahi'], ['All three', 'Teeno']], 0, 'Preorder: 1 2 3 4 5 6 7 with root 1, left tree {2, 3, 4}. In inorder the root would have to be in the middle, but it is the smallest.', 'Preorder: 1 2 3 4 5 6 7, root 1, left tree {2, 3, 4}. Inorder mein root beech mein hona chahiye, par wo sabse chhota hai.'),
    mcq('"Preorder of a heap always lists the keys in increasing order." The heap [1, 5, 2] shows:', '"Heap ka preorder hamesha keys badhte kram mein deta hai." Heap [1, 5, 2] dikhata hai:', [['It is wrong: 1 5 2', 'Galat hai: 1 5 2'], ['It is right', 'Sahi hai']], 0, 'And its postorder 5 2 1 is decreasing, but [1, 2, 5] gives 2 5 1: so "postorder is always decreasing" is wrong too.', 'Aur uska postorder 5 2 1 ghat-ta hai, par [1, 2, 5] 2 5 1 deta hai: yaani "postorder hamesha ghatta" bhi galat.'),
    mcq('An unsorted list remembers its present minimum. Which operations are O(1)?', 'Unsorted list apna abhi ka minimum yaad rakhti hai. Kaunse operations O(1) hain?', [['add and min; remove_min stays O(n)', 'add aur min; remove_min O(n) hi rehta hai'], ['all three', 'teeno'], ['only add', 'sirf add']], 0, 'After removing the minimum, the next one must be searched. If all three were O(1), we could sort by comparisons in O(n), which is impossible.', 'Minimum hatne ke baad agla dhoondhna padta hai. Teeno O(1) hote to comparisons se O(n) mein sort ho jaata, jo asambhav hai.'),
    mcq('A simulation always handles the event with the earliest time and adds new events for later. The right structure?', 'Simulation hamesha sabse pehle time wala event leta hai aur baad ke naye events jodta hai. Sahi structure?', [['A priority queue with the time as key', 'Priority queue, key time'], ['A stack', 'Stack'], ['A FIFO queue', 'FIFO queue']], 0, 'Events are not added in the order of their times.', 'Events apne time ke kram mein nahi judte.'),
    mcq('Someone builds a FIFO queue from a priority queue: each new item gets the key "present size of the queue". Does it work?', 'Koi priority queue se FIFO queue banata hai: har nayi item ki key "queue ka abhi ka size". Kya chalega?', [['No: add A (0), add B (1), remove A, add C (1): B and C have the same key', 'Nahi: A (0), B (1), A nikaalo, C (1): B aur C ki key same'], ['Yes', 'Haan']], 0, 'After two removals a later item could even get a smaller key. Use a counter that never goes down.', 'Do removals ke baad baad wali item ko chhoti key bhi mil sakti hai. Aisa counter use karo jo kabhi kam na ho.'),
    out('import heapq\na = [9, 4, 7, 1]\nheapq.heapify(a)\nheapq.heappush(a, 0)\nprint(heapq.heappop(a), heapq.heappop(a), a[0])', '0 1 4', 'The three smallest in order.', 'Teen sabse chhote kram mein.'),
  ),

  h('Practice: priority queues by hand', 'Practice: haath se priority queues'),
  cls({ name: 'UnsortedPQ', en: 'A priority queue as an **unsorted** list of (key, value). `add(k, v)` and `min()` in O(1): remember the smallest item; `remove_min()` in O(n); `size()`. Empty: `min` and `remove_min` raise `IndexError`. For equal keys the item added first counts as smaller.', hi: '(key, value) ki **unsorted** list se priority queue. `add(k, v)` aur `min()` O(1): sabse chhoti item yaad rakho; `remove_min()` O(n); `size()`. Khaali: `min` aur `remove_min` `IndexError` dete hain. Barabar keys par pehle judi item chhoti.', forbid: ['heapq', 'sorted', 'sort'],
    starter: c`class UnsortedPQ:
    def __init__(self):
        self._items = []
        self._best = None        # index of the smallest item
`,
    sol: c`class UnsortedPQ:
    def __init__(self):
        self._items = []
        self._best = None

    def size(self):
        return len(self._items)

    def add(self, k, v):
        self._items.append((k, v))
        if self._best is None or k < self._items[self._best][0]:
            self._best = len(self._items) - 1

    def min(self):
        if not self._items:
            raise IndexError("empty")
        return self._items[self._best]

    def remove_min(self):
        smallest = self.min()
        self._items.pop(self._best)
        self._best = None
        for i, (k, _) in enumerate(self._items):             # look for the new smallest
            if self._best is None or k < self._items[self._best][0]:
                self._best = i
        return smallest`,
    ops: '[[(), ("min",), ("add", 5, "a"), ("add", 9, "c"), ("add", 2, "b"), ("add", 7, "d"), ("min",), ("remove_min",), ("min",), ("remove_min",), ("remove_min",), ("remove_min",), ("remove_min",)]]', gen: '[()] + [R.choice([("add", R.randint(0, 6), i), ("add", R.randint(0, 6), i), ("min",), ("remove_min",), ("size",)]) for i in range(25)]' }),
  cls({ name: 'SortedPQ', en: 'A priority queue as a **sorted** Python list, with `remove_min` in O(1): keep the smallest at the **end**. `add(k, v)`, `min()`, `remove_min()`, `size()`; empty → `IndexError`; equal keys: first in, first out.', hi: '**Sorted** Python list se priority queue, `remove_min` O(1): sabse chhota **ant** mein rakho. `add(k, v)`, `min()`, `remove_min()`, `size()`; khaali → `IndexError`; barabar keys: pehle aaya, pehle gaya.', forbid: ['heapq', 'sorted', 'sort'],
    starter: c`class SortedPQ:
    def __init__(self):
        self._items = []        # keys fall from left to right
`,
    sol: c`class SortedPQ:
    def __init__(self):
        self._items = []

    def size(self):
        return len(self._items)

    def add(self, k, v):
        i = len(self._items)
        while i and self._items[i - 1][0] <= k:    # equal ones were here first: stay left of them
            i -= 1
        self._items.insert(i, (k, v))

    def min(self):
        return self._items[-1]                     # IndexError if empty

    def remove_min(self):
        return self._items.pop()`,
    ops: '[[(), ("remove_min",), ("add", 5, "a"), ("add", 9, "c"), ("add", 5, "b"), ("add", 7, "d"), ("min",), ("remove_min",), ("min",), ("remove_min",), ("remove_min",), ("remove_min",)]]', gen: '[()] + [R.choice([("add", R.randint(0, 6), i), ("add", R.randint(0, 6), i), ("min",), ("remove_min",), ("size",)]) for i in range(25)]' }),
  fn({ en: 'Is the list a min-heap?', hi: 'Kya list min-heap hai?', sig: 'is_min_heap(a)', one: true,
    sol: c`def is_min_heap(a):
    return all(a[(i - 1) // 2] <= a[i] for i in range(1, len(a)))`, gen: `R.choice([${HEAP()}, [R.randint(0, 6) for _ in range(R.randint(0, 5))]])`, n: 40, ex: ['is_min_heap([1, 5, 2, 7, 6, 3]) is True', 'is_min_heap([1, 5, 2, 4]) is False'] }),
  fn({ en: 'A heap has n entries in a list. Return three lists of **indices**: the order in which preorder, inorder and postorder visit the places.', hi: 'Heap ki n entries list mein hain. **Indices** ki teen lists return karo: preorder, inorder aur postorder kis kram mein jagahen dekhte hain.', sig: 'index_orders(n)', one: true,
    sol: c`def index_orders(n):
    pre, ino, post = [], [], []

    def walk(i):
        if i < n:
            pre.append(i)
            walk(2 * i + 1)
            ino.append(i)
            walk(2 * i + 2)
            post.append(i)

    walk(0)
    return pre, ino, post`, gen: 'R.randint(0, 20)', ex: ['index_orders(7) == ([0, 1, 3, 4, 2, 5, 6], [3, 1, 4, 0, 5, 2, 6], [3, 4, 1, 5, 6, 2, 0])'] }),
  fn({ en: 'A heap with n **different** keys: return all indices at which the j-th smallest key (j from 1) could stand. Two conditions: it has at most j − 1 ancestors, and at most n − j descendants.', hi: 'n **alag** keys ka heap: saare indices return karo jahan j-vi sabse chhoti key (j 1 se) ho sakti hai. Do sharten: zyada se zyada j − 1 ancestors, aur zyada se zyada n − j descendants.', sig: 'possible_places(n, j)',
    sol: c`def possible_places(n, j):
    def below(i):
        return 0 if i >= n else 1 + below(2 * i + 1) + below(2 * i + 2)

    places = []
    for i in range(n):
        ancestors = (i + 1).bit_length() - 1
        if ancestors <= j - 1 and below(i) - 1 <= n - j:
            places.append(i)
    return places`, ref: c`from itertools import permutations
def possible_places(n, j):
    found = set()
    for q in permutations(range(1, n + 1)):
        if all(q[(i - 1) // 2] < q[i] for i in range(1, n)):
            found.add(q.index(j))
    return sorted(found)`, gen: '(lambda n: (n, R.randint(1, n)))(R.randint(1, 7))', n: 10, ex: ['possible_places(7, 3) == [1, 2, 3, 4, 5, 6]', 'possible_places(5, 5) == [2, 3, 4]', 'possible_places(6, 1) == [0]'] }),
  fn({ en: 'The path from the root to node number n of a complete tree (counting from 1, so it is the **last** node of a tree with n nodes) as a string of `0` (left) and `1` (right). O(log n). Hint: write n in binary.', hi: 'Complete tree ke node number n (1 se ginti, yaani n nodes wale tree ka **aakhri** node) tak root se raasta, `0` (left) aur `1` (right) ki string. O(log n). Hint: n binary mein likho.', sig: 'path_to_last(n)', one: true,
    sol: c`def path_to_last(n):
    return bin(n)[3:]          # without "0b" and the leading 1`, ref: c`def path_to_last(n):
    way = ""
    while n > 1:
        way = str(n % 2) + way
        n //= 2
    return way`, gen: 'R.randint(1, 3000)', ex: ['path_to_last(12) == "100"', 'path_to_last(1) == ""'] }),

  h('Practice: sift up, sift down', 'Practice: sift up, sift down'),
  fn({ en: 'The list is a min-heap except that the item at index i may be too **small** for its place. Repair it in place with a loop (no recursion). The new list is checked.', hi: 'List min-heap hai, bas index i ki item apni jagah ke liye **chhoti** ho sakti hai. Loop se wahin theek karo (recursion nahi). Nayi list jaanchi jaati hai.', sig: 'sift_up(a, i)', mutate: 0, forbid: ['heapq'],
    sol: c`def sift_up(a, i):
    x = a[i]
    while i and x < a[(i - 1) // 2]:
        a[i] = a[(i - 1) // 2]            # the parent moves down
        i = (i - 1) // 2
    a[i] = x`, gen: `(lambda a: (lambda i: (a[:i] + [R.randint(-5, a[i])] + a[i + 1:], i))(R.randrange(len(a))))(${HEAP('R.randint(1, 15)')})`, ex: [] }),
  fn({ en: 'Now the item at index i may be too **large**. Repair in place with a loop: always go to the smaller child (for equal children the left one).', hi: 'Ab index i ki item **badi** ho sakti hai. Loop se wahin theek karo: hamesha chhote child ki taraf (barabar ho to left).', sig: 'sift_down(a, i)', mutate: 0, forbid: ['heapq'],
    sol: c`def sift_down(a, i):
    x, n = a[i], len(a)
    while 2 * i + 1 < n:
        child = 2 * i + 1
        if child + 1 < n and a[child + 1] < a[child]:
            child += 1
        if x <= a[child]:
            break
        a[i] = a[child]                   # the child moves up
        i = child
    a[i] = x`, gen: `(lambda a: (lambda i: (a[:i] + [R.randint(a[i], 60)] + a[i + 1:], i))(R.randrange(len(a))))(${HEAP('R.randint(1, 15)')})`, ex: [] }),
  fn({ en: 'Turn any list into a min-heap in place in O(n): sift down from the last parent to the root. Return the number of **swaps** (steps down) needed.', hi: 'Kisi bhi list ko O(n) mein wahin min-heap banao: aakhri parent se root tak sift down. Kitne **swaps** (neeche ke kadam) lage, return karo.', sig: 'build_heap_swaps(a)', one: true, forbid: ['heapq'],
    sol: c`def build_heap_swaps(a):
    swaps, n = 0, len(a)
    for start in reversed(range(n // 2)):
        i = start
        while 2 * i + 1 < n:
            child = 2 * i + 1
            if child + 1 < n and a[child + 1] < a[child]:
                child += 1
            if a[i] <= a[child]:
                break
            a[i], a[child] = a[child], a[i]
            swaps += 1
            i = child
    return swaps`, gen: '[R.randint(0, 30) for _ in range(R.randint(0, 16))]', ex: ['build_heap_swaps([5, 4, 3, 2, 1]) == 3', 'build_heap_swaps([1, 2, 3]) == 0'] }),
  fn({ en: 'Now with **n pushes** instead: count all swaps when the numbers are pushed one after the other into an empty heap. Which order is the worst? Compare with the previous exercise for 1000 falling numbers.', hi: 'Ab **n pushes** se: numbers ek-ek karke khaali heap mein push ho to saare swaps gino. Sabse bura kram kaunsa? 1000 ghatte numbers par pichle exercise se compare karo.', sig: 'push_swaps(nums)', one: true,
    sol: c`def push_swaps(nums):
    heap, swaps = [], 0
    for x in nums:
        heap.append(x)
        i = len(heap) - 1
        while i and heap[i] < heap[(i - 1) // 2]:
            up = (i - 1) // 2
            heap[i], heap[up] = heap[up], heap[i]
            i = up
            swaps += 1
    return swaps`, gen: 'R.choice([[R.randint(0, 30) for _ in range(R.randint(0, 16))], list(range(R.randint(1, 20), 0, -1))])', ex: ['push_swaps([3, 2, 1]) == 2', 'push_swaps([7, 6, 5, 4, 3, 2, 1]) == 10'] }),
  cls({ name: 'MinHeap', en: '**The complete heap.** `push(x)`, `peek()`, `pop()` (`IndexError` when empty), `size()`, `push_pop(x)`: push x, then pop the smallest, in **one** pass; `replace(x)`: pop the smallest, then push x, in one pass (`IndexError` when empty). `items()` → the list. Without `heapq`.', hi: '**Poora heap.** `push(x)`, `peek()`, `pop()` (khaali par `IndexError`), `size()`, `push_pop(x)`: x push, phir sabse chhota pop, **ek** pass mein; `replace(x)`: sabse chhota pop, phir x push, ek pass mein (khaali par `IndexError`). `items()` → list. `heapq` ke bina.', forbid: ['heapq', 'sorted', 'sort'],
    starter: c`class MinHeap:
    def __init__(self):
        self._a = []

    def items(self):
        return self._a[:]
`,
    sol: c`class MinHeap:
    def __init__(self):
        self._a = []

    def items(self):
        return self._a[:]

    def size(self):
        return len(self._a)

    def peek(self):
        return self._a[0]

    def _down(self, i):
        a, x = self._a, self._a[i]
        while 2 * i + 1 < len(a):
            child = 2 * i + 1
            if child + 1 < len(a) and a[child + 1] < a[child]:
                child += 1
            if x <= a[child]:
                break
            a[i] = a[child]
            i = child
        a[i] = x

    def push(self, x):
        a, i = self._a, len(self._a)
        a.append(x)
        while i and x < a[(i - 1) // 2]:
            a[i] = a[(i - 1) // 2]
            i = (i - 1) // 2
        a[i] = x

    def pop(self):
        smallest, last = self._a[0], self._a.pop()
        if self._a:
            self._a[0] = last
            self._down(0)
        return smallest

    def push_pop(self, x):
        if not self._a or x <= self._a[0]:
            return x                           # it would come out at once
        return self.replace(x)

    def replace(self, x):
        smallest = self._a[0]
        self._a[0] = x                         # the new one takes the free place at the root
        self._down(0)
        return smallest`,
    ops: '[[(), ("pop",), ("push", 5), ("push", 3), ("push", 8), ("push", 1), ("items",), ("push_pop", 0), ("push_pop", 4), ("items",), ("replace", 9), ("peek",), ("pop",), ("pop",), ("size",)]]',
    gen: '[()] + [R.choice([("push", R.randint(0, 20)), ("push", R.randint(0, 20)), ("pop",), ("peek",), ("push_pop", R.randint(0, 20)), ("replace", R.randint(0, 20)), ("items",)]) for _ in range(30)]' }),
  fn({ en: '**Report** all keys ≤ k in the heap `a` (any order) in time proportional to the size of the answer: don\'t look below a key that is too large, and don\'t remove anything.', hi: 'Heap `a` ki saari keys ≤ k **batao** (kram koi bhi), time jawab ke size ke anupaat mein: badi key ke neeche mat dekho, aur kuch hatao mat.', sig: 'keys_up_to(a, k)', mode: 'sorted',
    sol: c`def keys_up_to(a, k):
    found, stack = [], [0]
    while stack:
        i = stack.pop()
        if i < len(a) and a[i] <= k:
            found.append(a[i])
            stack += [2 * i + 1, 2 * i + 2]
    return found`, gen: `(${HEAP()}, R.randint(0, 40))`, ex: ['sorted(keys_up_to([1, 5, 2, 9, 6, 3], 5)) == [1, 2, 3, 5]'] }),
  fn({ en: '**Construct** a list with the 30 even numbers 2, 4, 6, …, 60 that is a min-heap and in which a push of 33 climbs exactly to a **child of the root**. Any correct list is accepted.', hi: '30 even numbers 2, 4, 6, …, 60 ki aisi list **banao** jo min-heap ho aur jisme 33 ka push bilkul **root ke child** tak chadhe. Koi bhi sahi list chalegi.', sig: 'run(k)', one: true, hint: ['The new item is number 31: its ancestors are the indices 14, 6, 2, 0. The keys at 14, 6 and 2 must be larger than 33, and so must everything below index 2.', 'Nayi item number 31: uske ancestors indices 14, 6, 2, 0. 14, 6 aur 2 ki keys 33 se badi honi chahiye, aur index 2 ke neeche ka sab bhi.'],
    ...withRun(c`def tricky_heap():
    pass`, c`def tricky_heap():
    even = list(range(2, 61, 2))
    heap = [None] * 30
    right = []                                     # all places in the right half
    queue = [2]
    for i in queue:
        if i < 30:
            right.append(i)
            queue += [2 * i + 1, 2 * i + 2]
    big = even[-len(right):]                       # the largest numbers, sorted, level by level
    for i, x in zip(right, big):
        heap[i] = x
    rest = iter(even[:-len(right)])
    for i in range(30):
        if heap[i] is None:
            heap[i] = next(rest)
    return heap`, c`def run(k):
    a = list(tricky_heap())
    if sorted(a) != list(range(2, 61, 2)):
        return "wrong numbers"
    if any(a[(i - 1) // 2] > a[i] for i in range(1, 30)):
        return "no heap"
    a.append(k)
    i = 30
    while i and a[i] < a[(i - 1) // 2]:
        up = (i - 1) // 2
        a[i], a[up] = a[up], a[i]
        i = up
    return i`), cases: '[33]', ex: ['run(33) == 2'] }),
  fn({ en: 'How many different min-heaps (as lists) can be made from n different keys? The root is fixed; choose which keys go to the left subtree.', hi: 'n alag keys se kitne alag min-heaps (lists) ban sakte hain? Root pakka; chuno kaunsi keys left subtree mein jaayen.', sig: 'count_heaps(n)', one: true,
    sol: c`from math import comb

def count_heaps(n):
    def size(i):
        return 0 if i >= n else 1 + size(2 * i + 1) + size(2 * i + 2)

    ways = 1
    for i in range(n):                          # at each node: split the rest of its subtree
        ways *= comb(size(i) - 1, size(2 * i + 1)) if size(i) > 1 else 1
    return ways`, ref: c`from itertools import permutations
def count_heaps(n):
    return sum(all(q[(i - 1) // 2] < q[i] for i in range(1, n)) for q in permutations(range(n)))`, gen: 'R.randint(1, 7)', n: 7, ex: ['count_heaps(3) == 2', 'count_heaps(7) == 80'] }),

  h('Practice: using a priority queue', 'Practice: priority queue ka use'),
  fn({ en: '**Sorting with a priority queue and a key.** `pq_sort(items, key)` returns the items ordered by `key(item)`; items with equal keys keep their order; the items themselves need not be comparable. If `key` is None, use the item itself. Use `heapq`, not `sort`.', hi: '**Priority queue aur key se sorting.** `pq_sort(items, key)` items ko `key(item)` ke kram mein deta hai; barabar keys apna kram rakhti hain; items khud compare hone layak zaroori nahi. `key` None ho to item khud. `heapq` use karo, `sort` nahi.', sig: 'run(items, how)', forbid: ['sorted', 'sort'],
    ...withRun(c`import heapq

def pq_sort(items, key=None):
    pass`, c`import heapq

def pq_sort(items, key=None):
    heap = []
    for number, item in enumerate(items):
        k = item if key is None else key(item)
        heapq.heappush(heap, (k, number, item))      # the number decides between equal keys
    return [heapq.heappop(heap)[2] for _ in range(len(heap))]`, c`def run(items, how):
    keys = {"none": None, "ones": lambda x: bin(x).count("1"), "last digit": lambda x: x % 10, "negative": lambda x: -x}
    return pq_sort(items, keys[how])`), gen: '([R.randint(0, 60) for _ in range(R.randint(0, 12))], R.choice(["none", "ones", "last digit", "negative"]))', ex: ['run([5, 4, 3, 8, 7], "ones") == [4, 8, 5, 3, 7]', 'run([3, 1, 2], "none") == [1, 2, 3]'] }),
  cls({ name: 'MaxPQ', en: '**An adapter.** The class `MinPQ` is given (you may not look inside it, only use its methods). Write `MaxPQ` with `add(k, v)`, `max()`, `remove_max()`, `size()` that uses a `MinPQ`. Keys can be **anything** that supports `<`, for example strings: a minus sign doesn\'t work. Wrap the key into a small class whose `<` is reversed. Equal keys: first in, first out.', hi: '**Adapter.** Class `MinPQ` diya hai (andar mat dekho, sirf methods use karo). `MaxPQ` likho: `add(k, v)`, `max()`, `remove_max()`, `size()`, jo `MinPQ` use kare. Keys **kuch bhi** ho sakti hain jisme `<` chale, jaise strings: minus sign nahi chalega. Key ko chhoti class mein lapeto jiska `<` ulta ho. Barabar keys: pehle aaya, pehle gaya.',
    starter: c`import heapq

class MinPQ:
    def __init__(self):
        self.__heap, self.__count = [], 0

    def add(self, k, v):
        self.__count += 1
        heapq.heappush(self.__heap, (k, self.__count, v))

    def min(self):
        k, _, v = self.__heap[0]
        return k, v

    def remove_min(self):
        k, _, v = heapq.heappop(self.__heap)
        return k, v

    def size(self):
        return len(self.__heap)


class MaxPQ:
    def __init__(self):
        self._pq = MinPQ()
`,
    sol: c`import heapq

class MinPQ:
    def __init__(self):
        self.__heap, self.__count = [], 0

    def add(self, k, v):
        self.__count += 1
        heapq.heappush(self.__heap, (k, self.__count, v))

    def min(self):
        k, _, v = self.__heap[0]
        return k, v

    def remove_min(self):
        k, _, v = heapq.heappop(self.__heap)
        return k, v

    def size(self):
        return len(self.__heap)


class _Reversed:
    def __init__(self, key):
        self.key = key

    def __lt__(self, other):
        return other.key < self.key

    def __eq__(self, other):
        return self.key == other.key


class MaxPQ:
    def __init__(self):
        self._pq = MinPQ()

    def add(self, k, v):
        self._pq.add(_Reversed(k), v)

    def max(self):
        k, v = self._pq.min()
        return k.key, v

    def remove_max(self):
        k, v = self._pq.remove_min()
        return k.key, v

    def size(self):
        return self._pq.size()`,
    ops: '[[(), ("add", "bat", 1), ("add", "cat", 2), ("add", "ant", 3), ("add", "cat", 4), ("max",), ("remove_max",), ("remove_max",), ("remove_max",), ("size",)]]', gen: '[()] + [("add", rand_str(R, 2, "abc"), i) for i in range(6)] + [R.choice([("add", rand_str(R, 2, "abc"), 10 + i), ("max",), ("remove_max",), ("size",)]) for i in range(8)]' }),
  cls({ name: 'PQStack', en: 'Build a **stack** (`push`, `pop`, `top`, `size`; empty → `IndexError`) that stores its data only in a heap (`heapq`) plus **one** extra integer.', hi: '**Stack** (`push`, `pop`, `top`, `size`; khaali → `IndexError`) banao jo apna data sirf ek heap (`heapq`) mein rakhe, saath mein **ek** extra integer.',
    starter: c`import heapq

class PQStack:
    def __init__(self):
        self._heap = []
        self._count = 0
`,
    sol: c`import heapq

class PQStack:
    def __init__(self):
        self._heap = []
        self._count = 0

    def push(self, x):
        self._count -= 1                          # later items get smaller keys
        heapq.heappush(self._heap, (self._count, x))

    def pop(self):
        return heapq.heappop(self._heap)[1]

    def top(self):
        return self._heap[0][1]

    def size(self):
        return len(self._heap)`,
    ops: '[[(), ("push", "a"), ("push", "b"), ("top",), ("pop",), ("push", "c"), ("pop",), ("pop",), ("pop",)]]', gen: '[()] + [R.choice([("push", R.randint(0, 9)), ("push", R.randint(0, 9)), ("pop",), ("top",), ("size",)]) for _ in range(20)]' }),
  cls({ name: 'PQQueue', en: 'The same for a **FIFO queue**: `enqueue(x)`, `dequeue()`, `first()`, `size()`; empty → `IndexError`.', hi: 'Wahi **FIFO queue** ke liye: `enqueue(x)`, `dequeue()`, `first()`, `size()`; khaali → `IndexError`.',
    starter: c`import heapq

class PQQueue:
    def __init__(self):
        self._heap = []
        self._count = 0
`,
    sol: c`import heapq

class PQQueue:
    def __init__(self):
        self._heap = []
        self._count = 0

    def enqueue(self, x):
        self._count += 1                          # never use the size: it goes down again
        heapq.heappush(self._heap, (self._count, x))

    def dequeue(self):
        return heapq.heappop(self._heap)[1]

    def first(self):
        return self._heap[0][1]

    def size(self):
        return len(self._heap)`,
    ops: '[[(), ("enqueue", "a"), ("enqueue", "b"), ("dequeue",), ("enqueue", "c"), ("first",), ("dequeue",), ("dequeue",), ("dequeue",)]]', gen: '[()] + [R.choice([("enqueue", R.randint(0, 9)), ("enqueue", R.randint(0, 9)), ("dequeue",), ("first",), ("size",)]) for _ in range(20)]' }),
  fn({ en: 'Again and again smash the two heaviest stones: equal weights destroy each other, otherwise the difference stays. Return the weight of the last stone, or 0.', hi: 'Baar-baar do sabse bhaari patthar takrao: barabar ho to dono khatam, warna farak bachta hai. Aakhri patthar ka weight, ya 0 return karo.', sig: 'last_stone(stones)', one: true,
    sol: c`import heapq

def last_stone(stones):
    heap = [-s for s in stones]
    heapq.heapify(heap)
    while len(heap) > 1:
        a, b = -heapq.heappop(heap), -heapq.heappop(heap)
        if a > b:
            heapq.heappush(heap, b - a)          # minus (a - b)
    return -heap[0] if heap else 0`, gen: '[R.randint(1, 12) for _ in range(R.randint(1, 9))]', ex: ['last_stone([8, 11, 11, 2, 3, 12, 3, 11, 12]) == 1', 'last_stone([8, 5, 6, 5, 12, 4, 3, 7]) == 2'] }),
  cls({ name: 'KthLargest', en: '`KthLargest(k, nums)`; `add(val)` adds the number and returns the k-th largest of all numbers so far (there are always at least k). Keep only the k largest in a min-heap.', hi: '`KthLargest(k, nums)`; `add(val)` number jodta hai aur ab tak ke saare numbers mein k-va sabse bada deta hai (hamesha kam se kam k hote hain). Min-heap mein sirf k sabse bade rakho.',
    starter: c`class KthLargest:
    def __init__(self, k, nums):
        pass

    def add(self, val):
        pass
`,
    sol: c`import heapq

class KthLargest:
    def __init__(self, k, nums):
        self._k, self._heap = k, nums[:]
        heapq.heapify(self._heap)
        while len(self._heap) > k:
            heapq.heappop(self._heap)

    def add(self, val):
        if len(self._heap) < self._k:
            heapq.heappush(self._heap, val)
        else:
            heapq.heappushpop(self._heap, val)
        return self._heap[0]                     # the smallest of the k largest`,
    ops: '[[(5, [5, 11, 4, 4, 15, 20, 6, 9]), (\'add\', 14), (\'add\', 22), (\'add\', 8), (\'add\', 15), (\'add\', 4), (\'add\', 14), (\'add\', 14), (\'add\', 4), (\'add\', 21), (\'add\', 24)]]', gen: '(lambda k: [(k, [R.randint(0, 20) for _ in range(k - 1 + R.randint(0, 4))])] + [("add", R.randint(0, 25)) for _ in range(10)])(R.randint(1, 5))' }),
  fn({ en: 'Every row starts with 1s (soldiers) followed by 0s. Return the indices of the k rows with the fewest soldiers, weakest first (ties: smaller index).', hi: 'Har row 1s (soldiers) se shuru, phir 0s. Sabse kam soldiers wali k rows ke indices, sabse kamzor pehle (barabari: chhota index), return karo.', sig: 'weakest_rows(mat, k)',
    sol: c`import heapq

def weakest_rows(mat, k):
    return [i for _, i in heapq.nsmallest(k, ((sum(row), i) for i, row in enumerate(mat)))]`, gen: '(lambda n, w: ([(lambda s: [1] * s + [0] * (w - s))(R.randint(0, w)) for _ in range(n)], R.randint(1, n)))(R.randint(1, 6), R.randint(1, 5))', ex: ['weakest_rows([[0, 0], [1, 0], [1, 0], [1, 1], [1, 1]], 1) == [0]', 'weakest_rows([[1, 0], [1, 1]], 2) == [0, 1]'] }),
  fn({ en: 'Every second you go to the richest pile and leave only ⌊√size⌋ gifts there. Return how many gifts are left in total after k seconds.', hi: 'Har second sabse ameer dher par jao aur wahan sirf ⌊√size⌋ tohfe chhodo. k seconds baad kul kitne tohfe bachte hain?', sig: 'gifts_left(gifts, k)',
    sol: c`import heapq
from math import isqrt

def gifts_left(gifts, k):
    heap = [-g for g in gifts]
    heapq.heapify(heap)
    for _ in range(k):
        heapq.heapreplace(heap, -isqrt(-heap[0]))
    return -sum(heap)`, gen: '([R.randint(1, 100) for _ in range(R.randint(1, 6))], R.randint(1, 8))', ex: ['gifts_left([27, 28, 59, 58, 84, 15], 2) == 144', 'gifts_left([67, 44, 75, 47, 100], 5) == 38'] }),
  fn({ en: 'k times: choose a number x, add it to your score and replace it by ⌈x / 3⌉. Return the largest score.', hi: 'k baar: number x chuno, score mein jodo aur use ⌈x / 3⌉ se badlo. Sabse bada score return karo.', sig: 'max_k_score(nums, k)',
    sol: c`import heapq

def max_k_score(nums, k):
    heap, score = [-x for x in nums], 0
    heapq.heapify(heap)
    for _ in range(k):
        x = -heap[0]
        score += x
        heapq.heapreplace(heap, -((x + 2) // 3))
    return score`, gen: '([R.randint(1, 60) for _ in range(R.randint(1, 5))], R.randint(1, 8))', ex: ['max_k_score([17, 59, 58, 57, 29], 6) == 243', 'max_k_score([26, 25, 19, 46, 59], 7) == 211'] }),
  prog({ en: '**Queue commands.** Read q, then q commands: `1 v` add v, `2 v` delete v (it is in the heap; all values are different), `3` print the smallest. Idea for `2`: remember v in a set and throw it away when it reaches the top (**lazy deletion**).', hi: '**Queue commands.** q padho, phir q commands: `1 v` v jodo, `2 v` v hatao (heap mein hai; saari values alag), `3` sabse chhota print. `2` ka idea: v ko set mein yaad rakho aur upar aane par phenk do (**lazy deletion**).',
    sol: c`import heapq

heap, gone = [], set()
for _ in range(int(input())):
    command = list(map(int, input().split()))
    if command[0] == 1:
        if command[1] in gone:
            gone.remove(command[1])           # its old copy is still in the heap: it counts again
        else:
            heapq.heappush(heap, command[1])
    elif command[0] == 2:
        gone.add(command[1])
    if command[0] == 3:
        print(heap[0])
    while heap and heap[0] in gone:           # clean the top at once
        gone.discard(heapq.heappop(heap))`, inputs: ['9\n1 7\n1 3\n1 12\n3\n2 7\n1 7\n2 3\n2 7\n3'], gen: '(lambda vals: (lambda live: (lambda cmds: f"{len(cmds)}\\n" + "\\n".join(cmds))([(lambda r: (live.append(vals.pop()), f"1 {live[-1]}")[1] if r < 0.5 or len(live) < 2 else f"2 {live.pop(R.randrange(len(live)))}" if r < 0.75 else "3")(R.random()) for _ in range(12)] + ["3"]))([]))(R.sample(range(-50, 50), 30))' }),
);
