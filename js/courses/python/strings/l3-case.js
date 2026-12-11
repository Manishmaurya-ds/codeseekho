// Python › Working with text › 3. Changing case. Original lesson written for CodeSeekho.
const c = String.raw;

export default {
  id: 'string-case',
  title: { en: 'Changing case: upper, lower, title and more', hi: 'Case badalna: upper, lower, title aur aur bhi' },
  blocks: [
    { en: `A **method** is a function that belongs to a value. You call it with a dot: \`text.upper()\`. Strings have about 45 methods; this lesson covers the six that change **letter case**:

| Method | What it does | \`"hello wORLD".method()\` |
|---|---|---|
| \`upper()\` | every letter to CAPITAL | \`HELLO WORLD\` |
| \`lower()\` | every letter to small | \`hello world\` |
| \`title()\` | first letter of **each word** capital, rest small | \`Hello World\` |
| \`capitalize()\` | first letter of the **whole string** capital, rest small | \`Hello world\` |
| \`swapcase()\` | capitals ↔ small | \`HELLO World\` |
| \`casefold()\` | like \`lower()\` but stronger, for comparing | \`hello world\` |

All of them **return a new string**; the original is unchanged. Characters that are not letters (digits, spaces, Hindi text, emoji) stay the same.

**Where they're used:** making searches case-insensitive (a user types "DELHI", "delhi" or "Delhi"), cleaning names in data before analysis (so "asha", "ASHA" and "Asha" count as the same person), normalising text before an NLP model sees it, and formatting names and headings for display.`,
      hi: `**Method** ek function hai jo kisi value ka hota hai. Dot se call karte hain: \`text.upper()\`. Strings ke lagbhag 45 methods hain; ye lesson un chhah ke baare mein hai jo **letter case** badalte hain:

| Method | Kya karta hai | \`"hello wORLD".method()\` |
|---|---|---|
| \`upper()\` | har letter CAPITAL | \`HELLO WORLD\` |
| \`lower()\` | har letter small | \`hello world\` |
| \`title()\` | **har shabd** ka pehla letter capital, baaki small | \`Hello World\` |
| \`capitalize()\` | **poori string** ka pehla letter capital, baaki small | \`Hello world\` |
| \`swapcase()\` | capital ↔ small | \`HELLO World\` |
| \`casefold()\` | \`lower()\` jaisa par zyada mazboot, compare ke liye | \`hello world\` |

Sab **nayi string lautate hain**; original nahi badalta. Jo letters nahi hain (digits, spaces, Hindi text, emoji) wo waise hi rehte hain.

**Kahan use hote hain:** search ko case-insensitive banana (user "DELHI", "delhi" ya "Delhi" type kare), analysis se pehle data mein naam saaf karna (taaki "asha", "ASHA" aur "Asha" ek hi insaan gine jaayein), NLP model ko dene se pehle text normalise karna, aur naam aur headings dikhane ke liye format karna.` },

    { h: { en: 'upper() and lower()', hi: 'upper() aur lower()' } },
    { title: { en: 'The two most used case methods', hi: 'Sabse zyada use hone wale do case methods' },
      code: c`city = "Varanasi"
print(city.upper())
print(city.lower())
print(city)

code = "ab12-xy"
print(code.upper())

answer = "YES"
print(answer.lower() == "yes")
print("नमस्ते Python 3".upper())` },
    { how: { en: `- **Lines 2–3** VARANASI and varanasi.
- **Line 4** the original is still "Varanasi": the methods returned new strings.
- **Line 7** digits and "-" don't change → AB12-XY. Coupon codes and PNR numbers are often upper-cased like this before checking.
- **Line 10** the classic pattern: lower-case the user's answer, then compare with a lower-case word. "YES", "Yes" and "yes" all pass.
- **Line 11** Hindi has no capitals, so it stays the same → नमस्ते PYTHON 3.`,
      hi: `- **Line 2–3** VARANASI aur varanasi.
- **Line 4** original abhi bhi "Varanasi": methods ne nayi strings lautaayi.
- **Line 7** digits aur "-" nahi badalte → AB12-XY. Coupon codes aur PNR numbers check karne se pehle aksar aise upper kiye jaate hain.
- **Line 10** classic pattern: user ka jawab lower karo, phir lower shabd se compare. "YES", "Yes" aur "yes" sab pass.
- **Line 11** Hindi mein capitals nahi hote, isliye wahi rehta hai → नमस्ते PYTHON 3.` } },

    { h: { en: 'title() and capitalize()', hi: 'title() aur capitalize()' } },
    { en: `- \`title()\` capitalises the first letter of **every word** and makes the other letters small. Good for names and headings.
- \`capitalize()\` capitalises only the **first character of the whole string**; everything else becomes small. Good for sentences.

**Watch out:** \`title()\` treats any non-letter as a word boundary, so \`"don't".title()\` gives \`"Don'T"\` and \`"python3x".title()\` gives \`"Python3X"\`. Also, \`capitalize()\` does nothing visible if the string starts with a space or a digit.`,
      hi: `- \`title()\` **har shabd** ka pehla letter capital aur baaki small karta hai. Naam aur headings ke liye accha.
- \`capitalize()\` sirf **poori string ka pehla character** capital karta hai; baaki sab small. Sentences ke liye accha.

**Dhyaan do:** \`title()\` kisi bhi non-letter ko shabd ki seema maanta hai, isliye \`"don't".title()\` \`"Don'T"\` deta hai aur \`"python3x".title()\` \`"Python3X"\`. Aur agar string space ya digit se shuru ho to \`capitalize()\` kuch badalta hua nahi dikhta.` },
    { title: { en: 'Names and sentences', hi: 'Naam aur sentences' },
      code: c`name = "manish KUMAR maurya"
print(name.title())
print(name.capitalize())

sentence = "pYTHON is FUN."
print(sentence.capitalize())

print("don't stop".title())
print("python3x".title())
print(" hello".capitalize())` },
    { how: { en: `- **Line 2** each word gets a capital first letter → Manish Kumar Maurya.
- **Line 3** only the very first letter → Manish kumar maurya.
- **Line 6** a messy sentence becomes "Python is fun."
- **Lines 8–9** the surprises: after the apostrophe and after the digit, title() starts a "new word" → Don'T Stop, Python3X.
- **Line 10** the first character is a space, so nothing looks capitalised → " hello". Strip spaces first (next lessons).`,
      hi: `- **Line 2** har shabd ka pehla letter capital → Manish Kumar Maurya.
- **Line 3** sirf sabse pehla letter → Manish kumar maurya.
- **Line 6** bikhra sentence "Python is fun." ban jaata hai.
- **Line 8–9** surprises: apostrophe aur digit ke baad title() "naya shabd" shuru karta hai → Don'T Stop, Python3X.
- **Line 10** pehla character space hai, isliye kuch capital nahi dikhta → " hello". Pehle spaces hatao (agle lessons).` } },

    { h: { en: 'swapcase() and casefold()', hi: 'swapcase() aur casefold()' } },
    { en: `- \`swapcase()\` flips every letter: capitals become small and small become capitals. Rarely needed in real apps, but common in puzzles ("toggle the case").
- \`casefold()\` is a more aggressive \`lower()\` designed for **caseless comparison**. For English text they give the same result. The difference shows up in some other languages: the German letter "ß" stays "ß" with \`lower()\` but becomes "ss" with \`casefold()\`, so "STRASSE" and "straße" match. When you compare user text from around the world, \`casefold()\` is the safest choice.`,
      hi: `- \`swapcase()\` har letter palat deta hai: capital small aur small capital. Asli apps mein kam, par puzzles mein aam ("case toggle karo").
- \`casefold()\` zyada mazboot \`lower()\` hai, **bina case ke compare** ke liye bana. English mein dono same result dete hain. Farak kuch doosri bhashaon mein dikhta hai: German letter "ß" \`lower()\` se "ß" hi rehta hai par \`casefold()\` se "ss" ban jaata hai, isliye "STRASSE" aur "straße" match hote hain. Duniya bhar ke users ka text compare karna ho to \`casefold()\` sabse surakshit hai.` },
    { title: { en: 'Flipping and caseless comparison', hi: 'Palatna aur bina case compare' },
      code: c`print("Hello World".swapcase())
print("pYTHON".swapcase())

a = "STRASSE"
b = "straße"
print(a.lower() == b.lower())
print(a.casefold() == b.casefold())
print("Python".casefold())` },
    { how: { en: `- **Line 1** hELLO wORLD. **Line 2** fixes text typed with Caps Lock on → Python.
- **Line 6** lower() keeps ß, so the two spellings don't match → False.
- **Line 7** casefold() turns ß into ss → True.
- **Line 8** for normal English, casefold() is the same as lower() → python.`,
      hi: `- **Line 1** hELLO wORLD. **Line 2** Caps Lock on karke type kiya text theek → Python.
- **Line 6** lower() ß rakhta hai, isliye dono spellings match nahi → False.
- **Line 7** casefold() ß ko ss banata hai → True.
- **Line 8** aam English ke liye casefold() lower() jaisa hi → python.` } },

    { h: { en: 'Chaining methods', hi: 'Methods ko chain karna' } },
    { en: `Because each method returns a string, you can call another method on the result straight away: \`text.strip().lower()\`. Python runs them **left to right**. You can also mix methods with indexing and slicing: \`name[0].upper()\`, \`name.upper()[:3]\`.`,
      hi: `Kyunki har method string lautata hai, result par turant doosra method call kar sakte ho: \`text.strip().lower()\`. Python inhe **baayein se daayein** chalata hai. Methods ko indexing aur slicing ke saath bhi mila sakte ho: \`name[0].upper()\`, \`name.upper()[:3]\`.` },
    { title: { en: 'Methods one after another', hi: 'Ek ke baad ek methods' },
      code: c`raw = "   aShA dEVI  "
clean = raw.strip().title()
print("[" + clean + "]")

city = "mumbai"
print(city[0].upper() + city[1:])
print(city.upper()[:3])

word = "Python"
print(word[:3].upper() + word[3:].lower())` },
    { how: { en: `- **Line 2** first \`strip()\` removes outer spaces, then \`title()\` fixes the case → [Asha Devi].
- **Line 6** upper-case only the first letter and keep the rest as it is → Mumbai. (Unlike capitalize(), this does not lower the rest.)
- **Line 7** a 3-letter city code: MUM.
- **Line 10** first half capitals, second half small → PYThon.`,
      hi: `- **Line 2** pehle \`strip()\` bahar ke spaces hatata hai, phir \`title()\` case theek → [Asha Devi].
- **Line 6** sirf pehla letter capital aur baaki waisa hi → Mumbai. (capitalize() ke ulat, ye baaki ko small nahi karta.)
- **Line 7** 3-letter city code: MUM.
- **Line 10** pehla aadha capital, doosra small → PYThon.` } },
    { tip: { en: `There are matching **check** methods: \`isupper()\`, \`islower()\`, \`istitle()\` return True/False. They have their own lesson later in this section.`,
      hi: `Inke matching **check** methods bhi hain: \`isupper()\`, \`islower()\`, \`istitle()\` True/False lautate hain. Inka alag lesson isi section mein aage hai.` } },
    { warn: { en: `Methods need the brackets: \`name.upper\` (without \`()\`) does not call the method; printing it shows something like \`<built-in method upper of str object>\`.`,
      hi: `Methods ko brackets chahiye: \`name.upper\` (\`()\` ke bina) method call nahi karta; print karne par \`<built-in method upper of str object>\` jaisa kuch dikhta hai.` } },

    { h: { en: 'Practice: quick check', hi: 'Practice: jaldi check' } },
    { quiz: [
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print("hello world".title())', answer: 'Hello World', out: true, why: { en: 'Every word gets a capital first letter.', hi: 'Har shabd ka pehla letter capital.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print("hello WORLD".capitalize())', options: ['Hello world', 'Hello WORLD', 'Hello World', 'HELLO WORLD'], answer: 0, out: true, why: { en: 'capitalize() also lowers everything after the first letter.', hi: 'capitalize() pehle letter ke baad sab small kar deta hai.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print("PyThOn".swapcase())', answer: 'pYtHoN', out: true, why: { en: 'Each letter flips.', hi: 'Har letter palat jaata hai.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print("ab-12 cd".upper())', answer: 'AB-12 CD', out: true, why: { en: 'Only letters change.', hi: 'Sirf letters badalte hain.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 's = "Asha"\ns.lower()\nprint(s)', answer: 'Asha', out: true, why: { en: 'The new string was not stored.', hi: 'Nayi string rakhi nahi gayi.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print("it\'s ok".title())', options: ["It's Ok", "It'S Ok", "It's ok", "IT'S OK"], answer: 1, out: true, why: { en: 'title() starts a new word after the apostrophe.', hi: 'title() apostrophe ke baad naya shabd shuru karta hai.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print("Yes".lower() == "YES".lower())', options: ['True', 'False'], answer: 0, out: true, why: { en: 'Both become "yes".', hi: 'Dono "yes" ban jaate hain.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print("  hi".capitalize())', options: ['"  Hi"', '"  hi"', '"Hi"', 'Error'], answer: 1, why: { en: 'The first character is a space, so nothing becomes a capital.', hi: 'Pehla character space hai, isliye kuch capital nahi hota.' } },
      { q: { en: 'Which method is best for comparing text in any language without caring about case?', hi: 'Kisi bhi bhasha ka text bina case ki parwah kiye compare karne ke liye sabse accha method?' }, options: ['lower()', 'casefold()', 'title()', 'swapcase()'], answer: 1, why: { en: 'casefold() also handles special letters like ß.', hi: 'casefold() ß jaise khaas letters bhi sambhalta hai.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'w = "python"\nprint(w[0].upper() + w[1:])', answer: 'Python', out: true, why: { en: 'Upper-case the first character, keep the rest.', hi: 'Pehla character capital, baaki waisa.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print("Hello".upper().lower().title())', answer: 'Hello', out: true, why: { en: 'HELLO → hello → Hello, left to right.', hi: 'HELLO → hello → Hello, baayein se daayein.' } },
    ] },

    { h: { en: 'Practice: write the code', hi: 'Practice: code likho' } },
    { exercise: { task: { en: 'Print `city` in capital letters, then in small letters on the next line.', hi: '`city` ko capital letters mein, phir agli line mein small letters mein print karo.' }, starter: 'city = "Lucknow"\n',
      test: c`for v in ["Lucknow", "goa", "NEW DELHI"]:
    assert rerun(city=v) == f"{v.upper()}\n{v.lower()}"`, solution: 'city = "Lucknow"\nprint(city.upper())\nprint(city.lower())' } },
    { exercise: { task: { en: 'Print the full name in proper title case (each word with a capital first letter).', hi: 'Poora naam sahi title case mein print karo (har shabd ka pehla letter capital).' }, starter: 'name = "aSHA kumari DEVI"\n',
      test: c`for v in ["aSHA kumari DEVI", "ravi", "SUNITA SHARMA"]:
    assert rerun(name=v) == v.title()`, solution: 'name = "aSHA kumari DEVI"\nprint(name.title())' } },
    { exercise: { task: { en: 'Turn the messy sentence into a proper one: first letter capital, the rest small.', hi: 'Bikhre sentence ko sahi banao: pehla letter capital, baaki small.' }, starter: 'msg = "tHANK yOU FOR VISITING."\n',
      test: c`for v in ["tHANK yOU FOR VISITING.", "hello", "PYTHON ROCKS"]:
    assert rerun(msg=v) == v.capitalize()`, solution: 'msg = "tHANK yOU FOR VISITING."\nprint(msg.capitalize())' } },
    { exercise: { task: { en: 'Someone typed with Caps Lock on. Fix `text` by flipping the case of every letter and print it.', hi: 'Kisi ne Caps Lock on karke type kiya. Har letter ka case palat kar `text` theek karo aur print karo.' }, starter: 'text = "hELLO, mY NAME IS aSHA"\n',
      test: c`for v in ["hELLO, mY NAME IS aSHA", "pYTHON"]:
    assert rerun(text=v) == v.swapcase()`, solution: 'text = "hELLO, mY NAME IS aSHA"\nprint(text.swapcase())' } },
    { exercise: { task: { en: 'Print `True` if the user\'s `answer` means yes (`yes` in any mix of capitals), otherwise `False`.', hi: 'Agar user ka `answer` yes hai (kisi bhi capital mix mein) to `True`, warna `False`.' }, starter: 'answer = "YeS"\n',
      test: c`for v in ["YeS", "yes", "YES", "no", "yess"]:
    assert rerun(answer=v) == str(v.lower() == "yes"), f"For {v!r}"`, solution: 'answer = "YeS"\nprint(answer.lower() == "yes")' } },
    { exercise: { task: { en: 'Upper-case **only the first letter** of `word` and keep the rest exactly as it is (`iPhone` → `IPhone`, `mumbai` → `Mumbai`).', hi: '`word` ka **sirf pehla letter** capital karo aur baaki bilkul waisa rakho (`iPhone` → `IPhone`, `mumbai` → `Mumbai`).' }, starter: 'word = "mumbai"\n',
      test: c`for v in ["mumbai", "iPhone", "eBay", "x"]:
    assert rerun(word=v) == v[0].upper() + v[1:], f"For {v!r}"`, solution: 'word = "mumbai"\nprint(word[0].upper() + word[1:])' } },
    { exercise: { task: { en: 'Make a 3-letter capital code from the first 3 letters of `city` (`Bengaluru` → `BEN`).', hi: '`city` ke pehle 3 letters se 3-letter capital code banao (`Bengaluru` → `BEN`).' }, starter: 'city = "Bengaluru"\n',
      test: c`for v in ["Bengaluru", "pune", "kOLKATA"]:
    assert rerun(city=v) == v[:3].upper()`, solution: 'city = "Bengaluru"\nprint(city[:3].upper())' } },
    { exercise: { task: { en: 'Make a username: the first name in small letters + the first letter of the surname in small letters (`Manish`, `Maurya` → `manishm`).', hi: 'Username banao: pehla naam small letters mein + surname ka pehla letter small mein (`Manish`, `Maurya` → `manishm`).' }, starter: 'first = "Manish"\nlast = "Maurya"\n',
      test: c`for f, l in [("Manish", "Maurya"), ("ASHA", "DEVI"), ("Ravi", "kumar")]:
    assert rerun(first=f, last=l) == f.lower() + l[0].lower()`, solution: 'first = "Manish"\nlast = "Maurya"\nprint(first.lower() + last[0].lower())' } },
    { exercise: { task: { en: 'Print the initials of the two-word name in capitals with no dots (`asha devi` → `AD`). The words are separated by one space at position `gap`.', hi: 'Do shabd wale naam ke initials capitals mein bina dots print karo (`asha devi` → `AD`). Shabd position `gap` par ek space se alag hain.' }, starter: 'name = "asha devi"\ngap = 4\n',
      test: c`for n, g in [("asha devi", 4), ("ravi kumar", 4), ("al b", 2)]:
    assert rerun(name=n, gap=g) == (n[0] + n[g + 1]).upper()`, solution: 'name = "asha devi"\ngap = 4\nprint((name[0] + name[gap + 1]).upper())' } },
    { exercise: { task: { en: 'Print `True` if the two words are equal ignoring case, using `casefold()`.', hi: '`casefold()` se do shabd case ignore karke barabar hain to `True` print karo.' }, starter: 'a = "STRASSE"\nb = "straße"\n',
      test: c`import linecache
assert "casefold" in "".join(linecache.getlines("main.py")), "Use casefold()"
for a, b in [("STRASSE", "straße"), ("Python", "PYTHON"), ("a", "b")]:
    assert rerun(a=a, b=b) == str(a.casefold() == b.casefold())`, solution: 'a = "STRASSE"\nb = "straße"\nprint(a.casefold() == b.casefold())' } },
    { exercise: { task: { en: 'Print `word` with its first half in capitals and second half in small letters. The first half is `len(word) // 2` characters (`Python` → `PYThon`).', hi: '`word` ka pehla aadha capitals mein aur doosra aadha small mein print karo. Pehla aadha `len(word) // 2` characters (`Python` → `PYThon`).' }, starter: 'word = "Python"\n',
      test: c`for v in ["Python", "abcde", "HELLOworld"]:
    h = len(v) // 2
    assert rerun(word=v) == v[:h].upper() + v[h:].lower()`, solution: 'word = "Python"\nh = len(word) // 2\nprint(word[:h].upper() + word[h:].lower())' } },
    { exercise: { task: { en: 'Clean the name: remove the spaces at both ends with `strip()` and then put it in title case. Print it between square brackets, like `[Asha Devi]`.', hi: 'Naam saaf karo: `strip()` se dono taraf ke spaces hatao phir title case karo. Square brackets ke beech print karo, jaise `[Asha Devi]`.' }, starter: 'raw = "   aShA dEVI  "\n',
      test: c`for v in ["   aShA dEVI  ", "ravi", "  MANISH maurya"]:
    assert rerun(raw=v) == "[" + v.strip().title() + "]"`, solution: 'raw = "   aShA dEVI  "\nprint("[" + raw.strip().title() + "]")' } },
    { exercise: { task: { en: 'Print `True` if `text` contains the word `python` in any case (e.g. `I love PYTHON` → True).', hi: 'Agar `text` mein `python` kisi bhi case mein hai to `True` print karo (jaise `I love PYTHON` → True).' }, starter: 'text = "I love PYTHON"\n',
      test: c`for v in ["I love PYTHON", "python!", "Java only", "PyThOn 3"]:
    assert rerun(text=v) == str("python" in v.lower()), f"For {v!r}"`, solution: 'text = "I love PYTHON"\nprint("python" in text.lower())' } },
    { exercise: { task: { en: 'A PNR is case-insensitive. Print `True` if `typed` matches `saved` after making both capitals.', hi: 'PNR case-insensitive hai. Dono ko capital karke `typed`, `saved` se match kare to `True` print karo.' }, starter: 'saved = "AB12CD"\ntyped = "ab12cd"\n',
      test: c`for s, t in [("AB12CD", "ab12cd"), ("AB12CD", "AB12CE"), ("x9", "X9")]:
    assert rerun(saved=s, typed=t) == str(s.upper() == t.upper())`, solution: 'saved = "AB12CD"\ntyped = "ab12cd"\nprint(saved.upper() == typed.upper())' } },
    { exercise: { task: { en: 'Print the **last** letter of `word` in capitals followed by the rest of the word in small letters, without the last letter (`python` → `Npytho`).', hi: '`word` ka **aakhri** letter capital, phir aakhri letter ke bina baaki shabd small letters mein print karo (`python` → `Npytho`).' }, starter: 'word = "python"\n',
      test: c`for v in ["python", "HELLO", "ab"]:
    assert rerun(word=v) == v[-1].upper() + v[:-1].lower()`, solution: 'word = "python"\nprint(word[-1].upper() + word[:-1].lower())' } },
    { exercise: { task: { en: 'Read a name with `input()` and print `Welcome, NAME!` with the name in title case.', hi: '`input()` se naam lo aur naam ko title case mein karke `Welcome, NAME!` print karo.' }, starter: 'name = input()\n', stdin: 'aSHA dEVI',
      test: c`for v in ["aSHA dEVI", "ravi", "MANISH MAURYA"]:
    assert rerun(_input=[v]) == f"Welcome, {v.title()}!"`, solution: 'name = input()\nprint(f"Welcome, {name.title()}!")' } },
  ],
};
