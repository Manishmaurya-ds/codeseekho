// DSA › Greedy and divide & conquer › 3. Greedy problems. Original lesson for CodeSeekho.
import { c, p, h, tip, warn, quiz, mcq, fn, prog, lesson } from '../kit.js';

export default lesson('greedy-problems', 'Greedy problems: find the rule', 'Greedy problems: niyam dhoondho',
  p(`In each of the following problems there is a short rule. Look for it like this:

1. **Extremes first.** What about the largest, the smallest, the leftmost, the last element? Often there is only one sensible thing to do with it.
2. **Turn the question round.** From the goal back to the start there is often no choice left (doubling and adding ↔ halving and subtracting).
3. **Count instead of doing.** You need the *number* of moves, not the moves: compare sorted lists, differences of neighbours, prefix sums.
4. **Sort by the exchange rule.** Compare two neighbours a, b: when is "a before b" better than "b before a"? The condition is your sort key.`,
    `Neeche ke har problem mein ek chhota niyam hai. Aise dhoondho:

1. **Pehle kinare.** Sabse bada, sabse chhota, sabse baayan, aakhri element? Aksar uske saath karne ko ek hi samajhdaar cheez hoti hai.
2. **Sawaal palto.** Goal se peeche start tak aksar koi choice nahi bachti (double aur jodna ↔ aadha aur ghatana).
3. **Karne ke bajaye gino.** Moves ki *ginti* chahiye, moves nahi: sorted lists, padosiyon ke antar, prefix sums compare karo.
4. **Exchange niyam se sort.** Do padosi a, b compare karo: "a pehle" kab "b pehle" se behtar? Wahi condition tumhari sort key hai.`),
  tip(`**Differences of neighbours** are a strong tool: "add 1 to a whole range" changes only two differences. To build the bars 3, 1, 4 from the ground with horizontal strokes you need 3 + 0 + 3 strokes: only the **rises** count.`,
    `**Padosiyon ke antar** bada tool hai: "poori range mein 1 jodo" sirf do antar badalta hai. Bars 3, 1, 4 ko zameen se aadi lines mein banane ke liye 3 + 0 + 3 lines: sirf **chadhaai** gini jaati hai.`),
  quiz(
    mcq('Jobs take 5, 1, 3 minutes; one machine. In which order is the **sum of all waiting times** smallest?', 'Jobs 5, 1, 3 minutes; ek machine. Kis kram mein **saare intezaar ka jod** sabse kam?', ['1, 3, 5', '5, 3, 1', '3, 1, 5', '1, 5, 3'], 0, 'A job delays all jobs behind it: put short ones first.', 'Job apne peeche sabko rokta hai: chhote pehle.'),
    mcq('Heights 0, 2, 5, 3, 4 shall be painted from 0 with strokes "+1 on a contiguous range". How many strokes?', 'Heights 0, 2, 5, 3, 4 ko 0 se "contiguous range par +1" strokes se banana hai. Kitne?', ['6', '5', '14', '4'], 0, 'Rises: 2 + 3 + 1 = 6.', 'Chadhaai: 2 + 3 + 1 = 6.'),
    mcq('Two numbers are written one after the other to make the largest number: when does a come before b?', 'Do numbers ek ke baad ek likhkar sabse bada number: a, b se pehle kab?', [['if a+b (as text) > b+a', 'agar a+b (text) > b+a'], ['if a > b', 'agar a > b'], ['if a is longer', 'agar a lamba ho']], 0, 'For 3 and 30: "330" > "303", so 3 first.', '3 aur 30: "330" > "303", to 3 pehle.'),
  ),

  h('Practice: strings', 'Practice: strings'),
  fn({ en: 'Start with zeros. A move flips all bits from some place to the end. Return the fewest moves to get `target`.', hi: 'Zeros se shuru. Ek move kisi jagah se ant tak saare bits palatta hai. `target` ke liye kam se kam moves return karo.', sig: 'suffix_flips(target)', one: true,
    sol: c`def suffix_flips(target):
    moves, now = 0, "0"
    for ch in target:
        if ch != now:                 # every change of the bit needs exactly one flip
            moves += 1
            now = ch
    return moves`, gen: 'rand_str(R, R.randint(1, 10), "01")', ex: ['suffix_flips(\'0000101101\') == 5', 'suffix_flips(\'1101110100\') == 6'] }),
  fn({ en: 'Balloon i has the colour `colors[i]`; removing it costs `time[i]`. Return the smallest cost so that no two neighbours have the same colour.', hi: 'Balloon i ka colour `colors[i]`; hatane ka kharcha `time[i]`. Sabse kam kharcha return karo ki koi do padosi same colour ke na hon.', sig: 'colourful_rope(colors, time)',
    sol: c`def colourful_rope(colors, time):
    cost = keep = 0                    # keep: dearest balloon of the current run
    for i, t in enumerate(time):
        if i and colors[i] == colors[i - 1]:
            cost += min(keep, t)       # of two equal ones the cheaper goes
            keep = max(keep, t)
        else:
            keep = t
    return cost`, ref: c`def colourful_rope(colors, time):
    from itertools import groupby
    i = total = 0
    for _, g in groupby(colors):
        k = len(list(g))
        total += sum(time[i:i + k]) - max(time[i:i + k])
        i += k
    return total`, gen: '(lambda s: (s, rand_list(R, len(s), 1, 9)))(rand_str(R, R.randint(1, 10), "ab"))', ex: ['colourful_rope(\'aaaaabbbaa\', [3, 9, 2, 7, 5, 1, 1, 7, 4, 7]) == 23', 'colourful_rope(\'bbaaa\', [9, 9, 2, 2, 8]) == 13'] }),
  fn({ en: 'Allowed: `"00"` → `"10"` and `"10"` → `"01"`. Return the largest binary string that can be reached. (At most one 0 is left. Where?)', hi: 'Allowed: `"00"` → `"10"` aur `"10"` → `"01"`. Jo sabse badi binary string ban sake return karo. (Zyada se zyada ek 0 bachta hai. Kahan?)', sig: 'largest_binary(s)', one: true,
    sol: c`def largest_binary(s):
    first = s.find("0")
    if first == -1:
        return s
    zeros = s.count("0")
    place = first + zeros - 1              # all other zeros become ones, one after another
    return "1" * place + "0" + "1" * (len(s) - place - 1)`, ref: c`def largest_binary(s):
    seen, todo = {s}, [s]
    for t in todo:
        for i in range(len(t) - 1):
            for a, b in (("00", "10"), ("10", "01")):
                if t[i:i + 2] == a:
                    u = t[:i] + b + t[i + 2:]
                    if u not in seen:
                        seen.add(u)
                        todo.append(u)
    return max(seen)`, gen: 'rand_str(R, R.randint(1, 9), "01")', ex: ['largest_binary(\'011011110\') == \'110111111\'', 'largest_binary(\'110111001\') == \'111101111\''] }),
  fn({ en: 'Take letters from the front of `a` or `b` until both are empty. Return the largest merge. (Compare the **whole rests**, not only the first letters.)', hi: '`a` ya `b` ke aage se letters lo jab tak dono khaali na hon. Sabse badi merge return karo. (**Poore bache hisse** compare karo, sirf pehle letters nahi.)', sig: 'largest_merge(a, b)',
    sol: c`def largest_merge(a, b):
    out, i, j = [], 0, 0
    while i < len(a) or j < len(b):
        if a[i:] > b[j:]:
            out.append(a[i])
            i += 1
        else:
            out.append(b[j])
            j += 1
    return "".join(out)`, ref: c`def largest_merge(a, b):
    from functools import lru_cache
    @lru_cache(None)
    def go(i, j):
        o = []
        if i < len(a):
            o.append(a[i] + go(i + 1, j))
        if j < len(b):
            o.append(b[j] + go(i, j + 1))
        return max(o, default="")
    return go(0, 0)`, gen: '(rand_str(R, R.randint(1, 7), "abc"), rand_str(R, R.randint(1, 7), "abc"))', ex: ['largest_merge(\'aaaabbc\', \'acbbcca\') == \'acbbccaaaabbca\'', 'largest_merge(\'cca\', \'cbacca\') == \'cccbaccaa\''] }),
  fn({ en: 'You may exchange any two letters. Return the fewest exchanges that make the binary string alternating, or -1.', hi: 'Koi bhi do letters badal sakte ho. Binary string ko alternating banane ke kam se kam exchanges ya -1 return karo.', sig: 'swaps_to_alternate(s)', one: true,
    sol: c`def swaps_to_alternate(s):
    ones, zeros = s.count("1"), s.count("0")
    if abs(ones - zeros) > 1:
        return -1
    wrong_ones = s[::2].count("1")              # ones at even places are wrong if we begin with 0
    if ones > zeros:
        return s[::2].count("0")                # must begin with 1
    if zeros > ones:
        return wrong_ones
    return min(wrong_ones, s[::2].count("0"))`, ref: c`def swaps_to_alternate(s):
    best = -1
    for first in "01":
        t = "".join(first if i % 2 == 0 else "10"[int(first)] for i in range(len(s)))
        if sorted(t) == sorted(s):
            k = sum(a != b for a, b in zip(s, t)) // 2
            best = k if best == -1 else min(best, k)
    return best`, gen: 'rand_str(R, R.randint(1, 9), "01")', ex: ['swaps_to_alternate(\'001101100\') == 2', 'swaps_to_alternate(\'111100101\') == -1'] }),
  fn({ en: 'A move exchanges two **neighbouring** letters. `s` can be turned into a palindrome. Return the fewest moves. (Take the last letter, look for its leftmost partner, bring it to the front.)', hi: 'Ek move do **padosi** letters badalta hai. `s` palindrome ban sakti hai. Kam se kam moves return karo. (Aakhri letter lo, uska sabse baayan partner dhoondho, aage lao.)', sig: 'palindrome_moves(s)', one: true,
    sol: c`def palindrome_moves(s):
    s, moves = list(s), 0
    while len(s) > 1:
        i = s.index(s[-1])
        if i == len(s) - 1:                # the single letter: it belongs into the middle
            moves += i // 2
        else:
            moves += i                     # bring its partner to the very front
            s.pop(i)
        s.pop()
    return moves`, ref: c`def palindrome_moves(s):
    level, seen, k = {s}, {s}, 0
    while not any(t == t[::-1] for t in level):
        level = {t[:i] + t[i + 1] + t[i] + t[i + 2:] for t in level for i in range(len(t) - 1)} - seen
        seen |= level
        k += 1
    return k`, gen: '(lambda h, m: "".join(R.sample(h + h + m, 2 * len(h) + len(m))))(rand_str(R, R.randint(1, 3), "abc"), R.choice(["", "d"]))', ex: ['palindrome_moves(\'abbbadb\') == 3', 'palindrome_moves(\'bcdccbc\') == 2'] }),
  fn({ en: 'Remove **exactly one** occurrence of `digit` from the number string so that the result is as large as possible.', hi: 'Number string se `digit` ki **theek ek** occurrence hatao ki result jitna bada ho sake.', sig: 'remove_one_digit(number, digit)',
    sol: c`def remove_one_digit(number, digit):
    last = -1
    for i, ch in enumerate(number):
        if ch == digit:
            last = i
            if i + 1 < len(number) and number[i + 1] > ch:       # a larger digit moves up: the first such place is best
                break
    return number[:last] + number[last + 1:]`, ref: c`def remove_one_digit(number, digit):
    return max(number[:i] + number[i + 1:] for i, ch in enumerate(number) if ch == digit)`, gen: '(lambda s: (s, R.choice(s)))(rand_str(R, R.randint(2, 9), "12345"))', ex: ['remove_one_digit(\'321115555\', \'5\') == \'32111555\'', 'remove_one_digit(\'222424435\', \'4\') == \'22242435\''] }),
  fn({ en: 'Cut the digit string into the fewest pieces, each as a number ≤ k. Return the number of pieces or -1.', hi: 'Digit string ko kam se kam tukdon mein kaato, har tukda number ke roop mein ≤ k. Tukdon ki ginti ya -1 return karo.', sig: 'fewest_pieces(s, k)',
    sol: c`def fewest_pieces(s, k):
    pieces, now = 1, 0
    for ch in s:
        d = int(ch)
        if d > k:
            return -1
        if now * 10 + d <= k:
            now = now * 10 + d              # make the piece as long as possible
        else:
            pieces, now = pieces + 1, d
    return pieces`, ref: c`def fewest_pieces(s, k):
    INF = 99
    d = [0] + [INF] * len(s)
    for i in range(1, len(s) + 1):
        for j in range(i):
            if int(s[j:i]) <= k:
                d[i] = min(d[i], d[j] + 1)
    return d[-1] if d[-1] < INF else -1`, gen: '(rand_str(R, R.randint(1, 9), "123456789"), R.randint(5, 200))', ex: ['fewest_pieces(\'263327948\', 144) == 5', 'fewest_pieces(\'55622147\', 199) == 4'] }),
  fn({ en: 'Choose one non-empty substring and replace each letter by the one before it (a → z), exactly once. Return the smallest result.', hi: 'Ek non-empty substring chuno aur har letter ko uske pehle wale se badlo (a → z), theek ek baar. Sabse chhota result return karo.', sig: 'step_down_once(s)', one: true,
    sol: c`def step_down_once(s):
    i = 0
    while i < len(s) and s[i] == "a":
        i += 1
    if i == len(s):
        return s[:-1] + "z"                 # only a's: the last one does the least harm
    j = i
    while j < len(s) and s[j] != "a":
        j += 1
    return s[:i] + "".join(chr(ord(ch) - 1) for ch in s[i:j]) + s[j:]`, ref: c`def step_down_once(s):
    f = lambda t: "".join("z" if ch == "a" else chr(ord(ch) - 1) for ch in t)
    return min(s[:i] + f(s[i:j]) + s[j:] for i in range(len(s)) for j in range(i + 1, len(s) + 1))`, gen: 'rand_str(R, R.randint(1, 8), "aabc")', ex: ['step_down_once(\'abacaacc\') == \'aaacaacc\'', 'step_down_once(\'bcaaacaa\') == \'abaaacaa\''] }),

  h('Practice: differences and counting', 'Practice: antar aur ginti'),
  fn({ en: 'Start with zeros; a move adds 1 to a contiguous subarray. Return the fewest moves to get `target`.', hi: 'Zeros se shuru; ek move contiguous subarray mein 1 jodta hai. `target` ke liye kam se kam moves return karo.', sig: 'strokes_needed(target)', one: true,
    sol: c`def strokes_needed(target):
    return sum(max(0, b - a) for a, b in zip([0] + target, target))        # only rises cost something`, ref: c`def strokes_needed(target):
    def go(a):
        if not a:
            return 0
        m = min(a)
        i = a.index(m)
        return m + go([x - m for x in a[:i]]) + go([x - m for x in a[i + 1:]])
    return go(target)`, gen: 'rand_list(R, R.randint(1, 10), 0, 9)', ex: ['strokes_needed([7, 2, 9, 4, 4, 9, 6, 8, 1, 2]) == 22', 'strokes_needed([6, 8, 5, 0, 6, 3, 9, 7]) == 20'] }),
  fn({ en: 'Start with zeros. A move adds 1 to **one** element or doubles **all** elements. Return the fewest moves to get `nums`. (Look at the binary digits.)', hi: 'Zeros se shuru. Ek move **ek** element mein 1 jodta hai ya **saare** double karta hai. `nums` ke liye kam se kam moves return karo. (Binary digits dekho.)', sig: 'add_or_double(nums)', one: true,
    sol: c`def add_or_double(nums):
    adds = sum(x.bit_count() for x in nums)               # each 1-bit was added once
    doubles = max(max(nums).bit_length() - 1, 0)          # doubling is shared by all
    return adds + doubles`, ref: c`def add_or_double(nums):
    a, k = nums[:], 0
    while any(a):
        odd = sum(x % 2 for x in a)
        if odd:
            a = [x - x % 2 for x in a]
            k += odd
        else:
            a = [x // 2 for x in a]
            k += 1
    return k`, gen: 'rand_list(R, R.randint(1, 6), 0, 20)', ex: ['add_or_double([14, 18, 11, 12, 12, 20]) == 18', 'add_or_double([19, 18, 14, 20, 20, 19]) == 19'] }),
  fn({ en: 'You may order `nums` as you like. `requests[i] = [l, r]` asks for the sum nums[l..r]. Return the largest possible total of all requests (mod 10⁹ + 7).', hi: '`nums` ko jaise chaho rakho. `requests[i] = [l, r]` nums[l..r] ka jod maangta hai. Saari requests ka sabse bada mumkin total (mod 10⁹ + 7) return karo.', sig: 'best_request_total(nums, requests)',
    sol: c`def best_request_total(nums, requests):
    n = len(nums)
    use = [0] * (n + 1)
    for l, r in requests:
        use[l] += 1
        use[r + 1] -= 1
    for i in range(1, n + 1):
        use[i] += use[i - 1]
    return sum(a * b for a, b in zip(sorted(nums), sorted(use[:n]))) % (10 ** 9 + 7)     # the largest to the busiest place`, ref: c`def best_request_total(nums, requests):
    from itertools import permutations
    return max(sum(sum(q[l:r + 1]) for l, r in requests) for q in set(permutations(nums))) % (10 ** 9 + 7)`, n: 25, gen: '(lambda n: (rand_list(R, n, 0, 9), [sorted([R.randrange(n), R.randrange(n)]) for _ in range(R.randint(1, 4))]))(R.randint(1, 6))', ex: ['best_request_total([9, 8, 0, 0, 7, 1], [[1, 5], [0, 5], [4, 4]]) == 59', 'best_request_total([9, 3], [[0, 0], [0, 1]]) == 21'] }),
  fn({ en: 'Box i contains a ball if `boxes[i] == "1"`. For each box: the number of moves (one ball, one box further) to bring all balls there. O(n).', hi: 'Box i mein ball hai agar `boxes[i] == "1"`. Har box ke liye: saari balls wahan laane ke moves (ek ball, ek box aage) ki ginti. O(n).', sig: 'moves_to_each_box(boxes)', one: true,
    sol: c`def moves_to_each_box(boxes):
    n, out = len(boxes), [0] * len(boxes)
    for order in (range(n), range(n - 1, -1, -1)):       # balls from the left, then from the right
        balls = moves = 0
        for i in order:
            moves += balls                               # every ball goes one box further
            out[i] += moves
            balls += boxes[i] == "1"
    return out`, ref: c`def moves_to_each_box(boxes):
    return [sum(abs(i - j) for j, b in enumerate(boxes) if b == "1") for i in range(len(boxes))]`, gen: 'rand_str(R, R.randint(1, 10), "01")', ex: ['moves_to_each_box(\'0000011010\') == [19, 16, 13, 10, 7, 4, 3, 4, 5, 8]', 'moves_to_each_box(\'110000\') == [1, 1, 3, 5, 7, 9]'] }),
  fn({ en: 'n is even, all numbers 1 … limit. A move replaces one number by any number 1 … limit. Return the fewest moves so that all pairs nums[i] + nums[n−1−i] have the **same** sum. (For each pair: how many moves does each possible sum need? Difference array over the sums.)', hi: 'n even, saare numbers 1 … limit. Ek move ek number ko 1 … limit ke kisi number se badalta hai. Kam se kam moves return karo ki saare pairs nums[i] + nums[n−1−i] ka jod **same** ho. (Har pair: har mumkin jod ko kitne moves? Jodon par difference array.)', sig: 'same_pair_sums(nums, limit)',
    sol: c`def same_pair_sums(nums, limit):
    n = len(nums)
    change = [0] * (2 * limit + 2)
    for i in range(n // 2):
        a, b = sorted((nums[i], nums[-1 - i]))
        change[2] += 2                       # any sum: two moves
        change[a + 1] -= 1                   # from a + 1 to b + limit: one move is enough
        change[a + b] -= 1                   # exactly a + b: none
        change[a + b + 1] += 1
        change[b + limit + 1] += 1
    best, now = n, 0
    for s in range(2, 2 * limit + 1):
        now += change[s]
        best = min(best, now)
    return best`, ref: c`def same_pair_sums(nums, limit):
    n = len(nums)
    def cost(a, b, s):
        if a + b == s:
            return 0
        return 1 if 1 <= s - a <= limit or 1 <= s - b <= limit else 2
    return min(sum(cost(nums[i], nums[-1 - i], s) for i in range(n // 2)) for s in range(2, 2 * limit + 1))`, gen: '(lambda l: (rand_list(R, 2 * R.randint(1, 5), 1, l), l))(R.randint(1, 7))', ex: ['same_pair_sums([3, 1, 3, 1, 2, 2, 1, 4, 2, 1], 4) == 3', 'same_pair_sums([5, 7, 4, 1, 2, 1, 7, 1], 7) == 4'] }),
  fn({ en: 'Two lists of numbers 1 … 6. A move changes one number of either list to any value 1 … 6. Return the fewest moves until the sums are equal, or -1.', hi: 'Numbers 1 … 6 ki do lists. Ek move kisi list ke ek number ko 1 … 6 ki kisi value mein badalta hai. Jod barabar hone tak kam se kam moves ya -1 return karo.', sig: 'equal_dice(a, b)',
    sol: c`def equal_dice(a, b):
    if 6 * len(a) < len(b) or 6 * len(b) < len(a):
        return -1
    if sum(a) > sum(b):
        a, b = b, a
    gap = sum(b) - sum(a)
    gains = sorted([6 - x for x in a] + [x - 1 for x in b], reverse=True)       # how much each number can help
    moves = 0
    while gap > 0:
        gap -= gains[moves]
        moves += 1
    return moves`, ref: c`def equal_dice(a, b):
    INF = 99
    def reach(x):
        d = {0: 0}
        for v in x:
            n = {}
            for s, k in d.items():
                for w in range(1, 7):
                    n[s + w] = min(n.get(s + w, INF), k + (w != v))
            d = n
        return d
    p, q = reach(a), reach(b)
    return min((p[s] + q[s] for s in p if s in q), default=-1)`, gen: '(rand_list(R, R.randint(1, 7), 1, 6), rand_list(R, R.randint(1, 7), 1, 6))', ex: ['equal_dice([1, 4, 6, 4, 4, 6, 3], [1, 5, 3, 4, 2, 2, 2]) == 2', 'equal_dice([4, 1, 4, 3], [6, 1, 4, 3]) == 1'] }),
  fn({ en: 'A move adds 2 to one element and subtracts 2 from another. Return the fewest moves to turn `nums` into a rearrangement of `target` (it is possible). (Even and odd numbers separately, each sorted.)', hi: 'Ek move ek element mein 2 jodta aur doosre se 2 ghatata hai. `nums` ko `target` ke kisi rearrangement mein badalne ke kam se kam moves return karo (mumkin hai). (Even aur odd alag, dono sorted.)', sig: 'similar_moves(nums, target)',
    sol: c`def similar_moves(nums, target):
    def key(x):
        return x % 2, x
    pairs = zip(sorted(nums, key=key), sorted(target, key=key))
    return sum(abs(a - b) for a, b in pairs) // 4            # each move repairs 2 above and 2 below`, ref: c`def similar_moves(nums, target):
    t = tuple(sorted(target))
    level, seen, k = {tuple(sorted(nums))}, set(), 0
    while t not in level:
        seen |= level
        new = set()
        for s in level:
            for i in range(len(s)):
                for j in range(len(s)):
                    if i != j:
                        u = list(s)
                        u[i] += 2
                        u[j] -= 2
                        new.add(tuple(sorted(u)))
        level, k = new - seen, k + 1
    return k`, n: 25, gen: '(lambda a, m: (a, (lambda f: f(f, a[:], m))(lambda f, b, k: R.sample(b, len(b)) if k == 0 else (lambda i, j: f(f, [x + 2 * (q == i) - 2 * (q == j) for q, x in enumerate(b)], k - 1))(*R.sample(range(len(b)), 2)))))(rand_list(R, R.randint(2, 4), 8, 15), R.randint(0, 3))', ex: ['similar_moves([13, 13, 12, 13], [13, 11, 13, 14]) == 1', 'similar_moves([11, 14, 10], [15, 14, 6]) == 2'] }),
  fn({ en: 'Cut the row `weights` into k contiguous non-empty bags. A bag costs first + last weight. Return the largest total cost minus the smallest. (Only the cuts matter: each cut between i and i + 1 adds w[i] + w[i+1].)', hi: 'Line `weights` ko k contiguous non-empty bags mein kaato. Bag ka kharcha = pehla + aakhri weight. Sabse bada kul kharcha minus sabse chhota return karo. (Sirf cuts maayne rakhte hain: i aur i + 1 ke beech cut w[i] + w[i+1] jodta hai.)', sig: 'marble_gap(weights, k)',
    sol: c`def marble_gap(weights, k):
    cuts = sorted(a + b for a, b in zip(weights, weights[1:]))
    return sum(cuts[len(cuts) - k + 1:]) - sum(cuts[:k - 1])`, ref: c`def marble_gap(weights, k):
    from itertools import combinations
    n, vals = len(weights), []
    for cs in combinations(range(1, n), k - 1):
        b = [0, *cs, n]
        vals.append(sum(weights[x] + weights[y - 1] for x, y in zip(b, b[1:])))
    return max(vals) - min(vals)`, gen: '(lambda n: (rand_list(R, n, 1, 20), R.randint(1, n)))(R.randint(1, 8))', ex: ['marble_gap([3, 17, 14, 18, 16, 12, 14, 11], 7) == 14', 'marble_gap([17, 11, 17, 4, 16, 8], 1) == 0'] }),
  fn({ en: '`rolls` of a die with k faces. Return the length of the shortest sequence of rolls that is **not** a subsequence of `rolls`. (Each time all k faces have appeared, every sequence can be one longer.)', hi: 'k faces wale die ke `rolls`. Sabse chhoti roll sequence ki length return karo jo `rolls` ki subsequence **nahi** hai. (Har baar jab saare k faces aa jaayein, har sequence ek lambi ho sakti hai.)', sig: 'impossible_rolls(rolls, k)',
    sol: c`def impossible_rolls(rolls, k):
    seen, length = set(), 1
    for x in rolls:
        seen.add(x)
        if len(seen) == k:
            length += 1
            seen.clear()
    return length`, ref: c`def impossible_rolls(rolls, k):
    from itertools import product
    def sub(q):
        it = iter(rolls)
        return all(x in it for x in q)
    n = 1
    while all(sub(q) for q in product(range(1, k + 1), repeat=n)):
        n += 1
    return n`, n: 25, gen: '(lambda k: (rand_list(R, R.randint(1, 12), 1, k), k))(R.randint(1, 3))', ex: ['impossible_rolls([1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1], 1) == 13', 'impossible_rolls([1, 3, 2, 2, 2, 3, 2], 3) == 2'] }),

  h('Practice: extremes first', 'Practice: pehle kinare'),
  fn({ en: 'n × n grid of 0/1. A move exchanges two neighbouring **rows**. Return the fewest moves until all cells above the main diagonal are 0, or -1.', hi: '0/1 ka n × n grid. Ek move do padosi **rows** badalta hai. Main diagonal ke upar saare cells 0 hone tak kam se kam moves ya -1 return karo.', sig: 'clear_upper(grid)', one: true,
    sol: c`def clear_upper(grid):
    n = len(grid)
    zeros = []                                  # number of zeros at the right end of each row
    for row in grid:
        k = 0
        while k < n and row[n - 1 - k] == 0:
            k += 1
        zeros.append(k)
    moves = 0
    for i in range(n):                          # row i needs n - 1 - i zeros: take the NEAREST row that has them
        j = next((j for j in range(i, n) if zeros[j] >= n - 1 - i), None)
        if j is None:
            return -1
        zeros.insert(i, zeros.pop(j))
        moves += j - i
    return moves`, ref: c`def clear_upper(grid):
    from itertools import permutations
    n, best = len(grid), -1
    for q in permutations(range(n)):
        if all(grid[q[i]][j] == 0 for i in range(n) for j in range(i + 1, n)):
            k = sum(q[i] > q[j] for i in range(n) for j in range(i + 1, n))
            best = k if best == -1 else min(best, k)
    return best`, gen: '(lambda n: R.sample([[1 if (j <= i and R.random() < 0.6) or R.random() < 0.05 else 0 for j in range(n)] for i in range(n)], n))(R.randint(1, 5))', ex: ['clear_upper([[0, 0, 0, 0], [1, 0, 1, 0], [0, 0, 0, 0], [1, 1, 1, 1]]) == 1', 'clear_upper([[0, 0, 0], [1, 1, 0], [1, 0, 1]]) == 0'] }),
  fn({ en: 'You may reorder the **columns** of a 0/1 matrix. Return the largest area of a rectangle of ones.', hi: '0/1 matrix ke **columns** ka kram badal sakte ho. Ones ke rectangle ka sabse bada area return karo.', sig: 'best_column_order(matrix)', one: true,
    sol: c`def best_column_order(matrix):
    height, best = [0] * len(matrix[0]), 0
    for row in matrix:
        height = [h + 1 if x else 0 for h, x in zip(height, row)]     # ones above each other, ending here
        for width, h in enumerate(sorted(height, reverse=True), 1):
            best = max(best, width * h)
    return best`, ref: c`def best_column_order(matrix):
    R, best = len(matrix), 0
    for a in range(R):
        for b in range(a, R):
            best = max(best, (b - a + 1) * sum(all(matrix[r][c] for r in range(a, b + 1)) for c in range(len(matrix[0]))))
    return best`, gen: '(lambda r, k: [[R.choice([0, 1, 1]) for _ in range(k)] for _ in range(r)])(R.randint(1, 4), R.randint(1, 5))', ex: ['best_column_order([[0, 0, 1], [1, 0, 0], [1, 1, 1], [1, 1, 0]]) == 4', 'best_column_order([[0, 1], [0, 1], [1, 1]]) == 3'] }),
  fn({ en: 'Three piles a, b, c. A move takes one stone from two **different** non-empty piles (+1 point). Return the largest score.', hi: 'Teen dher a, b, c. Ek move do **alag** non-empty dheron se ek-ek stone leta hai (+1 point). Sabse bada score return karo.', sig: 'stone_score(a, b, c)',
    sol: c`def stone_score(a, b, c):
    total, big = a + b + c, max(a, b, c)
    return min(total // 2, total - big)       # either everything is paired, or the big pile is left over`, ref: c`def stone_score(a, b, c):
    q, k = sorted((a, b, c)), 0
    while q[1]:
        q[1] -= 1
        q[2] -= 1
        k += 1
        q.sort()
    return k`, gen: '(R.randint(1, 12), R.randint(1, 12), R.randint(1, 12))', ex: ['stone_score(10, 12, 10) == 16', 'stone_score(10, 10, 11) == 15'] }),
  fn({ en: 'You may replace a triplet by the place-wise maximum of itself and another one. Can `target` appear among the triplets?', hi: 'Kisi triplet ko uske aur doosre ke jagah-wise max se badal sakte ho. Kya `target` triplets mein aa sakta hai?', sig: 'can_build_triplet(triplets, target)',
    sol: c`def can_build_triplet(triplets, target):
    best = [0, 0, 0]
    for t in triplets:
        if all(x <= y for x, y in zip(t, target)):      # a triplet that is too large anywhere spoils everything
            best = [max(x, y) for x, y in zip(best, t)]
    return best == target`, ref: c`def can_build_triplet(triplets, target):
    from itertools import combinations
    return any(all(max(t[i] for t in c) == target[i] for i in range(3)) for k in range(1, len(triplets) + 1) for c in combinations(triplets, k))`, gen: '([[R.randint(1, 4) for _ in range(3)] for _ in range(R.randint(1, 6))], [R.randint(1, 4) for _ in range(3)])', ex: ['can_build_triplet([[2, 2, 1], [2, 3, 4], [2, 1, 1]], [2, 3, 4]) is True', 'can_build_triplet([[2, 1, 3]], [2, 4, 2]) is False'] }),
  fn({ en: 'Monster i is `dist[i]` km away and comes with `speed[i]` km per minute. You shoot one at minute 0, 1, 2, …; if one arrives (also exactly at the minute of a shot) you lose. How many can you shoot?', hi: 'Monster i `dist[i]` km door hai aur `speed[i]` km per minute aata hai. Tum minute 0, 1, 2, … par ek ko maarte ho; koi pahunch jaye (theek shot ke minute par bhi) to haar. Kitne maar sakte ho?', sig: 'monsters_shot(dist, speed)',
    sol: c`def monsters_shot(dist, speed):
    arrive = sorted(d / s for d, s in zip(dist, speed))       # the first to arrive must be shot first
    for minute, t in enumerate(arrive):
        if t <= minute:
            return minute
    return len(arrive)`, gen: '(lambda n: (rand_list(R, n, 1, 12), rand_list(R, n, 1, 5)))(R.randint(1, 8))', ex: ['monsters_shot([12, 5, 7, 1, 9, 3, 2], [3, 2, 2, 1, 1, 3, 5]) == 1', 'monsters_shot([6, 3, 8, 8], [3, 1, 5, 4]) == 2'] }),
  fn({ en: 'Write `n` as a sum of as many **different** positive even numbers as possible. Return the sorted list, `[]` if n is odd. Any correct answer with the most numbers is accepted.', hi: '`n` ko zyada se zyada **alag** positive even numbers ke jod mein likho. Sorted list return karo, n odd ho to `[]`. Sabse zyada numbers wala koi bhi sahi jawab chalega.', sig: 'even_parts(n)', one: true, mode: 'lambda g, w, a: isinstance(g, list) and len(g) == len(w) and sum(g) == sum(w) and len(set(g)) == len(g) and all(x > 0 and x % 2 == 0 for x in g)',
    sol: c`def even_parts(n):
    if n % 2:
        return []
    out, x = [], 2
    while n >= x:
        out.append(x)
        n -= x
        x += 2
    out[-1] += n                          # the rest is too small for a new number
    return out`, gen: 'R.randint(1, 80)', cases: '[80, 70]' }),
  fn({ en: 'Distribute the numbers to the fewest groups (any order) so that in each group max − min ≤ k.', hi: 'Numbers ko kam se kam groups (kisi bhi kram) mein baanto ki har group mein max − min ≤ k ho.', sig: 'narrow_groups(nums, k)',
    sol: c`def narrow_groups(nums, k):
    groups, low = 0, None
    for x in sorted(nums):
        if low is None or x - low > k:
            groups, low = groups + 1, x       # the smallest number opens a group and takes all it can
    return groups`, gen: '(rand_list(R, R.randint(1, 10), 1, 30), R.randint(0, 9))', ex: ['narrow_groups([10, 10, 24, 19, 15, 10, 24, 8, 23, 15], 7) == 2', 'narrow_groups([21, 21, 16, 1, 6, 29], 8) == 3'] }),
  fn({ en: 'A move replaces an element by two numbers with the same sum. Return the fewest moves until the array is sorted (not decreasing). Go from right to left; split as evenly as possible.', hi: 'Ek move ek element ko same jod wale do numbers se badalta hai. Array sorted (na ghatne wala) hone tak kam se kam moves return karo. Daayen se baayen chalo; jitna barabar ho sake baanto.', sig: 'split_to_sort(nums)', one: true,
    sol: c`def split_to_sort(nums):
    moves, border = 0, nums[-1]
    for x in reversed(nums):
        parts = -(-x // border)              # every part must be <= border
        moves += parts - 1
        border = x // parts                  # the smallest part, as large as possible
    return moves`, ref: c`def split_to_sort(nums):
    from functools import lru_cache
    @lru_cache(None)
    def go(i, border):
        if i < 0:
            return 0
        best = 10 ** 9
        for parts in range(1, nums[i] + 1):
            if -(-nums[i] // parts) <= border:
                best = min(best, parts - 1 + go(i - 1, nums[i] // parts))
        return best
    return go(len(nums) - 1, 10 ** 9)`, gen: 'rand_list(R, R.randint(1, 6), 1, 14)', ex: ['split_to_sort([12, 10, 11, 2, 14, 4]) == 28', 'split_to_sort([1, 10, 14, 13, 3, 13]) == 14'] }),
  fn({ en: 'Transaction `[cost, back]`: you need `cost` to do it, afterwards you get `back`. Return the smallest starting money with which **every** order of all transactions works.', hi: 'Transaction `[cost, back]`: karne ke liye `cost` chahiye, baad mein `back` milta hai. Sabse kam shuruaati paisa return karo jisse saare transactions ka **har** kram chale.', sig: 'safe_start_money(transactions)', one: true,
    sol: c`def safe_start_money(transactions):
    loss = sum(max(0, a - b) for a, b in transactions)
    best = 0
    for cost, back in transactions:           # worst case: all losing ones first, this one at the most expensive moment
        others = loss - max(0, cost - back)
        best = max(best, others + cost)
    return best`, ref: c`def safe_start_money(transactions):
    from itertools import permutations
    worst = 0
    for q in permutations(transactions):
        have = 0
        for a, b in q:
            worst = max(worst, a - have)
            have += b - a
    return worst`, gen: '[[R.randint(0, 9), R.randint(0, 9)] for _ in range(R.randint(1, 6))]', ex: ['safe_start_money([[6, 7], [1, 3], [7, 4], [0, 9], [1, 8], [3, 8]]) == 9', 'safe_start_money([[5, 0], [3, 9], [6, 4]]) == 11'] }),
  fn({ en: 'Task `[start, end, d]` must run for d whole seconds within [start, end] (both included, not necessarily in one piece). The computer can run any number of tasks at the same time. Return the fewest seconds it must be switched on. (Sort by the end; switch on as **late** as possible.)', hi: 'Task `[start, end, d]` ko [start, end] (dono shaamil) mein d poore seconds chalna hai (ek saath zaroori nahi). Computer ek saath kitne bhi tasks chala sakta hai. Kam se kam kitne seconds on rakhna hoga? (End se sort; jitni **der** se ho sake on karo.)', sig: 'seconds_on(tasks)', one: true,
    sol: c`def seconds_on(tasks):
    on = set()
    for start, end, d in sorted(tasks, key=lambda t: t[1]):
        d -= sum(start <= t <= end for t in on)            # seconds that are used anyway
        t = end
        while d > 0:
            if t not in on:
                on.add(t)
                d -= 1
            t -= 1
    return len(on)`, ref: c`def seconds_on(tasks):
    from itertools import combinations
    last = max(t[1] for t in tasks)
    for k in range(last + 1):
        for s in combinations(range(1, last + 1), k):
            if all(sum(a <= x <= b for x in s) >= d for a, b, d in tasks):
                return k`, n: 30, gen: '[(lambda a, b: [a, b, R.randint(1, b - a + 1)])(*sorted([R.randint(1, 9), R.randint(1, 9)])) for _ in range(R.randint(1, 5))]', ex: ['seconds_on([[5, 7, 3], [2, 4, 2], [1, 1, 1], [4, 9, 1]]) == 6', 'seconds_on([[7, 9, 2], [8, 9, 2]]) == 2'] }),
  fn({ en: 'Mouse 1 eats exactly k pieces, mouse 2 the others. Piece i gives `r1[i]` points if mouse 1 eats it, `r2[i]` if mouse 2 does. Return the most points.', hi: 'Mouse 1 theek k tukde khata hai, mouse 2 baaki. Tukda i mouse 1 khaye to `r1[i]` points, mouse 2 khaye to `r2[i]`. Sabse zyada points return karo.', sig: 'cheese_points(r1, r2, k)',
    sol: c`def cheese_points(r1, r2, k):
    gain = sorted((a - b for a, b in zip(r1, r2)), reverse=True)     # what do we win by giving it to mouse 1?
    return sum(r2) + sum(gain[:k])`, ref: c`def cheese_points(r1, r2, k):
    from itertools import combinations
    n = len(r1)
    return max(sum(r1[i] if i in s else r2[i] for i in range(n)) for s in combinations(range(n), k))`, gen: '(lambda n: (rand_list(R, n, 1, 9), rand_list(R, n, 1, 9), R.randint(0, n)))(R.randint(1, 7))', ex: ['cheese_points([1, 8, 2, 1, 4, 6, 3], [7, 1, 6, 6, 9, 9, 8], 0) == 46', 'cheese_points([5, 9, 7], [2, 7, 6], 0) == 15'] }),
  fn({ en: 'You have x strings "AA", y strings "BB", z strings "AB". Join some of them so that neither "AAA" nor "BBB" occurs. Return the largest length.', hi: 'x strings "AA", y strings "BB", z strings "AB" hain. Kuch ko jodo ki "AAA" ya "BBB" kahin na aaye. Sabse badi length return karo.', sig: 'longest_mixed(x, y, z)',
    sol: c`def longest_mixed(x, y, z):
    few = min(x, y)
    return 2 * (2 * few + (x != y) + z)       # AA BB AA … alternate; every AB fits in without harm`, ref: c`def longest_mixed(x, y, z):
    from functools import lru_cache
    @lru_cache(None)
    def go(a, b, c, last):
        best = 0
        if a and last != "AA":
            best = max(best, 2 + go(a - 1, b, c, "AA"))
        if b and last not in ("BB", "AB"):
            best = max(best, 2 + go(a, b - 1, c, "BB"))
        if c and last != "AA":
            best = max(best, 2 + go(a, b, c - 1, "AB"))
        return best
    return go(x, y, z, "")`, gen: '(R.randint(1, 4), R.randint(1, 4), R.randint(1, 4))', ex: ['longest_mixed(1, 3, 4) == 14', 'longest_mixed(3, 4, 3) == 20'] }),
  prog({ en: '**Largest number of films.** Read n, then n lines `start end`. A film may begin when another ends. Print how many films can be watched completely, by one person.', hi: '**Sabse zyada films.** n padho, phir n lines `start end`. Ek film khatam hote hi doosri shuru ho sakti hai. Ek insaan kitni films poori dekh sakta hai, print karo.',
    sol: c`films = [tuple(map(int, input().split())) for _ in range(int(input()))]
count, free_from = 0, float("-inf")
for start, end in sorted(films, key=lambda f: f[1]):       # the film that ends first leaves the most time
    if start >= free_from:
        count += 1
        free_from = end
print(count)`, inputs: ['4\n1 4\n3 5\n5 6\n4 7'], gen: '(lambda n: f"{n}\\n" + "\\n".join("{} {}".format(a, a + R.randint(1, 9)) for a in rand_list(R, n, 1, 20)))(R.randint(1, 8))' }),
  prog({ en: '**Tailor with deadlines** (scheduling classic). Read n, then n lines `minutes deadline`. One tailor sews the orders one after another without a break, from time 0. An order that is finished at time f is `max(0, f − deadline)` minutes late. Choose the order of work so that the **largest** lateness is as small as possible; print it. (Which order survives an exchange argument?)', hi: '**Deadline wala darzi** (scheduling classic). n, phir n lines `minutes deadline` padho. Ek darzi time 0 se bina ruke ek ke baad ek order silta hai. Time f par poora hua order `max(0, f − deadline)` minute late. Kaam ka aisa kram chuno ki **sabse badi** deri kam se kam ho; use print karo. (Kaunsa kram exchange argument mein tikta hai?)',
    sol: c`orders = [tuple(map(int, input().split())) for _ in range(int(input()))]
clock = worst = 0
for minutes, deadline in sorted(orders, key=lambda o: o[1]):        # the earliest deadline first
    clock += minutes
    worst = max(worst, clock - deadline)
print(worst)`, inputs: ['4\n3 6\n2 3\n4 9\n1 20', '2\n5 4\n2 1'], gen: '(lambda n: f"{n}\\n" + "\\n".join(f"{R.randint(1, 6)} {R.randint(1, 15)}" for _ in range(n)))(R.randint(1, 7))' }),
);
