// DSA › Search trees › 8. Sorted maps and sorted lists in practice. Original lesson for CodeSeekho.
import { c, p, h, tip, warn, ex, quiz, mcq, out, fn, cls, prog, lesson } from '../kit.js';

export default lesson('sorted-maps', 'Sorted maps in practice: bisect, intervals, rankings', 'Sorted maps practice mein: bisect, intervals, rankings',
  p(`Java has \`TreeMap\`, C++ has \`std::map\`. Python has **no** sorted map in its standard library. What do we do in an exam?

1. **A sorted list plus \`bisect\`**: searching O(log n), inserting O(n). That sounds bad, but the O(n) part only moves memory, which a computer does at several gigabytes per second. Up to about 100 000 elements it's perfectly fine, and it's by far the shortest code.
2. **A dictionary plus a sorted list of its keys**: this is a sorted map.
3. **The package \`sortedcontainers\`** (many judges have it installed): a list of short sorted lists.
4. **Your own tree** from the last lessons, when you need special augmentations or a guarantee.

**The five questions** and their \`bisect\` forms, for a sorted list \`a\`:

| Question | Index |
|---|---|
| smallest element ≥ x | \`bisect_left(a, x)\` |
| smallest element > x | \`bisect_right(a, x)\` |
| largest element < x | \`bisect_left(a, x) - 1\` |
| largest element ≤ x | \`bisect_right(a, x) - 1\` |
| how many with lo ≤ e < hi | \`bisect_left(a, hi) - bisect_left(a, lo)\` |

Always check whether the index is inside the list!`,
    `Java mein \`TreeMap\` hai, C++ mein \`std::map\`. Python ki standard library mein sorted map **nahi** hai. Exam mein kya karein?

1. **Sorted list aur \`bisect\`**: search O(log n), insert O(n). Sunne mein bura, par O(n) hissa sirf memory sarkata hai, jo computer kai gigabytes per second se karta hai. Lagbhag 1,00,000 elements tak bilkul theek, aur code sabse chhota.
2. **Dictionary aur uski keys ki sorted list**: yahi sorted map hai.
3. **Package \`sortedcontainers\`** (kai judges mein hota hai): chhoti sorted lists ki list.
4. **Apna tree** pichle lessons se, jab khaas augmentation ya guarantee chahiye.

**Paanch sawaal** aur unke \`bisect\` roop, sorted list \`a\` ke liye:

| Sawaal | Index |
|---|---|
| x se badi-ya-barabar sabse chhoti | \`bisect_left(a, x)\` |
| x se badi sabse chhoti | \`bisect_right(a, x)\` |
| x se chhoti sabse badi | \`bisect_left(a, x) - 1\` |
| x se chhoti-ya-barabar sabse badi | \`bisect_right(a, x) - 1\` |
| lo ≤ e < hi wali kitni | \`bisect_left(a, hi) - bisect_left(a, lo)\` |

Hamesha jaancho ki index list ke andar hai!`),
  ex('A sorted list of short lists', 'Chhoti lists ki sorted list', c`from bisect import bisect_left, insort

class SortedList:
    """Many short sorted lists in a row. Each operation costs about O(sqrt n)."""
    LOAD = 500

    def __init__(self, items=()):
        items = sorted(items)
        self._parts = [items[i:i + self.LOAD] for i in range(0, len(items), self.LOAD)] or [[]]
        self._size = len(items)

    def __len__(self):
        return self._size

    def _part(self, x):
        """Number of the first part whose last element is >= x."""
        lasts = [part[-1] for part in self._parts if part]
        return min(bisect_left(lasts, x), len(self._parts) - 1)

    def add(self, x):
        i = self._part(x)
        part = self._parts[i]
        insort(part, x)
        self._size += 1
        if len(part) > 2 * self.LOAD:                    # too long: cut it in two
            self._parts[i:i + 1] = [part[:self.LOAD], part[self.LOAD:]]

    def remove(self, x):
        i = self._part(x)
        part = self._parts[i]
        j = bisect_left(part, x)
        if j == len(part) or part[j] != x:
            raise ValueError(x)
        part.pop(j)
        self._size -= 1
        if not part and len(self._parts) > 1:
            self._parts.pop(i)

    def __getitem__(self, k):
        for part in self._parts:
            if k < len(part):
                return part[k]
            k -= len(part)
        raise IndexError("no such position")

import random
R = random.Random(1)
s = SortedList()
for _ in range(20000):
    s.add(R.randrange(10 ** 6))
median = s[len(s) // 2]
s.remove(median)
print(len(s), median, s[len(s) // 2] >= median)`,
    `- One long list would move up to 20 000 elements per insert; here only up to 1000 in one part.
- The parts are never empty and never longer than 1000: so there are few parts, and finding the right one is quick.
- This is the idea behind the popular package \`sortedcontainers\`. Keep it as a template for contests.`,
    `- Ek lambi list har insert par 20 000 elements tak sarkati; yahan ek part mein sirf 1000 tak.
- Parts kabhi khaali nahi aur kabhi 1000 se lambe nahi: isliye parts kam hain aur sahi part jaldi milta hai.
- Mashhoor package \`sortedcontainers\` ke peeche yahi idea hai. Contests ke liye template ki tarah rakho.`),

  h('Keeping only the best offers', 'Sirf sabse acche offers rakhna'),
  p(`A shop sells phones with a (price, speed). An offer that is more expensive **and** not faster than another one is useless: we say it is *dominated*. The offers that nobody dominates are called the **maxima set** (or Pareto front). Sorted by price, their speeds increase too: a staircase.

So a sorted map price → speed answers "the fastest phone for at most x rupees" with one search (largest price ≤ x). A new offer (c, p):

1. Find the best offer with price ≤ c. If its speed is ≥ p: the new one is dominated, forget it.
2. Otherwise insert it, and delete its successors as long as their speed is ≤ p.

Each offer is deleted at most once, so all updates together cost only O(n log n). The same picture helps in machine learning when you compare models by size and accuracy.`,
    `Dukaan phones bechti hai: (price, speed). Jo offer kisi doosre se mehnga ho **aur** tez na ho, bekaar hai: hum kehte hain wo *dominated* hai. Jinhe koi dominate nahi karta unka set **maxima set** (ya Pareto front) kehlata hai. Price se sorted karo to unki speeds bhi badhti hain: seedhi jaisa.

To sorted map price → speed "x rupaye tak ka sabse tez phone" ek khoj mein batata hai (x se chhoti-ya-barabar sabse badi price). Naya offer (c, p):

1. Price ≤ c wala sabse accha offer dhoondho. Uski speed ≥ p ho: naya dominated hai, bhool jao.
2. Warna insert karo, aur uske baad waalon ko tab tak hatao jab tak unki speed ≤ p ho.

Har offer zyada se zyada ek baar hat-ta hai, yaani saare updates milkar sirf O(n log n). Machine learning mein models ko size aur accuracy se compare karte waqt yahi tasveer kaam aati hai.`),
  tip(`Need the median or the k-th element while numbers come and go? A sorted list with \`insort\` and \`pop(bisect_left(…))\` is three lines, and fast enough for windows of up to about 10 000 numbers.`,
    `Numbers aate-jaate rahen aur median ya k-va element chahiye? \`insort\` aur \`pop(bisect_left(…))\` wali sorted list teen lines hai, aur lagbhag 10 000 numbers tak ki windows ke liye kaafi tez.`),
  warn(`\`insort\` on a list of tuples compares the second entries when the first are equal. If those can't be compared (for example dictionaries), you get a \`TypeError\`. Add a running number as the second entry.`,
    `Tuples ki list par \`insort\` pehli entries barabar ho to doosri compare karta hai. Wo compare na ho sakein (jaise dictionaries) to \`TypeError\`. Doosri entry mein chalta number rakho.`),

  quiz(
    mcq('Why is a hash table no good for a sorted map?', 'Hash table sorted map ke liye accha kyun nahi?', [['It scatters neighbouring keys on purpose; the next larger key could be anywhere', 'Wo padosi keys ko jaanbujhkar bikherta hai; agli badi key kahin bhi ho sakti hai'], ['It is too slow for searching', 'Search ke liye bahut dheema hai'], ['Keys must be numbers', 'Keys numbers honi chahiye']], 0, 'All order questions need a look at all buckets.', 'Kram ke har sawaal ke liye saare buckets dekhne padte.'),
    mcq('A sorted table (list) holds 2n entries. We delete n of them, always the first. Total time?', 'Sorted table (list) mein 2n entries. Hum n delete karte hain, hamesha pehli. Kul time?', ['O(n²)', 'O(n log n)', 'O(n)', 'O(log n)'], 0, 'Every deletion moves at least n entries.', 'Har deletion kam se kam n entries sarkati hai.'),
    mcq('Binary search written as `if a[mid] < k: search(mid + 1, high) else: search(low, mid - 1)`, returning `high + 1` at the end. For a list **with duplicates** it returns…', '`if a[mid] < k: search(mid + 1, high) else: search(low, mid - 1)` wala binary search, ant mein `high + 1`. **Duplicates** wali list par kya deta hai?', [['the leftmost index with a[i] ≥ k, always', 'hamesha a[i] ≥ k wala sabse left index'], ['any index with a[i] == k', 'a[i] == k wala koi bhi index'], ['a wrong index', 'galat index']], 0, 'It never stops early: everything left of low is < k, everything right of high is ≥ k. The version that returns at `a[mid] == k` finds just any of the equal ones. Without duplicates both give the same.', 'Ye beech mein nahi rukta: low ke left mein sab < k, high ke right mein sab ≥ k. `a[mid] == k` par rukne wala version barabar mein se koi bhi deta hai. Duplicates na ho to dono same.'),
    mcq('n offers arrive, each one cheaper **and** slower than the one before. How big is the maxima set at the end?', 'n offers aate hain, har ek pichle se sasta **aur** dheema. Ant mein maxima set kitna bada?', ['n', '1', 'log n', '0'], 0, 'Nobody dominates anybody: all stay.', 'Koi kisi ko dominate nahi karta: sab rehte hain.'),
    mcq('… and if each one is cheaper and **faster** than the one before?', '… aur agar har ek pichle se sasta aur **tez** ho?', ['1', 'n', 'log n', '2'], 0, 'Each new offer throws out the only one that was left.', 'Har naya offer bache hue akele offer ko bahar kar deta hai.'),
    mcq('Which structure answers "whose birthday is today?" **and** "who is next?" quickly?', '"Aaj kiska birthday hai?" **aur** "agla kaun?" kaunsa structure jaldi batata hai?', [['A sorted (multi)map from date to names', 'Date se naam ka sorted (multi)map'], ['A dictionary name → date', 'Dictionary naam → date'], ['A stack', 'Stack']], 0, 'Equal dates need several names under one key.', 'Barabar dates ke liye ek key ke neeche kai naam chahiye.'),
  ),

  h('Practice: sorted maps', 'Practice: sorted maps'),
  cls({ name: 'SortedTable', en: '**A sorted map from two parallel lists.** `set(k, v)`, `get(k)` (`KeyError`), `delete(k)` (`KeyError`), `size()`, `first()`, `last()`, `find_ge(k)`, `find_gt(k)`, `find_lt(k)`, `find_le(k)` → `(key, value)` or None, `range(a, b)` → pairs with a ≤ key < b, `keys_down()`. Write your own binary search (no `bisect`).', hi: '**Do parallel lists se sorted map.** `set(k, v)`, `get(k)` (`KeyError`), `delete(k)` (`KeyError`), `size()`, `first()`, `last()`, `find_ge(k)`, `find_gt(k)`, `find_lt(k)`, `find_le(k)` → `(key, value)` ya None, `range(a, b)` → a ≤ key < b wale pairs, `keys_down()`. Apna binary search likho (`bisect` nahi).', forbid: ['bisect', 'sorted', 'sort'],
    starter: c`class SortedTable:
    def __init__(self):
        self._keys, self._values = [], []

    def _index(self, k):
        """Smallest index i with keys[i] >= k (perhaps len)."""
        pass
`,
    sol: c`class SortedTable:
    def __init__(self):
        self._keys, self._values = [], []

    def _index(self, k):
        low, high = 0, len(self._keys)
        while low < high:
            mid = (low + high) // 2
            if self._keys[mid] < k:
                low = mid + 1
            else:
                high = mid
        return low

    def _has(self, i, k):
        return i < len(self._keys) and self._keys[i] == k

    def set(self, k, v):
        i = self._index(k)
        if self._has(i, k):
            self._values[i] = v
        else:
            self._keys.insert(i, k)
            self._values.insert(i, v)

    def get(self, k):
        i = self._index(k)
        if not self._has(i, k):
            raise KeyError(k)
        return self._values[i]

    def delete(self, k):
        i = self._index(k)
        if not self._has(i, k):
            raise KeyError(k)
        self._keys.pop(i)
        self._values.pop(i)

    def size(self):
        return len(self._keys)

    def _pair(self, i):
        return (self._keys[i], self._values[i]) if 0 <= i < len(self._keys) else None

    def first(self):
        return self._pair(0)

    def last(self):
        return self._pair(len(self._keys) - 1)

    def find_ge(self, k):
        return self._pair(self._index(k))

    def find_gt(self, k):
        i = self._index(k)
        return self._pair(i + self._has(i, k))

    def find_lt(self, k):
        return self._pair(self._index(k) - 1)

    def find_le(self, k):
        i = self._index(k)
        return self._pair(i if self._has(i, k) else i - 1)

    def range(self, a, b):
        i, j = self._index(a), self._index(b)
        return list(zip(self._keys[i:j], self._values[i:j]))

    def keys_down(self):
        return self._keys[::-1]`,
    ops: '[[(), ("first",), ("set", 5, "e"), ("set", 2, "b"), ("set", 9, "i"), ("find_ge", 5), ("find_gt", 5), ("find_lt", 5), ("find_le", 4), ("find_ge", 10), ("find_lt", 2), ("range", 2, 9), ("get", 4), ("delete", 5), ("delete", 5), ("last",), ("keys_down",), ("size",)]]',
    gen: '[()] + [R.choice([("set", R.randint(0, 15), i), ("set", R.randint(0, 15), i), ("set", R.randint(0, 15), i), ("delete", R.randint(0, 15)), ("get", R.randint(0, 15)), ("find_ge", R.randint(0, 16)), ("find_gt", R.randint(0, 16)), ("find_lt", R.randint(0, 16)), ("find_le", R.randint(0, 16)), ("range", R.randint(0, 8), R.randint(5, 16))]) for i in range(35)] + [("keys_down",), ("size",)]' }),
  cls({ name: 'LinkedSortedMap', en: 'The same with a **sorted doubly linked list** (header and trailer nodes): `set(k, v)`, `get(k)` (`KeyError`), `delete(k)` (`KeyError`), `first()`, `last()` in O(1), `find_ge(k)`, `items()`, `items_down()`. All searches are O(n) here: feel the difference to a table.', hi: 'Wahi **sorted doubly linked list** se (header aur trailer nodes): `set(k, v)`, `get(k)` (`KeyError`), `delete(k)` (`KeyError`), O(1) mein `first()`, `last()`, `find_ge(k)`, `items()`, `items_down()`. Yahan saari khojen O(n) hain: table se farak mehsoos karo.', forbid: ['sorted', 'bisect'],
    starter: c`class LinkedSortedMap:
    class _Node:
        def __init__(self, key, value):
            self.key, self.value, self.prev, self.next = key, value, None, None

    def __init__(self):
        self._head, self._tail = self._Node(None, None), self._Node(None, None)
        self._head.next, self._tail.prev = self._tail, self._head
`,
    sol: c`class LinkedSortedMap:
    class _Node:
        def __init__(self, key, value):
            self.key, self.value, self.prev, self.next = key, value, None, None

    def __init__(self):
        self._head, self._tail = self._Node(None, None), self._Node(None, None)
        self._head.next, self._tail.prev = self._tail, self._head

    def _at_least(self, k):
        """The first node with a key >= k (perhaps the trailer)."""
        node = self._head.next
        while node is not self._tail and node.key < k:
            node = node.next
        return node

    def _exact(self, k):
        node = self._at_least(k)
        if node is self._tail or node.key != k:
            raise KeyError(k)
        return node

    def set(self, k, v):
        node = self._at_least(k)
        if node is not self._tail and node.key == k:
            node.value = v
            return
        new = self._Node(k, v)
        new.prev, new.next = node.prev, node
        node.prev.next = new
        node.prev = new

    def get(self, k):
        return self._exact(k).value

    def delete(self, k):
        node = self._exact(k)
        node.prev.next, node.next.prev = node.next, node.prev

    def _pair(self, node):
        return None if node in (self._head, self._tail) else (node.key, node.value)

    def first(self):
        return self._pair(self._head.next)

    def last(self):
        return self._pair(self._tail.prev)

    def find_ge(self, k):
        return self._pair(self._at_least(k))

    def items(self):
        out, node = [], self._head.next
        while node is not self._tail:
            out.append((node.key, node.value))
            node = node.next
        return out

    def items_down(self):
        out, node = [], self._tail.prev
        while node is not self._head:
            out.append((node.key, node.value))
            node = node.prev
        return out`,
    ops: '[[(), ("first",), ("set", 5, "e"), ("set", 2, "b"), ("set", 9, "i"), ("set", 5, "E"), ("find_ge", 6), ("find_ge", 10), ("delete", 2), ("delete", 2), ("first",), ("last",), ("items_down",)]]',
    gen: '[()] + [R.choice([("set", R.randint(0, 12), i), ("set", R.randint(0, 12), i), ("delete", R.randint(0, 12)), ("get", R.randint(0, 12)), ("find_ge", R.randint(0, 13)), ("first",), ("last",)]) for i in range(25)] + [("items",), ("items_down",)]' }),
  fn({ en: 'A search table with **duplicates**: `table` is a list of (key, value) sorted by key. Return all values with key k in O(log n + s): one binary search, then walk.', hi: '**Duplicates** wala search table: `table` (key, value) ki list, key se sorted. Key k ki saari values O(log n + s) mein return karo: ek binary search, phir chalo.', sig: 'values_for(table, k)',
    sol: c`def values_for(table, k):
    low, high = 0, len(table)
    while low < high:                         # leftmost index with key >= k
        mid = (low + high) // 2
        if table[mid][0] < k:
            low = mid + 1
        else:
            high = mid
    out = []
    while low < len(table) and table[low][0] == k:
        out.append(table[low][1])
        low += 1
    return out`, ref: c`def values_for(table, k):
    return [v for key, v in table if key == k]`, gen: '(sorted([(R.randint(0, 5), i) for i in range(R.randint(0, 12))]), R.randint(0, 5))', ex: ['values_for([(1, "a"), (3, "b"), (3, "c"), (7, "d")], 3) == ["b", "c"]'] }),
  fn({ en: 'Each row of a grid starts with some 1s, followed only by 0s. Return the number of 1s in O(rows · log columns).', hi: 'Grid ki har row kuch 1s se shuru hoti hai, phir sirf 0s. 1s ki ginti O(rows · log columns) mein return karo.', sig: 'count_leading_ones(grid)', one: true,
    sol: c`def count_leading_ones(grid):
    total = 0
    for row in grid:
        low, high = 0, len(row)
        while low < high:                  # first index with a 0
            mid = (low + high) // 2
            if row[mid]:
                low = mid + 1
            else:
                high = mid
        total += low
    return total`, ref: c`def count_leading_ones(grid):
    return sum(map(sum, grid))`, gen: '(lambda w: [(lambda k: [1] * k + [0] * (w - k))(R.randint(0, w)) for _ in range(R.randint(1, 6))])(R.randint(1, 9))', ex: ['count_leading_ones([[1, 1, 0], [0, 0, 0], [1, 1, 1]]) == 5'] }),

  h('Practice: the best offers', 'Practice: sabse acche offers'),
  fn({ en: 'Return the **maxima set** of the (cost, performance) pairs, sorted by cost: a pair is out if another pair has cost ≤ and performance ≥ (and is not identical); identical pairs count once. O(n log n).', hi: '(cost, performance) pairs ka **maxima set**, cost se sorted, return karo: pair bahar hai agar kisi doosre ka cost ≤ aur performance ≥ ho (aur wo same na ho); same pairs ek baar. O(n log n).', sig: 'pareto_front(pairs)', one: true,
    sol: c`def pareto_front(pairs):
    front = []
    for cost, perf in sorted(pairs, key=lambda x: (x[0], -x[1])):
        if not front or perf > front[-1][1]:      # better than everything cheaper
            front.append((cost, perf))
    return front`, ref: c`def pareto_front(pairs):
    s = set(map(tuple, pairs))
    return sorted(x for x in s if not any(y != x and y[0] <= x[0] and y[1] >= x[1] for y in s))`, gen: '[(R.randint(1, 10), R.randint(1, 10)) for _ in range(R.randint(0, 9))]', ex: ['pareto_front([(3, 5), (1, 2), (4, 4), (2, 5), (6, 9)]) == [(1, 2), (2, 5), (6, 9)]'] }),
  cls({ name: 'OfferBoard', en: '**The maxima set online.** `add(cost, perf)` → True if the offer is kept, False if it is dominated (a dominated old offer disappears); `best(budget)` → `(cost, perf)` with the highest performance for cost ≤ budget, or None; `offers()` → all kept offers, sorted. An offer equal to a kept one counts as dominated.', hi: '**Maxima set online.** `add(cost, perf)` → offer rakha gaya to True, dominated ho to False (dominated purana offer gayab); `best(budget)` → cost ≤ budget mein sabse zyada performance wala `(cost, perf)`, ya None; `offers()` → saare rakhe offers, sorted. Rakhe hue ke barabar offer dominated gina jaata hai.',
    starter: c`from bisect import bisect_left, bisect_right

class OfferBoard:
    def __init__(self):
        self._costs, self._perfs = [], []
`,
    sol: c`from bisect import bisect_left, bisect_right

class OfferBoard:
    def __init__(self):
        self._costs, self._perfs = [], []

    def add(self, cost, perf):
        i = bisect_right(self._costs, cost)            # offers [0:i] cost at most as much
        if i and self._perfs[i - 1] >= perf:
            return False
        j = bisect_left(self._costs, cost)             # an offer with equal cost is worse now
        i = j
        while j < len(self._costs) and self._perfs[j] <= perf:
            j += 1                                     # more expensive and not better
        self._costs[i:j], self._perfs[i:j] = [cost], [perf]
        return True

    def best(self, budget):
        i = bisect_right(self._costs, budget)
        return (self._costs[i - 1], self._perfs[i - 1]) if i else None

    def offers(self):
        return list(zip(self._costs, self._perfs))`,
    ops: '[[(), ("best", 10), ("add", 5, 5), ("add", 8, 9), ("add", 6, 4), ("best", 7), ("add", 3, 6), ("offers",), ("add", 1, 9), ("offers",), ("best", 0)]]',
    gen: '[()] + [R.choice([("add", R.randint(1, 15), R.randint(1, 15)), ("add", R.randint(1, 15), R.randint(1, 15)), ("best", R.randint(0, 16))]) for _ in range(25)] + [("offers",)]' }),
  cls({ name: 'Birthdays', en: 'Dates are texts `"MM-DD"`. `add(name, date)` (each name once), `on(date)` → alphabetical list of names, `next_after(date)` → `(date, names)` of the next birthday strictly after this date; after December it goes on in January (None if the calendar is empty). `remove(name)`.', hi: 'Dates `"MM-DD"` text hain. `add(name, date)` (har naam ek baar), `on(date)` → naamon ki alphabet list, `next_after(date)` → is date ke baad (strictly) agle birthday ka `(date, names)`; December ke baad January se aage (calendar khaali ho to None). `remove(name)`.',
    starter: c`class Birthdays:
    def __init__(self):
        pass
`,
    sol: c`from bisect import bisect_left, bisect_right, insort

class Birthdays:
    def __init__(self):
        self._dates = []                 # sorted, each date once
        self._names = {}                 # date -> sorted names
        self._date_of = {}

    def add(self, name, date):
        if date not in self._names:
            insort(self._dates, date)
            self._names[date] = []
        insort(self._names[date], name)
        self._date_of[name] = date

    def remove(self, name):
        date = self._date_of.pop(name)
        names = self._names[date]
        names.remove(name)
        if not names:
            del self._names[date]
            self._dates.pop(bisect_left(self._dates, date))

    def on(self, date):
        return self._names.get(date, [])[:]

    def next_after(self, date):
        if not self._dates:
            return None
        i = bisect_right(self._dates, date) % len(self._dates)      # wraps around the year
        found = self._dates[i]
        return found, self._names[found][:]`,
    ops: '[[(), ("next_after", "01-01"), ("add", "Asha", "03-14"), ("add", "Ravi", "11-02"), ("add", "Bala", "03-14"), ("on", "03-14"), ("on", "05-05"), ("next_after", "03-14"), ("next_after", "11-02"), ("remove", "Asha"), ("next_after", "12-31"), ("remove", "Bala"), ("next_after", "12-31")]]',
    gen: '(lambda names: [()] + [("add", n, f"{R.randint(1, 4):02d}-{R.randint(1, 5):02d}") for n in names] + [R.choice([("on", f"{R.randint(1, 4):02d}-{R.randint(1, 5):02d}"), ("next_after", f"{R.randint(1, 5):02d}-{R.randint(1, 5):02d}")]) for _ in range(6)] + [("remove", n) for n in names[:2]] + [("next_after", "02-03"), ("next_after", "12-31")])(R.sample(["Asha", "Ravi", "Bala", "Neha", "Omi", "Tara", "Zoya"], R.randint(2, 7)))' }),

  h('Practice: windows and rankings', 'Practice: windows aur rankings'),
  fn({ en: 'Return the median of every window of length k (float; for even k the mean of the two middle numbers).', hi: 'k length ki har window ka median return karo (float; k even ho to beech ke do ka ausat).', sig: 'window_medians(nums, k)', big: '([R.randint(0, 10 ** 6) for _ in range(20000)], 1001)', limit: 3,
    sol: c`from bisect import bisect_left, insort

def window_medians(nums, k):
    window, out = sorted(nums[:k - 1]), []
    for i in range(k - 1, len(nums)):
        insort(window, nums[i])
        out.append((window[k // 2] + window[(k - 1) // 2]) / 2)
        window.pop(bisect_left(window, nums[i - k + 1]))
    return out`, ref: c`def window_medians(nums, k):
    from statistics import median
    return [float(median(nums[i:i + k])) for i in range(len(nums) - k + 1)]`, gen: '(lambda a: (a, R.randint(1, len(a))))([R.randint(-9, 9) for _ in range(R.randint(1, 12))])', ex: ['window_medians([-1, -7, -1, -5, 4], 2) == [-4.0, -4.0, -3.0, -0.5]', 'window_medians([-5, -1, 0], 2) == [-3.0, -0.5]'] }),
  fn({ en: 'Insert the numbers one after the other into a sorted list. Each insertion costs min(how many are strictly smaller, how many are strictly larger) at that moment. Return the total cost modulo 10⁹ + 7.', hi: 'Numbers ek-ek karke sorted list mein daalo. Har insert ka kharcha us waqt min(kitne strictly chhote, kitne strictly bade). Kul kharcha 10⁹ + 7 modulo return karo.', sig: 'insertion_cost(nums)', one: true,
    sol: c`from bisect import bisect_left, bisect_right

def insertion_cost(nums):
    row, cost = [], 0
    for x in nums:
        i, j = bisect_left(row, x), bisect_right(row, x)
        cost += min(i, len(row) - j)
        row.insert(j, x)
    return cost % (10 ** 9 + 7)`, ref: c`def insertion_cost(nums):
    return sum(min(sum(y < x for y in nums[:i]), sum(y > x for y in nums[:i])) for i, x in enumerate(nums)) % (10 ** 9 + 7)`, gen: '[R.randint(1, 8) for _ in range(R.randint(1, 12))]', ex: ['insertion_cost([5, 1, 7, 6, 8, 2, 7, 2, 2, 5, 5, 3]) == 17', 'insertion_cost([7, 8, 6, 3, 6, 1, 5, 5]) == 5'] }),
  fn({ en: 'Count the pairs i < j with a[i] − a[j] ≤ b[i] − b[j] + diff. (Rewrite it with c = a − b.)', hi: 'i < j wale pairs gino jinme a[i] − a[j] ≤ b[i] − b[j] + diff. (c = a − b se dobara likho.)', sig: 'count_pairs_diff(a, b, diff)',
    sol: c`from bisect import bisect_right, insort

def count_pairs_diff(a, b, diff):
    seen, count = [], 0
    for x, y in zip(a, b):
        c = x - y
        count += bisect_right(seen, c + diff)      # earlier values at most c + diff
        insort(seen, c)
    return count`, ref: c`def count_pairs_diff(a, b, diff):
    n = len(a)
    return sum(a[i] - a[j] <= b[i] - b[j] + diff for j in range(n) for i in range(j))`, gen: '(lambda n: ([R.randint(-5, 5) for _ in range(n)], [R.randint(-5, 5) for _ in range(n)], R.randint(-4, 4)))(R.randint(1, 10))', ex: ['count_pairs_diff([-2, 5, 2, 0, 2, 2], [0, -5, -4, 1, 2, 1], -1) == 8', 'count_pairs_diff([5, -4, 1], [0, 1, -3], 1) == 2'] }),
  fn({ en: 'Soldiers in a row have different ratings. Count the triples i < j < k with strictly increasing or strictly decreasing ratings. For each middle j you need: smaller/larger on the left/right. O(n log n).', hi: 'Line mein soldiers ki alag ratings. i < j < k wale triples gino jinki ratings strictly badhti ya strictly ghatti hon. Har beech wale j ke liye chahiye: left/right mein chhote/bade. O(n log n).', sig: 'count_teams(rating)', one: true,
    sol: c`from bisect import bisect_left, insort

def count_teams(rating):
    left, right, teams = [], sorted(rating), 0
    for x in rating:
        right.pop(bisect_left(right, x))
        a, b = bisect_left(left, x), bisect_left(right, x)      # smaller ones on both sides
        teams += a * (len(right) - b) + (len(left) - a) * b
        insort(left, x)
    return teams`, ref: c`from itertools import combinations
def count_teams(r):
    return sum(a < b < c or a > b > c for a, b, c in combinations(r, 3))`, gen: 'R.sample(range(40), R.randint(3, 10))', ex: ['count_teams([13, 31, 35, 34, 15, 25, 17, 18, 36, 27]) == 39', 'count_teams([17, 32, 2, 5, 7, 30, 23]) == 8'] }),
  fn({ en: 'a and b are permutations of 0…n−1. Count the triples of values (x, y, z) that appear in this order (not necessarily next to each other) in **both**.', hi: 'a aur b, 0…n−1 ke permutations hain. Values ke triples (x, y, z) gino jo **dono** mein isi kram mein (zaroori nahi paas-paas) aate hain.', sig: 'good_triplets(a, b)',
    sol: c`from bisect import bisect_left, insort

def good_triplets(a, b):
    n, place = len(a), {v: i for i, v in enumerate(b)}
    seen, count = [], 0                      # places in b of the values already met in a
    for i, v in enumerate(a):
        p = place[v]
        before = bisect_left(seen, p)        # before v in both
        after = (n - 1 - p) - (i - before)   # after p in b, minus those that came earlier in a
        count += before * after
        insort(seen, p)
    return count`, ref: c`from itertools import combinations
def good_triplets(a, b):
    p = {v: i for i, v in enumerate(b)}
    return sum(p[x] < p[y] < p[z] for x, y, z in combinations(a, 3))`, gen: '(lambda n: (R.sample(range(n), n), R.sample(range(n), n)))(R.randint(3, 9))', ex: ['good_triplets([0, 5, 3, 1, 6, 2, 4], [0, 3, 5, 1, 4, 6, 2]) == 21', 'good_triplets([2, 1, 3, 0], [0, 1, 3, 2]) == 0'] }),
  fn({ en: '`rooms` contains `[id, size]`. For every query `[wanted, min_size]` return the id of a room with size ≥ min_size that is closest to `wanted` (ties: smaller id), or −1. Answer the queries offline, sorted by decreasing min_size.', hi: '`rooms` mein `[id, size]`. Har query `[wanted, min_size]` ke liye size ≥ min_size wale us room ka id return karo jo `wanted` ke sabse paas ho (barabari: chhota id), ya −1. Queries offline, ghatte min_size ke kram mein hal karo.', sig: 'closest_room(rooms, queries)',
    sol: c`from bisect import bisect_left, insort

def closest_room(rooms, queries):
    rooms = sorted(rooms, key=lambda r: -r[1])
    ids, k, answer = [], 0, [-1] * len(queries)
    for q in sorted(range(len(queries)), key=lambda q: -queries[q][1]):
        wanted, need = queries[q]
        while k < len(rooms) and rooms[k][1] >= need:       # these rooms are big enough now
            insort(ids, rooms[k][0])
            k += 1
        i = bisect_left(ids, wanted)
        near = ids[max(0, i - 1):i + 1]
        if near:
            answer[q] = min(near, key=lambda x: (abs(x - wanted), x))
    return answer`, ref: c`def closest_room(rooms, queries):
    return [min((r for r, s in rooms if s >= m), key=lambda r: (abs(r - w), r), default=-1) for w, m in queries]`, gen: '([[i, R.randint(1, 9)] for i in R.sample(range(1, 30), R.randint(1, 7))], [[R.randint(1, 30), R.randint(1, 10)] for _ in range(4)])', ex: ['closest_room([[8, 8]], [[15, 2], [9, 5], [27, 2], [15, 4]]) == [8, 8, 8, 8]', 'closest_room([[9, 6]], [[27, 6], [8, 9], [29, 7], [5, 3]]) == [9, -1, -1, 9]'] }),
  fn({ en: '`bulbs[i]` is the number of the bulb switched on on day i + 1. Return the first day on which there are two shining bulbs with exactly k dark bulbs between them, or −1.', hi: '`bulbs[i]` din i + 1 par jalne wale bulb ka number. Pehla din return karo jab do jalte bulbs ke beech bilkul k bujhe bulbs hon, ya −1.', sig: 'k_empty_slots(bulbs, k)',
    sol: c`from bisect import bisect_left

def k_empty_slots(bulbs, k):
    shining = []
    for day, b in enumerate(bulbs, 1):
        i = bisect_left(shining, b)
        if i and b - shining[i - 1] == k + 1:
            return day
        if i < len(shining) and shining[i] - b == k + 1:
            return day
        shining.insert(i, b)
    return -1`, gen: '(lambda n: (R.sample(range(1, n + 1), n), R.randint(0, 3)))(R.randint(1, 9))', ex: ['k_empty_slots([4, 5, 1, 7, 2, 9, 8, 6, 3], 1) == 4', 'k_empty_slots([6, 3, 1, 5, 7, 2, 4], 3) == -1'] }),
  cls({ name: 'SORTracker', en: '`add(name, score)`; `get()` returns the name of the i-th best place at its i-th call. Better = higher score, for ties the alphabetically smaller name.', hi: '`add(name, score)`; `get()` apni i-vi call par i-ve sabse acche sthaan ka naam deta hai. Behtar = zyada score, barabari mein alphabet se chhota naam.',
    starter: c`class SORTracker:
    def __init__(self):
        pass

    def add(self, name, score):
        pass

    def get(self):
        pass
`,
    sol: c`from bisect import insort

class SORTracker:
    def __init__(self):
        self._places, self._calls = [], 0

    def add(self, name, score):
        insort(self._places, (-score, name))

    def get(self):
        self._calls += 1
        return self._places[self._calls - 1][1]`,
    ops: '[[(), (\'add\', \'kochi\', 2), (\'add\', \'agra\', 5), (\'get\',), (\'add\', \'goa\', 1), (\'add\', \'leh\', 1), (\'get\',), (\'add\', \'ujjain\', 5)]]', gen: '(lambda names: [()] + [x for i, n in enumerate(names) for x in [("add", n, R.randint(1, 5))] + ([("get",)] if i % 2 else [])])(R.sample(["agra", "puri", "ooty", "goa", "leh", "manali", "kochi", "ujjain", "jaipur", "gaya"], R.randint(2, 10)))' }),
  cls({ name: 'StockPrice', en: '`update(time, price)` (also corrects an old time); `current()` → price at the latest time; `maximum()`, `minimum()` of the present prices.', hi: '`update(time, price)` (purane time ko bhi sudhaarta hai); `current()` → sabse naye time ki price; abhi ki prices ka `maximum()`, `minimum()`.',
    starter: c`class StockPrice:
    def __init__(self):
        pass
`,
    sol: c`from bisect import bisect_left, insort

class StockPrice:
    def __init__(self):
        self._price, self._latest, self._sorted = {}, 0, []

    def update(self, time, price):
        if time in self._price:                          # a correction: the old price goes
            self._sorted.pop(bisect_left(self._sorted, self._price[time]))
        self._price[time] = price
        insort(self._sorted, price)
        self._latest = max(self._latest, time)

    def current(self):
        return self._price[self._latest]

    def maximum(self):
        return self._sorted[-1]

    def minimum(self):
        return self._sorted[0]`,
    ops: '[[(), (\'update\', 1, 5), (\'minimum\',), (\'current\',), (\'update\', 2, 6), (\'update\', 2, 13), (\'update\', 4, 14), (\'current\',), (\'update\', 6, 5), (\'minimum\',), (\'update\', 2, 13), (\'current\',), (\'maximum\',), (\'maximum\',), (\'update\', 9, 16), (\'current\',), (\'maximum\',), (\'update\', 9, 10), (\'current\',), (\'update\', 3, 15), (\'minimum\',), (\'update\', 1, 17), (\'current\',), (\'minimum\',), (\'update\', 2, 12), (\'maximum\',), (\'update\', 6, 18)]]', gen: '[(), ("update", 1, 5)] + [R.choice([("update", R.randint(1, 9), R.randint(1, 20)), ("update", R.randint(1, 9), R.randint(1, 20)), ("current",), ("maximum",), ("minimum",)]) for _ in range(25)]' }),
  cls({ name: 'NumberContainers', en: '`change(index, number)` puts the number at the index (replacing the old one); `find(number)` → smallest index that holds the number, or −1.', hi: '`change(index, number)` index par number rakhta hai (purane ki jagah); `find(number)` → sabse chhota index jisme ye number hai, ya −1.',
    starter: c`class NumberContainers:
    def __init__(self):
        pass

    def change(self, index, number):
        pass

    def find(self, number):
        pass
`,
    sol: c`from bisect import bisect_left, insort
from collections import defaultdict

class NumberContainers:
    def __init__(self):
        self._at, self._places = {}, defaultdict(list)

    def change(self, index, number):
        if index in self._at:
            old = self._places[self._at[index]]
            old.pop(bisect_left(old, index))
        self._at[index] = number
        insort(self._places[number], index)

    def find(self, number):
        places = self._places[number]
        return places[0] if places else -1`,
    ops: '[[(), (\'change\', 1, 2), (\'find\', 1), (\'change\', 8, 3), (\'change\', 2, 3), (\'change\', 7, 2), (\'change\', 4, 1), (\'find\', 3), (\'change\', 4, 2), (\'change\', 7, 2), (\'find\', 5), (\'change\', 7, 1), (\'find\', 1), (\'change\', 7, 4), (\'find\', 4), (\'change\', 4, 4), (\'find\', 4), (\'find\', 4), (\'change\', 5, 1), (\'find\', 1), (\'change\', 6, 3), (\'change\', 3, 3), (\'change\', 1, 4), (\'change\', 5, 2), (\'find\', 5), (\'change\', 1, 3)]]', gen: '[()] + [R.choice([("change", R.randint(1, 8), R.randint(1, 4)), ("change", R.randint(1, 8), R.randint(1, 4)), ("find", R.randint(1, 5))]) for _ in range(25)]' }),
  cls({ name: 'FoodRatings', en: '`FoodRatings(foods, cuisines, ratings)`; `change_rating(food, rating)`; `highest_rated(cuisine)` → the food with the highest rating (ties: alphabetically smallest).', hi: '`FoodRatings(foods, cuisines, ratings)`; `change_rating(food, rating)`; `highest_rated(cuisine)` → sabse zyada rating wala khana (barabari: alphabet mein sabse chhota).',
    starter: c`class FoodRatings:
    def __init__(self, foods, cuisines, ratings):
        pass

    def change_rating(self, food, rating):
        pass

    def highest_rated(self, cuisine):
        pass
`,
    sol: c`from bisect import bisect_left, insort
from collections import defaultdict

class FoodRatings:
    def __init__(self, foods, cuisines, ratings):
        self._kind, self._rating = dict(zip(foods, cuisines)), dict(zip(foods, ratings))
        self._order = defaultdict(list)                  # cuisine -> sorted (-rating, food)
        for food in foods:
            insort(self._order[self._kind[food]], (-self._rating[food], food))

    def change_rating(self, food, rating):
        row = self._order[self._kind[food]]
        row.pop(bisect_left(row, (-self._rating[food], food)))
        self._rating[food] = rating
        insort(row, (-rating, food))

    def highest_rated(self, cuisine):
        return self._order[cuisine][0][1]`,
    ops: '[[([\'dosa\', \'idli\', \'vada\', \'momo\', \'roti\'], [\'south\', \'south\', \'south\', \'north\', \'north\'], [2, 4, 2, 2, 5]), (\'change_rating\', \'idli\', 6), (\'highest_rated\', \'south\'), (\'change_rating\', \'vada\', 2), (\'change_rating\', \'vada\', 5), (\'change_rating\', \'dosa\', 1), (\'change_rating\', \'dosa\', 5), (\'highest_rated\', \'south\'), (\'highest_rated\', \'north\'), (\'change_rating\', \'vada\', 5), (\'highest_rated\', \'south\'), (\'highest_rated\', \'south\'), (\'change_rating\', \'idli\', 2), (\'highest_rated\', \'south\'), (\'change_rating\', \'roti\', 1), (\'change_rating\', \'roti\', 2), (\'change_rating\', \'idli\', 2)]]', gen: '[(["dosa", "idli", "vada", "momo", "roti"], ["south", "south", "south", "north", "north"], [R.randint(1, 5) for _ in range(5)])] + [R.choice([("change_rating", R.choice(["dosa", "idli", "vada", "momo", "roti"]), R.randint(1, 6)), ("highest_rated", R.choice(["south", "north"]))]) for _ in range(16)]' }),

  h('Practice: intervals and seats', 'Practice: intervals aur seats'),
  cls({ name: 'ExamRoom', en: '`ExamRoom(n)` has the seats 0…n−1 in a row. `seat()` puts a student on the free seat with the largest distance to the nearest other student (ties: smallest number; empty room: seat 0) and returns the seat (there is always a free one). `leave(p)`.', hi: '`ExamRoom(n)` mein ek line mein seats 0…n−1. `seat()` student ko us khaali seat par bithata hai jo sabse paas wale student se sabse door ho (barabari: chhota number; khaali room: seat 0) aur seat return karta hai (hamesha ek khaali hoti hai). `leave(p)`.',
    starter: c`class ExamRoom:
    def __init__(self, n):
        pass

    def seat(self):
        pass

    def leave(self, p):
        pass
`,
    sol: c`from bisect import bisect_left, insort

class ExamRoom:
    def __init__(self, n):
        self._n, self._taken = n, []

    def seat(self):
        t = self._taken
        if not t:
            best, place = 0, 0
        else:
            best, place = t[0], 0                       # the very first seat
            for a, b in zip(t, t[1:]):
                if (b - a) // 2 > best:                 # the middle of a gap
                    best, place = (b - a) // 2, (a + b) // 2
            if self._n - 1 - t[-1] > best:
                place = self._n - 1
        insort(t, place)
        return place

    def leave(self, p):
        self._taken.pop(bisect_left(self._taken, p))`,
    ops: '[[(4,), (\'seat\',), (\'seat\',), (\'seat\',), (\'leave\', 0), (\'seat\',), (\'leave\', 3), (\'seat\',)]]', gen: '(lambda n: [(n,)] + [("seat",)] * (n // 2 + 1) + [("leave", 0), ("seat",), ("leave", n - 1), ("seat",)])(R.randint(4, 15))' }),
  cls({ name: 'SummaryRanges', en: '`add_num(v)`; `get_intervals()` → the numbers seen so far as a sorted list of closed intervals `[a, b]`.', hi: '`add_num(v)`; `get_intervals()` → ab tak ke numbers, closed intervals `[a, b]` ki sorted list mein.',
    starter: c`class SummaryRanges:
    def __init__(self):
        pass

    def add_num(self, v):
        pass

    def get_intervals(self):
        pass
`,
    sol: c`from bisect import bisect_right

class SummaryRanges:
    def __init__(self):
        self._parts = []                               # sorted, separated by gaps

    def add_num(self, v):
        parts = self._parts
        i = bisect_right(parts, [v, float("inf")])     # the first interval that starts after v
        if i and parts[i - 1][1] >= v:
            return
        joins_left = i > 0 and parts[i - 1][1] == v - 1
        joins_right = i < len(parts) and parts[i][0] == v + 1
        if joins_left and joins_right:
            parts[i - 1:i + 1] = [[parts[i - 1][0], parts[i][1]]]
        elif joins_left:
            parts[i - 1][1] = v
        elif joins_right:
            parts[i][0] = v
        else:
            parts.insert(i, [v, v])

    def get_intervals(self):
        return [part[:] for part in self._parts]`,
    ops: '[[(), (\'add_num\', 3), (\'get_intervals\',), (\'add_num\', 13), (\'get_intervals\',), (\'add_num\', 2), (\'get_intervals\',), (\'add_num\', 11), (\'get_intervals\',), (\'add_num\', 11), (\'get_intervals\',), (\'add_num\', 9), (\'get_intervals\',), (\'add_num\', 8), (\'get_intervals\',), (\'add_num\', 9), (\'get_intervals\',), (\'add_num\', 5), (\'get_intervals\',), (\'add_num\', 7), (\'get_intervals\',), (\'add_num\', 6), (\'get_intervals\',), (\'add_num\', 3), (\'get_intervals\',), (\'add_num\', 5), (\'get_intervals\',), (\'add_num\', 15), (\'get_intervals\',)]]', gen: '[()] + [x for _ in range(14) for x in (("add_num", R.randint(0, 15)), ("get_intervals",))]' }),
  cls({ name: 'RangeModule', en: 'Half-open ranges [left, right) of numbers. `add_range(l, r)`, `remove_range(l, r)`, `query_range(l, r)` → True if every number in [l, r) is tracked. Trick: keep one sorted list of borders; an odd position is inside.', hi: 'Numbers ki half-open ranges [left, right). `add_range(l, r)`, `remove_range(l, r)`, `query_range(l, r)` → True agar [l, r) ka har number tracked hai. Trick: borders ki ek sorted list; odd position yaani andar.',
    starter: c`class RangeModule:
    def __init__(self):
        self._borders = []        # start, end, start, end, ...
`,
    sol: c`from bisect import bisect_left, bisect_right

class RangeModule:
    def __init__(self):
        self._borders = []

    def add_range(self, l, r):
        i, j = bisect_left(self._borders, l), bisect_right(self._borders, r)
        # an even index lies outside: there a new border is needed
        self._borders[i:j] = [l] * (i % 2 == 0) + [r] * (j % 2 == 0)

    def remove_range(self, l, r):
        i, j = bisect_left(self._borders, l), bisect_right(self._borders, r)
        self._borders[i:j] = [l] * (i % 2) + [r] * (j % 2)

    def query_range(self, l, r):
        i, j = bisect_right(self._borders, l), bisect_left(self._borders, r)
        return i == j and i % 2 == 1`,
    ops: '[[(), (\'query_range\', 14, 17), (\'remove_range\', 3, 11), (\'add_range\', 2, 13), (\'query_range\', 2, 16), (\'add_range\', 10, 16), (\'query_range\', 1, 3), (\'query_range\', 13, 17), (\'add_range\', 11, 17), (\'remove_range\', 0, 9), (\'add_range\', 2, 11), (\'remove_range\', 3, 17), (\'add_range\', 4, 7), (\'remove_range\', 11, 16), (\'remove_range\', 2, 5), (\'query_range\', 4, 9), (\'query_range\', 2, 5), (\'add_range\', 14, 17), (\'remove_range\', 9, 11), (\'query_range\', 9, 13), (\'remove_range\', 3, 5), (\'remove_range\', 0, 6), (\'add_range\', 3, 19), (\'remove_range\', 1, 11), (\'add_range\', 8, 20), (\'query_range\', 1, 7)]]', gen: '[()] + [(lambda a, b: (R.choice(["add_range", "add_range", "remove_range", "query_range", "query_range"]), min(a, b), max(a, b) + 1))(R.randint(0, 20), R.randint(0, 20)) for _ in range(25)]' }),
  cls({ name: 'MovieRentals', en: '`MovieRentals(entries)` with entries `[shop, movie, price]`. `search(movie)` → up to 5 shops with an unrented copy, by (price, shop). `rent(shop, movie)`, `drop(shop, movie)` (bring back). `report()` → up to 5 rented `[shop, movie]`, by (price, shop, movie).', hi: '`MovieRentals(entries)`, entries `[shop, movie, price]`. `search(movie)` → 5 tak shops jinke paas bina kiraye wali copy hai, (price, shop) se. `rent(shop, movie)`, `drop(shop, movie)` (wapas). `report()` → 5 tak kiraye par `[shop, movie]`, (price, shop, movie) se.',
    starter: c`class MovieRentals:
    def __init__(self, entries):
        pass
`,
    sol: c`from bisect import bisect_left, insort
from collections import defaultdict

class MovieRentals:
    def __init__(self, entries):
        self._price = {(shop, movie): price for shop, movie, price in entries}
        self._free, self._rented = defaultdict(list), []
        for shop, movie, price in entries:
            self._free[movie].append((price, shop))
        for row in self._free.values():
            row.sort()

    def search(self, movie):
        return [shop for _, shop in self._free[movie][:5]]

    def rent(self, shop, movie):
        price, row = self._price[shop, movie], self._free[movie]
        row.pop(bisect_left(row, (price, shop)))
        insort(self._rented, (price, shop, movie))

    def drop(self, shop, movie):
        price = self._price[shop, movie]
        self._rented.pop(bisect_left(self._rented, (price, shop, movie)))
        insort(self._free[movie], (price, shop))

    def report(self):
        return [[shop, movie] for _, shop, movie in self._rented[:5]]`,
    ops: '[[([[1, 1, 3], [3, 0, 4], [3, 2, 4]],), (\'rent\', 3, 2), (\'search\', 2), (\'report\',), (\'rent\', 1, 1), (\'search\', 1), (\'report\',), (\'rent\', 3, 0), (\'search\', 0), (\'report\',), (\'drop\', 3, 2), (\'search\', 2), (\'report\',), (\'drop\', 1, 1), (\'search\', 1), (\'report\',)]]',
    gen: '(lambda E: [(E,)] + (lambda T: [x for s, m, _ in T for x in (("rent", s, m), ("search", m), ("report",))] + [x for s, m, _ in T[:2] for x in (("drop", s, m), ("search", m), ("report",))])(R.sample(E, min(4, len(E)))))([[s, m, R.randint(1, 5)] for s in range(4) for m in range(3) if R.random() < 0.7] or [[0, 0, 1]])' }),
  cls({ name: 'TweetCounts', en: '`record(name, time)`; `counts(freq, name, start, end)` with freq `"minute"` (60), `"hour"` (3600) or `"day"` (86400): divide [start, end] into chunks of that length from start (the last one may be shorter) and return the number of tweets in each.', hi: '`record(name, time)`; `counts(freq, name, start, end)`, freq `"minute"` (60), `"hour"` (3600) ya `"day"` (86400): [start, end] ko start se utni length ke tukdon mein baanto (aakhri chhota ho sakta hai) aur har ek ke tweets ki ginti return karo.',
    starter: c`class TweetCounts:
    def __init__(self):
        pass

    def record(self, name, time):
        pass

    def counts(self, freq, name, start, end):
        pass
`,
    sol: c`from bisect import bisect_left, insort
from collections import defaultdict

class TweetCounts:
    STEP = {"minute": 60, "hour": 3600, "day": 86400}

    def __init__(self):
        self._times = defaultdict(list)

    def record(self, name, time):
        insort(self._times[name], time)

    def counts(self, freq, name, start, end):
        times, step = self._times[name], self.STEP[freq]
        borders = list(range(start, end + 1, step)) + [end + 1]
        at = [bisect_left(times, b) for b in borders]
        return [b - a for a, b in zip(at, at[1:])]`,
    ops: '[[(), (\'record\', \'b\', 396), (\'record\', \'b\', 138), (\'record\', \'a\', 208), (\'record\', \'a\', 102), (\'record\', \'a\', 99), (\'record\', \'a\', 28), (\'record\', \'a\', 35), (\'record\', \'b\', 326), (\'record\', \'a\', 174), (\'record\', \'a\', 123), (\'record\', \'a\', 49), (\'record\', \'a\', 118), (\'counts\', \'minute\', \'b\', 188, 267), (\'counts\', \'hour\', \'a\', 122, 134), (\'counts\', \'hour\', \'a\', 140, 239), (\'counts\', \'minute\', \'a\', 111, 126), (\'counts\', \'minute\', \'a\', 124, 354)]]', gen: '[()] + [("record", R.choice("ab"), R.randint(0, 400)) for _ in range(12)] + [("counts", R.choice(["minute", "minute", "hour"]), R.choice("ab"), s, s + R.randint(0, 300)) for s in [R.randint(0, 200) for _ in range(5)]]' }),
  prog({ en: '**Traffic lights** (contest classic). A street goes from 0 to x. The first line has x and n; the second the positions at which lights are added one after the other. After each one print the length of the longest piece without a light (all on one line).', hi: '**Traffic lights** (contest classic). Sadak 0 se x tak. Pehli line x aur n; doosri mein positions jahan lights ek-ek karke lagti hain. Har ek ke baad sabse lambe bina-light hisse ki length print karo (sab ek line mein).',
    sol: c`x, n = map(int, input().split())
lights = list(map(int, input().split()))

# Offline and backwards: taking lights away only joins two pieces.
order = sorted([0, x] + lights)
left = {b: a for a, b in zip(order, order[1:])}
right = {a: b for a, b in zip(order, order[1:])}
longest = max(b - a for a, b in zip(order, order[1:]))
answer = []
for p in reversed(lights):
    answer.append(longest)
    a, b = left[p], right[p]
    right[a], left[b] = b, a
    longest = max(longest, b - a)
print(*reversed(answer))`, inputs: ['10 3\n4 9 2'], gen: '(lambda x: (lambda ls: f"{x} {len(ls)}\\n" + " ".join(map(str, ls)))(R.sample(range(1, x), R.randint(1, min(8, x - 1)))))(R.randint(3, 30))' }),
  prog({ en: '**Concert tickets** (contest classic). Line 1: n tickets and m customers. Line 2: the ticket prices. Line 3: the highest price each customer will pay. Customers come one after the other and take the most expensive ticket that is not above their limit. Print for each the price paid, or −1.', hi: '**Concert tickets** (contest classic). Line 1: n tickets aur m customers. Line 2: ticket prices. Line 3: har customer zyada se zyada kitna dega. Customers ek-ek aate hain aur apni limit tak ka sabse mehnga ticket lete hain. Har ek ke liye price, ya −1 print karo.',
    sol: c`from bisect import bisect_right

n, m = map(int, input().split())
prices = sorted(map(int, input().split()))
parent = list(range(n + 1))                  # parent[i]: a free ticket among the first i, 0 = none

def free(i):
    while parent[i] != i:
        parent[i] = parent[parent[i]]        # shorten the way for later
        i = parent[i]
    return i

for limit in map(int, input().split()):
    i = free(bisect_right(prices, limit))
    if i == 0:
        print(-1)
    else:
        print(prices[i - 1])
        parent[i] = i - 1                    # this ticket is gone: look further left`, inputs: ['4 4\n20 35 10 20\n30 15 9 40'], gen: '(lambda n, m: f"{n} {m}\\n" + " ".join(str(R.randint(1, 15)) for _ in range(n)) + "\\n" + " ".join(str(R.randint(1, 15)) for _ in range(m)))(R.randint(1, 8), R.randint(1, 8))' }),
);
