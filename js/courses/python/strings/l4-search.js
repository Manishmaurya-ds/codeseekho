// Python › Working with text › 4. Searching inside strings. Original lesson written for CodeSeekho.
const c = String.raw;

export default {
  id: 'string-search',
  title: { en: 'Searching: find, index, count, startswith, endswith', hi: 'Dhoondhna: find, index, count, startswith, endswith' },
  blocks: [
    { en: `Very often you need to ask questions about text: *Is this word in the message? Where is it? How many times does it appear? Does the file name end with ".csv"? Does the URL start with "https"?* Python has a method for each question:

| Method | Answers | Returns when not found |
|---|---|---|
| \`sub in s\` | is it there? | \`False\` |
| \`s.find(sub)\` | the **first** position | \`-1\` |
| \`s.rfind(sub)\` | the **last** position | \`-1\` |
| \`s.index(sub)\` | the first position | raises **ValueError** |
| \`s.rindex(sub)\` | the last position | raises **ValueError** |
| \`s.count(sub)\` | how many times (non-overlapping) | \`0\` |
| \`s.startswith(x)\` | does it begin with x? | \`False\` |
| \`s.endswith(x)\` | does it end with x? | \`False\` |

All of these are **case-sensitive**. Lower-case both sides first when case shouldn't matter.

**Where they're used:** keyword search and spam filters, picking out parts of emails and URLs, checking file types before reading them, log analysis ("how many ERROR lines?"), and counting words or characters in NLP.`,
      hi: `Aksar text ke baare mein sawaal poochhne padte hain: *Kya ye shabd message mein hai? Kahan hai? Kitni baar aata hai? Kya file ka naam ".csv" par khatam hota hai? Kya URL "https" se shuru hota hai?* Python mein har sawaal ke liye method hai:

| Method | Jawab | Na mile to lautata hai |
|---|---|---|
| \`sub in s\` | hai ya nahi? | \`False\` |
| \`s.find(sub)\` | **pehli** position | \`-1\` |
| \`s.rfind(sub)\` | **aakhri** position | \`-1\` |
| \`s.index(sub)\` | pehli position | **ValueError** deta hai |
| \`s.rindex(sub)\` | aakhri position | **ValueError** deta hai |
| \`s.count(sub)\` | kitni baar (overlap ke bina) | \`0\` |
| \`s.startswith(x)\` | kya x se shuru hota hai? | \`False\` |
| \`s.endswith(x)\` | kya x par khatam hota hai? | \`False\` |

Ye sab **case-sensitive** hain. Jab case maayne na rakhe to pehle dono taraf lower karo.

**Kahan use hote hain:** keyword search aur spam filters, emails aur URLs ke hisse nikaalna, file padhne se pehle uska type check karna, log analysis ("kitni ERROR lines?"), aur NLP mein shabd ya characters ginna.` },

    { h: { en: 'find() and rfind()', hi: 'find() aur rfind()' } },
    { en: `\`s.find(sub)\` returns the index where \`sub\` **first** starts, or **-1** if it isn't there. \`rfind\` searches from the right and returns the **last** start.

Both accept optional \`start\` and \`end\` positions: \`s.find(sub, start)\` begins looking at \`start\`; \`s.find(sub, start, end)\` looks only in \`s[start:end]\`. The result is still an index in the **whole** string.`,
      hi: `\`s.find(sub)\` wo index lautata hai jahan \`sub\` **pehli baar** shuru hota hai, ya na ho to **-1**. \`rfind\` daayein se dhoondhta hai aur **aakhri** shuruaat lautata hai.

Dono optional \`start\` aur \`end\` lete hain: \`s.find(sub, start)\` \`start\` se dhoondhna shuru karta hai; \`s.find(sub, start, end)\` sirf \`s[start:end]\` mein dhoondhta hai. Result phir bhi **poori** string ka index hota hai.` },
    { title: { en: 'Finding positions', hi: 'Positions dhoondhna' },
      code: c`s = "banana"
print(s.find("a"), s.rfind("a"))
print(s.find("na"), s.rfind("na"))
print(s.find("x"))
print(s.find("a", 2), s.find("a", 2, 3))

email = "asha.devi@example.com"
at = email.find("@")
print("User:", email[:at])
print("Domain:", email[at + 1:])` },
    { how: { en: `- **Line 2** the first "a" is at 1, the last at 5.
- **Line 3** "na" first starts at 2, last at 4.
- **Line 4** not found → -1 (no error).
- **Line 5** starting the search at 2 finds the "a" at 3; searching only s[2:3] ("n") finds nothing → -1.
- **Lines 8–10** the classic use: find the "@" (at 9), then slice before it for the user name and after it for the domain.`,
      hi: `- **Line 2** pehla "a" 1 par, aakhri 5 par.
- **Line 3** "na" pehli baar 2 par, aakhri baar 4 par shuru hota hai.
- **Line 4** nahi mila → -1 (error nahi).
- **Line 5** 2 se dhoondhne par 3 wala "a" milta hai; sirf s[2:3] ("n") mein kuch nahi → -1.
- **Line 8–10** classic use: "@" dhoondho (9 par), phir uske pehle slice se user naam aur baad se domain.` } },
    { title: { en: 'File extensions and the last word', hi: 'File extensions aur aakhri shabd' },
      code: c`file = "report.final.v2.csv"
dot = file.rfind(".")
print("Extension:", file[dot + 1:])
print("Name:", file[:dot])

path = "home/asha/photos/goa.jpg"
print(path[path.rfind("/") + 1:])

sentence = "Python is easy to learn"
print(sentence[sentence.rfind(" ") + 1:])` },
    { how: { en: `- **Line 2** a file name can have several dots; the extension comes after the **last** one, so use rfind → 15.
- **Lines 3–4** csv and report.final.v2.
- **Line 7** the file name is after the last "/" → goa.jpg.
- **Line 10** the last word comes after the last space → learn.`,
      hi: `- **Line 2** file naam mein kai dots ho sakte hain; extension **aakhri** dot ke baad aata hai, isliye rfind → 15.
- **Line 3–4** csv aur report.final.v2.
- **Line 7** file ka naam aakhri "/" ke baad hai → goa.jpg.
- **Line 10** aakhri shabd aakhri space ke baad aata hai → learn.` } },

    { h: { en: 'index() and rindex()', hi: 'index() aur rindex()' } },
    { en: `\`index\` and \`rindex\` work exactly like \`find\` and \`rfind\`, except when the text is **missing**: they raise a \`ValueError\` instead of returning -1.

Which to use? Use \`find\` when "not found" is a normal situation you will check for. Use \`index\` when the text **must** be there, so a missing value is a real bug that should stop the program loudly instead of silently giving -1 (slicing with -1 gives wrong results without any error!).`,
      hi: `\`index\` aur \`rindex\` bilkul \`find\` aur \`rfind\` jaise kaam karte hain, sirf jab text **na ho**: -1 lautane ki jagah \`ValueError\` dete hain.

Kaunsa use karein? Jab "nahi mila" ek normal sthiti ho jise aap check karoge, tab \`find\`. Jab text **hona hi chahiye**, tab \`index\`, taaki missing value asli bug ki tarah program ko zor se roke, chupchaap -1 dene ki jagah (-1 se slicing bina kisi error ke galat result deti hai!).` },
    { title: { en: 'index() and the silent -1 problem', hi: 'index() aur chupchaap -1 wali dikkat' },
      code: c`s = "data-science"
print(s.index("-"), s.rindex("e"))

bad = "no at sign here"
at = bad.find("@")
print(at, "->", bad[at + 1:])` },
    { how: { en: `- **Line 2** "-" is at 4, the last "e" at 11.
- **Lines 4–6** find returns -1, so \`bad[at + 1:]\` becomes \`bad[0:]\`: the whole string. No error, just a wrong answer. With \`index\`, you'd get a clear ValueError instead.`,
      hi: `- **Line 2** "-" 4 par, aakhri "e" 11 par.
- **Line 4–6** find -1 lautata hai, isliye \`bad[at + 1:]\` \`bad[0:]\` ban jaata hai: poori string. Koi error nahi, bas galat jawab. \`index\` se saaf ValueError milta.` } },
    { run: false, title: { en: 'Error: index() when the text is missing', hi: 'Error: text na ho to index()' },
      code: c`s = "banana"
print(s.index("x"))
# ValueError: substring not found` },

    { h: { en: 'count()', hi: 'count()' } },
    { en: `\`s.count(sub)\` returns how many times \`sub\` appears. It counts **non-overlapping** matches, scanning left to right: \`"aaaa".count("aa")\` is **2**, not 3. Like find, it accepts \`start\` and \`end\`. \`s.count("")\` returns \`len(s) + 1\` (an empty string "fits" between every pair of characters), a fun fact rarely useful.`,
      hi: `\`s.count(sub)\` batata hai \`sub\` kitni baar aata hai. Ye **non-overlapping** matches ginta hai, baayein se daayein: \`"aaaa".count("aa")\` **2** hai, 3 nahi. find ki tarah \`start\` aur \`end\` le sakta hai. \`s.count("")\` \`len(s) + 1\` deta hai (empty string har do characters ke beech "fit" hoti hai), mazedaar par kam kaam ka.` },
    { title: { en: 'Counting characters and words', hi: 'Characters aur shabd ginna' },
      code: c`text = "the cat and the hat and the bat"
print(text.count("the"))
print(text.count("at"))
print(text.count(" ") + 1, "words")
print("aaaa".count("aa"))

dna = "AGCTTAGCTA"
print("A:", dna.count("A"), "G:", dna.count("G"))
print("GC content:", (dna.count("G") + dna.count("C")) / len(dna))

log = "ok ERROR ok ok ERROR warn"
print("Errors:", log.count("ERROR"))` },
    { how: { en: `- **Line 2** "the" appears 3 times. **Line 3** "at" appears in cat, hat, bat → 3.
- **Line 4** with single spaces, words = spaces + 1 → 8 words.
- **Line 5** non-overlapping → 2.
- **Lines 8–9** bioinformatics: count bases in a DNA string; the "GC content" is a real measure → 0.4.
- **Line 12** log analysis: 2 errors.`,
      hi: `- **Line 2** "the" 3 baar. **Line 3** "at" cat, hat, bat mein → 3.
- **Line 4** single spaces ho to shabd = spaces + 1 → 8 shabd.
- **Line 5** non-overlapping → 2.
- **Line 8–9** bioinformatics: DNA string mein bases gino; "GC content" ek asli maap hai → 0.4.
- **Line 12** log analysis: 2 errors.` } },

    { h: { en: 'startswith() and endswith()', hi: 'startswith() aur endswith()' } },
    { en: `- \`s.startswith(prefix)\` → \`True\` if \`s\` begins with \`prefix\`.
- \`s.endswith(suffix)\` → \`True\` if \`s\` ends with \`suffix\`.
- Pass a **tuple** to check several options at once: \`file.endswith((".jpg", ".png"))\` (a tuple is values in round brackets; covered later).
- They're clearer and safer than slicing: \`s[:5] == "https"\` breaks if you count the length wrong.`,
      hi: `- \`s.startswith(prefix)\` → \`True\` agar \`s\` \`prefix\` se shuru hota hai.
- \`s.endswith(suffix)\` → \`True\` agar \`s\` \`suffix\` par khatam hota hai.
- Kai options ek saath check karne ke liye **tuple** do: \`file.endswith((".jpg", ".png"))\` (tuple matlab round brackets mein values; aage aayega).
- Ye slicing se zyada saaf aur surakshit hain: length galat gini to \`s[:5] == "https"\` toot jaata hai.` },
    { title: { en: 'Checking beginnings and endings', hi: 'Shuruaat aur ant check karna' },
      code: c`url = "https://codeseekho.in"
print(url.startswith("https"), url.startswith("http://"))

file = "Holiday.JPG"
print(file.endswith(".jpg"))
print(file.lower().endswith(".jpg"))
print(file.lower().endswith((".jpg", ".png", ".gif")))

phone = "+91 9876543210"
print(phone.startswith("+91"))
print("Mr. Sharma".startswith(("Mr.", "Mrs.", "Ms.")))` },
    { how: { en: `- **Line 2** secure link: True; not an http:// link: False.
- **Line 5** case-sensitive, ".JPG" ≠ ".jpg" → False. **Line 6** lower first → True.
- **Line 7** any of three image types → True. This is how upload forms accept only images.
- **Line 10** an Indian number → True. **Line 11** a title check with a tuple → True.`,
      hi: `- **Line 2** secure link: True; http:// link nahi: False.
- **Line 5** case-sensitive, ".JPG" ≠ ".jpg" → False. **Line 6** pehle lower → True.
- **Line 7** teen image types mein se koi → True. Upload forms aise hi sirf images lete hain.
- **Line 10** Indian number → True. **Line 11** tuple se title check → True.` } },
    { tip: { en: `Need the position of the **n-th** occurrence, or every occurrence? That needs a loop (coming soon). For complex patterns ("any 10-digit number"), Python's \`re\` module (regular expressions) is the tool.`,
      hi: `**n-th** occurrence ki position ya har occurrence chahiye? Uske liye loop chahiye (jald aa raha hai). Complex patterns ("koi bhi 10-digit number") ke liye Python ka \`re\` module (regular expressions) tool hai.` } },

    { h: { en: 'Practice: quick check', hi: 'Practice: jaldi check' } },
    { quiz: [
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print("hello".find("l"))', answer: '2', out: true, why: { en: 'The first "l" is at index 2.', hi: 'Pehla "l" index 2 par.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print("hello".rfind("l"))', answer: '3', out: true, why: { en: 'The last "l" is at index 3.', hi: 'Aakhri "l" index 3 par.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print("hello".find("z"))', answer: '-1', out: true, why: { en: 'find returns -1 when not found.', hi: 'Na mile to find -1 deta hai.' } },
      { q: { en: 'What happens?', hi: 'Kya hoga?' }, code: 'print("hello".index("z"))', options: [{ en: 'prints -1', hi: '-1 print hoga' }, { en: 'ValueError', hi: 'ValueError' }, { en: 'prints None', hi: 'None print hoga' }, { en: 'prints 0', hi: '0 print hoga' }], answer: 1, why: { en: 'index raises an error instead of returning -1.', hi: 'index -1 ki jagah error deta hai.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print("mississippi".count("ss"))', answer: '2', out: true, why: { en: 'miSSiSSippi.', hi: 'miSSiSSippi.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print("aaaaa".count("aa"))', answer: '2', out: true, why: { en: 'Non-overlapping: aa|aa|a.', hi: 'Non-overlapping: aa|aa|a.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print("Data.CSV".endswith(".csv"))', options: ['True', 'False'], answer: 1, out: true, why: { en: 'Case-sensitive: .CSV is not .csv.', hi: 'Case-sensitive: .CSV, .csv nahi hai.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print("img.png".endswith((".jpg", ".png")))', options: ['True', 'False', 'Error'], answer: 0, out: true, why: { en: 'A tuple checks several endings.', hi: 'Tuple kai endings check karta hai.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 's = "a-b-c"\nprint(s.find("-", 2))', answer: '3', out: true, why: { en: 'The search starts at index 2; the next "-" is at 3.', hi: 'Search index 2 se; agla "-" 3 par.' } },
      { q: { en: 'Which tells you the number of times "ab" appears in s?', hi: 's mein "ab" kitni baar aata hai, kaun batata hai?' }, options: ['s.find("ab")', 's.count("ab")', 's.index("ab")', '"ab" in s'], answer: 1, why: { en: 'count gives the number of occurrences.', hi: 'count occurrences ki ginti deta hai.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'e = "ravi@mail.com"\nprint(e[e.find("@") + 1:])', answer: 'mail.com', out: true, why: { en: 'Everything after the @.', hi: '@ ke baad sab.' } },
    ] },

    { h: { en: 'Practice: write the code', hi: 'Practice: code likho' } },
    { exercise: { task: { en: 'Print the position of the first `o` in `s` and of the last `o` on one line.', hi: '`s` mein pehle `o` aur aakhri `o` ki position ek line mein print karo.' }, starter: 's = "good morning"\n',
      test: c`for v in ["good morning", "o", "zoo", "none here"]:
    assert rerun(s=v) == f"{v.find('o')} {v.rfind('o')}"`, solution: 's = "good morning"\nprint(s.find("o"), s.rfind("o"))' } },
    { exercise: { task: { en: 'Print the user name part of `email` (everything before the `@`).', hi: '`email` ka user naam wala hissa print karo (`@` se pehle sab).' }, starter: 'email = "asha.devi@example.com"\n',
      test: c`for v in ["asha.devi@example.com", "x@y.in", "manish.ds@gmail.com"]:
    assert rerun(email=v) == v[:v.find("@")]`, solution: 'email = "asha.devi@example.com"\nprint(email[:email.find("@")])' } },
    { exercise: { task: { en: 'Print the domain of `email` (everything after the `@`).', hi: '`email` ka domain print karo (`@` ke baad sab).' }, starter: 'email = "asha.devi@example.com"\n',
      test: c`for v in ["asha.devi@example.com", "x@y.in"]:
    assert rerun(email=v) == v[v.find("@") + 1:]`, solution: 'email = "asha.devi@example.com"\nprint(email[email.find("@") + 1:])' } },
    { exercise: { task: { en: 'Print the extension of `file` (after the **last** dot), in small letters.', hi: '`file` ka extension (**aakhri** dot ke baad) small letters mein print karo.' }, starter: 'file = "Report.Final.PDF"\n',
      test: c`for v in ["Report.Final.PDF", "a.csv", "x.tar.gz"]:
    assert rerun(file=v) == v[v.rfind(".") + 1:].lower()`, solution: 'file = "Report.Final.PDF"\nprint(file[file.rfind(".") + 1:].lower())' } },
    { exercise: { task: { en: 'Print the file name from the `path` (the part after the last `/`).', hi: '`path` se file ka naam print karo (aakhri `/` ke baad wala hissa).' }, starter: 'path = "home/asha/photos/goa.jpg"\n',
      test: c`for v in ["home/asha/photos/goa.jpg", "a/b", "file.txt"]:
    assert rerun(path=v) == v[v.rfind("/") + 1:]`, solution: 'path = "home/asha/photos/goa.jpg"\nprint(path[path.rfind("/") + 1:])' } },
    { exercise: { task: { en: 'Print how many times the letter `a` appears in `text`, counting both `a` and `A`.', hi: '`text` mein letter `a` kitni baar aata hai print karo, `a` aur `A` dono gino.' }, starter: 'text = "A banana and an Apple"\n',
      test: c`for v in ["A banana and an Apple", "xyz", "AAAa"]:
    assert rerun(text=v) == str(v.lower().count("a"))`, solution: 'text = "A banana and an Apple"\nprint(text.lower().count("a"))' } },
    { exercise: { task: { en: 'Count the vowels (a, e, i, o, u) in `word` (all small letters) by adding five `count()` calls.', hi: '`word` (sab small letters) mein vowels (a, e, i, o, u) gino, paanch `count()` jod kar.' }, starter: 'word = "education"\n',
      test: c`for v in ["education", "rhythm", "aeiou", "programming"]:
    assert rerun(word=v) == str(sum(v.count(ch) for ch in "aeiou"))`, solution: 'word = "education"\nprint(word.count("a") + word.count("e") + word.count("i") + word.count("o") + word.count("u"))' } },
    { exercise: { task: { en: 'The words in `sentence` are separated by single spaces. Print the number of words.', hi: '`sentence` ke shabd single spaces se alag hain. Shabdon ki ginti print karo.' }, starter: 'sentence = "Python is easy to learn"\n',
      test: c`for v in ["Python is easy to learn", "Hello", "a b c d e f"]:
    assert rerun(sentence=v) == str(v.count(" ") + 1)`, solution: 'sentence = "Python is easy to learn"\nprint(sentence.count(" ") + 1)' } },
    { exercise: { task: { en: 'Print the **first word** of `sentence` (everything before the first space). The sentence always has a space.', hi: '`sentence` ka **pehla shabd** print karo (pehle space se pehle sab). Sentence mein hamesha space hai.' }, starter: 'sentence = "Python is easy to learn"\n',
      test: c`for v in ["Python is easy to learn", "Hello world", "a b"]:
    assert rerun(sentence=v) == v[:v.find(" ")]`, solution: 'sentence = "Python is easy to learn"\nprint(sentence[:sentence.find(" ")])' } },
    { exercise: { task: { en: 'Print the **last word** of `sentence` (after the last space).', hi: '`sentence` ka **aakhri shabd** print karo (aakhri space ke baad).' }, starter: 'sentence = "Python is easy to learn"\n',
      test: c`for v in ["Python is easy to learn", "Hello world", "single"]:
    assert rerun(sentence=v) == v[v.rfind(" ") + 1:]`, solution: 'sentence = "Python is easy to learn"\nprint(sentence[sentence.rfind(" ") + 1:])' } },
    { exercise: { task: { en: 'Print `True` if `url` is a secure link (starts with `https://`) **and** ends with `.in`, otherwise `False`.', hi: 'Agar `url` secure link hai (`https://` se shuru) **aur** `.in` par khatam hota hai to `True`, warna `False`.' }, starter: 'url = "https://codeseekho.in"\n',
      test: c`for v in ["https://codeseekho.in", "http://codeseekho.in", "https://codeseekho.com", "https://.in"]:
    assert rerun(url=v) == str(v.startswith("https://") and v.endswith(".in")), f"For {v!r}"`, solution: 'url = "https://codeseekho.in"\nprint(url.startswith("https://") and url.endswith(".in"))' } },
    { exercise: { task: { en: 'Print `True` if `file` is an image: it ends with `.jpg`, `.jpeg`, `.png` or `.gif` in **any** case. Use one `endswith` with a tuple.', hi: 'Agar `file` image hai: **kisi bhi** case mein `.jpg`, `.jpeg`, `.png` ya `.gif` par khatam to `True`. Tuple ke saath ek `endswith` use karo.' }, starter: 'file = "Holiday.JPG"\n',
      test: c`import linecache
assert linecache.getlines("main.py") and "".join(linecache.getlines("main.py")).count("endswith") == 1, "Use endswith once, with a tuple"
for v in ["Holiday.JPG", "a.png", "b.jpeg", "c.Gif", "notes.txt", "jpg"]:
    want = str(v.lower().endswith((".jpg", ".jpeg", ".png", ".gif")))
    assert rerun(file=v) == want, f"For {v!r} print {want}"`, solution: 'file = "Holiday.JPG"\nprint(file.lower().endswith((".jpg", ".jpeg", ".png", ".gif")))' } },
    { exercise: { task: { en: 'Print the text between the brackets in `s` (`Total (incl. tax) due` → `incl. tax`). Use `find` for `(` and `)`.', hi: '`s` mein brackets ke beech ka text print karo (`Total (incl. tax) due` → `incl. tax`). `(` aur `)` ke liye `find` use karo.' }, starter: 's = "Total (incl. tax) due"\n',
      test: c`for v in ["Total (incl. tax) due", "(a)", "x (yz) w"]:
    assert rerun(s=v) == v[v.find("(") + 1:v.find(")")]`, solution: 's = "Total (incl. tax) due"\nprint(s[s.find("(") + 1:s.find(")")])' } },
    { exercise: { task: { en: 'Print the position of the **second** `-` in `code`. Hint: search again starting just after the first one.', hi: '`code` mein **doosre** `-` ki position print karo. Hint: pehle wale ke theek baad se phir dhoondho.' }, starter: 'code = "IN-UP-65-AB-1234"\n',
      test: c`for v in ["IN-UP-65-AB-1234", "a-b-c", "--"]:
    assert rerun(code=v) == str(v.find("-", v.find("-") + 1))`, solution: 'code = "IN-UP-65-AB-1234"\nprint(code.find("-", code.find("-") + 1))' } },
    { exercise: { task: { en: 'Print the number of `ERROR` lines in `log` and, on the next line, the number of `WARN` lines.', hi: '`log` mein `ERROR` lines ki ginti aur agli line mein `WARN` lines ki ginti print karo.' }, starter: 'log = "INFO ok\\nERROR disk\\nWARN cpu\\nERROR net\\nINFO ok"\n',
      test: c`for v in ["INFO ok\nERROR disk\nWARN cpu\nERROR net\nINFO ok", "INFO", "WARN WARN ERROR"]:
    assert rerun(log=v) == f"{v.count('ERROR')}\n{v.count('WARN')}"`, solution: 'log = "INFO ok\\nERROR disk\\nWARN cpu\\nERROR net\\nINFO ok"\nprint(log.count("ERROR"))\nprint(log.count("WARN"))' } },
    { exercise: { task: { en: 'Print the GC content of the DNA string: (number of G + number of C) divided by the length, rounded to 2 decimals.', hi: 'DNA string ka GC content print karo: (G ki ginti + C ki ginti) / length, 2 decimal tak round.' }, starter: 'dna = "AGCTTAGCTAGG"\n',
      test: c`for v in ["AGCTTAGCTAGG", "GGGG", "ATAT"]:
    assert rerun(dna=v) == str(round((v.count("G") + v.count("C")) / len(v), 2))`, solution: 'dna = "AGCTTAGCTAGG"\nprint(round((dna.count("G") + dna.count("C")) / len(dna), 2))' } },
    { exercise: { task: { en: '[LeetCode 28](https://leetcode.com/problems/find-the-index-of-the-first-occurrence-in-a-string/) idea: print the index where `needle` first appears in `haystack`, or `-1` if it doesn\'t.', hi: '[LeetCode 28](https://leetcode.com/problems/find-the-index-of-the-first-occurrence-in-a-string/) ka idea: `haystack` mein `needle` pehli baar jahan aata hai wo index print karo, ya na ho to `-1`.' }, starter: 'haystack = "sadbutsad"\nneedle = "sad"\n',
      test: c`for h, n in [("sadbutsad", "sad"), ("leetcode", "leeto"), ("hello", "ll"), ("a", "a")]:
    assert rerun(haystack=h, needle=n) == str(h.find(n))`, solution: 'haystack = "sadbutsad"\nneedle = "sad"\nprint(haystack.find(needle))' } },
    { exercise: { task: { en: 'Print `True` if `word` appears in `text` **at least twice**, otherwise `False`.', hi: 'Agar `word`, `text` mein **kam se kam do baar** aata hai to `True`, warna `False`.' }, starter: 'text = "to be or not to be"\nword = "be"\n',
      test: c`for t, w in [("to be or not to be", "be"), ("to be or not to be", "or"), ("aaa", "a")]:
    assert rerun(text=t, word=w) == str(t.count(w) >= 2)`, solution: 'text = "to be or not to be"\nword = "be"\nprint(text.count(word) >= 2)' } },
  ],
};
