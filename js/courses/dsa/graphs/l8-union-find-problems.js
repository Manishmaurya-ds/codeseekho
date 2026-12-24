// DSA › Graphs › 8. Union-find problems. Original lesson for CodeSeekho.
import { c, p, h, tip, warn, ex, quiz, mcq, fn, lesson } from '../kit.js';
import { UF } from './l7-union-find.js';

const G = 'rand_graph(R, m=R.randint(0, 7))';

export default lesson('union-find-problems', 'Union-find problems: what are the elements?', 'Union-find problems: elements kya hain?',
  p(`In most of these problems nobody mentions groups. The work is to find out **what the elements are** and **what joins them**. After that the code is always the same.

| Problem | Elements | What joins them |
|---|---|---|
| accounts of the same person | accounts | a common e-mail address |
| numbers with a common factor | numbers **and prime factors** | "p divides x" |
| stones in the same row or column | rows and columns | a stone at (row, column) |
| letters that may be exchanged | places in the string | an allowed pair |
| a field cut by slashes | 4 triangles per cell | no line between them |`,
    `In mein se zyadatar problems mein groups ka naam hi nahi aata. Kaam ye dhoondhna hai ki **elements kya hain** aur **unhe kya jodta hai**. Uske baad code hamesha same.

| Problem | Elements | Kya jodta hai |
|---|---|---|
| ek hi insaan ke accounts | accounts | common e-mail address |
| common factor wale numbers | numbers **aur prime factors** | "p, x ko divide karta hai" |
| same row ya column ke stones | rows aur columns | (row, column) par stone |
| letters jo badle ja sakte hain | string ki jagah | allowed pair |
| slashes se kata khet | har cell ke 4 triangles | beech mein line nahi |`),
  h('Three patterns', 'Teen patterns'),
  p(`**1. Helper elements.** Don't join every pair with a common property (that may be n² pairs). Make the property itself an element and join each thing with its properties. Numbers with prime factors, employees with languages, stones with rows and columns.

**2. Sort, then join (offline).** "Is there a way from a to b that uses only edges shorter than L?", for thousands of questions. Sort the edges by length and the questions by L; before each question add the edges that are allowed by now. Each edge is added only once.

**3. Time backwards.** Union-find can't delete. If things are destroyed step by step, start with the **end** state and go back: a brick that is removed becomes a brick that is put in.`,
    `**1. Helper elements.** Common property wale har pair ko mat jodo (n² pairs ho sakte hain). Property ko hi element banao aur har cheez ko uski properties se jodo. Numbers prime factors se, employees languages se, stones rows aur columns se.

**2. Sort, phir jodo (offline).** "Kya a se b tak aisa raasta hai jisme sirf L se chhoti edges hon?", hazaaron sawaal. Edges length se aur sawaal L se sort karo; har sawaal se pehle ab tak ki allowed edges jodo. Har edge sirf ek baar judti hai.

**3. Time ulta.** Union-find delete nahi kar sakta. Cheezein kadam-kadam tootti hon to **ant** ki state se shuru karke peeche jao: hataya gaya brick lagaya gaya brick ban jaata hai.`),
  ex('Offline questions', 'Offline sawaal', c`roads = [(0, 1, 4), (1, 2, 9), (2, 3, 2), (0, 3, 7), (3, 4, 5)]       # u, v, length
questions = [(0, 2, 8), (0, 2, 6), (0, 4, 10), (2, 4, 6)]              # a, b, limit: all roads shorter than limit

parent = list(range(5))
def find(x):
    while parent[x] != x:
        parent[x] = parent[parent[x]]
        x = parent[x]
    return x

roads.sort(key=lambda r: r[2])
answer, i = [None] * len(questions), 0
for q in sorted(range(len(questions)), key=lambda q: questions[q][2]):
    a, b, limit = questions[q]
    while i < len(roads) and roads[i][2] < limit:
        u, v, length = roads[i]
        parent[find(u)] = find(v)
        print(f"   road {u}-{v} ({length}) added")
        i += 1
    answer[q] = find(a) == find(b)
    print(f"question {q}: {a}->{b} below {limit}: {answer[q]}")
print(answer)`,
    `- The questions are answered in the order of growing limits, but the answers are stored at their original places.
- The set of allowed roads only grows, and growing is exactly what union-find can do.`,
    `- Sawaal badhti limit ke kram mein answer hote hain, par jawab apni asli jagah par rakhe jaate hain.
- Allowed roads ka set sirf badhta hai, aur badhna hi union-find kar sakta hai.`),
  tip(`**Union-find with weights.** You can store in each vertex its relation to the parent, such as "a is 3 times b" or "a is on the other side than b". During find the relations on the way are multiplied (or added). Below, *evaluate division* uses this.`,
    `**Weights wala union-find.** Har vertex mein uske parent se rishta rakh sakte ho, jaise "a, b ka 3 guna" ya "a, b ke doosri taraf". Find ke dauran raaste ke rishte multiply (ya add) hote hain. Neeche *evaluate division* yahi karta hai.`),

  quiz(
    mcq('10⁵ numbers, join all pairs with a common factor > 1. What is the best way?', '10⁵ numbers, common factor > 1 wale saare pairs jodo. Sabse achha tareeka?', [['Join each number with its prime factors', 'Har number ko uske prime factors se jodo'], ['Test the gcd of all pairs', 'Saare pairs ka gcd dekho'], ['Sort the numbers', 'Numbers sort karo']], 0, 'Few prime factors per number instead of 5 · 10⁹ pairs.', '5 · 10⁹ pairs ke bajaye har number ke kuch hi prime factors.'),
    mcq('Edges are deleted one by one, and after each deletion you must give the number of components. What do you do?', 'Edges ek-ek karke delete hoti hain, har delete ke baad components ki ginti chahiye. Kya karoge?', [['Go backwards in time and add the edges', 'Time mein ulta jao aur edges jodo'], ['A DFS after each deletion', 'Har delete ke baad DFS'], ['Delete in the union-find', 'Union-find mein delete karo']], 0, 'All deletions are known beforehand, so the order can be reversed.', 'Saare deletes pehle se pata hain, to kram ulta kar sakte hain.'),
  ),

  h('Practice: strings and words', 'Practice: strings aur shabd'),
  fn({ en: '`a[i]` and `b[i]` are equivalent letters for every i. Replace each letter of `s` by the smallest letter equivalent to it.', hi: 'Har i ke liye `a[i]` aur `b[i]` barabar letters hain. `s` ke har letter ko uske barabar ke sabse chhote letter se badlo.', sig: 'smallest_equal(a, b, s)',
    sol: c`def smallest_equal(a, b, s):
    parent = {ch: ch for ch in a + b + s}

    def find(x):
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x

    for x, y in zip(a, b):
        x, y = find(x), find(y)
        parent[max(x, y)] = min(x, y)            # the smaller letter is always the root
    return "".join(map(find, s))`, ref: c`def smallest_equal(a, b, s):
    m = {ch: ch for ch in a + b + s}
    for _ in m:
        for x, y in zip(a, b):
            m[x] = m[y] = min(m[x], m[y])
    return "".join(m[ch] for ch in s)`, gen: '(lambda n: (rand_str(R, n, "abcdefg"), rand_str(R, n, "abcdefg"), rand_str(R, 6, "abcdefgh")))(R.randint(1, 5))', ex: ['smallest_equal(\'ggaea\', \'fdgfc\', \'acffgf\') == \'aaaaaa\'', 'smallest_equal(\'g\', \'d\', \'ehfgfa\') == \'ehfdfa\''] }),
  fn({ en: 'You may exchange the letters at the places of each pair in `pairs` as often as you like. Return the smallest string that can be reached.', hi: '`pairs` ke har pair ki jagahon ke letters jitni baar chaho badal sakte ho. Jo sabse chhoti string ban sake wo return karo.', sig: 'smallest_by_swaps(s, pairs)',
    sol: c`${UF}

def smallest_by_swaps(s, pairs):
    g, groups = Groups(len(s)), {}
    for a, b in pairs:
        g.union(a, b)
    for i in range(len(s)):
        groups.setdefault(g.find(i), []).append(i)
    out = list(s)
    for places in groups.values():                # inside a group every order is possible
        for i, ch in zip(places, sorted(s[i] for i in places)):
            out[i] = ch
    return "".join(out)`, ref: c`def smallest_by_swaps(s, pairs):
    seen, todo = {s}, [s]
    for t in todo:
        for a, b in pairs:
            u = list(t)
            u[a], u[b] = u[b], u[a]
            u = "".join(u)
            if u not in seen:
                seen.add(u)
                todo.append(u)
    return min(seen)`, gen: '(lambda s: (s, [[R.randrange(len(s)), R.randrange(len(s))] for _ in range(R.randint(0, 4))]))(rand_str(R, R.randint(1, 6), "abcd"))', ex: ['smallest_by_swaps(\'abcc\', [[2, 0], [2, 0], [2, 1], [1, 3]]) == \'abcc\'', 'smallest_by_swaps(\'dc\', [[0, 1], [1, 1]]) == \'cd\''] }),
  fn({ en: 'In `source` you may exchange the places of each pair in `swaps` as often as you like. Return the smallest possible number of places in which it differs from `target`.', hi: '`source` mein `swaps` ke har pair ki jagah jitni baar chaho badal sakte ho. `target` se kam se kam kitni jagah alag reh sakta hai, return karo.', sig: 'least_difference(source, target, swaps)',
    sol: c`from collections import Counter

${UF}

def least_difference(source, target, swaps):
    g, groups = Groups(len(source)), {}
    for a, b in swaps:
        g.union(a, b)
    for i in range(len(source)):
        groups.setdefault(g.find(i), []).append(i)
    left = 0
    for places in groups.values():
        missing = Counter(target[i] for i in places) - Counter(source[i] for i in places)
        left += sum(missing.values())
    return left`, ref: c`def least_difference(source, target, swaps):
    s = tuple(source)
    seen, todo = {s}, [s]
    for t in todo:
        for a, b in swaps:
            u = list(t)
            u[a], u[b] = u[b], u[a]
            if tuple(u) not in seen:
                seen.add(tuple(u))
                todo.append(tuple(u))
    return min(sum(x != y for x, y in zip(t, target)) for t in seen)`, gen: '(lambda n: (rand_list(R, n, 1, 4), rand_list(R, n, 1, 4), [[R.randrange(n), R.randrange(n)] for _ in range(R.randint(0, 4))]))(R.randint(1, 6))', ex: ['least_difference([1, 4, 3], [3, 2, 2], [[1, 0], [2, 0], [1, 2]]) == 2', 'least_difference([1, 1], [1, 2], [[0, 0]]) == 1'] }),
  fn({ en: '`pairs` = similar words; similarity is also passed on (a~b, b~c → a~c). Are the two sentences (lists of words) equally long and similar word by word?', hi: '`pairs` = milte-julte shabd; samanta aage bhi chalti hai (a~b, b~c → a~c). Kya do sentences (shabdon ki lists) barabar lambe aur shabd-dar-shabd milte-julte hain?', sig: 'similar_sentences(s, t, pairs)',
    sol: c`def similar_sentences(s, t, pairs):
    parent = {}

    def find(x):
        while parent.setdefault(x, x) != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x

    for a, b in pairs:
        parent[find(a)] = find(b)
    return len(s) == len(t) and all(find(a) == find(b) for a, b in zip(s, t))`, gen: '(lambda n: ([R.choice("abcdef") for _ in range(n)], [R.choice("abcdef") for _ in range(R.choice([n, n, n, n + 1]))], [[R.choice("abcdef"), R.choice("abcdef")] for _ in range(R.randint(1, 7))]))(R.randint(1, 3))', ex: ['similar_sentences([\'d\', \'d\'], [\'d\', \'a\', \'c\'], [[\'b\', \'d\']]) is False', 'similar_sentences([\'e\'], [\'e\'], [[\'e\', \'c\']]) is True'] }),
  fn({ en: 'Two of the strings (all anagrams of each other) are similar if exchanging at most two letters of one gives the other. Similar strings belong to the same group (also through others). Count the groups.', hi: 'Do strings (sab ek doosre ke anagrams) similar hain agar ek ke zyada se zyada do letters badalne se doosri bane. Similar strings ek group mein (doosron ke zariye bhi). Groups gino.', sig: 'similar_groups(words)', one: true,
    sol: c`${UF}

def similar_groups(words):
    g = Groups(len(words))
    for i in range(len(words)):
        for j in range(i):
            if sum(a != b for a, b in zip(words[i], words[j])) <= 2:
                g.union(i, j)
    return g.count`, gen: '(lambda s: ["".join(R.sample(s, len(s))) for _ in range(R.randint(1, 7))])(list("abcd"))', ex: ['similar_groups([\'dacb\', \'dacb\', \'cabd\', \'dbac\', \'cbad\', \'dcba\']) == 3', 'similar_groups([\'bcda\', \'cdba\', \'adbc\']) == 2'] }),
  fn({ en: '`accounts[i] = [name, mail, mail, …]`. Two accounts belong to the same person if they share an address (the same name alone means nothing). Return the merged accounts `[name, sorted mails…]`, sorted.', hi: '`accounts[i] = [name, mail, mail, …]`. Do accounts ek insaan ke hain agar koi address common ho (sirf same naam ka matlab nahi). Merge kiye accounts `[name, sorted mails…]` sorted return karo.', sig: 'merge_accounts(accounts)', one: true,
    sol: c`${UF}

def merge_accounts(accounts):
    g, owner = Groups(len(accounts)), {}
    for i, (_, *mails) in enumerate(accounts):
        for m in mails:
            g.union(i, owner.setdefault(m, i))       # the first account with this address
    boxes = {}
    for m, i in owner.items():
        boxes.setdefault(g.find(i), []).append(m)
    return sorted([accounts[i][0]] + sorted(mails) for i, mails in boxes.items())`, ref: c`def merge_accounts(accounts):
    groups = []
    for name, *mails in accounts:
        new = set(mails)
        rest = []
        for n, s in groups:
            if s & new:
                new |= s
            else:
                rest.append((n, s))
        groups = rest + [(name, new)]
    return sorted([n] + sorted(s) for n, s in groups)`, gen: '(lambda who: [["PQ"[p]] + R.sample(who[p], R.randint(1, 3)) for p in [R.randint(0, 1) for _ in range(R.randint(1, 6))]])([["a@x", "b@x", "c@x", "d@x"], ["m@y", "n@y", "o@y"]])', ex: ['merge_accounts([[\'P\', \'d@x\', \'b@x\']]) == [[\'P\', \'b@x\', \'d@x\']]', 'merge_accounts([[\'Q\', \'n@y\']]) == [[\'Q\', \'n@y\']]'] }),

  h('Practice: numbers', 'Practice: numbers'),
  fn({ en: 'Different numbers ≥ 1; two are joined if they have a common factor > 1. Return the size of the largest component.', hi: 'Alag numbers ≥ 1; do jude hain agar unka common factor > 1 ho. Sabse bade component ka size return karo.', sig: 'factor_component(nums)', one: true,
    sol: c`from collections import Counter

def factor_component(nums):
    parent = {}

    def find(x):
        while parent.setdefault(x, x) != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x

    for x in nums:
        rest, d = x, 2
        while d * d <= rest:
            if rest % d == 0:
                parent[find(("n", x))] = find(d)          # join the number with its prime factor
                while rest % d == 0:
                    rest //= d
            d += 1
        if rest > 1:
            parent[find(("n", x))] = find(rest)
    return max(Counter(find(("n", x)) for x in nums).values())`, ref: c`def factor_component(nums):
    from math import gcd
    left, best = set(nums), 0
    while left:
        todo = [left.pop()]
        for x in todo:
            near = {y for y in left if gcd(x, y) > 1}
            left -= near
            todo += near
        best = max(best, len(todo))
    return best`, gen: 'R.sample(range(1, 60), R.randint(1, 9))', ex: ['factor_component([31, 21, 37, 41, 46, 33, 25, 43, 54]) == 4', 'factor_component([10, 34, 58, 45, 2, 3, 5]) == 7'] }),
  fn({ en: 'You may exchange two elements if their gcd is greater than 1. Can the array be sorted? (All numbers ≥ 2.)', hi: 'Do elements badal sakte ho agar unka gcd 1 se bada ho. Kya array sort ho sakta hai? (Saare numbers ≥ 2.)', sig: 'gcd_sortable(nums)', one: true,
    sol: c`def gcd_sortable(nums):
    parent = {}

    def find(x):
        while parent.setdefault(x, x) != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x

    for x in set(nums):
        rest, d = x, 2
        while d * d <= rest:
            if rest % d == 0:
                parent[find(x)] = find(d)             # d itself is a fine helper: it divides x
                while rest % d == 0:
                    rest //= d
            d += 1
        if rest > 1:
            parent[find(x)] = find(rest)
    return all(find(a) == find(b) for a, b in zip(nums, sorted(nums)))    # each may go where the right one belongs`, ref: c`def gcd_sortable(nums):
    from math import gcd
    s = tuple(nums)
    seen, todo = {s}, [s]
    for t in todo:
        for i in range(len(t)):
            for j in range(i):
                if gcd(t[i], t[j]) > 1:
                    u = list(t)
                    u[i], u[j] = u[j], u[i]
                    if tuple(u) not in seen:
                        seen.add(tuple(u))
                        todo.append(tuple(u))
    return tuple(sorted(nums)) in seen`, gen: 'rand_list(R, R.randint(1, 5), 2, 21)', ex: ['gcd_sortable([12, 18, 11, 12, 12]) is False', 'gcd_sortable([12, 12, 16, 18, 20]) is True'] }),
  fn({ en: 'From index i you can go to j if gcd(nums[i], nums[j]) > 1. Can you get from every index to every other one? (nums[i] ≥ 1)', hi: 'Index i se j par ja sakte ho agar gcd(nums[i], nums[j]) > 1. Kya har index se har doosre tak ja sakte ho? (nums[i] ≥ 1)', sig: 'all_joined_by_gcd(nums)', one: true,
    sol: c`def all_joined_by_gcd(nums):
    if len(nums) == 1:
        return True
    if 1 in nums:
        return False                                  # nobody can reach a 1
    parent = {}

    def find(x):
        while parent.setdefault(x, x) != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x

    for x in set(nums):
        rest, d = x, 2
        while rest > 1:
            if d * d > rest:
                d = rest
            if rest % d == 0:
                parent[find(x)] = find(d)
                while rest % d == 0:
                    rest //= d
            d += 1
    return len({find(x) for x in nums}) == 1`, ref: c`def all_joined_by_gcd(nums):
    from math import gcd
    seen, todo = {0}, [0]
    for i in todo:
        for j in range(len(nums)):
            if j not in seen and gcd(nums[i], nums[j]) > 1:
                seen.add(j)
                todo.append(j)
    return len(seen) == len(nums)`, gen: 'rand_list(R, R.randint(1, 5), R.choice([1, 2, 2]), 30)', ex: ['all_joined_by_gcd([10, 16, 22, 13, 15]) is False', 'all_joined_by_gcd([18, 28, 15, 24, 24]) is True'] }),
  fn({ en: 'Cities 1 … n; x and y are joined if they have a common divisor **greater than** `t`. For each query `[a, b]`: are they connected (also through others)? Join each divisor d > t with its multiples.', hi: 'Shehar 1 … n; x aur y jude hain agar unka common divisor `t` se **bada** ho. Har query `[a, b]`: kya wo jude hain (doosron ke zariye bhi)? Har divisor d > t ko uske multiples se jodo.', sig: 'joined_above(n, t, queries)',
    sol: c`${UF}

def joined_above(n, t, queries):
    g = Groups(n + 1)
    for d in range(t + 1, n + 1):
        for multiple in range(2 * d, n + 1, d):       # n/1 + n/2 + n/3 + ... = O(n log n) steps
            g.union(d, multiple)
    return [g.find(a) == g.find(b) for a, b in queries]`, ref: c`def joined_above(n, t, queries):
    from math import gcd
    def r(a, b):
        seen, todo = {a}, [a]
        for x in todo:
            for y in range(1, n + 1):
                if y not in seen and gcd(x, y) > t:
                    seen.add(y)
                    todo.append(y)
        return b in seen
    return [r(a, b) for a, b in queries]`, gen: '(lambda n: (n, R.randint(0, 4), [[R.randint(1, n), R.randint(1, n)] for _ in range(5)]))(R.randint(2, 15))', ex: ['joined_above(5, 0, [[2, 5], [2, 5], [3, 4], [5, 5], [3, 3]]) == [True, True, True, True, True]', 'joined_above(3, 1, [[2, 2], [2, 2], [1, 2], [1, 1], [1, 1]]) == [True, True, False, True, True]'] }),
  fn({ en: '`equations[i] = [a, b]`, `values[i]` = a / b. Return the values of the queries `[c, d]` = c / d, or -1.0 if they can\'t be determined (also for unknown names).', hi: '`equations[i] = [a, b]`, `values[i]` = a / b. Queries `[c, d]` = c / d ki values return karo, ya nikaal na sakein to -1.0 (anjaane naamon ke liye bhi).', sig: 'evaluate_ratios(equations, values, queries)', mode: 'lambda g, w, a: isinstance(g, list) and len(g) == len(w) and all(abs(x - y) < 1e-6 * max(1, abs(y)) for x, y in zip(g, w))',
    sol: c`def evaluate_ratios(equations, values, queries):
    parent, ratio = {}, {}                         # ratio[x] = x / parent[x]

    def find(x):
        if parent.setdefault(x, x) == x:
            ratio.setdefault(x, 1.0)
            return x
        up = parent[x]
        root = find(up)                            # afterwards ratio[up] = up / root
        ratio[x] *= ratio[up]
        parent[x] = root
        return root

    for (a, b), v in zip(equations, values):
        ra, rb = find(a), find(b)
        if ra != rb:
            parent[ra] = rb
            ratio[ra] = v * ratio[b] / ratio[a]
    out = []
    for a, b in queries:
        ok = a in parent and b in parent and find(a) == find(b)
        out.append(ratio[a] / ratio[b] if ok else -1.0)
    return out`, ref: c`def evaluate_ratios(equations, values, queries):
    adj = {}
    for (a, b), v in zip(equations, values):
        adj.setdefault(a, []).append((b, v))
        adj.setdefault(b, []).append((a, 1 / v))
    def go(a, b):
        if a not in adj or b not in adj:
            return -1.0
        val, todo = {a: 1.0}, [a]
        for x in todo:
            for y, v in adj[x]:
                if y not in val:
                    val[y] = val[x] * v
                    todo.append(y)
        return val.get(b, -1.0)
    return [go(a, b) for a, b in queries]`, gen: '(lambda val, es: (es, [val[a] / val[b] for a, b in es], [[R.choice("abcdex"), R.choice("abcdex")] for _ in range(6)]))({ch: R.choice([1, 2, 4, 5, 8, 10]) for ch in "abcde"}, [R.sample("abcde", 2) for _ in range(R.randint(1, 5))])', cases: '[([[\'a\', \'e\']], [2.0], [[\'d\', \'c\'], [\'e\', \'a\'], [\'x\', \'a\'], [\'a\', \'c\'], [\'b\', \'c\'], [\'a\', \'a\']]), ([[\'c\', \'e\']], [0.2], [[\'c\', \'e\'], [\'b\', \'e\'], [\'a\', \'x\'], [\'c\', \'d\'], [\'c\', \'x\'], [\'c\', \'e\']])]' }),

  h('Practice: grids', 'Practice: grids'),
  fn({ en: 'A stone may be removed if another stone is left in its row or column. Return the largest number of removable stones. (= stones − components)', hi: 'Stone hata sakte ho agar uski row ya column mein koi aur stone bacha ho. Zyada se zyada kitne stones hat sakte hain? (= stones − components)', sig: 'removable_stones(stones)', one: true,
    sol: c`def removable_stones(stones):
    parent = {}

    def find(x):
        while parent.setdefault(x, x) != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x

    for r, c in stones:
        parent[find(("row", r))] = find(("col", c))
    return len(stones) - len({find(("row", r)) for r, _ in stones})`, ref: c`def removable_stones(stones):
    left, parts = {tuple(s) for s in stones}, 0
    n = len(left)
    while left:
        parts += 1
        todo = [left.pop()]
        for r, c in todo:
            near = {s for s in left if s[0] == r or s[1] == c}
            left -= near
            todo += near
    return n - parts`, gen: '[list(q) for q in {(R.randint(0, 4), R.randint(0, 4)) for _ in range(R.randint(1, 9))}]', ex: ['removable_stones([[0, 1], [0, 4], [2, 1], [3, 1], [2, 3], [3, 3]]) == 5', 'removable_stones([[2, 1], [4, 2], [0, 0]]) == 0'] }),
  fn({ en: 'Each cell of an n × n grid contains `/`, `\\\\` or a space. Into how many regions do the lines cut the square? (Four triangles per cell: top 0, right 1, bottom 2, left 3.)', hi: 'n × n grid ke har cell mein `/`, `\\\\` ya space. Lines square ko kitne regions mein kaatti hain? (Har cell ke chaar triangles: upar 0, daayan 1, neeche 2, baayan 3.)', sig: 'slash_regions(grid)', one: true,
    sol: c`${UF}

def slash_regions(grid):
    n = len(grid)
    g = Groups(4 * n * n)
    for r in range(n):
        for c in range(n):
            k = 4 * (r * n + c)
            if grid[r][c] != "/":                # top with right, bottom with left
                g.union(k, k + 1)
                g.union(k + 2, k + 3)
            if grid[r][c] != "\\":               # top with left, right with bottom
                g.union(k, k + 3)
                g.union(k + 1, k + 2)
            if r + 1 < n:
                g.union(k + 2, k + 4 * n)        # my bottom with the top of the cell below
            if c + 1 < n:
                g.union(k + 1, k + 4 + 3)        # my right with the left of the next cell
    return g.count`, ref: c`def slash_regions(grid):
    n = len(grid)
    pic = [[0] * (3 * n) for _ in range(3 * n)]
    for r in range(n):
        for c in range(n):
            for k in range(3):
                if grid[r][c] == "/":
                    pic[3 * r + k][3 * c + 2 - k] = 1
                elif grid[r][c] == "\\":
                    pic[3 * r + k][3 * c + k] = 1
    count = 0
    for r in range(3 * n):
        for c in range(3 * n):
            if not pic[r][c]:
                count += 1
                pic[r][c] = 1
                st = [(r, c)]
                while st:
                    x, y = st.pop()
                    for a, b in ((x+1,y),(x-1,y),(x,y+1),(x,y-1)):
                        if 0 <= a < 3 * n and 0 <= b < 3 * n and not pic[a][b]:
                            pic[a][b] = 1
                            st.append((a, b))
    return count`, gen: '(lambda n: ["".join(R.choice("/\\\\ ") for _ in range(n)) for _ in range(n)])(R.randint(1, 4))', ex: ['slash_regions([\' \\\\\\\\\\\\\', \'/\\\\\\\\\\\\\', \' \\\\/\\\\\', \' \\\\\\\\\\\\\']) == 5', 'slash_regions([\'\\\\/\\\\\', \' /\\\\\', \'\\\\/ \']) == 4'] }),
  fn({ en: 'An m × n sea. One after another the cells of `places` become land (maybe the same cell twice). Return the number of islands after each step.', hi: 'm × n samundar. `places` ke cells ek ke baad ek zameen bante hain (shayad same cell do baar). Har step ke baad islands ki ginti return karo.', sig: 'islands_over_time(m, n, places)',
    sol: c`def islands_over_time(m, n, places):
    parent, count, out = {}, 0, []

    def find(x):
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x

    for r, c in places:
        if (r, c) not in parent:
            parent[r, c] = (r, c)
            count += 1
            for q in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):
                if q in parent and find(q) != find((r, c)):
                    parent[find(q)] = find((r, c))
                    count -= 1
        out.append(count)
    return out`, ref: c`def islands_over_time(m, n, places):
    out = []
    for k in range(1, len(places) + 1):
        land, cnt = {tuple(q) for q in places[:k]}, 0
        while land:
            cnt += 1
            st = [land.pop()]
            while st:
                r, c = st.pop()
                for q in ((r+1,c),(r-1,c),(r,c+1),(r,c-1)):
                    if q in land:
                        land.remove(q)
                        st.append(q)
        out.append(cnt)
    return out`, gen: '(4, 4, [[R.randrange(4), R.randrange(4)] for _ in range(R.randint(1, 12))])', ex: ['islands_over_time(4, 4, [[3, 0], [3, 3], [1, 0], [1, 0]]) == [1, 2, 3, 3]', 'islands_over_time(4, 4, [[3, 0], [3, 3]]) == [1, 2]'] }),
  fn({ en: 'All cells of a grid (rows and columns from 1) are land on day 0; on day i the cell `cells[i - 1]` is flooded. Return the last day on which you can walk from the top row to the bottom row. Go back in time and add land.', hi: 'Day 0 par grid (rows aur columns 1 se) ke saare cells zameen hain; day i par `cells[i - 1]` doob jaata hai. Wo aakhri din return karo jab upar ki row se neeche ki row tak chal sakein. Time mein peeche jao aur zameen jodo.', sig: 'last_crossing_day(rows, cols, cells)',
    sol: c`def last_crossing_day(rows, cols, cells):
    parent = {"top": "top", "bottom": "bottom"}        # two helper elements

    def find(x):
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x

    for day in range(len(cells) - 1, -1, -1):
        r, c = cells[day]
        parent[r, c] = (r, c)                          # this cell is still land on "day"
        near = [q for q in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)) if q in parent]
        if r == 1:
            near.append("top")
        if r == rows:
            near.append("bottom")
        for q in near:
            parent[find(q)] = find((r, c))
        if find("top") == find("bottom"):
            return day`, ref: c`def last_crossing_day(rows, cols, cells):
    best = 0
    for day in range(len(cells) + 1):
        wet = {tuple(q) for q in cells[:day]}
        todo = [(1, c) for c in range(1, cols + 1) if (1, c) not in wet]
        seen = set(todo)
        for r, c in todo:
            for q in ((r+1,c),(r-1,c),(r,c+1),(r,c-1)):
                if 1 <= q[0] <= rows and 1 <= q[1] <= cols and q not in wet and q not in seen:
                    seen.add(q)
                    todo.append(q)
        if any(r == rows for r, _ in seen):
            best = day
    return best`, gen: '(lambda r, k: (r, k, R.sample([[a, b] for a in range(1, r + 1) for b in range(1, k + 1)], r * k)))(R.randint(2, 4), R.randint(2, 4))', ex: ['last_crossing_day(2, 2, [[1, 1], [2, 2], [1, 2], [2, 1]]) == 1', 'last_crossing_day(2, 2, [[2, 1], [1, 1], [2, 2], [1, 2]]) == 2'] }),
  fn({ en: 'A brick (1) holds if it is in the top row or next to a brick that holds. `hits` (different cells) remove bricks one after another; bricks that don\'t hold any more fall and vanish. Return for each hit how many bricks **fall** (without the one that was hit). Time backwards!', hi: 'Brick (1) tika rehta hai agar upar ki row mein ho ya tike brick ke paas ho. `hits` (alag cells) ek ke baad ek bricks hataate hain; jo na tikein wo girkar gayab. Har hit ke liye return karo kitne bricks **girte** hain (hit wale ke bina). Time ulta!', sig: 'falling_bricks(grid, hits)',
    sol: c`def falling_bricks(grid, hits):
    rows, cols = len(grid), len(grid[0])
    grid = [row[:] for row in grid]
    for r, c in hits:
        grid[r][c] -= 1                              # 1 -> 0; an empty cell becomes -1
    parent, size = {"top": "top"}, {"top": 0}

    def find(x):
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x

    def add(r, c):
        parent[r, c], size[r, c] = (r, c), 1
        near = [q for q in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)) if q in parent]
        for q in near + ["top"] * (r == 0):
            a, b = find(q), find((r, c))
            if a != b:
                parent[b] = a
                size[a] += size[b]

    for r in range(rows):
        for c in range(cols):
            if grid[r][c] == 1:
                add(r, c)
    out = []
    for r, c in reversed(hits):                      # put the bricks back, the last one first
        grid[r][c] += 1
        if grid[r][c] == 0:
            out.append(0)                            # there never was a brick
            continue
        before = size[find("top")]
        add(r, c)
        out.append(max(0, size[find("top")] - before - 1))
    return out[::-1]`, ref: c`def falling_bricks(grid, hits):
    g = {(r, c) for r, row in enumerate(grid) for c, x in enumerate(row) if x}
    g = {q for q in g}
    out = []
    def hold(s):
        todo = [q for q in s if q[0] == 0]
        seen = set(todo)
        for r, c in todo:
            for q in ((r+1,c),(r-1,c),(r,c+1),(r,c-1)):
                if q in s and q not in seen:
                    seen.add(q)
                    todo.append(q)
        return seen
    for h in hits:
        if tuple(h) not in g:
            out.append(0)
            continue
        g.remove(tuple(h))
        k = hold(g)
        out.append(len(g) - len(k))
        g = k
    return out`, gen: '(lambda r, k: (lambda g: ((lambda s: [[int((i, j) in s) for j in range(k)] for i in range(r)])((lambda s, f: f(f, [q for q in s if q[0] == 0], s))({(i, j) for i in range(r) for j in range(k) if g[i][j]}, lambda f, seen, s: set(seen) if not [q for q in s if q not in seen and any((q[0] + a, q[1] + b) in seen for a, b in ((0, 1), (0, -1), (1, 0), (-1, 0)))] else f(f, seen + [q for q in s if q not in seen and any((q[0] + a, q[1] + b) in seen for a, b in ((0, 1), (0, -1), (1, 0), (-1, 0)))], s))), R.sample([[i, j] for i in range(r) for j in range(k)], R.randint(1, 4))))([[R.choice([0, 1, 1]) for _ in range(k)] for _ in range(r)]))(R.randint(2, 4), R.randint(2, 4))', ex: ['falling_bricks([[1, 0, 1], [1, 1, 0], [0, 0, 0]], [[0, 1]]) == [0]', 'falling_bricks([[1, 0], [1, 1]], [[1, 0]]) == [1]'] }),

  h('Practice: sort first, or go backwards', 'Practice: pehle sort, ya ulta chalo'),
  fn({ en: '`roads[i] = [u, v, length]` (parallel roads possible), `questions[j] = [a, b, limit]`. Is there a way from a to b that uses only roads **shorter than** limit? Return the list of answers.', hi: '`roads[i] = [u, v, length]` (parallel roads ho sakti hain), `questions[j] = [a, b, limit]`. Kya a se b tak aisa raasta hai jisme sirf limit se **chhoti** roads hon? Jawabon ki list return karo.', sig: 'limited_paths(n, roads, questions)',
    sol: c`${UF}

def limited_paths(n, roads, questions):
    g, i, out = Groups(n), 0, [False] * len(questions)
    roads = sorted(roads, key=lambda r: r[2])
    for q in sorted(range(len(questions)), key=lambda q: questions[q][2]):
        a, b, limit = questions[q]
        while i < len(roads) and roads[i][2] < limit:
            g.union(roads[i][0], roads[i][1])
            i += 1
        out[q] = g.find(a) == g.find(b)
    return out`, ref: c`def limited_paths(n, roads, questions):
    def ok(a, b, lim):
        seen, todo = {a}, [a]
        for u in todo:
            for x, y, w in roads:
                if w < lim and u in (x, y):
                    v = x + y - u
                    if v not in seen:
                        seen.add(v)
                        todo.append(v)
        return b in seen
    return [ok(*q) for q in questions]`, gen: '(lambda g: (g[0], g[1], [[*R.sample(range(g[0]), 2), R.randint(1, 10)] for _ in range(5)]))(rand_graph(R, n=R.randint(2, 6), weighted=True))', ex: ['limited_paths(4, [], [[3, 2, 3], [2, 0, 8], [3, 1, 7], [2, 0, 3], [0, 1, 7]]) == [False, False, False, False, False]', 'limited_paths(2, [[0, 1, 1]], [[0, 1, 8], [1, 0, 8], [0, 1, 2], [1, 0, 4], [1, 0, 8]]) == [True, True, True, True, True]'] }),
  fn({ en: 'Edges `[type, u, v]` (vertices 1 … n): type 1 only for Alice, 2 only for Bob, 3 for both. Remove as many edges as possible so that **both** can still reach all vertices. Return this number or -1. (Take the edges for both first.)', hi: 'Edges `[type, u, v]` (vertices 1 … n): type 1 sirf Alice, 2 sirf Bob, 3 dono ke liye. Zyada se zyada edges hatao ki **dono** ab bhi saare vertices tak pahunch sakein. Ye ginti ya -1 return karo. (Pehle dono wali edges lo.)', sig: 'spare_edges(n, edges)',
    sol: c`${UF}

def spare_edges(n, edges):
    alice, bob, spare = Groups(n), Groups(n), 0
    for kind, u, v in sorted(edges, reverse=True):             # type 3 first
        used = False
        if kind in (1, 3):
            used |= alice.union(u - 1, v - 1)
        if kind in (2, 3):
            used |= bob.union(u - 1, v - 1)
        spare += not used
    return spare if alice.count == bob.count == 1 else -1`, ref: c`def spare_edges(n, edges):
    from itertools import combinations
    def ok(es, who):
        seen, todo = {1}, [1]
        for x in todo:
            for t, u, v in es:
                if t in (who, 3) and x in (u, v) and u + v - x not in seen:
                    seen.add(u + v - x)
                    todo.append(u + v - x)
        return len(seen) == n
    for k in range(len(edges) + 1):
        if any(ok(es, 1) and ok(es, 2) for es in combinations(edges, k)):
            return len(edges) - k
    return -1`, n: 30, gen: '(lambda n: (n, [list(q) for q in {(R.choice([1, 2, 3, 3]), *sorted(R.sample(range(1, n + 1), 2))) for _ in range(R.randint(2, 8))}]))(R.randint(2, 4))', ex: ['spare_edges(3, [[3, 1, 3], [1, 2, 3], [3, 1, 2], [1, 1, 2]]) == 2', 'spare_edges(2, [[2, 1, 2], [3, 1, 2]]) == 1'] }),
  fn({ en: 'Persons 0 and `first` know a secret at time 0. `meetings[i] = [x, y, time]`: whoever knows it tells it at once, also through a chain of meetings at the **same** time. Return the sorted list of all who know it in the end. (After each moment undo the groups without the secret.)', hi: 'Time 0 par insaan 0 aur `first` ko raaz pata hai. `meetings[i] = [x, y, time]`: jo jaanta hai turant batata hai, **same** time ki meetings ki chain se bhi. Ant mein jo-jo jaante hain unki sorted list return karo. (Har pal ke baad bina raaz wale groups tod do.)', sig: 'who_knows(n, meetings, first)',
    sol: c`from itertools import groupby

def who_knows(n, meetings, first):
    parent = list(range(n))

    def find(x):
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x

    parent[first] = 0
    for _, now in groupby(sorted(meetings, key=lambda m: m[2]), key=lambda m: m[2]):
        people = set()
        for x, y, _ in now:
            a, b = find(x), find(y)
            parent[max(a, b)] = min(a, b)              # 0 stays the root of all who know
            people |= {x, y}
        outside = [x for x in people if find(x) != 0]
        for x in outside:
            parent[x] = x                              # this meeting is forgotten
    return [x for x in range(n) if find(x) == 0]`, ref: c`def who_knows(n, meetings, first):
    know = {0, first}
    for t in sorted({m[2] for m in meetings}):
        for _ in range(n):
            for x, y, s in meetings:
                if s == t and (x in know or y in know):
                    know |= {x, y}
    return sorted(know)`, gen: '(lambda n: (n, [[*R.sample(range(n), 2), R.randint(1, 4)] for _ in range(R.randint(1, 8))], R.randint(1, n - 1)))(R.randint(2, 7))', ex: ['who_knows(6, [[5, 3, 2], [3, 4, 3], [1, 5, 1]], 2) == [0, 2]', 'who_knows(7, [[0, 4, 1]], 5) == [0, 4, 5]'] }),
  fn({ en: 'A tree with the values `vals`. A path is *good* if both ends have the same value and no vertex on it has a larger one (a single vertex counts). Count the good paths. Add the vertices in the order of growing values.', hi: '`vals` values wala tree. Path *good* hai agar dono sire same value ke hon aur uspar koi vertex usse bada na ho (akela vertex bhi). Good paths gino. Vertices badhti values ke kram mein jodo.', sig: 'good_paths(vals, edges)',
    sol: c`def good_paths(vals, edges):
    n = len(vals)
    parent, top = list(range(n)), [1] * n          # top[root]: how often the largest value occurs in the group

    def find(x):
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x

    good = n
    for u, v in sorted(edges, key=lambda e: max(vals[e[0]], vals[e[1]])):
        a, b = find(u), find(v)
        if vals[a] < vals[b]:
            a, b = b, a                            # the root has the largest value of its group
        if vals[a] == vals[b]:
            good += top[a] * top[b]                # new paths through this edge
            top[a] += top[b]
        parent[b] = a
    return good`, ref: c`def good_paths(vals, edges):
    n, total = len(vals), len(vals)
    for s in range(n):
        seen, todo = {s}, [s]
        for u in todo:
            for e in edges:
                if u in e:
                    v = sum(e) - u
                    if v not in seen and vals[v] <= vals[s]:
                        seen.add(v)
                        todo.append(v)
                        total += v < s and vals[v] == vals[s]
    return total`, gen: '(lambda n: (rand_list(R, n, 1, 3), [[R.randrange(i), i] for i in range(1, n)]))(R.randint(1, 8))', ex: ['good_paths([1, 3, 3, 2, 3], [[0, 1], [0, 2], [2, 3], [2, 4]]) == 8', 'good_paths([2, 1, 2], [[0, 1], [0, 2]]) == 4'] }),
  fn({ en: '`graph` is an adjacency matrix, `initial` = infected vertices. An infection reaches the whole component. You may heal **one** vertex of `initial` before it spreads. Return the vertex that keeps the final number of infected ones smallest (ties: smallest number).', hi: '`graph` adjacency matrix hai, `initial` = infected vertices. Infection poore component mein failta hai. Failne se pehle `initial` ka **ek** vertex theek kar sakte ho. Wo vertex return karo jisse ant mein sabse kam infected hon (barabari: sabse chhota number).', sig: 'heal_one(graph, initial)',
    sol: c`from collections import Counter

${UF}

def heal_one(graph, initial):
    n = len(graph)
    g = Groups(n)
    for i in range(n):
        for j in range(i):
            if graph[i][j]:
                g.union(i, j)
    sick = Counter(g.find(x) for x in initial)

    def saved(x):                                     # healing helps only if x is the only sick one there
        root = g.find(x)
        return g.size[root] if sick[root] == 1 else 0

    return min(initial, key=lambda x: (-saved(x), x))`, ref: c`def heal_one(graph, initial):
    n = len(graph)
    def spread(s):
        todo = list(s)
        seen = set(s)
        for u in todo:
            for v in range(n):
                if graph[u][v] and v not in seen:
                    seen.add(v)
                    todo.append(v)
        return len(seen)
    return min(initial, key=lambda x: (spread([y for y in initial if y != x]), x))`, gen: '(lambda g: ([[int(i == j or [min(i, j), max(i, j)] in g[1]) for j in range(g[0])] for i in range(g[0])], R.sample(range(g[0]), R.randint(1, g[0]))))(rand_graph(R, m=R.randint(0, 5)))', ex: ['heal_one([[1, 0, 1], [0, 1, 0], [1, 0, 1]], [0, 2, 1]) == 1', 'heal_one([[1, 1], [1, 1]], [1, 0]) == 0'] }),
  fn({ en: 'Couples are (0, 1), (2, 3), …; `row` is the order on the seats (0, 1), (2, 3), … Return the fewest exchanges of two persons so that every couple sits together.', hi: 'Couples (0, 1), (2, 3), …; `row` seats (0, 1), (2, 3), … par kram hai. Har couple saath baithe iske liye do logon ke kam se kam exchanges return karo.', sig: 'couple_swaps(row)', one: true,
    sol: c`${UF}

def couple_swaps(row):
    g = Groups(len(row) // 2)
    swaps = 0
    for i in range(0, len(row), 2):
        swaps += g.union(row[i] // 2, row[i + 1] // 2)       # a circle of k couples needs k - 1 exchanges
    return swaps`, ref: c`def couple_swaps(row):
    def good(t):
        return all(t[i] // 2 == t[i + 1] // 2 for i in range(0, len(t), 2))
    level, k = {tuple(row)}, 0
    while not any(map(good, level)):
        new = set()
        for t in level:
            for i in range(len(t)):
                for j in range(i):
                    u = list(t)
                    u[i], u[j] = u[j], u[i]
                    new.add(tuple(u))
        level, k = new, k + 1
    return k`, gen: '(lambda n: R.sample(range(2 * n), 2 * n))(R.randint(1, 3))', ex: ['couple_swaps([2, 4, 1, 3, 0, 5]) == 2', 'couple_swaps([4, 5, 1, 2, 3, 0]) == 1'] }),
  fn({ en: 'All numbers of `nums` are positive. One after another the elements at `removals` are taken away, so the array falls apart into segments. Return after each removal the largest sum of a segment. (Backwards: segments join.)', hi: '`nums` ke saare numbers positive. Ek ke baad ek `removals` wale elements hatte hain, to array segments mein toot jaata hai. Har removal ke baad segment ka sabse bada jod return karo. (Ulta: segments judte hain.)', sig: 'segments_after_removals(nums, removals)',
    sol: c`def segments_after_removals(nums, removals):
    total, best, out = {}, 0, []
    left_end, right_end = {}, {}                     # for the borders of each segment
    for i in reversed(removals):
        out.append(best)
        a = left_end.pop(i - 1, i)                   # segment that ends right before i
        b = right_end.pop(i + 1, i)                  # segment that begins right after i
        s = nums[i] + total.pop(a, 0) + total.pop(i + 1, 0)
        left_end[b], right_end[a], total[a] = a, b, s
        best = max(best, s)
    return out[::-1]`, ref: c`def segments_after_removals(nums, removals):
    a, out = nums[:], []
    for i in removals:
        a[i] = 0
        best = s = 0
        for x in a:
            s = s + x if x else 0
            best = max(best, s)
        out.append(best)
    return out`, gen: '(lambda n: (rand_list(R, n, 1, 9), R.sample(range(n), n)))(R.randint(1, 9))', ex: ['segments_after_removals([1, 5, 1, 1, 2], [1, 4, 0, 2, 3]) == [4, 2, 2, 1, 0]', 'segments_after_removals([6, 4, 4], [0, 1, 2]) == [8, 4, 0]'] }),
);
