// DSA › Dynamic programming › 1. DP from zero. Original lesson for CodeSeekho.
import { c, p, h, tip, warn, ex, quiz, mcq, out, fn, prog, lesson } from '../kit.js';

export default lesson('dynamic-programming', 'Dynamic programming from zero', 'Dynamic programming shuru se',
  p(`Write 1 + 1 + 1 + 1 + 1 + 1 + 1 + 1 on a sheet of paper. How much is it? 8. Now write one more "+ 1" at the end. How much now? You say "9" at once. You didn't count again, because you **remembered** the 8.

That is the whole idea of **dynamic programming (DP)**: *solve small problems, write down the results, and use them for the larger ones.* Never compute the same thing twice.

DP has a reputation for being hard. The code is short; what is hard is finding the right question. This lesson gives you a fixed procedure for that, and in the whole section you will use it more than 200 times.`,
    `Kaagaz par 1 + 1 + 1 + 1 + 1 + 1 + 1 + 1 likho. Kitna hua? 8. Ab ant mein ek aur "+ 1" likho. Ab? Tum turant "9" bolte ho. Dobara gina nahi, kyunki 8 **yaad** tha.

**Dynamic programming (DP)** ka poora idea yahi hai: *chhote problems hal karo, results likh lo, aur bade problems mein use karo.* Ek hi cheez kabhi do baar mat nikaalo.

DP mushkil maana jaata hai. Code chhota hota hai; mushkil hai sahi sawaal dhoondhna. Ye lesson uske liye ek pakka tareeka deta hai, aur poore section mein tum use 200 se zyada baar chalaoge.`),
  h('The problem with plain recursion', 'Seedhe recursion ki dikkat'),
  ex('The same questions again and again', 'Wahi sawaal baar-baar', c`from functools import lru_cache

calls = 0
def stairs(n):                         # in how many ways can you climb n stairs with steps of 1 or 2?
    global calls
    calls += 1
    if n <= 1:
        return 1
    return stairs(n - 1) + stairs(n - 2)

print(stairs(25), "with", calls, "calls")

@lru_cache(None)                       # Python writes down every result in a dictionary
def stairs2(n):
    if n <= 1:
        return 1
    return stairs2(n - 1) + stairs2(n - 2)

print(stairs2(25), "with", stairs2.cache_info().misses, "real calculations")

def stairs3(n):                        # from small to large, without recursion
    ways = [1, 1]
    for i in range(2, n + 1):
        ways.append(ways[i - 1] + ways[i - 2])
    return ways[n]

print(stairs3(25), "with a table of", 26, "numbers")`,
    `- The last step was a 1 (then we came from n − 1) or a 2 (from n − 2). So ways(n) = ways(n − 1) + ways(n − 2).
- The plain recursion asks for stairs(3) tens of thousands of times. There are only **26 different questions**!
- **Memoisation** (top-down): recursion + notes. **Tabulation** (bottom-up): fill a table in an order in which everything you need is there already. Both cost O(n) here.`,
    `- Aakhri kadam 1 tha (to n − 1 se aaye) ya 2 (n − 2 se). To ways(n) = ways(n − 1) + ways(n − 2).
- Seedha recursion stairs(3) hazaaron baar poochhta hai. Alag sawaal sirf **26** hain!
- **Memoisation** (top-down): recursion + notes. **Tabulation** (bottom-up): table aise kram mein bharo ki jo chahiye wo pehle se ho. Dono yahan O(n).`),
  h('The procedure: five questions', 'Tareeka: paanch sawaal'),
  p(`1. **What does one cell mean?** Write a full sentence: "best[i] = the largest amount I can get from the first i houses." If you can't say the sentence, don't write code.
2. **What was the last decision?** Look at the end: did I take house i or not? Each possible last decision leads to a **smaller** cell.
3. **The formula** (recurrence): best[i] = max(best[i − 1], best[i − 2] + money[i]).
4. **The beginning** (base cases): best[0] = 0.
5. **Order and answer**: which cells must be ready before? Where is the final result: in the last cell, or the largest of all?

Then count: *number of cells × work per cell* = running time.

When does DP work? Two conditions: the best solution of the whole consists of best solutions of parts (*optimal substructure*), and the same parts come up again and again (*overlapping subproblems*).`,
    `1. **Ek cell ka matlab kya hai?** Poora vaakya likho: "best[i] = pehle i gharon se zyada se zyada kitna mil sakta hai." Vaakya na bol sako to code mat likho.
2. **Aakhri faisla kya tha?** Ant dekho: ghar i liya ya nahi? Har mumkin aakhri faisla **chhote** cell par le jaata hai.
3. **Formula** (recurrence): best[i] = max(best[i − 1], best[i − 2] + money[i]).
4. **Shuruaat** (base cases): best[0] = 0.
5. **Kram aur jawab**: kaunse cells pehle taiyaar hone chahiye? Final result kahan: aakhri cell mein, ya sab mein sabse bada?

Phir gino: *cells ki ginti × har cell ka kaam* = running time.

DP kab chalta hai? Do shartein: poore ka best solution hisson ke best solutions se banta hai (*optimal substructure*), aur wahi hisse baar-baar aate hain (*overlapping subproblems*).`),
  ex('House robber, and which houses', 'House robber, aur kaunse ghar', c`money = [6, 7, 1, 30, 8, 2, 4]              # never rob two neighbouring houses
n = len(money)
best = [0] * (n + 1)                          # best[i]: largest amount from the first i houses
best[1] = money[0]
for i in range(2, n + 1):
    best[i] = max(best[i - 1], best[i - 2] + money[i - 1])     # leave house i / take house i
print("table:", best)

i, taken = n, []                              # walk back: which decision was made?
while i > 0:
    if best[i] == best[i - 1]:
        i -= 1                                # house i was left out
    else:
        taken.append(money[i - 1])
        i -= 2
print("taken:", taken[::-1], "sum", sum(taken))

a = b = 0                                     # only the last two cells are needed
for x in money:
    a, b = b, max(b, a + x)
print("with two variables:", b)`,
    `- **Reconstruction**: the table contains only values. To get the solution itself, walk back from the end and ask at each cell which decision produced it.
- **Saving memory**: if a cell needs only the last one or two cells, keep only these. But then you can't walk back any more.`,
    `- **Reconstruction**: table mein sirf values hain. Solution khud chahiye to ant se peeche chalo aur har cell par poochho kis faisle se bana.
- **Memory bachana**: cell ko sirf pichhle ek-do cells chahiye to bas wahi rakho. Par phir peeche nahi chal sakte.`),
  tip(`How to begin: first write the **recursive** version (it follows directly from question 2), test it on small examples, put \`@lru_cache(None)\` above it: finished, already fast. Only then, if necessary, turn it into a table.`,
    `Kaise shuru karein: pehle **recursive** version likho (sawaal 2 se seedha nikalta hai), chhote examples par test karo, upar \`@lru_cache(None)\` lagao: ho gaya, aur tez bhi. Zaroorat ho tabhi table banao.`),
  warn(`With \`lru_cache\` the arguments must be hashable (no lists), and a depth above about 1000 stops Python's recursion. For n = 10⁵ use a table.`,
    `\`lru_cache\` ke arguments hashable hone chahiye (lists nahi), aur lagbhag 1000 se zyada depth par Python ka recursion ruk jaata hai. n = 10⁵ ke liye table lo.`),

  quiz(
    mcq('`best[i]` = fewest coins for the amount i, coins 1, 5, 6. What is `best[10]`?', '`best[i]` = rakam i ke liye kam se kam sikke, sikke 1, 5, 6. `best[10]` kya hai?', ['2', '5', '3', '4'], 0, '5 + 5. (Greedy would take 6 + 4 · 1.)', '5 + 5. (Greedy 6 + 4 · 1 leta.)'),
    mcq('A table has n · m cells and each cell looks at up to n other cells. Running time?', 'Table mein n · m cells, aur har cell n tak doosre cells dekhta hai. Time?', ['O(n² · m)', 'O(n · m)', 'O(n + m)', 'O(n · m²)'], 0, 'Cells × work per cell.', 'Cells × har cell ka kaam.'),
    mcq('What is the difference between divide & conquer and DP?', 'Divide & conquer aur DP mein kya farak hai?', [['In DP the parts overlap: the same subproblem is needed many times', 'DP mein hisse overlap karte hain: wahi subproblem kai baar chahiye'], ['DP never uses recursion', 'DP kabhi recursion nahi leta'], ['Divide & conquer is always slower', 'Divide & conquer hamesha slow']], 0, 'In merge sort all parts are different, so notes wouldn\'t help.', 'Merge sort mein saare hisse alag hain, notes se fayda nahi.'),
    out('a = b = 1\nfor _ in range(5):\n    a, b = b, a + b\nprint(b)', '13', '1, 1, 2, 3, 5, 8, 13.', '1, 1, 2, 3, 5, 8, 13.'),
  ),

  h('Practice: first tables', 'Practice: pehle tables'),
  fn({ en: 'Stair i costs `cost[i]`; after paying you go 1 or 2 stairs up. Start on stair 0 or 1. Return the smallest cost to get above the last stair.', hi: 'Seedhi i ka kharcha `cost[i]`; dene ke baad 1 ya 2 seedhi upar. Seedhi 0 ya 1 se shuru. Aakhri seedhi ke upar pahunchne ka sabse kam kharcha return karo.', sig: 'stair_cost(cost)', one: true,
    sol: c`def stair_cost(cost):
    a = b = 0                       # cheapest way to stand on stair i - 2 / i - 1 (without paying there)
    for i in range(2, len(cost) + 1):
        a, b = b, min(b + cost[i - 1], a + cost[i - 2])
    return b`, ref: c`def stair_cost(cost):
    def go(i):
        return 0 if i >= len(cost) else cost[i] + min(go(i + 1), go(i + 2))
    return min(go(0), go(1))`, gen: 'rand_list(R, R.randint(2, 10), 0, 20)', ex: ['stair_cost([15, 19, 17, 13, 1, 20, 17, 19, 18, 1]) == 68', 'stair_cost([9, 5, 1, 20, 14, 20, 8]) == 28'] }),
  fn({ en: 'Never take two neighbouring houses. Return `(largest amount, list of the indices)` for one best choice (any).', hi: 'Do padosi ghar kabhi mat lo. Kisi ek best choice ke liye `(sabse badi rakam, indices ki list)` return karo.', sig: 'rob_houses(money)', one: true, mode: 'lambda g, w, a: g[0] == w[0] == sum(a[0][i] for i in g[1]) and len(set(g[1])) == len(g[1]) and all(y - x > 1 for x, y in zip(sorted(g[1]), sorted(g[1])[1:]))',
    sol: c`def rob_houses(money):
    best = [0, money[0]]
    for i in range(1, len(money)):
        best.append(max(best[-1], best[-2] + money[i]))
    i, taken = len(money), []
    while i > 0:
        if best[i] == best[i - 1]:
            i -= 1
        else:
            taken.append(i - 1)
            i -= 2
    return best[-1], taken[::-1]`, ref: c`def rob_houses(money):
    n = len(money)
    m = max((m for m in range(1 << n) if not m & m << 1), key=lambda m: sum(x for i, x in enumerate(money) if m >> i & 1))
    t = [i for i in range(n) if m >> i & 1]
    return sum(money[i] for i in t), t`, gen: 'rand_list(R, R.randint(1, 10), 0, 20)', cases: '[[8, 2, 12, 19, 17, 5, 19, 5], [4, 20, 14, 9]]' }),
  fn({ en: 'The houses stand in a **circle**: the first and the last are neighbours. Return the largest amount.', hi: 'Ghar **circle** mein hain: pehla aur aakhri padosi. Sabse badi rakam return karo.', sig: 'rob_circle(money)', one: true,
    sol: c`def rob_circle(money):
    def line(a):
        x = y = 0
        for m in a:
            x, y = y, max(y, x + m)
        return y

    if len(money) == 1:
        return money[0]
    return max(line(money[1:]), line(money[:-1]))        # at least one of the two ends is not taken`, ref: c`def rob_circle(money):
    n = len(money)
    if n == 1:
        return money[0]
    return max(sum(x for i, x in enumerate(money) if m >> i & 1) for m in range(1 << n) if not m & m << 1 and not (m & 1 and m >> n - 1))`, gen: 'rand_list(R, R.randint(1, 10), 0, 20)', ex: ['rob_circle([19, 4, 12, 14, 15, 13, 15, 8, 12, 17]) == 73', 'rob_circle([12, 4, 0, 6, 13, 15, 5]) == 33'] }),
  fn({ en: 'Take a number x: you earn x points, but all x − 1 and x + 1 vanish (other x stay). Return the most points.', hi: 'Number x lo: x points milte hain, par saare x − 1 aur x + 1 gayab (baaki x rehte hain). Sabse zyada points return karo.', sig: 'earn_points(nums)', one: true,
    sol: c`def earn_points(nums):
    points = [0] * (max(nums) + 1)
    for x in nums:
        points[x] += x
    a = b = 0
    for x in points:                 # exactly the robber problem on the values
        a, b = b, max(b, a + x)
    return b`, ref: c`def earn_points(nums):
    from collections import Counter
    c = Counter(nums)
    ks = list(c)
    best = 0
    for m in range(1 << len(ks)):
        s = {k for i, k in enumerate(ks) if m >> i & 1}
        if not any(k + 1 in s for k in s):
            best = max(best, sum(k * c[k] for k in s))
    return best`, gen: 'rand_list(R, R.randint(1, 12), 1, 8)', ex: ['earn_points([4, 3, 6, 8, 1, 7, 7, 2, 5, 4, 1, 5]) == 29', 'earn_points([1, 6, 7, 6, 6, 8, 6, 6]) == 39'] }),
  fn({ en: '**Frog.** Stones with the heights `h`; the frog jumps from stone i to one of the next **k** stones and pays |difference of heights|. Return the smallest cost from the first to the last stone.', hi: '**Mendhak.** Heights `h` wale patthar; mendhak patthar i se agle **k** mein se kisi par koodta hai aur |heights ka antar| deta hai. Pehle se aakhri patthar tak sabse kam kharcha return karo.', sig: 'frog_cost(h, k)',
    sol: c`def frog_cost(h, k):
    best = [0]
    for i in range(1, len(h)):
        best.append(min(best[j] + abs(h[i] - h[j]) for j in range(max(0, i - k), i)))
    return best[-1]`, ref: c`def frog_cost(h, k):
    def go(i):
        if i == len(h) - 1:
            return 0
        return min(abs(h[i] - h[j]) + go(j) for j in range(i + 1, min(len(h), i + k + 1)))
    return go(0)`, gen: '(rand_list(R, R.randint(1, 10), 1, 30), R.randint(1, 4))', ex: ['frog_cost([10, 30, 40, 20], 2) == 30', 'frog_cost([10, 30, 40, 50, 20], 3) == 30'] }),
  fn({ en: '**Holidays.** On day i you can swim (`days[i][0]` points), collect insects (`days[i][1]`) or study (`days[i][2]`), but never the same on two days in a row. Return the most points.', hi: '**Chhuttiyan.** Din i ko tairna (`days[i][0]` points), keede pakadna (`days[i][1]`) ya padhna (`days[i][2]`), par lagatar do din same nahi. Sabse zyada points return karo.', sig: 'holiday_points(days)', one: true,
    sol: c`def holiday_points(days):
    a = b = d = 0                                  # best result if today's activity is 0 / 1 / 2
    for x, y, z in days:
        a, b, d = x + max(b, d), y + max(a, d), z + max(a, b)
    return max(a, b, d)`, ref: c`def holiday_points(days):
    from itertools import product
    return max(sum(d[k] for d, k in zip(days, q)) for q in product(range(3), repeat=len(days)) if all(x != y for x, y in zip(q, q[1:])))`, gen: '[[R.randint(1, 20) for _ in range(3)] for _ in range(R.randint(1, 7))]', ex: ['holiday_points([[10, 40, 70], [20, 50, 80], [30, 60, 90]]) == 210'] }),
  fn({ en: '**Down to one.** From x you may go to x − 1, to x / 2 (if even), to x / 3 (if divisible). Return a shortest list from n to 1 (any shortest).', hi: '**Ek tak.** x se x − 1, x / 2 (even ho to), x / 3 (divide ho to) par ja sakte ho. n se 1 tak ki sabse chhoti list return karo (koi bhi sabse chhoti).', sig: 'way_to_one(n)', one: true, mode: 'lambda g, w, a: isinstance(g, list) and len(g) == len(w) and g[0] == a[0] and g[-1] == 1 and all(y == x - 1 or 2 * y == x or 3 * y == x for x, y in zip(g, g[1:]))',
    sol: c`def way_to_one(n):
    steps, last = [0, 0], [0, 0]                       # last[x]: where to go from x
    for x in range(2, n + 1):
        options = [x - 1] + [x // d for d in (2, 3) if x % d == 0]
        y = min(options, key=steps.__getitem__)
        steps.append(steps[y] + 1)
        last.append(y)
    way = [n]
    while way[-1] != 1:
        way.append(last[way[-1]])
    return way`, gen: 'R.randint(1, 200)', ex: ['len(way_to_one(10)) == 4'] }),

  h('Practice: coins and pieces', 'Practice: sikke aur tukde'),
  fn({ en: 'Return the fewest coins (any number of each kind) for `amount`, or -1.', hi: '`amount` ke liye kam se kam sikke (har tarah kitne bhi) ya -1 return karo.', sig: 'fewest_coins(coins, amount)',
    sol: c`def fewest_coins(coins, amount):
    INF = float("inf")
    best = [0] + [INF] * amount
    for a in range(1, amount + 1):
        for x in coins:                              # x = the last coin
            if x <= a and best[a - x] + 1 < best[a]:
                best[a] = best[a - x] + 1
    return best[amount] if best[amount] < INF else -1`, ref: c`def fewest_coins(coins, amount):
    level, k = {0}, 0
    while level:
        if amount in level:
            return k
        level = {a + x for a in level for x in coins if a + x <= amount}
        k += 1
    return -1`, gen: '(R.sample(range(1, 12), R.randint(1, 3)), R.randint(0, 40))', ex: ['fewest_coins([11, 1, 8], 27) == 3', 'fewest_coins([2, 10, 8], 17) == -1'] }),
  fn({ en: 'Now return the coins themselves as a list (any best solution), `None` if impossible. Store for each amount the last coin.', hi: 'Ab sikke khud list mein return karo (koi bhi best solution), asambhav ho to `None`. Har rakam ka aakhri sikka yaad rakho.', sig: 'coin_list(coins, amount)', mode: 'lambda g, w, a: g is None if w is None else isinstance(g, list) and sum(g) == a[1] and len(g) == len(w) and all(x in a[0] for x in g)',
    sol: c`def coin_list(coins, amount):
    best, last = [0] + [None] * amount, [0] * (amount + 1)
    for a in range(1, amount + 1):
        for x in coins:
            if x <= a and best[a - x] is not None and (best[a] is None or best[a - x] + 1 < best[a]):
                best[a], last[a] = best[a - x] + 1, x
    if best[amount] is None:
        return None
    out = []
    while amount:
        out.append(last[amount])
        amount -= last[amount]
    return out`, gen: '(R.sample(range(1, 12), R.randint(1, 3)), R.randint(0, 40))', ex: ['sorted(coin_list([1, 3, 4], 6)) == [3, 3]', 'coin_list([5], 3) == None'] }),
  fn({ en: 'Return the smallest number of square numbers whose sum is n.', hi: 'Kam se kam kitne square numbers ka jod n hai, return karo.', sig: 'fewest_square_numbers(n)', one: true,
    sol: c`def fewest_square_numbers(n):
    best = [0]
    for a in range(1, n + 1):
        best.append(1 + min(best[a - k * k] for k in range(1, int(a ** 0.5) + 1)))
    return best[n]`, ref: c`def fewest_square_numbers(n):
    level, k = {n}, 0
    while 0 not in level:
        level = {a - i * i for a in level for i in range(1, int(a ** 0.5) + 1)}
        k += 1
    return k`, gen: 'R.randint(1, 150)', ex: ['fewest_square_numbers(103) == 4', 'fewest_square_numbers(101) == 2'] }),
  fn({ en: 'Count the **ordered** lists of numbers from `nums` (repetition allowed) with the sum `target`: 1 + 2 and 2 + 1 are different.', hi: '`nums` ke numbers (dobara chalega) ki **kram wali** lists gino jinka jod `target` ho: 1 + 2 aur 2 + 1 alag.', sig: 'ordered_sums(nums, target)',
    sol: c`def ordered_sums(nums, target):
    ways = [1] + [0] * target
    for a in range(1, target + 1):            # outer loop over the AMOUNT: the last number may be any
        ways[a] = sum(ways[a - x] for x in nums if x <= a)
    return ways[target]`, ref: c`def ordered_sums(nums, target):
    return 1 if target == 0 else sum(ordered_sums(nums, target - x) for x in nums if x <= target)`, gen: '(R.sample(range(1, 8), R.randint(1, 3)), R.randint(0, 11))', ex: ['ordered_sums([1, 6, 2], 10) == 109', 'ordered_sums([3, 7, 1], 10) == 34'] }),
  fn({ en: '**Cutting a rod.** A piece of length i sells for `price[i - 1]`. Cut a rod of length n = len(price) for the largest income. Return `(income, sorted list of the pieces)`; any best list is accepted.', hi: '**Rod kaatna.** i lambai ka tukda `price[i - 1]` mein bikta hai. n = len(price) lambi rod ko sabse badi kamai ke liye kaato. `(kamai, tukdon ki sorted list)` return karo; koi bhi best list chalegi.', sig: 'cut_rod(price)', one: true, mode: 'lambda g, w, a: g[0] == w[0] == sum(a[0][i - 1] for i in g[1]) and sum(g[1]) == len(a[0])',
    sol: c`def cut_rod(price):
    n = len(price)
    best, first = [0], [0]
    for length in range(1, n + 1):
        i = max(range(1, length + 1), key=lambda i: price[i - 1] + best[length - i])
        best.append(price[i - 1] + best[length - i])
        first.append(i)
    pieces, left = [], n
    while left:
        pieces.append(first[left])
        left -= first[left]
    return best[n], sorted(pieces)`, ref: c`def cut_rod(price):
    n = len(price)
    def go(left, m):
        if left == 0:
            yield []
        for i in range(m, left + 1):
            for r in go(left - i, i):
                yield [i] + r
    q = max(go(n, 1), key=lambda q: sum(price[i - 1] for i in q))
    return sum(price[i - 1] for i in q), q`, gen: 'rand_list(R, R.randint(1, 9), 1, 20)', ex: ['cut_rod([1, 5, 8, 9]) == (10, [2, 2])'] }),
  fn({ en: 'Append `zero` zeros or `one` ones again and again. Count the strings with a length between `low` and `high`, mod 10⁹ + 7.', hi: 'Baar-baar `zero` zeros ya `one` ones jodo. `low` aur `high` ke beech length wali strings gino, mod 10⁹ + 7.', sig: 'built_strings(low, high, zero, one)',
    sol: c`def built_strings(low, high, zero, one):
    MOD = 10 ** 9 + 7
    ways = [1] + [0] * high
    for n in range(1, high + 1):
        if n >= zero:
            ways[n] += ways[n - zero]
        if n >= one:
            ways[n] += ways[n - one]
        ways[n] %= MOD
    return sum(ways[low:]) % MOD`, ref: c`def built_strings(low, high, zero, one):
    level, total = [""], 0
    seen = {""}
    while level:
        total += sum(low <= len(s) for s in level)
        level = [t for s in level for t in (s + "0" * zero, s + "1" * one) if len(t) <= high]
    return total % (10 ** 9 + 7)`, gen: '(lambda a, b: (min(a, b), max(a, b), R.randint(1, 4), R.randint(1, 4)))(R.randint(1, 9), R.randint(1, 9))', ex: ['built_strings(6, 9, 1, 2) == 123', 'built_strings(8, 8, 1, 1) == 256'] }),
  fn({ en: 'Count the ways to tile a 2 × n board with dominoes and L-shaped tiles of three cells, mod 10⁹ + 7. State: how far the board is full, and whether one extra cell sticks out.', hi: '2 × n board ko dominoes aur teen cells wali L-tiles se dhakne ke tareeke gino, mod 10⁹ + 7. State: board kahan tak bhara, aur ek cell bahar nikla hai ya nahi.', sig: 'tilings_with_l(n)', one: true,
    sol: c`def tilings_with_l(n):
    MOD = 10 ** 9 + 7
    full, before, half = 1, 0, 0           # full: k columns; before: k - 1 columns; half: k columns + 1 cell (upper or lower)
    for _ in range(n):
        full, before, half = (full + before + 2 * half) % MOD, full, (before + half) % MOD
    return full`, ref: c`def tilings_with_l(n):
    from functools import lru_cache
    @lru_cache(None)
    def go(a, b):
        if a == b == n:
            return 1
        if a > n or b > n:
            return 0
        if a == b:
            return go(a + 1, b + 1) + go(a + 2, b + 2) + go(a + 2, b + 1) + go(a + 1, b + 2)
        a, b = min(a, b), max(a, b)
        return go(a + 2, b) + go(a + 2, b + 1) if b - a == 1 else 0
    return go(0, 0) % (10 ** 9 + 7)`, gen: 'R.randint(1, 30)', ex: ['tilings_with_l(30) == 312342182', 'tilings_with_l(27) == 867954037'] }),

  h('Practice: decisions along a line', 'Practice: line par faisle'),
  fn({ en: 'You travel on the days `days` (growing). Passes for 1, 7 and 30 days cost `costs[0..2]`. Return the smallest total cost.', hi: 'Tum `days` (badhte) dinon ko safar karte ho. 1, 7 aur 30 din ke passes `costs[0..2]` ke hain. Sabse kam kul kharcha return karo.', sig: 'pass_cost(days, costs)',
    sol: c`def pass_cost(days, costs):
    n = len(days)
    best = [0] * (n + 1)                          # best[i]: cost for the travel days from i on
    for i in range(n - 1, -1, -1):
        options = []
        for length, price in zip((1, 7, 30), costs):
            j = i
            while j < n and days[j] < days[i] + length:
                j += 1
            options.append(price + best[j])
        best[i] = min(options)
    return best[0]`, ref: c`def pass_cost(days, costs):
    from functools import lru_cache
    s = set(days)
    @lru_cache(None)
    def go(d):
        if d > max(days):
            return 0
        if d not in s:
            return go(d + 1)
        return min(costs[0] + go(d + 1), costs[1] + go(d + 7), costs[2] + go(d + 30))
    return go(1)`, gen: '(sorted(R.sample(range(1, 60), R.randint(1, 12))), [R.randint(1, 5), R.randint(3, 15), R.randint(8, 30)])', ex: ['pass_cost([14, 22, 25, 33, 45, 49, 51, 57], [3, 4, 13]) == 17', 'pass_cost([13, 45, 55], [4, 5, 19]) == 12'] }),
  fn({ en: '`q[i] = [points, pause]`: if you solve question i you must skip the next `pause` questions. Return the most points. (Go from the end.)', hi: '`q[i] = [points, pause]`: sawaal i hal karo to agle `pause` sawaal chhodne honge. Sabse zyada points return karo. (Ant se chalo.)', sig: 'exam_points(q)', one: true,
    sol: c`def exam_points(q):
    n = len(q)
    best = [0] * (n + 1)
    for i in range(n - 1, -1, -1):
        points, pause = q[i]
        best[i] = max(best[i + 1], points + best[min(n, i + pause + 1)])
    return best[0]`, ref: c`def exam_points(q):
    def go(i):
        return 0 if i >= len(q) else max(go(i + 1), q[i][0] + go(i + q[i][1] + 1))
    return go(0)`, gen: '[[R.randint(1, 9), R.randint(0, 4)] for _ in range(R.randint(1, 10))]', ex: ['exam_points([[1, 1], [2, 2], [3, 1], [1, 1], [2, 2], [3, 0]]) == 7', 'exam_points([[7, 0], [3, 3], [8, 2]]) == 15'] }),
  fn({ en: 'House i costs `cost[i][k]` in colour k (0, 1, 2); neighbours must differ. Return `(smallest cost, list of the colours)`; any best list is accepted.', hi: 'Ghar i colour k (0, 1, 2) mein `cost[i][k]` ka; padosi alag hon. `(sabse kam kharcha, colours ki list)` return karo; koi bhi best list chalegi.', sig: 'paint_houses(cost)', one: true, mode: 'lambda g, w, a: g[0] == w[0] == sum(r[k] for r, k in zip(a[0], g[1])) and len(g[1]) == len(a[0]) and all(x != y for x, y in zip(g[1], g[1][1:]))',
    sol: c`def paint_houses(cost):
    best = [cost[0][:]]
    for row in cost[1:]:
        last = best[-1]
        best.append([row[k] + min(last[j] for j in range(3) if j != k) for k in range(3)])
    k = min(range(3), key=best[-1].__getitem__)
    total, colours = best[-1][k], [k]
    for i in range(len(cost) - 2, -1, -1):           # walk back
        k = min((j for j in range(3) if j != k), key=best[i].__getitem__)
        colours.append(k)
    return total, colours[::-1]`, ref: c`def paint_houses(cost):
    from itertools import product
    q = min((q for q in product(range(3), repeat=len(cost)) if all(x != y for x, y in zip(q, q[1:]))), key=lambda q: sum(r[k] for r, k in zip(cost, q)))
    return sum(r[k] for r, k in zip(cost, q)), list(q)`, gen: '[[R.randint(1, 20) for _ in range(3)] for _ in range(R.randint(1, 7))]', cases: '[[[10, 7, 9], [9, 4, 5], [7, 8, 8]], [[14, 16, 14]]]' }),
  fn({ en: 'Paint n posts with k colours; at most two neighbouring posts in a row may have the same colour. Count the ways.', hi: 'n posts ko k colours se rango; lagatar zyada se zyada do posts same colour ke. Tareeke gino.', sig: 'fence_ways(n, k)',
    sol: c`def fence_ways(n, k):
    same, different = 0, k                  # last two equal / not equal (the first post counts as "different")
    for _ in range(n - 1):
        same, different = different, (same + different) * (k - 1)
    return same + different`, ref: c`def fence_ways(n, k):
    from itertools import product
    return sum(not any(x == y == z for x, y, z in zip(q, q[1:], q[2:])) for q in product(range(k), repeat=n))`, gen: '(R.randint(1, 7), R.randint(1, 4))', ex: ['fence_ways(7, 4) == 12420', 'fence_ways(6, 4) == 3276'] }),
  prog({ en: '**Points for equal numbers.** Read n and n numbers. Choosing the value x gives x points for **each** x, and all x − 1 and x + 1 vanish. Print the most points (values up to 10⁵).', hi: '**Barabar numbers ke points.** n aur n numbers padho. Value x chunne par **har** x ke x points, aur saare x − 1 aur x + 1 gayab. Sabse zyada points print karo (values 10⁵ tak).',
    sol: c`input()
points = [0] * (10 ** 5 + 1)
for x in map(int, input().split()):
    points[x] += x
a = b = 0
for x in points:
    a, b = b, max(b, a + x)
print(b)`, inputs: ['3\n4 5 4', '7\n3 4 3 6 5 5 9'], gen: '(lambda n: f"{n}\\n" + " ".join(str(R.randint(1, 9)) for _ in range(n)))(R.randint(1, 10))' }),
);
