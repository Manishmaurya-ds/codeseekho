// DSA › Practice sets › Set 5: mixed medium problems. Tasks in our own words.
import { c, p, h, tip, quiz, mcq, fn, lesson } from '../kit.js';

export default lesson('set-5', 'Practice set 5: mixed medium', 'Practice set 5: mixed medium',
  p(`Now the topics are mixed, as in a contest. The first job is to **recognize** the tool. Read the task, close your eyes, and ask:

- Is there an **order** that makes it easy? (sort, or go backwards)
- Is there something that **doesn't change** whatever I do? (sum, parity, number of negative signs)
- What happens at the **last** step?
- Can I check a guess quickly? (binary search on the answer)
- Would a **smaller** input help? (n = 1, 2, 3)

Give yourself two minutes for these questions before you type the first line.`,
    `Ab topics mile hue hain, contest ki tarah. Pehla kaam tool **pehchaanna** hai. Task padho, aankhein band karo, aur poochho:

- Kya koi **kram** ise aasaan banata hai? (sort, ya ulta chalna)
- Kya kuch aisa hai jo **badalta nahi** chahe main kuch bhi karoon? (jod, parity, minus signs ki ginti)
- **Aakhri** kadam mein kya hota hai?
- Kya andaze ko jaldi check kar sakta hoon? (jawab par binary search)
- Kya **chhota** input madad karega? (n = 1, 2, 3)

Pehli line likhne se pehle in sawaalon ko do minute do.`),
  quiz(
    mcq('You may multiply two neighbouring cells by −1, as often as you like. What never changes?', 'Do padosi cells ko −1 se guna kar sakte ho, jitni baar chaho. Kya kabhi nahi badalta?', [['Whether the number of negative cells is even or odd', 'Negative cells ki ginti even hai ya odd'], ['The sum', 'Jod'], ['The largest cell', 'Sabse bada cell']], 0, 'Each move changes the count by −2, 0 or 2 (if no zero is there).', 'Har move ginti ko −2, 0 ya 2 badalta hai (zero na ho to).'),
    mcq('All numbers 1 … 10⁹ except a few must be added up. The idea?', '1 … 10⁹ ke saare numbers, kuch chhodkar, jodne hain. Idea?', [['Formula for the whole sum, minus the few', 'Poore jod ka formula, minus wo kuch'], ['A loop', 'Loop'], ['Sorting', 'Sorting']], 0, 'n(n + 1)/2.', 'n(n + 1)/2.'),
  ),

  h('Look for the trick', 'Trick dhoondho'),
  fn({ en: 'Sorted numbers < 2ᵇ. Repeat until empty: choose k < 2ᵇ so that (XOR of all numbers) ^ k is largest, note k, delete the last number. Return the list of the k.', hi: 'Sorted numbers < 2ᵇ. Khaali hone tak: k < 2ᵇ chuno jisse (saare numbers ka XOR) ^ k sabse bada ho, k likho, aakhri number delete karo. k ki list return karo.', sig: 'best_partners(nums, b)',
    sol: c`def best_partners(nums, b):
    x, out = 0, []
    for y in nums:
        x ^= y
        out.append(x ^ (1 << b) - 1)              # k = all bits that are still missing
    return out[::-1]`, ref: c`def best_partners(nums, b):
    a, o = nums[:], []
    while a:
        x = 0
        for y in a:
            x ^= y
        o.append(max(range(1 << b), key=lambda k: x ^ k))
        a.pop()
    return o`, gen: '(lambda b: (sorted(rand_list(R, R.randint(1, 7), 0, 2 ** b - 1)), b))(R.randint(1, 5))', ex: ['best_partners([5, 6, 6, 12, 13, 15], 4) == [4, 11, 6, 10, 12, 10]', 'best_partners([3, 19, 24], 5) == [23, 15, 28]'] }),
  fn({ en: 'Take a[i] & b[j] for all pairs and XOR everything. Is there a short formula?', hi: 'Saare pairs ka a[i] & b[j] lo aur sabka XOR karo. Koi chhota formula hai?', sig: 'xor_of_ands(a, b)',
    sol: c`from functools import reduce
from operator import xor

def xor_of_ands(a, b):
    return reduce(xor, a) & reduce(xor, b)          # & distributes over ^`, ref: c`def xor_of_ands(a, b):
    t = 0
    for x in a:
        for y in b:
            t ^= x & y
    return t`, gen: '(rand_list(R, R.randint(1, 6), 0, 63), rand_list(R, R.randint(1, 6), 0, 63))', ex: ['xor_of_ands([20, 0, 22, 32, 10], [30, 60, 53, 47, 9, 19]) == 32', 'xor_of_ands([4, 1, 44], [40, 34, 54]) == 40'] }),
  fn({ en: 'You may multiply two neighbouring cells of a square grid (at least 2 × 2) by −1, any number of times. Return the largest possible sum of all cells.', hi: 'Square grid (kam se kam 2 × 2) ke do padosi cells ko −1 se guna, kitni bhi baar. Saare cells ka sabse bada jod return karo.', sig: 'best_grid_sum(grid)', one: true,
    sol: c`def best_grid_sum(grid):
    cells = [x for row in grid for x in row]
    total = sum(map(abs, cells))
    if sum(x < 0 for x in cells) % 2:                 # one minus must stay: put it on the smallest
        total -= 2 * min(map(abs, cells))
    return total`, ref: c`def best_grid_sum(grid):
    n = len(grid)
    s = tuple(x for r in grid for x in r)
    seen, st = {s}, [s]
    while st:
        t = st.pop()
        for i in range(n * n):
            for j in ([i + 1] if i % n < n - 1 else []) + ([i + n] if i + n < n * n else []):
                u = list(t)
                u[i], u[j] = -u[i], -u[j]
                u = tuple(u)
                if u not in seen:
                    seen.add(u)
                    st.append(u)
    return max(map(sum, seen))`, n: 25, gen: '(lambda n: [rand_list(R, n, -6, 6) for _ in range(n)])(R.choice([2, 2, 3]))', ex: ['best_grid_sum([[-2, -1, -6], [-4, -5, -1], [-5, 6, -5]]) == 35', 'best_grid_sum([[-4, -3], [-3, -3]]) == 13'] }),
  fn({ en: 'All numbers 1 … 2ᵖ − 1 in binary. You may swap bits at the same place between two numbers. Return the smallest non-zero product of all, mod 10⁹ + 7.', hi: 'Saare numbers 1 … 2ᵖ − 1 binary mein. Do numbers ke same jagah ke bits badal sakte ho. Sabka sabse chhota non-zero product mod 10⁹ + 7 return karo.', sig: 'small_product(p)', one: true, hint: ['Pairs x and (2ᵖ − 1 − x) become 1 and 2ᵖ − 2.', 'Pairs x aur (2ᵖ − 1 − x), 1 aur 2ᵖ − 2 ban jaate hain.'],
    sol: c`def small_product(p):
    MOD, top = 10 ** 9 + 7, 2 ** p - 1
    return top * pow(top - 1, 2 ** (p - 1) - 1, MOD) % MOD`, ref: c`def small_product(p):
    r = 2 ** p - 1
    for _ in range(2 ** (p - 1) - 1):
        r = r * (2 ** p - 2) % (10 ** 9 + 7)
    return r % (10 ** 9 + 7)`, cases: '[1, 2, 3, 4, 5, 10, 14]', ex: ['small_product(1) == 1', 'small_product(2) == 6', 'small_product(3) == 1512'] }),
  fn({ en: 'n different binary strings of length n. Return one of length n that is **not** in the list (any). There is a famous one-line idea: be different from string i at place i.', hi: 'n length ki n alag binary strings. n length ki ek string return karo jo list mein **nahi** (koi bhi). Mashhoor ek line ka idea: string i se jagah i par alag raho.', sig: 'missing_string(strings)', one: true, mode: 'lambda g, w, a: len(g) == len(a[0]) and set(g) <= {"0", "1"} and g not in a[0]',
    sol: c`def missing_string(strings):
    return "".join("1" if s[i] == "0" else "0" for i, s in enumerate(strings))`, gen: '(lambda n: [f"{k:0{n}b}" for k in R.sample(range(2 ** n), n)])(R.randint(1, 5))', cases: '[[\'10010\', \'10011\', \'11000\', \'11001\', \'01110\'], [\'001\', \'111\', \'100\']]' }),
  fn({ en: 'n + m dice throws; `rolls` are the m known ones, `mean` the exact average of all. Return n possible missing throws, or [] if impossible.', hi: 'n + m pase; `rolls` m pata wale, `mean` sabka exact average. n mumkin gayab throws return karo, ya namumkin ho to [].', sig: 'missing_rolls(rolls, mean, n)', mode: 'lambda g, w, a: (g == []) == (w == []) and (g == [] or len(g) == a[2] and all(1 <= x <= 6 for x in g) and sum(g) + sum(a[0]) == a[1] * (a[2] + len(a[0])))',
    sol: c`def missing_rolls(rolls, mean, n):
    rest = mean * (n + len(rolls)) - sum(rolls)
    if not n <= rest <= 6 * n:
        return []
    q, r = divmod(rest, n)
    return [q + 1] * r + [q] * (n - r)`, gen: '(rand_list(R, R.randint(1, 6), 1, 6), R.randint(1, 6), R.randint(1, 5))', cases: '[([4, 5, 3, 6, 4, 3], 3, 5), ([5, 3, 3, 3, 3, 2], 6, 2)]' }),
  fn({ en: '`differences[i]` = h[i + 1] − h[i] of a hidden list whose values all lie in [lower, upper]. How many such lists are there?', hi: 'Chhupi list ka `differences[i]` = h[i + 1] − h[i], saari values [lower, upper] mein. Aisi kitni lists hain?', sig: 'hidden_lists(differences, lower, upper)',
    sol: c`def hidden_lists(differences, lower, upper):
    x = low = high = 0                              # start with 0: which range does the list need?
    for d in differences:
        x += d
        low, high = min(low, x), max(high, x)
    return max(0, (upper - lower) - (high - low) + 1)`, ref: c`def hidden_lists(differences, lower, upper):
    c = 0
    for s in range(lower, upper + 1):
        x, ok = s, True
        for d in differences:
            x += d
            ok = ok and lower <= x <= upper
        c += ok
    return c`, gen: '(rand_list(R, R.randint(1, 6), -5, 5), *sorted([R.randint(-9, 9), R.randint(-9, 12)]))', ex: ['hidden_lists([0, -3, -4, -3, 3, -4], -6, 11) == 7', 'hidden_lists([-4, -3, -3, 2, 5], -7, 4) == 2'] }),
  fn({ en: 'Append k different positive numbers that don\'t occur in `nums` with the smallest possible sum; return this sum. k up to 10⁸.', hi: '`nums` mein na hone wale k alag positive numbers jodo jinka jod sabse kam; ye jod return karo. k 10⁸ tak.', sig: 'append_sum(nums, k)',
    sol: c`def append_sum(nums, k):
    total = k * (k + 1) // 2                         # the numbers 1 … k
    for x in sorted(set(nums)):
        if x > k:
            break
        k += 1                                       # x is taken: use the next one instead
        total += k - x
    return total`, ref: c`def append_sum(nums, k):
    s, x = 0, 0
    while k:
        x += 1
        if x not in nums:
            s, k = s + x, k - 1
    return s`, gen: '(rand_list(R, R.randint(1, 8), 1, 15), R.randint(1, 15))', ex: ['append_sum([13, 13, 9, 6, 11, 12, 15, 2], 13) == 142', 'append_sum([5, 14, 11, 5, 12, 3], 5) == 20'] }),
  fn({ en: 'At (i, j) stands a tree with |i| + |j| apples. A square garden with centre (0, 0) and sides parallel to the axes, trees on the border count. Return the smallest perimeter with at least `need` apples.', hi: '(i, j) par |i| + |j| apples wala ped. Centre (0, 0) wala square bageecha, sides axes ke parallel, border ke ped ginte hain. Kam se kam `need` apples wala sabse chhota perimeter return karo.', sig: 'garden_perimeter(need)', one: true,
    sol: c`def garden_perimeter(need):
    n = apples = 0
    while apples < need:
        n += 1
        apples += 12 * n * n                         # apples on the new border: 12 n^2
    return 8 * n`, ref: c`def garden_perimeter(need):
    n = 0
    while sum(abs(i) + abs(j) for i in range(-n, n + 1) for j in range(-n, n + 1)) < need:
        n += 1
    return 8 * n`, gen: 'R.randint(1, 3000)', ex: ['garden_perimeter(1140) == 56', 'garden_perimeter(2094) == 64'] }),

  h('Greedy and sorting', 'Greedy aur sorting'),
  fn({ en: 'Go k times to the next larger arrangement of the digits. Return the smallest number of swaps of neighbours that turn the original into the result.', hi: 'k baar digits ki agli badi arrangement par jao. Original ko result banane wale padosi swaps ki sabse kam ginti return karo.', sig: 'swaps_to_kth(num, k)',
    sol: c`def swaps_to_kth(num, k):
    a = list(num)
    for _ in range(k):                                  # next permutation
        i = len(a) - 2
        while a[i] >= a[i + 1]:
            i -= 1
        j = len(a) - 1
        while a[j] <= a[i]:
            j -= 1
        a[i], a[j] = a[j], a[i]
        a[i + 1:] = a[:i:-1]
    source, swaps = list(num), 0
    for i, ch in enumerate(a):                          # bring the right digit to place i
        j = source.index(ch, i)
        source.insert(i, source.pop(j))
        swaps += j - i
    return swaps`, ref: c`def swaps_to_kth(num, k):
    from itertools import permutations
    g = sorted({"".join(q) for q in permutations(num)})
    goal = g[g.index(num) + k]
    d, q = {num: 0}, [num]
    for s in q:
        if s == goal:
            return d[s]
        for i in range(len(s) - 1):
            t = s[:i] + s[i + 1] + s[i] + s[i + 2:]
            if t not in d:
                d[t] = d[s] + 1
                q.append(t)`, n: 25, gen: '(lambda q: ("".join(sorted(q)), R.randint(1, 5)))(R.choice(["1123", "1234", "11223", "12345", "02345"]))', ex: ['swaps_to_kth(\'12345\', 1) == 1', 'swaps_to_kth(\'12345\', 3) == 2'] }),
  fn({ en: 'Digits of `num`; `change[d]` is the replacement of digit d. You may replace all digits of **one** substring. Return the largest result.', hi: '`num` ke digits; `change[d]` digit d ka badal. **Ek** substring ke saare digits badal sakte ho. Sabse bada result return karo.', sig: 'mutate_once(num, change)',
    sol: c`def mutate_once(num, change):
    a, i = list(num), 0
    while i < len(a) and change[int(a[i])] <= int(a[i]):       # start at the first real gain
        i += 1
    while i < len(a) and change[int(a[i])] >= int(a[i]):       # go on as long as nothing is lost
        a[i] = str(change[int(a[i])])
        i += 1
    return "".join(a)`, ref: c`def mutate_once(num, change):
    n = len(num)
    return max(num[:i] + "".join(str(change[int(x)]) for x in num[i:j]) + num[j:] for i in range(n + 1) for j in range(i, n + 1))`, gen: '(rand_str(R, R.randint(1, 6), "0123456789"), rand_list(R, 10, 0, 9))', ex: ['mutate_once(\'28208\', [4, 0, 4, 5, 7, 3, 9, 8, 5, 9]) == \'48208\'', 'mutate_once(\'5\', [6, 0, 5, 5, 1, 5, 7, 1, 7, 9]) == \'5\''] }),
  fn({ en: 'A list was made from an original one by adding the double of each number and shuffling. Return the original (sorted), or [] if the list can\'t be such one.', hi: 'Original list ke har number ka double jodkar shuffle ki gayi. Original (sorted) return karo, ya aisi list ho hi na sakti ho to [].', sig: 'undo_doubling(changed)', one: true,
    sol: c`from collections import Counter

def undo_doubling(changed):
    count, out = Counter(changed), []
    for x in sorted(changed):                            # the smallest one can't be a double (0 is special)
        if count[x] == 0:
            continue
        count[x] -= 1
        if count[2 * x] == 0:
            return []
        count[2 * x] -= 1
        out.append(x)
    return out`, gen: '(lambda a: R.sample(a + [2 * x for x in a], 2 * len(a)))(rand_list(R, R.randint(1, 5), 0, 9)) if R.random() < .7 else rand_list(R, R.randint(1, 6), 0, 6)', ex: ['undo_doubling([2, 2, 7, 4, 4, 8, 14, 0, 1, 0]) == [0, 1, 2, 4, 7]', 'undo_doubling([8, 0, 3, 6, 4, 0]) == [0, 3, 4]'] }),
  fn({ en: 'Bags of beans. Take beans out so that all bags that are not empty have the same number. Return the fewest beans removed.', hi: 'Beans ke bags. Beans nikaalo taaki saare non-empty bags mein barabar beans hon. Kam se kam nikaale beans return karo.', sig: 'fewest_beans(bags)', one: true,
    sol: c`def fewest_beans(bags):
    a, n, total = sorted(bags), len(bags), sum(bags)
    return min(total - x * (n - i) for i, x in enumerate(a))      # the bags from i on keep x each`, ref: c`def fewest_beans(bags):
    return min(sum(b if b < k else b - k for b in bags) for k in range(1, max(bags) + 1))`, gen: 'rand_list(R, R.randint(1, 8), 1, 15)', ex: ['fewest_beans([12, 3, 14, 14, 3, 12, 11, 14]) == 17', 'fewest_beans([6, 9, 3, 15, 7, 11, 12]) == 27'] }),
  fn({ en: 'Street of `H` (hamster) and `.`. A bucket on a free place feeds both neighbours. Fewest buckets so that every hamster is fed, or −1.', hi: '`H` (hamster) aur `.` ki sadak. Khaali jagah ka bucket dono padosiyon ko khilata hai. Har hamster ke liye kam se kam buckets, ya −1.', sig: 'food_buckets(street)', one: true,
    sol: c`def food_buckets(street):
    a, count = list(street), 0
    for i, ch in enumerate(a):
        if ch != "H" or i and a[i - 1] == "B":
            continue
        if i + 1 < len(a) and a[i + 1] == ".":        # to the right: may help the next one too
            a[i + 1] = "B"
        elif i and a[i - 1] == ".":
            a[i - 1] = "B"
        else:
            return -1
        count += 1
    return count`, ref: c`def food_buckets(street):
    n, b = len(street), -1
    free = [i for i in range(n) if street[i] == "."]
    for m in range(1 << len(free)):
        q = {x for i, x in enumerate(free) if m >> i & 1}
        if all(ch == "." or i - 1 in q or i + 1 in q for i, ch in enumerate(street)):
            b = len(q) if b < 0 else min(b, len(q))
    return b`, gen: 'rand_str(R, R.randint(1, 10), "H..")', ex: ['food_buckets(\'..H.H..H..\') == 2', 'food_buckets(\'HHH....H..\') == -1'] }),
  fn({ en: 'Beautiful: even length, and nums[i] ≠ nums[i + 1] for every **even** i. Fewest deletions (the rest moves up)?', hi: 'Sundar: even length, aur har **even** i ke liye nums[i] ≠ nums[i + 1]. Kam se kam deletions (baaki khisakta hai)?', sig: 'beautiful_deletions(nums)', one: true,
    sol: c`def beautiful_deletions(nums):
    size, last = 0, None                          # what is kept
    for x in nums:
        if size % 2 == 0 or x != last:
            size, last = size + 1, x
    return len(nums) - size + size % 2`, ref: c`def beautiful_deletions(nums):
    b = len(nums)
    for m in range(1 << len(nums)):
        q = [x for i, x in enumerate(nums) if m >> i & 1]
        if len(q) % 2 == 0 and all(q[i] != q[i + 1] for i in range(0, len(q), 2)):
            b = min(b, len(nums) - len(q))
    return b`, gen: 'rand_list(R, R.randint(1, 10), 1, 3)', ex: ['beautiful_deletions([1, 2, 3, 2, 2, 3, 2, 2, 3, 1]) == 2', 'beautiful_deletions([3, 3, 3, 3, 2, 1, 3, 1]) == 4'] }),
  fn({ en: 'From `start` to `home` in a grid; entering row r costs `rows[r]`, entering column c costs `cols[c]`. Return the smallest cost. (All costs ≥ 0: which detour could help?)', hi: 'Grid mein `start` se `home`; row r mein jaane ka kharcha `rows[r]`, column c mein `cols[c]`. Sabse kam kharcha return karo. (Saare ≥ 0: kaunsa chakkar madad karega?)', sig: 'go_home(start, home, rows, cols)',
    sol: c`def go_home(start, home, rows, cols):
    def pay(a, b, cost):
        step = 1 if b > a else -1
        return sum(cost[x] for x in range(a + step, b + step, step)) if a != b else 0

    return pay(start[0], home[0], rows) + pay(start[1], home[1], cols)`, gen: '(lambda n, m: ([R.randrange(n), R.randrange(m)], [R.randrange(n), R.randrange(m)], rand_list(R, n, 0, 9), rand_list(R, m, 0, 9)))(R.randint(1, 6), R.randint(1, 6))', ex: ['go_home([2, 3], [3, 2], [3, 8, 8, 6, 3], [1, 9, 0, 5]) == 6', 'go_home([0, 0], [0, 0], [7], [8]) == 0'] }),
  fn({ en: 'A stack (`nums[0]` on top). Exactly k moves: take the top away, or put back any one of the removed numbers. Return the largest possible top, or −1 if the stack is empty at the end in any case.', hi: 'Stack (`nums[0]` top). Theek k moves: top hatao, ya hataye hue mein se koi ek wapas rakho. Sabse bada mumkin top, ya ant mein stack har haal mein khaali ho to −1 return karo.', sig: 'best_top(nums, k)',
    sol: c`def best_top(nums, k):
    n = len(nums)
    if n == 1:
        return -1 if k % 2 else nums[0]
    best = max(nums[:max(0, min(k - 1, n))], default=-1)     # remove k - 1, put the largest back
    if k < n:
        best = max(best, nums[k])                         # remove k
    return best`, ref: c`def best_top(nums, k):
    level = {(tuple(nums), ())}
    for _ in range(k):
        new = set()
        for s, out in level:
            if s:
                new.add((s[1:], tuple(sorted(out + (s[0],)))))
            for i, x in enumerate(out):
                new.add(((x,) + s, out[:i] + out[i + 1:]))
        level = new
    return max((s[0] for s, _ in level if s), default=-1)`, n: 30, gen: '(rand_list(R, R.randint(1, 5), 0, 9), R.randint(0, 6))', ex: ['best_top([0, 2, 2, 0, 3], 3) == 2', 'best_top([9, 5, 6, 9, 9], 5) == 9'] }),
  fn({ en: 'k times: take a pile and remove half of it (rounded down). Return the smallest number of stones left. Max-heap.', hi: 'k baar: ek dher lo aur aadha (neeche round) hatao. Bache pattharon ki sabse kam ginti return karo. Max-heap.', sig: 'halve_piles(piles, k)',
    sol: c`from heapq import heapify, heapreplace

def halve_piles(piles, k):
    heap = [-x for x in piles]
    heapify(heap)
    for _ in range(k):
        heapreplace(heap, heap[0] // 2 if heap[0] % 2 == 0 else (heap[0] - 1) // 2)       # keep the larger half
    return -sum(heap)`, ref: c`def halve_piles(piles, k):
    a = piles[:]
    for _ in range(k):
        i = a.index(max(a))
        a[i] -= a[i] // 2
    return sum(a)`, gen: '(rand_list(R, R.randint(1, 6), 1, 20), R.randint(1, 8))', ex: ['halve_piles([13, 18, 20, 10, 15, 11], 5) == 50', 'halve_piles([2, 6, 15, 3, 16, 19], 6) == 24'] }),
  fn({ en: 'Rings 0 … 11; ring k gives k points to the one with **more** arrows there (a tie or 0 arrows: Alice). `alice[k]` is known; Bob has n arrows. Return Bob\'s largest number of points. 2¹¹ choices.', hi: 'Rings 0 … 11; ring k, **zyada** teer wale ko k points deti hai (barabar ya 0: Alice). `alice[k]` pata; Bob ke n teer. Bob ke sabse zyada points return karo. 2¹¹ choices.', sig: 'archery(n, alice)', n: 12,
    sol: c`def archery(n, alice):
    best = 0
    for mask in range(1 << 12):
        rings = [k for k in range(12) if mask >> k & 1]
        if sum(alice[k] + 1 for k in rings) <= n:
            best = max(best, sum(rings))
    return best`, ref: c`def archery(n, alice):
    d = [0] * (n + 1)
    for k in range(12):
        for s in range(n, alice[k], -1):
            d[s] = max(d[s], d[s - alice[k] - 1] + k)
    return d[n]`, gen: '(lambda a: (sum(a), a))(rand_list(R, 12, 0, 3))', ex: ['archery(15, [0, 2, 0, 2, 2, 3, 0, 2, 2, 0, 0, 2]) == 55', 'archery(8, [1, 0, 0, 0, 3, 1, 0, 0, 0, 1, 2, 0]) == 46'] }),

  h('Windows, places, intervals', 'Windows, jagahein, intervals'),
  fn({ en: 'A ring of 0 and 1. One swap exchanges any two places. Fewest swaps to bring all 1s together (across the end is allowed)?', hi: '0 aur 1 ki ring. Ek swap koi bhi do jagah badalta hai. Saare 1 saath laane ke kam se kam swaps (ant ke paar bhi chalega)?', sig: 'ring_swaps(nums)', one: true,
    sol: c`def ring_swaps(nums):
    n, k = len(nums), sum(nums)
    ring = nums + nums
    inside = best = sum(ring[:k])                    # window of size k: how many ones are in it already?
    for i in range(n):
        inside += ring[i + k] - ring[i]
        best = max(best, inside)
    return k - best`, ref: c`def ring_swaps(nums):
    n, k = len(nums), sum(nums)
    return min(sum(nums[(i + j) % n] == 0 for j in range(k)) for i in range(n))`, gen: 'rand_list(R, R.randint(1, 12), 0, 1)', ex: ['ring_swaps([1, 1, 1, 1, 0, 1, 0, 0, 1, 1, 0, 0]) == 2', 'ring_swaps([1, 0, 1, 0, 1, 1, 1, 0]) == 1'] }),
  fn({ en: 'Binary string, start at place 0 ("0"). From i you may jump to j with i + a ≤ j ≤ i + b if s[j] = "0". Can you reach the last place?', hi: 'Binary string, jagah 0 ("0") se shuru. i se j par kood sakte ho agar i + a ≤ j ≤ i + b aur s[j] = "0". Aakhri jagah pahunch sakte ho?', sig: 'zero_jumps(s, a, b)',
    sol: c`def zero_jumps(s, a, b):
    n = len(s)
    ok, reachable = [True] + [False] * (n - 1), 0        # reachable: number of ok places in the window
    for j in range(1, n):
        if j >= a:
            reachable += ok[j - a]
        if j > b:
            reachable -= ok[j - b - 1]
        ok[j] = s[j] == "0" and reachable > 0
    return ok[-1]`, ref: c`def zero_jumps(s, a, b):
    q, seen = [0], {0}
    for i in q:
        for j in range(i + a, min(i + b, len(s) - 1) + 1):
            if s[j] == "0" and j not in seen:
                seen.add(j)
                q.append(j)
    return len(s) - 1 in seen`, gen: '(lambda a: ("0" + rand_str(R, R.randint(1, 11), "0011"), a, a + R.randint(0, 3)))(R.randint(1, 3))', ex: ['zero_jumps(\'001111110010\', 1, 1) is False', 'zero_jumps(\'011111000010\', 3, 6) is True'] }),
  fn({ en: 'Segments `[start, end, colour]` (half open, different colours) are painted on a line; colours mix to the **sum**. Return the mixed picture as sorted `[start, end, sum]` with borders wherever a segment begins or ends; unpainted parts are left out.', hi: 'Line par segments `[start, end, rang]` (half open, alag rang); rang milkar **jod** bante hain. Mili hui tasveer sorted `[start, end, jod]` mein return karo, border wahan jahan koi segment shuru/khatam; bina rang wale hisse nahi.', sig: 'mixed_painting(segments)', one: true,
    sol: c`def mixed_painting(segments):
    change = {}
    for a, b, colour in segments:
        change[a] = change.get(a, 0) + colour
        change[b] = change.get(b, 0) - colour
    out, mix, before = [], 0, None
    for x in sorted(change):
        if mix:
            out.append([before, x, mix])
        mix, before = mix + change[x], x
    return out`, ref: c`def mixed_painting(segments):
    p = sorted({x for a, b, _ in segments for x in (a, b)})
    o = [[x, y, sum(k for a, b, k in segments if a <= x and y <= b)] for x, y in zip(p, p[1:])]
    return [q for q in o if q[2]]`, gen: '[(lambda a: [a, a + R.randint(1, 8), k])(R.randint(1, 15)) for k in R.sample(range(1, 30), R.randint(1, 5))]', ex: ['mixed_painting([[6, 7, 2], [7, 9, 28]]) == [[6, 7, 2], [7, 9, 28]]', 'mixed_painting([[4, 11, 23]]) == [[4, 11, 23]]'] }),
  fn({ en: 'Rounds begin every 15 minutes (00:00, 00:15, …). You are online from `login` to `logout` ("HH:MM"; an earlier logout means the next day). How many **full** rounds did you play?', hi: 'Rounds har 15 minute (00:00, 00:15, …). Tum `login` se `logout` ("HH:MM"; logout pehle ho to agla din) tak online. Kitne **poore** rounds khele?', sig: 'full_rounds(login, logout)',
    sol: c`def full_rounds(login, logout):
    a, b = (int(t[:2]) * 60 + int(t[3:]) for t in (login, logout))
    if b < a:
        b += 1440
    return max(0, b // 15 - -(-a // 15))`, ref: c`def full_rounds(login, logout):
    a, b = (int(t[:2]) * 60 + int(t[3:]) for t in (login, logout))
    if b < a:
        b += 1440
    return sum(a <= t and t + 15 <= b for t in range(0, 3000, 15))`, gen: 'tuple(f"{R.randint(0, 23):02}:{R.randint(0, 59):02}" for _ in range(2))', ex: ['full_rounds(\'01:03\', \'22:18\') == 84', 'full_rounds(\'01:09\', \'23:01\') == 87'] }),
  fn({ en: 'Rungs at increasing heights; you can climb at most `dist` at a time, from the floor (0). How many rungs must be added to reach the top one?', hi: 'Badhti heights par seedhi ke dande; ek baar mein zyada se zyada `dist` chadh sakte ho, zameen (0) se. Sabse upar tak kitne dande jodne honge?', sig: 'extra_rungs(rungs, dist)',
    sol: c`def extra_rungs(rungs, dist):
    return sum((b - a - 1) // dist for a, b in zip([0] + rungs, rungs))`, ref: c`def extra_rungs(rungs, dist):
    k = at = 0
    for r in rungs:
        while r - at > dist:
            at += dist
            k += 1
        at = r
    return k`, gen: '(sorted(R.sample(range(1, 60), R.randint(1, 8))), R.randint(1, 9))', ex: ['extra_rungs([17, 20, 23, 25, 30, 34, 35, 43], 2) == 16', 'extra_rungs([1, 8, 28, 37, 43, 51], 9) == 2'] }),

  h('Strings and boards', 'Strings aur boards'),
  fn({ en: 'Replace each `(key)` in s by its value from `knowledge` (pairs `[key, value]`), or by `?` if unknown.', hi: 's mein har `(key)` ko `knowledge` (pairs `[key, value]`) ki value se badlo, na ho to `?` se.', sig: 'fill_brackets(s, knowledge)',
    sol: c`def fill_brackets(s, knowledge):
    know, out = dict(map(tuple, knowledge)), []
    for part in s.split("("):
        if ")" in part:
            key, rest = part.split(")")
            out.append(know.get(key, "?") + rest)
        else:
            out.append(part)
    return "".join(out)`, ref: c`def fill_brackets(s, knowledge):
    import re
    k = {a: b for a, b in knowledge}
    return re.sub(r"\((\w+)\)", lambda m: k.get(m.group(1), "?"), s)`, gen: '("".join(R.choice(["(a)", "(b)", "(cd)", "x", "yz"]) for _ in range(R.randint(1, 7))), [[k, rand_str(R, R.randint(1, 3), "pq")] for k in R.sample(["a", "b", "cd"], R.randint(0, 3))])', ex: ['fill_brackets(\'(a)(b)(cd)\', [[\'a\', \'p\'], [\'cd\', \'qq\']]) == \'p?qq\'', 'fill_brackets(\'(b)\', [[\'b\', \'ppp\']]) == \'ppp\''] }),
  fn({ en: 'Can the digit string be cut into at least two numbers such that each next one is exactly 1 smaller? Leading zeros are allowed.', hi: 'Kya digits ki string kam se kam do numbers mein kat sakti hai jisme har agla theek 1 chhota ho? Aage ke zeros chalenge.', sig: 'falls_by_one(s)', one: true,
    sol: c`def falls_by_one(s):
    def go(i, wanted, parts):
        if i == len(s):
            return parts > 1
        x = 0
        for j in range(i, len(s)):
            x = 10 * x + int(s[j])
            if (wanted is None or x == wanted) and go(j + 1, x - 1, parts + 1):
                return True
            if wanted is not None and x > wanted:
                return False
        return False

    return go(0, None, 0)`, ref: c`def falls_by_one(s):
    n = len(s)
    for m in range(1, 1 << n - 1):
        q, a = [], 0
        for i in range(n):
            if i == n - 1 or m >> i & 1:
                q.append(int(s[a:i + 1]))
                a = i + 1
        if all(x - 1 == y for x, y in zip(q, q[1:])):
            return True
    return False`, gen: 'R.choice([rand_str(R, R.randint(1, 8), "0123"), (lambda k: "".join(str(x) for x in range(k, max(-1, k - R.randint(2, 4)), -1)))(R.randint(1, 101))])', ex: ['falls_by_one(\'22131301\') is False', 'falls_by_one(\'47464544\') is True'] }),
  fn({ en: 'The text was written diagonally into a table with `rows` rows (top left to bottom right, next diagonal one place further right, gaps are spaces) and read row by row. Return the original text without spaces at the end.', hi: 'Text ko `rows` rows ki table mein tirchha likha (upar-baayen se neeche-daayen, agli diagonal ek jagah daayen, gaps spaces), phir row by row padha. Asli text, ant ke spaces ke bina, return karo.', sig: 'read_slanted(code, rows)',
    sol: c`def read_slanted(code, rows):
    cols = len(code) // rows
    out = []
    for start in range(cols):
        for i in range(rows):
            if start + i < cols:
                out.append(code[i * cols + start + i])
    return "".join(out).rstrip()`, gen: '(lambda text, r: (lambda q: ("".join("".join(row) for row in q), r))((lambda m: [[text[(j - i) * r + i] if 0 <= (j - i) * r + i < len(text) and j >= i else " " for j in range(m)] for i in range(r)])(-(-len(text) // r) + r - 1)))(rand_str(R, R.randint(1, 9), "abc") + "z", R.randint(1, 4))', ex: ['read_slanted(\'aab    ccz    ba     ab \', 4) == \'acbaacabbz\'', 'read_slanted(\'a    a    z     \', 4) == \'aaz\''] }),
  fn({ en: 'Words with different letters. A target word can be made from a start word by adding **one** new letter and shuffling. How many of the targets can be made? Bit masks in a set.', hi: 'Alag letters wale words. Target, start word mein **ek** naya letter jodkar aur shuffle karke banta hai. Kitne targets ban sakte hain? Set mein bit masks.', sig: 'words_plus_one(start, target)',
    sol: c`def words_plus_one(start, target):
    def mask(w):
        return sum(1 << ord(ch) - 97 for ch in w)

    known = {mask(w) for w in start}
    return sum(any(mask(w) ^ 1 << ord(ch) - 97 in known for ch in w) for w in target)`, ref: c`def words_plus_one(start, target):
    s = [set(w) for w in start]
    return sum(any(q < set(w) and len(q) == len(w) - 1 for q in s) for w in target)`, gen: '(["".join(R.sample("abcde", R.randint(1, 4))) for _ in range(R.randint(1, 5))], ["".join(R.sample("abcde", R.randint(1, 5))) for _ in range(R.randint(1, 5))])', ex: ['words_plus_one([\'ec\', \'ceb\'], [\'a\', \'cbead\', \'cabd\', \'acbe\']) == 1', 'words_plus_one([\'e\', \'b\', \'d\'], [\'bade\']) == 0'] }),
  fn({ en: 'Side view of a box: `#` stone, `*` fixed obstacle, `.` empty. Turn it 90° clockwise; the stones fall down until something stops them. Return the picture as a list of strings.', hi: 'Box ka side view: `#` patthar, `*` pakki rukawat, `.` khaali. 90° clockwise ghumao; patthar tab tak girte hain jab tak kuch na roke. Tasveer strings ki list mein return karo.', sig: 'turn_box(box)', one: true,
    sol: c`def turn_box(box):
    rows = []
    for row in box:                                    # let the stones slide to the right first
        parts = [part.count("#") for part in row.split("*")]
        sizes = [len(part) for part in row.split("*")]
        rows.append("*".join("." * (n - k) + "#" * k for n, k in zip(sizes, parts)))
    return ["".join(q) for q in zip(*rows[::-1])]`, ref: c`def turn_box(box):
    g = [list(q) for q in zip(*box[::-1])]
    for _ in g:
        for i in range(len(g) - 1):
            for j in range(len(g[0])):
                if g[i][j] == "#" and g[i + 1][j] == ".":
                    g[i][j], g[i + 1][j] = ".", "#"
    return ["".join(r) for r in g]`, gen: '(lambda n, m: ["".join(R.choice("##*...") for _ in range(m)) for _ in range(n)])(R.randint(1, 4), R.randint(1, 7))', ex: ['turn_box([\'..*#.*#\']) == [\'.\', \'.\', \'*\', \'.\', \'#\', \'*\', \'#\']', 'turn_box([\'..\', \'*.\']) == [\'*.\', \'..\']'] }),
  fn({ en: '8 × 8 board of `B`, `W`, `.`. A move of `colour` at the free cell (r, c) is legal if from there in some of the 8 directions stands: at least one stone of the other colour, then one of the own colour. Is it?', hi: '`B`, `W`, `.` ka 8 × 8 board. Khaali cell (r, c) par `colour` ka move legal hai agar wahan se 8 directions mein se kisi mein: kam se kam ek doosre rang ka patthar, phir apna ek. Hai kya?', sig: 'legal_move(board, r, c, colour)',
    sol: c`def legal_move(board, r, c, colour):
    other = "W" if colour == "B" else "B"
    for a in (-1, 0, 1):
        for b in (-1, 0, 1):
            i, j, k = r + a, c + b, 0
            while (a or b) and 0 <= i < 8 and 0 <= j < 8 and board[i][j] == other:
                i, j, k = i + a, j + b, k + 1
            if k and 0 <= i < 8 and 0 <= j < 8 and board[i][j] == colour:
                return True
    return False`, gen: '(lambda r, c: (["".join("." if (i, j) == (r, c) else R.choice("BWW....") for j in range(8)) for i in range(8)], r, c, R.choice("BW")))(R.randrange(8), R.randrange(8))', ex: ['legal_move([\'W..WWBWW\', \'W...B.WB\', \'.....B..\', \'.B......\', \'..B.BWW.\', \'.W......\', \'WBWWW.WW\', \'BWWWW..W\'], 0, 2, \'B\') is True', 'legal_move([\'W....WW.\', \'..B.W.W.\', \'.WW.BW.B\', \'..B.B.WB\', \'...BW.WW\', \'W.B..B.W\', \'WW.W..BW\', \'..W.B...\'], 1, 5, \'W\') is False'] }),
  fn({ en: 'Crossword: `#` blocked, letters, spaces. Can `word` be placed horizontally or vertically (both reading directions) so that it fills a whole stretch between blocks/borders and fits the letters there?', hi: 'Crossword: `#` band, letters, spaces. Kya `word` horizontally ya vertically (dono padhne ki directions) rakha ja sakta hai taaki wo blocks/borders ke beech ka poora hissa bhare aur wahan ke letters se mile?', sig: 'fits_crossword(board, word)',
    sol: c`def fits_crossword(board, word):
    lines = ["".join(r) for r in board] + ["".join(q) for q in zip(*board)]
    for line in lines:
        for part in line.split("#"):
            for w in (word, word[::-1]):
                if len(part) == len(w) and all(a in (" ", b) for a, b in zip(part, w)):
                    return True
    return False`, gen: '((lambda n, m: ["".join(R.choice("#  ab") for _ in range(m)) for _ in range(n)])(R.randint(1, 4), R.randint(1, 5)), rand_str(R, R.randint(1, 4), "ab"))', ex: ['fits_crossword([\'a  #b\', \'#b a \', \'   bb\', \'  #a#\'], \'ba\') is True', 'fits_crossword([\'a\', \' \', \'a\'], \'bb\') is False'] }),
  fn({ en: 'Can the list be made strictly increasing by removing exactly one element?', hi: 'Theek ek element hata kar list strictly increasing ban sakti hai?', sig: 'one_removal(nums)', one: true,
    sol: c`def one_removal(nums):
    for i in range(len(nums) - 1):
        if nums[i] >= nums[i + 1]:                       # one of these two must go
            for k in (i, i + 1):
                a = nums[:k] + nums[k + 1:]
                if all(x < y for x, y in zip(a, a[1:])):
                    return True
            return False
    return True`, ref: c`def one_removal(nums):
    return any(all(x < y for x, y in zip(a, a[1:])) for a in (nums[:k] + nums[k + 1:] for k in range(len(nums))))`, gen: 'rand_list(R, R.randint(2, 7), 1, 12)', ex: ['one_removal([12, 7, 7, 12, 4, 10, 12]) is False', 'one_removal([1, 2, 9, 2, 11, 12]) is True'] }),
);
