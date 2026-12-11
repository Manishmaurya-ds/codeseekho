// Python › Working with text › 7. Checking text: the is-methods. Original lesson written for CodeSeekho.
const c = String.raw;

export default {
  id: 'string-checks',
  title: { en: 'Checking text: isdigit, isalpha and the other is-methods', hi: 'Text check karna: isdigit, isalpha aur baaki is-methods' },
  blocks: [
    { en: `The **is-methods** answer yes/no questions about **every character** of a string and return \`True\` or \`False\`. They are how programs **validate input** before using it: is this PIN all digits? Does the name contain only letters? Is the username free of symbols? Calling \`int()\` on "12a" crashes the program, but checking \`"12a".isdigit()\` first lets you show a friendly message instead.

| Method | True when every character is… | \`True\` example | \`False\` example |
|---|---|---|---|
| \`isdigit()\` | a digit 0–9 (also ², ³) | \`"2025"\` | \`"20.5"\`, \`"-3"\` |
| \`isdecimal()\` | a decimal digit (strictest) | \`"2025"\` | \`"²"\` |
| \`isnumeric()\` | any numeric character (also ½, Hindi ४) | \`"४५"\` | \`"4.5"\` |
| \`isalpha()\` | a letter (any language) | \`"Asha"\`, \`"कमल"\` | \`"Asha Devi"\` (space) |
| \`isalnum()\` | a letter or digit | \`"user123"\` | \`"user_123"\` |
| \`isspace()\` | whitespace | \`"  \\t\\n"\` | \`" a "\` |
| \`isupper()\` / \`islower()\` | (all **letters**) capital / small | \`"ABC-1"\` / \`"abc 1"\` | \`"AbC"\` |
| \`istitle()\` | title case | \`"Hello World"\` | \`"Hello world"\` |
| \`isascii()\` | a basic English keyboard character | \`"abc 123!"\` | \`"₹100"\` |
| \`isidentifier()\` | a valid Python variable name | \`"total_marks"\` | \`"2nd_place"\` |
| \`isprintable()\` | printable (no \\n, \\t...) | \`"Hi!"\` | \`"Hi\\n"\` |

Two rules that surprise beginners: **an empty string gives \`False\`** for all of them (except \`isascii\` and \`isprintable\`, which give True), and **one bad character makes the whole answer \`False\`** (a single space makes \`isalpha()\` False).`,
      hi: `**is-methods** string ke **har character** ke baare mein haan/na sawaal ka jawab dete hain aur \`True\` ya \`False\` lautate hain. Programs inhi se **input validate** karte hain use karne se pehle: kya PIN mein sirf digits hain? Kya naam mein sirf letters hain? Kya username mein symbols nahi hain? "12a" par \`int()\` program crash kar deta hai, par pehle \`"12a".isdigit()\` check karke friendly message dikha sakte ho.

| Method | True jab har character… | \`True\` example | \`False\` example |
|---|---|---|---|
| \`isdigit()\` | digit 0–9 ho (², ³ bhi) | \`"2025"\` | \`"20.5"\`, \`"-3"\` |
| \`isdecimal()\` | decimal digit (sabse sakht) | \`"2025"\` | \`"²"\` |
| \`isnumeric()\` | koi bhi numeric character (½, Hindi ४ bhi) | \`"४५"\` | \`"4.5"\` |
| \`isalpha()\` | letter (kisi bhi bhasha ka) | \`"Asha"\` | \`"Asha Devi"\` (space) |
| \`isalnum()\` | letter ya digit | \`"user123"\` | \`"user_123"\` |
| \`isspace()\` | whitespace | \`"  \\t\\n"\` | \`" a "\` |
| \`isupper()\` / \`islower()\` | (saare **letters**) capital / small | \`"ABC-1"\` / \`"abc 1"\` | \`"AbC"\` |
| \`istitle()\` | title case | \`"Hello World"\` | \`"Hello world"\` |
| \`isascii()\` | aam English keyboard ka character | \`"abc 123!"\` | \`"₹100"\` |
| \`isidentifier()\` | sahi Python variable naam | \`"total_marks"\` | \`"2nd_place"\` |
| \`isprintable()\` | print hone layak (\\n, \\t... nahi) | \`"Hi!"\` | \`"Hi\\n"\` |

Do niyam jo beginners ko chaunkaate hain: **empty string sab ke liye \`False\` deti hai** (sirf \`isascii\` aur \`isprintable\` True dete hain), aur **ek galat character poora jawab \`False\` kar deta hai** (ek space \`isalpha()\` ko False kar deta hai).` },

    { h: { en: 'Digits: isdigit, isdecimal, isnumeric', hi: 'Digits: isdigit, isdecimal, isnumeric' } },
    { en: `For everyday input checks, \`isdigit()\` is the one you'll use. Remember it only accepts **digits**: no minus sign, no decimal point, no spaces. So \`"-5".isdigit()\` and \`"4.5".isdigit()\` are both False even though they are valid numbers. For those cases, strip the sign first or use try/except with \`int()\` / \`float()\` (taught in the errors chapter).

\`isdecimal\` and \`isnumeric\` matter for text from other scripts: Devanagari digits like "४५" are decimal and numeric, and \`int("४५")\` really gives 45!`,
      hi: `Roz ke input checks ke liye \`isdigit()\` hi use hoga. Yaad rakho ye sirf **digits** leta hai: minus sign nahi, decimal point nahi, spaces nahi. Isliye \`"-5".isdigit()\` aur \`"4.5".isdigit()\` dono False hain jabki wo sahi numbers hain. Aise cases mein pehle sign hatao ya \`int()\` / \`float()\` ke saath try/except use karo (errors chapter mein).

\`isdecimal\` aur \`isnumeric\` doosri lipiyon ke text ke liye maayne rakhte hain: "४५" jaise Devanagari digits decimal aur numeric dono hain, aur \`int("४५")\` sach mein 45 deta hai!` },
    { title: { en: 'Which strings are numbers?', hi: 'Kaunsi strings numbers hain?' },
      code: c`print("2025".isdigit(), "20.5".isdigit(), "-3".isdigit(), "".isdigit())
print(" 42".isdigit(), " 42".strip().isdigit())

hindi = "४५"
print(hindi.isdigit(), hindi.isdecimal(), int(hindi) + 1)
print("½".isnumeric(), "½".isdigit(), "²".isdigit(), "²".isdecimal())

pin = "0472"
print(len(pin) == 4 and pin.isdigit())

amount = "-250"
print(amount.removeprefix("-").isdigit())` },
    { how: { en: `- **Line 1** only "2025" is all digits; the dot, the minus sign and the empty string all give False.
- **Line 2** a space spoils it; strip first → True.
- **Line 5** Devanagari digits count, and \`int\` converts them → True True 46.
- **Line 6** ½ is numeric but not a digit; ² is a digit but not decimal.
- **Line 9** a typical PIN rule: exactly 4 characters **and** all digits → True.
- **Line 12** allow one leading minus by removing it before checking → True.`,
      hi: `- **Line 1** sirf "2025" poora digits hai; dot, minus sign aur empty string sab False dete hain.
- **Line 2** ek space bigaad deta hai; pehle strip → True.
- **Line 5** Devanagari digits gine jaate hain, aur \`int\` unhe badal deta hai → True True 46.
- **Line 6** ½ numeric hai par digit nahi; ² digit hai par decimal nahi.
- **Line 9** aam PIN niyam: bilkul 4 characters **aur** sab digits → True.
- **Line 12** shuru ka ek minus hata kar check karo → True.` } },

    { h: { en: 'Letters: isalpha and isalnum', hi: 'Letters: isalpha aur isalnum' } },
    { en: `- \`isalpha()\` → only letters. Letters from any language count (Hindi letters too, though Hindi vowel signs like "ा" are marks, so many Hindi words are **not** isalpha!). Spaces, digits, "_", "-" and "." make it False.
- \`isalnum()\` → letters or digits, nothing else. A common username rule.
- To allow spaces in a name, remove them first: \`name.replace(" ", "").isalpha()\`.`,
      hi: `- \`isalpha()\` → sirf letters. Kisi bhi bhasha ke letters gine jaate hain (Hindi letters bhi, par "ा" jaisi Hindi maatraayein marks hain, isliye bahut saare Hindi shabd isalpha **nahi** hote!). Spaces, digits, "_", "-" aur "." ise False kar dete hain.
- \`isalnum()\` → letters ya digits, aur kuch nahi. Username ka aam niyam.
- Naam mein spaces allow karne ke liye pehle unhe hatao: \`name.replace(" ", "").isalpha()\`.` },
    { title: { en: 'Validating names and usernames', hi: 'Naam aur username validate karna' },
      code: c`print("Asha".isalpha(), "Asha Devi".isalpha(), "Asha2".isalpha())
print("Asha Devi".replace(" ", "").isalpha())

print("user123".isalnum(), "user_123".isalnum(), "user 1".isalnum())

username = "manish_ds"
ok = username.replace("_", "").isalnum() and not username[0].isdigit()
print(ok)

print("कमल".isalpha(), "नमस्ते".isalpha())` },
    { how: { en: `- **Line 1** True; the space makes it False; the digit makes it False.
- **Line 2** remove spaces, then check → True.
- **Line 4** letters+digits True; "_" and space make it False.
- **Lines 6–8** a realistic username rule: letters, digits and underscores allowed, but it must not start with a digit → True.
- **Line 10** "कमल" is made of letters only → True; "नमस्ते" contains vowel signs and a virama (combining marks) → False. Unicode is subtle!`,
      hi: `- **Line 1** True; space se False; digit se False.
- **Line 2** spaces hatao, phir check → True.
- **Line 4** letters+digits True; "_" aur space se False.
- **Line 6–8** asli jaisa username niyam: letters, digits aur underscore allowed, par digit se shuru nahi → True.
- **Line 10** "कमल" sirf letters se bana hai → True; "नमस्ते" mein maatraayein aur halant (combining marks) hain → False. Unicode baareek hai!` } },

    { h: { en: 'Case checks and whitespace', hi: 'Case checks aur whitespace' } },
    { en: `- \`isupper()\` / \`islower()\` look **only at the letters** (digits and symbols are ignored), but there must be **at least one** letter: \`"123".isupper()\` is False.
- \`istitle()\` → every word starts with a capital and the rest of the word is small.
- \`isspace()\` → the string is not empty and contains only whitespace. Used to reject "blank" answers like \`"   "\`.`,
      hi: `- \`isupper()\` / \`islower()\` **sirf letters** dekhte hain (digits aur symbols ignore), par **kam se kam ek** letter hona chahiye: \`"123".isupper()\` False hai.
- \`istitle()\` → har shabd capital se shuru aur baaki shabd small.
- \`isspace()\` → string khaali nahi aur usme sirf whitespace hai. \`"   "\` jaise "khaali" jawab reject karne ke liye.` },
    { title: { en: 'Case and blank checks', hi: 'Case aur khaali checks' },
      code: c`print("PYTHON 3!".isupper(), "Python".isupper(), "123".isupper())
print("abc def".islower(), "abc Def".islower())
print("Hello World".istitle(), "Hello world".istitle(), "HELLO".istitle())

answer = "   "
print(answer.isspace(), "".isspace(), " a ".isspace())
print(answer.strip() == "")` },
    { how: { en: `- **Line 1** only letters are checked: True; "ython" spoils it: False; no letters at all: False.
- **Line 2** True; one capital D → False.
- **Line 3** True; "world" is not capitalised → False; "HELLO" is not title case → False.
- **Line 6** all spaces → True; empty → False; has a letter → False.
- **Line 7** another common blank check: after stripping, is it empty? → True.`,
      hi: `- **Line 1** sirf letters check hote hain: True; "ython" bigaadta hai: False; koi letter hi nahi: False.
- **Line 2** True; ek capital D → False.
- **Line 3** True; "world" capital nahi → False; "HELLO" title case nahi → False.
- **Line 6** sab spaces → True; khaali → False; letter hai → False.
- **Line 7** khaali check ka ek aur aam tareeka: strip ke baad kya khaali hai? → True.` } },

    { h: { en: 'isascii, isidentifier and isprintable', hi: 'isascii, isidentifier aur isprintable' } },
    { en: `- \`isascii()\` → every character is one of the 128 basic ASCII characters (English letters, digits, common symbols). Useful when an old system or file format can't handle "₹", "é" or Hindi text. Empty string → True.
- \`isidentifier()\` → could this be a Python variable name? (Letters, digits, underscores, not starting with a digit.) Note: keywords like "if" still return True; checking those needs the \`keyword\` module.
- \`isprintable()\` → no invisible control characters like \`\\n\` or \`\\t\`. Spaces are printable.`,
      hi: `- \`isascii()\` → har character 128 basic ASCII characters mein se hai (English letters, digits, aam symbols). Jab purana system ya file format "₹", "é" ya Hindi text na sambhal sake. Empty string → True.
- \`isidentifier()\` → kya ye Python variable naam ho sakta hai? (Letters, digits, underscores, digit se shuru nahi.) Dhyaan do: "if" jaise keywords bhi True dete hain; unhe check karne ke liye \`keyword\` module chahiye.
- \`isprintable()\` → \`\\n\` ya \`\\t\` jaise invisible control characters nahi. Spaces printable hain.` },
    { title: { en: 'Three special checks', hi: 'Teen khaas checks' },
      code: c`print("Hello 123!".isascii(), "₹500".isascii(), "café".isascii())
print("total_marks".isidentifier(), "2nd".isidentifier(), "my-var".isidentifier())
print("if".isidentifier())
print("Hi there".isprintable(), "Hi\tthere".isprintable())` },
    { how: { en: `- **Line 1** True; "₹" is not ASCII → False; "é" is not ASCII → False.
- **Line 2** valid name True; starts with a digit False; "-" not allowed False.
- **Line 3** True, even though \`if = 5\` would be a syntax error, because "if" is a keyword.
- **Line 4** spaces are fine → True; a tab is a control character → False.`,
      hi: `- **Line 1** True; "₹" ASCII nahi → False; "é" ASCII nahi → False.
- **Line 2** sahi naam True; digit se shuru False; "-" allowed nahi False.
- **Line 3** True, jabki \`if = 5\` syntax error hota, kyunki "if" keyword hai.
- **Line 4** spaces theek → True; tab control character hai → False.` } },
    { tip: { en: `With **loops** (next sections) you'll check characters one at a time, e.g. "does the password contain at least one digit?" That's different from \`isdigit()\`, which asks whether **all** characters are digits.`,
      hi: `**Loops** (agle sections) ke saath ek-ek character check karoge, jaise "kya password mein kam se kam ek digit hai?" Ye \`isdigit()\` se alag hai, jo poochhta hai kya **saare** characters digits hain.` } },

    { h: { en: 'Practice: quick check', hi: 'Practice: jaldi check' } },
    { quiz: [
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print("123".isdigit(), "12.3".isdigit())', options: ['True False', 'True True', 'False False', 'False True'], answer: 0, out: true, why: { en: 'The dot is not a digit.', hi: 'Dot digit nahi hai.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print("".isdigit())', options: ['True', 'False'], answer: 1, out: true, why: { en: 'An empty string gives False.', hi: 'Empty string False deti hai.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print("Ravi Kumar".isalpha())', options: ['True', 'False'], answer: 1, out: true, why: { en: 'The space is not a letter.', hi: 'Space letter nahi hai.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print("abc123".isalnum(), "abc-123".isalnum())', options: ['True False', 'True True', 'False False'], answer: 0, out: true, why: { en: '"-" is neither a letter nor a digit.', hi: '"-" na letter hai na digit.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print("HELLO 2025!".isupper())', options: ['True', 'False'], answer: 0, out: true, why: { en: 'Only letters are checked, and all are capitals.', hi: 'Sirf letters check hote hain, sab capital hain.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print("2025".isupper())', options: ['True', 'False'], answer: 1, out: true, why: { en: 'There must be at least one letter.', hi: 'Kam se kam ek letter hona chahiye.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print("   ".isspace(), "".isspace())', options: ['True False', 'True True', 'False False'], answer: 0, out: true, why: { en: 'Empty strings give False.', hi: 'Empty strings False deti hain.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print("Good Morning".istitle())', options: ['True', 'False'], answer: 0, out: true, why: { en: 'Each word starts with a capital.', hi: 'Har shabd capital se shuru.' } },
      { q: { en: 'Which are valid Python variable names according to isidentifier()? (choose all)', hi: 'isidentifier() ke hisaab se kaunse sahi Python variable naam hain? (sab chuno)' }, options: ['"_count"', '"count2"', '"2count"', '"count-2"'], answer: [0, 1], why: { en: 'No leading digit, no "-".', hi: 'Shuru mein digit nahi, "-" nahi.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print("-7".isdigit(), "-7".removeprefix("-").isdigit())', options: ['False True', 'True True', 'False False'], answer: 0, out: true, why: { en: 'The minus sign is not a digit; remove it first.', hi: 'Minus sign digit nahi; pehle hatao.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print("₹99".isascii())', options: ['True', 'False'], answer: 1, out: true, why: { en: '₹ is not an ASCII character.', hi: '₹ ASCII character nahi hai.' } },
    ] },

    { h: { en: 'Practice: write the code', hi: 'Practice: code likho' } },
    { exercise: { task: { en: 'Print `True` if `pin` is a valid 4-digit PIN (exactly 4 characters, all digits), otherwise `False`.', hi: 'Agar `pin` sahi 4-digit PIN hai (bilkul 4 characters, sab digits) to `True`, warna `False` print karo.' }, starter: 'pin = "0472"\n',
      test: c`for v in ["0472", "472", "04a2", "12345", "", "1 23"]:
    want = str(len(v) == 4 and v.isdigit())
    assert rerun(pin=v) == want, f"For {v!r} print {want}"`, solution: 'pin = "0472"\nprint(len(pin) == 4 and pin.isdigit())' } },
    { exercise: { task: { en: 'Print `True` if `mobile` is a valid Indian mobile number: 10 digits and the first digit is 6, 7, 8 or 9.', hi: 'Agar `mobile` sahi Indian mobile number hai to `True`: 10 digits aur pehla digit 6, 7, 8 ya 9.' }, starter: 'mobile = "9876543210"\n',
      test: c`for v in ["9876543210", "5876543210", "987654321", "98765432a0", "6000000000", "98765 43210"]:
    want = str(len(v) == 10 and v.isdigit() and v[0] in "6789")
    assert rerun(mobile=v) == want, f"For {v!r} print {want}"`, solution: 'mobile = "9876543210"\nprint(len(mobile) == 10 and mobile.isdigit() and mobile[0] in "6789")' } },
    { exercise: { task: { en: 'Print `True` if `name` contains only letters and spaces (and at least one letter), otherwise `False`.', hi: 'Agar `name` mein sirf letters aur spaces hain (aur kam se kam ek letter) to `True`, warna `False`.' }, starter: 'name = "Asha Devi"\n',
      test: c`for v in ["Asha Devi", "Asha2", "   ", "Ravi", "A-B"]:
    want = str(v.replace(" ", "").isalpha())
    assert rerun(name=v) == want, f"For {v!r} print {want}"`, solution: 'name = "Asha Devi"\nprint(name.replace(" ", "").isalpha())' } },
    { exercise: { task: { en: 'A username may contain letters, digits and `_` only. Print `True` if `username` follows the rule.', hi: 'Username mein sirf letters, digits aur `_` ho sakte hain. Agar `username` niyam maanta hai to `True` print karo.' }, starter: 'username = "manish_ds"\n',
      test: c`for v in ["manish_ds", "manish.ds", "abc123", "a b", "___"]:
    want = str(v.replace("_", "").isalnum())
    assert rerun(username=v) == want, f"For {v!r} print {want}"`, solution: 'username = "manish_ds"\nprint(username.replace("_", "").isalnum())' } },
    { exercise: { task: { en: 'Print `True` if `answer` is blank: empty or only whitespace.', hi: 'Agar `answer` khaali hai: empty ya sirf whitespace, to `True` print karo.' }, starter: 'answer = "   "\n',
      test: c`for v in ["   ", "", "\t\n", " a ", "x"]:
    want = str(v.strip() == "")
    assert rerun(answer=v) == want, f"For {v!r} print {want}"`, solution: 'answer = "   "\nprint(answer.strip() == "")' } },
    { exercise: { task: { en: 'Print `True` if `amount` is a whole number that may start with a single `-` sign (`-250` → True, `25.0` → False).', hi: 'Agar `amount` poora number hai jo ek `-` sign se shuru ho sakta hai to `True` (`-250` → True, `25.0` → False).' }, starter: 'amount = "-250"\n',
      test: c`for v in ["-250", "250", "25.0", "--5", "-", "abc"]:
    want = str(v.removeprefix("-").isdigit())
    assert rerun(amount=v) == want, f"For {v!r} print {want}"`, solution: 'amount = "-250"\nprint(amount.removeprefix("-").isdigit())' } },
    { exercise: { task: { en: 'Print `True` if `price` is a valid decimal like `12.50`: remove **one** `.` and check that what remains is all digits.', hi: 'Agar `price` `12.50` jaisa sahi decimal hai to `True`: **ek** `.` hatao aur check karo ki baaki sab digits hain.' }, starter: 'price = "12.50"\n',
      test: c`for v in ["12.50", "1250", "12.5.0", "12.a", ".", "abc"]:
    want = str(v.replace(".", "", 1).isdigit())
    assert rerun(price=v) == want, f"For {v!r} print {want}"`, solution: 'price = "12.50"\nprint(price.replace(".", "", 1).isdigit())' } },
    { exercise: { task: { en: 'Print `True` if `code` is shouted: all letters are capitals (at least one letter).', hi: 'Agar `code` "chillaaya" hua hai: saare letters capital (kam se kam ek letter) to `True`.' }, starter: 'code = "AB12-XY"\n',
      test: c`for v in ["AB12-XY", "Ab12", "1234", "HELLO!"]:
    assert rerun(code=v) == str(v.isupper()), f"For {v!r}"`, solution: 'code = "AB12-XY"\nprint(code.isupper())' } },
    { exercise: { task: { en: 'Print `True` if `heading` is in title case, otherwise print the corrected title-case version.', hi: 'Agar `heading` title case mein hai to `True`, warna sahi title-case version print karo.' }, starter: 'heading = "Learn python fast"\n',
      test: c`for v in ["Learn python fast", "Learn Python Fast", "abc"]:
    want = "True" if v.istitle() else v.title()
    assert rerun(heading=v) == want, f"For {v!r} print {want}"`, solution: 'heading = "Learn python fast"\nprint(heading.istitle() or heading.title())' } },
    { exercise: { task: { en: 'Print `True` if `var` can be used as a Python variable name.', hi: 'Agar `var` Python variable naam ki tarah use ho sakta hai to `True` print karo.' }, starter: 'var = "total_marks"\n',
      test: c`for v in ["total_marks", "2nd", "my-var", "_x", "a b"]:
    assert rerun(var=v) == str(v.isidentifier()), f"For {v!r}"`, solution: 'var = "total_marks"\nprint(var.isidentifier())' } },
    { exercise: { task: { en: 'Print `True` if the text is plain English keyboard text (ASCII only).', hi: 'Agar text aam English keyboard text hai (sirf ASCII) to `True` print karo.' }, starter: 'text = "Price: Rs 500"\n',
      test: c`for v in ["Price: Rs 500", "₹500", "café", ""]:
    assert rerun(text=v) == str(v.isascii()), f"For {v!r}"`, solution: 'text = "Price: Rs 500"\nprint(text.isascii())' } },
    { exercise: { task: { en: 'Print `True` if `pan` looks like a PAN: 10 characters, first 5 letters, next 4 digits, last 1 letter, all capitals.', hi: 'Agar `pan` PAN jaisa dikhta hai to `True`: 10 characters, pehle 5 letters, agle 4 digits, aakhri 1 letter, sab capitals.' }, starter: 'pan = "ABCDE1234F"\n',
      test: c`for v in ["ABCDE1234F", "abcde1234f", "ABCD12345F", "ABCDE1234", "ABCDE12345"]:
    want = str(len(v) == 10 and v[:5].isalpha() and v[5:9].isdigit() and v[9].isalpha() and v.isupper())
    assert rerun(pan=v) == want, f"For {v!r} print {want}"`, solution: 'pan = "ABCDE1234F"\nprint(len(pan) == 10 and pan[:5].isalpha() and pan[5:9].isdigit() and pan[9].isalpha() and pan.isupper())' } },
    { exercise: { task: { en: 'Print `True` if `time` is a valid `HH:MM` text: 5 characters, a `:` in the middle, digits on both sides.', hi: 'Agar `time` sahi `HH:MM` text hai to `True`: 5 characters, beech mein `:`, dono taraf digits.' }, starter: 'time = "09:30"\n',
      test: c`for v in ["09:30", "9:30", "09-30", "ab:cd", "09:3x", "12:00"]:
    want = str(len(v) == 5 and v[2] == ":" and v[:2].isdigit() and v[3:].isdigit())
    assert rerun(time=v) == want, f"For {v!r} print {want}"`, solution: 'time = "09:30"\nprint(len(time) == 5 and time[2] == ":" and time[:2].isdigit() and time[3:].isdigit())' } },
    { exercise: { task: { en: 'Read the age typed by the user. Print `True` if it is made only of digits (after removing spaces at the ends), otherwise `False`.', hi: 'User ki type ki umar padho. Ends ke spaces hatane ke baad sirf digits ho to `True`, warna `False`.' }, starter: 'age = input()\n', stdin: ' 21 ',
      test: c`for v in [" 21 ", "21", "twenty", "2 1", ""]:
    want = str(v.strip().isdigit())
    assert rerun(_input=[v]) == want, f"For {v!r} print {want}"`, solution: 'age = input()\nprint(age.strip().isdigit())' } },
    { exercise: { task: { en: 'Print `True` if `pincode` is a valid Indian PIN code: 6 digits that do not start with `0`.', hi: 'Agar `pincode` sahi Indian PIN code hai to `True`: 6 digits jo `0` se shuru na ho.' }, starter: 'pincode = "221005"\n',
      test: c`for v in ["221005", "021005", "22100", "22100a", "110001"]:
    want = str(len(v) == 6 and v.isdigit() and v[0] != "0")
    assert rerun(pincode=v) == want, f"For {v!r} print {want}"`, solution: 'pincode = "221005"\nprint(len(pincode) == 6 and pincode.isdigit() and pincode[0] != "0")' } },
    { exercise: { task: { en: 'A vehicle number like `UP65AB1234` has: 2 letters, 2 digits, 2 letters, 4 digits. Print `True` if `plate` (spaces removed, any case) matches.', hi: '`UP65AB1234` jaisa vehicle number: 2 letters, 2 digits, 2 letters, 4 digits. Agar `plate` (spaces hata kar, koi bhi case) match kare to `True`.' }, starter: 'plate = "up 65 ab 1234"\n',
      test: c`for v in ["up 65 ab 1234", "UP65AB1234", "UP6AB1234", "U165AB1234", "UP65AB12345"]:
    p = v.replace(" ", "")
    want = str(len(p) == 10 and p[:2].isalpha() and p[2:4].isdigit() and p[4:6].isalpha() and p[6:].isdigit())
    assert rerun(plate=v) == want, f"For {v!r} print {want}"`, solution: 'plate = "up 65 ab 1234"\np = plate.replace(" ", "").upper()\nprint(len(p) == 10 and p[:2].isalpha() and p[2:4].isdigit() and p[4:6].isalpha() and p[6:].isdigit())' } },
  ],
};
