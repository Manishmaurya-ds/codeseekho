// DSA › Dynamic programming › 2. One-dimensional DP. Original lesson for CodeSeekho.
import { c, p, h, tip, warn, ex, quiz, mcq, fn, prog, lesson } from '../kit.js';

export default lesson('dp-1d', 'One-dimensional DP: where does the last piece begin?', 'One-dimensional DP: aakhri tukda kahan se shuru?',
  p(`In the first lesson each cell looked at a fixed number of earlier cells. Now comes the general form. Three patterns cover nearly every one-dimensional problem:

| Pattern | Sentence for the cell | Formula |
|---|---|---|
| **take or skip** | best[i] = best result of the first i things | max(skip i, take i + best of what fits before it) |
| **last piece** | best[i] = best way to cut the first i things into pieces | min over j < i of best[j] + cost(j … i) |
| **ends here** | best[i] = best chain that **ends** with thing i | best over earlier j that may stand before i |

In the first two the answer is in the last cell. In the third you must take the **largest of all** cells. Mixing this up is a very common mistake.`,
    `Pehle lesson mein har cell pichhle kuch pakke cells dekhta tha. Ab aam roop. Teen patterns lagbhag har one-dimensional problem mein chalte hain:

| Pattern | Cell ka vaakya | Formula |
|---|---|---|
| **lo ya chhodo** | best[i] = pehli i cheezon ka best result | max(i chhodo, i lo + usse pehle jo fit ho uska best) |
| **aakhri tukda** | best[i] = pehli i cheezon ko tukdon mein kaatne ka best tareeka | j < i par min best[j] + cost(j … i) |
| **yahan khatam** | best[i] = i par **khatam** hone wali best chain | pehle ke un j par best jo i se pehle aa sakte hain |

Pehle do mein jawab aakhri cell mein. Teesre mein **saare cells ka max** lena hota hai. Isme gadbad bahut aam galti hai.`),
  ex('Jobs that may not overlap', 'Jobs jo overlap na hon', c`from bisect import bisect_right

jobs = [(1, 4, 50), (3, 5, 20), (6, 9, 60), (2, 10, 120), (5, 7, 40)]       # start, end, pay
jobs.sort(key=lambda j: j[1])                 # sort by the END: then "before" is a prefix of the list
ends = [j[1] for j in jobs]
best = [0]
for i, (start, end, pay) in enumerate(jobs, 1):
    k = bisect_right(ends, start, 0, i - 1)   # so many of the earlier jobs end before this one starts
    best.append(max(best[i - 1], best[k] + pay))
    print(f"job {start}-{end} pays {pay}: skip {best[i - 1]}, take {best[k]} + {pay}  -> {best[i]}")
print("answer:", best[-1])`,
    `- "Take job i" leads to best[k], where k counts the jobs that end in time. Because of the sorting this is found by halving: O(n log n) altogether.
- Without weights the greedy rule "earliest end first" would be right. With different pay greedy fails, so DP is needed.`,
    `- "Job i lo" best[k] par le jaata hai, jahan k un jobs ki ginti hai jo time par khatam hoti hain. Sorting ki wajah se binary search se mil jaata hai: kul O(n log n).
- Bina pay ke greedy "jo pehle khatam" sahi hota. Alag pay par greedy fail, isliye DP.`),
  tip(`**A state with a bit more memory.** "Is an extra fee open?", "remainder modulo 3 so far", "how many days are left": if the index alone isn't enough, add a small second number. The table gets a little wider, the method stays the same.`,
    `**Thodi zyada memory wala state.** "Kya fees khuli hai?", "ab tak modulo 3 ka remainder", "kitne din bache": sirf index kaafi na ho to ek chhota doosra number jodo. Table thodi chaudi, tareeka wahi.`),
  quiz(
    mcq('"Longest chain of boxes, each fitting into the next": best[i] ends with box i. Where is the answer?', '"Boxes ki sabse lambi chain, har ek agle mein fit": best[i] box i par khatam. Jawab kahan?', [['max(best)', 'max(best)'], ['best[-1]', 'best[-1]'], ['sum(best)', 'sum(best)']], 0, 'The best chain may end with any box.', 'Best chain kisi bhi box par khatam ho sakti hai.'),
    mcq('"Last piece" DP for n = 5000 with the cost of a piece in O(1). Steps?', '"Aakhri tukda" DP, n = 5000, tukde ki cost O(1). Kadam?', ['about 12.5 million', '5000', '125 billion', '60 000'], 0, 'n²/2 pairs (j, i).', 'n²/2 pairs (j, i).'),
  ),

  h('Practice: take or skip', 'Practice: lo ya chhodo'),
  fn({ en: 'Jobs with `start[i]`, `end[i]`, `profit[i]`; a job may start when another ends. Return the largest profit without overlaps. O(n log n).', hi: 'Jobs `start[i]`, `end[i]`, `profit[i]`; ek khatam hote hi doosri shuru ho sakti hai. Bina overlap sabse bada profit return karo. O(n log n).', sig: 'best_schedule(start, end, profit)',
    sol: c`from bisect import bisect_right

def best_schedule(start, end, profit):
    jobs = sorted(zip(end, start, profit))
    ends, best = [j[0] for j in jobs], [0]
    for i, (e, s, x) in enumerate(jobs):
        best.append(max(best[-1], best[bisect_right(ends, s, 0, i)] + x))
    return best[-1]`, ref: c`def best_schedule(start, end, profit):
    n, best = len(start), 0
    for m in range(1 << n):
        js = sorted((start[i], end[i]) for i in range(n) if m >> i & 1)
        if all(a[1] <= b[0] for a, b in zip(js, js[1:])):
            best = max(best, sum(profit[i] for i in range(n) if m >> i & 1))
    return best`, gen: '(lambda n, s: (s, [x + R.randint(1, 6) for x in s], rand_list(R, n, 1, 30)))(*(lambda n: (n, rand_list(R, n, 1, 12)))(R.randint(1, 8)))', ex: ['best_schedule([6, 9, 5, 7], [8, 15, 7, 11], [3, 23, 11, 4]) == 34', 'best_schedule([1, 9], [5, 15], [8, 18]) == 26'] }),
  fn({ en: 'Houses 0 … n − 1; offers `[from, to, gold]` for all houses from … to. Each house can be sold once. Return the most gold.', hi: 'Ghar 0 … n − 1; offers `[from, to, gold]` from … to ke saare gharon ke liye. Har ghar ek baar bikta hai. Sabse zyada gold return karo.', sig: 'sell_houses(n, offers)',
    sol: c`def sell_houses(n, offers):
    ending = [[] for _ in range(n)]
    for a, b, g in offers:
        ending[b].append((a, g))
    best = [0] * (n + 1)
    for i in range(n):
        best[i + 1] = max([best[i]] + [best[a] + g for a, g in ending[i]])
    return best[n]`, ref: c`def sell_houses(n, offers):
    def go(i):
        if i >= n:
            return 0
        return max([go(i + 1)] + [g + go(b + 1) for a, b, g in offers if a == i])
    return go(0)`, gen: '(lambda n: (n, [[*sorted([R.randrange(n), R.randrange(n)]), R.randint(1, 15)] for _ in range(R.randint(1, 8))]))(R.randint(1, 8))', ex: ['sell_houses(2, [[0, 1, 9], [1, 1, 4], [0, 1, 6], [0, 0, 1]]) == 9', 'sell_houses(3, [[0, 2, 7], [0, 1, 7]]) == 7'] }),
  fn({ en: 'Using a spell of power x forbids all of power x − 2, x − 1, x + 1, x + 2. Return the largest total of powers used (several spells of the same power are fine). Powers up to 10⁹: work on the sorted different values.', hi: 'Power x ka spell x − 2, x − 1, x + 1, x + 2 wale sab mana karta hai. Use hue powers ka sabse bada jod return karo (same power ke kai spells chalenge). Powers 10⁹ tak: sorted alag values par kaam karo.', sig: 'spell_damage(power)', one: true,
    sol: c`from bisect import bisect_left
from collections import Counter

def spell_damage(power):
    count = Counter(power)
    xs, best = sorted(count), [0]
    for i, x in enumerate(xs):
        k = bisect_left(xs, x - 2)             # values that are at least 3 smaller
        best.append(max(best[-1], best[k] + x * count[x]))
    return best[-1]`, ref: c`def spell_damage(power):
    xs = sorted(set(power))
    best = 0
    for m in range(1 << len(xs)):
        s = [x for i, x in enumerate(xs) if m >> i & 1]
        if all(b - a > 2 for a, b in zip(s, s[1:])):
            best = max(best, sum(x * power.count(x) for x in s))
    return best`, gen: 'rand_list(R, R.randint(1, 10), 1, 14)', ex: ['spell_damage([10, 1, 12, 13, 13, 2, 2, 8, 12, 10]) == 50', 'spell_damage([2, 7, 1, 7, 1, 1, 8, 9]) == 17'] }),
  fn({ en: 'You drive from point 1 to n. Rides `[from, to, tip]` pay to − from + tip; one passenger at a time. Return the most money.', hi: 'Point 1 se n tak chalte ho. Rides `[from, to, tip]` to − from + tip dete hain; ek samay ek savari. Sabse zyada paisa return karo.', sig: 'taxi_money(n, rides)',
    sol: c`def taxi_money(n, rides):
    at = [[] for _ in range(n + 1)]
    for a, b, tip in rides:
        at[b].append((a, b - a + tip))
    best = [0] * (n + 1)
    for x in range(1, n + 1):
        best[x] = max([best[x - 1]] + [best[a] + pay for a, pay in at[x]])
    return best[n]`, ref: c`def taxi_money(n, rides):
    def go(x):
        if x >= n:
            return 0
        return max([go(x + 1)] + [b - a + t + go(b) for a, b, t in rides if a == x])
    return go(1)`, gen: '(lambda n: (n, [[*sorted(R.sample(range(1, n + 1), 2)), R.randint(1, 5)] for _ in range(R.randint(1, 7))]))(R.randint(2, 9))', ex: ['taxi_money(4, [[1, 4, 2], [1, 2, 4], [1, 2, 2], [1, 4, 2]]) == 5', 'taxi_money(2, [[1, 2, 3], [1, 2, 2]]) == 4'] }),
  fn({ en: 'Events `[start, end, value]` (end day included; the next must start **later**). Attend at most k. Return the largest total value. Second dimension: number of events.', hi: 'Events `[start, end, value]` (end day shaamil; agla **baad mein** shuru). Zyada se zyada k attend karo. Sabse bada kul value return karo. Doosra dimension: events ki ginti.', sig: 'best_k_events(events, k)',
    sol: c`from bisect import bisect_left

def best_k_events(events, k):
    events = sorted(events, key=lambda e: e[1])
    ends, n = [e[1] for e in events], len(events)
    last = [0] * (n + 1)                                  # best with j - 1 events
    for _ in range(min(k, n)):
        now = [0]
        for i, (s, _, v) in enumerate(events):
            now.append(max(now[-1], last[bisect_left(ends, s, 0, i)] + v))
        last = now
    return last[n]`, ref: c`def best_k_events(events, k):
    from itertools import combinations
    best = 0
    for r in range(min(k, len(events)) + 1):
        for q in combinations(sorted(events), r):
            if all(a[1] < b[0] for a, b in zip(q, q[1:])):
                best = max(best, sum(e[2] for e in q))
    return best`, gen: '([(lambda s: [s, s + R.randint(0, 3), R.randint(1, 20)])(R.randint(1, 9)) for _ in range(R.randint(1, 8))], R.randint(1, 4))', ex: ['best_k_events([[3, 5, 1], [5, 6, 8], [5, 5, 3], [4, 7, 4]], 2) == 8', 'best_k_events([[8, 9, 6], [5, 8, 5]], 3) == 6'] }),
  fn({ en: 'A pizza with 3n slices in a circle. You take a slice, then a friend the next one on one side and another friend the one on the other side; repeat. Return your largest total. (= choose n slices of the circle, no two neighbours.)', hi: 'Circle mein 3n slices ka pizza. Tum ek slice lete ho, phir ek dost ek taraf ki agli, doosra dost doosri taraf ki; dohrao. Apna sabse bada total return karo. (= circle se n slices chuno, koi do padosi nahi.)', sig: 'pizza_total(slices)', one: true,
    sol: c`def pizza_total(slices):
    n = len(slices) // 3

    def line(a):
        INF = float("-inf")
        two, one = [0] + [INF] * n, [0] + [INF] * n          # best with j slices, one / two places back
        for x in a:
            now = [0] + [max(one[j], two[j - 1] + x) for j in range(1, n + 1)]
            two, one = one, now
        return one[n]

    return max(line(slices[1:]), line(slices[:-1]))`, ref: c`def pizza_total(slices):
    from itertools import combinations
    m = len(slices)
    return max(sum(slices[i] for i in q) for q in combinations(range(m), m // 3) if all((b - a) % m != 1 and (a - b) % m != 1 for a, b in combinations(q, 2)))`, gen: 'rand_list(R, 3 * R.randint(1, 4), 1, 20)', ex: ['pizza_total([3, 10, 10, 5, 7, 16, 15, 13, 19, 9, 12, 12]) == 57', 'pizza_total([20, 13, 15, 12, 17, 10]) == 37'] }),

  h('Practice: the last piece', 'Practice: aakhri tukda'),
  fn({ en: 'Books `[thickness, height]` go onto shelves in this order; a shelf holds a total thickness ≤ `width` and is as high as its highest book. Return the smallest total height.', hi: 'Kitaabein `[thickness, height]` isi kram mein shelves par; shelf par kul thickness ≤ `width`, height = sabse oonchi kitaab. Sabse kam kul height return karo.', sig: 'shelf_height(books, width)',
    sol: c`def shelf_height(books, width):
    best = [0]
    for i in range(1, len(books) + 1):
        room, high, result = width, 0, float("inf")
        for j in range(i - 1, -1, -1):                 # the last shelf holds the books j … i - 1
            room -= books[j][0]
            if room < 0:
                break
            high = max(high, books[j][1])
            result = min(result, best[j] + high)
        best.append(result)
    return best[-1]`, ref: c`def shelf_height(books, width):
    if not books:
        return 0
    return min(max(b[1] for b in books[:k]) + shelf_height(books[k:], width) for k in range(1, len(books) + 1) if sum(b[0] for b in books[:k]) <= width)`, gen: '([[R.randint(1, 4), R.randint(1, 9)] for _ in range(R.randint(1, 8))], R.randint(4, 9))', ex: ['shelf_height([[4, 5], [4, 3], [4, 2], [3, 7], [1, 7]], 9) == 12', 'shelf_height([[4, 2], [1, 9], [4, 4]], 9) == 9'] }),
  fn({ en: 'Cut the list into pieces of length ≤ k; each element becomes the maximum of its piece. Return the largest sum.', hi: 'List ko ≤ k lambe tukdon mein kaato; har element apne tukde ka max ban jaata hai. Sabse bada jod return karo.', sig: 'raise_pieces(a, k)',
    sol: c`def raise_pieces(a, k):
    best = [0]
    for i in range(1, len(a) + 1):
        top = result = 0
        for size in range(1, min(k, i) + 1):
            top = max(top, a[i - size])
            result = max(result, best[i - size] + top * size)
        best.append(result)
    return best[-1]`, ref: c`def raise_pieces(a, k):
    if not a:
        return 0
    return max(max(a[:i]) * i + raise_pieces(a[i:], k) for i in range(1, min(k, len(a)) + 1))`, gen: '(rand_list(R, R.randint(1, 9), 0, 20), R.randint(1, 4))', ex: ['raise_pieces([17, 13, 20, 20, 16, 5, 13, 17, 19], 4) == 178', 'raise_pieces([3, 1, 10, 3, 10, 11], 1) == 38'] }),
  fn({ en: 'Do the jobs in this order in exactly `days` days, at least one per day. A day is as hard as its hardest job. Return the smallest sum of the days, or -1.', hi: 'Jobs isi kram mein theek `days` dinon mein, har din kam se kam ek. Din utna mushkil jitna uska sabse mushkil job. Dinon ka sabse kam jod ya -1 return karo.', sig: 'easiest_plan(jobs, days)',
    sol: c`def easiest_plan(jobs, days):
    n, INF = len(jobs), float("inf")
    if n < days:
        return -1
    best = [0] + [INF] * n                         # best[i]: first i jobs in d days
    for _ in range(days):
        now = [INF] * (n + 1)
        for i in range(1, n + 1):
            hard = 0
            for j in range(i - 1, -1, -1):         # the last day does the jobs j … i - 1
                hard = max(hard, jobs[j])
                now[i] = min(now[i], best[j] + hard)
        best = now
    return best[n]`, ref: c`def easiest_plan(jobs, days):
    from itertools import combinations
    n = len(jobs)
    if n < days:
        return -1
    return min(sum(max(jobs[a:b]) for a, b in zip((0,) + q, q + (n,))) for q in combinations(range(1, n), days - 1))`, gen: '(rand_list(R, R.randint(1, 8), 0, 12), R.randint(1, 5))', ex: ['easiest_plan([11, 12, 11, 3, 10, 2, 6, 5], 1) == 12', 'easiest_plan([11, 9, 11, 10, 9, 9], 5) == 49'] }),
  fn({ en: 'Houses at the positions `houses`. Place k mailboxes so that the sum of the distances of all houses to their nearest box is smallest. (Sort; one box for a group stands best at its median.)', hi: 'Ghar positions `houses` par. k mailboxes aise rakho ki har ghar se sabse paas ke box tak ki distances ka jod sabse kam ho. (Sort; ek group ka box median par best.)', sig: 'mailbox_distance(houses, k)',
    sol: c`def mailbox_distance(houses, k):
    a, n = sorted(houses), len(houses)
    cost = [[0] * n for _ in range(n)]
    for size in range(2, n + 1):
        for i in range(n - size + 1):
            j = i + size - 1
            cost[i][j] = cost[i + 1][j - 1] * (size > 2) + a[j] - a[i]       # outer two + everything inside
    best = [0] + [float("inf")] * n
    for _ in range(k):
        best = [0] + [min(best[j] + cost[j][i] for j in range(i + 1)) for i in range(n)]
    return best[n]`, ref: c`def mailbox_distance(houses, k):
    from itertools import combinations_with_replacement
    return min(sum(min(abs(h - m) for m in q) for h in houses) for q in combinations_with_replacement(sorted(houses), k))`, n: 30, gen: '(lambda n: (R.sample(range(1, 30), n), R.randint(1, n)))(R.randint(1, 6))', ex: ['mailbox_distance([16, 11, 29, 21, 15, 12], 1) == 28', 'mailbox_distance([8, 4, 10, 21, 6, 29], 2) == 16'] }),
  fn({ en: 'Cut words of `words` out of `s` (no overlap). Return the fewest letters that are left over.', hi: '`s` se `words` ke shabd kaato (overlap nahi). Kam se kam kitne letters bachte hain, return karo.', sig: 'letters_left(s, words)',
    sol: c`def letters_left(s, words):
    best = [0]
    for i in range(1, len(s) + 1):
        result = best[i - 1] + 1                       # the letter s[i - 1] is left over
        for w in words:
            if s.endswith(w, 0, i):
                result = min(result, best[i - len(w)])
        best.append(result)
    return best[-1]`, ref: c`def letters_left(s, words):
    if not s:
        return 0
    return min([1 + letters_left(s[1:], words)] + [letters_left(s[len(w):], words) for w in words if s.startswith(w)])`, gen: '(rand_str(R, R.randint(1, 9), "ab"), list({rand_str(R, R.randint(1, 3), "ab") for _ in range(R.randint(1, 4))}))', ex: ['letters_left(\'aaababaab\', [\'b\', \'baa\', \'aab\', \'bba\']) == 2', 'letters_left(\'ababbaaab\', [\'aba\', \'a\']) == 3'] }),
  fn({ en: 'Numbers 1 … k were written without spaces (no leading zeros) as `s`. How many lists are possible? (mod 10⁹ + 7)', hi: 'Numbers 1 … k bina space (aage zero nahi) `s` likhe gaye. Kitni lists mumkin hain? (mod 10⁹ + 7)', sig: 'restored_lists(s, k)',
    sol: c`def restored_lists(s, k):
    n, longest = len(s), len(str(k))
    ways = [0] * n + [1]
    for i in range(n - 1, -1, -1):
        if s[i] == "0":
            continue
        x = 0
        for j in range(i, min(n, i + longest)):
            x = x * 10 + int(s[j])
            if x > k:
                break
            ways[i] += ways[j + 1]
        ways[i] %= 10 ** 9 + 7
    return ways[0]`, ref: c`def restored_lists(s, k):
    if not s:
        return 1
    return sum(restored_lists(s[i:], k) for i in range(1, len(s) + 1) if s[0] != "0" and int(s[:i]) <= k) % (10 ** 9 + 7)`, gen: '(rand_str(R, R.randint(1, 8), "0123"), R.randint(1, 400))', ex: ['restored_lists(\'12331100\', 257) == 11', 'restored_lists(\'13232211\', 238) == 66'] }),
  fn({ en: 'Can the list be cut into pieces of the kinds: 2 equal, 3 equal, 3 consecutive growing numbers (x, x+1, x+2)?', hi: 'Kya list in tarah ke tukdon mein kat sakti hai: 2 barabar, 3 barabar, 3 lagatar badhte numbers (x, x+1, x+2)?', sig: 'valid_pieces(a)', one: true,
    sol: c`def valid_pieces(a):
    good = [True]
    for i in range(1, len(a) + 1):
        ok = i > 1 and a[i - 1] == a[i - 2] and good[i - 2]
        if i > 2 and good[i - 3]:
            x, y, z = a[i - 3:i]
            ok = ok or x == y == z or (y == x + 1 and z == x + 2)
        good.append(ok)
    return good[-1]`, ref: c`def valid_pieces(a):
    if not a:
        return True
    return (len(a) > 1 and a[0] == a[1] and valid_pieces(a[2:])) or (len(a) > 2 and (a[0] == a[1] == a[2] or a[0] + 2 == a[1] + 1 == a[2]) and valid_pieces(a[3:]))`, gen: '[x for _ in range(R.randint(1, 4)) for x in (lambda v: R.choice([[v, v], [v, v, v], [v, v + 1, v + 2], [v, v, v + 1]]))(R.randint(1, 4))]', ex: ['valid_pieces([2, 2, 3, 2, 2, 2, 1, 2, 3, 4, 4, 4]) is False', 'valid_pieces([3, 4, 5, 2, 2, 2, 2]) is True'] }),

  h('Practice: a little more state', 'Practice: thoda zyada state'),
  fn({ en: 'Return the largest sum of some elements that is divisible by 3. Keep the best sum for each remainder.', hi: 'Kuch elements ka sabse bada jod return karo jo 3 se divide ho. Har remainder ka best jod rakho.', sig: 'sum_by_three(nums)', one: true,
    sol: c`def sum_by_three(nums):
    best = [0, float("-inf"), float("-inf")]
    for x in nums:
        best = [max(best[r], best[(r - x) % 3] + x) for r in range(3)]
    return best[0]`, ref: c`def sum_by_three(nums):
    return max(s for s in (sum(x for i, x in enumerate(nums) if m >> i & 1) for m in range(1 << len(nums))) if s % 3 == 0)`, gen: 'rand_list(R, R.randint(1, 9), 1, 20)', ex: ['sum_by_three([18, 17, 16, 19, 1, 3, 13, 13, 20]) == 120', 'sum_by_three([14, 14, 7, 10, 9, 2, 4]) == 60'] }),
  fn({ en: 'Choose a subsequence and compute + − + − … of its elements. Return the largest value.', hi: 'Subsequence chuno aur uske elements ka + − + − … nikaalo. Sabse badi value return karo.', sig: 'plus_minus(nums)', one: true,
    sol: c`def plus_minus(nums):
    plus = minus = 0                       # best value if the next element would get + / -
    for x in nums:
        plus, minus = max(plus, minus - x), max(minus, plus + x)
    return minus`, ref: c`def plus_minus(nums):
    best = 0
    for m in range(1, 1 << len(nums)):
        s = [x for i, x in enumerate(nums) if m >> i & 1]
        best = max(best, sum(s[::2]) - sum(s[1::2]))
    return best`, gen: 'rand_list(R, R.randint(1, 10), 1, 20)', ex: ['plus_minus([18, 1, 11, 18, 19, 7, 20, 20, 19, 20]) == 50', 'plus_minus([14, 2, 4, 9, 2, 18, 11]) == 37'] }),
  fn({ en: 'You may exchange a[i] with b[i]. Return the fewest exchanges so that both lists are strictly increasing (it is possible).', hi: 'a[i] aur b[i] badal sakte ho. Dono lists strictly increasing hon, iske kam se kam exchanges return karo (mumkin hai).', sig: 'swaps_for_order(a, b)',
    sol: c`def swaps_for_order(a, b):
    keep, swap = 0, 1                      # fewest exchanges if place i is not / is exchanged
    for i in range(1, len(a)):
        k = s = float("inf")
        if a[i - 1] < a[i] and b[i - 1] < b[i]:        # both places alike
            k, s = keep, swap + 1
        if a[i - 1] < b[i] and b[i - 1] < a[i]:        # exactly one of the two
            k, s = min(k, swap), min(s, keep + 1)
        keep, swap = k, s
    return min(keep, swap)`, ref: c`def swaps_for_order(a, b):
    n, best = len(a), 99
    for m in range(1 << n):
        x = [b[i] if m >> i & 1 else a[i] for i in range(n)]
        y = [a[i] if m >> i & 1 else b[i] for i in range(n)]
        if all(p < q for p, q in zip(x, x[1:])) and all(p < q for p, q in zip(y, y[1:])):
            best = min(best, bin(m).count("1"))
    return best`, gen: '(lambda n: (lambda x, y, m: ([y[i] if m[i] else x[i] for i in range(n)], [x[i] if m[i] else y[i] for i in range(n)]))(sorted(R.sample(range(2 * n + 3), n)), sorted(R.sample(range(2 * n + 3), n)), [R.random() < 0.4 for _ in range(n)]))(R.randint(2, 8))', ex: ['swaps_for_order([1, 3, 3, 12, 11, 14], [0, 2, 10, 4, 13, 12]) == 2', 'swaps_for_order([3, 1, 6, 8], [0, 4, 3, 9]) == 1'] }),
  fn({ en: 'Build c with c[i] = a[i] or b[i]. Return the length of the longest contiguous part of c that never decreases (best choice).', hi: 'c banao: c[i] = a[i] ya b[i]. c ke sabse lambe contiguous hisse ki length return karo jo kabhi na ghate (best choice).', sig: 'longest_mixed_run(a, b)',
    sol: c`def longest_mixed_run(a, b):
    x = y = best = 1                       # longest run that ends with a[i] / b[i]
    for i in range(1, len(a)):
        nx = max(1 + x if a[i - 1] <= a[i] else 1, 1 + y if b[i - 1] <= a[i] else 1)
        ny = max(1 + x if a[i - 1] <= b[i] else 1, 1 + y if b[i - 1] <= b[i] else 1)
        x, y = nx, ny
        best = max(best, x, y)
    return best`, ref: c`def longest_mixed_run(a, b):
    from itertools import product
    best = 0
    for q in product(*zip(a, b)):
        k = 1
        for i in range(len(q)):
            k = k + 1 if i and q[i - 1] <= q[i] else 1
            best = max(best, k)
    return best`, gen: '(lambda n: (rand_list(R, n, 1, 9), rand_list(R, n, 1, 9)))(R.randint(1, 7))', ex: ['longest_mixed_run([2, 8, 2, 1, 7, 1, 9], [1, 6, 3, 6, 4, 9, 7]) == 5', 'longest_mixed_run([5, 1, 1, 6], [2, 9, 1, 8]) == 3'] }),
  fn({ en: 'Paint an n × 3 grid with 3 colours, neighbours (also above each other) differ. Count the ways mod 10⁹ + 7. (Rows are of the kind ABA or ABC: 6 each. How many of each kind can follow?)', hi: 'n × 3 grid ko 3 colours se rango, padosi (upar-neeche bhi) alag. Tareeke mod 10⁹ + 7 gino. (Rows ABA ya ABC tarah ki: har ek 6. Har tarah ke baad kitni aa sakti hain?)', sig: 'paint_three_columns(n)', one: true,
    sol: c`def paint_three_columns(n):
    MOD = 10 ** 9 + 7
    aba = abc = 6
    for _ in range(n - 1):
        aba, abc = (3 * aba + 2 * abc) % MOD, (2 * aba + 2 * abc) % MOD
    return (aba + abc) % MOD`, ref: c`def paint_three_columns(n):
    from itertools import product
    rows = [q for q in product(range(3), repeat=3) if q[0] != q[1] != q[2]]
    ways = dict.fromkeys(rows, 1)
    for _ in range(n - 1):
        ways = {q: sum(w for p, w in ways.items() if all(x != y for x, y in zip(p, q))) for q in rows}
    return sum(ways.values()) % (10 ** 9 + 7)`, gen: 'R.randint(1, 40)', ex: ['paint_three_columns(30) == 462032897', 'paint_three_columns(35) == 859142721'] }),
  fn({ en: 'As "paint house", but with k colours (k ≥ 2), in O(n · k): keep the best and the second-best cost of the row before.', hi: '"Paint house" jaisa, par k colours (k ≥ 2), O(n · k) mein: pichhli row ki best aur doosri best cost rakho.', sig: 'paint_many_colours(cost)', one: true,
    sol: c`def paint_many_colours(cost):
    best, second, colour = 0, 0, -1
    for row in cost:
        now = [x + (second if k == colour else best) for k, x in enumerate(row)]
        colour = min(range(len(row)), key=now.__getitem__)
        best = now[colour]
        second = min(x for k, x in enumerate(now) if k != colour)
    return best`, ref: c`def paint_many_colours(cost):
    last = cost[0]
    for row in cost[1:]:
        last = [x + min(y for j, y in enumerate(last) if j != k) for k, x in enumerate(row)]
    return min(last)`, gen: '(lambda n, k: [[R.randint(1, 20) for _ in range(k)] for _ in range(n)])(R.randint(1, 6), R.randint(2, 5))', ex: ['paint_many_colours([[8, 13], [20, 18], [11, 5], [7, 9], [2, 5]]) == 48', 'paint_many_colours([[15, 7, 8], [10, 7, 7]]) == 14'] }),
  fn({ en: 'A = 1 … Z = 26. The digit string may contain `*` = any digit 1 … 9. Count the decodings mod 10⁹ + 7.', hi: 'A = 1 … Z = 26. Digit string mein `*` = koi bhi digit 1 … 9. Decodings mod 10⁹ + 7 gino.', sig: 'decode_with_stars(s)', one: true,
    sol: c`def decode_with_stars(s):
    MOD = 10 ** 9 + 7

    def one(a):
        return 9 if a == "*" else int(a != "0")

    def two(a, b):
        if a == "*" and b == "*":
            return 15                               # 11 … 19 and 21 … 26
        if a == "*":
            return 2 if b <= "6" else 1
        if b == "*":
            return {"1": 9, "2": 6}.get(a, 0)
        return int(10 <= int(a + b) <= 26)

    before, now = 1, one(s[0])
    for a, b in zip(s, s[1:]):
        before, now = now, (one(b) * now + two(a, b) * before) % MOD
    return now`, ref: c`def decode_with_stars(s):
    from itertools import product
    def f(t):
        a, b = 1, int(t[0] != "0")
        for x, y in zip(t, t[1:]):
            a, b = b, b * (y != "0") + a * (10 <= int(x + y) <= 26)
        return b
    k = s.count("*")
    total = 0
    for q in product("123456789", repeat=k):
        it = iter(q)
        total += f("".join(next(it) if ch == "*" else ch for ch in s))
    return total % (10 ** 9 + 7)`, n: 25, gen: 'rand_str(R, R.randint(1, 5), "0123*")', ex: ['decode_with_stars(\'*3**3\') == 1254', 'decode_with_stars(\'**2*1\') == 1830'] }),
  fn({ en: 'Each day eat 1 orange, or n/2 if n is even, or 2n/3 if n is divisible by 3. Return the fewest days, for n up to 2 · 10⁹. (Only the values n // 2 and n // 3 matter: few states with memo.)', hi: 'Har din 1 orange khao, ya n even ho to n/2, ya 3 se divide ho to 2n/3. Kam se kam din return karo, n 2 · 10⁹ tak. (Sirf n // 2 aur n // 3 maayne rakhte hain: memo ke saath kam states.)', sig: 'orange_days(n)', one: true,
    sol: c`from functools import lru_cache

def orange_days(n):
    @lru_cache(None)
    def go(x):
        if x < 2:
            return x
        return 1 + min(x % 2 + go(x // 2), x % 3 + go(x // 3))      # eat single ones until the big step is possible

    return go(n)`, ref: c`def orange_days(n):
    d = [0]
    for x in range(1, n + 1):
        o = [d[x - 1]]
        if x % 2 == 0:
            o.append(d[x // 2])
        if x % 3 == 0:
            o.append(d[x // 3])
        d.append(1 + min(o))
    return d[n]`, gen: 'R.randint(1, 400)', big: '1999999999', ex: ['orange_days(227) == 10', 'orange_days(347) == 11'] }),
  fn({ en: 'Players with `scores[i]` and `ages[i]`. In a team no **younger** player may have a strictly higher score than an older one. Return the largest total score.', hi: 'Players `scores[i]` aur `ages[i]`. Team mein koi **chhoti umar** ka player badi umar wale se zyada score ka na ho. Sabse bada kul score return karo.', sig: 'peaceful_team(scores, ages)',
    sol: c`def peaceful_team(scores, ages):
    players = sorted(zip(ages, scores))
    best = []                                   # best[i]: best team whose last (oldest) player is i
    for i, (_, s) in enumerate(players):
        best.append(s + max((best[j] for j in range(i) if players[j][1] <= s), default=0))
    return max(best)`, ref: c`def peaceful_team(scores, ages):
    n, best = len(scores), 0
    for m in range(1 << n):
        t = [i for i in range(n) if m >> i & 1]
        if not any(ages[i] < ages[j] and scores[i] > scores[j] for i in t for j in t):
            best = max(best, sum(scores[i] for i in t))
    return best`, gen: '(lambda n: (rand_list(R, n, 1, 12), rand_list(R, n, 1, 5)))(R.randint(1, 8))', ex: ['peaceful_team([5, 9, 7, 4, 7, 7, 8], [1, 3, 5, 1, 1, 5, 5]) == 38', 'peaceful_team([4, 4, 5, 6], [4, 3, 2, 2]) == 11'] }),
  prog({ en: '**Red and white flowers.** A rabbit eats red flowers singly, white ones only in groups of exactly k. Read t and k, then t questions `a b`. Print for each in how many ways he can eat between a and b flowers (mod 10⁹ + 7).', hi: '**Laal aur safed phool.** Khargosh laal phool ek-ek khata hai, safed sirf theek k ke groups mein. t aur k, phir t sawaal `a b` padho. Har ek ke liye print karo ki a se b tak phool kitne tareekon se kha sakta hai (mod 10⁹ + 7).',
    sol: c`t, k = map(int, input().split())
questions = [tuple(map(int, input().split())) for _ in range(t)]
MOD, top = 10 ** 9 + 7, max(b for _, b in questions)
ways, total = [1], [0]                      # total[i] = ways[1] + … + ways[i]
for n in range(1, top + 1):
    ways.append((ways[n - 1] + (ways[n - k] if n >= k else 0)) % MOD)
    total.append((total[-1] + ways[n]) % MOD)
for a, b in questions:
    print((total[b] - total[a - 1]) % MOD)`, inputs: ['2 3\n1 4\n3 6'], gen: '(lambda t: f"{t} {R.randint(1, 5)}\\n" + "\\n".join("{} {}".format(*sorted([R.randint(1, 30), R.randint(1, 30)])) for _ in range(t)))(R.randint(1, 4))' }),
);
