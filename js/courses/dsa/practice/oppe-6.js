// DSA › Exam practice › Set 6: three mock papers over everything. Original problems for CodeSeekho.
import { c, p, h, tip, warn, quiz, mcq, out, fn, cls, prog, lesson } from '../kit.js';

export default lesson('oppe-6', 'Three mock papers', 'Teen mock papers',
  p(`Now it gets serious: three complete papers over the whole course, six questions each. Set a clock: **90 minutes per paper**. No hints, no looking things up. The questions are mixed on purpose; finding out *which topic it is* is half of the work.

After each paper, write down: which question cost the most time? Why? Go back to that lesson before you start the next paper.`,
    `Ab asli tayyari: poore course par teen mukammal papers, har ek mein chhe sawaal. Ghadi lagao: **har paper 90 minute**. Hints nahi, kuch dekhna nahi. Sawaal jaan-boojh kar mile hue hain; *kaunsa topic hai* pata karna aadha kaam hai.

Har paper ke baad likho: kis sawaal mein sabse zyada time gaya? Kyun? Agla paper shuru karne se pehle us lesson par wapas jao.`),
  quiz(
    mcq('Which structure gives "smallest element" in O(1) and "remove smallest" in O(log n)?', 'Kaunsa structure "sabse chhota" O(1) mein aur "sabse chhota hatao" O(log n) mein deta hai?', [['Heap', 'Heap'], ['Sorted linked list', 'Sorted linked list'], ['Hash table', 'Hash table'], ['Stack', 'Stack']], 0, 'The root of a min-heap.', 'Min-heap ka root.'),
    mcq('An algorithm does T(n) = 2T(n/2) + n² steps. Its class?', 'Algorithm T(n) = 2T(n/2) + n² kadam leta hai. Class?', ['O(n²)', 'O(n² log n)', 'O(n log n)', 'O(n³)'], 0, 'n² + n²/2 + n²/4 + … < 2n².', 'n² + n²/2 + n²/4 + … < 2n².'),
    mcq('Which statement about P and NP is certainly true?', 'P aur NP ke baare mein kaunsi baat pakki sahi hai?', ['P ⊆ NP', 'P = NP', 'P ≠ NP', 'NP ⊆ P'], 0, 'Whether they are equal is still open.', 'Barabar hain ya nahi, abhi khula hai.'),
  ),

  h('Mock paper 1', 'Mock paper 1'),
  fn({ en: '**1.** A code like `"3a2b1a"` means "aaabba" (one digit 1–9, then a letter). Return the letter that appears most often in the unpacked text (alphabetically first if equal).', hi: '**1.** `"3a2b1a"` jaisa code matlab "aaabba" (ek digit 1–9, phir letter). Khule text mein sabse zyada baar aane wala letter return karo (barabar: alphabet mein pehla).', sig: 'top_letter(code)', one: true,
    sol: c`def top_letter(code):
    count = {}
    for i in range(0, len(code), 2):
        count[code[i + 1]] = count.get(code[i + 1], 0) + int(code[i])
    return min(count, key=lambda ch: (-count[ch], ch))`, gen: '"".join(str(R.randint(1, 9)) + R.choice("abcd") for _ in range(R.randint(1, 7)))', ex: ['top_letter("3a2b1a") == "a"'] }),
  fn({ en: '**2.** `log` is a list of `(time, door)` sorted by time. Return the longest time **gap** between two neighbouring entries of the **same** door as `(door, gap)`; largest gap, then smallest door number; None if no door appears twice.', hi: '**2.** `log`, time se sorted `(time, door)` ki list. **Same** door ki do padosi entries ke beech sabse lamba **gap** `(door, gap)` return karo; sabse bada gap, phir sabse chhota door number; koi door do baar na aaye to None.', sig: 'door_gap(log)', one: true,
    sol: c`def door_gap(log):
    last, best = {}, None
    for time, door in log:
        if door in last:
            gap = time - last[door]
            if best is None or (-gap, door) < (-best[1], best[0]):
                best = (door, gap)
        last[door] = time
    return best`, gen: '(lambda t: [(x, R.randint(1, 4)) for x in sorted(t)])(rand_list(R, R.randint(0, 9), 0, 50))', ex: ['door_gap([(1, 7), (4, 8), (9, 7), (10, 8)]) == (7, 8)'] }),
  fn({ en: '**3.** Linked list (ListNode with val, next). Swap the **first and second half**; the middle node of an odd list stays in the middle. 1 2 3 4 5 → 4 5 3 1 2.', hi: '**3.** Linked list (val, next wala ListNode). **Pehla aur doosra aadha** badlo; odd list ka beech wala beech mein rahe. 1 2 3 4 5 → 4 5 3 1 2.', sig: 'swap_halves(head)', one: true, io: 'L', out: 'L',
    sol: c`def swap_halves(head):
    nodes = []
    while head:
        nodes.append(head)
        head = head.next
    k = len(nodes) // 2
    nodes = nodes[len(nodes) - k:] + nodes[k:len(nodes) - k] + nodes[:k]
    for a, b in zip(nodes, nodes[1:] + [None]):
        a.next = b
    return nodes[0] if nodes else None`, gen: 'rand_list(R, R.randint(0, 9), 1, 20)', ex: ['swap_halves([1, 2, 3, 4, 5]) == [4, 5, 3, 1, 2]'] }),
  fn({ en: '**4.** Towns 0 … n − 1, roads `(a, b, km)`. A cyclist rides at most `day` km per day and must sleep in a town. Return the smallest number of days from s to t, or −1. (The road network of "one day" is a new graph!)', hi: '**4.** Sheher 0 … n − 1, sadkein `(a, b, km)`. Cyclist din mein zyada se zyada `day` km chalta hai aur sheher mein hi sota hai. s se t tak sabse kam din, ya −1 return karo. ("Ek din" ka network naya graph hai!)', sig: 'cycling_days(n, roads, day, s, t)',
    sol: c`def cycling_days(n, roads, day, s, t):
    INF = float("inf")
    d = [[0 if i == j else INF for j in range(n)] for i in range(n)]
    for a, b, km in roads:
        d[a][b] = d[b][a] = min(d[a][b], km)
    for k in range(n):
        for i in range(n):
            for j in range(n):
                d[i][j] = min(d[i][j], d[i][k] + d[k][j])
    days, queue = {s: 0}, [s]
    for v in queue:                                       # BFS on the graph "reachable within one day"
        for w in range(n):
            if d[v][w] <= day and w not in days:
                days[w] = days[v] + 1
                queue.append(w)
    return days.get(t, -1)`, ref: c`def cycling_days(n, roads, day, s, t):
    from heapq import heappush, heappop
    best, h = {}, [(0, 0, s)]                              # (day number, km used today, town)
    while h:
        a, k, v = heappop(h)
        if v == t:
            return a + (k > 0)
        if v in best and best[v] <= (a, k):
            continue
        best[v] = (a, k)
        for x, y, w in roads:
            for p, q in ((x, y), (y, x)):
                if p == v and w <= day:
                    heappush(h, (a, k + w, q) if k + w <= day else (a + 1, w, q))
    return -1`, gen: '(lambda g: (*g, R.randint(3, 15), R.randrange(g[0]), R.randrange(g[0])))(rand_graph(R, R.randint(1, 7), R.randint(0, 12), weighted=True, wlo=1, whi=12))', ex: ['cycling_days(4, [(0, 1, 5), (1, 2, 5), (2, 3, 5)], 10, 0, 3) == 2', 'cycling_days(2, [(0, 1, 20)], 10, 0, 1) == -1'] }),
  fn({ en: '**5.** In a company tree (binary, TreeNode) the value of a node is the number of people it **claims** to lead, itself included. Return the sum of |claim − real size of the subtree| over all nodes.', hi: '**5.** Company tree (binary, TreeNode) mein node ki value = kitne logon ko lead karne ka **daava** (khud bhi). Saare nodes par |daava − subtree ka asli size| ka jod return karo.', sig: 'wrong_claims(root)', one: true, io: 'T',
    sol: c`def wrong_claims(root):
    total = 0

    def size(node):
        nonlocal total
        if node is None:
            return 0
        s = 1 + size(node.left) + size(node.right)
        total += abs(node.val - s)
        return s

    size(root)
    return total`, gen: 'rand_tree(R, lo=0, hi=6)', ex: ['wrong_claims([4, 1, 2]) == 2', 'wrong_claims([]) == 0'] }),
  fn({ en: '**6.** Water tanks hold `level[i]` whole litres. You have w litres and may spread them over the tanks (whole litres). Return the largest value that the **emptiest** tank can reach. (Binary search on the answer: how much water does the level L need?)', hi: '**6.** Paani ki tankiyon mein `level[i]` poore litre hain. Tumhare paas w litre hain, tankiyon mein baant sakte ho (poore litre). **Sabse khaali** tanki zyada se zyada kitne tak pahunch sakti hai? (Answer par binary search: level L ke liye kitna paani chahiye?)', sig: 'highest_low(level, w)',
    sol: c`def highest_low(level, w):
    lo, hi = min(level), min(level) + w
    while lo < hi:
        mid = (lo + hi + 1) // 2                       # can every tank have at least mid?
        if sum(max(0, mid - x) for x in level) <= w:
            lo = mid
        else:
            hi = mid - 1
    return lo`, ref: c`def highest_low(level, w):
    level = level[:]
    for _ in range(w):
        level[level.index(min(level))] += 1
    return min(level)`, gen: '(rand_list(R, R.randint(1, 7), 0, 12), R.randint(0, 30))', big: '(rand_list(R, 2000, 0, 10 ** 6), 10 ** 12)', ex: ['highest_low([4, 1, 6], 5) == 5', 'highest_low([3, 3], 1) == 3'] }),

  h('Mock paper 2', 'Mock paper 2'),
  prog({ en: '**1.** Read a line of text. Print each word with its letters in reverse order, but keep upper/lower case by **position** (`Hello World` → `Olleh Dlrow`).', hi: '**1.** Ek line text padho. Har word ulte letters ke saath print karo, par bade/chhote letter **jagah** ke hisaab se rahein (`Hello World` → `Olleh Dlrow`).',
    sol: c`words = input().split()
out = []
for word in words:
    turned = word[::-1]
    out.append("".join(t.upper() if w.isupper() else t.lower() for w, t in zip(word, turned)))
print(" ".join(out))`, inputs: ['Hello World', 'aBc'], gen: '" ".join("".join(R.choice("abcABC") for _ in range(R.randint(1, 5))) for _ in range(R.randint(1, 4)))' }),
  fn({ en: '**2.** The list was sorted and then **two** elements were swapped (all different; maybe the same place, so still sorted). Return the index pair (i, j), i < j, of the two, or None if sorted. O(n).', hi: '**2.** List sorted thi, phir **do** elements badal diye gaye (sab alag; shayad ab bhi sorted). Dono ka index pair (i, j), i < j, ya sorted ho to None return karo. O(n).', sig: 'swapped_pair(nums)', one: true, forbid: ['sort', 'sorted'],
    sol: c`def swapped_pair(nums):
    falls = [i for i in range(len(nums) - 1) if nums[i] > nums[i + 1]]
    if not falls:
        return None
    return falls[0], falls[-1] + 1              # one fall: neighbours; two falls: far apart`, ref: c`def swapped_pair(nums):
    d = [i for i, (x, y) in enumerate(zip(nums, sorted(nums))) if x != y]
    return (d[0], d[1]) if d else None`, gen: '(lambda q, i, j: [q[j] if k == i else q[i] if k == j else x for k, x in enumerate(q)])(sorted(R.sample(range(50), (n := R.randint(1, 10)))), R.randrange(n), R.randrange(n))', ex: ['swapped_pair([1, 8, 3, 5, 2, 9]) == (1, 4)', 'swapped_pair([1, 2]) == None'] }),
  cls({ name: 'LiveRanking', en: '**3.** `LiveRanking()`: `score(name, points)` adds points (may be negative) and returns the new total; `leader()` → the name with the most points (equal: who reached this total **first**), None if empty; `reset(name)` removes the player (True/False); `ranking()` → all names, best first, same tie rule.', hi: '**3.** `LiveRanking()`: `score(name, points)` points jodta hai (negative bhi) aur naya total return; `leader()` → sabse zyada points wala (barabar: jo is total par **pehle** pahuncha), khaali: None; `reset(name)` player hataata hai (True/False); `ranking()` → saare naam, best pehle, wahi niyam.',
    starter: c`class LiveRanking:
    def __init__(self):
        pass

    def score(self, name, points):
        pass

    def leader(self):
        pass

    def reset(self, name):
        pass

    def ranking(self):
        pass
`,
    sol: c`class LiveRanking:
    def __init__(self):
        self._data, self._time = {}, 0                  # name -> (total, time of the last change)

    def score(self, name, points):
        self._time += 1
        total = self._data.get(name, (0, 0))[0] + points
        self._data[name] = (total, self._time)
        return total

    def ranking(self):
        return sorted(self._data, key=lambda n: (-self._data[n][0], self._data[n][1]))

    def leader(self):
        return self.ranking()[0] if self._data else None

    def reset(self, name):
        return self._data.pop(name, None) is not None`,
    ops: '[[(), ("leader",), ("score", "a", 5), ("score", "b", 3), ("score", "b", 2), ("leader",), ("score", "a", 1), ("ranking",), ("reset", "a"), ("reset", "a"), ("ranking",)]]', gen: '[()] + [R.choice([("score", R.choice("abcd"), R.randint(-2, 4) or 1), ("score", R.choice("abcd"), R.randint(1, 4)), ("leader",), ("ranking",), ("reset", R.choice("abcd"))]) for _ in range(16)]' }),
  fn({ en: '**4.** Family tree: `parent` dict child → parent (one parent each). Return the **nearest common ancestor** of a and b (a person counts as an ancestor of himself), or None.', hi: '**4.** Family tree: `parent` dict bachcha → parent (har ek ka ek). a aur b ka **sabse nazdeeki common ancestor** (insaan khud apna ancestor bhi) ya None return karo.', sig: 'common_elder(parent, a, b)',
    sol: c`def common_elder(parent, a, b):
    line = {a}
    while a in parent:
        a = parent[a]
        line.add(a)
    while b not in line:
        if b not in parent:
            return None
        b = parent[b]
    return b`, gen: '(lambda V: ({V[i]: V[R.randrange(i)] for i in range(1, len(V)) if R.random() < 0.85}, R.choice(V), R.choice(V)))(R.sample("ABCDEFGH", R.randint(1, 8)))', ex: ['common_elder({"C": "A", "D": "A", "E": "C"}, "E", "D") == "A"', 'common_elder({"C": "A"}, "C", "Z") == None'] }),
  fn({ en: '**5.** A rope of length n is cut into pieces whose lengths are **different** whole numbers. In how many ways (order doesn\'t matter)? 5 = 5 = 4+1 = 3+2 → 3.', hi: '**5.** n length ki rassi aise tukdon mein jinki lengths **alag** poore numbers hon. Kitne tareeke (order matter nahi)? 5 = 5 = 4+1 = 3+2 → 3.', sig: 'rope_ways(n)', one: true,
    sol: c`def rope_ways(n):
    # ways[s]: number of ways to get s with the pieces 1 … k looked at so far
    ways = [1] + [0] * n
    for k in range(1, n + 1):
        for s in range(n, k - 1, -1):              # backwards: each length at most once
            ways[s] += ways[s - k]
    return ways[n]`, ref: c`def rope_ways(n):
    def go(n, top):
        if n == 0:
            return 1
        return sum(go(n - k, k - 1) for k in range(1, min(n, top) + 1))
    return go(n, n)`, gen: 'R.randint(1, 30)', ex: ['rope_ways(5) == 3', 'rope_ways(1) == 1'] }),
  fn({ en: '**6.** Persons 0 … n − 1; `(a, b)` in `calls` means: if a knows a piece of news, he phones b. Return the smallest number of persons you must tell the news yourself so that everybody hears it. (There may be circles! Trick: write down everybody in the order in which DFS **leaves** them; go through this list from the back and tell everyone who hasn\'t heard it yet.)', hi: '**6.** Log 0 … n − 1; `calls` mein `(a, b)` ka matlab: a ko khabar pata chale to woh b ko phone karta hai. Kam se kam kitne logon ko khud batana padega ki sabko pata chale? (Circles ho sakte hain! Trick: sabko us kram mein likho jisme DFS unhe **chhodta** hai; list ke peeche se chalo aur jise abhi tak pata nahi use batao.)', sig: 'first_told(n, calls)',
    sol: c`def first_told(n, calls):
    adj = [[] for _ in range(n)]
    for a, b in calls:
        adj[a].append(b)

    def visit(v, seen, left):
        seen[v] = True
        for w in adj[v]:
            if not seen[w]:
                visit(w, seen, left)
        left.append(v)

    order, seen = [], [False] * n
    for v in range(n):
        if not seen[v]:
            visit(v, seen, order)
    told, seen = 0, [False] * n
    for v in reversed(order):                    # left last = nobody outside its circle can reach it later
        if not seen[v]:
            told += 1
            visit(v, seen, [])
    return told`, ref: c`def first_told(n, calls):
    from itertools import combinations
    def reach(s):
        s, stack = set(s), list(s)
        while stack:
            v = stack.pop()
            for a, b in calls:
                if a == v and b not in s:
                    s.add(b)
                    stack.append(b)
        return s
    return next(k for k in range(n + 1) for s in combinations(range(n), k) if len(reach(s)) == n)`, gen: '(lambda n: (n, [(R.randrange(n), R.randrange(n)) for _ in range(R.randint(0, 9))]))(R.randint(1, 7))', ex: ['first_told(4, [(0, 1), (1, 0), (2, 3)]) == 2', 'first_told(3, []) == 3'] }),

  h('Mock paper 3', 'Mock paper 3'),
  fn({ en: '**1.** Water levels per hour. A *flood* is a run of at least `k` consecutive hours with level > `limit`. Return the list of `(first hour, last hour)` of all floods (as long as possible).', hi: '**1.** Har ghante paani ka level. *Baadh* = kam se kam `k` lagatar ghante level > `limit`. Saari baadh `(pehla ghanta, aakhri ghanta)` (jitni lambi ho sake) return karo.', sig: 'floods(levels, limit, k)',
    sol: c`def floods(levels, limit, k):
    out, start = [], None
    for i, x in enumerate(levels + [limit]):            # the extra hour closes the last run
        if x > limit:
            if start is None:
                start = i
        elif start is not None:
            if i - start >= k:
                out.append((start, i - 1))
            start = None
    return out`, gen: '(rand_list(R, R.randint(0, 14), 0, 9), R.randint(2, 6), R.randint(1, 3))', ex: ['floods([1, 5, 6, 2, 7, 8, 9], 4, 2) == [(1, 2), (4, 6)]'] }),
  fn({ en: '**2.** Two stacks a and b of numbers (top = end of the list). In each step you take the top number of one stack. The sum of all taken numbers must stay ≤ `limit`. Return the most numbers you can take.', hi: '**2.** Numbers ke do stacks a aur b (top = list ka ant). Har kadam mein ek stack ka top lo. Liye numbers ka jod ≤ `limit` rahe. Zyada se zyada kitne numbers le sakte ho?', sig: 'two_stack_take(a, b, limit)',
    sol: c`def two_stack_take(a, b, limit):
    a, b = a[::-1], b[::-1]
    i = total = 0
    while i < len(a) and total + a[i] <= limit:          # as many as possible from a
        total += a[i]
        i += 1
    best = i
    for j, x in enumerate(b, 1):                          # one more from b, give back from a if needed
        total += x
        while total > limit and i:
            i -= 1
            total -= a[i]
        if total > limit:
            break
        best = max(best, i + j)
    return best`, ref: c`def two_stack_take(a, b, limit):
    a, b = a[::-1], b[::-1]
    return max(i + j for i in range(len(a) + 1) for j in range(len(b) + 1) if sum(a[:i]) + sum(b[:j]) <= limit)`, gen: '(rand_list(R, R.randint(0, 8), 0, 9), rand_list(R, R.randint(0, 8), 0, 9), R.randint(0, 30))', ex: ['two_stack_take([1, 2, 5], [3, 1, 1], 7) == 3'] }),
  fn({ en: '**3.** In week i you can do an easy job for `easy[i]` rupees or a hard one for `hard[i]`; before a **hard** job you must have rested the whole week before (in week 0 it is allowed at once). Or you rest. Return the largest total income.', hi: '**3.** Hafte i mein `easy[i]` rupaye ka aasaan kaam ya `hard[i]` ka mushkil kaam kar sakte ho; **mushkil** kaam se pehle wala poora hafta aaram zaroori (hafte 0 mein seedha chalega). Ya aaram karo. Sabse badi kul kamaai return karo.', sig: 'best_income(easy, hard)',
    sol: c`def best_income(easy, hard):
    before, now = 0, 0                      # best income of the first i - 1 / the first i weeks
    for e, h in zip(easy, hard):
        before, now = now, max(now, now + e, before + h)
    return now`, ref: c`def best_income(easy, hard):
    from itertools import product
    best = 0
    for plan in product("REH", repeat=len(easy)):
        if all(p != "H" or i == 0 or plan[i - 1] == "R" for i, p in enumerate(plan)):
            best = max(best, sum(easy[i] if p == "E" else hard[i] if p == "H" else 0 for i, p in enumerate(plan)))
    return best`, gen: '(lambda n: (rand_list(R, n, 0, 9), rand_list(R, n, 0, 20)))(R.randint(0, 7))', ex: ['best_income([4, 3, 5], [2, 20, 6]) == 25', 'best_income([1], [9]) == 9'] }),
  fn({ en: '**4.** Undirected roads with lengths; some roads are icy: `(a, b, km, icy)`. Return the shortest distance from s to t using **at most one** icy road, or −1.', hi: '**4.** Lengths wali undirected sadkein; kuch barfeeli: `(a, b, km, icy)`. **Zyada se zyada ek** barfeeli sadak use karke s se t shortest distance ya −1 return karo.', sig: 'one_icy(n, roads, s, t)',
    sol: c`from heapq import heappop, heappush

def one_icy(n, roads, s, t):
    near = [[] for _ in range(n)]
    for a, b, km, icy in roads:
        near[a].append((b, km, icy))
        near[b].append((a, km, icy))
    best, heap = {(s, 0): 0}, [(0, s, 0)]                  # state: (town, icy roads used)
    while heap:
        d, v, used = heappop(heap)
        if v == t:
            return d
        if d > best[v, used]:
            continue
        for w, km, icy in near[v]:
            u = used + icy
            if u <= 1 and d + km < best.get((w, u), float("inf")):
                best[w, u] = d + km
                heappush(heap, (d + km, w, u))
    return -1`, ref: c`def one_icy(n, roads, s, t):
    I = 10 ** 9
    def dist(E):
        d = [[0 if i == j else I for j in range(n)] for i in range(n)]
        for a, b, k in E:
            d[a][b] = min(d[a][b], k)
            d[b][a] = min(d[b][a], k)
        for k in range(n):
            for i in range(n):
                for j in range(n):
                    d[i][j] = min(d[i][j], d[i][k] + d[k][j])
        return d
    d = dist([(a, b, k) for a, b, k, i in roads if not i])
    r = d[s][t]
    for a, b, k, i in roads:
        if i:
            r = min(r, d[s][a] + k + d[b][t], d[s][b] + k + d[a][t])
    return r if r < I else -1`, gen: '(lambda g: (g[0], [(*e, int(R.random() < 0.5)) for e in g[1]], R.randrange(g[0]), R.randrange(g[0])))(rand_graph(R, R.randint(1, 6), R.randint(0, 10), weighted=True, wlo=1, whi=9))', ex: ['one_icy(3, [(0, 1, 1, 1), (1, 2, 1, 1), (0, 2, 9, 0)], 0, 2) == 9', 'one_icy(2, [], 0, 1) == -1'] }),
  fn({ en: '**5.** A search tree (values different) and a number `total`: are there two different nodes whose values add up to `total`? O(n) time.', hi: '**5.** Search tree (alag values) aur number `total`: kya do alag nodes hain jinki values ka jod `total` ho? O(n) time.', sig: 'pair_in_tree(root, total)', io: 'T',
    sol: c`def pair_in_tree(root, total):
    values, stack = [], []
    while stack or root:                                    # inorder: sorted
        while root:
            stack.append(root)
            root = root.left
        root = stack.pop()
        values.append(root.val)
        root = root.right
    i, j = 0, len(values) - 1
    while i < j:
        s = values[i] + values[j]
        if s == total:
            return True
        if s < total:
            i += 1
        else:
            j -= 1
    return False`, ref: c`def pair_in_tree(root, total):
    def w(t):
        return w(t.left) + [t.val] + w(t.right) if t else []
    a = w(root)
    return any(x + y == total for i, x in enumerate(a) for y in a[i + 1:])`, gen: '(rand_tree(R, lo=1, hi=25, bst=True), R.randint(1, 50))', ex: ['pair_in_tree([8, 3, 10], 13) == True', 'pair_in_tree([8, 3, 10], 16) == False'] }),
  prog({ en: '**6.** A robot stands at (0, 0) and looks north. Commands until `end`: `L`, `R` (turn), `F n` (n steps), `U k` (undo the last k commands of the kind L, R, F). Print the final place `x y` and the direction letter N, E, S or W.', hi: '**6.** Robot (0, 0) par, north dekhta hai. `end` tak commands: `L`, `R` (mudo), `F n` (n kadam), `U k` (L, R, F mein se aakhri k commands wapas). Antim jagah `x y` aur direction letter N, E, S ya W print karo.',
    sol: c`states = [(0, 0, 0)]                      # x, y, direction; one entry per command
steps = [(0, 1), (1, 0), (0, -1), (-1, 0)]
while (line := input()) != "end":
    word = line.split()
    x, y, d = states[-1]
    if word[0] == "L":
        states.append((x, y, (d - 1) % 4))
    elif word[0] == "R":
        states.append((x, y, (d + 1) % 4))
    elif word[0] == "F":
        n = int(word[1])
        states.append((x + n * steps[d][0], y + n * steps[d][1], d))
    else:
        k = min(int(word[1]), len(states) - 1)
        del states[len(states) - k:]
x, y, d = states[-1]
print(x, y, "NESW"[d])`, inputs: ['F 5\nR\nF 3\nL\nU 2\nF 1\nend', 'U 3\nend'], gen: '"".join(R.choice(["L\\n", "R\\n", f"F {R.randint(1, 9)}\\n", f"F {R.randint(1, 9)}\\n", f"U {R.randint(1, 3)}\\n"]) for _ in range(R.randint(0, 12))) + "end"' }),
);
