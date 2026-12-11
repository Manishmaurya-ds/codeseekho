// Python › Working with text › 6. split, join, partition, splitlines. Original lesson written for CodeSeekho.
const c = String.raw;

export default {
  id: 'string-split-join',
  title: { en: 'Splitting and joining: split, join, partition, splitlines', hi: 'Todna aur jodna: split, join, partition, splitlines' },
  blocks: [
    { en: `**Splitting** breaks one string into a **list** of pieces; **joining** glues a list of strings back into one string. Together they are the workhorses of text processing:

- reading a CSV line \`"Asha,91,Delhi"\` into its three fields,
- breaking a sentence into words to count them (the first step of every NLP pipeline, called **tokenisation**),
- reading several numbers typed on one line with \`input().split()\`,
- building output like \`"apple, mango, kiwi"\` or a file path from parts.

A **list** is written with square brackets, e.g. \`['Asha', '91', 'Delhi']\`. You can index it (\`parts[0]\`), slice it, reverse it with \`[::-1]\` and find its length with \`len()\`, exactly like a string. Lists get their own full chapter later; this much is enough here.`,
      hi: `**Split** ek string ko tukdon ki **list** mein todta hai; **join** strings ki list ko wapas ek string mein chipkaata hai. Dono milkar text processing ke sabse mehnati auzaar hain:

- CSV line \`"Asha,91,Delhi"\` ko uske teen fields mein padhna,
- sentence ko shabdon mein todna taaki gin sako (har NLP pipeline ka pehla kadam, ise **tokenisation** kehte hain),
- ek line mein type kiye kai numbers \`input().split()\` se padhna,
- \`"apple, mango, kiwi"\` jaisa output ya hisson se file path banana.

**List** square brackets mein likhi jaati hai, jaise \`['Asha', '91', 'Delhi']\`. Use index kar sakte ho (\`parts[0]\`), slice kar sakte ho, \`[::-1]\` se ulta kar sakte ho aur \`len()\` se length nikaal sakte ho, bilkul string ki tarah. Lists ka poora chapter aage hai; yahan itna kaafi hai.` },

    { h: { en: 'split() with no argument', hi: 'Bina argument split()' } },
    { en: `\`s.split()\` with nothing inside the brackets splits on **any run of whitespace** (spaces, tabs, new lines) and **ignores** spaces at the ends. So it never gives empty pieces, no matter how messy the spacing is. That makes it the best way to break text into words.`,
      hi: `Brackets mein kuch na ho to \`s.split()\` **whitespace ke kisi bhi silsile** (spaces, tabs, nayi lines) par todta hai aur ends ke spaces **ignore** karta hai. Isliye spacing kitni bhi bikhri ho, khaali tukde kabhi nahi deta. Text ko shabdon mein todne ka sabse accha tareeka.` },
    { title: { en: 'Words from a sentence', hi: 'Sentence se shabd' },
      code: c`sentence = "  Python   is\teasy to learn \n"
words = sentence.split()
print(words)
print(len(words), "words")
print("First:", words[0], "| Last:", words[-1])
print(words[::-1])` },
    { how: { en: `- **Line 2** split on every group of whitespace; the extra spaces, the tab and the new line all disappear.
- **Line 3** a list of 5 strings: ['Python', 'is', 'easy', 'to', 'learn'].
- **Line 4** \`len\` of the list = number of words → 5.
- **Line 5** lists index like strings: first and last word.
- **Line 6** the list reversed (the words are not reversed, only their order).`,
      hi: `- **Line 2** whitespace ke har group par todo; extra spaces, tab aur nayi line sab gayab.
- **Line 3** 5 strings ki list: ['Python', 'is', 'easy', 'to', 'learn'].
- **Line 4** list ka \`len\` = shabdon ki ginti → 5.
- **Line 5** lists string ki tarah index hoti hain: pehla aur aakhri shabd.
- **Line 6** list ulti (shabd ulte nahi hote, sirf unka kram).` } },

    { h: { en: 'split(sep) and maxsplit', hi: 'split(sep) aur maxsplit' } },
    { en: `- \`s.split(",")\` splits at **exactly** that separator. Unlike \`split()\`, two separators in a row give an **empty string** between them: \`"a,,b".split(",")\` → \`['a', '', 'b']\`. That's correct for CSV, where an empty field is real data (a missing value).
- The separator can be longer than one character: \`s.split(" | ")\`.
- \`s.split(sep, maxsplit)\` stops after \`maxsplit\` splits; the rest stays together in the last piece.
- \`s.rsplit(sep, maxsplit)\` does the same from the **right**, handy for "split off only the last part".`,
      hi: `- \`s.split(",")\` **bilkul** usi separator par todta hai. \`split()\` ke ulat, lagaatar do separators ke beech **empty string** milti hai: \`"a,,b".split(",")\` → \`['a', '', 'b']\`. CSV ke liye yahi sahi hai, jahan khaali field asli data hai (missing value).
- Separator ek character se lamba ho sakta hai: \`s.split(" | ")\`.
- \`s.split(sep, maxsplit)\` \`maxsplit\` baar todne ke baad ruk jaata hai; baaki aakhri tukde mein saath rehta hai.
- \`s.rsplit(sep, maxsplit)\` yahi **right** se karta hai, "sirf aakhri hissa alag karo" ke liye kaam ka.` },
    { title: { en: 'CSV fields, dates and limits', hi: 'CSV fields, dates aur limits' },
      code: c`row = "Asha,91,Delhi"
name, marks, city = row.split(",")
print(name, int(marks) + 5, city)

print("a,,b".split(","), "a  b".split(" "))

day, month, year = "15-08-2025".split("-")
print(year, month, day)

log = "2025-08-15 10:30:05 ERROR disk full on server"
print(log.split(" ", 3))
print("home/asha/photos/goa.jpg".rsplit("/", 1))` },
    { how: { en: `- **Line 2** split a CSV row and **unpack** the three pieces into three variables at once. The count must match, or you get ValueError.
- **Line 3** pieces are strings, so \`int(marks)\` before maths → Asha 96 Delhi.
- **Line 5** an explicit separator keeps empty pieces: ['a', '', 'b'] and ['a', '', 'b'].
- **Lines 7–8** a date into day, month, year → 2025 08 15.
- **Line 11** split at most 3 times: date, time, level, and the whole message kept together.
- **Line 12** split only at the last "/" → ['home/asha/photos', 'goa.jpg'].`,
      hi: `- **Line 2** CSV row todo aur teen tukde ek saath teen variables mein **unpack** karo. Ginti match honi chahiye, warna ValueError.
- **Line 3** tukde strings hain, isliye maths se pehle \`int(marks)\` → Asha 96 Delhi.
- **Line 5** explicit separator khaali tukde rakhta hai: ['a', '', 'b'] aur ['a', '', 'b'].
- **Line 7–8** date ko din, mahina, saal mein → 2025 08 15.
- **Line 11** zyada se zyada 3 baar todo: date, time, level, aur poora message saath.
- **Line 12** sirf aakhri "/" par todo → ['home/asha/photos', 'goa.jpg'].` } },
    { title: { en: 'Several numbers on one input line', hi: 'Ek input line mein kai numbers' },
      stdin: '12 30',
      code: c`a, b = input().split()
print(int(a) + int(b))` },
    { how: { en: `- The user types \`12 30\` on **one** line. \`split()\` makes ['12', '30'], unpacked into a and b. Convert before adding → 42. This line appears in almost every competitive-programming solution.`,
      hi: `- User **ek** line mein \`12 30\` type karta hai. \`split()\` ['12', '30'] banata hai, a aur b mein unpack. Jodne se pehle convert → 42. Ye line lagbhag har competitive-programming solution mein hoti hai.` } },

    { h: { en: 'join(): the opposite of split', hi: 'join(): split ka ulta' } },
    { en: `\`sep.join(list_of_strings)\` puts \`sep\` **between** the items. The separator comes first, then \`.join\`: \`", ".join(["a", "b"])\` → \`"a, b"\`.

- \`"".join(...)\` glues with nothing in between.
- Every item must be a **string**: \`",".join([1, 2])\` is a TypeError (convert numbers with \`str\` first; with loops you'll see \`",".join(str(n) for n in nums)\`).
- Joining is also the fast way to build a long string from many pieces; repeated \`+\` in a loop is slow.
- A string is itself a sequence of characters, so \`"-".join("abc")\` → \`"a-b-c"\`.`,
      hi: `\`sep.join(list_of_strings)\` items ke **beech** \`sep\` lagata hai. Separator pehle, phir \`.join\`: \`", ".join(["a", "b"])\` → \`"a, b"\`.

- \`"".join(...)\` beech mein kuch nahi.
- Har item **string** hona chahiye: \`",".join([1, 2])\` TypeError hai (numbers ko pehle \`str\` se badlo; loops ke saath \`",".join(str(n) for n in nums)\` dekhoge).
- Kai tukdon se lambi string banane ka tez tareeka bhi join hai; loop mein baar-baar \`+\` dheema hai.
- String khud characters ka sequence hai, isliye \`"-".join("abc")\` → \`"a-b-c"\`.` },
    { title: { en: 'Gluing pieces together', hi: 'Tukde jodna' },
      code: c`fruits = ["apple", "mango", "kiwi"]
print(", ".join(fruits))
print(" | ".join(fruits))
print("".join(["Py", "th", "on"]))
print("-".join("abc"))
print("/".join(["home", "asha", "notes.txt"]))

messy = "  too    many   spaces  "
print("[" + " ".join(messy.split()) + "]")

sentence = "Python is easy"
print(" ".join(sentence.split()[::-1]))` },
    { how: { en: `- **Lines 2–3** the same list with two separators: "apple, mango, kiwi" and "apple | mango | kiwi".
- **Line 4** no separator → Python. **Line 5** a string is joined letter by letter → a-b-c.
- **Line 6** a path from parts → home/asha/notes.txt.
- **Line 9** the famous cleaning trick: split() removes all extra whitespace, join puts back single spaces → [too many spaces].
- **Line 12** reverse the **order of words**: split, reverse the list, join → "easy is Python". This is [LeetCode 151](https://leetcode.com/problems/reverse-words-in-a-string/).`,
      hi: `- **Line 2–3** ek hi list do separators ke saath: "apple, mango, kiwi" aur "apple | mango | kiwi".
- **Line 4** bina separator → Python. **Line 5** string letter-by-letter judti hai → a-b-c.
- **Line 6** hisson se path → home/asha/notes.txt.
- **Line 9** mashhoor cleaning trick: split() saara extra whitespace hatata hai, join single spaces wapas lagata hai → [too many spaces].
- **Line 12** **shabdon ka kram** ulta: split, list ulti, join → "easy is Python". Ye [LeetCode 151](https://leetcode.com/problems/reverse-words-in-a-string/) hai.` } },
    { run: false, title: { en: 'Error: joining numbers', hi: 'Error: numbers jodna' },
      code: c`print(",".join([1, 2, 3]))
# TypeError: sequence item 0: expected str instance, int found` },

    { h: { en: 'partition() and rpartition()', hi: 'partition() aur rpartition()' } },
    { en: `\`s.partition(sep)\` splits at the **first** \`sep\` and always returns exactly **three** parts: \`(before, sep, after)\`. If \`sep\` is missing you get \`(s, "", "")\`, never an error, so it's safe to unpack. \`rpartition\` uses the **last** \`sep\` (and gives \`("", "", s)\` when it's missing).

It's perfect for "key=value" settings, "name: value" headers, and splitting an email or a file name into two halves.`,
      hi: `\`s.partition(sep)\` **pehle** \`sep\` par todta hai aur hamesha bilkul **teen** hisse lautata hai: \`(pehle, sep, baad)\`. \`sep\` na ho to \`(s, "", "")\` milta hai, error kabhi nahi, isliye unpack karna surakshit hai. \`rpartition\` **aakhri** \`sep\` use karta hai (na ho to \`("", "", s)\` deta hai).

"key=value" settings, "name: value" headers, aur email ya file naam ko do hisson mein todne ke liye perfect.` },
    { title: { en: 'Splitting into exactly two halves', hi: 'Bilkul do hisson mein todna' },
      code: c`setting = "theme=dark=blue"
key, _, value = setting.partition("=")
print(key, "->", value)

print("no-equals".partition("="))

name, _, ext = "archive.tar.gz".rpartition(".")
print(name, ext)

user, at, domain = "asha@example.com".partition("@")
print(user, domain, at == "@")` },
    { how: { en: `- **Lines 2–3** only the **first** "=" splits, so the value keeps its own "=" → theme -> dark=blue. The \`_\` is a name programmers use for "a value I don't need".
- **Line 5** separator missing → ('no-equals', '', '').
- **Lines 7–8** the last dot separates the extension → archive.tar gz.
- **Lines 10–11** the middle part tells you whether the separator was found → asha example.com True.`,
      hi: `- **Line 2–3** sirf **pehla** "=" todta hai, isliye value apna "=" rakhti hai → theme -> dark=blue. \`_\` wo naam hai jo programmers "jo value mujhe nahi chahiye" ke liye use karte hain.
- **Line 5** separator nahi → ('no-equals', '', '').
- **Line 7–8** aakhri dot extension alag karta hai → archive.tar gz.
- **Line 10–11** beech wala hissa batata hai separator mila ya nahi → asha example.com True.` } },

    { h: { en: 'splitlines()', hi: 'splitlines()' } },
    { en: `\`s.splitlines()\` splits text into **lines**. It understands every kind of line ending (\`\\n\`, Windows \`\\r\\n\`, ...) and, unlike \`split("\\n")\`, doesn't give an extra empty piece when the text ends with a new line. Pass \`keepends=True\` to keep the line endings. Used for multi-line input, file contents read all at once, and text from web pages.`,
      hi: `\`s.splitlines()\` text ko **lines** mein todta hai. Ye har tarah ki line ending (\`\\n\`, Windows \`\\r\\n\`, ...) samajhta hai aur \`split("\\n")\` ke ulat, text nayi line par khatam ho to faltu khaali tukda nahi deta. Line endings rakhne ke liye \`keepends=True\` do. Multi-line input, ek baar mein padhe file content aur web pages ke text ke liye.` },
    { title: { en: 'Lines of a text block', hi: 'Text block ki lines' },
      code: c`text = "first line\nsecond line\r\nthird line\n"
lines = text.splitlines()
print(lines)
print(len(lines), "lines; last:", lines[-1])
print(text.split("\n"))` },
    { how: { en: `- **Line 2** three lines, even though one ends with Windows-style \\r\\n.
- **Line 3** ['first line', 'second line', 'third line'].
- **Line 4** 3 lines; the last is "third line".
- **Line 5** \`split("\\n")\` leaves a stray "\\r" and an empty string at the end. splitlines() is the cleaner choice.`,
      hi: `- **Line 2** teen lines, jabki ek Windows-style \\r\\n par khatam hoti hai.
- **Line 3** ['first line', 'second line', 'third line'].
- **Line 4** 3 lines; aakhri "third line".
- **Line 5** \`split("\\n")\` ek faltu "\\r" aur end mein khaali string chhodta hai. splitlines() saaf choice hai.` } },
    { tip: { en: `**split() vs split(" ")**: with no argument, runs of spaces count as one separator and the ends are ignored. With \`" "\`, every single space splits, so double spaces create empty strings. For words, use \`split()\`; for real data formats (CSV, TSV), give the exact separator.`,
      hi: `**split() vs split(" ")**: bina argument, spaces ka silsila ek separator gina jaata hai aur ends ignore hote hain. \`" "\` ke saath har ek space todta hai, isliye double spaces khaali strings banate hain. Shabdon ke liye \`split()\`; asli data formats (CSV, TSV) ke liye exact separator do.` } },

    { h: { en: 'Practice: quick check', hi: 'Practice: jaldi check' } },
    { quiz: [
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print(len("  one two   three ".split()))', answer: '3', out: true, why: { en: 'split() ignores extra whitespace.', hi: 'split() extra whitespace ignore karta hai.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print("a,b,,c".split(","))', options: ["['a', 'b', '', 'c']", "['a', 'b', 'c']", "['a,b,,c']", "['a', 'b', ',', 'c']"], answer: 0, out: true, why: { en: 'An explicit separator keeps the empty field.', hi: 'Explicit separator khaali field rakhta hai.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print("-".join(["2025", "08", "15"]))', answer: '2025-08-15', out: true, why: { en: 'The separator goes between items.', hi: 'Separator items ke beech jaata hai.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print("*".join("abc"))', answer: 'a*b*c', out: true, why: { en: 'A string is joined character by character.', hi: 'String character-by-character judti hai.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print("a b c d".split(" ", 2))', options: ["['a', 'b', 'c d']", "['a', 'b', 'c', 'd']", "['a', 'b c d']", "['a b', 'c d']"], answer: 0, out: true, why: { en: 'At most 2 splits.', hi: 'Zyada se zyada 2 baar todna.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print("a.b.c".rsplit(".", 1))', options: ["['a.b', 'c']", "['a', 'b.c']", "['a', 'b', 'c']"], answer: 0, out: true, why: { en: 'Only the last dot.', hi: 'Sirf aakhri dot.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print("k=v=w".partition("="))', options: ["('k', '=', 'v=w')", "('k=v', '=', 'w')", "['k', 'v', 'w']", "('k', 'v=w')"], answer: 0, out: true, why: { en: 'partition splits at the first separator into 3 parts.', hi: 'partition pehle separator par 3 hisson mein todta hai.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print(" ".join("I love Python".split()[::-1]))', answer: 'Python love I', out: true, why: { en: 'Split, reverse the list, join.', hi: 'Split, list ulti, join.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print(len("x\\ny\\n".splitlines()))', answer: '2', out: true, why: { en: 'No extra empty line at the end.', hi: 'End mein faltu khaali line nahi.' } },
      { q: { en: 'Which line raises a TypeError?', hi: 'Kaunsi line TypeError deti hai?' }, options: ['",".join(["1", "2"])', '",".join([1, 2])', '",".join("12")', '"".join([])'], answer: 1, why: { en: 'join needs strings, not ints.', hi: 'join ko strings chahiye, ints nahi.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'x, y = "3 4".split()\nprint(x + y, int(x) + int(y))', options: ['34 7', '7 7', '34 34', 'Error'], answer: 0, out: true, why: { en: 'The pieces are strings until converted.', hi: 'Convert hone tak tukde strings hain.' } },
    ] },

    { h: { en: 'Practice: write the code', hi: 'Practice: code likho' } },
    { exercise: { task: { en: 'Print the number of words in `text` (words may be separated by several spaces).', hi: '`text` mein shabdon ki ginti print karo (shabdon ke beech kai spaces ho sakte hain).' }, starter: 'text = "  Python   makes  coding fun "\n',
      test: c`for v in ["  Python   makes  coding fun ", "one", "a\tb\nc", "   "]:
    assert rerun(text=v) == str(len(v.split()))`, solution: 'text = "  Python   makes  coding fun "\nprint(len(text.split()))' } },
    { exercise: { task: { en: '[LeetCode 58](https://leetcode.com/problems/length-of-last-word/) (Length of Last Word): print the length of the last word in `s`. There may be spaces at the end.', hi: '[LeetCode 58](https://leetcode.com/problems/length-of-last-word/) (Length of Last Word): `s` ke aakhri shabd ki length print karo. End mein spaces ho sakte hain.' }, starter: 's = "fly me   to   the moon  "\n',
      test: c`for v in ["fly me   to   the moon  ", "Hello World", "luffy is still joyboy", "a"]:
    assert rerun(s=v) == str(len(v.split()[-1]))`, solution: 's = "fly me   to   the moon  "\nprint(len(s.split()[-1]))' } },
    { exercise: { task: { en: 'Split the CSV row into `name`, `marks` and `city`, then print `NAME from CITY scored MARKS+5` style output: e.g. `Asha from Delhi scored 96`.', hi: 'CSV row ko `name`, `marks` aur `city` mein todo, phir aisa output print karo: jaise `Asha from Delhi scored 96` (marks + 5).' }, starter: 'row = "Asha,91,Delhi"\n',
      test: c`for v in ["Asha,91,Delhi", "Ravi,0,Pune", "Meera,95,Goa"]:
    n, m, ct = v.split(",")
    assert rerun(row=v) == f"{n} from {ct} scored {int(m) + 5}"`, solution: 'row = "Asha,91,Delhi"\nname, marks, city = row.split(",")\nprint(name, "from", city, "scored", int(marks) + 5)' } },
    { exercise: { task: { en: 'Read two numbers typed on **one** line and print their product.', hi: '**Ek** line mein type kiye do numbers padho aur unka guna print karo.' }, starter: '', stdin: '6 7',
      test: c`for a, b in [(6, 7), (12, 0), (-3, 5)]:
    assert rerun(_input=[f"{a} {b}"]) == str(a * b)`, solution: 'a, b = input().split()\nprint(int(a) * int(b))' } },
    { exercise: { task: { en: '`date` is `DD/MM/YYYY`. Split it and print it as `YYYY-MM-DD`.', hi: '`date` `DD/MM/YYYY` hai. Todo aur `YYYY-MM-DD` ki tarah print karo.' }, starter: 'date = "15/08/2025"\n',
      test: c`for v in ["15/08/2025", "1/1/2000"]:
    d, m, y = v.split("/")
    assert rerun(date=v) == f"{y}-{m}-{d}"`, solution: 'date = "15/08/2025"\nd, m, y = date.split("/")\nprint("-".join([y, m, d]))' } },
    { exercise: { task: { en: 'Squeeze every run of spaces in `messy` into a single space and remove the spaces at the ends. Print the result between `[` `]`.', hi: '`messy` mein spaces ke har silsile ko ek space bana do aur ends ke spaces hatao. Result `[` `]` ke beech print karo.' }, starter: 'messy = "  too    many   spaces  "\n',
      test: c`for v in ["  too    many   spaces  ", "ok", "  a  "]:
    assert rerun(messy=v) == "[" + " ".join(v.split()) + "]"`, solution: 'messy = "  too    many   spaces  "\nprint("[" + " ".join(messy.split()) + "]")' } },
    { exercise: { task: { en: '[LeetCode 151](https://leetcode.com/problems/reverse-words-in-a-string/) (Reverse Words in a String): print the words of `s` in reverse order, separated by single spaces.', hi: '[LeetCode 151](https://leetcode.com/problems/reverse-words-in-a-string/) (Reverse Words in a String): `s` ke shabd ulte kram mein, single spaces ke saath print karo.' }, starter: 's = "  the sky   is blue "\n',
      test: c`for v in ["  the sky   is blue ", "hello world", "a good   example"]:
    assert rerun(s=v) == " ".join(v.split()[::-1])`, solution: 's = "  the sky   is blue "\nprint(" ".join(s.split()[::-1]))' } },
    { exercise: { task: { en: '[LeetCode 557](https://leetcode.com/problems/reverse-words-in-a-string-iii/): reverse the letters of **each word** but keep the word order (`Let\'s take` → `s\'teL ekat`). Hint: reverse the whole string, split, reverse the list of words, join.', hi: '[LeetCode 557](https://leetcode.com/problems/reverse-words-in-a-string-iii/): **har shabd** ke letters ulte karo par shabdon ka kram wahi rakho (`Let\'s take` → `s\'teL ekat`). Hint: poori string ulti karo, split, shabdon ki list ulti, join.' }, starter: 's = "Let\'s take LeetCode contest"\n',
      test: c`for v in ["Let's take LeetCode contest", "Mr Ding", "abc"]:
    assert rerun(s=v) == " ".join(w[::-1] for w in v.split())`, solution: 's = "Let\'s take LeetCode contest"\nprint(" ".join(s[::-1].split()[::-1]))' } },
    { exercise: { task: { en: 'Print the items of the shopping list `items` (one string with `;` between items) as a nicely joined line with `, ` (`milk;bread;eggs` → `milk, bread, eggs`).', hi: 'Shopping list `items` (ek string, items ke beech `;`) ko `, ` se jodi line ki tarah print karo (`milk;bread;eggs` → `milk, bread, eggs`).' }, starter: 'items = "milk;bread;eggs"\n',
      test: c`for v in ["milk;bread;eggs", "tea", "a;b"]:
    assert rerun(items=v) == ", ".join(v.split(";"))`, solution: 'items = "milk;bread;eggs"\nprint(", ".join(items.split(";")))' } },
    { exercise: { task: { en: 'Turn a sentence into a URL slug: small letters, words joined with `-` (`Learn Python Fast` → `learn-python-fast`).', hi: 'Sentence ko URL slug banao: small letters, shabd `-` se jude (`Learn Python Fast` → `learn-python-fast`).' }, starter: 'title = "Learn Python Fast"\n',
      test: c`for v in ["Learn Python Fast", "  Hello   World ", "One"]:
    assert rerun(title=v) == "-".join(v.lower().split())`, solution: 'title = "Learn Python Fast"\nprint("-".join(title.lower().split()))' } },
    { exercise: { task: { en: 'Print the first letters of the words in `name` in capitals (an acronym) when the name has **exactly three** words (`indian institute technology` → `IIT`).', hi: 'Jab `name` mein **bilkul teen** shabd hon, shabdon ke pehle letters capitals mein print karo (acronym) (`indian institute technology` → `IIT`).' }, starter: 'name = "indian institute technology"\n',
      test: c`for v in ["indian institute technology", "portable network graphics", "as soon possible"]:
    a, b, cc = v.split()
    assert rerun(name=v) == (a[0] + b[0] + cc[0]).upper()`, solution: 'name = "indian institute technology"\na, b, c = name.split()\nprint((a[0] + b[0] + c[0]).upper())' } },
    { exercise: { task: { en: 'Use `partition` to print the key and the value of `setting` on two lines. Only the first `=` separates them (`url=a=b` → `url`, `a=b`).', hi: '`partition` se `setting` ki key aur value do lines mein print karo. Sirf pehla `=` unhe alag karta hai (`url=a=b` → `url`, `a=b`).' }, starter: 'setting = "theme=dark=blue"\n',
      test: c`import linecache
assert "partition" in "".join(linecache.getlines("main.py")), "Use partition"
for v in ["theme=dark=blue", "a=1", "url=x=y=z"]:
    k, _, val = v.partition("=")
    assert rerun(setting=v) == f"{k}\n{val}"`, solution: 'setting = "theme=dark=blue"\nkey, _, value = setting.partition("=")\nprint(key)\nprint(value)' } },
    { exercise: { task: { en: 'Use `rpartition` to print the folder and the file name of `path` on two lines (`home/asha/goa.jpg` → `home/asha`, `goa.jpg`).', hi: '`rpartition` se `path` ka folder aur file naam do lines mein print karo (`home/asha/goa.jpg` → `home/asha`, `goa.jpg`).' }, starter: 'path = "home/asha/goa.jpg"\n',
      test: c`for v in ["home/asha/goa.jpg", "a/b", "x/y/z/w.txt"]:
    folder, _, f = v.rpartition("/")
    assert rerun(path=v) == f"{folder}\n{f}"`, solution: 'path = "home/asha/goa.jpg"\nfolder, _, name = path.rpartition("/")\nprint(folder)\nprint(name)' } },
    { exercise: { task: { en: 'Print how many lines `text` has and then its last line.', hi: '`text` mein kitni lines hain aur phir uski aakhri line print karo.' }, starter: 'text = "first line\\nsecond line\\nthird line\\n"\n',
      test: c`for v in ["first line\nsecond line\nthird line\n", "only", "a\r\nb"]:
    ls = v.splitlines()
    assert rerun(text=v) == f"{len(ls)}\n{ls[-1]}"`, solution: 'text = "first line\\nsecond line\\nthird line\\n"\nlines = text.splitlines()\nprint(len(lines))\nprint(lines[-1])' } },
    { exercise: { task: { en: '[LeetCode 1662](https://leetcode.com/problems/check-if-two-string-arrays-are-equivalent/): `word1` and `word2` are lists of strings. Print `True` if joining each list gives the same string.', hi: '[LeetCode 1662](https://leetcode.com/problems/check-if-two-string-arrays-are-equivalent/): `word1` aur `word2` strings ki lists hain. Har list ko jodne par same string bane to `True` print karo.' }, starter: 'word1 = ["ab", "c"]\nword2 = ["a", "bc"]\n',
      test: c`for a, b in [(["ab", "c"], ["a", "bc"]), (["a", "cb"], ["ab", "c"]), (["abc", "d", "defg"], ["abcddefg"])]:
    assert rerun(word1=a, word2=b) == str("".join(a) == "".join(b))`, solution: 'word1 = ["ab", "c"]\nword2 = ["a", "bc"]\nprint("".join(word1) == "".join(word2))' } },
    { exercise: { task: { en: '[LeetCode 2011](https://leetcode.com/problems/final-value-of-variable-after-performing-operations/): `X` starts at 0. Each item in `operations` is `++X`, `X++`, `--X` or `X--`. Print the final value of X without a loop. Hint: join the list and count `++` and `--`.', hi: '[LeetCode 2011](https://leetcode.com/problems/final-value-of-variable-after-performing-operations/): `X` 0 se shuru. `operations` ka har item `++X`, `X++`, `--X` ya `X--` hai. Bina loop X ki final value print karo. Hint: list jodo aur `++` aur `--` gino.' }, starter: 'operations = ["--X", "X++", "X++"]\n',
      test: c`for ops in [["--X", "X++", "X++"], ["++X", "++X", "X++"], ["X++", "++X", "--X", "X--"]]:
    s = "".join(ops)
    assert rerun(operations=ops) == str(s.count("++") - s.count("--"))`, solution: 'operations = ["--X", "X++", "X++"]\nall_ops = "".join(operations)\nprint(all_ops.count("++") - all_ops.count("--"))' } },
    { exercise: { task: { en: 'A log line has the form `DATE TIME LEVEL message...`. Print only the LEVEL on the first line and the full message on the second. Use `split` with a limit.', hi: 'Log line `DATE TIME LEVEL message...` ki shakl mein hai. Pehli line mein sirf LEVEL aur doosri mein poora message print karo. Limit ke saath `split` use karo.' }, starter: 'log = "2025-08-15 10:30:05 ERROR disk full on server"\n',
      test: c`for v in ["2025-08-15 10:30:05 ERROR disk full on server", "d t INFO ok", "d t WARN cpu at 95 percent"]:
    p = v.split(" ", 3)
    assert rerun(log=v) == f"{p[2]}\n{p[3]}"`, solution: 'log = "2025-08-15 10:30:05 ERROR disk full on server"\nparts = log.split(" ", 3)\nprint(parts[2])\nprint(parts[3])' } },
  ],
};
