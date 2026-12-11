// Python › Lists › 6. List problems: two pointers, sliding window, prefix sums. Original lesson written for CodeSeekho.
const c = String.raw;

export default {
  id: 'lists-practice',
  title: { en: 'List problems: two pointers, sliding window, prefix sums (LeetCode)', hi: 'List problems: two pointers, sliding window, prefix sums (LeetCode)' },
  blocks: [
    { en: `"Array" problems (a Python list is an array) are the single biggest group of interview questions. Most of them are solved with a few reusable **techniques**. Learn these and many problems that look new become familiar:

| Technique | Idea | Typical problems |
|---|---|---|
| **Two pointers** | one index at each end (or a slow and a fast index) moving towards each other | reverse in place, pair with a target sum in a sorted list, remove duplicates |
| **Sliding window** | keep a running sum/count over a window of k items; slide by adding the new item and removing the old one | max sum of k consecutive items, moving averages |
| **Prefix sums** | \`prefix[i]\` = sum of the first i items, so any range sum is one subtraction | range queries, pivot index, subarray sums |
| **Counting** | a list (or dict) of counts | frequency, majority, missing numbers |

Each technique turns a slow "try every pair" solution (n² steps) into one pass (n steps). For a list of 100,000 items that's the difference between 10 billion steps and 100,000.`,
      hi: `"Array" problems (Python list ek array hai) interview sawaalon ka sabse bada group hain. Zyadatar kuch dobara use hone wali **techniques** se hal hote hain. Inhe seekh lo to naye dikhne wale bahut problems jaane-pehchaane lagenge:

| Technique | Idea | Aam problems |
|---|---|---|
| **Two pointers** | har end par ek index (ya ek dheema aur ek tez index) ek doosre ki taraf chalte hain | jagah par ulta, sorted list mein target jod wali jodi, duplicates hatana |
| **Sliding window** | k items ki window par running sum/count rakho; naya item jod kar aur purana hata kar khiskao | k lagaatar items ka max jod, moving averages |
| **Prefix sums** | \`prefix[i]\` = pehle i items ka jod, isliye koi bhi range ka jod ek ghatana | range queries, pivot index, subarray sums |
| **Counting** | counts ki list (ya dict) | frequency, majority, missing numbers |

Har technique dheeme "har jodi try karo" solution (n² steps) ko ek pass (n steps) bana deti hai. 100,000 items ki list ke liye ye 10 arab steps aur 100,000 ka farak hai.` },

    { h: { en: 'Solved: two pointers on a sorted list (LeetCode 167)', hi: 'Hal kiya: sorted list par two pointers (LeetCode 167)' } },
    { title: { en: 'Pair with a target sum', hi: 'Target jod wali jodi' },
      code: c`numbers = [2, 7, 11, 15, 20]
target = 26
left, right = 0, len(numbers) - 1
while left < right:
    s = numbers[left] + numbers[right]
    if s == target:
        print("Found:", numbers[left], "+", numbers[right], "at", left, right)
        break
    elif s < target:
        left += 1
    else:
        right -= 1
else:
    print("No pair")` },
    { how: { en: `[LeetCode 167](https://leetcode.com/problems/two-sum-ii-input-array-is-sorted/). Because the list is **sorted**:
- if the sum is too small, the only way to grow it is to move \`left\` right (to a bigger number);
- if it's too big, move \`right\` left.
Trace: 2 + 20 = 22 < 26 → left = 1; 7 + 20 = 27 > 26 → right = 3; 7 + 15 = 22 < 26 → left = 2; 11 + 15 = 26 ✓ → Found at 2, 3. Each step discards one number, so it takes at most n steps.`,
      hi: `[LeetCode 167](https://leetcode.com/problems/two-sum-ii-input-array-is-sorted/). Kyunki list **sorted** hai:
- jod chhota ho to badhaane ka ek hi tareeka: \`left\` ko right khiskao (bade number par);
- bada ho to \`right\` ko left khiskao.
Trace: 2 + 20 = 22 < 26 → left = 1; 7 + 20 = 27 > 26 → right = 3; 7 + 15 = 22 < 26 → left = 2; 11 + 15 = 26 ✓ → 2, 3 par mila. Har step ek number hata deta hai, isliye zyada se zyada n steps.` } },

    { h: { en: 'Solved: sliding window (LeetCode 643)', hi: 'Hal kiya: sliding window (LeetCode 643)' } },
    { title: { en: 'Best average of k consecutive days', hi: 'k lagaatar dino ka sabse accha average' },
      code: c`sales = [1, 12, -5, -6, 50, 3]
k = 4
window = sum(sales[:k])
best = window
for i in range(k, len(sales)):
    window += sales[i] - sales[i - k]
    best = max(best, window)
print("Best average:", best / k)` },
    { how: { en: `[LeetCode 643](https://leetcode.com/problems/maximum-average-subarray-i/).
- **Line 3** sum of the first window [1, 12, -5, -6] = 2.
- **Lines 5–7** slide one step: add the new item, subtract the one that left. Windows: 2 → 2 + 50 − 1 = 51 → 51 + 3 − 12 = 42. Best 51.
- **Line 8** 51 / 4 = 12.75. Re-summing every window would cost k steps each; sliding costs 2.`,
      hi: `[LeetCode 643](https://leetcode.com/problems/maximum-average-subarray-i/).
- **Line 3** pehli window [1, 12, -5, -6] ka jod = 2.
- **Line 5–7** ek kadam khiskao: naya item jodo, jo gaya use ghatao. Windows: 2 → 2 + 50 − 1 = 51 → 51 + 3 − 12 = 42. Best 51.
- **Line 8** 51 / 4 = 12.75. Har window dobara jodne mein har baar k steps lagte; khiskaane mein 2.` } },

    { h: { en: 'Solved: prefix sums (LeetCode 724)', hi: 'Hal kiya: prefix sums (LeetCode 724)' } },
    { title: { en: 'Pivot index', hi: 'Pivot index' },
      code: c`nums = [1, 7, 3, 6, 5, 6]
total = sum(nums)
left_sum = 0
for i, x in enumerate(nums):
    if left_sum == total - left_sum - x:
        print("Pivot index:", i)
        break
    left_sum += x
else:
    print(-1)

prefix = [0]
for x in nums:
    prefix.append(prefix[-1] + x)
print("Prefix sums:", prefix)
print("Sum of nums[1:4] =", prefix[4] - prefix[1])` },
    { how: { en: `[LeetCode 724](https://leetcode.com/problems/find-pivot-index/): find the index where the sum on its left equals the sum on its right.
- Right sum = total − left sum − current item, so one running \`left_sum\` is enough. At i = 3: left = 1 + 7 + 3 = 11, right = 28 − 11 − 6 = 11 ✓ → 3.
- **Lines 12–16** a full prefix-sum list [0, 1, 8, 11, 17, 22, 28]: the sum of any slice nums[a:b] is prefix[b] − prefix[a], e.g. 7 + 3 + 6 = 16.`,
      hi: `[LeetCode 724](https://leetcode.com/problems/find-pivot-index/): wo index dhoondho jiske left ka jod right ke jod ke barabar ho.
- Right jod = total − left jod − current item, isliye ek running \`left_sum\` kaafi hai. i = 3 par: left = 1 + 7 + 3 = 11, right = 28 − 11 − 6 = 11 ✓ → 3.
- **Line 12–16** poori prefix-sum list [0, 1, 8, 11, 17, 22, 28]: kisi bhi slice nums[a:b] ka jod prefix[b] − prefix[a] hai, jaise 7 + 3 + 6 = 16.` } },
    { tip: { en: `Ask yourself first: "Is the list sorted (or can I sort it)?" → think two pointers or binary search. "Consecutive items / a fixed length?" → sliding window. "Many range sums?" → prefix sums. "How many times / which is missing?" → counting.`,
      hi: `Pehle khud se poochho: "Kya list sorted hai (ya sort kar sakta hoon)?" → two pointers ya binary search socho. "Lagaatar items / fixed lambai?" → sliding window. "Bahut saare range sums?" → prefix sums. "Kitni baar / kaunsa gayab?" → counting.` } },

    { h: { en: 'Practice: quick check', hi: 'Practice: jaldi check' } },
    { quiz: [
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'p = [0]\nfor x in [3, 1, 4, 1, 5]:\n    p.append(p[-1] + x)\nprint(p[4] - p[1])', answer: '6', out: true, why: { en: '1 + 4 + 1.', hi: '1 + 4 + 1.' } },
      { q: { en: 'With two pointers on a sorted list, the sum is too small. What do you do?', hi: 'Sorted list par two pointers mein jod chhota hai. Kya karoge?' }, options: [{ en: 'move left to the right', hi: 'left ko right khiskao' }, { en: 'move right to the left', hi: 'right ko left khiskao' }, { en: 'move both', hi: 'dono khiskao' }], answer: 0, why: { en: 'A bigger left number increases the sum.', hi: 'Bada left number jod badhata hai.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'a = [4, 2, 7, 1, 8]\nw = sum(a[:2])\nbest = w\nfor i in range(2, len(a)):\n    w += a[i] - a[i - 2]\n    best = max(best, w)\nprint(best)', answer: '9', out: true, why: { en: 'Windows of 2: 6, 9, 8, 9.', hi: '2 ki windows: 6, 9, 8, 9.' } },
      { q: { en: 'Comparing every pair is O(n²). How many steps does a single pass take?', hi: 'Har jodi compare O(n²) hai. Ek pass mein kitne steps?' }, options: ['O(1)', 'O(n)', 'O(n²)', 'O(log n)'], answer: 1, why: { en: 'Each item is visited once.', hi: 'Har item ek baar dekha jaata hai.' } },
    ] },

    { h: { en: 'Practice: LeetCode problems', hi: 'Practice: LeetCode problems' } },
    { exercise: { task: { en: '[LeetCode 167](https://leetcode.com/problems/two-sum-ii-input-array-is-sorted/): `numbers` is sorted. Print the **1-based** positions of the two numbers that add up to `target`, using two pointers.', hi: '[LeetCode 167](https://leetcode.com/problems/two-sum-ii-input-array-is-sorted/): `numbers` sorted hai. Two pointers se un do numbers ki **1 se shuru** positions print karo jinka jod `target` ho.' }, starter: 'numbers = [2, 7, 11, 15]\ntarget = 9\n',
      test: c`for nums, t in [([2, 7, 11, 15], 9), ([2, 3, 4], 6), ([-1, 0], -1), ([1, 2, 3, 4, 4, 9], 8)]:
    l, r = 0, len(nums) - 1
    while nums[l] + nums[r] != t:
        if nums[l] + nums[r] < t:
            l += 1
        else:
            r -= 1
    assert rerun(numbers=nums, target=t) == f"{l + 1} {r + 1}"`, solution: 'numbers = [2, 7, 11, 15]\ntarget = 9\nleft, right = 0, len(numbers) - 1\nwhile left < right:\n    s = numbers[left] + numbers[right]\n    if s == target:\n        print(left + 1, right + 1)\n        break\n    elif s < target:\n        left += 1\n    else:\n        right -= 1' } },
    { exercise: { task: { en: 'Reverse the list `s` **in place** with two pointers (swap the ends and move inwards; no slicing, no `reverse()`), then print it ([LeetCode 344](https://leetcode.com/problems/reverse-string/)).', hi: 'Two pointers se list `s` ko **jagah par** ulta karo (ends adla-badli karke andar khisko; slicing ya `reverse()` nahi), phir print karo ([LeetCode 344](https://leetcode.com/problems/reverse-string/)).' }, starter: 's = ["h", "e", "l", "l", "o"]\n',
      test: c`import linecache
src = "".join(linecache.getlines("main.py"))
assert "::-1" not in src and "reverse" not in src, "Swap with two pointers"
for v in [["h", "e", "l", "l", "o"], ["a"], [1, 2, 3, 4]]:
    assert rerun(s=v) == str(v[::-1])`, solution: 's = ["h", "e", "l", "l", "o"]\nleft, right = 0, len(s) - 1\nwhile left < right:\n    s[left], s[right] = s[right], s[left]\n    left += 1\n    right -= 1\nprint(s)' } },
    { exercise: { task: { en: '[LeetCode 26](https://leetcode.com/problems/remove-duplicates-from-sorted-array/): `nums` is sorted. Move the unique values to the front **in place** (slow/fast pointers). Print `k` (the number of unique values) and then `nums[:k]`.', hi: '[LeetCode 26](https://leetcode.com/problems/remove-duplicates-from-sorted-array/): `nums` sorted hai. Unique values ko **jagah par** aage le jao (slow/fast pointers). `k` (unique values ki ginti) aur phir `nums[:k]` print karo.' }, starter: 'nums = [0, 0, 1, 1, 1, 2, 2, 3, 3, 4]\n',
      test: c`for v in [[0, 0, 1, 1, 1, 2, 2, 3, 3, 4], [1, 1, 2], [5]]:
    u = sorted(set(v))
    assert rerun(nums=v) == f"{len(u)}\n{u}"`, solution: 'nums = [0, 0, 1, 1, 1, 2, 2, 3, 3, 4]\nk = 1\nfor fast in range(1, len(nums)):\n    if nums[fast] != nums[k - 1]:\n        nums[k] = nums[fast]\n        k += 1\nprint(k)\nprint(nums[:k])' } },
    { exercise: { task: { en: '[LeetCode 27](https://leetcode.com/problems/remove-element/): remove every `val` from `nums` in place by copying the other values to the front. Print `k` and `nums[:k]`.', hi: '[LeetCode 27](https://leetcode.com/problems/remove-element/): baaki values aage copy karke `nums` se har `val` jagah par hatao. `k` aur `nums[:k]` print karo.' }, starter: 'nums = [0, 1, 2, 2, 3, 0, 4, 2]\nval = 2\n',
      test: c`for v, x in [([0, 1, 2, 2, 3, 0, 4, 2], 2), ([3, 2, 2, 3], 3), ([1], 1)]:
    keep = [y for y in v if y != x]
    assert rerun(nums=v, val=x) == f"{len(keep)}\n{keep}"`, solution: 'nums = [0, 1, 2, 2, 3, 0, 4, 2]\nval = 2\nk = 0\nfor x in nums:\n    if x != val:\n        nums[k] = x\n        k += 1\nprint(k)\nprint(nums[:k])' } },
    { exercise: { task: { en: '[LeetCode 88](https://leetcode.com/problems/merge-sorted-array/) idea: merge the two sorted lists `a` and `b` into one sorted list with two pointers (no `sort`). Print it.', hi: '[LeetCode 88](https://leetcode.com/problems/merge-sorted-array/) idea: two pointers se do sorted lists `a` aur `b` ko ek sorted list mein milao (`sort` nahi). Print karo.' }, starter: 'a = [1, 2, 3]\nb = [2, 5, 6]\n',
      test: c`import linecache
assert "sort" not in "".join(linecache.getlines("main.py")), "Merge with two pointers"
for a, b in [([1, 2, 3], [2, 5, 6]), ([], [1]), ([4, 5], [1, 2, 3]), ([1], [])]:
    assert rerun(a=a, b=b) == str(sorted(a + b))`, solution: 'a = [1, 2, 3]\nb = [2, 5, 6]\ni = j = 0\nmerged = []\nwhile i < len(a) and j < len(b):\n    if a[i] <= b[j]:\n        merged.append(a[i])\n        i += 1\n    else:\n        merged.append(b[j])\n        j += 1\nmerged.extend(a[i:])\nmerged.extend(b[j:])\nprint(merged)' } },
    { exercise: { task: { en: '[LeetCode 905](https://leetcode.com/problems/sort-array-by-parity/) Sort Array By Parity: print a list with all even numbers of `nums` first, then all odd numbers, each group in its original order.', hi: '[LeetCode 905](https://leetcode.com/problems/sort-array-by-parity/) Sort Array By Parity: aisi list print karo jisme `nums` ke saare even numbers pehle, phir saare odd, har group apne original kram mein.' }, starter: 'nums = [3, 1, 2, 4]\n',
      test: c`for v in [[3, 1, 2, 4], [0], [1, 3, 5, 2]]:
    assert rerun(nums=v) == str([x for x in v if x % 2 == 0] + [x for x in v if x % 2])`, solution: 'nums = [3, 1, 2, 4]\nprint([x for x in nums if x % 2 == 0] + [x for x in nums if x % 2 == 1])' } },
    { exercise: { task: { en: '[LeetCode 189](https://leetcode.com/problems/rotate-array/) Rotate Array: rotate `nums` to the **right** by `k` steps (k may be larger than the length) and print it.', hi: '[LeetCode 189](https://leetcode.com/problems/rotate-array/) Rotate Array: `nums` ko `k` steps **right** rotate karo (k length se bada ho sakta hai) aur print karo.' }, starter: 'nums = [1, 2, 3, 4, 5, 6, 7]\nk = 3\n',
      test: c`for v, k in [([1, 2, 3, 4, 5, 6, 7], 3), ([-1, -100, 3, 99], 2), ([1, 2], 5), ([9], 0)]:
    kk = k % len(v)
    assert rerun(nums=v, k=k) == str(v[-kk:] + v[:-kk] if kk else v)`, solution: 'nums = [1, 2, 3, 4, 5, 6, 7]\nk = 3\nk = k % len(nums)\nnums[:] = nums[-k:] + nums[:-k] if k else nums\nprint(nums)' } },
    { exercise: { task: { en: '[LeetCode 643](https://leetcode.com/problems/maximum-average-subarray-i/): print the largest average of `k` consecutive items of `nums`, using a sliding window.', hi: '[LeetCode 643](https://leetcode.com/problems/maximum-average-subarray-i/): sliding window se `nums` ke `k` lagaatar items ka sabse bada average print karo.' }, starter: 'nums = [1, 12, -5, -6, 50, 3]\nk = 4\n',
      test: c`for v, k in [([1, 12, -5, -6, 50, 3], 4), ([5], 1), ([0, 4, 0, 3, 2], 1), ([3, 3, 4, 3, 0], 3)]:
    assert rerun(nums=v, k=k) == str(max(sum(v[i:i + k]) for i in range(len(v) - k + 1)) / k)`, solution: 'nums = [1, 12, -5, -6, 50, 3]\nk = 4\nwindow = sum(nums[:k])\nbest = window\nfor i in range(k, len(nums)):\n    window += nums[i] - nums[i - k]\n    best = max(best, window)\nprint(best / k)' } },
    { exercise: { task: { en: 'Print the moving average of `prices` over windows of `k` days, each rounded to 2 decimals, as a list (used for stock charts).', hi: '`prices` ka `k` din ki windows par moving average, har ek 2 decimal tak round, list ki tarah print karo (stock charts mein use).' }, starter: 'prices = [10, 12, 11, 15, 14, 18]\nk = 3\n',
      test: c`for v, k in [([10, 12, 11, 15, 14, 18], 3), ([1, 2, 3], 1), ([5, 5], 2)]:
    assert rerun(prices=v, k=k) == str([round(sum(v[i:i + k]) / k, 2) for i in range(len(v) - k + 1)])`, solution: 'prices = [10, 12, 11, 15, 14, 18]\nk = 3\nwindow = sum(prices[:k])\naverages = [round(window / k, 2)]\nfor i in range(k, len(prices)):\n    window += prices[i] - prices[i - k]\n    averages.append(round(window / k, 2))\nprint(averages)' } },
    { exercise: { task: { en: '[LeetCode 724](https://leetcode.com/problems/find-pivot-index/) Find Pivot Index: print the first index where the sum to its left equals the sum to its right, or `-1`.', hi: '[LeetCode 724](https://leetcode.com/problems/find-pivot-index/) Find Pivot Index: pehla index print karo jahan left ka jod right ke jod ke barabar ho, warna `-1`.' }, starter: 'nums = [1, 7, 3, 6, 5, 6]\n',
      test: c`for v in [[1, 7, 3, 6, 5, 6], [1, 2, 3], [2, 1, -1], [0]]:
    ans = next((i for i in range(len(v)) if sum(v[:i]) == sum(v[i + 1:])), -1)
    assert rerun(nums=v) == str(ans)`, solution: 'nums = [1, 7, 3, 6, 5, 6]\ntotal = sum(nums)\nleft = 0\nfor i, x in enumerate(nums):\n    if left == total - left - x:\n        print(i)\n        break\n    left += x\nelse:\n    print(-1)' } },
    { exercise: { task: { en: 'Build the prefix-sum list of `nums` (starting with 0) and use it to print the sum of `nums[a:b]` for each `(a, b)` in `queries`, one per line.', hi: '`nums` ki prefix-sum list (0 se shuru) banao aur `queries` ke har `(a, b)` ke liye `nums[a:b]` ka jod, har line mein ek, print karo.' }, starter: 'nums = [3, 1, 4, 1, 5, 9, 2]\nqueries = [(0, 3), (2, 6), (5, 7)]\n',
      test: c`for v, qs in [([3, 1, 4, 1, 5, 9, 2], [(0, 3), (2, 6), (5, 7)]), ([1, 2], [(0, 0), (0, 2)])]:
    assert rerun(nums=v, queries=qs) == "\n".join(str(sum(v[a:b])) for a, b in qs)`, solution: 'nums = [3, 1, 4, 1, 5, 9, 2]\nqueries = [(0, 3), (2, 6), (5, 7)]\nprefix = [0]\nfor x in nums:\n    prefix.append(prefix[-1] + x)\nfor a, b in queries:\n    print(prefix[b] - prefix[a])' } },
    { exercise: { task: { en: '[LeetCode 238](https://leetcode.com/problems/product-of-array-except-self/): print a list where item i is the product of all numbers except `nums[i]`, **without division** (multiply a left-products list by a right-products list).', hi: '[LeetCode 238](https://leetcode.com/problems/product-of-array-except-self/): aisi list print karo jisme item i `nums[i]` ke alawa saare numbers ka guna ho, **bina bhaag ke** (left-products list ko right-products list se guna karo).' }, starter: 'nums = [1, 2, 3, 4]\n',
      test: c`import math, linecache
assert "/" not in "".join(linecache.getlines("main.py")), "Don't use division"
for v in [[1, 2, 3, 4], [-1, 1, 0, -3, 3], [2, 5]]:
    assert rerun(nums=v) == str([math.prod(v[:i] + v[i + 1:]) for i in range(len(v))])`, solution: 'nums = [1, 2, 3, 4]\nn = len(nums)\nleft = [1] * n\nfor i in range(1, n):\n    left[i] = left[i - 1] * nums[i - 1]\nright = [1] * n\nfor i in range(n - 2, -1, -1):\n    right[i] = right[i + 1] * nums[i + 1]\nprint([left[i] * right[i] for i in range(n)])' } },
    { exercise: { task: { en: '[LeetCode 169](https://leetcode.com/problems/majority-element/) Majority Element: one value appears more than n/2 times. Print it using the Boyer-Moore vote: keep a `candidate` and a `count`; same value +1, different −1, and pick a new candidate when the count is 0.', hi: '[LeetCode 169](https://leetcode.com/problems/majority-element/) Majority Element: ek value n/2 se zyada baar aati hai. Boyer-Moore vote se print karo: `candidate` aur `count` rakho; same value +1, alag −1, aur count 0 hone par naya candidate.' }, starter: 'nums = [2, 2, 1, 1, 1, 2, 2]\n',
      test: c`for v in [[2, 2, 1, 1, 1, 2, 2], [3, 2, 3], [7]]:
    assert rerun(nums=v) == str(max(set(v), key=v.count))`, solution: 'nums = [2, 2, 1, 1, 1, 2, 2]\ncandidate = None\ncount = 0\nfor x in nums:\n    if count == 0:\n        candidate = x\n    if x == candidate:\n        count += 1\n    else:\n        count -= 1\nprint(candidate)' } },
    { exercise: { task: { en: '[LeetCode 75](https://leetcode.com/problems/sort-colors/) Sort Colors: `nums` has only 0, 1 and 2. Count each with a list of 3 counters, then rebuild `nums` in order (no `sort`). Print it.', hi: '[LeetCode 75](https://leetcode.com/problems/sort-colors/) Sort Colors: `nums` mein sirf 0, 1 aur 2 hain. 3 counters ki list se har ek gino, phir `nums` kram se dobara banao (`sort` nahi). Print karo.' }, starter: 'nums = [2, 0, 2, 1, 1, 0]\n',
      test: c`import linecache
assert "sort" not in "".join(linecache.getlines("main.py")), "Count instead of sorting"
for v in [[2, 0, 2, 1, 1, 0], [2, 0, 1], [1]]:
    assert rerun(nums=v) == str(sorted(v))`, solution: 'nums = [2, 0, 2, 1, 1, 0]\ncounts = [0, 0, 0]\nfor x in nums:\n    counts[x] += 1\nnums = [0] * counts[0] + [1] * counts[1] + [2] * counts[2]\nprint(nums)' } },
    { exercise: { task: { en: '[LeetCode 448](https://leetcode.com/problems/find-all-numbers-disappeared-in-an-array/): `nums` has n numbers, each between 1 and n. Print the list of numbers from 1 to n that are missing. Use a list `seen` of n + 1 booleans.', hi: '[LeetCode 448](https://leetcode.com/problems/find-all-numbers-disappeared-in-an-array/): `nums` mein n numbers hain, har ek 1 se n ke beech. 1 se n tak ke gayab numbers ki list print karo. n + 1 booleans ki list `seen` use karo.' }, starter: 'nums = [4, 3, 2, 7, 8, 2, 3, 1]\n',
      test: c`for v in [[4, 3, 2, 7, 8, 2, 3, 1], [1, 1], [1, 2, 3]]:
    assert rerun(nums=v) == str([i for i in range(1, len(v) + 1) if i not in v])`, solution: 'nums = [4, 3, 2, 7, 8, 2, 3, 1]\nn = len(nums)\nseen = [False] * (n + 1)\nfor x in nums:\n    seen[x] = True\nprint([i for i in range(1, n + 1) if not seen[i]])' } },
    { exercise: { task: { en: '[LeetCode 66](https://leetcode.com/problems/plus-one/) Plus One: `digits` is a number written as a list of digits. Add 1 and print the new list (handle carries like 9 → 10).', hi: '[LeetCode 66](https://leetcode.com/problems/plus-one/) Plus One: `digits` digits ki list mein likha number hai. 1 jodo aur nayi list print karo (9 → 10 jaise carry sambhalo).' }, starter: 'digits = [1, 2, 9]\n',
      test: c`for v in [[1, 2, 9], [9, 9], [4, 3, 2, 1], [0]]:
    assert rerun(digits=v) == str([int(d) for d in str(int("".join(map(str, v))) + 1)])`, solution: 'digits = [1, 2, 9]\ni = len(digits) - 1\nwhile i >= 0 and digits[i] == 9:\n    digits[i] = 0\n    i -= 1\nif i < 0:\n    digits.insert(0, 1)\nelse:\n    digits[i] += 1\nprint(digits)' } },
    { exercise: { task: { en: "[LeetCode 118](https://leetcode.com/problems/pascals-triangle/): build the first `numRows` rows of Pascal's triangle as a list of lists and print it.", hi: "[LeetCode 118](https://leetcode.com/problems/pascals-triangle/): Pascal's triangle ki pehli `numRows` rows lists ki list ki tarah banao aur print karo." }, starter: 'numRows = 5\n',
      test: c`import math
for v in [5, 1, 3]:
    assert rerun(numRows=v) == str([[math.comb(i, k) for k in range(i + 1)] for i in range(v)])`, solution: 'numRows = 5\ntri = [[1]]\nfor i in range(1, numRows):\n    prev = tri[-1]\n    row = [1]\n    for j in range(1, i):\n        row.append(prev[j - 1] + prev[j])\n    row.append(1)\n    tri.append(row)\nprint(tri)' } },
    { exercise: { task: { en: '[LeetCode 1313](https://leetcode.com/problems/decompress-run-length-encoded-list/): `nums` is pairs `[freq, val, freq, val, ...]`. Print the list where each `val` appears `freq` times.', hi: '[LeetCode 1313](https://leetcode.com/problems/decompress-run-length-encoded-list/): `nums` jodiyaan `[freq, val, freq, val, ...]` hai. Aisi list print karo jisme har `val` `freq` baar aaye.' }, starter: 'nums = [1, 2, 3, 4]\n',
      test: c`for v in [[1, 2, 3, 4], [1, 1, 2, 3], [3, 7]]:
    out = []
    for i in range(0, len(v), 2):
        out += [v[i + 1]] * v[i]
    assert rerun(nums=v) == str(out)`, solution: 'nums = [1, 2, 3, 4]\nresult = []\nfor i in range(0, len(nums), 2):\n    result.extend([nums[i + 1]] * nums[i])\nprint(result)' } },
    { exercise: { task: { en: '[LeetCode 1389](https://leetcode.com/problems/create-target-array-in-the-given-order/): start with an empty list; for each i, insert `nums[i]` at position `index[i]`. Print the final list.', hi: '[LeetCode 1389](https://leetcode.com/problems/create-target-array-in-the-given-order/): khaali list se shuru; har i ke liye `nums[i]` ko position `index[i]` par insert karo. Aakhri list print karo.' }, starter: 'nums = [0, 1, 2, 3, 4]\nindex = [0, 1, 2, 2, 1]\n',
      test: c`for n, idx in [([0, 1, 2, 3, 4], [0, 1, 2, 2, 1]), ([1, 2, 3, 4, 0], [0, 1, 2, 3, 0]), ([1], [0])]:
    t = []
    for a, b in zip(n, idx):
        t.insert(b, a)
    assert rerun(nums=n, index=idx) == str(t)`, solution: 'nums = [0, 1, 2, 3, 4]\nindex = [0, 1, 2, 2, 1]\ntarget = []\nfor value, pos in zip(nums, index):\n    target.insert(pos, value)\nprint(target)' } },
  ],
};
