// DSA › Tries and text indexes › 4. Compressed tries, suffix tries, suffix arrays. Original lesson for CodeSeekho.
import { c, p, h, tip, warn, ex, quiz, mcq, fn, cls, prog, lesson } from '../kit.js';

const STR = (n, alpha) => `rand_str(R, R.randint(1, ${n}), "${alpha}")`;
const TRIE = (words) => `(lambda f, ws: f(f, ws))(lambda f, ws: {**({"$": True} if "" in ws else {}), **{ch: f(f, [w[1:] for w in ws if w[:1] == ch]) for ch in sorted({w[0] for w in ws if w})}}, ${words})`;

export default lesson('suffix-indexes', 'Compressed tries, suffix tries and suffix arrays', 'Compressed tries, suffix tries aur suffix arrays',
  p(`So far we prepared the **words** and then read a text. Now it is the other way round: the **text is fixed** (a book, a genome with 3 billion letters, the log files of a server) and thousands of patterns come one after another. KMP would read the whole text each time. If we prepare the text **once**, each question costs only about as much as the pattern is long.

The key sentence of this lesson: **every substring is the beginning of a suffix**. "nan" occurs in "banana", because the suffix "nana" begins with it. So an index of all suffixes is an index of all substrings.`,
    `Ab tak hum **shabd** taiyaar karte the aur phir text padhte the. Ab ulta: **text pakka** hai (kitaab, 3 arab letters ka genome, server ki log files) aur hazaaron patterns ek ke baad ek aate hain. KMP har baar poora text padhta. Agar text **ek baar** taiyaar kar lein, to har sawaal lagbhag pattern ki length jitna hi.

Is lesson ka key sentence: **har substring kisi suffix ki shuruaat hai**. "banana" mein "nan" hai, kyunki suffix "nana" isse shuru hota hai. To saare suffixes ka index = saare substrings ka index.`),
  h('Step 1: compress chains', 'Step 1: chains ko dabao'),
  p(`A standard trie has one node per letter, also in long chains without any branch: for the single word *encyclopedia* 12 nodes. A **compressed trie** (also: radix tree, Patricia trie) joins each chain into one edge with a longer label:

\`\`\`
standard:  r-o-m-a-n   and  r-o-m-e        compressed:   rom ─┬─ an
                                                              └─ e
\`\`\`

Rule: a node stays if a word ends there or if it has at least two children (the root always stays). So with n words there are **at most 2n** nodes, however long the words are.

To save memory the label isn't stored as text, but as three numbers **(i, a, b)**: "letters a … b−1 of word i". This way each node needs constant space.`,
    `Standard trie mein har letter ka node hota hai, lambi bina branch wali chains mein bhi: akele shabd *encyclopedia* ke 12 nodes. **Compressed trie** (radix tree, Patricia trie) har chain ko lambe label wali ek edge bana deta hai:

\`\`\`
standard:  r-o-m-a-n   aur  r-o-m-e        compressed:   rom ─┬─ an
                                                              └─ e
\`\`\`

Niyam: node tab rehta hai jab wahan shabd khatam ho ya uske kam se kam do children hon (root hamesha). To n shabdon ke saath **zyada se zyada 2n** nodes, chahe shabd kitne bhi lambe hon.

Memory bachane ke liye label text nahi, teen numbers **(i, a, b)** ke roop mein: "shabd i ke letters a … b−1". Aise har node ko constant jagah.`),
  h('Step 2: put all suffixes into a trie', 'Step 2: saare suffixes trie mein'),
  ex('A suffix trie answers every substring question', 'Suffix trie har substring sawaal ka jawab', c`def suffix_trie(text):
    root = {"#": len(text) + 1}
    for i in range(len(text)):
        node = root
        for ch in text[i:]:
            node = node.setdefault(ch, {"#": 0})
            node["#"] += 1                       # one more suffix passes here
    return root

def count(root, pattern):
    node = root
    for ch in pattern:
        if ch not in node:
            return 0
        node = node[ch]
    return node["#"]

def nodes(node):
    return sum(1 + nodes(child) for ch, child in node.items() if ch != "#")

root = suffix_trie("banana")
for pattern in ["ana", "na", "b", "nab"]:
    print(pattern, count(root, pattern))
print("different substrings of banana:", nodes(root))
print("nodes for a^k b^k, k = 30:", nodes(suffix_trie("a" * 30 + "b" * 30)))`,
    `- The number of suffixes that begin with a pattern = the number of its occurrences.
- Each node (except the root) stands for exactly one **different** substring. So counting nodes counts different substrings.
- The price: 60 letters already need about 1000 nodes, O(n²) in general. The **compressed** suffix trie (= *suffix tree*) has at most 2n nodes, and there are clever O(n) constructions (Ukkonen, McCreight). They are long; in practice the next idea is preferred.`,
    `- Pattern se shuru hone wale suffixes ki ginti = pattern kitni baar aata hai.
- Har node (root ke alawa) theek ek **alag** substring hai. To nodes ginna = alag substrings ginna.
- Keemat: 60 letters ko hi lagbhag 1000 nodes, aam taur par O(n²). **Compressed** suffix trie (= *suffix tree*) mein zyada se zyada 2n nodes, aur use O(n) mein banane ke chatur tareeke hain (Ukkonen, McCreight). Wo lambe hain; asal mein agla idea pasand kiya jaata hai.`),
  h('Step 3: the suffix array', 'Step 3: suffix array'),
  ex('Sort the suffixes, then search by halving', 'Suffixes sort karo, phir binary search', c`text = "banana"
order = sorted(range(len(text)), key=lambda i: text[i:])

print("start  suffix   common with the one above")
last = ""
for i in order:
    s, k = text[i:], 0
    while k < min(len(s), len(last)) and s[k] == last[k]:
        k += 1
    print(f"{i:>5}  {s:<7} {k}")
    last = s

def occurrences(pattern):
    def border(after):                       # first row that is >= the pattern (or > all that begin with it)
        lo, hi = 0, len(order)
        while lo < hi:
            mid = (lo + hi) // 2
            piece = text[order[mid]:order[mid] + len(pattern)]
            if piece < pattern or (after and piece == pattern):
                lo = mid + 1
            else:
                hi = mid
        return lo
    return sorted(order[border(False):border(True)])

print(occurrences("ana"), occurrences("na"), occurrences("x"))`,
    `- The **suffix array** is only a list of n start positions in alphabetical order of the suffixes. All suffixes that begin with the pattern stand together in one block: two binary searches find it, O(m log n).
- The third column is the **LCP array** (longest common prefix with the neighbour above). It tells a lot: its maximum (3) is the length of the longest substring that occurs twice (*ana*), and the number of different substrings is n(n+1)/2 − sum = 21 − 6 = 15.
- Sorting with slices is fine for some thousand letters. For big texts there is **prefix doubling**: sort by the first letter, then by 2, 4, 8, … letters, and each time use the ranks of the round before as keys: O(n log² n).`,
    `- **Suffix array** bas n start positions ki list hai, suffixes ke alphabet kram mein. Pattern se shuru hone wale saare suffixes ek block mein saath hote hain: do binary searches use dhoondh leti hain, O(m log n).
- Teesra column **LCP array** hai (upar wale padosi ke saath longest common prefix). Ye bahut kuch batata hai: iska max (3) = do baar aane wale sabse lambe substring ki length (*ana*), aur alag substrings ki ginti n(n+1)/2 − jod = 21 − 6 = 15.
- Slices se sort karna kuch hazaar letters tak theek. Bade texts ke liye **prefix doubling**: pehle letter se sort, phir 2, 4, 8, … letters se, aur har baar pichhle round ke ranks keys bante hain: O(n log² n).`),
  tip(`Where it is used: \`grep\`-like search in genomes (BWA, Bowtie use the Burrows–Wheeler transform, which comes straight from the suffix array), the compressor *bzip2*, and finding copied passages in documents.`,
    `Kahan kaam aata hai: genomes mein \`grep\` jaisi search (BWA, Bowtie Burrows–Wheeler transform use karte hain jo seedha suffix array se aata hai), *bzip2* compressor, aur documents mein copy kiye hisse dhoondhna.`),
  warn(`A suffix that is the beginning of another one (*a* of *ana*) ends in the **middle** of an edge of the compressed suffix trie. Many programs append a mark such as \`$\` to the text, which is smaller than every letter and occurs nowhere else; then every suffix ends in its own leaf.`,
    `Jo suffix kisi doosre ki shuruaat ho (*ana* ka *a*), wo compressed suffix trie ki edge ke **beech** mein khatam hota hai. Isliye kai programs text ke ant mein \`$\` jaisa nishaan jodte hain, jo har letter se chhota ho aur kahin aur na aaye; tab har suffix apne leaf mein khatam hota hai.`),

  quiz(
    mcq('The words *slow, slower, slowly, sad* are stored in a compressed trie. How many nodes besides the root?', '*slow, slower, slowly, sad* compressed trie mein. Root ke alawa kitne nodes?', ['5', '4', '11', '7'], 0, 's, ad, low, er, ly.', 's, ad, low, er, ly.'),
    mcq('What is the suffix array of "abab" (0-based starts)?', '"abab" ka suffix array (0 se)?', ['[2, 0, 3, 1]', '[0, 2, 1, 3]', '[2, 0, 1, 3]', '[3, 2, 1, 0]'], 0, 'ab < abab < b < bab.', 'ab < abab < b < bab.'),
    mcq('How many different non-empty substrings has "aaaa"?', '"aaaa" mein kitne alag non-empty substrings?', ['4', '10', '16', '5'], 0, 'a, aa, aaa, aaaa.', 'a, aa, aaa, aaaa.'),
    mcq('The letters of a text are all different. What is the LCP array?', 'Text ke saare letters alag hain. LCP array kya hai?', [['all zeros', 'sab zero'], ['1, 2, 3, …', '1, 2, 3, …'], ['all ones', 'sab one']], 0, 'No two suffixes even begin with the same letter.', 'Koi do suffix ek letter se bhi shuru nahi hote.'),
    mcq('Why does a compressed trie have at most 2n nodes for n words?', 'n shabdon ke compressed trie mein 2n se zyada nodes kyun nahi?', [['Every inner node that isn\'t a word has at least two children, and a tree with at most n leaves has fewer than n such nodes', 'Har andar wala node jo shabd nahi, uske kam se kam do children hain, aur n leaves wale tree mein aise nodes n se kam hote hain'], ['Because words are short', 'Kyunki shabd chhote hote hain'], ['Because Python stores small strings only once', 'Kyunki Python chhoti strings ek baar rakhta hai']], 0, 'It is the same argument as for proper binary trees: fewer branchings than leaves.', 'Wahi tark jo proper binary trees mein: branchings leaves se kam.'),
  ),

  h('Practice: compressed tries', 'Practice: compressed tries'),
  fn({ en: '**Compress a trie.** A standard trie is given as nested dictionaries, `"$": True` marks the end of a word. Join every chain: a node (not the root) with exactly one child and no mark disappears. Return the new nested dictionaries, whose keys are strings.', hi: '**Trie compress karo.** Standard trie nested dictionaries mein diya hai, `"$": True` shabd ka ant hai. Har chain jodo: jis node (root nahi) ka theek ek child ho aur nishaan na ho, wo gayab. Naye nested dictionaries return karo jinki keys strings hain.', sig: 'compress_trie(trie)', one: true,
    sol: c`def compress_trie(trie):
    new = {}
    for label, child in trie.items():
        if label == "$":
            new["$"] = True
            continue
        while len(child) == 1 and "$" not in child:       # a chain: swallow the next letter
            (ch, child), = child.items()
            label += ch
        new[label] = compress_trie(child)
    return new`, ref: c`def compress_trie(trie):
    words = []
    def walk(node, t):
        for k, v in node.items():
            if k == "$":
                words.append(t)
            else:
                walk(v, t + k)
    walk(trie, "")
    def build(ws):
        out = {"$": True} if "" in ws else {}
        for ch in {w[0] for w in ws if w}:
            g = [w for w in ws if w[:1] == ch]
            a, b = min(g), max(g)
            k = 0
            while k < min(len(a), len(b)) and a[k] == b[k]:
                k += 1
            out[a[:k]] = build([w[k:] for w in g])
        return out
    return build(words)`, gen: TRIE(`[rand_str(R, R.randint(1, 5), "ab") for _ in range(R.randint(1, 5))]`), ex: ['compress_trie({"r": {"o": {"m": {"e": {"$": True}, "a": {"n": {"$": True}}}}}}) == {"rom": {"e": {"$": True}, "an": {"$": True}}}'] }),
  fn({ en: 'Return the number of nodes (without the root) of the **compressed** trie of the words.', hi: 'Shabdon ke **compressed** trie ke nodes (root ke bina) ki ginti return karo.', sig: 'compact_nodes(words)', one: true,
    sol: c`def compact_nodes(words):
    words = set(words)
    follow = {}                              # beginning -> set of next letters
    for w in words:
        for i in range(1, len(w)):
            follow.setdefault(w[:i], set()).add(w[i])
    branch = {b for b, letters in follow.items() if len(letters) > 1}
    return len(words | branch)`, ref: c`def compact_nodes(words):
    def go(ws, root):
        ws = set(ws)
        kids = {}
        for w in ws:
            if w:
                kids.setdefault(w[0], []).append(w[1:])
        return (not root and ("" in ws or len(kids) > 1)) + sum(go(k, False) for k in kids.values())
    return go(words, True)`, gen: `[rand_str(R, R.randint(1, 5), "abc") for _ in range(R.randint(0, 7))]`, ex: ['compact_nodes(["slow", "slower", "slowly", "sad"]) == 5', 'compact_nodes(["encyclopedia"]) == 1'] }),
  fn({ en: '**Labels as numbers.** For each node of the compressed trie of the (different) words, in alphabetical walk order, return the triple `[i, a, b]`: its label is `words[i][a:b]`, where i is the smallest index of a word that passes through the node or ends there.', hi: '**Labels numbers ke roop mein.** (Alag-alag) shabdon ke compressed trie ke har node ke liye, alphabet walk kram mein, triple `[i, a, b]` return karo: uska label `words[i][a:b]` hai, jahan i us node se guzarne ya khatam hone wale shabd ka sabse chhota index hai.', sig: 'label_triples(words)', one: true,
    sol: c`def label_triples(words):
    out = []

    def visit(group, a):                      # words (indexes) that agree in their first a letters
        kids = {}
        for i in group:
            if len(words[i]) > a:
                kids.setdefault(words[i][a], []).append(i)
        for ch in sorted(kids):
            g = kids[ch]
            b = a + 1
            while all(len(words[i]) > b for i in g) and len({words[i][b] for i in g}) == 1:
                b += 1                        # all of them go on with the same letter
            out.append([g[0], a, b])
            visit(g, b)

    visit(range(len(words)), 0)
    return out`, ref: c`def label_triples(words):
    pre = {w[:k] for w in words for k in range(1, len(w) + 1)}
    keep = sorted(q for q in pre if q in words or len({w[len(q)] for w in words if w.startswith(q) and len(w) > len(q)}) > 1)
    out = []
    for q in keep:
        up = max((len(r) for r in keep if q != r and q.startswith(r)), default=0)
        out.append([min(i for i, w in enumerate(words) if w.startswith(q)), up, len(q)])
    return out`, gen: `sorted({rand_str(R, R.randint(1, 5), "ab") for _ in range(R.randint(1, 6))}, key=lambda w: R.random())`, ex: ['label_triples(["slower", "sad", "slow"]) == [[0, 0, 1], [1, 1, 3], [0, 1, 4], [0, 4, 6]]'] }),
  cls({ name: 'CompactTrie', en: '**A compressed trie that stays compressed.** `CompactTrie(words)`; `add(w)` → True if new (an edge may have to be **split**); `has(w)`; `remove(w)` → True/False (cut off the leaf, and **join** a node that is left with one child and no mark); `draw()` → lines in alphabetical walk order: 2 spaces per level, the label, `*` if a word ends there.', hi: '**Compressed trie jo compressed hi rahe.** `CompactTrie(words)`; `add(w)` → naya ho to True (edge ko **split** karna pad sakta hai); `has(w)`; `remove(w)` → True/False (leaf kaato, aur jis node ka ek hi child bache aur nishaan na ho use **jodo**); `draw()` → alphabet walk kram mein lines: har level 2 spaces, label, wahan shabd khatam ho to `*`.',
    starter: c`class CompactTrie:
    class _Node:
        def __init__(self, label, ends):
            self.label, self.ends, self.kids = label, ends, {}     # kids: first letter -> node

    def __init__(self, words=()):
        self._root = self._Node("", False)
        for w in words:
            self.add(w)
`,
    sol: c`class CompactTrie:
    class _Node:
        def __init__(self, label, ends):
            self.label, self.ends, self.kids = label, ends, {}     # kids: first letter -> node

    def __init__(self, words=()):
        self._root = self._Node("", False)
        for w in words:
            self.add(w)

    def add(self, w):
        node, i = self._root, 0
        while i < len(w):
            kid = node.kids.get(w[i])
            if kid is None:
                node.kids[w[i]] = self._Node(w[i:], True)
                return True
            k = 0
            while k < len(kid.label) and i + k < len(w) and kid.label[k] == w[i + k]:
                k += 1
            if k < len(kid.label):                         # split the edge after k letters
                upper = self._Node(kid.label[:k], False)
                kid.label = kid.label[k:]
                upper.kids[kid.label[0]] = kid
                node.kids[w[i]] = upper
                kid = upper
            node, i = kid, i + k
        new, node.ends = not node.ends, True
        return new

    def _way(self, w):
        way, i = [self._root], 0
        while i < len(w):
            kid = way[-1].kids.get(w[i])
            if kid is None or not w.startswith(kid.label, i):
                return None
            way.append(kid)
            i += len(kid.label)
        return way if way[-1].ends else None

    def has(self, w):
        return self._way(w) is not None

    def _join(self, node):
        if node is not self._root and not node.ends and len(node.kids) == 1:
            (kid,) = node.kids.values()
            node.label += kid.label
            node.ends, node.kids = kid.ends, kid.kids

    def remove(self, w):
        way = self._way(w)
        if way is None:
            return False
        node = way[-1]
        node.ends = False
        if node.kids:
            self._join(node)
        else:
            parent = way[-2]
            del parent.kids[node.label[0]]
            self._join(parent)
        return True

    def draw(self):
        out = []

        def visit(node, depth):
            for ch in sorted(node.kids):
                kid = node.kids[ch]
                out.append("  " * depth + kid.label + "*" * kid.ends)
                visit(kid, depth + 1)

        visit(self._root, 0)
        return out`, ref: c`class CompactTrie:
    def __init__(self, words=()):
        self.s = set(words)
    def add(self, w):
        new = w not in self.s
        self.s.add(w)
        return new
    def has(self, w):
        return w in self.s
    def remove(self, w):
        ok = w in self.s
        self.s.discard(w)
        return ok
    def draw(self):
        s = self.s
        pre = {w[:k] for w in s for k in range(1, len(w) + 1)}
        keep = sorted(q for q in pre if q in s or len({w[len(q)] for w in s if w.startswith(q) and len(w) > len(q)}) > 1)
        out = []
        for q in keep:
            above = [r for r in keep if q != r and q.startswith(r)]
            out.append("  " * len(above) + q[max(map(len, above), default=0):] + "*" * (q in s))
        return out`,
    ops: '[[(["roman", "rome"],), ("draw",), ("add", "rom"), ("draw",), ("add", "road"), ("draw",), ("remove", "rome"), ("remove", "rom"), ("draw",), ("remove", "ro"), ("has", "roman"), ("has", "ro")]]',
    gen: '[([rand_str(R, R.randint(1, 5), "ab") for _ in range(R.randint(0, 4))],)] + [R.choice([("add", rand_str(R, R.randint(1, 5), "ab")), ("remove", rand_str(R, R.randint(1, 4), "ab")), ("remove", rand_str(R, R.randint(1, 3), "ab")), ("has", rand_str(R, R.randint(1, 3), "ab")), ("draw",)]) for _ in range(28)]' }),

  h('Practice: suffix tries', 'Practice: suffix tries'),
  cls({ name: 'SuffixTrie', en: '`SuffixTrie(text)` prepares the text; then `has(p)`, `count(p)` = number of occurrences (overlapping ones count), `first(p)` = smallest start or -1, `letters_after(p)` = sorted string of the different letters that follow an occurrence of p. All of them O(len(p)) up to sorting.', hi: '`SuffixTrie(text)` text taiyaar karta hai; phir `has(p)`, `count(p)` = kitni baar (overlap bhi), `first(p)` = sabse chhota start ya -1, `letters_after(p)` = p ke baad aane wale alag letters ki sorted string. Sorting ke alawa sab O(len(p)).',
    starter: c`class SuffixTrie:
    def __init__(self, text):
        pass

    def has(self, p):
        pass

    def count(self, p):
        pass

    def first(self, p):
        pass

    def letters_after(self, p):
        pass
`,
    sol: c`class SuffixTrie:
    def __init__(self, text):
        self._root = [len(text) + 1, 0, {}]            # [number of suffixes, smallest start, children]
        for i in range(len(text)):
            node = self._root
            for ch in text[i:]:
                node = node[2].setdefault(ch, [0, i, {}])     # created by the longest suffix: smallest i
                node[0] += 1

    def _walk(self, p):
        node = self._root
        for ch in p:
            node = node[2].get(ch)
            if node is None:
                return [0, -1, {}]
        return node

    def has(self, p):
        return self._walk(p)[0] > 0

    def count(self, p):
        return self._walk(p)[0]

    def first(self, p):
        return self._walk(p)[1]

    def letters_after(self, p):
        return "".join(sorted(self._walk(p)[2]))`,
    ops: '[[("mississippi",), ("count", "ss"), ("count", "issi"), ("first", "ssi"), ("letters_after", "i"), ("letters_after", "ippi"), ("has", "mis"), ("has", "sim"), ("first", "x")]]', gen: `[(${STR(10, 'ab')},)] + [(R.choice(["has", "count", "first", "letters_after"]), ${STR(4, 'ab')}) for _ in range(14)]` }),
  fn({ en: 'Count the different non-empty substrings.', hi: 'Alag-alag non-empty substrings gino.', sig: 'different_substrings(s)', one: true,
    sol: c`def different_substrings(s):
    order = sorted(range(len(s)), key=lambda i: s[i:])
    total, last = 0, ""
    for i in order:
        suffix, k = s[i:], 0
        while k < min(len(suffix), len(last)) and suffix[k] == last[k]:
            k += 1
        total += len(suffix) - k           # its beginnings longer than k are new
        last = suffix
    return total`, ref: c`def different_substrings(s):
    return len({s[i:j] for i in range(len(s)) for j in range(i + 1, len(s) + 1)})`, gen: STR(12, 'ab'), ex: ['different_substrings(\'babbabababbb\') == 51', 'different_substrings(\'aaababaababa\') == 49'] }),

  h('Practice: suffix arrays', 'Practice: suffix arrays'),
  fn({ en: '**Prefix doubling.** Return the suffix array of `s` without comparing slices: start with the letters as ranks; in each round sort by the pair (rank of i, rank of i + k), give new ranks, double k; stop when all ranks are different.', hi: '**Prefix doubling.** Slices compare kiye bina `s` ka suffix array return karo: letters ranks se shuru; har round pair (rank of i, rank of i + k) se sort, naye ranks do, k double; saare ranks alag ho jaayein to ruko.', sig: 'suffix_array(s)', one: true,
    sol: c`def suffix_array(s):
    n, k = len(s), 1
    rank = [ord(ch) for ch in s]
    order = list(range(n))
    while True:
        def key(i):
            return rank[i], rank[i + k] if i + k < n else -1

        order.sort(key=key)
        new = [0] * n
        for a, b in zip(order, order[1:]):
            new[b] = new[a] + (key(a) != key(b))
        rank = new
        if rank[order[-1]] == n - 1:         # all different: finished
            return order
        k *= 2`, ref: c`def suffix_array(s):
    return sorted(range(len(s)), key=lambda i: s[i:])`, gen: STR(14, 'ab'), ex: ['suffix_array("banana") == [5, 3, 1, 0, 4, 2]', 'suffix_array("abab") == [2, 0, 3, 1]'] }),
  fn({ en: '**The neighbours\' common length in O(n).** `order` is the suffix array of `s`. Return the list L with L[0] = 0 and L[r] = common beginning of the suffixes in rows r − 1 and r. Trick: go through the suffixes from the longest to the shortest in the **text**; the common length falls by at most 1 from one to the next.', hi: '**Padosiyon ki common length O(n) mein.** `order` `s` ka suffix array hai. List L return karo: L[0] = 0 aur L[r] = rows r − 1 aur r ke suffixes ki common shuruaat. Trick: suffixes ko **text** ke kram mein (sabse lambe se chhote) dekho; common length ek se agle mein zyada se zyada 1 girti hai.', sig: 'common_lengths(s, order)',
    sol: c`def common_lengths(s, order):
    n = len(s)
    row = [0] * n
    for r, i in enumerate(order):
        row[i] = r
    out, k = [0] * n, 0
    for i in range(n):
        if row[i] == 0:
            k = 0
            continue
        j = order[row[i] - 1]                      # the suffix above
        while i + k < n and j + k < n and s[i + k] == s[j + k]:
            k += 1
        out[row[i]] = k
        if k:
            k -= 1                                 # without the first letter still k - 1 in common
    return out`, ref: c`def common_lengths(s, order):
    def common(a, b):
        k = 0
        while k < min(len(a), len(b)) and a[k] == b[k]:
            k += 1
        return k
    return [0] + [common(s[a:], s[b:]) for a, b in zip(order, order[1:])]`, gen: `(lambda s: (s, sorted(range(len(s)), key=lambda i: s[i:])))(${STR(14, 'ab')})`, big: '("a" * 50000, list(range(49999, -1, -1)))', limit: 3, ex: ['common_lengths("banana", [5, 3, 1, 0, 4, 2]) == [0, 1, 3, 0, 0, 2]'] }),
  fn({ en: 'Return the sorted starts of all occurrences of `pattern`, with the suffix array `order` and two binary searches.', hi: 'Suffix array `order` aur do binary searches se `pattern` ke saare starts sorted return karo.', sig: 'find_with_order(text, order, pattern)',
    sol: c`def find_with_order(text, order, pattern):
    m = len(pattern)

    def border(after):
        lo, hi = 0, len(order)
        while lo < hi:
            mid = (lo + hi) // 2
            piece = text[order[mid]:order[mid] + m]
            if piece < pattern or (after and piece == pattern):
                lo = mid + 1
            else:
                hi = mid
        return lo

    return sorted(order[border(False):border(True)])`, ref: c`def find_with_order(text, order, pattern):
    return [i for i in range(len(text) - len(pattern) + 1) if text.startswith(pattern, i)]`, gen: `(lambda s: (s, sorted(range(len(s)), key=lambda i: s[i:]), ${STR(3, 'ab')}))(${STR(12, 'ab')})`, ex: ['find_with_order("banana", [5, 3, 1, 0, 4, 2], "ana") == [1, 3]'] }),
  fn({ en: 'Return the length of the longest substring that occurs at least **k** times (occurrences may overlap); 0 if there is none. In the suffix array the k suffixes stand next to each other. (The usual question has k = 2.)', hi: 'Us sabse lambe substring ki length return karo jo kam se kam **k** baar aaye (overlap chalega); na ho to 0. Suffix array mein wo k suffixes paas-paas hote hain. (Aam sawaal mein k = 2 hota hai.)', sig: 'longest_repeated(s, k)',
    sol: c`def longest_repeated(s, k):
    order = sorted(range(len(s)), key=lambda i: s[i:])
    best = 0
    for r in range(len(order) - k + 1):
        a, b = s[order[r]:], s[order[r + k - 1]:]       # first and last of the block
        m = 0
        while m < min(len(a), len(b)) and a[m] == b[m]:
            m += 1
        best = max(best, m)                             # all rows in between share it, too
    return best`, ref: c`def longest_repeated(s, k):
    from collections import Counter
    for m in range(len(s), 0, -1):
        if max(Counter(s[i:i + m] for i in range(len(s) - m + 1)).values()) >= k:
            return m
    return 0`, gen: `(${STR(14, 'ab')}, R.randint(1, 4))`, ex: ['longest_repeated(\'babbbaabbbabab\', 1) == 14', 'longest_repeated(\'aabbbaabaabbbb\', 4) == 2'] }),
  fn({ en: 'Return the length of the **shortest** substring that occurs exactly once (the whole string always does).', hi: 'Us **sabse chhote** substring ki length return karo jo theek ek baar aata hai (poori string hamesha aisi hai).', sig: 'shortest_unique(s)', one: true,
    sol: c`def shortest_unique(s):
    order = sorted(range(len(s)), key=lambda i: s[i:])

    def common(i, j):
        k = 0
        while i + k < len(s) and j + k < len(s) and s[i + k] == s[j + k]:
            k += 1
        return k

    near = [0] + [common(i, j) for i, j in zip(order, order[1:])] + [0]
    best = len(s)
    for r, i in enumerate(order):
        need = max(near[r], near[r + 1]) + 1          # one letter more than any other suffix shares
        if i + need <= len(s):
            best = min(best, need)
    return best`, ref: c`def shortest_unique(s):
    from collections import Counter
    for m in range(1, len(s) + 1):
        if 1 in Counter(s[i:i + m] for i in range(len(s) - m + 1)).values():
            return m`, gen: STR(14, 'ab'), ex: ['shortest_unique("aabaaabaa") == 3', 'shortest_unique("aaaa") == 4', 'shortest_unique("abca") == 1'] }),
  fn({ en: 'List the different substrings of `s` alphabetically and return the k-th one (k from 1), or `""` if there are fewer. Don\'t build the list: skip whole rows of the suffix array.', hi: '`s` ke alag substrings alphabet kram mein socho aur k-va (k 1 se) return karo, ya kam hon to `""`. List mat banao: suffix array ki poori rows chhodo.', sig: 'kth_substring(s, k)',
    sol: c`def kth_substring(s, k):
    last = ""
    for i in sorted(range(len(s)), key=lambda i: s[i:]):
        suffix, common = s[i:], 0
        while common < min(len(suffix), len(last)) and suffix[common] == last[common]:
            common += 1
        new = len(suffix) - common
        if k <= new:
            return suffix[:common + k]
        k -= new
        last = suffix
    return ""`, ref: c`def kth_substring(s, k):
    all_ = sorted({s[i:j] for i in range(len(s)) for j in range(i + 1, len(s) + 1)})
    return all_[k - 1] if k <= len(all_) else ""`, gen: `(${STR(8, 'abc')}, R.randint(1, 30))`, ex: ['kth_substring("banana", 5) == "anana"', 'kth_substring("aa", 3) == ""'] }),
  fn({ en: 'Return the longest string that is a substring of both `a` and `b` (ties: alphabetically first; none: `""`). Sort the suffixes of both texts **together** and compare neighbours from different texts.', hi: 'Sabse lambi string return karo jo `a` aur `b` dono ka substring ho (barabari: alphabet mein pehli; na ho to `""`). Dono texts ke suffixes **ek saath** sort karo aur alag texts wale padosi compare karo.', sig: 'longest_shared(a, b)',
    sol: c`def longest_shared(a, b):
    rows = sorted([(a[i:], 0) for i in range(len(a))] + [(b[i:], 1) for i in range(len(b))])
    best = ""
    for (x, from_x), (y, from_y) in zip(rows, rows[1:]):
        if from_x == from_y:
            continue
        k = 0
        while k < min(len(x), len(y)) and x[k] == y[k]:
            k += 1
        if k > len(best):                      # rows are sorted, so the first of equal length is the smallest
            best = x[:k]
    return best`, ref: c`def longest_shared(a, b):
    both = {a[i:j] for i in range(len(a)) for j in range(i, len(a) + 1)} & {b[i:j] for i in range(len(b)) for j in range(i, len(b) + 1)}
    return min(both, key=lambda t: (-len(t), t))`, gen: `(${STR(9, 'abc')}, ${STR(9, 'abc')})`, ex: ['longest_shared("raincoat", "coastline") == "coa"', 'longest_shared("abc", "xyz") == ""'] }),
  fn({ en: 'Return the alphabetically **last** substring of `s` in O(n). (It is a suffix. Two pointers: compare the suffixes from i and j letter by letter; the loser can jump over everything that was compared.)', hi: '`s` ka alphabet mein **aakhri** substring O(n) mein return karo. (Wo ek suffix hai. Two pointers: i aur j se suffixes letter by letter compare karo; haarne wala jitna compare hua sab chhalaang sakta hai.)', sig: 'last_substring(s)', one: true,
    sol: c`def last_substring(s):
    i, j, k = 0, 1, 0                      # i: best so far, j: challenger, k: equal letters
    while j + k < len(s):
        if s[i + k] == s[j + k]:
            k += 1
        elif s[i + k] > s[j + k]:
            j, k = j + k + 1, 0
        else:
            i = max(i + k + 1, j)
            j, k = i + 1, 0
    return s[i:]`, ref: c`def last_substring(s):
    return max(s[i:] for i in range(len(s)))`, gen: STR(12, 'ab'), big: '"a" * 100000 + "b"', limit: 3, ex: ['last_substring(\'bbaabaaaaaab\') == \'bbaabaaaaaab\'', 'last_substring(\'bbbbabbabab\') == \'bbbbabbabab\''] }),

  h('Practice: a transform for compression', 'Practice: compression ke liye transform'),
  fn({ en: '**Burrows–Wheeler transform.** Append `$` to `s`, write down all rotations of this text, sort them, and return the last column as a string. (Equal letters come together in groups, so it can be packed well. With the suffix array: the letter **before** each suffix.)', hi: '**Burrows–Wheeler transform.** `s` ke ant mein `$` jodo, is text ke saare rotations likho, sort karo, aur aakhri column string ke roop mein return karo. (Same letters paas-paas aate hain, isliye achha pack hota hai. Suffix array se: har suffix se **pehle** wala letter.)', sig: 'bwt(s)', one: true,
    sol: c`def bwt(s):
    t = s + "$"
    order = sorted(range(len(t)), key=lambda i: t[i:])      # $ < letters: rotations and suffixes sort alike
    return "".join(t[i - 1] for i in order)`, ref: c`def bwt(s):
    t = s + "$"
    return "".join(r[-1] for r in sorted(t[i:] + t[:i] for i in range(len(t))))`, gen: STR(10, 'abn'), ex: ['bwt("banana") == "annb$aa"'] }),
  fn({ en: '**Back again.** `t` is the transform of a text s + `$`. Return s. Observation: the k-th *a* in the last column is the same letter as the k-th *a* in the first (= sorted) column.', hi: '**Wapas.** `t` kisi text s + `$` ka transform hai. s return karo. Baat ye hai: aakhri column ka k-va *a* wahi letter hai jo pehle (= sorted) column ka k-va *a*.', sig: 'unbwt(t)', one: true,
    sol: c`def unbwt(t):
    to_last = sorted(range(len(t)), key=lambda i: t[i])     # stable: row r of the first column = row to_last[r] of the last
    out, r = [], t.index("$")                               # the row that ends with $ begins with s
    for _ in range(len(t) - 1):
        r = to_last[r]                                      # where the first letter of this row stands in the last column
        out.append(t[r])
    return "".join(out)`, ref: c`def unbwt(t):
    rows = [""] * len(t)
    for _ in t:
        rows = sorted(ch + r for ch, r in zip(t, rows))
    return next(r for r in rows if r.endswith("$"))[:-1]`, gen: `(lambda t: "".join(r[-1] for r in sorted(t[i:] + t[:i] for i in range(len(t)))))(${STR(10, 'abn')} + "$")`, ex: ['unbwt("annb$aa") == "banana"'] }),
  prog({ en: '**Two piles of letters.** Read T, then for each case two upper case words: two piles, the first letter on top. Always take the top letter of one pile. Print the alphabetically smallest word that can be formed. (If both top letters are equal, compare the whole rests; a rest that ends counts as larger.)', hi: '**Letters ke do dher.** T padho, phir har case ke do bade letters ke shabd: do dher, pehla letter upar. Hamesha kisi ek dher ka upar wala letter lo. Alphabet mein sabse chhota shabd print karo jo ban sake. (Upar ke letters barabar hon to poore bache hisse compare karo; jo hissa khatam ho jaye wo bada maana jaata hai.)',
    sol: c`for _ in range(int(input())):
    a, b = input().strip() + "~", input().strip() + "~"      # ~ comes after Z
    out = []
    i = j = 0
    while i < len(a) - 1 or j < len(b) - 1:
        if a[i:] < b[j:]:
            out.append(a[i])
            i += 1
        else:
            out.append(b[j])
            j += 1
    print("".join(out))`, inputs: ['2\nMANGO\nKIWI\nBAB\nBAA'], gen: '(lambda n: f"{n}\\n" + "\\n".join(rand_str(R, R.randint(1, 7), "AB") for _ in range(2 * n)))(R.randint(1, 3))' }),
);
