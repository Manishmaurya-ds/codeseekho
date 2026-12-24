// DSA › Maths for coding › 6. Matrix power and computational geometry. Original lesson written for CodeSeekho.
import { c, p, h, tip, warn, ex, show, quiz, mcq, out, fn, lesson } from '../kit.js';

export default lesson('matrix-geometry', 'Matrix power and computational geometry', 'Matrix power aur computational geometry',
  p(`Two kinds of maths finish this section.

**Matrix exponentiation.** Any linear recurrence, like Fibonacci F(n) = F(n − 1) + F(n − 2), can be written as "new state = matrix × old state". Then the n-th state is Mⁿ × start, and Mⁿ can be computed with fast exponentiation in O(k³ log n) for a k × k matrix. That turns "find F(10¹⁸) mod 10⁹ + 7" from impossible into instant. The same trick counts walks of length n in a graph (power of the adjacency matrix), and it is how graphics engines chain rotations and scalings.

**Computational geometry** works with points, lines and polygons using exact integer arithmetic wherever possible. The key tool is the **cross product** of vectors (x₁, y₁) and (x₂, y₂): x₁·y₂ − y₁·x₂. Its sign tells you whether turning from one vector to the other is counter-clockwise (+), clockwise (−) or straight (0). With it you can test orientation, check segment intersection, compute polygon area (the **shoelace formula**) and build a **convex hull**. Maps, games, robotics and CAD all rely on these.`,
    `Do tarah ka maths is section ko poora karta hai.

**Matrix exponentiation.** Koi bhi linear recurrence, jaise Fibonacci F(n) = F(n − 1) + F(n − 2), "nayi state = matrix × purani state" ki tarah likhi ja sakti hai. Tab n-vi state Mⁿ × start hai, aur k × k matrix ka Mⁿ fast exponentiation se O(k³ log n) mein nikalta hai. Isse "F(10¹⁸) mod 10⁹ + 7 nikaalo" namumkin se turant ban jaata hai. Yahi trick graph mein lambai n ke walks ginti hai (adjacency matrix ki power), aur graphics engines rotations aur scalings isi se jodte hain.

**Computational geometry** points, lines aur polygons ke saath jahan ho sake exact integer arithmetic se kaam karti hai. Mukhya tool vectors (x₁, y₁) aur (x₂, y₂) ka **cross product** hai: x₁·y₂ − y₁·x₂. Iska sign batata hai ki ek vector se doosre ki taraf mudna counter-clockwise (+), clockwise (−) ya seedha (0) hai. Isse orientation test, segment intersection, polygon area (**shoelace formula**) aur **convex hull** sab ban jaate hain. Maps, games, robotics aur CAD sab inpar tike hain.`),

  h('Fibonacci in O(log n)', 'O(log n) mein Fibonacci'),
  ex('Matrix exponentiation', 'Matrix exponentiation', c`MOD = 10**9 + 7

def mat_mult(A, B):
    n, m, k = len(A), len(B), len(B[0])
    return [[sum(A[i][t] * B[t][j] for t in range(m)) % MOD for j in range(k)] for i in range(n)]

def mat_pow(M, e):
    result = [[int(i == j) for j in range(len(M))] for i in range(len(M))]   # identity
    while e:
        if e & 1:
            result = mat_mult(result, M)
        M = mat_mult(M, M)
        e >>= 1
    return result

def fib(n):
    # [F(n+1), F(n)] = [[1, 1], [1, 0]]^n applied to [F(1), F(0)] = [1, 0]
    return mat_pow([[1, 1], [1, 0]], n)[0][1]

print([fib(i) for i in range(10)])
print(fib(10**18))`,
    `- **mat_mult** is the textbook triple loop: entry (i, j) is row i of A dotted with column j of B, reduced mod p.
- **mat_pow** is the same binary exponentiation as for numbers, starting from the identity matrix instead of 1.
- [[1, 1], [1, 0]]ⁿ = [[F(n+1), F(n)], [F(n), F(n−1)]], so the top-right entry is F(n). 10¹⁸ needs only about 60 squarings of a 2 × 2 matrix.`,
    `- **mat_mult** kitaabi triple loop hai: entry (i, j) A ki row i aur B ke column j ka dot product, mod p.
- **mat_pow** numbers wala hi binary exponentiation hai, 1 ki jagah identity matrix se shuru.
- [[1, 1], [1, 0]]ⁿ = [[F(n+1), F(n)], [F(n), F(n−1)]], isliye upar-daayan entry F(n) hai. 10¹⁸ ke liye 2 × 2 matrix ki sirf lagbhag 60 squarings.`),

  h('Cross product and polygon area', 'Cross product aur polygon area'),
  ex('Orientation and the shoelace formula', 'Orientation aur shoelace formula', c`def cross(o, a, b):
    """> 0: o->a->b turns left (counter-clockwise), < 0: right, 0: collinear."""
    return (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0])

def polygon_area2(pts):
    """Twice the area (an integer for integer points)."""
    s = 0
    for i in range(len(pts)):
        x1, y1 = pts[i]
        x2, y2 = pts[(i + 1) % len(pts)]
        s += x1 * y2 - x2 * y1
    return abs(s)

print(cross((0, 0), (1, 0), (1, 1)), cross((0, 0), (1, 0), (2, 0)), cross((0, 0), (1, 1), (1, 0)))
square = [(0, 0), (4, 0), (4, 3), (0, 3)]
print(polygon_area2(square) / 2)`,
    `- **cross(o, a, b)** is the cross product of the vectors o→a and o→b. Going (0,0) → (1,0) → (1,1) turns left: +1. Three points on a line give 0.
- **Shoelace**: add x₁y₂ − x₂y₁ over every edge; the absolute value is twice the area. Keeping "twice the area" avoids fractions. The 4 × 3 rectangle has area 12.
- Working in integers avoids floating-point errors, which is why geometry code prefers cross products to angles and slopes.`,
    `- **cross(o, a, b)** vectors o→a aur o→b ka cross product hai. (0,0) → (1,0) → (1,1) jaana baayen mudta hai: +1. Line par teen points 0 dete hain.
- **Shoelace**: har edge par x₁y₂ − x₂y₁ jodo; absolute value area ka dugna hai. "Dugna area" rakhne se fractions se bachte hain. 4 × 3 rectangle ka area 12.
- Integers mein kaam karne se floating-point galtiyon se bachte hain, isiliye geometry code angles aur slopes ke bajaye cross products pasand karta hai.`),
  tip(`To compare slopes without division, compare dy₁·dx₂ with dy₂·dx₁. For a dictionary key of a direction, reduce (dx, dy) by their gcd and fix the sign; never use a float slope as a key.`,
    `Bina bhaag ke slopes compare karne ke liye dy₁·dx₂ ko dy₂·dx₁ se compare karo. Kisi direction ki dictionary key ke liye (dx, dy) ko unke gcd se chhota karo aur sign theek karo; float slope ko kabhi key mat banao.`),

  quiz(
    mcq('Time to compute Mⁿ for a k × k matrix by repeated squaring?', 'Repeated squaring se k × k matrix ka Mⁿ nikaalne ka time?', ['O(k³ log n)', 'O(k³ n)', 'O(n)', 'O(k log n)'], 0, 'log n multiplications, each O(k³).', 'log n multiplications, har ek O(k³).'),
    mcq('cross(o, a, b) = 0 means…', 'cross(o, a, b) = 0 matlab…', [['o, a, b are collinear', 'o, a, b ek line par'], ['a turn left', 'baayen mod'], ['a right angle', 'samkon']], 0, 'Zero signed area.', 'Zero signed area.'),
    mcq('Twice the area of triangle (0,0), (4,0), (0,3)?', 'Triangle (0,0), (4,0), (0,3) ka dugna area?', ['12', '6', '7', '24'], 0, 'Area 6, twice is 12.', 'Area 6, dugna 12.'),
    mcq('Why reduce (dx, dy) by gcd for a slope key?', 'Slope key ke liye (dx, dy) ko gcd se kyun chhota karein?', [['So equal directions get the same exact key', 'Taaki barabar directions ki ek jaisi exact key ho'], ['To save memory', 'Memory bachane'], ['It sorts them', 'Sort karta hai']], 0, '(2, 4) and (1, 2) must match without floats.', '(2, 4) aur (1, 2) bina floats ke milne chahiye.'),
    out('A = [[1, 1], [1, 0]]\nB = [[A[0][0]*A[0][0] + A[0][1]*A[1][0], A[0][0]*A[0][1] + A[0][1]*A[1][1]],\n     [A[1][0]*A[0][0] + A[1][1]*A[1][0], A[1][0]*A[0][1] + A[1][1]*A[1][1]]]\nprint(B)', '[[2, 1], [1, 1]]', 'A² = [[F3, F2], [F2, F1]].', 'A² = [[F3, F2], [F2, F1]].'),
    out('import math\nprint(math.dist((0, 0), (3, 4)), abs(1 - 4) + abs(2 - 6))', '5.0 7', 'Euclidean vs Manhattan distance.', 'Euclidean vs Manhattan distance.'),
  ),

  h('Practice: matrices', 'Practice: matrices'),
  fn({ en: 'Multiply two matrices A (n × m) and B (m × k) and return the n × k product (plain integers, no modulo).', hi: 'Do matrices A (n × m) aur B (m × k) ka guna karke n × k product return karo (saade integers, modulo nahi).', sig: 'mat_mult(A, B)', forbid: ['numpy', '@'],
    sol: c`def mat_mult(A, B):
    m, k = len(B), len(B[0])
    return [[sum(row[t] * B[t][j] for t in range(m)) for j in range(k)] for row in A]`, gen: '(lambda n, m, k: ([[R.randint(-5, 5) for _ in range(m)] for _ in range(n)], [[R.randint(-5, 5) for _ in range(k)] for _ in range(m)]))(R.randint(1, 4), R.randint(1, 4), R.randint(1, 4))', ex: ['mat_mult([[1, 2], [3, 4]], [[5, 6], [7, 8]]) == [[19, 22], [43, 50]]'] }),
  fn({ en: 'Return the square matrix M raised to the power e ≥ 0, with every entry mod 10⁹ + 7, using fast exponentiation (e up to 10¹⁸).', hi: 'Square matrix M ki power e ≥ 0, har entry mod 10⁹ + 7, fast exponentiation se (e 10¹⁸ tak).', sig: 'mat_pow(M, e)',
    sol: c`def mat_pow(M, e):
    MOD = 10**9 + 7
    n = len(M)
    def mult(A, B):
        return [[sum(A[i][t] * B[t][j] for t in range(n)) % MOD for j in range(n)] for i in range(n)]
    result = [[int(i == j) for j in range(n)] for i in range(n)]
    M = [[x % MOD for x in row] for row in M]
    while e:
        if e & 1:
            result = mult(result, M)
        M = mult(M, M)
        e >>= 1
    return result`, ref: c`def mat_pow(M, e):
    MOD = 10**9 + 7
    n = len(M)
    result = [[int(i == j) for j in range(n)] for i in range(n)]
    for _ in range(e):
        result = [[sum(result[i][t] * M[t][j] for t in range(n)) % MOD for j in range(n)] for i in range(n)]
    return result`, gen: '(lambda n: ([[R.randint(0, 9) for _ in range(n)] for _ in range(n)], R.randint(0, 30)))(R.randint(1, 3))', ex: ['mat_pow([[1, 1], [1, 0]], 5) == [[8, 5], [5, 3]]', 'mat_pow([[2]], 0) == [[1]]'] }),
  fn({ en: 'Return F(n) mod 10⁹ + 7 for n up to 10¹⁸ using matrix exponentiation (F(0) = 0, F(1) = 1).', hi: 'n 10¹⁸ tak ke liye matrix exponentiation se F(n) mod 10⁹ + 7 (F(0) = 0, F(1) = 1).', sig: 'fib_mod(n)', one: true,
    sol: c`def fib_mod(n):
    MOD = 10**9 + 7
    def mult(A, B):
        return [[(A[0][0] * B[0][0] + A[0][1] * B[1][0]) % MOD, (A[0][0] * B[0][1] + A[0][1] * B[1][1]) % MOD],
                [(A[1][0] * B[0][0] + A[1][1] * B[1][0]) % MOD, (A[1][0] * B[0][1] + A[1][1] * B[1][1]) % MOD]]
    result, M = [[1, 0], [0, 1]], [[1, 1], [1, 0]]
    while n:
        if n & 1:
            result = mult(result, M)
        M = mult(M, M)
        n >>= 1
    return result[0][1]`, ref: c`def fib_mod(n):
    a, b = 0, 1
    for _ in range(n):
        a, b = b, (a + b) % (10**9 + 7)
    return a`, gen: 'R.randint(0, 3000)', big: '10**18', limit: 1, ex: ['fib_mod(1124) == 980797121', 'fib_mod(2909) == 632002436'] }),
  fn({ en: 'You climb 1 or 2 steps at a time. Return the number of ways to climb n steps, mod 10⁹ + 7, for n up to 10¹⁸ (it equals F(n + 1)).', hi: 'Ek baar mein 1 ya 2 seedhi chadhte ho. n seedhiyan chadhne ke tareeke mod 10⁹ + 7, n 10¹⁸ tak (ye F(n + 1) hai).', sig: 'climb_ways(n)', one: true,
    sol: c`def climb_ways(n):
    MOD = 10**9 + 7
    def mult(A, B):
        return [[sum(A[i][t] * B[t][j] for t in range(2)) % MOD for j in range(2)] for i in range(2)]
    result, M, e = [[1, 0], [0, 1]], [[1, 1], [1, 0]], n + 1
    while e:
        if e & 1:
            result = mult(result, M)
        M = mult(M, M)
        e >>= 1
    return result[0][1]`, ref: c`def climb_ways(n):
    a, b = 1, 1
    for _ in range(n):
        a, b = b, (a + b) % (10**9 + 7)
    return a`, gen: 'R.randint(0, 3000)', big: '10**18 - 1', limit: 1, ex: ['climb_ways(1639) == 246238751', 'climb_ways(1953) == 435773582'] }),
  fn({ en: 'A linear recurrence: a(n) = c[0]·a(n−1) + c[1]·a(n−2) + … + c[k−1]·a(n−k), with first values `init` = [a(0), …, a(k−1)]. Return a(n) mod 10⁹ + 7 for n up to 10¹⁸ using a k × k companion matrix.', hi: 'Linear recurrence: a(n) = c[0]·a(n−1) + c[1]·a(n−2) + … + c[k−1]·a(n−k), pehli values `init` = [a(0), …, a(k−1)]. k × k companion matrix se n 10¹⁸ tak ke liye a(n) mod 10⁹ + 7.', sig: 'linear_recurrence(coeffs, init, n)',
    sol: c`def linear_recurrence(coeffs, init, n):
    MOD = 10**9 + 7
    k = len(coeffs)
    if n < k:
        return init[n] % MOD
    def mult(A, B):
        return [[sum(A[i][t] * B[t][j] for t in range(k)) % MOD for j in range(k)] for i in range(k)]
    M = [coeffs[:]] + [[int(j == i) for j in range(k)] for i in range(k - 1)]
    result = [[int(i == j) for j in range(k)] for i in range(k)]
    e = n - k + 1
    while e:
        if e & 1:
            result = mult(result, M)
        M = mult(M, M)
        e >>= 1
    state = init[::-1]                     # [a(k-1), ..., a(0)]
    return sum(result[0][j] * state[j] for j in range(k)) % MOD`, ref: c`def linear_recurrence(coeffs, init, n):
    a = list(init)
    while len(a) <= n:
        a.append(sum(c * a[-1 - i] for i, c in enumerate(coeffs)) % (10**9 + 7))
    return a[n] % (10**9 + 7)`, gen: '(lambda k: ([R.randint(0, 3) for _ in range(k)], [R.randint(0, 5) for _ in range(k)], R.randint(0, 200)))(R.randint(1, 4))', ex: ['linear_recurrence([1, 1], [0, 1], 10) == 55', 'linear_recurrence([1, 1, 1], [0, 1, 1], 4) == 4', 'linear_recurrence([2], [3], 5) == 96'] }),
  fn({ en: 'Given a directed graph\'s adjacency matrix `adj` (adj[i][j] = number of edges i → j), return the number of walks of length exactly k from node `s` to node `t`, mod 10⁹ + 7 (k up to 10¹⁸): entry (s, t) of adjᵏ.', hi: 'Directed graph ka adjacency matrix `adj` (adj[i][j] = i → j edges ki ginti) diya hai, node `s` se node `t` tak bilkul lambai k ke walks ki ginti mod 10⁹ + 7 (k 10¹⁸ tak): adjᵏ ki entry (s, t).', sig: 'count_walks(adj, s, t, k)',
    sol: c`def count_walks(adj, s, t, k):
    MOD = 10**9 + 7
    n = len(adj)
    def mult(A, B):
        return [[sum(A[i][x] * B[x][j] for x in range(n)) % MOD for j in range(n)] for i in range(n)]
    result = [[int(i == j) for j in range(n)] for i in range(n)]
    M = adj
    while k:
        if k & 1:
            result = mult(result, M)
        M = mult(M, M)
        k >>= 1
    return result[s][t]`, ref: c`def count_walks(adj, s, t, k):
    n = len(adj)
    ways = [int(i == s) for i in range(n)]
    for _ in range(k):
        ways = [sum(ways[i] * adj[i][j] for i in range(n)) % (10**9 + 7) for j in range(n)]
    return ways[t]`, gen: '(lambda n: ([[R.randint(0, 1) for _ in range(n)] for _ in range(n)], R.randrange(n), R.randrange(n), R.randint(0, 40)))(R.randint(1, 4))', ex: ['count_walks([[0, 1], [1, 0]], 0, 0, 4) == 1', 'count_walks([[1, 1], [1, 1]], 0, 1, 3) == 4'] }),
  fn({ en: 'Return the sum of the primary and secondary diagonals of the square matrix `mat`, counting the centre only once.', hi: 'Square matrix `mat` ke primary aur secondary diagonals ka jod, beech wala sirf ek baar.', sig: 'diagonal_sum(mat)', one: true,
    sol: c`def diagonal_sum(mat):
    n = len(mat)
    total = sum(mat[i][i] + mat[i][n - 1 - i] for i in range(n))
    if n % 2:
        total -= mat[n // 2][n // 2]
    return total`, gen: '(lambda n: [[R.randint(1, 9) for _ in range(n)] for _ in range(n)])(R.randint(1, 6))', ex: ['diagonal_sum([[5, 2, 1], [1, 2, 5], [8, 1, 9]]) == 25', 'diagonal_sum([[2, 5], [8, 8]]) == 23'] }),

  h('Practice: geometry', 'Practice: geometry'),
  fn({ en: 'Return the orientation of the three points: `1` if o → a → b turns counter-clockwise, `-1` if clockwise, `0` if they are collinear.', hi: 'Teen points ka orientation: `1` agar o → a → b counter-clockwise mude, `-1` agar clockwise, `0` agar ek line par.', sig: 'orientation(o, a, b)',
    sol: c`def orientation(o, a, b):
    cr = (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0])
    return (cr > 0) - (cr < 0)`, ref: c`import math

def orientation(o, a, b):
    if a == o or b == o or a == b:
        return 0
    t1 = math.atan2(a[1] - o[1], a[0] - o[0])
    t2 = math.atan2(b[1] - o[1], b[0] - o[0])
    d = (t2 - t1) % (2 * math.pi)
    if abs(d) < 1e-12 or abs(d - math.pi) < 1e-12 or abs(d - 2 * math.pi) < 1e-12:
        return 0
    return 1 if d < math.pi else -1`, gen: 'tuple((R.randint(-5, 5), R.randint(-5, 5)) for _ in range(3))', ex: ['orientation((0, 0), (1, 0), (1, 1)) == 1', 'orientation((0, 0), (1, 1), (1, 0)) == -1', 'orientation((0, 0), (1, 1), (3, 3)) == 0'] }),
  fn({ en: 'Return `True` if all points lie on one straight line (use cross products, no division).', hi: 'Agar saare points ek seedhi line par hain to `True` (cross products, bhaag nahi).', sig: 'check_straight_line(coordinates)', one: true,
    sol: c`def check_straight_line(coordinates):
    (x0, y0), (x1, y1) = coordinates[0], coordinates[1]
    return all((x1 - x0) * (y - y0) == (y1 - y0) * (x - x0) for x, y in coordinates)`, gen: '(lambda dx, dy, x0, y0: [[x0 + k * dx, y0 + k * dy + (1 if R.random() < 0.15 else 0)] for k in R.sample(range(-6, 7), R.randint(2, 6))])(R.randint(-3, 3), R.randint(-3, 3) or 1, R.randint(-5, 5), R.randint(-5, 5))', ex: ['check_straight_line([[-21, -7], [15, 5], [-12, -4], [-15, -5]]) is True', 'check_straight_line([[6, 9], [0, 3], [-2, 2]]) is False'] }),
  fn({ en: 'A boomerang is three **distinct** points that are **not** on one line. Return `True` if the given three points form one.', hi: 'Boomerang teen **alag** points hain jo ek line par **nahi**. Diye teen points boomerang banate hain to `True`.', sig: 'is_boomerang(points)', one: true,
    sol: c`def is_boomerang(points):
    (x1, y1), (x2, y2), (x3, y3) = points
    return (x2 - x1) * (y3 - y1) != (y2 - y1) * (x3 - x1)`, gen: '[[R.randint(0, 3), R.randint(0, 3)] for _ in range(3)]', ex: ['is_boomerang([[1, 3], [2, 0], [1, 3]]) is False', 'is_boomerang([[3, 2], [2, 3], [3, 0]]) is True'] }),
  fn({ en: 'Return **twice** the area of a simple polygon given its vertices in order (integer coordinates), using the shoelace formula.', hi: 'Kram mein diye vertices (integer coordinates) wale simple polygon ka **dugna** area shoelace formula se.', sig: 'polygon_area2(pts)', one: true,
    sol: c`def polygon_area2(pts):
    s = 0
    n = len(pts)
    for i in range(n):
        x1, y1 = pts[i]
        x2, y2 = pts[(i + 1) % n]
        s += x1 * y2 - x2 * y1
    return abs(s)`, gen: '(lambda w, h, x, y: [(x, y), (x + w, y), (x + w, y + h), (x, y + h)][::R.choice([1, -1])])(R.randint(1, 9), R.randint(1, 9), R.randint(-5, 5), R.randint(-5, 5))', ex: ['polygon_area2([(0, 0), (4, 0), (4, 3), (0, 3)]) == 24', 'polygon_area2([(0, 0), (4, 0), (0, 3)]) == 12'] }),
  fn({ en: 'Return the largest area of a triangle formed by any three of the given points (a float; 0 if all are collinear).', hi: 'Diye points mein se kisi bhi teen se bane triangle ka sabse bada area (float; sab ek line par hon to 0).', sig: 'largest_triangle_area(points)', one: true, mode: 'float',
    sol: c`from itertools import combinations

def largest_triangle_area(points):
    best = 0
    for (x1, y1), (x2, y2), (x3, y3) in combinations(points, 3):
        best = max(best, abs((x2 - x1) * (y3 - y1) - (y2 - y1) * (x3 - x1)))
    return best / 2`, gen: '[[R.randint(-10, 10), R.randint(-10, 10)] for _ in range(R.randint(3, 8))]', cases: '[[[7, -8], [-4, 2], [5, 4], [6, 1], [2, 0]], [[9, 2], [-5, 5], [9, 3]]]' }),
  fn({ en: 'Return `True` if point `p` is inside or on the border of the triangle `a, b, c` (integer coordinates, non-degenerate triangle). The three cross products must not have opposite signs.', hi: 'Agar point `p` triangle `a, b, c` (integer coordinates, sahi triangle) ke andar ya border par hai to `True`. Teen cross products ke sign ulte nahi hone chahiye.', sig: 'point_in_triangle(p, a, b, c)',
    sol: c`def point_in_triangle(p, a, b, c):
    def cross(o, u, v):
        return (u[0] - o[0]) * (v[1] - o[1]) - (u[1] - o[1]) * (v[0] - o[0])
    d1, d2, d3 = cross(a, b, p), cross(b, c, p), cross(c, a, p)
    has_neg = d1 < 0 or d2 < 0 or d3 < 0
    has_pos = d1 > 0 or d2 > 0 or d3 > 0
    return not (has_neg and has_pos)`, ref: c`def point_in_triangle(p, a, b, c):
    def area2(u, v, w):
        return abs((v[0] - u[0]) * (w[1] - u[1]) - (v[1] - u[1]) * (w[0] - u[0]))
    return area2(a, b, p) + area2(b, c, p) + area2(c, a, p) == area2(a, b, c)`, gen: '(lambda t: ((R.randint(-6, 6), R.randint(-6, 6)), *t))(next(t for t in iter(lambda: tuple((R.randint(-5, 5), R.randint(-5, 5)) for _ in range(3)), None) if (t[1][0] - t[0][0]) * (t[2][1] - t[0][1]) != (t[1][1] - t[0][1]) * (t[2][0] - t[0][0])))', ex: ['point_in_triangle((1, 1), (0, 0), (4, 0), (0, 4)) is True', 'point_in_triangle((3, 3), (0, 0), (4, 0), (0, 4)) is False', 'point_in_triangle((2, 2), (0, 0), (4, 0), (0, 4)) is True'] }),
  fn({ en: 'Return `True` if the closed segments p1–p2 and p3–p4 intersect (touching counts), using orientations plus the collinear "on segment" checks.', hi: 'Agar band segments p1–p2 aur p3–p4 milte hain (chhoona bhi ginta hai) to `True`, orientations aur collinear "segment par" checks se.', sig: 'segments_intersect(p1, p2, p3, p4)',
    sol: c`def segments_intersect(p1, p2, p3, p4):
    def cross(o, a, b):
        return (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0])
    def on_segment(p, q, r):
        return min(p[0], q[0]) <= r[0] <= max(p[0], q[0]) and min(p[1], q[1]) <= r[1] <= max(p[1], q[1])
    d1, d2 = cross(p3, p4, p1), cross(p3, p4, p2)
    d3, d4 = cross(p1, p2, p3), cross(p1, p2, p4)
    if ((d1 > 0 and d2 < 0) or (d1 < 0 and d2 > 0)) and ((d3 > 0 and d4 < 0) or (d3 < 0 and d4 > 0)):
        return True
    if d1 == 0 and on_segment(p3, p4, p1):
        return True
    if d2 == 0 and on_segment(p3, p4, p2):
        return True
    if d3 == 0 and on_segment(p1, p2, p3):
        return True
    if d4 == 0 and on_segment(p1, p2, p4):
        return True
    return False`, ref: c`from fractions import Fraction

def segments_intersect(p1, p2, p3, p4):
    # sample both segments at many rational points and look for a common point (exact for small integer inputs)
    def pts(a, b):
        n = 120
        return {(Fraction(a[0]) + Fraction(b[0] - a[0], n) * i, Fraction(a[1]) + Fraction(b[1] - a[1], n) * i) for i in range(n + 1)}
    def cross(o, a, b):
        return (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0])
    A, B = pts(p1, p2), pts(p3, p4)
    if A & B:
        return True
    # proper crossing check with exact line intersection
    d = (p2[0] - p1[0]) * (p4[1] - p3[1]) - (p2[1] - p1[1]) * (p4[0] - p3[0])
    if d == 0:
        return False
    t = Fraction((p3[0] - p1[0]) * (p4[1] - p3[1]) - (p3[1] - p1[1]) * (p4[0] - p3[0]), d)
    u = Fraction((p3[0] - p1[0]) * (p2[1] - p1[1]) - (p3[1] - p1[1]) * (p2[0] - p1[0]), d)
    return 0 <= t <= 1 and 0 <= u <= 1`, gen: 'tuple((R.randint(0, 4), R.randint(0, 4)) for _ in range(4))', ex: ['segments_intersect((0, 0), (4, 4), (0, 4), (4, 0)) is True', 'segments_intersect((0, 0), (1, 1), (2, 2), (3, 3)) is False', 'segments_intersect((0, 0), (2, 2), (2, 2), (3, 0)) is True'] }),
  fn({ en: 'Two axis-aligned rectangles are given by bottom-left (ax1, ay1) / top-right (ax2, ay2) and (bx1, by1) / (bx2, by2). Return the total area they cover (overlap counted once).', hi: 'Do axis-aligned rectangles bottom-left (ax1, ay1) / top-right (ax2, ay2) aur (bx1, by1) / (bx2, by2) se diye hain. Unke dwara dhaka kul area (overlap ek baar).', sig: 'total_rect_area(ax1, ay1, ax2, ay2, bx1, by1, bx2, by2)',
    sol: c`def total_rect_area(ax1, ay1, ax2, ay2, bx1, by1, bx2, by2):
    a = (ax2 - ax1) * (ay2 - ay1)
    b = (bx2 - bx1) * (by2 - by1)
    w = max(0, min(ax2, bx2) - max(ax1, bx1))
    h = max(0, min(ay2, by2) - max(ay1, by1))
    return a + b - w * h`, ref: c`def total_rect_area(ax1, ay1, ax2, ay2, bx1, by1, bx2, by2):
    cells = {(x, y) for x in range(ax1, ax2) for y in range(ay1, ay2)}
    cells |= {(x, y) for x in range(bx1, bx2) for y in range(by1, by2)}
    return len(cells)`, gen: '(lambda a, b, c, d: (a, b, a + R.randint(0, 6), b + R.randint(0, 6), c, d, c + R.randint(0, 6), d + R.randint(0, 6)))(R.randint(-5, 5), R.randint(-5, 5), R.randint(-5, 5), R.randint(-5, 5))', ex: ['total_rect_area(-4, -5, -2, -1, -4, -4, -1, 0) == 14', 'total_rect_area(2, 2, 8, 5, -2, -4, 1, 0) == 30'] }),
  fn({ en: 'Rectangles are `[x1, y1, x2, y2]`. Return `True` if they overlap with **positive area** (touching edges or corners don\'t count).', hi: 'Rectangles `[x1, y1, x2, y2]` hain. Agar **positive area** se overlap karein to `True` (kinare ya kone chhoona nahi ginta).', sig: 'is_rectangle_overlap(rec1, rec2)',
    sol: c`def is_rectangle_overlap(rec1, rec2):
    return min(rec1[2], rec2[2]) > max(rec1[0], rec2[0]) and min(rec1[3], rec2[3]) > max(rec1[1], rec2[1])`, gen: '(lambda a, b: ([a[0], a[1], a[0] + R.randint(1, 5), a[1] + R.randint(1, 5)], [b[0], b[1], b[0] + R.randint(1, 5), b[1] + R.randint(1, 5)]))((R.randint(0, 6), R.randint(0, 6)), (R.randint(0, 6), R.randint(0, 6)))', ex: ['is_rectangle_overlap([6, 3, 11, 4], [4, 6, 6, 11]) is False', 'is_rectangle_overlap([0, 1, 2, 5], [1, 4, 6, 6]) is True'] }),
  fn({ en: 'Return `True` if the four points (in any order) form a square with positive side. Among the 6 pairwise squared distances there must be exactly 2 distinct values: 4 equal sides and 2 equal, longer diagonals.', hi: 'Agar chaar points (kisi bhi kram mein) positive side wala square banate hain to `True`. 6 pairwise squared distances mein bilkul 2 alag values: 4 barabar sides aur 2 barabar, lambe diagonals.', sig: 'valid_square(p1, p2, p3, p4)',
    sol: c`from itertools import combinations

def valid_square(p1, p2, p3, p4):
    d = sorted((a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2 for a, b in combinations([p1, p2, p3, p4], 2))
    return d[0] > 0 and d[0] == d[3] and d[4] == d[5] and d[4] == 2 * d[0]`, ref: c`from itertools import permutations

def valid_square(p1, p2, p3, p4):
    for a, b, c, d in permutations([p1, p2, p3, p4]):
        v = (b[0] - a[0], b[1] - a[1])
        if v == (0, 0):
            continue
        r = (-v[1], v[0])
        if (c[0] - b[0], c[1] - b[1]) == r and (d[0] - c[0], d[1] - c[1]) == (-v[0], -v[1]) and (a[0] - d[0], a[1] - d[1]) == (-r[0], -r[1]):
            return True
    return False`, gen: '(lambda x, y, dx, dy: R.sample([[x, y], [x + dx, y + dy], [x + dx - dy, y + dy + dx], [x - dy, y + dx]], 4) if R.random() < 0.6 else [[R.randint(0, 3), R.randint(0, 3)] for _ in range(4)])(R.randint(-3, 3), R.randint(-3, 3), R.randint(-3, 3), R.randint(-3, 3))', ex: ['valid_square([-1, -1], [-1, -1], [-1, -1], [-1, -1]) is False', 'valid_square([0, 2], [1, 1], [1, 2], [0, 1]) is True'] }),
  fn({ en: 'Moving one step can change x, y, or both by 1 (diagonals allowed). Return the minimum time to visit the points in the given order: the sum of max(|dx|, |dy|) (Chebyshev distance).', hi: 'Ek kadam mein x, y ya dono 1 badal sakte hain (diagonal allowed). Diye kram mein points ghoomne ka kam se kam time: max(|dx|, |dy|) (Chebyshev distance) ka jod.', sig: 'min_time_points(points)', one: true,
    sol: c`def min_time_points(points):
    return sum(max(abs(x2 - x1), abs(y2 - y1)) for (x1, y1), (x2, y2) in zip(points, points[1:]))`, gen: '[[R.randint(-20, 20), R.randint(-20, 20)] for _ in range(R.randint(1, 8))]', ex: ['min_time_points([[7, -17], [-15, -4], [-18, 17], [-15, -16]]) == 76', 'min_time_points([[-19, -13], [14, -12]]) == 33'] }),
  fn({ en: 'A point is valid if it shares x or y with (x, y). Return the index of the valid point with the smallest Manhattan distance (smallest index on ties), or −1.', hi: 'Point valid hai agar uska x ya y (x, y) se mile. Sabse chhoti Manhattan distance wale valid point ka index (barabari mein chhota index), ya −1.', sig: 'nearest_valid_point(x, y, points)',
    sol: c`def nearest_valid_point(x, y, points):
    best, best_i = None, -1
    for i, (a, b) in enumerate(points):
        if a == x or b == y:
            d = abs(a - x) + abs(b - y)
            if best is None or d < best:
                best, best_i = d, i
    return best_i`, gen: '(R.randint(0, 5), R.randint(0, 5), [[R.randint(0, 5), R.randint(0, 5)] for _ in range(R.randint(1, 8))])', ex: ['nearest_valid_point(3, 3, [[1, 4], [4, 1], [2, 2], [3, 3], [4, 1]]) == 3', 'nearest_valid_point(4, 4, [[0, 1], [5, 5]]) == -1'] }),
  fn({ en: 'Return the maximum number of the given (distinct) points that lie on one straight line. For each anchor point, group the others by reduced direction (dx, dy) with a normalised sign.', hi: 'Diye (alag) points mein se ek seedhi line par aane wale points ki maximum ginti. Har anchor point ke liye baaki ko normalised sign wali reduced direction (dx, dy) se group karo.', sig: 'max_points(points)', one: true,
    sol: c`import math
from collections import Counter

def max_points(points):
    if len(points) <= 2:
        return len(points)
    best = 0
    for i, (x1, y1) in enumerate(points):
        slopes = Counter()
        for x2, y2 in points[i + 1:]:
            dx, dy = x2 - x1, y2 - y1
            g = math.gcd(dx, dy)
            dx, dy = dx // g, dy // g
            if dx < 0 or (dx == 0 and dy < 0):
                dx, dy = -dx, -dy
            slopes[(dx, dy)] += 1
        if slopes:
            best = max(best, max(slopes.values()) + 1)
    return best`, ref: c`from itertools import combinations

def max_points(points):
    if len(points) <= 2:
        return len(points)
    best = 2
    for (x1, y1), (x2, y2) in combinations(points, 2):
        best = max(best, sum(1 for x, y in points if (x2 - x1) * (y - y1) == (y2 - y1) * (x - x1)))
    return best`, gen: '[list(p) for p in R.sample([(x, y) for x in range(5) for y in range(5)], R.randint(1, 9))]', ex: ['max_points([[4, 1], [2, 0], [3, 1], [1, 0], [1, 1], [3, 2]]) == 3', 'max_points([[1, 4], [4, 0], [4, 1]]) == 2'] }),
  fn({ en: 'Return the points on the **convex hull** of the given points, **including** points lying on the hull\'s edges (Andrew\'s monotone chain, keeping collinear points). Return them sorted.', hi: 'Diye points ke **convex hull** par aane wale points, hull ke edges par pade points **samet** (Andrew ka monotone chain, collinear points rakhte hue). Sorted return karo.', sig: 'outer_trees(trees)', one: true,
    sol: c`def outer_trees(trees):
    pts = sorted(map(tuple, trees))
    if len(pts) <= 2:
        return [list(p) for p in pts]
    def cross(o, a, b):
        return (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0])
    lower, upper = [], []
    for p in pts:
        while len(lower) >= 2 and cross(lower[-2], lower[-1], p) < 0:
            lower.pop()
        lower.append(p)
    for p in reversed(pts):
        while len(upper) >= 2 and cross(upper[-2], upper[-1], p) < 0:
            upper.pop()
        upper.append(p)
    return sorted(list(p) for p in set(lower + upper))`, ref: c`def outer_trees(trees):
    pts = [tuple(p) for p in trees]
    def cross(o, a, b):
        return (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0])
    if len(set(pts)) <= 2:
        return sorted(list(p) for p in set(pts))
    hull = set()
    for a in pts:
        for b in pts:
            if a == b:
                continue
            side = [cross(a, b, c) for c in pts]
            if all(s >= 0 for s in side) or all(s <= 0 for s in side):
                for c in pts:
                    if cross(a, b, c) == 0 and min(a[0], b[0]) <= c[0] <= max(a[0], b[0]) and min(a[1], b[1]) <= c[1] <= max(a[1], b[1]):
                        hull.add(c)
    return sorted(list(p) for p in hull)`, gen: '[list(p) for p in R.sample([(x, y) for x in range(5) for y in range(5)], R.randint(1, 10))]', ex: ['outer_trees([[0, 2], [2, 1], [1, 1]]) == [[0, 2], [1, 1], [2, 1]]', 'outer_trees([[0, 4], [4, 0]]) == [[0, 4], [4, 0]]'] }),
  fn({ en: 'Return the smaller angle in degrees between the hour and minute hands at `hour`:`minutes`. The minute hand is at 6°·m, the hour hand at 30°·(h % 12) + 0.5°·m.', hi: '`hour`:`minutes` par ghante aur minute ki sui ke beech chhota angle degrees mein. Minute sui 6°·m par, ghante ki sui 30°·(h % 12) + 0.5°·m par.', sig: 'clock_angle(hour, minutes)', mode: 'float',
    sol: c`def clock_angle(hour, minutes):
    diff = abs(30 * (hour % 12) + 0.5 * minutes - 6 * minutes)
    return min(diff, 360 - diff)`, gen: '(R.randint(1, 12), R.randint(0, 59))', cases: '[(12, 24), (10, 10)]' }),
  fn({ en: 'Circles are `[x, y, r]`. Return how many integer points lie inside or on at least one circle (small coordinates, so check every point in the bounding box).', hi: 'Circles `[x, y, r]` hain. Kitne integer points kam se kam ek circle ke andar ya upar hain (chhote coordinates, isliye bounding box ka har point check karo).', sig: 'count_lattice_points(circles)', one: true,
    sol: c`def count_lattice_points(circles):
    points = set()
    for x, y, r in circles:
        for px in range(x - r, x + r + 1):
            for py in range(y - r, y + r + 1):
                if (px - x) ** 2 + (py - y) ** 2 <= r * r:
                    points.add((px, py))
    return len(points)`, gen: '[[R.randint(0, 10), R.randint(0, 10), R.randint(1, 4)] for _ in range(R.randint(1, 4))]', ex: ['count_lattice_points([[9, 6, 1], [3, 7, 1], [9, 8, 3], [6, 8, 3]]) == 49', 'count_lattice_points([[8, 10, 3], [10, 3, 4]]) == 78'] }),
  fn({ en: 'Return `True` if the circle (radius, x_center, y_center) and the axis-aligned rectangle (x1, y1, x2, y2) share at least one point. Clamp the centre into the rectangle to find the closest point.', hi: 'Agar circle (radius, x_center, y_center) aur axis-aligned rectangle (x1, y1, x2, y2) ka kam se kam ek point common ho to `True`. Sabse paas ka point paane ke liye centre ko rectangle mein clamp karo.', sig: 'check_overlap(radius, x_center, y_center, x1, y1, x2, y2)',
    sol: c`def check_overlap(radius, x_center, y_center, x1, y1, x2, y2):
    nx = min(max(x_center, x1), x2)
    ny = min(max(y_center, y1), y2)
    return (nx - x_center) ** 2 + (ny - y_center) ** 2 <= radius * radius`, ref: c`def check_overlap(radius, x_center, y_center, x1, y1, x2, y2):
    steps = 120   # divisible by every side length 1..4, so integer points are sampled
    for i in range(steps + 1):
        for j in range(steps + 1):
            x = x1 + (x2 - x1) * i / steps
            y = y1 + (y2 - y1) * j / steps
            if (x - x_center) ** 2 + (y - y_center) ** 2 <= radius * radius + 1e-9:
                return True
    return False`, gen: '(lambda a, b: (R.randint(1, 4), R.randint(-6, 6), R.randint(-6, 6), a, b, a + R.randint(1, 4), b + R.randint(1, 4)))(R.randint(-6, 6), R.randint(-6, 6))', ex: ['check_overlap(2, -5, -2, -3, -6, -1, -4) is False', 'check_overlap(4, -4, 3, -4, 4, -2, 6) is True'] }),
);
