// DSA › Chapter 0 › Variables, numbers and the arithmetic that index formulas use.
// Original lesson written for CodeSeekho.
import { c, p, h, tip, warn, ex, quiz, mcq, out, prog, lesson } from '../kit.js';

const one = 'n = int(input())     # reads one number for you (part 0.3 explains this line)\n\n';
const two = 'a, b = map(int, input().split())     # reads two numbers for you\n\n';

export default lesson('zero-numbers', '0.2 Variables and numbers', '0.2 Variables aur numbers',
  p(`A program must **remember** things: the largest number so far, the current position, the total. To remember a value you give it a name. That name is called a **variable**.

\`score = 10\` means: "create the value 10 and tie the name \`score\` to it". The \`=\` sign is **not** "equal" from maths. It is an order: *work out the right side first, then give the result the name on the left*.

That's why \`score = score + 5\` makes sense in a program. Python calculates the right side with the old value (10 + 5), and then \`score\` becomes the name of 15.`,
    `Program ko cheezein **yaad** rakhni padti hain: ab tak ka sabse bada number, abhi ki position, total. Value yaad rakhne ke liye use ek naam dete ho. Us naam ko **variable** kehte hain.

\`score = 10\` ka matlab: "value 10 banao aur uspar \`score\` naam baandh do". \`=\` maths wala "barabar" **nahi** hai. Ye ek hukum hai: *pehle right side nikaalo, phir result ko left wala naam do*.

Isiliye \`score = score + 5\` program mein sahi hai. Python purani value se right side nikaalta hai (10 + 5), aur phir \`score\` 15 ka naam ban jaata hai.`),
  ex('A variable changes over time', 'Variable samay ke saath badalta hai', c`score = 10
print(score)
score = score + 5
print(score)
score += 5            # the same thing, shorter
print(score)
score *= 2            # score = score * 2
print(score)
best = score          # best remembers the value at this moment
score = 0
print("score", score, "best", best)`,
    `| after the line | score | best |
|---|---|---|
| \`score = 10\` | 10 | - |
| \`score = score + 5\` | 15 | - |
| \`score += 5\` | 20 | - |
| \`score *= 2\` | 40 | - |
| \`best = score\` | 40 | 40 |
| \`score = 0\` | 0 | 40 |

A table like this is a **dry run**. Changing \`score\` at the end does not change \`best\`, because \`best\` was tied to the value 40, not to the name \`score\`.`,
    `| is line ke baad | score | best |
|---|---|---|
| \`score = 10\` | 10 | - |
| \`score = score + 5\` | 15 | - |
| \`score += 5\` | 20 | - |
| \`score *= 2\` | 40 | - |
| \`best = score\` | 40 | 40 |
| \`score = 0\` | 0 | 40 |

Aisi table ko **dry run** kehte hain. Aakhir mein \`score\` badalne se \`best\` nahi badla, kyunki \`best\` value 40 se bandha tha, \`score\` naam se nahi.`),
  p(`**Rules for names:** letters, digits and \`_\`, not starting with a digit, no spaces. \`max_so_far\` is good, \`2nd\` and \`my total\` are not allowed. Capital letters matter: \`Total\` and \`total\` are two names. Choose names that say what they hold: \`left\`, \`right\`, \`count\` are better than \`x1\`, \`x2\`, \`x3\`.

**Kinds of values (types):**

| Type | Example | Meaning |
|---|---|---|
| \`int\` | \`7\`, \`-3\` | whole number, as big as you like |
| \`float\` | \`2.5\`, \`4.0\` | number with a decimal point |
| \`str\` | \`"7"\`, \`"asha"\` | text |
| \`bool\` | \`True\`, \`False\` | yes or no |

\`7\` and \`"7"\` are different: the first can be added, the second is only a character. \`int("7")\` turns text into a number and \`str(7)\` turns a number into text.`,
    `**Naam ke rules:** letters, digits aur \`_\`, digit se shuru nahi, space nahi. \`max_so_far\` accha hai, \`2nd\` aur \`my total\` allowed nahi. Capital letters se fark padta hai: \`Total\` aur \`total\` do naam hain. Aise naam chuno jo batayein andar kya hai: \`left\`, \`right\`, \`count\` behtar hain \`x1\`, \`x2\`, \`x3\` se.

**Values ke prakaar (types):**

| Type | Example | Matlab |
|---|---|---|
| \`int\` | \`7\`, \`-3\` | poora number, jitna bada chaho |
| \`float\` | \`2.5\`, \`4.0\` | decimal point wala number |
| \`str\` | \`"7"\`, \`"asha"\` | text |
| \`bool\` | \`True\`, \`False\` | haan ya na |

\`7\` aur \`"7"\` alag hain: pehla jod sakte ho, doosra bas ek character hai. \`int("7")\` text ko number banata hai aur \`str(7)\` number ko text.`),

  h('The seven operators', 'Saat operators'),
  p(`| Operator | Name | Example | Result |
|---|---|---|---|
| \`+\` \`-\` \`*\` | add, subtract, multiply | \`7 * 3\` | 21 |
| \`/\` | divide (always a float) | \`7 / 2\` | 3.5 |
| \`//\` | floor divide: how many whole times | \`7 // 2\` | 3 |
| \`%\` | remainder: what is left | \`7 % 2\` | 1 |
| \`**\` | power | \`2 ** 5\` | 32 |

**\`//\` and \`%\` are the two stars of DSA.** Imagine 17 sweets for 5 children: everyone gets \`17 // 5\` = 3, and \`17 % 5\` = 2 are left. Together they always satisfy: \`17 == 3 * 5 + 2\`.

What they are used for, again and again:

- \`n % 2\` is 0 for even and 1 for odd numbers.
- \`n % 10\` is the last digit, \`n // 10\` removes the last digit.
- \`(lo + hi) // 2\` is the middle position (binary search).
- \`(i + 1) % n\` is the next seat on a round table with n seats (circular queue).
- \`k // cols\` and \`k % cols\` turn a box number into row and column (grids).

**Order of work:** brackets first, then \`**\`, then \`* / // %\` from left to right, then \`+ -\`. When unsure, use brackets.`,
    `| Operator | Naam | Example | Jawab |
|---|---|---|---|
| \`+\` \`-\` \`*\` | jod, ghata, guna | \`7 * 3\` | 21 |
| \`/\` | divide (hamesha float) | \`7 / 2\` | 3.5 |
| \`//\` | floor divide: kitni poori baar | \`7 // 2\` | 3 |
| \`%\` | remainder: kya bacha | \`7 % 2\` | 1 |
| \`**\` | power | \`2 ** 5\` | 32 |

**DSA ke do star hain \`//\` aur \`%\`.** 17 toffee aur 5 bachche socho: har ek ko \`17 // 5\` = 3 milti hain, aur \`17 % 5\` = 2 bachti hain. Dono milkar hamesha: \`17 == 3 * 5 + 2\`.

Ye baar-baar kahan kaam aate hain:

- \`n % 2\` even ke liye 0 aur odd ke liye 1 hai.
- \`n % 10\` aakhri digit hai, \`n // 10\` aakhri digit hata deta hai.
- \`(lo + hi) // 2\` beech ki position hai (binary search).
- \`(i + 1) % n\` n seats wali gol table par agli seat hai (circular queue).
- \`k // cols\` aur \`k % cols\` box number ko row aur column banate hain (grids).

**Kaam ka kram:** pehle brackets, phir \`**\`, phir \`* / // %\` left se right, phir \`+ -\`. Shak ho to brackets lagao.`),
  ex('Remainder and floor division at work', 'Remainder aur floor division kaam par', c`n = 4725
print("last digit:", n % 10)
print("without it:", n // 10)
print("last two digits:", n % 100)

seats = 6
i = 5                               # the last seat
print("next seat after 5:", (i + 1) % seats)

cols = 4                            # boxes numbered 0, 1, 2, ... row by row
k = 9
print("box 9 is in row", k // cols, "column", k % cols)

print(divmod(17, 5))                # both answers at once`,
    `- 4725 = 472 × 10 + 5, so \`% 10\` gives 5 and \`// 10\` gives 472.
- \`(5 + 1) % 6\` is 0: after the last seat we are back at seat 0. That is the whole trick behind a circular queue.
- With 4 boxes per row, row 0 holds 0–3, row 1 holds 4–7, row 2 holds 8–11. Box 9 is in row 2, column 1.
- \`divmod(17, 5)\` returns the pair (3, 2): quotient and remainder.`,
    `- 4725 = 472 × 10 + 5, isliye \`% 10\` se 5 aur \`// 10\` se 472 milta hai.
- \`(5 + 1) % 6\` 0 hai: aakhri seat ke baad wapas seat 0. Circular queue ki poori trick yahi hai.
- Har row mein 4 boxes hon to row 0 mein 0–3, row 1 mein 4–7, row 2 mein 8–11. Box 9 row 2, column 1 mein hai.
- \`divmod(17, 5)\` jodi (3, 2) deta hai: quotient aur remainder.`),
  warn(`\`/\` always gives a float, even when it divides exactly: \`8 / 2\` is \`4.0\`. A position in a list must be an int, so use \`//\` for positions. And floats are not perfectly exact: \`0.1 + 0.2\` gives \`0.30000000000000004\`. Never compare two floats with \`==\`; use ints whenever you can.`,
    `\`/\` hamesha float deta hai, chahe poora divide ho: \`8 / 2\` hai \`4.0\`. List ki position int honi chahiye, isliye positions ke liye \`//\` use karo. Aur floats poori tarah exact nahi hote: \`0.1 + 0.2\` deta hai \`0.30000000000000004\`. Do floats ko \`==\` se mat milao; jahan ho sake int use karo.`),

  h('Swapping two values', 'Do values ki adla-badli'),
  p(`Sorting algorithms swap values thousands of times, so learn this now. If you write \`a = b\` and then \`b = a\`, the old value of \`a\` is already lost: both names hold the same value.

Think of two glasses, one with milk and one with juice. To swap the drinks you need a third empty glass. Python can also do it in one line: the right side is worked out completely before any name changes.`,
    `Sorting algorithms hazaaron baar values badalte hain, isliye ye abhi seekh lo. Agar \`a = b\` aur phir \`b = a\` likho, to \`a\` ki purani value kho chuki hai: dono naam ek hi value par hain.

Do glass socho, ek mein doodh aur ek mein juice. Adla-badli ke liye teesra khaali glass chahiye. Python ye ek line mein bhi kar deta hai: koi naam badalne se pehle right side poori nikaal li jaati hai.`),
  ex('Wrong swap, glass swap, Python swap', 'Galat swap, glass wala swap, Python swap', c`a, b = 3, 8
a = b
b = a
print("wrong:", a, b)

a, b = 3, 8
glass = a             # keep the old value safe
a = b
b = glass
print("with a third name:", a, b)

a, b = 3, 8
a, b = b, a           # the right side (8, 3) is ready before the names change
print("Python way:", a, b)`,
    `- In the wrong version \`a\` becomes 8, and then \`b = a\` copies 8 again. The 3 is gone.
- In the second version \`glass\` keeps the 3 until \`b\` is free to take it.
- The third version is what you will see in every Python sorting program.`,
    `- Galat version mein \`a\` 8 ho jaata hai, phir \`b = a\` wahi 8 daal deta hai. 3 kho gaya.
- Doosre version mein \`glass\` 3 ko sambhaal kar rakhta hai jab tak \`b\` use na le le.
- Teesra version har Python sorting program mein dikhega.`),
  h('Four ready-made helpers', 'Chaar bane-banaye helpers'),
  p(`- \`abs(x)\`: distance from 0, so \`abs(-7)\` is 7. The distance between two points a and b on a line is \`abs(a - b)\`.
- \`min(a, b, c)\` and \`max(a, b, c)\`: smallest and largest.
- \`round(x, 2)\`: round to 2 digits after the point.
- \`int(3.9)\` cuts off the decimals (3). It does **not** round.`,
    `- \`abs(x)\`: 0 se doori, isliye \`abs(-7)\` 7 hai. Line par do points a aur b ke beech doori \`abs(a - b)\` hai.
- \`min(a, b, c)\` aur \`max(a, b, c)\`: sabse chhota aur sabse bada.
- \`round(x, 2)\`: point ke baad 2 digits tak round.
- \`int(3.9)\` decimals kaat deta hai (3). Round **nahi** karta.`),

  quiz(
    out('x = 7\nx = x + 1\nx = x * 2\nprint(x)', '16', 'First 8, then 16.', 'Pehle 8, phir 16.'),
    out('print(23 // 4, 23 % 4)', '5 3', '4 × 5 = 20, and 3 is left.', '4 × 5 = 20, aur 3 bacha.'),
    out('print(3 % 10, 3 // 10)', '3 0', '10 fits zero times into 3, so everything is left over.', '3 mein 10 zero baar aata hai, isliye sab bach jaata hai.'),
    out('a = 5\nb = a\na = 9\nprint(b)', '5', 'b was tied to the value 5; changing a later does not matter.', 'b value 5 se bandha tha; baad mein a badalne se fark nahi.'),
    out('print(10 / 5)', '2.0', '/ always gives a float.', '/ hamesha float deta hai.'),
    out('a, b, c = 1, 2, 3\na, b, c = c, a, b\nprint(a, b, c)', '3 1 2', 'The right side (3, 1, 2) is built from the old values.', 'Right side (3, 1, 2) purani values se banti hai.'),
    mcq('Which formula gives the middle position between lo and hi as an int?', 'lo aur hi ke beech ki position int mein kaunsa formula deta hai?', ['`(lo + hi) // 2`', '`(lo + hi) / 2`', '`lo + hi // 2`', '`(hi - lo) % 2`'], 0, '/ gives a float, and without brackets only hi is halved.', '/ float deta hai, aur brackets ke bina sirf hi aadha hota hai.'),
    mcq('Which name is allowed for a variable?', 'Variable ke liye kaunsa naam allowed hai?', ['`max_so_far`', '`2nd_max`', '`max value`', '`max-value`'], 0, 'No digit at the start, no spaces, no minus sign.', 'Shuru mein digit nahi, space nahi, minus nahi.'),
  ),

  h('Practice: formulas you will meet again in DSA', 'Practice: formulas jo DSA mein phir milenge'),
  p(`In these exercises the first line already reads the numbers from the Input box. Just write the rest and print the answer.`,
    `In exercises mein pehli line Input box se numbers padh deti hai. Bas aage ka likho aur jawab print karo.`),
  prog({ en: 'A 4-digit number `n` is given. Print its first two digits and its last two digits as two numbers. Example: 4725 → `47 25`.', hi: '4-digit number `n` diya hai. Uske pehle do digits aur aakhri do digits do numbers ki tarah print karo. Example: 4725 → `47 25`.', starter: one, inputs: ['4725'], gen: 'str(R.randint(1000, 9999))', sol: c`n = int(input())
print(n // 100, n % 100)`, hint: ['Dividing by 100 removes two digits.', '100 se divide karne par do digits hat jaate hain.'] }),
  prog({ en: 'Two positions `a` and `b` (a ≤ b) are the ends of a part of a list. Print the middle position (rounded down).', hi: 'Do positions `a` aur `b` (a ≤ b) list ke ek hisse ke sire hain. Beech ki position print karo (neeche round).', starter: two, inputs: ['3 10'], gen: '(lambda x: f"{x} {x + R.randint(0, 50)}")(R.randint(0, 50))', sol: c`a, b = map(int, input().split())
print((a + b) // 2)` }),
  prog({ en: '`n` people meet and everybody shakes hands once with everybody else. Print the number of handshakes: n(n − 1)/2, as a whole number (no `.0`).', hi: '`n` log milte hain aur har koi baaki sabse ek baar haath milata hai. Haath milane ki ginti print karo: n(n − 1)/2, poora number (`.0` nahi).', starter: one, inputs: ['5'], gen: 'str(R.randint(1, 1000))', sol: c`n = int(input())
print(n * (n - 1) // 2)` }),
  prog({ en: 'Swap `a` and `b`, then print them like `a=8 b=3` (for the input `3 8`).', hi: '`a` aur `b` ki adla-badli karo, phir aise print karo: `a=8 b=3` (input `3 8` ke liye).', starter: two + '# swap here\n\nprint("a=", a, " b=", b, sep="")\n', inputs: ['3 8'], gen: 'f"{R.randint(-50, 50)} {R.randint(-50, 50)}"', sol: c`a, b = map(int, input().split())
a, b = b, a
print("a=", a, " b=", b, sep="")` }),
  prog({ en: 'A round table has `b` chairs numbered 0 to b − 1. You sit on chair `a`. Print the chair **after** you and the chair **before** you (going around the end).', hi: 'Gol table par `b` kursiyan hain, number 0 se b − 1. Tum kursi `a` par ho. Apne **baad** wali aur apne **pehle** wali kursi print karo (sire par ghoom kar).', starter: two, inputs: ['5 6', '0 6'], gen: '(lambda m: f"{R.randrange(m)} {m}")(R.randint(1, 12))', sol: c`a, b = map(int, input().split())
print((a + 1) % b, (a - 1) % b)`, hint: ['In Python −1 % 6 is 5, so the formula works for chair 0 too.', 'Python mein −1 % 6 = 5 hai, isliye formula kursi 0 ke liye bhi chalta hai.'] }),
  prog({ en: 'Boxes are numbered 0, 1, 2, … row by row, with `b` boxes in each row. Print the row and the column of box `a` (both start at 0).', hi: 'Boxes ko row by row 0, 1, 2, … number diya hai, har row mein `b` boxes. Box `a` ki row aur column print karo (dono 0 se shuru).', starter: two, inputs: ['9 4'], gen: 'f"{R.randint(0, 99)} {R.randint(1, 10)}"', sol: c`a, b = map(int, input().split())
print(a // b, a % b)` }),
  prog({ en: 'The opposite: read row `r`, column `c` and the row length `w`. Print the number of that box.', hi: 'Ulta: row `r`, column `c` aur row ki lambai `w` padho. Us box ka number print karo.', starter: 'r, c, w = map(int, input().split())\n\n', inputs: ['2 1 4'], gen: '(lambda w: f"{R.randint(0, 20)} {R.randrange(w)} {w}")(R.randint(1, 12))', sol: c`r, c, w = map(int, input().split())
print(r * w + c)`, hint: ['Before row r there are r full rows.', 'Row r se pehle r poori rows hain.'] }),
  prog({ en: 'In a **heap**, the item at position `n` has children at 2n + 1 and 2n + 2, and its parent is at (n − 1) // 2. For n ≥ 1 print `parent P children L R`.', hi: '**Heap** mein position `n` ke item ke children 2n + 1 aur 2n + 2 par hain, aur parent (n − 1) // 2 par. n ≥ 1 ke liye `parent P children L R` print karo.', starter: one, inputs: ['4'], gen: 'str(R.randint(1, 5000))', sol: c`n = int(input())
print("parent", (n - 1) // 2, "children", 2 * n + 1, 2 * n + 2)` }),
  prog({ en: '`a` photos must be stored in albums that hold `b` photos each. How many albums are needed? A partly filled album also counts. Use only `+ - * // %`.', hi: '`a` photos ko albums mein rakhna hai, har album mein `b` photos aati hain. Kitne albums chahiye? Aadha bhara album bhi ginta hai. Sirf `+ - * // %` use karo.', starter: two, inputs: ['10 4', '8 4'], gen: 'f"{R.randint(0, 200)} {R.randint(1, 20)}"', sol: c`a, b = map(int, input().split())
print((a + b - 1) // b)`, hint: ['Adding b − 1 before dividing pushes a partly filled album up to the next whole number.', 'Divide se pehle b − 1 jodne par aadha bhara album agle poore number tak chala jaata hai.'] }),
  prog({ en: 'Print 1 + 2 + 3 + … + n **without a loop**, using n(n + 1)/2. It must work for huge n and print a whole number.', hi: '1 + 2 + 3 + … + n **bina loop** print karo, n(n + 1)/2 se. Bahut bade n ke liye bhi chale aur poora number print ho.', starter: one, inputs: ['10', '1000000000000'], gen: 'str(R.randint(0, 10**15))', sol: c`n = int(input())
print(n * (n + 1) // 2)` }),
  prog({ en: 'Two lifts stand on floors `a` and `b`. Print how many floors are between them (the distance), whichever is higher.', hi: 'Do lifts floor `a` aur `b` par hain. Unke beech kitne floors ki doori hai, print karo, chahe koi bhi upar ho.', starter: two, inputs: ['3 11', '11 -2'], gen: 'f"{R.randint(-5, 40)} {R.randint(-5, 40)}"', sol: c`a, b = map(int, input().split())
print(abs(a - b))` }),
  prog({ en: 'Follow the recipe with **one variable** `n`: double it, add 7, square it, and keep only the last two digits (as a number). Print n after **every** step on one line.', hi: '**Ek hi variable** `n` se recipe follow karo: do guna karo, 7 jodo, square karo, aur sirf aakhri do digits rakho (number ki tarah). **Har** step ke baad ka n ek line mein print karo.', starter: one, inputs: ['5'], gen: 'str(R.randint(0, 100))', sol: c`n = int(input())
n *= 2
print(n, end=" ")
n += 7
print(n, end=" ")
n **= 2
print(n, end=" ")
n %= 100
print(n)` }),
  prog({ en: 'A full binary tree has 1 node on level 0, 2 on level 1, 4 on level 2, and so on (doubling). For a last level `n`, print the nodes on level n and the nodes in the **whole** tree (2ⁿ⁺¹ − 1).', hi: 'Full binary tree mein level 0 par 1 node, level 1 par 2, level 2 par 4, aise hi do guna hota jaata hai. Aakhri level `n` ke liye level n ke nodes aur **poore** tree ke nodes (2ⁿ⁺¹ − 1) print karo.', starter: one, inputs: ['3'], gen: 'str(R.randint(0, 60))', sol: c`n = int(input())
print(2 ** n, 2 ** (n + 1) - 1)` }),
  prog({ en: 'Three different numbers are read. Print the **middle** one (neither the largest nor the smallest) using only `min`, `max`, `+` and `-`.', hi: 'Teen alag numbers padhe jaate hain. **Beech wala** (na sabse bada, na sabse chhota) print karo, sirf `min`, `max`, `+` aur `-` se.', starter: 'a, b, c = map(int, input().split())\n\n', inputs: ['8 3 5'], gen: '" ".join(map(str, R.sample(range(-50, 50), 3)))', sol: c`a, b, c = map(int, input().split())
print(a + b + c - max(a, b, c) - min(a, b, c))`, hint: ['Total minus the largest minus the smallest leaves the middle.', 'Total mein se sabse bada aur sabse chhota ghatao, beech wala bachta hai.'] }),
  prog({ en: 'A share costs `a` rupees in the morning and `b` rupees in the evening. Print the change in percent of the morning price, rounded to 1 digit. Example: `200 230` → `15.0`.', hi: 'Ek share subah `a` rupaye aur shaam ko `b` rupaye ka hai. Subah ke daam ke percent mein badlaav print karo, 1 digit tak round. Example: `200 230` → `15.0`.', starter: two, inputs: ['200 230', '80 60'], gen: 'f"{R.randint(1, 500)} {R.randint(1, 500)}"', sol: c`a, b = map(int, input().split())
print(round((b - a) * 100 / a, 1))` }),
  prog({ en: 'A clock shows hour `a` (0–23). Print the hour after `b` hours have passed, and how many midnights were crossed.', hi: 'Ghadi mein `a` baje hain (0–23). `b` ghante baad kitne baje honge aur kitni baar aadhi raat aayi, print karo.', starter: two, inputs: ['22 5', '10 50'], gen: 'f"{R.randint(0, 23)} {R.randint(0, 200)}"', sol: c`a, b = map(int, input().split())
print((a + b) % 24, (a + b) // 24)` }),
);
