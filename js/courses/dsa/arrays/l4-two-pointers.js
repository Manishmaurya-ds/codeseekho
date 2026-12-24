// DSA › Arrays › 4. Two pointers. Replaces the old short lesson with the same id. Original lesson for CodeSeekho.
import { c, p, h, tip, warn, ex, show, quiz, mcq, out, fn, lesson } from '../kit.js';

export default lesson('arrays-two-pointers', 'Two pointers: opposite ends, same direction, two sequences', 'Two pointers: aamne-saamne, ek hi disha, do sequences',
  p(`The **two-pointer** technique keeps two indices into the data and moves them according to a rule, so that a problem that looks like "check every pair" (O(n²)) is solved in a single O(n) sweep. It comes in three shapes:

1. **Opposite ends** (on a sorted array or a string): \`i = 0\`, \`j = n − 1\`, move them towards each other. Pair sums, palindromes, "container with most water", trapping rain water.
2. **Same direction** (a slow and a fast pointer): the fast pointer reads, the slow pointer writes or marks the start of a window. Removing items in place, deduplicating, comparing with backspaces, and (next lesson) sliding windows.
3. **Two sequences**: one pointer in each of two sorted lists, advancing the smaller one. Merging, intersections, "is s a subsequence of t".

**Why it is correct** (the part interviewers ask about): in a sorted array with \`nums[i] + nums[j] < target\`, *every* pair (i, k) with k ≤ j is also too small, so index i can never be part of an answer and we safely do \`i += 1\`. Each move throws away a whole row or column of pairs, which is why n moves are enough. Always be ready to explain what each move discards.`,
    `**Two-pointer** technique data mein do indices rakhti hai aur unhe ek niyam se chalaati hai, taaki "har jodi check karo" (O(n²)) jaisa dikhne wala problem ek O(n) sweep mein hal ho. Iske teen roop hain:

1. **Aamne-saamne sire** (sorted array ya string par): \`i = 0\`, \`j = n − 1\`, ek doosre ki taraf chalao. Pair sums, palindromes, "container with most water", trapping rain water.
2. **Ek hi disha** (slow aur fast pointer): fast pointer padhta hai, slow pointer likhta hai ya window ki shuruaat batata hai. In-place items hataana, duplicates hataana, backspace ke saath compare, aur (agla lesson) sliding windows.
3. **Do sequences**: do sorted lists mein ek-ek pointer, chhote wala aage badhao. Merging, intersections, "kya s, t ki subsequence hai".

**Ye sahi kyun hai** (interviewers yahi poochhte hain): sorted array mein agar \`nums[i] + nums[j] < target\`, to *har* jodi (i, k) jahan k ≤ j bhi chhoti hai, isliye index i kabhi jawab ka hissa nahi ho sakta aur hum aaram se \`i += 1\` karte hain. Har kadam jodiyon ki poori row ya column phenk deta hai, isiliye n kadam kaafi hain. Hamesha bata sako ki har kadam kya phenk raha hai.`),

  h('Opposite ends on a sorted array', 'Sorted array par aamne-saamne'),
  ex('Pair with a given sum', 'Diye jod wali jodi', c`def pair_sum(nums, target):        # nums is sorted
    i, j = 0, len(nums) - 1
    while i < j:
        s = nums[i] + nums[j]
        if s == target:
            return i, j
        if s < target:
            i += 1      # nums[i] + anything at or left of j is too small: drop i
        else:
            j -= 1      # nums[j] + anything at or right of i is too big: drop j
    return None

print(pair_sum([1, 3, 4, 6, 8, 11], 10))
print(pair_sum([1, 3, 4, 6, 8, 11], 2))`,
    `- 1 + 11 = 12 > 10, so 11 is too big with every remaining partner: j moves left. 1 + 8 = 9 < 10, so 1 is too small with every remaining partner: i moves right. 3 + 8 = 11 > 10 → j left; 3 + 6 = 9 → i right; 4 + 6 = 10 found at (2, 3).
- At most n − 1 moves, O(1) extra space. Compare with the hash-set solution for unsorted input (O(n) space).`,
    `- 1 + 11 = 12 > 10, isliye 11 har bache partner ke saath bada hai: j left. 1 + 8 = 9 < 10, isliye 1 har bache partner ke saath chhota hai: i right. 3 + 8 = 11 > 10 → j left; 3 + 6 = 9 → i right; 4 + 6 = 10 (2, 3) par mila.
- Zyada se zyada n − 1 kadam, O(1) extra space. Unsorted input ke hash-set solution (O(n) space) se tulna karo.`),
  ex('3Sum: fix one, two-pointer the rest', '3Sum: ek fix karo, baaki par two-pointer', c`def three_sum(nums):
    nums = sorted(nums)
    out = []
    for k in range(len(nums) - 2):
        if k and nums[k] == nums[k - 1]:
            continue                        # same first value: same triplets
        i, j = k + 1, len(nums) - 1
        while i < j:
            s = nums[k] + nums[i] + nums[j]
            if s < 0:
                i += 1
            elif s > 0:
                j -= 1
            else:
                out.append([nums[k], nums[i], nums[j]])
                i += 1
                while i < j and nums[i] == nums[i - 1]:
                    i += 1                  # skip duplicate second values
    return out

print(three_sum([-1, 0, 1, 2, -1, -4]))`,
    `- Sorting costs O(n log n). For each first element we run the pair-sum sweep on the rest: O(n²) total, much better than O(n³).
- Duplicates are skipped at both levels so each distinct triplet appears once: [[-1, -1, 2], [-1, 0, 1]].`,
    `- Sorting O(n log n). Har pehle element ke liye baaki par pair-sum sweep: kul O(n²), O(n³) se kahin behtar.
- Dono levels par duplicates chhode jaate hain taaki har alag triplet ek baar aaye: [[-1, -1, 2], [-1, 0, 1]].`),

  h('Three pointers: the Dutch national flag', 'Teen pointers: Dutch national flag'),
  ex('Sort 0s, 1s and 2s in one pass', '0s, 1s aur 2s ek pass mein sort', c`def sort_colors(a):
    lo, mid, hi = 0, 0, len(a) - 1
    # a[:lo] are 0s, a[lo:mid] are 1s, a[hi+1:] are 2s, a[mid:hi+1] unknown
    while mid <= hi:
        if a[mid] == 0:
            a[lo], a[mid] = a[mid], a[lo]
            lo += 1
            mid += 1
        elif a[mid] == 1:
            mid += 1
        else:
            a[mid], a[hi] = a[hi], a[mid]
            hi -= 1             # don't advance mid: the swapped-in value is unknown

colors = [2, 0, 2, 1, 1, 0]
sort_colors(colors)
print(colors)`,
    `- Four regions are maintained (comment line). Each step shrinks the unknown region by one, so the loop runs n times.
- After swapping a 2 to the back we do **not** move \`mid\`, because the value that came from \`hi\` hasn't been examined yet. This is Dijkstra's classic problem and the heart of 3-way quicksort partitioning.`,
    `- Chaar regions banaye rakhe jaate hain (comment line). Har kadam unknown region ko ek se chhota karta hai, isliye loop n baar chalta hai.
- 2 ko peeche swap karne ke baad \`mid\` **nahi** badhate, kyunki \`hi\` se aayi value abhi dekhi nahi gayi. Ye Dijkstra ka classic problem hai aur 3-way quicksort partitioning ka dil.`),
  tip(`Two pointers on **unsorted** data usually needs a sort first (O(n log n)). If you must return original indices, sort pairs \`(value, index)\` or use a hash map instead.`,
    `**Unsorted** data par two pointers ko aksar pehle sort chahiye (O(n log n)). Agar asli indices return karne hain, \`(value, index)\` jode sort karo ya hash map use karo.`),
  warn(`Watch the loop condition: \`while i < j\` for pairs of distinct positions, \`while i <= j\` when a single middle element must also be processed (like the Dutch flag).`,
    `Loop condition dhyaan se: alag positions ki jodi ke liye \`while i < j\`, aur jab beech ka akela element bhi process karna ho (jaise Dutch flag) to \`while i <= j\`.`),

  quiz(
    mcq('In a sorted array, nums[i] + nums[j] > target. Which move is safe?', 'Sorted array mein nums[i] + nums[j] > target. Kaunsa kadam surakshit hai?', ['j -= 1', 'i += 1', 'i -= 1', 'Both'], 0, 'nums[j] is too big with every partner ≥ i.', 'nums[j] har partner ≥ i ke saath bada hai.'),
    mcq('Time of 3Sum with sorting + two pointers?', 'Sorting + two pointers ke saath 3Sum ka time?', ['O(n²)', 'O(n³)', 'O(n log n)', 'O(n)'], 0, 'n outer choices × O(n) sweep.', 'n bahari vikalp × O(n) sweep.'),
    mcq('Why doesn\'t mid advance after swapping a 2 to the back in the Dutch flag?', 'Dutch flag mein 2 ko peeche swap karne ke baad mid kyun nahi badhta?', [['The new a[mid] is still unexamined', 'Naya a[mid] abhi dekha nahi gaya'], ['It would skip a 0', 'Ek 0 chhoot jaata'], ['To save time', 'Time bachane']], 0, 'It came from the unknown region.', 'Wo unknown region se aaya.'),
    mcq('"Is s a subsequence of t" with two pointers takes…', 'Two pointers se "kya s, t ki subsequence hai" kitna time?', ['O(len(t))', 'O(len(s)·len(t))', 'O(2^len(s))'], 0, 'Each step advances the pointer in t.', 'Har kadam t ka pointer aage badhta hai.'),
    out('s = "racecar"\ni, j = 0, len(s) - 1\nwhile i < j and s[i] == s[j]:\n    i += 1\n    j -= 1\nprint(i >= j, i, j)', 'True 3 3', 'They meet in the middle.', 'Wo beech mein milte hain.'),
    out('a, b = [1, 4, 6], [2, 4, 5, 6]\ni = j = 0\nboth = []\nwhile i < len(a) and j < len(b):\n    if a[i] == b[j]:\n        both.append(a[i]); i += 1; j += 1\n    elif a[i] < b[j]:\n        i += 1\n    else:\n        j += 1\nprint(both)', '[4, 6]', 'Intersection of sorted lists.', 'Sorted lists ka intersection.'),
  ),

  h('Practice: two pointers', 'Practice: two pointers'),
  fn({ en: '`numbers` is sorted. Return the **1-indexed** positions [i, j] (i < j) of the unique pair that adds to `target`, using O(1) extra space.', hi: '`numbers` sorted hai. `target` jodne wali akeli jodi ki **1-indexed** positions [i, j] (i < j) return karo, O(1) extra space mein.', sig: 'two_sum_sorted(numbers, target)', forbid: ['dict', 'set'],
    sol: c`def two_sum_sorted(numbers, target):
    i, j = 0, len(numbers) - 1
    while i < j:
        s = numbers[i] + numbers[j]
        if s == target:
            return [i + 1, j + 1]
        if s < target:
            i += 1
        else:
            j -= 1`, ref: c`def two_sum_sorted(numbers, target):
    for i in range(len(numbers)):
        for j in range(i + 1, len(numbers)):
            if numbers[i] + numbers[j] == target:
                return [i + 1, j + 1]`, gen: '(lambda a: (a, a[0] + a[-1] if len(a) == 2 else (lambda i, j: a[i] + a[j])(*sorted(R.sample(range(len(a)), 2)))))(sorted(R.sample(range(-30, 30), R.randint(2, 9))))', mode: 'lambda g, w, a: isinstance(g, list) and len(g) == 2 and g[0] < g[1] and a[0][g[0] - 1] + a[0][g[1] - 1] == a[1]', cases: '[([-24, -14, -13, 0, 1, 3, 14, 20, 26], 23), ([-10, -9, -3, 7], -3)]' }),
  fn({ en: 'Return `True` if `s` is a palindrome after keeping only letters and digits and ignoring case. Use two pointers that skip other characters (no building a cleaned copy).', hi: 'Agar `s` sirf letters aur digits rakhkar aur case ignore karke palindrome ho to `True`. Doosre characters chhodne wale two pointers use karo (saaf copy mat banao).', sig: 'is_palindrome(s)', one: true, forbid: ['[::-1]', 'reversed', 'join'],
    sol: c`def is_palindrome(s):
    i, j = 0, len(s) - 1
    while i < j:
        if not s[i].isalnum():
            i += 1
        elif not s[j].isalnum():
            j -= 1
        elif s[i].lower() != s[j].lower():
            return False
        else:
            i += 1
            j -= 1
    return True`, ref: c`def is_palindrome(s):
    t = [ch.lower() for ch in s if ch.isalnum()]
    return t == t[::-1]`, gen: 'R.choice([rand_str(R, chars="aAb, ", nmax=10), (lambda w: w + w[::-1])(rand_str(R, chars="ab1 ,", nmax=5))])', ex: ['is_palindrome(\',aa,aA, b,\') is False', 'is_palindrome(\'A,  AA,AAa\') is True'] }),
  fn({ en: 'Reverse the list of characters `s` **in place** with two pointers. Return nothing.', hi: 'Characters ki list `s` ko two pointers se **jagah par** ulta karo. Kuch return mat karo.', sig: 'reverse_string(s)', one: true, mutate: 0, forbid: ['[::-1]', 'reverse', 'reversed'],
    sol: c`def reverse_string(s):
    i, j = 0, len(s) - 1
    while i < j:
        s[i], s[j] = s[j], s[i]
        i += 1
        j -= 1`, ref: c`def reverse_string(s):
    s[:] = s[::-1]`, gen: 'list(rand_str(R, nmax=10))', ex: ['reverse_string([\'c\', \'a\', \'a\', \'a\', \'b\']) == [\'b\', \'a\', \'a\', \'a\', \'c\']', 'reverse_string([\'b\', \'b\', \'a\']) == [\'a\', \'b\', \'b\']'] }),
  fn({ en: 'Reverse only the vowels (a, e, i, o, u, both cases) of `s` and return the new string.', hi: '`s` ke sirf vowels (a, e, i, o, u, dono case) ulte karke nayi string return karo.', sig: 'reverse_vowels(s)', one: true,
    sol: c`def reverse_vowels(s):
    a = list(s)
    vowels = set("aeiouAEIOU")
    i, j = 0, len(a) - 1
    while i < j:
        if a[i] not in vowels:
            i += 1
        elif a[j] not in vowels:
            j -= 1
        else:
            a[i], a[j] = a[j], a[i]
            i += 1
            j -= 1
    return "".join(a)`, ref: c`def reverse_vowels(s):
    v = [ch for ch in s if ch in "aeiouAEIOU"]
    return "".join(v.pop() if ch in "aeiouAEIOU" else ch for ch in s)`, gen: 'rand_str(R, chars="abeIoxU", nmax=12)', ex: ['reverse_vowels(\'ebbbeeaUxaob\') == \'obbbaUaexeeb\'', 'reverse_vowels(\'IeaabeIUIoa\') == \'aoIUbIeaaeI\''] }),
  fn({ en: 'Reverse only the English letters of `s`; every other character stays where it is.', hi: '`s` ke sirf English letters ulte karo; baaki har character apni jagah rahe.', sig: 'reverse_only_letters(s)', one: true,
    sol: c`def reverse_only_letters(s):
    a = list(s)
    i, j = 0, len(a) - 1
    while i < j:
        if not a[i].isalpha():
            i += 1
        elif not a[j].isalpha():
            j -= 1
        else:
            a[i], a[j] = a[j], a[i]
            i += 1
            j -= 1
    return "".join(a)`, ref: c`def reverse_only_letters(s):
    letters = [ch for ch in s if ch.isalpha()]
    return "".join(letters.pop() if ch.isalpha() else ch for ch in s)`, gen: 'rand_str(R, chars="ab-C=1", nmax=12)', ex: ['reverse_only_letters(\'a-bb==1a1C1C\') == \'C-Ca==1b1b1a\'', 'reverse_only_letters(\'1bbC=aC1C1C\') == \'1CCC=aC1b1b\''] }),
  fn({ en: 'Return `True` if `s` is a subsequence of `t` (s\'s letters appear in t in order, not necessarily together).', hi: 'Agar `s`, `t` ki subsequence hai (s ke letters t mein kram se aate hain, saath hona zaroori nahi) to `True`.', sig: 'is_subsequence(s, t)',
    sol: c`def is_subsequence(s, t):
    i = 0
    for ch in t:
        if i < len(s) and s[i] == ch:
            i += 1
    return i == len(s)`, ref: c`def is_subsequence(s, t):
    it = iter(t)
    return all(ch in it for ch in s)`, gen: '(rand_str(R, chars="abc", nmax=4), rand_str(R, chars="abc", nmax=10))', ex: ['is_subsequence(\'abbc\', \'baaaacacca\') is False', 'is_subsequence(\'cbc\', \'bacbcbaaca\') is True'] }),
  fn({ en: 'Return all unique triplets [a, b, c] (each sorted ascending) from `nums` with a + b + c = 0. Any order of triplets is accepted. O(n²).', hi: '`nums` se saare unique triplets [a, b, c] (har ek badhte kram mein) jinka a + b + c = 0. Triplets ka koi bhi kram chalega. O(n²).', sig: 'three_sum(nums)', one: true, mode: 'sorted',
    sol: c`def three_sum(nums):
    nums = sorted(nums)
    out = []
    for k in range(len(nums) - 2):
        if k and nums[k] == nums[k - 1]:
            continue
        i, j = k + 1, len(nums) - 1
        while i < j:
            s = nums[k] + nums[i] + nums[j]
            if s < 0:
                i += 1
            elif s > 0:
                j -= 1
            else:
                out.append([nums[k], nums[i], nums[j]])
                i += 1
                while i < j and nums[i] == nums[i - 1]:
                    i += 1
    return out`, ref: c`from itertools import combinations

def three_sum(nums):
    return [list(t) for t in {tuple(sorted(c)) for c in combinations(nums, 3) if sum(c) == 0}]`, gen: 'rand_list(R, lo=-6, hi=6, nmax=10)', big: '[R.randint(-10**5, 10**5) for _ in range(1500)]', limit: 4, cases: '[[2, -6, 6, 4, -1, -3], [0, -3, -6, 6]]' }),
  fn({ en: 'Return the sum of three numbers in `nums` (length ≥ 3) closest to `target` (the answer is unique). Sort, then fix one and two-pointer the rest.', hi: '`nums` (lambai ≥ 3) ke teen numbers ka wo jod jo `target` ke sabse paas ho (jawab unique). Sort karo, phir ek fix karke baaki par two-pointer.', sig: 'three_sum_closest(nums, target)',
    sol: c`def three_sum_closest(nums, target):
    nums = sorted(nums)
    best = nums[0] + nums[1] + nums[2]
    for k in range(len(nums) - 2):
        i, j = k + 1, len(nums) - 1
        while i < j:
            s = nums[k] + nums[i] + nums[j]
            if abs(s - target) < abs(best - target):
                best = s
            if s < target:
                i += 1
            elif s > target:
                j -= 1
            else:
                return s
    return best`, ref: c`from itertools import combinations

def three_sum_closest(nums, target):
    return min((sum(c) for c in combinations(nums, 3)), key=lambda s: abs(s - target))`, gen: '(rand_list(R, R.randint(3, 8), lo=-10, hi=10), R.randint(-20, 20))', mode: 'lambda g, w, a: abs(g - a[1]) == abs(w - a[1]) and any(sum(c) == g for c in __import__("itertools").combinations(a[0], 3))', cases: '[([-4, 0, -8, -6, -10, -6, -6, -9], -14), ([-1, -5, 10, -9, -3], -8)]' }),
  fn({ en: 'Return all unique quadruplets (each sorted) with sum `target`. Any order of quadruplets is accepted. O(n³): fix two, two-pointer the rest.', hi: '`target` jod wale saare unique quadruplets (har ek sorted). Quadruplets ka koi bhi kram chalega. O(n³): do fix karo, baaki par two-pointer.', sig: 'four_sum(nums, target)', mode: 'sorted',
    sol: c`def four_sum(nums, target):
    nums = sorted(nums)
    n, out = len(nums), []
    for a in range(n - 3):
        if a and nums[a] == nums[a - 1]:
            continue
        for b in range(a + 1, n - 2):
            if b > a + 1 and nums[b] == nums[b - 1]:
                continue
            i, j = b + 1, n - 1
            while i < j:
                s = nums[a] + nums[b] + nums[i] + nums[j]
                if s < target:
                    i += 1
                elif s > target:
                    j -= 1
                else:
                    out.append([nums[a], nums[b], nums[i], nums[j]])
                    i += 1
                    while i < j and nums[i] == nums[i - 1]:
                        i += 1
    return out`, ref: c`from itertools import combinations

def four_sum(nums, target):
    return [list(t) for t in {tuple(sorted(c)) for c in combinations(nums, 4) if sum(c) == target}]`, gen: '(rand_list(R, lo=-5, hi=5, nmax=9), R.randint(-4, 4))', cases: '[([1, 3, 1, -3, -3, 0, 1, 1], -2), ([5, 5, -1, 1, -1, -2], 0)]' }),
  fn({ en: 'Lines of height h[i] stand at x = i. Pick two that, with the x-axis, hold the most water: (j − i) · min(h[i], h[j]). Return that maximum in O(n) by always moving the **shorter** side inward.', hi: 'Height h[i] ki lines x = i par khadi hain. Aisi do chuno jo x-axis ke saath sabse zyada paani rakhein: (j − i) · min(h[i], h[j]). **Chhoti** taraf ko andar laakar O(n) mein maximum return karo.', sig: 'max_area(h)', one: true,
    sol: c`def max_area(h):
    i, j = 0, len(h) - 1
    best = 0
    while i < j:
        best = max(best, (j - i) * min(h[i], h[j]))
        if h[i] < h[j]:
            i += 1      # the short side can't do better with any closer partner
        else:
            j -= 1
    return best`, ref: c`def max_area(h):
    return max(((j - i) * min(h[i], h[j]) for i in range(len(h)) for j in range(i + 1, len(h))), default=0)`, gen: 'rand_list(R, R.randint(2, 12), lo=0, hi=10)', big: '[R.randint(0, 10**4) for _ in range(200000)]', limit: 2, ex: ['max_area([5, 10, 3, 10, 3, 10, 8, 1, 1, 1, 5, 0]) == 50', 'max_area([2, 8, 6, 6, 6, 7, 5, 7]) == 42'] }),
  fn({ en: 'Bars of width 1 have heights `height`. Return how much rain water is trapped between them, in O(n) time and O(1) space with two pointers and running left/right maxima.', hi: 'Width 1 ki bars ki heights `height` hain. Unke beech kitna baarish ka paani rukta hai, O(n) time aur O(1) space mein two pointers aur running left/right maxima se.', sig: 'trap(height)', one: true,
    sol: c`def trap(height):
    i, j = 0, len(height) - 1
    left_max = right_max = water = 0
    while i < j:
        if height[i] < height[j]:
            left_max = max(left_max, height[i])
            water += left_max - height[i]   # bounded by left_max (right side is taller)
            i += 1
        else:
            right_max = max(right_max, height[j])
            water += right_max - height[j]
            j -= 1
    return water`, ref: c`def trap(height):
    return sum(max(0, min(max(height[:i + 1]), max(height[i:])) - height[i]) for i in range(len(height)))`, gen: 'rand_list(R, lo=0, hi=6, nmax=14)', big: '[R.randint(0, 10**4) for _ in range(200000)]', limit: 2, ex: ['trap([1, 6, 2, 3, 1, 1, 1, 4, 3, 1, 0, 4, 6, 1]) == 40', 'trap([1, 1, 0, 6, 5, 0, 3, 6]) == 11'] }),
  fn({ en: 'Sort the list of 0s, 1s and 2s **in place** in one pass with the Dutch national flag algorithm (no `sort`, no counting). Return nothing.', hi: '0s, 1s aur 2s ki list ko Dutch national flag algorithm se ek pass mein **jagah par** sort karo (`sort` nahi, counting nahi). Kuch return mat karo.', sig: 'sort_colors(nums)', one: true, mutate: 0, forbid: ['sort', 'sorted', '.count(', 'Counter'],
    sol: c`def sort_colors(nums):
    lo, mid, hi = 0, 0, len(nums) - 1
    while mid <= hi:
        if nums[mid] == 0:
            nums[lo], nums[mid] = nums[mid], nums[lo]
            lo += 1
            mid += 1
        elif nums[mid] == 1:
            mid += 1
        else:
            nums[mid], nums[hi] = nums[hi], nums[mid]
            hi -= 1`, ref: c`def sort_colors(nums):
    nums.sort()`, gen: 'rand_list(R, lo=0, hi=2, nmax=15)', ex: ['sort_colors([2, 1, 0, 2, 2, 1, 1, 0]) == [0, 0, 1, 1, 1, 2, 2, 2]', 'sort_colors([1, 0, 0, 1]) == [0, 0, 1, 1]'] }),
  fn({ en: 'Return `True` if `s` can become a palindrome after deleting **at most one** character. On the first mismatch, try skipping either side.', hi: 'Agar `s` **zyada se zyada ek** character hataakar palindrome ban sake to `True`. Pehle mismatch par dono taraf chhodkar dekho.', sig: 'valid_palindrome_two(s)', one: true,
    sol: c`def valid_palindrome_two(s):
    def is_pal(i, j):
        while i < j:
            if s[i] != s[j]:
                return False
            i += 1
            j -= 1
        return True
    i, j = 0, len(s) - 1
    while i < j:
        if s[i] != s[j]:
            return is_pal(i + 1, j) or is_pal(i, j - 1)
        i += 1
        j -= 1
    return True`, ref: c`def valid_palindrome_two(s):
    if s == s[::-1]:
        return True
    return any((t := s[:k] + s[k + 1:]) == t[::-1] for k in range(len(s)))`, gen: 'R.choice([rand_str(R, chars="ab", nmax=8), (lambda w: (lambda p: p[:R.randint(0, len(p))] + R.choice("abc") + p[len(p):])(w + w[::-1]))(rand_str(R, chars="abc", nmax=4))])', ex: ['valid_palindrome_two(\'bcbccbcbb\') is True', 'valid_palindrome_two(\'bbbbaaab\') is False'] }),
  fn({ en: 'Each boat carries at most two people with total weight ≤ `limit` (every person weighs ≤ limit). Return the minimum number of boats. Sort; pair the heaviest with the lightest when possible.', hi: 'Har boat zyada se zyada do log le jaati hai jinka kul wazan ≤ `limit` (har insaan ≤ limit). Kam se kam boats return karo. Sort karo; sabse bhaari ko sabse halke ke saath jodo agar ho sake.', sig: 'num_rescue_boats(people, limit)',
    sol: c`def num_rescue_boats(people, limit):
    people = sorted(people)
    i, j = 0, len(people) - 1
    boats = 0
    while i <= j:
        if people[i] + people[j] <= limit:
            i += 1          # the lightest rides with the heaviest
        j -= 1              # the heaviest always leaves
        boats += 1
    return boats`, ref: c`from functools import lru_cache

def num_rescue_boats(people, limit):
    p = tuple(sorted(people))
    @lru_cache(maxsize=None)
    def go(rest):
        if not rest:
            return 0
        first, others = rest[0], rest[1:]
        best = 1 + go(others)
        for k in range(len(others)):
            if first + others[k] <= limit:
                best = min(best, 1 + go(others[:k] + others[k + 1:]))
        return best
    return go(p)`, gen: '(lambda lim: ([R.randint(1, lim) for _ in range(R.randint(1, 8))], lim))(R.randint(1, 10))', ex: ['num_rescue_boats([7, 9, 3, 10, 2, 5, 5, 3], 10) == 5', 'num_rescue_boats([1, 8, 9, 1, 4, 5, 2], 9) == 4'] }),
  fn({ en: 'In s and t, "#" is a backspace. Return `True` if they produce the same text. For O(1) space, walk both strings from the end, skipping characters erased by backspaces.', hi: 's aur t mein "#" backspace hai. Agar dono same text banayein to `True`. O(1) space ke liye dono strings ko aakhir se chalo, backspace se mite characters chhodte hue.', sig: 'backspace_compare(s, t)',
    sol: c`def backspace_compare(s, t):
    def next_char(w, i):
        skip = 0
        while i >= 0:
            if w[i] == "#":
                skip += 1
            elif skip:
                skip -= 1
            else:
                return i
            i -= 1
        return -1
    i, j = len(s) - 1, len(t) - 1
    while True:
        i, j = next_char(s, i), next_char(t, j)
        if i < 0 or j < 0:
            return i < 0 and j < 0
        if s[i] != t[j]:
            return False
        i -= 1
        j -= 1`, ref: c`def backspace_compare(s, t):
    def build(w):
        out = []
        for ch in w:
            if ch == "#":
                if out:
                    out.pop()
            else:
                out.append(ch)
        return out
    return build(s) == build(t)`, gen: '(rand_str(R, chars="ab#", nmax=8), rand_str(R, chars="ab#", nmax=8))', ex: ['backspace_compare(\'b##ba#bb\', \'a#ba#ab#\') is False', 'backspace_compare(\'#a#####\', \'###ba##\') is True'] }),
  fn({ en: 'In one operation remove two numbers that add to k. Return the maximum number of operations. Sort, then two pointers.', hi: 'Ek operation mein k jodne wale do numbers hatao. Maximum operations return karo. Sort karo, phir two pointers.', sig: 'max_k_operations(nums, k)',
    sol: c`def max_k_operations(nums, k):
    nums = sorted(nums)
    i, j, ops = 0, len(nums) - 1, 0
    while i < j:
        s = nums[i] + nums[j]
        if s == k:
            ops += 1
            i += 1
            j -= 1
        elif s < k:
            i += 1
        else:
            j -= 1
    return ops`, ref: c`from collections import Counter

def max_k_operations(nums, k):
    c = Counter(nums)
    ops = 0
    for x in list(c):
        y = k - x
        if x < y:
            ops += min(c[x], c[y])
        elif x == y:
            ops += c[x] // 2
    return ops`, gen: '(rand_list(R, lo=1, hi=8), R.randint(2, 12))', ex: ['max_k_operations([4, 7, 7, 5, 4, 1, 5, 6, 3, 8], 12) == 3', 'max_k_operations([3, 2, 5, 6, 7, 7, 5], 10) == 2'] }),
  fn({ en: 'Count triplets (i < j < k) whose values can be the sides of a triangle. Sort; for each largest side c at index k, count pairs i < j < k with a + b > c using two pointers. O(n²).', hi: 'Aise triplets (i < j < k) gino jinki values triangle ki bhujaayein ban sakein. Sort karo; index k par sabse badi bhuja c ke liye i < j < k wale a + b > c jode two pointers se gino. O(n²).', sig: 'triangle_number(nums)', one: true,
    sol: c`def triangle_number(nums):
    nums = sorted(nums)
    count = 0
    for k in range(len(nums) - 1, 1, -1):
        i, j = 0, k - 1
        while i < j:
            if nums[i] + nums[j] > nums[k]:
                count += j - i     # every i' in [i, j) also works with this j
                j -= 1
            else:
                i += 1
    return count`, ref: c`from itertools import combinations

def triangle_number(nums):
    return sum(1 for a, b, c in combinations(sorted(nums), 3) if a + b > c)`, gen: 'rand_list(R, lo=0, hi=10, nmax=10)', ex: ['triangle_number([1, 6, 6, 10, 10, 10, 6, 10, 0, 10]) == 69', 'triangle_number([2, 4, 8, 6, 5, 9, 9, 1]) == 24'] }),
  fn({ en: 'Count pairs i < j with nums[i] + nums[j] < target, in O(n log n): sort, and when nums[i] + nums[j] < target every partner between i and j also works.', hi: 'i < j wale jode gino jahan nums[i] + nums[j] < target, O(n log n) mein: sort karo, aur jab nums[i] + nums[j] < target ho to i aur j ke beech ka har partner bhi chalta hai.', sig: 'count_pairs_less(nums, target)',
    sol: c`def count_pairs_less(nums, target):
    a = sorted(nums)
    i, j, count = 0, len(a) - 1, 0
    while i < j:
        if a[i] + a[j] < target:
            count += j - i
            i += 1
        else:
            j -= 1
    return count`, ref: c`def count_pairs_less(nums, target):
    return sum(1 for i in range(len(nums)) for j in range(i + 1, len(nums)) if nums[i] + nums[j] < target)`, gen: '(rand_list(R), R.randint(-20, 20))', big: '([R.randint(-10**6, 10**6) for _ in range(100000)], 0)', limit: 3, ex: ['count_pairs_less([-11, 18, 13, -19, 4, -12, -13, 10, 9, 4], 5) == 27', 'count_pairs_less([-2, 7, -1, -6, -8, 9], 2) == 9'] }),
  fn({ en: 'Return the maximum nums[i] + nums[j] (i ≠ j) that is **less than** k, or −1 if no pair qualifies.', hi: 'Maximum nums[i] + nums[j] (i ≠ j) jo k se **kam** ho, ya −1 agar koi jodi na chale.', sig: 'two_sum_less_than_k(nums, k)',
    sol: c`def two_sum_less_than_k(nums, k):
    a = sorted(nums)
    i, j, best = 0, len(a) - 1, -1
    while i < j:
        s = a[i] + a[j]
        if s < k:
            best = max(best, s)
            i += 1
        else:
            j -= 1
    return best`, ref: c`def two_sum_less_than_k(nums, k):
    return max([nums[i] + nums[j] for i in range(len(nums)) for j in range(i + 1, len(nums)) if nums[i] + nums[j] < k], default=-1)`, gen: '(rand_list(R, lo=1, hi=50), R.randint(1, 80))', ex: ['two_sum_less_than_k([17, 18, 24, 50, 34, 47, 43, 13, 34, 34], 73) == 71', 'two_sum_less_than_k([15, 34, 31, 14, 19], 79) == 65'] }),
  fn({ en: 'Count the **unique** pairs (a, b) of values in `nums` with b − a = k (k ≥ 0, a and b at different indices). Sort and use two pointers (or a Counter).', hi: '`nums` ke values ke **unique** jode (a, b) gino jahan b − a = k (k ≥ 0, a aur b alag indices par). Sort karke two pointers (ya Counter) use karo.', sig: 'find_pairs(nums, k)',
    sol: c`def find_pairs(nums, k):
    a = sorted(nums)
    n, count, j = len(a), 0, 0
    for i in range(n):
        if i and a[i] == a[i - 1]:
            continue                    # count each first value once
        j = max(j, i + 1)               # j only moves forward: O(n) after sorting
        while j < n and a[j] - a[i] < k:
            j += 1
        if j < n and a[j] - a[i] == k:
            count += 1
    return count`, ref: c`def find_pairs(nums, k):
    return len({(nums[i], nums[j]) for i in range(len(nums)) for j in range(len(nums)) if i != j and nums[j] - nums[i] == k})`, gen: '(rand_list(R, lo=0, hi=8), R.randint(0, 4))', ex: ['find_pairs([1, 2, 7, 1, 0, 2, 8, 8, 6, 1], 1) == 4', 'find_pairs([5, 7, 4, 8, 7, 3, 4], 3) == 2'] }),
  fn({ en: 'Split `s` into as many parts as possible so that each letter appears in at most one part. Return the part sizes. Track each letter\'s last index; extend the current part\'s end while scanning.', hi: '`s` ko jitne ho sake utne hisson mein todo taaki har letter zyada se zyada ek hisse mein aaye. Hisson ke size return karo. Har letter ka aakhri index rakho; scan karte waqt current hisse ka ant badhaate raho.', sig: 'partition_labels(s)', one: true,
    sol: c`def partition_labels(s):
    last = {ch: i for i, ch in enumerate(s)}
    sizes = []
    start = end = 0
    for i, ch in enumerate(s):
        end = max(end, last[ch])
        if i == end:
            sizes.append(end - start + 1)
            start = i + 1
    return sizes`, ref: c`def partition_labels(s):
    sizes, start = [], 0
    while start < len(s):
        end = start
        while True:
            new_end = max(s.rindex(ch) for ch in s[start:end + 1])
            if new_end == end:
                break
            end = new_end
        sizes.append(end - start + 1)
        start = end + 1
    return sizes`, gen: 'rand_str(R, R.randint(1, 14), "abcdef")', ex: ['partition_labels(\'efacbd\') == [1, 1, 1, 1, 1, 1]', 'partition_labels(\'dfbbcbbea\') == [1, 1, 5, 1, 1]'] }),
  fn({ en: 'While the first and last characters are equal (and at different positions), delete the whole run of that character from both ends. Return the final length.', hi: 'Jab tak pehla aur aakhri character barabar hon (aur alag positions par), dono siron se us character ki poori line hatao. Aakhri lambai return karo.', sig: 'minimum_length(s)', one: true,
    sol: c`def minimum_length(s):
    i, j = 0, len(s) - 1
    while i < j and s[i] == s[j]:
        ch = s[i]
        while i <= j and s[i] == ch:
            i += 1
        while j >= i and s[j] == ch:
            j -= 1
    return j - i + 1`, ref: c`def minimum_length(s):
    while len(s) > 1 and s[0] == s[-1]:
        ch = s[0]
        s = s.lstrip(ch).rstrip(ch)
    return len(s)`, gen: 'rand_str(R, R.randint(1, 12), "abc")', ex: ['minimum_length(\'bbacccbcccbc\') == 12', 'minimum_length(\'baaacacaabcb\') == 10'] }),
  fn({ en: 'A friend typed `name` but some keys may have been long-pressed (a character repeated extra times). Return `True` if `typed` could come from `name`.', hi: 'Dost ne `name` type kiya lekin kuch keys lambi dab gayi hongi (character extra baar dohraaya). Agar `typed`, `name` se aa sakta hai to `True`.', sig: 'is_long_pressed(name, typed)',
    sol: c`def is_long_pressed(name, typed):
    i = 0
    for j, ch in enumerate(typed):
        if i < len(name) and name[i] == ch:
            i += 1
        elif j == 0 or ch != typed[j - 1]:
            return False
    return i == len(name)`, ref: c`from itertools import groupby

def is_long_pressed(name, typed):
    a = [(k, len(list(g))) for k, g in groupby(name)]
    b = [(k, len(list(g))) for k, g in groupby(typed)]
    return len(a) == len(b) and all(x == y and m <= n for (x, m), (y, n) in zip(a, b))`, gen: '(lambda w: (w, "".join(ch * R.randint(1, 3) for ch in w) if R.random() < 0.7 else rand_str(R, R.randint(1, 8), "ab")))(rand_str(R, R.randint(1, 5), "abc"))', ex: ['is_long_pressed(\'cbbac\', \'cccbbbbbbaaacc\') is True', 'is_long_pressed(\'aaaba\', \'abbbabba\') is False'] }),
  fn({ en: 'Two lists of closed, disjoint, sorted intervals. Return their intersection as a list of intervals. Advance whichever interval ends first.', hi: 'Band, alag, sorted intervals ki do lists. Unka intersection intervals ki list ke roop mein. Jo interval pehle khatam ho use aage badhao.', sig: 'interval_intersection(first, second)',
    sol: c`def interval_intersection(first, second):
    i = j = 0
    out = []
    while i < len(first) and j < len(second):
        lo = max(first[i][0], second[j][0])
        hi = min(first[i][1], second[j][1])
        if lo <= hi:
            out.append([lo, hi])
        if first[i][1] < second[j][1]:
            i += 1
        else:
            j += 1
    return out`, ref: c`def interval_intersection(first, second):
    out = []
    for a, b in first:
        for c, d in second:
            lo, hi = max(a, c), min(b, d)
            if lo <= hi:
                out.append([lo, hi])
    return sorted(out)`, gen: '(lambda f: (f(), f()))(lambda: (lambda pts: [[pts[k], pts[k + 1]] for k in range(0, len(pts) - 1, 2)])(sorted(R.sample(range(30), 2 * R.randint(0, 4)))))', ex: ['interval_intersection([[5, 20]], [[5, 8], [22, 24], [25, 29]]) == [[5, 8]]', 'interval_intersection([[11, 24], [25, 27]], []) == []'] }),
  fn({ en: 'Return the sorted list of values present in **both** sorted lists a and b (each value once), with two pointers and no sets.', hi: 'Dono sorted lists a aur b mein maujood values ki sorted list (har value ek baar), two pointers se, sets ke bina.', sig: 'sorted_intersection(a, b)', forbid: ['set', '&'],
    sol: c`def sorted_intersection(a, b):
    i = j = 0
    out = []
    while i < len(a) and j < len(b):
        if a[i] == b[j]:
            if not out or out[-1] != a[i]:
                out.append(a[i])
            i += 1
            j += 1
        elif a[i] < b[j]:
            i += 1
        else:
            j += 1
    return out`, ref: c`def sorted_intersection(a, b):
    return sorted(set(a) & set(b))`, gen: '(sorted(rand_list(R, lo=0, hi=8)), sorted(rand_list(R, lo=0, hi=8)))', ex: ['sorted_intersection([1, 2, 2, 3, 5], [2, 2, 5, 7]) == [2, 5]'] }),
  fn({ en: '`start` and `target` contain "L", "R" and "_". An "L" may move left into a blank, an "R" right into a blank. Return `True` if start can become target. The pieces must match in order, every L must not be to the right of its target, every R not to the left.', hi: '`start` aur `target` mein "L", "R" aur "_" hain. "L" left ke blank mein ja sakta hai, "R" right ke blank mein. Agar start target ban sake to `True`. Pieces kram mein milne chahiye, har L apne target ke right mein nahi hona chahiye, har R left mein nahi.', sig: 'can_change(start, target)',
    sol: c`def can_change(start, target):
    a = [(ch, i) for i, ch in enumerate(start) if ch != "_"]
    b = [(ch, i) for i, ch in enumerate(target) if ch != "_"]
    if [ch for ch, _ in a] != [ch for ch, _ in b]:
        return False
    for (ch, i), (_, j) in zip(a, b):
        if ch == "L" and i < j:
            return False
        if ch == "R" and i > j:
            return False
    return True`, ref: c`def can_change(start, target):
    seen, stack = {start}, [start]
    while stack:
        s = stack.pop()
        if s == target:
            return True
        for i, ch in enumerate(s):
            if ch == "L" and i > 0 and s[i - 1] == "_":
                t = s[:i - 1] + "L_" + s[i + 1:]
            elif ch == "R" and i + 1 < len(s) and s[i + 1] == "_":
                t = s[:i] + "_R" + s[i + 2:]
            else:
                continue
            if t not in seen:
                seen.add(t)
                stack.append(t)
    return False`, gen: 'R.choice([(lambda n: (rand_str(R, n, "LR__"), rand_str(R, n, "LR__")))(R.randint(1, 7)), (lambda st: (st, (lambda f: f(f, st, R.randint(0, 4)))(lambda f, t, k: t if k == 0 else f(f, (lambda opts: R.choice(opts) if opts else t)([t[:i - 1] + "L_" + t[i + 1:] for i in range(1, len(t)) if t[i] == "L" and t[i - 1] == "_"] + [t[:i] + "_R" + t[i + 2:] for i in range(len(t) - 1) if t[i] == "R" and t[i + 1] == "_"]), k - 1))))(rand_str(R, R.randint(1, 7), "LR__"))])', ex: ['can_change(\'__R_RR_\', \'_R___L_\') is False', 'can_change(\'R_____R\', \'R_____R\') is True'] }),
  fn({ en: 'Apply f(x) = a·x² + b·x + c to every element of the **sorted** list `nums` and return the results sorted, in O(n): the extremes of a parabola are at the ends, so fill from the back (a ≥ 0) or the front (a < 0) with two pointers.', hi: '**Sorted** list `nums` ke har element par f(x) = a·x² + b·x + c lagao aur results sorted return karo, O(n) mein: parabola ke extremes siron par hote hain, isliye two pointers se peeche se (a ≥ 0) ya aage se (a < 0) bharo.', sig: 'sort_transformed(nums, a, b, c)', forbid: ['sort', 'sorted', 'heapq'],
    sol: c`def sort_transformed(nums, a, b, c):
    f = lambda x: a * x * x + b * x + c
    n = len(nums)
    out = [0] * n
    i, j = 0, n - 1
    k = n - 1 if a >= 0 else 0
    while i <= j:
        fi, fj = f(nums[i]), f(nums[j])
        if a >= 0:                      # biggest values are at the ends
            if fi > fj:
                out[k] = fi
                i += 1
            else:
                out[k] = fj
                j -= 1
            k -= 1
        else:                           # smallest values are at the ends
            if fi < fj:
                out[k] = fi
                i += 1
            else:
                out[k] = fj
                j -= 1
            k += 1
    return out`, ref: c`def sort_transformed(nums, a, b, c):
    return sorted(a * x * x + b * x + c for x in nums)`, gen: '(sorted(rand_list(R, lo=-10, hi=10)), R.randint(-3, 3), R.randint(-5, 5), R.randint(-5, 5))', ex: ['sort_transformed([1, 7, 8, 8, 9], 1, -3, -2) == [-4, 26, 38, 38, 52]', 'sort_transformed([-5, -3], 3, 1, -5) == [19, 65]'] }),
  fn({ en: 'Return the first word in `words` that is a palindrome (checked with two pointers), or "" if none.', hi: '`words` ka pehla word jo palindrome ho (two pointers se check), ya "" agar koi nahi.', sig: 'first_palindrome(words)', one: true,
    sol: c`def first_palindrome(words):
    for w in words:
        i, j = 0, len(w) - 1
        while i < j and w[i] == w[j]:
            i += 1
            j -= 1
        if i >= j:
            return w
    return ""`, gen: '[rand_str(R, R.randint(1, 4), "ab") for _ in range(R.randint(1, 6))]', ex: ['first_palindrome([\'ab\', \'bab\', \'aaab\', \'bab\', \'a\', \'aaba\']) == \'bab\'', 'first_palindrome([\'a\', \'baa\', \'a\', \'ab\']) == \'a\''] }),

  h('Practice: three numbers from three lists', 'Practice: teen lists se teen numbers'),
  fn({ en: 'Lists A, B, C and a number k: are there a in A, b in B, c in C with a + b + c == k? First version: sort C and look for k − a − b by **halving** for every pair: O(n² log n).', hi: 'Lists A, B, C aur number k: kya A ka a, B ka b, C ka c hain jinke liye a + b + c == k? Pehla version: C sort karo aur har pair ke liye k − a − b **binary search** se dhoondho: O(n² log n).', sig: 'three_sum_search(A, B, C, k)',
    sol: c`from bisect import bisect_left

def three_sum_search(A, B, C, k):
    C = sorted(C)
    for a in A:
        for b in B:
            i = bisect_left(C, k - a - b)
            if i < len(C) and C[i] == k - a - b:
                return True
    return False`, ref: c`def three_sum_search(A, B, C, k):
    return any(a + b + c == k for a in A for b in B for c in C)`, gen: '(*[rand_list(R, R.randint(1, 5), -9, 9) for _ in range(3)], R.randint(-20, 20))', ex: ['three_sum_search([1, 4], [2, 9], [5, 7], 16) == False', 'three_sum_search([1, 4], [2, 9], [5, 7], 13) == True'] }),
  fn({ en: 'The same in **O(n²)** without a set: sort B and C; for each a walk with two pointers, one from the left in B, one from the right in C. Return some triple `(a, b, c)` or `None`.', hi: 'Wahi **O(n²)** mein bina set ke: B aur C sort karo; har a ke liye do pointers se chalo, ek B mein baayen se, ek C mein daayen se. Koi triple `(a, b, c)` ya `None` return karo.', sig: 'three_sum_walk(A, B, C, k)', forbid: ['set', 'dict'], mode: 'lambda g, w, a: g is None if w is None else g is not None and len(g) == 3 and g[0] in a[0] and g[1] in a[1] and g[2] in a[2] and sum(g) == a[3]',
    sol: c`def three_sum_walk(A, B, C, k):
    B, C = sorted(B), sorted(C)
    for a in A:
        i, j = 0, len(C) - 1
        while i < len(B) and j >= 0:
            s = a + B[i] + C[j]
            if s == k:
                return a, B[i], C[j]
            if s < k:
                i += 1                       # B[i] is too small even with the largest C that is left
            else:
                j -= 1
    return None`, ref: c`def three_sum_walk(A, B, C, k):
    return next(((a, b, c) for a in A for b in B for c in C if a + b + c == k), None)`, gen: '(*[rand_list(R, R.randint(1, 6), -9, 9) for _ in range(3)], R.randint(-20, 20))', big: '(list(range(0, 1200, 2)), list(range(0, 1200, 2)), list(range(0, 1200, 2)), 1801)', limit: 4, ex: ['three_sum_walk([1, 4], [2, 9], [5, 7], 13) == (4, 2, 7)', 'three_sum_walk([1, 4], [2, 9], [5, 7], 16) == None'] }),
);
