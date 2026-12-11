// Python › Making decisions › 6. and, or, not. Original lesson written for CodeSeekho.
const c = String.raw;

export default {
  id: 'logical-operators',
  title: { en: 'Combining conditions: and, or, not', hi: 'Conditions jodna: and, or, not' },
  blocks: [
    { en: `Many decisions depend on **more than one fact**. "You can drive if you are 18 or older **and** you have a licence." "Entry is free if you are a child **or** a senior citizen." "Show the login button if the user is **not** logged in."

Python has three **logical operators** for this: **\`and\`**, **\`or\`** and **\`not\`**. They are written as English words, in small letters. In this lesson you'll learn their truth tables, the order in which Python applies them, **short-circuit evaluation**, a surprising fact (\`and\`/\`or\` don't always return True or False), and De Morgan's laws for flipping conditions.`,
      hi: `Kai faisle **ek se zyada baaton** par tike hote hain. "Aap drive kar sakte ho agar 18 ya zyada ho **aur** licence hai." "Entry free hai agar aap bachche ho **ya** senior citizen." "Login button dikhao agar user logged in **nahi** hai."

Iske liye Python mein teen **logical operators** hain: **\`and\`**, **\`or\`** aur **\`not\`**. Ye small letters mein English shabdon ki tarah likhe jaate hain. Is lesson mein seekhoge unki truth tables, Python unhe kis order mein lagata hai, **short-circuit evaluation**, ek hairaan karne wali baat (\`and\`/\`or\` hamesha True ya False nahi lautate), aur conditions ulatne ke liye De Morgan ke niyam.` },

    { h: { en: 'and: both must be True', hi: 'and: dono True hone chahiye' } },
    { en: `\`A and B\` is True **only when both** A and B are True. If even one is False, the whole thing is False.

| A | B | A and B |
|---|---|---|
| True | True | **True** |
| True | False | False |
| False | True | False |
| False | False | False |

Use \`and\` for "all of these requirements must be met".`,
      hi: `\`A and B\` **sirf tab** True hai jab A aur B **dono** True hon. Ek bhi False ho to poora False.

| A | B | A and B |
|---|---|---|
| True | True | **True** |
| True | False | False |
| False | True | False |
| False | False | False |

"Ye saari shartein poori honi chahiye" ke liye \`and\` use karo.` },
    { title: { en: 'Driving: age and licence', hi: 'Driving: umar aur licence' },
      code: c`age = 20
has_licence = False

print(age >= 18 and has_licence)

if age >= 18 and has_licence:
    print("You can drive")
else:
    print("You cannot drive yet")` },
    { how: { en: `- **Line 4** \`age >= 18\` is True, \`has_licence\` is False. True **and** False → \`False\`.
- **Line 6** the same condition decides the \`if\`. It is False, so the \`else\` runs: "You cannot drive yet".
- Set \`has_licence = True\` and both sides are True → "You can drive".`,
      hi: `- **Line 4** \`age >= 18\` True hai, \`has_licence\` False. True **and** False → \`False\`.
- **Line 6** wahi condition \`if\` tay karti hai. False hai, isliye \`else\` chalta hai: "You cannot drive yet".
- \`has_licence = True\` karo to dono taraf True → "You can drive".` } },
    { title: { en: 'Three requirements at once', hi: 'Ek saath teen shartein' },
      code: c`marks = 82
attendance = 90
fees_paid = True

if marks >= 75 and attendance >= 85 and fees_paid:
    print("Eligible for the scholarship")
else:
    print("Not eligible")` },
    { how: { en: `- You can chain as many \`and\`s as you need. All parts must be True.
- **Line 5** \`82 >= 75\` True, \`90 >= 85\` True, \`fees_paid\` True → True → "Eligible for the scholarship".
- Change any one value (say \`attendance = 80\`) and the answer becomes "Not eligible".`,
      hi: `- Jitne chahiye utne \`and\` jod sakte ho. Saare hisse True hone chahiye.
- **Line 5** \`82 >= 75\` True, \`90 >= 85\` True, \`fees_paid\` True → True → "Eligible for the scholarship".
- Koi ek value badlo (jaise \`attendance = 80\`) aur jawab "Not eligible" ho jaata hai.` } },

    { h: { en: 'or: at least one must be True', hi: 'or: kam se kam ek True ho' } },
    { en: `\`A or B\` is True when **at least one** of A and B is True. It's False only when both are False.

| A | B | A or B |
|---|---|---|
| True | True | True |
| True | False | True |
| False | True | True |
| False | False | **False** |

Use \`or\` for "any one of these is enough".`,
      hi: `\`A or B\` tab True hai jab A aur B mein se **kam se kam ek** True ho. Sirf tab False hai jab dono False hon.

| A | B | A or B |
|---|---|---|
| True | True | True |
| True | False | True |
| False | True | True |
| False | False | **False** |

"Inme se koi ek bhi kaafi hai" ke liye \`or\` use karo.` },
    { title: { en: 'Free entry for children or seniors', hi: 'Bachchon ya buzurgon ke liye free entry' },
      code: c`age = 67

if age < 5 or age >= 60:
    print("Free entry")
else:
    print("Ticket: 100 rupees")` },
    { how: { en: `- **Line 3** \`67 < 5\` False, \`67 >= 60\` True. False **or** True → True → "Free entry".
- For age 30, both parts are False → the else runs.
- Note: \`age < 5 or >= 60\` is **not** valid Python. Each side of \`or\` must be a complete condition: \`age < 5 or age >= 60\`.`,
      hi: `- **Line 3** \`67 < 5\` False, \`67 >= 60\` True. False **or** True → True → "Free entry".
- Umar 30 ho to dono hisse False → else chalta hai.
- Dhyaan: \`age < 5 or >= 60\` valid Python **nahi** hai. \`or\` ke dono taraf poori condition chahiye: \`age < 5 or age >= 60\`.` } },
    { title: { en: 'Weekend check', hi: 'Weekend check' },
      code: c`day = "Sunday"

if day == "Saturday" or day == "Sunday":
    print("Weekend!")
else:
    print("Working day")

# A shorter way to check against several values
if day in ("Saturday", "Sunday"):
    print("Still weekend")` },
    { how: { en: `- **Line 3** the second comparison is True → "Weekend!".
- A very common mistake is \`if day == "Saturday" or "Sunday":\`. That is always True, because the non-empty string \`"Sunday"\` on its own counts as True (you'll see why in the next lesson).
- **Line 9** \`in\` with a tuple of allowed values is shorter and avoids that mistake.`,
      hi: `- **Line 3** doosra comparison True hai → "Weekend!".
- Bahut aam galti hai \`if day == "Saturday" or "Sunday":\`. Ye hamesha True hai, kyunki akeli non-empty string \`"Sunday"\` True maani jaati hai (wajah agle lesson mein).
- **Line 9** allowed values ke tuple ke saath \`in\` chhota hai aur wo galti nahi hone deta.` } },

    { h: { en: 'not: flip True and False', hi: 'not: True aur False ulatna' } },
    { en: `\`not\` takes **one** value and flips it: \`not True\` is \`False\`, \`not False\` is \`True\`. It reads naturally with Boolean variables: \`if not is_logged_in:\`, \`if not has_paid:\`. For comparisons, \`not a == b\` works but \`a != b\` is clearer, and \`x not in items\` is preferred over \`not x in items\`.`,
      hi: `\`not\` **ek** value leta hai aur use ulat deta hai: \`not True\` \`False\` hai, \`not False\` \`True\`. Boolean variables ke saath ye natural padhta hai: \`if not is_logged_in:\`, \`if not has_paid:\`. Comparisons ke liye \`not a == b\` chalta hai lekin \`a != b\` zyada saaf hai, aur \`not x in items\` ki jagah \`x not in items\` behtar hai.` },
    { title: { en: 'Using not', hi: 'not use karna' },
      code: c`is_logged_in = False
banned_users = ["spam_bot", "troll42"]
user = "asha"

print(not True, not False)

if not is_logged_in:
    print("Please log in")

if user not in banned_users:
    print(user, "may post comments")` },
    { how: { en: `- **Line 5** prints \`False True\`.
- **Line 7** \`is_logged_in\` is False, \`not False\` is True → "Please log in".
- **Line 10** \`"asha" not in banned_users\` → True → "asha may post comments".`,
      hi: `- **Line 5** \`False True\` print karti hai.
- **Line 7** \`is_logged_in\` False hai, \`not False\` True → "Please log in".
- **Line 10** \`"asha" not in banned_users\` → True → "asha may post comments".` } },

    { h: { en: 'Which goes first? Precedence and brackets', hi: 'Pehle kaun? Precedence aur brackets' } },
    { en: `When a condition mixes operators, Python applies them in this order:

1. Arithmetic (\`+\`, \`*\`, \`%\`, ...)
2. Comparisons (\`<\`, \`==\`, \`in\`, \`is\`, ...)
3. **\`not\`**
4. **\`and\`**
5. **\`or\`**

So \`a or b and c\` means \`a or (b and c)\`, because \`and\` binds tighter than \`or\`, just like \`*\` before \`+\` in maths. When you mix \`and\` and \`or\`, **use brackets** to make your meaning clear, even when they're not strictly needed.`,
      hi: `Jab condition mein kai operators hon, Python unhe is order mein lagata hai:

1. Arithmetic (\`+\`, \`*\`, \`%\`, ...)
2. Comparisons (\`<\`, \`==\`, \`in\`, \`is\`, ...)
3. **\`not\`**
4. **\`and\`**
5. **\`or\`**

Isliye \`a or b and c\` ka matlab \`a or (b and c)\` hai, kyunki \`and\`, \`or\` se pehle lagta hai, bilkul maths mein \`+\` se pehle \`*\` ki tarah. Jab \`and\` aur \`or\` mix karo, to apna matlab saaf karne ke liye **brackets lagao**, chahe zaroori na bhi hon.` },
    { title: { en: 'Brackets change the meaning', hi: 'Brackets matlab badal dete hain' },
      code: c`is_member = False
age = 70
has_coupon = False

# and binds tighter: this means is_member or (age >= 60 and has_coupon)
print(is_member or age >= 60 and has_coupon)

# brackets first: (is_member or age >= 60) and has_coupon
print((is_member or age >= 60) and has_coupon)

print(not age > 60 and is_member)` },
    { how: { en: `- **Line 6** Python works out \`age >= 60 and has_coupon\` first → True and False → False. Then \`False or False\` → **False**.
- **Line 9** brackets first: \`False or True\` → True. Then \`True and False\` → **False**. Same answer here by coincidence; the next example uses values where the two lines give different answers.
- **Line 11** \`not\` applies first: \`not (70 > 60)\` → \`not True\` → False, then \`False and is_member\` → **False**.`,
      hi: `- **Line 6** Python pehle \`age >= 60 and has_coupon\` nikalta hai → True and False → False. Phir \`False or False\` → **False**.
- **Line 9** pehle brackets: \`False or True\` → True. Phir \`True and False\` → **False**. Yahan jawab sanyog se same hai; agla example aisi values leta hai jinme dono lines alag jawab deti hain.
- **Line 11** \`not\` pehle lagta hai: \`not (70 > 60)\` → \`not True\` → False, phir \`False and is_member\` → **False**.` } },
    { title: { en: 'Where precedence really matters', hi: 'Jahan precedence sach mein maayne rakhta hai' },
      code: c`is_member = True
age = 20
has_coupon = False

print(is_member or age >= 60 and has_coupon)
print((is_member or age >= 60) and has_coupon)` },
    { how: { en: `- **Line 5** = \`True or (False and False)\` = \`True or False\` → **True**.
- **Line 6** = \`(True or False) and False\` = \`True and False\` → **False**.
- Same words, different brackets, different answers. When in doubt, add brackets.`,
      hi: `- **Line 5** = \`True or (False and False)\` = \`True or False\` → **True**.
- **Line 6** = \`(True or False) and False\` = \`True and False\` → **False**.
- Shabd same, brackets alag, jawab alag. Shak ho to brackets lagao.` } },

    { h: { en: 'Short-circuit evaluation', hi: 'Short-circuit evaluation' } },
    { en: `Python is lazy in a useful way:

- In \`A and B\`, if **A is False**, the answer must be False, so Python **does not even look at B**.
- In \`A or B\`, if **A is True**, the answer must be True, so Python skips B.

This is called **short-circuit evaluation**, and it lets you write safe checks: put the "guard" first. \`b != 0 and a / b > 2\` never divides by zero, because when \`b\` is 0 the division is skipped.`,
      hi: `Python ek kaam ke tareeke se aalsi hai:

- \`A and B\` mein agar **A False hai**, to jawab False hi hoga, isliye Python **B ko dekhta bhi nahi**.
- \`A or B\` mein agar **A True hai**, to jawab True hi hoga, isliye Python B chhod deta hai.

Ise **short-circuit evaluation** kehte hain, aur isse safe checks likh sakte ho: "guard" pehle rakho. \`b != 0 and a / b > 2\` kabhi zero se bhaag nahi deta, kyunki \`b\` 0 ho to division chhoot jaata hai.` },
    { title: { en: 'A guard that prevents a crash', hi: 'Crash rokne wala guard' },
      code: c`a = 10
b = 0

if b != 0 and a / b > 2:
    print("Ratio is more than 2")
else:
    print("Cannot compute the ratio (or it is small)")

name = ""
if len(name) > 0 and name[0] == "A":
    print("Starts with A")
else:
    print("Empty name or does not start with A")` },
    { how: { en: `- **Line 4** \`b != 0\` is False, so Python **skips** \`a / b\`. Without the guard, \`10 / 0\` would crash with \`ZeroDivisionError\`.
- **Line 10** \`len(name) > 0\` is False for the empty string, so \`name[0]\` (which would raise \`IndexError\`) is never evaluated.
- Order matters: \`a / b > 2 and b != 0\` would crash, because the division comes first.`,
      hi: `- **Line 4** \`b != 0\` False hai, isliye Python \`a / b\` **chhod deta hai**. Guard ke bina \`10 / 0\` \`ZeroDivisionError\` se crash hota.
- **Line 10** khaali string ke liye \`len(name) > 0\` False hai, isliye \`name[0]\` (jo \`IndexError\` deta) kabhi chalta hi nahi.
- Order maayne rakhta hai: \`a / b > 2 and b != 0\` crash karega, kyunki division pehle aata hai.` } },
    { title: { en: 'Seeing which parts run', hi: 'Dekho kaunse hisse chalte hain' },
      code: c`def check(label, value):
    print("checking", label)
    return value

print(check("A", False) and check("B", True))
print("---")
print(check("A", True) or check("B", True))
print("---")
print(check("A", True) and check("B", False))` },
    { how: { en: `- \`check\` is a small function (you'll learn functions later) that prints its label and returns a value, so we can *see* what Python evaluates.
- **Line 5** A is False → \`and\` stops: only "checking A" appears, then False.
- **Line 7** A is True → \`or\` stops: only "checking A", then True.
- **Line 9** A is True, so \`and\` must look at B: both labels appear, result False.`,
      hi: `- \`check\` ek chhota function hai (functions baad mein seekhoge) jo apna label print karke value lautata hai, taaki hum *dekh* saken Python kya chalata hai.
- **Line 5** A False → \`and\` ruk jaata hai: sirf "checking A", phir False.
- **Line 7** A True → \`or\` ruk jaata hai: sirf "checking A", phir True.
- **Line 9** A True hai, isliye \`and\` ko B dekhna padta hai: dono labels, result False.` } },

    { h: { en: 'and / or return one of their operands', hi: 'and / or apne operands mein se ek lautate hain' } },
    { en: `Here is something that surprises many programmers: \`and\` and \`or\` **don't always return \`True\` or \`False\`**. They return **one of the two values** they were given:

- \`A or B\` returns **A if A is truthy**, otherwise B.
- \`A and B\` returns **A if A is falsy**, otherwise B.

("Truthy" means "counts as True", like a non-empty string or a non-zero number. The next lesson covers this fully.) A popular use: \`name = typed or "Guest"\` picks a default when the user typed nothing.`,
      hi: `Ek baat jo kai programmers ko hairaan karti hai: \`and\` aur \`or\` **hamesha \`True\` ya \`False\` nahi lautate**. Ye unhe di gayi **do values mein se ek** lautate hain:

- \`A or B\` lautata hai **A agar A truthy hai**, warna B.
- \`A and B\` lautata hai **A agar A falsy hai**, warna B.

("Truthy" matlab "True gina jaane wala", jaise non-empty string ya non-zero number. Agla lesson ise poori tarah samjhata hai.) Ek mashhoor use: \`name = typed or "Guest"\` jab user ne kuch na likha ho to default chunta hai.` },
    { title: { en: 'Defaults with or', hi: 'or se default' },
      code: c`typed = ""
name = typed or "Guest"
print("Hello,", name)

typed = "Meera"
name = typed or "Guest"
print("Hello,", name)

print(0 or 5)
print(3 and 7)
print(0 and 7)
print("" or "default" or "never")` },
    { how: { en: `- **Line 2** \`""\` is falsy, so \`or\` returns the second value: "Guest".
- **Line 6** "Meera" is truthy, so \`or\` returns "Meera".
- **Line 9** \`0\` is falsy → returns 5. **Line 10** 3 is truthy, so \`and\` returns the second: 7.
- **Line 11** 0 is falsy, so \`and\` returns 0 straight away. **Line 12** returns the first truthy value: "default".
- Inside an \`if\`, this doesn't matter: Python just checks whether the returned value is truthy.`,
      hi: `- **Line 2** \`""\` falsy hai, isliye \`or\` doosri value lautata hai: "Guest".
- **Line 6** "Meera" truthy hai, isliye \`or\` "Meera" lautata hai.
- **Line 9** \`0\` falsy → 5 lautata hai. **Line 10** 3 truthy hai, isliye \`and\` doosri lautata hai: 7.
- **Line 11** 0 falsy hai, isliye \`and\` seedha 0 lautata hai. **Line 12** pehli truthy value lautata hai: "default".
- \`if\` ke andar isse farak nahi padta: Python bas dekhta hai ki lauti value truthy hai ya nahi.` } },

    { h: { en: "Flipping conditions: De Morgan's laws", hi: 'Conditions ulatna: De Morgan ke niyam' } },
    { en: `Sometimes you need the opposite of a combined condition. Two rules (De Morgan's laws) tell you how:

- \`not (A and B)\` is the same as \`(not A) or (not B)\`
- \`not (A or B)\` is the same as \`(not A) and (not B)\`

In words: to flip an \`and\`, flip each part and change it to \`or\` (and vice versa). Example: "not (age ≥ 18 and has licence)" = "age < 18 **or** no licence".`,
      hi: `Kabhi jodi hui condition ka ulta chahiye hota hai. Do niyam (De Morgan ke niyam) batate hain kaise:

- \`not (A and B)\` same hai \`(not A) or (not B)\`
- \`not (A or B)\` same hai \`(not A) and (not B)\`

Shabdon mein: \`and\` ulatne ke liye har hissa ulto aur use \`or\` bana do (aur ulta bhi). Example: "not (age ≥ 18 and licence hai)" = "age < 18 **or** licence nahi".` },
    { title: { en: 'Checking De Morgan', hi: 'De Morgan check karna' },
      code: c`for A in (True, False):
    for B in (True, False):
        left = not (A and B)
        right = (not A) or (not B)
        print(A, B, left, right, left == right)` },
    { how: { en: `- The two \`for\` loops try all four combinations of A and B (loops come in the next section; here they just repeat the lines for each combination).
- Each row prints A, B, both sides of the law, and whether they match. The last column is \`True\` in every row, so the law holds for every case.`,
      hi: `- Do \`for\` loops A aur B ke chaaron combinations try karte hain (loops agle section mein aayenge; yahan bas har combination ke liye lines dohrate hain).
- Har row A, B, niyam ke dono taraf, aur kya dono milte hain, print karti hai. Aakhri column har row mein \`True\` hai, yaani niyam har case mein sahi hai.` } },

    { h: { en: 'Practice: quick check', hi: 'Practice: jaldi check' } },
    { quiz: [
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print(True and False)', options: ['True', 'False'], answer: 1, out: true,
        why: { en: 'and needs both to be True.', hi: 'and ko dono True chahiye.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print(False or True)', options: ['True', 'False'], answer: 0, out: true,
        why: { en: 'or needs at least one True.', hi: 'or ko kam se kam ek True chahiye.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print(not (5 > 3))', options: ['True', 'False'], answer: 1, out: true,
        why: { en: '5 > 3 is True, not flips it.', hi: '5 > 3 True hai, not use ulat deta hai.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'age = 15\nprint(age >= 13 and age <= 19)', options: ['True', 'False'], answer: 0, out: true,
        why: { en: 'Both comparisons are True.', hi: 'Dono comparisons True hain.' } },
      { q: { en: 'Which operator is applied first in `a or b and c`?', hi: '`a or b and c` mein pehle kaunsa operator lagta hai?' }, options: ['or', 'and', { en: 'left to right', hi: 'left se right' }], answer: 1,
        why: { en: 'and binds tighter than or.', hi: 'and, or se pehle lagta hai.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print(True or False and False)', options: ['True', 'False'], answer: 0, out: true,
        why: { en: 'True or (False and False) = True or False = True.', hi: 'True or (False and False) = True or False = True.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print((True or False) and False)', options: ['True', 'False'], answer: 1, out: true,
        why: { en: 'The brackets are evaluated first: True and False = False.', hi: 'Pehle brackets: True and False = False.' } },
      { q: { en: 'Why is `if day == "Sat" or "Sun":` a bug?', hi: '`if day == "Sat" or "Sun":` bug kyun hai?' },
        options: [{ en: 'It is always True, because "Sun" alone counts as True', hi: 'Ye hamesha True hai, kyunki akela "Sun" True gina jaata hai' }, { en: 'It is a SyntaxError', hi: 'Ye SyntaxError hai' }, { en: 'It is always False', hi: 'Ye hamesha False hai' }], answer: 0,
        why: { en: 'Write day == "Sat" or day == "Sun", or day in ("Sat", "Sun").', hi: 'day == "Sat" or day == "Sun", ya day in ("Sat", "Sun") likho.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print(0 or "zero")', answer: 'zero', out: true,
        why: { en: '0 is falsy, so or returns the second value.', hi: '0 falsy hai, isliye or doosri value lautata hai.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print(4 and 9)', answer: '9', out: true,
        why: { en: '4 is truthy, so and returns the second value.', hi: '4 truthy hai, isliye and doosri value lautata hai.' } },
      { q: { en: 'Which line never raises ZeroDivisionError when b is 0?', hi: 'b 0 ho to kaunsi line kabhi ZeroDivisionError nahi deti?' }, options: ['a / b > 1 and b != 0', 'b != 0 and a / b > 1', 'b == 0 and a / b > 1'], answer: 1,
        why: { en: 'The guard b != 0 comes first and short-circuits.', hi: 'Guard b != 0 pehle aata hai aur short-circuit karta hai.' } },
      { q: { en: 'Which is the same as `not (x > 0 and y > 0)`?', hi: '`not (x > 0 and y > 0)` ke barabar kaunsa hai?' }, options: ['x <= 0 and y <= 0', 'x <= 0 or y <= 0', 'x < 0 or y < 0'], answer: 1,
        why: { en: "De Morgan: flip each part and change and to or. The opposite of > 0 is <= 0.", hi: 'De Morgan: har hissa ulto aur and ko or banao. > 0 ka ulta <= 0 hai.' } },
      { q: { en: 'Select all expressions that are True when `x = 7`.', hi: '`x = 7` ho to jitne expressions True hain, sab chuno.' }, options: ['x > 5 and x < 10', 'x < 5 or x > 10', 'not x == 7', 'x % 2 == 1 or x < 0'], answer: [0, 3],
        why: { en: '7 is between 5 and 10, and 7 is odd.', hi: '7, 5 aur 10 ke beech hai, aur 7 odd hai.' } },
    ] },

    { h: { en: 'Practice: write the code', hi: 'Practice: code likho' } },
    { exercise: {
      task: { en: 'Print `Teenager` if `age` is from 13 to 19 (inclusive), otherwise `Not a teenager`. Use `and`.', hi: '`age` 13 se 19 (dono shaamil) ho to `Teenager`, warna `Not a teenager` print karo. `and` use karo.' },
      starter: 'age = 15\n',
      test: c`import linecache
for a, want in [(15, "Teenager"), (13, "Teenager"), (19, "Teenager"), (12, "Not a teenager"), (20, "Not a teenager")]:
    assert rerun(age=a) == want, f"For age = {a} print {want}"
assert " and " in "".join(linecache.getlines("main.py")), "Use and"`,
      solution: 'age = 15\nif age >= 13 and age <= 19:\n    print("Teenager")\nelse:\n    print("Not a teenager")',
    } },
    { exercise: {
      task: { en: 'Entry is free for children under 5 **or** people aged 60 and above. Print `Free` or `Paid` for `age`.', hi: '5 se kam bachchon **ya** 60 aur usse upar walon ke liye entry free hai. `age` ke liye `Free` ya `Paid` print karo.' },
      starter: 'age = 67\n',
      test: c`for a, want in [(67, "Free"), (60, "Free"), (4, "Free"), (5, "Paid"), (30, "Paid"), (59, "Paid")]:
    assert rerun(age=a) == want, f"For age = {a} print {want}"`,
      solution: 'age = 67\nif age < 5 or age >= 60:\n    print("Free")\nelse:\n    print("Paid")',
    } },
    { exercise: {
      task: { en: 'Print `Weekend` if `day` is `Saturday` or `Sunday`, otherwise `Weekday`.', hi: '`day` `Saturday` ya `Sunday` ho to `Weekend`, warna `Weekday` print karo.' },
      starter: 'day = "Sunday"\n',
      test: c`for d, want in [("Sunday", "Weekend"), ("Saturday", "Weekend"), ("Monday", "Weekday"), ("Friday", "Weekday")]:
    assert rerun(day=d) == want, f"For day = {d} print {want}"`,
      solution: 'day = "Sunday"\nif day == "Saturday" or day == "Sunday":\n    print("Weekend")\nelse:\n    print("Weekday")',
    } },
    { exercise: {
      task: { en: 'Scholarship: print `Eligible` only if `marks` ≥ 75 **and** `attendance` ≥ 85 **and** `fees_paid` is True. Otherwise `Not eligible`.', hi: 'Scholarship: `Eligible` sirf tab print karo jab `marks` ≥ 75 **aur** `attendance` ≥ 85 **aur** `fees_paid` True ho. Warna `Not eligible`.' },
      starter: 'marks = 82\nattendance = 90\nfees_paid = True\n',
      test: c`assert rerun(marks=82, attendance=90, fees_paid=True) == "Eligible"
assert rerun(marks=74, attendance=90, fees_paid=True) == "Not eligible"
assert rerun(marks=82, attendance=84, fees_paid=True) == "Not eligible"
assert rerun(marks=82, attendance=90, fees_paid=False) == "Not eligible"`,
      solution: 'marks = 82\nattendance = 90\nfees_paid = True\nif marks >= 75 and attendance >= 85 and fees_paid:\n    print("Eligible")\nelse:\n    print("Not eligible")',
    } },
    { exercise: {
      task: { en: 'Print `Please log in` if `is_logged_in` is False. Use `not`. Print nothing when logged in.', hi: '`is_logged_in` False ho to `Please log in` print karo. `not` use karo. Logged in ho to kuch print mat karo.' },
      starter: 'is_logged_in = False\n',
      test: c`import linecache
assert rerun(is_logged_in=False) == "Please log in"
assert rerun(is_logged_in=True) == ""
assert "not " in "".join(linecache.getlines("main.py")), "Use not"`,
      solution: 'is_logged_in = False\nif not is_logged_in:\n    print("Please log in")',
    } },
    { exercise: {
      task: { en: 'Print `Ratio is big` if `b` is not 0 **and** `a / b` is more than 2. Otherwise print `No`. Your code must not crash when `b` is 0.', hi: '`b` 0 na ho **aur** `a / b` 2 se zyada ho to `Ratio is big` print karo. Warna `No`. `b` 0 ho to code crash nahi hona chahiye.' },
      starter: 'a = 10\nb = 0\n',
      test: c`assert rerun(a=10, b=0) == "No"
assert rerun(a=10, b=2) == "Ratio is big"
assert rerun(a=10, b=5) == "No"`,
      solution: 'a = 10\nb = 0\nif b != 0 and a / b > 2:\n    print("Ratio is big")\nelse:\n    print("No")',
    } },
    { exercise: {
      task: { en: 'Use `or` to print a greeting: if `typed` is empty, greet `Guest`. Example: `Hello, Guest` or `Hello, Meera`.', hi: '`or` se greeting print karo: `typed` khaali ho to `Guest` ko greet karo. Example: `Hello, Guest` ya `Hello, Meera`.' },
      starter: 'typed = ""\n',
      test: c`assert rerun(typed="") == "Hello, Guest"
assert rerun(typed="Meera") == "Hello, Meera"`,
      solution: 'typed = ""\nname = typed or "Guest"\nprint("Hello,", name)',
    } },
  ],
};
