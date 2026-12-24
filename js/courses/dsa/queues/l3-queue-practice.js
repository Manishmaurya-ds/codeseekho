// DSA › Queues › 3. Queue applications and mixed practice (interview, contest, OPPE style). Original wording.
import { c, p, h, tip, warn, ex, quiz, mcq, out, fn, cls, prog, lesson } from '../kit.js';

export default lesson('queue-practice', 'Queue applications and practice set', 'Queue ke use aur practice set',
  p(`Queues shine in **simulations**: programs that imitate a process in time, like a bank counter, a printer, a game, or a network. The recipe is nearly always the same:

1. What are the **events**, and at what times do they happen?
2. Who is **waiting**? That's your queue. Store with each one whatever you need later (arrival time, remaining work).
3. Move time forward, from event to event. At each event update the queue and your measurements.

The second big use is **exploring by distance**. Put the start in a queue. Take the front, add all its new neighbours at the back. Everything at distance 1 comes out before anything at distance 2, and so on. This is **breadth-first search (BFS)**; here you meet it in small number puzzles, later in trees and graphs.`,
    `Queues **simulations** mein chamakti hain: programs jo time ke saath kisi process ki nakal karte hain, jaise bank counter, printer, game ya network. Recipe lagbhag hamesha same hai:

1. **Events** kya hain, aur kis time par hote hain?
2. **Intezaar** kaun kar raha hai? Wahi tumhari queue hai. Har ek ke saath wo rakho jo baad mein chahiye (aane ka time, bacha kaam).
3. Time ko event se event aage badhao. Har event par queue aur apne naap update karo.

Doosra bada use hai **doori ke hisaab se khoj**. Start ko queue mein rakho. Aage wala lo, uske saare naye padosi peeche jodo. Doori 1 ki har cheez doori 2 se pehle nikalti hai, aur aise hi. Yahi **breadth-first search (BFS)** hai; yahan chhoti number puzzles mein milega, baad mein trees aur graphs mein.`),
  ex('A bank with one counter', 'Ek counter wala bank', c`from collections import deque

def bank(arrivals, minutes_each):
    """arrivals: sorted arrival minutes. Returns how long each customer waited."""
    waiting, waits, free_at = deque(arrivals), [], 0
    while waiting:
        came = waiting.popleft()
        start = max(came, free_at)       # begin when the customer is there AND the counter is free
        waits.append(start - came)
        free_at = start + minutes_each
    return waits

print(bank([0, 1, 2, 30], 5))`,
    `- We jump from customer to customer instead of from minute to minute: much faster when times are large.
- \`max(came, free_at)\` is the key line of almost every queue simulation: whichever happens later decides.
- Customer 3 waits 8 minutes: he came at 2, and the two before him keep the counter busy until 10.`,
    `- Hum minute dar minute ki jagah customer se customer koodte hain: bade times par bahut tez.
- \`max(came, free_at)\` lagbhag har queue simulation ki mukhya line hai: jo baad mein ho wahi tay karta hai.
- Customer 3 ko 8 minute rukna pada: wo 2 par aaya, aur usse pehle ke do counter ko 10 tak busy rakhte hain.`),
  ex('Fewest steps from 1 to a number (BFS)', '1 se kisi number tak kam se kam kadam (BFS)', c`from collections import deque

def fewest_steps(target):
    """Allowed steps: add 1, or double."""
    q, seen = deque([(1, 0)]), {1}
    while q:
        x, steps = q.popleft()
        if x == target:
            return steps                 # the first time we see it is the shortest way
        for y in (x + 1, 2 * x):
            if y <= target and y not in seen:
                seen.add(y)              # mark when it ENTERS the queue
                q.append((y, steps + 1))

print([fewest_steps(n) for n in (1, 5, 10, 100)])`,
    `- The queue holds numbers in the order of their distance from 1: first everything reachable in 1 step, then in 2 steps…
- \`seen\` stops us from adding the same number twice; without it the queue would explode.
- 10 needs 4 steps: 1 → 2 → 4 → 5 → 10.`,
    `- Queue numbers ko 1 se doori ke kram mein rakhti hai: pehle 1 kadam wale, phir 2 kadam wale…
- \`seen\` ek hi number do baar jodne se rokta hai; iske bina queue phat jaati.
- 10 ko 4 kadam chahiye: 1 → 2 → 4 → 5 → 10.`),
  tip(`In BFS mark something as seen when you **put it into** the queue, not when you take it out. Otherwise it can enter many times before its turn comes.`,
    `BFS mein cheez ko seen tab mark karo jab use queue mein **daalo**, nikaalte waqt nahi. Warna apni baari se pehle wo kai baar aa sakti hai.`),

  quiz(
    mcq('Shares are bought: 10 at ₹20, then 5 at ₹24. You sell 12 at ₹30, first bought = first sold. Profit?', 'Shares khareede: 10, ₹20 par, phir 5, ₹24 par. 12, ₹30 par beche, pehle khareeda = pehle becha. Munaafa?', ['₹112', '₹120', '₹72', '₹100'], 0, '10 · 10 + 2 · 6 = 112.', '10 · 10 + 2 · 6 = 112.'),
    mcq('Four people (2, 4, 10 and 20 minutes) cross a bridge at night with **one lamp**, at most two at a time at the slower speed. What is the trick that beats "the fastest walks everyone over"?', 'Chaar log (2, 4, 10 aur 20 minute) raat mein **ek lamp** ke saath pul paar karte hain, ek baar mein zyada se zyada do, dheeme ki speed par. "Sabse tez sabko le jaaye" se behtar trick kya hai?', [['Let the two slowest cross together, with a fast one waiting there to bring the lamp back', 'Do sabse dheeme saath jaayen, aur udhar ek tez pehle se ho jo lamp wapas laaye'], ['Send the slowest first, alone', 'Sabse dheema pehle akela jaaye'], ['It makes no difference', 'Koi farak nahi']], 0, '2+4 go (4), 2 returns (2), 10+20 go (20), 4 returns (4), 2+4 go (4): 34 minutes instead of 38.', '2+4 jaate (4), 2 wapas (2), 10+20 jaate (20), 4 wapas (4), 2+4 jaate (4): 38 ki jagah 34 minute.'),
    out('from collections import deque\nq, r = deque(["1"]), []\nfor _ in range(5):\n    s = q.popleft()\n    r.append(s)\n    q.append(s + "0")\n    q.append(s + "1")\nprint(r)', "['1', '10', '11', '100', '101']", 'A queue lists the binary numbers in increasing order.', 'Queue binary numbers ko badhte kram mein deti hai.'),
    mcq('BFS from a start finds the shortest number of steps because…', 'Start se BFS kam se kam kadam dhoondhta hai kyunki…', [['everything at distance d leaves the queue before anything at distance d + 1', 'doori d ki har cheez doori d + 1 wali se pehle queue se nikalti hai'], ['the queue is sorted by value', 'queue value se sorted hai'], ['it tries every path', 'wo har raasta try karta hai']], 0, 'So the first arrival is by a shortest route.', 'Isliye pehli baar pahunchna sabse chhote raaste se hota hai.'),
  ),

  h('Practice: simulations', 'Practice: simulations'),
  fn({ en: 'Customers arrive at the sorted times `arrivals[i]` and need `needs[i]` minutes. There are `counters` equal counters and **one** line. Whoever is first in line goes to the counter that becomes free first. Return each customer\'s waiting time.', hi: 'Customers sorted times `arrivals[i]` par aate hain aur `needs[i]` minute chahiye. `counters` barabar counters aur **ek** line hai. Line mein aage wala us counter par jaata hai jo sabse pehle free ho. Har customer ka intezaar time return karo.', sig: 'waiting_times(arrivals, needs, counters)',
    sol: c`def waiting_times(arrivals, needs, counters):
    free_at, waits = [0] * counters, []
    for came, need in zip(arrivals, needs):
        k = free_at.index(min(free_at))       # the counter that is free first
        start = max(came, free_at[k])
        waits.append(start - came)
        free_at[k] = start + need
    return waits`, ref: c`def waiting_times(arrivals, needs, counters):
    busy, waits, i, t, start = [], [0] * len(needs), 0, 0, {}
    line = []
    while len(start) < len(needs):
        busy = [b for b in busy if b > t]
        while i < len(arrivals) and arrivals[i] <= t:
            line.append(i)
            i += 1
        while line and len(busy) < counters:
            j = line.pop(0)
            start[j] = t
            waits[j] = t - arrivals[j]
            busy.append(t + needs[j])
        t += 1
    return waits`, gen: '(lambda n: (sorted(rand_list(R, n, lo=0, hi=15)), rand_list(R, n, lo=1, hi=8), R.randint(1, 3)))(R.randint(1, 8))', ex: ['waiting_times([0, 1, 2, 3], [5, 5, 5, 5], 2) == [0, 0, 3, 3]', 'waiting_times([0, 9], [2, 2], 1) == [0, 0]'] }),
  fn({ en: '**Profit with first-in-first-out.** `trades` is a list of `("buy", shares, price)` and `("sell", shares, price)` in time order. When you sell, the shares you have held **longest** go first. Return the total gain (negative for a loss). You never sell more than you own.', hi: '**First-in-first-out munaafa.** `trades` time ke kram mein `("buy", shares, price)` aur `("sell", shares, price)` ki list hai. Bechne par **sabse purane** shares pehle jaate hain. Kul faayda (nuksaan ho to negative) return karo. Kabhi apne paas se zyada nahi bechte.', sig: 'fifo_gain(trades)', one: true,
    sol: c`from collections import deque

def fifo_gain(trades):
    held, gain = deque(), 0                 # [shares left, price paid], oldest first
    for kind, shares, price in trades:
        if kind == "buy":
            held.append([shares, price])
            continue
        while shares:
            lot = held[0]
            part = min(shares, lot[0])
            gain += part * (price - lot[1])
            lot[0] -= part
            shares -= part
            if lot[0] == 0:
                held.popleft()
    return gain`, ref: c`def fifo_gain(trades):
    one_by_one, gain = [], 0
    for kind, shares, price in trades:
        for _ in range(shares):
            if kind == "buy":
                one_by_one.append(price)
            else:
                gain += price - one_by_one.pop(0)
    return gain`, gen: '(lambda own: [(lambda b: (own.__setitem__(0, own[0] + b), ("buy", b, R.randint(1, 50)))[1] if own[0] == 0 or R.random() < 0.55 else (lambda s: (own.__setitem__(0, own[0] - s), ("sell", s, R.randint(1, 50)))[1])(R.randint(1, own[0])))(R.randint(1, 20)) for _ in range(R.randint(1, 8))])([0])', ex: ['fifo_gain([("buy", 40, 10), ("buy", 60, 15), ("sell", 70, 12)]) == -10', 'fifo_gain([("buy", 5, 3)]) == 0'] }),
  fn({ en: '**Bridge at night.** n people must cross a bridge with one lamp. At most two walk together, at the slower one\'s speed, and somebody has to bring the lamp back while others are waiting. Given the crossing times, return the smallest total time. (With the two fastest a ≤ b and the two slowest y ≤ z the best way to move both slow ones is min(a + 2b + z, 2a + y + z).)', hi: '**Raat ka pul.** n logon ko ek lamp ke saath pul paar karna hai. Zyada se zyada do saath, dheeme wale ki speed par, aur jab tak log baaki hain kisi ko lamp wapas laana hai. Paar karne ke times diye hain, kam se kam kul time return karo. (Do sabse tez a ≤ b aur do sabse dheeme y ≤ z ke saath dono dheemon ko le jaane ka sabse accha tareeka min(a + 2b + z, 2a + y + z) hai.)', sig: 'bridge_time(times)', one: true,
    sol: c`def bridge_time(times):
    t, total = sorted(times), 0
    while len(t) > 3:
        a, b, y, z = t[0], t[1], t[-2], t[-1]
        total += min(a + 2 * b + z, 2 * a + y + z)
        t = t[:-2]                         # the two slowest are across
    return total + (sum(t) if len(t) == 3 else t[-1])`, ref: c`import heapq
from itertools import combinations

def bridge_time(times):
    n = len(times)
    full = (1 << n) - 1
    dist, heap = {(full, 0): 0}, [(0, full, 0)]     # who is still on the start side, where the lamp is
    while heap:
        d, left, side = heapq.heappop(heap)
        if left == 0:
            return d
        if d > dist[(left, side)]:
            continue
        here = [i for i in range(n) if (left >> i & 1) == (side == 0)]
        for group in list(combinations(here, 1)) + list(combinations(here, 2)):
            new = left
            for i in group:
                new ^= 1 << i
            key, nd = (new, 1 - side), d + max(times[i] for i in group)
            if nd < dist.get(key, 10 ** 9):
                dist[key] = nd
                heapq.heappush(heap, (nd, new, 1 - side))`, gen: 'rand_list(R, R.randint(1, 6), lo=1, hi=20)', ex: ['bridge_time([1, 2, 5, 10]) == 17', 'bridge_time([2, 4, 10, 20]) == 34', 'bridge_time([7]) == 7'] }),
  fn({ en: 'Each task (a letter) takes one unit of time; between two equal tasks there must be at least n other units (other tasks or idle). Return the least total time.', hi: 'Har task (letter) ek time unit leta hai; do same tasks ke beech kam se kam n units (doosre tasks ya khaali) hone chahiye. Kam se kam kul time return karo.', sig: 'least_interval(tasks, n)',
    sol: c`from collections import Counter

def least_interval(tasks, n):
    counts = Counter(tasks).values()
    top = max(counts)
    frame = (top - 1) * (n + 1) + sum(k == top for k in counts)   # A _ _ A _ _ A plus equals of A
    return max(frame, len(tasks))`, ref: c`import heapq
from collections import Counter, deque

def least_interval(tasks, n):
    heap = [-k for k in Counter(tasks).values()]
    heapq.heapify(heap)
    cooling, time = deque(), 0
    while heap or cooling:
        time += 1
        if heap:
            k = heapq.heappop(heap) + 1
            if k:
                cooling.append((time + n, k))
        if cooling and cooling[0][0] == time:
            heapq.heappush(heap, cooling.popleft()[1])
    return time`, gen: '([R.choice("ABCD") for _ in range(R.randint(1, 12))], R.randint(0, 4))', ex: ['least_interval([\'C\', \'A\', \'C\', \'A\', \'B\', \'D\', \'C\', \'B\'], 4) == 11', 'least_interval([\'D\', \'D\', \'C\', \'B\'], 4) == 6'] }),
  fn({ en: 'On day 1 one person learns a secret. Everybody tells one new person per day, starting `delay` days after learning it, and forgets it `forget` days after learning it (no telling on that day). Return how many people know the secret at the end of day n, modulo 10⁹ + 7. Keep a queue of (day learned, how many).', hi: 'Din 1 par ek vyakti ko raaz pata chalta hai. Har ek, jaanne ke `delay` din baad se, roz ek naye vyakti ko bataata hai, aur jaanne ke `forget` din baad bhool jaata hai (us din nahi bataata). Din n ke ant mein kitne log raaz jaante hain, modulo 10⁹ + 7. (kis din jaana, kitne) ki queue rakho.', sig: 'people_aware(n, delay, forget)',
    sol: c`from collections import deque

def people_aware(n, delay, forget):
    waiting, telling, active = deque([(1, 1)]), deque(), 0      # not yet telling / telling now
    for day in range(2, n + 1):
        while waiting and waiting[0][0] + delay <= day:
            group = waiting.popleft()
            telling.append(group)
            active += group[1]
        while telling and telling[0][0] + forget <= day:
            active -= telling.popleft()[1]
        if active:
            waiting.append((day, active))
    return (active + sum(k for _, k in waiting)) % (10 ** 9 + 7)`, ref: c`def people_aware(n, delay, forget):
    people = [1]
    for day in range(2, n + 1):
        people = [d for d in people if d + forget > day]
        people += [day] * sum(d + delay <= day for d in people)
    return len(people)`, gen: '(lambda d: (R.randint(1, 12), d, d + R.randint(1, 3)))(R.randint(1, 3))', ex: ['people_aware(12, 1, 4) == 1008', 'people_aware(11, 1, 3) == 178'] }),
  fn({ en: 'Person i reaches a door at arrival[i] (sorted) and wants to enter (state 0) or exit (1). One person per second. If several want it: if the door was not used in the previous second, exit goes first; if it was used to enter, enter goes first; if to exit, exit goes first; equal wishes: smallest index. Return when each person crosses. Two queues.', hi: 'Vyakti i arrival[i] (sorted) par darwaze par aata hai aur enter (state 0) ya exit (1) chahta hai. Ek second mein ek vyakti. Kai chahen to: pichhle second darwaza use nahi hua to exit pehle; enter ke liye use hua to enter pehle; exit ke liye to exit pehle; same ichchha: chhota index. Har vyakti kab paar karta hai, return karo. Do queues.', sig: 'time_taken(arrival, state)',
    sol: c`from collections import deque

def time_taken(arrival, state):
    n = len(arrival)
    out, lines = [0] * n, (deque(), deque())
    i, t, last = 0, 0, 1                     # last: who has priority now (1 = exit)
    while i < n or lines[0] or lines[1]:
        while i < n and arrival[i] <= t:
            lines[state[i]].append(i)
            i += 1
        if lines[0] or lines[1]:
            side = last if lines[last] else 1 - last
            out[lines[side].popleft()] = t
            last = side
            t += 1
        else:
            t = arrival[i]                   # nobody there: jump to the next arrival
            last = 1                         # the door was unused, so exit has priority
    return out`, ref: c`def time_taken(arrival, state):
    n, out, t, prev = len(arrival), {}, 0, None
    while len(out) < n:
        here = [i for i in range(n) if arrival[i] <= t and i not in out]
        if here:
            want = 0 if prev == 0 else 1
            pick = [i for i in here if state[i] == want] or here
            out[pick[0]] = t
            prev = state[pick[0]]
        else:
            prev = None
        t += 1
    return [out[i] for i in range(n)]`, gen: '(lambda n: (sorted(rand_list(R, n, lo=0, hi=8)), rand_list(R, n, lo=0, hi=1)))(R.randint(1, 8))', n: 40, ex: ['time_taken([0, 0, 0, 2, 4], [1, 1, 1, 0, 0]) == [0, 1, 2, 3, 4]', 'time_taken([0, 3, 8], [1, 0, 1]) == [0, 3, 8]'] }),

  h('Practice: streams and designs', 'Practice: streams aur designs'),
  cls({ name: 'MovingAverage', en: '`MovingAverage(size)` with `next(val)`: the average of the last `size` values (fewer at the start), as a float. O(1) per call: keep the running sum and a queue.', hi: '`MovingAverage(size)` jisme `next(val)`: aakhri `size` values ka ausat (shuru mein kam), float mein. Har call O(1): running sum aur queue rakho.',
    starter: c`class MovingAverage:
    def __init__(self, size):
        pass

    def next(self, val):
        pass
`,
    sol: c`from collections import deque


class MovingAverage:
    def __init__(self, size):
        self.q, self.size, self.total = deque(), size, 0

    def next(self, val):
        self.q.append(val)
        self.total += val
        if len(self.q) > self.size:
            self.total -= self.q.popleft()
        return self.total / len(self.q)`,
    ops: '[[(2,), (\'next\', 16), (\'next\', 10), (\'next\', 11), (\'next\', -16), (\'next\', -4), (\'next\', -14)]]',
    gen: '[(R.randint(1, 4),)] + [("next", R.randint(-20, 20)) for _ in range(R.randint(1, 12))]' }),
  cls({ name: 'HitCounter', en: '`hit(t)` records a hit at second t, `getHits(t)` returns the number of hits in the last 300 seconds (t − 300 < time ≤ t). Times never decrease, and many hits can share a second: store pairs [second, count].', hi: '`hit(t)` second t par ek hit likhta hai, `getHits(t)` pichhle 300 seconds ke hits (t − 300 < time ≤ t) ki ginti deta hai. Time kabhi ghatta nahi, aur ek second mein kai hits ho sakte hain: jodiyan [second, count] rakho.',
    starter: c`class HitCounter:
    def __init__(self):
        pass

    def hit(self, t):
        pass

    def getHits(self, t):
        pass
`,
    sol: c`from collections import deque


class HitCounter:
    def __init__(self):
        self.q, self.total = deque(), 0

    def hit(self, t):
        if self.q and self.q[-1][0] == t:
            self.q[-1][1] += 1
        else:
            self.q.append([t, 1])
        self.total += 1

    def getHits(self, t):
        while self.q and self.q[0][0] <= t - 300:
            self.total -= self.q.popleft()[1]
        return self.total`,
    ref: c`class HitCounter:
    def __init__(self):
        self.h = []

    def hit(self, t):
        self.h.append(t)

    def getHits(self, t):
        return sum(t - 300 < x <= t for x in self.h)`,
    ops: '[[(), (\'hit\', 51), (\'hit\', 101), (\'hit\', 101), (\'hit\', 301), (\'hit\', 501), (\'getHits\', 502), (\'hit\', 702), (\'hit\', 902), (\'hit\', 952), (\'hit\', 952), (\'hit\', 1152), (\'hit\', 1152), (\'getHits\', 1202), (\'getHits\', 1402), (\'hit\', 1452), (\'getHits\', 1452), (\'getHits\', 1453), (\'hit\', 1503), (\'hit\', 1503), (\'getHits\', 1503)]]',
    gen: '(lambda t: [()] + [(t.__setitem__(0, t[0] + R.choice([0, 0, 1, 50, 200])), (R.choice(["hit", "hit", "getHits"]), t[0]))[1] for _ in range(20)])([1])' }),
  cls({ name: 'FirstUnique', en: '**First letter that is still alone.** `FirstUnique()` receives letters one at a time: `add(ch)` returns the first letter of the stream so far that has occurred exactly once, or `"#"` if there is none. Queue of candidates + counts, O(1) amortised.', hi: '**Pehla letter jo abhi akela hai.** `FirstUnique()` ko letters ek-ek milte hain: `add(ch)` ab tak ki stream ka pehla letter deta hai jo bilkul ek baar aaya, na ho to `"#"`. Candidates ki queue + counts, O(1) amortised.',
    starter: c`class FirstUnique:
    def __init__(self):
        pass

    def add(self, ch):
        pass
`,
    sol: c`from collections import deque, Counter


class FirstUnique:
    def __init__(self):
        self.q, self.count = deque(), Counter()

    def add(self, ch):
        self.count[ch] += 1
        self.q.append(ch)
        while self.q and self.count[self.q[0]] > 1:
            self.q.popleft()             # repeated: it can never be the answer again
        return self.q[0] if self.q else "#"`,
    ref: c`class FirstUnique:
    def __init__(self):
        self.s = ""

    def add(self, ch):
        self.s += ch
        return next((x for x in self.s if self.s.count(x) == 1), "#")`,
    ops: '[[(), ("add", "a"), ("add", "a"), ("add", "b"), ("add", "c"), ("add", "b")]]',
    gen: '[()] + [("add", R.choice("abcde")) for _ in range(R.randint(1, 14))]' }),
  cls({ name: 'ProductOfNumbers', en: '`add(num)` appends a non-negative number, `getProduct(k)` returns the product of the last k numbers (there are always at least k). O(1): keep prefix products and start again after every 0.', hi: '`add(num)` non-negative number jodta hai, `getProduct(k)` aakhri k numbers ka product deta hai (hamesha kam se kam k hote hain). O(1): prefix products rakho aur har 0 ke baad naye sire se shuru karo.',
    starter: c`class ProductOfNumbers:
    def __init__(self):
        pass

    def add(self, num):
        pass

    def getProduct(self, k):
        pass
`,
    sol: c`class ProductOfNumbers:
    def __init__(self):
        self.prefix = [1]

    def add(self, num):
        if num == 0:
            self.prefix = [1]                 # any product reaching back here is 0
        else:
            self.prefix.append(self.prefix[-1] * num)

    def getProduct(self, k):
        if k >= len(self.prefix):
            return 0
        return self.prefix[-1] // self.prefix[-1 - k]`,
    ref: c`class ProductOfNumbers:
    def __init__(self):
        self.a = []

    def add(self, num):
        self.a.append(num)

    def getProduct(self, k):
        r = 1
        for x in self.a[-k:]:
            r *= x
        return r`,
    ops: '[[(), (\'add\', 2), (\'add\', 5), (\'add\', 1), (\'getProduct\', 1), (\'add\', 3), (\'getProduct\', 2), (\'getProduct\', 1), (\'add\', 2), (\'getProduct\', 1), (\'add\', 2), (\'add\', 1), (\'getProduct\', 7), (\'getProduct\', 1), (\'getProduct\', 1), (\'add\', 1), (\'getProduct\', 4), (\'add\', 3), (\'add\', 2)]]',
    gen: '(lambda n: [()] + [(n.append(1), ("add", R.choice([0, 1, 2, 3, 5])))[1] if not n or R.random() < 0.55 else ("getProduct", R.randint(1, len(n))) for _ in range(18)])([])' }),
  cls({ name: 'SnakeGame', en: 'The snake starts at (0, 0) with length 1 on a `width` × `height` board; `food` is a list of `[row, col]` that appear one after another. `move(d)` with d in `"U"`, `"D"`, `"L"`, `"R"` returns the score (food eaten), or −1 if the snake leaves the board or bites itself (the tail moves away **before** the head arrives). After −1 the game is over (keep returning −1). Body = deque + set.', hi: 'Snake `width` × `height` board par (0, 0) se length 1 ke saath shuru; `food` `[row, col]` ki list hai jo ek ke baad ek aate hain. `move(d)`, d `"U"`, `"D"`, `"L"`, `"R"`, score (khaya food) deta hai, ya −1 agar snake board se bahar jaaye ya khud ko kaate (tail head ke aane se **pehle** hatti hai). −1 ke baad game khatam (−1 hi do). Body = deque + set.',
    starter: c`class SnakeGame:
    def __init__(self, width, height, food):
        pass

    def move(self, direction):
        pass
`,
    sol: c`from collections import deque


class SnakeGame:
    def __init__(self, width, height, food):
        self.w, self.h, self.food = width, height, [tuple(f) for f in food]
        self.body, self.cells = deque([(0, 0)]), {(0, 0)}      # head on the left
        self.score, self.over = 0, False

    def move(self, direction):
        if self.over:
            return -1
        dr, dc = {"U": (-1, 0), "D": (1, 0), "L": (0, -1), "R": (0, 1)}[direction]
        head = (self.body[0][0] + dr, self.body[0][1] + dc)
        if self.score < len(self.food) and head == self.food[self.score]:
            self.score += 1                                     # grows: the tail stays
        else:
            self.cells.remove(self.body.pop())
        if head in self.cells or not (0 <= head[0] < self.h and 0 <= head[1] < self.w):
            self.over = True
            return -1
        self.body.appendleft(head)
        self.cells.add(head)
        return self.score`,
    ops: '[[(2, 2, [[1, 1], [0, 0], [1, 0], [1, 0]]), (\'move\', \'D\'), (\'move\', \'D\'), (\'move\', \'L\'), (\'move\', \'U\'), (\'move\', \'D\'), (\'move\', \'U\'), (\'move\', \'R\'), (\'move\', \'D\'), (\'move\', \'D\'), (\'move\', \'D\'), (\'move\', \'D\'), (\'move\', \'R\'), (\'move\', \'D\'), (\'move\', \'D\')]]',
    gen: '[(R.randint(2, 4), R.randint(2, 4), [[R.randint(0, 1), R.randint(0, 1)] for _ in range(4)])] + [("move", R.choice("RDRDLU")) for _ in range(14)]', n: 30 }),

  h('Practice: queue puzzles', 'Practice: queue ki paheliyan'),
  fn({ en: 'Return the binary numbers from 1 to n as strings, using a queue: take s from the front, output it, put `s + "0"` and `s + "1"` at the back. No `bin` or `format`.', hi: '1 se n tak binary numbers strings mein, queue se return karo: aage se s lo, output karo, `s + "0"` aur `s + "1"` peeche rakho. `bin` ya `format` nahi.', sig: 'binary_numbers(n)', one: true, forbid: ['bin', 'format', 'f"', "f'"],
    sol: c`from collections import deque

def binary_numbers(n):
    q, out = deque(["1"]), []
    while len(out) < n:
        s = q.popleft()
        out.append(s)
        q.append(s + "0")
        q.append(s + "1")
    return out`, ref: c`def binary_numbers(n):
    return [bin(i)[2:] for i in range(1, n + 1)]`, gen: 'R.randint(0, 60)', ex: ['binary_numbers(5) == ["1", "10", "11", "100", "101"]'] }),
  fn({ en: 'Reverse only the **first k** items of a queue (a deque used with `append` and `popleft` only), with the help of one stack. Return the queue as a list.', hi: 'Queue ke sirf **pehle k** items ulto (deque sirf `append` aur `popleft` ke saath), ek stack ki madad se. Queue list mein return karo.', sig: 'reverse_first_k(items, k)', forbid: ['reversed', 'reverse', '::', 'appendleft'],
    sol: c`from collections import deque

def reverse_first_k(items, k):
    q, stack = deque(items), []
    for _ in range(k):
        stack.append(q.popleft())
    while stack:
        q.append(stack.pop())           # the first k, turned around, now at the back
    for _ in range(len(q) - k):
        q.append(q.popleft())           # bring the others behind them
    return list(q)`, gen: '(lambda a: (a, R.randint(0, len(a))))(rand_list(R, nmax=9))', ex: ['reverse_first_k([1, 2, 3, 4, 5], 3) == [3, 2, 1, 4, 5]'] }),
  fn({ en: '**Two jugs.** Jugs with a and b litres, both empty, no marks on them. One step: fill a jug completely, empty a jug, or pour from one into the other until it is full or the first is empty. Return the fewest steps until one jug holds exactly `goal` litres, or −1. BFS with a queue over the states `(x, y)`.', hi: '**Do jug.** a aur b litre ke jug, dono khaali, koi nishaan nahi. Ek kadam: jug poora bharo, khaali karo, ya ek se doosre mein daalo jab tak woh bhar na jaaye ya pehla khaali na ho. Kam se kam kitne kadam mein kisi jug mein theek `goal` litre, ya −1. States `(x, y)` par queue wala BFS.', sig: 'jug_steps(a, b, goal)',
    sol: c`def jug_steps(a, b, goal):
    from collections import deque
    steps, queue = {(0, 0): 0}, deque([(0, 0)])
    while queue:
        x, y = queue.popleft()
        if goal in (x, y):
            return steps[x, y]
        to_b, to_a = min(x, b - y), min(y, a - x)              # how much can be poured?
        for state in ((a, y), (x, b), (0, y), (x, 0), (x - to_b, y + to_b), (x + to_a, y - to_a)):
            if state not in steps:
                steps[state] = steps[x, y] + 1
                queue.append(state)
    return -1`, ref: c`def jug_steps(a, b, goal):
    now, seen, k = {(0, 0)}, {(0, 0)}, 0
    while now:
        if any(goal in s for s in now):
            return k
        new = set()
        for x, y in now:
            new |= {(a, y), (x, b), (0, y), (x, 0)}
            s = x + y
            new |= {(max(0, s - b), min(b, s)), (min(a, s), max(0, s - a))}
        now = new - seen
        seen |= now
        k += 1
    return -1`, gen: '(R.randint(1, 9), R.randint(1, 9), R.randint(0, 9))', ex: ['jug_steps(3, 5, 4) == 6', 'jug_steps(2, 6, 5) == -1', 'jug_steps(4, 7, 7) == 1'] }),
  fn({ en: '**Down to zero.** From n you may subtract 1, or if n = a·b with a, b > 1, replace n by max(a, b). Return the fewest moves to reach 0 (0 ≤ n ≤ 10⁵).', hi: '**Zero tak.** n se 1 ghata sakte ho, ya agar n = a·b jahan a, b > 1, to n ko max(a, b) se badal sakte ho. 0 tak pahunchne ke kam se kam moves return karo (0 ≤ n ≤ 10⁵).', sig: 'down_to_zero(n)', one: true, big: '99990', limit: 3,
    sol: c`from collections import deque

def down_to_zero(n):
    q, seen = deque([(n, 0)]), {n}
    while q:
        x, moves = q.popleft()
        if x == 0:
            return moves
        options = [x - 1]
        d = 2
        while d * d <= x:
            if x % d == 0:
                options.append(x // d)      # the bigger of the two factors
            d += 1
        for y in options:
            if y not in seen:
                seen.add(y)
                q.append((y, moves + 1))`, ref: c`def down_to_zero(n):
    best = [0] * (n + 1)
    for x in range(1, n + 1):
        best[x] = best[x - 1] + 1
        d = 2
        while d * d <= x:
            if x % d == 0:
                best[x] = min(best[x], best[x // d] + 1)
            d += 1
    return best[n]`, gen: 'R.randint(0, 600)', ex: ['down_to_zero(3) == 3', 'down_to_zero(4) == 3', 'down_to_zero(0) == 0'] }),
  fn({ en: 'Count the subarrays whose minimum is exactly `low` and whose maximum is exactly `high`. Remember only three positions: the last bad item (outside the bounds), the last `low` and the last `high`.', hi: 'Un subarrays ko gino jinka minimum bilkul `low` aur maximum bilkul `high` ho. Sirf teen positions yaad rakho: aakhri kharab item (bounds se bahar), aakhri `low` aur aakhri `high`.', sig: 'count_fixed_bounds(nums, low, high)',
    sol: c`def count_fixed_bounds(nums, low, high):
    bad = last_low = last_high = -1
    total = 0
    for i, x in enumerate(nums):
        if not low <= x <= high:
            bad = i
        if x == low:
            last_low = i
        if x == high:
            last_high = i
        total += max(0, min(last_low, last_high) - bad)     # possible starts for this end
    return total`, ref: c`def count_fixed_bounds(nums, low, high):
    n = len(nums)
    return sum(min(nums[i:j]) == low and max(nums[i:j]) == high for i in range(n) for j in range(i + 1, n + 1))`, gen: '(lambda lo: (rand_list(R, R.randint(1, 10), lo=1, hi=6), lo, R.randint(lo, 6)))(R.randint(1, 4))', ex: ['count_fixed_bounds([5, 1, 1, 6, 5, 3, 1, 1, 5, 6], 1, 6) == 29', 'count_fixed_bounds([3, 4, 4, 3, 2, 1], 4, 4) == 3'] }),

  h('Input/output programs', 'Input/output programs'),
  prog({ en: '**Queue with two stacks.** Read q, then q queries: `1 x` puts x at the back, `2` removes the front, `3` prints the front.', hi: '**Do stacks wali queue.** q padho, phir q queries: `1 x` x ko peeche rakhta hai, `2` aage wala hataata hai, `3` aage wala print karta hai.',
    sol: c`inbox, outbox = [], []
for _ in range(int(input())):
    query = input().split()
    if query[0] == "1":
        inbox.append(query[1])
        continue
    if not outbox:
        while inbox:
            outbox.append(inbox.pop())
    if query[0] == "2":
        outbox.pop()
    else:
        print(outbox[-1])`, inputs: ['7\n1 9\n1 4\n3\n2\n1 6\n3\n2'], gen: '(lambda n: (lambda qs: f"{len(qs)}\\n" + "\\n".join(qs))([(n.append(1), f"1 {R.randint(1, 99)}")[1] if not n or (r := R.random()) < 0.5 else (n.pop(), "2")[1] if r < 0.7 else "3" for _ in range(R.randint(1, 14))] + ["1 7", "3"]))([])' }),
  prog({ en: '**Cards on the table** (contest classic). Cards 1 (top) to n lie in a pile. While at least two remain: throw away the top card, then move the new top card to the bottom. Read values of n until 0. For each print two lines: `Discarded cards: a, b, c` (only `Discarded cards:` if there are none) and `Remaining card: x`.', hi: '**Table par cards** (contest classic). Cards 1 (upar) se n ek dher mein hain. Jab tak kam se kam do bachen: upar ka card phenko, phir naye upar wale ko neeche le jao. n ki values 0 tak padho. Har ek ke liye do lines: `Discarded cards: a, b, c` (koi na ho to sirf `Discarded cards:`) aur `Remaining card: x`.',
    sol: c`from collections import deque
while True:
    n = int(input())
    if n == 0:
        break
    pile, gone = deque(range(1, n + 1)), []
    while len(pile) > 1:
        gone.append(pile.popleft())
        pile.append(pile.popleft())
    print("Discarded cards:" + (" " + ", ".join(map(str, gone)) if gone else ""))
    print("Remaining card:", pile[0])`, inputs: ['6\n1\n10\n0'], gen: '"\\n".join(str(R.randint(1, 20)) for _ in range(R.randint(1, 3))) + "\\n0"' }),
  prog({ en: '**Printer queue** (contest classic). Jobs have priorities 1–9. The printer takes the first job; if any waiting job has a higher priority, it goes to the back of the queue, otherwise it is printed (1 minute). Your job is at position m (0-based). Print after how many minutes it is done. Input: number of cases; for each case a line `n m` and a line with n priorities.', hi: '**Printer queue** (contest classic). Jobs ki priority 1–9 hai. Printer pehla job leta hai; kisi intezaar karte job ki priority zyada ho to ye queue ke peeche jaata hai, warna print hota hai (1 minute). Tumhara job position m (0-based) par hai. Kitne minute baad hota hai, print karo. Input: cases ki ginti; har case mein `n m` ki line aur n priorities ki line.',
    sol: c`from collections import deque
for _ in range(int(input())):
    n, m = map(int, input().split())
    jobs = deque((int(p), i == m) for i, p in enumerate(input().split()))
    minutes = 0
    while True:
        job = jobs.popleft()
        if any(other[0] > job[0] for other in jobs):
            jobs.append(job)
            continue
        minutes += 1
        if job[1]:
            print(minutes)
            break`, inputs: ['2\n4 1\n3 2 5 2\n3 0\n7 7 1'], gen: '(lambda cs: f"{len(cs)}\\n" + "\\n".join(f"{len(c)} {R.randrange(len(c))}\\n" + " ".join(map(str, c)) for c in cs))([rand_list(R, R.randint(1, 7), lo=1, hi=9) for _ in range(R.randint(1, 3))])' }),
  prog({ en: '**Double-ended commands** (contest style). The deque starts empty. Read lines until `exit`: `push_front x`, `push_back x`, `pop_front`, `pop_back`, `front`, `back`, `size`, `clear`. pop and look commands print the item, or `error` if the deque is empty; push and clear print `ok`; `size` prints the number; `exit` prints `bye`.', hi: '**Double-ended commands** (contest style). Deque khaali shuru. `exit` tak lines padho: `push_front x`, `push_back x`, `pop_front`, `pop_back`, `front`, `back`, `size`, `clear`. pop aur dekhne wale commands item print karte hain, khaali ho to `error`; push aur clear `ok`; `size` number; `exit` `bye` print karta hai.',
    sol: c`from collections import deque
d = deque()
while True:
    cmd = input().split()
    name = cmd[0]
    if name == "exit":
        print("bye")
        break
    if name.startswith("push"):
        d.appendleft(cmd[1]) if name == "push_front" else d.append(cmd[1])
        print("ok")
    elif name == "clear":
        d.clear()
        print("ok")
    elif name == "size":
        print(len(d))
    elif not d:
        print("error")
    elif name == "pop_front":
        print(d.popleft())
    elif name == "pop_back":
        print(d.pop())
    else:
        print(d[0] if name == "front" else d[-1])`, inputs: ['push_back 1\npush_front 2\nback\nsize\npop_front\npop_back\npop_back\nclear\nexit'], gen: '"\\n".join(R.choice([f"push_front {R.randint(1, 9)}", f"push_back {R.randint(1, 9)}", "pop_front", "pop_back", "front", "back", "size", "clear"]) for _ in range(R.randint(1, 14))) + "\\nexit"' }),
  prog({ en: '**OPPE-style: hospital desk.** Read n, then n events in time order: `arrive name urgent` or `arrive name normal`, and `call`. Urgent patients are called before normal ones; inside each group the order of arrival counts. For every `call` print the name, or `nobody`. At the end print `left: k`, the number still waiting. Use two queues.', hi: '**OPPE-style: hospital desk.** n padho, phir time ke kram mein n events: `arrive name urgent` ya `arrive name normal`, aur `call`. Urgent patients normal se pehle bulaye jaate hain; har group mein aane ka kram. Har `call` par naam, ya `nobody` print karo. Ant mein `left: k`, kitne abhi intezaar mein hain. Do queues use karo.',
    sol: c`from collections import deque
urgent, normal = deque(), deque()
for _ in range(int(input())):
    event = input().split()
    if event[0] == "arrive":
        (urgent if event[2] == "urgent" else normal).append(event[1])
    elif urgent:
        print(urgent.popleft())
    elif normal:
        print(normal.popleft())
    else:
        print("nobody")
print("left:", len(urgent) + len(normal))`, inputs: ['7\narrive asha normal\narrive ravi urgent\ncall\narrive bina normal\ncall\ncall\ncall'], gen: '(lambda es: f"{len(es)}\\n" + "\\n".join(es))([R.choice(["call", "arrive " + R.choice(["a", "b", "c", "d"]) + " " + R.choice(["urgent", "normal"]), "arrive " + R.choice(["x", "y"]) + " normal"]) for _ in range(R.randint(1, 12))])' }),
);
