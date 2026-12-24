// DSA › Queues › 1. Queues from zero: the idea, circular arrays, linked queues, adapters. Original lesson for CodeSeekho.
import { c, p, h, tip, warn, ex, quiz, mcq, out, fn, cls, prog, lesson } from '../kit.js';

const withRun = (stub, sol, runner) => ({
  starter: `${stub.trim()}\n\n\n# test helper: leave this part as it is\n${runner.trim()}\n`,
  sol: `${sol.trim()}\n\n\n${runner.trim()}`,
});
// Small containers with only the allowed operations, for the "use only a queue / a stack" puzzles.
const TOOLS = c`class Queue:
    """Allowed: enqueue, dequeue, first, is_empty, len."""

    def __init__(self, items=()):
        self.__d = list(items)

    def enqueue(self, x):
        self.__d.append(x)

    def dequeue(self):
        return self.__d.pop(0)

    def first(self):
        return self.__d[0]

    def is_empty(self):
        return not self.__d

    def __len__(self):
        return len(self.__d)

    def show(self):
        return list(self.__d)


class Stack:
    """Allowed: push, pop, top, is_empty, len."""

    def __init__(self, items=()):
        self.__d = list(items)

    def push(self, x):
        self.__d.append(x)

    def pop(self):
        return self.__d.pop()

    def top(self):
        return self.__d[-1]

    def is_empty(self):
        return not self.__d

    def __len__(self):
        return len(self.__d)

    def show(self):
        return list(self.__d)
`;

export default lesson('queues', 'Queues from zero: first come, first served', 'Queues zero se: jo pehle aaya, uska kaam pehle',
  p(`Think of the line at a ticket window. New people join **at the back**; the person **at the front** is served and leaves. Nobody jumps in. That's a **queue**.

The rule: **FIFO**, *first in, first out*.

| Operation | What it does | Cost we want |
|---|---|---|
| \`enqueue(x)\` | x joins at the back | O(1) |
| \`dequeue()\` | remove and return the front item | O(1) |
| \`first()\` | look at the front item | O(1) |
| \`is_empty()\`, \`len\` | is anyone waiting, and how many | O(1) |

Where computers use queues:
- a **printer** prints documents in the order they were sent;
- a **web server** handles requests, and messages between programs wait in queues (Kafka, RabbitMQ);
- the **operating system** gives every running program a short time slice in turn;
- **breadth-first search** explores a map level by level (you'll meet it in trees and graphs);
- video players keep a **buffer** of the next seconds.

Stack or queue? If the **newest** item must be handled first, use a stack. If the **oldest** must go first, use a queue.`,
    `Ticket window ki line socho. Naye log **peeche** judte hain; **aage** wale ka kaam hota hai aur wo chala jaata hai. Koi beech mein nahi ghusta. Yahi **queue** hai.

Niyam: **FIFO**, *first in, first out*: jo pehle aaya wo pehle gaya.

| Operation | Kya karta hai | Chahiye keemat |
|---|---|---|
| \`enqueue(x)\` | x peeche judta hai | O(1) |
| \`dequeue()\` | aage wala item hata kar return karo | O(1) |
| \`first()\` | aage wala item dekho | O(1) |
| \`is_empty()\`, \`len\` | koi intezaar mein hai kya, aur kitne | O(1) |

Computers queues kahan use karte hain:
- **printer** documents usi kram mein chhaapta hai jisme bheje gaye;
- **web server** requests sambhaalta hai, aur programs ke beech messages queues mein rukte hain (Kafka, RabbitMQ);
- **operating system** har chalte program ko baari-baari chhota time slice deta hai;
- **breadth-first search** map ko level by level dekhta hai (trees aur graphs mein milega);
- video players agle kuch seconds ka **buffer** rakhte hain.

Stack ya queue? Agar **sabse naya** item pehle sambhaalna hai to stack. Agar **sabse purana** pehle jaaye to queue.`),

  h('Why a plain list is a bad queue', 'Saadi list buri queue kyun hai'),
  p(`\`append\` at the back is fine, but \`pop(0)\` at the front makes everybody step forward one place: O(n) for every person served. Serving 100,000 people that way takes billions of moves.

**Idea: don't move the people, move the "front" sign.** Keep an index \`front\`. Serving means reading \`data[front]\` and increasing \`front\`. Now nobody moves. But the used places at the beginning are wasted…

**Better idea: bend the array into a circle.** After the last slot comes slot 0 again. The position of the k-th waiting person is \`(front + k) % capacity\`. When the circle is full, copy everything into a bigger one, in the right order. This is a **circular array** (ring buffer), and every operation is O(1) amortised.`,
    `Peeche \`append\` theek hai, par aage \`pop(0)\` sabko ek kadam aage badhaata hai: har vyakti par O(n). 100,000 logon ka kaam aise karne mein arbon moves lagte hain.

**Idea: logon ko mat hilaao, "front" ka board hilaao.** Ek index \`front\` rakho. Kaam karna matlab \`data[front]\` padho aur \`front\` badhao. Ab koi nahi hilta. Lekin shuru ki use hui jagah bekaar jaati hai…

**Behtar idea: array ko gol mod do.** Aakhri slot ke baad phir slot 0. k-ve intezaar karte vyakti ki position \`(front + k) % capacity\` hai. Gol bhar jaaye to sab kuch sahi kram mein bade gol mein copy karo. Yahi **circular array** (ring buffer) hai, aur har operation O(1) amortised.`),
  ex('A queue on a circular array', 'Circular array par queue', c`class ArrayQueue:
    def __init__(self, capacity=4):
        self._data = [None] * capacity
        self._front = 0                 # index of the first person
        self._size = 0

    def enqueue(self, x):
        if self._size == len(self._data):
            self._resize(2 * len(self._data))
        back = (self._front + self._size) % len(self._data)
        self._data[back] = x
        self._size += 1

    def dequeue(self):
        x = self._data[self._front]
        self._data[self._front] = None  # forget the item
        self._front = (self._front + 1) % len(self._data)
        self._size -= 1
        return x

    def _resize(self, capacity):
        old, walk = self._data, self._front
        self._data = [None] * capacity
        for k in range(self._size):     # the first person goes to slot 0, and so on
            self._data[k] = old[walk]
            walk = (walk + 1) % len(old)
        self._front = 0

q = ArrayQueue()
for name in "ABCD":
    q.enqueue(name)
print(q.dequeue(), q.dequeue(), q._data, "front =", q._front)
q.enqueue("E"); q.enqueue("F")
print(q._data, "front =", q._front)     # E and F used the free slots at the beginning
q.enqueue("G")
print(q._data, "front =", q._front)     # full: moved to 8 slots, in order`,
    `- After serving A and B, front is 2. E goes to slot (2 + 2) % 4 = 0, F to slot 1: the circle in action.
- With G the ring is full, so \`_resize\` copies from the front onwards: C D E F come to slots 0–3.
- A common mistake is copying \`old[k]\` instead of \`old[walk]\`: then the order gets mixed up whenever front isn't 0.`,
    `- A aur B ke baad front 2 hai. E slot (2 + 2) % 4 = 0 mein, F slot 1 mein jaata hai: gol ghoomna dikh raha hai.
- G par ring bhari hai, isliye \`_resize\` front se shuru karke copy karta hai: C D E F slots 0–3 mein aate hain.
- Aam galti hai \`old[walk]\` ki jagah \`old[k]\` copy karna: tab front 0 na ho to kram bigad jaata hai.`),

  h('A queue of linked nodes, and the ready-made one', 'Linked nodes ki queue, aur bani-banaayi'),
  ex('LinkedQueue and collections.deque', 'LinkedQueue aur collections.deque', c`from collections import deque

class Node:
    def __init__(self, value):
        self.value, self.next = value, None

class LinkedQueue:
    def __init__(self):
        self.head = self.tail = None        # serve at the head, join at the tail

    def enqueue(self, x):
        node = Node(x)
        if self.tail is None:
            self.head = node                # first person: head and tail
        else:
            self.tail.next = node
        self.tail = node

    def dequeue(self):
        x = self.head.value
        self.head = self.head.next
        if self.head is None:
            self.tail = None                # the queue became empty
        return x

q = LinkedQueue()
for x in (1, 2, 3):
    q.enqueue(x)
print(q.dequeue(), q.dequeue())

d = deque([1, 2, 3])                        # what you normally use in Python
d.append(4)                                 # join at the back
print(d.popleft(), d[0], len(d))`,
    `- In a singly linked list, removing at the head is O(1) but removing at the tail is not. So people leave at the head and join at the tail.
- Don't forget the case where the queue becomes empty: tail must become None too.
- In practice use \`collections.deque\`: \`append\` and \`popleft\` are O(1).`,
    `- Singly linked list mein head se hataana O(1) hai par tail se nahi. Isliye log head se jaate hain aur tail par judte hain.
- Queue khaali hone wala case mat bhoolna: tail bhi None hona chahiye.
- Asli kaam mein \`collections.deque\` use karo: \`append\` aur \`popleft\` O(1) hain.`),

  h('Two stacks make a queue', 'Do stacks se ek queue'),
  p(`A stack turns the order around. Turn it around **twice** and it's right again. Use an \`inbox\` and an \`outbox\`: new items are pushed onto the inbox. To serve, pop from the outbox; if the outbox is empty, first move **everything** from the inbox to it (this reverses the order, so the oldest is on top).

Why is this O(1) amortised? Give every new item 4 coins: one for its push onto the inbox, two for the later move (pop and push), one for its final pop. Every item moves only once, so the coins always suffice.`,
    `Stack kram ulta deta hai. **Do baar** ulto to phir sahi. \`inbox\` aur \`outbox\` lo: naye items inbox par push. Serve karne ke liye outbox se pop; outbox khaali ho to pehle inbox ka **sab kuch** usme le jao (isse kram ulta hota hai, isliye sabse purana upar aata hai).

Ye O(1) amortised kyun? Har naye item ko 4 coins do: ek inbox push ka, do baad ke move ke (pop aur push), ek aakhri pop ka. Har item sirf ek baar move hota hai, isliye coins hamesha kaafi hain.`),
  tip(`In Python: \`from collections import deque\`. Use \`q.append(x)\` and \`q.popleft()\`. For threads there is \`queue.Queue\`, which also makes a consumer wait until something arrives.`,
    `Python mein: \`from collections import deque\`. \`q.append(x)\` aur \`q.popleft()\` use karo. Threads ke liye \`queue.Queue\` hai, jo consumer ko kuch aane tak rukwaata bhi hai.`),
  warn(`\`list.pop(0)\` works, so tests on small inputs pass; then the program times out on big ones. If you see \`pop(0)\` or \`insert(0, …)\` inside a loop, change the list to a deque.`,
    `\`list.pop(0)\` chalta hai, isliye chhote inputs par tests pass ho jaate hain; phir bade par time out. Loop ke andar \`pop(0)\` ya \`insert(0, …)\` dikhe to list ko deque banao.`),

  quiz(
    out('from collections import deque\nq = deque()\nq.append(4); q.append(9)\na = q.popleft()\nq.append(1)\nb = q.popleft()\nq.append(7)\nprint(a, b, list(q))', '4 9 [1, 7]', 'The oldest leaves first.', 'Sabse purana pehle jaata hai.'),
    mcq('An empty queue gets 40 enqueues, 12 looks at the front, and 18 dequeues of which 6 found it empty. Size now?', 'Khaali queue par 40 enqueue, 12 baar front dekha, 18 dequeue jinme 6 par khaali mili. Ab size?', ['28', '22', '10', '34'], 0, 'Only 12 dequeues removed something: 40 − 12.', 'Sirf 12 dequeue ne kuch hataaya: 40 − 12.'),
    mcq('That queue is a circular array with 40 slots that never had to grow, front started at 0. Where is front now?', 'Wo queue 40 slots ka circular array thi jo kabhi badhi nahi, front 0 se shuru. Ab front kahan?', ['12', '28', '0', '6'], 0, 'front moves one slot for every successful dequeue: 12 of them.', 'Har safal dequeue par front ek slot badhta hai: 12 baar.'),
    mcq('Where does the next item go in a circular array?', 'Circular array mein agla item kahan jaata hai?', ['(front + size) % capacity', 'front + size', 'size % capacity', '(front − 1) % capacity'], 0, 'size places after the front, wrapping around.', 'front se size jagah aage, ghoomkar.'),
    mcq('A linked queue: at which end should people leave?', 'Linked queue: log kis sire se jaayen?', [['At the head, because removing there is O(1)', 'Head se, kyunki wahan hataana O(1) hai'], ['At the tail', 'Tail se'], ['At either end', 'Kisi bhi sire se']], 0, 'To remove at the tail you would need the node before it.', 'Tail se hataane ke liye usse pehla node chahiye.'),
    mcq('Meera spreads 30 red and 30 blue marbles over two queues. Kabir picks one queue at random and turns it a random number of times; Meera wins if the marble in front is blue. Her best plan?', 'Meera 30 laal aur 30 neele marbles do queues mein baant-ti hai. Kabir ek queue random chunta hai aur use random baar ghumaata hai; aage neela ho to Meera jeeti. Uska sabse accha plan?', [['One blue marble alone; everything else in the other queue', 'Ek neela akela; baaki sab doosri queue mein'], ['30 blue in one, 30 red in the other', '30 neele ek mein, 30 laal doosri mein'], ['15 of each colour in both', 'Dono mein har rang ke 15']], 0, 'Her chance is then 1/2 · 1 + 1/2 · 29/59, about 74.6%. The other two plans give only 50%.', 'Tab chance 1/2 · 1 + 1/2 · 29/59, lagbhag 74.6%. Baaki dono plan sirf 50% dete hain.'),
  ),

  h('Practice: using a queue', 'Practice: queue use karna'),
  fn({ en: '`ops` is a list of operations on an empty queue: a number joins at the back, `"serve"` removes the front. Return the list of removed values (`None` when the queue was empty).', hi: '`ops` khaali queue par operations ki list hai: number peeche judta hai, `"serve"` aage wala hataata hai. Hataayi gayi values ki list return karo (queue khaali thi to `None`).', sig: 'served_values(ops)', one: true, forbid: ['pop(0)'],
    sol: c`from collections import deque

def served_values(ops):
    q, out = deque(), []
    for op in ops:
        if op == "serve":
            out.append(q.popleft() if q else None)
        else:
            q.append(op)
    return out`, gen: '[R.choice(["serve", R.randint(1, 9), R.randint(1, 9)]) for _ in range(R.randint(0, 14))]', ex: ['served_values([6, 2, "serve", 8, "serve", "serve", "serve"]) == [6, 2, 8, None]'] }),
  fn({ en: 'Students stand in a queue; sandwiches lie in a stack (index 0 on top), both of kind 0 or 1. If the front student likes the top sandwich, he takes it and leaves; otherwise he goes to the back. Return how many students can\'t eat (when nobody in the queue wants the top one).', hi: 'Students queue mein khade hain; sandwiches stack mein hain (index 0 upar), dono kism 0 ya 1. Aage wala student upar wala sandwich pasand kare to lekar jaata hai; warna peeche chala jaata hai. Kitne students kha nahi paate (jab queue mein koi upar wala nahi chahta).', sig: 'count_students(students, sandwiches)',
    sol: c`from collections import deque

def count_students(students, sandwiches):
    q, top, refused = deque(students), 0, 0
    while q and refused < len(q):          # a full round without a match means we are stuck
        if q[0] == sandwiches[top]:
            q.popleft()
            top += 1
            refused = 0
        else:
            q.rotate(-1)                   # the front student walks to the back
            refused += 1
    return len(q)`, ref: c`def count_students(students, sandwiches):
    want = [students.count(0), students.count(1)]
    for i, s in enumerate(sandwiches):
        if want[s] == 0:
            return len(sandwiches) - i
        want[s] -= 1
    return 0`, gen: '(lambda n: (rand_list(R, n, lo=0, hi=1), rand_list(R, n, lo=0, hi=1)))(R.randint(1, 9))', ex: ['count_students([1, 1, 0, 0, 0, 1, 1], [1, 1, 0, 1, 1, 1, 0]) == 2', 'count_students([0, 1, 0, 0], [1, 1, 0, 1]) == 3'] }),
  fn({ en: 'Person i wants tickets[i] tickets. Each second the front person buys one ticket and, if he needs more, goes to the back. Return the second at which person k has all his tickets.', hi: 'Vyakti i ko tickets[i] tickets chahiye. Har second aage wala ek ticket khareedta hai aur aur chahiye to peeche jaata hai. Kis second par vyakti k ke saare tickets ho jaate hain, return karo.', sig: 'time_required(tickets, k)',
    sol: c`from collections import deque

def time_required(tickets, k):
    q, seconds = deque(enumerate(tickets)), 0
    while True:
        person, need = q.popleft()
        seconds += 1
        if need > 1:
            q.append((person, need - 1))
        elif person == k:
            return seconds`, ref: c`def time_required(tickets, k):
    return sum(min(t, tickets[k] if i <= k else tickets[k] - 1) for i, t in enumerate(tickets))`, gen: '(lambda a: (a, R.randrange(len(a))))(rand_list(R, R.randint(1, 7), lo=1, hi=6))', ex: ['time_required([2, 4, 5, 4, 5, 3, 5], 1) == 21', 'time_required([4, 3, 5, 6, 1, 4, 3], 5) == 23'] }),
  cls({ name: 'RecentCounter', en: '`ping(t)` records a call at time t (times always increase) and returns how many calls happened in the last 3000 ms, that is in [t − 3000, t]. Drop old calls from the front.', hi: '`ping(t)` time t par ek call likhta hai (time hamesha badhta hai) aur return karta hai ki pichhle 3000 ms mein, yaani [t − 3000, t] mein, kitni calls hui. Purani calls aage se hataao.',
    starter: c`class RecentCounter:
    def __init__(self):
        pass

    def ping(self, t):
        pass
`,
    sol: c`from collections import deque


class RecentCounter:
    def __init__(self):
        self.q = deque()

    def ping(self, t):
        self.q.append(t)
        while self.q[0] < t - 3000:
            self.q.popleft()          # too old, and it can never count again
        return len(self.q)`,
    ops: '[[(), (\'ping\', 317), (\'ping\', 474), (\'ping\', 1135), (\'ping\', 2129), (\'ping\', 3345), (\'ping\', 3714)]]',
    gen: '(lambda t: [()] + [(t.__setitem__(0, t[0] + R.randint(1, 1500)), ("ping", t[0]))[1] for _ in range(R.randint(1, 15))])([0])' }),
  fn({ en: '**Round robin.** Tasks need `work[i]` time units. The scheduler takes the front task, runs it for at most `slice` units, and puts it at the back if it isn\'t finished. Return the list of `(task, finish time)` in the order of finishing.', hi: '**Round robin.** Tasks ko `work[i]` time units chahiye. Scheduler aage wala task leta hai, zyada se zyada `slice` units chalaata hai, aur khatam na ho to peeche rakhta hai. Khatam hone ke kram mein `(task, finish time)` ki list return karo.', sig: 'round_robin(work, slice)',
    sol: c`from collections import deque

def round_robin(work, slice):
    q, now, done = deque(enumerate(work)), 0, []
    while q:
        task, left = q.popleft()
        run = min(slice, left)
        now += run
        if left > run:
            q.append((task, left - run))
        else:
            done.append((task, now))
    return done`, gen: '(rand_list(R, R.randint(0, 6), lo=1, hi=9), R.randint(1, 4))', ex: ['round_robin([3, 1, 4], 2) == [(1, 3), (0, 6), (2, 8)]', 'round_robin([], 2) == []'] }),

  h('Practice: building queues', 'Practice: queues banana'),
  cls({ name: 'MyCircularQueue', en: 'A queue with exactly k places on a circular array: `enQueue(v)` and `deQueue()` return True/False (False when full / empty), `Front()` and `Rear()` return the value or −1, `isEmpty()`, `isFull()`. Don\'t use `deque` or list `append`/`pop`.', hi: 'Circular array par bilkul k jagah wali queue: `enQueue(v)` aur `deQueue()` True/False (bhari / khaali ho to False), `Front()` aur `Rear()` value ya −1, `isEmpty()`, `isFull()`. `deque` ya list ka `append`/`pop` nahi.', forbid: ['deque', 'append', 'pop'],
    starter: c`class MyCircularQueue:
    def __init__(self, k):
        pass

    def enQueue(self, value):
        pass

    def deQueue(self):
        pass

    def Front(self):
        pass

    def Rear(self):
        pass

    def isEmpty(self):
        pass

    def isFull(self):
        pass
`,
    sol: c`class MyCircularQueue:
    def __init__(self, k):
        self.data, self.front, self.size = [None] * k, 0, 0

    def enQueue(self, value):
        if self.isFull():
            return False
        self.data[(self.front + self.size) % len(self.data)] = value
        self.size += 1
        return True

    def deQueue(self):
        if self.isEmpty():
            return False
        self.front = (self.front + 1) % len(self.data)
        self.size -= 1
        return True

    def Front(self):
        return -1 if self.isEmpty() else self.data[self.front]

    def Rear(self):
        return -1 if self.isEmpty() else self.data[(self.front + self.size - 1) % len(self.data)]

    def isEmpty(self):
        return self.size == 0

    def isFull(self):
        return self.size == len(self.data)`,
    ops: '[[(3,), (\'Front\',), (\'Front\',), (\'isFull\',), (\'isFull\',), (\'isEmpty\',), (\'enQueue\', 9), (\'isEmpty\',), (\'deQueue\',), (\'isEmpty\',), (\'Front\',), (\'isEmpty\',), (\'isEmpty\',), (\'deQueue\',), (\'enQueue\', 9), (\'isFull\',), (\'enQueue\', 2), (\'isEmpty\',), (\'deQueue\',), (\'Rear\',), (\'deQueue\',)]]',
    gen: '[(R.randint(1, 4),)] + [R.choice([("enQueue", R.randint(0, 9)), ("enQueue", R.randint(0, 9)), ("deQueue",), ("Front",), ("Rear",), ("isEmpty",), ("isFull",)]) for _ in range(20)]' }),
  cls({ name: 'RingQueue', en: 'A growing circular queue with extras: `RingQueue(maxlen=None)`. Start with 4 slots and double when full. `enqueue(x)` raises `Full` if maxlen items are inside; `dequeue()` and `first()` raise `Empty`; `__len__()`. `rotate()` moves the front item to the back **more cheaply** than dequeue + enqueue (no size changes; nothing happens on an empty queue). `slots()` returns the current number of slots.', hi: 'Extras ke saath badhne wali circular queue: `RingQueue(maxlen=None)`. 4 slots se shuru, bharne par dugni. maxlen items andar hon to `enqueue(x)` `Full`; `dequeue()` aur `first()` `Empty` raise karen; `__len__()`. `rotate()` aage wale ko peeche le jaata hai, dequeue + enqueue se **saste** mein (size nahi badalta; khaali queue par kuch nahi). `slots()` abhi ke slots ki ginti deta hai.',
    starter: c`class Empty(Exception):
    pass


class Full(Exception):
    pass


class RingQueue:
    def __init__(self, maxlen=None):
        self._data = [None] * 4

    def __len__(self):
        pass

    def slots(self):
        return len(self._data)

    def first(self):
        pass

    def enqueue(self, x):
        pass

    def dequeue(self):
        pass

    def rotate(self):
        pass
`,
    sol: c`class Empty(Exception):
    pass


class Full(Exception):
    pass


class RingQueue:
    def __init__(self, maxlen=None):
        self._data, self._front, self._size, self._max = [None] * 4, 0, 0, maxlen

    def __len__(self):
        return self._size

    def slots(self):
        return len(self._data)

    def first(self):
        if self._size == 0:
            raise Empty("queue is empty")
        return self._data[self._front]

    def enqueue(self, x):
        if self._size == self._max:
            raise Full("queue is full")
        if self._size == len(self._data):
            old, n = self._data, len(self._data)
            self._data = [old[(self._front + k) % n] for k in range(n)] + [None] * n
            self._front = 0
        self._data[(self._front + self._size) % len(self._data)] = x
        self._size += 1

    def dequeue(self):
        x = self.first()
        self._data[self._front] = None
        self._front = (self._front + 1) % len(self._data)
        self._size -= 1
        return x

    def rotate(self):
        if self._size < 2:
            return
        n = len(self._data)
        x, self._data[self._front] = self._data[self._front], None
        self._data[(self._front + self._size) % n] = x      # also right when the ring is full
        self._front = (self._front + 1) % n`,
    ops: '[[(), ("enqueue", 1), ("enqueue", 2), ("enqueue", 3), ("rotate",), ("first",), ("dequeue",), ("enqueue", 4), ("enqueue", 5), ("rotate",), ("enqueue", 6), ("slots",), ("dequeue",), ("dequeue",), ("dequeue",), ("dequeue",), ("dequeue",), ("dequeue",)], [(2,), ("enqueue", 1), ("enqueue", 2), ("enqueue", 3), ("rotate",), ("dequeue",), ("__len__",)]]',
    gen: '[R.choice([(), (R.randint(1, 6),)])] + [R.choice([("enqueue", R.randint(0, 9)), ("enqueue", R.randint(0, 9)), ("dequeue",), ("first",), ("rotate",), ("__len__",), ("slots",)]) for _ in range(24)]' }),
  fn({ en: 'Build `LinkedQueue` from singly linked nodes with a **header node**. Methods: `enqueue(x)`, `dequeue()` (`None` when empty), `rotate()` (front node to the back **without creating a node**; fine on empty queues), and `absorb(other)`: append the whole other queue in **O(1)** and leave `other` empty.', hi: '**Header node** ke saath singly linked nodes se `LinkedQueue` banao. Methods: `enqueue(x)`, `dequeue()` (khaali ho to `None`), `rotate()` (aage ka node peeche, **bina naya node banaye**; khaali par bhi theek), aur `absorb(other)`: poori doosri queue **O(1)** mein peeche jodo aur `other` khaali chhodo.', sig: 'run(a, b, turns)',
    ...withRun(c`class Node:
    made = 0

    def __init__(self, value=None):
        self.value, self.next = value, None
        Node.made += 1


class LinkedQueue:
    def __init__(self):
        self._header = Node()

    def enqueue(self, x):
        pass

    def dequeue(self):
        pass

    def rotate(self):
        pass

    def absorb(self, other):
        pass`, c`class Node:
    made = 0

    def __init__(self, value=None):
        self.value, self.next = value, None
        Node.made += 1


class LinkedQueue:
    def __init__(self):
        self._header = Node()
        self._tail = self._header            # the last node, or the header when empty

    def enqueue(self, x):
        self._tail.next = Node(x)
        self._tail = self._tail.next

    def dequeue(self):
        node = self._header.next
        if node is None:
            return None
        self._header.next = node.next
        if node is self._tail:
            self._tail = self._header
        return node.value

    def rotate(self):
        node = self._header.next
        if node is None or node is self._tail:
            return
        self._header.next, node.next = node.next, None
        self._tail.next = self._tail = node

    def absorb(self, other):
        if other._header.next is None:
            return
        self._tail.next, self._tail = other._header.next, other._tail
        other._header.next, other._tail = None, other._header`, c`def run(a, b, turns):
    p, q = LinkedQueue(), LinkedQueue()
    for x in a:
        p.enqueue(x)
    for x in b:
        q.enqueue(x)
    before = Node.made
    for _ in range(turns):
        p.rotate()
    p.absorb(q)
    if Node.made != before:
        return "rotate and absorb must not create nodes"
    p.enqueue("end")
    q.enqueue("new")
    drain = lambda s: [x for x in iter(s.dequeue, None)]
    return drain(p), drain(q), p.dequeue()`), gen: '(rand_list(R, nmax=5), rand_list(R, nmax=4), R.randint(0, 7))', ex: ['run([1, 2, 3], [8, 9], 1) == ([2, 3, 1, 8, 9, "end"], ["new"], None)', 'run([], [], 2) == (["end"], ["new"], None)'] }),
  cls({ name: 'DequeQueue', en: '**Adapter.** Give the class `collections.deque` the vocabulary of a queue: `DequeQueue` with `enqueue(x)`, `dequeue()`, `first()`, `is_empty()`, `__len__()`. `dequeue` and `first` raise your own exception `Empty` on an empty queue.', hi: '**Adapter.** Class `collections.deque` ko queue ki bhasha do: `DequeQueue` jisme `enqueue(x)`, `dequeue()`, `first()`, `is_empty()`, `__len__()`. Khaali queue par `dequeue` aur `first` tumhari apni exception `Empty` raise karen.',
    starter: c`from collections import deque


class Empty(Exception):
    pass


class DequeQueue:
    def __init__(self):
        self._d = deque()
`,
    sol: c`from collections import deque


class Empty(Exception):
    pass


class DequeQueue:
    def __init__(self):
        self._d = deque()

    def enqueue(self, x):
        self._d.append(x)

    def dequeue(self):
        self.first()                  # raises Empty if there is nothing
        return self._d.popleft()

    def first(self):
        if not self._d:
            raise Empty("queue is empty")
        return self._d[0]

    def is_empty(self):
        return not self._d

    def __len__(self):
        return len(self._d)`,
    ops: '[[(), ("is_empty",), ("enqueue", 3), ("enqueue", 4), ("first",), ("dequeue",), ("dequeue",), ("dequeue",), ("__len__",)]]',
    gen: '[()] + [R.choice([("enqueue", R.randint(0, 9)), ("enqueue", R.randint(0, 9)), ("dequeue",), ("first",), ("is_empty",), ("__len__",)]) for _ in range(16)]' }),

  h('Practice: one structure from another', 'Practice: ek structure se doosra'),
  cls({ name: 'MyQueue', en: 'Build a queue from **two stacks** (use lists only with `append` and `pop()` at the end): `push(x)`, `pop()`, `peek()`, `empty()`. All operations amortised O(1). The tests never pop from an empty queue.', hi: '**Do stacks** se queue banao (lists sirf ant ke `append` aur `pop()` ke saath): `push(x)`, `pop()`, `peek()`, `empty()`. Saare operations amortised O(1). Tests khaali queue se kabhi pop nahi karte.', forbid: ['deque', 'pop(0)', 'insert', 'reverse', 'reversed', '::'],
    starter: c`class MyQueue:
    def __init__(self):
        self.inbox, self.outbox = [], []

    def push(self, x):
        pass

    def pop(self):
        pass

    def peek(self):
        pass

    def empty(self):
        pass
`,
    sol: c`class MyQueue:
    def __init__(self):
        self.inbox, self.outbox = [], []

    def push(self, x):
        self.inbox.append(x)

    def _fill(self):
        if not self.outbox:                       # only when it is empty, never earlier
            while self.inbox:
                self.outbox.append(self.inbox.pop())

    def pop(self):
        self._fill()
        return self.outbox.pop()

    def peek(self):
        self._fill()
        return self.outbox[-1]

    def empty(self):
        return not self.inbox and not self.outbox`,
    ops: '[[(), (\'push\', 9), (\'push\', 0), (\'push\', 3), (\'push\', 1), (\'push\', 7), (\'push\', 2), (\'push\', 0), (\'push\', 6), (\'push\', 3), (\'push\', 5), (\'push\', 7), (\'push\', 2), (\'push\', 8), (\'peek\',), (\'pop\',), (\'empty\',), (\'peek\',), (\'pop\',), (\'empty\',), (\'push\', 8), (\'push\', 9), (\'push\', 3)]]',
    gen: '(lambda n: [()] + [x for _ in range(18) for x in ([(n.append(1), ("push", R.randint(0, 9)))[1]] if not n or R.random() < 0.55 else [("peek",), (n.pop(), ("pop",))[1], ("empty",)])])([])' }),
  cls({ name: 'MyStack', en: 'Build a stack from **one queue** (a deque used only with `append` and `popleft`) and no other container: `push(x)`, `pop()`, `top()`, `empty()`. Trick: after a push, turn the queue until the new item is at the front. push is O(n), the others O(1).', hi: '**Ek queue** (deque sirf `append` aur `popleft` ke saath) se stack banao, aur koi container nahi: `push(x)`, `pop()`, `top()`, `empty()`. Trick: push ke baad queue ghumaao jab tak naya item aage na aaye. push O(n), baaki O(1).', forbid: ['appendleft', 'pop()', 'rotate', '[-1]', 'list'],
    starter: c`from collections import deque


class MyStack:
    def __init__(self):
        self.q = deque()

    def push(self, x):
        pass

    def pop(self):
        pass

    def top(self):
        pass

    def empty(self):
        pass
`,
    sol: c`from collections import deque


class MyStack:
    def __init__(self):
        self.q = deque()

    def push(self, x):
        self.q.append(x)
        for _ in range(len(self.q) - 1):        # everybody older walks behind the newcomer
            self.q.append(self.q.popleft())

    def pop(self):
        return self.q.popleft()

    def top(self):
        return self.q[0]

    def empty(self):
        return not self.q`,
    ops: '[[(), (\'push\', 9), (\'push\', 7), (\'push\', 9), (\'push\', 9), (\'push\', 6), (\'push\', 3), (\'push\', 6), (\'push\', 1), (\'push\', 3), (\'push\', 1), (\'push\', 7), (\'push\', 9), (\'push\', 4), (\'push\', 7), (\'push\', 7), (\'top\',), (\'pop\',), (\'empty\',)]]',
    gen: '(lambda n: [()] + [x for _ in range(16) for x in ([(n.append(1), ("push", R.randint(0, 9)))[1]] if not n or R.random() < 0.55 else [("top",), (n.pop(), ("pop",))[1], ("empty",)])])([])' }),
  fn({ en: '**Is x in the stack?** You have a stack S and an empty queue Q (classes given) and only a few simple variables. Write `contains(S, Q, x)` that returns whether x is in S and leaves S **exactly as it was**. Hint: move everything to Q and back; look at the order; how often must you do it?', hi: '**Kya x stack mein hai?** Tumhare paas stack S aur khaali queue Q (classes di hain) aur sirf kuch simple variables hain. `contains(S, Q, x)` likho jo bataye x, S mein hai ya nahi, aur S ko **bilkul pehle jaisa** chhode. Hint: sab kuch Q mein aur wapas le jao; kram dekho; kitni baar karna hoga?', sig: 'run(s, x)',
    ...withRun(TOOLS + c`

def contains(S, Q, x):
    pass`, TOOLS + c`

def contains(S, Q, x):
    found = False
    for _ in range(2):                  # one trip to the queue and back reverses the stack
        while not S.is_empty():
            y = S.pop()
            found = found or y == x
            Q.enqueue(y)
        while not Q.is_empty():
            S.push(Q.dequeue())
    return found`, c`def run(s, x):
    S, Q = Stack(s), Queue()
    answer = contains(S, Q, x)
    return answer, S.show(), len(Q)`), gen: '(rand_list(R, lo=0, hi=6, nmax=7), R.randint(0, 7))', ex: ['run([4, 8, 1], 8) == (True, [4, 8, 1], 0)', 'run([4, 8, 1], 5) == (False, [4, 8, 1], 0)'] }),
  fn({ en: 'Produce **all subsets** of a list without recursion, using a queue of partial subsets: start with the empty one; for each item take every subset out of the queue once and put it back twice, without and with the item. Return the subsets as sorted lists, in sorted order.', hi: 'List ke **saare subsets** recursion ke bina, adhoore subsets ki queue se banao: khaali se shuru; har item ke liye queue ka har subset ek baar nikaalo aur do baar wapas rakho, item ke bina aur item ke saath. Subsets ko sorted lists ki tarah, sorted kram mein return karo.', sig: 'subsets_by_queue(items)', one: true, forbid: ['itertools'],
    sol: c`from collections import deque

def subsets_by_queue(items):
    q = deque([[]])
    for x in items:
        for _ in range(len(q)):              # exactly the subsets that exist now
            s = q.popleft()
            q.append(s)
            q.append(s + [x])
    return sorted(sorted(s) for s in q)`, ref: c`from itertools import combinations

def subsets_by_queue(items):
    return sorted(sorted(p) for k in range(len(items) + 1) for p in combinations(items, k))`, gen: 'R.sample(range(10), R.randint(0, 6))', n: 12, ex: ['subsets_by_queue([1, 2]) == [[], [1], [1, 2], [2]]'] }),
  prog({ en: '**Hot potato.** Read the names on one line and k on the next. The children pass a potato along the circle: k passes, then the child holding it is out, and the next child holds it. Print the names in the order they go out, then `Winner: name`.', hi: '**Hot potato.** Ek line par naam aur agli par k padho. Bachche gol mein aalu pass karte hain: k pass, phir jiske haath mein hai wo out, aur agla use pakadta hai. Naam out hone ke kram mein print karo, phir `Winner: name`.',
    sol: c`from collections import deque
circle = deque(input().split())
k = int(input())
while len(circle) > 1:
    for _ in range(k % len(circle)):       # whole rounds change nothing
        circle.append(circle.popleft())
    print(circle.popleft())
print("Winner:", circle[0])`, inputs: ['Asha Ravi Bina Dev Tara\n3', 'Mia\n5'], gen: '" ".join(R.sample(["Asha", "Ravi", "Bina", "Dev", "Tara", "Om"], R.randint(1, 6))) + "\\n" + str(R.randint(0, 15))' }),
);
