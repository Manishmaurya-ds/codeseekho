// DSA › Practice sets › Set 7: hard problems. Tasks in our own words.
import { c, p, h, tip, quiz, mcq, fn, cls, lesson } from '../kit.js';

export default lesson('set-7', 'Practice set 7: hard', 'Practice set 7: hard',
  p(`"Hard" usually doesn't mean a secret algorithm. It means **two known ideas together**: sorting + heap, binary search + greedy, DP + a clever state, stack + counting. So when you are stuck, try to name both parts.

It is normal to need an hour for one of these, or to need the solution. What counts: afterwards you can explain it to a friend without looking.

**When you are stuck**

- Solve an easier version: only two numbers; no obstacles; k = 1.
- Write the brute force, print results for small inputs, look for a pattern.
- Ask: what does the slow solution compute again and again?`,
    `"Hard" ka matlab aksar koi chhupa algorithm nahi. Matlab **do jaane hue ideas saath**: sorting + heap, binary search + greedy, DP + achhi state, stack + ginti. To atak jao to dono hisson ke naam batane ki koshish karo.

Ek problem par ek ghanta lagna, ya solution dekhna, normal hai. Asli baat: baad mein bina dekhe dost ko samjha sako.

**Atak jao to**

- Aasaan version solve karo: sirf do numbers; rukawat nahi; k = 1.
- Brute force likho, chhote inputs ke results print karo, pattern dhoondho.
- Poochho: slow solution baar-baar kya nikaalta hai?`),
  quiz(
    mcq('"Largest rectangle", "sum over all subarray minimums", "next smaller". Which tool do they share?', '"Largest rectangle", "saare subarray minimums ka jod", "next smaller". Common tool?', [['Monotonic stack', 'Monotonic stack'], ['Trie', 'Trie'], ['Union–find', 'Union–find']], 0, 'For each element: how far is it the smallest?', 'Har element ke liye: kitni door tak wo sabse chhota hai?'),
    mcq('"Smallest possible maximum" or "largest possible minimum" in the task. First idea?', 'Task mein "sabse chhota mumkin maximum" ya "sabse bada mumkin minimum". Pehla idea?', [['Binary search on the answer', 'Jawab par binary search'], ['BFS', 'BFS'], ['Bit masks', 'Bit masks']], 0, 'Checking a guess is often easy.', 'Andaze ko check karna aksar aasaan hota hai.'),
  ),

  h('Two ideas together', 'Do ideas saath'),
  fn({ en: 'Intervals [a, b], a < b, whole numbers. Return the size of the smallest set of whole numbers that has at least **two** in every interval.', hi: 'Intervals [a, b], a < b, poore numbers. Poore numbers ke sabse chhote set ka size return karo jisme har interval ke kam se kam **do** hon.', sig: 'two_in_each(intervals)', one: true, hint: ['Sort by end (equal ends: larger start first) and always take the last possible points.', 'Ant se sort (barabar: badi shuruaat pehle) aur hamesha aakhri mumkin points lo.'],
    sol: c`def two_in_each(intervals):
    x = y = float("-inf")                       # the two largest points so far, x < y
    size = 0
    for a, b in sorted(intervals, key=lambda i: (i[1], -i[0])):
        if a > y:
            x, y, size = b - 1, b, size + 2
        elif a > x:
            x, y, size = y, b, size + 1
    return size`, ref: c`def two_in_each(intervals):
    from itertools import combinations
    pts = range(min(a for a, _ in intervals), max(b for _, b in intervals) + 1)
    for k in range(2, 99):
        for q in combinations(pts, k):
            if all(sum(a <= x <= b for x in q) >= 2 for a, b in intervals):
                return k`, n: 25, gen: '[(lambda a: [a, a + R.randint(1, 4)])(R.randint(0, 6)) for _ in range(R.randint(1, 5))]', ex: ['two_in_each([[1, 3], [6, 10], [1, 5], [6, 10], [4, 7]]) == 4', 'two_in_each([[6, 10], [6, 9], [4, 6]]) == 3'] }),
  fn({ en: 'From (x, y) you may go to (x + y, y) or (x, x + y). Can (tx, ty) be reached from (sx, sy)? Numbers up to 10⁹: go backwards with remainders.', hi: '(x, y) se (x + y, y) ya (x, x + y) ja sakte ho. (sx, sy) se (tx, ty) pahunch sakte ho? Numbers 10⁹ tak: remainders ke saath ulta chalo.', sig: 'reach_point(sx, sy, tx, ty)',
    sol: c`def reach_point(sx, sy, tx, ty):
    while tx > sx and ty > sy:
        if tx > ty:
            tx %= ty
        else:
            ty %= tx
    if tx == sx:
        return ty >= sy and (ty - sy) % sx == 0
    return ty == sy and tx >= sx and (tx - sx) % sy == 0`, ref: c`def reach_point(sx, sy, tx, ty):
    q, seen = [(sx, sy)], set()
    while q:
        x, y = q.pop()
        if (x, y) == (tx, ty):
            return True
        if x > tx or y > ty or (x, y) in seen:
            continue
        seen.add((x, y))
        q += [(x + y, y), (x, x + y)]
    return False`, gen: '(R.randint(1, 4), R.randint(1, 4), R.randint(1, 30), R.randint(1, 30))', n: 80, ex: ['reach_point(4, 1, 16, 20) is False', 'reach_point(1, 1, 16, 15) is True'] }),
  fn({ en: 'n × n board of 0/1. You may swap two rows or two columns. Fewest swaps until no two neighbours are equal (chessboard), or −1.', hi: '0/1 ka n × n board. Do rows ya do columns badal sakte ho. Koi do padosi barabar na hone (shatranj) tak kam se kam swaps, ya −1.', sig: 'to_chessboard(board)', one: true, n: 25,
    sol: c`def to_chessboard(board):
    n = len(board)
    # there may be only one kind of row and its opposite
    if any(board[0][0] ^ board[i][0] ^ board[0][j] ^ board[i][j] for i in range(n) for j in range(n)):
        return -1

    def swaps(line):
        ones = sum(line)
        if abs(2 * ones - n) > 1:
            return None
        wrong = sum(x == i % 2 for i, x in enumerate(line))       # compared with 1 0 1 0 …
        if n % 2:
            return wrong // 2 if wrong % 2 == 0 else (n - wrong) // 2
        return min(wrong, n - wrong) // 2

    a, b = swaps(board[0]), swaps([row[0] for row in board])
    return -1 if a is None or b is None else a + b`, ref: c`def to_chessboard(board):
    n = len(board)
    s = tuple(tuple(r) for r in board)
    ok = lambda t: all(t[i][j] != t[i + 1][j] for i in range(n - 1) for j in range(n)) and all(t[i][j] != t[i][j + 1] for i in range(n) for j in range(n - 1))
    d, q = {s: 0}, [s]
    for t in q:
        if ok(t):
            return d[t]
        for i in range(n):
            for j in range(i):
                a = list(t)
                a[i], a[j] = a[j], a[i]
                b = [list(x) for x in zip(*t)]
                b[i], b[j] = b[j], b[i]
                for u in (tuple(a), tuple(zip(*b))):
                    if u not in d:
                        d[u] = d[t] + 1
                        q.append(u)
    return -1`, gen: '(lambda n: (lambda r, k: [[(i + j) % 2 for j in k] for i in r])(R.sample(range(n), n), R.sample(range(n), n)) if R.random() < .8 else [rand_list(R, n, 0, 1) for _ in range(n)])(R.randint(2, 4))', ex: ['to_chessboard([[1, 0, 1, 0], [1, 0, 1, 0], [0, 1, 0, 1], [0, 1, 0, 1]]) == 1', 'to_chessboard([[0, 1, 0], [1, 0, 1], [0, 1, 0]]) == 0'] }),
  fn({ en: 'Cut the bit list into three non-empty parts with the same binary value (leading zeros don\'t matter). Return `[i, j]`: part 1 ends at i, part 3 begins at j; or [−1, −1]. Any solution.', hi: 'Bit list ko teen non-empty hisson mein kaato jinki binary value same (aage ke zeros matter nahi). `[i, j]` return karo: hissa 1, i par khatam; hissa 3, j se shuru; ya [−1, −1]. Koi bhi.', sig: 'three_parts(bits)', one: true, mode: 'lambda g, w, a: (g == [-1, -1]) == (w == [-1, -1]) and (g == [-1, -1] or 0 <= g[0] < g[1] - 1 < len(a[0]) - 1 and len({int("".join(map(str, q)), 2) for q in (a[0][:g[0] + 1], a[0][g[0] + 1:g[1]], a[0][g[1]:])}) == 1)',
    sol: c`def three_parts(bits):
    ones = [i for i, b in enumerate(bits) if b]
    k, r = divmod(len(ones), 3)
    if r:
        return [-1, -1]
    if k == 0:
        return [0, len(bits) - 1]
    a, b, d = ones[0], ones[k], ones[2 * k]          # the three parts begin here (without zeros)
    size = len(bits) - d                               # the last part fixes the length
    if bits[a:a + size] == bits[b:b + size] == bits[d:]:
        return [a + size - 1, b + size]
    return [-1, -1]`, ref: c`def three_parts(bits):
    n = len(bits)
    v = lambda q: int("".join(map(str, q)), 2)
    for i in range(n - 2):
        for j in range(i + 2, n):
            if v(bits[:i + 1]) == v(bits[i + 1:j]) == v(bits[j:]):
                return [i, j]
    return [-1, -1]`, gen: '(lambda q, z: [0] * R.randint(0, 2) + q + [0] * z + q + [0] * z + q)(rand_list(R, R.randint(1, 3), 0, 1), R.randint(0, 2)) if R.random() < .6 else rand_list(R, R.randint(3, 10), 0, 1)', cases: '[[1, 1, 0, 0, 0, 1, 1, 0, 0, 0, 1, 1, 0], [1, 0, 1, 1, 1, 1]]' }),
  fn({ en: 'Start with `?` × n. A stamp can be pressed at any place (completely inside) and overwrites the letters. Is `target` possible? Return a list of positions in order that produces it, or [].', hi: '`?` × n se shuru. Stamp kisi bhi jagah (poora andar) lagta hai aur letters ke upar likhta hai. `target` ban sakta hai? Use banane wali positions ki list kram mein, ya [] return karo.', sig: 'stamp_moves(stamp, target)', mode: 'lambda g, w, a: (g == []) == (w == []) and (g == [] or (lambda t: [t.__setitem__(slice(i, i + len(a[0])), list(a[0])) for i in g] and "".join(t) == a[1])(["?"] * len(a[1])) and min(g) >= 0 and max(g) + len(a[0]) <= len(a[1]))',
    sol: c`def stamp_moves(stamp, target):
    m, t, moves = len(stamp), list(target), []
    done = [False] * (len(t) - m + 1)
    changed = True
    while changed:                                     # backwards: take stamps away, leaving "?"
        changed = False
        for i in range(len(done)):
            part = t[i:i + m]
            if not done[i] and any(ch != "?" for ch in part) and all(a in ("?", b) for a, b in zip(part, stamp)):
                t[i:i + m] = "?" * m
                done[i] = changed = True
                moves.append(i)
    return moves[::-1] if all(ch == "?" for ch in t) else []`, ref: c`def stamp_moves(stamp, target):
    n, m = len(target), len(stamp)
    s = "?" * n
    d, q = {s: []}, [s]
    for x in q:
        if x == target:
            return d[x]
        for i in range(n - m + 1):
            y = x[:i] + stamp + x[i + m:]
            if y not in d:
                d[y] = d[x] + [i]
                q.append(y)
    return []`, n: 30, gen: '(lambda s, n: (lambda t: (s, t))((lambda x: (lambda f: f(f, "?" * n, 6))(lambda f, x, k: x if k == 0 and "?" not in x else f(f, (lambda i: x[:i] + s + x[i + len(s):])(R.randint(0, n - len(s))), max(0, k - 1))))(0) if R.random() < .7 else rand_str(R, n, "ab")))(rand_str(R, R.randint(1, 3), "ab"), R.randint(3, 6))', cases: '[(\'b\', \'bbbbbb\'), (\'ba\', \'baabba\')]' }),
  fn({ en: 'Count the **different** orders of the numbers in which the sum of each two neighbours is a square number.', hi: 'Numbers ke wo **alag** kram gino jinme har do padosiyon ka jod square number ho.', sig: 'square_orders(nums)', one: true,
    sol: c`from collections import Counter
from math import isqrt

def square_orders(nums):
    count = Counter(nums)
    near = {x: [y for y in count if isqrt(x + y) ** 2 == x + y] for x in count}

    def go(x, left):
        """Ways to finish when x was placed last."""
        if left == 0:
            return 1
        total = 0
        for y in near[x]:
            if count[y]:
                count[y] -= 1
                total += go(y, left - 1)
                count[y] += 1
        return total

    total = 0
    for x in count:
        count[x] -= 1
        total += go(x, len(nums) - 1)
        count[x] += 1
    return total`, ref: c`def square_orders(nums):
    from itertools import permutations
    q = {i * i for i in range(20)}
    return sum(all(a + b in q for a, b in zip(p, p[1:])) for p in set(permutations(nums)))`, gen: '[R.choice([1, 3, 6, 8, 10, 15, 17, 2]) for _ in range(R.randint(1, 6))]', ex: ['square_orders([8, 17, 15, 10, 1, 8]) == 4', 'square_orders([17, 8, 15, 17, 17, 10]) == 0'] }),
  fn({ en: 'Value = sum of |a[i] − a[i + 1]|. You may reverse **one** subarray. Return the largest value. O(n).', hi: 'Value = |a[i] − a[i + 1]| ka jod. **Ek** subarray ulta kar sakte ho. Sabse badi value return karo. O(n).', sig: 'reverse_gain(nums)', one: true,
    sol: c`def reverse_gain(nums):
    pairs = list(zip(nums, nums[1:]))
    total = sum(abs(a - b) for a, b in pairs)
    gain = 0
    for a, b in pairs:                                    # reverse a beginning or an end
        gain = max(gain, abs(nums[0] - b) - abs(a - b), abs(nums[-1] - a) - abs(a - b))
    low = max((min(p) for p in pairs), default=0)         # two edges whose ranges don't overlap
    high = min((max(p) for p in pairs), default=0)
    return total + max(gain, 2 * (low - high))`, ref: c`def reverse_gain(nums):
    n = len(nums)
    v = lambda a: sum(abs(x - y) for x, y in zip(a, a[1:]))
    return max(v(nums[:i] + nums[i:j][::-1] + nums[j:]) for i in range(n) for j in range(i + 1, n + 1))`, gen: 'rand_list(R, R.randint(1, 9), -9, 9)', ex: ['reverse_gain([-1, -5, 6, -2, 7, -5, 3, -6, -7]) == 70', 'reverse_gain([-4, 6, 8, 1, -9, 4, -9]) == 68'] }),
  fn({ en: 'Choose as many non-overlapping, non-empty substrings as possible such that a substring with a letter contains **all** occurrences of it. Among the best choices take the one with the smallest total length. Return them sorted.', hi: 'Zyada se zyada non-overlapping, non-empty substrings chuno; kisi letter wala substring us letter ki **saari** jagah rakhe. Best mein se sabse kam kul length wala. Sorted return karo.', sig: 'closed_pieces(s)', one: true,
    sol: c`def closed_pieces(s):
    first = {ch: s.index(ch) for ch in s}
    last = {ch: s.rindex(ch) for ch in s}
    out, end = [], -1                                    # end of the last chosen piece
    for i, ch in enumerate(s):
        if i != first[ch]:
            continue
        j, k = last[ch], i                               # grow the piece that begins at i
        while k <= j:
            if first[s[k]] < i:
                break                                    # can't begin here
            j = max(j, last[s[k]])
            k += 1
        else:
            if i > end:
                out.append(s[i:j + 1])
            else:
                out[-1] = s[i:j + 1]                     # lies inside the last one: shorter is better
            end = j
    return sorted(out)`, ref: c`def closed_pieces(s):
    n = len(s)
    good = [(i, j) for i in range(n) for j in range(i + 1, n + 1) if not set(s[i:j]) & set(s[:i] + s[j:])]
    best = (0, 0, [])
    for m in range(1, 1 << len(good)):
        q = [g for k, g in enumerate(good) if m >> k & 1]
        if all(a[1] <= b[0] for a, b in zip(q, q[1:])):
            t = (-len(q), sum(j - i for i, j in q), sorted(s[i:j] for i, j in q))
            best = min(best, t)
    return best[2]`, n: 25, gen: 'rand_str(R, R.randint(1, 8), "abc")', ex: ['closed_pieces(\'aaaaaacb\') == [\'aaaaaa\', \'b\', \'c\']', 'closed_pieces(\'abbbaabc\') == [\'abbbaab\', \'c\']'] }),
  fn({ en: 'Two sorted lists of different numbers. Walk through one from the left; at a number that is in both you may change the list. Collect the numbers you pass (a common one once). Return the largest sum mod 10⁹ + 7.', hi: 'Alag numbers ki do sorted lists. Ek mein baayen se chalo; dono mein maujood number par list badal sakte ho. Raaste ke numbers jodo (common ek baar). Sabse bada jod mod 10⁹ + 7 return karo.', sig: 'two_list_walk(a, b)',
    sol: c`def two_list_walk(a, b):
    i = j = x = y = 0                                  # x, y: best sums on the way in a / in b
    while i < len(a) or j < len(b):
        if j == len(b) or i < len(a) and a[i] < b[j]:
            x += a[i]
            i += 1
        elif i == len(a) or b[j] < a[i]:
            y += b[j]
            j += 1
        else:                                           # a common number: join the ways
            x = y = max(x, y) + a[i]
            i, j = i + 1, j + 1
    return max(x, y) % (10 ** 9 + 7)`, ref: c`def two_list_walk(a, b):
    def go(p, q, i):
        if i == len(p):
            return 0
        r = go(p, q, i + 1)
        if p[i] in q:
            r = max(r, go(q, p, q.index(p[i]) + 1))
        return p[i] + r
    return max(go(a, b, 0), go(b, a, 0)) % (10 ** 9 + 7)`, gen: '(sorted(R.sample(range(1, 20), R.randint(1, 7))), sorted(R.sample(range(1, 20), R.randint(1, 7))))', ex: ['two_list_walk([5, 8, 12, 14, 15, 18], [1, 3, 5, 8, 12, 17]) == 76', 'two_list_walk([3, 6, 10, 13, 18], [11]) == 50'] }),
  fn({ en: 'You stand at `me` and may turn; your field of view has `angle` degrees (borders included). Points at your own place are always visible. Return the most visible points. Sort the angles, window over the doubled list.', hi: 'Tum `me` par khade ho aur ghoom sakte ho; nazar `angle` degrees (borders shaamil). Tumhari apni jagah ke points hamesha dikhte hain. Zyada se zyada dikhne wale points return karo. Angles sort karo, doubled list par window.', sig: 'visible_points(points, angle, me)',
    sol: c`from math import atan2, degrees

def visible_points(points, angle, me):
    here, a = 0, []
    for x, y in points:
        if (x, y) == tuple(me):
            here += 1
        else:
            a.append(degrees(atan2(y - me[1], x - me[0])))
    a.sort()
    a += [v + 360 for v in a]
    i = best = 0
    for j, v in enumerate(a):
        while v - a[i] > angle + 1e-9:
            i += 1
        best = max(best, j - i + 1)
    return here + min(best, len(a) // 2)`, ref: c`def visible_points(points, angle, me):
    from math import atan2, degrees
    h = sum(tuple(p) == tuple(me) for p in points)
    a = [degrees(atan2(y - me[1], x - me[0])) % 360 for x, y in points if (x, y) != tuple(me)]
    return h + max([sum((v - s) % 360 <= angle + 1e-9 or (v - s) % 360 > 360 - 1e-9 for v in a) for s in a], default=0)`, gen: '([[R.randint(0, 4), R.randint(0, 4)] for _ in range(R.randint(1, 9))], R.choice([0, 30, 45, 90, 180, 200]), [R.randint(0, 4), R.randint(0, 4)])', ex: ['visible_points([[0, 1], [1, 4], [1, 2], [4, 1]], 180, [0, 0]) == 4', 'visible_points([[3, 0], [3, 2]], 0, [0, 1]) == 1'] }),
  fn({ en: 'Give each cell the smallest possible rank ≥ 1 such that within a row or column: smaller value → smaller rank, equal value → equal rank. Union–find for equal values, from small to large.', hi: 'Har cell ko sabse chhota mumkin rank ≥ 1 do taaki row ya column mein: chhoti value → chhota rank, barabar value → barabar rank. Barabar values ke liye union–find, chhote se bade.', sig: 'rank_table(matrix)', one: true, n: 30,
    sol: c`def rank_table(matrix):
    n, m = len(matrix), len(matrix[0])
    places = {}
    for i, row in enumerate(matrix):
        for j, x in enumerate(row):
            places.setdefault(x, []).append((i, j))
    top = [0] * (n + m)                                  # largest rank so far in row i / column n + j
    out = [[0] * m for _ in range(n)]
    for x in sorted(places):
        group = {}

        def find(v):
            while group.setdefault(v, v) != v:
                group[v] = group[group[v]]
                v = group[v]
            return v

        for i, j in places[x]:                           # equal values in one row or column belong together
            group[find(i)] = find(n + j)
        rank = {}
        for v in list(group):
            r = find(v)
            rank[r] = max(rank.get(r, 0), top[v])
        for i, j in places[x]:
            out[i][j] = top[i] = top[n + j] = rank[find(i)] + 1
    return out`, ref: c`def rank_table(matrix):
    n, m = len(matrix), len(matrix[0])
    r = [[1] * m for _ in range(n)]
    C = [(i, j) for i in range(n) for j in range(m)]
    ch = True
    while ch:
        ch = False
        for i, j in C:
            for x, y in C:
                if (x == i) != (y == j):
                    need = r[x][y] + (matrix[x][y] < matrix[i][j]) if matrix[x][y] <= matrix[i][j] else 0
                    if r[i][j] < need:
                        r[i][j], ch = need, True
    return r`, gen: '(lambda n, m: [rand_list(R, m, 1, 6) for _ in range(n)])(R.randint(1, 4), R.randint(1, 4))', ex: ['rank_table([[1, 6], [6, 1], [3, 2]]) == [[1, 3], [4, 1], [3, 2]]', 'rank_table([[1, 1, 2, 5]]) == [[1, 1, 2, 3]]'] }),
  fn({ en: 'List of 0 and 1. Fewest swaps of neighbours so that some k ones stand together. Positions of the ones minus their index, then the median.', hi: '0 aur 1 ki list. Kam se kam padosi swaps taaki koi k ones saath hon. Ones ki positions minus unka index, phir median.', sig: 'k_ones_together(nums, k)',
    sol: c`def k_ones_together(nums, k):
    ones = [i for i, x in enumerate(nums) if x]
    p = [x - i for i, x in enumerate(ones)]            # now "standing together" means "equal"
    prefix = [0]
    for x in p:
        prefix.append(prefix[-1] + x)
    best = float("inf")
    for i in range(len(p) - k + 1):
        m = i + k // 2
        left = p[m] * (m - i) - (prefix[m] - prefix[i])
        right = prefix[i + k] - prefix[m] - p[m] * (i + k - m)
        best = min(best, left + right)
    return best`, ref: c`def k_ones_together(nums, k):
    ones = [i for i, x in enumerate(nums) if x]
    b = 10 ** 9
    for i in range(len(ones) - k + 1):
        q = ones[i:i + k]
        b = min(b, min(sum(abs(x - (s + j)) for j, x in enumerate(q)) for s in range(len(nums) - k + 1)))
    return b`, gen: '(lambda a: (a, R.randint(1, max(1, sum(a)))))(rand_list(R, R.randint(0, 10), 0, 1) + [1])', ex: ['k_ones_together([1, 0, 0, 1, 0, 0, 0, 0, 1, 1, 1], 5) == 10', 'k_ones_together([1, 0, 1, 0, 0, 0, 1], 2) == 1'] }),
  fn({ en: 'Cube boxes in the corner of a room (two walls); a box may stand on another only if all four sides of the lower one touch a wall or another box. Return the smallest number of boxes that touch the **floor** for n boxes.', hi: 'Kamre ke kone mein cube boxes; box doosre par tabhi jab neeche wale ki chaaron sides deewar ya box chhooein. n boxes ke liye **farsh** chhoone wale kam se kam boxes return karo.', sig: 'floor_boxes(n)', one: true, hint: ['Full corner pyramids: 1, 1 + 3, 1 + 3 + 6, … After that, the i-th additional floor box makes room for i boxes.', 'Poore kone wale pyramids: 1, 1 + 3, 1 + 3 + 6, … Uske baad i-va extra farsh box i boxes ki jagah deta hai.'],
    sol: c`def floor_boxes(n):
    boxes = floor = layer = 0
    while boxes + floor + layer + 1 <= n:            # one more complete layer at the bottom
        layer += 1
        floor += layer
        boxes += floor
    extra = 0
    while boxes < n:
        extra += 1
        boxes += extra
        floor += 1
    return floor`, ref: c`def floor_boxes(n):
    f, total, k = 0, 0, 0
    while total < n:
        k += 1
        for i in range(1, k + 1):
            f += 1
            total += i
            if total >= n:
                return f`, gen: 'R.randint(1, 500)', ex: ['floor_boxes(500) == 100', 'floor_boxes(181) == 51'] }),
  fn({ en: 'Tree with root 0 and values 1 … 50. For each vertex: the **nearest ancestor** whose value is coprime to its own, or −1. Keep for each value the stack of its last vertices on the way down.', hi: 'Root 0 aur values 1 … 50 wala tree. Har vertex ke liye: **sabse paas ka ancestor** jiski value uske saath coprime ho, ya −1. Neeche jaate waqt har value ke aakhri vertices ka stack rakho.', sig: 'coprime_ancestors(nums, edges)',
    sol: c`from math import gcd

def coprime_ancestors(nums, edges):
    n = len(nums)
    near = [[] for _ in range(n)]
    for a, b in edges:
        near[a].append(b)
        near[b].append(a)
    path = {}                                           # value -> stack of (depth, vertex) on the current way
    out, stack = [-1] * n, [(0, -1, 0, False)]
    while stack:
        v, parent, depth, leaving = stack.pop()
        if leaving:
            path[nums[v]].pop()
            continue
        out[v] = max((row[-1] for x, row in path.items() if row and gcd(x, nums[v]) == 1), default=(-1, -1))[1]
        path.setdefault(nums[v], []).append((depth, v))
        stack.append((v, parent, depth, True))
        stack.extend((w, v, depth + 1, False) for w in near[v] if w != parent)
    return out`, ref: c`def coprime_ancestors(nums, edges):
    from math import gcd
    n = len(nums)
    par, q = {0: -1}, [0]
    for v in q:
        for a, b in edges:
            for x, y in ((a, b), (b, a)):
                if x == v and y not in par:
                    par[y] = v
                    q.append(y)
    o = []
    for v in range(n):
        u = par[v]
        while u != -1 and gcd(nums[u], nums[v]) > 1:
            u = par[u]
        o.append(u)
    return o`, gen: '(lambda n: (rand_list(R, n, 1, 12), [[R.randint(0, i - 1), i] for i in range(1, n)]))(R.randint(1, 10))', ex: ['coprime_ancestors([8, 1, 9, 9], [[0, 1], [0, 2], [1, 3]]) == [-1, 0, 0, 1]', 'coprime_ancestors([4, 12], [[0, 1]]) == [-1, -1]'] }),
  fn({ en: 'Packages and several suppliers, each with a list of box sizes (as many of each as you like). Choose **one** supplier; each package goes into its own box. Return the smallest total waste (box − package) mod 10⁹ + 7, or −1. Sort + binary search per box size.', hi: 'Packages aur kai suppliers, har ek ke box sizes (jitne chaho). **Ek** supplier chuno; har package apne box mein. Sabse kam kul waste (box − package) mod 10⁹ + 7, ya −1. Sort + har box size par binary search.', sig: 'box_waste(packages, suppliers)',
    sol: c`from bisect import bisect_right

def box_waste(packages, suppliers):
    a = sorted(packages)
    best = float("inf")
    for boxes in suppliers:
        boxes = sorted(boxes)
        if boxes[-1] < a[-1]:
            continue
        total = i = 0
        for size in boxes:
            j = bisect_right(a, size)                    # all packages up to this size not packed yet
            total += size * (j - i)
            i = j
        best = min(best, total)
    return (best - sum(a)) % (10 ** 9 + 7) if best < float("inf") else -1`, ref: c`def box_waste(packages, suppliers):
    r = []
    for b in suppliers:
        if max(b) >= max(packages):
            r.append(sum(min(x for x in b if x >= p) - p for p in packages))
    return min(r) % (10 ** 9 + 7) if r else -1`, gen: '(rand_list(R, R.randint(1, 7), 1, 12), [rand_list(R, R.randint(1, 3), 3, 15) for _ in range(R.randint(1, 4))])', ex: ['box_waste([7, 3, 12, 7, 7], [[12, 14, 5], [9, 6], [7]]) == 17', 'box_waste([4, 4], [[8, 3], [11, 9]]) == 8'] }),
  fn({ en: 'Return the alphabetically smallest subsequence of s of length k that contains `letter` at least `times` times (always possible). Monotonic stack with two counters.', hi: 's ki length k ki alphabet mein sabse chhoti subsequence return karo jisme `letter` kam se kam `times` baar ho (hamesha mumkin). Do counters wala monotonic stack.', sig: 'smallest_choice(s, k, letter, times)',
    sol: c`def smallest_choice(s, k, letter, times):
    stack, left = [], s.count(letter)                   # left: how many of the letter are still to come
    have = 0
    for i, ch in enumerate(s):
        while stack and stack[-1] > ch and len(stack) - 1 + len(s) - i >= k:
            if stack[-1] == letter:
                if have - 1 + left < times:
                    break
                have -= 1
            stack.pop()
        if len(stack) < k:
            if ch == letter:
                stack.append(ch)
                have += 1
            elif k - len(stack) > times - have:          # keep room for the letters we still need
                stack.append(ch)
        left -= ch == letter
    return "".join(stack)`, ref: c`def smallest_choice(s, k, letter, times):
    from itertools import combinations
    return min("".join(q) for q in combinations(s, k) if q.count(letter) >= times)`, gen: '(lambda s, l: (lambda t: (s, R.randint(max(t, 1), len(s)), l, t))(R.randint(1, s.count(l))))(*(lambda s: (s, R.choice(s)))(rand_str(R, R.randint(1, 9), "abc")))', ex: ['smallest_choice(\'bbbbcaccc\', 9, \'b\', 4) == \'bbbbcaccc\'', 'smallest_choice(\'ccbabcbb\', 3, \'c\', 1) == \'abc\''] }),
  fn({ en: 'Event simulation. `n` boxes on the right, workers `[to right, pick, to left, put]`. The bridge carries one worker at a time. When it is free: first a worker waiting on the **right**, else one on the left (while boxes are left); among the waiting the least efficient (largest to-right + to-left, then larger index). Return the minute when the last box arrives on the left side of the bridge.', hi: 'Event simulation: daayen `n` boxes, workers `[daayen jaana, uthana, baayen aana, rakhna]`. Bridge par ek samay ek worker. Khaali ho to: pehle **daayen** intezaar karta worker, warna baayen wala (jab tak boxes bache); intezaar walon mein sabse kam efficient (daayen + baayen sabse bada, phir bada index). Aakhri box ke bridge ke baayen pahunchne ka minute return karo.', sig: 'last_box_minute(n, workers)', n: 30,
    sol: c`from heapq import heappop, heappush

def last_box_minute(n, workers):
    slow = lambda i: (-(workers[i][0] + workers[i][2]), -i)
    left, right = [], []                                  # waiting at the bridge: the slowest first
    busy_left, busy_right = [], []                        # (free at, worker): putting down / picking up
    for i in range(len(workers)):
        heappush(left, (slow(i), i))
    now, to_fetch, to_bring = 0, n, n
    while to_bring:
        while busy_left and busy_left[0][0] <= now:
            _, i = heappop(busy_left)
            heappush(left, (slow(i), i))
        while busy_right and busy_right[0][0] <= now:
            _, i = heappop(busy_right)
            heappush(right, (slow(i), i))
        if right:
            _, i = heappop(right)
            now += workers[i][2]
            to_bring -= 1
            heappush(busy_left, (now + workers[i][3], i))
        elif left and to_fetch:
            _, i = heappop(left)
            now += workers[i][0]
            to_fetch -= 1
            heappush(busy_right, (now + workers[i][1], i))
        else:                                             # nobody can go: jump to the next event
            events = [q[0][0] for q in ([busy_left] if to_fetch else []) + [busy_right] if q]
            now = min(events)
    return now`, ref: c`def last_box_minute(n, workers):
    k = len(workers)
    key = lambda i: (workers[i][0] + workers[i][2], i)
    state = [("L", 0)] * k                                # (side, free from minute)
    t, free, fetch, bring = 0, 0, n, n
    while bring:
        if t >= free:
            r = [i for i in range(k) if state[i][0] == "R" and state[i][1] <= t]
            l = [i for i in range(k) if state[i][0] == "L" and state[i][1] <= t]
            if r:
                i = max(r, key=key)
                free = t + workers[i][2]
                state[i] = ("L", free + workers[i][3])
                bring -= 1
                if not bring:
                    return free
            elif l and fetch:
                i = max(l, key=key)
                free = t + workers[i][0]
                state[i] = ("R", free + workers[i][1])
                fetch -= 1
        t += 1`, gen: '(R.randint(1, 5), [rand_list(R, 4, 1, 6) for _ in range(R.randint(1, 4))])', ex: ['last_box_minute(1, [[2, 5, 4, 5], [1, 5, 5, 4], [5, 1, 3, 2]]) == 9', 'last_box_minute(2, [[1, 2, 3, 3], [2, 4, 1, 6]]) == 8'] }),
  fn({ en: 'Bits 0 … n − 1, only place p is 1. One step reverses a subarray of length k, but the 1 may never land on a `banned` place. Return for each place the fewest steps to bring the 1 there (−1 if impossible).', hi: 'Bits 0 … n − 1, sirf jagah p par 1. Ek step k length ka subarray ulta karta hai, par 1 kabhi `banned` jagah na jaye. Har jagah ke liye 1 ko wahan laane ke kam se kam steps (namumkin: −1).', sig: 'reverse_steps(n, p, banned, k)',
    sol: c`def reverse_steps(n, p, banned, k):
    # free places of each parity in a "next free" chain, so that each one is visited only once
    after = list(range(n + 2))

    def find(i):
        while after[i] != i:
            after[i] = after[after[i]]
            i = after[i]
        return i

    for b in banned + [p]:
        after[b] = b + 2 if b + 2 <= n + 1 else n + 1 if (n + 1 - b) % 2 == 0 else n
    dist = [-1] * n
    dist[p], queue = 0, [p]
    for i in queue:
        low = max(i - k + 1, k - 1 - i)                  # reachable places: low, low + 2, …, high
        high = min(i + k - 1, 2 * n - k - 1 - i)
        j = find(low)
        while j <= high:
            dist[j] = dist[i] + 1
            queue.append(j)
            after[j] = j + 2 if j + 2 <= n + 1 else n + 1 if (n + 1 - j) % 2 == 0 else n
            j = find(j)
    return dist`, ref: c`def reverse_steps(n, p, banned, k):
    d, q = {p: 0}, [p]
    for i in q:
        for a in range(max(0, i - k + 1), min(i, n - k) + 1):
            j = a + (a + k - 1 - i)
            if j not in d and j not in banned:
                d[j] = d[i] + 1
                q.append(j)
    return [d.get(i, -1) for i in range(n)]`, n: 80, gen: '(lambda n, p: (n, p, R.sample([x for x in range(n) if x != p], R.randint(0, (n - 1) // 2)), R.randint(1, n)))(*(lambda n: (n, R.randrange(n)))(R.randint(1, 10)))', ex: ['reverse_steps(8, 2, [5, 6, 4], 2) == [2, 1, 0, 1, -1, -1, -1, -1]', 'reverse_steps(4, 1, [], 1) == [-1, 0, -1, -1]'] }),
);
