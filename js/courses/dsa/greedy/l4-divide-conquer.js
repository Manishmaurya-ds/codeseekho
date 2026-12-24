// DSA › Greedy and divide & conquer › 4. Divide and conquer. Original lesson for CodeSeekho.
import { c, p, h, tip, warn, ex, quiz, mcq, fn, lesson } from '../kit.js';

const withRun = (stub, sol, runner) => ({
  starter: `${stub.trim()}\n\n\n# test helper: leave this part as it is\n${runner.trim()}\n`,
  sol: `${sol.trim()}\n\n\n${runner.trim()}`,
});

export default lesson('divide-conquer', 'Divide and conquer: split, solve, combine', 'Divide and conquer: baanto, hal karo, jodo',
  p(`You must find the oldest book in a library with 8 rooms. You ask 2 friends: each takes half of the rooms. Each of them asks 2 friends again … In the end everybody only compares **two** books and passes the older one up.

**Divide and conquer** has three steps:

1. **Divide** the problem into smaller problems of the same kind.
2. **Conquer** them, by recursion. Very small ones are solved directly.
3. **Combine** the results.

You already know merge sort (all the work is in *combine*), quick sort (all the work is in *divide*) and binary search (only one part is needed). This lesson shows problems where the combining step is the clever part.`,
    `8 kamron wali library mein sabse purani kitaab dhoondhni hai. 2 doston se kehte ho: har ek aadhe kamre le. Wo bhi 2-2 doston se kehte hain … Ant mein har koi sirf **do** kitaabein compare karta aur purani wali upar deta hai.

**Divide and conquer** ke teen steps:

1. **Divide**: problem ko usi tarah ke chhote problems mein baanto.
2. **Conquer**: unhe recursion se hal karo. Bahut chhote seedhe hal.
3. **Combine**: results jodo.

Merge sort (saara kaam *combine* mein), quick sort (saara *divide* mein) aur binary search (sirf ek hissa chahiye) tum jaante ho. Ye lesson wo problems dikhata hai jinme jodne wala step chatur hissa hai.`),
  h('How long does it take?', 'Kitna time lagta hai?'),
  p(`If a problem of size n is split into **a** problems of size **n / b**, and dividing + combining costs nᵈ, then T(n) = a · T(n/b) + nᵈ. Draw the tree of calls: on level k there are aᵏ problems, each costing (n / bᵏ)ᵈ. So the cost of a level is multiplied by **a / bᵈ** from one level to the next:

| Compare a with bᵈ | Where is the work? | T(n) | Example |
|---|---|---|---|
| a < bᵈ | at the top | O(nᵈ) | quick select on average |
| a = bᵈ | the same on every level | O(nᵈ log n) | merge sort: a = 2, b = 2, d = 1 |
| a > bᵈ | in the leaves | O(n^(log_b a)) | Karatsuba: a = 3, b = 2, d = 1 → n^1.585 |

This is the **master theorem**. You needn't learn it by heart if you can draw the tree.`,
    `n size ka problem **n / b** size ke **a** problems mein bante, aur divide + combine ka kharcha nᵈ ho, to T(n) = a · T(n/b) + nᵈ. Calls ka tree banao: level k par aᵏ problems, har ek ka kharcha (n / bᵏ)ᵈ. To ek level se agle par kharcha **a / bᵈ** se multiply hota hai:

| a ko bᵈ se compare | Kaam kahan? | T(n) | Example |
|---|---|---|---|
| a < bᵈ | sabse upar | O(nᵈ) | average quick select |
| a = bᵈ | har level par same | O(nᵈ log n) | merge sort: a = 2, b = 2, d = 1 |
| a > bᵈ | leaves mein | O(n^(log_b a)) | Karatsuba: a = 3, b = 2, d = 1 → n^1.585 |

Ye **master theorem** hai. Tree bana sakte ho to ratne ki zaroorat nahi.`),
  h('Closest pair of points', 'Sabse paas ke do points'),
  p(`1000 ships on a map: which two are closest to each other? Comparing all pairs is O(n²). With divide and conquer O(n log n) is possible:

1. Sort by x and cut in the middle with a vertical line.
2. Find the closest distance d in the left and in the right half.
3. A closer pair can now only consist of one left and one right point, both nearer than d to the line. Look only at this **strip**, sorted by y. For each point only the next few points in the strip can be nearer than d (at most 7!), because within each half all points are at least d apart, so a small box has room for only few of them.

So the combining step costs O(n), and T(n) = 2T(n/2) + O(n) = O(n log n).`,
    `Map par 1000 jahaaz: kaunse do sabse paas hain? Saare pairs compare karna O(n²). Divide and conquer se O(n log n) mumkin hai:

1. x se sort karo aur beech mein khadi line se kaato.
2. Baayen aur daayen aadhe mein sabse kam distance d dhoondho.
3. Ab isse paas ka pair sirf ek baayen aur ek daayen point ka ho sakta hai, dono line se d se kam door. Sirf ye **strip** dekho, y se sorted. Har point ke liye strip mein agle kuch points hi d se paas ho sakte hain (zyada se zyada 7!), kyunki har aadhe mein saare points kam se kam d door hain, to chhote box mein kam hi samaate hain.

To combine step O(n), aur T(n) = 2T(n/2) + O(n) = O(n log n).`),
  h('Multiplying huge numbers: three instead of four', 'Bade numbers ka multiply: chaar ke bajaye teen'),
  ex('Karatsuba counts his multiplications', 'Karatsuba apne multiplications ginta hai', c`def school(n):                                   # 4 products of half the length
    return 1 if n == 1 else 4 * school(n // 2)

def karatsuba(x, y, count):
    if x < 10 or y < 10:
        count[0] += 1
        return x * y
    half = max(len(str(x)), len(str(y))) // 2
    p = 10 ** half
    a, b = divmod(x, p)                          # x = a * p + b
    c, d = divmod(y, p)                          # y = c * p + d
    ac = karatsuba(a, c, count)
    bd = karatsuba(b, d, count)
    middle = karatsuba(a + b, c + d, count) - ac - bd      # = a*d + b*c with ONE product
    return ac * p * p + middle * p + bd

for digits in (4, 16, 64, 256):
    x, y = int("7" * digits), int("6" * digits)
    count = [0]
    assert karatsuba(x, y, count) == x * y
    print(f"{digits:>4} digits: school {school(digits):>6} small products, Karatsuba {count[0]:>5}")`,
    `- (a·p + b)(c·p + d) = ac·p² + (ad + bc)·p + bd needs four products. But ad + bc = (a + b)(c + d) − ac − bd, and ac and bd are there already. So **three** are enough.
- 4 products: T(n) = 4T(n/2) + O(n) = O(n²). 3 products: O(n^1.585). For very small numbers it doesn't pay (17 against 16), so real programs change to the school method below a limit. Python itself uses Karatsuba for big integers.
- The same idea for matrices is **Strassen's** algorithm: 7 instead of 8 products, O(n^2.81) instead of O(n³).`,
    `- (a·p + b)(c·p + d) = ac·p² + (ad + bc)·p + bd ko chaar products chahiye. Par ad + bc = (a + b)(c + d) − ac − bd, aur ac, bd pehle se hain. To **teen** kaafi.
- 4 products: T(n) = 4T(n/2) + O(n) = O(n²). 3 products: O(n^1.585). Bahut chhote numbers mein fayda nahi (17 vs 16), isliye asli programs ek seema ke neeche school method lete hain. Python khud bade integers ke liye Karatsuba leta hai.
- Matrices ke liye yahi idea **Strassen** ka algorithm hai: 8 ke bajaye 7 products, O(n³) ke bajaye O(n^2.81).`),
  warn(`Slices like \`a[:mid]\` cost O(n) each. In merge sort that doesn't matter (combining costs O(n) anyway), but in binary search it would turn O(log n) into O(n). Pass borders \`lo, hi\` instead.`,
    `\`a[:mid]\` jaise slices har baar O(n) lete hain. Merge sort mein farak nahi (combine waise bhi O(n)), par binary search mein O(log n) ko O(n) bana denge. Iske bajaye borders \`lo, hi\` do.`),

  quiz(
    mcq('T(n) = 4T(n/2) + n', 'T(n) = 4T(n/2) + n', ['O(n²)', 'O(n log n)', 'O(n)', 'O(n² log n)'], 0, 'a = 4 > 2¹: the leaves win, n^(log₂ 4).', 'a = 4 > 2¹: leaves jeetti hain, n^(log₂ 4).'),
    mcq('T(n) = 2T(n/2) + n²', 'T(n) = 2T(n/2) + n²', ['O(n²)', 'O(n² log n)', 'O(n log n)', 'O(n³)'], 0, 'a = 2 < 2²: the top level costs most.', 'a = 2 < 2²: sabse upar ka level sabse mehnga.'),
    mcq('T(n) = T(n/2) + 1', 'T(n) = T(n/2) + 1', ['O(log n)', 'O(n)', 'O(1)', 'O(n log n)'], 0, 'Binary search.', 'Binary search.'),
    mcq('T(n) = 9T(n/3) + n²', 'T(n) = 9T(n/3) + n²', ['O(n² log n)', 'O(n²)', 'O(n³)', 'O(n log n)'], 0, 'a = 9 = 3²: every level costs n², and there are log₃ n levels.', 'a = 9 = 3²: har level n², aur log₃ n levels.'),
    mcq('How many products of small blocks does Strassen need for one split?', 'Ek split mein Strassen ko chhote blocks ke kitne products?', ['7', '8', '4', '3'], 0, 'Hence n^(log₂ 7) ≈ n^2.81.', 'Isliye n^(log₂ 7) ≈ n^2.81.'),
  ),

  h('Practice: recurrences', 'Practice: recurrences'),
  fn({ en: 'T(n) = a·T(n/b) + nᵈ (whole numbers a ≥ 1, b ≥ 2, d ≥ 0). Return `"top"` (O(nᵈ)), `"equal"` (O(nᵈ log n)) or `"leaves"` (O(n^(log_b a))).', hi: 'T(n) = a·T(n/b) + nᵈ (poore numbers a ≥ 1, b ≥ 2, d ≥ 0). `"top"` (O(nᵈ)), `"equal"` (O(nᵈ log n)) ya `"leaves"` (O(n^(log_b a))) return karo.', sig: 'recurrence_kind(a, b, d)',
    sol: c`def recurrence_kind(a, b, d):
    if a == b ** d:
        return "equal"
    return "top" if a < b ** d else "leaves"`, gen: '(R.randint(1, 9), R.randint(2, 4), R.randint(0, 3))', ex: ['recurrence_kind(2, 2, 1) == "equal"', 'recurrence_kind(3, 2, 1) == "leaves"', 'recurrence_kind(2, 2, 2) == "top"'] }),
  fn({ en: '**Draw the recursion tree.** n = bᵏ. Return the list of the total costs of each level (problems of the level · (their size)ᵈ), from size n down to size 1.', hi: '**Recursion tree banao.** n = bᵏ. Har level ke kul kharche (level ke problems · (unka size)ᵈ) ki list return karo, size n se size 1 tak.', sig: 'level_costs(n, a, b, d)',
    sol: c`def level_costs(n, a, b, d):
    out, problems = [], 1
    while True:
        out.append(problems * n ** d)
        if n == 1:
            return out
        problems, n = problems * a, n // b`, gen: '(lambda b, k: (b ** k, R.randint(1, 5), b, R.randint(0, 2)))(R.randint(2, 3), R.randint(0, 5))', ex: ['level_costs(8, 2, 2, 1) == [8, 8, 8, 8]', 'level_costs(4, 3, 2, 1) == [4, 6, 9]'] }),

  h('Practice: clever combining', 'Practice: chatur jodna'),
  fn({ en: '**Best subarray by halving.** Return `(sum, i, j)` for the contiguous part a[i..j] (both included) with the largest sum; ties: smallest i, then smallest j. Either it lies left, or right, or it crosses the middle.', hi: '**Aadha karke best subarray.** Sabse bade jod wale contiguous hisse a[i..j] (dono shaamil) ke liye `(sum, i, j)` return karo; barabari: sabse chhota i, phir sabse chhota j. Ya to wo baayen hai, ya daayen, ya beech paar karta hai.', sig: 'best_part(a)', one: true,
    sol: c`def best_part(a):
    def solve(lo, hi):
        if lo == hi:
            return a[lo], -lo, -lo                       # negative places: max() then prefers the smaller ones
        mid = (lo + hi) // 2
        s, left = 0, None
        for i in range(mid, lo - 1, -1):                 # best part that ends at mid
            s += a[i]
            left = max(left or (s, -i), (s, -i))
        s, right = 0, None
        for j in range(mid + 1, hi + 1):                 # best part that begins at mid + 1
            s += a[j]
            right = max(right or (s, -j), (s, -j))
        cross = (left[0] + right[0], left[1], right[1])
        return max(solve(lo, mid), solve(mid + 1, hi), cross)

    s, i, j = solve(0, len(a) - 1)
    return s, -i, -j`, ref: c`def best_part(a):
    n = len(a)
    s, i, j = max((sum(a[i:j + 1]), -i, -j) for i in range(n) for j in range(i, n))
    return s, -i, -j`, gen: 'rand_list(R, R.randint(1, 10), -9, 9)', ex: ['best_part([2, -5, 3, 4, -1]) == (7, 2, 3)', 'best_part([-3, -1, -1]) == (-1, 1, 1)'] }),
  fn({ en: '**Closest pair.** Return the **square** of the smallest distance between two of the points (n ≥ 2, equal points possible) in O(n log n) or O(n log² n).', hi: '**Closest pair.** Points (n ≥ 2, same points ho sakte hain) mein do ke beech sabse kam distance ka **square** O(n log n) ya O(n log² n) mein return karo.', sig: 'closest_pair(points)', one: true,
    sol: c`def closest_pair(points):
    points = sorted(map(tuple, points))

    def solve(ps):                                      # returns (best square, the points sorted by y)
        n = len(ps)
        if n < 2:
            return float("inf"), ps
        middle = ps[n // 2][0]
        d1, left = solve(ps[:n // 2])
        d2, right = solve(ps[n // 2:])
        best = min(d1, d2)
        merged, i, j = [], 0, 0                         # merge by y, as in merge sort
        while i < len(left) or j < len(right):
            if j == len(right) or i < len(left) and left[i][1] <= right[j][1]:
                merged.append(left[i])
                i += 1
            else:
                merged.append(right[j])
                j += 1
        strip = []
        for x, y in merged:
            if (x - middle) ** 2 < best:
                for u, v in reversed(strip):            # only the last few can be near enough
                    if (y - v) ** 2 >= best:
                        break
                    best = min(best, (x - u) ** 2 + (y - v) ** 2)
                strip.append((x, y))
        return best, merged

    return solve(points)[0]`, ref: c`def closest_pair(points):
    return min((a - c) ** 2 + (b - d) ** 2 for i, (a, b) in enumerate(points) for c, d in points[:i])`, gen: '[[R.randint(-20, 20), R.randint(-20, 20)] for _ in range(R.randint(2, 12))]', big: '[[(i * 7919) % 100003, (i * 104729) % 99991] for i in range(8000)]', limit: 5, ex: ['closest_pair([[0, 0], [5, 5], [6, 7], [20, 1]]) == 5'] }),
  fn({ en: '**Crossing lines.** Line i joins the point `top[i]` on the upper edge with `bottom[i]` on the lower edge (all tops different, all bottoms different). Return the number of crossing pairs in O(n log n).', hi: '**Kaatne wali lines.** Line i upar ke kinare ke point `top[i]` ko neeche ke `bottom[i]` se jodti hai (saare tops alag, saare bottoms alag). Kaatne wale pairs ki ginti O(n log n) mein return karo.', sig: 'crossing_lines(top, bottom)',
    sol: c`def crossing_lines(top, bottom):
    order = [b for _, b in sorted(zip(top, bottom))]       # two lines cross = an inversion in this order

    def sort_count(a):
        if len(a) < 2:
            return a, 0
        mid = len(a) // 2
        left, x = sort_count(a[:mid])
        right, y = sort_count(a[mid:])
        out, i, count = [], 0, x + y
        for v in right:
            while i < len(left) and left[i] < v:
                out.append(left[i])
                i += 1
            count += len(left) - i                         # all that are left over on the left side are larger
            out.append(v)
        return out + left[i:], count

    return sort_count(order)[1]`, ref: c`def crossing_lines(top, bottom):
    n = len(top)
    return sum((top[i] - top[j]) * (bottom[i] - bottom[j]) < 0 for i in range(n) for j in range(i))`, gen: '(lambda n: (R.sample(range(40), n), R.sample(range(40), n)))(R.randint(1, 10))', ex: ['crossing_lines([1, 2, 3], [3, 1, 2]) == 2'] }),
  fn({ en: '**Merge two skylines.** A skyline is a list of `[x, height]` (growing x; from x on the height is …; the last one has height 0). Merge two of them in O(n + m): the higher one is visible. No two neighbouring entries of the result have the same height.', hi: '**Do skylines merge karo.** Skyline `[x, height]` ki list hai (badhta x; x se height … hai; aakhri ki height 0). Do ko O(n + m) mein merge karo: oonchi wali dikhti hai. Result mein do padosi entries ki height same nahi.', sig: 'merge_skylines(a, b)',
    sol: c`def merge_skylines(a, b):
    i = j = ha = hb = 0
    out = []
    while i < len(a) or j < len(b):
        if j == len(b) or i < len(a) and a[i][0] <= b[j][0]:
            x = a[i][0]
        else:
            x = b[j][0]
        if i < len(a) and a[i][0] == x:
            ha = a[i][1]
            i += 1
        if j < len(b) and b[j][0] == x:
            hb = b[j][1]
            j += 1
        h = max(ha, hb)
        if not out or out[-1][1] != h:
            out.append([x, h])
    return out`, ref: c`def merge_skylines(a, b):
    def at(s, x):
        h = 0
        for p, q in s:
            if p <= x:
                h = q
        return h
    out = []
    for x in sorted({p for p, _ in a} | {p for p, _ in b}):
        h = max(at(a, x), at(b, x))
        if not out or out[-1][1] != h:
            out.append([x, h])
    return out`, gen: '(lambda f: (f(), f()))(lambda: (lambda xs, hs: [[x, h] for x, h in zip(xs, hs[:len(xs) - 1] + [0])])(sorted(R.sample(range(20), R.randint(2, 5))), (lambda k: [k + 1, k + 3, k, k + 2, k + 4])(R.randint(1, 5))))', ex: ['merge_skylines([[1, 5], [4, 0]], [[2, 7], [3, 3], [6, 0]]) == [[1, 5], [2, 7], [3, 5], [4, 3], [6, 0]]'] }),
  fn({ en: 'A string is *nice* if every letter in it occurs both in upper and in lower case. Return the longest nice substring (ties: the first one, none: `""`). A letter without partner can\'t be part of any solution: split there.', hi: 'String *nice* hai agar uska har letter bade aur chhote dono roop mein aaye. Sabse lamba nice substring return karo (barabari: pehla, na ho to `""`). Bina partner wala letter kisi solution mein nahi: wahan split karo.', sig: 'nicest_part(s)', one: true,
    sol: c`def nicest_part(s):
    letters = set(s)
    for i, ch in enumerate(s):
        if ch.swapcase() not in letters:
            left, right = nicest_part(s[:i]), nicest_part(s[i + 1:])
            return right if len(right) > len(left) else left
    return s`, ref: c`def nicest_part(s):
    best = ""
    for i in range(len(s)):
        for j in range(i + 1, len(s) + 1):
            t = s[i:j]
            if len(t) > len(best) and all(ch.swapcase() in t for ch in t):
                best = t
    return best`, gen: 'rand_str(R, R.randint(1, 10), "aAbBc")', ex: ['nicest_part(\'BaaAaAAbbB\') == \'BaaAaAAbbB\'', 'nicest_part(\'BaBBAbbBab\') == \'BaBBAbbBab\''] }),
  fn({ en: 'Return a permutation of 1 … n in which for no i < k < j the number a[k] is exactly the mean of a[i] and a[j]. Any correct one is accepted. (Odd numbers left, even ones right: their sums are odd. Inside use the solution for the smaller n.)', hi: '1 … n ka aisa permutation return karo jisme kisi i < k < j ke liye a[k], a[i] aur a[j] ka theek average na ho. Koi bhi sahi chalega. (Odd baayen, even daayen: unke jod odd. Andar chhote n ka solution lo.)', sig: 'no_means(n)', one: true, mode: 'lambda g, w, a: isinstance(g, list) and sorted(g) == list(range(1, a[0] + 1)) and not any(2 * g[k] == g[i] + g[j] for i in range(len(g)) for j in range(i + 2, len(g)) for k in range(i + 1, j))',
    sol: c`def no_means(n):
    if n == 1:
        return [1]
    odd = [2 * x - 1 for x in no_means((n + 1) // 2)]       # stretching doesn't create a mean
    even = [2 * x for x in no_means(n // 2)]
    return odd + even`, gen: 'R.randint(1, 20)', cases: '[13, 8]' }),
  fn({ en: '**Tiles for a broken chess board.** A 2ᵏ × 2ᵏ board has one missing cell (r, c). Cover the rest with L-shaped tiles of 3 cells. Return a matrix: −1 at the missing cell, and for each tile its own number 1, 2, … in its three cells. Any correct covering is accepted. (Put one tile into the middle so that it touches the three quarters without a missing cell: now each quarter has one.)', hi: '**Toote chess board ke liye tiles.** 2ᵏ × 2ᵏ board mein ek cell (r, c) gayab. Baaki ko 3 cells wali L-shape tiles se dhako. Matrix return karo: gayab cell par −1, aur har tile ka apna number 1, 2, … uske teeno cells mein. Koi bhi sahi covering chalegi. (Beech mein ek tile aise rakho ki wo bina gayab cell wale teen quarters ko chhue: ab har quarter mein ek hai.)', sig: 'tile_board(k, r, c)', mode: 'lambda g, w, a: isinstance(g, list) and len(g) == 2 ** a[0] and all(len(x) == 2 ** a[0] for x in g) and g[a[1]][a[2]] == -1 and (lambda d: d.pop(-1, None) == [(a[1], a[2])] and sorted(d) == list(range(1, (4 ** a[0] - 1) // 3 + 1)) and all(len(v) == 3 and max(p for p, _ in v) - min(p for p, _ in v) == 1 and max(q for _, q in v) - min(q for _, q in v) == 1 for v in d.values()))({x: [(i, j) for i, row in enumerate(g) for j, y in enumerate(row) if y == x] for row_ in g for x in row_})', n: 25,
    sol: c`def tile_board(k, r, c):
    size = 2 ** k
    board = [[0] * size for _ in range(size)]
    board[r][c] = -1
    number = 0

    def cover(top, left, size, r, c):                    # (r, c): the cell of this square that is taken
        nonlocal number
        if size == 1:
            return
        half = size // 2
        number += 1
        mine = number
        for dr in (0, 1):
            for dc in (0, 1):
                t, l = top + dr * half, left + dc * half
                if t <= r < t + half and l <= c < l + half:
                    cover(t, l, half, r, c)
                else:
                    a, b = top + half - 1 + dr, left + half - 1 + dc      # its corner in the middle of the square
                    board[a][b] = mine
                    cover(t, l, half, a, b)

    cover(0, 0, size, r, c)
    return board`, gen: '(lambda k: (k, R.randrange(2 ** k), R.randrange(2 ** k)))(R.randint(0, 3))', ex: ['tile_board(1, 0, 0) == [[-1, 1], [1, 1]]'] }),
  fn({ en: 'A radar can only answer `has_ships(x1, y1, x2, y2)`: is there **at least one** ship in this rectangle (borders included)? Count the ships in the rectangle [x1, x2] × [y1, y2] (at most 10) with at most 400 questions. The helper calls your `count_ships`.', hi: 'Radar sirf `has_ships(x1, y1, x2, y2)` bata sakta hai: kya is rectangle (borders shaamil) mein **kam se kam ek** ship hai? Rectangle [x1, x2] × [y1, y2] ke ships (zyada se zyada 10) zyada se zyada 400 sawaalon mein gino. Helper tumhara `count_ships` chalata hai.', sig: 'run_radar(ships, size)',
    ...withRun(c`def count_ships(has_ships, x1, y1, x2, y2):
    pass`, c`def count_ships(has_ships, x1, y1, x2, y2):
    if x1 > x2 or y1 > y2 or not has_ships(x1, y1, x2, y2):
        return 0
    if x1 == x2 and y1 == y2:
        return 1
    mx, my = (x1 + x2) // 2, (y1 + y2) // 2
    return (count_ships(has_ships, x1, y1, mx, my) + count_ships(has_ships, mx + 1, y1, x2, my)
            + count_ships(has_ships, x1, my + 1, mx, y2) + count_ships(has_ships, mx + 1, my + 1, x2, y2))`, c`def run_radar(ships, size):
    asked = [0]

    def has_ships(x1, y1, x2, y2):
        asked[0] += 1
        assert asked[0] <= 400, "more than 400 questions"
        return any(x1 <= x <= x2 and y1 <= y <= y2 for x, y in ships)

    return count_ships(has_ships, 0, 0, size, size)`), ref: c`def run_radar(ships, size):
    return len(ships)`, gen: '(lambda s: ([list(q) for q in {(R.randint(0, s), R.randint(0, s)) for _ in range(R.randint(0, 10))}], s))(R.choice([1, 5, 50, 1000]))', ex: ['run_radar([[32, 42], [27, 32], [19, 21], [44, 17]], 50) == 4', 'run_radar([[29, 27], [28, 48]], 50) == 2'] }),

  h('Practice: fast multiplication', 'Practice: tez multiplication'),
  fn({ en: '**Karatsuba for polynomials.** `p` and `q` are lists of coefficients of the same length n = 2ᵏ (constant term first). Return the list of the 2n − 1 coefficients of the product, using **three** recursive calls.', hi: '**Polynomials ke liye Karatsuba.** `p` aur `q` same length n = 2ᵏ ki coefficients ki lists (constant term pehle). Product ke 2n − 1 coefficients ki list **teen** recursive calls se return karo.', sig: 'multiply_polys(p, q)',
    sol: c`def multiply_polys(p, q):
    n = len(p)
    if n == 1:
        return [p[0] * q[0]]
    h = n // 2
    a, b, c, d = p[:h], p[h:], q[:h], q[h:]
    low, high = multiply_polys(a, c), multiply_polys(b, d)
    both = multiply_polys([x + y for x, y in zip(a, b)], [x + y for x, y in zip(c, d)])
    out = [0] * (2 * n - 1)
    for i in range(n - 1):
        out[i] += low[i]
        out[i + n] += high[i]
        out[i + h] += both[i] - low[i] - high[i]
    return out`, ref: c`def multiply_polys(p, q):
    out = [0] * (2 * len(p) - 1)
    for i, x in enumerate(p):
        for j, y in enumerate(q):
            out[i + j] += x * y
    return out`, gen: '(lambda n: (rand_list(R, n, -9, 9), rand_list(R, n, -9, 9)))(2 ** R.randint(0, 3))', ex: ['multiply_polys([1, 2], [3, 4]) == [3, 10, 8]'] }),
  fn({ en: '**Strassen.** Multiply two n × n matrices, n = 2ᵏ, with 7 recursive products: M1 = (A11 + A22)(B11 + B22), M2 = (A21 + A22)B11, M3 = A11(B12 − B22), M4 = A22(B21 − B11), M5 = (A11 + A12)B22, M6 = (A21 − A11)(B11 + B12), M7 = (A12 − A22)(B21 + B22). Then C11 = M1 + M4 − M5 + M7, C12 = M3 + M5, C21 = M2 + M4, C22 = M1 − M2 + M3 + M6.', hi: '**Strassen.** Do n × n matrices, n = 2ᵏ, ko 7 recursive products se multiply karo: M1 = (A11 + A22)(B11 + B22), M2 = (A21 + A22)B11, M3 = A11(B12 − B22), M4 = A22(B21 − B11), M5 = (A11 + A12)B22, M6 = (A21 − A11)(B11 + B12), M7 = (A12 − A22)(B21 + B22). Phir C11 = M1 + M4 − M5 + M7, C12 = M3 + M5, C21 = M2 + M4, C22 = M1 − M2 + M3 + M6.', sig: 'strassen(A, B)',
    sol: c`def strassen(A, B):
    n = len(A)
    if n == 1:
        return [[A[0][0] * B[0][0]]]
    h = n // 2

    def part(M, r, c):
        return [row[c * h:(c + 1) * h] for row in M[r * h:(r + 1) * h]]

    def add(X, Y, sign=1):
        return [[x + sign * y for x, y in zip(p, q)] for p, q in zip(X, Y)]

    a, b, c, d = part(A, 0, 0), part(A, 0, 1), part(A, 1, 0), part(A, 1, 1)
    e, f, g, i = part(B, 0, 0), part(B, 0, 1), part(B, 1, 0), part(B, 1, 1)
    m1 = strassen(add(a, d), add(e, i))
    m2 = strassen(add(c, d), e)
    m3 = strassen(a, add(f, i, -1))
    m4 = strassen(d, add(g, e, -1))
    m5 = strassen(add(a, b), i)
    m6 = strassen(add(c, a, -1), add(e, f))
    m7 = strassen(add(b, d, -1), add(g, i))
    c11 = add(add(m1, m4), add(m7, m5, -1))
    c12 = add(m3, m5)
    c21 = add(m2, m4)
    c22 = add(add(m1, m2, -1), add(m3, m6))
    return [x + y for x, y in zip(c11, c12)] + [x + y for x, y in zip(c21, c22)]`, ref: c`def strassen(A, B):
    return [[sum(x * y for x, y in zip(row, col)) for col in zip(*B)] for row in A]`, gen: '(lambda n: tuple([[R.randint(-5, 5) for _ in range(n)] for _ in range(n)] for _ in range(2)))(2 ** R.randint(0, 3))', ex: ['strassen([[1, 2], [3, 4]], [[5, 6], [7, 8]]) == [[19, 22], [43, 50]]'] }),
  fn({ en: '**FFT: O(n log n).** Multiply two polynomials (coefficients 0 … 100, up to 20 000 each). Evaluate both at the 2ᵏ-th roots of unity by halving into even and odd coefficients, multiply point by point, transform back, round.', hi: '**FFT: O(n log n).** Do polynomials (coefficients 0 … 100, har ek mein 20,000 tak) multiply karo. Dono ko 2ᵏ-th roots of unity par even aur odd coefficients mein aadha karke evaluate karo, point-dar-point multiply, wapas transform, round.', sig: 'fft_multiply(p, q)',
    sol: c`from cmath import exp, pi

def fft_multiply(p, q):
    size, need = 1, len(p) + len(q) - 1
    while size < need:
        size *= 2

    def transform(a, sign):
        n = len(a)
        if n == 1:
            return a
        even, odd = transform(a[::2], sign), transform(a[1::2], sign)
        out, step, w = [0] * n, exp(sign * 2j * pi / n), 1
        for k in range(n // 2):
            if k % 64 == 0:
                w = exp(sign * 2j * pi * k / n)          # against growing rounding errors
            t = w * odd[k]
            out[k], out[k + n // 2] = even[k] + t, even[k] - t      # one product serves two points
            w *= step
        return out

    a = transform([complex(x) for x in p] + [0j] * (size - len(p)), 1)
    b = transform([complex(x) for x in q] + [0j] * (size - len(q)), 1)
    c = transform([x * y for x, y in zip(a, b)], -1)
    return [round(x.real / size) for x in c[:need]]`, ref: c`def fft_multiply(p, q):
    out = [0] * (len(p) + len(q) - 1)
    for i, x in enumerate(p):
        for j, y in enumerate(q):
            out[i + j] += x * y
    return out`, gen: '(rand_list(R, R.randint(1, 9), 0, 100), rand_list(R, R.randint(1, 9), 0, 100))', big: '([(i * 37) % 101 for i in range(8000)], [(i * 53) % 101 for i in range(8000)])', limit: 5, ex: ['fft_multiply([1, 2], [3, 4, 5]) == [3, 10, 13, 10]'] }),
);
