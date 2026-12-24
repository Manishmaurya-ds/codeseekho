// DSA › Search trees › 9. Mixed practice and experiments. Original lesson for CodeSeekho.
import { c, p, h, tip, warn, ex, quiz, mcq, out, fn, cls, prog, lesson } from '../kit.js';


export default lesson('search-tree-practice', 'Sorted structures: experiments and mixed practice', 'Sorted structures: experiments aur mixed practice',
  p(`Which structure should you take? A summary of the whole section:

| Structure | search / insert / delete | Good for |
|---|---|---|
| dictionary (hash) | O(1) expected | "is k there?" without any order |
| sorted list + \`bisect\` | O(log n) / O(n) / O(n), but very fast moves | contests and exams, up to about 10⁵ elements |
| plain search tree | O(h), at worst O(n) | keys in random order, learning |
| AVL tree | O(log n) worst case | many searches, few changes |
| red-black tree | O(log n), at most 3 rotations | library standard, many changes |
| (2,4) tree, B-tree | O(log n), few and wide nodes | data on disk |
| splay tree | O(log n) amortized | a few favourite keys |
| skip list, treap | O(log n) expected | short code, cutting and joining |

Theory says "all O(log n)". But the constants differ, and the **pattern of the requests** matters. So measure!`,
    `Kaunsa structure lein? Poore section ka saar:

| Structure | search / insert / delete | Kis liye accha |
|---|---|---|
| dictionary (hash) | O(1) expected | "kya k hai?", kram ke bina |
| sorted list + \`bisect\` | O(log n) / O(n) / O(n), par sarkana bahut tez | contests aur exams, lagbhag 10⁵ elements tak |
| saada search tree | O(h), sabse bura O(n) | random kram ki keys, seekhna |
| AVL tree | O(log n) worst case | bahut search, kam badlaav |
| red-black tree | O(log n), zyada se zyada 3 rotations | library standard, bahut badlaav |
| (2,4) tree, B-tree | O(log n), kam aur chaude nodes | disk par data |
| splay tree | O(log n) amortized | kuch pasandida keys |
| skip list, treap | O(log n) expected | chhota code, kaatna aur jodna |

Theory kehti hai "sab O(log n)". Par constants alag hain, aur **requests ka pattern** maayne rakhta hai. Isliye naapo!`),
  ex('Experiment: which tree likes which requests?', 'Experiment: kis tree ko kaunsi requests pasand?', c`import random

class Plain:
    """A search tree as two dictionaries; counts the visited nodes."""
    def __init__(self):
        self.left, self.right, self.root, self.visits = {}, {}, None, 0

    def find(self, k):
        way, t = [], self.root
        while t is not None:
            way.append(t)
            if t == k:
                break
            t = (self.left if k < t else self.right).get(t)
        self.visits += len(way)
        return way

    def add(self, k):
        way = self.find(k)
        if not way:
            self.root = k
        elif way[-1] != k:
            (self.left if k < way[-1] else self.right)[way[-1]] = k
        return way

class Splay(Plain):
    def _lift(self, x, y, above):
        """x goes above its parent y; above is the parent of y or None."""
        a, b = (self.left, self.right) if x < y else (self.right, self.left)
        a[y] = b.get(x)
        b[x] = y
        if above is None:
            self.root = x
        else:
            (self.left if x < above else self.right)[above] = x

    def _splay(self, way):
        while len(way) > 1:
            x, y = way[-1], way[-2]
            z = way[-3] if len(way) > 2 else None
            w = way[-4] if len(way) > 3 else None
            if z is None:
                self._lift(x, y, None)
            elif (x < y) == (y < z):
                self._lift(y, z, w)
                self._lift(x, y, w)
            else:
                self._lift(x, y, z)
                self._lift(x, z, w)
            way = way[:-3] + [x] if z is not None else [x]

    def find(self, k):
        way = super().find(k)
        self._splay(way)
        return way

    def add(self, k):
        way = Plain.find(self, k)
        if not way:
            self.root = k
        elif way[-1] != k:
            (self.left if k < way[-1] else self.right)[way[-1]] = k
            way.append(k)
        self._splay(way)

R = random.Random(5)
n = 400
shuffled = R.sample(range(n), n)
plans = {
    "random keys, random requests": (shuffled, [R.randrange(n) for _ in range(4000)]),
    "random keys, 5 favourites": (shuffled, [R.choice([7, 99, 200, 301, 388]) for _ in range(4000)]),
    "sorted keys, random requests": (list(range(n)), [R.randrange(n) for _ in range(4000)]),
}
print(f"{'visited nodes per request':32}{'plain':>8}{'splay':>8}")
for name, (keys, requests) in plans.items():
    row = []
    for Tree in (Plain, Splay):
        tree = Tree()
        for k in keys:
            tree.add(k)
        tree.visits = 0
        for k in requests:
            tree.find(k)
        row.append(tree.visits / len(requests))
    print(f"{name:32}{row[0]:8.1f}{row[1]:8.1f}")`,
    `- We count visited nodes instead of seconds. Then the result doesn't depend on the computer, and you can explain it.
- Random keys: the plain tree is quite good; the splay tree pays a bit more, because it keeps changing.
- A few favourites: the splay tree has them near the root all the time.
- Sorted keys: the plain tree is a chain with about n/2 visits per request, while the splay tree doesn't care.`,
    `- Hum seconds ki jagah dekhe gaye nodes ginte hain. Tab result computer par depend nahi karta, aur samjhaya ja sakta hai.
- Random keys: saada tree kaafi accha; splay tree thoda zyada kharcha karta hai, kyunki wo badalta rehta hai.
- Kuch pasandida: splay tree unhe hamesha root ke paas rakhta hai.
- Sorted keys: saada tree chain hai, har request par lagbhag n/2 nodes; splay tree ko farak nahi padta.`),
  tip(`In a real comparison also measure time, with \`time.perf_counter()\`, several sizes n (doubling), and several runs. In Python the simple sorted list usually beats every hand-written tree up to large n, because its loop runs in C.`,
    `Asli comparison mein time bhi naapo: \`time.perf_counter()\`, kai sizes n (dugna karte hue), aur kai runs. Python mein saadi sorted list bade n tak aam taur par haath se likhe har tree se jeetti hai, kyunki uska loop C mein chalta hai.`),
  warn(`Don't test a structure only with random keys. Sorted input, equal keys, and alternating insert/delete at the same place are where bugs and slow cases hide.`,
    `Structure ko sirf random keys se mat jaancho. Sorted input, barabar keys, aur ek hi jagah baari-baari insert/delete: galtiyan aur dheeme cases wahin chhupte hain.`),
  quiz(
    mcq('100 000 marks are stored once; then millions of "how many are ≥ x?" questions. Best choice?', '1,00,000 marks ek baar rakhe; phir lakhon "kitne ≥ x?" sawaal. Sabse accha?', [['A sorted list and bisect', 'Sorted list aur bisect'], ['A splay tree', 'Splay tree'], ['A dictionary', 'Dictionary'], ['A linked list', 'Linked list']], 0, 'No changes: sorting once is enough.', 'Badlaav nahi: ek baar sort karna kaafi.'),
    mcq('A database index on a disk, where reading one block is slow. Which idea fits?', 'Disk par database index, jahan ek block padhna dheema hai. Kaunsa idea?', [['Wide nodes with many keys, as in (2,4) trees but much wider (B-trees)', 'Bahut keys wale chaude nodes, (2,4) tree jaise par kahin zyada chaude (B-trees)'], ['A binary tree', 'Binary tree'], ['A splay tree', 'Splay tree']], 0, 'With hundreds of keys per node, 3 or 4 blocks are enough for billions of entries.', 'Har node mein sau-do sau keys ho to arabon entries ke liye 3-4 blocks kaafi.'),
    mcq('Which structure should several programs read at the same time without locks?', 'Kaunsa structure kai programs bina lock ke ek saath padh sakte hain?', [['An AVL tree that nobody changes', 'AVL tree jise koi badal nahi raha'], ['A splay tree', 'Splay tree'], ['Both', 'Dono']], 0, 'Reading a splay tree changes it.', 'Splay tree ko padhna use badalta hai.'),
  ),

  h('Practice: a simulation', 'Practice: ek simulation'),
  fn({ en: '**Pearl divers.** n divers float on a line; diver i starts at position `xs[i]` with 1 000 000 pearls. In every round the divers act in the order 0, 1, 2, …: diver i swims to `x + r · g`, where g is the number of his pearls and r the next number of `luck` (between −1 and 1); then he takes **half** of the pearls of the nearest diver on his left and half of those of the nearest on his right (if they exist). Return the pearls of all divers after all numbers of `luck` are used up (its length is a multiple of n). Keep the positions in a sorted structure. All positions stay different.', hi: '**Moti gotakhor.** n gotakhor ek line par tairte hain; diver i position `xs[i]` se 10,00,000 motiyon ke saath shuru. Har round mein divers 0, 1, 2, … kram mein: diver i `x + r · g` par jaata hai, g uske moti aur r `luck` ka agla number (−1 aur 1 ke beech); phir apne left ke sabse paas wale diver ke **aadhe** moti aur right wale ke aadhe le leta hai (ho to). `luck` ke saare numbers khatam hone par (length n ka multiple) sabke moti return karo. Positions sorted structure mein rakho. Saari positions alag rehti hain.', sig: 'pearl_divers(xs, luck)', mode: 'lambda g, w, a: len(g) == len(w) and all(abs(x - y) <= 1e-6 * max(1, abs(y)) for x, y in zip(g, w))',
    sol: c`from bisect import bisect_left, insort

def pearl_divers(xs, luck):
    n = len(xs)
    xs, pearls = [float(x) for x in xs], [1e6] * n
    line = sorted((x, i) for i, x in enumerate(xs))
    for step, r in enumerate(luck):
        i = step % n
        line.pop(bisect_left(line, (xs[i], i)))
        xs[i] += r * pearls[i]
        place = bisect_left(line, (xs[i], i))
        for j in (place - 1, place):                  # the neighbours on both sides
            if 0 <= j < len(line):
                k = line[j][1]
                half = pearls[k] / 2
                pearls[k] -= half
                pearls[i] += half
        line.insert(place, (xs[i], i))
    return pearls`, ref: c`def pearl_divers(xs, luck):
    n = len(xs)
    xs, p = [float(x) for x in xs], [1e6] * n
    for s, r in enumerate(luck):
        i = s % n
        xs[i] += r * p[i]
        a = [k for k in range(n) if xs[k] < xs[i]]
        b = [k for k in range(n) if xs[k] > xs[i]]
        for k in ([max(a, key=lambda k: xs[k])] if a else []) + ([min(b, key=lambda k: xs[k])] if b else []):
            half = p[k] / 2
            p[k] -= half
            p[i] += half
    return p`, gen: '(lambda n: (R.sample(range(-1000000, 1000000), n), [round(R.uniform(-1, 1), 3) for _ in range(n * R.randint(0, 4))]))(R.randint(1, 6))', ex: ['pearl_divers([0, 10], [0.5, 0.0]) == [750000.0, 1250000.0]', 'pearl_divers([5], [0.1]) == [1000000.0]'] }),
  fn({ en: '**Your own experiment.** For a plain search tree without balancing, return the average number of nodes visited per request, rounded to 2 digits: first insert `keys` (different) in the given order, then search every number in `requests` (a missing one visits the nodes up to the empty place). Try 1000 random keys and 1000 sorted keys.', hi: '**Apna experiment.** Bina balance wale saade search tree ke liye har request par dekhe gaye nodes ka ausat, 2 digits tak round: pehle `keys` (alag) diye kram mein insert, phir `requests` ka har number khojo (na ho to khaali jagah tak ke nodes). 1000 random aur 1000 sorted keys aazmao.', sig: 'average_visits(keys, requests)',
    sol: c`def average_visits(keys, requests):
    left, right, root = {}, {}, None

    def walk(k):
        way, t = [], root
        while t is not None:
            way.append(t)
            if t == k:
                break
            t = (left if k < t else right).get(t)
        return way

    for k in keys:
        way = walk(k)
        if way:
            (left if k < way[-1] else right)[way[-1]] = k
        else:
            root = k
    return round(sum(len(walk(k)) for k in requests) / len(requests), 2)`, gen: '(R.sample(range(40), R.randint(1, 20)), [R.randint(0, 39) for _ in range(R.randint(1, 10))])', ex: ['average_visits([2, 1, 3], [1, 2, 3, 9]) == 1.75', 'average_visits([1, 2, 3, 4], [4]) == 4.0'] }),

  h('Practice: multisets and offline tricks', 'Practice: multisets aur offline tricks'),
  fn({ en: 'Can the numbers be divided into groups of k consecutive numbers? Always start a group at the smallest number left.', hi: 'Kya numbers ko k consecutive numbers ke groups mein baant sakte hain? Hamesha bache hue sabse chhote number se group shuru karo.', sig: 'consecutive_groups(nums, k)',
    sol: c`from collections import Counter

def consecutive_groups(nums, k):
    left = Counter(nums)
    for x in sorted(left):
        need = left[x]                     # x can only be the start of groups now
        if need:
            for y in range(x, x + k):
                if left[y] < need:
                    return False
                left[y] -= need
    return True`, gen: '(lambda k: (R.sample((g := [s + i for s in [R.randint(1, 6) for _ in range(R.randint(1, 3))] for i in range(k)]), len(g)) if R.random() < 0.6 else [R.randint(1, 5) for _ in range(k * R.randint(1, 3))], k))(R.randint(1, 4))', n: 40, ex: ['consecutive_groups([1, 2, 4, 2, 5, 3, 5, 1, 1, 3, 2, 2], 4) is False', 'consecutive_groups([3, 2, 4, 7, 5, 6], 2) is True'] }),
  cls({ name: 'SmallestInfiniteSet', en: 'The set holds 1, 2, 3, … without end. `pop_smallest()` removes and returns the smallest; `add_back(num)` puts a number back (nothing happens if it is there).', hi: 'Set mein 1, 2, 3, … anant tak. `pop_smallest()` sabse chhota hatakar return karta hai; `add_back(num)` number wapas rakhta hai (pehle se ho to kuch nahi).',
    starter: c`class SmallestInfiniteSet:
    def __init__(self):
        pass

    def pop_smallest(self):
        pass

    def add_back(self, num):
        pass
`,
    sol: c`from bisect import bisect_left

class SmallestInfiniteSet:
    def __init__(self):
        self._border = 1            # everything from here on is still in the set
        self._back = []             # sorted numbers below the border that were put back

    def pop_smallest(self):
        if self._back:
            return self._back.pop(0)
        self._border += 1
        return self._border - 1

    def add_back(self, num):
        i = bisect_left(self._back, num)
        if num < self._border and self._back[i:i + 1] != [num]:
            self._back.insert(i, num)`,
    ops: '[[(), (\'add_back\', 1), (\'pop_smallest\',), (\'add_back\', 3), (\'pop_smallest\',), (\'pop_smallest\',), (\'pop_smallest\',), (\'pop_smallest\',), (\'pop_smallest\',), (\'add_back\', 5), (\'pop_smallest\',), (\'pop_smallest\',), (\'pop_smallest\',), (\'add_back\', 7), (\'pop_smallest\',), (\'pop_smallest\',), (\'pop_smallest\',), (\'add_back\', 3), (\'pop_smallest\',), (\'add_back\', 6), (\'pop_smallest\',), (\'pop_smallest\',), (\'pop_smallest\',), (\'pop_smallest\',), (\'pop_smallest\',), (\'add_back\', 6)]]', gen: '[()] + [R.choice([("pop_smallest",), ("pop_smallest",), ("add_back", R.randint(1, 8))]) for _ in range(25)]' }),
  fn({ en: '`rains[i] > 0`: on day i it rains over lake `rains[i]`; if this lake is full, there is a flood. `rains[i] == 0`: a dry day on which you may empty one lake. Return True if a flood can be avoided, else False. Use the first dry day after the lake was filled.', hi: '`rains[i] > 0`: din i jheel `rains[i]` par baarish; jheel bhari ho to baadh. `rains[i] == 0`: sookha din, ek jheel khaali kar sakte ho. Baadh bach sakti ho to True, warna False. Jheel bharne ke baad ka pehla sookha din use karo.', sig: 'can_stay_dry(rains)', one: true,
    sol: c`from bisect import bisect_right

def can_stay_dry(rains):
    dry, filled = [], {}
    for day, lake in enumerate(rains):
        if lake == 0:
            dry.append(day)
            continue
        if lake in filled:
            i = bisect_right(dry, filled[lake])       # first dry day after it was filled
            if i == len(dry):
                return False
            dry.pop(i)
        filled[lake] = day
    return True`, ref: c`def can_stay_dry(rains):
    states = {frozenset()}
    for lake in rains:
        if lake == 0:
            states = {s - {x} for s in states for x in s} | states
        else:
            states = {s | {lake} for s in states if lake not in s}
    return bool(states)`, gen: '[R.choice([0, 0, 1, 2, 3]) for _ in range(R.randint(1, 9))]', n: 50, ex: ['can_stay_dry([0, 0, 3, 2, 2, 2, 1, 1, 0]) is False', 'can_stay_dry([2, 0, 0, 0, 3, 0, 0]) is True'] }),
  fn({ en: 'k servers 0…k−1. Request i arrives at `arrival[i]` (increasing) and lasts `load[i]`. It wants server i mod k; if that is busy, the next free one (going round); if all are busy it is dropped. Return the busiest servers (most requests handled), sorted.', hi: 'k servers 0…k−1. Request i `arrival[i]` (badhte) par aati hai aur `load[i]` chalti hai. Use server i mod k chahiye; busy ho to agla free (ghoomkar); sab busy to chhod di jaati hai. Sabse zyada requests sambhalne wale servers sorted return karo.', sig: 'busiest_servers(k, arrival, load)',
    sol: c`from bisect import bisect_left, insort
import heapq

def busiest_servers(k, arrival, load):
    free, busy, handled = list(range(k)), [], [0] * k
    for i, (start, length) in enumerate(zip(arrival, load)):
        while busy and busy[0][0] <= start:
            insort(free, heapq.heappop(busy)[1])
        if not free:
            continue
        j = bisect_left(free, i % k)
        server = free.pop(j if j < len(free) else 0)       # around the corner
        handled[server] += 1
        heapq.heappush(busy, (start + length, server))
    top = max(handled)
    return [s for s in range(k) if handled[s] == top]`, ref: c`def busiest_servers(k, arrival, load):
    until, handled = [0] * k, [0] * k
    for i, (a, l) in enumerate(zip(arrival, load)):
        for d in range(k):
            s = (i + d) % k
            if until[s] <= a:
                until[s] = a + l
                handled[s] += 1
                break
    return [s for s in range(k) if handled[s] == max(handled)]`, gen: '(lambda n: (R.randint(1, 4), sorted(R.sample(range(1, 30), n)), [R.randint(1, 8) for _ in range(n)]))(R.randint(1, 10))', ex: ['busiest_servers(1, [3, 4, 7, 9, 12, 22], [5, 6, 1, 4, 4, 4]) == [0]', 'busiest_servers(2, [23, 24], [4, 1]) == [0, 1]'] }),
  fn({ en: 'Times as `"HH:MM"`. Return the smallest difference in minutes between any two of them (the clock goes round at midnight).', hi: 'Times `"HH:MM"`. Kisi do ke beech minutes mein sabse chhota farak return karo (ghadi aadhi raat ko ghoomti hai).', sig: 'closest_times(times)', one: true,
    sol: c`def closest_times(times):
    minutes = sorted(int(t[:2]) * 60 + int(t[3:]) for t in times)
    minutes.append(minutes[0] + 24 * 60)
    return min(b - a for a, b in zip(minutes, minutes[1:]))`, gen: '[f"{R.randint(0, 23):02d}:{R.randint(0, 59):02d}" for _ in range(R.randint(2, 7))]', ex: ['closest_times([\'21:06\', \'19:56\', \'10:42\', \'05:11\', \'10:35\']) == 7', 'closest_times([\'13:33\', \'13:27\', \'04:41\']) == 6'] }),
  fn({ en: 'You may double odd numbers and halve even numbers, as often as you like. Return the smallest possible difference between the largest and the smallest number.', hi: 'Odd numbers ko dugna aur even numbers ko aadha kar sakte ho, jitni baar chaho. Sabse bade aur sabse chhote ke beech sabse kam sambhav farak return karo.', sig: 'min_deviation(nums)', one: true, hint: ['Double every odd number once: now numbers can only become smaller. Then halve the largest as long as it is even.', 'Har odd number ek baar dugna karo: ab numbers sirf chhote ho sakte hain. Phir sabse bade ko aadha karte raho jab tak even hai.'],
    sol: c`from bisect import insort

def min_deviation(nums):
    row = sorted({x * 2 if x % 2 else x for x in nums})
    best = row[-1] - row[0]
    while row[-1] % 2 == 0:
        insort(row, row.pop() // 2)
        best = min(best, row[-1] - row[0])
    return best`, ref: c`from itertools import product
def min_deviation(nums):
    def forms(x):
        if x % 2:
            return [x, 2 * x]
        out = [x]
        while x % 2 == 0:
            x //= 2
            out.append(x)
        return out
    return min(max(c) - min(c) for c in product(*map(forms, nums)))`, gen: '[R.randint(1, 24) for _ in range(R.randint(2, 5))]', ex: ['min_deviation([16, 13, 11, 23, 24]) == 10', 'min_deviation([12, 23, 19, 6, 24]) == 17'] }),
  fn({ en: 'k sorted lists. Return the smallest range [a, b] that contains at least one number from each list (ties: smaller a). Keep one pointer per list and always move the smallest.', hi: 'k sorted lists. Sabse chhoti range [a, b] return karo jisme har list ka kam se kam ek number ho (barabari: chhota a). Har list ka ek pointer rakho, hamesha sabse chhote ko aage badhao.', sig: 'smallest_cover(lists)', one: true,
    sol: c`from bisect import insort

def smallest_cover(lists):
    row = sorted((l[0], i, 0) for i, l in enumerate(lists))      # present number of each list
    best = [row[0][0], row[-1][0]]
    while True:
        x, i, j = row.pop(0)
        if j + 1 == len(lists[i]):
            return best
        insort(row, (lists[i][j + 1], i, j + 1))
        if row[-1][0] - row[0][0] < best[1] - best[0]:
            best = [row[0][0], row[-1][0]]`, ref: c`def smallest_cover(lists):
    xs = sorted({x for l in lists for x in l})
    best = None
    for a in xs:
        need = [min((x for x in l if x >= a), default=None) for l in lists]
        if None in need:
            break
        b = max(need)
        if best is None or b - a < best[1] - best[0]:
            best = [a, b]
    return best`, gen: '[sorted(R.sample(range(30), R.randint(1, 5))) for _ in range(R.randint(1, 4))]', ex: ['smallest_cover([[3, 14, 16, 22], [6, 11, 18, 22, 25]]) == [22, 22]', 'smallest_cover([[12, 14, 19, 27]]) == [12, 12]'] }),
  fn({ en: 'Choose k indices. Score = (sum of a at these indices) · (minimum of b at these indices). Return the largest score. Go through the pairs by decreasing b and keep the k largest a values.', hi: 'k indices chuno. Score = (in par a ka jod) · (in par b ka minimum). Sabse bada score return karo. Pairs ghatte b mein dekho aur k sabse badi a values rakho.', sig: 'best_score(a, b, k)',
    sol: c`from bisect import insort

def best_score(a, b, k):
    kept, total, best = [], 0, 0
    for low, x in sorted(zip(b, a), reverse=True):
        insort(kept, x)
        total += x
        if len(kept) > k:
            total -= kept.pop(0)
        if len(kept) == k:
            best = max(best, total * low)        # low is the minimum so far
    return best`, ref: c`from itertools import combinations
def best_score(a, b, k):
    return max(sum(a[i] for i in c) * min(b[i] for i in c) for c in combinations(range(len(a)), k))`, gen: '(lambda n: ([R.randint(0, 9) for _ in range(n)], [R.randint(0, 9) for _ in range(n)], R.randint(1, n)))(R.randint(1, 8))', ex: ['best_score([8, 7, 6, 9, 5, 6], [4, 2, 9, 6, 2, 6], 4) == 116', 'best_score([0, 6, 2], [7, 9, 4], 3) == 32'] }),
  fn({ en: 'A multigraph with nodes 1…n and `edges`. For a pair a < b let `touch(a, b)` be the number of edges that touch a or b. For every q in `queries` return how many pairs have touch > q. Sorted degrees and two pointers, then correct the pairs with common edges.', hi: 'Nodes 1…n aur `edges` ka multigraph. a < b ke liye `touch(a, b)` = a ya b ko chhoone wali edges. `queries` ke har q ke liye touch > q wale pairs ki ginti. Sorted degrees aur two pointers, phir common edges wale pairs theek karo.', sig: 'touching_pairs(n, edges, queries)',
    sol: c`from collections import Counter

def touching_pairs(n, edges, queries):
    degree, common = [0] * (n + 1), Counter()
    for a, b in edges:
        degree[a] += 1
        degree[b] += 1
        common[min(a, b), max(a, b)] += 1
    order, out = sorted(degree[1:]), []
    for q in queries:
        count, i, j = 0, 0, n - 1
        while i < j:
            if order[i] + order[j] > q:
                count += j - i                    # i..j-1 all work together with j
                j -= 1
            else:
                i += 1
        for (a, b), k in common.items():          # common edges were counted twice
            if degree[a] + degree[b] > q >= degree[a] + degree[b] - k:
                count -= 1
        out.append(count)
    return out`, ref: c`def touching_pairs(n, edges, queries):
    t = [sum(a in e or b in e for e in edges) for a in range(1, n + 1) for b in range(a + 1, n + 1)]
    return [sum(x > q for x in t) for q in queries]`, gen: '(lambda n: (n, [R.sample(range(1, n + 1), 2) for _ in range(R.randint(1, 10))], [R.randint(0, 8) for _ in range(3)]))(R.randint(2, 6))', ex: ['touching_pairs(6, [[4, 1], [4, 2], [2, 1]], [2, 5, 8]) == [3, 0, 0]', 'touching_pairs(2, [[1, 2]], [6, 6, 6]) == [0, 0, 0]'] }),
  fn({ en: 'From building i you can go to j > i if `heights[i] < heights[j]`. For every query [a, b] return the leftmost building where both can meet, or −1. (Process the queries from the right with a decreasing stack and binary search.)', hi: 'Building i se j > i par ja sakte ho agar `heights[i] < heights[j]`. Har query [a, b] ke liye sabse left building jahan dono mil saken, ya −1. (Queries right se, decreasing stack aur binary search ke saath.)', sig: 'meeting_buildings(heights, queries)',
    sol: c`def meeting_buildings(heights, queries):
    answer, waiting = [-1] * len(queries), [[] for _ in heights]
    for q, (a, b) in enumerate(queries):
        a, b = min(a, b), max(a, b)
        if a == b or heights[a] < heights[b]:
            answer[q] = b
        else:
            waiting[b].append((heights[a], q))       # needs a building right of b higher than this
    stack = []                                       # indices; heights fall towards the end
    for i in reversed(range(len(heights))):
        for need, q in waiting[i]:
            low, high = 0, len(stack)                # last position with a height > need
            while low < high:
                mid = (low + high) // 2
                if heights[stack[mid]] > need:
                    low = mid + 1
                else:
                    high = mid
            if low:
                answer[q] = stack[low - 1]
        while stack and heights[stack[-1]] <= heights[i]:
            stack.pop()
        stack.append(i)
    return answer`, ref: c`def meeting_buildings(h, queries):
    out = []
    for a, b in queries:
        a, b = min(a, b), max(a, b)
        out.append(next((j for j in range(b, len(h)) if (j == a or h[a] < h[j]) and (j == b or h[b] < h[j])), -1))
    return out`, gen: '(lambda n: ([R.randint(1, 8) for _ in range(n)], [[R.randrange(n), R.randrange(n)] for _ in range(5)]))(R.randint(1, 9))', n: 40, ex: ['meeting_buildings([3], [[0, 0], [0, 0], [0, 0], [0, 0], [0, 0]]) == [0, 0, 0, 0, 0]', 'meeting_buildings([3, 6], [[0, 1], [1, 1], [1, 1], [0, 1], [1, 1]]) == [1, 1, 1, 1, 1]'] }),
  fn({ en: 'The first number goes to list A, the second to B. For every further x: count the elements strictly greater than x in A and in B; x goes to the list with more of them; ties: to the shorter list; again ties: to A. Return A + B.', hi: 'Pehla number list A mein, doosra B mein. Har agle x ke liye: A aur B mein x se strictly bade gino; jisme zyada hon, x wahan; barabar: chhoti list mein; phir barabar: A mein. A + B return karo.', sig: 'two_lists(nums)', one: true,
    sol: c`from bisect import bisect_right, insort

def two_lists(nums):
    lists, ordered = ([nums[0]], [nums[1]]), ([nums[0]], [nums[1]])
    for x in nums[2:]:
        bigger = [len(row) - bisect_right(row, x) for row in ordered]
        i = min((0, 1), key=lambda i: (-bigger[i], len(lists[i]), i))
        lists[i].append(x)
        insort(ordered[i], x)
    return lists[0] + lists[1]`, ref: c`def two_lists(nums):
    a, b = [nums[0]], [nums[1]]
    for x in nums[2:]:
        p, q = sum(y > x for y in a), sum(y > x for y in b)
        if p > q or (p == q and len(a) <= len(b)):
            a.append(x)
        else:
            b.append(x)
    return a + b`, gen: '[R.randint(1, 9) for _ in range(R.randint(2, 12))]', ex: ['two_lists([3, 5, 6, 5, 2, 9, 2, 7]) == [3, 6, 5, 2, 2, 5, 9, 7]', 'two_lists([4, 2, 5, 8]) == [4, 5, 2, 8]'] }),

  h('Practice: design', 'Practice: design'),
  cls({ name: 'Allocator', en: '`Allocator(n)`: memory cells 0…n−1. `allocate(size, owner)` → start of the **leftmost** block of `size` free cells (now owned by owner), or −1. `free(owner)` → frees all cells of the owner and returns their number. Keep a sorted list of the used blocks.', hi: '`Allocator(n)`: memory cells 0…n−1. `allocate(size, owner)` → `size` khaali cells ke **sabse left** block ka start (ab owner ka), ya −1. `free(owner)` → owner ke saare cells khaali, unki ginti return. Used blocks ki sorted list rakho.',
    starter: c`class Allocator:
    def __init__(self, n):
        pass

    def allocate(self, size, owner):
        pass

    def free(self, owner):
        pass
`,
    sol: c`from bisect import insort

class Allocator:
    def __init__(self, n):
        self._n, self._used = n, []                # sorted (start, end, owner)

    def allocate(self, size, owner):
        position = 0
        for start, end, _ in self._used + [(self._n, self._n, None)]:
            if start - position >= size:
                insort(self._used, (position, position + size, owner))
                return position
            position = end
        return -1

    def free(self, owner):
        mine = [b for b in self._used if b[2] == owner]
        self._used = [b for b in self._used if b[2] != owner]
        return sum(end - start for start, end, _ in mine)`,
    ops: '[[(7,), (\'allocate\', 2, 2), (\'allocate\', 2, 3), (\'allocate\', 2, 2), (\'allocate\', 1, 1), (\'allocate\', 4, 3), (\'allocate\', 4, 1), (\'allocate\', 3, 1), (\'free\', 4), (\'allocate\', 2, 1), (\'free\', 1), (\'free\', 1), (\'free\', 2), (\'allocate\', 1, 4), (\'allocate\', 2, 3), (\'free\', 3), (\'allocate\', 1, 4), (\'allocate\', 3, 4), (\'allocate\', 1, 4), (\'free\', 1), (\'allocate\', 1, 4)]]', gen: '[(R.randint(3, 15),)] + [R.choice([("allocate", R.randint(1, 4), R.randint(1, 4)), ("allocate", R.randint(1, 4), R.randint(1, 4)), ("free", R.randint(1, 5))]) for _ in range(20)]' }),
  cls({ name: 'TodoList', en: '`add_task(user, text, due, tags)` → running id 1, 2, 3, …; `all_tasks(user)` → texts of the open tasks by due time; `tasks_for_tag(user, tag)` → the same, only with this tag; `complete(user, id)` (nothing happens if it isn\'t an open task of the user). Due times are different.', hi: '`add_task(user, text, due, tags)` → chalta id 1, 2, 3, …; `all_tasks(user)` → khule tasks ke texts due time se; `tasks_for_tag(user, tag)` → wahi, sirf is tag ke; `complete(user, id)` (user ka khula task na ho to kuch nahi). Due times alag hain.',
    starter: c`class TodoList:
    def __init__(self):
        pass
`,
    sol: c`from bisect import insort
from collections import defaultdict

class TodoList:
    def __init__(self):
        self._open, self._count = defaultdict(list), 0        # user -> sorted (due, id, text, tags)

    def add_task(self, user, text, due, tags):
        self._count += 1
        insort(self._open[user], (due, self._count, text, tuple(tags)))
        return self._count

    def all_tasks(self, user):
        return [text for _, _, text, _ in self._open[user]]

    def tasks_for_tag(self, user, tag):
        return [text for _, _, text, tags in self._open[user] if tag in tags]

    def complete(self, user, task_id):
        self._open[user] = [t for t in self._open[user] if t[1] != task_id]`,
    ops: '[[(), (\'add_task\', 2, \'t0\', 28, []), (\'tasks_for_tag\', 2, \'a\'), (\'complete\', 1, 2), (\'all_tasks\', 3), (\'complete\', 1, 1), (\'all_tasks\', 1), (\'complete\', 2, 5), (\'tasks_for_tag\', 2, \'a\'), (\'add_task\', 2, \'t8\', 94, []), (\'tasks_for_tag\', 1, \'b\'), (\'all_tasks\', 3), (\'tasks_for_tag\', 1, \'b\'), (\'complete\', 1, 4), (\'complete\', 2, 6), (\'add_task\', 1, \'t14\', 57, [\'a\']), (\'all_tasks\', 3), (\'complete\', 2, 5), (\'tasks_for_tag\', 1, \'b\'), (\'tasks_for_tag\', 2, \'b\'), (\'complete\', 1, 3)]]', gen: '(lambda dues: [()] + [R.choice([("add_task", R.randint(1, 2), "t" + str(i), dues.pop(), R.sample(["a", "b"], R.randint(0, 2))), ("add_task", R.randint(1, 2), "t" + str(i), dues.pop(), []), ("all_tasks", R.randint(1, 3)), ("tasks_for_tag", R.randint(1, 2), R.choice("ab")), ("complete", R.randint(1, 2), R.randint(1, 6))]) for i in range(20)])(R.sample(range(100), 60))' }),
  cls({ name: 'DinnerPlates', en: 'Endlessly many stacks 0, 1, 2, … in a row, each with room for `capacity`. `push(v)` → onto the leftmost stack that isn\'t full; `pop()` → from the rightmost non-empty stack (−1 if all are empty); `pop_at(i)` → from stack i (−1 if empty).', hi: 'Line mein anant stacks 0, 1, 2, …, har ek mein `capacity` jagah. `push(v)` → sabse left stack jo bhara nahi; `pop()` → sabse right non-empty stack se (sab khaali to −1); `pop_at(i)` → stack i se (khaali to −1).',
    starter: c`class DinnerPlates:
    def __init__(self, capacity):
        pass

    def push(self, v):
        pass

    def pop(self):
        pass

    def pop_at(self, i):
        pass
`,
    sol: c`from bisect import bisect_left

class DinnerPlates:
    def __init__(self, capacity):
        self._room, self._stacks, self._gaps = capacity, [], []     # gaps: sorted, not full

    def push(self, v):
        if not self._gaps:
            self._stacks.append([])
            self._gaps.append(len(self._stacks) - 1)
        i = self._gaps[0]
        self._stacks[i].append(v)
        if len(self._stacks[i]) == self._room:
            self._gaps.pop(0)

    def pop_at(self, i):
        if i >= len(self._stacks) or not self._stacks[i]:
            return -1
        if len(self._stacks[i]) == self._room:                      # it was full, now it has room
            self._gaps.insert(bisect_left(self._gaps, i), i)
        v = self._stacks[i].pop()
        while self._stacks and not self._stacks[-1]:                # forget empty stacks at the end
            self._stacks.pop()
            self._gaps.pop()
        return v

    def pop(self):
        return self.pop_at(len(self._stacks) - 1) if self._stacks else -1`,
    ops: '[[(3,), (\'push\', 0), (\'push\', 1), (\'push\', 2), (\'push\', 3), (\'push\', 4), (\'pop_at\', 0), (\'push\', 6), (\'push\', 7), (\'push\', 8), (\'pop_at\', 0), (\'push\', 10), (\'pop\',), (\'push\', 12), (\'push\', 13), (\'push\', 14), (\'push\', 15), (\'push\', 16), (\'pop\',), (\'push\', 18), (\'push\', 19), (\'push\', 20), (\'pop\',), (\'push\', 22), (\'push\', 23), (\'push\', 24), (\'push\', 25), (\'push\', 26), (\'push\', 27), (\'push\', 28), (\'pop_at\', 1)]]', gen: '[(R.randint(1, 3),)] + [R.choice([("push", i), ("push", i), ("push", i), ("pop",), ("pop_at", R.randint(0, 4))]) for i in range(30)]' }),
  cls({ name: 'MKAverage', en: '`MKAverage(m, k)` for a stream: `add(num)`; `average()` → −1 while fewer than m numbers came; otherwise take the last m numbers, remove the k smallest and the k largest, and return the average of the rest, rounded down (2k < m).', hi: 'Stream ke liye `MKAverage(m, k)`: `add(num)`; `average()` → m se kam numbers aaye ho to −1; warna aakhri m numbers lo, k sabse chhote aur k sabse bade hatao, baaki ka ausat neeche round karke return karo (2k < m).',
    starter: c`class MKAverage:
    def __init__(self, m, k):
        pass

    def add(self, num):
        pass

    def average(self):
        pass
`,
    sol: c`from bisect import bisect_left, insort
from collections import deque

class MKAverage:
    def __init__(self, m, k):
        self._m, self._k = m, k
        self._last, self._row = deque(), []

    def add(self, num):
        self._last.append(num)
        insort(self._row, num)
        if len(self._last) > self._m:
            self._row.pop(bisect_left(self._row, self._last.popleft()))

    def average(self):
        if len(self._row) < self._m:
            return -1
        middle = self._row[self._k:self._m - self._k]
        return sum(middle) // len(middle)`,
    ops: '[[(4, 1), (\'add\', 25), (\'average\',), (\'add\', 9), (\'average\',), (\'add\', 18), (\'average\',), (\'add\', 27), (\'average\',), (\'add\', 6), (\'average\',), (\'add\', 4), (\'average\',), (\'add\', 8), (\'average\',), (\'add\', 11), (\'average\',), (\'add\', 22), (\'average\',), (\'add\', 24), (\'average\',), (\'add\', 17), (\'average\',), (\'add\', 27), (\'average\',), (\'add\', 6), (\'average\',), (\'add\', 22), (\'average\',)]]', gen: '(lambda m: [(m, R.randint(1, (m - 1) // 2))] + [x for _ in range(14) for x in (("add", R.randint(1, 30)), ("average",))])(R.randint(3, 8))' }),
  cls({ name: 'BookMyShow', en: '`BookMyShow(n, m)`: rows 0…n−1 with m seats each. `gather(k, max_row)`: k neighbouring seats in **one** row ≤ max_row: the smallest possible row, there the smallest seat; returns `[row, seat]` or `[]`. `scatter(k, max_row)`: k seats anywhere in rows ≤ max_row, filled row by row from the smallest numbers; True/False. (Seats of a row are always sold from the left. A simple O(n) loop is enough here; a segment tree, which comes later, makes it O(log n).)', hi: '`BookMyShow(n, m)`: rows 0…n−1, har ek mein m seats. `gather(k, max_row)`: **ek** row ≤ max_row mein k saath ki seats: sabse chhoti sambhav row, usme sabse chhoti seat; `[row, seat]` ya `[]`. `scatter(k, max_row)`: rows ≤ max_row mein kahin bhi k seats, chhote numbers se row by row; True/False. (Row ki seats hamesha left se bikti hain. Yahan saada O(n) loop kaafi; baad mein aane wala segment tree ise O(log n) banata hai.)',
    starter: c`class BookMyShow:
    def __init__(self, n, m):
        pass

    def gather(self, k, max_row):
        pass

    def scatter(self, k, max_row):
        pass
`,
    sol: c`class BookMyShow:
    def __init__(self, n, m):
        self._m, self._sold = m, [0] * n
        self._first = 0                               # all rows before this one are full

    def _skip_full(self):
        while self._first < len(self._sold) and self._sold[self._first] == self._m:
            self._first += 1

    def gather(self, k, max_row):
        for row in range(self._first, max_row + 1):
            if self._sold[row] + k <= self._m:
                self._sold[row] += k
                self._skip_full()
                return [row, self._sold[row] - k]
        return []

    def scatter(self, k, max_row):
        rows = range(self._first, max_row + 1)
        if sum(self._m - self._sold[row] for row in rows) < k:
            return False
        for row in rows:
            take = min(k, self._m - self._sold[row])
            self._sold[row] += take
            k -= take
            if k == 0:
                break
        self._skip_full()
        return True`,
    ops: '[[(2, 6), (\'gather\', 4, 0), (\'scatter\', 3, 1), (\'scatter\', 1, 1), (\'gather\', 2, 1), (\'gather\', 5, 0), (\'gather\', 6, 1), (\'scatter\', 7, 1), (\'gather\', 2, 1), (\'scatter\', 5, 1), (\'gather\', 4, 1), (\'scatter\', 1, 0), (\'scatter\', 5, 0), (\'scatter\', 2, 1), (\'scatter\', 2, 0)]]', gen: '(lambda n, m: [(n, m)] + [(R.choice(["gather", "scatter"]), R.randint(1, m + 1), R.randint(0, n - 1)) for _ in range(14)])(R.randint(1, 5), R.randint(1, 6))' }),

  h('Practice: programs with input and output', 'Practice: input-output wale programs'),
  prog({ en: '**Children in a circle** (contest classic, large version). Read n and k. The children 1…n stand in a circle. Starting before child 1, k children are skipped and the next one leaves; go on from there until nobody is left. Print the order of leaving. (Keep the children in a sorted list and calculate the next index.)', hi: '**Circle mein bachche** (contest classic, bada version). n aur k padho. Bachche 1…n circle mein. Bachche 1 se pehle shuru, k bachche chhodo aur agla bahar; wahin se aage jab tak koi na bache. Bahar jaane ka kram print karo. (Bachchon ki sorted list rakho aur agla index nikaalo.)',
    sol: c`n, k = map(int, input().split())
circle, i, out = list(range(1, n + 1)), 0, []
while circle:
    i = (i + k) % len(circle)
    out.append(circle.pop(i))
print(*out)`, inputs: ['8 3', '1 5'], gen: 'f"{R.randint(1, 12)} {R.randint(0, 15)}"' }),
  prog({ en: '**Nested ranges** (contest classic). Read n and n different ranges `x y`. Print two lines: for every range how many other ranges it **contains**, and by how many it is **contained** (borders may touch).', hi: '**Nested ranges** (contest classic). n aur n alag ranges `x y` padho. Do lines print karo: har range kitni doosri ranges ko **shamil** karti hai, aur kitni mein wo **shamil** hai (kinare chhoo sakte hain).',
    sol: c`from bisect import bisect_left, bisect_right, insort

n = int(input())
ranges = [tuple(map(int, input().split())) for _ in range(n)]
order = sorted(range(n), key=lambda i: (ranges[i][0], -ranges[i][1]))
inside, contains = [0] * n, [0] * n
ends = []
for i in order:                                # everything before starts at the same place or earlier
    y = ranges[i][1]
    inside[i] = len(ends) - bisect_left(ends, y)
    insort(ends, y)
ends = []
for i in reversed(order):                      # everything behind starts at the same place or later
    y = ranges[i][1]
    contains[i] = bisect_right(ends, y)
    insort(ends, y)
print(*contains)
print(*inside)`, inputs: ['4\n2 9\n3 5\n5 9\n1 4'], gen: '(lambda rs: f"{len(rs)}\\n" + "\\n".join(f"{a} {b}" for a, b in rs))(R.sample([(a, b) for a in range(1, 7) for b in range(a + 1, 9)], R.randint(1, 8)))' }),
  prog({ en: '**Salary questions** (contest classic). Line 1: n and q. Line 2: the salaries p₁ … pₙ. Then q lines: `! k x` (the salary of employee k becomes x) or `? a b` (print how many salaries lie between a and b, inclusive).', hi: '**Salary ke sawaal** (contest classic). Line 1: n aur q. Line 2: salaries p₁ … pₙ. Phir q lines: `! k x` (employee k ki salary x ho jaati hai) ya `? a b` (a aur b ke beech, dono shamil, kitni salaries hain, print karo).',
    sol: c`from bisect import bisect_left, bisect_right, insort

n, q = map(int, input().split())
salary = list(map(int, input().split()))
order = sorted(salary)
for _ in range(q):
    what, a, b = input().split()
    a, b = int(a), int(b)
    if what == "!":
        order.pop(bisect_left(order, salary[a - 1]))
        salary[a - 1] = b
        insort(order, b)
    else:
        print(bisect_right(order, b) - bisect_left(order, a))`, inputs: ['4 4\n30 45 20 30\n? 20 30\n! 2 25\n? 20 30\n? 31 99'], gen: '(lambda n: f"{n} 6\\n" + " ".join(str(R.randint(1, 15)) for _ in range(n)) + "\\n" + "\\n".join(R.choice([f"! {R.randint(1, n)} {R.randint(1, 15)}", (lambda a, b: f"? {min(a, b)} {max(a, b)}")(R.randint(1, 15), R.randint(1, 15))]) for _ in range(5)) + "\\n? 1 15")(R.randint(1, 7))' }),
  prog({ en: '**Room keys** (contest classic). Read n and then n lines `arrival departure` (days, inclusive). Give every guest a room so that no two guests are in the same room on the same day, with as few rooms as possible. Print the number of rooms.', hi: '**Room keys** (contest classic). n aur phir n lines `arrival departure` (din, dono shamil) padho. Har guest ko room do taaki same din same room mein do guests na hon, kam se kam rooms mein. Rooms ki ginti print karo.',
    sol: c`n = int(input())
events = []
for _ in range(n):
    a, d = map(int, input().split())
    events.append((a, 0))                # arrivals before departures: the last day counts too
    events.append((d, 1))
now = most = 0
for _, kind in sorted(events):
    now += 1 if kind == 0 else -1
    most = max(most, now)
print(most)`, inputs: ['4\n3 5\n1 3\n6 8\n5 6'], gen: '(lambda n: f"{n}\\n" + "\\n".join((lambda a: f"{a} {a + R.randint(0, 6)}")(R.randint(1, 12)) for _ in range(n)))(R.randint(1, 8))' }),
  prog({ en: '**OPPE-style: live ranking.** Commands until `end`: `score name points` (add points to the player; new players start with 0), `top k` (the k best as `name points`, one per line; ties: alphabetical), `rank name` (1 + number of players with strictly more points, or `unknown`).', hi: '**OPPE-style: live ranking.** `end` tak commands: `score name points` (player ko points jodo; naye 0 se shuru), `top k` (k sabse acche `name points`, ek line mein ek; barabari: alphabet), `rank name` (1 + strictly zyada points wale players, ya `unknown`).',
    sol: c`from bisect import bisect_left, insort

points, order = {}, []                      # order: sorted (-points, name)
while True:
    command, *rest = input().split()
    if command == "end":
        break
    if command == "score":
        name, more = rest[0], int(rest[1])
        if name in points:
            order.pop(bisect_left(order, (-points[name], name)))
        points[name] = points.get(name, 0) + more
        insort(order, (-points[name], name))
    elif command == "top":
        for minus, name in order[:int(rest[0])]:
            print(name, -minus)
    elif rest[0] in points:
        print(1 + bisect_left(order, (-points[rest[0]], "")))
    else:
        print("unknown")`, inputs: ['score asha 10\nscore ravi 15\nscore neha 10\ntop 2\nrank neha\nscore asha 20\nrank ravi\nrank tom\nend'], gen: '"\\n".join([f"score {R.choice([chr(97 + i) for i in range(4)])} {R.randint(1, 9)}" for _ in range(6)] + [R.choice([f"top {R.randint(1, 4)}", f"rank {R.choice(list(chr(97 + i) for i in range(5)))}"]) for _ in range(4)] + ["end"])' }),
);
