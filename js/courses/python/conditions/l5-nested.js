// Python › Making decisions › 5. Nested conditions. Original lesson written for CodeSeekho.
const c = String.raw;

export default {
  id: 'nested-if',
  title: { en: 'Nested if: decisions inside decisions', hi: 'Nested if: faisle ke andar faisla' },
  blocks: [
    { en: `A block can contain any statement, including **another \`if\`**. An \`if\` inside another \`if\` is called a **nested** \`if\`. You use it when a second question only makes sense **after** the first one is answered.

Example from an ATM: first check *is the PIN correct?* Only if it is, ask *is there enough balance?* If the PIN is wrong, the balance question is never asked.`,
      hi: `Block mein koi bhi statement ho sakta hai, **doosra \`if\`** bhi. Ek \`if\` ke andar doosre \`if\` ko **nested** \`if\` kehte hain. Ye tab use hota hai jab doosra sawaal pehle ka jawab milne ke **baad** hi maayne rakhta ho.

ATM ka example: pehle check *kya PIN sahi hai?* Sirf sahi ho tab poochho *kya balance kaafi hai?* PIN galat ho to balance wala sawaal poochha hi nahi jaata.` },

    { h: { en: 'How nesting and indentation work together', hi: 'Nesting aur indentation saath kaise chalte hain' } },
    { en: `Each level of nesting adds **4 more spaces**:

\`\`\`
if outer_condition:          # level 0
    print("outer True")      # level 1: inside the outer if
    if inner_condition:      # level 1
        print("both True")   # level 2: inside the inner if
    else:
        print("only outer")  # level 2
else:
    print("outer False")     # level 1
\`\`\`

- The inner \`if\` is checked **only when the outer condition is True**.
- An \`else\` belongs to the \`if\` it **lines up with**. Python decides by indentation, so be careful.
- Two or three levels are fine. Deeper nesting gets hard to read; often \`and\` or \`elif\` makes it flatter (you'll see how).`,
      hi: `Nesting ka har level **4 aur spaces** jodta hai:

\`\`\`
if outer_condition:          # level 0
    print("outer True")      # level 1: bahar wale if ke andar
    if inner_condition:      # level 1
        print("both True")   # level 2: andar wale if ke andar
    else:
        print("only outer")  # level 2
else:
    print("outer False")     # level 1
\`\`\`

- Andar wala \`if\` **sirf tab check hota hai jab bahar wali condition True ho**.
- \`else\` usi \`if\` ka hota hai jiski **seedh mein** wo hai. Python indentation se tay karta hai, isliye dhyaan do.
- Do-teen levels theek hain. Zyada gehri nesting padhna mushkil karti hai; aksar \`and\` ya \`elif\` se ise flat kar sakte hain (aage dekhoge).` },
    { title: { en: 'ATM: PIN first, then balance', hi: 'ATM: pehle PIN, phir balance' },
      code: c`pin_ok = True
balance = 2500
amount = 3000

if pin_ok:
    print("PIN accepted")
    if balance >= amount:
        balance = balance - amount
        print("Please collect", amount, "rupees")
    else:
        print("Insufficient balance")
else:
    print("Wrong PIN")

print("Balance left:", balance)` },
    { how: { en: `- **Line 5** \`pin_ok\` is True, so we enter the outer block. (\`if pin_ok:\` is the same as \`if pin_ok == True:\`, just cleaner.)
- **Line 6** prints "PIN accepted".
- **Line 7** the inner check \`2500 >= 3000\` → False → the inner \`else\` (**line 11**) prints "Insufficient balance".
- The outer \`else\` (line 13) is skipped, because the outer condition was True.
- **Line 15** always runs: "Balance left: 2500". Set \`pin_ok = False\`: only "Wrong PIN" and the balance print, and the balance question is never asked.`,
      hi: `- **Line 5** \`pin_ok\` True hai, isliye bahar wale block mein jaate hain. (\`if pin_ok:\` aur \`if pin_ok == True:\` same hain, bas saaf.)
- **Line 6** "PIN accepted" print karti hai.
- **Line 7** andar ka check \`2500 >= 3000\` → False → andar wala \`else\` (**line 11**) "Insufficient balance" print karta hai.
- Bahar wala \`else\` (line 13) chhoot jaata hai, kyunki bahar wali condition True thi.
- **Line 15** hamesha chalti hai: "Balance left: 2500". \`pin_ok = False\` karo: sirf "Wrong PIN" aur balance print hoga, balance wala sawaal poochha hi nahi jaayega.` } },
    { title: { en: 'Exam result: attendance, then marks', hi: 'Exam result: pehle attendance, phir marks' },
      code: c`attendance = 82   # percent
marks = 35

if attendance >= 75:
    if marks >= 40:
        print("Passed")
    else:
        print("Failed: marks below 40")
else:
    print("Not allowed to sit the exam: attendance below 75%")` },
    { how: { en: `- **Line 4** \`82 >= 75\` → True → enter the outer block.
- **Line 5** \`35 >= 40\` → False → inner \`else\` → "Failed: marks below 40".
- If attendance were 60, Python would go straight to **line 10**. The marks don't matter at all in that case, which is exactly why the marks check is *inside*.`,
      hi: `- **Line 4** \`82 >= 75\` → True → bahar wale block mein.
- **Line 5** \`35 >= 40\` → False → andar wala \`else\` → "Failed: marks below 40".
- Attendance 60 hoti to Python seedha **line 10** par jaata. Us case mein marks ka koi matlab nahi, isiliye marks ka check *andar* hai.` } },
    { title: { en: 'Positive numbers: even or odd?', hi: 'Positive numbers: even ya odd?' },
      code: c`n = 9

if n > 0:
    if n % 2 == 0:
        print(n, "is positive and even")
    else:
        print(n, "is positive and odd")
elif n == 0:
    print("zero")
else:
    print(n, "is negative")` },
    { how: { en: `- Nesting and \`elif\` can be mixed. The outer chain decides positive / zero / negative.
- **Line 3** \`9 > 0\` → True → **line 4** \`9 % 2 == 0\` → False → **line 7**: "9 is positive and odd".
- The \`elif\` on line 8 and \`else\` on line 10 belong to the **outer** \`if\` (same indentation as line 3).`,
      hi: `- Nesting aur \`elif\` mix ho sakte hain. Bahar wali chain positive / zero / negative tay karti hai.
- **Line 3** \`9 > 0\` → True → **line 4** \`9 % 2 == 0\` → False → **line 7**: "9 is positive and odd".
- Line 8 ka \`elif\` aur line 10 ka \`else\` **bahar wale** \`if\` ke hain (line 3 ki seedh mein).` } },
    { title: { en: 'Largest of three numbers', hi: 'Teen numbers mein sabse bada' },
      code: c`a = 14
b = 31
c = 27

if a >= b:
    if a >= c:
        largest = a
    else:
        largest = c
else:
    if b >= c:
        largest = b
    else:
        largest = c

print("Largest:", largest)` },
    { how: { en: `- **Line 5** compares \`a\` and \`b\`: \`14 >= 31\` → False → go to the outer \`else\` (line 10). Now we know \`b\` is bigger than \`a\`.
- **Line 11** compares the winner \`b\` with \`c\`: \`31 >= 27\` → True → \`largest = 31\`.
- Like a knockout tournament: two numbers play first, the winner plays the third.
- Python's \`max(a, b, c)\` does this in one call; the next lesson shows a flatter version with \`and\`.`,
      hi: `- **Line 5** \`a\` aur \`b\` compare karti hai: \`14 >= 31\` → False → bahar wala \`else\` (line 10). Ab pata hai \`b\`, \`a\` se bada hai.
- **Line 11** jeetne wale \`b\` ko \`c\` se compare karti hai: \`31 >= 27\` → True → \`largest = 31\`.
- Knockout tournament jaisa: pehle do numbers khelte hain, jeetne wala teesre se.
- Python ka \`max(a, b, c)\` ye ek call mein karta hai; agla lesson \`and\` wala flat version dikhata hai.` } },
    { title: { en: 'Login: username, then password', hi: 'Login: pehle username, phir password' },
      code: c`username = "manish"
password = "maths2"

if username == "manish":
    if password == "maths2":
        print("Welcome, Manish")
    else:
        print("Wrong password")
else:
    print("No such user")` },
    { how: { en: `- Nesting lets the program give a **specific** message: "No such user" vs "Wrong password".
- **Line 4** username matches → **line 5** password matches → "Welcome, Manish".
- (Real websites often show the same message for both, on purpose, so attackers can't learn which usernames exist.)`,
      hi: `- Nesting se program **sateek** message de pata hai: "No such user" ya "Wrong password".
- **Line 4** username match → **line 5** password match → "Welcome, Manish".
- (Asli websites aksar jaan-boojh kar dono ke liye ek hi message dikhati hain, taaki attackers ko pata na chale kaunse usernames hain.)` } },

    { h: { en: 'Flattening nested ifs', hi: 'Nested ifs ko flat karna' } },
    { en: `When the inner \`if\` has **no \`else\`** and nothing else happens in the outer block, the two conditions can be joined with **\`and\`**: \`if a: if b:\` becomes \`if a and b:\`. Flat code is easier to read. Keep nesting when the branches need **different messages or actions**, like the ATM and login examples.`,
      hi: `Jab andar wale \`if\` ka **koi \`else\` nahi** ho aur bahar wale block mein kuch aur na ho, to dono conditions **\`and\`** se jod sakte ho: \`if a: if b:\` ban jaata hai \`if a and b:\`. Flat code padhna aasaan hai. Nesting tab rakho jab branches ko **alag messages ya kaam** chahiye, jaise ATM aur login wale examples.` },
    { title: { en: 'The same check, nested and flat', hi: 'Ek hi check, nested aur flat' },
      code: c`age = 25
has_licence = True

# Nested
if age >= 18:
    if has_licence:
        print("Nested: you can drive")

# Flat, with and
if age >= 18 and has_licence:
    print("Flat: you can drive")` },
    { how: { en: `- Both versions print their message only when **both** conditions are True.
- The flat version (**line 10**) says it in one line: "18 or older **and** has a licence". The next lesson covers \`and\`, \`or\` and \`not\` in detail.`,
      hi: `- Dono versions message tabhi print karte hain jab **dono** conditions True hon.
- Flat version (**line 10**) ek line mein keh deta hai: "18 ya zyada **aur** licence hai". Agla lesson \`and\`, \`or\` aur \`not\` detail mein sikhata hai.` } },

    { h: { en: 'Practice: quick check', hi: 'Practice: jaldi check' } },
    { quiz: [
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'x = 5\nif x > 0:\n    if x > 10:\n        print("A")\n    else:\n        print("B")\nelse:\n    print("C")', options: ['A', 'B', 'C', 'B\nC'], answer: 1, out: true,
        why: { en: 'Outer True, inner False → inner else.', hi: 'Bahar True, andar False → andar wala else.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'x = -5\nif x > 0:\n    if x > 10:\n        print("A")\n    else:\n        print("B")\nelse:\n    print("C")', options: ['A', 'B', 'C'], answer: 2, out: true,
        why: { en: 'The outer condition is False, so the inner if is never checked.', hi: 'Bahar wali condition False hai, isliye andar wala if check hi nahi hota.' } },
      { q: { en: 'When is the inner if checked?', hi: 'Andar wala if kab check hota hai?' }, options: [{ en: 'Always', hi: 'Hamesha' }, { en: 'Only when the outer condition is True', hi: 'Sirf jab bahar wali condition True ho' }, { en: 'Only when the outer condition is False', hi: 'Sirf jab bahar wali condition False ho' }], answer: 1,
        why: { en: 'It lives inside the outer block.', hi: 'Ye bahar wale block ke andar hai.' } },
      { q: { en: 'How does Python know which if an else belongs to?', hi: 'Python ko kaise pata ki else kis if ka hai?' }, options: [{ en: 'The nearest if above it', hi: 'Upar wala sabse paas ka if' }, { en: 'The if it lines up with (same indentation)', hi: 'Jis if ki seedh mein hai (same indentation)' }, { en: 'The first if in the file', hi: 'File ka pehla if' }], answer: 1,
        why: { en: 'Indentation decides.', hi: 'Indentation tay karta hai.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'a, b, c = 4, 9, 2\nif a >= b:\n    big = a\nelse:\n    big = b\nif c > big:\n    big = c\nprint(big)', answer: '9', out: true,
        why: { en: '9 is the largest.', hi: '9 sabse bada hai.' } },
      { q: { en: 'Which single line can replace this nested code? `if age >= 18:` / `    if member:` / `        print("ok")`', hi: 'Is nested code ki jagah kaunsi ek line? `if age >= 18:` / `    if member:` / `        print("ok")`' },
        options: ['if age >= 18 or member: print("ok")', 'if age >= 18 and member: print("ok")', 'if age >= 18 if member: print("ok")'], answer: 1,
        why: { en: 'Both conditions must be True: that is `and`.', hi: 'Dono conditions True honi chahiye: yahi `and` hai.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'n = 0\nif n >= 0:\n    if n == 0:\n        print("zero")\n    print("non-negative")', options: ['zero', 'non-negative', 'zero\nnon-negative'], answer: 2, out: true,
        why: { en: 'print("non-negative") is inside the outer block but after the inner if, so it also runs.', hi: 'print("non-negative") bahar wale block mein hai lekin andar wale if ke baad, isliye ye bhi chalta hai.' } },
    ] },

    { h: { en: 'Practice: write the code', hi: 'Practice: code likho' } },
    { exercise: {
      task: { en: 'ATM: if `pin_ok` is True, then print `Collect cash` when `balance >= amount`, otherwise `Insufficient balance`. If `pin_ok` is False print `Wrong PIN`.', hi: 'ATM: `pin_ok` True ho to `balance >= amount` par `Collect cash`, warna `Insufficient balance` print karo. `pin_ok` False ho to `Wrong PIN`.' },
      starter: 'pin_ok = True\nbalance = 5000\namount = 2000\n',
      test: c`assert rerun(pin_ok=True, balance=5000, amount=2000) == "Collect cash"
assert rerun(pin_ok=True, balance=1000, amount=2000) == "Insufficient balance"
assert rerun(pin_ok=False, balance=5000, amount=2000) == "Wrong PIN"
assert rerun(pin_ok=False, balance=0, amount=2000) == "Wrong PIN"`,
      solution: 'pin_ok = True\nbalance = 5000\namount = 2000\nif pin_ok:\n    if balance >= amount:\n        print("Collect cash")\n    else:\n        print("Insufficient balance")\nelse:\n    print("Wrong PIN")',
    } },
    { exercise: {
      task: { en: 'If `attendance` ≥ 75, print `Passed` when `marks` ≥ 40 else `Failed`. If attendance is below 75, print `Detained`.', hi: '`attendance` ≥ 75 ho to `marks` ≥ 40 par `Passed` warna `Failed` print karo. Attendance 75 se kam ho to `Detained`.' },
      starter: 'attendance = 80\nmarks = 55\n',
      test: c`assert rerun(attendance=80, marks=55) == "Passed"
assert rerun(attendance=75, marks=39) == "Failed"
assert rerun(attendance=60, marks=95) == "Detained"`,
      solution: 'attendance = 80\nmarks = 55\nif attendance >= 75:\n    if marks >= 40:\n        print("Passed")\n    else:\n        print("Failed")\nelse:\n    print("Detained")',
    } },
    { exercise: {
      task: { en: 'Print the largest of `a`, `b` and `c` without using `max()`.', hi: '`max()` ke bina `a`, `b` aur `c` mein sabse bada print karo.' },
      starter: 'a = 14\nb = 31\nc = 27\n',
      test: c`import itertools, linecache
for vals in [(14, 31, 27), (5, 5, 5), (9, 2, 3), (1, 2, 30), (-4, -9, -1)]:
    for a, b, c in itertools.permutations(vals):
        assert rerun(a=a, b=b, c=c) == str(max(vals)), f"For a={a}, b={b}, c={c} print {max(vals)}"
assert "max(" not in "".join(linecache.getlines("main.py")), "Solve it with if statements instead of max()"`,
      solution: 'a = 14\nb = 31\nc = 27\nif a >= b:\n    if a >= c:\n        print(a)\n    else:\n        print(c)\nelse:\n    if b >= c:\n        print(b)\n    else:\n        print(c)',
    } },
    { exercise: {
      task: { en: 'For `n`: if positive, print `positive even` or `positive odd`; if zero print `zero`; if negative print `negative`.', hi: '`n` ke liye: positive ho to `positive even` ya `positive odd`; zero ho to `zero`; negative ho to `negative` print karo.' },
      starter: 'n = 9\n',
      test: c`for v, want in [(9, "positive odd"), (4, "positive even"), (0, "zero"), (-2, "negative"), (-7, "negative")]:
    assert rerun(n=v) == want, f"For n = {v} print {want}"`,
      solution: 'n = 9\nif n > 0:\n    if n % 2 == 0:\n        print("positive even")\n    else:\n        print("positive odd")\nelif n == 0:\n    print("zero")\nelse:\n    print("negative")',
    } },
    { exercise: {
      task: { en: 'Login: if `username` is `manish`, check the `password` (`maths2`): print `Welcome` or `Wrong password`. Otherwise print `No such user`.', hi: 'Login: `username` `manish` ho to `password` (`maths2`) check karo: `Welcome` ya `Wrong password` print karo. Warna `No such user`.' },
      starter: 'username = "manish"\npassword = "maths2"\n',
      test: c`assert rerun(username="manish", password="maths2") == "Welcome"
assert rerun(username="manish", password="maths3") == "Wrong password"
assert rerun(username="ravi", password="maths2") == "No such user"`,
      solution: 'username = "manish"\npassword = "maths2"\nif username == "manish":\n    if password == "maths2":\n        print("Welcome")\n    else:\n        print("Wrong password")\nelse:\n    print("No such user")',
    } },
    { exercise: {
      task: { en: 'Rewrite this nested code as **one** `if` using `and`. It must print `You can drive` only when both are true.', hi: 'Is nested code ko `and` se **ek** `if` mein likho. `You can drive` sirf dono sach hone par print ho.' },
      starter: 'age = 25\nhas_licence = True\nif age >= 18:\n    if has_licence:\n        print("You can drive")\n',
      test: c`import linecache
src = "".join(linecache.getlines("main.py"))
assert src.count("if ") == 1, "Use a single if statement"
assert " and " in src, "Join the two conditions with and"
assert rerun(age=25, has_licence=True) == "You can drive"
assert rerun(age=16, has_licence=True) == ""
assert rerun(age=30, has_licence=False) == ""`,
      solution: 'age = 25\nhas_licence = True\nif age >= 18 and has_licence:\n    print("You can drive")',
    } },
  ],
};
