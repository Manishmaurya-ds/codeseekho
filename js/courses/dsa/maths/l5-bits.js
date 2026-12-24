// DSA › Maths for coding › 5. Bit manipulation. Original lesson written for CodeSeekho.
import { c, p, h, tip, warn, ex, show, quiz, mcq, out, fn, lesson } from '../kit.js';

export default lesson('bit-manipulation', 'Bit manipulation: thinking in binary', 'Bit manipulation: binary mein sochna',
  p(`Computers store integers as **bits** (binary digits). 13 is 1101₂ = 8 + 4 + 0 + 1. Working directly on bits gives some of the fastest and shortest solutions in programming, and it appears everywhere: file permissions (rwx = 4 + 2 + 1), network masks, graphics, compression, chess engines (bitboards), Bloom filters, and the "set of chosen items" in DP over subsets.

The six operators:

| Operator | Name | Example (12 = 1100, 10 = 1010) |
|---|---|---|
| \`a & b\` | AND: 1 where both are 1 | 1000 = 8 |
| \`a \\| b\` | OR: 1 where either is 1 | 1110 = 14 |
| \`a ^ b\` | XOR: 1 where they differ | 0110 = 6 |
| \`~a\` | NOT: flips every bit | −13 (two's complement) |
| \`a << k\` | shift left: multiply by 2ᵏ | 12 << 1 = 24 |
| \`a >> k\` | shift right: floor-divide by 2ᵏ | 12 >> 2 = 3 |

Tricks worth memorising:
- **Check bit i**: \`(x >> i) & 1\`. **Set**: \`x | (1 << i)\`. **Clear**: \`x & ~(1 << i)\`. **Toggle**: \`x ^ (1 << i)\`.
- \`x & (x - 1)\` **removes the lowest set bit**; \`x & -x\` **keeps only** the lowest set bit.
- XOR facts: a ^ a = 0, a ^ 0 = a, and XOR is commutative and associative, so pairs cancel out.
- A number with k bits can stand for a **subset** of k items: bit i set means item i is chosen. Looping \`for mask in range(1 << k)\` visits all 2ᵏ subsets.`,
    `Computer integers ko **bits** (binary digits) mein rakhte hain. 13 = 1101₂ = 8 + 4 + 0 + 1. Seedha bits par kaam karne se programming ke kuch sabse tez aur chhote solutions milte hain, aur ye har jagah hai: file permissions (rwx = 4 + 2 + 1), network masks, graphics, compression, chess engines (bitboards), Bloom filters, aur subsets wale DP mein "chune hue items ka set".

Chhe operators:

| Operator | Naam | Udaharan (12 = 1100, 10 = 1010) |
|---|---|---|
| \`a & b\` | AND: jahan dono 1 | 1000 = 8 |
| \`a \\| b\` | OR: jahan koi bhi 1 | 1110 = 14 |
| \`a ^ b\` | XOR: jahan alag hon | 0110 = 6 |
| \`~a\` | NOT: har bit palat do | −13 (two's complement) |
| \`a << k\` | left shift: 2ᵏ se guna | 12 << 1 = 24 |
| \`a >> k\` | right shift: 2ᵏ se floor bhaag | 12 >> 2 = 3 |

Yaad rakhne layak tricks:
- **Bit i check**: \`(x >> i) & 1\`. **Set**: \`x | (1 << i)\`. **Clear**: \`x & ~(1 << i)\`. **Toggle**: \`x ^ (1 << i)\`.
- \`x & (x - 1)\` **sabse neeche wali set bit hata deta hai**; \`x & -x\` **sirf** sabse neeche wali set bit rakhta hai.
- XOR tathya: a ^ a = 0, a ^ 0 = a, aur XOR commutative aur associative hai, isliye jode cancel ho jaate hain.
- k bits wala number k items ke **subset** ko darsha sakta hai: bit i set matlab item i chuna gaya. \`for mask in range(1 << k)\` saare 2ᵏ subsets dekhta hai.`),

  h('The classic tricks in action', 'Classic tricks kaam karte hue'),
  ex('Counting bits and finding the lone number', 'Bits ginna aur akela number dhoondhna', c`def popcount(x):
    count = 0
    while x:
        x &= x - 1          # drop the lowest set bit
        count += 1
    return count

def single_number(nums):
    result = 0
    for x in nums:
        result ^= x         # pairs cancel: a ^ a = 0
    return result

print(bin(13), popcount(13), (13).bit_count())
print(single_number([4, 1, 2, 1, 2]))
print(12 & -12, bin(12 & -12))     # lowest set bit of 1100 is 100`,
    `- **popcount** (Brian Kernighan's method): x & (x − 1) turns the lowest 1 into 0 (and the zeros below it stay 0), so the loop runs once per **set** bit, not once per bit. Python 3.10+ also has \`int.bit_count()\`.
- **single_number**: XOR all values; every number that appears twice cancels itself, leaving the one that appears once. O(n) time, O(1) memory.
- **x & −x**: in two's complement −x = ~x + 1, which flips every bit above the lowest 1, so AND keeps only that bit: 12 & −12 = 4.`,
    `- **popcount** (Brian Kernighan ka tareeka): x & (x − 1) sabse neeche wale 1 ko 0 karta hai (aur uske neeche ke zeros 0 rehte hain), isliye loop har **set** bit par ek baar chalta hai, har bit par nahi. Python 3.10+ mein \`int.bit_count()\` bhi hai.
- **single_number**: saari values XOR karo; jo number do baar aata hai wo khud ko cancel karta hai, ek baar aane wala bachta hai. O(n) time, O(1) memory.
- **x & −x**: two's complement mein −x = ~x + 1, jo sabse neeche ke 1 ke upar ki har bit palat deta hai, isliye AND sirf wahi bit rakhta hai: 12 & −12 = 4.`),
  ex('Subsets as bitmasks', 'Bitmasks ke roop mein subsets', c`items = ["a", "b", "c"]
for mask in range(1 << len(items)):          # 0 .. 7
    chosen = [items[i] for i in range(len(items)) if mask >> i & 1]
    print(f"{mask:03b}", chosen)`,
    `- Each mask from 0 to 2³ − 1 = 7 is one subset; bit i says whether items[i] is in it. 101₂ = 5 means {a, c}.
- This enumerates all 2ⁿ subsets without recursion, and the mask itself can be a dictionary key or an array index, which is the basis of **bitmask DP** (a later lesson).`,
    `- 0 se 2³ − 1 = 7 tak har mask ek subset hai; bit i batati hai ki items[i] usme hai ya nahi. 101₂ = 5 matlab {a, c}.
- Ye saare 2ⁿ subsets bina recursion ke deta hai, aur mask khud dictionary key ya array index ban sakta hai, jo **bitmask DP** (aage ka lesson) ki neev hai.`),
  warn(`Python integers have unlimited size, so \`~5\` is −6 and negative numbers have "infinitely many" leading 1 bits. Problems written for 32-bit integers need a mask: \`x & 0xFFFFFFFF\` gives the unsigned 32-bit pattern, and \`x - (1 << 32) if x >= 1 << 31 else x\` turns it back into a signed value.`,
    `Python integers ka size anant hai, isliye \`~5\` −6 hai aur negative numbers mein "anant" aage wali 1 bits hoti hain. 32-bit integers ke liye likhe problems ko mask chahiye: \`x & 0xFFFFFFFF\` unsigned 32-bit pattern deta hai, aur \`x - (1 << 32) if x >= 1 << 31 else x\` use wapas signed value banata hai.`),
  tip(`Shifts are fast multiplication and division by powers of two, but in Python the speed difference from \`* 2\` is tiny. Use bit tricks when they make the logic clearer (sets of flags, subsets), not just to look clever.`,
    `Shifts 2 ki ghaaton se tez guna aur bhaag hain, lekin Python mein \`* 2\` se speed ka fark bahut chhota hai. Bit tricks tab use karo jab logic saaf ho (flags ke sets, subsets), sirf hoshiyaar dikhne ke liye nahi.`),

  quiz(
    out('print(12 & 10, 12 | 10, 12 ^ 10)', '8 14 6', '1100 & 1010 = 1000, | = 1110, ^ = 0110.', '1100 & 1010 = 1000, | = 1110, ^ = 0110.'),
    out('print(1 << 5, 100 >> 3, ~0)', '32 12 -1', '2⁵; 100 // 8; ~0 = −1.', '2⁵; 100 // 8; ~0 = −1.'),
    out('x = 0b10110\nprint(bin(x & (x - 1)), bin(x & -x))', '0b10100 0b10', 'Remove vs keep the lowest set bit.', 'Sabse neeche ki set bit hatao vs rakho.'),
    out('print((6 >> 1) & 1, 5 ^ 5 ^ 7)', '1 7', '6 = 110: bit 1 is 1; pairs cancel.', '6 = 110: bit 1 hai 1; jode cancel.'),
    mcq('How do you clear bit i of x?', 'x ki bit i kaise clear karein?', ['x & ~(1 << i)', 'x | (1 << i)', 'x ^ i', 'x >> i'], 0, 'AND with a mask that has a 0 only at i.', 'Aise mask se AND jisme sirf i par 0 ho.'),
    mcq('n is a power of two exactly when…', 'n do ki ghaat bilkul tab hai jab…', ['n > 0 and n & (n − 1) == 0', 'n & 1 == 0', 'n % 4 == 0', 'n ^ 1 == 0'], 0, 'A power of two has a single set bit.', 'Do ki ghaat mein ek hi set bit.'),
    mcq('How many subsets do the masks range(1 << 4) describe?', 'range(1 << 4) ke masks kitne subsets darshaate hain?', ['16', '4', '8', '15'], 0, '2⁴ including the empty set.', 'Khaali set samet 2⁴.'),
    mcq('Brian Kernighan\'s popcount loop runs how many times?', 'Brian Kernighan ka popcount loop kitni baar chalta hai?', [['Once per set bit', 'Har set bit par ek baar'], ['Always 32 times', 'Hamesha 32 baar'], ['log n times', 'log n baar']], 0, 'Each step removes one 1-bit.', 'Har kadam ek 1-bit hatata hai.'),
  ),

  h('Practice: bits', 'Practice: bits'),
  fn({ en: 'Return the number of 1 bits in the non-negative integer n using `n & (n − 1)` (no `bin`, `bit_count` or `format`).', hi: 'Non-negative integer n mein 1 bits ki ginti `n & (n − 1)` se (`bin`, `bit_count` ya `format` nahi).', sig: 'hamming_weight(n)', one: true, forbid: ['bin', 'bit_count', 'format', '.count('],
    sol: c`def hamming_weight(n):
    total = 0
    while n:
        n &= n - 1
        total += 1
    return total`, ref: c`def hamming_weight(n):
    return bin(n).count("1")`, gen: 'R.randint(0, 2**40)', ex: ['hamming_weight(1033288837440) == 15', 'hamming_weight(1010213934546) == 22'] }),
  fn({ en: 'Return a list `ans` of length n + 1 where ans[i] is the number of 1 bits in i, in O(n) with the rule ans[i] = ans[i >> 1] + (i & 1).', hi: 'Lambai n + 1 ki list `ans` jahan ans[i], i mein 1 bits ki ginti hai, O(n) mein niyam ans[i] = ans[i >> 1] + (i & 1) se.', sig: 'count_bits(n)', one: true, forbid: ['bin', 'bit_count'],
    sol: c`def count_bits(n):
    ans = [0] * (n + 1)
    for i in range(1, n + 1):
        ans[i] = ans[i >> 1] + (i & 1)
    return ans`, ref: c`def count_bits(n):
    return [bin(i).count("1") for i in range(n + 1)]`, gen: 'R.randint(0, 200)', big: '500000', limit: 2, ex: ['count_bits(14) == [0, 1, 1, 2, 1, 2, 2, 3, 1, 2, 2, 3, 2, 3, 3]', 'count_bits(7) == [0, 1, 1, 2, 1, 2, 2, 3]'] }),
  fn({ en: 'Every number in `nums` appears twice except one. Return that one in O(n) time and O(1) extra memory (XOR).', hi: '`nums` mein ek ke alawa har number do baar aata hai. Wo ek O(n) time aur O(1) extra memory (XOR) mein return karo.', sig: 'single_number(nums)', one: true, forbid: ['Counter', '.count(', 'set', 'dict', 'sort', 'sorted'],
    sol: c`def single_number(nums):
    x = 0
    for v in nums:
        x ^= v
    return x`, ref: c`from collections import Counter

def single_number(nums):
    return next(v for v, c in Counter(nums).items() if c == 1)`, gen: '(lambda a, s: R.sample(a + a + [s], 2 * len(a) + 1))(R.sample(range(-50, 50), R.randint(0, 6)), 99 + R.randint(0, 5))', ex: ['single_number([23, 7, 47, 36, 104, -3, 36, 7, 23, 47, -3]) == 104', 'single_number([-19, 20, -19, 20, 100]) == 100'] }),
  fn({ en: 'Every number appears **three** times except one, which appears once. Return it with O(1) extra memory: for each of 32 bits, count how many numbers have it set; the count mod 3 is the lone number\'s bit. Numbers may be negative (32-bit).', hi: 'Ek ke alawa har number **teen** baar aata hai, wo ek baar. Use O(1) extra memory se return karo: 32 bits mein se har bit ke liye gino kitne numbers mein set hai; ginti mod 3 akele number ki bit hai. Numbers negative ho sakte hain (32-bit).', sig: 'single_number_three(nums)', one: true, forbid: ['Counter', '.count(', 'set', 'dict'],
    sol: c`def single_number_three(nums):
    result = 0
    for bit in range(32):
        total = sum((x >> bit) & 1 for x in nums)
        if total % 3:
            result |= 1 << bit
    if result >= 1 << 31:          # convert from 32-bit two's complement
        result -= 1 << 32
    return result`, ref: c`from collections import Counter

def single_number_three(nums):
    return next(v for v, c in Counter(nums).items() if c == 1)`, gen: '(lambda a, s: R.sample(a * 3 + [s], 3 * len(a) + 1))(R.sample(range(-1000, 1000), R.randint(0, 5)), R.choice([-5000, 5000, 2**31 - 1, -2**31]))', ex: ['single_number_three([-624, 5000, -944, -944, -624, -624, -944]) == 5000', 'single_number_three([336, 336, -5000, 336]) == -5000'] }),
  fn({ en: 'Exactly two numbers appear once and all others twice. Return the two as a sorted list. Hint: XOR all to get a ^ b; its lowest set bit splits the numbers into two groups.', hi: 'Bilkul do numbers ek baar aate hain aur baaki sab do baar. Dono ko sorted list mein return karo. Hint: sab XOR karke a ^ b lo; uski sabse neeche wali set bit numbers ko do groups mein baant deti hai.', sig: 'single_number_pair(nums)', one: true, forbid: ['Counter', '.count(', 'set', 'dict'],
    sol: c`def single_number_pair(nums):
    xor_all = 0
    for x in nums:
        xor_all ^= x
    low = xor_all & -xor_all
    a = 0
    for x in nums:
        if x & low:
            a ^= x
    b = xor_all ^ a
    return sorted([a, b])`, ref: c`from collections import Counter

def single_number_pair(nums):
    return sorted(v for v, c in Counter(nums).items() if c == 1)`, gen: '(lambda a, s: R.sample(a + a + s, 2 * len(a) + 2))(R.sample(range(-50, 50), R.randint(0, 5)), R.sample(range(100, 120), 2))', ex: ['single_number_pair([10, -48, 10, 30, 119, 118, -48, 30]) == [118, 119]', 'single_number_pair([105, 6, 114, 6]) == [105, 114]'] }),
  fn({ en: 'Reverse the bits of a 32-bit unsigned integer n and return the result (as an unsigned integer).', hi: '32-bit unsigned integer n ki bits ulti karo aur result (unsigned integer) return karo.', sig: 'reverse_bits(n)', one: true,
    sol: c`def reverse_bits(n):
    result = 0
    for _ in range(32):
        result = (result << 1) | (n & 1)
        n >>= 1
    return result`, ref: c`def reverse_bits(n):
    return int(format(n, "032b")[::-1], 2)`, gen: 'R.randint(0, 2**32 - 1)', ex: ['reverse_bits(1908383805) == 3154509198', 'reverse_bits(1577211214) == 1923760250'] }),
  fn({ en: 'Return the Hamming distance of x and y: the number of bit positions where they differ (popcount of x ^ y).', hi: 'x aur y ki Hamming distance: kitni bit positions par alag hain (x ^ y ka popcount).', sig: 'hamming_distance(x, y)',
    sol: c`def hamming_distance(x, y):
    z = x ^ y
    count = 0
    while z:
        z &= z - 1
        count += 1
    return count`, gen: '(R.randint(0, 2**31), R.randint(0, 2**31))', ex: ['hamming_distance(1634547041, 1014450331) == 20', 'hamming_distance(1868308717, 2000259482) == 16'] }),
  fn({ en: 'Return the sum of Hamming distances over **all pairs** in `nums` (up to 10⁵ numbers < 2³⁰) in O(30·n): for each bit, if k numbers have it set, it contributes k·(n − k).', hi: '`nums` ke **saare jodon** ki Hamming distances ka jod (10⁵ numbers < 2³⁰ tak) O(30·n) mein: har bit ke liye, agar k numbers mein set hai to yogdaan k·(n − k).', sig: 'total_hamming(nums)', one: true,
    sol: c`def total_hamming(nums):
    n = len(nums)
    total = 0
    for bit in range(30):
        k = sum((x >> bit) & 1 for x in nums)
        total += k * (n - k)
    return total`, ref: c`def total_hamming(nums):
    return sum(bin(nums[i] ^ nums[j]).count("1") for i in range(len(nums)) for j in range(i + 1, len(nums)))`, gen: 'rand_list(R, lo=0, hi=1000, nmax=12)', big: '[R.randint(0, 2**30 - 1) for _ in range(100000)]', limit: 4, ex: ['total_hamming([782, 531, 6, 192, 179, 272, 957, 788, 114]) == 180', 'total_hamming([748, 481, 111, 28, 886]) == 54'] }),
  fn({ en: 'Add two 32-bit signed integers **without `+` or `-`**: XOR gives the sum without carries, AND shifted left gives the carries; repeat with a 32-bit mask until there is no carry.', hi: 'Do 32-bit signed integers **bina `+` ya `-`** jodo: XOR carry ke bina jod deta hai, AND left shift karke carries deta hai; 32-bit mask ke saath tab tak dohrao jab tak carry na bache.', sig: 'get_sum(a, b)', forbid: ['+', '-', 'sum'],
    sol: c`def get_sum(a, b):
    MASK = 0xFFFFFFFF
    a &= MASK
    b &= MASK
    while b:
        a, b = (a ^ b) & MASK, ((a & b) << 1) & MASK
    return a if a <= 0x7FFFFFFF else ~(a ^ MASK)`, ref: c`def get_sum(a, b):
    return a + b`, gen: '(R.randint(-1000, 1000), R.randint(-1000, 1000))', ex: ['get_sum(-1000, -195) == -1195', 'get_sum(-342, -698) == -1040'] }),
  fn({ en: 'Return `True` if the positive integer n has alternating bits (no two adjacent bits equal), e.g. 5 = 101. Trick: x = n ^ (n >> 1) is all ones exactly then.', hi: 'Agar positive integer n ki bits alternating hain (koi do padosi bits barabar nahi), jaise 5 = 101, to `True`. Trick: tabhi x = n ^ (n >> 1) sab ones hota hai.', sig: 'has_alternating_bits(n)', one: true,
    sol: c`def has_alternating_bits(n):
    x = n ^ (n >> 1)
    return x & (x + 1) == 0`, ref: c`def has_alternating_bits(n):
    s = bin(n)[2:]
    return all(s[i] != s[i + 1] for i in range(len(s) - 1))`, gen: 'R.choice([R.randint(1, 5000), int("10" * R.randint(1, 8), 2), int("10" * R.randint(1, 8), 2) >> 1])', ex: ['has_alternating_bits(3751) is False', 'has_alternating_bits(43690) is True'] }),
  fn({ en: 'Return the complement of the positive integer n: flip every bit of its binary form (no leading zeros). 5 = 101 → 010 = 2.', hi: 'Positive integer n ka complement: uske binary roop (aage ke zeros nahi) ki har bit palto. 5 = 101 → 010 = 2.', sig: 'find_complement(n)', one: true,
    sol: c`def find_complement(n):
    mask = (1 << n.bit_length()) - 1
    return n ^ mask`, ref: c`def find_complement(n):
    return int("".join("1" if b == "0" else "0" for b in bin(n)[2:]), 2)`, gen: 'R.randint(1, 2**31 - 1)', ex: ['find_complement(1146399083) == 1001084564', 'find_complement(1124407876) == 1023075771'] }),
  fn({ en: 'Same as above but n ≥ 0, and the complement of 0 is 1 (its binary form is "0").', hi: 'Upar jaisa lekin n ≥ 0, aur 0 ka complement 1 hai (uska binary roop "0" hai).', sig: 'bitwise_complement(n)', one: true,
    sol: c`def bitwise_complement(n):
    if n == 0:
        return 1
    return n ^ ((1 << n.bit_length()) - 1)`, ref: c`def bitwise_complement(n):
    return int("".join("1" if b == "0" else "0" for b in bin(n)[2:]), 2)`, gen: 'R.randint(0, 10**9)', ex: ['bitwise_complement(744514817) == 329227006', 'bitwise_complement(302047317) == 234823594'] }),
  fn({ en: 'Return `True` if n is a power of four: a power of two whose single set bit is at an even position (mask 0x55555555…).', hi: 'Agar n chaar ki ghaat hai to `True`: do ki ghaat jiski akeli set bit even position par ho (mask 0x55555555…).', sig: 'is_power_of_four(n)', one: true,
    sol: c`def is_power_of_four(n):
    return n > 0 and n & (n - 1) == 0 and n & 0x5555555555555555 != 0`, ref: c`def is_power_of_four(n):
    if n <= 0:
        return False
    while n % 4 == 0:
        n //= 4
    return n == 1`, gen: 'R.choice([4 ** R.randint(0, 30), 2 * 4 ** R.randint(0, 30), R.randint(-5, 5000)])', ex: ['is_power_of_four(2305843009213693952) is False', 'is_power_of_four(1152921504606846976) is True'] }),
  fn({ en: 'For n ≥ 0 and bit index i, return the tuple `(get, set_, clear, toggle)`: the value of bit i (0/1), n with bit i set, n with bit i cleared, n with bit i toggled.', hi: 'n ≥ 0 aur bit index i ke liye tuple `(get, set_, clear, toggle)` return karo: bit i ki value (0/1), bit i set ki hui n, bit i clear ki hui n, bit i toggle ki hui n.', sig: 'bit_ops(n, i)',
    sol: c`def bit_ops(n, i):
    mask = 1 << i
    return (n >> i) & 1, n | mask, n & ~mask, n ^ mask`, ref: c`def bit_ops(n, i):
    b = list(bin(n)[2:].zfill(i + 1))
    pos = len(b) - 1 - i
    get = int(b[pos])
    def val(ch):
        c = b[:]
        c[pos] = ch
        return int("".join(c), 2)
    return get, val("1"), val("0"), val("0" if get else "1")`, gen: '(R.randint(0, 5000), R.randint(0, 14))', ex: ['bit_ops(10, 1) == (1, 10, 8, 8)', 'bit_ops(10, 0) == (0, 11, 10, 11)'] }),
  fn({ en: 'Return all subsets of `nums` (distinct values) using **bitmasks** (no recursion, no itertools). Inside a subset keep the original order; any order of subsets is accepted.', hi: '`nums` (distinct values) ke saare subsets **bitmasks** se (recursion nahi, itertools nahi). Subset ke andar asli kram rakho; subsets ka koi bhi kram chalega.', sig: 'subsets_bits(nums)', one: true, mode: 'sorted', forbid: ['itertools', 'combinations'],
    sol: c`def subsets_bits(nums):
    n = len(nums)
    return [[nums[i] for i in range(n) if mask >> i & 1] for mask in range(1 << n)]`, ref: c`from itertools import combinations

def subsets_bits(nums):
    return [list(c) for k in range(len(nums) + 1) for c in combinations(nums, k)]`, gen: 'R.sample(range(-9, 10), R.randint(0, 6))', cases: '[[-3, -9], [8, 2]]' }),
  fn({ en: 'Return the bitwise AND of all integers in `[left, right]` (right up to 2³¹ − 1). Trick: the answer is the common binary prefix of left and right; shift both right until equal.', hi: '`[left, right]` ke saare integers ka bitwise AND (right 2³¹ − 1 tak). Trick: jawab left aur right ka common binary prefix hai; dono ko barabar hone tak right shift karo.', sig: 'range_and(left, right)',
    sol: c`def range_and(left, right):
    shift = 0
    while left != right:
        left >>= 1
        right >>= 1
        shift += 1
    return left << shift`, ref: c`def range_and(left, right):
    result = left
    for x in range(left, right + 1):
        result &= x
    return result`, gen: '(lambda a: (a, a + R.randint(0, 300)))(R.randint(0, 10**6))', big: '(1, 2**31 - 1)', limit: 1, ex: ['range_and(246469, 246769) == 246272', 'range_and(439246, 439284) == 439232'] }),
  fn({ en: 'Return the minimum number of single-bit flips in a and b so that a | b == c. Per bit: if c\'s bit is 1 and both are 0, one flip; if c\'s bit is 0, flip every 1 in a and b.', hi: 'a aur b mein kam se kam single-bit flips taaki a | b == c ho. Har bit: agar c ki bit 1 aur dono 0, ek flip; agar c ki bit 0, a aur b ka har 1 flip.', sig: 'min_flips(a, b, c)',
    sol: c`def min_flips(a, b, c):
    flips = 0
    while a or b or c:
        x, y, z = a & 1, b & 1, c & 1
        if z:
            flips += 0 if x or y else 1
        else:
            flips += x + y
        a, b, c = a >> 1, b >> 1, c >> 1
    return flips`, ref: c`def min_flips(a, b, c):
    total = 0
    for i in range(32):
        x, y, z = a >> i & 1, b >> i & 1, c >> i & 1
        if (x | y) != z:
            total += 1 if z else x + y
    return total`, gen: '(R.randint(1, 10**6), R.randint(1, 10**6), R.randint(1, 10**6))', ex: ['min_flips(449831, 924886, 240828) == 14', 'min_flips(299514, 267114, 372496) == 15'] }),
  fn({ en: 'String `t` is string `s` shuffled with one extra letter added. Return that letter using XOR of character codes.', hi: 'String `t`, string `s` ko shuffle karke ek extra letter jodne se bani hai. Wo letter character codes ke XOR se return karo.', sig: 'find_the_difference(s, t)', forbid: ['Counter', 'sorted', '.count('],
    sol: c`def find_the_difference(s, t):
    x = 0
    for ch in s + t:
        x ^= ord(ch)
    return chr(x)`, ref: c`from collections import Counter

def find_the_difference(s, t):
    return next(iter(Counter(t) - Counter(s)))`, gen: '(lambda s, e: (s, "".join(R.sample(s + e, len(s) + 1))))(rand_str(R, chars="abcde"), R.choice("abcdez"))', ex: ['find_the_difference(\'ccdcdeaeac\', \'cceeadccdca\') == \'c\'', 'find_the_difference(\'edbaedde\', \'abaedddee\') == \'a\''] }),
  fn({ en: 'Return the minimum number of bit flips to turn `start` into `goal`.', hi: '`start` ko `goal` banane ke liye kam se kam bit flips.', sig: 'min_bit_flips(start, goal)',
    sol: c`def min_bit_flips(start, goal):
    return bin(start ^ goal).count("1")`, gen: '(R.randint(0, 10**9), R.randint(0, 10**9))', ex: ['min_bit_flips(272869939, 526472100) == 17', 'min_bit_flips(922163615, 476476468) == 16'] }),
  fn({ en: 'Convert a 32-bit signed integer to lower-case hexadecimal; negative numbers use two\'s complement (−1 → "ffffffff"). No `hex`/`format`.', hi: '32-bit signed integer ko lower-case hexadecimal mein badlo; negative numbers two\'s complement use karte hain (−1 → "ffffffff"). `hex`/`format` nahi.', sig: 'to_hex(num)', one: true, forbid: ['hex', 'format', '%x', ':x'],
    sol: c`def to_hex(num):
    if num == 0:
        return "0"
    num &= 0xFFFFFFFF
    digits = "0123456789abcdef"
    out = ""
    while num:
        out = digits[num & 15] + out
        num >>= 4
    return out`, ref: c`def to_hex(num):
    return format(num & 0xFFFFFFFF, "x")`, gen: 'R.randint(-2**31, 2**31 - 1) >> R.randint(0, 28)', ex: ['to_hex(-1282280419) == \'b391f41d\'', 'to_hex(-354215227) == \'eae31ac5\''] }),
  fn({ en: 'Return 1 ^ 2 ^ 3 ^ … ^ n in O(1). The pattern repeats every 4: n % 4 == 0 → n, 1 → 1, 2 → n + 1, 3 → 0.', hi: '1 ^ 2 ^ 3 ^ … ^ n O(1) mein. Pattern har 4 par dohraata hai: n % 4 == 0 → n, 1 → 1, 2 → n + 1, 3 → 0.', sig: 'xor_upto(n)', one: true,
    sol: c`def xor_upto(n):
    return [n, 1, n + 1, 0][n % 4]`, ref: c`def xor_upto(n):
    x = 0
    for k in range(1, n + 1):
        x ^= k
    return x`, gen: 'R.randint(0, 5000)', big: '10**18', limit: 1, ex: ['xor_upto(5) == 1', 'xor_upto(6) == 7', 'xor_upto(0) == 0'] }),
  fn({ en: 'nums[i] = start + 2·i for i in 0..n−1. Return the XOR of all nums elements.', hi: 'i in 0..n−1 ke liye nums[i] = start + 2·i. nums ke saare elements ka XOR return karo.', sig: 'xor_operation(n, start)',
    sol: c`def xor_operation(n, start):
    x = 0
    for i in range(n):
        x ^= start + 2 * i
    return x`, gen: '(R.randint(1, 1000), R.randint(0, 1000))', ex: ['xor_operation(659, 944) == 2262', 'xor_operation(958, 363) == 2446'] }),
  fn({ en: 'encoded[i] = arr[i] ^ arr[i + 1]. Given `encoded` and `first` = arr[0], return arr.', hi: 'encoded[i] = arr[i] ^ arr[i + 1]. `encoded` aur `first` = arr[0] diye hain, arr return karo.', sig: 'decode_xor(encoded, first)',
    sol: c`def decode_xor(encoded, first):
    arr = [first]
    for e in encoded:
        arr.append(arr[-1] ^ e)
    return arr`, gen: '(lambda a: ([a[i] ^ a[i + 1] for i in range(len(a) - 1)], a[0]))(rand_list(R, R.randint(1, 10), lo=0, hi=100))', ex: ['decode_xor([0, 24, 65, 83, 49], 28) == [28, 28, 4, 69, 22, 39]', 'decode_xor([119, 114], 71) == [71, 48, 66]'] }),
  fn({ en: 'Count triplets i < j ≤ k with arr[i] ^ … ^ arr[j−1] == arr[j] ^ … ^ arr[k]. Equivalent: the XOR of arr[i..k] is 0, and then any j in (i, k] works, giving k − i triplets.', hi: 'Triplets i < j ≤ k gino jahan arr[i] ^ … ^ arr[j−1] == arr[j] ^ … ^ arr[k]. Barabar baat: arr[i..k] ka XOR 0 hai, aur tab (i, k] mein koi bhi j chalta hai, k − i triplets.', sig: 'count_triplets(arr)', one: true,
    sol: c`def count_triplets(arr):
    n = len(arr)
    total = 0
    for i in range(n):
        x = arr[i]
        for k in range(i + 1, n):
            x ^= arr[k]
            if x == 0:
                total += k - i
    return total`, ref: c`from functools import reduce
from operator import xor

def count_triplets(arr):
    n = len(arr)
    return sum(1 for i in range(n) for j in range(i + 1, n) for k in range(j, n) if reduce(xor, arr[i:j], 0) == reduce(xor, arr[j:k + 1], 0))`, gen: 'rand_list(R, lo=1, hi=8, nmax=9)', ex: ['count_triplets([3, 3, 7, 1, 4, 1, 1, 2, 6]) == 22', 'count_triplets([7, 7, 3, 4, 1, 6, 4, 2]) == 13'] }),
  fn({ en: 'Return the maximum of nums[i] ^ nums[j] (non-negative numbers < 2³¹, up to 10⁵ of them). Greedy from the top bit: keep a set of prefixes and try to set each bit of the answer.', hi: 'nums[i] ^ nums[j] ka maximum (non-negative numbers < 2³¹, 10⁵ tak). Upar ki bit se greedy: prefixes ka set rakho aur jawab ki har bit set karne ki koshish karo.', sig: 'find_maximum_xor(nums)', one: true,
    sol: c`def find_maximum_xor(nums):
    answer = 0
    for bit in range(30, -1, -1):
        answer <<= 1
        prefixes = {x >> bit for x in nums}
        candidate = answer | 1
        if any(candidate ^ p in prefixes for p in prefixes):
            answer = candidate
    return answer`, ref: c`def find_maximum_xor(nums):
    return max(a ^ b for a in nums for b in nums)`, gen: 'rand_list(R, R.randint(1, 12), lo=0, hi=10**6)', big: '[R.randint(0, 2**31 - 1) for _ in range(100000)]', limit: 5, ex: ['find_maximum_xor([575277, 862854, 864156, 345395, 656626]) == 999873', 'find_maximum_xor([48598, 26772, 613445]) == 647571'] }),
  fn({ en: 'Return the maximum len(a) · len(b) over pairs of words that share **no** letters (0 if none). Store each word as a 26-bit mask; two words share no letter iff mask_a & mask_b == 0.', hi: 'Aise word jodon par len(a) · len(b) ka maximum jinme **koi** letter common na ho (koi na ho to 0). Har word ko 26-bit mask banao; do words mein koi letter common nahi tabhi mask_a & mask_b == 0.', sig: 'max_product_words(words)', one: true,
    sol: c`def max_product_words(words):
    masks = []
    for w in words:
        m = 0
        for ch in w:
            m |= 1 << (ord(ch) - 97)
        masks.append(m)
    best = 0
    for i in range(len(words)):
        for j in range(i + 1, len(words)):
            if masks[i] & masks[j] == 0:
                best = max(best, len(words[i]) * len(words[j]))
    return best`, ref: c`def max_product_words(words):
    return max([len(a) * len(b) for i, a in enumerate(words) for b in words[i + 1:] if not set(a) & set(b)], default=0)`, gen: '[rand_str(R, R.randint(1, 5), "abcdefgh") for _ in range(R.randint(1, 8))]', ex: ['max_product_words([\'fcbhh\', \'bg\', \'hc\', \'hbhcb\', \'aa\', \'cdef\']) == 10', 'max_product_words([\'he\', \'aa\', \'fdc\', \'dg\']) == 6'] }),
  fn({ en: 'Sort `arr` by the number of 1 bits, breaking ties by value. Return a new list.', hi: '`arr` ko 1 bits ki ginti se sort karo, barabari mein value se. Nayi list return karo.', sig: 'sort_by_bits(arr)', one: true,
    sol: c`def sort_by_bits(arr):
    return sorted(arr, key=lambda x: (bin(x).count("1"), x))`, gen: 'rand_list(R, lo=0, hi=1000, nmax=15)', ex: ['sort_by_bits([32, 191, 332, 276, 56]) == [32, 56, 276, 332, 191]', 'sort_by_bits([295, 24, 347]) == [24, 295, 347]'] }),
  fn({ en: 'Allowed: flip bit 0; or flip bit i if bit i − 1 is 1 and all lower bits are 0. Return the minimum operations to turn n into 0. (This is the inverse Gray code: answer = n ^ (n >> 1) ^ (n >> 2) ^ …)', hi: 'Allowed: bit 0 flip karo; ya bit i flip karo agar bit i − 1 ho 1 aur neeche ki saari bits 0. n ko 0 banane ke kam se kam operations. (Ye inverse Gray code hai: jawab = n ^ (n >> 1) ^ (n >> 2) ^ …)', sig: 'min_one_bit_ops(n)', one: true,
    sol: c`def min_one_bit_ops(n):
    answer = 0
    while n:
        answer ^= n
        n >>= 1
    return answer`, ref: c`from collections import deque

def min_one_bit_ops(n):
    if n == 0:
        return 0
    size = 1 << max(1, n.bit_length())
    dist = {n: 0}
    q = deque([n])
    while q:
        x = q.popleft()
        if x == 0:
            return dist[x]
        moves = [x ^ 1]
        low = x & -x
        if low < size // 2 or (low << 1) < size:
            moves.append(x ^ (low << 1))
        for y in moves:
            if 0 <= y < size and y not in dist:
                dist[y] = dist[x] + 1
                q.append(y)`, gen: 'R.randint(0, 600)', ex: ['min_one_bit_ops(542) == 1003', 'min_one_bit_ops(525) == 1014'] }),
);
