// DSA › Getting ready › 5. Recursion: thinking recursively. Original lesson written for CodeSeekho.
import { c, p, h, tip, warn, ex, show, quiz, mcq, out, fn, lesson } from '../kit.js';

export default lesson('recursion-basics', 'Recursion: solving a problem with a smaller copy of itself', 'Recursion: problem ko uski chhoti copy se hal karna',
  p(`A function is **recursive** when it calls itself on a **smaller** version of the same problem. Every recursive solution has two parts:

1. **Base case**: an input so small that the answer is known directly (an empty list, n = 0, a single character).
2. **Recursive case**: reduce the problem, call the function on the smaller piece, and combine the result.

Recursion is the natural way to work with things that contain smaller copies of themselves: folders inside folders, a tree whose children are trees, an expression like (2 + (3 × 4)), the chapters of a book. Trees, divide-and-conquer sorting, backtracking and dynamic programming are all built on it, so it is worth mastering now.`,
    `Function **recursive** tab hai jab wo usi problem ke **chhote** roop par khud ko call kare. Har recursive solution ke do hisse hote hain:

1. **Base case**: itna chhota input ki jawab seedha pata ho (khaali list, n = 0, ek character).
2. **Recursive case**: problem chhota karo, chhote hisse par function call karo, aur result jodo.

Recursion un cheezon ke saath kaam karne ka natural tareeka hai jinme unki chhoti copies hoti hain: folders ke andar folders, tree jiske bachche bhi trees hain, (2 + (3 × 4)) jaisa expression, kitaab ke chapters. Trees, divide-and-conquer sorting, backtracking aur dynamic programming sab isi par bane hain, isliye ise abhi pakka karna zaroori hai.`),

  h('How a recursive call runs', 'Recursive call kaise chalti hai'),
  ex('Factorial and the call stack', 'Factorial aur call stack', c`def factorial(n):
    print("  " * (5 - n) + f"factorial({n}) called")
    if n == 0:                    # base case
        return 1
    result = n * factorial(n - 1) # recursive case: a smaller problem
    print("  " * (5 - n) + f"factorial({n}) returns {result}")
    return result

print(factorial(4))`,
    `- \`factorial(4)\` can't finish until \`factorial(3)\` returns, which waits for \`factorial(2)\`… down to \`factorial(0)\`, the base case, which returns 1 straight away.
- Each waiting call is a **frame** on the **call stack** (its own \`n\` and \`result\`). The printed indentation shows the stack growing and then **unwinding**: 1, 1, 2, 6, 24.
- Depth = n + 1 frames, so the space used is O(n) and the time is O(n).`,
    `- \`factorial(4)\` tab tak khatam nahi ho sakta jab tak \`factorial(3)\` na lautaye, jo \`factorial(2)\` ka intezaar karta hai… neeche \`factorial(0)\` tak, base case, jo turant 1 lautata hai.
- Har intezaar karti call **call stack** par ek **frame** hai (apna \`n\` aur \`result\`). Print ki indentation stack ko badhte aur phir **khulte** dikhati hai: 1, 1, 2, 6, 24.
- Gehraai = n + 1 frames, isliye space O(n) aur time O(n).`),
  ex('Recursion on lists and strings', 'Lists aur strings par recursion', c`def total(nums):
    if not nums:                       # empty list: sum is 0
        return 0
    return nums[0] + total(nums[1:])   # first item + sum of the rest

def is_palindrome(s):
    if len(s) <= 1:
        return True
    return s[0] == s[-1] and is_palindrome(s[1:-1])

print(total([3, 1, 4, 1, 5]))
print(is_palindrome("racecar"), is_palindrome("rocket"))`,
    `- \`total\`: "the sum of a list is its first item plus the sum of the rest" is a complete, correct definition. The base case stops at the empty list.
- \`is_palindrome\`: compare the two ends, then check the middle part. \`and\` stops early as soon as the ends differ.
- Note: slicing \`nums[1:]\` copies the list, so these are O(n²) overall. Passing an index instead (next lesson) makes them O(n).`,
    `- \`total\`: "list ka jod uska pehla item plus baaki ka jod" poori, sahi definition hai. Base case khaali list par rukta hai.
- \`is_palindrome\`: dono sire milao, phir beech ka hissa check karo. Sire alag hote hi \`and\` jaldi ruk jaata hai.
- Dhyaan: slicing \`nums[1:]\` list copy karta hai, isliye ye kul O(n²) hain. Slice ki jagah index dena (agla lesson) inhe O(n) banata hai.`),
  ex('An English ruler: multiple recursion', 'English ruler: multiple recursion', c`def draw_interval(length):
    if length > 0:
        draw_interval(length - 1)      # the smaller ticks before
        print("-" * length)            # the middle tick
        draw_interval(length - 1)      # the smaller ticks after

def draw_ruler(inches, major):
    for inch in range(inches):
        print("-" * major, inch)
        draw_interval(major - 1)
    print("-" * major, inches)

draw_ruler(2, 3)`,
    `- Between two major ticks, the pattern is: a smaller ruler, a middle tick, the same smaller ruler again. That self-similar shape is exactly what two recursive calls produce.
- An interval of length L prints 2^L − 1 ticks, so the work doubles each time L grows by one.`,
    `- Do bade ticks ke beech pattern hai: chhota ruler, beech ka tick, phir wahi chhota ruler. Ye khud-jaisa aakaar bilkul wahi hai jo do recursive calls banati hain.
- L lambai ka interval 2^L − 1 ticks print karta hai, isliye L ek badhne par kaam dugna hota hai.`),

  h('Designing a recursive function', 'Recursive function design karna'),
  p(`1. **Trust the recursion** ("leap of faith"): assume the call on the smaller input already works, and only think about how to use its answer.
2. **Find the base case(s)**: the smallest inputs, and make sure every recursive call moves towards them (n − 1, a shorter list, half the range).
3. **Combine**: add, multiply, compare, concatenate the sub-answers.

Recursion vs loops: anything recursive can be written with a loop and an explicit stack, and vice versa. Use recursion when the data is recursive (trees, nested lists) or the problem splits naturally; use a loop when one simple pass is enough (Python has no tail-call optimisation and a default limit of about 1000 nested calls).`,
    `1. **Recursion par bharosa karo** ("leap of faith"): maano ki chhote input par call pehle se kaam karti hai, aur sirf ye socho ki uska jawab kaise use karein.
2. **Base case(s) dhoondho**: sabse chhote inputs, aur pakka karo ki har recursive call unki taraf badhe (n − 1, chhoti list, aadhi range).
3. **Jodo**: sub-answers ko jodo, guna karo, compare karo, milao.

Recursion vs loops: har recursive cheez loop aur ek explicit stack se likhi ja sakti hai, aur ulta bhi. Data recursive ho (trees, nested lists) ya problem natural roop se bat-ta ho to recursion use karo; ek saada pass kaafi ho to loop (Python mein tail-call optimisation nahi aur lagbhag 1000 nested calls ki default limit hai).`),
  warn(`A missing or unreachable base case recurses forever and ends with \`RecursionError: maximum recursion depth exceeded\`. Check: does every path reach a base case? Does each call really make the input smaller?`,
    `Gayab ya na pahunchne wala base case hamesha recurse karta hai aur \`RecursionError: maximum recursion depth exceeded\` par khatam hota hai. Check karo: kya har raasta base case tak pahunchta hai? Kya har call sach mein input chhota karti hai?`),
  show('What infinite recursion looks like', 'Anant recursion kaisa dikhta hai', c`def countdown(n):
    print(n)
    countdown(n - 1)        # no base case!

countdown(3)
# 3, 2, 1, 0, -1, -2, ... RecursionError: maximum recursion depth exceeded`),

  quiz(
    mcq('Every recursive function needs…', 'Har recursive function ko chahiye…', [['a base case and a step towards it', 'base case aur uski taraf ek kadam'], ['a loop', 'loop'], ['a global variable', 'global variable']], 0, 'Otherwise it never stops.', 'Warna kabhi nahi rukta.'),
    mcq('What is the space used by factorial(n) written recursively?', 'Recursive factorial(n) kitni space leta hai?', ['O(1)', 'O(log n)', 'O(n)', 'O(n²)'], 2, 'n frames wait on the stack.', 'n frames stack par intezaar karte hain.'),
    mcq('The error when recursion goes too deep in Python?', 'Python mein recursion bahut gehra jaane par error?', ['RecursionError', 'StackError', 'OverflowError', 'MemoryError'], 0, 'Default limit about 1000 frames.', 'Default limit lagbhag 1000 frames.'),
    mcq('How many lines does draw_interval(3) print?', 'draw_interval(3) kitni lines print karta hai?', ['7', '3', '6', '8'], 0, '2³ − 1 = 7.', '2³ − 1 = 7.'),
    out('def f(n):\n    return 0 if n == 0 else n + f(n - 1)\nprint(f(5))', 15, '5 + 4 + 3 + 2 + 1 + 0.', '5 + 4 + 3 + 2 + 1 + 0.'),
    out('def g(s):\n    return "" if not s else g(s[1:]) + s[0]\nprint(g("abc"))', 'cba', 'It reverses the string.', 'Ye string ulti karta hai.'),
    out('def h(n):\n    if n < 10:\n        return 1\n    return 1 + h(n // 10)\nprint(h(90210))', 5, 'It counts digits.', 'Ye digits ginta hai.'),
    out('def p(x, n):\n    if n == 0:\n        return 1\n    half = p(x, n // 2)\n    return half * half * (x if n % 2 else 1)\nprint(p(3, 5))', 243, '3⁵ with only log n calls.', 'Sirf log n calls se 3⁵.'),
    out('def count(n):\n    if n <= 0:\n        return 0\n    return 1 + count(n - 2)\nprint(count(7))', 4, '7, 5, 3, 1 then 0 stops.', '7, 5, 3, 1 phir 0 par ruka.'),
  ),

  h('Practice: write each function recursively (no loops)', 'Practice: har function recursively likho (loops nahi)'),
  fn({ en: 'Return n! recursively (0! = 1).', hi: 'n! recursively return karo (0! = 1).', sig: 'factorial(n)', one: true, forbid: ['for', 'while', 'math'],
    sol: c`def factorial(n):
    return 1 if n == 0 else n * factorial(n - 1)`, ref: c`import math

def factorial(n):
    return math.factorial(n)`, gen: 'R.randint(0, 30)', ex: ['factorial(5) == 120', 'factorial(0) == 1'] }),
  fn({ en: 'Return the sum 1 + 2 + … + n recursively.', hi: '1 + 2 + … + n ka jod recursively.', sig: 'sum_to(n)', one: true, forbid: ['for', 'while'],
    sol: c`def sum_to(n):
    return 0 if n == 0 else n + sum_to(n - 1)`, ref: c`def sum_to(n):
    return n * (n + 1) // 2`, gen: 'R.randint(0, 200)', ex: ['sum_to(4) == 10'] }),
  fn({ en: 'Return the sum of a list recursively (use an index parameter or slicing).', hi: 'List ka jod recursively (index parameter ya slicing use karo).', sig: 'list_sum(nums)', one: true, forbid: ['for', 'while', 'sum'],
    sol: c`def list_sum(nums):
    return 0 if not nums else nums[0] + list_sum(nums[1:])`, ref: c`def list_sum(nums):
    return sum(nums)`, gen: 'rand_list(R, nmax=15)', ex: ['list_sum([1, 2, 3]) == 6', 'list_sum([]) == 0'] }),
  fn({ en: 'Return the largest value of a non-empty list recursively (no `max`).', hi: 'Khaali-nahi list ki sabse badi value recursively (`max` nahi).', sig: 'list_max(nums)', one: true, forbid: ['for', 'while', 'max', 'sorted'],
    sol: c`def list_max(nums):
    if len(nums) == 1:
        return nums[0]
    rest = list_max(nums[1:])
    return nums[0] if nums[0] > rest else rest`, ref: c`def list_max(nums):
    return max(nums)`, gen: 'rand_list(R, R.randint(1, 12))', ex: ['list_max([3, 9, 2]) == 9'] }),
  fn({ en: 'Return how many times `x` appears in `nums`, recursively.', hi: '`x` `nums` mein kitni baar hai, recursively.', sig: 'count_x(nums, x)', forbid: ['for', 'while', '.count('],
    sol: c`def count_x(nums, x):
    if not nums:
        return 0
    return (nums[0] == x) + count_x(nums[1:], x)`, ref: c`def count_x(nums, x):
    return nums.count(x)`, gen: '(rand_list(R, lo=0, hi=3, nmax=12), R.randint(0, 3))', ex: ['count_x([1, 2, 1, 1], 1) == 3'] }),
  fn({ en: 'Return the reverse of a string recursively.', hi: 'String ka ulta recursively return karo.', sig: 'reverse_str(s)', one: true, forbid: ['for', 'while', '[::-1]', 'reversed'],
    sol: c`def reverse_str(s):
    return "" if not s else reverse_str(s[1:]) + s[0]`, ref: c`def reverse_str(s):
    return s[::-1]`, gen: 'rand_str(R, nmax=15)', ex: ['reverse_str("hello") == "olleh"'] }),
  fn({ en: 'Return `True` if `s` is a palindrome, recursively (compare the ends, then the middle).', hi: 'Agar `s` palindrome hai to `True`, recursively (sire milao, phir beech).', sig: 'is_palindrome(s)', one: true, forbid: ['for', 'while', '[::-1]', 'reversed'],
    sol: c`def is_palindrome(s):
    if len(s) <= 1:
        return True
    return s[0] == s[-1] and is_palindrome(s[1:-1])`, ref: c`def is_palindrome(s):
    return s == s[::-1]`, gen: '(lambda s: s + s[::-1][R.randint(0, 1):] if R.random() < 0.5 else s)(rand_str(R, chars="ab", nmax=5))', ex: ['is_palindrome("level") is True', 'is_palindrome("ab") is False'] }),
  fn({ en: 'Return x to the power n (n ≥ 0) recursively in **O(log n)** calls: xⁿ = (x^(n//2))², times x if n is odd.', hi: 'x ki power n (n ≥ 0) recursively **O(log n)** calls mein: xⁿ = (x^(n//2))², n odd ho to x se guna.', sig: 'power(x, n)', forbid: ['for', 'while', '**', 'pow'],
    sol: c`def power(x, n):
    if n == 0:
        return 1
    half = power(x, n // 2)
    return half * half * (x if n % 2 else 1)`, ref: c`def power(x, n):
    return x ** n`, gen: '(R.randint(-4, 4), R.randint(0, 60))', ex: ['power(2, 10) == 1024', 'power(7, 0) == 1'] }),
  fn({ en: 'Return the number of decimal digits of n ≥ 0 recursively.', hi: 'n ≥ 0 ke decimal digits ki ginti recursively.', sig: 'num_digits(n)', one: true, forbid: ['for', 'while', 'str', 'len'],
    sol: c`def num_digits(n):
    return 1 if n < 10 else 1 + num_digits(n // 10)`, ref: c`def num_digits(n):
    return len(str(n))`, gen: 'R.randint(0, 10**R.randint(1, 18))', ex: ['num_digits(0) == 1', 'num_digits(4096) == 4'] }),
  fn({ en: 'Return the sum of the digits of n ≥ 0 recursively.', hi: 'n ≥ 0 ke digits ka jod recursively.', sig: 'sum_digits(n)', one: true, forbid: ['for', 'while', 'str'],
    sol: c`def sum_digits(n):
    return n if n < 10 else n % 10 + sum_digits(n // 10)`, ref: c`def sum_digits(n):
    return sum(map(int, str(n)))`, gen: 'R.randint(0, 10**15)', ex: ['sum_digits(1234) == 10'] }),
  fn({ en: 'Return the binary representation of n ≥ 0 as a string, recursively (`bin(n)[2:]` without using `bin`).', hi: 'n ≥ 0 ka binary roop string mein recursively (`bin` use kiye bina `bin(n)[2:]`).', sig: 'to_binary(n)', one: true, forbid: ['for', 'while', 'bin', 'format'],
    sol: c`def to_binary(n):
    if n < 2:
        return str(n)
    return to_binary(n // 2) + str(n % 2)`, ref: c`def to_binary(n):
    return bin(n)[2:]`, gen: 'R.randint(0, 10**6)', ex: ['to_binary(10) == "1010"', 'to_binary(0) == "0"'] }),
  fn({ en: 'Return gcd(a, b) recursively: gcd(a, 0) = a, otherwise gcd(b, a % b).', hi: 'gcd(a, b) recursively: gcd(a, 0) = a, warna gcd(b, a % b).', sig: 'gcd(a, b)', forbid: ['for', 'while', 'math'],
    sol: c`def gcd(a, b):
    return a if b == 0 else gcd(b, a % b)`, ref: c`import math

def gcd(a, b):
    return math.gcd(a, b)`, gen: '(R.randint(0, 10**6), R.randint(0, 10**6))', ex: ['gcd(48, 18) == 6'] }),
  fn({ en: 'Return the product of a list recursively (the product of an empty list is 1).', hi: 'List ka guna recursively (khaali list ka guna 1).', sig: 'product(nums)', one: true, forbid: ['for', 'while', 'math', 'reduce'],
    sol: c`def product(nums):
    return 1 if not nums else nums[0] * product(nums[1:])`, ref: c`import math

def product(nums):
    return math.prod(nums)`, gen: 'rand_list(R, lo=-4, hi=4)', ex: ['product([2, 3, 4]) == 24'] }),
  fn({ en: 'Return the n-th Fibonacci number recursively with **memoisation** (a dict or `functools.lru_cache`), so n = 90 is instant. F(0) = 0, F(1) = 1.', hi: 'n-va Fibonacci number recursively **memoisation** ke saath (dict ya `functools.lru_cache`), taaki n = 90 turant ho. F(0) = 0, F(1) = 1.', sig: 'fib(n)', one: true,
    sol: c`from functools import lru_cache

@lru_cache(maxsize=None)
def fib(n):
    return n if n < 2 else fib(n - 1) + fib(n - 2)`, ref: c`def fib(n):
    a, b = 0, 1
    for _ in range(n):
        a, b = b, a + b
    return a`, cases: '[0, 1, 2, 10, 90]', gen: 'R.randint(0, 60)', ex: ['fib(10) == 55', 'fib(90) == 2880067194370816120'] }),
  fn({ en: 'Return `True` if the list is sorted in non-decreasing order, recursively.', hi: 'Agar list non-decreasing kram mein sorted hai to `True`, recursively.', sig: 'is_sorted(nums)', one: true, forbid: ['for', 'while', 'sorted', 'all'],
    sol: c`def is_sorted(nums):
    if len(nums) < 2:
        return True
    return nums[0] <= nums[1] and is_sorted(nums[1:])`, ref: c`def is_sorted(nums):
    return nums == sorted(nums)`, gen: 'sorted(rand_list(R)) if R.random() < 0.5 else rand_list(R, lo=0, hi=3)', ex: ['is_sorted([1, 2, 2, 5]) is True', 'is_sorted([2, 1]) is False'] }),
  fn({ en: 'Binary search, recursively: `sorted_nums` is sorted; return an index of `target` or `-1`. Pass `lo` and `hi` bounds instead of slicing so it stays O(log n).', hi: 'Binary search recursively: `sorted_nums` sorted hai; `target` ka koi index ya `-1`. Slicing ki jagah `lo` aur `hi` bounds do taaki O(log n) rahe.', sig: 'bsearch(sorted_nums, target)', forbid: ['for', 'while', 'index', 'bisect'],
    sol: c`def bsearch(sorted_nums, target, lo=0, hi=None):
    if hi is None:
        hi = len(sorted_nums) - 1
    if lo > hi:
        return -1
    mid = (lo + hi) // 2
    if sorted_nums[mid] == target:
        return mid
    if sorted_nums[mid] < target:
        return bsearch(sorted_nums, target, mid + 1, hi)
    return bsearch(sorted_nums, target, lo, mid - 1)`, mode: 'lambda g, w, a: (g == -1 and a[1] not in a[0]) or (0 <= g < len(a[0]) and a[0][g] == a[1])', gen: '(sorted(rand_list(R, lo=-10, hi=10)), R.randint(-11, 11))', ex: ['bsearch([1, 3, 5, 7], 5) == 2', 'bsearch([1, 3], 4) == -1'] }),
  fn({ en: 'Flatten a nested list of integers (lists inside lists, any depth) into one flat list, recursively.', hi: 'Integers ki nested list (lists ke andar lists, kisi bhi gehraai tak) ko ek flat list mein recursively badlo.', sig: 'flatten(items)', one: true,
    sol: c`def flatten(items):
    out = []
    for x in items:
        if isinstance(x, list):
            out.extend(flatten(x))
        else:
            out.append(x)
    return out`, cases: '[[[1, [2, [3, [4]]], 5]], [[]], [[[[]]]]]', gen: '(lambda f: f(f, 3))(lambda f, d: [f(f, d - 1) if d and R.random() < 0.3 else R.randint(0, 9) for _ in range(R.randint(0, 4))])', ex: ['flatten([1, [2, [3, 4]], 5]) == [1, 2, 3, 4, 5]'] }),
  fn({ en: 'Return the sum of all integers in a nested list (any depth), recursively.', hi: 'Nested list (kisi bhi gehraai) ke saare integers ka jod recursively.', sig: 'nested_sum(items)', one: true,
    sol: c`def nested_sum(items):
    return sum(nested_sum(x) if isinstance(x, list) else x for x in items)`, gen: '(lambda f: f(f, 3))(lambda f, d: [f(f, d - 1) if d and R.random() < 0.3 else R.randint(-9, 9) for _ in range(R.randint(0, 4))])', ex: ['nested_sum([1, [2, [3]], [4]]) == 10'] }),
  fn({ en: 'Return the **depth** of a nested list: `[]` and `[1, 2]` have depth 1, `[1, [2]]` has depth 2, and so on.', hi: 'Nested list ki **gehraai**: `[]` aur `[1, 2]` ki depth 1, `[1, [2]]` ki 2, aur aage aise hi.', sig: 'depth(items)', one: true,
    sol: c`def depth(items):
    inner = [depth(x) for x in items if isinstance(x, list)]
    return 1 + (max(inner) if inner else 0)`, gen: '(lambda f: f(f, 4))(lambda f, d: [f(f, d - 1) if d and R.random() < 0.4 else 0 for _ in range(R.randint(0, 3))])', ex: ['depth([1, [2, [3]]]) == 3', 'depth([]) == 1'] }),
  fn({ en: 'A folder is a dict mapping names to either a file size (int) or another folder (dict). Return the total size of all files inside, recursively (like `du` on a disk).', hi: 'Folder ek dict hai jo naamon ko file size (int) ya doosre folder (dict) se jodta hai. Andar ki saari files ka kul size recursively (disk par `du` jaisa).', sig: 'disk_usage(folder)', one: true,
    sol: c`def disk_usage(folder):
    total = 0
    for item in folder.values():
        total += disk_usage(item) if isinstance(item, dict) else item
    return total`, gen: '(lambda f: f(f, 3))(lambda f, d: {rand_str(R, 3, "abcxyz"): (f(f, d - 1) if d and R.random() < 0.3 else R.randint(1, 100)) for _ in range(R.randint(0, 4))})', ex: ['disk_usage({"a.txt": 10, "photos": {"x.jpg": 200, "old": {"y.jpg": 5}}}) == 215'] }),
  fn({ en: 'Same folder format: return the number of **files** (not folders) anywhere inside.', hi: 'Wahi folder format: andar kahin bhi kitni **files** hain (folders nahi), return karo.', sig: 'count_files(folder)', one: true,
    sol: c`def count_files(folder):
    return sum(count_files(v) if isinstance(v, dict) else 1 for v in folder.values())`, gen: '(lambda f: f(f, 3))(lambda f, d: {rand_str(R, 3, "abcxyz"): (f(f, d - 1) if d and R.random() < 0.3 else R.randint(1, 100)) for _ in range(R.randint(0, 4))})', ex: ['count_files({"a": 1, "b": {"c": 2, "d": {}}}) == 2'] }),
  fn({ en: 'Return all binary strings of length `n` in increasing order, recursively (n = 2 → `["00", "01", "10", "11"]`).', hi: '`n` lambai ki saari binary strings badhte kram mein recursively (n = 2 → `["00", "01", "10", "11"]`).', sig: 'binary_strings(n)', one: true, forbid: ['itertools', 'product'],
    sol: c`def binary_strings(n):
    if n == 0:
        return [""]
    smaller = binary_strings(n - 1)
    return ["0" + s for s in smaller] + ["1" + s for s in smaller]`, gen: 'R.randint(0, 8)', ex: ['binary_strings(2) == ["00", "01", "10", "11"]', 'binary_strings(0) == [""]'] }),
  fn({ en: 'Return the number of ways to climb `n` stairs taking 1 or 2 steps at a time, recursively with memoisation (ways(n) = ways(n−1) + ways(n−2)).', hi: '`n` seedhiyaan ek baar mein 1 ya 2 kadam se chadhne ke tareeke, memoisation ke saath recursively (ways(n) = ways(n−1) + ways(n−2)).', sig: 'climb(n)', one: true,
    sol: c`def climb(n, memo={}):
    if n <= 1:
        return 1
    if n not in memo:
        memo[n] = climb(n - 1, memo) + climb(n - 2, memo)
    return memo[n]`, ref: c`def climb(n):
    a, b = 1, 1
    for _ in range(n):
        a, b = b, a + b
    return a`, gen: 'R.randint(0, 80)', ex: ['climb(78) == 14472334024676221', 'climb(79) == 23416728348467685'] }),
  fn({ en: 'Return C(n, k) (n choose k) recursively with Pascal\'s rule C(n, k) = C(n−1, k−1) + C(n−1, k), memoised. C(n, 0) = C(n, n) = 1.', hi: 'C(n, k) (n choose k) Pascal ke niyam C(n, k) = C(n−1, k−1) + C(n−1, k) se recursively, memoised. C(n, 0) = C(n, n) = 1.', sig: 'choose(n, k)', forbid: ['math', 'comb'],
    sol: c`from functools import lru_cache

@lru_cache(maxsize=None)
def choose(n, k):
    if k == 0 or k == n:
        return 1
    return choose(n - 1, k - 1) + choose(n - 1, k)`, ref: c`import math

def choose(n, k):
    return math.comb(n, k)`, gen: '(lambda n: (n, R.randint(0, n)))(R.randint(0, 40))', ex: ['choose(5, 2) == 10'] }),
  fn({ en: 'Replace every occurrence of `old` with `new` in a nested list (any depth) and return the new nested list (don\'t change the input).', hi: 'Nested list (kisi bhi gehraai) mein har `old` ko `new` se badal kar nayi nested list return karo (input mat badlo).', sig: 'replace_nested(items, old, new)',
    sol: c`def replace_nested(items, old, new):
    return [replace_nested(x, old, new) if isinstance(x, list) else (new if x == old else x) for x in items]`, gen: '((lambda f: f(f, 3))(lambda f, d: [f(f, d - 1) if d and R.random() < 0.3 else R.randint(0, 3) for _ in range(R.randint(0, 4))]), R.randint(0, 3), 9)', ex: ['replace_nested([1, [1, 2], 3], 1, 0) == [0, [0, 2], 3]'] }),
  fn({ en: 'Return the list of all subsets of the list `items` (each subset keeps the original order). Order of the subsets: for each subset of the rest, first without the first item, then with it — i.e. `subsets([1, 2]) == [[], [2], [1], [1, 2]]`.', hi: 'List `items` ke saare subsets ki list (har subset original kram rakhe). Subsets ka kram: baaki ke har subset ke liye, pehle pehle item ke bina, phir uske saath — yaani `subsets([1, 2]) == [[], [2], [1], [1, 2]]`.', sig: 'subsets(items)', one: true, forbid: ['itertools', 'combinations'],
    sol: c`def subsets(items):
    if not items:
        return [[]]
    rest = subsets(items[1:])
    return rest + [[items[0]] + s for s in rest]`, gen: 'R.sample(range(10), R.randint(0, 5))', ex: ['subsets([1, 2]) == [[], [2], [1], [1, 2]]'] }),
  fn({ en: 'Return the number of times you can **halve** n ≥ 1 (integer division) before reaching 1, recursively.', hi: 'n ≥ 1 ko 1 tak pahunchne se pehle kitni baar **aadha** (integer division) kar sakte ho, recursively.', sig: 'halvings(n)', one: true, forbid: ['for', 'while', 'bit_length', 'log'],
    sol: c`def halvings(n):
    return 0 if n == 1 else 1 + halvings(n // 2)`, ref: c`def halvings(n):
    return n.bit_length() - 1`, gen: 'R.randint(1, 10**12)', ex: ['halvings(8) == 3', 'halvings(1) == 0'] }),
  fn({ en: 'Element uniqueness, recursively: return `True` if all items of `nums` are different. (Check that the first item is not in the rest, then recurse.)', hi: 'Element uniqueness recursively: agar `nums` ke saare items alag hain to `True`. (Pehla item baaki mein nahi hai check karo, phir recurse.)', sig: 'all_unique(nums)', one: true, forbid: ['set', 'Counter'],
    sol: c`def all_unique(nums):
    if len(nums) < 2:
        return True
    return nums[0] not in nums[1:] and all_unique(nums[1:])`, ref: c`def all_unique(nums):
    return len(set(nums)) == len(nums)`, gen: 'rand_list(R, lo=0, hi=12, nmax=8)', ex: ['all_unique([1, 2, 3]) is True', 'all_unique([1, 2, 1]) is False'] }),
  fn({ en: 'Reverse a list **in place** recursively by swapping `nums[lo]` and `nums[hi]` and recursing on the inside (start with lo = 0, hi = len − 1). Return nothing.', hi: 'List ko **jagah par** recursively ulta karo: `nums[lo]` aur `nums[hi]` adla-badli karke andar par recurse (lo = 0, hi = len − 1 se shuru). Kuch return mat karo.', sig: 'reverse_inplace(nums)', one: true, mutate: 0, forbid: ['for', 'while', '[::-1]', 'reverse'],
    sol: c`def reverse_inplace(nums, lo=0, hi=None):
    if hi is None:
        hi = len(nums) - 1
    if lo < hi:
        nums[lo], nums[hi] = nums[hi], nums[lo]
        reverse_inplace(nums, lo + 1, hi - 1)`, gen: 'rand_list(R, nmax=15)', ex: ['reverse_inplace([1, 2, 3, 4]) == [4, 3, 2, 1]'] }),
  fn({ en: 'Return the list of the lines of an English ruler interval of length `L` (the recursive pattern from the example), each line being `"-" * k`.', hi: 'Lambai `L` wale English ruler interval ki lines ki list (example wala recursive pattern), har line `"-" * k`.', sig: 'ruler_interval(L)', one: true,
    sol: c`def ruler_interval(L):
    if L == 0:
        return []
    inner = ruler_interval(L - 1)
    return inner + ["-" * L] + inner`, gen: 'R.randint(0, 6)', ex: ['ruler_interval(2) == ["-", "--", "-"]', 'len(ruler_interval(4)) == 15'] }),
);
