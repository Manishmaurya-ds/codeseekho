// DSA › Arrays › 1. Array fundamentals and in-place patterns. Original lesson written for CodeSeekho.
import { c, p, h, tip, warn, ex, show, quiz, mcq, out, fn, lesson } from '../kit.js';

export default lesson('arrays-basics', 'Arrays: memory, costs and in-place patterns', 'Arrays: memory, costs aur in-place patterns',
  p(`An **array** stores items in one **contiguous** block of memory, one after another. Because every slot has the same size, the address of item i is simply \`start + i × size\`, so reading or writing **any** index takes O(1) time. That single property makes arrays the most important data structure: images (pixels), audio (samples), tensors in machine learning, database pages and CPU caches are all arrays underneath.

Python's \`list\` is a **dynamic array of references**: it stores pointers to objects in a contiguous block and grows automatically. What each operation costs:

| Operation | Cost | Why |
|---|---|---|
| \`a[i]\`, \`a[i] = x\`, \`len(a)\` | O(1) | direct address |
| \`a.append(x)\`, \`a.pop()\` | O(1) amortised | work at the end |
| \`a.insert(0, x)\`, \`a.pop(0)\` | O(n) | everything shifts |
| \`x in a\`, \`a.index(x)\`, \`a.count(x)\` | O(n) | scans the list |
| \`a[i:j]\` | O(j − i) | copies a slice |
| \`a.sort()\` | O(n log n) | Timsort |

The patterns in this lesson come up in nearly every array problem:
- **Single pass with running state** (max so far, sum so far).
- **Write pointer** for in-place filtering: read every item, copy the ones you keep to position \`w\`, then \`w += 1\`.
- **Two ends**: indices \`i\` from the left and \`j\` from the right moving towards each other (reverse, palindrome check).
- **Reverse tricks**: rotating an array right by k is reverse(all), reverse(first k), reverse(rest).`,
    `**Array** items ko memory ke ek **lagaatar** block mein ek ke baad ek rakhta hai. Kyunki har slot ka size same hai, item i ka address bas \`start + i × size\` hai, isliye **kisi bhi** index ko padhna ya likhna O(1) time leta hai. Isi ek gun se arrays sabse zaroori data structure hain: images (pixels), audio (samples), machine learning ke tensors, database pages aur CPU caches sab andar se arrays hain.

Python ki \`list\` **references ka dynamic array** hai: ye objects ke pointers ek lagaatar block mein rakhti hai aur apne aap badhti hai. Har operation ki keemat:

| Operation | Keemat | Kyun |
|---|---|---|
| \`a[i]\`, \`a[i] = x\`, \`len(a)\` | O(1) | seedha address |
| \`a.append(x)\`, \`a.pop()\` | O(1) amortised | aakhir mein kaam |
| \`a.insert(0, x)\`, \`a.pop(0)\` | O(n) | sab khisakta hai |
| \`x in a\`, \`a.index(x)\`, \`a.count(x)\` | O(n) | list scan karta hai |
| \`a[i:j]\` | O(j − i) | slice copy karta hai |
| \`a.sort()\` | O(n log n) | Timsort |

Is lesson ke patterns lagbhag har array problem mein aate hain:
- **Running state ke saath ek pass** (ab tak ka max, ab tak ka jod).
- In-place filtering ke liye **write pointer**: har item padho, jo rakhna hai use position \`w\` par copy karo, phir \`w += 1\`.
- **Do sire**: left se \`i\` aur right se \`j\` ek doosre ki taraf (ulta karna, palindrome check).
- **Reverse tricks**: array ko k se right rotate karna = reverse(sab), reverse(pehle k), reverse(baaki).`),

  h('The write pointer', 'Write pointer'),
  ex('Remove duplicates from a sorted list in place', 'Sorted list se duplicates jagah par hatao', c`def dedupe_sorted(nums):
    if not nums:
        return 0
    w = 1                          # nums[:w] holds the unique values found so far
    for r in range(1, len(nums)):  # r reads every item
        if nums[r] != nums[w - 1]:
            nums[w] = nums[r]
            w += 1
    del nums[w:]                   # cut off the leftovers
    return w

a = [1, 1, 2, 3, 3, 3, 4]
k = dedupe_sorted(a)
print(k, a)`,
    `- The **read pointer** \`r\` visits every element; the **write pointer** \`w\` marks where the next kept value goes. The invariant: \`nums[:w]\` is the answer so far.
- In a sorted list, duplicates sit next to each other, so a value is new exactly when it differs from the last kept one, \`nums[w − 1]\`.
- One pass, O(n) time, O(1) extra space. The same skeleton removes a value, moves zeros to the end, or filters by any condition.`,
    `- **Read pointer** \`r\` har element dekhta hai; **write pointer** \`w\` batata hai agli rakhi value kahan jaayegi. Invariant: \`nums[:w]\` ab tak ka jawab hai.
- Sorted list mein duplicates paas-paas hote hain, isliye value tabhi nayi hai jab wo aakhri rakhi value \`nums[w − 1]\` se alag ho.
- Ek pass, O(n) time, O(1) extra space. Yahi dhaancha koi value hataata hai, zeros aakhir mein le jaata hai, ya kisi bhi condition se filter karta hai.`),
  ex('Rotate right by k with three reversals', 'Teen reversals se k se right rotate', c`def reverse(a, i, j):
    while i < j:
        a[i], a[j] = a[j], a[i]
        i += 1
        j -= 1

def rotate(nums, k):
    n = len(nums)
    k %= n                       # rotating by n changes nothing
    reverse(nums, 0, n - 1)      # [7,6,5,4,3,2,1]
    reverse(nums, 0, k - 1)      # [5,6,7,4,3,2,1]
    reverse(nums, k, n - 1)      # [5,6,7,1,2,3,4]

a = [1, 2, 3, 4, 5, 6, 7]
rotate(a, 3)
print(a)`,
    `- Reversing the whole list puts the last k items first, but backwards; reversing each part fixes the order inside each part.
- \`k %= n\` handles k larger than the length. Each element is swapped at most twice: O(n) time, O(1) space. The quick Python way \`nums[:] = nums[-k:] + nums[:-k]\` is also O(n) but uses O(n) extra memory.`,
    `- Poori list ulti karne se aakhri k items pehle aate hain, lekin ulte; har hissa ulta karne se har hisse ke andar kram theek hota hai.
- \`k %= n\` lambai se bade k ko sambhaalta hai. Har element zyada se zyada do baar swap: O(n) time, O(1) space. Python ka tez tareeka \`nums[:] = nums[-k:] + nums[:-k]\` bhi O(n) hai lekin O(n) extra memory leta hai.`),
  warn(`\`nums = nums[::-1]\` inside a function only rebinds the local name; the caller's list is unchanged. To modify in place write \`nums[:] = ...\` or change items by index.`,
    `Function ke andar \`nums = nums[::-1]\` sirf local naam badalta hai; caller ki list waisi hi rehti hai. Jagah par badalne ke liye \`nums[:] = ...\` likho ya index se items badlo.`),
  tip(`Interviewers love to ask for "O(1) extra space". It means you may use a few variables, but no new list that grows with n. The write pointer and two-ends patterns are how you achieve it.`,
    `Interviewers "O(1) extra space" maangna pasand karte hain. Matlab kuch variables use kar sakte ho, lekin n ke saath badhne wali nayi list nahi. Write pointer aur do-sire patterns se ye milta hai.`),

  quiz(
    mcq('Why is a[i] O(1) for an array?', 'Array mein a[i] O(1) kyun hai?', [['The address is start + i × size', 'Address start + i × size hai'], ['Python caches it', 'Python cache karta hai'], ['Arrays are sorted', 'Arrays sorted hote hain']], 0, 'Contiguous, equal-size slots.', 'Lagaatar, barabar size ke slots.'),
    mcq('Cost of a.insert(0, x) on a list of n items?', 'n items ki list par a.insert(0, x) ki keemat?', ['O(n)', 'O(1)', 'O(log n)', 'O(n²)'], 0, 'Every element shifts right.', 'Har element right khisakta hai.'),
    mcq('Which keeps the caller\'s list changed?', 'Kaunsa caller ki list badli rakhta hai?', ['nums[:] = sorted(nums)', 'nums = sorted(nums)', 'sorted(nums)', 'nums.copy()'], 0, 'Slice assignment changes the object itself.', 'Slice assignment object ko hi badalta hai.'),
    mcq('Rotate [1,2,3,4,5] right by 7 gives…', '[1,2,3,4,5] ko 7 se right rotate karne par…', ['[4, 5, 1, 2, 3]', '[3, 4, 5, 1, 2]', '[1, 2, 3, 4, 5]'], 0, '7 % 5 = 2.', '7 % 5 = 2.'),
    out('a = [3, 1, 2]\nb = a\nb.append(9)\nprint(a, len(a))', '[3, 1, 2, 9] 4', 'b and a are the same list object.', 'b aur a ek hi list object hain.'),
    out('a = [0, 1, 0, 3]\nw = 0\nfor x in a:\n    if x:\n        a[w] = x\n        w += 1\nprint(a[:w], w)', '[1, 3] 2', 'Write pointer keeps the non-zeros.', 'Write pointer non-zeros rakhta hai.'),
    out('a = [1, 2, 3, 4]\na[1:3] = [9]\nprint(a)', '[1, 9, 4]', 'Slice assignment can change the length.', 'Slice assignment lambai badal sakta hai.'),
  ),

  h('Practice: array fundamentals', 'Practice: array fundamentals'),
  fn({ en: 'Return the largest number in the non-empty list `nums` with one pass (no `max`, no sorting).', hi: 'Non-empty list `nums` ka sabse bada number ek pass mein (`max` nahi, sorting nahi).', sig: 'find_max(nums)', one: true, forbid: ['max', 'sorted', 'sort'],
    sol: c`def find_max(nums):
    best = nums[0]
    for x in nums[1:]:
        if x > best:
            best = x
    return best`, ref: c`def find_max(nums):
    return max(nums)`, gen: 'rand_list(R, R.randint(1, 12))', ex: ['find_max([3, -1, 7, 2]) == 7', 'find_max([-5]) == -5'] }),
  fn({ en: 'Return the second largest **distinct** value in `nums`, or −1 if there is none. One pass, no sorting.', hi: '`nums` ki doosri sabse badi **distinct** value, ya −1 agar na ho. Ek pass, sorting nahi.', sig: 'second_largest(nums)', one: true, forbid: ['sorted', 'sort'],
    sol: c`def second_largest(nums):
    first = second = None
    for x in nums:
        if first is None or x > first:
            first, second = x, first
        elif x != first and (second is None or x > second):
            second = x
    return -1 if second is None else second`, ref: c`def second_largest(nums):
    s = sorted(set(nums))
    return s[-2] if len(s) >= 2 else -1`, gen: 'rand_list(R, R.randint(0, 10), lo=0, hi=9)', ex: ['second_largest([12, 35, 1, 10, 34, 1]) == 34', 'second_largest([10, 10]) == -1'] }),
  fn({ en: 'Return the third distinct maximum of `nums`; if it doesn\'t exist return the maximum. O(n), no sorting.', hi: '`nums` ka teesra distinct maximum; na ho to maximum return karo. O(n), sorting nahi.', sig: 'third_max(nums)', one: true, forbid: ['sorted', 'sort'],
    sol: c`def third_max(nums):
    first = second = third = None
    for x in nums:
        if x in (first, second, third):
            continue
        if first is None or x > first:
            first, second, third = x, first, second
        elif second is None or x > second:
            second, third = x, second
        elif third is None or x > third:
            third = x
    return first if third is None else third`, ref: c`def third_max(nums):
    s = sorted(set(nums), reverse=True)
    return s[2] if len(s) >= 3 else s[0]`, gen: 'rand_list(R, R.randint(1, 10), lo=-5, hi=5)', ex: ['third_max([-5, -1, -2, 4, 3, 1, -4, 5, -5, -1]) == 3', 'third_max([3, 5, -4, -4, 2, -4, -2]) == 2'] }),
  fn({ en: 'Return how many numbers in `nums` (positive) have an even number of digits.', hi: '`nums` (positive) ke kitne numbers mein digits ki ginti even hai.', sig: 'find_even_digits(nums)', one: true,
    sol: c`def find_even_digits(nums):
    return sum(1 for x in nums if len(str(x)) % 2 == 0)`, gen: '[R.randint(1, 10**R.randint(1, 6)) for _ in range(R.randint(0, 10))]', ex: ['find_even_digits([4, 445250, 1954, 66004, 3512, 51348, 533982]) == 4', 'find_even_digits([522, 26, 1, 9, 79886, 6]) == 1'] }),
  fn({ en: 'Return a list of length 2n where ans[i] = ans[i + n] = nums[i].', hi: 'Lambai 2n ki list jahan ans[i] = ans[i + n] = nums[i].', sig: 'get_concatenation(nums)', one: true,
    sol: c`def get_concatenation(nums):
    return nums + nums`, gen: 'rand_list(R)', ex: ['get_concatenation([-2, 10, 14, 9]) == [-2, 10, 14, 9, -2, 10, 14, 9]', 'get_concatenation([-11, 10]) == [-11, 10, -11, 10]'] }),
  fn({ en: '`nums` is `[x1, …, xn, y1, …, yn]`. Return `[x1, y1, x2, y2, …, xn, yn]`.', hi: '`nums` hai `[x1, …, xn, y1, …, yn]`. `[x1, y1, x2, y2, …, xn, yn]` return karo.', sig: 'shuffle_halves(nums, n)',
    sol: c`def shuffle_halves(nums, n):
    out = []
    for i in range(n):
        out += [nums[i], nums[n + i]]
    return out`, gen: '(lambda n: (rand_list(R, 2 * n), n))(R.randint(0, 6))', ex: ['shuffle_halves([2, -8, -4, 0, -3, 18], 3) == [2, 0, -8, -3, -4, 18]', 'shuffle_halves([-20, -15], 1) == [-20, -15]'] }),
  fn({ en: 'Return a list of booleans: can kid i have the most candies (ties allowed) after getting all `extra` candies?', hi: 'Booleans ki list: kya bachcha i saari `extra` candies paane ke baad sabse zyada (barabari chalegi) candies rakh sakta hai?', sig: 'kids_with_candies(candies, extra)',
    sol: c`def kids_with_candies(candies, extra):
    top = max(candies)
    return [c + extra >= top for c in candies]`, gen: '(rand_list(R, R.randint(1, 8), lo=1, hi=10), R.randint(0, 5))', ex: ['kids_with_candies([4, 2, 4, 4, 4], 4) == [True, True, True, True, True]', 'kids_with_candies([8, 10], 1) == [False, True]'] }),
  fn({ en: '`accounts[i][j]` is what customer i has in bank j. Return the wealth of the richest customer.', hi: '`accounts[i][j]` customer i ka bank j mein paisa. Sabse ameer customer ki wealth.', sig: 'maximum_wealth(accounts)', one: true,
    sol: c`def maximum_wealth(accounts):
    return max(sum(row) for row in accounts)`, gen: '(lambda m: [[R.randint(1, 20) for _ in range(m)] for _ in range(R.randint(1, 5))])(R.randint(1, 5))', ex: ['maximum_wealth([[1, 17], [8, 8], [2, 1], [14, 7], [19, 13]]) == 32', 'maximum_wealth([[10], [14], [16], [10]]) == 16'] }),
  fn({ en: 'Return the length of the longest run of consecutive 1s in the binary list `nums`.', hi: 'Binary list `nums` mein lagaatar 1s ki sabse lambi line ki lambai.', sig: 'max_consecutive_ones(nums)', one: true,
    sol: c`def max_consecutive_ones(nums):
    best = run = 0
    for x in nums:
        run = run + 1 if x == 1 else 0
        best = max(best, run)
    return best`, gen: '[R.randint(0, 1) for _ in range(R.randint(0, 15))]', ex: ['max_consecutive_ones([1, 0, 0, 1, 0, 1, 0, 0, 1, 1, 1, 1, 0, 0, 0]) == 4', 'max_consecutive_ones([0, 1, 1, 1, 1, 1, 0, 1]) == 5'] }),
  fn({ en: 'A non-negative integer is stored as a list of digits (most significant first). Add one and return the new digit list, handling carries (no converting to int).', hi: 'Non-negative integer digits ki list (sabse bada pehle) mein hai. Ek jodo aur nayi digit list return karo, carry sambhaalte hue (int mein badalna nahi).', sig: 'plus_one(digits)', one: true, forbid: ['int', 'join', 'str'],
    sol: c`def plus_one(digits):
    digits = digits[:]
    i = len(digits) - 1
    while i >= 0:
        if digits[i] < 9:
            digits[i] += 1
            return digits
        digits[i] = 0
        i -= 1
    return [1] + digits`, ref: c`def plus_one(digits):
    return [int(d) for d in str(int("".join(map(str, digits))) + 1)]`, gen: '[R.randint(1, 9)] + [R.choice([9, 9, R.randint(0, 9)]) for _ in range(R.randint(0, 8))]', ex: ['plus_one([1, 9, 9, 0, 9, 9, 9, 9]) == [1, 9, 9, 1, 0, 0, 0, 0]', 'plus_one([9, 9, 9, 9]) == [1, 0, 0, 0, 0]'] }),
  fn({ en: 'Return the leftmost index where the sum of elements to the left equals the sum to the right (exclusive), or −1. O(n): keep a running left sum.', hi: 'Sabse left ka index jahan left ke elements ka jod right ke jod (dono exclusive) ke barabar ho, ya −1. O(n): running left sum rakho.', sig: 'pivot_index(nums)', one: true,
    sol: c`def pivot_index(nums):
    total = sum(nums)
    left = 0
    for i, x in enumerate(nums):
        if left == total - left - x:
            return i
        left += x
    return -1`, ref: c`def pivot_index(nums):
    for i in range(len(nums)):
        if sum(nums[:i]) == sum(nums[i + 1:]):
            return i
    return -1`, gen: 'rand_list(R, lo=-3, hi=3, nmax=10)', big: '[R.randint(-5, 5) for _ in range(200000)]', limit: 2, ex: ['pivot_index([-1, 1, -1, 0, 0, -3, 2, -1, -3, -3]) == 8', 'pivot_index([0, 1, 3, 0, -3, 0, 0, 1]) == 5'] }),
  fn({ en: 'Remove the duplicates from the sorted list `nums` **in place** with a write pointer, so it keeps each value once in order; finish with `del nums[k:]` and return k. (The list is checked.)', hi: 'Sorted list `nums` se duplicates **jagah par** write pointer se hatao, taaki har value kram mein ek baar rahe; aakhir mein `del nums[k:]` karke k return karo. (List check hoti hai.)', sig: 'remove_duplicates(nums)', one: true, mutate: 0, forbid: ['set', 'dict', 'sorted'],
    sol: c`def remove_duplicates(nums):
    if not nums:
        return 0
    w = 1
    for r in range(1, len(nums)):
        if nums[r] != nums[w - 1]:
            nums[w] = nums[r]
            w += 1
    del nums[w:]
    return w`, ref: c`def remove_duplicates(nums):
    nums[:] = sorted(set(nums))
    return len(nums)`, gen: 'sorted(rand_list(R, lo=0, hi=6, nmax=12))', ex: ['remove_duplicates([0, 1, 3, 3, 3, 4, 5, 6, 6]) == [0, 1, 3, 4, 5, 6]', 'remove_duplicates([0, 1, 1, 2, 4]) == [0, 1, 2, 4]'] }),
  fn({ en: 'Like above, but each value may appear **at most twice**. Keep the order, work in place, end with `del nums[k:]`, return k. (Compare with nums[w − 2].)', hi: 'Upar jaisa, lekin har value **zyada se zyada do baar** reh sakti hai. Kram rakho, jagah par kaam karo, aakhir mein `del nums[k:]`, k return karo. (nums[w − 2] se compare karo.)', sig: 'remove_duplicates_two(nums)', one: true, mutate: 0,
    sol: c`def remove_duplicates_two(nums):
    w = 0
    for x in nums:
        if w < 2 or x != nums[w - 2]:
            nums[w] = x
            w += 1
    del nums[w:]
    return w`, ref: c`from collections import Counter

def remove_duplicates_two(nums):
    out = []
    for v, c in sorted(Counter(nums).items()):
        out += [v] * min(c, 2)
    nums[:] = out
    return len(out)`, gen: 'sorted(rand_list(R, lo=0, hi=4, nmax=12))', ex: ['remove_duplicates_two([0, 0, 0, 1, 1, 2, 4, 4]) == [0, 0, 1, 1, 2, 4, 4]', 'remove_duplicates_two([0, 2, 2, 2, 4]) == [0, 2, 2, 4]'] }),
  fn({ en: 'Remove every occurrence of `val` from `nums` **in place** (order of the rest kept), finish with `del nums[k:]` and return k. No `remove` or `filter`.', hi: '`nums` se `val` ki har ghatna **jagah par** hatao (baaki ka kram rakho), aakhir mein `del nums[k:]` aur k return karo. `remove` ya `filter` nahi.', sig: 'remove_element(nums, val)', mutate: 0, forbid: ['remove', 'filter'],
    sol: c`def remove_element(nums, val):
    w = 0
    for r in range(len(nums)):
        if nums[r] != val:
            nums[w] = nums[r]
            w += 1
    del nums[w:]
    return w`, ref: c`def remove_element(nums, val):
    nums[:] = [x for x in nums if x != val]
    return len(nums)`, gen: '(rand_list(R, lo=0, hi=4, nmax=12), R.randint(0, 4))', ex: ['remove_element([2, 3, 1, 3, 3, 1, 3], 4) == [2, 3, 1, 3, 3, 1, 3]', 'remove_element([2, 0, 0, 2], 4) == [2, 0, 0, 2]'] }),
  fn({ en: 'Rotate `nums` to the right by k steps **in place** with O(1) extra space (three reversals). k may exceed the length. Return nothing.', hi: '`nums` ko k kadam right **jagah par** O(1) extra space se rotate karo (teen reversals). k lambai se zyada ho sakta hai. Kuch return mat karo.', sig: 'rotate(nums, k)', mutate: 0, forbid: ['[-k:]', '[:-k]', 'deque', 'insert', 'pop('],
    sol: c`def rotate(nums, k):
    n = len(nums)
    if n == 0:
        return
    k %= n
    def rev(i, j):
        while i < j:
            nums[i], nums[j] = nums[j], nums[i]
            i += 1
            j -= 1
    rev(0, n - 1)
    rev(0, k - 1)
    rev(k, n - 1)`, ref: c`def rotate(nums, k):
    if nums:
        k %= len(nums)
        nums[:] = nums[len(nums) - k:] + nums[:len(nums) - k]`, gen: '(rand_list(R, nmax=10), R.randint(0, 25))', ex: ['rotate([-1, 20, -17, -11, 1], 10) == [-1, 20, -17, -11, 1]', 'rotate([-12, 0, 7], 25) == [7, -12, 0]'] }),
  fn({ en: 'Rotate `nums` to the **left** by k positions and return a **new** list (slicing is fine here).', hi: '`nums` ko k positions **left** rotate karke **nayi** list return karo (yahan slicing theek hai).', sig: 'rotate_left(nums, k)',
    sol: c`def rotate_left(nums, k):
    if not nums:
        return []
    k %= len(nums)
    return nums[k:] + nums[:k]`, gen: '(rand_list(R, nmax=10), R.randint(0, 25))', ex: ['rotate_left([1, 2, 3, 4, 5], 2) == [3, 4, 5, 1, 2]'] }),
  fn({ en: '`nums1` has length m + n: its first m items are sorted and the last n are zeros (space). Merge the sorted `nums2` (n items) into nums1 **in place**, filling from the back with three pointers. Return nothing.', hi: '`nums1` ki lambai m + n hai: pehle m items sorted aur aakhri n zeros (jagah). Sorted `nums2` (n items) ko nums1 mein **jagah par** merge karo, teen pointers se peeche se bharte hue. Kuch return mat karo.', sig: 'merge_into(nums1, m, nums2, n)', mutate: 0, forbid: ['sort', 'sorted', 'heapq'],
    sol: c`def merge_into(nums1, m, nums2, n):
    i, j, w = m - 1, n - 1, m + n - 1
    while j >= 0:
        if i >= 0 and nums1[i] > nums2[j]:
            nums1[w] = nums1[i]
            i -= 1
        else:
            nums1[w] = nums2[j]
            j -= 1
        w -= 1`, ref: c`def merge_into(nums1, m, nums2, n):
    nums1[:] = sorted(nums1[:m] + nums2)`, gen: '(lambda a, b: (a + [0] * len(b), len(a), b, len(b)))(sorted(rand_list(R, nmax=6)), sorted(rand_list(R, nmax=6)))', ex: ['merge_into([0, 0, 0, 0], 0, [0, 1, 9, 14], 4) == [0, 1, 9, 14]', 'merge_into([15, 20], 2, [], 0) == [15, 20]'] }),
  fn({ en: 'Choose two disjoint pairs (a, b) and (c, d) to maximise a·b − c·d. Return the maximum (it uses the two largest and the two smallest numbers; find them in one pass). len(nums) ≥ 4, all positive.', hi: 'Do alag jode (a, b) aur (c, d) chuno taaki a·b − c·d maximum ho. Maximum return karo (do sabse bade aur do sabse chhote numbers lagte hain; ek pass mein dhoondho). len(nums) ≥ 4, sab positive.', sig: 'max_product_difference(nums)', one: true,
    sol: c`def max_product_difference(nums):
    big1 = big2 = 0
    small1 = small2 = float("inf")
    for x in nums:
        if x > big1:
            big1, big2 = x, big1
        elif x > big2:
            big2 = x
        if x < small1:
            small1, small2 = x, small1
        elif x < small2:
            small2 = x
    return big1 * big2 - small1 * small2`, ref: c`def max_product_difference(nums):
    s = sorted(nums)
    return s[-1] * s[-2] - s[0] * s[1]`, gen: 'rand_list(R, R.randint(4, 10), lo=1, hi=50)', ex: ['max_product_difference([48, 41, 10, 34, 15, 32, 31, 15, 29, 11]) == 1858', 'max_product_difference([24, 26, 4, 9, 49, 22]) == 1238'] }),
  fn({ en: 'Rearrange so that all even numbers come before all odd numbers. Any such order is accepted. Return the list.', hi: 'Aise sajao ki saare even numbers saare odd numbers se pehle aayein. Koi bhi aisa kram chalega. List return karo.', sig: 'sort_by_parity(nums)', one: true,
    mode: 'lambda g, w, a: isinstance(g, list) and sorted(g) == sorted(a[0]) and all(x % 2 == 0 for x in g[:sum(1 for v in a[0] if v % 2 == 0)])',
    sol: c`def sort_by_parity(nums):
    nums = nums[:]
    i, j = 0, len(nums) - 1
    while i < j:
        if nums[i] % 2 > nums[j] % 2:
            nums[i], nums[j] = nums[j], nums[i]
        if nums[i] % 2 == 0:
            i += 1
        if nums[j] % 2 == 1:
            j -= 1
    return nums`, gen: 'rand_list(R, lo=0, hi=20)', cases: '[[13, 17, 7, 20, 17, 11], [0, 8, 18, 3]]' }),
  fn({ en: 'Half the numbers are even, half odd. Rearrange so that even values sit at even indices and odd values at odd indices. Any valid answer is accepted.', hi: 'Aadhe numbers even, aadhe odd. Aise sajao ki even values even indices par aur odd values odd indices par hon. Koi bhi sahi jawab chalega.', sig: 'sort_by_parity_two(nums)', one: true,
    mode: 'lambda g, w, a: isinstance(g, list) and sorted(g) == sorted(a[0]) and all(x % 2 == i % 2 for i, x in enumerate(g))',
    sol: c`def sort_by_parity_two(nums):
    nums = nums[:]
    j = 1
    for i in range(0, len(nums), 2):
        if nums[i] % 2:
            while nums[j] % 2:
                j += 2
            nums[i], nums[j] = nums[j], nums[i]
    return nums`, gen: '(lambda k: R.sample([2 * R.randint(0, 20) for _ in range(k)] + [2 * R.randint(0, 20) + 1 for _ in range(k)], 2 * k))(R.randint(0, 6))', cases: '[[36, 15, 4, 37, 32, 19], [5, 32, 0, 9]]' }),
  fn({ en: 'For each nums[i] (0 ≤ value ≤ 100), count how many numbers in the list are strictly smaller. Do it in O(n + 100) with a counting array and prefix sums.', hi: 'Har nums[i] (0 ≤ value ≤ 100) ke liye gino list mein kitne numbers usse strictly chhote hain. Counting array aur prefix sums se O(n + 100) mein.', sig: 'smaller_than_current(nums)', one: true,
    sol: c`def smaller_than_current(nums):
    count = [0] * 102
    for x in nums:
        count[x + 1] += 1
    for v in range(1, 102):
        count[v] += count[v - 1]
    return [count[x] for x in nums]`, ref: c`def smaller_than_current(nums):
    return [sum(1 for y in nums if y < x) for x in nums]`, gen: 'rand_list(R, lo=0, hi=100, nmax=12)', ex: ['smaller_than_current([19, 31, 9, 31, 66, 0, 50]) == [2, 3, 1, 3, 6, 0, 5]', 'smaller_than_current([7, 56, 1, 58]) == [1, 2, 0, 3]'] }),
  fn({ en: 'Return `True` if `arr` strictly increases to a peak and then strictly decreases, with at least 3 elements and the peak not at either end.', hi: 'Agar `arr` strictly badhta hai ek peak tak aur phir strictly ghatta hai, kam se kam 3 elements ke saath aur peak kisi sire par nahi, to `True`.', sig: 'valid_mountain(arr)', one: true,
    sol: c`def valid_mountain(arr):
    n, i = len(arr), 0
    while i + 1 < n and arr[i] < arr[i + 1]:
        i += 1
    if i == 0 or i == n - 1:
        return False
    while i + 1 < n and arr[i] > arr[i + 1]:
        i += 1
    return i == n - 1`, ref: c`def valid_mountain(arr):
    n = len(arr)
    return any(all(arr[k] < arr[k + 1] for k in range(p)) and all(arr[k] > arr[k + 1] for k in range(p, n - 1)) for p in range(1, n - 1))`, gen: 'R.choice([rand_list(R, lo=0, hi=5, nmax=7), (lambda up, down: up + down)(sorted(R.sample(range(10), R.randint(1, 4))), sorted(R.sample(range(10), R.randint(0, 4)), reverse=True))])', ex: ['valid_mountain([0, 5, 6, 9, 9, 8, 4, 3]) is False', 'valid_mountain([2, 3, 5, 8, 6, 4, 3]) is True'] }),
  fn({ en: 'Replace every element with the greatest element to its right, and the last with −1. One pass from the right.', hi: 'Har element ko uske right ke sabse bade element se badlo, aur aakhri ko −1 se. Right se ek pass.', sig: 'replace_greatest_right(arr)', one: true,
    sol: c`def replace_greatest_right(arr):
    out = [0] * len(arr)
    best = -1
    for i in range(len(arr) - 1, -1, -1):
        out[i] = best
        best = max(best, arr[i])
    return out`, ref: c`def replace_greatest_right(arr):
    return [max(arr[i + 1:], default=-1) for i in range(len(arr))]`, gen: 'rand_list(R, lo=1, hi=50)', ex: ['replace_greatest_right([45, 9, 2, 16, 18, 22]) == [22, 22, 22, 22, 22, -1]', 'replace_greatest_right([46, 12, 17]) == [17, 17, -1]'] }),
  fn({ en: '**Leaders**: an element is a leader if it is strictly greater than every element to its right (the last element always is). Return the leaders in their original order.', hi: '**Leaders**: element leader hai agar wo apne right ke har element se strictly bada ho (aakhri hamesha hai). Leaders ko unke asli kram mein return karo.', sig: 'leaders(nums)', one: true,
    sol: c`def leaders(nums):
    out = []
    best = None
    for x in reversed(nums):
        if best is None or x > best:
            out.append(x)
            best = x
    return out[::-1]`, ref: c`def leaders(nums):
    return [x for i, x in enumerate(nums) if all(x > y for y in nums[i + 1:])]`, gen: 'rand_list(R, lo=0, hi=20)', ex: ['leaders([16, 17, 4, 3, 5, 2]) == [17, 5, 2]'] }),
  fn({ en: 'Students should stand in non-decreasing height order. Return how many positions differ from the sorted order.', hi: 'Students badhti height ke kram mein khade hone chahiye. Kitni positions sorted kram se alag hain.', sig: 'height_checker(heights)', one: true,
    sol: c`def height_checker(heights):
    return sum(a != b for a, b in zip(heights, sorted(heights)))`, gen: 'rand_list(R, lo=1, hi=8)', ex: ['height_checker([4, 2, 6, 1, 6, 5, 7, 1, 2, 3]) == 10', 'height_checker([2, 4, 8, 1, 7, 4, 7, 3]) == 7'] }),
  fn({ en: 'Return `True` if there are two different indices i ≠ j with arr[i] == 2 · arr[j]. O(n) with a set.', hi: 'Agar do alag indices i ≠ j hon jahan arr[i] == 2 · arr[j] to `True`. Set ke saath O(n).', sig: 'check_if_exist(arr)', one: true,
    sol: c`def check_if_exist(arr):
    seen = set()
    for x in arr:
        if 2 * x in seen or (x % 2 == 0 and x // 2 in seen):
            return True
        seen.add(x)
    return False`, ref: c`def check_if_exist(arr):
    return any(i != j and arr[i] == 2 * arr[j] for i in range(len(arr)) for j in range(len(arr)))`, gen: 'rand_list(R, lo=-10, hi=10, nmax=8)', ex: ['check_if_exist([-6, -10, -1, -5, -10, -8, -8, 9]) is True', 'check_if_exist([-6, 0, -2, 3, 7, -6]) is False'] }),
  fn({ en: '`nums` is a permutation of 0..n−1. Return `ans` with ans[i] = nums[nums[i]].', hi: '`nums` 0..n−1 ka permutation hai. `ans` return karo jahan ans[i] = nums[nums[i]].', sig: 'build_array(nums)', one: true,
    sol: c`def build_array(nums):
    return [nums[x] for x in nums]`, gen: '(lambda n: R.sample(range(n), n))(R.randint(0, 10))', ex: ['build_array([2, 6, 1, 5, 0, 7, 4, 3]) == [1, 4, 6, 7, 2, 3, 0, 5]', 'build_array([0, 1, 2, 3]) == [0, 1, 2, 3]'] }),
  fn({ en: 'Return the sum of the elements that appear **exactly once**.', hi: 'Un elements ka jod jo **bilkul ek baar** aate hain.', sig: 'sum_of_unique(nums)', one: true,
    sol: c`from collections import Counter

def sum_of_unique(nums):
    return sum(v for v, c in Counter(nums).items() if c == 1)`, gen: 'rand_list(R, lo=1, hi=6)', ex: ['sum_of_unique([1, 1, 4, 6, 3, 2, 1, 1, 5, 1]) == 20', 'sum_of_unique([6, 1, 4, 1, 2, 2, 1, 1]) == 10'] }),
  fn({ en: 'Return `True` if the list is entirely non-increasing or entirely non-decreasing. One pass.', hi: 'Agar list poori non-increasing ya poori non-decreasing hai to `True`. Ek pass.', sig: 'is_monotonic(nums)', one: true,
    sol: c`def is_monotonic(nums):
    up = down = True
    for a, b in zip(nums, nums[1:]):
        if a < b:
            down = False
        if a > b:
            up = False
    return up or down`, gen: 'R.choice([sorted(rand_list(R)), sorted(rand_list(R), reverse=True), rand_list(R, lo=0, hi=3)])', ex: ['is_monotonic([-16, -12, -12, -6, -5, 3, 10, 10, 15, 16]) is True', 'is_monotonic([3, 3, 2, 1, 3, 2, 1]) is False'] }),
  fn({ en: 'Return `True` if `nums` is a sorted (non-decreasing) list rotated by some amount. Count the "drops" nums[i] > nums[(i + 1) % n]: at most one is allowed.', hi: 'Agar `nums` kisi maatra se rotate ki hui sorted (non-decreasing) list hai to `True`. "Giraavat" nums[i] > nums[(i + 1) % n] gino: zyada se zyada ek allowed.', sig: 'check_sorted_rotated(nums)', one: true,
    sol: c`def check_sorted_rotated(nums):
    n = len(nums)
    drops = sum(1 for i in range(n) if nums[i] > nums[(i + 1) % n])
    return drops <= 1`, ref: c`def check_sorted_rotated(nums):
    s = sorted(nums)
    return any(nums[k:] + nums[:k] == s for k in range(len(nums)))`, gen: 'R.choice([(lambda a, k: a[k:] + a[:k])(sorted(rand_list(R, R.randint(1, 8), lo=0, hi=5)), R.randint(0, 7)), rand_list(R, R.randint(1, 6), lo=0, hi=4)])', ex: ['check_sorted_rotated([2, 4, 5, 5, 0, 0, 0, 2]) is True', 'check_sorted_rotated([3, 3, 1, 4, 3, 1]) is False'] }),
  fn({ en: 'Return the sum of all odd-length subarrays. O(n) with the contribution idea: element i is in ((i + 1)(n − i) + 1) // 2 odd-length subarrays.', hi: 'Saare odd-length subarrays ka jod. Contribution idea se O(n): element i ((i + 1)(n − i) + 1) // 2 odd-length subarrays mein hai.', sig: 'sum_odd_length_subarrays(arr)', one: true,
    sol: c`def sum_odd_length_subarrays(arr):
    n = len(arr)
    return sum(x * (((i + 1) * (n - i) + 1) // 2) for i, x in enumerate(arr))`, ref: c`def sum_odd_length_subarrays(arr):
    n = len(arr)
    return sum(sum(arr[i:j]) for i in range(n) for j in range(i + 1, n + 1, 2))`, gen: 'rand_list(R, lo=1, hi=20, nmax=12)', big: '[R.randint(1, 1000) for _ in range(200000)]', limit: 2, ex: ['sum_odd_length_subarrays([7, 20, 16, 19, 10, 18, 10, 13, 14, 19, 7]) == 2090', 'sum_odd_length_subarrays([13, 16, 20, 5, 10, 20]) == 379'] }),
  fn({ en: '`nums` has equal numbers of positive and negative values. Return a list that alternates positive, negative, positive, … keeping the relative order within each sign.', hi: '`nums` mein positive aur negative values barabar hain. Aisi list return karo jo positive, negative, positive, … baari-baari ho, har sign ke andar kram rakhte hue.', sig: 'rearrange_by_sign(nums)', one: true,
    sol: c`def rearrange_by_sign(nums):
    out = [0] * len(nums)
    pos, neg = 0, 1
    for x in nums:
        if x > 0:
            out[pos] = x
            pos += 2
        else:
            out[neg] = x
            neg += 2
    return out`, ref: c`def rearrange_by_sign(nums):
    p = [x for x in nums if x > 0]
    q = [x for x in nums if x < 0]
    return [v for pair in zip(p, q) for v in pair]`, gen: '(lambda k: R.sample([R.randint(1, 9) for _ in range(k)] + [-R.randint(1, 9) for _ in range(k)], 2 * k))(R.randint(1, 6))', ex: ['rearrange_by_sign([4, -3, 8, 8, -3, -4]) == [4, -3, 8, -3, 8, -4]', 'rearrange_by_sign([-4, 9, -9, 4]) == [9, -4, 4, -9]'] }),
  fn({ en: 'Return 1 if the product of all numbers is positive, −1 if negative, 0 if zero, without multiplying (count negatives, look for zero).', hi: 'Agar saare numbers ka guna positive ho to 1, negative ho to −1, zero ho to 0, bina guna kiye (negatives gino, zero dhoondho).', sig: 'array_sign(nums)', one: true, forbid: ['prod', '*='],
    sol: c`def array_sign(nums):
    negatives = 0
    for x in nums:
        if x == 0:
            return 0
        if x < 0:
            negatives += 1
    return -1 if negatives % 2 else 1`, ref: c`import math

def array_sign(nums):
    p = math.prod(nums)
    return (p > 0) - (p < 0)`, gen: 'rand_list(R, R.randint(1, 10), lo=-5, hi=5)', ex: ['array_sign([3, -5, 4, -2, -3, -2, 4, -1, 3, -1]) == 1', 'array_sign([-2, 5, 0, 3, -3, -1, -5]) == 0'] }),
);
