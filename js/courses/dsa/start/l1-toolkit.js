// DSA › Getting ready › 1. The Python toolkit for DSA. Original lesson written for CodeSeekho.
import { c, p, h, tip, warn, ex, show, quiz, mcq, out, fn, lesson } from '../kit.js';

export default lesson('python-toolkit', 'The Python toolkit for DSA: what every operation costs', 'DSA ke liye Python toolkit: har operation ki keemat',
  p(`**Data structures** are ways of organising data (a list, a dictionary, a tree, a graph). **Algorithms** are step-by-step methods that work on that data (searching, sorting, finding a shortest path). Choosing the right pair is the difference between a program that answers in 0.01 seconds and one that takes an hour.

Real systems depend on this every day: Google Maps finds routes with graph algorithms, Instagram's feed is ranked with heaps and sorting, autocomplete uses tries, UPI and banking systems use hash tables and B-trees inside their databases, and every machine-learning library is built on arrays and matrix algorithms. That's why every product company (and every IITM BS PDSA exam) tests DSA.

Python already gives you powerful data structures. Before writing your own, you must know **what each built-in operation costs**, because a single wrong choice (\`x in some_list\` inside a loop) can turn a fast solution into a slow one.`,
    `**Data structures** data ko organise karne ke tareeke hain (list, dictionary, tree, graph). **Algorithms** us data par kaam karne ke kadam-dar-kadam tareeke hain (search, sort, sabse chhota raasta dhoondhna). Sahi jodi chunna hi 0.01 second mein jawab dene wale program aur ek ghanta lene wale program ka farak hai.

Asli systems roz isi par chalte hain: Google Maps graph algorithms se raaste dhoondhta hai, Instagram feed heaps aur sorting se rank hoti hai, autocomplete tries use karta hai, UPI aur banking systems apne databases ke andar hash tables aur B-trees use karte hain, aur har machine-learning library arrays aur matrix algorithms par bani hai. Isiliye har product company (aur har IITM BS PDSA exam) DSA test karti hai.

Python pehle se taakatwar data structures deta hai. Apne banane se pehle aapko **har built-in operation ki keemat** pata honi chahiye, kyunki ek galat chunaav (loop ke andar \`x in some_list\`) tez solution ko dheema bana deta hai.`),

  h('What each operation costs (n = number of items)', 'Har operation ki keemat (n = items ki ginti)'),
  p(`| Structure | Fast: O(1) | Slow: O(n) | Notes |
|---|---|---|---|
| \`list\` | \`a[i]\`, \`a[i] = x\`, \`append\`, \`pop()\` (from the end), \`len\` | \`x in a\`, \`insert(0, x)\`, \`pop(0)\`, \`remove(x)\`, \`index(x)\`, slicing \`a[i:j]\` (O(j−i)) | a dynamic array |
| \`dict\` | \`d[k]\`, \`d[k] = v\`, \`k in d\`, \`del d[k]\`, \`get\` | looping over all items | a hash table (average case) |
| \`set\` | \`add\`, \`discard\`, \`x in s\` | \`s \\| t\`, \`s & t\` (O(len)) | a hash table without values |
| \`collections.deque\` | \`append\`, \`appendleft\`, \`pop\`, \`popleft\` | \`d[i]\` in the middle | a double-ended queue |
| \`heapq\` on a list | \`heap[0]\` (the smallest) | building with heappush n times = O(n log n) | push/pop are **O(log n)**; \`heapify\` is O(n) |
| \`bisect\` on a sorted list | | \`insort\` (shifts items, O(n)) | search is **O(log n)** |
| \`str\` | \`s[i]\`, \`len\` | \`s + t\`, \`s.find\`, \`x in s\`, \`replace\` | immutable: every change makes a new string |
| \`sorted(a)\`, \`a.sort()\` | | | **O(n log n)**, stable (Timsort) |

Rule of thumb for interviews: a computer does about **10⁷–10⁸ simple Python steps per second**. With n = 10⁵, an O(n²) solution (10¹⁰ steps) is too slow, O(n log n) (about 1.7 × 10⁶) is fine.`,
    `| Structure | Tez: O(1) | Dheema: O(n) | Notes |
|---|---|---|---|
| \`list\` | \`a[i]\`, \`a[i] = x\`, \`append\`, \`pop()\` (aakhir se), \`len\` | \`x in a\`, \`insert(0, x)\`, \`pop(0)\`, \`remove(x)\`, \`index(x)\`, slicing \`a[i:j]\` (O(j−i)) | dynamic array |
| \`dict\` | \`d[k]\`, \`d[k] = v\`, \`k in d\`, \`del d[k]\`, \`get\` | saare items par loop | hash table (average case) |
| \`set\` | \`add\`, \`discard\`, \`x in s\` | \`s \\| t\`, \`s & t\` (O(len)) | bina values ki hash table |
| \`collections.deque\` | \`append\`, \`appendleft\`, \`pop\`, \`popleft\` | beech mein \`d[i]\` | double-ended queue |
| list par \`heapq\` | \`heap[0]\` (sabse chhota) | n baar heappush se banana = O(n log n) | push/pop **O(log n)**; \`heapify\` O(n) |
| sorted list par \`bisect\` | | \`insort\` (items khisakata hai, O(n)) | search **O(log n)** |
| \`str\` | \`s[i]\`, \`len\` | \`s + t\`, \`s.find\`, \`x in s\`, \`replace\` | immutable: har badlaav nayi string banata hai |
| \`sorted(a)\`, \`a.sort()\` | | | **O(n log n)**, stable (Timsort) |

Interview ka thumb rule: computer har second lagbhag **10⁷–10⁸ saade Python kadam** karta hai. n = 10⁵ par O(n²) solution (10¹⁰ kadam) bahut dheema, O(n log n) (lagbhag 1.7 × 10⁶) theek hai.`),

  ex('Membership: list vs set', 'Membership: list vs set', c`import time

nums = list(range(20000))
as_set = set(nums)
queries = range(0, 40000, 7)

t = time.perf_counter()
hits_list = sum(1 for q in queries if q in nums)      # O(n) per lookup
t_list = time.perf_counter() - t

t = time.perf_counter()
hits_set = sum(1 for q in queries if q in as_set)     # O(1) per lookup
t_set = time.perf_counter() - t

print(hits_list == hits_set)
print("set is faster:", t_set < t_list)`,
    `- \`q in nums\` checks the items one by one (up to 20,000 comparisons per query). \`q in as_set\` hashes \`q\` and jumps straight to the right slot.
- Both give the same count (\`True\`), but the set version is many times faster. Converting a list to a set once (O(n)) and then doing many lookups is one of the most common interview optimisations.`,
    `- \`q in nums\` items ek-ek karke check karta hai (har query par 20,000 tak comparisons). \`q in as_set\` \`q\` ka hash nikaal kar seedha sahi jagah jaata hai.
- Dono same ginti dete hain (\`True\`), lekin set wala kai guna tez hai. List ko ek baar set banana (O(n)) aur phir bahut lookups karna interview ka sabse aam optimisation hai.`),
  ex('Counter, defaultdict and deque', 'Counter, defaultdict aur deque', c`from collections import Counter, defaultdict, deque

votes = ["red", "blue", "red", "green", "red", "blue"]
count = Counter(votes)
print(count.most_common(2))          # the 2 most common with their counts

by_first = defaultdict(list)
for w in ["apple", "avocado", "banana", "blueberry", "cherry"]:
    by_first[w[0]].append(w)          # no KeyError: a new key starts as []
print(dict(by_first))

q = deque([1, 2, 3])
q.appendleft(0)                       # O(1); list.insert(0, x) would be O(n)
q.append(4)
print(q.popleft(), q.pop(), list(q))`,
    `- \`Counter\` counts in one pass; \`most_common(2)\` gives \`[('red', 3), ('blue', 2)]\`.
- \`defaultdict(list)\` creates an empty list the first time a key is used, so grouping needs no \`if key not in d\` check.
- A \`deque\` is fast at **both** ends: \`appendleft\` and \`popleft\` are O(1). Use it for queues and BFS instead of \`list.pop(0)\`.`,
    `- \`Counter\` ek pass mein ginta hai; \`most_common(2)\` \`[('red', 3), ('blue', 2)]\` deta hai.
- \`defaultdict(list)\` key pehli baar use hone par khaali list banata hai, isliye grouping ko \`if key not in d\` check nahi chahiye.
- \`deque\` **dono** siron par tez hai: \`appendleft\` aur \`popleft\` O(1). Queues aur BFS ke liye \`list.pop(0)\` ki jagah ise use karo.`),
  ex('heapq and bisect in one minute', 'Ek minute mein heapq aur bisect', c`import heapq, bisect

scores = [70, 95, 60, 88, 75]
heapq.heapify(scores)                  # O(n): smallest item moves to index 0
print(heapq.heappop(scores))           # 60, the smallest
print(heapq.nlargest(2, scores))       # [95, 88]

marks = [35, 50, 62, 78, 90]          # must be sorted
print(bisect.bisect_left(marks, 62))   # 2: index where 62 is (or would go)
bisect.insort(marks, 70)               # keeps the list sorted
print(marks)`,
    `- \`heapify\` rearranges the list into a **min-heap** (index 0 is always the smallest). \`heappop\` removes it in O(log n). Heaps power "top k", schedulers and Dijkstra's algorithm (later lessons).
- \`bisect_left\` does a binary search on a **sorted** list in O(log n). \`insort\` finds the place and inserts, keeping the list sorted.`,
    `- \`heapify\` list ko **min-heap** banata hai (index 0 hamesha sabse chhota). \`heappop\` use O(log n) mein hatata hai. Heaps "top k", schedulers aur Dijkstra algorithm (aage ke lessons) chalaate hain.
- \`bisect_left\` **sorted** list par O(log n) mein binary search karta hai. \`insort\` jagah dhoondh kar daalta hai, list sorted rehti hai.`),
  tip(`How to practise: (1) read the problem and write 2–3 tiny examples yourself, including edge cases (empty list, one item, duplicates, negatives); (2) say the brute-force idea and its Big-O; (3) improve it with the right data structure; (4) code it; (5) test it on your examples. Every problem here is checked automatically on many random inputs, so edge cases you forget will show up.`,
    `Practice kaise karein: (1) problem padho aur khud 2–3 chhote examples likho, edge cases samet (khaali list, ek item, duplicates, negatives); (2) brute-force idea aur uska Big-O bolo; (3) sahi data structure se behtar banao; (4) code karo; (5) apne examples par test karo. Yahan har problem bahut saare random inputs par apne aap check hoti hai, isliye bhoole hue edge cases saamne aa jaayenge.`),
  warn(`\`list.pop(0)\`, \`list.insert(0, x)\` and \`x in list\` inside a loop are the three most common reasons a correct Python solution gets "Time Limit Exceeded". Use a \`deque\` or a \`set\` instead.`,
    `Loop ke andar \`list.pop(0)\`, \`list.insert(0, x)\` aur \`x in list\` sahi Python solution ke "Time Limit Exceeded" hone ki teen sabse aam wajah hain. Iske bajaye \`deque\` ya \`set\` use karo.`),

  quiz(
    mcq('Which operation is O(n) on a Python list?', 'Python list par kaunsa operation O(n) hai?', ['a[5]', 'a.append(x)', 'a.insert(0, x)', 'len(a)'], 2, 'Inserting at the front shifts every item one place.', 'Aage insert karne se har item ek jagah khisakta hai.'),
    mcq('Average cost of `k in d` for a dict d?', 'Dict d ke liye `k in d` ki average keemat?', ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)'], 0, 'Dicts are hash tables.', 'Dicts hash tables hain.'),
    mcq('Best structure for a queue (add at the back, remove from the front)?', 'Queue ke liye sabse achha structure (peeche daalo, aage se nikaalo)?', ['list with pop(0)', 'collections.deque', 'set', 'str'], 1, 'popleft is O(1).', 'popleft O(1) hai.'),
    mcq('heapq gives you quick access to…', 'heapq kis cheez tak jaldi pahunch deta hai?', [['the smallest item', 'sabse chhota item'], ['the largest item', 'sabse bada item'], ['the middle item', 'beech ka item']], 0, 'Python heaps are min-heaps; negate values for a max-heap.', 'Python heaps min-heaps hain; max-heap ke liye values ko minus karo.'),
    mcq('bisect works correctly only if the list is…', 'bisect sahi tabhi chalta hai jab list…', [['sorted', 'sorted ho'], ['short', 'chhoti ho'], ['made of strings', 'strings ki ho']], 0, 'Binary search needs order.', 'Binary search ko kram chahiye.'),
    mcq('With n = 100,000, which complexity is usually too slow in Python?', 'n = 100,000 par Python mein kaunsi complexity aam taur par bahut dheemi?', ['O(n)', 'O(n log n)', 'O(n²)', 'O(log n)'], 2, '10¹⁰ steps take hours.', '10¹⁰ kadam ghanton lete hain.'),
    out('from collections import Counter\nprint(Counter("banana").most_common(1))', "[('a', 3)]", "'a' appears 3 times.", "'a' 3 baar aata hai."),
    out('import bisect\nprint(bisect.bisect_left([1, 3, 3, 5], 3), bisect.bisect_right([1, 3, 3, 5], 3))', '1 3', 'left = first position of 3, right = after the last 3.', 'left = 3 ki pehli jagah, right = aakhri 3 ke baad.'),
    out('import heapq\nh = [5, 1, 4]\nheapq.heapify(h)\nheapq.heappush(h, 0)\nprint(h[0], len(h))', '0 4', 'The smallest item is always at index 0.', 'Sabse chhota item hamesha index 0 par.'),
    out('from collections import deque\nd = deque([1, 2, 3, 4])\nd.rotate(1)\nprint(list(d))', '[4, 1, 2, 3]', 'rotate(1) moves the last item to the front.', 'rotate(1) aakhri item ko aage le aata hai.'),
  ),

  h('Practice: use the right tool', 'Practice: sahi tool use karo'),
  fn({ en: 'Return how many numbers in `nums` are even.', hi: '`nums` mein kitne numbers even hain, return karo.', sig: 'count_evens(nums)', one: true,
    sol: c`def count_evens(nums):
    return sum(1 for x in nums if x % 2 == 0)`, gen: 'rand_list(R)', ex: ['count_evens([1, 2, 4, 7]) == 2', 'count_evens([]) == 0'] }),
  fn({ en: 'Return the items of `nums` with duplicates removed, keeping the **first** occurrence order. Use a set to remember what you have seen.', hi: '`nums` ke items duplicates hata kar return karo, **pehli** baar aane ka kram rakhte hue. Dekhe hue items yaad rakhne ke liye set use karo.', sig: 'unique_in_order(nums)', one: true,
    sol: c`def unique_in_order(nums):
    seen, out = set(), []
    for x in nums:
        if x not in seen:
            seen.add(x)
            out.append(x)
    return out`, gen: 'rand_list(R, lo=0, hi=5)', ex: ['unique_in_order([3, 1, 3, 2, 1]) == [3, 1, 2]'] }),
  fn({ en: 'Return `True` if any value appears at least twice in `nums`.', hi: 'Agar koi value `nums` mein kam se kam do baar aaye to `True` return karo.', sig: 'contains_duplicate(nums)', one: true,
    sol: c`def contains_duplicate(nums):
    return len(set(nums)) != len(nums)`, gen: 'rand_list(R, lo=0, hi=12)', ex: ['contains_duplicate([12, 11, 4, 11, 12, 9, 5, 12, 11, 4]) is True', 'contains_duplicate([11, 12, 10, 1, 9, 3]) is False'] }),
  fn({ en: 'Return the values that appear in both `a` and `b`, each once, in increasing order.', hi: 'Jo values `a` aur `b` dono mein hain, har ek ek baar, badhte kram mein return karo.', sig: 'intersection(a, b)',
    sol: c`def intersection(a, b):
    return sorted(set(a) & set(b))`, gen: '(rand_list(R, lo=0, hi=9), rand_list(R, lo=0, hi=9))', ex: ['intersection([6, 9, 4, 9, 9], [8, 6, 7, 4, 8, 7, 1, 4]) == [4, 6]', 'intersection([8, 2, 2, 2, 3, 3], [8]) == [8]'] }),
  fn({ en: 'Return the common items of `a` and `b` **with multiplicity** (an item shared twice appears twice), sorted.', hi: '`a` aur `b` ke common items **ginti ke saath** (do baar share hua item do baar), sorted return karo.', sig: 'intersect_counts(a, b)',
    sol: c`from collections import Counter

def intersect_counts(a, b):
    return sorted((Counter(a) & Counter(b)).elements())`, gen: '(rand_list(R, lo=0, hi=5), rand_list(R, lo=0, hi=5))', ex: ['intersect_counts([2, 5, 4, 2, 4, 4, 1, 4, 1, 2], [5, 3, 3, 3]) == [5]', 'intersect_counts([0, 3, 0], [0, 2, 1, 2]) == [0]'] }),
  fn({ en: 'Return the most frequent value in the non-empty list `nums`; if several tie, return the **smallest** of them.', hi: 'Khaali-nahi list `nums` ki sabse zyada aane wali value return karo; barabari ho to unme **sabse chhoti**.', sig: 'most_frequent(nums)', one: true,
    sol: c`from collections import Counter

def most_frequent(nums):
    count = Counter(nums)
    best = max(count.values())
    return min(x for x, k in count.items() if k == best)`, gen: 'rand_list(R, R.randint(1, 10), 0, 5)', ex: ['most_frequent([3, 1, 3, 1, 2]) == 1', 'most_frequent([7]) == 7'] }),
  fn({ en: 'Return the `k` most frequent values, most frequent first; break ties by the smaller value first.', hi: '`k` sabse zyada aane wali values return karo, sabse zyada pehle; barabari mein chhoti value pehle.', sig: 'top_k_frequent(nums, k)',
    sol: c`from collections import Counter

def top_k_frequent(nums, k):
    count = Counter(nums)
    return sorted(count, key=lambda x: (-count[x], x))[:k]`, gen: '(lambda a: (a, R.randint(1, max(1, len(set(a))))))(rand_list(R, R.randint(1, 12), 0, 6))', ex: ['top_k_frequent([0, 5, 4, 0, 6, 6, 4, 5, 1, 3, 6, 1], 2) == [6, 0]', 'top_k_frequent([6, 5, 3, 1], 4) == [1, 3, 5, 6]'] }),
  fn({ en: 'Return the index of the first character of `s` that appears only once, or `-1`.', hi: '`s` ke us pehle character ka index jo sirf ek baar aata hai, warna `-1`.', sig: 'first_unique_char(s)', one: true,
    sol: c`from collections import Counter

def first_unique_char(s):
    count = Counter(s)
    for i, ch in enumerate(s):
        if count[ch] == 1:
            return i
    return -1`, gen: 'rand_str(R, chars="abcd")', ex: ['first_unique_char(\'baabcbabba\') == 4', 'first_unique_char(\'ddcbbcbcdc\') == -1'] }),
  fn({ en: 'Return `True` if `t` is an anagram of `s` (same letters, same counts).', hi: 'Agar `t`, `s` ka anagram hai (same letters, same ginti) to `True`.', sig: 'is_anagram(s, t)',
    sol: c`from collections import Counter

def is_anagram(s, t):
    return Counter(s) == Counter(t)`, gen: '(lambda s: (s, "".join(R.sample(s, len(s))) if R.random() < 0.5 else rand_str(R, len(s))))(rand_str(R))', ex: ['is_anagram(\'cbaaaabc\', \'cccaccbcc\') is False', 'is_anagram(\'accbabab\', \'aacacbbb\') is True'] }),
  fn({ en: 'Group `words` by length: return a dict mapping each length to the list of words of that length, in their original order.', hi: '`words` ko lambai se group karo: har lambai ko us lambai ke words ki list (original kram mein) se jodne wala dict return karo.', sig: 'group_by_length(words)', one: true,
    sol: c`from collections import defaultdict

def group_by_length(words):
    groups = defaultdict(list)
    for w in words:
        groups[len(w)].append(w)
    return dict(groups)`, gen: '[rand_str(R, R.randint(1, 4)) for _ in range(R.randint(0, 7))]', ex: ['group_by_length(["hi", "sun", "to", "car"]) == {2: ["hi", "to"], 3: ["sun", "car"]}'] }),
  fn({ en: 'Return a dict with the count of each word in `text` (split on spaces, lowercase everything first).', hi: '`text` ke har word ki ginti wala dict return karo (spaces par todo, pehle sab lowercase karo).', sig: 'word_count(text)', one: true,
    sol: c`from collections import Counter

def word_count(text):
    return dict(Counter(text.lower().split()))`, gen: '" ".join(R.choice(["Sun", "sun", "MOON", "star", "moon"]) for _ in range(R.randint(0, 8)))', ex: ['word_count("the cat The end") == {"the": 2, "cat": 1, "end": 1}'] }),
  fn({ en: '`nums` contains `n` distinct numbers from `0..n` with exactly one missing. Return the missing one in O(n) time.', hi: '`nums` mein `0..n` ke `n` alag numbers hain, bilkul ek gayab. Gayab wala O(n) mein return karo.', sig: 'missing_number(nums)', one: true,
    sol: c`def missing_number(nums):
    n = len(nums)
    return n * (n + 1) // 2 - sum(nums)`, gen: '(lambda n, m: [x for x in R.sample(range(n + 1), n + 1) if x != m])(*(lambda n: (n, R.randint(0, n)))(R.randint(1, 12)))', ex: ['missing_number([7, 10, 3, 8, 9, 0, 6, 1, 12, 4, 2, 11]) == 5', 'missing_number([1, 7, 8, 5, 4, 6, 0, 2]) == 3'] }),
  fn({ en: '`nums` has `n` items, each between 1 and n. Return the numbers from 1..n that never appear, in increasing order.', hi: '`nums` mein `n` items hain, har ek 1 se n ke beech. 1..n ke wo numbers jo kabhi nahi aate, badhte kram mein.', sig: 'disappeared(nums)', one: true,
    sol: c`def disappeared(nums):
    present = set(nums)
    return [x for x in range(1, len(nums) + 1) if x not in present]`, gen: '(lambda n: [R.randint(1, n) for _ in range(n)])(R.randint(1, 10))', ex: ['disappeared([3, 1, 8, 2, 2, 8, 5, 5, 8, 3]) == [4, 6, 7, 9, 10]', 'disappeared([5, 8, 7, 3, 6, 1, 4, 2]) == []'] }),
  fn({ en: 'Characters of `jewels` are the jewel types. Return how many characters of `stones` are jewels (case-sensitive).', hi: '`jewels` ke characters jewel types hain. `stones` ke kitne characters jewels hain (case-sensitive) return karo.', sig: 'num_jewels(jewels, stones)',
    sol: c`def num_jewels(jewels, stones):
    kinds = set(jewels)
    return sum(ch in kinds for ch in stones)`, gen: '(rand_str(R, chars="aAbB", nmax=3), rand_str(R, chars="aAbBz"))', ex: ['num_jewels(\'ABa\', \'zazAbaaAAB\') == 7', 'num_jewels(\'BBb\', \'zBAAzABzzb\') == 3'] }),
  fn({ en: 'Rotate `nums` to the right by `k` steps using `collections.deque.rotate` and return the result as a list.', hi: '`collections.deque.rotate` se `nums` ko `k` kadam right rotate karke list return karo.', sig: 'rotate_right(nums, k)',
    sol: c`from collections import deque

def rotate_right(nums, k):
    d = deque(nums)
    d.rotate(k)
    return list(d)`, gen: '(rand_list(R), R.randint(0, 15))', ex: ['rotate_right([1, 2, 3, 4, 5], 2) == [4, 5, 1, 2, 3]'] }),
  fn({ en: '`sorted_nums` is sorted. Return a **new** sorted list with `x` inserted in the right place, using `bisect`.', hi: '`sorted_nums` sorted hai. `bisect` se `x` ko sahi jagah daal kar **nayi** sorted list return karo.', sig: 'insert_sorted(sorted_nums, x)',
    sol: c`import bisect

def insert_sorted(sorted_nums, x):
    out = list(sorted_nums)
    bisect.insort(out, x)
    return out`, gen: '(sorted(rand_list(R)), R.randint(-25, 25))', ex: ['insert_sorted([1, 3, 5], 4) == [1, 3, 4, 5]'] }),
  fn({ en: 'Return how many values in the sorted list `sorted_nums` are **less than** `x`, in O(log n) with `bisect_left`.', hi: 'Sorted list `sorted_nums` mein kitni values `x` se **kam** hain, `bisect_left` se O(log n) mein.', sig: 'count_less(sorted_nums, x)',
    sol: c`import bisect

def count_less(sorted_nums, x):
    return bisect.bisect_left(sorted_nums, x)`, gen: '(sorted(rand_list(R, lo=-5, hi=5)), R.randint(-6, 6))', ex: ['count_less([1, 2, 2, 5], 2) == 1', 'count_less([], 3) == 0'] }),
  fn({ en: 'Return how many values in the sorted list lie in the closed range `[lo, hi]`, using two binary searches.', hi: 'Sorted list ki kitni values band range `[lo, hi]` mein hain, do binary searches se.', sig: 'count_in_range(sorted_nums, lo, hi)',
    sol: c`import bisect

def count_in_range(sorted_nums, lo, hi):
    return max(0, bisect.bisect_right(sorted_nums, hi) - bisect.bisect_left(sorted_nums, lo))`, gen: '(sorted(rand_list(R, lo=-5, hi=5)), R.randint(-6, 3), R.randint(-3, 6))', ex: ['count_in_range([1, 2, 2, 5, 7], 2, 5) == 3'] }),
  fn({ en: 'Return the `k` smallest values of `nums` in increasing order, using `heapq.nsmallest`.', hi: '`heapq.nsmallest` se `nums` ki `k` sabse chhoti values badhte kram mein.', sig: 'k_smallest(nums, k)',
    sol: c`import heapq

def k_smallest(nums, k):
    return heapq.nsmallest(k, nums)`, gen: '(lambda a: (a, R.randint(0, len(a))))(rand_list(R))', ex: ['k_smallest([5, 1, 4, 2], 2) == [1, 2]'] }),
  fn({ en: 'Return the `k`-th largest value of `nums` (1 = the largest). Keep a min-heap of size k.', hi: '`nums` ki `k`-vi sabse badi value (1 = sabse badi). k size ka min-heap rakho.', sig: 'kth_largest(nums, k)',
    sol: c`import heapq

def kth_largest(nums, k):
    heap = []
    for x in nums:
        heapq.heappush(heap, x)
        if len(heap) > k:
            heapq.heappop(heap)
    return heap[0]`, ref: c`def kth_largest(nums, k):
    return sorted(nums, reverse=True)[k - 1]`, gen: '(lambda a: (a, R.randint(1, len(a))))(rand_list(R, R.randint(1, 12)))', ex: ['kth_largest([8, 1, -15, -5, 7, 15, -14, -10, -4, -17], 1) == 15', 'kth_largest([-12, 17, 12, -9, -5], 4) == -9'] }),
  fn({ en: '`lists` is a list of sorted lists. Return one sorted list with all their items, using `heapq.merge`.', hi: '`lists` sorted lists ki list hai. `heapq.merge` se unke saare items ki ek sorted list return karo.', sig: 'merge_all(lists)', one: true,
    sol: c`import heapq

def merge_all(lists):
    return list(heapq.merge(*lists))`, gen: '[sorted(rand_list(R, nmax=5)) for _ in range(R.randint(0, 4))]', ex: ['merge_all([[1, 4], [2, 3], [0]]) == [0, 1, 2, 3, 4]'] }),
  fn({ en: 'Return the value that appears **more than n/2 times** (it always exists).', hi: 'Wo value jo **n/2 se zyada baar** aati hai (hamesha hoti hai).', sig: 'majority(nums)', one: true,
    sol: c`from collections import Counter

def majority(nums):
    return Counter(nums).most_common(1)[0][0]`, gen: '(lambda m, n: R.sample([m] * (n // 2 + 1) + [R.randint(-5, 5) for _ in range(n - n // 2 - 1)], n))(R.randint(-5, 5), R.randint(1, 11))', ex: ['majority([-3, -3, -5, 0, -2, -3, -3, -3, -5, -5, -3]) == -3', 'majority([-1, -1, -5, -1, -1, -1]) == -1'] }),
  fn({ en: 'Return `True` if there are two **different** indices `i`, `j` with `nums[i] == nums[j]` and `|i − j| <= k`. Remember each value\'s last index in a dict.', hi: 'Agar do **alag** indices `i`, `j` hain jahan `nums[i] == nums[j]` aur `|i − j| <= k`, to `True`. Har value ka aakhri index dict mein yaad rakho.', sig: 'nearby_duplicate(nums, k)',
    sol: c`def nearby_duplicate(nums, k):
    last = {}
    for i, x in enumerate(nums):
        if x in last and i - last[x] <= k:
            return True
        last[x] = i
    return False`, ref: c`def nearby_duplicate(nums, k):
    return any(nums[i] == nums[j] for i in range(len(nums)) for j in range(i + 1, min(len(nums), i + k + 1)))`, gen: '(rand_list(R, lo=0, hi=6), R.randint(0, 4))', ex: ['nearby_duplicate([2, 4, 2, 3, 5, 4, 3, 6, 1, 4], 1) is False', 'nearby_duplicate([5, 1, 0, 0, 5, 5], 2) is True'] }),
  fn({ en: 'Return the indices `[i, j]` (i ≠ j) of two numbers that add up to `target`. Exactly one valid pair exists in the examples; any correct pair is accepted. Do it in one pass with a dict.', hi: 'Do numbers ke indices `[i, j]` (i ≠ j) return karo jinka jod `target` ho. Koi bhi sahi jodi maani jaayegi. Dict ke saath ek pass mein karo.', sig: 'two_sum(nums, target)',
    sol: c`def two_sum(nums, target):
    seen = {}
    for i, x in enumerate(nums):
        if target - x in seen:
            return [seen[target - x], i]
        seen[x] = i`, mode: 'lambda g, w, a: isinstance(g, (list, tuple)) and len(g) == 2 and g[0] != g[1] and all(0 <= i < len(a[0]) for i in g) and a[0][g[0]] + a[0][g[1]] == a[1]',
    gen: '(lambda a: (a, a[0] + a[-1]))(R.sample(range(-30, 30), R.randint(2, 9)))', cases: '[([28, 4, 29, 14, 20, -18, 11, -2, -9], 19), ([2, 28, 6, -15], -13)]' }),
  fn({ en: 'Return `True` if `note` can be built from the letters of `magazine` (each letter used at most once).', hi: 'Agar `note` ko `magazine` ke letters se banaya ja sake (har letter zyada se zyada ek baar) to `True`.', sig: 'can_construct(note, magazine)',
    sol: c`from collections import Counter

def can_construct(note, magazine):
    return not (Counter(note) - Counter(magazine))`, gen: '(rand_str(R, chars="abc", nmax=5), rand_str(R, chars="abc", nmax=8))', ex: ['can_construct(\'acbba\', \'ccbcaaca\') is False', 'can_construct(\'cbaaa\', \'cbbababa\') is True'] }),
  fn({ en: 'Sort `nums` by **increasing frequency**; values with the same frequency go in **decreasing** order. Return the new list.', hi: '`nums` ko **badhti frequency** se sort karo; same frequency wali values **ghatte** kram mein. Nayi list return karo.', sig: 'frequency_sort(nums)', one: true,
    sol: c`from collections import Counter

def frequency_sort(nums):
    count = Counter(nums)
    return sorted(nums, key=lambda x: (count[x], -x))`, gen: 'rand_list(R, lo=-4, hi=4)', ex: ['frequency_sort([-2, 4, -3, 0, 0, 1, 3]) == [4, 3, 1, -2, -3, 0, 0]', 'frequency_sort([2, 1, 1, -1]) == [2, -1, 1, 1]'] }),
  fn({ en: 'A pair `(i, j)` is good if `nums[i] == nums[j]` and `i < j`. Return the number of good pairs in O(n) (a value seen k times makes k·(k−1)/2 pairs).', hi: 'Jodi `(i, j)` achhi hai agar `nums[i] == nums[j]` aur `i < j`. O(n) mein achhi jodiyon ki ginti (k baar dikhi value k·(k−1)/2 jodiyan banati hai).', sig: 'good_pairs(nums)', one: true,
    sol: c`from collections import Counter

def good_pairs(nums):
    return sum(k * (k - 1) // 2 for k in Counter(nums).values())`, ref: c`def good_pairs(nums):
    return sum(nums[i] == nums[j] for i in range(len(nums)) for j in range(i + 1, len(nums)))`, gen: 'rand_list(R, lo=0, hi=4)', ex: ['good_pairs([3, 4, 2, 3, 3, 2, 2, 1, 3, 1]) == 10', 'good_pairs([0, 1, 0, 0, 2, 2, 0, 0]) == 11'] }),
  fn({ en: '`paths` is a list of `[from, to]` trips forming one line. Return the destination city: the one with no outgoing trip.', hi: '`paths` `[from, to]` trips ki list hai jo ek seedhi line banati hai. Destination city return karo: jiski koi outgoing trip nahi.', sig: 'destination(paths)', one: true,
    sol: c`def destination(paths):
    starts = {a for a, _ in paths}
    for _, b in paths:
        if b not in starts:
            return b`, gen: '(lambda cs: [[cs[i], cs[i + 1]] for i in R.sample(range(len(cs) - 1), len(cs) - 1)])(R.sample(["Delhi", "Pune", "Agra", "Goa", "Ooty", "Puri", "Kota"], R.randint(2, 7)))', ex: ['destination([[\'Pune\', \'Ooty\'], [\'Ooty\', \'Delhi\']]) == \'Delhi\'', 'destination([[\'Delhi\', \'Pune\']]) == \'Pune\''] }),
  fn({ en: 'Return the **length of the longest run of equal adjacent items** in `nums` (0 for an empty list).', hi: '`nums` mein **lagaatar barabar items ke sabse lambe silsile ki lambai** (khaali list ke liye 0).', sig: 'longest_run(nums)', one: true,
    sol: c`def longest_run(nums):
    best = run = 0
    for i, x in enumerate(nums):
        run = run + 1 if i and x == nums[i - 1] else 1
        best = max(best, run)
    return best`, ref: c`from itertools import groupby

def longest_run(nums):
    return max((len(list(g)) for _, g in groupby(nums)), default=0)`, gen: 'rand_list(R, lo=0, hi=2, nmax=12)', ex: ['longest_run([1, 1, 2, 2, 2, 1]) == 3', 'longest_run([]) == 0'] }),
);
