// Python course. Every code block here is run by tests/check_python.py, so examples always work.
import more from './python-more.js';
import { pyCore } from './python-pro-1.js';
import { pyOop, pyQuality } from './python-pro-2.js';
import { pyData, pyEcosystem } from './python-pro-3.js';
import { dsCommon, dsAnalysis, dsML, dsAI } from './python-ds.js';
import { pyConditions } from './python-conditions.js';
import { upgradeGettingStarted } from './python-basics.js';
import { pyStrings } from './python-strings.js';
import { pyLoops } from './python-loops.js';
import { pyLists } from './python-lists.js';
import { pyCollections } from './python-collections.js';
import { pyFunctions } from './python-functions.js';
import { pyBuiltins } from './python-builtins.js';
import { pyErrors } from './python-errors.js';
import { pyFiles } from './python-files.js';
import { pyModules } from './python-modules.js';
import { pyNumbers } from './python-numbers.js';
import { pyOopBasics } from './python-oop.js';
import { pyAdvanced } from './python-advanced.js';
import { pyEcosystemNew } from './python-ecosystem-new.js';
import turtleGraphics from './python/ecosystem/turtle-graphics.js';
import { withPractice } from './python/extra.js';
import { pyDsMap, pyNumpy, pyPandas, pyCharts, pyML, pyAI, dsReplaces } from './python-ds-new.js';

const course = {
  id: 'python',
  name: 'Python',
  icon: 'brand-python',
  color: '#3B6FB6',
  color2: '#2C5aa0',
  runner: 'python',
  blurb: { en: 'From the very first line to a professional level: 1,000 turtle pictures, NumPy, pandas, Matplotlib, Seaborn, machine learning and AI, websites, desktop apps, automation, PDF and Excel, 18 projects, bug hunt, exam papers. 6,195 coding problems.', hi: 'Bilkul pehli line se professional level tak: 1,000 turtle pictures, NumPy, pandas, Matplotlib, Seaborn, machine learning aur AI, websites, desktop apps, automation, PDF aur Excel, 18 projects, bug hunt, exam papers. 6,195 coding problems.' },
  sections: [
    {
      title: { en: 'Getting started', hi: 'Shuruaat' },
      lessons: [
        {
          id: 'first-program',
          title: { en: 'Your first program', hi: 'Aapka pehla program' },
          blocks: [
            { en: `A **program** is a list of instructions for the computer. Python reads your instructions from top to bottom and does them one by one.

The first instruction everyone learns is \`print()\`. It shows text on the screen. Text goes inside quotes, so Python knows where it starts and ends.`,
              hi: `**Program** computer ke liye instructions ki list hoti hai. Python aapki instructions upar se neeche, ek-ek karke chalata hai.

Sabse pehli instruction jo sab seekhte hain wo hai \`print()\`. Ye screen par text dikhata hai. Text quotes ke andar likhte hain, taaki Python ko pata chale text kahan shuru aur kahan khatam hota hai.` },
            { code: 'print("Namaste, Python!")\nprint("I am learning to code.")' },
            { en: `Press **Run**. Each \`print()\` shows one line. Now change the words inside the quotes and run it again. Breaking things is allowed here: nothing on your phone can get damaged.

You can print numbers too. Numbers don't need quotes, and Python can do maths with them:`,
              hi: `**Run** dabao. Har \`print()\` ek line dikhata hai. Ab quotes ke andar ke shabd badlo aur phir chalao. Yahan galti karna bilkul theek hai, aapke phone ko kuch nahi hoga.

Aap numbers bhi print kar sakte ho. Numbers ko quotes nahi chahiye, aur Python unke saath maths kar sakta hai:` },
            { code: 'print(7)\nprint(2 + 3)\nprint("2 + 3")      # in quotes, it is just text\nprint("Total:", 10 * 4)' },
            { tip: { en: 'Anything after `#` is a **comment**. Python ignores it. Comments are notes for humans.', hi: '`#` ke baad jo bhi likha ho wo **comment** hai. Python use ignore karta hai. Comments insaano ke liye notes hote hain.' } },
            { en: 'When you give `print()` several things separated by commas, it puts a space between them.', hi: '`print()` ko comma laga ke kai cheezein do, to wo beech mein space daal deta hai.' },
            {
              exercise: {
                task: { en: 'Print exactly these two lines:\n\n`Hello, CodeSeekho`\n\n`5 + 5 = 10` (make Python calculate the 10)', hi: 'Ye do lines bilkul aise print karo:\n\n`Hello, CodeSeekho`\n\n`5 + 5 = 10` (10 Python khud calculate kare)' },
                starter: '# Write your code below\n',
                expect: 'Hello, CodeSeekho\n5 + 5 = 10',
                hint: { en: 'Use two `print()` lines. In the second one: `print("5 + 5 =", 5 + 5)`', hi: 'Do `print()` lines likho. Doosri mein: `print("5 + 5 =", 5 + 5)`' },
                solution: 'print("Hello, CodeSeekho")\nprint("5 + 5 =", 5 + 5)',
              },
            },
          ],
        },
        {
          id: 'variables',
          title: { en: 'Variables and data types', hi: 'Variables aur data types' },
          blocks: [
            { en: `A **variable** is a name that stores a value, like a labelled box. You create one with \`=\`:

\`city = "Varanasi"\` means "put the text Varanasi in a box called city".

After that, you can use the name instead of the value.`,
              hi: `**Variable** ek naam hai jo value store karta hai, jaise label laga dabba. \`=\` se banate hain:

\`city = "Varanasi"\` ka matlab "Varanasi text ko city naam ke dabbe mein rakh do".

Uske baad value ki jagah naam use kar sakte ho.` },
            { code: 'name = "Priya"\nage = 19\nheight = 5.4\nis_student = True\n\nprint(name, "is", age, "years old")\nage = age + 1          # a variable can change\nprint("Next year:", age)' },
            { en: `Every value has a **type**. The four you will use all the time:

| Type | Example | Meaning |
|---|---|---|
| \`str\` | \`"Hello"\` | text (a string of letters) |
| \`int\` | \`42\` | whole number |
| \`float\` | \`3.14\` | number with a decimal point |
| \`bool\` | \`True\` / \`False\` | yes or no |

\`type()\` tells you the type of any value:`,
              hi: `Har value ka ek **type** hota hai. Ye chaar sabse zyada kaam aate hain:

| Type | Example | Matlab |
|---|---|---|
| \`str\` | \`"Hello"\` | text |
| \`int\` | \`42\` | poora number |
| \`float\` | \`3.14\` | decimal wala number |
| \`bool\` | \`True\` / \`False\` | haan ya na |

\`type()\` kisi bhi value ka type batata hai:` },
            { code: 'print(type("Hello"))\nprint(type(42))\nprint(type(3.14))\nprint(type(True))\n\n# Changing a type\nprint(int("25") + 5)\nprint(str(100) + " rupees")' },
            { warn: { en: 'Variable names can use letters, digits and `_`, but cannot start with a digit or contain spaces. `my_marks` works; `my marks` and `2marks` don’t. Names are case-sensitive: `Age` and `age` are different boxes.', hi: 'Variable ke naam mein letters, digits aur `_` chal sakte hain, lekin digit se shuru nahi ho sakta aur space nahi ho sakta. `my_marks` sahi hai; `my marks` aur `2marks` galat. `Age` aur `age` alag-alag dabbe hain.' } },
            {
              exercise: {
                task: { en: 'Make a variable `item` with the value `"Notebook"` and a variable `price` with the value `60`. Then print `Notebook costs 60 rupees` using the variables.', hi: '`item` variable banao jiski value `"Notebook"` ho, aur `price` jiski value `60` ho. Phir variables use karke `Notebook costs 60 rupees` print karo.' },
                starter: 'item = \nprice = \n',
                expect: 'Notebook costs 60 rupees',
                hint: { en: '`print(item, "costs", price, "rupees")`', hi: '`print(item, "costs", price, "rupees")`' },
                solution: 'item = "Notebook"\nprice = 60\nprint(item, "costs", price, "rupees")',
              },
            },
          ],
        },
        {
          id: 'input',
          title: { en: 'Taking input', hi: 'User se input lena' },
          blocks: [
            { en: `\`input()\` asks the user a question and waits for an answer. Whatever they type comes back as **text** (a \`str\`).

On this site, type your answers in the **Input** box above the Run button, one answer per line. Try it:`,
              hi: `\`input()\` user se sawaal poochhta hai aur jawab ka intezaar karta hai. User jo bhi likhe, wo **text** (\`str\`) ban ke aata hai.

Is website par jawab Run button ke upar **Input** box mein likho, har line mein ek jawab. Try karo:` },
            { code: 'name = input("What is your name? ")\ncity = input("Which city are you from? ")\nprint("Welcome,", name, "from", city + "!")', stdin: 'Manish\nPrayagraj' },
            { en: `Because input is always text, you must convert it before doing maths. \`int()\` turns text into a whole number, \`float()\` into a decimal number.`,
              hi: `Input hamesha text hota hai, isliye maths se pehle convert karna padta hai. \`int()\` text ko poore number mein badalta hai, \`float()\` decimal number mein.` },
            { code: 'a = int(input("First number: "))\nb = int(input("Second number: "))\nprint("Sum:", a + b)\nprint("Without int() you would get:", str(a) + str(b))', stdin: '12\n30' },
            {
              exercise: {
                task: { en: 'Ask for a number of rupees with `input()`, convert it with `int()`, and print the amount in paise (1 rupee = 100 paise). For input `25` the output must end with `2500 paise`.', hi: '`input()` se rupaye poochho, `int()` se convert karo, aur paise mein print karo (1 rupaya = 100 paise). Input `25` ho to output ke end mein `2500 paise` aana chahiye.' },
                starter: 'rupees = int(input("Rupees: "))\n',
                stdin: '25',
                expect: 'Rupees: 25\n2500 paise',
                hint: { en: '`print(rupees * 100, "paise")`', hi: '`print(rupees * 100, "paise")`' },
                solution: 'rupees = int(input("Rupees: "))\nprint(rupees * 100, "paise")',
              },
            },
          ],
        },
        {
          id: 'operators',
          title: { en: 'Maths and operators', hi: 'Maths aur operators' },
          blocks: [
            { en: `Python is a great calculator. These are the **arithmetic operators**:

| Operator | Does | Example | Result |
|---|---|---|---|
| \`+ - *\` | add, subtract, multiply | \`6 * 7\` | \`42\` |
| \`/\` | divide (always a float) | \`7 / 2\` | \`3.5\` |
| \`//\` | divide, drop the decimals | \`7 // 2\` | \`3\` |
| \`%\` | remainder | \`7 % 2\` | \`1\` |
| \`**\` | power | \`2 ** 10\` | \`1024\` |`,
              hi: `Python ek badhiya calculator hai. Ye hain **arithmetic operators**:

| Operator | Kaam | Example | Result |
|---|---|---|---|
| \`+ - *\` | jod, ghatao, guna | \`6 * 7\` | \`42\` |
| \`/\` | bhaag (hamesha float) | \`7 / 2\` | \`3.5\` |
| \`//\` | bhaag, decimal hatao | \`7 // 2\` | \`3\` |
| \`%\` | sheshfal (remainder) | \`7 % 2\` | \`1\` |
| \`**\` | power | \`2 ** 10\` | \`1024\` |` },
            { code: 'marks = [78, 92, 85]\ntotal = 78 + 92 + 85\nprint("Total:", total)\nprint("Average:", total / 3)\nprint("Rounded:", round(total / 3, 1))\n\nminutes = 135\nprint(minutes // 60, "hours and", minutes % 60, "minutes")' },
            { en: `**Comparison operators** answer yes/no questions and give \`True\` or \`False\`: \`==\` equal, \`!=\` not equal, \`<\`, \`>\`, \`<=\`, \`>=\`.

**Logical operators** combine them: \`and\` (both true), \`or\` (at least one true), \`not\` (flip).`,
              hi: `**Comparison operators** haan/na wale sawaalon ka jawab \`True\` ya \`False\` mein dete hain: \`==\` barabar, \`!=\` barabar nahi, \`<\`, \`>\`, \`<=\`, \`>=\`.

**Logical operators** inhe jodte hain: \`and\` (dono sach), \`or\` (kam se kam ek sach), \`not\` (ulta).` },
            { code: 'age = 19\nhas_id = True\nprint(age >= 18)\nprint(age >= 18 and has_id)\nprint(age < 13 or age > 60)\nprint(not has_id)\n\nscore = 10\nscore += 5      # same as score = score + 5\nprint(score)' },
            { tip: { en: 'Remember: one `=` stores a value, two `==` compares values.', hi: 'Yaad rakho: ek `=` value store karta hai, do `==` values compare karta hai.' } },
            {
              exercise: {
                task: { en: 'A shop sells pens at 12 rupees each. You buy 7 pens and pay with a 100 rupee note. Store these in variables and print the change you get back, like: `Change: 16`', hi: 'Ek pen 12 rupaye ka hai. Aap 7 pen lete ho aur 100 ka note dete ho. Variables mein rakho aur wapas milne wale paise print karo, aise: `Change: 16`' },
                starter: 'price = 12\ncount = 7\npaid = 100\n',
                expect: 'Change: 16',
                hint: { en: 'Change = paid − price × count', hi: 'Change = paid − price × count' },
                solution: 'price = 12\ncount = 7\npaid = 100\nprint("Change:", paid - price * count)',
              },
            },
          ],
        },
      ],
    },
    {
      title: { en: 'Decisions and loops', hi: 'Faisle aur loops' },
      lessons: [
        {
          id: 'strings',
          title: { en: 'Working with text (strings)', hi: 'Text ke saath kaam (strings)' },
          blocks: [
            { en: `A **string** is text. You can join strings with \`+\`, repeat them with \`*\`, and measure them with \`len()\`.

The neatest way to mix text and values is an **f-string**: put \`f\` before the quotes and write variables inside \`{ }\`.`,
              hi: `**String** matlab text. Strings ko \`+\` se jod sakte ho, \`*\` se repeat kar sakte ho, aur \`len()\` se length naap sakte ho.

Text aur values ko milane ka sabse saaf tareeka hai **f-string**: quotes se pehle \`f\` lagao aur variables \`{ }\` ke andar likho.` },
            { code: 'first = "Manish"\nlast = "Maurya"\nfull = first + " " + last\nprint(full)\nprint(len(full), "characters")\nprint("-" * 20)\n\nmarks = 91.456\nprint(f"{first} scored {marks:.1f}% in Python")' },
            { en: `Strings come with handy **methods** (functions you call with a dot):`, hi: `Strings ke saath kaam ke **methods** aate hain (dot laga ke call karte hain):` },
            { code: 'msg = "  learn python daily  "\nprint(msg.strip())          # remove spaces at the ends\nprint(msg.upper())\nprint(msg.strip().title())\nprint(msg.replace("daily", "every day"))\nprint("python" in msg)       # is it inside?\n\nword = "CodeSeekho"\nprint(word[0], word[-1])     # first and last letter\nprint(word[0:4])             # slice: letters 0 to 3\nprint(word[::-1])            # reversed' },
            { tip: { en: 'Positions (indexes) start at **0**. `word[-1]` counts from the end.', hi: 'Positions (index) **0** se shuru hoti hain. `word[-1]` end se ginta hai.' } },
            {
              exercise: {
                task: { en: 'The variable `name` has extra spaces and odd capitals. Print it cleaned up and in title case, followed by its length, like: `Rahul Kumar 11`', hi: '`name` mein faltu spaces aur ajeeb capital letters hain. Use saaf karke title case mein print karo, saath mein uski length, aise: `Rahul Kumar 11`' },
                starter: 'name = "   rAHUL kUMAR "\n',
                expect: 'Rahul Kumar 11',
                hint: { en: 'Make `clean = name.strip().title()` first, then `print(clean, len(clean))`.', hi: 'Pehle `clean = name.strip().title()` banao, phir `print(clean, len(clean))`.' },
                solution: 'name = "   rAHUL kUMAR "\nclean = name.strip().title()\nprint(clean, len(clean))',
              },
            },
          ],
        },
        {
          id: 'if-else',
          title: { en: 'Making decisions: if, elif, else', hi: 'Faisle lena: if, elif, else' },
          blocks: [
            { en: `\`if\` runs some code **only when** a condition is \`True\`. The code that belongs to the \`if\` is **indented** (pushed right by 4 spaces). Indentation is how Python knows which lines are inside.

- \`elif\` ("else if") checks another condition when the first was false.
- \`else\` runs when nothing above was true.`,
              hi: `\`if\` kuch code **sirf tab** chalata hai jab condition \`True\` ho. \`if\` ke andar wala code **indent** hota hai (4 space aage). Indentation se hi Python samajhta hai kaunsi lines andar hain.

- \`elif\` ("else if") pehli condition galat ho to doosri check karta hai.
- \`else\` tab chalta hai jab upar kuch bhi sach na ho.` },
            { code: 'marks = int(input("Marks out of 100: "))\n\nif marks >= 90:\n    print("Grade A+ 🌟")\nelif marks >= 75:\n    print("Grade A")\nelif marks >= 40:\n    print("Passed")\nelse:\n    print("Try again, you can do it")\n\nprint("Result checked.")   # not indented: always runs', stdin: '82' },
            { warn: { en: 'Don’t forget the colon `:` at the end of `if`, `elif` and `else` lines. Missing it is the most common beginner error.', hi: '`if`, `elif` aur `else` line ke end mein colon `:` mat bhoolna. Ye beginners ki sabse common galti hai.' } },
            { en: `You can put an \`if\` inside another \`if\`, and you can write a short one on one line:`, hi: `Ek \`if\` ke andar doosra \`if\` likh sakte ho, aur chhota sa \`if\` ek line mein bhi:` },
            { code: 'age = 20\ncitizen = True\nif age >= 18:\n    if citizen:\n        print("You can vote")\n    else:\n        print("Only citizens can vote")\n\nstatus = "adult" if age >= 18 else "minor"\nprint(status)' },
            {
              exercise: {
                task: { en: 'Write a program that reads a number and prints `Even` if it divides by 2 and `Odd` if not. The Input box already has `7`, so the answer should be `Odd`.', hi: 'Ek number padho aur agar 2 se poora bhaag ho jaye to `Even`, warna `Odd` print karo. Input box mein `7` hai, to jawab `Odd` aana chahiye.' },
                starter: 'n = int(input())\n',
                stdin: '7',
                expect: '7\nOdd',
                hint: { en: 'A number is even when `n % 2 == 0`.', hi: 'Number even hai jab `n % 2 == 0` ho.' },
                solution: 'n = int(input())\nif n % 2 == 0:\n    print("Even")\nelse:\n    print("Odd")',
              },
            },
          ],
        },
        {
          id: 'for-loops',
          title: { en: 'Repeating with for loops', hi: 'for loop se repeat karna' },
          blocks: [
            { en: `A **loop** repeats code. A \`for\` loop goes through items one at a time. \`range()\` makes a sequence of numbers:

- \`range(5)\` gives 0, 1, 2, 3, 4
- \`range(1, 6)\` gives 1 to 5
- \`range(0, 20, 5)\` gives 0, 5, 10, 15 (steps of 5)`,
              hi: `**Loop** code ko repeat karta hai. \`for\` loop items ko ek-ek karke chalta hai. \`range()\` numbers ki series banata hai:

- \`range(5)\` deta hai 0, 1, 2, 3, 4
- \`range(1, 6)\` deta hai 1 se 5
- \`range(0, 20, 5)\` deta hai 0, 5, 10, 15 (5 ke kadam)` },
            { code: 'for i in range(1, 6):\n    print("Lap", i)\n\n# Times table\nn = 7\nfor i in range(1, 11):\n    print(f"{n} x {i} = {n * i}")' },
            { en: `\`for\` works on anything with items: a string gives letters, a list gives its elements. Loops can also add things up as they go:`, hi: `\`for\` kisi bhi cheez par chalta hai jisme items ho: string se letters milte hain, list se uske elements. Loop chalte-chalte cheezein jod bhi sakta hai:` },
            { code: 'for ch in "India":\n    print(ch, end=" ")\nprint()\n\ntotal = 0\nfor x in [10, 20, 30, 40]:\n    total += x\nprint("Sum:", total)\n\nfor i in range(1, 5):\n    print("*" * i)' },
            { tip: { en: '`print(..., end=" ")` stops `print` from moving to a new line.', hi: '`print(..., end=" ")` likhne se `print` nayi line par nahi jaata.' } },
            {
              exercise: {
                task: { en: 'Use a `for` loop to add up all numbers from 1 to 100 and print only the total.', hi: '`for` loop se 1 se 100 tak saare numbers jodo aur sirf total print karo.' },
                starter: 'total = 0\n',
                expect: '5050',
                hint: { en: '`for i in range(1, 101):` then `total += i`. Print after the loop, without indentation.', hi: '`for i in range(1, 101):` phir `total += i`. Print loop ke baad, bina indent ke.' },
                solution: 'total = 0\nfor i in range(1, 101):\n    total += i\nprint(total)',
              },
            },
          ],
        },
        {
          id: 'while-loops',
          title: { en: 'while loops, break and continue', hi: 'while loop, break aur continue' },
          blocks: [
            { en: `A \`while\` loop repeats **as long as** a condition stays true. Use it when you don't know in advance how many times to repeat.`, hi: `\`while\` loop tab tak chalta hai **jab tak** condition sach hai. Jab pehle se pata na ho kitni baar repeat karna hai, tab ye use karo.` },
            { code: 'balance = 1000\nmonth = 0\nwhile balance < 2000:\n    balance = balance * 1.1   # grows 10% each month\n    month += 1\nprint(f"Doubled after {month} months: {balance:.0f}")' },
            { en: `- \`break\` leaves the loop immediately.
- \`continue\` skips the rest of this round and goes to the next one.`,
              hi: `- \`break\` loop ko turant rok deta hai.
- \`continue\` is round ka baaki code chhod ke agle round par chala jaata hai.` },
            { code: 'for n in range(1, 20):\n    if n % 3 == 0:\n        continue        # skip multiples of 3\n    if n > 10:\n        break           # stop after 10\n    print(n, end=" ")' },
            { warn: { en: 'If the condition never becomes false, the loop runs forever. If that happens here, press **Stop**.', hi: 'Agar condition kabhi false na ho, to loop hamesha chalta rahega. Aisa ho to **Stop** dabao.' } },
            {
              exercise: {
                task: { en: 'Start with `n = 1`. Using a `while` loop, keep doubling `n` while it is less than 500. Print the final value of `n`.', hi: '`n = 1` se shuru karo. `while` loop se `n` ko double karte raho jab tak wo 500 se kam hai. Aakhri `n` print karo.' },
                starter: 'n = 1\n',
                expect: '512',
                solution: 'n = 1\nwhile n < 500:\n    n = n * 2\nprint(n)',
              },
            },
          ],
        },
      ],
    },
    {
      title: { en: 'Collections', hi: 'Collections' },
      lessons: [
        {
          id: 'lists',
          title: { en: 'Lists', hi: 'Lists' },
          blocks: [
            { en: `A **list** holds many values in order, inside square brackets. Lists can grow, shrink and change.`, hi: `**List** kai values ko order mein rakhti hai, square brackets ke andar. List badh sakti hai, ghat sakti hai aur badal sakti hai.` },
            { code: 'fruits = ["mango", "banana", "guava"]\nprint(fruits[0], len(fruits))\n\nfruits.append("apple")       # add at the end\nfruits.insert(1, "litchi")   # add at position 1\nfruits.remove("banana")      # remove by value\nprint(fruits)\n\nfruits.sort()\nprint("Sorted:", fruits)\nprint("Last two:", fruits[-2:])' },
            { en: `Useful built-ins for lists of numbers: \`sum()\`, \`min()\`, \`max()\`, \`sorted()\`. And a Python favourite, the **list comprehension**, builds a new list in one line:`, hi: `Numbers ki list ke liye kaam ke functions: \`sum()\`, \`min()\`, \`max()\`, \`sorted()\`. Aur Python ka favourite, **list comprehension**, ek line mein nayi list banata hai:` },
            { code: 'marks = [56, 91, 73, 88, 64]\nprint("Highest:", max(marks), "Lowest:", min(marks))\nprint("Average:", sum(marks) / len(marks))\n\nsquares = [n * n for n in range(1, 6)]\nprint(squares)\npassed = [m for m in marks if m >= 70]\nprint("70 or more:", passed)\n\nfor i, m in enumerate(marks, start=1):\n    print(f"Student {i}: {m}")' },
            {
              exercise: {
                task: { en: 'From the list `prices`, make a new list `cheap` with only prices below 500, then print `cheap`.', hi: '`prices` list se nayi list `cheap` banao jisme sirf 500 se kam prices ho, phir `cheap` print karo.' },
                starter: 'prices = [120, 899, 45, 1499, 350, 999, 60]\n',
                expect: '[120, 45, 350, 60]',
                hint: { en: '`cheap = [p for p in prices if p < 500]`', hi: '`cheap = [p for p in prices if p < 500]`' },
                solution: 'prices = [120, 899, 45, 1499, 350, 999, 60]\ncheap = [p for p in prices if p < 500]\nprint(cheap)',
              },
            },
          ],
        },
        {
          id: 'tuples-sets',
          title: { en: 'Tuples and sets', hi: 'Tuples aur sets' },
          blocks: [
            { en: `A **tuple** is like a list that cannot change. Use round brackets. Good for values that belong together, like coordinates.

A **set** keeps only **unique** values and has no order. Great for removing duplicates and comparing groups.`,
              hi: `**Tuple** list jaisa hai lekin badal nahi sakta. Round brackets use hote hain. Saath rehne wali values ke liye accha, jaise coordinates.

**Set** sirf **unique** values rakhta hai aur uska koi order nahi hota. Duplicates hatane aur groups compare karne ke liye badhiya.` },
            { code: 'point = (3, 4)\nx, y = point            # unpacking\nprint(x, y)\n\nvisitors = ["Delhi", "Pune", "Delhi", "Patna", "Pune"]\nunique = set(visitors)\nprint(len(visitors), "visits from", len(unique), "cities")\n\npython_club = {"Asha", "Ravi", "Meena"}\nweb_club = {"Ravi", "Kiran", "Meena"}\nprint("Both clubs:", sorted(python_club & web_club))\nprint("Any club:", sorted(python_club | web_club))\nprint("Only Python:", python_club - web_club)' },
            {
              exercise: {
                task: { en: 'Print how many **different** numbers are in `nums`.', hi: '`nums` mein kitne **alag-alag** numbers hain, print karo.' },
                starter: 'nums = [4, 7, 4, 2, 9, 7, 7, 1, 2]\n',
                expect: '5',
                solution: 'nums = [4, 7, 4, 2, 9, 7, 7, 1, 2]\nprint(len(set(nums)))',
              },
            },
          ],
        },
        {
          id: 'dictionaries',
          title: { en: 'Dictionaries', hi: 'Dictionaries' },
          blocks: [
            { en: `A **dictionary** stores **key: value** pairs, like a phone book: you look up a key and get its value. Keys are usually strings.`, hi: `**Dictionary** **key: value** jode rakhti hai, jaise phone book: key dhoondo aur uski value milti hai. Keys aksar strings hoti hain.` },
            { code: 'student = {"name": "Ananya", "city": "Chennai", "marks": 95}\nprint(student["name"])\nstudent["marks"] = 97          # change\nstudent["course"] = "ML"       # add\nprint(student)\nprint(student.get("age", "not given"))\n\nfor key, value in student.items():\n    print(f"{key:>7}: {value}")' },
            { en: `A classic use: **counting** things.`, hi: `Ek classic use: cheezein **ginna**.` },
            { code: 'text = "the cat and the dog and the cow"\ncounts = {}\nfor word in text.split():\n    counts[word] = counts.get(word, 0) + 1\nprint(counts)\nprint("Most common:", max(counts, key=counts.get))' },
            {
              exercise: {
                task: { en: 'The dictionary `stock` has items and quantities. Print the names of items that are out of stock (quantity 0), one per line.', hi: '`stock` dictionary mein items aur unki quantity hai. Jo items khatam ho gaye (quantity 0), unke naam ek-ek line mein print karo.' },
                starter: 'stock = {"pen": 40, "eraser": 0, "ruler": 12, "glue": 0}\n',
                expect: 'eraser\nglue',
                hint: { en: 'Loop with `for item, qty in stock.items():` and check `if qty == 0:`', hi: '`for item, qty in stock.items():` se loop karo aur `if qty == 0:` check karo' },
                solution: 'stock = {"pen": 40, "eraser": 0, "ruler": 12, "glue": 0}\nfor item, qty in stock.items():\n    if qty == 0:\n        print(item)',
              },
            },
          ],
        },
      ],
    },
    {
      title: { en: 'Functions', hi: 'Functions' },
      lessons: [
        {
          id: 'functions',
          title: { en: 'Writing your own functions', hi: 'Apne functions banana' },
          blocks: [
            { en: `A **function** is a named block of code you can reuse. Define it with \`def\`, give it **parameters** (inputs), and send a result back with \`return\`.`, hi: `**Function** naam wala code ka block hai jise baar-baar use kar sakte ho. \`def\` se banate hain, **parameters** (inputs) dete hain, aur \`return\` se result wapas bhejte hain.` },
            { code: 'def greet(name):\n    print(f"Namaste, {name}!")\n\ngreet("Riya")\ngreet("Arjun")\n\ndef area(length, width):\n    return length * width\n\nroom = area(12, 10)\nprint("Room area:", room, "sq ft")' },
            { en: `Parameters can have **default values**, and you can pass arguments by name. A function can return several values as a tuple.`, hi: `Parameters ki **default value** ho sakti hai, aur arguments naam se bhi de sakte ho. Function kai values ek tuple mein return kar sakta hai.` },
            { code: 'def price_with_gst(price, rate=18):\n    return round(price * (1 + rate / 100), 2)\n\nprint(price_with_gst(1000))\nprint(price_with_gst(1000, rate=5))\n\ndef min_max(nums):\n    return min(nums), max(nums)\n\nlow, high = min_max([7, 3, 9, 1])\nprint(low, high)\n\nsquare = lambda x: x * x    # a tiny one-line function\nprint(square(9))' },
            { tip: { en: 'Good function names are verbs that say what the function does: `calculate_fee`, `is_even`, `send_message`.', hi: 'Function ka naam aisa rakho jo bataye wo kya karta hai: `calculate_fee`, `is_even`, `send_message`.' } },
            {
              exercise: {
                task: { en: 'Write a function `is_adult(age)` that **returns** `True` when age is 18 or more, otherwise `False`. (The check calls your function with different ages.)', hi: 'Ek function `is_adult(age)` likho jo age 18 ya zyada ho to `True` **return** kare, warna `False`. (Check aapke function ko alag-alag ages se chalayega.)' },
                starter: 'def is_adult(age):\n    \n',
                test: 'assert is_adult(18) is True, "is_adult(18) should return True"\nassert is_adult(17) is False, "is_adult(17) should return False"\nassert is_adult(45) is True',
                hint: { en: '`return age >= 18` does it in one line.', hi: '`return age >= 18` ek line mein kaam kar deta hai.' },
                solution: 'def is_adult(age):\n    return age >= 18',
              },
            },
          ],
        },
      ],
    },
    {
      title: { en: 'Drawing with turtle', hi: 'Turtle se drawing' },
      lessons: [
        {
          id: 'turtle-basics',
          title: { en: 'Draw with Python turtle', hi: 'Python turtle se drawing' },
          blocks: [
            { en: `The \`turtle\` module gives you a pen on a canvas. You steer it with commands, and it draws wherever it walks. It is the most fun way to practise loops.

- \`forward(100)\` / \`backward(100)\` moves in pixels
- \`left(90)\` / \`right(90)\` turns in degrees
- \`color("red")\`, \`pensize(3)\`, \`penup()\`, \`pendown()\`, \`goto(x, y)\``,
              hi: `\`turtle\` module aapko canvas par ek pen deta hai. Commands se use chalao, aur wo jahan chalta hai wahan line banata hai. Loops practice karne ka sabse mazedaar tareeka.

- \`forward(100)\` / \`backward(100)\` pixels mein chalta hai
- \`left(90)\` / \`right(90)\` degrees mein mudta hai
- \`color("red")\`, \`pensize(3)\`, \`penup()\`, \`pendown()\`, \`goto(x, y)\`` },
            { code: 'import turtle\n\nt = turtle.Turtle()\nt.pensize(3)\nt.color("royalblue")\n\nfor side in range(4):      # a square\n    t.forward(120)\n    t.left(90)\n\nt.penup()\nt.goto(-80, -100)\nt.pendown()\nt.color("crimson")\nfor side in range(3):      # a triangle\n    t.forward(100)\n    t.left(120)' },
            { en: `To **fill** a shape, set a fill colour and wrap the drawing in \`begin_fill()\` and \`end_fill()\`. \`circle(r)\` draws a circle.`, hi: `Shape ko **rang** se bharne ke liye fill colour do aur drawing ko \`begin_fill()\` aur \`end_fill()\` ke beech rakho. \`circle(r)\` gola banata hai.` },
            { code: 'import turtle\nt = turtle.Turtle()\nturtle.bgcolor("midnightblue")\n\nt.color("gold", "orange")\nt.begin_fill()\nfor i in range(5):          # a star\n    t.forward(160)\n    t.right(144)\nt.end_fill()\n\nt.penup(); t.goto(40, -120); t.pendown()\nt.color("white", "lightyellow")\nt.begin_fill()\nt.circle(30)\nt.end_fill()' },
            { tip: { en: 'Classic turtle opens a desktop window. Here, CodeSeekho draws the same commands right below your code, so it works on phones too.', hi: 'Asli turtle desktop window kholta hai. Yahan CodeSeekho wahi commands aapke code ke neeche draw karta hai, isliye phone par bhi chalta hai.' } },
            {
              exercise: {
                task: { en: 'Draw a **hexagon** (6 equal sides). Each side is 80 long. Turn by `360 / 6` degrees at each corner.', hi: 'Ek **hexagon** (6 barabar sides) banao. Har side 80 lambi ho. Har kone par `360 / 6` degree mudo.' },
                starter: 'import turtle\nt = turtle.Turtle()\n',
                test: 'import turtle as _t\n_lines = [o for o in _t._ops if o[0] == "line"]\nassert len(_lines) == 6, "Draw exactly 6 lines"\nassert all(abs(((o[4]-o[2])**2 + (o[5]-o[3])**2) ** 0.5 - 80) < 0.5 for o in _lines), "Each side should be 80 long"\nassert abs(_lines[-1][4]) < 0.5 and abs(_lines[-1][5]) < 0.5, "The shape should close where it started"',
                hint: { en: '`for i in range(6):` then `t.forward(80)` and `t.left(60)`.', hi: '`for i in range(6):` phir `t.forward(80)` aur `t.left(60)`.' },
                solution: 'import turtle\nt = turtle.Turtle()\nfor i in range(6):\n    t.forward(80)\n    t.left(60)',
              },
            },
          ],
        },
        {
          id: 'turtle-patterns',
          title: { en: 'Patterns, spirals and rangoli', hi: 'Patterns, spirals aur rangoli' },
          blocks: [
            { en: `Small changes inside a loop create beautiful patterns. Here the line gets a little longer every step, which makes a **spiral**:`, hi: `Loop ke andar chhote badlav se sundar patterns bante hain. Yahan har kadam par line thodi lambi hoti hai, jisse **spiral** banta hai:` },
            { code: 'import turtle\nt = turtle.Turtle()\nturtle.bgcolor("black")\ncolors = ["red", "orange", "yellow", "lime", "cyan", "violet"]\nt.pensize(2)\nfor i in range(120):\n    t.color(colors[i % 6])\n    t.forward(i * 2)\n    t.left(59)' },
            { en: `Repeat a shape while turning, and you get a **rangoli**. Change the numbers and see what happens:`, hi: `Shape ko ghumate hue repeat karo, to **rangoli** ban jaati hai. Numbers badlo aur dekho kya hota hai:` },
            { code: 'import turtle\nt = turtle.Turtle()\nt.hideturtle()\npetal_colors = ["#E0413A", "#F5A623", "#3B6FB6", "#138A72"]\nfor i in range(36):\n    t.color(petal_colors[i % 4])\n    t.circle(70)\n    t.left(10)\n\nt.penup(); t.goto(0, -12); t.pendown()\nt.dot(30, "gold")' },
            { en: `Draw text with \`write()\`. Here is a small bar chart drawn only with turtle:`, hi: `\`write()\` se text likh sakte ho. Ye ek chhota bar chart hai jo sirf turtle se bana hai:` },
            { code: 'import turtle\nt = turtle.Turtle()\nt.hideturtle()\nmarks = {"Maths": 88, "Science": 72, "English": 95}\nx = -150\nfor subject, m in marks.items():\n    t.penup(); t.goto(x, -100); t.pendown()\n    t.color("black", "#3B6FB6")\n    t.begin_fill()\n    for side in [60, m * 2, 60, m * 2]:\n        t.forward(side)\n        t.left(90)\n    t.end_fill()\n    t.penup(); t.goto(x + 30, -125)\n    t.write(subject, align="center", font=("Arial", 11, "normal"))\n    x += 110' },
            {
              exercise: {
                task: { en: 'Draw **10 squares** of side 100, turning the turtle 36 degrees after each square, to make a flower pattern.', hi: '100 side ke **10 squares** banao, har square ke baad turtle ko 36 degree ghumao, taaki phool jaisa pattern bane.' },
                starter: 'import turtle\nt = turtle.Turtle()\n',
                test: 'import turtle as _t\n_lines = [o for o in _t._ops if o[0] == "line"]\nassert len(_lines) == 40, f"10 squares need 40 lines, you drew {len(_lines)}"',
                hint: { en: 'A loop inside a loop: the outer one runs 10 times, the inner one draws 4 sides.', hi: 'Loop ke andar loop: bahar wala 10 baar, andar wala 4 sides banata hai.' },
                solution: 'import turtle\nt = turtle.Turtle()\nfor i in range(10):\n    for side in range(4):\n        t.forward(100)\n        t.left(90)\n    t.left(36)',
              },
            },
          ],
        },
      ],
    },
    {
      title: { en: 'Going further', hi: 'Aage badhte hain' },
      lessons: [
        {
          id: 'errors',
          title: { en: 'Errors and try / except', hi: 'Errors aur try / except' },
          blocks: [
            { en: `Errors are normal. When Python can't do something, it stops and shows an **error** with the line number and the reason. Read the **last line** first, it tells you what went wrong.

Common ones: \`SyntaxError\` (typo in code), \`NameError\` (unknown name), \`TypeError\` (wrong kind of value), \`ValueError\` (right kind, bad value), \`ZeroDivisionError\`.`,
              hi: `Errors aana normal hai. Jab Python koi kaam nahi kar pata, wo ruk ke **error** dikhata hai, line number aur wajah ke saath. Pehle **aakhri line** padho, wahi batati hai galti kya hai.

Common errors: \`SyntaxError\` (code mein typo), \`NameError\` (anjaan naam), \`TypeError\` (galat type ki value), \`ValueError\` (sahi type, galat value), \`ZeroDivisionError\`.` },
            { code: 'age = "twenty"\nprint(int(age) + 1)' },
            { en: `With \`try\` / \`except\` your program can handle an error instead of crashing:`, hi: `\`try\` / \`except\` se program error ko sambhal leta hai, band nahi hota:` },
            { code: 'for text in ["42", "seven", "0"]:\n    try:\n        n = int(text)\n        print(f"100 / {n} = {100 / n}")\n    except ValueError:\n        print(f"{text!r} is not a number")\n    except ZeroDivisionError:\n        print("Can\'t divide by zero")\n    finally:\n        print("  checked", text)' },
            {
              exercise: {
                task: { en: 'Finish `safe_int(text)`: return the number if `text` can be turned into an int, otherwise return `0`.', hi: '`safe_int(text)` poora karo: agar `text` int ban sakta hai to number return karo, warna `0`.' },
                starter: 'def safe_int(text):\n    \n',
                test: 'assert safe_int("15") == 15\nassert safe_int("abc") == 0, "safe_int(\\"abc\\") should return 0"\nassert safe_int("-3") == -3',
                hint: { en: 'Put `return int(text)` inside `try:` and `return 0` inside `except ValueError:`', hi: '`try:` ke andar `return int(text)` aur `except ValueError:` ke andar `return 0`' },
                solution: 'def safe_int(text):\n    try:\n        return int(text)\n    except ValueError:\n        return 0',
              },
            },
          ],
        },
        {
          id: 'classes',
          title: { en: 'Classes and objects (OOP)', hi: 'Classes aur objects (OOP)' },
          blocks: [
            { en: `**Object-oriented programming** groups data and the functions that work on it. A **class** is a blueprint; an **object** is one thing made from it.

- \`__init__\` runs when an object is created and sets its starting data.
- \`self\` means "this particular object".
- Functions inside a class are called **methods**.`,
              hi: `**Object-oriented programming** data aur us par kaam karne wale functions ko ek saath rakhta hai. **Class** ek naksha (blueprint) hai; **object** us naksha se bani ek cheez.

- \`__init__\` object bante hi chalta hai aur shuruaati data set karta hai.
- \`self\` ka matlab "yahi wala object".
- Class ke andar ke functions ko **methods** kehte hain.` },
            { code: 'class BankAccount:\n    def __init__(self, owner, balance=0):\n        self.owner = owner\n        self.balance = balance\n\n    def deposit(self, amount):\n        self.balance += amount\n\n    def withdraw(self, amount):\n        if amount > self.balance:\n            print("Not enough balance")\n            return\n        self.balance -= amount\n\n    def __str__(self):\n        return f"{self.owner}: Rs {self.balance}"\n\nacc = BankAccount("Manish", 500)\nacc.deposit(1500)\nacc.withdraw(300)\nacc.withdraw(5000)\nprint(acc)' },
            { en: `**Inheritance** lets a new class reuse an existing one and add or change behaviour:`, hi: `**Inheritance** se nayi class purani class ka code reuse karke kuch naya jod ya badal sakti hai:` },
            { code: 'class Animal:\n    def __init__(self, name):\n        self.name = name\n    def speak(self):\n        return "..."\n\nclass Dog(Animal):\n    def speak(self):\n        return "Woof"\n\nclass Cow(Animal):\n    def speak(self):\n        return "Moo"\n\nfor a in [Dog("Sheru"), Cow("Gauri")]:\n    print(a.name, "says", a.speak())' },
            {
              exercise: {
                task: { en: 'Make a class `Rectangle` with `width` and `height` set in `__init__`, and a method `area()` that returns width × height.', hi: '`Rectangle` class banao jisme `__init__` mein `width` aur `height` set ho, aur `area()` method width × height return kare.' },
                starter: 'class Rectangle:\n    def __init__(self, width, height):\n        \n',
                test: 'r = Rectangle(4, 5)\nassert r.width == 4 and r.height == 5\nassert r.area() == 20, "Rectangle(4, 5).area() should be 20"',
                hint: { en: 'In `__init__`: `self.width = width` and `self.height = height`. Then `def area(self): return self.width * self.height`', hi: '`__init__` mein: `self.width = width` aur `self.height = height`. Phir `def area(self): return self.width * self.height`' },
                solution: 'class Rectangle:\n    def __init__(self, width, height):\n        self.width = width\n        self.height = height\n\n    def area(self):\n        return self.width * self.height',
              },
            },
          ],
        },
      ],
    },
      ...more,
],
};

// Basics, then 'Writing better Python', then the in-depth units, then the rest.
{
  const n = course.sections.length - more.length;
  const basics = course.sections.slice(0, n);
  const [better, modules, advanced, data] = more;
  upgradeGettingStarted(basics[0]);
  // "Making decisions" replaces the single if-else lesson and sits between text and loops.
  const di = basics.findIndex((sec) => sec.lessons.some((l) => l.id === 'if-else'));
  if (di >= 0) {
    const sec = basics[di];
    // Old short lessons whose ids the new loops section does not reuse are kept after it.
    const loopIds = pyLoops.lessons.map((l) => l.id);
    const leftover = sec.lessons.filter((l) => !['strings', 'if-else', ...loopIds].includes(l.id));
    pyLoops.lessons.push(...leftover);
    basics.splice(di, 1, pyStrings, pyConditions, pyLoops);
  }
  // The detailed Lists section replaces the old single 'lists' lesson; the rest of "Collections" follows it.
  const ci = basics.findIndex((sec) => sec.lessons.some((l) => l.id === 'lists'));
  if (ci >= 0) {
    const listIds = pyLists.lessons.map((l) => l.id);
    basics[ci].lessons = basics[ci].lessons.filter((l) => !listIds.includes(l.id));
    basics.splice(ci, 0, pyLists);
  }
  // Tuples, sets and dictionaries: the new detailed lessons come first in the old "Collections" section.
  const ti = basics.findIndex((sec) => sec.lessons.some((l) => l.id === 'tuples-sets' || l.id === 'dictionaries'));
  if (ti >= 0) {
    const newIds = pyCollections.lessons.map((l) => l.id);
    const drop = [...newIds, ...pyCollections.replaces];
    basics[ti].title = pyCollections.title;
    basics[ti].lessons = [...pyCollections.lessons, ...basics[ti].lessons.filter((l) => !drop.includes(l.id))];
  }
  // Functions: the detailed lessons replace the old single 'functions' lesson.
  const fi = basics.findIndex((sec) => sec.lessons.some((l) => l.id === 'functions'));
  if (fi >= 0) {
    const fnIds = pyFunctions.lessons.map((l) => l.id);
    basics[fi].title = pyFunctions.title;
    basics[fi].lessons = [...pyFunctions.lessons, ...basics[fi].lessons.filter((l) => !fnIds.includes(l.id))];
    basics.splice(fi + 1, 0, pyBuiltins, pyErrors, pyFiles, pyModules, pyNumbers, pyOopBasics, pyAdvanced, pyEcosystemNew);
    // The old short 'errors' lesson (in "Going further") is replaced by the new section.
    const errIds = pyErrors.lessons.map((l) => l.id);
    for (const sec of basics) {
      if (sec !== pyErrors) sec.lessons = sec.lessons.filter((l) => !errIds.includes(l.id));
    }
  }
  // OOP: the detailed section replaces the old short 'classes' lesson and the older OOP lessons it covers;
  // the remaining older OOP lessons (properties, ABCs, design patterns) stay as advanced topics.
  {
    const drop = [...pyOopBasics.lessons.map((l) => l.id), ...pyOopBasics.replaces];
    for (const sec of [...basics, better, modules, advanced, pyOop]) {
      if (sec !== pyOopBasics) sec.lessons = sec.lessons.filter((l) => !drop.includes(l.id));
    }
    pyOop.title = { en: 'Object-oriented Python: advanced topics', hi: 'Object-oriented Python: advanced topics' };
    // Same for the detailed Advanced Python lessons.
    const advDrop = [...pyAdvanced.lessons.map((l) => l.id), ...pyAdvanced.replaces];
    for (const sec of [...basics, better, pyCore, modules, advanced, pyOop, pyQuality]) {
      if (sec !== pyAdvanced) sec.lessons = sec.lessons.filter((l) => !advDrop.includes(l.id));
    }
    for (let i = basics.length - 1; i >= 0; i -= 1) if (!basics[i].lessons.length) basics.splice(i, 1);
  }
  // The original "data" section (first steps with Matplotlib and pandas, then the cheat sheet) opens the data
  // tracks; the cheat sheet moves to the very end.
  const sheetAt = data.lessons.findIndex((l) => l.id === 'cheat-sheet');
  const sheet = sheetAt >= 0 ? data.lessons.splice(sheetAt, 1) : [];
  data.title = { en: 'First steps with data', hi: 'Data ke saath pehle kadam' };
  const wrapUp = { title: { en: 'Python cheat sheet', hi: 'Python cheat sheet' }, lessons: sheet };
  // Older short lessons now fully covered by the detailed sections above.
  const covered = ['slicing', 'comprehensions', 'args-kwargs', 'functional', 'recursion',
    'math-random', 'datetime', 'collections', 'files-json-csv', 'regex'];
  for (const sec of [better, modules]) sec.lessons = sec.lessons.filter((l) => !covered.includes(l.id));
  advanced.title = { en: 'Common pitfalls and hashing', hi: 'Aam galtiyan aur hashing' };
  // The detailed turtle lesson replaces the two short ones in "Drawing with turtle".
  // It uses loops, functions and recursion, so it comes right after the Functions section.
  {
    const ti2 = basics.findIndex((sec) => sec.lessons.some((l) => l.id === 'turtle-basics'));
    if (ti2 >= 0) {
      const [turtleSec] = basics.splice(ti2, 1);
      turtleSec.lessons = [turtleGraphics];
      const after = basics.findIndex((sec) => sec.lessons.some((l) => l.id === 'functions-practice'));
      basics.splice(after + 1, 0, turtleSec);
    }
  }
  // Old short lessons retired as the zero-omission audit replaces them with detailed lessons (see PLAN-python.md).
  const retired = ['match-case', 'operators-deep', 'numbers-stats', 'data-types-deep', 'scope-namespaces',
    'strings-deep', 'loops-deep', 'unpacking', 'iterators-itertools', 'dicts-sets-deep',
    'sqlite-python', 'serialization', 'csv-zip-gzip', 'files-paths', 'lists-arrays',
    'xml-html', 'config-text-tools', 'string-formatting', 'profiling-performance', 'searching-sorting-counting',
    'pitfalls', 'idioms-hidden', 'exceptions-deep', 'print-input-deep', 'hashlib', 'security-crypto',
    'properties-descriptors', 'abc-mixins-metaclasses', 'design-patterns-py',
    'introspection-dynamic', 'functools-operator', 'threads-processes', 'asyncio', 'internet-python', 'modules-packages', 'os-sys-argparse', 'gui-games', 'more-libraries', 'turtle-basics', 'turtle-patterns'];
  for (const sec of [better, pyCore, modules, advanced, pyOop, pyQuality, pyData, pyEcosystem]) {
    sec.lessons = sec.lessons.filter((l) => !retired.includes(l.id));
  }
  // Detailed data-science sections come first in the data track; older short lessons they cover are dropped.
  const dsNew = [pyDsMap, pyNumpy, pyPandas, pyCharts, pyML, pyAI];
  for (const sec of [data, dsCommon, dsAnalysis, dsML, dsAI]) {
    sec.lessons = sec.lessons.filter((l) => !dsReplaces.includes(l.id));
  }
  course.sections = [...basics, better, pyCore, modules, advanced, pyOop, pyQuality, pyData, pyEcosystem,
    ...dsNew, data, dsCommon, dsAnalysis, dsML, dsAI, ...(sheet.length ? [wrapUp] : [])]
    .filter((sec) => sec.lessons.length);
  course.sections = withPractice(course.sections);
}

export default course;
