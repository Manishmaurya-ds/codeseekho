// DSA › Hashing › 3. Prefix sums + hash maps, and key transformations. Original lesson written for CodeSeekho.
import { c, p, h, tip, warn, ex, show, quiz, mcq, out, fn, lesson } from '../kit.js';

export default lesson('hashing-prefix', 'Prefix sums meet hash maps', 'Prefix sums aur hash maps saath mein',
  p(`Sliding windows need non-negative numbers. When values can be **negative**, combine **prefix sums** with a **hash map** instead.

Let P[j] be the sum of the first j numbers. The subarray nums[i..j − 1] sums to k exactly when **P[j] − P[i] = k**, i.e. P[i] = P[j] − k. So scan once, keep a Counter of the prefix sums seen so far, and at each j add \`count[P[j] − k]\`. Start the Counter with \`{0: 1}\` for the empty prefix. O(n) time.

The same skeleton answers many questions by changing **what you store** and **what you look up**:
- **count** of earlier prefixes → number of subarrays;
- **first index** of each prefix → longest subarray;
- prefix **mod k** → subarrays whose sum is divisible by k;
- prefix **XOR** → subarrays with a given XOR;
- prefix **parity bitmask** (bit c flips when letter c appears) → substrings where every letter count is even;
- a **balance** (+1 for one kind, −1 for another) → equal numbers of 0s and 1s.

A related trick is **key transformation**: rewrite a pair condition so each side depends on one index only. "j − i = nums[j] − nums[i]" becomes "nums[i] − i = nums[j] − j": now group by the key nums[x] − x.`,
    `Sliding windows ko non-negative numbers chahiye. Jab values **negative** ho sakein, to iske bajaye **prefix sums** ko **hash map** ke saath jodo.

P[j] ko pehle j numbers ka jod maano. Subarray nums[i..j − 1] ka jod tabhi k hai jab **P[j] − P[i] = k**, yaani P[i] = P[j] − k. To ek baar scan karo, ab tak dekhe prefix sums ka Counter rakho, aur har j par \`count[P[j] − k]\` jodo. Khaali prefix ke liye Counter \`{0: 1}\` se shuru karo. O(n) time.

Yahi dhaancha **kya rakhte ho** aur **kya dhoondhte ho** badalkar kai sawaalon ka jawab deta hai:
- pehle ke prefixes ki **ginti** → subarrays ki ginti;
- har prefix ka **pehla index** → sabse lamba subarray;
- prefix **mod k** → wo subarrays jinka jod k se divisible ho;
- prefix **XOR** → diye XOR wale subarrays;
- prefix **parity bitmask** (letter c aane par bit c palatti hai) → wo substrings jahan har letter ki ginti even ho;
- **balance** (ek tarah ke liye +1, doosri ke liye −1) → barabar 0s aur 1s.

Ek juda trick **key transformation** hai: jodi ki shart aise likho ki har taraf ek hi index par nirbhar ho. "j − i = nums[j] − nums[i]" ban jaata hai "nums[i] − i = nums[j] − j": ab key nums[x] − x se group karo.`),

  h('Counting subarrays with sum k', 'Jod k wale subarrays ginna'),
  ex('Prefix sums with a Counter', 'Counter ke saath prefix sums', c`from collections import Counter

def subarray_sum(nums, k):
    seen = Counter({0: 1})        # the empty prefix
    total = prefix = 0
    for x in nums:
        prefix += x
        total += seen[prefix - k]  # earlier prefixes P with prefix - P == k
        seen[prefix] += 1
    return total

print(subarray_sum([1, 1, 1], 2), subarray_sum([3, 4, -7, 3, 1, 3, 1, -4, -2, -2], 7))`,
    `- At each position, every earlier prefix equal to \`prefix − k\` marks the start of a subarray ending here with sum k.
- Order matters: look up **before** adding the current prefix, otherwise k = 0 would count the empty subarray.
- Negative numbers are no problem, unlike sliding windows. The second example has 6 such subarrays.`,
    `- Har position par, \`prefix − k\` ke barabar har pehla prefix yahan khatam hone wale jod k ke subarray ki shuruaat batata hai.
- Kram zaroori hai: current prefix jodne se **pehle** dhoondho, warna k = 0 khaali subarray gin lega.
- Negative numbers koi dikkat nahi, sliding windows ke ulat. Doosre udaharan mein aise 6 subarrays hain.`),
  ex('Longest subarray with equal 0s and 1s', 'Barabar 0s aur 1s wala sabse lamba subarray', c`def find_max_length(nums):
    first = {0: -1}               # balance -> first index where it appeared
    balance = best = 0
    for i, x in enumerate(nums):
        balance += 1 if x == 1 else -1
        if balance in first:
            best = max(best, i - first[balance])   # same balance: equal counts between
        else:
            first[balance] = i
    return best

print(find_max_length([0, 1, 0, 0, 1, 1, 0]))`,
    `- Count +1 for a 1 and −1 for a 0. A stretch with equal 0s and 1s leaves the balance unchanged.
- To get the **longest** stretch we store only the **first** index of each balance and never overwrite it. Starting with {0: −1} handles stretches that begin at index 0.
- Here indices 0..5 hold three 0s and three 1s: length 6.`,
    `- 1 ke liye +1 aur 0 ke liye −1 gino. Barabar 0s aur 1s wala hissa balance ko nahi badalta.
- **Sabse lamba** hissa paane ke liye har balance ka sirf **pehla** index rakhte hain aur kabhi overwrite nahi karte. {0: −1} se shuru karna index 0 se shuru hone wale hisse sambhaalta hai.
- Yahan indices 0..5 mein teen 0 aur teen 1 hain: lambai 6.`),
  tip(`Count of subarrays → store **counts**. Longest subarray → store the **first index**. Shortest subarray → store the **last index** (overwrite as you go).`,
    `Subarrays ki ginti → **counts** rakho. Sabse lamba subarray → **pehla index** rakho. Sabse chhota subarray → **aakhri index** rakho (chalte hue overwrite karo).`),
  warn(`With "divisible by k" use \`prefix % k\` as the key. Python's % is always non-negative for positive k, so negative numbers work; in other languages you must fix negative remainders.`,
    `"k se divisible" mein key \`prefix % k\` use karo. Positive k ke liye Python ka % hamesha non-negative hai, isliye negative numbers chalte hain; doosri languages mein negative remainders theek karne padte hain.`),

  quiz(
    mcq('Why start the prefix Counter with {0: 1}?', 'Prefix Counter {0: 1} se kyun shuru karein?', [['So subarrays starting at index 0 are counted', 'Taaki index 0 se shuru hone wale subarrays gine jaayein'], ['To avoid division by zero', 'Zero se bhaag bachane'], ['It is required by Counter', 'Counter ki zaroorat']], 0, 'The empty prefix has sum 0.', 'Khaali prefix ka jod 0.'),
    mcq('For the LONGEST subarray with a property, store each key\'s…', 'Kisi gun wale SABSE LAMBE subarray ke liye har key ka kya rakho?', [['first index', 'pehla index'], ['last index', 'aakhri index'], ['count', 'ginti']], 0, 'The earliest start gives the longest stretch.', 'Sabse pehli shuruaat sabse lamba hissa deti hai.'),
    mcq('Subarrays with sum divisible by k correspond to pairs of prefixes with equal…', 'k se divisible jod wale subarrays kis cheez ke barabar prefixes ki jodi hain?', ['prefix % k', 'prefix', 'prefix // k', 'prefix XOR k'], 0, 'Equal remainders: the difference is a multiple of k.', 'Barabar remainders: farak k ka multiple.'),
    out('from collections import Counter\nseen, pre, tot = Counter({0: 1}), 0, 0\nfor x in [2, -2, 2]:\n    pre += x\n    tot += seen[pre]\n    seen[pre] += 1\nprint(tot)', 2, 'Zero-sum subarrays: [2, −2] and [−2, 2].', 'Zero-jod subarrays: [2, −2] aur [−2, 2].'),
  ),

  h('Practice: prefix + hash map', 'Practice: prefix + hash map'),
  fn({ en: 'Count the subarrays whose sum equals k (numbers may be negative). O(n).', hi: 'Wo subarrays gino jinka jod k ho (numbers negative ho sakte hain). O(n).', sig: 'subarray_sum(nums, k)',
    sol: c`from collections import Counter

def subarray_sum(nums, k):
    seen = Counter({0: 1})
    total = prefix = 0
    for x in nums:
        prefix += x
        total += seen[prefix - k]
        seen[prefix] += 1
    return total`, ref: c`def subarray_sum(nums, k):
    n = len(nums)
    return sum(1 for i in range(n) for j in range(i + 1, n + 1) if sum(nums[i:j]) == k)`, gen: '(rand_list(R, lo=-3, hi=3, nmax=10), R.randint(-3, 3))', big: '([R.randint(-5, 5) for _ in range(200000)], 3)', limit: 2, ex: ['subarray_sum([-3, -3, -3, -2, -3, -2, 3, 0, -1, -1], 0) == 2', 'subarray_sum([1, -2, -2, 1, -3, 2], -3) == 4'] }),
  fn({ en: 'Count the subarrays with sum exactly 0.', hi: 'Bilkul 0 jod wale subarrays gino.', sig: 'count_zero_sum(nums)', one: true,
    sol: c`from collections import Counter

def count_zero_sum(nums):
    seen = Counter({0: 1})
    prefix = total = 0
    for x in nums:
        prefix += x
        total += seen[prefix]
        seen[prefix] += 1
    return total`, ref: c`def count_zero_sum(nums):
    n = len(nums)
    return sum(1 for i in range(n) for j in range(i + 1, n + 1) if sum(nums[i:j]) == 0)`, gen: 'rand_list(R, lo=-3, hi=3, nmax=12)', ex: ['count_zero_sum([6, -1, -3, 4, -2, 2, 4, 6, -12, -7]) == 4', 'count_zero_sum([1, 2]) == 0'] }),
  fn({ en: 'Return the length of the longest subarray summing to k (0 if none). Store the first index of each prefix sum.', hi: 'k jod wale sabse lambe subarray ki lambai (koi na ho to 0). Har prefix sum ka pehla index rakho.', sig: 'max_sub_array_len(nums, k)',
    sol: c`def max_sub_array_len(nums, k):
    first = {0: -1}
    prefix = best = 0
    for i, x in enumerate(nums):
        prefix += x
        if prefix - k in first:
            best = max(best, i - first[prefix - k])
        if prefix not in first:
            first[prefix] = i
    return best`, ref: c`def max_sub_array_len(nums, k):
    n = len(nums)
    return max([j - i for i in range(n) for j in range(i + 1, n + 1) if sum(nums[i:j]) == k], default=0)`, gen: '(rand_list(R, lo=-3, hi=3, nmax=10), R.randint(-3, 3))', ex: ['max_sub_array_len([-3, -1, -2, 3, -1, -3, 0, -3, -2, -2], -3) == 5', 'max_sub_array_len([0, -3, 3, 3, 3, 1, 1], 3) == 4'] }),
  fn({ en: 'Return the length of the longest contiguous subarray of the binary list with equal numbers of 0s and 1s.', hi: 'Binary list ke us sabse lambe lagaatar subarray ki lambai jisme 0s aur 1s barabar hon.', sig: 'find_max_length(nums)', one: true,
    sol: c`def find_max_length(nums):
    first = {0: -1}
    balance = best = 0
    for i, x in enumerate(nums):
        balance += 1 if x == 1 else -1
        if balance in first:
            best = max(best, i - first[balance])
        else:
            first[balance] = i
    return best`, ref: c`def find_max_length(nums):
    n = len(nums)
    return max([j - i for i in range(n) for j in range(i + 1, n + 1) if nums[i:j].count(0) == nums[i:j].count(1)], default=0)`, gen: '[R.randint(0, 1) for _ in range(R.randint(0, 12))]', big: '[R.randint(0, 1) for _ in range(200000)]', limit: 2, ex: ['find_max_length([1, 0, 1, 0, 0, 1, 0, 1, 1, 0, 1, 0]) == 12', 'find_max_length([1, 0, 0, 1, 0, 1, 0, 1]) == 8'] }),
  fn({ en: 'Return `True` if there is a subarray of length **at least 2** whose sum is a multiple of k (k ≥ 1). Store the first index of each prefix % k.', hi: 'Agar lambai **kam se kam 2** ka aisa subarray ho jiska jod k (k ≥ 1) ka multiple ho to `True`. Har prefix % k ka pehla index rakho.', sig: 'check_subarray_sum(nums, k)',
    sol: c`def check_subarray_sum(nums, k):
    first = {0: -1}
    prefix = 0
    for i, x in enumerate(nums):
        prefix = (prefix + x) % k
        if prefix in first:
            if i - first[prefix] >= 2:
                return True
        else:
            first[prefix] = i
    return False`, ref: c`def check_subarray_sum(nums, k):
    n = len(nums)
    return any(sum(nums[i:j]) % k == 0 for i in range(n) for j in range(i + 2, n + 1))`, gen: '(rand_list(R, lo=0, hi=9, nmax=8), R.randint(1, 10))', ex: ['check_subarray_sum([1, 8, 5, 1, 7, 5, 9, 2], 10) is False', 'check_subarray_sum([4, 3, 7, 2, 8, 3], 10) is True'] }),
  fn({ en: 'Count the (non-empty) subarrays whose sum is divisible by k (numbers may be negative).', hi: 'Wo (non-empty) subarrays gino jinka jod k se divisible ho (numbers negative ho sakte hain).', sig: 'subarrays_div_by_k(nums, k)',
    sol: c`from collections import Counter

def subarrays_div_by_k(nums, k):
    seen = Counter({0: 1})
    prefix = total = 0
    for x in nums:
        prefix = (prefix + x) % k
        total += seen[prefix]
        seen[prefix] += 1
    return total`, ref: c`def subarrays_div_by_k(nums, k):
    n = len(nums)
    return sum(1 for i in range(n) for j in range(i + 1, n + 1) if sum(nums[i:j]) % k == 0)`, gen: '(rand_list(R, lo=-6, hi=6, nmax=10), R.randint(2, 6))', ex: ['subarrays_div_by_k([-6, -3, -5, -2, -4, 0, -5, 3, -3, -4], 5) == 14', 'subarrays_div_by_k([-1, -3, -3, 6, -5, 4], 4) == 3'] }),
  fn({ en: 'Remove the **shortest** (possibly empty, but not the whole array) subarray so that the remaining sum is divisible by p. Return its length, or −1. Need a subarray with sum ≡ total (mod p); store the last index of each prefix mod p.', hi: 'Sabse **chhota** (khaali ho sakta hai, poora array nahi) subarray hatao taaki bacha jod p se divisible ho. Uski lambai, ya −1. Aisa subarray chahiye jiska jod ≡ total (mod p); har prefix mod p ka aakhri index rakho.', sig: 'min_subarray_div(nums, p)',
    sol: c`def min_subarray_div(nums, p):
    need = sum(nums) % p
    if need == 0:
        return 0
    last = {0: -1}
    prefix = 0
    best = len(nums)
    for i, x in enumerate(nums):
        prefix = (prefix + x) % p
        want = (prefix - need) % p
        if want in last:
            best = min(best, i - last[want])
        last[prefix] = i
    return best if best < len(nums) else -1`, ref: c`def min_subarray_div(nums, p):
    n, total = len(nums), sum(nums)
    if total % p == 0:
        return 0
    best = -1
    for length in range(1, n):
        for i in range(n - length + 1):
            if (total - sum(nums[i:i + length])) % p == 0:
                return length
    return best`, gen: '(rand_list(R, R.randint(1, 8), lo=1, hi=9), R.randint(2, 7))', ex: ['min_subarray_div([3, 7, 7, 1, 8, 4, 1, 7], 7) == 1', 'min_subarray_div([3, 9, 9, 4, 6, 2, 2], 6) == 5'] }),
  fn({ en: 'A day is tiring if hours > 8. Return the length of the longest interval where tiring days are **strictly more** than non-tiring days. With balance s (+1 / −1): if s > 0 the whole prefix works; otherwise look for the first index of s − 1.', hi: 'Din thakaane wala hai agar hours > 8. Sabse lamba interval jisme thakaane wale din baaki dinon se **strictly zyada** hon. Balance s (+1 / −1) ke saath: agar s > 0 to poora prefix chalta hai; warna s − 1 ka pehla index dhoondho.', sig: 'longest_wpi(hours)', one: true,
    sol: c`def longest_wpi(hours):
    first = {}
    s = best = 0
    for i, h in enumerate(hours):
        s += 1 if h > 8 else -1
        if s > 0:
            best = i + 1
        else:
            if s - 1 in first:
                best = max(best, i - first[s - 1])
            first.setdefault(s, i)
    return best`, ref: c`def longest_wpi(hours):
    n = len(hours)
    return max([j - i for i in range(n) for j in range(i + 1, n + 1) if sum(1 if h > 8 else -1 for h in hours[i:j]) > 0], default=0)`, gen: '[R.choice([6, 9]) for _ in range(R.randint(1, 12))]', ex: ['longest_wpi([6, 9, 6, 9, 9, 6, 6, 6, 6, 9, 9, 9]) == 11', 'longest_wpi([9, 9, 6, 6, 9, 6, 9, 9]) == 8'] }),
  fn({ en: 'Count the subarrays whose XOR equals k, using prefix XORs in a Counter.', hi: 'Wo subarrays gino jinka XOR k ho, Counter mein prefix XORs se.', sig: 'count_xor_subarrays(nums, k)',
    sol: c`from collections import Counter

def count_xor_subarrays(nums, k):
    seen = Counter({0: 1})
    px = total = 0
    for x in nums:
        px ^= x
        total += seen[px ^ k]
        seen[px] += 1
    return total`, ref: c`from functools import reduce

def count_xor_subarrays(nums, k):
    n = len(nums)
    return sum(1 for i in range(n) for j in range(i + 1, n + 1) if reduce(lambda a, b: a ^ b, nums[i:j]) == k)`, gen: '(rand_list(R, lo=0, hi=7, nmax=10), R.randint(0, 7))', ex: ['count_xor_subarrays([4, 2, 2, 6, 4], 6) == 4', 'count_xor_subarrays([5, 6, 7, 8, 9], 5) == 2'] }),
  fn({ en: 'A subarray is beautiful if repeatedly removing the same bit from two of its numbers can make all of them 0; that happens exactly when its XOR is 0. Count beautiful subarrays.', hi: 'Subarray beautiful hai agar uske do numbers se baar-baar same bit hataakar sab 0 ho sakein; ye tabhi hota hai jab uska XOR 0 ho. Beautiful subarrays gino.', sig: 'beautiful_subarrays(nums)', one: true,
    sol: c`from collections import Counter

def beautiful_subarrays(nums):
    seen = Counter({0: 1})
    px = total = 0
    for x in nums:
        px ^= x
        total += seen[px]
        seen[px] += 1
    return total`, gen: 'rand_list(R, lo=0, hi=7, nmax=12)', ex: ['beautiful_subarrays([0, 3, 3, 4, 6, 6, 5, 2, 3, 0, 5, 3]) == 12', 'beautiful_subarrays([5, 1, 5, 4, 4, 5, 0, 4]) == 6'] }),
  fn({ en: 'Return the length of the longest substring in which each vowel a, e, i, o, u appears an even number of times. Keep a 5-bit parity mask and the first index of each mask.', hi: 'Us sabse lambi substring ki lambai jisme har vowel a, e, i, o, u even baar aaye. 5-bit parity mask aur har mask ka pehla index rakho.', sig: 'find_the_longest_substring(s)', one: true,
    sol: c`def find_the_longest_substring(s):
    bit = {v: 1 << i for i, v in enumerate("aeiou")}
    first = {0: -1}
    mask = best = 0
    for i, ch in enumerate(s):
        mask ^= bit.get(ch, 0)
        if mask in first:
            best = max(best, i - first[mask])
        else:
            first[mask] = i
    return best`, ref: c`def find_the_longest_substring(s):
    n = len(s)
    return max([j - i for i in range(n) for j in range(i, n + 1) if all(s[i:j].count(v) % 2 == 0 for v in "aeiou")], default=0)`, gen: 'rand_str(R, R.randint(0, 14), "aeixb")', ex: ['find_the_longest_substring(\'xbiaaeaaaabiea\') == 13', 'find_the_longest_substring(\'axxaaixaaieeix\') == 11'] }),
  fn({ en: '`word` uses letters a–j. A substring is wonderful if **at most one** letter appears an odd number of times. Count wonderful substrings: for each prefix mask add count[mask] plus count[mask ^ (1 << c)] for the 10 letters.', hi: '`word` mein letters a–j hain. Substring wonderful hai agar **zyada se zyada ek** letter odd baar aaye. Wonderful substrings gino: har prefix mask par count[mask] plus 10 letters ke liye count[mask ^ (1 << c)] jodo.', sig: 'wonderful_substrings(word)', one: true,
    sol: c`def wonderful_substrings(word):
    count = [0] * 1024
    count[0] = 1
    mask = total = 0
    for ch in word:
        mask ^= 1 << (ord(ch) - 97)
        total += count[mask]                       # all letters even
        for c in range(10):
            total += count[mask ^ (1 << c)]        # exactly letter c odd
        count[mask] += 1
    return total`, ref: c`from collections import Counter

def wonderful_substrings(word):
    n = len(word)
    return sum(1 for i in range(n) for j in range(i + 1, n + 1) if sum(v % 2 for v in Counter(word[i:j]).values()) <= 1)`, gen: 'rand_str(R, R.randint(1, 12), "abc")', ex: ['wonderful_substrings(\'cbbabababbaa\') == 54', 'wonderful_substrings(\'bcbbbacccaca\') == 44'] }),
  fn({ en: 'A substring of the digit string `s` is awesome if its digits can be rearranged into a palindrome (at most one digit has an odd count). Return the length of the longest awesome substring. Store the first index of each 10-bit mask.', hi: 'Digit string `s` ki substring awesome hai agar uske digits palindrome mein saj sakein (zyada se zyada ek digit ki ginti odd). Sabse lambi awesome substring ki lambai. Har 10-bit mask ka pehla index rakho.', sig: 'longest_awesome(s)', one: true,
    sol: c`def longest_awesome(s):
    first = {0: -1}
    mask = best = 0
    for i, ch in enumerate(s):
        mask ^= 1 << int(ch)
        if mask in first:
            best = max(best, i - first[mask])
        for d in range(10):
            m2 = mask ^ (1 << d)
            if m2 in first:
                best = max(best, i - first[m2])
        first.setdefault(mask, i)
    return best`, ref: c`from collections import Counter

def longest_awesome(s):
    n = len(s)
    return max(j - i for i in range(n) for j in range(i + 1, n + 1) if sum(v % 2 for v in Counter(s[i:j]).values()) <= 1)`, gen: 'rand_str(R, R.randint(1, 12), "1234")', ex: ['longest_awesome(\'313411212113\') == 11', 'longest_awesome(\'231223234341\') == 12'] }),
  fn({ en: 'A subarray is interesting if (the number of indices with nums[i] % modulo == k) % modulo == k. Count interesting subarrays with a prefix count mod modulo in a Counter.', hi: 'Subarray interesting hai agar (nums[i] % modulo == k wale indices ki ginti) % modulo == k. Counter mein prefix count mod modulo se interesting subarrays gino.', sig: 'count_interesting(nums, modulo, k)',
    sol: c`from collections import Counter

def count_interesting(nums, modulo, k):
    seen = Counter({0: 1})
    cnt = total = 0
    for x in nums:
        cnt = (cnt + (x % modulo == k)) % modulo
        total += seen[(cnt - k) % modulo]
        seen[cnt] += 1
    return total`, ref: c`def count_interesting(nums, modulo, k):
    n = len(nums)
    return sum(1 for i in range(n) for j in range(i + 1, n + 1) if sum(1 for x in nums[i:j] if x % modulo == k) % modulo == k)`, gen: '(lambda m: (rand_list(R, R.randint(1, 10), lo=0, hi=9), m, R.randint(0, m - 1)))(R.randint(1, 4))', ex: ['count_interesting([5, 5, 7, 8, 0, 2, 2, 0, 1, 5], 3, 2) == 17', 'count_interesting([4, 6, 0, 8, 0, 2], 1, 0) == 21'] }),
  fn({ en: 'Return the maximum number of non-overlapping subarrays each summing to `target`. Greedy: keep a set of prefix sums since the last cut; when prefix − target is in it, count one and reset the set.', hi: '`target` jod wale non-overlapping subarrays ki maximum ginti. Greedy: aakhri cut ke baad ke prefix sums ka set rakho; jab prefix − target usme ho, ek gino aur set reset karo.', sig: 'max_non_overlapping(nums, target)',
    sol: c`def max_non_overlapping(nums, target):
    seen = {0}
    prefix = count = 0
    for x in nums:
        prefix += x
        if prefix - target in seen:
            count += 1
            seen = {0}            # start fresh after the cut
            prefix = 0
        else:
            seen.add(prefix)
    return count`, ref: c`from functools import lru_cache

def max_non_overlapping(nums, target):
    n = len(nums)
    @lru_cache(maxsize=None)
    def go(i):
        if i >= n:
            return 0
        best = go(i + 1)
        s = 0
        for j in range(i, n):
            s += nums[j]
            if s == target:
                best = max(best, 1 + go(j + 1))
        return best
    return go(0)`, gen: '(rand_list(R, lo=-2, hi=3, nmax=10), R.randint(-1, 3))', ex: ['max_non_overlapping([3, 3, 3, 0, -2, -2, -1, 1, -1, -1], 3) == 3', 'max_non_overlapping([3, 1, 2, 0, -1, 2, 2], 0) == 1'] }),
  fn({ en: 'Count the non-empty submatrices whose sum equals `target`. Fix a pair of rows, collapse columns into sums, and count subarrays with sum target (prefix + Counter): O(R² · C).', hi: 'Wo non-empty submatrices gino jinka jod `target` ho. Rows ki jodi fix karo, columns ko jod mein samet lo, aur target jod wale subarrays gino (prefix + Counter): O(R² · C).', sig: 'num_submatrix_sum_target(matrix, target)',
    sol: c`from collections import Counter

def num_submatrix_sum_target(matrix, target):
    R, C = len(matrix), len(matrix[0])
    total = 0
    for top in range(R):
        col = [0] * C
        for bottom in range(top, R):
            for c in range(C):
                col[c] += matrix[bottom][c]
            seen = Counter({0: 1})
            prefix = 0
            for x in col:
                prefix += x
                total += seen[prefix - target]
                seen[prefix] += 1
    return total`, ref: c`def num_submatrix_sum_target(matrix, target):
    R, C = len(matrix), len(matrix[0])
    return sum(1 for r1 in range(R) for r2 in range(r1, R) for c1 in range(C) for c2 in range(c1, C) if sum(matrix[r][c] for r in range(r1, r2 + 1) for c in range(c1, c2 + 1)) == target)`, gen: '((lambda r, c: [[R.randint(-2, 2) for _ in range(c)] for _ in range(r)])(R.randint(1, 4), R.randint(1, 4)), R.randint(-2, 2))', ex: ['num_submatrix_sum_target([[1, -2, -2], [0, -2, -2], [0, 0, -1]], -1) == 4', 'num_submatrix_sum_target([[-2], [0], [1], [-2]], 2) == 0'] }),
  fn({ en: 'Count the subarrays of a list of 0s, 1s and 2s that contain **equal numbers** of 0s, 1s and 2s. Key: (count1 − count0, count2 − count1) of each prefix.', hi: '0s, 1s aur 2s ki list ke wo subarrays gino jinme 0s, 1s aur 2s **barabar** hon. Key: har prefix ka (count1 − count0, count2 − count1).', sig: 'equal_012_subarrays(nums)', one: true,
    sol: c`from collections import Counter

def equal_012_subarrays(nums):
    cnt = [0, 0, 0]
    seen = Counter({(0, 0): 1})
    total = 0
    for x in nums:
        cnt[x] += 1
        key = (cnt[1] - cnt[0], cnt[2] - cnt[1])
        total += seen[key]
        seen[key] += 1
    return total`, ref: c`def equal_012_subarrays(nums):
    n = len(nums)
    return sum(1 for i in range(n) for j in range(i + 1, n + 1) if nums[i:j].count(0) == nums[i:j].count(1) == nums[i:j].count(2))`, gen: '[R.randint(0, 2) for _ in range(R.randint(0, 12))]', ex: ['equal_012_subarrays([0, 1, 0, 2, 0, 1, 0]) == 2', 'equal_012_subarrays([0, 1, 2, 0, 1, 2]) == 5'] }),

  h('Practice: key transformations', 'Practice: key transformations'),
  fn({ en: 'A pair i < j is bad if j − i != nums[j] − nums[i]. Count bad pairs: total pairs minus good pairs, where good pairs share the key nums[x] − x.', hi: 'Jodi i < j bad hai agar j − i != nums[j] − nums[i]. Bad jode gino: kul jode minus good jode, jahan good jodon ki key nums[x] − x same hoti hai.', sig: 'count_bad_pairs(nums)', one: true,
    sol: c`from collections import Counter

def count_bad_pairs(nums):
    n = len(nums)
    good = sum(c * (c - 1) // 2 for c in Counter(x - i for i, x in enumerate(nums)).values())
    return n * (n - 1) // 2 - good`, ref: c`def count_bad_pairs(nums):
    n = len(nums)
    return sum(1 for i in range(n) for j in range(i + 1, n) if j - i != nums[j] - nums[i])`, gen: 'rand_list(R, lo=0, hi=6, nmax=10)', big: '[R.randint(0, 10**9) for _ in range(100000)]', limit: 2, ex: ['count_bad_pairs([3, 5, 2, 3, 1, 4, 4, 5, 1, 1]) == 43', 'count_bad_pairs([4, 5, 1, 4, 4, 2, 6, 6]) == 25'] }),
  fn({ en: 'rev(x) reverses the digits of x. A pair i < j is nice if nums[i] + rev(nums[j]) == nums[j] + rev(nums[i]). Count nice pairs mod 10⁹ + 7 using the key x − rev(x).', hi: 'rev(x), x ke digits ulte karta hai. Jodi i < j nice hai agar nums[i] + rev(nums[j]) == nums[j] + rev(nums[i]). Key x − rev(x) se nice jode mod 10⁹ + 7 gino.', sig: 'count_nice_pairs(nums)', one: true,
    sol: c`from collections import Counter

def count_nice_pairs(nums):
    keys = Counter(x - int(str(x)[::-1]) for x in nums)
    return sum(c * (c - 1) // 2 for c in keys.values()) % (10**9 + 7)`, ref: c`def count_nice_pairs(nums):
    rev = lambda x: int(str(x)[::-1])
    n = len(nums)
    return sum(1 for i in range(n) for j in range(i + 1, n) if nums[i] + rev(nums[j]) == nums[j] + rev(nums[i])) % (10**9 + 7)`, gen: 'rand_list(R, lo=0, hi=120, nmax=10)', ex: ['count_nice_pairs([72, 23, 41, 39, 105, 102, 116, 67, 98, 103]) == 1', 'count_nice_pairs([96, 54, 42, 66, 119, 95]) == 0'] }),
  fn({ en: 'Count pairs i < j with (time[i] + time[j]) % 60 == 0. Count remainders as you go and look up the complement (60 − r) % 60.', hi: 'i < j wale jode gino jahan (time[i] + time[j]) % 60 == 0. Chalte hue remainders gino aur complement (60 − r) % 60 dhoondho.', sig: 'num_pairs_div_by_60(time)', one: true,
    sol: c`def num_pairs_div_by_60(time):
    count = [0] * 60
    total = 0
    for t in time:
        r = t % 60
        total += count[(60 - r) % 60]
        count[r] += 1
    return total`, ref: c`def num_pairs_div_by_60(time):
    return sum(1 for i in range(len(time)) for j in range(i + 1, len(time)) if (time[i] + time[j]) % 60 == 0)`, gen: '[R.choice([20, 30, 40, 60, 100, 150, 7, 53]) for _ in range(R.randint(0, 10))]', ex: ['num_pairs_div_by_60([20, 53, 150, 150, 30, 40, 100, 150, 100, 60]) == 9', 'num_pairs_div_by_60([7, 100, 100, 20, 53, 20]) == 5'] }),
  fn({ en: 'The list has even length. Return `True` if it can be split into pairs whose sums are all divisible by k. Count remainders: count[r] must equal count[k − r], and count[0] must be even.', hi: 'List ki lambai even hai. Agar ise aise jodon mein baanta ja sake jinke saare jod k se divisible hon to `True`. Remainders gino: count[r] = count[k − r] hona chahiye, aur count[0] even.', sig: 'can_arrange(arr, k)',
    sol: c`from collections import Counter

def can_arrange(arr, k):
    count = Counter(x % k for x in arr)
    for r in range(k):
        if r == 0 or 2 * r == k:
            if count[r] % 2:
                return False
        elif count[r] != count[k - r]:
            return False
    return True`, ref: c`def can_arrange(arr, k):
    def go(rest):
        if not rest:
            return True
        a = rest[0]
        return any((a + rest[j]) % k == 0 and go(rest[1:j] + rest[j + 1:]) for j in range(1, len(rest)))
    return go(list(arr))`, gen: '(rand_list(R, 2 * R.randint(1, 4), lo=-9, hi=9), R.randint(1, 6))', ex: ['can_arrange([-1, -8, 8, -2, -5, -8, 6, -8], 3) is False', 'can_arrange([1, 1, 1, 6, -6, 9], 1) is True'] }),
  fn({ en: 'For each i, return the sum of |i − j| over all other j with nums[j] == nums[i]. Group indices by value and use prefix sums of positions within each group.', hi: 'Har i ke liye, nums[j] == nums[i] wale baaki saare j par |i − j| ka jod. Indices ko value se group karo aur har group mein positions ke prefix sums use karo.', sig: 'distance_sums(nums)', one: true,
    sol: c`from collections import defaultdict

def distance_sums(nums):
    groups = defaultdict(list)
    for i, x in enumerate(nums):
        groups[x].append(i)
    out = [0] * len(nums)
    for idxs in groups.values():
        total, left = sum(idxs), 0
        m = len(idxs)
        for k, i in enumerate(idxs):
            right = total - left - i
            out[i] = i * k - left + right - i * (m - 1 - k)
            left += i
    return out`, ref: c`def distance_sums(nums):
    return [sum(abs(i - j) for j, y in enumerate(nums) if y == x) for i, x in enumerate(nums)]`, gen: 'rand_list(R, lo=1, hi=3, nmax=12)', big: '[R.randint(1, 3) for _ in range(100000)]', limit: 2, ex: ['distance_sums([3, 3, 2, 3, 3, 2, 3]) == [14, 11, 3, 9, 10, 3, 16]', 'distance_sums([2, 2, 1, 3]) == [1, 1, 0, 0]'] }),
  fn({ en: 'Same as above for `arr`: intervals[i] = Σ |i − j| over all j with arr[j] == arr[i]. (Practise writing it again from scratch with a left-to-right and a right-to-left pass per value.)', hi: '`arr` ke liye upar jaisa: intervals[i] = arr[j] == arr[i] wale saare j par Σ |i − j|. (Har value ke liye left-se-right aur right-se-left pass ke saath shuru se dobara likho.)', sig: 'get_distances(arr)', one: true,
    sol: c`def get_distances(arr):
    n = len(arr)
    out = [0] * n
    last_idx, count, acc = {}, {}, {}
    for i, x in enumerate(arr):          # contributions from the left
        if x in last_idx:
            acc[x] += count[x] * (i - last_idx[x])
            count[x] += 1
        else:
            acc[x], count[x] = 0, 1
        last_idx[x] = i
        out[i] += acc[x]
    last_idx, count, acc = {}, {}, {}
    for i in range(n - 1, -1, -1):       # contributions from the right
        x = arr[i]
        if x in last_idx:
            acc[x] += count[x] * (last_idx[x] - i)
            count[x] += 1
        else:
            acc[x], count[x] = 0, 1
        last_idx[x] = i
        out[i] += acc[x]
    return out`, ref: c`def get_distances(arr):
    return [sum(abs(i - j) for j, y in enumerate(arr) if y == x) for i, x in enumerate(arr)]`, gen: 'rand_list(R, lo=1, hi=3, nmax=12)', ex: ['get_distances([2, 2, 2, 1, 3, 2, 2]) == [14, 11, 10, 0, 0, 13, 16]', 'get_distances([3, 2, 3, 3]) == [5, 0, 3, 4]'] }),
);
