// DSA › Strings › 2. Character frequency techniques. Original lesson written for CodeSeekho.
import { c, p, h, tip, warn, ex, show, quiz, mcq, out, fn, lesson } from '../kit.js';

export default lesson('string-frequency', 'Character frequencies: the 26-counter toolbox', 'Character frequencies: 26-counter toolbox',
  p(`Many string problems ignore the **order** of characters and care only about **how many** of each there are. Then a string becomes a vector of 26 counts (for lowercase letters), and questions become arithmetic on those vectors:

- **Anagram?** The two count vectors are equal.
- **Can s be built from t?** Every count of s is ≤ the matching count of t.
- **Steps to make anagrams?** Half the sum of absolute differences (or the sum of positive differences).
- **Can it be rearranged into a palindrome?** At most one letter has an odd count.
- **Longest palindrome from these letters?** Use every pair, plus one odd letter in the middle.

A list \`[0] * 26\` indexed by \`ord(ch) − 97\` is faster and lighter than a dict, and it is a valid dictionary key once converted to a tuple. Counter is perfect when the alphabet is large or unknown.

Frequency vectors are also how spam filters and search engines first represent documents ("bag of words"), how plagiarism checkers compare texts, and the starting point for TF-IDF in classic NLP.`,
    `Bahut string problems characters ke **kram** ko ignore karke sirf parwah karte hain ki har ek **kitna** hai. Tab string 26 counts (lowercase letters ke liye) ka vector ban jaati hai, aur sawaal un vectors par arithmetic:

- **Anagram?** Dono count vectors barabar.
- **Kya s, t se ban sakti hai?** s ki har ginti t ki milti ginti se ≤.
- **Anagrams banane ke kadam?** Absolute farakon ke jod ka aadha (ya positive farakon ka jod).
- **Kya palindrome mein saj sakti hai?** Zyada se zyada ek letter ki ginti odd.
- **In letters se sabse lamba palindrome?** Har jodi use karo, plus beech mein ek odd letter.

\`ord(ch) − 97\` se indexed list \`[0] * 26\` dict se tez aur halki hai, aur tuple banane par valid dictionary key hai. Jab alphabet bada ya anjaana ho tab Counter perfect hai.

Frequency vectors se hi spam filters aur search engines documents ko pehle darshaate hain ("bag of words"), plagiarism checkers texts compare karte hain, aur classic NLP mein TF-IDF shuru hota hai.`),

  h('Counting with an array of 26', '26 ki array se ginna'),
  ex('Anagram check without sorting', 'Bina sorting anagram check', c`def is_anagram(s, t):
    if len(s) != len(t):
        return False
    count = [0] * 26
    for a, b in zip(s, t):
        count[ord(a) - 97] += 1      # s adds
        count[ord(b) - 97] -= 1      # t removes
    return all(c == 0 for c in count)

print(is_anagram("listen", "silent"), is_anagram("rat", "car"))`,
    `- One pass adds s's letters and subtracts t's letters; they are anagrams exactly when everything cancels to zero.
- O(n) time and O(1) extra space (26 integers), versus O(n log n) for comparing sorted strings.`,
    `- Ek pass s ke letters jodta aur t ke letters ghatata hai; anagram tabhi jab sab zero par cancel ho.
- O(n) time aur O(1) extra space (26 integers), sorted strings compare karne ke O(n log n) ke muqable.`),
  ex('Longest palindrome you can build', 'Sabse lamba palindrome jo bana sakte ho', c`from collections import Counter

def longest_palindrome(s):
    length, has_odd = 0, False
    for c in Counter(s).values():
        length += c // 2 * 2          # every pair can go on both sides
        if c % 2:
            has_odd = True
    return length + (1 if has_odd else 0)   # one odd letter fits in the middle

print(longest_palindrome("abccccdd"), longest_palindrome("a"))`,
    `- A palindrome is symmetric, so letters are used in pairs; only the centre may hold a single letter.
- "abccccdd": c gives 4, d gives 2, and one of a/b sits in the middle: 7 ("dccaccd").`,
    `- Palindrome symmetric hota hai, isliye letters jodon mein lagte hain; sirf beech mein akela letter aa sakta hai.
- "abccccdd": c se 4, d se 2, aur a/b mein se ek beech mein: 7 ("dccaccd").`),
  tip(`\`tuple(count)\` of a 26-list is a perfect anagram key; \`(Counter(a) - Counter(b))\` tells you exactly which letters a has in excess.`,
    `26-list ka \`tuple(count)\` perfect anagram key hai; \`(Counter(a) - Counter(b))\` batata hai a mein kaunse letters zyada hain.`),
  warn(`\`ord(ch) − 97\` assumes lowercase a–z. If the input may contain capitals, digits or Unicode, use a Counter or normalise first.`,
    `\`ord(ch) − 97\` lowercase a–z maanta hai. Agar input mein capitals, digits ya Unicode ho sakte hain, Counter use karo ya pehle normalise karo.`),

  quiz(
    mcq('A string can be rearranged into a palindrome when…', 'String palindrome mein kab saj sakti hai?', [['at most one character has an odd count', 'zyada se zyada ek character ki ginti odd ho'], ['all counts are even', 'saari ginti even ho'], ['its length is odd', 'lambai odd ho']], 0, 'One odd letter can sit in the middle.', 'Ek odd letter beech mein baith sakta hai.'),
    mcq('Extra memory of a 26-counter anagram check?', '26-counter anagram check ki extra memory?', ['O(1)', 'O(n)', 'O(log n)', 'O(26n)'], 0, 'Fixed size, independent of n.', 'Fixed size, n par nirbhar nahi.'),
    out('from collections import Counter\nprint(sum((Counter("aab") - Counter("abb")).values()))', 1, 'aab has one extra a.', 'aab mein ek a zyada.'),
    out('cnt = [0] * 26\nfor ch in "hello":\n    cnt[ord(ch) - 97] += 1\nprint(cnt[ord("l") - 97], max(cnt))', '2 2', 'Two l\'s.', 'Do l.'),
  ),

  h('Practice: frequencies', 'Practice: frequencies'),
  fn({ en: 'Return `True` if t is an anagram of s, using a 26-element count list (no `sorted`, no `Counter`).', hi: 'Agar t, s ka anagram hai to `True`, 26-element count list se (`sorted` nahi, `Counter` nahi).', sig: 'is_anagram(s, t)', forbid: ['sorted', 'sort', 'Counter'],
    sol: c`def is_anagram(s, t):
    if len(s) != len(t):
        return False
    count = [0] * 26
    for a, b in zip(s, t):
        count[ord(a) - 97] += 1
        count[ord(b) - 97] -= 1
    return not any(count)`, ref: c`def is_anagram(s, t):
    return sorted(s) == sorted(t)`, gen: '(lambda w: (w, "".join(R.sample(w, len(w))) if R.random() < 0.5 else rand_str(R, len(w) + R.choice([0, 1]), "abc")))(rand_str(R, R.randint(0, 8), "abc"))', ex: ['is_anagram("anagram", "nagaram") is True', 'is_anagram("rat", "car") is False'] }),
  fn({ en: 'Return the length of the longest palindrome that can be built from the letters of `s` (case-sensitive).', hi: '`s` ke letters (case-sensitive) se ban sakne wale sabse lambe palindrome ki lambai.', sig: 'longest_palindrome_len(s)', one: true,
    sol: c`from collections import Counter

def longest_palindrome_len(s):
    length, odd = 0, False
    for c in Counter(s).values():
        length += c // 2 * 2
        odd = odd or c % 2 == 1
    return length + odd`, gen: 'rand_str(R, R.randint(1, 14), "aAbc")', ex: ['longest_palindrome_len(\'AbAbaAbcAbbcAb\') == 13', 'longest_palindrome_len(\'acaAbcAaaabaaa\') == 14'] }),
  fn({ en: 'Return `True` if you can use **all** characters of `s` to build exactly k non-empty palindromes: need k ≤ len(s) and (number of odd-count letters) ≤ k.', hi: 'Agar `s` ke **saare** characters use karke bilkul k non-empty palindromes bana sako to `True`: k ≤ len(s) aur (odd-count letters ki ginti) ≤ k chahiye.', sig: 'can_construct_k(s, k)',
    sol: c`from collections import Counter

def can_construct_k(s, k):
    odd = sum(c % 2 for c in Counter(s).values())
    return odd <= k <= len(s)`, gen: '(rand_str(R, R.randint(1, 10), "abc"), R.randint(1, 8))', ex: ['can_construct_k(\'acccabbaba\', 1) is False', 'can_construct_k(\'bcaccaaaaa\', 2) is True'] }),
  fn({ en: 'Repeatedly: take the smallest remaining letter, then the next larger one, and so on to the largest; then take the largest, the next smaller, … to the smallest (each step picks each distinct letter at most once). Continue until all letters are used. Return the result. Use 26 counters.', hi: 'Baar-baar: sabse chhota bacha letter lo, phir agla bada, aise hi sabse bade tak; phir sabse bada, agla chhota, … sabse chhote tak (har kadam har alag letter zyada se zyada ek baar). Saare letters khatam hone tak. Result return karo. 26 counters use karo.', sig: 'sort_string(s)', one: true,
    sol: c`def sort_string(s):
    count = [0] * 26
    for ch in s:
        count[ord(ch) - 97] += 1
    out = []
    while len(out) < len(s):
        for order in (range(26), range(25, -1, -1)):
            for i in order:
                if count[i]:
                    out.append(chr(i + 97))
                    count[i] -= 1
    return "".join(out)`, gen: 'rand_str(R, R.randint(1, 12), "abcz")', ex: ['sort_string(\'baaccazbabca\') == \'abczcbaabcaa\'', 'sort_string(\'aaazcabzacc\') == \'abczzcaacaa\''] }),
  fn({ en: 'Two strings are almost equivalent if, for every letter, the counts in the two strings differ by at most 3. Return `True` if they are.', hi: 'Do strings almost equivalent hain agar har letter ke liye dono strings ki ginti ka farak zyada se zyada 3 ho. Hon to `True`.', sig: 'almost_equivalent(word1, word2)',
    sol: c`from collections import Counter

def almost_equivalent(word1, word2):
    a, b = Counter(word1), Counter(word2)
    return all(abs(a[ch] - b[ch]) <= 3 for ch in set(word1) | set(word2))`, gen: '(lambda n: (rand_str(R, n, "aabc"), rand_str(R, n, "bccd")))(R.randint(1, 10))', ex: ['almost_equivalent(\'bacabacabb\', \'cccddcbbbc\') is False', 'almost_equivalent(\'acbbbacb\', \'bccdcdbc\') is True'] }),
  fn({ en: 'Return the length of the longest substring strictly between two equal characters, or −1. Remember the first index of each character.', hi: 'Do barabar characters ke beech (strictly) ki sabse lambi substring ki lambai, ya −1. Har character ka pehla index yaad rakho.', sig: 'max_length_between_equal(s)', one: true,
    sol: c`def max_length_between_equal(s):
    first = {}
    best = -1
    for i, ch in enumerate(s):
        if ch in first:
            best = max(best, i - first[ch] - 1)
        else:
            first[ch] = i
    return best`, gen: 'rand_str(R, R.randint(1, 10), "abcd")', ex: ['max_length_between_equal(\'bbdbacaaaa\') == 4', 'max_length_between_equal(\'ccdabdcddd\') == 6'] }),
  fn({ en: 'Return the first letter whose **second** occurrence comes earliest (some letter repeats).', hi: 'Wo pehla letter jiski **doosri** ghatna sabse pehle aaye (koi letter dohraata hai).', sig: 'repeated_character(s)', one: true,
    sol: c`def repeated_character(s):
    seen = set()
    for ch in s:
        if ch in seen:
            return ch
        seen.add(ch)`, gen: '(lambda w: w + R.choice(w))(rand_str(R, R.randint(1, 8), "abcde"))', ex: ['repeated_character(\'aebcbcede\') == \'b\'', 'repeated_character(\'ecdebdbcd\') == \'e\''] }),
  fn({ en: 'Return the minimum number of characters to delete so that no two letters have the same (non-zero) frequency. Sort counts descending and lower each below the previous one.', hi: 'Kam se kam kitne characters hatao taaki koi do letters ki (non-zero) frequency same na ho. Counts ghatte kram mein sort karo aur har ek ko pichhle se neeche laao.', sig: 'min_deletions_unique_freq(s)', one: true,
    sol: c`from collections import Counter

def min_deletions_unique_freq(s):
    deletions = 0
    allowed = float("inf")
    for c in sorted(Counter(s).values(), reverse=True):
        keep = min(c, allowed)
        deletions += c - keep
        allowed = max(keep - 1, 0)
    return deletions`, ref: c`from collections import Counter

def min_deletions_unique_freq(s):
    used, deletions = set(), 0
    for c in Counter(s).values():
        while c > 0 and c in used:
            c -= 1
            deletions += 1
        used.add(c)
    return deletions`, gen: 'rand_str(R, R.randint(1, 14), "aabbcd")', ex: ['min_deletions_unique_freq(\'aaaaabcdabadaa\') == 2', 'min_deletions_unique_freq(\'dababccadbadba\') == 0'] }),
  fn({ en: 'In one step you may **append** any character to s or to t. Return the minimum steps to make them anagrams: the sum of |count_s − count_t| over all letters.', hi: 'Ek kadam mein s ya t mein koi bhi character **jod** sakte ho. Unhe anagram banane ke kam se kam kadam: saare letters par |count_s − count_t| ka jod.', sig: 'min_steps_append(s, t)',
    sol: c`def min_steps_append(s, t):
    count = [0] * 26
    for ch in s:
        count[ord(ch) - 97] += 1
    for ch in t:
        count[ord(ch) - 97] -= 1
    return sum(abs(c) for c in count)`, gen: '(rand_str(R, R.randint(1, 10), "abcde"), rand_str(R, R.randint(1, 10), "abcxy"))', ex: ['min_steps_append(\'acceaddde\', \'acxaaacbba\') == 11', 'min_steps_append(\'deebeeceae\', \'cacyxaax\') == 14'] }),
  fn({ en: 'The beauty of a string is (highest letter count) − (lowest non-zero letter count). Return the sum of beauties of all substrings. Extend each start to the right with a 26-counter: O(26·n²).', hi: 'String ki beauty (sabse zyada letter ginti) − (sabse kam non-zero letter ginti) hai. Saari substrings ki beauties ka jod. Har start ko 26-counter ke saath right ki taraf badhao: O(26·n²).', sig: 'beauty_sum(s)', one: true,
    sol: c`def beauty_sum(s):
    total = 0
    for i in range(len(s)):
        count = [0] * 26
        for j in range(i, len(s)):
            count[ord(s[j]) - 97] += 1
            nonzero = [c for c in count if c]
            total += max(nonzero) - min(nonzero)
    return total`, ref: c`from collections import Counter

def beauty_sum(s):
    total = 0
    for i in range(len(s)):
        for j in range(i + 1, len(s) + 1):
            v = Counter(s[i:j]).values()
            total += max(v) - min(v)
    return total`, gen: 'rand_str(R, R.randint(1, 10), "abc")', ex: ['beauty_sum(\'acaaaabaaa\') == 107', 'beauty_sum(\'cabcabbbbb\') == 63'] }),
  fn({ en: '`order` lists distinct letters in a custom order. Permute `s` so that letters in `order` appear in that order; letters not in `order` go at the end in alphabetical order (so the answer is unique).', hi: '`order` alag letters ko custom kram mein deta hai. `s` ko aise sajao ki `order` ke letters usi kram mein aayein; `order` mein na hone wale letters aakhir mein alphabetical kram mein (taaki jawab unique ho).', sig: 'custom_sort_string(order, s)',
    sol: c`from collections import Counter

def custom_sort_string(order, s):
    count = Counter(s)
    out = []
    for ch in order:
        out.append(ch * count.pop(ch, 0))
    for ch in sorted(count):
        out.append(ch * count[ch])
    return "".join(out)`, ref: c`def custom_sort_string(order, s):
    rank = {ch: i for i, ch in enumerate(order)}
    return "".join(sorted(s, key=lambda ch: (rank.get(ch, len(order)), ch)))`, gen: '("".join(R.sample("abcdef", R.randint(1, 4))), rand_str(R, R.randint(0, 10), "abcdefg"))', ex: ['custom_sort_string(\'fbda\', \'gbbbbeggad\') == \'bbbbdaeggg\'', 'custom_sort_string(\'da\', \'gfabdfdg\') == \'ddabffgg\''] }),
  fn({ en: 'Each vote string ranks all teams (letters). Sort teams by how many first-place votes they got, then second-place votes, and so on; ties broken alphabetically. Return the ranking as a string.', hi: 'Har vote string saari teams (letters) ko rank karti hai. Teams ko pehle sthaan ke votes, phir doosre sthaan ke votes, aise hi, se sort karo; barabari alphabetical se. Ranking string mein return karo.', sig: 'rank_teams(votes)', one: true,
    sol: c`def rank_teams(votes):
    teams = votes[0]
    k = len(teams)
    rank = {t: [0] * k for t in teams}
    for v in votes:
        for pos, t in enumerate(v):
            rank[t][pos] -= 1            # negative so that more votes sort first
    return "".join(sorted(teams, key=lambda t: (rank[t], t)))`, gen: '(lambda teams: [ "".join(R.sample(teams, len(teams))) for _ in range(R.randint(1, 5))])(R.sample("ABCD", R.randint(1, 4)))', ex: ['rank_teams([\'CBAD\', \'CBDA\', \'CBAD\', \'BCAD\', \'CBAD\']) == \'CBAD\'', 'rank_teams([\'CBD\', \'DBC\', \'CBD\']) == \'CDB\''] }),
  fn({ en: 'Pick indices i in word1 and j in word2 and swap word1[i] with word2[j] exactly once. Return `True` if afterwards both words have the same number of distinct characters. Try every pair of letters (26 × 26) on the count arrays.', hi: 'word1 mein i aur word2 mein j chuno aur word1[i] ko word2[j] se bilkul ek baar swap karo. Agar baad mein dono words mein distinct characters ki ginti barabar ho to `True`. Count arrays par letters ki har jodi (26 × 26) aazmaao.', sig: 'is_it_possible(word1, word2)',
    sol: c`from collections import Counter

def is_it_possible(word1, word2):
    a, b = Counter(word1), Counter(word2)
    for x in list(a):
        for y in list(b):
            a2, b2 = a.copy(), b.copy()
            a2[x] -= 1; a2[y] += 1
            b2[y] -= 1; b2[x] += 1
            if sum(v > 0 for v in a2.values()) == sum(v > 0 for v in b2.values()):
                return True
    return False`, ref: c`def is_it_possible(word1, word2):
    for i in range(len(word1)):
        for j in range(len(word2)):
            a = word1[:i] + word2[j] + word1[i + 1:]
            b = word2[:j] + word1[i] + word2[j + 1:]
            if len(set(a)) == len(set(b)):
                return True
    return False`, gen: '(rand_str(R, R.randint(1, 6), "abcd"), rand_str(R, R.randint(1, 6), "cdef"))', ex: ['is_it_possible(\'bdddda\', \'ccddee\') is True', 'is_it_possible(\'cadbac\', \'effff\') is False'] }),
  fn({ en: 'Return the length of the longest substring in which **every** character appears at least k times. Divide and conquer: any character with total count < k can\'t be in the answer, so split the string around it.', hi: 'Us sabse lambi substring ki lambai jisme **har** character kam se kam k baar aaye. Divide and conquer: jis character ki kul ginti < k ho wo jawab mein nahi ho sakta, isliye string ko uske aas-paas todo.', sig: 'longest_substring_k(s, k)',
    sol: c`from collections import Counter

def longest_substring_k(s, k):
    if len(s) < k:
        return 0
    count = Counter(s)
    for ch, c in count.items():
        if c < k:
            return max(longest_substring_k(part, k) for part in s.split(ch))
    return len(s)`, ref: c`from collections import Counter

def longest_substring_k(s, k):
    n = len(s)
    return max([j - i for i in range(n) for j in range(i + 1, n + 1) if min(Counter(s[i:j]).values()) >= k], default=0)`, gen: '(rand_str(R, R.randint(1, 12), "aab"), R.randint(1, 3))', ex: ['longest_substring_k(\'aabbbbabaaba\', 2) == 12', 'longest_substring_k(\'abbabaabbba\', 1) == 11'] }),
  fn({ en: 'A word a is universal if every word b in `words2` is a sub-multiset of a\'s letters. Return the universal words of `words1` in their original order. Merge words2 into one "max count per letter" requirement.', hi: 'Word a universal hai agar `words2` ka har word b, a ke letters ka sub-multiset ho. `words1` ke universal words asli kram mein return karo. words2 ko ek "har letter ki max ginti" zaroorat mein milao.', sig: 'word_subsets(words1, words2)',
    sol: c`from collections import Counter

def word_subsets(words1, words2):
    need = Counter()
    for b in words2:
        need |= Counter(b)          # max count of each letter
    return [a for a in words1 if not need - Counter(a)]`, ref: c`from collections import Counter

def word_subsets(words1, words2):
    return [a for a in words1 if all(not Counter(b) - Counter(a) for b in words2)]`, gen: '([rand_str(R, R.randint(1, 6), "eloa") for _ in range(R.randint(1, 5))], [rand_str(R, R.randint(1, 2), "elo") for _ in range(R.randint(1, 3))])', ex: ['word_subsets([\'aaeo\', \'a\', \'oaoolo\'], [\'l\', \'oo\']) == [\'oaoolo\']', 'word_subsets([\'al\', \'eeleee\'], [\'eo\']) == []'] }),
  fn({ en: 'Return the maximum number of occurrences of any substring with at most `max_letters` distinct letters and size between min_size and max_size. (It is enough to check substrings of exactly min_size.)', hi: 'Zyada se zyada `max_letters` alag letters aur size min_size se max_size ke beech wali kisi bhi substring ki maximum ghatnaayein. (Bilkul min_size ki substrings check karna kaafi hai.)', sig: 'max_freq_substring(s, max_letters, min_size, max_size)',
    sol: c`from collections import Counter

def max_freq_substring(s, max_letters, min_size, max_size):
    seen = Counter(s[i:i + min_size] for i in range(len(s) - min_size + 1))
    return max([c for sub, c in seen.items() if len(set(sub)) <= max_letters], default=0)`, ref: c`from collections import Counter

def max_freq_substring(s, max_letters, min_size, max_size):
    seen = Counter(s[i:i + L] for L in range(min_size, max_size + 1) for i in range(len(s) - L + 1))
    return max([c for sub, c in seen.items() if len(set(sub)) <= max_letters], default=0)`, gen: '(lambda lo: (rand_str(R, R.randint(1, 12), "ab"), R.randint(1, 2), lo, lo + R.randint(0, 2)))(R.randint(1, 3))', ex: ['max_freq_substring(\'abaaaabbabaa\', 1, 2, 3) == 4', 'max_freq_substring(\'bbaabbababaa\', 1, 3, 3) == 0'] }),
  fn({ en: 'Count the ways to split s into non-empty left + right parts with the same number of distinct letters. Precompute distinct counts of prefixes and suffixes.', hi: 's ko non-empty left + right hisson mein aise todne ke tareeke gino jinme distinct letters barabar hon. Prefixes aur suffixes ke distinct counts pehle se nikaalo.', sig: 'num_good_splits(s)', one: true,
    sol: c`def num_good_splits(s):
    n = len(s)
    left, seen = [0] * n, set()
    for i, ch in enumerate(s):
        seen.add(ch)
        left[i] = len(seen)
    right, seen = [0] * (n + 1), set()
    for i in range(n - 1, -1, -1):
        seen.add(s[i])
        right[i] = len(seen)
    return sum(1 for i in range(n - 1) if left[i] == right[i + 1])`, ref: c`def num_good_splits(s):
    return sum(1 for i in range(1, len(s)) if len(set(s[:i])) == len(set(s[i:])))`, gen: 'rand_str(R, R.randint(1, 12), "abcd")', ex: ['num_good_splits(\'adbccabdcddb\') == 2', 'num_good_splits(\'ccadabaacdac\') == 0'] }),
  fn({ en: 'Some keyboard letters are broken. Return how many words of the sentence can be fully typed.', hi: 'Keyboard ke kuch letters toote hain. Sentence ke kitne words poore type ho sakte hain.', sig: 'can_be_typed_words(text, broken_letters)',
    sol: c`def can_be_typed_words(text, broken_letters):
    broken = set(broken_letters)
    return sum(1 for w in text.split() if not broken & set(w))`, gen: '(" ".join(rand_str(R, R.randint(1, 4), "abcde") for _ in range(R.randint(1, 5))), "".join(R.sample("abcde", R.randint(0, 2))))', ex: ['can_be_typed_words(\'abd accb ddb ace edae\', \'d\') == 2', 'can_be_typed_words(\'bec adca c ebcc bce\', \'\') == 5'] }),
  fn({ en: 'You must remove exactly one character. Return `True` if afterwards every remaining letter has the same frequency. (Try removing one of each letter.)', hi: 'Bilkul ek character hataana zaroori hai. Agar baad mein har bache letter ki frequency barabar ho to `True`. (Har letter ka ek hataakar aazmaao.)', sig: 'equal_frequency(word)', one: true,
    sol: c`from collections import Counter

def equal_frequency(word):
    count = Counter(word)
    for ch in list(count):
        count[ch] -= 1
        values = [v for v in count.values() if v]
        if len(set(values)) <= 1:
            return True
        count[ch] += 1
    return False`, ref: c`from collections import Counter

def equal_frequency(word):
    return any(len(set(Counter(word[:i] + word[i + 1:]).values())) <= 1 for i in range(len(word)))`, gen: 'rand_str(R, R.randint(2, 8), "abc")', ex: ['equal_frequency(\'bbbaabca\') is False', 'equal_frequency(\'babaacb\') is True'] }),
  fn({ en: 'Return the greatest letter (as uppercase) that appears in `s` both in lowercase and uppercase, or "" if none.', hi: 'Wo sabse bada letter (uppercase mein) jo `s` mein lowercase aur uppercase dono mein aaye, ya "" agar koi nahi.', sig: 'greatest_letter(s)', one: true,
    sol: c`def greatest_letter(s):
    have = set(s)
    for code in range(ord("Z"), ord("A") - 1, -1):
        up = chr(code)
        if up in have and up.lower() in have:
            return up
    return ""`, gen: 'rand_str(R, R.randint(1, 12), "aAbBcCz")', ex: ['greatest_letter(\'ABaCbCBcCBzA\') == \'C\'', 'greatest_letter(\'abzzzbaBbaBA\') == \'B\''] }),
  fn({ en: 'Return `True` if some substring of length 2 of `s` also appears in reversed(s).', hi: 'Agar `s` ki lambai 2 ki koi substring reversed(s) mein bhi aaye to `True`.', sig: 'is_substring_present(s)', one: true,
    sol: c`def is_substring_present(s):
    pairs = {s[i:i + 2] for i in range(len(s) - 1)}
    return any(p[::-1] in pairs for p in pairs)`, gen: 'rand_str(R, R.randint(1, 8), "abcd")', ex: ['is_substring_present(\'accccadd\') is True', 'is_substring_present(\'dbcdbcd\') is False'] }),
  fn({ en: 'The string mixes croaks "croak" from several frogs (each frog\'s letters in order). Return the minimum number of frogs, or −1 if the string is not a valid mix. Track how many croaks are at each stage c→r→o→a→k.', hi: 'String kai mendhakon ki "croak" milaakar hai (har mendhak ke letters kram mein). Kam se kam mendhak, ya −1 agar string sahi mix nahi. Har stage c→r→o→a→k par kitne croaks hain, rakho.', sig: 'min_number_of_frogs(croak)', one: true,
    sol: c`def min_number_of_frogs(croak):
    stage = {ch: i for i, ch in enumerate("croak")}
    at = [0] * 5               # croaks currently waiting after letter i
    active = best = 0
    for ch in croak:
        i = stage[ch]
        if i == 0:
            active += 1
            best = max(best, active)
        else:
            if at[i - 1] == 0:
                return -1
            at[i - 1] -= 1
        if i == 4:
            active -= 1
        else:
            at[i] += 1
    return best if active == 0 else -1`, ref: c`def min_number_of_frogs(croak):
    frogs = []          # each frog's current progress (0..4) or None if free
    word = "croak"
    best = 0
    for ch in croak:
        k = word.index(ch)
        if k == 0:
            free = [i for i, f in enumerate(frogs) if f is None]
            if free:
                frogs[free[0]] = 0
            else:
                frogs.append(0)
        else:
            cand = [i for i, f in enumerate(frogs) if f == k - 1]
            if not cand:
                return -1
            frogs[cand[0]] = k
        best = max(best, sum(1 for f in frogs if f is not None))
        frogs = [None if f == 4 else f for f in frogs]
    return best if all(f is None for f in frogs) else -1`, gen: '(lambda s: s if R.random() < 0.7 else (s[:-1] if R.random() < 0.5 else s[1:]))((lambda m: (lambda f: f(f, ["croak"] * m))(lambda f, ss: "" if not any(ss) else (lambda i: ss[i][0] + f(f, [x[1:] if j == i else x for j, x in enumerate(ss)]))(R.choice([j for j, x in enumerate(ss) if x]))))(R.randint(1, 3)))', ex: ['min_number_of_frogs(\'ccrocarkrooaakk\') == 3', 'min_number_of_frogs(\'roakccroraoakk\') == -1'] }),
);
