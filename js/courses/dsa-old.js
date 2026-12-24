// DSA in Python. The topics follow the standard data-structures syllabus; all explanations, code and problems
// are written for CodeSeekho. Every example and answer is run by tests/check_python.py.
const c = String.raw;

export const oldDsa = {
  id: 'dsa',
  name: 'DSA in Python',
  icon: 'brain',
  color: '#C2185B',
  color2: '#9C1048',
  runner: 'python',
  blurb: { en: 'Data structures and algorithms for placements and interviews, with problems that check themselves.', hi: 'Placements aur interviews ke liye data structures aur algorithms, khud check hone wale problems ke saath.' },
  sections: [
    {
      title: { en: 'Foundations', hi: 'Neev' },
      lessons: [
        {
          id: 'big-o',
          title: { en: 'Time complexity and Big-O', hi: 'Time complexity aur Big-O' },
          blocks: [
            { en: `**Big-O** describes how the work an algorithm does grows as the input grows. We ignore small details and keep the part that matters for big inputs.

| Big-O | Name | Example | n = 1,000,000 |
|---|---|---|---|
| O(1) | constant | list[i], dict lookup | 1 step |
| O(log n) | logarithmic | binary search | ~20 steps |
| O(n) | linear | one loop over the list | 1 million |
| O(n log n) | linearithmic | good sorting | ~20 million |
| O(n²) | quadratic | loop inside a loop | 10¹² (far too slow) |
| O(2ⁿ) | exponential | trying every subset | impossible |

Interviewers expect you to state the time and space complexity of every solution.`,
              hi: `**Big-O** batata hai ki input badhne par algorithm ka kaam kaise badhta hai. Chhoti details chhod ke sirf wo hissa rakhte hain jo bade input par maayne rakhta hai.

| Big-O | Naam | Example | n = 10 lakh |
|---|---|---|---|
| O(1) | constant | list[i], dict lookup | 1 kadam |
| O(log n) | logarithmic | binary search | ~20 kadam |
| O(n) | linear | list par ek loop | 10 lakh |
| O(n log n) | linearithmic | achhi sorting | ~2 crore |
| O(n²) | quadratic | loop ke andar loop | 10¹² (bahut dheema) |
| O(2ⁿ) | exponential | har subset try karna | namumkin |

Interviewers har solution ki time aur space complexity poochhte hain.` },
            { code: c`import time

def has_dup_slow(nums):           # O(n²): compares every pair
    for i in range(len(nums)):
        for j in range(i + 1, len(nums)):
            if nums[i] == nums[j]:
                return True
    return False

def has_dup_fast(nums):           # O(n): remembers what it has seen
    seen = set()
    for x in nums:
        if x in seen:
            return True
        seen.add(x)
    return False

data = list(range(2000))
for f in (has_dup_slow, has_dup_fast):
    start = time.perf_counter()
    f(data)
    print(f"{f.__name__}: {time.perf_counter() - start:.4f}s")` },
            { tip: { en: 'A set or dict lookup (`x in seen`) is O(1) on average, but `x in some_list` is O(n). Swapping a list for a set is the most common speed-up in interviews.', hi: 'Set ya dict mein lookup (`x in seen`) average O(1) hai, lekin `x in some_list` O(n). List ki jagah set lagana interviews ka sabse common speed-up hai.' } },
            {
              exercise: {
                task: { en: 'Write `first_repeat(nums)` that returns the **first number that appears a second time** while reading left to right, or `None`. It must be O(n): the check uses a long list.', hi: '`first_repeat(nums)` likho jo left se right padhte hue **dusri baar aane wala pehla number** return kare, warna `None`. Ye O(n) hona chahiye: check lambi list use karta hai.' },
                starter: 'def first_repeat(nums):\n    \n',
                test: 'import time\nassert first_repeat([3, 1, 4, 1, 5, 3]) == 1\nassert first_repeat([1, 2, 3]) is None\nbig = list(range(6000)) + [5999]\nt = time.perf_counter()\nassert first_repeat(big) == 5999\nassert time.perf_counter() - t < 0.3, "Too slow: use a set to remember numbers"',
                solution: 'def first_repeat(nums):\n    seen = set()\n    for x in nums:\n        if x in seen:\n            return x\n        seen.add(x)\n    return None',
              },
            },
          ],
        },
        {
          id: 'arrays-two-pointers',
          title: { en: 'Arrays: two pointers and sliding window', hi: 'Arrays: two pointers aur sliding window' },
          blocks: [
            { en: `Python lists are **dynamic arrays**: reading or changing \`a[i]\` is O(1), \`append\` is O(1) on average, but inserting or deleting at the front is O(n) because everything shifts.

Two patterns solve a huge number of array questions in O(n):

- **Two pointers**: one index at each end of a sorted list, moving towards each other.
- **Sliding window**: a range \`[left, right]\` that grows on the right and shrinks on the left, keeping a running total or a set.`,
              hi: `Python lists **dynamic arrays** hain: \`a[i]\` padhna ya badalna O(1), \`append\` average O(1), lekin aage insert ya delete O(n), kyunki sab khisakta hai.

Do patterns bahut saare array sawaal O(n) mein solve karte hain:

- **Two pointers**: sorted list ke dono siron par ek-ek index, jo ek-doosre ki taraf badhte hain.
- **Sliding window**: ek range \`[left, right]\` jo right se badhti aur left se ghatti hai, saath mein running total ya set rakhti hai.` },
            { code: c`def pair_with_sum(sorted_nums, target):          # two pointers, O(n)
    i, j = 0, len(sorted_nums) - 1
    while i < j:
        s = sorted_nums[i] + sorted_nums[j]
        if s == target:
            return sorted_nums[i], sorted_nums[j]
        if s < target:
            i += 1
        else:
            j -= 1
    return None

def best_k_days(sales, k):                         # fixed sliding window, O(n)
    window = sum(sales[:k])
    best = window
    for right in range(k, len(sales)):
        window += sales[right] - sales[right - k]
        best = max(best, window)
    return best

print(pair_with_sum([1, 3, 4, 6, 8, 11], 10))
print(best_k_days([5, 1, 3, 9, 2, 8, 7], 3))` },
            {
              exercise: {
                task: { en: 'Classic interview question: return the length of the **longest substring without repeating characters**. `longest_unique("abcabcbb")` is `3` ("abc").', hi: 'Classic interview sawaal: **bina repeat hue characters wali sabse lambi substring** ki length return karo. `longest_unique("abcabcbb")` `3` hai ("abc").' },
                starter: 'def longest_unique(s):\n    \n',
                test: 'assert longest_unique("abcabcbb") == 3\nassert longest_unique("bbbbb") == 1\nassert longest_unique("pwwkew") == 3\nassert longest_unique("") == 0\nassert longest_unique("dvdf") == 3',
                hint: { en: 'Keep `last_seen = {}` and a `left` edge. When a character repeats inside the window, move `left` to just after its last position.', hi: '`last_seen = {}` aur ek `left` kinara rakho. Window ke andar character repeat ho to `left` ko uski pichhli position ke theek baad le jao.' },
                solution: 'def longest_unique(s):\n    last_seen = {}\n    left = best = 0\n    for right, ch in enumerate(s):\n        if ch in last_seen and last_seen[ch] >= left:\n            left = last_seen[ch] + 1\n        last_seen[ch] = right\n        best = max(best, right - left + 1)\n    return best',
              },
            },
          ],
        },
        {
          id: 'hashing',
          title: { en: 'Hash maps and sets', hi: 'Hash maps aur sets' },
          blocks: [
            { en: `A **hash table** stores items in buckets chosen by a hash of the key, so finding, adding and removing take **O(1)** on average. In Python, \`dict\` and \`set\` are hash tables. Keys must be **hashable** (immutable): strings, numbers and tuples work; lists don't.

Pattern: when a question says "find a pair", "count", "seen before" or "group by", reach for a dict or set.`,
              hi: `**Hash table** items ko key ke hash se chune gaye buckets mein rakhti hai, isliye dhoondhna, jodna aur hatana average **O(1)** hota hai. Python mein \`dict\` aur \`set\` hash tables hain. Keys **hashable** (immutable) honi chahiye: strings, numbers, tuples chalte hain; lists nahi.

Pattern: sawaal mein "pair dhoondho", "gino", "pehle dekha" ya "group karo" ho, to dict ya set uthao.` },
            { code: c`from collections import defaultdict

def group_anagrams(words):          # O(n · k log k)
    groups = defaultdict(list)
    for w in words:
        groups["".join(sorted(w))].append(w)
    return list(groups.values())

print(group_anagrams(["listen", "silent", "enlist", "google", "gogole", "cat"]))

def is_anagram(a, b):
    from collections import Counter
    return Counter(a) == Counter(b)

print(is_anagram("night", "thing"), is_anagram("rat", "car"))` },
            {
              exercise: {
                task: { en: 'The most famous interview problem, **Two Sum**: return the indices `[i, j]` (i < j) of the two numbers in `nums` that add up to `target`, in O(n).', hi: 'Sabse famous interview problem, **Two Sum**: `nums` ke un do numbers ke indices `[i, j]` (i < j) return karo jinka jod `target` ho, O(n) mein.' },
                starter: 'def two_sum(nums, target):\n    \n',
                test: 'assert two_sum([2, 7, 11, 15], 9) == [0, 1]\nassert two_sum([3, 2, 4], 6) == [1, 2]\nassert two_sum([3, 3], 6) == [0, 1]',
                hint: { en: 'Walk the list once. For each `x`, check whether `target - x` is already in a dict of `{value: index}`.', hi: 'List par ek baar chalo. Har `x` ke liye dekho `target - x` pehle se `{value: index}` dict mein hai ya nahi.' },
                solution: 'def two_sum(nums, target):\n    where = {}\n    for i, x in enumerate(nums):\n        if target - x in where:\n            return [where[target - x], i]\n        where[x] = i\n    return None',
              },
            },
          ],
        },
      ],
    },
    {
      title: { en: 'Linear data structures', hi: 'Linear data structures' },
      lessons: [
        {
          id: 'stacks',
          title: { en: 'Stacks', hi: 'Stacks' },
          blocks: [
            { en: `A **stack** is last-in, first-out (LIFO), like a pile of plates: you add (\`push\`) and remove (\`pop\`) only at the top. A Python list works as a stack: \`append\` and \`pop()\` are both O(1).

Stacks power the browser's Back button, undo, function calls and expression parsing.`,
              hi: `**Stack** last-in, first-out (LIFO) hai, jaise plates ka dher: sirf upar se jodte (\`push\`) aur hatate (\`pop\`) hain. Python list stack ki tarah chalti hai: \`append\` aur \`pop()\` dono O(1).

Browser ka Back button, undo, function calls aur expressions ki parsing stack se hi chalti hai.` },
            { code: c`class Stack:
    def __init__(self):
        self._items = []
    def push(self, item):
        self._items.append(item)
    def pop(self):
        if not self._items:
            raise IndexError("pop from an empty stack")
        return self._items.pop()
    def peek(self):
        return self._items[-1]
    def __len__(self):
        return len(self._items)

history = Stack()
for page in ["home", "courses", "python", "lesson-3"]:
    history.push(page)
print("Back to:", history.pop(), "->", history.peek())

def reverse_words(sentence):
    s = Stack()
    for w in sentence.split():
        s.push(w)
    return " ".join(s.pop() for _ in range(len(s)))
print(reverse_words("code seekho se seekho"))` },
            {
              exercise: {
                task: { en: 'Write `balanced(s)` that returns `True` if every bracket `()`, `[]`, `{}` in `s` is closed in the right order.', hi: '`balanced(s)` likho jo `True` de agar `s` ka har bracket `()`, `[]`, `{}` sahi order mein band ho.' },
                starter: 'def balanced(s):\n    \n',
                test: 'assert balanced("{[()()]}")\nassert balanced("print(len([1, 2]))")\nassert not balanced("(]")\nassert not balanced("((")\nassert not balanced("())")\nassert balanced("")',
                hint: { en: 'Push opening brackets. On a closing one, the stack must not be empty and its top must be the matching opener.', hi: 'Khulne wale brackets push karo. Band hone wala aaye to stack khaali na ho aur upar wala matching khulne wala bracket ho.' },
                solution: 'def balanced(s):\n    pairs = {")": "(", "]": "[", "}": "{"}\n    stack = []\n    for ch in s:\n        if ch in "([{":\n            stack.append(ch)\n        elif ch in pairs:\n            if not stack or stack.pop() != pairs[ch]:\n                return False\n    return not stack',
              },
            },
          ],
        },
        {
          id: 'queues',
          title: { en: 'Queues and deques', hi: 'Queues aur deques' },
          blocks: [
            { en: `A **queue** is first-in, first-out (FIFO), like a ticket counter line. Don't use \`list.pop(0)\`: it is O(n). Use \`collections.deque\`, where adding and removing at **either** end is O(1).

Queues schedule tasks, buffer data and drive breadth-first search (BFS) in graphs.`,
              hi: `**Queue** first-in, first-out (FIFO) hai, jaise ticket counter ki line. \`list.pop(0)\` mat use karo: wo O(n) hai. \`collections.deque\` use karo, jisme **kisi bhi** end par jodna-hatana O(1) hai.

Queues tasks schedule karti hain, data buffer karti hain aur graphs mein breadth-first search (BFS) chalati hain.` },
            { code: c`from collections import deque

counter = deque()
for person in ["Asha", "Ravi", "Meena"]:
    counter.append(person)             # join the back
print("Serving", counter.popleft())    # leave from the front
counter.append("Kiran")
print(list(counter))

recent = deque(maxlen=3)               # keeps only the last 3 items
for song in ["s1", "s2", "s3", "s4", "s5"]:
    recent.append(song)
print("Recently played:", list(recent))

def hot_potato(names, passes):         # who is left at the end?
    q = deque(names)
    while len(q) > 1:
        q.rotate(-passes)
        print("out:", q.popleft())
    return q[0]
print("Winner:", hot_potato(["A", "B", "C", "D", "E"], 2))` },
            {
              exercise: {
                task: { en: 'Write `moving_average(stream, k)` that returns a list with the average of the last `k` numbers after each number arrives (fewer than k at the start). Use a deque.', hi: '`moving_average(stream, k)` likho jo har number aane ke baad pichhle `k` numbers ka average list mein de (shuru mein k se kam). Deque use karo.' },
                starter: 'from collections import deque\n\ndef moving_average(stream, k):\n    \n',
                test: 'assert moving_average([10, 20, 30, 40], 2) == [10.0, 15.0, 25.0, 35.0]\nassert moving_average([5], 3) == [5.0]',
                solution: 'from collections import deque\n\ndef moving_average(stream, k):\n    window, total, out = deque(), 0, []\n    for x in stream:\n        window.append(x)\n        total += x\n        if len(window) > k:\n            total -= window.popleft()\n        out.append(total / len(window))\n    return out',
              },
            },
          ],
        },
        {
          id: 'linked-lists',
          title: { en: 'Linked lists', hi: 'Linked lists' },
          blocks: [
            { en: `A **linked list** is a chain of nodes; each node holds a value and a link to the next node. Adding or removing at the front is O(1) and needs no shifting, but reaching the i-th item is O(n) because you must walk the chain.

Linked lists are an interview staple: reversing, finding the middle, detecting a cycle, merging two sorted lists.`,
              hi: `**Linked list** nodes ki chain hai; har node mein ek value aur agle node ka link hota hai. Aage jodna ya hatana O(1) hai aur kuch khisakana nahi padta, lekin i-th item tak pahunchna O(n), kyunki chain par chalna padta hai.

Linked lists interviews mein hamesha aati hain: reverse karna, beech wala node, cycle pakadna, do sorted lists jodna.` },
            { code: c`class Node:
    def __init__(self, value, next=None):
        self.value = value
        self.next = next

def build(values):
    head = None
    for v in reversed(values):
        head = Node(v, head)
    return head

def to_list(head):
    out = []
    while head:
        out.append(head.value)
        head = head.next
    return out

def middle(head):                     # slow/fast pointers
    slow = fast = head
    while fast and fast.next:
        slow, fast = slow.next, fast.next.next
    return slow.value

def has_cycle(head):                  # Floyd's tortoise and hare
    slow = fast = head
    while fast and fast.next:
        slow, fast = slow.next, fast.next.next
        if slow is fast:
            return True
    return False

lst = build([1, 2, 3, 4, 5])
print(to_list(lst), "middle:", middle(lst), "cycle:", has_cycle(lst))
lst.next.next.next.next.next = lst.next      # make 5 point back to 2
print("cycle now:", has_cycle(lst))` },
            {
              exercise: {
                task: { en: 'Write `reverse(head)` that reverses a linked list **in place** and returns the new head. (`Node`, `build` and `to_list` are already defined for you.)', hi: '`reverse(head)` likho jo linked list ko **wahin** ulta kare aur naya head return kare. (`Node`, `build` aur `to_list` pehle se bane hain.)' },
                starter: 'class Node:\n    def __init__(self, value, next=None):\n        self.value, self.next = value, next\n\ndef build(values):\n    head = None\n    for v in reversed(values):\n        head = Node(v, head)\n    return head\n\ndef to_list(head):\n    out = []\n    while head:\n        out.append(head.value)\n        head = head.next\n    return out\n\ndef reverse(head):\n    \n',
                test: 'assert to_list(reverse(build([1, 2, 3, 4]))) == [4, 3, 2, 1]\nassert to_list(reverse(build([7]))) == [7]\nassert reverse(None) is None',
                hint: { en: 'Keep `prev = None`. For each node: remember `nxt = node.next`, point `node.next = prev`, then move `prev = node`, `node = nxt`.', hi: '`prev = None` rakho. Har node par: `nxt = node.next` yaad rakho, `node.next = prev` karo, phir `prev = node`, `node = nxt`.' },
                solution: 'class Node:\n    def __init__(self, value, next=None):\n        self.value, self.next = value, next\n\ndef build(values):\n    head = None\n    for v in reversed(values):\n        head = Node(v, head)\n    return head\n\ndef to_list(head):\n    out = []\n    while head:\n        out.append(head.value)\n        head = head.next\n    return out\n\ndef reverse(head):\n    prev = None\n    while head:\n        nxt = head.next\n        head.next = prev\n        prev, head = head, nxt\n    return prev',
              },
            },
          ],
        },
      ],
    },
    {
      title: { en: 'Searching and sorting', hi: 'Searching aur sorting' },
      lessons: [
        {
          id: 'binary-search',
          title: { en: 'Binary search', hi: 'Binary search' },
          blocks: [
            { en: `In a **sorted** list, binary search looks at the middle item and throws away the half that can't contain the answer. Each step halves the work, so 1 million items take about 20 steps: **O(log n)**.

The \`bisect\` module does this for you. Binary search also works on answers ("what is the smallest speed that finishes in time?") whenever a yes/no test flips only once.`,
              hi: `**Sorted** list mein binary search beech wala item dekhta hai aur wo aadha hissa phenk deta hai jisme jawab ho hi nahi sakta. Har kadam kaam aadha karta hai, isliye 10 lakh items mein lagbhag 20 kadam: **O(log n)**.

\`bisect\` module ye aapke liye karta hai. Binary search jawab dhoondhne mein bhi kaam aata hai ("kam se kam kitni speed chahiye?"), jab bhi haan/na wala test sirf ek baar palatta ho.` },
            { code: c`def binary_search(nums, target):
    lo, hi = 0, len(nums) - 1
    steps = 0
    while lo <= hi:
        steps += 1
        mid = (lo + hi) // 2
        if nums[mid] == target:
            return mid, steps
        if nums[mid] < target:
            lo = mid + 1
        else:
            hi = mid - 1
    return -1, steps

data = list(range(0, 2_000_000, 2))
print(binary_search(data, 1_337_000))
print(binary_search(data, 7))

import bisect
marks = [35, 48, 52, 67, 71, 88, 93]
print(bisect.bisect_left(marks, 60))        # where 60 would go
bisect.insort(marks, 60)
print(marks)` },
            {
              exercise: {
                task: { en: 'Write `first_at_least(nums, x)` that returns the index of the **first** item `>= x` in the sorted list `nums`, or `len(nums)` if there is none. Use binary search (don’t use `bisect`).', hi: '`first_at_least(nums, x)` likho jo sorted `nums` mein **pehle** `>= x` item ka index de, na ho to `len(nums)`. Binary search use karo (`bisect` nahi).' },
                starter: 'def first_at_least(nums, x):\n    \n',
                test: 'import bisect, random\nassert first_at_least([1, 3, 3, 5, 8], 3) == 1\nassert first_at_least([1, 3, 3, 5, 8], 9) == 5\nassert first_at_least([], 4) == 0\nrandom.seed(1)\nfor _ in range(200):\n    a = sorted(random.randint(0, 50) for _ in range(random.randint(0, 20)))\n    x = random.randint(-5, 55)\n    assert first_at_least(a, x) == bisect.bisect_left(a, x), (a, x)',
                solution: 'def first_at_least(nums, x):\n    lo, hi = 0, len(nums)\n    while lo < hi:\n        mid = (lo + hi) // 2\n        if nums[mid] < x:\n            lo = mid + 1\n        else:\n            hi = mid\n    return lo',
              },
            },
          ],
        },
        {
          id: 'sorting',
          title: { en: 'Sorting algorithms', hi: 'Sorting algorithms' },
          blocks: [
            { en: `| Algorithm | Time | Notes |
|---|---|---|
| Bubble, insertion, selection | O(n²) | simple; insertion sort is fast on nearly-sorted data |
| **Merge sort** | O(n log n) always | split, sort halves, merge; stable; needs O(n) extra space |
| **Quick sort** | O(n log n) average, O(n²) worst | pick a pivot, partition; fast in practice |
| Python's \`sorted\` | O(n log n) | Timsort: a merge/insertion hybrid, stable |

In real code, use \`sorted()\` or \`.sort()\` with \`key=\`. In interviews, you may be asked to write merge sort or quick sort and explain why they're O(n log n).`,
              hi: `| Algorithm | Time | Notes |
|---|---|---|
| Bubble, insertion, selection | O(n²) | saade; insertion sort lagbhag sorted data par tez |
| **Merge sort** | hamesha O(n log n) | baanto, aadhe sort karo, jodo; stable; O(n) extra jagah |
| **Quick sort** | average O(n log n), worst O(n²) | pivot chuno, partition; practice mein tez |
| Python ka \`sorted\` | O(n log n) | Timsort: merge/insertion ka mix, stable |

Asli code mein \`sorted()\` ya \`.sort()\` \`key=\` ke saath use karo. Interviews mein merge sort ya quick sort likhne aur O(n log n) samjhaane ko kaha ja sakta hai.` },
            { code: c`def insertion_sort(a):
    a = a[:]
    for i in range(1, len(a)):
        key, j = a[i], i - 1
        while j >= 0 and a[j] > key:
            a[j + 1] = a[j]
            j -= 1
        a[j + 1] = key
    return a

def quick_sort(a):
    if len(a) <= 1:
        return a
    pivot = a[len(a) // 2]
    return (quick_sort([x for x in a if x < pivot])
            + [x for x in a if x == pivot]
            + quick_sort([x for x in a if x > pivot]))

data = [29, 10, 14, 37, 13, 5, 88, 13]
print(insertion_sort(data))
print(quick_sort(data))

students = [("Asha", 91), ("Ravi", 58), ("Meena", 91), ("Kiran", 76)]
print(sorted(students, key=lambda s: (-s[1], s[0])))   # marks high→low, then name` },
            {
              exercise: {
                task: { en: 'Write `merge_sort(a)` that returns a new sorted list using merge sort (don’t use `sorted` or `.sort`).', hi: '`merge_sort(a)` likho jo merge sort se nayi sorted list return kare (`sorted` ya `.sort` mat use karo).' },
                starter: 'def merge_sort(a):\n    \n',
                test: 'import random\nassert merge_sort([5, 2, 9, 1, 5, 6]) == [1, 2, 5, 5, 6, 9]\nassert merge_sort([]) == []\nrandom.seed(3)\nfor _ in range(50):\n    a = [random.randint(-100, 100) for _ in range(random.randint(0, 40))]\n    assert merge_sort(a) == sorted(a)',
                hint: { en: 'Base case: length 0 or 1. Otherwise sort `a[:mid]` and `a[mid:]` recursively, then merge with two indexes.', hi: 'Base case: length 0 ya 1. Warna `a[:mid]` aur `a[mid:]` ko recursive sort karo, phir do indexes se jodo.' },
                solution: 'def merge_sort(a):\n    if len(a) <= 1:\n        return a[:]\n    mid = len(a) // 2\n    left, right = merge_sort(a[:mid]), merge_sort(a[mid:])\n    out, i, j = [], 0, 0\n    while i < len(left) and j < len(right):\n        if left[i] <= right[j]:\n            out.append(left[i]); i += 1\n        else:\n            out.append(right[j]); j += 1\n    return out + left[i:] + right[j:]',
              },
            },
          ],
        },
      ],
    },
    {
      title: { en: 'Trees, heaps and graphs', hi: 'Trees, heaps aur graphs' },
      lessons: [
        {
          id: 'trees',
          title: { en: 'Binary trees and binary search trees', hi: 'Binary trees aur binary search trees' },
          blocks: [
            { en: `A **tree** is made of nodes with children. In a **binary tree** each node has at most a left and a right child. Visiting every node is called **traversal**:

- **Pre-order**: node, left, right
- **In-order**: left, node, right (gives a BST's values in sorted order)
- **Post-order**: left, right, node
- **Level-order**: row by row, using a queue

In a **binary search tree (BST)**, everything in the left subtree is smaller and everything in the right is bigger, so search, insert and delete take O(height): O(log n) when balanced.`,
              hi: `**Tree** nodes se banta hai jinke children hote hain. **Binary tree** mein har node ke zyada se zyada ek left aur ek right child hota hai. Har node ko visit karna **traversal** kehlata hai:

- **Pre-order**: node, left, right
- **In-order**: left, node, right (BST ki values sorted order mein deta hai)
- **Post-order**: left, right, node
- **Level-order**: row by row, queue se

**Binary search tree (BST)** mein left subtree ka sab kuch chhota aur right ka sab bada hota hai, isliye search, insert aur delete O(height) lete hain: balanced ho to O(log n).` },
            { code: c`from collections import deque

class TreeNode:
    def __init__(self, val):
        self.val, self.left, self.right = val, None, None

def insert(root, val):                       # BST insert
    if root is None:
        return TreeNode(val)
    if val < root.val:
        root.left = insert(root.left, val)
    else:
        root.right = insert(root.right, val)
    return root

def inorder(node):
    return inorder(node.left) + [node.val] + inorder(node.right) if node else []

def levels(root):
    out, q = [], deque([root])
    while q:
        row = []
        for _ in range(len(q)):
            n = q.popleft()
            row.append(n.val)
            q.extend(c for c in (n.left, n.right) if c)
        out.append(row)
    return out

def contains(root, val):
    while root and root.val != val:
        root = root.left if val < root.val else root.right
    return root is not None

root = None
for v in [50, 30, 70, 20, 40, 60, 80, 35]:
    root = insert(root, v)
print("in-order:", inorder(root))
print("levels:", levels(root))
print(contains(root, 35), contains(root, 65))` },
            {
              exercise: {
                task: { en: 'Write `height(node)` that returns the number of nodes on the longest path from `node` down to a leaf (an empty tree has height 0). `TreeNode` is defined for you.', hi: '`height(node)` likho jo `node` se kisi leaf tak ke sabse lambe raaste mein nodes ki ginti de (khaali tree ki height 0). `TreeNode` pehle se bana hai.' },
                starter: 'class TreeNode:\n    def __init__(self, val, left=None, right=None):\n        self.val, self.left, self.right = val, left, right\n\ndef height(node):\n    \n',
                test: 'T = TreeNode\nassert height(None) == 0\nassert height(T(1)) == 1\nassert height(T(1, T(2, T(4), T(5, T(7))), T(3))) == 4',
                solution: 'class TreeNode:\n    def __init__(self, val, left=None, right=None):\n        self.val, self.left, self.right = val, left, right\n\ndef height(node):\n    if node is None:\n        return 0\n    return 1 + max(height(node.left), height(node.right))',
              },
            },
          ],
        },
        {
          id: 'heaps',
          title: { en: 'Heaps and priority queues', hi: 'Heaps aur priority queues' },
          blocks: [
            { en: `A **heap** keeps the smallest item at the front so you can take it in O(1) and add or remove in O(log n). Python's \`heapq\` turns a plain list into a **min-heap**. For a max-heap, store negative numbers.

Use a heap for "top k", "k-th largest", merging sorted lists, scheduling by priority and Dijkstra's shortest path.`,
              hi: `**Heap** sabse chhota item aage rakhta hai, taaki use O(1) mein le sako aur jodna-hatana O(log n) mein ho. Python ka \`heapq\` saadi list ko **min-heap** bana deta hai. Max-heap ke liye minus numbers rakho.

Heap "top k", "k-th largest", sorted lists jodna, priority se scheduling aur Dijkstra ke shortest path ke liye use hota hai.` },
            { code: c`import heapq

tasks = []
heapq.heappush(tasks, (2, "reply to email"))
heapq.heappush(tasks, (1, "fix server"))
heapq.heappush(tasks, (3, "plan party"))
while tasks:
    priority, task = heapq.heappop(tasks)
    print(priority, task)

scores = [56, 91, 73, 88, 64, 99, 45]
print(heapq.nlargest(3, scores), heapq.nsmallest(2, scores))

print(list(heapq.merge([1, 4, 9], [2, 3, 10], [5])))` },
            {
              exercise: {
                task: { en: 'Write `kth_largest(nums, k)` in O(n log k): keep a min-heap of size `k` while scanning `nums`; its top is the answer.', hi: '`kth_largest(nums, k)` O(n log k) mein likho: `nums` padhte hue `k` size ka min-heap rakho; uska top hi jawab hai.' },
                starter: 'import heapq\n\ndef kth_largest(nums, k):\n    \n',
                test: 'assert kth_largest([3, 2, 1, 5, 6, 4], 2) == 5\nassert kth_largest([3, 2, 3, 1, 2, 4, 5, 5, 6], 4) == 4\nassert kth_largest([7], 1) == 7',
                solution: 'import heapq\n\ndef kth_largest(nums, k):\n    heap = []\n    for x in nums:\n        heapq.heappush(heap, x)\n        if len(heap) > k:\n            heapq.heappop(heap)\n    return heap[0]',
              },
            },
          ],
        },
        {
          id: 'graphs',
          title: { en: 'Graphs: BFS, DFS and shortest paths', hi: 'Graphs: BFS, DFS aur shortest paths' },
          blocks: [
            { en: `A **graph** is a set of nodes connected by edges: cities and roads, people and friendships, web pages and links. Store it as an **adjacency list**: a dict from each node to its neighbours.

- **BFS** (breadth-first, with a queue) explores level by level and finds the shortest path when every edge counts as 1.
- **DFS** (depth-first, with recursion or a stack) goes deep first; good for connected parts, cycles and paths.
- **Dijkstra** (with a heap) finds shortest paths when edges have different weights (distances).`,
              hi: `**Graph** edges se jude nodes ka set hai: shahar aur sadkein, log aur dostiyan, web pages aur links. Ise **adjacency list** ki tarah rakho: har node se uske padosiyon tak ka dict.

- **BFS** (breadth-first, queue se) level by level chalta hai aur jab har edge 1 gina jaaye to shortest path deta hai.
- **DFS** (depth-first, recursion ya stack se) pehle gehraai mein jaata hai; jude hisse, cycles aur paths ke liye accha.
- **Dijkstra** (heap se) shortest path dhoondhta hai jab edges ke weights (doori) alag-alag ho.` },
            { code: c`from collections import deque
import heapq

metro = {
    "Rajiv Chowk": ["Kashmere Gate", "Central Secretariat", "Mandi House"],
    "Kashmere Gate": ["Rajiv Chowk", "Civil Lines"],
    "Central Secretariat": ["Rajiv Chowk", "Hauz Khas"],
    "Mandi House": ["Rajiv Chowk", "Noida Sector 18"],
    "Civil Lines": ["Kashmere Gate"],
    "Hauz Khas": ["Central Secretariat"],
    "Noida Sector 18": ["Mandi House"],
}

def bfs_path(graph, start, goal):
    prev, q = {start: None}, deque([start])
    while q:
        node = q.popleft()
        if node == goal:
            path = []
            while node:
                path.append(node)
                node = prev[node]
            return path[::-1]
        for nb in graph[node]:
            if nb not in prev:
                prev[nb] = node
                q.append(nb)
    return None

print(" -> ".join(bfs_path(metro, "Civil Lines", "Hauz Khas")))

roads = {"Lucknow": {"Kanpur": 90, "Prayagraj": 205},
         "Kanpur": {"Prayagraj": 195, "Agra": 290},
         "Prayagraj": {"Varanasi": 120},
         "Agra": {"Varanasi": 610}, "Varanasi": {}}

def dijkstra(graph, start):
    dist, heap = {start: 0}, [(0, start)]
    while heap:
        d, node = heapq.heappop(heap)
        if d > dist[node]:
            continue
        for nb, w in graph[node].items():
            if d + w < dist.get(nb, float("inf")):
                dist[nb] = d + w
                heapq.heappush(heap, (d + w, nb))
    return dist

print(dijkstra(roads, "Lucknow"))` },
            {
              exercise: {
                task: { en: 'Write `count_groups(graph)` that returns how many **separate connected groups** the undirected graph has (friend circles). Use DFS or BFS.', hi: '`count_groups(graph)` likho jo undirected graph ke **alag-alag jude groups** ki ginti de (friend circles). DFS ya BFS use karo.' },
                starter: 'def count_groups(graph):\n    \n',
                test: 'g = {"a": ["b"], "b": ["a", "c"], "c": ["b"], "d": ["e"], "e": ["d"], "f": []}\nassert count_groups(g) == 3\nassert count_groups({}) == 0\nassert count_groups({"x": []}) == 1',
                hint: { en: 'Keep a `seen` set. For each node not yet seen, add 1 to the count and visit everything reachable from it.', hi: '`seen` set rakho. Har unseen node par count mein 1 jodo aur usse pahunchne layak sab visit karo.' },
                solution: 'def count_groups(graph):\n    seen, groups = set(), 0\n    for start in graph:\n        if start in seen:\n            continue\n        groups += 1\n        stack = [start]\n        seen.add(start)\n        while stack:\n            node = stack.pop()\n            for nb in graph[node]:\n                if nb not in seen:\n                    seen.add(nb)\n                    stack.append(nb)\n    return groups',
              },
            },
          ],
        },
      ],
    },
    {
      title: { en: 'Problem-solving techniques', hi: 'Problem solve karne ki techniques' },
      lessons: [
        {
          id: 'backtracking',
          title: { en: 'Recursion and backtracking', hi: 'Recursion aur backtracking' },
          blocks: [
            { en: `**Backtracking** builds an answer step by step and **undoes** the last step when it leads nowhere. It generates subsets, permutations and combinations, and solves puzzles like N-Queens and Sudoku.

The shape is always the same: choose, explore (recurse), un-choose.`,
              hi: `**Backtracking** jawab ko kadam-kadam banata hai, aur jab raasta band ho to pichhla kadam **wapas** leta hai. Isse subsets, permutations, combinations bante hain, aur N-Queens va Sudoku jaise puzzles solve hote hain.

Dhaancha hamesha ek jaisa: chuno, aage dekho (recurse), chunaav wapas lo.` },
            { code: c`def permutations(items):
    out, path, used = [], [], [False] * len(items)
    def go():
        if len(path) == len(items):
            out.append(path[:])
            return
        for i, x in enumerate(items):
            if not used[i]:
                used[i] = True; path.append(x)      # choose
                go()                                 # explore
                path.pop(); used[i] = False          # un-choose
    go()
    return out

print(permutations(["A", "B", "C"]))

def n_queens(n):
    cols, diag1, diag2, count = set(), set(), set(), 0
    def place(r):
        nonlocal count
        if r == n:
            count += 1
            return
        for c in range(n):
            if c in cols or r - c in diag1 or r + c in diag2:
                continue
            cols.add(c); diag1.add(r - c); diag2.add(r + c)
            place(r + 1)
            cols.remove(c); diag1.remove(r - c); diag2.remove(r + c)
    place(0)
    return count

print("ways to place 8 queens:", n_queens(8))` },
            {
              exercise: {
                task: { en: 'Write `subsets(nums)` that returns **all subsets** of `nums` (any order of subsets, items inside each subset in their original order). `subsets([1, 2])` contains `[]`, `[1]`, `[2]`, `[1, 2]`.', hi: '`subsets(nums)` likho jo `nums` ke **saare subsets** de (subsets kisi bhi order mein, har subset ke andar items original order mein). `subsets([1, 2])` mein `[]`, `[1]`, `[2]`, `[1, 2]` hain.' },
                starter: 'def subsets(nums):\n    \n',
                test: 'r = subsets([1, 2, 3])\nassert len(r) == 8, f"3 items have 8 subsets, got {len(r)}"\nassert sorted(map(tuple, r)) == sorted([(), (1,), (2,), (3,), (1, 2), (1, 3), (2, 3), (1, 2, 3)])\nassert subsets([]) == [[]]',
                solution: 'def subsets(nums):\n    out, path = [], []\n    def go(i):\n        if i == len(nums):\n            out.append(path[:])\n            return\n        go(i + 1)\n        path.append(nums[i])\n        go(i + 1)\n        path.pop()\n    go(0)\n    return out',
              },
            },
          ],
        },
        {
          id: 'dynamic-programming',
          title: { en: 'Dynamic programming', hi: 'Dynamic programming' },
          blocks: [
            { en: `**Dynamic programming (DP)** solves a problem by combining answers to smaller **overlapping** subproblems and storing them so each is solved once.

1. Define the state: what does \`dp[i]\` mean?
2. Write the recurrence: how does \`dp[i]\` come from smaller states?
3. Set the base cases, then fill the table (bottom-up) or add a cache to the recursion (top-down).

Classics: climbing stairs, coin change, longest common subsequence (LCS), 0/1 knapsack, edit distance.`,
              hi: `**Dynamic programming (DP)** problem ko chhote **overlapping** subproblems ke jawab jod ke solve karta hai, aur unhe save karta hai taaki har ek sirf ek baar solve ho.

1. State tay karo: \`dp[i]\` ka matlab kya hai?
2. Recurrence likho: \`dp[i]\` chhote states se kaise banta hai?
3. Base cases set karo, phir table bharo (bottom-up) ya recursion mein cache lagao (top-down).

Classics: climbing stairs, coin change, longest common subsequence (LCS), 0/1 knapsack, edit distance.` },
            { code: c`def climb_ways(n):            # 1 or 2 steps at a time
    a, b = 1, 1
    for _ in range(n):
        a, b = b, a + b
    return a
print("ways to climb 10 stairs:", climb_ways(10))

def lcs(x, y):                 # longest common subsequence
    dp = [[0] * (len(y) + 1) for _ in range(len(x) + 1)]
    for i in range(1, len(x) + 1):
        for j in range(1, len(y) + 1):
            if x[i - 1] == y[j - 1]:
                dp[i][j] = dp[i - 1][j - 1] + 1
            else:
                dp[i][j] = max(dp[i - 1][j], dp[i][j - 1])
    return dp[-1][-1]
print("LCS:", lcs("ABCBDAB", "BDCABA"))

def knapsack(items, capacity):  # (weight, value) pairs, each used once
    best = [0] * (capacity + 1)
    for w, v in items:
        for cap in range(capacity, w - 1, -1):
            best[cap] = max(best[cap], best[cap - w] + v)
    return best[capacity]
print("knapsack:", knapsack([(1, 1), (3, 4), (4, 5), (5, 7)], 7))` },
            {
              exercise: {
                task: { en: '**Coin change**: write `min_coins(coins, amount)` that returns the fewest coins that add up to `amount`, or `-1` if it can’t be done. `min_coins([1, 2, 5], 11)` is `3` (5 + 5 + 1).', hi: '**Coin change**: `min_coins(coins, amount)` likho jo `amount` banane ke liye kam se kam coins de, na ban sake to `-1`. `min_coins([1, 2, 5], 11)` `3` hai (5 + 5 + 1).' },
                starter: 'def min_coins(coins, amount):\n    \n',
                test: 'assert min_coins([1, 2, 5], 11) == 3\nassert min_coins([2], 3) == -1\nassert min_coins([1], 0) == 0\nassert min_coins([1, 3, 4], 6) == 2, "Greedy fails here: 3 + 3 beats 4 + 1 + 1"',
                hint: { en: '`dp[a]` = fewest coins for amount `a`. Start with `dp[0] = 0` and infinity elsewhere; `dp[a] = min(dp[a - c] + 1)` over coins `c <= a`.', hi: '`dp[a]` = amount `a` ke liye sabse kam coins. `dp[0] = 0` aur baaki infinity se shuru karo; coins `c <= a` par `dp[a] = min(dp[a - c] + 1)`.' },
                solution: 'def min_coins(coins, amount):\n    inf = float("inf")\n    dp = [0] + [inf] * amount\n    for a in range(1, amount + 1):\n        for c in coins:\n            if c <= a and dp[a - c] + 1 < dp[a]:\n                dp[a] = dp[a - c] + 1\n    return dp[amount] if dp[amount] != inf else -1',
              },
            },
          ],
        },
        {
          id: 'tries-text',
          title: { en: 'Tries and text processing', hi: 'Tries aur text processing' },
          blocks: [
            { en: `A **trie** (prefix tree) stores words letter by letter, so words that start the same share a path. Checking a word or a prefix takes O(length of the word), whatever the number of words. Phone keyboards use tries for suggestions and autocomplete.

Text problems also use the tools you already know: hash maps for counting, two pointers for palindromes, and DP for edit distance.`,
              hi: `**Trie** (prefix tree) words ko letter-letter rakhta hai, isliye ek jaise shuru hone wale words ek raasta share karte hain. Word ya prefix check karna O(word ki length) leta hai, words kitne bhi hon. Phone keyboards suggestions aur autocomplete ke liye tries use karte hain.

Text problems mein wahi tools kaam aate hain jo aap jaante ho: ginne ke liye hash maps, palindrome ke liye two pointers, aur edit distance ke liye DP.` },
            { code: c`class Trie:
    def __init__(self):
        self.root = {}
    def insert(self, word):
        node = self.root
        for ch in word:
            node = node.setdefault(ch, {})
        node["$"] = True                  # marks the end of a word
    def suggest(self, prefix):
        node = self.root
        for ch in prefix:
            if ch not in node:
                return []
            node = node[ch]
        out = []
        def walk(n, sofar):
            for ch, child in n.items():
                if ch == "$":
                    out.append(sofar)
                else:
                    walk(child, sofar + ch)
        walk(node, prefix)
        return sorted(out)

t = Trie()
for w in ["python", "pyodide", "pytorch", "pandas", "pune", "patna"]:
    t.insert(w)
print(t.suggest("py"), t.suggest("pa"), t.suggest("java"))

def edit_distance(a, b):
    prev = list(range(len(b) + 1))
    for i, ca in enumerate(a, 1):
        cur = [i]
        for j, cb in enumerate(b, 1):
            cur.append(min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (ca != cb)))
        prev = cur
    return prev[-1]
print("edits from 'kitten' to 'sitting':", edit_distance("kitten", "sitting"))` },
            {
              exercise: {
                task: { en: 'Add a method `starts_with(prefix)` to `Trie` that returns `True` if any stored word begins with `prefix`.', hi: '`Trie` mein method `starts_with(prefix)` jodo jo `True` de agar koi stored word `prefix` se shuru hota ho.' },
                starter: 'class Trie:\n    def __init__(self):\n        self.root = {}\n\n    def insert(self, word):\n        node = self.root\n        for ch in word:\n            node = node.setdefault(ch, {})\n        node["$"] = True\n\n    def starts_with(self, prefix):\n        \n',
                test: 't = Trie()\nfor w in ["apple", "app", "bat"]:\n    t.insert(w)\nassert t.starts_with("ap") and t.starts_with("bat") and t.starts_with("")\nassert not t.starts_with("bad") and not t.starts_with("apples")',
                solution: 'class Trie:\n    def __init__(self):\n        self.root = {}\n\n    def insert(self, word):\n        node = self.root\n        for ch in word:\n            node = node.setdefault(ch, {})\n        node["$"] = True\n\n    def starts_with(self, prefix):\n        node = self.root\n        for ch in prefix:\n            if ch not in node:\n                return False\n            node = node[ch]\n        return True',
              },
            },
          ],
        },
      ],
    },
  ],
};
