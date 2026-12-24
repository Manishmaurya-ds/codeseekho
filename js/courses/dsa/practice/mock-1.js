// DSA › Contest and interview sets › Interview practice 1. Original wording for CodeSeekho.
import { c, p, h, tip, warn, quiz, mcq, fn, cls, prog, lesson } from '../kit.js';

export default lesson('mock-1', 'Interview practice 1: the conversation', 'Interview practice 1: baatcheet',
  p(`In an interview the solution is only half. The other half: how you **think aloud**. The interviewer wants to see how it is to work with you.

**The seven steps** (45 minutes)

1. **Repeat** the task in your own words. (1 min)
2. **Ask**: How large is n? Can there be duplicates, negatives, an empty input? What should I return if there is no answer? (2 min)
3. Do **one example** by hand. (2 min)
4. Say the **simple solution** and its running time, even if it's slow. (2 min)
5. **Improve**: What is computed twice? Would sorting, a dict, two pointers, a heap help? Say the new running time. Ask: "Shall I write this?" (8 min)
6. **Write** clean code, speaking as you go. Good names, small functions. (15 min)
7. **Test**: walk through the example line by line, then an edge case. (5 min)

**Sentences that help**

- "Let me first make sure I understand …"
- "The brute force would be O(n²). I think a hash map gets it to O(n)."
- "I'm stuck at this point; let me try a smaller example."

Silence is the worst thing. A wrong idea said aloud can be corrected; a silent one can't.

Each question below has a line **Follow-up**: that's what the interviewer asks when you are done.`,
    `Interview mein solution sirf aadha hai. Doosra aadha: tum kaise **bol kar sochte** ho. Interviewer dekhna chahta hai ki tumhare saath kaam karna kaisa hoga.

**Saat kadam** (45 minute)

1. Task ko apne shabdon mein **dohrao**. (1 min)
2. **Poochho**: n kitna bada? Duplicates, negatives, khaali input ho sakta hai? Jawab na ho to kya return karoon? (2 min)
3. **Ek example** haath se. (2 min)
4. **Aasaan solution** aur uska running time bolo, chahe slow ho. (2 min)
5. **Behtar karo**: Kya do baar nikal raha hai? Sorting, dict, two pointers, heap madad karega? Naya running time bolo. Poochho: "Ye likhoon?" (8 min)
6. Saaf code **likho**, bolte hue. Achhe naam, chhote functions. (15 min)
7. **Test**: example par line by line chalo, phir ek edge case. (5 min)

**Kaam ke vaakya**

- "Pehle dekh loon ki main sahi samjha …"
- "Brute force O(n²) hoga. Mujhe lagta hai hash map se O(n) ho jaayega."
- "Yahan atka hoon; chhota example leta hoon."

Chup rehna sabse bura hai. Bola hua galat idea theek ho sakta hai; chupa hua nahi.

Neeche har sawaal mein **Follow-up** line hai: kaam khatam hone par interviewer yahi poochhta hai.`),
  tip(`Practise with a friend or a mirror: read the question aloud, set a timer to 25 minutes, and explain while you type. It feels strange twice, then it becomes normal.`,
    `Dost ya sheeshe ke saamne practice karo: sawaal zor se padho, 25 minute ka timer lagao, aur type karte hue samjhao. Do baar ajeeb lagta hai, phir normal.`),
  quiz(
    mcq('The interviewer says: "Find the duplicates in a list." What is the best first reaction?', 'Interviewer kehta hai: "List mein duplicates dhoondho." Sabse achha pehla reaction?', [['Ask about size, value range, allowed memory, and what to return', 'Size, values ki range, memory aur kya return karna hai, ye poochho'], ['Start typing at once', 'Turant type karna shuru'], ['Say that you know the solution by heart', 'Bolo ki solution ratta hua hai']], 0, 'The answers decide between sorting, a set and a bit trick.', 'Jawab se tay hota hai: sorting, set ya bit trick.'),
    mcq('You notice a mistake in your code while explaining it. What do you do?', 'Samjhate hue apne code mein galti dikhi. Kya karoge?', [['Say it, explain why it\'s wrong, repair it', 'Bolo, samjhao kyun galat hai, theek karo'], ['Hope that nobody sees it', 'Ummeed karo koi na dekhe'], ['Start again from the beginning', 'Shuru se dobara']], 0, 'Finding your own mistakes is a strong sign.', 'Apni galti khud pakadna mazboot nishaan hai.'),
    mcq('Your solution is O(n log n). "Can you do better?" A good answer?', 'Tumhara solution O(n log n). "Aur behtar ho sakta hai?" Achha jawab?', [['"We must at least read everything, so O(n) is the limit. Can the sorting be replaced by a dict?"', '"Sab padhna to padega hi, to O(n) limit hai. Kya sorting ki jagah dict chalega?"'], ['"No."', '"Nahi."'], ['"Python is fast enough."', '"Python kaafi tez hai."']], 0, 'Name the lower bound, then the bottleneck.', 'Lower bound bolo, phir bottleneck.'),
  ),

  h('Round 1: warm-up (15 minutes each)', 'Round 1: warm-up (har ek 15 minute)'),
  fn({ en: 'A log contains user ids in order of their visits. Return the first id that visited **exactly once**, or None. *Follow-up:* and if the log is an endless stream and you are asked again and again? (Queue + dict.)', hi: 'Log mein visits ke kram mein user ids hain. **Theek ek baar** aane wali pehli id ya None return karo. *Follow-up:* aur agar log anant stream ho aur baar-baar poochha jaaye? (Queue + dict.)', sig: 'first_single_visitor(log)', one: true,
    sol: c`from collections import Counter

def first_single_visitor(log):
    count = Counter(log)
    return next((x for x in log if count[x] == 1), None)`, ref: c`def first_single_visitor(log):
    for x in log:
        if log.count(x) == 1:
            return x`, gen: 'rand_list(R, R.randint(0, 10), 1, 6)', ex: ['first_single_visitor([4, 7, 4, 9, 7]) == 9', 'first_single_visitor([1, 1]) == None'] }),
  cls({ name: 'VisitStream', en: 'The follow-up: `VisitStream()` with `visit(x)` and `first_single()` → the earliest id that has come exactly once so far, or None. Both O(1) on average.', hi: 'Follow-up: `VisitStream()`, `visit(x)` aur `first_single()` → ab tak theek ek baar aane wali sabse pehli id, ya None. Dono average O(1).',
    starter: c`class VisitStream:
    def __init__(self):
        pass

    def visit(self, x):
        pass

    def first_single(self):
        pass
`,
    sol: c`class VisitStream:
    def __init__(self):
        self._single, self._seen = {}, set()       # a dict keeps the order of insertion

    def visit(self, x):
        if x in self._seen:
            self._single.pop(x, None)
        else:
            self._seen.add(x)
            self._single[x] = True

    def first_single(self):
        return next(iter(self._single), None)`,
    ops: '[[(), ("first_single",), ("visit", 4), ("visit", 7), ("first_single",), ("visit", 4), ("first_single",), ("visit", 7), ("first_single",)]]', gen: '[()] + [R.choice([("visit", R.randint(1, 7)), ("first_single",)]) for _ in range(20)]' }),
  fn({ en: 'Return the length of the longest stretch of a string in which no letter is used **more than twice**. *Follow-up:* more than k times?', hi: 'String ke us sabse lambe hisse ki length return karo jisme koi letter **do se zyada baar** na ho. *Follow-up:* k se zyada baar?', sig: 'twice_at_most(s)', one: true,
    sol: c`def twice_at_most(s):
    count, i, best = {}, 0, 0
    for j, ch in enumerate(s):
        count[ch] = count.get(ch, 0) + 1
        while count[ch] > 2:
            count[s[i]] -= 1
            i += 1
        best = max(best, j - i + 1)
    return best`, ref: c`def twice_at_most(s):
    n = len(s)
    return max([j - i for i in range(n) for j in range(i, n + 1) if all(s[i:j].count(x) <= 2 for x in s[i:j])], default=0)`, gen: 'rand_str(R, R.randint(0, 12), "abc")', ex: ['twice_at_most("aabacab") == 5'] }),
  fn({ en: 'A delivery list: `orders` of pairs `(customer, item)`. Return the pair of **different items** bought together (by the same customer) most often, alphabetically ordered inside and as a tie-break. None if there is no pair. *Follow-up:* millions of customers? (Count per customer, then add up: map–reduce.)', hi: 'Delivery list: `(customer, item)` ke `orders`. **Alag items** ka wo pair return karo jo (same customer ne) sabse zyada baar saath khareeda, andar aur tie mein alphabet ke kram se. Pair na ho to None. *Follow-up:* lakhon customers? (Har customer ka gino, phir jodo: map–reduce.)', sig: 'bought_together(orders)', one: true,
    sol: c`from collections import Counter
from itertools import combinations

def bought_together(orders):
    basket = {}
    for customer, item in orders:
        basket.setdefault(customer, set()).add(item)
    pairs = Counter(q for items in basket.values() for q in combinations(sorted(items), 2))
    return min(pairs, key=lambda q: (-pairs[q], q), default=None)`, gen: '[(R.randint(1, 4), R.choice(["bread", "milk", "tea", "jam"])) for _ in range(R.randint(0, 12))]', ex: ['bought_together([(1, "tea"), (1, "milk"), (2, "milk"), (2, "tea"), (2, "jam")]) == ("milk", "tea")', 'bought_together([(1, "tea")]) == None'] }),
  fn({ en: 'Two sorted lists and a number `target`. Return the pair `(x, y)`, x from a and y from b, whose sum is **closest** to target; ties: the smaller sum, then the smaller x. Both lists are non-empty. *Hint of the interviewer:* start with the smallest x and the largest y; what does a sum that is too big tell you about this y?', hi: 'Do sorted lists aur number `target`. Pair `(x, y)`, x a se aur y b se, jiska jod target ke **sabse paas**; barabar: chhota jod, phir chhota x. Dono lists khaali nahi. *Interviewer ka hint:* sabse chhote x aur sabse bade y se shuru karo; jod zyada bada ho to is y ke baare mein kya pata chalta hai?', sig: 'pair_near(a, b, target)',
    sol: c`def pair_near(a, b, target):
    i, j = 0, len(b) - 1
    best = None
    while i < len(a) and j >= 0:
        s = a[i] + b[j]
        key = (abs(s - target), s, a[i], b[j])
        if best is None or key < best:
            best = key
        if s >= target:
            j -= 1                  # with every later x this y is even further away
        else:
            i += 1
    return best[2], best[3]`, ref: c`def pair_near(a, b, target):
    return min(((x, y) for x in a for y in b), key=lambda p: (abs(sum(p) - target), sum(p), p[0]))`, gen: '(sorted(rand_list(R, R.randint(1, 6), -9, 15)), sorted(rand_list(R, R.randint(1, 6), -9, 15)), R.randint(-12, 25))', ex: ['pair_near([1, 4, 9], [2, 6], 10) == (4, 6)', 'pair_near([5], [5], 100) == (5, 5)'] }),

  h('Round 2: the main question (25 minutes each)', 'Round 2: main sawaal (har ek 25 minute)'),
  fn({ en: 'Meetings `[start, end)` of two people (each list sorted, no overlaps) and their working hours `[from, to]`. Return all free slots of at least `length` minutes that suit both, as large as possible. *Follow-up:* k people?', hi: 'Do logon ki meetings `[start, end)` (har list sorted, overlap nahi) aur unke working hours `[from, to]`. Dono ke liye kam se kam `length` minute ke saare free slots, jitne bade ho sakein, return karo. *Follow-up:* k log?', sig: 'common_slots(a, b, hours_a, hours_b, length)',
    sol: c`def common_slots(a, b, hours_a, hours_b, length):
    start, end = max(hours_a[0], hours_b[0]), min(hours_a[1], hours_b[1])
    out, free = [], start
    for s, e in sorted(a + b) + [[end, end]]:            # both calendars as one
        s = min(s, end)
        if s - free >= length:
            out.append([free, s])
        free = max(free, e)
    return out`, ref: c`def common_slots(a, b, hours_a, hours_b, length):
    lo, hi = max(hours_a[0], hours_b[0]), min(hours_a[1], hours_b[1])
    ok = [all(not s <= t < e for s, e in a + b) for t in range(lo, max(lo, hi))]
    o, t = [], 0
    while t < len(ok):
        if ok[t]:
            u = t
            while u < len(ok) and ok[u]:
                u += 1
            if u - t >= length:
                o.append([lo + t, lo + u])
            t = u
        else:
            t += 1
    return o`, gen: '(lambda m: (m(), m(), [R.randint(0, 8), R.randint(20, 40)], [R.randint(0, 8), R.randint(20, 40)], R.randint(1, 6)))(lambda: (lambda q: [[x, y] for x, y in zip(q[::2], q[1::2])])(sorted(R.sample(range(40), 2 * R.randint(0, 4)))))', ex: ['common_slots([[9, 10], [12, 13]], [[10, 11]], [8, 16], [9, 15], 1) == [[11, 12], [13, 15]]'] }),
  fn({ en: 'Grid of offices: 0 way, 1 wall. Employees sit at `people`, all want to meet at one free cell. Return the smallest **total** number of steps, or −1. (BFS from each person, add up.) *Follow-up:* the smallest time until **all** are there? (max instead of sum)', hi: 'Office grid: 0 raasta, 1 deewar. Employees `people` par, sab ek khaali cell par milna chahte hain. **Kul** steps ki sabse kam ginti ya −1 return karo. (Har insaan se BFS, jodo.) *Follow-up:* **sabke** pahunchne ka sabse kam time? (jod ki jagah max)', sig: 'meeting_cell(grid, people)',
    sol: c`def meeting_cell(grid, people):
    n, m = len(grid), len(grid[0])
    total, reached = {}, {}
    for start in people:
        start = tuple(start)
        dist, queue = {start: 0}, [start]
        for i, j in queue:
            for x, y in ((i + 1, j), (i - 1, j), (i, j + 1), (i, j - 1)):
                if 0 <= x < n and 0 <= y < m and grid[x][y] == 0 and (x, y) not in dist:
                    dist[x, y] = dist[i, j] + 1
                    queue.append((x, y))
        for cell, d in dist.items():
            total[cell] = total.get(cell, 0) + d
            reached[cell] = reached.get(cell, 0) + 1
    return min((d for cell, d in total.items() if reached[cell] == len(people)), default=-1)`, ref: c`def meeting_cell(grid, people):
    n, m = len(grid), len(grid[0])
    I = 10 ** 6
    C = [(i, j) for i in range(n) for j in range(m) if not grid[i][j]]
    d = {(a, b): 0 if a == b else 1 if abs(a[0] - b[0]) + abs(a[1] - b[1]) == 1 else I for a in C for b in C}
    for k in C:
        for a in C:
            for b in C:
                d[a, b] = min(d[a, b], d[a, k] + d[k, b])
    r = min(sum(d[tuple(p), c] for p in people) for c in C)
    return r if r < I else -1`, n: 30, gen: '(lambda n, m: (lambda q: ([[0 if i * m + j in q else int(R.random() < .3) for j in range(m)] for i in range(n)], [[k // m, k % m] for k in q]))(R.sample(range(n * m), R.randint(1, min(3, n * m)))))(R.randint(1, 4), R.randint(1, 4))', ex: ['meeting_cell([[0, 0, 0], [0, 1, 0]], [[0, 0], [1, 2]]) == 3', 'meeting_cell([[0, 1, 0]], [[0, 0], [0, 2]]) == -1'] }),
  fn({ en: 'A word in the dictionary may be *built*: beginning with a one-letter word and adding one letter **at any place** each time, every step being in the dictionary. Return the longest such word (alphabetically first if equal), or `""`. *Follow-up:* return the whole chain.', hi: 'Dictionary ka word *bana* hai: ek letter wale word se shuru, har baar **kisi bhi jagah** ek letter jodkar, har step dictionary mein ho. Sabse lamba aisa word (barabar: alphabet mein pehla) ya `""` return karo. *Follow-up:* poori chain return karo.', sig: 'grown_word(words)', one: true,
    sol: c`def grown_word(words):
    good = {""}
    for w in sorted(set(words), key=len):
        if any(w[:i] + w[i + 1:] in good for i in range(len(w))):
            good.add(w)
    return min(good, key=lambda w: (-len(w), w))`, ref: c`def grown_word(words):
    from functools import lru_cache
    W = set(words)
    def ok(w):
        return w == "" or w in W and any(ok(w[:i] + w[i + 1:]) for i in range(len(w)))
    return min([w for w in W if ok(w)] + [""], key=lambda w: (-len(w), w))`, gen: '[rand_str(R, R.randint(1, 4), "ab") for _ in range(R.randint(0, 9))]', ex: ['grown_word(["a", "at", "cat", "cart", "dog"]) == "cart"', 'grown_word(["dog"]) == ""'] }),
  cls({ name: 'RateLimiter', en: 'A server allows each user at most `limit` requests within any `window` seconds. `RateLimiter(limit, window)`, `allow(user, time)` → True and count it, or False (refused requests don\'t count). Times never fall. A request at time t counts for the times t … t + window − 1. *Follow-up:* several servers? memory?', hi: 'Server har user ko kisi bhi `window` seconds mein zyada se zyada `limit` requests deta hai. `RateLimiter(limit, window)`, `allow(user, time)` → True aur gino, ya False (mana ki gayi nahi ginti). Times kabhi ghat-te nahi. Time t ki request t … t + window − 1 tak ginti hai. *Follow-up:* kai servers? memory?',
    starter: c`class RateLimiter:
    def __init__(self, limit, window):
        pass

    def allow(self, user, time):
        pass
`,
    sol: c`from collections import deque

class RateLimiter:
    def __init__(self, limit, window):
        self._limit, self._window, self._calls = limit, window, {}

    def allow(self, user, time):
        calls = self._calls.setdefault(user, deque())
        while calls and calls[0] <= time - self._window:
            calls.popleft()                        # too old
        if len(calls) == self._limit:
            return False
        calls.append(time)
        return True`,
    ops: '[[(2, 10), ("allow", "a", 1), ("allow", "a", 5), ("allow", "a", 9), ("allow", "b", 9), ("allow", "a", 11), ("allow", "a", 12)]]', gen: '[(R.randint(1, 3), R.randint(2, 8))] + [("allow", R.choice("ab"), t) for t in sorted(rand_list(R, 14, 0, 30))]' }),
  fn({ en: 'Prices per day; you may hold several shares. Each day you may buy **one**, sell any number, or do nothing. Return the largest profit. (Look from the end: sell each at the largest later price.) *Follow-up:* why is greedy right here?', hi: 'Har din ke prices; kai shares rakh sakte ho. Har din **ek** khareedo, kitne bhi becho, ya kuch nahi. Sabse bada profit return karo. (Ant se dekho: har ek ko baad ke sabse bade price par becho.) *Follow-up:* greedy yahan sahi kyun?', sig: 'collect_shares(prices)', one: true,
    sol: c`def collect_shares(prices):
    top = profit = 0
    for x in reversed(prices):
        top = max(top, x)
        profit += top - x
    return profit`, ref: c`def collect_shares(prices):
    d = {0: 0}
    for x in prices:
        e = {}
        for k, m in d.items():
            for j, c in [(k + 1, m - x)] + [(k - s, m + s * x) for s in range(k + 1)]:
                e[j] = max(e.get(j, -10 ** 9), c)
        d = e
    return max(d.values(), default=0)`, gen: 'rand_list(R, R.randint(0, 7), 1, 12)', ex: ['collect_shares([1, 3, 1, 5]) == 10', 'collect_shares([5, 3]) == 0'] }),

  h('Round 3: with a twist (35 minutes each)', 'Round 3: twist ke saath (har ek 35 minute)'),
  fn({ en: 'A text and a dictionary; the spaces were lost. Put them back so that as **few letters as possible** are outside of known words. Return this number of unknown letters. *Follow-up:* return the text; use a trie.', hi: 'Text aur dictionary; spaces kho gaye. Unhe wapas daalo taaki **kam se kam letters** jaane-maane words ke bahar rahein. Unknown letters ki ginti return karo. *Follow-up:* text return karo; trie lo.', sig: 'unknown_letters(text, words)',
    sol: c`def unknown_letters(text, words):
    words, best = set(words), [0]                    # best[i]: for the first i letters
    longest = max(map(len, words), default=0)
    for i in range(1, len(text) + 1):
        k = best[i - 1] + 1                           # the last letter is unknown
        for size in range(1, min(longest, i) + 1):
            if text[i - size:i] in words:
                k = min(k, best[i - size])
        best.append(k)
    return best[-1]`, ref: c`def unknown_letters(text, words):
    from functools import lru_cache
    @lru_cache(None)
    def go(t):
        if not t:
            return 0
        return min([1 + go(t[1:])] + [go(t[len(w):]) for w in words if t.startswith(w)])
    return go(text)`, gen: '(rand_str(R, R.randint(0, 10), "abc"), [rand_str(R, R.randint(1, 4), "abc") for _ in range(R.randint(0, 4))])', ex: ['unknown_letters("theresmilkinourxyzfridge", ["there", "milk", "in", "our", "fridge"]) == 4'] }),
  fn({ en: 'A log contains `(name, seconds)`: how long requests to a server took. Return the names whose **slowest** request took more than twice their own average, sorted. One pass over the log. *Follow-up:* what do you keep if the log never ends?', hi: 'Log mein `(name, seconds)`: server requests kitni der chali. Un naamon ki sorted list return karo jinki **sabse dheemi** request unke apne average ke do guna se zyada chali. Log par ek hi pass. *Aage ka sawaal:* log kabhi khatam na ho to kya yaad rakhoge?', sig: 'spiky_names(log)',
    sol: c`def spiky_names(log):
    seen = {}                               # name -> [slowest, sum, number]
    for name, t in log:
        row = seen.setdefault(name, [0, 0, 0])
        row[0] = max(row[0], t)
        row[1] += t
        row[2] += 1
    return sorted(name for name, (slow, total, k) in seen.items() if slow * k > 2 * total)`, ref: c`def spiky_names(log):
    out = []
    for name in sorted({n for n, _ in log}):
        times = [t for n, t in log if n == name]
        if max(times) > 2 * sum(times) / len(times):
            out.append(name)
    return out`, gen: '[(R.choice("abc"), R.choice([1, 2, 3, 20, 30])) for _ in range(R.randint(0, 12))]', one: true, ex: ['spiky_names([("a", 1), ("b", 5), ("a", 1), ("a", 10), ("b", 6)]) == ["a"]', 'spiky_names([]) == []'] }),
  fn({ en: 'A mountain range as a list of heights; it rains v litres everywhere for a long time. Return how much water stays (between higher places, width 1). Do it with **two pointers and O(1) memory**, and return also the index of the place with the deepest water (first one; −1 if none): `(litres, index)`.', hi: 'Pahaadon ki heights ki list; bahut der baarish hoti hai. Kitna paani rukta hai (unchi jagahon ke beech, width 1) return karo. **Two pointers aur O(1) memory** se, aur sabse gehre paani ki jagah ka index bhi (pehla; na ho to −1): `(litres, index)`.', sig: 'rain_and_deepest(heights)', one: true,
    sol: c`def rain_and_deepest(heights):
    i, j = 0, len(heights) - 1
    left = right = total = deepest = 0
    where = -1
    while i <= j:
        if left <= right:                          # the wall on the left decides
            left = max(left, heights[i])
            water, place, i = left - heights[i], i, i + 1
        else:
            right = max(right, heights[j])
            water, place, j = right - heights[j], j, j - 1
        total += water
        if water > deepest or water == deepest > 0 and place < where:
            deepest, where = water, place
    return total, where`, ref: c`def rain_and_deepest(heights):
    n = len(heights)
    w = [min(max(heights[:i + 1]), max(heights[i:])) - heights[i] for i in range(n)]
    return sum(w), w.index(max(w)) if w and max(w) else -1`, gen: 'rand_list(R, R.randint(0, 10), 0, 6)', ex: ['rain_and_deepest([3, 0, 2, 0, 4]) == (7, 1)', 'rain_and_deepest([1, 2, 3]) == (0, -1)'] }),
);
