// DSA › Strings › 4. Pattern matching: naive, KMP, Z, Rabin–Karp, Boyer–Moore. Original lesson for CodeSeekho.
import { c, p, h, tip, warn, ex, show, quiz, mcq, out, fn, lesson } from '../kit.js';

const TXT = (alpha, nmax) => `rand_str(R, R.randint(1, ${nmax}), "${alpha}")`;

export default lesson('pattern-matching', 'Pattern matching: KMP, Z-algorithm, Rabin–Karp and Boyer–Moore', 'Pattern matching: KMP, Z-algorithm, Rabin–Karp aur Boyer–Moore',
  p(`**Pattern matching** asks: where does a pattern P (length m) occur in a text T (length n)? Every "Find" box, \`grep\`, plagiarism detector, virus scanner and DNA aligner solves it.

- **Naive**: try every start and compare up to m characters: O(n·m) worst case (think T = "aaaa…a", P = "aaa…ab"). Python's \`str.find\` is a highly tuned version and is fine in practice.
- **KMP (Knuth–Morris–Pratt)**: precompute the **prefix function** (also called LPS, "longest proper prefix that is also a suffix") of P. On a mismatch, instead of moving the start by one and re-reading text, jump the pattern pointer to \`lps[j − 1]\`, because that much is already known to match. The text pointer never moves back: **O(n + m)**.
- **Z-algorithm**: Z[i] = length of the longest substring starting at i that matches a prefix of the string. Computing Z on \`P + "$" + T\` finds every occurrence where Z[i] == m. Also O(n + m), and Z values answer many "prefix" questions.
- **Rabin–Karp**: compare **rolling hashes** of each window with the pattern's hash; verify on a hash match. Expected O(n + m), and it extends easily to many patterns of the same length or to 2D.
- **Boyer–Moore**: compare from the **right end** of the pattern; on a mismatch, shift by the "bad character" rule (align the mismatched text character with its last occurrence in P). Often skips large parts of the text, which is why editors and \`grep\` use variants of it.

The prefix function is worth memorising: it also gives the shortest period of a string (n − lps[n − 1]), checks whether a string is a repetition, and finds the longest palindromic prefix.`,
    `**Pattern matching** poochhta hai: pattern P (lambai m) text T (lambai n) mein kahan aata hai? Har "Find" box, \`grep\`, plagiarism detector, virus scanner aur DNA aligner yahi hal karta hai.

- **Naive**: har start aazmaao aur m characters tak compare karo: worst case O(n·m) (socho T = "aaaa…a", P = "aaa…ab"). Python ka \`str.find\` iska bahut tuned roop hai aur practice mein theek hai.
- **KMP (Knuth–Morris–Pratt)**: P ka **prefix function** (LPS bhi kehte hain, "sabse lamba proper prefix jo suffix bhi ho") pehle se nikaalo. Mismatch par start ek khiskaa kar text dobara padhne ke bajaye, pattern pointer ko \`lps[j − 1]\` par kudaao, kyunki utna pehle se mel khaata pata hai. Text pointer kabhi peeche nahi jaata: **O(n + m)**.
- **Z-algorithm**: Z[i] = i se shuru hone wali us sabse lambi substring ki lambai jo string ke prefix se mile. \`P + "$" + T\` par Z nikaalne se har wo jagah milti hai jahan Z[i] == m. Ye bhi O(n + m), aur Z values kai "prefix" sawaalon ka jawab deti hain.
- **Rabin–Karp**: har window ke **rolling hash** ko pattern ke hash se compare karo; hash mile to verify karo. Expected O(n + m), aur same lambai ke kai patterns ya 2D tak aasaani se badhta hai.
- **Boyer–Moore**: pattern ke **right sire** se compare karo; mismatch par "bad character" niyam se khiskaao (mismatch hue text character ko P mein uski aakhri ghatna se milao). Aksar text ke bade hisse chhod deta hai, isiliye editors aur \`grep\` iske roop use karte hain.

Prefix function yaad karne layak hai: ye string ka sabse chhota period (n − lps[n − 1]) bhi deta hai, check karta hai ki string dohrav hai ya nahi, aur sabse lamba palindromic prefix dhoondhta hai.`),

  h('The prefix function and KMP', 'Prefix function aur KMP'),
  ex('Building the LPS array', 'LPS array banana', c`def prefix_function(p):
    lps = [0] * len(p)
    k = 0                                # length of the current matched border
    for i in range(1, len(p)):
        while k > 0 and p[i] != p[k]:
            k = lps[k - 1]               # fall back to a shorter border
        if p[i] == p[k]:
            k += 1
        lps[i] = k
    return lps

print(prefix_function("abacabab"))
print(prefix_function("aaaa"), prefix_function("abcd"))`,
    `- lps[i] is the length of the longest proper prefix of p[:i + 1] that is also its suffix. For "abacabab": at index 6 ("abacaba") the border "aba" has length 3.
- When the next character doesn't extend the current border, we fall back to the next shorter border, \`lps[k − 1]\`, instead of starting from scratch. k grows by at most 1 per step and every fallback shrinks it, so the total work is O(m).`,
    `- lps[i], p[:i + 1] ke us sabse lambe proper prefix ki lambai hai jo uska suffix bhi ho. "abacabab" mein index 6 ("abacaba") par border "aba" ki lambai 3.
- Jab agla character current border ko na badhaaye, to shuru se karne ke bajaye agle chhote border \`lps[k − 1]\` par girte hain. k har kadam zyada se zyada 1 badhta hai aur har girna use ghatata hai, isliye kul kaam O(m).`),
  ex('KMP search for all occurrences', 'KMP se saari ghatnaayein dhoondhna', c`def prefix_function(p):          # same as in the previous example
    lps, k = [0] * len(p), 0
    for i in range(1, len(p)):
        while k > 0 and p[i] != p[k]:
            k = lps[k - 1]
        if p[i] == p[k]:
            k += 1
        lps[i] = k
    return lps

def kmp_search(text, pat):
    lps = prefix_function(pat)
    hits, j = [], 0                      # j = characters of pat matched so far
    for i, ch in enumerate(text):
        while j > 0 and ch != pat[j]:
            j = lps[j - 1]               # keep the part that still matches
        if ch == pat[j]:
            j += 1
        if j == len(pat):
            hits.append(i - len(pat) + 1)
            j = lps[j - 1]               # allow overlapping matches
    return hits

print(kmp_search("abababcabab", "abab"))`,
    `- The text index i only moves forward. On a mismatch the pattern index falls back through borders, reusing what is already matched.
- After a full match we continue from \`lps[m − 1]\`, so overlapping occurrences are found: "abab" occurs at 0, 2 and 7.`,
    `- Text index i sirf aage badhta hai. Mismatch par pattern index borders se peeche girta hai, pehle se mile hisse ko dobara use karte hue.
- Poora match hone ke baad \`lps[m − 1]\` se aage badhte hain, isliye overlapping ghatnaayein milti hain: "abab" 0, 2 aur 7 par.`),
  ex('The Z-function', 'Z-function', c`def z_function(s):
    n = len(s)
    z = [0] * n
    l = r = 0                            # [l, r) is the rightmost known match with a prefix
    for i in range(1, n):
        if i < r:
            z[i] = min(r - i, z[i - l])  # reuse what we know inside the box
        while i + z[i] < n and s[z[i]] == s[i + z[i]]:
            z[i] += 1                    # extend by direct comparison
        if i + z[i] > r:
            l, r = i, i + z[i]
    return z

print(z_function("aabxaab"))
s = "aab" + "$" + "baabaa"
print([i - 4 for i, v in enumerate(z_function(s)) if v == 3])`,
    `- Z[i] measures how far s[i:] agrees with s. The "Z-box" [l, r) remembers the furthest-reaching match, so positions inside it start with a free lower bound.
- Searching: in "pattern$text" a position with Z == len(pattern) is an occurrence. "aab" occurs in "baabaa" at index 1.`,
    `- Z[i] naapta hai ki s[i:] kitni door tak s se mel khaata hai. "Z-box" [l, r) sabse door tak pahunchne wala match yaad rakhta hai, isliye uske andar ki positions ko muft lower bound milta hai.
- Search: "pattern$text" mein jahan Z == len(pattern) wo ghatna hai. "aab", "baabaa" mein index 1 par.`),
  tip(`In an interview, mention that Python's \`text.find(p)\` / \`p in text\` are fine for typical inputs, then implement KMP or Z if asked for a guaranteed linear bound.`,
    `Interview mein batao ki Python ka \`text.find(p)\` / \`p in text\` aam inputs ke liye theek hai, phir guaranteed linear bound maanga jaaye to KMP ya Z banao.`),
  warn(`The separator in "P$T" must be a character that occurs in neither string; otherwise Z values can run across it and report false matches.`,
    `"P$T" mein separator aisa character hona chahiye jo kisi string mein na ho; warna Z values uske paar chal kar galat matches bata sakti hain.`),

  quiz(
    mcq('Worst case of naive search with text length n and pattern length m?', 'Text lambai n aur pattern lambai m ke saath naive search ka worst case?', ['O(n·m)', 'O(n + m)', 'O(n log m)', 'O(m²)'], 0, 'Every start may compare almost m characters.', 'Har start lagbhag m characters compare kar sakta hai.'),
    mcq('What does lps[i] store?', 'lps[i] kya rakhta hai?', [['Longest proper prefix of p[:i+1] that is also a suffix', 'p[:i+1] ka sabse lamba proper prefix jo suffix bhi ho'], ['Number of matches', 'Matches ki ginti'], ['Last index of p[i]', 'p[i] ka aakhri index']], 0, 'The "border".', '"Border".'),
    mcq('Shortest period of "abcabcabc"?', '"abcabcabc" ka sabse chhota period?', ['3', '9', '6', '1'], 0, 'n − lps[n − 1] = 9 − 6.', 'n − lps[n − 1] = 9 − 6.'),
    mcq('Boyer–Moore compares the pattern…', 'Boyer–Moore pattern ko kaise compare karta hai?', [['from right to left', 'right se left'], ['from left to right', 'left se right'], ['by hashes only', 'sirf hashes se']], 0, 'Mismatches near the end allow big shifts.', 'Aakhir ke paas mismatch bade shifts deta hai.'),
    out('print("abababa".count("aba"), [i for i in range(5) if "abababa".startswith("aba", i)])', '2 [0, 2, 4]', 'count() skips overlaps; scanning all starts finds them.', 'count() overlaps chhodta hai; saare starts scan karna unhe dhoondhta hai.'),
  ),

  h('Practice: the algorithms themselves', 'Practice: khud algorithms'),
  fn({ en: 'Return the index of the first occurrence of `needle` in `haystack`, or −1, with an explicit loop (no `find`, `index` or `in`).', hi: '`haystack` mein `needle` ki pehli ghatna ka index, ya −1, explicit loop se (`find`, `index` ya `in` nahi).', sig: 'str_str(haystack, needle)', forbid: ['find', 'index', ' in haystack', 're'],
    sol: c`def str_str(haystack, needle):
    n, m = len(haystack), len(needle)
    for start in range(n - m + 1):
        k = 0
        while k < m and haystack[start + k] == needle[k]:
            k += 1
        if k == m:
            return start
    return -1`, ref: c`def str_str(haystack, needle):
    return haystack.find(needle)`, gen: `(${TXT('ab', 12)}, ${TXT('ab', 3)})`, ex: ['str_str(\'aaababbbbbaa\', \'aab\') == 1', 'str_str(\'ababababaaaa\', \'bbb\') == -1'] }),
  fn({ en: 'Return the LPS (prefix function) array of `p` in O(m).', hi: '`p` ka LPS (prefix function) array O(m) mein.', sig: 'prefix_function(p)', one: true,
    sol: c`def prefix_function(p):
    lps = [0] * len(p)
    k = 0
    for i in range(1, len(p)):
        while k and p[i] != p[k]:
            k = lps[k - 1]
        if p[i] == p[k]:
            k += 1
        lps[i] = k
    return lps`, ref: c`def prefix_function(p):
    out = []
    for i in range(len(p)):
        s = p[:i + 1]
        out.append(max([k for k in range(len(s)) if s[:k] == s[len(s) - k:]], default=0))
    return out`, gen: TXT('ab', 12), big: '"a" * 100000 + "b"', limit: 1, ex: ['prefix_function("abacabab") == [0, 0, 1, 0, 1, 2, 3, 2]', 'prefix_function("aaaa") == [0, 1, 2, 3]'] }),
  fn({ en: 'Return all start indices (overlapping allowed) of `pat` in `text` using KMP, in O(n + m).', hi: '`text` mein `pat` ke saare start indices (overlap allowed) KMP se, O(n + m) mein.', sig: 'kmp_search(text, pat)', forbid: ['find', 'startswith', 're'],
    sol: c`def kmp_search(text, pat):
    lps = [0] * len(pat)
    k = 0
    for i in range(1, len(pat)):
        while k and pat[i] != pat[k]:
            k = lps[k - 1]
        if pat[i] == pat[k]:
            k += 1
        lps[i] = k
    hits, j = [], 0
    for i, ch in enumerate(text):
        while j and ch != pat[j]:
            j = lps[j - 1]
        if ch == pat[j]:
            j += 1
        if j == len(pat):
            hits.append(i - j + 1)
            j = lps[j - 1]
    return hits`, ref: c`def kmp_search(text, pat):
    return [i for i in range(len(text) - len(pat) + 1) if text[i:i + len(pat)] == pat]`, gen: `(${TXT('ab', 14)}, ${TXT('ab', 3)})`, big: '("a" * 200000, "a" * 1000 + "b")', limit: 2, ex: ['kmp_search("abababcabab", "abab") == [0, 2, 7]', 'kmp_search("aaa", "b") == []'] }),
  fn({ en: 'Return the Z-array of `s` (with z[0] = 0) in O(n).', hi: '`s` ka Z-array (z[0] = 0 ke saath) O(n) mein.', sig: 'z_function(s)', one: true,
    sol: c`def z_function(s):
    n = len(s)
    z = [0] * n
    l = r = 0
    for i in range(1, n):
        if i < r:
            z[i] = min(r - i, z[i - l])
        while i + z[i] < n and s[z[i]] == s[i + z[i]]:
            z[i] += 1
        if i + z[i] > r:
            l, r = i, i + z[i]
    return z`, ref: c`def z_function(s):
    out = [0] * len(s)
    for i in range(1, len(s)):
        k = 0
        while i + k < len(s) and s[k] == s[i + k]:
            k += 1
        out[i] = k
    return out`, gen: TXT('ab', 14), big: '"a" * 100000', limit: 1, ex: ['z_function("aabxaab") == [0, 1, 0, 0, 3, 1, 0]', 'z_function("aaaaa") == [0, 4, 3, 2, 1]'] }),
  fn({ en: 'Find all occurrences of `pat` in `text` with the Z-algorithm on pat + "\\x00" + text (the separator never occurs in the inputs).', hi: '`text` mein `pat` ki saari ghatnaayein pat + "\\x00" + text par Z-algorithm se dhoondho (separator inputs mein kabhi nahi aata).', sig: 'z_search(text, pat)', forbid: ['find', 'startswith', 're'],
    sol: c`def z_search(text, pat):
    s = pat + "\x00" + text
    n, m = len(s), len(pat)
    z = [0] * n
    l = r = 0
    hits = []
    for i in range(1, n):
        if i < r:
            z[i] = min(r - i, z[i - l])
        while i + z[i] < n and s[z[i]] == s[i + z[i]]:
            z[i] += 1
        if i + z[i] > r:
            l, r = i, i + z[i]
        if z[i] == m:
            hits.append(i - m - 1)
    return hits`, ref: c`def z_search(text, pat):
    return [i for i in range(len(text) - len(pat) + 1) if text[i:i + len(pat)] == pat]`, gen: `(${TXT('ab', 14)}, ${TXT('ab', 3)})`, ex: ['z_search("baabaa", "aab") == [1]', 'z_search("aaaa", "aa") == [0, 1, 2]'] }),
  fn({ en: 'Rabin–Karp: return all start indices of `pat` in `text` by comparing rolling hashes (base 256, modulus 1 000 000 007) and **verifying** each hash match by direct comparison.', hi: 'Rabin–Karp: `text` mein `pat` ke saare start indices rolling hashes (base 256, modulus 1 000 000 007) compare karke, aur har hash match ko seedhe compare karke **verify** karte hue.', sig: 'rabin_karp(text, pat)', forbid: ['find', 'startswith', 're'],
    sol: c`def rabin_karp(text, pat):
    n, m = len(text), len(pat)
    if m > n:
        return []
    B, M = 256, 1_000_000_007
    top = pow(B, m - 1, M)
    hp = ht = 0
    for k in range(m):
        hp = (hp * B + ord(pat[k])) % M
        ht = (ht * B + ord(text[k])) % M
    hits = []
    for i in range(n - m + 1):
        if hp == ht and text[i:i + m] == pat:     # verify to rule out collisions
            hits.append(i)
        if i + m < n:
            ht = ((ht - ord(text[i]) * top) * B + ord(text[i + m])) % M
    return hits`, ref: c`def rabin_karp(text, pat):
    return [i for i in range(len(text) - len(pat) + 1) if text[i:i + len(pat)] == pat]`, gen: `(${TXT('abc', 14)}, ${TXT('abc', 3)})`, ex: ['rabin_karp("abracadabra", "abra") == [0, 7]'] }),
  fn({ en: 'Boyer–Moore with the **bad-character rule**: compare from the right end of the pattern; on a mismatch at pattern index j against text character c, shift by max(1, j − last[c]) where last[c] is c\'s last index in the pattern (−1 if absent). After a full match shift by 1. Return all start indices.', hi: '**Bad-character niyam** ke saath Boyer–Moore: pattern ke right sire se compare karo; pattern index j par text character c se mismatch ho to max(1, j − last[c]) se khiskaao jahan last[c] pattern mein c ka aakhri index hai (na ho to −1). Poore match ke baad 1 khiskaao. Saare start indices return karo.', sig: 'boyer_moore(text, pat)', forbid: ['find', 'startswith', 're'],
    sol: c`def boyer_moore(text, pat):
    n, m = len(text), len(pat)
    last = {ch: i for i, ch in enumerate(pat)}
    hits, s = [], 0
    while s <= n - m:
        j = m - 1
        while j >= 0 and pat[j] == text[s + j]:
            j -= 1
        if j < 0:
            hits.append(s)
            s += 1
        else:
            s += max(1, j - last.get(text[s + j], -1))
    return hits`, ref: c`def boyer_moore(text, pat):
    return [i for i in range(len(text) - len(pat) + 1) if text[i:i + len(pat)] == pat]`, gen: `(${TXT('abcd', 16)}, ${TXT('abc', 3)})`, ex: ['boyer_moore("here is a simple example", "example") == [17]', 'boyer_moore("aaaa", "aa") == [0, 1, 2]'] }),
  fn({ en: 'Return the shortest period p of `s` (the smallest p such that s[i] == s[i + p] for all valid i), using p = n − lps[n − 1]. For "abcab" it is 3.', hi: '`s` ka sabse chhota period p (sabse chhota p jahan har valid i ke liye s[i] == s[i + p]), p = n − lps[n − 1] se. "abcab" ke liye 3.', sig: 'shortest_period(s)', one: true,
    sol: c`def shortest_period(s):
    lps = [0] * len(s)
    k = 0
    for i in range(1, len(s)):
        while k and s[i] != s[k]:
            k = lps[k - 1]
        if s[i] == s[k]:
            k += 1
        lps[i] = k
    return len(s) - lps[-1]`, ref: c`def shortest_period(s):
    return next(p for p in range(1, len(s) + 1) if all(s[i] == s[i + p] for i in range(len(s) - p)))`, gen: '(lambda u: (u * R.randint(1, 4))[:R.randint(1, 12)])(rand_str(R, R.randint(1, 4), "ab"))', ex: ['shortest_period("abcab") == 3', 'shortest_period("aaaa") == 1', 'shortest_period("abcd") == 4'] }),

  h('Practice: applications', 'Practice: applications'),
  fn({ en: 'Return `True` if `s` is some substring repeated at least twice. With p = n − lps[n − 1]: true iff p < n and n % p == 0.', hi: 'Agar `s` kisi substring ko kam se kam do baar dohraane se bani ho to `True`. p = n − lps[n − 1] ke saath: tabhi true jab p < n aur n % p == 0.', sig: 'repeated_substring_pattern(s)', one: true,
    sol: c`def repeated_substring_pattern(s):
    lps = [0] * len(s)
    k = 0
    for i in range(1, len(s)):
        while k and s[i] != s[k]:
            k = lps[k - 1]
        if s[i] == s[k]:
            k += 1
        lps[i] = k
    p = len(s) - lps[-1]
    return p < len(s) and len(s) % p == 0`, ref: c`def repeated_substring_pattern(s):
    n = len(s)
    return any(n % k == 0 and s[:k] * (n // k) == s for k in range(1, n // 2 + 1))`, gen: 'R.choice([rand_str(R, R.randint(1, 3), "ab") * R.randint(1, 4), rand_str(R, R.randint(1, 8), "ab")])', ex: ['repeated_substring_pattern(\'abbabbabbabb\') is True', 'repeated_substring_pattern(\'baababbb\') is False'] }),
  fn({ en: 'A happy prefix is a non-empty prefix that is also a suffix (excluding the whole string). Return the longest one ("" if none): it is s[:lps[n − 1]].', hi: 'Happy prefix wo non-empty prefix hai jo suffix bhi ho (poori string ke alawa). Sabse lamba return karo ("" agar koi nahi): ye s[:lps[n − 1]] hai.', sig: 'longest_prefix(s)', one: true,
    sol: c`def longest_prefix(s):
    lps = [0] * len(s)
    k = 0
    for i in range(1, len(s)):
        while k and s[i] != s[k]:
            k = lps[k - 1]
        if s[i] == s[k]:
            k += 1
        lps[i] = k
    return s[:lps[-1]]`, ref: c`def longest_prefix(s):
    for k in range(len(s) - 1, 0, -1):
        if s[:k] == s[-k:]:
            return s[:k]
    return ""`, gen: TXT('ab', 12), ex: ['longest_prefix(\'babbbabbbabb\') == \'babbbabb\'', 'longest_prefix(\'bababababab\') == \'babababab\''] }),
  fn({ en: 'Add characters **in front of** `s` to make the shortest palindrome. Find the longest palindromic prefix with the prefix function of s + "#" + reversed(s), then prepend the reverse of the rest.', hi: '`s` ke **aage** characters jodkar sabse chhota palindrome banao. s + "#" + reversed(s) ke prefix function se sabse lamba palindromic prefix dhoondho, phir baaki ka ulta aage jodo.', sig: 'shortest_palindrome(s)', one: true,
    sol: c`def shortest_palindrome(s):
    t = s + "#" + s[::-1]
    lps = [0] * len(t)
    k = 0
    for i in range(1, len(t)):
        while k and t[i] != t[k]:
            k = lps[k - 1]
        if t[i] == t[k]:
            k += 1
        lps[i] = k
    keep = lps[-1]                  # length of the longest palindromic prefix
    return s[keep:][::-1] + s`, ref: c`def shortest_palindrome(s):
    for k in range(len(s), -1, -1):
        if s[:k] == s[:k][::-1]:
            return s[k:][::-1] + s`, gen: TXT('ab', 12), big: '"a" * 50000 + "b" + "a" * 50000 + "c"', limit: 2, ex: ['shortest_palindrome(\'aabbbabbbbbb\') == \'bbbbbbabbbaabbbabbbbbb\'', 'shortest_palindrome(\'aabaaaaaa\') == \'aaaaaabaaaaaa\''] }),
  fn({ en: 'Return `True` if `goal` is a rotation of `s` (move leftmost characters to the end any number of times): same length and goal occurs in s + s.', hi: 'Agar `goal`, `s` ka rotation ho (sabse left ke characters kitni bhi baar aakhir mein le jao) to `True`: same lambai aur goal, s + s mein aaye.', sig: 'rotate_string(s, goal)',
    sol: c`def rotate_string(s, goal):
    return len(s) == len(goal) and goal in s + s`, ref: c`def rotate_string(s, goal):
    return any(s[k:] + s[:k] == goal for k in range(len(s))) or s == goal`, gen: '(lambda w: (w, (lambda k: w[k:] + w[:k])(R.randrange(len(w))) if R.random() < 0.5 else rand_str(R, len(w), "abc")))(rand_str(R, R.randint(1, 8), "abc"))', ex: ['rotate_string(\'acbbccac\', \'abcccacb\') is False', 'rotate_string(\'bbaababc\', \'baababcb\') is True'] }),
  fn({ en: 'Return the minimum number of times `a` must be repeated so that `b` is a substring of it, or −1. Repeat until the length reaches len(b), then try one more copy.', hi: '`a` ko kam se kam kitni baar dohraana padega taaki `b` uski substring ho, ya −1. Lambai len(b) tak pahunchne tak dohrao, phir ek aur copy aazmaao.', sig: 'repeated_string_match(a, b)',
    sol: c`def repeated_string_match(a, b):
    k = -(-len(b) // len(a))          # ceil(len(b) / len(a))
    for times in (k, k + 1):
        if b in a * times:
            return times
    return -1`, ref: c`def repeated_string_match(a, b):
    for times in range(1, len(b) // len(a) + 3):
        if b in a * times:
            return times
    return -1`, gen: '(lambda a: (a, (a * 4)[R.randint(0, len(a)):][:R.randint(1, 3 * len(a))] if R.random() < 0.7 else rand_str(R, R.randint(1, 6), "ab")))(rand_str(R, R.randint(1, 4), "ab"))', ex: ['repeated_string_match(\'baaa\', \'aabaaabaaaba\') == 4', 'repeated_string_match(\'abaa\', \'abaaabaaabaa\') == 3'] }),
  fn({ en: 'Return the words that are substrings of another word in the list, sorted.', hi: 'List ke wo words jo kisi doosre word ki substring hon, sorted.', sig: 'string_matching(words)', one: true,
    sol: c`def string_matching(words):
    return sorted(w for i, w in enumerate(words) if any(i != j and w in v for j, v in enumerate(words)))`, gen: 'list({rand_str(R, R.randint(1, 4), "ab") for _ in range(R.randint(1, 6))})', ex: ['string_matching([\'aa\', \'aaba\', \'bbab\', \'baaa\', \'b\']) == [\'aa\', \'b\']', 'string_matching([\'babb\', \'b\', \'abba\']) == [\'b\']'] }),
  fn({ en: 'Return the 1-based index of the first word in `sentence` that starts with `search_word`, or −1.', hi: '`sentence` ke us pehle word ka 1-based index jo `search_word` se shuru ho, ya −1.', sig: 'is_prefix_of_word(sentence, search_word)',
    sol: c`def is_prefix_of_word(sentence, search_word):
    for i, w in enumerate(sentence.split(), start=1):
        if w.startswith(search_word):
            return i
    return -1`, gen: '(" ".join(rand_str(R, R.randint(1, 4), "abc") for _ in range(R.randint(1, 5))), rand_str(R, R.randint(1, 2), "abc"))', ex: ['is_prefix_of_word(\'bcbb abac bccc baca cac\', \'ba\') == 4', 'is_prefix_of_word(\'c bccc c bcca bc\', \'ba\') == -1'] }),
  fn({ en: 'Return the largest k such that `word` repeated k times is a substring of `sequence`.', hi: 'Sabse bada k jisse `word` ko k baar dohraana `sequence` ki substring ho.', sig: 'max_repeating(sequence, word)',
    sol: c`def max_repeating(sequence, word):
    k = 0
    while word * (k + 1) in sequence:
        k += 1
    return k`, gen: '(lambda w: ("".join(R.choice([w, w, "x"]) for _ in range(R.randint(1, 6))), w))(rand_str(R, R.randint(1, 3), "ab"))', ex: ['max_repeating(\'aabaabaabaabaabaab\', \'aab\') == 6', 'max_repeating(\'xabbabbabbabbabb\', \'abb\') == 5'] }),
  fn({ en: 'Return `True` if you can find the lists `groups[0], groups[1], …` as disjoint subarrays of `nums` **in this order**. Greedy: find each group at the earliest position after the previous one (KMP works on lists too).', hi: 'Agar lists `groups[0], groups[1], …` ko `nums` mein alag-alag subarrays ke roop mein **isi kram** mein dhoondh sako to `True`. Greedy: har group ko pichhle ke baad sabse pehli jagah dhoondho (KMP lists par bhi chalta hai).', sig: 'can_choose(groups, nums)',
    sol: c`def can_choose(groups, nums):
    def find(pat, start):
        lps = [0] * len(pat)
        k = 0
        for i in range(1, len(pat)):
            while k and pat[i] != pat[k]:
                k = lps[k - 1]
            if pat[i] == pat[k]:
                k += 1
            lps[i] = k
        j = 0
        for i in range(start, len(nums)):
            while j and nums[i] != pat[j]:
                j = lps[j - 1]
            if nums[i] == pat[j]:
                j += 1
            if j == len(pat):
                return i + 1                # position right after the match
        return -1
    pos = 0
    for g in groups:
        pos = find(g, pos)
        if pos == -1:
            return False
    return True`, ref: c`def can_choose(groups, nums):
    pos = 0
    for g in groups:
        while pos + len(g) <= len(nums) and nums[pos:pos + len(g)] != g:
            pos += 1
        if pos + len(g) > len(nums):
            return False
        pos += len(g)
    return True`, gen: '([rand_list(R, R.randint(1, 3), lo=1, hi=3) for _ in range(R.randint(1, 3))], rand_list(R, R.randint(1, 12), lo=1, hi=3))', ex: ['can_choose([[2, 2, 3], [3, 2]], [2, 2, 3, 3, 2, 1, 3]) is True', 'can_choose([[3], [2, 1, 2]], [2]) is False'] }),
  fn({ en: 'Wildcard search: `pat` may contain "?" matching any single character. Return all start indices where pat matches `text`.', hi: 'Wildcard search: `pat` mein "?" ho sakta hai jo koi bhi ek character match kare. Saare start indices jahan pat, `text` se mile.', sig: 'wildcard_search(text, pat)',
    sol: c`def wildcard_search(text, pat):
    m = len(pat)
    hits = []
    for i in range(len(text) - m + 1):
        if all(p == "?" or p == text[i + k] for k, p in enumerate(pat)):
            hits.append(i)
    return hits`, ref: c`import re

def wildcard_search(text, pat):
    rx = re.compile("".join("." if ch == "?" else re.escape(ch) for ch in pat))
    return [i for i in range(len(text) - len(pat) + 1) if rx.fullmatch(text, i, i + len(pat))]`, gen: `(${TXT('ab', 12)}, ${TXT('ab?', 3)})`, ex: ['wildcard_search("abcabd", "ab?") == [0, 3]', 'wildcard_search("aaa", "??") == [0, 1]'] }),
  fn({ en: 'Count the occurrences (overlapping) of **each** pattern in `patterns` inside `text`; return a dict pattern → count. Group patterns by length and slide one window per length, looking windows up in a set.', hi: '`text` mein `patterns` ke **har** pattern ki ghatnaayein (overlapping) gino; dict pattern → count return karo. Patterns ko lambai se group karo aur har lambai ke liye ek window khiskaao, windows ko set mein dhoondhte hue.', sig: 'count_patterns(text, patterns)',
    sol: c`from collections import defaultdict

def count_patterns(text, patterns):
    by_len = defaultdict(set)
    for p in patterns:
        by_len[len(p)].add(p)
    count = {p: 0 for p in patterns}
    for L, pats in by_len.items():
        for i in range(len(text) - L + 1):
            w = text[i:i + L]
            if w in pats:
                count[w] += 1
    return count`, ref: c`def count_patterns(text, patterns):
    return {p: sum(1 for i in range(len(text) - len(p) + 1) if text[i:i + len(p)] == p) for p in patterns}`, gen: `(${TXT('ab', 14)}, list({rand_str(R, R.randint(1, 3), "ab") for _ in range(R.randint(1, 4))}))`, ex: ['count_patterns("ababa", ["aba", "b", "c"]) == {"aba": 2, "b": 2, "c": 0}'] }),
  fn({ en: 'Score of the suffix starting at i is the length of its longest common prefix with s. Return the sum of scores of all suffixes (including s itself, score n): n + Σ Z[i].', hi: 'i se shuru hone wale suffix ka score, s ke saath uske sabse lambe common prefix ki lambai hai. Saare suffixes (s khud samet, score n) ke scores ka jod: n + Σ Z[i].', sig: 'sum_scores(s)', one: true,
    sol: c`def sum_scores(s):
    n = len(s)
    z = [0] * n
    l = r = 0
    for i in range(1, n):
        if i < r:
            z[i] = min(r - i, z[i - l])
        while i + z[i] < n and s[z[i]] == s[i + z[i]]:
            z[i] += 1
        if i + z[i] > r:
            l, r = i, i + z[i]
    return n + sum(z)`, ref: c`def sum_scores(s):
    total = 0
    for i in range(len(s)):
        k = 0
        while i + k < len(s) and s[k] == s[i + k]:
            k += 1
        total += k
    return total`, gen: TXT('ab', 14), big: '"a" * 100000', limit: 1, ex: ['sum_scores(\'abbaaaabbaabbb\') == 26', 'sum_scores(\'aaababbababbba\') == 21'] }),
  fn({ en: 'Each second remove the first k characters of `word` and append any k characters. Return the minimum seconds (≥ 1) until it can equal the original: the smallest t such that word[t·k:] is a prefix of word (or t·k ≥ n). Use Z values.', hi: 'Har second `word` ke pehle k characters hatao aur koi bhi k characters jodo. Asli ke barabar ho sakne tak kam se kam seconds (≥ 1): sabse chhota t jahan word[t·k:], word ka prefix ho (ya t·k ≥ n). Z values use karo.', sig: 'minimum_time_to_initial_state(word, k)',
    sol: c`def minimum_time_to_initial_state(word, k):
    n = len(word)
    z = [0] * n
    l = r = 0
    for i in range(1, n):
        if i < r:
            z[i] = min(r - i, z[i - l])
        while i + z[i] < n and word[z[i]] == word[i + z[i]]:
            z[i] += 1
        if i + z[i] > r:
            l, r = i, i + z[i]
    t = 1
    while t * k < n and z[t * k] < n - t * k:
        t += 1
    return t`, ref: c`def minimum_time_to_initial_state(word, k):
    n = len(word)
    t = 1
    while t * k < n and not word.startswith(word[t * k:]):
        t += 1
    return t`, gen: `(${TXT('ab', 12)}, R.randint(1, 4))`, ex: ['minimum_time_to_initial_state(\'abbabbaabbba\', 1) == 11', 'minimum_time_to_initial_state(\'bbbbbabababa\', 1) == 12'] }),
  fn({ en: 'Count the distinct non-empty substrings that can be written as a + a (some string concatenated with itself). Compare halves with rolling hashes (or directly for small inputs) and store the distinct ones in a set.', hi: 'Wo alag non-empty substrings gino jo a + a ke roop mein likhi ja sakein (koi string khud se judi). Aadhon ko rolling hashes se (ya chhote inputs ke liye seedhe) compare karo aur alag wale set mein rakho.', sig: 'distinct_echo_substrings(text)', one: true,
    sol: c`def distinct_echo_substrings(text):
    n = len(text)
    B, M = 131, (1 << 61) - 1
    pre, pw = [0] * (n + 1), [1] * (n + 1)
    for i, ch in enumerate(text):
        pre[i + 1] = (pre[i] * B + ord(ch)) % M
        pw[i + 1] = pw[i] * B % M
    def h(i, j):                      # hash of text[i:j]
        return (pre[j] - pre[i] * pw[j - i]) % M
    seen = set()
    for half in range(1, n // 2 + 1):
        for i in range(n - 2 * half + 1):
            a = h(i, i + half)
            if a == h(i + half, i + 2 * half):
                seen.add((half, a))
    return len(seen)`, ref: c`def distinct_echo_substrings(text):
    n = len(text)
    return len({text[i:j] for i in range(n) for j in range(i + 2, n + 1, 2) if text[i:(i + j) // 2] == text[(i + j) // 2:j]})`, gen: TXT('ab', 14), ex: ['distinct_echo_substrings(\'abbabbaaabaaaa\') == 6', 'distinct_echo_substrings(\'abbabbababaaba\') == 8'] }),
);
