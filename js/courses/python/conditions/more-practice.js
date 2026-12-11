// Python › Making decisions: extra coding practice for each lesson (easy → hard). Original exercises.
const c = String.raw;
const ex = (task, starter, test, solution) => ({ exercise: { task, starter, test, solution } });

export default {
  'booleans-comparisons': [
    ex({ en: 'Print whether `n` is **not equal** to 0.', hi: 'Print karo ki `n`, 0 ke **barabar nahi** hai ya nahi.' }, 'n = 5\n',
      c`assert rerun(n=5) == "True"
assert rerun(n=0) == "False"
assert rerun(n=-2) == "True"`, 'n = 5\nprint(n != 0)'),
    ex({ en: 'Print whether `price` is **at most** 500 (500 counts).', hi: 'Print karo ki `price` **zyada se zyada** 500 hai ya nahi (500 bhi chalega).' }, 'price = 450\n',
      c`assert rerun(price=450) == "True"
assert rerun(price=500) == "True"
assert rerun(price=501) == "False"`, 'price = 450\nprint(price <= 500)'),
    ex({ en: 'Print whether the two words `a` and `b` are the same **ignoring capitals**.', hi: 'Print karo ki do shabd `a` aur `b` **capitals ignore karke** same hain ya nahi.' }, 'a = "Python"\nb = "PYTHON"\n',
      c`assert rerun(a="Python", b="PYTHON") == "True"
assert rerun(a="Java", b="java ") == "False", "Spaces are not ignored here"
assert rerun(a="SQL", b="sql") == "True"`, 'a = "Python"\nb = "PYTHON"\nprint(a.lower() == b.lower())'),
    ex({ en: 'Print whether `word` comes **before** `"m"` in dictionary order (compare in lower case).', hi: 'Print karo ki `word` dictionary order mein `"m"` se **pehle** aata hai ya nahi (lower case mein compare karo).' }, 'word = "Kiwi"\n',
      c`assert rerun(word="Kiwi") == "True"
assert rerun(word="mango") == "False"
assert rerun(word="Apple") == "True"
assert rerun(word="zebra") == "False"`, 'word = "Kiwi"\nprint(word.lower() < "m")'),
    ex({ en: 'Print whether `x`, `y` and `z` are **all equal**, using one chained comparison.', hi: 'Ek chained comparison se print karo ki `x`, `y` aur `z` **teeno barabar** hain ya nahi.' }, 'x = 4\ny = 4\nz = 4\n',
      c`assert rerun(x=4, y=4, z=4) == "True"
assert rerun(x=4, y=4, z=5) == "False"
assert rerun(x=1, y=2, z=1) == "False"`, 'x = 4\ny = 4\nz = 4\nprint(x == y == z)'),
    ex({ en: 'Print whether the numbers `a`, `b`, `c` are in **strictly increasing** order.', hi: 'Print karo ki numbers `a`, `b`, `c` **badhte hue** (strictly increasing) order mein hain ya nahi.' }, 'a = 2\nb = 5\nc = 9\n',
      c`assert rerun(a=2, b=5, c=9) == "True"
assert rerun(a=2, b=2, c=9) == "False", "Equal values are not strictly increasing"
assert rerun(a=9, b=5, c=2) == "False"`, 'a = 2\nb = 5\nc = 9\nprint(a < b < c)'),
    ex({ en: '`text` is typed by a user. Print whether the number in it is **greater than 100**. Convert it first.', hi: '`text` user ne likha hai. Print karo ki usme likha number **100 se bada** hai ya nahi. Pehle convert karo.' }, 'text = "250"\n',
      c`assert rerun(text="250") == "True"
assert rerun(text="100") == "False"
assert rerun(text="99") == "False"
assert rerun(text="1000") == "True", "Compare as numbers: 1000 > 100"`, 'text = "250"\nprint(int(text) > 100)'),
  ],
  'if-statement': [
    ex({ en: 'If `n` is negative, print `Negative number`. Then always print `n` itself.', hi: '`n` negative ho to `Negative number` print karo. Phir hamesha `n` khud print karo.' }, 'n = -7\n',
      c`assert rerun(n=-7) == "Negative number\n-7"
assert rerun(n=3) == "3"
assert rerun(n=0) == "0"`, 'n = -7\nif n < 0:\n    print("Negative number")\nprint(n)'),
    ex({ en: 'If `n` is negative, make it positive (multiply by -1). Then print `n`. (This is how `abs()` works.)', hi: '`n` negative ho to use positive bana do (-1 se guna). Phir `n` print karo. (`abs()` aise hi kaam karta hai.)' }, 'n = -12\n',
      c`import linecache
for v in [-12, 5, 0, -1]:
    assert rerun(n=v) == str(abs(v)), f"For n = {v} print {abs(v)}"
assert "abs(" not in "".join(linecache.getlines("main.py")), "Use an if instead of abs()"`, 'n = -12\nif n < 0:\n    n = n * -1\nprint(n)'),
    ex({ en: 'If `email` does **not** contain `@`, print `Invalid email`.', hi: 'Agar `email` mein `@` **nahi** hai to `Invalid email` print karo.' }, 'email = "asha.example.com"\n',
      c`assert rerun(email="asha.example.com") == "Invalid email"
assert rerun(email="asha@example.com") == ""`, 'email = "asha.example.com"\nif "@" not in email:\n    print("Invalid email")'),
    ex({ en: 'A cab charges 50 rupees base. If `km` is more than 5, add 12 rupees for **every km above 5**. Print the fare.', hi: 'Cab ka base kiraya 50 rupees hai. `km` 5 se zyada ho to **5 se upar har km** ke 12 rupees jodo. Kiraya print karo.' }, 'km = 8\n',
      c`for k, want in [(8, 86), (5, 50), (2, 50), (6, 62), (15, 170)]:
    assert rerun(km=k) == str(want), f"For km = {k} the fare is {want}"`, 'km = 8\nfare = 50\nif km > 5:\n    fare = fare + (km - 5) * 12\nprint(fare)'),
    ex({ en: 'Print `Long password` if `password` has 12 or more characters, and **separately** print `Has a digit` if its last character is a digit.', hi: '`password` mein 12 ya zyada characters hon to `Long password` print karo, aur **alag se** agar aakhri character digit ho to `Has a digit` print karo.' }, 'password = "chaiwala2026"\n',
      c`assert rerun(password="chaiwala2026") == "Long password\nHas a digit"
assert rerun(password="abc1") == "Has a digit"
assert rerun(password="averyverylongpass") == "Long password"
assert rerun(password="short") == ""`, 'password = "chaiwala2026"\nif len(password) >= 12:\n    print("Long password")\nif password[-1].isdigit():\n    print("Has a digit")'),
    ex({ en: 'Marks are out of 50. If `marks` is out of range (less than 0 or more than 50), set it to 0. Then print the percentage as a whole number: `marks * 100 // 50`.', hi: 'Marks 50 mein se hain. `marks` range se bahar ho (0 se kam ya 50 se zyada) to use 0 kar do. Phir percentage poore number mein print karo: `marks * 100 // 50`.' }, 'marks = 37\n',
      c`for m, want in [(37, 74), (50, 100), (0, 0), (55, 0), (-4, 0)]:
    assert rerun(marks=m) == str(want), f"For marks = {m} print {want}"`, 'marks = 37\nif marks < 0:\n    marks = 0\nif marks > 50:\n    marks = 0\nprint(marks * 100 // 50)'),
  ],
  'if-else': [
    ex({ en: 'Print `Adult` if `age` ≥ 18, otherwise `Minor`.', hi: '`age` ≥ 18 ho to `Adult`, warna `Minor` print karo.' }, 'age = 21\n',
      c`assert rerun(age=21) == "Adult"
assert rerun(age=18) == "Adult"
assert rerun(age=17) == "Minor"`, 'age = 21\nif age >= 18:\n    print("Adult")\nelse:\n    print("Minor")'),
    ex({ en: 'Print `Divisible` if `a` is divisible by `b`, otherwise print the remainder like `Remainder: 3`.', hi: '`a`, `b` se divide ho to `Divisible`, warna remainder aise print karo: `Remainder: 3`.' }, 'a = 23\nb = 5\n',
      c`assert rerun(a=23, b=5) == "Remainder: 3"
assert rerun(a=20, b=5) == "Divisible"
assert rerun(a=7, b=10) == "Remainder: 7"`, 'a = 23\nb = 5\nif a % b == 0:\n    print("Divisible")\nelse:\n    print("Remainder:", a % b)'),
    ex({ en: 'Print `Upper` if the single character `ch` is a capital letter, otherwise `Not upper`.', hi: 'Akela character `ch` capital letter ho to `Upper`, warna `Not upper` print karo.' }, 'ch = "Q"\n',
      c`for v, want in [("Q", "Upper"), ("q", "Not upper"), ("5", "Not upper"), ("A", "Upper")]:
    assert rerun(ch=v) == want, f"For ch = {v!r} print {want}"`, 'ch = "Q"\nif ch.isupper():\n    print("Upper")\nelse:\n    print("Not upper")'),
    ex({ en: 'Overtime pay: if `hours` ≤ 40, pay is `hours * rate`. Otherwise the hours above 40 are paid at **double** rate. Print the pay.', hi: 'Overtime pay: `hours` ≤ 40 ho to pay `hours * rate`. Warna 40 se upar ke ghante **double** rate par. Pay print karo.' }, 'hours = 45\nrate = 200\n',
      c`for h, r, want in [(45, 200, 10000), (40, 200, 8000), (10, 150, 1500), (50, 100, 6000)]:
    assert rerun(hours=h, rate=r) == str(want), f"For {h} hours at {r} the pay is {want}"`, 'hours = 45\nrate = 200\nif hours <= 40:\n    pay = hours * rate\nelse:\n    pay = 40 * rate + (hours - 40) * rate * 2\nprint(pay)'),
    ex({ en: 'Print the **absolute difference** of `a` and `b` (always ≥ 0) using if/else, without `abs()`.', hi: '`a` aur `b` ka **absolute difference** (hamesha ≥ 0) if/else se print karo, `abs()` ke bina.' }, 'a = 4\nb = 19\n',
      c`import linecache
for a, b in [(4, 19), (19, 4), (7, 7), (-3, 5)]:
    assert rerun(a=a, b=b) == str(abs(a - b)), f"For a={a}, b={b} print {abs(a - b)}"
assert "abs(" not in "".join(linecache.getlines("main.py")), "Use if/else instead of abs()"`, 'a = 4\nb = 19\nif a > b:\n    print(a - b)\nelse:\n    print(b - a)'),
    ex({ en: '`code` is a PIN typed as text. Print `Valid PIN` if it has exactly 4 characters **and** they are all digits, otherwise `Invalid PIN`.', hi: '`code` text mein likha PIN hai. Agar usme bilkul 4 characters hon **aur** sab digits hon to `Valid PIN`, warna `Invalid PIN` print karo.' }, 'code = "4821"\n',
      c`for v, want in [("4821", "Valid PIN"), ("482", "Invalid PIN"), ("48a1", "Invalid PIN"), ("48211", "Invalid PIN"), ("0000", "Valid PIN")]:
    assert rerun(code=v) == want, f"For code = {v!r} print {want}"`, 'code = "4821"\nif len(code) == 4 and code.isdigit():\n    print("Valid PIN")\nelse:\n    print("Invalid PIN")'),
    ex({ en: 'A shop rounds every bill **up** to the next multiple of 10 (exact multiples stay the same). Print the rounded bill for `bill`.', hi: 'Dukaan har bill ko agle 10 ke multiple tak **upar** round karti hai (pehle se multiple ho to wahi rahe). `bill` ka rounded bill print karo.' }, 'bill = 243\n',
      c`for b, want in [(243, 250), (250, 250), (1, 10), (999, 1000), (10, 10)]:
    assert rerun(bill=b) == str(want), f"For bill = {b} print {want}"`, 'bill = 243\nif bill % 10 == 0:\n    print(bill)\nelse:\n    print(bill + (10 - bill % 10))'),
  ],
  'elif-chains': [
    ex({ en: 'Print the size category of a T-shirt for `chest` (cm): below 90 → `S`, 90–99 → `M`, 100–109 → `L`, 110 and above → `XL`.', hi: '`chest` (cm) ke liye T-shirt size print karo: 90 se kam → `S`, 90–99 → `M`, 100–109 → `L`, 110 aur upar → `XL`.' }, 'chest = 96\n',
      c`for v, want in [(85, "S"), (90, "M"), (99, "M"), (100, "L"), (109, "L"), (110, "XL"), (130, "XL")]:
    assert rerun(chest=v) == want, f"For chest = {v} print {want}"`, 'chest = 96\nif chest < 90:\n    print("S")\nelif chest < 100:\n    print("M")\nelif chest < 110:\n    print("L")\nelse:\n    print("XL")'),
    ex({ en: 'Describe the weather for `temp` (°C): below 0 → `Freezing`, 0–14 → `Cold`, 15–24 → `Pleasant`, 25–34 → `Warm`, 35+ → `Hot`.', hi: '`temp` (°C) ke liye mausam batao: 0 se kam → `Freezing`, 0–14 → `Cold`, 15–24 → `Pleasant`, 25–34 → `Warm`, 35+ → `Hot`.' }, 'temp = 28\n',
      c`for v, want in [(-5, "Freezing"), (0, "Cold"), (14, "Cold"), (15, "Pleasant"), (24, "Pleasant"), (25, "Warm"), (34, "Warm"), (35, "Hot"), (46, "Hot")]:
    assert rerun(temp=v) == want, f"For temp = {v} print {want}"`, 'temp = 28\nif temp < 0:\n    print("Freezing")\nelif temp < 15:\n    print("Cold")\nelif temp < 25:\n    print("Pleasant")\nelif temp < 35:\n    print("Warm")\nelse:\n    print("Hot")'),
    ex({ en: 'Menu: `choice` 1 → `Tea: 10`, 2 → `Coffee: 20`, 3 → `Juice: 40`, anything else → `Invalid choice`.', hi: 'Menu: `choice` 1 → `Tea: 10`, 2 → `Coffee: 20`, 3 → `Juice: 40`, baaki kuch → `Invalid choice`.' }, 'choice = 2\n',
      c`for v, want in [(1, "Tea: 10"), (2, "Coffee: 20"), (3, "Juice: 40"), (0, "Invalid choice"), (7, "Invalid choice")]:
    assert rerun(choice=v) == want, f"For choice = {v} print {want}"`, 'choice = 2\nif choice == 1:\n    print("Tea: 10")\nelif choice == 2:\n    print("Coffee: 20")\nelif choice == 3:\n    print("Juice: 40")\nelse:\n    print("Invalid choice")'),
    ex({ en: 'Print the number of days in `month` (1–12) for a non-leap year, or `Invalid month`. Hint: group months with `in`.', hi: 'Non-leap year mein `month` (1–12) ke din print karo, ya `Invalid month`. Hint: `in` se mahine group karo.' }, 'month = 4\n',
      c`days = {1: 31, 2: 28, 3: 31, 4: 30, 5: 31, 6: 30, 7: 31, 8: 31, 9: 30, 10: 31, 11: 30, 12: 31}
for m in range(1, 13):
    assert rerun(month=m) == str(days[m]), f"For month = {m} print {days[m]}"
assert rerun(month=13) == "Invalid month"
assert rerun(month=0) == "Invalid month"`, 'month = 4\nif month == 2:\n    print(28)\nelif month in (4, 6, 9, 11):\n    print(30)\nelif 1 <= month <= 12:\n    print(31)\nelse:\n    print("Invalid month")'),
    ex({ en: 'Courier charges by `weight` (kg): up to 1 → 40, up to 5 → 40 + 25 per kg above 1, above 5 → 140 + 20 per kg above 5. Print the charge.', hi: 'Courier `weight` (kg) se charge karta hai: 1 tak → 40, 5 tak → 40 + 1 se upar har kg ke 25, 5 se upar → 140 + 5 se upar har kg ke 20. Charge print karo.' }, 'weight = 3\n',
      c`for w, want in [(1, 40), (0, 40), (3, 90), (5, 140), (6, 160), (10, 240)]:
    assert rerun(weight=w) == str(want), f"For weight = {w} print {want}"`, 'weight = 3\nif weight <= 1:\n    charge = 40\nelif weight <= 5:\n    charge = 40 + (weight - 1) * 25\nelse:\n    charge = 140 + (weight - 5) * 20\nprint(charge)'),
    ex({ en: 'Print the **ordinal** suffix for a date `n` (1–31): 1, 21, 31 → `st`; 2, 22 → `nd`; 3, 23 → `rd`; everything else (including 11, 12, 13) → `th`. Print it joined with the number, like `22nd`.', hi: '`n` (1–31) ke liye suffix lagao: 1, 21, 31 → `st`; 2, 22 → `nd`; 3, 23 → `rd`; baaki sab (11, 12, 13 bhi) → `th`. Number ke saath jod kar print karo, jaise `22nd`.' }, 'n = 22\n',
      c`def want(n):
    if 11 <= n <= 13:
        return f"{n}th"
    return f"{n}" + {1: "st", 2: "nd", 3: "rd"}.get(n % 10, "th")
for n in range(1, 32):
    assert rerun(n=n) == want(n), f"For n = {n} print {want(n)}"`, 'n = 22\nif 11 <= n <= 13:\n    suffix = "th"\nelif n % 10 == 1:\n    suffix = "st"\nelif n % 10 == 2:\n    suffix = "nd"\nelif n % 10 == 3:\n    suffix = "rd"\nelse:\n    suffix = "th"\nprint(str(n) + suffix)'),
    ex({ en: 'Compare two cricket scores `a` and `b`: print `Team A wins by X runs`, `Team B wins by X runs`, or `Match tied`.', hi: 'Do cricket scores `a` aur `b` compare karo: `Team A wins by X runs`, `Team B wins by X runs`, ya `Match tied` print karo.' }, 'a = 287\nb = 251\n',
      c`assert rerun(a=287, b=251) == "Team A wins by 36 runs"
assert rerun(a=200, b=213) == "Team B wins by 13 runs"
assert rerun(a=180, b=180) == "Match tied"`, 'a = 287\nb = 251\nif a > b:\n    print("Team A wins by", a - b, "runs")\nelif b > a:\n    print("Team B wins by", b - a, "runs")\nelse:\n    print("Match tied")'),
  ],
  'nested-if': [
    ex({ en: 'If `n` is even, print `even` and then, inside, print `big even` when n > 100. If odd, print `odd`.', hi: '`n` even ho to `even` print karo aur andar n > 100 ho to `big even` bhi. Odd ho to `odd`.' }, 'n = 150\n',
      c`assert rerun(n=150) == "even\nbig even"
assert rerun(n=8) == "even"
assert rerun(n=7) == "odd"
assert rerun(n=101) == "odd"`, 'n = 150\nif n % 2 == 0:\n    print("even")\n    if n > 100:\n        print("big even")\nelse:\n    print("odd")'),
    ex({ en: 'Train ticket: if `has_ticket`, then print `Board the train` when `seat_free` is True, otherwise `Wait for the next train`. Without a ticket print `Buy a ticket first`.', hi: 'Train ticket: `has_ticket` ho to `seat_free` True par `Board the train`, warna `Wait for the next train`. Ticket na ho to `Buy a ticket first`.' }, 'has_ticket = True\nseat_free = False\n',
      c`assert rerun(has_ticket=True, seat_free=True) == "Board the train"
assert rerun(has_ticket=True, seat_free=False) == "Wait for the next train"
assert rerun(has_ticket=False, seat_free=True) == "Buy a ticket first"`, 'has_ticket = True\nseat_free = False\nif has_ticket:\n    if seat_free:\n        print("Board the train")\n    else:\n        print("Wait for the next train")\nelse:\n    print("Buy a ticket first")'),
    ex({ en: 'Loan check: if `age` is 21–60, then if `salary` ≥ 25000 print `Approved`, else `Salary too low`. Outside that age print `Age not eligible`.', hi: 'Loan check: `age` 21–60 ho to `salary` ≥ 25000 par `Approved`, warna `Salary too low`. Us umar ke bahar `Age not eligible`.' }, 'age = 30\nsalary = 40000\n',
      c`assert rerun(age=30, salary=40000) == "Approved"
assert rerun(age=30, salary=20000) == "Salary too low"
assert rerun(age=20, salary=90000) == "Age not eligible"
assert rerun(age=61, salary=90000) == "Age not eligible"
assert rerun(age=21, salary=25000) == "Approved"`, 'age = 30\nsalary = 40000\nif 21 <= age <= 60:\n    if salary >= 25000:\n        print("Approved")\n    else:\n        print("Salary too low")\nelse:\n    print("Age not eligible")'),
    ex({ en: 'Grade with a check: if `marks` is between 0 and 100, print `Pass` (≥ 40) or `Fail`, and inside the Pass branch also print `Distinction` when marks ≥ 75. Otherwise print `Invalid`.', hi: 'Check ke saath grade: `marks` 0 se 100 ke beech ho to `Pass` (≥ 40) ya `Fail` print karo, aur Pass branch ke andar marks ≥ 75 par `Distinction` bhi. Warna `Invalid`.' }, 'marks = 80\n',
      c`assert rerun(marks=80) == "Pass\nDistinction"
assert rerun(marks=50) == "Pass"
assert rerun(marks=30) == "Fail"
assert rerun(marks=101) == "Invalid"
assert rerun(marks=-5) == "Invalid"`, 'marks = 80\nif 0 <= marks <= 100:\n    if marks >= 40:\n        print("Pass")\n        if marks >= 75:\n            print("Distinction")\n    else:\n        print("Fail")\nelse:\n    print("Invalid")'),
    ex({ en: 'Print the **smallest** of `a`, `b` and `c` using nested ifs (no `min()`).', hi: 'Nested ifs se `a`, `b` aur `c` mein **sabse chhota** print karo (`min()` nahi).' }, 'a = 14\nb = 9\nc = 27\n',
      c`import itertools, linecache
for vals in [(14, 9, 27), (3, 3, 3), (5, 1, 1), (-2, 0, -8)]:
    for a, b, c in itertools.permutations(vals):
        assert rerun(a=a, b=b, c=c) == str(min(vals)), f"For {a}, {b}, {c} print {min(vals)}"
assert "min(" not in "".join(linecache.getlines("main.py")), "Use if statements instead of min()"`, 'a = 14\nb = 9\nc = 27\nif a <= b:\n    if a <= c:\n        print(a)\n    else:\n        print(c)\nelse:\n    if b <= c:\n        print(b)\n    else:\n        print(c)'),
    ex({ en: 'Online order: if `in_stock`, then print `Free delivery` if `amount` ≥ 499 else `Delivery: 40`; then (still inside) print `Order placed`. If not in stock print `Out of stock`.', hi: 'Online order: `in_stock` ho to `amount` ≥ 499 par `Free delivery` warna `Delivery: 40`; phir (andar hi) `Order placed` print karo. Stock na ho to `Out of stock`.' }, 'in_stock = True\namount = 650\n',
      c`assert rerun(in_stock=True, amount=650) == "Free delivery\nOrder placed"
assert rerun(in_stock=True, amount=300) == "Delivery: 40\nOrder placed"
assert rerun(in_stock=False, amount=650) == "Out of stock"`, 'in_stock = True\namount = 650\nif in_stock:\n    if amount >= 499:\n        print("Free delivery")\n    else:\n        print("Delivery: 40")\n    print("Order placed")\nelse:\n    print("Out of stock")'),
    ex({ en: 'Second-largest of three **different** numbers `a`, `b`, `c` (no `sorted()`, `max()` or `min()`).', hi: 'Teen **alag** numbers `a`, `b`, `c` mein **doosra sabse bada** print karo (`sorted()`, `max()` ya `min()` nahi).' }, 'a = 12\nb = 40\nc = 25\n',
      c`import itertools, linecache
for vals in [(12, 40, 25), (1, 2, 3), (-5, 0, 5), (100, 7, 50)]:
    for a, b, c in itertools.permutations(vals):
        want = sorted(vals)[1]
        assert rerun(a=a, b=b, c=c) == str(want), f"For {a}, {b}, {c} print {want}"
src = "".join(linecache.getlines("main.py"))
assert not any(f in src for f in ("sorted(", "max(", "min(")), "Solve it with if statements only"`, 'a = 12\nb = 40\nc = 25\nif a > b:\n    if b > c:\n        print(b)\n    elif a > c:\n        print(c)\n    else:\n        print(a)\nelse:\n    if a > c:\n        print(a)\n    elif b > c:\n        print(c)\n    else:\n        print(b)'),
    ex({ en: 'Exam hall: if `has_admit_card`, then if `time` (minutes after start) ≤ 15 print `Enter`, else `Too late`. Without an admit card print `Go to the help desk`.', hi: 'Exam hall: `has_admit_card` ho to `time` (start ke baad minute) ≤ 15 par `Enter`, warna `Too late`. Admit card na ho to `Go to the help desk`.' }, 'has_admit_card = True\ntime = 10\n',
      c`assert rerun(has_admit_card=True, time=10) == "Enter"
assert rerun(has_admit_card=True, time=15) == "Enter"
assert rerun(has_admit_card=True, time=16) == "Too late"
assert rerun(has_admit_card=False, time=0) == "Go to the help desk"`, 'has_admit_card = True\ntime = 10\nif has_admit_card:\n    if time <= 15:\n        print("Enter")\n    else:\n        print("Too late")\nelse:\n    print("Go to the help desk")'),
    ex({ en: 'Rewrite as a **flat** if/elif/else using `and` (no nesting): `Both` if `a` and `b` are both positive, `Only a`, `Only b`, or `Neither`.', hi: '`and` se **flat** if/elif/else likho (nesting nahi): `a` aur `b` dono positive ho to `Both`, `Only a`, `Only b`, ya `Neither`.' }, 'a = 3\nb = -1\n',
      c`for a, b, want in [(3, 4, "Both"), (3, -1, "Only a"), (-3, 1, "Only b"), (0, 0, "Neither"), (-1, -1, "Neither")]:
    assert rerun(a=a, b=b) == want, f"For a={a}, b={b} print {want}"`, 'a = 3\nb = -1\nif a > 0 and b > 0:\n    print("Both")\nelif a > 0:\n    print("Only a")\nelif b > 0:\n    print("Only b")\nelse:\n    print("Neither")'),
  ],
  'logical-operators': [
    ex({ en: 'Print `Valid` if `n` is between 1 and 100 (inclusive) **and** even, otherwise `Invalid`.', hi: '`n` 1 se 100 ke beech (dono shaamil) **aur** even ho to `Valid`, warna `Invalid` print karo.' }, 'n = 42\n',
      c`for v, want in [(42, "Valid"), (100, "Valid"), (2, "Valid"), (43, "Invalid"), (0, "Invalid"), (102, "Invalid")]:
    assert rerun(n=v) == want, f"For n = {v} print {want}"`, 'n = 42\nif 1 <= n <= 100 and n % 2 == 0:\n    print("Valid")\nelse:\n    print("Invalid")'),
    ex({ en: 'Print `Discount` if the customer is a `student` **or** a `senior`, **and** the `day` is not `Sunday`. Otherwise `No discount`.', hi: 'Customer `student` **ya** `senior` ho, **aur** `day` `Sunday` na ho to `Discount`, warna `No discount` print karo.' }, 'student = True\nsenior = False\nday = "Monday"\n',
      c`assert rerun(student=True, senior=False, day="Monday") == "Discount"
assert rerun(student=False, senior=True, day="Friday") == "Discount"
assert rerun(student=True, senior=False, day="Sunday") == "No discount"
assert rerun(student=False, senior=False, day="Monday") == "No discount"`, 'student = True\nsenior = False\nday = "Monday"\nif (student or senior) and day != "Sunday":\n    print("Discount")\nelse:\n    print("No discount")'),
    ex({ en: 'Print `Vowel` if `ch` is a vowel (any case) using `or`/`==` **or** `in`, else `Consonant`. Assume `ch` is a letter.', hi: '`ch` vowel ho (kisi bhi case mein) to `Vowel`, warna `Consonant` print karo. Maan lo `ch` letter hai.' }, 'ch = "I"\n',
      c`for v, want in [("I", "Vowel"), ("o", "Vowel"), ("b", "Consonant"), ("Y", "Consonant")]:
    assert rerun(ch=v) == want, f"For ch = {v!r} print {want}"`, 'ch = "I"\nif ch.lower() in "aeiou":\n    print("Vowel")\nelse:\n    print("Consonant")'),
    ex({ en: 'A username is valid if it is 4–15 characters long, starts with a letter, and has no spaces. Print `Valid username` or `Invalid username`.', hi: 'Username valid hai agar 4–15 characters lamba ho, letter se shuru ho, aur usme space na ho. `Valid username` ya `Invalid username` print karo.' }, 'username = "manish_ds"\n',
      c`for v, want in [("manish_ds", "Valid username"), ("abc", "Invalid username"), ("9lives", "Invalid username"), ("raj kumar", "Invalid username"), ("a" * 16, "Invalid username"), ("Asha", "Valid username")]:
    assert rerun(username=v) == want, f"For {v!r} print {want}"`, 'username = "manish_ds"\nif 4 <= len(username) <= 15 and username[0].isalpha() and " " not in username:\n    print("Valid username")\nelse:\n    print("Invalid username")'),
    ex({ en: 'Using **only** `not` and `or` (no `and`), print `In range` when `x` is between 10 and 20 inclusive, else `Out of range`. Hint: De Morgan.', hi: '**Sirf** `not` aur `or` se (`and` nahi), `x` 10 se 20 ke beech (dono shaamil) ho to `In range`, warna `Out of range` print karo. Hint: De Morgan.' }, 'x = 15\n',
      c`import linecache
for v, want in [(15, "In range"), (10, "In range"), (20, "In range"), (9, "Out of range"), (21, "Out of range")]:
    assert rerun(x=v) == want, f"For x = {v} print {want}"
assert " and " not in "".join(linecache.getlines("main.py")), "Don't use and"`, 'x = 15\nif not (x < 10 or x > 20):\n    print("In range")\nelse:\n    print("Out of range")'),
    ex({ en: 'Print `XOR` if **exactly one** of `a` and `b` is True, otherwise `Not XOR`.', hi: '`a` aur `b` mein se **bilkul ek** True ho to `XOR`, warna `Not XOR` print karo.' }, 'a = True\nb = False\n',
      c`for a, b, want in [(True, False, "XOR"), (False, True, "XOR"), (True, True, "Not XOR"), (False, False, "Not XOR")]:
    assert rerun(a=a, b=b) == want, f"For a={a}, b={b} print {want}"`, 'a = True\nb = False\nif (a or b) and not (a and b):\n    print("XOR")\nelse:\n    print("Not XOR")'),
    ex({ en: 'Safe average: print `Average: X` (as `total / count`) only if `count` is not 0 **and** the average is above 50, else print `Skip`. Must not crash when `count` is 0.', hi: 'Safe average: `count` 0 na ho **aur** average 50 se upar ho tabhi `Average: X` (`total / count`) print karo, warna `Skip`. `count` 0 ho to crash nahi hona chahiye.' }, 'total = 300\ncount = 4\n',
      c`assert rerun(total=300, count=4) == "Average: 75.0"
assert rerun(total=300, count=0) == "Skip"
assert rerun(total=100, count=4) == "Skip"`, 'total = 300\ncount = 4\nif count != 0 and total / count > 50:\n    print("Average:", total / count)\nelse:\n    print("Skip")'),
    ex({ en: 'Rewrite with De Morgan so there is **no `not` in front of a bracket**: `if not (age >= 18 and has_id): print("Denied") else: print("Allowed")`.', hi: 'De Morgan se dobara likho taaki **bracket ke aage `not` na ho**: `if not (age >= 18 and has_id): print("Denied") else: print("Allowed")`.' }, 'age = 20\nhas_id = True\nif not (age >= 18 and has_id):\n    print("Denied")\nelse:\n    print("Allowed")\n',
      c`import linecache
for a, h, want in [(20, True, "Allowed"), (20, False, "Denied"), (16, True, "Denied"), (16, False, "Denied")]:
    assert rerun(age=a, has_id=h) == want, f"For age={a}, has_id={h} print {want}"
assert "not (" not in "".join(linecache.getlines("main.py")), "Remove the not (...) by applying De Morgan"`, 'age = 20\nhas_id = True\nif age < 18 or not has_id:\n    print("Denied")\nelse:\n    print("Allowed")'),
  ],
  'truthy-ternary': [
    ex({ en: 'Print `Empty` if `text` is an empty string, otherwise `Not empty`. Use truthiness.', hi: '`text` khaali string ho to `Empty`, warna `Not empty` print karo. Truthiness use karo.' }, 'text = ""\n',
      c`assert rerun(text="") == "Empty"
assert rerun(text=" ") == "Not empty"
assert rerun(text="hi") == "Not empty"`, 'text = ""\nif not text:\n    print("Empty")\nelse:\n    print("Not empty")'),
    ex({ en: 'Print the result of `bool(value)` for the given `value`.', hi: 'Di gayi `value` ke liye `bool(value)` ka result print karo.' }, 'value = "0"\n',
      c`for v in ["0", "", 0, 3, [], [0], None]:
    assert rerun(value=v) == str(bool(v)), f"For value = {v!r} print {bool(v)}"`, 'value = "0"\nprint(bool(value))'),
    ex({ en: 'With one conditional expression, print `even` or `odd` for `n`.', hi: 'Ek conditional expression se `n` ke liye `even` ya `odd` print karo.' }, 'n = 11\n',
      c`for v in [11, 4, 0, -3]:
    want = "even" if v % 2 == 0 else "odd"
    assert rerun(n=v) == want, f"For n = {v} print {want}"`, 'n = 11\nprint("even" if n % 2 == 0 else "odd")'),
    ex({ en: 'Store the larger of `a` and `b` in `big` with a conditional expression, then print `big`.', hi: 'Conditional expression se `a` aur `b` mein bada `big` mein rakho, phir `big` print karo.' }, 'a = 3\nb = 8\n',
      c`for a, b in [(3, 8), (8, 3), (5, 5)]:
    assert rerun(a=a, b=b) == str(max(a, b))`, 'a = 3\nb = 8\nbig = a if a > b else b\nprint(big)'),
    ex({ en: 'Print the absolute value of `n` with a conditional expression (no `abs()`).', hi: 'Conditional expression se `n` ka absolute value print karo (`abs()` nahi).' }, 'n = -9\n',
      c`import linecache
for v in [-9, 4, 0]:
    assert rerun(n=v) == str(abs(v))
assert "abs(" not in "".join(linecache.getlines("main.py"))`, 'n = -9\nprint(n if n >= 0 else -n)'),
    ex({ en: '`nickname` may be empty. Print `Hi, <nickname>` or, if it is empty, `Hi, <name>` using `or`.', hi: '`nickname` khaali ho sakta hai. `or` se `Hi, <nickname>` print karo, aur khaali ho to `Hi, <name>`.' }, 'name = "Manish"\nnickname = ""\n',
      c`assert rerun(name="Manish", nickname="") == "Hi, Manish"
assert rerun(name="Manish", nickname="Mani") == "Hi, Mani"`, 'name = "Manish"\nnickname = ""\nprint("Hi,", nickname or name)'),
    ex({ en: '`score` may be `None` (not attempted) or a number, including 0. Print `Not attempted` for None, otherwise `Score: X`. A score of 0 must print `Score: 0`.', hi: '`score` `None` (attempt nahi kiya) ya number ho sakta hai, 0 bhi. None par `Not attempted`, warna `Score: X` print karo. 0 score par `Score: 0` print hona chahiye.' }, 'score = 0\n',
      c`assert rerun(score=0) == "Score: 0"
assert rerun(score=None) == "Not attempted"
assert rerun(score=45) == "Score: 45"`, 'score = 0\nif score is None:\n    print("Not attempted")\nelse:\n    print("Score:", score)'),
    ex({ en: 'Print `1 file` or `N files` for `count` using a conditional expression inside an f-string, like `f"{count} ..."`.', hi: '`count` ke liye f-string ke andar conditional expression se `1 file` ya `N files` print karo, jaise `f"{count} ..."`.' }, 'count = 4\n',
      c`assert rerun(count=1) == "1 file"
assert rerun(count=4) == "4 files"
assert rerun(count=0) == "0 files"`, 'count = 4\nprint(f"{count} {\'file\' if count == 1 else \'files\'}")'),
    ex({ en: 'Using one chained conditional expression, print `positive`, `negative` or `zero` for `n`.', hi: 'Ek chained conditional expression se `n` ke liye `positive`, `negative` ya `zero` print karo.' }, 'n = -4\n',
      c`for v, want in [(-4, "negative"), (0, "zero"), (9, "positive")]:
    assert rerun(n=v) == want`, 'n = -4\nprint("positive" if n > 0 else "negative" if n < 0 else "zero")'),
  ],
  'conditions-practice': [
    ex({ en: '**Rock, paper, scissors.** `a` and `b` are each `rock`, `paper` or `scissors`. Print `A wins`, `B wins` or `Draw`.', hi: '**Rock, paper, scissors.** `a` aur `b` mein se har ek `rock`, `paper` ya `scissors` hai. `A wins`, `B wins` ya `Draw` print karo.' }, 'a = "rock"\nb = "scissors"\n',
      c`beats = {"rock": "scissors", "paper": "rock", "scissors": "paper"}
for a in beats:
    for b in beats:
        want = "Draw" if a == b else "A wins" if beats[a] == b else "B wins"
        assert rerun(a=a, b=b) == want, f"For a={a}, b={b} print {want}"`, 'a = "rock"\nb = "scissors"\nif a == b:\n    print("Draw")\nelif (a == "rock" and b == "scissors") or (a == "paper" and b == "rock") or (a == "scissors" and b == "paper"):\n    print("A wins")\nelse:\n    print("B wins")'),
    ex({ en: '**Next date.** Given `day`, `month` (non-leap year, valid date), print the next date as `D/M`. Example: 28/2 → `1/3`, 31/12 → `1/1`.', hi: '**Agli tareekh.** `day`, `month` (non-leap year, sahi date) se agli date `D/M` roop mein print karo. Example: 28/2 → `1/3`, 31/12 → `1/1`.' }, 'day = 28\nmonth = 2\n',
      c`import datetime
for d, m in [(28, 2), (31, 12), (30, 4), (15, 8), (31, 1), (30, 6), (31, 7)]:
    nxt = datetime.date(2023, m, d) + datetime.timedelta(days=1)
    want = f"{nxt.day}/{nxt.month}"
    assert rerun(day=d, month=m) == want, f"After {d}/{m} comes {want}"`, 'day = 28\nmonth = 2\nif month == 2:\n    last = 28\nelif month in (4, 6, 9, 11):\n    last = 30\nelse:\n    last = 31\nif day < last:\n    day = day + 1\nelse:\n    day = 1\n    if month == 12:\n        month = 1\n    else:\n        month = month + 1\nprint(f"{day}/{month}")'),
  ],
};
