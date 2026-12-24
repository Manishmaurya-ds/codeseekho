// DSA › Greedy and divide & conquer › 1. Greedy from zero. Original lesson for CodeSeekho.
import { c, p, h, tip, warn, ex, quiz, mcq, fn, prog, lesson } from '../kit.js';

export default lesson('greedy', 'Greedy: take the best step now', 'Greedy: abhi ka sabse achha kadam lo',
  p(`You must pay ₹87 with as few notes and coins as possible. You take a 50, then a 20, then a 10, then 5 and 2. At each moment you take the largest one that still fits, and you never take a decision back.

That is a **greedy algorithm**: build the solution step by step, always choose what looks best **right now**, never look back.

Greedy algorithms are short and fast. They have only one problem: **they are often wrong.** With coins of 1, 3 and 4 and the amount 6 the greedy way gives 4 + 1 + 1 (three coins), but 3 + 3 needs only two. So for greedy the real work isn't the code. It is the question: **why is the best step now also right in the end?**`,
    `Tumhe ₹87 kam se kam note aur sikkon mein dene hain. 50 lete ho, phir 20, phir 10, phir 5 aur 2. Har pal wo sabse bada lete ho jo abhi fit ho, aur koi faisla wapas nahi lete.

Yahi **greedy algorithm** hai: solution kadam-kadam banao, hamesha wo chuno jo **abhi** sabse achha dikhe, peeche mat dekho.

Greedy algorithms chhote aur tez hote hain. Bas ek dikkat: **wo aksar galat hote hain.** Sikke 1, 3 aur 4 hon aur rakam 6, to greedy 4 + 1 + 1 (teen sikke) deta hai, par 3 + 3 mein do hi lagte hain. To greedy mein asli kaam code nahi. Sawaal hai: **abhi ka best kadam ant mein bhi sahi kyun hai?**`),
  h('How do you prove it? Exchange!', 'Saabit kaise karein? Badlo!'),
  p(`The standard proof is the **exchange argument**: *"Take any best solution. If it begins differently from mine, I can exchange its first step for mine without making it worse."* Then there is a best solution that begins like mine, and the same holds for the rest.

**Example: guards in a long corridor.** Paintings hang at the points of a line; a guard sees everything within distance 1. Fewest guards? Look at the **leftmost** painting x. Some guard must see it, so he stands at x + 1 or further left. Exchange him for one at **exactly x + 1**: he still sees x, and on the right side he sees at least as much as before. So: put a guard at x + 1, delete all he sees, repeat.

**Example: crossing the desert.** One bottle lasts k km, there are water places on the way. Always walk on to the **farthest** place you can reach. Any other plan stops first at an earlier place; move this stop to mine: from there the next stop isn't farther away than before.`,
    `Standard proof **exchange argument** hai: *"Koi bhi best solution lo. Wo mere se alag shuru hota hai to uska pehla kadam mere wale se badal sakta hoon, bina use bura kiye."* Tab ek best solution hai jo mere jaisa shuru hota hai, aur baaki ke liye bhi yahi baat.

**Example: lambe corridor mein guards.** Paintings line ke points par; guard distance 1 tak dekhta hai. Kam se kam guards? **Sabse baayi** painting x dekho. Koi guard use dekhega, to wo x + 1 par ya usse baayen khada hai. Use **theek x + 1** wale se badlo: wo ab bhi x dekhta hai, aur daayen kam se kam pehle jitna. To: x + 1 par guard rakho, jo wo dekhe sab hatao, dohrao.

**Example: registan paar karna.** Ek bottle k km chalti hai, raaste mein paani ki jagah hain. Hamesha **sabse door** ki jagah tak chalo jahan pahunch sako. Koi doosra plan pehle ki jagah par rukta hai; us stop ko mere wale par khiskao: wahan se agla stop pehle se door nahi.`),
  ex('When is greedy right for coins?', 'Sikkon ke liye greedy kab sahi?', c`def greedy_coins(coins, amount):
    count = 0
    for coin in sorted(coins, reverse=True):
        count += amount // coin
        amount %= coin
    return count if amount == 0 else None

def best_coins(coins, amount):                     # tries everything, step by step (this is DP, coming soon)
    best = [0] + [float("inf")] * amount
    for a in range(1, amount + 1):
        best[a] = 1 + min((best[a - x] for x in coins if x <= a), default=float("inf"))
    return best[amount]

for coins in ([1, 5, 10, 25], [1, 2, 5, 10, 20, 50], [1, 3, 4], [1, 10, 25]):
    bad = [a for a in range(1, 200) if greedy_coins(coins, a) != best_coins(coins, a)]
    print(f"{str(coins):<24} greedy fails for: {bad[:6] or 'nothing'}")`,
    `- With 25, 10, 5, 1 greedy is right. Why? In a best solution there are at most 4 ones (five ones → a five), at most 1 five (two fives → a ten), and tens and fives together are worth less than 25 (three tens → 25 + 5; two tens and a five → 25). So below 25 there is never too much small money: if the amount is ≥ 25, a 25 must be in it. The same for 10 and 5.
- With 1, 3, 4 it fails for 6; with 1, 10, 25 for 30 (25 + 5 · 1 against 3 · 10).
- A **test against brute force** on small numbers, like here, is the quickest way to find out whether a greedy idea is wrong.`,
    `- 25, 10, 5, 1 ke saath greedy sahi hai. Kyun? Best solution mein zyada se zyada 4 ek-ke (paanch ek → ek paanch), zyada se zyada 1 paanch (do paanch → ek das), aur das aur paanch milkar 25 se kam (teen das → 25 + 5; do das aur ek paanch → 25). To 25 se neeche kabhi zyada chhote sikke nahi: rakam ≥ 25 ho to 25 ka sikka hoga hi. 10 aur 5 ke liye bhi yahi.
- 1, 3, 4 ke saath 6 par fail; 1, 10, 25 ke saath 30 par (25 + 5 · 1 vs 3 · 10).
- Chhote numbers par **brute force se jaanch**, jaise yahan, ye jaanne ka sabse tez tareeka hai ki greedy idea galat to nahi.`),
  h('Typical greedy questions', 'Aam greedy sawaal'),
  p(`| Problem | The greedy rule |
|---|---|
| choose as many non-overlapping meetings as possible | always the one that **ends first** |
| meetings into the fewest rooms | in the order of the start; a room that is free, otherwise a new one |
| fill a bag, things can be **cut** | the most value per kilo first |
| take n pieces of the most expensive sweets | from the most expensive jar down |
| tasks with a deadline, one at a time | the nearest **deadline** first |
| shortest waiting time for all | the shortest job first |
| connect ropes cheaply | always the two shortest (heap) |
| MST, Dijkstra, Huffman | greedy, too! |

If things can **not** be cut (0/1 knapsack), greedy is wrong and you need dynamic programming.`,
    `| Problem | Greedy niyam |
|---|---|
| zyada se zyada non-overlapping meetings | hamesha jo **pehle khatam** ho |
| meetings kam se kam rooms mein | start ke kram mein; khaali room, warna naya |
| bag bharo, cheezein **kaat** sakte ho | pehle sabse zyada value per kilo |
| sabse mehngi mithai ke n tukde | sabse mehnge dibbe se neeche |
| deadline wale tasks, ek samay ek | pehle sabse paas ki **deadline** |
| sabka intezaar sabse kam | pehle sabse chhota kaam |
| rassiyan saste mein jodo | hamesha do sabse chhoti (heap) |
| MST, Dijkstra, Huffman | wo bhi greedy! |

Cheezein **kaat nahi** sakte (0/1 knapsack) to greedy galat hai, dynamic programming chahiye.`),
  tip(`Procedure: 1) invent a rule, 2) look for a small counter-example for two minutes, 3) if you find none, try the exchange argument, 4) test against brute force. Many greedy solutions begin with \`sort\`; the art is **by what** you sort.`,
    `Tareeka: 1) niyam socho, 2) do minute chhota counter-example dhoondho, 3) na mile to exchange argument aazmao, 4) brute force se test karo. Kai greedy solutions \`sort\` se shuru hote hain; kala ye hai ki **kis cheez se** sort karein.`),

  quiz(
    mcq('Meetings [1, 10], [2, 3], [4, 5], [6, 7]. "Always take the one that starts first" gives how many, and what is the best?', 'Meetings [1, 10], [2, 3], [4, 5], [6, 7]. "Hamesha jo pehle shuru ho" kitni deta hai, aur best kya?', [['1, best 3', '1, best 3'], ['3, best 3', '3, best 3'], ['2, best 4', '2, best 4']], 0, 'The first one blocks all others. Take the one that ends first.', 'Pehli sab ko rok deti hai. Jo pehle khatam ho wo lo.'),
    mcq('Coins 1, 7, 10. For which amount does greedy fail?', 'Sikke 1, 7, 10. Kis rakam par greedy fail?', ['14', '11', '17', '8'], 0, 'Greedy: 10 + 4 · 1 = 5 coins; best: 7 + 7.', 'Greedy: 10 + 4 · 1 = 5 sikke; best: 7 + 7.'),
    mcq('What must you show in an exchange argument?', 'Exchange argument mein kya dikhana hota hai?', [['Any best solution can be changed so that it begins with the greedy step without getting worse', 'Koi bhi best solution aise badal sakte hain ki wo greedy kadam se shuru ho aur bura na ho'], ['The greedy step is the cheapest one', 'Greedy kadam sabse sasta hai'], ['The program is fast', 'Program tez hai']], 0, 'Then the rest is the same problem again, only smaller.', 'Phir baaki wahi problem hai, bas chhoti.'),
    mcq('Paintings at 0.5, 1.2, 2.4, 2.6, 5. A guard protects distance 1 on both sides. How many guards?', 'Paintings 0.5, 1.2, 2.4, 2.6, 5 par. Guard dono taraf distance 1 bachata hai. Kitne guards?', ['3', '2', '4', '5'], 0, 'At 1.5 (sees up to 2.5), at 3.6, at 6.', '1.5 par (2.5 tak dekhta hai), 3.6 par, 6 par.'),
  ),

  h('Practice: the classics', 'Practice: classics'),
  fn({ en: 'Pay `amount` (paise) with the fewest coins of 25, 10, 5 and 1. Return `[quarters, tens, fives, ones]`.', hi: '`amount` (paise) 25, 10, 5 aur 1 ke kam se kam sikkon mein do. `[pachees, das, paanch, ek]` return karo.', sig: 'pay_small(amount)', one: true,
    sol: c`def pay_small(amount):
    out = []
    for coin in (25, 10, 5, 1):
        out.append(amount // coin)
        amount %= coin
    return out`, ref: c`def pay_small(amount):
    return list(min(((a, b, d, amount - 25 * a - 10 * b - 5 * d) for a in range(amount // 25 + 1) for b in range((amount - 25 * a) // 10 + 1) for d in range((amount - 25 * a - 10 * b) // 5 + 1)), key=sum))`, gen: 'R.randint(0, 200)', ex: ['pay_small(68) == [2, 1, 1, 3]'] }),
  fn({ en: '**Show that greedy fails.** For the given coins (1 is among them) return the smallest amount ≤ `limit` for which the greedy method needs more coins than necessary, or -1 if there is none.', hi: '**Dikhao ki greedy fail hota hai.** Diye sikkon (1 unme hai) ke liye sabse chhoti rakam ≤ `limit` return karo jisme greedy zaroorat se zyada sikke leta hai, na ho to -1.', sig: 'greedy_fails_at(coins, limit)',
    sol: c`def greedy_fails_at(coins, limit):
    down = sorted(coins, reverse=True)
    best = [0] * (limit + 1)
    for amount in range(1, limit + 1):
        best[amount] = 1 + min(best[amount - x] for x in coins if x <= amount)
        rest, count = amount, 0
        for x in down:
            count += rest // x
            rest %= x
        if count > best[amount]:
            return amount
    return -1`, gen: '([1] + R.sample(range(2, 20), R.randint(1, 3)), 60)', ex: ['greedy_fails_at([1, 3, 4], 100) == 6', 'greedy_fails_at([1, 5, 10, 25], 100) == -1'] }),
  fn({ en: '**Crossing the desert.** Water places at the kilometres `places` (sorted), start at 0 with a full bottle, goal at `end`. A full bottle lasts `k` km. Return the list of places where to refill so that there are as few stops as possible (always go as far as you can), or `None` if you can\'t get through.', hi: '**Registan paar karna.** Paani ki jagah kilometre `places` (sorted) par, 0 se bhari bottle ke saath shuru, goal `end`. Bhari bottle `k` km chalti hai. Kam se kam stops ke liye kahan bharein (hamesha jitna door ja sako jao), list return karo, ya paar na ho sake to `None`.', sig: 'water_stops(places, end, k)',
    sol: c`def water_stops(places, end, k):
    stops, last_fill, here = [], 0, 0
    for x in places + [end]:
        if x - last_fill > k:                # we don't get to x: refill at the last place we passed
            if here == last_fill or x - here > k:
                return None
            stops.append(here)
            last_fill = here
        here = x
    return stops`, ref: c`def water_stops(places, end, k):
    out, at = [], 0
    while end - at > k:
        reach = [x for x in places if at < x <= at + k]
        if not reach:
            return None
        at = max(reach)
        out.append(at)
    return out`, gen: '(lambda ps, k: (ps, ps[-1] + R.randint(1, k + 1), k))(sorted(R.sample(range(1, 60), R.randint(1, 9))), R.randint(6, 22))', ex: ['water_stops([4, 9, 13, 20, 26], 33, 13) == [13, 26]', 'water_stops([5], 30, 10) == None'] }),
  fn({ en: '**Guards in the gallery.** Paintings at the positions `xs` (whole numbers, not sorted). A guard protects distance `d` on both sides. Return the sorted positions of the fewest guards; place each as far right as possible.', hi: '**Gallery ke guards.** Paintings positions `xs` par (poore numbers, sorted nahi). Guard dono taraf distance `d` bachata hai. Kam se kam guards ki sorted positions return karo; har ek ko jitna daayen ho sake rakho.', sig: 'place_guards(xs, d)',
    sol: c`def place_guards(xs, d):
    guards = []
    for x in sorted(xs):
        if not guards or x > guards[-1] + d:       # nobody sees x yet
            guards.append(x + d)
    return guards`, ref: c`def place_guards(xs, d):
    left, out = set(xs), []
    while left:
        g = min(left) + d
        out.append(g)
        left = {x for x in left if abs(x - g) > d}
    return out`, gen: '(rand_list(R, R.randint(1, 10), 0, 40), R.randint(0, 6))', ex: ['place_guards([1, 2, 8, 4, 12, 13], 2) == [3, 10, 15]'] }),
  fn({ en: '**Free sweets.** Jar j holds `count[j]` pieces with the price `price[j]` each. You may take n pieces. Return the largest total value in **O(n + m)** steps: sorting all jars would be O(m log m); here prices are at most 1000, so use boxes by price.', hi: '**Muft mithai.** Dibba j mein `count[j]` tukde, har ek ka daam `price[j]`. n tukde le sakte ho. Sabse badi kul value **O(n + m)** kadam mein return karo: saare dibbe sort karna O(m log m) hota; yahan daam zyada se zyada 1000, to daam ke dibbe banao.', sig: 'free_sweets(count, price, n)', forbid: ['sorted', 'sort'],
    sol: c`def free_sweets(count, price, n):
    pieces = [0] * 1001
    for k, x in zip(count, price):
        pieces[x] += k
    total = 0
    for x in range(1000, 0, -1):              # from the most expensive down
        take = min(n, pieces[x])
        total += take * x
        n -= take
    return total`, ref: c`def free_sweets(count, price, n):
    return sum(sorted((x for k, x in zip(count, price) for _ in range(k)), reverse=True)[:n])`, gen: '(lambda m: (rand_list(R, m, 0, 5), rand_list(R, m, 1, 30), R.randint(0, 15)))(R.randint(1, 6))', ex: ['free_sweets([3, 1, 4], [5, 20, 8], 4) == 44'] }),
  fn({ en: '**Free sweets with any prices**, still O(n + m) on average: don\'t sort; choose a random pivot price, split the jars into dearer, equal, cheaper, and go on in only one part (quick select).', hi: '**Kisi bhi daam wali muft mithai**, phir bhi average O(n + m): sort mat karo; random pivot daam chuno, dibbon ko mehnge, barabar, saste mein baanto, aur sirf ek hisse mein aage jao (quick select).', sig: 'free_sweets_select(count, price, n)', forbid: ['sorted', 'sort', 'heapq'],
    sol: c`import random

def free_sweets_select(count, price, n):
    jars, total = list(zip(price, count)), 0
    while jars and n:
        pivot = random.choice(jars)[0]
        dear = [j for j in jars if j[0] > pivot]
        same = sum(k for x, k in jars if x == pivot)
        in_dear = sum(k for _, k in dear)
        if in_dear >= n:
            jars = dear                              # everything we take is in here
            continue
        total += sum(x * k for x, k in dear)         # take all dear ones ...
        take = min(n - in_dear, same)
        total += take * pivot                        # ... and of the pivot price as many as possible
        n -= in_dear + take
        jars = [j for j in jars if j[0] < pivot]
    return total`, ref: c`def free_sweets_select(count, price, n):
    return sum(sorted((x for k, x in zip(count, price) for _ in range(k)), reverse=True)[:n])`, gen: '(lambda m: (rand_list(R, m, 0, 5), rand_list(R, m, 1, 10 ** 6), R.randint(0, 15)))(R.randint(1, 6))', ex: ['free_sweets_select([3, 1, 4], [5, 20, 8], 4) == 44'] }),
  fn({ en: '**Thief with a saw** (fractional knapsack). `items` = `[weight, value]`, things can be cut. Return the largest value for a bag of `capacity`.', hi: '**Aari wala chor** (fractional knapsack). `items` = `[weight, value]`, cheezein kaat sakte ho. `capacity` wale bag ki sabse badi value return karo.', sig: 'fractional_bag(items, capacity)', mode: 'float',
    sol: c`def fractional_bag(items, capacity):
    total = 0.0
    for weight, value in sorted(items, key=lambda it: it[1] / it[0], reverse=True):
        take = min(weight, capacity)
        total += value * take / weight
        capacity -= take
    return total`, gen: '([[R.randint(1, 9), R.randint(1, 30)] for _ in range(R.randint(1, 7))], R.randint(0, 25))', ex: ['fractional_bag([[10, 60], [20, 100], [30, 120]], 50) == 240.0'] }),
  fn({ en: '**Tasks with deadlines** (one at a time, no breaks): `[duration, deadline]`. The lateness of a task is max(0, end − deadline). Return the smallest possible value of the **largest** lateness. (Rule: nearest deadline first.)', hi: '**Deadline wale tasks** (ek samay ek, bina break): `[duration, deadline]`. Task ki lateness = max(0, ant − deadline). **Sabse badi** lateness ki sabse chhoti mumkin value return karo. (Niyam: sabse paas ki deadline pehle.)', sig: 'least_lateness(tasks)', one: true,
    sol: c`def least_lateness(tasks):
    now = worst = 0
    for duration, deadline in sorted(tasks, key=lambda t: t[1]):
        now += duration
        worst = max(worst, now - deadline)
    return worst`, ref: c`def least_lateness(tasks):
    from itertools import permutations
    best = 10 ** 9
    for q in permutations(tasks):
        t = w = 0
        for d, e in q:
            t += d
            w = max(w, t - e)
        best = min(best, w)
    return best`, gen: '[[R.randint(1, 5), R.randint(1, 14)] for _ in range(R.randint(1, 6))]', ex: ['least_lateness([[3, 6], [2, 8], [1, 9], [4, 9], [3, 14], [2, 15]]) == 1'] }),
  fn({ en: '**Jobs with profit.** Each job takes one day and must be done on a day ≤ its deadline: `[deadline, profit]`. Return the largest total profit. (Most profitable first, on the latest free day.)', hi: '**Profit wale jobs.** Har job ek din leta hai aur deadline ≤ din par hona chahiye: `[deadline, profit]`. Sabse bada kul profit return karo. (Pehle sabse zyada profit, sabse aakhri khaali din par.)', sig: 'best_job_profit(jobs)', one: true,
    sol: c`def best_job_profit(jobs):
    parent = list(range(max(d for d, _ in jobs) + 1))      # parent[d]: latest free day <= d (0 = none)

    def free(d):
        while parent[d] != d:
            parent[d] = parent[parent[d]]
            d = parent[d]
        return d

    total = 0
    for deadline, profit in sorted(jobs, key=lambda j: -j[1]):
        day = free(deadline)
        if day:
            total += profit
            parent[day] = day - 1
    return total`, ref: c`def best_job_profit(jobs):
    from itertools import combinations
    best = 0
    for k in range(len(jobs) + 1):
        for js in combinations(jobs, k):
            if all(d >= i for i, (d, _) in enumerate(sorted(js), 1)):
                best = max(best, sum(x for _, x in js))
    return best`, gen: '[[R.randint(1, 5), R.randint(1, 40)] for _ in range(R.randint(1, 8))]', ex: ['best_job_profit([[4, 20], [1, 10], [1, 40], [1, 30]]) == 60'] }),
  fn({ en: 'Lemonade costs 5; customers pay in order with a 5, 10 or 20 note. You start without change. Can everybody get the right change? (For 15 rather give 10 + 5 than 5 + 5 + 5.)', hi: 'Lemonade 5 ka; customers kram se 5, 10 ya 20 ka note dete hain. Shuru mein chhutta nahi. Kya sabko sahi chhutta mil sakta hai? (15 ke liye 5 + 5 + 5 ke bajaye 10 + 5 do.)', sig: 'lemonade(bills)', one: true,
    sol: c`def lemonade(bills):
    five = ten = 0
    for b in bills:
        if b == 5:
            five += 1
        elif b == 10:
            five, ten = five - 1, ten + 1
        elif ten:
            five, ten = five - 1, ten - 1        # keep the fives: they are more useful
        else:
            five -= 3
        if five < 0:
            return False
    return True`, ref: c`def lemonade(bills):
    states = {(0, 0)}
    for b in bills:
        new = set()
        for f, t in states:
            if b == 5:
                new.add((f + 1, t))
            elif b == 10 and f:
                new.add((f - 1, t + 1))
            elif b == 20:
                if f and t:
                    new.add((f - 1, t - 1))
                if f > 2:
                    new.add((f - 3, t))
        states = new
    return bool(states)`, gen: '[R.choice([5, 5, 5, 10, 20]) for _ in range(R.randint(1, 10))]', ex: ['lemonade([20, 5, 5, 10, 10, 10, 5, 10, 5, 20]) is False', 'lemonade([5, 5, 5, 20, 5, 5, 5]) is True'] }),

  h('Practice: more greedy rules', 'Practice: aur greedy niyam'),
  fn({ en: '`s` has equally many L and R. Return the largest number of pieces it can be cut into, each with equally many L and R. (Cut as early as possible.)', hi: '`s` mein L aur R barabar. Zyada se zyada kitne tukde ban sakte hain jinme har ek mein L aur R barabar hon? (Jitna jaldi ho sake kaato.)', sig: 'balanced_pieces(s)', one: true,
    sol: c`def balanced_pieces(s):
    level = pieces = 0
    for ch in s:
        level += 1 if ch == "L" else -1
        pieces += level == 0
    return pieces`, gen: '"".join(R.sample("LR" * 5, 10))', ex: ['balanced_pieces(\'RLRLRLRLLR\') == 5', 'balanced_pieces(\'LLRRLLRRLR\') == 3'] }),
  fn({ en: 'a = 1, …, z = 26. Return the alphabetically smallest string of length n whose letter values add up to k (n ≤ k ≤ 26n).', hi: 'a = 1, …, z = 26. n length ki alphabet mein sabse chhoti string return karo jiske letters ki values ka jod k ho (n ≤ k ≤ 26n).', sig: 'smallest_value_string(n, k)',
    sol: c`def smallest_value_string(n, k):
    out = []
    for left in range(n - 1, -1, -1):              # left: letters that still come after this one
        x = max(1, k - 26 * left)                  # as small as possible, so that the rest can still make it
        out.append(chr(96 + x))
        k -= x
    return "".join(out)`, ref: c`def smallest_value_string(n, k):
    k -= n
    z, r = divmod(k, 25)
    return "z" * n if z == n else "a" * (n - z - 1) + chr(97 + r) + "z" * z`, gen: '(lambda n: (n, R.randint(n, 26 * n)))(R.randint(1, 9))', ex: ['smallest_value_string(9, 202) == \'aszzzzzzz\'', 'smallest_value_string(9, 187) == \'adzzzzzzz\''] }),
  fn({ en: 'Return a matrix of numbers ≥ 0 with these row sums and column sums (total equal). Any correct one is accepted. (Fill each cell with the smaller of the two rests.)', hi: 'In row sums aur column sums (kul barabar) wali numbers ≥ 0 ki matrix return karo. Koi bhi sahi chalegi. (Har cell mein do bache hisson mein se chhota bharo.)', sig: 'matrix_from_sums(rows, cols)', mode: 'lambda g, w, a: isinstance(g, list) and [sum(r) for r in g] == a[0] and [sum(c) for c in zip(*g)] == a[1] and all(x >= 0 for r in g for x in r)',
    sol: c`def matrix_from_sums(rows, cols):
    rows, cols = rows[:], cols[:]
    out = [[0] * len(cols) for _ in rows]
    for r in range(len(rows)):
        for k in range(len(cols)):
            x = min(rows[r], cols[k])
            out[r][k] = x
            rows[r] -= x
            cols[k] -= x
    return out`, gen: '(lambda m: ([sum(r) for r in m], [sum(q) for q in zip(*m)]))((lambda r, k: [[R.randint(0, 9) for _ in range(k)] for _ in range(r)])(R.randint(1, 4), R.randint(1, 4)))', cases: '[([6, 11, 10], [13, 14]), ([18], [7, 6, 5])]' }),
  fn({ en: 'All |nums[i]| ≤ limit. Return the fewest numbers (also between −limit and limit) to add so that the sum becomes `goal`.', hi: 'Saare |nums[i]| ≤ limit. Kam se kam kitne numbers (−limit aur limit ke beech) jodne honge ki jod `goal` ho?', sig: 'numbers_to_add(nums, limit, goal)',
    sol: c`def numbers_to_add(nums, limit, goal):
    gap = abs(goal - sum(nums))
    return -(-gap // limit)              # rounded up: each number closes at most "limit"`, gen: '(lambda l: (rand_list(R, R.randint(1, 6), -l, l), l, R.randint(-60, 60)))(R.randint(1, 9))', ex: ['numbers_to_add([-1, 0, -1, -2, -1, -2], 2, -42) == 18', 'numbers_to_add([3, 8, -5, -8, -3], 8, 51) == 7'] }),
  fn({ en: 'Seed i needs `plant[i]` full days of planting (one seed per day, days may be split) and then `grow[i]` days to bloom. Return the earliest day on which all bloom. (Longest growing time first.)', hi: 'Beej i ko `plant[i]` poore din bona (ek din ek beej, din baant sakte ho) aur phir khilne mein `grow[i]` din. Sabse jaldi din return karo jab sab khile hon. (Pehle sabse lamba grow time.)', sig: 'full_bloom(plant, grow)',
    sol: c`def full_bloom(plant, grow):
    today = last = 0
    for g, d in sorted(zip(grow, plant), reverse=True):
        today += d
        last = max(last, today + g)
    return last`, ref: c`def full_bloom(plant, grow):
    from itertools import permutations
    best = 10 ** 9
    for q in permutations(range(len(plant))):
        t = e = 0
        for i in q:
            t += plant[i]
            e = max(e, t + grow[i])
        best = min(best, e)
    return best`, gen: '(lambda n: (rand_list(R, n, 1, 5), rand_list(R, n, 1, 6)))(R.randint(1, 6))', ex: ['full_bloom([5, 4, 3, 2, 5, 4], [4, 6, 6, 6, 1, 6]) == 24', 'full_bloom([1, 4, 2, 1], [1, 2, 3, 4]) == 9'] }),
  fn({ en: 'Start with 1. A move adds 1 or doubles; doubling is allowed at most `doubles` times. Return the fewest moves to reach `target`. (Think backwards.)', hi: '1 se shuru. Ek move 1 jodta hai ya double karta hai; double zyada se zyada `doubles` baar. `target` tak kam se kam moves return karo. (Ulta socho.)', sig: 'moves_to_score(target, doubles)',
    sol: c`def moves_to_score(target, doubles):
    moves = 0
    while target > 1 and doubles:
        moves += 1 + target % 2          # odd: first take 1 away, then halve
        target //= 2
        doubles -= 1
    return moves + target - 1`, ref: c`def moves_to_score(target, doubles):
    level, k = {(1, doubles)}, 0
    while not any(x == target for x, _ in level):
        level = {(x + 1, d) for x, d in level} | {(2 * x, d - 1) for x, d in level if d and 2 * x <= target}
        k += 1
    return k`, gen: '(R.randint(1, 40), R.randint(0, 5))', ex: ['moves_to_score(40, 0) == 39', 'moves_to_score(27, 0) == 26'] }),
  fn({ en: 'Project i has `milestones[i]` parts. Each week you do exactly one part, but never two weeks in a row for the same project. Return the largest number of weeks.', hi: 'Project i ke `milestones[i]` hisse. Har hafte theek ek hissa karte ho, par lagatar do hafte same project nahi. Zyada se zyada hafte return karo.', sig: 'work_weeks(milestones)', one: true,
    sol: c`def work_weeks(milestones):
    big = max(milestones)
    rest = sum(milestones) - big
    return big + rest if big <= rest + 1 else 2 * rest + 1      # the others only separate the big one`, ref: c`def work_weeks(milestones):
    from functools import lru_cache
    @lru_cache(None)
    def go(m, last):
        return max((1 + go(m[:i] + (x - 1,) + m[i + 1:], i) for i, x in enumerate(m) if x and i != last), default=0)
    return go(tuple(milestones), -1)`, gen: 'rand_list(R, R.randint(1, 4), 1, 5)', ex: ['work_weeks([3, 1, 4, 5]) == 13', 'work_weeks([2, 1, 4, 3]) == 10'] }),
);
