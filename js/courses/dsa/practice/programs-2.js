// DSA › Contest and interview sets › Full programs, set 2: strings, greedy, structures. Original wording for CodeSeekho.
import { c, p, h, tip, quiz, mcq, prog, lesson } from '../kit.js';

export default lesson('programs-2', 'Full programs, set 2: strings, greedy, structures', 'Poore programs, set 2: strings, greedy, structures',
  p(`The second set of whole programs. The stories are longer now, as in company tests. A method that helps:

1. Underline the **numbers and limits**.
2. Rewrite the task in one sentence without the story. ("Find the smallest difference between two elements.")
3. Ask which lesson that sentence belongs to.
4. Only then think about reading the input.

**Fast input.** For more than about 10⁵ lines use \`import sys\` and \`data = sys.stdin.read().split()\`; then walk through \`data\` with an index. It is ten times faster than \`input()\`.`,
    `Poore programs ka doosra set. Kahaniyan ab lambi hain, company tests ki tarah. Ek tareeka jo madad karta hai:

1. **Numbers aur limits** underline karo.
2. Task ko bina kahani ek vaakya mein likho. ("Do elements ka sabse chhota farq dhoondho.")
3. Poochho wo vaakya kis lesson ka hai.
4. Tabhi input padhne ke baare mein socho.

**Tez input.** Lagbhag 10⁵ se zyada lines ke liye \`import sys\` aur \`data = sys.stdin.read().split()\`; phir index se \`data\` par chalo. \`input()\` se das guna tez.`),
  quiz(
    mcq('200 000 numbers, each on its own line. The best way to read them?', '200 000 numbers, har ek apni line par. Padhne ka sabse achha tareeka?', [['sys.stdin.read().split()', 'sys.stdin.read().split()'], ['input() in a loop', 'loop mein input()'], ['input().split()', 'input().split()']], 0, 'One big read instead of 200 000 small ones.', '200 000 chhote reads ki jagah ek bada.'),
    mcq('"Choose k of n numbers so that max − min is smallest." After sorting, which k do you look at?', '"n mein se k numbers chuno taaki max − min sabse chhota ho." Sort ke baad kaunse k dekhoge?', [['k neighbours', 'k padosi'], ['the k smallest', 'k sabse chhote'], ['the first and the last', 'pehla aur aakhri']], 0, 'A gap in between would only make it worse.', 'Beech mein gap sirf bura karega.'),
  ),

  h('Strings', 'Strings'),
  prog({ en: '**Safe password.** A password is strong with length ≥ 6 and at least one digit, one small letter, one capital letter and one of `!@#$%^&*()-+`. Read n and the password; print how many characters must be added at least.', hi: '**Mazboot password.** Password mazboot hai: length ≥ 6 aur kam se kam ek digit, ek chhota letter, ek bada letter aur `!@#$%^&*()-+` mein se ek. n aur password padho; kam se kam kitne characters jodne honge, print karo.',
    sol: c`n = int(input())
s = input()
kinds = ["0123456789", "abcdefghijklmnopqrstuvwxyz", "ABCDEFGHIJKLMNOPQRSTUVWXYZ", "!@#$%^&*()-+"]
missing = sum(not any(ch in kind for ch in s) for kind in kinds)
print(max(missing, 6 - n))`, inputs: ['4\nq7Bz', '9\nabcdefghi', '1\n+'], gen: '(lambda s: f"{len(s)}\\n{s}")("".join(R.choice("abAB12!#") for _ in range(R.randint(1, 9))))' }),
  prog({ en: '**Only two letters.** Delete **all** copies of some letters so that exactly two different letters remain and they alternate (xyxy…). Read n and the string; print the largest possible length, or 0.', hi: '**Sirf do letters.** Kuch letters ki **saari** copies delete karo taaki theek do alag letters bachein aur wo baari-baari aayein (xyxy…). n aur string padho; sabse badi mumkin length ya 0 print karo.',
    sol: c`from itertools import combinations
input()
s = input()
best = 0
for a, b in combinations(sorted(set(s)), 2):
    rest = [ch for ch in s if ch in (a, b)]
    if all(x != y for x, y in zip(rest, rest[1:])):
        best = max(best, len(rest))
print(best)`, inputs: ['9\nabcabdcab', '3\naaa'], gen: '(lambda s: f"{len(s)}\\n{s}")(rand_str(R, R.randint(1, 10), "abcd"))' }),
  prog({ en: '**Secret letters.** Read n, a text and k. Move every letter k places forwards in the alphabet (after z comes a; capitals stay capitals), leave everything else. Print the result.', hi: '**Secret letters.** n, text aur k padho. Har letter ko alphabet mein k jagah aage karo (z ke baad a; bade letter bade rahein), baaki waisa hi. Result print karo.',
    sol: c`input()
text, k = input(), int(input())
out = []
for ch in text:
    if ch.isalpha():
        base = ord("a") if ch.islower() else ord("A")
        ch = chr((ord(ch) - base + k) % 26 + base)
    out.append(ch)
print("".join(out))`, inputs: ['11\nMeet-at-Nine\n3', '3\nxyZ\n28'], gen: '(lambda s: f"{len(s)}\\n{s}\\n{R.randint(0, 60)}")(rand_str(R, R.randint(1, 10), "azAZmN-!"))' }),
  prog({ en: '**Broken signal.** A satellite sends `SOS` again and again; some letters change on the way. Read the received text (length divisible by 3); print the number of wrong letters.', hi: '**Toota signal.** Satellite baar-baar `SOS` bhejta hai; raaste mein kuch letters badal jaate hain. Mila hua text (length 3 se divide) padho; galat letters ki ginti print karo.',
    sol: c`s = input().strip()
print(sum(a != b for a, b in zip(s, "SOS" * len(s))))`, inputs: ['SOTSOSOOS', 'SOS'], gen: '"".join(R.choice(["SOS", "SOS", "SPS", "OSO", "SOX"]) for _ in range(R.randint(1, 5)))' }),
  prog({ en: '**Hidden name.** Read a name, then q, then q texts. For each print `YES` if the name can be read from left to right inside the text (letters may lie between), else `NO`.', hi: '**Chhupa naam.** Naam, phir q, phir q texts padho. Har ek ke liye `YES` agar naam text ke andar baayen se daayen padha ja sake (beech mein letters chalenge), warna `NO`.',
    sol: c`name = input().strip()
for _ in range(int(input())):
    letters = iter(input())
    print("YES" if all(ch in letters for ch in name) else "NO")`, inputs: ['ravi\n3\nrabbavxi\nriva\nraviravi'], gen: '(lambda n: rand_str(R, R.randint(1, 3), "abc") + f"\\n{n}\\n" + "\\n".join(rand_str(R, R.randint(1, 8), "abc") for _ in range(n)))(R.randint(1, 4))' }),
  prog({ en: '**Heavy runs.** Letter weights: a = 1, b = 2, … z = 26. A run of k equal letters gives the weights w, 2w, …, kw. Read s, q and q numbers; for each print `Yes` if it is one of the possible weights, else `No`.', hi: '**Bhaari runs.** Letter weights: a = 1, b = 2, … z = 26. k barabar letters ki run weights w, 2w, …, kw deti hai. s, q aur q numbers padho; har ek mumkin weights mein ho to `Yes`, warna `No` print karo.',
    sol: c`s = input().strip()
weights, run, before = set(), 0, ""
for ch in s:
    run = run + 1 if ch == before else 1
    before = ch
    weights.add(run * (ord(ch) - 96))
for _ in range(int(input())):
    print("Yes" if int(input()) in weights else "No")`, inputs: ['bbbcaad\n5\n6\n2\n1\n8\n4'], gen: '(lambda n: rand_str(R, R.randint(1, 8), "abd") + f"\\n{n}\\n" + "\\n".join(str(R.randint(1, 14)) for _ in range(n)))(R.randint(1, 5))' }),
  prog({ en: '**Funny words.** Compare a word with its reverse: write the absolute differences of neighbouring letter codes for both. If the two lists are equal, the word is `Funny`, else `Not Funny`. Read q and q words.', hi: '**Mazedaar words.** Word ko ulte se compare karo: dono ke padosi letter codes ke absolute farq likho. Dono lists barabar hon to `Funny`, warna `Not Funny`. q aur q words padho.',
    sol: c`for _ in range(int(input())):
    w = input().strip()
    d = [abs(ord(a) - ord(b)) for a, b in zip(w, w[1:])]
    print("Funny" if d == d[::-1] else "Not Funny")`, inputs: ['3\nbdfd\nabx\nlmnop'], gen: '(lambda n: f"{n}\\n" + "\\n".join(rand_str(R, R.randint(1, 5), "abcz") for _ in range(n)))(R.randint(1, 5))' }),
  prog({ en: '**Gems.** Every stone is a word; each letter is a mineral. Read n and n stones; print how many minerals occur in **every** stone.', hi: '**Ratna.** Har patthar ek word; har letter ek mineral. n aur n patthar padho; kitne minerals **har** patthar mein hain, print karo.',
    sol: c`n = int(input())
common = set(input().strip())
for _ in range(n - 1):
    common &= set(input().strip())
print(len(common))`, inputs: ['3\nmango\nmoon\ngoblinm', '1\naab'], gen: '(lambda n: f"{n}\\n" + "\\n".join(rand_str(R, R.randint(1, 7), "abcde") for _ in range(n)))(R.randint(1, 4))' }),
  prog({ en: '**No 010.** Read n and a string of 0 and 1. Print the fewest single changes (0 ↔ 1) after which `010` no longer occurs.', hi: '**010 nahi.** n aur 0/1 ki string padho. Kam se kam kitne single badlaav (0 ↔ 1) ke baad `010` kahin na aaye, print karo.',
    sol: c`input()
print(input().count("010"))            # change the last 0 of each: that also breaks the next one`, inputs: ['9\n010101010', '4\n0011'], gen: '(lambda s: f"{len(s)}\\n{s}")(rand_str(R, R.randint(1, 12), "01"))' }),
  prog({ en: '**Down to a palindrome.** You may only lower letters (d → c → b → a), one step per operation. Read q and q words; for each print the fewest operations to make it a palindrome.', hi: '**Ghatakar palindrome.** Letters sirf ghata sakte ho (d → c → b → a), har operation ek kadam. q aur q words padho; har ek ko palindrome banane ke kam se kam operations print karo.',
    sol: c`for _ in range(int(input())):
    w = input().strip()
    print(sum(abs(ord(w[i]) - ord(w[-1 - i])) for i in range(len(w) // 2)))`, inputs: ['3\nabd\nlevel\nxyz'], gen: '(lambda n: f"{n}\\n" + "\\n".join(rand_str(R, R.randint(1, 6), "abcdxyz") for _ in range(n)))(R.randint(1, 5))' }),
  prog({ en: '**One letter too many.** Read q and q words. For each print the index of a letter whose removal makes the word a palindrome (the smallest such index), or −1 if it is a palindrome already or impossible.', hi: '**Ek letter zyada.** q aur q words padho. Har ek ke liye us letter ka index print karo jise hatane se word palindrome bane (sabse chhota index), ya −1 agar pehle se palindrome ho ya namumkin.',
    sol: c`def mirror(w):
    return w == w[::-1]

for _ in range(int(input())):
    w = input().strip()
    if mirror(w):
        print(-1)
        continue
    i = 0
    while w[i] == w[-1 - i]:
        i += 1
    j = len(w) - 1 - i                       # the first pair that differs: one of the two must go
    good = [k for k in (i, j) if mirror(w[:k] + w[k + 1:])]
    if not good:
        print(-1)
    else:
        k = good[0]
        while k and w[k - 1] == w[k]:        # equal neighbours to the left give the same word
            k -= 1
        print(k)`, inputs: ['5\nxaay\nbcbc\nabcbad\nnoon\nabcde'], gen: '(lambda n: f"{n}\\n" + "\\n".join((lambda a, k: a[:k] + R.choice("ab") + a[k:])((lambda q: q + q[::-1])(rand_str(R, R.randint(1, 4), "ab")), R.randint(0, 2)) for _ in range(n)))(R.randint(1, 5))' }),
  prog({ en: '**Two halves.** Read q and q words. Cut each in the middle. Print the fewest letters of the first half that must be replaced so that the halves are anagrams, or −1 for odd length.', hi: '**Do aadhe.** q aur q words padho. Har ek ko beech se kaato. Pehle aadhe ke kam se kam kitne letters badalne par dono aadhe anagrams hon, ya odd length par −1, print karo.',
    sol: c`from collections import Counter
for _ in range(int(input())):
    w = input().strip()
    m = len(w) // 2
    print(-1 if len(w) % 2 else sum((Counter(w[:m]) - Counter(w[m:])).values()))`, inputs: ['4\nabccba\nab\naaab\nabc'], gen: '(lambda n: f"{n}\\n" + "\\n".join(rand_str(R, R.randint(1, 8), "abc") for _ in range(n)))(R.randint(1, 5))' }),
  prog({ en: '**The secret door.** A key word opens the door if its letters can be arranged as a palindrome. Read the word; print `YES` or `NO`, and in the first case on the second line the alphabetically smallest such palindrome.', hi: '**Chhupa darwaza.** Key word darwaza kholta hai agar uske letters palindrome ban sakein. Word padho; `YES` ya `NO` print karo, aur pehle case mein doosri line par alphabet mein sabse chhota aisa palindrome.',
    sol: c`from collections import Counter
count = Counter(input().strip())
odd = [ch for ch in count if count[ch] % 2]
if len(odd) > 1:
    print("NO")
else:
    half = "".join(ch * (count[ch] // 2) for ch in sorted(count))
    print("YES")
    print(half + "".join(odd) + half[::-1])`, inputs: ['babacdc', 'abc', 'z'], gen: 'rand_str(R, R.randint(1, 8), "abc")' }),
  prog({ en: '**Nearly even letters.** A string is *valid* if all its letters occur equally often, or if that is true after removing **one** letter. Read s; print `YES` or `NO`.', hi: '**Lagbhag barabar letters.** String *valid* hai agar saare letters barabar baar aate hain, ya **ek** letter hatane ke baad aisa ho. s padho; `YES` ya `NO` print karo.',
    sol: c`from collections import Counter

def equal(count):
    return len({k for k in count.values() if k}) <= 1

count = Counter(input().strip())
ok = equal(count)
for ch in list(count):
    count[ch] -= 1
    ok = ok or equal(count)
    count[ch] += 1
print("YES" if ok else "NO")`, inputs: ['ppqqrr', 'ppqqrrr', 'ppqqrrrr'], gen: '"".join(ch * R.randint(1, 3) for ch in "abcd"[:R.randint(1, 4)])' }),

  h('Greedy', 'Greedy'),
  prog({ en: '**Close friends.** Read n and n numbers. Print the largest group of numbers in which every two differ by at most 1.', hi: '**Paas ke dost.** n aur n numbers padho. Sabse bada group (size) print karo jisme har do numbers ka farq zyada se zyada 1 ho.',
    sol: c`from collections import Counter
input()
count = Counter(map(int, input().split()))
print(max(count[x] + count[x + 1] for x in list(count)))`, inputs: ['8\n3 5 4 4 6 6 5 9', '1\n7'], gen: '(lambda n: f"{n}\\n" + " ".join(str(R.randint(1, 7)) for _ in range(n)))(R.randint(1, 12))' }),
  prog({ en: '**Contests and luck.** Winning contest i costs luck L[i], losing it brings L[i]. Contests are important (1) or not (0); at most k important ones may be lost. Read `n k`, then n lines `L T`. Print the most luck.', hi: '**Contests aur kismat.** Contest i jeetne ka kharcha kismat L[i], haarne par L[i] milti hai. Contests important (1) ya nahi (0); zyada se zyada k important haar sakte ho. `n k`, phir n lines `L T` padho. Sabse zyada kismat print karo.',
    sol: c`n, k = map(int, input().split())
luck, important = 0, []
for _ in range(n):
    x, t = map(int, input().split())
    if t:
        important.append(x)
    else:
        luck += x
important.sort(reverse=True)
print(luck + sum(important[:k]) - sum(important[k:]))`, inputs: ['5 2\n4 1\n7 1\n3 0\n6 1\n1 0', '1 0\n9 1'], gen: '(lambda n: f"{n} {R.randint(0, 4)}\\n" + "\\n".join(f"{R.randint(1, 20)} {R.randint(0, 1)}" for _ in range(n)))(R.randint(1, 8))' }),
  prog({ en: '**Flower shop.** The more flowers a customer has bought already, the more he pays: price · (bought + 1). k friends together buy n flowers. Read `n k` and the prices; print the smallest total.', hi: '**Phoolon ki dukaan.** Customer ne jitne phool pehle khareede, utna zyada deta hai: price · (khareede + 1). k dost milkar n phool khareedte hain. `n k` aur prices padho; sabse kam kul print karo.',
    sol: c`n, k = map(int, input().split())
prices = sorted(map(int, input().split()), reverse=True)       # expensive ones while everybody is new
print(sum(p * (i // k + 1) for i, p in enumerate(prices)))`, inputs: ['5 2\n9 4 6 1 3', '3 5\n1 2 3'], gen: '(lambda n: f"{n} {R.randint(1, 4)}\\n" + " ".join(str(R.randint(1, 20)) for _ in range(n)))(R.randint(1, 8))' }),
  prog({ en: '**Fair packets.** Read n, k and n packet sizes (one per line). Choose k packets so that the difference between the largest and the smallest is as small as possible; print it.', hi: '**Insaaf wale packets.** n, k aur n packet sizes (har line ek) padho. k packets aise chuno ki sabse bade aur chhote ka farq sabse kam ho; wo print karo.',
    sol: c`n, k = int(input()), int(input())
a = sorted(int(input()) for _ in range(n))
print(min(a[i + k - 1] - a[i] for i in range(n - k + 1)))`, inputs: ['6\n3\n14\n3\n9\n11\n30\n4', '1\n1\n5'], gen: '(lambda n: f"{n}\\n{R.randint(1, n)}\\n" + "\\n".join(str(R.randint(1, 50)) for _ in range(n)))(R.randint(1, 9))' }),
  prog({ en: '**Two rows, one rule.** Rows A and B of n numbers and k. Can both be reordered so that A[i] + B[i] ≥ k for every i? Read q; for each query `n k`, A, B. Print `YES`/`NO`.', hi: '**Do lines, ek niyam.** n numbers ki lines A aur B aur k. Kya dono reorder ho sakti hain taaki har i ke liye A[i] + B[i] ≥ k ho? q; har query `n k`, A, B padho. `YES`/`NO` print karo.',
    sol: c`for _ in range(int(input())):
    n, k = map(int, input().split())
    a = sorted(map(int, input().split()))
    b = sorted(map(int, input().split()), reverse=True)
    print("YES" if all(x + y >= k for x, y in zip(a, b)) else "NO")`, inputs: ['2\n3 9\n1 7 4\n6 8 2\n2 5\n1 1\n9 3'], gen: '"1\\n" + (lambda n: f"{n} {R.randint(4, 14)}\\n" + " ".join(str(R.randint(0, 9)) for _ in range(n)) + "\\n" + " ".join(str(R.randint(0, 9)) for _ in range(n)))(R.randint(1, 6))' }),
  prog({ en: '**The largest order in k swaps.** Read `n k` and an order of 1 … n. With at most k swaps of any two elements make the row as large as possible (compared from the left). Print it.', hi: '**k swaps mein sabse bada kram.** `n k` aur 1 … n ka kram padho. Kisi bhi do elements ke zyada se zyada k swaps se line ko (baayen se compare) jitna ho sake bada banao. Print karo.',
    sol: c`n, k = map(int, input().split())
a = list(map(int, input().split()))
place = {x: i for i, x in enumerate(a)}
for i in range(n):
    if k == 0:
        break
    want = n - i
    if a[i] != want:
        j = place[want]
        place[a[i]] = j
        a[i], a[j] = a[j], a[i]
        k -= 1
print(*a)`, inputs: ['6 2\n5 3 6 1 4 2', '2 0\n1 2'], gen: '(lambda n: f"{n} {R.randint(0, 5)}\\n" + " ".join(map(str, R.sample(range(1, n + 1), n))))(R.randint(1, 8))' }),

  h('Structures', 'Structures'),
  prog({ en: '**Range raises.** An account list of n zeros; each of the m lines `a b k` adds k to the places a … b (from 1). Read `n m` and the lines; print the largest value at the end. n up to 10⁷ in the contest: difference array.', hi: '**Range badhao.** n zeros ki list; m lines mein har `a b k`, jagah a … b (1 se) mein k jodti hai. `n m` aur lines padho; ant ki sabse badi value print karo. Contest mein n 10⁷ tak: difference array.',
    sol: c`n, m = map(int, input().split())
change = [0] * (n + 2)
for _ in range(m):
    a, b, k = map(int, input().split())
    change[a] += k
    change[b + 1] -= k
best = now = 0
for x in change:
    now += x
    best = max(best, now)
print(best)`, inputs: ['8 3\n2 5 40\n4 8 25\n1 4 30', '3 0'], gen: '(lambda n, m: f"{n} {m}" + "".join("\\n" + (lambda q: f"{q[0]} {q[1]} {R.randint(1, 50)}")(sorted([R.randint(1, n), R.randint(1, n)])) for _ in range(m)))(R.randint(1, 9), R.randint(0, 6))' }),
  prog({ en: '**Dying plants.** Plants in a row; every night each plant dies that has more pesticide than its left neighbour. Read n and the amounts; print after how many nights no plant dies any more. O(n) with a stack.', hi: '**Marte paudhe.** Line mein paudhe; har raat wo paudha marta hai jisme baayein padosi se zyada pesticide ho. n aur matra padho; kitni raaton baad koi nahi marta, print karo. Stack se O(n).',
    sol: c`input()
stack, longest = [], 0                          # (amount, night on which it dies; 0 = never)
for x in map(int, input().split()):
    night = 0
    while stack and stack[-1][0] >= x:          # these can't kill x; they must be gone first
        night = max(night, stack.pop()[1])
    night = night + 1 if stack else 0
    stack.append((x, night))
    longest = max(longest, night)
print(longest)`, inputs: ['8\n5 7 9 3 8 6 4 10', '3\n3 2 1'], gen: '(lambda n: f"{n}\\n" + " ".join(str(R.randint(1, 9)) for _ in range(n)))(R.randint(1, 10))' }),
  prog({ en: '**Round trip.** n petrol pumps in a circle; pump i gives p[i] litres and it is d[i] km to the next (1 litre per km). Read n and n lines `p d`; print the smallest start index (from 0) from which a truck with an empty tank gets round, or −1.', hi: '**Gol chakkar.** n petrol pumps gol ghere mein; pump i, p[i] litre deta hai aur agla d[i] km door (1 litre har km). n aur n lines `p d` padho; sabse chhota start index (0 se) print karo jahan se khaali tanki wala truck poora chakkar lagaye, ya −1.',
    sol: c`n = int(input())
tank = total = start = 0
for i in range(n):
    p, d = map(int, input().split())
    tank += p - d
    total += p - d
    if tank < 0:                                 # none of start … i can be the beginning
        tank, start = 0, i + 1
print(start if total >= 0 else -1)`, inputs: ['4\n2 6\n9 3\n4 5\n3 3', '1\n1 5'], gen: '(lambda n: f"{n}\\n" + "\\n".join(f"{R.randint(1, 9)} {R.randint(1, 8)}" for _ in range(n)))(R.randint(1, 7))' }),
  prog({ en: '**Castle moves.** Read n, then n lines with `.` and `X`, then `a b c d`. A piece slides any distance along a row or column over free cells. Print the fewest moves from (a, b) to (c, d) (rows and columns from 0), or −1.', hi: '**Qile ki chaal.** n, phir `.` aur `X` ki n lines, phir `a b c d` padho. Goti row ya column mein khaali cells par kitni bhi door khisakti hai. (a, b) se (c, d) tak (0 se) kam se kam moves ya −1 print karo.',
    sol: c`n = int(input())
grid = [input() for _ in range(n)]
a, b, c, d = map(int, input().split())
dist, queue = {(a, b): 0}, [(a, b)]
for i, j in queue:
    for x, y in ((1, 0), (-1, 0), (0, 1), (0, -1)):
        u, v = i + x, j + y
        while 0 <= u < n and 0 <= v < n and grid[u][v] == ".":
            if (u, v) not in dist:
                dist[u, v] = dist[i, j] + 1
                queue.append((u, v))
            u, v = u + x, v + y
print(dist.get((c, d), -1))`, inputs: ['4\n....\n.XX.\n.X..\n....\n0 0 2 2', '1\n.\n0 0 0 0'], gen: '(lambda n: (lambda g, q: f"{n}\\n" + "\\n".join("".join("." if i * n + j in q else g[i][j] for j in range(n)) for i in range(n)) + f"\\n{q[0] // n} {q[0] % n} {q[-1] // n} {q[-1] % n}")([[R.choice("..X") for _ in range(n)] for _ in range(n)], R.sample(range(n * n), min(2, n * n))))(R.randint(1, 6))' }),
);
