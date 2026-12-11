// Python › Loops › 5. while loops. Original lesson written for CodeSeekho.
const c = String.raw;

export default {
  id: 'while-loops',
  title: { en: 'while loops: repeat until a condition changes', hi: 'while loop: condition badalne tak repeat' },
  blocks: [
    { en: `A \`for\` loop runs once per item of a sequence, so you know in advance how many rounds there will be. A **\`while\` loop** runs **as long as a condition is True**, and is the right choice when you **don't know** how many rounds you need:

- keep asking until the user types a valid answer,
- keep dividing a number by 10 until no digits are left,
- keep doubling an investment until it reaches a target,
- keep a game running until the player quits,
- keep training a model until the error stops improving.

\`\`\`
while condition:
    body (must eventually make the condition False!)
\`\`\`

Python checks the condition **before every round**. If it is False at the very start, the body runs **zero** times.`,
      hi: `\`for\` loop sequence ke har item ke liye ek baar chalta hai, isliye pehle se pata hota hai kitne round honge. **\`while\` loop** **jab tak condition True hai** tab tak chalta hai, aur tab sahi choice hai jab aapko **pata nahi** kitne round chahiye:

- user sahi jawab type kare tab tak poochhte raho,
- digits khatam hone tak number ko 10 se bhaag dete raho,
- target tak pahunchne tak investment double karte raho,
- player quit kare tab tak game chalate raho,
- error sudharna band ho tab tak model train karte raho.

\`\`\`
while condition:
    body (jo aakhir mein condition ko False kare!)
\`\`\`

Python **har round se pehle** condition check karta hai. Agar shuru mein hi False ho to body **zero** baar chalti hai.` },

    { h: { en: 'Counting with while', hi: 'while se ginti' } },
    { title: { en: 'The three parts of a while loop', hi: 'while loop ke teen hisse' },
      code: c`i = 1
while i <= 5:
    print(i, end=" ")
    i += 1
print()
print("After the loop i =", i)

n = 10
while n > 0:
    print(n, end=" ")
    n -= 3
print()` },
    { how: { en: `- **Line 1** the **start**: the variable the condition uses must exist before the loop.
- **Line 2** the **condition**, checked before each round.
- **Line 4** the **update** that moves towards stopping. Here i goes 1 → 6; when i is 6 the condition is False and the loop ends → 1 2 3 4 5.
- **Line 6** after the loop i = 6 (the first value that failed the test).
- **Lines 8–11** counting down by 3: 10 7 4 1 (the next value, −2, fails \`n > 0\`).`,
      hi: `- **Line 1** **shuruaat**: condition jo variable use karti hai wo loop se pehle hona chahiye.
- **Line 2** **condition**, har round se pehle check.
- **Line 4** **update** jo rukne ki taraf le jaata hai. Yahan i 1 → 6; i 6 hone par condition False aur loop khatam → 1 2 3 4 5.
- **Line 6** loop ke baad i = 6 (pehli value jo test mein fail hui).
- **Line 8–11** 3-3 karke ulti ginti: 10 7 4 1 (agli value −2 \`n > 0\` mein fail).` } },
    { warn: { en: `**Infinite loop:** if the body never makes the condition False (e.g. you forget \`i += 1\`), the loop runs forever and the program hangs. On this site the runner has a time limit and will stop it; in a terminal press **Ctrl + C**.`,
      hi: `**Infinite loop:** agar body condition ko kabhi False na kare (jaise \`i += 1\` bhool jao), loop hamesha chalta hai aur program atak jaata hai. Is site par runner ki time limit hai aur wo use rok dega; terminal mein **Ctrl + C** dabao.` } },
    { run: false, title: { en: 'Bug: the update is missing', hi: 'Bug: update gayab hai' },
      code: c`i = 1
while i <= 5:
    print(i)
# i never changes, so "1" is printed forever` },

    { h: { en: 'Working with digits: % 10 and // 10', hi: 'Digits ke saath kaam: % 10 aur // 10' } },
    { en: `For a whole number n:
- \`n % 10\` is the **last digit** (1234 % 10 = 4),
- \`n // 10\` **removes** the last digit (1234 // 10 = 123).

Repeat both while \`n > 0\` and you visit every digit from right to left. This purely mathematical method is used in checksums (like the Luhn check on card numbers and the check digit of ISBNs), number puzzles, and dozens of interview problems.`,
      hi: `Poore number n ke liye:
- \`n % 10\` **aakhri digit** hai (1234 % 10 = 4),
- \`n // 10\` aakhri digit **hata deta** hai (1234 // 10 = 123).

\`n > 0\` rehne tak dono repeat karo to right se left har digit mil jaata hai. Ye shuddh ganit tareeka checksums (card numbers ka Luhn check aur ISBN ka check digit), number puzzles aur darjanon interview problems mein use hota hai.` },
    { title: { en: 'Sum, count and reverse of digits', hi: 'Digits ka jod, ginti aur ulta' },
      code: c`n = 9071
total = 0
count = 0
rev = 0
while n > 0:
    d = n % 10
    total += d
    count += 1
    rev = rev * 10 + d
    n //= 10
print("Sum:", total, "Digits:", count, "Reversed:", rev)` },
    { how: { en: `Trace for 9071:

| Round | d = n % 10 | total | count | rev | n after // 10 |
|---|---|---|---|---|---|
| 1 | 1 | 1 | 1 | 1 | 907 |
| 2 | 7 | 8 | 2 | 17 | 90 |
| 3 | 0 | 8 | 3 | 170 | 9 |
| 4 | 9 | 17 | 4 | 1709 | 0 |

- **Line 9** \`rev * 10 + d\` shifts the reversed number left and appends the new digit.
- When n becomes 0 the condition fails → Sum: 17 Digits: 4 Reversed: 1709.
- Note: for n = 0 the loop never runs, so "count of digits" would be 0. Handle 0 separately if it matters.`,
      hi: `9071 ke liye trace:

| Round | d = n % 10 | total | count | rev | // 10 ke baad n |
|---|---|---|---|---|---|
| 1 | 1 | 1 | 1 | 1 | 907 |
| 2 | 7 | 8 | 2 | 17 | 90 |
| 3 | 0 | 8 | 3 | 170 | 9 |
| 4 | 9 | 17 | 4 | 1709 | 0 |

- **Line 9** \`rev * 10 + d\` ulte number ko left khiskaata hai aur naya digit jodta hai.
- n 0 hone par condition fail → Sum: 17 Digits: 4 Reversed: 1709.
- Dhyaan do: n = 0 ke liye loop kabhi nahi chalta, isliye "digits ki ginti" 0 aati. Zaroori ho to 0 alag sambhalo.` } },
    { title: { en: 'Palindrome number (LeetCode 9)', hi: 'Palindrome number (LeetCode 9)' },
      code: c`x = 12321
original = x
rev = 0
while x > 0:
    rev = rev * 10 + x % 10
    x //= 10
print(original, "palindrome?", original == rev)` },
    { how: { en: `[LeetCode 9](https://leetcode.com/problems/palindrome-number/) asks you to solve it **without converting to a string**. Reverse the number with the digit method, keeping a copy of the original (the loop destroys \`x\`), then compare → 12321 palindrome? True. Negative numbers are never palindromes (the "-" is only at the front), which this code handles because the loop doesn't run and rev stays 0.`,
      hi: `[LeetCode 9](https://leetcode.com/problems/palindrome-number/) ise **string mein badle bina** hal karne ko kehta hai. Digit tareeke se number ulta karo, original ki copy rakh kar (loop \`x\` ko mita deta hai), phir compare → 12321 palindrome? True. Negative numbers kabhi palindrome nahi hote ("-" sirf aage hai), ye code use sambhal leta hai kyunki loop nahi chalta aur rev 0 rehta hai.` } },

    { h: { en: 'Repeat until a target', hi: 'Target tak repeat' } },
    { title: { en: 'Doubling money and halving numbers', hi: 'Paisa double aur numbers aadhe karna' },
      code: c`amount = 10000
rate = 8
years = 0
while amount < 20000:
    amount *= 1 + rate / 100
    years += 1
print(f"Doubles after {years} years: Rs {amount:,.0f}")

n = 100
steps = 0
while n != 1:
    if n % 2 == 0:
        n //= 2
    else:
        n = 3 * n + 1
    steps += 1
print("Collatz steps for 100:", steps)` },
    { how: { en: `- **Lines 4–6** we can't know the number of years in advance, so \`while\` keeps compounding until the amount reaches 20,000 → 10 years (Rs 21,589). The "rule of 72" estimate 72 / 8 = 9 is close.
- **Lines 11–16** the **Collatz** rule: halve even numbers, turn odd n into 3n + 1, until you reach 1. Nobody has proved it always reaches 1, yet it has for every number ever tried! For 100 it takes 25 steps.`,
      hi: `- **Line 4–6** saal ki ginti pehle se nahi pata, isliye \`while\` amount 20,000 tak pahunchne tak compound karta rehta hai → 10 saal (Rs 21,589). "Rule of 72" ka andaaza 72 / 8 = 9 paas hai.
- **Line 11–16** **Collatz** niyam: even numbers aadhe karo, odd n ko 3n + 1 banao, jab tak 1 na aaye. Kisi ne prove nahi kiya ki ye hamesha 1 tak pahunchta hai, phir bhi ab tak try kiye har number ke liye pahuncha hai! 100 ke liye 25 steps.` } },
    { title: { en: 'GCD by Euclid\'s method', hi: 'Euclid ke tareeke se GCD' },
      code: c`a, b = 84, 36
while b != 0:
    a, b = b, a % b
print("GCD:", a)` },
    { how: { en: `One of the oldest algorithms (about 2,300 years old): replace (a, b) with (b, a % b) until b is 0; then a is the greatest common divisor. (84, 36) → (36, 12) → (12, 0) → GCD 12. \`math.gcd\` does this for you, but now you know how.`,
      hi: `Sabse purane algorithms mein se ek (lagbhag 2,300 saal purana): (a, b) ko (b, a % b) se badlo jab tak b 0 na ho; tab a sabse bada common divisor hai. (84, 36) → (36, 12) → (12, 0) → GCD 12. \`math.gcd\` ye kar deta hai, par ab aapko pata hai kaise.` } },

    { h: { en: 'Asking until the input is valid', hi: 'Sahi input aane tak poochhna' } },
    { title: { en: 'Input validation loop', hi: 'Input validation loop' },
      stdin: 'abc\n-5\n42',
      code: c`age = input("Enter your age: ")
while not age.isdigit():
    print("Please type a whole number.")
    age = input("Enter your age: ")
print("Thanks! Next year you will be", int(age) + 1)` },
    { how: { en: `- The Input box above holds three answers: "abc", "-5", "42".
- **Line 1** reads "abc". **Line 2** "abc" is not all digits → the loop runs, prints a message and asks again → "-5" is also rejected ("-" isn't a digit) → "42" passes and the loop ends.
- This "ask, check, ask again" shape is used in every form, ATM and command-line tool.`,
      hi: `- Upar Input box mein teen jawab hain: "abc", "-5", "42".
- **Line 1** "abc" padhti hai. **Line 2** "abc" poora digits nahi → loop chalta hai, message print karke phir poochhta hai → "-5" bhi reject ("-" digit nahi) → "42" pass aur loop khatam.
- "Poochho, check karo, phir poochho" wali ye shakl har form, ATM aur command-line tool mein hoti hai.` } },
    { tip: { en: `Choosing between \`for\` and \`while\`: if you're going through items or a known count, use \`for\` (no update to forget, no infinite-loop risk). Use \`while\` when the stopping point depends on something that happens inside the loop.`,
      hi: `\`for\` aur \`while\` mein chunna: items par ya pakki ginti tak chalna ho to \`for\` (bhoolne layak update nahi, infinite loop ka khatra nahi). Jab rukna loop ke andar hone wali kisi baat par nirbhar ho tab \`while\`.` } },

    { h: { en: 'Practice: quick check', hi: 'Practice: jaldi check' } },
    { quiz: [
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'i = 0\nwhile i < 3:\n    print(i, end=" ")\n    i += 1', answer: '0 1 2', out: true, why: { en: 'Stops when i reaches 3.', hi: 'i 3 hone par rukta hai.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'i = 10\nwhile i < 3:\n    print(i)\n    i += 1\nprint("done")', answer: 'done', out: true, why: { en: 'The condition is False at the start, so the body runs 0 times.', hi: 'Shuru mein condition False, body 0 baar.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print(4567 % 10, 4567 // 10)', answer: '7 456', out: true, why: { en: 'Last digit, and the number without it.', hi: 'Aakhri digit, aur uske bina number.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'n = 345\ns = 0\nwhile n > 0:\n    s += n % 10\n    n //= 10\nprint(s)', answer: '12', out: true, why: { en: '5 + 4 + 3.', hi: '5 + 4 + 3.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'n = 1\nwhile n < 50:\n    n *= 3\nprint(n)', answer: '81', out: true, why: { en: '1 → 3 → 9 → 27 → 81, and 81 is not < 50.', hi: '1 → 3 → 9 → 27 → 81, aur 81 < 50 nahi.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'x = 120\nr = 0\nwhile x > 0:\n    r = r * 10 + x % 10\n    x //= 10\nprint(r)', answer: '21', out: true, why: { en: 'Reversed 120 is 021, which is the number 21.', hi: '120 ulta 021 hai, jo number 21 hai.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'a, b = 48, 18\nwhile b:\n    a, b = b, a % b\nprint(a)', answer: '6', out: true, why: { en: 'Euclid: GCD(48, 18) = 6. "while b" means while b is not 0.', hi: 'Euclid: GCD(48, 18) = 6. "while b" matlab jab tak b 0 nahi.' } },
      { q: { en: 'Which situation suits a while loop best?', hi: 'Kis situation mein while loop sabse sahi hai?' }, options: [{ en: 'printing every item of a list', hi: 'list ka har item print karna' }, { en: 'asking for a password until it is correct', hi: 'sahi hone tak password poochhna' }, { en: 'the table of 7 from 1 to 10', hi: '7 ka pahaada 1 se 10 tak' }], answer: 1, why: { en: 'The number of attempts is unknown.', hi: 'Koshishon ki ginti pata nahi.' } },
    ] },

    { h: { en: 'Practice: write the code', hi: 'Practice: code likho' } },
    { exercise: { task: { en: 'Using a `while` loop, print the numbers from 1 to `n` on one line.', hi: '`while` loop se 1 se `n` tak numbers ek line mein print karo.' }, starter: 'n = 5\n',
      test: c`import linecache
assert "while" in "".join(linecache.getlines("main.py")), "Use a while loop"
for v in [5, 1, 9]:
    assert rerun(n=v) == " ".join(str(i) for i in range(1, v + 1))`, solution: 'n = 5\ni = 1\nwhile i <= n:\n    print(i, end=" ")\n    i += 1' } },
    { exercise: { task: { en: 'Using a `while` loop, print the even numbers from `n` down to 0 (n is even), on one line.', hi: '`while` loop se `n` se 0 tak even numbers (n even hai) ek line mein print karo.' }, starter: 'n = 10\n',
      test: c`import linecache
assert "while" in "".join(linecache.getlines("main.py")), "Use a while loop"
for v in [10, 0, 4]:
    assert rerun(n=v) == " ".join(str(i) for i in range(v, -1, -2))`, solution: 'n = 10\nwhile n >= 0:\n    print(n, end=" ")\n    n -= 2' } },
    { exercise: { task: { en: 'Print the sum of the digits of `n` using `% 10` and `// 10` (no strings).', hi: '`% 10` aur `// 10` se (strings ke bina) `n` ke digits ka jod print karo.' }, starter: 'n = 98765\n',
      test: c`import linecache
assert "str(" not in "".join(linecache.getlines("main.py")), "Use % 10 and // 10, not str()"
for v in [98765, 7, 1000, 0]:
    assert rerun(n=v) == str(sum(int(d) for d in str(v)))`, solution: 'n = 98765\ntotal = 0\nwhile n > 0:\n    total += n % 10\n    n //= 10\nprint(total)' } },
    { exercise: { task: { en: 'Print how many digits `n` has using a `while` loop (no strings). For `n = 0`, print 1.', hi: '`while` loop se (strings ke bina) `n` mein kitne digits hain print karo. `n = 0` ke liye 1 print karo.' }, starter: 'n = 98765\n',
      test: c`import linecache
assert "str(" not in "".join(linecache.getlines("main.py")) and "len(" not in "".join(linecache.getlines("main.py")), "Count with a loop"
for v in [98765, 0, 7, 1000000]:
    assert rerun(n=v) == str(len(str(v)))`, solution: 'n = 98765\ncount = 0\nif n == 0:\n    count = 1\nwhile n > 0:\n    count += 1\n    n //= 10\nprint(count)' } },
    { exercise: { task: { en: 'Reverse the number `n` mathematically and print it (`1230` → `321`).', hi: '`n` ko ganit se ulta karke print karo (`1230` → `321`).' }, starter: 'n = 1234\n',
      test: c`import linecache
assert "str(" not in "".join(linecache.getlines("main.py")), "Use % 10 and // 10, not str()"
for v in [1234, 1230, 7, 1001]:
    assert rerun(n=v) == str(int(str(v)[::-1]))`, solution: 'n = 1234\nrev = 0\nwhile n > 0:\n    rev = rev * 10 + n % 10\n    n //= 10\nprint(rev)' } },
    { exercise: { task: { en: '[LeetCode 9](https://leetcode.com/problems/palindrome-number/) Palindrome Number: print `True` if the integer `x` reads the same backwards, without converting it to a string.', hi: '[LeetCode 9](https://leetcode.com/problems/palindrome-number/) Palindrome Number: agar integer `x` ulta padhne par same hai to `True` print karo, string mein badle bina.' }, starter: 'x = 121\n',
      test: c`import linecache
assert "str(" not in "".join(linecache.getlines("main.py")), "Don't convert to a string"
for v in [121, -121, 10, 0, 12321, 123]:
    want = str(v >= 0 and str(v) == str(v)[::-1])
    assert rerun(x=v) == want, f"For {v} print {want}"`, solution: 'x = 121\noriginal = x\nrev = 0\nwhile x > 0:\n    rev = rev * 10 + x % 10\n    x //= 10\nprint(original >= 0 and original == rev)' } },
    { exercise: { task: { en: '[LeetCode 1342](https://leetcode.com/problems/number-of-steps-to-reduce-a-number-to-zero/): if `num` is even divide it by 2, otherwise subtract 1. Print how many steps it takes to reach 0.', hi: '[LeetCode 1342](https://leetcode.com/problems/number-of-steps-to-reduce-a-number-to-zero/): agar `num` even hai to 2 se bhaag do, warna 1 ghatao. 0 tak pahunchne mein kitne steps lage print karo.' }, starter: 'num = 14\n',
      test: c`for v in [14, 8, 123, 0]:
    steps, n = 0, v
    while n:
        n = n // 2 if n % 2 == 0 else n - 1
        steps += 1
    assert rerun(num=v) == str(steps)`, solution: 'num = 14\nsteps = 0\nwhile num > 0:\n    if num % 2 == 0:\n        num //= 2\n    else:\n        num -= 1\n    steps += 1\nprint(steps)' } },
    { exercise: { task: { en: '[LeetCode 258](https://leetcode.com/problems/add-digits/) Add Digits: keep replacing `num` with the sum of its digits until it has one digit, then print it.', hi: '[LeetCode 258](https://leetcode.com/problems/add-digits/) Add Digits: `num` ko uske digits ke jod se badalte raho jab tak ek digit na bache, phir print karo.' }, starter: 'num = 38\n',
      test: c`for v in [38, 0, 9, 999999]:
    want = 0 if v == 0 else 1 + (v - 1) % 9
    assert rerun(num=v) == str(want)`, solution: 'num = 38\nwhile num >= 10:\n    total = 0\n    while num > 0:\n        total += num % 10\n        num //= 10\n    num = total\nprint(num)' } },
    { exercise: { task: { en: 'An investment of `amount` grows by `rate` % per year. Print how many whole years it takes to reach at least `target`.', hi: '`amount` ka investment har saal `rate` % badhta hai. Kam se kam `target` tak pahunchne mein kitne poore saal lagenge print karo.' }, starter: 'amount = 10000\nrate = 8\ntarget = 20000\n',
      test: c`for a, r, t in [(10000, 8, 20000), (100, 50, 100), (1000, 10, 1100), (500, 100, 4000)]:
    y, x = 0, a
    while x < t:
        x *= 1 + r / 100
        y += 1
    assert rerun(amount=a, rate=r, target=t) == str(y)`, solution: 'amount = 10000\nrate = 8\ntarget = 20000\nyears = 0\nwhile amount < target:\n    amount *= 1 + rate / 100\n    years += 1\nprint(years)' } },
    { exercise: { task: { en: 'Print the Collatz sequence starting at `n` until it reaches 1, on one line (`6` → `6 3 10 5 16 8 4 2 1`).', hi: '`n` se shuru karke 1 tak Collatz sequence ek line mein print karo (`6` → `6 3 10 5 16 8 4 2 1`).' }, starter: 'n = 6\n',
      test: c`for v in [6, 1, 7]:
    seq, x = [v], v
    while x != 1:
        x = x // 2 if x % 2 == 0 else 3 * x + 1
        seq.append(x)
    assert rerun(n=v) == " ".join(map(str, seq))`, solution: 'n = 6\nprint(n, end=" ")\nwhile n != 1:\n    if n % 2 == 0:\n        n //= 2\n    else:\n        n = 3 * n + 1\n    print(n, end=" ")' } },
    { exercise: { task: { en: "Print the GCD of `a` and `b` using Euclid's method with a `while` loop (no `math`).", hi: "`while` loop ke saath Euclid ke tareeke se `a` aur `b` ka GCD print karo (`math` ke bina)." }, starter: 'a = 84\nb = 36\n',
      test: c`import math, linecache
assert "gcd" not in "".join(linecache.getlines("main.py")), "Write the loop yourself"
for a, b in [(84, 36), (17, 5), (100, 75), (7, 0)]:
    assert rerun(a=a, b=b) == str(math.gcd(a, b))`, solution: 'a = 84\nb = 36\nwhile b != 0:\n    a, b = b, a % b\nprint(a)' } },
    { exercise: { task: { en: 'Convert the positive number `n` to binary with a `while` loop (repeatedly take `n % 2` and do `n //= 2`, building the string from the right). Print it. For 0 print `0`.', hi: '`while` loop se positive number `n` ko binary banao (baar-baar `n % 2` lo aur `n //= 2` karo, string right se banao). Print karo. 0 ke liye `0`.' }, starter: 'n = 13\n',
      test: c`import linecache
assert "bin(" not in "".join(linecache.getlines("main.py")) and ":b" not in "".join(linecache.getlines("main.py")), "Build it with a loop"
for v in [13, 1, 0, 255, 1024]:
    assert rerun(n=v) == format(v, "b")`, solution: 'n = 13\nbits = ""\nif n == 0:\n    bits = "0"\nwhile n > 0:\n    bits = str(n % 2) + bits\n    n //= 2\nprint(bits)' } },
    { exercise: { task: { en: 'Keep asking for a PIN with `input()` until the user types `1234`. Print `Wrong PIN` after each wrong try, and `Welcome!` at the end.', hi: '`input()` se PIN tab tak poochho jab tak user `1234` type na kare. Har galat koshish ke baad `Wrong PIN`, aur end mein `Welcome!` print karo.' }, starter: 'pin = input()\n', stdin: '1111\n0000\n1234',
      test: c`for tries in [["1111", "0000", "1234"], ["1234"], ["9", "1234"]]:
    want = "\n".join(["Wrong PIN"] * (len(tries) - 1) + ["Welcome!"])
    assert rerun(_input=tries) == want`, solution: 'pin = input()\nwhile pin != "1234":\n    print("Wrong PIN")\n    pin = input()\nprint("Welcome!")' } },
    { exercise: { task: { en: 'Read numbers with `input()` until the user types `0`. Then print how many numbers were entered (not counting the 0) and their total.', hi: '`input()` se numbers tab tak padho jab tak user `0` type na kare. Phir print karo kitne numbers aaye (0 ko chhod kar) aur unka total.' }, starter: '', stdin: '5\n10\n-3\n0',
      test: c`for vals in [[5, 10, -3], [], [7]]:
    assert rerun(_input=[str(v) for v in vals] + ["0"]) == f"{len(vals)} {sum(vals)}"`, solution: 'count = 0\ntotal = 0\nn = int(input())\nwhile n != 0:\n    count += 1\n    total += n\n    n = int(input())\nprint(count, total)' } },
    { exercise: { task: { en: '[LeetCode 231](https://leetcode.com/problems/power-of-two/) Power of Two: print `True` if `n` is a power of 2 (1, 2, 4, 8, ...). Keep dividing by 2 while it\'s even.', hi: '[LeetCode 231](https://leetcode.com/problems/power-of-two/) Power of Two: agar `n` 2 ki power hai (1, 2, 4, 8, ...) to `True` print karo. Even rehne tak 2 se bhaag dete raho.' }, starter: 'n = 16\n',
      test: c`for v in [16, 1, 3, 0, 1024, 6, -8]:
    want = str(v > 0 and v & (v - 1) == 0)
    assert rerun(n=v) == want, f"For {v} print {want}"`, solution: 'n = 16\nif n <= 0:\n    print(False)\nelse:\n    while n % 2 == 0:\n        n //= 2\n    print(n == 1)' } },
    { exercise: { task: { en: '[LeetCode 1281](https://leetcode.com/problems/subtract-the-product-and-sum-of-digits-of-an-integer/): print (product of the digits of `n`) − (sum of the digits).', hi: '[LeetCode 1281](https://leetcode.com/problems/subtract-the-product-and-sum-of-digits-of-an-integer/): (`n` ke digits ka guna) − (digits ka jod) print karo.' }, starter: 'n = 234\n',
      test: c`import math
for v in [234, 4421, 5, 101]:
    ds = [int(d) for d in str(v)]
    assert rerun(n=v) == str(math.prod(ds) - sum(ds))`, solution: 'n = 234\nproduct = 1\ntotal = 0\nwhile n > 0:\n    d = n % 10\n    product *= d\n    total += d\n    n //= 10\nprint(product - total)' } },
    { exercise: { task: { en: 'Print the smallest power of 2 that is **greater than or equal to** `n` (n ≥ 1), using a `while` loop.', hi: '`while` loop se 2 ki sabse chhoti power print karo jo `n` (n ≥ 1) ke **barabar ya usse badi** ho.' }, starter: 'n = 37\n',
      test: c`for v in [37, 1, 64, 65, 1000]:
    p = 1
    while p < v:
        p *= 2
    assert rerun(n=v) == str(p)`, solution: 'n = 37\np = 1\nwhile p < n:\n    p *= 2\nprint(p)' } },
  ],
};
