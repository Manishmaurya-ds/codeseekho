// Python › Numbers in depth › 2. Float precision, Decimal, Fraction, complex numbers, big integers, inf and nan. Original lesson for CodeSeekho.
const c = String.raw;

export default {
  id: 'numbers-precision',
  title: { en: 'Exact and special numbers: float precision, Decimal, Fraction, complex, big ints, inf and nan', hi: 'Sateek aur khaas numbers: float precision, Decimal, Fraction, complex, bade ints, inf aur nan' },
  blocks: [
    { en: `Python has several kinds of numbers, and choosing the right one matters when results must be **exact** (money, exams marks, science) or **huge** (cryptography).

| Type | What it is | Exact? | Use it for |
|---|---|---|---|
| \`int\` | whole numbers of **any size** | yes | counting, IDs, cryptography |
| \`float\` | 64-bit binary floating point, about 15–17 significant digits | **no** (approximate) | science, ML, graphics: fast and good enough |
| \`decimal.Decimal\` | base-10 numbers with chosen precision and rounding | yes for decimal values | **money**, billing, tax, accounting |
| \`fractions.Fraction\` | numerator/denominator | yes for any rational | exact ratios, probability, maths teaching |
| \`complex\` | \`a + bj\` | approximate (two floats) | electrical engineering, signals, FFT, quantum |

**Why are floats approximate?** A float stores a binary fraction. Just as 1/3 = 0.333… never ends in base 10, **0.1 never ends in base 2**, so Python stores the nearest possible value. Tiny errors appear when you add, compare or print with many digits.

**Rules of thumb**
- Never compare floats with \`==\`: use \`math.isclose(a, b)\` or check \`abs(a - b) < tolerance\`.
- Never store money in floats: use **integer paise** or **\`Decimal\`** built from **strings**.
- \`round()\` uses **banker's rounding** (half to even: \`round(2.5)\` is 2), and \`round(2.675, 2)\` gives 2.67 because 2.675 is really 2.67499999…. For school-style rounding use \`Decimal\` with \`ROUND_HALF_UP\`.

**In industry:** banks and payment apps (UPI, billing, GST invoices) use \`Decimal\` or integer paise; scientific and ML code uses floats (often 32-bit or 16-bit on GPUs!) and tolerances; cryptography (RSA, signatures) relies on Python's big integers and \`pow(base, exp, mod)\`; electrical engineers and signal processing use complex numbers.`,
      hi: `Python mein kai tarah ke numbers hain, aur sahi chunna zaroori hai jab result **sateek** (paisa, exam marks, science) ya **bahut bada** (cryptography) hona chahiye.

| Type | Kya hai | Sateek? | Kahan use karein |
|---|---|---|---|
| \`int\` | **kisi bhi size** ke poore numbers | haan | ginti, IDs, cryptography |
| \`float\` | 64-bit binary floating point, lagbhag 15–17 significant digits | **nahi** (lagbhag) | science, ML, graphics: tez aur kaafi achha |
| \`decimal.Decimal\` | chuni precision aur rounding wale base-10 numbers | decimal values ke liye haan | **paisa**, billing, tax, accounting |
| \`fractions.Fraction\` | numerator/denominator | kisi bhi rational ke liye haan | sateek anupaat, probability, maths padhana |
| \`complex\` | \`a + bj\` | lagbhag (do floats) | electrical engineering, signals, FFT, quantum |

**Floats lagbhag kyun hain?** Float ek binary fraction rakhta hai. Jaise 1/3 = 0.333… base 10 mein kabhi khatam nahi hota, **0.1 base 2 mein kabhi khatam nahi hota**, isliye Python sabse paas wali value rakhta hai. Jodne, compare karne ya bahut digits print karne par chhoti galtiyaan dikhti hain.

**Kaam ke niyam**
- Floats ko \`==\` se kabhi compare mat karo: \`math.isclose(a, b)\` ya \`abs(a - b) < tolerance\` use karo.
- Paisa floats mein kabhi mat rakho: **integer paise** ya **strings** se bane **\`Decimal\`** use karo.
- \`round()\` **banker's rounding** use karta hai (half to even: \`round(2.5)\` 2 hai), aur \`round(2.675, 2)\` 2.67 deta hai kyunki 2.675 asal mein 2.67499999… hai. School wali rounding ke liye \`Decimal\` ke saath \`ROUND_HALF_UP\` use karo.

**Industry mein:** banks aur payment apps (UPI, billing, GST invoices) \`Decimal\` ya integer paise use karte hain; scientific aur ML code floats (GPUs par aksar 32-bit ya 16-bit!) aur tolerances use karta hai; cryptography (RSA, signatures) Python ke bade integers aur \`pow(base, exp, mod)\` par tiki hai; electrical engineers aur signal processing complex numbers use karte hain.` },

    { h: { en: 'Seeing float error', hi: 'Float ki galti dekhna' } },
    { title: { en: 'What 0.1 really is', hi: '0.1 asal mein kya hai' },
      code: c`import math
import sys

print(0.1 + 0.2, 0.1 + 0.2 == 0.3, math.isclose(0.1 + 0.2, 0.3))
print((0.1).as_integer_ratio(), f"{0.1:.20f}")
print(sys.float_info.max, sys.float_info.epsilon, sys.float_info.dig)

total = 0.0
for _ in range(10):
    total += 0.1
print(total, math.fsum([0.1] * 10), round(total, 10) == 1)

print(2**53 + 1.0 == 2**53, 2**53 + 1)
print(round(2.675, 2), round(0.5), round(1.5), round(2.5))
print((2.5).is_integer(), (4.0).is_integer())` },
    { how: { en: `- **Line 4** → 0.30000000000000004 False True. The tiny extra comes from storing 0.1 and 0.2 approximately; \`isclose\` compares with a relative tolerance (1e-09 by default).
- **Line 5** the float 0.1 is exactly the fraction 3602879701896397 / 36028797018963968, which printed to 20 places is 0.10000000000000000555.
- **Line 6** the largest float ≈ 1.8e308; **epsilon** 2.22e-16 is the gap between 1.0 and the next float; floats keep about **15** reliable decimal digits.
- **Lines 8–11** adding 0.1 ten times → 0.9999999999999999; \`math.fsum\` tracks the lost bits → 1.0; rounding before comparing → True.
- **Line 13** beyond 2⁵³ floats can't represent every integer: adding 1.0 changes nothing → True, while ints stay exact → 9007199254740993. This is why IDs in JSON sent to JavaScript (which uses floats) are often strings.
- **Line 14** → 2.67 0 2 2 (banker's rounding, and 2.675 is slightly below 2.675).
- **Line 15** \`is_integer()\` checks whether a float has no fractional part → False True.`,
      hi: `- **Line 4** → 0.30000000000000004 False True. Chhota extra 0.1 aur 0.2 ko lagbhag rakhne se aata hai; \`isclose\` relative tolerance (default 1e-09) se compare karta hai.
- **Line 5** float 0.1 bilkul fraction 3602879701896397 / 36028797018963968 hai, jo 20 jagah tak 0.10000000000000000555 print hota hai.
- **Line 6** sabse bada float ≈ 1.8e308; **epsilon** 2.22e-16 1.0 aur agle float ka antar hai; floats lagbhag **15** bharose laayak decimal digits rakhte hain.
- **Line 8–11** 0.1 das baar jodna → 0.9999999999999999; \`math.fsum\` khoye bits ka hisaab rakhta hai → 1.0; compare se pehle round → True.
- **Line 13** 2⁵³ ke baad floats har integer nahi dikha sakte: 1.0 jodne se kuch nahi badla → True, jabki ints sateek rehte hain → 9007199254740993. Isiliye JavaScript (jo floats use karta hai) ko bheje JSON mein IDs aksar strings hote hain.
- **Line 14** → 2.67 0 2 2 (banker's rounding, aur 2.675 thoda 2.675 se neeche hai).
- **Line 15** \`is_integer()\` dekhta hai ki float mein fractional hissa nahi → False True.` } },

    { h: { en: 'Decimal: exact money maths', hi: 'Decimal: paise ka sateek hisaab' } },
    { title: { en: 'A GST bill with Decimal', hi: 'Decimal se GST bill' },
      code: c`from decimal import Decimal, ROUND_HALF_UP, ROUND_DOWN, localcontext

print(Decimal("0.1") + Decimal("0.2"), Decimal(0.1))

price = Decimal("199.99")
qty = 3
gst_rate = Decimal("0.18")
subtotal = price * qty
gst = (subtotal * gst_rate).quantize(Decimal("0.01"), rounding=ROUND_HALF_UP)
print(subtotal, gst, subtotal + gst)

print(Decimal("2.675").quantize(Decimal("0.01"), rounding=ROUND_HALF_UP),
      Decimal("2.5").quantize(Decimal("1")),
      Decimal("7.89").quantize(Decimal("1"), rounding=ROUND_DOWN))

print(Decimal(1) / Decimal(7))
with localcontext() as ctx:
    ctx.prec = 50
    print(Decimal(1) / Decimal(7))
print(Decimal("10").sqrt(), Decimal("1.50").normalize(), float(Decimal("2.50")))` },
    { how: { en: `- **Line 3** from strings the answer is exact → 0.3. But \`Decimal(0.1)\` copies the float's real value → 0.1000000000000000055511151231257827021181583404541015625. **Always build Decimals from strings** (or ints).
- **Lines 5–10** mixing Decimal with \`int\` is fine (\`price * qty\`); mixing with \`float\` raises TypeError, which protects you. \`quantize(Decimal("0.01"))\` rounds to 2 places (paise) with the rule you choose → 599.97 107.99 707.96.
- **Lines 12–14** rounding modes: HALF_UP gives the school answer 2.68; the default (ROUND_HALF_EVEN) gives 2 for 2.5; ROUND_DOWN cuts → 7.
- **Lines 16–19** the default precision is **28 significant digits**; a \`localcontext\` raises it to 50 just inside the \`with\`.
- **Line 20** Decimals have maths methods (\`sqrt\`, \`ln\`, \`exp\`); \`normalize()\` drops trailing zeros → 1.5; convert back with \`float()\` → 2.5.
- Decimal is slower than float (fine for bills, too slow for ML). Another common approach is storing **integer paise** (19999) and dividing by 100 only for display.`,
      hi: `- **Line 3** strings se jawab sateek → 0.3. Par \`Decimal(0.1)\` float ki asli value copy karta hai → 0.1000000000000000055511151231257827021181583404541015625. **Decimals hamesha strings** (ya ints) **se banao**.
- **Line 5–10** Decimal ko \`int\` ke saath milaana theek (\`price * qty\`); \`float\` ke saath TypeError aata hai, jo bachata hai. \`quantize(Decimal("0.01"))\` aapke chune niyam se 2 jagah (paise) tak round karta hai → 599.97 107.99 707.96.
- **Line 12–14** rounding modes: HALF_UP school wala jawab 2.68; default (ROUND_HALF_EVEN) 2.5 ke liye 2; ROUND_DOWN kaat-ta hai → 7.
- **Line 16–19** default precision **28 significant digits**; \`localcontext\` sirf \`with\` ke andar ise 50 karta hai.
- **Line 20** Decimals ke maths methods hain (\`sqrt\`, \`ln\`, \`exp\`); \`normalize()\` peeche ke zero hataata hai → 1.5; \`float()\` se wapas → 2.5.
- Decimal float se dheema hai (bills ke liye theek, ML ke liye bahut dheema). Ek aur aam tareeka **integer paise** (19999) rakhna aur sirf dikhane ke liye 100 se bhaag dena.` } },

    { h: { en: 'Fraction and complex numbers', hi: 'Fraction aur complex numbers' } },
    { title: { en: 'Exact ratios and numbers with an imaginary part', hi: 'Sateek anupaat aur imaginary hisse wale numbers' },
      code: c`from fractions import Fraction
import cmath
import math

a = Fraction(1, 3) + Fraction(1, 6)
print(a, a.numerator, a.denominator, float(a))
print(Fraction("0.75"), Fraction(0.1).limit_denominator(100), Fraction(3.14159).limit_denominator(1000))
print(sum(Fraction(1, n) for n in range(1, 5)))

z = 3 + 4j
print(z.real, z.imag, abs(z), z.conjugate(), z * 1j, complex(1, -2))
print(cmath.sqrt(-9), cmath.phase(-1))
r, phi = cmath.polar(z)
print(round(r, 2), round(phi, 4))` },
    { how: { en: `- **Line 5** fractions are always kept in lowest terms → 1/2 1 2 0.5.
- **Line 7** from a string → 3/4; \`limit_denominator\` finds the closest simple fraction to a float → 1/10, and π's famous approximation 355/113.
- **Line 8** 1 + 1/2 + 1/3 + 1/4 exactly → 25/12 (floats would give 2.0833333333333335).
- **Line 10** Python writes the imaginary unit as **j** (engineering style). \`3 + 4j\` is a complex literal.
- **Line 11** parts → 3.0 4.0; \`abs\` is the length √(3² + 4²) → 5.0; conjugate → (3-4j); multiplying by j rotates by 90° → (-4+3j); \`complex(1, -2)\` → (1-2j).
- **Line 12** \`math.sqrt(-9)\` raises ValueError, but \`cmath.sqrt(-9)\` → 3j; the angle of -1 is π → 3.141592653589793.
- **Lines 13–14** **polar form** (length, angle in radians) → 5.0 0.9273. Electrical engineers use this for AC voltage and current (phasors); NumPy's FFT returns complex numbers for the same reason.`,
      hi: `- **Line 5** fractions hamesha sabse chhote roop mein rakhe jaate hain → 1/2 1 2 0.5.
- **Line 7** string se → 3/4; \`limit_denominator\` float ke sabse paas wala saral fraction dhoondhta hai → 1/10, aur π ka mashhoor anumaan 355/113.
- **Line 8** 1 + 1/2 + 1/3 + 1/4 bilkul sateek → 25/12 (floats 2.0833333333333335 dete).
- **Line 10** Python imaginary unit ko **j** likhta hai (engineering style). \`3 + 4j\` complex literal hai.
- **Line 11** hisse → 3.0 4.0; \`abs\` lambai √(3² + 4²) → 5.0; conjugate → (3-4j); j se guna 90° ghumata hai → (-4+3j); \`complex(1, -2)\` → (1-2j).
- **Line 12** \`math.sqrt(-9)\` ValueError deta hai, par \`cmath.sqrt(-9)\` → 3j; -1 ka angle π → 3.141592653589793.
- **Line 13–14** **polar form** (lambai, radians mein angle) → 5.0 0.9273. Electrical engineers ise AC voltage aur current (phasors) ke liye use karte hain; NumPy ka FFT isi wajah se complex numbers lautata hai.` } },

    { h: { en: 'Big integers, floor division and special values', hi: 'Bade integers, floor division aur khaas values' } },
    { title: { en: 'ints never overflow; inf and nan', hi: 'ints kabhi overflow nahi hote; inf aur nan' },
      code: c`import math

print(math.factorial(30), len(str(math.factorial(100))))
print(2 ** 100, (2 ** 100).bit_length())
print(pow(3, 200, 1000), pow(7, -1, 13))

print(-7 // 2, -7 % 2, divmod(-7, 2), math.fmod(-7, 2), int(-3.7), math.floor(-3.7))

inf, nan = float("inf"), float("nan")
print(inf > 10**300, inf - inf, nan == nan, math.isnan(nan), math.isinf(-inf), 1 / inf)
print(sorted([3, nan, 1]), [x for x in [3, nan, 1] if not math.isnan(x)])` },
    { how: { en: `- **Lines 3–4** Python ints grow as needed: 30! = 265252859812191058636308480000000, and 100! has 158 digits; 2¹⁰⁰ needs 101 bits. (In C or Java these would overflow.)
- **Line 5** \`pow(base, exp, mod)\` computes huge powers modulo a number quickly without building the huge number → 1. With exponent -1 it gives the **modular inverse** (7 × 2 = 14 ≡ 1 mod 13) → 2. RSA encryption is built on exactly these operations.
- **Line 7** \`//\` rounds **down** (towards −∞), so -7 // 2 is -4 and \`%\` has the sign of the divisor → -4 1 (-4, 1). \`math.fmod\` and \`int()\` round **towards zero** → -1.0 -3, while \`floor\` → -4. Remember this when porting code from C/Java/JS.
- **Line 10** infinity is bigger than any number; inf − inf is **nan** ("not a number"); **nan is not equal even to itself**, so test with \`math.isnan\`; 1 / inf → 0.0 → True nan False True True 0.0.
- **Line 11** nan breaks sorting (every comparison with it is False) → [3, nan, 1]. Remove or fill missing values first, which is exactly what pandas' \`dropna\`/\`fillna\` do.`,
      hi: `- **Line 3–4** Python ints zaroorat ke hisaab se badhte hain: 30! = 265252859812191058636308480000000, aur 100! mein 158 digits; 2¹⁰⁰ ko 101 bits. (C ya Java mein ye overflow ho jaate.)
- **Line 5** \`pow(base, exp, mod)\` bada number banaye bina modulo mein bade powers jaldi nikaalta hai → 1. Exponent -1 ke saath **modular inverse** deta hai (7 × 2 = 14 ≡ 1 mod 13) → 2. RSA encryption inhi operations par bana hai.
- **Line 7** \`//\` **neeche** (−∞ ki taraf) round karta hai, isliye -7 // 2 = -4 aur \`%\` ka sign divisor jaisa → -4 1 (-4, 1). \`math.fmod\` aur \`int()\` **zero ki taraf** round karte hain → -1.0 -3, jabki \`floor\` → -4. C/Java/JS se code laate waqt yaad rakho.
- **Line 10** infinity har number se badi; inf − inf **nan** ("not a number"); **nan khud ke barabar bhi nahi**, isliye \`math.isnan\` se test karo; 1 / inf → 0.0 → True nan False True True 0.0.
- **Line 11** nan sorting tod deta hai (iske saath har comparison False) → [3, nan, 1]. Pehle missing values hatao ya bharo, pandas ka \`dropna\`/\`fillna\` yahi karte hain.` } },

    { h: { en: 'Practice: quick check', hi: 'Practice: jaldi check' } },
    { quiz: [
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'from decimal import Decimal\nprint(Decimal("1.10") + Decimal("2.20"))', answer: '3.30', out: true, why: { en: 'Decimal keeps the decimal places exactly.', hi: 'Decimal decimal places sateek rakhta hai.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'from fractions import Fraction\nprint(Fraction(2, 4) + Fraction(1, 4))', answer: '3/4', out: true, why: { en: '1/2 + 1/4.', hi: '1/2 + 1/4.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print(round(3.5), round(4.5), -9 // 4, -9 % 4)', answer: '4 4 -3 3', out: true, why: { en: 'Half to even; floor division.', hi: 'Half to even; floor division.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'x = float("nan")\nprint(x == x, x != x)', answer: 'False True', out: true, why: { en: 'nan is not equal to anything.', hi: 'nan kisi ke barabar nahi.' } },
      { q: { en: 'Which is the right way to store ₹19.99 for billing?', hi: 'Billing ke liye ₹19.99 rakhne ka sahi tareeka?' }, options: ['Decimal("19.99")', 'Decimal(19.99)', '19.99 (float)', '1999 (paise as int)'], answer: [0, 3], why: { en: 'Decimal from a string, or integer paise.', hi: 'String se Decimal, ya integer paise.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print(abs(6 + 8j), (1j) ** 2)', answer: '10.0 (-1+0j)', out: true, why: { en: '√(36+64); j² = −1.', hi: '√(36+64); j² = −1.' } },
    ] },

    { h: { en: 'Practice: write the code', hi: 'Practice: code likho' } },
    { exercise: { task: { en: 'Write `almost_equal(a, b, tol=1e-9)` that is True when the floats differ by at most `tol` **without** `math.isclose`. Then print `almost_equal(0.1 + 0.2, 0.3)`.', hi: '`almost_equal(a, b, tol=1e-9)` likho jo True ho jab floats mein antar `tol` tak ho, **bina** `math.isclose` ke. Phir `almost_equal(0.1 + 0.2, 0.3)` print karo.' }, starter: 'def almost_equal(a, b, tol=1e-9):\n    pass\n',
      test: c`import linecache
assert "isclose" not in "".join(linecache.getlines("main.py"))
assert almost_equal(0.1 + 0.2, 0.3) and not almost_equal(0.1, 0.2) and almost_equal(1.0, 1.05, tol=0.1) and almost_equal(5, 5)
assert rerun() == "True"`, solution: 'def almost_equal(a, b, tol=1e-9):\n    return abs(a - b) <= tol\n\n\nprint(almost_equal(0.1 + 0.2, 0.3))' } },
    { exercise: { task: { en: 'Write `bill(items, gst_percent)` where items is a list of `(price_text, qty)` like `("199.99", 3)`. Use `Decimal` to return `(subtotal, gst, total)` as Decimals, with GST rounded to 2 places using ROUND_HALF_UP.', hi: '`bill(items, gst_percent)` likho jahan items `("199.99", 3)` jaise `(price_text, qty)` ki list hai. `Decimal` se `(subtotal, gst, total)` Decimals mein lautao, GST ROUND_HALF_UP se 2 jagah round.' }, starter: 'from decimal import Decimal, ROUND_HALF_UP\n\ndef bill(items, gst_percent):\n    pass\n',
      test: c`from decimal import Decimal
assert bill([("199.99", 3)], 18) == (Decimal("599.97"), Decimal("107.99"), Decimal("707.96"))
assert bill([("10.05", 1), ("0.10", 3)], 5) == (Decimal("10.35"), Decimal("0.52"), Decimal("10.87"))
assert all(isinstance(v, Decimal) for v in bill([("1", 1)], 12))`, solution: 'from decimal import Decimal, ROUND_HALF_UP\n\ndef bill(items, gst_percent):\n    subtotal = sum((Decimal(price) * qty for price, qty in items), Decimal("0"))\n    gst = (subtotal * Decimal(gst_percent) / 100).quantize(Decimal("0.01"), rounding=ROUND_HALF_UP)\n    return subtotal, gst, subtotal + gst' } },
    { exercise: { task: { en: 'Write `school_round(x, places)` that rounds **half up** like in school (2.675 → 2.68, 2.5 → 3, -2.5 → -3) using `Decimal(str(x))` and `quantize`. Return a float.', hi: '`school_round(x, places)` likho jo school ki tarah **half up** round kare (2.675 → 2.68, 2.5 → 3, -2.5 → -3), `Decimal(str(x))` aur `quantize` se. Float lautao.' }, starter: 'from decimal import Decimal, ROUND_HALF_UP\n\ndef school_round(x, places):\n    pass\n',
      test: c`assert school_round(2.675, 2) == 2.68 and school_round(2.5, 0) == 3.0 and school_round(-2.5, 0) == -3.0 and school_round(1.005, 2) == 1.01 and school_round(7.123, 1) == 7.1`, solution: 'from decimal import Decimal, ROUND_HALF_UP\n\ndef school_round(x, places):\n    step = Decimal(1).scaleb(-places)\n    return float(Decimal(str(x)).quantize(step, rounding=ROUND_HALF_UP))' } },
    { exercise: { task: { en: 'Money in integer paise: write `to_paise(text)` ("199.99" → 19999, "5" → 500, "0.5" → 50) **without** float, and `rupees(paise)` → "₹199.99" (always 2 decimals).', hi: 'Integer paise mein paisa: `to_paise(text)` ("199.99" → 19999, "5" → 500, "0.5" → 50) **bina** float ke likho, aur `rupees(paise)` → "₹199.99" (hamesha 2 decimals).' }, starter: 'def to_paise(text):\n    pass\n\ndef rupees(paise):\n    pass\n',
      test: c`import linecache
assert "float(" not in "".join(linecache.getlines("main.py"))
assert to_paise("199.99") == 19999 and to_paise("5") == 500 and to_paise("0.5") == 50 and to_paise("12.05") == 1205
assert rupees(19999) == "₹199.99" and rupees(500) == "₹5.00" and rupees(5) == "₹0.05"`, solution: 'def to_paise(text):\n    whole, _, frac = text.partition(".")\n    return int(whole) * 100 + int((frac + "00")[:2])\n\ndef rupees(paise):\n    return f"₹{paise // 100}.{paise % 100:02d}"' } },
    { exercise: { task: { en: 'Split a bill fairly: `split_bill(total_paise, people)` returns a list of shares in paise that add up **exactly** to the total, as equal as possible, with the extra paise given to the first people.', hi: 'Bill barabar baanto: `split_bill(total_paise, people)` paise mein hisson ki list lautaye jo **bilkul** total ke barabar jude, jitna ho sake barabar, extra paise pehle logon ko.' }, starter: 'def split_bill(total_paise, people):\n    pass\n',
      test: c`assert split_bill(1000, 3) == [334, 333, 333] and split_bill(100, 4) == [25, 25, 25, 25] and split_bill(5, 3) == [2, 2, 1] and sum(split_bill(99999, 7)) == 99999`, solution: 'def split_bill(total_paise, people):\n    share, extra = divmod(total_paise, people)\n    return [share + 1 if i < extra else share for i in range(people)]' } },
    { exercise: { task: { en: 'Write `harmonic(n)` returning the exact sum 1 + 1/2 + … + 1/n as a `Fraction`.', hi: '`harmonic(n)` likho jo sateek jod 1 + 1/2 + … + 1/n `Fraction` mein lautaye.' }, starter: 'from fractions import Fraction\n\ndef harmonic(n):\n    pass\n',
      test: c`from fractions import Fraction
assert harmonic(1) == 1 and harmonic(4) == Fraction(25, 12) and harmonic(10) == Fraction(7381, 2520) and isinstance(harmonic(3), Fraction)`, solution: 'from fractions import Fraction\n\ndef harmonic(n):\n    return sum((Fraction(1, k) for k in range(1, n + 1)), Fraction(0))' } },
    { exercise: { task: { en: 'Recipe scaling: write `scale(amounts, factor)` where amounts is a dict ingredient → text like "3/4" or "2", and factor is a Fraction. Return a dict with exact results as strings ("3/4" × 2/3 → "1/2").', hi: 'Recipe scaling: `scale(amounts, factor)` likho jahan amounts dict ingredient → "3/4" ya "2" jaisa text hai, aur factor Fraction hai. Sateek results strings mein dict lautao ("3/4" × 2/3 → "1/2").' }, starter: 'from fractions import Fraction\n\ndef scale(amounts, factor):\n    pass\n',
      test: c`from fractions import Fraction
assert scale({"flour": "3/4", "eggs": "2", "salt": "1/8"}, Fraction(2, 3)) == {"flour": "1/2", "eggs": "4/3", "salt": "1/12"}
assert scale({"rice": "1/2"}, Fraction(4)) == {"rice": "2"}`, solution: 'from fractions import Fraction\n\ndef scale(amounts, factor):\n    return {k: str(Fraction(v) * factor) for k, v in amounts.items()}' } },
    { exercise: { task: { en: 'Write `best_fraction(x, max_den)` returning `(numerator, denominator)` of the closest fraction to the float `x` with denominator ≤ `max_den`.', hi: '`best_fraction(x, max_den)` likho jo float `x` ke sabse paas, denominator ≤ `max_den` wale fraction ka `(numerator, denominator)` lautaye.' }, starter: 'from fractions import Fraction\n\ndef best_fraction(x, max_den):\n    pass\n',
      test: c`import math
assert best_fraction(math.pi, 10) == (22, 7) and best_fraction(math.pi, 1000) == (355, 113) and best_fraction(0.3333, 10) == (1, 3) and best_fraction(2.5, 5) == (5, 2)`, solution: 'from fractions import Fraction\n\ndef best_fraction(x, max_den):\n    f = Fraction(x).limit_denominator(max_den)\n    return f.numerator, f.denominator' } },
    { exercise: { task: { en: 'Write `quadratic_roots(a, b, c)` returning both roots of ax² + bx + c = 0 using `cmath.sqrt`, so it also works when the roots are complex. Return them rounded: `(complex(round(r.real, 3), round(r.imag, 3)), ...)` with the "+" root first.', hi: '`cmath.sqrt` se `quadratic_roots(a, b, c)` likho jo ax² + bx + c = 0 ke dono roots lautaye, taaki complex roots par bhi chale. Round karke lautao: `(complex(round(r.real, 3), round(r.imag, 3)), ...)`, "+" wala root pehle.' }, starter: 'import cmath\n\ndef quadratic_roots(a, b, c):\n    pass\n',
      test: c`assert quadratic_roots(1, -3, 2) == (2, 1) and quadratic_roots(1, 2, 5) == (complex(-1, 2), complex(-1, -2)) and quadratic_roots(1, 0, 1) == (1j, -1j)`, solution: 'import cmath\n\ndef quadratic_roots(a, b, c):\n    d = cmath.sqrt(b * b - 4 * a * c)\n    roots = ((-b + d) / (2 * a), (-b - d) / (2 * a))\n    return tuple(complex(round(r.real, 3), round(r.imag, 3)) for r in roots)' } },
    { exercise: { task: { en: 'AC circuit: the impedance of a resistor R in series with an inductor is `complex(R, X)`. Write `current(voltage, R, X)` returning `(magnitude, angle_degrees)` of I = V / Z (voltage is a real number), both rounded to 2. Use `cmath.polar` and `math.degrees`.', hi: 'AC circuit: resistor R aur inductor ke series ka impedance `complex(R, X)` hai. `current(voltage, R, X)` likho jo I = V / Z (voltage real number) ka `(magnitude, angle_degrees)` lautaye, dono 2 round. `cmath.polar` aur `math.degrees` use karo.' }, starter: 'import cmath\nimport math\n\ndef current(voltage, R, X):\n    pass\n',
      test: c`assert current(230, 30, 40) == (4.6, -53.13) and current(10, 10, 0) == (1.0, 0.0) and current(100, 0, 50) == (2.0, -90.0)`, solution: 'import cmath\nimport math\n\ndef current(voltage, R, X):\n    magnitude, angle = cmath.polar(voltage / complex(R, X))\n    return round(magnitude, 2), round(math.degrees(angle), 2)' } },
    { exercise: { task: { en: 'Write `digit_sum_factorial(n)`: the sum of the digits of n! (Python handles the huge number for you).', hi: '`digit_sum_factorial(n)` likho: n! ke digits ka jod (bade number ko Python khud sambhal leta hai).' }, starter: 'import math\n\ndef digit_sum_factorial(n):\n    pass\n',
      test: c`assert digit_sum_factorial(10) == 27 and digit_sum_factorial(100) == 648 and digit_sum_factorial(0) == 1`, solution: 'import math\n\ndef digit_sum_factorial(n):\n    return sum(int(d) for d in str(math.factorial(n)))' } },
    { exercise: { task: { en: 'Fast modular power **yourself**: write `power_mod(base, exp, mod)` using **square-and-multiply** (look at exp\'s bits: if the lowest bit is 1 multiply the result by base; square base; shift exp right). Don\'t use `pow` or `**`.', hi: 'Tez modular power **khud**: **square-and-multiply** se `power_mod(base, exp, mod)` likho (exp ke bits dekho: sabse neeche wala bit 1 ho to result ko base se guna; base ka square; exp ko right shift). `pow` ya `**` mat use karo.' }, starter: 'def power_mod(base, exp, mod):\n    pass\n',
      test: c`import linecache
src = "".join(linecache.getlines("main.py"))
assert "pow(" not in src and "**" not in src
assert power_mod(3, 200, 1000) == pow(3, 200, 1000) and power_mod(2, 10, 1000) == 24 and power_mod(5, 0, 7) == 1 and power_mod(123456789, 10**18, 10**9 + 7) == pow(123456789, 10**18, 10**9 + 7)`, solution: 'def power_mod(base, exp, mod):\n    result = 1\n    base %= mod\n    while exp > 0:\n        if exp & 1:\n            result = result * base % mod\n        base = base * base % mod\n        exp >>= 1\n    return result' } },
    { exercise: { task: { en: 'Toy RSA: given primes p = 61, q = 53, e = 17: compute n = p·q, φ = (p−1)(q−1), d = `pow(e, -1, φ)`. Write `encrypt(m)` = mᵉ mod n and `decrypt(c)` = cᵈ mod n using 3-argument `pow`. (Real RSA uses 2048-bit primes; never write your own crypto for production.)', hi: 'Khilona RSA: primes p = 61, q = 53, e = 17 diye hain: n = p·q, φ = (p−1)(q−1), d = `pow(e, -1, φ)` nikaalo. 3-argument `pow` se `encrypt(m)` = mᵉ mod n aur `decrypt(c)` = cᵈ mod n likho. (Asli RSA 2048-bit primes use karta hai; production ke liye apna crypto kabhi mat likho.)' }, starter: 'p, q, e = 61, 53, 17\n\ndef encrypt(m):\n    pass\n\ndef decrypt(c):\n    pass\n',
      test: c`assert n == 3233 and d == 2753
assert encrypt(65) == 2790 and decrypt(2790) == 65 and all(decrypt(encrypt(m)) == m for m in range(0, 3233, 97))`, solution: 'p, q, e = 61, 53, 17\nn = p * q\nphi = (p - 1) * (q - 1)\nd = pow(e, -1, phi)\n\ndef encrypt(m):\n    return pow(m, e, n)\n\ndef decrypt(c):\n    return pow(c, d, n)' } },
    { exercise: { task: { en: 'Integer division like C/Java: write `c_div(a, b)` and `c_mod(a, b)` that round **towards zero** (c_div(-7, 2) = -3, c_mod(-7, 2) = -1) using only ints (no float division), so that `c_div(a, b) * b + c_mod(a, b) == a`.', hi: 'C/Java jaisa integer division: `c_div(a, b)` aur `c_mod(a, b)` likho jo **zero ki taraf** round karein (c_div(-7, 2) = -3, c_mod(-7, 2) = -1), sirf ints se (float division nahi), taaki `c_div(a, b) * b + c_mod(a, b) == a`.' }, starter: 'def c_div(a, b):\n    pass\n\ndef c_mod(a, b):\n    pass\n',
      test: c`import linecache
src = "".join(l for l in linecache.getlines("main.py") if "def " not in l)
assert "/ " not in src.replace("//", "") and "fmod" not in src
for a, b, q in [(-7, 2, -3), (7, 2, 3), (7, -2, -3), (-7, -2, 3), (6, 3, 2), (-6, 3, -2)]:
    assert c_div(a, b) == q and c_div(a, b) * b + c_mod(a, b) == a`, solution: 'def c_div(a, b):\n    q = abs(a) // abs(b)\n    return q if (a < 0) == (b < 0) else -q\n\ndef c_mod(a, b):\n    return a - c_div(a, b) * b' } },
    { exercise: { task: { en: 'Clean sensor readings: write `clean_readings(values)` that removes `nan` values and replaces `inf`/`-inf` with the largest/smallest **finite** value in the list, and returns the list (keeping order). Use `math.isnan`/`math.isinf`.', hi: 'Sensor readings saaf karo: `clean_readings(values)` likho jo `nan` values hataye aur `inf`/`-inf` ko list ke sabse bade/chhote **finite** value se badle, aur list lautaye (kram wahi). `math.isnan`/`math.isinf` use karo.' }, starter: 'import math\n\ndef clean_readings(values):\n    pass\n',
      test: c`inf, nan = float("inf"), float("nan")
assert clean_readings([3.5, nan, inf, 1.0, -inf, 2.0]) == [3.5, 3.5, 1.0, 1.0, 2.0] and clean_readings([nan, nan]) == [] and clean_readings([1.0]) == [1.0]`, solution: 'import math\n\ndef clean_readings(values):\n    finite = [v for v in values if math.isfinite(v)]\n    out = []\n    for v in values:\n        if math.isnan(v):\n            continue\n        if math.isinf(v):\n            v = max(finite) if v > 0 else min(finite)\n        out.append(v)\n    return out' } },
  ],
};
