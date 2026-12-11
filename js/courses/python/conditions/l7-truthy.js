// Python › Making decisions › 7. Truthy and falsy values, None, and conditional expressions. Original lesson.
const c = String.raw;

export default {
  id: 'truthy-ternary',
  title: { en: 'Truthy and falsy values, None, and the one-line if', hi: 'Truthy aur falsy values, None, aur ek-line wala if' },
  blocks: [
    { en: `So far every condition has been a comparison that gives True or False. But Python lets you put **any value** after \`if\`: a number, a string, a list. Python then asks "does this value count as True?" Values that count as True are called **truthy**; values that count as False are **falsy**.

This lesson covers which values are falsy, the idioms that use this (\`if name:\`, \`if not items:\`), how to test for \`None\` and give a default, and the **conditional expression** \`x if condition else y\`, which picks one of two values in a single line.`,
      hi: `Ab tak har condition ek comparison thi jo True ya False deti thi. Lekin Python \`if\` ke baad **koi bhi value** rakhne deta hai: number, string, list. Phir Python poochhta hai "kya ye value True gini jaati hai?" True gini jaane wali values **truthy** kehlaati hain; False gini jaane wali **falsy**.

Is lesson mein: kaunsi values falsy hain, inka use karne wale idioms (\`if name:\`, \`if not items:\`), \`None\` kaise test karein aur default kaise dein, aur **conditional expression** \`x if condition else y\`, jo ek line mein do values mein se ek chunta hai.` },

    { h: { en: 'Which values are falsy?', hi: 'Kaunsi values falsy hain?' } },
    { en: `The list of falsy values is short. **Everything else is truthy.**

| Falsy value | What it is |
|---|---|
| \`False\` | the Boolean False |
| \`None\` | "no value" |
| \`0\`, \`0.0\` | zero (any number type) |
| \`""\` | an empty string |
| \`[]\`, \`()\`, \`{}\`, \`set()\` | empty list, tuple, dictionary, set |
| \`range(0)\` | an empty range |

So \`"0"\` (a string containing the character 0) is **truthy**, \`" "\` (a space) is **truthy**, \`[0]\` (a list with one item) is **truthy**, and \`-1\` is **truthy**. You can always check with the built-in \`bool()\` function.`,
      hi: `Falsy values ki list chhoti hai. **Baaki sab truthy hai.**

| Falsy value | Kya hai |
|---|---|
| \`False\` | Boolean False |
| \`None\` | "koi value nahi" |
| \`0\`, \`0.0\` | zero (kisi bhi number type ka) |
| \`""\` | khaali string |
| \`[]\`, \`()\`, \`{}\`, \`set()\` | khaali list, tuple, dictionary, set |
| \`range(0)\` | khaali range |

Isliye \`"0"\` (jisme character 0 hai wo string) **truthy** hai, \`" "\` (ek space) **truthy** hai, \`[0]\` (ek item wali list) **truthy** hai, aur \`-1\` **truthy** hai. Built-in \`bool()\` function se hamesha check kar sakte ho.` },
    { title: { en: 'Testing values with bool()', hi: 'bool() se values test karna' },
      code: c`print(bool(0), bool(42), bool(-1))
print(bool(""), bool("hello"), bool(" "), bool("0"))
print(bool([]), bool([0]), bool({}), bool({"a": 1}))
print(bool(None), bool(0.0), bool(0.1))` },
    { how: { en: `- **Line 1** zero is falsy; 42 and -1 are truthy (any non-zero number).
- **Line 2** only the empty string is falsy. A space or the text "0" is still a non-empty string → truthy.
- **Line 3** empty containers are falsy; a list holding one item (even 0) is truthy, because it is not empty.
- **Line 4** None and 0.0 are falsy; 0.1 is truthy.`,
      hi: `- **Line 1** zero falsy hai; 42 aur -1 truthy (koi bhi non-zero number).
- **Line 2** sirf khaali string falsy hai. Space ya text "0" bhi non-empty string hai → truthy.
- **Line 3** khaali containers falsy; ek item wali list (chahe 0 ho) truthy, kyunki khaali nahi hai.
- **Line 4** None aur 0.0 falsy; 0.1 truthy.` } },

    { h: { en: 'Idioms that use truthiness', hi: 'Truthiness use karne wale idioms' } },
    { en: `Pythonic code uses truthiness to keep conditions short:

- \`if name:\` instead of \`if name != "":\` → "if a name was typed"
- \`if not items:\` instead of \`if len(items) == 0:\` → "if the list is empty"
- \`if count:\` → "if count is not zero"

Be careful when **0 is a valid value**: if a quiz score can be 0, \`if score:\` treats a real score of 0 as "missing". Then write the exact check you mean, such as \`if score is not None:\`.`,
      hi: `Pythonic code conditions chhoti rakhne ke liye truthiness use karta hai:

- \`if name != "":\` ki jagah \`if name:\` → "agar naam likha gaya"
- \`if len(items) == 0:\` ki jagah \`if not items:\` → "agar list khaali hai"
- \`if count:\` → "agar count zero nahi hai"

Dhyaan do jab **0 ek sahi value ho**: agar quiz score 0 ho sakta hai, to \`if score:\` asli 0 score ko "missing" maan lega. Tab wahi exact check likho jo matlab hai, jaise \`if score is not None:\`.` },
    { title: { en: 'Empty or not?', hi: 'Khaali hai ya nahi?' },
      code: c`name = ""
cart = ["pen", "notebook"]
messages = []

if name:
    print("Hello,", name)
else:
    print("Please type your name")

if cart:
    print("Items in cart:", len(cart))

if not messages:
    print("No new messages")` },
    { how: { en: `- **Line 5** \`name\` is "", which is falsy → the \`else\` runs: "Please type your name".
- **Line 10** \`cart\` has 2 items → truthy → "Items in cart: 2".
- **Line 13** \`messages\` is empty → falsy → \`not\` makes it True → "No new messages".`,
      hi: `- **Line 5** \`name\` "" hai, jo falsy hai → \`else\` chalta hai: "Please type your name".
- **Line 10** \`cart\` mein 2 items → truthy → "Items in cart: 2".
- **Line 13** \`messages\` khaali hai → falsy → \`not\` use True banata hai → "No new messages".` } },
    { title: { en: 'When 0 is a real answer', hi: 'Jab 0 asli jawab ho' },
      code: c`score = 0

if score:
    print("Truthiness says: you have a score")
else:
    print("Truthiness says: no score?!")

if score is not None:
    print("Exact check says: your score is", score)` },
    { how: { en: `- **Line 3** 0 is falsy, so the program wrongly says "no score".
- **Line 8** the exact check \`score is not None\` asks the real question, "was a score recorded?" → True → "your score is 0".
- Use truthiness for "empty vs not empty"; use exact comparisons when 0, "" or False are meaningful values.`,
      hi: `- **Line 3** 0 falsy hai, isliye program galat kehta hai "no score".
- **Line 8** exact check \`score is not None\` asli sawaal poochhta hai, "kya score record hua?" → True → "your score is 0".
- "Khaali bandaam non-khaali" ke liye truthiness; jab 0, "" ya False ka matlab ho tab exact comparison.` } },

    { h: { en: 'None, and giving a default', hi: 'None, aur default dena' } },
    { en: `\`None\` means "no value (yet)". It is often used for "not found", "not answered" or "not set". Test it with **\`is None\`** / **\`is not None\`**, never \`== None\`.

A common job is "if a variable is None, give it a default value". Two ways:

\`\`\`
if city is None:      # clear and exact
    city = "Delhi"

city = city or "Delhi"   # short, but also replaces "" and 0
\`\`\`

The \`or\` version replaces **any falsy value**, not just \`None\`. Use it when an empty string should also get the default; use the \`is None\` version when only "missing" should.`,
      hi: `\`None\` ka matlab "koi value nahi (abhi tak)". Ye aksar "nahi mila", "jawab nahi diya" ya "set nahi hua" ke liye use hota hai. Ise **\`is None\`** / **\`is not None\`** se test karo, \`== None\` se kabhi nahi.

Ek aam kaam hai "agar variable None hai to use default value do". Do tareeke:

\`\`\`
if city is None:      # saaf aur exact
    city = "Delhi"

city = city or "Delhi"   # chhota, lekin "" aur 0 ko bhi badal deta hai
\`\`\`

\`or\` wala version **har falsy value** badal deta hai, sirf \`None\` nahi. Jab khaali string ko bhi default milna chahiye tab ye use karo; jab sirf "missing" ko milna chahiye tab \`is None\` wala.` },
    { title: { en: 'Defaults for missing values', hi: 'Missing values ke liye default' },
      code: c`city = None
if city is None:
    city = "Delhi"
print("City:", city)

nickname = ""
nickname = nickname or "No nickname"
print("Nickname:", nickname)

discount = 0
if discount is None:
    discount = 10
print("Discount:", discount)` },
    { how: { en: `- **Lines 1–3** \`city\` is None → gets "Delhi".
- **Lines 6–7** \`nickname\` is "" (falsy) → \`or\` gives "No nickname".
- **Lines 10–12** \`discount\` is 0, which is a real value ("no discount"). \`is None\` is False, so it stays 0. With \`discount = discount or 10\` it would wrongly become 10.`,
      hi: `- **Line 1–3** \`city\` None hai → "Delhi" milta hai.
- **Line 6–7** \`nickname\` "" hai (falsy) → \`or\` "No nickname" deta hai.
- **Line 10–12** \`discount\` 0 hai, jo asli value hai ("koi discount nahi"). \`is None\` False hai, isliye 0 hi rehta hai. \`discount = discount or 10\` hota to galti se 10 ban jaata.` } },

    { h: { en: 'The conditional expression: x if condition else y', hi: 'Conditional expression: x if condition else y' } },
    { en: `When an if/else only **chooses a value**, Python has a one-line form called the **conditional expression** (other languages call it the *ternary operator*):

\`\`\`
value = value_if_true if condition else value_if_false
\`\`\`

Read it like English: "\`status\` is **"Pass" if** marks ≥ 40, **else** "Fail"." It is an *expression*, so you can use it anywhere a value is allowed: in an assignment, inside \`print()\`, in a calculation.

Rules of thumb:

- Use it for **simple value choices**. If either branch needs several statements, write a normal if/else.
- Both parts \`if\` and \`else\` are required. \`x if c\` alone is a SyntaxError.
- Conditional expressions **can** be chained (\`a if c1 else b if c2 else d\`), but more than one level quickly becomes hard to read. Prefer \`elif\` then.`,
      hi: `Jab if/else sirf **ek value chunta hai**, to Python ka ek-line wala roop hai **conditional expression** (doosri languages ise *ternary operator* kehti hain):

\`\`\`
value = value_if_true if condition else value_if_false
\`\`\`

Ise English ki tarah padho: "\`status\` hai **"Pass" agar** marks ≥ 40, **warna** "Fail"." Ye ek *expression* hai, isliye jahan value chal sakti hai wahan use kar sakte ho: assignment mein, \`print()\` ke andar, calculation mein.

Seedhe niyam:

- Ise **saadi value choice** ke liye use karo. Kisi branch mein kai statements chahiye hon to normal if/else likho.
- \`if\` aur \`else\` dono hisse zaroori hain. Akela \`x if c\` SyntaxError hai.
- Conditional expressions chain **ho sakte** hain (\`a if c1 else b if c2 else d\`), lekin ek se zyada level jaldi hi padhna mushkil kar deta hai. Tab \`elif\` behtar hai.` },
    { title: { en: 'Pass or Fail in one line', hi: 'Ek line mein Pass ya Fail' },
      code: c`marks = 58

status = "Pass" if marks >= 40 else "Fail"
print(status)

# The same thing written as a normal if/else
if marks >= 40:
    status = "Pass"
else:
    status = "Fail"
print(status)` },
    { how: { en: `- **Line 3** Python evaluates the condition in the middle, \`58 >= 40\` → True, so the whole expression becomes the **left** value, "Pass", which is stored in \`status\`.
- **Lines 7–10** do exactly the same in four lines. Both are correct; the one-liner is neater for simple choices like this.`,
      hi: `- **Line 3** Python beech wali condition nikalta hai, \`58 >= 40\` → True, isliye poora expression **left** wali value "Pass" ban jaata hai, jo \`status\` mein jaati hai.
- **Line 7–10** chaar lines mein bilkul yahi karti hain. Dono sahi hain; aisi saadi choice ke liye one-liner saaf hai.` } },
    { title: { en: 'Conditional expressions inside other code', hi: 'Doosre code ke andar conditional expressions' },
      code: c`n = 7
print(n, "is", "even" if n % 2 == 0 else "odd")

items = 1
print("You have", items, "item" if items == 1 else "items")

price = 1200
delivery = 0 if price >= 499 else 40
print("Total:", price + delivery)

a, b = 14, 31
print("Bigger:", a if a > b else b)` },
    { how: { en: `- **Line 2** the expression sits directly inside \`print()\`: 7 % 2 is 1, so "odd".
- **Line 5** picks singular or plural: "You have 1 item".
- **Line 8** free delivery for orders of 499 or more: delivery is 0 → Total: 1200.
- **Line 12** the bigger of two numbers in one line: 31.`,
      hi: `- **Line 2** expression seedha \`print()\` ke andar hai: 7 % 2, 1 hai, isliye "odd".
- **Line 5** ekvachan ya bahuvachan chunti hai: "You have 1 item".
- **Line 8** 499 ya zyada ke order par free delivery: delivery 0 → Total: 1200.
- **Line 12** ek line mein do numbers mein bada: 31.` } },
    { title: { en: 'Chained conditional expression (use sparingly)', hi: 'Chained conditional expression (kam use karo)' },
      code: c`n = 0

sign = "positive" if n > 0 else "negative" if n < 0 else "zero"
print(sign)

# Clearer with elif:
if n > 0:
    sign = "positive"
elif n < 0:
    sign = "negative"
else:
    sign = "zero"
print(sign)` },
    { how: { en: `- **Line 3** reads as \`"positive" if n > 0 else ("negative" if n < 0 else "zero")\`. For 0, the first condition is False, the second is False → "zero".
- It works, but the elif version below is easier to read and change. Use chained one-liners only for very short cases.`,
      hi: `- **Line 3** aise padhi jaati hai: \`"positive" if n > 0 else ("negative" if n < 0 else "zero")\`. 0 ke liye pehli condition False, doosri False → "zero".
- Ye chalta hai, lekin neeche wala elif version padhne aur badalne mein aasaan hai. Chained one-liners sirf bahut chhote cases ke liye.` } },
    { run: false, code: c`status = "Pass" if marks >= 40          # SyntaxError: the else part is required

x if x > 0 else print("negative")       # works, but don't use expressions for actions:
                                       # write a normal if statement instead` },

    { h: { en: 'Practice: quick check', hi: 'Practice: jaldi check' } },
    { quiz: [
      { q: { en: 'Select all values that are falsy.', hi: 'Jitni values falsy hain, sab chuno.' }, options: ['0', '"0"', '[]', 'None', '" "', '-1'], answer: [0, 2, 3],
        why: { en: '"0" and " " are non-empty strings, -1 is non-zero: all truthy.', hi: '"0" aur " " non-empty strings hain, -1 non-zero hai: sab truthy.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print(bool("False"))', options: ['True', 'False', 'Error'], answer: 0, out: true,
        why: { en: '"False" is a non-empty string, so it is truthy.', hi: '"False" ek non-empty string hai, isliye truthy hai.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'items = []\nif items:\n    print("has items")\nelse:\n    print("empty")', options: ['has items', 'empty'], answer: 1, out: true,
        why: { en: 'An empty list is falsy.', hi: 'Khaali list falsy hai.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'n = 0\nprint("yes" if n else "no")', answer: 'no', out: true,
        why: { en: '0 is falsy, so the else value is chosen.', hi: '0 falsy hai, isliye else wali value chuni jaati hai.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'marks = 39\nprint("Pass" if marks >= 40 else "Fail")', options: ['Pass', 'Fail'], answer: 1, out: true,
        why: { en: '39 >= 40 is False.', hi: '39 >= 40 False hai.' } },
      { q: { en: 'Which line is a valid conditional expression?', hi: 'Kaunsi line sahi conditional expression hai?' }, options: ['x = 1 if y > 0', 'x = if y > 0 then 1 else 2', 'x = 1 if y > 0 else 2', 'x = y > 0 ? 1 : 2'], answer: 2,
        why: { en: 'Python form: a if condition else b. The ?: form is from other languages.', hi: 'Python ka roop: a if condition else b. ?: doosri languages ka hai.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'city = None\ncity = city or "Delhi"\nprint(city)', answer: 'Delhi', out: true,
        why: { en: 'None is falsy, so or gives "Delhi".', hi: 'None falsy hai, isliye or "Delhi" deta hai.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'score = 0\nscore = score or 50\nprint(score)', answer: '50', out: true,
        why: { en: 'or replaces any falsy value, including a real 0. That is why `is None` is safer here.', hi: 'or har falsy value badal deta hai, asli 0 bhi. Isliye yahan `is None` zyada safe hai.' } },
      { q: { en: 'What is the best way to check that `result` has no value?', hi: '`result` mein koi value nahi, ye check karne ka sabse achha tareeka?' }, options: ['if result == None:', 'if result is None:', 'if not result:', 'if result = None:'], answer: 1,
        why: { en: '`is None` is exact; `not result` is also True for 0 and "".', hi: '`is None` exact hai; `not result` 0 aur "" ke liye bhi True hai.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'n = -3\nprint("positive" if n > 0 else "negative" if n < 0 else "zero")', answer: 'negative', out: true,
        why: { en: 'The first condition is False, the second is True.', hi: 'Pehli condition False, doosri True.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print(len("") or "empty")', answer: 'empty', out: true,
        why: { en: 'len("") is 0, which is falsy.', hi: 'len("") 0 hai, jo falsy hai.' } },
    ] },

    { h: { en: 'Practice: write the code', hi: 'Practice: code likho' } },
    { exercise: {
      task: { en: 'Print `Hello, <name>` if `name` is not empty, otherwise `Please type your name`. Use truthiness (`if name:`).', hi: '`name` khaali na ho to `Hello, <name>`, warna `Please type your name` print karo. Truthiness (`if name:`) use karo.' },
      starter: 'name = "Asha"\n',
      test: c`assert rerun(name="Asha") == "Hello, Asha"
assert rerun(name="") == "Please type your name"`,
      solution: 'name = "Asha"\nif name:\n    print("Hello,", name)\nelse:\n    print("Please type your name")',
    } },
    { exercise: {
      task: { en: 'Print `Cart is empty` if the list `cart` is empty, otherwise print the number of items.', hi: 'List `cart` khaali ho to `Cart is empty`, warna items ki ginti print karo.' },
      starter: 'cart = ["pen", "book"]\n',
      test: c`assert rerun(cart=["pen", "book"]) == "2"
assert rerun(cart=[]) == "Cart is empty"
assert rerun(cart=[0]) == "1", "A list holding 0 is not empty"`,
      solution: 'cart = ["pen", "book"]\nif not cart:\n    print("Cart is empty")\nelse:\n    print(len(cart))',
    } },
    { exercise: {
      task: { en: 'Using **one** conditional expression, store `"Pass"` or `"Fail"` (pass mark 40) in `status` and print it.', hi: '**Ek** conditional expression se `status` mein `"Pass"` ya `"Fail"` (pass mark 40) rakho aur print karo.' },
      starter: 'marks = 58\n',
      test: c`import linecache
assert rerun(marks=58) == "Pass"
assert rerun(marks=40) == "Pass"
assert rerun(marks=12) == "Fail"
lines = [l for l in linecache.getlines("main.py") if l.strip().startswith("status")]
assert lines and " if " in lines[0] and " else " in lines[0], "Write it in one line: status = ... if ... else ..."`,
      solution: 'marks = 58\nstatus = "Pass" if marks >= 40 else "Fail"\nprint(status)',
    } },
    { exercise: {
      task: { en: 'Print `You have N item` when `items` is 1 and `You have N items` otherwise, using a conditional expression for the last word.', hi: '`items` 1 ho to `You have N item` aur warna `You have N items` print karo, aakhri shabd ke liye conditional expression use karke.' },
      starter: 'items = 3\n',
      test: c`assert rerun(items=1) == "You have 1 item"
assert rerun(items=3) == "You have 3 items"
assert rerun(items=0) == "You have 0 items"`,
      solution: 'items = 3\nprint("You have", items, "item" if items == 1 else "items")',
    } },
    { exercise: {
      task: { en: 'If `city` is `None`, set it to `"Delhi"`. Then print it. An empty string `""` should **not** be replaced.', hi: '`city` `None` ho to use `"Delhi"` karo. Phir print karo. Khaali string `""` ko **nahi** badalna hai.' },
      starter: 'city = None\n',
      test: c`assert rerun(city=None) == "Delhi"
assert rerun(city="Pune") == "Pune"
assert rerun(city="") == "", "An empty string is not None, so keep it"`,
      solution: 'city = None\nif city is None:\n    city = "Delhi"\nprint(city)',
    } },
    { exercise: {
      task: { en: 'Delivery is free (0) when `price` ≥ 499, otherwise 40. Compute it with a conditional expression and print the total.', hi: '`price` ≥ 499 ho to delivery free (0), warna 40. Conditional expression se nikaalo aur total print karo.' },
      starter: 'price = 350\n',
      test: c`assert rerun(price=350) == "390"
assert rerun(price=499) == "499"
assert rerun(price=1200) == "1200"`,
      solution: 'price = 350\ndelivery = 0 if price >= 499 else 40\nprint(price + delivery)',
    } },
  ],
};
