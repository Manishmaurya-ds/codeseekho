// DSA › Exam practice › Set 4: union-find, heaps, search trees, greedy. Original problems for CodeSeekho.
import { c, p, h, tip, warn, quiz, mcq, out, fn, cls, prog, lesson } from '../kit.js';

export default lesson('oppe-4', 'Exam set 4: heaps, search trees, greedy', 'Exam set 4: heaps, search trees, greedy',
  p(`Weeks 6 and 7: union–find, heaps, search trees, balanced trees, greedy algorithms.

- **Heap** questions say: "always the smallest", "the k largest", "next event".
- **Search tree** questions: use the order! "Smaller to the left, larger to the right" lets you skip half of the tree. An inorder walk is sorted.
- **Greedy** questions: first find a counterexample for the obvious idea; if you find none, sort by it. Think of *ending time* for intervals, *deadline* for jobs, *value per weight* for fractions.`,
    `Week 6 aur 7: union–find, heaps, search trees, balanced trees, greedy algorithms.

- **Heap** sawaal kehte hain: "hamesha sabse chhota", "k sabse bade", "agla event".
- **Search tree** sawaal: kram ka use karo! "Chhota baayen, bada daayen" se aadha tree chhod sakte ho. Inorder walk sorted hoti hai.
- **Greedy** sawaal: pehle seedhe idea ka counterexample dhoondho; na mile to usse sort karo. Intervals ke liye *khatam hone ka time*, jobs ke liye *deadline*, fractions ke liye *value per weight* socho.`),
  quiz(
    mcq('Min-heap [2, 5, 3, 9, 6, 8]. heappop. Which list remains?', 'Min-heap [2, 5, 3, 9, 6, 8]. heappop. Kaunsi list bachi?', ['[3, 5, 8, 9, 6]', '[3, 5, 6, 8, 9]', '[5, 3, 9, 6, 8]', '[3, 8, 5, 9, 6]'], 0, '8 goes to the root and sinks: the smaller child is 3.', '8 root par jaata hai aur doobta hai: chhota bachcha 3.'),
    mcq('Insert 5, 2, 8, 1, 3 into an empty BST. The preorder?', 'Khaali BST mein 5, 2, 8, 1, 3 daalo. Preorder?', ['5 2 1 3 8', '1 2 3 5 8', '5 2 8 1 3', '1 3 2 8 5'], 0, 'Root, left, right.', 'Root, baayan, daayan.'),
    mcq('An AVL tree of height 3 (4 levels) has at least … nodes.', 'Height 3 (4 levels) ke AVL tree mein kam se kam … nodes.', ['7', '4', '8', '15'], 0, 'N(h) = 1 + N(h−1) + N(h−2): 1, 2, 4, 7.', 'N(h) = 1 + N(h−1) + N(h−2): 1, 2, 4, 7.'),
  ),

  h('Part A: union–find', 'Part A: union–find'),
  fn({ en: 'Friendships `(a, b, day)` in any order; n people. Return the first day on which **all** people are in one group, or −1.', hi: 'Dostiyan `(a, b, day)` kisi bhi kram mein; n log. Pehla din return karo jab **sab** ek group mein hon, ya −1.', sig: 'day_all_friends(n, friends)',
    sol: c`def day_all_friends(n, friends):
    group = list(range(n))

    def find(x):
        while group[x] != x:
            group[x] = group[group[x]]
            x = group[x]
        return x

    left = n
    if left == 1:
        return 0
    for a, b, day in sorted(friends, key=lambda f: f[2]):
        a, b = find(a), find(b)
        if a != b:
            group[a] = b
            left -= 1
            if left == 1:
                return day
    return -1`, ref: c`def day_all_friends(n, friends):
    if n == 1:
        return 0
    for d in sorted({f[2] for f in friends}):
        g = list(range(n))
        for a, b, x in friends:
            if x <= d:
                g = [g[a] if y == g[b] else y for y in g]
        if len(set(g)) == 1:
            return d
    return -1`, gen: '(lambda n: (n, [(*R.sample(range(n), 2), R.randint(1, 20)) for _ in range(R.randint(0, 12))] if n > 1 else []))(R.randint(1, 7))', ex: ['day_all_friends(3, [(0, 1, 5), (1, 2, 3)]) == 5', 'day_all_friends(3, [(0, 1, 5)]) == -1'] }),
  fn({ en: 'Equations like `"a==b"` and `"c!=a"` with one-letter names. How many of the `!=` equations contradict the `==` ones?', hi: 'Ek letter ke naam wale equations jaise `"a==b"` aur `"c!=a"`. Kitne `!=` equations, `==` walon se takraate hain?', sig: 'contradictions(equations)', one: true,
    sol: c`def contradictions(equations):
    group = {}

    def find(x):
        while group.setdefault(x, x) != x:
            x = group[x]
        return x

    for e in equations:
        if e[1] == "=":
            group[find(e[0])] = find(e[3])
    return sum(e[1] == "!" and find(e[0]) == find(e[3]) for e in equations)`, ref: c`def contradictions(equations):
    g = {x: x for x in "abcdefghijklmnopqrstuvwxyz"}
    for e in equations:
        if "==" in e:
            p, q = g[e[0]], g[e[3]]
            g = {k: p if v == q else v for k, v in g.items()}
    return sum("!=" in e and g[e[0]] == g[e[3]] for e in equations)`, gen: '[R.choice("abcde") + R.choice(["==", "!="]) + R.choice("abcde") for _ in range(R.randint(0, 8))]', ex: ['contradictions(["a==b", "b==c", "c!=a", "d!=a"]) == 1'] }),

  h('Part B: heaps', 'Part B: heaps'),
  fn({ en: 'A list should be a **max**-heap. Return the indexes of all elements that are larger than their parent.', hi: 'List **max**-heap honi chahiye. Un saare elements ke index return karo jo apne parent se bade hain.', sig: 'heap_mistakes(heap)', one: true,
    sol: c`def heap_mistakes(heap):
    return [i for i in range(1, len(heap)) if heap[i] > heap[(i - 1) // 2]]`, gen: '(lambda q: q[:3] + R.sample(q[3:], len(q) - 3) if len(q) > 3 else q)(sorted(rand_list(R, R.randint(0, 10), 1, 30), reverse=True))', ex: ['heap_mistakes([9, 5, 8, 6, 1, 7]) == [3]', 'heap_mistakes([]) == []'] }),
  fn({ en: 'Packages arrive as `(minute, weight)`, sorted by minute. A worker starts at minute 0 and needs `weight` minutes for a package; whenever he is free he takes the **heaviest** waiting package (if none waits, he waits for the next one). Return the order of the package numbers (equal weights: smaller number first).', hi: 'Packages `(minute, weight)` aate hain, minute se sorted. Worker minute 0 se shuru, ek package mein `weight` minutes; khaali hote hi **sabse bhaari** intezaar karta package leta hai (koi na ho to agle ka intezaar). Package numbers ka kram return karo (barabar weight: chhota number pehle).', sig: 'heavy_first(packages)', one: true,
    sol: c`from heapq import heappop, heappush

def heavy_first(packages):
    heap, order, minute, i = [], [], 0, 0
    while heap or i < len(packages):
        if not heap:
            minute = max(minute, packages[i][0])
        while i < len(packages) and packages[i][0] <= minute:
            heappush(heap, (-packages[i][1], i))
            i += 1
        weight, k = heappop(heap)
        minute -= weight                       # weight is stored negative
        order.append(k)
    return order`, ref: c`def heavy_first(packages):
    left, t, out = set(range(len(packages))), 0, []
    while left:
        w = [k for k in left if packages[k][0] <= t]
        if not w:
            t += 1
            continue
        k = min(w, key=lambda k: (-packages[k][1], k))
        t += packages[k][1]
        out.append(k)
        left.remove(k)
    return out`, gen: '(lambda t: list(zip(sorted(t), rand_list(R, len(t), 1, 9))))(rand_list(R, R.randint(0, 8), 0, 25))', ex: ['heavy_first([(0, 2), (1, 3), (1, 5), (9, 1)]) == [0, 2, 1, 3]'] }),
  cls({ name: 'TopK', en: '`TopK(k)`: `add(x)` puts a number in; `kth()` returns the k-th largest so far (None if fewer than k); `top()` returns the k largest (or fewer) in falling order. `add` in O(log k): keep only k numbers in a min-heap.', hi: '`TopK(k)`: `add(x)` number daalta hai; `kth()` ab tak ka k-va sabse bada (k se kam hon to None); `top()` k sabse bade (ya kam) ghat-te kram mein. `add` O(log k) mein: min-heap mein sirf k numbers rakho.',
    starter: c`class TopK:
    def __init__(self, k):
        pass

    def add(self, x):
        pass

    def kth(self):
        pass

    def top(self):
        pass
`,
    sol: c`from heapq import heappush, heappushpop

class TopK:
    def __init__(self, k):
        self._k, self._heap = k, []

    def add(self, x):
        if len(self._heap) < self._k:
            heappush(self._heap, x)
        else:
            heappushpop(self._heap, x)

    def kth(self):
        return self._heap[0] if len(self._heap) == self._k else None

    def top(self):
        return sorted(self._heap, reverse=True)`,
    ops: '[[(2,), ("add", 5), ("kth",), ("add", 9), ("add", 7), ("kth",), ("top",)]]', gen: '[(R.randint(1, 4),)] + [R.choice([("add", R.randint(1, 30)), ("add", R.randint(1, 30)), ("kth",), ("top",)]) for _ in range(14)]' }),
  prog({ en: '**Reduce to one.** Read numbers on one line. As long as there are two or more: take out the two largest a ≥ b and put a − b back. Print each round as `a b -> a-b` and at the end `left x`.', hi: '**Ek tak ghatao.** Ek line mein numbers padho. Jab tak do ya zyada hon: do sabse bade a ≥ b nikaalo aur a − b wapas daalo. Har round `a b -> a-b` aur ant mein `left x` print karo.',
    sol: c`from heapq import heapify, heappop, heappush
heap = [-int(x) for x in input().split()]
heapify(heap)
while len(heap) > 1:
    a, b = -heappop(heap), -heappop(heap)
    print(a, b, "->", a - b)
    heappush(heap, b - a)
print("left", -heap[0])`, inputs: ['5 3 9', '4'], gen: '" ".join(str(R.randint(1, 30)) for _ in range(R.randint(1, 7)))' }),

  h('Part C: search trees', 'Part C: search trees'),
  fn({ en: 'Search tree `root` (TreeNode with val, left, right). Return the list of all values with low ≤ value ≤ high, sorted. Don\'t enter parts that can\'t contain any.', hi: 'Search tree `root` (val, left, right wala TreeNode). low ≤ value ≤ high wali saari values sorted return karo. Jin hisson mein ho hi nahi sakti wahan mat jao.', sig: 'values_between(root, low, high)', io: 'T',
    sol: c`def values_between(root, low, high):
    if root is None:
        return []
    out = []
    if root.val > low:
        out += values_between(root.left, low, high)
    if low <= root.val <= high:
        out.append(root.val)
    if root.val < high:
        out += values_between(root.right, low, high)
    return out`, gen: '(rand_tree(R, lo=1, hi=30, bst=True), *sorted([R.randint(0, 31), R.randint(0, 31)]))', ex: ['values_between([8, 3, 10, 1, 6], 2, 8) == [3, 6, 8]'] }),
  fn({ en: 'Return the **largest value smaller than x** in the search tree, or None. O(height).', hi: 'Search tree mein **x se chhoti sabse badi value** ya None return karo. O(height).', sig: 'just_below(root, x)', io: 'T',
    sol: c`def just_below(root, x):
    best = None
    while root:
        if root.val < x:
            best, root = root.val, root.right
        else:
            root = root.left
    return best`, ref: c`def just_below(root, x):
    def w(t):
        return w(t.left) + [t.val] + w(t.right) if t else []
    return max([v for v in w(root) if v < x], default=None)`, gen: '(rand_tree(R, lo=1, hi=30, bst=True), R.randint(0, 31))', ex: ['just_below([8, 3, 10, 1, 6], 8) == 6', 'just_below([8], 8) == None'] }),
  fn({ en: 'Build the search tree by inserting the numbers one after the other (equal ones are ignored) and return its **height** (edges on the longest way down; empty: −1).', hi: 'Numbers ek-ek karke daal kar search tree banao (barabar ignore) aur uski **height** (sabse lambe raaste ke edges; khaali: −1) return karo.', sig: 'insertion_height(nums)', one: true,
    sol: c`def insertion_height(nums):
    root, height = None, -1                         # node: [value, left, right]
    for x in nums:
        if root is None:
            root, height = [x, None, None], 0
            continue
        node, depth = root, 0
        while node[0] != x:
            side = 1 if x < node[0] else 2
            depth += 1
            if node[side] is None:
                node[side] = [x, None, None]
                height = max(height, depth)
            node = node[side]
    return height`, ref: c`def insertion_height(nums):
    if not nums:
        return -1
    x = nums[0]
    return 1 + max(insertion_height([y for y in nums if y < x]), insertion_height([y for y in nums if y > x]))`, gen: 'rand_list(R, R.randint(0, 12), 1, 20)', ex: ['insertion_height([5, 2, 8, 1, 3]) == 2', 'insertion_height([]) == -1'] }),
  fn({ en: 'Binary tree with different values. Return the sorted list of the values of all nodes that break the **AVL balance** (heights of the two sides differ by more than 1).', hi: 'Alag values wala binary tree. Un saare nodes ki values sorted return karo jo **AVL balance** todte hain (dono taraf ki heights ka farq 1 se zyada).', sig: 'balance_breakers(root)', one: true, io: 'T',
    sol: c`def balance_breakers(root):
    out = []

    def height(node):
        if node is None:
            return -1
        a, b = height(node.left), height(node.right)
        if abs(a - b) > 1:
            out.append(node.val)
        return 1 + max(a, b)

    height(root)
    return sorted(out)`, gen: 'rand_tree(R, R.randint(0, 9), lo=1, hi=40, bst=True)', ex: ['balance_breakers([5, 3, None, 1]) == [5]', 'balance_breakers([5, 3, 8, 1]) == []'] }),
  fn({ en: 'A search tree is given by its **preorder** list (different values). Return its **postorder** list without building objects.', hi: 'Search tree apni **preorder** list se diya hai (alag values). Bina objects banaye uski **postorder** list return karo.', sig: 'pre_to_post(preorder)', one: true,
    sol: c`def pre_to_post(preorder):
    if not preorder:
        return []
    root = preorder[0]
    k = 1
    while k < len(preorder) and preorder[k] < root:
        k += 1                                       # the left part ends where the values get larger
    return pre_to_post(preorder[1:k]) + pre_to_post(preorder[k:]) + [root]`, gen: '(lambda f, q: f(f, q))(lambda f, a: [a[0]] + f(f, [x for x in a if x < a[0]]) + f(f, [x for x in a if x > a[0]]) if a else [], R.sample(range(40), R.randint(0, 10)))', ex: ['pre_to_post([5, 2, 1, 3, 8]) == [1, 3, 2, 8, 5]'] }),

  h('Part D: greedy', 'Part D: greedy'),
  fn({ en: 'One room, requests `(start, end)`; a request may begin when another ends. Return a largest set of requests that fit, sorted by time (if several: the one you get by always taking the earliest end; equal ends: later start first).', hi: 'Ek kamra, requests `(start, end)`; ek khatam hote hi doosri shuru ho sakti hai. Sabse bada fit hone wala set time se sorted return karo (kai hon to: hamesha sabse jaldi khatam hone wali; barabar ant: baad ki shuruaat pehle).', sig: 'room_plan(requests)', one: true,
    sol: c`def room_plan(requests):
    out = []
    for start, end in sorted(requests, key=lambda r: (r[1], -r[0])):
        if not out or start >= out[-1][1]:
            out.append((start, end))
    return out`, gen: '[(lambda s: (s, s + R.randint(1, 6)))(R.randint(0, 15)) for _ in range(R.randint(0, 9))]', ex: ['room_plan([(1, 4), (3, 5), (4, 7), (0, 9)]) == [(1, 4), (4, 7)]'] }),
  fn({ en: 'You buy the articles `prices` and have `coupons` (rupees off). At most one coupon per article, and an article never costs less than 0. Return the smallest total you have to pay.', hi: 'Tum `prices` wali cheezein khareedte ho aur `coupons` (rupaye kam) hain. Har cheez par zyada se zyada ek coupon, aur daam 0 se kam nahi hota. Sabse kam kul bhugtaan return karo.', sig: 'with_coupons(prices, coupons)',
    sol: c`def with_coupons(prices, coupons):
    prices = sorted(prices, reverse=True)
    coupons = sorted(coupons, reverse=True)
    saved = sum(min(p, c) for p, c in zip(prices, coupons))       # the biggest coupon for the dearest article
    return sum(prices) - saved`, ref: c`def with_coupons(prices, coupons):
    from itertools import permutations
    k = max(len(prices), len(coupons))
    c = coupons + [0] * (k - len(coupons))
    return min(sum(max(0, p - x) for p, x in zip(prices, q)) for q in permutations(c, len(prices)))`, gen: '(rand_list(R, R.randint(0, 5), 1, 12), rand_list(R, R.randint(0, 5), 1, 12))', ex: ['with_coupons([10, 4, 7], [5, 8]) == 8', 'with_coupons([3], [10]) == 0'] }),
  fn({ en: 'A thief… no, a **merchant** may take parts of goods `(name, weight, value)`; the cart carries `cap` kg. Return a dict name → kg taken with the largest value (best value per kg first; equal ratio: alphabetically; only goods with more than 0 kg). Values are whole numbers; use exact fractions for comparing.', hi: '**Vyapari** saaman `(name, weight, value)` ke hisse le sakta hai; gaadi `cap` kg uthati hai. Sabse zyada value wala dict name → liye kg return karo (sabse achhi value per kg pehle; barabar ratio: alphabet; sirf 0 se zyada kg wale). Compare ke liye exact fractions lo.', sig: 'load_cart(goods, cap)',
    sol: c`from fractions import Fraction

def load_cart(goods, cap):
    taken = {}
    for name, weight, value in sorted(goods, key=lambda g: (-Fraction(g[2], g[1]), g[0])):
        kg = min(weight, cap)
        if kg == 0:
            break
        taken[name] = kg
        cap -= kg
    return taken`, gen: '([(x, R.randint(1, 9), R.randint(1, 30)) for x in R.sample("abcdef", R.randint(0, 6))], R.randint(0, 25))', ex: ['load_cart([("rice", 10, 20), ("tea", 2, 30)], 5) == {"tea": 2, "rice": 3}'] }),
  fn({ en: 'A train line has stations with arrival/departure `(a, d)` of trains, a ≤ d (minutes). A platform is free again one minute **after** the departure. Return the smallest number of platforms.', hi: 'Trains ke arrival/departure `(a, d)`, a ≤ d (minutes). Platform departure ke **ek minute baad** phir khaali. Kam se kam platforms return karo.', sig: 'platforms_needed(trains)', one: true,
    sol: c`from heapq import heappop, heappush

def platforms_needed(trains):
    busy, most = [], 0                                # heap of the departures
    for a, d in sorted(trains):
        while busy and busy[0] < a:
            heappop(busy)
        heappush(busy, d)
        most = max(most, len(busy))
    return most`, ref: c`def platforms_needed(trains):
    return max([sum(a <= t <= d for a, d in trains) for t, _ in trains], default=0)`, gen: '[(lambda s: (s, s + R.randint(0, 8)))(R.randint(0, 20)) for _ in range(R.randint(0, 9))]', ex: ['platforms_needed([(1, 5), (5, 8), (6, 9)]) == 2'] }),
  fn({ en: 'A doctor treats one patient per minute. `patients[i] = (arrival, pain)`. In every minute t he takes, among those who have arrived, the one with the greatest **pain + minutes waited so far**; ties: the earlier arrival, then the smaller number i. If nobody is there he waits. Return the numbers i in the order of treatment, in O(n log n). (Which part of the key changes with time?)', hi: 'Doctor ek minute mein ek mareez dekhta hai. `patients[i] = (arrival, pain)`. Har minute t mein aaye hue logon mein se jiska **pain + ab tak intezaar ke minute** sabse zyada; barabar: jo pehle aaya, phir chhota number i. Koi na ho to intezaar. Ilaaj ke kram mein numbers i return karo, O(n log n) mein. (Key ka kaunsa hissa samay ke saath badalta hai?)', sig: 'treat_order(patients)',
    sol: c`from heapq import heappush, heappop

def treat_order(patients):
    todo = sorted((a, i) for i, (a, _) in enumerate(patients))
    heap, out, t, k = [], [], 0, 0
    while k < len(todo) or heap:
        if not heap:
            t = max(t, todo[k][0])
        while k < len(todo) and todo[k][0] <= t:
            a, i = todo[k]
            heappush(heap, (a - patients[i][1], a, i))      # pain + t - a: t is the same for everybody
            k += 1
        out.append(heappop(heap)[2])
        t += 1
    return out`, ref: c`def treat_order(patients):
    left, out, t = set(range(len(patients))), [], 0
    while left:
        here = [i for i in left if patients[i][0] <= t]
        if here:
            i = min(here, key=lambda i: (-(patients[i][1] + t - patients[i][0]), patients[i][0], i))
            left.remove(i)
            out.append(i)
        t += 1
    return out`, gen: '[(R.randint(0, 9), R.randint(1, 8)) for _ in range(R.randint(0, 9))]', one: true, ex: ['treat_order([(0, 1), (0, 5), (1, 2)]) == [1, 0, 2]', 'treat_order([(4, 2)]) == [0]'] }),
);
