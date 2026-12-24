// DSA › Chapter 0 › Loop patterns: count, sum, best, flag, nested loops, drawing patterns.
// Original lesson written for CodeSeekho.
import { c, p, h, tip, warn, ex, exIn, quiz, mcq, out, prog, lesson } from '../kit.js';

export default lesson('zero-loop-patterns', '0.7 Loop patterns and loops inside loops', '0.7 Loop patterns aur loop ke andar loop',
  p(`Good news: most beginner problems are one of only **five loop patterns**. Learn to recognise them and half of the work is done.

| Pattern | Before the loop | Inside the loop | Question it answers |
|---|---|---|---|
| **Count** | \`count = 0\` | \`if …: count += 1\` | how many? |
| **Collect** | \`total = 0\` | \`total += x\` | how much in all? |
| **Best so far** | \`best = first value\` | \`if x > best: best = x\` | which is largest, smallest, longest? |
| **Flag** | \`found = False\` | \`if …: found = True\` | is there at least one? are all …? |
| **Previous** | \`prev = first value\` | use \`prev\` and \`x\`, then \`prev = x\` | how do neighbours compare? |

A **flag** is a variable that is only True or False, like a flag that is up or down.`,
    `Acchi khabar: zyadatar beginner problems sirf **paanch loop patterns** mein se ek hoti hain. Inhe pehchaanna seekho, aadha kaam ho gaya.

| Pattern | Loop se pehle | Loop ke andar | Kis sawaal ka jawab |
|---|---|---|---|
| **Count** | \`count = 0\` | \`if …: count += 1\` | kitne? |
| **Collect** | \`total = 0\` | \`total += x\` | kul kitna? |
| **Best so far** | \`best = pehli value\` | \`if x > best: best = x\` | sabse bada, chhota, lamba kaunsa? |
| **Flag** | \`found = False\` | \`if …: found = True\` | kya kam se kam ek hai? kya sab …? |
| **Previous** | \`prev = pehli value\` | \`prev\` aur \`x\` use karo, phir \`prev = x\` | padosi kaise hain? |

**Flag** wo variable hai jo sirf True ya False hota hai, jaise jhanda upar ya neeche.`),
  exIn('All five patterns in one loop', 'Ek loop mein paanchon patterns', '12 7 7 20 3', c`nums = list(map(int, input().split()))
even_count = 0          # count
total = 0               # collect
best = nums[0]          # best so far
has_repeat = False      # flag
prev = None             # previous

for x in nums:
    if x % 2 == 0:
        even_count += 1
    total += x
    if x > best:
        best = x
    if x == prev:
        has_repeat = True
    prev = x            # last line: x is the "previous" of the next round

print("even:", even_count, "total:", total, "best:", best)
print("two equal neighbours:", has_repeat)`,
    `- \`best\` starts with the **first value**, not with 0. With 0, a list of negative numbers would give a wrong answer.
- \`has_repeat\` goes up once and never comes down again. A common mistake is to write \`else: has_repeat = False\`; then the last number decides everything.
- \`prev = x\` must be the **last** line in the loop. If it comes first, you always compare x with itself.
- \`None\` means "nothing yet". No number is equal to \`None\`, so the first comparison is safely False.`,
    `- \`best\` **pehli value** se shuru hota hai, 0 se nahi. 0 se negative numbers ki list mein galat jawab aata.
- \`has_repeat\` ek baar upar jaata hai aur wapas neeche nahi aata. Aam galti: \`else: has_repeat = False\` likhna; tab aakhri number hi sab tay karta hai.
- \`prev = x\` loop ki **aakhri** line honi chahiye. Pehle likhoge to hamesha x ko x se hi milaoge.
- \`None\` ka matlab "abhi kuch nahi". Koi number \`None\` ke barabar nahi, isliye pehla comparison aaram se False hai.`),

  h('A loop inside a loop', 'Loop ke andar loop'),
  p(`Think of a clock: for **each** hour, the minute hand goes through **all** 60 minutes. That is a nested loop. The inner loop runs completely, from start to end, for every single round of the outer loop.

If the outer loop runs n times and the inner loop m times, the body runs **n × m** times. This is why two nested loops over 100,000 items are far too slow: 10,000,000,000 rounds.`,
    `Ghadi socho: **har** ghante ke liye minute wali sui **poore** 60 minute ghoomti hai. Yahi nested loop hai. Bahar wale loop ke har ek chakkar mein andar wala loop shuru se ant tak poora chalta hai.

Bahar wala n baar aur andar wala m baar chale to andar ki line **n × m** baar chalti hai. Isiliye 100,000 items par do nested loops bahut dheeme hain: 10,000,000,000 chakkar.`),
  ex('A times table and all pairs', 'Pahaade ki table aur sab jodiyan', c`for row in range(1, 4):
    for col in range(1, 5):
        print(f"{row * col:>4}", end="")
    print()                       # new line after each row

names = ["Asha", "Ravi", "Bina"]
for i in range(len(names)):
    for j in range(i + 1, len(names)):
        print(names[i], "+", names[j])`,
    `- For row 1 the inner loop prints 1 2 3 4; then the empty \`print()\` ends the line. It stands under the inner \`for\`, so it runs once per row.
- In the second part \`j\` starts at \`i + 1\`. So we get each pair once: Asha + Ravi, Asha + Bina, Ravi + Bina. Never Ravi + Asha again, and never Asha + Asha.
- "Look at every pair" with \`j\` from \`i + 1\` is the **brute force** start of very many DSA problems.`,
    `- Row 1 ke liye andar wala loop 1 2 3 4 print karta hai; phir khaali \`print()\` line khatam karta hai. Wo andar wale \`for\` ke barabar edge par hai, isliye har row mein ek baar chalta hai.
- Doosre hisse mein \`j\` \`i + 1\` se shuru hota hai. Isliye har jodi ek hi baar: Asha + Ravi, Asha + Bina, Ravi + Bina. Ravi + Asha dobara nahi, aur Asha + Asha kabhi nahi.
- \`j\` ko \`i + 1\` se chala kar "har jodi dekhna" bahut saare DSA problems ki **brute force** shuruaat hai.`),

  h('Drawing patterns: a drill for exams', 'Patterns banana: exam ki drill'),
  p(`Pattern questions are asked in almost every college exam and in the IITM Python OPPE. They train you to find a **formula for each row**. The method:

1. Number the rows 0, 1, 2, … (or 1, 2, 3, …).
2. For each row write down: how many spaces first? How many symbols? How many spaces between?
3. Find the formula with the row number, and use text × number.

For a centred triangle with n = 4:

| row i | spaces | stars |
|---|---|---|
| 0 | 3 | 1 |
| 1 | 2 | 3 |
| 2 | 1 | 5 |
| 3 | 0 | 7 |

So spaces = n − 1 − i and stars = 2i + 1.`,
    `Pattern wale sawaal lagbhag har college exam aur IITM Python OPPE mein aate hain. Ye **har row ka formula** dhoondhna sikhate hain. Tareeka:

1. Rows ko number do 0, 1, 2, … (ya 1, 2, 3, …).
2. Har row ke liye likho: pehle kitne spaces? Kitne symbols? Beech mein kitne spaces?
3. Row number se formula nikaalo, aur text × number use karo.

n = 4 wale beech ke triangle ke liye:

| row i | spaces | stars |
|---|---|---|
| 0 | 3 | 1 |
| 1 | 2 | 3 |
| 2 | 1 | 5 |
| 3 | 0 | 7 |

Yaani spaces = n − 1 − i aur stars = 2i + 1.`),
  exIn('Triangle and hollow square', 'Triangle aur khokhla square', '4', c`n = int(input())
for i in range(n):
    print(" " * (n - 1 - i) + "*" * (2 * i + 1))

for i in range(n):
    if i == 0 or i == n - 1:
        print("#" * n)                       # first and last row are full
    else:
        print("#" + " " * (n - 2) + "#")     # only the two borders`,
    `- Each row is built as **one text** and then printed. That is much easier than printing single characters.
- For the square, ask for each row: is it a border row? If yes, full; if no, one sign at each side and n − 2 spaces between.
- Exams often forbid spaces at the end of a line. Notice that no row here has extra spaces on the right.`,
    `- Har row **ek text** ki tarah banti hai aur phir print hoti hai. Ek-ek character print karne se ye bahut aasaan hai.
- Square mein har row se poocho: kya ye border row hai? Haan to poori; nahi to dono taraf ek-ek nishaan aur beech mein n − 2 spaces.
- Exams mein aksar line ke ant mein spaces mana hote hain. Dekho ki yahan kisi row ke right mein extra space nahi hai.`),
  tip(`When a nested loop confuses you, dry run it with tiny numbers (n = 2 or 3) and write a line for **every** round of the inner loop.`,
    `Nested loop uljhaaye to bahut chhote numbers (n = 2 ya 3) ke saath dry run karo aur andar wale loop ke **har** chakkar ki ek line likho.`),
  warn(`\`break\` leaves only the **innermost** loop. To leave two loops at once, set a flag and check it in the outer loop, or (better, next part) put the loops in a function and use \`return\`.`,
    `\`break\` sirf **sabse andar wale** loop se nikalta hai. Dono loops se ek saath nikalna ho to flag lagao aur bahar wale loop mein check karo, ya (behtar, agla part) loops ko function mein daal kar \`return\` use karo.`),

  quiz(
    out('c = 0\nfor i in range(3):\n    for j in range(4):\n        c += 1\nprint(c)', '12', '3 × 4 rounds.', '3 × 4 chakkar.'),
    out('c = 0\nfor i in range(4):\n    for j in range(i + 1, 4):\n        c += 1\nprint(c)', '6', '3 + 2 + 1 + 0 pairs = 4·3/2.', '3 + 2 + 1 + 0 jodiyan = 4·3/2.'),
    mcq('All numbers may be negative. What is a safe start for "best so far" (largest)?', 'Saare numbers negative ho sakte hain. "Best so far" (sabse bada) ki surakshit shuruaat kya hai?', [['the first number', 'pehla number'], ['0', '0'], ['100', '100']], 0, 'With 0, the answer for [-5, -2] would be 0, which is not even in the list.', '0 se [-5, -2] ka jawab 0 aata, jo list mein hai hi nahi.'),
    mcq('Which pattern answers "are all numbers even?"', '"Kya sab numbers even hain?" ka jawab kaunsa pattern deta hai?', [['Flag: start True, set False at the first odd number', 'Flag: True se shuru, pehle odd par False'], ['Best so far', 'Best so far'], ['Collect', 'Collect']], 0, 'One bad item is enough to lower the flag.', 'Ek galat item flag neeche karne ke liye kaafi hai.'),
    out('for i in range(1, 4):\n    print(i * str(i), end=" ")', '1 22 333 ', 'Text times number: "3" * 3 is 333.', 'Text guna number: "3" * 3 hai 333.'),
    mcq('A triangle has rows with 1, 3, 5, 7 … stars. What is the formula for row i, counting from 0?', 'Triangle ki rows mein 1, 3, 5, 7 … stars hain. Row i (0 se) ka formula?', ['`2 * i + 1`', '`i + 1`', '`i * i`'], 0, 'i = 0 gives 1, i = 1 gives 3.', 'i = 0 par 1, i = 1 par 3.'),
  ),

  h('Practice: the five patterns', 'Practice: paanch patterns'),
  prog({ en: 'Read numbers on one line. Print the **second largest different** value, or `none` if all values are equal. One loop, no sorting.', hi: 'Ek line mein numbers padho. **Doosri sabse badi alag** value print karo, sab barabar hon to `none`. Ek loop, sorting nahi.', forbid: ['sort', 'sorted'], inputs: ['5 9 9 3', '4 4'], gen: '" ".join(str(R.randint(-9, 9)) for _ in range(R.randint(1, 8)))', sol: c`nums = list(map(int, input().split()))
best = nums[0]
second = None
for x in nums:
    if x > best:
        second = best
        best = x
    elif x < best and (second is None or x > second):
        second = x
print("none" if second is None else second)`, hint: ['When a new best arrives, the old best becomes the second.', 'Naya best aaye to purana best doosra ban jaata hai.'] }),
  prog({ en: 'Read numbers on one line and print `yes` if every number is strictly larger than the one before it, else `no` (one number alone: `yes`).', hi: 'Ek line mein numbers padho. Har number apne pehle wale se strictly bada ho to `yes`, warna `no` (akela number: `yes`).', inputs: ['1 4 9', '1 4 4', '7'], gen: '" ".join(map(str, (lambda a: a if R.random() < 0.5 else sorted(set(a)))([R.randint(0, 40) for _ in range(R.randint(1, 6))])))', sol: c`nums = list(map(int, input().split()))
rising = True
for i in range(1, len(nums)):
    if nums[i] <= nums[i - 1]:
        rising = False
print("yes" if rising else "no")` }),
  prog({ en: 'Read a line of `H` and `T` (coin throws, like `HHTHHHT`). Print the length of the longest run of `H`.', hi: '`H` aur `T` ki line padho (sikke ke toss, jaise `HHTHHHT`). `H` ki sabse lambi lagataar line ki lambai print karo.', inputs: ['HHTHHHT', 'TTT'], gen: '"".join(R.choice("HHT") for _ in range(R.randint(1, 20)))', sol: c`throws = input()
run = 0
best = 0
for t in throws:
    if t == "H":
        run += 1
        if run > best:
            best = run
    else:
        run = 0
print(best)`, hint: ['`run` counts the current streak and goes back to 0 at a T; `best` remembers the longest.', '`run` abhi ki streak ginta hai aur T par 0 ho jaata hai; `best` sabse lambi yaad rakhta hai.'] }),
  prog({ en: 'Read numbers on one line. Print the **position** (from 0) of the smallest number; if it occurs more than once, the **last** such position.', hi: 'Ek line mein numbers padho. Sabse chhote number ki **position** (0 se) print karo; ek se zyada baar ho to **aakhri** wali.', inputs: ['4 2 7 2 9', '5'], gen: '" ".join(str(R.randint(0, 6)) for _ in range(R.randint(1, 9)))', forbid: ['min', 'index'], sol: c`nums = list(map(int, input().split()))
pos = 0
for i in range(len(nums)):
    if nums[i] <= nums[pos]:
        pos = i
print(pos)` }),
  prog({ en: 'Read numbers and a target on the next line. Print the number of **pairs** of different positions whose values add up to the target (each pair once).', hi: 'Numbers padho aur agli line mein target. Alag positions ki kitni **jodiyon** ka jod target hai, print karo (har jodi ek baar).', inputs: ['1 4 3 2 5\n6', '3 3 3\n6'], gen: '" ".join(str(R.randint(0, 9)) for _ in range(R.randint(1, 9))) + f"\\n{R.randint(0, 18)}"', sol: c`nums = list(map(int, input().split()))
target = int(input())
count = 0
for i in range(len(nums)):
    for j in range(i + 1, len(nums)):
        if nums[i] + nums[j] == target:
            count += 1
print(count)` }),
  prog({ en: 'Shares: read the prices of some days on one line. You buy on one day and sell on a **later** day. Print the largest profit, or 0 if none is possible. Use two nested loops.', hi: 'Shares: kuch dinon ke daam ek line mein padho. Ek din kharidte ho aur **baad ke** din bechte ho. Sabse bada munafa print karo, na ho to 0. Do nested loops use karo.', inputs: ['7 2 5 9 1', '5 4 3'], gen: '" ".join(str(R.randint(1, 30)) for _ in range(R.randint(1, 9)))', sol: c`price = list(map(int, input().split()))
best = 0
for buy in range(len(price)):
    for sell in range(buy + 1, len(price)):
        if price[sell] - price[buy] > best:
            best = price[sell] - price[buy]
print(best)` }),
  prog({ en: 'Read `n`. Print all pairs of whole numbers a ≤ b (both ≥ 1) with a × b = n, one pair per line, smallest a first.', hi: '`n` padho. Poore numbers a ≤ b (dono ≥ 1) ki sab jodiyan print karo jinka a × b = n ho, har line mein ek, sabse chhota a pehle.', inputs: ['12', '7'], gen: 'str(R.randint(1, 200))', sol: c`n = int(input())
for a in range(1, n + 1):
    if n % a == 0 and a <= n // a:
        print(a, n // a)` }),
  h('Practice: patterns to draw', 'Practice: banane wale patterns'),
  prog({ en: 'Read `n` ≥ 1. Print a triangle where row i (1 … n) contains the numbers i, i − 1, …, 1 separated by spaces, with no space at the end. For 3:\n\n```\n1\n2 1\n3 2 1\n```', hi: '`n` ≥ 1 padho. Triangle print karo jisme row i (1 … n) mein i, i − 1, …, 1 spaces ke saath hon, ant mein space nahi. 3 ke liye:\n\n```\n1\n2 1\n3 2 1\n```', inputs: ['3', '1'], gen: 'str(R.randint(1, 9))', sol: c`n = int(input())
for i in range(1, n + 1):
    line = ""
    for x in range(i, 0, -1):
        if line:
            line += " "
        line += str(x)
    print(line)` }),
  prog({ en: 'Read `n` ≥ 1 and print a triangle standing on its tip: 2n − 1 stars, then 2n − 3, … down to 1, each row centred (no spaces at the end). For 3:\n\n```\n*****\n ***\n  *\n```', hi: '`n` ≥ 1 padho aur ulta triangle print karo: 2n − 1 stars, phir 2n − 3, … 1 tak, har row beech mein (ant mein spaces nahi). 3 ke liye:\n\n```\n*****\n ***\n  *\n```', inputs: ['3', '1'], gen: 'str(R.randint(1, 9))', sol: c`n = int(input())
for i in range(n):
    print(" " * i + "*" * (2 * (n - i) - 1))` }),
  prog({ en: 'Read an odd `n` ≥ 3. Print a plus sign of size n × n made of `+`, with `.` everywhere else. For 3:\n\n```\n.+.\n+++\n.+.\n```', hi: 'Odd `n` ≥ 3 padho. n × n ka plus nishaan `+` se print karo, baaki jagah `.`. 3 ke liye:\n\n```\n.+.\n+++\n.+.\n```', inputs: ['3', '5'], gen: 'str(R.randint(1, 7) * 2 + 1)', sol: c`n = int(input())
mid = n // 2
for r in range(n):
    line = ""
    for col in range(n):
        if r == mid or col == mid:
            line += "+"
        else:
            line += "."
    print(line)` }),
  prog({ en: 'Read `r c`. Print an r × c chessboard of `#` and `.`; the top left corner is `#` and neighbours are always different.', hi: '`r c` padho. `#` aur `.` ka r × c chessboard print karo; upar left kona `#` hai aur padosi hamesha alag.', inputs: ['3 5', '1 1'], gen: 'f"{R.randint(1, 8)} {R.randint(1, 8)}"', sol: c`r, c = map(int, input().split())
for i in range(r):
    line = ""
    for j in range(c):
        line += "#" if (i + j) % 2 == 0 else "."
    print(line)`, hint: ['Look at (row + column): is it even or odd?', '(row + column) dekho: even hai ya odd?'] }),
  prog({ en: 'Read `n` ≥ 1. Fill a triangle with the numbers 1, 2, 3, … in reading order; row i has i numbers separated by one space. For 3:\n\n```\n1\n2 3\n4 5 6\n```', hi: '`n` ≥ 1 padho. Triangle ko padhne ke kram mein 1, 2, 3, … se bharo; row i mein i numbers, ek space se alag. 3 ke liye:\n\n```\n1\n2 3\n4 5 6\n```', inputs: ['3', '5'], gen: 'str(R.randint(1, 9))', sol: c`n = int(input())
x = 1
for i in range(1, n + 1):
    row = []
    for _ in range(i):
        row.append(str(x))
        x += 1
    print(" ".join(row))`, hint: ['Keep one counter that is never reset between the rows.', 'Ek counter rakho jo rows ke beech reset na ho.'] }),
  prog({ en: 'Read an odd `n` ≥ 3 and print a hollow diamond of height n made of `*`, no spaces at the end of a line. For 5:\n\n```\n  *\n * *\n*   *\n * *\n  *\n```', hi: 'Odd `n` ≥ 3 padho aur `*` ka khokhla diamond print karo jiski height n ho, line ke ant mein spaces nahi. 5 ke liye:\n\n```\n  *\n * *\n*   *\n * *\n  *\n```', inputs: ['5', '3'], gen: 'str(R.randint(1, 7) * 2 + 1)', sol: c`n = int(input())
mid = n // 2
for r in range(n):
    away = abs(r - mid)              # distance from the middle row
    inner = 2 * (mid - away) - 1     # spaces between the two stars
    if inner < 0:
        print(" " * away + "*")
    else:
        print(" " * away + "*" + " " * inner + "*")`, hint: ['Everything depends on the distance of the row from the middle row.', 'Sab kuch is par depend karta hai ki row beech wali row se kitni door hai.'] }),
  prog({ en: 'Read a list of numbers ≥ 0 and draw them as a **vertical** bar chart with `#`: the tallest bar decides the number of lines, bars are next to each other, empty places are `.`. For `2 0 3`:\n\n```\n..#\n#.#\n#.#\n```\n\nIf all numbers are 0, print nothing.', hi: 'Numbers ≥ 0 ki list padho aur unhe `#` se **khade** bar chart mein banao: sabse lamba bar lines ki ginti tay karta hai, bars saath-saath hain, khaali jagah `.`. `2 0 3` ke liye:\n\n```\n..#\n#.#\n#.#\n```\n\nSab 0 hon to kuch print mat karo.', inputs: ['2 0 3', '0'], gen: '" ".join(str(R.randint(0, 7)) for _ in range(R.randint(1, 9)))', sol: c`nums = list(map(int, input().split()))
for level in range(max(nums), 0, -1):
    line = ""
    for x in nums:
        line += "#" if x >= level else "."
    print(line)`, hint: ['Go from the top level down to 1; a bar is visible on this level if its height is at least the level.', 'Upar ke level se 1 tak jao; bar is level par dikhta hai agar uski height kam se kam level jitni ho.'] }),
);
