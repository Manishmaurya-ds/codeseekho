// DSA › Priority queues and heaps › 3. Changing priorities, merging heaps, other heaps. Original lesson for CodeSeekho.
import { c, p, h, tip, warn, ex, quiz, mcq, out, fn, cls, prog, lesson } from '../kit.js';

const withRun = (stub, sol, runner) => ({
  starter: `${stub.trim()}\n\n\n# test helper: leave this part as it is\n${runner.trim()}\n`,
  sol: `${sol.trim()}\n\n\n${runner.trim()}`,
});
// random heap-ordered binary tree (any shape) as a level-order list
const HTREE = '(lambda f, ks: f(f, [ks]) if ks else [])(lambda f, row: [None if not k else min(k) for k in row] + (f(f, [q for k in row if k for q in (lambda rest, m: (rest[:m], rest[m:]))((lambda r: (r.remove(min(r)), r)[1])(k[:]), R.randint(0, len(k) - 1))]) if any(len(k) > 1 for k in row) else []), [R.randint(0, 30) for _ in range(R.randint(0, 9))])';

export default lesson('heap-advanced', 'Advanced heaps: changing priorities, merging, sorting in place', 'Advanced heaps: priority badalna, milaana, wahin sort karna',
  p(`Imagine the waiting list of a clinic. A patient calls and cancels: remove an entry in the **middle**. Another one's fever rises: **change** a key. An ordinary heap can do neither quickly, because it doesn't know where an entry stands.

There are two solutions, and good programmers know both:

1. **Lazy deletion**: don't search. Note "entry 17 is no longer valid" in a set or dictionary, and throw such entries away when they reach the top. Very short code; works with \`heapq\`.
2. **Locators**: each entry knows its present index in the list. Every swap updates the indices. Then you can go to an entry directly, change it, and sift up **or** down. This is an **adaptable priority queue**.`,
    `Clinic ki waiting list socho. Ek mareez phone karke cancel karta hai: **beech** ki entry hatao. Doosre ka bukhaar badhta hai: key **badlo**. Aam heap dono jaldi nahi kar sakta, kyunki use pata nahi entry kahan khadi hai.

Do hal hain, acche programmers dono jaante hain:

1. **Lazy deletion**: dhoondho mat. Set ya dictionary mein likh do "entry 17 ab valid nahi", aur aisi entries ko upar aane par phenk do. Bahut chhota code; \`heapq\` ke saath chalta hai.
2. **Locators**: har entry list mein apna abhi ka index jaanti hai. Har swap indices update karta hai. Phir seedhe entry par jao, badlo, aur sift up **ya** down. Yahi **adaptable priority queue** hai.`),
  ex('An adaptable heap with locators', 'Locators wala adaptable heap', c`class AdaptableHeap:
    def __init__(self):
        self._a, self._where, self._next = [], {}, 0      # entries [key, value, id]; id -> index

    def _put(self, i, entry):
        self._a[i] = entry
        self._where[entry[2]] = i                          # the only place that writes positions

    def _move(self, i):
        """Bring the entry at i to its right place, up or down."""
        a, entry = self._a, self._a[i]
        while i and entry[0] < a[(i - 1) // 2][0]:
            self._put(i, a[(i - 1) // 2])
            i = (i - 1) // 2
        while 2 * i + 1 < len(a):
            child = 2 * i + 1
            if child + 1 < len(a) and a[child + 1][0] < a[child][0]:
                child += 1
            if entry[0] <= a[child][0]:
                break
            self._put(i, a[child])
            i = child
        self._put(i, entry)

    def add(self, key, value):
        self._a.append([key, value, self._next])
        self._next += 1
        self._move(len(self._a) - 1)
        return self._next - 1                              # the locator

    def update(self, loc, key):
        i = self._where[loc]
        self._a[i][0] = key
        self._move(i)

    def remove(self, loc):
        i, last = self._where.pop(loc), self._a.pop()
        if i == len(self._a):
            return last[1]                                 # it was the last entry anyway
        gone = self._a[i]
        self._a[i] = last
        self._move(i)
        return gone[1]

    def min(self):
        return self._a[0][1]

clinic = AdaptableHeap()
asha = clinic.add(5, "Asha")
ravi = clinic.add(3, "Ravi")
neha = clinic.add(8, "Neha")
print(clinic.min())
clinic.update(neha, 1)
print(clinic.min())
clinic.remove(neha)
clinic.update(ravi, 9)
print(clinic.min())`,
    `- All positions are written in one single method, \`_put\`. So they can't get out of step.
- After replacing an entry by the last one, it may be too large **or** too small for its new place. \`_move\` tries both directions; only one of the two loops really runs.
- add, update, remove: O(log n) each. Dijkstra's algorithm for shortest paths uses exactly this.`,
    `- Saari positions ek hi method \`_put\` mein likhi jaati hain. Isliye wo gadbad nahi ho sakti.
- Entry ki jagah aakhri rakhne ke baad wo nayi jagah ke liye badi **ya** chhoti ho sakti hai. \`_move\` dono dishayen aazmata hai; asal mein ek hi loop chalta hai.
- add, update, remove: har ek O(log n). Shortest paths ka Dijkstra bilkul yahi use karta hai.`),

  h('Merging two heaps', 'Do heaps milaana'),
  p(`Two clinics are joined, and so are their waiting lists. With list heaps you'd have to copy: O(n). With **linked** trees there's a wonderful trick, if we give up the complete shape:

\`merge(a, b)\`: the smaller root stays on top. Its **right** subtree is merged with the other tree. Then swap the left and right child.

Everything else is a special case: add x = merge with a tree of one node; remove the minimum = merge the two children of the root. This is a **skew heap**; without storing anything, each operation costs O(log n) amortized. If every node also stores the distance to its nearest empty place, and the smaller distance always goes to the right, it's a **leftist heap** with O(log n) in the worst case.`,
    `Do clinics jud jaati hain, unki waiting lists bhi. List heaps mein copy karna padta: O(n). **Linked** trees mein ek kamaal ki trick hai, agar complete shape chhod dein:

\`merge(a, b)\`: chhota root upar rehta hai. Uska **right** subtree doosre tree se merge hota hai. Phir left aur right child swap.

Baaki sab special case: x add = ek node ke tree se merge; minimum nikaalna = root ke dono children merge. Ye **skew heap** hai; kuch bhi rakhe bina har operation O(log n) amortized. Har node agar apni sabse paas ki khaali jagah ki doori bhi rakhe aur chhoti doori hamesha right mein jaaye, to ye **leftist heap** hai, worst case mein bhi O(log n).`),
  h('Heap sort in place', 'Wahin heap sort'),
  p(`Sort a list of n numbers with **no** extra list:

1. Build a **max**-heap in the list, O(n). The largest number is at index 0.
2. Swap it with the last number. The largest is now in its final place at the right end; the heap is one shorter. Sift the new root down. Repeat.

The list is divided: heap on the left, finished numbers on the right. O(n log n) in every case, O(1) extra memory. In practice quick sort is usually faster, because heap sort jumps around in memory; but heap sort has no bad cases. That's why the C++ \`std::sort\` switches to it when quick sort goes wrong.`,
    `n numbers ki list **bina** extra list ke sort karo:

1. List mein **max**-heap banao, O(n). Sabse bada index 0 par.
2. Use aakhri number se swap karo. Sabse bada ab right sire par apni aakhri jagah; heap ek chhota. Naya root sift down karo. Dohrao.

List banti hui hai: left mein heap, right mein tayyar numbers. Har haal mein O(n log n), O(1) extra memory. Practice mein quick sort aam taur par tez hai, kyunki heap sort memory mein kood-ta hai; par heap sort ka koi bura case nahi. Isliye C++ ka \`std::sort\` quick sort bigadne par iska use karta hai.`),
  ex('Experiment: counting comparisons', 'Experiment: comparisons ginna', c`import heapq
import random

class Num:
    """A number that counts every < between two of them."""
    count = 0

    def __init__(self, x):
        self.x = x

    def __lt__(self, other):
        Num.count += 1
        return self.x < other.x

def heap_sort(a):
    def down(i, n):
        while 2 * i + 1 < n:
            child = 2 * i + 1
            if child + 1 < n and a[child] < a[child + 1]:
                child += 1
            if not a[i] < a[child]:
                return
            a[i], a[child] = a[child], a[i]
            i = child
    n = len(a)
    for i in reversed(range(n // 2)):
        down(i, n)
    for end in range(n - 1, 0, -1):
        a[0], a[end] = a[end], a[0]
        down(0, end)

def with_heapq(a):
    heap = a[:]
    heapq.heapify(heap)
    a[:] = [heapq.heappop(heap) for _ in range(len(heap))]

R = random.Random(7)
print("     n  in place     heapq    built-in sort")
for n in (250, 500, 1000, 2000):
    row = []
    for sort in (heap_sort, with_heapq, list.sort):
        a = [Num(R.random()) for _ in range(n)]
        Num.count = 0
        sort(a)
        row.append(Num.count)
    print(f"{n:6}{row[0]:10}{row[1]:10}{row[2]:14}")`,
    `- When n doubles, all three columns grow a little more than twice: that's what n log n looks like.
- \`heapq\` needs clearly fewer comparisons. Its trick: after a pop it lets the hole sink to the very bottom without looking at the new element, and then lets that element climb. It came from the bottom, so it usually belongs there.
- The built-in sort (merge sort plus insertion sort) needs the fewest. The in-place heap sort wins only in memory: O(1) extra.`,
    `- n dugna ho to teeno columns dugne se thoda zyada badhte hain: n log n aisa hi dikhta hai.
- \`heapq\` ko saaf kam comparisons chahiye. Uski trick: pop ke baad khaali jagah ko bilkul neeche tak doobne deta hai, naye element ko dekhe bina, phir use upar chadhaata hai. Wo neeche se aaya tha, isliye aksar wahin ka hota hai.
- Built-in sort (merge sort aur insertion sort) ko sabse kam chahiye. In-place heap sort sirf memory mein jeet-ta hai: O(1) extra.`),
  tip(`More children per node make a flatter heap: in a **d-ary heap** (often d = 4) pushing gets cheaper, popping compares more. Good when there are many more pushes than pops.`,
    `Har node ke zyada children se heap chapta hota hai: **d-ary heap** (aksar d = 4) mein push sasta, pop mein zyada comparisons. Accha jab push, pop se bahut zyada hon.`),
  warn(`Never change the key of an object that sits in a \`heapq\` list ("the heap will notice"). It won't. The order is broken silently, and wrong results come out much later.`,
    `\`heapq\` list mein baithe object ki key kabhi mat badlo ("heap samajh jaayega"). Nahi samjhega. Kram chupchaap toot-ta hai, aur galat results bahut baad mein nikalte hain.`),

  quiz(
    mcq('An entry in the middle of a heap gets a **larger** key. Which way must it move?', 'Heap ke beech ki entry ko **badi** key milti hai. Kis taraf jaayegi?', [['Down (or stay)', 'Neeche (ya wahin)'], ['Up', 'Upar'], ['It must be removed and added again, there is no other way', 'Hatakar dobara jodna hi padega']], 0, 'The parent is smaller anyway.', 'Parent waise bhi chhota hai.'),
    mcq('An adaptable priority queue as an **unsorted list** with index-aware entries. Costs of update, remove(locator), remove_min?', '**Unsorted list** aur index jaanne wali entries se adaptable priority queue. update, remove(locator), remove_min ka kharcha?', ['O(1), O(1), O(n)', 'O(n), O(n), O(n)', 'O(1), O(n), O(1)', 'O(log n), O(log n), O(log n)'], 0, 'Remove: fill the hole with the last entry. Only searching for the minimum is slow.', 'Remove: khaali jagah aakhri entry se bharo. Sirf minimum dhoondhna dheema hai.'),
    mcq('A linked heap: every leaf stores a link to the next leaf on its right (the last one of a level to the first of the next). What are the links good for?', 'Linked heap: har leaf apne right wali agli leaf ka link rakhti hai (level ki aakhri agle level ki pehli ka). Kis kaam ke?', [['After an insert the new last node is found in O(1): the parent of the next free place is the first leaf in this chain', 'Insert ke baad naya last node O(1) mein milta hai: agli khaali jagah ka parent isi chain ki pehli leaf hai'], ['For sorting the leaves', 'Leaves sort karne ko'], ['For finding the minimum', 'Minimum dhoondhne ko']], 0, 'When a leaf gets its first child, the chain simply starts at the next leaf, and the new leaf is hung at the end. Removing works backwards, with links in both directions.', 'Leaf ko pehla child mile to chain agli leaf se shuru, aur nayi leaf ant mein judti hai. Hatana ulta, dono taraf ke links ke saath.'),
    mcq('Heap sort of [2, 9, 4]: the list after building the max-heap and after the first swap (before sifting)?', '[2, 9, 4] ka heap sort: max-heap banane ke baad, aur pehle swap ke baad (sift se pehle) list?', ['[9, 2, 4] and [4, 2, 9]', '[9, 4, 2] and [2, 4, 9]', '[2, 9, 4] and [4, 9, 2]'], 0, 'Sifting 2 down swaps it with the larger child 9. Then 9 changes places with the last number 4.', '2 neeche jaakar bade child 9 se swap hota hai. Phir 9 aakhri number 4 se jagah badalta hai.'),
    mcq('Which input makes insertion sort take Ω(n²) steps?', 'Kis input par insertion sort Ω(n²) kadam leta hai?', [['Falling numbers: n, n − 1, …, 1', 'Ghatte numbers: n, n − 1, …, 1'], ['Sorted numbers', 'Sorted numbers'], ['Equal numbers', 'Barabar numbers']], 0, 'Every number must pass all numbers before it: 1 + 2 + … + (n − 1).', 'Har number ko pehle ke saare numbers paar karne padte hain: 1 + 2 + … + (n − 1).'),
    mcq('Why is log 1 + log 2 + … + log n at least of order n log n?', 'log 1 + log 2 + … + log n kam se kam n log n order ka kyun?', [['The n/2 largest terms are each at least log(n/2)', 'n/2 sabse bade terms mein har ek kam se kam log(n/2)'], ['Because it has n terms', 'Kyunki n terms hain'], ['It is only of order n', 'Wo sirf n order ka hai']], 0, 'So the sum is ≥ (n/2) · log(n/2). That\'s why n pops really cost Θ(n log n) in the worst case.', 'Yaani jod ≥ (n/2) · log(n/2). Isliye n pops worst case mein sach mein Θ(n log n) hain.'),
  ),

  h('Practice: changing priorities', 'Practice: priorities badalna'),
  cls({ name: 'AdaptablePQ', en: '**Locators.** `add(k, v)` → locator (numbers 0, 1, 2, …); `min()`, `remove_min()` → (k, v) (`IndexError` when empty); `update(loc, k, v)`; `remove(loc)` → (k, v); both raise `ValueError` for a locator that is no longer (or never was) valid; `size()`. For equal keys the smaller locator comes first. All O(log n).', hi: '**Locators.** `add(k, v)` → locator (numbers 0, 1, 2, …); `min()`, `remove_min()` → (k, v) (khaali par `IndexError`); `update(loc, k, v)`; `remove(loc)` → (k, v); dono galat locator par `ValueError`; `size()`. Barabar keys par chhota locator pehle. Sab O(log n).',
    starter: c`class AdaptablePQ:
    def __init__(self):
        self._heap = []           # [key, locator, value]
        self._where = {}          # locator -> index
        self._next = 0
`,
    sol: c`class AdaptablePQ:
    def __init__(self):
        self._heap = []
        self._where = {}
        self._next = 0

    def size(self):
        return len(self._heap)

    def _swap(self, i, j):
        a = self._heap
        a[i], a[j] = a[j], a[i]
        self._where[a[i][1]], self._where[a[j][1]] = i, j

    def _move(self, i):
        a = self._heap
        while i and a[i][:2] < a[(i - 1) // 2][:2]:
            self._swap(i, (i - 1) // 2)
            i = (i - 1) // 2
        while True:
            best = min((j for j in (i, 2 * i + 1, 2 * i + 2) if j < len(a)), key=lambda j: a[j][:2])
            if best == i:
                return
            self._swap(i, best)
            i = best

    def _index(self, loc):
        if loc not in self._where:
            raise ValueError("invalid locator")
        return self._where[loc]

    def add(self, k, v):
        loc = self._next
        self._next += 1
        self._heap.append([k, loc, v])
        self._where[loc] = len(self._heap) - 1
        self._move(len(self._heap) - 1)
        return loc

    def min(self):
        k, _, v = self._heap[0]
        return k, v

    def remove(self, loc):
        i, last = self._index(loc), len(self._heap) - 1
        self._swap(i, last)
        k, _, v = self._heap.pop()
        del self._where[loc]
        if i < last:
            self._move(i)
        return k, v

    def remove_min(self):
        return self.remove(self._heap[0][1])

    def update(self, loc, k, v):
        i = self._index(loc)
        self._heap[i][0], self._heap[i][2] = k, v
        self._move(i)`,
    ops: '[[(), ("min",), ("add", 5, "a"), ("add", 3, "b"), ("add", 8, "c"), ("add", 9, "d"), ("update", 2, 1, "C"), ("min",), ("update", 1, 7, "B"), ("remove", 2), ("remove", 2), ("update", 77, 1, "x"), ("remove_min",), ("remove_min",), ("remove_min",), ("size",)]]',
    gen: '[()] + [R.choice([("add", R.randint(0, 20), i), ("add", R.randint(0, 20), i), ("min",), ("remove_min",), ("update", R.randint(0, 10), R.randint(0, 20), -i), ("remove", R.randint(0, 10)), ("size",)]) for i in range(40)]' }),
  cls({ name: 'ListAdaptablePQ', en: 'The same methods on an **unsorted list**: `add`, `update`, `remove(loc)` in O(1); `min`, `remove_min` in O(n). When an entry disappears, fill its place with the last entry (and tell that one its new index).', hi: 'Wahi methods **unsorted list** par: `add`, `update`, `remove(loc)` O(1); `min`, `remove_min` O(n). Entry hatne par uski jagah aakhri entry rakho (aur use naya index batao).', forbid: ['heapq', 'sorted'],
    starter: c`class ListAdaptablePQ:
    def __init__(self):
        self._items, self._where, self._next = [], {}, 0
`,
    sol: c`class ListAdaptablePQ:
    def __init__(self):
        self._items, self._where, self._next = [], {}, 0

    def size(self):
        return len(self._items)

    def add(self, k, v):
        loc = self._next
        self._next += 1
        self._where[loc] = len(self._items)
        self._items.append([k, loc, v])
        return loc

    def _index(self, loc):
        if loc not in self._where:
            raise ValueError("invalid locator")
        return self._where[loc]

    def update(self, loc, k, v):
        self._items[self._index(loc)] = [k, loc, v]

    def remove(self, loc):
        i = self._index(loc)
        last = self._items.pop()
        gone = last
        if i < len(self._items):
            gone, self._items[i] = self._items[i], last
            self._where[last[1]] = i
        del self._where[loc]
        return gone[0], gone[2]

    def _smallest(self):
        if not self._items:
            raise IndexError("empty")
        return min(self._items, key=lambda e: (e[0], e[1]))

    def min(self):
        k, _, v = self._smallest()
        return k, v

    def remove_min(self):
        return self.remove(self._smallest()[1])`,
    ops: '[[(), ("remove_min",), ("add", 5, "a"), ("add", 3, "b"), ("add", 8, "c"), ("update", 2, 1, "C"), ("min",), ("remove", 0), ("remove", 0), ("remove_min",), ("remove_min",), ("size",)]]',
    gen: '[()] + [R.choice([("add", R.randint(0, 20), i), ("add", R.randint(0, 20), i), ("min",), ("remove_min",), ("update", R.randint(0, 10), R.randint(0, 20), -i), ("remove", R.randint(0, 10)), ("size",)]) for i in range(40)]' }),
  fn({ en: '**All steps on paper.** Keys are different. The key at index i of the heap `a` is changed to `new`. Return the list of all states of the array: after the change, and after every swap until the heap order holds again.', hi: '**Kaagaz ke saare kadam.** Keys alag. Heap `a` ke index i ki key `new` ho jaati hai. Array ke saare states ki list return karo: badlaav ke baad, aur heap order sahi hone tak har swap ke baad.', sig: 'change_key_steps(a, i, new)',
    sol: c`def change_key_steps(a, i, new):
    a = a[:]
    a[i] = new
    states = [a[:]]
    while i and a[i] < a[(i - 1) // 2]:
        up = (i - 1) // 2
        a[i], a[up] = a[up], a[i]
        i = up
        states.append(a[:])
    while True:
        child = min((j for j in (2 * i + 1, 2 * i + 2) if j < len(a)), key=a.__getitem__, default=i)
        if a[child] >= a[i]:
            return states
        a[i], a[child] = a[child], a[i]
        i = child
        states.append(a[:])`, gen: '(lambda a, x: (__import__("heapq").heapify(a), (a, R.randrange(len(a)), x))[1])(*(lambda s: (s[1:], s[0]))(R.sample(range(50), R.randint(2, 11))))', ex: ['change_key_steps([3, 7, 4, 12, 9, 10, 6], 1, 15) == [[3, 15, 4, 12, 9, 10, 6], [3, 9, 4, 12, 15, 10, 6]]'] }),
  fn({ en: 'Remove the key at index i from the heap `a` (different keys): the last key takes its place, then sift up or down. Return the new list.', hi: 'Heap `a` (alag keys) se index i ki key hatao: aakhri key uski jagah aati hai, phir sift up ya down. Nayi list return karo.', sig: 'remove_at(a, i)',
    sol: c`def remove_at(a, i):
    a = a[:]
    last = a.pop()
    if i == len(a):
        return a
    a[i] = last
    while i and a[i] < a[(i - 1) // 2]:
        a[i], a[(i - 1) // 2] = a[(i - 1) // 2], a[i]
        i = (i - 1) // 2
    while 2 * i + 1 < len(a):
        child = min(range(2 * i + 1, min(2 * i + 3, len(a))), key=a.__getitem__)
        if a[i] < a[child]:
            break
        a[i], a[child] = a[child], a[i]
        i = child
    return a`, gen: '(lambda a: (__import__("heapq").heapify(a), (a, R.randrange(len(a))))[1])(R.sample(range(60), R.randint(1, 14)))', n: 40, ex: ['remove_at([1, 9, 2, 10, 11, 3, 4, 12, 13], 3) == [1, 9, 2, 12, 11, 3, 4, 13]', 'remove_at([1, 9, 2, 10, 11, 3, 4], 3) == [1, 4, 2, 9, 11, 3]'] }),
  cls({ name: 'TaskManager', en: '**Lazy deletion.** `TaskManager(tasks)` with `[user, task, priority]`; `add(user, task, priority)`; `edit(task, priority)`; `rmv(task)`; `exec_top()` removes the task with the highest priority (ties: largest task id) and returns its user, −1 if there is none. Store the valid state in a dictionary; old heap entries are recognised as outdated.', hi: '**Lazy deletion.** `TaskManager(tasks)`, `[user, task, priority]`; `add(user, task, priority)`; `edit(task, priority)`; `rmv(task)`; `exec_top()` sabse oonchi priority (barabari: sabse bada task id) wala task hatakar uska user deta hai, na ho to −1. Valid state dictionary mein rakho; heap ki purani entries outdated pehchaani jaati hain.',
    starter: c`class TaskManager:
    def __init__(self, tasks):
        pass

    def add(self, user, task, priority):
        pass

    def edit(self, task, priority):
        pass

    def rmv(self, task):
        pass

    def exec_top(self):
        pass
`,
    sol: c`import heapq

class TaskManager:
    def __init__(self, tasks):
        self._now, self._heap = {}, []           # task -> (priority, user)
        for user, task, priority in tasks:
            self.add(user, task, priority)

    def add(self, user, task, priority):
        self._now[task] = (priority, user)
        heapq.heappush(self._heap, (-priority, -task, user))

    def edit(self, task, priority):
        self.add(self._now[task][1], task, priority)      # the old entry stays as rubbish

    def rmv(self, task):
        del self._now[task]

    def exec_top(self):
        while self._heap:
            priority, task, user = heapq.heappop(self._heap)
            if self._now.get(-task) == (-priority, user):    # still true?
                del self._now[-task]
                return user
        return -1`,
    ops: '[[([[1, 1, 5], [2, 2, 7], [3, 3, 7]],), (\'add\', 2, 4, 1), (\'edit\', 4, 3), (\'add\', 1, 5, 3), (\'edit\', 5, 9), (\'add\', 3, 6, 7), (\'edit\', 6, 8), (\'add\', 3, 7, 9), (\'edit\', 7, 7), (\'add\', 3, 8, 1), (\'rmv\', 8), (\'add\', 3, 9, 4), (\'edit\', 9, 6), (\'add\', 3, 10, 1), (\'rmv\', 10), (\'add\', 1, 11, 1), (\'edit\', 11, 5), (\'add\', 2, 12, 5), (\'rmv\', 12), (\'add\', 2, 13, 3), (\'exec_top\',), (\'exec_top\',), (\'exec_top\',), (\'exec_top\',), (\'exec_top\',), (\'exec_top\',), (\'exec_top\',)]]',
    gen: '(lambda live: [([[1, 1, 5], [2, 2, 7], [3, 3, 7]],)] + [x for i in range(4, 14) for x in (("add", R.randint(1, 4), i, R.randint(1, 9)), R.choice([("edit", i, R.randint(1, 9)), ("rmv", i), ("edit", i, R.randint(1, 9)), ("exec_top",)]))] + [("exec_top",)] * 6)([])' }),
  fn({ en: 'In step i the number `ids[i]` is added `freq[i]` times (or removed, if negative). Return after each step the largest count of any id (0 if the collection is empty).', hi: 'Kadam i mein number `ids[i]` `freq[i]` baar judta hai (negative ho to hat-ta hai). Har kadam ke baad kisi bhi id ki sabse badi ginti (collection khaali ho to 0).', sig: 'top_counts(ids, freq)',
    sol: c`import heapq
from collections import defaultdict

def top_counts(ids, freq):
    count, heap, out = defaultdict(int), [], []
    for x, f in zip(ids, freq):
        count[x] += f
        heapq.heappush(heap, (-count[x], x))
        while -heap[0][0] != count[heap[0][1]]:        # an old count of this id
            heapq.heappop(heap)
        out.append(-heap[0][0])
    return out`, ref: c`def top_counts(ids, freq):
    count, out = {}, []
    for x, f in zip(ids, freq):
        count[x] = count.get(x, 0) + f
        out.append(max(count.values()))
    return out`, gen: '(lambda c: list(zip(*[(x, (lambda f: (c.__setitem__(x, c.get(x, 0) + f), f)[1])(R.randint(-c.get(x, 0), 5))) for x in [R.randint(1, 4) for _ in range(R.randint(1, 10))]])))({})', ex: ['top_counts((4, 4, 4, 3, 1), (2, 3, 3, 0, 3)) == [2, 5, 8, 8, 8]', 'top_counts((2, 4, 3), (0, 1, 4)) == [0, 1, 4]'] }),

  h('Practice: linked and mergeable heaps', 'Practice: linked aur mergeable heaps'),
  cls({ name: 'LinkedHeap', en: 'A heap made of **nodes** with `parent`, `left`, `right` instead of a list. `push(x)`, `pop()` (`IndexError` when empty), `size()`, `level_order()` → list of the keys by levels, `last()` → key of the last node or None. Swap keys, not nodes. Finding the next free place in O(log n): from the last node climb while it is a right child; then go to the sibling and down to the left. Or use the binary digits of the size.', hi: 'List ki jagah `parent`, `left`, `right` wale **nodes** se heap. `push(x)`, `pop()` (khaali par `IndexError`), `size()`, `level_order()` → levels se keys ki list, `last()` → aakhri node ki key ya None. Keys swap karo, nodes nahi. O(log n) mein agli khaali jagah: aakhri node se upar chadho jab tak wo right child ho; phir sibling par jaakar left mein neeche. Ya size ke binary digits use karo.',
    starter: c`class _Node:
    def __init__(self, key, parent):
        self.key, self.parent, self.left, self.right = key, parent, None, None


class LinkedHeap:
    def __init__(self):
        self._root = self._last = None
        self._size = 0
`,
    sol: c`class _Node:
    def __init__(self, key, parent):
        self.key, self.parent, self.left, self.right = key, parent, None, None


class LinkedHeap:
    def __init__(self):
        self._root = self._last = None
        self._size = 0

    def size(self):
        return self._size

    def last(self):
        return self._last.key if self._last else None

    def _next_parent(self):
        """The node that gets the next child."""
        t = self._last
        while t.parent and t is t.parent.right:
            t = t.parent                          # come up from the right
        if t.parent is None:                      # the level was full: start a new one
            while t.left:
                t = t.left
            return t
        if t.parent.right is None:
            return t.parent
        t = t.parent.right                        # over to the sibling, then down to the left
        while t.left:
            t = t.left
        return t

    def _previous(self):
        """The node before the last one."""
        t = self._last
        while t.parent and t is t.parent.left:
            t = t.parent
        if t.parent:
            t = t.parent.left
        while t.right:
            t = t.right
        return t

    def push(self, x):
        self._size += 1
        if self._root is None:
            self._root = self._last = _Node(x, None)
            return
        parent = self._next_parent()
        node = _Node(x, parent)
        if parent.left is None:
            parent.left = node
        else:
            parent.right = node
        self._last = node
        while node.parent and node.key < node.parent.key:
            node.key, node.parent.key = node.parent.key, node.key
            node = node.parent

    def pop(self):
        if self._root is None:
            raise IndexError("empty")
        smallest, old = self._root.key, self._last
        self._size -= 1
        if old is self._root:
            self._root = self._last = None
            return smallest
        self._last = self._previous()
        self._root.key = old.key
        if old.parent.left is old:
            old.parent.left = None
        else:
            old.parent.right = None
        t = self._root
        while t.left:
            child = t.right if t.right and t.right.key < t.left.key else t.left
            if t.key <= child.key:
                break
            t.key, child.key = child.key, t.key
            t = child
        return smallest

    def level_order(self):
        out = [self._root] if self._root else []
        for t in out:
            out += [x for x in (t.left, t.right) if x]
        return [t.key for t in out]`,
    ops: '[[(), ("pop",), ("push", 5), ("push", 3), ("push", 8), ("push", 1), ("push", 9), ("level_order",), ("last",), ("pop",), ("level_order",), ("last",), ("pop",), ("pop",), ("pop",), ("pop",), ("last",), ("size",)]]',
    gen: '[()] + [R.choice([("push", R.randint(0, 30)), ("push", R.randint(0, 30)), ("push", R.randint(0, 30)), ("pop",), ("last",), ("level_order",)]) for _ in range(40)]' }),
  fn({ en: 'Two binary trees are heap-ordered (parent ≤ children) but have any shape. `join_heaps(a, b)` combines all nodes into one heap-ordered tree in O(h₁ + h₂): walk along only **one** path in each tree. Any correct result is accepted; its height may be at most h₁ + h₂ + 1.', hi: 'Do binary trees heap-ordered hain (parent ≤ children), shape kuch bhi. `join_heaps(a, b)` saare nodes ko ek heap-ordered tree mein O(h₁ + h₂) mein jode: har tree mein sirf **ek** raaste par chalo. Koi bhi sahi result chalega; height zyada se zyada h₁ + h₂ + 1.', sig: 'run(a, b)', io: 'TT',
    ...withRun(c`def join_heaps(a, b):
    pass`, c`def join_heaps(a, b):
    if a is None or b is None:
        return a or b
    if b.val < a.val:
        a, b = b, a
    a.right = join_heaps(a.right, b)       # each step goes one level down in one of the trees
    return a`, c`def run(a, b):
    def height(t):
        return 1 + max(height(t.left), height(t.right)) if t else -1

    def values(t):
        return [t.val] + values(t.left) + values(t.right) if t else []

    def ordered(t):
        return t is None or all(x is None or (t.val <= x.val and ordered(x)) for x in (t.left, t.right))

    limit = height(a) + height(b) + 1
    t = join_heaps(a, b)
    return sorted(values(t)), ordered(t), height(t) <= limit`), gen: `(${HTREE}, ${HTREE})`, n: 40, ex: ['run([1, 5, 2], [3, 4]) == ([1, 2, 3, 4, 5], True, True)'] }),
  cls({ name: 'MergeableHeap', en: '**A mergeable priority queue** (leftist heap). `add(k, v)`, `min()`, `remove_min()` → (k, v) or `IndexError`, `size()`, `absorb(items)`: builds a second heap from the list of (k, v) pairs and merges it in; `merge(other)` is used for that and empties the other heap. `right_edge_ok()` → True if the right edge has at most log₂(n + 1) nodes. Every node stores its rank = 1 + rank of the right child; if the left rank is smaller, swap the children. Equal keys: any order of the values is fine (the tests use different keys).', hi: '**Milne wali priority queue** (leftist heap). `add(k, v)`, `min()`, `remove_min()` → (k, v) ya `IndexError`, `size()`, `absorb(items)`: (k, v) pairs ki list se doosra heap banakar milaata hai; iske liye `merge(other)` use hota hai jo doosra heap khaali karta hai. `right_edge_ok()` → True agar right kinare par zyada se zyada log₂(n + 1) nodes. Har node rank = 1 + right child ka rank rakhta hai; left rank chhota ho to children swap. Tests mein keys alag hain.',
    starter: c`class MergeableHeap:
    def __init__(self):
        self._root, self._size = None, 0

    def absorb(self, items):
        other = MergeableHeap()
        for k, v in items:
            other.add(k, v)
        self.merge(other)
        assert other.size() == 0, "the other heap must be empty now"

    def right_edge_ok(self):
        count, t = 0, self._root          # nodes need an attribute 'right'
        while t:
            count, t = count + 1, t.right
        return 2 ** count <= self._size + 1
`,
    sol: c`class _Node:
    def __init__(self, k, v):
        self.key, self.value, self.left, self.right, self.rank = k, v, None, None, 1


def _rank(t):
    return t.rank if t else 0


def _merge(a, b):
    if a is None or b is None:
        return a or b
    if b.key < a.key:
        a, b = b, a
    a.right = _merge(a.right, b)
    if _rank(a.left) < _rank(a.right):
        a.left, a.right = a.right, a.left
    a.rank = 1 + _rank(a.right)
    return a


class MergeableHeap:
    def __init__(self):
        self._root, self._size = None, 0

    def absorb(self, items):
        other = MergeableHeap()
        for k, v in items:
            other.add(k, v)
        self.merge(other)
        assert other.size() == 0, "the other heap must be empty now"

    def right_edge_ok(self):
        count, t = 0, self._root
        while t:
            count, t = count + 1, t.right
        return 2 ** count <= self._size + 1

    def size(self):
        return self._size

    def merge(self, other):
        self._root = _merge(self._root, other._root)
        self._size += other._size
        other._root, other._size = None, 0

    def add(self, k, v):
        self._root = _merge(self._root, _Node(k, v))
        self._size += 1

    def min(self):
        if self._root is None:
            raise IndexError("empty")
        return self._root.key, self._root.value

    def remove_min(self):
        smallest = self.min()
        self._root = _merge(self._root.left, self._root.right)
        self._size -= 1
        return smallest`,
    ops: '[[(), ("min",), ("add", 5, "a"), ("add", 3, "b"), ("absorb", [(4, "x"), (1, "y"), (9, "z")]), ("size",), ("right_edge_ok",), ("remove_min",), ("remove_min",), ("remove_min",), ("min",)]]',
    gen: '(lambda ks: [()] + [x for i in range(12) for x in [R.choice([("add", ks.pop(), i), ("absorb", [(ks.pop(), j) for j in range(R.randint(0, 6))]), ("remove_min",), ("min",)]), ("right_edge_ok",)]] + [("size",), ("remove_min",), ("remove_min",)])(R.sample(range(500), 120))' }),
  cls({ name: 'DaryHeap', en: 'A heap in which every node has up to d children: `DaryHeap(d)`, `push(x)`, `pop()` (`IndexError`), `items()`. The children of i are d·i + 1 … d·i + d, the parent is (i − 1) // d. (For equal children take the leftmost.)', hi: 'Heap jisme har node ke d tak children: `DaryHeap(d)`, `push(x)`, `pop()` (`IndexError`), `items()`. i ke children d·i + 1 … d·i + d, parent (i − 1) // d. (Barabar children mein sabse left.)', forbid: ['heapq'],
    starter: c`class DaryHeap:
    def __init__(self, d):
        self._d, self._a = d, []

    def items(self):
        return self._a[:]
`,
    sol: c`class DaryHeap:
    def __init__(self, d):
        self._d, self._a = d, []

    def items(self):
        return self._a[:]

    def push(self, x):
        a, i = self._a, len(self._a)
        a.append(x)
        while i and x < a[(i - 1) // self._d]:
            a[i] = a[(i - 1) // self._d]
            i = (i - 1) // self._d
        a[i] = x

    def pop(self):
        a = self._a
        smallest, x = a[0], a.pop()
        if a:
            i = 0
            while True:
                children = range(self._d * i + 1, min(self._d * i + self._d + 1, len(a)))
                child = min(children, key=a.__getitem__, default=None)
                if child is None or x <= a[child]:
                    break
                a[i] = a[child]
                i = child
            a[i] = x
        return smallest`,
    ops: '[[(3,), ("push", 5), ("push", 4), ("push", 9), ("push", 1), ("push", 2), ("items",), ("pop",), ("items",), ("pop",), ("pop",), ("pop",), ("pop",), ("pop",)]]', gen: '[(R.randint(2, 5),)] + [R.choice([("push", R.randint(0, 30)), ("push", R.randint(0, 30)), ("pop",), ("items",)]) for _ in range(30)]' }),

  h('Practice: sorting', 'Practice: sorting'),
  fn({ en: '**Heap sort, step by step.** Return the states of the list: after building the max-heap (bottom-up), and after each round "swap the first with the last of the heap, sift down" (n − 1 rounds).', hi: '**Heap sort, kadam-kadam.** List ke states return karo: max-heap banane ke baad (neeche se upar), aur har round "heap ka pehla aakhri se swap, sift down" ke baad (n − 1 rounds).', sig: 'heap_sort_states(a)', one: true, forbid: ['heapq', 'sorted', 'sort'],
    sol: c`def heap_sort_states(a):
    a = a[:]

    def down(i, n):
        while 2 * i + 1 < n:
            child = 2 * i + 1
            if child + 1 < n and a[child + 1] > a[child]:
                child += 1
            if a[i] >= a[child]:
                return
            a[i], a[child] = a[child], a[i]
            i = child

    n = len(a)
    for i in reversed(range(n // 2)):
        down(i, n)
    states = [a[:]]
    for end in range(n - 1, 0, -1):
        a[0], a[end] = a[end], a[0]
        down(0, end)
        states.append(a[:])
    return states`, gen: '[R.randint(0, 40) for _ in range(R.randint(0, 9))]', ex: ['heap_sort_states([2, 9, 4]) == [[9, 2, 4], [4, 2, 9], [2, 4, 9]]'] }),
  fn({ en: 'Heap sort **ascending, in place, with a MIN-heap**: a normal min-heap would leave the numbers falling. Trick: let the heap grow from the **right end**: the root is `a[-1]`, node i stands at `a[-1 - i]`. Then the finished numbers appear on the left. Sort the given list in place.', hi: '**MIN-heap se badhte kram mein, wahin** heap sort: aam min-heap numbers ghatte kram mein chhodta. Trick: heap ko **right sire** se banao: root `a[-1]`, node i `a[-1 - i]` par. Phir tayyar numbers left mein aate hain. Di gayi list wahin sort karo.', sig: 'min_heap_sort(a)', one: true, mutate: 0, forbid: ['heapq', 'sorted', 'sort', 'reverse', 'reversed'],
    sol: c`def min_heap_sort(a):
    n = len(a)

    def down(i, size):
        """Node i is a[n - 1 - i]."""
        while 2 * i + 1 < size:
            child = 2 * i + 1
            if child + 1 < size and a[n - 2 - child] < a[n - 1 - child]:
                child += 1
            if a[n - 1 - i] <= a[n - 1 - child]:
                return
            a[n - 1 - i], a[n - 1 - child] = a[n - 1 - child], a[n - 1 - i]
            i = child

    for i in range(n // 2 - 1, -1, -1):
        down(i, n)
    for size in range(n - 1, 0, -1):
        # the smallest is at the right end; the last heap node is at the left border
        a[n - 1], a[n - 1 - size] = a[n - 1 - size], a[n - 1]
        down(0, size)`, ref: c`def min_heap_sort(a):
    a[:] = sorted(a)`, gen: 'rand_list(R, nmax=14)', ex: [] }),
  fn({ en: '**Two old friends.** Sort with a priority queue P: phase 1 moves the numbers from the list into P, phase 2 takes the smallest out again and again. `kind` is `"selection"` (P is an unsorted list, new numbers are appended) or `"insertion"` (P is kept sorted, smallest first). Return the content of P after each of the 2n moves.', hi: '**Do purane dost.** Priority queue P se sort: phase 1 numbers list se P mein, phase 2 baar-baar sabse chhota bahar. `kind` `"selection"` (P unsorted list, naye numbers append) ya `"insertion"` (P sorted, sabse chhota pehle). Har 2n moves ke baad P ka saamaan return karo.', sig: 'pq_sort_states(nums, kind)',
    sol: c`def pq_sort_states(nums, kind):
    P, states = [], []
    for x in nums:
        i = len(P)
        if kind == "insertion":
            while i and P[i - 1] > x:
                i -= 1
        P.insert(i, x)
        states.append(P[:])
    while P:
        P.pop(min(range(len(P)), key=P.__getitem__))      # insertion: always index 0
        states.append(P[:])
    return states`, gen: '([R.randint(0, 30) for _ in range(R.randint(0, 6))], R.choice(["selection", "insertion"]))', ex: ['pq_sort_states([3, 1, 2], "selection") == [[3], [3, 1], [3, 1, 2], [3, 2], [3], []]', 'pq_sort_states([3, 1, 2], "insertion") == [[3], [1, 3], [1, 2, 3], [2, 3], [3], []]'] }),

  h('Practice: a priority search tree', 'Practice: priority search tree'),
  p(`Points (x, y): "all points with x between a and b **and** y at least c". A tree can be a search tree in x and a heap in y at the same time. Take a complete tree whose leaves are the points from left to right. Then run a tournament: the point with the highest y wins the whole tree and moves to the root. In every subtree the best point that is **still there** moves to its root, and so on. If a subtree is used up, its node stays empty.

Built from the bottom (every node pulls up the better of its two children, and the hole sinks down), this costs only O(n), just like building a heap.`,
    `Points (x, y): "x a aur b ke beech **aur** y kam se kam c wale saare points". Ek tree x mein search tree aur y mein heap ek saath ho sakta hai. Complete tree lo jiski leaves left se right points hain. Phir tournament: sabse oonche y wala point poora tree jeet kar root par jaata hai. Har subtree mein jo sabse accha point **abhi bacha** hai wo uske root par, aur aise hi aage. Subtree khatam ho to uska node khaali.

Neeche se banao (har node dono children mein behtar ko upar kheenchta hai, aur khaali jagah neeche doobti hai) to sirf O(n) lagta hai, heap banane jaisa.`),
  fn({ en: 'Build it: `points` has 2^k points sorted by x (all x and all y different). Return the list `top` of the 2n − 1 nodes in level order (children of i: 2i + 1, 2i + 2): each node holds its point, or None if nothing was left for it. O(n).', hi: 'Banao: `points` mein x se sorted 2^k points (saare x alag, saare y alag). Level order mein 2n − 1 nodes ki list `top` return karo (i ke children 2i + 1, 2i + 2): har node ka point, ya uske liye kuch na bacha ho to None. O(n).', sig: 'build_pst(points)', one: true,
    sol: c`def build_pst(points):
    n = len(points)
    top = [None] * (n - 1) + list(points)            # the leaves hold the points

    def better(i, j):
        """The child that sends its point up."""
        if top[j] is None:
            return i
        if top[i] is None:
            return j
        return i if top[i][1] > top[j][1] else j

    for start in reversed(range(n - 1)):
        i = start
        while i < n - 1:                               # the hole sinks to the bottom
            child = better(2 * i + 1, 2 * i + 2)
            top[i], top[child] = top[child], None
            i = child
    return top`, ref: c`def build_pst(points):
    n = len(points)
    top = [None] * (2 * n - 1)
    def go2(i, pts, alive):
        if not alive:
            return
        best = max(alive, key=lambda q: q[1])
        top[i] = best
        if len(pts) > 1:
            m = len(pts) // 2
            go2(2 * i + 1, pts[:m], [q for q in alive if q in pts[:m] and q != best])
            go2(2 * i + 2, pts[m:], [q for q in alive if q in pts[m:] and q != best])
    go2(0, list(points), list(points))
    return top`, gen: '(lambda n: [list(q) for q in zip(sorted(R.sample(range(40), n)), R.sample(range(40), n))])(2 ** R.randint(0, 3))', ex: ['build_pst([[1, 5], [2, 9]]) == [[2, 9], [1, 5], None]', 'build_pst([[1, 4], [2, 8], [3, 1], [4, 6]]) == [[2, 8], [1, 4], [4, 6], None, None, [3, 1], None]'] }),
  fn({ en: 'Use it: `points` as before. Return all points with a ≤ x ≤ b and y ≥ c, in any order. Build the tree; at a node stop if its point is missing or lower than c, and go only into subtrees whose x range meets [a, b].', hi: 'Use karo: `points` pehle jaise. a ≤ x ≤ b aur y ≥ c wale saare points, kisi bhi kram mein, return karo. Tree banao; node ka point na ho ya c se neeche ho to ruko, aur sirf un subtrees mein jao jinki x range [a, b] se milti hai.', sig: 'three_sided(points, a, b, c)', mode: 'sorted',
    sol: c`def three_sided(points, a, b, c):
    n = len(points)
    top = [None] * (n - 1) + list(points)
    for start in reversed(range(n - 1)):
        i = start
        while i < n - 1:
            i1, i2 = 2 * i + 1, 2 * i + 2
            left_wins = top[i2] is None or (top[i1] is not None and top[i1][1] > top[i2][1])
            child = i1 if left_wins else i2
            top[i], top[child] = top[child], None
            i = child
    found = []

    def look(i, low, high):
        """Node i covers points[low:high]."""
        if i >= len(top) or top[i] is None or top[i][1] < c:
            return                                       # everything below is lower still
        if points[high - 1][0] < a or points[low][0] > b:
            return
        if a <= top[i][0] <= b:
            found.append(top[i])
        mid = (low + high) // 2
        if high - low > 1:
            look(2 * i + 1, low, mid)
            look(2 * i + 2, mid, high)

    look(0, 0, n)
    return found`, ref: c`def three_sided(points, a, b, c):
    return [q for q in points if a <= q[0] <= b and q[1] >= c]`, gen: '(lambda n: ([list(q) for q in zip(sorted(R.sample(range(40), n)), R.sample(range(40), n))], R.randint(0, 25), R.randint(10, 40), R.randint(0, 35)))(2 ** R.randint(0, 4))', n: 40, ex: ['sorted(three_sided([[1, 4], [2, 8], [3, 1], [4, 6]], 2, 4, 5)) == [[2, 8], [4, 6]]'] }),
);
