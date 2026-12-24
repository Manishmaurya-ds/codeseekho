// DSA › Contest and interview sets › The final test. Original problems for CodeSeekho.
import { c, p, h, tip, warn, quiz, mcq, out, fn, cls, prog, lesson } from '../kit.js';

const TREE = c`(lambda n: (n, [(R.randint(0, i - 1), i) for i in range(1, n)]))`;

export default lesson('dsa-final', 'The final test: 45 problems from zero to master', 'Final test: zero se master tak 45 problems',
  p(`You began with "what is a list". Now comes everything together: 45 new problems in five levels, from every section of the course. No hints about the topic.

| Level | What it shows |
|---|---|
| 1 – Foundation | You can write clean Python |
| 2 – Tools | You choose the right structure |
| 3 – Algorithms | You know the classics by heart |
| 4 – Combination | You put two ideas together |
| 5 – Master | You find the idea yourself |

**How to use it.** One level per week. Write down which problems you could solve without looking. 36 of 45: you are ready for interviews and contests. Fewer: the topics you missed are your study plan, and that is just as useful.

**And then?** Keep solving two or three problems per week. Knowledge that isn't used fades; two hours a week keep it alive for years. Teach it to a friend: whoever can explain a heap to a beginner has really understood it.

Be proud. Very few people get this far.`,
    `Tumne "list kya hai" se shuru kiya tha. Ab sab saath mein: paanch levels mein 45 naye problems, course ke har section se. Topic ka koi hint nahi.

| Level | Kya dikhata hai |
|---|---|
| 1 – Buniyaad | Tum saaf Python likh sakte ho |
| 2 – Tools | Tum sahi structure chunte ho |
| 3 – Algorithms | Classics tumhe yaad hain |
| 4 – Jodna | Tum do ideas saath laate ho |
| 5 – Master | Tum idea khud dhoondhte ho |

**Kaise use karein.** Har hafte ek level. Likho kaunse problems bina dekhe hue. 45 mein se 36: interviews aur contests ke liye taiyaar. Kam: jo topics chhoote wahi tumhara study plan, aur ye bhi utna hi kaam ka.

**Phir?** Har hafte do-teen problems karte raho. Jo gyaan use na ho wo mit jaata hai; hafte ke do ghante use saalon zinda rakhte hain. Dost ko sikhao: jo beginner ko heap samjha sake, usne sach mein samjha hai.

Garv karo. Bahut kam log yahan tak pahunchte hain.`),
  quiz(
    mcq('Which list of running times is in the right order, fastest first?', 'Running times ki kaunsi list sahi kram mein hai, sabse tez pehle?', ['O(log n), O(n), O(n log n), O(n²), O(2ⁿ)', 'O(n), O(log n), O(n²), O(n log n), O(2ⁿ)', 'O(log n), O(n log n), O(n), O(n²), O(2ⁿ)', 'O(2ⁿ), O(n²), O(n log n), O(n), O(log n)'], 0, 'For large n.', 'Bade n ke liye.'),
    mcq('Searching in an unsorted list, a sorted list, a hash table: worst / average steps?', 'Unsorted list, sorted list, hash table mein search ke steps?', [['n, log n, 1 on average', 'n, log n, average 1'], ['log n, n, 1', 'log n, n, 1'], ['1, log n, n', '1, log n, n']], 0, 'Linear search, binary search, hashing.', 'Linear search, binary search, hashing.'),
    mcq('Which algorithm can handle negative edge weights?', 'Kaunsa algorithm negative edge weights sambhal sakta hai?', ['Bellman–Ford', 'Dijkstra', 'BFS', 'Prim'], 0, 'And it finds negative cycles.', 'Aur negative cycles bhi dhoondhta hai.'),
    mcq('A DP has 1000 × 1000 cells and each needs only the row before. How much memory do you need?', 'DP mein 1000 × 1000 cells, har ek ko sirf pichhli row chahiye. Kitni memory?', [['One or two rows', 'Ek ya do rows'], ['The whole table', 'Poori table'], ['None', 'Kuch nahi']], 0, 'Unless you want to rebuild the solution.', 'Jab tak solution dobara banana na ho.'),
    out('from heapq import *\nh = [5, 1, 4]\nheapify(h)\nheappush(h, 2)\nprint(heappop(h), heappop(h), len(h))', '1 2 2', 'The heap always gives the smallest.', 'Heap hamesha sabse chhota deta hai.'),
  ),

  h('Level 1: Foundation', 'Level 1: Buniyaad'),
  fn({ en: 'Return the numbers of the list that are larger than **both** neighbours (the ends have only one neighbour).', hi: 'List ke wo numbers return karo jo **dono** padosiyon se bade hon (siron ka ek hi padosi).', sig: 'hill_tops(nums)', one: true,
    sol: c`def hill_tops(nums):
    low = float("-inf")
    a = [low] + nums + [low]
    return [y for x, y, z in zip(a, a[1:], a[2:]) if x < y > z]`, gen: 'rand_list(R, R.randint(0, 9), 1, 9)', ex: ['hill_tops([3, 1, 4, 4, 2, 6]) == [3, 6]'] }),
  fn({ en: 'A text consists of words with spaces. Return a dict length → list of the **different** words of this length in the order of their first appearance.', hi: 'Text mein spaces wale words. Dict length → is length ke **alag** words, pehli baar aane ke kram mein, return karo.', sig: 'by_length(text)', one: true,
    sol: c`def by_length(text):
    out = {}
    for w in text.split():
        row = out.setdefault(len(w), [])
        if w not in row:
            row.append(w)
    return out`, gen: '" ".join(rand_str(R, R.randint(1, 3), "ab") for _ in range(R.randint(0, 9)))', ex: ['by_length("to be or not to be") == {2: ["to", "be", "or"], 3: ["not"]}'] }),
  fn({ en: 'Rotate a square table by 90° to the **left** and return it as a new table.', hi: 'Square table ko 90° **baayen** ghumao aur nayi table return karo.', sig: 'turn_left(table)', one: true,
    sol: c`def turn_left(table):
    return [list(row) for row in zip(*table)][::-1]`, ref: c`def turn_left(table):
    n = len(table)
    return [[table[j][n - 1 - i] for j in range(n)] for i in range(n)]`, gen: '(lambda n: [rand_list(R, n, 0, 9) for _ in range(n)])(R.randint(1, 5))', ex: ['turn_left([[1, 2], [3, 4]]) == [[2, 4], [1, 3]]'] }),
  fn({ en: 'Write `digits_sum_to(n, s)` recursively: how many numbers with exactly n digits (first digit not 0) have the digit sum s? (n ≤ 6)', hi: '`digits_sum_to(n, s)` recursion se likho: theek n digits (pehla 0 nahi) ke kitne numbers ka digit sum s hai? (n ≤ 6)', sig: 'digits_sum_to(n, s)', n: 25,
    sol: c`from functools import lru_cache

def digits_sum_to(n, s):
    @lru_cache(None)
    def go(places, rest):
        if rest < 0:
            return 0
        if places == 0:
            return int(rest == 0)
        return sum(go(places - 1, rest - d) for d in range(10))

    return sum(go(n - 1, s - d) for d in range(1, 10))`, ref: c`def digits_sum_to(n, s):
    return sum(sum(map(int, str(x))) == s for x in range(10 ** (n - 1), 10 ** n))`, gen: '(R.randint(1, 4), R.randint(1, 30))', ex: ['digits_sum_to(2, 3) == 3', 'digits_sum_to(1, 9) == 1'] }),
  fn({ en: 'Two sorted lists without repeats. Return the numbers that are in exactly one of them, sorted, in O(n + m) **without** sets or sorting.', hi: 'Bina repeat ki do sorted lists. Jo numbers theek ek mein hon, sorted, O(n + m) mein **bina** sets ya sorting ke return karo.', sig: 'only_in_one(a, b)', forbid: ['set', 'sorted', 'sort'],
    sol: c`def only_in_one(a, b):
    out, i, j = [], 0, 0
    while i < len(a) and j < len(b):
        if a[i] == b[j]:
            i, j = i + 1, j + 1
        elif a[i] < b[j]:
            out.append(a[i])
            i += 1
        else:
            out.append(b[j])
            j += 1
    return out + a[i:] + b[j:]`, ref: c`def only_in_one(a, b):
    c = [x for x in a if x not in b] + [x for x in b if x not in a]
    out = []
    while c:
        m = min(c)
        out.append(m)
        c.remove(m)
    return out`, gen: '(sorted(R.sample(range(20), R.randint(0, 8))), sorted(R.sample(range(20), R.randint(0, 8))))', ex: ['only_in_one([1, 3, 5], [3, 4]) == [1, 4, 5]'] }),
  prog({ en: '**School week.** Read lines `day subject` until `done`. Print for each day (in the order of the week Mon, Tue, …, Sun; only days that occur) `day: a, b, c` with the subjects in the order of input.', hi: '**School ka hafta.** `done` tak lines `day subject` padho. Har din ke liye (hafte ke kram Mon, Tue, …, Sun mein; sirf aane wale din) `day: a, b, c`, subjects input ke kram mein, print karo.',
    sol: c`plan = {}
while (line := input()) != "done":
    day, subject = line.split()
    plan.setdefault(day, []).append(subject)
for day in "Mon Tue Wed Thu Fri Sat Sun".split():
    if day in plan:
        print(f"{day}: {', '.join(plan[day])}")`, inputs: ['Wed maths\nMon art\nWed music\ndone', 'done'], gen: '"".join(f"{R.choice(["Mon", "Tue", "Wed", "Sat"])} {R.choice(["art", "maths", "music"])}\\n" for _ in range(R.randint(0, 7))) + "done"' }),
  fn({ en: 'Binary search with a story: the first `bad` version of an app ruined all later ones. `good` tells for the versions 0 … n − 1 whether they still work (True … True False … False). Return the index of the first bad one or n, with at most about log₂ n looks.', hi: 'Kahani wala binary search: app ka pehla `bad` version ne baad ke saare kharab kar diye. `good` batata hai versions 0 … n − 1 chalte hain ya nahi (True … True False … False). Pehle kharab ka index ya n return karo, lagbhag log₂ n baar dekhkar.', sig: 'first_broken(good)', one: true, forbid: ['index', 'count', 'sum'],
    sol: c`def first_broken(good):
    low, high = 0, len(good)
    while low < high:
        mid = (low + high) // 2
        if good[mid]:
            low = mid + 1
        else:
            high = mid
    return low`, ref: c`def first_broken(good):
    return sum(good)`, gen: '[True] * R.randint(0, 12) + [False] * R.randint(0, 12)', ex: ['first_broken([True, True, False]) == 2', 'first_broken([]) == 0'] }),
  fn({ en: 'Return the sum of all numbers in an arbitrarily nested list, each multiplied by its depth (the outer list has depth 1).', hi: 'Kisi bhi tarah nested list ke saare numbers ka jod, har ek apni depth se guna (bahari list ki depth 1), return karo.', sig: 'deep_weight(nested)', one: true,
    sol: c`def deep_weight(nested):
    def go(x, depth):
        if not isinstance(x, list):
            return x * (depth - 1)
        return sum(go(y, depth + 1) for y in x)

    return go(nested, 1)`, gen: '(lambda f: [f(f, 2) for _ in range(R.randint(0, 4))])(lambda f, d: R.randint(0, 9) if d == 0 or R.random() < .5 else [f(f, d - 1) for _ in range(R.randint(0, 3))])', ex: ['deep_weight([1, [2, [3]]]) == 14'] }),
  cls({ name: 'Fraction2', en: 'Write `Fraction2(a, b)` (b ≠ 0) that is always reduced with a positive denominator: `plus(c, d)` and `times(c, d)` change it by the fraction c/d and return nothing, `pair()` → (numerator, denominator), `less_than(c, d)` → bool.', hi: '`Fraction2(a, b)` (b ≠ 0) likho jo hamesha sabse chhote roop mein, positive denominator: `plus(c, d)` aur `times(c, d)` use c/d se badalte hain (return kuch nahi), `pair()` → (upar, neeche), `less_than(c, d)` → bool.',
    starter: c`class Fraction2:
    def __init__(self, a, b):
        pass

    def plus(self, c, d):
        pass

    def times(self, c, d):
        pass

    def pair(self):
        pass

    def less_than(self, c, d):
        pass
`,
    sol: c`from math import gcd

class Fraction2:
    def __init__(self, a, b):
        self._set(a, b)

    def _set(self, a, b):
        g = gcd(a, b) * (1 if b > 0 else -1)
        self._a, self._b = a // g, b // g

    def plus(self, c, d):
        self._set(self._a * d + c * self._b, self._b * d)

    def times(self, c, d):
        self._set(self._a * c, self._b * d)

    def pair(self):
        return self._a, self._b

    def less_than(self, c, d):
        if d < 0:
            c, d = -c, -d
        return self._a * d < c * self._b`,
    ops: '[[(2, -4), ("pair",), ("plus", 3, 4), ("pair",), ("times", 8, 3), ("pair",), ("less_than", 1, 1), ("less_than", -5, -6)]]', gen: '(lambda d: [(R.randint(-9, 9), d())] + [R.choice([("plus", R.randint(-9, 9), d()), ("times", R.randint(-9, 9), d()), ("pair",), ("less_than", R.randint(-9, 9), d())]) for _ in range(10)])(lambda: R.choice([-1, 1]) * R.randint(1, 9))' }),

  h('Level 2: Tools', 'Level 2: Tools'),
  fn({ en: 'Customers arrive at `arrive[i]` and leave at `leave[i]` (arrive < leave; at the same minute leaving comes first). Return the first minute at which the shop is fullest.', hi: 'Customers `arrive[i]` par aate aur `leave[i]` par jaate hain (arrive < leave; ek hi minute mein jaana pehle). Pehla minute return karo jab dukaan sabse bhari ho.', sig: 'fullest_minute(arrive, leave)',
    sol: c`def fullest_minute(arrive, leave):
    events = sorted([(t, 1) for t in arrive] + [(t, 0) for t in leave])
    inside = most = 0
    minute = None
    for t, coming in events:
        inside += 1 if coming else -1
        if inside > most:
            most, minute = inside, t
    return minute`, ref: c`def fullest_minute(arrive, leave):
    return max(sorted(set(arrive)), key=lambda t: (sum(a <= t < b for a, b in zip(arrive, leave)), -t))`, gen: '(lambda n: (lambda s: (s, [x + R.randint(1, 9) for x in s]))(rand_list(R, n, 0, 20)))(R.randint(1, 8))', ex: ['fullest_minute([1, 2, 9], [5, 9, 12]) == 2'] }),
  fn({ en: 'Return the number of subarrays with the sum 0 **and** also the longest length of one: `(count, longest)`.', hi: 'Jod 0 wale subarrays ki ginti **aur** sabse lambe ki length: `(ginti, sabse lambi)` return karo.', sig: 'zero_windows(nums)', one: true,
    sol: c`def zero_windows(nums):
    first, times = {0: 0}, {0: 1}
    s = count = longest = 0
    for i, x in enumerate(nums, 1):
        s += x
        count += times.get(s, 0)
        times[s] = times.get(s, 0) + 1
        longest = max(longest, i - first.setdefault(s, i))
    return count, longest`, ref: c`def zero_windows(nums):
    n = len(nums)
    q = [j - i for i in range(n) for j in range(i + 1, n + 1) if sum(nums[i:j]) == 0]
    return len(q), max(q, default=0)`, gen: 'rand_list(R, R.randint(0, 12), -3, 3)', ex: ['zero_windows([1, -1, 2, -2, 3]) == (3, 4)'] }),
  fn({ en: 'A stack of plates arrives as numbers; before you put a plate down you may first take plates from **your** stack and give them out. Can the numbers be given out in rising order? (Classic: one stack, input order fixed.)', hi: 'Plates numbers ke roop mein aati hain; plate rakhne se pehle **apne** stack se plates utha kar de sakte ho. Kya numbers badhte kram mein diye ja sakte hain? (Ek stack, input ka kram tay.)', sig: 'one_stack_sort(plates)', one: true,
    sol: c`def one_stack_sort(plates):
    stack, last = [], float("-inf")
    for x in plates:
        while stack and stack[-1] < x:
            last = stack.pop()                    # must be given out before x covers it
        if x < last:
            return False
        stack.append(x)
    return True`, ref: c`def one_stack_sort(plates):
    goal = sorted(plates)
    def go(i, st, k):
        if k == len(goal):
            return True
        if st and st[-1] == goal[k] and go(i, st[:-1], k + 1):
            return True
        return i < len(plates) and go(i + 1, st + (plates[i],), k)
    return go(0, (), 0)`, gen: '(lambda n: R.sample(range(1, n + 1), n))(R.randint(1, 6))', ex: ['one_stack_sort([3, 1, 2]) == True', 'one_stack_sort([2, 3, 1]) == False'] }),
  fn({ en: 'Fold a linked list: the first value plus the last, the second plus the second-last, … ; for an odd length the middle one stays alone at the end. Return the new list, half as long. (Middle, reverse the second half, walk both together: O(1) extra memory apart from the result.)', hi: 'Linked list ko modo: pehli value plus aakhri, doosri plus aakhri se doosri, … ; odd lambai mein beech wali akeli ant mein rehti hai. Nayi, aadhi lambi list return karo. (Middle, doosra aadha reverse, dono saath chalo: result ke alawa O(1) memory.)', sig: 'fold_list(head)',
    starter: 'class ListNode:\n    def __init__(self, val=0, next=None):\n        self.val, self.next = val, next\n\ndef fold_list(head):\n    ',
    sol: c`class ListNode:
    def __init__(self, val=0, next=None):
        self.val, self.next = val, next

def fold_list(head):
    slow = fast = head
    while fast and fast.next:
        slow, fast = slow.next, fast.next.next
    back, node = None, slow                     # reverse from the middle on
    while node:
        node.next, back, node = back, node, node.next
    left, right = head, back
    out = tail = ListNode()
    while left is not slow:                     # slow is the end of the first half
        tail.next = ListNode(left.val + right.val)
        tail, left, right = tail.next, left.next, right.next
    if right:                                   # odd length: the middle node is left over
        tail.next = ListNode(right.val)
    return out.next`, io: 'L', out: 'L', gen: 'rand_list(R, R.randint(0, 9), -5, 9)', one: true, ex: ['fold_list([1, 2, 3, 4, 5]) == [6, 6, 3]', 'fold_list([7, 1]) == [8]', 'fold_list([]) == []'] }),
  fn({ en: 'A list of words. Return the words that can be written as a chain of **two other** words of the list (maybe twice the same one), sorted.', hi: 'Words ki list. Wo words sorted return karo jo list ke **do aur** words (shayad same do baar) jodkar ban sakein.', sig: 'double_words(words)', one: true,
    sol: c`def double_words(words):
    known = set(words)
    return sorted(w for w in known if any(w[:i] in known and w[i:] in known for i in range(1, len(w))))`, ref: c`def double_words(words):
    return sorted({w for w in words for a in words for b in words if a + b == w})`, gen: '[rand_str(R, R.randint(1, 4), "ab") for _ in range(R.randint(0, 9))]', ex: ['double_words(["sun", "flower", "sunflower", "flow"]) == ["sunflower"]'] }),
  fn({ en: 'Running prices; after each new price you want the **median** so far (average of the two middle ones for an even count). Return the list of medians. Two heaps.', hi: 'Chalte prices; har naye price ke baad ab tak ka **median** (even ginti par beech ke do ka average). Medians ki list return karo. Do heaps.', sig: 'live_medians(prices)', one: true, mode: 'lambda g, w, a: len(g) == len(w) and all(abs(x - y) < 1e-9 for x, y in zip(g, w))',
    sol: c`from heapq import heappushpop, heappush

def live_medians(prices):
    low, high, out = [], [], []                    # low: max-heap (negative) of the smaller half
    for x in prices:
        if len(low) == len(high):
            heappush(low, -heappushpop(high, x))
        else:
            heappush(high, -heappushpop(low, -x))
        out.append(-low[0] if len(low) > len(high) else (high[0] - low[0]) / 2)
    return out`, ref: c`def live_medians(prices):
    o = []
    for i in range(1, len(prices) + 1):
        a = sorted(prices[:i])
        o.append((a[(i - 1) // 2] + a[i // 2]) / 2)
    return o`, gen: 'rand_list(R, R.randint(0, 9), 1, 20)', ex: ['live_medians([5, 1, 3]) == [5, 3.0, 3]'] }),
  fn({ en: 'Given the inorder and preorder lists of a binary tree with different values: return its **postorder** without building nodes. Return None if the two lists don\'t belong to one tree.', hi: 'Alag values wale binary tree ki inorder aur preorder lists: bina nodes banaye **postorder** return karo. Dono lists ek tree ki na hon to None.', sig: 'post_from(inorder, preorder)',
    sol: c`def post_from(inorder, preorder):
    if len(inorder) != len(preorder):
        return None
    if not preorder:
        return []
    root = preorder[0]
    if root not in inorder:
        return None
    k = inorder.index(root)
    left = post_from(inorder[:k], preorder[1:k + 1])
    right = post_from(inorder[k + 1:], preorder[k + 1:])
    return None if left is None or right is None else left + right + [root]`, gen: '(lambda f, q: (lambda t: t if R.random() < .85 else (t[0], R.sample(t[1], len(t[1]))))(f(f, q)))(lambda f, a: (a, []) if not a else (lambda k: (a, [a[k]] + f(f, a[:k])[1] + f(f, a[k + 1:])[1]))(R.randrange(len(a))), R.sample(range(20), R.randint(0, 6)))', ex: ['post_from([4, 2, 1, 3], [1, 2, 4, 3]) == [4, 2, 3, 1]', 'post_from([1, 2, 3], [3, 1, 2]) == [2, 1, 3]'] }),
  cls({ name: 'UndoList', en: '`UndoList()`: `add(x)`, `drop()` (removes the last, returns it or None), `undo()` → cancels the last successful add/drop (True/False), `redo()` → repeats the last undone one (True/False; a new add/drop clears the redo history), `items()`.', hi: '`UndoList()`: `add(x)`, `drop()` (aakhri hataata hai, use ya None return), `undo()` → aakhri safal add/drop wapas (True/False), `redo()` → aakhri undo kiya hua phir (True/False; naya add/drop redo history mitata hai), `items()`.',
    starter: c`class UndoList:
    def __init__(self):
        pass

    def add(self, x):
        pass

    def drop(self):
        pass

    def undo(self):
        pass

    def redo(self):
        pass

    def items(self):
        pass
`,
    sol: c`class UndoList:
    def __init__(self):
        self._items, self._past, self._future = [], [], []        # an entry: (was it an add?, x)

    def add(self, x):
        self._items.append(x)
        self._past.append((True, x))
        self._future.clear()

    def drop(self):
        if not self._items:
            return None
        x = self._items.pop()
        self._past.append((False, x))
        self._future.clear()
        return x

    def _apply(self, adding, x):
        if adding:
            self._items.append(x)
        else:
            self._items.pop()

    def undo(self):
        if not self._past:
            return False
        adding, x = self._past.pop()
        self._apply(not adding, x)
        self._future.append((adding, x))
        return True

    def redo(self):
        if not self._future:
            return False
        adding, x = self._future.pop()
        self._apply(adding, x)
        self._past.append((adding, x))
        return True

    def items(self):
        return self._items[:]`, ref: c`class UndoList:
    def __init__(self):
        self.h, self.k = [()], 0

    def _new(self, s):
        self.h = self.h[:self.k + 1] + [s]
        self.k += 1

    def add(self, x):
        self._new(self.h[self.k] + (x,))

    def drop(self):
        s = self.h[self.k]
        if not s:
            return None
        self._new(s[:-1])
        return s[-1]

    def undo(self):
        if self.k == 0:
            return False
        self.k -= 1
        return True

    def redo(self):
        if self.k == len(self.h) - 1:
            return False
        self.k += 1
        return True

    def items(self):
        return list(self.h[self.k])`,
    ops: '[[(), ("add", 1), ("add", 2), ("undo",), ("items",), ("redo",), ("drop",), ("undo",), ("items",), ("add", 3), ("redo",), ("items",)]]', gen: '[()] + [R.choice([("add", R.randint(1, 9)), ("add", R.randint(1, 9)), ("drop",), ("undo",), ("undo",), ("redo",), ("items",)]) for _ in range(20)]' }),
  fn({ en: 'Return the k words with the most **different** letters; equal: shorter first, then alphabetically. Heap of size k.', hi: 'Sabse zyada **alag** letters wale k words return karo; barabar: chhota pehle, phir alphabet. Size k ka heap.', sig: 'colourful_words(words, k)',
    sol: c`from heapq import nsmallest

def colourful_words(words, k):
    return nsmallest(k, words, key=lambda w: (-len(set(w)), len(w), w))`, ref: c`def colourful_words(words, k):
    return sorted(words, key=lambda w: (-len(set(w)), len(w), w))[:k]`, gen: '([rand_str(R, R.randint(1, 5), "abc") for _ in range(R.randint(0, 9))], R.randint(0, 5))', ex: ['colourful_words(["aaa", "abc", "ab", "cba"], 3) == ["abc", "cba", "ab"]'] }),

  h('Level 3: Algorithms', 'Level 3: Algorithms'),
  fn({ en: 'A maze: `#` wall, `.` free, `S`, `E`, and portals: each small letter occurs exactly twice; from one you may jump to its partner in **one** step. Fewest steps from S to E, or −1.', hi: 'Bhool-bhulaiya: `#` deewar, `.` khaali, `S`, `E`, aur portals: har chhota letter theek do baar; ek se uske partner par **ek** kadam mein kood sakte ho. S se E tak kam se kam kadam, ya −1.', sig: 'portal_maze(maze)', one: true,
    sol: c`def portal_maze(maze):
    cells, letters = {}, {}
    for i, row in enumerate(maze):
        for j, ch in enumerate(row):
            if ch != "#":
                cells[i, j] = ch
                letters.setdefault(ch, []).append((i, j))
    start, goal = letters["S"][0], letters["E"][0]
    dist, queue = {start: 0}, [start]
    for i, j in queue:
        if (i, j) == goal:
            return dist[goal]
        near = [(i + 1, j), (i - 1, j), (i, j + 1), (i, j - 1)]
        if cells[i, j].islower():
            near += letters[cells[i, j]]
        for cell in near:
            if cell in cells and cell not in dist:
                dist[cell] = dist[i, j] + 1
                queue.append(cell)
    return -1`, gen: '(lambda n, m: (lambda q: ["".join("SEaabb"[q.index(i * m + j)] if i * m + j in q else R.choice(".##") for j in range(m)) for i in range(n)])(R.sample(range(n * m), 6)))(R.randint(2, 5), R.randint(3, 5))', ex: ['portal_maze(["S.a", "###", "a.E"]) == 5', 'portal_maze(["S#E"]) == -1'] }),
  fn({ en: 'Undirected graph. Return True if it is possible to give **every edge a direction** so that each vertex has exactly one outgoing edge.', hi: 'Undirected graph. True return karo agar **har edge ko direction** de sakte hain taaki har vertex ka theek ek bahar jaata edge ho.', sig: 'one_way_out(n, edges)', hint: ['In every component: as many edges as vertices.', 'Har component mein: jitne vertices utne edges.'],
    sol: c`def one_way_out(n, edges):
    group = list(range(n))

    def find(x):
        while group[x] != x:
            group[x] = group[group[x]]
            x = group[x]
        return x

    for a, b in edges:
        group[find(a)] = find(b)
    balance = [0] * n                             # edges minus vertices of each component
    for v in range(n):
        balance[find(v)] -= 1
    for a, _ in edges:
        balance[find(a)] += 1
    return all(x == 0 for x in balance)`, ref: c`def one_way_out(n, edges):
    from itertools import product
    return any(sorted(e[d] for e, d in zip(edges, q)) == list(range(n)) for q in product((0, 1), repeat=len(edges)))`, gen: '(lambda n: (n, R.sample([(a, b) for a in range(n) for b in range(a + 1, n)], min(n * (n - 1) // 2, max(0, n + R.randint(-1, 1) if R.random() < .3 else n)))))(R.randint(1, 6))', ex: ['one_way_out(3, [(0, 1), (1, 2), (0, 2)]) == True', 'one_way_out(3, [(0, 1), (1, 2)]) == False'] }),
  fn({ en: 'A delivery van starts at 0 with `fuel` litres; roads `(a, b, litres)` undirected; some towns in `pumps` fill the tank completely (tank size = `fuel`). Can it reach `goal`?', hi: 'Van 0 se `fuel` litre ke saath shuru; sadkein `(a, b, litre)` undirected; `pumps` ke sheher tanki poori bharte hain (tanki = `fuel`). Kya `goal` pahunch sakti hai?', sig: 'van_arrives(n, roads, pumps, fuel, goal)',
    sol: c`from heapq import heappop, heappush

def van_arrives(n, roads, pumps, fuel, goal):
    near = [[] for _ in range(n)]
    for a, b, w in roads:
        near[a].append((b, w))
        near[b].append((a, w))
    pumps = set(pumps)
    best, heap = {0: fuel}, [(-fuel, 0)]                # most fuel with which we can be in a town
    while heap:
        left, v = heappop(heap)
        left = -left
        if left < best[v]:
            continue
        for u, w in near[v]:
            rest = left - w
            if rest < 0:
                continue
            if u in pumps:
                rest = fuel
            if rest > best.get(u, -1):
                best[u] = rest
                heappush(heap, (-rest, u))
    return goal in best`, ref: c`def van_arrives(n, roads, pumps, fuel, goal):
    s, st = {(0, fuel)}, [(0, fuel)]
    while st:
        v, f = st.pop()
        for a, b, w in roads:
            for x, y in ((a, b), (b, a)):
                if x == v and w <= f:
                    t = (y, fuel if y in pumps else f - w)
                    if t not in s:
                        s.add(t)
                        st.append(t)
    return any(v == goal for v, _ in s)`, gen: '(lambda g: (*g, R.sample(range(g[0]), R.randint(0, 2) if g[0] > 1 else 0), R.randint(1, 10), R.randrange(g[0])))(rand_graph(R, R.randint(1, 7), R.randint(0, 10), weighted=True, wlo=1, whi=8))', ex: ['van_arrives(4, [(0, 1, 4), (1, 2, 4), (2, 3, 4)], [1], 8, 3) == True', 'van_arrives(4, [(0, 1, 4), (1, 2, 4), (2, 3, 4)], [], 8, 3) == False'] }),
  fn({ en: 'Knapsack with a twist: items `(weight, value, kind)`; from each kind at most **one** item. Return the largest value within `cap`.', hi: 'Twist wala knapsack: items `(weight, value, kind)`; har kind se zyada se zyada **ek**. `cap` ke andar sabse badi value return karo.', sig: 'one_of_each(items, cap)',
    sol: c`def one_of_each(items, cap):
    kinds = {}
    for w, v, kind in items:
        kinds.setdefault(kind, []).append((w, v))
    best = [0] * (cap + 1)
    for options in kinds.values():
        for s in range(cap, -1, -1):                   # backwards: all options see the state without this kind
            best[s] = max([best[s]] + [best[s - w] + v for w, v in options if w <= s])
    return best[cap]`, ref: c`def one_of_each(items, cap):
    b = 0
    for m in range(1 << len(items)):
        q = [x for i, x in enumerate(items) if m >> i & 1]
        if sum(x[0] for x in q) <= cap and len({x[2] for x in q}) == len(q):
            b = max(b, sum(x[1] for x in q))
    return b`, gen: '([(R.randint(1, 8), R.randint(1, 20), R.choice("abc")) for _ in range(R.randint(0, 8))], R.randint(0, 20))', ex: ['one_of_each([(3, 10, "a"), (2, 8, "a"), (4, 5, "b")], 6) == 13'] }),
  fn({ en: 'Tree edges `(parent, child)` in any order, n vertices, root 0. For each vertex return `(depth, size of its subtree)` as a list. No recursion (chains up to 10⁵).', hi: 'Tree edges `(parent, child)` kisi bhi kram mein, n vertices, root 0. Har vertex ka `(depth, subtree ka size)` list mein return karo. Recursion nahi (chains 10⁵ tak).', sig: 'depth_and_size(n, edges)',
    sol: c`def depth_and_size(n, edges):
    children = [[] for _ in range(n)]
    parent = [None] * n
    for a, b in edges:
        children[a].append(b)
        parent[b] = a
    depth, size, order = [0] * n, [1] * n, [0]
    for v in order:
        for w in children[v]:
            depth[w] = depth[v] + 1
            order.append(w)
    for v in reversed(order[1:]):
        size[parent[v]] += size[v]
    return list(zip(depth, size))`, gen: `(lambda t: (t[0], R.sample(t[1], len(t[1]))))(${TREE}(R.randint(1, 10)))`, big: '(50000, [(i, i + 1) for i in range(49999)])', ex: ['depth_and_size(3, [(1, 2), (0, 1)]) == [(0, 3), (1, 2), (2, 1)]'] }),
  fn({ en: 'Return the number of ways to tile a 2 × n strip with 1 × 2 dominoes and 2 × 2 squares, mod 10⁹ + 7, for n up to 10¹⁸.', hi: '2 × n patti ko 1 × 2 dominoes aur 2 × 2 squares se dhakne ke tareeke, mod 10⁹ + 7, n 10¹⁸ tak, return karo.', sig: 'strip_ways(n)', one: true,
    sol: c`def strip_ways(n):
    # w(n) = w(n - 1) + 2 w(n - 2): a power of the matrix [[1, 2], [1, 0]]
    MOD = 10 ** 9 + 7

    def times(p, q):
        (a, b), (c, d) = p
        (e, f), (g, h) = q
        return ((a * e + b * g) % MOD, (a * f + b * h) % MOD), ((c * e + d * g) % MOD, (c * f + d * h) % MOD)

    result, m = ((1, 0), (0, 1)), ((1, 2), (1, 0))
    while n:
        if n & 1:
            result = times(result, m)
        m, n = times(m, m), n >> 1
    return result[0][0]`, ref: c`def strip_ways(n):
    a, b = 1, 1
    for _ in range(n - 1):
        a, b = b, b + 2 * a
    return b % (10 ** 9 + 7) if n else 1`, gen: 'R.randint(0, 60)', ex: ['strip_ways(2) == 3', 'strip_ways(3) == 5'] }),
  fn({ en: 'Intervals of a calendar; return the smallest number of **time points** such that every closed interval [a, b] contains at least one of them, and the points themselves (always as late as possible, rising).', hi: 'Calendar ke intervals; kam se kam **time points** return karo taaki har closed interval [a, b] mein kam se kam ek ho (points hamesha jitni der ho sake, badhte kram mein).', sig: 'check_points(intervals)', one: true,
    sol: c`def check_points(intervals):
    points = []
    for a, b in sorted(intervals, key=lambda i: i[1]):
        if not points or points[-1] < a:
            points.append(b)
    return points`, gen: '[(lambda a: [a, a + R.randint(0, 6)])(R.randint(0, 20)) for _ in range(R.randint(0, 8))]', ex: ['check_points([[1, 4], [3, 6], [5, 8]]) == [4, 8]'] }),
  fn({ en: 'A text has the **period** p if every letter equals the letter p places before it (`"abcab"` has the period 3). Return the fewest letters that must be changed so that s gets the period p.', hi: 'Text ka **period** p hai agar har letter p jagah pehle wale letter ke barabar ho (`"abcab"` ka period 3). s ka period p ho jaaye, iske liye kam se kam kitne letters badalne padenge?', sig: 'fix_period(s, p)',
    sol: c`def fix_period(s, p):
    from collections import Counter
    changes = 0
    for start in range(min(p, len(s))):
        same = s[start::p]                                   # these letters must all become equal
        changes += len(same) - max(Counter(same).values())   # keep the most frequent one
    return changes`, ref: c`def fix_period(s, p):
    total = 0
    for start in range(p):
        group = [s[i] for i in range(len(s)) if i % p == start]
        total += min((sum(ch != x for ch in group) for x in set(group)), default=0)
    return total`, gen: '(rand_str(R, R.randint(0, 12), "abc"), R.randint(1, 6))', ex: ['fix_period("abcabd", 3) == 1', 'fix_period("aabba", 1) == 2'] }),
  fn({ en: 'Return the number of shortest ways of a knight on an n × n board from `start` to `goal`, or 0 if it can\'t get there.', hi: 'n × n board par knight ke `start` se `goal` tak sabse chhote raaston ki ginti, ya na pahunche to 0, return karo.', sig: 'knight_ways(n, start, goal)',
    sol: c`def knight_ways(n, start, goal):
    start, goal = tuple(start), tuple(goal)
    dist, ways, queue = {start: 0}, {start: 1}, [start]
    for i, j in queue:
        for a, b in ((1, 2), (2, 1), (-1, 2), (-2, 1), (1, -2), (2, -1), (-1, -2), (-2, -1)):
            cell = (i + a, j + b)
            if 0 <= cell[0] < n and 0 <= cell[1] < n:
                if cell not in dist:
                    dist[cell], ways[cell] = dist[i, j] + 1, 0
                    queue.append(cell)
                if dist[cell] == dist[i, j] + 1:
                    ways[cell] += ways[i, j]
    return ways.get(goal, 0)`, ref: c`def knight_ways(n, start, goal):
    lv = {tuple(start): 1}
    for _ in range(n * n + 1):
        if tuple(goal) in lv:
            return lv[tuple(goal)]
        e = {}
        for (i, j), k in lv.items():
            for a in (-2, -1, 1, 2):
                for b in (-2, -1, 1, 2):
                    if abs(a) != abs(b) and 0 <= i + a < n and 0 <= j + b < n:
                        e[i + a, j + b] = e.get((i + a, j + b), 0) + k
        lv = e
    return 0`, gen: '(lambda n: (n, [R.randrange(n), R.randrange(n)], [R.randrange(n), R.randrange(n)]))(R.randint(1, 6))', ex: ['knight_ways(3, [0, 0], [1, 2]) == 1', 'knight_ways(3, [0, 0], [1, 1]) == 0'] }),

  fn({ en: 'A row of n seats, some taken (`1`). New guests come one after the other; each sits down as **far as possible** from his nearest neighbour (first such seat; with an empty row: seat 0). Return the seats of the next k guests (k ≤ free seats).', hi: 'n seats ki line, kuch bhari (`1`). Naye mehmaan ek-ek karke aate hain; har ek apne sabse paas ke padosi se **jitna door ho sake** baithta hai (pehli aisi seat; khaali line: seat 0). Agle k mehmaanon ki seats return karo (k ≤ khaali seats).', sig: 'shy_guests(seats, k)',
    sol: c`def shy_guests(seats, k):
    taken = [i for i, x in enumerate(seats) if x]
    n, out = len(seats), []
    for _ in range(k):
        if not taken:
            best = (0, 0)
        else:
            options = [(-taken[0], 0), (taken[-1] - (n - 1), n - 1)]       # (negative distance, seat)
            options += [(-((b - a) // 2), (a + b) // 2) for a, b in zip(taken, taken[1:])]
            best = min(options)
        out.append(best[1])
        taken = sorted(taken + [best[1]])
    return out`, ref: c`def shy_guests(seats, k):
    s, o = seats[:], []
    for _ in range(k):
        free = [i for i, x in enumerate(s) if not x]
        i = max(free, key=lambda i: (min([abs(i - j) for j, x in enumerate(s) if x], default=0), -i))
        s[i] = 1
        o.append(i)
    return o`, gen: '(lambda s: (s, R.randint(0, s.count(0))))(rand_list(R, R.randint(1, 10), 0, 1) if R.random() < .7 else [0] * R.randint(1, 9))', ex: ['shy_guests([1, 0, 0, 0, 1, 0], 2) == [2, 1]', 'shy_guests([0, 0, 0, 0, 0], 3) == [0, 4, 2]'] }),

  h('Level 4: Combination', 'Level 4: Jodna'),
  fn({ en: 'Choose a window of exactly k neighbouring numbers and replace **all** of them by the largest one. Return the largest possible increase of the total sum.', hi: 'Theek k length ki window chuno aur uske **saare** numbers uske sabse bade se badlo. Kul jod mein sabse bada badhaav return karo.', sig: 'level_up(nums, k)',
    sol: c`from collections import deque

def level_up(nums, k):
    window, total, best = deque(), 0, 0
    for i, x in enumerate(nums):
        total += x
        while window and nums[window[-1]] <= x:
            window.pop()
        window.append(i)
        if i >= k:
            total -= nums[i - k]
            if window[0] == i - k:
                window.popleft()
        if i >= k - 1:
            best = max(best, k * nums[window[0]] - total)
    return best`, ref: c`def level_up(nums, k):
    return max(k * max(nums[i:i + k]) - sum(nums[i:i + k]) for i in range(len(nums) - k + 1))`, gen: '(lambda a: (a, R.randint(1, len(a))))(rand_list(R, R.randint(1, 10), 1, 12))', ex: ['level_up([1, 5, 2, 9, 1], 3) == 15'] }),
  fn({ en: 'Jobs `(start, end, pay)`; two workers, each does one job at a time (end = next start is fine). Return the largest total pay (n ≤ 9).', hi: 'Jobs `(start, end, pay)`; do workers, har ek ek samay ek job (end = agla start theek). Sabse zyada kul pay return karo (n ≤ 9).', sig: 'two_workers(jobs)', one: true, n: 30,
    sol: c`from functools import lru_cache

def two_workers(jobs):
    jobs = sorted(jobs)

    @lru_cache(None)
    def go(i, free_a, free_b):                       # free_a <= free_b: when the workers are free
        if i == len(jobs):
            return 0
        start, end, pay = jobs[i]
        best = go(i + 1, free_a, free_b)
        for mine, other in ((free_a, free_b), (free_b, free_a)):
            if mine <= start:
                best = max(best, pay + go(i + 1, *sorted((end, other))))
        return best

    return go(0, 0, 0)`, ref: c`def two_workers(jobs):
    from itertools import product
    b = 0
    for q in product((0, 1, 2), repeat=len(jobs)):
        ok = True
        for w in (1, 2):
            r = sorted(j[:2] for j, k in zip(jobs, q) if k == w)
            ok = ok and all(x[1] <= y[0] for x, y in zip(r, r[1:]))
        if ok:
            b = max(b, sum(j[2] for j, k in zip(jobs, q) if k))
    return b`, gen: '[(lambda a: (a, a + R.randint(1, 6), R.randint(1, 20)))(R.randint(0, 12)) for _ in range(R.randint(0, 6))]', ex: ['two_workers([(0, 5, 10), (1, 3, 5), (2, 4, 7), (5, 6, 1)]) == 18'] }),
  fn({ en: 'Employees with `(salary, boss)` (boss −1 for the head). For each employee return the number of people below him (directly or not) who earn **more** than he does. n up to 10⁵: Euler tour + sorting + Fenwick tree.', hi: 'Employees `(salary, boss)` (head ka boss −1). Har employee ke liye uske neeche (seedhe ya nahi) wale un logon ki ginti jo usse **zyada** kamaate hain. n 10⁵ tak: Euler tour + sorting + Fenwick tree.', sig: 'richer_below(people)', one: true,
    sol: c`def richer_below(people):
    n = len(people)
    children = [[] for _ in range(n)]
    for v, (_, boss) in enumerate(people):
        if boss >= 0:
            children[boss].append(v)
    enter, leave, clock = [0] * n, [0] * n, 0           # the subtree of v = places enter[v] … leave[v]
    stack = [(v, False) for v, (_, boss) in enumerate(people) if boss < 0]
    while stack:
        v, done = stack.pop()
        if done:
            leave[v] = clock
            continue
        clock += 1
        enter[v] = clock
        stack.append((v, True))
        stack.extend((w, False) for w in children[v])

    tree, out = [0] * (n + 1), [0] * n

    def upto(i):
        s = 0
        while i:
            s += tree[i]
            i -= i & -i
        return s

    order = sorted(range(n), key=lambda v: -people[v][0])
    i = 0
    while i < n:                                         # from the richest; equal salaries together
        j = i
        while j < n and people[order[j]][0] == people[order[i]][0]:
            v = order[j]
            out[v] = upto(leave[v]) - upto(enter[v])
            j += 1
        for v in order[i:j]:
            k = enter[v]
            while k <= n:
                tree[k] += 1
                k += k & -k
        i = j
    return out`, ref: c`def richer_below(people):
    n = len(people)
    o = [0] * n
    for v in range(n):
        u = people[v][1]
        while u >= 0:
            o[u] += people[v][0] > people[u][0]
            u = people[u][1]
    return o`, gen: '[(R.randint(1, 9), R.randint(0, i - 1) if i else -1) for i in range(R.randint(1, 10))]', ex: ['richer_below([(5, -1), (7, 0), (6, 1), (5, 1)]) == [2, 0, 0, 0]'] }),
  fn({ en: 'A string of digits. Put `+` between some digits so that the sum is exactly `goal`; return the smallest number of `+` signs or −1. Pieces may have leading zeros. (Length ≤ 12.)', hi: 'Digits ki string. Kuch digits ke beech `+` rakho taaki jod theek `goal` ho; kam se kam `+` signs ya −1 return karo. Tukdon mein aage zero chalega. (Length ≤ 12.)', sig: 'fewest_plus(digits, goal)',
    sol: c`from functools import lru_cache

def fewest_plus(digits, goal):
    INF = float("inf")

    @lru_cache(None)
    def go(i, rest):                                  # fewest pieces for digits[i:] with this sum
        if i == len(digits):
            return 0 if rest == 0 else INF
        best, x = INF, 0
        for j in range(i, len(digits)):
            x = 10 * x + int(digits[j])
            if x > rest:
                break
            best = min(best, 1 + go(j + 1, rest - x))
        return best

    pieces = go(0, goal)
    return pieces - 1 if pieces < INF else -1`, ref: c`def fewest_plus(digits, goal):
    n, b = len(digits), -1
    for m in range(1 << n - 1):
        s, a = 0, 0
        for i in range(n):
            if i == n - 1 or m >> i & 1:
                s += int(digits[a:i + 1])
                a = i + 1
        if s == goal:
            b = m.bit_count() if b < 0 else min(b, m.bit_count())
    return b`, gen: '(lambda s: (s, R.choice([sum(map(int, s)), int(s[:2]) + sum(map(int, s[2:])), R.randint(0, 60)])))(rand_str(R, R.randint(1, 7), "0123456789"))', ex: ['fewest_plus("9230560001", 71) == 4', 'fewest_plus("12", 5) == -1'] }),
  fn({ en: 'Two friends start at s1 and s2 in a weighted undirected graph and both walk to t. Roads that they walk **together** (from their meeting point on) are paid only once. Return the smallest total cost, or −1.', hi: 'Do dost weighted undirected graph mein s1 aur s2 se shuru, dono t jaate hain. Jo sadkein **saath** chalein (milne ki jagah se aage) unka paisa ek hi baar. Sabse kam kul kharcha ya −1 return karo.', sig: 'share_the_ride(n, roads, s1, s2, t)',
    sol: c`from heapq import heappop, heappush

def share_the_ride(n, roads, s1, s2, t):
    near = [[] for _ in range(n)]
    for a, b, w in roads:
        near[a].append((b, w))
        near[b].append((a, w))

    def distances(s):
        dist, heap = [float("inf")] * n, [(0, s)]
        dist[s] = 0
        while heap:
            d, v = heappop(heap)
            if d == dist[v]:
                for u, w in near[v]:
                    if d + w < dist[u]:
                        dist[u] = d + w
                        heappush(heap, (d + w, u))
        return dist

    best = min(a + b + d for a, b, d in zip(distances(s1), distances(s2), distances(t)))     # meet in v
    return best if best < float("inf") else -1`, ref: c`def share_the_ride(n, roads, s1, s2, t):
    b = -1
    for m in range(1 << len(roads)):
        g = list(range(n))
        c = 0
        for i, (x, y, w) in enumerate(roads):
            if m >> i & 1:
                c += w
                g = [g[x] if z == g[y] else z for z in g]
        if g[s1] == g[s2] == g[t]:
            b = c if b < 0 else min(b, c)
    return b`, n: 30, gen: '(lambda g: (*g, R.randrange(g[0]), R.randrange(g[0]), R.randrange(g[0])))(rand_graph(R, R.randint(1, 6), R.randint(0, 8), weighted=True, wlo=1, whi=9))', ex: ['share_the_ride(4, [(0, 2, 1), (1, 2, 1), (2, 3, 5)], 0, 1, 3) == 7', 'share_the_ride(3, [(0, 1, 1)], 0, 1, 2) == -1'] }),
  fn({ en: 'Towns 0 … n − 1 with roads in both directions. For repairs one town is closed together with its roads. Return `(town, groups)`: the closed town after which the remaining towns fall apart into the **most** groups, and this number; ties: the smallest town. (n ≥ 2)', hi: 'Towns 0 … n − 1, dono taraf ki roads. Repair ke liye ek town apni roads ke saath band hota hai. `(town, groups)` return karo: woh town jiske band hone par bache towns **sabse zyada** groups mein toot-te hain, aur ginti; barabar: sabse chhota town. (n ≥ 2)', sig: 'worst_closure(n, roads)',
    sol: c`def worst_closure(n, roads):
    adj = [[] for _ in range(n)]
    for a, b in roads:
        adj[a].append(b)
        adj[b].append(a)

    def groups_without(closed):
        seen, groups = {closed}, 0
        for start in range(n):
            if start not in seen:
                groups += 1
                seen.add(start)
                stack = [start]
                while stack:
                    for w in adj[stack.pop()]:
                        if w not in seen:
                            seen.add(w)
                            stack.append(w)
        return groups

    best = max(range(n), key=lambda v: (groups_without(v), -v))
    return best, groups_without(best)`, ref: c`def worst_closure(n, roads):
    out = []
    for v in range(n):
        label = list(range(n))
        for _ in range(n):
            for a, b in roads:
                if v not in (a, b):
                    label[a] = label[b] = min(label[a], label[b])
        out.append((-len({label[u] for u in range(n) if u != v}), v))
    k, v = min(out)
    return v, -k`, gen: '(lambda n: (n, [e for e in [(R.randrange(n), R.randrange(n)) for _ in range(R.randint(0, 9))] if e[0] != e[1]]))(R.randint(2, 8))', ex: ['worst_closure(4, [(0, 1), (1, 2), (1, 3)]) == (1, 3)', 'worst_closure(2, []) == (0, 1)'] }),
  fn({ en: 'Return the largest sum of a rectangle of the table whose sum is **at most** `limit`, or None if every rectangle is larger. Columns ≤ 8.', hi: 'Table ke us rectangle ka sabse bada jod return karo jiska jod **zyada se zyada** `limit` ho, ya har rectangle bada ho to None. Columns ≤ 8.', sig: 'best_area_sum(table, limit)',
    sol: c`from bisect import bisect_left, insort

def best_area_sum(table, limit):
    m, best = len(table[0]), None
    for left in range(m):
        rows = [0] * len(table)
        for right in range(left, m):
            for i, row in enumerate(table):
                rows[i] += row[right]                       # sums of the strip left … right
            seen, total = [0], 0
            for x in rows:                                   # best subarray with sum <= limit
                total += x
                i = bisect_left(seen, total - limit)
                if i < len(seen) and (best is None or total - seen[i] > best):
                    best = total - seen[i]
                insort(seen, total)
    return best`, ref: c`def best_area_sum(table, limit):
    n, m = len(table), len(table[0])
    q = [sum(sum(r[c:d]) for r in table[a:b]) for a in range(n) for b in range(a + 1, n + 1) for c in range(m) for d in range(c + 1, m + 1)]
    return max([x for x in q if x <= limit], default=None)`, gen: '(lambda n, m: ([rand_list(R, m, -6, 9) for _ in range(n)], R.randint(-5, 15)))(R.randint(1, 4), R.randint(1, 4))', ex: ['best_area_sum([[1, 2], [4, 8]], 10) == 10', 'best_area_sum([[5]], 3) == None'] }),
  prog({ en: '**The library robot.** Read n and an order of 1 … n (books on a shelf). In one move the robot takes a book and puts it to the **front**. Print the fewest moves to sort the shelf, and on the next line the moved books in the order of the moves.', hi: '**Library robot.** n aur 1 … n ka kram (shelf par kitaabein) padho. Ek move mein robot kitaab nikaal kar **sabse aage** rakhta hai. Shelf sort karne ke kam se kam moves, aur agli line par hilayi kitaabein moves ke kram mein print karo.',
    sol: c`n = int(input())
shelf = list(map(int, input().split()))
stay = n                                    # the books stay + 1 … n are in the right order already
for book in reversed(shelf):
    if book == stay:
        stay -= 1
print(stay)
print(*range(stay, 0, -1))`, inputs: ['5\n3 1 4 2 5', '3\n1 2 3'], gen: '(lambda n: f"{n}\\n" + " ".join(map(str, R.sample(range(1, n + 1), n))))(R.randint(1, 8))' }),
  fn({ en: 'A row of coins, `H` or `T`. A move turns **three neighbouring** coins. Fewest moves to all `H`, or −1. (Does the order of the moves matter? Is the first coin forced?)', hi: 'Sikkon ki line, `H` ya `T`. Ek move **teen padosi** sikke palat-ta hai. Sab `H` karne ke kam se kam moves ya −1. (Moves ka kram matter karta hai? Kya pehla sikka tay hai?)', sig: 'turn_three(coins)', one: true,
    sol: c`def turn_three(coins):
    a, moves = [ch == "T" for ch in coins], 0
    for i in range(len(a) - 2):
        if a[i]:                                   # only the move starting here can still turn coin i
            for j in range(i, i + 3):
                a[j] = not a[j]
            moves += 1
    return moves if not any(a) else -1`, ref: c`def turn_three(coins):
    n, b = len(coins), -1
    for m in range(1 << max(0, n - 2)):
        t = [ch == "T" for ch in coins]
        for i in range(n - 2):
            if m >> i & 1:
                for j in range(i, i + 3):
                    t[j] = not t[j]
        if not any(t):
            b = m.bit_count() if b < 0 else min(b, m.bit_count())
    return b`, gen: '(lambda n, m: "".join("HT"[(sum(m >> i & 1 for i in range(max(0, j - 2), min(j, n - 3) + 1)) + (R.random() < .05)) % 2] for j in range(n)))(R.randint(3, 9), R.randrange(128))', ex: ['turn_three("TTHHTT") == -1', 'turn_three("TTT") == 1'] }),

  h('Level 5: Master', 'Level 5: Master'),
  fn({ en: 'n lamps in a row, all off. At step i lamp `order[i]` goes on. Return the first step after which there is a group of **exactly m** neighbouring burning lamps (with dark or no neighbours), and the last such step: `(first, last)`, or (−1, −1). O(n).', hi: 'Line mein n lamps, sab band. Step i par lamp `order[i]` jalta hai. Pehla step jiske baad **theek m** lagatar jalte lamps ka group ho (padosi band ya nahi), aur aakhri aisa step: `(pehla, aakhri)`, ya (−1, −1). O(n).', sig: 'lamp_groups(order, m)',
    sol: c`def lamp_groups(order, m):
    n = len(order)
    size = [0] * (n + 2)                              # at both ends of a group: its size
    count, first, last = 0, -1, -1                    # count: number of groups with size m
    for step, x in enumerate(order, 1):
        left, right = size[x - 1], size[x + 1]
        new = left + right + 1
        size[x] = size[x - left] = size[x + right] = new
        count += (new == m) - (left == m) - (right == m)
        if count:
            last = step
            if first < 0:
                first = step
    return first, last`, ref: c`def lamp_groups(order, m):
    from itertools import groupby
    n, on, o = len(order), set(), []
    for s, x in enumerate(order, 1):
        on.add(x)
        if any(k and len(list(g)) == m for k, g in groupby(i in on for i in range(1, n + 1))):
            o.append(s)
    return (o[0], o[-1]) if o else (-1, -1)`, gen: '(lambda n: (R.sample(range(1, n + 1), n), R.randint(1, n)))(R.randint(1, 9))', ex: ['lamp_groups([3, 5, 1, 2, 4], 1) == (1, 4)', 'lamp_groups([1, 2], 2) == (2, 2)'] }),
  fn({ en: 'Cut a list into at most k pieces; the cost of a piece is (sum)². Return the smallest total cost. n ≤ 60 here; numbers ≥ 0.', hi: 'List ko zyada se zyada k tukdon mein kaato; tukde ka kharcha (jod)². Sabse kam kul kharcha return karo. Yahan n ≤ 60; numbers ≥ 0.', sig: 'square_cost(nums, k)',
    sol: c`def square_cost(nums, k):
    n, prefix = len(nums), [0]
    for x in nums:
        prefix.append(prefix[-1] + x)
    best = [0] + [prefix[i] ** 2 for i in range(1, n + 1)]
    for _ in range(k - 1):
        best = [min(best[j] + (prefix[i] - prefix[j]) ** 2 for j in range(i + 1)) for i in range(n + 1)]
    return best[n]`, ref: c`def square_cost(nums, k):
    if k == 1:
        return sum(nums) ** 2
    return min(sum(nums[:i]) ** 2 + square_cost(nums[i:], k - 1) for i in range(len(nums) + 1))`, gen: '(rand_list(R, R.randint(1, 8), 0, 9), R.randint(1, 4))', ex: ['square_cost([1, 2, 3, 4], 2) == 52'] }),
  fn({ en: 'A secret word has the letters of `pool` (different letters, ≤ 8). `rules` are pairs `(x, y)`: x stands somewhere before y. How many words are possible? Bit masks, not all n! orders.', hi: 'Secret word mein `pool` ke letters (alag, ≤ 8). `rules` pairs `(x, y)`: x kahin y se pehle. Kitne words mumkin? Bit masks, saare n! kram nahi.', sig: 'ordered_words(pool, rules)', n: 30,
    sol: c`def ordered_words(pool, rules):
    place = {ch: i for i, ch in enumerate(pool)}
    before = [0] * len(pool)
    for x, y in rules:
        before[place[y]] |= 1 << place[x]
    ways = [1] + [0] * ((1 << len(pool)) - 1)
    for mask in range(1 << len(pool)):
        for i in range(len(pool)):
            if not mask >> i & 1 and before[i] & ~mask == 0:       # everything needed before i is there
                ways[mask | 1 << i] += ways[mask]
    return ways[-1]`, ref: c`def ordered_words(pool, rules):
    from itertools import permutations
    return sum(all(q.index(x) < q.index(y) for x, y in rules) for q in permutations(pool))`, gen: '(lambda s: (s, [tuple(R.sample(s, 2)) for _ in range(R.randint(0, 4))] if len(s) > 1 else []))("abcdef"[:R.randint(1, 6)])', ex: ['ordered_words("abc", [("a", "b")]) == 3', 'ordered_words("ab", [("a", "b"), ("b", "a")]) == 0'] }),
  fn({ en: 'Return the largest XOR of two numbers from **different** lists a and b, together with the pair `(xor, x, y)` with the smallest x (then y) among the best. A trie of bits, or a set of prefixes.', hi: '**Alag** lists a aur b ke do numbers ka sabse bada XOR, pair ke saath `(xor, x, y)`, best mein sabse chhota x (phir y), return karo. Bits ka trie, ya prefixes ka set.', sig: 'cross_xor(a, b)',
    sol: c`def cross_xor(a, b):
    trie = {}
    for y in b:
        node = trie
        for i in range(9, -1, -1):
            node = node.setdefault(y >> i & 1, {})
        node["y"] = y
    best = None
    for x in a:
        node = trie
        for i in range(9, -1, -1):
            bit = x >> i & 1
            node = node.get(1 - bit) or node[bit]          # the opposite bit if there is one
        y = node["y"]
        if best is None or (-(x ^ y), x, y) < (-best[0], best[1], best[2]):
            best = (x ^ y, x, y)
    return best`, ref: c`def cross_xor(a, b):
    return min(((x ^ y, x, y) for x in a for y in b), key=lambda t: (-t[0], t[1], t[2]))`, gen: '(rand_list(R, R.randint(1, 7), 0, 60), rand_list(R, R.randint(1, 7), 0, 60))', ex: ['cross_xor([3, 10], [5, 25]) == (26, 3, 25)'] }),
  fn({ en: 'A game: a row of n boxes with coins; you and I take turns, each takes the box at the left or right end; but you may use **one joker** in the game: take both ends at once (if ≥ 2 boxes). You begin; I never have a joker. Both maximize their own lead. Return your lead.', hi: 'Game: sikkon wale n dabbon ki line; tum aur main baari-baari baayan ya daayan dabba lete hain; par tumhare paas game mein **ek joker**: dono sire ek saath lo (≥ 2 dabbe hon). Tum shuru karte ho; mere paas joker nahi. Dono apni lead badhate hain. Tumhari lead return karo.', sig: 'joker_game(boxes)', one: true,
    sol: c`from functools import lru_cache

def joker_game(boxes):
    @lru_cache(None)
    def lead(i, j, joker, mine):                      # lead of the player to move, for the boxes i … j
        if i > j:
            return 0
        options = [boxes[i] - lead(i + 1, j, joker, not mine), boxes[j] - lead(i, j - 1, joker, not mine)]
        if mine and joker and i < j:
            options.append(boxes[i] + boxes[j] - lead(i + 1, j - 1, False, False))
        return max(options)

    return lead(0, len(boxes) - 1, True, True)`, ref: c`def joker_game(boxes):
    def me(a, k):
        if not a:
            return 0
        o = [a[0] + you(a[1:], k), a[-1] + you(a[:-1], k)]
        if k and len(a) > 1:
            o.append(a[0] + a[-1] + you(a[1:-1], False))
        return max(o)
    def you(a, k):
        if not a:
            return 0
        return min(me(a[1:], k) - a[0], me(a[:-1], k) - a[-1])
    return me(boxes, True)`, n: 30, gen: 'rand_list(R, R.randint(0, 8), 1, 9)', ex: ['joker_game([6, 2, 8, 5]) == 11', 'joker_game([5]) == 5'] }),
  fn({ en: 'Tree with `coins[v]` coins on each vertex. You start at the root 0, walk along edges and want to collect all coins and **come back**; an edge costs 1 each time. But with a one-time **ticket** you may stop anywhere and fly home for free. Return the smallest cost to collect all coins.', hi: 'Tree, har vertex par `coins[v]` sikke. Root 0 se shuru, edges par chalkar saare sikke lekar **wapas** aana hai; edge har baar 1 ka. Par ek baar ke **ticket** se kahin bhi ruk kar muft ghar ja sakte ho. Saare sikke lene ka sabse kam kharcha return karo.', sig: 'collect_and_fly(n, edges, coins)',
    sol: c`def collect_and_fly(n, edges, coins):
    near = [[] for _ in range(n)]
    for a, b in edges:
        near[a].append(b)
        near[b].append(a)
    order, parent, depth = [0], [-1] * n, [0] * n
    for v in order:
        for w in near[v]:
            if w != parent[v]:
                parent[w], depth[w] = v, depth[v] + 1
                order.append(w)
    needed, cost, deepest = [x > 0 for x in coins], 0, 0
    for v in reversed(order[1:]):
        if needed[v]:
            needed[parent[v]] = True
            cost += 2                                 # each needed edge: there and back
            deepest = max(deepest, depth[v])
    return cost - deepest                             # fly home from the deepest place`, ref: c`def collect_and_fly(n, edges, coins):
    goal = frozenset(v for v in range(n) if coins[v])
    s = (0, goal - {0})
    d, q = {s: 0}, [s]
    for v, left in q:
        if not left:
            return d[v, left]
        for a, b in edges:
            for x, y in ((a, b), (b, a)):
                if x == v:
                    t = (y, left - {y})
                    if t not in d:
                        d[t] = d[v, left] + 1
                        q.append(t)`, n: 40, gen: `(lambda t: (*t, [R.choice([0, 0, 1, 5]) for _ in range(t[0])]))(${TREE}(R.randint(1, 8)))`, ex: ['collect_and_fly(4, [(0, 1), (0, 2), (2, 3)], [0, 1, 0, 3]) == 4', 'collect_and_fly(1, [], [5]) == 0'] }),
  fn({ en: 'Return the number of pairs i < j for which the concatenation a[i]a[j] (as digits) is divisible by k. n up to 10⁵, numbers < 10⁹. Remainders per length.', hi: 'i < j pairs ki ginti return karo jinme a[i]a[j] (digits jodkar) k se divide ho. n 10⁵ tak, numbers < 10⁹. Har length ke remainders.', sig: 'glued_pairs(nums, k)',
    sol: c`def glued_pairs(nums, k):
    # count[(size, r)]: earlier numbers x with x * 10^size % k == r
    count, total = {}, 0
    powers = [pow(10, size, k) for size in range(11)]
    for y in nums:
        total += count.get((len(str(y)), -y % k), 0)
        for size in range(1, 11):
            key = (size, y * powers[size] % k)
            count[key] = count.get(key, 0) + 1
    return total`, ref: c`def glued_pairs(nums, k):
    n = len(nums)
    return sum(int(str(nums[i]) + str(nums[j])) % k == 0 for i in range(n) for j in range(i + 1, n))`, gen: '([R.randint(1, 10 ** R.randint(1, 4)) for _ in range(R.randint(1, 10))], R.randint(1, 12))', ex: ['glued_pairs([4, 5, 2], 15) == 1', 'glued_pairs([1, 2, 3], 3) == 1'] }),
  fn({ en: 'The last one. A path is a sequence of rooms; door i leads from room a[i] to room b[i] and is open **only** at the times t with t % period[i] == 0. You are in room 0 at time 0; walking through an open door takes 1, waiting is free. Return the earliest time at which you can be in room n − 1, or −1.', hi: 'Aakhri. Darwaza i room a[i] se b[i] le jaata hai aur **sirf** un times t par khulta hai jab t % period[i] == 0. Time 0 par room 0 mein ho; khule darwaze se guzarne mein 1 lagta hai, intezaar muft. Room n − 1 mein hone ka sabse pehla time ya −1 return karo.', sig: 'timed_doors(n, doors)',
    sol: c`from heapq import heappop, heappush

def timed_doors(n, doors):
    out = [[] for _ in range(n)]
    for a, b, period in doors:
        out[a].append((b, period))
    best, heap = {0: 0}, [(0, 0)]
    while heap:
        t, v = heappop(heap)
        if v == n - 1:
            return t
        if t > best[v]:
            continue
        for w, period in out[v]:
            arrive = -(-t // period) * period + 1        # wait for the next opening; earlier is never worse
            if arrive < best.get(w, float("inf")):
                best[w] = arrive
                heappush(heap, (arrive, w))
    return -1`, ref: c`def timed_doors(n, doors):
    here = {0}
    for t in range(0, 400):
        if n - 1 in here:
            return t
        here |= {b for a, b, p in doors if a in here and t % p == 0}
    return -1`, gen: '(lambda n: (n, [(R.randrange(n), R.randrange(n), R.randint(1, 7)) for _ in range(R.randint(0, 9))]))(R.randint(1, 6))', ex: ['timed_doors(3, [(0, 1, 5), (1, 2, 4), (0, 2, 9)]) == 1', 'timed_doors(2, []) == -1'] }),
);
