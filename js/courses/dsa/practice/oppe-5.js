// DSA › Exam practice › Set 5: divide and conquer, dynamic programming, strings. Original problems for CodeSeekho.
import { c, p, h, tip, warn, quiz, mcq, out, fn, cls, prog, lesson } from '../kit.js';

export default lesson('oppe-5', 'Exam set 5: divide & conquer, DP, strings', 'Exam set 5: divide & conquer, DP, strings',
  p(`Weeks 8 to 10: divide and conquer, dynamic programming, string matching.

For a DP question write **three lines of comments** before any code:

1. \`# best[i] means …\` (a full sentence)
2. \`# best[i] = …\` (which last step is possible?)
3. \`# start: … answer: …\`

If you can write these three lines, the program is nearly done. And if you run out of time, a clean recursion with \`@lru_cache\` gives full marks as well.`,
    `Week 8 se 10: divide and conquer, dynamic programming, string matching.

DP sawaal ke liye code se pehle **teen comment lines** likho:

1. \`# best[i] ka matlab …\` (poora vaakya)
2. \`# best[i] = …\` (kaunsa aakhri kadam mumkin hai?)
3. \`# shuru: … jawab: …\`

Ye teen lines likh paaye to program lagbhag ban gaya. Aur time kam ho to \`@lru_cache\` wali saaf recursion bhi poore marks deti hai.`),
  quiz(
    mcq('T(n) = 3 T(n/2) + n. The running time?', 'T(n) = 3 T(n/2) + n. Running time?', ['about n^1.585', 'n log n', 'n²', 'n'], 0, 'log₂ 3 ≈ 1.585: Karatsuba.', 'log₂ 3 ≈ 1.585: Karatsuba.'),
    mcq('Longest common subsequence of "PLANT" and "PANT"?', '"PLANT" aur "PANT" ki longest common subsequence?', ['PANT', 'ANT', 'PLANT', 'PAT'], 0, 'All of PANT is inside PLANT.', 'Poora PANT, PLANT ke andar hai.'),
    mcq('The KMP table (longest border of each beginning) of "ABAB"?', '"ABAB" ki KMP table (har shuruaat ka sabse lamba border)?', ['0 0 1 2', '0 1 2 3', '0 0 0 0', '1 1 2 2'], 0, '"AB" is a beginning and an end of "ABAB".', '"AB", "ABAB" ki shuruaat aur ant dono hai.'),
  ),

  h('Part A: divide and conquer', 'Part A: divide and conquer'),
  fn({ en: 'A knock-out tournament: n = 2ᵏ players with different strengths; neighbours in the list play each other, the winners stay in order and go on. Return the strengths of all players who lost **directly against the champion**, first round first. (Divide and conquer: the champion of each half with his list. The second-best player must be in it: found with only n + log n comparisons!)', hi: 'Knock-out tournament: n = 2ᵏ players, alag-alag taakat; list mein padosi aapas mein khelte hain, jeetne wale usi kram mein aage. Un sab ki taakat return karo jo **seedhe champion se** haare, pehla round pehle. (Divide and conquer: har aadhe ka champion apni list ke saath. Doosra sabse achha player isi mein hai: sirf n + log n comparisons!)', sig: 'lost_to_champion(strength)',
    sol: c`def lost_to_champion(strength):
    def play(lo, hi):
        """(champion of strength[lo:hi], those he has beaten)"""
        if hi - lo == 1:
            return strength[lo], []
        mid = (lo + hi) // 2
        (a, beaten_a), (b, beaten_b) = play(lo, mid), play(mid, hi)
        return (a, beaten_a + [b]) if a > b else (b, beaten_b + [a])
    return play(0, len(strength))[1]`, ref: c`def lost_to_champion(strength):
    best, now, out = max(strength), strength, []
    while len(now) > 1:
        for x, y in zip(now[::2], now[1::2]):
            if best in (x, y):
                out.append(min(x, y))
        now = [max(x, y) for x, y in zip(now[::2], now[1::2])]
    return out`, gen: 'R.sample(range(1, 60), 2 ** R.randint(0, 4))', one: true, ex: ['lost_to_champion([3, 8, 5, 9]) == [5, 8]', 'lost_to_champion([4]) == []'] }),
  fn({ en: 'A list of 0s and 1s sorted in **falling** order (1s first). Return the number of 1s in O(log n).', hi: '**Ghat-te** kram mein sorted 0 aur 1 ki list (1 pehle). 1 ki ginti O(log n) mein return karo.', sig: 'ones_in_front(bits)', one: true, forbid: ['sum', 'count', 'index', 'bisect'],
    sol: c`def ones_in_front(bits):
    low, high = 0, len(bits)
    while low < high:
        mid = (low + high) // 2
        if bits[mid] == 1:
            low = mid + 1
        else:
            high = mid
    return low`, ref: c`def ones_in_front(bits):
    return sum(bits)`, gen: '[1] * R.randint(0, 9) + [0] * R.randint(0, 9)', ex: ['ones_in_front([1, 1, 0, 0, 0]) == 2', 'ones_in_front([]) == 0'] }),
  fn({ en: 'Count the pairs i < j with a[i] > a[j] + d (falls by more than d). n up to 10⁵: do it inside merge sort, before the two sorted halves are merged.', hi: 'i < j aur a[i] > a[j] + d (d se zyada giraawat) wale pairs gino. n 10⁵ tak: merge sort ke andar karo, do sorted aadhon ko merge karne se pehle.', sig: 'big_drops(a, d)',
    sol: c`def big_drops(a, d):
    def go(row):
        if len(row) < 2:
            return row, 0
        m = len(row) // 2
        (x, p), (y, q) = go(row[:m]), go(row[m:])
        k, j = p + q, 0
        for v in x:                                # both halves are sorted: j only moves forwards
            while j < len(y) and v > y[j] + d:
                j += 1
            k += j
        return sorted(x + y), k

    return go(a)[1]`, ref: c`def big_drops(a, d):
    return sum(a[i] > a[j] + d for i in range(len(a)) for j in range(i + 1, len(a)))`, gen: '(rand_list(R, R.randint(0, 12), 0, 30), R.randint(0, 10))', big: '(list(range(40000, 0, -1)), 5)', ex: ['big_drops([10, 3, 8, 1], 4) == 3'] }),
  fn({ en: 'Return the length of the longest block of **equal neighbours** by divide and conquer: each half reports its best block; a block across the middle grows from the middle to both sides. An empty list gives 0.', hi: '**Barabar padosiyon** ke sabse lambe block ki lambai divide and conquer se return karo: har aadha apna sabse achha block batata hai; beech ko paar karne wala block beech se dono taraf badhta hai. Khaali list: 0.', sig: 'longest_block(a)',
    sol: c`def longest_block(a):
    def solve(lo, hi):
        if hi - lo <= 1:
            return hi - lo
        mid = (lo + hi) // 2
        best = max(solve(lo, mid), solve(mid, hi))
        if a[mid - 1] == a[mid]:                       # one block crosses the middle
            i, j = mid - 1, mid
            while i > lo and a[i - 1] == a[mid]:
                i -= 1
            while j < hi - 1 and a[j + 1] == a[mid]:
                j += 1
            best = max(best, j - i + 1)
        return best
    return solve(0, len(a))`, ref: c`def longest_block(a):
    from itertools import groupby
    return max((len(list(g)) for _, g in groupby(a)), default=0)`, gen: 'rand_list(R, R.randint(0, 14), 1, 2)', one: true, ex: ['longest_block([5, 5, 2, 2, 2, 7]) == 3', 'longest_block([]) == 0'] }),

  h('Part B: dynamic programming', 'Part B: dynamic programming'),
  fn({ en: 'A staircase with n steps; you may take 1 or 3 steps at a time, and the steps in `broken` can\'t be used. Count the ways to reach step n from step 0.', hi: 'n seedhiyan; ek baar mein 1 ya 3 seedhi, aur `broken` wali seedhiyan use nahi. Seedhi 0 se n tak ke tareeke gino.', sig: 'stair_ways(n, broken)',
    sol: c`def stair_ways(n, broken):
    # ways[i]: number of ways to stand on step i
    ways = [1] + [0] * n
    for i in range(1, n + 1):
        if i not in broken:
            ways[i] = ways[i - 1] + (ways[i - 3] if i >= 3 else 0)
    return ways[n]`, ref: c`def stair_ways(n, broken):
    def go(i):
        if i == n:
            return 1
        return sum(go(j) for j in (i + 1, i + 3) if j <= n and j not in broken)
    return go(0)`, gen: '(lambda n: (n, R.sample(range(1, n + 1), R.randint(0, min(2, n)))))(R.randint(0, 14))', ex: ['stair_ways(4, []) == 3', 'stair_ways(4, [1]) == 1'] }),
  fn({ en: 'Each day you can work a *light* job (`light[i]`) or a *heavy* job (`heavy[i]`); a heavy job needs a free day directly before it (on day 0 it is always possible). Return the largest total pay.', hi: 'Har din *halka* kaam (`light[i]`) ya *bhaari* kaam (`heavy[i]`); bhaari kaam se theek pehle wala din khaali chahiye (din 0 par hamesha mumkin). Sabse zyada kul kamaai return karo.', sig: 'work_plan(light, heavy)',
    sol: c`def work_plan(light, heavy):
    # best[i]: most pay in the first i days
    n = len(light)
    best = [0] * (n + 1)
    for i in range(1, n + 1):
        best[i] = max(best[i - 1] + light[i - 1], (best[i - 2] if i > 1 else 0) + heavy[i - 1])
    return best[n]`, ref: c`def work_plan(light, heavy):
    n = len(light)
    def go(i, free):
        if i == n:
            return 0
        r = max(go(i + 1, True), light[i] + go(i + 1, False))
        if free:
            r = max(r, heavy[i] + go(i + 1, False))
        return r
    return go(0, True)`, gen: '(lambda n: (rand_list(R, n, 1, 10), rand_list(R, n, 1, 25)))(R.randint(0, 10))', ex: ['work_plan([3, 3, 3], [5, 9, 9]) == 14'] }),
  fn({ en: 'A grid of numbers (coins, may be negative = toll). From top left to bottom right, only right or down. Return the list of the **cells** `(row, column)` of a way with the largest sum (any best one).', hi: 'Numbers ki grid (sikke, negative = toll). Upar-baayen se neeche-daayen, sirf daayen ya neeche. Sabse bade jod wale raaste ke **cells** `(row, column)` ki list return karo (koi bhi best).', sig: 'richest_way(grid)', one: true, mode: 'lambda g, w, a: [tuple(x) for x in g][0] == (0, 0) and tuple(g[-1]) == (len(a[0]) - 1, len(a[0][0]) - 1) and all((c - x, d - y) in ((0, 1), (1, 0)) for (x, y), (c, d) in zip(g, g[1:])) and sum(a[0][x][y] for x, y in g) == sum(a[0][x][y] for x, y in w)',
    sol: c`def richest_way(grid):
    n, m = len(grid), len(grid[0])
    best = [[0] * m for _ in range(n)]              # largest sum of a way that ends here
    for i in range(n):
        for j in range(m):
            before = [best[x][y] for x, y in ((i - 1, j), (i, j - 1)) if x >= 0 and y >= 0]
            best[i][j] = grid[i][j] + (max(before) if before else 0)
    i, j, way = n - 1, m - 1, [(n - 1, m - 1)]
    while i or j:
        if j == 0 or (i and best[i - 1][j] >= best[i][j - 1]):
            i -= 1
        else:
            j -= 1
        way.append((i, j))
    return way[::-1]`, gen: '(lambda n, m: [rand_list(R, m, -5, 9) for _ in range(n)])(R.randint(1, 5), R.randint(1, 5))', ex: ['richest_way([[1, 2], [9, 1]]) == [(0, 0), (1, 0), (1, 1)]'] }),
  fn({ en: 'Marks of the parts of an exam and the minutes they need: `parts = [(marks, minutes), …]`, `total` minutes. Return the list of the part numbers of a best choice (each part completely or not at all; any best one).', hi: 'Exam ke parts ke marks aur minutes: `parts = [(marks, minutes), …]`, kul `total` minutes. Best chunaav ke part numbers return karo (har part poora ya bilkul nahi; koi bhi best).', sig: 'choose_parts(parts, total)', mode: 'lambda g, w, a: len(set(g)) == len(g) and sum(a[0][i][1] for i in g) <= a[1] and sum(a[0][i][0] for i in g) == sum(a[0][i][0] for i in w)',
    sol: c`def choose_parts(parts, total):
    # best[i][t]: most marks from the first i parts within t minutes
    best = [[0] * (total + 1)]
    for marks, minutes in parts:
        old = best[-1]
        best.append([max(old[t], old[t - minutes] + marks) if t >= minutes else old[t] for t in range(total + 1)])
    chosen, t = [], total
    for i in range(len(parts), 0, -1):
        if best[i][t] != best[i - 1][t]:              # part i - 1 was taken
            chosen.append(i - 1)
            t -= parts[i - 1][1]
    return chosen[::-1]`, ref: c`def choose_parts(parts, total):
    b = []
    for m in range(1 << len(parts)):
        q = [i for i in range(len(parts)) if m >> i & 1]
        if sum(parts[i][1] for i in q) <= total and sum(parts[i][0] for i in q) > sum(parts[i][0] for i in b):
            b = q
    return b`, gen: '([(R.randint(1, 12), R.randint(1, 9)) for _ in range(R.randint(0, 8))], R.randint(0, 25))', ex: ['choose_parts([(10, 5), (7, 3), (7, 3)], 6) == [1, 2]'] }),
  fn({ en: 'Two playlists. Return the length of the longest list of songs that appears in both in the same order (not necessarily side by side), and one such list: `(length, songs)`.', hi: 'Do playlists. Dono mein same order mein aane wale gaanon ki sabse lambi list ki length (lagatar zaroori nahi) aur aisi ek list return karo: `(length, songs)`.', sig: 'common_songs(a, b)', mode: 'lambda g, w, a: g[0] == w[0] == len(g[1]) and all((lambda it: all(x in it for x in g[1]))(iter(q)) for q in a)',
    sol: c`def common_songs(a, b):
    n, m = len(a), len(b)
    best = [[0] * (m + 1) for _ in range(n + 1)]      # best[i][j]: for a[i:] and b[j:]
    for i in range(n - 1, -1, -1):
        for j in range(m - 1, -1, -1):
            best[i][j] = 1 + best[i + 1][j + 1] if a[i] == b[j] else max(best[i + 1][j], best[i][j + 1])
    songs, i, j = [], 0, 0
    while i < n and j < m:
        if a[i] == b[j]:
            songs.append(a[i])
            i, j = i + 1, j + 1
        elif best[i + 1][j] >= best[i][j + 1]:
            i += 1
        else:
            j += 1
    return best[0][0], songs`, gen: '([R.choice("ABCD") for _ in range(R.randint(0, 9))], [R.choice("ABCD") for _ in range(R.randint(0, 9))])', ex: ['common_songs(["x", "y", "z"], ["y", "q", "z"]) == (2, ["y", "z"])'] }),
  fn({ en: 'How many typing errors? Turn the word a into b with the fewest steps. One step inserts, deletes or replaces a letter, **or exchanges two neighbouring letters** (`"form"` → `"from"` is 1 step). No letter is touched twice. Extend the edit-distance table by one more case: the last two letters are crossed.', hi: 'Kitni typing galtiyan? Word a ko sabse kam kadam mein b banao. Ek kadam: letter jodna, hatana ya badalna, **ya do padosi letters ki adla-badli** (`"form"` → `"from"` 1 kadam). Koi letter do baar nahi chhua jaata. Edit distance table mein ek case aur jodo: aakhri do letters ulte hain.', sig: 'typo_steps(a, b)',
    sol: c`def typo_steps(a, b):
    n, m = len(a), len(b)
    D = [[i + j if i == 0 or j == 0 else 0 for j in range(m + 1)] for i in range(n + 1)]
    for i in range(1, n + 1):
        for j in range(1, m + 1):
            D[i][j] = min(D[i - 1][j] + 1, D[i][j - 1] + 1, D[i - 1][j - 1] + (a[i - 1] != b[j - 1]))
            if i > 1 and j > 1 and a[i - 1] == b[j - 2] and a[i - 2] == b[j - 1]:
                D[i][j] = min(D[i][j], D[i - 2][j - 2] + 1)        # crossed letters
    return D[n][m]`, ref: c`def typo_steps(a, b):
    from functools import lru_cache
    @lru_cache(None)
    def go(x, y):
        if not x or not y:
            return len(x) + len(y)
        ways = [go(x[1:], y) + 1, go(x, y[1:]) + 1, go(x[1:], y[1:]) + (x[0] != y[0])]
        if len(x) > 1 and len(y) > 1 and x[:2] == y[1::-1]:
            ways.append(go(x[2:], y[2:]) + 1)
        return min(ways)
    return go(a, b)`, gen: '(rand_str(R, R.randint(0, 7), "abc"), rand_str(R, R.randint(0, 7), "abc"))', ex: ['typo_steps("form", "from") == 1', 'typo_steps("chai", "hcay") == 2', 'typo_steps("", "ab") == 2'] }),
  prog({ en: '**Pocket money.** Read the coin values on one line and an amount on the next. Print the smallest number of coins and, on the next line, the coins of one solution in falling order: built by always subtracting the **largest** coin that still allows an optimal rest. If impossible, print `impossible`. For amount 0 print 0 and an empty line.', hi: '**Pocket money.** Ek line mein sikkon ki values, agli mein amount padho. Kam se kam sikke aur agli line mein ek solution ke sikke ghat-te kram mein print karo: hamesha wo **sabse bada** sikka ghatao jisse baaki bhi optimal rahe. Namumkin ho to `impossible`. Amount 0 par 0 aur khaali line.',
    sol: c`coins = sorted(set(map(int, input().split())), reverse=True)
amount = int(input())
INF = float("inf")
best = [0] + [INF] * amount
for s in range(1, amount + 1):
    best[s] = 1 + min((best[s - x] for x in coins if x <= s), default=INF)
if best[amount] == INF:
    print("impossible")
else:
    print(best[amount])
    used, s = [], amount
    while s:
        x = next(x for x in coins if x <= s and best[s - x] == best[s] - 1)
        used.append(x)
        s -= x
    print(*sorted(used, reverse=True))`, inputs: ['1 5 6 9\n11', '4 6\n7', '5\n0'], gen: 'f"{" ".join(str(R.randint(1, 12)) for _ in range(R.randint(1, 4)))}\\n{R.randint(0, 40)}"' }),

  h('Part C: strings', 'Part C: strings'),
  fn({ en: 'Rabin–Karp by hand: the text has only digits, the hash of a window of length m is its value modulo q. Return the list of all start places where the **hash** is equal but the text is **not** (false alarms).', hi: 'Haath se Rabin–Karp: text mein sirf digits, m length ki window ka hash uski value modulo q. Un saari jagahon ki list return karo jahan **hash** barabar hai par text **nahi** (jhoothe alarm).', sig: 'false_alarms(text, pattern, q)',
    sol: c`def false_alarms(text, pattern, q):
    m = len(pattern)
    if m > len(text):
        return []
    goal, value, high = int(pattern) % q, int(text[:m]) % q, pow(10, m - 1, q)
    out = []
    for i in range(len(text) - m + 1):
        if i:                                          # rolling hash: drop the first digit, append the next
            value = ((value - int(text[i - 1]) * high) * 10 + int(text[i + m - 1])) % q
        if value == goal and text[i:i + m] != pattern:
            out.append(i)
    return out`, ref: c`def false_alarms(text, pattern, q):
    m = len(pattern)
    return [i for i in range(len(text) - m + 1) if int(text[i:i + m]) % q == int(pattern) % q and text[i:i + m] != pattern]`, gen: '(rand_str(R, R.randint(1, 20), "0123456789"), rand_str(R, R.randint(1, 3), "0123456789"), R.choice([3, 5, 7, 11, 13]))', ex: ['false_alarms("23590", "35", 7) == []', 'false_alarms("142857", "14", 7) == [1, 2]'] }),
  fn({ en: 'Return, for **Boyer–Moore**, the dict letter → last index in the pattern, and the number of places the pattern moves when `text[i]` doesn\'t match `pattern[j]` (bad character rule, at least 1): `(last, shift)`.', hi: '**Boyer–Moore** ke liye dict letter → pattern mein aakhri index, aur `text[i]`, `pattern[j]` se na mile to pattern kitni jagah khisakta hai (bad character rule, kam se kam 1) return karo: `(last, shift)`.', sig: 'bad_character(pattern, j, ch)',
    sol: c`def bad_character(pattern, j, ch):
    last = {x: i for i, x in enumerate(pattern)}
    return last, max(1, j - last.get(ch, -1))`, gen: '(lambda s: (lambda j: (s, j, R.choice([x for x in "abcd" if x != s[j]])))(R.randrange(len(s))))(rand_str(R, R.randint(1, 7), "abc"))', ex: ['bad_character("abacab", 5, "d") == ({"a": 4, "b": 5, "c": 3}, 6)', 'bad_character("abacab", 5, "a") == ({"a": 4, "b": 5, "c": 3}, 1)'] }),
  fn({ en: 'Return the shortest string that must be written **behind** s to make it a palindrome.', hi: 's ke **peeche** likhi jaane wali sabse chhoti string return karo jisse wo palindrome bane.', sig: 'mirror_tail(s)', one: true,
    sol: c`def mirror_tail(s):
    # longest end of s that is a palindrome: border of reverse(s) + "#" + s
    t = s[::-1] + "#" + s
    border = [0] * len(t)
    for i in range(1, len(t)):
        k = border[i - 1]
        while k and t[i] != t[k]:
            k = border[k - 1]
        border[i] = k + (t[i] == t[k])
    return s[:len(s) - border[-1]][::-1]`, ref: c`def mirror_tail(s):
    for k in range(len(s) + 1):
        t = s + s[:k][::-1]
        if t == t[::-1]:
            return s[:k][::-1]`, gen: 'rand_str(R, R.randint(0, 10), "ab")', big: '"ab" * 30000', ex: ['mirror_tail("abcb") == "a"', 'mirror_tail("aba") == ""'] }),
  fn({ en: 'A trie as nested dicts, the end of a word is marked by the key `"$"` with the value True. Build it from the words.', hi: 'Nested dicts ka trie, word ka ant key `"$"` value True se. Words se banao.', sig: 'word_trie(words)', one: true,
    sol: c`def word_trie(words):
    root = {}
    for word in words:
        node = root
        for ch in word:
            node = node.setdefault(ch, {})
        node["$"] = True
    return root`, gen: '[rand_str(R, R.randint(1, 4), "abc") for _ in range(R.randint(0, 6))]', ex: ['word_trie(["an", "at"]) == {"a": {"n": {"$": True}, "t": {"$": True}}}'] }),
);
