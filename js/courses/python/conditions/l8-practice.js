// Python › Making decisions › 8. Problem-solving practice with conditions. Original lesson written for CodeSeekho.
const c = String.raw;

export default {
  id: 'conditions-practice',
  title: { en: 'Practice problems: thinking with conditions', hi: 'Practice problems: conditions se sochna' },
  blocks: [
    { en: `You now know every tool for making decisions: comparisons, \`if\`, \`else\`, \`elif\`, nesting, \`and\`/\`or\`/\`not\`, truthiness and conditional expressions. This lesson is about **using them to solve problems**, the way exams, interviews and sites like LeetCode ask.

A reliable way to solve any condition problem:

1. **Read the rules carefully** and write down every case, including the boundaries ("40 or more" includes 40).
2. **Make a small table of examples** with the answer you expect, including tricky ones (0, negative numbers, equal values).
3. **Decide the structure**: independent checks → separate \`if\`s; one answer out of many → \`if/elif/else\`; a second question that depends on the first → nesting or \`and\`.
4. **Order the checks** so the most specific or highest one comes first.
5. **Run your code on every example** from step 2.

The first two problems are solved step by step. Then it's your turn, with problems that get harder.`,
      hi: `Ab aap faisle lene ke saare tools jaante ho: comparisons, \`if\`, \`else\`, \`elif\`, nesting, \`and\`/\`or\`/\`not\`, truthiness aur conditional expressions. Ye lesson **inse problems solve karne** ke baare mein hai, jaise exams, interviews aur LeetCode jaisi sites poochhti hain.

Koi bhi condition wala problem solve karne ka pakka tareeka:

1. **Niyam dhyaan se padho** aur har case likho, seemaon (boundaries) ke saath ("40 ya zyada" mein 40 shaamil hai).
2. **Examples ki chhoti table banao** jisme expected jawab ho, tricky wale bhi (0, negative numbers, barabar values).
3. **Structure tay karo**: alag-alag checks → alag \`if\`; kai mein se ek jawab → \`if/elif/else\`; pehle par tika doosra sawaal → nesting ya \`and\`.
4. **Checks ka order** aisa rakho ki sabse khaas ya sabse upar wala pehle aaye.
5. **Step 2 ke har example par code chalao.**

Pehle do problems step-by-step solve kiye gaye hain. Phir aapki baari, badhte hue mushkil problems ke saath.` },

    { h: { en: 'Solved problem 1: leap year', hi: 'Solved problem 1: leap year' } },
    { en: `**Rules:** a year is a leap year if it is divisible by 4, **except** years divisible by 100, which are leap years **only if** they are also divisible by 400.

**Examples table:** 2024 → leap (÷4, not ÷100). 2023 → not leap. 1900 → not leap (÷100 but not ÷400). 2000 → leap (÷400).

**Structure:** the 400 rule overrides the 100 rule, which overrides the 4 rule, so check the **most specific rule first**.`,
      hi: `**Niyam:** saal leap year hai agar 4 se divide ho, **siwaay** 100 se divide hone wale saalon ke, jo leap year **sirf tab** hain jab 400 se bhi divide hon.

**Examples table:** 2024 → leap (÷4, ÷100 nahi). 2023 → leap nahi. 1900 → leap nahi (÷100 lekin ÷400 nahi). 2000 → leap (÷400).

**Structure:** 400 wala niyam 100 wale ko kaat-ta hai, jo 4 wale ko kaat-ta hai, isliye **sabse khaas niyam pehle** check karo.` },
    { title: { en: 'Leap year with elif', hi: 'elif se leap year' },
      code: c`year = 1900

if year % 400 == 0:
    print(year, "is a leap year")
elif year % 100 == 0:
    print(year, "is not a leap year")
elif year % 4 == 0:
    print(year, "is a leap year")
else:
    print(year, "is not a leap year")` },
    { how: { en: `- **Line 3** \`1900 % 400\` is 300, not 0 → False.
- **Line 5** \`1900 % 100\` is 0 → True → "not a leap year". The chain stops, so the ÷4 check never wrongly says "leap".
- For 2000: line 3 is True → leap. For 2024: lines 3 and 5 False, line 7 True → leap. For 2023: all False → else.
- The same rule in one line with \`and\`/\`or\`: \`year % 4 == 0 and (year % 100 != 0 or year % 400 == 0)\`.`,
      hi: `- **Line 3** \`1900 % 400\` 300 hai, 0 nahi → False.
- **Line 5** \`1900 % 100\` 0 hai → True → "not a leap year". Chain ruk jaati hai, isliye ÷4 wala check galti se "leap" nahi kehta.
- 2000 ke liye: line 3 True → leap. 2024: line 3 aur 5 False, line 7 True → leap. 2023: sab False → else.
- Yahi niyam \`and\`/\`or\` se ek line mein: \`year % 4 == 0 and (year % 100 != 0 or year % 400 == 0)\`.` } },

    { h: { en: 'Solved problem 2: what kind of triangle?', hi: 'Solved problem 2: kaunsa triangle?' } },
    { en: `**Rules:** three lengths make a triangle only if **each side is smaller than the sum of the other two**. If valid: all three equal → equilateral; exactly two equal → isosceles; all different → scalene.

**Structure:** validity is the first question; the type only matters for a valid triangle → check validity first, then an \`elif\` chain for the type.`,
      hi: `**Niyam:** teen lambaiyan tabhi triangle banati hain jab **har side baaki do ke jod se chhoti** ho. Valid ho to: teeno barabar → equilateral; bilkul do barabar → isosceles; sab alag → scalene.

**Structure:** valid hai ya nahi, ye pehla sawaal hai; type sirf valid triangle ke liye maayne rakhta hai → pehle validity, phir type ke liye \`elif\` chain.` },
    { title: { en: 'Triangle checker', hi: 'Triangle checker' },
      code: c`a, b, c = 5, 5, 8

if a + b <= c or a + c <= b or b + c <= a:
    print("Not a triangle")
elif a == b == c:
    print("Equilateral")
elif a == b or b == c or a == c:
    print("Isosceles")
else:
    print("Scalene")` },
    { how: { en: `- **Line 1** assigns three variables at once (tuple unpacking).
- **Line 3** checks the *opposite* of validity: if any side is **too long** (≥ the sum of the other two), it's not a triangle. 5 + 5 = 10 > 8, 5 + 8 > 5, 5 + 8 > 5 → all fine → False.
- **Line 5** \`5 == 5 == 8\` → False.
- **Line 7** \`a == b\` is True → "Isosceles". Try (3, 4, 5) → Scalene, (2, 2, 2) → Equilateral, (1, 2, 3) → Not a triangle.`,
      hi: `- **Line 1** ek saath teen variables assign karti hai (tuple unpacking).
- **Line 3** validity ka *ulta* check karti hai: koi bhi side **bahut lambi** (baaki do ke jod ke barabar ya zyada) ho to triangle nahi. 5 + 5 = 10 > 8, 5 + 8 > 5, 5 + 8 > 5 → sab theek → False.
- **Line 5** \`5 == 5 == 8\` → False.
- **Line 7** \`a == b\` True → "Isosceles". (3, 4, 5) → Scalene, (2, 2, 2) → Equilateral, (1, 2, 3) → Not a triangle try karo.` } },

    { h: { en: 'Your turn: warm-up problems', hi: 'Aapki baari: warm-up problems' } },
    { exercise: {
      task: { en: '**Leap year.** Print `Leap year` or `Not a leap year` for `year`.', hi: '**Leap year.** `year` ke liye `Leap year` ya `Not a leap year` print karo.' },
      starter: 'year = 2024\n',
      test: c`for y, leap in [(2024, True), (2023, False), (1900, False), (2000, True), (2100, False), (1996, True), (2400, True)]:
    want = "Leap year" if leap else "Not a leap year"
    assert rerun(year=y) == want, f"For year = {y} print {want}"`,
      solution: 'year = 2024\nif year % 4 == 0 and (year % 100 != 0 or year % 400 == 0):\n    print("Leap year")\nelse:\n    print("Not a leap year")',
    } },
    { exercise: {
      task: { en: '**Profit or loss.** Given `cost` and `selling` price, print `Profit: X`, `Loss: X` or `No profit, no loss`.', hi: '**Profit ya loss.** `cost` aur `selling` price se `Profit: X`, `Loss: X` ya `No profit, no loss` print karo.' },
      starter: 'cost = 500\nselling = 650\n',
      test: c`assert rerun(cost=500, selling=650) == "Profit: 150"
assert rerun(cost=500, selling=420) == "Loss: 80"
assert rerun(cost=500, selling=500) == "No profit, no loss"`,
      solution: 'cost = 500\nselling = 650\nif selling > cost:\n    print("Profit:", selling - cost)\nelif selling < cost:\n    print("Loss:", cost - selling)\nelse:\n    print("No profit, no loss")',
    } },
    { exercise: {
      task: { en: '**Vowel, consonant or other.** `ch` is one character. Print `Vowel`, `Consonant` (any other letter), or `Not a letter`.', hi: '**Vowel, consonant ya kuch aur.** `ch` ek character hai. `Vowel`, `Consonant` (koi aur letter), ya `Not a letter` print karo.' },
      starter: 'ch = "e"\n',
      test: c`for v, want in [("e", "Vowel"), ("A", "Vowel"), ("b", "Consonant"), ("Z", "Consonant"), ("5", "Not a letter"), ("#", "Not a letter")]:
    assert rerun(ch=v) == want, f"For ch = {v!r} print {want}"`,
      solution: 'ch = "e"\nif ch.lower() in "aeiou":\n    print("Vowel")\nelif ch.isalpha():\n    print("Consonant")\nelse:\n    print("Not a letter")',
    } },
    { exercise: {
      task: { en: '**Largest of three**, in one if/elif/else using `and` (no `max()`).', hi: '**Teen mein sabse bada**, `and` ke saath ek if/elif/else mein (`max()` nahi).' },
      starter: 'a = 8\nb = 21\nc = 13\n',
      test: c`import itertools, linecache
for vals in [(8, 21, 13), (4, 4, 4), (10, 10, 3), (-1, -5, -3)]:
    for a, b, c in itertools.permutations(vals):
        assert rerun(a=a, b=b, c=c) == str(max(vals)), f"For {a}, {b}, {c} print {max(vals)}"
assert "max(" not in "".join(linecache.getlines("main.py")), "Solve it without max()"`,
      solution: 'a = 8\nb = 21\nc = 13\nif a >= b and a >= c:\n    print(a)\nelif b >= a and b >= c:\n    print(b)\nelse:\n    print(c)',
    } },

    { h: { en: 'Your turn: real-life problems', hi: 'Aapki baari: real-life problems' } },
    { exercise: {
      task: { en: '**Triangle type.** Print `Not a triangle`, `Equilateral`, `Isosceles` or `Scalene` for sides `a`, `b`, `c`.', hi: '**Triangle type.** Sides `a`, `b`, `c` ke liye `Not a triangle`, `Equilateral`, `Isosceles` ya `Scalene` print karo.' },
      starter: 'a = 5\nb = 5\nc = 8\n',
      test: c`for sides, want in [((5, 5, 8), "Isosceles"), ((2, 2, 2), "Equilateral"), ((3, 4, 5), "Scalene"), ((1, 2, 3), "Not a triangle"), ((10, 1, 1), "Not a triangle"), ((5, 8, 5), "Isosceles")]:
    a, b, c = sides
    assert rerun(a=a, b=b, c=c) == want, f"For sides {sides} print {want}"`,
      solution: 'a = 5\nb = 5\nc = 8\nif a + b <= c or a + c <= b or b + c <= a:\n    print("Not a triangle")\nelif a == b == c:\n    print("Equilateral")\nelif a == b or b == c or a == c:\n    print("Isosceles")\nelse:\n    print("Scalene")',
    } },
    { exercise: {
      task: { en: '**Quadrant of a point.** For `(x, y)`, print `Quadrant 1`–`Quadrant 4`, `Origin` (0, 0), `X axis` (y is 0) or `Y axis` (x is 0).', hi: '**Point ka quadrant.** `(x, y)` ke liye `Quadrant 1`–`Quadrant 4`, `Origin` (0, 0), `X axis` (y 0 ho) ya `Y axis` (x 0 ho) print karo.' },
      starter: 'x = 3\ny = -2\n',
      test: c`for x, y, want in [(3, 2, "Quadrant 1"), (-3, 2, "Quadrant 2"), (-3, -2, "Quadrant 3"), (3, -2, "Quadrant 4"), (0, 0, "Origin"), (5, 0, "X axis"), (0, -4, "Y axis")]:
    assert rerun(x=x, y=y) == want, f"For ({x}, {y}) print {want}"`,
      solution: 'x = 3\ny = -2\nif x == 0 and y == 0:\n    print("Origin")\nelif y == 0:\n    print("X axis")\nelif x == 0:\n    print("Y axis")\nelif x > 0 and y > 0:\n    print("Quadrant 1")\nelif x < 0 and y > 0:\n    print("Quadrant 2")\nelif x < 0:\n    print("Quadrant 3")\nelse:\n    print("Quadrant 4")',
    } },
    { exercise: {
      task: { en: '**Movie ticket.** Base price 200. Children under 12 pay half. People 60+ pay 120. On `Tuesday` everyone gets 50 rupees off the price after that. Print the final price for `age` and `day`.', hi: '**Movie ticket.** Base price 200. 12 se kam bachche aadha dete hain. 60+ wale 120 dete hain. `Tuesday` ko us price par sabko 50 rupees ki chhoot. `age` aur `day` ke liye final price print karo.' },
      starter: 'age = 30\nday = "Tuesday"\n',
      test: c`for age, day, want in [(30, "Monday", 200), (30, "Tuesday", 150), (8, "Monday", 100), (8, "Tuesday", 50), (65, "Friday", 120), (65, "Tuesday", 70), (12, "Sunday", 200), (60, "Sunday", 120)]:
    assert rerun(age=age, day=day) == str(want), f"For age {age} on {day} the price is {want}"`,
      solution: 'age = 30\nday = "Tuesday"\nif age < 12:\n    price = 100\nelif age >= 60:\n    price = 120\nelse:\n    price = 200\nif day == "Tuesday":\n    price = price - 50\nprint(price)',
    } },
    { exercise: {
      task: { en: '**Marks validator.** If `marks` is not between 0 and 100, print `Invalid marks`. Otherwise print the grade (90+ A, 75+ B, 60+ C, 40+ D, else F).', hi: '**Marks validator.** `marks` 0 aur 100 ke beech na ho to `Invalid marks` print karo. Warna grade (90+ A, 75+ B, 60+ C, 40+ D, warna F).' },
      starter: 'marks = 105\n',
      test: c`for m, want in [(105, "Invalid marks"), (-1, "Invalid marks"), (100, "A"), (0, "F"), (76, "B"), (60, "C"), (45, "D")]:
    assert rerun(marks=m) == want, f"For marks = {m} print {want}"`,
      solution: 'marks = 105\nif marks < 0 or marks > 100:\n    print("Invalid marks")\nelif marks >= 90:\n    print("A")\nelif marks >= 75:\n    print("B")\nelif marks >= 60:\n    print("C")\nelif marks >= 40:\n    print("D")\nelse:\n    print("F")',
    } },
    { exercise: {
      task: { en: '**Password check.** Print `Too short` if `password` has fewer than 8 characters, `Same as username` if it equals `username` (ignoring capitals), otherwise `OK`. Check length first.', hi: '**Password check.** `password` mein 8 se kam characters hon to `Too short`, `username` ke barabar ho (capitals ignore karke) to `Same as username`, warna `OK` print karo. Pehle length check karo.' },
      starter: 'username = "manish"\npassword = "Manish12"\n',
      test: c`assert rerun(username="manish", password="abc") == "Too short"
assert rerun(username="manishkumar", password="ManishKumar") == "Same as username"
assert rerun(username="manish", password="Manish12") == "OK"
assert rerun(username="ravi", password="ravi") == "Too short"`,
      solution: 'username = "manish"\npassword = "Manish12"\nif len(password) < 8:\n    print("Too short")\nelif password.lower() == username.lower():\n    print("Same as username")\nelse:\n    print("OK")',
    } },
    { exercise: {
      task: { en: '**Income tax (simplified).** Tax on `income`: up to 3,00,000 → 0; 3,00,001–7,00,000 → 5% of the part above 3 lakh; above 7,00,000 → 20,000 + 10% of the part above 7 lakh. Print the tax as a whole number (use `//`).', hi: '**Income tax (saral).** `income` par tax: 3,00,000 tak → 0; 3,00,001–7,00,000 → 3 lakh se upar wale hisse ka 5%; 7,00,000 se upar → 20,000 + 7 lakh se upar wale hisse ka 10%. Tax poore number mein print karo (`//` use karo).' },
      starter: 'income = 900000\n',
      test: c`for inc, want in [(250000, 0), (300000, 0), (500000, 10000), (700000, 20000), (900000, 40000), (1200000, 70000)]:
    assert rerun(income=inc) == str(want), f"For income {inc} the tax is {want}"`,
      solution: 'income = 900000\nif income <= 300000:\n    tax = 0\nelif income <= 700000:\n    tax = (income - 300000) * 5 // 100\nelse:\n    tax = 20000 + (income - 700000) * 10 // 100\nprint(tax)',
    } },

    { h: { en: 'Interview-style problems (LeetCode)', hi: 'Interview-style problems (LeetCode)' } },
    { en: `These three are well-known problems from **LeetCode** (a site for coding-interview practice). On LeetCode you write them as a **function** (\`def\`); you'll learn functions soon. Here they use variables, so you can focus on the logic. After learning functions, try them on LeetCode too:

- [LeetCode 412: Fizz Buzz](https://leetcode.com/problems/fizz-buzz/)
- [LeetCode 2413: Smallest Even Multiple](https://leetcode.com/problems/smallest-even-multiple/)
- [LeetCode 2119: A Number After a Double Reversal](https://leetcode.com/problems/a-number-after-a-double-reversal/)

The problem statements below are written in our own words.`,
      hi: `Ye teeno **LeetCode** (coding-interview practice ki site) ke mashhoor problems hain. LeetCode par inhe **function** (\`def\`) ki tarah likhte hain; functions aap jald seekhoge. Yahan ye variables se hain, taaki aap logic par dhyaan do. Functions seekhne ke baad inhe LeetCode par bhi try karna:

- [LeetCode 412: Fizz Buzz](https://leetcode.com/problems/fizz-buzz/)
- [LeetCode 2413: Smallest Even Multiple](https://leetcode.com/problems/smallest-even-multiple/)
- [LeetCode 2119: A Number After a Double Reversal](https://leetcode.com/problems/a-number-after-a-double-reversal/)

Neeche problem statements humare apne shabdon mein hain.` },
    { exercise: {
      task: { en: '**FizzBuzz (one number).** For `n`: print `FizzBuzz` if it is divisible by both 3 and 5, `Fizz` if only by 3, `Buzz` if only by 5, otherwise the number itself.', hi: '**FizzBuzz (ek number).** `n` ke liye: 3 aur 5 dono se divide ho to `FizzBuzz`, sirf 3 se `Fizz`, sirf 5 se `Buzz`, warna number khud print karo.' },
      starter: 'n = 15\n',
      test: c`for n in range(1, 31):
    want = "FizzBuzz" if n % 15 == 0 else "Fizz" if n % 3 == 0 else "Buzz" if n % 5 == 0 else str(n)
    assert rerun(n=n) == want, f"For n = {n} print {want}"`,
      solution: 'n = 15\nif n % 3 == 0 and n % 5 == 0:\n    print("FizzBuzz")\nelif n % 3 == 0:\n    print("Fizz")\nelif n % 5 == 0:\n    print("Buzz")\nelse:\n    print(n)',
    } },
    { exercise: {
      task: { en: '**Smallest even multiple.** For a positive `n`, print the smallest positive number that is a multiple of both 2 and `n`.', hi: '**Sabse chhota even multiple.** Positive `n` ke liye wo sabse chhota positive number print karo jo 2 aur `n` dono ka multiple ho.' },
      starter: 'n = 5\n',
      test: c`for n in range(1, 40):
    want = n if n % 2 == 0 else 2 * n
    assert rerun(n=n) == str(want), f"For n = {n} print {want}"`,
      solution: 'n = 5\nif n % 2 == 0:\n    print(n)\nelse:\n    print(2 * n)',
    } },
    { exercise: {
      task: { en: '**Double reversal.** Reversing the digits of `num` twice gives back `num` unless trailing zeros get lost (e.g. 120 → 21 → 12). Print `True` if `num` comes back unchanged, otherwise `False`. Hint: think about the last digit, and about 0.', hi: '**Double reversal.** `num` ke digits do baar ulatne par wahi `num` milta hai, jab tak aakhri zero kho na jaayen (jaise 120 → 21 → 12). `num` waisa hi wapas aaye to `True`, warna `False` print karo. Hint: aakhri digit aur 0 ke baare mein socho.' },
      starter: 'num = 526\n',
      test: c`for n in [526, 1800, 0, 10, 7, 100, 12345, 120]:
    want = str(int(str(int(str(n)[::-1]))[::-1]) == n)
    assert rerun(num=n) == want, f"For num = {n} print {want}"`,
      solution: 'num = 526\nprint(num == 0 or num % 10 != 0)',
    } },

    { h: { en: 'Think about it: quick check', hi: 'Socho: jaldi check' } },
    { quiz: [
      { q: { en: 'Which years are leap years? Select all.', hi: 'Kaunse saal leap year hain? Sab chuno.' }, options: ['1900', '2000', '2024', '2100'], answer: [1, 2],
        why: { en: '1900 and 2100 are divisible by 100 but not by 400.', hi: '1900 aur 2100, 100 se divide hote hain lekin 400 se nahi.' } },
      { q: { en: 'Do the lengths 1, 2 and 3 make a triangle?', hi: 'Kya 1, 2 aur 3 lambaiyan triangle banati hain?' }, options: [{ en: 'Yes', hi: 'Haan' }, { en: 'No', hi: 'Nahi' }], answer: 1,
        why: { en: '1 + 2 = 3 is not greater than 3, so the sides lie flat.', hi: '1 + 2 = 3, 3 se bada nahi, isliye sides seedhi let jaati hain.' } },
      { q: { en: 'In FizzBuzz, why must the "divisible by both" check come first?', hi: 'FizzBuzz mein "dono se divide" wala check pehle kyun?' },
        options: [{ en: 'Otherwise 15 would stop at the "divisible by 3" branch and print Fizz', hi: 'Warna 15, "3 se divide" wali branch par ruk kar Fizz print karega' }, { en: 'Python requires it', hi: 'Python ye maangta hai' }, { en: 'It runs faster', hi: 'Ye tez chalta hai' }], answer: 0,
        why: { en: 'In an elif chain the first True branch wins.', hi: 'elif chain mein pehli True branch jeet-ti hai.' } },
      { q: { en: 'Which test values are most important for "marks between 0 and 100 inclusive"?', hi: '"marks 0 se 100 ke beech, dono shaamil" ke liye kaunsi test values sabse zaroori hain?' }, options: ['50 only', '-1, 0, 100, 101', '10, 20, 30', '1000'], answer: 1,
        why: { en: 'Bugs hide at the boundaries: just inside and just outside.', hi: 'Bugs seemaon par chhupte hain: theek andar aur theek bahar.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'n = 30\nif n % 3 == 0:\n    print("Fizz")\nelif n % 15 == 0:\n    print("FizzBuzz")', options: ['Fizz', 'FizzBuzz', 'Fizz\nFizzBuzz'], answer: 0, out: true,
        why: { en: 'This is the wrong order: 30 is caught by the % 3 check first.', hi: 'Ye galat order hai: 30 pehle % 3 wale check mein pakda jaata hai.' } },
    ] },
  ],
};
