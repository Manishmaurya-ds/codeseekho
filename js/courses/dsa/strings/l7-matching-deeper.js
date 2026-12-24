// DSA › Strings › 7. Pattern matching step by step: counting comparisons. Original lesson for CodeSeekho.
import { c, p, h, tip, warn, ex, quiz, mcq, out, fn, prog, lesson } from '../kit.js';

const withRun = (stub, sol, runner) => ({
  starter: `${stub.trim()}\n\n\n# test helper: leave this part as it is\n${runner.trim()}\n`,
  sol: `${sol.trim()}\n\n\n${runner.trim()}`,
});
const LETTERS = c`class Letter:
    """A character that counts how often it is compared with ==."""
    count = 0

    def __init__(self, ch):
        self.ch = ch

    def __eq__(self, other):
        Letter.count += 1
        return self.ch == getattr(other, "ch", other)

    def __hash__(self):
        return hash(self.ch)
`;
const TP = (alpha = 'ab', n = 14, m = 4) => `(rand_str(R, R.randint(0, ${n}), "${alpha}"), rand_str(R, R.randint(1, ${m}), "${alpha}"))`;
const FAIL = c`def failure(P):
    f, k = [0] * len(P), 0
    for i in range(1, len(P)):
        while k and P[i] != P[k]:
            k = f[k - 1]
        k += P[i] == P[k]
        f[i] = k
    return f
`;

export default lesson('matching-deeper', 'Pattern matching step by step: who compares how much?', 'Pattern matching kadam-kadam: kaun kitna compare karta hai?',
  p(`In the lesson on pattern matching you met the algorithms. Now you'll take them apart: do them by hand, count every comparison, and build variants (search from the right, count without overlaps, search in a circle).

What does each algorithm **remember**?

- **Brute force** remembers nothing. After a mismatch it moves one step and starts again.
- **KMP** remembers: "the last j characters of the text equal the first j of the pattern". So it never looks at a text character twice.
- **Boyer–Moore** begins at the **end** of the pattern. If the text character there doesn't occur in the pattern at all, the pattern can jump over it completely: m characters in one comparison. The longer the pattern, the **faster** the search!`,
    `Pattern matching wale lesson mein algorithms mile the. Ab unhe khol kar dekhte hain: haath se chalao, har comparison gino, aur unke roop banao (right se search, bina overlap ginti, circle mein search).

Har algorithm **kya yaad rakhta** hai?

- **Brute force** kuch yaad nahi rakhta. Mismatch ke baad ek kadam badhkar phir shuru.
- **KMP** yaad rakhta hai: "text ke aakhri j characters pattern ke pehle j ke barabar hain". Isliye text ka character kabhi do baar nahi dekhta.
- **Boyer–Moore** pattern ke **ant** se shuru karta hai. Wahan ka text character pattern mein hai hi nahi to pattern poora uske paar kood jaata hai: ek comparison mein m characters. Pattern jitna lamba, search utni **tez**!`),
  ex('Three searches, counted', 'Teen searches, ginti ke saath', `${LETTERS}
${c`
def brute(T, P):
    for i in range(len(T) - len(P) + 1):
        k = 0
        while k < len(P) and T[i + k] == P[k]:
            k += 1
        if k == len(P):
            return i
    return -1

def kmp(T, P):
    f, k = [0] * len(P), 0
    for i in range(1, len(P)):
        while k and P[i].ch != P[k].ch:            # preparing the table is not counted
            k = f[k - 1]
        k += P[i].ch == P[k].ch
        f[i] = k
    j = k = 0
    while j < len(T):
        if T[j] == P[k]:
            if k == len(P) - 1:
                return j - k
            j, k = j + 1, k + 1
        elif k:
            k = f[k - 1]                           # reuse what is known
        else:
            j += 1
    return -1

def boyer_moore(T, P):
    last = {x.ch: i for i, x in enumerate(P)}
    m = len(P)
    i = k = m - 1
    while i < len(T):
        if T[i] == P[k]:
            if k == 0:
                return i
            i, k = i - 1, k - 1                    # compare from right to left
        else:
            j = last.get(T[i].ch, -1)
            i += m - min(k, j + 1)
            k = m - 1
    return -1

letters = lambda s: [Letter(ch) for ch in s]
tests = [("english", "the quick search jumps over long lazy lines of plain text " * 6, "patterns"),
         ("dna", "acgtacgaacgtacgg" * 20, "acgtacgtac"),
         ("bad case", "a" * 300, "a" * 9 + "b"),
         ("bad case 2", "a" * 300, "b" + "a" * 9)]
print(f"{'':12}{'n':>5}{'brute':>8}{'KMP':>8}{'B.-Moore':>10}")
for name, text, pattern in tests:
    row = []
    for search in (brute, kmp, boyer_moore):
        Letter.count = 0
        search(letters(text), letters(pattern))
        row.append(Letter.count)
    print(f"{name:12}{len(text):5}{row[0]:8}{row[1]:8}{row[2]:10}")`}`,
    `- English text: Boyer–Moore looks at only a small part of the characters. Brute force is not bad either: most mismatches come at the first letter.
- DNA has only 4 letters. Every letter occurs in the pattern, so the jumps get small; KMP is reliable.
- Bad cases: brute force needs n·m steps. The simple Boyer–Moore also has a bad case, when the pattern starts with the rare letter.
- KMP never needs more than 2n comparisons.`,
    `- English text: Boyer–Moore characters ka chhota hissa hi dekhta hai. Brute force bhi bura nahi: zyadatar mismatch pehle letter par.
- DNA mein sirf 4 letters. Har letter pattern mein hai, isliye jumps chhote; KMP bharosemand.
- Bure cases: brute force ko n·m kadam. Saade Boyer–Moore ka bhi bura case hai, jab pattern rare letter se shuru ho.
- KMP ko kabhi 2n se zyada comparisons nahi chahiye.`),

  h('Why the failure table takes only O(m)', 'Failure table sirf O(m) kyun leti hai'),
  p(`The code has a \`while\` inside a \`for\`: it looks like O(m²). Count differently. Let k be the length of the present border.

- k grows at most by 1 per round of the \`for\` loop: at most m − 1 times altogether.
- Every pass through the \`while\` makes k smaller by at least 1, and k is never negative.

You can't go down more often than you went up. So all \`while\` passes **together** are at most m − 1. This kind of argument (amortization) works for the search as well.`,
    `Code mein \`for\` ke andar \`while\` hai: O(m²) lagta hai. Alag tarah se gino. k abhi ke border ki length ho.

- \`for\` ke har round mein k zyada se zyada 1 badhta hai: kul zyada se zyada m − 1 baar.
- \`while\` ka har chakkar k ko kam se kam 1 ghatata hai, aur k kabhi negative nahi.

Jitna chadhe usse zyada utar nahi sakte. Yaani saare \`while\` chakkar **milkar** zyada se zyada m − 1. Aisa tark (amortization) search par bhi chalta hai.`),
  h('What does Python use?', 'Python kya use karta hai?'),
  p(`\`str.find\` in CPython chooses by size. For short patterns it's a mix of Boyer–Moore–Horspool (jump by looking at the last character) and a tiny Bloom filter ("does this character occur in the pattern at all?"). For long patterns in long texts, since version 3.10, it uses the *two-way algorithm*, which guarantees O(n + m) with O(1) extra memory. You can find out such things yourself: measure texts like \`"a" * n\` with patterns like \`"a" * m + "b"\` and \`"b" + "a" * m\` for growing n and m, and see where the time explodes or doesn't.`,
    `CPython mein \`str.find\` size ke hisaab se chunta hai. Chhote patterns ke liye Boyer–Moore–Horspool (aakhri character dekhkar kood-na) aur ek chhota Bloom filter ("kya ye character pattern mein hai bhi?") ka mel. Lambe texts mein lambe patterns ke liye, version 3.10 se, *two-way algorithm*, jo O(1) extra memory mein O(n + m) ki guarantee deta hai. Aisi baatein khud pata kar sakte ho: \`"a" * n\` jaise texts aur \`"a" * m + "b"\`, \`"b" + "a" * m\` jaise patterns ka time badhte n aur m ke liye naapo, dekho kahan phat-ta hai aur kahan nahi.`),
  tip(`Search **from the right**? Turn both strings round, search from the left, and convert the index: n − m − i.`,
    `**Right se** search? Dono strings ulto, left se khojo, aur index badlo: n − m − i.`),
  warn(`\`"abababa".count("aba")\` is 2, not 3: Python counts without overlaps. If overlaps count, you need your own search (after a hit KMP goes on with the border, not with 0).`,
    `\`"abababa".count("aba")\` 2 hai, 3 nahi: Python bina overlap ginta hai. Overlap ginne ho to apni search chahiye (hit ke baad KMP border se aage chalta hai, 0 se nahi).`),

  quiz(
    mcq('Which prefixes of "abaababaab" (shorter than the whole word) are also suffixes?', '"abaababaab" ke kaunse prefixes (poore se chhote) suffix bhi hain?', ['ab, abaab', 'ab, aba', 'a, ab, abaab', 'only abaab'], 0, 'The longest border is abaab; the next one is the longest border of abaab: ab; and ab has none.', 'Sabse lamba border abaab; agla abaab ka sabse lamba border: ab; aur ab ka koi nahi.'),
    mcq('The failure table (longest proper border of each prefix) of "ababaca"?', '"ababaca" ki failure table (har prefix ka sabse lamba proper border)?', ['0 0 1 2 3 0 1', '0 1 2 3 4 0 1', '0 0 1 2 3 0 0', '0 0 0 1 2 3 1'], 0, 'aba → 1, abab → 2, ababa → 3, then c breaks everything, then a again.', 'aba → 1, abab → 2, ababa → 3, phir c sab tod deta hai, phir a.'),
    mcq('Boyer–Moore: the pattern is "search", and the last window character of the text is "x". How far does the pattern move?', 'Boyer–Moore: pattern "search", aur window ka aakhri text character "x". Pattern kitna sarakta hai?', ['6', '1', '5', '0'], 0, 'x does not occur in the pattern: jump completely over it.', 'x pattern mein nahi: poora uske paar.'),
    mcq('T has n characters, P has m. The most comparisons that brute force can need?', 'T mein n characters, P mein m. Brute force ko zyada se zyada kitne comparisons?', ['(n − m + 1) · m', 'n + m', 'n · n', '2n'], 0, 'For example T = aaa…a and P = aa…ab.', 'Jaise T = aaa…a aur P = aa…ab.'),
    mcq('The text "catta" is written around a ring, so after the last a comes c again. Does "tac" occur in the ring?', 'Text "catta" ek ring par likha hai, yaani aakhri a ke baad phir c. Kya "tac" ring mein aata hai?', [['Yes: it runs over the end back to the beginning', 'Haan: wo ant ke paar shuru tak jaata hai'], ['No', 'Nahi']], 0, 'Search in T + T[:m − 1] = "cattaca".', 'T + T[:m − 1] = "cattaca" mein khojo.'),
    out('print("abababa".count("aba"), "abababa".rfind("aba"), "abc".find(""))', '2 4 0', 'No overlaps when counting; rfind gives the last start; the empty pattern is found at once.', 'Ginti mein overlap nahi; rfind aakhri start deta hai; khaali pattern turant milta hai.'),
  ),

  h('Practice: by hand and by count', 'Practice: haath se aur ginti se'),
  fn({ en: 'Return the lengths of **all** borders of P (proper prefixes that are also suffixes, not empty), from the longest to the shortest. Use the failure table.', hi: 'P ke **saare** borders (proper prefix jo suffix bhi ho, khaali nahi) ki lengths, sabse lambe se chhote tak, return karo. Failure table use karo.', sig: 'all_borders(P)', one: true,
    sol: `${FAIL}
${c`def all_borders(P):
    f, out = failure(P), []
    k = f[-1] if P else 0
    while k:
        out.append(k)
        k = f[k - 1]              # the next border is a border of the border
    return out`}`, ref: c`def all_borders(P):
    return [k for k in range(len(P) - 1, 0, -1) if P[:k] == P[-k:]]`, gen: 'rand_str(R, R.randint(0, 12), "ab")', ex: ['all_borders("abaababaab") == [5, 2]', 'all_borders("aaaa") == [3, 2, 1]'] }),
  fn({ en: '**Brute force on paper.** For each start position that is tried until the first full match (or the end), return the number of characters compared there. (The comparison that fails counts too.)', hi: '**Kaagaz par brute force.** Pehle poore match (ya ant) tak har aazmaye start position par kitne characters compare hue, return karo. (Fail hone wala comparison bhi.)', sig: 'brute_counts(T, P)',
    sol: c`def brute_counts(T, P):
    counts = []
    for i in range(len(T) - len(P) + 1):
        k = 0
        while k < len(P) and T[i + k] == P[k]:
            k += 1
        counts.append(min(k + 1, len(P)))        # k matches and perhaps one failure
        if k == len(P):
            break
    return counts`, gen: TP('ab', 12, 4), ex: ['brute_counts("aabab", "ab") == [2, 2]', 'brute_counts("bbb", "ba") == [2, 2]'] }),
  fn({ en: 'Return the table of the **last occurrence** of each character of the pattern as a dictionary, for example for Boyer–Moore.', hi: 'Pattern ke har character ki **aakhri jagah** ki table dictionary mein return karo, jaise Boyer–Moore ke liye.', sig: 'last_table(P)', one: true, forbid: ['rfind', 'rindex'],
    sol: c`def last_table(P):
    return {ch: i for i, ch in enumerate(P)}        # later places overwrite earlier ones`, ref: c`def last_table(P):
    return {ch: len(P) - 1 - P[::-1].index(ch) for ch in set(P)}`, gen: 'rand_str(R, R.randint(0, 12), "abcde ")', ex: ['last_table("banana") == {"b": 0, "a": 5, "n": 4}'] }),
  fn({ en: '**Boyer–Moore on paper.** Return the list of `(start, comparisons)` for each position of the pattern: compare from the right end; on a mismatch with the text character x at pattern index k move the pattern by max(1, k − last(x)), where last(x) = −1 if x isn\'t in P. Stop at the first full match or when the pattern sticks out.', hi: '**Kaagaz par Boyer–Moore.** Pattern ki har position ke liye `(start, comparisons)` ki list: right sire se compare; pattern index k par text character x se mismatch ho to pattern max(1, k − last(x)) sarkao, x P mein na ho to last(x) = −1. Pehle poore match ya pattern bahar nikalne par ruko.', sig: 'bm_trace(T, P)',
    sol: c`def bm_trace(T, P):
    last = {ch: i for i, ch in enumerate(P)}
    m, start, trace = len(P), 0, []
    while start + m <= len(T):
        k = m - 1
        while k >= 0 and T[start + k] == P[k]:
            k -= 1
        if k < 0:
            trace.append((start, m))
            break
        trace.append((start, m - k))
        start += max(1, k - last.get(T[start + k], -1))
    return trace`, gen: TP('abc', 16, 4), n: 40, ex: ['bm_trace("abacaxbab", "bab") == [(0, 1), (1, 1), (4, 2), (6, 3)]', 'bm_trace("xxxxxx", "ab") == [(0, 1), (2, 1), (4, 1)]'] }),
  fn({ en: '**KMP on paper.** Return `(index of the first match or −1, number of comparisons T[j] == P[k])` (without those for the table). After a mismatch with k > 0 the same text character is compared again with P[f[k − 1]].', hi: '**Kaagaz par KMP.** `(pehle match ka index ya −1, T[j] == P[k] comparisons ki ginti)` return karo (table wale nahi). k > 0 par mismatch ke baad wahi text character P[f[k − 1]] se phir compare hota hai.', sig: 'kmp_count(T, P)',
    sol: `${FAIL}
${c`def kmp_count(T, P):
    f = failure(P)
    j = k = count = 0
    while j < len(T):
        count += 1
        if T[j] == P[k]:
            if k == len(P) - 1:
                return j - k, count
            j, k = j + 1, k + 1
        elif k:
            k = f[k - 1]
        else:
            j += 1
    return -1, count`}`, gen: TP('ab', 16, 5), n: 40, ex: ['kmp_count("aabab", "ab") == (1, 4)', 'kmp_count("aaaa", "ab") == (-1, 7)'] }),
  fn({ en: '**The worst enemy of brute force.** For 1 ≤ m ≤ n return a text of length n and a pattern of length m for which brute force (stopping at the first full match) needs exactly (n − m + 1) · m comparisons, and the pattern does **not** occur if m > 1.', hi: '**Brute force ka sabse bada dushman.** 1 ≤ m ≤ n ke liye n length ka text aur m length ka pattern return karo jin par brute force (pehle poore match par rukne wala) ko bilkul (n − m + 1) · m comparisons lagen, aur m > 1 ho to pattern text mein **na** ho.', sig: 'run(n, m)',
    ...withRun(c`def hardest_case(n, m):
    pass`, c`def hardest_case(n, m):
    if m == 1:
        return "a" * n, "b"
    return "a" * n, "a" * (m - 1) + "b"      # every start fails only at the last character`, c`def run(n, m):
    T, P = hardest_case(n, m)
    count, found = 0, False
    for i in range(n - m + 1):
        k = 0
        while k < m:
            count += 1
            if T[i + k] != P[k]:
                break
            k += 1
        if k == m:
            found = True
            break
    return len(T), len(P), count, found and m > 1`), ref: c`def run(n, m):
    return n, m, (n - m + 1) * m, False`, gen: '(lambda n: (n, R.randint(1, n)))(R.randint(1, 20))', ex: ['run(10, 3) == (10, 3, 24, False)'] }),

  h('Practice: search from the right, count without overlaps', 'Practice: right se search, bina overlap ginti'),
  fn({ en: 'Brute force for the **last** occurrence of P in T (−1 if there is none).', hi: 'T mein P ki **aakhri** jagah brute force se (na ho to −1).', sig: 'rfind_brute(T, P)', forbid: ['rfind', 'rindex', 'find', 'index'],
    sol: c`def rfind_brute(T, P):
    for i in range(len(T) - len(P), -1, -1):
        k = 0
        while k < len(P) and T[i + k] == P[k]:
            k += 1
        if k == len(P):
            return i
    return -1`, ref: c`def rfind_brute(T, P):
    return T.rfind(P)`, gen: TP('ab', 14, 4), ex: ['rfind_brute("abcabc", "bc") == 4', 'rfind_brute("aaa", "b") == -1'] }),
  fn({ en: 'The last occurrence with the idea of **Boyer–Moore**, starting at the right end of the text and jumping to the left: compare the pattern from its **left** end; you need the **first** occurrence of each character in P.', hi: '**Boyer–Moore** ke idea se aakhri jagah: text ke right sire se shuru, left ki taraf koodo; pattern **left** sire se compare karo; P mein har character ki **pehli** jagah chahiye.', sig: 'rfind_boyer(T, P)', forbid: ['rfind', 'rindex', 'find', 'index'],
    sol: c`def rfind_boyer(T, P):
    m, first = len(P), {}
    for i, ch in enumerate(P):
        first.setdefault(ch, i)
    start = len(T) - m
    while start >= 0:
        k = 0
        while k < m and T[start + k] == P[k]:
            k += 1
        if k == m:
            return start
        # bring the first occurrence of this character under it: move to the left
        start -= max(1, first.get(T[start + k], m) - k)
    return -1`, ref: c`def rfind_boyer(T, P):
    return T.rfind(P)`, gen: TP('abc', 18, 4), n: 40, ex: ['rfind_boyer("abacabad", "aba") == 4'] }),
  fn({ en: 'The last occurrence with **KMP** in one pass from left to right: don\'t stop at the first hit; go on with the border. O(n + m).', hi: '**KMP** se aakhri jagah, left se right ek pass: pehle hit par mat ruko; border ke saath aage badho. O(n + m).', sig: 'rfind_kmp(T, P)', forbid: ['rfind', 'rindex', 'find', 'index'], big: '("a" * 60000, "a" * 20000 + "b")', limit: 3,
    sol: `${FAIL}
${c`def rfind_kmp(T, P):
    f, k, last = failure(P), 0, -1
    for j, ch in enumerate(T):
        while k and (k == len(P) or ch != P[k]):
            k = f[k - 1]
        if ch == P[k]:
            k += 1
        if k == len(P):
            last = j - k + 1
    return last`}`, ref: c`def rfind_kmp(T, P):
    return T.rfind(P)`, gen: TP('ab', 16, 4), n: 40, ex: ['rfind_kmp("ababa", "aba") == 2'] }),
  fn({ en: 'Count the **non-overlapping** occurrences like `str.count`, by brute force: after a hit go on behind it.', hi: '`str.count` ki tarah **bina overlap** occurrences brute force se gino: hit ke baad uske peeche se aage.', sig: 'count_brute(T, P)', forbid: ['count', 'find', 'index', 'split', 'replace'],
    sol: c`def count_brute(T, P):
    hits = i = 0
    while i + len(P) <= len(T):
        k = 0
        while k < len(P) and T[i + k] == P[k]:
            k += 1
        if k == len(P):
            hits += 1
            i += len(P)
        else:
            i += 1
    return hits`, ref: c`def count_brute(T, P):
    return T.count(P)`, gen: TP('ab', 16, 3), n: 40, ex: ['count_brute("abababa", "aba") == 2'] }),
  fn({ en: 'The same with **KMP**, O(n + m): what must k become after a hit, so that nothing is used twice?', hi: 'Wahi **KMP** se, O(n + m): hit ke baad k kya hona chahiye taaki kuch do baar use na ho?', sig: 'count_with_kmp(T, P)', forbid: ['find', 'index', 'split', 'replace'], big: '("a" * 60000, "a" * 20000)', limit: 3,
    sol: `${FAIL}
${c`def count_with_kmp(T, P):
    f, k, hits = failure(P), 0, 0
    for ch in T:
        while k and ch != P[k]:
            k = f[k - 1]
        if ch == P[k]:
            k += 1
        if k == len(P):
            hits += 1
            k = 0                       # forget everything: no overlaps
    return hits`}`, ref: c`def count_with_kmp(T, P):
    return T.count(P)`, gen: TP('ab', 16, 3), n: 40, ex: ['count_with_kmp("aaaa", "aa") == 2'] }),
  fn({ en: 'And with the simple **Boyer–Moore**.', hi: 'Aur saade **Boyer–Moore** se.', sig: 'count_with_boyer(T, P)', forbid: ['count', 'find', 'index', 'split', 'replace'],
    sol: c`def count_with_boyer(T, P):
    last = {ch: i for i, ch in enumerate(P)}
    m, start, hits = len(P), 0, 0
    while start + m <= len(T):
        k = m - 1
        while k >= 0 and T[start + k] == P[k]:
            k -= 1
        if k < 0:
            hits += 1
            start += m
        else:
            start += max(1, k - last.get(T[start + k], -1))
    return hits`, ref: c`def count_with_boyer(T, P):
    return T.count(P)`, gen: TP('abc', 18, 3), n: 40, ex: ['count_with_boyer("cabcabcab", "cab") == 3'] }),

  h('Practice: new uses of borders', 'Practice: borders ke naye use'),
  fn({ en: 'Return the longest prefix of P that occurs somewhere in T, in O(n + m).', hi: 'P ka sabse lamba prefix jo T mein kahin aata ho, O(n + m) mein return karo.', sig: 'longest_prefix_inside(T, P)', big: '("ab" * 30000, "ab" * 9000 + "c")', limit: 3,
    sol: `${FAIL}
${c`def longest_prefix_inside(T, P):
    f, k, best = failure(P), 0, 0
    for ch in T:
        while k and ch != P[k]:
            k = f[k - 1]
        if ch == P[k]:
            k += 1
        best = max(best, k)            # k = longest prefix of P that ends here
        if k == len(P):
            return P
    return P[:best]`}`, ref: c`def longest_prefix_inside(T, P):
    for k in range(len(P), -1, -1):
        if P[:k] in T:
            return P[:k]`, gen: TP('ab', 12, 7), n: 40, ex: ['longest_prefix_inside("xabcaby", "abcd") == "abc"', 'longest_prefix_inside("zzz", "ab") == ""'] }),
  fn({ en: 'Return the longest string that is a prefix of X **and** a suffix of Y, O(n + m). (Used when gluing pieces of DNA together.)', hi: 'Sabse lambi string jo X ka prefix **aur** Y ka suffix ho, O(n + m) mein return karo. (DNA ke tukde jodne mein kaam aata hai.)', sig: 'overlap(X, Y)',
    sol: `${FAIL}
${c`def overlap(X, Y):
    if not X:
        return ""
    f, k = failure(X), 0
    for ch in Y:
        while k and (k == len(X) or ch != X[k]):
            k = f[k - 1]
        if ch == X[k]:
            k += 1
    return X[:k]                       # what is matched when Y ends`}`, ref: c`def overlap(X, Y):
    for k in range(min(len(X), len(Y)), -1, -1):
        if Y.endswith(X[:k]):
            return X[:k]`, gen: '(rand_str(R, R.randint(0, 8), "ab"), rand_str(R, R.randint(0, 8), "ab"))', n: 40, ex: ['overlap("gatta", "ccgat") == "gat"', 'overlap("ab", "ba") == "a"'] }),
  fn({ en: 'The text is written around a ring. Does P (1 ≤ m ≤ n) occur in the ring? O(n + m).', hi: 'Text ek ring par likha hai. Kya P (1 ≤ m ≤ n) ring mein aata hai? O(n + m).', sig: 'in_ring(T, P)',
    sol: `${FAIL}
${c`def in_ring(T, P):
    f, k, n = failure(P), 0, len(T)
    for j in range(n + len(P) - 1):              # go on a little beyond the end
        ch = T[j % n]
        while k and ch != P[k]:
            k = f[k - 1]
        if ch == P[k]:
            k += 1
        if k == len(P):
            return True
    return False`}`, ref: c`def in_ring(T, P):
    return P in T + T[:len(P) - 1]`, gen: '(lambda T: (T, rand_str(R, R.randint(1, len(T)), "ab")))(rand_str(R, R.randint(1, 9), "ab"))', n: 40, ex: ['in_ring("catnip", "pca") is True', 'in_ring("catnip", "pc" + "x") is False'] }),
  fn({ en: 'Return the longest **suffix** of T that is a palindrome, in O(n). (Compare with the prefix function of another string.)', hi: 'T ka sabse lamba palindrome **suffix** O(n) mein return karo. (Kisi doosri string ke prefix function se socho.)', sig: 'palindrome_suffix(T)', one: true, big: '"a" * 30000 + "b" + "a" * 30000', limit: 3,
    sol: `${FAIL}
${c`def palindrome_suffix(T):
    if not T:
        return ""
    k = failure(T[::-1] + "\n" + T)[-1]      # a prefix of the reversed text that is a suffix of T
    return T[len(T) - k:]`}`, ref: c`def palindrome_suffix(T):
    for i in range(len(T) + 1):
        if T[i:] == T[i:][::-1]:
            return T[i:]`, gen: 'rand_str(R, R.randint(0, 12), "ab")', ex: ['palindrome_suffix("xyzabcba") == "abcba"', 'palindrome_suffix("ab") == "b"'] }),
  fn({ en: 'Return the longest prefix of T that also occurs somewhere in T read **backwards**, in O(n).', hi: 'T ka sabse lamba prefix jo **ulte** padhe T mein bhi kahin aata ho, O(n) mein return karo.', sig: 'prefix_in_reverse(T)', one: true,
    sol: `${FAIL}
${c`def prefix_in_reverse(T):
    f, k, best = failure(T), 0, 0
    for ch in reversed(T):
        while k and (k == len(T) or ch != T[k]):
            k = f[k - 1]
        if ch == T[k]:
            k += 1
        best = max(best, k)
    return T[:best]`}`, ref: c`def prefix_in_reverse(T):
    r = T[::-1]
    for k in range(len(T), -1, -1):
        if T[:k] in r:
            return T[:k]`, gen: 'rand_str(R, R.randint(0, 12), "ab")', ex: ['prefix_in_reverse("abcxba") == "ab"', 'prefix_in_reverse("aba") == "aba"'] }),
  fn({ en: '**KMP for 0 and 1.** With only two characters a mismatch tells you what the text character **is**. So after a mismatch at P[k] you know the last k + 1 text characters: P[:k] and the complement of P[k]. Use a table that gives directly the length of the longest prefix of P that is a suffix of these k + 1 characters; then every text character is compared exactly **once**. Return the first index of P in T or −1. The helper counts comparisons with text characters (at most n).', hi: '**0 aur 1 ke liye KMP.** Sirf do characters ho to mismatch se pata chal jaata hai text character **kya** hai. P[k] par mismatch ke baad aakhri k + 1 text characters pata hain: P[:k] aur P[k] ka ulta. Aisi table use karo jo seedhe bataye in k + 1 characters ka suffix P ka kitna lamba prefix hai; tab har text character bilkul **ek** baar compare hota hai. T mein P ka pehla index ya −1 return karo. Helper text characters se comparisons ginta hai (zyada se zyada n).', sig: 'run(T, P)',
    ...withRun(c`def binary_search_text(T, P):
    pass`, `${FAIL}
${c`def binary_search_text(T, P):
    f, m = failure(P), len(P)
    after = [0] * m                       # new state after a mismatch in state k
    for k in range(m):
        other = "1" if P[k] == "0" else "0"
        j = f[k - 1] if k else 0          # borders of P[:k], from long to short
        while j and P[j] != other:
            j = f[j - 1]
        after[k] = j + 1 if k and P[j] == other else 0
    k = 0
    for j in range(len(T)):
        if T[j] == P[k]:
            k += 1
            if k == m:
                return j - m + 1
        else:
            k = after[k]
    return -1`}`, `${LETTERS}
${c`
def run(T, P):
    Letter.count = 0
    i = binary_search_text([Letter(ch) for ch in T], P)
    return i, Letter.count <= len(T)`}`), ref: c`def run(T, P):
    return T.find(P), True`, gen: '(rand_str(R, R.randint(0, 20), "01"), rand_str(R, R.randint(1, 5), "01"))', n: 60, ex: ['run("0010011", "0011") == (3, True)'] }),
  fn({ en: '**The good-suffix rule.** When Boyer–Moore fails at P[k], the suffix S = P[k + 1:] did match. The pattern may move until (a) S appears again further left in P with a **different** character in front, or (b) a prefix of P equals a suffix of S. Return the table `move[k]` for k = −1, 0, …, m − 1 as a list of m + 1 numbers (first the move after a **full** match, k = −1): the smallest shift d ≥ 1 such that for all i in k + 1…m − 1: i − d < 0 or P[i − d] == P[i], and (k − d < 0 or P[k − d] != P[k]). A slow O(m³) calculation is fine.', hi: '**Good-suffix rule.** Boyer–Moore P[k] par fail hua to suffix S = P[k + 1:] match ho chuka tha. Pattern tab tak sarak sakta hai jab (a) S P mein aur left mein phir aaye aur aage **alag** character ho, ya (b) P ka prefix S ke suffix ke barabar ho. Table `move[k]`, k = −1, 0, …, m − 1, m + 1 numbers ki list (pehle **poore** match ke baad ka, k = −1): sabse chhota shift d ≥ 1 jisme saare i, k + 1…m − 1 ke liye: i − d < 0 ya P[i − d] == P[i], aur (k − d < 0 ya P[k − d] != P[k]). Dheema O(m³) chalega.', sig: 'good_suffix_moves(P)', one: true,
    sol: c`def good_suffix_moves(P):
    m, moves = len(P), []
    for k in range(-1, m):
        for d in range(1, m + 1):
            fits = all(i < d or P[i - d] == P[i] for i in range(k + 1, m))
            if fits and (k < d or P[k - d] != P[k]):
                moves.append(d)
                break
    return moves`, ref: c`def good_suffix_moves(P):
    m = len(P)
    def ok(k, d):
        for i in range(max(k + 1, d), m):
            if P[i - d] != P[i]:
                return False
        return k - d < 0 or P[k - d] != P[k]
    return [next(d for d in range(1, m + 1) if ok(k, d)) for k in range(-1, m)]`, gen: 'rand_str(R, R.randint(1, 8), "ab")', ex: ['good_suffix_moves("abab") == [2, 2, 2, 4, 1]', 'good_suffix_moves("aaa") == [1, 1, 2, 3]'] }),
  fn({ en: '**Boyer–Moore that is never quadratic.** Combine both rules: move by the maximum of the bad-character move and the good-suffix move (`moves(P)` from the last exercise is given in a fast version). Return the first index of P or −1. For a pattern that doesn\'t occur this needs at most about 3n comparisons; the helper checks ≤ 4n + m.', hi: '**Boyer–Moore jo kabhi quadratic nahi.** Dono rules jodo: bad-character aur good-suffix move ka maximum (pichle exercise ka `moves(P)` tez version mein diya hai). P ka pehla index ya −1 return karo. Jo pattern nahi milta uske liye zyada se zyada lagbhag 3n comparisons; helper ≤ 4n + m jaanchta hai.', sig: 'run(T, P)',
    ...withRun(c`def strong_boyer_moore(T, P):
    pass`, c`def strong_boyer_moore(T, P):
    good = moves(P)
    last = {ch: i for i, ch in enumerate(P)}
    m, start = len(P), 0
    while start + m <= len(T):
        k = m - 1
        while k >= 0 and T[start + k] == P[k]:
            k -= 1
        if k < 0:
            return start
        start += max(good[k + 1], k - last.get(T[start + k], -1))
    return -1`, `${LETTERS}
${c`
def moves(P):
    """moves(P)[k + 1] = good-suffix move after a mismatch at index k."""
    m = len(P)
    out = [0] * (m + 1)
    border = [0] * (m + 1)
    i, j = m, m + 1
    border[i] = j
    while i > 0:
        while j <= m and P[i - 1] != P[j - 1]:
            if out[j] == 0:
                out[j] = j - i
            j = border[j]
        i, j = i - 1, j - 1
        border[i] = j
    j = border[0]
    for i in range(m + 1):
        if out[i] == 0:
            out[i] = j
        if i == j:
            j = border[j]
    return out


def run(T, P):
    Letter.count = 0
    i = strong_boyer_moore([Letter(ch) for ch in T], P)
    return i, Letter.count <= 4 * len(T) + len(P)`}`), ref: c`def run(T, P):
    return T.find(P), True`, gen: `R.choice([${TP('ab', 20, 5)}, ("a" * 200, "b" + "a" * R.randint(5, 30)), ("ab" * 100, "bab" * 5 + "b")])`, n: 40, ex: ['run("abacababb", "babb") == (5, True)', 'run("a" * 300, "b" + "a" * 20) == (-1, True)'] }),

  h('Practice: problems and programs', 'Practice: problems aur programs'),
  fn({ en: 'Index i is beautiful if a occurs in s at i, b occurs in s at some j, and |i − j| ≤ k. Return all beautiful indices in increasing order, O(n).', hi: 'Index i sundar hai agar s mein i par a hai, kisi j par b, aur |i − j| ≤ k. Saare sundar indices badhte kram mein, O(n).', sig: 'beautiful_indices(s, a, b, k)',
    sol: `${FAIL}
${c`def beautiful_indices(s, a, b, k):
    def hits(P):
        f, q, out = failure(P), 0, []
        for j, ch in enumerate(s):
            while q and (q == len(P) or ch != P[q]):
                q = f[q - 1]
            if ch == P[q]:
                q += 1
            if q == len(P):
                out.append(j - q + 1)
        return out

    A, B, j, out = hits(a), hits(b), 0, []
    for i in A:
        while j < len(B) and B[j] < i - k:       # too far to the left for all later i, too
            j += 1
        if j < len(B) and B[j] <= i + k:
            out.append(i)
    return out`}`, ref: c`def beautiful_indices(s, a, b, k):
    A = [i for i in range(len(s)) if s.startswith(a, i)]
    B = [i for i in range(len(s)) if s.startswith(b, i)]
    return [i for i in A if any(abs(i - j) <= k for j in B)]`, gen: '(rand_str(R, R.randint(1, 14), "ab"), rand_str(R, R.randint(1, 2), "ab"), rand_str(R, R.randint(1, 3), "ab"), R.randint(1, 5))', ex: ['beautiful_indices(\'bbabaaaaabbbb\', \'a\', \'a\', 3) == [2, 4, 5, 6, 7, 8]', 'beautiful_indices(\'bbbab\', \'ba\', \'bbb\', 4) == [2]'] }),
  fn({ en: '`pattern` contains 1, 0, −1: a window of len(pattern) + 1 numbers matches if each neighbour pair rises (1), stays equal (0) or falls (−1) accordingly. Count the matching windows in O(n + m).', hi: '`pattern` mein 1, 0, −1: len(pattern) + 1 numbers ki window match karti hai agar har padosi pair waise hi badhe (1), barabar rahe (0) ya ghate (−1). Matching windows O(n + m) mein gino.', sig: 'shape_matches(nums, pattern)',
    sol: `${FAIL}
${c`def shape_matches(nums, pattern):
    moves = [(b > a) - (b < a) for a, b in zip(nums, nums[1:])]
    f, k, hits = failure(pattern), 0, 0
    for x in moves:
        while k and (k == len(pattern) or x != pattern[k]):
            k = f[k - 1]
        if x == pattern[k]:
            k += 1
        hits += k == len(pattern)
    return hits`}`, ref: c`def shape_matches(nums, pattern):
    d = [(b > a) - (b < a) for a, b in zip(nums, nums[1:])]
    m = len(pattern)
    return sum(d[i:i + m] == pattern for i in range(len(d) - m + 1))`, gen: '([R.randint(1, 3) for _ in range(R.randint(2, 14))], [R.choice([-1, 0, 1]) for _ in range(R.randint(1, 3))])', n: 40, ex: ['shape_matches([1, 3, 1, 3, 1, 1, 2, 2, 3, 2, 1, 3, 2], [-1]) == 5', 'shape_matches([1, 1, 3, 2], [1, -1, -1]) == 0'] }),
  prog({ en: '**Borders and periods** (contest classic). Read a word. Line 1: the lengths of all borders in increasing order, without the whole word (or an empty line). Line 2: the lengths of all periods in increasing order: p is a period if the word can be made by repeating its first p letters (the last repetition may be cut); the whole length is always one.', hi: '**Borders aur periods** (contest classic). Ek shabd padho. Line 1: saare borders ki lengths badhte kram mein, poore shabd ke bina (ya khaali line). Line 2: saare periods badhte kram mein: p period hai agar shabd apne pehle p letters dohraakar ban sake (aakhri dohrav kata ho sakta hai); poori length hamesha hai.',
    sol: c`s = input().strip()
f, k = [0] * len(s), 0
for i in range(1, len(s)):
    while k and s[i] != s[k]:
        k = f[k - 1]
    k += s[i] == s[k]
    f[i] = k
borders, k = [], f[-1]
while k:
    borders.append(k)
    k = f[k - 1]
print(*borders[::-1])
print(*[len(s) - b for b in borders], len(s))        # each border leaves a period`, inputs: ['abcababcab', 'xyz'], gen: 'rand_str(R, R.randint(1, 12), "ab")' }),
  prog({ en: '**Turn the ring.** Read t, then t pairs of lines a and b (same length, not empty). One turn moves the first letter of a to its end. Print for each pair the smallest number of turns that makes a equal to b, or `-1`. Words can have 10⁵ letters: search b in a + a with KMP.', hi: '**Ring ghumao.** t, phir t pairs lines a aur b (barabar lambai, khaali nahi) padho. Ek turn mein a ka pehla letter ant mein jaata hai. Har pair ke liye kam se kam kitne turns mein a = b, ya `-1`. Words 10⁵ letters ke ho sakte hain: b ko a + a mein KMP se dhoondho.',
    sol: c`def first_match(text, pat):
    f, k = [0] * len(pat), 0
    for i in range(1, len(pat)):
        while k and pat[i] != pat[k]:
            k = f[k - 1]
        k += pat[i] == pat[k]
        f[i] = k
    k = 0
    for j, ch in enumerate(text):
        while k and ch != pat[k]:
            k = f[k - 1]
        k += ch == pat[k]
        if k == len(pat):
            return j - k + 1
    return -1

for _ in range(int(input())):
    a, b = input().strip(), input().strip()
    print(first_match(a + a, b))`, inputs: ['3\nmitra\ntrami\nabab\nabab\nabc\nacb'], gen: '(lambda t: "\\n".join([str(t)] + [x for _ in range(t) for x in (lambda a, k: (a, a[k:] + a[:k] if R.random() < .7 else rand_str(R, len(a), "ab")))(rand_str(R, R.randint(1, 7), "ab"), R.randint(0, 6))]))(R.randint(1, 5))' }),
);
