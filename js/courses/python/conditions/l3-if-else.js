// Python › Making decisions › 3. if ... else. Original lesson written for CodeSeekho.
const c = String.raw;

export default {
  id: 'if-else',
  title: { en: 'if ... else: choosing between two paths', hi: 'if ... else: do raaston mein se ek chunna' },
  blocks: [
    { en: `With a plain \`if\`, the program either does something or does nothing. Often you need **two different actions**: print "Pass" *or* "Fail", "Even" *or* "Odd", "Access granted" *or* "Wrong password". That is what **\`else\`** is for.

\`if ... else\` guarantees that **exactly one** of the two blocks runs: the \`if\` block when the condition is True, the \`else\` block when it is False. Never both, never neither.`,
      hi: `Saade \`if\` mein program ya to kuch karta hai ya kuch nahi. Aksar aapko **do alag kaam** chahiye: "Pass" *ya* "Fail", "Even" *ya* "Odd", "Access granted" *ya* "Wrong password". Iske liye hai **\`else\`**.

\`if ... else\` pakka karta hai ki do blocks mein se **bilkul ek** chale: condition True ho to \`if\` wala block, False ho to \`else\` wala. Kabhi dono nahi, kabhi koi nahi aisa nahi.` },

    { h: { en: 'The shape of if ... else', hi: 'if ... else ka roop' } },
    { en: `\`\`\`
if condition:
    runs when the condition is True
else:
    runs when the condition is False
after both: always runs
\`\`\`

Rules:

- \`else\` is written at the **same indentation** as its \`if\`, followed by a **colon**.
- \`else\` has **no condition** of its own. It simply means "in every other case".
- Each part has its own indented block, which can have any number of lines.
- An \`else\` must follow an \`if\` block directly; it cannot stand alone.`,
      hi: `\`\`\`
if condition:
    condition True ho to chalta hai
else:
    condition False ho to chalta hai
dono ke baad: hamesha chalta hai
\`\`\`

Niyam:

- \`else\` apne \`if\` ke **same indentation** par likha jaata hai, uske baad **colon**.
- \`else\` ki apni **koi condition nahi** hoti. Iska matlab bas "baaki har case mein".
- Har hisse ka apna indented block hota hai, jisme kitni bhi lines ho sakti hain.
- \`else\` seedha kisi \`if\` block ke baad hi aata hai; akele nahi aa sakta.` },
    { title: { en: 'Pass or fail', hi: 'Pass ya fail' },
      code: c`marks = 33

if marks >= 40:
    print("Pass")
else:
    print("Fail")

print("Result for marks:", marks)` },
    { how: { en: `- **Line 3** \`33 >= 40\` → \`False\`.
- So the \`if\` block (**line 4**) is skipped and the \`else\` block (**line 6**) runs: **Fail**.
- **Line 8** is after both blocks and always runs.
- With \`marks = 40\` or more, line 4 would run instead, and line 6 would be skipped. One of the two always runs.`,
      hi: `- **Line 3** \`33 >= 40\` → \`False\`.
- Isliye \`if\` block (**line 4**) chhoot jaata hai aur \`else\` block (**line 6**) chalta hai: **Fail**.
- **Line 8** dono blocks ke baad hai aur hamesha chalti hai.
- \`marks = 40\` ya zyada hota to line 4 chalti aur line 6 chhoot jaati. Do mein se ek hamesha chalta hai.` } },
    { title: { en: 'Even or odd', hi: 'Even ya odd' },
      code: c`n = 27

if n % 2 == 0:
    print(n, "is even")
else:
    print(n, "is odd")` },
    { how: { en: `- **Line 3** \`27 % 2\` is 1 (27 = 2 × 13 + 1), and \`1 == 0\` is \`False\`.
- So the \`else\` block runs: **27 is odd**.
- Every whole number is either even or odd, which makes this a perfect fit for if/else: there are exactly two possibilities.`,
      hi: `- **Line 3** \`27 % 2\` 1 hai (27 = 2 × 13 + 1), aur \`1 == 0\` \`False\` hai.
- Isliye \`else\` block chalta hai: **27 is odd**.
- Har poora number ya even hota hai ya odd, isliye if/else bilkul fit hai: sirf do sambhavnayein.` } },
    { title: { en: 'The bigger of two numbers', hi: 'Do numbers mein bada' },
      code: c`a = 48
b = 73

if a > b:
    bigger = a
else:
    bigger = b

print("The bigger number is", bigger)
print("Check with max():", max(a, b))` },
    { how: { en: `- **Line 4** \`48 > 73\` → False, so **line 7** runs: \`bigger = b\` → 73.
- **Line 9** uses \`bigger\` after the if/else. This works because **both branches** give \`bigger\` a value, so it always exists.
- **Line 10** Python's built-in \`max()\` does the same job. Writing it yourself first teaches you how such functions work.
- What if \`a == b\`? Then \`a > b\` is False and \`bigger = b\`, which is also correct, since they are equal.`,
      hi: `- **Line 4** \`48 > 73\` → False, isliye **line 7** chalti hai: \`bigger = b\` → 73.
- **Line 9** if/else ke baad \`bigger\` use karti hai. Ye chalta hai kyunki **dono branches** \`bigger\` ko value deti hain, isliye ye hamesha maujood hai.
- **Line 10** Python ka built-in \`max()\` yahi kaam karta hai. Pehle khud likhne se samajh aata hai ki aise functions kaise kaam karte hain.
- Agar \`a == b\` ho? Tab \`a > b\` False hai aur \`bigger = b\`, jo sahi hai kyunki dono barabar hain.` } },

    { h: { en: 'Both branches can do real work', hi: 'Dono branches asli kaam kar sakti hain' } },
    { en: `Each branch is a normal block: calculations, several prints, changing variables. A useful pattern is to **set the same variable in both branches** and use it afterwards. Because one branch always runs, the variable always gets a value.`,
      hi: `Har branch ek normal block hai: calculations, kai prints, variables badalna. Ek kaam ka pattern hai **dono branches mein ek hi variable set karna** aur baad mein use karna. Kyunki ek branch hamesha chalti hai, variable ko hamesha value milti hai.` },
    { title: { en: 'Ticket price for child or adult', hi: 'Bachche ya bade ka ticket' },
      code: c`age = 9
tickets = 3

if age < 12:
    price = 50
    category = "child"
else:
    price = 120
    category = "adult"

total = price * tickets
print(tickets, category, "tickets cost", total, "rupees")` },
    { how: { en: `- **Line 4** \`9 < 12\` → True → **lines 5–6** run: \`price = 50\`, \`category = "child"\`.
- The \`else\` block (lines 8–9) is skipped.
- **Line 11** multiplies: \`50 * 3\` = 150.
- **Line 12** prints "3 child tickets cost 150 rupees". With \`age = 30\` it would be 3 adult tickets for 360 rupees.`,
      hi: `- **Line 4** \`9 < 12\` → True → **line 5–6** chalti hain: \`price = 50\`, \`category = "child"\`.
- \`else\` block (line 8–9) chhoot jaata hai.
- **Line 11** guna karti hai: \`50 * 3\` = 150.
- **Line 12** "3 child tickets cost 150 rupees" print karti hai. \`age = 30\` par 3 adult tickets 360 rupees ke hote.` } },
    { title: { en: 'A simple login check', hi: 'Saada login check' },
      stdin: 'chai@123',
      code: c`saved_password = "chai@123"
typed = input("Password: ")

if typed == saved_password:
    print("Access granted")
    print("Welcome back!")
else:
    print("Wrong password")
    print("Please try again")` },
    { how: { en: `- **Line 2** reads the password from the **Input** box (it contains \`chai@123\`).
- **Line 4** compares the two strings exactly. They match → **lines 5–6** run.
- Change the Input box to \`chai123\` and run: the \`else\` block (lines 8–9) runs instead.
- Real apps never store plain passwords like this; they store a hash. But the if/else logic is the same.`,
      hi: `- **Line 2** **Input** box se password padhti hai (usme \`chai@123\` hai).
- **Line 4** dono strings ko bilkul exact compare karti hai. Match → **line 5–6** chalti hain.
- Input box mein \`chai123\` likh kar chalao: iski jagah \`else\` block (line 8–9) chalega.
- Asli apps password aise plain nahi rakhti; hash rakhti hain. Lekin if/else ka logic wahi hai.` } },
    { title: { en: 'Voting with input from the user', hi: 'User ke input se voting' },
      stdin: '16',
      code: c`age = int(input("Your age: "))

if age >= 18:
    print("You can vote")
else:
    years_left = 18 - age
    print("You can vote in", years_left, "years")` },
    { how: { en: `- **Line 1** reads 16 from the Input box and converts it to a number.
- **Line 3** \`16 >= 18\` → False → the else block runs.
- **Line 6** calculates \`18 - 16\` = 2, and **line 7** prints "You can vote in 2 years".
- Notice that \`years_left\` is only created in the else branch. That's fine because it is only used there.`,
      hi: `- **Line 1** Input box se 16 padhti hai aur number banati hai.
- **Line 3** \`16 >= 18\` → False → else block chalta hai.
- **Line 6** \`18 - 16\` = 2 nikalti hai, aur **line 7** "You can vote in 2 years" print karti hai.
- Dhyaan do \`years_left\` sirf else branch mein banta hai. Ye theek hai kyunki use bhi wahi hota hai.` } },
    { title: { en: 'Checking how a word ends', hi: 'Shabd ka end check karna' },
      code: c`filename = "report.pdf"

if filename.endswith(".pdf"):
    print("Opening the PDF viewer")
else:
    print("Not a PDF file")` },
    { how: { en: `- \`.endswith(".pdf")\` is a string method that returns True or False, so it can be used directly as a condition.
- **Line 3** "report.pdf" ends with ".pdf" → True → "Opening the PDF viewer".
- Related methods that also return True/False: \`.startswith()\`, \`.isdigit()\`, \`.isalpha()\`, \`.isupper()\`.`,
      hi: `- \`.endswith(".pdf")\` ek string method hai jo True ya False deta hai, isliye seedha condition ki tarah use ho sakta hai.
- **Line 3** "report.pdf", ".pdf" par khatam hota hai → True → "Opening the PDF viewer".
- Aise hi True/False dene wale methods: \`.startswith()\`, \`.isdigit()\`, \`.isalpha()\`, \`.isupper()\`.` } },

    { h: { en: 'Two ifs are not the same as if ... else', hi: 'Do ifs, if ... else jaise nahi hote' } },
    { en: `Beginners sometimes write two separate \`if\` statements with opposite conditions instead of \`else\`. It often gives the same result, but:

- both conditions are checked every time (slower and repetitive),
- if you change one condition and forget the other, **both or neither** block may run,
- if the first block changes the variable, the second condition can become True too.

When the two cases are "this, or otherwise that", use \`else\`.`,
      hi: `Beginners kabhi-kabhi \`else\` ki jagah ulti conditions wale do alag \`if\` likh dete hain. Aksar result same aata hai, lekin:

- dono conditions har baar check hoti hain (dheema aur dohraav),
- ek condition badli aur doosri bhool gaye, to **dono ya koi bhi nahi** block chal sakta hai,
- agar pehla block variable badal de, to doosri condition bhi True ho sakti hai.

Jab do cases "ye, warna wo" hon, to \`else\` use karo.` },
    { title: { en: 'A bug caused by two separate ifs', hi: 'Do alag ifs se bana bug' },
      code: c`balance = 1000

# Withdraw 600 if there is enough money
if balance >= 600:
    balance = balance - 600
    print("Withdrawn 600")
if balance < 600:
    print("Not enough money")

print("Balance:", balance)` },
    { how: { en: `- **Line 4** \`1000 >= 600\` → True → 600 is withdrawn, balance becomes **400**.
- **Line 7** is a separate \`if\`, so it is checked **after** the change: \`400 < 600\` → True → it also prints "Not enough money"!
- The user sees both messages, which is wrong. With \`else:\` instead of \`if balance < 600:\` only one message would print. Try the fix.`,
      hi: `- **Line 4** \`1000 >= 600\` → True → 600 nikalta hai, balance **400** ho jaata hai.
- **Line 7** alag \`if\` hai, isliye badlaav ke **baad** check hoti hai: \`400 < 600\` → True → ye bhi "Not enough money" print kar deti hai!
- User ko dono messages dikhte hain, jo galat hai. \`if balance < 600:\` ki jagah \`else:\` hota to sirf ek message aata. Fix karke dekho.` } },

    { h: { en: 'Mistakes with else', hi: 'else ke saath galtiyan' } },
    { run: false, code: c`if marks >= 40:
    print("Pass")
else marks < 40:        # SyntaxError: else takes no condition
    print("Fail")

if marks >= 40:
    print("Pass")
  else:                 # IndentationError: else must line up with its if
    print("Fail")

else:                   # SyntaxError: else without an if before it
    print("Hello")` },
    { en: `- \`else\` never has a condition. If you need another condition, that's \`elif\` (next lesson).
- \`else:\` must line up exactly with its \`if\`.
- Nothing else may come between the end of the \`if\` block and the \`else\` (no unindented line in between).`,
      hi: `- \`else\` ki kabhi condition nahi hoti. Doosri condition chahiye to wo \`elif\` hai (agla lesson).
- \`else:\` bilkul apne \`if\` ki seedh mein hona chahiye.
- \`if\` block ke end aur \`else\` ke beech kuch nahi aa sakta (beech mein koi un-indented line nahi).` },

    { h: { en: 'Practice: quick check', hi: 'Practice: jaldi check' } },
    { quiz: [
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'x = 4\nif x > 10:\n    print("A")\nelse:\n    print("B")', options: ['A', 'B', 'A\nB', 'Nothing'], answer: 1, out: true,
        why: { en: '4 > 10 is False, so the else block runs.', hi: '4 > 10 False hai, isliye else block chalta hai.' } },
      { q: { en: 'In an if ... else, how many of the two blocks run?', hi: 'if ... else mein do mein se kitne blocks chalte hain?' }, options: [{ en: 'Exactly one', hi: 'Bilkul ek' }, { en: 'Both', hi: 'Dono' }, { en: 'Zero or one', hi: 'Zero ya ek' }, { en: 'It depends on else', hi: 'else par depend karta hai' }], answer: 0,
        why: { en: 'One branch always runs, never both.', hi: 'Ek branch hamesha chalti hai, dono kabhi nahi.' } },
      { q: { en: 'Which line is correct?', hi: 'Kaunsi line sahi hai?' }, options: ['else x < 5:', 'else:', 'else', 'else();'], answer: 1,
        why: { en: '`else` has no condition and ends with a colon.', hi: '`else` ki condition nahi hoti aur colon par khatam hota hai.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'n = 0\nif n % 2 == 0:\n    print("even")\nelse:\n    print("odd")', options: ['even', 'odd', 'Error'], answer: 0, out: true,
        why: { en: '0 % 2 is 0, so 0 is even.', hi: '0 % 2, 0 hai, isliye 0 even hai.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'a = 7\nb = 7\nif a > b:\n    print(a)\nelse:\n    print(b)', answer: '7', out: true,
        why: { en: '7 > 7 is False, so b (7) is printed.', hi: '7 > 7 False hai, isliye b (7) print hota hai.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'age = 12\nif age < 12:\n    price = 50\nelse:\n    price = 120\nprint(price)', answer: '120', out: true,
        why: { en: '12 < 12 is False, so the adult price is used.', hi: '12 < 12 False hai, isliye adult price lagti hai.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'x = 10\nif x >= 5:\n    x = x - 8\nif x < 5:\n    print("small")\nelse:\n    print("large")', options: ['small', 'large', 'small\nlarge'], answer: 0, out: true,
        why: { en: 'The first if changes x to 2, then the second if/else sees 2.', hi: 'Pehla if x ko 2 bana deta hai, phir doosra if/else 2 dekhta hai.' } },
      { q: { en: 'Which method returns True or False and can be used as a condition?', hi: 'Kaunsa method True ya False deta hai aur condition ki tarah use ho sakta hai?' }, options: ['"abc".upper()', '"abc".isdigit()', '"abc".replace("a", "b")', 'len("abc")'], answer: 1,
        why: { en: 'isdigit() answers a yes/no question.', hi: 'isdigit() haan/na wala sawaal ka jawab deta hai.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'word = "Python"\nif word.startswith("p"):\n    print("yes")\nelse:\n    print("no")', options: ['yes', 'no'], answer: 1, out: true,
        why: { en: 'startswith is case-sensitive: "P" is not "p".', hi: 'startswith case-sensitive hai: "P", "p" nahi hai.' } },
      { q: { en: 'Select all statements that are true about `else`.', hi: '`else` ke baare mein jo sahi hain, sab chuno.' },
        options: [{ en: 'It runs when the if condition is False', hi: 'Ye tab chalta hai jab if condition False ho' }, { en: 'It needs its own condition', hi: 'Ise apni condition chahiye' }, { en: 'It lines up with its if', hi: 'Ye apne if ki seedh mein hota hai' }, { en: 'It can be used without an if', hi: 'Ise bina if ke use kar sakte hain' }], answer: [0, 2],
        why: { en: 'else has no condition and always belongs to an if.', hi: 'else ki condition nahi hoti aur ye hamesha kisi if ka hota hai.' } },
    ] },

    { h: { en: 'Practice: write the code', hi: 'Practice: code likho' } },
    { exercise: {
      task: { en: 'Print `Even` if `n` is even, otherwise `Odd`.', hi: '`n` even ho to `Even`, warna `Odd` print karo.' },
      starter: 'n = 10\n',
      test: c`for v, want in [(10, "Even"), (7, "Odd"), (0, "Even"), (-3, "Odd")]:
    assert rerun(n=v) == want, f"For n = {v} print {want}"`,
      solution: 'n = 10\nif n % 2 == 0:\n    print("Even")\nelse:\n    print("Odd")',
    } },
    { exercise: {
      task: { en: 'Print `Pass` if `marks` ≥ 33, otherwise `Fail`. Then always print `Done`.', hi: '`marks` ≥ 33 ho to `Pass`, warna `Fail` print karo. Phir hamesha `Done` print karo.' },
      starter: 'marks = 50\n',
      test: c`assert rerun(marks=50) == "Pass\nDone"
assert rerun(marks=33) == "Pass\nDone"
assert rerun(marks=32) == "Fail\nDone"`,
      solution: 'marks = 50\nif marks >= 33:\n    print("Pass")\nelse:\n    print("Fail")\nprint("Done")',
    } },
    { exercise: {
      task: { en: 'Store the **smaller** of `a` and `b` in a variable `smaller` using if/else (not `min()`), then print it.', hi: 'if/else se (`min()` nahi) `a` aur `b` mein **chhota** `smaller` variable mein rakho, phir print karo.' },
      starter: 'a = 18\nb = 42\n',
      test: c`assert rerun(a=18, b=42) == "18"
assert rerun(a=90, b=3) == "3"
assert rerun(a=5, b=5) == "5"
import linecache
assert "min(" not in "".join(linecache.getlines("main.py")), "Use if/else instead of min()"`,
      solution: 'a = 18\nb = 42\nif a < b:\n    smaller = a\nelse:\n    smaller = b\nprint(smaller)',
    } },
    { exercise: {
      task: { en: 'A shop gives free delivery when `total` is 499 or more. Print `Free delivery` or `Delivery charge: 40`.', hi: 'Dukaan `total` 499 ya zyada hone par free delivery deti hai. `Free delivery` ya `Delivery charge: 40` print karo.' },
      starter: 'total = 650\n',
      test: c`assert rerun(total=650) == "Free delivery"
assert rerun(total=499) == "Free delivery"
assert rerun(total=498) == "Delivery charge: 40"`,
      solution: 'total = 650\nif total >= 499:\n    print("Free delivery")\nelse:\n    print("Delivery charge: 40")',
    } },
    { exercise: {
      task: { en: 'Print `Positive` if `n` is greater than 0, otherwise print `Not positive`.', hi: '`n` 0 se bada ho to `Positive`, warna `Not positive` print karo.' },
      starter: 'n = -6\n',
      test: c`assert rerun(n=-6) == "Not positive"
assert rerun(n=0) == "Not positive"
assert rerun(n=3) == "Positive"`,
      solution: 'n = -6\nif n > 0:\n    print("Positive")\nelse:\n    print("Not positive")',
    } },
    { exercise: {
      task: { en: 'Ticket price is 50 for age under 12, otherwise 120. Print the **total** for `count` tickets.', hi: '12 se kam umar ka ticket 50, warna 120. `count` tickets ka **total** print karo.' },
      starter: 'age = 9\ncount = 3\n',
      test: c`assert rerun(age=9, count=3) == "150"
assert rerun(age=12, count=2) == "240"
assert rerun(age=40, count=1) == "120"`,
      solution: 'age = 9\ncount = 3\nif age < 12:\n    price = 50\nelse:\n    price = 120\nprint(price * count)',
    } },
    { exercise: {
      task: { en: 'Print `PDF file` if `filename` ends with `.pdf`, otherwise `Other file`.', hi: '`filename` `.pdf` par khatam ho to `PDF file`, warna `Other file` print karo.' },
      starter: 'filename = "notes.pdf"\n',
      test: c`assert rerun(filename="notes.pdf") == "PDF file"
assert rerun(filename="photo.jpg") == "Other file"
assert rerun(filename="pdf.txt") == "Other file"`,
      solution: 'filename = "notes.pdf"\nif filename.endswith(".pdf"):\n    print("PDF file")\nelse:\n    print("Other file")',
    } },
    { exercise: {
      task: { en: 'Fix the bank bug: use `else` so only **one** message prints. Keep printing the balance at the end.', hi: 'Bank wala bug theek karo: `else` use karo taaki sirf **ek** message print ho. End mein balance print karte raho.' },
      starter: 'balance = 1000\nif balance >= 600:\n    balance = balance - 600\n    print("Withdrawn 600")\nif balance < 600:\n    print("Not enough money")\nprint("Balance:", balance)\n',
      test: c`assert rerun(balance=1000) == "Withdrawn 600\nBalance: 400"
assert rerun(balance=300) == "Not enough money\nBalance: 300"`,
      solution: 'balance = 1000\nif balance >= 600:\n    balance = balance - 600\n    print("Withdrawn 600")\nelse:\n    print("Not enough money")\nprint("Balance:", balance)',
    } },
  ],
};
