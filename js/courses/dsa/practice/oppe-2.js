// DSA › Exam practice › Set 2: lists, linked lists, stacks, queues, hashing. Original problems for CodeSeekho.
import { c, p, h, tip, warn, quiz, mcq, out, fn, cls, prog, lesson } from '../kit.js';

const withRun = (stub, sol, runner) => ({
  starter: `${stub.trim()}\n\n\n# test helper: leave this part as it is\n${runner.trim()}\n`,
  sol: `${sol.trim()}\n\n\n${runner.trim()}`,
});

const NODE = c`class Node:
    def __init__(self, value, next=None):
        self.value, self.next = value, next`;

const TOOLS = c`def build(values):
    head = None
    for x in reversed(values):
        head = Node(x, head)
    return head

def values_of(head):
    out = []
    while head and len(out) < 10000:
        out.append(head.value)
        head = head.next
    return out`;

const one = (stub, sol, body) => withRun(`${NODE}\n\n${stub.trim()}`, `${NODE}\n\n${sol.trim()}`, `${TOOLS}\n\n${body.trim()}`);

export default lesson('oppe-2', 'Exam set 2: linked lists, stacks, queues, hashing', 'Exam set 2: linked lists, stacks, queues, hashing',
  p(`Week 3 of the course: arrays and lists, linked lists, stacks, queues, hashing. In such questions a class \`Node\` is usually given, and you write one function.

Three habits that save marks:

- Before you write \`node.next.value\`, ask: can \`node\` be None? Can \`node.next\` be None?
- **Draw** three nodes and move the arrows with a pencil. Save the next node *before* you change an arrow.
- For "last seen", "how often", "does it exist": a dict or a set, not a loop inside a loop.`,
    `Course ka week 3: arrays aur lists, linked lists, stacks, queues, hashing. Aise sawaalon mein aksar class \`Node\` di hoti hai, aur tum ek function likhte ho.

Teen aadatein jo marks bachati hain:

- \`node.next.value\` likhne se pehle poochho: kya \`node\` None ho sakta hai? \`node.next\` None ho sakta hai?
- Teen nodes **banao** aur pencil se teer hilao. Teer badalne se *pehle* agla node save karo.
- "Aakhri baar kab", "kitni baar", "hai kya": dict ya set, loop ke andar loop nahi.`),
  quiz(
    mcq('Singly linked list, only `head` is known. Delete the last node: how long?', 'Singly linked list, sirf `head` pata hai. Aakhri node delete karna: kitna time?', ['O(n)', 'O(1)', 'O(log n)'], 0, 'You must walk to the last but one.', 'Second last tak chalna padta hai.'),
    mcq('Hash table with 10 places, h(x) = x % 10, linear probing. Insert 23, 43, 13, 27. Where is 13?', '10 jagah ka hash table, h(x) = x % 10, linear probing. 23, 43, 13, 27 daalo. 13 kahan hai?', ['5', '3', '4', '7'], 0, '23 → 3, 43 → 4, 13 → 5.', '23 → 3, 43 → 4, 13 → 5.'),
    out('s = []\nfor x in "ab(c)d":\n    if x == ")":\n        while s[-1] != "(":\n            s.pop()\n        s.pop()\n    else:\n        s.append(x)\nprint("".join(s))', 'abd', 'Everything between the brackets is thrown away.', 'Brackets ke beech sab hata diya jaata hai.'),
  ),

  h('Part A: linked lists', 'Part A: linked lists'),
  fn({ en: 'Write `every_second(head)`: remove the 2nd, 4th, 6th … node of the list; return the head. (The helper `run` builds the list and reads it back.)', hi: '`every_second(head)` likho: list ka 2nd, 4th, 6th … node hatao; head return karo. (Helper `run` list banata aur wapas padhta hai.)', sig: 'run(values)', one: true,
    ...one(c`def every_second(head):
    pass`, c`def every_second(head):
    node = head
    while node and node.next:
        node.next = node.next.next
        node = node.next
    return head`, c`def run(values):
    return values_of(every_second(build(values)))`), ref: c`def run(values):
    return values[::2]`, gen: 'rand_list(R, R.randint(0, 9), 1, 20)', ex: ['run([1, 2, 3, 4, 5]) == [1, 3, 5]', 'run([]) == []'] }),
  fn({ en: 'Write `swap_ends(head)`: the first and the last **node** change places (the values stay in their nodes); return the new head. Careful with lists of two nodes.', hi: '`swap_ends(head)` likho: pehla aur aakhri **node** jagah badalte hain (values apne nodes mein rehti hain); naya head return karo. Do nodes wali list ka dhyan rakho.', sig: 'run(values)', one: true,
    ...one(c`def swap_ends(head):
    pass`, c`def swap_ends(head):
    if head is None or head.next is None:
        return head
    before = head
    while before.next.next:                # stop at the last but one
        before = before.next
    last, second = before.next, head.next
    head.next = None
    if before is head:                     # only two nodes
        last.next = head
    else:
        last.next, before.next = second, head
    return last`, c`def run(values):
    head = build(values)
    nodes = {}
    node = head
    while node:
        nodes[id(node)] = node.value
        node = node.next
    head = node = swap_ends(head)
    same = True
    while node:                            # every node must still have its value
        same = same and nodes.get(id(node)) == node.value
        node = node.next
    return values_of(head), same`), ref: c`def run(values):
    a = values[:]
    if a:
        a[0], a[-1] = a[-1], a[0]
    return a, True`, gen: 'rand_list(R, R.randint(0, 7), 1, 20)', ex: ['run([1, 2, 3, 4]) == ([4, 2, 3, 1], True)', 'run([1, 2]) == ([2, 1], True)'] }),
  fn({ en: 'Write `insert_between(head)`: between every two neighbours a and b put a new node with a + b. Return the head.', hi: '`insert_between(head)` likho: har do padosi a aur b ke beech a + b wala naya node daalo. Head return karo.', sig: 'run(values)', one: true,
    ...one(c`def insert_between(head):
    pass`, c`def insert_between(head):
    node = head
    while node and node.next:
        node.next = Node(node.value + node.next.value, node.next)
        node = node.next.next
    return head`, c`def run(values):
    return values_of(insert_between(build(values)))`), ref: c`def run(values):
    out = []
    for i, x in enumerate(values):
        if i:
            out.append(values[i - 1] + x)
        out.append(x)
    return out`, gen: 'rand_list(R, R.randint(0, 8), 1, 20)', ex: ['run([1, 2, 5]) == [1, 3, 2, 7, 5]'] }),
  fn({ en: 'Write `is_double(head)`: is the list one piece written **twice** in a row (such as 3, 7, 3, 7)? O(1) extra memory: find the middle, then walk through both halves together. An odd length gives False, the empty list True.', hi: '`is_double(head)` likho: kya list ek hi tukda **do baar** lagatar hai (jaise 3, 7, 3, 7)? O(1) extra memory: beech dhoondho, phir dono aadhon mein saath chalo. Odd lambai par False, khaali list True.', sig: 'run(values)', one: true,
    ...one(c`def is_double(head):
    pass`, c`def is_double(head):
    slow = fast = head
    while fast and fast.next:
        slow, fast = slow.next, fast.next.next
    if fast:                               # odd length
        return False
    left = head
    while slow:
        if left.value != slow.value:
            return False
        left, slow = left.next, slow.next
    return True`, c`def run(values):
    return is_double(build(values))`), ref: c`def run(values):
    k = len(values) // 2
    return values[:k] == values[k:]`, gen: '(lambda a: a + (a if R.random() < .6 else rand_list(R, len(a), 1, 2)) + ([1] if R.random() < .2 else []))(rand_list(R, R.randint(0, 5), 1, 2))', ex: ['run([3, 7, 3, 7]) == True', 'run([3, 7, 7, 3]) == False', 'run([5]) == False'] }),
  fn({ en: 'Write `sum_runs(head)`: every run of **equal neighbours** is replaced by one node with the sum of the run (2, 2, 5, 2 → 4, 5, 2). One pass; new sums are not joined again. Return the head.', hi: '`sum_runs(head)` likho: **barabar padosiyon** ki har line ki jagah ek node, value = us line ka jod (2, 2, 5, 2 → 4, 5, 2). Ek pass; nayi jod dobara nahi judti. Head return karo.', sig: 'run(values)', one: true,
    ...one(c`def sum_runs(head):
    pass`, c`def sum_runs(head):
    node = head
    while node:
        value = node.value                 # remember it: node.value grows
        while node.next and node.next.value == value:
            node.value += value
            node.next = node.next.next
        node = node.next
    return head`, c`def run(values):
    return values_of(sum_runs(build(values)))`), ref: c`def run(values):
    from itertools import groupby
    return [sum(g) for _, g in groupby(values)]`, gen: 'rand_list(R, R.randint(0, 9), 1, 3)', ex: ['run([2, 2, 5, 2]) == [4, 5, 2]', 'run([1, 1, 2]) == [2, 2]'] }),
  cls({ name: 'Playlist', en: 'Write the class `Playlist()` as a circular linked list of songs: `add(song)` puts it **before** the current song (so it is played last); the first song added becomes the current one. `current()` → song or None, `next()` goes one on and returns the new current song (None if empty), `skip()` removes the current song, the following one becomes current; returns the removed one or None. `size()`.', hi: 'Class `Playlist()` gaanon ki circular linked list ke roop mein likho: `add(song)` use abhi wale gaane se **pehle** rakhta hai (to sabse baad mein bajega); pehla joda gaana current banta hai. `current()` → gaana ya None, `next()` ek aage jaakar naya current return karta hai (khaali: None), `skip()` current hataata hai, agla current banta hai; hataya hua ya None return. `size()`.',
    starter: c`class Playlist:
    def __init__(self):
        pass

    def add(self, song):
        pass

    def current(self):
        pass

    def next(self):
        pass

    def skip(self):
        pass

    def size(self):
        pass
`,
    sol: c`class Playlist:
    class _Node:
        def __init__(self, song):
            self.song, self.next, self.prev = song, self, self

    def __init__(self):
        self._now, self._size = None, 0

    def add(self, song):
        node = self._Node(song)
        self._size += 1
        if self._now is None:
            self._now = node
            return
        node.prev, node.next = self._now.prev, self._now
        node.prev.next = node.next.prev = node

    def current(self):
        return self._now.song if self._now else None

    def next(self):
        if self._now:
            self._now = self._now.next
        return self.current()

    def skip(self):
        if self._now is None:
            return None
        old, self._size = self._now, self._size - 1
        old.prev.next, old.next.prev = old.next, old.prev
        self._now = old.next if self._size else None
        return old.song

    def size(self):
        return self._size`,
    ops: '[[(), ("next",), ("add", "a"), ("add", "b"), ("add", "c"), ("current",), ("next",), ("skip",), ("current",), ("next",), ("next",), ("size",), ("skip",), ("skip",), ("skip",)]]', gen: '[()] + [R.choice([("add", R.choice("abcdefg")), ("add", R.choice("abcdefg")), ("next",), ("skip",), ("current",), ("size",)]) for _ in range(20)]' }),

  h('Part B: stacks', 'Part B: stacks'),
  fn({ en: 'A text editor gets letters and `#`; `#` deletes the last letter that is still there. Return the final text.', hi: 'Text editor ko letters aur `#` milte hain; `#` abhi maujood aakhri letter delete karta hai. Antim text return karo.', sig: 'final_text(keys)', one: true,
    sol: c`def final_text(keys):
    text = []
    for ch in keys:
        if ch != "#":
            text.append(ch)
        elif text:
            text.pop()
    return "".join(text)`, gen: 'rand_str(R, R.randint(0, 12), "abc##")', ex: ['final_text("ab#c##d") == "d"'] }),
  fn({ en: 'A text with correct brackets `()`, `[]`, `{}`. For each kind return how deep **this kind** is nested at most (brackets of other kinds don\'t count), as a dict with the three keys `"("`, `"["`, `"{"`.', hi: 'Text mein sahi brackets `()`, `[]`, `{}`. Har kism ke liye batao **wahi kism** zyada se zyada kitni gehri nested hai (doosri kism nahi ginte), dict mein teen keys `"("`, `"["`, `"{"`.', sig: 'depth_by_kind(text)', one: true,
    sol: c`def depth_by_kind(text):
    opener = {")": "(", "]": "[", "}": "{"}
    now = {"(": 0, "[": 0, "{": 0}
    best = dict(now)
    for ch in text:
        if ch in now:
            now[ch] += 1
            best[ch] = max(best[ch], now[ch])
        elif ch in opener:
            now[opener[ch]] -= 1
    return best`, ref: c`def depth_by_kind(text):
    out = {}
    for a, b in ("()", "[]", "{}"):
        out[a] = max(text[:i].count(a) - text[:i].count(b) for i in range(len(text) + 1))
    return out`, gen: '(lambda f: f(f, R.randint(0, 5)))(lambda f, k: "" if k == 0 else (lambda p: R.choice(["", "x"]) + p[0] + f(f, R.randint(0, k - 1)) + p[1] + f(f, R.randint(0, k - 1)))(R.choice(["()", "[]", "{}"])))', ex: ['depth_by_kind("(a[(b)])") == {"(": 2, "[": 1, "{": 0}'] }),
  fn({ en: 'Postfix with whole numbers, `+ - *` and also `max` and `min` (each takes two values). `tokens` is a string with spaces. Return the value.', hi: 'Poore numbers, `+ - *` aur `max`, `min` (har ek do values leta hai) wala postfix. `tokens` spaces wali string. Value return karo.', sig: 'postfix_plus(tokens)', one: true,
    sol: c`def postfix_plus(tokens):
    stack = []
    for t in tokens.split():
        if t in ("+", "-", "*", "max", "min"):
            b, a = stack.pop(), stack.pop()
            stack.append({"+": a + b, "-": a - b, "*": a * b, "max": max(a, b), "min": min(a, b)}[t])
        else:
            stack.append(int(t))
    return stack[0]`, gen: '(lambda f: f(f, R.randint(0, 3)))(lambda f, d: str(R.randint(-9, 9)) if d == 0 else f(f, d - 1) + " " + f(f, R.randint(0, d - 1)) + " " + R.choice(["+", "-", "*", "max", "min"]))', ex: ['postfix_plus("3 4 max 2 *") == 8', 'postfix_plus("5") == 5'] }),
  fn({ en: 'Houses in a row. For each house return the index of the **nearest higher** house, on whichever side (equally near: the left one), or −1 if none is higher. O(n) with a stack for each side.', hi: 'Line mein ghar. Har ghar ke liye **sabse paas ke oonche** ghar ka index, kisi bhi taraf (barabar door: baayen wala), koi ooncha na ho to −1. Har taraf ke liye ek stack, O(n).', sig: 'nearest_higher(heights)', one: true,
    sol: c`def nearest_higher(heights):
    n = len(heights)

    def higher(order):
        found, stack = [None] * n, []
        for i in order:
            while stack and heights[stack[-1]] <= heights[i]:
                stack.pop()                     # hidden behind house i from now on
            found[i] = stack[-1] if stack else None
            stack.append(i)
        return found

    out = []
    for i, (l, r) in enumerate(zip(higher(range(n)), higher(range(n - 1, -1, -1)))):
        if l is None or (r is not None and r - i < i - l):
            l = r
        out.append(-1 if l is None else l)
    return out`, ref: c`def nearest_higher(heights):
    n = len(heights)
    return [min((j for j in range(n) if heights[j] > heights[i]), key=lambda j: (abs(i - j), j), default=-1) for i in range(n)]`, gen: 'rand_list(R, R.randint(0, 10), 1, 7)', ex: ['nearest_higher([3, 1, 2, 5]) == [3, 0, 3, -1]', 'nearest_higher([4, 4]) == [-1, -1]'] }),
  fn({ en: '**Sort with stacks.** Sort the list so that you use only two stacks (lists with `append` and `pop` at the end) and a few variables. Return the sorted list.', hi: '**Stacks se sort.** List ko sirf do stacks (ant mein `append` aur `pop` wali lists) aur kuch variables se sort karo. Sorted list return karo.', sig: 'stack_sort(nums)', one: true, forbid: ['sort', 'sorted', 'min', 'max', 'insert'],
    sol: c`def stack_sort(nums):
    source, done = nums[:], []                  # done: sorted, the largest on top
    while source:
        x = source.pop()
        while done and done[-1] > x:
            source.append(done.pop())
        done.append(x)
    return done`, ref: c`def stack_sort(nums):
    a = nums[:]
    a.sort()
    return a`, gen: 'rand_list(R, R.randint(0, 9), -9, 9)', ex: ['stack_sort([3, 1, 2]) == [1, 2, 3]'] }),

  h('Part C: queues', 'Part C: queues'),
  fn({ en: 'A ticket counter: person i needs `need[i]` tickets, buys **one** at a time and goes to the end of the queue if more are needed. Each ticket takes one minute. Return the list of the finishing minutes for all persons.', hi: 'Ticket counter: insaan i ko `need[i]` tickets chahiye, ek baar mein **ek** leta hai aur aur chahiye to line ke ant mein jaata hai. Har ticket ek minute. Sabke khatam hone ke minutes ki list return karo.', sig: 'ticket_minutes(need)', one: true,
    sol: c`from collections import deque

def ticket_minutes(need):
    queue = deque(enumerate(need))
    done, minute = [0] * len(need), 0
    while queue:
        i, k = queue.popleft()
        minute += 1
        if k == 1:
            done[i] = minute
        else:
            queue.append((i, k - 1))
    return done`, ref: c`def ticket_minutes(need):
    out = []
    for i, k in enumerate(need):
        out.append(sum(min(x, k) if j <= i else min(x, k - 1) for j, x in enumerate(need)))
    return out`, gen: 'rand_list(R, R.randint(0, 7), 1, 5)', ex: ['ticket_minutes([2, 1, 3]) == [4, 2, 6]'] }),
  cls({ name: 'TwoSidedQueue', en: '**Hospital queue.** `TwoSidedQueue(k)`: at most k waiting. `arrive(name, urgent)`: urgent people go to the **front**, others to the end; False if full. `treat()` → the next name or None. `leave(name)`: this person goes home; True/False. `waiting()` → list from front to end.', hi: '**Hospital ki line.** `TwoSidedQueue(k)`: zyada se zyada k log. `arrive(name, urgent)`: urgent log **aage**, baaki peeche; bhara ho to False. `treat()` → agla naam ya None. `leave(name)`: ye insaan ghar jaata hai; True/False. `waiting()` → aage se peeche list.',
    starter: c`class TwoSidedQueue:
    def __init__(self, k):
        pass

    def arrive(self, name, urgent):
        pass

    def treat(self):
        pass

    def leave(self, name):
        pass

    def waiting(self):
        pass
`,
    sol: c`from collections import deque

class TwoSidedQueue:
    def __init__(self, k):
        self._k, self._line = k, deque()

    def arrive(self, name, urgent):
        if len(self._line) == self._k:
            return False
        if urgent:
            self._line.appendleft(name)
        else:
            self._line.append(name)
        return True

    def treat(self):
        return self._line.popleft() if self._line else None

    def leave(self, name):
        if name not in self._line:
            return False
        self._line.remove(name)
        return True

    def waiting(self):
        return list(self._line)`,
    ops: '[[(2,), ("arrive", "A", False), ("arrive", "B", True), ("arrive", "C", True), ("waiting",), ("leave", "C"), ("treat",), ("leave", "A"), ("treat",)]]', gen: '[(R.randint(1, 4),)] + [op for i in range(14) for op in [R.choice([("arrive", "abcdefghijklmn"[i], R.random() < .4), ("arrive", "abcdefghijklmn"[i], False), ("treat",), ("leave", R.choice("abcdefgh")), ("waiting",)])]]' }),
  prog({ en: '**Printer.** Read lines `name pages` until `end`, then a number p: the printer prints at most p pages of a job, then the job goes to the end of the queue with the rest. Print the names in the order in which the jobs are **finished**, one per line.', hi: '**Printer.** `end` tak `name pages` lines padho, phir number p: printer job ke zyada se zyada p pages chhaapta hai, phir job baaki pages ke saath line ke ant mein. Naam us kram mein print karo jisme jobs **khatam** hote hain, har line ek.',
    sol: c`from collections import deque
jobs = deque()
while (line := input()) != "end":
    name, pages = line.split()
    jobs.append((name, int(pages)))
p = int(input())
while jobs:
    name, pages = jobs.popleft()
    if pages <= p:
        print(name)
    else:
        jobs.append((name, pages - p))`, inputs: ['a 7\nb 2\nc 5\nend\n3', 'end\n1'], gen: '"".join(f"{x} {R.randint(1, 20)}\\n" for x in "abcdef"[:R.randint(1, 6)]) + f"end\\n{R.randint(1, 8)}"' }),

  h('Part D: hashing', 'Part D: hashing'),
  fn({ en: '**A table that grows.** Linear probing with h(x) = x % m, starting with m = 4 empty places. Whenever **more than half** of the places are taken after an insert, m doubles and all keys are inserted again in the order of the **old places** (0, 1, 2, …). The keys are different. Return the final table as a list with None for empty places.', hi: '**Badhne wali table.** Linear probing, h(x) = x % m, shuru mein m = 4 khaali jagah. Insert ke baad **aadhe se zyada** jagah bhari ho to m do guna, aur saari keys **purani jagahon** ke kram (0, 1, 2, …) mein phir se daalo. Keys alag-alag hain. Final table list mein, khaali jagah None.', sig: 'growing_table(keys)', one: true,
    sol: c`def growing_table(keys):
    def put(table, x):
        i = x % len(table)
        while table[i] is not None:
            i = (i + 1) % len(table)
        table[i] = x

    table, used = [None] * 4, 0
    for x in keys:
        put(table, x)
        used += 1
        if 2 * used > len(table):
            old, table = table, [None] * (2 * len(table))
            for y in old:
                if y is not None:
                    put(table, y)
    return table`, ref: c`def growing_table(keys):
    m, place = 4, {}                                  # place: position -> key
    def add(x):
        place[next(p % m for p in range(x % m, x % m + m) if p % m not in place)] = x
    for x in keys:
        add(x)
        if len(place) > m / 2:
            old = [place[p] for p in sorted(place)]
            m *= 2
            place.clear()
            for y in old:
                add(y)
    return [place.get(i) for i in range(m)]`, gen: 'R.sample(range(40), R.randint(0, 12))', ex: ['growing_table([3, 7]) == [7, None, None, 3]', 'growing_table([3, 7, 8]) == [8, None, None, 3, None, None, None, 7]'] }),
  fn({ en: 'Return the **first** word (as written) that appears for the second time in the text, ignoring upper/lower case and the punctuation `. , ! ?`; None if there is none.', hi: 'Text mein doosri baar aane wala **pehla** word (doosri baar jaise likha) return karo, bade/chhote letters aur `. , ! ?` ignore karke; koi na ho to None.', sig: 'first_repeat(text)', one: true,
    sol: c`def first_repeat(text):
    seen = set()
    for word in text.split():
        word = word.strip(".,!?")
        if word.lower() in seen:
            return word
        seen.add(word.lower())
    return None`, gen: '" ".join(R.choice(["The", "the", "cat", "Cat", "dog", "sat", "on", "mat", "red"]) + R.choice(["", "", ".", ",", "!"]) for _ in range(R.randint(0, 7)))', ex: ['first_repeat("The cat sat. Then the dog!") == "the"', 'first_repeat("one two") == None'] }),
  fn({ en: 'How many pairs i < j of numbers have the **same digit sum**? (13 and 40: both 4.) O(n) with a dictionary; numbers ≥ 0.', hi: 'Kitne pairs i < j ka **digit sum same** hai? (13 aur 40: dono 4.) Dictionary se O(n); numbers ≥ 0.', sig: 'same_digit_sum(nums)', one: true,
    sol: c`def same_digit_sum(nums):
    seen, pairs = {}, 0
    for x in nums:
        s = sum(map(int, str(x)))
        pairs += seen.get(s, 0)              # a pair with everyone before who has this sum
        seen[s] = seen.get(s, 0) + 1
    return pairs`, ref: c`def same_digit_sum(nums):
    def q(x):
        return x % 10 + q(x // 10) if x else 0
    return sum(q(nums[i]) == q(nums[j]) for i in range(len(nums)) for j in range(i))`, gen: 'rand_list(R, R.randint(0, 12), 0, 120)', big: '[R.randint(0, 10 ** 9) for _ in range(20000)]', ex: ['same_digit_sum([13, 40, 5, 4]) == 3', 'same_digit_sum([]) == 0'] }),
  fn({ en: 'Two shops, `a` and `b`: dict item → price. Return a dict item → "a", "b" or "same" telling where each item is cheaper; items in only one shop belong to that shop.', hi: 'Do dukaanein, `a` aur `b`: dict item → price. Dict item → "a", "b" ya "same" return karo jo bataye kahan sasta hai; sirf ek dukaan wale items us dukaan ke.', sig: 'cheaper_shop(a, b)',
    sol: c`def cheaper_shop(a, b):
    out = {}
    for item in a.keys() | b.keys():
        x, y = a.get(item, float("inf")), b.get(item, float("inf"))
        out[item] = "a" if x < y else "b" if y < x else "same"
    return out`, gen: '({x: R.randint(1, 4) for x in R.sample("pqrst", R.randint(0, 5))}, {x: R.randint(1, 4) for x in R.sample("pqrst", R.randint(0, 5))})', ex: ['cheaper_shop({"tea": 5, "milk": 3}, {"tea": 4, "milk": 3, "rice": 9}) == {"tea": "b", "milk": "same", "rice": "b"}'] }),
  fn({ en: 'Group codes are equal if one is a **rotation** of the other ("abc", "bca", "cab"). Return the number of different groups in the list.', hi: 'Group codes barabar hain agar ek doosre ka **rotation** ho ("abc", "bca", "cab"). List mein alag groups ki ginti return karo.', sig: 'rotation_groups(codes)', one: true,
    sol: c`def rotation_groups(codes):
    return len({min(code[i:] + code[:i] for i in range(len(code))) for code in codes})`, ref: c`def rotation_groups(codes):
    out = []
    for x in codes:
        if not any(len(x) == len(y) and x in y + y for y in out):
            out.append(x)
    return len(out)`, gen: '[rand_str(R, R.randint(1, 4), "ab") for _ in range(R.randint(0, 9))]', ex: ['rotation_groups(["abc", "cab", "acb", "a"]) == 3'] }),
);
