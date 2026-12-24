// DSA › Strings › 5. Palindromes: centres, Manacher and constructions. Original lesson written for CodeSeekho.
import { c, p, h, tip, warn, ex, show, quiz, mcq, out, fn, lesson } from '../kit.js';

export default lesson('palindromes', 'Palindromes: expand around centres, Manacher, constructions', 'Palindromes: centres se failaana, Manacher, constructions',
  p(`A **palindrome** reads the same forwards and backwards: "level", "abba", "12321". Palindrome questions are interview favourites because they combine several techniques.

**Expand around centres.** Every palindrome has a centre: a character (odd length) or a gap between two characters (even length). A string of length n has 2n − 1 centres. From each centre, expand outwards while the ends match. That finds every palindromic substring in O(n²) time and O(1) memory, simple and usually fast enough (n ≤ a few thousand).

**Manacher's algorithm** finds the longest palindrome around every centre in **O(n)** by reusing mirror information, like the Z-algorithm reuses its box: inside the rightmost palindrome found so far, the palindrome at i is at least as long as the one at its mirror position.

**Constructions** use counting and symmetry: decide the left half and mirror it. To build the largest palindrome from digits, place the biggest pairs outside-in and the biggest leftover digit in the middle. To find the "next" palindrome, mirror the left half and adjust the middle.

Palindromes matter beyond puzzles: in biology, palindromic DNA sequences mark where restriction enzymes cut, and the same centre-expansion ideas detect them.`,
    `**Palindrome** aage aur peeche se same padha jaata hai: "level", "abba", "12321". Palindrome sawaal interview mein pasandeeda hain kyunki ye kai techniques jodte hain.

**Centres se failaana.** Har palindrome ka ek centre hota hai: ek character (odd lambai) ya do characters ke beech ka gap (even lambai). Lambai n ki string mein 2n − 1 centres hote hain. Har centre se bahar ki taraf failaao jab tak sire mile. Isse har palindromic substring O(n²) time aur O(1) memory mein milti hai, saral aur aam taur par kaafi tez (n ≤ kuch hazaar).

**Manacher ka algorithm** mirror jaankari dobara use karke **O(n)** mein har centre ke aas-paas sabse lamba palindrome dhoondhta hai, jaise Z-algorithm apna box dobara use karta hai: ab tak mile sabse right palindrome ke andar, i ka palindrome kam se kam uski mirror position wale jitna lamba hota hai.

**Constructions** ginti aur symmetry use karte hain: left aadha tay karo aur use mirror karo. Digits se sabse bada palindrome banane ke liye sabse bade jode bahar se andar rakho aur sabse bada bacha digit beech mein. "Agla" palindrome dhoondhne ke liye left aadha mirror karo aur beech ko adjust karo.

Palindromes puzzles se aage bhi maayne rakhte hain: biology mein palindromic DNA sequences batate hain ki restriction enzymes kahan kaatte hain, aur yahi centre-expansion ideas unhe pakadte hain.`),

  h('Expand around every centre', 'Har centre se failaao'),
  ex('Longest palindromic substring', 'Sabse lambi palindromic substring', c`def longest_palindrome(s):
    best_l, best_r = 0, 0                     # s[best_l:best_r]
    for centre in range(2 * len(s) - 1):
        l = centre // 2
        r = l + centre % 2                    # odd centres: l == r, even: r = l + 1
        while l >= 0 and r < len(s) and s[l] == s[r]:
            l -= 1
            r += 1
        if r - l - 1 > best_r - best_l:       # the palindrome is s[l+1:r]
            best_l, best_r = l + 1, r
    return s[best_l:best_r]

print(longest_palindrome("babad"), longest_palindrome("cbbd"), longest_palindrome("forgeeksskeegfor"))`,
    `- Looping over 2n − 1 centres handles odd and even lengths in one loop: centre 2k is the character k, centre 2k + 1 is the gap after k.
- Expansion stops at the first mismatch, so the palindrome found is s[l + 1:r]. Total time O(n²), extra space O(1).`,
    `- 2n − 1 centres par loop ek hi loop mein odd aur even lambaiyan sambhaalta hai: centre 2k character k hai, centre 2k + 1, k ke baad ka gap.
- Failaav pehle mismatch par rukta hai, isliye mila palindrome s[l + 1:r] hai. Kul time O(n²), extra space O(1).`),
  ex("Manacher's algorithm in O(n)", "O(n) mein Manacher ka algorithm", c`def manacher(s):
    t = "#" + "#".join(s) + "#"               # "aba" -> "#a#b#a#": every palindrome is odd
    n = len(t)
    rad = [0] * n                              # palindrome radius around each centre of t
    centre = right = 0
    for i in range(n):
        if i < right:
            rad[i] = min(right - i, rad[2 * centre - i])   # copy from the mirror
        while i - rad[i] - 1 >= 0 and i + rad[i] + 1 < n and t[i - rad[i] - 1] == t[i + rad[i] + 1]:
            rad[i] += 1
        if i + rad[i] > right:
            centre, right = i, i + rad[i]
    k = max(range(n), key=lambda i: rad[i])
    start = (k - rad[k]) // 2
    return s[start:start + rad[k]]

print(manacher("babad"), manacher("cbbd"), manacher("abacdfgdcaba"))`,
    `- Inserting "#" between characters makes every palindrome odd-length in t, so one kind of centre is enough. rad[i] in t equals the palindrome's length in s.
- Inside the rightmost palindrome [centre − rad, right], position i mirrors to 2·centre − i, and its radius is at least the mirror's (capped at the boundary). We only expand beyond what is known, and \`right\` only moves forward, so the total is O(n).`,
    `- Characters ke beech "#" daalne se t mein har palindrome odd-length ho jaata hai, isliye ek hi tarah ka centre kaafi hai. t mein rad[i], s mein palindrome ki lambai ke barabar hai.
- Sabse right palindrome [centre − rad, right] ke andar position i ka mirror 2·centre − i hai, aur uska radius kam se kam mirror jitna (boundary tak) hai. Hum sirf jaane hue se aage failaate hain, aur \`right\` sirf aage chalta hai, isliye kul O(n).`),
  tip(`Checking s[i:j] == s[i:j][::-1] costs O(j − i). If you need many such checks, precompute a 2D table is_pal[i][j] once with DP (O(n²)) or use Manacher.`,
    `s[i:j] == s[i:j][::-1] check karna O(j − i) leta hai. Agar bahut saare checks chahiye, ek baar DP se 2D table is_pal[i][j] (O(n²)) banao ya Manacher use karo.`),
  warn(`Remember even-length palindromes like "abba": expanding only from characters misses them. The 2n − 1 centres loop or the "#" trick handles both.`,
    `"abba" jaise even-length palindromes yaad rakho: sirf characters se failaana unhe chhod deta hai. 2n − 1 centres wala loop ya "#" trick dono sambhaalta hai.`),

  quiz(
    mcq('How many centres does a string of length n have?', 'Lambai n ki string ke kitne centres?', ['2n − 1', 'n', 'n / 2', '2n'], 0, 'n characters and n − 1 gaps.', 'n characters aur n − 1 gaps.'),
    mcq("Manacher's algorithm runs in…", 'Manacher ka algorithm kitne mein chalta hai?', ['O(n)', 'O(n²)', 'O(n log n)', 'O(n³)'], 0, 'The right boundary only moves forward.', 'Right boundary sirf aage chalti hai.'),
    mcq('How many steps of removing a palindromic SUBSEQUENCE empty "abb"?', 'Palindromic SUBSEQUENCE hataane ke kitne kadam "abb" ko khaali karte hain?', ['2 steps', '1 step', '3 steps'], 0, 'Remove all a\'s, then all b\'s.', 'Pehle saare a, phir saare b.'),
    out('s = "racecar"\nprint(s == s[::-1], s[1:-1], s[1:-1] == s[1:-1][::-1])', 'True aceca True', 'Removing both ends of a palindrome leaves a palindrome.', 'Palindrome ke dono sire hataane par palindrome bachta hai.'),
    out('print("#" + "#".join("ab") + "#")', '#a#b#', 'The Manacher transform.', 'Manacher transform.'),
  ),

  h('Practice: finding palindromes', 'Practice: palindromes dhoondhna'),
  fn({ en: 'Return the longest palindromic substring of `s`. If several have the maximum length, return the one that starts first.', hi: '`s` ki sabse lambi palindromic substring. Agar kai ki lambai maximum ho, to sabse pehle shuru hone wali.', sig: 'longest_palindrome(s)', one: true,
    sol: c`def longest_palindrome(s):
    best_l = best_r = 0
    for centre in range(2 * len(s) - 1):
        l = centre // 2
        r = l + centre % 2
        while l >= 0 and r < len(s) and s[l] == s[r]:
            l -= 1
            r += 1
        if r - l - 1 > best_r - best_l or (r - l - 1 == best_r - best_l and l + 1 < best_l):
            best_l, best_r = l + 1, r
    return s[best_l:best_r]`, ref: c`def longest_palindrome(s):
    best = ""
    for i in range(len(s)):
        for j in range(i + 1, len(s) + 1):
            t = s[i:j]
            if t == t[::-1] and len(t) > len(best):
                best = t
    return best`, gen: 'rand_str(R, R.randint(1, 14), "ab")', ex: ['longest_palindrome(\'baababaaaababa\') == \'ababaaaababa\'', 'longest_palindrome(\'baaaabbbaabbbb\') == \'bbbaabbb\''] }),
  fn({ en: 'Count the palindromic substrings of `s` (each position range counts separately), expanding around all 2n − 1 centres.', hi: '`s` ki palindromic substrings gino (har position range alag ginti hai), saare 2n − 1 centres se failaate hue.', sig: 'count_substrings(s)', one: true,
    sol: c`def count_substrings(s):
    total = 0
    for centre in range(2 * len(s) - 1):
        l = centre // 2
        r = l + centre % 2
        while l >= 0 and r < len(s) and s[l] == s[r]:
            total += 1
            l -= 1
            r += 1
    return total`, ref: c`def count_substrings(s):
    return sum(1 for i in range(len(s)) for j in range(i + 1, len(s) + 1) if s[i:j] == s[i:j][::-1])`, gen: 'rand_str(R, R.randint(1, 14), "ab")', ex: ['count_substrings(\'bababaabbbbabb\') == 32', 'count_substrings(\'aaabbaaabbbbaa\') == 35'] }),
  fn({ en: "Manacher: return the length of the longest palindromic substring of `s` in O(n) (tested on 2·10⁵ characters, so the O(n²) method is too slow).", hi: 'Manacher: `s` ki sabse lambi palindromic substring ki lambai O(n) mein (2·10⁵ characters par test, isliye O(n²) tareeka bahut dheema).', sig: 'manacher_longest(s)', one: true,
    sol: c`def manacher_longest(s):
    t = "#" + "#".join(s) + "#"
    n = len(t)
    rad = [0] * n
    centre = right = 0
    for i in range(n):
        if i < right:
            rad[i] = min(right - i, rad[2 * centre - i])
        while i - rad[i] - 1 >= 0 and i + rad[i] + 1 < n and t[i - rad[i] - 1] == t[i + rad[i] + 1]:
            rad[i] += 1
        if i + rad[i] > right:
            centre, right = i, i + rad[i]
    return max(rad) if s else 0`, ref: c`def manacher_longest(s):
    best = 0
    for c in range(2 * len(s) - 1):
        l, r = c // 2, c // 2 + c % 2
        while l >= 0 and r < len(s) and s[l] == s[r]:
            l -= 1
            r += 1
        best = max(best, r - l - 1)
    return best`, gen: 'rand_str(R, R.randint(0, 16), "ab")', big: '"".join(R.choice("ab") for _ in range(100000)) + "a" * 100000', limit: 3, ex: ['manacher_longest("babad") == 3', 'manacher_longest("abacdfgdcaba") == 3', 'manacher_longest("aaaa") == 4'] }),
  fn({ en: 'Count the distinct palindromic **subsequences** of length 3 ("aba", "aaa", …). For each letter c, take its first and last positions; every distinct letter strictly between them gives one palindrome c?c.', hi: 'Lambai 3 ki alag palindromic **subsequences** gino ("aba", "aaa", …). Har letter c ke liye uski pehli aur aakhri position lo; unke beech ka har alag letter ek palindrome c?c deta hai.', sig: 'count_palindromic_subsequence(s)', one: true,
    sol: c`def count_palindromic_subsequence(s):
    total = 0
    for ch in set(s):
        first, last = s.find(ch), s.rfind(ch)
        if last - first >= 2:
            total += len(set(s[first + 1:last]))
    return total`, ref: c`from itertools import combinations

def count_palindromic_subsequence(s):
    return len({s[i] + s[j] + s[k] for i, j, k in combinations(range(len(s)), 3) if s[i] == s[k]})`, gen: 'rand_str(R, R.randint(1, 12), "abc")', ex: ['count_palindromic_subsequence(\'bbaccacbcbbc\') == 7', 'count_palindromic_subsequence(\'bcacbbcbbbcb\') == 6'] }),
  fn({ en: '`s` has only "a" and "b". Each step removes one palindromic **subsequence**. Return the minimum steps to empty it: 0 if empty, 1 if s is a palindrome, else 2.', hi: '`s` mein sirf "a" aur "b" hain. Har kadam ek palindromic **subsequence** hataata hai. Khaali karne ke kam se kam kadam: khaali ho to 0, s palindrome ho to 1, warna 2.', sig: 'remove_palindrome_sub(s)', one: true,
    sol: c`def remove_palindrome_sub(s):
    if not s:
        return 0
    return 1 if s == s[::-1] else 2`, gen: 'rand_str(R, R.randint(0, 8), "ab")', ex: ['remove_palindrome_sub(\'abababba\') == 2', 'remove_palindrome_sub(\'aabbbbaa\') == 1'] }),
  fn({ en: 'In one operation you may change any one character. Return `True` if `s` can become a palindrome using **at most two** operations. Equivalent: the number of mismatched mirror pairs (s[i] vs s[n − 1 − i]) is at most 2.', hi: 'Ek operation mein koi ek character badal sakte ho. Agar `s` **zyada se zyada do** operations se palindrome ban sake to `True`. Barabar baat: mismatch wale mirror jodon (s[i] vs s[n − 1 − i]) ki ginti zyada se zyada 2.', sig: 'make_palindrome_two_ops(s)', one: true,
    sol: c`def make_palindrome_two_ops(s):
    mismatches = sum(1 for i in range(len(s) // 2) if s[i] != s[-1 - i])
    return mismatches <= 2`, gen: 'rand_str(R, R.randint(1, 10), "ab")', ex: ['make_palindrome_two_ops(\'ababbabaab\') is False', 'make_palindrome_two_ops(\'aabbaaabab\') is True'] }),

  h('Practice: building palindromes', 'Practice: palindromes banana'),
  fn({ en: 'Return `True` if some permutation of `s` is a palindrome (at most one character has an odd count).', hi: 'Agar `s` ki koi permutation palindrome ho to `True` (zyada se zyada ek character ki ginti odd).', sig: 'can_permute_palindrome(s)', one: true,
    sol: c`from collections import Counter

def can_permute_palindrome(s):
    return sum(c % 2 for c in Counter(s).values()) <= 1`, ref: c`from itertools import permutations

def can_permute_palindrome(s):
    return any(p == p[::-1] for p in permutations(s)) if s else True`, gen: 'rand_str(R, R.randint(0, 7), "abc")', ex: ['can_permute_palindrome(\'cacacab\') is False', 'can_permute_palindrome(\'cbbacaa\') is True'] }),
  fn({ en: 'Return all **distinct** palindromic permutations of `s`, sorted ([] if none). Build the half string from the counts, generate its distinct permutations, and mirror each around the odd middle letter.', hi: '`s` ki saari **alag** palindromic permutations, sorted ([] agar koi nahi). Counts se aadhi string banao, uski alag permutations banao, aur har ek ko odd beech wale letter ke aas-paas mirror karo.', sig: 'generate_palindromes(s)', one: true,
    sol: c`from collections import Counter

def generate_palindromes(s):
    count = Counter(s)
    odd = [ch for ch, c in count.items() if c % 2]
    if len(odd) > 1:
        return []
    mid = odd[0] if odd else ""
    half = sorted("".join(ch * (c // 2) for ch, c in count.items()))
    out = []
    used = [False] * len(half)
    def build(cur):
        if len(cur) == len(half):
            left = "".join(cur)
            out.append(left + mid + left[::-1])
            return
        for i, ch in enumerate(half):
            if used[i] or (i and half[i] == half[i - 1] and not used[i - 1]):
                continue                    # skip duplicate choices
            used[i] = True
            cur.append(ch)
            build(cur)
            cur.pop()
            used[i] = False
    build([])
    return sorted(out)`, ref: c`from itertools import permutations

def generate_palindromes(s):
    return sorted({"".join(p) for p in permutations(s) if p == p[::-1]})`, gen: 'rand_str(R, R.randint(1, 7), "abc")', ex: ['generate_palindromes(\'cacccca\') == [\'accccca\', \'cacccac\', \'ccacacc\']', 'generate_palindromes(\'baccb\') == [\'bcacb\', \'cbabc\']'] }),
  fn({ en: 'Make `s` a palindrome with the minimum number of character replacements; among those, return the lexicographically smallest result (for each mismatched pair use the smaller letter).', hi: '`s` ko kam se kam character replacements se palindrome banao; unme lexicographically sabse chhota result return karo (har mismatch jodi mein chhota letter use karo).', sig: 'make_smallest_palindrome(s)', one: true,
    sol: c`def make_smallest_palindrome(s):
    a = list(s)
    i, j = 0, len(a) - 1
    while i < j:
        a[i] = a[j] = min(a[i], a[j])
        i += 1
        j -= 1
    return "".join(a)`, gen: 'rand_str(R, R.randint(1, 10), "abcz")', ex: ['make_smallest_palindrome(\'bbbacbzabc\') == \'bbaabbaabb\'', 'make_smallest_palindrome(\'azzazaaabc\') == \'abaaaaaaba\''] }),
  fn({ en: 'Replace exactly one character of the palindrome so that the result is **not** a palindrome and is lexicographically smallest. Return "" if impossible (length 1). Change the first non-"a" in the left half to "a"; otherwise change the last character to "b".', hi: 'Palindrome ka bilkul ek character aise badlo ki result palindrome **na** rahe aur lexicographically sabse chhota ho. Namumkin ho (lambai 1) to "". Left aadhe ka pehla non-"a" "a" banao; warna aakhri character "b".', sig: 'break_palindrome(palindrome)', one: true,
    sol: c`def break_palindrome(palindrome):
    n = len(palindrome)
    if n == 1:
        return ""
    for i in range(n // 2):
        if palindrome[i] != "a":
            return palindrome[:i] + "a" + palindrome[i + 1:]
    return palindrome[:-1] + "b"`, ref: c`import string

def break_palindrome(palindrome):
    best = None
    for i in range(len(palindrome)):
        for ch in string.ascii_lowercase:
            if ch != palindrome[i]:
                t = palindrome[:i] + ch + palindrome[i + 1:]
                if t != t[::-1] and (best is None or t < best):
                    best = t
    return best or ""`, gen: '(lambda h: h + R.choice(["", R.choice("abc")]) + h[::-1])(rand_str(R, R.randint(0, 4), "abc")) or "a"', ex: ['break_palindrome(\'caababaac\') == \'aaababaac\'', 'break_palindrome(\'acbcccbca\') == \'aabcccbca\''] }),
  fn({ en: 'Using some of the digits of the string `num` (each at most once), form the largest palindromic integer **without leading zeros** and return it as a string. Put the largest pairs outside, the largest leftover digit in the middle; if only zeros pairs remain on the outside, drop them.', hi: 'String `num` ke kuch digits (har ek zyada se zyada ek baar) se **bina aage zeros** wala sabse bada palindromic integer banao aur string mein return karo. Sabse bade jode bahar, sabse bada bacha digit beech mein; agar bahar sirf zeros ke jode bachein to unhe hata do.', sig: 'largest_palindromic(num)', one: true,
    sol: c`from collections import Counter

def largest_palindromic(num):
    count = Counter(num)
    half = "".join(d * (count[d] // 2) for d in "9876543210")
    half = half.lstrip("0")                       # no leading zeros
    middle = max((d for d in count if count[d] % 2), default="")
    result = half + middle + half[::-1]
    return result or "0"`, ref: c`from itertools import permutations
from collections import Counter

def largest_palindromic(num):
    best = 0
    digits = list(num)
    for k in range(1, len(digits) + 1):
        for p in set(permutations(digits, k)):
            t = "".join(p)
            if t == t[::-1] and (t[0] != "0" or t == "0"):
                best = max(best, int(t))
    return str(best)`, gen: 'rand_str(R, R.randint(1, 6), "00139")', ex: ['largest_palindromic(\'000033\') == \'300003\'', 'largest_palindromic(\'130130\') == \'310013\''] }),
  fn({ en: 'Each word has 2 letters. Pick some words and concatenate them in any order to form a palindrome; return the maximum length. Pair "ab" with "ba"; pairs of "aa" go on both sides; one leftover double word ("cc") can sit in the middle.', hi: 'Har word 2 letters ka hai. Kuch words chunkar kisi bhi kram mein jodo taaki palindrome bane; maximum lambai return karo. "ab" ko "ba" se jodo; "aa" ke jode dono taraf; ek bacha double word ("cc") beech mein baith sakta hai.', sig: 'longest_palindrome_words(words)', one: true,
    sol: c`from collections import Counter

def longest_palindrome_words(words):
    count = Counter(words)
    length, centre = 0, False
    for w, c in count.items():
        if w[0] == w[1]:
            length += c // 2 * 4
            if c % 2:
                centre = True
        elif w < w[::-1]:
            length += 4 * min(c, count[w[::-1]])
    return length + (2 if centre else 0)`, ref: c`from itertools import permutations

def longest_palindrome_words(words):
    best = 0
    for k in range(len(words) + 1):
        for p in permutations(words, k):
            t = "".join(p)
            if t == t[::-1]:
                best = max(best, len(t))
    return best`, gen: '[R.choice(["ab", "ba", "cc", "aa", "bc"]) for _ in range(R.randint(1, 5))]', ex: ['longest_palindrome_words([\'ab\', \'cc\', \'ba\', \'ba\', \'ab\']) == 10', 'longest_palindrome_words([\'ab\', \'cc\', \'bc\', \'bc\']) == 2'] }),
  fn({ en: 'a and b have equal length. Choose a split index; check whether a_prefix + b_suffix or b_prefix + a_suffix is a palindrome. Return `True` if some split works. Greedily match a\'s start with b\'s end, then the middle of either string must be a palindrome.', hi: 'a aur b ki lambai barabar hai. Ek split index chuno; check karo ki a_prefix + b_suffix ya b_prefix + a_suffix palindrome hai. Koi split chale to `True`. Greedy: a ki shuruaat ko b ke ant se milao, phir kisi bhi string ka beech palindrome hona chahiye.', sig: 'check_palindrome_formation(a, b)',
    sol: c`def check_palindrome_formation(a, b):
    def is_pal(s, i, j):
        while i < j and s[i] == s[j]:
            i += 1
            j -= 1
        return i >= j
    def check(x, y):
        i, j = 0, len(x) - 1
        while i < j and x[i] == y[j]:
            i += 1
            j -= 1
        return is_pal(x, i, j) or is_pal(y, i, j)
    return check(a, b) or check(b, a)`, ref: c`def check_palindrome_formation(a, b):
    n = len(a)
    for k in range(n + 1):
        for s in (a[:k] + b[k:], b[:k] + a[k:]):
            if s == s[::-1]:
                return True
    return False`, gen: '(lambda n: (rand_str(R, n, "ab"), rand_str(R, n, "ab")))(R.randint(1, 8))', ex: ['check_palindrome_formation(\'abaabaab\', \'aaaaabba\') is False', 'check_palindrome_formation(\'babbbaba\', \'ababaaab\') is True'] }),
  fn({ en: 'For each query q, return the q-th smallest positive palindrome with exactly `int_length` digits, or −1 if it doesn\'t exist. The palindrome is determined by its first half: half = 10^(h−1) + q − 1 with h = ceil(len/2).', hi: 'Har query q ke liye bilkul `int_length` digits wala q-va sabse chhota positive palindrome, ya −1 agar na ho. Palindrome apne pehle aadhe se tay hota hai: half = 10^(h−1) + q − 1 jahan h = ceil(len/2).', sig: 'kth_palindrome(queries, int_length)',
    sol: c`def kth_palindrome(queries, int_length):
    h = (int_length + 1) // 2
    start, end = 10 ** (h - 1), 10 ** h
    out = []
    for q in queries:
        half = start + q - 1
        if half >= end:
            out.append(-1)
            continue
        s = str(half)
        out.append(int(s + s[::-1][int_length % 2:]))
    return out`, ref: c`def kth_palindrome(queries, int_length):
    pals = [x for x in range(10 ** (int_length - 1), 10 ** int_length) if str(x) == str(x)[::-1]]
    return [pals[q - 1] if q <= len(pals) else -1 for q in queries]`, gen: '([R.randint(1, 120) for _ in range(R.randint(1, 5))], R.randint(1, 4))', ex: ['kth_palindrome([48, 116, 106, 117, 42], 2) == [-1, -1, -1, -1, -1]', 'kth_palindrome([80, 4, 63], 2) == [-1, 44, -1]'] }),
  fn({ en: 'Given a number string n, return the closest palindromic integer **different from n** (as a string); on ties return the smaller. Candidates: the mirrored left half, with the half ±1, plus 10^(L−1) − 1 and 10^L + 1.', hi: 'Number string n diya hai, n se **alag** sabse paas ka palindromic integer (string mein); barabari mein chhota. Candidates: mirror kiya left aadha, aadha ±1 ke saath, plus 10^(L−1) − 1 aur 10^L + 1.', sig: 'nearest_palindromic(n)', one: true,
    sol: c`def nearest_palindromic(n):
    L = len(n)
    num = int(n)
    candidates = {10 ** (L - 1) - 1, 10 ** L + 1}
    prefix = int(n[:(L + 1) // 2])
    for p in (prefix - 1, prefix, prefix + 1):
        s = str(p)
        mirrored = s + s[::-1][L % 2:]              # always a palindrome
        candidates.add(int(mirrored))
    candidates.discard(num)
    best = min(candidates, key=lambda x: (abs(x - num), x))
    return str(best)`, ref: c`def nearest_palindromic(n):
    x = int(n)
    d = 1
    while True:
        for y in (x - d, x + d):
            if y >= 0 and str(y) == str(y)[::-1]:
                return str(y)
        d += 1`, gen: 'str(R.randint(1, 5000))', ex: ['nearest_palindromic(\'4935\') == \'4884\'', 'nearest_palindromic(\'4343\') == \'4334\''] }),
  fn({ en: 'Return `True` if the non-negative integer n is a palindrome when written in base b (2 ≤ b ≤ 16).', hi: 'Agar non-negative integer n base b (2 ≤ b ≤ 16) mein likhne par palindrome ho to `True`.', sig: 'is_palindrome_in_base(n, b)',
    sol: c`def is_palindrome_in_base(n, b):
    digits = []
    while True:
        n, r = divmod(n, b)
        digits.append(r)
        if n == 0:
            break
    return digits == digits[::-1]`, gen: '(R.randint(0, 2000), R.randint(2, 16))', ex: ['is_palindrome_in_base(9, 2) is True', 'is_palindrome_in_base(10, 2) is False', 'is_palindrome_in_base(255, 16) is True'] }),
  fn({ en: 'Return all pairs [i, j] (i ≠ j) such that words[i] + words[j] is a palindrome, sorted. Use a dict word → index and split each word into prefix + suffix: if the prefix is a palindrome, look for reversed(suffix) to put in front; if the suffix is a palindrome, look for reversed(prefix) to put behind.', hi: 'Saare jode [i, j] (i ≠ j) jahan words[i] + words[j] palindrome ho, sorted. Dict word → index aur har word ko prefix + suffix mein todo: prefix palindrome ho to aage lagaane ke liye reversed(suffix) dhoondho; suffix palindrome ho to peeche lagaane ke liye reversed(prefix).', sig: 'palindrome_pairs(words)', one: true,
    sol: c`def palindrome_pairs(words):
    index = {w: i for i, w in enumerate(words)}
    found = set()
    for i, w in enumerate(words):
        for k in range(len(w) + 1):
            pre, suf = w[:k], w[k:]
            if pre == pre[::-1]:                      # X + w with X = reversed(suf)
                j = index.get(suf[::-1])
                if j is not None and j != i:
                    found.add((j, i))
            if suf == suf[::-1]:                      # w + X with X = reversed(pre)
                j = index.get(pre[::-1])
                if j is not None and j != i:
                    found.add((i, j))
    return sorted(list(p) for p in found)`, ref: c`def palindrome_pairs(words):
    return [[i, j] for i in range(len(words)) for j in range(len(words)) if i != j and (words[i] + words[j]) == (words[i] + words[j])[::-1]]`, gen: 'list({rand_str(R, R.randint(0, 4), "ab") for _ in range(R.randint(1, 6))})', ex: ['palindrome_pairs([\'b\', \'\', \'a\']) == [[0, 1], [1, 0], [1, 2], [2, 1]]', 'palindrome_pairs([\'aa\', \'\']) == [[0, 1], [1, 0]]'] }),
);
