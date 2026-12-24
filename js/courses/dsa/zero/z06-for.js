// DSA › Chapter 0 › for loops and range.
// Original lesson written for CodeSeekho.
import { c, p, h, tip, warn, ex, exIn, quiz, mcq, out, prog, lesson } from '../kit.js';

export default lesson('zero-for', '0.6 for and range: repeat for every item', '0.6 for aur range: har item ke liye dohrao',
  p(`Use \`while\` when you don't know how often to repeat. Use \`for\` when you want to do something **for each item** of a group: each number from 1 to 10, each letter of a word, each value in a list.

\`for x in group:\` takes the first item, names it \`x\`, runs the indented lines, then takes the next item, and so on until the group is finished. You never write \`i += 1\` yourself, so there is no danger of an infinite loop.`,
    `\`while\` tab use karo jab pata na ho kitni baar dohraana hai. \`for\` tab jab **har item** ke liye kuch karna ho: 1 se 10 tak har number, word ka har letter, list ki har value.

\`for x in group:\` pehla item leta hai, use \`x\` naam deta hai, andar ki lines chalata hai, phir agla item, aise hi group khatam hone tak. \`i += 1\` khud nahi likhna padta, isliye infinite loop ka khatra nahi.`),
  h('range: a group of numbers', 'range: numbers ka group'),
  p(`\`range\` makes evenly spaced whole numbers. The **stop value is never included**.

| Code | Numbers | Read it as |
|---|---|---|
| \`range(5)\` | 0 1 2 3 4 | five numbers, starting at 0 |
| \`range(2, 6)\` | 2 3 4 5 | from 2, stop before 6 |
| \`range(1, 10, 3)\` | 1 4 7 | from 1 in steps of 3, stop before 10 |
| \`range(5, 0, -1)\` | 5 4 3 2 1 | backwards, stop before 0 |
| \`range(3, 3)\` | nothing | the loop is skipped |

Why does it start at 0 and leave out the end? Because positions in lists and texts start at 0. A list with 5 items has positions 0, 1, 2, 3, 4, which is exactly \`range(5)\`. Also, the number of values in \`range(a, b)\` is simply b − a.

To go from 1 to n **including** n, write \`range(1, n + 1)\`. Forgetting the \`+ 1\` is the famous **off-by-one error**.`,
    `\`range\` barabar doori wale poore numbers banata hai. **Stop value kabhi shaamil nahi hoti.**

| Code | Numbers | Aise padho |
|---|---|---|
| \`range(5)\` | 0 1 2 3 4 | paanch numbers, 0 se shuru |
| \`range(2, 6)\` | 2 3 4 5 | 2 se, 6 se pehle ruko |
| \`range(1, 10, 3)\` | 1 4 7 | 1 se 3-3 ke kadam, 10 se pehle ruko |
| \`range(5, 0, -1)\` | 5 4 3 2 1 | ulta, 0 se pehle ruko |
| \`range(3, 3)\` | kuch nahi | loop chalta hi nahi |

0 se kyun shuru hota hai aur ant kyun chhod deta hai? Kyunki lists aur texts mein positions 0 se shuru hoti hain. 5 items ki list mein positions 0, 1, 2, 3, 4 hain, jo bilkul \`range(5)\` hai. Aur \`range(a, b)\` mein values ki ginti bas b − a hai.

1 se n tak, n **ke saath**, chahiye to \`range(1, n + 1)\` likho. \`+ 1\` bhoolna mashhoor **off-by-one error** hai.`),
  ex('Four loops, four groups', 'Chaar loops, chaar groups', c`for i in range(4):
    print("i =", i, end="  ")
print()

for x in range(10, 0, -3):
    print(x, end=" ")
print()

for letter in "heap":
    print(letter, end="-")
print()

for value in [40, 10, 30]:
    print(value, "doubled is", value * 2)`,
    `- The first loop gives 0, 1, 2, 3: four rounds, the 4 is not included.
- The second counts down: 10, 7, 4, 1. The next would be −2, which is past 0, so it stops.
- A text is a group of letters, so \`for\` walks through it letter by letter.
- A list is a group of values. The loop variable can have any name; choose one that says what it is.`,
    `- Pehla loop 0, 1, 2, 3 deta hai: chaar chakkar, 4 shaamil nahi.
- Doosra neeche ginta hai: 10, 7, 4, 1. Agla −2 hota, jo 0 ke paar hai, isliye ruk gaya.
- Text letters ka group hai, isliye \`for\` usme letter by letter chalta hai.
- List values ka group hai. Loop variable ka naam kuch bhi ho sakta hai; aisa chuno jo bataye wo kya hai.`),
  h('Adding things up', 'Jodte jaana'),
  exIn('Sum and product from 1 to n', '1 se n tak jod aur guna', '5', c`n = int(input())
total = 0
product = 1
for i in range(1, n + 1):
    total += i
    product *= i
    print("i", i, "| total", total, "| product", product)
print("sum", total, "factorial", product)`,
    `| i | total | product |
|---|---|---|
| start | 0 | 1 |
| 1 | 1 | 1 |
| 2 | 3 | 2 |
| 3 | 6 | 6 |
| 4 | 10 | 24 |
| 5 | 15 | 120 |

- A sum starts at **0** and a product starts at **1**. If you start a product at 0, it stays 0 forever.
- 1 × 2 × … × n is called n **factorial**, written n!. It is also the number of ways to arrange n different things.`,
    `| i | total | product |
|---|---|---|
| shuru | 0 | 1 |
| 1 | 1 | 1 |
| 2 | 3 | 2 |
| 3 | 6 | 6 |
| 4 | 10 | 24 |
| 5 | 15 | 120 |

- Jod **0** se shuru hota hai aur guna **1** se. Guna 0 se shuru karo to hamesha 0 hi rahega.
- 1 × 2 × … × n ko n **factorial** kehte hain, n!. Ye n alag cheezon ko sajaane ke tareekon ki ginti bhi hai.`),
  h('for with if, break and else', 'for ke saath if, break aur else'),
  p(`Most algorithms are "for each item: check something". Combine \`for\` and \`if\`:

- keep only some items: \`if x % 2 == 0:\`
- stop early when you have found it: \`break\`
- a \`for\` loop may have an \`else:\` (same left edge as \`for\`). It runs only if the loop ended **without** \`break\`. Read it as "not found".`,
    `Zyadatar algorithms hote hain "har item ke liye: kuch check karo". \`for\` aur \`if\` ko milao:

- sirf kuch items rakho: \`if x % 2 == 0:\`
- mil jaaye to jaldi ruko: \`break\`
- \`for\` loop ka apna \`else:\` ho sakta hai (\`for\` ke hi left edge par). Wo tabhi chalta hai jab loop **bina** \`break\` ke khatam ho. Ise "nahi mila" padho.`),
  exIn('Is n a prime number?', 'Kya n prime number hai?', '91', c`n = int(input())
for d in range(2, n):
    if n % d == 0:
        print(n, "is divisible by", d, "so it is not prime")
        break
else:
    print(n, "is prime")`,
    `- We try every possible divisor 2, 3, 4, … below n.
- 91 is divisible by 7. We print it and \`break\`; there is no reason to try 8, 9, 10 …
- Try the input 97: no divisor is found, the loop ends normally, and \`else\` prints "is prime".
- Later you'll learn that testing up to √n is enough. First make it correct, then make it fast.`,
    `- Hum har mumkin divisor 2, 3, 4, … n se kam try karte hain.
- 91, 7 se divide hota hai. Print karke \`break\`; 8, 9, 10 … try karne ki zaroorat nahi.
- Input 97 try karo: koi divisor nahi milta, loop aaram se khatam hota hai, aur \`else\` "is prime" print karta hai.
- Baad mein seekhoge ki √n tak check karna kaafi hai. Pehle sahi banao, phir tez.`),
  tip(`**for or while?** If you can say "for each …" or "n times", use \`for\`. If you say "as long as …" or "until …", use \`while\`.`,
    `**for ya while?** Agar keh sako "har … ke liye" ya "n baar", to \`for\`. Agar kehte ho "jab tak …", to \`while\`.`),
  warn(`Don't change the loop variable inside a \`for\` loop: \`i += 1\` inside has no effect on the next round, because \`for\` takes the next item from the group anyway. If you need jumps, use a step in \`range\` or a \`while\` loop.`,
    `\`for\` loop ke andar loop variable mat badlo: andar \`i += 1\` ka agle chakkar par koi asar nahi, kyunki \`for\` group se agla item hi leta hai. Chhalaang chahiye to \`range\` mein step do ya \`while\` use karo.`),

  quiz(
    out('for i in range(3, 8, 2):\n    print(i, end=" ")', '3 5 7 ', 'Steps of 2 from 3, stopping before 8.', '3 se 2-2 ke kadam, 8 se pehle rukna.'),
    mcq('How many numbers are in `range(4, 11)`?', '`range(4, 11)` mein kitne numbers hain?', ['6', '7', '8'], 1, '11 − 4 = 7.', '11 − 4 = 7.'),
    out('t = 0\nfor x in [3, 4, 5]:\n    t += x\nprint(t)', '12', '3 + 4 + 5.', '3 + 4 + 5.'),
    out('for i in range(2, 2):\n    print("hi")\nprint("end")', 'end', 'The range is empty, so the body never runs.', 'range khaali hai, isliye andar ki line kabhi nahi chalti.'),
    mcq('Which range gives 10, 9, …, 1?', 'Kaunsa range 10, 9, …, 1 deta hai?', ['`range(10, 0, -1)`', '`range(10, 1, -1)`', '`range(1, 10, -1)`', '`range(10, 0)`'], 0, 'The stop value 0 is not included.', 'Stop value 0 shaamil nahi hoti.'),
    out('for x in [2, 4, 7, 8]:\n    if x % 2 == 1:\n        break\nelse:\n    x = -1\nprint(x)', '7', 'The break happens at 7, so else is skipped.', '7 par break hota hai, isliye else nahi chalta.'),
    mcq('A product is collected in a loop. What must its start value be?', 'Loop mein guna jama kar rahe ho. Shuru ki value kya ho?', ['0', '1', '10'], 1, 'Starting with 0 makes every product 0.', '0 se shuru karne par har guna 0 ho jaata hai.'),
  ),

  h('Practice: for loops', 'Practice: for loops'),
  prog({ en: 'Read `a b` (a ≤ b). Print all numbers from a to b, **both included**, on one line.', hi: '`a b` padho (a ≤ b). a se b tak ke sab numbers, **dono shaamil**, ek line mein print karo.', inputs: ['3 8', '5 5'], gen: '(lambda a: f"{a} {a + R.randint(0, 20)}")(R.randint(-10, 10))', sol: c`a, b = map(int, input().split())
for x in range(a, b + 1):
    print(x, end=" ")
print()` }),
  prog({ en: 'Read `n` ≥ 0. Print the sum of the **squares** 1² + 2² + … + n² with a loop.', hi: '`n` ≥ 0 padho. **Squares** ka jod 1² + 2² + … + n² loop se print karo.', inputs: ['3', '0'], gen: 'str(R.randint(0, 200))', sol: c`n = int(input())
total = 0
for i in range(1, n + 1):
    total += i * i
print(total)` }),
  prog({ en: 'Read `a b k` (a ≤ b, k > 0). Print how many numbers from a to b (included) are divisible by k.', hi: '`a b k` padho (a ≤ b, k > 0). a se b (shaamil) tak kitne numbers k se divide hote hain, print karo.', inputs: ['1 10 3', '6 6 6'], gen: '(lambda a: f"{a} {a + R.randint(0, 60)} {R.randint(1, 9)}")(R.randint(0, 60))', sol: c`a, b, k = map(int, input().split())
count = 0
for x in range(a, b + 1):
    if x % k == 0:
        count += 1
print(count)` }),
  prog({ en: 'Read `n` ≥ 1 and print all its divisors from small to large on one line.', hi: '`n` ≥ 1 padho aur uske sab divisors chhote se bade ek line mein print karo.', inputs: ['12', '1', '13'], gen: 'str(R.randint(1, 300))', sol: c`n = int(input())
for d in range(1, n + 1):
    if n % d == 0:
        print(d, end=" ")
print()` }),
  prog({ en: 'A number is **perfect** if the divisors smaller than itself add up to it (6 = 1 + 2 + 3). Read `n` ≥ 2 and print `perfect` or `no`.', hi: 'Number **perfect** hai agar usse chhote divisors ka jod wahi number ho (6 = 1 + 2 + 3). `n` ≥ 2 padho aur `perfect` ya `no` print karo.', inputs: ['6', '28', '12'], gen: 'str(R.choice([6, 28, 496, R.randint(2, 500)]))', sol: c`n = int(input())
total = 0
for d in range(1, n):
    if n % d == 0:
        total += d
if total == n:
    print("perfect")
else:
    print("no")` }),
  prog({ en: 'Read `n`, then `n` numbers, **one per line**. Print the sum of the positive ones and the sum of the negative ones on one line.', hi: '`n` padho, phir `n` numbers, **har line mein ek**. Positive walon ka jod aur negative walon ka jod ek line mein print karo.', inputs: ['4\n5\n-2\n7\n-1', '1\n0'], gen: '(lambda n: "\\n".join([str(n)] + [str(R.randint(-20, 20)) for _ in range(n)]))(R.randint(1, 8))', sol: c`n = int(input())
plus = 0
minus = 0
for _ in range(n):
    x = int(input())
    if x > 0:
        plus += x
    else:
        minus += x
print(plus, minus)`, hint: ['Use `for _ in range(n):` when you don\'t need the counter.', 'Counter ki zaroorat na ho to `for _ in range(n):` use karo.'] }),
  prog({ en: 'Read `n` ≥ 1. Print the sum 1 − 2 + 3 − 4 + … ± n (odd numbers are added, even ones subtracted).', hi: '`n` ≥ 1 padho. 1 − 2 + 3 − 4 + … ± n print karo (odd judte hain, even ghatte hain).', inputs: ['4', '5'], gen: 'str(R.randint(1, 100))', sol: c`n = int(input())
total = 0
for i in range(1, n + 1):
    if i % 2 == 1:
        total += i
    else:
        total -= i
print(total)` }),
  prog({ en: 'Read `base` and `times` (times ≥ 0) and print base to the power times, with a loop and `*` only (no `**`, no `pow`).', hi: '`base` aur `times` (times ≥ 0) padho aur base ki power times print karo, sirf loop aur `*` se (`**`, `pow` nahi).', forbid: ['**', 'pow'], inputs: ['2 10', '7 0'], gen: 'f"{R.randint(-6, 9)} {R.randint(0, 12)}"', sol: c`base, times = map(int, input().split())
result = 1
for _ in range(times):
    result *= base
print(result)` }),
  prog({ en: 'Read a word. Print each letter with its position, one per line: `0 h`, `1 e`, … Use `range(len(word))`.', hi: 'Ek word padho. Har letter uski position ke saath, har line mein ek: `0 h`, `1 e`, … `range(len(word))` use karo.', inputs: ['heap', 'x'], sol: c`word = input()
for i in range(len(word)):
    print(i, word[i])` }),
  prog({ en: 'Read a word and print it **backwards** using a `for` loop and `range` with step −1 (no slicing, no `reversed`).', hi: 'Ek word padho aur `for` loop aur step −1 wale `range` se **ulta** print karo (slicing, `reversed` nahi).', forbid: ['reversed', '::'], inputs: ['stack', 'a', 'algorithm'], sol: c`word = input()
for i in range(len(word) - 1, -1, -1):
    print(word[i], end="")
print()`, hint: ['The last position is len(word) − 1, and position 0 must be included, so stop before −1.', 'Aakhri position len(word) − 1 hai, aur position 0 shaamil honi chahiye, isliye −1 se pehle ruko.'] }),
  prog({ en: 'Read `n` ≥ 1 and print `prime` or `not prime`. (1 is not prime.)', hi: '`n` ≥ 1 padho aur `prime` ya `not prime` print karo. (1 prime nahi hai.)', inputs: ['7', '1', '9', '2'], gen: 'str(R.randint(1, 400))', sol: c`n = int(input())
answer = "prime"
if n < 2:
    answer = "not prime"
for d in range(2, n):
    if n % d == 0:
        answer = "not prime"
        break
print(answer)` }),
  prog({ en: 'Read `n k` (k ≥ 1). Print the first `n` multiples of k as a chain: `n = 4, k = 6` → `6 -> 12 -> 18 -> 24` (no arrow at the end; n ≥ 1).', hi: '`n k` padho (k ≥ 1). k ke pehle `n` multiples chain ki tarah print karo: `n = 4, k = 6` → `6 -> 12 -> 18 -> 24` (ant mein teer nahi; n ≥ 1).', inputs: ['4 6', '1 5'], gen: 'f"{R.randint(1, 9)} {R.randint(1, 12)}"', sol: c`n, k = map(int, input().split())
for i in range(1, n + 1):
    if i > 1:
        print(" -> ", end="")
    print(i * k, end="")
print()`, hint: ['Print the arrow before every number except the first.', 'Pehle number ko chhod kar har number se pehle teer print karo.'] }),
  prog({ en: 'Read `a b`, both ≥ 1. Print their greatest common divisor by trying every number from the smaller one **down** to 1 and stopping at the first that divides both.', hi: '`a b` padho, dono ≥ 1. Unka greatest common divisor print karo: chhote number se **neeche** 1 tak har number try karo aur jo pehla dono ko divide kare wahan ruko.', forbid: ['gcd'], inputs: ['12 18', '7 5'], gen: '(lambda g: f"{g * R.randint(1, 20)} {g * R.randint(1, 20)}")(R.randint(1, 12))', sol: c`a, b = map(int, input().split())
for d in range(min(a, b), 0, -1):
    if a % d == 0 and b % d == 0:
        print(d)
        break` }),
  prog({ en: '**Balloon game.** People count 1, 2, 3, … n. Instead of a multiple of 4 they say `pop`, instead of a number containing the digit 7 they say `bang`, and if both are true `pop-bang`. Print what is said, on one line.', hi: '**Balloon game.** Log 1, 2, 3, … n ginte hain. 4 ke multiple ki jagah `pop`, jis number mein digit 7 ho uski jagah `bang`, aur dono sach hon to `pop-bang` bolte hain. Jo bola gaya, ek line mein print karo.', inputs: ['8', '28'], gen: 'str(R.randint(1, 80))', sol: c`n = int(input())
for i in range(1, n + 1):
    seven = "7" in str(i)
    if i % 4 == 0 and seven:
        print("pop-bang", end=" ")
    elif i % 4 == 0:
        print("pop", end=" ")
    elif seven:
        print("bang", end=" ")
    else:
        print(i, end=" ")
print()`, hint: ['`"7" in str(i)` asks whether the digit 7 occurs. Check "both" first.', '`"7" in str(i)` poochta hai ki digit 7 hai ya nahi. "Dono" wala pehle check karo.'] }),
  prog({ en: 'Read `n` ≥ 2 and then `n` heights on one line. Print how many times a height is **higher than the one just before it**.', hi: '`n` ≥ 2 padho aur phir ek line mein `n` heights. Kitni baar height **apne theek pehle wali se badi** hai, print karo.', inputs: ['5\n3 5 4 4 9'], gen: '(lambda n: f"{n}\\n" + " ".join(str(R.randint(1, 9)) for _ in range(n)))(R.randint(2, 10))', sol: c`n = int(input())
h = list(map(int, input().split()))
climbs = 0
for i in range(1, n):
    if h[i] > h[i - 1]:
        climbs += 1
print(climbs)`, hint: ['Start at position 1, so that position i − 1 always exists.', 'Position 1 se shuru karo, taaki position i − 1 hamesha ho.'] }),
  prog({ en: 'Read `n` ≥ 1. Print the first `n` numbers of the sequence that starts 2, 5 and where each next number is the sum of the last two **minus 1** (2, 5, 6, 10, 15, …).', hi: '`n` ≥ 1 padho. Us sequence ke pehle `n` numbers print karo jo 2, 5 se shuru hoti hai aur jisme agla number pichhle do ka jod **minus 1** hai (2, 5, 6, 10, 15, …).', inputs: ['5', '1'], gen: 'str(R.randint(1, 25))', sol: c`n = int(input())
a, b = 2, 5
for _ in range(n):
    print(a, end=" ")
    a, b = b, a + b - 1
print()`, hint: ['Keep only two numbers and move them one step forward: `a, b = b, a + b - 1`.', 'Sirf do numbers rakho aur unhe ek kadam aage badhao: `a, b = b, a + b - 1`.'] }),
);
