// DSA › Chapter 0 › input(), converting text to numbers, split and f-strings.
// Original lesson written for CodeSeekho.
import { c, p, h, tip, warn, exIn, show, quiz, mcq, out, prog, lesson } from '../kit.js';

export default lesson('zero-input', '0.3 Input and neat output', '0.3 Input aur saaf output',
  p(`A program that always prints the same thing is boring. Real programs **read** data. In an online exam the computer runs your program many times with different input, and compares what you print.

\`input()\` reads **one line** that the user types and gives it back **as text** (a string), always, even if the line looks like a number. So the usual pattern is:

- text: \`name = input()\`
- one whole number: \`n = int(input())\`
- one decimal number: \`price = float(input())\`

On this site you type the input in the **Input** box under the code before pressing Run.`,
    `Jo program hamesha ek hi cheez print kare wo boring hai. Asli programs data **padhte** hain. Online exam mein computer tumhara program kai baar alag-alag input se chalata hai, aur tumhare output ko milata hai.

\`input()\` user ki type ki hui **ek line** padhta hai aur use **text** (string) ki tarah deta hai, hamesha, chahe line number jaisi dikhe. Isliye aam pattern hai:

- text: \`name = input()\`
- ek poora number: \`n = int(input())\`
- ek decimal number: \`price = float(input())\`

Is site par Run dabane se pehle input ko code ke neeche **Input** box mein likhte ho.`),
  exIn('Reading three lines', 'Teen lines padhna', 'Asha\n19\n4.5', c`name = input()
age = int(input())
hours = float(input())
print("Name:", name)
print("Next year:", age + 1)
print("Minutes:", hours * 60)`,
    `- The first \`input()\` takes the first line, the second takes the second line, and so on. Every call moves one line further.
- \`int(input())\` works from the inside out: first a line is read as the text \`"19"\`, then \`int\` turns it into the number 19.
- Without \`int\`, \`age + 1\` would be text + number, which is a \`TypeError\`.`,
    `- Pehla \`input()\` pehli line leta hai, doosra doosri line, aise hi aage. Har call ek line aage badhti hai.
- \`int(input())\` andar se bahar chalta hai: pehle line text \`"19"\` ki tarah padhi jaati hai, phir \`int\` use number 19 banata hai.
- \`int\` ke bina \`age + 1\` text + number hoga, jo \`TypeError\` hai.`),
  warn(`The most famous beginner bug: \`a = input()\` and \`b = input()\` with 5 and 7 make \`a + b\` equal to \`"57"\`, because two texts are glued together. Convert first.`,
    `Beginners ka sabse mashhoor bug: \`a = input()\` aur \`b = input()\` mein 5 aur 7 ho to \`a + b\` hota hai \`"57"\`, kyunki do text chipak jaate hain. Pehle convert karo.`),

  h('Several values on one line', 'Ek line mein kai values'),
  p(`Often several values stand on one line: \`12 30 5\`. \`split()\` cuts a text at the spaces and gives a **list** of small texts: \`["12", "30", "5"]\`. \`map(int, ...)\` then applies \`int\` to each of them.

- exactly two numbers: \`a, b = map(int, input().split())\`
- any number of values: \`nums = list(map(int, input().split()))\`
- another separator: \`input().split(",")\` cuts at commas, \`split(":")\` cuts at colons

Read \`a, b = map(int, input().split())\` from the inside: read a line → cut it into pieces → turn each piece into an int → give the first to \`a\` and the second to \`b\`. Learn this line by heart; you will type it in almost every contest problem.`,
    `Aksar ek line mein kai values hoti hain: \`12 30 5\`. \`split()\` text ko spaces par kaat kar chhote texts ki **list** deta hai: \`["12", "30", "5"]\`. \`map(int, ...)\` phir har ek par \`int\` lagata hai.

- theek do numbers: \`a, b = map(int, input().split())\`
- kitni bhi values: \`nums = list(map(int, input().split()))\`
- doosra separator: \`input().split(",")\` commas par kaat-ta hai, \`split(":")\` colons par

\`a, b = map(int, input().split())\` ko andar se padho: line padho → tukdon mein kaato → har tukde ko int banao → pehla \`a\` ko, doosra \`b\` ko. Ye line yaad kar lo; lagbhag har contest problem mein likhoge.`),
  exIn('split and map, step by step', 'split aur map, step by step', '12 30 5\n10:45', c`line = input()
print(line)
pieces = line.split()
print(pieces)
nums = list(map(int, pieces))
print(nums, "sum =", sum(nums), "how many =", len(nums))

h, m = map(int, input().split(":"))
print("hours", h, "minutes", m, "total minutes", h * 60 + m)`,
    `- \`line\` is one text: \`12 30 5\`.
- \`pieces\` is a list of three texts; notice the quotes around each one when it is printed.
- After \`map(int, ...)\` the quotes are gone: now they are numbers and \`sum\` works.
- \`split(":")\` cuts \`10:45\` into \`"10"\` and \`"45"\`.`,
    `- \`line\` ek text hai: \`12 30 5\`.
- \`pieces\` teen texts ki list hai; print hone par har ek ke quotes dekho.
- \`map(int, ...)\` ke baad quotes gaayab: ab ye numbers hain aur \`sum\` chalta hai.
- \`split(":")\` \`10:45\` ko \`"10"\` aur \`"45"\` mein kaat-ta hai.`),

  h('f-strings: text with values inside', 'f-strings: text ke andar values'),
  p(`Put the letter \`f\` before the quotes, and every \`{...}\` inside is replaced by the value of what you write there.

| You write | You get (name = "Asha", x = 3.14159, n = 7) |
|---|---|
| \`f"Hi {name}!"\` | Hi Asha! |
| \`f"{n} squared is {n * n}"\` | 7 squared is 49 |
| \`f"{x:.2f}"\` | 3.14 (exactly 2 digits after the point) |
| \`f"{n:02d}"\` | 07 (at least 2 digits, filled with 0) |
| \`f"{n:>5}"\` | four spaces, then 7 (right side of 5 places) |
| \`f"{name:<8}\\|"\` | Asha, four spaces, then \\| |

\`round(x, 2)\` can drop zeros (3.10 becomes 3.1). When a problem says "print exactly 2 digits", use \`:.2f\`.`,
    `Quotes se pehle \`f\` lagao, to andar ka har \`{...}\` us cheez ki value se badal jaata hai jo tum wahan likhte ho.

| Tum likhte ho | Milta hai (name = "Asha", x = 3.14159, n = 7) |
|---|---|
| \`f"Hi {name}!"\` | Hi Asha! |
| \`f"{n} squared is {n * n}"\` | 7 squared is 49 |
| \`f"{x:.2f}"\` | 3.14 (point ke baad theek 2 digits) |
| \`f"{n:02d}"\` | 07 (kam se kam 2 digits, 0 se bhara) |
| \`f"{n:>5}"\` | chaar spaces, phir 7 (5 jagah mein right side) |
| \`f"{name:<8}\\|"\` | Asha, chaar spaces, phir \\| |

\`round(x, 2)\` zeros gira sakta hai (3.10 ban jaata hai 3.1). Problem kahe "theek 2 digits print karo" to \`:.2f\` use karo.`),
  exIn('A small bill', 'Ek chhota bill', 'Notebook 3 42.5', c`item, qty, price = input().split()
qty = int(qty)
price = float(price)
total = qty * price
print(f"{item} x {qty}")
print(f"Total: {total:.2f}")
print(f"{'item':<10}{'rs':>8}")
print(f"{item:<10}{total:>8.2f}")`,
    `- The line has three pieces of different kinds, so we split first and convert each piece as needed.
- \`{total:.2f}\` always shows two digits: \`127.50\`.
- In the last two lines the item takes 10 places from the left and the amount takes 8 places from the right. That is how you make columns line up.`,
    `- Line mein alag prakaar ke teen tukde hain, isliye pehle split, phir har tukde ko zaroorat ke hisaab se convert.
- \`{total:.2f}\` hamesha do digits dikhata hai: \`127.50\`.
- Aakhri do lines mein item left se 10 jagah leta hai aur amount right se 8 jagah. Columns aise hi seedhe aate hain.`),
  tip(`Never write a question inside \`input("Enter a number: ")\` in an online exam: the question is printed too, and the judge says wrong answer. Just \`input()\`.`,
    `Online exam mein \`input("Enter a number: ")\` ke andar sawaal mat likho: wo sawaal bhi print ho jaata hai aur judge wrong answer bol deta hai. Bas \`input()\`.`),

  quiz(
    mcq('What type does `input()` always return?', '`input()` hamesha kaunsa type deta hai?', ['`str`', '`int`', '`float`', '`list`'], 0, 'Always text; convert it yourself.', 'Hamesha text; convert khud karo.'),
    out('a = "4"\nb = "6"\nprint(a + b, int(a) + int(b))', '46 10', 'Texts are glued, numbers are added.', 'Texts chipakte hain, numbers judte hain.'),
    out('print("7 8 9".split())', "['7', '8', '9']", 'split gives a list of texts.', 'split texts ki list deta hai.'),
    out('x = 2.5\nprint(f"{x:.2f}")', '2.50', 'Exactly two digits after the point.', 'Point ke baad theek do digits.'),
    out('m = 5\nprint(f"{m:03d}")', '005', 'At least three digits, filled with zeros.', 'Kam se kam teen digits, zeros se bhare.'),
    out('print(len("a,b,,c".split(",")))', '4', 'Between the two commas there is an empty text, and it counts.', 'Do commas ke beech ek khaali text hai, wo bhi ginta hai.'),
    mcq('The input line is `3 4 5`. What happens with `a, b = map(int, input().split())`?', 'Input line `3 4 5` hai. `a, b = map(int, input().split())` par kya hoga?', [['A ValueError: too many values', 'ValueError: too many values'], ['a = 3, b = 4 and 5 is ignored', 'a = 3, b = 4 aur 5 chhod diya jaata hai'], ['b becomes a list', 'b list ban jaata hai']], 0, 'The number of names must match the number of pieces.', 'Naamon ki ginti tukdon ki ginti ke barabar honi chahiye.'),
  ),

  h('Practice: read, calculate, print', 'Practice: padho, hisaab karo, print karo'),
  prog({ en: 'Read a name and a city on two lines. Print `Asha from Patna is learning DSA.` with the values that were read.', hi: 'Do lines mein naam aur sheher padho. Padhi hui values ke saath `Asha from Patna is learning DSA.` print karo.', inputs: ['Asha\nPatna', 'Ravi\nPune'], sol: c`name = input()
city = input()
print(f"{name} from {city} is learning DSA.")` }),
  prog({ en: 'Read two whole numbers on two lines and print the whole sum like this: `12 + 30 = 42`.', hi: 'Do lines mein do poore numbers padho aur poora jod aise print karo: `12 + 30 = 42`.', inputs: ['12\n30', '-4\n9'], gen: 'f"{R.randint(-99, 99)}\\n{R.randint(-99, 99)}"', sol: c`a = int(input())
b = int(input())
print(f"{a} + {b} = {a + b}")` }),
  prog({ en: 'Read `n` and `k` on one line (k > 0). Print the division as a check line: for `17 5` print `17 = 5 * 3 + 2`.', hi: 'Ek line mein `n` aur `k` padho (k > 0). Division ko jaanch ki line ki tarah print karo: `17 5` ke liye `17 = 5 * 3 + 2`.', inputs: ['17 5', '20 4'], gen: 'f"{R.randint(0, 500)} {R.randint(1, 30)}"', sol: c`n, k = map(int, input().split())
print(f"{n} = {k} * {n // k} + {n % k}")` }),
  prog({ en: 'Read two words on one line and print them in swapped order with a comma: `data structure` → `structure, data`.', hi: 'Ek line mein do words padho aur unhe ulte kram mein comma ke saath print karo: `data structure` → `structure, data`.', inputs: ['data structure', 'binary tree'], sol: c`a, b = input().split()
print(f"{b}, {a}")` }),
  prog({ en: 'Read a date like `24-12-2026`. Print it as one **sortable** number `20261224` (year, month, day).', hi: '`24-12-2026` jaisi date padho. Use ek **sort hone wale** number `20261224` (saal, mahina, din) ki tarah print karo.', inputs: ['24-12-2026', '05-01-1999'], gen: 'f"{R.randint(1, 28):02d}-{R.randint(1, 12):02d}-{R.randint(1950, 2050)}"', sol: c`d, m, y = input().split("-")
print(y + m + d)`, hint: ['Keep the pieces as text: 05 must stay 05.', 'Tukdon ko text hi rehne do: 05 ko 05 hi rehna chahiye.'] }),
  prog({ en: 'Read a time `HH:MM` and a number of minutes on the next line. Print the time after that many minutes as `HH:MM` with two digits each (after 23:59 comes 00:00).', hi: 'Time `HH:MM` aur agli line mein minutes padho. Utne minutes baad ka time `HH:MM` mein do-do digits ke saath print karo (23:59 ke baad 00:00).', inputs: ['23:50\n25', '09:05\n60'], gen: 'f"{R.randint(0, 23):02d}:{R.randint(0, 59):02d}\\n{R.randint(0, 3000)}"', sol: c`h, m = map(int, input().split(":"))
extra = int(input())
t = (h * 60 + m + extra) % (24 * 60)
print(f"{t // 60:02d}:{t % 60:02d}")`, hint: ['Turn everything into minutes, add, then go back with // and %.', 'Sab ko minutes mein badlo, jodo, phir // aur % se wapas aao.'] }),
  prog({ en: 'Read a number of seconds and print it as `H:MM:SS` (hours without extra zeros, minutes and seconds with two digits). 3725 → `1:02:05`.', hi: 'Seconds ki ginti padho aur `H:MM:SS` mein print karo (hours bina extra zero, minutes aur seconds do digits). 3725 → `1:02:05`.', inputs: ['3725', '59'], gen: 'str(R.randint(0, 100000))', sol: c`s = int(input())
print(f"{s // 3600}:{s % 3600 // 60:02d}:{s % 60:02d}")` }),
  prog({ en: 'Read three marks separated by commas, like `80,92,75`. Print the average with exactly one digit after the point.', hi: 'Commas se alag teen marks padho, jaise `80,92,75`. Ausat point ke baad theek ek digit ke saath print karo.', inputs: ['80,92,75'], gen: '",".join(str(R.randint(0, 100)) for _ in range(3))', sol: c`a, b, c = map(int, input().split(","))
print(f"{(a + b + c) / 3:.1f}")` }),
  prog({ en: 'Two robots stand on street corners `x1 y1` (first line) and `x2 y2` (second line). They can only walk along the streets. Print the walking distance: |x1 − x2| + |y1 − y2|.', hi: 'Do robots sadak ke corners `x1 y1` (pehli line) aur `x2 y2` (doosri line) par hain. Wo sirf sadkon par chal sakte hain. Chalne ki doori print karo: |x1 − x2| + |y1 − y2|.', inputs: ['1 2\n4 -2'], gen: 'f"{R.randint(-20, 20)} {R.randint(-20, 20)}\\n{R.randint(-20, 20)} {R.randint(-20, 20)}"', sol: c`x1, y1 = map(int, input().split())
x2, y2 = map(int, input().split())
print(abs(x1 - x2) + abs(y1 - y2))` }),
  prog({ en: 'Read a chain drawn like `10 -> 20 -> 30` (always exactly three numbers). Print the sum of the numbers.', hi: '`10 -> 20 -> 30` jaisi chain padho (hamesha theek teen numbers). Numbers ka jod print karo.', inputs: ['10 -> 20 -> 30'], gen: '" -> ".join(str(R.randint(-50, 50)) for _ in range(3))', sol: c`a, b, c = map(int, input().split(" -> "))
print(a + b + c)` }),
  prog({ en: 'Read four numbers on one line and draw them as memory boxes: `| 7 | 4 | 9 | 2 |`.', hi: 'Ek line mein chaar numbers padho aur unhe memory boxes ki tarah banao: `| 7 | 4 | 9 | 2 |`.', inputs: ['7 4 9 2'], gen: '" ".join(str(R.randint(0, 99)) for _ in range(4))', sol: c`a, b, c, d = input().split()
print(f"| {a} | {b} | {c} | {d} |")` }),
  prog({ en: 'The program below should add two numbers, but `5` and `7` give `57`. Repair it.', hi: 'Neeche wala program do numbers jodne ke liye hai, par `5` aur `7` se `57` aata hai. Ise theek karo.', starter: 'a = input()\nb = input()\nprint(a + b)\n', inputs: ['5\n7'], gen: 'f"{R.randint(0, 99)}\\n{R.randint(0, 99)}"', sol: c`a = int(input())
b = int(input())
print(a + b)` }),
  prog({ en: 'Read a whole number and print the number, its square and its cube in three columns, each right-aligned in 8 places (one line).', hi: 'Ek poora number padho aur number, uska square aur cube teen columns mein print karo, har ek 8 jagah mein right-aligned (ek line).', inputs: ['12', '3'], gen: 'str(R.randint(0, 99))', sol: c`n = int(input())
print(f"{n:>8}{n * n:>8}{n ** 3:>8}")` }),
  prog({ en: 'A program solved `right` of `total` test cases (one line: `right total`, total > 0). Print `Passed 18/20 (90.00%)`.', hi: 'Ek program ne `total` mein se `right` test cases paas kiye (ek line: `right total`, total > 0). `Passed 18/20 (90.00%)` print karo.', inputs: ['18 20', '1 3'], gen: '(lambda t: f"{R.randint(0, t)} {t}")(R.randint(1, 60))', sol: c`right, total = map(int, input().split())
print(f"Passed {right}/{total} ({right * 100 / total:.2f}%)")` }),
  prog({ en: 'Read any number of integers on one line. Print how many there are, the smallest, the largest and the sum, separated by ` | `.', hi: 'Ek line mein kitne bhi integers padho. Kitne hain, sabse chhota, sabse bada aur jod ` | ` se alag karke print karo.', inputs: ['4 9 -2 7', '5'], gen: '" ".join(str(R.randint(-50, 50)) for _ in range(R.randint(1, 9)))', sol: c`nums = list(map(int, input().split()))
print(len(nums), min(nums), max(nums), sum(nums), sep=" | ")` }),
  prog({ en: 'Read a full name of exactly three words and print it as initials plus last name: `Rani Kumari Devi` → `R. K. Devi`. (Hint: `word[0]` is the first letter of `word`.)', hi: 'Theek teen words ka poora naam padho aur initials + aakhri naam print karo: `Rani Kumari Devi` → `R. K. Devi`. (Hint: `word[0]` us word ka pehla letter hai.)', inputs: ['Rani Kumari Devi', 'Amit Raj Verma'], sol: c`a, b, last = input().split()
print(f"{a[0]}. {b[0]}. {last}")` }),
);
