// DSA › Dynamic programming › 6. Strings: edit distance, patterns, palindromes. Original lesson for CodeSeekho.
import { c, p, h, tip, warn, ex, quiz, mcq, fn, prog, lesson } from '../kit.js';

const S = (n = 7, a = 'abc') => `rand_str(R, R.randint(1, ${n}), "${a}")`;
const S0 = (n = 7, a = 'abc') => `rand_str(R, R.randint(0, ${n}), "${a}")`;

export default lesson('dp-strings', 'DP on strings: edit distance, patterns, palindromes', 'Strings par DP: edit distance, patterns, palindromes',
  p(`Your phone turns "recieve" into "receive". How does it know which word you meant? It measures how **far** two words are from each other: the smallest number of typing steps (insert a letter, delete one, replace one) that turn one word into the other. This is the **edit distance** (Levenshtein distance). *cat → cut → cute* is 2.

The cell: D[i][j] = distance between the first i letters of X and the first j letters of Y. The last step decides:

| Last letters | Possibility | Cost |
|---|---|---|
| equal | keep | D[i−1][j−1] |
| – | replace x by y | D[i−1][j−1] + 1 |
| – | delete x | D[i−1][j] + 1 |
| – | insert y | D[i][j−1] + 1 |

First column: i deletions; first row: j insertions. O(n · m), like the LCS.`,
    `Phone "recieve" ko "receive" bana deta hai. Use kaise pata tumne kya socha tha? Wo naapta hai ki do shabd ek doosre se kitne **door** hain: kam se kam kitne typing steps (letter daalna, hatana, badalna) ek shabd ko doosra banate hain. Yahi **edit distance** (Levenshtein distance) hai. *cat → cut → cute* = 2.

Cell: D[i][j] = X ke pehle i letters aur Y ke pehle j letters ki distance. Aakhri step tay karta hai:

| Aakhri letters | Possibility | Kharcha |
|---|---|---|
| barabar | rakho | D[i−1][j−1] |
| – | x ko y se badlo | D[i−1][j−1] + 1 |
| – | x hatao | D[i−1][j] + 1 |
| – | y daalo | D[i][j−1] + 1 |

Pehla column: i deletions; pehli row: j insertions. O(n · m), LCS jaisa.`),
  ex('Table and alignment', 'Table aur alignment', c`X, Y = "SUNDAY", "SATURDAY"
n, m = len(X), len(Y)
D = [[i + j if i * j == 0 else 0 for j in range(m + 1)] for i in range(n + 1)]
for i in range(1, n + 1):
    for j in range(1, m + 1):
        D[i][j] = min(D[i - 1][j - 1] + (X[i - 1] != Y[j - 1]), D[i - 1][j] + 1, D[i][j - 1] + 1)
print("distance", D[n][m])

top, middle, bottom, i, j = "", "", "", n, m
while i or j:                                        # walk back and write the two words one below the other
    if i and j and D[i][j] == D[i - 1][j - 1] + (X[i - 1] != Y[j - 1]):
        i, j = i - 1, j - 1
        top, bottom, middle = X[i] + top, Y[j] + bottom, ("|" if X[i] == Y[j] else "*") + middle
    elif i and D[i][j] == D[i - 1][j] + 1:
        i -= 1
        top, bottom, middle = X[i] + top, "-" + bottom, " " + middle
    else:
        j -= 1
        top, bottom, middle = "-" + top, Y[j] + bottom, " " + middle
print(top, middle, bottom, sep="\n")`,
    `- \`|\` equal, \`*\` replaced, \`-\` a gap (inserted or deleted). Such a picture is called an **alignment**.
- Biologists align DNA in the same way; there the costs are different (a gap costs more, similar letters cost less). Only the numbers in the formula change.`,
    `- \`|\` barabar, \`*\` badla, \`-\` gap (daala ya hataya). Aisi tasveer ko **alignment** kehte hain.
- Biologists DNA ko isi tarah align karte hain; wahan costs alag hain (gap mehnga, milte-julte letters saste). Formula ke sirf numbers badalte hain.`),
  h('Patterns with stars', 'Stars wale patterns'),
  p(`\`*.txt\` matches *a.txt*, *notes.txt* … The table M[i][j] says: does the first i part of the text match the first j part of the pattern? In a **file pattern** \`*\` stands for any text: M[i][j] = M[i][j−1] (star = nothing) or M[i−1][j] (star swallows one more letter). In a **regular expression** \`x*\` stands for any number of x: zero times → M[i][j−2]; one more → M[i−1][j], if the letter fits.`,
    `\`*.txt\` *a.txt*, *notes.txt* … se match karta hai. Table M[i][j]: kya text ka pehla i hissa pattern ke pehle j hisse se match karta hai? **File pattern** mein \`*\` = koi bhi text: M[i][j] = M[i][j−1] (star = kuch nahi) ya M[i−1][j] (star ek aur letter nigalta hai). **Regular expression** mein \`x*\` = x kitni bhi baar: zero baar → M[i][j−2]; ek aur → M[i−1][j], agar letter fit ho.`),
  h('Palindromes: intervals', 'Palindromes: intervals'),
  p(`For palindromes the natural cell is an **interval** i … j of the string. If the outer letters are equal, look inside: (i+1, j−1); otherwise leave out the left or the right letter. So long intervals need shorter ones: fill the table by **length**, or let i run backwards.

- longest palindromic subsequence: P[i][j] = P[i+1][j−1] + 2 or max(P[i+1][j], P[i][j−1])
- fewest letters to insert until it is a palindrome: length − P`,
    `Palindromes mein kudrati cell string ka **interval** i … j hai. Bahar ke letters barabar hon to andar dekho: (i+1, j−1); warna baayan ya daayan letter chhodo. To lambe intervals ko chhote chahiye: table **length** se bharo, ya i ko ulta chalao.

- longest palindromic subsequence: P[i][j] = P[i+1][j−1] + 2 ya max(P[i+1][j], P[i][j−1])
- palindrome banane ke liye kam se kam letters: length − P`),
  warn(`The index trap: the table has n + 1 rows, so letter number i of the text is \`x[i − 1]\`. Half of all errors in string DP are here.`,
    `Index ka jaal: table mein n + 1 rows hain, to text ka letter number i \`x[i − 1]\` hai. String DP ki aadhi galtiyan yahin hoti hain.`),

  quiz(
    mcq('Edit distance of "flaw" and "lawn"?', '"flaw" aur "lawn" ki edit distance?', ['2', '4', '3', '1'], 0, 'Delete f, append n.', 'f hatao, n jodo.'),
    mcq('Which cells does D[i][j] need?', 'D[i][j] ko kaunse cells chahiye?', [['above, left, and diagonally above left', 'upar, baayan, aur diagonal upar baayan'], ['only the left one', 'sirf baayan'], ['the whole table', 'poori table']], 0, 'So two rows are enough for the number.', 'To number ke liye do rows kaafi.'),
    mcq('File pattern `a*c`. Which text does NOT match?', 'File pattern `a*c`. Kaunsa text match NAHI karta?', ['acb', 'ac', 'abbc', 'accc'], 0, 'It must end with c.', 'c par khatam hona chahiye.'),
    mcq('The longest palindromic subsequence of a word of length 9 has length 6. How many letters must be inserted to make it a palindrome?', '9 length ke shabd ki longest palindromic subsequence 6 ki hai. Palindrome banane ke liye kitne letters daalne honge?', ['3', '6', '9', '2'], 0, 'Each of the 3 other letters needs a partner.', 'Baaki 3 letters mein har ek ko partner chahiye.'),
  ),

  h('Practice: edit distance', 'Practice: edit distance'),
  fn({ en: 'Return the edit distance (insert, delete, replace cost 1 each).', hi: 'Edit distance return karo (daalna, hatana, badalna har ek 1).', sig: 'edit_steps(x, y)',
    sol: c`def edit_steps(x, y):
    last = list(range(len(y) + 1))
    for i, a in enumerate(x, 1):
        now = [i]
        for j, b in enumerate(y, 1):
            now.append(min(last[j - 1] + (a != b), last[j] + 1, now[j - 1] + 1))
        last = now
    return last[-1]`, ref: c`def edit_steps(x, y):
    from functools import lru_cache
    @lru_cache(None)
    def f(i, j):
        if i == len(x) or j == len(y):
            return len(x) - i + len(y) - j
        if x[i] == y[j]:
            return f(i + 1, j + 1)
        return 1 + min(f(i + 1, j + 1), f(i + 1, j), f(i, j + 1))
    return f(0, 0)`, gen: `(${S0(9)}, ${S0(9)})`, ex: ['edit_steps(\'bcbaabbaa\', \'abcbaacca\') == 4', 'edit_steps(\'abcaacaba\', \'accccbcba\') == 5'] }),
  fn({ en: '**Show the alignment.** Return two equally long strings, x and y with `-` for gaps, so that the number of columns with different characters is the edit distance. No column may be `-` over `-`. Any best one is accepted.', hi: '**Alignment dikhao.** Do barabar lambi strings return karo, x aur y gaps ke liye `-` ke saath, taaki alag characters wale columns ki ginti edit distance ho. Koi column `-` ke upar `-` nahi. Koi bhi best chalega.', sig: 'align(x, y)', mode: 'lambda g, w, a: len(g) == 2 and len(g[0]) == len(g[1]) and g[0].replace("-", "") == a[0] and g[1].replace("-", "") == a[1] and all((p, q) != ("-", "-") for p, q in zip(*g)) and sum(p != q for p, q in zip(*g)) == sum(p != q for p, q in zip(*w))',
    sol: c`def align(x, y):
    n, m = len(x), len(y)
    D = [[i + j if i * j == 0 else 0 for j in range(m + 1)] for i in range(n + 1)]
    for i in range(1, n + 1):
        for j in range(1, m + 1):
            D[i][j] = min(D[i - 1][j - 1] + (x[i - 1] != y[j - 1]), D[i - 1][j] + 1, D[i][j - 1] + 1)
    top, bottom, i, j = [], [], n, m
    while i or j:
        if i and j and D[i][j] == D[i - 1][j - 1] + (x[i - 1] != y[j - 1]):
            i, j = i - 1, j - 1
            top.append(x[i])
            bottom.append(y[j])
        elif i and D[i][j] == D[i - 1][j] + 1:
            i -= 1
            top.append(x[i])
            bottom.append("-")
        else:
            j -= 1
            top.append("-")
            bottom.append(y[j])
    return "".join(reversed(top)), "".join(reversed(bottom))`, gen: `(${S0(8)}, ${S0(8)})`, ex: ['align("ab", "b") == ("ab", "-b")'] }),
  fn({ en: '**DNA alignment with scores.** Equal letters +`same`, different letters −`other`, each gap −`gap`. Return the largest total score of an alignment of x and y.', hi: '**Scores wala DNA alignment.** Barabar letters +`same`, alag letters −`other`, har gap −`gap`. x aur y ke alignment ka sabse bada kul score return karo.', sig: 'dna_score(x, y, same, other, gap)',
    sol: c`def dna_score(x, y, same, other, gap):
    last = [-gap * j for j in range(len(y) + 1)]
    for i, a in enumerate(x, 1):
        now = [-gap * i]
        for j, b in enumerate(y, 1):
            now.append(max(last[j - 1] + (same if a == b else -other), last[j] - gap, now[j - 1] - gap))
        last = now
    return last[-1]`, ref: c`def dna_score(x, y, same, other, gap):
    from functools import lru_cache
    @lru_cache(None)
    def f(i, j):
        if i == len(x) or j == len(y):
            return -gap * (len(x) - i + len(y) - j)
        return max(f(i + 1, j + 1) + (same if x[i] == y[j] else -other), f(i + 1, j) - gap, f(i, j + 1) - gap)
    return f(0, 0)`, gen: `(${S(8, 'ACGT')}, ${S(8, 'ACGT')}, R.randint(1, 5), R.randint(0, 4), R.randint(0, 4))`, ex: ['dna_score("GATTACA", "GCATGCT", 1, 1, 1) == 0'] }),
  fn({ en: '**The best matching stretch** (local alignment): choose a substring of x and one of y (maybe empty) with the largest alignment score (rules as before). Return this score. A cell never falls below 0: there you begin afresh.', hi: '**Sabse achha milta hissa** (local alignment): x ka aur y ka ek-ek substring (khaali bhi) chuno jinka alignment score (niyam pehle jaise) sabse bada ho. Score return karo. Cell kabhi 0 se neeche nahi: wahan naye sire se shuru.', sig: 'best_stretch(x, y, same, other, gap)',
    sol: c`def best_stretch(x, y, same, other, gap):
    best, last = 0, [0] * (len(y) + 1)
    for a in x:
        now = [0]
        for j, b in enumerate(y, 1):
            now.append(max(0, last[j - 1] + (same if a == b else -other), last[j] - gap, now[j - 1] - gap))
        best = max(best, max(now))
        last = now
    return best`, ref: c`def best_stretch(x, y, same, other, gap):
    def score(p, q):
        last = [-gap * j for j in range(len(q) + 1)]
        for i, a in enumerate(p, 1):
            now = [-gap * i]
            for j, b in enumerate(q, 1):
                now.append(max(last[j - 1] + (same if a == b else -other), last[j] - gap, now[j - 1] - gap))
            last = now
        return last[-1]
    ps = lambda s: {s[i:j] for i in range(len(s)) for j in range(i, len(s) + 1)}
    return max(score(p, q) for p in ps(x) for q in ps(y))`, n: 25, gen: `(${S(6, 'ACG')}, ${S(6, 'ACG')}, R.randint(1, 3), R.randint(1, 3), R.randint(1, 3))`, ex: ['best_stretch("TTACGT", "GGACGG", 2, 1, 2) == 6'] }),
  fn({ en: '**With neighbours exchanged.** As the edit distance, but exchanging two **neighbouring** letters is also one step (typical typing mistake). A part that was exchanged isn\'t edited again: D[i][j] may also be D[i−2][j−2] + 1.', hi: '**Padosi badalne ke saath.** Edit distance jaisa, par do **padosi** letters badalna bhi ek step (aam typing galti). Badla hua hissa dobara edit nahi: D[i][j], D[i−2][j−2] + 1 bhi ho sakta hai.', sig: 'typing_distance(x, y)',
    sol: c`def typing_distance(x, y):
    n, m = len(x), len(y)
    D = [[i + j if i * j == 0 else 0 for j in range(m + 1)] for i in range(n + 1)]
    for i in range(1, n + 1):
        for j in range(1, m + 1):
            D[i][j] = min(D[i - 1][j - 1] + (x[i - 1] != y[j - 1]), D[i - 1][j] + 1, D[i][j - 1] + 1)
            if i > 1 and j > 1 and x[i - 1] == y[j - 2] and x[i - 2] == y[j - 1]:
                D[i][j] = min(D[i][j], D[i - 2][j - 2] + 1)
    return D[n][m]`, ref: c`def typing_distance(x, y):
    from functools import lru_cache
    @lru_cache(None)
    def f(i, j):
        if i == len(x) or j == len(y):
            return len(x) - i + len(y) - j
        o = [f(i + 1, j + 1) + (x[i] != y[j]), 1 + f(i + 1, j), 1 + f(i, j + 1)]
        if x[i:i + 2] == y[j:j + 2][::-1] and len(x[i:i + 2]) == 2:
            o.append(1 + f(i + 2, j + 2))
        return min(o)
    return f(0, 0)`, gen: `(${S0(8)}, ${S0(8)})`, ex: ['typing_distance("recieve", "receive") == 1', 'typing_distance("ab", "ba") == 1'] }),
  prog({ en: '**Edit distance with explanation.** Read two words (one per line, not empty). Print the distance and then the steps to turn the first into the second, from left to right: `keep a`, `replace a b`, `delete a`, `insert b`. Read off the table from the end; if several ways are equally good prefer keep/replace, then delete, then insert.', hi: '**Samjha kar edit distance.** Do shabd (har line ek, khaali nahi) padho. Distance print karo aur phir pehle ko doosra banane ke steps baayen se daayen: `keep a`, `replace a b`, `delete a`, `insert b`. Table ant se padho; kai barabar achhe hon to pehle keep/replace, phir delete, phir insert.',
    sol: c`x, y = input().strip(), input().strip()
n, m = len(x), len(y)
D = [[i + j if i * j == 0 else 0 for j in range(m + 1)] for i in range(n + 1)]
for i in range(1, n + 1):
    for j in range(1, m + 1):
        D[i][j] = min(D[i - 1][j - 1] + (x[i - 1] != y[j - 1]), D[i - 1][j] + 1, D[i][j - 1] + 1)
print(D[n][m])
steps, i, j = [], n, m
while i or j:
    if i and j and D[i][j] == D[i - 1][j - 1] + (x[i - 1] != y[j - 1]):
        i, j = i - 1, j - 1
        steps.append(f"keep {x[i]}" if x[i] == y[j] else f"replace {x[i]} {y[j]}")
    elif i and D[i][j] == D[i - 1][j] + 1:
        i -= 1
        steps.append(f"delete {x[i]}")
    else:
        j -= 1
        steps.append(f"insert {y[j]}")
print("\n".join(reversed(steps)))`, inputs: ['cat\ncute', 'abc\nabc'], gen: `${S()} + "\\n" + ${S()}` }),

  h('Practice: patterns and mixing', 'Practice: patterns aur mixing'),
  fn({ en: 'File pattern: `?` = one character, `*` = any text (maybe empty). Does the **whole** text match?', hi: 'File pattern: `?` = ek character, `*` = koi bhi text (khaali bhi). Kya **poora** text match karta hai?', sig: 'file_match(text, pattern)',
    sol: c`def file_match(text, pattern):
    last = [True]                                     # empty text
    for ch in pattern:
        last.append(last[-1] and ch == "*")
    for a in text:
        now = [False]
        for j, ch in enumerate(pattern, 1):
            if ch == "*":
                now.append(now[j - 1] or last[j])       # star is empty / swallows a
            else:
                now.append(last[j - 1] and ch in (a, "?"))
        last = now
    return last[-1]`, ref: c`def file_match(text, pattern):
    import re
    return re.fullmatch("".join(".*" if ch == "*" else "." if ch == "?" else ch for ch in pattern), text) is not None`, gen: `(${S0(7, 'ab')}, ${S0(6, 'ab?**')})`, ex: ['file_match(\'abababa\', \'ba*?*a\') is False', 'file_match(\'baabbba\', \'*b??*a\') is True'] }),
  fn({ en: 'Regular expression with `.` (any letter) and `x*` (x any number of times). Does the whole text match?', hi: 'Regular expression, `.` (koi bhi letter) aur `x*` (x kitni bhi baar). Kya poora text match karta hai?', sig: 'regex_match(text, pattern)',
    sol: c`def regex_match(text, pattern):
    n, m = len(text), len(pattern)
    M = [[False] * (m + 1) for _ in range(n + 1)]
    M[0][0] = True
    for i in range(n + 1):
        for j in range(1, m + 1):
            if pattern[j - 1] == "*":
                fits = i and pattern[j - 2] in (text[i - 1], ".")
                M[i][j] = M[i][j - 2] or bool(fits and M[i - 1][j])      # zero times / one more time
            elif i and pattern[j - 1] in (text[i - 1], "."):
                M[i][j] = M[i - 1][j - 1]
    return M[n][m]`, ref: c`def regex_match(text, pattern):
    import re
    return re.fullmatch(pattern, text) is not None`, gen: `(${S0(7, 'ab')}, "".join(R.choice(["a", "b", ".", "a*", "b*", ".*"]) for _ in range(R.randint(0, 5))))`, ex: ['regex_match(\'bbaaaab\', \'aa*aa*.*\') is False', 'regex_match(\'bbbbab\', \'b*a*.*b*a*\') is True'] }),
  fn({ en: 'Can z be formed by mixing x and y (each keeps its order)?', hi: 'Kya z, x aur y ko mila kar (har ek apna kram rakhe) ban sakta hai?', sig: 'is_mix(x, y, z)',
    sol: c`def is_mix(x, y, z):
    if len(x) + len(y) != len(z):
        return False
    row = [False] * (len(y) + 1)
    for i in range(len(x) + 1):
        for j in range(len(y) + 1):
            if i == j == 0:
                row[j] = True
                continue
            ch = z[i + j - 1]
            row[j] = bool(i and row[j] and x[i - 1] == ch or j and row[j - 1] and y[j - 1] == ch)
    return row[-1]`, ref: c`def is_mix(x, y, z):
    s = {(0, 0)}
    for ch in z:
        s = {(i + 1, j) for i, j in s if i < len(x) and x[i] == ch} | {(i, j + 1) for i, j in s if j < len(y) and y[j] == ch}
    return (len(x), len(y)) in s`, gen: `(lambda x, y, k: (x, y, "".join((lambda a, b: [a.pop(0) if (a and (not b or R.random() < 0.5)) else b.pop(0) for _ in range(len(a) + len(b))])(list(x), list(y))) if k else rand_str(R, len(x) + len(y), "ab")))(${S0(5, 'ab')}, ${S0(5, 'ab')}, R.random() < 0.6)`, ex: ['is_mix(\'babaa\', \'bbaab\', \'abbbaaabbb\') is False', 'is_mix(\'abbab\', \'a\', \'ababab\') is True'] }),
  fn({ en: 'In how many ways can t be obtained as a subsequence of s?', hi: 't, s ki subsequence kitne tareekon se ban sakta hai?', sig: 'ways_inside(s, t)',
    sol: c`def ways_inside(s, t):
    ways = [1] + [0] * len(t)
    for ch in s:
        for j in range(len(t), 0, -1):           # downwards: each letter of s is used once
            if t[j - 1] == ch:
                ways[j] += ways[j - 1]
    return ways[-1]`, ref: c`def ways_inside(s, t):
    from itertools import combinations
    return sum("".join(q) == t for q in combinations(s, len(t)))`, gen: `(${S(10, 'ab')}, ${S(4, 'ab')})`, ex: ['ways_inside(\'abbbabbaaa\', \'abba\') == 36', 'ways_inside(\'abaababaab\', \'bbab\') == 8'] }),
  fn({ en: 'Count the different non-empty subsequences of s, mod 10⁹ + 7.', hi: 's ki alag non-empty subsequences mod 10⁹ + 7 gino.', sig: 'count_different(s)', one: true,
    sol: c`def count_different(s):
    MOD, total, ending = 10 ** 9 + 7, 0, {}
    for ch in s:
        new = total + 1                           # append ch to all so far, or ch alone
        total = (total + new - ending.get(ch, 0)) % MOD      # those that ended with ch are counted again: take them out
        ending[ch] = new
    return total`, ref: c`def count_different(s):
    return len({"".join(ch for i, ch in enumerate(s) if m >> i & 1) for m in range(1, 1 << len(s))}) % (10 ** 9 + 7)`, gen: S(10), ex: ['count_different(\'bbbacaaaac\') == 119', 'count_different(\'ccbbccccab\') == 141'] }),
  fn({ en: 'Insert spaces so that all pieces are words of the list (repetition allowed). Return all sentences, sorted.', hi: 'Spaces daalo taaki saare tukde list ke shabd hon (dobara chalega). Saare sentences sorted return karo.', sig: 'all_sentences(s, words)',
    sol: c`from functools import lru_cache

def all_sentences(s, words):
    @lru_cache(None)
    def go(i):                                    # all sentences for s[i:]
        if i == len(s):
            return [""]
        return [w + (" " + rest if rest else "") for w in words if s.startswith(w, i) for rest in go(i + len(w))]

    return sorted(go(0))`, ref: c`def all_sentences(s, words):
    out = []
    for m in range(1 << max(len(s) - 1, 0)):
        ps, now = [], ""
        for i, ch in enumerate(s):
            now += ch
            if i == len(s) - 1 or m >> i & 1:
                ps.append(now)
                now = ""
        if all(p in words for p in ps):
            out.append(" ".join(ps))
    return sorted(out)`, gen: `(${S(8, 'ab')}, list({${S(3, 'ab')} for _ in range(R.randint(1, 5))}))`, ex: ['all_sentences(\'aab\', [\'aa\', \'b\', \'bb\', \'bbb\', \'aba\']) == [\'aa b\']', 'all_sentences(\'b\', [\'aa\', \'b\', \'a\']) == [\'b\']'] }),
  prog({ en: '**Capital or gone.** Read q, then q pairs of lines a and b (b only upper case). Small letters of a may be made upper case; all remaining small letters are deleted. Print `YES` or `NO`: can b arise?', hi: '**Capital ya gayab.** q, phir q pairs lines a aur b (b sirf bade letters) padho. a ke chhote letters bade ho sakte hain; bache chhote letters hat jaate hain. b ban sakta hai? `YES` ya `NO` print karo.',
    sol: c`for _ in range(int(input())):
    a, b = input().strip(), input().strip()
    ok = [True] + [False] * len(b)                 # ok[j]: the part of a so far can become b[:j]
    for ch in a:
        new = [ok[0] and ch.islower()]
        for j, want in enumerate(b, 1):
            new.append(ok[j - 1] and ch.upper() == want or ok[j] and ch.islower())
        ok = new
    print("YES" if ok[-1] else "NO")`, inputs: ['2\ndelHi\nDELHI\nAbC\nAC'], gen: '(lambda q: f"{q}\\n" + "\\n".join(rand_str(R, R.randint(1, 7), "abAB") + "\\n" + rand_str(R, R.randint(1, 4), "AB") for _ in range(q)))(R.randint(1, 3))' }),

  h('Practice: palindromes', 'Practice: palindromes'),
  fn({ en: 'Return a longest palindromic subsequence itself (any longest one).', hi: 'Longest palindromic subsequence khud return karo (koi bhi sabse lambi).', sig: 'palindrome_inside(s)', one: true, mode: 'lambda g, w, a: isinstance(g, str) and len(g) == len(w) and g == g[::-1] and (lambda it: all(ch in it for ch in g))(iter(a[0]))',
    sol: c`def palindrome_inside(s):
    n = len(s)
    P = [[0] * (n + 1) for _ in range(n + 2)]            # P[i][j]: for s[i:j]
    for i in range(n - 1, -1, -1):
        for j in range(i + 1, n + 1):
            if j == i + 1:
                P[i][j] = 1
            elif s[i] == s[j - 1]:
                P[i][j] = P[i + 1][j - 1] + 2
            else:
                P[i][j] = max(P[i + 1][j], P[i][j - 1])
    left, i, j = [], 0, n
    while j - i > 1:
        if s[i] == s[j - 1]:
            left.append(s[i])
            i, j = i + 1, j - 1
        elif P[i + 1][j] >= P[i][j - 1]:
            i += 1
        else:
            j -= 1
    return "".join(left) + s[i:j] + "".join(reversed(left))`, ref: c`def palindrome_inside(s):
    from itertools import combinations
    for k in range(len(s), 0, -1):
        for q in combinations(s, k):
            if q == q[::-1]:
                return "".join(q)`, gen: S(9), cases: '[\'bcbabbacb\', \'ccbbbbccc\']' }),
  fn({ en: 'Fewest letters to insert (anywhere) so that s becomes a palindrome.', hi: 's ko palindrome banane ke liye (kahin bhi) kam se kam letters.', sig: 'letters_to_insert(s)', one: true,
    sol: c`def letters_to_insert(s):
    n = len(s)
    need = [0] * n                        # need[j]: for s[i … j], i goes backwards
    for i in range(n - 2, -1, -1):
        diagonal = 0
        for j in range(i + 1, n):
            old = need[j]
            need[j] = diagonal if s[i] == s[j] else 1 + min(need[j], need[j - 1])
            diagonal = old
        need[i] = 0
    return need[-1]`, ref: c`def letters_to_insert(s):
    from itertools import combinations
    for k in range(len(s), 0, -1):
        if any(q == q[::-1] for q in combinations(s, k)):
            return len(s) - k`, gen: S(9), ex: ['letters_to_insert(\'bbcabaaaa\') == 4', 'letters_to_insert(\'bbaccbaba\') == 3'] }),
  fn({ en: 'Fewest cuts so that every piece is a palindrome, O(n²).', hi: 'Kam se kam cuts ki har tukda palindrome ho, O(n²).', sig: 'fewest_palindrome_cuts(s)', one: true,
    sol: c`def fewest_palindrome_cuts(s):
    n = len(s)
    cuts = list(range(-1, n))                      # cuts[k]: for the first k letters
    for middle in range(n):
        for a, b in ((middle, middle), (middle, middle + 1)):      # odd and even palindromes around the middle
            while a >= 0 and b < n and s[a] == s[b]:
                cuts[b + 1] = min(cuts[b + 1], cuts[a] + 1)
                a, b = a - 1, b + 1
    return cuts[n]`, ref: c`def fewest_palindrome_cuts(s):
    d = [-1]
    for i in range(1, len(s) + 1):
        d.append(min(d[j] + 1 for j in range(i) if s[j:i] == s[j:i][::-1]))
    return d[-1]`, gen: S(10, 'ab'), ex: ['fewest_palindrome_cuts(\'bbbbbaaaaa\') == 1', 'fewest_palindrome_cuts(\'bbabbbbaab\') == 2'] }),
  fn({ en: 'Change letters and cut s into k non-empty pieces that are all palindromes. Return the fewest changes.', hi: 'Letters badlo aur s ko k non-empty tukdon mein kaato jo sab palindrome hon. Kam se kam badlaav return karo.', sig: 'changes_for_cuts(s, k)',
    sol: c`def changes_for_cuts(s, k):
    n, INF = len(s), float("inf")
    cost = [[0] * (n + 1) for _ in range(n + 1)]             # changes to make s[i:j] a palindrome
    for i in range(n - 1, -1, -1):
        for j in range(i + 2, n + 1):
            cost[i][j] = cost[i + 1][j - 1] + (s[i] != s[j - 1])
    best = [0] + [INF] * n
    for _ in range(k):
        best = [INF] + [min(best[j] + cost[j][i] for j in range(i)) for i in range(1, n + 1)]
    return best[n]`, ref: c`def changes_for_cuts(s, k):
    from itertools import combinations
    n = len(s)
    f = lambda t: sum(t[i] != t[-1 - i] for i in range(len(t) // 2))
    return min(sum(f(s[a:b]) for a, b in zip((0,) + q, q + (n,))) for q in combinations(range(1, n), k - 1))`, gen: `(lambda s: (s, R.randint(1, len(s))))(${S(8)})`, ex: ['changes_for_cuts(\'acbbbcaa\', 1) == 2', 'changes_for_cuts(\'cbbaacbc\', 6) == 0'] }),
  fn({ en: 'Scrambling: cut a word (length > 1) anywhere into two parts, exchange them or not, and scramble both parts in the same way. Can y be a scramble of x (same length)?', hi: 'Scramble: shabd (length > 1) ko kahin bhi do hisson mein kaato, badlo ya na badlo, aur dono hisson ko isi tarah scramble karo. Kya y, x ka scramble ho sakta hai (length same)?', sig: 'is_scramble(x, y)',
    sol: c`from functools import lru_cache

@lru_cache(None)
def is_scramble(x, y):
    if x == y:
        return True
    if sorted(x) != sorted(y):                    # different letters: cut off this branch
        return False
    n = len(x)
    return any(is_scramble(x[:i], y[:i]) and is_scramble(x[i:], y[i:])
               or is_scramble(x[:i], y[n - i:]) and is_scramble(x[i:], y[:n - i]) for i in range(1, n))`, ref: c`def is_scramble(x, y):
    from functools import lru_cache
    @lru_cache(None)
    def f(s):
        if len(s) < 2:
            return frozenset([s])
        return frozenset(t for i in range(1, len(s)) for a in f(s[:i]) for b in f(s[i:]) for t in (a + b, b + a))
    return y in f(x)`, gen: '(lambda s: ("".join(s), "".join(R.sample(s, len(s)))))(list(rand_str(R, R.randint(1, 6), "abcd")))', ex: ['is_scramble(\'dbadbc\', \'bbdcda\') is False', 'is_scramble(\'acbbaa\', \'acbbaa\') is True'] }),
  fn({ en: 'Run-length code: `aaab` → `a3b` (a 1 isn\'t written). You may delete at most k letters. Return the smallest length of the code.', hi: 'Run-length code: `aaab` → `a3b` (1 nahi likhte). Zyada se zyada k letters hata sakte ho. Code ki sabse chhoti length return karo.', sig: 'shortest_code(s, k)',
    sol: c`def shortest_code(s, k):
    n, INF = len(s), float("inf")
    best = [[INF] * (k + 1) for _ in range(n)] + [[0] * (k + 1)]      # best[i][d]: for s[i:] with d deletions left
    for i in range(n - 1, -1, -1):
        for d in range(k + 1):
            if d:
                best[i][d] = best[i + 1][d - 1]                        # delete s[i]
            same = gone = 0
            for j in range(i, n):                                      # s[i] begins a run that ends at j
                if s[j] == s[i]:
                    same += 1
                    size = 1 + (same > 1) + (same > 9) + (same > 99)
                    best[i][d] = min(best[i][d], size + best[j + 1][d - gone])
                else:
                    gone += 1
                    if gone > d:
                        break
    return best[0][k]`, ref: c`def shortest_code(s, k):
    from itertools import combinations, groupby
    n, best = len(s), 10 ** 9
    for r in range(max(0, n - k), n + 1):
        for q in combinations(s, r):
            best = min(best, sum(1 + (len(str(m)) if m > 1 else 0) for m in (len(list(g)) for _, g in groupby(q))))
    return best`, gen: `(${S(9, 'ab')}, R.randint(0, 4))`, ex: ['shortest_code(\'bababbbab\', 0) == 8', 'shortest_code(\'aaabbaaba\', 3) == 2'] }),
  fn({ en: 'All words have the same length. Form `target` from left to right: each letter from some word\'s column j; afterwards only columns > j may be used (in all words). Count the ways mod 10⁹ + 7.', hi: 'Saare shabd ek length ke. `target` baayen se daayen banao: har letter kisi shabd ke column j se; uske baad sirf columns > j (sab shabdon mein). Tareeke mod 10⁹ + 7 gino.', sig: 'ways_from_columns(words, target)',
    sol: c`from collections import Counter

def ways_from_columns(words, target):
    ways = [1] + [0] * len(target)
    for column in zip(*words):
        count = Counter(column)
        for j in range(len(target), 0, -1):
            ways[j] = (ways[j] + ways[j - 1] * count[target[j - 1]]) % (10 ** 9 + 7)
    return ways[-1]`, ref: c`def ways_from_columns(words, target):
    from itertools import combinations
    total = 0
    for q in combinations(range(len(words[0])), len(target)):
        x = 1
        for j, ch in zip(q, target):
            x *= sum(w[j] == ch for w in words)
        total += x
    return total % (10 ** 9 + 7)`, gen: '(lambda n: ([rand_str(R, n, "ab") for _ in range(R.randint(1, 4))], rand_str(R, R.randint(1, 4), "ab")))(R.randint(1, 6))', ex: ['ways_from_columns([\'baabab\', \'babaab\', \'ababbb\', \'bbbbbb\'], \'a\') == 8', 'ways_from_columns([\'b\', \'a\', \'a\', \'b\'], \'a\') == 2'] }),
);
