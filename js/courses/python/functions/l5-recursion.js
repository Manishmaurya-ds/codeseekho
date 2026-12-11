// Python › Functions › 5. Recursion in depth. Original lesson written for CodeSeekho.
const c = String.raw;

export default {
  id: 'recursion-in-depth',
  title: { en: 'Recursion: functions that call themselves', hi: 'Recursion: functions jo khud ko call karte hain' },
  blocks: [
    { en: `A **recursive** function solves a problem by calling **itself** on a **smaller** version of the same problem. Every recursive function needs two parts:

1. **Base case** — the smallest input, answered directly without recursion (otherwise it never stops).
2. **Recursive case** — break the problem into a smaller piece, call the function on it, and combine the result.

Example: \`factorial(5) = 5 × factorial(4)\`, and \`factorial(0) = 1\` is the base case.

**Where recursion shines:** anything naturally **nested** or **branching**: folders inside folders, JSON inside JSON, family trees and organisation charts, maths definitions (factorial, Fibonacci, GCD), divide-and-conquer algorithms (binary search, merge sort, quick sort), and **backtracking** (all subsets, all permutations, Sudoku, mazes). Interviewers love it, and the DSA course builds heavily on it.

Each call waits on the **call stack** until the smaller call returns. Python allows about 1000 nested calls by default (\`RecursionError\` beyond that), so for very deep problems a loop is better.`,
      hi: `**Recursive** function problem ko usi problem ke **chhote** roop par **khud ko** call karke hal karta hai. Har recursive function ke do hisse chahiye:

1. **Base case** — sabse chhota input, bina recursion seedha jawab (warna kabhi nahi rukega).
2. **Recursive case** — problem ka chhota tukda banao, us par function call karo, aur result milao.

Example: \`factorial(5) = 5 × factorial(4)\`, aur \`factorial(0) = 1\` base case hai.

**Recursion kahan chamakta hai:** jo bhi naturally **nested** ya **shaakhaon wala** ho: folders ke andar folders, JSON ke andar JSON, family trees aur organisation charts, maths ki paribhashaayein (factorial, Fibonacci, GCD), divide-and-conquer algorithms (binary search, merge sort, quick sort), aur **backtracking** (saare subsets, saare permutations, Sudoku, mazes). Interviewers ko ye pasand hai, aur DSA course ispar bahut tikta hai.

Har call **call stack** par intezaar karta hai jab tak chhota call return na kare. Python default mein lagbhag 1000 nested calls allow karta hai (uske aage \`RecursionError\`), isliye bahut gehre problems ke liye loop behtar hai.` },

    { h: { en: 'Base case and recursive case', hi: 'Base case aur recursive case' } },
    { title: { en: 'Factorial, traced', hi: 'Factorial, trace ke saath' },
      code: c`def factorial(n):
    if n == 0:
        return 1
    return n * factorial(n - 1)

print(factorial(5))

def countdown(n):
    if n == 0:
        print("Liftoff!")
        return
    print(n, end=" ")
    countdown(n - 1)

countdown(3)` },
    { how: { en: `- **Lines 2–3** base case: 0! = 1, no further calls.
- **Line 4** recursive case: n! = n × (n − 1)!. The calls stack up and then unwind:
\`\`\`
factorial(5) = 5 * factorial(4)
             = 5 * 4 * factorial(3)
             = 5 * 4 * 3 * factorial(2)
             = 5 * 4 * 3 * 2 * factorial(1)
             = 5 * 4 * 3 * 2 * 1 * factorial(0)
             = 5 * 4 * 3 * 2 * 1 * 1 = 120
\`\`\`
- **Lines 8–13** a recursive countdown: print n, then solve the smaller problem n − 1 → 3 2 1 Liftoff!`,
      hi: `- **Line 2–3** base case: 0! = 1, aage koi call nahi.
- **Line 4** recursive case: n! = n × (n − 1)!. Calls jamaa hote hain phir khulte hain:
\`\`\`
factorial(5) = 5 * factorial(4)
             = 5 * 4 * factorial(3)
             = 5 * 4 * 3 * factorial(2)
             = 5 * 4 * 3 * 2 * factorial(1)
             = 5 * 4 * 3 * 2 * 1 * factorial(0)
             = 5 * 4 * 3 * 2 * 1 * 1 = 120
\`\`\`
- **Line 8–13** recursive countdown: n print karo, phir chhota problem n − 1 hal karo → 3 2 1 Liftoff!` } },
    { run: false, title: { en: 'Error: no base case', hi: 'Error: base case nahi' },
      code: c`def forever(n):
    return forever(n - 1)
forever(5)    # RecursionError: maximum recursion depth exceeded` },

    { h: { en: 'Recursion on lists and strings', hi: 'Lists aur strings par recursion' } },
    { title: { en: '"First item + the rest"', hi: '"Pehla item + baaki"' },
      code: c`def total(nums):
    if not nums:
        return 0
    return nums[0] + total(nums[1:])

def reverse(s):
    if len(s) <= 1:
        return s
    return reverse(s[1:]) + s[0]

def flatten(items):
    result = []
    for x in items:
        if isinstance(x, list):
            result.extend(flatten(x))
        else:
            result.append(x)
    return result

print(total([3, 5, 2]), reverse("python"))
print(flatten([1, [2, [3, 4]], [5], [[6]]]))` },
    { how: { en: `- **Lines 1–4** an empty list sums to 0; otherwise first item + sum of the rest: 3 + (5 + (2 + 0)) = 10.
- **Lines 6–9** reverse of "python" = reverse("ython") + "p" → nohtyp.
- **Lines 11–18** a list nested to **any depth**: if an item is itself a list, flatten it recursively; this is hard with plain loops → [1, 2, 3, 4, 5, 6]. \`isinstance(x, list)\` checks the type.`,
      hi: `- **Line 1–4** khaali list ka jod 0; warna pehla item + baaki ka jod: 3 + (5 + (2 + 0)) = 10.
- **Line 6–9** "python" ka ulta = reverse("ython") + "p" → nohtyp.
- **Line 11–18** **kisi bhi gehraai** tak nested list: item khud list ho to use recursively flatten karo; saade loops se ye mushkil hai → [1, 2, 3, 4, 5, 6]. \`isinstance(x, list)\` type check karta hai.` } },

    { h: { en: 'Fibonacci and memoisation', hi: 'Fibonacci aur memoisation' } },
    { en: `The naive recursive Fibonacci \`fib(n) = fib(n−1) + fib(n−2)\` recomputes the same values again and again: fib(30) makes over a million calls. **Memoisation** stores each answer the first time it's computed; afterwards it's looked up. In Python, \`@functools.lru_cache\` (or \`@cache\`) adds memoisation to a function in one line. This "recursion + remembering" is exactly **dynamic programming**.`,
      hi: `Seedha recursive Fibonacci \`fib(n) = fib(n−1) + fib(n−2)\` same values baar-baar nikaalta hai: fib(30) das lakh se zyada calls karta hai. **Memoisation** har jawab pehli baar nikaalte hi rakh leta hai; baad mein seedha dekh leta hai. Python mein \`@functools.lru_cache\` (ya \`@cache\`) ek line mein function ko memoisation deta hai. Ye "recursion + yaad rakhna" hi **dynamic programming** hai.` },
    { title: { en: 'Slow vs memoised', hi: 'Dheema vs memoised' },
      code: c`from functools import lru_cache

calls = 0
def fib_slow(n):
    global calls
    calls += 1
    if n < 2:
        return n
    return fib_slow(n - 1) + fib_slow(n - 2)

print(fib_slow(20), "calls:", calls)

@lru_cache(maxsize=None)
def fib(n):
    if n < 2:
        return n
    return fib(n - 1) + fib(n - 2)

print(fib(100))

def fib_memo(n, memo={}):
    if n < 2:
        return n
    if n not in memo:
        memo[n] = fib_memo(n - 1) + fib_memo(n - 2)
    return memo[n]
print(fib_memo(50))` },
    { how: { en: `- **Lines 3–11** fib(20) = 6765 but takes 21,891 calls, because the same subproblems repeat.
- **Lines 13–19** the decorator \`@lru_cache\` remembers every result; fib(100) (a 21-digit number) is instant. (Decorators get their own lesson later.)
- **Lines 21–26** the same idea by hand with a dict (here the shared mutable default is used **on purpose** as a cache) → 12586269025.`,
      hi: `- **Line 3–11** fib(20) = 6765 par 21,891 calls lagte hain, kyunki same chhote problems dohraaye jaate hain.
- **Line 13–19** decorator \`@lru_cache\` har result yaad rakhta hai; fib(100) (21-digit number) turant. (Decorators ka lesson aage.)
- **Line 21–26** wahi idea haath se dict ke saath (yahan shared mutable default **jaan-boojh kar** cache ki tarah use hua) → 12586269025.` } },

    { h: { en: 'Divide and conquer, and backtracking', hi: 'Divide and conquer, aur backtracking' } },
    { title: { en: 'Fast power, binary search, all subsets', hi: 'Tez power, binary search, saare subsets' },
      code: c`def fast_pow(x, n):
    if n == 0:
        return 1
    half = fast_pow(x, n // 2)
    if n % 2 == 0:
        return half * half
    return half * half * x

def binary_search(nums, target, lo=0, hi=None):
    if hi is None:
        hi = len(nums) - 1
    if lo > hi:
        return -1
    mid = (lo + hi) // 2
    if nums[mid] == target:
        return mid
    if nums[mid] < target:
        return binary_search(nums, target, mid + 1, hi)
    return binary_search(nums, target, lo, mid - 1)

def subsets(items):
    if not items:
        return [[]]
    rest = subsets(items[1:])
    return rest + [[items[0]] + s for s in rest]

print(fast_pow(2, 30), fast_pow(3, 5))
print(binary_search([2, 5, 8, 12, 16, 23, 38], 23))
print(subsets(["a", "b", "c"]))` },
    { how: { en: `- **Lines 1–7** x^n = (x^(n/2))², so 2^30 takes about 5 steps instead of 30 ([LeetCode 50](https://leetcode.com/problems/powx-n/)) → 1073741824, 243.
- **Lines 9–19** **binary search**: look at the middle of a sorted list, then search only the half that can contain the target. Each call halves the range, so a million items need about 20 steps → index 5.
- **Lines 21–25** **subsets** ([LeetCode 78](https://leetcode.com/problems/subsets/)): every subset either leaves out the first item (the subsets of the rest) or includes it → 8 subsets for 3 items (2³).`,
      hi: `- **Line 1–7** x^n = (x^(n/2))², isliye 2^30 mein 30 ki jagah lagbhag 5 steps ([LeetCode 50](https://leetcode.com/problems/powx-n/)) → 1073741824, 243.
- **Line 9–19** **binary search**: sorted list ka beech dekho, phir sirf wo aadha dhoondho jisme target ho sakta hai. Har call range aadhi karta hai, isliye das lakh items ke liye lagbhag 20 steps → index 5.
- **Line 21–25** **subsets** ([LeetCode 78](https://leetcode.com/problems/subsets/)): har subset ya pehla item chhodta hai (baaki ke subsets) ya shaamil karta hai → 3 items ke 8 subsets (2³).` } },
    { tip: { en: `How to design a recursive function: (1) What's the smallest input and its answer? (2) If I magically had the answer for a slightly smaller input, how would I build the full answer? Trust that the recursive call works ("leap of faith"), and check that every path reaches the base case.`,
      hi: `Recursive function kaise design karein: (1) Sabse chhota input aur uska jawab kya hai? (2) Agar thode chhote input ka jawab jaadu se mil jaaye, to poora jawab kaise banaun? Bharosa karo ki recursive call chalega ("leap of faith"), aur check karo ki har raasta base case tak pahunche.` } },

    { h: { en: 'Practice: quick check', hi: 'Practice: jaldi check' } },
    { quiz: [
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'def f(n):\n    if n == 0:\n        return 0\n    return n + f(n - 1)\nprint(f(4))', answer: '10', out: true, why: { en: '4 + 3 + 2 + 1 + 0.', hi: '4 + 3 + 2 + 1 + 0.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'def r(s):\n    return s if len(s) <= 1 else r(s[1:]) + s[0]\nprint(r("abc"))', answer: 'cba', out: true, why: { en: 'Reverse of the rest + first char.', hi: 'Baaki ka ulta + pehla char.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'def p(n):\n    if n == 0:\n        return\n    print(n, end=" ")\n    p(n - 1)\n    print(n, end=" ")\np(2)', answer: '2 1 1 2', out: true, why: { en: 'Prints before and after the recursive call.', hi: 'Recursive call se pehle aur baad print.' } },
      { q: { en: 'What is missing that would cause RecursionError?', hi: 'Kya gayab ho to RecursionError aayega?' }, options: [{ en: 'the base case', hi: 'base case' }, { en: 'the return statement in the base case only', hi: 'sirf base case ka return' }, { en: 'a loop', hi: 'loop' }], answer: 0, why: { en: 'Without a base case, calls never stop.', hi: 'Base case ke bina calls kabhi nahi rukti.' } },
      { q: { en: 'How many subsets does a set of 4 items have?', hi: '4 items ke set ke kitne subsets?' }, options: ['4', '8', '16', '24'], answer: 2, why: { en: '2⁴ = 16.', hi: '2⁴ = 16.' } },
      { q: { en: 'About how many steps does binary search need for 1,000,000 sorted items?', hi: '1,000,000 sorted items ke liye binary search ko lagbhag kitne steps?' }, options: ['20', '1000', '500000', '1000000'], answer: 0, why: { en: 'log₂(1,000,000) ≈ 20.', hi: 'log₂(1,000,000) ≈ 20.' } },
    ] },

    { h: { en: 'Practice: write the recursive functions', hi: 'Practice: recursive functions likho' } },
    { exercise: { task: { en: 'Write a recursive `sum_to(n)` returning 1 + 2 + ... + n (0 for n = 0). No loops.', hi: 'Recursive `sum_to(n)` likho jo 1 + 2 + ... + n return kare (n = 0 par 0). Loops nahi.' }, starter: 'def sum_to(n):\n    pass\n',
      test: c`import linecache
src = "".join(linecache.getlines("main.py"))
assert "for " not in src and "while " not in src, "Use recursion, no loops"
for v in [0, 1, 5, 100]:
    assert sum_to(v) == v * (v + 1) // 2`, solution: 'def sum_to(n):\n    if n == 0:\n        return 0\n    return n + sum_to(n - 1)' } },
    { exercise: { task: { en: 'Write a recursive `factorial(n)`.', hi: 'Recursive `factorial(n)` likho.' }, starter: 'def factorial(n):\n    pass\n',
      test: c`import math, linecache
src = "".join(linecache.getlines("main.py"))
assert "for " not in src and "while " not in src, "Use recursion"
for v in [0, 1, 5, 12]:
    assert factorial(v) == math.factorial(v)`, solution: 'def factorial(n):\n    if n <= 1:\n        return 1\n    return n * factorial(n - 1)' } },
    { exercise: { task: { en: 'Write a recursive `power(x, n)` for n ≥ 0 using x^n = x × x^(n−1).', hi: 'n ≥ 0 ke liye x^n = x × x^(n−1) se recursive `power(x, n)` likho.' }, starter: 'def power(x, n):\n    pass\n',
      test: c`for x, n in [(2, 10), (5, 0), (3, 4), (-2, 3)]:
    assert power(x, n) == x ** n`, solution: 'def power(x, n):\n    if n == 0:\n        return 1\n    return x * power(x, n - 1)' } },
    { exercise: { task: { en: '[LeetCode 50](https://leetcode.com/problems/powx-n/) idea: write `fast_pow(x, n)` (n ≥ 0) that squares the result of `fast_pow(x, n // 2)`, so it takes about log₂ n steps.', hi: '[LeetCode 50](https://leetcode.com/problems/powx-n/) idea: `fast_pow(x, n)` (n ≥ 0) likho jo `fast_pow(x, n // 2)` ke result ka square kare, taaki lagbhag log₂ n steps lagein.' }, starter: 'def fast_pow(x, n):\n    pass\n',
      test: c`for x, n in [(2, 30), (3, 5), (7, 0), (2, 1000)]:
    assert fast_pow(x, n) == x ** n`, solution: 'def fast_pow(x, n):\n    if n == 0:\n        return 1\n    half = fast_pow(x, n // 2)\n    if n % 2 == 0:\n        return half * half\n    return half * half * x' } },
    { exercise: { task: { en: 'Write a recursive `digit_sum(n)` for n ≥ 0 using n % 10 and n // 10.', hi: 'n ≥ 0 ke liye n % 10 aur n // 10 se recursive `digit_sum(n)` likho.' }, starter: 'def digit_sum(n):\n    pass\n',
      test: c`for v in [0, 7, 98765, 1001]:
    assert digit_sum(v) == sum(int(d) for d in str(v))`, solution: 'def digit_sum(n):\n    if n < 10:\n        return n\n    return n % 10 + digit_sum(n // 10)' } },
    { exercise: { task: { en: 'Write a recursive `reverse(s)` that returns the string reversed (no slicing with `[::-1]`).', hi: 'Recursive `reverse(s)` likho jo string ulti return kare (`[::-1]` slicing nahi).' }, starter: 'def reverse(s):\n    pass\n',
      test: c`import linecache
assert "::-1" not in "".join(linecache.getlines("main.py")), "Use recursion"
for v in ["python", "", "a", "ab cd"]:
    assert reverse(v) == v[::-1]`, solution: 'def reverse(s):\n    if len(s) <= 1:\n        return s\n    return reverse(s[1:]) + s[0]' } },
    { exercise: { task: { en: 'Write a recursive `is_palindrome(s)`: compare the first and last characters, then check the middle.', hi: 'Recursive `is_palindrome(s)` likho: pehla aur aakhri character compare karo, phir beech check karo.' }, starter: 'def is_palindrome(s):\n    pass\n',
      test: c`for v in ["racecar", "abba", "abc", "", "a", "ab"]:
    assert is_palindrome(v) == (v == v[::-1]), f"Check {v!r}"`, solution: 'def is_palindrome(s):\n    if len(s) <= 1:\n        return True\n    if s[0] != s[-1]:\n        return False\n    return is_palindrome(s[1:-1])' } },
    { exercise: { task: { en: 'Write a recursive `count_items(nested)` that counts all non-list items in a list nested to any depth.', hi: 'Recursive `count_items(nested)` likho jo kisi bhi gehraai tak nested list ke saare non-list items gine.' }, starter: 'def count_items(nested):\n    pass\n',
      test: c`assert count_items([1, [2, [3, 4]], [5], [[6]]]) == 6
assert count_items([]) == 0
assert count_items([[[]], [1]]) == 1`, solution: 'def count_items(nested):\n    total = 0\n    for x in nested:\n        if isinstance(x, list):\n            total += count_items(x)\n        else:\n            total += 1\n    return total' } },
    { exercise: { task: { en: 'Write a recursive `flatten(nested)` returning a flat list of all items, in order.', hi: 'Recursive `flatten(nested)` likho jo saare items ki flat list kram se return kare.' }, starter: 'def flatten(nested):\n    pass\n',
      test: c`assert flatten([1, [2, [3, 4]], [5], [[6]]]) == [1, 2, 3, 4, 5, 6]
assert flatten([]) == []
assert flatten([["a"], "b"]) == ["a", "b"]`, solution: 'def flatten(nested):\n    result = []\n    for x in nested:\n        if isinstance(x, list):\n            result.extend(flatten(x))\n        else:\n            result.append(x)\n    return result' } },
    { exercise: { task: { en: "Write a recursive `gcd(a, b)` using Euclid's rule: gcd(a, 0) = a, otherwise gcd(b, a % b).", hi: "Euclid ke niyam se recursive `gcd(a, b)` likho: gcd(a, 0) = a, warna gcd(b, a % b)." }, starter: 'def gcd(a, b):\n    pass\n',
      test: c`import math
for a, b in [(84, 36), (17, 5), (0, 9), (100, 75)]:
    assert gcd(a, b) == math.gcd(a, b)`, solution: 'def gcd(a, b):\n    if b == 0:\n        return a\n    return gcd(b, a % b)' } },
    { exercise: { task: { en: '[LeetCode 509](https://leetcode.com/problems/fibonacci-number/) with memoisation: write `fib(n)` using `@lru_cache` so that `fib(80)` returns instantly.', hi: 'Memoisation ke saath [LeetCode 509](https://leetcode.com/problems/fibonacci-number/): `@lru_cache` se `fib(n)` likho taaki `fib(80)` turant lautaaye.' }, starter: 'from functools import lru_cache\n\ndef fib(n):\n    pass\n',
      test: c`seq = [0, 1]
for _ in range(100):
    seq.append(seq[-1] + seq[-2])
for v in [0, 1, 10, 80]:
    assert fib(v) == seq[v]`, solution: 'from functools import lru_cache\n\n@lru_cache(maxsize=None)\ndef fib(n):\n    if n < 2:\n        return n\n    return fib(n - 1) + fib(n - 2)' } },
    { exercise: { task: { en: '[LeetCode 70](https://leetcode.com/problems/climbing-stairs/) Climbing Stairs with recursion + memo: `ways(n)` = ways(n−1) + ways(n−2), with ways(0) = ways(1) = 1.', hi: 'Recursion + memo se [LeetCode 70](https://leetcode.com/problems/climbing-stairs/) Climbing Stairs: `ways(n)` = ways(n−1) + ways(n−2), ways(0) = ways(1) = 1.' }, starter: 'from functools import lru_cache\n\ndef ways(n):\n    pass\n',
      test: c`for v, w in [(1, 1), (2, 2), (3, 3), (5, 8), (45, 1836311903)]:
    assert ways(v) == w`, solution: 'from functools import lru_cache\n\n@lru_cache(maxsize=None)\ndef ways(n):\n    if n <= 1:\n        return 1\n    return ways(n - 1) + ways(n - 2)' } },
    { exercise: { task: { en: 'Write a recursive `binary_search(nums, target, lo, hi)` on a sorted list that returns the index of target or -1. Call it with `lo=0, hi=len(nums)-1`.', hi: 'Sorted list par recursive `binary_search(nums, target, lo, hi)` likho jo target ka index ya -1 return kare. `lo=0, hi=len(nums)-1` ke saath call karo.' }, starter: 'def binary_search(nums, target, lo, hi):\n    pass\n',
      test: c`a = [2, 5, 8, 12, 16, 23, 38, 56, 72, 91]
for t in a + [1, 50, 100]:
    want = a.index(t) if t in a else -1
    assert binary_search(a, t, 0, len(a) - 1) == want, f"Search for {t}"`, solution: 'def binary_search(nums, target, lo, hi):\n    if lo > hi:\n        return -1\n    mid = (lo + hi) // 2\n    if nums[mid] == target:\n        return mid\n    if nums[mid] < target:\n        return binary_search(nums, target, mid + 1, hi)\n    return binary_search(nums, target, lo, mid - 1)' } },
    { exercise: { task: { en: '[LeetCode 78](https://leetcode.com/problems/subsets/) Subsets: write a recursive `subsets(items)` returning all subsets (any order). Each subset keeps the items\' original order.', hi: '[LeetCode 78](https://leetcode.com/problems/subsets/) Subsets: recursive `subsets(items)` likho jo saare subsets return kare (koi bhi kram). Har subset items ka original kram rakhe.' }, starter: 'def subsets(items):\n    pass\n',
      test: c`from itertools import combinations
for v in [[1, 2, 3], [], ["a"], [1, 2, 3, 4]]:
    got = sorted(map(tuple, subsets(v)))
    want = sorted(c for k in range(len(v) + 1) for c in combinations(v, k))
    assert got == want, f"Check subsets({v})"`, solution: 'def subsets(items):\n    if not items:\n        return [[]]\n    rest = subsets(items[1:])\n    return rest + [[items[0]] + s for s in rest]' } },
    { exercise: { task: { en: '[LeetCode 46](https://leetcode.com/problems/permutations/) Permutations: write a recursive `permutations(items)` returning every ordering of the (distinct) items.', hi: '[LeetCode 46](https://leetcode.com/problems/permutations/) Permutations: recursive `permutations(items)` likho jo (alag) items ka har kram return kare.' }, starter: 'def permutations(items):\n    pass\n',
      test: c`import itertools
for v in [[1, 2, 3], [1], ["a", "b"]]:
    assert sorted(map(tuple, permutations(v))) == sorted(itertools.permutations(v)), f"Check {v}"`, solution: 'def permutations(items):\n    if len(items) <= 1:\n        return [items[:]]\n    result = []\n    for i in range(len(items)):\n        rest = items[:i] + items[i + 1:]\n        for p in permutations(rest):\n            result.append([items[i]] + p)\n    return result' } },
    { exercise: { task: { en: 'Towers of Hanoi: write `hanoi(n, src, dst, via)` that **returns the list of moves** as `(from, to)` pairs to move n discs from src to dst. (Move n−1 to via, move 1 to dst, move n−1 from via to dst.)', hi: 'Towers of Hanoi: `hanoi(n, src, dst, via)` likho jo n discs ko src se dst le jaane ke moves `(from, to)` jodiyon ki **list return** kare. (n−1 ko via par, 1 ko dst par, n−1 ko via se dst par.)' }, starter: 'def hanoi(n, src, dst, via):\n    pass\n',
      test: c`def check(n):
    pegs = {"A": list(range(n, 0, -1)), "B": [], "C": []}
    moves = hanoi(n, "A", "C", "B")
    assert len(moves) == 2 ** n - 1, f"{n} discs need {2 ** n - 1} moves"
    for a, b in moves:
        disc = pegs[a].pop()
        assert not pegs[b] or pegs[b][-1] > disc, "A bigger disc was put on a smaller one"
        pegs[b].append(disc)
    assert pegs["C"] == list(range(n, 0, -1))
for n in [1, 2, 3, 5]:
    check(n)`, solution: 'def hanoi(n, src, dst, via):\n    if n == 0:\n        return []\n    return hanoi(n - 1, src, via, dst) + [(src, dst)] + hanoi(n - 1, via, dst, src)' } },
    { exercise: { task: { en: '[LeetCode 22](https://leetcode.com/problems/generate-parentheses/) Generate Parentheses (backtracking): return every valid string of `n` pairs of brackets. Add "(" while opens < n, add ")" while closes < opens.', hi: '[LeetCode 22](https://leetcode.com/problems/generate-parentheses/) Generate Parentheses (backtracking): `n` jodi brackets ki har valid string return karo. opens < n ho tab "(" jodo, closes < opens ho tab ")".' }, starter: 'def generate(n):\n    pass\n',
      test: c`assert sorted(generate(3)) == ["((()))", "(()())", "(())()", "()(())", "()()()"]
assert generate(1) == ["()"]
assert len(generate(4)) == 14`, solution: 'def generate(n):\n    result = []\n    def build(s, opens, closes):\n        if len(s) == 2 * n:\n            result.append(s)\n            return\n        if opens < n:\n            build(s + "(", opens + 1, closes)\n        if closes < opens:\n            build(s + ")", opens, closes + 1)\n    build("", 0, 0)\n    return result' } },
  ],
};
