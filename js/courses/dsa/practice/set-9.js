// DSA › Practice sets › Set 9: recent contests. Tasks in our own words.
import { c, p, h, tip, quiz, mcq, fn, cls, lesson } from '../kit.js';

export default lesson('set-9', 'Practice set 9: newest problems', 'Practice set 9: sabse naye problems',
  p(`The last practice set, with the newest kinds of contest problems. By now most of them should look like old friends in a new coat.

**Play a contest with yourself.** Choose four problems by chance (two from the first half, two from the second), set the clock to 90 minutes, and write no code before you have said for each: *input size → running time I need → tool*.

| n | What is fast enough (Python, about 2 s) |
|---|---|
| ≤ 10 | n! |
| ≤ 20 | 2ⁿ |
| ≤ 300 | n³ |
| ≤ 3000 | n² |
| ≤ 10⁵ – 10⁶ | n log n, n |
| ≥ 10⁹ | log n, √n or a formula |`,
    `Aakhri practice set, sabse naye tarah ke contest problems ke saath. Ab tak inme se zyadatar naye kapdon mein purane dost lagne chahiye.

**Khud ke saath contest khelo.** Chaar problems random chuno (do pehle aadhe se, do doosre se), ghadi 90 minute par, aur code tab tak nahi jab tak har ek ke liye bolo: *input size → chahiye wala running time → tool*.

| n | Kya kaafi tez hai (Python, lagbhag 2 s) |
|---|---|
| ≤ 10 | n! |
| ≤ 20 | 2ⁿ |
| ≤ 300 | n³ |
| ≤ 3000 | n² |
| ≤ 10⁵ – 10⁶ | n log n, n |
| ≥ 10⁹ | log n, √n ya formula |`),
  quiz(
    mcq('n ≤ 100 000 and queries ≤ 100 000. O(n · queries) = 10¹⁰. What do you look for?', 'n ≤ 100 000 aur queries ≤ 100 000. O(n · queries) = 10¹⁰. Kya dhoondhoge?', [['Preparation once (sorting, prefix sums, a tree), then fast answers', 'Ek baar taiyaari (sorting, prefix sums, tree), phir tez jawab'], ['A faster computer', 'Tez computer'], ['Recursion', 'Recursion']], 0, 'O((n + q) log n).', 'O((n + q) log n).'),
  ),

  h('First half', 'Pehla aadha'),
  fn({ en: 'Two words are similar if they use the same set of letters. Count the pairs i < j.', hi: 'Do words similar hain agar letters ka same set use karein. Pairs i < j gino.', sig: 'similar_words(words)', one: true,
    sol: c`from collections import Counter

def similar_words(words):
    return sum(k * (k - 1) // 2 for k in Counter(frozenset(w) for w in words).values())`, ref: c`def similar_words(words):
    n = len(words)
    return sum(set(words[i]) == set(words[j]) for i in range(n) for j in range(i))`, gen: '[rand_str(R, R.randint(1, 4), "abc") for _ in range(R.randint(1, 8))]', ex: ['similar_words([\'cac\', \'cacb\', \'acba\', \'bcab\', \'babc\', \'bb\']) == 6', 'similar_words([\'b\', \'cccc\', \'bab\', \'b\']) == 1'] }),
  fn({ en: 'Ring of words, start at index `start`; one step goes to the next or previous. Fewest steps to `goal`, or −1.', hi: 'Words ki ring, index `start` se; ek kadam agle ya pichhle par. `goal` tak kam se kam kadam ya −1.', sig: 'ring_search(words, goal, start)',
    sol: c`def ring_search(words, goal, start):
    n = len(words)
    return min((min(abs(i - start), n - abs(i - start)) for i, w in enumerate(words) if w == goal), default=-1)`, ref: c`def ring_search(words, goal, start):
    n = len(words)
    for d in range(n):
        if words[(start + d) % n] == goal or words[(start - d) % n] == goal:
            return d
    return -1`, gen: '(lambda n: ([R.choice("abcd") for _ in range(n)], R.choice("abcd"), R.randrange(n)))(R.randint(1, 9))', ex: ['ring_search([\'a\', \'c\', \'d\', \'b\', \'a\', \'a\', \'b\'], \'d\', 3) == 1', 'ring_search([\'a\', \'d\', \'d\'], \'b\', 1) == -1'] }),
  fn({ en: 'Stones at rising places, first 0. The frog jumps from the first to the last **and back**, each stone at most once (except the first and last). Smallest possible longest jump?', hi: 'Badhti jagahon par patthar, pehla 0. Mendhak pehle se aakhri **aur wapas**, har patthar zyada se zyada ek baar (pehla aur aakhri chhodkar). Sabse lambi jump kam se kam kitni?', sig: 'double_crossing(stones)', one: true,
    sol: c`def double_crossing(stones):
    # one way over the even stones, the other over the odd ones
    return max([stones[1] - stones[0]] + [b - a for a, b in zip(stones, stones[2:])])`, ref: c`def double_crossing(stones):
    n = len(stones)
    b = None
    for m in range(1 << max(0, n - 2)):
        p = [0] + [i for i in range(1, n - 1) if m >> i - 1 & 1] + [n - 1]
        q = [0] + [i for i in range(1, n - 1) if not m >> i - 1 & 1] + [n - 1]
        t = max(stones[y] - stones[x] for r in (p, q) for x, y in zip(r, r[1:]))
        b = t if b is None else min(b, t)
    return b`, gen: '[0] + sorted(R.sample(range(1, 40), R.randint(1, 8)))', ex: ['double_crossing([0, 11, 12, 17, 18, 23, 25, 28, 34]) == 12', 'double_crossing([0, 3, 6, 8, 10, 28, 35]) == 25'] }),
  fn({ en: '1 = my fort, 0 = enemy fort, −1 = empty. The army marches from one of my forts in a line over enemy forts only to an **empty** place. Return the most enemy forts on such a march.', hi: '1 = mera qila, 0 = dushman ka, −1 = khaali. Sena mere kisi qile se seedhi line mein sirf dushman qilon ke upar se **khaali** jagah tak jaati hai. Zyada se zyada dushman qile return karo.', sig: 'most_captured(forts)', one: true,
    sol: c`def most_captured(forts):
    best, last = 0, None                               # last: index of the last place that isn't 0
    for i, x in enumerate(forts):
        if x:
            if last is not None and forts[last] == -x:
                best = max(best, i - last - 1)
            last = i
    return best`, ref: c`def most_captured(forts):
    n, b = len(forts), 0
    for i in range(n):
        for j in range(n):
            if forts[i] == 1 and forts[j] == -1:
                a, z = sorted((i, j))
                if not any(forts[a + 1:z]):
                    b = max(b, z - a - 1)
    return b`, gen: 'rand_list(R, R.randint(1, 10), -1, 1)', ex: ['most_captured([0, -1, -1, 1, 1, -1, -1, 1, 0, -1]) == 1', 'most_captured([-1, 1, 0, 1, 0, 1, 1, 0]) == 0'] }),
  fn({ en: 'n monkeys on the n corners of a polygon; each moves to a neighbouring corner at the same time. In how many ways do at least two meet (corner or edge), mod 10⁹ + 7? n up to 10⁹.', hi: 'Polygon ke n konon par n bandar; sab ek saath padosi kone par jaate hain. Kitne tareekon mein kam se kam do milte hain (kona ya edge), mod 10⁹ + 7? n 10⁹ tak.', sig: 'monkey_meetings(n)', one: true,
    sol: c`def monkey_meetings(n):
    MOD = 10 ** 9 + 7
    return (pow(2, n, MOD) - 2) % MOD                   # only "all left" and "all right" are peaceful`, ref: c`def monkey_meetings(n):
    from itertools import product
    t = 0
    for q in product((1, -1), repeat=n):
        to = [(i + d) % n for i, d in enumerate(q)]
        t += len(set(to)) < n or any(to[to[i]] == i for i in range(n))
    return t`, cases: '[3, 4, 5, 6, 7, 8]', ex: ['monkey_meetings(3) == 6', 'monkey_meetings(4) == 14'] }),
  fn({ en: 'Choose different numbers from 1 … n, none from `banned`, with a sum ≤ `limit`. The most numbers?', hi: '1 … n se alag numbers chuno, `banned` se koi nahi, jod ≤ `limit`. Zyada se zyada kitne?', sig: 'pick_small(banned, n, limit)',
    sol: c`def pick_small(banned, n, limit):
    banned, count = set(banned), 0
    for x in range(1, n + 1):
        if x > limit:
            break
        if x not in banned:
            limit -= x
            count += 1
    return count`, ref: c`def pick_small(banned, n, limit):
    q = [x for x in range(1, n + 1) if x not in banned]
    return max(m.bit_count() for m in range(1 << len(q)) if sum(x for i, x in enumerate(q) if m >> i & 1) <= limit)`, gen: '(rand_list(R, R.randint(1, 5), 1, 9), R.randint(1, 9), R.randint(1, 40))', ex: ['pick_small([9, 1, 3, 5, 7], 6, 39) == 3', 'pick_small([3, 2, 3, 1, 3], 2, 35) == 0'] }),
  fn({ en: 'Order the numbers so that as many beginnings as possible have a positive sum. Return this number.', hi: 'Numbers ko aise kram mein rakho ki zyada se zyada shuruaaton ka jod positive ho. Ye ginti return karo.', sig: 'positive_prefixes(nums)', one: true,
    sol: c`def positive_prefixes(nums):
    total = count = 0
    for x in sorted(nums, reverse=True):
        total += x
        if total <= 0:
            break
        count += 1
    return count`, ref: c`def positive_prefixes(nums):
    from itertools import permutations, accumulate
    return max(sum(x > 0 for x in accumulate(q)) for q in permutations(nums))`, n: 30, gen: 'rand_list(R, R.randint(1, 6), -5, 5)', ex: ['positive_prefixes([-5, 1, -4, -4, 4, -2]) == 3', 'positive_prefixes([-1, -3, -4, 0, -4, -1]) == 0'] }),
  fn({ en: 'Balanced: first zeros, then equally many ones. Return the length of the longest balanced substring.', hi: 'Balanced: pehle zeros, phir utne hi ones. Sabse lambe balanced substring ki length return karo.', sig: 'zeros_then_ones(s)', one: true,
    sol: c`def zeros_then_ones(s):
    zeros = ones = best = 0
    for ch in s:
        if ch == "0":
            if ones:                                    # a new block begins
                zeros = ones = 0
            zeros += 1
        else:
            ones += 1
            best = max(best, 2 * min(zeros, ones))
    return best`, ref: c`def zeros_then_ones(s):
    return next(2 * k for k in range(len(s), -1, -1) if "0" * k + "1" * k in s)`, gen: 'rand_str(R, R.randint(1, 14), "01")', ex: ['zeros_then_ones(\'10101011111100\') == 2', 'zeros_then_ones(\'00100011000010\') == 4'] }),
  fn({ en: 'Two orders a and b of 1 … n. For each i: how many numbers occur in the first i + 1 places of **both**?', hi: '1 … n ke do kram a aur b. Har i ke liye: **dono** ki pehli i + 1 jagahon mein kitne numbers common?', sig: 'common_prefix_counts(a, b)',
    sol: c`def common_prefix_counts(a, b):
    seen, count, out = set(), 0, []
    for pair in zip(a, b):
        for x in pair:
            if x in seen:
                count += 1                             # seen in the other list before
            seen.add(x)
        out.append(count)
    return out`, ref: c`def common_prefix_counts(a, b):
    return [len(set(a[:i + 1]) & set(b[:i + 1])) for i in range(len(a))]`, gen: '(lambda n: (R.sample(range(1, n + 1), n), R.sample(range(1, n + 1), n)))(R.randint(1, 8))', ex: ['common_prefix_counts([4, 1, 2, 5, 3], [5, 1, 3, 4, 2]) == [0, 1, 1, 3, 5]', 'common_prefix_counts([3, 2, 1], [1, 2, 3]) == [0, 1, 3]'] }),
  fn({ en: '`derived[i]` = original[i] ^ original[i + 1], the last one with the first. Can such a list of 0/1 exist?', hi: '`derived[i]` = original[i] ^ original[i + 1], aakhri pehle ke saath. Kya aisi 0/1 list ho sakti hai?', sig: 'has_original(derived)', one: true,
    sol: c`def has_original(derived):
    return sum(derived) % 2 == 0                       # every original bit is used twice`, ref: c`def has_original(derived):
    from itertools import product
    n = len(derived)
    return any(all(q[i] ^ q[(i + 1) % n] == derived[i] for i in range(n)) for q in product((0, 1), repeat=n))`, gen: 'rand_list(R, R.randint(1, 8), 0, 1)', ex: ['has_original([1, 1, 0, 1, 1, 1, 1, 1]) is False', 'has_original([1, 0, 1, 0, 1, 1, 0]) is True'] }),
  fn({ en: 'Digits. Longest substring with **at most one** pair of equal neighbours?', hi: 'Digits. **Zyada se zyada ek** barabar padosi pair wala sabse lamba substring?', sig: 'one_repeat(s)', one: true,
    sol: c`def one_repeat(s):
    start = pair = best = 0                            # pair: beginning of the second digit of the last pair
    for i in range(len(s)):
        if i and s[i] == s[i - 1]:
            if pair:
                start = pair
            pair = i
        best = max(best, i - start + 1)
    return best`, ref: c`def one_repeat(s):
    n = len(s)
    return max(j - i for i in range(n) for j in range(i + 1, n + 1) if sum(s[k] == s[k + 1] for k in range(i, j - 1)) <= 1)`, gen: 'rand_str(R, R.randint(1, 12), "123" if R.random() < .5 else "12")', ex: ['one_repeat(\'313212313322\') == 11', 'one_repeat(\'232112131221\') == 10'] }),
  fn({ en: 'Subarray x, x + 1, x, x + 1, … with length ≥ 2. Return the longest length or −1.', hi: 'Subarray x, x + 1, x, x + 1, …, length ≥ 2. Sabse lambi length ya −1 return karo.', sig: 'up_down_run(nums)', one: true,
    sol: c`def up_down_run(nums):
    best, run = -1, 1
    for i in range(1, len(nums)):
        d = nums[i] - nums[i - 1]
        if run > 1 and d == nums[i - 2] - nums[i - 1]:
            run += 1                                   # the opposite step of the one before
        else:
            run = 2 if d == 1 else 1
        if run > 1:
            best = max(best, run)
    return best`, ref: c`def up_down_run(nums):
    n = len(nums)
    return max((j - i for i in range(n) for j in range(i + 2, n + 1) if all(nums[k] == nums[i] + (k - i) % 2 for k in range(i, j))), default=-1)`, gen: 'rand_list(R, R.randint(2, 11), 1, 3)', ex: ['up_down_run([1, 2, 1, 3, 1, 2, 2, 1, 2, 3, 1]) == 3', 'up_down_run([1, 1, 1, 3, 3, 2, 1, 1]) == -1'] }),
  fn({ en: 'If nums[i] ≤ nums[i + 1], both may be merged into their sum. Return the largest value that is possible.', hi: 'nums[i] ≤ nums[i + 1] ho to dono apne jod mein mil sakte hain. Sabse badi mumkin value return karo.', sig: 'merged_giant(nums)', one: true,
    sol: c`def merged_giant(nums):
    here = best = 0
    for x in reversed(nums):                            # from the right: the right one is as large as possible
        here = here + x if x <= here else x
        best = max(best, here)
    return best`, ref: c`def merged_giant(nums):
    seen, st, b = set(), [tuple(nums)], 0
    while st:
        t = st.pop()
        if t in seen:
            continue
        seen.add(t)
        b = max(b, max(t))
        for i in range(len(t) - 1):
            if t[i] <= t[i + 1]:
                st.append(t[:i] + (t[i] + t[i + 1],) + t[i + 2:])
    return b`, n: 30, gen: 'rand_list(R, R.randint(1, 7), 1, 9)', ex: ['merged_giant([7, 8, 5, 6, 4, 6, 2]) == 36', 'merged_giant([3, 8, 8, 3, 6, 2, 3]) == 28'] }),
  fn({ en: 'Complete: the subarray has as many different values as the whole list. Count them. O(n).', hi: 'Complete: subarray mein poori list jitni alag values. Gino. O(n).', sig: 'complete_windows(nums)', one: true,
    sol: c`def complete_windows(nums):
    goal, count, i, total = len(set(nums)), {}, 0, 0
    for x in nums:
        count[x] = count.get(x, 0) + 1
        while len(count) == goal:
            count[nums[i]] -= 1
            if count[nums[i]] == 0:
                del count[nums[i]]
            i += 1
        total += i                                      # all starts before i are complete
    return total`, ref: c`def complete_windows(nums):
    n, k = len(nums), len(set(nums))
    return sum(len(set(nums[i:j])) == k for i in range(n) for j in range(i + 1, n + 1))`, gen: 'rand_list(R, R.randint(1, 10), 1, 4)', ex: ['complete_windows([3, 4, 2, 4, 1, 4, 3, 4, 3, 3]) == 14', 'complete_windows([4, 1, 1, 2, 3, 1, 4, 3]) == 10'] }),

  h('Second half', 'Doosra aadha'),
  fn({ en: 'Perfect binary tree, vertices 1 … n, children 2i and 2i + 1; `cost[i − 1]`. You may raise any cost by 1. Fewest raises until all ways root → leaf cost the same?', hi: 'Perfect binary tree, vertices 1 … n, bachche 2i aur 2i + 1; `cost[i − 1]`. Koi bhi kharcha 1 badha sakte ho. Saare root → leaf raaste barabar hone tak kam se kam badhaav?', sig: 'even_paths(n, cost)',
    sol: c`def even_paths(n, cost):
    cost, raises = cost[:], 0
    for i in range(n // 2 - 1, -1, -1):                # from the bottom: make each pair of children equal
        a, b = cost[2 * i + 1], cost[2 * i + 2]
        raises += abs(a - b)
        cost[i] += max(a, b)                            # now: cost of the way from here down
    return raises`, ref: c`def even_paths(n, cost):
    def go(i):
        if i >= n:
            return 0, 0
        (a, x), (b, y) = go(2 * i + 1), go(2 * i + 2)
        return cost[i] + max(a, b), x + y + abs(a - b)
    return go(0)[1]`, gen: '(lambda n: (n, rand_list(R, n, 1, 9)))(R.choice([3, 7, 15]))', ex: ['even_paths(15, [6, 5, 6, 3, 7, 9, 4, 8, 8, 1, 1, 1, 1, 2, 1]) == 8', 'even_paths(7, [6, 4, 6, 2, 6, 3, 8]) == 13'] }),
  fn({ en: 'n uncoloured (0) places. Query `[i, c]`: paint place i with colour c. After each query: the number of neighbours with equal colour (not 0). O(1) per query.', hi: 'n bina rang (0) jagahein. Query `[i, c]`: jagah i ko rang c. Har query ke baad: barabar rang (0 nahi) wale padosi pairs ki ginti. Har query O(1).', sig: 'equal_neighbours(n, queries)',
    sol: c`def equal_neighbours(n, queries):
    colour, count, out = [0] * (n + 2), 0, []           # a border on both sides
    for i, c in queries:
        i += 1
        near = (colour[i - 1], colour[i + 1])
        if colour[i]:
            count -= near.count(colour[i])
        colour[i] = c
        count += near.count(c)
        out.append(count)
    return out`, ref: c`def equal_neighbours(n, queries):
    a, o = [0] * n, []
    for i, c in queries:
        a[i] = c
        o.append(sum(x == y != 0 for x, y in zip(a, a[1:])))
    return o`, gen: '(lambda n: (n, [[R.randrange(n), R.randint(1, 2)] for _ in range(R.randint(1, 9))]))(R.randint(1, 5))', ex: ['equal_neighbours(1, [[0, 2], [0, 1], [0, 1], [0, 2]]) == [0, 0, 0, 0]', 'equal_neighbours(1, [[0, 1], [0, 2]]) == [0, 0]'] }),
  fn({ en: 'List of 0/1. In how many ways can it be cut into pieces with **exactly one** 1 each, mod 10⁹ + 7?', hi: '0/1 ki list. **Theek ek** 1 wale tukdon mein kitne tareekon se kat sakti hai, mod 10⁹ + 7?', sig: 'one_each(nums)', one: true,
    sol: c`def one_each(nums):
    places = [i for i, x in enumerate(nums) if x]
    if not places:
        return 0
    ways = 1
    for a, b in zip(places, places[1:]):                # the cut lies somewhere between two neighbouring ones
        ways = ways * (b - a) % (10 ** 9 + 7)
    return ways`, ref: c`def one_each(nums):
    def go(i):
        if i == len(nums):
            return 1
        return sum(go(j) for j in range(i + 1, len(nums) + 1) if sum(nums[i:j]) == 1)
    return go(0) % (10 ** 9 + 7)`, gen: 'rand_list(R, R.randint(1, 10), 0, 1)', ex: ['one_each([1, 0, 1, 0, 0, 1, 0, 1, 1, 0]) == 12', 'one_each([0, 1, 1, 1, 1, 0, 0, 0]) == 1'] }),
  fn({ en: 'Cut the binary string into as few pieces as possible, each a power of 5 in binary without leading zeros; or −1. (Length ≤ 15.)', hi: 'Binary string ko kam se kam tukdon mein kaato, har ek binary mein 5 ki power, aage zero nahi; ya −1. (Length ≤ 15.)', sig: 'five_pieces(s)', one: true,
    sol: c`def five_pieces(s):
    powers = {bin(5 ** k)[2:] for k in range(8)}
    INF = float("inf")
    best = [0] + [INF] * len(s)
    for i in range(1, len(s) + 1):
        best[i] = min((best[j] + 1 for j in range(i) if s[j:i] in powers), default=INF)
    return best[-1] if best[-1] < INF else -1`, ref: c`def five_pieces(s):
    n, b = len(s), -1
    P = {5 ** k for k in range(8)}
    for m in range(1 << n - 1):
        q, a = [], 0
        for i in range(n):
            if i == n - 1 or m >> i & 1:
                q.append(s[a:i + 1])
                a = i + 1
        if all(x[0] == "1" and int(x, 2) in P for x in q):
            b = len(q) if b < 0 else min(b, len(q))
    return b`, gen: 'R.choice([rand_str(R, R.randint(1, 9), "1011"), "".join(R.choice(["1", "101", "11001"]) for _ in range(R.randint(1, 3)))])', ex: ['five_pieces(\'110011100111001\') == 3', 'five_pieces(\'111111100\') == -1'] }),
  fn({ en: 'One value makes up more than half of the list. Return the smallest i such that this value is also the majority in nums[0 … i] **and** in the rest, or −1.', hi: 'Ek value list ke aadhe se zyada hai. Sabse chhota i return karo jisme wo value nums[0 … i] **aur** baaki dono mein majority ho, ya −1.', sig: 'majority_split(nums)', one: true,
    sol: c`from collections import Counter

def majority_split(nums):
    x, total = Counter(nums).most_common(1)[0]
    n, left = len(nums), 0
    for i, y in enumerate(nums[:-1], 1):
        left += y == x
        if 2 * left > i and 2 * (total - left) > n - i:
            return i - 1
    return -1`, ref: c`def majority_split(nums):
    def m(a):
        return next((x for x in a if 2 * a.count(x) > len(a)), None)
    for i in range(len(nums) - 1):
        a, b = m(nums[:i + 1]), m(nums[i + 1:])
        if a is not None and a == b:
            return i
    return -1`, gen: '(lambda k: R.sample([1] * (k + 1) + rand_list(R, k, 1, 4), 2 * k + 1))(R.randint(0, 5))', ex: ['majority_split([4, 2, 1, 1, 1, 1, 1, 1, 1, 1, 1]) == 4', 'majority_split([1, 4, 1, 1, 1, 1, 1, 1, 2]) == 0'] }),
  fn({ en: 'Split a list again and again into two until all parts have length 1. A split is allowed only if each part has length 1 or a sum ≥ m. Possible? Look for one simple condition.', hi: 'List ko baar-baar do mein baanto jab tak saare hisse length 1 na hon. Split tabhi jab har hissa length 1 ho ya jod ≥ m. Mumkin? Ek aasaan shart dhoondho.', sig: 'can_split(nums, m)',
    sol: c`def can_split(nums, m):
    # the last splits need a pair with sum >= m; around it single ones can be peeled off
    return len(nums) <= 2 or any(a + b >= m for a, b in zip(nums, nums[1:]))`, ref: c`def can_split(nums, m):
    def go(a):
        if len(a) == 1:
            return True
        return any(all(len(q) == 1 or sum(q) >= m for q in (a[:i], a[i:])) and go(a[:i]) and go(a[i:]) for i in range(1, len(a)))
    return go(nums)`, gen: '(rand_list(R, R.randint(1, 7), 1, 5), R.randint(1, 12))', ex: ['can_split([2, 4, 1, 1, 5, 3, 5], 10) is False', 'can_split([2, 4, 4, 1, 4, 4], 7) is True'] }),
  fn({ en: 'Once you may choose places of s and move their letters one forwards (z → a). Can t then be a subsequence of s?', hi: 'Ek baar s ki kuch jagahein chuno aur unke letters ek aage karo (z → a). Kya t phir s ki subsequence ho sakti hai?', sig: 'after_increments(s, t)',
    sol: c`def after_increments(s, t):
    i = 0
    for ch in s:
        if i < len(t) and (ord(t[i]) - ord(ch)) % 26 <= 1:
            i += 1
    return i == len(t)`, ref: c`def after_increments(s, t):
    from itertools import product
    for q in product((0, 1), repeat=len(s)):
        it = iter("".join(chr((ord(x) - 97 + d) % 26 + 97) for x, d in zip(s, q)))
        if all(x in it for x in t):
            return True
    return False`, n: 30, gen: '(rand_str(R, R.randint(1, 7), "abyz"), rand_str(R, R.randint(1, 4), "abyz"))', ex: ['after_increments(\'byabayz\', \'azzy\') is False', 'after_increments(\'azzyazb\', \'aaay\') is True'] }),
  fn({ en: 'Delete as few digits as possible so that the number is divisible by 25 (the empty number counts as 0).', hi: 'Kam se kam digits delete karo taaki number 25 se divide ho (khaali number 0 maana jaata hai).', sig: 'to_twenty_five(num)', one: true,
    sol: c`def to_twenty_five(num):
    n = len(num)
    best = n - ("0" in num)                             # keep only a 0, or nothing
    for end in ("00", "25", "50", "75"):
        j = num.rfind(end[1])
        i = num.rfind(end[0], 0, j) if j > 0 else -1
        if i >= 0:
            best = min(best, n - i - 2)
    return best`, ref: c`def to_twenty_five(num):
    b = len(num)
    for m in range(1, 1 << len(num)):
        q = "".join(ch for i, ch in enumerate(num) if m >> i & 1)
        if int(q) % 25 == 0:
            b = min(b, len(num) - len(q))
    return b`, gen: 'str(R.randint(1, 10 ** R.randint(1, 6)))', ex: ['to_twenty_five(\'913570\') == 1', 'to_twenty_five(\'421437\') == 6'] }),
  fn({ en: 'Endless grid; every second you **must** move to one of the 8 neighbouring cells. Can you be at (fx, fy) after exactly t seconds?', hi: 'Anant grid; har second 8 padosi cells mein se kisi par jaana **zaroori**. Theek t seconds baad (fx, fy) par ho sakte ho?', sig: 'arrive_exactly(sx, sy, fx, fy, t)',
    sol: c`def arrive_exactly(sx, sy, fx, fy, t):
    need = max(abs(sx - fx), abs(sy - fy))
    return t >= need and not (need == 0 and t == 1)`, ref: c`def arrive_exactly(sx, sy, fx, fy, t):
    s = {(sx, sy)}
    for _ in range(t):
        s = {(x + a, y + b) for x, y in s for a in (-1, 0, 1) for b in (-1, 0, 1) if a or b}
    return (fx, fy) in s`, n: 30, gen: '(R.randint(1, 4), R.randint(1, 4), R.randint(1, 5), R.randint(1, 5), R.randint(0, 4))', ex: ['arrive_exactly(4, 2, 1, 2, 0) is False', 'arrive_exactly(2, 4, 1, 2, 3) is True'] }),
  fn({ en: 'Distance of (x1, y1) and (x2, y2): (x1 ^ x2) + (y1 ^ y2). Count the pairs i < j with distance k (≤ 100).', hi: '(x1, y1) aur (x2, y2) ki doori: (x1 ^ x2) + (y1 ^ y2). Doori k (≤ 100) wale pairs i < j gino.', sig: 'xor_distance_pairs(points, k)',
    sol: c`def xor_distance_pairs(points, k):
    seen, pairs = {}, 0
    for x, y in points:
        for a in range(k + 1):                          # x ^ x2 = a and y ^ y2 = k - a
            pairs += seen.get((x ^ a, y ^ k - a), 0)
        seen[x, y] = seen.get((x, y), 0) + 1
    return pairs`, ref: c`def xor_distance_pairs(points, k):
    n = len(points)
    return sum((points[i][0] ^ points[j][0]) + (points[i][1] ^ points[j][1]) == k for i in range(n) for j in range(i))`, gen: '([[R.randint(0, 7), R.randint(0, 7)] for _ in range(R.randint(2, 9))], R.randint(0, 9))', ex: ['xor_distance_pairs([[1, 1], [3, 7], [0, 4], [6, 7], [6, 5]], 6) == 2', 'xor_distance_pairs([[5, 0], [0, 1], [4, 7]], 3) == 0'] }),
  fn({ en: 'Cut the list into pieces so that the **sum** of the ANDs of the pieces is as small as possible; among those cuts, as many pieces as possible. Return the number of pieces.', hi: 'List ko tukdon mein kaato taaki tukdon ke AND ka **jod** sabse kam ho; unme zyada se zyada tukde. Tukdon ki ginti return karo.', sig: 'and_pieces(nums)', one: true,
    sol: c`def and_pieces(nums):
    pieces, here = 0, -1                                # -1 has all bits set
    for x in nums:
        here &= x
        if here == 0:
            pieces, here = pieces + 1, -1
    return max(1, pieces)`, ref: c`def and_pieces(nums):
    n = len(nums)
    o = []
    for m in range(1 << n - 1):
        s, a, k = 0, -1, 0
        for i in range(n):
            a &= nums[i]
            if i == n - 1 or m >> i & 1:
                s, a, k = s + a, -1, k + 1
        o.append((s, -k))
    return -min(o)[1]`, gen: 'rand_list(R, R.randint(1, 9), 0, 7)', ex: ['and_pieces([6, 3, 0, 5, 7, 0, 7, 3, 2]) == 2', 'and_pieces([6, 2, 4, 2, 7, 1, 3, 4]) == 3'] }),
  fn({ en: 'Accesses `[name, "HHMM"]` of one day. An employee is noticeable with at least three accesses within **less than** one hour. Return the sorted names.', hi: 'Ek din ke accesses `[name, "HHMM"]`. Ek ghante se **kam** mein kam se kam teen accesses wala employee. Sorted naam return karo.', sig: 'busy_employees(log)', one: true,
    sol: c`def busy_employees(log):
    times = {}
    for name, t in log:
        times.setdefault(name, []).append(int(t[:2]) * 60 + int(t[2:]))
    return sorted(name for name, row in times.items() if any(b - a < 60 for a, b in zip(sorted(row), sorted(row)[2:])))`, gen: '[[R.choice("ab"), f"{R.randint(8, 10):02}{R.randint(0, 59):02}"] for _ in range(R.randint(1, 10))]', ex: ['busy_employees([[\'a\', \'1005\'], [\'b\', \'1014\'], [\'a\', \'1014\'], [\'a\', \'0933\']]) == [\'a\']', 'busy_employees([[\'b\', \'0952\'], [\'b\', \'1005\']]) == []'] }),
  fn({ en: 'M = the largest number of the whole list. Count the subarrays that contain M at least k times.', hi: 'M = poori list ka sabse bada number. Wo subarrays gino jinme M kam se kam k baar ho.', sig: 'max_k_times(nums, k)',
    sol: c`def max_k_times(nums, k):
    top, places, total = max(nums), [], 0
    for i, x in enumerate(nums):
        if x == top:
            places.append(i)
        if len(places) >= k:
            total += places[-k] + 1                     # the start must not lie behind the k-th last M
    return total`, ref: c`def max_k_times(nums, k):
    n, m = len(nums), max(nums)
    return sum(nums[i:j].count(m) >= k for i in range(n) for j in range(i + 1, n + 1))`, gen: '(rand_list(R, R.randint(1, 10), 1, 3), R.randint(1, 4))', ex: ['max_k_times([1, 3, 3, 1, 1, 2, 2, 2, 3, 3], 1) == 39', 'max_k_times([1, 3, 2, 2, 2, 1, 2], 1) == 12'] }),
  fn({ en: 'Special: all letters equal. Return the length of the longest special substring that occurs at least three times (overlaps count), or −1.', hi: 'Special: saare letters barabar. Kam se kam teen baar aane wale (overlap ginta hai) sabse lambe special substring ki length ya −1.', sig: 'thrice_special(s)', one: true,
    sol: c`from itertools import groupby

def thrice_special(s):
    runs = {}
    for ch, g in groupby(s):
        runs.setdefault(ch, []).append(len(list(g)))
    best = 0
    for row in runs.values():
        a, b, d = sorted(row + [0, 0], reverse=True)[:3]
        # three times in one run; twice in the longest and once in the next; once in each of three
        best = max(best, a - 2, min(a - 1, b), d)
    return best or -1`, ref: c`def thrice_special(s):
    n = len(s)
    return next((k for k in range(n, 0, -1) for ch in set(s) if sum(s[i:i + k] == ch * k for i in range(n - k + 1)) >= 3), -1)`, gen: 'rand_str(R, R.randint(1, 14), "aab")', ex: ['thrice_special(\'aaaaaaaaaaaaaa\') == 12', 'thrice_special(\'abaaaaaaaababa\') == 6'] }),
);
