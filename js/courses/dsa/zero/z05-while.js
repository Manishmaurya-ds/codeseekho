// DSA › Chapter 0 › while loops: repeat until something is true, with dry runs.
// Original lesson written for CodeSeekho.
import { c, p, h, tip, warn, ex, exIn, show, quiz, mcq, out, prog, lesson } from '../kit.js';

export default lesson('zero-while', '0.5 while: repeat as long as it is needed', '0.5 while: jab tak zaroorat ho, dohrao',
  p(`Computers are great at repeating. A \`while\` loop is an \`if\` that comes back: as long as the question is True, do the lines below and **ask again**.

Think of climbing stairs in the dark: *while there is another step, step up*. You don't know the number of steps in advance; you just keep checking.

Every good while loop has three parts:

1. **Start**: give the variables their first values (before the loop).
2. **Question**: \`while question:\` decides whether to go around once more.
3. **Progress**: something inside the loop changes so that the question becomes False one day.

If part 3 is missing, the loop never ends. That is called an **infinite loop**; the page stops it after some seconds with a message.`,
    `Computers dohraane mein maahir hain. \`while\` loop ek \`if\` hai jo wapas aata hai: jab tak sawaal True hai, neeche ki lines karo aur **phir poocho**.

Andhere mein seedhiyan chadhna socho: *jab tak ek aur step hai, upar chadho*. Pehle se pata nahi kitne steps hain; bas check karte raho.

Har acche while loop ke teen hisse hain:

1. **Shuruaat**: variables ko pehli values do (loop se pehle).
2. **Sawaal**: \`while sawaal:\` tay karta hai ki ek chakkar aur lagana hai ya nahi.
3. **Aage badhna**: loop ke andar kuch badalta hai taaki ek din sawaal False ho.

Hissa 3 na ho to loop kabhi khatam nahi hota. Ise **infinite loop** kehte hain; page kuch second baad message ke saath use rok deta hai.`),
  ex('Counting up, with a dry run', 'Ginti upar, dry run ke saath', c`i = 1                      # 1. start
while i <= 4:              # 2. question
    print("i is", i)
    i += 1                 # 3. progress
print("after the loop i is", i)`,
    `| i at the question | is i <= 4? | printed | i becomes |
|---|---|---|---|
| 1 | yes | i is 1 | 2 |
| 2 | yes | i is 2 | 3 |
| 3 | yes | i is 3 | 4 |
| 4 | yes | i is 4 | 5 |
| 5 | **no** | after the loop i is 5 | - |

The loop ran 4 times, but the question was asked **5** times. After the loop \`i\` is 5, not 4: it is the first value that failed. Beginners often forget this.`,
    `| sawaal ke waqt i | kya i <= 4? | print hua | i ho jaata hai |
|---|---|---|---|
| 1 | haan | i is 1 | 2 |
| 2 | haan | i is 2 | 3 |
| 3 | haan | i is 3 | 4 |
| 4 | haan | i is 4 | 5 |
| 5 | **nahi** | after the loop i is 5 | - |

Loop 4 baar chala, par sawaal **5** baar poocha gaya. Loop ke baad \`i\` 5 hai, 4 nahi: ye wo pehli value hai jo fail hui. Beginners ye aksar bhool jaate hain.`),
  h('The digit loop: a pattern worth knowing by heart', 'Digit loop: yaad rakhne layak pattern'),
  p(`You know that \`n % 10\` is the last digit and \`n // 10\` removes it. Repeat that until nothing is left, and you visit **every digit**, from right to left. We don't know in advance how many digits there are, so \`while\` is perfect.`,
    `Tum jaante ho \`n % 10\` aakhri digit hai aur \`n // 10\` use hata deta hai. Ise tab tak dohrao jab tak kuch na bache, to **har digit** par pahunch jaate ho, right se left. Pehle se pata nahi kitne digits hain, isliye \`while\` ekdum sahi hai.`),
  exIn('Sum and count of digits', 'Digits ka jod aur ginti', '4725', c`n = int(input())
total = 0
count = 0
while n > 0:
    digit = n % 10
    total += digit
    count += 1
    print("digit", digit, "| total so far", total, "| left", n // 10)
    n //= 10
print("sum of digits:", total, "number of digits:", count)`,
    `- \`total\` starts at 0 and collects the digits one by one. A variable that collects like this is called an **accumulator**.
- Round 1: digit 5, total 5, 472 is left. Round 2: digit 2, total 7, 47 is left. Then 7 and 4.
- When \`n\` becomes 0, there are no digits left and the loop stops.
- For n = 0 the loop does not run at all, so the count is 0. If 0 can be an input, treat it separately.`,
    `- \`total\` 0 se shuru hota hai aur ek-ek karke digits jama karta hai. Aise jama karne wale variable ko **accumulator** kehte hain.
- Chakkar 1: digit 5, total 5, 472 bacha. Chakkar 2: digit 2, total 7, 47 bacha. Phir 7 aur 4.
- \`n\` 0 ho jaaye to koi digit nahi bacha aur loop ruk jaata hai.
- n = 0 ke liye loop chalta hi nahi, isliye count 0 hai. Agar 0 input ho sakta hai to use alag se dekho.`),
  h('Halving: why some algorithms are so fast', 'Aadha karna: kuch algorithms itne tez kyun hain'),
  ex('How often can you halve 1000?', '1000 ko kitni baar aadha kar sakte ho?', c`n = 1000
steps = 0
while n > 1:
    n //= 2
    steps += 1
print("steps:", steps)

n = 1000000
steps = 0
while n > 1:
    n //= 2
    steps += 1
print("steps for a million:", steps)`,
    `- 1000 → 500 → 250 → 125 → 62 → 31 → 15 → 7 → 3 → 1: only 9 steps.
- A million needs just 19 steps. The number became 1000 times bigger and the work only doubled.
- This number of halvings is called the **logarithm** (log₂ n). Binary search, heaps and balanced trees are fast for exactly this reason.`,
    `- 1000 → 500 → 250 → 125 → 62 → 31 → 15 → 7 → 3 → 1: sirf 9 steps.
- Das lakh ko bas 19 steps lagte hain. Number 1000 guna bada hua aur kaam sirf do guna.
- Aadha karne ki is ginti ko **logarithm** (log₂ n) kehte hain. Binary search, heaps aur balanced trees isi wajah se tez hain.`),
  h('break, continue and while True', 'break, continue aur while True'),
  p(`- \`break\` leaves the loop **immediately**.
- \`continue\` skips the rest of this round and goes back to the question.
- \`while True:\` runs until a \`break\`. It is useful when you find out in the **middle** of a round that you must stop, for example when reading numbers until a 0 arrives.`,
    `- \`break\` loop se **turant** bahar nikalta hai.
- \`continue\` is chakkar ka baaki hissa chhod kar wapas sawaal par jaata hai.
- \`while True:\` tab tak chalta hai jab tak \`break\` na aaye. Ye tab kaam aata hai jab chakkar ke **beech** mein pata chale ki rukna hai, jaise 0 aane tak numbers padhna.`),
  exIn('Read numbers until 0', '0 aane tak numbers padho', '5\n-3\n8\n0', c`total = 0
while True:
    x = int(input())
    if x == 0:
        break                 # stop, don't add anything
    if x < 0:
        print("skipping", x)
        continue              # ignore negative numbers
    total += x
print("total", total)`,
    `- 5 is added. −3 is reported and skipped: \`continue\` jumps back to the top, so \`total += x\` is not reached.
- 8 is added. 0 means stop: \`break\` jumps to the line after the loop.
- The value that means "the end" (here 0) is called a **sentinel**.`,
    `- 5 jud gaya. −3 bataya aur chhod diya gaya: \`continue\` upar kood jaata hai, isliye \`total += x\` tak nahi pahunchta.
- 8 jud gaya. 0 matlab ruko: \`break\` loop ke baad wali line par le jaata hai.
- Jo value "ant" batati hai (yahan 0), use **sentinel** kehte hain.`),
  show('An infinite loop (don\'t run it)', 'Infinite loop (ise mat chalao)', c`i = 1
while i <= 4:
    print(i)
# i never changes, so the question is True forever`,
    `The progress line \`i += 1\` is missing. When a page or program hangs, this is the first thing to look for: **does something in the loop change the question?**`,
    `Aage badhne wali line \`i += 1\` nahi hai. Page ya program atak jaaye to sabse pehle ye dekho: **kya loop ke andar kuch sawaal ko badal raha hai?**`),

  quiz(
    out('i = 10\nwhile i > 4:\n    i -= 3\nprint(i)', '4', '10 → 7 → 4; now 4 > 4 is False.', '10 → 7 → 4; ab 4 > 4 False hai.'),
    out('n = 306\nwhile n > 0:\n    print(n % 10, end=" ")\n    n //= 10', '6 0 3 ', 'The digits come from right to left.', 'Digits right se left aate hain.'),
    out('x = 1\nwhile x < 100:\n    x *= 3\nprint(x)', '243', '1, 3, 9, 27, 81, 243: the first value that is not below 100.', '1, 3, 9, 27, 81, 243: pehli value jo 100 se kam nahi.'),
    mcq('How many times is the loop body run? `i = 5` then `while i < 5: i += 1`', 'Loop ke andar ki line kitni baar chalegi? `i = 5` phir `while i < 5: i += 1`', ['0', '1', '5'], 0, 'The question is False at the very start.', 'Sawaal shuru mein hi False hai.'),
    out('i = 0\nwhile True:\n    i += 1\n    if i % 2 == 0:\n        continue\n    if i > 6:\n        break\n    print(i, end=" ")', '1 3 5 ', 'Even numbers are skipped; 7 is the first odd number above 6, so the loop ends before printing it.', 'Even numbers chhoot jaate hain; 7 pehla odd number hai jo 6 se bada hai, isliye print se pehle loop khatam.'),
    mcq('About how many halvings turn 1024 into 1?', '1024 ko kitni baar aadha karne par 1 bachta hai?', ['10', '32', '512'], 0, '2¹⁰ = 1024.', '2¹⁰ = 1024.'),
  ),

  h('Practice: while loops', 'Practice: while loops'),
  prog({ en: 'Read `n` ≥ 1 and print the countdown `n … 2 1 Go!` on one line, using `while`.', hi: '`n` ≥ 1 padho aur `while` se countdown `n … 2 1 Go!` ek line mein print karo.', inputs: ['5', '1'], gen: 'str(R.randint(1, 30))', forbid: ['for'], sol: c`n = int(input())
while n > 0:
    print(n, end=" ")
    n -= 1
print("Go!")` }),
  prog({ en: 'Read `n` ≥ 1. Print the powers of 2 that are ≤ n, on one line.', hi: '`n` ≥ 1 padho. 2 ki wo powers jo ≤ n hain, ek line mein print karo.', inputs: ['20', '64', '1'], gen: 'str(R.randint(1, 5000))', sol: c`n = int(input())
x = 1
while x <= n:
    print(x, end=" ")
    x *= 2
print()` }),
  prog({ en: 'Read `n` ≥ 0. Print the number written backwards **as a number** (so 1200 → 21), using `% 10` and `// 10`, not text.', hi: '`n` ≥ 0 padho. Number ulta likha hua **number ki tarah** print karo (1200 → 21), `% 10` aur `// 10` se, text se nahi.', inputs: ['4725', '1200', '0'], gen: 'str(R.randint(0, 999999))', forbid: ['str', 'reversed', '[::-1]'], sol: c`n = int(input())
back = 0
while n > 0:
    back = back * 10 + n % 10
    n //= 10
print(back)`, hint: ['Multiplying by 10 makes room for the next digit at the end.', '10 se guna karne par ant mein agle digit ki jagah banti hai.'] }),
  prog({ en: 'Read `n` ≥ 1. Print its largest digit.', hi: '`n` ≥ 1 padho. Uska sabse bada digit print karo.', inputs: ['4725', '1000'], gen: 'str(R.randint(1, 9999999))', sol: c`n = int(input())
best = 0
while n > 0:
    if n % 10 > best:
        best = n % 10
    n //= 10
print(best)` }),
  prog({ en: 'Read `n` ≥ 1 and a digit `d` on one line. Print how many times `d` appears in `n`.', hi: 'Ek line mein `n` ≥ 1 aur digit `d` padho. `n` mein `d` kitni baar aata hai, print karo.', inputs: ['70707 7', '123 9', '100 0'], gen: 'f"{R.randint(1, 10**8)} {R.randint(0, 9)}"', sol: c`n, d = map(int, input().split())
count = 0
while n > 0:
    if n % 10 == d:
        count += 1
    n //= 10
print(count)` }),
  prog({ en: 'Money grows by 10% every year (keep the exact decimal value). Read the start amount and the goal on one line (goal ≥ start > 0). Print after how many full years the goal is reached.', hi: 'Paisa har saal 10% badhta hai (decimal value poori rakho). Shuru ki rakam aur lakshya ek line mein padho (lakshya ≥ shuru > 0). Kitne poore saal baad lakshya poora hoga, print karo.', inputs: ['1000 2000', '500 500'], gen: '(lambda s: f"{s} {s + R.randint(0, 9000)}")(R.randint(100, 2000))', sol: c`money, goal = map(int, input().split())
years = 0
while money < goal:
    money *= 1.1
    years += 1
print(years)` }),
  prog({ en: '**The 3n + 1 game.** Start with `n` ≥ 1. If it is even, halve it; if it is odd, make it 3n + 1. Stop at 1. Print the whole path on one line, like `6 3 10 5 16 8 4 2 1`.', hi: '**3n + 1 ka khel.** `n` ≥ 1 se shuru. Even ho to aadha, odd ho to 3n + 1. 1 par ruko. Poora raasta ek line mein print karo, jaise `6 3 10 5 16 8 4 2 1`.', inputs: ['6', '1'], gen: 'str(R.randint(1, 60))', sol: c`n = int(input())
while n != 1:
    print(n, end=" ")
    if n % 2 == 0:
        n //= 2
    else:
        n = 3 * n + 1
print(1)` }),
  prog({ en: 'Read whole numbers, one per line, until `-1` comes (don\'t count it). Print how many numbers came and their largest, or `none` if −1 is first. All other numbers are ≥ 0.', hi: 'Poore numbers padho, ek line mein ek, jab tak `-1` na aaye (use mat gino). Kitne numbers aaye aur sabse bada print karo, ya −1 pehla ho to `none`. Baaki sab numbers ≥ 0 hain.', inputs: ['4\n9\n2\n-1', '-1'], gen: '"\\n".join([str(R.randint(0, 50)) for _ in range(R.randint(0, 6))] + ["-1"])', sol: c`count = 0
best = 0
while True:
    x = int(input())
    if x == -1:
        break
    count += 1
    if x > best:
        best = x
if count == 0:
    print("none")
else:
    print(count, best)` }),
  prog({ en: 'A snail climbs a wall of `h` metres. Each day it climbs `up` metres; each night it slides back `down` metres (up > down). Read `h up down`. Print the day on which it reaches the top.', hi: 'Ghongha `h` metre ki deewar chadhta hai. Har din `up` metre chadhta hai; har raat `down` metre phisalta hai (up > down). `h up down` padho. Kis din wo upar pahunchta hai, print karo.', inputs: ['10 3 2', '3 5 1'], gen: '(lambda d: f"{R.randint(1, 60)} {d + R.randint(1, 5)} {d}")(R.randint(0, 5))', sol: c`h, up, down = map(int, input().split())
day = 0
height = 0
while True:
    day += 1
    height += up
    if height >= h:
        break
    height -= down
print(day)`, hint: ['Check for the top right after climbing, before the night.', 'Chadhne ke turant baad, raat se pehle, check karo.'] }),
  prog({ en: 'Subtract your way to the remainder: read `a b` (a ≥ 0, b > 0) and print `a // b` and `a % b` **without** using `/`, `//` or `%`.', hi: 'Ghata-ghata kar remainder nikaalo: `a b` padho (a ≥ 0, b > 0) aur `a // b` aur `a % b` print karo, `/`, `//` ya `%` **ke bina**.', forbid: ['/', '%', 'divmod'], inputs: ['17 5', '3 10'], gen: 'f"{R.randint(0, 500)} {R.randint(1, 40)}"', sol: c`a, b = map(int, input().split())
times = 0
while a >= b:
    a -= b
    times += 1
print(times, a)` }),
  prog({ en: 'The **digital root**: add the digits of `n` ≥ 0; if the result has more than one digit, add its digits again, until one digit is left. 987 → 24 → 6. Print the final digit.', hi: '**Digital root**: `n` ≥ 0 ke digits jodo; result mein ek se zyada digit hon to phir digits jodo, jab tak ek digit bache. 987 → 24 → 6. Aakhri digit print karo.', inputs: ['987', '5', '0'], gen: 'str(R.randint(0, 10**9))', sol: c`n = int(input())
while n >= 10:
    total = 0
    while n > 0:
        total += n % 10
        n //= 10
    n = total
print(n)`, hint: ['A loop inside a loop: the inner one adds the digits, the outer one repeats until n < 10.', 'Loop ke andar loop: andar wala digits jodta hai, bahar wala n < 10 hone tak dohrata hai.'] }),
  prog({ en: 'Read `n` ≥ 2. Print its smallest divisor greater than 1. Try 2, 3, 4, … with `while` and stop at the first that divides n.', hi: '`n` ≥ 2 padho. 1 se bada sabse chhota divisor print karo. `while` se 2, 3, 4, … try karo aur jo pehla n ko divide kare, wahan ruko.', inputs: ['35', '13', '2'], gen: 'str(R.randint(2, 3000))', sol: c`n = int(input())
d = 2
while n % d != 0:
    d += 1
print(d)` }),
  prog({ en: 'A phone battery has `b` percent. A game uses 7% per round and may only start if at least 7% are left. Every third round (3, 6, 9, …) the phone is charged by 5% **after** the round. Read `b` and print the rounds played and the battery left.', hi: 'Phone ki battery `b` percent hai. Game har round mein 7% leta hai aur tabhi shuru hota hai jab kam se kam 7% bache hon. Har teesre round (3, 6, 9, …) ke **baad** phone 5% charge hota hai. `b` padho, kitne round khele aur kitni battery bachi, print karo.', inputs: ['30', '6'], gen: 'str(R.randint(0, 100))', sol: c`b = int(input())
rounds = 0
while b >= 7:
    b -= 7
    rounds += 1
    if rounds % 3 == 0:
        b += 5
print(rounds, b)` }),
  prog({ en: 'The program should print the numbers 1 to n (one per line), but it starts too early and stops too early. Repair it.', hi: 'Program ko 1 se n tak numbers print karne hain (har line mein ek), par wo jaldi shuru hota hai aur jaldi rukta hai. Theek karo.', starter: 'n = int(input())\ni = 0\nwhile i < n:\n    print(i)\n    i += 1\n', inputs: ['3', '1'], gen: 'str(R.randint(1, 12))', sol: c`n = int(input())
i = 1
while i <= n:
    print(i)
    i += 1`, hint: ['Two lines are wrong: the start value and the question.', 'Do lines galat hain: shuru ki value aur sawaal.'] }),
  prog({ en: 'Two hands move towards each other: `left` starts at `a`, `right` starts at `b` (a ≤ b). In each round print `left right`, then left goes up by 1 and right goes down by 1. Stop when they have passed each other (left > right). This is the **two pointers** pattern.', hi: 'Do haath ek doosre ki taraf badhte hain: `left` `a` se, `right` `b` se shuru (a ≤ b). Har chakkar mein `left right` print karo, phir left 1 badhe aur right 1 ghate. Jab wo ek doosre ko paar kar jaayen (left > right) to ruko. Ye **two pointers** pattern hai.', inputs: ['0 5', '2 4', '3 3'], gen: '(lambda a: f"{a} {a + R.randint(0, 9)}")(R.randint(0, 9))', sol: c`left, right = map(int, input().split())
while left <= right:
    print(left, right)
    left += 1
    right -= 1` }),
  prog({ en: 'Read `n` ≥ 1 and print its binary digits by dividing by 2 again and again. The remainders come from right to left, so build a text by putting each new remainder **in front**.', hi: '`n` ≥ 1 padho aur baar-baar 2 se divide karke uske binary digits print karo. Remainders right se left aate hain, isliye har naya remainder text ke **aage** lagao.', forbid: ['bin', 'format'], inputs: ['13', '1'], gen: 'str(R.randint(1, 100000))', sol: c`n = int(input())
bits = ""
while n > 0:
    bits = str(n % 2) + bits
    n //= 2
print(bits)` }),
);
