// Python › Getting started › 3. Data types and conversions. Original lesson written for CodeSeekho.
const c = String.raw;

export default {
  id: 'data-types',
  title: { en: 'Data types: int, float, str, bool, None and conversions', hi: 'Data types: int, float, str, bool, None aur conversions' },
  blocks: [
    { en: `Every value in Python has a **type**, which decides what the value is and **what you can do with it**. You can multiply two numbers, but what would it mean to multiply two names? You can make text upper-case, but not a number.

The same-looking symbols can even behave differently: \`2 + 3\` is 5, but \`"2" + "3"\` is \`"23"\`. Understanding types removes a huge number of beginner bugs. This lesson covers the basic types (\`int\`, \`float\`, \`str\`, \`bool\`, \`None\`, and briefly \`complex\`), how to check a type with \`type()\` and \`isinstance()\`, and how to **convert** between types, plus the errors you'll see when a conversion isn't possible.`,
      hi: `Python mein har value ka ek **type** hota hai, jo tay karta hai ki value kya hai aur **uske saath kya kar sakte ho**. Do numbers guna kar sakte ho, lekin do naamon ko guna karne ka kya matlab? Text ko capital letters mein badal sakte ho, number ko nahi.

Ek jaise dikhne wale nishaan bhi alag vyavhaar kar sakte hain: \`2 + 3\` 5 hai, lekin \`"2" + "3"\` \`"23"\` hai. Types samajhne se beginners ke bahut saare bugs khatam ho jaate hain. Ye lesson basic types (\`int\`, \`float\`, \`str\`, \`bool\`, \`None\`, aur thoda \`complex\`), \`type()\` aur \`isinstance()\` se type check karna, aur types ke beech **convert** karna sikhata hai, saath mein wo errors jo conversion na ho paane par aate hain.` },

    { h: { en: 'The basic types at a glance', hi: 'Basic types ek nazar mein' } },
    { en: `| Type | Name | Examples | Used for |
|---|---|---|---|
| \`int\` | integer (whole number) | \`7\`, \`-3\`, \`0\`, \`1_000_000\` | counts, ages, marks, IDs |
| \`float\` | floating-point (decimal) | \`3.14\`, \`-0.5\`, \`2.0\`, \`1.5e3\` | prices, heights, averages, measurements |
| \`str\` | string (text) | \`"Asha"\`, \`'42'\`, \`""\` | names, messages, anything typed |
| \`bool\` | Boolean | \`True\`, \`False\` | yes/no facts, conditions |
| \`NoneType\` | nothing | \`None\` | "no value yet", "not found" |
| \`complex\` | complex number | \`3 + 4j\` | engineering maths, signal processing |

Lists, tuples, sets and dictionaries are also types; they hold many values and have their own lessons.`,
      hi: `| Type | Naam | Examples | Kiske liye |
|---|---|---|---|
| \`int\` | integer (poora number) | \`7\`, \`-3\`, \`0\`, \`1_000_000\` | ginti, umar, marks, IDs |
| \`float\` | floating-point (decimal) | \`3.14\`, \`-0.5\`, \`2.0\`, \`1.5e3\` | price, lambai, average, maap |
| \`str\` | string (text) | \`"Asha"\`, \`'42'\`, \`""\` | naam, messages, jo bhi type kiya |
| \`bool\` | Boolean | \`True\`, \`False\` | haan/na baatein, conditions |
| \`NoneType\` | kuch nahi | \`None\` | "abhi value nahi", "nahi mila" |
| \`complex\` | complex number | \`3 + 4j\` | engineering maths, signal processing |

Lists, tuples, sets aur dictionaries bhi types hain; ye kai values rakhte hain aur inke alag lessons hain.` },
    { title: { en: 'Checking types with type()', hi: 'type() se type check karna' },
      code: c`print(type(42))
print(type(3.5))
print(type("hello"))
print(type(True))
print(type(None))
print(type(2 + 3j))
print(type("42"), type(42.0))` },
    { how: { en: `- \`type(value)\` returns the value's type, shown as \`<class '...'>\`.
- 42 → \`int\`, 3.5 → \`float\`, "hello" → \`str\`, True → \`bool\`, None → \`NoneType\`, \`2 + 3j\` → \`complex\` (Python uses **j** for the imaginary unit).
- **Line 7** is the key lesson: \`"42"\` is a **string** because of the quotes, and \`42.0\` is a **float** because of the decimal point, even though both "look like" 42.`,
      hi: `- \`type(value)\` value ka type lautata hai, \`<class '...'>\` ki tarah dikhta hai.
- 42 → \`int\`, 3.5 → \`float\`, "hello" → \`str\`, True → \`bool\`, None → \`NoneType\`, \`2 + 3j\` → \`complex\` (Python imaginary unit ke liye **j** use karta hai).
- **Line 7** sabse zaroori seekh hai: quotes ki wajah se \`"42"\` **string** hai, aur decimal point ki wajah se \`42.0\` **float** hai, bhale hi dono 42 "jaise dikhte" hain.` } },

    { h: { en: 'int: whole numbers', hi: 'int: poore numbers' } },
    { en: `An \`int\` is a whole number, positive, negative or zero. Python's integers have **no size limit**: they can be as big as your computer's memory allows (many languages stop at about 2 billion). For readability you can put underscores inside big numbers: \`1_00_000\` is 100000. Dividing two ints with \`/\` gives a float; use \`//\` for whole-number division.`,
      hi: `\`int\` poora number hai, positive, negative ya zero. Python ke integers ki **koi size limit nahi**: computer ki memory jitne bade ho sakte hain (kai languages lagbhag 2 arab par ruk jaati hain). Padhne mein aasaani ke liye bade numbers mein underscores daal sakte ho: \`1_00_000\` 100000 hai. Do ints ko \`/\` se bhaag dene par float milta hai; poore number wale bhaag ke liye \`//\`.` },
    { title: { en: 'Big integers and underscores', hi: 'Bade integers aur underscores' },
      code: c`population = 1_42_86_27_663
print(population)
print(2 ** 100)
print(type(2 ** 100))
print(7 / 2, 7 // 2)` },
    { how: { en: `- **Line 1** underscores are only for humans; Python ignores them. (Here grouped the Indian way.)
- **Line 3** 2¹⁰⁰ is a 31-digit number, and Python prints it exactly.
- **Line 4** it's still an \`int\`.
- **Line 5** \`7 / 2\` → \`3.5\` (float); \`7 // 2\` → \`3\` (int, decimal part dropped).`,
      hi: `- **Line 1** underscores sirf insaanon ke liye; Python unhe ignore karta hai. (Yahan Indian tareeke se group kiya.)
- **Line 3** 2¹⁰⁰ 31 digits ka number hai, aur Python use bilkul sahi print karta hai.
- **Line 4** ye ab bhi \`int\` hai.
- **Line 5** \`7 / 2\` → \`3.5\` (float); \`7 // 2\` → \`3\` (int, decimal hissa hata diya).` } },

    { h: { en: 'float: decimal numbers', hi: 'float: decimal numbers' } },
    { en: `A \`float\` has a decimal point: \`3.14\`, \`2.0\`, \`-0.25\`. Very big or small numbers can be written in **scientific notation**: \`1.5e3\` means 1.5 × 10³ = 1500.0, and \`2e-4\` means 0.0002. Any calculation that involves a float gives a float (\`5 + 2.0\` is \`7.0\`).

Floats are stored in binary, so some decimals are slightly off (\`0.1 + 0.2\` → \`0.30000000000000004\`). For display use \`round(x, 2)\`; for exact money calculations professionals use the \`decimal\` module (covered later).`,
      hi: `\`float\` mein decimal point hota hai: \`3.14\`, \`2.0\`, \`-0.25\`. Bahut bade ya chhote numbers **scientific notation** mein likh sakte ho: \`1.5e3\` matlab 1.5 × 10³ = 1500.0, aur \`2e-4\` matlab 0.0002. Jis calculation mein ek bhi float ho, result float hota hai (\`5 + 2.0\` \`7.0\` hai).

Floats binary mein rakhe jaate hain, isliye kuch decimals thode se alag hote hain (\`0.1 + 0.2\` → \`0.30000000000000004\`). Dikhane ke liye \`round(x, 2)\`; paison ki bilkul sahi calculation ke liye professionals \`decimal\` module use karte hain (baad mein).` },
    { title: { en: 'Floats in action', hi: 'Floats kaam karte hue' },
      code: c`price = 49.99
quantity = 3
total = price * quantity
print(total)
print(round(total, 2))

print(1.5e3, 2e-4)
print(5 + 2.0, type(5 + 2.0))
print(0.1 + 0.2)` },
    { how: { en: `- **Line 3** float × int → float: \`149.97\` (may print with a tiny error like 149.96999999999997).
- **Line 5** \`round(total, 2)\` shows 2 decimal places.
- **Line 7** scientific notation → \`1500.0 0.0002\`.
- **Line 8** int + float → float \`7.0\`.
- **Line 9** the famous tiny error.`,
      hi: `- **Line 3** float × int → float: \`149.97\` (chhoti galti ke saath bhi aa sakta hai, jaise 149.96999999999997).
- **Line 5** \`round(total, 2)\` 2 decimal tak dikhata hai.
- **Line 7** scientific notation → \`1500.0 0.0002\`.
- **Line 8** int + float → float \`7.0\`.
- **Line 9** mashhoor chhoti galti.` } },

    { h: { en: 'str: text', hi: 'str: text' } },
    { en: `A \`str\` (string) is text in quotes. Even digits in quotes are text: \`"42"\`. Two string operations you'll use constantly:

- \`+\` **joins** (concatenates) strings: \`"Code" + "Seekho"\` → \`"CodeSeekho"\`.
- \`*\` **repeats** a string: \`"ha" * 3\` → \`"hahaha"\`.
- \`len(text)\` gives the number of characters.

You **cannot** add a string and a number: \`"Age: " + 19\` is a \`TypeError\`. Convert the number with \`str(19)\`, or use commas in \`print\`, or an f-string (later).`,
      hi: `\`str\` (string) quotes wala text hai. Quotes mein digits bhi text hain: \`"42"\`. Do string operations jo baar-baar use karoge:

- \`+\` strings ko **jodta** (concatenate) hai: \`"Code" + "Seekho"\` → \`"CodeSeekho"\`.
- \`*\` string ko **dohrata** hai: \`"ha" * 3\` → \`"hahaha"\`.
- \`len(text)\` characters ki ginti deta hai.

String aur number ko jod **nahi** sakte: \`"Age: " + 19\` \`TypeError\` hai. Number ko \`str(19)\` se badlo, ya \`print\` mein commas use karo, ya f-string (baad mein).` },
    { title: { en: 'Joining, repeating and measuring text', hi: 'Text jodna, dohrana aur naapna' },
      code: c`first = "Manish"
last = "Maurya"
full = first + " " + last
print(full)
print(len(full))
print("-" * len(full))
print("2" + "3", 2 + 3)
print("Age: " + str(19))` },
    { how: { en: `- **Line 3** joins three strings (the middle one is a space) → "Manish Maurya".
- **Line 5** counts characters including the space: 13.
- **Line 6** repeats "-" 13 times, making an underline exactly as long as the name.
- **Line 7** text joins, numbers add: \`23 5\`.
- **Line 8** \`str(19)\` turns the number into text so it can be joined.`,
      hi: `- **Line 3** teen strings jodti hai (beech wali space hai) → "Manish Maurya".
- **Line 5** space samet characters ginti hai: 13.
- **Line 6** "-" ko 13 baar dohrati hai, naam jitni lambi underline.
- **Line 7** text judta hai, numbers judte (add) hain: \`23 5\`.
- **Line 8** \`str(19)\` number ko text banata hai taaki jud sake.` } },
    { run: false, code: c`print("Age: " + 19)    # TypeError: can only concatenate str (not "int") to str
print("Age:", 19)      # fine: print adds a space and handles the number itself` },

    { h: { en: 'bool and None', hi: 'bool aur None' } },
    { en: `- \`bool\` has only \`True\` and \`False\` (capital letters). Comparisons like \`5 > 3\` produce them. Internally True is 1 and False is 0.
- \`None\` means "no value". A function that doesn't return anything gives \`None\`; a search that finds nothing often returns \`None\`. Check for it with \`is None\`.`,
      hi: `- \`bool\` mein sirf \`True\` aur \`False\` hain (capital letters). \`5 > 3\` jaise comparisons inhe banate hain. Andar se True 1 hai aur False 0.
- \`None\` matlab "koi value nahi". Jo function kuch return nahi karta wo \`None\` deta hai; jo search kuch na dhoondhe wo aksar \`None\` lautati hai. Ise \`is None\` se check karo.` },
    { title: { en: 'Where bool and None come from', hi: 'bool aur None kahan se aate hain' },
      code: c`passed = 72 >= 40
print(passed, type(passed))

result = print("printing returns nothing")
print(result, type(result))

nickname = None
print(nickname is None)` },
    { how: { en: `- **Line 1** the comparison produces \`True\` (a \`bool\`).
- **Line 4** \`print()\` shows its text but **returns** \`None\`, which we store in \`result\`. Line 5 proves it.
- **Line 7** \`None\` stands for "no nickname yet"; \`is None\` → True.`,
      hi: `- **Line 1** comparison \`True\` (ek \`bool\`) banata hai.
- **Line 4** \`print()\` apna text dikhata hai lekin \`None\` **return** karta hai, jo \`result\` mein rakhte hain. Line 5 ye saabit karti hai.
- **Line 7** \`None\` matlab "abhi koi nickname nahi"; \`is None\` → True.` } },

    { h: { en: 'isinstance(): is it this type?', hi: 'isinstance(): kya ye is type ka hai?' } },
    { en: `\`isinstance(value, type)\` answers True or False. It's the preferred way to check types inside conditions, and you can pass several types in a tuple: \`isinstance(x, (int, float))\` means "is x a number?". Note that \`isinstance(True, int)\` is True, because bool is a kind of int.`,
      hi: `\`isinstance(value, type)\` True ya False mein jawab deta hai. Conditions ke andar type check karne ka yahi pasandida tareeka hai, aur tuple mein kai types de sakte ho: \`isinstance(x, (int, float))\` matlab "kya x number hai?". Dhyaan do \`isinstance(True, int)\` True hai, kyunki bool ek tarah ka int hai.` },
    { title: { en: 'Checking types in conditions', hi: 'Conditions mein type check karna' },
      code: c`value = 3.5

print(isinstance(value, float))
print(isinstance(value, int))
print(isinstance(value, (int, float)))
print(isinstance("3.5", (int, float)))
print(isinstance(True, int))

if isinstance(value, (int, float)):
    print("It's a number, double it:", value * 2)` },
    { how: { en: `- **Lines 3–4** 3.5 is a float, not an int.
- **Line 5** with a tuple of types: "int **or** float?" → True.
- **Line 6** the text "3.5" is a str → False.
- **Line 7** True counts as an int → True.
- **Lines 9–10** a typical use: only do maths when the value really is a number.`,
      hi: `- **Line 3–4** 3.5 float hai, int nahi.
- **Line 5** types ke tuple ke saath: "int **ya** float?" → True.
- **Line 6** text "3.5" str hai → False.
- **Line 7** True int gina jaata hai → True.
- **Line 9–10** aam use: maths tabhi karo jab value sach mein number ho.` } },

    { h: { en: 'Converting between types', hi: 'Types ke beech convert karna' } },
    { en: `Use the type's name as a function to convert:

| Conversion | Example | Result | Notes |
|---|---|---|---|
| \`int(x)\` | \`int("42")\`, \`int(3.9)\`, \`int(" 7 ")\` | 42, 3, 7 | cuts off decimals (doesn't round); spaces around are allowed |
| \`float(x)\` | \`float("3.5")\`, \`float(7)\` | 3.5, 7.0 | |
| \`str(x)\` | \`str(42)\`, \`str(3.5)\`, \`str(True)\` | "42", "3.5", "True" | always works |
| \`bool(x)\` | \`bool(0)\`, \`bool("hi")\` | False, True | falsy/truthy rules |
| \`round(x)\` | \`round(3.6)\`, \`round(2.567, 2)\` | 4, 2.57 | rounds instead of cutting |

**What fails:** \`int("3.5")\` (text with a decimal point → convert to float first: \`int(float("3.5"))\`), \`int("12abc")\`, \`int("1,000")\`, \`int("")\` all raise **\`ValueError\`**. \`int(None)\` raises **\`TypeError\`**.

Why this matters: \`input()\` always returns a string, so converting is the first thing you do with numbers typed by a user.`,
      hi: `Convert karne ke liye type ka naam function ki tarah use karo:

| Conversion | Example | Result | Notes |
|---|---|---|---|
| \`int(x)\` | \`int("42")\`, \`int(3.9)\`, \`int(" 7 ")\` | 42, 3, 7 | decimal kaat deta hai (round nahi karta); aas-paas ke spaces chalte hain |
| \`float(x)\` | \`float("3.5")\`, \`float(7)\` | 3.5, 7.0 | |
| \`str(x)\` | \`str(42)\`, \`str(3.5)\`, \`str(True)\` | "42", "3.5", "True" | hamesha chalta hai |
| \`bool(x)\` | \`bool(0)\`, \`bool("hi")\` | False, True | falsy/truthy niyam |
| \`round(x)\` | \`round(3.6)\`, \`round(2.567, 2)\` | 4, 2.57 | kaatne ki jagah round karta hai |

**Kya fail hota hai:** \`int("3.5")\` (decimal point wala text → pehle float banao: \`int(float("3.5"))\`), \`int("12abc")\`, \`int("1,000")\`, \`int("")\` sab **\`ValueError\`** dete hain. \`int(None)\` **\`TypeError\`** deta hai.

Ye kyun zaroori hai: \`input()\` hamesha string deta hai, isliye user ke likhe numbers ke saath sabse pehla kaam convert karna hota hai.` },
    { title: { en: 'Conversions that work', hi: 'Chalne wale conversions' },
      code: c`print(int("42") + 8)
print(int(3.99), round(3.99))
print(int(" 7 "))
print(float("3.5") * 2)
print(float(7))
print(str(42) + "!")
print(int(float("3.5")))
print(int("-15"), float("-2.5"))` },
    { how: { en: `- **Line 1** text "42" → number 42 → 42 + 8 = **50**.
- **Line 2** \`int(3.99)\` cuts to **3**; \`round(3.99)\` rounds to **4**. Know the difference!
- **Line 3** surrounding spaces are fine → 7.
- **Line 4** "3.5" → 3.5 → × 2 = 7.0.
- **Line 5** an int becomes a float: 7.0.
- **Line 6** 42 → "42" → joined with "!" → "42!".
- **Line 7** "3.5" can't go straight to int, so go through float first → 3.
- **Line 8** minus signs work.`,
      hi: `- **Line 1** text "42" → number 42 → 42 + 8 = **50**.
- **Line 2** \`int(3.99)\` kaat kar **3**; \`round(3.99)\` round karke **4**. Farak yaad rakho!
- **Line 3** aas-paas ke spaces theek hain → 7.
- **Line 4** "3.5" → 3.5 → × 2 = 7.0.
- **Line 5** int float ban jaata hai: 7.0.
- **Line 6** 42 → "42" → "!" ke saath jud kar "42!".
- **Line 7** "3.5" seedha int nahi ban sakta, isliye pehle float → 3.
- **Line 8** minus sign chalte hain.` } },
    { run: false, code: c`int("3.5")      # ValueError: invalid literal for int() with base 10: '3.5'
int("12abc")    # ValueError: invalid literal for int() with base 10: '12abc'
int("1,000")    # ValueError: commas are not allowed; use int("1,000".replace(",", ""))
int("")         # ValueError: invalid literal for int() with base 10: ''
int(None)       # TypeError: int() argument must be a string, a bytes-like object or a real number, not 'NoneType'` },
    { title: { en: 'Mixing types in calculations', hi: 'Calculations mein types milana' },
      code: c`print(10 + 2.5)
print(True + 5)
print("5" * 3)
print(int("5") * 3)
print(str(5) * 3)
print(len(str(123456)))` },
    { how: { en: `- **Line 1** int + float → float: 12.5.
- **Line 2** True is 1 → 6.
- **Line 3** string × int **repeats** → "555".
- **Line 4** convert first, then multiply → 15.
- **Line 5** "5" × 3 → "555" again.
- **Line 6** a neat trick: count the digits of a number by converting it to text → 6.`,
      hi: `- **Line 1** int + float → float: 12.5.
- **Line 2** True 1 hai → 6.
- **Line 3** string × int **dohrata** hai → "555".
- **Line 4** pehle convert, phir guna → 15.
- **Line 5** "5" × 3 → phir "555".
- **Line 6** achhi trick: number ko text banakar uske digits gino → 6.` } },

    { h: { en: 'Practice: quick check', hi: 'Practice: jaldi check' } },
    { quiz: [
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print(type(7.0))', options: ["<class 'int'>", "<class 'float'>", "<class 'str'>"], answer: 1, out: true,
        why: { en: 'The decimal point makes it a float.', hi: 'Decimal point ise float banata hai.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print("4" + "4")', answer: '44', out: true,
        why: { en: 'Strings are joined.', hi: 'Strings judti hain.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print(int("4") + int("4"))', answer: '8', out: true,
        why: { en: 'Converted to numbers, then added.', hi: 'Numbers mein badal kar jode gaye.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print(int(9.99))', answer: '9', out: true,
        why: { en: 'int() cuts off the decimal part; it does not round.', hi: 'int() decimal hissa kaat deta hai; round nahi karta.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print(round(9.99))', answer: '10', out: true,
        why: { en: 'round() rounds to the nearest whole number.', hi: 'round() sabse paas ke poore number par round karta hai.' } },
      { q: { en: 'Which conversion raises a ValueError?', hi: 'Kaunsa conversion ValueError deta hai?' }, options: ['int("25")', 'float("2.5")', 'int("2.5")', 'str(2.5)'], answer: 2,
        why: { en: 'int() cannot read text with a decimal point.', hi: 'int() decimal point wala text nahi padh sakta.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print(3 * "ab")', answer: 'ababab', out: true,
        why: { en: 'Repeating works in either order.', hi: 'Dohrana kisi bhi order mein chalta hai.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print(5 + 2.0)', answer: '7.0', out: true,
        why: { en: 'int + float gives a float.', hi: 'int + float, float deta hai.' } },
      { q: { en: 'Which line causes a TypeError?', hi: 'Kaunsi line TypeError deti hai?' }, options: ['print("A" + "1")', 'print("A" + 1)', 'print("A", 1)', 'print("A" * 2)'], answer: 1,
        why: { en: 'You cannot join a string and a number with +.', hi: '+ se string aur number nahi jod sakte.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print(isinstance(10, (int, float)))', options: ['True', 'False'], answer: 0, out: true,
        why: { en: '10 is an int, which is one of the types in the tuple.', hi: '10 int hai, jo tuple ke types mein se ek hai.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print(len(str(2026)))', answer: '4', out: true,
        why: { en: '"2026" has 4 characters.', hi: '"2026" mein 4 characters hain.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print(1.5e2)', answer: '150.0', out: true,
        why: { en: '1.5 × 10² = 150.0.', hi: '1.5 × 10² = 150.0.' } },
      { q: { en: 'Select all values whose type is str.', hi: 'Jin values ka type str hai, sab chuno.' }, options: ['"7"', '7', "'True'", 'True', '""', 'None'], answer: [0, 2, 4],
        why: { en: 'Anything in quotes is a string, even empty quotes.', hi: 'Quotes mein jo bhi ho wo string hai, khaali quotes bhi.' } },
    ] },

    { h: { en: 'Practice: write the code', hi: 'Practice: code likho' } },
    { exercise: { task: { en: 'Print the type of the value in `x`.', hi: '`x` mein rakhi value ka type print karo.' }, starter: 'x = 3.75\n',
      test: c`for v in [3.75, 4, "hi", True, None]:
    assert rerun(x=v) == str(type(v)), f"For x = {v!r} print {type(v)}"`, solution: 'x = 3.75\nprint(type(x))' } },
    { exercise: { task: { en: '`a` and `b` are numbers stored as **text**. Print their sum as a number.', hi: '`a` aur `b` **text** mein rakhe numbers hain. Unka jod number ki tarah print karo.' }, starter: 'a = "15"\nb = "27"\n',
      test: c`assert rerun(a="15", b="27") == "42"
assert rerun(a="100", b="-1") == "99"`, solution: 'a = "15"\nb = "27"\nprint(int(a) + int(b))' } },
    { exercise: { task: { en: '`price` is text like `"49.50"`. Print the price of **3** items as a float.', hi: '`price` text hai, jaise `"49.50"`. **3** items ki price float ki tarah print karo.' }, starter: 'price = "49.50"\n',
      test: c`assert rerun(price="49.50") == "148.5"
assert rerun(price="10") == "30.0"`, solution: 'price = "49.50"\nprint(float(price) * 3)' } },
    { exercise: { task: { en: 'Print `Marks: 92` by **joining** the text `"Marks: "` and the number in `marks` with `+`.', hi: '`+` se text `"Marks: "` aur `marks` ke number ko **jod kar** `Marks: 92` print karo.' }, starter: 'marks = 92\n',
      test: c`import linecache
assert "+" in "".join(linecache.getlines("main.py")), "Join with +"
assert rerun(marks=92) == "Marks: 92"
assert rerun(marks=7) == "Marks: 7"`, solution: 'marks = 92\nprint("Marks: " + str(marks))' } },
    { exercise: { task: { en: 'Print the number of digits in the whole number `n` (positive). Use `str()` and `len()`.', hi: 'Positive poore number `n` ke digits ki ginti print karo. `str()` aur `len()` use karo.' }, starter: 'n = 56789\n',
      test: c`for v in [56789, 7, 1000000, 10]:
    assert rerun(n=v) == str(len(str(v)))`, solution: 'n = 56789\nprint(len(str(n)))' } },
    { exercise: { task: { en: 'Print `x` cut to a whole number on one line (`int`) and rounded on the next (`round`).', hi: '`x` ko ek line mein poore number tak kaat kar (`int`) aur agli line mein round karke (`round`) print karo.' }, starter: 'x = 7.8\n',
      test: c`assert rerun(x=7.8) == "7\n8"
assert rerun(x=2.2) == "2\n2"
assert rerun(x=-3.7) == "-3\n-4"`, solution: 'x = 7.8\nprint(int(x))\nprint(round(x))' } },
    { exercise: { task: { en: '`text` holds a decimal number as text (like `"8.9"`). Print it as an **int** (cut off the decimals).', hi: '`text` mein decimal number text ki tarah hai (jaise `"8.9"`). Use **int** ki tarah print karo (decimals kaat kar).' }, starter: 'text = "8.9"\n',
      test: c`assert rerun(text="8.9") == "8"
assert rerun(text="100.01") == "100"
assert rerun(text="5") == "5"`, solution: 'text = "8.9"\nprint(int(float(text)))' } },
    { exercise: { task: { en: '`amount` is text with commas, like `"1,25,000"`. Print it as an int plus 1 (`125001`). Hint: `.replace(",", "")`.', hi: '`amount` commas wala text hai, jaise `"1,25,000"`. Use int + 1 ki tarah print karo (`125001`). Hint: `.replace(",", "")`.' }, starter: 'amount = "1,25,000"\n',
      test: c`assert rerun(amount="1,25,000") == "125001"
assert rerun(amount="999") == "1000"
assert rerun(amount="10,00,00,000") == "100000001"`, solution: 'amount = "1,25,000"\nprint(int(amount.replace(",", "")) + 1)' } },
    { exercise: { task: { en: 'Print `True` if `value` is a number (int or float, but **not** bool), else `False`.', hi: '`value` number ho (int ya float, lekin bool **nahi**) to `True`, warna `False` print karo.' }, starter: 'value = 12\n',
      test: c`for v, want in [(12, True), (3.5, True), ("12", False), (True, False), (None, False), (0, True)]:
    assert rerun(value=v) == str(want), f"For value = {v!r} print {want}"`, solution: 'value = 12\nprint(isinstance(value, (int, float)) and not isinstance(value, bool))' } },
    { exercise: { task: { en: 'Print a line made of `char` repeated `n` times.', hi: '`char` ko `n` baar dohra kar bani line print karo.' }, starter: 'char = "*"\nn = 10\n',
      test: c`assert rerun(char="*", n=10) == "*" * 10
assert rerun(char="ab", n=3) == "ababab"
assert rerun(char="=", n=0) == ""`, solution: 'char = "*"\nn = 10\nprint(char * n)' } },
    { exercise: { task: { en: 'Print the **sum of the digits** of the 3-digit number `n`, by converting it to a string and adding `int()` of each character (`s[0]`, `s[1]`, `s[2]`).', hi: '3-digit number `n` ke **digits ka jod** print karo: use string banakar har character (`s[0]`, `s[1]`, `s[2]`) ka `int()` jodo.' }, starter: 'n = 472\n',
      test: c`for v in [472, 100, 999, 305]:
    assert rerun(n=v) == str(sum(int(d) for d in str(v))), f"For n = {v}"`, solution: 'n = 472\ns = str(n)\nprint(int(s[0]) + int(s[1]) + int(s[2]))' } },
    { exercise: { task: { en: 'Print the full name from `first` and `last` with a space, and then on the next line the total number of characters (including the space).', hi: '`first` aur `last` se space ke saath poora naam print karo, aur agli line mein kul characters (space samet).' }, starter: 'first = "Priya"\nlast = "Maurya"\n',
      test: c`assert rerun(first="Priya", last="Maurya") == "Priya Maurya\n12"
assert rerun(first="Om", last="Das") == "Om Das\n6"`, solution: 'first = "Priya"\nlast = "Maurya"\nfull = first + " " + last\nprint(full)\nprint(len(full))' } },
    { exercise: { task: { en: 'Print `bool()` of `a`, `b` and `c` on one line, separated by spaces.', hi: '`a`, `b` aur `c` ka `bool()` ek line mein, spaces ke saath print karo.' }, starter: 'a = 0\nb = "0"\nc = []\n',
      test: c`assert rerun(a=0, b="0", c=[]) == "False True False"
assert rerun(a=5, b="", c=[1]) == "True False True"`, solution: 'a = 0\nb = "0"\nc = []\nprint(bool(a), bool(b), bool(c))' } },
    { exercise: { task: { en: 'Fix the code so it prints `Total: 150` (two errors: joining a number, and adding text numbers).', hi: 'Code theek karo taaki `Total: 150` print ho (do galtiyan: number jodna, aur text numbers jodna).' }, starter: 'a = "100"\nb = "50"\ntotal = a + b\nprint("Total: " + total)\n',
      expect: 'Total: 150', solution: 'a = "100"\nb = "50"\ntotal = int(a) + int(b)\nprint("Total: " + str(total))' } },
    { exercise: { task: { en: '`height_cm` is an int. Print the height in metres as a float rounded to 2 places, then in feet (1 m = 3.28084 ft) rounded to 1 place.', hi: '`height_cm` int hai. Lambai metres mein float ki tarah 2 decimal tak round karke print karo, phir feet mein (1 m = 3.28084 ft) 1 decimal tak.' }, starter: 'height_cm = 172\n',
      test: c`assert rerun(height_cm=172) == "1.72\n5.6"
assert rerun(height_cm=150) == "1.5\n4.9"`, solution: 'height_cm = 172\nmetres = height_cm / 100\nprint(round(metres, 2))\nprint(round(metres * 3.28084, 1))' } },
  ],
};
