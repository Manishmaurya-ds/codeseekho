// Python › Making decisions › 2. The if statement. Original lesson written for CodeSeekho.
const c = String.raw;

export default {
  id: 'if-statement',
  title: { en: 'The if statement', hi: 'if statement' },
  blocks: [
    { en: `Until now every line of your programs ran, from top to bottom, every time. The **\`if\` statement** changes that. It lets a part of the program run **only when a condition is True**, and skip it when the condition is False.

In everyday words: *"**If** it is raining, take an umbrella."* If it is not raining, you simply skip that step and carry on with your day.

In this lesson you will learn the exact shape of an \`if\` statement, how Python uses **indentation** to know which lines belong to it, what happens when there are several \`if\` statements one after another, the \`pass\` statement, and the mistakes almost every beginner makes (and how to read the error messages).`,
      hi: `Ab tak aapke programs ki har line, upar se neeche, har baar chalti thi. **\`if\` statement** isko badalta hai. Ye program ke ek hisse ko **sirf tab chalata hai jab condition True ho**, aur False hone par use chhod deta hai.

Rozmarra ki bhasha mein: *"**Agar** baarish ho rahi hai, to chhata le lo."* Baarish nahi ho rahi to ye step chhod kar aage badh jaate ho.

Is lesson mein seekhoge \`if\` statement ka sahi roop, Python **indentation** se kaise pehchanta hai ki kaunsi lines \`if\` ki hain, ek ke baad ek kai \`if\` hon to kya hota hai, \`pass\` statement, aur wo galtiyan jo lagbhag har beginner karta hai (aur unke error messages kaise padhein).` },

    { h: { en: 'The shape of an if statement', hi: 'if statement ka roop' } },
    { en: `An \`if\` statement has four parts:

\`\`\`
if condition:
    statement
    statement
\`\`\`

1. The keyword **\`if\`** (small letters).
2. A **condition**: anything that gives True or False, such as \`marks >= 40\`.
3. A **colon \`:\`** at the end of the line. It means "the block starts below".
4. An **indented block**: one or more lines pushed to the right, normally by **4 spaces**. These lines run only if the condition is True.

The block ends at the first line that is **not** indented. That line, and everything after it, runs whatever the condition was. Python has no \`{ }\` braces like C or Java; **indentation is the grammar**.

How Python runs it: it works out the condition. If the result is \`True\`, it runs the indented block and then continues below. If it is \`False\`, it jumps over the whole block and continues below.`,
      hi: `\`if\` statement ke chaar hisse hote hain:

\`\`\`
if condition:
    statement
    statement
\`\`\`

1. Keyword **\`if\`** (small letters mein).
2. Ek **condition**: koi bhi cheez jo True ya False de, jaise \`marks >= 40\`.
3. Line ke end mein **colon \`:\`**. Iska matlab hai "block neeche shuru hota hai".
4. Ek **indented block**: ek ya zyada lines jo right ki taraf khiski hon, aam taur par **4 spaces**. Ye lines sirf condition True hone par chalti hain.

Block pehli aisi line par khatam hota hai jo indented **nahi** hai. Wo line aur uske baad sab kuch, condition chahe kuch bhi ho, chalta hai. Python mein C ya Java ki tarah \`{ }\` braces nahi hote; **indentation hi grammar hai**.

Python ise kaise chalata hai: pehle condition nikalta hai. Result \`True\` ho to indented block chalata hai, phir neeche aage badhta hai. \`False\` ho to poora block kood kar neeche aage badhta hai.` },
    { title: { en: 'Your first if: printing Pass', hi: 'Pehla if: Pass print karna' },
      code: c`marks = 72

if marks >= 40:
    print("Pass")

print("Result checked")` },
    { how: { en: `- **Line 1** stores 72 in \`marks\`.
- **Line 3** asks \`marks >= 40\` → \`72 >= 40\` → \`True\`. The colon says a block follows.
- **Line 4** is indented, so it belongs to the \`if\`. The condition was True, so it runs and prints **Pass**.
- **Line 6** is not indented, so it is outside the \`if\`. It runs no matter what and prints **Result checked**.
- Change line 1 to \`marks = 25\` and run again: only "Result checked" appears.`,
      hi: `- **Line 1** \`marks\` mein 72 rakhti hai.
- **Line 3** poochhti hai \`marks >= 40\` → \`72 >= 40\` → \`True\`. Colon batata hai ki neeche block hai.
- **Line 4** indented hai, isliye \`if\` ki hai. Condition True thi, isliye ye chalti hai aur **Pass** print hota hai.
- **Line 6** indented nahi hai, isliye \`if\` ke bahar hai. Ye har haal mein chalti hai aur **Result checked** print karti hai.
- Line 1 ko \`marks = 25\` karke dobara chalao: sirf "Result checked" aayega.` } },
    { title: { en: 'When the condition is False', hi: 'Jab condition False ho' },
      code: c`balance = 300

if balance >= 500:
    print("You can withdraw 500 rupees")

print("Thank you for banking with us")` },
    { how: { en: `- **Line 3** \`300 >= 500\` is \`False\`.
- So Python **skips line 4 completely**. Nothing about withdrawing is printed.
- **Line 6** is outside the block and always runs.
- An \`if\` with a False condition is not an error. It just means "nothing to do here".`,
      hi: `- **Line 3** \`300 >= 500\` \`False\` hai.
- Isliye Python **line 4 poori chhod deta hai**. Withdraw ke baare mein kuch print nahi hota.
- **Line 6** block ke bahar hai aur hamesha chalti hai.
- False condition wala \`if\` error nahi hai. Bas matlab hai "yahan kuch karna nahi hai".` } },

    { h: { en: 'Blocks with several lines', hi: 'Kai lines wale blocks' } },
    { en: `A block can contain **as many lines as you like**: calculations, more prints, even other \`if\` statements. Every line of the block must have the **same indentation**. When the indentation goes back to the left, the block is over.`,
      hi: `Block mein **jitni chaho utni lines** ho sakti hain: calculations, aur prints, yahan tak ki doosre \`if\` statements bhi. Block ki har line ka **indentation same** hona chahiye. Jab indentation wapas left aata hai, block khatam.` },
    { title: { en: 'A discount for big orders', hi: 'Bade order par discount' },
      code: c`price = 1500

if price >= 1000:
    discount = price * 10 // 100
    price = price - discount
    print("10% discount applied:", discount, "rupees off")

print("Amount to pay:", price)` },
    { how: { en: `- **Line 3** \`1500 >= 1000\` → \`True\`, so all three indented lines run, in order.
- **Line 4** works out 10% of the price: \`1500 * 10 // 100\` = **150**. (\`//\` is whole-number division.)
- **Line 5** reduces the price: \`1500 - 150\` = **1350**, stored back in \`price\`.
- **Line 6** prints the discount message.
- **Line 8** is outside the block. It prints the final price, **1350**. With \`price = 800\`, lines 4–6 would be skipped and it would print 800.`,
      hi: `- **Line 3** \`1500 >= 1000\` → \`True\`, isliye teeno indented lines order mein chalti hain.
- **Line 4** price ka 10% nikalti hai: \`1500 * 10 // 100\` = **150**. (\`//\` poore number wala division hai.)
- **Line 5** price ghatati hai: \`1500 - 150\` = **1350**, wapas \`price\` mein.
- **Line 6** discount ka message print karti hai.
- **Line 8** block ke bahar hai. Final price **1350** print karti hai. \`price = 800\` hota to line 4–6 chhoot jaati aur 800 print hota.` } },
    { title: { en: 'Which lines are inside, which are outside?', hi: 'Kaunsi lines andar, kaunsi bahar?' },
      code: c`speed = 95

print("Checking speed...")
if speed > 80:
    print("Too fast!")
    print("Fine: 2000 rupees")
print("Drive safely")` },
    { how: { en: `- **Line 3** is before the \`if\`: always runs.
- **Line 4** \`95 > 80\` → \`True\`.
- **Lines 5 and 6** are indented by 4 spaces → both are inside the block → both run.
- **Line 7** is back at the left edge → outside → always runs.
- Output order: Checking speed... → Too fast! → Fine: 2000 rupees → Drive safely. Try \`speed = 60\`.`,
      hi: `- **Line 3** \`if\` se pehle hai: hamesha chalti hai.
- **Line 4** \`95 > 80\` → \`True\`.
- **Line 5 aur 6** 4 spaces se indented → dono block ke andar → dono chalti hain.
- **Line 7** wapas left kinare par → bahar → hamesha chalti hai.
- Output ka order: Checking speed... → Too fast! → Fine: 2000 rupees → Drive safely. \`speed = 60\` karke dekho.` } },

    { h: { en: 'Conditions with calculations, strings and input', hi: 'Calculations, strings aur input wali conditions' } },
    { en: `The condition can be any expression that gives True or False. Very common ones:

- **Remainder checks** with \`%\`: \`n % 2 == 0\` means "n is even", \`n % 5 == 0\` means "n is a multiple of 5".
- **String checks**: \`city == "Delhi"\`, \`"@" in email\`, \`len(name) > 10\`.
- **Values from the user**: remember that \`input()\` returns text, so convert with \`int()\` or \`float()\` before comparing with numbers.`,
      hi: `Condition koi bhi expression ho sakti hai jo True ya False de. Bahut aam conditions:

- \`%\` se **remainder check**: \`n % 2 == 0\` matlab "n even hai", \`n % 5 == 0\` matlab "n, 5 ka multiple hai".
- **String checks**: \`city == "Delhi"\`, \`"@" in email\`, \`len(name) > 10\`.
- **User se aayi values**: yaad rakho \`input()\` text deta hai, isliye numbers se compare karne se pehle \`int()\` ya \`float()\` se convert karo.` },
    { title: { en: 'Is the number even?', hi: 'Kya number even hai?' },
      code: c`n = 14

if n % 2 == 0:
    print(n, "is even")

if n % 7 == 0:
    print(n, "is a multiple of 7")

if n % 5 == 0:
    print(n, "is a multiple of 5")` },
    { how: { en: `- \`n % 2\` is the **remainder** when n is divided by 2. For 14 it is 0.
- **Line 3** \`14 % 2 == 0\` → \`0 == 0\` → \`True\` → prints "14 is even".
- **Line 6** \`14 % 7\` is 0 → \`True\` → prints "14 is a multiple of 7".
- **Line 9** \`14 % 5\` is 4, and \`4 == 0\` is \`False\` → nothing printed.
- These are **three separate \`if\` statements**: each one is checked, whatever happened before.`,
      hi: `- \`n % 2\`, n ko 2 se bhaag dene par bachne wala **remainder** hai. 14 ke liye 0.
- **Line 3** \`14 % 2 == 0\` → \`0 == 0\` → \`True\` → "14 is even" print.
- **Line 6** \`14 % 7\` 0 hai → \`True\` → "14 is a multiple of 7" print.
- **Line 9** \`14 % 5\` 4 hai, aur \`4 == 0\` \`False\` → kuch print nahi.
- Ye **teen alag \`if\` statements** hain: har ek check hota hai, pehle kuch bhi hua ho.` } },
    { title: { en: 'Checking text', hi: 'Text check karna' },
      code: c`email = "asha@example.com"
city = "Delhi"

if "@" in email:
    print("Email looks valid")

if city == "Delhi":
    print("Delivery in 1 day")

if len(email) > 30:
    print("That is a long email address")` },
    { how: { en: `- **Line 4** \`"@" in email\` → the email contains @ → \`True\` → "Email looks valid".
- **Line 7** \`city == "Delhi"\` → exactly the same text → \`True\` → "Delivery in 1 day".
- **Line 10** \`len(email)\` counts the characters: 16. \`16 > 30\` → \`False\` → nothing printed.`,
      hi: `- **Line 4** \`"@" in email\` → email mein @ hai → \`True\` → "Email looks valid".
- **Line 7** \`city == "Delhi"\` → bilkul same text → \`True\` → "Delivery in 1 day".
- **Line 10** \`len(email)\` characters ginta hai: 16. \`16 > 30\` → \`False\` → kuch print nahi.` } },
    { title: { en: 'A decision based on what the user types', hi: 'User ke likhe par faisla' },
      stdin: '19',
      code: c`age = int(input("Enter your age: "))

if age >= 18:
    print("You can apply for a driving licence")

print("Have a nice day")` },
    { how: { en: `- **Line 1** \`input()\` shows the message and waits for the user. The **Input** box below the editor already contains 19. \`input()\` returns the text \`"19"\`, and \`int()\` turns it into the number 19.
- **Line 3** \`19 >= 18\` → \`True\` → line 4 runs.
- Change the Input box to 16 and run again: only "Have a nice day" is printed.
- Without \`int()\`, line 3 would compare the text \`"19"\` with the number 18 and crash with a \`TypeError\`.`,
      hi: `- **Line 1** \`input()\` message dikhata hai aur user ka intezaar karta hai. Editor ke neeche **Input** box mein pehle se 19 likha hai. \`input()\` text \`"19"\` deta hai, aur \`int()\` use number 19 banata hai.
- **Line 3** \`19 >= 18\` → \`True\` → line 4 chalti hai.
- Input box mein 16 likh kar dobara chalao: sirf "Have a nice day" print hoga.
- \`int()\` ke bina line 3 text \`"19"\` ko number 18 se compare karti aur \`TypeError\` se crash hoti.` } },

    { h: { en: 'Several if statements, one after another', hi: 'Ek ke baad ek kai if statements' } },
    { en: `When you write several separate \`if\` statements, **every one of them is checked**, and **any number of them can run**: none, one, or all. This is exactly what you want when the checks are independent, such as giving several badges. (When you want **only one** choice out of many, you will use \`else\` and \`elif\` in the next lessons.)`,
      hi: `Jab aap kai alag \`if\` statements likhte ho, to **har ek check hota hai**, aur **kitne bhi chal sakte hain**: ek bhi nahi, ek, ya saare. Jab checks ek doosre se alag hon, jaise kai badges dena, tab yahi chahiye. (Jab kai mein se **sirf ek** choice chahiye, tab agle lessons mein \`else\` aur \`elif\` use karoge.)` },
    { title: { en: 'Badges: any number can be earned', hi: 'Badges: kitne bhi mil sakte hain' },
      code: c`lessons_done = 12
streak_days = 7
quiz_score = 60

if lessons_done >= 10:
    print("Badge: 10 lessons")
if streak_days >= 7:
    print("Badge: 7-day streak")
if quiz_score == 100:
    print("Badge: perfect quiz")

print("Keep learning!")` },
    { how: { en: `- **Line 5** \`12 >= 10\` → True → first badge printed.
- **Line 7** \`7 >= 7\` → True → second badge printed. This check happens **regardless** of the first one.
- **Line 9** \`60 == 100\` → False → no third badge.
- **Line 12** always runs. Two badges earned, because two conditions were true.`,
      hi: `- **Line 5** \`12 >= 10\` → True → pehla badge print.
- **Line 7** \`7 >= 7\` → True → doosra badge print. Ye check pehle wale se **bilkul alag** hota hai.
- **Line 9** \`60 == 100\` → False → teesra badge nahi.
- **Line 12** hamesha chalti hai. Do conditions sach thi, isliye do badges mile.` } },

    { h: { en: 'The pass statement', hi: 'pass statement' } },
    { en: `A block **cannot be empty**. If you write \`if x > 0:\` and nothing indented below it, Python gives an error. When you are planning code and want to fill the block later, write **\`pass\`**: a statement that does nothing, but keeps the grammar happy.`,
      hi: `Block **khaali nahi ho sakta**. Agar \`if x > 0:\` likho aur neeche kuch indented na ho, to Python error deta hai. Jab code plan kar rahe ho aur block baad mein bharna hai, to **\`pass\`** likho: ek statement jo kuch nahi karta, lekin grammar ko khush rakhta hai.` },
    { title: { en: 'A placeholder with pass', hi: 'pass ke saath placeholder' },
      code: c`stock = 0

if stock == 0:
    pass  # TODO: send an email to the shop owner

print("Stock checked")` },
    { how: { en: `- **Line 3** \`0 == 0\` → True, so the block runs, but the block is just \`pass\`, which does nothing.
- The comment after \`#\` reminds you what to write later.
- **Line 6** prints "Stock checked". Remove \`pass\` (leaving only the comment) and you get \`IndentationError: expected an indented block\`.`,
      hi: `- **Line 3** \`0 == 0\` → True, isliye block chalta hai, lekin block mein sirf \`pass\` hai, jo kuch nahi karta.
- \`#\` ke baad wala comment yaad dilata hai ki baad mein kya likhna hai.
- **Line 6** "Stock checked" print karti hai. \`pass\` hata do (sirf comment rehne do) to \`IndentationError: expected an indented block\` aayega.` } },

    { h: { en: 'Writing an if on one line', hi: 'if ko ek line mein likhna' } },
    { en: `If the block is a **single short statement**, Python allows it on the same line after the colon: \`if n < 0: print("negative")\`. It works, but most style guides (PEP 8) prefer the normal two-line form because it is easier to read and to extend later. Use the one-line form rarely.`,
      hi: `Agar block mein **sirf ek chhota statement** hai, to Python use colon ke baad usi line par likhne deta hai: \`if n < 0: print("negative")\`. Ye chalta hai, lekin zyaadatar style guides (PEP 8) normal do-line wala roop pasand karti hain, kyunki wo padhne aur baad mein badhane mein aasaan hai. Ek-line wala roop kam use karo.` },
    { title: { en: 'One-line if', hi: 'Ek line wala if' },
      code: c`n = -4
if n < 0: print("negative")
if n == 0: print("zero")` },
    { how: { en: `- **Line 2** \`-4 < 0\` → True → prints "negative".
- **Line 3** \`-4 == 0\` → False → nothing.
- Same behaviour as the two-line form, just squeezed. You cannot put more than one statement like this neatly, so prefer the normal form.`,
      hi: `- **Line 2** \`-4 < 0\` → True → "negative" print.
- **Line 3** \`-4 == 0\` → False → kuch nahi.
- Do-line wale roop jaisa hi kaam, bas dabaya hua. Isme ek se zyada statement saaf tarah nahi likh sakte, isliye normal roop behtar hai.` } },

    { h: { en: 'Common mistakes and their error messages', hi: 'Aam galtiyan aur unke error messages' } },
    { en: `Learn to recognise these four. Python's error message tells you the line and the problem.

| Mistake | What Python says |
|---|---|
| Forgot the colon: \`if marks >= 40\` | \`SyntaxError: expected ':'\` |
| Block not indented | \`IndentationError: expected an indented block after 'if' statement\` |
| Lines of one block indented differently | \`IndentationError: unindent does not match any outer indentation level\` or the line silently moves outside the block |
| Used \`=\` instead of \`==\`: \`if marks = 40:\` | \`SyntaxError: invalid syntax. Maybe you meant '==' ...\` |
| Compared \`input()\` text with a number | \`TypeError: '>=' not supported between instances of 'str' and 'int'\` |

**Tip:** let your editor insert 4 spaces (press Tab in CodeSeekho's editor). Never mix tabs and spaces.`,
      hi: `In chaaron ko pehchanna seekho. Python ka error message line aur problem dono batata hai.

| Galti | Python kya kehta hai |
|---|---|
| Colon bhool gaye: \`if marks >= 40\` | \`SyntaxError: expected ':'\` |
| Block indented nahi | \`IndentationError: expected an indented block after 'if' statement\` |
| Ek block ki lines alag-alag indent | \`IndentationError: unindent does not match any outer indentation level\` ya line chupchaap block se bahar chali jaati hai |
| \`==\` ki jagah \`=\`: \`if marks = 40:\` | \`SyntaxError: invalid syntax. Maybe you meant '==' ...\` |
| \`input()\` ke text ko number se compare kiya | \`TypeError: '>=' not supported between instances of 'str' and 'int'\` |

**Tip:** editor ko 4 spaces daalne do (CodeSeekho ke editor mein Tab dabao). Tabs aur spaces kabhi mix mat karo.` },
    { run: false, code: c`marks = 50
if marks >= 40          # SyntaxError: expected ':'
    print("Pass")

if marks >= 40:
print("Pass")           # IndentationError: expected an indented block

if marks = 40:          # SyntaxError: invalid syntax. Maybe you meant '=='
    print("Exactly 40")

age = input("Age: ")
if age >= 18:           # TypeError: '>=' not supported between 'str' and 'int'
    print("Adult")` },
    { title: { en: 'A silent indentation bug', hi: 'Indentation ka chupa hua bug' },
      code: c`marks = 30

if marks >= 40:
    print("Pass")
print("Certificate sent")` },
    { how: { en: `- The programmer wanted "Certificate sent" only for passing students, but **forgot to indent line 5**.
- **Line 3** \`30 >= 40\` → False → line 4 is skipped.
- **Line 5** is outside the block, so it runs anyway: a failing student gets "Certificate sent"! No error is shown, because the code is valid. Indent line 5 by 4 spaces to fix it.`,
      hi: `- Programmer chahta tha ki "Certificate sent" sirf pass students ko mile, lekin **line 5 indent karna bhool gaya**.
- **Line 3** \`30 >= 40\` → False → line 4 chhoot jaati hai.
- **Line 5** block ke bahar hai, isliye phir bhi chalti hai: fail student ko "Certificate sent"! Koi error nahi dikhta, kyunki code valid hai. Theek karne ke liye line 5 ko 4 spaces indent karo.` } },

    { h: { en: 'Practice: quick check', hi: 'Practice: jaldi check' } },
    { quiz: [
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'x = 10\nif x > 5:\n    print("big")\nprint("done")', options: ['big', 'done', 'big\ndone', 'Nothing'], answer: 2, out: true,
        why: { en: '10 > 5 is True, so "big" prints; "done" is outside the if and always prints.', hi: '10 > 5 True hai, isliye "big" print hota hai; "done" if ke bahar hai aur hamesha print hota hai.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'x = 3\nif x > 5:\n    print("big")\nprint("done")', options: ['big', 'done', 'big\ndone'], answer: 1, out: true,
        why: { en: '3 > 5 is False, so the block is skipped.', hi: '3 > 5 False hai, isliye block chhoot jaata hai.' } },
      { q: { en: 'Which character must come at the end of the `if` line?', hi: '`if` wali line ke end mein kaunsa character zaroori hai?' }, options: [';', ':', '{', '.'], answer: 1,
        why: { en: 'A colon starts the block.', hi: 'Colon block shuru karta hai.' } },
      { q: { en: 'How does Python know which lines belong to the `if`?', hi: 'Python ko kaise pata chalta hai ki kaunsi lines `if` ki hain?' },
        options: [{ en: 'Curly braces { }', hi: 'Curly braces { }' }, { en: 'Indentation', hi: 'Indentation' }, { en: 'The word end', hi: 'end shabd' }, { en: 'Blank lines', hi: 'Khaali lines' }], answer: 1,
        why: { en: 'Lines indented under the if form its block.', hi: 'if ke neeche indented lines uska block banati hain.' } },
      { q: { en: 'How many lines does this print?', hi: 'Ye kitni lines print karega?' }, code: 'n = 12\nif n % 2 == 0:\n    print("even")\nif n % 3 == 0:\n    print("three")\nif n % 5 == 0:\n    print("five")', answer: '2',
        why: { en: '12 is divisible by 2 and 3 but not 5. Separate ifs are all checked.', hi: '12, 2 aur 3 se divide hota hai, 5 se nahi. Alag ifs sab check hote hain.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'n = 12\nif n % 2 == 0:\n    print("even")\nif n % 3 == 0:\n    print("three")\nif n % 5 == 0:\n    print("five")', options: ['even', 'even\nthree', 'even\nthree\nfive', 'three'], answer: 1, out: true,
        why: { en: 'The first two conditions are True.', hi: 'Pehli do conditions True hain.' } },
      { q: { en: 'Which error do you get for `if marks >= 40` (no colon)?', hi: '`if marks >= 40` (bina colon) par kaunsa error aata hai?' }, options: ['NameError', 'TypeError', 'SyntaxError', 'IndentationError'], answer: 2,
        why: { en: 'A missing colon is a grammar (syntax) error.', hi: 'Colon na hona grammar (syntax) error hai.' } },
      { q: { en: 'Which statement does nothing and is used as a placeholder in an empty block?', hi: 'Kaunsa statement kuch nahi karta aur khaali block mein placeholder ki tarah use hota hai?' }, options: ['skip', 'pass', 'break', 'None'], answer: 1,
        why: { en: '`pass` is the do-nothing statement.', hi: '`pass` kuch-na-karne wala statement hai.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'price = 800\nif price >= 1000:\n    price = price - 100\nprint(price)', answer: '800', out: true,
        why: { en: '800 >= 1000 is False, so the price is not changed.', hi: '800 >= 1000 False hai, isliye price nahi badalti.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'price = 1200\nif price >= 1000:\n    price = price - 100\nprint(price)', answer: '1100', out: true,
        why: { en: 'The condition is True, so 100 is subtracted.', hi: 'Condition True hai, isliye 100 ghatta hai.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'name = "Ravi"\nif len(name) > 3:\n    print("long")\n    print(len(name))', options: ['long', '4', 'long\n4', 'Nothing'], answer: 2, out: true,
        why: { en: 'len("Ravi") is 4, which is > 3, so both indented lines run.', hi: 'len("Ravi") 4 hai, jo > 3 hai, isliye dono indented lines chalti hain.' } },
      { q: { en: 'Why does this crash? `age = input("Age: ")` then `if age >= 18:`', hi: 'Ye crash kyun hota hai? `age = input("Age: ")` phir `if age >= 18:`' },
        options: [{ en: 'input() returns text, which cannot be compared with a number using >=', hi: 'input() text deta hai, jise >= se number ke saath compare nahi kar sakte' }, { en: '18 must be written as "18"', hi: '18 ko "18" likhna zaroori hai' }, { en: 'age is a reserved word', hi: 'age reserved word hai' }], answer: 0,
        why: { en: 'Use int(input(...)) to get a number.', hi: 'Number paane ke liye int(input(...)) use karo.' } },
      { q: { en: 'Select all lines that run when `x = 0`.', hi: '`x = 0` ho to kaunsi lines chalengi? Sab chuno.' }, code: 'print("A")      # line 1\nif x > 0:        # line 2\n    print("B")  # line 3\nprint("C")      # line 4',
        options: ['line 1', 'line 2', 'line 3', 'line 4'], answer: [0, 1, 3],
        why: { en: 'The if line itself is always evaluated; only line 3 is skipped.', hi: 'if wali line khud hamesha check hoti hai; sirf line 3 chhootti hai.' } },
    ] },

    { h: { en: 'Practice: write the code', hi: 'Practice: code likho' } },
    { exercise: {
      task: { en: 'If `marks` is 40 or more, print `Pass`. Otherwise print nothing.', hi: 'Agar `marks` 40 ya usse zyada hai to `Pass` print karo. Nahi to kuch print mat karo.' },
      starter: 'marks = 55\n',
      test: c`assert rerun(marks=55) == "Pass", "For marks = 55 print Pass"
assert rerun(marks=40) == "Pass", "40 should also pass"
assert rerun(marks=39) == "", "For marks = 39 nothing should be printed"`,
      solution: 'marks = 55\nif marks >= 40:\n    print("Pass")',
    } },
    { exercise: {
      task: { en: 'If `n` is a multiple of 5, print `Multiple of 5`.', hi: 'Agar `n`, 5 ka multiple hai to `Multiple of 5` print karo.' },
      starter: 'n = 35\n',
      test: c`assert rerun(n=35) == "Multiple of 5"
assert rerun(n=0) == "Multiple of 5", "0 is a multiple of 5 too"
assert rerun(n=12) == "", "12 is not a multiple of 5: print nothing"`,
      solution: 'n = 35\nif n % 5 == 0:\n    print("Multiple of 5")',
    } },
    { exercise: {
      task: { en: 'If `temperature` is above 35, print `Hot day` and then `Drink water` (two lines). After the if, **always** print `Have a good day`.', hi: 'Agar `temperature` 35 se upar hai to `Hot day` aur phir `Drink water` print karo (do lines). if ke baad **hamesha** `Have a good day` print karo.' },
      starter: 'temperature = 40\n',
      test: c`assert rerun(temperature=40) == "Hot day\nDrink water\nHave a good day"
assert rerun(temperature=35) == "Have a good day", "35 is not above 35"
assert rerun(temperature=20) == "Have a good day"`,
      solution: 'temperature = 40\nif temperature > 35:\n    print("Hot day")\n    print("Drink water")\nprint("Have a good day")',
    } },
    { exercise: {
      task: { en: 'If `balance` is less than 500, print `Low balance`.', hi: 'Agar `balance` 500 se kam hai to `Low balance` print karo.' },
      starter: 'balance = 320\n',
      test: c`assert rerun(balance=320) == "Low balance"
assert rerun(balance=500) == ""
assert rerun(balance=9000) == ""`,
      solution: 'balance = 320\nif balance < 500:\n    print("Low balance")',
    } },
    { exercise: {
      task: { en: 'If `username` is exactly `admin`, print `Welcome, admin`.', hi: 'Agar `username` bilkul `admin` hai to `Welcome, admin` print karo.' },
      starter: 'username = "admin"\n',
      test: c`assert rerun(username="admin") == "Welcome, admin"
assert rerun(username="Admin") == "", "Admin with a capital A is a different user"
assert rerun(username="guest") == ""`,
      solution: 'username = "admin"\nif username == "admin":\n    print("Welcome, admin")',
    } },
    { exercise: {
      task: { en: 'Write **three separate** ifs for `n`: print `positive` if n > 0, `even` if n is even, `big` if n > 100. Print them in that order.', hi: '`n` ke liye **teen alag** ifs likho: n > 0 ho to `positive`, n even ho to `even`, n > 100 ho to `big`. Isi order mein print karo.' },
      starter: 'n = 120\n',
      test: c`assert rerun(n=120) == "positive\neven\nbig"
assert rerun(n=7) == "positive"
assert rerun(n=-4) == "even"
assert rerun(n=101) == "positive\nbig"
assert rerun(n=-3) == ""`,
      solution: 'n = 120\nif n > 0:\n    print("positive")\nif n % 2 == 0:\n    print("even")\nif n > 100:\n    print("big")',
    } },
    { exercise: {
      task: { en: 'If `price` is 1000 or more, reduce it by 100. Then **always** print the price.', hi: 'Agar `price` 1000 ya zyada hai to usme se 100 kam karo. Phir **hamesha** price print karo.' },
      starter: 'price = 1500\n',
      test: c`assert rerun(price=1500) == "1400"
assert rerun(price=1000) == "900"
assert rerun(price=999) == "999"`,
      solution: 'price = 1500\nif price >= 1000:\n    price = price - 100\nprint(price)',
    } },
    { exercise: {
      task: { en: 'If `word` has more than 5 letters, print `Long word`, and on the next line the number of letters.', hi: 'Agar `word` mein 5 se zyada letters hain to `Long word` print karo, aur agli line mein letters ki ginti.' },
      starter: 'word = "Bharat"\n',
      test: c`assert rerun(word="Bharat") == "Long word\n6"
assert rerun(word="India") == ""
assert rerun(word="Programming") == "Long word\n11"`,
      solution: 'word = "Bharat"\nif len(word) > 5:\n    print("Long word")\n    print(len(word))',
    } },
    { exercise: {
      task: { en: 'Fix the bug: a failing student should **not** get the certificate message. Only change the indentation.', hi: 'Bug theek karo: fail student ko certificate wala message **nahi** milna chahiye. Sirf indentation badlo.' },
      starter: 'marks = 30\nif marks >= 40:\n    print("Pass")\nprint("Certificate sent")\n',
      test: c`assert rerun(marks=30) == "", "A failing student should see nothing"
assert rerun(marks=70) == "Pass\nCertificate sent"`,
      solution: 'marks = 30\nif marks >= 40:\n    print("Pass")\n    print("Certificate sent")',
    } },
  ],
};
