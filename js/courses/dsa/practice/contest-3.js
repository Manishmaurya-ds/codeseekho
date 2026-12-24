// DSA › Contest and interview sets › Contest set 3 (harder). Original wording and data for CodeSeekho.
import { c, p, h, tip, quiz, mcq, prog, lesson } from '../kit.js';

export default lesson('contest-3', 'Contest set 3: harder ones', 'Contest set 3: mushkil wale',
  p(`**The upper level.** These problems combine two tools from this course, or need a small proof. This is the level of the harder questions in interviews at large companies.

| Idea | You meet it in |
|---|---|
| sort the queries, answer them all together (*offline*) | small numbers, growing roads |
| Fenwick tree over sorted values | falling triples, small numbers |
| turn time round: instead of deleting, add | towns that vanish |
| two BFS / Dijkstra, from both ends | bottleneck street |
| count each element's contribution | all windows |
| difference array of a difference array | orders of orders |

Take your time. One of these per day is a good training plan.`,
    `**Upar ka level.** Ye problems is course ke do tools jodte hain, ya chhota saboot chahiye. Badi companies ke interviews ke mushkil sawaal isi level ke hote hain.

| Idea | Kahan milega |
|---|---|
| queries sort karo, sabka jawab saath do (*offline*) | chhote numbers, badhti sadkein |
| sorted values par Fenwick tree | girte triples, chhote numbers |
| time ulta karo: mitane ke bajaye jodo | gayab hote sheher |
| do BFS / Dijkstra, dono siron se | bottleneck street |
| har element ka hissa gino | saari windows |
| difference array ka difference array | orders ke orders |

Aaram se karo. Roz ek achha training plan hai.`),
  quiz(
    mcq('Roads are deleted one after the other; after each deletion you need the number of components. The trick?', 'Sadkein ek-ek karke delete hoti hain; har baar components ki ginti chahiye. Trick?', [['Read everything first, then add the roads in reverse order with union–find', 'Pehle sab padho, phir union–find se ulte kram mein sadkein jodo'], ['A BFS after each deletion', 'Har delete ke baad BFS'], ['Delete in union–find', 'Union–find mein delete karo']], 0, 'Union–find can only join.', 'Union–find sirf jod sakta hai.'),
    mcq('"For each query (l, r, x): how many numbers ≤ x are in places l … r?" Offline idea?', '"Har query (l, r, x): jagah l … r mein kitne numbers ≤ x?" Offline idea?', [['Sort queries by x, put numbers into a Fenwick tree when they are ≤ x', 'Queries x se sort, numbers ≤ x hote hi Fenwick tree mein daalo'], ['Sort the list', 'List sort karo'], ['Use a heap', 'Heap lo']], 0, 'Each number is put in once.', 'Har number ek baar daala jaata hai.'),
  ),

  h('Queries all together', 'Queries saath mein'),
  prog({ en: '**Small numbers in a range.** Read `n q`, n numbers, then q lines `l r x`. For each query print how many of the places l … r (from 1) hold a number ≤ x. n, q up to 10⁵.', hi: '**Range mein chhote numbers.** `n q`, n numbers, phir q lines `l r x` padho. Har query ke liye print karo ki jagah l … r (1 se) mein kitne numbers ≤ x hain. n, q 10⁵ tak.',
    sol: c`n, q = map(int, input().split())
a = list(map(int, input().split()))
queries = [tuple(map(int, input().split())) for _ in range(q)]
tree = [0] * (n + 1)

def add(i):
    while i <= n:
        tree[i] += 1
        i += i & -i

def upto(i):
    s = 0
    while i:
        s += tree[i]
        i -= i & -i
    return s

order = sorted(range(n), key=a.__getitem__)
answer, k = [0] * q, 0
for j in sorted(range(q), key=lambda j: queries[j][2]):
    l, r, x = queries[j]
    while k < n and a[order[k]] <= x:
        add(order[k] + 1)
        k += 1
    answer[j] = upto(r) - upto(l - 1)
print(*answer, sep="\n")`, inputs: ['6 3\n5 1 4 2 8 3\n1 3 4\n2 6 3\n5 5 7'], gen: '(lambda n, q: f"{n} {q}\\n" + " ".join(str(R.randint(1, 9)) for _ in range(n)) + "".join("\\n" + (lambda z: f"{z[0]} {z[1]} {R.randint(0, 10)}")(sorted([R.randint(1, n), R.randint(1, n)])) for _ in range(q)))(R.randint(1, 9), R.randint(1, 5))' }),
  prog({ en: '**Growing roads.** Read `n m q`; m roads `a b w`; q numbers x. For each x: how many pairs of towns are connected if only roads with w ≤ x are used?', hi: '**Badhti sadkein.** `n m q`; m sadkein `a b w`; q numbers x padho. Har x ke liye: sirf w ≤ x wali sadkein ho to sheheron ke kitne pairs jude hain?',
    sol: c`n, m, q = map(int, input().split())
roads = sorted((tuple(map(int, input().split())) for _ in range(m)), key=lambda e: e[2])
xs = list(map(int, input().split()))
group, size = list(range(n + 1)), [1] * (n + 1)

def find(v):
    while group[v] != v:
        group[v] = group[group[v]]
        v = group[v]
    return v

answer, pairs, k = [0] * q, 0, 0
for j in sorted(range(q), key=xs.__getitem__):
    while k < m and roads[k][2] <= xs[j]:
        a, b = find(roads[k][0]), find(roads[k][1])
        if a != b:
            pairs += size[a] * size[b]             # so many pairs become connected
            if size[a] < size[b]:
                a, b = b, a
            group[b] = a
            size[a] += size[b]
        k += 1
    answer[j] = pairs
print(*answer)`, inputs: ['5 4 3\n1 2 4\n2 3 1\n4 5 2\n3 4 7\n3 9 0'], gen: '(lambda n, m, q: f"{n} {m} {q}\\n" + "".join(f"{R.randint(1, n)} {R.randint(1, n)} {R.randint(1, 9)}\\n" for _ in range(m)) + " ".join(str(R.randint(0, 10)) for _ in range(q)))(R.randint(1, 7), R.randint(0, 9), R.randint(1, 5))' }),
  prog({ en: '**Orders of orders.** An array of n zeros; m operations `l r d` (add d to places l … r); k orders `x y`: carry out the operations x … y once each. Read `n m k`, the operations, the orders; print the final array. All up to 10⁵: two difference arrays.', hi: '**Orders ke orders.** n zeros ki array; m operations `l r d` (jagah l … r mein d jodo); k orders `x y`: operations x … y ek-ek baar chalao. `n m k`, operations, orders padho; antim array print karo. Sab 10⁵ tak: do difference arrays.',
    sol: c`n, m, k = map(int, input().split())
operations = [tuple(map(int, input().split())) for _ in range(m)]
times = [0] * (m + 2)
for _ in range(k):
    x, y = map(int, input().split())
    times[x] += 1
    times[y + 1] -= 1
change, now = [0] * (n + 2), 0
for i, (l, r, d) in enumerate(operations, 1):
    now += times[i]                                # so often operation i is carried out
    change[l] += now * d
    change[r + 1] -= now * d
out, now = [], 0
for x in change[1:n + 1]:
    now += x
    out.append(now)
print(*out)`, inputs: ['5 3 2\n1 3 2\n2 5 1\n4 4 10\n1 2\n2 3', '1 1 1\n1 1 1\n1 1'], gen: '(lambda n, m, k: (lambda pr: f"{n} {m} {k}\\n" + "\\n".join(pr(n) + f" {R.randint(1, 9)}" for _ in range(m)) + "\\n" + "\\n".join(pr(m) for _ in range(k)))(lambda t: (lambda z: f"{z[0]} {z[1]}")(sorted([R.randint(1, t), R.randint(1, t)]))))(R.randint(1, 7), R.randint(1, 5), R.randint(1, 5))' }),
  prog({ en: '**Towns that vanish.** Read `n m`, m roads, then an order of all n towns: in this order they vanish with their roads. Before each vanishing print the number of connected groups among the towns that still exist.', hi: '**Gayab hote sheher.** `n m`, m sadkein, phir saare n sheheron ka kram padho: is kram mein wo apni sadkon ke saath gayab hote hain. Har baar gayab hone se pehle maujood sheheron ke connected groups ki ginti print karo.',
    sol: c`n, m = map(int, input().split())
near = [[] for _ in range(n + 1)]
for _ in range(m):
    a, b = map(int, input().split())
    near[a].append(b)
    near[b].append(a)
order = list(map(int, input().split()))
group, here = list(range(n + 1)), [False] * (n + 1)

def find(v):
    while group[v] != v:
        group[v] = group[group[v]]
        v = group[v]
    return v

groups, answer = 0, []
for v in reversed(order):                          # backwards the towns appear
    here[v], groups = True, groups + 1
    for w in near[v]:
        if here[w] and find(v) != find(w):
            group[find(v)] = find(w)
            groups -= 1
    answer.append(groups)
print(*reversed(answer))`, inputs: ['5 4\n1 2\n2 3\n3 4\n4 5\n3 1 5 2 4', '1 0\n1'], gen: '(lambda n, m: f"{n} {m}\\n" + "".join(f"{R.randint(1, n)} {R.randint(1, n)}\\n" for _ in range(m)) + " ".join(map(str, R.sample(range(1, n + 1), n))))(R.randint(1, 8), R.randint(0, 10))' }),

  h('Counting cleverly', 'Hoshiyaari se ginna'),
  prog({ en: '**Falling triples.** Read n and n different numbers. Count the triples of places i < j < k with a[i] > a[j] > a[k]. n up to 10⁵.', hi: '**Girte triples.** n aur n alag numbers padho. i < j < k, a[i] > a[j] > a[k] wale triples gino. n 10⁵ tak.',
    sol: c`n = int(input())
a = list(map(int, input().split()))
rank = {x: i for i, x in enumerate(sorted(a), 1)}
tree = [0] * (n + 1)
total = 0
for j, x in enumerate(a):
    i, smaller = rank[x], 0                        # smaller numbers before place j
    while i:
        smaller += tree[i]
        i -= i & -i
    larger_before = j - smaller
    smaller_after = rank[x] - 1 - smaller
    total += larger_before * smaller_after         # x in the middle
    i = rank[x]
    while i <= n:
        tree[i] += 1
        i += i & -i
print(total)`, inputs: ['5\n9 4 6 2 1', '3\n1 2 3'], gen: '(lambda n: f"{n}\\n" + " ".join(map(str, R.sample(range(1, 50), n))))(R.randint(3, 9))' }),
  prog({ en: '**All windows, largest minus smallest.** Read n and n numbers. Print the sum of (max − min) over **all** subarrays. n up to 10⁵: contribution of each element, with a stack.', hi: '**Saari windows, sabse bada minus chhota.** n aur n numbers padho. **Saare** subarrays par (max − min) ka jod print karo. n 10⁵ tak: stack se har element ka hissa.',
    sol: c`def sum_of_maximums(a):
    total, stack = 0, []                           # stack: places with falling values
    for i in range(len(a) + 1):
        while stack and (i == len(a) or a[stack[-1]] <= a[i]):
            j = stack.pop()
            left = stack[-1] if stack else -1
            total += a[j] * (j - left) * (i - j)   # subarrays in which a[j] is the maximum
        stack.append(i)
    return total

input()
a = list(map(int, input().split()))
print(sum_of_maximums(a) + sum_of_maximums([-x for x in a]))`, inputs: ['4\n2 5 1 3', '1\n8'], gen: '(lambda n: f"{n}\\n" + " ".join(str(R.randint(-5, 9)) for _ in range(n)))(R.randint(1, 9))' }),
  prog({ en: '**Pairs of frequencies.** f(1, i): how often a[i] occurs in places 1 … i; f(j, n): how often a[j] occurs in places j … n. Read n and a; count the pairs i < j with f(1, i) > f(j, n).', hi: '**Frequency ke pairs.** f(1, i): a[i] jagah 1 … i mein kitni baar; f(j, n): a[j] jagah j … n mein kitni baar. n aur a padho; i < j, f(1, i) > f(j, n) wale pairs gino.',
    sol: c`n = int(input())
a = input().split()
seen, front = {}, []
for x in a:
    seen[x] = seen.get(x, 0) + 1
    front.append(seen[x])
seen, back = {}, [0] * n
for j in range(n - 1, -1, -1):
    seen[a[j]] = seen.get(a[j], 0) + 1
    back[j] = seen[a[j]]
tree = [0] * (n + 1)                               # counts of the front values so far
total = 0
for j in range(n):
    i, not_larger = back[j], 0
    while i:
        not_larger += tree[i]
        i -= i & -i
    total += j - not_larger
    i = front[j]
    while i <= n:
        tree[i] += 1
        i += i & -i
print(total)`, inputs: ['8\n3 1 3 3 1 3 1 1', '2\n5 5'], gen: '(lambda n: f"{n}\\n" + " ".join(str(R.randint(1, 3)) for _ in range(n)))(R.randint(1, 10))' }),
  prog({ en: '**Subarrays with a given remainder.** Read `n k` and n numbers. Count the subarrays whose sum minus length is divisible by k, i.e. sum % k = length % k.', hi: '**Diye hue remainder ke subarrays.** `n k` aur n numbers padho. Wo subarrays gino jinka jod minus length k se divide ho, yaani jod % k = length % k.',
    sol: c`n, k = map(int, input().split())
count, prefix, total = {0: 1}, 0, 0
for x in map(int, input().split()):
    prefix = (prefix + x - 1) % k                  # subtract 1 from every number: then the sum must be 0 mod k
    total += count.get(prefix, 0)
    count[prefix] = count.get(prefix, 0) + 1
print(total)`, inputs: ['5 4\n1 4 2 3 5', '1 7\n1'], gen: '(lambda n: f"{n} {R.randint(1, 6)}\\n" + " ".join(str(R.randint(1, 9)) for _ in range(n)))(R.randint(1, 10))' }),

  h('Graphs', 'Graphs'),
  prog({ en: '**The bottleneck street.** Undirected roads with lengths. Read `n m`, the roads `a b w`. Print the numbers of all roads (from 1) that lie on **every** shortest way from 1 to n, in order, or `none`. (Count shortest ways from both ends modulo a large prime, or look for bridges.)', hi: '**Bottleneck street.** Lengths wali undirected sadkein. `n m`, sadkein `a b w` padho. Un saari sadkon ke numbers (1 se) kram mein print karo jo 1 se n ke **har** shortest raaste par hain, ya `none`. (Dono siron se shortest raaste bade prime modulo gino, ya bridges dhoondho.)',
    sol: c`from heapq import heappop, heappush
n, m = map(int, input().split())
roads, near = [], [[] for _ in range(n + 1)]
for _ in range(m):
    a, b, w = map(int, input().split())
    roads.append((a, b, w))
    near[a].append((b, w))
    near[b].append((a, w))
MOD = 2 ** 61 - 1

def ways_from(s):
    dist, ways = [float("inf")] * (n + 1), [0] * (n + 1)
    dist[s], ways[s], heap = 0, 1, [(0, s)]
    done = [False] * (n + 1)
    while heap:
        d, v = heappop(heap)
        if done[v]:
            continue
        done[v] = True
        for u, w in near[v]:
            if d + w < dist[u]:
                dist[u], ways[u] = d + w, ways[v]
                heappush(heap, (d + w, u))
            elif d + w == dist[u]:
                ways[u] = (ways[u] + ways[v]) % MOD
    return dist, ways

d1, w1 = ways_from(1)
d2, w2 = ways_from(n)
out = []
for i, (a, b, w) in enumerate(roads, 1):
    for x, y in ((a, b), (b, a)):
        if d1[x] + w + d2[y] == d1[n] < float("inf") and w1[x] * w2[y] % MOD == w1[n]:
            out.append(i)
print(*out if out else ["none"])`, inputs: ['5 6\n1 2 2\n2 3 1\n2 4 1\n3 5 3\n4 5 3\n1 5 9', '3 1\n1 2 4'], gen: '(lambda n, m: f"{n} {m}\\n" + "\\n".join((lambda q: f"{q[0]} {q[1]} {R.randint(1, 3)}")(R.sample(range(1, n + 1), 2)) for _ in range(m)))(R.randint(2, 6), R.randint(1, 9))' }),
  prog({ en: '**Even-odd walk.** Undirected graph. Read `n m`, the edges, then s, t. Print the length of the shortest walk with an **even** number of steps and of the shortest with an **odd** number (−1 if there is none), as `even odd`. State: (vertex, parity).', hi: '**Even-odd walk.** Undirected graph. `n m`, edges, phir s, t padho. **Even** steps wali sabse chhoti walk aur **odd** wali ki length (na ho to −1) `even odd` print karo. State: (vertex, parity).',
    sol: c`n, m = map(int, input().split())
near = [[] for _ in range(n + 1)]
for _ in range(m):
    a, b = map(int, input().split())
    near[a].append(b)
    near[b].append(a)
s, t = map(int, input().split())
dist, queue = {(s, 0): 0}, [(s, 0)]
for v, q in queue:
    for w in near[v]:
        if (w, 1 - q) not in dist:
            dist[w, 1 - q] = dist[v, q] + 1
            queue.append((w, 1 - q))
print(dist.get((t, 0), -1), dist.get((t, 1), -1))`, inputs: ['5 5\n1 2\n2 3\n3 1\n3 4\n4 5\n1 5', '2 1\n1 2\n1 1'], gen: '(lambda n, m: f"{n} {m}\\n" + "".join((lambda q: f"{q[0]} {q[1]}\\n")(R.sample(range(1, n + 1), 2)) for _ in range(m)) + f"{R.randint(1, n)} {R.randint(1, n)}")(R.randint(2, 7), R.randint(0, 9))' }),
  prog({ en: '**A tree with given degrees.** Read n and n degrees d ≥ 1. If a tree with these degrees exists, print its n − 1 edges `a b` as follows: always connect the leaf with the smallest number to the smallest-numbered vertex that still needs at least 2; at the end connect the last two. Otherwise print `no`.', hi: '**Diye degrees ka tree.** n aur n degrees d ≥ 1 padho. Aisa tree ho to uske n − 1 edges `a b` aise print karo: hamesha sabse chhote number wale leaf ko us sabse chhote number wale vertex se jodo jise abhi kam se kam 2 chahiye; ant mein aakhri do ko. Warna `no`.',
    sol: c`from heapq import heapify, heappop, heappush
n = int(input())
d = [0] + list(map(int, input().split()))
if sum(d) != 2 * (n - 1) or n == 1:
    print("no")
else:
    leaves = [v for v in range(1, n + 1) if d[v] == 1]
    heapify(leaves)
    v = 1
    for _ in range(n - 2):
        while d[v] < 2:
            v += 1
        leaf = heappop(leaves)
        print(leaf, v)
        d[leaf] -= 1
        d[v] -= 1
        if d[v] == 1:
            heappush(leaves, v)
    print(heappop(leaves), heappop(leaves))`, inputs: ['5\n1 3 1 2 1', '3\n2 2 2'], gen: '(lambda n: (lambda e: f"{n}\\n" + " ".join(str(1 + e.count(v)) for v in range(n)) if R.random() < .8 else f"{n}\\n" + " ".join(str(R.randint(1, 3)) for _ in range(n)))([R.randrange(n) for _ in range(n - 2)]))(R.randint(2, 8))' }),

  h('Strings, greedy, DP', 'Strings, greedy, DP'),
  prog({ en: '**The longest good beginning.** Read s. Find the longest string that is a beginning **and** an end of s and also occurs somewhere in the **middle** (neither at the first nor at the last place). Print it or `none`.', hi: '**Sabse lambi achhi shuruaat.** s padho. Wo sabse lambi string dhoondho jo s ki shuruaat **aur** ant ho aur **beech** mein bhi kahin aaye (na pehli na aakhri jagah). Wo ya `none` print karo.',
    sol: c`s = input().strip()
n = len(s)
border = [0] * n
for i in range(1, n):
    k = border[i - 1]
    while k and s[i] != s[k]:
        k = border[k - 1]
    border[i] = k + (s[i] == s[k])
k = border[-1]
inside = max(border[1:-1], default=0)              # longest beginning that ends somewhere in the middle
while k > inside:                                  # a shorter border occurs inside the longer one
    k = border[k - 1]
print(s[:k] if k else "none")`, inputs: ['abacabaxaba', 'abcdab', 'aaaa'], gen: 'rand_str(R, R.randint(1, 10), "ab") if R.random() < .5 else (lambda a, b: a + b + a + b + a)(rand_str(R, R.randint(1, 3), "ab"), rand_str(R, R.randint(0, 2), "abc"))' }),
  prog({ en: '**Two sessions.** n homework tasks; task i brings a[i] points if done before midnight and b[i] after. Exactly k must be done before. Read `n k`, a, b; print the most points.', hi: '**Do sessions.** n homework tasks; task i aadhi raat se pehle a[i] points, baad mein b[i]. Theek k pehle karne hain. `n k`, a, b padho; sabse zyada points print karo.',
    sol: c`n, k = map(int, input().split())
a = list(map(int, input().split()))
b = list(map(int, input().split()))
gain = sorted((x - y for x, y in zip(a, b)), reverse=True)
print(sum(b) + sum(gain[:k]))`, inputs: ['4 2\n7 3 9 4\n5 6 2 4'], gen: '(lambda n: f"{n} {R.randint(0, n)}\\n" + " ".join(str(R.randint(1, 15)) for _ in range(n)) + "\\n" + " ".join(str(R.randint(1, 15)) for _ in range(n)))(R.randint(1, 8))' }),
  prog({ en: '**Painting the fence.** A fence with n boards of height a[i], width 1. A brush paints one full row (as long as the boards are high enough and side by side) or one full board from top to bottom. Read n and a; print the fewest strokes. Divide and conquer at the minimum.', hi: '**Fence paint.** n takhton ki fence, heights a[i], width 1. Ek stroke ek poori row (jab tak takhte saath aur kaafi unche) ya ek poora takhta upar se neeche rangta hai. n aur a padho; kam se kam strokes print karo. Minimum par divide and conquer.',
    sol: c`import sys
sys.setrecursionlimit(10000)
input()
a = list(map(int, input().split()))

def strokes(i, j, ground):
    """Boards i … j - 1, everything below "ground" is painted already."""
    if i >= j:
        return 0
    low = min(a[i:j])
    k = a.index(low, i, j)
    rows = low - ground + strokes(i, k, low) + strokes(k + 1, j, low)
    return min(j - i, rows)

print(strokes(0, len(a), 0))`, inputs: ['5\n2 3 1 4 2', '3\n9 9 9', '4\n1 1 1 1'], gen: '(lambda n: f"{n}\\n" + " ".join(str(R.randint(1, 5)) for _ in range(n)))(R.randint(1, 7))' }),
  prog({ en: '**Rising by operations.** You may raise a number by 1 at a cost of 1 or lower it by 1 at a cost of 1. Read n and n numbers; print the smallest cost to make the list non-falling. O(n log n) with a max-heap.', hi: '**Badhti list.** Number ko 1 badhana ya ghatana kharcha 1. n aur n numbers padho; list ko kabhi na ghat-ti banane ka sabse kam kharcha print karo. Max-heap se O(n log n).',
    sol: c`from heapq import heappush, heapreplace
input()
heap, cost = [], 0
for x in map(int, input().split()):
    heappush(heap, -x)
    if -heap[0] > x:                               # the largest before is too large: meet at x
        cost += -heap[0] - x
        heapreplace(heap, -x)
print(cost)`, inputs: ['6\n4 2 7 3 3 9', '3\n1 2 3'], gen: '(lambda n: f"{n}\\n" + " ".join(str(R.randint(1, 9)) for _ in range(n)))(R.randint(1, 7))' }),
  prog({ en: '**Walk with a budget.** n shops in a row; a visit to shop i changes your money by b[i] (maybe negative), but it may never fall below 0. You start with k rupees and go from left to right. Read `n k` and b; print the most shops you can visit.', hi: '**Budget ke saath chalna.** Line mein n dukaanein; dukaan i par jaane se paisa b[i] (negative bhi) badalta hai, par kabhi 0 se neeche nahi. k rupaye se shuru, baayen se daayen. `n k` aur b padho; zyada se zyada kitni dukaanein dekh sakte ho, print karo.',
    sol: c`from heapq import heappop, heappush
n, k = map(int, input().split())
heap, money = [], k                                # visited shops, the worst one on top
for x in map(int, input().split()):
    heappush(heap, x)
    money += x
    if money < 0:
        money -= heappop(heap)                     # give the worst one back
print(len(heap))`, inputs: ['6 4\n-3 2 -5 1 -2 -1', '2 0\n-1 -1'], gen: '(lambda n: f"{n} {R.randint(0, 8)}\\n" + " ".join(str(R.randint(-7, 5)) for _ in range(n)))(R.randint(1, 9))' }),
  prog({ en: '**Splitting into k rows.** Read `n k` and n numbers. Can the numbers be split into exactly k **rising** subsequences (strictly, each non-empty)? Print `YES` and the smallest possible number of such subsequences, or `NO` and this number.', hi: '**k badhti lines.** `n k` aur n numbers padho. Kya numbers theek k **badhti** subsequences (strictly, har ek non-empty) mein bant sakte hain? `YES` aur aisi subsequences ki sabse kam mumkin ginti, ya `NO` aur ye ginti print karo.',
    sol: c`from bisect import bisect_left
n, k = map(int, input().split())
# fewest rising subsequences = length of the longest non-rising one (Dilworth)
tails = []                                         # last elements of the piles, in rising order
for x in map(int, input().split()):
    i = bisect_left(tails, x)                      # the largest last element < x
    if i:
        tails[i - 1] = x
    else:
        tails.insert(0, x)
print("YES" if len(tails) <= k <= n else "NO", len(tails))`, inputs: ['7 3\n4 1 6 2 2 5 3', '3 4\n1 2 3'], gen: '(lambda n: f"{n} {R.randint(1, n + 1)}\\n" + " ".join(str(R.randint(1, 6)) for _ in range(n)))(R.randint(1, 8))' }),
);
