// DSA › Hashing › 4. Mixed hashing practice (interview, contest, OPPE style). Original wording.
import { c, p, h, tip, warn, ex, show, quiz, mcq, out, fn, prog, lesson } from '../kit.js';

export default lesson('hashing-practice', 'Hashing practice set', 'Hashing practice set',
  p(`Mixed hashing problems. For each one, decide **what the key is** and **what the value is** before you write any code. Ask yourself:
- Am I counting things (Counter), grouping things (dict of lists), checking membership (set), or remembering positions (value → index)?
- Can I make the key canonical (sorted letters, a reduced fraction, a normalised pattern, a tuple of counts)?
- Can I turn a pair condition into "equal keys" (x − i, a/b reduced, x % k paired with (k − x % k) % k)?

The last part has complete stdin/stdout programs in contest and OPPE style.`,
    `Mixed hashing problems. Har ek ke liye code likhne se pehle tay karo **key kya hai** aur **value kya hai**. Khud se poochho:
- Kya main cheezein gin raha hoon (Counter), group kar raha hoon (lists ki dict), membership check kar raha hoon (set), ya positions yaad rakh raha hoon (value → index)?
- Kya key ko canonical bana sakta hoon (sorted letters, reduced fraction, normalised pattern, counts ka tuple)?
- Kya jodi ki shart ko "barabar keys" mein badal sakta hoon (x − i, a/b reduced, x % k ki jodi (k − x % k) % k se)?

Aakhri hisse mein contest aur OPPE style ke poore stdin/stdout programs hain.`),

  ex('Spotting a repeating remainder', 'Dohraata remainder pakadna', c`def to_decimal(num, den):
    whole, rem = divmod(num, den)
    digits, seen = [], {}
    while rem and rem not in seen:
        seen[rem] = len(digits)          # where this remainder first appeared
        rem *= 10
        digits.append(str(rem // den))
        rem %= den
    if not rem:
        return f"{whole}." + "".join(digits) if digits else str(whole)
    i = seen[rem]                        # the cycle starts here
    return f"{whole}." + "".join(digits[:i]) + "(" + "".join(digits[i:]) + ")"

print(to_decimal(1, 3), to_decimal(1, 6), to_decimal(22, 7), to_decimal(4, 2))`,
    `- Long division: each step multiplies the remainder by 10 and emits one digit. The digits start repeating exactly when a remainder repeats, so we store remainder → position in a dict.
- 1/6 = 0.1(6): after the digit 1 the remainder 4 appears again and again. 22/7 = 3.(142857).`,
    `- Lambi division: har kadam remainder ko 10 se guna karke ek digit nikaalta hai. Digits tabhi dohraate hain jab koi remainder dohraaye, isliye dict mein remainder → position rakhte hain.
- 1/6 = 0.1(6): digit 1 ke baad remainder 4 baar-baar aata hai. 22/7 = 3.(142857).`),
  quiz(
    mcq('A good key to group rectangles with the same width:height ratio is…', 'Same width:height ratio wale rectangles group karne ki acchi key…', [['(w // g, h // g) with g = gcd(w, h)', '(w // g, h // g) jahan g = gcd(w, h)'], ['w / h as a float', 'w / h float'], ['w + h', 'w + h']], 0, 'Exact and canonical; floats can mismatch.', 'Sateek aur canonical; floats mel nahi kha sakte.'),
    out('d = {"I": 1, "V": 5, "X": 10}\ns = "XIV"\ntotal = 0\nfor i, ch in enumerate(s):\n    v = d[ch]\n    total += -v if i + 1 < len(s) and d[s[i + 1]] > v else v\nprint(total)', 14, 'A smaller numeral before a larger one is subtracted.', 'Bade se pehle chhota numeral ghataya jaata hai.'),
  ),

  h('Practice: function problems', 'Practice: function problems'),
  fn({ en: 'Convert a Roman numeral (I, V, X, L, C, D, M; subtractive pairs like IV, IX, XL, XC, CD, CM) to an integer.', hi: 'Roman numeral (I, V, X, L, C, D, M; IV, IX, XL, XC, CD, CM jaise subtractive jode) ko integer banao.', sig: 'roman_to_int(s)', one: true,
    sol: c`def roman_to_int(s):
    value = {"I": 1, "V": 5, "X": 10, "L": 50, "C": 100, "D": 500, "M": 1000}
    total = 0
    for i, ch in enumerate(s):
        v = value[ch]
        if i + 1 < len(s) and value[s[i + 1]] > v:
            total -= v
        else:
            total += v
    return total`, ref: c`def roman_to_int(s):
    pairs = [("CM", 900), ("CD", 400), ("XC", 90), ("XL", 40), ("IX", 9), ("IV", 4), ("M", 1000), ("D", 500), ("C", 100), ("L", 50), ("X", 10), ("V", 5), ("I", 1)]
    total, i = 0, 0
    while i < len(s):
        for sym, v in pairs:
            if s.startswith(sym, i):
                total += v
                i += len(sym)
                break
    return total`, gen: '(lambda n: "".join(sym * c for sym, c in zip(["M", "CM", "D", "CD", "C", "XC", "L", "XL", "X", "IX", "V", "IV", "I"], (lambda vals: (lambda f: f(f, n, 0))(lambda f, y, k: [] if k == len(vals) else [y // vals[k]] + f(f, y % vals[k], k + 1)))([1000, 900, 500, 400, 100, 90, 50, 40, 10, 9, 5, 4, 1]))))(R.randint(1, 3999))', ex: ['roman_to_int(\'MMMDCCCLXXXVII\') == 3887', 'roman_to_int(\'MMMCDLXXVIII\') == 3478'] }),
  fn({ en: 'Convert an integer 1..3999 to a Roman numeral, greedily taking the largest value from the table M, CM, D, CD, C, XC, L, XL, X, IX, V, IV, I.', hi: 'Integer 1..3999 ko Roman numeral banao, table M, CM, D, CD, C, XC, L, XL, X, IX, V, IV, I se greedy sabse badi value lete hue.', sig: 'int_to_roman(num)', one: true,
    sol: c`def int_to_roman(num):
    table = [(1000, "M"), (900, "CM"), (500, "D"), (400, "CD"), (100, "C"), (90, "XC"),
             (50, "L"), (40, "XL"), (10, "X"), (9, "IX"), (5, "V"), (4, "IV"), (1, "I")]
    out = []
    for value, sym in table:
        count, num = divmod(num, value)
        out.append(sym * count)
    return "".join(out)`, ref: c`def int_to_roman(num):
    th = ["", "M", "MM", "MMM"]
    hu = ["", "C", "CC", "CCC", "CD", "D", "DC", "DCC", "DCCC", "CM"]
    te = ["", "X", "XX", "XXX", "XL", "L", "LX", "LXX", "LXXX", "XC"]
    on = ["", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX"]
    return th[num // 1000] + hu[num // 100 % 10] + te[num // 10 % 10] + on[num % 10]`, gen: 'R.randint(1, 3999)', ex: ['int_to_roman(1888) == \'MDCCCLXXXVIII\'', 'int_to_roman(2388) == \'MMCCCLXXXVIII\''] }),
  fn({ en: 'Return the fraction numerator/denominator as a decimal string, putting a repeating part in parentheses ("0.(3)"). Handle signs; denominator ≠ 0.', hi: 'Fraction numerator/denominator ko decimal string banao, dohraata hissa parentheses mein ("0.(3)"). Signs sambhaalo; denominator ≠ 0.', sig: 'fraction_to_decimal(numerator, denominator)',
    sol: c`def fraction_to_decimal(numerator, denominator):
    if numerator == 0:
        return "0"
    sign = "-" if (numerator < 0) != (denominator < 0) else ""
    num, den = abs(numerator), abs(denominator)
    whole, rem = divmod(num, den)
    digits, seen = [], {}
    while rem and rem not in seen:
        seen[rem] = len(digits)
        rem *= 10
        digits.append(str(rem // den))
        rem %= den
    if not digits:
        return sign + str(whole)
    if not rem:
        return sign + f"{whole}." + "".join(digits)
    i = seen[rem]
    return sign + f"{whole}." + "".join(digits[:i]) + "(" + "".join(digits[i:]) + ")"`, gen: '(R.randint(-50, 50), R.choice([1, 2, 3, 4, 6, 7, 8, 9, 11, 12, -3, -7]))', ex: ['fraction_to_decimal(-48, -7) == \'6.(857142)\'', 'fraction_to_decimal(34, -7) == \'-4.(857142)\''] }),
  fn({ en: 'A word is uncommon if it appears exactly once in total across both sentences. Return the uncommon words, sorted.', hi: 'Word uncommon hai agar dono sentences mein milaakar bilkul ek baar aaye. Uncommon words sorted return karo.', sig: 'uncommon_from_sentences(s1, s2)',
    sol: c`from collections import Counter

def uncommon_from_sentences(s1, s2):
    count = Counter(s1.split() + s2.split())
    return sorted(w for w, c in count.items() if c == 1)`, gen: '(" ".join(R.choice(["this", "apple", "is", "sweet", "sour"]) for _ in range(R.randint(1, 4))), " ".join(R.choice(["this", "apple", "is", "sour"]) for _ in range(R.randint(1, 4))))', ex: ['uncommon_from_sentences(\'sour apple sweet sour\', \'apple sour\') == [\'sweet\']', 'uncommon_from_sentences(\'is\', \'this is is\') == [\'this\']'] }),
  fn({ en: 'Return how many words appear exactly once in **each** of the two lists.', hi: 'Kitne words **dono** lists mein bilkul ek-ek baar aate hain.', sig: 'count_words_once_each(words1, words2)',
    sol: c`from collections import Counter

def count_words_once_each(words1, words2):
    a, b = Counter(words1), Counter(words2)
    return sum(1 for w in a if a[w] == 1 and b[w] == 1)`, gen: '([R.choice(["a", "b", "c", "d"]) for _ in range(R.randint(1, 6))], [R.choice(["a", "b", "c", "e"]) for _ in range(R.randint(1, 6))])', ex: ['count_words_once_each([\'b\', \'c\', \'d\', \'b\', \'d\', \'a\'], [\'b\', \'c\', \'e\']) == 1', 'count_words_once_each([\'a\', \'b\'], [\'e\', \'a\', \'a\']) == 0'] }),
  fn({ en: 'A string is distinct if it appears exactly once. Return the k-th distinct string in order of appearance, or "" if there are fewer than k.', hi: 'String distinct hai agar bilkul ek baar aaye. Aane ke kram mein k-vi distinct string, ya "" agar k se kam hon.', sig: 'kth_distinct(arr, k)',
    sol: c`from collections import Counter

def kth_distinct(arr, k):
    count = Counter(arr)
    for s in arr:
        if count[s] == 1:
            k -= 1
            if k == 0:
                return s
    return ""`, gen: '([R.choice(["a", "b", "c", "d", "e"]) for _ in range(R.randint(1, 8))], R.randint(1, 4))', ex: ['kth_distinct([\'b\', \'a\', \'c\', \'a\', \'e\', \'b\', \'d\', \'b\'], 2) == \'e\'', 'kth_distinct([\'e\', \'c\', \'d\', \'b\'], 3) == \'d\''] }),
  fn({ en: 'Return the most frequent word in `paragraph` that is not in `banned`, ignoring case and punctuation (!?\',;.). The answer is unique.', hi: '`paragraph` ka sabse zyada aane wala word jo `banned` mein na ho, case aur punctuation (!?\',;.) ignore karte hue. Jawab unique hai.', sig: 'most_common_word(paragraph, banned)',
    sol: c`import re
from collections import Counter

def most_common_word(paragraph, banned):
    words = re.findall(r"[a-z]+", paragraph.lower())
    ban = set(banned)
    return Counter(w for w in words if w not in ban).most_common(1)[0][0]`, gen: 'R.choice([("Bob hit a ball, the hit BALL flew far after it was hit.", ["hit"]), ("a, a, a, a, b,b,b,c, c", ["a"]), ("Dosa! dosa? IDLI, idli; DOSA.", []), ("x y z x y x", ["x"])])', ex: ['most_common_word(\'Dosa! dosa? IDLI, idli; DOSA.\', []) == \'dosa\'', 'most_common_word(\'x y z x y x\', [\'x\']) == \'y\''] }),
  fn({ en: 'You may flip any set of columns of the binary matrix. Return the maximum number of rows that can be all-equal (all 0 or all 1) afterwards. Two rows can be made uniform together iff they are equal or complementary: normalise each row so it starts with 0 and count.', hi: 'Binary matrix ke kisi bhi columns ke set ko flip kar sakte ho. Uske baad kitni zyada se zyada rows saari barabar (sab 0 ya sab 1) ho sakti hain. Do rows saath uniform tabhi ban sakti hain jab barabar ya ulti hon: har row ko 0 se shuru hone wala bana kar gino.', sig: 'max_equal_rows_after_flips(matrix)', one: true,
    sol: c`from collections import Counter

def max_equal_rows_after_flips(matrix):
    patterns = Counter()
    for row in matrix:
        first = row[0]
        patterns[tuple(x ^ first for x in row)] += 1
    return max(patterns.values())`, ref: c`from itertools import product

def max_equal_rows_after_flips(matrix):
    C = len(matrix[0])
    best = 0
    for flips in product([0, 1], repeat=C):
        rows = [tuple(x ^ f for x, f in zip(r, flips)) for r in matrix]
        best = max(best, sum(1 for r in rows if len(set(r)) == 1))
    return best`, gen: '(lambda r, c: [[R.randint(0, 1) for _ in range(c)] for _ in range(r)])(R.randint(1, 5), R.randint(1, 5))', ex: ['max_equal_rows_after_flips([[1, 1, 1], [1, 1, 0], [0, 1, 0], [0, 0, 1]]) == 2', 'max_equal_rows_after_flips([[0], [0], [0], [0], [0]]) == 5'] }),
  fn({ en: 'Rectangles [w, h] are interchangeable if w/h is equal. Count interchangeable pairs, using the reduced ratio (w//g, h//g) as an exact key.', hi: 'Rectangles [w, h] interchangeable hain agar w/h barabar ho. Interchangeable jode gino, reduced ratio (w//g, h//g) ko exact key bana kar.', sig: 'interchangeable_rectangles(rectangles)', one: true,
    sol: c`import math
from collections import Counter

def interchangeable_rectangles(rectangles):
    ratio = Counter()
    for w, h in rectangles:
        g = math.gcd(w, h)
        ratio[(w // g, h // g)] += 1
    return sum(c * (c - 1) // 2 for c in ratio.values())`, ref: c`def interchangeable_rectangles(rectangles):
    r = rectangles
    return sum(1 for i in range(len(r)) for j in range(i + 1, len(r)) if r[i][0] * r[j][1] == r[j][0] * r[i][1])`, gen: '[[R.randint(1, 6), R.randint(1, 6)] for _ in range(R.randint(1, 10))]', ex: ['interchangeable_rectangles([[5, 1], [3, 5], [5, 1], [2, 5], [1, 2], [3, 1]]) == 1', 'interchangeable_rectangles([[3, 2], [3, 3], [6, 3]]) == 0'] }),
  fn({ en: 'A boomerang is an ordered triple (i, j, k) of distinct points where dist(i, j) == dist(i, k). For each i, count points by squared distance; a group of size c gives c·(c − 1) ordered pairs.', hi: 'Boomerang alag points ka ordered triple (i, j, k) hai jahan dist(i, j) == dist(i, k). Har i ke liye points ko squared distance se gino; size c ka group c·(c − 1) ordered jode deta hai.', sig: 'number_of_boomerangs(points)', one: true,
    sol: c`from collections import Counter

def number_of_boomerangs(points):
    total = 0
    for x1, y1 in points:
        dist = Counter((x1 - x2) ** 2 + (y1 - y2) ** 2 for x2, y2 in points)
        total += sum(c * (c - 1) for c in dist.values())
    return total`, ref: c`from itertools import permutations

def number_of_boomerangs(points):
    d = lambda a, b: (a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2
    return sum(1 for i, j, k in permutations(range(len(points)), 3) if d(points[i], points[j]) == d(points[i], points[k]))`, gen: '[list(p) for p in R.sample([(x, y) for x in range(4) for y in range(4)], R.randint(1, 6))]', ex: ['number_of_boomerangs([[0, 0], [1, 3], [3, 2], [1, 0], [0, 2], [2, 3]]) == 4', 'number_of_boomerangs([[2, 3], [2, 1], [1, 2]]) == 2'] }),
  fn({ en: 'Return the minimum area of an axis-aligned rectangle with all four corners among the given distinct points, or 0. Put points in a set; for each pair as opposite corners, check the other two.', hi: 'Diye alag points mein se charon kone wale axis-aligned rectangle ka minimum area, ya 0. Points ko set mein daalo; har jodi ko aamne-saamne ke kone maankar baaki do check karo.', sig: 'min_area_rect(points)', one: true,
    sol: c`def min_area_rect(points):
    have = {(x, y) for x, y in points}
    best = 0
    for i, (x1, y1) in enumerate(points):
        for x2, y2 in points[i + 1:]:
            if x1 != x2 and y1 != y2 and (x1, y2) in have and (x2, y1) in have:
                area = abs(x1 - x2) * abs(y1 - y2)
                if best == 0 or area < best:
                    best = area
    return best`, ref: c`from itertools import combinations

def min_area_rect(points):
    have = {tuple(p) for p in points}
    xs = sorted({p[0] for p in points})
    ys = sorted({p[1] for p in points})
    best = 0
    for x1, x2 in combinations(xs, 2):
        for y1, y2 in combinations(ys, 2):
            if {(x1, y1), (x1, y2), (x2, y1), (x2, y2)} <= have:
                a = (x2 - x1) * (y2 - y1)
                best = a if best == 0 else min(best, a)
    return best`, gen: '[list(p) for p in R.sample([(x, y) for x in range(5) for y in range(4)], R.randint(1, 12))]', ex: ['min_area_rect([[0, 2], [2, 0], [3, 0], [3, 2], [2, 2], [1, 2]]) == 2', 'min_area_rect([[4, 0], [4, 1], [4, 3]]) == 0'] }),
  fn({ en: '`nums` has distinct positive integers. Count tuples (a, b, c, d) of distinct elements with a·b == c·d. Count products of pairs; each product shared by c pairs gives 8 · C(c, 2) tuples.', hi: '`nums` mein alag positive integers hain. Alag elements ke tuples (a, b, c, d) gino jahan a·b == c·d. Jodon ke guna gino; c jodon mein share hua har guna 8 · C(c, 2) tuples deta hai.', sig: 'tuple_same_product(nums)', one: true,
    sol: c`from collections import Counter

def tuple_same_product(nums):
    prods = Counter(nums[i] * nums[j] for i in range(len(nums)) for j in range(i + 1, len(nums)))
    return sum(8 * c * (c - 1) // 2 for c in prods.values())`, ref: c`from itertools import permutations

def tuple_same_product(nums):
    return sum(1 for a, b, c, d in permutations(nums, 4) if a * b == c * d)`, gen: 'R.sample(range(1, 13), R.randint(1, 7))', ex: ['tuple_same_product([6, 10, 11, 8, 3, 5, 12]) == 16', 'tuple_same_product([3, 1, 6, 12, 4, 2, 11]) == 40'] }),
  fn({ en: 'Return the minimum number of consecutive cards to pick up so that you have a pair of equal values, or −1. Track the last index of each value.', hi: 'Kam se kam kitne lagaatar cards uthaane padenge taaki barabar values ki jodi mile, ya −1. Har value ka aakhri index rakho.', sig: 'minimum_card_pickup(cards)', one: true,
    sol: c`def minimum_card_pickup(cards):
    last = {}
    best = None
    for i, v in enumerate(cards):
        if v in last:
            length = i - last[v] + 1
            best = length if best is None else min(best, length)
        last[v] = i
    return -1 if best is None else best`, ref: c`def minimum_card_pickup(cards):
    n = len(cards)
    return min([j - i + 1 for i in range(n) for j in range(i + 1, n) if cards[i] == cards[j]], default=-1)`, gen: 'rand_list(R, lo=0, hi=6, nmax=10)', ex: ['minimum_card_pickup([1, 6, 6, 4, 2, 4, 6, 4, 0, 2]) == 2', 'minimum_card_pickup([6, 1, 2, 4, 1, 2, 1, 2]) == 3'] }),
  fn({ en: 'An n × n grid holds 1..n² except that one value a appears twice and one value b is missing. Return [a, b].', hi: 'n × n grid mein 1..n² hain, bas ek value a do baar hai aur ek value b gaayab. [a, b] return karo.', sig: 'find_missing_and_repeated(grid)', one: true,
    sol: c`from collections import Counter

def find_missing_and_repeated(grid):
    n2 = len(grid) ** 2
    count = Counter(x for row in grid for x in row)
    a = next(v for v, c in count.items() if c == 2)
    b = next(v for v in range(1, n2 + 1) if v not in count)
    return [a, b]`, gen: '(lambda n: (lambda vals: [vals[i * n:(i + 1) * n] for i in range(n)])((lambda a, b: R.sample([a if v == b else v for v in range(1, n * n + 1)], n * n))(*R.sample(range(1, n * n + 1), 2))))(R.randint(2, 4))', ex: ['find_missing_and_repeated([[6, 9, 5], [8, 1, 9], [4, 2, 3]]) == [9, 7]', 'find_missing_and_repeated([[4, 3], [1, 3]]) == [3, 2]'] }),
  fn({ en: 'logs[i] = [user, minute]. A user\'s UAM is the number of **distinct** minutes they were active. Return a list `answer` of length k where answer[j] (1-indexed j) is the number of users with UAM j.', hi: 'logs[i] = [user, minute]. User ka UAM un **alag** minutes ki ginti hai jab wo active tha. Lambai k ki list `answer` jahan answer[j] (1-indexed j) UAM j wale users ki ginti ho.', sig: 'finding_users_active_minutes(logs, k)',
    sol: c`from collections import defaultdict

def finding_users_active_minutes(logs, k):
    minutes = defaultdict(set)
    for user, minute in logs:
        minutes[user].add(minute)
    answer = [0] * k
    for mins in minutes.values():
        answer[len(mins) - 1] += 1
    return answer`, gen: '(lambda logs: (logs, max([len({m for u2, m in logs if u2 == u}) for u, _ in logs] + [1]) + R.randint(0, 2)))([[R.randint(0, 3), R.randint(1, 5)] for _ in range(R.randint(1, 10))])', ex: ['finding_users_active_minutes([[3, 5], [0, 4], [0, 5], [0, 2]], 4) == [1, 0, 1, 0]', 'finding_users_active_minutes([[1, 5], [1, 2]], 2) == [0, 1]'] }),
  fn({ en: 'Return the most frequent even element (smallest one on ties), or −1 if there is none.', hi: 'Sabse zyada aane wala even element (barabari mein sabse chhota), ya −1 agar koi nahi.', sig: 'most_frequent_even(nums)', one: true,
    sol: c`from collections import Counter

def most_frequent_even(nums):
    count = Counter(x for x in nums if x % 2 == 0)
    if not count:
        return -1
    return min(count, key=lambda v: (-count[v], v))`, gen: 'rand_list(R, lo=0, hi=8)', ex: ['most_frequent_even([4, 8, 8, 7, 6, 3, 4, 3, 0, 2]) == 4', 'most_frequent_even([3, 2, 5, 1, 4, 2, 6, 0]) == 2'] }),
  fn({ en: 'Repeatedly delete words[i] if it is an anagram of words[i − 1]. Return the final list (equivalently: keep a word unless it is an anagram of the last kept one).', hi: 'Baar-baar words[i] hatao agar wo words[i − 1] ka anagram ho. Aakhri list return karo (barabar baat: word rakho jab tak wo aakhri rakhe word ka anagram na ho).', sig: 'remove_anagrams(words)', one: true,
    sol: c`def remove_anagrams(words):
    out = []
    for w in words:
        if not out or sorted(w) != sorted(out[-1]):
            out.append(w)
    return out`, gen: '[R.choice(["abba", "baba", "bbaa", "cd", "dc", "a"]) for _ in range(R.randint(1, 7))]', ex: ['remove_anagrams([\'a\', \'dc\', \'abba\', \'baba\']) == [\'a\', \'dc\', \'abba\']', 'remove_anagrams([\'a\', \'bbaa\']) == [\'a\', \'bbaa\']'] }),
  fn({ en: 'Return the maximum number of copies of `target` you can form using letters of `s` (each used once).', hi: '`s` ke letters (har ek ek baar) se `target` ki maximum kitni copies bana sakte ho.', sig: 'rearrange_characters(s, target)',
    sol: c`from collections import Counter

def rearrange_characters(s, target):
    have, need = Counter(s), Counter(target)
    return min(have[ch] // k for ch, k in need.items())`, gen: '(rand_str(R, R.randint(0, 15), "abcd"), rand_str(R, R.randint(1, 3), "abc"))', ex: ['rearrange_characters(\'bdadadcadbacbad\', \'bbc\') == 1', 'rearrange_characters(\'dadbcdabdbbabba\', \'ccb\') == 0'] }),
  fn({ en: 'You may move characters between the strings freely. Return `True` if all strings can be made equal (every letter count must be divisible by the number of words).', hi: 'Characters ko strings ke beech aazaadi se khiskaa sakte ho. Agar saari strings barabar ban sakein to `True` (har letter ki ginti words ki ginti se divisible honi chahiye).', sig: 'make_equal(words)', one: true,
    sol: c`from collections import Counter

def make_equal(words):
    count = Counter("".join(words))
    return all(c % len(words) == 0 for c in count.values())`, gen: '[rand_str(R, R.randint(1, 3), "ab") for _ in range(R.randint(1, 4))]', ex: ['make_equal([\'bab\', \'baa\', \'bbb\', \'baa\']) is False', 'make_equal([\'bbb\', \'aaa\', \'aaa\']) is True'] }),
  fn({ en: 'A word is good if it can be formed from the letters of `chars` (each used once per word). Return the sum of the lengths of all good words.', hi: 'Word good hai agar `chars` ke letters se ban sake (har word ke liye har letter ek baar). Saare good words ki lambaiyon ka jod.', sig: 'count_characters(words, chars)',
    sol: c`from collections import Counter

def count_characters(words, chars):
    have = Counter(chars)
    return sum(len(w) for w in words if not Counter(w) - have)`, gen: '([rand_str(R, R.randint(1, 4), "abct") for _ in range(R.randint(1, 5))], rand_str(R, R.randint(1, 8), "abct"))', ex: ['count_characters([\'bcc\', \'aab\', \'caaa\', \'at\', \'aac\'], \'cbctac\') == 5', 'count_characters([\'tcc\', \'btb\', \'ta\'], \'t\') == 0'] }),
  fn({ en: 'Each round you complete 2 or 3 tasks of the **same** difficulty. Return the minimum rounds to finish all tasks, or −1. A count c needs ceil(c / 3) rounds unless c == 1.', hi: 'Har round mein **same** difficulty ke 2 ya 3 tasks poore karte ho. Saare tasks khatam karne ke kam se kam rounds, ya −1. Ginti c ko ceil(c / 3) rounds chahiye jab tak c == 1 na ho.', sig: 'minimum_rounds(tasks)', one: true,
    sol: c`from collections import Counter

def minimum_rounds(tasks):
    rounds = 0
    for c in Counter(tasks).values():
        if c == 1:
            return -1
        rounds += (c + 2) // 3
    return rounds`, ref: c`from collections import Counter

def minimum_rounds(tasks):
    total = 0
    for c in Counter(tasks).values():
        best = None
        for threes in range(c // 3 + 1):
            if (c - 3 * threes) % 2 == 0:
                r = threes + (c - 3 * threes) // 2
                best = r if best is None else min(best, r)
        if best is None:
            return -1
        total += best
    return total`, gen: 'rand_list(R, lo=1, hi=4, nmax=14)', ex: ['minimum_rounds([4, 4, 2, 3, 1, 2, 2, 1, 3, 3, 2, 4, 4, 3]) == 7', 'minimum_rounds([3, 4, 3, 3, 3, 2, 1, 1]) == -1'] }),
  fn({ en: 'Person i must be in a group of size group_sizes[i]. Return a valid grouping: fill groups by size in order of person id, and return the groups sorted (each group sorted).', hi: 'Insaan i ko size group_sizes[i] ke group mein hona hai. Sahi grouping return karo: person id ke kram mein size se groups bharo, aur groups sorted return karo (har group sorted).', sig: 'group_the_people(group_sizes)', one: true,
    sol: c`from collections import defaultdict

def group_the_people(group_sizes):
    filling = defaultdict(list)
    out = []
    for person, size in enumerate(group_sizes):
        filling[size].append(person)
        if len(filling[size]) == size:
            out.append(filling.pop(size))
    return sorted(out)`, gen: '(lambda sizes: R.sample([s for s in sizes for _ in range(s)], sum(sizes)))([R.randint(1, 3) for _ in range(R.randint(1, 4))])', ex: ['group_the_people([2, 2, 2, 3, 3, 2, 3]) == [[0, 1], [2, 5], [3, 4, 6]]', 'group_the_people([2, 2, 2, 2]) == [[0, 1], [2, 3]]'] }),
  fn({ en: 'orders[i] = [customer, table, food]. Return the display table: a header ["Table", food names sorted…], then one row per table (sorted numerically): [table, count of each food as a string].', hi: 'orders[i] = [customer, table, food]. Display table return karo: header ["Table", sorted food names…], phir har table (number se sorted) ki ek row: [table, har food ki ginti string mein].', sig: 'display_table(orders)', one: true,
    sol: c`from collections import defaultdict, Counter

def display_table(orders):
    foods = sorted({food for _, _, food in orders})
    tables = defaultdict(Counter)
    for _, table, food in orders:
        tables[int(table)][food] += 1
    out = [["Table"] + foods]
    for t in sorted(tables):
        out.append([str(t)] + [str(tables[t][f]) for f in foods])
    return out`, gen: '[[R.choice(["A", "B", "C"]), str(R.randint(1, 12)), R.choice(["Tea", "Samosa", "Dosa"])] for _ in range(R.randint(1, 7))]', ex: ['display_table([[\'C\', \'4\', \'Tea\']]) == [[\'Table\', \'Tea\'], [\'4\', \'1\']]', 'display_table([[\'A\', \'5\', \'Tea\']]) == [[\'Table\', \'Tea\'], [\'5\', \'1\']]'] }),
  fn({ en: '**Hidden anagram pairs.** Count the pairs of substrings of `s` that are anagrams of each other (pairs of different positions). Key each substring by its sorted letters.', hi: '**Chhupe anagram jode.** `s` ke substrings ke wo jode gino jo ek doosre ke anagram hon (alag positions ke jode). Har substring ko uske sorted letters se key karo.', sig: 'anagram_substring_pairs(s)', one: true,
    sol: c`from collections import Counter

def anagram_substring_pairs(s):
    keys = Counter("".join(sorted(s[i:j])) for i in range(len(s)) for j in range(i + 1, len(s) + 1))
    return sum(c * (c - 1) // 2 for c in keys.values())`, ref: c`def anagram_substring_pairs(s):
    subs = [s[i:j] for i in range(len(s)) for j in range(i + 1, len(s) + 1)]
    return sum(1 for a in range(len(subs)) for b in range(a + 1, len(subs)) if sorted(subs[a]) == sorted(subs[b]))`, gen: 'rand_str(R, R.randint(1, 7), "abc")', ex: ['anagram_substring_pairs("abba") == 4', 'anagram_substring_pairs("abcd") == 0', 'anagram_substring_pairs("kkkk") == 10'] }),
  fn({ en: '**Triples that grow by r.** Count index triples i < j < k with arr[j] = arr[i]·r and arr[k] = arr[j]·r. One pass with two Counters: how many pairs end at each value, and how many single values are waiting for a partner.', hi: '**r guna badhti tikdi.** Index triples i < j < k gino jahan arr[j] = arr[i]·r aur arr[k] = arr[j]·r. Do Counters ke saath ek pass: har value par kitne jode khatam hote hain, aur kitni akeli values partner ka intezaar kar rahi hain.', sig: 'count_gp_triplets(arr, r)',
    sol: c`from collections import Counter

def count_gp_triplets(arr, r):
    singles, pairs = Counter(), Counter()
    total = 0
    for x in arr:
        if x % r == 0:
            total += pairs[x // r]          # (a, a*r) pairs waiting for x = a*r*r
            pairs[x] += singles[x // r]     # x extends singles a = x / r into pairs
        singles[x] += 1
    return total`, ref: c`def count_gp_triplets(arr, r):
    n = len(arr)
    return sum(1 for i in range(n) for j in range(i + 1, n) for k in range(j + 1, n) if arr[j] == arr[i] * r and arr[k] == arr[j] * r)`, gen: '(lambda r: ([R.choice([1, r, r * r, r ** 3, 5]) for _ in range(R.randint(1, 9))], r))(R.randint(1, 3))', ex: ['count_gp_triplets([1, 2, 2, 4], 2) == 2', 'count_gp_triplets([1, 3, 9, 9, 27, 81], 3) == 6', 'count_gp_triplets([1, 1, 1, 1], 1) == 4'] }),

  h('Practice: full programs', 'Practice: poore programs'),
  prog({ en: '**Word frequency** (OPPE style). Read one line of text (lowercase words separated by spaces). Print each distinct word and its count as "word count", sorted by count (highest first) and then alphabetically.', hi: '**Word frequency** (OPPE style). Text ki ek line padho (spaces se alag lowercase words). Har alag word aur uski ginti "word count" ke roop mein, ginti (sabse zyada pehle) phir alphabetical kram mein print karo.',
    sol: c`from collections import Counter
count = Counter(input().split())
for word, c in sorted(count.items(), key=lambda kv: (-kv[1], kv[0])):
    print(word, c)`, inputs: ['the cat and the hat and the bat'], gen: '" ".join(R.choice(["a", "b", "c", "dd"]) for _ in range(R.randint(1, 10)))' }),
  prog({ en: '**A letter in common.** Read t, then t pairs of lines s1 and s2. For each pair print "YES" if they share at least one common substring (i.e. a common letter), else "NO".', hi: '**Koi ek letter common.** t padho, phir lines s1 aur s2 ke t jode. Har jodi ke liye "YES" print karo agar koi common substring (yaani common letter) ho, warna "NO".',
    sol: c`t = int(input())
for _ in range(t):
    a, b = input().strip(), input().strip()
    print("YES" if set(a) & set(b) else "NO")`, inputs: ['2\nchai\nmithai\ndum\nlassi'], gen: '(lambda t: f"{t}\\n" + "\\n".join(rand_str(R, R.randint(1, 5), "abcxyz") for _ in range(2 * t)))(R.randint(1, 4))' }),
  prog({ en: '**Registration system** (contest style). Read n, then n requested usernames. For each, print "OK" if the name is new; otherwise print the name followed by the smallest number i ≥ 1 such that name + i is not taken yet (and register that).', hi: '**Registration system** (contest style). n padho, phir n maange gaye usernames. Har ek ke liye "OK" print karo agar naam naya ho; warna naam ke baad sabse chhota number i ≥ 1 jisse name + i abhi liya na gaya ho (aur use register karo).',
    sol: c`n = int(input())
taken = {}
for _ in range(n):
    name = input().strip()
    if name not in taken:
        taken[name] = 0
        print("OK")
    else:
        i = taken[name] + 1
        while name + str(i) in taken:
            i += 1
        taken[name] = i
        taken[name + str(i)] = 0
        print(name + str(i))`, inputs: ['5\nmeera\narjun\nmeera\nmeera\ntara', '4\nom\nom1\nom\nom'], gen: '(lambda names: f"{len(names)}\\n" + "\\n".join(names))([R.choice(["ab", "ab1", "cd", "ab2"]) for _ in range(R.randint(1, 8))])' }),
  prog({ en: '**Students by city** (OPPE style). Read n, then n lines "name city". Print each city in alphabetical order followed by a colon and its students\' names in alphabetical order, separated by commas, e.g. "Delhi: Amit,Riya".', hi: '**Students by city** (OPPE style). n padho, phir n lines "name city". Har city alphabetical kram mein, uske baad colon aur uske students ke naam alphabetical kram mein, commas se alag, jaise "Delhi: Amit,Riya".',
    sol: c`from collections import defaultdict
n = int(input())
by_city = defaultdict(list)
for _ in range(n):
    name, city = input().split()
    by_city[city].append(name)
for city in sorted(by_city):
    print(f"{city}: " + ",".join(sorted(by_city[city])))`, inputs: ['5\nRiya Delhi\nAmit Delhi\nSara Pune\nDev Chennai\nNeha Pune'], gen: '(lambda rows: f"{len(rows)}\\n" + "\\n".join(rows))([f"{nm} {R.choice([\'Delhi\', \'Pune\', \'Chennai\'])}" for nm in R.sample(["Riya", "Amit", "Sara", "Dev", "Neha", "Om"], R.randint(1, 6))])' }),
  prog({ en: '**First non-repeating character** (interview classic). Read a string. Print the first character that appears exactly once, or "-1" if every character repeats.', hi: '**Pehla na dohraaya character** (interview classic). Ek string padho. Pehla character jo bilkul ek baar aaye print karo, ya "-1" agar har character dohraaye.',
    sol: c`from collections import Counter
s = input().strip()
count = Counter(s)
print(next((ch for ch in s if count[ch] == 1), "-1"))`, inputs: ['swiss', 'aabb'], gen: 'rand_str(R, R.randint(1, 8), "abcd")' }),
);
