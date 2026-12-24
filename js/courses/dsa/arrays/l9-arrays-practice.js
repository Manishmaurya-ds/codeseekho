// DSA › Arrays › 9. Mixed array practice (interview and contest style). Original wording.
import { c, p, h, tip, warn, ex, show, quiz, mcq, out, fn, prog, lesson } from '../kit.js';

const NUMS_IN = (lo, hi, nmax) => `(lambda a: f"{len(a)}\\n" + " ".join(map(str, a)))([R.randint(${lo}, ${hi}) for _ in range(R.randint(1, ${nmax}))])`;

export default lesson('arrays-practice', 'Array practice set: interview and contest problems', 'Array practice set: interview aur contest problems',
  p(`This lesson is a **mixed practice set**. The problems are not grouped by technique on purpose: in an interview, an OPPE exam or a contest nobody tells you "use two pointers here". Before coding, spend a minute on this checklist:

1. **Restate** the problem and the input sizes. n ≤ 10³ allows O(n²); n ≤ 10⁵ needs O(n log n) or O(n).
2. **Brute force first** (what would you do by hand?), then ask what repeated work it does.
3. **Pick a tool**: sorting? a hash map / counter? prefix sums? two pointers or a window? a running best (Kadane)? index tricks (cyclic sort, sign marking) for values in 1..n?
4. **Edge cases**: empty input, one element, all equal, negatives, duplicates, already sorted, the answer at the very start or end.
5. **Test by hand** on the examples, then on an edge case, before submitting.

The first part has function problems as in interviews; the second part has **full programs** that read from standard input and print, the format used in contests and the IITM OPPE.`,
    `Ye lesson ek **mixed practice set** hai. Problems jaan-boojhkar technique se group nahi kiye gaye: interview, OPPE exam ya contest mein koi nahi batata "yahan two pointers lagao". Code likhne se pehle is checklist par ek minute lagao:

1. Problem aur input sizes **apne shabdon mein kaho**. n ≤ 10³ par O(n²) chalta hai; n ≤ 10⁵ ko O(n log n) ya O(n) chahiye.
2. **Pehle brute force** (haath se kaise karte?), phir poochho wo kaunsa kaam dohraata hai.
3. **Tool chuno**: sorting? hash map / counter? prefix sums? two pointers ya window? running best (Kadane)? 1..n values ke liye index tricks (cyclic sort, sign marking)?
4. **Edge cases**: khaali input, ek element, sab barabar, negatives, duplicates, pehle se sorted, jawab bilkul shuru ya aakhir mein.
5. Submit se pehle examples par, phir ek edge case par **haath se test** karo.

Pehle hisse mein interview jaise function problems hain; doosre hisse mein **poore programs** hain jo standard input se padhte aur print karte hain, jo format contests aur IITM OPPE mein hota hai.`),

  h('Index tricks for values in 1..n', '1..n values ke liye index tricks'),
  ex('Cyclic sort: put every value at its home index', 'Cyclic sort: har value ko uske ghar wale index par rakho', c`def first_missing_positive(nums):
    a = nums[:]
    n = len(a)
    for i in range(n):
        # keep swapping a[i] to its home a[v - 1] while that is useful
        while 1 <= a[i] <= n and a[a[i] - 1] != a[i]:
            v = a[i]
            a[i], a[v - 1] = a[v - 1], a[i]
    for i in range(n):
        if a[i] != i + 1:
            return i + 1
    return n + 1

print(first_missing_positive([3, 4, -1, 1]), first_missing_positive([1, 2, 0]), first_missing_positive([7, 8, 9]))`,
    `- The smallest missing positive is at most n + 1, so only values 1..n matter. Each such value v belongs at index v − 1.
- Every swap puts at least one value in its home for good, so there are at most n swaps in total: O(n) time even with the inner while, and O(1) extra space.
- After placing, the first index i with a[i] ≠ i + 1 reveals the missing number. [3, 4, −1, 1] becomes [1, −1, 3, 4], so the answer is 2.`,
    `- Sabse chhota gaayab positive zyada se zyada n + 1 hai, isliye sirf 1..n values maayne rakhti hain. Har aisi value v index v − 1 par hoti hai.
- Har swap kam se kam ek value ko hamesha ke liye uske ghar pahunchaata hai, isliye kul zyada se zyada n swaps: inner while ke saath bhi O(n) time, aur O(1) extra space.
- Rakhne ke baad pehla index i jahan a[i] ≠ i + 1, gaayab number batata hai. [3, 4, −1, 1] ban jaata hai [1, −1, 3, 4], isliye jawab 2.`),
  tip(`Values limited to 1..n are a strong hint: the array itself can serve as a hash table, either by swapping values home (cyclic sort) or by flipping the sign of \`nums[v − 1]\` to mark "v was seen".`,
    `1..n tak seemit values ek bada ishaara hain: array khud hash table ban sakta hai, ya to values ko ghar swap karke (cyclic sort) ya \`nums[v − 1]\` ka sign palat kar "v dekha gaya" mark karke.`),
  quiz(
    mcq('n ≤ 10⁵. Which complexity is usually safe in Python?', 'n ≤ 10⁵. Python mein aam taur par kaunsi complexity surakshit hai?', ['O(n log n)', 'O(n²)', 'O(n³)', 'O(2ⁿ)'], 0, 'About 2·10⁶ steps; n² would be 10¹⁰.', 'Lagbhag 2·10⁶ kadam; n² 10¹⁰ hota.'),
    mcq('Why is cyclic sort O(n) despite the inner while loop?', 'Inner while loop ke bawajood cyclic sort O(n) kyun?', [['Each swap fixes a value permanently', 'Har swap ek value ko hamesha ke liye theek karta hai'], ['The while loop runs once', 'While loop ek baar chalta hai'], ['Python is fast', 'Python tez hai']], 0, 'At most n useful swaps.', 'Zyada se zyada n kaam ke swaps.'),
    out('import sys\nfrom io import StringIO\nsys.stdin = StringIO("3\\n4 5 6\\n")\nn = int(sys.stdin.readline())\nprint(sum(map(int, sys.stdin.readline().split())))', 15, 'Reading two lines from standard input.', 'Standard input se do lines padhna.'),
  ),

  h('Practice: function problems', 'Practice: function problems'),
  fn({ en: 'Return the smallest positive integer missing from `nums` in O(n) time and O(1) extra space (cyclic sort on a copy is fine; no sets or sorting).', hi: '`nums` se gaayab sabse chhota positive integer O(n) time aur O(1) extra space mein (copy par cyclic sort theek; sets ya sorting nahi).', sig: 'first_missing_positive(nums)', one: true, forbid: ['set', 'sort', 'sorted', 'dict', 'Counter'],
    sol: c`def first_missing_positive(nums):
    a = nums[:]
    n = len(a)
    for i in range(n):
        while 1 <= a[i] <= n and a[a[i] - 1] != a[i]:
            v = a[i]
            a[i], a[v - 1] = a[v - 1], a[i]
    for i in range(n):
        if a[i] != i + 1:
            return i + 1
    return n + 1`, ref: c`def first_missing_positive(nums):
    s = set(nums)
    k = 1
    while k in s:
        k += 1
    return k`, gen: 'rand_list(R, lo=-3, hi=10)', big: '[R.randint(1, 100000) for _ in range(100000)]', limit: 2, ex: ['first_missing_positive([10, -2, -3, -1, -2, 7, -3, 1, 7, -2]) == 2', 'first_missing_positive([4, 0, 8, 3, 8, 5, 7, 10]) == 1'] }),
  fn({ en: 'Values are in 1..n and each appears once or twice. Return the values that appear twice, in increasing order, using sign marking (negate nums[v − 1]) on a copy, no sets.', hi: 'Values 1..n mein hain aur har ek ek ya do baar aati hai. Do baar aane wali values badhte kram mein, copy par sign marking (nums[v − 1] negative karo) se, sets nahi.', sig: 'find_duplicates(nums)', one: true, forbid: ['set', 'Counter', 'dict'],
    sol: c`def find_duplicates(nums):
    a = nums[:]
    out = []
    for x in a:
        v = abs(x)
        if a[v - 1] < 0:
            out.append(v)          # already marked: second time we see v
        else:
            a[v - 1] = -a[v - 1]
    return sorted(out)`, ref: c`from collections import Counter

def find_duplicates(nums):
    return sorted(v for v, c in Counter(nums).items() if c == 2)`, gen: '(lambda L: (lambda k: (lambda base: R.sample(base + R.sample(base, L - k), L))(R.sample(range(1, L + 1), k)))(R.randint((L + 1) // 2, L)))(R.randint(1, 8))', ex: ['find_duplicates([3, 8, 8, 3, 7, 6, 7, 6]) == [3, 6, 7, 8]', 'find_duplicates([5, 4, 7, 3, 6, 2, 1, 8]) == []'] }),
  fn({ en: 'nums should contain 1..n once each, but one number was duplicated and replaced another. Return [duplicate, missing].', hi: 'nums mein 1..n ek-ek baar hone chahiye, lekin ek number dohraaya gaya aur doosre ki jagah aa gaya. [duplicate, missing] return karo.', sig: 'find_error_nums(nums)', one: true,
    sol: c`def find_error_nums(nums):
    n = len(nums)
    seen = [False] * (n + 1)
    dup = 0
    for x in nums:
        if seen[x]:
            dup = x
        seen[x] = True
    missing = next(v for v in range(1, n + 1) if not seen[v])
    return [dup, missing]`, gen: '(lambda n: (lambda d, m: R.sample([d if v == m else v for v in range(1, n + 1)], n))(*R.sample(range(1, n + 1), 2)))(R.randint(2, 9))', ex: ['find_error_nums([1, 5, 8, 9, 6, 4, 3, 2, 5]) == [5, 7]', 'find_error_nums([6, 1, 3, 7, 3, 2, 4]) == [3, 5]'] }),
  fn({ en: 'nums has n + 1 integers in 1..n, with exactly one value repeated (possibly many times). Find it **without modifying** the list and with O(1) extra space: treat i → nums[i] as a linked list and use Floyd\'s cycle detection.', hi: 'nums mein 1..n ke n + 1 integers hain, bilkul ek value dohraayi (shaayad kai baar). Use list **badle bina** aur O(1) extra space mein dhoondho: i → nums[i] ko linked list maano aur Floyd ka cycle detection use karo.', sig: 'find_duplicate(nums)', one: true, forbid: ['set', 'Counter', 'sort', 'sorted', 'dict'],
    sol: c`def find_duplicate(nums):
    slow = fast = nums[0]
    while True:                       # phase 1: meet inside the cycle
        slow = nums[slow]
        fast = nums[nums[fast]]
        if slow == fast:
            break
    slow = nums[0]                    # phase 2: find the cycle entrance
    while slow != fast:
        slow = nums[slow]
        fast = nums[fast]
    return slow`, ref: c`from collections import Counter

def find_duplicate(nums):
    return next(v for v, c in Counter(nums).items() if c > 1)`, gen: '(lambda n: (lambda d: R.sample([v for v in range(1, n + 1)] + [d], n + 1))(R.randint(1, n)))(R.randint(1, 9))', ex: ['find_duplicate([9, 1, 6, 8, 8, 2, 7, 3, 4, 5]) == 8', 'find_duplicate([1, 5, 3, 6, 7, 4, 2, 1]) == 1'] }),
  fn({ en: 'Return all values that appear more than ⌊n/3⌋ times, sorted, in O(n) time and O(1) space with the extended Boyer–Moore vote (two candidates, then a verification pass).', hi: '⌊n/3⌋ se zyada baar aane wali saari values sorted, O(n) time aur O(1) space mein extended Boyer–Moore vote se (do candidates, phir ek verification pass).', sig: 'majority_element_ii(nums)', one: true, forbid: ['Counter', 'dict', 'set'],
    sol: c`def majority_element_ii(nums):
    c1 = c2 = None
    n1 = n2 = 0
    for x in nums:
        if x == c1:
            n1 += 1
        elif x == c2:
            n2 += 1
        elif n1 == 0:
            c1, n1 = x, 1
        elif n2 == 0:
            c2, n2 = x, 1
        else:
            n1 -= 1
            n2 -= 1
    out = []
    for cand in (c1, c2):                      # verify: votes only give candidates
        if cand is not None and cand not in out and nums.count(cand) > len(nums) // 3:
            out.append(cand)
    return sorted(out)`, ref: c`from collections import Counter

def majority_element_ii(nums):
    return sorted(v for v, c in Counter(nums).items() if c > len(nums) // 3)`, gen: 'rand_list(R, R.randint(1, 12), lo=1, hi=4)', ex: ['majority_element_ii([4, 1, 4, 4, 1, 1, 1, 1, 1, 4, 3, 4]) == [1, 4]', 'majority_element_ii([2, 1, 2, 3, 3, 4, 4, 1]) == []'] }),
  fn({ en: 'Rearrange `nums` **in place** into the next lexicographically greater permutation (or the smallest one if it is the largest). Find the rightmost i with nums[i] < nums[i + 1], swap it with the rightmost larger element, reverse the suffix. Return nothing.', hi: '`nums` ko **jagah par** agli lexicographically badi permutation banao (ya sabse badi ho to sabse chhoti). Sabse right ka i dhoondho jahan nums[i] < nums[i + 1], use sabse right ke bade element se swap karo, suffix ulta karo. Kuch return mat karo.', sig: 'next_permutation(nums)', one: true, mutate: 0, forbid: ['itertools', 'permutations'],
    sol: c`def next_permutation(nums):
    i = len(nums) - 2
    while i >= 0 and nums[i] >= nums[i + 1]:
        i -= 1
    if i >= 0:
        j = len(nums) - 1
        while nums[j] <= nums[i]:
            j -= 1
        nums[i], nums[j] = nums[j], nums[i]
    lo, hi = i + 1, len(nums) - 1
    while lo < hi:
        nums[lo], nums[hi] = nums[hi], nums[lo]
        lo += 1
        hi -= 1`, ref: c`from itertools import permutations

def next_permutation(nums):
    perms = sorted(set(permutations(nums)))
    k = perms.index(tuple(nums))
    nums[:] = list(perms[(k + 1) % len(perms)])`, gen: 'rand_list(R, R.randint(1, 6), lo=1, hi=4)', ex: ['next_permutation([1, 3, 4, 1, 1, 3]) == [1, 3, 4, 1, 3, 1]', 'next_permutation([4, 2, 2, 2]) == [2, 2, 2, 4]'] }),
  fn({ en: 'nums[i] is the maximum jump length from index i. Starting at index 0, return `True` if you can reach the last index. Track the furthest reachable index.', hi: 'nums[i] index i se maximum chhalaang ki lambai hai. Index 0 se shuru karke agar aakhri index tak pahunch sako to `True`. Sabse door pahunchne yogya index rakho.', sig: 'can_jump(nums)', one: true,
    sol: c`def can_jump(nums):
    reach = 0
    for i, x in enumerate(nums):
        if i > reach:
            return False
        reach = max(reach, i + x)
    return True`, ref: c`def can_jump(nums):
    ok = [False] * len(nums)
    ok[0] = True
    for i in range(len(nums)):
        if ok[i]:
            for j in range(i + 1, min(len(nums), i + nums[i] + 1)):
                ok[j] = True
    return ok[-1]`, gen: 'rand_list(R, R.randint(1, 10), lo=0, hi=3)', ex: ['can_jump([0, 0, 0, 0, 0, 3, 2, 1, 1, 1]) is False', 'can_jump([1, 2, 3, 3, 2, 0, 0]) is True'] }),
  fn({ en: 'Same jumps, and the last index is always reachable. Return the minimum number of jumps, in O(n): treat it as BFS levels over index ranges.', hi: 'Wahi chhalaangein, aur aakhri index hamesha pahunch mein hai. Kam se kam chhalaangein O(n) mein: index ranges par BFS levels ki tarah socho.', sig: 'jump_min(nums)', one: true,
    sol: c`def jump_min(nums):
    jumps = end = furthest = 0
    for i in range(len(nums) - 1):
        furthest = max(furthest, i + nums[i])
        if i == end:              # finished the current level
            jumps += 1
            end = furthest
    return jumps`, ref: c`def jump_min(nums):
    INF = float("inf")
    d = [0] + [INF] * (len(nums) - 1)
    for i in range(len(nums)):
        for j in range(i + 1, min(len(nums), i + nums[i] + 1)):
            d[j] = min(d[j], d[i] + 1)
    return d[-1]`, gen: '[R.randint(1, 3) for _ in range(R.randint(1, 10))]', ex: ['jump_min([2, 1, 2, 3, 3, 3, 3, 3, 2, 3]) == 4', 'jump_min([3, 1, 3, 3, 2, 2, 2, 3]) == 3'] }),
  fn({ en: 'Station i gives gas[i]; driving to station i + 1 (circular) costs cost[i]. Return the starting station from which you can complete the circle, or −1 (the answer is unique). If total gas ≥ total cost a start exists: reset the start whenever the tank goes negative.', hi: 'Station i gas[i] deta hai; station i + 1 (circular) tak jaane mein cost[i] lagta hai. Wo shuruaati station jahan se poora chakkar laga sako, ya −1 (jawab unique). Agar kul gas ≥ kul cost to start hai: jab tank negative ho, start reset karo.', sig: 'can_complete_circuit(gas, cost)',
    sol: c`def can_complete_circuit(gas, cost):
    if sum(gas) < sum(cost):
        return -1
    start = tank = 0
    for i in range(len(gas)):
        tank += gas[i] - cost[i]
        if tank < 0:                  # can't reach i + 1 from start: try i + 1
            start, tank = i + 1, 0
    return start`, ref: c`def can_complete_circuit(gas, cost):
    n = len(gas)
    for s in range(n):
        tank, ok = 0, True
        for k in range(n):
            i = (s + k) % n
            tank += gas[i] - cost[i]
            if tank < 0:
                ok = False
                break
        if ok:
            return s
    return -1`, gen: '(lambda n: ([R.randint(0, 5) for _ in range(n)], [R.randint(0, 5) for _ in range(n)]))(R.randint(1, 7))', mode: 'lambda g, w, a: g == w or (w != -1 and g != -1 and all(sum(a[0][(g + t) % len(a[0])] - a[1][(g + t) % len(a[0])] for t in range(k + 1)) >= 0 for k in range(len(a[0]))))', cases: '[([0, 0, 5, 1, 4, 5, 3], [0, 3, 5, 1, 0, 2, 0]), ([1, 4, 4, 4], [2, 2, 5, 3])]' }),
  fn({ en: '`citations[i]` is the citation count of paper i. Return the h-index: the largest h such that at least h papers have ≥ h citations. Use counting buckets 0..n for O(n).', hi: '`citations[i]` paper i ke citations hain. h-index: sabse bada h jahan kam se kam h papers ke ≥ h citations hon. O(n) ke liye counting buckets 0..n.', sig: 'h_index(citations)', one: true,
    sol: c`def h_index(citations):
    n = len(citations)
    buckets = [0] * (n + 1)
    for c in citations:
        buckets[min(c, n)] += 1
    papers = 0
    for h in range(n, -1, -1):
        papers += buckets[h]          # papers with at least h citations
        if papers >= h:
            return h
    return 0`, ref: c`def h_index(citations):
    return max(h for h in range(len(citations) + 1) if sum(1 for c in citations if c >= h) >= h)`, gen: 'rand_list(R, R.randint(1, 10), lo=0, hi=12)', ex: ['h_index([7, 12, 9, 0, 2, 10, 2, 11, 11, 11]) == 7', 'h_index([3, 3, 9, 1, 2, 11, 8, 5]) == 4'] }),
  fn({ en: 'Children stand in a line with `ratings`. Each gets at least one candy, and a child with a higher rating than a neighbour gets more than that neighbour. Return the minimum total. Two passes: left-to-right, then right-to-left.', hi: 'Bachche `ratings` ke saath line mein khade hain. Har ek ko kam se kam ek candy, aur padosi se zyada rating wale bachche ko us padosi se zyada candy. Kam se kam kul candies. Do pass: left-se-right, phir right-se-left.', sig: 'candy(ratings)', one: true,
    sol: c`def candy(ratings):
    n = len(ratings)
    give = [1] * n
    for i in range(1, n):
        if ratings[i] > ratings[i - 1]:
            give[i] = give[i - 1] + 1
    for i in range(n - 2, -1, -1):
        if ratings[i] > ratings[i + 1]:
            give[i] = max(give[i], give[i + 1] + 1)
    return sum(give)`, ref: c`def candy(ratings):
    n = len(ratings)
    give = [1] * n
    changed = True
    while changed:
        changed = False
        for i in range(n):
            for j in (i - 1, i + 1):
                if 0 <= j < n and ratings[i] > ratings[j] and give[i] <= give[j]:
                    give[i] = give[j] + 1
                    changed = True
    return sum(give)`, gen: 'rand_list(R, R.randint(1, 10), lo=0, hi=5)', ex: ['candy([3, 3, 4, 5, 0, 2, 3, 2, 2, 1]) == 17', 'candy([3, 3, 4, 4, 2, 2, 5, 0]) == 11'] }),
  fn({ en: 'You may swap two digits of the non-negative integer `num` at most once. Return the largest number you can get. Record the last position of each digit, then for each digit from the left look for a bigger digit later.', hi: 'Non-negative integer `num` ke do digits zyada se zyada ek baar swap kar sakte ho. Sabse bada number return karo. Har digit ki aakhri position yaad rakho, phir left se har digit ke liye baad mein bada digit dhoondho.', sig: 'maximum_swap(num)', one: true,
    sol: c`def maximum_swap(num):
    d = list(str(num))
    last = {int(ch): i for i, ch in enumerate(d)}
    for i, ch in enumerate(d):
        for big in range(9, int(ch), -1):
            if last.get(big, -1) > i:
                j = last[big]
                d[i], d[j] = d[j], d[i]
                return int("".join(d))
    return num`, ref: c`def maximum_swap(num):
    s = list(str(num))
    best = num
    for i in range(len(s)):
        for j in range(i + 1, len(s)):
            t = s[:]
            t[i], t[j] = t[j], t[i]
            best = max(best, int("".join(t)))
    return best`, gen: 'R.randint(0, 10**8)', ex: ['maximum_swap(82711119) == 92711118', 'maximum_swap(39161154) == 93161154'] }),
  fn({ en: 'Return `True` if there are indices i < j < k with nums[i] < nums[j] < nums[k], in O(n) time and O(1) space (keep the smallest and second-smallest "tails").', hi: 'Agar indices i < j < k hon jahan nums[i] < nums[j] < nums[k] to `True`, O(n) time aur O(1) space mein (sabse chhoti aur doosri sabse chhoti "tails" rakho).', sig: 'increasing_triplet(nums)', one: true,
    sol: c`def increasing_triplet(nums):
    first = second = float("inf")
    for x in nums:
        if x <= first:
            first = x
        elif x <= second:
            second = x
        else:
            return True               # x > second > first, found in order
    return False`, ref: c`from itertools import combinations

def increasing_triplet(nums):
    return any(a < b < c for a, b, c in combinations(nums, 3))`, gen: 'rand_list(R, R.randint(0, 9), lo=0, hi=6)', ex: ['increasing_triplet([2, 0, 4, 0, 4, 3, 2, 0, 0]) is False', 'increasing_triplet([4, 2, 6, 4, 3, 5, 6]) is True'] }),
  fn({ en: 'Domino i shows tops[i] and bottoms[i]. Rotating swaps them. Return the minimum rotations so that all tops or all bottoms are equal, or −1. Only tops[0] or bottoms[0] can be the common value.', hi: 'Domino i tops[i] aur bottoms[i] dikhata hai. Rotate karne se ye adla-badli hote hain. Kam se kam rotations taaki saare tops ya saare bottoms barabar hon, ya −1. Sirf tops[0] ya bottoms[0] common value ho sakti hai.', sig: 'min_domino_rotations(tops, bottoms)',
    sol: c`def min_domino_rotations(tops, bottoms):
    best = -1
    for v in (tops[0], bottoms[0]):
        if all(v in (t, b) for t, b in zip(tops, bottoms)):
            need = min(sum(t != v for t in tops), sum(b != v for b in bottoms))
            best = need if best == -1 else min(best, need)
    return best`, ref: c`def min_domino_rotations(tops, bottoms):
    best = -1
    for v in range(1, 7):
        for row, other in ((tops, bottoms), (bottoms, tops)):
            if all(r == v or o == v for r, o in zip(row, other)):
                k = sum(1 for r in row if r != v)
                best = k if best == -1 else min(best, k)
    return best`, gen: '(lambda n: ([R.randint(1, 3) for _ in range(n)], [R.randint(1, 3) for _ in range(n)]))(R.randint(1, 6))', ex: ['min_domino_rotations([3, 2, 3, 3, 2, 3], [2, 3, 2, 2, 3, 1]) == 2', 'min_domino_rotations([1, 3, 2, 3], [2, 1, 1, 1]) == 1'] }),
  fn({ en: '`seats` has 1 (taken) and 0 (empty); at least one of each. Sit so that the distance to the closest person is maximal; return that distance. Consider the leading zeros, the trailing zeros, and half of each inner gap.', hi: '`seats` mein 1 (bhari) aur 0 (khaali); dono kam se kam ek. Aise baitho ki sabse paas ke insaan se doori maximum ho; wo doori return karo. Shuru ke zeros, aakhir ke zeros, aur har andar ke gap ka aadha dekho.', sig: 'max_dist_to_closest(seats)', one: true,
    sol: c`def max_dist_to_closest(seats):
    people = [i for i, s in enumerate(seats) if s == 1]
    best = max(people[0], len(seats) - 1 - people[-1])
    for a, b in zip(people, people[1:]):
        best = max(best, (b - a) // 2)
    return best`, ref: c`def max_dist_to_closest(seats):
    people = [i for i, s in enumerate(seats) if s]
    return max(min(abs(i - p) for p in people) for i, s in enumerate(seats) if s == 0)`, gen: '(lambda n: (lambda a: a if 0 in a and 1 in a else [1, 0] + a)([R.randint(0, 1) for _ in range(n)]))(R.randint(2, 12))', ex: ['max_dist_to_closest([0, 1, 0, 0, 0, 1, 0, 0, 1, 0, 1, 0]) == 2', 'max_dist_to_closest([0, 0, 0, 1, 1, 1, 1, 0]) == 3'] }),
  fn({ en: '`bank` is a list of strings of "0"/"1" (security devices). A beam joins every device in one non-empty row to every device in the next non-empty row. Return the number of beams.', hi: '`bank` "0"/"1" (security devices) ki strings ki list hai. Beam ek non-empty row ke har device ko agli non-empty row ke har device se jodti hai. Beams ki ginti.', sig: 'number_of_beams(bank)', one: true,
    sol: c`def number_of_beams(bank):
    total = prev = 0
    for row in bank:
        k = row.count("1")
        if k:
            total += prev * k
            prev = k
    return total`, gen: '(lambda w: [rand_str(R, w, "001") for _ in range(R.randint(1, 6))])(R.randint(1, 5))', ex: ['number_of_beams([\'00010\', \'00000\', \'00000\', \'10101\', \'10010\']) == 9', 'number_of_beams([\'0\', \'1\', \'0\', \'1\', \'0\']) == 1'] }),
  fn({ en: 'Distinct numbers play: compare arr[0] and arr[1], the larger stays at the front and the smaller goes to the back. The first number to win k rounds in a row wins. Return it (if k ≥ n the maximum always wins).', hi: 'Alag numbers khelte hain: arr[0] aur arr[1] compare, bada aage rehta aur chhota peeche jaata hai. Lagaatar k rounds jeetne wala pehla number jeetta hai. Use return karo (agar k ≥ n to maximum hamesha jeetta hai).', sig: 'get_winner(arr, k)',
    sol: c`def get_winner(arr, k):
    cur, wins = arr[0], 0
    for x in arr[1:]:
        if x > cur:
            cur, wins = x, 1
        else:
            wins += 1
        if wins == k:
            return cur
    return cur                # the maximum: it wins forever`, ref: c`from collections import deque

def get_winner(arr, k):
    if k >= len(arr):
        return max(arr)
    q = deque(arr)
    cur, wins = q.popleft(), 0
    while True:
        x = q.popleft()
        if x > cur:
            q.append(cur)
            cur, wins = x, 1
        else:
            q.append(x)
            wins += 1
        if wins == k:
            return cur`, gen: '(R.sample(range(1, 30), R.randint(2, 8)), R.randint(1, 10))', ex: ['get_winner([23, 11, 28, 12, 18, 29, 22, 15], 1) == 23', 'get_winner([2, 6, 5, 18, 20, 14], 9) == 20'] }),
  fn({ en: 'One operation adds 1 to any element. Return the minimum operations to make `nums` strictly increasing.', hi: 'Ek operation kisi element mein 1 jodta hai. `nums` ko strictly badhta banane ke kam se kam operations.', sig: 'min_ops_increasing(nums)', one: true,
    sol: c`def min_ops_increasing(nums):
    ops, prev = 0, None
    for x in nums:
        if prev is not None and x <= prev:
            ops += prev + 1 - x
            x = prev + 1
        prev = x
    return ops`, gen: 'rand_list(R, R.randint(1, 10), lo=1, hi=10)', ex: ['min_ops_increasing([1, 9, 10, 10, 3, 10, 5, 10, 7, 8]) == 45', 'min_ops_increasing([4, 7, 1, 1, 7, 4, 4, 8]) == 38'] }),
  fn({ en: 'Return a rearrangement with all elements < pivot first, then those equal to pivot, then those > pivot, keeping the relative order inside each group.', hi: 'Aisa sajaav return karo jisme pehle pivot se chhote, phir pivot ke barabar, phir bade elements hon, har group ke andar kram rakhte hue.', sig: 'pivot_array(nums, pivot)',
    sol: c`def pivot_array(nums, pivot):
    less = [x for x in nums if x < pivot]
    equal = [x for x in nums if x == pivot]
    more = [x for x in nums if x > pivot]
    return less + equal + more`, gen: '(lambda a: (a, R.choice(a)))(rand_list(R, R.randint(1, 10), lo=0, hi=9))', ex: ['pivot_array([9, 4, 1, 7, 1, 9, 9], 9) == [4, 1, 7, 1, 9, 9, 9]', 'pivot_array([7, 5, 9, 5], 5) == [5, 5, 7, 9]'] }),
  fn({ en: 'Ignoring runs of equal values, an index is a hill if its closest different neighbours on both sides are smaller, a valley if both are larger. Count hills and valleys (a run counts once).', hi: 'Barabar values ki runs ko ignore karke, index hill hai agar dono taraf ke sabse paas ke alag padosi chhote hon, valley agar dono bade hon. Hills aur valleys gino (run ek baar ginti hai).', sig: 'count_hill_valley(nums)', one: true,
    sol: c`def count_hill_valley(nums):
    a = [x for i, x in enumerate(nums) if i == 0 or x != nums[i - 1]]   # squash runs
    return sum(1 for i in range(1, len(a) - 1) if (a[i] > a[i - 1] and a[i] > a[i + 1]) or (a[i] < a[i - 1] and a[i] < a[i + 1]))`, gen: 'rand_list(R, R.randint(3, 12), lo=1, hi=4)', ex: ['count_hill_valley([2, 2, 1, 3, 4, 3, 3, 2, 1, 4, 4, 1]) == 4', 'count_hill_valley([1, 2, 1, 3, 3, 1, 4, 2]) == 5'] }),
  fn({ en: 'Choose a set of values and remove all their occurrences so that at least half the array is removed. Return the minimum size of that set (remove the most frequent values first).', hi: 'Values ka set chuno aur unki saari ghatnaayein hatao taaki kam se kam aadha array hat jaaye. Us set ka kam se kam size (sabse zyada aane wali values pehle hatao).', sig: 'min_set_size(arr)', one: true,
    sol: c`from collections import Counter

def min_set_size(arr):
    removed = chosen = 0
    for freq in sorted(Counter(arr).values(), reverse=True):
        removed += freq
        chosen += 1
        if removed * 2 >= len(arr):
            return chosen`, ref: c`from itertools import combinations
from collections import Counter

def min_set_size(arr):
    c = Counter(arr)
    vals = list(c)
    for k in range(1, len(vals) + 1):
        if any(sum(c[v] for v in combo) * 2 >= len(arr) for combo in combinations(vals, k)):
            return k`, gen: 'rand_list(R, 2 * R.randint(1, 5), lo=1, hi=6)', ex: ['min_set_size([4, 3, 1, 4, 4, 4, 6, 6, 4, 3]) == 1', 'min_set_size([5, 4, 1, 4, 2, 6, 5, 1]) == 2'] }),
  fn({ en: 'Return [a, b] where a is the sorted distinct values of nums1 not in nums2, and b the sorted distinct values of nums2 not in nums1.', hi: '[a, b] return karo jahan a, nums1 ki wo sorted distinct values jo nums2 mein nahi, aur b, nums2 ki wo jo nums1 mein nahi.', sig: 'find_difference(nums1, nums2)',
    sol: c`def find_difference(nums1, nums2):
    s1, s2 = set(nums1), set(nums2)
    return [sorted(s1 - s2), sorted(s2 - s1)]`, gen: '(rand_list(R, lo=0, hi=8), rand_list(R, lo=0, hi=8))', ex: ['find_difference([], [1, 4, 4, 7, 2, 0, 0]) == [[], [0, 1, 2, 4, 7]]', 'find_difference([7, 5], [6, 6]) == [[5, 7], [6]]'] }),
  fn({ en: 'Count pairs (r, c) such that row r and column c of the n × n grid are identical sequences. Count rows as tuples, then look up each column.', hi: 'Aise jode (r, c) gino jahan n × n grid ki row r aur column c same sequences hon. Rows ko tuples ki tarah gino, phir har column dhoondho.', sig: 'equal_pairs(grid)', one: true,
    sol: c`from collections import Counter

def equal_pairs(grid):
    rows = Counter(tuple(r) for r in grid)
    return sum(rows[tuple(col)] for col in zip(*grid))`, ref: c`def equal_pairs(grid):
    n = len(grid)
    return sum(1 for r in range(n) for c in range(n) if all(grid[r][k] == grid[k][c] for k in range(n)))`, gen: '(lambda n: [[R.randint(1, 2) for _ in range(n)] for _ in range(n)])(R.randint(1, 4))', ex: ['equal_pairs([[2, 1, 2, 2], [2, 1, 2, 1], [2, 2, 1, 1], [2, 2, 1, 1]]) == 2', 'equal_pairs([[1, 2, 2], [1, 2, 1], [1, 2, 1]]) == 0'] }),
  fn({ en: '`nums` has distinct values. Each operation [old, new] replaces the value old (present) by new (absent). Return the final list in O(n + m) with a value → index map.', hi: '`nums` mein alag values hain. Har operation [old, new] value old (maujood) ko new (gaayab) se badalta hai. Value → index map se O(n + m) mein final list.', sig: 'array_change(nums, operations)',
    sol: c`def array_change(nums, operations):
    a = nums[:]
    where = {v: i for i, v in enumerate(a)}
    for old, new in operations:
        i = where.pop(old)
        a[i] = new
        where[new] = i
    return a`, ref: c`def array_change(nums, operations):
    a = nums[:]
    for old, new in operations:
        a[a.index(old)] = new
    return a`, gen: '(lambda cur: (cur, (lambda f: f(f, cur, R.randint(0, 5)))(lambda f, st, k: [] if k == 0 else (lambda old, new: [[old, new]] + f(f, [new if x == old else x for x in st], k - 1))(R.choice(st), R.choice([v for v in range(1, 30) if v not in st])))))(R.sample(range(1, 30), R.randint(1, 6)))', ex: ['array_change([18, 15, 1, 3, 7, 28], []) == [18, 15, 1, 3, 7, 28]', 'array_change([1, 23, 10], []) == [1, 23, 10]'] }),
  fn({ en: 'Each deletion removes the first or last element. Return the minimum deletions to remove both the minimum and the maximum (distinct values): the best of front-only, back-only, or one from each side.', hi: 'Har deletion pehla ya aakhri element hataata hai. Minimum aur maximum (alag values) dono hataane ke kam se kam deletions: sirf aage se, sirf peeche se, ya ek-ek dono taraf se, inme sabse accha.', sig: 'minimum_deletions(nums)', one: true,
    sol: c`def minimum_deletions(nums):
    n = len(nums)
    i, j = sorted((nums.index(min(nums)), nums.index(max(nums))))
    return min(j + 1, n - i, i + 1 + n - j)`, ref: c`def minimum_deletions(nums):
    n = len(nums)
    lo, hi = min(nums), max(nums)
    best = n
    for a in range(n + 1):
        for b in range(n - a + 1):
            rest = nums[a:n - b]
            if lo not in rest and hi not in rest:
                best = min(best, a + b)
    return best`, gen: 'R.sample(range(-20, 20), R.randint(1, 8))', ex: ['minimum_deletions([-19, -20, 13, -14, -18, -11, 10, -4]) == 3', 'minimum_deletions([-8, -18, 1, -12, 19, 11]) == 4'] }),
  fn({ en: 'Return x if exactly x numbers of `nums` (non-negative) are ≥ x; such x is unique if it exists; otherwise return −1.', hi: 'x return karo agar `nums` (non-negative) ke bilkul x numbers ≥ x hon; aisa x ho to unique hai; warna −1.', sig: 'special_array(nums)', one: true,
    sol: c`def special_array(nums):
    n = len(nums)
    count = [0] * (n + 1)
    for v in nums:
        count[min(v, n)] += 1
    at_least = 0
    for x in range(n, -1, -1):
        at_least += count[x]
        if at_least == x:
            return x
    return -1`, ref: c`def special_array(nums):
    for x in range(len(nums) + 1):
        if sum(1 for v in nums if v >= x) == x:
            return x
    return -1`, gen: 'rand_list(R, R.randint(1, 10), lo=0, hi=10)', ex: ['special_array([6, 10, 3, 1, 10, 10, 3, 5, 10, 7]) == 6', 'special_array([7, 5, 5, 3, 4, 9, 5, 6]) == -1'] }),
  fn({ en: 'Return the maximum nums[j] − nums[i] with i < j and nums[i] < nums[j], or −1 if no such pair. One pass with the running minimum.', hi: 'Maximum nums[j] − nums[i] jahan i < j aur nums[i] < nums[j], ya −1 agar aisi jodi na ho. Running minimum ke saath ek pass.', sig: 'maximum_difference(nums)', one: true,
    sol: c`def maximum_difference(nums):
    best, low = -1, nums[0]
    for x in nums[1:]:
        if x > low:
            best = max(best, x - low)
        low = min(low, x)
    return best`, ref: c`def maximum_difference(nums):
    return max([nums[j] - nums[i] for i in range(len(nums)) for j in range(i + 1, len(nums)) if nums[i] < nums[j]], default=-1)`, gen: 'rand_list(R, R.randint(2, 10), lo=1, hi=20)', ex: ['maximum_difference([8, 13, 17, 12, 19, 12, 20, 2, 14, 18]) == 16', 'maximum_difference([20, 4, 3, 18, 6, 20, 1]) == 17'] }),
  fn({ en: 'Return `True` if every two 1s in the binary list are separated by at least k zeros.', hi: 'Agar binary list ke har do 1s ke beech kam se kam k zeros hon to `True`.', sig: 'k_length_apart(nums, k)',
    sol: c`def k_length_apart(nums, k):
    last = None
    for i, x in enumerate(nums):
        if x == 1:
            if last is not None and i - last - 1 < k:
                return False
            last = i
    return True`, gen: '([R.choice([0, 0, 1]) for _ in range(R.randint(1, 12))], R.randint(0, 3))', ex: ['k_length_apart([0, 1, 1, 1, 0, 0, 1, 0, 0, 0, 0, 1], 2) is False', 'k_length_apart([0, 0, 0, 0, 0, 1], 2) is True'] }),

  h('Practice: full programs (stdin → stdout)', 'Practice: poore programs (stdin → stdout)'),
  p(`Each program below reads its input from the **Input** box (standard input) and prints the answer exactly as described. Use \`input()\` or \`sys.stdin\`. Extra spaces at line ends are ignored, but the numbers and line order must match.`,
    `Neeche ka har program apna input **Input** box (standard input) se padhta hai aur jawab bilkul bataaye tareeke se print karta hai. \`input()\` ya \`sys.stdin\` use karo. Line ke aakhir ke extra spaces ignore hote hain, lekin numbers aur lines ka kram milna chahiye.`),
  prog({ en: '**Two diagonals.** Read n, then n lines of n integers (a square matrix). Print the absolute difference between the sums of its two diagonals.', hi: '**Do diagonals.** n padho, phir n integers ki n lines (square matrix). Uske do diagonals ke jodon ka absolute farak print karo.',
    sol: c`n = int(input())
m = [list(map(int, input().split())) for _ in range(n)]
primary = sum(m[i][i] for i in range(n))
secondary = sum(m[i][n - 1 - i] for i in range(n))
print(abs(primary - secondary))`, inputs: ['3\n4 1 7\n2 9 3\n-5 6 8'], gen: '(lambda n: f"{n}\\n" + "\\n".join(" ".join(str(R.randint(-20, 20)) for _ in range(n)) for _ in range(n)))(R.randint(1, 5))' }),
  prog({ en: '**Plus minus**. Read n and a line of n integers. Print three lines: the fraction of positive, negative and zero values, each with exactly 6 digits after the decimal point.', hi: '**Plus minus**. n aur n integers ki line padho. Teen lines print karo: positive, negative aur zero values ka fraction, har ek decimal ke baad bilkul 6 digits ke saath.',
    sol: c`n = int(input())
a = list(map(int, input().split()))
print(f"{sum(x > 0 for x in a) / n:.6f}")
print(f"{sum(x < 0 for x in a) / n:.6f}")
print(f"{sum(x == 0 for x in a) / n:.6f}")`, inputs: ['6\n-4 3 -9 0 4 1'], gen: NUMS_IN(-3, 3, 10) }),
  prog({ en: '**Mini-max sum**. Read 5 positive integers on one line. Print the minimum and maximum sums obtainable by adding exactly 4 of them, separated by a space.', hi: '**Mini-max sum**. Ek line par 5 positive integers padho. Bilkul 4 ko jodkar milne wale minimum aur maximum jod, space se alag, print karo.',
    sol: c`a = list(map(int, input().split()))
total = sum(a)
print(total - max(a), total - min(a))`, inputs: ['1 2 3 4 5'], gen: '" ".join(str(R.randint(1, 10**9)) for _ in range(5))' }),
  prog({ en: '**Tallest candles**. Read n and n candle heights. Print how many candles are the tallest.', hi: '**Sabse lambi mombattiyan**. n aur n mombatti heights padho. Kitni mombattiyan sabse lambi hain, print karo.',
    sol: c`n = int(input())
h = list(map(int, input().split()))
print(h.count(max(h)))`, inputs: ['4\n3 2 1 3'], gen: NUMS_IN(1, 5, 10) }),
  prog({ en: '**Left rotation**. The first line has n and d. The second line has n integers. Print the array rotated left by d positions, space-separated.', hi: '**Left rotation**. Pehli line mein n aur d. Doosri line mein n integers. d positions left rotate kiya array space se alag print karo.',
    sol: c`n, d = map(int, input().split())
a = input().split()
d %= n
print(*(a[d:] + a[:d]))`, inputs: ['5 4\n1 2 3 4 5'], gen: '(lambda a, d: f"{len(a)} {d}\\n" + " ".join(map(str, a)))(rand_list(R, R.randint(1, 8)), R.randint(0, 20))' }),
  prog({ en: '**Array manipulation** (difference array). The first line has n and m. Each of the next m lines has a b k: add k to every position a..b (1-indexed) of an array of n zeros. Print the maximum value after all operations.', hi: '**Array manipulation** (difference array). Pehli line mein n aur m. Agli m lines mein a b k: n zeros ke array ki har position a..b (1-indexed) mein k jodo. Saare operations ke baad maximum value print karo.',
    sol: c`import sys
data = sys.stdin.read().split()
n, m = int(data[0]), int(data[1])
diff = [0] * (n + 2)
for q in range(m):
    a, b, k = map(int, data[2 + 3 * q:5 + 3 * q])
    diff[a] += k
    diff[b + 1] -= k
best = run = 0
for i in range(1, n + 1):
    run += diff[i]
    best = max(best, run)
print(best)`, inputs: ['5 3\n1 2 100\n2 5 100\n3 4 100'], gen: '(lambda n: (lambda ops: f"{n} {len(ops)}\\n" + "\\n".join(f"{a} {b} {k}" for a, b, k in ops))([(*sorted((R.randint(1, n), R.randint(1, n))), R.randint(0, 50)) for _ in range(R.randint(1, 6))]))(R.randint(1, 10))' }),
  prog({ en: '**Sparse arrays**. Read n strings (one per line), then q queries (one per line). For each query print how many times it appears among the strings.', hi: '**Sparse arrays**. n strings (har line ek) padho, phir q queries (har line ek). Har query ke liye print karo ki wo strings mein kitni baar aati hai.',
    sol: c`from collections import Counter
n = int(input())
count = Counter(input().strip() for _ in range(n))
q = int(input())
for _ in range(q):
    print(count[input().strip()])`, inputs: ['4\naba\nbaba\naba\nxzxb\n3\naba\nxzxb\nab'], gen: '(lambda ws, qs: f"{len(ws)}\\n" + "\\n".join(ws) + f"\\n{len(qs)}\\n" + "\\n".join(qs))([rand_str(R, R.randint(1, 3), "ab") for _ in range(R.randint(1, 6))], [rand_str(R, R.randint(1, 3), "ab") for _ in range(R.randint(1, 4))])' }),
  prog({ en: '**Longest increasing run** (contest style). Read n and n integers. Print the length of the longest contiguous strictly increasing segment.', hi: '**Sabse lambi badhti run** (contest style). n aur n integers padho. Sabse lambe lagaatar strictly badhte hisse ki lambai print karo.',
    sol: c`n = int(input())
a = list(map(int, input().split()))
best = run = 1
for i in range(1, n):
    run = run + 1 if a[i] > a[i - 1] else 1
    best = max(best, run)
print(best)`, inputs: ['6\n4 9 3 5 8 8', '4\n7 7 7 7'], gen: NUMS_IN(1, 6, 10) }),
  prog({ en: '**Team problems** (contest style). Read n, then n lines with three 0/1 numbers: whether each of three friends is sure about a problem. They solve a problem if at least two are sure. Print how many problems they solve.', hi: '**Team problems** (contest style). n padho, phir n lines jinme teen 0/1 numbers: teen doston mein se har ek ko problem ka yakeen hai ya nahi. Kam se kam do ko yakeen ho to problem hal. Kitne problems hal hote hain, print karo.',
    sol: c`n = int(input())
solved = 0
for _ in range(n):
    if sum(map(int, input().split())) >= 2:
        solved += 1
print(solved)`, inputs: ['4\n0 1 1\n0 0 1\n1 1 1\n1 0 1'], gen: '(lambda n: f"{n}\\n" + "\\n".join(" ".join(str(R.randint(0, 1)) for _ in range(3)) for _ in range(n)))(R.randint(1, 8))' }),
  prog({ en: '**OPPE-style: running balance**. The first line has n. The next line has n integers: deposits (positive) and withdrawals (negative) in order, starting from balance 0. Print the final balance on the first line, and on the second line the 1-based index of the first transaction after which the balance became negative, or -1 if it never did.', hi: '**OPPE-style: running balance**. Pehli line mein n. Agli line mein kram se n integers: deposits (positive) aur withdrawals (negative), balance 0 se shuru. Pehli line par final balance print karo, aur doosri line par us pehle transaction ka 1-based index jiske baad balance negative hua, ya -1 agar kabhi nahi hua.',
    sol: c`n = int(input())
tx = list(map(int, input().split()))
balance, first_negative = 0, -1
for i, t in enumerate(tx, start=1):
    balance += t
    if balance < 0 and first_negative == -1:
        first_negative = i
print(balance)
print(first_negative)`, inputs: ['5\n100 -30 -80 50 -10', '3\n10 20 -5'], gen: NUMS_IN(-50, 50, 8) }),
  prog({ en: '**OPPE-style: second highest marks**. Read n, then n lines "name marks". Print the names of all students with the **second highest distinct** marks, in alphabetical order, one per line. If everyone has the same marks print "NONE".', hi: '**OPPE-style: doosre sabse zyada marks**. n padho, phir n lines "name marks". **Doosre sabse zyada distinct** marks wale saare students ke naam alphabetical kram mein, har line ek, print karo. Agar sabke marks same hon to "NONE" print karo.',
    sol: c`n = int(input())
rows = []
for _ in range(n):
    name, marks = input().split()
    rows.append((name, int(marks)))
distinct = sorted({m for _, m in rows}, reverse=True)
if len(distinct) < 2:
    print("NONE")
else:
    for name in sorted(name for name, m in rows if m == distinct[1]):
        print(name)`, inputs: ['5\nasha 80\nravi 92\nmeena 80\nzoya 75\naman 92', '2\na 50\nb 50'], gen: '(lambda names: f"{len(names)}\\n" + "\\n".join(f"{nm} {R.choice([60, 70, 80, 90])}" for nm in names))(R.sample(["asha", "ravi", "meena", "zoya", "aman", "kiran", "neel"], R.randint(1, 6)))' }),
);
