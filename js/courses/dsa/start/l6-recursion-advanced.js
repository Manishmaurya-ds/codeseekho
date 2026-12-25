// DSA › Getting ready › 6. Recursion in depth: multiple recursion, memoisation, recursion trees, removing recursion.
import { c, p, h, tip, warn, ex, show, quiz, mcq, out, fn, lesson } from '../kit.js';

export default lesson('recursion-advanced', 'Recursion in depth: branching, memoisation and turning recursion into loops', 'Recursion in depth: branching, memoisation aur recursion ko loops banana',
  p(`The last lesson used **linear recursion**: each call makes at most one recursive call. Many problems need **multiple recursion**: a call makes two or more calls, building a **recursion tree**. That's how you generate every subset, every permutation, every arrangement of brackets, or count the paths through a grid.

Multiple recursion is powerful but can explode: naive Fibonacci makes about 1.6ⁿ calls because it solves the same subproblems again and again. **Memoisation** (remember each answer the first time) fixes that and is the first step towards dynamic programming. Finally, Python limits recursion depth (about 1000 calls), so you'll also learn to rewrite recursion as a **loop with an explicit stack**, which is what real systems do for very deep data.`,
    `Pichhle lesson mein **linear recursion** tha: har call zyada se zyada ek recursive call karti hai. Bahut problems ko **multiple recursion** chahiye: ek call do ya zyada calls karti hai, aur **recursion tree** banta hai. Aise hi har subset, har permutation, brackets ka har arrangement banate ho, ya grid ke raaste ginte ho.

Multiple recursion taakatwar hai lekin phat sakta hai: naive Fibonacci lagbhag 1.6ⁿ calls karta hai kyunki wo same subproblems baar-baar hal karta hai. **Memoisation** (har jawab pehli baar mein yaad rakho) ise theek karta hai aur dynamic programming ka pehla kadam hai. Aakhir mein, Python recursion ki gehraai seemit karta hai (lagbhag 1000 calls), isliye aap recursion ko **explicit stack wale loop** mein badalna bhi seekhoge, jo asli systems bahut gehre data ke liye karte hain.`),

  h('The recursion tree and memoisation', 'Recursion tree aur memoisation'),
  ex('Counting calls with and without a memo', 'Memo ke saath aur bina calls ginna', c`calls = 0
def fib_naive(n):
    global calls
    calls += 1
    return n if n < 2 else fib_naive(n - 1) + fib_naive(n - 2)

memo_calls = 0
def fib_memo(n, memo={}):
    global memo_calls
    memo_calls += 1
    if n < 2:
        return n
    if n not in memo:
        memo[n] = fib_memo(n - 1) + fib_memo(n - 2)
    return memo[n]

print(fib_naive(20), calls)
print(fib_memo(20), memo_calls)`,
    `- \`fib_naive(20)\` makes **21,891** calls: its recursion tree recomputes fib(18) twice, fib(17) three times, and so on. The count grows like 1.6ⁿ.
- \`fib_memo\` stores each answer in \`memo\` the first time, so every n is computed once: only **39** calls. Time drops from exponential to O(n).
- The same idea is behind \`functools.lru_cache\` / \`functools.cache\`, which you can put on top of any function with hashable arguments.`,
    `- \`fib_naive(20)\` **21,891** calls karta hai: uska recursion tree fib(18) do baar, fib(17) teen baar, aise hi dobara nikaalta hai. Ginti 1.6ⁿ ki tarah badhti hai.
- \`fib_memo\` har jawab pehli baar \`memo\` mein rakhta hai, isliye har n ek baar nikalta hai: sirf **39** calls. Time exponential se O(n).
- Yahi idea \`functools.lru_cache\` / \`functools.cache\` ke peeche hai, jise hashable arguments wale kisi bhi function ke upar laga sakte ho.`),
  ex('Generating with branching recursion', 'Branching recursion se banana', c`def permutations(s):
    if len(s) <= 1:
        return [s]
    out = []
    for i, ch in enumerate(s):
        for rest in permutations(s[:i] + s[i + 1:]):   # every arrangement of the others
            out.append(ch + rest)
    return out

def parens(n, open_=0, close=0, cur=""):
    if len(cur) == 2 * n:
        return [cur]
    res = []
    if open_ < n:
        res += parens(n, open_ + 1, close, cur + "(")
    if close < open_:
        res += parens(n, open_, close + 1, cur + ")")
    return res

print(permutations("abc"))
print(parens(3))`,
    `- **permutations**: choose each character to go first, then put every permutation of the remaining characters after it. n choices × (n − 1)! = n! results.
- **parens**: at each step we may add "(" if fewer than n are open, or ")" if it would close an open one. Those two rules prune impossible branches, so only the 5 valid strings for n = 3 are built. This "choose, explore, un-choose" pattern is called **backtracking** (a full section comes later).`,
    `- **permutations**: har character ko pehle rakho, phir baaki characters ki har permutation uske baad. n vikalp × (n − 1)! = n! results.
- **parens**: har kadam par "(" jod sakte hain agar n se kam khule hain, ya ")" agar wo kisi khule ko band kare. Ye do niyam namumkin branches kaat dete hain, isliye n = 3 ke liye sirf 5 sahi strings banti hain. "Chuno, khojo, wapas lo" pattern ko **backtracking** kehte hain (poora section aage aayega).`),

  h('Removing recursion: an explicit stack', 'Recursion hatana: explicit stack'),
  ex('Deep nesting without RecursionError', 'RecursionError ke bina gehri nesting', c`def depth_recursive(items):
    best = 0
    for x in items:
        if isinstance(x, list):
            best = max(best, depth_recursive(x))
    return best + 1

def depth_iterative(items):
    best = 0
    stack = [(items, 1)]                # (list, its depth) waiting to be processed
    while stack:
        lst, d = stack.pop()
        best = max(best, d)
        for x in lst:
            if isinstance(x, list):
                stack.append((x, d + 1))
    return best

deep = []
for _ in range(5000):                   # 5000 levels: [[[[...]]]]
    deep = [deep]
print(depth_iterative(deep))
try:
    depth_recursive(deep)
except RecursionError:
    print("recursive version: RecursionError")`,
    `- The iterative version keeps its own list of pending work (a **stack**) instead of relying on Python's call stack, so depth is limited only by memory.
- This is exactly what the computer does with recursive calls internally. Any recursion can be converted this way; **tail recursion** (the recursive call is the last thing) converts to a plain loop without even needing a stack.`,
    `- Iterative version Python ke call stack par nirbhar hone ke bajaye pending kaam ki apni list (**stack**) rakhta hai, isliye gehraai sirf memory se seemit hai.
- Computer recursive calls ke saath andar bilkul yahi karta hai. Har recursion aise badli ja sakti hai; **tail recursion** (recursive call aakhri kaam ho) bina stack ke saade loop mein badal jaati hai.`),
  tip(`\`sys.setrecursionlimit(10**6)\` raises Python's limit, and competitive programmers often do it, but very deep recursion can still crash the interpreter. For inputs that can be 10⁵ levels deep, prefer the iterative form.`,
    `\`sys.setrecursionlimit(10**6)\` Python ki limit badhata hai, aur competitive programmers aksar karte hain, lekin bahut gehri recursion interpreter ko crash bhi kar sakti hai. 10⁵ level tak gehre inputs ke liye iterative roop chuno.`),

  quiz(
    mcq('Why is naive recursive Fibonacci slow?', 'Naive recursive Fibonacci dheema kyun hai?', [['It recomputes the same subproblems many times', 'Same subproblems baar-baar nikaalta hai'], ['Recursion is always slow', 'Recursion hamesha dheema hai'], ['Addition is slow', 'Jod dheema hai']], 0, 'Memoisation removes the repeats.', 'Memoisation dohrav hata deta hai.'),
    mcq('How many permutations does a string of 5 distinct letters have?', '5 alag letters wali string ki kitni permutations?', ['120', '25', '32', '60'], 0, '5! = 120.', '5! = 120.'),
    mcq('How many subsets does a set of n items have?', 'n items ke set ke kitne subsets?', ['2ⁿ', 'n²', 'n!', 'n'], 0, 'Each item is in or out.', 'Har item andar ya bahar.'),
    mcq('Memoisation needs the function arguments to be…', 'Memoisation ko function arguments kaise chahiye?', [['hashable (usable as dict keys)', 'hashable (dict keys ban sakein)'], ['lists', 'lists'], ['strings only', 'sirf strings']], 0, 'Lists can\'t be dict keys; convert to tuples.', 'Lists dict keys nahi ban sakti; tuples banao.'),
    mcq('What replaces the call stack when you remove recursion?', 'Recursion hataane par call stack ki jagah kya aata hai?', [['An explicit stack (a list) of pending work', 'Pending kaam ka explicit stack (list)'], ['A queue always', 'Hamesha queue'], ['Nothing', 'Kuch nahi']], 0, 'Push what you would have called; pop to process.', 'Jo call karte wo push karo; process karne ke liye pop.'),
    out('def f(n):\n    if n == 0:\n        return [""]\n    return [s + c for s in f(n - 1) for c in "ab"]\nprint(f(2))', "['aa', 'ab', 'ba', 'bb']", 'Every string of length 2 over a, b.', 'a, b par lambai 2 ki har string.'),
    out('from functools import lru_cache\n@lru_cache(None)\ndef g(n):\n    return 1 if n < 2 else g(n - 1) + g(n - 2)\nprint(g(30))', 1346269, 'Like Fibonacci starting 1, 1: g(30) = F(31).', '1, 1 se shuru Fibonacci jaisa: g(30) = F(31).'),
    out('def paths(r, c):\n    if r == 1 or c == 1:\n        return 1\n    return paths(r - 1, c) + paths(r, c - 1)\nprint(paths(3, 3))', 6, 'Right/down paths in a 3×3 grid: C(4, 2).', '3×3 grid mein right/down raaste: C(4, 2).'),
  ),

  h('Practice: branching recursion and memoisation', 'Practice: branching recursion aur memoisation'),
  fn({ en: 'Return all permutations of the list `nums` (distinct values). Any order is accepted.', hi: 'List `nums` (distinct values) ki saari permutations. Koi bhi kram chalega.', sig: 'permute(nums)', one: true, mode: 'sorted', forbid: ['itertools'],
    sol: c`def permute(nums):
    if len(nums) <= 1:
        return [nums[:]]
    out = []
    for i in range(len(nums)):
        for rest in permute(nums[:i] + nums[i + 1:]):
            out.append([nums[i]] + rest)
    return out`, ref: c`from itertools import permutations

def permute(nums):
    return [list(p) for p in permutations(nums)]`, gen: 'R.sample(range(10), R.randint(0, 5))', cases: '[[4, 8], [3, 7]]' }),
  fn({ en: 'Return the sorted list of all **distinct** permutations of the string `s` (it may contain repeated letters).', hi: 'String `s` (dohraye letters ho sakte hain) ki saari **distinct** permutations ki sorted list.', sig: 'unique_perms(s)', one: true, forbid: ['itertools'],
    sol: c`def unique_perms(s):
    if len(s) <= 1:
        return [s]
    out = set()
    for i, ch in enumerate(s):
        for rest in unique_perms(s[:i] + s[i + 1:]):
            out.add(ch + rest)
    return sorted(out)`, ref: c`from itertools import permutations

def unique_perms(s):
    return sorted(set("".join(p) for p in permutations(s)))`, gen: 'rand_str(R, chars="aab", nmax=5)', ex: ['unique_perms("aab") == ["aab", "aba", "baa"]'] }),
  fn({ en: 'Return all combinations of `k` numbers chosen from 1..n, each in increasing order, the list in lexicographic order.', hi: '1..n se chune `k` numbers ke saare combinations, har ek badhte kram mein, list lexicographic kram mein.', sig: 'combine(n, k)', forbid: ['itertools'],
    sol: c`def combine(n, k, start=1):
    if k == 0:
        return [[]]
    out = []
    for first in range(start, n + 1):
        for rest in combine(n, k - 1, first + 1):
            out.append([first] + rest)
    return out`, ref: c`from itertools import combinations

def combine(n, k):
    return [list(c) for c in combinations(range(1, n + 1), k)]`, gen: '(lambda n: (n, R.randint(0, n)))(R.randint(0, 7))', ex: ['combine(4, 3) == [[1, 2, 3], [1, 2, 4], [1, 3, 4], [2, 3, 4]]', 'combine(7, 7) == [[1, 2, 3, 4, 5, 6, 7]]'] }),
  fn({ en: 'Return all valid strings of `n` pairs of parentheses, in sorted order.', hi: '`n` jode parentheses ki saari sahi strings, sorted kram mein.', sig: 'gen_parens(n)', one: true,
    sol: c`def gen_parens(n):
    out = []
    def go(cur, open_, close):
        if len(cur) == 2 * n:
            out.append(cur)
            return
        if open_ < n:
            go(cur + "(", open_ + 1, close)
        if close < open_:
            go(cur + ")", open_, close + 1)
    go("", 0, 0)
    return sorted(out)`, gen: 'R.randint(0, 6)', ex: ['gen_parens(2) == [\'(())\', \'()()\']', 'gen_parens(1) == [\'()\']'] }),
  fn({ en: 'Phone keys: 2=abc, 3=def, 4=ghi, 5=jkl, 6=mno, 7=pqrs, 8=tuv, 9=wxyz. Return all letter combinations of the digit string (empty input → `[]`), in the natural order (first digit\'s letters vary slowest).', hi: 'Phone keys: 2=abc, 3=def, 4=ghi, 5=jkl, 6=mno, 7=pqrs, 8=tuv, 9=wxyz. Digit string ke saare letter combinations (khaali input → `[]`), natural kram mein (pehle digit ke letters sabse dheere badlein).', sig: 'letter_combos(digits)', one: true,
    sol: c`KEYS = {"2": "abc", "3": "def", "4": "ghi", "5": "jkl", "6": "mno", "7": "pqrs", "8": "tuv", "9": "wxyz"}

def letter_combos(digits):
    if not digits:
        return []
    if len(digits) == 1:
        return list(KEYS[digits])
    return [ch + rest for ch in KEYS[digits[0]] for rest in letter_combos(digits[1:])]`, gen: 'rand_str(R, chars="23456789", nmax=4)', ex: ['letter_combos(\'33\') == [\'dd\', \'de\', \'df\', \'ed\', \'ee\', \'ef\', \'fd\', \'fe\', \'ff\']', 'letter_combos(\'9\') == [\'w\', \'x\', \'y\', \'z\']'] }),
  fn({ en: 'Return `True` if some subset of `nums` (positive integers) adds up exactly to `target`. Recurse on "take the first item or skip it", memoised on (index, remaining).', hi: 'Agar `nums` (positive integers) ka koi subset bilkul `target` jode to `True`. "Pehla item lo ya chhodo" par recurse karo, (index, bacha hua) par memoised.', sig: 'subset_sum(nums, target)',
    sol: c`from functools import lru_cache

def subset_sum(nums, target):
    @lru_cache(maxsize=None)
    def can(i, left):
        if left == 0:
            return True
        if i == len(nums) or left < 0:
            return False
        return can(i + 1, left - nums[i]) or can(i + 1, left)
    return can(0, target)`, ref: c`from itertools import combinations

def subset_sum(nums, target):
    return any(sum(c) == target for k in range(len(nums) + 1) for c in combinations(nums, k))`, gen: '(rand_list(R, lo=1, hi=12, nmax=8), R.randint(0, 40))', ex: ['subset_sum([3, 34, 4, 12, 5, 2], 9) is True', 'subset_sum([3, 34, 4, 12, 5, 2], 30) is False'] }),
  fn({ en: 'A robot starts at the top-left of an `m × n` grid and moves only right or down. Return the number of paths to the bottom-right, recursively with memoisation.', hi: 'Robot `m × n` grid ke top-left se shuru hota hai aur sirf right ya down chalta hai. Bottom-right tak raaston ki ginti, memoisation ke saath recursively.', sig: 'grid_paths(m, n)',
    sol: c`from functools import lru_cache

@lru_cache(maxsize=None)
def grid_paths(m, n):
    if m == 1 or n == 1:
        return 1
    return grid_paths(m - 1, n) + grid_paths(m, n - 1)`, ref: c`import math

def grid_paths(m, n):
    return math.comb(m + n - 2, m - 1)`, gen: '(R.randint(1, 15), R.randint(1, 15))', ex: ['grid_paths(15, 14) == 20058300', 'grid_paths(14, 14) == 10400600'] }),
  fn({ en: 'Same robot, but `grid[r][c] == 1` marks an obstacle. Return the number of paths from the top-left to the bottom-right (0 if either is blocked), recursively with a memo.', hi: 'Wahi robot, lekin `grid[r][c] == 1` rukaawat hai. Top-left se bottom-right tak raaston ki ginti (dono mein se koi band ho to 0), memo ke saath recursively.', sig: 'paths_obstacles(grid)', one: true,
    sol: c`from functools import lru_cache

def paths_obstacles(grid):
    rows, cols = len(grid), len(grid[0])
    @lru_cache(maxsize=None)
    def go(r, c):
        if r >= rows or c >= cols or grid[r][c] == 1:
            return 0
        if r == rows - 1 and c == cols - 1:
            return 1
        return go(r + 1, c) + go(r, c + 1)
    return go(0, 0)`, ref: c`def paths_obstacles(grid):
    rows, cols = len(grid), len(grid[0])
    dp = [[0] * (cols + 1) for _ in range(rows + 1)]
    for r in range(rows - 1, -1, -1):
        for c in range(cols - 1, -1, -1):
            if grid[r][c] == 1:
                dp[r][c] = 0
            elif r == rows - 1 and c == cols - 1:
                dp[r][c] = 1
            else:
                dp[r][c] = dp[r + 1][c] + dp[r][c + 1]
    return dp[0][0]`, gen: '(lambda r, c: [[1 if R.random() < 0.2 else 0 for _ in range(c)] for _ in range(r)])(R.randint(1, 5), R.randint(1, 5))', ex: ['paths_obstacles([[0, 0, 0], [0, 0, 0], [0, 0, 0], [0, 0, 0]]) == 10', 'paths_obstacles([[0], [0], [0], [0], [1]]) == 0'] }),
  fn({ en: 'Letters are encoded A=1 … Z=26. Return how many ways the digit string `s` can be decoded (a part can\'t start with 0). Recurse on taking 1 or 2 digits, memoised.', hi: 'Letters A=1 … Z=26 se encode hain. Digit string `s` kitne tareekon se decode ho sakti hai (koi hissa 0 se shuru nahi ho sakta). 1 ya 2 digits lene par recurse, memoised.', sig: 'num_decodings(s)', one: true,
    sol: c`from functools import lru_cache

def num_decodings(s):
    @lru_cache(maxsize=None)
    def go(i):
        if i == len(s):
            return 1
        if s[i] == "0":
            return 0
        ways = go(i + 1)
        if i + 1 < len(s) and int(s[i:i + 2]) <= 26:
            ways += go(i + 2)
        return ways
    return go(0)`, ref: c`def num_decodings(s):
    def go(i):
        if i == len(s):
            return 1
        if s[i] == "0":
            return 0
        w = go(i + 1)
        if i + 1 < len(s) and 10 <= int(s[i:i + 2]) <= 26:
            w += go(i + 2)
        return w
    return go(0)`, gen: 'rand_str(R, chars="0122236", nmax=10)', ex: ['num_decodings(\'3262266231\') == 12', 'num_decodings(\'3221263211\') == 24'] }),
  fn({ en: 'Return the n-th Tribonacci number: T0 = 0, T1 = 1, T2 = 1, Tn = Tn−1 + Tn−2 + Tn−3, with memoisation.', hi: 'n-va Tribonacci number: T0 = 0, T1 = 1, T2 = 1, Tn = Tn−1 + Tn−2 + Tn−3, memoisation ke saath.', sig: 'tribonacci(n)', one: true,
    sol: c`from functools import lru_cache

@lru_cache(maxsize=None)
def tribonacci(n):
    if n == 0:
        return 0
    if n <= 2:
        return 1
    return tribonacci(n - 1) + tribonacci(n - 2) + tribonacci(n - 3)`, ref: c`def tribonacci(n):
    a, b, c = 0, 1, 1
    for _ in range(n):
        a, b, c = b, c, a + b + c
    return a`, gen: 'R.randint(0, 37)', ex: ['tribonacci(36) == 1132436852', 'tribonacci(37) == 2082876103'] }),
  fn({ en: 'Return the n-th Catalan number using its recursion C(0) = 1, C(n) = Σ C(i)·C(n−1−i), memoised. (It counts valid bracket strings, binary tree shapes, and more.)', hi: 'n-va Catalan number uski recursion C(0) = 1, C(n) = Σ C(i)·C(n−1−i) se, memoised. (Ye sahi bracket strings, binary tree shapes aur bahut kuch ginta hai.)', sig: 'catalan(n)', one: true,
    sol: c`from functools import lru_cache

@lru_cache(maxsize=None)
def catalan(n):
    if n == 0:
        return 1
    return sum(catalan(i) * catalan(n - 1 - i) for i in range(n))`, ref: c`import math

def catalan(n):
    return math.comb(2 * n, n) // (n + 1)`, gen: 'R.randint(0, 30)', ex: ['catalan(3) == 5', 'catalan(5) == 42'] }),
  fn({ en: 'Return the number of ways to write n ≥ 0 as a sum of positive integers, ignoring order (the partition number p(n); p(4) = 5: 4, 3+1, 2+2, 2+1+1, 1+1+1+1). Recurse on parts(n, largest allowed part), memoised.', hi: 'n ≥ 0 ko positive integers ke jod ki tarah likhne ke tareeke, kram ignore karke (partition number p(n); p(4) = 5: 4, 3+1, 2+2, 2+1+1, 1+1+1+1). parts(n, sabse bada allowed hissa) par recurse, memoised.', sig: 'partitions(n)', one: true,
    sol: c`from functools import lru_cache

def partitions(n):
    @lru_cache(maxsize=None)
    def parts(left, biggest):
        if left == 0:
            return 1
        return sum(parts(left - k, k) for k in range(1, min(left, biggest) + 1))
    return parts(n, n)`, cases: '[0, 1, 4, 10, 50]', gen: 'R.randint(0, 40)', ex: ['partitions(4) == 5', 'partitions(10) == 42', 'partitions(50) == 204226'] }),
  fn({ en: 'Return the number of ways to make `amount` from unlimited coins of the given values (order doesn\'t matter), recursively with a memo on (coin index, amount).', hi: 'Diye coin values ke anant coins se `amount` banane ke tareeke (kram maayne nahi), (coin index, amount) par memo ke saath recursively.', sig: 'coin_ways(amount, coins)',
    sol: c`from functools import lru_cache

def coin_ways(amount, coins):
    @lru_cache(maxsize=None)
    def go(i, left):
        if left == 0:
            return 1
        if i == len(coins) or left < 0:
            return 0
        return go(i, left - coins[i]) + go(i + 1, left)
    return go(0, amount)`, ref: c`def coin_ways(amount, coins):
    dp = [1] + [0] * amount
    for c in coins:
        for a in range(c, amount + 1):
            dp[a] += dp[a - c]
    return dp[amount]`, gen: '(R.randint(0, 40), R.sample(range(1, 11), R.randint(1, 4)))', ex: ['coin_ways(34, [10, 2, 9, 1]) == 83', 'coin_ways(37, [3, 9, 5, 10]) == 14'] }),
  fn({ en: 'Ackermann\'s function grows unbelievably fast: A(0, n) = n + 1; A(m, 0) = A(m − 1, 1); A(m, n) = A(m − 1, A(m, n − 1)). Return A(m, n) for m ≤ 2, n ≤ 10.', hi: 'Ackermann function bahut tezi se badhta hai: A(0, n) = n + 1; A(m, 0) = A(m − 1, 1); A(m, n) = A(m − 1, A(m, n − 1)). m ≤ 2, n ≤ 10 ke liye A(m, n) return karo.', sig: 'ackermann(m, n)',
    sol: c`def ackermann(m, n):
    if m == 0:
        return n + 1
    if n == 0:
        return ackermann(m - 1, 1)
    return ackermann(m - 1, ackermann(m, n - 1))`, ref: c`def ackermann(m, n):
    return [n + 1, n + 2, 2 * n + 3][m]`, gen: '(R.randint(0, 2), R.randint(0, 10))', ex: ['ackermann(2, 3) == 9'] }),
  fn({ en: 'Mutual recursion: write `is_even(n)` (n ≥ 0) using a helper `is_odd(n)`, where is_even(0) is True, is_even(n) = is_odd(n − 1) and is_odd(n) = is_even(n − 1). No `%`.', hi: 'Mutual recursion: helper `is_odd(n)` ke saath `is_even(n)` (n ≥ 0) likho, jahan is_even(0) True, is_even(n) = is_odd(n − 1) aur is_odd(n) = is_even(n − 1). `%` nahi.', sig: 'is_even(n)', one: true, forbid: ['%', '&'],
    sol: c`def is_even(n):
    return True if n == 0 else is_odd(n - 1)

def is_odd(n):
    return False if n == 0 else is_even(n - 1)`, ref: c`def is_even(n):
    return n % 2 == 0`, gen: 'R.randint(0, 300)', ex: ['is_even(10) is True', 'is_even(7) is False'] }),
  fn({ en: 'Return 1 + 2 + … + n for n up to 100,000 **without recursion** (a recursive version would raise RecursionError). Use a loop: this is "tail recursion elimination".', hi: 'n = 100,000 tak ke liye 1 + 2 + … + n **bina recursion** (recursive version RecursionError dega). Loop use karo: ye "tail recursion elimination" hai.', sig: 'deep_sum(n)', one: true,
    sol: c`def deep_sum(n):
    total = 0
    while n > 0:
        total += n
        n -= 1
    return total`, cases: '[0, 1, 100000]', gen: 'R.randint(0, 3000)', ex: ['deep_sum(100000) == 5000050000'] }),
  fn({ en: 'Return the depth of a nested list **iteratively** with an explicit stack (tested with 3000 levels of nesting, so recursion fails). `[]` has depth 1.', hi: 'Nested list ki depth **iteratively** explicit stack se (3000 levels ki nesting se test, isliye recursion fail). `[]` ki depth 1.', sig: 'depth_iter(items)', one: true,
    sol: c`def depth_iter(items):
    best = 0
    stack = [(items, 1)]
    while stack:
        lst, d = stack.pop()
        best = max(best, d)
        for x in lst:
            if isinstance(x, list):
                stack.append((x, d + 1))
    return best`, cases: '[[[]], [[1, [2, [3]]]], [(lambda d: [d.__setitem__(0, [d[0]]) for _ in range(3000)] and d[0])([[]])]]', gen: '(lambda f: f(f, 4))(lambda f, d: [f(f, d - 1) if d and R.random() < 0.4 else 0 for _ in range(R.randint(0, 3))])', ex: ['depth_iter([1, [2, [3]]]) == 3'] }),
  fn({ en: 'Flatten a nested list **iteratively** with a stack, keeping left-to-right order (tested with 3000 levels of nesting).', hi: 'Nested list ko stack se **iteratively** flat karo, left-to-right kram rakhte hue (3000 levels ki nesting se test).', sig: 'flatten_iter(items)', one: true,
    sol: c`def flatten_iter(items):
    out = []
    stack = [iter(items)]
    while stack:
        for x in stack[-1]:
            if isinstance(x, list):
                stack.append(iter(x))
                break
            out.append(x)
        else:
            stack.pop()
    return out`, cases: '[[[1, [2, [3, 4]], 5]], [(lambda d: [d.__setitem__(0, [d[0], 7]) for _ in range(3000)] and d[0])([[1]])]]', gen: '(lambda f: f(f, 3))(lambda f, d: [f(f, d - 1) if d and R.random() < 0.3 else R.randint(0, 9) for _ in range(R.randint(0, 4))])', ex: ['flatten_iter([1, [2, [3, 4]], 5]) == [1, 2, 3, 4, 5]'] }),
  fn({ en: 'Josephus problem: `n` people stand in a circle numbered 0..n−1; every `k`-th person is removed until one remains. Return the survivor\'s number using J(1) = 0, J(n) = (J(n − 1) + k) % n.', hi: 'Josephus problem: `n` log 0..n−1 numbers ke saath gol ghere mein; har `k`-va hataya jaata hai jab tak ek na bache. J(1) = 0, J(n) = (J(n − 1) + k) % n se bachne wale ka number.', sig: 'josephus(n, k)',
    sol: c`def josephus(n, k):
    return 0 if n == 1 else (josephus(n - 1, k) + k) % n`, ref: c`def josephus(n, k):
    people = list(range(n))
    i = 0
    while len(people) > 1:
        i = (i + k - 1) % len(people)
        people.pop(i)
    return people[0]`, gen: '(R.randint(1, 60), R.randint(1, 8))', ex: ['josephus(5, 2) == 2', 'josephus(7, 3) == 3'] }),
  fn({ en: 'Return all subsequences of the string `s` (keep letters in order; include the empty string), as a sorted list without duplicates.', hi: 'String `s` ki saari subsequences (letters kram mein; khaali string samet), bina duplicates sorted list.', sig: 'subsequences(s)', one: true, forbid: ['itertools'],
    sol: c`def subsequences(s):
    if not s:
        return [""]
    rest = subsequences(s[1:])
    return sorted(set(rest + [s[0] + r for r in rest]))`, ref: c`from itertools import combinations

def subsequences(s):
    return sorted({"".join(c) for k in range(len(s) + 1) for c in combinations(s, k)})`, gen: 'rand_str(R, chars="abc", nmax=6)', ex: ['subsequences("ab") == ["", "a", "ab", "b"]'] }),
  fn({ en: 'Return the number of ways to tile a `2 × n` board with `1 × 2` dominoes (vertical or horizontal), memoised. ways(n) = ways(n − 1) + ways(n − 2).', hi: '`2 × n` board ko `1 × 2` dominoes (khade ya leti) se dhakne ke tareeke, memoised. ways(n) = ways(n − 1) + ways(n − 2).', sig: 'domino_tilings(n)', one: true,
    sol: c`from functools import lru_cache

@lru_cache(maxsize=None)
def domino_tilings(n):
    if n <= 1:
        return 1
    return domino_tilings(n - 1) + domino_tilings(n - 2)`, ref: c`def domino_tilings(n):
    a, b = 1, 1
    for _ in range(n):
        a, b = b, a + b
    return a`, gen: 'R.randint(0, 70)', ex: ['domino_tilings(4) == 5'] }),
  fn({ en: 'Return the n-bit Gray code sequence starting at 0, built recursively: take the (n−1)-bit sequence, then the same sequence reversed with the top bit set. (Consecutive numbers differ in one bit.)', hi: 'n-bit Gray code sequence 0 se shuru, recursively: (n−1)-bit sequence lo, phir wahi ulta karke top bit set karke. (Lagaatar numbers ek bit mein alag.)', sig: 'gray_code(n)', one: true,
    sol: c`def gray_code(n):
    if n == 0:
        return [0]
    prev = gray_code(n - 1)
    return prev + [x | (1 << (n - 1)) for x in reversed(prev)]`, ref: c`def gray_code(n):
    return [i ^ (i >> 1) for i in range(1 << n)]`, gen: 'R.randint(0, 10)', ex: ['gray_code(4) == [0, 1, 3, 2, 6, 7, 5, 4, 12, 13, 15, 14, 10, 11, 9, 8]', 'gray_code(3) == [0, 1, 3, 2, 6, 7, 5, 4]'] }),
  fn({ en: 'Return the sum of the sums of **all** subsets of `nums` (each item appears in 2ⁿ⁻¹ subsets, so the answer is sum(nums)·2ⁿ⁻¹ for n ≥ 1). Write it recursively or with the formula.', hi: '`nums` ke **saare** subsets ke jodon ka jod (har item 2ⁿ⁻¹ subsets mein hai, isliye n ≥ 1 ke liye jawab sum(nums)·2ⁿ⁻¹). Recursively ya formula se likho.', sig: 'all_subset_sums(nums)', one: true,
    sol: c`def all_subset_sums(nums):
    return sum(nums) * 2 ** (len(nums) - 1) if nums else 0`, ref: c`from itertools import combinations

def all_subset_sums(nums):
    return sum(sum(c) for k in range(len(nums) + 1) for c in combinations(nums, k))`, gen: 'rand_list(R, nmax=8)', ex: ['all_subset_sums([1, 2]) == 6'] }),
  fn({ en: 'Return all combinations of the distinct positive `candidates` that add up to `target`, where a number may be used any number of times. Each combination in non-decreasing order; any order of combinations is accepted.', hi: 'Distinct positive `candidates` ke wo saare combinations jinka jod `target` hai, jahan number kitni bhi baar use ho sakta hai. Har combination non-decreasing kram mein; combinations ka koi bhi kram chalega.', sig: 'combination_sum(candidates, target)', mode: 'sorted',
    sol: c`def combination_sum(candidates, target):
    cands = sorted(candidates)
    out = []
    def go(start, left, cur):
        if left == 0:
            out.append(cur[:])
            return
        for i in range(start, len(cands)):
            if cands[i] > left:
                break
            cur.append(cands[i])
            go(i, left - cands[i], cur)
            cur.pop()
    go(0, target, [])
    return out`, gen: '(R.sample(range(2, 9), R.randint(1, 4)), R.randint(1, 16))', cases: '[([5, 3, 4, 7], 11), ([3, 7, 5, 8], 9)]' }),
  fn({ en: 'Return `True` if `s` can be split into a sequence of words from `words` (words may repeat). Recurse on every prefix that is a word, memoised on the start index.', hi: 'Agar `s` ko `words` ke words ki sequence mein toda ja sake (words dohra sakte hain) to `True`. Har prefix jo word hai us par recurse, start index par memoised.', sig: 'word_break(s, words)',
    sol: c`from functools import lru_cache

def word_break(s, words):
    wordset = set(words)
    @lru_cache(maxsize=None)
    def go(i):
        if i == len(s):
            return True
        return any(s[i:j] in wordset and go(j) for j in range(i + 1, len(s) + 1))
    return go(0)`, gen: '(lambda ws: ("".join(R.choice(ws) for _ in range(R.randint(0, 4))) + (R.choice("ab") if R.random() < 0.4 else ""), ws))([rand_str(R, R.randint(1, 3), "ab") for _ in range(R.randint(1, 3))])', ex: ['word_break(\'aabaabbababba\', [\'abb\', \'aab\', \'bab\']) is False', 'word_break(\'abaaba\', [\'a\', \'aba\']) is True'] }),
  fn({ en: 'Return the number of ways to split the string `s` into pieces that are all palindromes (e.g. "aab" → a|a|b, aa|b = 2), memoised on the start index.', hi: 'String `s` ko aise tukdon mein todne ke tareeke jo sab palindromes hon (jaise "aab" → a|a|b, aa|b = 2), start index par memoised.', sig: 'palindrome_partitions(s)', one: true,
    sol: c`from functools import lru_cache

def palindrome_partitions(s):
    @lru_cache(maxsize=None)
    def go(i):
        if i == len(s):
            return 1
        return sum(go(j) for j in range(i + 1, len(s) + 1) if s[i:j] == s[i:j][::-1])
    return go(0)`, gen: 'rand_str(R, chars="ab", nmax=10)', ex: ['palindrome_partitions("aab") == 2', 'palindrome_partitions("aaa") == 4'] }),
  fn({ en: 'Evaluate an expression with non-negative integers, `+`, `*` and parentheses, e.g. `"2*(3+4)+1"` → 15, with **recursive descent**: expr = term (+ term)*, term = factor (* factor)*, factor = number | ( expr ). No `eval`.', hi: 'Non-negative integers, `+`, `*` aur parentheses wala expression nikaalo, jaise `"2*(3+4)+1"` → 15, **recursive descent** se: expr = term (+ term)*, term = factor (* factor)*, factor = number | ( expr ). `eval` nahi.', sig: 'evaluate(expr)', one: true, forbid: ['eval', 'exec'],
    sol: c`def evaluate(expr):
    pos = 0
    def parse_expr():
        nonlocal pos
        value = parse_term()
        while pos < len(expr) and expr[pos] == "+":
            pos += 1
            value += parse_term()
        return value
    def parse_term():
        nonlocal pos
        value = parse_factor()
        while pos < len(expr) and expr[pos] == "*":
            pos += 1
            value *= parse_factor()
        return value
    def parse_factor():
        nonlocal pos
        if expr[pos] == "(":
            pos += 1
            value = parse_expr()
            pos += 1          # skip ")"
            return value
        start = pos
        while pos < len(expr) and expr[pos].isdigit():
            pos += 1
        return int(expr[start:pos])
    return parse_expr()`, ref: c`def evaluate(expr):
    return eval(expr)`, gen: '(lambda f: f(f, 3))(lambda f, d: str(R.randint(0, 20)) if d == 0 or R.random() < 0.3 else ("(" + f(f, d - 1) + R.choice("+*") + f(f, d - 1) + ")" if R.random() < 0.5 else f(f, d - 1) + R.choice("+*") + f(f, d - 1)))', ex: ['evaluate("2*(3+4)+1") == 15', 'evaluate("7") == 7'] }),
  fn({ en: 'Merge sort with a twist: cut the list into **three** parts (as equal as possible), sort each part recursively, then merge the three. Return a new list (no `sorted`/`sort`). The height is only log₃ n. What does the merging cost now?', hi: 'Thode badlaav wala merge sort: list ko **teen** hisson mein kaato (jitna barabar ho sake), har hissa recursively sort karo, phir teeno milao. Nayi list return karo (`sorted`/`sort` nahi). Height sirf log₃ n. Ab merge karne ka kharcha kitna?', sig: 'three_way_sort(nums)', one: true, forbid: ['sorted', 'sort', 'heapq'],
    sol: c`def three_way_sort(nums):
    if len(nums) <= 1:
        return nums[:]
    a, b = len(nums) // 3, 2 * len(nums) // 3
    if len(nums) == 2:
        a = b = 1                                      # two items: 1 + 0 + 1
    parts = [three_way_sort(p) for p in (nums[:a], nums[a:b], nums[b:]) if p]
    at, out = [0] * len(parts), []
    while len(out) < len(nums):
        fronts = [(part[i], k) for k, (part, i) in enumerate(zip(parts, at)) if i < len(part)]
        value, k = min(fronts)                         # the smallest of at most three front items
        out.append(value)
        at[k] += 1
    return out`, ref: c`def three_way_sort(nums):
    return sorted(nums)`, gen: 'rand_list(R, R.randint(0, 14), -9, 9)', big: 'rand_list(R, 20000, 0, 10 ** 6)', ex: ['three_way_sort([5, 2, 9, 1]) == [1, 2, 5, 9]', 'three_way_sort([]) == []'] }),
  fn({ en: 'Flood fill: starting from `(sr, sc)`, change the colour of that cell and every 4-directionally connected cell of the **same original colour** to `color`. Return the new image (a new grid or the changed one).', hi: 'Flood fill: `(sr, sc)` se shuru karke us cell aur **same original colour** wale har 4-direction se jude cell ka colour `color` karo. Nayi image return karo (naya grid ya badla hua).', sig: 'flood_fill(image, sr, sc, color)',
    sol: c`def flood_fill(image, sr, sc, color):
    start = image[sr][sc]
    if start == color:
        return image
    def fill(r, c):
        if 0 <= r < len(image) and 0 <= c < len(image[0]) and image[r][c] == start:
            image[r][c] = color
            fill(r + 1, c); fill(r - 1, c); fill(r, c + 1); fill(r, c - 1)
    fill(sr, sc)
    return image`, gen: '(lambda g: (g, R.randrange(len(g)), R.randrange(len(g[0])), R.randint(0, 2)))((lambda r, c: [[R.randint(0, 2) for _ in range(c)] for _ in range(r)])(R.randint(1, 5), R.randint(1, 5)))', ex: ['flood_fill([[0], [0], [2], [0]], 0, 0, 2) == [[2], [2], [2], [0]]', 'flood_fill([[1, 1]], 0, 1, 1) == [[1, 1]]'] }),
);
