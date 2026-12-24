// DSA › Contest and interview sets › Contest set 2 (medium). Original wording and data for CodeSeekho.
import { c, p, h, tip, quiz, mcq, prog, lesson } from '../kit.js';

export default lesson('contest-2', 'Contest set 2: the middle', 'Contest set 2: beech ka level',
  p(`**The middle level.** Now one real idea per problem is needed: two pointers, prefix sums, a small DP, sorting with a proof, a bit of number theory.

**How to find the idea in a contest**

- Read the limits. n ≤ 2 · 10⁵ forbids two loops; n ≤ 5000 allows them.
- Think about the answer for **one fixed** thing: "If the last element is i, what then?" "If the largest number is x, what then?"
- Look for something you can **sort** without changing the answer.
- When a greedy idea comes up, try to break it with three or four numbers. If you can't, write it.

After the contest, solve one problem more than you managed during it (*upsolving*). That is where most of the learning happens.`,
    `**Beech ka level.** Ab har problem mein ek asli idea chahiye: two pointers, prefix sums, chhota DP, saboot ke saath sorting, thodi number theory.

**Contest mein idea kaise dhoondhein**

- Limits padho. n ≤ 2 · 10⁵ do loops mana karta hai; n ≤ 5000 allow karta hai.
- **Ek tay** cheez ke liye jawab socho: "Agar aakhri element i ho to?" "Agar sabse bada number x ho to?"
- Kuch aisa dhoondho jise jawab badle bina **sort** kar sako.
- Greedy idea aaye to use teen-chaar numbers se todne ki koshish karo. Na toote to likho.

Contest ke baad jitna hua usse ek problem zyada solve karo (*upsolving*). Zyadatar seekhna wahin hota hai.`),
  quiz(
    mcq('n ≤ 5000 and 2 seconds. Is O(n²) all right in Python?', 'n ≤ 5000 aur 2 second. Python mein O(n²) theek?', [['25 million simple steps: tight, but often possible with built-in functions', '2.5 crore aasaan steps: tight, par built-in functions se aksar mumkin'], ['Always impossible', 'Hamesha namumkin'], ['O(n³) is fine too', 'O(n³) bhi theek']], 0, 'About 10⁷ simple loop steps per second.', 'Lagbhag 10⁷ aasaan loop steps har second.'),
    mcq('Which numbers have exactly three divisors?', 'Kin numbers ke theek teen divisors hote hain?', [['Squares of primes', 'Primes ke squares'], ['Odd numbers', 'Odd numbers'], ['Products of two primes', 'Do primes ke product']], 0, '1, p, p².', '1, p, p².'),
  ),

  h('Counting and pointers', 'Ginti aur pointers'),
  prog({ en: '**Reading time.** n books in a row need a[i] minutes. You choose a start and read book after book without gaps, only complete ones, within t minutes. Read `n t` and the minutes; print the most books.', hi: '**Padhne ka time.** Line mein n kitaabein, har ek a[i] minutes. Koi shuruaat chuno aur bina gap ek ke baad ek, sirf poori, t minutes mein padho. `n t` aur minutes padho; zyada se zyada kitaabein print karo.',
    sol: c`n, t = map(int, input().split())
a = list(map(int, input().split()))
i = total = best = 0
for j, x in enumerate(a):
    total += x
    while total > t:
        total -= a[i]
        i += 1
    best = max(best, j - i + 1)
print(best)`, inputs: ['6 10\n4 2 5 1 3 6', '2 1\n5 5'], gen: '(lambda n: f"{n} {R.randint(1, 25)}\\n" + " ".join(str(R.randint(1, 9)) for _ in range(n)))(R.randint(1, 10))' }),
  prog({ en: '**Three divisors.** Read n and n numbers (up to 10¹²). For each print `YES` if it has exactly three divisors, else `NO`. Sieve up to 10⁶, or test the root.', hi: '**Teen divisors.** n aur n numbers (10¹² tak) padho. Har ek ke theek teen divisors hon to `YES`, warna `NO` print karo. 10⁶ tak sieve, ya root ka test.',
    sol: c`from math import isqrt

def is_prime(x):
    return x > 1 and all(x % d for d in range(2, isqrt(x) + 1))

input()
for x in map(int, input().split()):
    r = isqrt(x)
    print("YES" if r * r == x and is_prime(r) else "NO")`, inputs: ['6\n9 16 25 1 121 999966000289'], gen: '(lambda n: f"{n}\\n" + " ".join(str(R.choice([R.randint(1, 400), R.randint(1, 60) ** 2])) for _ in range(n)))(R.randint(1, 6))' }),
  prog({ en: '**Close triples.** Read `n d` and n rising places on a line. Count the triples of places whose outer distance is at most d.', hi: '**Paas ke triples.** `n d` aur line par n badhti jagahein padho. Wo triples gino jinki bahari doori zyada se zyada d ho.',
    sol: c`n, d = map(int, input().split())
x = list(map(int, input().split()))
i = total = 0
for j in range(n):                               # j: the right one of the three
    while x[j] - x[i] > d:
        i += 1
    k = j - i
    total += k * (k - 1) // 2
print(total)`, inputs: ['5 4\n1 3 4 6 7', '3 1\n1 5 9'], gen: '(lambda n: f"{n} {R.randint(1, 15)}\\n" + " ".join(map(str, sorted(R.sample(range(30), n)))))(R.randint(1, 10))' }),
  prog({ en: '**Exactly that often.** Read n and n numbers. Print how many you must delete so that every number x that remains occurs exactly x times.', hi: '**Theek utni baar.** n aur n numbers padho. Kitne delete karne honge taaki har bacha number x theek x baar aaye, print karo.',
    sol: c`from collections import Counter
input()
count = Counter(map(int, input().split()))
print(sum(k - x if k >= x else k for x, k in count.items()))`, inputs: ['8\n2 2 3 3 3 3 1 5', '1\n1000000000'], gen: '(lambda n: f"{n}\\n" + " ".join(str(R.randint(1, 5)) for _ in range(n)))(R.randint(1, 14))' }),
  prog({ en: '**Good pairs of topics.** n topics with values a[i] (teacher) and b[i] (students). A pair i < j is good if a[i] + a[j] > b[i] + b[j]. Read n, a, b; print the number of good pairs. n up to 2 · 10⁵.', hi: '**Topics ke achhe pairs.** n topics, values a[i] (teacher) aur b[i] (students). Pair i < j achha hai agar a[i] + a[j] > b[i] + b[j]. n, a, b padho; achhe pairs ki ginti print karo. n 2 · 10⁵ tak.',
    sol: c`n = int(input())
a = list(map(int, input().split()))
b = list(map(int, input().split()))
d = sorted(x - y for x, y in zip(a, b))           # we need d[i] + d[j] > 0
i, j, total = 0, n - 1, 0
while i < j:
    if d[i] + d[j] > 0:
        total += j - i                             # all from i to j - 1 fit to j
        j -= 1
    else:
        i += 1
print(total)`, inputs: ['6\n5 1 7 3 3 9\n2 6 4 4 1 9'], gen: '(lambda n: f"{n}\\n" + " ".join(str(R.randint(1, 9)) for _ in range(n)) + "\\n" + " ".join(str(R.randint(1, 9)) for _ in range(n)))(R.randint(2, 9))' }),
  prog({ en: '**Three pieces with equal sums.** Read n and n numbers. In how many ways can the list be cut into three non-empty pieces with equal sums?', hi: '**Barabar jod ke teen tukde.** n aur n numbers padho. List ko barabar jod wale teen non-empty tukdon mein kitne tareekon se kaat sakte hain?',
    sol: c`n = int(input())
a = list(map(int, input().split()))
total, prefix, first, ways = sum(a), 0, 0, 0
if total % 3 == 0:
    for x in a[:-1]:
        prefix += x
        if prefix == 2 * total // 3:               # second cut here, first cut anywhere before
            ways += first
        if prefix == total // 3:
            first += 1
print(ways)`, inputs: ['5\n1 2 3 0 3', '4\n0 0 0 0', '2\n1 1'], gen: '(lambda n: f"{n}\\n" + " ".join(str(R.randint(-1, 2)) for _ in range(n)))(R.randint(1, 9))' }),

  h('Greedy with a proof', 'Saboot wala greedy'),
  prog({ en: '**Falling trees.** Trees on a line at x[i] (rising) with heights h[i]. Each may be felled to the left (covers [x − h, x]), to the right ([x, x + h]) or left standing; covered parts may not touch other trees or parts. Read n and n lines `x h`; print the most felled trees.', hi: '**Girte ped.** Line par ped x[i] (badhte), heights h[i]. Har ek baayen ([x − h, x]), daayen ([x, x + h]) kaat sakte ho ya khada chhodo; dhaka hissa doosre ped ya hisse ko na chhue. n aur n lines `x h` padho; zyada se zyada kaate ped print karo.',
    sol: c`n = int(input())
trees = [tuple(map(int, input().split())) for _ in range(n)]
end, count = float("-inf"), 0                      # end: the last covered point
for i, (x, height) in enumerate(trees):
    if x - height > end:
        count, end = count + 1, x                  # to the left is always best
    elif i == n - 1 or x + height < trees[i + 1][0]:
        count, end = count + 1, x + height
    else:
        end = x
print(count)`, inputs: ['5\n1 3\n3 1\n7 2\n9 4\n20 1', '1\n5 100'], gen: '(lambda q: f"{len(q)}\\n" + "\\n".join(f"{x} {R.randint(1, 8)}" for x in q))(sorted(R.sample(range(1, 30), R.randint(1, 8))))' }),
  prog({ en: '**Coins in halves.** n is even; you have the coins 2¹, 2², …, 2ⁿ. Split them into two groups of n/2 coins with the smallest possible difference of the sums. Read t and t numbers n; print the differences.', hi: '**Aadhe-aadhe sikke.** n even; sikke 2¹, 2², …, 2ⁿ. n/2 sikkon ke do groups mein baanto, jodon ka farq sabse kam. t aur t numbers n padho; farq print karo.',
    sol: c`for _ in range(int(input())):
    n = int(input())
    # the largest coin goes with the n/2 - 1 smallest ones
    print(2 ** (n // 2 + 1) - 2)`, inputs: ['3\n2\n4\n10'], gen: '(lambda t: f"{t}\\n" + "\\n".join(str(2 * R.randint(1, 15)) for _ in range(t)))(R.randint(1, 5))' }),
  prog({ en: '**Make three equal.** Read `a b c n` (t tests). You give exactly n more coins to three friends with a, b, c coins. Can all three have the same number afterwards? `YES`/`NO`.', hi: '**Teeno barabar.** `a b c n` (t tests) padho. a, b, c sikkon wale teen doston ko theek n aur sikke do. Kya baad mein teeno barabar ho sakte hain? `YES`/`NO`.',
    sol: c`for _ in range(int(input())):
    a, b, d, n = map(int, input().split())
    need = 3 * max(a, b, d) - (a + b + d)
    print("YES" if n >= need and (n - need) % 3 == 0 else "NO")`, inputs: ['4\n4 1 6 13\n9 9 9 2\n1 2 3 3\n5 5 5 6'], gen: '(lambda t: f"{t}\\n" + "\\n".join(" ".join(str(R.randint(1, 8)) for _ in range(3)) + f" {R.randint(1, 20)}" for _ in range(t)))(R.randint(1, 5))' }),
  prog({ en: '**Boxes in boxes.** A box fits into a strictly larger one; each box holds at most one other directly. Read n and the sizes; print the smallest number of visible boxes.', hi: '**Dabbon mein dabbe.** Dabba apne se strictly bade mein aata hai; har dabbe mein seedha zyada se zyada ek. n aur sizes padho; dikhne wale kam se kam dabbe print karo.',
    sol: c`from collections import Counter
input()
print(max(Counter(input().split()).values()))      # equal boxes can never be inside each other`, inputs: ['6\n4 1 4 3 1 4', '3\n1 2 3'], gen: '(lambda n: f"{n}\\n" + " ".join(str(R.randint(1, 5)) for _ in range(n)))(R.randint(1, 10))' }),
  prog({ en: '**The largest product of five.** Read t; for each test n and n numbers (maybe negative). Print the largest product of five numbers at different places.', hi: '**Paanch ka sabse bada product.** t; har test n aur n numbers (negative bhi). Alag jagahon ke paanch numbers ka sabse bada product print karo.',
    sol: c`from math import prod
for _ in range(int(input())):
    input()
    a = sorted(map(int, input().split()))
    # k smallest (k even is interesting, all k are allowed) and 5 - k largest
    print(max(prod(a[:k] + a[len(a) - 5 + k:]) for k in range(6)))`, inputs: ['3\n5\n-2 -3 4 5 -6\n6\n-1 -1 -1 -1 -1 -9\n7\n10 3 -8 -7 1 0 2'], gen: '"1\\n" + (lambda n: f"{n}\\n" + " ".join(str(R.randint(-9, 9)) for _ in range(n)))(R.randint(5, 8))' }),
  prog({ en: '**Teams of coders.** A team needs exactly 3 people: at least one coder and one mathematician; the third may be anybody. Read q, then lines `c m x` (coders, mathematicians, others); print the most teams.', hi: '**Coders ki teams.** Team mein theek 3 log: kam se kam ek coder aur ek mathematician; teesra koi bhi. q, phir lines `c m x` (coders, mathematicians, baaki) padho; zyada se zyada teams print karo.',
    sol: c`for _ in range(int(input())):
    a, b, x = map(int, input().split())
    print(min(a, b, (a + b + x) // 3))`, inputs: ['4\n3 4 1\n10 1 10\n5 5 0\n2 3 9'], gen: '(lambda t: f"{t}\\n" + "\\n".join(f"{R.randint(0, 9)} {R.randint(0, 9)} {R.randint(0, 9)}" for _ in range(t)))(R.randint(1, 5))' }),

  h('Small DP and strings', 'Chhota DP aur strings'),
  prog({ en: '**Turn or don\'t turn.** n words; turning word i round costs c[i]. The list must be in alphabetical order (≤) without changing places. Read n, the costs, then the words; print the smallest cost or −1.', hi: '**Palto ya nahi.** n words; word i ko ulta karne ka kharcha c[i]. Jagah badle bina list alphabet ke kram (≤) mein honi chahiye. n, kharche, phir words padho; sabse kam kharcha ya −1 print karo.',
    sol: c`n = int(input())
cost = list(map(int, input().split()))
INF = float("inf")
best = {"": 0}                                     # last word as it stands -> smallest cost
for i in range(n):
    w = input().strip()
    new = {}
    for form, price in ((w, 0), (w[::-1], cost[i])):
        k = min((v for last, v in best.items() if last <= form), default=INF) + price
        if k < new.get(form, INF):
            new[form] = k
    best = new
print(min(best.values(), default=-1))`, inputs: ['3\n4 2 7\ncab\nbca\nabd', '2\n1 1\nzz\naa'], gen: '(lambda n: f"{n}\\n" + " ".join(str(R.randint(0, 9)) for _ in range(n)) + "\\n" + "\\n".join(rand_str(R, R.randint(1, 3), "abc") for _ in range(n)))(R.randint(1, 6))' }),
  prog({ en: '**Consecutive values.** Read n and n numbers. Find the longest subsequence x, x + 1, x + 2, …; print its length and on the next line the places (from 1) of one: built from the **last** possible value backwards; for each value take the latest fitting place. If several values can end it, take the one whose end comes first in the list.', hi: '**Lagatar values.** n aur n numbers padho. Sabse lambi subsequence x, x + 1, x + 2, … dhoondho; length aur agli line par uski jagahein (1 se) print karo: aakhri value se ulta; har value ke liye sabse baad ki fit hoti jagah. Kai end ho sakein to list mein pehle aane wala.',
    sol: c`n = int(input())
a = list(map(int, input().split()))
best, end, length = {}, 0, 0
for i, x in enumerate(a):
    best[x] = best.get(x - 1, 0) + 1
    if best[x] > length:
        end, length = i, best[x]
want, places = a[end], []
for i in range(end, -1, -1):
    if a[i] == want and len(places) < length:
        places.append(i + 1)
        want -= 1
print(length)
print(*reversed(places))`, inputs: ['8\n5 3 4 6 5 7 6 8', '3\n9 9 9'], gen: '(lambda n: f"{n}\\n" + " ".join(str(R.randint(1, 6)) for _ in range(n)))(R.randint(1, 10))' }),
  prog({ en: '**Divisible by eight.** Delete some digits (not all) of a number with up to 100 digits so that the rest is divisible by 8 (leading zeros not allowed, except the number 0). Print `NO`, or `YES` and the smallest such number.', hi: '**Aath se divide.** 100 digits tak ke number ke kuch digits (sab nahi) delete karo taaki bacha 8 se divide ho (aage zero nahi, sirf number 0 chalega). `NO`, ya `YES` aur sabse chhota aisa number print karo.',
    sol: c`s = input().strip()

def inside(t):
    it = iter(s)
    return all(ch in it for ch in t)

# if a longer number works, its last three digits (or fewer) work as well
found = next((x for x in range(0, 1000, 8) if inside(str(x))), None)
if found is None:
    print("NO")
else:
    print("YES")
    print(found)`, inputs: ['7352', '111111', '1070'], gen: 'str(R.randint(1, 10 ** R.randint(1, 6)))' }),
  prog({ en: '**Balanced remainders.** n is divisible by 3. A step adds 1 to a number. Read n and the numbers; print the fewest steps until the remainders 0, 1, 2 (mod 3) occur equally often.', hi: '**Barabar remainders.** n, 3 se divide hota hai. Ek step number mein 1 jodta hai. n aur numbers padho; remainders 0, 1, 2 (mod 3) barabar baar aane tak kam se kam steps print karo.',
    sol: c`n = int(input())
count = [0] * 3
for x in map(int, input().split()):
    count[x % 3] += 1
steps = 0
for r in (0, 1, 2, 0, 1):                         # pass the surplus on, once round the circle and a bit more
    extra = max(0, count[r] - n // 3)
    count[r] -= extra
    count[(r + 1) % 3] += extra
    steps += extra
print(steps)`, inputs: ['6\n0 2 5 5 4 8', '3\n1 1 1'], gen: '(lambda n: f"{n}\\n" + " ".join(str(R.randint(0, 9)) for _ in range(n)))(3 * R.randint(1, 3))' }),
  prog({ en: '**The way home from the park.** Rooted tree with root 1; some vertices have a cat (1). Read `n m`, the cats, then n − 1 edges. Print the number of leaves that can be reached from the root without meeting **more than m** consecutive vertices with cats.', hi: '**Park se ghar.** Root 1 wala tree; kuch vertices par billi (1). `n m`, billiyan, phir n − 1 edges padho. Root se un leaves ki ginti print karo jin tak pahunchne mein lagatar **m se zyada** billi wale vertices na aayein.',
    sol: c`n, m = map(int, input().split())
cat = [0] + list(map(int, input().split()))
near = [[] for _ in range(n + 1)]
for _ in range(n - 1):
    a, b = map(int, input().split())
    near[a].append(b)
    near[b].append(a)
leaves, stack = 0, [(1, 0, 0)]                     # vertex, parent, cats in a row so far
while stack:
    v, parent, row = stack.pop()
    row = row + 1 if cat[v] else 0
    if row > m:
        continue
    kids = [w for w in near[v] if w != parent]
    leaves += not kids
    stack.extend((w, v, row) for w in kids)
print(leaves)`, inputs: ['7 1\n1 0 1 1 0 0 1\n1 2\n1 3\n2 4\n2 5\n3 6\n3 7', '2 1\n1 1\n1 2'], gen: '(lambda n: f"{n} {R.randint(1, 3)}\\n" + " ".join(str(R.randint(0, 1)) for _ in range(n)) + "".join(f"\\n{R.randint(1, i - 1)} {i}" for i in range(2, n + 1)))(R.randint(2, 10))' }),
  prog({ en: '**The strongest window.** For each size k = 1 … n: the largest value among the minimums of all windows of size k. Read n and the numbers; print the n answers. O(n) with a stack.', hi: '**Sabse mazboot window.** Har size k = 1 … n ke liye: size k ki saari windows ke minimums mein sabse bada. n aur numbers padho; n jawab print karo. Stack se O(n).',
    sol: c`n = int(input())
a = list(map(int, input().split()))
left, right, stack = [-1] * n, [n] * n, []         # nearest smaller element on both sides
for i, x in enumerate(a):
    while stack and a[stack[-1]] >= x:
        right[stack.pop()] = i
    left[i] = stack[-1] if stack else -1
    stack.append(i)
best = [0] * (n + 2)
for i, x in enumerate(a):
    size = right[i] - left[i] - 1                  # the largest window in which x is the minimum
    best[size] = max(best[size], x)
for k in range(n - 1, 0, -1):
    best[k] = max(best[k], best[k + 1])
print(*best[1:n + 1])`, inputs: ['7\n3 8 5 6 2 7 4', '1\n9'], gen: '(lambda n: f"{n}\\n" + " ".join(str(R.randint(1, 12)) for _ in range(n)))(R.randint(1, 9))' }),
  prog({ en: '**Never two equal neighbours.** Read s (small letters). Print the fewest letters that must be changed so that no two neighbours are equal, and one result: change the second letter of each equal pair, to the smallest letter different from both neighbours.', hi: '**Do barabar padosi nahi.** s (chhote letters) padho. Kam se kam kitne letters badalne honge taaki koi do padosi barabar na hon, aur ek result print karo: har barabar jode ka doosra letter badlo, dono padosiyon se alag sabse chhote letter mein.',
    sol: c`s = list(input().strip()) + [""]
changes = 0
for i in range(1, len(s) - 1):
    if s[i] == s[i - 1]:
        s[i] = next(ch for ch in "abc" if ch not in (s[i - 1], s[i + 1]))
        changes += 1
print(changes)
print("".join(s))`, inputs: ['aaabbzz', 'xy'], gen: 'rand_str(R, R.randint(1, 10), "aab")' }),
  prog({ en: '**Coffee temperatures.** n recipes, recipe i is good for the temperatures l … r. A temperature is fine if at least k recipes recommend it. Read `n k q`, the recipes, then q questions `a b`: how many fine temperatures lie in a … b? (Temperatures ≤ 200 000.)', hi: '**Coffee ka temperature.** n recipes, recipe i, l … r temperatures ke liye achhi. Temperature theek hai agar kam se kam k recipes kahein. `n k q`, recipes, phir q sawaal `a b` padho: a … b mein kitne theek temperatures? (Temperatures ≤ 200 000.)',
    sol: c`n, k, q = map(int, input().split())
TOP = 200001
change = [0] * (TOP + 1)
for _ in range(n):
    a, b = map(int, input().split())
    change[a] += 1
    change[b + 1] -= 1
fine, now = [0] * (TOP + 1), 0
for x in range(1, TOP + 1):
    now += change[x]
    fine[x] = fine[x - 1] + (now >= k)              # prefix sums over the good ones
for _ in range(q):
    a, b = map(int, input().split())
    print(fine[b] - fine[a - 1])`, inputs: ['3 2 3\n90 96\n93 99\n95 102\n92 94\n90 105\n97 97'], n: 12, gen: '(lambda n, q, pr: f"{n} {R.randint(1, 3)} {q}\\n" + "\\n".join(pr() for _ in range(n + q)))(R.randint(1, 5), R.randint(1, 4), lambda: (lambda a: f"{a} {a + R.randint(0, 9)}")(R.randint(1, 15)))' }),
);
