// DSA › Exam practice › PDSA OPPE 2 style, papers 1-5 (read input, print output).
// Only the kinds of skills follow the usual exam; every task, story, input format and test is original, written for CodeSeekho.
import { c, p, h, tip, warn, exIn, quiz, mcq, prog, lesson } from '../kit.js';

export default lesson('oppe-7', 'PDSA OPPE 2 style: papers 1–5', 'PDSA OPPE 2 style: papers 1–5',
  p(`These papers train the second programming exam of a data structures course such as **PDSA** in the IITM BS degree. We looked at which **kinds** of problems such exams like, and wrote new tasks with new stories, twists and tests. So you can't solve them from memory; you need to understand the pattern.

**One paper = 6 tasks, 100 marks, 120 minutes.** Each task: read from the input, print the answer. Set a timer.

| Paper | Q1 | Q2 | Q3 | Q4 | Q5 | Q6 |
|---|---|---|---|---|---|---|
| 1 | inversions | stack | grid search | heap greedy | DP on two texts | two best paths |
| 2 | binary search | stack | two colours | meetings | edit distance | bridges |
| 3 | rotated list | nested code | limited edges | k nearest | jumps | word ladder |
| 4 | runs with a set | collisions | search tree | cooldown | subset sums | widest road |
| 5 | missing numbers | remove digits | spreading fire | grid DP | histogram | cut points |

**A plan for 120 minutes:** 10 minutes reading all six tasks and writing the pattern next to each. Then the easiest three (about 15 minutes each), then the others. Keep the last 10 minutes for odd cases: one number only, no edge at all, equal values, "impossible".`,
    `Ye papers data structures course ke doosre programming exam ki training hain, jaise IITM BS degree ka **PDSA**. Humne dekha ki aise exams mein kis **tarah** ke problems aate hain, aur nayi stories, twists aur tests ke saath naye tasks likhe. Isliye yaad kiya hua kaam nahi aayega; pattern samajhna padega.

**Ek paper = 6 tasks, 100 marks, 120 minute.** Har task: input padho, jawab print karo. Timer lagao.

| Paper | Q1 | Q2 | Q3 | Q4 | Q5 | Q6 |
|---|---|---|---|---|---|---|
| 1 | inversions | stack | grid search | heap greedy | do texts par DP | do best paths |
| 2 | binary search | stack | do rang | meetings | edit distance | bridges |
| 3 | rotated list | nested code | limited edges | k nearest | jumps | word ladder |
| 4 | set se runs | takkar | search tree | cooldown | subset sums | sabse chaudi road |
| 5 | missing numbers | digits hatana | phailti aag | grid DP | histogram | cut points |

**120 minute ka plan:** 10 minute mein chhe tasks padho aur har ek ke saath pattern likho. Phir sabse aasaan teen (lagbhag 15 minute har ek), phir baaki. Aakhri 10 minute ajeeb cases ke liye: sirf ek number, koi edge nahi, barabar values, "impossible".`),
  h('How to read a graph fast', 'Graph jaldi kaise padhein'),
  exIn('The standard beginning', 'Standard shuruaat', '4 3\n0 1 5\n1 2 2\n0 2 9', c`import sys
data = sys.stdin.read().split()
n, m = int(data[0]), int(data[1])
adj = [[] for _ in range(n)]
for i in range(m):
    u, v, w = map(int, data[2 + 3 * i:5 + 3 * i])
    adj[u].append((v, w))
    adj[v].append((u, w))        # leave this line out for one-way roads
print(adj)`,
    `- \`read().split()\` gives all numbers of the input in one list, no matter how the lines are broken. The k-th edge starts at place 2 + 3k.
- Write this block first; then you can think about the algorithm in peace.
- Vertex 3 has no edge. Its list is empty, and your algorithm must survive that.`,
    `- \`read().split()\` input ke sab numbers ek list mein deta hai, lines kaise bhi tooti hon. k-vi edge jagah 2 + 3k se shuru hoti hai.
- Ye block pehle likho; phir aaram se algorithm socho.
- Vertex 3 ka koi edge nahi. Uski list khaali hai, aur algorithm ko isse bachna chahiye.`),
  quiz(
    mcq('n = 200,000 and "count pairs i < j with a[i] > a[j]". Which idea fits?', 'n = 200,000 aur "pairs i < j gino jinme a[i] > a[j]". Kaunsa idea sahi?', [['count while merging in merge sort', 'merge sort ke merge mein gino'], ['two nested loops', 'do nested loops'], ['a set', 'set']], 0, 'O(n log n); two loops would need 2 · 10¹⁰ steps.', 'O(n log n); do loops ko 2 · 10¹⁰ steps lagenge.'),
    mcq('"At most k flights" in a cheapest-route task: which method?', 'Sabse saste raaste mein "zyada se zyada k flights": kaunsa tareeka?', [['Bellman–Ford rounds, one round per flight', 'Bellman–Ford ke rounds, har flight ka ek round'], ['plain Dijkstra on cities', 'cities par saada Dijkstra'], ['DFS without marks', 'bina nishaan DFS']], 0, 'After round r you know the cheapest way with at most r flights.', 'Round r ke baad r flights tak ka sabse sasta raasta pata hota hai.'),
  ),

  h('Paper 1', 'Paper 1'),
  prog({ en: '**1.1** Runners stand in a row; the line of input gives their speeds. Count the pairs in which a faster runner stands **in front of** (left of) a slower one, but not directly next to him. Up to 200,000 runners.', hi: '**1.1** Runners line mein khade hain; input line unki speeds hai. Un jodiyon ko gino jinme tez runner dheeme se **aage** (left mein) hai, par theek uske bagal mein nahi. 200,000 runners tak.', inputs: ['5 1 4 2', '3 2 1', '7'], gen: '" ".join(str(R.randint(1, 9)) for _ in range(R.randint(1, 12)))', sol: c`a = list(map(int, input().split()))

def sort_count(x):
    if len(x) <= 1:
        return x, 0
    m = len(x) // 2
    left, cl = sort_count(x[:m])
    right, cr = sort_count(x[m:])
    out, count = [], cl + cr
    i = j = 0
    while i < len(left) and j < len(right):
        if left[i] <= right[j]:
            out.append(left[i])
            i += 1
        else:
            out.append(right[j])
            j += 1
            count += len(left) - i          # all that are left in "left" are larger
    return out + left[i:] + right[j:], count

pairs = sort_count(a)[1]
neighbours = sum(1 for i in range(len(a) - 1) if a[i] > a[i + 1])
print(pairs - neighbours)`, hint: ['Count all such pairs with merge sort, then subtract the direct neighbours.', 'Merge sort se sab aisi jodiyan gino, phir theek padosi wali ghatao.'] }),
  prog({ en: '**1.2** Prices of an item for some days on one line. For each day print the number of days until the price is **lower** for the first time, or `-` if that never happens (one line, separated by spaces). O(n).', hi: '**1.2** Kisi cheez ke kuch dinon ke daam ek line mein. Har din ke liye print karo ki kitne din baad daam pehli baar **kam** hoga, kabhi nahi to `-` (ek line, spaces se alag). O(n).', inputs: ['40 50 30 45 30'], gen: '" ".join(str(R.randint(1, 9)) for _ in range(R.randint(1, 10)))', sol: c`a = list(map(int, input().split()))
out = ["-"] * len(a)
stack = []                                # days still waiting for a lower price
for i, x in enumerate(a):
    while stack and a[stack[-1]] > x:
        j = stack.pop()
        out[j] = str(i - j)
    stack.append(i)
print(*out)` }),
  prog({ en: '**1.3** A map: first `r c`, then r lines of `#` (land) and `.` (water). A **lake** is a group of water cells (joined up, down, left, right) that does not touch the border of the map. Print the number of lakes and the size of the smallest one (0 if there is none).', hi: '**1.3** Map: pehle `r c`, phir `#` (zameen) aur `.` (paani) ki r lines. **Lake** paani ke cells ka group (upar, neeche, left, right se juda) hai jo map ke border ko nahi chhoota. Lakes ki ginti aur sabse chhoti ka size print karo (na ho to 0).', inputs: ['5 6\n######\n#..#.#\n#..###\n####.#\n####.#'], gen: '(lambda r, c: f"{r} {c}\\n" + "\\n".join("".join(R.choice("##.") for _ in range(c)) for _ in range(r)))(R.randint(1, 7), R.randint(1, 7))', sol: c`r, c = map(int, input().split())
grid = [input() for _ in range(r)]
seen = [[False] * c for _ in range(r)]
sizes = []
for i in range(r):
    for j in range(c):
        if grid[i][j] == "#" or seen[i][j]:
            continue
        stack, size, border = [(i, j)], 0, False
        seen[i][j] = True
        while stack:
            x, y = stack.pop()
            size += 1
            if x in (0, r - 1) or y in (0, c - 1):
                border = True
            for nx, ny in ((x + 1, y), (x - 1, y), (x, y + 1), (x, y - 1)):
                if 0 <= nx < r and 0 <= ny < c and grid[nx][ny] == "." and not seen[nx][ny]:
                    seen[nx][ny] = True
                    stack.append((nx, ny))
        if not border:
            sizes.append(size)
print(len(sizes), min(sizes) if sizes else 0)`, hint: ['Finish the whole group before you decide; one border cell spoils it.', 'Poora group khatam karke faisla karo; ek border cell use bigaad deta hai.'] }),
  prog({ en: '**1.4** Pipes with whole lengths ≥ 2 are welded into one. Welding pipes of lengths a and b costs a + b, and the new pipe is **1 shorter** (a + b − 1), because of the seam. Read the lengths; print the smallest total cost (0 for one pipe).', hi: '**1.4** Poori lambai ≥ 2 wale pipes jod kar ek banane hain. Lambai a aur b ke pipes jodne ka kharcha a + b, aur naya pipe **1 chhota** (a + b − 1) hota hai jod ki wajah se. Lambaiyan padho; sabse kam kul kharcha print karo (ek pipe par 0).', inputs: ['4 3 2 6', '9'], gen: '" ".join(str(R.randint(2, 12)) for _ in range(R.randint(1, 6)))', sol: c`import heapq

pipes = list(map(int, input().split()))
heapq.heapify(pipes)
cost = 0
while len(pipes) > 1:
    a = heapq.heappop(pipes)
    b = heapq.heappop(pipes)
    cost += a + b
    heapq.heappush(pipes, a + b - 1)
print(cost)` }),
  prog({ en: '**1.5** Two words on two lines. Print three numbers: the length of their longest common subsequence, the length of the shortest text that contains **both** as subsequences, and how many letters must be deleted from both together to make them equal.', hi: '**1.5** Do lines mein do words. Teen numbers print karo: unki longest common subsequence ki length, us sabse chhote text ki length jisme **dono** subsequence hon, aur dono ko barabar karne ke liye dono se milakar kitne letters hatane padenge.', inputs: ['garden\ndanger', 'a\nb'], gen: '"\\n".join(rand_str(R, R.randint(1, 8), "abc") for _ in range(2))', sol: c`a, b = input(), input()
n, m = len(a), len(b)
L = [[0] * (m + 1) for _ in range(n + 1)]
for i in range(1, n + 1):
    for j in range(1, m + 1):
        if a[i - 1] == b[j - 1]:
            L[i][j] = L[i - 1][j - 1] + 1
        else:
            L[i][j] = max(L[i - 1][j], L[i][j - 1])
common = L[n][m]
print(common, n + m - common, n + m - 2 * common)` }),
  prog({ en: '**1.6** `n m`, then m two-way roads `u v w` (w ≥ 1), places 0 … n − 1. Print the length of the shortest way from 0 to n − 1 and the smallest length that is **strictly larger** (you may use a road again and turn back). Print `-1` for each that doesn\'t exist. n ≥ 2.', hi: '**1.6** `n m`, phir m two-way roads `u v w` (w ≥ 1), jagahein 0 … n − 1. 0 se n − 1 ke sabse chhote raaste ki lambai aur usse **strictly badi** sabse chhoti lambai print karo (road dobara use kar sakte ho, wapas mud sakte ho). Jo na ho uske liye `-1`. n ≥ 2.', inputs: ['4 5\n0 1 2\n1 3 4\n0 2 3\n2 3 4\n1 2 1', '2 0'], gen: '(lambda n: (lambda E: f"{n} {len(E)}" + "".join(f"\\n{a} {b} {R.randint(1, 6)}" for a, b in E))(R.sample([(a, b) for a in range(n) for b in range(a + 1, n)], R.randint(0, n * (n - 1) // 2))))(R.randint(2, 6))', sol: c`import heapq, sys

data = list(map(int, sys.stdin.read().split()))
n, m = data[0], data[1]
adj = [[] for _ in range(n)]
for i in range(m):
    u, v, w = data[2 + 3 * i:5 + 3 * i]
    adj[u].append((v, w))
    adj[v].append((u, w))
best = [[] for _ in range(n)]              # up to two different lengths per place
heap = [(0, 0)]
while heap:
    d, u = heapq.heappop(heap)
    if len(best[u]) == 2 or d in best[u]:
        continue
    best[u].append(d)
    for v, w in adj[u]:
        if len(best[v]) < 2:
            heapq.heappush(heap, (d + w, v))
answer = best[n - 1] + [-1, -1]
print(answer[0], answer[1])`, hint: ['Let Dijkstra finish each place twice, with two different lengths.', 'Dijkstra ko har jagah do baar khatam karne do, do alag lambaiyon ke saath.'] }),

  h('Paper 2', 'Paper 2'),
  prog({ en: '**2.1** The first line is a list sorted from **large to small**, the second line a number x. Print the first index of x, the last index of x and how often it occurs (`-1 -1 0` if missing). O(log n).', hi: '**2.1** Pehli line **bade se chhote** sorted list hai, doosri mein number x. x ka pehla index, aakhri index aur kitni baar hai print karo (na ho to `-1 -1 0`). O(log n).', inputs: ['9 7 7 7 4 1\n7', '5\n6'], gen: '" ".join(map(str, sorted([R.randint(0, 6) for _ in range(R.randint(1, 10))], reverse=True))) + f"\\n{R.randint(0, 6)}"', forbid: ['index', 'count'], sol: c`a = list(map(int, input().split()))
x = int(input())

def first_place(condition):
    lo, hi = 0, len(a)
    while lo < hi:
        mid = (lo + hi) // 2
        if condition(a[mid]):
            hi = mid
        else:
            lo = mid + 1
    return lo

start = first_place(lambda v: v <= x)
end = first_place(lambda v: v < x)
if start == end:
    print(-1, -1, 0)
else:
    print(start, end - 1, end - start)` }),
  prog({ en: '**2.2** Daily visitors of a museum. The *strength* of a day is the number of days in a row, ending with this day, on which there were **at most** as many visitors as on this day. Print the greatest strength and the first day (from 1) that has it. O(n).', hi: '**2.2** Museum ke roz ke visitors. Kisi din ki *strength* un lagataar dinon ki ginti hai, isi din par khatam, jinme visitors is din ke **barabar ya kam** the. Sabse badi strength aur wo pehla din (1 se) print karo. O(n).', inputs: ['80 60 70 60 75 85', '5'], gen: '" ".join(str(R.randint(1, 9)) for _ in range(R.randint(1, 12)))', sol: c`a = list(map(int, input().split()))
best, day = 0, 0
stack = []                                # days with more visitors than all after them
for i, x in enumerate(a):
    while stack and a[stack[-1]] <= x:
        stack.pop()
    strength = i - stack[-1] if stack else i + 1
    if strength > best:
        best, day = strength, i + 1
    stack.append(i)
print(best, day)` }),
  prog({ en: '**2.3** `n m`, then m quarrels `u v` between people 0 … n − 1. Divide **everybody** into a red and a blue team so that nobody quarrels inside a team. Print the smallest possible size of the red team, or `impossible`.', hi: '**2.3** `n m`, phir log 0 … n − 1 ke beech m jhagde `u v`. **Sab ko** red aur blue team mein aise baanto ki kisi team ke andar jhagda na ho. Red team ka sabse chhota mumkin size print karo, ya `impossible`.', inputs: ['5 3\n0 1\n1 2\n3 4', '3 3\n0 1\n1 2\n0 2'], gen: '(lambda n: (lambda E: f"{n} {len(E)}" + "".join(f"\\n{a} {b}" for a, b in E))(R.sample([(a, b) for a in range(n) for b in range(a + 1, n)], R.randint(0, min(6, n * (n - 1) // 2)))))(R.randint(1, 7))', sol: c`import sys

data = list(map(int, sys.stdin.read().split()))
n, m = data[0], data[1]
adj = [[] for _ in range(n)]
for i in range(m):
    u, v = data[2 + 2 * i], data[3 + 2 * i]
    adj[u].append(v)
    adj[v].append(u)
team = [None] * n
red, ok = 0, True
for s in range(n):
    if team[s] is not None:
        continue
    team[s] = 0
    sizes = [1, 0]
    stack = [s]
    while stack:
        u = stack.pop()
        for v in adj[u]:
            if team[v] is None:
                team[v] = 1 - team[u]
                sizes[team[v]] += 1
                stack.append(v)
            elif team[v] == team[u]:
                ok = False
    red += min(sizes)                     # each group can be turned around
print(red if ok else "impossible")` }),
  prog({ en: '**2.4** First line `n g`: n lessons, and a room must stay empty for `g` minutes after each lesson. Then n lines `start end`. A lesson may start as soon as the g minutes are over. Print the smallest number of rooms. (n may be 0.)', hi: '**2.4** Pehli line `n g`: n lessons, aur har lesson ke baad kamra `g` minute khaali rehna chahiye. Phir n lines `start end`. g minute poore hote hi agla lesson shuru ho sakta hai. Kam se kam kitne kamre, print karo. (n 0 ho sakta hai.)', inputs: ['3 10\n0 50\n60 90\n55 80', '0 5'], gen: '(lambda n: f"{n} {R.randint(0, 4)}" + "".join((lambda s: f"\\n{s} {s + R.randint(1, 6)}")(R.randint(0, 15)) for _ in range(n)))(R.randint(0, 7))', sol: c`import heapq

n, g = map(int, input().split())
lessons = sorted(tuple(map(int, input().split())) for _ in range(n))
free = []                                 # times at which used rooms are free again
for start, end in lessons:
    if free and free[0] <= start:
        heapq.heapreplace(free, end + g)
    else:
        heapq.heappush(free, end + g)
print(len(free))` }),
  prog({ en: '**2.5** Turn the first word into the second. Inserting a letter costs 2, deleting one costs 2, replacing one costs 3. Print the smallest cost.', hi: '**2.5** Pehle word ko doosra banao. Letter daalna 2, hatana 2, badalna 3 rupaye. Sabse kam kharcha print karo.', inputs: ['kitab\nkatib', 'abc\nxyz'], gen: '"\\n".join(rand_str(R, R.randint(1, 7), "abc") for _ in range(2))', sol: c`a, b = input(), input()
n, m = len(a), len(b)
row = [2 * j for j in range(m + 1)]
for i in range(1, n + 1):
    new = [2 * i] + [0] * m
    for j in range(1, m + 1):
        same = row[j - 1] + (0 if a[i - 1] == b[j - 1] else 3)
        new[j] = min(same, row[j] + 2, new[j - 1] + 2)
    row = new
print(row[m])` }),
  prog({ en: '**2.6** `n m`, then m two-way streets `u v` (places 0 … n − 1, no street twice). A street is *critical* if closing it separates some places that were connected. Print the number of critical streets and the size of the largest group that stays together when **all** critical streets are closed. O(n + m).', hi: '**2.6** `n m`, phir m two-way sadkein `u v` (jagahein 0 … n − 1, koi sadak do baar nahi). Sadak *critical* hai agar use band karne se judi jagahein alag ho jaayen. Critical sadkon ki ginti aur **sab** critical sadkein band karne par sabse bade juda group ka size print karo. O(n + m).', inputs: ['6 6\n0 1\n1 2\n2 0\n2 3\n3 4\n4 5', '3 0'], gen: '(lambda n: (lambda E: f"{n} {len(E)}" + "".join(f"\\n{a} {b}" for a, b in E))(R.sample([(a, b) for a in range(n) for b in range(a + 1, n)], R.randint(0, min(9, n * (n - 1) // 2)))))(R.randint(1, 8))', sol: c`import sys

data = list(map(int, sys.stdin.read().split()))
n, m = data[0], data[1]
adj = [[] for _ in range(n)]
for i in range(m):
    u, v = data[2 + 2 * i], data[3 + 2 * i]
    adj[u].append((v, i))
    adj[v].append((u, i))
time = [-1] * n
low = [0] * n
critical = set()
clock = 0
for s in range(n):
    if time[s] != -1:
        continue
    time[s] = low[s] = clock
    clock += 1
    stack = [(s, -1, iter(adj[s]))]
    while stack:
        u, came, rest = stack[-1]
        for v, i in rest:
            if i == came:
                continue
            if time[v] == -1:
                time[v] = low[v] = clock
                clock += 1
                stack.append((v, i, iter(adj[v])))
                break
            low[u] = min(low[u], time[v])
        else:
            stack.pop()
            if stack:
                parent = stack[-1][0]
                low[parent] = min(low[parent], low[u])
                if low[u] > time[parent]:
                    critical.add(came)
seen = [False] * n
largest = 0
for s in range(n):
    if not seen[s]:
        seen[s] = True
        stack, size = [s], 0
        while stack:
            u = stack.pop()
            size += 1
            for v, i in adj[u]:
                if i not in critical and not seen[v]:
                    seen[v] = True
                    stack.append(v)
        largest = max(largest, size)
print(len(critical), largest)`, hint: ['A tree edge parent → u is critical if nothing below u reaches back to the parent or higher: low[u] > time[parent].', 'Tree edge parent → u critical hai agar u ke neeche se kuch bhi parent ya upar tak wapas na pahunche: low[u] > time[parent].'] }),

  h('Paper 3', 'Paper 3'),
  prog({ en: '**3.1** A list of different numbers was sorted from **large to small** and then rotated (some numbers from the front moved to the end). Line 1: the list, line 2: x. Print the index of x or −1. O(log n).', hi: '**3.1** Alag numbers ki list **bade se chhote** sorted thi, phir rotate hui (aage ke kuch numbers ant mein gaye). Line 1: list, line 2: x. x ka index ya −1 print karo. O(log n).', inputs: ['4 2 1 9 7 5\n9', '3 8 6\n5'], gen: '(lambda a: (lambda k: " ".join(map(str, a[k:] + a[:k])) + f"\\n{R.randint(0, 20)}")(R.randrange(len(a))))(sorted(R.sample(range(21), R.randint(1, 10)), reverse=True))', forbid: ['index'], sol: c`a = list(map(int, input().split()))
x = int(input())
lo, hi = 0, len(a) - 1
answer = -1
while lo <= hi:
    mid = (lo + hi) // 2
    if a[mid] == x:
        answer = mid
        break
    if a[lo] >= a[mid]:                   # left half is falling without a jump
        if a[lo] >= x > a[mid]:
            hi = mid - 1
        else:
            lo = mid + 1
    else:                                 # right half is falling
        if a[mid] > x >= a[hi]:
            lo = mid + 1
        else:
            hi = mid - 1
print(answer)` }),
  prog({ en: '**3.2** A pattern for a machine such as `3[ab2[c]]d` means: repeat the part in brackets (this one gives `abccabccabccd`). Line 1: the pattern (small letters, numbers ≥ 1, brackets), line 2: k. Print the length of the unpacked text and its k-th letter (from 1), or `-` if the text is shorter. The unpacked text can have 10¹⁵ letters: **don\'t build it**.', hi: '**3.2** Machine ka pattern jaise `3[ab2[c]]d` matlab: bracket wala hissa dohrao (isse `abccabccabccd` banta hai). Line 1: pattern (chhote letters, numbers ≥ 1, brackets), line 2: k. Khule text ki length aur uska k-va letter (1 se) print karo, text chhota ho to `-`. Khule text mein 10¹⁵ letters ho sakte hain: **use banao mat**.', inputs: ['3[ab2[c]]d\n7', '100000[100000[ab]c]\n20000000001', 'a\n5'], gen: '(lambda f: f(f, 2) + f"\\n{R.randint(1, 30)}")(lambda f, d: "".join(R.choice("abc") if d == 0 or R.random() < 0.6 else f"{R.randint(1, 4)}[{f(f, d - 1)}]" for _ in range(R.randint(1, 3))))', sol: c`pattern = input()
k = int(input())

# parse into nested lists: a letter, or (times, parts, length of parts)
def parse(i):
    parts, length = [], 0
    while i < len(pattern) and pattern[i] != "]":
        if pattern[i].isdigit():
            times = 0
            while pattern[i].isdigit():
                times = times * 10 + int(pattern[i])
                i += 1
            inner, inner_length, i = parse(i + 1)
            i += 1                                   # skip the closing bracket
            parts.append((times, inner, inner_length))
            length += times * inner_length
        else:
            parts.append(pattern[i])
            length += 1
            i += 1
    return parts, length, i

def letter(parts, k):                                # k from 0
    for part in parts:
        size = 1 if isinstance(part, str) else part[0] * part[2]
        if k < size:
            if isinstance(part, str):
                return part
            return letter(part[1], k % part[2])      # the copies are all the same
        k -= size

parts, length, _ = parse(0)
print(length, letter(parts, k - 1) if k <= length else "-")`, hint: ['Know the length of each part. To find a letter, jump over whole parts; inside a repeated part use % its length.', 'Har hisse ki length pata rakho. Letter dhoondhne ke liye poore hisson ke upar se kood jao; dohraye hisse mein uski length se % lo.'] }),
  prog({ en: '**3.3** `n m k`, then m one-way flights `u v price`. Travel from city 0 to n − 1 with **at most k flights**. Print the cheapest price and, for this price, the smallest number of flights, or `-1`. Prices ≥ 1, n ≥ 2, k ≥ 1.', hi: '**3.3** `n m k`, phir m one-way flights `u v price`. City 0 se n − 1 **zyada se zyada k flights** mein jao. Sabse sasta daam aur us daam par sabse kam flights print karo, ya `-1`. Prices ≥ 1, n ≥ 2, k ≥ 1.', inputs: ['4 5 2\n0 1 10\n1 2 10\n2 3 10\n0 2 35\n1 3 50', '3 1 1\n0 1 5'], gen: '(lambda n: (lambda E: f"{n} {len(E)} {R.randint(1, 4)}" + "".join(f"\\n{a} {b} {R.randint(1, 9)}" for a, b in E))(R.sample([(a, b) for a in range(n) for b in range(n) if a != b], R.randint(0, min(12, n * (n - 1))))))(R.randint(2, 6))', sol: c`import sys

data = list(map(int, sys.stdin.read().split()))
n, m, k = data[:3]
flights = [data[3 + 3 * i:6 + 3 * i] for i in range(m)]
INF = float("inf")
cost = [INF] * n
cost[0] = 0
best, used = INF, 0
for step in range(1, k + 1):
    new = cost[:]                             # use only prices of the round before
    for u, v, price in flights:
        if cost[u] + price < new[v]:
            new[v] = cost[u] + price
    cost = new
    if cost[n - 1] < best:
        best, used = cost[n - 1], step
print(-1 if best == INF else f"{best} {used}")` }),
  prog({ en: '**3.4** Line 1: `n k`, line 2: the place `x y` of a taxi, then n lines `x y` of customers. Print the k customers nearest to the taxi, one per line as `x y`, nearest first; equal distance: smaller x, then smaller y first. k ≤ n.', hi: '**3.4** Line 1: `n k`, line 2: taxi ki jagah `x y`, phir customers ki n lines `x y`. Taxi ke sabse paas ke k customers print karo, har line mein `x y`, paas wala pehle; barabar doori: chhota x, phir chhota y pehle. k ≤ n.', inputs: ['4 2\n1 1\n3 1\n1 2\n5 5\n0 1'], gen: '(lambda n: f"{n} {R.randint(1, n)}\\n{R.randint(-3, 3)} {R.randint(-3, 3)}" + "".join(f"\\n{R.randint(-4, 4)} {R.randint(-4, 4)}" for _ in range(n)))(R.randint(1, 8))', sol: c`import heapq

n, k = map(int, input().split())
tx, ty = map(int, input().split())
customers = [tuple(map(int, input().split())) for _ in range(n)]
nearest = heapq.nsmallest(k, customers, key=lambda q: ((q[0] - tx) ** 2 + (q[1] - ty) ** 2, q[0], q[1]))
for x, y in nearest:
    print(x, y)` }),
  prog({ en: '**3.5** A row of stones: `a[i]` is how far you can jump from stone i at most (1 … a[i] stones forward); −1 marks a **slippery** stone on which you may not land. Start on stone 0 (never slippery), goal: the last stone. Print the fewest jumps or −1.', hi: '**3.5** Pattharon ki line: `a[i]` batata hai patthar i se zyada se zyada kitna aage kood sakte ho (1 … a[i] patthar); −1 **phisalan** wala patthar hai jispar utar nahi sakte. Patthar 0 se shuru (kabhi phisalan nahi), goal: aakhri patthar. Sabse kam jumps ya −1 print karo.', inputs: ['2 3 -1 1 1', '1 -1 2', '0'], gen: '" ".join(map(str, [R.randint(0, 4)] + [R.choice([-1, 0, 1, 2, 3]) for _ in range(R.randint(0, 9))]))', sol: c`from collections import deque

a = list(map(int, input().split()))
n = len(a)
dist = [-1] * n
dist[0] = 0
queue = deque([0])
furthest = 0                                  # stones up to here were already looked at
while queue:
    i = queue.popleft()
    for j in range(max(furthest, i) + 1, min(n - 1, i + a[i]) + 1):
        if a[j] != -1:
            dist[j] = dist[i] + 1
            queue.append(j)
    furthest = max(furthest, min(n - 1, i + a[i]))
print(dist[n - 1])`, hint: ['BFS, but each stone is looked at only once: remember the furthest stone already covered.', 'BFS, par har patthar ek hi baar dekho: sabse door ka dekha hua patthar yaad rakho.'] }),
  prog({ en: '**3.6** Line 1: `start goal` (different words of equal length), line 2: the allowed words. In each step change one letter; every word after the start must be allowed. Print the number of steps of a shortest way and **how many** different shortest ways there are, or `0 0`.', hi: '**3.6** Line 1: `start goal` (barabar length ke alag words), line 2: allowed words. Har step mein ek letter badlo; start ke baad ka har word allowed hona chahiye. Sabse chhote raaste ke steps aur aise **kitne** alag raaste hain print karo, ya `0 0`.', inputs: ['cat dog\ncot cog dot dog cap', 'aa bb\nab ba'], gen: '(lambda w: f"{w[0]} {w[1]}\\n" + " ".join(R.sample(w[1:], len(w) - 1) if R.random() < 0.8 else w[2:]))(R.sample([a + b + c for a in "ab" for b in "abc" for c in "ab"], R.randint(3, 10)))', sol: c`from collections import deque

start, goal = input().split()
allowed = set(input().split())
steps = {start: 0}
ways = {start: 1}
queue = deque([start])
letters = "abcdefghijklmnopqrstuvwxyz"
while queue:
    word = queue.popleft()
    if word == goal:
        break
    for i in range(len(word)):
        for ch in letters:
            new = word[:i] + ch + word[i + 1:]
            if ch == word[i] or new not in allowed:
                continue
            if new not in steps:
                steps[new] = steps[word] + 1
                ways[new] = 0
                queue.append(new)
            if steps[new] == steps[word] + 1:
                ways[new] += ways[word]
if goal in steps:
    print(steps[goal], ways[goal])
else:
    print(0, 0)`, hint: ['Add up the ways of all words one level before.', 'Ek level pehle ke sab words ke raaste jodo.'] }),

  h('Paper 4', 'Paper 4'),
  prog({ en: '**4.1** Line 1: whole numbers in any order, line 2: k ≥ 1. A *ladder* is x, x + k, x + 2k, … with all its members in the list. Print the start and the length of the longest ladder (equal lengths: the smallest start). O(n).', hi: '**4.1** Line 1: kisi bhi kram mein poore numbers, line 2: k ≥ 1. *Ladder* x, x + k, x + 2k, … hai jiske sab members list mein hon. Sabse lambi ladder ki shuruaat aur length print karo (barabar: sabse chhoti shuruaat). O(n).', inputs: ['7 1 4 9 10 11\n3', '5 5\n2'], gen: '" ".join(str(R.randint(-8, 12)) for _ in range(R.randint(1, 12))) + f"\\n{R.randint(1, 4)}"', sol: c`a = set(map(int, input().split()))
k = int(input())
best = (0, 0)                             # (-length, start): the smallest is the best
for x in a:
    if x - k in a:
        continue                          # not the beginning of a ladder
    length = 1
    while x + length * k in a:
        length += 1
    best = min(best, (-length, x))
print(best[1], -best[0])` }),
  prog({ en: '**4.2** Bumper cars on a line, listed from left to right. A positive number is a car driving to the right, a negative one to the left; the absolute value is its weight. All have the same speed. When two meet, the lighter one is out; equal weights: both are out. Print the remaining cars in order (or `none`) and on the next line the number of crashes.', hi: '**4.2** Line par bumper cars, left se right likhi. Positive number right jaane wali car, negative left; absolute value uska weight. Sab ki speed ek. Do milen to halki bahar; barabar weight: dono bahar. Bachi cars kram se (ya `none`) aur agli line mein takkaron ki ginti print karo.', inputs: ['5 10 -5', '8 -8', '-2 -1 3'], gen: '" ".join(str(R.choice([-1, 1]) * R.randint(1, 6)) for _ in range(R.randint(1, 10)))', sol: c`cars = list(map(int, input().split()))
stack, crashes = [], 0
for x in cars:
    alive = True
    while alive and x < 0 and stack and stack[-1] > 0:
        crashes += 1
        if stack[-1] < -x:
            stack.pop()                   # the one on the stack is out, x drives on
        else:
            if stack[-1] == -x:
                stack.pop()
            alive = False
    if alive:
        stack.append(x)
print(*stack if stack else ["none"])
print(crashes)` }),
  prog({ en: '**4.3** Line 1: different numbers, inserted one after the other into an empty search tree. Line 2: `a b`, two numbers of the tree. Print their lowest common ancestor (a number counts as its own ancestor) and the number of edges on the way from a to b.', hi: '**4.3** Line 1: alag numbers, khaali search tree mein ek-ek daale gaye. Line 2: `a b`, tree ke do numbers. Unka lowest common ancestor (number khud ka ancestor maana jaata hai) aur a se b ke raaste ke edges print karo.', inputs: ['8 3 10 1 6 14\n1 6', '5\n5 5'], gen: '(lambda a: " ".join(map(str, a)) + f"\\n{R.choice(a)} {R.choice(a)}")(R.sample(range(30), R.randint(1, 12)))', sol: c`keys = list(map(int, input().split()))
a, b = map(int, input().split())
left, right = {}, {}
root = keys[0]
for k in keys[1:]:
    node = root
    while True:
        side = left if k < node else right
        if node not in side:
            side[node] = k
            break
        node = side[node]

def path(x):
    way = [root]
    while way[-1] != x:
        way.append(left[way[-1]] if x < way[-1] else right[way[-1]])
    return way

pa, pb = path(a), path(b)
common = 0
while common < len(pa) and common < len(pb) and pa[common] == pb[common]:
    common += 1
print(pa[common - 1], len(pa) + len(pb) - 2 * common)` }),
  prog({ en: '**4.4** Line 1: jobs for one oven, each a letter; every job takes one hour. Line 2: `k`. Between two jobs with the same letter there must be **at least k hours** of other jobs or pause. You may choose the order. Print the total time and the number of pause hours in it.', hi: '**4.4** Line 1: ek oven ke jobs, har ek letter; har job ek ghanta. Line 2: `k`. Same letter ke do jobs ke beech **kam se kam k ghante** doosre jobs ya pause hone chahiye. Kram tum chuno. Kul samay aur usme pause ke ghante print karo.', inputs: ['AAABBB\n2', 'ABC\n5'], gen: 'rand_str(R, R.randint(1, 7), "AABC") + f"\\n{R.randint(0, 3)}"', sol: c`from collections import Counter

jobs = input().strip()
k = int(input())
count = Counter(jobs)
most = max(count.values())
with_most = sum(1 for v in count.values() if v == most)
total = max(len(jobs), (most - 1) * (k + 1) + with_most)
print(total, total - len(jobs))`, hint: ['The most frequent letter makes most − 1 blocks of k + 1 hours; at the end all letters with this count follow once.', 'Sabse zyada wala letter k + 1 ghante ke most − 1 blocks banata hai; ant mein itni hi ginti wale sab letters ek baar aate hain.'] }),
  prog({ en: '**4.5** Suitcases with weights (one line, up to 100 of them, total ≤ 10,000) are loaded into two cars. The difference should be as small as possible. Print the weight in the **heavier** car.', hi: '**4.5** Suitcases (ek line mein weights, 100 tak, kul ≤ 10,000) do cars mein rakhne hain. Fark jitna ho sake kam ho. **Bhaari** car ka weight print karo.', inputs: ['8 6 5 4', '7'], gen: '" ".join(str(R.randint(1, 20)) for _ in range(R.randint(1, 9)))', sol: c`w = list(map(int, input().split()))
total = sum(w)
reachable = 1                             # bit s is 1 if the sum s can be made
for x in w:
    reachable |= reachable << x
s = total // 2
while not reachable >> s & 1:
    s -= 1
print(total - s)` }),
  prog({ en: '**4.6** `n m`, then m two-way roads `u v t`: at most t tons may drive on it. A truck goes from 0 to n − 1. Print the largest load that is possible and the smallest number of roads on a way for **this** load, or `-1`. n ≥ 2.', hi: '**4.6** `n m`, phir m two-way roads `u v t`: uspar zyada se zyada t ton. Truck 0 se n − 1 jaata hai. Sabse bada mumkin load aur **is** load ke liye raaste mein sabse kam roads print karo, ya `-1`. n ≥ 2.', inputs: ['4 5\n0 1 8\n1 3 5\n0 2 6\n2 3 6\n0 3 2', '3 1\n0 1 4'], gen: '(lambda n: (lambda E: f"{n} {len(E)}" + "".join(f"\\n{a} {b} {R.randint(1, 5)}" for a, b in E))(R.sample([(a, b) for a in range(n) for b in range(a + 1, n)], R.randint(0, n * (n - 1) // 2))))(R.randint(2, 6))', sol: c`import heapq, sys
from collections import deque

data = list(map(int, sys.stdin.read().split()))
n, m = data[0], data[1]
adj = [[] for _ in range(n)]
for i in range(m):
    u, v, t = data[2 + 3 * i:5 + 3 * i]
    adj[u].append((v, t))
    adj[v].append((u, t))
load = [0] * n
heap = [(-float("inf"), 0)]
while heap:                               # Dijkstra: largest bottleneck first
    d, u = heapq.heappop(heap)
    if load[u]:
        continue
    load[u] = -d
    for v, t in adj[u]:
        if not load[v]:
            heapq.heappush(heap, (-min(-d, t), v))
if not load[n - 1]:
    print(-1)
else:
    limit = load[n - 1]
    dist = {0: 0}
    queue = deque([0])
    while queue:                          # BFS over the roads that are strong enough
        u = queue.popleft()
        for v, t in adj[u]:
            if t >= limit and v not in dist:
                dist[v] = dist[u] + 1
                queue.append(v)
    print(limit, dist[n - 1])`, hint: ['Two steps: first find the load, then a BFS that uses only roads with t ≥ load.', 'Do kadam: pehle load nikaalo, phir sirf t ≥ load wali roads par BFS.'] }),

  h('Paper 5', 'Paper 5'),
  prog({ en: '**5.1** Line 1: whole numbers (any order, maybe negative, maybe repeated), line 2: k. Print the k smallest **positive** whole numbers that are missing in the list. O(n + k).', hi: '**5.1** Line 1: poore numbers (koi bhi kram, negative ya dohraye ho sakte hain), line 2: k. List mein na hone wale k sabse chhote **positive** poore numbers print karo. O(n + k).', inputs: ['3 4 -1 1 1\n3', '7\n2'], gen: '" ".join(str(R.randint(-3, 9)) for _ in range(R.randint(1, 10))) + f"\\n{R.randint(1, 5)}"', sol: c`have = set(map(int, input().split()))
k = int(input())
out, x = [], 1
while len(out) < k:
    if x not in have:
        out.append(x)
    x += 1
print(*out)` }),
  prog({ en: '**5.2** Line 1: a number with up to 100,000 digits (no leading zeros), line 2: k (less than the number of digits). Delete **exactly** k digits so that the remaining number, read from left to right, is as **large** as possible. Print it.', hi: '**5.2** Line 1: 100,000 digits tak ka number (aage zero nahi), line 2: k (digits ki ginti se kam). **Theek** k digits hatao taaki bacha number, left se right padha hua, jitna ho sake **bada** ho. Print karo.', inputs: ['1432219\n3', '1000\n2'], gen: '(lambda s: s + f"\\n{R.randint(0, len(s) - 1)}")(str(R.randint(1, 10 ** R.randint(1, 8))))', sol: c`s = input().strip()
k = int(input())
keep = len(s) - k
stack = []
for ch in s:
    while k > 0 and stack and stack[-1] < ch:
        stack.pop()
        k -= 1
    stack.append(ch)
print("".join(stack[:keep]))`, hint: ['A digit should go if a larger one comes directly behind it. If nothing is left to delete that way, cut at the end.', 'Digit tab hatao jab theek uske peeche bada aaye. Aise kuch na bache to ant se kaato.'] }),
  prog({ en: '**5.3** `r c`, then r lines: `F` burning cell, `T` tree, `#` rock, `.` empty. Every minute the fire jumps from each burning cell to the trees directly above, below, left and right of it. Print the minute in which the last tree catches fire (0 if none does) and the number of trees that never burn.', hi: '**5.3** `r c`, phir r lines: `F` jalta cell, `T` ped, `#` chattaan, `.` khaali. Har minute aag har jalte cell se theek upar, neeche, left, right ke pedon par jaati hai. Aakhri ped kis minute mein jalta hai (koi nahi to 0) aur kitne ped kabhi nahi jalte, print karo.', inputs: ['3 4\nFTT.\n.#TT\nT..T'], gen: '(lambda r, c: f"{r} {c}\\n" + "\\n".join("".join(R.choice("FTTTT#.") for _ in range(c)) for _ in range(r)))(R.randint(1, 5), R.randint(1, 6))', sol: c`from collections import deque

r, c = map(int, input().split())
grid = [list(input()) for _ in range(r)]
queue = deque((i, j, 0) for i in range(r) for j in range(c) if grid[i][j] == "F")
last = 0
while queue:
    i, j, minute = queue.popleft()
    last = minute
    for x, y in ((i + 1, j), (i - 1, j), (i, j + 1), (i, j - 1)):
        if 0 <= x < r and 0 <= y < c and grid[x][y] == "T":
            grid[x][y] = "F"
            queue.append((x, y, minute + 1))
print(last, sum(row.count("T") for row in grid))` }),
  prog({ en: '**5.4** `r c`, then a grid of tolls (≥ 0). Walk from the top left to the bottom right cell, only right or down, and pay the toll of every cell including the first and the last. You have **one** free ticket for one cell of your choice. Print the smallest total.', hi: '**5.4** `r c`, phir tolls (≥ 0) ka grid. Upar left se neeche right cell tak chalo, sirf right ya neeche, aur har cell ka toll do, pehla aur aakhri bhi. Tumhare paas apni pasand ke ek cell ka **ek** free ticket hai. Sabse kam total print karo.', inputs: ['2 3\n1 9 1\n2 2 8', '1 1\n5'], gen: '(lambda r, c: f"{r} {c}\\n" + "\\n".join(" ".join(str(R.randint(0, 9)) for _ in range(c)) for _ in range(r)))(R.randint(1, 5), R.randint(1, 5))', sol: c`r, c = map(int, input().split())
grid = [list(map(int, input().split())) for _ in range(r)]
INF = float("inf")
paid = [[INF] * c for _ in range(r)]      # ticket still in the pocket
used = [[INF] * c for _ in range(r)]      # ticket already used
for i in range(r):
    for j in range(c):
        if i == j == 0:
            before_paid, before_used = 0, INF
        else:
            before_paid = min(paid[i - 1][j] if i else INF, paid[i][j - 1] if j else INF)
            before_used = min(used[i - 1][j] if i else INF, used[i][j - 1] if j else INF)
        paid[i][j] = before_paid + grid[i][j]
        used[i][j] = min(before_used + grid[i][j], before_paid)
print(used[r - 1][c - 1])`, hint: ['Two tables: best total with the ticket still in the pocket, and best total after using it.', 'Do tables: ticket jeb mein hai to best total, aur use karne ke baad ka best total.'] }),
  prog({ en: '**5.5** Boards of width 1 stand side by side; the line gives their heights. Cut the largest possible **square** out of them (its lower edge is on the ground). Print its side length. O(n).', hi: '**5.5** Chaudai 1 ke takhte saath-saath khade hain; line unki heights hai. Unme se sabse bada mumkin **square** kaato (uska neeche ka edge zameen par hi hota hai). Uski side print karo. O(n).', inputs: ['2 4 5 4 3', '1 1'], gen: '" ".join(str(R.randint(0, 7)) for _ in range(R.randint(1, 12)))', sol: c`h = list(map(int, input().split())) + [0]
stack, best = [], 0
for i, x in enumerate(h):
    while stack and h[stack[-1]] >= x:
        height = h[stack.pop()]
        width = i - stack[-1] - 1 if stack else i
        best = max(best, min(height, width))
    stack.append(i)
print(best)`, hint: ['For each board: how far can a block of its height reach to both sides? Then the square has the side min(height, width).', 'Har takhte ke liye: uski height ka block dono taraf kitna ja sakta hai? Phir square ki side min(height, width).'] }),
  prog({ en: '**5.6** `n m`, then m two-way cables `u v` between computers 0 … n − 1 (no cable twice). A computer is a *weak point* if switching it off cuts off computers that were connected before from each other. Print the weak points in increasing order, or `none`. O(n + m).', hi: '**5.6** `n m`, phir computers 0 … n − 1 ke beech m two-way cables `u v` (koi do baar nahi). Computer *weak point* hai agar use band karne se pehle jude computers ek doosre se kat jaayen. Weak points badhte kram mein print karo, ya `none`. O(n + m).', inputs: ['5 5\n0 1\n1 2\n2 0\n1 3\n3 4', '2 1\n0 1'], gen: '(lambda n: (lambda E: f"{n} {len(E)}" + "".join(f"\\n{a} {b}" for a, b in E))(R.sample([(a, b) for a in range(n) for b in range(a + 1, n)], R.randint(0, min(9, n * (n - 1) // 2)))))(R.randint(1, 8))', sol: c`import sys

data = list(map(int, sys.stdin.read().split()))
n, m = data[0], data[1]
adj = [[] for _ in range(n)]
for i in range(m):
    u, v = data[2 + 2 * i], data[3 + 2 * i]
    adj[u].append(v)
    adj[v].append(u)
time, low = [-1] * n, [0] * n
weak = set()
clock = 0
for s in range(n):
    if time[s] != -1:
        continue
    time[s] = low[s] = clock
    clock += 1
    children = 0
    stack = [(s, -1, iter(adj[s]))]
    while stack:
        u, parent, rest = stack[-1]
        for v in rest:
            if time[v] == -1:
                time[v] = low[v] = clock
                clock += 1
                if u == s:
                    children += 1
                stack.append((v, u, iter(adj[v])))
                break
            if v != parent:
                low[u] = min(low[u], time[v])
        else:
            stack.pop()
            if parent != -1:
                low[parent] = min(low[parent], low[u])
                if parent != s and low[u] >= time[parent]:
                    weak.add(parent)
    if children > 1:                      # the start is weak if it has two separate branches
        weak.add(s)
print(*sorted(weak) if weak else ["none"])`, hint: ['Compare with bridges: here low[u] ≥ time[parent] is already enough, and the start of the DFS needs its own rule.', 'Bridges se milao: yahan low[u] ≥ time[parent] hi kaafi hai, aur DFS ki shuruaat ka apna rule hai.'] }),
  tip(`After each paper write one line for each task you missed: which pattern was it, and which sentence of the task could have told you?`,
    `Har paper ke baad chhoote hue har task ki ek line likho: kaunsa pattern tha, aur task ka kaunsa sentence ye bata sakta tha?`),
);
