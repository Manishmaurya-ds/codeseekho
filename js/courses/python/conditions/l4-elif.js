// Python › Making decisions › 4. elif: many choices. Original lesson written for CodeSeekho.
const c = String.raw;

export default {
  id: 'elif-chains',
  title: { en: 'elif: choosing one of many paths', hi: 'elif: kai raaston mein se ek chunna' },
  blocks: [
    { en: `Real decisions often have **more than two** answers. A grade can be A, B, C, D or F. A traffic light can be red, yellow or green. Electricity is charged at different rates for different slabs.

For this Python has **\`elif\`**, short for "else if". An \`if ... elif ... elif ... else\` chain checks conditions **from top to bottom** and runs the block of the **first condition that is True**. Then it skips the rest of the chain. At most one block runs, and with a final \`else\`, exactly one block runs.`,
      hi: `Asli faislon ke aksar **do se zyada** jawab hote hain. Grade A, B, C, D ya F ho sakta hai. Traffic light laal, peeli ya hari ho sakti hai. Bijli alag-alag slabs mein alag rate par lagti hai.

Iske liye Python mein hai **\`elif\`**, yaani "else if". \`if ... elif ... elif ... else\` chain conditions **upar se neeche** check karti hai aur **pehli True condition** ka block chalati hai. Phir baaki chain chhod deti hai. Zyada se zyada ek block chalta hai, aur end mein \`else\` ho to bilkul ek.` },

    { h: { en: 'The shape of an elif chain', hi: 'elif chain ka roop' } },
    { en: `\`\`\`
if condition_1:
    block 1
elif condition_2:
    block 2
elif condition_3:
    block 3
else:
    block 4 (none of the above)
\`\`\`

- You can have **as many \`elif\`s** as you need, each with its own condition and colon.
- \`elif\` and \`else\` line up with the \`if\`.
- The final \`else\` is **optional**. Without it, it's possible that no block runs.
- Python stops checking at the **first True condition**. Later conditions are not even looked at.`,
      hi: `\`\`\`
if condition_1:
    block 1
elif condition_2:
    block 2
elif condition_3:
    block 3
else:
    block 4 (upar wala kuch nahi)
\`\`\`

- **Jitne chahiye utne \`elif\`** rakh sakte ho, har ek ki apni condition aur colon.
- \`elif\` aur \`else\`, \`if\` ki seedh mein hote hain.
- Aakhri \`else\` **optional** hai. Uske bina ho sakta hai koi block na chale.
- Python **pehli True condition** par check karna band kar deta hai. Baad ki conditions dekhi bhi nahi jaati.` },
    { title: { en: 'Grade calculator', hi: 'Grade calculator' },
      code: c`marks = 76

if marks >= 90:
    grade = "A"
elif marks >= 75:
    grade = "B"
elif marks >= 60:
    grade = "C"
elif marks >= 40:
    grade = "D"
else:
    grade = "F"

print("Marks:", marks, "Grade:", grade)` },
    { how: { en: `- **Line 3** \`76 >= 90\` → False → go to the next condition.
- **Line 5** \`76 >= 75\` → **True** → \`grade = "B"\`, and Python **skips all the remaining** \`elif\`s and the \`else\`.
- Notice we didn't write \`76 >= 75 and 76 < 90\`. We don't need to: if marks were 90 or more, the first condition would already have caught it. **The order of checks does the range work.**
- **Line 14** prints "Marks: 76 Grade: B". Try 95, 60, 40 and 12.`,
      hi: `- **Line 3** \`76 >= 90\` → False → agli condition par.
- **Line 5** \`76 >= 75\` → **True** → \`grade = "B"\`, aur Python **baaki saare** \`elif\` aur \`else\` chhod deta hai.
- Dhyaan do humne \`76 >= 75 and 76 < 90\` nahi likha. Zaroorat nahi: marks 90 ya zyada hote to pehli condition hi pakad leti. **Checks ka order hi range ka kaam karta hai.**
- **Line 14** "Marks: 76 Grade: B" print karti hai. 95, 60, 40 aur 12 try karo.` } },
    { title: { en: 'Traffic light', hi: 'Traffic light' },
      code: c`light = "yellow"

if light == "red":
    print("Stop")
elif light == "yellow":
    print("Get ready")
elif light == "green":
    print("Go")
else:
    print("Light not working. Drive carefully.")` },
    { how: { en: `- **Line 3** "yellow" == "red" → False.
- **Line 5** "yellow" == "yellow" → True → prints **Get ready** and the chain ends.
- **Line 9** the \`else\` handles every unexpected value, like "blue" or "" (empty). It's good practice to handle "anything else" so the program never silently does nothing.`,
      hi: `- **Line 3** "yellow" == "red" → False.
- **Line 5** "yellow" == "yellow" → True → **Get ready** print, aur chain khatam.
- **Line 9** \`else\` har anjaani value sambhalta hai, jaise "blue" ya "" (khaali). "Baaki sab kuch" sambhalna achhi aadat hai, taaki program chupchaap kuch na kare aisa na ho.` } },
    { title: { en: 'Day number to day name', hi: 'Din ka number se naam' },
      code: c`day = 6

if day == 1:
    name = "Monday"
elif day == 2:
    name = "Tuesday"
elif day == 3:
    name = "Wednesday"
elif day == 4:
    name = "Thursday"
elif day == 5:
    name = "Friday"
elif day == 6:
    name = "Saturday"
elif day == 7:
    name = "Sunday"
else:
    name = "Invalid day"

print(name)` },
    { how: { en: `- Python checks \`day == 1\`, \`day == 2\`, ... one by one until **line 13** \`6 == 6\` is True.
- \`name = "Saturday"\` and the chain ends. **Line 20** prints Saturday.
- Any number outside 1–7 ends up in the \`else\`: "Invalid day".
- Later you'll see shorter ways for this exact job (a list or dictionary lookup, or \`match\`), but the elif chain is the most basic tool.`,
      hi: `- Python \`day == 1\`, \`day == 2\`, ... ek-ek karke check karta hai jab tak **line 13** \`6 == 6\` True na ho.
- \`name = "Saturday"\` aur chain khatam. **Line 20** Saturday print karti hai.
- 1–7 ke bahar ka koi bhi number \`else\` mein jaata hai: "Invalid day".
- Baad mein isi kaam ke chhote tareeke dekhoge (list ya dictionary lookup, ya \`match\`), lekin elif chain sabse basic tool hai.` } },

    { h: { en: 'Order matters', hi: 'Order maayne rakhta hai' } },
    { en: `Because the **first True condition wins**, the order of the checks decides the answer. When checking "at least" ranges with \`>=\`, go from the **highest** threshold to the **lowest**. When checking "below" ranges with \`<\`, go from the **lowest** to the **highest**. If you put a broad condition first, it catches everything and the narrower ones below it never get a chance.`,
      hi: `Kyunki **pehli True condition jeet-ti hai**, checks ka order hi jawab tay karta hai. \`>=\` se "kam se kam" wali ranges check karte waqt **sabse upar** wali seema se **sabse neeche** wali tak jao. \`<\` se "se kam" wali ranges mein **sabse chhoti** se **sabse badi** tak. Agar broad condition pehle rakhi, to wo sab pakad legi aur neeche wali patli conditions ko kabhi mauka nahi milega.` },
    { title: { en: 'The wrong order gives the wrong grade', hi: 'Galat order, galat grade' },
      code: c`marks = 95

# Wrong order: the broad check comes first
if marks >= 40:
    print("Wrong order says: D")
elif marks >= 75:
    print("Wrong order says: B")
elif marks >= 90:
    print("Wrong order says: A")

# Right order: highest threshold first
if marks >= 90:
    print("Right order says: A")
elif marks >= 75:
    print("Right order says: B")
elif marks >= 40:
    print("Right order says: D")` },
    { how: { en: `- **Line 4** \`95 >= 40\` is True, so the first chain stops right there and prints **D** for a student who scored 95! The checks for B and A are never reached.
- **Line 12** in the second chain, \`95 >= 90\` is checked first → **A**. Correct.
- Lesson: in a \`>=\` chain, the biggest threshold goes on top.`,
      hi: `- **Line 4** \`95 >= 40\` True hai, isliye pehli chain wahin ruk jaati hai aur 95 laane wale student ko **D** de deti hai! B aur A ke checks tak pahunchte hi nahi.
- **Line 12** doosri chain mein pehle \`95 >= 90\` check hota hai → **A**. Sahi.
- Seekh: \`>=\` wali chain mein sabse badi seema sabse upar.` } },
    { title: { en: 'Age groups using < from small to large', hi: '< se chhote se bade tak age groups' },
      code: c`age = 15

if age < 3:
    group = "toddler"
elif age < 13:
    group = "child"
elif age < 20:
    group = "teenager"
elif age < 60:
    group = "adult"
else:
    group = "senior citizen"

print(group)` },
    { how: { en: `- With \`<\`, the smallest limit goes first.
- **Line 3** \`15 < 3\` False. **Line 5** \`15 < 13\` False. **Line 7** \`15 < 20\` **True** → "teenager".
- Every age falls into exactly one group, because each \`elif\` only sees values that failed the checks above it.`,
      hi: `- \`<\` ke saath sabse chhoti seema pehle.
- **Line 3** \`15 < 3\` False. **Line 5** \`15 < 13\` False. **Line 7** \`15 < 20\` **True** → "teenager".
- Har umar bilkul ek group mein jaati hai, kyunki har \`elif\` ko sirf wahi values milti hain jo upar ke checks mein fail hui.` } },

    { h: { en: 'elif versus many separate ifs', hi: 'elif bandaam kai alag ifs' } },
    { en: `- **elif chain**: the cases are **alternatives**. At most one runs. Use it for grades, categories, menu choices.
- **Separate ifs**: the cases are **independent**. Any number can run. Use it for badges, warnings, checklists.

Choosing the wrong one is a classic bug: with separate \`>=\` ifs, a student with 95 marks would get A, B, C and D all printed.`,
      hi: `- **elif chain**: cases **vikalp** hain. Zyada se zyada ek chalta hai. Grades, categories, menu choices ke liye.
- **Alag ifs**: cases **swatantra** hain. Kitne bhi chal sakte hain. Badges, warnings, checklists ke liye.

Galat wala chunna classic bug hai: alag \`>=\` ifs ke saath 95 marks wale student ke liye A, B, C, D sab print ho jaate.` },
    { title: { en: 'Same conditions, different behaviour', hi: 'Same conditions, alag vyavhaar' },
      code: c`marks = 95

print("With separate ifs:")
if marks >= 90:
    print("  A")
if marks >= 75:
    print("  B")
if marks >= 40:
    print("  D")

print("With elif:")
if marks >= 90:
    print("  A")
elif marks >= 75:
    print("  B")
elif marks >= 40:
    print("  D")` },
    { how: { en: `- In the first group, each \`if\` is checked on its own. 95 passes all three → A, B and D are printed.
- In the second group, \`elif\` stops after the first True → only A.
- Same conditions, very different meaning. Ask yourself: "can more than one of these be true *and should they all happen*?"`,
      hi: `- Pehle group mein har \`if\` alag se check hota hai. 95 teeno mein pass → A, B aur D print.
- Doosre group mein \`elif\` pehli True ke baad ruk jaata hai → sirf A.
- Conditions same, matlab bahut alag. Khud se poochho: "kya inme se ek se zyada sach ho sakti hain *aur kya sab hone chahiye*?"` } },

    { h: { en: 'Real problems with elif', hi: 'elif ke asli sawaal' } },
    { title: { en: 'Electricity bill with slabs', hi: 'Slabs wala bijli ka bill' },
      code: c`units = 260

# Rates: first 100 units at 3 rupees, next 100 at 5, the rest at 7
if units <= 100:
    bill = units * 3
elif units <= 200:
    bill = 100 * 3 + (units - 100) * 5
else:
    bill = 100 * 3 + 100 * 5 + (units - 200) * 7

print("Units:", units, "Bill:", bill, "rupees")` },
    { how: { en: `- **Line 4** \`260 <= 100\` False. **Line 6** \`260 <= 200\` False. So the \`else\` runs.
- **Line 9** first 100 units cost \`100 * 3\` = 300, the next 100 cost \`100 * 5\` = 500, and the remaining \`260 - 200\` = 60 units cost \`60 * 7\` = 420.
- Total: 300 + 500 + 420 = **1220**. Each branch computes the bill differently, which is why a chain fits.`,
      hi: `- **Line 4** \`260 <= 100\` False. **Line 6** \`260 <= 200\` False. Isliye \`else\` chalta hai.
- **Line 9** pehle 100 units \`100 * 3\` = 300, agle 100 \`100 * 5\` = 500, aur bache \`260 - 200\` = 60 units \`60 * 7\` = 420.
- Total: 300 + 500 + 420 = **1220**. Har branch bill alag tarah nikalti hai, isliye chain fit hai.` } },
    { title: { en: 'BMI category', hi: 'BMI category' },
      code: c`weight = 68     # kg
height = 1.72   # metres

bmi = weight / (height * height)

if bmi < 18.5:
    category = "Underweight"
elif bmi < 25:
    category = "Normal"
elif bmi < 30:
    category = "Overweight"
else:
    category = "Obese"

print("BMI:", round(bmi, 1), "-", category)` },
    { how: { en: `- **Line 4** BMI = weight ÷ height²: \`68 / (1.72 * 1.72)\` ≈ 22.99.
- **Line 6** \`22.99 < 18.5\` False. **Line 8** \`22.99 < 25\` True → "Normal".
- **Line 15** \`round(bmi, 1)\` shows one decimal: 23.0.`,
      hi: `- **Line 4** BMI = weight ÷ height²: \`68 / (1.72 * 1.72)\` ≈ 22.99.
- **Line 6** \`22.99 < 18.5\` False. **Line 8** \`22.99 < 25\` True → "Normal".
- **Line 15** \`round(bmi, 1)\` ek decimal dikhata hai: 23.0.` } },
    { title: { en: 'A tiny calculator', hi: 'Chhota sa calculator' },
      code: c`a = 20
b = 4
op = "/"

if op == "+":
    print(a + b)
elif op == "-":
    print(a - b)
elif op == "*":
    print(a * b)
elif op == "/":
    if b == 0:
        print("Cannot divide by zero")
    else:
        print(a / b)
else:
    print("Unknown operator", op)` },
    { how: { en: `- The chain picks the branch matching the operator: here **line 11** \`"/" == "/"\` is True.
- Inside that branch there is a whole **if/else** (lines 12–15). A block can contain any statement, including another decision. Division by zero is impossible, so we check \`b == 0\` first.
- \`20 / 4\` prints **5.0** (the \`/\` operator always gives a float).
- The final \`else\` catches operators like \`%\` that we don't support.`,
      hi: `- Chain operator se match karti branch chunti hai: yahan **line 11** \`"/" == "/"\` True hai.
- Us branch ke andar ek poora **if/else** hai (line 12–15). Block mein koi bhi statement ho sakta hai, doosra faisla bhi. Zero se bhaag nahi ho sakta, isliye pehle \`b == 0\` check karte hain.
- \`20 / 4\` **5.0** print karta hai (\`/\` hamesha float deta hai).
- Aakhri \`else\` \`%\` jaise operators pakadta hai jo humne support nahi kiye.` } },
    { title: { en: 'Without a final else, nothing may run', hi: 'Aakhri else ke bina kuch na chale, ye ho sakta hai' },
      code: c`stock = 0

if stock > 50:
    print("Plenty in stock")
elif stock > 0:
    print("Only a few left")

print("Checked stock:", stock)` },
    { how: { en: `- **Line 3** \`0 > 50\` False. **Line 5** \`0 > 0\` False. There is no \`else\`, so **no branch runs**.
- **Line 8** still prints "Checked stock: 0".
- That's fine when "do nothing" is correct. Here it's probably a bug: the shop should say "Out of stock". Add \`else: print("Out of stock")\`.`,
      hi: `- **Line 3** \`0 > 50\` False. **Line 5** \`0 > 0\` False. \`else\` nahi hai, isliye **koi branch nahi chalti**.
- **Line 8** phir bhi "Checked stock: 0" print karti hai.
- Jab "kuch na karna" sahi ho tab ye theek hai. Yahan shayad bug hai: dukaan ko "Out of stock" kehna chahiye. \`else: print("Out of stock")\` jodo.` } },

    { h: { en: 'Practice: quick check', hi: 'Practice: jaldi check' } },
    { quiz: [
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'x = 15\nif x > 20:\n    print("A")\nelif x > 10:\n    print("B")\nelif x > 5:\n    print("C")\nelse:\n    print("D")', options: ['A', 'B', 'B\nC', 'D'], answer: 1, out: true,
        why: { en: 'x > 10 is the first True condition; the chain stops there.', hi: 'x > 10 pehli True condition hai; chain wahin rukti hai.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'x = 3\nif x > 20:\n    print("A")\nelif x > 10:\n    print("B")\nelif x > 5:\n    print("C")\nelse:\n    print("D")', options: ['A', 'B', 'C', 'D'], answer: 3, out: true,
        why: { en: 'No condition is True, so else runs.', hi: 'Koi condition True nahi, isliye else chalta hai.' } },
      { q: { en: 'What does `elif` stand for?', hi: '`elif` ka matlab kya hai?' }, options: ['else if', 'else in', 'end if', 'elif is a function'], answer: 0,
        why: { en: 'elif = else if.', hi: 'elif = else if.' } },
      { q: { en: 'How many `elif` parts can one chain have?', hi: 'Ek chain mein kitne `elif` ho sakte hain?' }, options: [{ en: 'Only one', hi: 'Sirf ek' }, { en: 'At most 3', hi: 'Zyada se zyada 3' }, { en: 'As many as you need', hi: 'Jitne chahiye' }], answer: 2,
        why: { en: 'There is no limit.', hi: 'Koi limit nahi.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'n = 50\nif n > 10:\n    print("big")\nelif n > 40:\n    print("bigger")', options: ['big', 'bigger', 'big\nbigger'], answer: 0, out: true,
        why: { en: 'The first True condition wins, even though n > 40 is also True.', hi: 'Pehli True condition jeet-ti hai, bhale hi n > 40 bhi True hai.' } },
      { q: { en: 'How many lines does this print?', hi: 'Ye kitni lines print karega?' }, code: 'n = 50\nif n > 10:\n    print("big")\nif n > 40:\n    print("bigger")', answer: '2',
        why: { en: 'Two separate ifs are both checked.', hi: 'Do alag ifs dono check hote hain.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'units = 150\nif units <= 100:\n    bill = units * 3\nelif units <= 200:\n    bill = 300 + (units - 100) * 5\nelse:\n    bill = 800 + (units - 200) * 7\nprint(bill)', answer: '550', out: true,
        why: { en: '300 + 50 × 5 = 550.', hi: '300 + 50 × 5 = 550.' } },
      { q: { en: 'In a chain using `>=`, where should the highest threshold go?', hi: '`>=` wali chain mein sabse badi seema kahan honi chahiye?' }, options: [{ en: 'First', hi: 'Sabse pehle' }, { en: 'Last', hi: 'Sabse aakhir mein' }, { en: 'Order does not matter', hi: 'Order se farak nahi padta' }], answer: 0,
        why: { en: 'Otherwise a lower threshold catches the high values first.', hi: 'Warna chhoti seema badi values pehle hi pakad legi.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'stock = 0\nif stock > 5:\n    print("many")\nelif stock > 0:\n    print("few")', options: ['many', 'few', 'Nothing is printed', 'Error'], answer: 2,
        why: { en: 'Both conditions are False and there is no else.', hi: 'Dono conditions False hain aur else nahi hai.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'op = "*"\nif op == "+":\n    print(6 + 3)\nelif op == "*":\n    print(6 * 3)\nelse:\n    print("?")', answer: '18', out: true,
        why: { en: 'The second condition matches.', hi: 'Doosri condition match karti hai.' } },
      { q: { en: 'Select all correct statements about an if/elif/else chain.', hi: 'if/elif/else chain ke baare mein sab sahi baatein chuno.' },
        options: [{ en: 'Conditions are checked from top to bottom', hi: 'Conditions upar se neeche check hoti hain' }, { en: 'Every True condition runs its block', hi: 'Har True condition ka block chalta hai' }, { en: 'With a final else, exactly one block runs', hi: 'Aakhri else ho to bilkul ek block chalta hai' }, { en: 'elif must have a condition', hi: 'elif ki condition honi chahiye' }], answer: [0, 2, 3],
        why: { en: 'Only the first True condition runs its block.', hi: 'Sirf pehli True condition ka block chalta hai.' } },
    ] },

    { h: { en: 'Practice: write the code', hi: 'Practice: code likho' } },
    { exercise: {
      task: { en: 'Print the grade for `marks`: 90+ → `A`, 75–89 → `B`, 60–74 → `C`, 40–59 → `D`, below 40 → `F`.', hi: '`marks` ka grade print karo: 90+ → `A`, 75–89 → `B`, 60–74 → `C`, 40–59 → `D`, 40 se kam → `F`.' },
      starter: 'marks = 82\n',
      test: c`for m, g in [(95, "A"), (90, "A"), (89, "B"), (75, "B"), (74, "C"), (60, "C"), (59, "D"), (40, "D"), (39, "F"), (0, "F")]:
    assert rerun(marks=m) == g, f"For marks = {m} print {g}"`,
      solution: 'marks = 82\nif marks >= 90:\n    print("A")\nelif marks >= 75:\n    print("B")\nelif marks >= 60:\n    print("C")\nelif marks >= 40:\n    print("D")\nelse:\n    print("F")',
    } },
    { exercise: {
      task: { en: 'Print `Positive`, `Negative` or `Zero` for `n`.', hi: '`n` ke liye `Positive`, `Negative` ya `Zero` print karo.' },
      starter: 'n = -8\n',
      test: c`assert rerun(n=-8) == "Negative"
assert rerun(n=0) == "Zero"
assert rerun(n=12) == "Positive"`,
      solution: 'n = -8\nif n > 0:\n    print("Positive")\nelif n < 0:\n    print("Negative")\nelse:\n    print("Zero")',
    } },
    { exercise: {
      task: { en: 'For `light`, print `Stop` (red), `Get ready` (yellow), `Go` (green), or `Broken` for anything else.', hi: '`light` ke liye `Stop` (red), `Get ready` (yellow), `Go` (green), ya baaki kuch bhi ho to `Broken` print karo.' },
      starter: 'light = "green"\n',
      test: c`for v, want in [("red", "Stop"), ("yellow", "Get ready"), ("green", "Go"), ("blue", "Broken"), ("", "Broken")]:
    assert rerun(light=v) == want, f"For light = {v!r} print {want}"`,
      solution: 'light = "green"\nif light == "red":\n    print("Stop")\nelif light == "yellow":\n    print("Get ready")\nelif light == "green":\n    print("Go")\nelse:\n    print("Broken")',
    } },
    { exercise: {
      task: { en: 'Electricity bill: first 100 units at 3 rupees, next 100 (101–200) at 5, every unit above 200 at 7. Print the bill for `units`.', hi: 'Bijli ka bill: pehle 100 units 3 rupees, agle 100 (101–200) 5, aur 200 se upar har unit 7. `units` ka bill print karo.' },
      starter: 'units = 260\n',
      test: c`for u, want in [(0, 0), (80, 240), (100, 300), (150, 550), (200, 800), (260, 1220)]:
    assert rerun(units=u) == str(want), f"For units = {u} the bill is {want}"`,
      solution: 'units = 260\nif units <= 100:\n    bill = units * 3\nelif units <= 200:\n    bill = 300 + (units - 100) * 5\nelse:\n    bill = 800 + (units - 200) * 7\nprint(bill)',
    } },
    { exercise: {
      task: { en: 'Print the age group for `age`: under 13 → `child`, 13–19 → `teenager`, 20–59 → `adult`, 60+ → `senior`.', hi: '`age` ka group print karo: 13 se kam → `child`, 13–19 → `teenager`, 20–59 → `adult`, 60+ → `senior`.' },
      starter: 'age = 15\n',
      test: c`for a, g in [(5, "child"), (12, "child"), (13, "teenager"), (19, "teenager"), (20, "adult"), (59, "adult"), (60, "senior"), (85, "senior")]:
    assert rerun(age=a) == g, f"For age = {a} print {g}"`,
      solution: 'age = 15\nif age < 13:\n    print("child")\nelif age < 20:\n    print("teenager")\nelif age < 60:\n    print("adult")\nelse:\n    print("senior")',
    } },
    { exercise: {
      task: { en: 'A calculator: use `a`, `b` and `op` (`+`, `-`, `*` or `/`) and print the result. For `/` with `b == 0` print `Cannot divide by zero`. For any other `op` print `Unknown`.', hi: 'Calculator: `a`, `b` aur `op` (`+`, `-`, `*` ya `/`) se result print karo. `/` mein `b == 0` ho to `Cannot divide by zero`. Koi aur `op` ho to `Unknown` print karo.' },
      starter: 'a = 20\nb = 4\nop = "+"\n',
      test: c`assert rerun(op="+") == "24"
assert rerun(op="-") == "16"
assert rerun(op="*") == "80"
assert rerun(op="/") == "5.0"
assert rerun(op="/", b=0) == "Cannot divide by zero"
assert rerun(op="%") == "Unknown"`,
      solution: 'a = 20\nb = 4\nop = "+"\nif op == "+":\n    print(a + b)\nelif op == "-":\n    print(a - b)\nelif op == "*":\n    print(a * b)\nelif op == "/":\n    if b == 0:\n        print("Cannot divide by zero")\n    else:\n        print(a / b)\nelse:\n    print("Unknown")',
    } },
    { exercise: {
      task: { en: 'Print the day name for `day` (1 = Monday ... 7 = Sunday), or `Invalid` for any other number.', hi: '`day` ka naam print karo (1 = Monday ... 7 = Sunday), ya kisi aur number par `Invalid`.' },
      starter: 'day = 3\n',
      test: c`names = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"]
for d in range(1, 8):
    assert rerun(day=d) == names[d - 1], f"For day = {d} print {names[d - 1]}"
assert rerun(day=0) == "Invalid"
assert rerun(day=8) == "Invalid"`,
      solution: 'day = 3\nif day == 1:\n    print("Monday")\nelif day == 2:\n    print("Tuesday")\nelif day == 3:\n    print("Wednesday")\nelif day == 4:\n    print("Thursday")\nelif day == 5:\n    print("Friday")\nelif day == 6:\n    print("Saturday")\nelif day == 7:\n    print("Sunday")\nelse:\n    print("Invalid")',
    } },
    { exercise: {
      task: { en: 'Fix the order so that 95 gets `A`, 80 gets `B` and 50 gets `D`.', hi: 'Order theek karo taaki 95 ko `A`, 80 ko `B` aur 50 ko `D` mile.' },
      starter: 'marks = 95\nif marks >= 40:\n    print("D")\nelif marks >= 75:\n    print("B")\nelif marks >= 90:\n    print("A")\n',
      test: c`assert rerun(marks=95) == "A"
assert rerun(marks=80) == "B"
assert rerun(marks=50) == "D"
assert rerun(marks=20) == ""`,
      solution: 'marks = 95\nif marks >= 90:\n    print("A")\nelif marks >= 75:\n    print("B")\nelif marks >= 40:\n    print("D")',
    } },
  ],
};
