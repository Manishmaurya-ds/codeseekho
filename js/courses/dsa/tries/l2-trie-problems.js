// DSA › Tries and text indexes › 2. Trie problems. Original lesson for CodeSeekho.
import { c, p, h, tip, warn, ex, quiz, mcq, fn, cls, lesson } from '../kit.js';

const SET = (n, len, alpha) => `sorted({rand_str(R, R.randint(1, ${len}), "${alpha}") for _ in range(R.randint(1, ${n}))}, key=lambda w: R.random())`;

export default lesson('trie-problems', 'Trie problems: many words at once', 'Trie problems: ek saath bahut shabd',
  p(`When should you think of a trie? Whenever **many words** are compared with something **letter by letter**, and the words share beginnings. The trie does the common part only once.

| Signal in the question | How the trie is used |
|---|---|
| "all words of this list in the grid / text" | walk in the grid and in the trie **at the same time** |
| "cut the text into words of the list" | start a walk at each position; every end mark is a possible cut |
| "is some word a suffix of what came so far?" | store the words **backwards** |
| "one letter may differ" | walk with a budget of changes |
| paths like \`/home/user/docs\` | a trie whose "letters" are whole folder names |
| score of all prefixes | a counter in every node |`,
    `Trie ka khayal kab aaye? Jab **bahut saare shabd** kisi cheez se **letter by letter** compare hon, aur shabdon ki shuruaat common ho. Trie common hissa sirf ek baar karta hai.

| Sawaal mein ishaara | Trie kaise |
|---|---|
| "is list ke saare shabd grid / text mein" | grid aur trie mein **ek saath** chalo |
| "text ko list ke shabdon mein kaato" | har jagah se walk; har end mark ek mumkin cut |
| "ab tak ke text ka koi suffix shabd hai?" | shabd **ulte** rakho |
| "ek letter alag ho sakta hai" | changes ke budget ke saath chalo |
| \`/home/user/docs\` jaise paths | trie jiske "letters" poore folder naam hain |
| saare prefixes ka score | har node mein counter |`),
  h('Two walks at the same time', 'Ek saath do walks'),
  ex('All dictionary words that begin at position i', 'Position i se shuru hone wale saare dictionary shabd', c`def build(words):
    root = {}
    for w in words:
        node = root
        for ch in w:
            node = node.setdefault(ch, {})
        node["$"] = w
    return root

text = "thecatalog"
trie = build(["the", "cat", "cats", "catalog", "log", "at", "a"])
steps = 0
for i in range(len(text)):
    node, found = trie, []
    for j in range(i, len(text)):
        steps += 1
        if text[j] not in node:           # no word goes on like this: stop at once
            break
        node = node[text[j]]
        if "$" in node:
            found.append(node["$"])
    print(i, text[i], found)
print("letters looked at:", steps, " all substrings:", len(text) * (len(text) + 1) // 2)`,
    `- From each start we follow the text **and** the trie together. As soon as the trie has no such child, no word of the whole list can match from here: we stop for all words at once.
- With a set of words you would have to build every substring \`text[i:j]\`: 55 substrings here, most of them senseless.
- Position 3 finds *cat* and *catalog* in the same walk.`,
    `- Har shuruaat se hum text **aur** trie dono saath follow karte hain. Jaise hi trie mein aisa child na ho, poori list ka koi shabd yahan se match nahi ho sakta: sabke liye ek saath ruk jaate hain.
- Shabdon ke set ke saath har substring \`text[i:j]\` banani padti: yahan 55, zyadatar bekaar.
- Position 3 *cat* aur *catalog* ek hi walk mein paata hai.`),
  h('Words in a letter grid', 'Letters ke grid mein shabd'),
  p(`Given a grid of letters and 1000 words, which words can be spelled by moving to neighbour cells, no cell twice? Searching each word on its own means 1000 searches over the grid. With a trie one search is enough: start in each cell and go only where the trie has a child. Two improvements make it really fast:

- When a word is found, **remove its end mark** (so it isn't reported twice).
- When a node has become empty, **cut it off**. The trie shrinks, and later walks stop earlier.`,
    `Letters ka grid aur 1000 shabd: kaunse shabd padosi cells mein chalkar ban sakte hain, koi cell do baar nahi? Har shabd alag dhoondhna matlab grid par 1000 searches. Trie ke saath ek search kaafi: har cell se shuru karo aur wahi jao jahan trie mein child hai. Do sudhaar ise sach mein tez karte hain:

- Shabd mil jaye to uska **end mark hatao** (do baar report na ho).
- Node khaali ho jaye to **kaat do**. Trie chhota hota hai aur baad ki walks jaldi rukti hain.`),
  warn(`A trie is not always the best tool. For "is this whole word in the list?" a set is simpler and faster. Take the trie when you gain from **stopping early** or from **shared beginnings**.`,
    `Trie hamesha sabse achha tool nahi. "Kya ye poora shabd list mein hai?" ke liye set aasaan aur tez hai. Trie tab lo jab **jaldi rukne** ya **common shuruaat** se fayda ho.`),

  quiz(
    mcq('A stream delivers letters; after each letter you must say whether some word of a list ends here. How do you store the words?', 'Stream letters deta hai; har letter ke baad batao kya list ka koi shabd yahan khatam hota hai. Shabd kaise rakhoge?', [['Reversed in a trie, and walk backwards from the newest letter', 'Ulte trie mein, aur naye letter se peeche chalo'], ['Sorted by length', 'Length se sorted'], ['In a heap', 'Heap mein']], 0, 'The end of the stream is the beginning of the reversed word.', 'Stream ka ant ulte shabd ki shuruaat hai.'),
    mcq('How long does cutting a text of length n into dictionary words (longest word L) take with DP and a trie?', 'DP aur trie se n length ka text dictionary shabdon (sabse lamba L) mein kaatne mein kitna?', ['O(n · L)', 'O(n!)', 'O(L²)', 'O(log n)'], 0, 'From each of the n positions a walk of at most L letters.', 'Har n position se zyada se zyada L letters ki walk.'),
    mcq('Why does deleting found words speed up the grid search?', 'Mile hue shabd hatane se grid search kyun tez hoti hai?', [['Walks towards words that are already found are not repeated', 'Pehle mil chuke shabdon ki taraf walks dobara nahi hoti'], ['Dictionaries sort themselves', 'Dictionaries khud sort hoti hain'], ['The grid gets smaller', 'Grid chhota hota hai']], 0, 'An empty branch is cut off.', 'Khaali branch kaat di jaati hai.'),
  ),

  h('Practice: text and lists of words', 'Practice: text aur shabdon ki list'),
  fn({ en: 'Return all pairs `[i, j]` (sorted) with `text[i..j]` in `words`.', hi: 'Saare pairs `[i, j]` (sorted) return karo jinme `text[i..j]` `words` mein ho.', sig: 'index_pairs(text, words)',
    sol: c`def index_pairs(text, words):
    trie = {}
    for w in words:
        node = trie
        for ch in w:
            node = node.setdefault(ch, {})
        node[None] = True
    out = []
    for i in range(len(text)):
        node = trie
        for j in range(i, len(text)):
            node = node.get(text[j])
            if node is None:
                break
            if None in node:
                out.append([i, j])
    return out`, ref: c`def index_pairs(text, words):
    return [[i, j] for i in range(len(text)) for j in range(i, len(text)) if text[i:j + 1] in words]`, gen: `(rand_str(R, R.randint(1, 9), "ab"), ${SET(5, 3, 'ab')})`, ex: ['index_pairs(\'baabaa\', [\'aaa\', \'abb\', \'aa\']) == [[1, 2], [4, 5]]', 'index_pairs(\'ba\', [\'aba\', \'a\']) == [[1, 1]]'] }),
  fn({ en: 'The score of a string is the number of words that begin with it. Return for each word the sum of the scores of all its non-empty prefixes.', hi: 'String ka score = us se shuru hone wale shabdon ki ginti. Har shabd ke liye uske saare non-empty prefixes ke scores ka jod return karo.', sig: 'prefix_scores(words)', one: true,
    sol: c`def prefix_scores(words):
    trie = {}
    for w in words:
        node = trie
        for ch in w:
            node = node.setdefault(ch, {None: 0})
            node[None] += 1                    # one more word passes through here
    out = []
    for w in words:
        node, total = trie, 0
        for ch in w:
            node = node[ch]
            total += node[None]
        out.append(total)
    return out`, ref: c`def prefix_scores(words):
    return [sum(v.startswith(w[:i]) for i in range(1, len(w) + 1) for v in words) for w in words]`, gen: `[rand_str(R, R.randint(1, 5), "ab") for _ in range(R.randint(1, 8))]`, ex: ['prefix_scores([\'aaba\', \'baaa\', \'baba\', \'abaab\']) == [5, 6, 6, 6]', 'prefix_scores([\'aaa\', \'a\', \'b\']) == [4, 2, 1]'] }),
  fn({ en: 'Return the length of the longest common beginning (in digits) of a number of `a` and a number of `b` (0 if none).', hi: '`a` ki kisi sankhya aur `b` ki kisi sankhya ki sabse lambi common shuruaat (digits mein) ki length return karo (na ho to 0).', sig: 'longest_common_start(a, b)',
    sol: c`def longest_common_start(a, b):
    trie, best = {}, 0
    for x in a:
        node = trie
        for d in str(x):
            node = node.setdefault(d, {})
    for y in b:
        node = trie
        for depth, d in enumerate(str(y), 1):
            if d not in node:
                break
            node = node[d]
            best = max(best, depth)
    return best`, ref: c`def longest_common_start(a, b):
    pa = {str(x)[:i] for x in a for i in range(1, len(str(x)) + 1)}
    return max((i for y in b for i in range(1, len(str(y)) + 1) if str(y)[:i] in pa), default=0)`, gen: '([R.choice([R.randint(1, 9), R.randint(10, 40), R.randint(100, 400)]) for _ in range(R.randint(1, 5))], [R.choice([R.randint(1, 9), R.randint(10, 40), R.randint(100, 400)]) for _ in range(R.randint(1, 5))])', ex: ['longest_common_start([6, 176, 22, 27, 37], [187, 5, 272, 17, 2]) == 2', 'longest_common_start([36, 25], [394, 109, 218]) == 1'] }),
  fn({ en: 'Words are packed into one text in which each word is followed by `#`; a word that is a **suffix** of another one needs no place of its own: `["time", "me", "bell"]` → `"time#bell#"`, 10. Return the smallest length.', hi: 'Shabd ek text mein pack hote hain, har shabd ke baad `#`; jo shabd kisi doosre ka **suffix** hai use alag jagah nahi chahiye: `["time", "me", "bell"]` → `"time#bell#"`, 10. Sabse chhoti length return karo.', sig: 'packed_length(words)', one: true,
    sol: c`def packed_length(words):
    trie, ends = {}, []
    for w in set(words):
        node = trie
        for ch in reversed(w):                 # suffixes become prefixes
            node = node.setdefault(ch, {})
        ends.append((node, len(w) + 1))
    return sum(size for node, size in ends if not node)      # only leaves count`, ref: c`def packed_length(words):
    s = set(words)
    return sum(len(w) + 1 for w in s if not any(v != w and v.endswith(w) for v in s))`, gen: `[rand_str(R, R.randint(1, 4), "ab") for _ in range(R.randint(1, 8))]`, ex: ['packed_length([\'baaa\', \'abba\', \'abba\', \'abb\', \'ab\', \'aaa\']) == 17', 'packed_length([\'bba\', \'a\', \'bbbb\', \'a\']) == 9'] }),
  fn({ en: 'Count the pairs i < j where `words[i]` is a prefix **and** a suffix of `words[j]`. Up to 2000 words of length 200. Hint in the box.', hi: 'Aise pairs i < j gino jinme `words[i]` `words[j]` ka prefix **aur** suffix dono ho. 200 length ke 2000 shabd tak. Hint box mein.', sig: 'border_pairs(words)', one: true, hint: ['Use a trie whose "letters" are pairs: (k-th letter from the front, k-th letter from the back).', 'Aisa trie lo jiske "letters" pairs hon: (aage se k-va letter, peeche se k-va letter).'],
    sol: c`def border_pairs(words):
    trie, count = {None: 0}, 0
    for w in words:
        node = trie
        for pair in zip(w, reversed(w)):
            node = node.setdefault(pair, {None: 0})
            count += node[None]                # earlier words that end exactly here
        node[None] += 1
    return count`, ref: c`def border_pairs(words):
    return sum(words[j].startswith(words[i]) and words[j].endswith(words[i]) for j in range(len(words)) for i in range(j))`, gen: `[rand_str(R, R.randint(1, 5), "ab") for _ in range(R.randint(1, 9))]`, big: '["ab" * 100] * 2000', limit: 4, ex: ['border_pairs([\'baaab\', \'b\', \'ababb\', \'bb\', \'abbaa\', \'bab\']) == 2', 'border_pairs([\'abaa\', \'baab\', \'baaaa\']) == 0'] }),
  fn({ en: 'For each query return the index of the word with the longest common **suffix** with it. Ties: the shorter word, then the smaller index. (Every word has at least the empty suffix in common.)', hi: 'Har query ke liye us shabd ka index return karo jiska common **suffix** sabse lamba ho. Barabari: chhota shabd, phir chhota index. (Khaali suffix to har shabd mein common hai.)', sig: 'suffix_queries(words, queries)',
    sol: c`def suffix_queries(words, queries):
    trie = {}

    def better(node, i):
        old = node.get(None)
        if old is None or len(words[i]) < len(words[old]):
            node[None] = i

    for i, w in enumerate(words):
        node = trie
        better(node, i)
        for ch in reversed(w):
            node = node.setdefault(ch, {})
            better(node, i)                    # the best word of every subtree is stored in its top node
    out = []
    for q in queries:
        node = trie
        for ch in reversed(q):
            if ch not in node:
                break
            node = node[ch]
        out.append(node[None])
    return out`, ref: c`def suffix_queries(words, queries):
    def common(a, b):
        k = 0
        while k < min(len(a), len(b)) and a[-1 - k] == b[-1 - k]:
            k += 1
        return k
    return [min(range(len(words)), key=lambda i: (-common(words[i], q), len(words[i]), i)) for q in queries]`, gen: `([rand_str(R, R.randint(1, 4), "ab") for _ in range(R.randint(1, 6))], [rand_str(R, R.randint(1, 5), "ab") for _ in range(4)])`, ex: ['suffix_queries([\'aaba\'], [\'a\', \'a\', \'a\', \'aaabb\']) == [0, 0, 0, 0]', 'suffix_queries([\'a\', \'ab\'], [\'bbb\', \'b\', \'b\', \'b\']) == [1, 1, 1, 1]'] }),
  cls({ name: 'StreamChecker', en: '`StreamChecker(words)`; `query(letter)` adds a letter to the stream and returns whether some word is a suffix of the stream now.', hi: '`StreamChecker(words)`; `query(letter)` stream mein letter jodta hai aur batata hai kya koi shabd ab stream ka suffix hai.',
    starter: c`class StreamChecker:
    def __init__(self, words):
        pass

    def query(self, letter):
        pass
`,
    sol: c`from collections import deque

class StreamChecker:
    def __init__(self, words):
        self._trie = {}
        for w in words:
            node = self._trie
            for ch in reversed(w):
                node = node.setdefault(ch, {})
            node[None] = True
        self._last = deque(maxlen=max(map(len, words)))       # older letters can never matter

    def query(self, letter):
        self._last.appendleft(letter)
        node = self._trie
        for ch in self._last:
            node = node.get(ch)
            if node is None:
                return False
            if None in node:
                return True
        return False`,
    ops: '[[([\'aa\', \'ba\', \'bbab\', \'a\'],), (\'query\', \'a\'), (\'query\', \'b\'), (\'query\', \'b\'), (\'query\', \'a\'), (\'query\', \'b\'), (\'query\', \'b\'), (\'query\', \'a\'), (\'query\', \'a\'), (\'query\', \'a\'), (\'query\', \'b\'), (\'query\', \'b\'), (\'query\', \'b\'), (\'query\', \'a\'), (\'query\', \'b\'), (\'query\', \'a\'), (\'query\', \'b\')]]', gen: `[(${SET(4, 4, 'ab')},)] + [("query", R.choice("ab")) for _ in range(16)]` }),

  h('Practice: cutting texts', 'Practice: text kaatna'),
  fn({ en: 'Return (in the order of the list) all words that consist of at least **two** other words of the list (a word may be used repeatedly). The words are different.', hi: 'List ke kram mein wo saare shabd return karo jo list ke kam se kam **do** aur shabdon se bane hon (shabd dobara aa sakta hai). Saare shabd alag.', sig: 'compound_words(words)', one: true,
    sol: c`def compound_words(words):
    trie = {}
    for w in words:
        node = trie
        for ch in w:
            node = node.setdefault(ch, {})
        node[None] = True

    def is_compound(w):
        good = [False] * len(w) + [True]              # good[i]: w[i:] can be cut into words
        for i in range(len(w) - 1, -1, -1):
            node = trie
            for j in range(i, len(w)):
                node = node.get(w[j])
                if node is None:
                    break
                if None in node and good[j + 1] and (i, j + 1) != (0, len(w)):    # not the word itself
                    good[i] = True
                    break
        return good[0]

    return [w for w in words if is_compound(w)]`, ref: c`def compound_words(words):
    from functools import lru_cache
    s = set(words)
    @lru_cache(None)
    def parts(t):
        return max((1 + (parts(t[i:]) if i < len(t) else 0) for i in range(1, len(t) + 1) if t[:i] in s and (i == len(t) or parts(t[i:]) > 0)), default=-9)
    return [w for w in words if parts(w) >= 2]`, gen: SET(8, 5, 'ab'), ex: ['compound_words([\'abaa\', \'a\', \'abaaa\', \'baa\']) == [\'abaa\', \'abaaa\']', 'compound_words([\'abaab\', \'baaa\', \'baa\']) == []'] }),
  fn({ en: 'Each piece must be a **prefix** of some word. Return the smallest number of pieces whose concatenation is `target`, or -1.', hi: 'Har tukda kisi shabd ka **prefix** ho. Kam se kam kitne tukdon ko jodkar `target` banta hai, ya -1, return karo.', sig: 'fewest_prefix_pieces(words, target)',
    sol: c`def fewest_prefix_pieces(words, target):
    trie = {}
    for w in words:
        node = trie
        for ch in w:
            node = node.setdefault(ch, {})
    n = len(target)
    INF = float("inf")
    best = [INF] * n + [0]                      # best[i]: pieces for target[i:]
    for i in range(n - 1, -1, -1):
        node = trie
        for j in range(i, n):
            node = node.get(target[j])
            if node is None:
                break
            best[i] = min(best[i], 1 + best[j + 1])
    return best[0] if best[0] < INF else -1`, ref: c`def fewest_prefix_pieces(words, target):
    pre = {w[:i] for w in words for i in range(1, len(w) + 1)}
    level, k = {0}, 0
    while level:
        if len(target) in level:
            return k
        level = {i + len(q) for i in level for q in pre if target.startswith(q, i)}
        k += 1
    return -1`, gen: `(${SET(3, 4, 'abc')}, rand_str(R, R.randint(1, 7), "abc"))`, ex: ['fewest_prefix_pieces([\'acba\', \'abbc\', \'cacc\'], \'acbcab\') == 3', 'fewest_prefix_pieces([\'a\', \'cab\', \'ac\'], \'bc\') == -1'] }),
  fn({ en: 'Word `words[i]` may be appended for `costs[i]` (as often as you like). Return the smallest cost to build exactly `target`, or -1.', hi: 'Shabd `words[i]` `costs[i]` mein joda ja sakta hai (jitni baar chaho). Bilkul `target` banane ki sabse kam cost, ya -1, return karo.', sig: 'cheapest_spelling(target, words, costs)',
    sol: c`def cheapest_spelling(target, words, costs):
    trie = {}
    for w, cost in zip(words, costs):
        node = trie
        for ch in w:
            node = node.setdefault(ch, {})
        node[None] = min(cost, node.get(None, cost))
    n = len(target)
    INF = float("inf")
    best = [0] + [INF] * n                      # best[i]: cost of target[:i]
    for i in range(n):
        if best[i] == INF:
            continue
        node = trie
        for j in range(i, n):
            node = node.get(target[j])
            if node is None:
                break
            if None in node:
                best[j + 1] = min(best[j + 1], best[i] + node[None])
    return best[n] if best[n] < INF else -1`, ref: c`def cheapest_spelling(target, words, costs):
    best = {"": 0}
    for n in range(1, len(target) + 1):
        t = target[:n]
        v = [best[t[:-len(w)]] + k for w, k in zip(words, costs) if t.endswith(w) and t[:-len(w)] in best]
        if v:
            best[t] = min(v)
    return best.get(target, -1)`, gen: '(lambda n: (rand_str(R, R.randint(1, 7), "ab"), [rand_str(R, R.randint(1, 3), "ab") for _ in range(n)], [R.randint(1, 20) for _ in range(n)]))(R.randint(1, 5))', ex: ['cheapest_spelling(\'b\', [\'b\', \'aaa\', \'a\', \'bab\'], [7, 12, 1, 12]) == 7', 'cheapest_spelling(\'b\', [\'b\', \'ba\'], [2, 14]) == 2'] }),
  fn({ en: 'How many of the words are subsequences of `s`? `s` has up to 50 000 letters, so scan it only **once**. (Idea: put each word into the box of the letter it is waiting for.)', hi: 'Kitne shabd `s` ke subsequence hain? `s` mein 50,000 letters tak, isliye use sirf **ek baar** scan karo. (Idea: har shabd ko us letter ke dibbe mein rakho jiska wo intezaar kar raha hai.)', sig: 'count_subsequence_words(s, words)',
    sol: c`def count_subsequence_words(s, words):
    waiting = {}
    for w in words:
        waiting.setdefault(w[0], []).append((w, 0))
    done = 0
    for ch in s:
        for w, i in waiting.pop(ch, []):               # all of them go one step further
            if i + 1 == len(w):
                done += 1
            else:
                waiting.setdefault(w[i + 1], []).append((w, i + 1))
    return done`, ref: c`def count_subsequence_words(s, words):
    def sub(w):
        it = iter(s)
        return all(ch in it for ch in w)
    return sum(map(sub, words))`, gen: `(rand_str(R, R.randint(1, 8), "abc"), [rand_str(R, R.randint(1, 4), "abc") for _ in range(R.randint(1, 7))])`, big: '("abcde" * 10000, ["e" * 50, "abc" * 16, "ba" * 25] * 1500)', limit: 5, ex: ['count_subsequence_words(\'caccbbb\', [\'bbca\', \'ab\', \'aa\', \'cbc\', \'caa\']) == 1', 'count_subsequence_words(\'cbaaacb\', [\'bab\', \'aaa\']) == 2'] }),

  h('Practice: small differences', 'Practice: chhote farak'),
  cls({ name: 'MagicDictionary', en: '`MagicDictionary(words)`; `search(word)`: is there a stored word that differs from it in **exactly one** place (same length)?', hi: '`MagicDictionary(words)`; `search(word)`: kya koi rakha shabd isse **theek ek** jagah alag hai (length same)?',
    starter: c`class MagicDictionary:
    def __init__(self, words):
        pass

    def search(self, word):
        pass
`,
    sol: c`class MagicDictionary:
    def __init__(self, words):
        self._trie = {}
        for w in words:
            node = self._trie
            for ch in w:
                node = node.setdefault(ch, {})
            node[None] = True

    def search(self, word):
        def walk(node, i, changes):
            if i == len(word):
                return changes == 1 and None in node
            for ch, child in node.items():
                if ch is None:
                    continue
                now = changes + (ch != word[i])
                if now <= 1 and walk(child, i + 1, now):
                    return True
            return False

        return walk(self._trie, 0, 0)`,
    ops: '[[([\'b\', \'ab\', \'aa\', \'bbb\'],), (\'search\', \'ccb\'), (\'search\', \'c\'), (\'search\', \'caa\'), (\'search\', \'a\'), (\'search\', \'a\'), (\'search\', \'cb\'), (\'search\', \'c\'), (\'search\', \'c\'), (\'search\', \'acb\'), (\'search\', \'acc\'), (\'search\', \'a\'), (\'search\', \'ccb\')]]', gen: `[(${SET(5, 3, 'ab')},)] + [("search", rand_str(R, R.randint(1, 3), "abc")) for _ in range(12)]` }),
  fn({ en: 'Return the words of `queries` (in order) that become a word of `known` by changing at most **k** letters (all words have the same length).', hi: '`queries` ke wo shabd (kram se) return karo jo zyada se zyada **k** letters badalkar `known` ka shabd ban jaayein (saare shabd ek length ke).', sig: 'nearly_known(queries, known, k)',
    sol: c`def nearly_known(queries, known, k):
    trie = {}
    for w in known:
        node = trie
        for ch in w:
            node = node.setdefault(ch, {})

    def possible(word):
        level = [(trie, k)]                              # (node, changes that are left)
        for want in word:
            level = [(child, left - (ch != want)) for node, left in level for ch, child in node.items() if left >= (ch != want)]
        return bool(level)

    return [q for q in queries if possible(q)]`, ref: c`def nearly_known(queries, known, k):
    return [q for q in queries if any(sum(a != b for a, b in zip(q, w)) <= k for w in known)]`, gen: '([rand_str(R, 4, "abc") for _ in range(5)], [rand_str(R, 4, "abc") for _ in range(3)], R.randint(0, 2))', ex: ['nearly_known([\'bccb\', \'cabb\', \'caba\', \'bbca\', \'aacb\'], [\'bbca\', \'acbb\', \'accb\'], 0) == [\'bbca\']', 'nearly_known([\'bcab\', \'cbbb\', \'acba\', \'aaaa\', \'acac\'], [\'aacc\', \'cbbc\', \'aaba\'], 0) == []'] }),
  fn({ en: 'A name matches the pattern if it arises from the pattern by inserting **lower case** letters anywhere. Return a list of True/False.', hi: 'Naam pattern se match karta hai agar pattern mein kahin bhi **chhote** letters daalkar ban jaye. True/False ki list return karo.', sig: 'camel_match(names, pattern)',
    sol: c`def camel_match(names, pattern):
    def fits(name):
        i = 0
        for ch in name:
            if i < len(pattern) and ch == pattern[i]:
                i += 1
            elif ch.isupper():
                return False                       # an extra capital letter is not allowed
        return i == len(pattern)

    return [fits(name) for name in names]`, ref: c`def camel_match(names, pattern):
    import re
    rx = re.compile("[a-z]*" + "".join(ch + "[a-z]*" for ch in pattern))
    return [bool(rx.fullmatch(name)) for name in names]`, gen: '([rand_str(R, R.randint(1, 6), "abAB") for _ in range(5)], rand_str(R, R.randint(1, 3), "aAB"))', ex: ['camel_match([\'Bb\', \'bBB\', \'aab\', \'Bba\', \'B\'], \'B\') == [True, False, False, True, True]', 'camel_match([\'ABA\', \'B\', \'aaa\', \'BA\', \'ba\'], \'a\') == [False, False, True, False, True]'] }),
  cls({ name: 'WordFilter', en: '`WordFilter(words)`; `find(start, end)` → the **largest** index of a word that begins with `start` and ends with `end`, or -1. Trick: store the strings `suffix + "#" + word` for every suffix in a trie.', hi: '`WordFilter(words)`; `find(start, end)` → `start` se shuru aur `end` par khatam hone wale shabd ka **sabse bada** index, ya -1. Trick: har suffix ke liye string `suffix + "#" + word` trie mein rakho.',
    starter: c`class WordFilter:
    def __init__(self, words):
        pass

    def find(self, start, end):
        pass
`,
    sol: c`class WordFilter:
    def __init__(self, words):
        self._trie = {}
        for index, w in enumerate(words):
            whole = w + "#" + w
            for i in range(len(w)):
                node = self._trie
                for ch in whole[i:]:
                    node = node.setdefault(ch, {})
                    node[None] = index                   # later words overwrite earlier ones

    def find(self, start, end):
        node = self._trie
        for ch in end + "#" + start:
            node = node.get(ch)
            if node is None:
                return -1
        return node[None]`,
    ops: '[[([\'b\', \'aa\'],), (\'find\', \'a\', \'ba\'), (\'find\', \'bb\', \'bb\'), (\'find\', \'a\', \'a\'), (\'find\', \'bb\', \'b\'), (\'find\', \'ab\', \'aa\'), (\'find\', \'a\', \'bb\'), (\'find\', \'ba\', \'a\'), (\'find\', \'a\', \'b\'), (\'find\', \'b\', \'a\'), (\'find\', \'a\', \'b\')]]', gen: `[([rand_str(R, R.randint(1, 4), "ab") for _ in range(R.randint(1, 6))],)] + [("find", rand_str(R, R.randint(1, 2), "ab"), rand_str(R, R.randint(1, 2), "ab")) for _ in range(10)]` }),

  h('Practice: grids, numbers and paths', 'Practice: grids, numbers aur paths'),
  fn({ en: 'Return the sorted list of all words that can be spelled in the grid by moving up, down, left, right without using a cell twice. The words are different.', hi: 'Un saare shabdon ki sorted list return karo jo grid mein upar, neeche, baayen, daayen chalkar ban sakein, koi cell do baar nahi. Shabd alag-alag.', sig: 'grid_words(board, words)',
    sol: c`def grid_words(board, words):
    trie = {}
    for w in words:
        node = trie
        for ch in w:
            node = node.setdefault(ch, {})
        node[None] = w
    grid = [list(row) for row in board]
    rows, cols, out = len(grid), len(grid[0]), []

    def visit(r, c, parent):
        ch = grid[r][c]
        if ch not in parent:
            return
        node = parent[ch]
        if None in node:
            out.append(node.pop(None))              # found: don't report it again
        grid[r][c] = "#"                            # this cell is in use
        for a, b in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):
            if 0 <= a < rows and 0 <= b < cols:
                visit(a, b, node)
        grid[r][c] = ch
        if not node:
            del parent[ch]                          # nothing left below: cut off

    for r in range(rows):
        for c in range(cols):
            visit(r, c, trie)
    return sorted(out)`, ref: c`def grid_words(board, words):
    R, C = len(board), len(board[0])
    def go(w, i, r, c, used):
        if board[r][c] != w[i] or (r, c) in used:
            return False
        if i == len(w) - 1:
            return True
        return any(go(w, i + 1, a, b, used | {(r, c)}) for a, b in ((r+1,c),(r-1,c),(r,c+1),(r,c-1)) if 0 <= a < R and 0 <= b < C)
    return sorted(w for w in words if any(go(w, 0, r, c, set()) for r in range(R) for c in range(C)))`, gen: `(lambda r, k: ([[R.choice("abc") for _ in range(k)] for _ in range(r)], ${SET(8, 5, 'abc')}))(R.randint(1, 3), R.randint(1, 3))`, ex: ['grid_words([[\'a\', \'c\'], [\'b\', \'b\']], [\'a\', \'c\']) == [\'a\', \'c\']', 'grid_words([[\'a\'], [\'b\']], [\'cabb\']) == []'] }),
  fn({ en: 'A **word square** reads the same across and down (row k = column k). All words have the same length and are different; a word may be used several times. Return the sorted list of all squares.', hi: '**Word square** aade aur khade same padha jaata hai (row k = column k). Saare shabd ek length ke aur alag; ek shabd kai baar aa sakta hai. Saare squares ki sorted list return karo.', sig: 'word_squares(words)', one: true,
    sol: c`def word_squares(words):
    begins = {}                                          # beginning -> words: a flat trie
    for w in words:
        for i in range(len(w) + 1):
            begins.setdefault(w[:i], []).append(w)
    size, out = len(words[0]), []

    def build(square):
        k = len(square)
        if k == size:
            out.append(square[:])
            return
        need = "".join(row[k] for row in square)          # row k must begin like column k
        for w in begins.get(need, []):
            build(square + [w])

    build([])
    return sorted(out)`, ref: c`def word_squares(words):
    from itertools import product
    n = len(words[0])
    return sorted(list(q) for q in product(words, repeat=n) if all(q[i][j] == q[j][i] for i in range(n) for j in range(n)))`, gen: '(lambda n: sorted({rand_str(R, n, "ab") for _ in range(R.randint(1, 5))}))(R.choice([1, 2, 3]))', ex: ['word_squares([\'ba\', \'bb\']) == [[\'bb\', \'ba\'], [\'bb\', \'bb\']]', 'word_squares([\'a\', \'b\']) == [[\'a\'], [\'b\']]'] }),
  fn({ en: 'Return the numbers 1 … n in **dictionary order** (1, 10, 11, …, 2, …) in O(n) and without turning numbers into strings: walk through the trie of the numbers without building it.', hi: 'Numbers 1 … n **dictionary kram** mein (1, 10, 11, …, 2, …) O(n) mein aur numbers ko string banaye bina return karo: numbers ke trie par use banaye bina chalo.', sig: 'dictionary_numbers(n)', one: true, forbid: ['str', 'sorted', 'sort'],
    sol: c`def dictionary_numbers(n):
    out, x = [], 1
    for _ in range(n):
        out.append(x)
        if x * 10 <= n:
            x *= 10                           # first child
        else:
            while x % 10 == 9 or x == n:      # no next brother: go up
                x //= 10
            x += 1                            # next brother
    return out`, ref: c`def dictionary_numbers(n):
    out = []
    def go(x):
        if x <= n:
            out.append(x)
            for d in range(10):
                go(x * 10 + d)
    for x in range(1, 10):
        go(x)
    return out`, gen: 'R.choice([R.randint(1, 30), R.randint(90, 230)])', ex: ['dictionary_numbers(14) == [1, 10, 11, 12, 13, 14, 2, 3, 4, 5, 6, 7, 8, 9]', 'dictionary_numbers(8) == [1, 2, 3, 4, 5, 6, 7, 8]'] }),
  fn({ en: 'Return the k-th number of 1 … n in dictionary order, for n up to 10⁹. Don\'t list them: count how many numbers lie in a whole subtree and skip it.', hi: '1 … n mein se dictionary kram ka k-va number return karo, n 10⁹ tak. List mat banao: poore subtree mein kitne numbers hain wo gino aur use chhod do.', sig: 'kth_dictionary_number(n, k)',
    sol: c`def kth_dictionary_number(n, k):
    x, k = 1, k - 1                          # k numbers still have to be skipped
    while k:
        low, high, below = x, x + 1, 0
        while low <= n:                      # numbers of the subtree of x, level by level
            below += min(high, n + 1) - low
            low, high = low * 10, high * 10
        if below <= k:
            k -= below
            x += 1                           # skip the whole subtree
        else:
            k -= 1
            x *= 10                          # go into it
    return x`, ref: c`def kth_dictionary_number(n, k):
    return sorted(range(1, n + 1), key=str)[k - 1]`, gen: '(lambda n: (n, R.randint(1, n)))(R.randint(1, 250))', big: '(10**9, 10**8 * 7 + 12345)', ex: ['kth_dictionary_number(215, 129) == 214', 'kth_dictionary_number(220, 123) == 209'] }),
  fn({ en: 'Count the **different** contiguous subarrays with at most `k` elements divisible by `p`. Put all of them into a trie whose letters are numbers and count new nodes.', hi: '**Alag-alag** contiguous subarrays gino jinme zyada se zyada `k` elements `p` se divide hon. Sabko aise trie mein daalo jiske letters numbers hain aur naye nodes gino.', sig: 'different_subarrays(a, k, p)',
    sol: c`def different_subarrays(a, k, p):
    trie, new = {}, 0
    for i in range(len(a)):
        node, bad = trie, 0
        for x in a[i:]:
            bad += x % p == 0
            if bad > k:
                break
            if x not in node:
                node[x] = {}
                new += 1                     # one node = one subarray never seen before
            node = node[x]
    return new`, ref: c`def different_subarrays(a, k, p):
    return len({tuple(a[i:j]) for i in range(len(a)) for j in range(i + 1, len(a) + 1) if sum(x % p == 0 for x in a[i:j]) <= k})`, gen: '([R.randint(1, 4) for _ in range(R.randint(1, 8))], R.randint(0, 3), R.randint(1, 3))', ex: ['different_subarrays([2, 4, 3, 2, 4, 3, 4, 4], 1, 3) == 19', 'different_subarrays([1, 2, 1, 2, 3, 4], 2, 2) == 16'] }),
  fn({ en: 'Return the sorted list of folders without those that lie inside another folder of the list (`/a/b` lies in `/a`, but `/ab` does not).', hi: 'Folders ki sorted list return karo, un folders ke bina jo list ke kisi doosre folder ke andar hain (`/a/b` `/a` mein hai, par `/ab` nahi).', sig: 'top_folders(paths)', one: true,
    sol: c`def top_folders(paths):
    trie, out = {}, []
    for path in sorted(paths, key=len):               # a parent always comes before its children
        node, inside = trie, False
        for part in path[1:].split("/"):
            node = node.setdefault(part, {})
            if None in node:
                inside = True
                break
        if not inside:
            node[None] = True
            out.append(path)
    return sorted(out)`, ref: c`def top_folders(paths):
    return sorted(q for q in paths if not any(q.startswith(r + "/") for r in paths))`, gen: 'sorted({"".join("/" + R.choice(["a", "b", "ab"]) for _ in range(R.randint(1, 3))) for _ in range(R.randint(1, 8))})', ex: ['top_folders([\'/a/a/ab\', \'/ab/b/ab\']) == [\'/a/a/ab\', \'/ab/b/ab\']', 'top_folders([\'/ab\', \'/b\']) == [\'/ab\', \'/b\']'] }),
  fn({ en: '**Twin folders.** Each path is a list of folder names; with every folder its parent is in the list, too. Two folders are twins if they contain the **same non-empty** structure of subfolders (their own names don\'t matter). Mark all twins and everything inside them, then remove the marked folders **once**. Return the sorted list of the paths that stay. Idea: write the content of each folder as a string, from below.', hi: '**Twin folders.** Har path folder naamon ki list hai; har folder ke saath uska parent bhi list mein hai. Do folders twins hain agar unke andar subfolders ka **same non-empty** structure ho (apna naam maayne nahi rakhta). Saare twins aur unke andar ka sab mark karo, phir marked folders **ek baar** hatao. Bache paths ki sorted list return karo. Idea: neeche se har folder ka content string ke roop mein likho.', sig: 'remove_twins(paths)', one: true,
    sol: c`def remove_twins(paths):
    root = {}
    for path in paths:
        node = root
        for name in path:
            node = node.setdefault(name, {})
    seen, text = {}, {}

    def write(node):                              # content of a folder as a string
        s = "".join("(" + name + write(node[name]) + ")" for name in sorted(node))
        text[id(node)] = s
        if s:
            seen[s] = seen.get(s, 0) + 1
        return s

    write(root)
    out = []

    def collect(node, path):
        for name in sorted(node):
            child = node[name]
            s = text[id(child)]
            if s and seen[s] > 1:
                continue                          # a twin: skip it with all that is inside
            out.append(path + [name])
            collect(child, path + [name])

    collect(root, [])
    return sorted(out)`, ref: c`def remove_twins(paths):
    ps = {tuple(q) for q in paths}
    def content(q):
        return frozenset(r[len(q):] for r in ps if len(r) > len(q) and r[:len(q)] == q)
    c = {q: content(q) for q in ps}
    bad = {q for q in ps if c[q] and sum(c[r] == c[q] for r in ps) > 1}
    return sorted(list(q) for q in ps if not any(q[:k] in bad for k in range(1, len(q) + 1)))`, gen: '(lambda ps: sorted({tuple(q[:k]) for q in ps for k in range(1, len(q) + 1)}))([[R.choice("abc") for _ in range(R.randint(1, 4))] for _ in range(R.randint(1, 6))])', ex: ['remove_twins([(\'a\',), (\'a\', \'c\')]) == [[\'a\'], [\'a\', \'c\']]', 'remove_twins([(\'b\',), (\'c\',)]) == [[\'b\'], [\'c\']]'] }),
  cls({ name: 'PathStore', en: '`create(path, value)` → True, or False if the path exists already or its parent path doesn\'t; `get(path)` → value or -1.', hi: '`create(path, value)` → True, ya False agar path pehle se hai ya uska parent path nahi hai; `get(path)` → value ya -1.',
    starter: c`class PathStore:
    def __init__(self):
        pass

    def create(self, path, value):
        pass

    def get(self, path):
        pass
`,
    sol: c`class PathStore:
    def __init__(self):
        self._root = {}

    def _walk(self, parts):
        node = self._root
        for part in parts:
            node = node.get(part)
            if node is None:
                return None
        return node

    def create(self, path, value):
        *folders, name = path[1:].split("/")
        parent = self._walk(folders)
        if parent is None or name in parent:
            return False
        parent[name] = {None: value}
        return True

    def get(self, path):
        node = self._walk(path[1:].split("/"))
        return -1 if node is None else node[None]`,
    ops: '[[(), (\'create\', \'/a/b\', 4), (\'create\', \'/a/a/a\', 3), (\'create\', \'/a/b\', 1), (\'create\', \'/a\', 7), (\'get\', \'/a/a/a\'), (\'get\', \'/a\'), (\'create\', \'/a/b\', 4), (\'create\', \'/a/b\', 4), (\'get\', \'/a/b/a\'), (\'create\', \'/a\', 9), (\'create\', \'/a/b\', 4), (\'create\', \'/b/b\', 7), (\'create\', \'/a\', 7), (\'create\', \'/a/a/b\', 8), (\'get\', \'/b\'), (\'get\', \'/b\'), (\'create\', \'/a/a/a\', 6), (\'create\', \'/b/a\', 8), (\'create\', \'/b\', 9), (\'create\', \'/b/a\', 4)]]', gen: '[()] + [(lambda q: R.choice([("create", q, R.randint(1, 9)), ("create", q, R.randint(1, 9)), ("get", q)]))("".join("/" + R.choice("ab") for _ in range(R.randint(1, 3)))) for _ in range(20)]' }),
  cls({ name: 'FileSystem', en: '**Files in memory.** `mkdir(path)` creates a folder with all missing folders on the way; `add(path, text)` appends text to a file (missing folders and the file are created); `read(path)` → its text; `ls(path)` → sorted names in a folder, or `[name]` for a file. `read` of a missing file gives `""`, `ls` of a missing path `[]`.', hi: '**Memory mein files.** `mkdir(path)` folder aur raaste ke saare gayab folders banata hai; `add(path, text)` file mein text jodta hai (gayab folders aur file ban jaate hain); `read(path)` → text; `ls(path)` → folder ke sorted naam, ya file ke liye `[name]`. Gayab file ka `read` `""`, gayab path ka `ls` `[]`.',
    starter: c`class FileSystem:
    def __init__(self):
        pass

    def mkdir(self, path):
        pass

    def add(self, path, text):
        pass

    def read(self, path):
        pass

    def ls(self, path):
        pass
`,
    sol: c`class FileSystem:
    class _File:
        def __init__(self):
            self.text = ""

    def __init__(self):
        self._root = {}

    @staticmethod
    def _parts(path):
        return [q for q in path.split("/") if q]

    def _folder(self, parts):
        node = self._root
        for part in parts:
            node = node.setdefault(part, {})
        return node

    def _find(self, path):
        node = self._root
        for part in self._parts(path):
            if not isinstance(node, dict) or part not in node:
                return None
            node = node[part]
        return node

    def mkdir(self, path):
        self._folder(self._parts(path))

    def add(self, path, text):
        *folders, name = self._parts(path)
        self._folder(folders).setdefault(name, self._File()).text += text

    def read(self, path):
        node = self._find(path)
        return node.text if isinstance(node, self._File) else ""

    def ls(self, path):
        node = self._find(path)
        if node is None:
            return []
        return sorted(node) if isinstance(node, dict) else self._parts(path)[-1:]`,
    ops: '[[(), (\'mkdir\', \'/a\'), (\'mkdir\', \'/a/b\'), (\'mkdir\', \'/c/a\'), (\'mkdir\', \'/c/b/a\'), (\'ls\', \'/q/r\'), (\'ls\', \'/q/r\'), (\'ls\', \'/c\'), (\'mkdir\', \'/a/b\'), (\'add\', \'/c/z\', \'p\'), (\'mkdir\', \'/c/b/a\'), (\'read\', \'/nix/a\'), (\'add\', \'/c/z\', \'r\'), (\'mkdir\', \'/c/b/a\'), (\'read\', \'/nix/a\'), (\'read\', \'/c/z\'), (\'read\', \'/a/b/x\'), (\'mkdir\', \'/c/b/a\'), (\'add\', \'/a/b/x\', \'q\'), (\'mkdir\', \'/a/b\'), (\'add\', \'/a/b/x\', \'p\'), (\'read\', \'/a/y\'), (\'ls\', \'/c\')]]', gen: '[()] + [R.choice([("mkdir", R.choice(["/a", "/a/b", "/c/a", "/c/b/a"])), ("add", R.choice(["/x", "/a/y", "/a/b/x", "/c/z"]), R.choice("pqr")), ("read", R.choice(["/x", "/a/y", "/a/b/x", "/c/z", "/nix/a"])), ("ls", R.choice(["/", "/a", "/a/b", "/c", "/x", "/a/y", "/q/r"]))]) for _ in range(22)]' }),
);
