// DSA › Contest and interview sets › Full programs, set 1. Original wording for CodeSeekho.
import { c, p, h, tip, quiz, mcq, prog, lesson } from '../kit.js';

export default lesson('programs-1', 'Full programs, set 1: input, output, simulation', 'Poore programs, set 1: input, output, simulation',
  p(`In college tests and in many company tests you write a **whole program**: read from the keyboard (standard input), print the answer (standard output). A single wrong space can cost the point.

**The five lines you need again and again**

\`\`\`
n = int(input())                          # one number
a, b = map(int, input().split())          # several numbers on a line
row = list(map(int, input().split()))     # a list
grid = [input() for _ in range(n)]        # n lines
print(*row)                               # with spaces, without brackets
\`\`\`

The tasks here have the form of such tests, with our own stories and numbers. The Input box already holds the first example, so you can press Run right away.`,
    `College tests mein aur kai company tests mein tum **poora program** likhte ho: keyboard (standard input) se padho, jawab print karo (standard output). Ek galat space point le sakta hai.

**Paanch lines jo baar-baar chahiye**

\`\`\`
n = int(input())                          # ek number
a, b = map(int, input().split())          # ek line mein kai numbers
row = list(map(int, input().split()))     # list
grid = [input() for _ in range(n)]        # n lines
print(*row)                               # spaces ke saath, bina brackets
\`\`\`

Yahan ke tasks aise tests ke roop mein hain, hamari apni kahaniyon aur numbers ke saath. Input box mein pehla example pehle se hai, to turant Run daba sakte ho.`),
  quiz(
    mcq('What does `print(*[1, 2, 3])` print?', '`print(*[1, 2, 3])` kya print karta hai?', ['1 2 3', '[1, 2, 3]', '1, 2, 3', '123'], 0, 'The star unpacks the list.', 'Star list ko khol deta hai.'),
    mcq('The input line is `3 4 5`. What is `input().split()`?', 'Input line `3 4 5` hai. `input().split()` kya hai?', [["['3', '4', '5'] (strings)", "['3', '4', '5'] (strings)"], ['[3, 4, 5] (numbers)', '[3, 4, 5] (numbers)'], ["'345'", "'345'"]], 0, 'Convert with int before you calculate.', 'Calculate karne se pehle int mein badlo.'),
  ),

  h('Warm-up', 'Warm-up'),
  prog({ en: '**Three rounds, two friends.** Read the points of Asha (three numbers) and of Bala (three numbers). Each round the larger number wins one star; equal: nobody. Print the stars `asha bala`.', hi: '**Teen rounds, do dost.** Asha ke points (teen numbers) aur Bala ke (teen numbers) padho. Har round bada number ek star jeetta hai; barabar: koi nahi. Stars `asha bala` print karo.',
    sol: c`a = list(map(int, input().split()))
b = list(map(int, input().split()))
print(sum(x > y for x, y in zip(a, b)), sum(x < y for x, y in zip(a, b)))`, inputs: ['7 4 9\n5 4 10', '1 1 1\n1 1 1'], gen: '"\\n".join(" ".join(str(R.randint(1, 9)) for _ in range(3)) for _ in range(2))' }),
  prog({ en: '**Warm days.** Read n and n temperatures (whole numbers). Print the average with one decimal, then how many days were warmer than the average, then the numbers of these days (from 1) on one line (an empty line if there are none).', hi: '**Garam din.** n aur n temperatures (poore numbers) padho. Average ek decimal ke saath, phir average se zyada garam dinon ki ginti, phir un dinon ke numbers (1 se) ek line mein (koi na ho to khaali line).',
    sol: c`n = int(input())
t = list(map(int, input().split()))
average = sum(t) / n
print(f"{average:.1f}")
warm = [day for day, x in enumerate(t, 1) if x * n > sum(t)]      # compared without division: exact
print(len(warm))
print(*warm)`, inputs: ['5\n31 28 35 30 33', '3\n20 20 20'], gen: '(lambda n: f"{n}\\n" + " ".join(str(R.randint(-5, 40)) for _ in range(n)))(R.randint(1, 9))' }),
  prog({ en: '**Right-hand stairs.** Read n. Print a staircase of `#` with n lines that leans to the right: the last line has no space.', hi: '**Daayen ki seedhi.** n padho. `#` ki n lines wali seedhi print karo jo daayen jhuki ho: aakhri line mein koi space nahi.',
    sol: c`n = int(input())
for i in range(1, n + 1):
    print(("#" * i).rjust(n))`, inputs: ['4', '1'], gen: 'str(R.randint(1, 9))' }),
  prog({ en: '**Leave one out.** Read five numbers. Print the smallest and the largest sum of four of them.', hi: '**Ek chhodo.** Paanch numbers padho. Unme se chaar ka sabse chhota aur sabse bada jod print karo.',
    sol: c`a = list(map(int, input().split()))
print(sum(a) - max(a), sum(a) - min(a))`, inputs: ['12 40 7 33 25', '5 5 5 5 5'], gen: '" ".join(str(R.randint(1, 99)) for _ in range(5))' }),
  prog({ en: '**12-hour to 24-hour clock.** Read a time like `09:15:30PM`. Print it in 24-hour form (`12:…AM` is `00:…`).', hi: '**12 se 24 ghante ki ghadi.** `09:15:30PM` jaisa time padho. 24-ghante roop mein print karo (`12:…AM`, `00:…` hai).',
    sol: c`t = input().strip()
hour = int(t[:2]) % 12 + (12 if t.endswith("PM") else 0)
print(f"{hour:02}{t[2:-2]}")`, inputs: ['09:15:30PM', '12:07:08AM', '12:30:00PM'], gen: 'f"{R.randint(1, 12):02}:{R.randint(0, 59):02}:{R.randint(0, 59):02}{R.choice(["AM", "PM"])}"' }),
  prog({ en: '**Kind rounding.** Read n, then n marks (one per line). A mark below 38 stays. Otherwise, if the next multiple of 5 is less than 3 away, the mark is raised to it. Print the new marks, one per line.', hi: '**Meherbaan rounding.** n, phir n marks (har line ek) padho. 38 se kam wahi rahta hai. Warna agla 5 ka multiple 3 se kam door ho to marks us tak badhte hain. Naye marks print karo, har line ek.',
    sol: c`for _ in range(int(input())):
    m = int(input())
    gap = -m % 5
    print(m + gap if m >= 38 and gap < 3 else m)`, inputs: ['5\n83\n56\n39\n30\n100'], gen: '(lambda n: f"{n}\\n" + "\\n".join(str(R.randint(0, 100)) for _ in range(n)))(R.randint(1, 8))' }),
  prog({ en: '**Do they meet?** Two kangaroos start at x1 and x2 and jump v1 and v2 metres at the same moment, again and again. Read `x1 v1 x2 v2`. Print the number of jumps after which they are at the same place for the first time, or `never`.', hi: '**Kya milenge?** Do kangaroo x1 aur x2 se shuru, ek saath v1 aur v2 metre baar-baar koodte hain. `x1 v1 x2 v2` padho. Kitne jumps baad pehli baar ek jagah, ya `never` print karo.',
    sol: c`x1, v1, x2, v2 = map(int, input().split())
if x1 == x2:
    print(0)
elif v1 != v2 and (x2 - x1) % (v1 - v2) == 0 and (x2 - x1) // (v1 - v2) > 0:
    print((x2 - x1) // (v1 - v2))
else:
    print("never")`, inputs: ['2 5 10 3', '4 1 6 2', '1 1 1 1'], gen: 'f"{R.randint(0, 9)} {R.randint(1, 5)} {R.randint(0, 9)} {R.randint(1, 5)}"' }),
  prog({ en: '**Between two lists.** Read `n m`, then a list of n numbers and a list of m numbers. Count the whole numbers x such that every number of the first list divides x and x divides every number of the second.', hi: '**Do lists ke beech.** `n m`, phir n numbers aur m numbers ki list padho. Wo poore numbers x gino jinhe pehli list ka har number divide kare aur jo doosri ke har number ko divide karein.',
    sol: c`input()
a = list(map(int, input().split()))
b = list(map(int, input().split()))
print(sum(all(x % y == 0 for y in a) and all(y % x == 0 for y in b) for x in range(1, min(b) + 1)))`, inputs: ['2 2\n2 3\n24 36', '1 1\n5\n7'], gen: '(lambda n, m: f"{n} {m}\\n" + " ".join(str(R.choice([1, 2, 3, 4, 6])) for _ in range(n)) + "\\n" + " ".join(str(R.choice([12, 24, 36, 48, 60, 30])) for _ in range(m)))(R.randint(1, 3), R.randint(1, 3))' }),
  prog({ en: '**Records.** Read n and the points of n games in order. The first game sets both records. Print how often the **best** record and how often the **worst** record was broken later.', hi: '**Records.** n aur n games ke points kram mein padho. Pehla game dono records banata hai. Baad mein **best** record kitni baar aur **worst** record kitni baar toota, print karo.',
    sol: c`input()
a = list(map(int, input().split()))
low = high = a[0]
up = down = 0
for x in a[1:]:
    if x > high:
        high, up = x, up + 1
    elif x < low:
        low, down = x, down + 1
print(up, down)`, inputs: ['8\n12 15 9 15 22 7 7 30', '1\n3'], gen: '(lambda n: f"{n}\\n" + " ".join(str(R.randint(0, 30)) for _ in range(n)))(R.randint(1, 10))' }),
  prog({ en: '**Birthday chocolate.** Read n and the numbers on the n pieces of a chocolate bar, then `d m`. In how many ways can you break off m neighbouring pieces with the sum d?', hi: '**Birthday chocolate.** n aur chocolate ke n tukdon ke numbers, phir `d m` padho. Jod d wale m padosi tukde kitne tareekon se tod sakte ho?',
    sol: c`n = int(input())
a = list(map(int, input().split()))
d, m = map(int, input().split())
print(sum(sum(a[i:i + m]) == d for i in range(n - m + 1)))`, inputs: ['7\n3 1 2 2 4 1 3\n5 2', '1\n6\n6 1'], gen: '(lambda n: f"{n}\\n" + " ".join(str(R.randint(1, 5)) for _ in range(n)) + f"\\n{R.randint(1, 12)} {R.randint(1, n)}")(R.randint(1, 9))' }),

  h('Implementation', 'Implementation'),
  prog({ en: '**Bird watching.** Read n and n type numbers. Print the most frequent type (the smallest number if equal).', hi: '**Pakshi dekhna.** n aur n type numbers padho. Sabse zyada baar aaya type print karo (barabar: sabse chhota number).',
    sol: c`input()
a = list(map(int, input().split()))
print(min(set(a), key=lambda x: (-a.count(x), x)))`, inputs: ['9\n6 2 2 7 7 6 3 1 7', '4\n9 2 9 2'], gen: '(lambda n: f"{n}\\n" + " ".join(str(R.randint(1, 5)) for _ in range(n)))(R.randint(1, 12))' }),
  prog({ en: '**Turning pages.** A book has n pages; page 1 is on the right side when you open it, then 2–3, 4–5 … Read n and p. Print the fewest page turns to reach page p, from the front or from the back.', hi: '**Panne palatna.** Kitaab mein n pages; kholne par page 1 daayen, phir 2–3, 4–5 … n aur p padho. Page p tak aage ya peeche se kam se kam kitne panne palatne honge, print karo.',
    sol: c`n, p = int(input()), int(input())
print(min(p // 2, n // 2 - p // 2))`, inputs: ['11\n8', '9\n3', '1\n1'], gen: '(lambda n: f"{n}\\n{R.randint(1, n)}")(R.randint(1, 40))' }),
  prog({ en: '**Hike with valleys.** Read n and a string of n steps `U`/`D`. The hike begins and ends at sea level. Print the number of valleys (parts below sea level) and the depth of the deepest one.', hi: '**Ghaatiyon wali trek.** n aur n steps `U`/`D` ki string padho. Trek sea level par shuru aur khatam. Ghaatiyon (sea level se neeche ke hisse) ki ginti aur sabse gehri ki depth print karo.',
    sol: c`input()
level = valleys = deepest = 0
for ch in input():
    level += 1 if ch == "U" else -1
    if ch == "U" and level == 0:
        valleys += 1                            # came up from below
    deepest = min(deepest, level)
print(valleys, -deepest)`, inputs: ['10\nUUDDDDUUDU', '2\nUD'], gen: '(lambda k: (lambda s: f"{len(s)}\\n{s}")("".join(R.choice(["UD", "DU", "DDUU", "UUDD", "DUDDUU"[:6]]) for _ in range(k))))(R.randint(1, 6))'.replace('"DUDDUU"[:6]', '"DDUDUU"') }),
  prog({ en: '**Keyboard and mouse.** Read `budget n m`, the prices of n keyboards and of m mice. Print the largest amount you can spend on exactly one of each within the budget, or −1.', hi: '**Keyboard aur mouse.** `budget n m`, n keyboards aur m mice ke prices padho. Budget mein theek ek-ek par zyada se zyada kitna kharch kar sakte ho, ya −1 print karo.',
    sol: c`budget, n, m = map(int, input().split())
keys = sorted(map(int, input().split()))
mice = sorted(map(int, input().split()), reverse=True)
best, j = -1, 0
for x in keys:                                   # two pointers: x grows, the mouse gets cheaper
    while j < m and x + mice[j] > budget:
        j += 1
    if j == m:
        break
    best = max(best, x + mice[j])
print(best)`, inputs: ['20 3 2\n9 14 5\n12 7', '6 1 1\n4\n5'], gen: '(lambda n, m: f"{R.randint(1, 40)} {n} {m}\\n" + " ".join(str(R.randint(1, 25)) for _ in range(n)) + "\\n" + " ".join(str(R.randint(1, 25)) for _ in range(m)))(R.randint(1, 6), R.randint(1, 6))' }),
  prog({ en: '**Leaderboard with shared ranks.** Equal points share a rank, and the next rank follows without a gap (70 60 60 50 → 1 2 2 3). Read n and the points of the board (falling), then m and your points in m games (rising). After each game print your rank, one per line.', hi: '**Saanjhe rank wala leaderboard.** Barabar points ka rank same, agla rank bina gap (70 60 60 50 → 1 2 2 3). n aur board ke points (ghat-te), phir m aur m games mein tumhare points (badhte) padho. Har game ke baad apna rank print karo, har line ek.',
    sol: c`input()
board = sorted(set(map(int, input().split())), reverse=True)
input()
i = len(board)                                   # my points only grow: the pointer moves only upwards
for x in map(int, input().split()):
    while i and x >= board[i - 1]:
        i -= 1
    print(i + 1)`, inputs: ['6\n90 80 80 65 30 30\n5\n10 30 70 80 95', '1\n5\n1\n5'], gen: '(lambda n, m: f"{n}\\n" + " ".join(map(str, sorted((R.randint(1, 30) for _ in range(n)), reverse=True))) + f"\\n{m}\\n" + " ".join(map(str, sorted(R.randint(1, 35) for _ in range(m)))))(R.randint(1, 9), R.randint(1, 6))' }),
  prog({ en: '**The growing plant.** In spring the plant doubles its height, in summer it grows by 1 m; it begins with 1 m in spring. Read T and T numbers of half-years; print the height after each.', hi: '**Badhta paudha.** Basant mein paudhe ki height double, garmi mein 1 m badhti hai; basant mein 1 m se shuru. T aur T half-years ki gintiyan padho; har ek ke baad height print karo.',
    sol: c`for _ in range(int(input())):
    height = 1
    for season in range(int(input())):
        height = height * 2 if season % 2 == 0 else height + 1
    print(height)`, inputs: ['4\n2\n5\n0\n7'], gen: '(lambda n: f"{n}\\n" + "\\n".join(str(R.randint(0, 20)) for _ in range(n)))(R.randint(1, 5))' }),
  prog({ en: '**The bad last sweet.** n prisoners sit in a circle (1 … n); m sweets are given out one by one, beginning at s. The last sweet tastes awful. Read `n m s`; print who gets it.', hi: '**Aakhri kharab mithai.** n qaidi gol ghere mein (1 … n); m mithaiyan ek-ek karke s se shuru banti jaati hain. Aakhri bahut buri hai. `n m s` padho; kise milti hai, print karo.',
    sol: c`n, m, s = map(int, input().split())
print((s + m - 2) % n + 1)`, inputs: ['6 4 5', '8 30 3', '1 9 1'], gen: '(lambda n: f"{n} {R.randint(1, 60)} {R.randint(1, n)}")(R.randint(1, 12))' }),
  prog({ en: '**Clouds.** Read n and a row of 0/1 (0 = safe cloud, 1 = thunder; first and last are safe, never two 1s side by side). From a cloud you jump 1 or 2 forwards, only to safe clouds. Print the fewest jumps to the last cloud.', hi: '**Baadal.** n aur 0/1 ki line (0 = safe, 1 = bijli; pehla aur aakhri safe, do 1 kabhi saath nahi) padho. Baadal se 1 ya 2 aage, sirf safe par. Aakhri baadal tak kam se kam jumps print karo.',
    sol: c`n = int(input())
cloud = list(map(int, input().split()))
i = jumps = 0
while i < n - 1:
    i += 2 if i + 2 < n and cloud[i + 2] == 0 else 1
    jumps += 1
print(jumps)`, inputs: ['9\n0 0 0 1 0 0 0 1 0', '2\n0 0'], gen: '(lambda s: f"{len(s)}\\n" + " ".join(s))("0" + "".join(R.choice(["0", "10"]) for _ in range(R.randint(0, 9))))' }),
  prog({ en: '**Type and delete.** One operation appends a letter to s or deletes the last one (deleting from an empty string is allowed and does nothing). Read s, t and k. Can s become t with **exactly** k operations? Print `Yes` or `No`.', hi: '**Likho aur mitao.** Ek operation s mein letter jodta ya aakhri mitata hai (khaali string se mitana chalega, kuch nahi hota). s, t aur k padho. Kya s **theek** k operations mein t ban sakti hai? `Yes` ya `No` print karo.',
    sol: c`s, t, k = input().strip(), input().strip(), int(input())
same = 0
while same < min(len(s), len(t)) and s[same] == t[same]:
    same += 1
need = len(s) + len(t) - 2 * same
print("Yes" if k >= len(s) + len(t) or k >= need and (k - need) % 2 == 0 else "No")`, inputs: ['monday\nmoney\n5', 'dog\ndog\n9', 'cats\ncat\n2'], gen: 'f"{rand_str(R, R.randint(1, 4), "ab")}\\n{rand_str(R, R.randint(1, 4), "ab")}\\n{R.randint(1, 10)}"' }),
  prog({ en: '**Cutting sticks.** Read n and n stick lengths. Repeat: print the number of sticks, then cut the length of the shortest from **every** stick and throw away those of length 0, until nothing is left.', hi: '**Lakdi kaatna.** n aur n lakdiyon ki lengths padho. Dohrao: lakdiyon ki ginti print karo, phir **har** lakdi se sabse chhoti ki length kaato aur 0 length wali phenko, jab tak kuch na bache.',
    sol: c`input()
a = sorted(map(int, input().split()))
i = 0
while i < len(a):
    print(len(a) - i)
    j = i
    while j < len(a) and a[j] == a[i]:            # all the shortest ones vanish together
        j += 1
    i = j`, inputs: ['7\n6 3 3 9 1 6 3', '1\n3'], gen: '(lambda n: f"{n}\\n" + " ".join(str(R.randint(1, 8)) for _ in range(n)))(R.randint(1, 9))' }),
  prog({ en: '**No sum divisible by k.** Read `n k` and n different numbers. Print the size of the largest subset in which no two numbers have a sum divisible by k. Count remainders.', hi: '**k se divide na ho.** `n k` aur n alag numbers padho. Sabse bade subset ka size print karo jisme koi do numbers ka jod k se divide na ho. Remainders gino.',
    sol: c`n, k = map(int, input().split())
count = [0] * k
for x in map(int, input().split()):
    count[x % k] += 1
total = min(count[0], 1)
for r in range(1, k // 2 + 1):
    total += min(count[r], 1) if 2 * r == k else max(count[r], count[k - r])
print(total)`, inputs: ['6 4\n3 5 8 10 12 7', '1 1\n5'], gen: '(lambda n: f"{n} {R.randint(1, 9)}\\n" + " ".join(map(str, R.sample(range(1, 60), n))))(R.randint(1, 10))' }),
  prog({ en: '**Endless word.** A word is repeated for ever. Read the word and n (up to 10¹²). How many letters `a` are among the first n letters?', hi: '**Anant word.** Word hamesha dohraya jaata hai. Word aur n (10¹² tak) padho. Pehle n letters mein kitne `a`?',
    sol: c`word, n = input().strip(), int(input())
full, rest = divmod(n, len(word))
print(full * word.count("a") + word[:rest].count("a"))`, inputs: ['banana\n20', 'a\n999999999999', 'xyz\n5'], gen: 'f"{rand_str(R, R.randint(1, 6), "ab")}\\n{R.randint(1, 100)}"' }),
  prog({ en: '**The queen\'s view.** Chessboard n × n, a queen at `r q` (row from below, column) and k blocked cells. Read `n k`, `r q`, then k lines `row column`. Print how many cells the queen attacks (blocked cells stop her).', hi: '**Queen ki nazar.** n × n bisaat, queen `r q` (row neeche se, column) par aur k band cells. `n k`, `r q`, phir k lines `row column` padho. Queen kitne cells par hamla karti hai (band cells rok dete hain), print karo.',
    sol: c`n, k = map(int, input().split())
r, q = map(int, input().split())
blocked = {tuple(map(int, input().split())) for _ in range(k)}
total = 0
for a in (-1, 0, 1):
    for b in (-1, 0, 1):
        i, j = r + a, q + b
        while (a or b) and 1 <= i <= n and 1 <= j <= n and (i, j) not in blocked:
            total += 1
            i, j = i + a, j + b
print(total)`, inputs: ['6 3\n2 2\n2 5\n4 4\n1 1', '1 0\n1 1'], gen: '(lambda n: (lambda c: f"{n} {len(c) - 1}\\n" + "\\n".join(f"{x // n + 1} {x % n + 1}" for x in c))(R.sample(range(n * n), R.randint(1, min(6, n * n)))))(R.randint(1, 6))' }),
  prog({ en: '**Secret table.** Remove the spaces from a text; let L be its length. Write it row by row into a table with ⌈√L⌉ columns. Print the columns as words, separated by spaces.', hi: '**Secret table.** Text se spaces hatao; L uski length. Row by row ⌈√L⌉ columns ki table mein likho. Columns ko words ki tarah, spaces se alag, print karo.',
    sol: c`from math import isqrt
text = input().replace(" ", "")
cols = isqrt(len(text) - 1) + 1
print(*(text[j::cols] for j in range(cols)))`, inputs: ['meet me at the river', 'sunflower', 'a'], gen: '"".join(R.choice("abcdef ") for _ in range(R.randint(1, 20))) + "z"' }),
  prog({ en: '**The next larger word.** Read T, then T words. For each print the alphabetically next larger arrangement of its letters, or `no answer`.', hi: '**Agla bada word.** T, phir T words padho. Har ek ke liye uske letters ki alphabet mein agli badi arrangement, ya `no answer` print karo.',
    sol: c`for _ in range(int(input())):
    w = list(input().strip())
    i = len(w) - 2
    while i >= 0 and w[i] >= w[i + 1]:
        i -= 1
    if i < 0:
        print("no answer")
        continue
    j = len(w) - 1
    while w[j] <= w[i]:
        j -= 1
    w[i], w[j] = w[j], w[i]
    print("".join(w[:i + 1]) + "".join(reversed(w[i + 1:])))`, inputs: ['4\ncat\ntac\nbead\nzz'], gen: '(lambda n: f"{n}\\n" + "\\n".join(rand_str(R, R.randint(1, 6), "abcd") for _ in range(n)))(R.randint(1, 5))' }),
);
