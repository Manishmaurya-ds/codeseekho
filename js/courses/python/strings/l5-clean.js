// Python › Working with text › 5. Cleaning text: strip, replace, removeprefix. Original lesson written for CodeSeekho.
const c = String.raw;

export default {
  id: 'string-clean',
  title: { en: 'Cleaning text: strip, replace, removeprefix, removesuffix', hi: 'Text saaf karna: strip, replace, removeprefix, removesuffix' },
  blocks: [
    { en: `Real-world text is messy. People type extra spaces, forms add new lines, files have stray symbols, prices come as "₹1,250.00". Before you can compare, count or convert text, you **clean** it. In data science this step is called **data cleaning**, and it often takes more time than the analysis itself.

| Method | What it does |
|---|---|
| \`s.strip()\` | removes whitespace (spaces, tabs, new lines) from **both ends** |
| \`s.lstrip()\` / \`s.rstrip()\` | only the **left** / only the **right** end |
| \`s.strip(chars)\` | removes any of the given **characters** from both ends |
| \`s.replace(old, new)\` | replaces **every** \`old\` with \`new\` |
| \`s.replace(old, new, n)\` | replaces only the first \`n\` |
| \`s.removeprefix(p)\` | removes \`p\` from the start, **if** it is there |
| \`s.removesuffix(x)\` | removes \`x\` from the end, **if** it is there |

As always, each returns a **new** string.`,
      hi: `Asli duniya ka text bikhra hota hai. Log extra spaces type karte hain, forms nayi lines jod dete hain, files mein faltu symbols hote hain, price "₹1,250.00" ki tarah aata hai. Text ko compare, count ya convert karne se pehle use **saaf** karte ho. Data science mein ise **data cleaning** kehte hain, aur ismein aksar analysis se zyada samay lagta hai.

| Method | Kya karta hai |
|---|---|
| \`s.strip()\` | **dono end** se whitespace (spaces, tabs, nayi lines) hatata hai |
| \`s.lstrip()\` / \`s.rstrip()\` | sirf **left** / sirf **right** end |
| \`s.strip(chars)\` | diye gaye **characters** mein se koi bhi dono end se hatata hai |
| \`s.replace(old, new)\` | **har** \`old\` ko \`new\` se badalta hai |
| \`s.replace(old, new, n)\` | sirf pehle \`n\` badalta hai |
| \`s.removeprefix(p)\` | shuru se \`p\` hatata hai, **agar** wahan ho |
| \`s.removesuffix(x)\` | end se \`x\` hatata hai, **agar** wahan ho |

Hamesha ki tarah har ek **nayi** string lautata hai.` },

    { h: { en: 'strip(), lstrip() and rstrip()', hi: 'strip(), lstrip() aur rstrip()' } },
    { en: `With no argument, \`strip()\` removes all **whitespace** from both ends: spaces, \`\\t\`, \`\\n\`. Spaces **in the middle** are never touched.

This matters more than it looks: \`"asha " == "asha"\` is **False**. A user who accidentally types a trailing space can't log in, and a city named "Delhi " is counted separately from "Delhi" in your data. Every line you read from a file ends with \`\\n\`, so \`line.strip()\` (or \`rstrip("\\n")\`) is one of the most common lines in Python.`,
      hi: `Bina argument ke \`strip()\` dono end se saara **whitespace** hatata hai: spaces, \`\\t\`, \`\\n\`. **Beech** ke spaces ko kabhi nahi chhoota.

Ye jitna dikhta hai usse zyada zaroori hai: \`"asha " == "asha"\` **False** hai. Jo user galti se aakhir mein space type kar de wo login nahi kar paata, aur data mein "Delhi " ko "Delhi" se alag gina jaata hai. File se padhi har line \`\\n\` par khatam hoti hai, isliye \`line.strip()\` (ya \`rstrip("\\n")\`) Python ki sabse aam lines mein se hai.` },
    { title: { en: 'Removing whitespace from the ends', hi: 'Ends se whitespace hatana' },
      code: c`name = "   Asha Devi  \n"
print("[" + name + "]")
print("[" + name.strip() + "]")
print("[" + name.lstrip() + "]")
print("[" + name.rstrip() + "]")

typed = "asha "
saved = "asha"
print(typed == saved, typed.strip() == saved)` },
    { how: { en: `- **Line 2** the brackets show the hidden spaces and the new line.
- **Line 3** both ends cleaned → [Asha Devi]; the space between the words stays.
- **Line 4** only the left side cleaned; the right spaces and the new line remain.
- **Line 5** only the right side cleaned → [   Asha Devi].
- **Line 9** False before stripping, True after: always strip user input before comparing.`,
      hi: `- **Line 2** brackets chhupe spaces aur nayi line dikhate hain.
- **Line 3** dono end saaf → [Asha Devi]; shabdon ke beech ka space rehta hai.
- **Line 4** sirf left saaf; right ke spaces aur nayi line bachi hai.
- **Line 5** sirf right saaf → [   Asha Devi].
- **Line 9** strip se pehle False, baad mein True: compare se pehle user input hamesha strip karo.` } },

    { h: { en: 'strip(chars): removing other characters', hi: 'strip(chars): doosre characters hatana' } },
    { en: `Give \`strip\` a string and it removes **any of those characters**, in any order, from the ends, until it meets a character that isn't in the set. It is a **set of characters**, not a word: \`"www.site.com".strip("w.")\` removes w's and dots, while \`strip("com")\` would also eat a trailing "m", "o" or "c" from a name like "telecom" → "tele". To remove an exact word from one end, use \`removeprefix\` / \`removesuffix\` instead.`,
      hi: `\`strip\` ko ek string do to wo **un characters mein se koi bhi**, kisi bhi kram mein, ends se hatata hai, jab tak koi aisa character na mile jo set mein nahi. Ye **characters ka set** hai, shabd nahi: \`"www.site.com".strip("w.")\` w aur dots hatata hai, jabki \`strip("com")\` "telecom" jaise naam se aakhri "m", "o" ya "c" bhi kha jaayega → "tele". Ek end se exact shabd hatane ke liye \`removeprefix\` / \`removesuffix\` use karo.` },
    { title: { en: 'Stripping symbols', hi: 'Symbols hatana' },
      code: c`print("***SALE***".strip("*"))
print("...hello!!!".strip(".!"))
print("00012300".lstrip("0"), "00012300".rstrip("0"))
print("₹1250/-".strip("₹/-"))
print("telecom".strip("com"))` },
    { how: { en: `- **Line 1** stars from both ends → SALE.
- **Line 2** dots and exclamation marks, in any order → hello.
- **Line 3** leading zeros removed → 12300; trailing zeros removed → 000123.
- **Line 4** the rupee sign, "/" and "-" → 1250, ready for \`int()\`.
- **Line 5** the trap: it removes c, o, m characters from both ends → "tele". Not what you wanted!`,
      hi: `- **Line 1** dono end se stars → SALE.
- **Line 2** dots aur exclamation, kisi bhi kram mein → hello.
- **Line 3** shuru ke zeros hate → 12300; aakhri zeros hate → 000123.
- **Line 4** rupee sign, "/" aur "-" → 1250, \`int()\` ke liye taiyaar.
- **Line 5** jaal: dono end se c, o, m characters hata deta hai → "tele". Jo chahiye tha wo nahi!` } },

    { h: { en: 'removeprefix() and removesuffix()', hi: 'removeprefix() aur removesuffix()' } },
    { en: `Added in Python 3.9, these remove an **exact** piece of text, **once**, only if it is really at the start / end. If it isn't there, the string comes back unchanged (no error). They are the safe way to drop "Mr. ", "https://", "+91", ".csv" and so on.`,
      hi: `Python 3.9 mein aaye, ye text ka **exact** tukda **ek baar** hatate hain, sirf agar wo sach mein shuru / end par ho. Na ho to string bina badle wapas aati hai (error nahi). "Mr. ", "https://", "+91", ".csv" waghaira hatane ka surakshit tareeka.` },
    { title: { en: 'Removing exact prefixes and suffixes', hi: 'Exact prefix aur suffix hatana' },
      code: c`url = "https://codeseekho.in"
print(url.removeprefix("https://"))

file = "marks_2025.csv"
print(file.removesuffix(".csv"))

print("comic.com".removesuffix(".com"), "comic.com".strip(".com"))
print("Python".removeprefix("Java"))

phone = "+919876543210"
print(phone.removeprefix("+91"))` },
    { how: { en: `- **Line 2** → codeseekho.in. **Line 5** → marks_2025.
- **Line 7** the difference: removesuffix drops exactly ".com" once → comic; strip(".com") removes any c, o, m or dot from both ends → i.
- **Line 8** "Java" isn't at the start, so nothing changes → Python.
- **Line 11** → 9876543210.`,
      hi: `- **Line 2** → codeseekho.in. **Line 5** → marks_2025.
- **Line 7** farak: removesuffix sirf exact ".com" ek baar hatata hai → comic; strip(".com") dono ends se koi bhi c, o, m ya dot hatata hai → i.
- **Line 8** "Java" shuru mein nahi, isliye kuch nahi badla → Python.
- **Line 11** → 9876543210.` } },

    { h: { en: 'replace()', hi: 'replace()' } },
    { en: `\`s.replace(old, new)\` swaps **every** occurrence of \`old\` for \`new\`. A third argument limits how many: \`replace(old, new, 1)\` only the first. Replacing with \`""\` **deletes**: \`s.replace(" ", "")\` removes all spaces, including those in the middle. It's case-sensitive and works on any length of text, not just single characters.`,
      hi: `\`s.replace(old, new)\` \`old\` ki **har** occurrence ko \`new\` se badalta hai. Teesra argument ginti seemit karta hai: \`replace(old, new, 1)\` sirf pehla. \`""\` se replace karna **delete** karta hai: \`s.replace(" ", "")\` beech wale samet saare spaces hatata hai. Ye case-sensitive hai aur kisi bhi lambai ke text par chalta hai, sirf ek character par nahi.` },
    { title: { en: 'Replacing and deleting', hi: 'Badalna aur mitana' },
      code: c`msg = "I like Java. Java is fun."
print(msg.replace("Java", "Python"))
print(msg.replace("Java", "Python", 1))

price = "₹1,25,000"
amount = int(price.replace("₹", "").replace(",", ""))
print(amount, amount * 2)

print("a b  c".replace(" ", ""))
print("2025-08-15".replace("-", "/"))
print("Hello".replace("l", "L"), "Hello".replace("x", "y"))` },
    { how: { en: `- **Line 2** both "Java" become "Python". **Line 3** only the first.
- **Lines 5–7** a typical cleaning chain: delete "₹", delete commas, then convert → 125000 and 250000.
- **Line 9** all spaces gone → abc.
- **Line 10** change the date separator → 2025/08/15.
- **Line 11** HeLLo; replacing something absent changes nothing → Hello.`,
      hi: `- **Line 2** dono "Java" "Python" ban gaye. **Line 3** sirf pehla.
- **Line 5–7** aam cleaning chain: "₹" hatao, commas hatao, phir convert → 125000 aur 250000.
- **Line 9** saare spaces gaye → abc.
- **Line 10** date separator badlo → 2025/08/15.
- **Line 11** HeLLo; jo hai hi nahi use badalne se kuch nahi badalta → Hello.` } },
    { title: { en: 'Swapping two characters with a placeholder', hi: 'Placeholder se do characters adla-badli' },
      code: c`s = "a-b_c-d"
print(s.replace("-", "#").replace("_", "-").replace("#", "_"))

ip = "192.168.1.1"
print(ip.replace(".", "[.]"))` },
    { how: { en: `- **Line 2** to swap "-" and "_" you can't just replace one after the other (the second step would undo the first). Use a temporary symbol: "-" → "#", "_" → "-", "#" → "_" → a_b-c_d.
- **Line 5** [LeetCode 1108](https://leetcode.com/problems/defanging-an-ip-address/) "Defanging an IP Address" in one line → 192[.]168[.]1[.]1.`,
      hi: `- **Line 2** "-" aur "_" adla-badli ke liye ek ke baad ek replace nahi chalega (doosra step pehle ko ulta kar dega). Temporary symbol lo: "-" → "#", "_" → "-", "#" → "_" → a_b-c_d.
- **Line 5** [LeetCode 1108](https://leetcode.com/problems/defanging-an-ip-address/) "Defanging an IP Address" ek line mein → 192[.]168[.]1[.]1.` } },
    { tip: { en: `For "squeeze many spaces into one", the neat trick is \`" ".join(s.split())\`; you'll learn \`split\` and \`join\` in the next lesson. For pattern-based cleaning ("remove every digit"), use \`re.sub\` from the \`re\` module, or a loop.`,
      hi: `"Kai spaces ko ek mein dabaana" ke liye saaf trick \`" ".join(s.split())\` hai; \`split\` aur \`join\` agle lesson mein. Pattern se cleaning ("har digit hatao") ke liye \`re\` module ka \`re.sub\` ya loop use karo.` } },

    { h: { en: 'Practice: quick check', hi: 'Practice: jaldi check' } },
    { quiz: [
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print("[" + "  hi  ".strip() + "]")', answer: '[hi]', out: true, why: { en: 'Both ends are cleaned.', hi: 'Dono end saaf.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print("[" + "  hi  ".rstrip() + "]")', answer: '[  hi]', out: true, why: { en: 'Only the right side.', hi: 'Sirf right side.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print("  a  b  ".strip())', options: ['a  b', 'ab', 'a b', '  a  b'], answer: 0, out: true, why: { en: 'Spaces in the middle stay.', hi: 'Beech ke spaces rehte hain.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print("xxhixx".strip("x"))', answer: 'hi', out: true, why: { en: 'x removed from both ends.', hi: 'Dono end se x hata.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print("banana".replace("a", "o"))', answer: 'bonono', out: true, why: { en: 'Every a is replaced.', hi: 'Har a badla.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print("banana".replace("a", "o", 2))', answer: 'bonona', out: true, why: { en: 'Only the first two.', hi: 'Sirf pehle do.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print("data.csv".removesuffix(".txt"))', answer: 'data.csv', out: true, why: { en: 'The suffix isn\'t there, so nothing changes.', hi: 'Suffix nahi hai, isliye kuch nahi badla.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print("Mr. Mehta".removeprefix("Mr. "))', answer: 'Mehta', out: true, why: { en: 'The exact prefix is removed once.', hi: 'Exact prefix ek baar hata.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print("abcba".strip("ab"))', options: ['c', 'cba', 'abc', 'bcb'], answer: 0, out: true, why: { en: 'Any a or b is removed from both ends until "c".', hi: 'Dono end se koi bhi a ya b "c" tak hata.' } },
      { q: { en: 'Which removes **all** spaces, including the ones between words?', hi: 'Kaunsa **saare** spaces hatata hai, shabdon ke beech wale bhi?' }, options: ['s.strip()', 's.replace(" ", "")', 's.lstrip()', 's.removeprefix(" ")'], answer: 1, why: { en: 'strip only touches the ends.', hi: 'strip sirf ends chhoota hai.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print(int("₹2,500".replace("₹", "").replace(",", "")) + 1)', answer: '2501', out: true, why: { en: 'After cleaning, "2500" can be converted.', hi: 'Saaf karne ke baad "2500" convert ho sakta hai.' } },
    ] },

    { h: { en: 'Practice: write the code', hi: 'Practice: code likho' } },
    { exercise: { task: { en: 'Print `name` without the spaces at its ends, between square brackets: `[Asha]`.', hi: '`name` ko ends ke spaces ke bina square brackets mein print karo: `[Asha]`.' }, starter: 'name = "   Asha  "\n',
      test: c`for v in ["   Asha  ", "Ravi", "\tMeera\n", " A B "]:
    assert rerun(name=v) == "[" + v.strip() + "]"`, solution: 'name = "   Asha  "\nprint("[" + name.strip() + "]")' } },
    { exercise: { task: { en: 'A user typed a username with extra spaces and mixed case. Print `True` if, after cleaning both ends and lowering, it equals the saved one.', hi: 'User ne extra spaces aur mixed case ke saath username type kiya. Ends saaf karke aur lower karke saved wale ke barabar ho to `True` print karo.' }, starter: 'saved = "manish"\ntyped = "  Manish "\n',
      test: c`for s, t in [("manish", "  Manish "), ("manish", "manish"), ("manish", "mani sh"), ("asha", "ASHA\n")]:
    assert rerun(saved=s, typed=t) == str(t.strip().lower() == s), f"For {t!r}"`, solution: 'saved = "manish"\ntyped = "  Manish "\nprint(typed.strip().lower() == saved)' } },
    { exercise: { task: { en: 'Remove the stars from both ends of `banner` and print it.', hi: '`banner` ke dono ends se stars hatao aur print karo.' }, starter: 'banner = "*****WELCOME*****"\n',
      test: c`for v in ["*****WELCOME*****", "*a*", "no stars", "**x"]:
    assert rerun(banner=v) == v.strip("*")`, solution: 'banner = "*****WELCOME*****"\nprint(banner.strip("*"))' } },
    { exercise: { task: { en: 'Remove the leading zeros of `code` and print it (`000452` → `452`).', hi: '`code` ke shuru ke zeros hatao aur print karo (`000452` → `452`).' }, starter: 'code = "000452"\n',
      test: c`for v in ["000452", "452", "0100"]:
    assert rerun(code=v) == v.lstrip("0")`, solution: 'code = "000452"\nprint(code.lstrip("0"))' } },
    { exercise: { task: { en: '[LeetCode 2710](https://leetcode.com/problems/remove-trailing-zeros-from-a-string/): `num` is a positive number as a string. Print it without its trailing zeros (`51230100` → `512301`).', hi: '[LeetCode 2710](https://leetcode.com/problems/remove-trailing-zeros-from-a-string/): `num` string mein ek positive number hai. Aakhri zeros ke bina print karo (`51230100` → `512301`).' }, starter: 'num = "51230100"\n',
      test: c`for v in ["51230100", "123", "1000"]:
    assert rerun(num=v) == v.rstrip("0")`, solution: 'num = "51230100"\nprint(num.rstrip("0"))' } },
    { exercise: { task: { en: 'Print the website without `https://` at the start (use `removeprefix`).', hi: 'Shuru ke `https://` ke bina website print karo (`removeprefix` use karo).' }, starter: 'url = "https://codeseekho.in"\n',
      test: c`import linecache
assert "removeprefix" in "".join(linecache.getlines("main.py")), "Use removeprefix"
for v in ["https://codeseekho.in", "codeseekho.in", "https://https://x"]:
    assert rerun(url=v) == v.removeprefix("https://")`, solution: 'url = "https://codeseekho.in"\nprint(url.removeprefix("https://"))' } },
    { exercise: { task: { en: 'Print the name of the data file without `.csv` at the end (use `removesuffix`).', hi: 'Data file ka naam aakhir ke `.csv` ke bina print karo (`removesuffix` use karo).' }, starter: 'file = "sales_2025.csv"\n',
      test: c`import linecache
assert "removesuffix" in "".join(linecache.getlines("main.py")), "Use removesuffix"
for v in ["sales_2025.csv", "notes.txt", "a.csv.csv"]:
    assert rerun(file=v) == v.removesuffix(".csv")`, solution: 'file = "sales_2025.csv"\nprint(file.removesuffix(".csv"))' } },
    { exercise: { task: { en: 'Replace every `Java` in `msg` with `Python` and print it.', hi: '`msg` mein har `Java` ko `Python` se badlo aur print karo.' }, starter: 'msg = "I like Java. Java is fun."\n',
      test: c`for v in ["I like Java. Java is fun.", "Java", "no match"]:
    assert rerun(msg=v) == v.replace("Java", "Python")`, solution: 'msg = "I like Java. Java is fun."\nprint(msg.replace("Java", "Python"))' } },
    { exercise: { task: { en: 'Replace only the **first** `cat` in `s` with `dog`.', hi: '`s` mein sirf **pehle** `cat` ko `dog` se badlo.' }, starter: 's = "cat and cat and cat"\n',
      test: c`for v in ["cat and cat and cat", "cat", "dog"]:
    assert rerun(s=v) == v.replace("cat", "dog", 1)`, solution: 's = "cat and cat and cat"\nprint(s.replace("cat", "dog", 1))' } },
    { exercise: { task: { en: 'Remove **all** spaces from `card` and print it (`4386 1122 3344` → `438611223344`).', hi: '`card` se **saare** spaces hatao aur print karo (`4386 1122 3344` → `438611223344`).' }, starter: 'card = "4386 1122 3344"\n',
      test: c`for v in ["4386 1122 3344", " 1 2 ", "123"]:
    assert rerun(card=v) == v.replace(" ", "")`, solution: 'card = "4386 1122 3344"\nprint(card.replace(" ", ""))' } },
    { exercise: { task: { en: 'Convert the price text into a number and print **double** the amount (`₹1,25,000` → `250000`).', hi: 'Price text ko number mein badlo aur **dugni** raqam print karo (`₹1,25,000` → `250000`).' }, starter: 'price = "₹1,25,000"\n',
      test: c`for v in ["₹1,25,000", "₹99", "₹1,000"]:
    assert rerun(price=v) == str(int(v.replace("₹", "").replace(",", "")) * 2)`, solution: 'price = "₹1,25,000"\namount = int(price.replace("₹", "").replace(",", ""))\nprint(amount * 2)' } },
    { exercise: { task: { en: '[LeetCode 1108](https://leetcode.com/problems/defanging-an-ip-address/): print the IP address with every `.` replaced by `[.]`.', hi: '[LeetCode 1108](https://leetcode.com/problems/defanging-an-ip-address/): IP address mein har `.` ko `[.]` se badal kar print karo.' }, starter: 'address = "1.1.1.1"\n',
      test: c`for v in ["1.1.1.1", "255.100.50.0"]:
    assert rerun(address=v) == v.replace(".", "[.]")`, solution: 'address = "1.1.1.1"\nprint(address.replace(".", "[.]"))' } },
    { exercise: { task: { en: '[LeetCode 1678](https://leetcode.com/problems/goal-parser-interpretation/) (Goal Parser): in `command`, `G` stays `G`, `()` means `o` and `(al)` means `al`. Print the interpreted string (`G()(al)` → `Goal`).', hi: '[LeetCode 1678](https://leetcode.com/problems/goal-parser-interpretation/) (Goal Parser): `command` mein `G`, `G` hi rehta hai, `()` matlab `o` aur `(al)` matlab `al`. Matlab wali string print karo (`G()(al)` → `Goal`).' }, starter: 'command = "G()(al)"\n',
      test: c`for v in ["G()(al)", "G()()()()(al)", "(al)G(al)()()G"]:
    assert rerun(command=v) == v.replace("()", "o").replace("(al)", "al")`, solution: 'command = "G()(al)"\nprint(command.replace("()", "o").replace("(al)", "al"))' } },
    { exercise: { task: { en: 'Swap every `-` and `_` in `s` with each other (`a-b_c` → `a_b-c`). Use a temporary character.', hi: '`s` mein har `-` aur `_` ko aapas mein badlo (`a-b_c` → `a_b-c`). Temporary character use karo.' }, starter: 's = "a-b_c-d"\n',
      test: c`for v in ["a-b_c-d", "--__", "abc"]:
    assert rerun(s=v) == v.replace("-", "\0").replace("_", "-").replace("\0", "_")`, solution: 's = "a-b_c-d"\nprint(s.replace("-", "#").replace("_", "-").replace("#", "_"))' } },
    { exercise: { task: { en: 'Clean a phone number: remove the spaces, the `-` signs and the `+91` at the start, then print it (`+91 98765-43210` → `9876543210`).', hi: 'Phone number saaf karo: spaces, `-` signs aur shuru ka `+91` hatao, phir print karo (`+91 98765-43210` → `9876543210`).' }, starter: 'phone = "+91 98765-43210"\n',
      test: c`for v in ["+91 98765-43210", "98765 43210", "+919876543210"]:
    assert rerun(phone=v) == v.replace(" ", "").replace("-", "").removeprefix("+91")`, solution: 'phone = "+91 98765-43210"\nprint(phone.replace(" ", "").replace("-", "").removeprefix("+91"))' } },
    { exercise: { task: { en: 'Every line read from a file ends with a new line. Print `line` without the new line and the spaces at its ends, followed by its length.', hi: 'File se padhi har line nayi line par khatam hoti hai. `line` ko ends ki nayi line aur spaces ke bina, uski length ke saath print karo.' }, starter: 'line = "  Asha,91  \\n"\n',
      test: c`for v in ["  Asha,91  \n", "Ravi,78\n", "x"]:
    t = v.strip()
    assert rerun(line=v) == f"{t} {len(t)}"`, solution: 'line = "  Asha,91  \\n"\nclean = line.strip()\nprint(clean, len(clean))' } },
    { exercise: { task: { en: 'Censor a bad word: replace every `stupid` in `comment` (any case is lowered first) with as many `*` as the word has letters.', hi: 'Bura shabd chhupao: `comment` (pehle lower karo) mein har `stupid` ko utne `*` se badlo jitne us shabd mein letters hain.' }, starter: 'comment = "That was a STUPID, stupid idea"\n',
      test: c`for v in ["That was a STUPID, stupid idea", "nice", "Stupid"]:
    assert rerun(comment=v) == v.lower().replace("stupid", "*" * 6)`, solution: 'comment = "That was a STUPID, stupid idea"\nword = "stupid"\nprint(comment.lower().replace(word, "*" * len(word)))' } },
  ],
};
