// DSA › Exam practice › PDSA OPPE 2 style, papers 6-10 (read input, print output).
// Only the kinds of skills follow the usual exam; every task, story, input format and test is original, written for CodeSeekho.
import { c, p, h, tip, warn, exIn, quiz, mcq, prog, lesson } from '../kit.js';

export default lesson('oppe-8', 'PDSA OPPE 2 style: papers 6–10', 'PDSA OPPE 2 style: papers 6–10',
  p(`Five more papers with 6 tasks each: 100 marks, 120 minutes per paper.

| Paper | Q1 | Q2 | Q3 | Q4 | Q5 | Q6 |
|---|---|---|---|---|---|---|
| 6 | intervals | window, two deques | topological order | top k words | coins | heaviest path |
| 7 | one-pass partition | brackets | spanning forest | Huffman | long subsequence | number of best ways |
| 8 | voting | list in groups | tree by levels | round trip | knapsack | union–find |
| 9 | prefix sums | calculator | sliding window | merging streams | steps | 0-1 BFS |
| 10 | two sorted lists | queue from stacks | broadcast | no equal neighbours | cutting | spanning tree |

**The most useful question in the exam room: "How large is n?"**

| n | You may use |
|---|---|
| up to 20 | all subsets |
| up to 500 | n³ (interval DP, Floyd–Warshall) |
| up to 5,000 | n² (table DP) |
| up to 200,000 | n log n (sorting, heap, binary search) or n |

If a task doesn't mention n, a clean correct O(n²) solution usually earns most of the marks. Write that first, improve later.`,
    `Paanch aur papers, har ek mein 6 tasks: 100 marks, har paper 120 minute.

| Paper | Q1 | Q2 | Q3 | Q4 | Q5 | Q6 |
|---|---|---|---|---|---|---|
| 6 | intervals | window, do deques | topological order | top k words | coins | sabse bhaari raasta |
| 7 | ek chakkar mein partition | brackets | spanning forest | Huffman | lambi subsequence | best raaston ki ginti |
| 8 | voting | list groups mein | tree level se | gol chakkar | knapsack | union–find |
| 9 | prefix sums | calculator | sliding window | streams jodna | steps | 0-1 BFS |
| 10 | do sorted lists | stacks se queue | broadcast | barabar padosi nahi | kaatna | spanning tree |

**Exam hall ka sabse kaam ka sawaal: "n kitna bada hai?"**

| n | Kya use kar sakte ho |
|---|---|
| 20 tak | sab subsets |
| 500 tak | n³ (interval DP, Floyd–Warshall) |
| 5,000 tak | n² (table DP) |
| 200,000 tak | n log n (sorting, heap, binary search) ya n |

Task mein n na likha ho to saaf sahi O(n²) solution aksar zyadatar marks dila deta hai. Pehle wo likho, baad mein sudharo.`),
  exIn('Union–find in ten lines', 'Das lines mein union–find', '5 4\n0 1\n1 2\n0 2\n3 4', c`n, m = map(int, input().split())
parent = list(range(n))

def find(x):
    while parent[x] != x:
        parent[x] = parent[parent[x]]    # shorten the way a little
        x = parent[x]
    return x

groups = n
for i in range(m):
    a, b = map(int, input().split())
    ra, rb = find(a), find(b)
    if ra == rb:
        print("line", i + 1, "joins nothing new")
    else:
        parent[ra] = rb
        groups -= 1
print("groups:", groups)`,
    `- \`find\` walks up to the leader of the group. Two places are connected exactly if they have the same leader.
- Every successful join reduces the number of groups by one.
- Six of the tasks in these papers become easy with these ten lines. Practise writing them from memory.`,
    `- \`find\` group ke leader tak upar jaata hai. Do jagahein judi hain tabhi jab leader ek ho.
- Har safal jod groups ki ginti ek kam karta hai.
- In papers ke chhe tasks in das lines se aasaan ho jaate hain. Yaad se likhne ki practice karo.`),
  quiz(
    mcq('"Print the lexicographically smallest topological order." Which container holds the free vertices?', '"Lexicographically sabse chhota topological order print karo." Free vertices kisme rakhoge?', [['a min-heap', 'min-heap'], ['a stack', 'stack'], ['a queue', 'queue']], 0, 'You always need the smallest free vertex.', 'Hamesha sabse chhota free vertex chahiye.'),
    mcq('Edges have weight 0 or 1. What is the fastest simple method for shortest ways?', 'Edges ka weight 0 ya 1 hai. Sabse chhote raaston ka sabse tez saada tareeka?', [['BFS with a deque: 0 to the front, 1 to the back', 'deque wala BFS: 0 aage, 1 peeche'], ['Floyd–Warshall', 'Floyd–Warshall'], ['DFS', 'DFS']], 0, 'The deque then stays sorted by distance.', 'Tab deque doori se sorted rehta hai.'),
  ),

  h('Paper 6', 'Paper 6'),
  prog({ en: '**6.1** A hall is open from minute 0 to minute T. First line `n T`, then n bookings `start end` (0 ≤ start < end ≤ T), in any order, maybe overlapping. Print all free times as `start end`, one per line in order, or `full`.', hi: '**6.1** Hall minute 0 se T tak khula hai. Pehli line `n T`, phir n bookings `start end` (0 ≤ start < end ≤ T), kisi bhi kram mein, overlap ho sakti hain. Sab khaali times `start end`, har line mein ek, kram se print karo, ya `full`.', inputs: ['3 100\n50 60\n0 20\n15 30', '1 5\n0 5'], gen: '(lambda n, T: f"{n} {T}" + "".join((lambda s: f"\\n{s} {R.randint(s + 1, T)}")(R.randint(0, T - 1)) for _ in range(n)))(R.randint(0, 6), R.randint(3, 25))', sol: c`n, T = map(int, input().split())
bookings = sorted(tuple(map(int, input().split())) for _ in range(n))
free, end = [], 0                         # everything before "end" is already covered
for s, e in bookings:
    if s > end:
        free.append((end, s))
    end = max(end, e)
if end < T:
    free.append((end, T))
for s, e in free:
    print(s, e)
if not free:
    print("full")` }),
  prog({ en: '**6.2** Line 1: temperatures, line 2: k. For every window of k neighbouring values print the difference between the largest and the smallest value, on one line. O(n). (1 ≤ k ≤ n)', hi: '**6.2** Line 1: temperatures, line 2: k. k saath wali values ki har window ke liye sabse badi aur sabse chhoti value ka fark ek line mein print karo. O(n). (1 ≤ k ≤ n)', inputs: ['4 9 7 1 3\n3', '5\n1'], gen: '(lambda n: " ".join(str(R.randint(-9, 9)) for _ in range(n)) + f"\\n{R.randint(1, n)}")(R.randint(1, 12))', sol: c`from collections import deque

a = list(map(int, input().split()))
k = int(input())
big, small = deque(), deque()             # indexes; values falling / rising
out = []
for i, x in enumerate(a):
    while big and a[big[-1]] <= x:
        big.pop()
    while small and a[small[-1]] >= x:
        small.pop()
    big.append(i)
    small.append(i)
    if big[0] == i - k:
        big.popleft()
    if small[0] == i - k:
        small.popleft()
    if i >= k - 1:
        out.append(a[big[0]] - a[small[0]])
print(*out)` }),
  prog({ en: '**6.3** `n m`, then m rules `u v`: task u before task v (tasks 0 … n − 1). Always do the **largest** task number that is possible at the moment. Print the order, or `cycle` if not all tasks can be done.', hi: '**6.3** `n m`, phir m rules `u v`: task u, task v se pehle (tasks 0 … n − 1). Hamesha us waqt mumkin **sabse bada** task number karo. Kram print karo, ya sab tasks na ho sakein to `cycle`.', inputs: ['4 3\n0 1\n0 2\n1 3', '2 2\n0 1\n1 0'], gen: '(lambda n: (lambda E: f"{n} {len(E)}" + "".join(f"\\n{a} {b}" for a, b in E))((lambda o: [(o[a], o[b]) if R.random() < 0.95 else (o[b], o[a]) for a, b in R.sample([(a, b) for a in range(n) for b in range(a + 1, n)], R.randint(0, min(8, n * (n - 1) // 2)))])(R.sample(range(n), n))))(R.randint(1, 7))', sol: c`import heapq, sys

data = list(map(int, sys.stdin.read().split()))
n, m = data[0], data[1]
after = [[] for _ in range(n)]
waiting = [0] * n
for i in range(m):
    u, v = data[2 + 2 * i], data[3 + 2 * i]
    after[u].append(v)
    waiting[v] += 1
heap = [-v for v in range(n) if waiting[v] == 0]
heapq.heapify(heap)
order = []
while heap:
    u = -heapq.heappop(heap)
    order.append(u)
    for v in after[u]:
        waiting[v] -= 1
        if waiting[v] == 0:
            heapq.heappush(heap, -v)
print(*order if len(order) == n else ["cycle"])` }),
  prog({ en: '**6.4** Line 1: a text, line 2: words to ignore (maybe an empty line), line 3: k. Capitals don\'t matter. Print the k most frequent other words in small letters with their count, `word count` per line; equal counts alphabetically. If there are fewer, print all.', hi: '**6.4** Line 1: text, line 2: chhodne wale words (line khaali ho sakti hai), line 3: k. Capital ka fark nahi. Baaki words mein se k sabse zyada aane wale chhote letters mein ginti ke saath print karo, har line `word count`; barabar ho to alphabetical. Kam hon to sab.', inputs: ['The heap and the tree and the Heap sort\nthe and\n2', 'a b a\n\n5'], gen: '" ".join(R.choice(["the", "Heap", "heap", "tree", "Tree", "sort", "and"]) for _ in range(R.randint(1, 12))) + "\\n" + " ".join(R.sample(["the", "and", "sort"], R.randint(0, 2))) + f"\\n{R.randint(1, 4)}"', sol: c`from collections import Counter

words = input().lower().split()
ignore = set(input().lower().split())
k = int(input())
count = Counter(w for w in words if w not in ignore)
for w in sorted(count, key=lambda w: (-count[w], w))[:k]:
    print(w, count[w])` }),
  prog({ en: '**6.5** Line 1: different coin values, line 2: an amount ≥ 0. Every coin may be used as often as you like. Print the smallest number of coins and in how many **different ways** this smallest number can be reached (the order doesn\'t matter), or `-1`.', hi: '**6.5** Line 1: alag coin values, line 2: rakam ≥ 0. Har coin jitni baar chaho. Sabse kam coins ki ginti aur ye sabse kam ginti kitne **alag tareekon** se mil sakti hai (kram mayne nahi) print karo, ya `-1`.', inputs: ['1 3 4 5\n8', '5 7\n3', '2 5\n0'], gen: '" ".join(map(str, R.sample(range(1, 9), R.randint(1, 4)))) + f"\\n{R.randint(0, 25)}"', sol: c`coins = list(map(int, input().split()))
amount = int(input())
INF = float("inf")
least = [0] + [INF] * amount
ways = [1] + [0] * amount
for coin in coins:                        # coin by coin, so that the order doesn't count
    for s in range(coin, amount + 1):
        with_coin = least[s - coin] + 1
        if with_coin < least[s]:
            least[s], ways[s] = with_coin, ways[s - coin]
        elif with_coin == least[s] and with_coin < INF:
            ways[s] += ways[s - coin]
print(-1 if least[amount] == INF else f"{least[amount]} {ways[amount]}")`, hint: ['Outer loop over the coins. Keep two tables: the smallest number, and the ways to reach exactly that number.', 'Bahar coins ka loop. Do tables rakho: sabse kam ginti, aur theek us ginti tak ke tareeke.'] }),
  prog({ en: '**6.6** `n m`, then n gold values (one line, ≥ 1), then m one-way tunnels `u v` with **u < v** (rooms 0 … n − 1). Start and end wherever you like and collect the gold of every room on the way. Print the largest total and, on the next line, the rooms of the best way; if several ways are best, the one whose list of rooms is smallest when compared from the left.', hi: '**6.6** `n m`, phir n gold values (ek line, ≥ 1), phir m one-way surangein `u v`, **u < v** (kamre 0 … n − 1). Kahin se bhi shuru, kahin bhi khatam; raaste ke har kamre ka gold lo. Sabse bada total aur agli line mein best raaste ke kamre print karo; kai best hon to wo jiski kamron ki list left se milane par sabse chhoti ho.', inputs: ['5 4\n3 9 4 1 6\n0 1\n0 2\n2 4\n1 3', '2 0\n5 5'], gen: '(lambda n: (lambda E: f"{n} {len(E)}\\n" + " ".join(str(R.randint(1, 5)) for _ in range(n)) + "".join(f"\\n{a} {b}" for a, b in E))(R.sample([(a, b) for a in range(n) for b in range(a + 1, n)], R.randint(0, min(9, n * (n - 1) // 2)))))(R.randint(1, 7))', sol: c`import sys

data = list(map(int, sys.stdin.read().split()))
n, m = data[0], data[1]
gold = data[2:2 + n]
nexts = [[] for _ in range(n)]
for i in range(m):
    u, v = data[2 + n + 2 * i], data[3 + n + 2 * i]
    nexts[u].append(v)
best = [0] * n                            # best total of a way that starts in this room
follow = [-1] * n
for u in range(n - 1, -1, -1):
    for v in sorted(nexts[u]):
        if best[v] > (best[follow[u]] if follow[u] != -1 else 0):
            follow[u] = v                 # only strictly better, so the smallest room wins ties
    best[u] = gold[u] + (best[follow[u]] if follow[u] != -1 else 0)
top = max(best)
u = best.index(top)
way = []
while u != -1:
    way.append(u)
    u = follow[u]
print(top)
print(*way)`, hint: ['Calculate from the last room backwards: the best way that starts here. Then the smallest list can be read off from the front.', 'Aakhri kamre se peeche ki taraf nikaalo: yahan se shuru best raasta. Tab sabse chhoti list aage se padh sakte ho.'] }),

  h('Paper 7', 'Paper 7'),
  prog({ en: '**7.1** A line with the letters `H` (high), `M` (medium), `L` (low) without spaces. Bring all H to the front, then M, then L, in **one pass** with swaps and three pointers (no `sort`, no counting). Print the result and, on the next line, the index of the first M and of the first L (−1 if there is none).', hi: '**7.1** `H` (high), `M` (medium), `L` (low) letters ki line, bina space. Sab H aage, phir M, phir L lao, **ek chakkar** mein swaps aur teen pointers se (`sort`, ginti nahi). Result aur agli line mein pehle M aur pehle L ka index print karo (na ho to −1).', inputs: ['LMHHLM', 'HH'], gen: 'rand_str(R, R.randint(1, 12), "HML")', forbid: ['sort', 'sorted', 'count', 'Counter'], sol: c`a = list(input().strip())
high, i, low = 0, 0, len(a) - 1           # H before high, L after low, a[i] is unknown
while i <= low:
    if a[i] == "H":
        a[high], a[i] = a[i], a[high]
        high += 1
        i += 1
    elif a[i] == "L":
        a[low], a[i] = a[i], a[low]
        low -= 1                          # a[i] is new: look at it again
    else:
        i += 1
print("".join(a))
print(high if high <= low else -1, low + 1 if low + 1 < len(a) else -1)` }),
  prog({ en: '**7.2** A line of `(`, `)` and small letters. A closing bracket is matched with the nearest open one before it that is still unmatched. Print the number of brackets that stay unmatched and the text without them (an empty line if nothing is left).', hi: '**7.2** `(`, `)` aur chhote letters ki line. Band bracket apne se pehle ke sabse paas ke khule bracket se judta hai jo abhi akela hai. Kitne brackets akele rehte hain aur unke bina text print karo (kuch na bache to khaali line).', inputs: ['a)b(c(d)e', '))(('], gen: 'rand_str(R, R.randint(1, 12), "()()ab")', sol: c`s = input()
open_places, bad = [], set()
for i, ch in enumerate(s):
    if ch == "(":
        open_places.append(i)
    elif ch == ")":
        if open_places:
            open_places.pop()
        else:
            bad.add(i)
bad.update(open_places)
print(len(bad))
print("".join(ch for i, ch in enumerate(s) if i not in bad))` }),
  prog({ en: '**7.3** `n k`, then n villages `x y`. Build cables between villages (cost |x1 − x2| + |y1 − y2|) so that they form at most **k** connected groups; each group gets its own power station. Print the smallest total cable cost. (1 ≤ k ≤ n ≤ 300)', hi: '**7.3** `n k`, phir n gaon `x y`. Gaon ke beech cables (kharcha |x1 − x2| + |y1 − y2|) aise lagao ki zyada se zyada **k** jude groups banein; har group ka apna power station. Cable ka sabse kam kul kharcha print karo. (1 ≤ k ≤ n ≤ 300)', inputs: ['4 2\n0 0\n0 3\n10 10\n12 10', '1 1\n5 5'], gen: '(lambda n: f"{n} {R.randint(1, n)}" + "".join(f"\\n{R.randint(0, 9)} {R.randint(0, 9)}" for _ in range(n)))(R.randint(1, 7))', sol: c`n, k = map(int, input().split())
p = [tuple(map(int, input().split())) for _ in range(n)]
INF = float("inf")
dist = [INF] * n
dist[0] = 0
done = [False] * n
edges = []
for _ in range(n):                        # Prim without a heap: n is small
    u = min((v for v in range(n) if not done[v]), key=lambda v: dist[v])
    done[u] = True
    edges.append(dist[u])
    for v in range(n):
        d = abs(p[u][0] - p[v][0]) + abs(p[u][1] - p[v][1])
        if not done[v] and d < dist[v]:
            dist[v] = d
edges = sorted(edges[1:])                 # the first one is the start (0)
print(sum(edges[:n - k]))`, hint: ['Build the whole spanning tree, then leave out its k − 1 most expensive edges.', 'Poora spanning tree banao, phir uske k − 1 sabse mehnge edges chhod do.'] }),
  prog({ en: '**7.4** A text (one line, spaces count as signs). Print the number of bits with the best prefix code (Huffman; a text with only one kind of sign needs 1 bit per sign) and with a code in which **all signs have the same length** (at least 1 bit).', hi: '**7.4** Text (ek line, spaces bhi nishaan hain). Best prefix code (Huffman; ek hi tarah ke nishaan wale text ko har nishaan 1 bit) aur us code ke bits print karo jisme **sab nishaanon ki length barabar** ho (kam se kam 1 bit).', inputs: ['aaaabbc', 'zzz'], gen: 'rand_str(R, R.randint(1, 15), "aaabbcde")', sol: c`import heapq
from collections import Counter

text = input()
count = Counter(text)
if len(count) == 1:
    best = len(text)
else:
    heap = list(count.values())
    heapq.heapify(heap)
    best = 0
    while len(heap) > 1:
        a = heapq.heappop(heap) + heapq.heappop(heap)
        best += a                         # all signs below this node get one bit longer
        heapq.heappush(heap, a)
same = max(1, (len(count) - 1).bit_length())
print(best, len(text) * same)` }),
  prog({ en: '**7.5** A line of numbers. Delete as few numbers as possible so that the rest never falls (each number ≥ the one before). Print how many stay and how many are deleted. O(n log n).', hi: '**7.5** Numbers ki line. Jitne kam ho sake numbers hatao taaki baaki kabhi ghate nahi (har number ≥ pichhla). Kitne bache aur kitne hate, print karo. O(n log n).', inputs: ['3 1 2 2 5 4', '9'], gen: '" ".join(str(R.randint(1, 9)) for _ in range(R.randint(1, 11)))', sol: c`from bisect import bisect_right

a = list(map(int, input().split()))
ends = []                                 # ends[k]: smallest end of a chain with k + 1 numbers
for x in a:
    i = bisect_right(ends, x)             # right, because equal numbers may follow
    if i == len(ends):
        ends.append(x)
    else:
        ends[i] = x
print(len(ends), len(a) - len(ends))` }),
  prog({ en: '**7.6** `n m`, then m two-way roads `u v w` (w ≥ 1; between two places there may be several). Print the shortest distance from 0 to n − 1 and the number of different shortest ways modulo 10⁹ + 7, or `-1 0`.', hi: '**7.6** `n m`, phir m two-way roads `u v w` (w ≥ 1; do jagahon ke beech kai ho sakti hain). 0 se n − 1 ki sabse chhoti doori aur alag sabse chhote raaston ki ginti modulo 10⁹ + 7 print karo, ya `-1 0`.', inputs: ['4 5\n0 1 1\n1 3 3\n0 2 2\n2 3 2\n0 3 4', '2 0', '1 0'], gen: '(lambda n, m: f"{n} {m}" + "".join("\\n{} {} {}".format(*R.sample(range(n), 2), R.randint(1, 3)) for _ in range(m)))(*(lambda n: (n, R.randint(0, 9)))(R.randint(2, 6)))', sol: c`import heapq, sys

data = list(map(int, sys.stdin.read().split()))
n, m = data[0], data[1]
adj = [[] for _ in range(n)]
for i in range(m):
    u, v, w = data[2 + 3 * i:5 + 3 * i]
    adj[u].append((v, w))
    adj[v].append((u, w))
dist = [float("inf")] * n
ways = [0] * n
dist[0], ways[0] = 0, 1
heap = [(0, 0)]
done = [False] * n
while heap:
    d, u = heapq.heappop(heap)
    if done[u]:
        continue
    done[u] = True
    for v, w in adj[u]:
        if d + w < dist[v]:
            dist[v], ways[v] = d + w, ways[u]
            heapq.heappush(heap, (d + w, v))
        elif d + w == dist[v]:
            ways[v] = (ways[v] + ways[u]) % (10 ** 9 + 7)
if dist[n - 1] == float("inf"):
    print(-1, 0)
else:
    print(dist[n - 1], ways[n - 1])` }),

  h('Paper 8', 'Paper 8'),
  prog({ en: '**8.1** Numbers on one line (n up to 200,000). Print all numbers that occur **more than n/3 times** in increasing order, or `none`. At most two can exist. Try to do it with O(1) extra memory.', hi: '**8.1** Ek line mein numbers (n 200,000 tak). Jo numbers **n/3 se zyada baar** aate hain unhe badhte kram mein print karo, ya `none`. Zyada se zyada do ho sakte hain. O(1) extra memory se karne ki koshish karo.', inputs: ['3 2 3 1 2 3 2', '1 2 3'], gen: '" ".join(str(R.randint(1, 4)) for _ in range(R.randint(1, 12)))', sol: c`a = list(map(int, input().split()))
x = y = None
cx = cy = 0
for v in a:                               # voting with two candidates
    if v == x:
        cx += 1
    elif v == y:
        cy += 1
    elif cx == 0:
        x, cx = v, 1
    elif cy == 0:
        y, cy = v, 1
    else:
        cx -= 1
        cy -= 1
winners = sorted(v for v in {x, y} if v is not None and a.count(v) * 3 > len(a))
print(*winners if winners else ["none"])` }),
  prog({ en: '**8.2** Line 1: the values of a linked list, line 2: k ≥ 1. Cut the list into groups of k nodes (the last may be shorter). Reverse the 1st, 3rd, 5th … group, leave the others, and print the new list. Do it by changing `next` links.', hi: '**8.2** Line 1: linked list ki values, line 2: k ≥ 1. List ko k nodes ke groups mein baanto (aakhri chhota ho sakta hai). 1st, 3rd, 5th … group ulta karo, baaki waise hi, aur nayi list print karo. `next` links badal kar karo.', inputs: ['1 2 3 4 5 6 7 8\n3', '4 9\n5'], gen: '" ".join(str(R.randint(1, 20)) for _ in range(R.randint(1, 12))) + f"\\n{R.randint(1, 5)}"', sol: c`class Node:
    def __init__(self, val):
        self.val = val
        self.next = None

values = input().split()
k = int(input())
start = Node(None)                        # helper node before the list
tail = start
for v in values:
    tail.next = Node(v)
    tail = tail.next

before, turn = start, True                # "before" is the last node that is finished
while before.next:
    first = before.next
    node, count = first, 0
    if turn:
        prev = None
        while node and count < k:         # reverse up to k nodes
            node.next, prev, node = prev, node, node.next
            count += 1
        before.next = prev
        first.next = node
        before = first                    # the old first node is now the last of the group
    else:
        while before.next and count < k:
            before = before.next
            count += 1
    turn = not turn

out = []
node = start.next
while node:
    out.append(node.val)
    node = node.next
print(*out)` }),
  prog({ en: '**8.3** Different numbers are inserted one after the other into an empty search tree. Print the levels from top to bottom, one per line: the root line, the next level from **right to left**, the next from left to right, and so on in turn.', hi: '**8.3** Alag numbers ek-ek karke khaali search tree mein daale jaate hain. Levels upar se neeche print karo, har ek apni line par: root, agla level **right se left**, phir left se right, aise hi baari-baari.', inputs: ['8 3 10 1 6 14', '5'], gen: '" ".join(map(str, R.sample(range(40), R.randint(1, 12))))', sol: c`keys = list(map(int, input().split()))
left, right = {}, {}
for k in keys[1:]:
    node = keys[0]
    while True:
        side = left if k < node else right
        if node not in side:
            side[node] = k
            break
        node = side[node]
level, normal = [keys[0]], True
while level:
    print(*(level if normal else level[::-1]))
    normal = not normal
    level = [side[x] for x in level for side in (left, right) if x in side]` }),
  prog({ en: '**8.4** A round trip with n stations. Line 1: the litres you get at each station, line 2: the litres needed from each station to the next (from the last one back to station 0). Start with an empty tank. Print the smallest station number from which the whole round works, or −1.', hi: '**8.4** n stations ka gol chakkar. Line 1: har station par milne wale litre, line 2: har station se agle tak lagne wale litre (aakhri se wapas station 0 tak). Khaali tank se shuru. Sabse chhota station number print karo jahan se poora chakkar ho jaaye, ya −1.', inputs: ['1 5 3 4\n2 3 4 1', '2 3\n3 3'], gen: '(lambda n: " ".join(str(R.randint(0, 6)) for _ in range(n)) + "\\n" + " ".join(str(R.randint(0, 5)) for _ in range(n)))(R.randint(1, 7))', sol: c`get = list(map(int, input().split()))
need = list(map(int, input().split()))
if sum(get) < sum(need):
    print(-1)
else:
    tank = 0                              # as if we could drive with debts from station 0
    before = []                           # tank when we arrive at each station
    for g, d in zip(get, need):
        before.append(tank)
        tank += g - d
    print(before.index(min(before)))      # start where the debts are largest`, hint: ['Look at the running sum of get − need, starting at station 0. The best start is where this sum is lowest, before driving on.', 'Station 0 se get − need ka running sum dekho. Best shuruaat wahan hai jahan ye sum sabse neeche ho, aage chalne se pehle.'] }),
  prog({ en: '**8.5** Line 1: `n W K`, then n lines `weight value` (value ≥ 0). Choose **exactly K** different things with total weight ≤ W. Print the largest total value, or −1. (n ≤ 60, W ≤ 500)', hi: '**8.5** Line 1: `n W K`, phir n lines `weight value` (value ≥ 0). **Theek K** alag cheezein chuno jinka kul weight ≤ W ho. Sabse badi kul value ya −1 print karo. (n ≤ 60, W ≤ 500)', inputs: ['4 10 2\n5 10\n4 40\n6 30\n3 50', '2 3 2\n2 5\n2 5'], gen: '(lambda n: f"{n} {R.randint(1, 15)} {R.randint(0, n)}" + "".join(f"\\n{R.randint(1, 7)} {R.randint(0, 9)}" for _ in range(n)))(R.randint(1, 7))', sol: c`n, W, K = map(int, input().split())
best = [[-1] * (W + 1) for _ in range(K + 1)]     # best[k][w]: k things, weight exactly w
best[0][0] = 0
for _ in range(n):
    weight, value = map(int, input().split())
    for k in range(K, 0, -1):                     # backwards: each thing only once
        for w in range(W, weight - 1, -1):
            if best[k - 1][w - weight] >= 0:
                best[k][w] = max(best[k][w], best[k - 1][w - weight] + value)
print(max(best[K]))` }),
  prog({ en: '**8.6** `n m`, then m cables `u v` that are laid one after the other between n computers (0 … n − 1). A cable is *useless* if its two ends are already connected at that moment. Print the numbers of the useless cables (from 1), or `none`, and on the next line the number of separate networks at the end.', hi: '**8.6** `n m`, phir n computers (0 … n − 1) ke beech ek ke baad ek lagi m cables `u v`. Cable *bekaar* hai agar us waqt uske dono sire pehle se jude hon. Bekaar cables ke numbers (1 se) ya `none` print karo, aur agli line mein ant mein alag networks ki ginti.', inputs: ['5 5\n0 1\n1 2\n2 0\n3 4\n4 3', '3 0'], gen: '(lambda n, m: f"{n} {m}" + "".join("\\n{} {}".format(*R.sample(range(n), 2)) for _ in range(m)))(*(lambda n: (n, R.randint(0, 9)))(R.randint(2, 7)))', sol: c`n, m = map(int, input().split())
parent = list(range(n))

def find(x):
    while parent[x] != x:
        parent[x] = parent[parent[x]]
        x = parent[x]
    return x

useless, groups = [], n
for i in range(1, m + 1):
    u, v = map(int, input().split())
    a, b = find(u), find(v)
    if a == b:
        useless.append(i)
    else:
        parent[a] = b
        groups -= 1
print(*useless if useless else ["none"])
print(groups)` }),

  h('Paper 9', 'Paper 9'),
  prog({ en: '**9.1** Line 1: whole numbers (maybe negative), line 2: k ≥ 1. Print how many pieces of neighbouring numbers have a sum that is **divisible by k**, and the length of the longest such piece (0 if none). O(n).', hi: '**9.1** Line 1: poore numbers (negative bhi), line 2: k ≥ 1. Saath wale numbers ke kitne tukdon ka jod **k se divide** hota hai, aur aise sabse lambe tukde ki length (na ho to 0) print karo. O(n).', inputs: ['4 5 0 -2 -3 1\n5', '1 1\n3'], gen: '" ".join(str(R.randint(-6, 9)) for _ in range(R.randint(1, 11))) + f"\\n{R.randint(1, 6)}"', sol: c`a = list(map(int, input().split()))
k = int(input())
first = {0: -1}                           # remainder -> first position with it
count = {0: 1}
total = pieces = longest = 0
for i, x in enumerate(a):
    total = (total + x) % k
    pieces += count.get(total, 0)
    count[total] = count.get(total, 0) + 1
    if total in first:
        longest = max(longest, i - first[total])
    else:
        first[total] = i
print(pieces, longest)` }),
  prog({ en: '**9.2** An expression with whole numbers ≥ 0 and the signs `+ - * %`, **without brackets**; spaces may be anywhere between them or missing. `*` and `%` (remainder) come before `+` and `-`; otherwise from left to right. Print its value without `eval`. There is no `% 0`, and the left side of % is never negative.', hi: '**9.2** Poore numbers ≥ 0 aur nishaan `+ - * %` ka expression, **brackets nahi**; beech mein spaces kahin bhi ho ya na ho. `*` aur `%` (remainder) `+` aur `-` se pehle; warna left se right. `eval` ke bina value print karo. `% 0` nahi hota, aur % ke left mein kabhi negative nahi.', inputs: ['3 + 14%4*5-2', '7'], gen: '"".join([str(R.randint(0, 20))] + [R.choice(["", " "]) + R.choice("+-*%") + R.choice(["", " "]) + str(R.randint(1, 9)) for _ in range(R.randint(0, 6))])', forbid: ['eval', 'exec'], sol: c`text = input() + "+"                      # a last sign finishes the last number
total = 0
part = 0                                  # the product that is still growing
sign, number = "+", 0
for ch in text:
    if ch == " ":
        continue
    if ch.isdigit():
        number = number * 10 + int(ch)
        continue
    if sign == "+":
        total += part
        part = number
    elif sign == "-":
        total += part
        part = -number
    elif sign == "*":
        part *= number
    else:
        part = abs(part) % number * (-1 if part < 0 else 1)
    sign, number = ch, 0
print(total + part)`, hint: ['Keep the finished sum and the growing product apart. In 9 - 7 % 4 the minus belongs to the result of 7 % 4.', 'Poora hua jod aur badhta product alag rakho. 9 - 7 % 4 mein minus 7 % 4 ke result ka hai.'] }),
  prog({ en: '**9.3** Song numbers of a radio day. Find the longest stretch of songs in a row in which **no song is played twice**. Print the position of its first song (from 1) and its length; equal lengths: the earliest. O(n).', hi: '**9.3** Radio ke ek din ke song numbers. Lagataar songs ka sabse lamba hissa dhoondho jisme **koi song do baar na ho**. Uske pehle song ki position (1 se) aur length print karo; barabar: sabse pehla. O(n).', inputs: ['5 1 5 3 2 1 7 3', '4 4'], gen: '" ".join(str(R.randint(1, 6)) for _ in range(R.randint(1, 14)))', sol: c`songs = input().split()
last = {}
start = best = best_start = 0
for i, s in enumerate(songs):
    if last.get(s, -1) >= start:
        start = last[s] + 1
    last[s] = i
    if i - start + 1 > best:
        best, best_start = i - start + 1, start
print(best_start + 1, best)` }),
  prog({ en: '**9.4** Line 1: `k t`; then k lines, each a sorted list of numbers (at least one). Print the first `t` numbers of all lists merged in increasing order (all, if there are fewer). Look at no more numbers than necessary: a heap with one number per list.', hi: '**9.4** Line 1: `k t`; phir k lines, har ek numbers ki sorted list (kam se kam ek). Sab lists ko badhte kram mein jodne par pehle `t` numbers print karo (kam hon to sab). Zaroorat se zyada numbers mat dekho: har list ka ek number wala heap.', inputs: ['3 5\n1 4 9\n2 3\n5 6 7', '1 9\n4'], gen: '(lambda k: f"{k} {R.randint(1, 12)}" + "".join("\\n" + " ".join(map(str, sorted(R.randint(0, 20) for _ in range(R.randint(1, 5))))) for _ in range(k)))(R.randint(1, 5))', forbid: ['sort', 'sorted', 'merge'], sol: c`import heapq

k, t = map(int, input().split())
lists = [list(map(int, input().split())) for _ in range(k)]
heap = [(a[0], i, 0) for i, a in enumerate(lists)]
heapq.heapify(heap)
out = []
while heap and len(out) < t:
    x, i, j = heapq.heappop(heap)
    out.append(x)
    if j + 1 < len(lists[i]):
        heapq.heappush(heap, (lists[i][j + 1], i, j + 1))
print(*out)` }),
  prog({ en: '**9.5** A staircase: `price[i]` must be paid when you step on stair i. From the floor (before stair 0) and from every stair you may go 1, 2 or 3 stairs up; a jump of 3 costs 1 rupee extra. The goal is the platform **after** the last stair (free). Print the smallest total price.', hi: '**9.5** Seedhi: stair i par pair rakhne par `price[i]` dena padta hai. Zameen (stair 0 se pehle) aur har stair se 1, 2 ya 3 stairs upar ja sakte ho; 3 ki chhalaang par 1 rupaya extra. Goal aakhri stair ke **baad** ka platform (muft). Sabse kam kul daam print karo.', inputs: ['5 1 4 9 2', '7'], gen: '" ".join(str(R.randint(0, 9)) for _ in range(R.randint(1, 10)))', sol: c`price = list(map(int, input().split())) + [0]      # the platform is free
n = len(price)
INF = float("inf")
best = [0] + [INF] * n                              # best[i]: standing on place i (0 = floor)
for i in range(1, n + 1):
    for jump in (1, 2, 3):
        if i - jump >= 0:
            extra = 1 if jump == 3 else 0
            best[i] = min(best[i], best[i - jump] + price[i - 1] + extra)
print(best[n])` }),
  prog({ en: '**9.6** `r c`, then a maze of `.` (free) and `#` (wall). You go from the top left to the bottom right cell (up, down, left, right). Print the smallest number of walls that must be broken (also the first and last cell, if they are walls).', hi: '**9.6** `r c`, phir `.` (khaali) aur `#` (deewar) ki bhool-bhulaiya. Upar left se neeche right cell tak jaana hai (upar, neeche, left, right). Sabse kam kitni deewarein todni padengi, print karo (pehla aur aakhri cell bhi, agar deewar hon).', inputs: ['3 4\n.#..\n.##.\n...#', '1 1\n#'], gen: '(lambda r, c: f"{r} {c}\\n" + "\\n".join("".join(R.choice("#.") for _ in range(c)) for _ in range(r)))(R.randint(1, 5), R.randint(1, 5))', sol: c`from collections import deque

r, c = map(int, input().split())
grid = [input() for _ in range(r)]
INF = float("inf")
dist = [[INF] * c for _ in range(r)]
dist[0][0] = 1 if grid[0][0] == "#" else 0
queue = deque([(0, 0)])
while queue:
    i, j = queue.popleft()
    for x, y in ((i + 1, j), (i - 1, j), (i, j + 1), (i, j - 1)):
        if 0 <= x < r and 0 <= y < c:
            wall = 1 if grid[x][y] == "#" else 0
            if dist[i][j] + wall < dist[x][y]:
                dist[x][y] = dist[i][j] + wall
                if wall:
                    queue.append((x, y))
                else:
                    queue.appendleft((x, y))      # costs nothing: look at it first
print(dist[r - 1][c - 1])` }),

  h('Paper 10', 'Paper 10'),
  prog({ en: '**10.1** Lines 1 and 2: two lists sorted from small to large (the second may be empty), line 3: k (1 ≤ k ≤ total length). Print the k-th **largest** number of both lists together **without merging them completely**; O(k) with two pointers is fine.', hi: '**10.1** Line 1 aur 2: chhote se bade sorted do lists (doosri khaali ho sakti hai), line 3: k (1 ≤ k ≤ kul length). Dono lists ka milakar k-va **sabse bada** number print karo, **poora merge kiye bina**; two pointers se O(k) theek hai.', inputs: ['1 4 7\n2 7 9\n3', '5\n\n1'], gen: '(lambda a, b: " ".join(map(str, a)) + "\\n" + " ".join(map(str, b)) + f"\\n{R.randint(1, len(a) + len(b))}")(sorted(R.randint(0, 15) for _ in range(R.randint(1, 7))), sorted(R.randint(0, 15) for _ in range(R.randint(0, 6))))', forbid: ['sort', 'sorted'], sol: c`a = list(map(int, input().split()))
b = list(map(int, input().split()))
k = int(input())
i, j = len(a) - 1, len(b) - 1             # start at the large ends
for _ in range(k):
    if j < 0 or (i >= 0 and a[i] >= b[j]):
        x = a[i]
        i -= 1
    else:
        x = b[j]
        j -= 1
print(x)` }),
  prog({ en: '**10.2** A queue is built from two stacks `inbox` and `outbox`: `add x` pushes onto inbox; `take` and `front` first move **everything** from inbox to outbox if outbox is empty. Read q and q commands. Print the answer of each `take` and `front` (`empty` if there is nothing) and at the end the total number of items that were moved from inbox to outbox.', hi: '**10.2** Queue do stacks `inbox` aur `outbox` se bani hai: `add x` inbox par push; `take` aur `front` pehle, agar outbox khaali ho, inbox se **sab kuch** outbox mein le jaate hain. q aur q commands padho. Har `take` aur `front` ka jawab (kuch na ho to `empty`) aur ant mein inbox se outbox gaye items ki kul ginti print karo.', inputs: ['7\nadd 5\nadd 8\nfront\ntake\nadd 1\ntake\ntake'], gen: '(lambda q: f"{q}" + "".join("\\n" + R.choice([f"add {R.randint(1, 99)}", f"add {R.randint(1, 99)}", "take", "front"]) for _ in range(q)))(R.randint(1, 14))', sol: c`q = int(input())
inbox, outbox, moved = [], [], 0
for _ in range(q):
    command = input().split()
    if command[0] == "add":
        inbox.append(command[1])
        continue
    if not outbox:
        moved += len(inbox)
        while inbox:
            outbox.append(inbox.pop())
    if not outbox:
        print("empty")
    elif command[0] == "take":
        print(outbox.pop())
    else:
        print(outbox[-1])
print(moved)` }),
  prog({ en: '**10.3** `n m s`; then n numbers `wait[v]`; then m one-way links `u v t`. Office s knows a piece of news at minute 0. An office that knows it waits `wait[v]` minutes and then sends it over all its links at once (link u → v needs t minutes); s waits too. Print the minute in which the **last** office gets the news, or −1.', hi: '**10.3** `n m s`; phir n numbers `wait[v]`; phir m one-way links `u v t`. Office s ko minute 0 par khabar pata hai. Jis office ko pata ho wo `wait[v]` minute ruk kar apne sab links par ek saath bhejta hai (link u → v ko t minute); s bhi rukta hai. **Aakhri** office ko kis minute khabar milti hai, ya −1 print karo.', inputs: ['4 4 0\n1 2 0 5\n0 1 3\n0 2 7\n1 2 1\n2 3 2', '2 0 1\n1 1'], gen: '(lambda n: (lambda E: f"{n} {len(E)} {R.randrange(n)}\\n" + " ".join(str(R.randint(0, 4)) for _ in range(n)) + "".join(f"\\n{a} {b} {R.randint(1, 9)}" for a, b in E))(R.sample([(a, b) for a in range(n) for b in range(n) if a != b], R.randint(0, min(12, n * (n - 1))))))(R.randint(1, 5))', sol: c`import heapq, sys

data = list(map(int, sys.stdin.read().split()))
n, m, s = data[:3]
wait = data[3:3 + n]
adj = [[] for _ in range(n)]
for i in range(m):
    u, v, t = data[3 + n + 3 * i:6 + n + 3 * i]
    adj[u].append((v, t))
known = {}
heap = [(0, s)]
while heap:
    minute, u = heapq.heappop(heap)
    if u in known:
        continue
    known[u] = minute
    for v, t in adj[u]:
        if v not in known:
            heapq.heappush(heap, (minute + wait[u] + t, v))
print(max(known.values()) if len(known) == n else -1)` }),
  prog({ en: '**10.4** A line of small letters. Print the **alphabetically smallest** arrangement of all these letters in which no two neighbours are equal, or `impossible`.', hi: '**10.4** Chhote letters ki line. In sab letters ka **alphabetical sabse chhota** arrangement print karo jisme koi do padosi barabar na hon, ya `impossible`.', inputs: ['aabbc', 'aaab', 'z'], gen: 'rand_str(R, R.randint(1, 7), "aaabbc")', sol: c`from collections import Counter

s = input().strip()
count = Counter(s)

def possible(rest, before):
    """Can the remaining letters follow the letter 'before'?"""
    return all(v <= (rest + (0 if ch == before else 1)) // 2 for ch, v in count.items())

out = []
if not possible(len(s), ""):
    print("impossible")
else:
    for rest in range(len(s) - 1, -1, -1):        # rest: letters left after this one
        for ch in sorted(count):
            if count[ch] == 0 or (out and out[-1] == ch):
                continue
            count[ch] -= 1
            if possible(rest, ch):
                out.append(ch)
                break
            count[ch] += 1
    print("".join(out))`, hint: ['Choose letter by letter: the smallest one that still leaves a solvable rest. A rest of r letters is solvable if no letter occurs more than (r + 1) // 2 times, and the letter just used not more than r // 2 times.', 'Letter by letter chuno: sabse chhota jiske baad ka baaki hal ho sake. r letters ka baaki hal hota hai agar koi letter (r + 1) // 2 se zyada baar na ho, aur abhi use kiya letter r // 2 se zyada nahi.'] }),
  prog({ en: '**10.5** Line 1: the prices of rods of length 1, 2, …, n; line 2: the price of **one cut**. You have a rod of length n. Print the largest profit (prices of the pieces minus the cuts) and the largest number of pieces with which this profit is possible.', hi: '**10.5** Line 1: length 1, 2, …, n ki rods ke daam; line 2: **ek cut** ka daam. Tumhare paas length n ki rod hai. Sabse bada munafa (tukdon ke daam minus cuts) aur is munafe ke liye tukdon ki sabse badi mumkin ginti print karo.', inputs: ['1 5 8 9\n1', '3 5\n0'], gen: '" ".join(str(R.randint(1, 14)) for _ in range(R.randint(1, 8))) + f"\\n{R.randint(0, 3)}"', sol: c`price = [0] + list(map(int, input().split()))
cut = int(input())
n = len(price) - 1
best = [(0, 0)] * (n + 1)                 # (profit, pieces) for each length
for length in range(1, n + 1):
    options = [(price[length], 1)]        # sell it in one piece
    for first in range(1, length):
        profit, pieces = best[length - first]
        options.append((price[first] - cut + profit, pieces + 1))
    best[length] = max(options)
print(*best[n])` }),
  prog({ en: '**10.6** `n m`, then m two-way roads `u v w`. The council wants to repair roads so that all places 0 … n − 1 are connected as cheaply as possible (repairing costs w). Print the total cost, the price of the most expensive repaired road and the number of roads that are **not** repaired, or `not connected`. For n = 1: cost 0, most expensive 0.', hi: '**10.6** `n m`, phir m two-way roads `u v w`. Council roads ki marammat aise karna chahti hai ki sab jagahein 0 … n − 1 jitna sasta ho sake jud jaayen (marammat ka kharcha w). Kul kharcha, sabse mehngi marammat ki road ka daam aur kitni roads ki marammat **nahi** hoti, print karo, ya `not connected`. n = 1 par: kharcha 0, sabse mehngi 0.', inputs: ['4 5\n0 1 4\n1 2 2\n2 0 3\n2 3 7\n1 3 8', '3 1\n0 1 5'], gen: '(lambda n: (lambda E: f"{n} {len(E)}" + "".join(f"\\n{a} {b} {R.randint(1, 9)}" for a, b in E))(R.sample([(a, b) for a in range(n) for b in range(a + 1, n)], R.randint(max(0, n * (n - 1) // 2 - 4), n * (n - 1) // 2))))(R.randint(1, 6))', sol: c`import sys

data = list(map(int, sys.stdin.read().split()))
n, m = data[0], data[1]
roads = sorted((data[4 + 3 * i], data[2 + 3 * i], data[3 + 3 * i]) for i in range(m))
parent = list(range(n))

def find(x):
    while parent[x] != x:
        parent[x] = parent[parent[x]]
        x = parent[x]
    return x

cost = most = used = 0
for w, u, v in roads:
    a, b = find(u), find(v)
    if a != b:
        parent[a] = b
        cost += w
        most = w                          # sorted, so the last one is the most expensive
        used += 1
if used == n - 1:
    print(cost, most, m - used)
else:
    print("not connected")` }),
);
