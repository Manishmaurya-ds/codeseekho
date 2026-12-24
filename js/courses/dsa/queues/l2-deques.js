// DSA › Queues › 2. Deques and sliding-window extremes with a monotonic deque. Original lesson for CodeSeekho.
import { c, p, h, tip, warn, ex, quiz, mcq, out, fn, cls, lesson } from '../kit.js';

const withRun = (stub, sol, runner) => ({
  starter: `${stub.trim()}\n\n\n# test helper: leave this part as it is\n${runner.trim()}\n`,
  sol: `${sol.trim()}\n\n\n${runner.trim()}`,
});
const TOOLS = c`class Box:
    """A deque D, a queue Q and a stack S with only their official operations."""

    def __init__(self, items=()):
        self.__d = list(items)

    def __len__(self):
        return len(self.__d)

    def show(self):
        return list(self.__d)

    # deque D
    def add_first(self, x): self.__d.insert(0, x)
    def add_last(self, x): self.__d.append(x)
    def delete_first(self): return self.__d.pop(0)
    def delete_last(self): return self.__d.pop()

    # queue Q
    def enqueue(self, x): self.__d.append(x)
    def dequeue(self): return self.__d.pop(0)

    # stack S
    def push(self, x): self.__d.append(x)
    def pop(self): return self.__d.pop()
`;

export default lesson('deques', 'Deques and the monotonic deque', 'Deques aur monotonic deque',
  p(`Sometimes the line at a restaurant is a bit special: a couple at the **front** steps back in after finding their table taken, and somebody at the **back** loses patience and leaves. So items come and go at **both ends**. Such a container is called a **deque** (say "deck"), short for *double-ended queue*.

| Operation | Python's \`collections.deque\` | Cost |
|---|---|---|
| add at the back / front | \`d.append(x)\` / \`d.appendleft(x)\` | O(1) |
| remove at the back / front | \`d.pop()\` / \`d.popleft()\` | O(1) |
| look at the ends | \`d[0]\`, \`d[-1]\` | O(1) |
| turn the whole deque | \`d.rotate(k)\` (k > 0: to the right) | O(k) |
| read in the middle | \`d[i]\` | O(n), so avoid it |
| fixed size | \`deque(maxlen=n)\` | adding to a full one drops an item at the **other** end |

A deque can play a stack (use one end) or a queue (use both), so it is a general tool. \`deque(maxlen=10)\` is a one-line "last 10 items" memory.`,
    `Kabhi restaurant ki line thodi khaas hoti hai: **aage** ka joda table bhari dekhkar wapas aage aa jaata hai, aur **peeche** wala bore hokar chala jaata hai. Yaani items **dono siron** par aate-jaate hain. Aise container ko **deque** ("deck" bolo) kehte hain, *double-ended queue* ka chhota roop.

| Operation | Python ka \`collections.deque\` | Keemat |
|---|---|---|
| peeche / aage jodo | \`d.append(x)\` / \`d.appendleft(x)\` | O(1) |
| peeche / aage se hatao | \`d.pop()\` / \`d.popleft()\` | O(1) |
| siron ko dekho | \`d[0]\`, \`d[-1]\` | O(1) |
| poora deque ghumao | \`d.rotate(k)\` (k > 0: right ki taraf) | O(k) |
| beech mein padho | \`d[i]\` | O(n), isliye bacho |
| fixed size | \`deque(maxlen=n)\` | bhare mein jodne par **doosre** sire se item girta hai |

Deque stack bhi ban sakta hai (ek sira use karo) aur queue bhi (dono), isliye ye general tool hai. \`deque(maxlen=10)\` ek line mein "aakhri 10 items" ki yaad hai.`),

  h('How a deque works inside', 'Deque andar se kaise chalta hai'),
  p(`With a circular array both ends are cheap. Adding at the back uses slot \`(front + size) % N\`, exactly as in a queue. Adding at the front moves the sign one place back: \`front = (front − 1) % N\`. In Python \`(0 − 1) % 8\` is 7, so the wrap-around happens by itself.

A doubly linked list works as well; a singly linked one doesn't, because removing the last node needs the node before it. Python's own deque is a doubly linked list of small arrays: the best of both.`,
    `Circular array mein dono sire saste hain. Peeche jodna slot \`(front + size) % N\` use karta hai, bilkul queue jaisa. Aage jodna board ko ek jagah peeche le jaata hai: \`front = (front − 1) % N\`. Python mein \`(0 − 1) % 8\` 7 hai, isliye ghoomna khud ho jaata hai.

Doubly linked list bhi chalti hai; singly linked nahi, kyunki aakhri node hataane ke liye usse pehla node chahiye. Python ka apna deque chhote arrays ki doubly linked list hai: dono ka best.`),
  ex('A window that remembers its maximum', 'Window jo apna maximum yaad rakhti hai', c`from collections import deque

def window_max(nums, k):
    out, d = [], deque()                    # indexes; their values decrease from front to back
    for i, x in enumerate(nums):
        while d and nums[d[-1]] <= x:
            d.pop()                         # smaller AND older than x: never a maximum again
        d.append(i)
        if d[0] <= i - k:
            d.popleft()                     # the front index has left the window
        if i >= k - 1:
            out.append(nums[d[0]])          # the front is the maximum
        print(f"i={i} x={x}: candidates", [nums[j] for j in d])
    return out

print(window_max([1, 3, -1, -3, 5, 3], 3))`,
    `- A **monotonic deque** keeps only values that can still become the maximum. If a newer value is at least as big, the older one is useless: it is smaller and leaves the window earlier.
- So the candidates always decrease, and the front one is the current maximum.
- Old candidates leave at the **front** (they are out of the window), beaten ones at the **back**. That's why we need both ends.
- Every index enters and leaves at most once: O(n), however big k is.`,
    `- **Monotonic deque** sirf un values ko rakhta hai jo ab bhi maximum ban sakti hain. Agar nayi value kam se kam utni badi hai to purani bekaar: wo chhoti hai aur window se pehle jaayegi.
- Isliye candidates hamesha ghatte hain, aur aage wala abhi ka maximum hai.
- Purane candidates **aage** se jaate hain (window se bahar), haare hue **peeche** se. Isiliye dono sire chahiye.
- Har index zyada se zyada ek baar aata aur jaata hai: O(n), k chahe kitna bada ho.`),
  tip(`Sliding-window minimum: the same code with \`>=\` instead of \`<=\`. For "maximum − minimum ≤ limit" problems keep **two** deques, one of each kind.`,
    `Sliding-window minimum: wahi code \`<=\` ki jagah \`>=\` ke saath. "maximum − minimum ≤ limit" wale problems mein **do** deques rakho, dono kism ka ek.`),
  warn(`Slicing doesn't work on a deque (\`d[1:3]\` is an error), and \`d[i]\` in the middle is slow. If you need a lot of random access, a list is the better choice.`,
    `Deque par slicing nahi chalti (\`d[1:3]\` error hai), aur beech ka \`d[i]\` dheema hai. Bahut random access chahiye to list behtar hai.`),

  quiz(
    out('from collections import deque\nd = deque()\nd.appendleft(3)\nd.append(8)\nd.append(5)\nd.appendleft(1)\na = d.pop()\nb = d.popleft()\nd.append(7)\nprint(a, b, list(d))', '5 1 [3, 8, 7]', 'pop takes from the back, popleft from the front.', 'pop peeche se, popleft aage se leta hai.'),
    out('from collections import deque\nd = deque([1, 2, 3, 4, 5])\nd.rotate(2)\nprint(list(d))', '[4, 5, 1, 2, 3]', 'Two items move from the back to the front.', 'Do items peeche se aage aate hain.'),
    out('from collections import deque\nd = deque(maxlen=3)\nfor x in range(6):\n    d.append(x)\nd.appendleft(9)\nprint(list(d))', '[9, 3, 4]', 'append drops at the left; appendleft drops at the right.', 'append left se giraata hai; appendleft right se.'),
    mcq('In the window-maximum deque, why can a smaller older value be thrown away?', 'Window-maximum deque mein chhoti purani value kyun phenk sakte hain?', [['While it is in the window, the newer bigger one is there too', 'Jab tak wo window mein hai, nayi badi value bhi wahin hai'], ['Because the window is small', 'Kyunki window chhoti hai'], ['It could still be needed', 'Wo ab bhi chahiye ho sakti hai']], 0, 'The newer one leaves later, so the older can never be the maximum.', 'Nayi baad mein jaati hai, isliye purani kabhi maximum nahi ban sakti.'),
    mcq('Adding at the front of a circular array with N slots: new front =', 'N slots ke circular array mein aage jodna: naya front =', ['(front − 1) % N', '(front + 1) % N', '(front + size) % N', 'front − 1'], 0, 'One place back, wrapping from 0 to N − 1.', 'Ek jagah peeche, 0 se N − 1 par ghoomkar.'),
    mcq('Which structure can\'t remove at **both** ends in O(1)?', 'Kaunsa structure **dono** siron se O(1) mein nahi hata sakta?', [['A singly linked list with head and tail', 'Head aur tail wali singly linked list'], ['A doubly linked list', 'Doubly linked list'], ['A circular array', 'Circular array']], 0, 'After removing the tail you would need its predecessor.', 'Tail hataane ke baad uska pichhla node chahiye.'),
  ),

  h('Practice: building and using deques', 'Practice: deques banana aur use karna'),
  fn({ en: '`ops` works on an empty deque: `("first", x)` adds at the front, `("last", x)` at the back, `"-first"` and `"-last"` remove an end (`None` if empty). Return `(list of removed values, final deque as a list)`.', hi: '`ops` khaali deque par chalta hai: `("first", x)` aage jodta hai, `("last", x)` peeche, `"-first"` aur `"-last"` sira hataate hain (khaali ho to `None`). `(hataayi values ki list, aakhri deque list mein)` return karo.', sig: 'deque_log(ops)', one: true,
    sol: c`from collections import deque

def deque_log(ops):
    d, removed = deque(), []
    for op in ops:
        if op == "-first":
            removed.append(d.popleft() if d else None)
        elif op == "-last":
            removed.append(d.pop() if d else None)
        elif op[0] == "first":
            d.appendleft(op[1])
        else:
            d.append(op[1])
    return removed, list(d)`, gen: '[R.choice(["-first", "-last", ("first", R.randint(0, 9)), ("last", R.randint(0, 9)), ("last", R.randint(0, 9))]) for _ in range(R.randint(0, 12))]', ex: ['deque_log([("first", 4), ("last", 8), ("first", 5), "-last", "-first"]) == ([8, 5], [4])'] }),
  cls({ name: 'MyCircularDeque', en: 'A deque with at most k items on a **circular array**: `insertFront(v)`, `insertLast(v)`, `deleteFront()`, `deleteLast()` return True/False; `getFront()`, `getRear()` return a value or −1; `isEmpty()`, `isFull()`.', hi: '**Circular array** par zyada se zyada k items wala deque: `insertFront(v)`, `insertLast(v)`, `deleteFront()`, `deleteLast()` True/False; `getFront()`, `getRear()` value ya −1; `isEmpty()`, `isFull()`.', forbid: ['deque', 'append', 'insert(', 'pop'],
    starter: c`class MyCircularDeque:
    def __init__(self, k):
        pass

    def insertFront(self, value):
        pass

    def insertLast(self, value):
        pass

    def deleteFront(self):
        pass

    def deleteLast(self):
        pass

    def getFront(self):
        pass

    def getRear(self):
        pass

    def isEmpty(self):
        pass

    def isFull(self):
        pass
`,
    sol: c`class MyCircularDeque:
    def __init__(self, k):
        self.data, self.front, self.size = [None] * k, 0, 0

    def insertFront(self, value):
        if self.isFull():
            return False
        self.front = (self.front - 1) % len(self.data)
        self.data[self.front] = value
        self.size += 1
        return True

    def insertLast(self, value):
        if self.isFull():
            return False
        self.data[(self.front + self.size) % len(self.data)] = value
        self.size += 1
        return True

    def deleteFront(self):
        if self.isEmpty():
            return False
        self.front = (self.front + 1) % len(self.data)
        self.size -= 1
        return True

    def deleteLast(self):
        if self.isEmpty():
            return False
        self.size -= 1
        return True

    def getFront(self):
        return -1 if self.isEmpty() else self.data[self.front]

    def getRear(self):
        return -1 if self.isEmpty() else self.data[(self.front + self.size - 1) % len(self.data)]

    def isEmpty(self):
        return self.size == 0

    def isFull(self):
        return self.size == len(self.data)`,
    ops: '[[(2,), (\'getFront\',), (\'deleteFront\',), (\'insertFront\', 3), (\'getRear\',), (\'isFull\',), (\'isEmpty\',), (\'insertLast\', 3), (\'insertLast\', 1), (\'getFront\',), (\'insertLast\', 4), (\'deleteLast\',), (\'insertFront\', 2), (\'deleteLast\',), (\'isEmpty\',), (\'isEmpty\',), (\'deleteFront\',), (\'getFront\',), (\'deleteLast\',), (\'getRear\',), (\'isEmpty\',), (\'getFront\',), (\'getRear\',)]]',
    gen: '[(R.randint(1, 4),)] + [R.choice([("insertFront", R.randint(0, 9)), ("insertLast", R.randint(0, 9)), ("deleteFront",), ("deleteLast",), ("getFront",), ("getRear",), ("isEmpty",), ("isFull",)]) for _ in range(22)]' }),
  cls({ name: 'RingDeque', en: '**Rebuild Python\'s deque** on a circular array: `RingDeque(items, maxlen)` (`maxlen` may be `None`: then grow when needed). `append(x)`, `appendleft(x)`; on a full bounded deque they push an item out at the opposite end (with maxlen 0 nothing is stored). `pop()`, `popleft()` raise `IndexError` when empty. Also `rotate(k)` (any integer), `get(i)` (0-based, negative allowed, else `IndexError`), `count(x)`, `remove(x)` (first occurrence; `ValueError` if absent), `clear()`, `__len__()`, `items()` as a list.', hi: 'Circular array par **Python ka deque dobara banao**: `RingDeque(items, maxlen)` (`maxlen` `None` ho sakta hai: tab zaroorat par badho). `append(x)`, `appendleft(x)`; bhare bounded deque par ye doosre sire se item gira dete hain (maxlen 0 par kuch store nahi hota). `pop()`, `popleft()` khaali ho to `IndexError`. Aur `rotate(k)` (koi bhi integer), `get(i)` (0-based, negative allowed, warna `IndexError`), `count(x)`, `remove(x)` (pehla; na ho to `ValueError`), `clear()`, `__len__()`, `items()` list mein.', forbid: ['deque'],
    starter: c`class RingDeque:
    def __init__(self, items=(), maxlen=None):
        pass
`,
    sol: c`class RingDeque:
    def __init__(self, items=(), maxlen=None):
        self._max = maxlen
        self.clear()
        for x in items:
            self.append(x)

    def clear(self):
        self._d, self._front, self._n = [None] * 4, 0, 0

    def __len__(self):
        return self._n

    def _slot(self, i):
        return (self._front + i) % len(self._d)

    def _make_room(self):
        if self._n == len(self._d):
            self._d = self.items() + [None] * self._n      # in order, starting at slot 0
            self._front = 0

    def append(self, x):
        if self._max == 0:
            return
        if self._n == self._max:
            self.popleft()
        self._make_room()
        self._d[self._slot(self._n)] = x
        self._n += 1

    def appendleft(self, x):
        if self._max == 0:
            return
        if self._n == self._max:
            self.pop()
        self._make_room()
        self._front = self._slot(-1)
        self._d[self._front] = x
        self._n += 1

    def pop(self):
        if self._n == 0:
            raise IndexError("empty")
        self._n -= 1
        return self._d[self._slot(self._n)]

    def popleft(self):
        if self._n == 0:
            raise IndexError("empty")
        x = self._d[self._front]
        self._front = self._slot(1)
        self._n -= 1
        return x

    def rotate(self, k):
        if self._n:
            for _ in range(k % self._n):
                self.appendleft(self.pop())

    def get(self, i):
        if i < 0:
            i += self._n
        if not 0 <= i < self._n:
            raise IndexError("index out of range")
        return self._d[self._slot(i)]

    def items(self):
        return [self._d[self._slot(i)] for i in range(self._n)]

    def count(self, x):
        return self.items().count(x)

    def remove(self, x):
        for i in range(self._n):
            if self._d[self._slot(i)] == x:
                for k in range(i, self._n - 1):            # close the gap
                    self._d[self._slot(k)] = self._d[self._slot(k + 1)]
                self._n -= 1
                return
        raise ValueError("not in the deque")`,
    ref: c`from collections import deque


class RingDeque:
    def __init__(self, items=(), maxlen=None):
        self.d = deque(items, maxlen)

    def get(self, i):
        return self.d[i]

    def items(self):
        return list(self.d)

    def __len__(self):
        return len(self.d)

    def __getattr__(self, name):
        return getattr(self.d, name)`,
    ops: '[[([1, 2, 3],), ("appendleft", 0), ("append", 4), ("append", 5), ("items",), ("rotate", 2), ("items",), ("get", -1), ("get", 9), ("remove", 0), ("remove", 77), ("items",), ("clear",), ("pop",), ("__len__",)], [([1, 2, 3], 2), ("items",), ("appendleft", 9), ("items",)], [([1], 0), ("append", 5), ("items",)]]',
    gen: '[(rand_list(R, lo=0, hi=5, nmax=5), R.choice([None, None, 1, 3, 4]))] + [x for _ in range(16) for x in (R.choice([("append", R.randint(0, 5)), ("append", R.randint(0, 5)), ("appendleft", R.randint(0, 5)), ("pop",), ("popleft",), ("rotate", R.randint(-7, 7)), ("get", R.randint(-4, 4)), ("count", R.randint(0, 5)), ("remove", R.randint(0, 5))]), ("items",))]', n: 25 }),
  fn({ en: 'D is a deque holding 1..7 in order, Q an empty **queue**. Using only operations on D and Q (no other variables), make D equal to 1, 2, 4, 3, 5, 6, 7. The class in the starter offers `add_first`, `add_last`, `delete_first`, `delete_last` for D and `enqueue`, `dequeue` for Q.', hi: 'D deque mein 1..7 kram se hain, Q khaali **queue**. Sirf D aur Q ke operations se (aur koi variable nahi) D ko 1, 2, 4, 3, 5, 6, 7 banao. Starter ki class D ke liye `add_first`, `add_last`, `delete_first`, `delete_last` aur Q ke liye `enqueue`, `dequeue` deti hai.', sig: 'run()', cases: '[()]',
    ...withRun(TOOLS + c`

def rearrange(D, Q):
    pass`, TOOLS + c`

def rearrange(D, Q):
    for _ in range(2):
        Q.enqueue(D.delete_first())        # 1 2 wait in Q
    D.add_last(D.delete_first())           # 3 goes to the back:  4 5 6 7 3
    Q.enqueue(D.delete_first())            # Q: 1 2 4
    Q.enqueue(D.delete_last())             # Q: 1 2 4 3
    for _ in range(3):
        Q.enqueue(D.delete_first())        # Q: 1 2 4 3 5 6 7
    for _ in range(7):
        D.add_last(Q.dequeue())`, c`def run():
    D, Q = Box(range(1, 8)), Box()
    rearrange(D, Q)
    return D.show(), len(Q)`), ex: ['run() == ([1, 2, 4, 3, 5, 6, 7], 0)'] }),
  fn({ en: 'The same task, but the helper is an empty **stack** S (`push`, `pop`).', hi: 'Wahi kaam, par madad ke liye khaali **stack** S hai (`push`, `pop`).', sig: 'run()', cases: '[()]',
    ...withRun(TOOLS + c`

def rearrange(D, S):
    pass`, TOOLS + c`

def rearrange(D, S):
    for _ in range(2):
        S.push(D.delete_first())           # S: 1 2
    D.add_last(D.delete_first())           # D: 4 5 6 7 3
    S.push(D.delete_first())               # S: 1 2 4
    S.push(D.delete_last())                # S: 1 2 4 3   D: 5 6 7
    for _ in range(4):
        D.add_first(S.pop())               # coming off the stack at the front keeps the order`, c`def run():
    D, S = Box(range(1, 8)), Box()
    rearrange(D, S)
    return D.show(), len(S)`), ex: ['run() == ([1, 2, 4, 3, 5, 6, 7], 0)'] }),
  cls({ name: 'TwoStackDeque', en: 'Build a deque from **two stacks** (lists used only at the end): one holds the front half (its top is the front), the other the back half (its top is the back). `add_first(x)`, `add_last(x)`, `delete_first()`, `delete_last()` (`None` when empty), `__len__()`. When a side is empty, move **half** of the other side over: then all operations are amortised O(1).', hi: '**Do stacks** (lists sirf ant par use) se deque banao: ek mein aage ka aadha (uska top aage hai), doosre mein peeche ka aadha (uska top peeche hai). `add_first(x)`, `add_last(x)`, `delete_first()`, `delete_last()` (khaali ho to `None`), `__len__()`. Ek taraf khaali ho to doosri taraf ka **aadha** idhar lao: tab saare operations amortised O(1) hain.', forbid: ['deque', 'pop(0)', 'insert'],
    starter: c`class TwoStackDeque:
    def __init__(self):
        self.front, self.back = [], []

    def __len__(self):
        pass

    def add_first(self, x):
        pass

    def add_last(self, x):
        pass

    def delete_first(self):
        pass

    def delete_last(self):
        pass
`,
    sol: c`class TwoStackDeque:
    def __init__(self):
        self.front, self.back = [], []

    def __len__(self):
        return len(self.front) + len(self.back)

    def add_first(self, x):
        self.front.append(x)

    def add_last(self, x):
        self.back.append(x)

    def _share(self, empty, full):
        """Move the lower half of full (at least one item) to the empty stack, turned around."""
        half = (len(full) + 1) // 2
        upper = []
        while len(full) > half:
            upper.append(full.pop())
        while full:
            empty.append(full.pop())
        while upper:
            full.append(upper.pop())

    def delete_first(self):
        if not self.front:
            self._share(self.front, self.back)
        return self.front.pop() if self.front else None

    def delete_last(self):
        if not self.back:
            self._share(self.back, self.front)
        return self.back.pop() if self.back else None`,
    ops: '[[(), ("add_last", 1), ("add_last", 2), ("add_last", 3), ("delete_first",), ("add_first", 9), ("delete_last",), ("delete_last",), ("delete_last",), ("delete_last",), ("__len__",)]]',
    gen: '[()] + [R.choice([("add_first", R.randint(0, 9)), ("add_last", R.randint(0, 9)), ("add_last", R.randint(0, 9)), ("delete_first",), ("delete_last",), ("__len__",)]) for _ in range(24)]', n: 25 }),

  h('Practice: sliding windows with a monotonic deque', 'Practice: monotonic deque ke saath sliding windows'),
  fn({ en: 'Return the maximum of every window of length k. O(n).', hi: 'Length k ki har window ka maximum return karo. O(n).', sig: 'max_sliding_window(nums, k)', big: '([R.randint(0, 10**9) for _ in range(100000)], 50000)', limit: 2,
    sol: c`from collections import deque

def max_sliding_window(nums, k):
    out, d = [], deque()
    for i, x in enumerate(nums):
        while d and nums[d[-1]] <= x:
            d.pop()
        d.append(i)
        if d[0] <= i - k:
            d.popleft()
        if i >= k - 1:
            out.append(nums[d[0]])
    return out`, ref: c`def max_sliding_window(nums, k):
    return [max(nums[i:i + k]) for i in range(len(nums) - k + 1)]`, gen: '(lambda a: (a, R.randint(1, len(a))))(rand_list(R, R.randint(1, 12)))', ex: ['max_sliding_window([18, -8, 9, -1, 16, 0, -2, 16, 20, -3], 10) == [20]', 'max_sliding_window([-12, 3, -15, -7], 3) == [3, 3]'] }),
  fn({ en: 'For every window of length k return `(minimum, maximum)`. Use two deques, one pass.', hi: 'Length k ki har window ke liye `(minimum, maximum)` return karo. Do deques, ek pass.', sig: 'window_ends(nums, k)', big: '([R.randint(0, 10**9) for _ in range(100000)], 30000)', limit: 3,
    sol: c`from collections import deque

def window_ends(nums, k):
    low, high, out = deque(), deque(), []
    for i, x in enumerate(nums):
        while low and nums[low[-1]] >= x:
            low.pop()
        while high and nums[high[-1]] <= x:
            high.pop()
        low.append(i)
        high.append(i)
        if low[0] <= i - k:
            low.popleft()
        if high[0] <= i - k:
            high.popleft()
        if i >= k - 1:
            out.append((nums[low[0]], nums[high[0]]))
    return out`, ref: c`def window_ends(nums, k):
    return [(min(nums[i:i + k]), max(nums[i:i + k])) for i in range(len(nums) - k + 1)]`, gen: '(lambda a: (a, R.randint(1, len(a))))(rand_list(R, R.randint(1, 12)))', ex: ['window_ends([4, 1, 7, 3], 2) == [(1, 4), (1, 7), (3, 7)]'] }),
  fn({ en: 'For every window of length k return the first **negative** number in it, or 0. Keep a queue of the positions of negative numbers.', hi: 'Length k ki har window mein pehla **negative** number, ya 0, return karo. Negative numbers ki positions ki queue rakho.', sig: 'first_negative(nums, k)',
    sol: c`from collections import deque

def first_negative(nums, k):
    q, out = deque(), []
    for i, x in enumerate(nums):
        if x < 0:
            q.append(i)
        if q and q[0] <= i - k:
            q.popleft()
        if i >= k - 1:
            out.append(nums[q[0]] if q else 0)
    return out`, ref: c`def first_negative(nums, k):
    return [next((x for x in nums[i:i + k] if x < 0), 0) for i in range(len(nums) - k + 1)]`, gen: '(lambda a: (a, R.randint(1, len(a))))(rand_list(R, R.randint(1, 12), lo=-5, hi=9))', ex: ['first_negative([12, -1, -7, 8, -15, 30, 16, 28], 3) == [-1, -1, -7, -15, -15, 0]'] }),
  fn({ en: 'Return the length of the longest subarray in which the largest and smallest item differ by at most `limit`.', hi: 'Sabse lambe subarray ki length return karo jisme sabse bade aur sabse chhote item ka farak zyada se zyada `limit` ho.', sig: 'longest_within(nums, limit)', big: '([R.randint(0, 1000) for _ in range(100000)], 900)', limit: 3,
    sol: c`from collections import deque

def longest_within(nums, limit):
    low, high, left, best = deque(), deque(), 0, 0
    for right, x in enumerate(nums):
        while low and nums[low[-1]] >= x:
            low.pop()
        while high and nums[high[-1]] <= x:
            high.pop()
        low.append(right)
        high.append(right)
        while nums[high[0]] - nums[low[0]] > limit:     # shrink from the left
            left += 1
            if low[0] < left:
                low.popleft()
            if high[0] < left:
                high.popleft()
        best = max(best, right - left + 1)
    return best`, ref: c`def longest_within(nums, limit):
    n = len(nums)
    return max(j - i for i in range(n) for j in range(i + 1, n + 1) if max(nums[i:j]) - min(nums[i:j]) <= limit)`, gen: '(rand_list(R, R.randint(1, 10), lo=0, hi=12), R.randint(0, 8))', ex: ['longest_within([12, 2, 3, 0, 11, 12, 11, 11, 9, 7], 0) == 2', 'longest_within([9, 6, 4, 3, 0, 1, 12], 0) == 1'] }),
  fn({ en: 'Return the length of the shortest non-empty subarray with sum ≥ k (k ≥ 1), or −1. Values may be **negative**, so a simple window fails. Use prefix sums and an increasing deque of prefix positions.', hi: 'Jod ≥ k (k ≥ 1) wale sabse chhote non-empty subarray ki length, ya −1. Values **negative** ho sakti hain, isliye saadi window fail hoti hai. Prefix sums aur prefix positions ka badhta deque use karo.', sig: 'shortest_subarray(nums, k)', big: '([R.randint(-1000, 1100) for _ in range(100000)], 10**6)', limit: 3,
    sol: c`from collections import deque

def shortest_subarray(nums, k):
    best, d = len(nums) + 1, deque([(0, 0)])      # (prefix sum, how many items)
    total = 0
    for i, x in enumerate(nums, 1):
        total += x
        while d and total - d[0][0] >= k:
            best = min(best, i - d.popleft()[1])  # a later end would only be longer
        while d and d[-1][0] >= total:
            d.pop()                               # later start with a smaller prefix is always better
        d.append((total, i))
    return best if best <= len(nums) else -1`, ref: c`def shortest_subarray(nums, k):
    n = len(nums)
    return min((j - i for i in range(n) for j in range(i + 1, n + 1) if sum(nums[i:j]) >= k), default=-1)`, gen: '(rand_list(R, R.randint(1, 10), lo=-5, hi=7), R.randint(1, 15))', n: 40, ex: ['shortest_subarray([3, -2, 4, 7, -4, -5, -3, -3, -5, 2], 12) == 4', 'shortest_subarray([0, 5, 4, 6, -4, 4, 0], 2) == 1'] }),
  fn({ en: 'Start at index 0 and jump forward at most k places each time until the last index. The score is the sum of the visited values. Return the largest score. best[i] = nums[i] + max of the previous k bests: a window maximum over results you are still computing.', hi: 'Index 0 se shuru, har baar zyada se zyada k jagah aage koodo, aakhri index tak. Score = dekhi gayi values ka jod. Sabse bada score return karo. best[i] = nums[i] + pichhle k bests ka max: un results par window maximum jo tum abhi nikaal rahe ho.', sig: 'max_result(nums, k)', big: '([R.randint(-10000, 10000) for _ in range(100000)], 40000)', limit: 2,
    sol: c`from collections import deque

def max_result(nums, k):
    best = [0] * len(nums)
    best[0] = nums[0]
    d = deque([0])
    for i in range(1, len(nums)):
        if d[0] < i - k:
            d.popleft()
        best[i] = nums[i] + best[d[0]]
        while d and best[d[-1]] <= best[i]:
            d.pop()
        d.append(i)
    return best[-1]`, ref: c`def max_result(nums, k):
    best = [nums[0]]
    for i in range(1, len(nums)):
        best.append(nums[i] + max(best[max(0, i - k):i]))
    return best[-1]`, gen: '(rand_list(R, R.randint(1, 10), lo=-9, hi=9), R.randint(1, 5))', ex: ['max_result([-6, -9, -7, -9, 1, 3, 6, -9, -5, -3], 2) == -11', 'max_result([4, 6, 7, 9, 0, 8, 5], 5) == 39'] }),
  fn({ en: 'Choose a non-empty subsequence in which neighbours are at most k positions apart in the original list. Return the largest possible sum.', hi: 'Aisi non-empty subsequence chuno jisme padosi asli list mein zyada se zyada k positions door hon. Sabse bada sambhav jod return karo.', sig: 'constrained_sum(nums, k)',
    sol: c`from collections import deque

def constrained_sum(nums, k):
    best, d = [], deque()                       # indexes with decreasing positive best values
    for i, x in enumerate(nums):
        if d and d[0] < i - k:
            d.popleft()
        here = x + (best[d[0]] if d else 0)     # continue the best earlier choice, or start new
        best.append(here)
        while d and best[d[-1]] <= here:
            d.pop()
        if here > 0:                            # a negative sum never helps anybody
            d.append(i)
    return max(best)`, ref: c`def constrained_sum(nums, k):
    best = []
    for i, x in enumerate(nums):
        best.append(x + max([0] + best[max(0, i - k):i]))
    return max(best)`, gen: '(rand_list(R, R.randint(1, 10), lo=-9, hi=9), R.randint(1, 5))', ex: ['constrained_sum([9, 9, -3, -3, -6, 9, -1, -7, -2, 6], 3) == 29', 'constrained_sum([-2, 0, -4, -4, -3, 8], 3) == 8'] }),
  fn({ en: 'Points [x, y] are sorted by x. Return the maximum of yᵢ + yⱼ + |xᵢ − xⱼ| over pairs i < j with |xᵢ − xⱼ| ≤ k. Since xⱼ > xᵢ this is (yⱼ + xⱼ) + (yᵢ − xᵢ): keep the best y − x in a deque.', hi: 'Points [x, y], x se sorted hain. |xᵢ − xⱼ| ≤ k wali jodiyon i < j mein yᵢ + yⱼ + |xᵢ − xⱼ| ka maximum return karo. xⱼ > xᵢ hai isliye ye (yⱼ + xⱼ) + (yᵢ − xᵢ) hai: sabse accha y − x deque mein rakho.', sig: 'max_equation(points, k)',
    sol: c`from collections import deque

def max_equation(points, k):
    best, d = float("-inf"), deque()            # (y - x, x) with decreasing y - x
    for x, y in points:
        while d and d[0][1] < x - k:
            d.popleft()                         # too far to the left
        if d:
            best = max(best, x + y + d[0][0])
        while d and d[-1][0] <= y - x:
            d.pop()
        d.append((y - x, x))
    return best`, ref: c`def max_equation(points, k):
    n = len(points)
    return max(points[i][1] + points[j][1] + points[j][0] - points[i][0]
               for i in range(n) for j in range(i + 1, n) if points[j][0] - points[i][0] <= k)`, gen: '(lambda xs: ([[x, R.randint(-9, 9)] for x in xs], max(xs[1] - xs[0], R.randint(1, 10))))(sorted(R.sample(range(20), R.randint(2, 8))))', ex: ['max_equation([[1, 0], [3, -7], [4, 8], [6, 4], [9, 0]], 7) == 14', 'max_equation([[13, -9], [17, -5]], 6) == -10'] }),
  fn({ en: 'One move flips k consecutive bits (0 ↔ 1). Return the fewest moves to make all bits 1, or −1. Go left to right: a 0 (after earlier flips) must start a flip here. Keep the starts of the flips that still reach you in a queue.', hi: 'Ek move k lagaatar bits ko palat-ta hai (0 ↔ 1). Saare bits 1 karne ke kam se kam moves, ya −1. Left se right jao: (pehle ke flips ke baad) 0 ho to yahin flip shuru karna hi hoga. Jo flips tum tak pahunchte hain unki shuruaat queue mein rakho.', sig: 'min_k_bit_flips(nums, k)',
    sol: c`from collections import deque

def min_k_bit_flips(nums, k):
    active, moves = deque(), 0
    for i, bit in enumerate(nums):
        if active and active[0] <= i - k:
            active.popleft()                    # that flip ended before i
        if (bit + len(active)) % 2 == 0:        # the bit is 0 right now
            if i + k > len(nums):
                return -1
            active.append(i)
            moves += 1
    return moves`, ref: c`def min_k_bit_flips(nums, k):
    a, moves = nums[:], 0
    for i in range(len(a) - k + 1):
        if a[i] == 0:
            for j in range(i, i + k):
                a[j] ^= 1
            moves += 1
    return moves if all(a) else -1`, gen: '(lambda n: ([R.randint(0, 1) for _ in range(n)], R.randint(1, n)))(R.randint(1, 10))', n: 40, ex: ['min_k_bit_flips([1, 0, 1, 0, 1, 1, 1, 0, 1, 0], 2) == 4', 'min_k_bit_flips([1, 0, 1, 1, 1, 0, 1], 7) == -1'] }),
  fn({ en: 'Running k **neighbouring** robots costs max(chargeTimes) + k · sum(runningCosts) of those robots. Return the largest k that is possible within the budget (0 if none). Window + deque for the maximum + running sum.', hi: 'k **padosi** robots chalane ki keemat un robots ka max(chargeTimes) + k · sum(runningCosts) hai. Budget mein sabse bada k return karo (na ho to 0). Window + maximum ke liye deque + running sum.', sig: 'maximum_robots(charge, running, budget)',
    sol: c`from collections import deque

def maximum_robots(charge, running, budget):
    d, total, left, best = deque(), 0, 0, 0
    for right in range(len(charge)):
        total += running[right]
        while d and charge[d[-1]] <= charge[right]:
            d.pop()
        d.append(right)
        while d and charge[d[0]] + (right - left + 1) * total > budget:
            if d[0] == left:
                d.popleft()
            total -= running[left]
            left += 1
        best = max(best, right - left + 1)
    return best`, ref: c`def maximum_robots(charge, running, budget):
    n = len(charge)
    return max((j - i for i in range(n) for j in range(i + 1, n + 1)
                if max(charge[i:j]) + (j - i) * sum(running[i:j]) <= budget), default=0)`, gen: '(lambda n: (rand_list(R, n, lo=1, hi=9), rand_list(R, n, lo=1, hi=5), R.randint(1, 50)))(R.randint(1, 8))', n: 40, ex: ['maximum_robots([2, 4, 8, 5, 1, 1, 2], [4, 5, 5, 3, 3, 5, 5], 7) == 1', 'maximum_robots([8, 8, 2], [5, 3, 5], 39) == 2'] }),

  h('Practice: rotating and dealing', 'Practice: ghumaana aur baantna'),
  fn({ en: 'You reveal the top card, move the next top card to the bottom, reveal the next, and so on. In which order must the deck (all different) lie so that the cards are revealed in increasing order? Return the deck from top to bottom. Go backwards: take the largest card first.', hi: 'Tum upar ka card kholte ho, agla upar wala card neeche rakhte ho, phir agla kholte ho, aur aage. Deck (sab alag) kis kram mein hona chahiye taaki cards badhte kram mein khulen? Deck top se bottom return karo. Ulta chalo: sabse bada card pehle lo.', sig: 'deck_revealed(deck)', one: true,
    sol: c`from collections import deque

def deck_revealed(deck):
    d = deque()
    for card in sorted(deck, reverse=True):
        if d:
            d.appendleft(d.pop())       # undo "move to the bottom"
        d.appendleft(card)              # undo "reveal"
    return list(d)`, ref: c`from collections import deque

def deck_revealed(deck):
    order, places = [0] * len(deck), deque(range(len(deck)))
    for card in sorted(deck):
        order[places.popleft()] = card
        if places:
            places.append(places.popleft())
    return order`, gen: 'R.sample(range(1, 40), R.randint(1, 9))', ex: ['deck_revealed([35, 38, 5, 32, 14, 34]) == [5, 34, 14, 38, 32, 35]', 'deck_revealed([6, 9, 3, 37]) == [3, 9, 6, 37]'] }),
  fn({ en: 'Senators `R` and `D` stand in a line and act in rounds: each senator still in the game bans the **next** opponent (going around). The game ends when only one party is left. Return `"Radiant"` or `"Dire"`. Two queues of positions; the winner of a duel joins again with position + n.', hi: 'Senators `R` aur `D` line mein hain aur rounds mein chalte hain: jo ab bhi game mein hai wo **agle** virodhi ko (gol ghoomkar) ban karta hai. Sirf ek party bachne par khatam. `"Radiant"` ya `"Dire"` return karo. Positions ki do queues; jeetne wala position + n ke saath phir judta hai.', sig: 'predict_victory(senate)', one: true,
    sol: c`from collections import deque

def predict_victory(senate):
    n = len(senate)
    r = deque(i for i, ch in enumerate(senate) if ch == "R")
    d = deque(i for i, ch in enumerate(senate) if ch == "D")
    while r and d:
        i, j = r.popleft(), d.popleft()
        if i < j:                       # R acts first and bans this D
            r.append(i + n)
        else:
            d.append(j + n)
    return "Radiant" if r else "Dire"`, ref: c`def predict_victory(senate):
    line = list(senate)
    i = 0
    while len(set(line)) > 1:
        i %= len(line)
        for step in range(1, len(line)):
            j = (i + step) % len(line)
            if line[j] != line[i]:
                line.pop(j)
                if j < i:
                    i -= 1
                break
        i += 1
    return "Radiant" if line[0] == "R" else "Dire"`, gen: 'rand_str(R, R.randint(1, 10), "RD")', n: 40, ex: ['predict_victory(\'RDRRDRDDDR\') == \'Radiant\'', 'predict_victory(\'DDDDRRDRRD\') == \'Dire\''] }),
  cls({ name: 'ZigzagIterator', en: 'Deal out the items of several lists in turn: first of list 0, first of list 1, …, then the seconds; lists that are finished are skipped. `ZigzagIterator(lists)`, `hasNext()`, `next()`. Keep a queue of (list, position).', hi: 'Kai lists ke items baari-baari do: list 0 ka pehla, list 1 ka pehla, …, phir doosre; khatam lists chhod di jaati hain. `ZigzagIterator(lists)`, `hasNext()`, `next()`. (list, position) ki queue rakho.',
    starter: c`class ZigzagIterator:
    def __init__(self, lists):
        pass

    def hasNext(self):
        pass

    def next(self):
        pass
`,
    sol: c`from collections import deque


class ZigzagIterator:
    def __init__(self, lists):
        self.q = deque((a, 0) for a in lists if a)

    def hasNext(self):
        return bool(self.q)

    def next(self):
        a, i = self.q.popleft()
        if i + 1 < len(a):
            self.q.append((a, i + 1))       # this list waits for its next turn
        return a[i]`,
    ops: '[[([[8], [9, 2]],), (\'hasNext\',), (\'next\',), (\'hasNext\',), (\'next\',), (\'hasNext\',), (\'next\',), (\'hasNext\',)]]',
    gen: '(lambda ls: [(ls,)] + [x for _ in range(sum(map(len, ls))) for x in (("hasNext",), ("next",))] + [("hasNext",)])([rand_list(R, lo=0, hi=9, nmax=4) for _ in range(R.randint(1, 4))])' }),
);
