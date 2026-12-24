// DSA › Memory, flows and hard problems › 2. Caching and data on disk. Original lesson for CodeSeekho.
import { c, p, h, tip, warn, ex, quiz, mcq, fn, cls, prog, lesson } from '../kit.js';

const REQ = (top = 6, n = 16) => `rand_list(R, R.randint(1, ${n}), 1, ${top})`;

export default lesson('caching-external', 'Caching and data on disk', 'Caching aur disk ka data',
  p(`You are cooking. The pots you use are on the stove (4 places), all others are in the cellar. Every walk to the cellar takes five minutes. When all four places are full and you need a fifth pot, one must go down. **Which one?** That is the whole problem of *caching*.

- **Cache**: small and fast memory with room for m pages.
- A request for a page that is there: **hit**, free of charge.
- A request for a page that is not there: **miss**. The page is fetched; if the cache is full, one page is thrown out (*evicted*).

We count only the misses, because a walk to the cellar costs a hundred thousand times more than anything on the stove.`,
    `Tum khana bana rahe ho. Jo bartan use mein hain wo choolhe par (4 jagah), baaki sab tehkhane mein. Tehkhane ka har chakkar paanch minute. Chaaron jagah bhari hain aur paanchva bartan chahiye to ek neeche jaayega. **Kaunsa?** Yahi *caching* ka poora sawaal hai.

- **Cache**: chhoti aur tez memory, m pages ki jagah.
- Jo page hai uski request: **hit**, muft.
- Jo page nahi hai uski request: **miss**. Page laaya jaata hai; cache bhara ho to ek page nikaala jaata hai (*evict*).

Hum sirf misses ginte hain, kyunki tehkhane ka chakkar choolhe ke kisi bhi kaam se lakh guna mehnga hai.`),
  p(`| Rule | Who has to go? | Idea |
|---|---|---|
| FIFO | the one that has been here longest | simple, a queue |
| LRU | the one not used for the longest time | what I used just now, I'll need again soon |
| LFU | the one used least often | favourites stay |
| Random | any one | no bookkeeping, no bad pattern |
| OPT | the one needed again **latest** in the future | the best possible, but one must know the future |

OPT (Belady's rule) can't be used in real life, but it shows how good the others are. In practice LRU or cheap copies of it win nearly everywhere: in processors, databases, browsers, and in \`functools.lru_cache\`.`,
    `| Niyam | Kaun jaayega? | Soch |
|---|---|---|
| FIFO | jo sabse lambe samay se yahan hai | aasaan, ek queue |
| LRU | jo sabse lambe samay se use nahi hua | jo abhi use kiya wo jaldi phir chahiye hoga |
| LFU | jo sabse kam baar use hua | pasandeeda rehte hain |
| Random | koi bhi | koi hisaab nahi, koi bura pattern nahi |
| OPT | jo future mein **sabse der baad** chahiye | sabse achha, par future pata hona chahiye |

OPT (Belady ka niyam) asli life mein use nahi ho sakta, par dikhata hai baaki kitne achhe hain. Practice mein LRU ya uski sasti copies lagbhag har jagah jeetti hain: processors, databases, browsers, aur \`functools.lru_cache\` mein.`),
  ex('FIFO, LRU and OPT side by side', 'FIFO, LRU aur OPT saath mein', c`requests, m = [1, 2, 3, 1, 4, 1, 2, 5, 1, 3], 3

def run(rule):
    cache, misses, line = [], 0, []             # cache: the first one is the next to go
    for t, page in enumerate(requests):
        if page in cache:
            if rule == "LRU":
                cache.remove(page)              # used just now: go to the end
                cache.append(page)
            line.append(".")
            continue
        misses += 1
        line.append("M")
        if len(cache) == m:
            if rule == "OPT":
                future = requests[t + 1:]
                gone = max(cache, key=lambda q: future.index(q) if q in future else len(future))
                cache.remove(gone)
            else:
                cache.pop(0)
        cache.append(page)
    print(f"{rule:>4}:", " ".join(line), "->", misses, "misses")

print("page:", *requests)
for rule in ("FIFO", "LRU", "OPT"):
    run(rule)`,
    `- FIFO throws out page 1 although it is used all the time.
- LRU keeps it. OPT sees the future and is never worse than any other rule.
- For real code the list is too slow (\`remove\` is O(m)); an \`OrderedDict\` or a hash map with a doubly linked list does it in O(1). You built that in the linked list section.`,
    `- FIFO page 1 ko nikaal deta hai jabki wo har waqt use hota hai.
- LRU use rakhta hai. OPT future dekhta hai aur kabhi kisi niyam se bura nahi.
- Asli code ke liye list slow hai (\`remove\` O(m)); \`OrderedDict\` ya hash map + doubly linked list O(1) mein. Ye tumne linked list section mein banaya tha.`),
  h('How good is OPT?', 'OPT kitna achha hai?'),
  p(`Suppose there are only m + 1 different pages and m places. So exactly **one** page is outside. On a miss OPT throws out the page that is needed latest. All the other m − 1 old pages are needed before it! So at least m − 1 different pages are requested before the next miss, and the page just fetched as well: **between two misses lie about m requests**. Together with the first m misses for filling the empty cache: at most m + n/m misses for n requests.

LRU on the same pages can miss **every time**: ask for 1, 2, …, m + 1, 1, 2, … in a circle, and it always has just thrown out the wrong one.`,
    `Maan lo sirf m + 1 alag pages aur m jagah. To theek **ek** page bahar hai. Miss par OPT wo page nikaalta hai jo sabse der baad chahiye. Baaki saare m − 1 purane pages usse pehle chahiye! To agle miss se pehle kam se kam m − 1 alag pages maange jaate hain, aur abhi laaya page bhi: **do misses ke beech lagbhag m requests**. Khaali cache bharne ke pehle m misses ke saath: n requests par zyada se zyada m + n/m misses.

LRU inhi pages par **har baar** miss kar sakta hai: 1, 2, …, m + 1, 1, 2, … gol-gol maango, aur usne hamesha abhi galat page nikaala hota hai.`),
  h('When the data does not fit into memory', 'Jab data memory mein na aaye'),
  p(`A table of 2 terabytes, 16 gigabytes of RAM. Now the disk is the slow part, and we count **transfers**: one transfer moves one block of B records. Three numbers describe everything: n records, B per block, M that fit into memory.

- Read all once (*scan*): n / B transfers.
- **External merge sort**: read M records, sort them in memory, write them back as a sorted *run*; that gives n / M runs. Then merge up to M/B − 1 runs at once (one block of each run in memory, a heap picks the smallest). Each pass costs 2n / B transfers, and two or three passes are enough for everything on this planet.
- Many tasks become easy after sorting: equal things stand side by side. Remove duplicates, find pairs, count groups: **sort, then one scan**.

The golden rule: work with whole blocks, in order. n single accesses are B times more expensive than a scan.`,
    `2 terabyte ka table, 16 gigabyte RAM. Ab disk slow hissa hai, aur hum **transfers** ginte hain: ek transfer B records ka ek block hilata hai. Teen numbers sab batate hain: n records, B har block, M jo memory mein aate hain.

- Sab ek baar padhna (*scan*): n / B transfers.
- **External merge sort**: M records padho, memory mein sort karo, sorted *run* bana kar likho; n / M runs bante hain. Phir ek saath M/B − 1 runs tak merge karo (har run ka ek block memory mein, heap sabse chhota chunta hai). Har pass 2n / B transfers, aur do-teen passes duniya ki har cheez ke liye kaafi.
- Sorting ke baad bahut tasks aasaan: barabar cheezein saath khadi. Duplicates hatao, pairs dhoondho, groups gino: **sort, phir ek scan**.

Sunehra niyam: poore blocks ke saath, kram mein kaam karo. n akele accesses ek scan se B guna mehnge hain.`),
  ex('External merge sort with only 4 records of memory', 'Sirf 4 records ki memory mein external merge sort', c`from heapq import heapify, heappop, heappush

data, M = [27, 4, 18, 9, 33, 1, 12, 25, 8, 40, 3, 16, 21, 6], 4

runs = [sorted(data[i:i + M]) for i in range(0, len(data), M)]      # each piece fits into memory
print("runs:", runs)

heap = [(run[0], k, 0) for k, run in enumerate(runs)]               # the front of every run
heapify(heap)
result = []
while heap:
    x, k, i = heappop(heap)
    result.append(x)
    if i + 1 < len(runs[k]):
        heappush(heap, (runs[k][i + 1], k, i + 1))
print(result)`,
    `- In reality a run is a file, and we hold only its current block in memory.
- The heap has one entry per run, so memory stays small however long the runs are.
- This is what databases do for \`ORDER BY\` on large tables.`,
    `- Asal mein run ek file hai, aur hum sirf uska abhi wala block memory mein rakhte hain.
- Heap mein har run ki ek entry, to memory chhoti rehti hai chahe runs kitni lambi hon.
- Databases bade tables par \`ORDER BY\` ke liye yahi karte hain.`),
  quiz(
    mcq('Cache with 3 places, requests 1 2 3 4 1. FIFO: how many misses?', '3 jagah ka cache, requests 1 2 3 4 1. FIFO: kitne misses?', ['5', '4', '3'], 0, '4 throws out 1, then 1 must be fetched again.', '4, 1 ko nikaalta hai, phir 1 dobara laana padta hai.'),
    mcq('Same requests, OPT?', 'Wahi requests, OPT?', ['4', '5', '3'], 0, 'At 4 it throws out 2 or 3, which are never needed again.', '4 par wo 2 ya 3 nikaalta hai, jo phir kabhi nahi chahiye.'),
    mcq('Which request pattern is terrible for LRU?', 'LRU ke liye kaunsa pattern bahut bura hai?', [['A circle over one page more than the cache holds', 'Cache se ek zyada pages par gol-gol chakkar'], ['The same page again and again', 'Same page baar-baar'], ['Two pages in turn', 'Do pages baari-baari']], 0, 'Every single request is a miss.', 'Har ek request miss.'),
    mcq('n = 10⁹ records, 1000 per block. How many transfers for reading all in order?', 'n = 10⁹ records, har block 1000. Sab kram se padhne ke transfers?', ['10⁶', '10⁹', '10³', '10¹²'], 0, 'n / B.', 'n / B.'),
    mcq('You must delete duplicates from a file that is far larger than the memory. Best plan?', 'Memory se bahut badi file se duplicates hatane hain. Sabse achha plan?', [['External sort, then one scan that skips equal neighbours', 'External sort, phir ek scan jo barabar padosi chhode'], ['For every record search the whole file', 'Har record ke liye poori file mein khojo'], ['Load everything into a set', 'Sab ek set mein load karo']], 0, 'Costs as many transfers as sorting.', 'Sorting jitne transfers.'),
  ),

  h('Practice: which page goes?', 'Practice: kaunsa page jaayega?'),
  fn({ en: 'Return the number of misses of **FIFO** for a cache with m ≥ 1 places, empty at first. O(1) per request.', hi: 'm ≥ 1 jagah ke, shuru mein khaali cache ke liye **FIFO** ke misses return karo. Har request O(1).', sig: 'fifo_misses(requests, m)',
    sol: c`from collections import deque

def fifo_misses(requests, m):
    queue, inside, misses = deque(), set(), 0
    for page in requests:
        if page not in inside:
            misses += 1
            if len(queue) == m:
                inside.remove(queue.popleft())
            queue.append(page)
            inside.add(page)
    return misses`, ref: c`def fifo_misses(requests, m):
    c, k = [], 0
    for x in requests:
        if x not in c:
            c, k = (c + [x])[-m:], k + 1
    return k`, gen: `(${REQ()}, R.randint(1, 4))`, ex: ['fifo_misses([1, 2, 3, 4, 1], 3) == 5', 'fifo_misses([7, 7, 7], 1) == 1'] }),
  fn({ en: 'Return the number of misses of **LRU**. O(1) per request with `OrderedDict` (or a dict: delete and insert again).', hi: '**LRU** ke misses return karo. `OrderedDict` se har request O(1) (ya dict: mitakar phir daalo).', sig: 'lru_misses(requests, m)',
    sol: c`def lru_misses(requests, m):
    cache, misses = {}, 0                          # a dict keeps the order of insertion
    for page in requests:
        if page in cache:
            del cache[page]
        else:
            misses += 1
            if len(cache) == m:
                del cache[next(iter(cache))]       # the oldest one
        cache[page] = True
    return misses`, ref: c`def lru_misses(requests, m):
    k = 0
    for i, x in enumerate(requests):
        j = i - 1
        s = set()
        while j >= 0 and requests[j] != x:
            s.add(requests[j])
            j -= 1
        k += j < 0 or len(s) >= m
    return k`, gen: `(${REQ()}, R.randint(1, 4))`, ex: ['lru_misses([1, 2, 3, 1, 4, 1, 2, 5, 1, 3], 3) == 7', 'lru_misses([1, 2, 1, 2], 2) == 2'] }),
  fn({ en: 'Return the number of misses of **LFU**. The counter of a page starts with 1 when it is fetched, and grows with each hit (it is forgotten when the page goes). The smallest counter goes; if equal, the page that has been in the cache longest.', hi: '**LFU** ke misses return karo. Page laate hi counter 1, har hit par badhta hai (page jaaye to bhool jaate hain). Sabse chhota counter jaata hai; barabar ho to jo cache mein sabse lambe samay se hai.', sig: 'lfu_misses(requests, m)',
    sol: c`def lfu_misses(requests, m):
    cache, misses = {}, 0                          # page -> [counter, time of arrival]
    for t, page in enumerate(requests):
        if page in cache:
            cache[page][0] += 1
            continue
        misses += 1
        if len(cache) == m:
            del cache[min(cache, key=cache.get)]
        cache[page] = [1, t]
    return misses`, gen: `(${REQ()}, R.randint(1, 4))`, ex: ['lfu_misses([1, 1, 2, 3, 2, 3], 2) == 5', 'lfu_misses([5], 1) == 1'] }),
  fn({ en: 'Return the smallest possible number of misses (**OPT**): throw out the page that is needed again latest (or never).', hi: 'Sabse kam mumkin misses (**OPT**) return karo: jo page sabse der baad (ya kabhi nahi) chahiye use nikaalo.', sig: 'fewest_misses(requests, m)',
    sol: c`def fewest_misses(requests, m):
    n = len(requests)
    following, seen = [n] * n, {}                  # when is this page needed the next time?
    for t in range(n - 1, -1, -1):
        following[t] = seen.get(requests[t], n + t)
        seen[requests[t]] = t
    cache, misses = {}, 0                          # page -> next time
    for t, page in enumerate(requests):
        if page not in cache:
            misses += 1
            if len(cache) == m:
                del cache[max(cache, key=cache.get)]
        cache[page] = following[t]
    return misses`, ref: c`def fewest_misses(requests, m):
    level = {frozenset(): 0}
    for x in requests:
        new = {}
        for s, k in level.items():
            if x in s:
                o = [(s, k)]
            elif len(s) < m:
                o = [(s | {x}, k + 1)]
            else:
                o = [(s - {y} | {x}, k + 1) for y in s]
            for t, q in o:
                new[t] = min(new.get(t, 10 ** 9), q)
        level = new
    return min(level.values())`, gen: `(${REQ()}, R.randint(1, 4))`, ex: ['fewest_misses([1, 2, 3, 1, 4, 1, 2, 5, 1, 3], 3) == 6', 'fewest_misses([1, 2, 3], 3) == 3'] }),
  fn({ en: '**Bad luck.** The random rule throws out any page. Return the pair (fewest, most) of misses that can happen, if luck is perfect or as bad as possible. State: the set of pages in the cache.', hi: '**Buri kismat.** Random niyam koi bhi page nikaalta hai. (kam se kam, zyada se zyada) misses ka pair return karo, kismat perfect ya sabse buri ho to. State: cache ke pages ka set.', sig: 'random_range(requests, m)',
    sol: c`def random_range(requests, m):
    level = {frozenset(): (0, 0)}
    for page in requests:
        new = {}
        for inside, (low, high) in level.items():
            if page in inside:
                results = [(inside, low, high)]
            elif len(inside) < m:
                results = [(inside | {page}, low + 1, high + 1)]
            else:
                results = [(inside - {gone} | {page}, low + 1, high + 1) for gone in inside]
            for key, a, b in results:
                x, y = new.get(key, (a, b))
                new[key] = (min(x, a), max(y, b))
        level = new
    return min(a for a, b in level.values()), max(b for a, b in level.values())`, gen: `(${REQ(5, 12)}, R.randint(1, 4))`, ex: ['random_range([1, 2, 3, 1, 2], 2) == (4, 5)', 'random_range([1, 1], 1) == (1, 1)'] }),
  fn({ en: '**Belady\'s surprise.** With FIFO a **larger** cache can have **more** misses. Return the sorted list of all m (1 ≤ m < number of different pages) for which FIFO with m + 1 places misses more often than with m places.', hi: '**Belady ka surprise.** FIFO mein **bade** cache ke **zyada** misses ho sakte hain. Wo saare m (1 ≤ m < alag pages ki ginti) sorted return karo jinke liye m + 1 jagah wala FIFO, m jagah wale se zyada miss karta hai.', sig: 'surprises(requests)', one: true, n: 80,
    sol: c`def surprises(requests):
    def misses(m):
        cache, k = [], 0
        for page in requests:
            if page not in cache:
                k += 1
                cache.append(page)
                if len(cache) > m:
                    cache.pop(0)
        return k

    row = [misses(m) for m in range(1, len(set(requests)) + 1)]
    return [m for m in range(1, len(row)) if row[m] > row[m - 1]]`, gen: 'R.choice([rand_list(R, 20, 1, 5), [R.choice([1, 2, 3, 4, 1, 2, 5]) for _ in range(12)], [5, 4, 3, 2, 5, 4, 1, 5, 4, 3, 2, 1]])', ex: ['surprises([5, 4, 3, 2, 5, 4, 1, 5, 4, 3, 2, 1]) == [3]', 'surprises([1, 2, 1, 2]) == []'] }),
  fn({ en: '**Trap for LFU.** Build a list of requests (pages are numbers, length ≤ 40 · m) for a cache with m ≥ 2 places on which LFU (rules as above) misses at least 10 · m times, but OPT misses at most 2 · m times.', hi: '**LFU ka jaal.** m ≥ 2 jagah ke cache ke liye requests ki list (pages numbers, length ≤ 40 · m) banao jisme LFU (niyam upar wale) kam se kam 10 · m baar miss kare, par OPT zyada se zyada 2 · m baar.', sig: 'lfu_trap(m)', one: true, hint: ['Make m − 1 pages popular, then never ask for them again. Which place do two new pages fight for?', 'm − 1 pages popular banao, phir unhe kabhi mat maango. Do naye pages kis jagah ke liye ladte hain?'],
    mode: c`lambda g, w, a: isinstance(g, list) and len(g) <= 40 * a[0] and (lambda f, o: f >= 10 * a[0] and o <= 2 * a[0])(*(lambda m: ((lambda st: [(st.__setitem__("k", st["k"] + 1), len(st["c"]) == m and st["c"].pop(min(st["c"], key=st["c"].get)), st["c"].__setitem__(x, [1, t])) if x not in st["c"] else st["c"][x].__setitem__(0, st["c"][x][0] + 1) for t, x in enumerate(g)] and st["k"])({"c": {}, "k": 0}), (lambda st: [(x in st["c"]) or (st.__setitem__("k", st["k"] + 1), len(st["c"]) == m and st["c"].remove(max(st["c"], key=lambda y: g.index(y, t) if y in g[t:] else 10 ** 9)), st["c"].add(x)) for t, x in enumerate(g)] and st["k"])({"c": set(), "k": 0})))(a[0]))`,
    sol: c`def lfu_trap(m):
    popular = [page for page in range(1, m) for _ in range(2)]        # m - 1 pages, counter 2 each
    return popular + [0, m] * (6 * m)                                  # 0 and m throw each other out for ever`, cases: '[2, 3, 4, 5, 8]' }),

  h('Practice: blocks and transfers', 'Practice: blocks aur transfers'),
  fn({ en: '**The plan of an external sort.** n records, M fit into memory; k ≥ 2 runs are merged at once. Return `(runs, passes)`: the number of sorted runs at the start and the number of merge passes until one run is left.', hi: '**External sort ka plan.** n records, M memory mein; ek saath k ≥ 2 runs merge. `(runs, passes)` return karo: shuru mein sorted runs aur ek run bachne tak merge passes.', sig: 'sort_plan(n, M, k)',
    sol: c`def sort_plan(n, M, k):
    runs = -(-n // M)
    passes, left = 0, runs
    while left > 1:
        left = -(-left // k)
        passes += 1
    return runs, passes`, gen: '(R.randint(1, 10 ** 6), R.randint(1, 1000), R.randint(2, 20))', ex: ['sort_plan(10 ** 9, 10 ** 6, 100) == (1000, 2)', 'sort_plan(5, 10, 2) == (1, 0)'] }),
  fn({ en: '**Different values with little memory.** You may keep at most about M numbers at once (runs of length M, then one entry per run in a heap). Return the different values in sorted order, without `set` and without sorting the whole list.', hi: '**Kam memory mein alag values.** Ek saath lagbhag M numbers (M length ki runs, phir heap mein har run ki ek entry). Alag values sorted return karo, bina `set` aur bina poori list sort kiye.', sig: 'distinct_external(data, M)', forbid: ['set', 'dict', 'Counter'],
    sol: c`from heapq import heapify, heapreplace, heappop

def distinct_external(data, M):
    runs = [sorted(data[i:i + M]) for i in range(0, len(data), M)]
    heap = [(run[0], k, 0) for k, run in enumerate(runs)]
    heapify(heap)
    out = []
    while heap:
        x, k, i = heap[0]
        if not out or out[-1] != x:                   # equal ones come one after the other
            out.append(x)
        if i + 1 < len(runs[k]):
            heapreplace(heap, (runs[k][i + 1], k, i + 1))
        else:
            heappop(heap)
    return out`, ref: c`def distinct_external(data, M):
    return sorted({*data})`, gen: '(rand_list(R, R.randint(0, 20), 0, 12), R.randint(1, 5))', ex: ['distinct_external([5, 1, 5, 3, 1], 2) == [1, 3, 5]'] }),
  fn({ en: '**Red and blue partners.** `items`: pairs `(key, colour)` with "R" or "B". Every red one pairs with every blue one of the same key. Return the sorted list `(key, number of pairs)` for all keys with at least one pair. Do it as on disk: sort by key, then **one** scan. (Transfers: those of sorting + n/B + the output.)', hi: '**Laal aur neele partner.** `items`: pairs `(key, colour)`, "R" ya "B". Har laal, same key ke har neele se judta hai. Kam se kam ek pair wali saari keys ki sorted list `(key, pairs ki ginti)` return karo. Disk ki tarah: key se sort, phir **ek** scan. (Transfers: sorting ke + n/B + output.)', sig: 'colour_pairs(items)', one: true,
    sol: c`def colour_pairs(items):
    out, key, red, blue = [], None, 0, 0
    for k, colour in sorted(items) + [(None, "")]:       # the last one closes the last group
        if k != key:
            if red and blue:
                out.append((key, red * blue))
            key, red, blue = k, 0, 0
        if colour == "R":
            red += 1
        elif colour == "B":
            blue += 1
    return out`, ref: c`def colour_pairs(items):
    keys = sorted({k for k, _ in items})
    r = [(k, items.count((k, "R")) * items.count((k, "B"))) for k in keys]
    return [x for x in r if x[1]]`, gen: '[(R.randint(1, 5), R.choice("RB")) for _ in range(R.randint(0, 14))]', ex: ['colour_pairs([(3, "R"), (1, "B"), (3, "B"), (3, "R"), (1, "B")]) == [(3, 2)]'] }),
  fn({ en: '**Majority on disk.** The numbers come as blocks (a list of lists). Return the value that makes up **more than half** of all numbers, or None. Keep only a few variables, and read the blocks at most twice: 2n/B transfers, no sorting.', hi: '**Disk par majority.** Numbers blocks mein aate hain (lists ki list). Wo value return karo jo saare numbers ke **aadhe se zyada** hai, ya None. Sirf kuch variables, blocks zyada se zyada do baar padho: 2n/B transfers, sorting nahi.', sig: 'majority_on_disk(blocks)', one: true, forbid: ['sorted', 'sort', 'Counter', 'dict', 'set'],
    sol: c`def majority_on_disk(blocks):
    candidate, lead = None, 0
    for block in blocks:                              # first scan: pairs of different values cancel each other
        for x in block:
            if lead == 0:
                candidate, lead = x, 1
            else:
                lead += 1 if x == candidate else -1
    n = count = 0
    for block in blocks:                              # second scan: check the candidate
        n += len(block)
        count += block.count(candidate)
    return candidate if 2 * count > n else None`, ref: c`def majority_on_disk(blocks):
    a = [x for b in blocks for x in b]
    return next((x for x in a if 2 * a.count(x) > len(a)), None)`, gen: '[[R.choice([1, 1, 1, 2, 3]) for _ in range(R.randint(1, 4))] for _ in range(R.randint(0, 5))]', ex: ['majority_on_disk([[2, 1, 2], [2, 2, 3]]) == 2', 'majority_on_disk([[1, 2]]) == None'] }),

  h('Practice: containers on disk', 'Practice: disk par containers'),
  cls({ name: 'DiskStack', en: '**A stack on disk.** `DiskStack(B)` keeps at most 2B items in memory, the rest in blocks of B items on "disk" (a list of lists). `push(x)`: if 2B items are in memory, first write the **oldest** B of them as one block. `pop()`: if the memory is empty, first read the last block; returns the item, or None if the stack is empty. `transfers()`: number of blocks written or read so far. Think: after a transfer at least B operations pass before the next one, so k operations need only O(k/B) transfers.', hi: '**Disk par stack.** `DiskStack(B)` memory mein zyada se zyada 2B items rakhta hai, baaki B ke blocks mein "disk" par (lists ki list). `push(x)`: memory mein 2B items hon to pehle **sabse purane** B ek block mein likho. `pop()`: memory khaali ho to pehle aakhri block padho; item, ya stack khaali ho to None. `transfers()`: ab tak likhe/padhe blocks. Socho: ek transfer ke baad agle tak kam se kam B operations, to k operations ko sirf O(k/B) transfers.',
    starter: c`class DiskStack:
    def __init__(self, B):
        pass

    def push(self, x):
        pass

    def pop(self):
        pass

    def transfers(self):
        pass
`,
    sol: c`class DiskStack:
    def __init__(self, B):
        self._B, self._memory, self._disk, self._count = B, [], [], 0

    def push(self, x):
        if len(self._memory) == 2 * self._B:
            self._disk.append(self._memory[:self._B])
            self._memory = self._memory[self._B:]
            self._count += 1
        self._memory.append(x)

    def pop(self):
        if not self._memory and self._disk:
            self._memory = self._disk.pop()
            self._count += 1
        return self._memory.pop() if self._memory else None

    def transfers(self):
        return self._count`,
    ops: '[[(2,), ("push", 1), ("push", 2), ("push", 3), ("push", 4), ("transfers",), ("push", 5), ("transfers",), ("pop",), ("pop",), ("pop",), ("transfers",), ("pop",), ("transfers",), ("pop",), ("pop",)]]', gen: '[(R.randint(1, 3),)] + [R.choice([("push", R.randint(1, 99)), ("push", R.randint(1, 99)), ("pop",), ("transfers",)]) for _ in range(30)]' }),
  cls({ name: 'DiskQueue', en: '**A queue on disk.** `DiskQueue(B)` keeps two blocks in memory: the *front* block for taking out and the *back* block for putting in. `put(x)`: append to the back block; if it now holds B items, write it to the disk and begin an empty one. `take()`: if the front block is empty, read the oldest block from the disk; if there is none, take over the back block (no transfer). Returns the item or None. `transfers()` as above.', hi: '**Disk par queue.** `DiskQueue(B)` memory mein do blocks: nikaalne ke liye *front* aur daalne ke liye *back* block. `put(x)`: back block mein jodo; ab B items ho gaye to disk par likho aur khaali shuru. `take()`: front khaali ho to disk ka sabse purana block padho; koi na ho to back block le lo (transfer nahi). Item ya None return. `transfers()` upar jaisa.',
    starter: c`class DiskQueue:
    def __init__(self, B):
        pass

    def put(self, x):
        pass

    def take(self):
        pass

    def transfers(self):
        pass
`,
    sol: c`from collections import deque

class DiskQueue:
    def __init__(self, B):
        self._B, self._front, self._back, self._disk, self._count = B, deque(), deque(), deque(), 0

    def put(self, x):
        self._back.append(x)
        if len(self._back) == self._B:
            self._disk.append(self._back)
            self._back = deque()
            self._count += 1

    def take(self):
        if not self._front:
            if self._disk:
                self._front = self._disk.popleft()
                self._count += 1
            else:
                self._front, self._back = self._back, deque()
        return self._front.popleft() if self._front else None

    def transfers(self):
        return self._count`,
    ops: '[[(2,), ("put", 1), ("put", 2), ("put", 3), ("transfers",), ("take",), ("transfers",), ("take",), ("take",), ("transfers",), ("take",)]]', gen: '[(R.randint(1, 4),)] + [R.choice([("put", R.randint(1, 99)), ("put", R.randint(1, 99)), ("take",), ("transfers",)]) for _ in range(30)]' }),
  cls({ name: 'BlockList', en: '**A list in blocks** (unrolled linked list). `BlockList(B)`, B ≥ 2: the items lie in blocks of at most B. `insert(i, x)`: put x before place i (0 ≤ i ≤ length), into the first block in which place i fits (also at its end); a block with B + 1 items is cut into halves (the first half gets the extra one). `delete(i)`: remove and return item i; if the block and the block **after** it (or, if there is none, **before** it) now have at most B items together, join them; empty blocks vanish. `get(i)`. `blocks()`: list of the block sizes. So reading the whole list needs only O(n/B) transfers.', hi: '**Blocks mein list** (unrolled linked list). `BlockList(B)`, B ≥ 2: items zyada se zyada B ke blocks mein. `insert(i, x)`: jagah i (0 ≤ i ≤ length) se pehle x, pehle us block mein jisme jagah i aaye (uske ant mein bhi); B + 1 items wala block aadha kat-ta hai (pehle aadhe ko extra). `delete(i)`: item i hatao aur return karo; block aur uske **baad** wala (na ho to **pehle** wala) milakar ab zyada se zyada B hon to jodo; khaali blocks gayab. `get(i)`. `blocks()`: block sizes ki list. To poori list padhne ko sirf O(n/B) transfers.',
    starter: c`class BlockList:
    def __init__(self, B):
        pass

    def insert(self, i, x):
        pass

    def delete(self, i):
        pass

    def get(self, i):
        pass

    def blocks(self):
        pass
`,
    sol: c`class BlockList:
    def __init__(self, B):
        self._B, self._rows = B, []

    def insert(self, i, x):
        if not self._rows:
            self._rows.append([x])
            return
        b = 0
        while i > len(self._rows[b]):
            i -= len(self._rows[b])
            b += 1
        row = self._rows[b]
        row.insert(i, x)
        if len(row) > self._B:
            half = (len(row) + 1) // 2
            self._rows[b:b + 1] = [row[:half], row[half:]]

    def _find(self, i):
        b = 0
        while i >= len(self._rows[b]):
            i -= len(self._rows[b])
            b += 1
        return b, i

    def delete(self, i):
        b, i = self._find(i)
        x = self._rows[b].pop(i)
        if b + 1 < len(self._rows):
            first = b
        else:
            first = b - 1
        if first >= 0 and len(self._rows[first]) + len(self._rows[first + 1]) <= self._B:
            self._rows[first:first + 2] = [self._rows[first] + self._rows[first + 1]]
        self._rows = [row for row in self._rows if row]
        return x

    def get(self, i):
        b, i = self._find(i)
        return self._rows[b][i]

    def blocks(self):
        return [len(row) for row in self._rows]`,
    ops: '[[(4,), ("insert", 0, 5), ("insert", 1, 6), ("insert", 2, 7), ("insert", 3, 8), ("blocks",), ("insert", 1, 9), ("blocks",), ("get", 1), ("get", 4), ("delete", 0), ("blocks",), ("get", 0)]]',
    gen: '(lambda f: f(f, [(R.randint(2, 5),)], 0, 26))(lambda f, o, n, k: o + [("blocks",)] if k == 0 else (f(f, o + [("insert", R.randint(0, n), R.randint(1, 99))], n + 1, k - 1) if n == 0 or R.random() < 0.6 else f(f, o + [("delete", R.randrange(n)), ("blocks",)], n - 1, k - 1) if R.random() < 0.6 else f(f, o + [("get", R.randrange(n))], n, k - 1)))' }),
  prog({ en: '**OPPE-style: compare the rules.** Read m and then one line with the requests (page names). Print three lines `FIFO x`, `LRU y`, `OPT z` with the misses, and on the fourth line the names of the pages in the LRU cache at the end, most recently used first.', hi: '**OPPE-style: rules compare karo.** m, phir ek line mein requests (page names) padho. Teen lines `FIFO x`, `LRU y`, `OPT z` misses ke saath print karo, aur chauthi line mein ant mein LRU cache ke pages, sabse haal mein use hua pehle.',
    sol: c`m = int(input())
requests = input().split()

fifo, count = [], 0
for page in requests:
    if page not in fifo:
        count += 1
        fifo = (fifo + [page])[-m:]
print("FIFO", count)

lru, count = [], 0
for page in requests:
    if page in lru:
        lru.remove(page)
    else:
        count += 1
    lru = (lru + [page])[-m:]
print("LRU", count)

cache, count = [], 0
for t, page in enumerate(requests):
    if page not in cache:
        count += 1
        if len(cache) == m:
            future = requests[t + 1:]
            cache.remove(max(cache, key=lambda q: future.index(q) if q in future else len(future)))
        cache.append(page)
print("OPT", count)
print(*reversed(lru))`, inputs: ['3\na b c a d a b e a c', '2\nx x y x', '1\np q p'], gen: 'f"{R.randint(1, 4)}\\n" + " ".join(R.choice("abcdef") for _ in range(R.randint(1, 16)))' }),
);
