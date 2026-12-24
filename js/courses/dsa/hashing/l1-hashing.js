// DSA › Hashing › 1. Hash maps and sets in practice. Replaces the old short lesson with the same id.
import { c, p, h, tip, warn, ex, show, quiz, mcq, out, fn, cls, lesson } from '../kit.js';

export default lesson('hashing', 'Hash maps and sets: counting, grouping and lookups', 'Hash maps aur sets: ginti, grouping aur lookups',
  p(`A **hash table** stores keys so that "is this key here?" and "what is its value?" take **O(1) on average**, no matter how many keys there are. Python gives you two: \`set\` (keys only) and \`dict\` (key → value), plus helpers \`collections.Counter\` and \`collections.defaultdict\`.

Most hashing solutions use one of five patterns:
1. **Seen set**: "have I met this before?" (duplicates, cycles, first repeat).
2. **Frequency map**: count things with a Counter, then compare or rank the counts (anagrams, majority, top k).
3. **Complement lookup**: while scanning, ask whether the partner you need (target − x, or x's negative) was already seen (two sum, pairs with difference k).
4. **Index map**: value → position, for O(1) jumps (replace values, last occurrence, "nearest duplicate").
5. **Canonical key grouping**: map each item to a key that is equal exactly for items that belong together, e.g. \`"".join(sorted(word))\` for anagrams, or a tuple of 26 letter counts.

Keys must be **hashable** (immutable): numbers, strings and tuples work; lists, sets and dicts don't (convert a list to a tuple first). Hash tables trade memory for speed, and they forget order of insertion only in theory: Python dicts keep insertion order.

Where you meet them: database indexes and caches (Redis is a giant hash table), compilers' symbol tables, de-duplicating records, counting words for NLP, feature hashing in machine learning.`,
    `**Hash table** keys aise rakhti hai ki "kya ye key yahan hai?" aur "iski value kya hai?" **ausatan O(1)** lein, kitni bhi keys hon. Python do deta hai: \`set\` (sirf keys) aur \`dict\` (key → value), saath mein helpers \`collections.Counter\` aur \`collections.defaultdict\`.

Zyaadatar hashing solutions in paanch patterns mein se ek use karte hain:
1. **Seen set**: "kya maine ise pehle dekha hai?" (duplicates, cycles, pehla dohrav).
2. **Frequency map**: Counter se gino, phir counts compare ya rank karo (anagrams, majority, top k).
3. **Complement lookup**: scan karte waqt poochho ki jo partner chahiye (target − x, ya x ka negative) wo pehle dikh chuka hai ya nahi (two sum, k farak wale jode).
4. **Index map**: value → position, O(1) chhalaang ke liye (values badalna, aakhri ghatna, "sabse paas ka duplicate").
5. **Canonical key grouping**: har item ko aisi key do jo saath ke items ke liye hi barabar ho, jaise anagrams ke liye \`"".join(sorted(word))\`, ya 26 letter counts ka tuple.

Keys **hashable** (immutable) honi chahiye: numbers, strings aur tuples chalte hain; lists, sets aur dicts nahi (list ko pehle tuple banao). Hash tables speed ke liye memory dete hain; Python dicts insertion order bhi rakhti hain.

Kahan milti hain: database indexes aur caches (Redis ek bada hash table hai), compilers ki symbol tables, records se duplicates hataana, NLP ke liye words ginna, machine learning mein feature hashing.`),

  h('Grouping with a canonical key', 'Canonical key se grouping'),
  ex('Group anagrams', 'Anagrams group karo', c`from collections import defaultdict

def group_anagrams(words):
    groups = defaultdict(list)
    for w in words:
        key = "".join(sorted(w))      # "eat", "tea", "ate" all become "aet"
        groups[key].append(w)
    return list(groups.values())

print(group_anagrams(["eat", "tea", "tan", "ate", "nat", "bat"]))`,
    `- Two words are anagrams exactly when their sorted letters are equal, so the sorted string is a perfect grouping key.
- \`defaultdict(list)\` creates an empty list the first time a key appears, so we can append without checking.
- Cost: O(n · k log k) for n words of length k. A tuple of 26 counts as the key gives O(n · k).`,
    `- Do words tabhi anagram hain jab unke sorted letters barabar hon, isliye sorted string ek perfect grouping key hai.
- \`defaultdict(list)\` key pehli baar dikhne par khaali list bana deta hai, isliye bina check kiye append kar sakte hain.
- Keemat: lambai k ke n words ke liye O(n · k log k). 26 counts ka tuple key banane se O(n · k).`),
  ex('A two-way mapping (isomorphic strings)', 'Do-tarafa mapping (isomorphic strings)', c`def isomorphic(s, t):
    if len(s) != len(t):
        return False
    fwd, back = {}, {}
    for a, b in zip(s, t):
        if fwd.setdefault(a, b) != b or back.setdefault(b, a) != a:
            return False              # a already maps elsewhere, or b is taken
    return True

print(isomorphic("egg", "add"), isomorphic("foo", "bar"), isomorphic("badc", "baba"))`,
    `- Each letter of s must always map to the same letter of t (forward map) **and** no two letters of s may map to the same letter of t (backward map).
- \`setdefault(key, value)\` stores the value if the key is new and returns whatever is stored, so one line both records and checks.
- "badc" → "baba" fails on the backward check: both 'b' and 'd' would map to 'b'.`,
    `- s ka har letter hamesha t ke same letter par map hona chahiye (forward map) **aur** s ke koi do letters t ke same letter par map nahi ho sakte (backward map).
- \`setdefault(key, value)\` key nayi ho to value rakhta hai aur jo rakha hai wo return karta hai, isliye ek line record aur check dono karti hai.
- "badc" → "baba" backward check par fail: 'b' aur 'd' dono 'b' par map hote.`),
  tip(`Counter supports arithmetic: \`Counter(a) - Counter(b)\` keeps only positive counts (what a has in excess), \`&\` gives the minimum counts (common letters), \`|\` the maximum. \`c.most_common(k)\` returns the k most frequent items.`,
    `Counter arithmetic support karta hai: \`Counter(a) - Counter(b)\` sirf positive counts rakhta hai (a mein jo zyada hai), \`&\` minimum counts deta hai (common letters), \`|\` maximum. \`c.most_common(k)\` k sabse zyada aane wale items deta hai.`),
  warn(`"O(1)" is the **average**. With a terrible hash function (or an attacker choosing keys that collide) operations can degrade to O(n). Python randomises string hashes per run for this reason, so never rely on the order of a set.`,
    `"O(1)" **ausat** hai. Bahut kharab hash function (ya takraane wali keys chunne wala hamlavar) ke saath operations O(n) tak gir sakte hain. Isiliye Python har run mein string hashes random karta hai, to set ke kram par kabhi bharosa mat karo.`),

  quiz(
    mcq('Which can be a dict key?', 'Dict key kaun ban sakta hai?', ['(1, 2)', '[1, 2]', '{1, 2}', '{"a": 1}'], 0, 'Tuples are immutable and hashable.', 'Tuples immutable aur hashable hain.'),
    mcq('Average time of `x in some_set`?', '`x in some_set` ka ausat time?', ['O(1)', 'O(n)', 'O(log n)', 'O(n²)'], 0, 'Hashing jumps to the bucket.', 'Hashing seedha bucket par jaata hai.'),
    mcq('A good grouping key for anagrams is…', 'Anagrams ke liye acchi grouping key…', [['The sorted letters', 'Sorted letters'], ['The first letter', 'Pehla letter'], ['The length', 'Lambai']], 0, 'Equal exactly for anagrams.', 'Sirf anagrams ke liye barabar.'),
    out('from collections import Counter\nprint(Counter("banana").most_common(2))', "[('a', 3), ('n', 2)]", 'Highest counts first.', 'Sabse zyada counts pehle.'),
    out('from collections import Counter\nprint(Counter("aab") - Counter("abc"), dict(Counter("aab") & Counter("abb")))', "Counter({'a': 1}) {'a': 1, 'b': 1}", 'Subtraction keeps positives; & keeps minimums.', 'Ghatana positives rakhta hai; & minimums.'),
    out('d = {}\nfor w in ["x", "y", "x"]:\n    d[w] = d.get(w, 0) + 1\nprint(d)', "{'x': 2, 'y': 1}", 'Counting with get.', 'get se ginti.'),
  ),

  h('Practice: maps and sets', 'Practice: maps aur sets'),
  fn({ en: 'Group the words that are anagrams of each other. Return the groups with each group sorted and the list of groups sorted (so the answer is unique).', hi: 'Ek doosre ke anagram words ko group karo. Har group sorted aur groups ki list sorted return karo (taaki jawab unique ho).', sig: 'group_anagrams(words)', one: true,
    sol: c`from collections import defaultdict

def group_anagrams(words):
    groups = defaultdict(list)
    for w in words:
        groups["".join(sorted(w))].append(w)
    return sorted(sorted(g) for g in groups.values())`, ref: c`def group_anagrams(words):
    out = []
    used = [False] * len(words)
    for i, w in enumerate(words):
        if not used[i]:
            g = [x for j, x in enumerate(words) if sorted(x) == sorted(w) and not used[j]]
            for j, x in enumerate(words):
                if sorted(x) == sorted(w):
                    used[j] = True
            out.append(sorted(g))
    return sorted(out)`, gen: '[rand_str(R, R.randint(0, 3), "abt") for _ in range(R.randint(1, 8))]', ex: ['group_anagrams([\'t\', \'\', \'taa\', \'\']) == [[\'\', \'\'], [\'t\'], [\'taa\']]', 'group_anagrams([\'b\', \'ta\']) == [[\'b\'], [\'ta\']]'] }),
  fn({ en: 'Return `True` if s and t are isomorphic: the letters of s can be replaced one-to-one to get t (keep a forward and a backward map).', hi: 'Agar s aur t isomorphic hain to `True`: s ke letters ek-se-ek badal kar t mile (forward aur backward map rakho).', sig: 'is_isomorphic(s, t)',
    sol: c`def is_isomorphic(s, t):
    if len(s) != len(t):
        return False
    fwd, back = {}, {}
    for a, b in zip(s, t):
        if fwd.setdefault(a, b) != b or back.setdefault(b, a) != a:
            return False
    return True`, ref: c`def is_isomorphic(s, t):
    return len(s) == len(t) and [s.index(ch) for ch in s] == [t.index(ch) for ch in t]`, gen: '(lambda n: (rand_str(R, n, "abc"), rand_str(R, n, "xyz")))(R.randint(0, 6))', ex: ['is_isomorphic(\'bbcbba\', \'xyxxyz\') is False', 'is_isomorphic(\'babcba\', \'xzxyxz\') is True'] }),
  fn({ en: 'Return `True` if the words of `s` follow `pattern`: a one-to-one match between pattern letters and words.', hi: 'Agar `s` ke words `pattern` ko follow karte hain to `True`: pattern letters aur words ke beech ek-se-ek mel.', sig: 'word_pattern(pattern, s)',
    sol: c`def word_pattern(pattern, s):
    words = s.split()
    if len(words) != len(pattern):
        return False
    fwd, back = {}, {}
    for ch, w in zip(pattern, words):
        if fwd.setdefault(ch, w) != w or back.setdefault(w, ch) != ch:
            return False
    return True`, ref: c`def word_pattern(pattern, s):
    w = s.split()
    return len(w) == len(pattern) and len(set(pattern)) == len(set(w)) == len(set(zip(pattern, w)))`, gen: '(lambda n: (rand_str(R, n, "ab"), " ".join(R.choice(["dog", "cat", "fish"]) for _ in range(n + R.choice([0, 0, 0, 1])))))(R.randint(1, 5))', ex: ['word_pattern(\'ababa\', \'cat dog fish fish fish fish\') is False', 'word_pattern(\'abb\', \'dog fish fish\') is True'] }),
  fn({ en: 'Return `True` if every value in `arr` occurs a different number of times.', hi: 'Agar `arr` ki har value alag-alag baar aati hai to `True`.', sig: 'unique_occurrences(arr)', one: true,
    sol: c`from collections import Counter

def unique_occurrences(arr):
    counts = Counter(arr).values()
    return len(counts) == len(set(counts))`, gen: 'rand_list(R, lo=1, hi=4)', ex: ['unique_occurrences([4, 4, 3, 3, 2, 4, 3, 3, 3, 1]) is False', 'unique_occurrences([3, 2, 1, 3, 3, 3, 1]) is True'] }),
  fn({ en: 'Two strings are "close" if you can turn one into the other by swapping any two characters\' positions and by swapping all occurrences of two existing letters. True when they use the same set of letters and the same multiset of counts.', hi: 'Do strings "close" hain agar ek ko doosre mein kisi bhi do characters ki positions badalkar aur do maujood letters ki saari ghatnaayein adla-badli karke badal sako. Tab True jab dono same letters ka set aur counts ka same multiset use karein.', sig: 'close_strings(word1, word2)',
    sol: c`from collections import Counter

def close_strings(word1, word2):
    c1, c2 = Counter(word1), Counter(word2)
    return set(c1) == set(c2) and sorted(c1.values()) == sorted(c2.values())`, gen: '(rand_str(R, R.randint(1, 6), "abc"), rand_str(R, R.randint(1, 6), "abc"))', ex: ['close_strings(\'cbbcbb\', \'caccca\') is False', 'close_strings(\'acbbcb\', \'bccbac\') is True'] }),
  fn({ en: 'Return `True` if the lowercase sentence contains every letter a–z at least once.', hi: 'Agar lowercase sentence mein a–z ka har letter kam se kam ek baar ho to `True`.', sig: 'check_pangram(sentence)', one: true,
    sol: c`def check_pangram(sentence):
    return len(set(sentence)) == 26`, ref: c`import string

def check_pangram(sentence):
    return all(ch in sentence for ch in string.ascii_lowercase)`, gen: 'R.choice(["thequickbrownfoxjumpsoverthelazydog", rand_str(R, R.randint(1, 40), "abcdefghijklmnopqrstuvwxy")])', ex: ['check_pangram(\'vduesqkyxgpcrvuphnfklguphlciccpvbhkxdpr\') is False', 'check_pangram(\'thequickbrownfoxjumpsoverthelazydog\') is True'] }),
  fn({ en: 'Return how many times you can form the word "balloon" from the letters of `text` (each letter used once).', hi: '`text` ke letters (har letter ek baar) se "balloon" word kitni baar bana sakte ho.', sig: 'max_balloons(text)', one: true,
    sol: c`from collections import Counter

def max_balloons(text):
    have = Counter(text)
    need = Counter("balloon")
    return min(have[ch] // k for ch, k in need.items())`, gen: 'rand_str(R, R.randint(0, 25), "balonx")', ex: ['max_balloons(\'baobnobllaaabbnoxalababxa\') == 1', 'max_balloons(\'obbooobblboobnbxoxnnbao\') == 0'] }),
  fn({ en: 'A lucky integer\'s frequency equals its value. Return the largest lucky integer, or −1.', hi: 'Lucky integer ki frequency uski value ke barabar hoti hai. Sabse bada lucky integer, ya −1.', sig: 'find_lucky(arr)', one: true,
    sol: c`from collections import Counter

def find_lucky(arr):
    return max((v for v, c in Counter(arr).items() if v == c), default=-1)`, gen: 'rand_list(R, lo=1, hi=4)', ex: ['find_lucky([2, 4, 1, 2, 1, 1, 4, 1, 3, 1]) == 2', 'find_lucky([3, 4, 4, 1, 1, 1, 3, 4]) == -1'] }),
  fn({ en: 'Count pairs i < j with |nums[i] − nums[j]| = k, in O(n) with a running Counter (k ≥ 1).', hi: 'i < j wale jode gino jahan |nums[i] − nums[j]| = k, running Counter ke saath O(n) mein (k ≥ 1).', sig: 'count_k_difference(nums, k)',
    sol: c`from collections import Counter

def count_k_difference(nums, k):
    seen = Counter()
    total = 0
    for x in nums:
        total += seen[x - k] + seen[x + k]   # partners already seen
        seen[x] += 1
    return total`, ref: c`def count_k_difference(nums, k):
    return sum(1 for i in range(len(nums)) for j in range(i + 1, len(nums)) if abs(nums[i] - nums[j]) == k)`, gen: '(rand_list(R, lo=1, hi=6), R.randint(1, 3))', big: '([R.randint(1, 100) for _ in range(200000)], 3)', limit: 2, ex: ['count_k_difference([2, 2, 1, 5, 4, 1, 6, 4, 1, 2], 1) == 12', 'count_k_difference([5, 2, 1, 1, 1, 1, 6], 1) == 5'] }),
  fn({ en: 'Return the largest positive k such that −k is also in `nums`, or −1.', hi: 'Sabse bada positive k jiska −k bhi `nums` mein ho, ya −1.', sig: 'find_max_k(nums)', one: true,
    sol: c`def find_max_k(nums):
    s = set(nums)
    return max((x for x in s if x > 0 and -x in s), default=-1)`, gen: 'rand_list(R, lo=-6, hi=6)', ex: ['find_max_k([5, -4, 3, -4, -3, -4, -5, -2, -2, -6]) == 5', 'find_max_k([-6, -5, -3, -4, -4, -2]) == -1'] }),
  fn({ en: 'Return the total number of elements whose value has the maximum frequency (sum of the frequencies of all values tied for most frequent).', hi: 'Un elements ki kul ginti jinki value ki frequency maximum hai (sabse zyada frequency par barabar saari values ki frequencies ka jod).', sig: 'max_frequency_elements(nums)', one: true,
    sol: c`from collections import Counter

def max_frequency_elements(nums):
    counts = Counter(nums).values()
    top = max(counts)
    return sum(c for c in counts if c == top)`, gen: 'rand_list(R, R.randint(1, 12), lo=1, hi=4)', ex: ['max_frequency_elements([1, 1, 1, 3, 3, 4, 2, 3, 4, 2, 2, 4]) == 12', 'max_frequency_elements([4, 2, 2, 1, 3, 4, 4, 1]) == 3'] }),
  fn({ en: 'Split `s` into the minimum number of substrings so that no letter repeats within a substring. Greedy: start a new part when the current letter was already seen in this part.', hi: '`s` ko kam se kam substrings mein todo taaki kisi substring mein koi letter na dohraaye. Greedy: jab current letter is part mein pehle dikh chuka ho to naya part shuru karo.', sig: 'partition_string(s)', one: true,
    sol: c`def partition_string(s):
    parts, seen = 1, set()
    for ch in s:
        if ch in seen:
            parts += 1
            seen.clear()
        seen.add(ch)
    return parts`, gen: 'rand_str(R, R.randint(1, 14), "abcd")', ex: ['partition_string(\'dbdbadcdabbcda\') == 5', 'partition_string(\'cadcdbbddaddad\') == 7'] }),
  fn({ en: 'Return `True` if every character of `s` occurs the same number of times.', hi: 'Agar `s` ka har character same baar aata hai to `True`.', sig: 'are_occurrences_equal(s)', one: true,
    sol: c`from collections import Counter

def are_occurrences_equal(s):
    return len(set(Counter(s).values())) == 1`, gen: 'R.choice([rand_str(R, R.randint(1, 8), "abc"), "".join(R.sample("abc" * 2, 6))])', ex: ['are_occurrences_equal(\'cbaaaccc\') is False', 'are_occurrences_equal(\'bcaabc\') is True'] }),
  fn({ en: 'Each inner list has distinct integers. Return, sorted, the integers that appear in **every** list.', hi: 'Har andar ki list mein alag integers hain. **Har** list mein aane wale integers sorted return karo.', sig: 'intersection_all(nums)', one: true,
    sol: c`def intersection_all(nums):
    common = set(nums[0])
    for arr in nums[1:]:
        common &= set(arr)
    return sorted(common)`, gen: '[R.sample(range(1, 8), R.randint(1, 6)) for _ in range(R.randint(1, 4))]', ex: ['intersection_all([[3, 5], [1, 7, 5, 3, 6, 4], [6, 2, 1, 3]]) == [3]', 'intersection_all([[6, 3, 2, 5]]) == [2, 3, 5, 6]'] }),
  fn({ en: 'Return `s` with characters sorted by decreasing frequency; characters with equal frequency appear in alphabetical order, each block contiguous.', hi: '`s` ke characters ghatti frequency ke kram mein; barabar frequency wale alphabetical kram mein, har block lagaatar.', sig: 'frequency_sort(s)', one: true,
    sol: c`from collections import Counter

def frequency_sort(s):
    counts = Counter(s)
    return "".join(ch * k for ch, k in sorted(counts.items(), key=lambda kv: (-kv[1], kv[0])))`, gen: 'rand_str(R, R.randint(0, 12), "abcAB1")', ex: ['frequency_sort(\'A1acBbA1BbBb\') == \'BBBbbb11AAac\'', 'frequency_sort(\'1AacBcBBabc\') == \'BBBcccaa1Ab\''] }),
  fn({ en: 'Each entry is "count domain" (like "9001 forum.school.in"); a visit to a domain also visits all its parent domains. Return the totals as sorted strings "count domain".', hi: 'Har entry "count domain" hai (jaise "9001 forum.school.in"); domain par visit uske saare parent domains par bhi visit hai. Totals sorted strings "count domain" ke roop mein.', sig: 'subdomain_visits(cpdomains)', one: true,
    sol: c`from collections import Counter

def subdomain_visits(cpdomains):
    total = Counter()
    for entry in cpdomains:
        count, domain = entry.split()
        parts = domain.split(".")
        for i in range(len(parts)):
            total[".".join(parts[i:])] += int(count)
    return sorted(f"{v} {d}" for d, v in total.items())`, gen: '[f"{R.randint(1, 50)} " + R.choice(["a.b.com", "b.com", "x.b.com", "mail.org", "a.mail.org"]) for _ in range(R.randint(1, 4))]', ex: ['subdomain_visits([\'6 x.b.com\']) == [\'6 b.com\', \'6 com\', \'6 x.b.com\']', 'subdomain_visits([\'7 b.com\']) == [\'7 b.com\', \'7 com\']'] }),
  fn({ en: 'Count tuples (i, j, k, l) with a[i] + b[j] + c[k] + d[l] == 0. Count all a + b sums in a Counter, then look up −(c + d): O(n²).', hi: 'Tuples (i, j, k, l) gino jahan a[i] + b[j] + c[k] + d[l] == 0. Saare a + b jod Counter mein gino, phir −(c + d) dhoondho: O(n²).', sig: 'four_sum_count(a, b, c, d)',
    sol: c`from collections import Counter

def four_sum_count(a, b, c, d):
    ab = Counter(x + y for x in a for y in b)
    return sum(ab[-(x + y)] for x in c for y in d)`, ref: c`from itertools import product

def four_sum_count(a, b, c, d):
    return sum(1 for w, x, y, z in product(a, b, c, d) if w + x + y + z == 0)`, gen: '(lambda n: tuple([R.randint(-3, 3) for _ in range(n)] for _ in range(4)))(R.randint(1, 5))', ex: ['four_sum_count([-3, 2, 3], [2, -1, 0], [-1, 3, 1], [3, 0, 1]) == 5', 'four_sum_count([-3], [-1], [-2], [-2]) == 0'] }),
  fn({ en: '`nums` is strictly increasing. Count triplets i < j < k with nums[j] − nums[i] == diff and nums[k] − nums[j] == diff, using a set.', hi: '`nums` strictly badhta hai. Triplets i < j < k gino jahan nums[j] − nums[i] == diff aur nums[k] − nums[j] == diff, set ke saath.', sig: 'arithmetic_triplets(nums, diff)',
    sol: c`def arithmetic_triplets(nums, diff):
    s = set(nums)
    return sum(1 for x in nums if x + diff in s and x + 2 * diff in s)`, gen: '(sorted(R.sample(range(0, 25), R.randint(3, 10))), R.randint(1, 5))', ex: ['arithmetic_triplets([3, 10, 12, 13, 14, 17, 18, 19, 21, 24], 3) == 1', 'arithmetic_triplets([4, 6, 17, 20, 21, 23], 5) == 0'] }),
  fn({ en: 'Return the value that most often appears right after an occurrence of `key` (the answer is unique in the tests; ties broken by the smaller value).', hi: 'Wo value jo `key` ki ghatna ke theek baad sabse zyada baar aati hai (tests mein jawab unique; barabari mein chhoti value).', sig: 'most_frequent_after_key(nums, key)',
    sol: c`from collections import Counter

def most_frequent_after_key(nums, key):
    after = Counter(nums[i + 1] for i in range(len(nums) - 1) if nums[i] == key)
    return min(after, key=lambda v: (-after[v], v))`, gen: '(lambda a: (a + [a[0]], a[0]))([R.randint(1, 4) for _ in range(R.randint(2, 10))])', ex: ['most_frequent_after_key([3, 3, 3, 2, 3, 3, 3, 4, 1, 3, 3], 3) == 3', 'most_frequent_after_key([2, 2, 4, 4, 1, 4, 2], 2) == 2'] }),
  fn({ en: 'In one step you may replace any character of t. Return the minimum steps to make t an anagram of s (same length).', hi: 'Ek kadam mein t ka koi bhi character badal sakte ho. t ko s ka anagram banane ke kam se kam kadam (same lambai).', sig: 'min_steps_anagram(s, t)',
    sol: c`from collections import Counter

def min_steps_anagram(s, t):
    return sum((Counter(s) - Counter(t)).values())`, gen: '(lambda n: (rand_str(R, n, "abc"), rand_str(R, n, "abc")))(R.randint(1, 8))', ex: ['min_steps_anagram(\'babbccac\', \'baaabaab\') == 3', 'min_steps_anagram(\'cabaabbb\', \'cbbaacab\') == 1'] }),
  fn({ en: 'You may reverse any subarray of arr any number of times. Return `True` if arr can become target (true exactly when they have the same multiset of values).', hi: 'arr ka koi bhi subarray kitni bhi baar ulta kar sakte ho. Agar arr target ban sake to `True` (tabhi jab dono ke values ka multiset same ho).', sig: 'can_be_equal(target, arr)',
    sol: c`from collections import Counter

def can_be_equal(target, arr):
    return Counter(target) == Counter(arr)`, gen: '(lambda a: (a, R.sample(a, len(a)) if R.random() < 0.6 else rand_list(R, len(a), lo=1, hi=4)))(rand_list(R, R.randint(1, 7), lo=1, hi=4))', ex: ['can_be_equal([4, 1, 1, 3, 4, 2, 2], [2, 2, 1, 3, 4, 1, 4]) is True', 'can_be_equal([2, 2, 3], [4, 1, 2]) is False'] }),
  fn({ en: 'For a digit string `num`, return `True` if for every index i, the digit i occurs exactly int(num[i]) times in num.', hi: 'Digit string `num` ke liye `True` agar har index i par, digit i num mein bilkul int(num[i]) baar aata ho.', sig: 'digit_count(num)', one: true,
    sol: c`from collections import Counter

def digit_count(num):
    c = Counter(num)
    return all(c[str(i)] == int(d) for i, d in enumerate(num))`, gen: 'R.choice(["1210", "030", "2020", "21200", rand_str(R, R.randint(1, 5), "0123")])', ex: ['digit_count(\'32213\') is False', 'digit_count(\'21200\') is True'] }),
  fn({ en: 'Return every character that appears in all words, including duplicates (as many times as in every word), in alphabetical order.', hi: 'Har wo character jo saare words mein aaye, duplicates samet (jitni baar har word mein), alphabetical kram mein.', sig: 'common_chars(words)', one: true,
    sol: c`from collections import Counter

def common_chars(words):
    common = Counter(words[0])
    for w in words[1:]:
        common &= Counter(w)          # keep the minimum count of each letter
    return sorted(common.elements())`, gen: '[rand_str(R, R.randint(1, 6), "abcl") for _ in range(R.randint(1, 4))]', ex: ['common_chars([\'callac\', \'alabbb\', \'cla\', \'bablc\']) == [\'a\', \'l\']', 'common_chars([\'lla\', \'cl\', \'a\', \'ba\']) == []'] }),
  fn({ en: 'Every letter in `s` appears exactly twice. `distance[c]` gives the required number of letters between the two copies of letter c. Return `True` if all present letters satisfy it.', hi: '`s` mein har letter bilkul do baar aata hai. `distance[c]` letter c ki do copies ke beech zaroori letters ki ginti hai. Agar saare maujood letters ise maanein to `True`.', sig: 'check_distances(s, distance)',
    sol: c`def check_distances(s, distance):
    first = {}
    for i, ch in enumerate(s):
        if ch in first:
            if i - first[ch] - 1 != distance[ord(ch) - 97]:
                return False
        else:
            first[ch] = i
    return True`, gen: '(lambda letters: (lambda s: (s, [(s.rindex(chr(97 + k)) - s.index(chr(97 + k)) - 1 if chr(97 + k) in s else R.randint(0, 5)) + (R.choice([0, 0, 0, 1]) if chr(97 + k) in s else 0) for k in range(26)]))("".join(R.sample(letters * 2, len(letters) * 2))))(R.sample("abcde", R.randint(1, 4)))', ex: ['check_distances(\'dd\', [2, 4, 4, 0, 3, 5, 5, 0, 3, 2, 3, 0, 3, 4, 2, 4, 2, 1, 5, 0, 4, 5, 4, 5, 3, 2]) is True', 'check_distances(\'ee\', [1, 4, 5, 3, 1, 4, 1, 5, 3, 5, 0, 4, 2, 5, 2, 2, 1, 0, 2, 3, 0, 5, 5, 4, 0, 5]) is False'] }),
  fn({ en: 'Each row of the wall is a list of brick widths (rows have equal total width). Draw a vertical line from top to bottom crossing the fewest bricks (not along the outer edges). Return that number: rows − the most common inner edge position.', hi: 'Deewaar ki har row brick widths ki list hai (rows ki kul chaudai barabar). Upar se neeche ek khadi line aisi kheencho jo sabse kam bricks kaate (bahari kinaaron par nahi). Wo ginti: rows − sabse aam andar ki edge position.', sig: 'least_bricks(wall)', one: true,
    sol: c`from collections import Counter

def least_bricks(wall):
    edges = Counter()
    for row in wall:
        pos = 0
        for w in row[:-1]:          # skip the outer right edge
            pos += w
            edges[pos] += 1
    return len(wall) - max(edges.values(), default=0)`, ref: c`def least_bricks(wall):
    total = sum(wall[0])
    best = len(wall)
    for x in range(1, total):
        crossed = 0
        for row in wall:
            pos, hit = 0, True
            for w in row:
                pos += w
                if pos == x:
                    hit = False
                    break
                if pos > x:
                    break
            crossed += hit
        best = min(best, crossed)
    return best`, gen: '(lambda W: [(lambda f: f(f, W))(lambda f, left: [left] if left <= 2 or R.random() < 0.3 else (lambda w: [w] + f(f, left - w))(R.randint(1, left - 1))) for _ in range(R.randint(1, 5))])(R.randint(2, 8))', ex: ['least_bricks([[4, 1, 2], [1, 2, 4], [2, 4, 1], [2, 4, 1]]) == 2', 'least_bricks([[2], [2], [2], [2], [2]]) == 5'] }),
  fn({ en: 'Return the maximum nums[i] + nums[j] (i ≠ j) over pairs whose digit sums are equal, or −1. Keep the best value seen for each digit sum.', hi: 'Barabar digit sums wale jodon (i ≠ j) par maximum nums[i] + nums[j], ya −1. Har digit sum ke liye ab tak ki sabse acchi value rakho.', sig: 'maximum_sum_equal_digits(nums)', one: true,
    sol: c`def maximum_sum_equal_digits(nums):
    best_for = {}
    answer = -1
    for x in nums:
        key = sum(map(int, str(x)))
        if key in best_for:
            answer = max(answer, best_for[key] + x)
            best_for[key] = max(best_for[key], x)
        else:
            best_for[key] = x
    return answer`, ref: c`def maximum_sum_equal_digits(nums):
    ds = lambda x: sum(map(int, str(x)))
    return max([nums[i] + nums[j] for i in range(len(nums)) for j in range(i + 1, len(nums)) if ds(nums[i]) == ds(nums[j])], default=-1)`, gen: 'rand_list(R, R.randint(1, 10), lo=1, hi=60)', ex: ['maximum_sum_equal_digits([57, 26, 42, 42, 52, 9, 52, 54, 34, 27]) == 104', 'maximum_sum_equal_digits([57, 25, 17, 56, 44, 20]) == 61'] }),
  fn({ en: 'Each path entry is "dir f1.txt(content1) f2.txt(content2) …". Return the groups of full file paths (dir/name) that have identical content and at least 2 files. Sort each group and the list of groups.', hi: 'Har path entry "dir f1.txt(content1) f2.txt(content2) …" hai. Same content wali aur kam se kam 2 files wale groups ke poore file paths (dir/name) return karo. Har group aur groups ki list sort karo.', sig: 'find_duplicate_files(paths)', one: true,
    sol: c`from collections import defaultdict

def find_duplicate_files(paths):
    by_content = defaultdict(list)
    for entry in paths:
        directory, *files = entry.split()
        for f in files:
            name, content = f[:-1].split("(")
            by_content[content].append(f"{directory}/{name}")
    return sorted(sorted(g) for g in by_content.values() if len(g) > 1)`, gen: '[f"root/{d} " + " ".join(f"{n}.txt({R.choice(chr(97 + R.randint(0, 2)) * 2)})" for n in R.sample("pqrs", R.randint(1, 3))) for d in R.sample("abc", R.randint(1, 3))]', ex: ['find_duplicate_files([\'root/b r.txt(a) q.txt(a)\']) == [[\'root/b/q.txt\', \'root/b/r.txt\']]', 'find_duplicate_files([\'root/c q.txt(a) p.txt(c)\']) == []'] }),

  h('Practice: designing with hash maps', 'Practice: hash maps se design'),
  cls({ name: 'Logger', en: '`should_print(timestamp, message)` returns True if the message was not printed in the last 10 seconds (i.e. its last printed time t satisfies timestamp ≥ t + 10, or it was never printed), and then records it as printed now. Timestamps arrive in non-decreasing order.', hi: '`should_print(timestamp, message)` True return kare agar message pichhle 10 second mein print nahi hua (yaani uska aakhri print samay t ho to timestamp ≥ t + 10, ya kabhi print nahi hua), aur tab use abhi print hua record kare. Timestamps non-decreasing kram mein aate hain.',
    starter: c`class Logger:
    def __init__(self):
        pass

    def should_print(self, timestamp, message):
        pass
`,
    sol: c`class Logger:
    def __init__(self):
        self.next_ok = {}           # message -> earliest time it may print again

    def should_print(self, timestamp, message):
        if timestamp >= self.next_ok.get(message, 0):
            self.next_ok[message] = timestamp + 10
            return True
        return False`,
    ops: '[[(), (\'should_print\', 6, \'b\'), (\'should_print\', 13, \'c\'), (\'should_print\', 14, \'b\'), (\'should_print\', 18, \'c\'), (\'should_print\', 22, \'c\'), (\'should_print\', 37, \'b\')]]', gen: '(lambda ts: [()] + [("should_print", t, R.choice(["a", "b", "c"])) for t in ts])(sorted(R.randint(0, 40) for _ in range(R.randint(1, 12))))', n: 30 }),
  cls({ name: 'UndergroundSystem', en: '`check_in(id, station, t)`, `check_out(id, station, t)` record trips; `get_average_time(start, end)` returns the average travel time of all completed trips from start to end, **rounded to 5 decimals**. Use one dict for open trips and one for (start, end) → [total, count].', hi: '`check_in(id, station, t)`, `check_out(id, station, t)` trips record karein; `get_average_time(start, end)` start se end tak saare poore hue trips ka average time **5 decimals tak round** karke de. Khule trips ke liye ek dict aur (start, end) → [total, count] ke liye ek.',
    starter: c`class UndergroundSystem:
    def __init__(self):
        pass
`,
    sol: c`class UndergroundSystem:
    def __init__(self):
        self.open = {}              # id -> (station, time)
        self.stats = {}             # (start, end) -> [total_time, trips]

    def check_in(self, id, station, t):
        self.open[id] = (station, t)

    def check_out(self, id, station, t):
        start, t0 = self.open.pop(id)
        total = self.stats.setdefault((start, station), [0, 0])
        total[0] += t - t0
        total[1] += 1

    def get_average_time(self, start, end):
        total, trips = self.stats[(start, end)]
        return round(total / trips, 5)`,
    ops: '[[(), (\'check_in\', 0, \'B\', 0), (\'check_out\', 0, \'D\', 7), (\'get_average_time\', \'B\', \'D\'), (\'check_in\', 1, \'A\', 2), (\'check_out\', 1, \'D\', 4), (\'get_average_time\', \'A\', \'D\'), (\'check_in\', 2, \'A\', 4), (\'check_out\', 2, \'C\', 12), (\'get_average_time\', \'A\', \'C\'), (\'check_in\', 3, \'A\', 6), (\'check_out\', 3, \'D\', 14), (\'get_average_time\', \'A\', \'D\')]]',
    gen: '(lambda trips: [()] + [op for (pid, a, b, t0, d) in trips for op in (("check_in", pid, a, t0), ("check_out", pid, b, t0 + d), ("get_average_time", a, b))])([(k, R.choice("AB"), R.choice("CD"), 2 * k, R.randint(1, 9)) for k in range(R.randint(1, 6))])', n: 25 }),
);
