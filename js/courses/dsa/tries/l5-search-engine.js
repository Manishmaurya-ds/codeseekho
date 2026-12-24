// DSA › Tries and text indexes › 5. Build a small search engine. Original lesson for CodeSeekho.
import { c, p, h, tip, warn, ex, quiz, mcq, fn, cls, prog, lesson } from '../kit.js';

const PAGE = (n) => `" ".join(R.choice(["tea", "milk", "sugar", "lemon", "the", "cup"]) for _ in range(R.randint(0, ${n})))`;
const PAGES = (k, n) => `[${PAGE(n)} for _ in range(R.randint(1, ${k}))]`;
const SORTED = (n, hi) => `sorted(R.sample(range(${hi}), R.randint(0, ${n})))`;

export default lesson('search-engine', 'Build a small search engine', 'Chhota search engine banao',
  p(`You type two words, and half a second later you have ten good pages out of billions. Nobody reads billions of pages in half a second. The work was done **before**: the search engine has an index like the one at the end of a school book: *photosynthesis: pages 12, 45, 46*.

Such an index is called an **inverted index** (inverted file): normally a page tells you its words; here a **word** tells you its pages. It is a map: word → sorted list of page numbers. These lists are called **posting lists**.

In this lesson you build the whole thing from parts you already know: string processing, a map (or a trie), sorted lists, two pointers, a heap for the best k.`,
    `Tum do shabd type karte ho, aur aadhe second mein arbon pages mein se das achhe pages saamne. Aadhe second mein koi arbon pages nahi padhta. Kaam **pehle** ho chuka tha: search engine ke paas school ki kitaab ke ant jaisa index hai: *photosynthesis: pages 12, 45, 46*.

Aise index ko **inverted index** (inverted file) kehte hain: normally page apne shabd batata hai; yahan **shabd** apne pages batata hai. Ye map hai: shabd → page numbers ki sorted list. In lists ko **posting lists** kehte hain.

Is lesson mein tum poori cheez un hisson se banaoge jo tumhe aate hain: string processing, map (ya trie), sorted lists, two pointers, best k ke liye heap.`),
  h('Index and query', 'Index aur query'),
  ex('From pages to answers', 'Pages se jawab tak', c`import re

STOP = {"the", "a", "is", "of", "and", "in", "for", "to"}
pages = [
    "The mango is the king of fruits",
    "A recipe for mango shake: mango, milk and sugar",
    "Milk is good for the bones",
    "How to grow a mango tree in a pot",
]

def terms(text):
    return [w for w in re.findall(r"[a-z]+", text.lower()) if w not in STOP]

index = {}
for number, text in enumerate(pages):
    for w in set(terms(text)):
        index.setdefault(w, []).append(number)       # page numbers grow, so each list is sorted

print("mango ->", index["mango"], "  milk ->", index["milk"])

def both(a, b):                                       # two pointers over sorted lists
    out, i, j = [], 0, 0
    while i < len(a) and j < len(b):
        if a[i] == b[j]:
            out.append(a[i])
            i, j = i + 1, j + 1
        elif a[i] < b[j]:
            i += 1
        else:
            j += 1
    return out

print("mango milk ->", both(index["mango"], index["milk"]))`,
    `- **Stop words** (the, a, is, …) occur on nearly every page. They say nothing about the content, and their lists would be the longest of all. So they are left out.
- A query with several words = the **intersection** of the lists. With sorted lists that takes O(length of both lists), and nothing but the two lists is read.
- Real engines begin with the **shortest** list. The result can never be longer than it.`,
    `- **Stop words** (the, a, is, …) lagbhag har page par aate hain. Content ke baare mein kuch nahi batate, aur unki lists sabse lambi hoti. Isliye chhod dete hain.
- Kai shabdon wali query = lists ka **intersection**. Sorted lists ke saath O(dono lists ki length), aur in do lists ke alawa kuch nahi padha jaata.
- Asli engines **sabse chhoti** list se shuru karte hain. Result usse lamba ho hi nahi sakta.`),
  h('Which page comes first?', 'Kaunsa page pehle?'),
  p(`A thousand pages contain both words. **Ranking** decides which ten you see. Two classic ideas:

- **tf-idf**: a page is good if the word occurs often in it (*term frequency*, tf), but a word that occurs on every page is worth little (*inverse document frequency*, idf). Score of a page = sum over the query words of tf · log(N / number of pages with the word).
- **Links as votes (PageRank)**: a page is important if important pages link to it. Each page starts with the same rank 1/N; in each round it gives 85 % of its rank in equal parts to the pages it links to, and everybody gets a basic amount 0.15/N. After some rounds the numbers settle down.`,
    `Hazaar pages mein dono shabd hain. Kaunse das dikhenge, ye **ranking** tay karti hai. Do classic ideas:

- **tf-idf**: page achha hai agar shabd usme baar-baar aaye (*term frequency*, tf), par jo shabd har page par ho uski keemat kam (*inverse document frequency*, idf). Page ka score = query ke shabdon par tf · log(N / shabd wale pages ki ginti) ka jod.
- **Links votes hain (PageRank)**: page zaroori hai agar zaroori pages us par link karein. Har page barabar rank 1/N se shuru; har round mein apni rank ka 85 % un pages ko barabar baant deta hai jinhe link karta hai, aur sabko basic 0.15/N milta hai. Kuch rounds ke baad numbers sthir ho jaate hain.`),
  ex('PageRank in twelve lines', 'Barah lines mein PageRank', c`links = {"home": ["shop", "blog"], "shop": ["home"], "blog": ["home", "shop"], "old": ["home"]}
n = len(links)
rank = {page: 1 / n for page in links}
for step in range(30):
    new = {page: 0.15 / n for page in links}
    for page, targets in links.items():
        for t in targets:
            new[t] += 0.85 * rank[page] / len(targets)
    rank = new
for page in sorted(rank, key=rank.get, reverse=True):
    print(f"{page:<5} {rank[page]:.3f}")
print("sum", round(sum(rank.values()), 6))`,
    `- *home* gets votes from everybody and wins. Nobody links to *old*: it keeps only the basic amount 0.15/4.
- The sum stays 1, because every page gives away all it has. (A page **without** links would lose its rank; usually such a rank is spread over all pages.)
- This is a loop over all edges of a graph, repeated some 30 times. Graphs are the next big topic.`,
    `- *home* ko sab vote dete hain, wo jeetta hai. *old* par koi link nahi: use sirf basic 0.15/4.
- Jod 1 rehta hai, kyunki har page apna sab baant deta hai. (**Bina links** wala page apni rank kho deta; aam taur par aisi rank sab pages mein baant dete hain.)
- Ye graph ki saari edges par loop hai, lagbhag 30 baar. Graphs agla bada topic hai.`),
  tip(`**Memory.** The words are kept in a (compressed) trie or hash map in main memory, the posting lists on disk: with one query word you read exactly one place of the disk. Lists are stored as **gaps** (12, 45, 46 → 12, 33, 1), because small numbers need fewer bytes.`,
    `**Memory.** Shabd (compressed) trie ya hash map mein main memory mein rehte hain, posting lists disk par: ek query shabd ke liye disk ki bas ek jagah padhi jaati hai. Lists **gaps** ke roop mein rakhi jaati hain (12, 45, 46 → 12, 33, 1), kyunki chhote numbers ko kam bytes chahiye.`),

  quiz(
    mcq('What does an inverted index map?', 'Inverted index kya se kya map karta hai?', [['word → pages that contain it', 'shabd → use rakhne wale pages'], ['page → its words', 'page → uske shabd'], ['page → its links', 'page → uske links']], 0, 'That is why it is called inverted.', 'Isiliye ise inverted kehte hain.'),
    mcq('Three posting lists have 5, 40 000 and 900 entries. In which order do you intersect?', 'Teen posting lists mein 5, 40,000 aur 900 entries. Intersection kis kram mein?', ['5, 900, 40 000', '40 000, 900, 5', '5, 40 000, 900'], 0, 'Begin with the shortest: all results stay short.', 'Sabse chhoti se shuru: saare results chhote rehte hain.'),
    mcq('N = 1000 pages, the word is on all of them. Its idf = log(N / 1000) is…', 'N = 1000 pages, shabd sab par hai. Uska idf = log(N / 1000)…', ['0', '1', '1000', '3'], 0, 'log 1 = 0: a word that is everywhere doesn\'t help to choose.', 'log 1 = 0: jo shabd har jagah ho wo chunne mein madad nahi karta.'),
    mcq('One list has 10 entries, the other a million. What is faster than two pointers?', 'Ek list mein 10 entries, doosri mein das lakh. Two pointers se tez kya?', [['A binary search in the long list for each of the 10', '10 mein se har ek ke liye lambi list mein binary search'], ['Sorting the long list again', 'Lambi list dobara sort karna'], ['Joining both lists', 'Dono lists jodna']], 0, '10 · 20 steps instead of a million.', 'Das lakh ke bajaye 10 · 20 kadam.'),
  ),

  h('Practice: preparing pages', 'Practice: pages taiyaar karna'),
  fn({ en: '**Index terms.** `html` is a small page. Remove all tags (`<` … `>`; each counts as a space), turn everything into lower case, take the runs of letters a–z as words, drop the stop words, and return the words in order (with repetitions).', hi: '**Index terms.** `html` chhota page hai. Saare tags (`<` … `>`; har ek space maana jaye) hatao, sab lower case karo, a–z ke lagatar letters ko shabd maano, stop words hatao, aur shabd kram se (repeat ke saath) return karo.', sig: 'index_terms(html, stop)',
    sol: c`def index_terms(html, stop):
    out, word, in_tag = [], "", False
    for ch in html.lower() + " ":
        if ch == "<":
            in_tag = True
        if not in_tag and "a" <= ch <= "z":
            word += ch
        elif word:
            if word not in stop:
                out.append(word)
            word = ""
        if ch == ">":
            in_tag = False
    return out`, ref: c`def index_terms(html, stop):
    import re
    text = re.sub(r"<[^>]*>", " ", html).lower()
    return [w for w in re.findall("[a-z]+", text) if w not in stop]`, gen: '("".join(R.choice(["<b>", "</b>", " ", "Tea", "the", "a", "cup", "1", ", ", "<p class=x>"]) for _ in range(R.randint(0, 10))), ["the", "a"])', ex: ['index_terms("<h1>The Tea Shop</h1><p>Tea, milk &amp; a cup</p>", ["the", "a"]) == ["tea", "shop", "tea", "milk", "amp", "cup"]'] }),
  fn({ en: 'Build the inverted index: a dictionary word → sorted list of the numbers of the pages that contain it. Pages are strings of words separated by spaces.', hi: 'Inverted index banao: dictionary shabd → use rakhne wale pages ke numbers ki sorted list. Pages space se alag shabdon ki strings hain.', sig: 'build_index(pages)', one: true,
    sol: c`def build_index(pages):
    index = {}
    for number, text in enumerate(pages):
        for w in text.split():
            places = index.setdefault(w, [])
            if not places or places[-1] != number:       # each page only once
                places.append(number)
    return index`, ref: c`def build_index(pages):
    ws = {w for t in pages for w in t.split()}
    return {w: [i for i, t in enumerate(pages) if w in t.split()] for w in ws}`, gen: PAGES(5, 6), ex: ['build_index(["tea milk", "milk milk", "tea"]) == {"tea": [0, 2], "milk": [0, 1]}'] }),
  fn({ en: 'Two servers indexed different pages: server A pages 0 … n − 1, server B its own pages 0 … (they shall get the numbers n, n + 1, …). Merge the two indexes into one.', hi: 'Do servers ne alag pages index kiye: server A pages 0 … n − 1, server B apne pages 0 … (unhe n, n + 1, … numbers milenge). Dono indexes ko ek mein merge karo.', sig: 'merge_indexes(a, n, b)',
    sol: c`def merge_indexes(a, n, b):
    out = {w: places[:] for w, places in a.items()}
    for w, places in b.items():
        out.setdefault(w, []).extend(i + n for i in places)
    return out`, gen: '({w: [0, 2][:R.randint(1, 2)] for w in R.sample(["x", "y", "z"], 2)}, 3, {w: [0, 1][:R.randint(1, 2)] for w in R.sample(["x", "y", "z"], 2)})', ex: ['merge_indexes({"tea": [0, 1], "cup": [1]}, 2, {"tea": [0], "milk": [1]}) == {"tea": [0, 1, 2], "cup": [1], "milk": [3]}'] }),
  fn({ en: '**Gaps in few bytes.** Store a sorted posting list as gaps (the first number itself, then differences), each gap in 7-bit pieces, the lowest piece first; every piece except the last one of a number gets + 128. Return the list of bytes.', hi: '**Kam bytes mein gaps.** Sorted posting list ko gaps ke roop mein rakho (pehla number khud, phir antar), har gap 7-bit tukdon mein, sabse neeche wala tukda pehle; number ke aakhri tukde ke alawa har tukde mein + 128. Bytes ki list return karo.', sig: 'pack_postings(places)', one: true,
    sol: c`def pack_postings(places):
    out, last = [], 0
    for x in places:
        gap, last = x - last, x
        while gap >= 128:
            out.append(gap % 128 + 128)       # more pieces follow
            gap //= 128
        out.append(gap)
    return out`, gen: SORTED(6, 60000), ex: ['pack_postings([5, 7, 307]) == [5, 2, 172, 2]'] }),
  fn({ en: '**Unpack.** Turn the bytes of the problem before back into the sorted list.', hi: '**Unpack.** Pichhle sawaal ke bytes ko wapas sorted list banao.', sig: 'unpack_postings(data)', one: true,
    sol: c`def unpack_postings(data):
    out, last, value, place = [], 0, 0, 1
    for byte in data:
        value += byte % 128 * place
        place *= 128
        if byte < 128:                        # last piece of this gap
            last += value
            out.append(last)
            value, place = 0, 1
    return out`, gen: `(lambda ps: (lambda f: [b for g in f for b in ([g] if g < 128 else [g % 128 + 128, g // 128] if g < 16384 else [g % 128 + 128, g // 128 % 128 + 128, g // 16384])])([b - a for a, b in zip([0] + ps, ps)]))(${SORTED(6, 60000)})`, ex: ['unpack_postings([5, 2, 172, 2]) == [5, 7, 307]'] }),

  h('Practice: answering queries', 'Practice: queries ka jawab'),
  fn({ en: 'Intersect a **short** sorted list with a very long one: for each element of the short list search in the long one with growing steps 1, 2, 4, 8, … from the last position, then by halving (*galloping search*).', hi: '**Chhoti** sorted list ka bahut lambi list ke saath intersection: chhoti list ke har element ko lambi list mein pichhli jagah se badhte kadam 1, 2, 4, 8, … se, phir binary search se dhoondho (*galloping search*).', sig: 'gallop_common(short, long)',
    sol: c`from bisect import bisect_left

def gallop_common(short, long):
    out, at = [], 0
    for x in short:
        step = 1
        while at + step < len(long) and long[at + step] < x:
            step *= 2
        at = bisect_left(long, x, at, min(at + step + 1, len(long)))
        if at == len(long):
            break
        if long[at] == x:
            out.append(x)
    return out`, ref: c`def gallop_common(short, long):
    return [x for x in short if x in long]`, gen: `(${SORTED(5, 40)}, ${SORTED(25, 40)})`, ex: ['gallop_common([3, 50, 99], [1, 2, 3, 4, 60, 99]) == [3, 99]'] }),
  fn({ en: '**Boolean query.** `query` consists of words separated by spaces. A word with `-` in front must **not** occur; words joined by `|` (like `tea|milk`) mean at least one of them; all other words must occur. Return the sorted page numbers. (n = number of pages.)', hi: '**Boolean query.** `query` mein space se alag shabd hain. Aage `-` wala shabd **nahi** aana chahiye; `|` se jude shabd (jaise `tea|milk`) matlab kam se kam ek; baaki sab aane chahiye. Page numbers sorted return karo. (n = pages ki ginti.)', sig: 'boolean_query(index, n, query)',
    sol: c`def boolean_query(index, n, query):
    result = set(range(n))
    for part in query.split():
        if part[0] == "-":
            result -= set(index.get(part[1:], []))
        else:
            allowed = set()
            for w in part.split("|"):
                allowed |= set(index.get(w, []))
            result &= allowed
    return sorted(result)`, ref: c`def boolean_query(index, n, query):
    def ok(i):
        for part in query.split():
            if part.startswith("-"):
                if i in index.get(part[1:], []):
                    return False
            elif not any(i in index.get(w, []) for w in part.split("|")):
                return False
        return True
    return [i for i in range(n) if ok(i)]`, gen: '({w: sorted(R.sample(range(6), R.randint(1, 5))) for w in ["tea", "milk", "cup"]}, 6, " ".join(R.choice(["tea", "milk", "-cup", "tea|cup", "-tea", "milk|jam", "cup"]) for _ in range(R.randint(1, 3))))', ex: ['boolean_query({"tea": [0, 1, 3], "milk": [1, 2], "cup": [3]}, 4, "tea|milk -cup") == [0, 1, 2]'] }),
  fn({ en: '**Phrase search.** The positional index maps word → {page: sorted positions of the word in it}. Return the sorted pages in which the words of `phrase` stand directly one after another.', hi: '**Phrase search.** Positional index map karta hai shabd → {page: us page mein shabd ki sorted positions}. Wo sorted pages return karo jinme `phrase` ke shabd seedhe ek ke baad ek aate hain.', sig: 'phrase_pages(index, phrase)',
    sol: c`def phrase_pages(index, phrase):
    words = phrase.split()
    pages = set(index.get(words[0], {}))
    for w in words[1:]:
        pages &= set(index.get(w, {}))
    out = []
    for page in sorted(pages):
        starts = set(index[words[0]][page])
        for k, w in enumerate(words[1:], 1):
            starts &= {pos - k for pos in index[w][page]}      # where the phrase would have to begin
        if starts:
            out.append(page)
    return out`, ref: c`def phrase_pages(index, phrase):
    ws = phrase.split()
    pages = {q for d in index.values() for q in d}
    text = {q: {pos: w for w, d in index.items() for pos in d.get(q, [])} for q in pages}
    return sorted(q for q in pages if any(all(text[q].get(i + k) == w for k, w in enumerate(ws)) for i in text[q]))`, gen: '(lambda pages: ({w: {i: [k for k, v in enumerate(t) if v == w] for i, t in enumerate(pages) if w in t} for w in ["big", "red", "bus"]}, " ".join(R.choice(["big", "red", "bus"]) for _ in range(R.randint(1, 3)))))([[R.choice(["big", "red", "bus"]) for _ in range(R.randint(1, 6))] for _ in range(4)])', ex: ['phrase_pages({"red": {0: [0, 4], 1: [2]}, "bus": {0: [2, 5], 1: [0]}}, "red bus") == [0]'] }),
  cls({ name: 'WordDistance', en: '`WordDistance(words)`; `near(a, b)` → smallest distance between a position of a and a position of b (a ≠ b; both occur). Prepare the position lists once; answer with two pointers.', hi: '`WordDistance(words)`; `near(a, b)` → a ki kisi position aur b ki kisi position ke beech sabse kam doori (a ≠ b; dono aate hain). Position lists ek baar taiyaar; jawab two pointers se.',
    starter: c`class WordDistance:
    def __init__(self, words):
        pass

    def near(self, a, b):
        pass
`,
    sol: c`class WordDistance:
    def __init__(self, words):
        self._places = {}
        for i, w in enumerate(words):
            self._places.setdefault(w, []).append(i)

    def near(self, a, b):
        x, y = self._places[a], self._places[b]
        i = j = 0
        best = float("inf")
        while i < len(x) and j < len(y):
            best = min(best, abs(x[i] - y[j]))
            if x[i] < y[j]:                   # only moving the smaller one can bring them closer
                i += 1
            else:
                j += 1
        return best`,
    ops: '[[([\'b\', \'c\', \'a\', \'c\', \'d\', \'a\', \'b\', \'d\', \'b\', \'c\', \'d\'],), (\'near\', \'b\', \'a\'), (\'near\', \'a\', \'b\'), (\'near\', \'b\', \'a\'), (\'near\', \'a\', \'b\'), (\'near\', \'c\', \'a\'), (\'near\', \'a\', \'b\')]]', gen: '[(R.sample(["a", "b", "c"], 3) + [R.choice("abcd") for _ in range(8)],)] + [("near", *R.sample("abc", 2)) for _ in range(6)]' }),
  fn({ en: '**Snippet.** Return the smallest window `[i, j]` (inclusive; ties: the leftmost) of the word list `text` that contains every word of `query`, or `[]`. This is the line shown below a search result.', hi: '**Snippet.** Shabdon ki list `text` ki sabse chhoti window `[i, j]` (dono shaamil; barabari: sabse baayi) return karo jisme `query` ka har shabd ho, ya `[]`. Search result ke neeche yahi line dikhti hai.', sig: 'best_snippet(text, query)',
    sol: c`def best_snippet(text, query):
    need, have, best = set(query), {}, []
    left = 0
    for right, w in enumerate(text):
        if w in need:
            have[w] = have.get(w, 0) + 1
        while len(have) == len(need):
            if not best or right - left < best[1] - best[0]:
                best = [left, right]
            out = text[left]
            left += 1
            if out in have:
                have[out] -= 1
                if have[out] == 0:
                    del have[out]
    return best`, ref: c`def best_snippet(text, query):
    c = [(j - i, i, j) for i in range(len(text)) for j in range(i, len(text)) if set(query) <= set(text[i:j + 1])]
    return list(min(c)[1:]) if c else []`, gen: '([R.choice(["x", "y", "z", "w"]) for _ in range(R.randint(1, 12))], R.sample(["x", "y", "z"], R.randint(1, 3)))', ex: ['best_snippet(["hot", "tea", "and", "milk", "or", "milk", "tea"], ["tea", "milk"]) == [5, 6]'] }),

  h('Practice: ranking', 'Practice: ranking'),
  fn({ en: '**tf-idf.** `pages` are lists of words. Return the list of scores of all pages for the query (a list of different words): sum of tf · ln(N / df), where tf = how often the word stands on the page and df = number of pages with this word; words with df = 0 are skipped.', hi: '**tf-idf.** `pages` shabdon ki lists hain. Query (alag-alag shabdon ki list) ke liye saare pages ke scores ki list return karo: tf · ln(N / df) ka jod, jahan tf = shabd page par kitni baar, df = is shabd wale pages ki ginti; df = 0 wale shabd chhodo.', sig: 'tfidf_scores(pages, query)', mode: 'lambda g, w, a: isinstance(g, list) and len(g) == len(w) and all(abs(x - y) < 1e-6 for x, y in zip(g, w))',
    sol: c`from math import log

def tfidf_scores(pages, query):
    scores = [0.0] * len(pages)
    for w in query:
        df = sum(w in page for page in pages)
        if df:
            weight = log(len(pages) / df)
            for i, page in enumerate(pages):
                scores[i] += page.count(w) * weight
    return scores`, gen: '([[R.choice(["tea", "milk", "cup", "jam"]) for _ in range(R.randint(1, 6))] for _ in range(R.randint(1, 5))], R.sample(["tea", "milk", "pie"], R.randint(1, 3)))', ex: ['[round(x, 3) for x in tfidf_scores([["tea", "tea"], ["milk"]], ["tea"])] == [1.386, 0.0]'] }),
  fn({ en: '**PageRank.** `links[i]` lists the pages that page i links to (no repetitions). Start with 1/n each; per round: new rank = (1 − d)/n + d · (sum of rank[j] / number of links of j over all pages j that link here + (rank of all pages without links) / n). Return the ranks after `rounds` rounds.', hi: '**PageRank.** `links[i]` mein wo pages hain jinhe page i link karta hai (repeat nahi). Har ek 1/n se shuru; har round: nayi rank = (1 − d)/n + d · (yahan link karne wale saare j par rank[j] / j ke links ki ginti ka jod + (bina links wale pages ki kul rank) / n). `rounds` rounds ke baad ranks return karo.', sig: 'page_rank(links, d, rounds)', mode: 'lambda g, w, a: isinstance(g, list) and len(g) == len(w) and all(abs(x - y) < 1e-6 for x, y in zip(g, w))',
    sol: c`def page_rank(links, d, rounds):
    n = len(links)
    rank = [1 / n] * n
    for _ in range(rounds):
        lost = sum(r for r, targets in zip(rank, links) if not targets)
        new = [(1 - d) / n + d * lost / n] * n
        for r, targets in zip(rank, links):
            for t in targets:
                new[t] += d * r / len(targets)
        rank = new
    return rank`, ref: c`def page_rank(links, d, rounds):
    n = len(links)
    m = [[(1 - d) / n + d * ((1 / len(links[j]) if i in links[j] else 0) if links[j] else 1 / n) for j in range(n)] for i in range(n)]
    v = [1 / n] * n
    for _ in range(rounds):
        v = [sum(a * b for a, b in zip(row, v)) for row in m]
    return v`, gen: '(lambda n: ([R.sample(range(n), R.randint(0, n)) for _ in range(n)], 0.85, R.randint(0, 6)))(R.randint(1, 5))', ex: ['[round(x, 4) for x in page_rank([[1], []], 0.5, 1)] == [0.375, 0.625]'] }),
  fn({ en: '**Did you mean …?** `counts` maps known words to their frequency. If `word` is known, return it. Otherwise return the most frequent known word that arises from it by **one** typing mistake (one letter added, missing, wrong, or two neighbours exchanged); ties: alphabetically first; none: `""`.', hi: '**Kya tumhara matlab tha …?** `counts` jaane shabdon ko unki frequency deta hai. `word` jaana ho to wahi return karo. Warna sabse zyada frequency wala jaana shabd return karo jo **ek** typing galti se bane (ek letter zyada, kam, galat, ya do padosi badle); barabari: alphabet mein pehla; na ho to `""`.', sig: 'did_you_mean(word, counts)',
    sol: c`def did_you_mean(word, counts):
    if word in counts:
        return word
    letters = {ch for w in counts for ch in w}
    cuts = [(word[:i], word[i:]) for i in range(len(word) + 1)]
    near = {a + b[1:] for a, b in cuts if b}
    near |= {a + ch + b[1:] for a, b in cuts if b for ch in letters}
    near |= {a + ch + b for a, b in cuts for ch in letters}
    near |= {a + b[1] + b[0] + b[2:] for a, b in cuts if len(b) > 1}
    return min((w for w in near if w in counts), key=lambda w: (-counts[w], w), default="")`, ref: c`def did_you_mean(word, counts):
    def one(a, b):
        if len(a) == len(b):
            d = [i for i in range(len(a)) if a[i] != b[i]]
            return len(d) <= 1 or (len(d) == 2 and d[1] == d[0] + 1 and a[d[0]] == b[d[1]] and a[d[1]] == b[d[0]])
        if len(a) < len(b):
            a, b = b, a
        return len(a) == len(b) + 1 and any(a[:i] + a[i + 1:] == b for i in range(len(a)))
    if word in counts:
        return word
    c = [w for w in counts if one(word, w)]
    return min(c, key=lambda w: (-counts[w], w)) if c else ""`, gen: '(rand_str(R, R.randint(1, 4), "abc"), {rand_str(R, R.randint(1, 4), "abc"): R.randint(1, 4) for _ in range(7)})', ex: ['did_you_mean("magno", {"mango": 5, "magna": 2, "tango": 9}) == "mango"'] }),
  cls({ name: 'SearchEngine', en: '**The simple engine.** `SearchEngine(stop)`; `add_page(name, text)` (words separated by spaces, any case; stop words are ignored); `search(query)` → sorted names of the pages that contain **all** query words that are not stop words (none left: `[]`); `words()` → number of different index terms.', hi: '**Simple engine.** `SearchEngine(stop)`; `add_page(name, text)` (space se alag shabd, koi bhi case; stop words chhodo); `search(query)` → un pages ke sorted naam jinme stop words ke alawa **saare** query shabd hon (koi na bache: `[]`); `words()` → alag index terms ki ginti.',
    starter: c`class SearchEngine:
    def __init__(self, stop):
        pass

    def add_page(self, name, text):
        pass

    def search(self, query):
        pass

    def words(self):
        pass
`,
    sol: c`class SearchEngine:
    def __init__(self, stop):
        self._stop, self._index = set(stop), {}

    def _terms(self, text):
        return {w for w in text.lower().split() if w not in self._stop}

    def add_page(self, name, text):
        for w in self._terms(text):
            self._index.setdefault(w, set()).add(name)

    def search(self, query):
        lists = [self._index.get(w, set()) for w in self._terms(query)]
        if not lists:
            return []
        lists.sort(key=len)                              # the shortest first
        return sorted(set.intersection(*lists))

    def words(self):
        return len(self._index)`,
    ops: '[[(["the", "a"],), ("add_page", "p1", "The red bus"), ("add_page", "p2", "a red car and a bus stop"), ("search", "red bus"), ("search", "the Car"), ("search", "the"), ("search", "plane"), ("words",)]]', gen: `[(["the"],)] + [("add_page", f"p{i}", ${PAGE(6)}) for i in range(4)] + [("search", ${PAGE(3)}) for _ in range(8)] + [("words",)]` }),
  cls({ name: 'RankedSearchEngine', en: '**With ranking.** `add_page(name, text)`; `search(query, k)` → the k best pages that contain **all** (different) query words; score = total number of occurrences of the query words on the page; ties: the name that comes first. Also `more_like(name, k)` → the k other pages that share the most different words with this page (at least one; ties by name).', hi: '**Ranking ke saath.** `add_page(name, text)`; `search(query, k)` → k best pages jinme **saare** (alag) query shabd hon; score = page par query shabdon ki kul ginti; barabari: pehle aane wala naam. Aur `more_like(name, k)` → k doosre pages jo is page se sabse zyada alag shabd share karein (kam se kam ek; barabari naam se).',
    starter: c`class RankedSearchEngine:
    def __init__(self):
        pass

    def add_page(self, name, text):
        pass

    def search(self, query, k):
        pass

    def more_like(self, name, k):
        pass
`,
    sol: c`import heapq
from collections import Counter

class RankedSearchEngine:
    def __init__(self):
        self._index, self._words = {}, {}             # word -> {page: count};  page -> its words

    def add_page(self, name, text):
        counts = Counter(text.split())
        self._words[name] = set(counts)
        for w, n in counts.items():
            self._index.setdefault(w, {})[name] = n

    def search(self, query, k):
        lists = sorted((self._index.get(w, {}) for w in set(query.split())), key=len)
        if not lists:
            return []
        good = [name for name in lists[0] if all(name in d for d in lists)]
        return heapq.nsmallest(k, good, key=lambda name: (-sum(d[name] for d in lists), name))

    def more_like(self, name, k):
        shared = Counter()
        for w in self._words[name]:
            shared.update(self._index[w].keys())
        del shared[name]
        return heapq.nsmallest(k, shared, key=lambda other: (-shared[other], other))`,
    ops: '[[(), ("add_page", "p1", "tea tea milk"), ("add_page", "p2", "tea milk milk milk"), ("add_page", "p3", "tea sugar"), ("search", "tea milk", 5), ("search", "tea", 2), ("more_like", "p1", 5), ("search", "jam", 1)]]', gen: `[()] + [("add_page", f"p{i}", "tea " + ${PAGE(6)}) for i in range(4)] + [("search", ${PAGE(2)}, R.randint(1, 4)) for _ in range(6)] + [("more_like", f"p{R.randint(0, 3)}", R.randint(1, 3)) for _ in range(3)]` }),

  h('Practice: related problems', 'Practice: milte-julte problems'),
  fn({ en: 'A word fits a puzzle (7 different letters) if it contains the puzzle\'s **first** letter and all its letters occur in the puzzle. Return for each puzzle the number of fitting words. (Index: set of letters as a bit mask → number of words; each puzzle has only 64 candidate sets.)', hi: 'Shabd puzzle (7 alag letters) mein fit hota hai agar usme puzzle ka **pehla** letter ho aur uske saare letters puzzle mein hon. Har puzzle ke liye fit shabdon ki ginti return karo. (Index: letters ka set bit mask ke roop mein → shabdon ki ginti; har puzzle ke sirf 64 candidate sets.)', sig: 'fitting_words(words, puzzles)',
    sol: c`def fitting_words(words, puzzles):
    def mask(letters):
        m = 0
        for ch in letters:
            m |= 1 << ord(ch) - 97
        return m

    count = {}
    for w in words:
        m = mask(w)
        count[m] = count.get(m, 0) + 1
    out = []
    for z in puzzles:
        first, rest = mask(z[0]), mask(z[1:])
        total, part = 0, rest
        while True:                            # all subsets of the other six letters
            total += count.get(part | first, 0)
            if part == 0:
                break
            part = (part - 1) & rest
        out.append(total)
    return out`, ref: c`def fitting_words(words, puzzles):
    return [sum(z[0] in w and set(w) <= set(z) for w in words) for z in puzzles]`, gen: '([rand_str(R, R.randint(1, 5), "abcdefgh") for _ in range(8)], ["".join(R.sample("abcdefgh", 7)) for _ in range(4)])', ex: ['fitting_words([\'fh\', \'c\', \'da\', \'aad\', \'h\', \'f\', \'ab\', \'a\'], [\'dfebchg\', \'beacfgd\', \'defhgcb\', \'cgebdha\']) == [0, 1, 0, 1]', 'fitting_words([\'af\', \'fbbe\', \'c\', \'gc\', \'gda\', \'f\', \'b\', \'g\'], [\'fecabhd\', \'gcbhdfa\', \'cehgdfa\', \'bgaefhd\']) == [3, 3, 2, 2]'] }),
  prog({ en: '**Library desk.** Read n, then n book titles (one per line), then q and q queries (one word each). For each query print the numbers (from 1) of the titles that contain the word (any case) separated by spaces, or `none`.', hi: '**Library desk.** n padho, phir n kitaabon ke titles (har line ek), phir q aur q queries (ek-ek shabd). Har query ke liye shabd (koi bhi case) wale titles ke numbers (1 se) space ke saath print karo, ya `none`.',
    sol: c`index = {}
for number in range(1, int(input()) + 1):
    for w in set(input().lower().split()):
        index.setdefault(w, []).append(number)
for _ in range(int(input())):
    print(*index.get(input().strip().lower(), ["none"]))`, inputs: ['3\nThe Blue Umbrella\nA Suitable Umbrella\nBlue Water\n3\nblue\nUMBRELLA\nred'], gen: '(lambda n, q: f"{n}\\n" + "\\n".join(" ".join(R.choice(["Red", "red", "Sun", "moon", "The"]) for _ in range(R.randint(1, 4))) for _ in range(n)) + f"\\n{q}\\n" + "\\n".join(R.choice(["RED", "sun", "Moon", "the", "sky"]) for _ in range(q)))(R.randint(1, 5), R.randint(1, 5))' }),
);
