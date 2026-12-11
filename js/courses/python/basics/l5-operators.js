// Python › Getting started › 5. Arithmetic operators and precedence. Original lesson written for CodeSeekho.
const c = String.raw;

export default {
  id: 'operators',
  title: { en: 'Operators: maths in Python', hi: 'Operators: Python mein maths' },
  blocks: [
    { en: `**Operators** are the symbols that do work on values: \`+\` adds, \`*\` multiplies, \`>\` compares. You already met some of them. This lesson covers every **arithmetic operator** in depth, including the two that confuse beginners most, **\`//\` (floor division)** and **\`%\` (remainder, called modulo)**, plus **\`**\` (power)**, the order in which Python applies operators (**precedence**), using brackets, the shortcut operators like \`+=\`, and the most common real-world patterns: even/odd checks, extracting digits, converting seconds into minutes, and splitting things into groups.`,
      hi: `**Operators** wo nishaan hain jo values par kaam karte hain: \`+\` jodta hai, \`*\` guna karta hai, \`>\` compare karta hai. Kuch se aap mil chuke ho. Ye lesson har **arithmetic operator** ko gehraai se sikhata hai, un do ke saath jo beginners ko sabse zyada uljhaate hain, **\`//\` (floor division)** aur **\`%\` (remainder, jise modulo kehte hain)**, saath mein **\`**\` (power)**, Python operators kis order mein lagata hai (**precedence**), brackets ka use, \`+=\` jaise shortcut operators, aur sabse aam asli patterns: even/odd check, digits nikalna, seconds ko minutes mein badalna, aur cheezon ko groups mein baantna.` },

    { h: { en: 'All arithmetic operators', hi: 'Saare arithmetic operators' } },
    { en: `| Operator | Name | Example | Result |
|---|---|---|---|
| \`+\` | addition | \`7 + 3\` | \`10\` |
| \`-\` | subtraction | \`7 - 3\` | \`4\` |
| \`*\` | multiplication | \`7 * 3\` | \`21\` |
| \`/\` | division | \`7 / 2\` | \`3.5\` (always a float) |
| \`//\` | floor division | \`7 // 2\` | \`3\` (whole part, rounded **down**) |
| \`%\` | modulo (remainder) | \`7 % 2\` | \`1\` |
| \`**\` | power (exponent) | \`7 ** 2\` | \`49\` |
| \`-x\` | negation | \`-(3 + 4)\` | \`-7\` |

With two ints, \`+ - * // % **\` give an int. With at least one float, the result is a float. \`/\` always gives a float, even \`10 / 2\` → \`5.0\`.`,
      hi: `| Operator | Naam | Example | Result |
|---|---|---|---|
| \`+\` | jodna | \`7 + 3\` | \`10\` |
| \`-\` | ghatana | \`7 - 3\` | \`4\` |
| \`*\` | guna | \`7 * 3\` | \`21\` |
| \`/\` | bhaag | \`7 / 2\` | \`3.5\` (hamesha float) |
| \`//\` | floor division | \`7 // 2\` | \`3\` (poora hissa, **neeche** ki taraf round) |
| \`%\` | modulo (remainder) | \`7 % 2\` | \`1\` |
| \`**\` | power (exponent) | \`7 ** 2\` | \`49\` |
| \`-x\` | negation | \`-(3 + 4)\` | \`-7\` |

Do ints ke saath \`+ - * // % **\` int dete hain. Kam se kam ek float ho to result float. \`/\` hamesha float deta hai, \`10 / 2\` bhi → \`5.0\`.` },
    { title: { en: 'Every operator on the same two numbers', hi: 'Same do numbers par har operator' },
      code: c`a = 17
b = 5

print("a + b  =", a + b)
print("a - b  =", a - b)
print("a * b  =", a * b)
print("a / b  =", a / b)
print("a // b =", a // b)
print("a % b  =", a % b)
print("a ** b =", a ** b)` },
    { how: { en: `- \`17 + 5\` = 22, \`17 - 5\` = 12, \`17 * 5\` = 85.
- \`17 / 5\` = 3.4 (exact division, a float).
- \`17 // 5\` = 3: 5 goes into 17 **three whole times**.
- \`17 % 5\` = 2: after taking out three 5s (15), **2 is left over**.
- \`17 ** 5\` = 17 × 17 × 17 × 17 × 17 = 1419857.
- Notice \`a // b\` and \`a % b\` together describe the division completely: 17 = 5 × **3** + **2**.`,
      hi: `- \`17 + 5\` = 22, \`17 - 5\` = 12, \`17 * 5\` = 85.
- \`17 / 5\` = 3.4 (exact bhaag, float).
- \`17 // 5\` = 3: 17 mein 5 **teen poori baar** jaata hai.
- \`17 % 5\` = 2: teen 5 (15) nikaalne ke baad **2 bachta hai**.
- \`17 ** 5\` = 17 × 17 × 17 × 17 × 17 = 1419857.
- Dhyaan do \`a // b\` aur \`a % b\` milkar bhaag ko poori tarah batate hain: 17 = 5 × **3** + **2**.` } },

    { h: { en: 'Floor division // and modulo %', hi: 'Floor division // aur modulo %' } },
    { en: `Think of sharing **sweets** among children:

- \`//\` answers "**how many does each child get?**" (whole sweets only).
- \`%\` answers "**how many are left over?**"

\`23 // 4\` → 5 each, \`23 % 4\` → 3 left. The rule that always holds: **\`a == (a // b) * b + a % b\`**.

Very common uses of \`%\`:

- \`n % 2 == 0\` → n is **even**; \`n % 2 == 1\` → odd.
- \`n % 10\` → the **last digit** of n; \`n // 10\` → n **without** its last digit.
- \`n % k == 0\` → n is a **multiple** of k.
- Wrapping around: \`(hour + 5) % 24\` gives the hour 5 hours later on a 24-hour clock; \`(day + 3) % 7\` for days of the week.

**Negative numbers** (rare, but asked in exams): \`//\` rounds **down** towards minus infinity, so \`-7 // 2\` is **-4** (not -3), and \`%\` takes the sign of the divisor, so \`-7 % 2\` is **1**. The rule above still holds: -4 × 2 + 1 = -7.`,
      hi: `Bachchon mein **mithai** baantne ki socho:

- \`//\` jawab deta hai "**har bachche ko kitni milti hai?**" (sirf poori mithai).
- \`%\` jawab deta hai "**kitni bachi?**"

\`23 // 4\` → har ek ko 5, \`23 % 4\` → 3 bachi. Hamesha sach rehne wala niyam: **\`a == (a // b) * b + a % b\`**.

\`%\` ke bahut aam use:

- \`n % 2 == 0\` → n **even** hai; \`n % 2 == 1\` → odd.
- \`n % 10\` → n ka **aakhri digit**; \`n // 10\` → aakhri digit **ke bina** n.
- \`n % k == 0\` → n, k ka **multiple** hai.
- Ghoom kar wapas aana: \`(hour + 5) % 24\` 24-ghante wali ghadi par 5 ghante baad ka samay deta hai; hafte ke din ke liye \`(day + 3) % 7\`.

**Negative numbers** (kam aate hain, par exams mein poochhe jaate hain): \`//\` minus infinity ki taraf **neeche** round karta hai, isliye \`-7 // 2\` **-4** hai (-3 nahi), aur \`%\` divisor ka sign leta hai, isliye \`-7 % 2\` **1** hai. Upar wala niyam phir bhi sach hai: -4 × 2 + 1 = -7.` },
    { title: { en: 'Sharing sweets', hi: 'Mithai baantna' },
      code: c`sweets = 23
children = 4

each = sweets // children
left = sweets % children

print("Each child gets", each)
print("Left over:", left)
print("Check:", each * children + left)` },
    { how: { en: `- **Line 4** \`23 // 4\` → 5 (4 × 5 = 20 fits; 4 × 6 = 24 doesn't).
- **Line 5** \`23 % 4\` → 3 (23 − 20).
- **Line 9** rebuilds the original: 5 × 4 + 3 = **23**. This check is a great way to test your understanding.`,
      hi: `- **Line 4** \`23 // 4\` → 5 (4 × 5 = 20 fit hota hai; 4 × 6 = 24 nahi).
- **Line 5** \`23 % 4\` → 3 (23 − 20).
- **Line 9** asli number wapas banati hai: 5 × 4 + 3 = **23**. Apni samajh test karne ka badhiya tareeka.` } },
    { title: { en: 'Digits of a number with % and //', hi: '% aur // se number ke digits' },
      code: c`n = 4729

last = n % 10
rest = n // 10
print("Last digit:", last, "Rest:", rest)

tens = (n // 10) % 10
hundreds = (n // 100) % 10
thousands = n // 1000
print("Thousands, hundreds, tens, ones:", thousands, hundreds, tens, last)
print("Digit sum:", thousands + hundreds + tens + last)` },
    { how: { en: `- **Line 3** \`4729 % 10\` → **9**: dividing by 10 leaves the last digit as the remainder.
- **Line 4** \`4729 // 10\` → **472**: the last digit is chopped off.
- **Line 7** chop one digit (472), then take its last digit → **2** (the tens digit).
- **Line 8** chop two digits (47), last digit → **7**.
- **Line 9** chop three digits → **4**.
- **Line 11** 4 + 7 + 2 + 9 = **22**. With loops you'll do this for numbers of any length.`,
      hi: `- **Line 3** \`4729 % 10\` → **9**: 10 se bhaag dene par aakhri digit remainder bachta hai.
- **Line 4** \`4729 // 10\` → **472**: aakhri digit kat jaata hai.
- **Line 7** ek digit kaato (472), phir uska aakhri digit → **2** (tens digit).
- **Line 8** do digits kaato (47), aakhri digit → **7**.
- **Line 9** teen digits kaato → **4**.
- **Line 11** 4 + 7 + 2 + 9 = **22**. Loops ke saath ye kisi bhi lambai ke number ke liye karoge.` } },
    { title: { en: 'Seconds to hours, minutes and seconds', hi: 'Seconds se ghante, minute aur seconds' },
      code: c`total = 7385

hours = total // 3600
remaining = total % 3600
minutes = remaining // 60
seconds = remaining % 60

print(total, "seconds =", hours, "h", minutes, "min", seconds, "s")` },
    { how: { en: `- One hour is 3600 seconds. **Line 3** \`7385 // 3600\` → **2** whole hours.
- **Line 4** \`7385 % 3600\` → **185** seconds that don't make a full hour.
- **Lines 5–6** 185 // 60 → **3** minutes, 185 % 60 → **5** seconds.
- Output: \`7385 seconds = 2 h 3 min 5 s\`. The same pattern converts paise to rupees, days to weeks, cm to metres.`,
      hi: `- Ek ghanta 3600 seconds ka. **Line 3** \`7385 // 3600\` → **2** poore ghante.
- **Line 4** \`7385 % 3600\` → **185** seconds jo poora ghanta nahi banate.
- **Line 5–6** 185 // 60 → **3** minute, 185 % 60 → **5** seconds.
- Output: \`7385 seconds = 2 h 3 min 5 s\`. Yahi pattern paise se rupaye, din se hafte, cm se metre badalta hai.` } },
    { title: { en: 'Wrapping around a clock', hi: 'Ghadi par ghoom kar wapas aana' },
      code: c`hour = 22
later = (hour + 5) % 24
print("5 hours after", hour, "is", later)

day = 5   # 0 = Monday ... 6 = Sunday
print("10 days later the day number is", (day + 10) % 7)

print(-7 // 2, -7 % 2)` },
    { how: { en: `- **Line 2** 22 + 5 = 27; 27 % 24 = **3** → 3 o'clock at night. \`% 24\` keeps the answer between 0 and 23.
- **Line 6** 5 + 10 = 15; 15 % 7 = **1** → Tuesday.
- **Line 8** negatives: \`-7 // 2\` → **-4** (rounded down), \`-7 % 2\` → **1**.`,
      hi: `- **Line 2** 22 + 5 = 27; 27 % 24 = **3** → raat ke 3 baje. \`% 24\` jawab ko 0 se 23 ke beech rakhta hai.
- **Line 6** 5 + 10 = 15; 15 % 7 = **1** → Tuesday.
- **Line 8** negatives: \`-7 // 2\` → **-4** (neeche round), \`-7 % 2\` → **1**.` } },

    { h: { en: 'Power ** and roots', hi: 'Power ** aur roots' } },
    { en: `\`a ** b\` means a multiplied by itself b times. With a fraction as the power you get **roots**: \`x ** 0.5\` is the square root, \`x ** (1/3)\` the cube root. A negative power gives a reciprocal: \`2 ** -1\` is 0.5. The built-in \`pow(a, b)\` does the same as \`a ** b\`, and \`pow(a, b, m)\` computes \`(a ** b) % m\` efficiently, which is used in cryptography and competitive programming.`,
      hi: `\`a ** b\` matlab a ko khud se b baar guna. Power mein fraction ho to **roots** milte hain: \`x ** 0.5\` square root hai, \`x ** (1/3)\` cube root. Negative power reciprocal deti hai: \`2 ** -1\` 0.5 hai. Built-in \`pow(a, b)\` \`a ** b\` jaisa hi hai, aur \`pow(a, b, m)\` \`(a ** b) % m\` ko tezi se nikalta hai, jo cryptography aur competitive programming mein use hota hai.` },
    { title: { en: 'Squares, cubes and roots', hi: 'Square, cube aur roots' },
      code: c`print(5 ** 2, 2 ** 3, 10 ** 6)
print(81 ** 0.5, 27 ** (1/3))
print(2 ** -1, 10 ** -2)
print(pow(3, 4), pow(3, 4, 5))` },
    { how: { en: `- **Line 1** 25, 8, 1000000.
- **Line 2** √81 = 9.0; ∛27 ≈ 3.0 (may print 3.0000000000000004 because of float precision).
- **Line 3** 2⁻¹ = 0.5, 10⁻² = 0.01.
- **Line 4** \`pow(3, 4)\` = 81; \`pow(3, 4, 5)\` = 81 % 5 = **1**.`,
      hi: `- **Line 1** 25, 8, 1000000.
- **Line 2** √81 = 9.0; ∛27 ≈ 3.0 (float precision ki wajah se 3.0000000000000004 bhi aa sakta hai).
- **Line 3** 2⁻¹ = 0.5, 10⁻² = 0.01.
- **Line 4** \`pow(3, 4)\` = 81; \`pow(3, 4, 5)\` = 81 % 5 = **1**.` } },

    { h: { en: 'Precedence: which operator goes first?', hi: 'Precedence: kaunsa operator pehle?' } },
    { en: `When an expression has several operators, Python follows a fixed order, from **first** to **last**:

1. \`( )\` brackets
2. \`**\` power (**right to left**: \`2 ** 3 ** 2\` = \`2 ** 9\` = 512)
3. unary \`-x\` (so \`-2 ** 2\` = \`-(2 ** 2)\` = **-4**!)
4. \`*\`, \`/\`, \`//\`, \`%\` (left to right)
5. \`+\`, \`-\` (left to right)
6. comparisons \`< <= > >= == !=\`
7. \`not\`, then \`and\`, then \`or\`

It's the maths rule you know (BODMAS/PEMDAS) plus a few extras. When in doubt, **add brackets**: they cost nothing and make code clearer.`,
      hi: `Jab expression mein kai operators hon, Python ek fixed order follow karta hai, **pehle** se **aakhir** tak:

1. \`( )\` brackets
2. \`**\` power (**right se left**: \`2 ** 3 ** 2\` = \`2 ** 9\` = 512)
3. unary \`-x\` (isliye \`-2 ** 2\` = \`-(2 ** 2)\` = **-4**!)
4. \`*\`, \`/\`, \`//\`, \`%\` (left se right)
5. \`+\`, \`-\` (left se right)
6. comparisons \`< <= > >= == !=\`
7. \`not\`, phir \`and\`, phir \`or\`

Ye wahi maths ka niyam (BODMAS/PEMDAS) hai, kuch extra baaton ke saath. Shak ho to **brackets lagao**: inka koi kharcha nahi aur code saaf hota hai.` },
    { title: { en: 'Precedence surprises', hi: 'Precedence ke surprises' },
      code: c`print(2 + 3 * 4)
print((2 + 3) * 4)
print(10 - 4 - 3)
print(100 / 10 / 2)
print(2 ** 3 ** 2)
print(-2 ** 2, (-2) ** 2)
print(7 + 8 % 3 * 2)` },
    { how: { en: `- **Line 1** \`*\` first: 3 × 4 = 12, then + 2 → **14**.
- **Line 2** brackets first: 5 × 4 → **20**.
- **Line 3** left to right: (10 − 4) − 3 → **3** (not 10 − 1 = 9).
- **Line 4** left to right: (100 / 10) / 2 → **5.0**.
- **Line 5** \`**\` goes right to left: 3² = 9, then 2⁹ → **512**.
- **Line 6** \`-2 ** 2\` is −(2²) = **-4**; with brackets (−2)² = **4**.
- **Line 7** \`%\` and \`*\` left to right: 8 % 3 = 2, × 2 = 4, then 7 + 4 → **11**.`,
      hi: `- **Line 1** pehle \`*\`: 3 × 4 = 12, phir + 2 → **14**.
- **Line 2** pehle brackets: 5 × 4 → **20**.
- **Line 3** left se right: (10 − 4) − 3 → **3** (10 − 1 = 9 nahi).
- **Line 4** left se right: (100 / 10) / 2 → **5.0**.
- **Line 5** \`**\` right se left: 3² = 9, phir 2⁹ → **512**.
- **Line 6** \`-2 ** 2\` matlab −(2²) = **-4**; brackets ke saath (−2)² = **4**.
- **Line 7** \`%\` aur \`*\` left se right: 8 % 3 = 2, × 2 = 4, phir 7 + 4 → **11**.` } },
    { title: { en: 'Formulas from maths and life', hi: 'Maths aur zindagi ke formulas' },
      code: c`principal = 50000
rate = 8        # percent per year
years = 3

simple_interest = principal * rate * years / 100
compound_amount = principal * (1 + rate / 100) ** years
print("Simple interest:", simple_interest)
print("Compound amount:", round(compound_amount, 2))

a, b, c = 1, -5, 6
root1 = (-b + (b ** 2 - 4 * a * c) ** 0.5) / (2 * a)
root2 = (-b - (b ** 2 - 4 * a * c) ** 0.5) / (2 * a)
print("Roots of x² - 5x + 6:", root1, root2)` },
    { how: { en: `- **Line 5** SI = P × R × T / 100 → 50000 × 8 × 3 / 100 = **12000.0**.
- **Line 6** A = P × (1 + R/100)ᵀ: brackets first, then \`**\`, then \`*\` → about **62985.6**.
- **Lines 11–12** the quadratic formula. Brackets are essential: \`(-b + √(b² − 4ac)) / (2a)\`. Without brackets around \`2 * a\`, Python would divide by 2 and then multiply by a. Roots: **3.0** and **2.0**.`,
      hi: `- **Line 5** SI = P × R × T / 100 → 50000 × 8 × 3 / 100 = **12000.0**.
- **Line 6** A = P × (1 + R/100)ᵀ: pehle brackets, phir \`**\`, phir \`*\` → lagbhag **62985.6**.
- **Line 11–12** quadratic formula. Brackets zaroori hain: \`(-b + √(b² − 4ac)) / (2a)\`. \`2 * a\` ke brackets ke bina Python 2 se bhaag deta aur phir a se guna karta. Roots: **3.0** aur **2.0**.` } },

    { h: { en: 'Shortcut assignment operators', hi: 'Shortcut assignment operators' } },
    { en: `Every arithmetic operator has a shortcut form that updates a variable: \`x += 5\` (x = x + 5), \`x -= 5\`, \`x *= 5\`, \`x /= 5\`, \`x //= 5\`, \`x %= 5\`, \`x **= 2\`. They also work on strings: \`text += "!"\` adds to the end, \`line *= 3\` repeats. Python has **no** \`x++\` or \`x--\` like C or Java; write \`x += 1\`.`,
      hi: `Har arithmetic operator ka ek shortcut roop hai jo variable update karta hai: \`x += 5\` (x = x + 5), \`x -= 5\`, \`x *= 5\`, \`x /= 5\`, \`x //= 5\`, \`x %= 5\`, \`x **= 2\`. Ye strings par bhi chalte hain: \`text += "!"\` end mein jodta hai, \`line *= 3\` dohrata hai. Python mein C ya Java jaisa \`x++\` ya \`x--\` **nahi** hai; \`x += 1\` likho.` },
    { title: { en: 'Every shortcut, step by step', hi: 'Har shortcut, kadam-ba-kadam' },
      code: c`x = 10
x += 5;  print("after += 5 :", x)
x -= 3;  print("after -= 3 :", x)
x *= 2;  print("after *= 2 :", x)
x //= 5; print("after //= 5:", x)
x **= 3; print("after **= 3:", x)
x %= 5;  print("after %= 5 :", x)
x /= 2;  print("after /= 2 :", x)

word = "Hi"
word += "!"
word *= 2
print(word)` },
    { how: { en: `- A semicolon \`;\` lets you put two short statements on one line (used here only to keep the trace compact).
- 10 → 15 → 12 → 24 → 4 (24 // 5) → 64 (4³) → 4 (64 % 5) → 2.0 (division makes a float).
- **Lines 10–12** "Hi" → "Hi!" → "Hi!Hi!".`,
      hi: `- Semicolon \`;\` do chhote statements ek line mein rakhne deta hai (yahan sirf trace chhota rakhne ke liye).
- 10 → 15 → 12 → 24 → 4 (24 // 5) → 64 (4³) → 4 (64 % 5) → 2.0 (bhaag float banata hai).
- **Line 10–12** "Hi" → "Hi!" → "Hi!Hi!".` } },
    { run: false, code: c`count = 0
count++          # SyntaxError: Python has no ++ operator; write count += 1
print(10 / 0)    # ZeroDivisionError: division by zero (also for // and %)` },

    { h: { en: 'Practice: quick check', hi: 'Practice: jaldi check' } },
    { quiz: [
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print(20 // 6)', answer: '3', out: true, why: { en: '6 fits into 20 three whole times.', hi: '20 mein 6 teen poori baar.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print(20 % 6)', answer: '2', out: true, why: { en: '20 − 18 = 2 is left over.', hi: '20 − 18 = 2 bachta hai.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print(20 / 5)', options: ['4', '4.0', '4.00'], answer: 1, out: true, why: { en: '/ always gives a float.', hi: '/ hamesha float deta hai.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print(3 + 2 * 5)', answer: '13', out: true, why: { en: 'Multiplication before addition.', hi: 'Jodne se pehle guna.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print(-3 ** 2)', answer: '-9', out: true, why: { en: '** binds tighter than unary minus: -(3²).', hi: '** unary minus se pehle lagta hai: -(3²).' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print(2 ** 2 ** 3)', answer: '256', out: true, why: { en: 'Right to left: 2³ = 8, then 2⁸ = 256.', hi: 'Right se left: 2³ = 8, phir 2⁸ = 256.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print(5678 % 10, 5678 // 10)', options: ['8 567', '567 8', '8 568', '0.8 567.8'], answer: 0, out: true, why: { en: '% 10 gives the last digit, // 10 removes it.', hi: '% 10 aakhri digit deta hai, // 10 use hata deta hai.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print(-9 // 4)', answer: '-3', out: true, why: { en: '-2.25 rounded down is -3.', hi: '-2.25 neeche round hokar -3.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print((22 + 9) % 24)', answer: '7', out: true, why: { en: '31 % 24 = 7: wrapping around the clock.', hi: '31 % 24 = 7: ghadi par ghoom kar.' } },
      { q: { en: 'Which expression is True exactly when `n` is odd?', hi: 'Kaunsa expression tabhi True hai jab `n` odd ho?' }, options: ['n / 2 == 1', 'n % 2 == 1', 'n // 2 == 1', 'n % 1 == 2'], answer: 1, why: { en: 'Odd numbers leave remainder 1 when divided by 2 (also for negatives in Python).', hi: 'Odd numbers 2 se bhaag par remainder 1 chhodte hain (Python mein negatives ke liye bhi).' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'x = 7\nx *= 3\nx -= 1\nx //= 4\nprint(x)', answer: '5', out: true, why: { en: '7 → 21 → 20 → 5.', hi: '7 → 21 → 20 → 5.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print(10 - 2 - 3)', answer: '5', out: true, why: { en: 'Left to right: (10 − 2) − 3.', hi: 'Left se right: (10 − 2) − 3.' } },
      { q: { en: 'Select all expressions equal to 4.', hi: '4 ke barabar saare expressions chuno.' }, options: ['16 ** 0.5', '2 * 2', '17 // 4', '9 % 5', '8 / 2'], answer: [1, 2, 3],
        why: { en: '16 ** 0.5 and 8 / 2 are 4.0 (floats); == would still say equal, but they are not the int 4.', hi: '16 ** 0.5 aur 8 / 2, 4.0 (float) hain; == unhe barabar kahega, lekin ye int 4 nahi hain.' } },
    ] },

    { h: { en: 'Practice: write the code', hi: 'Practice: code likho' } },
    { exercise: { task: { en: 'Print the remainder when `a` is divided by `b`.', hi: '`a` ko `b` se bhaag dene par remainder print karo.' }, starter: 'a = 29\nb = 6\n',
      test: c`for a, b in [(29, 6), (30, 6), (5, 9), (100, 7)]:
    assert rerun(a=a, b=b) == str(a % b)`, solution: 'a = 29\nb = 6\nprint(a % b)' } },
    { exercise: { task: { en: 'Print the **last digit** of the positive number `n`.', hi: 'Positive number `n` ka **aakhri digit** print karo.' }, starter: 'n = 98765\n',
      test: c`for v in [98765, 7, 120, 1001]:
    assert rerun(n=v) == str(v % 10)`, solution: 'n = 98765\nprint(n % 10)' } },
    { exercise: { task: { en: 'Print `n` without its last digit (as a number).', hi: '`n` ko uske aakhri digit ke bina print karo (number ki tarah).' }, starter: 'n = 98765\n',
      test: c`for v in [98765, 7, 120, 1001]:
    assert rerun(n=v) == str(v // 10)`, solution: 'n = 98765\nprint(n // 10)' } },
    { exercise: { task: { en: 'Print the **tens digit** of `n` (for 4729 it is 2).', hi: '`n` ka **tens digit** print karo (4729 ke liye 2).' }, starter: 'n = 4729\n',
      test: c`for v in [4729, 5, 90, 1234567]:
    assert rerun(n=v) == str(v // 10 % 10), f"For n = {v}"`, solution: 'n = 4729\nprint(n // 10 % 10)' } },
    { exercise: { task: { en: 'Sweets: print how many each of `children` gets from `sweets`, and how many are left, as `Each: X Left: Y`.', hi: 'Mithai: `sweets` mein se `children` mein se har ek ko kitni milegi aur kitni bachegi, `Each: X Left: Y` ki tarah print karo.' }, starter: 'sweets = 50\nchildren = 7\n',
      test: c`for s, k in [(50, 7), (21, 7), (3, 5)]:
    assert rerun(sweets=s, children=k) == f"Each: {s // k} Left: {s % k}"`, solution: 'sweets = 50\nchildren = 7\nprint("Each:", sweets // children, "Left:", sweets % children)' } },
    { exercise: { task: { en: 'Convert `total` seconds into `H:M:S` with numbers separated by `:` (no leading zeros needed), e.g. 3725 → `1:2:5`.', hi: '`total` seconds ko `H:M:S` mein badlo, numbers `:` se alag (aage zero ki zaroorat nahi), jaise 3725 → `1:2:5`.' }, starter: 'total = 3725\n',
      test: c`for t in [3725, 59, 3600, 86399, 0]:
    want = f"{t // 3600}:{t % 3600 // 60}:{t % 60}"
    assert rerun(total=t) == want, f"For {t} seconds print {want}"`, solution: 'total = 3725\nh = total // 3600\nm = total % 3600 // 60\ns = total % 60\nprint(h, m, s, sep=":")' } },
    { exercise: { task: { en: 'Print the hour on a 24-hour clock that comes `add` hours after `hour`.', hi: '24-ghante wali ghadi par `hour` ke `add` ghante baad ka samay print karo.' }, starter: 'hour = 22\nadd = 5\n',
      test: c`for h, a in [(22, 5), (0, 24), (10, 3), (23, 49)]:
    assert rerun(hour=h, add=a) == str((h + a) % 24)`, solution: 'hour = 22\nadd = 5\nprint((hour + add) % 24)' } },
    { exercise: { task: { en: 'Print the square, the cube and the square root of `n` on separate lines (square root with `** 0.5`).', hi: '`n` ka square, cube aur square root alag lines mein print karo (square root `** 0.5` se).' }, starter: 'n = 16\n',
      test: c`assert rerun(n=16) == "256\n4096\n4.0"
assert rerun(n=9) == "81\n729\n3.0"`, solution: 'n = 16\nprint(n ** 2)\nprint(n ** 3)\nprint(n ** 0.5)' } },
    { exercise: { task: { en: 'Simple interest: print `principal * rate * years / 100`.', hi: 'Simple interest: `principal * rate * years / 100` print karo.' }, starter: 'principal = 50000\nrate = 8\nyears = 3\n',
      test: c`assert rerun(principal=50000, rate=8, years=3) == "12000.0"
assert rerun(principal=1000, rate=5, years=2) == "100.0"`, solution: 'principal = 50000\nrate = 8\nyears = 3\nprint(principal * rate * years / 100)' } },
    { exercise: { task: { en: 'Compound interest: print the final amount `principal * (1 + rate / 100) ** years` rounded to 2 decimals.', hi: 'Compound interest: final amount `principal * (1 + rate / 100) ** years` 2 decimal tak round karke print karo.' }, starter: 'principal = 50000\nrate = 8\nyears = 3\n',
      test: c`assert rerun(principal=50000, rate=8, years=3) == str(round(50000 * 1.08 ** 3, 2))
assert rerun(principal=1000, rate=10, years=2) == "1210.0"`, solution: 'principal = 50000\nrate = 8\nyears = 3\nprint(round(principal * (1 + rate / 100) ** years, 2))' } },
    { exercise: { task: { en: 'Right now `print(2 + 4 * 6 - 3)` prints 23. Add brackets (and change nothing else) so it prints **18**.', hi: 'Abhi `print(2 + 4 * 6 - 3)` 23 print karta hai. Brackets lagao (aur kuch mat badlo) taaki **18** print ho.' }, starter: 'print(2 + 4 * 6 - 3)\n',
      test: c`import linecache
src = "".join(linecache.getlines("main.py")).replace(" ", "")
assert "2+4" in src and "6-3" in src and "18" not in src, "Only add brackets to 2 + 4 * 6 - 3"
assert rerun() == "18"`, solution: 'print((2 + 4) * (6 - 3))' } },
    { exercise: { task: { en: 'Print the **sum of the digits** of the 4-digit number `n` using only `%` and `//`.', hi: 'Sirf `%` aur `//` se 4-digit number `n` ke **digits ka jod** print karo.' }, starter: 'n = 4729\n',
      test: c`import linecache
assert "str(" not in "".join(linecache.getlines("main.py")), "Use % and // instead of str()"
for v in [4729, 1000, 9999, 1234]:
    assert rerun(n=v) == str(sum(int(d) for d in str(v))), f"For n = {v}"`, solution: 'n = 4729\nprint(n % 10 + n // 10 % 10 + n // 100 % 10 + n // 1000)' } },
    { exercise: { task: { en: 'Print the **reverse** of the 3-digit number `n` as a number (for 472 print 274) using arithmetic.', hi: 'Arithmetic se 3-digit number `n` ka **ulta** number ki tarah print karo (472 ke liye 274).' }, starter: 'n = 472\n',
      test: c`for v, want in [(472, 274), (100, 1), (909, 909), (123, 321)]:
    assert rerun(n=v) == str(want), f"For n = {v} print {want}"`, solution: 'n = 472\nones = n % 10\ntens = n // 10 % 10\nhundreds = n // 100\nprint(ones * 100 + tens * 10 + hundreds)' } },
    { exercise: { task: { en: 'A bus has `seats` seats. Print how many buses are needed for `people` people (round **up**). Hint: `(people + seats - 1) // seats`, or use `//` and `%`.', hi: 'Bus mein `seats` seats hain. `people` logon ke liye kitni buses chahiye print karo (**upar** round). Hint: `(people + seats - 1) // seats`, ya `//` aur `%` use karo.' }, starter: 'people = 130\nseats = 40\n',
      test: c`for p, s in [(130, 40), (120, 40), (1, 40), (0, 40), (41, 40)]:
    want = -(-p // s)
    assert rerun(people=p, seats=s) == str(want), f"For {p} people and {s} seats print {want}"`, solution: 'people = 130\nseats = 40\nprint((people + seats - 1) // seats)' } },
    { exercise: { task: { en: 'Using shortcuts only (`+=`, `*=`, `-=`, `//=`), start from `x = 3`, then add 7, multiply by 4, subtract 4 and floor-divide by 6. Print `x` (should be 6).', hi: 'Sirf shortcuts (`+=`, `*=`, `-=`, `//=`) se `x = 3` se shuru karo, phir 7 jodo, 4 se guna, 4 ghatao aur 6 se floor-divide karo. `x` print karo (6 aana chahiye).' }, starter: 'x = 3\n',
      test: c`import linecache
src = "".join(linecache.getlines("main.py"))
for op in ("+=", "*=", "-=", "//="):
    assert op in src, f"Use {op}"
assert rerun() == "6"`, solution: 'x = 3\nx += 7\nx *= 4\nx -= 4\nx //= 6\nprint(x)' } },
    { exercise: { task: { en: 'Roots of `a·x² + b·x + c = 0` (real roots guaranteed): print the two roots on separate lines, bigger first, using the quadratic formula.', hi: '`a·x² + b·x + c = 0` ke roots (real roots pakke): quadratic formula se dono roots alag lines mein print karo, bada pehle.' }, starter: 'a = 1\nb = -5\nc = 6\n',
      test: c`import math
for a, b, c in [(1, -5, 6), (1, 2, 1), (2, -4, -6), (1, 0, -9)]:
    d = (b * b - 4 * a * c) ** 0.5
    r1, r2 = (-b + d) / (2 * a), (-b - d) / (2 * a)
    hi, lo = max(r1, r2), min(r1, r2)
    out = rerun(a=a, b=b, c=c).split()
    assert len(out) == 2 and math.isclose(float(out[0]), hi) and math.isclose(float(out[1]), lo), f"For a={a}, b={b}, c={c} print {hi} then {lo}"`, solution: 'a = 1\nb = -5\nc = 6\nd = (b ** 2 - 4 * a * c) ** 0.5\nr1 = (-b + d) / (2 * a)\nr2 = (-b - d) / (2 * a)\nprint(max(r1, r2))\nprint(min(r1, r2))' } },
  ],
};
