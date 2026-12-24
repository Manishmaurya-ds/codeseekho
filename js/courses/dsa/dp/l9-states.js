// DSA › Dynamic programming › 9. States and probabilities. Original lesson for CodeSeekho.
import { c, p, h, tip, warn, ex, quiz, mcq, out, fn, prog, lesson } from '../kit.js';

const PR = (n = 9, hi = 20) => `rand_list(R, R.randint(1, ${n}), 1, ${hi})`;

export default lesson('dp-states', 'States: shares, chance and counting', 'States: shares, chance aur ginti',
  p(`You buy and sell one share. Every day you know the price, and you are always in one of two **states**: you **hold** the share, or you have only **cash**. From one day to the next you can stay in your state, buy (cash → hold, pay the price) or sell (hold → cash, get the price).

\`\`\`
          buy: − price
   ┌──────────────────────┐
   │                      ▼
 CASH ◄────────────────  HOLD
          sell: + price
\`\`\`

Draw the states as circles and the possible steps as arrows. Such a picture is called a **state machine**, and it *is* the DP: for each state one number, "the best I can have if I am in this state today". Rules like "one day pause after a sale", "a fee", "at most k trades" only add a circle or change an arrow.`,
    `Tum ek share khareedte aur bechte ho. Har din price pata hai, aur tum hamesha do **states** mein se ek mein ho: share **hold** kar rahe ho, ya sirf **cash** hai. Ek din se agle din usi state mein raho, khareedo (cash → hold, price do) ya becho (hold → cash, price lo).

\`\`\`
          buy: − price
   ┌──────────────────────┐
   │                      ▼
 CASH ◄────────────────  HOLD
          sell: + price
\`\`\`

States ko circles aur mumkin kadam ko teer banao. Aisi tasveer **state machine** kehlati hai, aur wahi DP *hai*: har state ka ek number, "aaj is state mein hoon to zyada se zyada kitna". "Bechne ke baad ek din pause", "fees", "zyada se zyada k trades" jaise niyam bas ek circle jodte ya teer badalte hain.`),
  ex('Two numbers per day', 'Har din do numbers', c`prices = [7, 1, 5, 3, 6, 4]
cash, hold = 0, float("-inf")                  # before the first day nobody can hold a share
for x in prices:
    cash, hold = max(cash, hold + x), max(hold, cash - x)
    print(f"price {x}: cash {cash:>2}, hold {hold:>3}")
print("any number of trades:", cash)

fee = 2
cash, hold = 0, float("-inf")
for x in prices:
    cash, hold = max(cash, hold + x - fee), max(hold, cash - x)
print("with a fee of 2:", cash)`,
    `- Both new values are computed from the **old** ones; the double assignment takes care of that.
- hold is negative: it contains the money that was paid.
- The answer is \`cash\`: at the end an unsold share is worth nothing to us.`,
    `- Dono nayi values **purani** se nikalti hain; double assignment iska dhyaan rakhta hai.
- hold negative hai: usme diya hua paisa hai.
- Jawab \`cash\`: ant mein bina becha share hamare liye bekaar.`),
  h('Chance: expected values', 'Chance: expected values'),
  p(`With probabilities the cells contain **chances** or **expected values** instead of maxima. Two directions:

- **Forwards**: chance[state] = sum over the earlier states of chance · (probability of the step). Good for "how probable is it to end in …?".
- **Backwards**: expected[state] = cost of the step + sum of probability · expected[next state]. Good for "how long does it take on average?".

Example: how often must you throw a die on average until a 6 comes? E = 1 + (5/6) · E, so E = 6.`,
    `Probabilities ke saath cells mein max ke bajaye **chances** ya **expected values** hoti hain. Do directions:

- **Aage**: chance[state] = pehle ki states par chance · (kadam ki probability) ka jod. "… mein khatam hone ki probability?" ke liye achha.
- **Peeche**: expected[state] = kadam ka kharcha + probability · expected[agli state] ka jod. "Average kitna time?" ke liye achha.

Example: 6 aane tak average kitni baar pasa phenkna padta hai? E = 1 + (5/6) · E, to E = 6.`),
  tip(`**Prefix sums inside DP.** If a cell is the sum of a whole range of the row before, don't add it up each time: keep a running window or prefix sums. That turns O(n · k · width) into O(n · k).`,
    `**DP ke andar prefix sums.** Cell pichhli row ki poori range ka jod ho to har baar mat jodo: running window ya prefix sums rakho. Isse O(n · k · width), O(n · k) ban jaata hai.`),
  quiz(
    mcq('After a sale you must pause for one day. Which states do you need?', 'Bechne ke baad ek din pause. Kaunse states chahiye?', [['hold, just sold, free', 'hold, abhi becha, khaali'], ['hold, cash', 'hold, cash'], ['one state per day', 'har din ek state']], 0, 'From "just sold" you can\'t buy on the next day.', '"Abhi becha" se agle din khareed nahi sakte.'),
    mcq('A coin shows heads with chance 0.25. How many throws on average until the first head?', 'Sikka 0.25 chance se head. Pehle head tak average kitni baar?', ['4', '2', '0.25', '8'], 0, 'E = 1 + 0.75 · E.', 'E = 1 + 0.75 · E.'),
    out('cash, hold = 0, -10**9\nfor x in [3, 8, 2, 9]:\n    cash, hold = max(cash, hold + x), max(hold, cash - x)\nprint(cash)', '12', 'Buy 3, sell 8, buy 2, sell 9: 5 + 7.', '3 par lo, 8 par becho, 2 par lo, 9 par becho: 5 + 7.'),
  ),

  h('Practice: shares', 'Practice: shares'),
  fn({ en: 'Any number of trades, but after a sale you can\'t buy on the next day. Return the largest profit.', hi: 'Kitne bhi trades, par bechne ke agle din khareed nahi sakte. Sabse bada profit return karo.', sig: 'profit_with_pause(prices)', one: true,
    sol: c`def profit_with_pause(prices):
    free, hold, sold = 0, float("-inf"), float("-inf")
    for x in prices:
        free, hold, sold = max(free, sold), max(hold, free - x), hold + x
    return max(free, sold)`, ref: c`def profit_with_pause(prices):
    n = len(prices)
    def go(i):
        if i >= n:
            return 0
        return max([go(i + 1)] + [prices[j] - prices[i] + go(j + 2) for j in range(i + 1, n)])
    return go(0)`, gen: PR(), ex: ['profit_with_pause([11, 12, 12, 20, 18, 10, 14, 20, 15]) == 19', 'profit_with_pause([5, 1, 4, 16, 12, 8, 13]) == 20'] }),
  fn({ en: 'Any number of trades; each complete trade costs `fee`. Return the largest profit.', hi: 'Kitne bhi trades; har poora trade `fee` leta hai. Sabse bada profit return karo.', sig: 'profit_with_fee(prices, fee)',
    sol: c`def profit_with_fee(prices, fee):
    cash, hold = 0, float("-inf")
    for x in prices:
        cash, hold = max(cash, hold + x - fee), max(hold, cash - x)
    return cash`, ref: c`def profit_with_fee(prices, fee):
    n = len(prices)
    def go(i):
        if i >= n:
            return 0
        return max([go(i + 1)] + [prices[j] - prices[i] - fee + go(j + 1) for j in range(i + 1, n)])
    return go(0)`, gen: `(${PR()}, R.randint(0, 6))`, ex: ['profit_with_fee([9, 12, 20, 17, 12, 8, 13, 15, 12], 2) == 14', 'profit_with_fee([6, 14, 9, 15, 14, 13], 5) == 4'] }),
  fn({ en: 'At most k trades (one share at a time). Return the largest profit. If k ≥ n/2 there is no limit at all.', hi: 'Zyada se zyada k trades (ek samay ek share). Sabse bada profit return karo. k ≥ n/2 ho to koi limit hi nahi.', sig: 'profit_with_limit(k, prices)',
    sol: c`def profit_with_limit(k, prices):
    k = min(k, len(prices) // 2)
    cash, hold = [0] * (k + 1), [float("-inf")] * (k + 1)       # index: trades that have been begun
    for x in prices:
        for t in range(k, 0, -1):
            cash[t] = max(cash[t], hold[t] + x)
            hold[t] = max(hold[t], cash[t - 1] - x)
    return max(cash)`, ref: c`def profit_with_limit(k, prices):
    n = len(prices)
    def go(i, left):
        if i >= n or left == 0:
            return 0
        return max([go(i + 1, left)] + [prices[j] - prices[i] + go(j + 1, left - 1) for j in range(i + 1, n)])
    return go(0, k)`, gen: `(R.randint(0, 5), ${PR(8)})`, ex: ['profit_with_limit(4, [13, 14, 14, 3, 11, 10, 11, 13]) == 12', 'profit_with_limit(2, [14, 2, 11, 5, 12, 9]) == 16'] }),
  fn({ en: '**Which days?** Any number of trades. Return a list of pairs `(buy day, sell day)` (days from 0, in order, a sale may be on the day of the next purchase) with the largest total profit and as **few** trades as possible. Any such list is accepted.', hi: '**Kaunse din?** Kitne bhi trades. Pairs `(buy din, sell din)` ki list (din 0 se, kram mein; sell usi din ho sakta hai jis din agla buy) return karo, sabse bade kul profit aur **kam se kam** trades ke saath. Koi bhi aisi list chalegi.', sig: 'trade_days(prices)', one: true, mode: 'lambda g, w, a: isinstance(g, list) and len(g) == len(w) and all(0 <= x < y < len(a[0]) for x, y in g) and all(p[1] <= q[0] for p, q in zip(g, g[1:])) and sum(a[0][y] - a[0][x] for x, y in g) == sum(a[0][y] - a[0][x] for x, y in w)',
    sol: c`def trade_days(prices):
    out, i, n = [], 0, len(prices)
    while i < n - 1:
        while i < n - 1 and prices[i + 1] <= prices[i]:       # down to the valley
            i += 1
        buy = i
        while i < n - 1 and prices[i + 1] >= prices[i]:       # up to the peak
            i += 1
        if prices[i] > prices[buy]:
            out.append((buy, i))
    return out`, gen: PR(10, 9), ex: ['trade_days([7, 1, 5, 3, 6, 4]) == [(1, 2), (3, 4)]', 'trade_days([3, 2, 1]) == []'] }),

  h('Practice: chance', 'Practice: chance'),
  fn({ en: 'Coin i shows heads with chance `p[i]`. Return the chance of exactly `target` heads when each is thrown once.', hi: 'Sikka i `p[i]` chance se head dikhata hai. Har ek ek baar phenkne par theek `target` heads ki chance return karo.', sig: 'heads_chance(p, target)', mode: 'float',
    sol: c`def heads_chance(p, target):
    chance = [1.0] + [0.0] * target
    for q in p:
        for k in range(target, 0, -1):
            chance[k] = chance[k] * (1 - q) + chance[k - 1] * q
        chance[0] *= 1 - q
    return chance[target]`, ref: c`def heads_chance(p, target):
    from itertools import product
    t = 0.0
    for q in product((0, 1), repeat=len(p)):
        if sum(q) == target:
            x = 1.0
            for a, b in zip(p, q):
                x *= a if b else 1 - a
            t += x
    return t`, gen: '(lambda n: ([R.randint(0, 10) / 10 for _ in range(n)], R.randint(0, n)))(R.randint(1, 8))', cases: '[([0.5, 0.0, 0.6, 0.6, 0.9, 0.8, 1.0, 0.6], 0), ([0.0, 0.5, 0.0, 0.3], 1)]' }),
  fn({ en: 'Start with 0 points; as long as you have fewer than k, draw a number 1 … m (equally likely) and add it. Return the chance to end with at most n points. Use a sliding window.', hi: '0 points se shuru; jab tak k se kam hon, 1 … m mein se number (barabar chance) lekar jodo. Zyada se zyada n points par rukne ki chance return karo. Sliding window lo.', sig: 'stop_chance(n, k, m)', mode: 'float',
    sol: c`def stop_chance(n, k, m):
    if k == 0 or n >= k + m - 1:
        return 1.0
    chance, window, result = [1.0] + [0.0] * n, 1.0, 0.0       # window: chance of all totals from which we draw
    for x in range(1, n + 1):
        chance[x] = window / m
        if x < k:
            window += chance[x]
        else:
            result += chance[x]
        if x >= m and x - m < k:
            window -= chance[x - m]
    return result`, ref: c`def stop_chance(n, k, m):
    from functools import lru_cache
    @lru_cache(None)
    def go(x):
        if x >= k:
            return float(x <= n)
        return sum(go(x + d) for d in range(1, m + 1)) / m
    return go(0)`, gen: '(lambda k: (R.randint(k, k + 12), k, R.randint(1, 12)))(R.randint(0, 20))', cases: '[(19, 19, 12), (20, 13, 9)]' }),
  fn({ en: 'Two pots A and B with n ml each. Each step serves (100, 0), (75, 25), (50, 50) or (25, 75) ml of (A, B), equally likely (if less is left, all of it). Return P(A empty first) + ½ · P(both empty at once). Count in units of 25 ml; for large n the answer is 1 up to 10⁻⁵.', hi: 'Do bartan A aur B, dono n ml. Har step (A, B) mein se (100, 0), (75, 25), (50, 50) ya (25, 75) ml, barabar chance (kam bacha ho to sab). P(A pehle khaali) + ½ · P(dono ek saath khaali) return karo. 25 ml ki units mein gino; bade n par jawab 10⁻⁵ tak 1.', sig: 'soup_chance(n)', one: true, mode: 'float',
    sol: c`from functools import lru_cache

@lru_cache(None)
def serve(a, b):
    if a <= 0 and b <= 0:
        return 0.5
    if a <= 0:
        return 1.0
    if b <= 0:
        return 0.0
    return (serve(a - 4, b) + serve(a - 3, b - 1) + serve(a - 2, b - 2) + serve(a - 1, b - 3)) / 4

def soup_chance(n):
    return 1.0 if n > 4800 else serve(-(-n // 25), -(-n // 25))`, ref: c`def soup_chance(n):
    if n > 4800:
        return 1.0
    m = -(-n // 25)
    here, r = {(m, m): 1.0}, 0.0
    while here:
        new = {}
        for (a, b), q in here.items():
            for x, y in ((4, 0), (3, 1), (2, 2), (1, 3)):
                p, s = a - x, b - y
                if p <= 0 and s <= 0:
                    r += q / 8
                elif p <= 0:
                    r += q / 4
                elif s > 0:
                    new[p, s] = new.get((p, s), 0) + q / 4
        here = new
    return r`, gen: 'R.choice([R.randint(0, 600), R.randint(0, 3000)])', cases: '[1447, 2908]' }),
  fn({ en: '**Draw until complete.** A box holds c1 plates with 1, c2 with 2 and c3 with 3 sweets, n plates altogether (the others are empty). Each step picks one of the n plates at random; if there is a sweet on it, one is eaten. Return the expected number of steps until all are empty.', hi: '**Sab khatam hone tak.** N plates mein c1 par 1, c2 par 2 aur c3 par 3 mithaiyan (baaki khaali). Har step n plates mein se ek random; us par mithai ho to ek khao. Sab khaali hone tak steps ki expected ginti return karo.', sig: 'eating_steps(n, c1, c2, c3)', mode: 'float',
    sol: c`from functools import lru_cache

def eating_steps(n, c1, c2, c3):
    @lru_cache(None)
    def go(a, b, d):                               # plates with 1, 2, 3 sweets
        full = a + b + d
        if full == 0:
            return 0.0
        steps = n / full                           # average number of picks until a plate with sweets is hit
        if a:
            steps += a / full * go(a - 1, b, d)
        if b:
            steps += b / full * go(a + 1, b - 1, d)
        if d:
            steps += d / full * go(a, b + 1, d - 1)
        return steps

    return go(c1, c2, c3)`, ref: c`def eating_steps(n, c1, c2, c3):
    d = {}
    for z in range(c3 + 1):
        for y in range(c2 + c3 - z + 1):
            for x in range(c1 + c2 + c3 - z - y + 1):
                f = x + y + z
                if f:
                    s = n
                    if x:
                        s += x * d[x - 1, y, z]
                    if y:
                        s += y * d[x + 1, y - 1, z]
                    if z:
                        s += z * d[x, y + 1, z - 1]
                    d[x, y, z] = s / f
                else:
                    d[x, y, z] = 0.0
    return d[c1, c2, c3]`, gen: '(lambda a, b, d: (a + b + d + R.randint(0, 4) or 1, a, b, d))(R.randint(0, 4), R.randint(0, 4), R.randint(0, 4))', ex: ['eating_steps(3, 3, 0, 0) == 5.5'] }),

  h('Practice: counting with states', 'Practice: states se ginna'),
  fn({ en: 'Strings of n letters A (absent), L (late), P (present). Good: fewer than 2 A in total, never 3 L in a row. Count the good ones mod 10⁹ + 7. State: (number of A, L at the end).', hi: 'n letters ki strings: A (absent), L (late), P (present). Achhi: kul 2 se kam A, kabhi lagatar 3 L nahi. Achhi wali mod 10⁹ + 7 gino. State: (A ki ginti, ant ke L).', sig: 'good_records(n)', one: true,
    sol: c`def good_records(n):
    MOD, ways = 10 ** 9 + 7, {(0, 0): 1}
    for _ in range(n):
        new = {}
        for (a, l), w in ways.items():
            steps = [(a, 0)]                       # P
            if a == 0:
                steps.append((1, 0))               # A
            if l < 2:
                steps.append((a, l + 1))           # L
            for s in steps:
                new[s] = (new.get(s, 0) + w) % MOD
        ways = new
    return sum(ways.values()) % MOD`, ref: c`def good_records(n):
    from itertools import product
    if n > 8:
        d = [[1, 0, 0], [0, 0, 0]]
        for _ in range(n):
            d = [[sum(d[0]), d[0][0], d[0][1]], [sum(d[0]) + sum(d[1]), d[1][0], d[1][1]]]
        return (sum(d[0]) + sum(d[1])) % (10 ** 9 + 7)
    return sum(q.count("A") < 2 and "LLL" not in "".join(q) for q in product("ALP", repeat=n))`, gen: 'R.choice([R.randint(1, 8), R.randint(9, 60)])', n: 15, ex: ['good_records(27) == 278757449', 'good_records(34) == 752802304'] }),
  fn({ en: 'Strings of n vowels: after a only e; after e only a, i; after i anything but i; after o only i, u; after u only a. Count them mod 10⁹ + 7.', hi: 'n vowels ki strings: a ke baad sirf e; e ke baad a, i; i ke baad i chhodkar sab; o ke baad i, u; u ke baad sirf a. Mod 10⁹ + 7 gino.', sig: 'vowel_chains(n)', one: true,
    sol: c`def vowel_chains(n):
    MOD = 10 ** 9 + 7
    a = e = i = o = u = 1                      # strings that END with this letter
    for _ in range(n - 1):
        a, e, i, o, u = (e + i + u) % MOD, (a + i) % MOD, (e + o) % MOD, i, (i + o) % MOD
    return (a + e + i + o + u) % MOD`, ref: c`def vowel_chains(n):
    nxt = {"a": "e", "e": "ai", "i": "aeou", "o": "iu", "u": "a"}
    w = dict.fromkeys(nxt, 1)
    for _ in range(n - 1):
        w = {x: sum(w[y] for y in nxt[x]) for x in nxt}
    return sum(w.values()) % (10 ** 9 + 7)`, gen: 'R.randint(1, 60)', ex: ['vowel_chains(34) == 222442581', 'vowel_chains(28) == 207668499'] }),
  fn({ en: 'A pointer at place 0 of a list of length n; in each step it goes left, right or stays (never outside). Count the ways to be at 0 after `steps` steps, mod 10⁹ + 7. n may be huge.', hi: 'n length ki list ki jagah 0 par pointer; har step baayen, daayen ya wahin (kabhi bahar nahi). `steps` ke baad 0 par hone ke tareeke mod 10⁹ + 7 gino. n bahut bada ho sakta hai.', sig: 'stay_ways(steps, n)',
    sol: c`def stay_ways(steps, n):
    size = min(n, steps // 2 + 1)                 # farther out there is no way back
    ways = [1] + [0] * (size + 1)
    for _ in range(steps):
        ways = [(ways[i] + ways[i + 1] + (ways[i - 1] if i else 0)) % (10 ** 9 + 7) for i in range(size)] + [0, 0]
    return ways[0]`, ref: c`def stay_ways(steps, n):
    d = {0: 1}
    for _ in range(steps):
        e = {}
        for x, w in d.items():
            for y in (x - 1, x, x + 1):
                if 0 <= y < n:
                    e[y] = e.get(y, 0) + w
        d = e
    return d.get(0, 0) % (10 ** 9 + 7)`, gen: '(R.randint(1, 25), R.choice([R.randint(1, 6), 10 ** 6]))', ex: ['stay_ways(23, 1000000) == 129760408', 'stay_ways(24, 1000000) == 192727776'] }),
  fn({ en: 'A die never shows the number i more than `limit[i − 1]` times in a row. Count the sequences of n rolls mod 10⁹ + 7.', hi: 'Pasa number i lagatar `limit[i − 1]` se zyada baar nahi dikhata. n rolls ki sequences mod 10⁹ + 7 gino.', sig: 'roll_sequences(n, limit)',
    sol: c`def roll_sequences(n, limit):
    MOD = 10 ** 9 + 7
    ways = [[1] + [0] * (k - 1) for k in limit]        # ways[i][r]: ends with r + 1 times the number i
    for _ in range(n - 1):
        sums = [sum(w) for w in ways]
        total = sum(sums)
        ways = [[(total - sums[i]) % MOD] + [x % MOD for x in ways[i][:-1]] for i in range(6)]
    return sum(map(sum, ways)) % MOD`, ref: c`def roll_sequences(n, limit):
    from itertools import product, groupby
    return sum(all(len(list(g)) <= limit[k] for k, g in groupby(q)) for q in product(range(6), repeat=n)) % (10 ** 9 + 7)`, n: 20, gen: '(R.randint(1, 5), [R.randint(1, 3) for _ in range(6)])', ex: ['roll_sequences(4, [3, 1, 3, 1, 2, 1]) == 1001', 'roll_sequences(4, [3, 3, 3, 2, 1, 3]) == 1185'] }),
  fn({ en: 'Playlist of `goal` songs from n different ones: each at least once, and a song may be repeated only after at least k others. Count the lists mod 10⁹ + 7.', hi: 'n alag gaanon se `goal` gaanon ki playlist: har ek kam se kam ek baar, aur gaana tabhi dobara jab beech mein kam se kam k aur ho chuke hon. Mod 10⁹ + 7 gino.', sig: 'playlists(n, goal, k)',
    sol: c`def playlists(n, goal, k):
    MOD, ways = 10 ** 9 + 7, [1] + [0] * n            # ways[j]: lists so far with j different songs
    for _ in range(goal):
        new = [0] * (n + 1)
        for j in range(1, n + 1):
            new[j] = (ways[j - 1] * (n - j + 1) + ways[j] * max(0, j - k)) % MOD       # a new song / an old one
        ways = new
    return ways[n]`, ref: c`def playlists(n, goal, k):
    from itertools import product
    return sum(len(set(q)) == n and all(q[i] not in q[max(0, i - k):i] for i in range(goal)) for q in product(range(n), repeat=goal)) % (10 ** 9 + 7)`, n: 25, gen: '(lambda n: (n, R.randint(n, 6), R.randint(0, n - 1)))(R.randint(1, 4))', ex: ['playlists(4, 6, 0) == 1560', 'playlists(4, 5, 0) == 240'] }),
  fn({ en: 'Count the permutations of 1 … n with exactly k inversions, mod 10⁹ + 7. The largest number can be put in at n places and creates 0 … n − 1 new inversions. Prefix sums!', hi: '1 … n ke theek k inversions wale permutations mod 10⁹ + 7 gino. Sabse bada number n jagah rakh sakte ho, 0 … n − 1 naye inversions. Prefix sums!', sig: 'orders_with_inversions(n, k)',
    sol: c`def orders_with_inversions(n, k):
    MOD, ways = 10 ** 9 + 7, [1] + [0] * k
    for m in range(2, n + 1):
        new, window = [], 0
        for s in range(k + 1):
            window += ways[s]
            if s >= m:
                window -= ways[s - m]
            new.append(window % MOD)
        ways = new
    return ways[k]`, ref: c`def orders_with_inversions(n, k):
    from itertools import permutations
    return sum(sum(q[i] > q[j] for i in range(n) for j in range(i + 1, n)) == k for q in permutations(range(n)))`, gen: '(R.randint(1, 6), R.randint(0, 10))', ex: ['orders_with_inversions(6, 7) == 101', 'orders_with_inversions(6, 10) == 71'] }),
  fn({ en: 'Count the subsequences of the form 0…0 1…1 2…2 (each kind at least once) in a list of 0, 1, 2, mod 10⁹ + 7.', hi: '0, 1, 2 ki list mein 0…0 1…1 2…2 (har tarah kam se kam ek baar) wali subsequences mod 10⁹ + 7 gino.', sig: 'zero_one_two(nums)', one: true,
    sol: c`def zero_one_two(nums):
    ways = [1, 0, 0, 0]                          # nothing yet, 0…, 0…1…, 0…1…2…
    for x in nums:
        ways[x + 1] = (2 * ways[x + 1] + ways[x]) % (10 ** 9 + 7)       # leave x out, go on, or begin this kind
    return ways[3]`, ref: c`def zero_one_two(nums):
    n, t = len(nums), 0
    for m in range(1 << n):
        s = [nums[i] for i in range(n) if m >> i & 1]
        t += s == sorted(s) and set(s) == {0, 1, 2}
    return t % (10 ** 9 + 7)`, gen: 'rand_list(R, R.randint(1, 10), 0, 2)', ex: ['zero_one_two([1, 0, 1, 0, 1, 0, 1, 2, 2, 2]) == 119', 'zero_one_two([0, 0, 0, 0, 0, 1, 0, 2]) == 31'] }),
  fn({ en: 'Binary string: count the **different** non-empty subsequences without leading zeros ("0" itself is allowed), mod 10⁹ + 7.', hi: 'Binary string: bina aage zero wali **alag** non-empty subsequences ("0" khud chalega) mod 10⁹ + 7 gino.', sig: 'good_binaries(s)', one: true,
    sol: c`def good_binaries(s):
    MOD = 10 ** 9 + 7
    zero = one = 0                               # different good ones that begin with 1 and end with 0 / 1
    for ch in s:
        if ch == "1":
            one = (zero + one + 1) % MOD         # append 1 to everything, or "1" alone
        else:
            zero = (zero + one) % MOD
    return (zero + one + ("0" in s)) % MOD`, ref: c`def good_binaries(s):
    t = {"".join(s[i] for i in range(len(s)) if m >> i & 1) for m in range(1, 1 << len(s))}
    return sum(x == "0" or x[0] == "1" for x in t) % (10 ** 9 + 7)`, gen: 'rand_str(R, R.randint(1, 10), "01")', ex: ['good_binaries(\'1101001100\') == 106', 'good_binaries(\'0000100011\') == 13'] }),
  fn({ en: '`s` consists of D and I. Count the orders of 0 … n (n = len(s)) that fall at every D and rise at every I, mod 10⁹ + 7. Cell: the last number is the j-th smallest of those used so far.', hi: '`s` mein D aur I. 0 … n (n = len(s)) ke wo kram gino jo har D par ghatein aur har I par badhein, mod 10⁹ + 7. Cell: aakhri number ab tak ke numbers mein j-va sabse chhota hai.', sig: 'up_down_orders(s)', one: true,
    sol: c`def up_down_orders(s):
    MOD, ways = 10 ** 9 + 7, [1]
    for ch in s:
        n = len(ways)
        new, window = [0] * (n + 1), 0
        if ch == "I":
            for j in range(1, n + 1):             # the new last one is larger than the old last one
                window += ways[j - 1]
                new[j] = window % MOD
        else:
            for j in range(n - 1, -1, -1):
                window += ways[j]
                new[j] = window % MOD
        ways = new
    return sum(ways) % MOD`, ref: c`def up_down_orders(s):
    from itertools import permutations
    return sum(all((a < b) == (ch == "I") for a, b, ch in zip(q, q[1:], s)) for q in permutations(range(len(s) + 1)))`, gen: 'rand_str(R, R.randint(1, 6), "DI")', ex: ['up_down_orders(\'IDDIID\') == 132', 'up_down_orders(\'DIDDII\') == 111'] }),

  h('Practice: eggs and cars', 'Practice: ande aur cars'),
  fn({ en: 'k equal eggs, a building with n floors. There is a floor f: from above f eggs break, from f or below they don\'t. Return the smallest number of throws with which you can find f **for certain**. Turn the question round: how many floors can be checked with m throws and k eggs? floors(m, k) = floors(m−1, k−1) + floors(m−1, k) + 1.', hi: 'k ek jaise ande, n floors ki building. Koi floor f hai: f se upar se ande toot-te hain, f ya neeche se nahi. **Pakka** f dhoondhne ke liye kam se kam throws return karo. Sawaal palto: m throws aur k andon se kitne floors jaanch sakte hain? floors(m, k) = floors(m−1, k−1) + floors(m−1, k) + 1.', sig: 'egg_throws(k, n)',
    sol: c`def egg_throws(k, n):
    floors, throws = [0] * (k + 1), 0
    while floors[k] < n:
        throws += 1
        for e in range(k, 0, -1):
            floors[e] += floors[e - 1] + 1          # it breaks: below; it holds: above; and this floor
    return throws`, ref: c`def egg_throws(k, n):
    from functools import lru_cache
    @lru_cache(None)
    def f(e, m):
        if m == 0 or e == 1:
            return m
        return 1 + min(max(f(e - 1, x - 1), f(e, m - x)) for x in range(1, m + 1))
    return f(k, n)`, gen: '(R.randint(1, 4), R.randint(1, 40))', ex: ['egg_throws(1, 38) == 38', 'egg_throws(1, 10) == 10'] }),
  fn({ en: 'Car at 0 with speed +1. `A`: position += speed, speed *= 2. `R`: speed = −1 if it was positive, else +1. Return the length of the shortest command list to reach `target`.', hi: 'Car 0 par, speed +1. `A`: position += speed, speed *= 2. `R`: speed positive thi to −1, warna +1. `target` tak pahunchne ki sabse chhoti command list ki length return karo.', sig: 'car_commands(target)', one: true,
    sol: c`def car_commands(target):
    best = [0]
    for t in range(1, target + 1):
        k = t.bit_length()                              # k times A brings us to 2^k - 1 >= t
        if t == (1 << k) - 1:
            best.append(k)
            continue
        result = k + 1 + best[(1 << k) - 1 - t]         # overshoot, turn round
        for back in range(k - 1):                       # stop before, turn, go back a little, turn again
            result = min(result, k - 1 + 1 + back + 1 + best[t - (1 << k - 1) + (1 << back)])
        best.append(result)
    return best[target]`, ref: c`def car_commands(target):
    level, seen, k = {(0, 1)}, {(0, 1)}, 0
    while True:
        if any(p == target for p, _ in level):
            return k
        level = {q for p, s in level for q in ((p + s, 2 * s), (p, -1 if s > 0 else 1)) if abs(q[0]) <= 2 * target + 2} - seen
        seen |= level
        k += 1`, gen: 'R.randint(1, 60)', ex: ['car_commands(21) == 10', 'car_commands(49) == 13'] }),
);
