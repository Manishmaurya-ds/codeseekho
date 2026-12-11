// Python › Getting started › 2. Variables. Original lesson written for CodeSeekho.
const c = String.raw;

export default {
  id: 'variables',
  title: { en: 'Variables: giving names to values', hi: 'Variables: values ko naam dena' },
  blocks: [
    { en: `A program needs to **remember** things: a student's name, a price, a running total, a score that goes up. A **variable** is a **name** that refers to a **value**, so you can use and change that value later.

Think of a variable as a **label** stuck on a box. The label (\`price\`) stays; what's inside the box (500, then 450) can change. In this lesson you'll learn how to create variables, how Python runs an assignment, how to update a variable, the naming rules (and the names you must avoid), assigning several variables at once, swapping two values, and how Python decides the type of a variable on its own.`,
      hi: `Program ko cheezein **yaad rakhni** padti hain: student ka naam, ek price, chalta hua total, badhta hua score. **Variable** ek **naam** hai jo kisi **value** ki taraf ishara karta hai, taaki aap us value ko baad mein use aur badal sako.

Variable ko ek dabbe par chipka **label** samjho. Label (\`price\`) wahi rehta hai; dabbe ke andar ki cheez (500, phir 450) badal sakti hai. Is lesson mein seekhoge variables kaise banate hain, Python assignment kaise chalata hai, variable kaise update karte hain, naming ke niyam (aur kaun se naam bilkul nahi rakhne), ek saath kai variables assign karna, do values swap karna, aur Python apne aap variable ka type kaise tay karta hai.` },

    { h: { en: 'Creating a variable', hi: 'Variable banana' } },
    { en: `You create a variable with an **assignment**: \`name = value\`.

\`\`\`
price = 500
\`\`\`

Read the \`=\` as **"is set to"** or **"gets"**, not "equals". Python does two steps:

1. It works out the **right side** first (here just 500, but it could be \`200 + 300\`).
2. It makes the **name on the left** refer to that value.

After that, writing \`price\` anywhere in your program means "the value stored in price". There's no special keyword like \`var\` or \`int\` in Python: the first assignment creates the variable.`,
      hi: `Variable **assignment** se banta hai: \`name = value\`.

\`\`\`
price = 500
\`\`\`

\`=\` ko **"set hota hai"** ya **"milta hai"** padho, "barabar" nahi. Python do kadam karta hai:

1. Pehle **right side** nikalta hai (yahan sirf 500, lekin \`200 + 300\` bhi ho sakta tha).
2. **Left wale naam** ko us value ki taraf ishara karwa deta hai.

Uske baad program mein kahin bhi \`price\` likhne ka matlab hai "price mein rakhi value". Python mein \`var\` ya \`int\` jaisa koi khaas keyword nahi: pehla assignment hi variable bana deta hai.` },
    { title: { en: 'Storing values and using them', hi: 'Values store karna aur use karna' },
      code: c`name = "Asha"
age = 19
height = 1.62
is_student = True

print(name)
print(age, height, is_student)
print(name, "is", age, "years old")` },
    { how: { en: `- **Lines 1–4** create four variables holding text, a whole number, a decimal number and True/False.
- **Line 6** \`print(name)\` prints the **value** of name, \`Asha\`, not the word "name". Without quotes, \`name\` is a variable; with quotes, \`"name"\` would just be text.
- **Line 7** prints three values with spaces: \`19 1.62 True\`.
- **Line 8** mixes variables and text: \`Asha is 19 years old\`.`,
      hi: `- **Line 1–4** chaar variables banati hain: text, poora number, decimal number aur True/False.
- **Line 6** \`print(name)\` name ki **value** \`Asha\` print karti hai, shabd "name" nahi. Bina quotes ke \`name\` variable hai; quotes ke saath \`"name"\` sirf text hota.
- **Line 7** spaces ke saath teen values: \`19 1.62 True\`.
- **Line 8** variables aur text milati hai: \`Asha is 19 years old\`.` } },
    { title: { en: 'The right side is calculated first', hi: 'Pehle right side calculate hoti hai' },
      code: c`pens = 3
price_per_pen = 12
total = pens * price_per_pen

print("Total:", total)` },
    { how: { en: `- **Line 3** Python first works out \`pens * price_per_pen\` → \`3 * 12\` → 36, then stores 36 in \`total\`.
- Variables make code **readable**: \`pens * price_per_pen\` explains itself; \`3 * 12\` doesn't.
- Change line 1 to 5 and run: the total updates automatically. That's the power of variables.`,
      hi: `- **Line 3** Python pehle \`pens * price_per_pen\` nikalta hai → \`3 * 12\` → 36, phir 36 \`total\` mein rakhta hai.
- Variables code ko **padhne layak** banate hain: \`pens * price_per_pen\` khud samjha deta hai; \`3 * 12\` nahi.
- Line 1 ko 5 karke chalao: total apne aap badal jaata hai. Yahi variables ki taakat hai.` } },

    { h: { en: 'Changing a variable', hi: 'Variable badalna' } },
    { en: `Assigning again gives the variable a **new value**; the old one is forgotten. Python always uses the **latest** value at the moment a line runs.

A very common pattern is to **update a variable using its own value**: \`score = score + 10\`. This looks impossible in maths, but remember \`=\` means "gets": Python calculates \`score + 10\` with the current score, then stores the result back into \`score\`.

To follow such code, programmers draw a **trace table**: one column per variable, one row per line, writing the value after each line runs.`,
      hi: `Dobara assign karne se variable ko **nayi value** milti hai; purani bhula di jaati hai. Python hamesha wahi **latest** value use karta hai jo line chalte waqt hai.

Bahut aam pattern hai **variable ko uski apni value se update karna**: \`score = score + 10\`. Maths mein ye namumkin lagta hai, lekin yaad rakho \`=\` matlab "milta hai": Python current score se \`score + 10\` nikalta hai, phir result wapas \`score\` mein rakhta hai.

Aisa code samajhne ke liye programmers **trace table** banate hain: har variable ka ek column, har line ki ek row, aur har line ke baad ki value likhte hain.` },
    { title: { en: 'A score that changes', hi: 'Badalta hua score' },
      code: c`score = 0
print("Start:", score)

score = score + 10
print("After level 1:", score)

score = score + 25
print("After level 2:", score)

score = score - 5
print("Penalty:", score)` },
    { how: { en: `Trace table:

| Line | score |
|---|---|
| 1 | 0 |
| 4 | 0 + 10 = **10** |
| 7 | 10 + 25 = **35** |
| 10 | 35 − 5 = **30** |

Each print shows the value at that moment: 0, 10, 35, 30.`,
      hi: `Trace table:

| Line | score |
|---|---|
| 1 | 0 |
| 4 | 0 + 10 = **10** |
| 7 | 10 + 25 = **35** |
| 10 | 35 − 5 = **30** |

Har print us samay ki value dikhata hai: 0, 10, 35, 30.` } },
    { title: { en: 'Order matters', hi: 'Order maayne rakhta hai' },
      code: c`a = 5
b = a * 2
a = 100

print(a, b)` },
    { how: { en: `- **Line 2** uses a's value **at that moment** (5) → b becomes 10.
- **Line 3** changes a to 100, but **b doesn't change**. b stores the number 10, not the formula "a × 2".
- Output: \`100 10\`. This surprises many beginners who think b should update like a spreadsheet cell.`,
      hi: `- **Line 2** a ki **us samay** ki value (5) use karti hai → b 10 ban jaata hai.
- **Line 3** a ko 100 kar deti hai, lekin **b nahi badalta**. b number 10 rakhta hai, formula "a × 2" nahi.
- Output: \`100 10\`. Kai beginners hairaan hote hain kyunki unhe lagta hai b spreadsheet cell ki tarah badlega.` } },
    { title: { en: 'Short forms: +=, -=, *=', hi: 'Chhote roop: +=, -=, *=' },
      code: c`balance = 1000
balance += 500     # same as balance = balance + 500
balance -= 200     # same as balance = balance - 200
balance *= 2       # same as balance = balance * 2
print(balance)` },
    { how: { en: `- \`+=\`, \`-=\`, \`*=\` (and \`/=\`, \`//=\`, \`%=\`, \`**=\`) are **augmented assignments**: shortcuts for updating a variable with itself.
- 1000 → +500 → 1500 → −200 → 1300 → ×2 → **2600**.
- You'll use \`+=\` constantly in loops, for running totals and counters.`,
      hi: `- \`+=\`, \`-=\`, \`*=\` (aur \`/=\`, \`//=\`, \`%=\`, \`**=\`) **augmented assignments** hain: variable ko khud se update karne ke shortcut.
- 1000 → +500 → 1500 → −200 → 1300 → ×2 → **2600**.
- Loops mein running totals aur counters ke liye \`+=\` aap baar-baar use karoge.` } },

    { h: { en: 'Naming rules and good names', hi: 'Naming ke niyam aur achhe naam' } },
    { en: `**Rules (breaking them is an error):**

- Use only **letters, digits and underscores** \`_\`. No spaces, no \`-\`, no \`@\`.
- A name **cannot start with a digit**: \`2nd_place\` ✗, \`place_2\` ✓.
- Names are **case-sensitive**: \`Age\`, \`age\` and \`AGE\` are three different variables.
- You can't use Python's **keywords** as names: \`if\`, \`else\`, \`for\`, \`while\`, \`True\`, \`False\`, \`None\`, \`and\`, \`or\`, \`not\`, \`def\`, \`class\`, \`return\`, \`import\`, \`in\`, \`is\`, \`pass\`, \`break\`, \`continue\` and a few more.

**Good habits (style, PEP 8):**

- Use **snake_case**: small letters with underscores, \`total_marks\`, \`price_per_pen\`.
- Choose **meaningful** names: \`marks\` beats \`m\`; \`is_logged_in\` beats \`flag\`.
- Write values that never change (**constants**) in CAPITALS: \`GST_RATE = 18\`, \`PI = 3.14159\`.
- **Never** reuse names of built-in functions like \`print\`, \`input\`, \`list\`, \`str\`, \`sum\`, \`max\`, \`min\`, \`len\`, \`type\`. It's allowed, but it breaks that function for the rest of your program.`,
      hi: `**Niyam (todne par error):**

- Sirf **letters, digits aur underscore** \`_\`. Space, \`-\`, \`@\` nahi.
- Naam **digit se shuru nahi** ho sakta: \`2nd_place\` ✗, \`place_2\` ✓.
- Naam **case-sensitive** hain: \`Age\`, \`age\` aur \`AGE\` teen alag variables.
- Python ke **keywords** naam nahi ban sakte: \`if\`, \`else\`, \`for\`, \`while\`, \`True\`, \`False\`, \`None\`, \`and\`, \`or\`, \`not\`, \`def\`, \`class\`, \`return\`, \`import\`, \`in\`, \`is\`, \`pass\`, \`break\`, \`continue\` aur kuch aur.

**Achhi aadatein (style, PEP 8):**

- **snake_case** use karo: small letters aur underscores, \`total_marks\`, \`price_per_pen\`.
- **Matlab wale** naam chuno: \`m\` se \`marks\` behtar; \`flag\` se \`is_logged_in\` behtar.
- Kabhi na badalne wali values (**constants**) CAPITALS mein: \`GST_RATE = 18\`, \`PI = 3.14159\`.
- \`print\`, \`input\`, \`list\`, \`str\`, \`sum\`, \`max\`, \`min\`, \`len\`, \`type\` jaise built-in functions ke naam **kabhi** dobara use mat karo. Allowed hai, lekin program ke baaki hisse ke liye wo function toot jaata hai.` },
    { title: { en: 'Seeing all keywords and testing names', hi: 'Saare keywords dekhna aur naam test karna' },
      code: c`import keyword

print(len(keyword.kwlist), "keywords")
print(keyword.kwlist)
print(keyword.iskeyword("for"), keyword.iskeyword("marks"))
print("total_marks".isidentifier(), "2nd_place".isidentifier(), "my-name".isidentifier())` },
    { how: { en: `- **Line 1** loads Python's \`keyword\` module.
- **Lines 3–4** print how many keywords there are and the full list.
- **Line 5** \`iskeyword\` checks a word: \`for\` is a keyword (True), \`marks\` is not (False).
- **Line 6** \`.isidentifier()\` says whether text is a **valid name**: \`total_marks\` ✓, \`2nd_place\` ✗ (starts with a digit), \`my-name\` ✗ (has a dash).`,
      hi: `- **Line 1** Python ka \`keyword\` module laati hai.
- **Line 3–4** kitne keywords hain aur poori list print karti hain.
- **Line 5** \`iskeyword\` ek shabd check karta hai: \`for\` keyword hai (True), \`marks\` nahi (False).
- **Line 6** \`.isidentifier()\` batata hai ki text **sahi naam** hai ya nahi: \`total_marks\` ✓, \`2nd_place\` ✗ (digit se shuru), \`my-name\` ✗ (dash hai).` } },
    { run: false, code: c`2nd_place = "Ravi"     # SyntaxError: invalid decimal literal
my-name = "Asha"       # SyntaxError: cannot assign to expression
class = "10A"          # SyntaxError: invalid syntax (class is a keyword)
print(Age)             # NameError: name 'Age' is not defined (you created age, not Age)

sum = 10               # allowed, but now sum is a number...
print(sum([1, 2, 3]))  # TypeError: 'int' object is not callable` },

    { h: { en: 'Several variables at once, and swapping', hi: 'Ek saath kai variables, aur swapping' } },
    { en: `- **Multiple assignment:** \`a, b, c = 1, 2, 3\` gives each name the value in the same position. The number of names and values must match.
- **Same value to many names:** \`x = y = z = 0\`.
- **Swapping** two variables: in most languages you need a third "temporary" variable. Python can do it in one line: \`a, b = b, a\`. The right side is worked out first (making a pair of the old values), then unpacked into the names.`,
      hi: `- **Multiple assignment:** \`a, b, c = 1, 2, 3\` har naam ko usi position ki value deta hai. Naamon aur values ki ginti barabar honi chahiye.
- **Kai naamon ko ek value:** \`x = y = z = 0\`.
- Do variables **swap** karna: zyaadatar languages mein teesra "temporary" variable chahiye. Python ek line mein kar deta hai: \`a, b = b, a\`. Pehle right side banti hai (purani values ka jodha), phir naamon mein khul jaati hai.` },
    { title: { en: 'Multiple assignment and swapping', hi: 'Multiple assignment aur swapping' },
      code: c`name, city, marks = "Ravi", "Pune", 85
print(name, city, marks)

x = y = z = 0
print(x, y, z)

a = 10
b = 20
a, b = b, a
print("a =", a, "b =", b)

# The classic way with a temporary variable
p = 1
q = 2
temp = p
p = q
q = temp
print("p =", p, "q =", q)` },
    { how: { en: `- **Line 1** three names get three values in order.
- **Line 4** all three names refer to 0.
- **Line 9** the right side \`b, a\` becomes the pair (20, 10); then a gets 20 and b gets 10. Output: \`a = 20 b = 10\`.
- **Lines 13–17** the temporary-variable way: save p, copy q into p, put the saved value into q. It works too, but Python's one-liner is cleaner.`,
      hi: `- **Line 1** teen naamon ko order mein teen values.
- **Line 4** teeno naam 0 ki taraf.
- **Line 9** right side \`b, a\` jodha (20, 10) banti hai; phir a ko 20 aur b ko 10. Output: \`a = 20 b = 10\`.
- **Line 13–17** temporary variable wala tareeka: p bacha lo, q ko p mein copy karo, bachi value q mein daalo. Ye bhi chalta hai, lekin Python ka one-liner saaf hai.` } },
    { run: false, code: c`a, b = 1, 2, 3     # ValueError: too many values to unpack (expected 2)
a, b, c = 1, 2     # ValueError: not enough values to unpack (expected 3, got 2)` },

    { h: { en: 'Variables have no fixed type', hi: 'Variables ka koi fixed type nahi' } },
    { en: `In languages like C or Java you must declare a type (\`int age;\`). Python is **dynamically typed**: the **value** has a type, and a variable can refer to a value of any type, even a different type later. Use \`type(x)\` to see the type of the value currently stored. This is flexible, but changing a variable's type midway usually makes code confusing, so avoid it.`,
      hi: `C ya Java jaisi languages mein type batana padta hai (\`int age;\`). Python **dynamically typed** hai: **value** ka type hota hai, aur variable kisi bhi type ki value ki taraf ishara kar sakta hai, baad mein alag type ki bhi. Abhi rakhi value ka type dekhne ke liye \`type(x)\`. Ye lachila hai, lekin beech mein variable ka type badalna aam taur par code ko uljhaata hai, isliye bacho.` },
    { title: { en: 'One name, different types', hi: 'Ek naam, alag types' },
      code: c`x = 42
print(x, type(x))

x = "forty-two"
print(x, type(x))

x = 4.2
print(x, type(x))` },
    { how: { en: `- The same name \`x\` refers to an \`int\`, then a \`str\`, then a \`float\`.
- \`type(x)\` reports the type of the **current** value each time.
- The next lesson explores every basic type and how to convert between them.`,
      hi: `- Ek hi naam \`x\` pehle \`int\`, phir \`str\`, phir \`float\` ki taraf.
- \`type(x)\` har baar **current** value ka type batata hai.
- Agla lesson har basic type aur unke beech conversion samjhata hai.` } },

    { h: { en: 'Deleting a variable, and using one too early', hi: 'Variable delete karna, aur bahut jaldi use karna' } },
    { en: `- \`del name\` removes a variable. Using it afterwards gives \`NameError\`.
- Using a variable **before** assigning it also gives \`NameError: name '...' is not defined\`. Python runs top to bottom, so the assignment must come first. A typo in the name (\`totl\` instead of \`total\`) causes the same error: read the name in the message carefully.`,
      hi: `- \`del name\` variable hata deta hai. Uske baad use karne par \`NameError\`.
- Variable ko assign karne se **pehle** use karna bhi \`NameError: name '...' is not defined\` deta hai. Python upar se neeche chalta hai, isliye assignment pehle aana chahiye. Naam mein typo (\`total\` ki jagah \`totl\`) se bhi yahi error aata hai: message mein naam dhyaan se padho.` },
    { run: false, code: c`print(total)       # NameError: name 'total' is not defined (used before it exists)
total = 50

marks = 90
del marks
print(marks)       # NameError: name 'marks' is not defined` },

    { h: { en: 'Practice: quick check', hi: 'Practice: jaldi check' } },
    { quiz: [
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'x = 7\nprint(x)', options: ['x', '7', '"7"', 'Error'], answer: 1, out: true,
        why: { en: 'Without quotes, x means the value stored in x.', hi: 'Bina quotes ke x matlab x mein rakhi value.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'x = 7\nprint("x")', options: ['x', '7'], answer: 0, out: true,
        why: { en: 'With quotes it is the text "x".', hi: 'Quotes ke saath ye text "x" hai.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'a = 3\na = a + 4\nprint(a)', answer: '7', out: true,
        why: { en: 'a + 4 is calculated with the old a (3), then stored back.', hi: 'a + 4 purane a (3) se nikalta hai, phir wapas store hota hai.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'a = 2\nb = a * 5\na = 50\nprint(b)', answer: '10', out: true,
        why: { en: 'b got the value 10 when line 2 ran; changing a later does not change b.', hi: 'Line 2 chalte waqt b ko 10 mila; baad mein a badalne se b nahi badalta.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'n = 10\nn += 5\nn *= 2\nn -= 1\nprint(n)', answer: '29', out: true,
        why: { en: '10 → 15 → 30 → 29.', hi: '10 → 15 → 30 → 29.' } },
      { q: { en: 'Select all valid variable names.', hi: 'Saare sahi variable names chuno.' }, options: ['total_marks', '2nd', 'my-name', '_temp', 'class', 'Marks2'], answer: [0, 3, 5],
        why: { en: '2nd starts with a digit, my-name has a dash, class is a keyword.', hi: '2nd digit se shuru, my-name mein dash, class keyword hai.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'a, b = 1, 2\na, b = b, a\nprint(a, b)', options: ['1 2', '2 1', '2 2', '1 1'], answer: 1, out: true,
        why: { en: 'The values are swapped.', hi: 'Values swap ho gayi.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'a = 1\nb = 2\na = b\nb = a\nprint(a, b)', options: ['2 1', '2 2', '1 1', '1 2'], answer: 1, out: true,
        why: { en: 'This is a wrong swap: after a = b, the old value of a is lost, so both become 2.', hi: 'Ye galat swap hai: a = b ke baad a ki purani value kho jaati hai, isliye dono 2.' } },
      { q: { en: 'Are `Score` and `score` the same variable?', hi: 'Kya `Score` aur `score` ek hi variable hain?' }, options: [{ en: 'Yes', hi: 'Haan' }, { en: 'No, Python is case-sensitive', hi: 'Nahi, Python case-sensitive hai' }], answer: 1,
        why: { en: 'Capital and small letters make different names.', hi: 'Capital aur small letters alag naam banate hain.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'x = "5"\nprint(type(x))', options: ["<class 'int'>", "<class 'str'>", "<class 'float'>"], answer: 1, out: true,
        why: { en: '"5" in quotes is a string.', hi: 'Quotes wala "5" string hai.' } },
      { q: { en: 'Which error do you get from `a, b = 1, 2, 3`?', hi: '`a, b = 1, 2, 3` se kaunsa error aata hai?' }, options: ['NameError', 'ValueError', 'TypeError', 'SyntaxError'], answer: 1,
        why: { en: 'Too many values to unpack into two names.', hi: 'Do naamon mein khulne ke liye bahut zyada values.' } },
      { q: { en: 'Why is `sum = 0` a bad idea?', hi: '`sum = 0` buri idea kyun hai?' }, options: [{ en: 'It is a SyntaxError', hi: 'Ye SyntaxError hai' }, { en: 'It hides the built-in sum() function', hi: 'Ye built-in sum() function ko chhupa deta hai' }, { en: 'Variables cannot hold 0', hi: 'Variables 0 nahi rakh sakte' }], answer: 1,
        why: { en: 'After it, sum([1, 2]) fails with TypeError. Use total instead.', hi: 'Uske baad sum([1, 2]) TypeError deta hai. total use karo.' } },
    ] },

    { h: { en: 'Practice: write the code', hi: 'Practice: code likho' } },
    { exercise: { task: { en: 'Create a variable `city` holding `"Varanasi"` and print it.', hi: '`city` variable banao jisme `"Varanasi"` ho aur use print karo.' }, starter: '', expect: 'Varanasi',
      test: null, solution: 'city = "Varanasi"\nprint(city)' } },
    { exercise: { task: { en: '`length` and `width` of a rectangle are given. Store the area in `area` and print it.', hi: 'Rectangle ki `length` aur `width` di hai. Area `area` mein rakho aur print karo.' }, starter: 'length = 12\nwidth = 5\n',
      test: c`assert rerun(length=12, width=5) == "60"
assert rerun(length=3, width=7) == "21"
assert "area" in globals(), "Create a variable named area"`, solution: 'length = 12\nwidth = 5\narea = length * width\nprint(area)' } },
    { exercise: { task: { en: 'Print `Asha is 19 years old` using the variables `name` and `age` (not by typing Asha or 19 in the print).', hi: '`name` aur `age` variables se `Asha is 19 years old` print karo (print mein Asha ya 19 type karke nahi).' }, starter: 'name = "Asha"\nage = 19\n',
      test: c`assert rerun(name="Asha", age=19) == "Asha is 19 years old"
assert rerun(name="Ravi", age=25) == "Ravi is 25 years old"`, solution: 'name = "Asha"\nage = 19\nprint(name, "is", age, "years old")' } },
    { exercise: { task: { en: 'Start with `score = 0`. Add 10, then add 20, then subtract 5, each on its own line, then print `score`.', hi: '`score = 0` se shuru karo. 10 jodo, phir 20 jodo, phir 5 ghatao, har ek alag line mein, phir `score` print karo.' }, starter: 'score = 0\n',
      test: c`import linecache
assert rerun() == "25"
src = "".join(linecache.getlines("main.py"))
assert "25" not in src, "Update score step by step instead of typing 25"`, solution: 'score = 0\nscore = score + 10\nscore = score + 20\nscore = score - 5\nprint(score)' } },
    { exercise: { task: { en: 'Do the same as the last exercise but with `+=` and `-=`.', hi: 'Pichhli exercise wala hi kaam `+=` aur `-=` se karo.' }, starter: 'score = 0\n',
      test: c`import linecache
src = "".join(linecache.getlines("main.py"))
assert "+=" in src and "-=" in src, "Use += and -="
assert rerun() == "25"`, solution: 'score = 0\nscore += 10\nscore += 20\nscore -= 5\nprint(score)' } },
    { exercise: { task: { en: 'Swap the values of `a` and `b` in **one line**, then print `a b`.', hi: '`a` aur `b` ki values **ek line** mein swap karo, phir `a b` print karo.' }, starter: 'a = 5\nb = 9\n',
      test: c`assert rerun(a=5, b=9) == "9 5"
assert rerun(a="x", b="y") == "y x"`, solution: 'a = 5\nb = 9\na, b = b, a\nprint(a, b)' } },
    { exercise: { task: { en: 'Swap `p` and `q` the classic way, using a `temp` variable. Print `p q`.', hi: '`p` aur `q` ko classic tareeke se `temp` variable ke saath swap karo. `p q` print karo.' }, starter: 'p = 1\nq = 2\n',
      test: c`import linecache
assert "temp" in "".join(linecache.getlines("main.py")), "Use a variable named temp"
assert rerun(p=1, q=2) == "2 1"
assert rerun(p=7, q=3) == "3 7"`, solution: 'p = 1\nq = 2\ntemp = p\np = q\nq = temp\nprint(p, q)' } },
    { exercise: { task: { en: 'Assign `"Python"`, `"SQL"` and `"HTML"` to `c1`, `c2`, `c3` in **one line**, then print them separated by ` | `.', hi: '`"Python"`, `"SQL"` aur `"HTML"` ko **ek line** mein `c1`, `c2`, `c3` mein rakho, phir unhe ` | ` se alag karke print karo.' }, starter: '', expect: 'Python | SQL | HTML',
      solution: 'c1, c2, c3 = "Python", "SQL", "HTML"\nprint(c1, c2, c3, sep=" | ")' } },
    { exercise: { task: { en: 'A shop has `GST_RATE = 18` (percent). For `price`, store the tax in `tax` (`price * GST_RATE / 100`) and print `Tax: X` and then `Total: Y`.', hi: 'Dukaan ka `GST_RATE = 18` (percent) hai. `price` ke liye tax `tax` mein rakho (`price * GST_RATE / 100`) aur `Tax: X` phir `Total: Y` print karo.' }, starter: 'GST_RATE = 18\nprice = 500\n',
      test: c`assert rerun(price=500) == "Tax: 90.0\nTotal: 590.0"
assert rerun(price=100) == "Tax: 18.0\nTotal: 118.0"`, solution: 'GST_RATE = 18\nprice = 500\ntax = price * GST_RATE / 100\nprint("Tax:", tax)\nprint("Total:", price + tax)' } },
    { exercise: { task: { en: 'Convert `celsius` to Fahrenheit (`F = C * 9 / 5 + 32`), store it in `fahrenheit`, and print it.', hi: '`celsius` ko Fahrenheit mein badlo (`F = C * 9 / 5 + 32`), `fahrenheit` mein rakho, aur print karo.' }, starter: 'celsius = 37\n',
      test: c`assert rerun(celsius=37) == "98.6"
assert rerun(celsius=0) == "32.0"
assert rerun(celsius=100) == "212.0"`, solution: 'celsius = 37\nfahrenheit = celsius * 9 / 5 + 32\nprint(fahrenheit)' } },
    { exercise: { task: { en: 'Three test scores `t1`, `t2`, `t3` are given. Store their total in `total` and average in `average`, then print both on separate lines.', hi: 'Teen test scores `t1`, `t2`, `t3` diye hain. Total `total` mein aur average `average` mein rakho, phir dono alag lines mein print karo.' }, starter: 't1 = 80\nt2 = 70\nt3 = 90\n',
      test: c`assert rerun(t1=80, t2=70, t3=90) == "240\n80.0"
assert rerun(t1=10, t2=20, t3=33) == "63\n21.0"`, solution: 't1 = 80\nt2 = 70\nt3 = 90\ntotal = t1 + t2 + t3\naverage = total / 3\nprint(total)\nprint(average)' } },
    { exercise: { task: { en: 'Fix the code: it should print `Total marks: 270`.', hi: 'Code theek karo: ye `Total marks: 270` print kare.' }, starter: 'maths = 90\nscience = 85\n2nd_language = 95\ntotal marks = maths + science + 2nd_language\nprint("Total marks:", total marks)\n',
      expect: 'Total marks: 270', solution: 'maths = 90\nscience = 85\nlanguage_2 = 95\ntotal_marks = maths + science + language_2\nprint("Total marks:", total_marks)' } },
    { exercise: { task: { en: 'Rotate three variables: `a` gets b\'s value, `b` gets c\'s, `c` gets a\'s (old values). Do it in one line and print `a b c`.', hi: 'Teen variables ghumao: `a` ko b ki value, `b` ko c ki, `c` ko a ki (purani values). Ek line mein karo aur `a b c` print karo.' }, starter: 'a = 1\nb = 2\nc = 3\n',
      test: c`assert rerun(a=1, b=2, c=3) == "2 3 1"
assert rerun(a="x", b="y", c="z") == "y z x"`, solution: 'a = 1\nb = 2\nc = 3\na, b, c = b, c, a\nprint(a, b, c)' } },
    { exercise: { task: { en: 'A bank adds 5% interest each year. Starting from `amount`, update `amount` **three times** with `*=` (one line per year) and print it rounded to 2 decimals with `round(amount, 2)`.', hi: 'Bank har saal 5% byaaj jodta hai. `amount` se shuru karke `*=` se **teen baar** update karo (har saal ek line) aur `round(amount, 2)` se 2 decimal tak print karo.' }, starter: 'amount = 10000\n',
      test: c`import linecache
src = "".join(linecache.getlines("main.py"))
assert src.count("*=") == 3, "Use *= three times"
assert rerun(amount=10000) == "11576.25"
assert rerun(amount=2000) == "2315.25"`, solution: 'amount = 10000\namount *= 1.05\namount *= 1.05\namount *= 1.05\nprint(round(amount, 2))' } },
    { exercise: { task: { en: '`total_seconds` is given. Store the minutes in `minutes` (`total_seconds // 60`) and the leftover seconds in `seconds` (`total_seconds % 60`). Print `M min S sec`.', hi: '`total_seconds` diya hai. Minutes `minutes` mein (`total_seconds // 60`) aur bache seconds `seconds` mein (`total_seconds % 60`) rakho. `M min S sec` print karo.' }, starter: 'total_seconds = 500\n',
      test: c`assert rerun(total_seconds=500) == "8 min 20 sec"
assert rerun(total_seconds=59) == "0 min 59 sec"
assert rerun(total_seconds=3600) == "60 min 0 sec"`, solution: 'total_seconds = 500\nminutes = total_seconds // 60\nseconds = total_seconds % 60\nprint(minutes, "min", seconds, "sec")' } },
    { exercise: { task: { en: 'Trace and fix: this tries to swap `x` and `y` but prints `8 8`. Make it print the swapped values correctly **without** using a temp variable or tuple swap: use maths (`x = x + y`, ...).', hi: 'Trace karke theek karo: ye `x` aur `y` swap karna chahta hai lekin `8 8` print karta hai. **Bina** temp variable ya tuple swap ke, maths se (`x = x + y`, ...) sahi swap karo.' }, starter: 'x = 3\ny = 8\nx = y\ny = x\nprint(x, y)\n',
      test: c`import linecache
src = "".join(linecache.getlines("main.py"))
assert "temp" not in src and "x, y = y, x" not in src.replace(" ", " "), "Use the maths trick"
assert rerun(x=3, y=8) == "8 3"
assert rerun(x=10, y=-4) == "-4 10"`, solution: 'x = 3\ny = 8\nx = x + y\ny = x - y\nx = x - y\nprint(x, y)' } },
  ],
};
