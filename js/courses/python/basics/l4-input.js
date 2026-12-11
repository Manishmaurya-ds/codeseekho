// Python › Getting started › 4. Getting input from the user. Original lesson written for CodeSeekho.
const c = String.raw;

export default {
  id: 'input',
  title: { en: 'input(): getting values from the user', hi: 'input(): user se values lena' },
  blocks: [
    { en: `So far the values in your programs were typed into the code itself. Real programs **ask the user**: a calculator asks for numbers, a quiz asks for answers, a login asks for a password. In Python you do that with **\`input()\`**.

This lesson covers: how \`input()\` works, why it **always returns text**, converting the answer to \`int\` or \`float\`, cleaning answers with \`strip()\` and \`lower()\`, reading **several values from one line** with \`split()\` (a pattern used in almost every coding test, including OPPEs and competitive programming), and the errors you get when the user types something unexpected.

**How input works on this website:** below the editor there is an **Input** box. Each line you type there is one answer, given to the \`input()\` calls in order. The prompt and your answer both appear in the output, like a real terminal.`,
      hi: `Ab tak programs ki values code mein hi likhi thi. Asli programs **user se poochhte hain**: calculator numbers maangta hai, quiz jawab maangta hai, login password maangta hai. Python mein ye **\`input()\`** se hota hai.

Is lesson mein: \`input()\` kaise kaam karta hai, ye **hamesha text kyun lautata hai**, jawab ko \`int\` ya \`float\` mein badalna, \`strip()\` aur \`lower()\` se jawab saaf karna, **ek line se kai values** \`split()\` se padhna (ye pattern lagbhag har coding test mein aata hai, OPPE aur competitive programming mein bhi), aur user kuch anjaana likhe to aane wale errors.

**Is website par input kaise chalta hai:** editor ke neeche ek **Input** box hai. Usme likhi har line ek jawab hai, jo order mein \`input()\` calls ko milta hai. Prompt aur aapka jawab dono output mein dikhte hain, asli terminal ki tarah.` },

    { h: { en: 'How input() works', hi: 'input() kaise kaam karta hai' } },
    { en: `\`variable = input("message")\` does three things:

1. Shows the **message** (called the *prompt*) so the user knows what to type. The prompt is optional: \`input()\` works without one.
2. **Waits** until the user types something and presses Enter.
3. **Returns what was typed as a string**, which you usually store in a variable.

Tip: end your prompt with a space or a colon and a space (\`"Name: "\`), so the answer doesn't stick to the message.`,
      hi: `\`variable = input("message")\` teen kaam karta hai:

1. **Message** (jise *prompt* kehte hain) dikhata hai taaki user ko pata ho kya likhna hai. Prompt optional hai: \`input()\` bina prompt ke bhi chalta hai.
2. Tab tak **intezaar** karta hai jab tak user kuch likh kar Enter na dabaye.
3. **Jo likha gaya use string ki tarah lautata hai**, jise aam taur par variable mein rakhte ho.

Tip: prompt ko space ya colon aur space se khatam karo (\`"Name: "\`), taaki jawab message se chipak na jaaye.` },
    { title: { en: 'Asking for a name', hi: 'Naam poochhna' }, stdin: 'Asha',
      code: c`name = input("What is your name? ")
print("Namaste,", name)
print("Your name has", len(name), "letters")` },
    { how: { en: `- **Line 1** shows "What is your name? ", reads \`Asha\` from the Input box, and stores the text \`"Asha"\` in \`name\`.
- **Line 2** prints the greeting with the stored name.
- **Line 3** \`len(name)\` counts its letters: 4.
- Change the Input box to your own name and press Run.`,
      hi: `- **Line 1** "What is your name? " dikhati hai, Input box se \`Asha\` padhti hai, aur text \`"Asha"\` ko \`name\` mein rakhti hai.
- **Line 2** rakhe naam ke saath greeting print karti hai.
- **Line 3** \`len(name)\` uske letters ginta hai: 4.
- Input box mein apna naam likh kar Run dabao.` } },
    { title: { en: 'Several questions in a row', hi: 'Ek ke baad ek kai sawaal' }, stdin: 'Ravi\nPune\nPython',
      code: c`name = input("Name: ")
city = input("City: ")
course = input("Favourite course: ")

print(name, "from", city, "likes", course)` },
    { how: { en: `- The Input box has three lines: Ravi, Pune, Python. Each \`input()\` takes the **next** line.
- Line 1 gets "Ravi", line 2 gets "Pune", line 3 gets "Python".
- If there are fewer lines than \`input()\` calls, you get an error saying a value is needed.`,
      hi: `- Input box mein teen lines hain: Ravi, Pune, Python. Har \`input()\` **agli** line leta hai.
- Line 1 ko "Ravi", line 2 ko "Pune", line 3 ko "Python".
- Agar \`input()\` calls se kam lines hon, to error aata hai ki value chahiye.` } },

    { h: { en: 'input() always returns text', hi: 'input() hamesha text lautata hai' } },
    { en: `This is the most important fact in the lesson: **\`input()\` always returns a \`str\`**, even if the user types digits. If you want to do maths with the answer, **convert it**:

- \`int(input("Age: "))\` for whole numbers,
- \`float(input("Price: "))\` for decimals.

Forgetting this causes two classic bugs: \`"5" + "3"\` gives \`"53"\` instead of 8, and \`"5" > 3\` crashes with a TypeError.`,
      hi: `Is lesson ki sabse zaroori baat: **\`input()\` hamesha \`str\` lautata hai**, chahe user digits likhe. Jawab ke saath maths karni hai to **convert karo**:

- poore numbers ke liye \`int(input("Age: "))\`,
- decimals ke liye \`float(input("Price: "))\`.

Ise bhoolne se do classic bugs hote hain: \`"5" + "3"\` 8 ki jagah \`"53"\` deta hai, aur \`"5" > 3\` TypeError se crash hota hai.` },
    { title: { en: 'The "53" bug and its fix', hi: '"53" wala bug aur uska ilaaj' }, stdin: '5\n3\n5\n3',
      code: c`a = input("First number: ")
b = input("Second number: ")
print("Without converting:", a + b, type(a))

x = int(input("First number: "))
y = int(input("Second number: "))
print("With int():", x + y, type(x))` },
    { how: { en: `- **Lines 1–3** \`a\` and \`b\` are the strings "5" and "3"; \`+\` joins them → **53**, and \`type(a)\` shows \`str\`.
- **Lines 5–6** \`int(...)\` wraps \`input(...)\`: Python first reads the text, then converts it to a number.
- **Line 7** now \`+\` adds numbers → **8**.`,
      hi: `- **Line 1–3** \`a\` aur \`b\` strings "5" aur "3" hain; \`+\` unhe jodta hai → **53**, aur \`type(a)\` \`str\` dikhata hai.
- **Line 5–6** \`int(...)\` \`input(...)\` ko gher leta hai: Python pehle text padhta hai, phir use number banata hai.
- **Line 7** ab \`+\` numbers jodta hai → **8**.` } },
    { title: { en: 'A small calculator with float', hi: 'float ke saath chhota calculator' }, stdin: '249.50\n4',
      code: c`price = float(input("Price of one item: "))
quantity = int(input("How many? "))

total = price * quantity
print("Total:", total)
print("With 18% GST:", round(total * 1.18, 2))` },
    { how: { en: `- **Line 1** "249.50" → 249.5 (\`float\` because prices have decimals).
- **Line 2** "4" → 4 (\`int\` because you can't buy 2.5 items).
- **Line 4** 249.5 × 4 = 998.0.
- **Line 6** add 18% and round to 2 decimals → 1177.64.`,
      hi: `- **Line 1** "249.50" → 249.5 (\`float\` kyunki price mein decimal hota hai).
- **Line 2** "4" → 4 (\`int\` kyunki 2.5 items nahi khareed sakte).
- **Line 4** 249.5 × 4 = 998.0.
- **Line 6** 18% jod kar 2 decimal tak round → 1177.64.` } },

    { h: { en: 'Cleaning what the user types', hi: 'User ke likhe ko saaf karna' } },
    { en: `People type extra spaces and random capital letters. Clean the answer before using it:

- \`.strip()\` removes spaces (and tabs/new lines) at **both ends**: \`"  Asha "\` → \`"Asha"\`.
- \`.lower()\` / \`.upper()\` make the case predictable, so \`"YES"\`, \`"Yes"\` and \`"yes"\` can be treated the same.
- \`.title()\` capitalises each word: \`"manish kumar"\` → \`"Manish Kumar"\`.

You can chain them: \`input().strip().lower()\`. Note: \`int()\` and \`float()\` already ignore spaces around a number.`,
      hi: `Log extra spaces aur bekaar capital letters likh dete hain. Use karne se pehle jawab saaf karo:

- \`.strip()\` **dono taraf** ke spaces (aur tabs/nayi lines) hatata hai: \`"  Asha "\` → \`"Asha"\`.
- \`.lower()\` / \`.upper()\` case ek jaisa kar dete hain, taaki \`"YES"\`, \`"Yes"\` aur \`"yes"\` ek jaisa maana ja sake.
- \`.title()\` har shabd ka pehla letter capital karta hai: \`"manish kumar"\` → \`"Manish Kumar"\`.

Inhe chain kar sakte ho: \`input().strip().lower()\`. Dhyaan do: \`int()\` aur \`float()\` number ke aas-paas ke spaces pehle hi ignore karte hain.` },
    { title: { en: 'Cleaning a messy answer', hi: 'Bikhra hua jawab saaf karna' }, stdin: '   manish kumar maurya  \n  YES ',
      code: c`raw_name = input("Full name: ")
name = raw_name.strip().title()
print("Hello,", name)

answer = input("Do you want updates? ").strip().lower()
print("You said:", answer)
print("Subscribed:", answer == "yes")` },
    { how: { en: `- **Line 2** \`.strip()\` removes the outer spaces, then \`.title()\` capitalises each word → "Manish Kumar Maurya".
- **Line 5** cleans in one go: "  YES " → "YES" → "yes".
- **Line 7** the comparison works whatever case the user used → True.`,
      hi: `- **Line 2** \`.strip()\` bahar ke spaces hatata hai, phir \`.title()\` har shabd capital → "Manish Kumar Maurya".
- **Line 5** ek baar mein saaf: "  YES " → "YES" → "yes".
- **Line 7** user ne kisi bhi case mein likha ho, comparison chalta hai → True.` } },

    { h: { en: 'Several values on one line: split()', hi: 'Ek line mein kai values: split()' } },
    { en: `Coding tests often give input like \`10 20 30\` on **one line**. \`input()\` returns the whole line as one string, \`"10 20 30"\`. To get the parts:

1. \`.split()\` breaks the string at spaces into a **list** of strings: \`["10", "20", "30"]\`. With an argument it splits at that character: \`"a,b,c".split(",")\` → \`["a", "b", "c"]\`.
2. **Unpack** the list into variables: \`a, b, c = input().split()\` (the number of names must match the number of parts).
3. Convert each part: \`a, b = int(a), int(b)\`, or in one step with **\`map\`**: \`a, b = map(int, input().split())\`. \`map(int, parts)\` applies \`int\` to every part.

To read **any number** of values into a list: \`nums = list(map(int, input().split()))\`. You'll learn lists properly soon; for now just know this line by heart, it's used everywhere.`,
      hi: `Coding tests aksar input aise dete hain: \`10 20 30\` **ek line** mein. \`input()\` poori line ek string \`"10 20 30"\` ki tarah lautata hai. Hisse paane ke liye:

1. \`.split()\` string ko spaces par tod kar strings ki **list** banata hai: \`["10", "20", "30"]\`. Argument doge to us character par todta hai: \`"a,b,c".split(",")\` → \`["a", "b", "c"]\`.
2. List ko variables mein **unpack** karo: \`a, b, c = input().split()\` (naamon ki ginti hisson ke barabar honi chahiye).
3. Har hissa convert karo: \`a, b = int(a), int(b)\`, ya ek kadam mein **\`map\`** se: \`a, b = map(int, input().split())\`. \`map(int, parts)\` har hisse par \`int\` lagata hai.

**Kitni bhi** values list mein padhne ke liye: \`nums = list(map(int, input().split()))\`. Lists jald hi theek se seekhoge; abhi bas ye line yaad kar lo, ye har jagah use hoti hai.` },
    { title: { en: 'Two numbers on one line', hi: 'Ek line mein do numbers' }, stdin: '12 30',
      code: c`line = input("Enter two numbers: ")
print("Raw text:", line)
parts = line.split()
print("After split:", parts)

a, b = map(int, parts)
print("Sum:", a + b)
print("Product:", a * b)` },
    { how: { en: `- **Line 1** the whole line "12 30" is one string.
- **Line 3** \`.split()\` → \`['12', '30']\`, a list of two strings.
- **Line 6** \`map(int, parts)\` converts both to numbers and unpacks them: a = 12, b = 30.
- **Lines 7–8** maths now works: 42 and 360.`,
      hi: `- **Line 1** poori line "12 30" ek string hai.
- **Line 3** \`.split()\` → \`['12', '30']\`, do strings ki list.
- **Line 6** \`map(int, parts)\` dono ko numbers banakar unpack karta hai: a = 12, b = 30.
- **Line 7–8** ab maths chalta hai: 42 aur 360.` } },
    { title: { en: 'Any number of values, and comma-separated input', hi: 'Kitni bhi values, aur comma se alag input' }, stdin: '4 8 15 16 23 42\nDelhi,Patna,Pune',
      code: c`nums = list(map(int, input("Numbers: ").split()))
print(nums)
print("Count:", len(nums), "Sum:", sum(nums), "Max:", max(nums))

cities = input("Cities: ").split(",")
print(cities)
print("First city:", cities[0])` },
    { how: { en: `- **Line 1** reads one line, splits it, converts every part to int, and makes a list: \`[4, 8, 15, 16, 23, 42]\`.
- **Line 3** \`len\`, \`sum\` and \`max\` work on the list: 6 values, total 108, biggest 42.
- **Line 5** \`.split(",")\` breaks the second line at commas → \`['Delhi', 'Patna', 'Pune']\`.
- **Line 7** \`cities[0]\` is the first item (positions start at 0).`,
      hi: `- **Line 1** ek line padhti hai, todti hai, har hisse ko int banati hai, aur list banati hai: \`[4, 8, 15, 16, 23, 42]\`.
- **Line 3** list par \`len\`, \`sum\` aur \`max\` chalte hain: 6 values, total 108, sabse bada 42.
- **Line 5** \`.split(",")\` doosri line ko commas par todta hai → \`['Delhi', 'Patna', 'Pune']\`.
- **Line 7** \`cities[0]\` pehla item hai (positions 0 se shuru hoti hain).` } },

    { h: { en: 'When the user types something unexpected', hi: 'Jab user kuch anjaana likhe' } },
    { en: `- Typing \`twenty\` where \`int(input())\` expects a number → **\`ValueError: invalid literal for int() with base 10: 'twenty'\`**.
- Typing \`2.5\` for \`int(input())\` also fails; use \`float()\` when decimals are possible.
- Unpacking the wrong number of parts (\`a, b = input().split()\` with three values typed) → **\`ValueError: too many values to unpack\`**.
- No input left → \`EOFError\`. (On this site you'll see a message asking you to fill the Input box.)

Later, in the errors lesson, you'll learn \`try\` / \`except\` to catch these and ask again politely instead of crashing.`,
      hi: `- Jahan \`int(input())\` number maangta hai wahan \`twenty\` likhna → **\`ValueError: invalid literal for int() with base 10: 'twenty'\`**.
- \`int(input())\` ke liye \`2.5\` likhna bhi fail hota hai; decimals aa sakte hon to \`float()\` use karo.
- Galat ginti ke hisse unpack karna (\`a, b = input().split()\` aur teen values likhi) → **\`ValueError: too many values to unpack\`**.
- Input bacha hi nahi → \`EOFError\`. (Is site par message dikhega ki Input box bharo.)

Baad mein errors wale lesson mein \`try\` / \`except\` seekhoge, jisse ye pakad kar crash ki jagah tameez se dobara poochh sakte ho.` },
    { run: false, code: c`age = int(input("Age: "))      # user types: twenty
# ValueError: invalid literal for int() with base 10: 'twenty'

a, b = input("Two numbers: ").split()   # user types: 1 2 3
# ValueError: too many values to unpack (expected 2)` },

    { h: { en: 'Practice: quick check', hi: 'Practice: jaldi check' } },
    { quiz: [
      { q: { en: 'What type does `input()` return?', hi: '`input()` kaunsa type lautata hai?' }, options: ['int', 'float', 'str', { en: 'It depends on what the user types', hi: 'User ke likhe par depend karta hai' }], answer: 2,
        why: { en: 'Always a string.', hi: 'Hamesha string.' } },
      { q: { en: 'The user types `7` and `5`. What is printed?', hi: 'User `7` aur `5` likhta hai. Kya print hoga?' }, code: 'a = input()\nb = input()\nprint(a + b)', options: ['12', '75', '7 5', 'Error'], answer: 1,
        why: { en: 'Two strings are joined.', hi: 'Do strings judti hain.' } },
      { q: { en: 'Which line reads a whole number correctly?', hi: 'Kaunsi line poora number sahi padhti hai?' }, options: ['n = input(int())', 'n = int(input())', 'n = input("n") + 0', 'int n = input()'], answer: 1,
        why: { en: 'Read the text first, then convert it.', hi: 'Pehle text padho, phir convert karo.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print("10 20 30".split())', options: ['10 20 30', "['10', '20', '30']", '[10, 20, 30]', "['10 20 30']"], answer: 1, out: true,
        why: { en: 'split() gives a list of strings.', hi: 'split() strings ki list deta hai.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print("a,b,,c".split(","))', options: ["['a', 'b', 'c']", "['a', 'b', '', 'c']", "['a,b,,c']"], answer: 1, out: true,
        why: { en: 'Two commas in a row make an empty string between them.', hi: 'Lagatar do commas ke beech khaali string banti hai.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'a, b = map(int, "3 4".split())\nprint(a * b)', answer: '12', out: true,
        why: { en: 'map(int, ...) turns both parts into numbers.', hi: 'map(int, ...) dono hisson ko numbers banata hai.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print("  Hi There  ".strip().lower())', answer: 'hi there', out: true,
        why: { en: 'Outer spaces removed, then all lower case.', hi: 'Bahar ke spaces hate, phir sab small letters.' } },
      { q: { en: 'The user types `2.5` for `int(input())`. What happens?', hi: 'User `int(input())` ke liye `2.5` likhta hai. Kya hota hai?' }, options: [{ en: 'n becomes 2', hi: 'n 2 ban jaata hai' }, { en: 'n becomes 3', hi: 'n 3 ban jaata hai' }, { en: 'ValueError', hi: 'ValueError' }], answer: 2,
        why: { en: 'int() cannot read text with a decimal point. Use float().', hi: 'int() decimal point wala text nahi padh sakta. float() use karo.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'nums = list(map(int, "5 1 9".split()))\nprint(max(nums) - min(nums))', answer: '8', out: true,
        why: { en: '9 − 1 = 8.', hi: '9 − 1 = 8.' } },
      { q: { en: 'Select all correct statements.', hi: 'Saari sahi baatein chuno.' }, options: [{ en: 'The prompt of input() is optional', hi: 'input() ka prompt optional hai' }, { en: 'input() converts digits to int automatically', hi: 'input() digits ko apne aap int bana deta hai' }, { en: 'split() without arguments splits at spaces', hi: 'Bina argument ka split() spaces par todta hai' }, { en: 'int(" 42 ") works', hi: 'int(" 42 ") chalta hai' }], answer: [0, 2, 3],
        why: { en: 'input() never converts; you must call int() or float().', hi: 'input() kabhi convert nahi karta; int() ya float() khud lagana padta hai.' } },
    ] },

    { h: { en: 'Practice: write the code', hi: 'Practice: code likho' } },
    { exercise: { task: { en: 'Read a name and print `Hello, <name>!` (no space before the `!`).', hi: 'Ek naam padho aur `Hello, <name>!` print karo (`!` se pehle space nahi).' }, starter: 'name = input("Name: ")\n', stdin: 'Asha',
      test: c`assert rerun(_input=["Asha"]) == "Hello, Asha!"
assert rerun(_input=["Ravi Kumar"]) == "Hello, Ravi Kumar!"`, solution: 'name = input("Name: ")\nprint("Hello, " + name + "!")' } },
    { exercise: { task: { en: 'Read two whole numbers (each on its own line) and print their sum.', hi: 'Do poore numbers padho (har ek alag line mein) aur unka jod print karo.' }, starter: 'a = input()\nb = input()\n', stdin: '7\n5',
      test: c`assert rerun(_input=["7", "5"]) == "12"
assert rerun(_input=["-3", "10"]) == "7"`, solution: 'a = int(input())\nb = int(input())\nprint(a + b)' } },
    { exercise: { task: { en: 'Read the length and width of a room (decimals allowed, one per line) and print the area.', hi: 'Kamre ki length aur width padho (decimal chalega, har ek alag line mein) aur area print karo.' }, starter: '', stdin: '4.5\n3',
      test: c`assert rerun(_input=["4.5", "3"]) == "13.5"
assert rerun(_input=["2", "2"]) == "4.0"`, solution: 'length = float(input())\nwidth = float(input())\nprint(length * width)' } },
    { exercise: { task: { en: 'Read an age and print the age **next year**.', hi: 'Umar padho aur **agle saal** ki umar print karo.' }, starter: '', stdin: '19',
      test: c`assert rerun(_input=["19"]) == "20"
assert rerun(_input=[" 7 "]) == "8"`, solution: 'age = int(input())\nprint(age + 1)' } },
    { exercise: { task: { en: 'Read two numbers from **one line** (like `12 30`) and print their sum.', hi: '**Ek line** se do numbers padho (jaise `12 30`) aur unka jod print karo.' }, starter: '', stdin: '12 30',
      test: c`assert rerun(_input=["12 30"]) == "42"
assert rerun(_input=["100 -1"]) == "99"`, solution: 'a, b = map(int, input().split())\nprint(a + b)' } },
    { exercise: { task: { en: 'Read three numbers from one line and print their **average**.', hi: 'Ek line se teen numbers padho aur unka **average** print karo.' }, starter: '', stdin: '80 70 90',
      test: c`assert rerun(_input=["80 70 90"]) == "80.0"
assert rerun(_input=["1 2 4"]) == str(7 / 3)`, solution: 'a, b, c = map(int, input().split())\nprint((a + b + c) / 3)' } },
    { exercise: { task: { en: 'Read a line of numbers (any count) and print `Count: N Sum: S`.', hi: 'Numbers ki ek line padho (kitne bhi) aur `Count: N Sum: S` print karo.' }, starter: '', stdin: '4 8 15 16 23 42',
      test: c`assert rerun(_input=["4 8 15 16 23 42"]) == "Count: 6 Sum: 108"
assert rerun(_input=["5"]) == "Count: 1 Sum: 5"`, solution: 'nums = list(map(int, input().split()))\nprint("Count:", len(nums), "Sum:", sum(nums))' } },
    { exercise: { task: { en: 'Read a full name typed carelessly (extra spaces, any case) and print it neatly in Title Case.', hi: 'Laaparwaahi se likha poora naam padho (extra spaces, koi bhi case) aur use saaf Title Case mein print karo.' }, starter: '', stdin: '   priya   maurya ',
      test: c`assert rerun(_input=["   priya   maurya "]) == "Priya   Maurya"
assert rerun(_input=["ASHA"]) == "Asha"`, solution: 'name = input().strip().title()\nprint(name)' } },
    { exercise: { task: { en: 'Read an answer and print `True` if it is `yes` in any case and with any spaces around it, otherwise `False`.', hi: 'Ek jawab padho aur agar wo kisi bhi case mein aur aas-paas ke spaces ke saath `yes` ho to `True`, warna `False` print karo.' }, starter: '', stdin: '  YES ',
      test: c`for v, want in [("  YES ", "True"), ("yes", "True"), ("Yes", "True"), ("no", "False"), ("y", "False")]:
    assert rerun(_input=[v]) == want, f"For {v!r} print {want}"`, solution: 'answer = input().strip().lower()\nprint(answer == "yes")' } },
    { exercise: { task: { en: 'Read comma-separated cities (like `Delhi,Patna,Pune`) and print how many there are, then the **last** one.', hi: 'Comma se alag cities padho (jaise `Delhi,Patna,Pune`) aur kitni hain print karo, phir **aakhri** wali.' }, starter: '', stdin: 'Delhi,Patna,Pune',
      test: c`assert rerun(_input=["Delhi,Patna,Pune"]) == "3\nPune"
assert rerun(_input=["Kochi"]) == "1\nKochi"`, solution: 'cities = input().split(",")\nprint(len(cities))\nprint(cities[-1])' } },
    { exercise: { task: { en: 'Read a price (decimal) and a quantity (whole number) from **one line**, and print the total rounded to 2 decimals.', hi: '**Ek line** se price (decimal) aur quantity (poora number) padho, aur total 2 decimal tak round karke print karo.' }, starter: '', stdin: '249.50 4',
      test: c`assert rerun(_input=["249.50 4"]) == "998.0"
assert rerun(_input=["0.1 3"]) == "0.3"`, solution: 'parts = input().split()\nprice = float(parts[0])\nquantity = int(parts[1])\nprint(round(price * quantity, 2))' } },
    { exercise: { task: { en: 'Read minutes (whole number) and print them as `H hours M minutes`.', hi: 'Minutes padho (poora number) aur unhe `H hours M minutes` ki tarah print karo.' }, starter: '', stdin: '135',
      test: c`assert rerun(_input=["135"]) == "2 hours 15 minutes"
assert rerun(_input=["59"]) == "0 hours 59 minutes"
assert rerun(_input=["600"]) == "10 hours 0 minutes"`, solution: 'total = int(input())\nprint(total // 60, "hours", total % 60, "minutes")' } },
    { exercise: { task: { en: 'Read a temperature in Celsius (decimal) and print it in Fahrenheit rounded to 1 decimal place.', hi: 'Celsius mein temperature padho (decimal) aur Fahrenheit mein 1 decimal tak round karke print karo.' }, starter: '', stdin: '36.6',
      test: c`assert rerun(_input=["36.6"]) == "97.9"
assert rerun(_input=["-40"]) == "-40.0"
assert rerun(_input=["100"]) == "212.0"`, solution: 'c = float(input())\nprint(round(c * 9 / 5 + 32, 1))' } },
    { exercise: { task: { en: 'Read a date like `11-12-2026` and print it as `2026/12/11`.', hi: '`11-12-2026` jaisi date padho aur use `2026/12/11` ki tarah print karo.' }, starter: '', stdin: '11-12-2026',
      test: c`assert rerun(_input=["11-12-2026"]) == "2026/12/11"
assert rerun(_input=["01-01-2000"]) == "2000/01/01"`, solution: 'd, m, y = input().split("-")\nprint(y, m, d, sep="/")' } },
    { exercise: { task: { en: 'First line: how many marks follow (`n`). Second line: `n` marks. Print the highest, the lowest and the average (rounded to 2), each on its own line.', hi: 'Pehli line: aage kitne marks hain (`n`). Doosri line: `n` marks. Sabse zyada, sabse kam aur average (2 decimal tak round) alag-alag lines mein print karo.' }, starter: '', stdin: '5\n72 88 95 64 81',
      test: c`assert rerun(_input=["5", "72 88 95 64 81"]) == "95\n64\n80.0"
assert rerun(_input=["3", "10 20 25"]) == "25\n10\n18.33"`, solution: 'n = int(input())\nmarks = list(map(int, input().split()))\nprint(max(marks))\nprint(min(marks))\nprint(round(sum(marks) / n, 2))' } },
  ],
};
