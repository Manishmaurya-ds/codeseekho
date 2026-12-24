// DSA › Getting ready › 4. Reading input and printing output the way contest and exam judges expect it.
import { c, p, h, tip, warn, ex, exIn, show, quiz, mcq, out, prog, lesson } from '../kit.js';

export default lesson('io-patterns', 'Input and output for coding tests, contests and OPPE', 'Coding tests, contests aur OPPE ke liye input aur output',
  p(`In many interviews you write a function. In **programming contests, campus online assessments and the IITM OPPE/PDSA programming exams**, you usually write a **whole program**: read the input from the keyboard (standard input), compute, and print exactly the expected output. A correct algorithm still fails if you read the input wrongly or print one extra space.

This lesson teaches the input formats you'll meet again and again: a single number, a line of numbers, n followed by n lines, a grid, several test cases, and input that ends at end-of-file. It also shows the faster \`sys.stdin\` reading used for big inputs.`,
    `Kai interviews mein aap function likhte ho. **Programming contests, campus online assessments aur IITM OPPE/PDSA programming exams** par aam taur par **poora program** likhte ho: keyboard (standard input) se input padho, hisaab lagao, aur bilkul wahi output print karo jo chahiye. Sahi algorithm bhi fail hota hai agar input galat padha ya ek extra space print kiya.

Ye lesson wo input formats sikhata hai jo baar-baar milenge: ek number, numbers ki ek line, n ke baad n lines, grid, kai test cases, aur end-of-file par khatam hone wala input. Bade inputs ke liye tez \`sys.stdin\` padhai bhi dikhata hai.`),

  h('The patterns', 'Patterns'),
  p(`| Input looks like | Read it with |
|---|---|
| \`5\` | \`n = int(input())\` |
| \`3 4\` | \`a, b = map(int, input().split())\` |
| \`1 2 3 4 5\` (one line) | \`nums = list(map(int, input().split()))\` |
| \`n\` then n lines, one number each | \`nums = [int(input()) for _ in range(n)]\` |
| \`r c\` then r rows of c numbers | \`grid = [list(map(int, input().split())) for _ in range(r)]\` |
| \`hello world\` (a whole line of text) | \`line = input()\` (keep spaces) or \`input().strip()\` |
| \`t\` test cases, each with its own data | \`for _ in range(int(input())): ...\` |
| unknown number of lines | \`try: while True: line = input() … except EOFError: pass\` |

**Printing:** \`print(*nums)\` prints a list separated by spaces; \`print("\\n".join(map(str, nums)))\` prints one per line; f-strings format decimals: \`print(f"{x:.2f}")\`. Judges usually ignore trailing spaces, but never print extra words like "Answer:" unless asked.`,
    `| Input aisa dikhe | Aise padho |
|---|---|
| \`5\` | \`n = int(input())\` |
| \`3 4\` | \`a, b = map(int, input().split())\` |
| \`1 2 3 4 5\` (ek line) | \`nums = list(map(int, input().split()))\` |
| \`n\` phir n lines, har ek mein ek number | \`nums = [int(input()) for _ in range(n)]\` |
| \`r c\` phir c numbers ki r rows | \`grid = [list(map(int, input().split())) for _ in range(r)]\` |
| \`hello world\` (text ki poori line) | \`line = input()\` (spaces rakho) ya \`input().strip()\` |
| \`t\` test cases, har ek ka apna data | \`for _ in range(int(input())): ...\` |
| anjaani ginti ki lines | \`try: while True: line = input() … except EOFError: pass\` |

**Print karna:** \`print(*nums)\` list ko spaces se alag print karta hai; \`print("\\n".join(map(str, nums)))\` har line par ek; f-strings decimals format karti hain: \`print(f"{x:.2f}")\`. Judges aam taur par peeche ke spaces ignore karte hain, lekin bina maange "Answer:" jaise extra words kabhi mat print karo.`),
  exIn('n, then a line of n numbers', 'n, phir n numbers ki line', '5\n3 1 4 1 5', c`# Input:
# 5
# 3 1 4 1 5
n = int(input())
nums = list(map(int, input().split()))
print(sum(nums), max(nums))`,
    `- The first \`input()\` reads "5"; \`int\` turns it into 5. The second reads "3 1 4 1 5"; \`split()\` makes \`["3", "1", "4", "1", "5"]\` and \`map(int, …)\` converts each.
- Output: \`14 5\`. Click **Run**: the Input box already contains the sample input.`,
    `- Pehla \`input()\` "5" padhta hai; \`int\` use 5 banata hai. Doosra "3 1 4 1 5" padhta hai; \`split()\` \`["3", "1", "4", "1", "5"]\` banata hai aur \`map(int, …)\` har ek ko badalta hai.
- Output: \`14 5\`. **Run** dabao: Input box mein sample input pehle se hai.`),
  exIn('Several test cases', 'Kai test cases', '3\n2 3\n10 -4\n7 7', c`# Input:
# 3
# 2 3
# 10 -4
# 7 7
t = int(input())
for _ in range(t):
    a, b = map(int, input().split())
    print(a * b)`,
    `- The first line says how many test cases follow. Each loop iteration reads one case and prints its answer immediately: 6, −40, 49 on separate lines. This is the most common format in contests.`,
    `- Pehli line batati hai kitne test cases aage hain. Har iteration ek case padhti aur turant jawab print karti hai: alag lines mein 6, −40, 49. Contests mein ye sabse aam format hai.`),
  exIn('Fast input with sys.stdin for big data', 'Bade data ke liye sys.stdin se tez input', '3\n10\n20\n30', c`import sys
input = sys.stdin.readline          # much faster than the built-in input() for 10^5+ lines

n = int(input())
total = 0
for _ in range(n):
    total += int(input())           # int() ignores the trailing newline
print(total)`,
    `- \`sys.stdin.readline\` reads one line **including** the newline \`"\\n"\`. \`int()\` and \`split()\` don't mind, but strip it (\`.rstrip("\\n")\`) when you read text.
- On judges with 10⁵–10⁶ input lines, this one change often turns "Time Limit Exceeded" into "Accepted". Reading everything at once with \`sys.stdin.read().split()\` is even faster.`,
    `- \`sys.stdin.readline\` ek line newline \`"\\n"\` **samet** padhta hai. \`int()\` aur \`split()\` ko farak nahi padta, lekin text padhte waqt use hatao (\`.rstrip("\\n")\`).
- 10⁵–10⁶ input lines wale judges par ye ek badlaav aksar "Time Limit Exceeded" ko "Accepted" bana deta hai. \`sys.stdin.read().split()\` se sab ek saath padhna aur bhi tez hai.`),
  tip(`On this site the **Input** box above Run is your standard input, one line per line. The checker then runs your program on many more inputs. Print **only** the answer, in the exact format asked.`,
    `Is site par Run ke upar wala **Input** box aapka standard input hai, har line ek line. Checker phir aapka program bahut saare aur inputs par chalata hai. **Sirf** jawab print karo, bilkul maange gaye format mein.`),
  warn(`Common mistakes: \`input().split()\` gives **strings** (convert with \`int\`), reading n numbers with one \`input()\` when they're on separate lines (or the reverse), and printing a list with \`print(nums)\` (shows brackets) instead of \`print(*nums)\`.`,
    `Aam galtiyan: \`input().split()\` **strings** deta hai (\`int\` se badlo), alag lines par diye n numbers ek \`input()\` se padhna (ya ulta), aur list ko \`print(*nums)\` ki jagah \`print(nums)\` se print karna (brackets dikhte hain).`),

  quiz(
    mcq('The input line is `4 9`. Which reads both as integers?', 'Input line `4 9` hai. Kaunsa dono ko integers padhta hai?', ['a, b = map(int, input().split())', 'a, b = int(input())', 'a, b = input()', 'a = int(input()); b = int(input())'], 0, 'split the line, convert each part.', 'line todo, har hissa badlo.'),
    mcq('What does `print(*[1, 2, 3])` print?', '`print(*[1, 2, 3])` kya print karta hai?', ['1 2 3', '[1, 2, 3]', '123', '1,2,3'], 0, '* unpacks the list into separate arguments.', '* list ko alag arguments mein kholta hai.'),
    mcq('Why use `sys.stdin.readline` on judges?', 'Judges par `sys.stdin.readline` kyun?', [['It reads big inputs much faster', 'Bade inputs bahut tez padhta hai'], ['It removes the newline', 'Newline hata deta hai'], ['It converts to int', 'Int mein badalta hai']], 0, 'It keeps the newline; it is just faster.', 'Newline rakhta hai; bas tez hai.'),
    mcq('How do you read lines until the input ends?', 'Input khatam hone tak lines kaise padhein?', [['Loop on input() and stop at EOFError', 'input() par loop aur EOFError par ruko'], ['while input():', 'while input():'], ['for line in range(EOF):', 'for line in range(EOF):']], 0, 'input() raises EOFError when nothing is left.', 'Kuch na bache to input() EOFError deta hai.'),
    out('line = "  7 8  9 "\nprint(len(line.split()), line.split()[1])', '3 8', 'split() with no argument splits on any run of spaces and ignores the ends.', 'Bina argument split() spaces ke kisi bhi silsile par todta hai aur siron ko ignore karta hai.'),
    out('x = 3.14159\nprint(f"{x:.2f}")', '3.14', 'Two digits after the point.', 'Point ke baad do digits.'),
    out('print("\\n".join(map(str, [5, 6])))', '5\n6', 'One item per line.', 'Har line par ek item.'),
    out('print(*["a", "b"], sep="-")', 'a-b', 'sep changes the separator.', 'sep separator badalta hai.'),
  ),

  h('Practice: complete programs', 'Practice: poore programs'),
  prog({ en: 'Read two integers on one line and print their sum.', hi: 'Ek line par do integers padho aur unka jod print karo.',
    sol: c`a, b = map(int, input().split())
print(a + b)`, inputs: ['3 4', '-10 25'], gen: 'f"{R.randint(-1000, 1000)} {R.randint(-1000, 1000)}"' }),
  prog({ en: 'Read `n`, then a line with `n` integers. Print their sum.', hi: '`n` padho, phir `n` integers wali line. Unka jod print karo.',
    sol: c`n = int(input())
nums = list(map(int, input().split()))
print(sum(nums))`, inputs: ['5\n1 2 3 4 5'], gen: '(lambda a: f"{len(a)}\\n" + " ".join(map(str, a)))(rand_list(R, R.randint(1, 8)))' }),
  prog({ en: 'Read `n`, then `n` lines with one integer each. Print the largest and the smallest on one line, separated by a space.', hi: '`n` padho, phir `n` lines jinme ek-ek integer. Sabse bada aur sabse chhota ek line par, space se alag, print karo.',
    sol: c`n = int(input())
nums = [int(input()) for _ in range(n)]
print(max(nums), min(nums))`, inputs: ['4\n7\n-2\n9\n0'], gen: '(lambda a: f"{len(a)}\\n" + "\\n".join(map(str, a)))(rand_list(R, R.randint(1, 8)))' }),
  prog({ en: 'Read a line of integers and print them in reverse order on one line.', hi: 'Integers ki ek line padho aur unhe ulte kram mein ek line par print karo.',
    sol: c`nums = input().split()
print(*nums[::-1])`, inputs: ['1 2 3 4'], gen: '" ".join(map(str, rand_list(R, R.randint(1, 8))))' }),
  prog({ en: 'Read `t`, then `t` lines each with two integers `a b`. For each line print `a * b`.', hi: '`t` padho, phir `t` lines har ek mein do integers `a b`. Har line ke liye `a * b` print karo.',
    sol: c`t = int(input())
for _ in range(t):
    a, b = map(int, input().split())
    print(a * b)`, inputs: ['3\n2 3\n10 -4\n7 7'], gen: '(lambda t: f"{t}\\n" + "\\n".join(f"{R.randint(-50, 50)} {R.randint(-50, 50)}" for _ in range(t)))(R.randint(1, 5))' }),
  prog({ en: 'Read a line of text and print it in UPPER CASE.', hi: 'Text ki ek line padho aur use UPPER CASE mein print karo.',
    sol: c`print(input().upper())`, inputs: ['Hello World'], gen: 'rand_str(R, chars="abc XYZ", nmax=12) or "x"' }),
  prog({ en: 'Read `r c`, then an `r × c` grid of integers. Print the sum of each row, one per line.', hi: '`r c` padho, phir integers ka `r × c` grid. Har row ka jod, har line par ek, print karo.',
    sol: c`r, c = map(int, input().split())
for _ in range(r):
    print(sum(map(int, input().split())))`, inputs: ['2 3\n1 2 3\n4 5 6'], gen: '(lambda r, c: f"{r} {c}\\n" + "\\n".join(" ".join(str(R.randint(-9, 9)) for _ in range(c)) for _ in range(r)))(R.randint(1, 4), R.randint(1, 4))' }),
  prog({ en: 'Same grid format. Print the sum of each **column** on one line, separated by spaces.', hi: 'Wahi grid format. Har **column** ka jod ek line par, spaces se alag, print karo.',
    sol: c`r, c = map(int, input().split())
grid = [list(map(int, input().split())) for _ in range(r)]
print(*[sum(row[j] for row in grid) for j in range(c)])`, inputs: ['2 3\n1 2 3\n4 5 6'], gen: '(lambda r, c: f"{r} {c}\\n" + "\\n".join(" ".join(str(R.randint(-9, 9)) for _ in range(c)) for _ in range(r)))(R.randint(1, 4), R.randint(1, 4))' }),
  prog({ en: 'Read lines until the input ends; each line has one integer. Print how many numbers you read and their sum, separated by a space.', hi: 'Input khatam hone tak lines padho; har line mein ek integer. Kitne numbers padhe aur unka jod, space se alag, print karo.',
    sol: c`count = total = 0
try:
    while True:
        line = input()
        if line.strip():
            count += 1
            total += int(line)
except EOFError:
    pass
print(count, total)`, inputs: ['4\n5\n6'], gen: '"\\n".join(map(str, rand_list(R, R.randint(1, 7))))' }),
  prog({ en: 'Read `n` and print a right triangle of `*` with `n` rows (row i has i stars, no spaces).', hi: '`n` padho aur `n` rows wala `*` ka right triangle print karo (row i mein i stars, bina spaces).',
    sol: c`n = int(input())
for i in range(1, n + 1):
    print("*" * i)`, inputs: ['3'], gen: 'str(R.randint(1, 8))' }),
  prog({ en: 'Read a decimal number and print it rounded to exactly 2 digits after the point (e.g. `3.1` → `3.10`).', hi: 'Ek decimal number padho aur use point ke baad bilkul 2 digits tak print karo (jaise `3.1` → `3.10`).',
    sol: c`x = float(input())
print(f"{x:.2f}")`, inputs: ['3.14159', '2'], gen: 'str(round(R.uniform(-100, 100), R.randint(0, 5)))' }),
  prog({ en: 'Read `n` and then `n` words on one line. Print the words sorted alphabetically, one per line.', hi: '`n` padho phir ek line par `n` words. Words alphabetically sorted, har line par ek, print karo.',
    sol: c`n = int(input())
words = input().split()
print("\n".join(sorted(words)))`, inputs: ['3\npear apple mango'], gen: '(lambda w: f"{len(w)}\\n" + " ".join(w))([rand_str(R, R.randint(1, 4), "abcd") for _ in range(R.randint(1, 6))])' }),
  prog({ en: 'Read a line of integers. Print only the even ones on one line (print an empty line if there are none).', hi: 'Integers ki ek line padho. Sirf even wale ek line par print karo (koi na ho to khaali line).',
    sol: c`nums = map(int, input().split())
print(*[x for x in nums if x % 2 == 0])`, inputs: ['1 2 3 4 6'], gen: '" ".join(map(str, rand_list(R, R.randint(1, 8))))' }),
  prog({ en: 'Read `n` lines, each `name score`. Print the name with the highest score (the first one if tied).', hi: '`n` lines padho, har ek `name score`. Sabse zyada score wala naam print karo (barabari par pehla).',
    sol: c`n = int(input())
best_name, best = None, None
for _ in range(n):
    name, score = input().split()
    if best is None or int(score) > best:
        best_name, best = name, int(score)
print(best_name)`, inputs: ['3\nasha 82\nravi 91\nmeena 91'], gen: '(lambda k: f"{k}\\n" + "\\n".join(f"{rand_str(R, R.randint(1, 5), \'abcde\')} {R.randint(0, 100)}" for _ in range(k)))(R.randint(1, 5))' }),
  prog({ en: 'Read a line of space-separated words and print the number of **distinct** words.', hi: 'Spaces se alag words ki line padho aur **distinct** words ki ginti print karo.',
    sol: c`print(len(set(input().split())))`, inputs: ['to be or not to be'], gen: '" ".join(R.choice(["a", "b", "cat", "dog"]) for _ in range(R.randint(1, 8)))' }),
  prog({ en: 'Read `t` test cases; each case is a line `n` followed by a line of `n` integers. For each case print the maximum.', hi: '`t` test cases padho; har case ek line `n` aur phir `n` integers ki line. Har case ka maximum print karo.',
    sol: c`t = int(input())
for _ in range(t):
    n = int(input())
    print(max(map(int, input().split())))`, inputs: ['2\n3\n1 5 2\n1\n-7'], gen: '(lambda t: f"{t}\\n" + "\\n".join((lambda a: f"{len(a)}\\n" + " ".join(map(str, a)))(rand_list(R, R.randint(1, 5))) for _ in range(t)))(R.randint(1, 4))' }),
  prog({ en: 'Read a line with a word and an integer `k`. Print the word repeated `k` times, separated by single spaces.', hi: 'Ek word aur integer `k` wali line padho. Word ko `k` baar, ek-ek space se alag, print karo.',
    sol: c`word, k = input().split()
print(" ".join([word] * int(k)))`, inputs: ['hi 3'], gen: 'f"{rand_str(R, R.randint(1, 4), \'xyz\')} {R.randint(1, 5)}"' }),
  prog({ en: 'Read `n` and print the multiplication table of `n` from 1 to 10 in the form `n x i = n*i`, one per line.', hi: '`n` padho aur `n` ka 1 se 10 tak pahada `n x i = n*i` roop mein, har line par ek, print karo.',
    sol: c`n = int(input())
for i in range(1, 11):
    print(f"{n} x {i} = {n * i}")`, inputs: ['7'], gen: 'str(R.randint(1, 20))' }),
  prog({ en: 'Read a line of integers and print their **average** rounded to 2 decimals (always 2 digits).', hi: 'Integers ki ek line padho aur unka **average** 2 decimal tak (hamesha 2 digits) print karo.',
    sol: c`nums = list(map(int, input().split()))
print(f"{sum(nums) / len(nums):.2f}")`, inputs: ['1 2 3 4'], gen: '" ".join(map(str, rand_list(R, R.randint(1, 8))))' }),
  prog({ en: 'Read `n`, then `n` integers on one line. Print the **prefix sums** on one line (the k-th number is the sum of the first k inputs).', hi: '`n` padho, phir ek line par `n` integers. **Prefix sums** ek line par print karo (k-va number pehle k inputs ka jod).',
    sol: c`n = int(input())
total, out = 0, []
for x in map(int, input().split()):
    total += x
    out.append(total)
print(*out)`, inputs: ['4\n1 2 3 4'], gen: '(lambda a: f"{len(a)}\\n" + " ".join(map(str, a)))(rand_list(R, R.randint(1, 8)))' }),
  prog({ en: 'Read a matrix in the `r c` + rows format and print its **transpose** in the same row format (c rows of r numbers).', hi: '`r c` + rows format mein matrix padho aur uska **transpose** usi row format mein print karo (r numbers ki c rows).',
    sol: c`r, c = map(int, input().split())
grid = [input().split() for _ in range(r)]
for j in range(c):
    print(*[grid[i][j] for i in range(r)])`, inputs: ['2 3\n1 2 3\n4 5 6'], gen: '(lambda r, c: f"{r} {c}\\n" + "\\n".join(" ".join(str(R.randint(0, 9)) for _ in range(c)) for _ in range(r)))(R.randint(1, 4), R.randint(1, 4))' }),
  prog({ en: 'Read `n` and print the first `n` Fibonacci numbers (starting 0 1) on one line.', hi: '`n` padho aur pehle `n` Fibonacci numbers (0 1 se shuru) ek line par print karo.',
    sol: c`n = int(input())
a, b, out = 0, 1, []
for _ in range(n):
    out.append(a)
    a, b = b, a + b
print(*out)`, inputs: ['7'], gen: 'str(R.randint(1, 25))' }),
  prog({ en: 'Read a line of integers and print `YES` if it reads the same forwards and backwards, else `NO`.', hi: 'Integers ki ek line padho; aage aur peeche se same padhe to `YES`, warna `NO` print karo.',
    sol: c`nums = input().split()
print("YES" if nums == nums[::-1] else "NO")`, inputs: ['1 2 1', '1 2'], gen: '(lambda a: " ".join(map(str, a + a[::-1][R.randint(0, 1):] if R.random() < 0.5 else a)))(rand_list(R, R.randint(1, 4), 0, 3))' }),
  prog({ en: 'Read `n` and `k` on the first line and `n` integers on the second. Print how many numbers are greater than `k`.', hi: 'Pehli line par `n` aur `k`, doosri par `n` integers padho. `k` se bade numbers ki ginti print karo.',
    sol: c`n, k = map(int, input().split())
print(sum(1 for x in map(int, input().split()) if x > k))`, inputs: ['5 3\n1 4 3 7 9'], gen: '(lambda a: f"{len(a)} {R.randint(-10, 10)}\\n" + " ".join(map(str, a)))(rand_list(R, R.randint(1, 8)))' }),
  prog({ en: 'Read a sentence and print each word on its own line with its length, like `word 4`.', hi: 'Ek sentence padho aur har word ko uski lambai ke saath apni line par print karo, jaise `word 4`.',
    sol: c`for w in input().split():
    print(w, len(w))`, inputs: ['data structures rock'], gen: '" ".join(rand_str(R, R.randint(1, 6), "abcdef") for _ in range(R.randint(1, 5)))' }),
  prog({ en: 'Read `n` (1 ≤ n ≤ 20) and print the `n`-th row of Pascal\'s triangle (row 1 is `1`, row 3 is `1 2 1`).', hi: '`n` (1 ≤ n ≤ 20) padho aur Pascal triangle ki `n`-vi row print karo (row 1 `1`, row 3 `1 2 1`).',
    sol: c`n = int(input())
row = [1]
for _ in range(n - 1):
    row = [1] + [row[i] + row[i + 1] for i in range(len(row) - 1)] + [1]
print(*row)`, inputs: ['5'], gen: 'str(R.randint(1, 20))' }),
  prog({ en: 'Read lines until end of input; each line is `name marks`. Print each student\'s name and `PASS` (marks ≥ 40) or `FAIL`, one per line, in input order.', hi: 'Input khatam hone tak lines padho; har line `name marks`. Har student ka naam aur `PASS` (marks ≥ 40) ya `FAIL`, input kram mein, har line par ek.',
    sol: c`try:
    while True:
        line = input().split()
        if line:
            print(line[0], "PASS" if int(line[1]) >= 40 else "FAIL")
except EOFError:
    pass`, inputs: ['asha 72\nravi 35'], gen: '"\\n".join(f"{rand_str(R, R.randint(1, 5), \'abcd\')} {R.randint(0, 100)}" for _ in range(R.randint(1, 5)))' }),
  prog({ en: 'Read a big list fast: `n`, then `n` lines with one integer each (up to 10⁵). Print their sum. Use `sys.stdin.readline`.', hi: 'Badi list jaldi padho: `n`, phir `n` lines har ek mein ek integer (10⁵ tak). Unka jod print karo. `sys.stdin.readline` use karo.',
    sol: c`import sys
input = sys.stdin.readline
n = int(input())
print(sum(int(input()) for _ in range(n)))`, inputs: ['3\n10\n20\n30'], gen: '(lambda a: f"{len(a)}\\n" + "\\n".join(map(str, a)))(rand_list(R, R.randint(1, 10), -1000, 1000))' }),
  prog({ en: 'Read all whitespace-separated integers of the whole input at once (`sys.stdin.read().split()`): the first is `n`, the next `n` are the numbers (they may be split over several lines). Print the sum.', hi: 'Poore input ke saare whitespace-separated integers ek saath padho (`sys.stdin.read().split()`): pehla `n`, agle `n` numbers (kai lines mein bate ho sakte hain). Jod print karo.',
    sol: c`import sys
data = sys.stdin.read().split()
n = int(data[0])
print(sum(map(int, data[1:1 + n])))`, inputs: ['5\n1 2\n3 4\n5'], gen: '(lambda a: f"{len(a)}\\n" + "\\n".join(" ".join(map(str, a[i:i + 3])) for i in range(0, len(a), 3)))(rand_list(R, R.randint(1, 9)))' }),
  prog({ en: 'Read `n` and print a hollow square of `#` with side `n` (border only, spaces inside).', hi: '`n` padho aur `n` side wala `#` ka khokhla square print karo (sirf border, andar spaces).',
    sol: c`n = int(input())
for i in range(n):
    if i in (0, n - 1):
        print("#" * n)
    else:
        print("#" + " " * (n - 2) + "#")`, inputs: ['4'], gen: 'str(R.randint(2, 7))' }),
  prog({ en: 'Read a line of integers and print, on one line, each value followed by `:` and how many times it occurs, in order of first appearance (e.g. `3:2 1:1`).', hi: 'Integers ki line padho aur ek line par har value, `:` aur uski ginti, pehli baar aane ke kram mein print karo (jaise `3:2 1:1`).',
    sol: c`nums = input().split()
count = {}
for x in nums:
    count[x] = count.get(x, 0) + 1
print(*[f"{x}:{k}" for x, k in count.items()])`, inputs: ['3 1 3'], gen: '" ".join(map(str, rand_list(R, R.randint(1, 8), 0, 4)))' }),
);
