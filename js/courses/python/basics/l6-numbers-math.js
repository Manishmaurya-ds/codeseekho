// Python › Getting started › 6. Number functions and the math module. Original lesson written for CodeSeekho.
const c = String.raw;

export default {
  id: 'numbers-math',
  title: { en: 'Number functions and the math module', hi: 'Number functions aur math module' },
  blocks: [
    { en: `Python comes with ready-made **functions** for common number jobs, so you don't have to write them yourself. Some are **built in** (always available): \`abs\`, \`round\`, \`min\`, \`max\`, \`sum\`, \`pow\`, \`divmod\`, \`bin\`, \`hex\`. Many more live in the **\`math\` module**, which you load with \`import math\`: square roots, rounding up and down, factorials, GCD, logarithms, trigonometry, π and more.

These are used everywhere: billing and finance (rounding), games and graphics (trigonometry, distance), data science and machine learning (square roots in error measures like RMSE, logarithms to scale data, factorials and combinations in probability), and number puzzles in coding interviews (GCD, LCM, number systems). Each function below comes with an example and where it's used.`,
      hi: `Python mein aam number kaamon ke liye bane-banaye **functions** aate hain, taaki unhe khud na likhna pade. Kuch **built-in** hain (hamesha maujood): \`abs\`, \`round\`, \`min\`, \`max\`, \`sum\`, \`pow\`, \`divmod\`, \`bin\`, \`hex\`. Bahut saare **\`math\` module** mein hain, jise \`import math\` se laate ho: square root, upar-neeche round karna, factorial, GCD, logarithm, trigonometry, π aur bahut kuch.

Ye har jagah use hote hain: billing aur finance (rounding), games aur graphics (trigonometry, doori), data science aur machine learning (RMSE jaise error maap mein square root, data scale karne ke liye logarithm, probability mein factorial aur combinations), aur coding interviews ke number puzzles (GCD, LCM, number systems). Neeche har function ke saath example aur uska use diya hai.` },

    { h: { en: 'abs, min, max and sum', hi: 'abs, min, max aur sum' } },
    { en: `- **\`abs(x)\`**: the distance from zero, always non-negative. \`abs(-7)\` → 7. Used for differences ("how far apart?"), errors in predictions, and tolerances.
- **\`min(a, b, ...)\` / \`max(a, b, ...)\`**: the smallest / largest of several values, or of a list: \`max([4, 9, 2])\` → 9. They also work on strings (dictionary order).
- **\`sum(list)\`**: adds all numbers in a list (or other collection). \`sum([1, 2, 3])\` → 6. You can give a start value: \`sum([1, 2], 10)\` → 13.`,
      hi: `- **\`abs(x)\`**: zero se doori, hamesha non-negative. \`abs(-7)\` → 7. Farak ("kitni doori par?"), predictions ki galti aur tolerance ke liye.
- **\`min(a, b, ...)\` / \`max(a, b, ...)\`**: kai values ya list mein sabse chhota / sabse bada: \`max([4, 9, 2])\` → 9. Strings par bhi chalte hain (dictionary order).
- **\`sum(list)\`**: list (ya kisi aur collection) ke saare numbers jodta hai. \`sum([1, 2, 3])\` → 6. Shuruaati value de sakte ho: \`sum([1, 2], 10)\` → 13.` },
    { title: { en: 'Differences, extremes and totals', hi: 'Farak, extremes aur totals' },
      code: c`print(abs(-7), abs(3.5), abs(0))

predicted = 72
actual = 80
print("Error:", abs(predicted - actual))

print(min(4, 9, 2), max(4, 9, 2))
marks = [72, 88, 95, 64]
print(min(marks), max(marks), sum(marks))
print("Average:", sum(marks) / len(marks))
print(max("apple", "mango", "banana"))` },
    { how: { en: `- **Line 1** 7, 3.5, 0: abs removes the minus sign.
- **Lines 3–5** the size of a prediction error, whichever direction it is: |72 − 80| = **8**. This is the idea behind MAE (mean absolute error) in machine learning.
- **Line 7** min and max of separate values: 2 and 9.
- **Line 9** on a list: lowest 64, highest 95, total 319.
- **Line 10** the average: 319 / 4 = 79.75.
- **Line 11** strings compare in dictionary order: "mango" is last.`,
      hi: `- **Line 1** 7, 3.5, 0: abs minus sign hata deta hai.
- **Line 3–5** prediction ki galti ka size, chahe kisi bhi taraf ho: |72 − 80| = **8**. Machine learning mein MAE (mean absolute error) ka yahi idea hai.
- **Line 7** alag values ka min aur max: 2 aur 9.
- **Line 9** list par: sabse kam 64, sabse zyada 95, total 319.
- **Line 10** average: 319 / 4 = 79.75.
- **Line 11** strings dictionary order mein compare hoti hain: "mango" aakhri.` } },

    { h: { en: 'round() and its surprises', hi: 'round() aur uske surprises' } },
    { en: `- \`round(x)\` → nearest whole number (an int). \`round(x, n)\` → n decimal places. A negative \`n\` rounds to tens, hundreds...: \`round(1234, -2)\` → 1200.
- **Surprise 1: "banker's rounding".** When a number is exactly halfway, Python rounds to the **nearest even** number: \`round(2.5)\` → **2**, \`round(3.5)\` → 4, \`round(0.5)\` → 0. This avoids bias when rounding many values (used in finance and statistics).
- **Surprise 2: float storage.** \`round(2.675, 2)\` gives 2.67, not 2.68, because 2.675 is stored as 2.67499999...
- \`round\` is for **display and simple use**. For exact money rules ("always round half up") professionals use the \`decimal\` module.`,
      hi: `- \`round(x)\` → sabse paas ka poora number (int). \`round(x, n)\` → n decimal tak. Negative \`n\` dahaai, saikda... tak round karta hai: \`round(1234, -2)\` → 1200.
- **Surprise 1: "banker's rounding".** Jab number bilkul beech mein ho, Python **sabse paas ke even** number par round karta hai: \`round(2.5)\` → **2**, \`round(3.5)\` → 4, \`round(0.5)\` → 0. Isse bahut saari values round karte waqt bias nahi aata (finance aur statistics mein use).
- **Surprise 2: float storage.** \`round(2.675, 2)\` 2.68 nahi, 2.67 deta hai, kyunki 2.675 andar 2.67499999... ki tarah rakha hota hai.
- \`round\` **dikhane aur saade kaam** ke liye hai. Paison ke exact niyam ("hamesha half up") ke liye professionals \`decimal\` module use karte hain.` },
    { title: { en: 'Rounding in different ways', hi: 'Alag-alag tareeke se round karna' },
      code: c`print(round(3.7), round(3.2), round(-3.7))
print(round(3.14159, 2), round(2.71828, 3))
print(round(1234, -2), round(87654, -3))
print(round(2.5), round(3.5), round(4.5), round(0.5))
print(round(2.675, 2))` },
    { how: { en: `- **Line 1** 4, 3, −4 (nearest whole number).
- **Line 2** 3.14 and 2.718.
- **Line 3** to the nearest hundred → 1200; to the nearest thousand → 88000.
- **Line 4** halfway cases go to the even neighbour: 2, 4, 4, 0.
- **Line 5** the float-storage surprise: 2.67.`,
      hi: `- **Line 1** 4, 3, −4 (sabse paas ka poora number).
- **Line 2** 3.14 aur 2.718.
- **Line 3** sabse paas ke saikde tak → 1200; hazaar tak → 88000.
- **Line 4** beech wale cases even padosi ki taraf: 2, 4, 4, 0.
- **Line 5** float storage wala surprise: 2.67.` } },

    { h: { en: 'divmod and pow', hi: 'divmod aur pow' } },
    { en: `- **\`divmod(a, b)\`** returns **both** \`a // b\` and \`a % b\` at once, as a pair you can unpack: \`q, r = divmod(23, 4)\` → 5 and 3. Perfect for unit conversions.
- **\`pow(a, b)\`** is \`a ** b\`. **\`pow(a, b, m)\`** is \`(a ** b) % m\`, computed fast even for huge numbers (used in cryptography and in problems that say "give the answer modulo 10⁹+7").`,
      hi: `- **\`divmod(a, b)\`** \`a // b\` aur \`a % b\` **dono** ek saath jodhe ki tarah lautata hai, jise unpack kar sakte ho: \`q, r = divmod(23, 4)\` → 5 aur 3. Unit conversions ke liye perfect.
- **\`pow(a, b)\`** \`a ** b\` hai. **\`pow(a, b, m)\`** \`(a ** b) % m\` hai, bahut bade numbers ke liye bhi tez (cryptography aur "jawab 10⁹+7 modulo do" wale problems mein use).` },
    { title: { en: 'Unit conversion with divmod', hi: 'divmod se unit conversion' },
      code: c`minutes, seconds = divmod(500, 60)
print(minutes, "min", seconds, "sec")

days, hours = divmod(100, 24)
print(days, "days", hours, "hours")

rupees, paise = divmod(12345, 100)
print(rupees, "rupees", paise, "paise")

print(pow(2, 10), pow(2, 10, 1000), pow(7, 222, 10 ** 9 + 7))` },
    { how: { en: `- **Line 1** \`divmod(500, 60)\` → (8, 20): 8 minutes, 20 seconds.
- **Line 4** 100 hours → 4 days and 4 hours.
- **Line 7** 12345 paise → 123 rupees and 45 paise.
- **Line 10** 1024; 1024 % 1000 = 24; and a huge power taken modulo 10⁹+7 instantly.`,
      hi: `- **Line 1** \`divmod(500, 60)\` → (8, 20): 8 minute, 20 second.
- **Line 4** 100 ghante → 4 din aur 4 ghante.
- **Line 7** 12345 paise → 123 rupaye aur 45 paise.
- **Line 10** 1024; 1024 % 1000 = 24; aur ek vishaal power ko 10⁹+7 modulo turant.` } },

    { h: { en: 'Number systems: binary, octal, hexadecimal', hi: 'Number systems: binary, octal, hexadecimal' } },
    { en: `Computers store everything in **binary** (base 2: only 0 and 1). Programmers also use **hexadecimal** (base 16: 0–9 and a–f) for colours (\`#FF8800\`), memory addresses and IDs, and **octal** (base 8) for Linux file permissions (\`chmod 755\`).

- \`bin(10)\` → \`'0b1010'\`, \`oct(10)\` → \`'0o12'\`, \`hex(255)\` → \`'0xff'\` (they return strings with a prefix).
- \`int("1010", 2)\` → 10: read text in base 2. \`int("ff", 16)\` → 255. \`int("0b1010", 0)\` → 10 (base 0 reads the prefix).
- You can also write numbers in code directly: \`0b1010\`, \`0o12\`, \`0xff\`.`,
      hi: `Computer sab kuch **binary** mein rakhta hai (base 2: sirf 0 aur 1). Programmers **hexadecimal** (base 16: 0–9 aur a–f) bhi use karte hain colours (\`#FF8800\`), memory addresses aur IDs ke liye, aur **octal** (base 8) Linux file permissions ke liye (\`chmod 755\`).

- \`bin(10)\` → \`'0b1010'\`, \`oct(10)\` → \`'0o12'\`, \`hex(255)\` → \`'0xff'\` (prefix ke saath strings lautate hain).
- \`int("1010", 2)\` → 10: text ko base 2 mein padho. \`int("ff", 16)\` → 255. \`int("0b1010", 0)\` → 10 (base 0 prefix padh leta hai).
- Code mein numbers seedhe bhi likh sakte ho: \`0b1010\`, \`0o12\`, \`0xff\`.` },
    { title: { en: 'Converting between bases', hi: 'Bases ke beech convert karna' },
      code: c`n = 202
print(bin(n), oct(n), hex(n))
print(bin(n)[2:])

print(int("11001010", 2), int("ca", 16), int("312", 8))
print(0b1010 + 0xff)

r, g, b = 255, 136, 0
print("Colour code:", hex(r)[2:], hex(g)[2:], hex(b)[2:] + "0")` },
    { how: { en: `- **Line 2** 202 in base 2, 8 and 16: \`0b11001010 0o312 0xca\`.
- **Line 3** \`[2:]\` drops the first two characters (the prefix) → \`11001010\`. (Slicing is covered in the strings lessons.)
- **Line 5** reading the same number back from each base → 202 three times.
- **Line 6** 10 + 255 = 265.
- **Line 9** colour components as hex (a real formatter would pad with zeros; you'll learn \`f"{g:02x}"\` later).`,
      hi: `- **Line 2** 202, base 2, 8 aur 16 mein: \`0b11001010 0o312 0xca\`.
- **Line 3** \`[2:]\` pehle do characters (prefix) hata deta hai → \`11001010\`. (Slicing strings wale lessons mein hai.)
- **Line 5** har base se wahi number wapas padhna → teen baar 202.
- **Line 6** 10 + 255 = 265.
- **Line 9** colour components hex mein (sahi formatter zeros se bharta; \`f"{g:02x}"\` baad mein seekhoge).` } },

    { h: { en: 'The math module', hi: 'math module' } },
    { en: `\`import math\` (once, at the top) gives you these, written as \`math.name\`:

| Function / constant | What it does | Example → result | Where it's used |
|---|---|---|---|
| \`math.sqrt(x)\` | square root (float) | \`sqrt(49)\` → 7.0 | distances, RMSE, statistics |
| \`math.isqrt(n)\` | whole-number square root | \`isqrt(50)\` → 7 | perfect-square checks, primes |
| \`math.ceil(x)\` | round **up** | \`ceil(4.1)\` → 5 | pages needed, buses needed |
| \`math.floor(x)\` | round **down** | \`floor(4.9)\` → 4 | completed units, binning |
| \`math.trunc(x)\` | cut off decimals | \`trunc(-4.9)\` → -4 | same as \`int(x)\` |
| \`math.pi\`, \`math.e\`, \`math.tau\` | constants | 3.14159…, 2.71828… | circles, growth, formulas |
| \`math.factorial(n)\` | n! = 1 × 2 × … × n | \`factorial(5)\` → 120 | permutations, probability |
| \`math.comb(n, k)\`, \`math.perm(n, k)\` | nCk and nPk | \`comb(5, 2)\` → 10 | combinatorics, probability |
| \`math.gcd(a, b)\`, \`math.lcm(a, b)\` | greatest common divisor / least common multiple | \`gcd(12, 18)\` → 6 | fractions, scheduling |
| \`math.log(x)\`, \`log(x, b)\`, \`log10\`, \`log2\` | logarithms | \`log10(1000)\` → 3.0 | data scaling, decibels, algorithms (log₂ n) |
| \`math.exp(x)\` | eˣ | \`exp(1)\` → 2.718… | growth, sigmoid in ML |
| \`math.sin\`, \`cos\`, \`tan\` | trigonometry (angles in **radians**) | \`sin(pi/2)\` → 1.0 | games, physics, graphics |
| \`math.radians(d)\`, \`math.degrees(r)\` | convert angle units | \`radians(180)\` → π | before using sin/cos |
| \`math.hypot(x, y)\` | √(x² + y²) | \`hypot(3, 4)\` → 5.0 | distance between points |
| \`math.prod(list)\` | multiply all items | \`prod([2, 3, 4])\` → 24 | totals of factors |
| \`math.fsum(list)\` | accurate float sum | \`fsum([0.1] * 10)\` → 1.0 | precise sums |
| \`math.isclose(a, b)\` | nearly equal? | \`isclose(0.1 + 0.2, 0.3)\` → True | comparing floats |
| \`math.inf\`, \`math.nan\` | infinity, "not a number" | \`math.inf > 10 ** 100\` → True | starting values for min/max, missing data |`,
      hi: `\`import math\` (ek baar, upar) se ye milte hain, \`math.name\` ki tarah likhe jaate hain:

| Function / constant | Kya karta hai | Example → result | Kahan use hota hai |
|---|---|---|---|
| \`math.sqrt(x)\` | square root (float) | \`sqrt(49)\` → 7.0 | doori, RMSE, statistics |
| \`math.isqrt(n)\` | poore number wala square root | \`isqrt(50)\` → 7 | perfect square check, primes |
| \`math.ceil(x)\` | **upar** round | \`ceil(4.1)\` → 5 | kitne pages, kitni buses |
| \`math.floor(x)\` | **neeche** round | \`floor(4.9)\` → 4 | poori hui units, binning |
| \`math.trunc(x)\` | decimal kaatna | \`trunc(-4.9)\` → -4 | \`int(x)\` jaisa |
| \`math.pi\`, \`math.e\`, \`math.tau\` | constants | 3.14159…, 2.71828… | circle, growth, formulas |
| \`math.factorial(n)\` | n! = 1 × 2 × … × n | \`factorial(5)\` → 120 | permutations, probability |
| \`math.comb(n, k)\`, \`math.perm(n, k)\` | nCk aur nPk | \`comb(5, 2)\` → 10 | combinatorics, probability |
| \`math.gcd(a, b)\`, \`math.lcm(a, b)\` | HCF / LCM | \`gcd(12, 18)\` → 6 | fractions, scheduling |
| \`math.log(x)\`, \`log(x, b)\`, \`log10\`, \`log2\` | logarithm | \`log10(1000)\` → 3.0 | data scaling, decibel, algorithms (log₂ n) |
| \`math.exp(x)\` | eˣ | \`exp(1)\` → 2.718… | growth, ML mein sigmoid |
| \`math.sin\`, \`cos\`, \`tan\` | trigonometry (angle **radians** mein) | \`sin(pi/2)\` → 1.0 | games, physics, graphics |
| \`math.radians(d)\`, \`math.degrees(r)\` | angle units badalna | \`radians(180)\` → π | sin/cos se pehle |
| \`math.hypot(x, y)\` | √(x² + y²) | \`hypot(3, 4)\` → 5.0 | do points ki doori |
| \`math.prod(list)\` | saare items guna | \`prod([2, 3, 4])\` → 24 | factors ka total |
| \`math.fsum(list)\` | sahi float jod | \`fsum([0.1] * 10)\` → 1.0 | precise jod |
| \`math.isclose(a, b)\` | lagbhag barabar? | \`isclose(0.1 + 0.2, 0.3)\` → True | floats compare karna |
| \`math.inf\`, \`math.nan\` | infinity, "number nahi" | \`math.inf > 10 ** 100\` → True | min/max ki shuruaati value, missing data |` },
    { title: { en: 'Roots, rounding up and down', hi: 'Roots, upar aur neeche round' },
      code: c`import math

print(math.sqrt(49), math.sqrt(2))
print(math.isqrt(50), math.isqrt(49) ** 2 == 49)

print(math.ceil(4.1), math.floor(4.9), math.trunc(4.9))
print(math.ceil(-4.1), math.floor(-4.1), math.trunc(-4.1))

pages = 23
per_page = 5
print("Pages needed:", math.ceil(pages / per_page))` },
    { how: { en: `- **Line 1** loads the module; every function is then used as \`math.something\`.
- **Line 3** 7.0 and 1.414…
- **Line 4** \`isqrt(50)\` → 7 (the whole part of √50); checking \`isqrt(n) ** 2 == n\` tells you if n is a perfect square → True for 49.
- **Line 6** up → 5, down → 4, cut → 4.
- **Line 7** with negatives they differ: ceil(−4.1) = −4 (up), floor(−4.1) = −5 (down), trunc = −4 (towards zero).
- **Line 11** 23 items, 5 per page → 4.6 → **5 pages** (you can't print 0.6 of a page).`,
      hi: `- **Line 1** module laati hai; phir har function \`math.something\` ki tarah use hota hai.
- **Line 3** 7.0 aur 1.414…
- **Line 4** \`isqrt(50)\` → 7 (√50 ka poora hissa); \`isqrt(n) ** 2 == n\` check karne se pata chalta hai n perfect square hai ya nahi → 49 ke liye True.
- **Line 6** upar → 5, neeche → 4, kaata → 4.
- **Line 7** negatives mein farak: ceil(−4.1) = −4 (upar), floor(−4.1) = −5 (neeche), trunc = −4 (zero ki taraf).
- **Line 11** 23 items, ek page par 5 → 4.6 → **5 pages** (0.6 page print nahi hota).` } },
    { title: { en: 'Circles, distances and angles', hi: 'Circle, doori aur angles' },
      code: c`import math

r = 7
print("Area:", round(math.pi * r ** 2, 2))
print("Circumference:", round(2 * math.pi * r, 2))

x1, y1 = 1, 2
x2, y2 = 4, 6
print("Distance:", math.hypot(x2 - x1, y2 - y1))
print("Same with sqrt:", math.sqrt((x2 - x1) ** 2 + (y2 - y1) ** 2))

angle = 30
print("sin 30° =", round(math.sin(math.radians(angle)), 3))
print("π radians in degrees:", math.degrees(math.pi))` },
    { how: { en: `- **Line 4** πr² = 153.94. **Line 5** 2πr = 43.98.
- **Line 9** the distance between (1, 2) and (4, 6) is √(3² + 4²) = **5.0**. \`hypot\` is the clean way; line 10 shows the formula behind it.
- **Line 13** trig functions take **radians**, so convert degrees first: sin 30° = 0.5.
- **Line 14** π radians = 180°.`,
      hi: `- **Line 4** πr² = 153.94. **Line 5** 2πr = 43.98.
- **Line 9** (1, 2) aur (4, 6) ki doori √(3² + 4²) = **5.0**. \`hypot\` saaf tareeka hai; line 10 uske peeche ka formula dikhati hai.
- **Line 13** trig functions **radians** lete hain, isliye pehle degrees badlo: sin 30° = 0.5.
- **Line 14** π radians = 180°.` } },
    { title: { en: 'Counting and number theory', hi: 'Ginti aur number theory' },
      code: c`import math

print(math.factorial(5), math.factorial(10))
print("Ways to choose 2 of 5:", math.comb(5, 2))
print("Ways to arrange 2 of 5:", math.perm(5, 2))

print(math.gcd(12, 18), math.lcm(4, 6), math.gcd(17, 5))
num, den = 18, 24
g = math.gcd(num, den)
print("Simplest form:", num // g, "/", den // g)

print(math.prod([1, 2, 3, 4, 5]))` },
    { how: { en: `- **Line 3** 5! = 120, 10! = 3628800.
- **Line 4** choosing a team of 2 from 5 players (order doesn't matter) → 10.
- **Line 5** gold and silver medals among 5 (order matters) → 20.
- **Line 7** HCF(12, 18) = 6, LCM(4, 6) = 12, HCF(17, 5) = 1 (no common factor).
- **Lines 8–10** simplify 18/24: divide both by their GCD 6 → **3 / 4**.
- **Line 12** 1 × 2 × 3 × 4 × 5 = 120 (same as 5!).`,
      hi: `- **Line 3** 5! = 120, 10! = 3628800.
- **Line 4** 5 khiladiyon mein se 2 ki team chunna (order maayne nahi) → 10.
- **Line 5** 5 mein gold aur silver medal (order maayne rakhta hai) → 20.
- **Line 7** HCF(12, 18) = 6, LCM(4, 6) = 12, HCF(17, 5) = 1 (koi common factor nahi).
- **Line 8–10** 18/24 ko saral karo: dono ko unke GCD 6 se bhaag do → **3 / 4**.
- **Line 12** 1 × 2 × 3 × 4 × 5 = 120 (5! jaisa).` } },
    { title: { en: 'Logarithms and exponentials (used in data science)', hi: 'Logarithm aur exponential (data science mein use)' },
      code: c`import math

print(math.log10(1000), math.log2(1024), math.log(math.e))
print(math.log(81, 3))

salaries = [20000, 50000, 2000000]
print([round(math.log10(s), 2) for s in salaries])

z = 0
sigmoid = 1 / (1 + math.exp(-z))
print("sigmoid(0) =", sigmoid)

print(math.fsum([0.1] * 10), sum([0.1] * 10))
print(math.isclose(0.1 + 0.2, 0.3), math.inf > 10 ** 100)` },
    { how: { en: `- **Line 3** log₁₀ 1000 = 3, log₂ 1024 = 10, ln e = 1.
- **Line 4** log base 3 of 81 = 4.0.
- **Line 7** a log transform shrinks very different values to a similar scale: 4.3, 4.7, 6.3. Data scientists do this with incomes, prices and populations. (The \`[ ... for s in salaries]\` part is a list comprehension, covered later.)
- **Lines 9–11** the **sigmoid** function, used in logistic regression and neural networks: at z = 0 it gives 0.5.
- **Line 13** \`fsum\` gives exactly 1.0; plain \`sum\` shows 0.9999999999999999.
- **Line 14** \`isclose\` handles the float error; infinity is bigger than any number.`,
      hi: `- **Line 3** log₁₀ 1000 = 3, log₂ 1024 = 10, ln e = 1.
- **Line 4** 81 ka base 3 log = 4.0.
- **Line 7** log transform bahut alag values ko milte-julte scale par le aata hai: 4.3, 4.7, 6.3. Data scientists income, price aur population ke saath ye karte hain. (\`[ ... for s in salaries]\` list comprehension hai, baad mein.)
- **Line 9–11** **sigmoid** function, jo logistic regression aur neural networks mein use hota hai: z = 0 par 0.5 deta hai.
- **Line 13** \`fsum\` bilkul 1.0 deta hai; saada \`sum\` 0.9999999999999999 dikhata hai.
- **Line 14** \`isclose\` float galti sambhalta hai; infinity har number se badi hai.` } },
    { tip: { en: `Import style: \`import math\` then \`math.sqrt(x)\` is the clearest. You can also write \`from math import sqrt, pi\` and use \`sqrt(x)\` directly, or \`import math as m\`. Avoid \`from math import *\`, which dumps dozens of names into your program.`,
      hi: `Import ka tareeka: \`import math\` phir \`math.sqrt(x)\` sabse saaf hai. \`from math import sqrt, pi\` likh kar seedha \`sqrt(x)\` bhi use kar sakte ho, ya \`import math as m\`. \`from math import *\` se bacho, ye program mein darjanon naam bhar deta hai.` } },

    { h: { en: 'Practice: quick check', hi: 'Practice: jaldi check' } },
    { quiz: [
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print(abs(-12.5))', answer: '12.5', out: true, why: { en: 'abs removes the sign.', hi: 'abs sign hata deta hai.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print(round(2.5), round(3.5))', options: ['3 4', '2 4', '2 3', '3 3'], answer: 1, out: true, why: { en: 'Halfway values round to the nearest even number.', hi: 'Beech wali values sabse paas ke even par round hoti hain.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print(round(4567, -2))', answer: '4600', out: true, why: { en: 'Rounded to the nearest hundred.', hi: 'Sabse paas ke saikde tak round.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print(divmod(17, 5))', options: ['(3, 2)', '(2, 3)', '3.4', '3 2'], answer: 0, out: true, why: { en: '17 // 5 = 3 and 17 % 5 = 2.', hi: '17 // 5 = 3 aur 17 % 5 = 2.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'import math\nprint(math.ceil(7.01), math.floor(7.99))', options: ['8 7', '7 8', '7 7', '8 8'], answer: 0, out: true, why: { en: 'ceil rounds up, floor rounds down.', hi: 'ceil upar, floor neeche round karta hai.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'import math\nprint(math.floor(-2.5))', answer: '-3', out: true, why: { en: 'Down from -2.5 is -3.', hi: '-2.5 se neeche -3 hai.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'import math\nprint(math.gcd(24, 36))', answer: '12', out: true, why: { en: '12 is the largest number dividing both.', hi: '12 dono ko divide karne wala sabse bada number hai.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'import math\nprint(math.factorial(4))', answer: '24', out: true, why: { en: '1 × 2 × 3 × 4.', hi: '1 × 2 × 3 × 4.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print(bin(5))', answer: '0b101', out: true, why: { en: '5 = 4 + 1 = 101 in binary.', hi: '5 = 4 + 1 = binary mein 101.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print(int("ff", 16))', answer: '255', out: true, why: { en: 'f = 15, so ff = 15 × 16 + 15.', hi: 'f = 15, isliye ff = 15 × 16 + 15.' } },
      { q: { en: 'Which function gives the number of pages needed for 41 items, 10 per page?', hi: '41 items, ek page par 10, kitne pages? Kaunsa function?' }, options: ['math.floor(41 / 10)', 'round(41 / 10)', 'math.ceil(41 / 10)', 'int(41 / 10)'], answer: 2, why: { en: 'You need to round up to 5 pages.', hi: '5 pages ke liye upar round karna hoga.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'import math\nprint(math.hypot(6, 8))', answer: '10.0', out: true, why: { en: '√(36 + 64) = 10.', hi: '√(36 + 64) = 10.' } },
      { q: { en: 'Trigonometric functions in the math module expect angles in…', hi: 'math module ke trig functions angle kis mein maangte hain?' }, options: [{ en: 'degrees', hi: 'degrees' }, { en: 'radians', hi: 'radians' }, { en: 'either', hi: 'koi bhi' }], answer: 1, why: { en: 'Convert with math.radians() first.', hi: 'Pehle math.radians() se badlo.' } },
    ] },

    { h: { en: 'Practice: write the code', hi: 'Practice: code likho' } },
    { exercise: { task: { en: 'Print the absolute difference between `a` and `b` using `abs()`.', hi: '`abs()` se `a` aur `b` ka absolute difference print karo.' }, starter: 'a = 12\nb = 30\n',
      test: c`for a, b in [(12, 30), (30, 12), (-5, 5)]:
    assert rerun(a=a, b=b) == str(abs(a - b))`, solution: 'a = 12\nb = 30\nprint(abs(a - b))' } },
    { exercise: { task: { en: 'Print the largest and the smallest of `x`, `y`, `z` on one line (largest first).', hi: '`x`, `y`, `z` mein sabse bada aur sabse chhota ek line mein print karo (bada pehle).' }, starter: 'x = 4\ny = 19\nz = -3\n',
      test: c`for x, y, z in [(4, 19, -3), (7, 7, 7), (0, -1, 1)]:
    assert rerun(x=x, y=y, z=z) == f"{max(x, y, z)} {min(x, y, z)}"`, solution: 'x = 4\ny = 19\nz = -3\nprint(max(x, y, z), min(x, y, z))' } },
    { exercise: { task: { en: 'Print `value` rounded to 2 decimal places.', hi: '`value` ko 2 decimal tak round karke print karo.' }, starter: 'value = 3.14159\n',
      test: c`for v in [3.14159, 2.0, 10.567]:
    assert rerun(value=v) == str(round(v, 2))`, solution: 'value = 3.14159\nprint(round(value, 2))' } },
    { exercise: { task: { en: 'Round the salary `salary` to the nearest thousand and print it.', hi: '`salary` ko sabse paas ke hazaar tak round karke print karo.' }, starter: 'salary = 48760\n',
      test: c`for v in [48760, 1499, 1501, 999]:
    assert rerun(salary=v) == str(round(v, -3))`, solution: 'salary = 48760\nprint(round(salary, -3))' } },
    { exercise: { task: { en: 'Use `divmod` to convert `paise` into `R rupees P paise`.', hi: '`divmod` se `paise` ko `R rupees P paise` mein badlo.' }, starter: 'paise = 12345\n',
      test: c`import linecache
assert "divmod" in "".join(linecache.getlines("main.py")), "Use divmod"
for v in [12345, 99, 100, 0]:
    assert rerun(paise=v) == f"{v // 100} rupees {v % 100} paise"`, solution: 'paise = 12345\nrupees, p = divmod(paise, 100)\nprint(rupees, "rupees", p, "paise")' } },
    { exercise: { task: { en: 'Print the square root of `n` using `math.sqrt`.', hi: '`math.sqrt` se `n` ka square root print karo.' }, starter: 'import math\nn = 144\n',
      test: c`import math
for v in [144, 2, 0]:
    assert rerun(n=v) == str(math.sqrt(v))`, solution: 'import math\nn = 144\nprint(math.sqrt(n))' } },
    { exercise: { task: { en: 'Print `True` if `n` is a perfect square, else `False`. Use `math.isqrt`.', hi: '`n` perfect square ho to `True`, warna `False` print karo. `math.isqrt` use karo.' }, starter: 'import math\nn = 49\n',
      test: c`import math
for v in [49, 50, 1, 0, 1000000, 999999]:
    want = str(math.isqrt(v) ** 2 == v)
    assert rerun(n=v) == want, f"For n = {v} print {want}"`, solution: 'import math\nn = 49\nprint(math.isqrt(n) ** 2 == n)' } },
    { exercise: { task: { en: '`students` must travel in vans of `capacity` seats. Print how many vans are needed using `math.ceil`.', hi: '`students` ko `capacity` seats wali vans mein jaana hai. `math.ceil` se kitni vans chahiye print karo.' }, starter: 'import math\nstudents = 47\ncapacity = 12\n',
      test: c`import math
for s, cap in [(47, 12), (48, 12), (1, 12), (0, 12)]:
    assert rerun(students=s, capacity=cap) == str(math.ceil(s / cap))`, solution: 'import math\nstudents = 47\ncapacity = 12\nprint(math.ceil(students / capacity))' } },
    { exercise: { task: { en: 'Print the area of a circle with radius `r`, rounded to 2 decimals, using `math.pi`.', hi: '`math.pi` se radius `r` wale circle ka area 2 decimal tak round karke print karo.' }, starter: 'import math\nr = 7\n',
      test: c`import math
for v in [7, 1, 2.5]:
    assert rerun(r=v) == str(round(math.pi * v ** 2, 2))`, solution: 'import math\nr = 7\nprint(round(math.pi * r ** 2, 2))' } },
    { exercise: { task: { en: 'Print the distance between points `(x1, y1)` and `(x2, y2)` using `math.hypot`.', hi: '`math.hypot` se points `(x1, y1)` aur `(x2, y2)` ki doori print karo.' }, starter: 'import math\nx1, y1 = 1, 2\nx2, y2 = 4, 6\n',
      test: c`assert rerun() == "5.0"`, solution: 'import math\nx1, y1 = 1, 2\nx2, y2 = 4, 6\nprint(math.hypot(x2 - x1, y2 - y1))' } },
    { exercise: { task: { en: 'Simplify the fraction `num/den` using `math.gcd` and print it as `a/b`.', hi: '`math.gcd` se fraction `num/den` saral karo aur `a/b` ki tarah print karo.' }, starter: 'import math\nnum = 18\nden = 24\n',
      test: c`import math
for n, d in [(18, 24), (5, 10), (7, 13), (100, 25)]:
    g = math.gcd(n, d)
    assert rerun(num=n, den=d) == f"{n // g}/{d // g}"`, solution: 'import math\nnum = 18\nden = 24\ng = math.gcd(num, den)\nprint(num // g, den // g, sep="/")' } },
    { exercise: { task: { en: 'Two buses leave the depot every `a` and `b` minutes. Print after how many minutes they leave together again (`math.lcm`).', hi: 'Do buses depot se har `a` aur `b` minute mein nikalti hain. `math.lcm` se print karo ki kitne minute baad phir saath nikalengi.' }, starter: 'import math\na = 12\nb = 18\n',
      test: c`import math
for a, b in [(12, 18), (5, 7), (10, 10)]:
    assert rerun(a=a, b=b) == str(math.lcm(a, b))`, solution: 'import math\na = 12\nb = 18\nprint(math.lcm(a, b))' } },
    { exercise: { task: { en: 'Print how many ways there are to choose a team of `k` players from `n` (order does not matter).', hi: '`n` khiladiyon mein se `k` ki team chunne ke kitne tareeke hain print karo (order maayne nahi).' }, starter: 'import math\nn = 11\nk = 2\n',
      test: c`import math
for n, k in [(11, 2), (5, 5), (10, 3)]:
    assert rerun(n=n, k=k) == str(math.comb(n, k))`, solution: 'import math\nn = 11\nk = 2\nprint(math.comb(n, k))' } },
    { exercise: { task: { en: 'Print `n` in binary **without** the `0b` prefix, and on the next line in hexadecimal without `0x`.', hi: '`n` ko binary mein `0b` prefix **ke bina**, aur agli line mein hexadecimal mein `0x` ke bina print karo.' }, starter: 'n = 202\n',
      test: c`for v in [202, 1, 255, 1024]:
    assert rerun(n=v) == f"{bin(v)[2:]}\n{hex(v)[2:]}"`, solution: 'n = 202\nprint(bin(n)[2:])\nprint(hex(n)[2:])' } },
    { exercise: { task: { en: '`bits` is a binary number written as text (like `"1101"`). Print its value in decimal.', hi: '`bits` text mein likha binary number hai (jaise `"1101"`). Uski decimal value print karo.' }, starter: 'bits = "1101"\n',
      test: c`for v in ["1101", "0", "11111111", "100000"]:
    assert rerun(bits=v) == str(int(v, 2))`, solution: 'bits = "1101"\nprint(int(bits, 2))' } },
    { exercise: { task: { en: 'Root mean square error (RMSE) of two predictions: `e1 = p1 - a1`, `e2 = p2 - a2`, RMSE = √((e1² + e2²) / 2). Print it rounded to 3 decimals.', hi: 'Do predictions ka RMSE: `e1 = p1 - a1`, `e2 = p2 - a2`, RMSE = √((e1² + e2²) / 2). 3 decimal tak round karke print karo.' }, starter: 'import math\np1, a1 = 72, 80\np2, a2 = 55, 50\n',
      test: c`import math
assert rerun() == str(round(math.sqrt(((72 - 80) ** 2 + (55 - 50) ** 2) / 2), 3))`, solution: 'import math\np1, a1 = 72, 80\np2, a2 = 55, 50\ne1 = p1 - a1\ne2 = p2 - a2\nprint(round(math.sqrt((e1 ** 2 + e2 ** 2) / 2), 3))' } },
  ],
};
