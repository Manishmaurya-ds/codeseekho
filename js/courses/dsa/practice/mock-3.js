// DSA › Contest and interview sets › DSA in data science and AI. Original lesson for CodeSeekho.
import { c, p, h, tip, warn, ex, quiz, mcq, fn, cls, prog, lesson } from '../kit.js';

export default lesson('dsa-for-ai', 'DSA in data science and AI', 'Data science aur AI mein DSA',
  p(`"I want to do machine learning. Why do I need DSA?" Because behind every library call there is an algorithm from this course, and interviews for data and AI jobs ask you to write it yourself.

| In AI and data work | From this course |
|---|---|
| nearest neighbours, recommendations | heap, k-d tree, hashing |
| text into tokens (BPE) | counting pairs, heap |
| language model picks the next words | beam search with a heap |
| training a network | topological order of the calculations (autograd) |
| decision trees | sort + prefix sums for the best split |
| AUC, ranking metrics | sorting, inversions |
| joining two tables | hash join, merge join |
| data too large for memory | reservoir sampling, sketches |
| speech and translation quality (WER) | edit distance |

In this lesson you build small versions of all these. No libraries: only Python.`,
    `"Mujhe machine learning karni hai. DSA kyun chahiye?" Kyunki har library call ke peeche is course ka koi algorithm hai, aur data/AI jobs ke interviews mein tumse wo khud likhwate hain.

| AI aur data ke kaam mein | Is course se |
|---|---|
| nearest neighbours, recommendations | heap, k-d tree, hashing |
| text se tokens (BPE) | pairs ginna, heap |
| language model agle words chunta hai | heap wala beam search |
| network train karna | calculations ka topological order (autograd) |
| decision trees | best split ke liye sort + prefix sums |
| AUC, ranking metrics | sorting, inversions |
| do tables jodna | hash join, merge join |
| memory se bada data | reservoir sampling, sketches |
| speech aur translation quality (WER) | edit distance |

Is lesson mein tum in sabke chhote versions banate ho. Libraries nahi: sirf Python.`),
  h('A fair sample from an endless stream', 'Anant stream se insaaf wala sample'),
  p(`A stream of clicks never ends, and you want to keep k random ones so that **every click so far has the same chance** to be in the sample. You don't know how many will come.

**Reservoir sampling**: keep the first k. When element number i (from 1) arrives and i > k, draw a random number j from 1 … i. If j ≤ k, the new one replaces the j-th in the sample.

Why is it fair? The new one gets in with chance k/i: right. An old one was in with chance k/(i − 1) and survives with chance 1 − 1/i = (i − 1)/i. Together: k/i as well.`,
    `Clicks ki stream kabhi khatam nahi hoti, aur tum k random rakhna chahte ho taaki **ab tak ke har click ka chance barabar** ho. Kitne aayenge pata nahi.

**Reservoir sampling**: pehle k rakho. Element number i (1 se) aaye aur i > k ho to 1 … i se random j lo. j ≤ k ho to naya, sample ke j-ve ki jagah leta hai.

Insaaf kyun? Naya k/i chance se andar: sahi. Purana k/(i − 1) chance se andar tha aur 1 − 1/i = (i − 1)/i se bachta hai. Milakar: wahi k/i.`),
  ex('Is it really fair?', 'Kya sach mein insaaf hai?', c`import random
from collections import Counter

def sample(stream, k, rng):
    kept = []
    for i, x in enumerate(stream, 1):
        if i <= k:
            kept.append(x)
        else:
            j = rng.randint(1, i)
            if j <= k:
                kept[j - 1] = x
    return kept

rng, count = random.Random(1), Counter()
for _ in range(30000):
    count.update(sample("abcdef", 2, rng))
for x in "abcdef":
    print(x, round(count[x] / 30000, 2))`,
    `- Each letter should be in the sample with chance 2/6 ≈ 0.33. It is.
- Memory: only k elements, for a stream of any length.`,
    `- Har letter 2/6 ≈ 0.33 chance se sample mein hona chahiye. Hai.
- Memory: sirf k elements, chahe stream kitni bhi lambi ho.`),
  h('Automatic derivatives: a topological order', 'Automatic derivatives: topological order'),
  p(`A neural network is a big formula. While calculating, PyTorch remembers **which value was made from which**: a DAG. For training it needs the derivative of the result with respect to every weight. It goes through the DAG in **reverse topological order** and hands the derivatives backwards (chain rule). That is all of *backpropagation*: a graph walk.`,
    `Neural network ek bada formula hai. Calculate karte waqt PyTorch yaad rakhta hai **kaunsi value kisse bani**: DAG. Training ke liye result ka derivative har weight ke hisaab se chahiye. Wo DAG par **ulte topological order** mein chalta hai aur derivatives peeche deta jaata hai (chain rule). Poora *backpropagation* bas yahi hai: graph walk.`),
  ex('A tiny autograd', 'Chhota autograd', c`class Value:
    def __init__(self, data, parents=()):
        self.data, self.parents, self.grad = data, parents, 0.0     # parents: (value, local derivative)

    def __add__(self, other):
        return Value(self.data + other.data, ((self, 1.0), (other, 1.0)))

    def __mul__(self, other):
        return Value(self.data * other.data, ((self, other.data), (other, self.data)))

    def backward(self):
        order, seen = [], set()

        def visit(v):                       # DFS: v comes after everything it was made from
            if id(v) not in seen:
                seen.add(id(v))
                for p, _ in v.parents:
                    visit(p)
                order.append(v)

        visit(self)
        self.grad = 1.0
        for v in reversed(order):
            for p, d in v.parents:
                p.grad += d * v.grad        # chain rule

w, x, b = Value(3.0), Value(2.0), Value(1.0)
y = w * x + b
loss = y * y
loss.backward()
print("loss", loss.data, "| d/dw", w.grad, "| d/dx", x.grad, "| d/db", b.grad)`,
    `- loss = (3 · 2 + 1)² = 49. By hand: d/dw = 2 · 7 · x = 28. Correct!
- \`+=\` is important: y is used twice, and both ways add up.
- Real libraries do the same with whole tables of numbers.`,
    `- loss = (3 · 2 + 1)² = 49. Haath se: d/dw = 2 · 7 · x = 28. Sahi!
- \`+=\` zaroori hai: y do baar use hua, dono raaste judte hain.
- Asli libraries numbers ki poori tables ke saath yahi karti hain.`),
  quiz(
    mcq('The stream has given 100 elements, your reservoir holds 10. With which chance is element 101 taken?', 'Stream ne 100 elements diye, reservoir mein 10. Element 101 kis chance se liya jaata hai?', ['10/101', '1/10', '1/101', '10/100'], 0, 'k / i.', 'k / i.'),
    mcq('Why does backpropagation go through the graph in reverse topological order?', 'Backpropagation graph par ulte topological order mein kyun chalta hai?', [['A value needs all contributions from later values before it passes on its own', 'Value ko aage dene se pehle baad ki saari values se hissa chahiye'], ['It is faster than forwards', 'Aage se tez hai'], ['Because lists are reversed in Python', 'Kyunki Python mein lists ulti hoti hain']], 0, 'Otherwise a part of the derivative would be missing.', 'Warna derivative ka ek hissa chhoot jaata.'),
    mcq('Two tables with 1 million rows each are joined on `id`. Fastest simple way?', '10-10 lakh rows ki do tables `id` par jodni hain. Sabse tez aasaan tareeka?', [['Put one into a dict, walk through the other', 'Ek dict mein daalo, doosri par chalo'], ['Two nested loops', 'Do nested loops'], ['Sort only one table', 'Sirf ek table sort karo']], 0, 'O(n + m): a hash join.', 'O(n + m): hash join.'),
  ),

  h('Practice: streams', 'Practice: streams'),
  fn({ en: '**The reservoir by hand.** So that it can be tested, the random numbers are given: `draws[i]` is the number j drawn for the i-th element behind the first k (1 ≤ j ≤ its number in the stream). Return the sample at the end.', hi: '**Haath se reservoir.** Test ho sake isliye random numbers diye hain: `draws[i]` pehle k ke baad wale i-ve element ke liye nikla number j (1 ≤ j ≤ stream mein uska number). Ant ka sample return karo.', sig: 'reservoir(stream, k, draws)',
    sol: c`def reservoir(stream, k, draws):
    kept = []
    for i, x in enumerate(stream):
        if i < k:
            kept.append(x)
        elif draws[i - k] <= k:
            kept[draws[i - k] - 1] = x
    return kept`, gen: '(lambda n, k: (rand_list(R, n, 1, 99), k, [R.randint(1, i) for i in range(k + 1, n + 1)]))(R.randint(1, 12), R.randint(1, 4))', ex: ['reservoir([5, 6, 7, 8, 9], 2, [3, 1, 2]) == [8, 9]'] }),
  fn({ en: '**Counting with little memory** (count–min sketch). `rows` hash rows with `width` counters; word w goes in row r to the place (sum of the letter codes · (r + 1) + r) % width. After all words of the stream, return the **estimate** for `word`: the smallest of its counters. (It is never too small. Why?)', hi: '**Kam memory mein ginti** (count–min sketch). `rows` hash rows, har ek mein `width` counters; word w row r mein jagah (letter codes ka jod · (r + 1) + r) % width par jaata hai. Stream ke saare words ke baad `word` ka **andaza** return karo: uske counters mein sabse chhota. (Kabhi kam nahi hota. Kyun?)', sig: 'sketch_estimate(stream, word, rows, width)',
    sol: c`def sketch_estimate(stream, word, rows, width):
    def places(w):
        code = sum(map(ord, w))
        return [(code * (r + 1) + r) % width for r in range(rows)]

    table = [[0] * width for _ in range(rows)]
    for w in stream:
        for r, p in enumerate(places(w)):
            table[r][p] += 1
    return min(table[r][p] for r, p in enumerate(places(word)))`, gen: '([R.choice(["ai", "ml", "tea", "dog", "sun", "pi"]) for _ in range(R.randint(0, 12))], R.choice(["ai", "ml", "tea", "cat"]), R.randint(1, 3), R.randint(2, 7))', ex: ['sketch_estimate(["ai", "ml", "ai"], "ai", 2, 50) == 2'] }),

  h('Practice: neighbours and groups', 'Practice: neighbours aur groups'),
  fn({ en: '**k nearest neighbours.** `train`: list of `(point, label)`, points are tuples; `x` a point. Return the most frequent label among the k nearest (squared Euclidean distance; equal distances: earlier in the list; equal votes: the label whose nearest member comes first). Heap, not a full sort.', hi: '**k nearest neighbours.** `train`: `(point, label)` ki list, points tuples; `x` ek point. k sabse paas mein sabse zyada baar aaya label return karo (squared Euclidean doori; barabar doori: list mein pehle; barabar votes: jiska sabse paas ka member pehle aaye). Heap, poora sort nahi.', sig: 'knn(train, x, k)',
    sol: c`from collections import Counter
from heapq import nsmallest

def knn(train, x, k):
    near = nsmallest(k, range(len(train)), key=lambda i: (sum((a - b) ** 2 for a, b in zip(train[i][0], x)), i))
    votes = Counter(train[i][1] for i in near)               # keeps the order of first appearance
    return max(votes, key=votes.get)`, gen: '([((R.randint(0, 6), R.randint(0, 6)), R.choice(["cat", "dog", "cow"])) for _ in range(R.randint(1, 9))], (R.randint(0, 6), R.randint(0, 6)), R.randint(1, 5))', ex: ['knn([((0, 0), "cat"), ((1, 0), "dog"), ((0, 2), "dog"), ((9, 9), "cat")], (0, 0), 3) == "dog"'] }),
  fn({ en: '**One round of k-means** in one dimension. `points` (numbers), `centres` (rising). Each point goes to its nearest centre (equal: the left one); then each centre moves to the average of its points (without points it stays). Repeat until nothing changes. Return the centres.', hi: '**k-means** ek dimension mein. `points` (numbers), `centres` (badhte). Har point sabse paas ke centre par (barabar: baayan); phir har centre apne points ke average par (points na hon to wahin). Dohrao jab tak kuch na badle. Centres return karo.', sig: 'k_means(points, centres)', mode: 'lambda g, w, a: len(g) == len(w) and all(abs(x - y) < 1e-9 for x, y in zip(g, w))',
    sol: c`def k_means(points, centres):
    centres = list(map(float, centres))
    while True:
        groups = [[] for _ in centres]
        for x in points:
            i = min(range(len(centres)), key=lambda i: (abs(x - centres[i]), i))
            groups[i].append(x)
        new = [sum(g) / len(g) if g else c for g, c in zip(groups, centres)]
        if new == centres:
            return centres
        centres = new`, gen: '(rand_list(R, R.randint(1, 10), 0, 30), sorted(R.sample(range(31), R.randint(1, 3))))', ex: ['k_means([1, 2, 3, 10, 11, 12], [1, 2]) == [2.0, 11.0]'] }),
  fn({ en: '**Similar documents.** Each document is a dict word → count. The cosine similarity is (dot product) / (length · length). Return the index pair (i, j), i < j, with the largest similarity (first one if equal, compare with tolerance 1e-12). Loop over the smaller dict only.', hi: '**Milte-julte documents.** Har document dict word → ginti. Cosine similarity = (dot product) / (length · length). Sabse zyada similarity wala index pair (i, j), i < j return karo (barabar: pehla, tolerance 1e-12). Sirf chhote dict par loop.', sig: 'closest_documents(docs)', one: true,
    sol: c`from math import sqrt

def closest_documents(docs):
    size = [sqrt(sum(v * v for v in d.values())) for d in docs]
    best, answer = -1.0, None
    for j in range(len(docs)):
        for i in range(j):
            a, b = sorted((docs[i], docs[j]), key=len)
            s = sum(v * b.get(w, 0) for w, v in a.items()) / (size[i] * size[j])
            if s > best + 1e-12 or abs(s - best) <= 1e-12 and (i, j) < answer:
                best, answer = max(best, s), (i, j)
    return answer`, ref: c`def closest_documents(docs):
    from fractions import Fraction
    def s2(i, j):
        a, b = docs[i], docs[j]
        d = sum(v * b.get(w, 0) for w, v in a.items())
        return Fraction(d * d, sum(v * v for v in a.values()) * sum(v * v for v in b.values()))
    n = len(docs)
    return min(((-s2(i, j), i, j) for i in range(n) for j in range(i + 1, n)))[1:]`, gen: '[{w: R.randint(1, 3) for w in R.sample(["ai", "data", "code", "math"], R.randint(1, 4))} for _ in range(R.randint(2, 5))]', ex: ['closest_documents([{"ai": 2}, {"code": 1}, {"ai": 5, "code": 1}]) == (0, 2)'] }),
  fn({ en: '**The same customer.** Records are `[name, contact, contact, …]`. Two records belong to one person if they share a contact (also through others). Return the number of persons and the size of the largest group of records: `(persons, largest)`.', hi: '**Wahi customer.** Records `[name, contact, contact, …]`. Do records ek hi insaan ke hain agar contact common ho (doosron ke zariye bhi). `(insaan, sabse bada)` return karo: insaanon ki ginti aur records ke sabse bade group ka size.', sig: 'merge_customers(records)', one: true,
    sol: c`def merge_customers(records):
    group = list(range(len(records)))

    def find(x):
        while group[x] != x:
            group[x] = group[group[x]]
            x = group[x]
        return x

    owner = {}
    for i, row in enumerate(records):
        for contact in row[1:]:
            if contact in owner:
                group[find(i)] = find(owner[contact])
            else:
                owner[contact] = i
    sizes = {}
    for i in range(len(records)):
        r = find(i)
        sizes[r] = sizes.get(r, 0) + 1
    return len(sizes), max(sizes.values(), default=0)`, ref: c`def merge_customers(records):
    g = [(set(r[1:]), 1) for r in records]
    ch = True
    while ch:
        ch = False
        for i in range(len(g)):
            for j in range(i):
                if g[i][0] & g[j][0]:
                    a, b = g.pop(i), g.pop(j)
                    g.append((a[0] | b[0], a[1] + b[1]))
                    ch = True
                    break
            if ch:
                break
    return len(g), max((k for _, k in g), default=0)`, gen: '[["p"] + R.sample(["m1", "m2", "t1", "t2", "t3", "x"], R.randint(0, 2)) for _ in range(R.randint(0, 7))]', ex: ['merge_customers([["Asha", "a@x", "91"], ["A. Rao", "91", "b@x"], ["Bala", "c@x"]]) == (2, 2)'] }),

  h('Practice: text and language models', 'Practice: text aur language models'),
  fn({ en: '**Learning tokens (BPE).** `words`: dict word → frequency; at first every letter is a token. `merges` times: find the most frequent pair of neighbouring tokens (weighted; equal: the alphabetically smallest pair) and join it everywhere from left to right. Stop early if no pair is left. Return the list of the joined pairs.', hi: '**Tokens seekhna (BPE).** `words`: dict word → frequency; shuru mein har letter token. `merges` baar: sabse zyada aane wala padosi tokens ka pair (weighted; barabar: alphabet mein sabse chhota) dhoondho aur har jagah baayen se daayen jodo. Pair na bache to ruko. Jode hue pairs ki list return karo.', sig: 'learn_tokens(words, merges)',
    sol: c`from collections import Counter

def learn_tokens(words, merges):
    split = {w: list(w) for w in words}
    out = []
    for _ in range(merges):
        count = Counter()
        for w, tokens in split.items():
            for pair in zip(tokens, tokens[1:]):
                count[pair] += words[w]
        if not count:
            break
        best = min(count, key=lambda q: (-count[q], q))
        out.append(best)
        for w, tokens in split.items():
            new, i = [], 0
            while i < len(tokens):
                if tuple(tokens[i:i + 2]) == best:
                    new.append(tokens[i] + tokens[i + 1])
                    i += 2
                else:
                    new.append(tokens[i])
                    i += 1
            split[w] = new
    return out`, gen: '({rand_str(R, R.randint(1, 6), "abc"): R.randint(1, 5) for _ in range(R.randint(1, 5))}, R.randint(0, 5))', ex: ['learn_tokens({"tea": 4, "team": 3, "meat": 2}, 2) == [("e", "a"), ("t", "ea")]'] }),
  fn({ en: '**Beam search.** `steps[t]`: dict word → probability at step t (independent here). Keep after each step only the `width` most probable sentences (equal: alphabetically first as lists). Return the final sentences as lists of words, best first.', hi: '**Beam search.** `steps[t]`: step t par dict word → probability (yahan independent). Har step ke baad sirf `width` sabse zyada probability wale sentences rakho (barabar: lists ke roop mein alphabet mein pehle). Antim sentences words ki lists, best pehle, return karo.', sig: 'beam_search(steps, width)',
    sol: c`def beam_search(steps, width):
    beam = [(1, [])]
    for options in steps:
        new = [(p * q, words + [w]) for p, words in beam for w, q in options.items()]
        beam = sorted(new, key=lambda x: (-x[0], x[1]))[:width]
    return [words for _, words in beam]`, gen: '([{w: 2 ** -R.randint(1, 4) for w in R.sample(["a", "b", "c", "d"], R.randint(1, 4))} for _ in range(R.randint(1, 4))], R.randint(1, 4))', ex: ['beam_search([{"i": 0.5, "we": 0.25}, {"like": 0.5, "love": 0.25}], 2) == [["i", "like"], ["i", "love"]]'] }),
  fn({ en: '**Word error rate.** Speech recognition is measured by the edit distance of the **words** (replace, insert, delete) divided by the number of words in the correct text (≥ 1). Return it.', hi: '**Word error rate.** Speech recognition ko **words** ki edit distance (badlo, daalo, hatao) bhaag sahi text ke words (≥ 1) se naapte hain. Return karo.', sig: 'word_error_rate(correct, heard)', mode: 'float',
    sol: c`def word_error_rate(correct, heard):
    a, b = correct.split(), heard.split()
    row = list(range(len(b) + 1))
    for i, x in enumerate(a, 1):
        new = [i]
        for j, y in enumerate(b, 1):
            new.append(min(row[j] + 1, new[j - 1] + 1, row[j - 1] + (x != y)))
        row = new
    return row[-1] / len(a)`, ref: c`def word_error_rate(correct, heard):
    from functools import lru_cache
    a, b = correct.split(), heard.split()
    @lru_cache(None)
    def d(i, j):
        if i == 0 or j == 0:
            return i + j
        return min(d(i - 1, j) + 1, d(i, j - 1) + 1, d(i - 1, j - 1) + (a[i - 1] != b[j - 1]))
    return d(len(a), len(b)) / len(a)`, gen: '(" ".join(R.choice(["we", "go", "to", "sea"]) for _ in range(R.randint(1, 7))), " ".join(R.choice(["we", "go", "to", "sea"]) for _ in range(R.randint(0, 7))))', ex: ['word_error_rate("turn the lights on", "turn lights off") == 0.5'] }),

  h('Practice: tables and metrics', 'Practice: tables aur metrics'),
  fn({ en: '**Area under the ROC curve.** `scores` and `labels` (0/1, both occur). AUC = the share of pairs (positive, negative) in which the positive one has the higher score; equal scores count ½. O(n log n).', hi: '**ROC curve ke neeche ka area.** `scores` aur `labels` (0/1, dono hain). AUC = (positive, negative) pairs ka wo hissa jisme positive ka score zyada; barabar ½ ginta hai. O(n log n).', sig: 'auc(scores, labels)', mode: 'float',
    sol: c`def auc(scores, labels):
    order = sorted(zip(scores, labels))
    good = below = i = 0
    while i < len(order):
        j = pos = neg = 0
        while i + j < len(order) and order[i + j][0] == order[i][0]:      # a block of equal scores
            if order[i + j][1]:
                pos += 1
            else:
                neg += 1
            j += 1
        good += pos * (below + neg / 2)
        below += neg
        i += j
    return good / (sum(labels) * (len(labels) - sum(labels)))`, ref: c`def auc(scores, labels):
    P = [s for s, l in zip(scores, labels) if l]
    N = [s for s, l in zip(scores, labels) if not l]
    return sum(1 if p > n else 0.5 if p == n else 0 for p in P for n in N) / (len(P) * len(N))`, gen: '(lambda n: (rand_list(R, n, 1, 6), (lambda q: R.sample(q, n))([1, 0] + rand_list(R, n - 2, 0, 1))))(R.randint(2, 10))', ex: ['auc([8, 6, 5, 3], [1, 0, 1, 0]) == 0.75'] }),
  fn({ en: '**The best split** of a decision tree. One feature `x`, labels `y` (0/1). For a border t the data is split into x ≤ t and x > t; the cost is the number of wrong ones if each side predicts its majority. Try the borders at the values of x except the largest. Return `(cost, t)` with the smallest cost (smallest t if equal), or None if all x are equal. O(n log n).', hi: 'Decision tree ka **best split**. Ek feature `x`, labels `y` (0/1). Border t data ko x ≤ t aur x > t mein baant-ta hai; kharcha = galat ki ginti agar har side apni majority bole. Borders x ki values, sabse badi chhodkar. Sabse kam kharche wala `(kharcha, t)` (barabar: chhota t), ya saare x barabar hon to None. O(n log n).', sig: 'tree_border(x, y)',
    sol: c`def tree_border(x, y):
    data, ones, n = sorted(zip(x, y)), sum(y), len(x)
    best, left_ones = None, 0
    for i, (v, label) in enumerate(data[:-1], 1):
        left_ones += label
        if v == data[i][0]:
            continue                                   # a border can't lie between equal values
        right_ones = ones - left_ones
        cost = min(left_ones, i - left_ones) + min(right_ones, n - i - right_ones)
        if best is None or cost < best[0]:
            best = (cost, v)
    return best`, ref: c`def tree_border(x, y):
    o = []
    for t in sorted(set(x))[:-1]:
        c = 0
        for side in (True, False):
            q = [b for a, b in zip(x, y) if (a <= t) == side]
            c += min(q.count(0), q.count(1))
        o.append((c, t))
    return min(o) if o else None`, gen: '(lambda n: (rand_list(R, n, 1, 8), rand_list(R, n, 0, 1)))(R.randint(1, 10))', ex: ['tree_border([1, 2, 3, 4], [0, 0, 1, 1]) == (0, 2)', 'tree_border([5, 5], [0, 1]) == None'] }),
  fn({ en: '**Hash join.** Two tables as lists of dicts, both with the column `key`. Return the *inner join* as a list of merged dicts, in the order of the left table (and for each left row in the order of the right one). If another column name occurs in both, the right one gets the suffix `_r`.', hi: '**Hash join.** Do tables dicts ki lists, dono mein column `key`. *Inner join* merged dicts ki list return karo, left table ke kram mein (aur har left row ke liye right ke kram mein). Koi aur column naam dono mein ho to right wale ko suffix `_r`.', sig: 'hash_join(left, right, key)',
    sol: c`def hash_join(left, right, key):
    rows = {}
    for r in right:
        rows.setdefault(r[key], []).append(r)
    out = []
    for a in left:
        for b in rows.get(a[key], []):
            new = dict(a)
            for column, value in b.items():
                if column != key:
                    new[column + "_r" if column in a else column] = value
            out.append(new)
    return out`, gen: '([{"id": R.randint(1, 4), "x": i} for i in range(R.randint(0, 5))], [{"id": R.randint(1, 4), **({"x": 10 + i} if R.random() < .5 else {"z": 20 + i})} for i in range(R.randint(0, 5))], "id")', ex: ['hash_join([{"id": 1, "n": "Asha"}, {"id": 2, "n": "Bala"}], [{"id": 2, "n": 7}, {"id": 2, "n": 8}], "id") == [{"id": 2, "n": "Bala", "n_r": 7}, {"id": 2, "n": "Bala", "n_r": 8}]'] }),
  fn({ en: '**Sessions.** Clicks `(user, minute)` in any order. A user\'s session ends when more than `gap` minutes pass without a click. Return the sorted list `(user, start, end, clicks)`.', hi: '**Sessions.** Clicks `(user, minute)` kisi bhi kram mein. User ka session tab khatam jab `gap` se zyada minutes bina click ke jaayein. Sorted list `(user, start, end, clicks)` return karo.', sig: 'sessions(clicks, gap)',
    sol: c`def sessions(clicks, gap):
    out = []
    for user, t in sorted(clicks):
        if out and out[-1][0] == user and t - out[-1][2] <= gap:
            _, start, _, k = out[-1]
            out[-1] = (user, start, t, k + 1)
        else:
            out.append((user, t, t, 1))
    return out`, gen: '([(R.choice("ab"), R.randint(0, 60)) for _ in range(R.randint(0, 10))], R.randint(1, 15))', ex: ['sessions([("a", 5), ("b", 1), ("a", 9), ("a", 30)], 10) == [("a", 5, 9, 2), ("a", 30, 30, 1), ("b", 1, 1, 1)]'] }),
  fn({ en: '**Order of the calculations.** `graph`: dict name → list of the names it is computed from (inputs have []). For training, return the reverse topological order in which the derivatives can be handed back, beginning with `loss`: a value may only come when **all** values that use it (and lead to loss) were there. Always the alphabetically first possible. Values that don\'t influence the loss are left out.', hi: '**Calculations ka kram.** `graph`: dict naam → jin naamon se bana (inputs ka []). Training ke liye ulta topological order, `loss` se shuru, jisme derivatives wapas diye ja sakein: value tabhi aaye jab use karne wali **saari** values (jo loss tak jaati hain) aa chuki hon. Hamesha alphabet mein pehla mumkin. Jo values loss ko asar nahi kartin wo nahi.', sig: 'backward_order(graph, loss)',
    sol: c`from heapq import heappop, heappush

def backward_order(graph, loss):
    needed, stack = {loss}, [loss]
    while stack:
        for x in graph[stack.pop()]:
            if x not in needed:
                needed.add(x)
                stack.append(x)
    users = dict.fromkeys(needed, 0)
    for v in needed:
        for x in set(graph[v]):
            users[x] += 1
    heap, order = [loss], []
    while heap:
        v = heappop(heap)
        order.append(v)
        for x in set(graph[v]):
            users[x] -= 1
            if users[x] == 0:
                heappush(heap, x)
    return order`, ref: c`def backward_order(graph, loss):
    need = {loss}
    for _ in graph:
        need |= {x for v in need for x in graph[v]}
    out = []
    while len(out) < len(need):
        out.append(min(v for v in need if v not in out and all(v not in graph[u] or u in out for u in need)))
    return out`, gen: '(lambda V: ({v: [w for w in V[:i] if R.random() < .5] for i, v in enumerate(V)}, V[-1]))(R.sample("abcdefg", R.randint(1, 7)))', ex: ['backward_order({"w": [], "x": [], "p": ["w", "x"], "loss": ["p", "w"], "z": ["x"]}, "loss") == ["loss", "p", "w", "x"]'] }),
);
