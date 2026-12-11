// Python › Working with text › 1. String basics. Original lesson written for CodeSeekho.
const c = String.raw;

export default {
  id: 'strings',
  title: { en: 'Strings: the basics', hi: 'Strings: basics' },
  blocks: [
    { en: `A **string** (\`str\`) is a piece of text: a name, a message, a password, a line from a file, a whole web page. Strings are probably the type you will use most. Chatbots, search engines, spam filters, form validation and every "natural language processing" (NLP) model in AI start by working with strings.

In this lesson: the different ways to write a string, special characters with \`\\\`, multi-line and raw strings, \`len()\`, joining with \`+\`, repeating with \`*\`, checking with \`in\`, comparing strings, and the most important rule of all: **strings can't be changed in place** (they are *immutable*).`,
      hi: `**String** (\`str\`) matlab text ka tukda: naam, message, password, file ki ek line, poora web page. Strings shayad sabse zyada use hone wala type hai. Chatbots, search engines, spam filters, form validation aur AI ka har "natural language processing" (NLP) model strings se hi shuru hota hai.

Is lesson mein: string likhne ke alag tareeke, \`\\\` wale special characters, multi-line aur raw strings, \`len()\`, \`+\` se jodna, \`*\` se repeat karna, \`in\` se check karna, strings compare karna, aur sabse zaroori niyam: **strings ko jagah par badla nahi ja sakta** (ye *immutable* hain).` },

    { h: { en: 'Writing strings: quotes', hi: 'String likhna: quotes' } },
    { en: `You can use **single quotes** \`'...'\` or **double quotes** \`"..."\`. They mean exactly the same thing. Pick one style and stay consistent; the useful trick is to use one kind when the text contains the other kind:

- \`"It's raining"\` — double quotes outside, an apostrophe inside, no problem.
- \`'He said "hi"'\` — single outside, double inside.
- \`""\` is the **empty string**: a string with zero characters.`,
      hi: `**Single quotes** \`'...'\` ya **double quotes** \`"..."\` dono chalte hain, matlab bilkul same. Ek style chuno aur wahi rakho; kaam ki trick ye hai ki jab text mein ek tarah ka quote ho, to bahar doosri tarah ka lagao:

- \`"It's raining"\` — bahar double, andar apostrophe, koi dikkat nahi.
- \`'He said "hi"'\` — bahar single, andar double.
- \`""\` **empty string** hai: zero characters wali string.` },
    { title: { en: 'Single, double and empty', hi: 'Single, double aur empty' },
      code: c`a = 'Python'
b = "Python"
print(a == b)
print("It's raining")
print('He said "hi"')
empty = ""
print(len(empty), type(empty))` },
    { how: { en: `- **Lines 1–3** the same text in two quote styles is the same string → \`True\`.
- **Lines 4–5** choosing the outer quote so the inner one doesn't end the string early.
- **Lines 6–7** an empty string has length 0 and is still of type \`str\`.`,
      hi: `- **Line 1–3** do quote styles mein same text same string hai → \`True\`.
- **Line 4–5** bahar ka quote aisa chuno ki andar wala string ko pehle khatam na kar de.
- **Line 6–7** empty string ki length 0 hai aur wo bhi \`str\` type hai.` } },

    { h: { en: 'Escape characters with \\', hi: '\\ wale escape characters' } },
    { en: `A backslash \`\\\` inside a string starts an **escape sequence**: two characters that stand for one special character.

| Write | Means |
|---|---|
| \`\\n\` | new line |
| \`\\t\` | tab (a wide gap, used for columns) |
| \`\\\\\` | one real backslash |
| \`\\'\` and \`\\"\` | a quote that does not end the string |
| \`\\u0905\` | a Unicode character by its code (here: अ) |

\`\\n\` counts as **one** character in \`len()\`.`,
      hi: `String ke andar backslash \`\\\` ek **escape sequence** shuru karta hai: do characters jo ek special character ka matlab dete hain.

| Likho | Matlab |
|---|---|
| \`\\n\` | nayi line |
| \`\\t\` | tab (chauda gap, columns ke liye) |
| \`\\\\\` | ek asli backslash |
| \`\\'\` aur \`\\"\` | quote jo string khatam nahi karta |
| \`\\u0905\` | code se Unicode character (yahan: अ) |

\`len()\` mein \`\\n\` **ek** character gina jaata hai.` },
    { title: { en: 'New lines, tabs and quotes', hi: 'Nayi line, tab aur quotes' },
      code: c`print("Line one\nLine two")
print("Name\tMarks")
print("Asha\t91")
print('It\'s fine')
print("C:\\Users\\asha")
print("\u0905\u0906 \u2764")
print(len("a\nb"))` },
    { how: { en: `- **Line 1** \`\\n\` breaks the output into two lines.
- **Lines 2–3** \`\\t\` lines up columns.
- **Line 4** \`\\'\` puts an apostrophe inside single quotes.
- **Line 5** each \`\\\\\` prints one backslash → \`C:\\Users\\asha\`.
- **Line 6** Unicode escapes: अआ ❤.
- **Line 7** "a", newline, "b" = **3** characters.`,
      hi: `- **Line 1** \`\\n\` output ko do lines mein tod deta hai.
- **Line 2–3** \`\\t\` columns seedhe karta hai.
- **Line 4** \`\\'\` single quotes ke andar apostrophe daalta hai.
- **Line 5** har \`\\\\\` ek backslash print karta hai → \`C:\\Users\\asha\`.
- **Line 6** Unicode escapes: अआ ❤.
- **Line 7** "a", newline, "b" = **3** characters.` } },

    { h: { en: 'Multi-line and raw strings', hi: 'Multi-line aur raw strings' } },
    { en: `- **Triple quotes** \`"""..."""\` or \`'''...'''\` let a string run over many lines; the line breaks become part of the text. Used for long messages, SQL queries inside Python, email templates, and *docstrings* (the description at the top of a function).
- A **raw string** \`r"..."\` treats backslashes as ordinary characters: \`r"C:\\new"\` really contains \`\\n\`, not a new line. Raw strings are used for Windows paths and especially for **regular expressions** (the \`re\` module).`,
      hi: `- **Triple quotes** \`"""..."""\` ya \`'''...'''\` se string kai lines tak chal sakti hai; line breaks text ka hissa ban jaate hain. Lambe messages, Python ke andar SQL queries, email templates aur *docstrings* (function ke upar ka description) ke liye.
- **Raw string** \`r"..."\` backslash ko aam character maanti hai: \`r"C:\\new"\` mein sach mein \`\\n\` hai, nayi line nahi. Raw strings Windows paths aur khaas taur par **regular expressions** (\`re\` module) ke liye use hoti hain.` },
    { title: { en: 'Triple quotes and r-strings', hi: 'Triple quotes aur r-strings' },
      code: c`poem = """Roses are red,
Python is fun,
Practice daily
And you're done."""
print(poem)
print(len(poem.splitlines()), "lines")

path = r"C:\new\table"
print(path)
print(len(r"\n"), len("\n"))

query = """
SELECT name, marks
FROM students
WHERE marks > 80
"""
print(query.strip())` },
    { how: { en: `- **Lines 1–5** the line breaks typed inside the triple quotes are printed as they are.
- **Line 6** \`splitlines()\` breaks text into its lines; there are 4.
- **Lines 8–9** without \`r\`, \`\\n\` and \`\\t\` would turn into a new line and a tab; with \`r\` the path prints exactly.
- **Line 10** \`r"\\n"\` is 2 characters (backslash, n); \`"\\n"\` is 1.
- **Lines 12–17** a SQL query kept in a multi-line string, as real data-science code often does; \`strip()\` removes the blank first and last lines.`,
      hi: `- **Line 1–5** triple quotes ke andar type kiye line breaks waise hi print hote hain.
- **Line 6** \`splitlines()\` text ko lines mein todta hai; 4 lines hain.
- **Line 8–9** \`r\` ke bina \`\\n\` aur \`\\t\` nayi line aur tab ban jaate; \`r\` ke saath path bilkul waisa print hota hai.
- **Line 10** \`r"\\n"\` 2 characters hai (backslash, n); \`"\\n"\` 1.
- **Line 12–17** multi-line string mein SQL query, jaise asli data-science code mein hota hai; \`strip()\` khaali pehli aur aakhri line hata deta hai.` } },

    { h: { en: 'len(), + and *', hi: 'len(), + aur *' } },
    { en: `- \`len(s)\` counts characters, **including spaces and punctuation**.
- \`a + b\` **concatenates** (joins) two strings. Both sides must be strings: \`"Age: " + 21\` is a \`TypeError\`. Fix it with \`str(21)\`, or better, an f-string.
- \`s * n\` repeats a string n times. Handy for lines and patterns: \`"-" * 30\`.
- **f-strings** \`f"..."\` put values inside \`{ }\`. They are the modern, readable way to build text (a full lesson on formatting comes later).`,
      hi: `- \`len(s)\` characters ginta hai, **spaces aur punctuation samet**.
- \`a + b\` do strings ko **jodta** hai (concatenate). Dono taraf string honi chahiye: \`"Age: " + 21\` \`TypeError\` hai. \`str(21)\` se, ya behtar f-string se theek karo.
- \`s * n\` string ko n baar repeat karta hai. Lines aur patterns ke liye: \`"-" * 30\`.
- **f-strings** \`f"..."\` values ko \`{ }\` ke andar daalti hain. Text banane ka modern, saaf tareeka (formatting ka poora lesson aage hai).` },
    { title: { en: 'Measuring, joining and repeating', hi: 'Naapna, jodna aur repeat karna' },
      code: c`first = "Manish"
last = "Maurya"
full = first + " " + last
print(full, len(full))

age = 21
print("Age: " + str(age))
print(f"{first} is {age} years old")

print("=" * 20)
print("ab" * 3)
print("Ha" * 2 + "!")
print(len("  hi!  "))` },
    { how: { en: `- **Line 3** joins three strings: first name, a space, last name. **Line 4** prints it and its length 13 (12 letters + 1 space).
- **Line 7** \`str(age)\` turns 21 into "21" so it can be joined.
- **Line 8** the f-string does the conversion automatically.
- **Lines 10–12** repetition: a line of 20 \`=\`, then \`ababab\`, then \`HaHa!\` (\`*\` happens before \`+\`).
- **Line 13** spaces count: 7.`,
      hi: `- **Line 3** teen strings jodta hai: pehla naam, space, aakhri naam. **Line 4** use aur uski length 13 print karta hai (12 letters + 1 space).
- **Line 7** \`str(age)\` 21 ko "21" banata hai taaki jud sake.
- **Line 8** f-string conversion apne aap karti hai.
- **Line 10–12** repeat: 20 \`=\` ki line, phir \`ababab\`, phir \`HaHa!\` (\`*\` pehle, \`+\` baad mein).
- **Line 13** spaces bhi gine jaate hain: 7.` } },
    { run: false, title: { en: 'Error: joining text and a number', hi: 'Error: text aur number jodna' },
      code: c`age = 21
print("Age: " + age)
# TypeError: can only concatenate str (not "int") to str` },

    { h: { en: 'in, not in and comparing strings', hi: 'in, not in aur strings compare karna' } },
    { en: `- \`"py" in "python"\` → \`True\`: is this piece of text somewhere inside? \`not in\` is the opposite. Used for keyword filters, spam checks, and validation (does the email contain "@"?).
- \`==\` and \`!=\` compare exactly, **case-sensitive**: \`"Delhi" == "delhi"\` is \`False\`.
- \`<\` and \`>\` compare **alphabetically**, character by character, using character codes. All capital letters come **before** all small letters: \`"Zebra" < "apple"\` is \`True\`. Digits come before letters. Compare \`.lower()\` versions when case shouldn't matter.`,
      hi: `- \`"py" in "python"\` → \`True\`: kya ye text ka tukda andar kahin hai? \`not in\` ulta. Keyword filters, spam check aur validation (email mein "@" hai?) ke liye.
- \`==\` aur \`!=\` bilkul exact compare karte hain, **case-sensitive**: \`"Delhi" == "delhi"\` \`False\` hai.
- \`<\` aur \`>\` **alphabetical** compare karte hain, character-by-character, character codes se. Saare capital letters saare small letters se **pehle** aate hain: \`"Zebra" < "apple"\` \`True\` hai. Digits letters se pehle. Jab case maayne na rakhe to \`.lower()\` versions compare karo.` },
    { title: { en: 'Searching and comparing', hi: 'Dhoondhna aur compare karna' },
      code: c`email = "asha@example.com"
print("@" in email, " " in email)
print("spam" not in "Win a free prize")

print("Delhi" == "delhi")
print("Delhi".lower() == "delhi")
print("apple" < "banana", "Zebra" < "apple")
print("10" < "9", 10 < 9)` },
    { how: { en: `- **Line 2** the email has an "@" (True) and no space (False): a tiny validation check.
- **Line 3** "spam" does not appear → True.
- **Lines 5–6** case matters; lowering one side fixes it.
- **Line 7** "a" comes before "b"; capital "Z" comes before small "a".
- **Line 8** as **text**, "10" < "9" because "1" comes before "9". As numbers, 10 < 9 is False. This is why numbers read from files or forms must be converted with \`int()\` before comparing.`,
      hi: `- **Line 2** email mein "@" hai (True) aur space nahi (False): chhota sa validation check.
- **Line 3** "spam" nahi hai → True.
- **Line 5–6** case maayne rakhta hai; ek taraf lower karne se theek.
- **Line 7** "a", "b" se pehle; capital "Z" small "a" se pehle.
- **Line 8** **text** ki tarah "10" < "9", kyunki "1", "9" se pehle aata hai. Numbers ki tarah 10 < 9 False. Isliye files ya forms se padhe numbers ko compare se pehle \`int()\` se badlo.` } },

    { h: { en: 'Strings are immutable', hi: 'Strings immutable hain' } },
    { en: `You can **read** any character with an index (\`s[0]\` is the first; full details in the next lesson), but you **cannot change** a character inside a string: \`s[0] = "J"\` raises a \`TypeError\`.

Every string method (\`upper\`, \`replace\`, \`strip\`...) **returns a new string** and leaves the original untouched. To "change" a variable, store the new string back: \`name = name.upper()\`. Forgetting this is the most common string bug.`,
      hi: `Index se koi bhi character **padh** sakte ho (\`s[0]\` pehla; poori detail agle lesson mein), par string ke andar character **badal nahi** sakte: \`s[0] = "J"\` \`TypeError\` deta hai.

Har string method (\`upper\`, \`replace\`, \`strip\`...) **nayi string lautata hai** aur original ko nahi chhoota. Variable ko "badalne" ke liye nayi string wapas rakho: \`name = name.upper()\`. Ye bhoolna sabse aam string bug hai.` },
    { title: { en: 'Methods return new strings', hi: 'Methods nayi string lautate hain' },
      code: c`name = "asha"
name.upper()
print(name)

name = name.upper()
print(name)

word = "Python"
word = "J" + word[1:]
print(word)` },
    { how: { en: `- **Lines 2–3** \`upper()\` made "ASHA" but nobody stored it, so \`name\` is still "asha".
- **Lines 5–6** storing the result back changes the variable → "ASHA".
- **Line 9** to replace the first letter, build a new string: "J" + everything from position 1 → "Jython".`,
      hi: `- **Line 2–3** \`upper()\` ne "ASHA" banaya par kisi ne rakha nahi, isliye \`name\` abhi bhi "asha" hai.
- **Line 5–6** result wapas rakhne se variable badalta hai → "ASHA".
- **Line 9** pehla letter badalne ke liye nayi string banao: "J" + position 1 se sab kuch → "Jython".` } },
    { run: false, title: { en: 'Error: changing a character', hi: 'Error: character badalna' },
      code: c`word = "Python"
word[0] = "J"
# TypeError: 'str' object does not support item assignment` },
    { tip: { en: `Strings of digits are still text: \`"5" + "5"\` is \`"55"\`, and \`"5" * 3\` is \`"555"\`. Convert with \`int()\` or \`float()\` to do maths. Going the other way, \`str(3.5)\` gives \`"3.5"\`.`,
      hi: `Digits wali strings bhi text hi hain: \`"5" + "5"\` \`"55"\` hai, aur \`"5" * 3\` \`"555"\`. Maths ke liye \`int()\` ya \`float()\` se badlo. Ulta, \`str(3.5)\` \`"3.5"\` deta hai.` } },

    { h: { en: 'Practice: quick check', hi: 'Practice: jaldi check' } },
    { quiz: [
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print(len("Hi there!"))', answer: '9', out: true, why: { en: 'Letters, the space and "!" all count.', hi: 'Letters, space aur "!" sab gine jaate hain.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print("ab" * 2 + "c")', options: ['ababc', 'abcabc', 'abab c', 'Error'], answer: 0, out: true, why: { en: '* happens first: "abab", then + "c".', hi: '* pehle: "abab", phir + "c".' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print("5" + "5")', answer: '55', out: true, why: { en: 'Both are strings, so + joins them.', hi: 'Dono strings hain, isliye + jodta hai.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: c`print(len("a\tb\n"))`, answer: '4', out: true, why: { en: '\\t and \\n are one character each.', hi: '\\t aur \\n ek-ek character hain.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: c`print(len(r"a\tb"))`, answer: '4', out: true, why: { en: 'In a raw string the backslash is an ordinary character.', hi: 'Raw string mein backslash aam character hai.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print("Cat" < "bat")', options: ['True', 'False'], answer: 0, out: true, why: { en: 'Capital letters come before small letters.', hi: 'Capital letters small letters se pehle aate hain.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print("ten" in "often", "Ten" in "often")', options: ['True True', 'True False', 'False False', 'False True'], answer: 1, out: true, why: { en: '"in" is case-sensitive.', hi: '"in" case-sensitive hai.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 's = "hello"\ns.upper()\nprint(s)', answer: 'hello', out: true, why: { en: 'The result of upper() was not stored.', hi: 'upper() ka result rakha nahi gaya.' } },
      { q: { en: 'Which lines raise an error? (choose all)', hi: 'Kaunsi lines error deti hain? (sab chuno)' }, options: ['"Age: " + 5', '"Age: " + str(5)', 's = "cat"; s[0] = "b"', 'f"Age: {5}"'], answer: [0, 2], why: { en: 'You cannot join str and int, and strings are immutable.', hi: 'str aur int nahi jud sakte, aur strings immutable hain.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print("" == "", len(""))', options: ['True 0', 'False 0', 'True 1', 'Error'], answer: 0, out: true, why: { en: 'Two empty strings are equal; length 0.', hi: 'Do empty strings barabar; length 0.' } },
      { q: { en: 'Which is the best way to write a regular-expression pattern or Windows path?', hi: 'Regular-expression pattern ya Windows path likhne ka sabse accha tareeka?' }, options: [{ en: 'a raw string r"..."', hi: 'raw string r"..."' }, { en: 'triple quotes', hi: 'triple quotes' }, { en: 'an f-string', hi: 'f-string' }], answer: 0, why: { en: 'Backslashes stay as they are.', hi: 'Backslash waise hi rehte hain.' } },
    ] },

    { h: { en: 'Practice: write the code', hi: 'Practice: code likho' } },
    { exercise: { task: { en: 'Print the sentence `It\'s Manish\'s "first" program` exactly (it has both kinds of quotes).', hi: '`It\'s Manish\'s "first" program` bilkul waise print karo (isme dono tarah ke quotes hain).' }, starter: '',
      expect: `It's Manish's "first" program`, solution: c`print("It's Manish's \"first\" program")` } },
    { exercise: { task: { en: 'With **one** `print()` call, print `Name` and `Marks` on the first line separated by a tab, and `Asha` and `91` on the second line separated by a tab.', hi: '**Ek** `print()` se pehli line mein `Name` aur `Marks` tab se alag, aur doosri line mein `Asha` aur `91` tab se alag print karo.' }, starter: '',
      test: c`import linecache
src = "".join(linecache.getlines("main.py"))
assert src.count("print") == 1, "Use exactly one print()"
assert rerun() == "Name\tMarks\nAsha\t91", "Use \\t for the tab and \\n for the new line"`, solution: c`print("Name\tMarks\nAsha\t91")` } },
    { exercise: { task: { en: 'Print the path `C:\\Users\\new\\table` exactly, using a raw string.', hi: 'Raw string se path `C:\\Users\\new\\table` bilkul waisa print karo.' }, starter: '',
      test: c`import linecache
src = "".join(linecache.getlines("main.py"))
assert 'r"' in src or "r'" in src, "Use a raw string: r\"...\""
assert rerun() == r"C:\Users\new\table"`, solution: c`print(r"C:\Users\new\table")` } },
    { exercise: { task: { en: 'Store a three-line address in `address` using triple quotes (line 1 `House 12`, line 2 `Gandhi Nagar`, line 3 `Varanasi`), then print it.', hi: 'Triple quotes se `address` mein teen line ka pata rakho (line 1 `House 12`, line 2 `Gandhi Nagar`, line 3 `Varanasi`), phir print karo.' }, starter: 'address = \n',
      test: c`import linecache
src = "".join(linecache.getlines("main.py"))
assert '"""' in src or "'''" in src, "Use triple quotes"
assert rerun() == "House 12\nGandhi Nagar\nVaranasi"`, solution: 'address = """House 12\nGandhi Nagar\nVaranasi"""\nprint(address)' } },
    { exercise: { task: { en: 'Join `first` and `last` with a space in between into `full`, then print `full` and its length.', hi: '`first` aur `last` ko beech mein space ke saath `full` mein jodo, phir `full` aur uski length print karo.' }, starter: 'first = "Manish"\nlast = "Maurya"\n',
      test: c`for f, l in [("Manish", "Maurya"), ("A", "B"), ("Asha", "Devi")]:
    full = f + " " + l
    assert rerun(first=f, last=l) == f"{full} {len(full)}"`, solution: 'first = "Manish"\nlast = "Maurya"\nfull = first + " " + last\nprint(full, len(full))' } },
    { exercise: { task: { en: 'Print `Score: ` followed by the number `score` using `+` (no comma, no f-string), e.g. `Score: 87`.', hi: '`+` se (comma ya f-string ke bina) `Score: ` ke baad number `score` print karo, jaise `Score: 87`.' }, starter: 'score = 87\nprint("Score: " + score)\n',
      test: c`import linecache
src = "".join(linecache.getlines("main.py"))
assert "+" in src and "f\"" not in src, "Join with + and str()"
for v in [87, 0, 100]:
    assert rerun(score=v) == f"Score: {v}"`, solution: 'score = 87\nprint("Score: " + str(score))' } },
    { exercise: { task: { en: 'Print a line of `n` stars, then the word `CodeSeekho`, then another line of `n` stars.', hi: '`n` stars ki line, phir `CodeSeekho`, phir `n` stars ki ek aur line print karo.' }, starter: 'n = 10\n',
      test: c`for v in [10, 3, 1]:
    assert rerun(n=v) == "*" * v + "\nCodeSeekho\n" + "*" * v`, solution: 'n = 10\nprint("*" * n)\nprint("CodeSeekho")\nprint("*" * n)' } },
    { exercise: { task: { en: 'Print `word` repeated `times` times, with **no** spaces between, e.g. `hahaha`.', hi: '`word` ko `times` baar bina space ke print karo, jaise `hahaha`.' }, starter: 'word = "ha"\ntimes = 3\n',
      test: c`for w, t in [("ha", 3), ("abc", 2), ("x", 0)]:
    assert rerun(word=w, times=t) == w * t`, solution: 'word = "ha"\ntimes = 3\nprint(word * times)' } },
    { exercise: { task: { en: 'Print `True` if `email` contains `@` **and** does not contain a space, otherwise `False`.', hi: 'Agar `email` mein `@` hai **aur** space nahi hai to `True`, warna `False` print karo.' }, starter: 'email = "asha@example.com"\n',
      test: c`for e in ["asha@example.com", "asha example.com", "a b@c.com", "asha.example.com", "@"]:
    want = str("@" in e and " " not in e)
    assert rerun(email=e) == want, f"For {e!r} print {want}"`, solution: 'email = "asha@example.com"\nprint("@" in email and " " not in email)' } },
    { exercise: { task: { en: 'Print `True` if the two city names `a` and `b` are the same, **ignoring capital letters**, otherwise `False`.', hi: 'Agar do shehron ke naam `a` aur `b` same hain, **capital letters ko ignore karke**, to `True`, warna `False`.' }, starter: 'a = "Delhi"\nb = "DELHI"\n',
      test: c`for a, b in [("Delhi", "DELHI"), ("Pune", "pune"), ("Agra", "Agartala"), ("goa", "Goa")]:
    want = str(a.lower() == b.lower())
    assert rerun(a=a, b=b) == want, f"For {a!r}, {b!r} print {want}"`, solution: 'a = "Delhi"\nb = "DELHI"\nprint(a.lower() == b.lower())' } },
    { exercise: { task: { en: 'Print whichever of `a` and `b` comes first in dictionary order (as Python compares strings).', hi: '`a` aur `b` mein jo dictionary order mein pehle aaye (jaise Python strings compare karta hai), wo print karo.' }, starter: 'a = "mango"\nb = "apple"\n',
      test: c`for a, b in [("mango", "apple"), ("apple", "mango"), ("Zoo", "ant"), ("cat", "cat")]:
    assert rerun(a=a, b=b) == min(a, b)`, solution: 'a = "mango"\nb = "apple"\nprint(min(a, b))' } },
    { exercise: { task: { en: '`name` has a typo in the first letter. Without changing the rest, store a new string in `fixed` that starts with `M` followed by everything after the first character, and print it.', hi: '`name` ke pehle letter mein galti hai. Baaki badle bina `fixed` mein nayi string rakho jo `M` se shuru ho aur pehle character ke baad ka sab kuch ho, phir print karo.' }, starter: 'name = "Nanish"\n',
      test: c`for v in ["Nanish", "xyz", "a"]:
    assert rerun(name=v) == "M" + v[1:]`, solution: 'name = "Nanish"\nfixed = "M" + name[1:]\nprint(fixed)' } },
    { exercise: { task: { en: 'Fix the bug: the program should print the name in capitals, but it prints it unchanged.', hi: 'Bug theek karo: program ko naam capitals mein print karna chahiye, par wo bina badle print karta hai.' }, starter: 'name = "asha"\nname.upper()\nprint(name)\n',
      test: c`for v in ["asha", "Ravi"]:
    assert rerun(name=v) == v.upper()`, solution: 'name = "asha"\nname = name.upper()\nprint(name)' } },
    { exercise: { task: { en: '`a` and `b` are numbers stored as **text**. Print their sum as a number (e.g. `"12"` and `"30"` → `42`).', hi: '`a` aur `b` **text** mein rakhe numbers hain. Unka jod number ki tarah print karo (jaise `"12"` aur `"30"` → `42`).' }, starter: 'a = "12"\nb = "30"\nprint(a + b)\n',
      test: c`for a, b in [("12", "30"), ("0", "7"), ("100", "-1")]:
    assert rerun(a=a, b=b) == str(int(a) + int(b))`, solution: 'a = "12"\nb = "30"\nprint(int(a) + int(b))' } },
    { exercise: { task: { en: 'Read a name with `input()` and print `Hello, <name>! Your name has N letters.` (count every character).', hi: '`input()` se naam lo aur `Hello, <name>! Your name has N letters.` print karo (har character gino).' }, starter: 'name = input()\n', stdin: 'Asha',
      test: c`for v in ["Asha", "Manish", "Al"]:
    assert rerun(_input=[v]) == f"Hello, {v}! Your name has {len(v)} letters."`, solution: 'name = input()\nprint(f"Hello, {name}! Your name has {len(name)} letters.")' } },
    { exercise: { task: { en: 'Build a simple banner: print `title` with `=` signs above and below, exactly as long as the title.', hi: 'Saada banner banao: `title` ke upar aur neeche utne hi `=` print karo jitni title lambi hai.' }, starter: 'title = "Python Basics"\n',
      test: c`for v in ["Python Basics", "Hi", "CodeSeekho course"]:
    line = "=" * len(v)
    assert rerun(title=v) == f"{line}\n{v}\n{line}"`, solution: 'title = "Python Basics"\nprint("=" * len(title))\nprint(title)\nprint("=" * len(title))' } },
    { exercise: { task: { en: 'A tweet may have at most 280 characters. Print `Fits: True` or `Fits: False` on the first line, and `Left: N` on the second, where N = 280 minus the length (negative when it is too long).', hi: 'Tweet mein zyada se zyada 280 characters ho sakte hain. Pehli line mein `Fits: True` ya `Fits: False`, aur doosri mein `Left: N` print karo, jahan N = 280 minus length (zyada lamba ho to negative).' }, starter: 'tweet = "Learning Python on CodeSeekho!"\n',
      test: c`for v in ["Learning Python on CodeSeekho!", "a" * 280, "b" * 281, "c" * 300]:
    want = f"Fits: {len(v) <= 280}\nLeft: {280 - len(v)}"
    assert rerun(tweet=v) == want, f"For a tweet of {len(v)} characters print {want!r}"`, solution: 'tweet = "Learning Python on CodeSeekho!"\nprint("Fits:", len(tweet) <= 280)\nprint("Left:", 280 - len(tweet))' } },
  ],
};
