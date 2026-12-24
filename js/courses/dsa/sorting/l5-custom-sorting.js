// DSA › Sorting › 5. Custom sorting: keys, multi-key, comparators. Original lesson written for CodeSeekho.
import { c, p, h, tip, warn, ex, show, quiz, mcq, out, fn, lesson } from '../kit.js';

export default lesson('custom-sorting', 'Custom sorting: keys, tuples and comparators', 'Custom sorting: keys, tuples aur comparators',
  p(`In real problems you rarely sort plain numbers. You sort **records** by some rule: students by marks then name, log lines by timestamp, search results by score, jobs by deadline. Python gives you three tools:

1. **key=**: a function that turns each item into the value to compare. \`sorted(words, key=len)\` sorts by length. The key is computed once per item (decorate–sort–undecorate), so it's fast.
2. **Tuple keys** for several rules: tuples compare element by element, so \`key=lambda s: (-s.marks, s.name)\` means "marks high to low, then name A to Z". Negating a number flips its order; for strings you can't negate, so use **two stable sorts** (secondary key first, then primary) or reverse=True carefully.
3. **functools.cmp_to_key(cmp)**: when the order is not "compare by some value" but a rule between two items, like "a should come before b if a + b > b + a" (largest number). cmp(a, b) returns negative if a goes first, positive if b goes first, 0 if equal.

Because Python's sort is **stable**, items with equal keys keep their input order. You can rely on this: sorting by city and then stably by country groups cities inside countries.

Industry: ranking systems sort by (relevance, recency, id); databases implement ORDER BY a DESC, b ASC exactly with multi-key comparison; ML pipelines sort samples by length to batch them efficiently ("bucketing").`,
    `Asli problems mein tum shayad hi saade numbers sort karte ho. Tum kisi niyam se **records** sort karte ho: students marks phir naam se, log lines timestamp se, search results score se, jobs deadline se. Python teen tools deta hai:

1. **key=**: function jo har item ko compare hone wali value mein badalta hai. \`sorted(words, key=len)\` lambai se sort karta hai. Key har item ke liye ek baar banti hai (decorate–sort–undecorate), isliye tez hai.
2. Kai niyamon ke liye **tuple keys**: tuples element dar element compare hote hain, isliye \`key=lambda s: (-s.marks, s.name)\` ka matlab "marks bade se chhote, phir naam A se Z". Number ko negate karne se uska kram ulat jaata hai; strings negate nahi hoti, to **do stable sorts** (pehle secondary key, phir primary) ya dhyaan se reverse=True use karo.
3. **functools.cmp_to_key(cmp)**: jab kram "kisi value se compare" nahi balki do items ke beech niyam ho, jaise "a, b se pehle aaye agar a + b > b + a" (largest number). cmp(a, b) negative deta hai agar a pehle aaye, positive agar b pehle, 0 agar barabar.

Kyunki Python ka sort **stable** hai, barabar keys wale items apna input kram rakhte hain. Is par bharosa kar sakte ho: city se sort karke phir country se stable sort karne par countries ke andar cities group ho jaati hain.

Industry: ranking systems (relevance, recency, id) se sort karte hain; databases ORDER BY a DESC, b ASC bilkul multi-key comparison se banate hain; ML pipelines samples ko lambai se sort karke efficiently batch karti hain ("bucketing").`),

  h('Keys and tuples', 'Keys aur tuples'),
  ex('Multi-key sorting three ways', 'Multi-key sorting teen tareeke se', c`students = [("asha", 85), ("ravi", 92), ("bina", 85), ("arun", 92)]

# 1) tuple key: marks high -> low, then name A -> Z
print(sorted(students, key=lambda s: (-s[1], s[0])))

# 2) two stable sorts: secondary key first, then primary key
tmp = sorted(students, key=lambda s: s[0])
print(sorted(tmp, key=lambda s: s[1], reverse=True))

# 3) comparator
from functools import cmp_to_key
def cmp(a, b):
    if a[1] != b[1]:
        return b[1] - a[1]          # bigger marks first
    return -1 if a[0] < b[0] else (1 if a[0] > b[0] else 0)
print(sorted(students, key=cmp_to_key(cmp)))`,
    `- The tuple (−marks, name) compares marks first (negated so bigger is first), then names on a tie.
- Two stable sorts give the same result: the last sort decides the main order and the earlier one survives inside ties. reverse=True keeps stability in Python.
- The comparator spells out the same rule directly. It is slower (called O(n log n) times) but handles rules that are not "compare a key".`,
    `- Tuple (−marks, name) pehle marks compare karta hai (negate kiya taaki bade pehle aayen), phir barabari par naam.
- Do stable sorts wahi nateeja dete hain: aakhri sort mukhya kram tay karta hai aur pehla barabari ke andar bacha rehta hai. Python mein reverse=True stability rakhta hai.
- Comparator wahi niyam seedhe likhta hai. Ye dheema hai (O(n log n) baar bulaya jaata hai) lekin un niyamon ko sambhaalta hai jo "key compare karo" nahi hain.`),
  ex('A comparator that is not a key: largest number', 'Comparator jo key nahi hai: largest number', c`from functools import cmp_to_key

def largest_number(nums):
    s = [str(x) for x in nums]
    s.sort(key=cmp_to_key(lambda a, b: (b + a > a + b) - (b + a < a + b)))
    return "0" if s[0] == "0" else "".join(s)

print(largest_number([3, 30, 34, 5, 9]))
print(largest_number([0, 0]))`,
    `- "a before b" exactly when the concatenation a + b is bigger than b + a. For 3 and 30: "330" > "303", so 3 goes first.
- \`(x > y) - (x < y)\` is the classic way to return −1, 0 or 1.
- If the biggest piece is "0", every piece is "0", so the answer is a single "0", not "00".`,
    `- "a, b se pehle" tabhi jab jod a + b, b + a se bada ho. 3 aur 30 ke liye: "330" > "303", to 3 pehle.
- \`(x > y) - (x < y)\` −1, 0 ya 1 return karne ka classic tareeka hai.
- Agar sabse bada tukda "0" hai to har tukda "0" hai, isliye jawab ek "0" hai, "00" nahi.`),
  tip(`\`operator.itemgetter(1, 0)\` and \`operator.attrgetter("marks")\` are fast ready-made key functions.`,
    `\`operator.itemgetter(1, 0)\` aur \`operator.attrgetter("marks")\` tez, bane-banaye key functions hain.`),
  warn(`A comparator must be consistent: if a < b and b < c then a < c. An inconsistent comparator gives an unpredictable order, not an error.`,
    `Comparator consistent hona chahiye: agar a < b aur b < c to a < c. Inconsistent comparator galti nahi, balki anjaana kram deta hai.`),

  quiz(
    mcq('Sort by score descending, then name ascending. Which key?', 'Score ghatte, phir naam badhte kram mein. Kaunsi key?', ['lambda r: (-r.score, r.name)', 'lambda r: (r.score, r.name)', 'lambda r: (r.name, -r.score)'], 0, 'Negate the number to flip it.', 'Number negate karke ulto.'),
    mcq('With two stable sorts, which key do you sort by first?', 'Do stable sorts mein pehle kis key se sort karte ho?', [['The secondary (tie-breaker) key', 'Secondary (tie-breaker) key'], ['The primary key', 'Primary key']], 0, 'The last sort wins; earlier order survives in ties.', 'Aakhri sort jeetta hai; pehla kram barabari mein bachta hai.'),
    mcq('cmp(a, b) returns a negative number. Meaning?', 'cmp(a, b) negative number deta hai. Matlab?', [['a comes before b', 'a, b se pehle aata hai'], ['b comes before a', 'b, a se pehle'], ['They are equal', 'Barabar hain']], 0, 'Like a − b for ascending numbers.', 'Badhte numbers ke liye a − b jaisa.'),
    out('print(sorted(["bb", "a", "ccc", "dd"], key=len))', "['a', 'bb', 'dd', 'ccc']", 'Stable: "bb" stays before "dd".', 'Stable: "bb", "dd" se pehle rehta hai.'),
    out('print(sorted([3, -1, 2, -4], key=abs, reverse=True))', '[-4, 3, 2, -1]', 'By absolute value, largest first.', 'Absolute value se, sabse bada pehle.'),
  ),

  h('Practice: keys and tuples', 'Practice: keys aur tuples'),
  fn({ en: 'Sort (name, marks) records by marks **descending**, then name ascending.', hi: '(naam, marks) records ko marks **ghatte** kram, phir naam badhte kram se sort karo.', sig: 'rank_students(records)', one: true,
    sol: c`def rank_students(records):
    return sorted(records, key=lambda r: (-r[1], r[0]))`, ref: c`def rank_students(records):
    out = records[:]
    for i in range(len(out)):
        for j in range(len(out) - 1 - i):
            a, b = out[j], out[j + 1]
            if (a[1] < b[1]) or (a[1] == b[1] and a[0] > b[0]):
                out[j], out[j + 1] = b, a
    return out`, gen: '[(rand_str(R, R.randint(1, 3), "abc"), R.randint(0, 5)) for _ in range(R.randint(0, 8))]', ex: ['rank_students([("asha", 85), ("ravi", 92), ("bina", 85)]) == [("ravi", 92), ("asha", 85), ("bina", 85)]'] }),
  fn({ en: 'Sort words by length (shortest first); words of equal length keep their original order.', hi: 'Words ko lambai se sort karo (sabse chhota pehle); barabar lambai ke words apna asli kram rakhen.', sig: 'sort_by_length(words)', one: true,
    sol: c`def sort_by_length(words):
    return sorted(words, key=len)`, gen: '[rand_str(R, R.randint(1, 4), "xyz") for _ in range(R.randint(0, 8))]', ex: ['sort_by_length(["bb", "a", "ccc", "dd"]) == ["a", "bb", "dd", "ccc"]'] }),
  fn({ en: 'Sort strings **case-insensitively**; ties keep input order.', hi: 'Strings ko **case-insensitive** sort karo; barabari mein input kram.', sig: 'sort_ignore_case(words)', one: true,
    sol: c`def sort_ignore_case(words):
    return sorted(words, key=str.lower)`, gen: '[rand_str(R, R.randint(1, 3), "aAbB") for _ in range(R.randint(0, 8))]', ex: ['sort_ignore_case(["banana", "Apple", "cherry", "apple"]) == ["Apple", "apple", "banana", "cherry"]'] }),
  fn({ en: 'Sort integers by absolute value; on a tie the negative number comes first.', hi: 'Integers ko absolute value se sort karo; barabari par negative number pehle.', sig: 'sort_by_abs(nums)', one: true,
    sol: c`def sort_by_abs(nums):
    return sorted(nums, key=lambda x: (abs(x), x))`, gen: 'rand_list(R, lo=-5, hi=5)', ex: ['sort_by_abs([3, -1, 2, -3, 1]) == [-1, 1, 2, -3, 3]'] }),
  fn({ en: 'Pick a subsequence whose sum is strictly greater than the sum of the rest, with as few elements as possible (and the largest sum on ties). Return it sorted in non-increasing order. Sort descending and take until the sum passes half.', hi: 'Aisi subsequence chuno jiska jod baaki ke jod se strictly zyada ho, jitne kam elements ho sake (barabari mein sabse bada jod). Use non-increasing kram mein return karo. Ghatte kram mein sort karo aur tab tak lo jab tak jod aadhe se aage na nikle.', sig: 'min_subsequence(nums)', one: true,
    sol: c`def min_subsequence(nums):
    total, taken, out = sum(nums), 0, []
    for x in sorted(nums, reverse=True):
        out.append(x)
        taken += x
        if taken > total - taken:
            break
    return out`, gen: 'rand_list(R, R.randint(1, 9), lo=1, hi=10)', ex: ['min_subsequence([6, 10, 6, 3, 4, 10, 6, 5, 3]) == [10, 10, 6, 6]', 'min_subsequence([8, 5, 8, 10, 8]) == [10, 8, 8]'] }),
  fn({ en: 'You may rearrange arr and decrease any element. The result must start with 1 and neighbours must differ by at most 1. Return the largest possible maximum element. Sort, then each value can be at most previous + 1.', hi: 'arr ko dobara saja sakte ho aur koi bhi element ghata sakte ho. Nateeja 1 se shuru ho aur padosi zyada se zyada 1 se alag hon. Sabse bada sambhav maximum element return karo. Sort karo, phir har value zyada se zyada pichhli + 1 ho sakti hai.', sig: 'maximum_element_after_decrementing(arr)', one: true,
    sol: c`def maximum_element_after_decrementing(arr):
    prev = 0
    for x in sorted(arr):
        prev = min(x, prev + 1)
    return prev`, gen: 'rand_list(R, R.randint(1, 9), lo=1, hi=12)', ex: ['maximum_element_after_decrementing([10, 9, 1, 11, 4, 12, 12, 1, 12]) == 8', 'maximum_element_after_decrementing([2, 7, 7, 2, 11, 2, 4, 3]) == 7'] }),
  fn({ en: 'Each task is [actual, minimum]: you need at least `minimum` energy to start it and it costs `actual`. Tasks can be done in any order. Return the minimum starting energy to finish all. Key insight: do tasks with the biggest (minimum − actual) first; building the answer backwards, sort by (minimum − actual) ascending.', hi: 'Har task [actual, minimum] hai: shuru karne ke liye kam se kam `minimum` energy chahiye aur ye `actual` kharch karta hai. Tasks kisi bhi kram mein ho sakte hain. Sab khatam karne ke liye kam se kam shuruaati energy. Mukhya baat: sabse bade (minimum − actual) wale tasks pehle; jawab ulta banate hue (minimum − actual) badhte kram se sort karo.', sig: 'minimum_effort(tasks)', one: true,
    sol: c`def minimum_effort(tasks):
    need = 0
    for actual, minimum in sorted(tasks, key=lambda t: t[1] - t[0]):
        need = max(need + actual, minimum)      # this task is done last among those seen so far
    return need`, ref: c`from itertools import permutations

def minimum_effort(tasks):
    best = None
    for order in permutations(tasks):
        need = 0
        for actual, minimum in reversed(order):
            need = max(need + actual, minimum)
        best = need if best is None else min(best, need)
    return best`, gen: '[(lambda a: [a, a + R.randint(0, 6)])(R.randint(1, 6)) for _ in range(R.randint(1, 6))]', ex: ['minimum_effort([[4, 7], [4, 6], [5, 11], [3, 8], [6, 11]]) == 24', 'minimum_effort([[4, 9], [5, 7], [5, 7]]) == 16'] }),
  fn({ en: '`order` is a permutation of the 26 lowercase letters giving an alien alphabet. Return `True` if `words` are sorted in that alphabet (a prefix comes before a longer word). Map each word to a list of ranks and compare neighbours.', hi: '`order` 26 lowercase letters ka permutation hai jo alien alphabet deta hai. Agar `words` us alphabet mein sorted hain (prefix lambe word se pehle) to `True`. Har word ko ranks ki list mein badlo aur padosiyon ko compare karo.', sig: 'is_alien_sorted(words, order)',
    sol: c`def is_alien_sorted(words, order):
    rank = {ch: i for i, ch in enumerate(order)}
    keys = [[rank[ch] for ch in w] for w in words]
    return all(keys[i] <= keys[i + 1] for i in range(len(keys) - 1))`, ref: c`def is_alien_sorted(words, order):
    table = str.maketrans(order, "abcdefghijklmnopqrstuvwxyz")
    t = [w.translate(table) for w in words]
    return t == sorted(t)`, gen: '(lambda order: (lambda ws: (R.choice([ws, sorted(ws, key=lambda w: [order.index(ch) for ch in w])]), order))([rand_str(R, R.randint(1, 3), "abc") for _ in range(R.randint(1, 5))]))("".join(R.sample("abcdefghijklmnopqrstuvwxyz", 26)))', ex: ['is_alien_sorted([\'ac\', \'cc\'], \'eupglafxtvrcybkmosnjiqdzhw\') is True', 'is_alien_sorted([\'aa\', \'a\'], \'afirvlwqdmbyjteuphkcgxsozn\') is False'] }),
  fn({ en: 'Each character is [attack, defense]. A character is weak if some other character has strictly greater attack **and** strictly greater defense. Count the weak characters. Trick: sort by attack descending and defense ascending, then scan keeping the maximum defense seen.', hi: 'Har character [attack, defense] hai. Character weak hai agar kisi aur ka attack **aur** defense dono strictly zyada hon. Weak characters gino. Trick: attack ghatte aur defense badhte kram se sort karo, phir dekhi gayi maximum defense rakhte hue scan karo.', sig: 'number_of_weak_characters(properties)', one: true,
    sol: c`def number_of_weak_characters(properties):
    weak, best = 0, 0
    for attack, defense in sorted(properties, key=lambda p: (-p[0], p[1])):
        if defense < best:        # someone earlier has bigger attack (equal attacks sit in ascending defense)
            weak += 1
        best = max(best, defense)
    return weak`, ref: c`def number_of_weak_characters(properties):
    return sum(any(a2 > a and d2 > d for a2, d2 in properties) for a, d in properties)`, gen: '[[R.randint(1, 5), R.randint(1, 5)] for _ in range(R.randint(2, 9))]', ex: ['number_of_weak_characters([[1, 3], [4, 2], [4, 5], [5, 3], [1, 2], [3, 5]]) == 3', 'number_of_weak_characters([[1, 1], [2, 5], [1, 2]]) == 2'] }),
  fn({ en: 'Return a subsequence (original order kept) of length k with the largest sum. Values are distinct in the tests. Sort indices by value to pick the k largest, then sort the chosen indices.', hi: 'Lambai k ki sabse bade jod wali subsequence (asli kram ke saath) return karo. Tests mein values alag hain. Values se indices sort karke k sabse bade chuno, phir chune hue indices sort karo.', sig: 'max_subsequence(nums, k)',
    sol: c`def max_subsequence(nums, k):
    top = sorted(range(len(nums)), key=lambda i: nums[i], reverse=True)[:k]
    return [nums[i] for i in sorted(top)]`, ref: c`from itertools import combinations

def max_subsequence(nums, k):
    best = max(combinations(range(len(nums)), k), key=lambda idx: sum(nums[i] for i in idx))
    return [nums[i] for i in best]`, gen: '(lambda a: (a, R.randint(1, len(a))))(R.sample(range(-20, 21), R.randint(1, 8)))', ex: ['max_subsequence([16, 17, 4, 18, 13, 8, -1, -14], 3) == [16, 17, 18]', 'max_subsequence([-13, 15, -10], 2) == [15, -10]'] }),
  fn({ en: 'Each row is a student\'s scores (all values distinct). Sort the rows by the score in column k, highest first.', hi: 'Har row ek student ke scores hain (saari values alag). Rows ko column k ke score se sort karo, sabse zyada pehle.', sig: 'sort_the_students(score, k)',
    sol: c`def sort_the_students(score, k):
    return sorted(score, key=lambda row: -row[k])`, gen: '(lambda m, n: (lambda vals: ([vals[i * n:(i + 1) * n] for i in range(m)], R.randrange(n)))(R.sample(range(100), m * n)))(R.randint(1, 4), R.randint(1, 3))', ex: ['sort_the_students([[9], [78], [59], [2]], 0) == [[78], [59], [9], [2]]', 'sort_the_students([[82], [97]], 0) == [[97], [82]]'] }),
  fn({ en: 'The sentence starts with a capital letter and words are separated by single spaces. Rearrange the words by length (stable), then capitalise only the first letter of the result.', hi: 'Sentence capital letter se shuru hota hai aur words ek space se alag hain. Words ko lambai se (stable) dobara sajao, phir nateeje ka sirf pehla letter capital karo.', sig: 'arrange_words(text)', one: true,
    sol: c`def arrange_words(text):
    words = sorted(text.lower().split(), key=len)
    out = " ".join(words)
    return out[0].upper() + out[1:]`, gen: '(lambda s: s[0].upper() + s[1:])(" ".join(rand_str(R, R.randint(1, 4), "abc") for _ in range(R.randint(1, 5))))', ex: ['arrange_words(\'Ccca ccaa ac abba acc\') == \'Ac acc ccca ccaa abba\'', 'arrange_words(\'Cccb bb ccb\') == \'Bb ccb cccb\''] }),
  fn({ en: 'Values are distinct. Rearrange them so that no element (except the two ends) equals the average of its two neighbours. Sort and swap each pair (1, 2), (3, 4), … so the list zig-zags. Any valid answer is accepted.', hi: 'Values alag hain. Unhe aise sajao ki koi element (dono siron ke alawa) apne do padosiyon ke ausat ke barabar na ho. Sort karke har jodi (1, 2), (3, 4), … swap karo taaki list zig-zag kare. Koi bhi sahi jawab chalega.', sig: 'rearrange_not_average(nums)', one: true,
    mode: 'lambda g, w, a: isinstance(g, list) and sorted(g) == sorted(a[0]) and all(2 * g[i] != g[i - 1] + g[i + 1] for i in range(1, len(g) - 1))',
    sol: c`def rearrange_not_average(nums):
    a = sorted(nums)
    for i in range(1, len(a) - 1, 2):
        a[i], a[i + 1] = a[i + 1], a[i]       # each middle item is now a peak or a valley
    return a`, gen: 'R.sample(range(0, 30), R.randint(1, 9))', cases: '[[21, 26, 20, 5, 13, 12], [7, 9, 14, 5]]' }),
  fn({ en: '`mapping[d]` is the new digit for digit d. Sort nums by their mapped values (map every digit, read as an integer); equal mapped values keep input order.', hi: '`mapping[d]` digit d ka naya digit hai. nums ko unki mapped values se sort karo (har digit map karo, integer padho); barabar mapped values input kram rakhen.', sig: 'sort_jumbled(mapping, nums)',
    sol: c`def sort_jumbled(mapping, nums):
    def mapped(x):
        return int("".join(str(mapping[int(d)]) for d in str(x)))
    return sorted(nums, key=mapped)`, gen: '(R.sample(range(10), 10), [R.randint(0, 999) for _ in range(R.randint(0, 7))])', ex: ['sort_jumbled([3, 4, 6, 8, 0, 9, 7, 2, 5, 1], [762]) == [762]', 'sort_jumbled([2, 6, 4, 1, 5, 9, 7, 3, 8, 0], []) == []'] }),
  fn({ en: 'The power of x is the number of steps to reach 1 with: x even → x / 2, x odd → 3x + 1. Sort the integers in [lo, hi] by power, then by value, and return the k-th one.', hi: 'x ki power 1 tak pahunchne ke steps hai: x even → x / 2, x odd → 3x + 1. [lo, hi] ke integers ko power, phir value se sort karo aur k-va return karo.', sig: 'get_kth_by_power(lo, hi, k)',
    sol: c`from functools import lru_cache

@lru_cache(None)
def power(x):
    if x == 1:
        return 0
    return 1 + power(x // 2 if x % 2 == 0 else 3 * x + 1)

def get_kth_by_power(lo, hi, k):
    return sorted(range(lo, hi + 1), key=lambda x: (power(x), x))[k - 1]`, gen: '(lambda lo, hi: (lo, hi, R.randint(1, hi - lo + 1)))(*(lambda a: (a, a + R.randint(0, 20)))(R.randint(1, 60)))', ex: ['get_kth_by_power(42, 54, 10) == 51', 'get_kth_by_power(36, 56, 20) == 54'] }),
  fn({ en: 'For each query i, check whether nums[l[i] .. r[i]] (inclusive) can be rearranged into an arithmetic progression. Return a list of booleans. Sort each piece and check equal gaps.', hi: 'Har query i ke liye jaancho ki kya nums[l[i] .. r[i]] (inclusive) ko arithmetic progression mein dobara sajaya ja sakta hai. Booleans ki list return karo. Har tukda sort karke barabar gaps jaancho.', sig: 'check_arithmetic_subarrays(nums, l, r)',
    sol: c`def check_arithmetic_subarrays(nums, l, r):
    out = []
    for a, b in zip(l, r):
        piece = sorted(nums[a:b + 1])
        d = piece[1] - piece[0]
        out.append(all(piece[i + 1] - piece[i] == d for i in range(len(piece) - 1)))
    return out`, gen: '(lambda a: (lambda qs: (a, [q[0] for q in qs], [q[1] for q in qs]))([(lambda x: (x, R.randint(x + 1, len(a) - 1)))(R.randint(0, len(a) - 2)) for _ in range(R.randint(1, 4))]))([R.choice([1, 3, 5, 7, 2]) for _ in range(R.randint(2, 8))])', ex: ['check_arithmetic_subarrays([5, 3], [0, 0, 0], [1, 1, 1]) == [True, True, True]', 'check_arithmetic_subarrays([1, 2, 1], [0], [2]) == [False]'] }),
  fn({ en: 'Arrange non-negative integers to form the largest number; return it as a string (no leading zeros, so [0, 0] gives "0").', hi: 'Non-negative integers ko aise sajao ki sabse bada number bane; string mein return karo (aage zeros nahi, isliye [0, 0] se "0").', sig: 'largest_number(nums)', one: true,
    sol: c`from functools import cmp_to_key

def largest_number(nums):
    s = [str(x) for x in nums]
    s.sort(key=cmp_to_key(lambda a, b: (b + a > a + b) - (b + a < a + b)))
    return "0" if s[0] == "0" else "".join(s)`, ref: c`from itertools import permutations

def largest_number(nums):
    return str(max(int("".join(map(str, p))) for p in permutations(nums)))`, gen: 'rand_list(R, R.randint(1, 6), lo=0, hi=99)', ex: ['largest_number([41, 46, 31, 20, 35, 57]) == \'574641353120\'', 'largest_number([85, 60, 40, 35]) == \'85604035\''] }),
  fn({ en: 'Arrange non-negative integers to form the **smallest** number (as a string, leading zeros removed; "0" if all are zero).', hi: 'Non-negative integers ko aise sajao ki **sabse chhota** number bane (string mein, aage ke zeros hatao; sab zero ho to "0").', sig: 'smallest_number_concat(nums)', one: true,
    sol: c`from functools import cmp_to_key

def smallest_number_concat(nums):
    s = [str(x) for x in nums]
    s.sort(key=cmp_to_key(lambda a, b: (a + b > b + a) - (a + b < b + a)))
    return "".join(s).lstrip("0") or "0"`, ref: c`from itertools import permutations

def smallest_number_concat(nums):
    return str(min(int("".join(map(str, p))) for p in permutations(nums)))`, gen: 'rand_list(R, R.randint(1, 6), lo=0, hi=99)', ex: ['smallest_number_concat([3, 32, 321]) == "321323"', 'smallest_number_concat([0, 10]) == "10"'] }),
  fn({ en: '**Natural sort** of file names: runs of digits compare as numbers, so "file9" comes before "file10". Split each name into alternating text and number chunks (re.split(r"(\\d+)", name)) and use that list as the key; equal keys keep input order.', hi: 'File names ka **natural sort**: digits ke runs numbers ki tarah compare hote hain, isliye "file9", "file10" se pehle. Har naam ko baari-baari text aur number tukdon mein todo (re.split(r"(\\d+)", name)) aur us list ko key banao; barabar keys input kram rakhen.', sig: 'natural_sort(names)', one: true,
    sol: c`import re

def natural_sort(names):
    def key(name):
        parts = re.split(r"(\d+)", name)          # text, number, text, number, ...
        return [int(t) if i % 2 else t for i, t in enumerate(parts)]
    return sorted(names, key=key)`, gen: '[R.choice(["file", "img", "a"]) + str(R.randint(0, 120)) + R.choice(["", ".txt", "b2"]) for _ in range(R.randint(0, 8))]', ex: ['natural_sort(["file10", "file9", "file1", "file100"]) == ["file1", "file9", "file10", "file100"]', 'natural_sort(["img12.png", "img10.png", "img2.png", "img1.png"]) == ["img1.png", "img2.png", "img10.png", "img12.png"]'] }),
  fn({ en: 'Each positive word in a report adds 3 points, each negative word subtracts 1. report[i] belongs to student_id[i] (distinct ids). Return the ids of the top k students by points (highest first, smaller id on ties).', hi: 'Report ka har positive word 3 points jodta hai, har negative word 1 ghatata hai. report[i], student_id[i] ki hai (alag ids). Points se top k students ke ids (sabse zyada pehle, barabari mein chhota id).', sig: 'top_students(positive, negative, report, student_id, k)',
    sol: c`def top_students(positive, negative, report, student_id, k):
    pos, neg = set(positive), set(negative)
    scored = []
    for text, sid in zip(report, student_id):
        pts = sum(3 if w in pos else -1 if w in neg else 0 for w in text.split())
        scored.append((-pts, sid))
    return [sid for _, sid in sorted(scored)[:k]]`, gen: '(lambda n: (["good", "great"], ["bad", "slow"], [" ".join(R.choice(["good", "great", "bad", "slow", "ok"]) for _ in range(R.randint(1, 4))) for _ in range(n)], R.sample(range(1, 50), n), R.randint(1, n)))(R.randint(1, 6))', ex: ['top_students([\'good\', \'great\'], [\'bad\', \'slow\'], [\'bad\'], [4], 1) == [4]', 'top_students([\'good\', \'great\'], [\'bad\', \'slow\'], [\'ok\'], [22], 1) == [22]'] }),
  fn({ en: 'Repeatedly delete the greatest value from every row, adding the maximum of the deleted values to the answer, until the grid is empty. Return the answer. Sorting every row turns each round into one column.', hi: 'Baar-baar har row se sabse badi value hatao, hataayi gayi values ka maximum jawab mein jodo, jab tak grid khaali na ho. Jawab return karo. Har row sort karne se har round ek column ban jaata hai.', sig: 'delete_greatest_value(grid)', one: true,
    sol: c`def delete_greatest_value(grid):
    rows = [sorted(r) for r in grid]
    return sum(max(col) for col in zip(*rows))`, ref: c`def delete_greatest_value(grid):
    g = [r[:] for r in grid]
    total = 0
    while g[0]:
        removed = []
        for r in g:
            m = max(r)
            r.remove(m)
            removed.append(m)
        total += max(removed)
    return total`, gen: '(lambda m, n: [[R.randint(1, 9) for _ in range(n)] for _ in range(m)])(R.randint(1, 4), R.randint(1, 4))', ex: ['delete_greatest_value([[7, 3, 6], [7, 9, 3], [9, 4, 6], [2, 1, 3]]) == 20', 'delete_greatest_value([[2, 9], [3, 7], [8, 4]]) == 13'] }),
  fn({ en: 'Each person is [h, k]: height h and k people in front with height ≥ h. Reconstruct the queue. Trick: sort by height descending, k ascending, then insert each person at index k.', hi: 'Har vyakti [h, k] hai: height h aur aage k log jinki height ≥ h. Queue dobara banao. Trick: height ghatte, k badhte kram se sort karo, phir har vyakti ko index k par insert karo.', sig: 'reconstruct_queue(people)', one: true,
    sol: c`def reconstruct_queue(people):
    out = []
    for h, k in sorted(people, key=lambda p: (-p[0], p[1])):
        out.insert(k, [h, k])            # taller people already placed are unaffected
    return out`, ref: c`def reconstruct_queue(people):
    from itertools import permutations
    for p in permutations(people):
        if all(sum(1 for q in p[:i] if q[0] >= h) == k for i, (h, k) in enumerate(p)):
            return [list(x) for x in p]`, gen: '(lambda q: [[h, sum(1 for x in q[:i] if x >= h)] for i, h in enumerate(q)])([R.randint(4, 8) for _ in range(R.randint(0, 6))])', ex: ['reconstruct_queue([[4, 0], [4, 1], [8, 0]]) == [[4, 0], [4, 1], [8, 0]]', 'reconstruct_queue([[8, 0], [4, 1]]) == [[8, 0], [4, 1]]'] }),
  fn({ en: 'Permute nums1 to maximise the number of indices i with nums1[i] > nums2[i]; return that maximum count. (Sort both; greedily give each nums2 value, from largest, the largest nums1 value if it wins, else the smallest one.)', hi: 'nums1 ko aise badlo ki nums1[i] > nums2[i] wale indices maximum hon; wo maximum ginti return karo. (Dono sort karo; har nums2 value ko, sabse bade se, sabse bada nums1 do agar wo jeete, warna sabse chhota.)', sig: 'advantage_count(nums1, nums2)',
    sol: c`def advantage_count(nums1, nums2):
    a = sorted(nums1)
    lo, hi, wins = 0, len(a) - 1, 0
    for b in sorted(nums2, reverse=True):
        if a[hi] > b:
            hi -= 1
            wins += 1
        else:
            lo += 1                       # sacrifice the weakest card
    return wins`, ref: c`from itertools import permutations

def advantage_count(nums1, nums2):
    return max(sum(x > y for x, y in zip(p, nums2)) for p in permutations(nums1))`, gen: '(lambda n: (rand_list(R, n, lo=0, hi=9), rand_list(R, n, lo=0, hi=9)))(R.randint(1, 6))', ex: ['advantage_count([0, 2, 0, 6, 5, 9], [9, 2, 6, 7, 6, 7]) == 2', 'advantage_count([4, 2, 1, 5], [3, 4, 1, 6]) == 3'] }),
  fn({ en: '2n people; costs[i] = [costA, costB]. Send exactly n to each city with minimum total cost. Sort by costA − costB: the first n go to A.', hi: '2n log; costs[i] = [costA, costB]. Har city mein theek n bhejo, kam se kam kul cost mein. costA − costB se sort karo: pehle n A jaate hain.', sig: 'two_city_cost(costs)', one: true,
    sol: c`def two_city_cost(costs):
    s = sorted(costs, key=lambda c: c[0] - c[1])
    n = len(costs) // 2
    return sum(c[0] for c in s[:n]) + sum(c[1] for c in s[n:])`, ref: c`from itertools import combinations

def two_city_cost(costs):
    n = len(costs) // 2
    best = None
    for A in combinations(range(len(costs)), n):
        A = set(A)
        t = sum(costs[i][0] if i in A else costs[i][1] for i in range(len(costs)))
        best = t if best is None else min(best, t)
    return best`, gen: '[[R.randint(1, 50), R.randint(1, 50)] for _ in range(2 * R.randint(1, 4))]', ex: ['two_city_cost([[39, 39], [36, 45], [24, 30], [13, 14]]) == 113', 'two_city_cost([[19, 10], [22, 32]]) == 32'] }),
  fn({ en: 'boxTypes[i] = [number of boxes, units per box]. The truck holds at most truckSize boxes. Return the maximum total units (take boxes with the most units first).', hi: 'boxTypes[i] = [boxes ki ginti, har box ke units]. Truck zyada se zyada truckSize boxes le sakta hai. Maximum kul units return karo (sabse zyada units wale boxes pehle).', sig: 'maximum_units(box_types, truck_size)',
    sol: c`def maximum_units(box_types, truck_size):
    total = 0
    for count, units in sorted(box_types, key=lambda b: -b[1]):
        take = min(count, truck_size)
        total += take * units
        truck_size -= take
        if truck_size == 0:
            break
    return total`, gen: '([[R.randint(1, 5), R.randint(1, 9)] for _ in range(R.randint(1, 5))], R.randint(1, 12))', ex: ['maximum_units([[4, 6], [5, 6], [1, 7], [2, 2], [5, 9]], 11) == 82', 'maximum_units([[4, 7], [1, 7], [5, 6]], 1) == 7'] }),
  fn({ en: 'Item i has values[i] and labels[i]. Choose at most num_wanted items, using each label at most use_limit times, to maximise the total value. Return the maximum sum. Sort by value descending and take greedily.', hi: 'Item i ki values[i] aur labels[i] hai. Zyada se zyada num_wanted items chuno, har label zyada se zyada use_limit baar, taaki kul value maximum ho. Maximum jod return karo. Value ghatte kram se sort karke greedy lo.', sig: 'largest_vals_from_labels(values, labels, num_wanted, use_limit)',
    sol: c`from collections import Counter

def largest_vals_from_labels(values, labels, num_wanted, use_limit):
    used, total, taken = Counter(), 0, 0
    for v, lab in sorted(zip(values, labels), reverse=True):
        if taken == num_wanted:
            break
        if used[lab] < use_limit:
            used[lab] += 1
            total += v
            taken += 1
    return total`, ref: c`from itertools import combinations
from collections import Counter

def largest_vals_from_labels(values, labels, num_wanted, use_limit):
    best = 0
    n = len(values)
    for r in range(1, num_wanted + 1):
        for idx in combinations(range(n), r):
            if max(Counter(labels[i] for i in idx).values()) <= use_limit:
                best = max(best, sum(values[i] for i in idx))
    return best`, gen: '(lambda n: ([R.randint(0, 9) for _ in range(n)], [R.randint(0, 2) for _ in range(n)], R.randint(1, n), R.randint(1, 2)))(R.randint(1, 7))', ex: ['largest_vals_from_labels([5, 3, 6, 5, 0, 1], [0, 1, 2, 2, 2, 2], 3, 2) == 16', 'largest_vals_from_labels([3, 2, 3], [0, 2, 0], 2, 2) == 6'] }),
  fn({ en: 'Cars at distinct positions drive towards `target` with given speeds; a faster car that catches up joins the slower one (a fleet). Return the number of fleets that arrive. Sort by position descending and compare arrival times.', hi: 'Alag positions ki cars diye gaye speeds se `target` ki taraf chalti hain; pakad lene wali tez car dheemi wali mein mil jaati hai (fleet). Kitne fleets pahunchte hain. Position ghatte kram se sort karke arrival times compare karo.', sig: 'car_fleet(target, position, speed)',
    sol: c`def car_fleet(target, position, speed):
    fleets, slowest = 0, 0.0
    for pos, sp in sorted(zip(position, speed), reverse=True):
        t = (target - pos) / sp
        if t > slowest:                   # can't catch the fleet ahead: new fleet
            fleets += 1
            slowest = t
    return fleets`, gen: '(lambda n: (20, R.sample(range(0, 20), n), [R.randint(1, 5) for _ in range(n)]))(R.randint(0, 6))', ex: ['car_fleet(20, [12, 5, 2, 15, 10, 4], [2, 3, 1, 2, 5, 2]) == 5', 'car_fleet(20, [0, 2, 19], [3, 2, 2]) == 2'] }),
);
