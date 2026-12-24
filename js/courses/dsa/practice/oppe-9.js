// DSA › Exam practice › PDSA OPPE 2 style, papers 11-15 (read input, print output).
// Only the kinds of skills follow the usual exam; every task, story, input format and test is original, written for CodeSeekho.
import { c, p, h, tip, warn, exIn, quiz, mcq, prog, lesson } from '../kit.js';

export default lesson('oppe-9', 'PDSA OPPE 2 style: papers 11–15', 'PDSA OPPE 2 style: papers 11–15',
  p(`The last five papers. If you can finish two of them within the time and solve at least four of six tasks each, you are ready for the exam hall.

| Paper | Q1 | Q2 | Q3 | Q4 | Q5 | Q6 |
|---|---|---|---|---|---|---|
| 11 | pairs with a set | folder paths | paths in a tree | rain water | one free road | joining villages |
| 12 | sorting by count | waiting for warmth | growing groups | choosing lessons | median | terms |
| 13 | mountain search | pattern search | knight | circle DP | paid jobs | counting ways |
| 14 | biggest gap | stack with extras | tree levels | steps with rules | matrix chain | passes |
| 15 | three numbers | long bracket piece | moving cables | k best so far | splitting a text | two pieces |

**How to check your own answer when there is no Check button in the exam**

1. Run the sample. Then change it a little and predict the result **before** running.
2. Write a second, slow but simple solution (try everything) and compare both on 5 tiny inputs. For many tasks this takes four lines.
3. Try the smallest input that is allowed: n = 1, no edges, k = 1.`,
    `Aakhri paanch papers. Agar inme se do time ke andar khatam karke har ek mein chhe mein se kam se kam chaar hal kar lo, to exam hall ke liye taiyaar ho.

| Paper | Q1 | Q2 | Q3 | Q4 | Q5 | Q6 |
|---|---|---|---|---|---|---|
| 11 | set se jodiyan | folder paths | tree mein paths | baarish ka paani | ek muft road | gaon jodna |
| 12 | ginti se sorting | garmi ka intezaar | badhte groups | lessons chunna | median | terms |
| 13 | mountain search | pattern search | knight | gol DP | paise wale jobs | raaste ginna |
| 14 | sabse bada gap | extra wala stack | tree levels | rules wali seedhi | matrix chain | passes |
| 15 | teen numbers | lamba bracket hissa | cables khiskana | ab tak ke k best | text baantna | do tukde |

**Exam mein Check button na ho to apna jawab kaise jaanchein**

1. Sample chalao. Phir thoda badlo aur chalane se **pehle** result socho.
2. Doosra, dheema par saada solution likho (sab try karo) aur 5 chhote inputs par dono milao. Kai tasks mein ye chaar lines ka kaam hai.
3. Sabse chhota allowed input try karo: n = 1, koi edge nahi, k = 1.`),
  exIn('A slow twin finds the bug', 'Dheema judwaan bug pakadta hai', '4', c`import random

def fast(a):                       # largest sum of a non-empty piece, with a bug
    best = now = 0
    for x in a:
        now = max(0, now + x)
        best = max(best, now)
    return best

def slow(a):                       # try everything
    return max(sum(a[i:j]) for i in range(len(a)) for j in range(i + 1, len(a) + 1))

random.seed(int(input()))
for _ in range(100):
    a = [random.randint(-5, 5) for _ in range(random.randint(1, 3))]
    if fast(a) != slow(a):
        print("different for", a, "fast", fast(a), "slow", slow(a))
        break`,
    `- The fast version looks right and passes most tests. The twin finds the forgotten case: a list with only negative numbers.
- Small random inputs are the best testers, because you can follow them by hand.
- In the exam you don't hand in the twin; it only protects your marks.`,
    `- Tez version sahi dikhta hai aur zyadatar tests paas karta hai. Judwaan bhoola hua case pakadta hai: sirf negative numbers wali list.
- Chhote random inputs sabse acche testers hain, kyunki unhe haath se follow kar sakte ho.
- Exam mein judwaan submit nahi karte; wo bas tumhare marks bachata hai.`),
  quiz(
    mcq('A road may be free exactly once. How do you change Dijkstra?', 'Ek road theek ek baar muft ho sakti hai. Dijkstra kaise badloge?', [['two states per place: ticket unused / used', 'har jagah ki do states: ticket bacha / use hua'], ['set the most expensive road to 0', 'sabse mehngi road 0 kar do'], ['run DFS', 'DFS chalao']], 0, 'The best road to make free depends on the way.', 'Kaunsi road muft karni hai ye raaste par depend karta hai.'),
    mcq('n = 100,000 numbers arrive one by one; after each one print the median. Which structure?', 'n = 100,000 numbers ek-ek aate hain; har ek ke baad median print karo. Kaunsa structure?', [['two heaps', 'do heaps'], ['one sorted list with insert', 'insert wali ek sorted list'], ['a dict', 'dict']], 0, 'O(log n) per number.', 'Har number par O(log n).'),
  ),

  h('Paper 11', 'Paper 11'),
  prog({ en: '**11.1** Line 1: whole numbers ≥ 1, line 2: k ≥ 2. How many **different** pairs (x, y) of values from the list satisfy y = k · x? Print the number and the pair with the largest y as `x y`, or only `0`. O(n).', hi: '**11.1** Line 1: poore numbers ≥ 1, line 2: k ≥ 2. List ki values ki kitni **alag** jodiyan (x, y) mein y = k · x hai? Ginti aur sabse bade y wali jodi `x y` print karo, ya sirf `0`. O(n).', inputs: ['2 6 3 9 6 18\n3', '1 5\n2'], gen: '" ".join(str(R.randint(1, 20)) for _ in range(R.randint(1, 12))) + f"\\n{R.randint(2, 4)}"', sol: c`values = set(map(int, input().split()))
k = int(input())
xs = [x for x in values if k * x in values]
print(len(xs))
if xs:
    print(max(xs), k * max(xs))` }),
  prog({ en: '**11.2** Line 1: the folder you are in, e.g. `/home/asha`. Line 2: a path that you type: it starts with `/` (then it counts from the root) or not (then from your folder). `.` means "here", `..` one folder up (at the root nothing happens), several `/` count as one. Print the folder you end up in, without `/` at the end (the root is `/`).', hi: '**11.2** Line 1: tum jis folder mein ho, jaise `/home/asha`. Line 2: path jo tum likhte ho: `/` se shuru ho to root se ginta hai, nahi to tumhare folder se. `.` yaani "yahin", `..` ek folder upar (root par kuch nahi hota), kai `/` ek gine jaate hain. Jis folder mein pahunche use ant mein `/` ke bina print karo (root `/` hai).', inputs: ['/home/asha\n../ravi//./notes', '/a/b\n/', '/\n../../x/'], gen: '"/" + "/".join(R.choice("ab") for _ in range(R.randint(0, 3))) + "\\n" + R.choice(["/", "", ""]) + "/".join(R.choice(["a", "b", "..", ".", "", ".."]) for _ in range(R.randint(1, 6))) + "x"', sol: c`here = input()
path = input()
if not path.startswith("/"):
    path = here + "/" + path
stack = []
for part in path.split("/"):
    if part == "..":
        if stack:
            stack.pop()
    elif part not in ("", "."):
        stack.append(part)
print("/" + "/".join(stack))` }),
  prog({ en: '**11.3** Line 1: different numbers (maybe negative) inserted one after the other into an empty search tree; line 2: t. A *downward path* starts at any node and goes down to any node below it (or is a single node). Print how many downward paths have the sum t, and the number of nodes of the longest one (0 if none).', hi: '**11.3** Line 1: alag numbers (negative bhi) jo ek-ek karke khaali search tree mein daale jaate hain; line 2: t. *Neeche wala raasta* kisi bhi node se shuru hokar uske neeche kisi node tak jaata hai (ya akela node). Kitne neeche wale raaston ka jod t hai, aur sabse lambe ke nodes (na ho to 0) print karo.', inputs: ['5 2 8 1 3 -4\n8', '1\n2'], gen: '" ".join(map(str, R.sample(range(-8, 13), R.randint(1, 10)))) + f"\\n{R.randint(-5, 15)}"', sol: c`keys = list(map(int, input().split()))
t = int(input())
left, right = {}, {}
for k in keys[1:]:
    node = keys[0]
    while True:
        side = left if k < node else right
        if node not in side:
            side[node] = k
            break
        node = side[node]

paths = longest = 0
seen = {0: [0]}                           # running sum from the root -> depths with this sum

def walk(node, total, depth):
    global paths, longest
    total += node
    depth += 1
    before = seen.get(total - t, [])
    paths += len(before)
    if before:
        longest = max(longest, depth - before[0])
    seen.setdefault(total, []).append(depth)
    for side in (left, right):
        if node in side:
            walk(side[node], total, depth)
    seen[total].pop()                     # going back up: forget this node

walk(keys[0], 0, 0)
print(paths, longest)`, hint: ['Prefix sums, but along the way from the root. When you leave a node, take its sum out again.', 'Prefix sums, par root se neeche ke raaste par. Node chhodte waqt uska sum wapas nikaal do.'] }),
  prog({ en: '**11.4** Walls of width 1 with the given heights stand side by side; after heavy rain water lies between them. Print the total amount of water and the index of the place where it is **deepest** (the leftmost if equal), or `0 -1` if everything flows away. O(n).', hi: '**11.4** Chaudai 1 ki deewarein di gayi heights ke saath saath-saath khadi hain; tez baarish ke baad beech mein paani bharta hai. Kul paani aur wo index print karo jahan paani **sabse gehra** hai (barabar: sabse left), ya sab beh jaaye to `0 -1`. O(n).', inputs: ['4 1 3 0 5', '1 2 3'], gen: '" ".join(str(R.randint(0, 7)) for _ in range(R.randint(1, 12)))', sol: c`h = list(map(int, input().split()))
n = len(h)
from_right = h[:]
for i in range(n - 2, -1, -1):
    from_right[i] = max(from_right[i], from_right[i + 1])
total, depth, place = 0, 0, -1
from_left = 0
for i in range(n):
    from_left = max(from_left, h[i])
    water = min(from_left, from_right[i]) - h[i]
    total += water
    if water > depth:
        depth, place = water, i
print(total, place)` }),
  prog({ en: '**11.5** `n m`, then m two-way toll roads `u v toll`. You have **one** voucher that makes one road free. Print the smallest amount from 0 to n − 1 without the voucher and with it, or `-1 -1`. n ≥ 2.', hi: '**11.5** `n m`, phir m two-way toll roads `u v toll`. Tumhare paas **ek** voucher hai jo ek road muft kar deta hai. 0 se n − 1 tak sabse kam rakam voucher ke bina aur uske saath print karo, ya `-1 -1`. n ≥ 2.', inputs: ['4 4\n0 1 5\n1 3 6\n0 2 1\n2 3 20', '2 0'], gen: '(lambda n: (lambda E: f"{n} {len(E)}" + "".join(f"\\n{a} {b} {R.randint(1, 20)}" for a, b in E))(R.sample([(a, b) for a in range(n) for b in range(a + 1, n)], R.randint(0, n * (n - 1) // 2))))(R.randint(2, 6))', sol: c`import heapq, sys

data = list(map(int, sys.stdin.read().split()))
n, m = data[0], data[1]
adj = [[] for _ in range(n)]
for i in range(m):
    u, v, w = data[2 + 3 * i:5 + 3 * i]
    adj[u].append((v, w))
    adj[v].append((u, w))
done = {}
heap = [(0, 0, 0)]                        # (money, place, vouchers used)
while heap:
    d, u, used = heapq.heappop(heap)
    if (u, used) in done:
        continue
    done[u, used] = d
    for v, w in adj[u]:
        heapq.heappush(heap, (d + w, v, used))
        if not used:
            heapq.heappush(heap, (d, v, 1))
print(done.get((n - 1, 0), -1), done.get((n - 1, 1), -1))` }),
  prog({ en: '**11.6** `n a b`: n villages; `a` lines `u v` with roads that already exist; then `b` lines `u v w` with roads that could be built for w. Print the smallest amount with which all villages can be connected, and the number of new roads for it, or `-1`. (Building costs are ≥ 1.)', hi: '**11.6** `n a b`: n gaon; `a` lines `u v` pehle se bani roads; phir `b` lines `u v w` roads jo w mein ban sakti hain. Sab gaon jodne ki sabse kam rakam aur uske liye nayi roads ki ginti print karo, ya `-1`. (Banane ka kharcha ≥ 1.)', inputs: ['5 2 3\n0 1\n2 3\n1 2 7\n3 4 4\n0 3 5', '3 1 0\n0 1'], gen: '(lambda n: (lambda P: (lambda a: f"{n} {a} {len(P) - a}" + "".join(f"\\n{u} {v}" + (f" {R.randint(1, 9)}" if i >= a else "") for i, (u, v) in enumerate(P)))(R.randint(0, min(2, len(P)))))(R.sample([(u, v) for u in range(n) for v in range(u + 1, n)], R.randint(0, min(9, n * (n - 1) // 2)))))(R.randint(1, 6))', sol: c`n, a, b = map(int, input().split())
parent = list(range(n))

def find(x):
    while parent[x] != x:
        parent[x] = parent[parent[x]]
        x = parent[x]
    return x

groups = n
for _ in range(a):
    u, v = map(find, map(int, input().split()))
    if u != v:
        parent[u] = v
        groups -= 1
plans = sorted(tuple(map(int, input().split()))[::-1] for _ in range(b))     # (w, v, u)
cost = new = 0
for w, v, u in plans:
    u, v = find(u), find(v)
    if u != v:
        parent[u] = v
        groups -= 1
        cost += w
        new += 1
print(f"{cost} {new}" if groups == 1 else -1)` }),

  h('Paper 12', 'Paper 12'),
  prog({ en: '**12.1** Print all numbers of the line (every copy) so that the **rarest** values come first; equally rare values: the larger value first.', hi: '**12.1** Line ke sab numbers (har copy) aise print karo ki **sabse kam baar** aane wali values pehle aayein; barabar ho to badi value pehle.', inputs: ['4 4 7 1 1 1 9', '5'], gen: '" ".join(str(R.randint(1, 6)) for _ in range(R.randint(1, 12)))', sol: c`from collections import Counter

a = list(map(int, input().split()))
count = Counter(a)
print(*sorted(a, key=lambda x: (count[x], -x)))` }),
  prog({ en: '**12.2** Temperatures of n days. For each day print how many days **ago** it was warmer for the last time (`0` if it never was). One line. O(n).', hi: '**12.2** n dinon ke temperatures. Har din ke liye print karo ki pichhli baar isse zyada garmi kitne din **pehle** thi (kabhi nahi to `0`). Ek line. O(n).', inputs: ['30 35 33 31 34 36', '7 7'], gen: '" ".join(str(R.randint(1, 9)) for _ in range(R.randint(1, 12)))', sol: c`t = list(map(int, input().split()))
stack, out = [], []                       # days that are warmer than all later ones
for i, x in enumerate(t):
    while stack and t[stack[-1]] <= x:
        stack.pop()
    out.append(i - stack[-1] if stack else 0)
    stack.append(i)
print(*out)` }),
  prog({ en: '**12.3** `n m`, then m friendships `u v` that are formed one after the other between people 0 … n − 1. Two people belong to the same circle if they are connected through friends. After **each** friendship print the size of the largest circle (one line).', hi: '**12.3** `n m`, phir log 0 … n − 1 ke beech ek ke baad ek banne wali m dostiyan `u v`. Do log ek circle mein hain agar doston ke zariye jude hon. **Har** dosti ke baad sabse bade circle ka size print karo (ek line).', inputs: ['6 4\n0 1\n2 3\n1 0\n1 2'], gen: '(lambda n, m: f"{n} {m}" + "".join("\\n{} {}".format(*R.sample(range(n), 2)) for _ in range(m)))(*(lambda n: (n, R.randint(1, 9)))(R.randint(2, 8)))', sol: c`n, m = map(int, input().split())
parent, size = list(range(n)), [1] * n

def find(x):
    while parent[x] != x:
        parent[x] = parent[parent[x]]
        x = parent[x]
    return x

largest, out = 1, []
for _ in range(m):
    a, b = map(find, map(int, input().split()))
    if a != b:
        parent[a] = b
        size[b] += size[a]
        largest = max(largest, size[b])
    out.append(largest)
print(*out)` }),
  prog({ en: '**12.4** `n g`, then n lessons `start end` (start < end) for one teacher; between two lessons he needs at least g minutes. He takes as many lessons as possible. Always choose, among the lessons still possible, the one that **ends first** (equal end: the later start). Print the number and then the chosen lessons, one per line.', hi: '**12.4** `n g`, phir ek teacher ke liye n lessons `start end` (start < end); do lessons ke beech use kam se kam g minute chahiye. Wo jitne ho sake utne lessons leta hai. Hamesha abhi mumkin lessons mein se wo chuno jo **sabse pehle khatam** ho (barabar end: baad ka start). Ginti aur phir chune hue lessons, har line mein ek, print karo.', inputs: ['4 5\n0 30\n10 20\n25 40\n22 50'], gen: '(lambda n: f"{n} {R.randint(0, 3)}" + "".join((lambda s: f"\\n{s} {s + R.randint(1, 7)}")(R.randint(0, 15)) for _ in range(n)))(R.randint(1, 8))', sol: c`n, g = map(int, input().split())
lessons = [tuple(map(int, input().split())) for _ in range(n)]
lessons.sort(key=lambda x: (x[1], -x[0]))
chosen = []
for s, e in lessons:
    if not chosen or s >= chosen[-1][1] + g:
        chosen.append((s, e))
print(len(chosen))
for s, e in chosen:
    print(s, e)` }),
  prog({ en: '**12.5** Readings arrive one by one (one line). After each one print the median of all readings so far; for an even number the **smaller** of the two middle ones. One line, O(n log n).', hi: '**12.5** Readings ek-ek aati hain (ek line). Har ek ke baad ab tak ki sab readings ka median print karo; even ginti par beech ke do mein se **chhota**. Ek line, O(n log n).', inputs: ['5 2 8 1 9'], gen: '" ".join(str(R.randint(-9, 20)) for _ in range(R.randint(1, 12)))', forbid: ['sort', 'sorted', 'insort', 'median'], sol: c`import heapq

low, high = [], []                        # low: max-heap (negated), high: min-heap
out = []
for x in map(int, input().split()):
    heapq.heappush(low, -x)
    heapq.heappush(high, -heapq.heappop(low))
    if len(high) > len(low):
        heapq.heappush(low, -heapq.heappop(high))
    out.append(-low[0])                   # low has as many as high, or one more
print(*out)` }),
  prog({ en: '**12.6** `n m`, then m rules `a b`: course a must be finished **before** the term in which you take b. You can take as many courses per term as you like. Print the smallest number of terms for all courses 0 … n − 1 and the courses of the **last** term in increasing order, if each course is taken as early as possible; or `impossible`.', hi: '**12.6** `n m`, phir m rules `a b`: course a us term se **pehle** khatam hona chahiye jisme b lo. Ek term mein jitne chaho courses le sakte ho. Sab courses 0 … n − 1 ke liye sabse kam terms aur **aakhri** term ke courses badhte kram mein print karo, agar har course jitna jaldi ho sake liya jaaye; ya `impossible`.', inputs: ['5 4\n0 1\n0 2\n1 3\n2 3', '2 2\n0 1\n1 0'], gen: '(lambda n: (lambda E: f"{n} {len(E)}" + "".join(f"\\n{a} {b}" for a, b in E))([(a, b) if R.random() < 0.95 else (b, a) for a, b in R.sample([(a, b) for a in range(n) for b in range(a + 1, n)], R.randint(0, min(8, n * (n - 1) // 2)))]))(R.randint(1, 7))', sol: c`import sys

data = list(map(int, sys.stdin.read().split()))
n, m = data[0], data[1]
after = [[] for _ in range(n)]
waiting = [0] * n
for i in range(m):
    a, b = data[2 + 2 * i], data[3 + 2 * i]
    after[a].append(b)
    waiting[b] += 1
term = [v for v in range(n) if waiting[v] == 0]
terms = finished = 0
last = []
while term:
    terms += 1
    finished += len(term)
    last = term
    following = []
    for a in term:
        for b in after[a]:
            waiting[b] -= 1
            if waiting[b] == 0:
                following.append(b)
    term = following
if finished < n:
    print("impossible")
else:
    print(terms)
    print(*sorted(last))` }),

  h('Paper 13', 'Paper 13'),
  prog({ en: '**13.1** Heights of a mountain path: strictly up to the summit, then strictly down (the summit may be at an end). Line 2: a number x. Print the height of the summit and how many points of the path are **at least** x high. O(log n).', hi: '**13.1** Pahadi raaste ki heights: summit tak strictly upar, phir strictly neeche (summit sire par bhi ho sakta hai). Line 2: number x. Summit ki height aur raaste ke kitne points **kam se kam** x unche hain, print karo. O(log n).', inputs: ['1 4 9 7 2\n4', '5\n6'], gen: '(lambda a, k: " ".join(map(str, sorted(a[:k]) + sorted(a[k:], reverse=True))) + f"\\n{R.randint(0, 26)}")(*(lambda a: (a, R.randint(0, len(a))))(R.sample(range(25), R.randint(1, 10))))', forbid: ['max', 'count'], sol: c`a = list(map(int, input().split()))
x = int(input())

def first(lo, hi, ok):                    # first index in lo..hi-1 with ok(index), else hi
    while lo < hi:
        mid = (lo + hi) // 2
        if ok(mid):
            hi = mid
        else:
            lo = mid + 1
    return lo

n = len(a)
top = first(0, n - 1, lambda i: a[i] > a[i + 1])
if a[top] < x:
    print(a[top], 0)
else:
    start = first(0, top, lambda i: a[i] >= x)            # going up
    end = first(top, n, lambda i: a[i] < x)               # going down
    print(a[top], end - start)`, hint: ['Three binary searches: the summit, the first high point on the way up, the first low point on the way down.', 'Teen binary searches: summit, upar jaate pehla uncha point, neeche jaate pehla neecha point.'] }),
  prog({ en: '**13.2** Line 1: a text, line 2: a pattern (not empty). Capitals don\'t matter. Print all positions (from 0) at which the pattern begins, overlapping ones too, on one line (or `none`), and on the next line the largest number of **non-overlapping** occurrences. Aim for O(n + m).', hi: '**13.2** Line 1: text, line 2: pattern (khaali nahi). Capital ka fark nahi. Pattern jahan-jahan shuru hota hai wo sab positions (0 se), overlapping bhi, ek line mein (ya `none`) print karo, aur agli line mein **non-overlapping** occurrences ki sabse badi ginti. Koshish O(n + m).', inputs: ['AbabaBa\naba', 'xyz\nq'], gen: 'rand_str(R, R.randint(1, 14), "abA") + "\\n" + rand_str(R, R.randint(1, 3), "abB")', sol: c`text = input().lower()
pattern = input().lower()
m = len(pattern)
fail = [0] * m                            # KMP table
k = 0
for i in range(1, m):
    while k and pattern[i] != pattern[k]:
        k = fail[k - 1]
    if pattern[i] == pattern[k]:
        k += 1
    fail[i] = k
found, k = [], 0
for i, ch in enumerate(text):
    while k and ch != pattern[k]:
        k = fail[k - 1]
    if ch == pattern[k]:
        k += 1
    if k == m:
        found.append(i - m + 1)
        k = fail[k - 1]                   # overlapping matches may begin inside
apart, free = 0, 0
for start in found:
    if start >= free:
        apart += 1
        free = start + m
print(*found if found else ["none"])
print(apart)` }),
  prog({ en: '**13.3** Line 1: board size n; line 2: `r1 c1 r2 c2` (from 0), start and goal of a knight; line 3: a number b; then b lines `r c` with blocked squares (never start or goal). Print the fewest moves or −1.', hi: '**13.3** Line 1: board size n; line 2: `r1 c1 r2 c2` (0 se), knight ki shuruaat aur goal; line 3: number b; phir b lines `r c` band squares (shuruaat ya goal kabhi nahi). Sabse kam moves ya −1 print karo.', inputs: ['5\n0 0 4 4\n1\n2 1', '3\n0 0 1 1\n0'], gen: '(lambda n: (lambda P: f"{n}\\n{P[0][0]} {P[0][1]} {P[1][0]} {P[1][1]}\\n{len(P) - 2}" + "".join(f"\\n{r} {c}" for r, c in P[2:]))(R.sample([(i, j) for i in range(n) for j in range(n)], R.randint(2, min(n * n, 9)))))(R.randint(2, 6))', sol: c`from collections import deque

n = int(input())
r1, c1, r2, c2 = map(int, input().split())
blocked = {tuple(map(int, input().split())) for _ in range(int(input()))}
dist = {(r1, c1): 0}
queue = deque([(r1, c1)])
jumps = [(1, 2), (2, 1), (-1, 2), (-2, 1), (1, -2), (2, -1), (-1, -2), (-2, -1)]
while queue:
    r, c = queue.popleft()
    for dr, dc in jumps:
        place = (r + dr, c + dc)
        if 0 <= place[0] < n and 0 <= place[1] < n and place not in blocked and place not in dist:
            dist[place] = dist[r, c] + 1
            queue.append(place)
print(dist.get((r2, c2), -1))` }),
  prog({ en: '**13.4** Tents stand in a **circle**; the line gives how much each would pay for a concert next to it. Two concerts must be at least **3 tents apart** in both directions (tent 0 and tent 2 are too close). Print the largest total income. (At least 1 tent; one concert alone is always allowed.)', hi: '**13.4** Tents **gol ghere** mein hain; line batati hai har tent apne paas concert ke kitne dega. Do concerts dono taraf se kam se kam **3 tents ki doori** par hone chahiye (tent 0 aur tent 2 bahut paas hain). Sabse badi kul kamaai print karo. (Kam se kam 1 tent; akela concert hamesha allowed.)', inputs: ['5 1 1 6 1 1', '3 9', '1 2 3 4 5'], gen: '" ".join(str(R.randint(0, 9)) for _ in range(R.randint(1, 11)))', sol: c`a = list(map(int, input().split()))
n = len(a)

def row(x):                               # tents in a row, at least 3 apart
    best = [0, 0, 0]
    for v in x:
        best.append(max(best[-1], best[-3] + v))
    return best[-1]

# tent 0 is taken, or tent 1 is taken, or neither of them
answer = max(a)
if n > 5:
    answer = max(answer, a[0] + row(a[3:n - 2]), a[1] + row(a[4:n - 1]), row(a[2:]))
print(answer)`, hint: ['Cut the circle open: decide first what happens with tents 0 and 1. In each case the rest is a row.', 'Ghera kaat do: pehle tents 0 aur 1 ka faisla karo. Har case mein baaki ek seedhi line hai.'] }),
  prog({ en: '**13.5** `n rest`, then n jobs `start end pay` for one worker. After a job he needs `rest` hours before the next one may start (a job may begin exactly then). Print the largest total pay. O(n log n).', hi: '**13.5** `n rest`, phir ek worker ke liye n jobs `start end pay`. Job ke baad agla shuru karne se pehle `rest` ghante chahiye (theek tab shuru ho sakta hai). Sabse badi kul pay print karo. O(n log n).', inputs: ['4 1\n1 3 50\n4 6 40\n3 5 70\n7 9 30'], gen: '(lambda n: f"{n} {R.randint(0, 3)}" + "".join((lambda s: f"\\n{s} {s + R.randint(1, 6)} {R.randint(1, 20)}")(R.randint(0, 15)) for _ in range(n)))(R.randint(1, 8))', sol: c`from bisect import bisect_right

n, rest = map(int, input().split())
jobs = sorted((tuple(map(int, input().split())) for _ in range(n)), key=lambda j: j[1])
ends = [j[1] for j in jobs]
best = [0]                                # best[i]: only the first i jobs (sorted by end)
for i, (s, e, pay) in enumerate(jobs):
    fits = bisect_right(ends, s - rest, 0, i)     # jobs that end early enough
    best.append(max(best[-1], best[fits] + pay))
print(best[-1])` }),
  prog({ en: '**13.6** `r c`, then a field of `.` and `#` (blocked). A robot goes from the top left to the bottom right, only right or down. Print the number of ways modulo 10⁹ + 7 and the number of free cells that lie on **no** such way.', hi: '**13.6** `r c`, phir `.` aur `#` (band) ka maidan. Robot upar left se neeche right jaata hai, sirf right ya neeche. Raaston ki ginti modulo 10⁹ + 7 aur un khaali cells ki ginti print karo jo aise **kisi** raaste par nahi.', inputs: ['3 4\n....\n.#..\n....', '1 1\n#'], gen: '(lambda r, c: f"{r} {c}\\n" + "\\n".join("".join(R.choice("....#") for _ in range(c)) for _ in range(r)))(R.randint(1, 5), R.randint(1, 5))', sol: c`r, c = map(int, input().split())
grid = [input() for _ in range(r)]
M = 10 ** 9 + 7
ways = [[0] * c for _ in range(r)]        # number of ways from the start
reach = [[False] * c for _ in range(r)]   # reachable from the start
for i in range(r):
    for j in range(c):
        if grid[i][j] == "#":
            continue
        if i == j == 0:
            ways[i][j], reach[i][j] = 1, True
            continue
        ways[i][j] = ((ways[i - 1][j] if i else 0) + (ways[i][j - 1] if j else 0)) % M
        reach[i][j] = (i > 0 and reach[i - 1][j]) or (j > 0 and reach[i][j - 1])
useful = [[False] * c for _ in range(r)]  # the goal can be reached from here
unused = 0
for i in range(r - 1, -1, -1):
    for j in range(c - 1, -1, -1):
        if grid[i][j] == "#":
            continue
        useful[i][j] = (i == r - 1 and j == c - 1) or (i + 1 < r and useful[i + 1][j]) or (j + 1 < c and useful[i][j + 1])
        if not (reach[i][j] and useful[i][j]):
            unused += 1
print(ways[r - 1][c - 1], unused)`, hint: ['A cell is on a way if it can be reached from the start **and** the goal can be reached from it. Don\'t test with ways % M == 0.', 'Cell raaste par hai agar shuruaat se wahan pahunch sako **aur** wahan se goal tak. ways % M == 0 se mat check karo.'] }),

  h('Paper 14', 'Paper 14'),
  prog({ en: '**14.1** Whole numbers in any order (at least 2 different ones). Imagine them sorted: print the two neighbours with the largest gap between them (the first such pair from the left). Try to do it in O(n) with buckets instead of sorting.', hi: '**14.1** Kisi bhi kram mein poore numbers (kam se kam 2 alag). Unhe sorted socho: sabse bade gap wale do padosi print karo (left se pehli aisi jodi). Sorting ki jagah buckets se O(n) mein karne ki koshish karo.', inputs: ['3 20 7 1 9', '5 5 2'], gen: '" ".join(map(str, (lambda a: a + ([a[0] + 3] if len(set(a)) == 1 else []))([R.randint(-10, 40) for _ in range(R.randint(1, 10))])))', sol: c`a = list(map(int, input().split()))
low, high = min(a), max(a)
size = max(1, (high - low) // len(a))     # a gap larger than this always exists between buckets
buckets = {}
for x in a:
    b = (x - low) // size
    if b in buckets:
        s, e = buckets[b]
        buckets[b] = (min(s, x), max(e, x))
    else:
        buckets[b] = (x, x)
best, pair = 0, None
before = None
for b in range((high - low) // size + 1):
    if b not in buckets:
        continue
    s, e = buckets[b]
    if before is not None and s - before > best:
        best, pair = s - before, (before, s)
    before = e
print(*pair)` }),
  prog({ en: '**14.2** A stack that also knows its smallest and largest number, every command in O(1). Read q and q commands: `push x`, `pop`, `min`, `max`. Print the answer of each `pop`, `min` and `max`, or `empty`.', hi: '**14.2** Stack jo apna sabse chhota aur sabse bada number bhi jaanta hai, har command O(1) mein. q aur q commands padho: `push x`, `pop`, `min`, `max`. Har `pop`, `min` aur `max` ka jawab print karo, ya `empty`.', inputs: ['8\npush 5\npush 2\nmin\nmax\npop\nmin\npop\nmax'], gen: '(lambda q: f"{q}" + "".join("\\n" + R.choice([f"push {R.randint(-9, 9)}", f"push {R.randint(-9, 9)}", "pop", "min", "max"]) for _ in range(q)))(R.randint(1, 14))', sol: c`q = int(input())
stack = []                                # (number, smallest so far, largest so far)
for _ in range(q):
    command = input().split()
    if command[0] == "push":
        x = int(command[1])
        if stack:
            stack.append((x, min(x, stack[-1][1]), max(x, stack[-1][2])))
        else:
            stack.append((x, x, x))
    elif not stack:
        print("empty")
    elif command[0] == "pop":
        print(stack.pop()[0])
    elif command[0] == "min":
        print(stack[-1][1])
    else:
        print(stack[-1][2])` }),
  prog({ en: '**14.3** Line 1: the parents of the nodes 0 … n − 1 of a tree (−1 for the root), line 2: their values. Print the level (root = 0) whose values have the largest **average** (equal: the level nearer to the root) and its number of nodes. Compare without rounding errors.', hi: '**14.3** Line 1: tree ke nodes 0 … n − 1 ke parents (root ke liye −1), line 2: unki values. Wo level (root = 0) print karo jiski values ka **ausat** sabse bada hai (barabar: root ke paas wala) aur uske nodes ki ginti. Rounding error ke bina milao.', inputs: ['-1 0 0 1 1\n4 9 2 6 6', '-1\n5'], gen: '(lambda n: (lambda o: (lambda par: " ".join(str(par[i]) for i in range(n)) + "\\n" + " ".join(str(R.randint(-3, 6)) for _ in range(n)))({o[i]: (o[R.randrange(i)] if i else -1) for i in range(n)}))(R.sample(range(n), n)))(R.randint(1, 9))', sol: c`parent = list(map(int, input().split()))
value = list(map(int, input().split()))
n = len(parent)
children = [[] for _ in range(n)]
for v, u in enumerate(parent):
    if u == -1:
        root = v
    else:
        children[u].append(v)
level, number = [root], 0
best_sum, best_size, best_level = value[root], 1, 0
while level:
    s = sum(value[v] for v in level)
    if s * best_size > best_sum * len(level):     # s / size > best_sum / best_size
        best_sum, best_size, best_level = s, len(level), number
    level = [w for v in level for w in children[v]]
    number += 1
print(best_level, best_size)` }),
  prog({ en: '**14.4** Line 1: `n`, the number of stairs; line 2: the number of broken stairs and then their numbers. You go up 1, 2 or 3 stairs at a time, never onto a broken one, and **never 3 twice in a row**. Print the number of ways from the floor (0) to stair n, modulo 10⁹ + 7.', hi: '**14.4** Line 1: `n`, stairs ki ginti; line 2: kitni stairs tooti hain, phir unke numbers. Ek baar mein 1, 2 ya 3 stairs chadhte ho, tooti par kabhi nahi, aur **3 lagataar do baar kabhi nahi**. Zameen (0) se stair n tak ke raaston ki ginti modulo 10⁹ + 7 print karo.', inputs: ['6\n1 3', '3\n0'], gen: '(lambda n: (lambda b: f"{n}\\n" + " ".join(map(str, [len(b)] + b)))(sorted(R.sample(range(1, n + 1), R.randint(0, min(3, n - 1))))))(R.randint(1, 13))', sol: c`n = int(input())
broken = set(list(map(int, input().split()))[1:])      # the first number is only the count
M = 10 ** 9 + 7
small = [0] * (n + 1)                     # last step was 1 or 2 (or the start)
three = [0] * (n + 1)                     # last step was 3
small[0] = 1
for i in range(1, n + 1):
    if i in broken:
        continue
    for step in (1, 2):
        if i >= step:
            small[i] += small[i - step] + three[i - step]
    if i >= 3:
        three[i] = small[i - 3] % M       # only after a step that was not 3
    small[i] %= M
print((small[n] + three[n]) % M)`, hint: ['Remember in the state what the last step was.', 'State mein yaad rakho ki pichhla step kya tha.'] }),
  prog({ en: '**14.5** The line contains d₀ d₁ … dₙ: matrix i has dᵢ₋₁ rows and dᵢ columns (at least one matrix). Multiplying a p × q by a q × r matrix costs p · q · r. Print the cheapest and the **most expensive** total cost over all ways to set the brackets.', hi: '**14.5** Line mein d₀ d₁ … dₙ hain: matrix i mein dᵢ₋₁ rows aur dᵢ columns (kam se kam ek matrix). p × q ko q × r se guna karne ka kharcha p · q · r. Brackets lagane ke sab tareekon mein sabse sasta aur **sabse mehnga** kul kharcha print karo.', inputs: ['10 20 5 30', '4 7'], gen: '" ".join(str(R.randint(1, 9)) for _ in range(R.randint(2, 7)))', sol: c`d = list(map(int, input().split()))
n = len(d) - 1
low = [[0] * n for _ in range(n)]
high = [[0] * n for _ in range(n)]
for size in range(2, n + 1):
    for i in range(n - size + 1):
        j = i + size - 1
        low[i][j] = min(low[i][k] + low[k + 1][j] + d[i] * d[k + 1] * d[j + 1] for k in range(i, j))
        high[i][j] = max(high[i][k] + high[k + 1][j] + d[i] * d[k + 1] * d[j + 1] for k in range(i, j))
print(low[0][n - 1], high[0][n - 1])` }),
  prog({ en: '**14.6** Line 1: the days on which you want to swim, increasing (numbers up to 1000); line 2: the prices of tickets for **1 day, 4 days in a row and 15 days in a row**. Print the smallest amount that covers all swimming days.', hi: '**14.6** Line 1: jin dinon tairna hai, badhte kram mein (1000 tak ke numbers); line 2: **1 din, lagataar 4 din aur lagataar 15 din** ke tickets ke daam. Sab tairne ke din cover karne ki sabse kam rakam print karo.', inputs: ['1 2 4 9 20\n3 8 20', '7\n5 4 9'], gen: '" ".join(map(str, sorted(R.sample(range(1, 40), R.randint(1, 9))))) + f"\\n{R.randint(1, 8)} {R.randint(3, 15)} {R.randint(8, 30)}"', sol: c`from bisect import bisect_left

days = list(map(int, input().split()))
prices = list(map(int, input().split()))
n = len(days)
best = [0] * (n + 1)                      # best[i]: all days from index i on
for i in range(n - 1, -1, -1):
    best[i] = min(price + best[bisect_left(days, days[i] + length)]
                  for price, length in zip(prices, (1, 4, 15)))
print(best[0])` }),

  h('Paper 15', 'Paper 15'),
  prog({ en: '**15.1** Line 1: at least 3 numbers, line 2: a limit t. Choose three different positions so that the sum is as large as possible but **not more than t**. Print this sum, or `none`. O(n²).', hi: '**15.1** Line 1: kam se kam 3 numbers, line 2: seema t. Teen alag positions aise chuno ki jod jitna ho sake bada ho par **t se zyada nahi**. Ye jod print karo, ya `none`. O(n²).', inputs: ['4 8 1 9 3\n15', '5 5 5\n10'], gen: '" ".join(str(R.randint(-9, 20)) for _ in range(R.randint(3, 10))) + f"\\n{R.randint(-10, 45)}"', sol: c`a = sorted(map(int, input().split()))
t = int(input())
best = None
for i in range(len(a) - 2):
    left, right = i + 1, len(a) - 1
    while left < right:
        s = a[i] + a[left] + a[right]
        if s <= t:
            if best is None or s > best:
                best = s
            left += 1
        else:
            right -= 1
print("none" if best is None else best)` }),
  prog({ en: '**15.2** A line of `(` and `)`. Print the length of the longest piece of neighbouring signs that is correctly bracketed, and how many pieces have this length. If there is none, print `0 0`. O(n).', hi: '**15.2** `(` aur `)` ki line. Saath wale nishaanon ke sabse lambe sahi bracket wale tukde ki length aur is length ke kitne tukde hain print karo. Koi na ho to `0 0`. O(n).', inputs: ['(()())())(()', '))(('], gen: 'rand_str(R, R.randint(1, 14), "()")', sol: c`s = input().strip()
stack = [-1]                              # the last place that can't be part of a match, then open ones
best = count = 0
for i, ch in enumerate(s):
    if ch == "(":
        stack.append(i)
        continue
    stack.pop()
    if not stack:
        stack.append(i)                   # this closing bracket has no partner
        continue
    length = i - stack[-1]
    if length > best:
        best, count = length, 1
    elif length == best:
        count += 1
print(best, count)` }),
  prog({ en: '**15.3** `n m`, then m cables `u v` between n computers (several between two are possible). A cable may be taken out and used elsewhere. Print the smallest number of cables that must be **moved** so that all computers are connected, or, if there are too few cables, `buy x` with the number of extra cables needed besides moving all spare ones.', hi: '**15.3** `n m`, phir n computers ke beech m cables `u v` (do ke beech kai ho sakti hain). Cable nikaal kar kahin aur laga sakte ho. Sab computers jodne ke liye sabse kam kitni cables **khiskani** padengi print karo, ya cables kam hon to `buy x`: sab faaltu cables khiskane ke baad aur kitni kharidni hain.', inputs: ['4 3\n0 1\n1 2\n0 2', '5 2\n0 1\n0 1'], gen: '(lambda n, m: f"{n} {m}" + "".join("\\n{} {}".format(*R.sample(range(n), 2)) for _ in range(m)))(*(lambda n: (n, R.randint(0, 8)))(R.randint(2, 8)))', sol: c`n, m = map(int, input().split())
parent = list(range(n))

def find(x):
    while parent[x] != x:
        parent[x] = parent[parent[x]]
        x = parent[x]
    return x

groups, spare = n, 0
for _ in range(m):
    a, b = map(find, map(int, input().split()))
    if a == b:
        spare += 1
    else:
        parent[a] = b
        groups -= 1
missing = groups - 1
print(missing if spare >= missing else f"buy {missing - spare}")` }),
  prog({ en: '**15.4** Line 1: k, line 2: prices that become known one after the other. After each price print the sum of the k **cheapest** so far (of all, while there are fewer than k). One line, O(n log k).', hi: '**15.4** Line 1: k, line 2: daam jo ek ke baad ek pata chalte hain. Har daam ke baad ab tak ke k **sabse saste** ka jod print karo (k se kam hon to sab ka). Ek line, O(n log k).', inputs: ['2\n5 9 3 4 1', '3\n7'], gen: 'f"{R.randint(1, 5)}\\n" + " ".join(str(R.randint(1, 20)) for _ in range(R.randint(1, 11)))', forbid: ['sort', 'sorted'], sol: c`import heapq

k = int(input())
heap, total, out = [], 0, []              # max-heap (negated) with the k cheapest prices
for x in map(int, input().split()):
    heapq.heappush(heap, -x)
    total += x
    if len(heap) > k:
        total += heapq.heappop(heap)      # the popped value is minus the most expensive one
    out.append(total)
print(*out)` }),
  prog({ en: '**15.5** Line 1: a text of small letters, line 2: dictionary words. In how many ways can the text be cut into dictionary words (modulo 10⁹ + 7), and what is the smallest number of words? Print both, or `0 0`.', hi: '**15.5** Line 1: chhote letters ka text, line 2: dictionary words. Text ko kitne tareekon se dictionary words mein kaat sakte hain (modulo 10⁹ + 7), aur sabse kam kitne words? Dono print karo, ya `0 0`.', inputs: ['aabab\na ab aab b', 'xyz\nx y'], gen: 'rand_str(R, R.randint(1, 9), "ab") + "\\n" + " ".join({rand_str(R, R.randint(1, 3), "ab") for _ in range(R.randint(1, 5))})', sol: c`text = input()
words = set(input().split())
M = 10 ** 9 + 7
n = len(text)
longest = max(map(len, words))
INF = float("inf")
ways = [1] + [0] * n
least = [0] + [INF] * n
for end in range(1, n + 1):
    for size in range(1, min(longest, end) + 1):
        if least[end - size] < INF and text[end - size:end] in words:
            ways[end] = (ways[end] + ways[end - size]) % M
            least[end] = min(least[end], least[end - size] + 1)
print(f"{ways[n]} {least[n]}" if least[n] < INF else "0 0")` }),
  prog({ en: '**15.6** At least 3 whole numbers on one line. Choose two non-empty pieces of neighbouring numbers so that at least **one number lies between** them. Print the largest possible sum of both pieces together. O(n).', hi: '**15.6** Ek line mein kam se kam 3 poore numbers. Saath wale numbers ke do non-empty tukde aise chuno ki unke **beech kam se kam ek number** ho. Dono tukdon ka sabse bada kul jod print karo. O(n).', inputs: ['4 -9 5 6 -1 7', '-1 -2 -3'], gen: '" ".join(str(R.randint(-9, 9)) for _ in range(R.randint(3, 10)))', sol: c`a = list(map(int, input().split()))
n = len(a)
now = best = a[0]
answer = None
ends = [a[0]]                             # ends[i]: best piece inside a[0..i]
for x in a[1:]:
    now = max(x, now + x)
    best = max(best, now)
    ends.append(best)
now = None                                # best piece that starts exactly here
for i in range(n - 1, 1, -1):
    now = a[i] if now is None else max(a[i], a[i] + now)
    total = now + ends[i - 2]             # a[i - 1] stays between the pieces
    if answer is None or total > answer:
        answer = total
print(answer)`, hint: ['For each place i: the best piece that starts at i, plus the best piece that ends at i − 2 or earlier.', 'Har jagah i ke liye: i se shuru best tukda, plus i − 2 ya usse pehle khatam best tukda.'] }),
  warn(`A last word about honest exams: these are practice papers. In the real exam write your own code. You have done far more than what is asked there.`,
    `Exam ki imaandaari par ek baat: ye practice papers hain. Asli exam mein apna code khud likho. Tum wahan pooche jaane wale se kahin zyada kar chuke ho.`),
);
