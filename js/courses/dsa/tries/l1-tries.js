// DSA › Tries and text indexes › 1. Tries from zero. Original lesson for CodeSeekho.
import { c, p, h, tip, warn, ex, quiz, mcq, out, fn, cls, prog, lesson } from '../kit.js';

const WORDS = (n = 8, len = 4, alpha = 'abc') => `[rand_str(R, R.randint(1, ${len}), "${alpha}") for _ in range(R.randint(0, ${n}))]`;

export default lesson('tries-text', 'Tries from zero: a tree of letters', 'Tries shuru se: letters ka tree',
  p(`Type "ma" on your phone, and it suggests *make, mango, map*. The phone has 200 000 words in its dictionary. How does it find those with the right beginning so quickly?

It doesn't store the words one after another, but as a **tree of letters**. All words begin at the root. Each edge is a letter. Words with the same beginning **share** the first part of their way:

\`\`\`
root
 ├─ m ─ a ●─ p ●            ● = a word ends here
 │        └─ n ●─ g ─ o ●
 └─ c ─ a ─ t ●             words: ma, map, man, mango, cat
\`\`\`

This is a **trie** (say "try"; from re**trie**val), also called a prefix tree. To look up a word you follow its letters. That takes as many steps as the word has letters, **no matter how many words are stored**.

| | Set of n words | Trie |
|---|---|---|
| is *mango* there? | O(length) | O(length) |
| which words begin with *man*? | O(all words) | O(length + size of the answer) |
| alphabetical list | sort first | walk through the tree |
| memory | each word on its own | common beginnings only once, but one object per letter |`,
    `Phone par "ma" type karo, wo *make, mango, map* sujhaata hai. Phone ki dictionary mein 2,00,000 shabd hain. Sahi shuruaat wale itni jaldi kaise milte hain?

Wo shabdon ko ek ke baad ek nahi, balki **letters ke tree** mein rakhta hai. Saare shabd root se shuru. Har edge ek letter. Same shuruaat wale shabd raaste ka pehla hissa **share** karte hain:

\`\`\`
root
 ├─ m ─ a ●─ p ●            ● = yahan shabd khatam
 │        └─ n ●─ g ─ o ●
 └─ c ─ a ─ t ●             shabd: ma, map, man, mango, cat
\`\`\`

Yahi **trie** hai ("try" bolo; re**trie**val se), ise prefix tree bhi kehte hain. Shabd dhoondhne ke liye uske letters follow karo. Utne hi kadam jitne shabd mein letters, **chahe kitne bhi shabd rakhe hon**.

| | n shabdon ka set | Trie |
|---|---|---|
| kya *mango* hai? | O(length) | O(length) |
| kaunse *man* se shuru? | O(saare shabd) | O(length + jawab ka size) |
| alphabet wali list | pehle sort | tree par chalo |
| memory | har shabd alag | common shuruaat ek baar, par har letter ek object |`),
  h('A trie made of dictionaries', 'Dictionaries se bana trie'),
  ex('Insert, search, suggest', 'Insert, search, suggest', c`END = "$"                                  # a key that is no letter: a word ends here

def insert(root, word):
    node = root
    for ch in word:
        node = node.setdefault(ch, {})     # go down; create the child if it is missing
    node[END] = True

def walk(root, text):
    """The node at the end of the way 'text', or None."""
    node = root
    for ch in text:
        if ch not in node:
            return None
        node = node[ch]
    return node

def words_below(node, prefix):
    if END in node:
        yield prefix
    for ch in sorted(node):
        if ch != END:
            yield from words_below(node[ch], prefix + ch)

root = {}
for w in ["map", "man", "mango", "ma", "cat"]:
    insert(root, w)

print("man:", END in (walk(root, "man") or {}), " mang:", END in (walk(root, "mang") or {}))
print("suggestions for 'man':", list(words_below(walk(root, "man"), "man")))
print("all:", list(words_below(root, "")))
print(root["m"]["a"]["n"])`,
    `- A node is simply a dictionary: letter → child. The whole trie is nested dictionaries.
- "mang" is a way in the tree but **no word**: the mark \`$\` is missing there. Forgetting this mark is the classic beginner's mistake.
- A walk that visits the children in sorted order gives the words alphabetically, without any sorting of whole words.`,
    `- Node bas ek dictionary hai: letter → child. Poora trie nested dictionaries.
- "mang" tree mein raasta hai par **shabd nahi**: wahan nishaan \`$\` nahi. Ye nishaan bhoolna beginners ki classic galti hai.
- Children ko sorted kram mein dekhne wali walk shabd alphabet kram mein deti hai, poore shabd sort kiye bina.`),
  h('Deleting', 'Delete karna'),
  p(`Go to the end of the word and take the mark away. Now the node may be useless: if it has no children, cut it off from its parent; then the parent may be useless as well (no mark, no other child), and so on upwards. Stop at the first node that still carries a mark or another child. O(length of the word · 1) with dictionaries.

Example: delete *mango* from the tree above: o and g disappear, n stays, because *man* ends there.`,
    `Shabd ke ant par jao aur nishaan hatao. Ab node bekaar ho sakta hai: children na ho to use parent se kaato; phir parent bhi bekaar ho sakta hai (nishaan nahi, doosra child nahi), aur aise hi upar. Pehle aise node par ruko jisme nishaan ya doosra child ho. Dictionaries ke saath O(shabd ki length).

Example: upar ke tree se *mango* hatao: o aur g gayab, n rehta hai, kyunki *man* wahan khatam hota hai.`),
  tip(`Store **counters** in the nodes: how many words pass through here, how many end here. Then "how many words start with …" is answered without visiting the subtree.`,
    `Nodes mein **counters** rakho: yahan se kitne shabd guzarte hain, kitne yahan khatam. Tab "kitne shabd … se shuru" subtree dekhe bina mil jaata hai.`),
  warn(`Use an end mark that can't be a letter of your data. With digits or symbols in the words, \`"$"\` could be one of them; then take \`None\` or a separate class with a flag.`,
    `Aisa end mark lo jo data ka letter na ho sake. Shabdon mein digits ya symbols ho to \`"$"\` unme se ho sakta hai; tab \`None\` lo ya flag wali alag class.`),

  quiz(
    mcq('The words *in, inn, into, is, it, item* are stored in a trie. How many nodes besides the root?', '*in, inn, into, is, it, item* trie mein hain. Root ke alawa kitne nodes?', ['9', '17', '6', '12'], 0, 'i, in, inn, int, into, is, it, ite, item.', 'i, in, inn, int, into, is, it, ite, item.'),
    mcq('How long does it take to check a word of length 7 in a trie with a million words?', 'Das lakh shabdon wale trie mein 7 length ka shabd jaanchne mein kitna?', [['About 7 steps', 'Lagbhag 7 kadam'], ['About 20 steps', 'Lagbhag 20 kadam'], ['A million steps', 'Das lakh kadam']], 0, 'Only the length of the word counts.', 'Sirf shabd ki length maayne rakhti hai.'),
    mcq('The number of nodes in a trie is at most…', 'Trie mein nodes zyada se zyada…', [['the total number of letters + 1', 'saare letters ki ginti + 1'], ['the number of words', 'shabdon ki ginti'], ['26', '26']], 0, 'With no common beginnings at all, each letter needs its own node.', 'Koi common shuruaat na ho to har letter ka apna node.'),
    mcq('How can you sort n strings with a trie, and how long does it take?', 'Trie se n strings kaise sort karein, aur kitna time?', [['Insert all, then walk in letter order: O(total number of letters) for a fixed alphabet', 'Sab insert, phir letter kram mein chalo: pakki alphabet ke liye O(kul letters)'], ['It is impossible', 'Asambhav'], ['O(n²)', 'O(n²)']], 0, 'In effect this is a radix sort from the first letter on.', 'Asal mein ye pehle letter se radix sort hai.'),
  ),

  h('Practice: the class', 'Practice: class'),
  cls({ name: 'Trie', en: '`insert(word)`, `search(word)` → is it stored as a word?, `starts_with(prefix)` → does some word begin like this?', hi: '`insert(word)`, `search(word)` → kya shabd ke roop mein rakha hai?, `starts_with(prefix)` → kya koi shabd aise shuru hota hai?',
    starter: c`class Trie:
    def __init__(self):
        pass

    def insert(self, word):
        pass

    def search(self, word):
        pass

    def starts_with(self, prefix):
        pass
`,
    sol: c`class Trie:
    def __init__(self):
        self._root = {}

    def insert(self, word):
        node = self._root
        for ch in word:
            node = node.setdefault(ch, {})
        node[None] = True                     # None is never a letter

    def _walk(self, text):
        node = self._root
        for ch in text:
            node = node.get(ch)
            if node is None:
                return None
        return node

    def search(self, word):
        node = self._walk(word)
        return node is not None and None in node

    def starts_with(self, prefix):
        return self._walk(prefix) is not None`,
    ops: '[[(), (\'starts_with\', \'babb\'), (\'insert\', \'abaa\'), (\'insert\', \'bbbb\'), (\'search\', \'bba\'), (\'search\', \'a\'), (\'insert\', \'a\'), (\'starts_with\', \'a\'), (\'insert\', \'ba\'), (\'starts_with\', \'baba\'), (\'starts_with\', \'ab\'), (\'search\', \'abba\'), (\'insert\', \'bbba\'), (\'starts_with\', \'b\'), (\'insert\', \'b\'), (\'starts_with\', \'a\'), (\'starts_with\', \'b\'), (\'starts_with\', \'bbba\'), (\'starts_with\', \'aaa\'), (\'starts_with\', \'b\'), (\'starts_with\', \'b\'), (\'insert\', \'bbba\'), (\'insert\', \'a\'), (\'starts_with\', \'aab\'), (\'insert\', \'bb\'), (\'insert\', \'b\')]]', gen: '[()] + [R.choice([("insert", rand_str(R, R.randint(1, 4), "ab")), ("search", rand_str(R, R.randint(1, 4), "ab")), ("starts_with", rand_str(R, R.randint(1, 4), "ab"))]) for _ in range(25)]' }),
  cls({ name: 'WordTree', en: '**A complete trie with its own node class.** `WordTree(words)`; `add(w)` → True if new; `has(w)`; `remove(w)` → True/False, deletes all nodes that are no longer needed; `size()` = number of words; `nodes()` = number of nodes without the root (O(1) or by walking); `words(prefix)` → sorted list of all words with this beginning; `longest_match(text)` → the longest stored word that is a prefix of `text`, or `""`.', hi: '**Apni node class wala poora trie.** `WordTree(words)`; `add(w)` → naya ho to True; `has(w)`; `remove(w)` → True/False, bekaar nodes hatata hai; `size()` = shabdon ki ginti; `nodes()` = root ke bina nodes ki ginti; `words(prefix)` → is shuruaat ke saare shabd sorted; `longest_match(text)` → sabse lamba rakha shabd jo `text` ka prefix ho, ya `""`.',
    starter: c`class WordTree:
    class _Node:
        __slots__ = "children", "ends"

        def __init__(self):
            self.children, self.ends = {}, False

    def __init__(self, words=()):
        self._root, self._size, self._nodes = self._Node(), 0, 0
        for w in words:
            self.add(w)
`,
    sol: c`class WordTree:
    class _Node:
        __slots__ = "children", "ends"

        def __init__(self):
            self.children, self.ends = {}, False

    def __init__(self, words=()):
        self._root, self._size, self._nodes = self._Node(), 0, 0
        for w in words:
            self.add(w)

    def add(self, w):
        node = self._root
        for ch in w:
            if ch not in node.children:
                node.children[ch] = self._Node()
                self._nodes += 1
            node = node.children[ch]
        if node.ends:
            return False
        node.ends = True
        self._size += 1
        return True

    def _walk(self, text):
        node = self._root
        for ch in text:
            node = node.children.get(ch)
            if node is None:
                return None
        return node

    def has(self, w):
        node = self._walk(w)
        return node is not None and node.ends

    def remove(self, w):
        way, node = [], self._root
        for ch in w:
            way.append((node, ch))
            node = node.children.get(ch)
            if node is None:
                return False
        if not node.ends:
            return False
        node.ends = False
        self._size -= 1
        while way and not node.children and not node.ends:      # useless: cut it off
            parent, ch = way.pop()
            del parent.children[ch]
            self._nodes -= 1
            node = parent
        return True

    def size(self):
        return self._size

    def nodes(self):
        return self._nodes

    def words(self, prefix):
        out = []

        def visit(node, text):
            if node.ends:
                out.append(text)
            for ch in sorted(node.children):
                visit(node.children[ch], text + ch)

        start = self._walk(prefix)
        if start:
            visit(start, prefix)
        return out

    def longest_match(self, text):
        best, node = 0, self._root
        for i, ch in enumerate(text, 1):
            node = node.children.get(ch)
            if node is None:
                break
            if node.ends:
                best = i
        return text[:best]`,
    ops: '[[(["ma", "map", "man", "mango", "cat"],), ("size",), ("nodes",), ("words", "ma"), ("has", "mang"), ("remove", "mang"), ("remove", "mango"), ("nodes",), ("longest_match", "manila"), ("longest_match", "dog"), ("remove", "man"), ("nodes",), ("add", "ma"), ("words", "")]]',
    gen: `[(${WORDS(6, 4, 'ab')},)] + [R.choice([("add", rand_str(R, R.randint(1, 4), "ab")), ("remove", rand_str(R, R.randint(1, 4), "ab")), ("remove", rand_str(R, R.randint(1, 3), "ab")), ("has", rand_str(R, R.randint(1, 4), "ab")), ("words", rand_str(R, R.randint(0, 2), "ab")), ("nodes",), ("size",), ("longest_match", rand_str(R, 5, "ab"))]) for _ in range(25)]` }),
  cls({ name: 'CountingTrie', en: 'Words may be stored several times. `insert(word)`, `count_equal(word)`, `count_starting(prefix)`, `erase(word)` (removes one copy; it is there). Counters in the nodes; every operation O(length).', hi: 'Shabd kai baar ho sakte hain. `insert(word)`, `count_equal(word)`, `count_starting(prefix)`, `erase(word)` (ek copy hatata hai; hoti hai). Nodes mein counters; har operation O(length).',
    starter: c`class CountingTrie:
    def __init__(self):
        pass

    def insert(self, word):
        pass

    def count_equal(self, word):
        pass

    def count_starting(self, prefix):
        pass

    def erase(self, word):
        pass
`,
    sol: c`class CountingTrie:
    def __init__(self):
        self._root = [0, 0, {}]               # [words through here, words ending here, children]

    def _change(self, word, by):
        node = self._root
        node[0] += by
        for ch in word:
            node = node[2].setdefault(ch, [0, 0, {}])
            node[0] += by
        node[1] += by

    def insert(self, word):
        self._change(word, 1)

    def erase(self, word):
        self._change(word, -1)

    def _walk(self, text):
        node = self._root
        for ch in text:
            node = node[2].get(ch)
            if node is None:
                return [0, 0, {}]
        return node

    def count_equal(self, word):
        return self._walk(word)[1]

    def count_starting(self, prefix):
        return self._walk(prefix)[0]`,
    ops: '[[(), (\'insert\', \'bbb\'), (\'erase\', \'bbb\'), (\'insert\', \'b\'), (\'erase\', \'b\'), (\'insert\', \'bb\'), (\'insert\', \'bbb\'), (\'insert\', \'a\'), (\'insert\', \'ab\'), (\'insert\', \'aaa\'), (\'insert\', \'a\'), (\'insert\', \'bb\'), (\'count_equal\', \'aba\'), (\'count_equal\', \'aab\'), (\'count_starting\', \'aa\'), (\'insert\', \'aaa\'), (\'insert\', \'abb\'), (\'count_starting\', \'ba\'), (\'insert\', \'baa\'), (\'count_starting\', \'aab\'), (\'count_starting\', \'ba\'), (\'count_starting\', \'b\'), (\'insert\', \'b\'), (\'insert\', \'bb\'), (\'erase\', \'abb\'), (\'erase\', \'a\')]]', gen: '(lambda live: [()] + [(lambda r: (live.append(rand_str(R, R.randint(1, 3), "ab")), ("insert", live[-1]))[1] if r < 0.45 or not live else ("erase", live.pop(R.randrange(len(live)))) if r < 0.6 else (R.choice(["count_equal", "count_starting"]), rand_str(R, R.randint(1, 3), "ab")))(R.random()) for _ in range(25)])([])' }),
  cls({ name: 'WordDictionary', en: '`add_word(word)`; `search(pattern)`: `.` stands for any one letter. At a `.` try all children.', hi: '`add_word(word)`; `search(pattern)`: `.` kisi bhi ek letter ke liye. `.` par saare children aazmao.',
    starter: c`class WordDictionary:
    def __init__(self):
        pass

    def add_word(self, word):
        pass

    def search(self, pattern):
        pass
`,
    sol: c`class WordDictionary:
    def __init__(self):
        self._root = {}

    def add_word(self, word):
        node = self._root
        for ch in word:
            node = node.setdefault(ch, {})
        node[None] = True

    def search(self, pattern):
        level = [self._root]                          # all nodes that are possible so far
        for ch in pattern:
            if ch == ".":
                level = [child for node in level for k, child in node.items() if k is not None]
            else:
                level = [node[ch] for node in level if ch in node]
        return any(None in node for node in level)`,
    ops: '[[(), (\'add_word\', \'b\'), (\'add_word\', \'ab\'), (\'add_word\', \'aba\'), (\'add_word\', \'ba\'), (\'search\', \'b.\'), (\'search\', \'.ab\'), (\'search\', \'.b\'), (\'search\', \'b.\'), (\'search\', \'b.\'), (\'search\', \'ba\'), (\'search\', \'..\'), (\'search\', \'.\'), (\'search\', \'.\'), (\'search\', \'.\'), (\'search\', \'ab\'), (\'search\', \'.b.\'), (\'search\', \'a\'), (\'search\', \'.\')]]', gen: '[()] + [("add_word", rand_str(R, R.randint(1, 3), "ab")) for _ in range(4)] + [("search", rand_str(R, R.randint(1, 3), "ab..")) for _ in range(14)]' }),
  cls({ name: 'MapSum', en: '`insert(key, val)` (an existing key gets the new value); `total(prefix)` → sum of the values of all keys with this beginning, O(length).', hi: '`insert(key, val)` (maujood key ko nayi value); `total(prefix)` → is shuruaat wali saari keys ki values ka jod, O(length).',
    starter: c`class MapSum:
    def __init__(self):
        pass

    def insert(self, key, val):
        pass

    def total(self, prefix):
        pass
`,
    sol: c`class MapSum:
    def __init__(self):
        self._value, self._root = {}, [0, {}]

    def insert(self, key, val):
        change = val - self._value.get(key, 0)
        self._value[key] = val
        node = self._root
        node[0] += change
        for ch in key:
            node = node[1].setdefault(ch, [0, {}])
            node[0] += change

    def total(self, prefix):
        node = self._root
        for ch in prefix:
            if ch not in node[1]:
                return 0
            node = node[1][ch]
        return node[0]`,
    ops: '[[(), (\'insert\', \'abb\', 1), (\'total\', \'a\'), (\'insert\', \'a\', 5), (\'insert\', \'aaa\', 5), (\'total\', \'aa\'), (\'total\', \'a\'), (\'total\', \'bba\'), (\'insert\', \'aaa\', 7), (\'total\', \'b\'), (\'insert\', \'aa\', 6), (\'insert\', \'aa\', 5), (\'total\', \'aaa\'), (\'insert\', \'aab\', 3), (\'total\', \'a\'), (\'insert\', \'bba\', 6), (\'insert\', \'aba\', 8), (\'total\', \'a\'), (\'total\', \'bab\'), (\'total\', \'baa\'), (\'insert\', \'b\', 7), (\'insert\', \'baa\', 8), (\'total\', \'aa\')]]', gen: '[()] + [R.choice([("insert", rand_str(R, R.randint(1, 3), "ab"), R.randint(1, 9)), ("total", rand_str(R, R.randint(1, 3), "ab"))]) for _ in range(22)]' }),

  h('Practice: tries by hand', 'Practice: haath se tries'),
  fn({ en: '**Draw a trie.** Return the trie of the words as a list of lines: one line per node except the root, in alphabetical walk order; 2 spaces per level (the first letters have none), then the letter, and `*` if a word ends there.', hi: '**Trie banao.** Shabdon ka trie lines ki list mein return karo: root ke alawa har node ki ek line, alphabet walk kram mein; har level ke 2 spaces (pehle letters ke bina), phir letter, aur wahan shabd khatam ho to `*`.', sig: 'draw_trie(words)', one: true,
    sol: c`def draw_trie(words):
    root = {}
    for w in words:
        node = root
        for ch in w:
            node = node.setdefault(ch, {})
        node[None] = True
    lines = []

    def visit(node, depth):
        for ch in sorted(k for k in node if k is not None):
            lines.append("  " * depth + ch + "*" * (None in node[ch]))
            visit(node[ch], depth + 1)

    visit(root, 0)
    return lines`, ref: c`def draw_trie(words):
    pre = sorted({w[:i] for w in words for i in range(1, len(w) + 1)})
    return ["  " * (len(q) - 1) + q[-1] + ("*" if q in words else "") for q in pre]`, gen: WORDS(7, 4, 'abc'), ex: ['draw_trie(["to", "tea", "ten", "i"]) == ["i*", "t", "  e", "    a*", "    n*", "  o*"]'] }),
  fn({ en: 'Return the number of nodes (without the root) of the trie of these words **without** building the trie: sort the words and look at the common beginning of neighbours.', hi: 'In shabdon ke trie ke nodes (root ke bina) ki ginti trie **banaye bina** return karo: shabd sort karo aur padosiyon ki common shuruaat dekho.', sig: 'trie_nodes(words)', one: true,
    sol: c`def trie_nodes(words):
    total, last = 0, ""
    for w in sorted(words):
        k = 0
        while k < min(len(w), len(last)) and w[k] == last[k]:
            k += 1
        total += len(w) - k            # only the letters behind the common beginning are new
        last = w
    return total`, ref: c`def trie_nodes(words):
    return len({w[:i] for w in words for i in range(1, len(w) + 1)})`, gen: WORDS(9, 5, 'ab'), ex: ['trie_nodes(["in", "inn", "into", "is", "it", "item"]) == 9'] }),
  fn({ en: 'Sort the strings (repetitions possible) with a trie; no `sorted` for whole strings (you may sort the letters of one node). Upper and lower case letters possible.', hi: 'Strings (repetition sambhav) trie se sort karo; poori strings par `sorted` nahi (ek node ke letters sort kar sakte ho). Chhote-bade letters sambhav.', sig: 'trie_sort(words)', one: true,
    sol: c`def trie_sort(words):
    root = [0, {}]                              # [how often a word ends here, children]
    for w in words:
        node = root
        for ch in w:
            node = node[1].setdefault(ch, [0, {}])
        node[0] += 1
    out = []

    def visit(node, text):
        out.extend([text] * node[0])
        for ch in sorted(node[1]):
            visit(node[1][ch], text + ch)

    visit(root, "")
    return out`, ref: c`def trie_sort(words):
    return sorted(words)`, gen: WORDS(10, 4, 'abAB'), ex: ['trie_sort(["bat", "ball", "a", "bat"]) == ["a", "ball", "bat", "bat"]'] }),
  fn({ en: 'Replace each word of the sentence by the **shortest** root from `roots` that is a prefix of it (if there is one).', hi: 'Sentence ke har shabd ko `roots` ke sabse **chhote** root se badlo jo uska prefix ho (ho to).', sig: 'replace_words(roots, sentence)',
    sol: c`def replace_words(roots, sentence):
    trie = {}
    for r in roots:
        node = trie
        for ch in r:
            node = node.setdefault(ch, {})
        node[None] = r

    def short(word):
        node = trie
        for ch in word:
            if ch not in node:
                return word
            node = node[ch]
            if None in node:
                return node[None]
        return word

    return " ".join(map(short, sentence.split()))`, ref: c`def replace_words(roots, sentence):
    return " ".join(min((r for r in roots if w.startswith(r)), key=len, default=w) for w in sentence.split())`, gen: `(${WORDS(4, 3, 'ab')}, " ".join(rand_str(R, R.randint(1, 5), "ab") for _ in range(4)))`, ex: ['replace_words([], \'baab bbba babaa aab\') == \'baab bbba babaa aab\'', 'replace_words([], \'b b bb baa\') == \'b b bb baa\''] }),
  fn({ en: 'Return the longest word that can be built one letter at a time so that every beginning is in the list, too (ties: alphabetically first; none: `""`).', hi: 'Sabse lamba shabd jo ek-ek letter jodkar ban sake aur har shuruaat bhi list mein ho (barabari: alphabet mein pehla; na ho to `""`).', sig: 'longest_buildable(words)', one: true,
    sol: c`def longest_buildable(words):
    trie = {None: ""}
    for w in words:
        node = trie
        for ch in w:
            node = node.setdefault(ch, {})
        node[None] = w
    best, stack = "", [trie]
    while stack:
        node = stack.pop()
        w = node[None]
        if len(w) > len(best) or (len(w) == len(best) and w < best):
            best = w
        stack += [child for ch, child in node.items() if ch is not None and None in child]   # only through words
    return best`, ref: c`def longest_buildable(words):
    s = set(words)
    ok = [w for w in words if all(w[:i] in s for i in range(1, len(w)))]
    return min(ok, key=lambda w: (-len(w), w), default="")`, gen: WORDS(10, 4, 'ab'), ex: ['longest_buildable([\'a\', \'ba\', \'ba\', \'baaa\', \'ab\', \'bb\', \'b\']) == \'ab\'', 'longest_buildable([\'a\', \'a\', \'aabb\', \'b\']) == \'a\''] }),
  fn({ en: 'After each typed letter of `word` return up to three products (alphabetical) that begin with what has been typed.', hi: '`word` ke har type kiye letter ke baad alphabet kram mein teen tak products return karo jo ab tak ke text se shuru hon.', sig: 'suggest(products, word)',
    sol: c`def suggest(products, word):
    trie = {}
    for item in sorted(products):
        node = trie
        for ch in item:
            node = node.setdefault(ch, {None: []})
            if len(node[None]) < 3:
                node[None].append(item)              # the best three are stored right here
    out, node = [], trie
    for ch in word:
        node = node.get(ch, {})
        out.append(node.get(None, []))
    return out`, ref: c`def suggest(products, word):
    return [sorted(q for q in products if q.startswith(word[:i]))[:3] for i in range(1, len(word) + 1)]`, gen: `(list(set(${WORDS(10, 4, 'ab')})), rand_str(R, R.randint(1, 4), "ab"))`, ex: ['suggest([\'ab\', \'bbaa\', \'a\', \'abb\'], \'ba\') == [[\'bbaa\'], []]', 'suggest([], \'baab\') == [[], [], [], []]'] }),
  cls({ name: 'Autocomplete', en: '`Autocomplete(sentences, times)`: old searches with their counts. `type(ch)`: for a normal character return the top 3 old sentences that begin with the text typed so far (more frequent first; ties alphabetical); `#` ends the input: the typed sentence is stored (count + 1), return `[]`, and typing starts again.', hi: '`Autocomplete(sentences, times)`: purani searches aur ginti. `type(ch)`: aam character par ab tak type kiye text se shuru hone wale top 3 purane sentences (zyada baar pehle; barabari alphabet); `#` par input khatam: type kiya sentence store (count + 1), `[]` return, phir naye sire se.',
    starter: c`class Autocomplete:
    def __init__(self, sentences, times):
        pass

    def type(self, ch):
        pass
`,
    sol: c`class Autocomplete:
    def __init__(self, sentences, times):
        self._root, self._count, self._typed, self._node = {}, {}, "", None
        for s, n in zip(sentences, times):
            self._store(s, n)
        self._node = self._root

    def _store(self, s, n):
        self._count[s] = self._count.get(s, 0) + n
        node = self._root
        for ch in s:
            node = node.setdefault(ch, {None: set()})
            node[None].add(s)                       # every node knows the sentences below it

    def type(self, ch):
        if ch == "#":
            self._store(self._typed, 1)
            self._typed, self._node = "", self._root
            return []
        self._typed += ch
        self._node = self._node.get(ch, {}) if self._node else {}
        return sorted(self._node.get(None, ()), key=lambda s: (-self._count[s], s))[:3]`,
    ops: '[[([\'aaa \', \' \', \'aab\', \' b\'], [4, 3, 1, 2, 3]), (\'type\', \'b\'), (\'type\', \'#\'), (\'type\', \'b\'), (\'type\', \'a\'), (\'type\', \'#\'), (\'type\', \'a\'), (\'type\', \'#\'), (\'type\', \' \'), (\'type\', \'#\'), (\'type\', \'a\'), (\'type\', \'#\')]]', gen: '[([w for w in {rand_str(R, R.randint(1, 4), "ab ") for _ in range(5)}], [R.randint(1, 4) for _ in range(5)])] + [("type", ch) for _ in range(5) for ch in rand_str(R, R.randint(1, 4), "ab ") + "#"]' }),
  prog({ en: '**Phone book search.** Read n, then n commands: `add name` or `find part`. For each `find` print how many names begin with `part`.', hi: '**Phone book mein search.** n padho, phir n commands: `add name` ya `find part`. Har `find` par print karo kitne naam `part` se shuru hote hain.',
    sol: c`count = {}                                  # every beginning -> number of names: a flat trie
for _ in range(int(input())):
    command, text = input().split()
    if command == "add":
        for i in range(1, len(text) + 1):
            count[text[:i]] = count.get(text[:i], 0) + 1
    else:
        print(count.get(text, 0))`, inputs: ['5\nadd tara\nadd tarun\nadd om\nfind tar\nfind on'], gen: '(lambda n: f"{n}\\n" + "\\n".join(R.choice(["add", "find"]) + " " + rand_str(R, R.randint(1, 4), "ab") for _ in range(n)))(R.randint(1, 14))' }),
  prog({ en: '**No word starts another.** Read n and n words. Go through them in order and print `BAD SET` and on the next line the first word that is a prefix of an earlier word or has an earlier word as prefix (equal words count). If there is none, print `GOOD SET`.', hi: '**Koi shabd doosre ki shuruaat nahi.** n aur n shabd padho. Kram se jao aur `BAD SET` print karo, agli line mein pehla shabd jo kisi pehle wale ka prefix ho ya jiska koi pehla wala prefix ho (barabar bhi). Aisa na ho to `GOOD SET`.',
    sol: c`trie, bad = {}, None
for _ in range(int(input())):
    word = input().strip()
    if bad is not None:
        continue
    node, new = trie, False
    for ch in word:
        if None in node:                      # an earlier word ends on our way
            bad = word
        if ch not in node:
            node[ch], new = {}, True
        node = node[ch]
    if not new:                               # we created nothing: an earlier word goes on from here
        bad = word
    node[None] = True
if bad is None:
    print("GOOD SET")
else:
    print("BAD SET")
    print(bad)`, inputs: ['4\nroti\nrote\nrotibox\nro', '3\nab\nbc\ncd'], gen: '(lambda n: f"{n}\\n" + "\\n".join(rand_str(R, R.randint(1, 4), "abc") for _ in range(n)))(R.randint(1, 5))' }),
);
