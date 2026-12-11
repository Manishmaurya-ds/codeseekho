// Python › Classes and objects › 6. OOP practice: designing classes, plus class-design problems in LeetCode style. Original lesson for CodeSeekho.
const c = String.raw;

export default {
  id: 'oop-practice',
  title: { en: 'OOP practice: design your own classes (with LeetCode design problems)', hi: 'OOP practice: apni classes design karo (LeetCode design problems ke saath)' },
  blocks: [
    { en: `Interviews and real projects often say "**design** a class that supports these operations". LeetCode has a whole category of these problems (Min Stack, LRU Cache, Browser History…). This lesson shows a simple method, two worked designs, and then lots of practice.

**A 5-step method for designing a class**

1. **Nouns become classes, verbs become methods.** "A *show* has *seats*; people *book* and *cancel* seats" → class \`Show\`, methods \`book\`, \`cancel\`.
2. **Decide the state.** What must each object remember? (Which seats are taken.)
3. **Write down the rules (invariants)** that must always be true, and enforce them in methods with clear errors. (A seat can't be booked twice.)
4. **Pick data structures for speed.** The table below is the cheat sheet.
5. **Test with a story**: run a short scenario and check every result, including the error cases.

| Operation | Cost | Meaning |
|---|---|---|
| \`list.append(x)\`, \`list.pop()\`, \`lst[i]\` | O(1) | instant, whatever the size |
| \`list.pop(0)\`, \`list.insert(0, x)\`, \`x in list\` | O(n) | slower as the list grows |
| \`deque.append\`, \`deque.popleft\` | O(1) | fast at **both** ends |
| \`x in set\`, \`d[key]\`, \`d[key] = v\` | O(1) on average | hashing makes lookups instant |
| \`sorted(lst)\` | O(n log n) | sorting cost |

"O(1)" (say "order one") means the time doesn't grow with the number of items; "O(n)" means it grows in proportion. LeetCode design problems usually ask for O(1) operations, so the right data structure matters.`,
      hi: `Interviews aur asli projects mein aksar kaha jaata hai "aisi class **design** karo jo ye operations support kare". LeetCode par aise problems ki poori category hai (Min Stack, LRU Cache, Browser History…). Ye lesson ek saral tareeka, do hal kiye designs, aur phir bahut saari practice dikhata hai.

**Class design karne ka 5-step tareeka**

1. **Sangya (nouns) classes banti hain, kriya (verbs) methods.** "Ek *show* mein *seats* hain; log seats *book* aur *cancel* karte hain" → class \`Show\`, methods \`book\`, \`cancel\`.
2. **State tay karo.** Har object ko kya yaad rakhna hai? (Kaun si seats bhar gayi.)
3. **Niyam (invariants) likho** jo hamesha sach rehne chahiye, aur methods mein saaf errors ke saath lagu karo. (Ek seat do baar book nahi ho sakti.)
4. **Speed ke liye data structures chuno.** Neeche ki table cheat sheet hai.
5. **Kahani se test karo**: chhota scenario chala kar har result check karo, error cases samet.

| Operation | Cost | Matlab |
|---|---|---|
| \`list.append(x)\`, \`list.pop()\`, \`lst[i]\` | O(1) | turant, size kuch bhi ho |
| \`list.pop(0)\`, \`list.insert(0, x)\`, \`x in list\` | O(n) | list badhne par dheema |
| \`deque.append\`, \`deque.popleft\` | O(1) | **dono** siron par tez |
| \`x in set\`, \`d[key]\`, \`d[key] = v\` | O(1) average | hashing se lookup turant |
| \`sorted(lst)\` | O(n log n) | sorting ka kharch |

"O(1)" ("order one" bolo) matlab samay items ki ginti ke saath nahi badhta; "O(n)" matlab anupaat mein badhta hai. LeetCode design problems aksar O(1) operations maangte hain, isliye sahi data structure zaroori hai.` },

    { h: { en: 'Worked design 1: cinema seat booking', hi: 'Hal kiya design 1: cinema seat booking' } },
    { title: { en: 'A Show with bookable seats', hi: 'Book hone wali seats ke saath Show' },
      code: c`class SeatError(Exception):
    pass


class Show:
    def __init__(self, movie, rows, seats_per_row):
        self.movie = movie
        self.rows = [chr(ord("A") + i) for i in range(rows)]
        self.seats_per_row = seats_per_row
        self.booked = {}

    def _check(self, seat):
        row, num = seat[0], seat[1:]
        if row not in self.rows or not num.isdigit() or not 1 <= int(num) <= self.seats_per_row:
            raise SeatError(f"No seat {seat}")

    def book(self, seat, name):
        self._check(seat)
        if seat in self.booked:
            raise SeatError(f"{seat} is already booked")
        self.booked[seat] = name

    def cancel(self, seat):
        self._check(seat)
        if self.booked.pop(seat, None) is None:
            raise SeatError(f"{seat} was not booked")

    def available(self):
        return len(self.rows) * self.seats_per_row - len(self.booked)

    def seat_map(self):
        lines = []
        for r in self.rows:
            marks = ["X" if f"{r}{n}" in self.booked else "." for n in range(1, self.seats_per_row + 1)]
            lines.append(r + " " + " ".join(marks))
        return "\n".join(lines)


show = Show("Sholay", rows=3, seats_per_row=5)
show.book("A1", "Asha")
show.book("B3", "Ravi")
show.book("B4", "Ravi")
for seat in ["A1", "D2", "C9"]:
    try:
        show.book(seat, "Meera")
    except SeatError as e:
        print("Error:", e)
show.cancel("B4")
print(show.available())
print(show.seat_map())` },
    { how: { en: `- **Line 1** an error type of our own, so callers can catch booking problems separately.
- **Line 10** state: a dict seat → name. Checking "is this seat taken?" is O(1).
- **Lines 12–15** \`_check\` (leading underscore: internal helper) validates the seat code once, for every method that needs it.
- **Lines 17–21** rule: no double booking.
- **Lines 23–26** \`pop(seat, None)\` removes and returns the name, or None if it wasn't booked.
- **Line 29** available = total − booked, computed, so it can never be wrong.
- **Lines 44–48** → Error: A1 is already booked / Error: No seat D2 / Error: No seat C9.
- **Line 50** → 13.
- **Line 51** → A X . . . . / B . . X . . / C . . . . .`,
      hi: `- **Line 1** apna error type, taaki bulane wale booking problems alag se pakad sakein.
- **Line 10** state: dict seat → naam. "Ye seat bhari hai?" check karna O(1) hai.
- **Line 12–15** \`_check\` (aage underscore: andar ka helper) seat code ek jagah validate karta hai, har us method ke liye jise chahiye.
- **Line 17–21** niyam: double booking nahi.
- **Line 23–26** \`pop(seat, None)\` naam hata kar lautata hai, ya book na ho to None.
- **Line 29** available = total − booked, calculate hota hai, isliye kabhi galat nahi ho sakta.
- **Line 44–48** → Error: A1 is already booked / Error: No seat D2 / Error: No seat C9.
- **Line 50** → 13.
- **Line 51** → A X . . . . / B . . X . . / C . . . . .` } },

    { h: { en: 'Worked design 2: Min Stack (LeetCode 155)', hi: 'Hal kiya design 2: Min Stack (LeetCode 155)' } },
    { en: `**Problem ([LeetCode 155](https://leetcode.com/problems/min-stack/), in our words):** build a stack with \`push\`, \`pop\`, \`top\` and \`getMin\`, where **every** operation is O(1). The hard part is \`getMin\`: scanning the whole stack would be O(n).

**Idea:** store, next to each value, the minimum of the stack **at the moment it was pushed**. Then the current minimum is always sitting on top.`,
      hi: `**Problem ([LeetCode 155](https://leetcode.com/problems/min-stack/), apne shabdon mein):** aisa stack banao jisme \`push\`, \`pop\`, \`top\` aur \`getMin\` ho, aur **har** operation O(1) ho. Mushkil hissa \`getMin\` hai: poora stack dekhna O(n) hoga.

**Vichaar:** har value ke saath, **push hote waqt** stack ka minimum bhi rakho. Tab abhi ka minimum hamesha upar baitha hota hai.` },
    { title: { en: 'Each entry remembers the minimum so far', hi: 'Har entry ab tak ka minimum yaad rakhti hai' },
      code: c`class MinStack:
    def __init__(self):
        self.items = []

    def push(self, val):
        current_min = min(val, self.items[-1][1]) if self.items else val
        self.items.append((val, current_min))

    def pop(self):
        self.items.pop()

    def top(self):
        return self.items[-1][0]

    def getMin(self):
        return self.items[-1][1]


s = MinStack()
for v in [5, 3, 7, 2]:
    s.push(v)
    print(v, "->", s.items)
print(s.getMin())
s.pop()
print(s.top(), s.getMin())
s.pop()
print(s.top(), s.getMin())` },
    { how: { en: `- **Line 6** new minimum = smaller of the new value and the previous minimum (or the value itself if the stack is empty).
- **Lines 20–22** → 5 -> [(5, 5)] / 3 -> [(5, 5), (3, 3)] / 7 -> [..., (7, 3)] / 2 -> [..., (2, 2)].
- **Line 23** → 2.
- **Lines 24–27** after popping 2 the old minimum 3 is back on top, with no searching → 7 3, then 3 3.

The trick, "store extra information with each item so you never have to search", appears in many design problems.`,
      hi: `- **Line 6** naya minimum = nayi value aur pichhle minimum mein chhota (ya stack khaali ho to value khud).
- **Line 20–22** → 5 -> [(5, 5)] / 3 -> [(5, 5), (3, 3)] / 7 -> [..., (7, 3)] / 2 -> [..., (2, 2)].
- **Line 23** → 2.
- **Line 24–27** 2 pop hone ke baad purana minimum 3 bina dhoondhe upar aa jaata hai → 7 3, phir 3 3.

Ye chaal, "har item ke saath extra jaankari rakho taaki kabhi dhoondhna na pade", kai design problems mein aati hai.` } },
    { tip: { en: `In the exercises below, method names follow LeetCode exactly (\`getMin\`, \`enQueue\`, \`addAtHead\`), so you can paste your class straight into LeetCode and submit it. On LeetCode, Python classes start with \`class MinStack:\` just like here.`,
      hi: `Neeche ki exercises mein method names bilkul LeetCode jaise hain (\`getMin\`, \`enQueue\`, \`addAtHead\`), taaki tum apni class seedha LeetCode mein paste karke submit kar sako. LeetCode par bhi Python classes yahan ki tarah \`class MinStack:\` se shuru hoti hain.` } },

    { h: { en: 'Practice: quick check', hi: 'Practice: jaldi check' } },
    { quiz: [
      { q: { en: 'A queue needs fast removal from the front. Which structure fits best?', hi: 'Queue ko aage se tez hataana chahiye. Kaunsa structure sabse sahi hai?' }, options: ['list with pop(0)', 'collections.deque with popleft()', 'a string', 'a sorted list'], answer: 1, why: { en: 'deque is O(1) at both ends; list.pop(0) is O(n).', hi: 'deque dono siron par O(1) hai; list.pop(0) O(n).' } },
      { q: { en: 'Which lookup is O(1) on average?', hi: 'Kaunsa lookup average mein O(1) hai?' }, options: ['x in list', 'x in set', 'list.index(x)', 'sorted(list)'], answer: 1, why: { en: 'Sets and dicts use hashing.', hi: 'Sets aur dicts hashing use karte hain.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'from collections import OrderedDict\nd = OrderedDict(a=1, b=2, c=3)\nd.move_to_end("a")\nd.popitem(last=False)\nprint(list(d))', answer: "['c', 'a']", out: true, why: { en: 'a moved to the end, then the first item (b) was removed.', hi: 'a aakhir mein gaya, phir pehla item (b) hata.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'from collections import deque\nq = deque(maxlen=3)\nfor x in [1, 2, 3, 4, 5]:\n    q.append(x)\nprint(list(q))', answer: '[3, 4, 5]', out: true, why: { en: 'A deque with maxlen drops items from the other end.', hi: 'maxlen wala deque doosre sire se items gira deta hai.' } },
      { q: { en: 'In the 5-step method, where do rules like "a seat can\'t be booked twice" belong?', hi: '5-step tareeke mein "seat do baar book nahi ho sakti" jaise niyam kahan hone chahiye?' }, options: [{ en: 'In comments only', hi: 'Sirf comments mein' }, { en: 'Inside the methods, raising clear errors', hi: 'Methods ke andar, saaf errors ke saath' }, { en: 'In the code that uses the class', hi: 'Class use karne wale code mein' }], answer: 1, why: { en: 'The object enforces its own rules.', hi: 'Object apne niyam khud lagu karta hai.' } },
    ] },

    { h: { en: 'Practice: design problems', hi: 'Practice: design problems' } },
    { exercise: { task: { en: `**Library system.** Write \`Library\` with:
- \`add_book(title, copies=1)\` (adding again increases copies);
- \`borrow(title, member)\`: \`KeyError\` for an unknown title; \`ValueError\` if no copies are left, the member already has this title, or the member already holds 2 books;
- \`give_back(title, member)\`: \`ValueError\` if that member doesn't have it;
- \`available(title)\` and \`borrowed_by(member)\` (a sorted list).`, hi: `**Library system.** \`Library\` likho jisme:
- \`add_book(title, copies=1)\` (dobara jodne par copies badhein);
- \`borrow(title, member)\`: anjaan title par \`KeyError\`; copies khatam hon, member ke paas ye title pehle se ho, ya member ke paas pehle se 2 books hon to \`ValueError\`;
- \`give_back(title, member)\`: member ke paas na ho to \`ValueError\`;
- \`available(title)\` aur \`borrowed_by(member)\` (sorted list).` }, starter: 'class Library:\n    pass\n',
      test: c`lib = Library()
lib.add_book("Godan", 2)
lib.add_book("Gitanjali")
lib.add_book("Malgudi Days")
lib.add_book("Gitanjali")
assert lib.available("Gitanjali") == 2
lib.borrow("Godan", "asha")
lib.borrow("Gitanjali", "asha")
assert lib.borrowed_by("asha") == ["Gitanjali", "Godan"] and lib.available("Godan") == 1
def fails(fn, err):
    try:
        fn()
    except err:
        return True
    return False
assert fails(lambda: lib.borrow("Malgudi Days", "asha"), ValueError), "Max 2 books per member"
assert fails(lambda: lib.borrow("Godan", "asha"), ValueError)
assert fails(lambda: lib.borrow("Ramayana", "ravi"), KeyError)
lib.borrow("Godan", "ravi")
assert lib.available("Godan") == 0 and fails(lambda: lib.borrow("Godan", "meera"), ValueError)
assert fails(lambda: lib.give_back("Godan", "meera"), ValueError)
lib.give_back("Godan", "asha")
assert lib.available("Godan") == 1 and lib.borrowed_by("asha") == ["Gitanjali"] and lib.borrowed_by("kabir") == []`, solution: 'class Library:\n    def __init__(self):\n        self.copies = {}\n        self.loans = {}\n\n    def add_book(self, title, copies=1):\n        self.copies[title] = self.copies.get(title, 0) + copies\n\n    def borrow(self, title, member):\n        if title not in self.copies:\n            raise KeyError(title)\n        held = self.loans.setdefault(member, set())\n        if self.copies[title] == 0:\n            raise ValueError("No copies left")\n        if title in held:\n            raise ValueError("Already borrowed")\n        if len(held) >= 2:\n            raise ValueError("Limit reached")\n        held.add(title)\n        self.copies[title] -= 1\n\n    def give_back(self, title, member):\n        held = self.loans.get(member, set())\n        if title not in held:\n            raise ValueError("Not borrowed by this member")\n        held.remove(title)\n        self.copies[title] += 1\n\n    def available(self, title):\n        return self.copies.get(title, 0)\n\n    def borrowed_by(self, member):\n        return sorted(self.loans.get(member, set()))' } },
    { exercise: { task: { en: '**[LeetCode 155: Min Stack](https://leetcode.com/problems/min-stack/).** Write `MinStack` with `push(val)`, `pop()`, `top()` and `getMin()`, all O(1). Try writing it without looking at the worked example.', hi: '**[LeetCode 155: Min Stack](https://leetcode.com/problems/min-stack/).** `MinStack` likho jisme `push(val)`, `pop()`, `top()` aur `getMin()` ho, sab O(1). Hal kiya example dekhe bina likhne ki koshish karo.' }, starter: 'class MinStack:\n    pass\n',
      test: c`s = MinStack()
s.push(-2); s.push(0); s.push(-3)
assert s.getMin() == -3
s.pop()
assert s.top() == 0 and s.getMin() == -2
t = MinStack()
for v in [2, 2, 1, 1]:
    t.push(v)
t.pop()
assert t.getMin() == 1, "Duplicates of the minimum must be handled"
t.pop()
assert t.getMin() == 2`, solution: 'class MinStack:\n    def __init__(self):\n        self.items = []\n\n    def push(self, val):\n        m = min(val, self.items[-1][1]) if self.items else val\n        self.items.append((val, m))\n\n    def pop(self):\n        self.items.pop()\n\n    def top(self):\n        return self.items[-1][0]\n\n    def getMin(self):\n        return self.items[-1][1]' } },
    { exercise: { task: { en: '**[LeetCode 232: Implement Queue using Stacks](https://leetcode.com/problems/implement-queue-using-stacks/).** Write `MyQueue` with `push(x)`, `pop()`, `peek()` and `empty()` using **two lists used only as stacks** (only `append`, `pop()` and `[-1]`). Hint: pour the "in" stack into an "out" stack only when "out" is empty.', hi: '**[LeetCode 232: Implement Queue using Stacks](https://leetcode.com/problems/implement-queue-using-stacks/).** **Sirf stacks ki tarah use hone wali do lists** (sirf `append`, `pop()` aur `[-1]`) se `MyQueue` likho jisme `push(x)`, `pop()`, `peek()` aur `empty()` ho. Hint: "in" stack ko "out" stack mein tabhi udelo jab "out" khaali ho.' }, starter: 'class MyQueue:\n    pass\n',
      test: c`import linecache
src = "".join(linecache.getlines("main.py"))
assert "pop(0)" not in src and "deque" not in src and "insert(" not in src, "Use only stack operations"
q = MyQueue()
q.push(1); q.push(2)
assert q.peek() == 1 and q.pop() == 1 and not q.empty()
q.push(3)
assert q.pop() == 2 and q.pop() == 3 and q.empty()`, solution: 'class MyQueue:\n    def __init__(self):\n        self.inbox = []\n        self.outbox = []\n\n    def push(self, x):\n        self.inbox.append(x)\n\n    def _shift(self):\n        if not self.outbox:\n            while self.inbox:\n                self.outbox.append(self.inbox.pop())\n\n    def pop(self):\n        self._shift()\n        return self.outbox.pop()\n\n    def peek(self):\n        self._shift()\n        return self.outbox[-1]\n\n    def empty(self):\n        return not self.inbox and not self.outbox' } },
    { exercise: { task: { en: '**[LeetCode 225: Implement Stack using Queues](https://leetcode.com/problems/implement-stack-using-queues/).** Write `MyStack` with `push(x)`, `pop()`, `top()` and `empty()` using one `deque` used **only as a queue** (`append`, `popleft`, `[0]`, `len`). Hint: after appending, rotate the older items behind the new one.', hi: '**[LeetCode 225: Implement Stack using Queues](https://leetcode.com/problems/implement-stack-using-queues/).** Ek `deque` ko **sirf queue ki tarah** (`append`, `popleft`, `[0]`, `len`) use karke `MyStack` likho jisme `push(x)`, `pop()`, `top()` aur `empty()` ho. Hint: append ke baad purane items ko naye ke peeche ghuma do.' }, starter: 'from collections import deque\n\nclass MyStack:\n    pass\n',
      test: c`import linecache
src = "".join(linecache.getlines("main.py"))
assert ".pop()" not in src and "[-1]" not in src and "appendleft" not in src, "Use only queue operations"
s = MyStack()
s.push(1); s.push(2)
assert s.top() == 2 and s.pop() == 2 and not s.empty()
s.push(3)
assert s.pop() == 3 and s.pop() == 1 and s.empty()`, solution: 'from collections import deque\n\nclass MyStack:\n    def __init__(self):\n        self.q = deque()\n\n    def push(self, x):\n        self.q.append(x)\n        for _ in range(len(self.q) - 1):\n            self.q.append(self.q.popleft())\n\n    def pop(self):\n        return self.q.popleft()\n\n    def top(self):\n        return self.q[0]\n\n    def empty(self):\n        return len(self.q) == 0' } },
    { exercise: { task: { en: '**[LeetCode 705: Design HashSet](https://leetcode.com/problems/design-hashset/).** Write `MyHashSet` with `add(key)`, `remove(key)` and `contains(key)` for keys 0 to 10⁶, **without** Python\'s `set` or `dict`. Use 1000 "buckets" (lists) and put each key in bucket `key % 1000`.', hi: '**[LeetCode 705: Design HashSet](https://leetcode.com/problems/design-hashset/).** 0 se 10⁶ tak ki keys ke liye `MyHashSet` likho jisme `add(key)`, `remove(key)` aur `contains(key)` ho, Python ke `set` ya `dict` **ke bina**. 1000 "buckets" (lists) rakho aur har key ko bucket `key % 1000` mein daalo.' }, starter: 'class MyHashSet:\n    pass\n',
      test: c`import linecache
src = "".join(linecache.getlines("main.py"))
assert "set(" not in src and "dict" not in src and "{" not in src, "Don't use set or dict"
h = MyHashSet()
h.add(1); h.add(2); h.add(1001); h.add(2)
assert h.contains(1) and not h.contains(3) and h.contains(1001)
h.remove(2); h.remove(5)
assert not h.contains(2) and h.contains(1)
h.remove(1)
assert not h.contains(1) and h.contains(1001), "1 and 1001 share a bucket; remove only the right one"`, solution: 'class MyHashSet:\n    def __init__(self):\n        self.buckets = [[] for _ in range(1000)]\n\n    def add(self, key):\n        b = self.buckets[key % 1000]\n        if key not in b:\n            b.append(key)\n\n    def remove(self, key):\n        b = self.buckets[key % 1000]\n        if key in b:\n            b.remove(key)\n\n    def contains(self, key):\n        return key in self.buckets[key % 1000]' } },
    { exercise: { task: { en: '**[LeetCode 706: Design HashMap](https://leetcode.com/problems/design-hashmap/).** Write `MyHashMap` with `put(key, value)` (update if present), `get(key)` (-1 if missing) and `remove(key)`, **without** `dict` or `set`. Store `[key, value]` pairs in 1000 buckets.', hi: '**[LeetCode 706: Design HashMap](https://leetcode.com/problems/design-hashmap/).** `dict` ya `set` **ke bina** `MyHashMap` likho jisme `put(key, value)` (ho to update), `get(key)` (na ho to -1) aur `remove(key)` ho. `[key, value]` jode 1000 buckets mein rakho.' }, starter: 'class MyHashMap:\n    pass\n',
      test: c`import linecache
src = "".join(linecache.getlines("main.py"))
assert "set(" not in src and "dict" not in src and "{" not in src, "Don't use set or dict"
m = MyHashMap()
m.put(1, 1); m.put(2, 2)
assert m.get(1) == 1 and m.get(3) == -1
m.put(2, 1)
assert m.get(2) == 1
m.remove(2)
assert m.get(2) == -1
m.put(1001, 7)
assert m.get(1001) == 7 and m.get(1) == 1`, solution: 'class MyHashMap:\n    def __init__(self):\n        self.buckets = [[] for _ in range(1000)]\n\n    def put(self, key, value):\n        b = self.buckets[key % 1000]\n        for pair in b:\n            if pair[0] == key:\n                pair[1] = value\n                return\n        b.append([key, value])\n\n    def get(self, key):\n        for k, v in self.buckets[key % 1000]:\n            if k == key:\n                return v\n        return -1\n\n    def remove(self, key):\n        b = self.buckets[key % 1000]\n        for i, (k, _) in enumerate(b):\n            if k == key:\n                b.pop(i)\n                return' } },
    { exercise: { task: { en: '**[LeetCode 1603: Design Parking System](https://leetcode.com/problems/design-parking-system/).** `ParkingSystem(big, medium, small)` holds that many free spaces. `addCar(carType)` (1 = big, 2 = medium, 3 = small) parks the car and returns True, or returns False if that size is full.', hi: '**[LeetCode 1603: Design Parking System](https://leetcode.com/problems/design-parking-system/).** `ParkingSystem(big, medium, small)` mein utni khaali jagah hai. `addCar(carType)` (1 = big, 2 = medium, 3 = small) car park karke True lautaye, ya wo size bhara ho to False.' }, starter: 'class ParkingSystem:\n    pass\n',
      test: c`p = ParkingSystem(1, 1, 0)
assert [p.addCar(t) for t in [1, 2, 3, 1]] == [True, True, False, False]
q = ParkingSystem(0, 0, 2)
assert [q.addCar(3) for _ in range(3)] == [True, True, False]`, solution: 'class ParkingSystem:\n    def __init__(self, big, medium, small):\n        self.free = [0, big, medium, small]\n\n    def addCar(self, carType):\n        if self.free[carType] == 0:\n            return False\n        self.free[carType] -= 1\n        return True' } },
    { exercise: { task: { en: '**[LeetCode 1472: Design Browser History](https://leetcode.com/problems/design-browser-history/).** `BrowserHistory(homepage)`; `visit(url)` opens url and clears all forward history; `back(steps)` and `forward(steps)` move at most that many steps and return the current url.', hi: '**[LeetCode 1472: Design Browser History](https://leetcode.com/problems/design-browser-history/).** `BrowserHistory(homepage)`; `visit(url)` url kholta hai aur saari forward history mita deta hai; `back(steps)` aur `forward(steps)` zyada se zyada utne kadam chalte hain aur abhi ka url lautate hain.' }, starter: 'class BrowserHistory:\n    pass\n',
      test: c`b = BrowserHistory("leetcode.com")
for u in ["google.com", "facebook.com", "youtube.com"]:
    b.visit(u)
assert b.back(1) == "facebook.com" and b.back(1) == "google.com" and b.forward(1) == "facebook.com"
b.visit("linkedin.com")
assert b.forward(2) == "linkedin.com", "visit() must clear forward history"
assert b.back(2) == "google.com" and b.back(7) == "leetcode.com"`, solution: 'class BrowserHistory:\n    def __init__(self, homepage):\n        self.pages = [homepage]\n        self.pos = 0\n\n    def visit(self, url):\n        self.pages = self.pages[:self.pos + 1]\n        self.pages.append(url)\n        self.pos += 1\n\n    def back(self, steps):\n        self.pos = max(0, self.pos - steps)\n        return self.pages[self.pos]\n\n    def forward(self, steps):\n        self.pos = min(len(self.pages) - 1, self.pos + steps)\n        return self.pages[self.pos]' } },
    { exercise: { task: { en: '**[LeetCode 2043: Simple Bank System](https://leetcode.com/problems/simple-bank-system/).** `Bank(balance)` where `balance[i]` is account `i + 1`. `transfer(a1, a2, money)`, `deposit(a, money)` and `withdraw(a, money)` return True on success, or False if an account number is invalid or the balance is too low (nothing changes then).', hi: '**[LeetCode 2043: Simple Bank System](https://leetcode.com/problems/simple-bank-system/).** `Bank(balance)` jahan `balance[i]` account `i + 1` hai. `transfer(a1, a2, money)`, `deposit(a, money)` aur `withdraw(a, money)` safal hone par True lautayein, ya account number galat ho ya balance kam ho to False (tab kuch nahi badalta).' }, starter: 'class Bank:\n    pass\n',
      test: c`b = Bank([10, 100, 20, 50, 30])
assert b.withdraw(3, 10) is True and b.transfer(5, 1, 20) is True and b.deposit(5, 20) is True
assert b.transfer(3, 4, 15) is False and b.withdraw(10, 50) is False
assert b.balance == [30, 100, 10, 50, 30], f"Balances should be [30, 100, 10, 50, 30], got {b.balance}"
assert b.deposit(0, 5) is False and b.transfer(1, 6, 1) is False and b.balance[0] == 30`, solution: 'class Bank:\n    def __init__(self, balance):\n        self.balance = balance\n\n    def _ok(self, a):\n        return 1 <= a <= len(self.balance)\n\n    def transfer(self, account1, account2, money):\n        if not (self._ok(account1) and self._ok(account2)) or self.balance[account1 - 1] < money:\n            return False\n        self.balance[account1 - 1] -= money\n        self.balance[account2 - 1] += money\n        return True\n\n    def deposit(self, account, money):\n        if not self._ok(account):\n            return False\n        self.balance[account - 1] += money\n        return True\n\n    def withdraw(self, account, money):\n        if not self._ok(account) or self.balance[account - 1] < money:\n            return False\n        self.balance[account - 1] -= money\n        return True' } },
    { exercise: { task: { en: '**[LeetCode 622: Design Circular Queue](https://leetcode.com/problems/design-circular-queue/).** `MyCircularQueue(k)` with a fixed list of size k. Methods: `enQueue(value)` and `deQueue()` (True/False), `Front()` and `Rear()` (-1 when empty), `isEmpty()`, `isFull()`. Use a head index and a count; positions wrap around with `% k`.', hi: '**[LeetCode 622: Design Circular Queue](https://leetcode.com/problems/design-circular-queue/).** Size k ki tay list ke saath `MyCircularQueue(k)`. Methods: `enQueue(value)` aur `deQueue()` (True/False), `Front()` aur `Rear()` (khaali par -1), `isEmpty()`, `isFull()`. Head index aur count rakho; positions `% k` se ghoomti hain.' }, starter: 'class MyCircularQueue:\n    pass\n',
      test: c`q = MyCircularQueue(3)
assert [q.enQueue(v) for v in [1, 2, 3, 4]] == [True, True, True, False]
assert q.Rear() == 3 and q.isFull() and q.deQueue() and q.enQueue(4) and q.Rear() == 4 and q.Front() == 2
assert q.deQueue() and q.deQueue() and q.deQueue() and not q.deQueue()
assert q.isEmpty() and q.Front() == -1 and q.Rear() == -1`, solution: 'class MyCircularQueue:\n    def __init__(self, k):\n        self.data = [0] * k\n        self.k = k\n        self.head = 0\n        self.count = 0\n\n    def enQueue(self, value):\n        if self.isFull():\n            return False\n        self.data[(self.head + self.count) % self.k] = value\n        self.count += 1\n        return True\n\n    def deQueue(self):\n        if self.isEmpty():\n            return False\n        self.head = (self.head + 1) % self.k\n        self.count -= 1\n        return True\n\n    def Front(self):\n        return -1 if self.isEmpty() else self.data[self.head]\n\n    def Rear(self):\n        return -1 if self.isEmpty() else self.data[(self.head + self.count - 1) % self.k]\n\n    def isEmpty(self):\n        return self.count == 0\n\n    def isFull(self):\n        return self.count == self.k' } },
    { exercise: { task: { en: '**[LeetCode 707: Design Linked List](https://leetcode.com/problems/design-linked-list/).** Build a singly linked list from `Node` objects (`val`, `next`). `MyLinkedList` methods: `get(index)` (-1 if invalid), `addAtHead(val)`, `addAtTail(val)`, `addAtIndex(index, val)` (index == length appends; index > length does nothing), `deleteAtIndex(index)` (ignore invalid). Don\'t store values in a Python list.', hi: '**[LeetCode 707: Design Linked List](https://leetcode.com/problems/design-linked-list/).** `Node` objects (`val`, `next`) se singly linked list banao. `MyLinkedList` methods: `get(index)` (galat par -1), `addAtHead(val)`, `addAtTail(val)`, `addAtIndex(index, val)` (index == length par aakhir mein jode; index > length par kuch nahi), `deleteAtIndex(index)` (galat ignore). Values Python list mein mat rakho.' }, starter: 'class Node:\n    def __init__(self, val, next=None):\n        self.val = val\n        self.next = next\n\nclass MyLinkedList:\n    pass\n',
      test: c`L = MyLinkedList()
L.addAtHead(1); L.addAtTail(3); L.addAtIndex(1, 2)
assert [L.get(i) for i in range(4)] == [1, 2, 3, -1]
L.deleteAtIndex(1)
assert L.get(1) == 3
L.addAtIndex(2, 9); L.addAtIndex(5, 7); L.deleteAtIndex(10); L.addAtIndex(0, 0)
assert [L.get(i) for i in range(5)] == [0, 1, 3, 9, -1], "Check addAtIndex at the end, past the end, and at 0"
L.deleteAtIndex(0)
assert L.get(0) == 1 and L.get(-1) == -1
assert not any(isinstance(v, list) for v in vars(L).values()), "Use Node objects, not a list"`, solution: 'class Node:\n    def __init__(self, val, next=None):\n        self.val = val\n        self.next = next\n\nclass MyLinkedList:\n    def __init__(self):\n        self.dummy = Node(0)\n        self.size = 0\n\n    def _before(self, index):\n        node = self.dummy\n        for _ in range(index):\n            node = node.next\n        return node\n\n    def get(self, index):\n        if not 0 <= index < self.size:\n            return -1\n        return self._before(index).next.val\n\n    def addAtHead(self, val):\n        self.addAtIndex(0, val)\n\n    def addAtTail(self, val):\n        self.addAtIndex(self.size, val)\n\n    def addAtIndex(self, index, val):\n        if not 0 <= index <= self.size:\n            return\n        prev = self._before(index)\n        prev.next = Node(val, prev.next)\n        self.size += 1\n\n    def deleteAtIndex(self, index):\n        if not 0 <= index < self.size:\n            return\n        prev = self._before(index)\n        prev.next = prev.next.next\n        self.size -= 1' } },
    { exercise: { task: { en: '**[LeetCode 146: LRU Cache](https://leetcode.com/problems/lru-cache/).** `LRUCache(capacity)`: `get(key)` returns the value (or -1) and marks the key as recently used; `put(key, value)` inserts/updates and, if over capacity, removes the **least recently used** key. Both O(1). Hint: `OrderedDict` with `move_to_end(key)` and `popitem(last=False)`.', hi: '**[LeetCode 146: LRU Cache](https://leetcode.com/problems/lru-cache/).** `LRUCache(capacity)`: `get(key)` value (ya -1) lautaye aur key ko haal hi mein use hua maane; `put(key, value)` daale/update kare aur capacity se zyada ho to **sabse pehle use hui** key hataye. Dono O(1). Hint: `move_to_end(key)` aur `popitem(last=False)` ke saath `OrderedDict`.' }, starter: 'from collections import OrderedDict\n\nclass LRUCache:\n    pass\n',
      test: c`c = LRUCache(2)
c.put(1, 1); c.put(2, 2)
assert c.get(1) == 1
c.put(3, 3)
assert c.get(2) == -1, "2 was least recently used and should be gone"
c.put(4, 4)
assert c.get(1) == -1 and c.get(3) == 3 and c.get(4) == 4
d = LRUCache(2)
d.put(1, 1); d.put(2, 2); d.put(1, 10); d.put(3, 3)
assert d.get(1) == 10 and d.get(2) == -1, "put() on an existing key also counts as a use"`, solution: 'from collections import OrderedDict\n\nclass LRUCache:\n    def __init__(self, capacity):\n        self.capacity = capacity\n        self.data = OrderedDict()\n\n    def get(self, key):\n        if key not in self.data:\n            return -1\n        self.data.move_to_end(key)\n        return self.data[key]\n\n    def put(self, key, value):\n        self.data[key] = value\n        self.data.move_to_end(key)\n        if len(self.data) > self.capacity:\n            self.data.popitem(last=False)' } },
    { exercise: { task: { en: '**[LeetCode 380: Insert Delete GetRandom O(1)](https://leetcode.com/problems/insert-delete-getrandom-o1/).** `RandomizedSet` with `insert(val)` and `remove(val)` (True if it changed something) and `getRandom()` (a random current element, each equally likely), all O(1). Hint: a list of values plus a dict value → index; to remove, move the last value into the removed slot.', hi: '**[LeetCode 380: Insert Delete GetRandom O(1)](https://leetcode.com/problems/insert-delete-getrandom-o1/).** `RandomizedSet` jisme `insert(val)` aur `remove(val)` (kuch badla to True) aur `getRandom()` (abhi ka koi random element, sab barabar sambhav) ho, sab O(1). Hint: values ki list plus dict value → index; hataane ke liye aakhri value ko hataayi jagah par le aao.' }, starter: 'import random\n\nclass RandomizedSet:\n    pass\n',
      test: c`r = RandomizedSet()
assert r.insert(1) is True and r.remove(2) is False and r.insert(2) is True and r.insert(2) is False
assert r.getRandom() in (1, 2)
assert r.remove(1) is True and r.insert(1) is True and r.insert(3) is True and r.remove(2) is True
seen = {r.getRandom() for _ in range(300)}
assert seen == {1, 3}, f"getRandom should return only and all current values, saw {seen}"`, solution: 'import random\n\nclass RandomizedSet:\n    def __init__(self):\n        self.values = []\n        self.index = {}\n\n    def insert(self, val):\n        if val in self.index:\n            return False\n        self.index[val] = len(self.values)\n        self.values.append(val)\n        return True\n\n    def remove(self, val):\n        if val not in self.index:\n            return False\n        i = self.index.pop(val)\n        last = self.values.pop()\n        if i < len(self.values):\n            self.values[i] = last\n            self.index[last] = i\n        return True\n\n    def getRandom(self):\n        return random.choice(self.values)' } },
    { exercise: { task: { en: '**[LeetCode 901: Online Stock Span](https://leetcode.com/problems/online-stock-span/).** `StockSpanner.next(price)` returns how many consecutive days, ending today, had a price ≤ today\'s price. Hint: keep a stack of `(price, span)` and merge smaller prices into today.', hi: '**[LeetCode 901: Online Stock Span](https://leetcode.com/problems/online-stock-span/).** `StockSpanner.next(price)` lautaye ki aaj tak lagataar kitne din price aaj ke price se ≤ thi. Hint: `(price, span)` ka stack rakho aur chhote prices ko aaj mein mila do.' }, starter: 'class StockSpanner:\n    pass\n',
      test: c`s = StockSpanner()
assert [s.next(p) for p in [100, 80, 60, 70, 60, 75, 85]] == [1, 1, 1, 2, 1, 4, 6]
t = StockSpanner()
assert [t.next(p) for p in [5, 5, 5, 10]] == [1, 2, 3, 4]`, solution: 'class StockSpanner:\n    def __init__(self):\n        self.stack = []\n\n    def next(self, price):\n        span = 1\n        while self.stack and self.stack[-1][0] <= price:\n            span += self.stack.pop()[1]\n        self.stack.append((price, span))\n        return span' } },
    { exercise: { task: { en: '**[LeetCode 703: Kth Largest Element in a Stream](https://leetcode.com/problems/kth-largest-element-in-a-stream/).** `KthLargest(k, nums)`; `add(val)` adds a number and returns the k-th largest so far. Hint: keep only the k largest numbers in a sorted list (or learn `heapq` later for the fastest version).', hi: '**[LeetCode 703: Kth Largest Element in a Stream](https://leetcode.com/problems/kth-largest-element-in-a-stream/).** `KthLargest(k, nums)`; `add(val)` number jode aur ab tak ka k-va sabse bada lautaye. Hint: sorted list mein sirf k sabse bade numbers rakho (sabse tez version ke liye baad mein `heapq` seekhna).' }, starter: 'class KthLargest:\n    pass\n',
      test: c`k = KthLargest(3, [4, 5, 8, 2])
assert [k.add(v) for v in [3, 5, 10, 9, 4]] == [4, 5, 5, 8, 8]
one = KthLargest(1, [])
assert [one.add(v) for v in [-3, -2, -4, 0, 4]] == [-3, -2, -2, 0, 4]`, solution: 'class KthLargest:\n    def __init__(self, k, nums):\n        self.k = k\n        self.top = sorted(nums)[-k:]\n\n    def add(self, val):\n        self.top.append(val)\n        self.top.sort()\n        if len(self.top) > self.k:\n            self.top.pop(0)\n        return self.top[0]' } },
    { exercise: { task: { en: '**[LeetCode 1656: Design an Ordered Stream](https://leetcode.com/problems/design-an-ordered-stream/).** `OrderedStream(n)` receives `(idKey, value)` pairs in any order (ids 1 to n). `insert(idKey, value)` stores it and returns the longest run of values starting at the next id not yet returned (or `[]`).', hi: '**[LeetCode 1656: Design an Ordered Stream](https://leetcode.com/problems/design-an-ordered-stream/).** `OrderedStream(n)` ko `(idKey, value)` jode kisi bhi kram mein milte hain (ids 1 se n). `insert(idKey, value)` use rakhe aur us agle id se shuru hone wali values ka sabse lamba silsila lautaye jo abhi tak nahi lautaya (ya `[]`).' }, starter: 'class OrderedStream:\n    pass\n',
      test: c`s = OrderedStream(5)
out = [s.insert(3, "ccccc"), s.insert(1, "aaaaa"), s.insert(2, "bbbbb"), s.insert(5, "eeeee"), s.insert(4, "ddddd")]
assert out == [[], ["aaaaa"], ["bbbbb", "ccccc"], [], ["ddddd", "eeeee"]], f"Got {out}"`, solution: 'class OrderedStream:\n    def __init__(self, n):\n        self.data = [None] * (n + 2)\n        self.ptr = 1\n\n    def insert(self, idKey, value):\n        self.data[idKey] = value\n        out = []\n        while self.data[self.ptr] is not None:\n            out.append(self.data[self.ptr])\n            self.ptr += 1\n        return out' } },
    { exercise: { task: { en: '**[LeetCode 933: Number of Recent Calls](https://leetcode.com/problems/number-of-recent-calls/).** `RecentCounter.ping(t)` (t always increases) returns how many pings happened in the time range `[t - 3000, t]`. Use a `deque` and drop old pings from the left.', hi: '**[LeetCode 933: Number of Recent Calls](https://leetcode.com/problems/number-of-recent-calls/).** `RecentCounter.ping(t)` (t hamesha badhta hai) lautaye ki samay `[t - 3000, t]` mein kitne pings hue. `deque` use karo aur purane pings baayein se hatao.' }, starter: 'from collections import deque\n\nclass RecentCounter:\n    pass\n',
      test: c`r = RecentCounter()
assert [r.ping(t) for t in [1, 100, 3001, 3002]] == [1, 2, 3, 3]
r2 = RecentCounter()
assert [r2.ping(t) for t in [10, 3010, 3011, 6012]] == [1, 2, 2, 1]`, solution: 'from collections import deque\n\nclass RecentCounter:\n    def __init__(self):\n        self.calls = deque()\n\n    def ping(self, t):\n        self.calls.append(t)\n        while self.calls[0] < t - 3000:\n            self.calls.popleft()\n        return len(self.calls)' } },
    { exercise: { task: { en: '**[LeetCode 1352: Product of the Last K Numbers](https://leetcode.com/problems/product-of-the-last-k-numbers/).** `ProductOfNumbers` with `add(num)` and `getProduct(k)` (product of the last k numbers) in O(1). Hint: keep running products `[1, a, a·b, …]`; a 0 resets the list, and if k reaches back past the last 0 the answer is 0.', hi: '**[LeetCode 1352: Product of the Last K Numbers](https://leetcode.com/problems/product-of-the-last-k-numbers/).** `ProductOfNumbers` jisme `add(num)` aur `getProduct(k)` (aakhri k numbers ka guna) O(1) mein ho. Hint: chalte guna `[1, a, a·b, …]` rakho; 0 list ko reset karta hai, aur agar k aakhri 0 ke peeche tak jaaye to jawab 0.' }, starter: 'class ProductOfNumbers:\n    pass\n',
      test: c`p = ProductOfNumbers()
for n in [3, 0, 2, 5, 4]:
    p.add(n)
assert [p.getProduct(2), p.getProduct(3), p.getProduct(4)] == [20, 40, 0]
p.add(8)
assert p.getProduct(2) == 32 and p.getProduct(4) == 320 and p.getProduct(5) == 0`, solution: 'class ProductOfNumbers:\n    def __init__(self):\n        self.prefix = [1]\n\n    def add(self, num):\n        if num == 0:\n            self.prefix = [1]\n        else:\n            self.prefix.append(self.prefix[-1] * num)\n\n    def getProduct(self, k):\n        if k >= len(self.prefix):\n            return 0\n        return self.prefix[-1] // self.prefix[-1 - k]' } },
    { exercise: { task: { en: '**Tic-tac-toe.** `TicTacToe` with a 3×3 board. `move(row, col)` places "X" or "O" in turn (X first) and raises `ValueError` for a taken or invalid square or a finished game. `winner()` returns "X", "O" or None; `is_draw()` is True when the board is full with no winner; `__str__` shows rows like `X|O|.`.', hi: '**Tic-tac-toe.** 3×3 board ke saath `TicTacToe`. `move(row, col)` baari-baari "X" ya "O" rakhe (pehle X) aur bhari ya galat jagah ya khatam game par `ValueError` de. `winner()` "X", "O" ya None lautaye; `is_draw()` board bina winner ke bhar jaaye to True; `__str__` rows ko `X|O|.` ki tarah dikhaye.' }, starter: 'class TicTacToe:\n    pass\n',
      test: c`g = TicTacToe()
for r, col in [(0, 0), (1, 1), (0, 1), (2, 2)]:
    g.move(r, col)
assert g.winner() is None and str(g) == "X|X|.\n.|O|.\n.|.|O", f"Got:\n{g}"
def bad(fn):
    try:
        fn()
    except ValueError:
        return True
    return False
assert bad(lambda: g.move(1, 1)) and bad(lambda: g.move(3, 0))
g.move(0, 2)
assert g.winner() == "X" and bad(lambda: g.move(2, 0)), "No moves after a win"
d = TicTacToe()
for r, col in [(0, 0), (0, 1), (0, 2), (1, 1), (1, 0), (1, 2), (2, 1), (2, 0), (2, 2)]:
    d.move(r, col)
assert d.winner() is None and d.is_draw()
o = TicTacToe()
for r, col in [(0, 0), (0, 2), (1, 0), (1, 1), (2, 2), (2, 0)]:
    o.move(r, col)
assert o.winner() == "O", "Check the diagonals"`, solution: 'class TicTacToe:\n    def __init__(self):\n        self.board = [["." for _ in range(3)] for _ in range(3)]\n        self.turn = "X"\n\n    def move(self, row, col):\n        if not (0 <= row < 3 and 0 <= col < 3) or self.board[row][col] != "." or self.winner() or self.is_draw():\n            raise ValueError("Invalid move")\n        self.board[row][col] = self.turn\n        self.turn = "O" if self.turn == "X" else "X"\n\n    def winner(self):\n        b = self.board\n        lines = [row[:] for row in b]\n        lines += [[b[r][c] for r in range(3)] for c in range(3)]\n        lines += [[b[i][i] for i in range(3)], [b[i][2 - i] for i in range(3)]]\n        for line in lines:\n            if line[0] != "." and line.count(line[0]) == 3:\n                return line[0]\n        return None\n\n    def is_draw(self):\n        return self.winner() is None and all(cell != "." for row in self.board for cell in row)\n\n    def __str__(self):\n        return "\\n".join("|".join(row) for row in self.board)' } },
  ],
};
