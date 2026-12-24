// DSA › Priority queues and heaps › 4. Projects and mixed practice. Original lesson for CodeSeekho.
import { c, p, h, tip, warn, ex, exIn, quiz, mcq, out, fn, cls, prog, lesson } from '../kit.js';

export default lesson('heap-practice', 'Heaps: projects and mixed practice', 'Heaps: projects aur mixed practice',
  p(`In this lesson you build things that really exist: a stock exchange, a CPU scheduler, a control tower. All of them are **event-driven**: something with the smallest time or the highest priority comes next, and handling it may create new events.

The skeleton of every simulation:

1. Put the known events into a heap as \`(time, number, what, …)\`. The running number avoids comparing the rest.
2. While the heap isn't empty: take the earliest event and set the clock to its time.
3. Handle it; push the events that follow from it.

No loop over every second is needed: the clock **jumps** from event to event.`,
    `Is lesson mein tum asli cheezein banaoge: stock exchange, CPU scheduler, control tower. Sab **event-driven** hain: sabse chhote time ya sabse oonchi priority wali cheez agli hai, aur use sambhalne se naye events ban sakte hain.

Har simulation ka dhaancha:

1. Pata events heap mein \`(time, number, kya, …)\` ke roop mein. Chalta number baaki compare hone se bachata hai.
2. Jab tak heap khaali nahi: sabse pehla event lo aur ghadi uske time par.
3. Use sambhalo; usse nikle events push karo.

Har second par loop nahi chahiye: ghadi event se event **koodti** hai.`),
  exIn('Example: one runway', 'Example: ek runway', '5\n0 landing AI101\n1 takeoff UK220\n2 landing 6E33\n2 takeoff SG8\n9 landing AI7', c`import heapq

n = int(input())
requests = []
for number in range(n):
    time, kind, name = input().split()
    requests.append((int(time), number, kind, name))
requests.sort(reverse=True)                              # the earliest at the end

waiting, clock = [], 0
while requests or waiting:
    if not waiting:
        clock = max(clock, requests[-1][0])              # nothing to do: jump
    while requests and requests[-1][0] <= clock:
        time, number, kind, name = requests.pop()
        # landings before takeoffs, then in order of the request
        heapq.heappush(waiting, (kind != "landing", time, number, name))
    takeoff, time, number, name = heapq.heappop(waiting)
    print(f"{clock:3} {'takeoff' if takeoff else 'landing'} {name} (waited {clock - time})")
    clock += 3                                           # the runway is busy for 3 minutes`,
    `- Two orders meet here: the requests by **time**, the waiting planes by **priority**. So there are two structures.
- \`False < True\`: that's why \`kind != "landing"\` puts landings first.
- At minute 9 AI7 lands at once, although SG8 has been waiting since minute 2. That's the price of a strict priority; a real tower would let a takeoff become more urgent the longer it waits.`,
    `- Yahan do kram milte hain: requests **time** se, intezaar karte planes **priority** se. Isliye do structures.
- \`False < True\`: isliye \`kind != "landing"\` landings ko pehle rakhta hai.
- Minute 9 par AI7 turant land karta hai, jabki SG8 minute 2 se intezaar mein hai. Sakht priority ki yahi keemat hai; asli tower mein takeoff jitna zyada intezaar kare utna zaroori hota jaata.`),
  tip(`Write down first **what the tuple in the heap means**, for example \`(end_time, room)\`. Half of all heap bugs come from a wrong order inside the tuple.`,
    `Pehle likho ki **heap ke tuple ka matlab** kya hai, jaise \`(end_time, room)\`. Heap ki aadhi galtiyan tuple ke andar galat kram se aati hain.`),
  warn(`At the same moment, several things can happen. Decide (and read in the task!) whether a room that becomes free at time t can be used at time t.`,
    `Ek hi pal mein kai cheezein ho sakti hain. Tay karo (aur task mein padho!) ki time t par khaali hua room time t par use ho sakta hai ya nahi.`),
  quiz(
    mcq('In a game the richest child gives half of its money to the poorest in every round. Which structures?', 'Game mein har round sabse ameer bachcha apna aadha paisa sabse gareeb ko deta hai. Kaunse structures?', [['Something that finds and changes both ends: a sorted list / balanced tree, or a min-heap and a max-heap with lazy deletion', 'Jo dono siron ko dhoondhe aur badle: sorted list / balanced tree, ya min-heap aur max-heap lazy deletion ke saath'], ['One min-heap', 'Ek min-heap'], ['A stack', 'Stack']], 0, 'A min-heap alone can\'t find the maximum quickly.', 'Akela min-heap maximum jaldi nahi dhoondh sakta.'),
    mcq('A buy order must be handled in O(log n), whether it can be matched or not. Why does the two-heap exchange do this?', 'Buy order O(log n) mein sambhalna hai, match ho ya na ho. Do-heap exchange ye kaise karta hai?', [['Only the best order of the other side is compared; then one push or one pop', 'Doosri taraf ka sirf sabse accha order compare hota hai; phir ek push ya ek pop'], ['It searches all orders', 'Saare orders dekhta hai'], ['Orders are sorted once a day', 'Orders din mein ek baar sort hote hain']], 0, 'If the best price doesn\'t fit, no other one does.', 'Sabse accha daam fit na ho to koi aur bhi nahi hoga.'),
    mcq('Sticks of lengths 2, 4, 3 are glued together, two at a time; the cost of a step is the sum. Smallest total cost?', 'Lengths 2, 4, 3 ki chhadiyan do-do karke jodo; ek kadam ka kharcha jod. Sabse kam kul kharcha?', ['14', '15', '9', '18'], 0, '2 + 3 = 5, then 5 + 4 = 9: together 14.', '2 + 3 = 5, phir 5 + 4 = 9: kul 14.'),
  ),

  h('Project: a stock exchange', 'Project: stock exchange'),
  cls({ name: 'Exchange', en: 'Orders for one share package each. `buy(name, price)` and `sell(name, price)`: if the best waiting order of the other side fits (lowest sell price ≤ buy price), the deal is made at the price of the **waiting** order; return `(buyer, seller, price)`. Otherwise the order waits; return its number 1, 2, 3, … (every order gets the next number, matched or not). Equal prices: the older order first. `change(number, price)`: a waiting order gets a new price, it keeps its number, and is matched at once if possible (return as above: the deal or the number); `KeyError` if no such order is waiting. `best()` → (highest buy price or None, lowest sell price or None). All in O(log n) amortized.', hi: 'Har order ek share package ka. `buy(name, price)` aur `sell(name, price)`: doosri taraf ka sabse accha intezaar karta order fit ho (sabse kam sell price ≤ buy price) to sauda **intezaar karte** order ke daam par; `(buyer, seller, price)` return karo. Warna order intezaar karta hai; uska number 1, 2, 3, … return (har order ko agla number, match ho ya na ho). Barabar daam: purana order pehle. `change(number, price)`: intezaar karte order ka naya daam, number wahi, aur ho sake to turant match (return upar jaisa: sauda ya number); aisa order na ho to `KeyError`. `best()` → (sabse oonchi buy price ya None, sabse kam sell price ya None). Sab O(log n) amortized.',
    starter: c`import heapq

class Exchange:
    def __init__(self):
        pass

    def buy(self, name, price):
        pass

    def sell(self, name, price):
        pass

    def change(self, number, price):
        pass

    def best(self):
        pass
`,
    sol: c`import heapq

class Exchange:
    def __init__(self):
        self._count = 0
        self._open = {}                          # number -> (side, price, name): what is valid now
        self._heaps = {"buy": [], "sell": []}    # (key, number); buy has negative prices

    def _top(self, side):
        """The best valid order of a side, or None. Outdated entries are thrown away."""
        heap, sign = self._heaps[side], -1 if side == "buy" else 1
        while heap:
            key, number = heap[0]
            order = self._open.get(number)
            if order and order[:2] == (side, sign * key):
                return number
            heapq.heappop(heap)
        return None

    def _enter(self, side, name, price, number):
        other = "sell" if side == "buy" else "buy"
        best = self._top(other)
        if best is not None:
            _, waiting_price, partner = self._open[best]
            if (waiting_price <= price) if side == "buy" else (waiting_price >= price):
                del self._open[best]
                return (name, partner, waiting_price) if side == "buy" else (partner, name, waiting_price)
        self._open[number] = (side, price, name)
        heapq.heappush(self._heaps[side], (-price if side == "buy" else price, number))
        return number

    def buy(self, name, price):
        self._count += 1
        return self._enter("buy", name, price, self._count)

    def sell(self, name, price):
        self._count += 1
        return self._enter("sell", name, price, self._count)

    def change(self, number, price):
        side, _, name = self._open.pop(number)
        return self._enter(side, name, price, number)

    def best(self):
        b, s = self._top("buy"), self._top("sell")
        return (self._open[b][1] if b else None, self._open[s][1] if s else None)`,
    ops: '[[(), ("best",), ("buy", "asha", 100), ("sell", "ravi", 105), ("best",), ("buy", "neha", 107), ("sell", "omi", 101), ("change", 1, 101), ("best",), ("change", 1, 5), ("sell", "tara", 99), ("change", 5, 98), ("buy", "zoya", 100)]]',
    gen: '[()] + [R.choice([("buy", "b" + str(i), R.randint(90, 110)), ("sell", "s" + str(i), R.randint(90, 110)), ("buy", "b" + str(i), R.randint(90, 104)), ("sell", "s" + str(i), R.randint(96, 110)), ("change", R.randint(1, 12), R.randint(90, 110)), ("best",)]) for i in range(35)]' }),
  fn({ en: 'Orders `[price, amount, type]` (0 buy, 1 sell) arrive one after the other and are matched as above, in parts if necessary. Return the total amount left in the backlog modulo 10⁹ + 7.', hi: 'Orders `[price, amount, type]` (0 buy, 1 sell) ek-ek aate hain aur upar jaise match hote hain, zaroorat ho to tukdon mein. Backlog mein bachi kul amount 10⁹ + 7 modulo return karo.', sig: 'backlog_size(orders)', one: true,
    sol: c`import heapq

def backlog_size(orders):
    buy, sell = [], []
    for price, amount, kind in orders:
        if kind == 0:
            while amount and sell and sell[0][0] <= price:
                p, a = heapq.heappop(sell)
                take = min(a, amount)
                amount -= take
                if a > take:
                    heapq.heappush(sell, (p, a - take))
            if amount:
                heapq.heappush(buy, (-price, amount))
        else:
            while amount and buy and -buy[0][0] >= price:
                p, a = heapq.heappop(buy)
                take = min(a, amount)
                amount -= take
                if a > take:
                    heapq.heappush(buy, (p, a - take))
            if amount:
                heapq.heappush(sell, (price, amount))
    return sum(a for _, a in buy + sell) % (10 ** 9 + 7)`, ref: c`def backlog_size(orders):
    book = [[], []]
    for p, a, t in orders:
        for _ in range(a):
            o = book[1 - t]
            ok = [q for q in o if (q <= p if t == 0 else q >= p)]
            if ok:
                o.remove(min(ok) if t == 0 else max(ok))
            else:
                book[t].append(p)
    return len(book[0]) + len(book[1])`, gen: '[[R.randint(1, 12), R.randint(1, 5), R.randint(0, 1)] for _ in range(R.randint(1, 9))]', ex: ['backlog_size([[8, 1, 1], [5, 4, 0], [12, 3, 1], [4, 2, 1]]) == 6', 'backlog_size([[11, 1, 0], [11, 2, 1]]) == 1'] }),
  fn({ en: '**Sharing game.** In each round the richest child gives half of its marbles (rounded down) to the poorest one (ties: smaller index for the giver; for the receiver the smallest index among the poorest other children). Return the marbles after k rounds.', hi: '**Baantne ka khel.** Har round mein sabse ameer bachcha apne aadhe kanche (neeche round) sabse gareeb ko deta hai (barabari: dene wala chhota index; lene wala baaki sabse gareebon mein sabse chhota index). k rounds ke baad kanche return karo.', sig: 'sharing_game(marbles, k)',
    sol: c`from bisect import bisect_left, insort

def sharing_game(marbles, k):
    amount = marbles[:]
    line = sorted((a, i) for i, a in enumerate(amount))
    for _ in range(k if len(amount) > 1 else 0):
        top = line[-1][0]
        giver = line.pop(bisect_left(line, (top, -1)))[1]      # the smallest index among the richest
        receiver = line.pop(0)[1]
        half = amount[giver] // 2
        amount[giver] -= half
        amount[receiver] += half
        insort(line, (amount[giver], giver))
        insort(line, (amount[receiver], receiver))
    return amount`, ref: c`def sharing_game(marbles, k):
    a = marbles[:]
    if len(a) < 2:
        return a
    for _ in range(k):
        g = a.index(max(a))
        r = min((i for i in range(len(a)) if i != g), key=lambda i: (a[i], i))
        x = a[g] // 2
        a[g] -= x
        a[r] += x
    return a`, gen: '([R.randint(0, 40) for _ in range(R.randint(1, 6))], R.randint(0, 8))', ex: ['sharing_game([10, 0, 4], 2) == [3, 5, 6]', 'sharing_game([8, 0], 1) == [4, 4]'] }),
  cls({ name: 'TopFavourites', en: 'Counts how often things are used. `access(x)`; `top(k)` → the k most used as `(x, count)`, most used first (ties: alphabetical), in O(n + k log n): build a max-heap from all n counts and pop k times; the counts themselves must not change.', hi: 'Ginta hai cheezein kitni baar use hui. `access(x)`; `top(k)` → k sabse zyada use hui `(x, count)`, zyada pehle (barabari: alphabet), O(n + k log n) mein: saari n ginti se max-heap banao aur k baar pop; ginti khud na badle.', forbid: ['sorted', 'sort', 'nlargest', 'nsmallest', 'most_common'],
    starter: c`import heapq

class TopFavourites:
    def __init__(self):
        self._count = {}

    def access(self, x):
        pass

    def top(self, k):
        pass
`,
    sol: c`import heapq

class TopFavourites:
    def __init__(self):
        self._count = {}

    def access(self, x):
        self._count[x] = self._count.get(x, 0) + 1

    def top(self, k):
        heap = [(-n, x) for x, n in self._count.items()]
        heapq.heapify(heap)
        out = []
        for _ in range(min(k, len(heap))):
            n, x = heapq.heappop(heap)
            out.append((x, -n))
        return out`,
    ops: '[[(), ("top", 2), ("access", "a"), ("access", "b"), ("access", "c"), ("access", "b"), ("top", 2), ("top", 9), ("access", "c"), ("access", "c"), ("top", 1)]]', gen: '[()] + [("access", R.choice("abcdef")) for _ in range(15)] + [("top", R.randint(0, 7)), ("access", "z"), ("top", 7), ("top", 3)]' }),

  h('Practice: greedy with heaps', 'Practice: heaps ke saath greedy'),
  fn({ en: 'Joining two sticks costs the sum of their lengths. Return the smallest total cost to join all.', hi: 'Do chhadiyan jodne ka kharcha unki lengths ka jod. Saari jodne ka sabse kam kul kharcha return karo.', sig: 'join_sticks(sticks)', one: true,
    sol: c`import heapq

def join_sticks(sticks):
    heap, cost = sticks[:], 0
    heapq.heapify(heap)
    while len(heap) > 1:
        both = heapq.heappop(heap) + heapq.heappop(heap)     # the two shortest: they are counted most often
        cost += both
        heapq.heappush(heap, both)
    return cost`, ref: c`from functools import lru_cache
def join_sticks(sticks):
    @lru_cache(None)
    def go(s):
        if len(s) < 2:
            return 0
        return min(s[i] + s[j] + go(tuple(sorted(s[:i] + s[i + 1:j] + s[j + 1:] + (s[i] + s[j],)))) for j in range(len(s)) for i in range(j))
    return go(tuple(sorted(sticks)))`, gen: '[R.randint(1, 12) for _ in range(R.randint(1, 6))]', ex: ['join_sticks([10, 11, 4, 12, 7, 11]) == 142', 'join_sticks([10, 12, 7, 9, 12, 11]) == 159'] }),
  fn({ en: 'You start with one worker. A worker either builds one block (time `blocks[i]`) and goes home, or splits into two workers (time `split`). They work in parallel. Return the smallest time to build all blocks. Think backwards: join instead of split.', hi: 'Ek worker se shuru. Worker ya to ek block banata hai (time `blocks[i]`) aur ghar jaata hai, ya do workers mein bant-ta hai (time `split`). Sab ek saath kaam karte hain. Saare blocks ka sabse kam time return karo. Ulta socho: baantne ki jagah jodna.', sig: 'build_blocks(blocks, split)',
    sol: c`import heapq

def build_blocks(blocks, split):
    heap = blocks[:]
    heapq.heapify(heap)
    while len(heap) > 1:
        heapq.heappop(heap)                              # the faster of the two doesn't matter
        heapq.heapreplace(heap, heap[0] + split)
    return heap[0]`, ref: c`from functools import lru_cache
def build_blocks(blocks, split):
    b = tuple(sorted(blocks, reverse=True))
    @lru_cache(None)
    def go(i, w):
        if i == len(b):
            return 0
        if w == 0:
            return float("inf")
        if w >= len(b) - i:
            return b[i]
        return min(max(b[i], go(i + 1, w - 1)), split + go(i, 2 * w))
    return go(0, 1)`, gen: '([R.randint(1, 12) for _ in range(R.randint(1, 7))], R.randint(1, 6))', ex: ['build_blocks([3, 10, 1, 11, 12, 11, 10], 3) == 20', 'build_blocks([8, 3, 5, 1, 8, 2, 1], 5) == 21'] }),
  fn({ en: 'One operation halves any number (fractions allowed). Return the fewest operations that reduce the total sum by at least half.', hi: 'Ek operation kisi number ko aadha karta hai (fractions allowed). Kam se kam operations return karo jinse kul jod kam se kam aadha ho jaaye.', sig: 'halve_sum_steps(nums)', one: true,
    sol: c`import heapq

def halve_sum_steps(nums):
    heap = [-float(x) for x in nums]
    heapq.heapify(heap)
    goal, steps = sum(nums) / 2, 0
    while goal > 0:
        half = -heap[0] / 2
        heapq.heapreplace(heap, -half)
        goal -= half
        steps += 1
    return steps`, ref: c`from fractions import Fraction
def halve_sum_steps(nums):
    a = [Fraction(x) for x in nums]
    start, steps = sum(a), 0
    while 2 * sum(a) > start:
        i = a.index(max(a))
        a[i] /= 2
        steps += 1
    return steps`, gen: '[R.randint(1, 40) for _ in range(R.randint(1, 7))]', ex: ['halve_sum_steps([23, 29, 16, 31, 27, 16, 34]) == 7', 'halve_sum_steps([8, 17, 29, 7, 6, 20, 29]) == 6'] }),
  fn({ en: 'k times, add 1 to any number. Return the largest possible product of all numbers, modulo 10⁹ + 7 (maximise before taking the modulo).', hi: 'k baar kisi number mein 1 jodo. Saare numbers ka sabse bada product 10⁹ + 7 modulo return karo (modulo se pehle maximise).', sig: 'grow_product(nums, k)',
    sol: c`import heapq

def grow_product(nums, k):
    heap = nums[:]
    heapq.heapify(heap)
    for _ in range(k):
        heapq.heapreplace(heap, heap[0] + 1)      # the smallest factor gains most
    product = 1
    for x in heap:
        product = product * x % (10 ** 9 + 7)
    return product`, gen: '([R.randint(0, 9) for _ in range(R.randint(1, 6))], R.randint(1, 10))', ex: ['grow_product([8, 9, 9, 0, 7, 2], 10) == 163296', 'grow_product([9, 5, 9, 8, 1, 3], 3) == 38880'] }),
  fn({ en: 'Again and again take the smallest unmarked number (ties: smaller index), add it to the score, and mark it and its two neighbours. Return the score.', hi: 'Baar-baar sabse chhota unmarked number (barabari: chhota index) lo, score mein jodo, aur use aur uske do padosiyon ko mark karo. Score return karo.', sig: 'marking_score(nums)', one: true,
    sol: c`import heapq

def marking_score(nums):
    heap = [(x, i) for i, x in enumerate(nums)]
    heapq.heapify(heap)
    marked, score = [False] * (len(nums) + 2), 0        # shifted by 1: no border checks
    while heap:
        x, i = heapq.heappop(heap)
        if not marked[i + 1]:
            score += x
            marked[i] = marked[i + 1] = marked[i + 2] = True
    return score`, ref: c`def marking_score(nums):
    free, s = set(range(len(nums))), 0
    while free:
        i = min(free, key=lambda i: (nums[i], i))
        s += nums[i]
        free -= {i - 1, i, i + 1}
    return s`, gen: '[R.randint(1, 9) for _ in range(R.randint(1, 10))]', ex: ['marking_score([1, 4, 6, 6, 5, 8, 5, 8, 7, 4]) == 21', 'marking_score([3, 5, 5, 4, 7, 9, 3, 7]) == 10'] }),
  fn({ en: 'Class i has `total` students, `passed` of them will pass. Assign `extra` brilliant students (who always pass) to classes so that the average pass ratio is as large as possible. Return it. Always choose the class that gains most.', hi: 'Class i mein `total` students, `passed` pass honge. `extra` hoshiyaar students (jo hamesha pass) classes mein baanto taaki ausat pass ratio sabse bada ho. Use return karo. Hamesha wo class chuno jo sabse zyada paaye.', sig: 'best_average_ratio(classes, extra)', mode: 'float',
    sol: c`import heapq

def best_average_ratio(classes, extra):
    def gain(p, t):
        return (p + 1) / (t + 1) - p / t

    heap = [(-gain(p, t), p, t) for p, t in classes]
    heapq.heapify(heap)
    for _ in range(extra):
        _, p, t = heap[0]
        heapq.heapreplace(heap, (-gain(p + 1, t + 1), p + 1, t + 1))
    return sum(p / t for _, p, t in heap) / len(heap)`, ref: c`from itertools import combinations_with_replacement
def best_average_ratio(classes, extra):
    n, best = len(classes), 0
    for pick in combinations_with_replacement(range(n), extra):
        best = max(best, sum((p + pick.count(i)) / (t + pick.count(i)) for i, (p, t) in enumerate(classes)) / n)
    return best`, gen: '([(lambda t: [R.randint(0, t), t])(R.randint(1, 6)) for _ in range(R.randint(1, 4))], R.randint(0, 5))', cases: '[([[1, 5], [0, 4], [5, 6]], 2), ([[1, 6], [3, 3]], 2)]' }),
  fn({ en: '`stock[i]` balls of colour i. A ball costs as much as there are balls of its colour at that moment. Return the largest income from selling `orders` balls, modulo 10⁹ + 7. The numbers can be huge: sell whole layers at once.', hi: 'Rang i ke `stock[i]` balls. Ball ka daam us waqt us rang ki ginti jitna. `orders` balls bechne ki sabse badi kamai 10⁹ + 7 modulo. Numbers bahut bade ho sakte hain: poori parat ek saath becho.', sig: 'max_income(stock, orders)', big: '([10 ** 9 - R.randint(0, 1000) for _ in range(1000)], 10 ** 9)', limit: 2,
    sol: c`def max_income(stock, orders):
    levels = sorted(stock, reverse=True) + [0]
    income, width = 0, 0                           # width: how many colours are at the present level
    for high, low in zip(levels, levels[1:]):
        width += 1
        steps = min(high - low, orders // width)    # whole layers: high, high - 1, ...
        income += width * (high + high - steps + 1) * steps // 2
        orders -= width * steps
        if steps < high - low:                      # not enough orders for another whole layer
            income += orders * (high - steps)
            break
    return income % (10 ** 9 + 7)`, ref: c`import heapq
def max_income(stock, orders):
    h = [-x for x in stock]
    heapq.heapify(h)
    s = 0
    for _ in range(orders):
        s -= h[0]
        heapq.heapreplace(h, h[0] + 1)
    return s % (10 ** 9 + 7)`, gen: '(lambda s: (s, R.randint(1, sum(s))))([R.randint(1, 9) for _ in range(R.randint(1, 5))])', ex: ['max_income([7, 5, 6, 9, 9], 17) == 108', 'max_income([7, 7, 8, 6, 2], 27) == 113'] }),
  fn({ en: 'Alice and Bob take stones in turn, Alice first. Stone i is worth a[i] to Alice and b[i] to Bob. Both play optimally. Return 1 if Alice wins, −1 if Bob wins, 0 for a draw. (Taking a stone gains your value **and** takes away the other\'s value: so the order is a[i] + b[i].)', hi: 'Alice aur Bob baari-baari patthar lete hain, Alice pehle. Patthar i Alice ke liye a[i], Bob ke liye b[i]. Dono optimal khelte hain. Alice jeete to 1, Bob to −1, draw 0. (Patthar lena tumhari value deta hai **aur** doosre ki value chheenta hai: isliye kram a[i] + b[i].)', sig: 'stone_duel(a, b)',
    sol: c`def stone_duel(a, b):
    order = sorted(range(len(a)), key=lambda i: -(a[i] + b[i]))
    diff = sum(a[i] for i in order[::2]) - sum(b[i] for i in order[1::2])
    return (diff > 0) - (diff < 0)`, ref: c`from functools import lru_cache
def stone_duel(a, b):
    n = len(a)
    @lru_cache(None)
    def go(mask, turn):
        moves = [i for i in range(n) if not mask >> i & 1]
        if not moves:
            return 0
        if turn == 0:
            return max(a[i] + go(mask | 1 << i, 1) for i in moves)
        return min(-b[i] + go(mask | 1 << i, 0) for i in moves)
    d = go(0, 0)
    return (d > 0) - (d < 0)`, gen: '(lambda n: ([R.randint(1, 6) for _ in range(n)], [R.randint(1, 6) for _ in range(n)]))(R.randint(1, 6))', ex: ['stone_duel([3, 4, 2, 4, 3, 6], [4, 1, 3, 2, 4, 1]) == 1', 'stone_duel([3, 2, 4, 5], [4, 5, 3, 2]) == 0'] }),
  fn({ en: 'A subsequence sum is the sum of any selection (the empty one is 0). Return the k-th largest of all 2ⁿ sums. Start with the largest sum; then each step removes a set of absolute values: generate these sets in increasing order with a heap.', hi: 'Subsequence sum kisi bhi chunaav ka jod hai (khaali ka 0). Saare 2ⁿ sums mein k-va sabse bada return karo. Sabse bade sum se shuru; phir har kadam absolute values ka ek set hatata hai: ye sets heap se badhte kram mein banao.', sig: 'kth_subset_sum(nums, k)',
    sol: c`import heapq

def kth_subset_sum(nums, k):
    top = sum(x for x in nums if x > 0)
    loss = sorted(abs(x) for x in nums)
    heap = [(loss[0], 0)]                    # (loss of a set, index of its largest element)
    lost = 0
    for _ in range(k - 1):
        lost, i = heapq.heappop(heap)
        if i + 1 < len(loss):
            heapq.heappush(heap, (lost + loss[i + 1], i + 1))              # add the next one
            heapq.heappush(heap, (lost - loss[i] + loss[i + 1], i + 1))    # or exchange
    return top - lost`, ref: c`from itertools import combinations
def kth_subset_sum(nums, k):
    s = [sum(c) for r in range(len(nums) + 1) for c in combinations(nums, r)]
    return sorted(s, reverse=True)[k - 1]`, gen: '(lambda n: ([R.randint(-9, 9) for _ in range(n)], R.randint(1, 2 ** n)))(R.randint(1, 6))', ex: ['kth_subset_sum([-5, -9, -2, -9, -5, -8], 31) == -19', 'kth_subset_sum([-3, -9, -7, 1, -7], 24) == -17'] }),
  fn({ en: 'One operation moves an element to the end. Return the fewest operations so that no prefix sum is negative (always possible).', hi: 'Ek operation element ko ant mein bhejta hai. Kam se kam operations taaki koi prefix sum negative na ho (hamesha sambhav).', sig: 'moves_to_end(nums)', one: true,
    sol: c`import heapq

def moves_to_end(nums):
    total, moves, negative = 0, 0, []
    for x in nums:
        total += x
        if x < 0:
            heapq.heappush(negative, x)
        if total < 0:                               # regret: send the worst one to the end
            total -= heapq.heappop(negative)
            moves += 1
    return moves`, ref: c`from itertools import combinations
def moves_to_end(nums):
    n = len(nums)
    for r in range(n + 1):
        for c in combinations(range(n), r):
            row = [nums[i] for i in range(n) if i not in c] + sorted((nums[i] for i in c), reverse=True)
            s, ok = 0, True
            for x in row:
                s += x
                ok = ok and s >= 0
            if ok:
                return r`, gen: '(lambda a: a + [max(0, -sum(a))])([R.randint(-6, 6) for _ in range(R.randint(1, 7))])', ex: ['moves_to_end([-1, 0, -2, -5, -2, -2, -1, 13]) == 6', 'moves_to_end([-5, 6, -4, -1, -3, 5, 2]) == 2'] }),
  fn({ en: 'Water on a **map** of heights: return how much is trapped after rain. Start with all border cells in a heap; always go on from the lowest border cell; a lower neighbour is filled up to the present water level.', hi: 'Heights ke **map** par paani: baarish ke baad kitna rukta hai return karo. Saare border cells heap mein se shuru; hamesha sabse neeche border cell se aage; neecha padosi abhi ke water level tak bharta hai.', sig: 'trapped_on_map(heights)', one: true,
    sol: c`import heapq

def trapped_on_map(heights):
    rows, cols = len(heights), len(heights[0])
    border = [(heights[r][q], r, q) for r in range(rows) for q in range(cols)
              if r in (0, rows - 1) or q in (0, cols - 1)]
    seen = {(r, q) for _, r, q in border}
    heapq.heapify(border)
    water = 0
    while border:
        level, r, q = heapq.heappop(border)               # the weakest place of the wall
        for a, b in ((r + 1, q), (r - 1, q), (r, q + 1), (r, q - 1)):
            if 0 <= a < rows and 0 <= b < cols and (a, b) not in seen:
                seen.add((a, b))
                water += max(0, level - heights[a][b])
                heapq.heappush(border, (max(level, heights[a][b]), a, b))
    return water`, ref: c`def trapped_on_map(h):
    R, C = len(h), len(h[0])
    w = [[h[r][q] if r in (0, R - 1) or q in (0, C - 1) else 99 for q in range(C)] for r in range(R)]
    changed = True
    while changed:
        changed = False
        for r in range(1, R - 1):
            for q in range(1, C - 1):
                v = max(h[r][q], min(w[r - 1][q], w[r + 1][q], w[r][q - 1], w[r][q + 1]))
                if v < w[r][q]:
                    w[r][q], changed = v, True
    return sum(w[r][q] - h[r][q] for r in range(R) for q in range(C))`, gen: '(lambda r, w: [[R.randint(0, 7) for _ in range(w)] for _ in range(r)])(R.randint(1, 6), R.randint(1, 6))', ex: ['trapped_on_map([[0, 7, 3], [1, 6, 1], [4, 2, 6], [3, 4, 2]]) == 2', 'trapped_on_map([[0], [1], [7], [3], [2]]) == 0'] }),
  cls({ name: 'SeatManager', en: '`SeatManager(n)`: seats 1…n are free. `reserve()` → smallest free seat (always one there); `unreserve(seat)`. The constructor should be O(1).', hi: '`SeatManager(n)`: seats 1…n khaali. `reserve()` → sabse chhoti khaali seat (hamesha hoti hai); `unreserve(seat)`. Constructor O(1) ho.',
    starter: c`class SeatManager:
    def __init__(self, n):
        pass

    def reserve(self):
        pass

    def unreserve(self, seat):
        pass
`,
    sol: c`import heapq

class SeatManager:
    def __init__(self, n):
        self._fresh, self._returned = 1, []      # seats from _fresh on were never used

    def reserve(self):
        if self._returned:
            return heapq.heappop(self._returned)
        self._fresh += 1
        return self._fresh - 1

    def unreserve(self, seat):
        heapq.heappush(self._returned, seat)`,
    ops: '[[(20,), (\'reserve\',), (\'reserve\',), (\'reserve\',), (\'reserve\',), (\'reserve\',), (\'reserve\',), (\'reserve\',), (\'reserve\',), (\'reserve\',), (\'reserve\',), (\'reserve\',), (\'unreserve\', 3), (\'reserve\',), (\'unreserve\', 5), (\'reserve\',), (\'unreserve\', 1), (\'reserve\',), (\'unreserve\', 6)]]', gen: '(lambda taken: [(20,)] + [(lambda r: (taken.append(next(s for s in range(1, 30) if s not in taken)), ("reserve",))[1] if r < 0.6 or not taken else ("unreserve", taken.pop(R.randrange(len(taken)))))(R.random()) for _ in range(18)])([])' }),
  fn({ en: '`items` = `[student, score]`; every student has at least 5 scores. Return `[student, average of the 5 best (rounded down)]`, sorted by student.', hi: '`items` = `[student, score]`; har student ke kam se kam 5 scores. `[student, 5 sabse acche ka ausat (neeche round)]`, student se sorted.', sig: 'high_five(items)', one: true,
    sol: c`import heapq
from collections import defaultdict

def high_five(items):
    best = defaultdict(list)
    for student, score in items:
        heapq.heappush(best[student], score)
        if len(best[student]) > 5:
            heapq.heappop(best[student])
    return [[s, sum(best[s]) // 5] for s in sorted(best)]`, gen: '(lambda L: R.sample(L, len(L)))([[s, R.randint(0, 100)] for s in R.sample(range(1, 9), R.randint(1, 3)) for _ in range(R.randint(5, 8))])', ex: ['high_five([[1, 4], [1, 1], [1, 57], [1, 44], [1, 39]]) == [[1, 29]]', 'high_five([[7, 69], [7, 58], [7, 9], [7, 8], [7, 12]]) == [[7, 31]]'] }),
  fn({ en: 'm shops with n items each; every row is sorted in falling order. On day d = 1, 2, … you buy the last remaining item of some shop and pay price · d. All m·n items are bought. Return the largest total.', hi: 'm dukaanein, har ek mein n items; har row ghatte kram mein. Din d = 1, 2, … par kisi dukaan ka aakhri bacha item lo, daam price · d. Saare m·n items. Sabse bada kul return karo.', sig: 'max_spending(values)', one: true,
    sol: c`import heapq

def max_spending(values):
    heap = [(row[-1], i, len(row) - 1) for i, row in enumerate(values)]
    heapq.heapify(heap)
    total, day = 0, 0
    while heap:
        price, i, j = heapq.heappop(heap)           # the cheapest today, the expensive ones later
        day += 1
        total += price * day
        if j:
            heapq.heappush(heap, (values[i][j - 1], i, j - 1))
    return total`, ref: c`def max_spending(values):
    return sum(d * x for d, x in enumerate(sorted(x for row in values for x in row), 1))`, gen: '(lambda n: [sorted((R.randint(1, 9) for _ in range(n)), reverse=True) for _ in range(R.randint(1, 4))])(R.randint(1, 4))', ex: ['max_spending([[8, 7, 3, 1], [9, 7, 4, 1], [9, 6, 4, 4]]) == 520', 'max_spending([[3, 2], [3, 1], [4, 2]]) == 62'] }),

  h('Practice: programs with input and output', 'Practice: input-output wale programs'),
  prog({ en: '**CPU scheduler.** Every input line is one time slice: either `add name length priority` or `nothing`; after the last line (`end`) no more jobs come, and the program runs on until all jobs are done. Priorities go from −20 (most important) to 19. In each slice first the command is handled; then, if the CPU is free, it takes the job with the smallest priority number (ties: the job added first); a job is never interrupted and runs `length` slices. Print for each slice the name of the running job, or `idle`. (The line `end` is not a time slice.)', hi: '**CPU scheduler.** Har input line ek time slice hai: `add name length priority` ya `nothing`; aakhri line (`end`) ke baad naye jobs nahi, aur program saare jobs khatam hone tak chalta hai. Priorities −20 (sabse zaroori) se 19. Har slice mein pehle command; phir CPU free ho to sabse chhote priority number ka job (barabari: jo pehle juda); job kabhi beech mein nahi rukta aur `length` slices chalta hai. Har slice ke liye chalte job ka naam, ya `idle` print karo. (`end` line time slice nahi hai.)',
    sol: c`import heapq

waiting, number = [], 0
name, left = None, 0                          # the running job and its remaining slices
more = True
while more or waiting or left:
    if more:
        command = input().split()
        if command[0] == "end":
            more = False
            continue
        if command[0] == "add":
            number += 1
            heapq.heappush(waiting, (int(command[3]), number, command[1], int(command[2])))
    if left == 0 and waiting:
        _, _, name, left = heapq.heappop(waiting)
    if left:
        print(name)
        left -= 1
    else:
        print("idle")`, inputs: ['nothing\nadd backup 3 10\nadd video 2 0\nadd virus 1 -20\nnothing\nend', 'end'], gen: '"\\n".join([R.choice(["nothing", f"add job{i} {R.randint(1, 3)} {R.randint(-20, 19)}", f"add job{i} {R.randint(1, 3)} {R.randint(-20, 19)}"]) for i in range(R.randint(1, 7))] + ["end"])' }),
  prog({ en: '**Control tower.** Read n and then n lines `time kind name` (kind `landing` or `takeoff`, times not sorted). There are two runways; an operation blocks its runway for 2 minutes if it is a takeoff and for 3 if it is a landing. As soon as a runway is free, the waiting plane with a landing request goes first; then the earlier request time; then the input order. Requests of time t can be served at time t. If both runways are free, runway 1 is used. Print `start runway name` for each operation, in order of the start.', hi: '**Control tower.** n aur phir n lines `time kind name` padho (kind `landing` ya `takeoff`, times sorted nahi). Do runways; takeoff runway ko 2 minute rokta hai, landing 3. Runway khaali hote hi landing request wala plane pehle; phir pehle ka request time; phir input ka kram. Time t ki request time t par serve ho sakti hai. Dono runways khaali ho to runway 1. Har operation ke liye `start runway name`, start ke kram mein print karo.',
    sol: c`import heapq

requests = []
for number in range(int(input())):
    time, kind, name = input().split()
    requests.append((int(time), number, kind, name))
requests.sort(reverse=True)

waiting, clock = [], 0
free_from = [0, 0]                                 # when runway 1 and runway 2 are free again
while requests or waiting:
    clock = max(clock, min(free_from))
    if not waiting:                                # nobody is there: jump to the next request
        clock = max(clock, requests[-1][0])
    while requests and requests[-1][0] <= clock:
        time, number, kind, name = requests.pop()
        heapq.heappush(waiting, (kind == "takeoff", time, number, name))
    takeoff, _, _, name = heapq.heappop(waiting)
    runway = 0 if free_from[0] <= clock else 1
    print(clock, runway + 1, name)
    free_from[runway] = clock + (2 if takeoff else 3)`, inputs: ['5\n0 landing AI101\n1 takeoff UK220\n1 landing 6E33\n2 takeoff SG8\n20 landing AI7'], gen: '(lambda n: "\\n".join([str(n)] + [f"{R.randint(0, 12)} {R.choice([\'landing\', \'takeoff\'])} F{i}" for i in range(n)]))(R.randint(1, 8))' }),
  prog({ en: '**Sweet biscuits.** Line 1: n and k; line 2: the sweetness of n biscuits. As long as one is less sweet than k, combine the two least sweet ones into a new one with sweetness `least + 2 · second`. Print the number of steps, or −1 if it is impossible.', hi: '**Meethe biscuits.** Line 1: n aur k; line 2: n biscuits ki mithaas. Jab tak koi k se kam meetha ho, do sabse kam meethe jodo: nayi mithaas `sabse kam + 2 · doosra`. Kadam ki ginti, ya na ho sake to −1 print karo.',
    sol: c`import heapq

n, k = map(int, input().split())
heap = list(map(int, input().split()))
heapq.heapify(heap)
steps = 0
while heap[0] < k and len(heap) > 1:
    least = heapq.heappop(heap)
    heapq.heapreplace(heap, least + 2 * heap[0])
    steps += 1
print(steps if heap[0] >= k else -1)`, inputs: ['5 10\n8 1 12 3 2', '2 50\n4 3'], gen: '(lambda n: f"{n} {R.randint(1, 30)}\\n" + " ".join(str(R.randint(0, 12)) for _ in range(n)))(R.randint(1, 8))' }),
  prog({ en: '**Happy customers.** Read n, then n lines `arrival duration`. One cook makes one pizza at a time. He can\'t know who will come later, so he never stands idle while somebody waits, and whenever he is free he takes the **shortest** pizza among the customers who have arrived (it hardly delays the others). The waiting time runs from arrival to the finished pizza. Print the average waiting time, rounded down.', hi: '**Khush customers.** n aur n lines `arrival duration` padho. Ek cook ek waqt mein ek pizza banata hai. Use pata nahi ki baad mein kaun aayega, isliye koi intezaar kar raha ho to woh khaali nahi baithta, aur khaali hote hi aaye hue customers mein se **sabse chhota** pizza leta hai (baakiyon ko sabse kam deri). Waiting time aane se pizza tayyar hone tak. Ausat waiting time, neeche round karke print karo.',
    sol: c`import heapq

n = int(input())
people = sorted((tuple(map(int, input().split())) for _ in range(n)), reverse=True)
heap, clock, total = [], 0, 0
for _ in range(n):
    if not heap:
        clock = max(clock, people[-1][0])
    while people and people[-1][0] <= clock:
        arrival, duration = people.pop()
        heapq.heappush(heap, (duration, arrival))       # the shortest job first
    duration, arrival = heapq.heappop(heap)
    clock += duration
    total += clock - arrival
print(total // n)`, inputs: ['4\n2 5\n0 4\n3 1\n3 2', '2\n0 2\n9 1'], gen: '(lambda n: f"{n}\\n" + "\\n".join(f"{R.randint(0, 10)} {R.randint(1, 9)}" for _ in range(n)))(R.randint(1, 8))' }),
  prog({ en: '**Potions.** n potions stand in a row; you go from left to right once and drink or skip each. Potion i changes your health by aᵢ. Health starts at 0 and must never be negative. Read n and the numbers; print the largest number of potions you can drink.', hi: '**Potions.** Line mein n potions; left se right ek baar jaao, har ek piyo ya chhodo. Potion i health ko aᵢ se badalti hai. Health 0 se shuru, kabhi negative nahi. n aur numbers padho; zyada se zyada kitni pi sakte ho, print karo.',
    sol: c`import heapq

n = int(input())
health, drunk = 0, []
for a in map(int, input().split()):
    health += a
    heapq.heappush(drunk, a)
    if health < 0:                         # regret: undo the worst potion so far
        health -= heapq.heappop(drunk)
print(len(drunk))`, inputs: ['5\n3 -2 -4 1 -1'], gen: '(lambda n: f"{n}\\n" + " ".join(str(R.randint(-6, 6)) for _ in range(n)))(R.randint(1, 10))' }),
  prog({ en: '**Buy low, sell high.** You know the share price of each of the next n days. On each day you can buy one share, sell one share, or do nothing; you start with none and end with none. Print the largest profit. (Greedy with regret: a sale can later be cancelled by buying back at the same price.)', hi: '**Sasta kharido, mehnga becho.** Agle n din ke share price pata hain. Har din ek share kharid sakte ho, ek bech sakte ho, ya kuch nahi; shuru aur ant mein kuch nahi. Sabse bada munafa print karo. (Greedy with regret: bechna baad mein usi daam par wapas kharid kar radd ho sakta hai.)',
    sol: c`import heapq

n = int(input())
heap, profit = [], 0
for price in map(int, input().split()):
    heapq.heappush(heap, price)
    if heap[0] < price:
        profit += price - heapq.heappop(heap)     # buy then, sell today
        heapq.heappush(heap, price)               # or: hand this sale over to a later day
print(profit)`, inputs: ['7\n6 3 8 5 9 2 4'], gen: '(lambda n: f"{n}\\n" + " ".join(str(R.randint(1, 15)) for _ in range(n)))(R.randint(1, 10))' }),
  prog({ en: '**OPPE-style: help desk.** Commands until `end`: `new name level` (level 1 = most urgent, up to 5), `raise name` (the level number gets 1 smaller, at least 1), `next` (print and remove the most urgent ticket; ties: the one entered first; `empty` if there is none), `count` (print the number of open tickets). Names are different.', hi: '**OPPE-style: help desk.** `end` tak commands: `new name level` (level 1 = sabse zaroori, 5 tak), `raise name` (level number 1 chhota, kam se kam 1), `next` (sabse zaroori ticket print aur hatao; barabari: jo pehle aaya; na ho to `empty`), `count` (khule tickets ki ginti print). Naam alag hain.',
    sol: c`import heapq

heap, ticket, number = [], {}, 0              # ticket: name -> (level, number)
while True:
    command, *rest = input().split()
    if command == "end":
        break
    if command == "new":
        number += 1
        ticket[rest[0]] = (int(rest[1]), number)
        heapq.heappush(heap, (*ticket[rest[0]], rest[0]))
    elif command == "raise" and rest[0] in ticket:
        level, n = ticket[rest[0]]
        ticket[rest[0]] = (max(1, level - 1), n)
        heapq.heappush(heap, (*ticket[rest[0]], rest[0]))
    elif command == "count":
        print(len(ticket))
    elif command == "next":
        while heap and ticket.get(heap[0][2]) != heap[0][:2]:
            heapq.heappop(heap)               # done already, or an old level
        if heap:
            name = heapq.heappop(heap)[2]
            del ticket[name]
            print(name)
        else:
            print("empty")`, inputs: ['new asha 3\nnew ravi 2\nnew neha 3\nraise neha\nraise neha\nnext\nnext\ncount\nnext\nnext\nend'], gen: '(lambda names: "\\n".join([f"new {n} {R.randint(1, 5)}" for n in names[:3]] + [R.choice([f"raise {R.choice(names[:3])}", "next", "count", f"raise {R.choice(names[:3])}"]) for _ in range(6)] + [f"new {n} {R.randint(1, 5)}" for n in names[3:]] + ["next", "count", "next", "next", "end"]))(R.sample(["asha", "ravi", "neha", "omi", "tara", "zoya"], 5))' }),
);
