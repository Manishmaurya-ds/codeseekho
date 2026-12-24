// DSA › Arrays › 5. Sliding window. Original lesson written for CodeSeekho.
import { c, p, h, tip, warn, ex, show, quiz, mcq, out, fn, lesson } from '../kit.js';

export default lesson('sliding-window', 'Sliding window: fixed and variable windows', 'Sliding window: fixed aur variable windows',
  p(`A **window** is a contiguous block \`nums[left..right]\`. Instead of recomputing every block from scratch (O(n·k) or O(n²)), we **slide** it: add the element entering on the right, remove the one leaving on the left, and update a running summary (a sum, a count, a dictionary of frequencies). Each element enters once and leaves once, so the whole scan is O(n).

**Fixed-size window** (size k): after the first k items, every step adds \`nums[right]\` and removes \`nums[right − k]\`. Moving averages in finance, rolling metrics in monitoring dashboards and convolution in signal processing are all fixed windows.

**Variable-size window**: grow \`right\` one step at a time; while the window breaks the rule (too large a sum, a repeated letter, more than k distinct values…), shrink from \`left\`. The rule must be **monotone**: if a window is invalid, every bigger window containing it is invalid too. That is what makes shrinking safe. Typical questions: the longest window that is valid, the shortest window that is valid, or how many windows are valid.

A powerful counting trick: "exactly k" = "at most k" − "at most k − 1". At-most counts are easy with a window (each right end adds \`right − left + 1\` windows).`,
    `**Window** ek lagaatar block \`nums[left..right]\` hai. Har block shuru se nikaalne (O(n·k) ya O(n²)) ke bajaye hum use **khiskaate** hain: right se aane wala element jodo, left se jaane wala hatao, aur ek running summary (jod, ginti, frequencies ki dictionary) update karo. Har element ek baar aata aur ek baar jaata hai, isliye poora scan O(n).

**Fixed-size window** (size k): pehle k items ke baad har kadam \`nums[right]\` jodta aur \`nums[right − k]\` hataata hai. Finance ke moving averages, monitoring dashboards ke rolling metrics aur signal processing ka convolution sab fixed windows hain.

**Variable-size window**: \`right\` ek-ek kadam badhao; jab tak window niyam todti hai (jod bahut bada, letter dohraaya, k se zyada distinct values…), \`left\` se chhota karo. Niyam **monotone** hona chahiye: agar window galat hai to use rakhne wali har badi window bhi galat hai. Isi se chhota karna surakshit hai. Aam sawaal: sabse lambi sahi window, sabse chhoti sahi window, ya kitni windows sahi hain.

Ek taakatwar counting trick: "bilkul k" = "zyada se zyada k" − "zyada se zyada k − 1". At-most counts window se aasaan hain (har right end \`right − left + 1\` windows jodta hai).`),

  h('Fixed window', 'Fixed window'),
  ex('Maximum sum of k consecutive numbers', 'k lagaatar numbers ka maximum jod', c`def max_window_sum(nums, k):
    window = sum(nums[:k])
    best = window
    for right in range(k, len(nums)):
        window += nums[right] - nums[right - k]   # one in, one out
        best = max(best, window)
    return best

print(max_window_sum([2, 1, 5, 1, 3, 2], 3))`,
    `- The first window [2, 1, 5] sums to 8. Sliding: +1 −2 → 7, +3 −1 → 9, +2 −5 → 6. Best is 9 ([5, 1, 3]).
- O(n) total instead of O(n·k) for summing every window separately.`,
    `- Pehli window [2, 1, 5] ka jod 8. Khiskaana: +1 −2 → 7, +3 −1 → 9, +2 −5 → 6. Sabse accha 9 ([5, 1, 3]).
- Har window alag se jodne ke O(n·k) ki jagah kul O(n).`),

  h('Variable window', 'Variable window'),
  ex('Longest substring without repeating letters', 'Bina dohraaye letters ki sabse lambi substring', c`def longest_unique(s):
    last = {}              # letter -> last index seen
    left = best = 0
    for right, ch in enumerate(s):
        if ch in last and last[ch] >= left:
            left = last[ch] + 1     # jump past the previous copy
        last[ch] = right
        best = max(best, right - left + 1)
    return best

print(longest_unique("abcabcbb"), longest_unique("pwwkew"), longest_unique(""))`,
    `- The window s[left..right] never contains a repeat. When ch was already seen **inside** the window, the window must start just after that copy.
- \`last[ch] >= left\` matters: an old copy to the left of the window doesn't break anything ("abba": at the last 'a', its old copy at 0 is outside the window [2..3]).
- left only moves right, so the total work is O(n).`,
    `- Window s[left..right] mein kabhi dohrav nahi. Jab ch window ke **andar** pehle dikha ho, window us copy ke theek baad shuru honi chahiye.
- \`last[ch] >= left\` zaroori hai: window ke left ki purani copy kuch nahi todti ("abba": aakhri 'a' par, 0 wali purani copy window [2..3] ke bahar hai).
- left sirf right chalta hai, isliye kul kaam O(n).`),
  ex('Exactly k = at most k − at most (k − 1)', 'Bilkul k = zyada se zyada k − zyada se zyada (k − 1)', c`from collections import defaultdict

def at_most(nums, k):
    count = defaultdict(int)
    left = total = 0
    for right, x in enumerate(nums):
        count[x] += 1
        while len(count) > k:            # too many distinct values: shrink
            count[nums[left]] -= 1
            if count[nums[left]] == 0:
                del count[nums[left]]
            left += 1
        total += right - left + 1        # windows ending at right
    return total

def exactly(nums, k):
    return at_most(nums, k) - at_most(nums, k - 1)

print(exactly([1, 2, 1, 2, 3], 2))`,
    `- For a fixed right end, every start from left..right gives a valid window, so we add right − left + 1.
- Subarrays with exactly 2 distinct values = (with ≤ 2) − (with ≤ 1) = 12 − 5 = 7.
- "Exactly" windows are not monotone (adding an element can fix or break them), which is why we go through "at most".`,
    `- Fixed right end ke liye left..right ka har start sahi window deta hai, isliye right − left + 1 jodte hain.
- Bilkul 2 distinct values wale subarrays = (≤ 2 wale) − (≤ 1 wale) = 12 − 5 = 7.
- "Bilkul" windows monotone nahi (element jodna unhe theek ya kharab kar sakta hai), isiliye "at most" se jaate hain.`),
  tip(`Template for variable windows: \`for right in range(n): add(nums[right]); while invalid(): remove(nums[left]); left += 1; update answer\`. For "shortest valid window", update the answer **inside** the while loop (while it is still valid) and shrink as far as possible.`,
    `Variable windows ka template: \`for right in range(n): add(nums[right]); while invalid(): remove(nums[left]); left += 1; answer update\`. "Sabse chhoti sahi window" ke liye answer while loop ke **andar** update karo (jab tak sahi hai) aur jitna ho sake chhota karo.`),
  warn(`Sliding windows with sums need **non-negative** numbers: with negatives, removing an element can increase the sum, so the monotone rule fails. Use prefix sums with a hash map instead (lesson on hashing).`,
    `Jod wali sliding windows ko **non-negative** numbers chahiye: negatives ke saath element hataane se jod badh sakta hai, isliye monotone niyam toot jaata hai. Iske bajaye prefix sums aur hash map use karo (hashing wala lesson).`),

  quiz(
    mcq('Why is a variable sliding window O(n) even with a nested while loop?', 'Nested while loop ke saath bhi variable sliding window O(n) kyun?', [['left and right each move at most n times', 'left aur right dono zyada se zyada n baar chalte hain'], ['The while loop runs once', 'While loop ek baar chalta hai'], ['Python optimises it', 'Python optimise karta hai']], 0, 'Amortised: total moves ≤ 2n.', 'Amortised: kul kadam ≤ 2n.'),
    mcq('Smallest subarray with sum ≥ target works with a window when numbers are…', 'Sum ≥ target wala sabse chhota subarray window se kab chalta hai jab numbers…', [['all positive', 'sab positive'], ['any integers', 'koi bhi integers'], ['sorted', 'sorted']], 0, 'Monotone only without negatives.', 'Negatives ke bina hi monotone.'),
    mcq('How many windows end at index right when the valid window is [left, right]?', 'Jab sahi window [left, right] ho to index right par kitni windows khatam hoti hain?', ['right − left + 1', 'right − left', '1', 'right'], 0, 'One per start.', 'Har start ek.'),
    mcq('Subarrays with exactly k distinct values =', 'Bilkul k distinct values wale subarrays =', ['atMost(k) − atMost(k − 1)', 'atMost(k) + atMost(k − 1)', 'atMost(k)·k', 'atMost(k + 1)'], 0, 'Difference of two monotone counts.', 'Do monotone counts ka fark.'),
    out('nums, k = [1, 3, 2, 6, 4], 2\nw = sum(nums[:k]); sums = [w]\nfor r in range(k, len(nums)):\n    w += nums[r] - nums[r - k]\n    sums.append(w)\nprint(sums)', '[4, 5, 8, 10]', 'Every window of size 2.', 'Size 2 ki har window.'),
  ),

  h('Practice: fixed windows', 'Practice: fixed windows'),
  fn({ en: 'Return the maximum sum of any k consecutive numbers (1 ≤ k ≤ len(nums)) in O(n).', hi: 'Kisi bhi k lagaatar numbers (1 ≤ k ≤ len(nums)) ka maximum jod O(n) mein.', sig: 'max_sum_k(nums, k)',
    sol: c`def max_sum_k(nums, k):
    window = best = sum(nums[:k])
    for r in range(k, len(nums)):
        window += nums[r] - nums[r - k]
        best = max(best, window)
    return best`, ref: c`def max_sum_k(nums, k):
    return max(sum(nums[i:i + k]) for i in range(len(nums) - k + 1))`, gen: '(lambda a: (a, R.randint(1, len(a))))(rand_list(R, R.randint(1, 12)))', big: '([R.randint(-10**4, 10**4) for _ in range(200000)], 5000)', limit: 2, ex: ['max_sum_k([2, 1, 5, 1, 3, 2], 3) == 9'] }),
  fn({ en: 'Return the maximum average of any contiguous subarray of length k (a float).', hi: 'Lambai k ke kisi bhi lagaatar subarray ka maximum average (float).', sig: 'find_max_average(nums, k)', mode: 'float',
    sol: c`def find_max_average(nums, k):
    window = best = sum(nums[:k])
    for r in range(k, len(nums)):
        window += nums[r] - nums[r - k]
        best = max(best, window)
    return best / k`, ref: c`def find_max_average(nums, k):
    return max(sum(nums[i:i + k]) for i in range(len(nums) - k + 1)) / k`, gen: '(lambda a: (a, R.randint(1, len(a))))(rand_list(R, R.randint(1, 12)))', cases: '[([-13, 11, 12, 7, -9, -2, 20, -6, 7, -20], 8), ([-19, 7, -8, 1, -8], 5)]' }),
  fn({ en: 'Return the maximum number of vowels in any substring of `s` of length k.', hi: '`s` ki lambai k wali kisi bhi substring mein vowels ki maximum ginti.', sig: 'max_vowels(s, k)',
    sol: c`def max_vowels(s, k):
    vowels = set("aeiou")
    count = sum(ch in vowels for ch in s[:k])
    best = count
    for r in range(k, len(s)):
        count += (s[r] in vowels) - (s[r - k] in vowels)
        best = max(best, count)
    return best`, ref: c`def max_vowels(s, k):
    return max(sum(ch in "aeiou" for ch in s[i:i + k]) for i in range(len(s) - k + 1))`, gen: '(lambda w: (w, R.randint(1, len(w))))(rand_str(R, R.randint(1, 12), "abeiu"))', ex: ['max_vowels(\'eeeeuuiaibau\', 11) == 10', 'max_vowels(\'aeebuubbuuue\', 10) == 7'] }),
  fn({ en: 'Count subarrays of size k whose average is ≥ threshold (compare the sum with k · threshold to avoid floats).', hi: 'Size k ke wo subarrays gino jinka average ≥ threshold ho (floats se bachne ke liye jod ko k · threshold se compare karo).', sig: 'num_of_subarrays(arr, k, threshold)',
    sol: c`def num_of_subarrays(arr, k, threshold):
    need = k * threshold
    window = sum(arr[:k])
    count = int(window >= need)
    for r in range(k, len(arr)):
        window += arr[r] - arr[r - k]
        count += window >= need
    return count`, ref: c`def num_of_subarrays(arr, k, threshold):
    return sum(1 for i in range(len(arr) - k + 1) if sum(arr[i:i + k]) >= k * threshold)`, gen: '(lambda a: (a, R.randint(1, len(a)), R.randint(0, 8)))(rand_list(R, R.randint(1, 12), lo=0, hi=10))', ex: ['num_of_subarrays([10, 10, 4, 7, 3, 4, 9, 4, 2, 8, 1, 10], 6, 5) == 5', 'num_of_subarrays([4, 10, 3, 5, 6, 0], 6, 2) == 1'] }),
  fn({ en: 'avgs[i] is the integer (floor) average of nums[i − k..i + k], or −1 if that range doesn\'t fit inside the list. Return avgs in O(n).', hi: 'avgs[i], nums[i − k..i + k] ka integer (floor) average hai, ya −1 agar wo range list ke andar na aaye. avgs O(n) mein return karo.', sig: 'get_averages(nums, k)',
    sol: c`def get_averages(nums, k):
    n, size = len(nums), 2 * k + 1
    out = [-1] * n
    if size > n:
        return out
    window = sum(nums[:size])
    out[k] = window // size
    for r in range(size, n):
        window += nums[r] - nums[r - size]
        out[r - k] = window // size
    return out`, ref: c`def get_averages(nums, k):
    n = len(nums)
    return [sum(nums[i - k:i + k + 1]) // (2 * k + 1) if i - k >= 0 and i + k < n else -1 for i in range(n)]`, gen: '(rand_list(R, R.randint(1, 12), lo=0, hi=20), R.randint(0, 4))', ex: ['get_averages([13, 14, 1, 17, 2, 17], 1) == [-1, 9, 10, 6, 12, -1]', 'get_averages([8, 10, 16], 4) == [-1, -1, -1]'] }),
  fn({ en: '`blocks` has "W" and "B". Return the minimum number of W→B recolourings needed to get k consecutive black blocks (= the fewest W in any window of size k).', hi: '`blocks` mein "W" aur "B" hain. k lagaatar kaale blocks paane ke liye kam se kam W→B recolour (= size k ki kisi window mein sabse kam W).', sig: 'minimum_recolors(blocks, k)',
    sol: c`def minimum_recolors(blocks, k):
    whites = blocks[:k].count("W")
    best = whites
    for r in range(k, len(blocks)):
        whites += (blocks[r] == "W") - (blocks[r - k] == "W")
        best = min(best, whites)
    return best`, gen: '(lambda w: (w, R.randint(1, len(w))))(rand_str(R, R.randint(1, 12), "WB"))', ex: ['minimum_recolors(\'BWBWWBBBBBWW\', 10) == 3', 'minimum_recolors(\'BWBWBBBBBWWB\', 12) == 4'] }),
  fn({ en: 'Count substrings of length 3 whose three characters are all different.', hi: 'Lambai 3 ki wo substrings gino jinke teeno characters alag hon.', sig: 'count_good_substrings(s)', one: true,
    sol: c`def count_good_substrings(s):
    return sum(1 for i in range(len(s) - 2) if len({s[i], s[i + 1], s[i + 2]}) == 3)`, gen: 'rand_str(R, R.randint(0, 12), "abcd")', ex: ['count_good_substrings(\'abadadcdacdd\') == 5', 'count_good_substrings(\'dbbadaabcccb\') == 2'] }),
  fn({ en: 'customers[i] arrive in minute i; if grumpy[i] == 1 they are unhappy. Using a secret technique once, the owner is not grumpy for `minutes` consecutive minutes. Return the maximum number of satisfied customers: always-happy ones plus the best window of rescued ones.', hi: 'customers[i] minute i mein aate hain; agar grumpy[i] == 1 to wo naraaz hain. Ek secret technique ek baar use karke owner `minutes` lagaatar minute grumpy nahi rehta. Maximum satisfied customers: hamesha khush wale plus bachaaye gayon ki sabse acchi window.', sig: 'max_satisfied(customers, grumpy, minutes)',
    sol: c`def max_satisfied(customers, grumpy, minutes):
    base = sum(c for c, g in zip(customers, grumpy) if g == 0)
    extra = best = 0
    for r in range(len(customers)):
        if grumpy[r]:
            extra += customers[r]
        if r >= minutes and grumpy[r - minutes]:
            extra -= customers[r - minutes]
        best = max(best, extra)
    return base + best`, ref: c`def max_satisfied(customers, grumpy, minutes):
    n = len(customers)
    best = 0
    for s in range(max(1, n - minutes + 1)):
        best = max(best, sum(c for i, (c, g) in enumerate(zip(customers, grumpy)) if g == 0 or s <= i < s + minutes))
    return best`, gen: '(lambda n: ([R.randint(0, 9) for _ in range(n)], [R.randint(0, 1) for _ in range(n)], R.randint(1, n)))(R.randint(1, 10))', ex: ['max_satisfied([5, 2, 0, 1, 6, 8, 8], [0, 0, 1, 0, 1, 0, 0], 3) == 30', 'max_satisfied([2, 6, 6], [0, 1, 0], 1) == 14'] }),
  fn({ en: 'Take exactly k cards, each from the left or right end of the row. Return the maximum total. (Equivalently, leave a contiguous window of n − k cards with the minimum sum.)', hi: 'Bilkul k cards lo, har ek row ke left ya right sire se. Maximum kul jod return karo. (Barabar baat: n − k cards ki lagaatar window chhodo jiska jod sabse kam ho.)', sig: 'max_score_cards(card_points, k)',
    sol: c`def max_score_cards(card_points, k):
    n = len(card_points)
    size = n - k
    window = sum(card_points[:size])
    lowest = window
    for r in range(size, n):
        window += card_points[r] - card_points[r - size]
        lowest = min(lowest, window)
    return sum(card_points) - lowest`, ref: c`def max_score_cards(card_points, k):
    return max(sum(card_points[:i]) + sum(card_points[len(card_points) - (k - i):]) for i in range(k + 1))`, gen: '(lambda a: (a, R.randint(1, len(a))))(rand_list(R, R.randint(1, 10), lo=1, hi=20))', ex: ['max_score_cards([15, 14, 12, 6, 6, 12, 19, 20, 17, 8], 10) == 129', 'max_score_cards([6, 3, 9, 18, 15, 19], 6) == 70'] }),
  fn({ en: 'Return the maximum sum of a length-k subarray whose elements are all distinct (0 if none). Keep a count dictionary of the window.', hi: 'Lambai k ke us subarray ka maximum jod jiske saare elements alag hon (koi na ho to 0). Window ki count dictionary rakho.', sig: 'max_distinct_sum_k(nums, k)',
    sol: c`from collections import defaultdict

def max_distinct_sum_k(nums, k):
    count = defaultdict(int)
    window = best = 0
    for r, x in enumerate(nums):
        count[x] += 1
        window += x
        if r >= k:
            y = nums[r - k]
            count[y] -= 1
            if count[y] == 0:
                del count[y]
            window -= y
        if r >= k - 1 and len(count) == k:
            best = max(best, window)
    return best`, ref: c`def max_distinct_sum_k(nums, k):
    return max([sum(nums[i:i + k]) for i in range(len(nums) - k + 1) if len(set(nums[i:i + k])) == k], default=0)`, gen: '(lambda a: (a, R.randint(1, len(a))))(rand_list(R, R.randint(1, 12), lo=1, hi=6))', ex: ['max_distinct_sum_k([3, 6, 4, 6, 4, 3, 5, 1, 1, 3, 3, 5], 2) == 10', 'max_distinct_sum_k([4, 6, 1, 2, 2, 2, 4], 4) == 13'] }),
  fn({ en: 'Return `True` if some permutation of `s1` appears as a substring of `s2`. Slide a window of length len(s1) over s2, comparing 26-letter counts.', hi: 'Agar `s1` ki koi permutation `s2` ki substring ke roop mein aaye to `True`. s2 par lambai len(s1) ki window khiskaao, 26-letter counts compare karte hue.', sig: 'check_inclusion(s1, s2)',
    sol: c`def check_inclusion(s1, s2):
    k = len(s1)
    if k > len(s2):
        return False
    need = [0] * 26
    have = [0] * 26
    for ch in s1:
        need[ord(ch) - 97] += 1
    for r, ch in enumerate(s2):
        have[ord(ch) - 97] += 1
        if r >= k:
            have[ord(s2[r - k]) - 97] -= 1
        if have == need:
            return True
    return False`, ref: c`def check_inclusion(s1, s2):
    return any(sorted(s2[i:i + len(s1)]) == sorted(s1) for i in range(len(s2) - len(s1) + 1))`, gen: '(rand_str(R, R.randint(1, 3), "abc"), rand_str(R, R.randint(1, 10), "abc"))', ex: ['check_inclusion(\'abb\', \'cabcbaacaa\') is False', 'check_inclusion(\'bba\', \'aacbbbbbac\') is True'] }),
  fn({ en: 'Return the start indices of all substrings of `s` that are anagrams of `p`, in increasing order.', hi: '`s` ki un saari substrings ke start indices jo `p` ke anagram hon, badhte kram mein.', sig: 'find_anagrams(s, p)',
    sol: c`def find_anagrams(s, p):
    k = len(p)
    need, have = [0] * 26, [0] * 26
    for ch in p:
        need[ord(ch) - 97] += 1
    out = []
    for r, ch in enumerate(s):
        have[ord(ch) - 97] += 1
        if r >= k:
            have[ord(s[r - k]) - 97] -= 1
        if r >= k - 1 and have == need:
            out.append(r - k + 1)
    return out`, ref: c`def find_anagrams(s, p):
    return [i for i in range(len(s) - len(p) + 1) if sorted(s[i:i + len(p)]) == sorted(p)]`, gen: '(rand_str(R, R.randint(1, 12), "ab"), rand_str(R, R.randint(1, 3), "ab"))', ex: ['find_anagrams(\'bbbaaaabaaaa\', \'a\') == [3, 4, 5, 6, 8, 9, 10, 11]', 'find_anagrams(\'babaabba\', \'aba\') == [1, 2, 3]'] }),

  h('Practice: variable windows', 'Practice: variable windows'),
  fn({ en: 'Return the length of the longest substring of `s` without repeating characters, in O(n).', hi: '`s` ki bina dohraaye characters wali sabse lambi substring ki lambai, O(n) mein.', sig: 'length_of_longest_substring(s)', one: true,
    sol: c`def length_of_longest_substring(s):
    last = {}
    left = best = 0
    for right, ch in enumerate(s):
        if ch in last and last[ch] >= left:
            left = last[ch] + 1
        last[ch] = right
        best = max(best, right - left + 1)
    return best`, ref: c`def length_of_longest_substring(s):
    return max([j - i for i in range(len(s)) for j in range(i + 1, len(s) + 1) if len(set(s[i:j])) == j - i], default=0)`, gen: 'rand_str(R, R.randint(0, 12), "abcd")', big: '"".join(R.choice("abcdefghijklmnopqrstuvwxyz") for _ in range(200000))', limit: 2, ex: ['length_of_longest_substring(\'cabaacdccaad\') == 3', 'length_of_longest_substring(\'ddcbcdacbaba\') == 4'] }),
  fn({ en: 'All numbers are positive. Return the length of the shortest subarray with sum ≥ target, or 0 if none.', hi: 'Saare numbers positive. Jod ≥ target wale sabse chhote subarray ki lambai, ya 0 agar koi nahi.', sig: 'min_subarray_len(target, nums)',
    sol: c`def min_subarray_len(target, nums):
    left = window = 0
    best = len(nums) + 1
    for right, x in enumerate(nums):
        window += x
        while window >= target:
            best = min(best, right - left + 1)
            window -= nums[left]
            left += 1
    return best if best <= len(nums) else 0`, ref: c`def min_subarray_len(target, nums):
    n = len(nums)
    return min([j - i for i in range(n) for j in range(i + 1, n + 1) if sum(nums[i:j]) >= target], default=0)`, gen: '(R.randint(1, 30), rand_list(R, lo=1, hi=8))', big: '(10**6, [R.randint(1, 100) for _ in range(200000)])', limit: 2, ex: ['min_subarray_len(11, [6, 4, 8, 6, 8, 3, 6, 4, 7, 7]) == 2', 'min_subarray_len(24, [4, 5, 8, 1, 8, 3, 6]) == 5'] }),
  fn({ en: 'Return the longest run of 1s in the binary list if you may flip at most k zeros (window with at most k zeros).', hi: 'Binary list mein 1s ki sabse lambi line agar zyada se zyada k zeros palat sako (zyada se zyada k zeros wali window).', sig: 'longest_ones(nums, k)',
    sol: c`def longest_ones(nums, k):
    left = zeros = best = 0
    for right, x in enumerate(nums):
        zeros += x == 0
        while zeros > k:
            zeros -= nums[left] == 0
            left += 1
        best = max(best, right - left + 1)
    return best`, ref: c`def longest_ones(nums, k):
    n = len(nums)
    return max([j - i for i in range(n) for j in range(i, n + 1) if nums[i:j].count(0) <= k], default=0)`, gen: '([R.randint(0, 1) for _ in range(R.randint(0, 12))], R.randint(0, 3))', ex: ['longest_ones([0, 0, 1, 0, 1, 1, 0, 1, 1, 0, 1, 1], 3) == 10', 'longest_ones([1, 0, 0, 0, 0, 0, 1], 3) == 4'] }),
  fn({ en: 'You must delete exactly one element. Return the length of the longest subarray of only 1s afterwards (window with at most one zero, minus one).', hi: 'Bilkul ek element hataana zaroori hai. Uske baad sirf 1s wale sabse lambe subarray ki lambai (zyada se zyada ek zero wali window, minus ek).', sig: 'longest_subarray_after_delete(nums)', one: true,
    sol: c`def longest_subarray_after_delete(nums):
    left = zeros = best = 0
    for right, x in enumerate(nums):
        zeros += x == 0
        while zeros > 1:
            zeros -= nums[left] == 0
            left += 1
        best = max(best, right - left)       # one element is deleted
    return best`, ref: c`def longest_subarray_after_delete(nums):
    best = 0
    for d in range(len(nums)):
        rest = nums[:d] + nums[d + 1:]
        run = 0
        for x in rest:
            run = run + 1 if x == 1 else 0
            best = max(best, run)
    return best`, gen: '[R.randint(0, 1) for _ in range(R.randint(1, 12))]', ex: ['longest_subarray_after_delete([0, 1, 0, 0, 0, 1, 0, 1, 0, 0, 0, 1]) == 2', 'longest_subarray_after_delete([0, 0, 0, 1, 0, 0, 1, 0]) == 1'] }),
  fn({ en: 'You may replace at most k characters of `s`. Return the length of the longest substring of one repeated letter you can get. A window is fine while (length − count of its most common letter) ≤ k.', hi: '`s` ke zyada se zyada k characters badal sakte ho. Ek hi letter dohraane wali sabse lambi substring ki lambai. Window tab tak theek hai jab (lambai − sabse aam letter ki ginti) ≤ k.', sig: 'character_replacement(s, k)',
    sol: c`def character_replacement(s, k):
    count = {}
    left = top = best = 0
    for right, ch in enumerate(s):
        count[ch] = count.get(ch, 0) + 1
        top = max(top, count[ch])
        while right - left + 1 - top > k:
            count[s[left]] -= 1
            left += 1
        best = max(best, right - left + 1)
    return best`, ref: c`from collections import Counter

def character_replacement(s, k):
    n = len(s)
    return max([j - i for i in range(n) for j in range(i + 1, n + 1) if (j - i) - max(Counter(s[i:j]).values()) <= k], default=0)`, gen: '(rand_str(R, R.randint(1, 12), "AB"), R.randint(0, 3))', ex: ['character_replacement(\'ABAABAAAABAB\', 3) == 11', 'character_replacement(\'ABBAAABBBAAA\', 2) == 6'] }),
  fn({ en: '`answer_key` has "T" and "F". Changing at most k answers, return the maximum number of consecutive equal answers. (Best of: window with ≤ k Fs, window with ≤ k Ts.)', hi: '`answer_key` mein "T" aur "F" hain. Zyada se zyada k answers badalkar lagaatar barabar answers ki maximum ginti. (Inme sabse accha: ≤ k F wali window, ≤ k T wali window.)', sig: 'max_consecutive_answers(answer_key, k)',
    sol: c`def max_consecutive_answers(answer_key, k):
    def longest(bad):
        left = count = best = 0
        for right, ch in enumerate(answer_key):
            count += ch == bad
            while count > k:
                count -= answer_key[left] == bad
                left += 1
            best = max(best, right - left + 1)
        return best
    return max(longest("T"), longest("F"))`, gen: '(rand_str(R, R.randint(1, 12), "TF"), R.randint(1, 3))', ex: ['max_consecutive_answers(\'FFFFFFFTTFTF\', 3) == 12', 'max_consecutive_answers(\'TTFFTFFTFFFT\', 3) == 10'] }),
  fn({ en: 'Trees in a row bear fruit types `fruits[i]`. With two baskets (each holds one type), picking from consecutive trees, return the maximum fruits you can collect (longest window with at most 2 distinct values).', hi: 'Line mein ped `fruits[i]` type ke fal dete hain. Do tokriyon (har ek ek type) ke saath, lagaatar pedon se todte hue, maximum fal (zyada se zyada 2 distinct values wali sabse lambi window).', sig: 'total_fruit(fruits)', one: true,
    sol: c`def total_fruit(fruits):
    count = {}
    left = best = 0
    for right, f in enumerate(fruits):
        count[f] = count.get(f, 0) + 1
        while len(count) > 2:
            g = fruits[left]
            count[g] -= 1
            if count[g] == 0:
                del count[g]
            left += 1
        best = max(best, right - left + 1)
    return best`, ref: c`def total_fruit(fruits):
    n = len(fruits)
    return max([j - i for i in range(n) for j in range(i + 1, n + 1) if len(set(fruits[i:j])) <= 2], default=0)`, gen: 'rand_list(R, R.randint(1, 12), lo=0, hi=3)', ex: ['total_fruit([2, 2, 1, 1, 1, 1, 1, 1, 3, 1, 1, 2]) == 9', 'total_fruit([2, 3, 0, 0, 1, 2, 1, 3]) == 3'] }),
  fn({ en: 'Return the length of the longest substring of `s` with at most k distinct characters.', hi: '`s` ki zyada se zyada k distinct characters wali sabse lambi substring ki lambai.', sig: 'longest_k_distinct(s, k)',
    sol: c`def longest_k_distinct(s, k):
    count = {}
    left = best = 0
    for right, ch in enumerate(s):
        count[ch] = count.get(ch, 0) + 1
        while len(count) > k:
            count[s[left]] -= 1
            if count[s[left]] == 0:
                del count[s[left]]
            left += 1
        best = max(best, right - left + 1)
    return best`, ref: c`def longest_k_distinct(s, k):
    n = len(s)
    return max([j - i for i in range(n) for j in range(i, n + 1) if len(set(s[i:j])) <= k], default=0)`, gen: '(rand_str(R, R.randint(0, 12), "abcd"), R.randint(0, 3))', ex: ['longest_k_distinct(\'dbbaadaabdad\', 3) == 12', 'longest_k_distinct(\'dbaddcccadac\', 3) == 10'] }),
  fn({ en: 'All numbers are positive. Count the contiguous subarrays whose product is strictly less than k.', hi: 'Saare numbers positive. Wo lagaatar subarrays gino jinka guna k se strictly kam ho.', sig: 'num_subarray_product_less(nums, k)',
    sol: c`def num_subarray_product_less(nums, k):
    if k <= 1:
        return 0
    prod = 1
    left = count = 0
    for right, x in enumerate(nums):
        prod *= x
        while prod >= k:
            prod //= nums[left]
            left += 1
        count += right - left + 1
    return count`, ref: c`import math

def num_subarray_product_less(nums, k):
    n = len(nums)
    return sum(1 for i in range(n) for j in range(i + 1, n + 1) if math.prod(nums[i:j]) < k)`, gen: '(rand_list(R, lo=1, hi=6), R.randint(0, 40))', ex: ['num_subarray_product_less([5, 3, 3, 6, 1, 4, 5, 3, 1, 4], 31) == 24', 'num_subarray_product_less([6, 4, 6, 1, 1, 5, 4], 8) == 12'] }),
  fn({ en: 'Count subarrays with **exactly** k distinct integers using atMost(k) − atMost(k − 1).', hi: '**Bilkul** k distinct integers wale subarrays atMost(k) − atMost(k − 1) se gino.', sig: 'subarrays_with_k_distinct(nums, k)',
    sol: c`def subarrays_with_k_distinct(nums, k):
    def at_most(m):
        count = {}
        left = total = 0
        for right, x in enumerate(nums):
            count[x] = count.get(x, 0) + 1
            while len(count) > m:
                y = nums[left]
                count[y] -= 1
                if count[y] == 0:
                    del count[y]
                left += 1
            total += right - left + 1
        return total
    return at_most(k) - at_most(k - 1)`, ref: c`def subarrays_with_k_distinct(nums, k):
    n = len(nums)
    return sum(1 for i in range(n) for j in range(i + 1, n + 1) if len(set(nums[i:j])) == k)`, gen: '(rand_list(R, R.randint(1, 10), lo=1, hi=4), R.randint(1, 3))', big: '([R.randint(1, 50) for _ in range(100000)], 10)', limit: 3, ex: ['subarrays_with_k_distinct([4, 3, 4, 1, 2, 3, 1, 2, 3, 2], 1) == 10', 'subarrays_with_k_distinct([2, 3, 2, 2, 2, 1, 2], 2) == 14'] }),
  fn({ en: 'In the binary list `nums`, count subarrays whose sum is exactly `goal` (use atMost(goal) − atMost(goal − 1)).', hi: 'Binary list `nums` mein wo subarrays gino jinka jod bilkul `goal` ho (atMost(goal) − atMost(goal − 1) use karo).', sig: 'num_subarrays_with_sum(nums, goal)',
    sol: c`def num_subarrays_with_sum(nums, goal):
    def at_most(g):
        if g < 0:
            return 0
        left = window = total = 0
        for right, x in enumerate(nums):
            window += x
            while window > g:
                window -= nums[left]
                left += 1
            total += right - left + 1
        return total
    return at_most(goal) - at_most(goal - 1)`, ref: c`def num_subarrays_with_sum(nums, goal):
    n = len(nums)
    return sum(1 for i in range(n) for j in range(i + 1, n + 1) if sum(nums[i:j]) == goal)`, gen: '([R.randint(0, 1) for _ in range(R.randint(1, 12))], R.randint(0, 4))', ex: ['num_subarrays_with_sum([1, 1, 0, 0, 1, 1, 0, 1, 0, 0, 1, 0], 4) == 11', 'num_subarrays_with_sum([1, 0, 0, 1, 1, 0, 0], 2) == 10'] }),
  fn({ en: 'A subarray is "nice" if it contains exactly k odd numbers. Count the nice subarrays.', hi: 'Subarray "nice" hai agar usme bilkul k odd numbers hon. Nice subarrays gino.', sig: 'number_of_nice_subarrays(nums, k)',
    sol: c`def number_of_nice_subarrays(nums, k):
    def at_most(m):
        left = odd = total = 0
        for right, x in enumerate(nums):
            odd += x % 2
            while odd > m:
                odd -= nums[left] % 2
                left += 1
            total += right - left + 1
        return total
    return at_most(k) - at_most(k - 1)`, ref: c`def number_of_nice_subarrays(nums, k):
    n = len(nums)
    return sum(1 for i in range(n) for j in range(i + 1, n + 1) if sum(x % 2 for x in nums[i:j]) == k)`, gen: '(rand_list(R, R.randint(1, 12), lo=1, hi=9), R.randint(1, 3))', ex: ['number_of_nice_subarrays([3, 9, 4, 7, 6, 1, 9, 4, 5, 9, 5, 6], 3) == 14', 'number_of_nice_subarrays([8, 4, 4, 2, 3, 1, 4], 2) == 10'] }),
  fn({ en: 'Each operation removes the leftmost or rightmost element and subtracts it from x. Return the minimum operations to make x exactly 0, or −1. (All positive: find the longest middle window with sum = total − x.)', hi: 'Har operation sabse left ya sabse right element hata kar x se ghatata hai. x ko bilkul 0 karne ke kam se kam operations, ya −1. (Sab positive: jod = total − x wali sabse lambi beech ki window dhoondho.)', sig: 'min_operations_to_zero(nums, x)',
    sol: c`def min_operations_to_zero(nums, x):
    need = sum(nums) - x
    if need < 0:
        return -1
    left = window = 0
    longest = -1
    for right, v in enumerate(nums):
        window += v
        while window > need:
            window -= nums[left]
            left += 1
        if window == need:
            longest = max(longest, right - left + 1)
    return -1 if longest == -1 else len(nums) - longest`, ref: c`def min_operations_to_zero(nums, x):
    n = len(nums)
    best = -1
    for a in range(n + 1):
        for b in range(n - a + 1):
            if sum(nums[:a]) + sum(nums[n - b:]) == x and (best == -1 or a + b < best):
                best = a + b
    return best`, gen: '(rand_list(R, R.randint(1, 8), lo=1, hi=6), R.randint(1, 20))', ex: ['min_operations_to_zero([4, 5, 3, 6, 3, 4, 2, 5], 12) == 3', 'min_operations_to_zero([5, 1, 1, 3, 2, 6, 2], 17) == 6'] }),
  fn({ en: 'Changing s[i] to t[i] costs |ord(s[i]) − ord(t[i])|. With total budget `max_cost`, return the longest substring of s you can turn into the matching substring of t.', hi: 's[i] ko t[i] banane ki keemat |ord(s[i]) − ord(t[i])|. Kul budget `max_cost` ke saath s ki sabse lambi substring jo t ki milti substring ban sake.', sig: 'equal_substring(s, t, max_cost)',
    sol: c`def equal_substring(s, t, max_cost):
    left = cost = best = 0
    for right in range(len(s)):
        cost += abs(ord(s[right]) - ord(t[right]))
        while cost > max_cost:
            cost -= abs(ord(s[left]) - ord(t[left]))
            left += 1
        best = max(best, right - left + 1)
    return best`, gen: '(lambda n: (rand_str(R, n, "abcz"), rand_str(R, n, "abcz"), R.randint(0, 30)))(R.randint(1, 10))', ex: ['equal_substring(\'aczbabccab\', \'bczcaabbaa\', 24) == 10', 'equal_substring(\'czzcazbb\', \'cczacaaz\', 1) == 1'] }),
  fn({ en: 'In one operation you may add 1 to any element. With at most k operations, return the maximum possible frequency of one value. Sort; a window can be raised to its right end if right_value · length − window_sum ≤ k.', hi: 'Ek operation mein kisi element mein 1 jod sakte ho. Zyada se zyada k operations ke saath ek value ki maximum sambhav frequency. Sort karo; window ko uske right end tak uthaaya ja sakta hai agar right_value · lambai − window_sum ≤ k.', sig: 'max_frequency(nums, k)',
    sol: c`def max_frequency(nums, k):
    a = sorted(nums)
    left = window = best = 0
    for right, x in enumerate(a):
        window += x
        while x * (right - left + 1) - window > k:
            window -= a[left]
            left += 1
        best = max(best, right - left + 1)
    return best`, ref: c`def max_frequency(nums, k):
    a = sorted(nums)
    best = 0
    for j in range(len(a)):
        for i in range(j + 1):
            if a[j] * (j - i + 1) - sum(a[i:j + 1]) <= k:
                best = max(best, j - i + 1)
                break
    return best`, gen: '(rand_list(R, R.randint(1, 10), lo=1, hi=10), R.randint(0, 10))', ex: ['max_frequency([9, 10, 2, 10, 9, 1, 2, 10, 4, 6], 10) == 6', 'max_frequency([9, 6, 5, 3, 4, 9, 9], 10) == 5'] }),
  fn({ en: 'Return the length of the longest subarray in which every value appears at most k times.', hi: 'Us sabse lambe subarray ki lambai jisme har value zyada se zyada k baar aaye.', sig: 'max_subarray_k_freq(nums, k)',
    sol: c`def max_subarray_k_freq(nums, k):
    count = {}
    left = best = 0
    for right, x in enumerate(nums):
        count[x] = count.get(x, 0) + 1
        while count[x] > k:
            count[nums[left]] -= 1
            left += 1
        best = max(best, right - left + 1)
    return best`, ref: c`from collections import Counter

def max_subarray_k_freq(nums, k):
    n = len(nums)
    return max(j - i for i in range(n) for j in range(i + 1, n + 1) if max(Counter(nums[i:j]).values()) <= k)`, gen: '(rand_list(R, R.randint(1, 10), lo=1, hi=3), R.randint(1, 3))', ex: ['max_subarray_k_freq([3, 2, 3, 2, 2, 1, 1, 2, 3, 3], 2) == 6', 'max_subarray_k_freq([3, 1, 1, 2, 1, 1, 3], 2) == 4'] }),
  fn({ en: 'Return the shortest substring of `s` that contains every character of `t` (with multiplicity), or "" if none. The answer is unique when it exists. Track how many required characters are still missing.', hi: '`s` ki sabse chhoti substring jisme `t` ka har character (ginti samet) ho, ya "" agar koi nahi. Jawab ho to unique hai. Gino kitne zaroori characters abhi bhi gaayab hain.', sig: 'min_window(s, t)',
    sol: c`from collections import Counter

def min_window(s, t):
    need = Counter(t)
    missing = len(t)
    left = 0
    best = (float("inf"), 0, 0)
    for right, ch in enumerate(s):
        if need[ch] > 0:
            missing -= 1
        need[ch] -= 1
        while missing == 0:                 # window is valid: try to shrink
            if right - left + 1 < best[0]:
                best = (right - left + 1, left, right + 1)
            need[s[left]] += 1
            if need[s[left]] > 0:
                missing += 1
            left += 1
    return s[best[1]:best[2]] if best[0] != float("inf") else ""`, ref: c`from collections import Counter

def min_window(s, t):
    need = Counter(t)
    best = ""
    for i in range(len(s)):
        for j in range(i + 1, len(s) + 1):
            if not need - Counter(s[i:j]):
                if best == "" or j - i < len(best):
                    best = s[i:j]
                break
    return best`, gen: '(rand_str(R, R.randint(1, 12), "abc"), rand_str(R, R.randint(1, 3), "abc"))', mode: 'lambda g, w, a: g == w == "" or isinstance(g, str) and len(g) == len(w) and g in a[0] and not __import__("collections").Counter(a[1]) - __import__("collections").Counter(g)', cases: '[(\'bbcabccacbba\', \'aac\'), (\'caabbacabc\', \'aaa\')]' }),
  fn({ en: '`words` all have the same length L. Return all start indices (increasing) of substrings of `s` that are a concatenation of every word exactly once, in any order.', hi: '`words` sab same lambai L ke hain. `s` ki un substrings ke saare start indices (badhte kram) jo har word ko bilkul ek baar, kisi bhi kram mein, jodkar bani hon.', sig: 'find_substring(s, words)',
    sol: c`from collections import Counter

def find_substring(s, words):
    L, k = len(words[0]), len(words)
    need = Counter(words)
    out = []
    for offset in range(L):                 # one sliding window per alignment
        left = offset
        seen = Counter()
        used = 0
        for right in range(offset, len(s) - L + 1, L):
            w = s[right:right + L]
            if w not in need:
                seen.clear()
                used = 0
                left = right + L
                continue
            seen[w] += 1
            used += 1
            while seen[w] > need[w]:
                seen[s[left:left + L]] -= 1
                used -= 1
                left += L
            if used == k:
                out.append(left)
                seen[s[left:left + L]] -= 1
                used -= 1
                left += L
    return sorted(out)`, ref: c`from collections import Counter

def find_substring(s, words):
    L, k = len(words[0]), len(words)
    need = Counter(words)
    return [i for i in range(len(s) - L * k + 1) if Counter(s[i + j * L:i + (j + 1) * L] for j in range(k)) == need]`, gen: '(lambda ws: ("".join(R.choice(ws + [rand_str(R, len(ws[0]), "ab")]) for _ in range(R.randint(0, 6))), ws))([rand_str(R, 2, "ab") for _ in range(R.randint(1, 3))])', ex: ['find_substring(\'baaaabaaaaaa\', [\'aa\']) == [1, 2, 3, 6, 7, 8, 9, 10]', 'find_substring(\'aa\', [\'ab\', \'aa\', \'ab\']) == []'] }),
  fn({ en: 'The score of a subarray is (its sum) × (its length). All numbers are positive. Count subarrays with score strictly less than k.', hi: 'Subarray ka score (uska jod) × (uski lambai) hai. Saare numbers positive. Score k se strictly kam wale subarrays gino.', sig: 'count_score_less(nums, k)',
    sol: c`def count_score_less(nums, k):
    left = window = count = 0
    for right, x in enumerate(nums):
        window += x
        while window * (right - left + 1) >= k:
            window -= nums[left]
            left += 1
        count += right - left + 1
    return count`, ref: c`def count_score_less(nums, k):
    n = len(nums)
    return sum(1 for i in range(n) for j in range(i + 1, n + 1) if sum(nums[i:j]) * (j - i) < k)`, gen: '(rand_list(R, R.randint(1, 10), lo=1, hi=6), R.randint(1, 60))', ex: ['count_score_less([4, 2, 4, 1, 4, 6, 5, 1, 3, 6], 48) == 29', 'count_score_less([4, 5, 5, 4, 3, 4, 2], 13) == 8'] }),
);
