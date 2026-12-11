// Python › Standard library modules › 4. Regular expressions with re. Original lesson written for CodeSeekho.
const c = String.raw;

export default {
  id: 'regex-in-depth',
  title: { en: 'Regular expressions (re): find, validate and clean text with patterns', hi: 'Regular expressions (re): patterns se text dhoondhna, validate aur saaf karna' },
  blocks: [
    { en: `A **regular expression** (regex) is a tiny language for describing **text patterns**: "10 digits", "an email address", "a date like 15-08-2025", "every #hashtag". String methods find fixed text; regex finds **patterns**. It's used for form validation, log analysis, extracting data from messy text, search-and-replace in editors, and cleaning text before NLP.

**Building blocks** (always write patterns as raw strings \`r"..."\`):

| Pattern | Matches |
|---|---|
| \`\\d\` / \`\\D\` | a digit / a non-digit |
| \`\\w\` / \`\\W\` | a word character (letter, digit, _) / anything else |
| \`\\s\` / \`\\S\` | whitespace / non-whitespace |
| \`.\` | any character except a new line |
| \`[aeiou]\`, \`[a-z]\`, \`[^0-9]\` | one of these / a range / NOT these |
| \`*\` \`+\` \`?\` | 0 or more / 1 or more / 0 or 1 of the previous item |
| \`{3}\`, \`{2,4}\` | exactly 3 / between 2 and 4 |
| \`^\` / \`$\` | start / end of the text |
| \`\\b\` | a word boundary |
| \`( )\` | a group (captures what it matched) |
| \`a\\|b\` | a or b |
| \`\\.\`, \`\\+\` | a literal dot, plus (escape special characters) |

**Functions:** \`re.search\` (first match anywhere), \`re.match\` (only at the start), \`re.fullmatch\` (the whole text), \`re.findall\` (all matches as a list), \`re.finditer\` (match objects), \`re.sub\` (replace), \`re.split\` (split on a pattern), \`re.compile\` (reuse a pattern). Flag \`re.IGNORECASE\` (\`re.I\`) ignores case.`,
      hi: `**Regular expression** (regex) **text patterns** batane ki chhoti si bhasha hai: "10 digits", "email address", "15-08-2025 jaisi date", "har #hashtag". String methods pakka text dhoondhte hain; regex **patterns** dhoondhta hai. Form validation, log analysis, bikhre text se data nikaalne, editors mein search-replace, aur NLP se pehle text saaf karne mein use hota hai.

**Building blocks** (patterns hamesha raw strings \`r"..."\` mein likho):

| Pattern | Match karta hai |
|---|---|
| \`\\d\` / \`\\D\` | ek digit / non-digit |
| \`\\w\` / \`\\W\` | word character (letter, digit, _) / baaki kuch |
| \`\\s\` / \`\\S\` | whitespace / non-whitespace |
| \`.\` | nayi line ke alawa koi bhi character |
| \`[aeiou]\`, \`[a-z]\`, \`[^0-9]\` | inme se ek / range / ye NAHI |
| \`*\` \`+\` \`?\` | pichhla item 0 ya zyada / 1 ya zyada / 0 ya 1 |
| \`{3}\`, \`{2,4}\` | bilkul 3 / 2 se 4 |
| \`^\` / \`$\` | text ki shuruaat / ant |
| \`\\b\` | shabd ki seema |
| \`( )\` | group (jo match hua use pakadta hai) |
| \`a\\|b\` | a ya b |
| \`\\.\`, \`\\+\` | asli dot, plus (special characters escape karo) |

**Functions:** \`re.search\` (kahin bhi pehla match), \`re.match\` (sirf shuru mein), \`re.fullmatch\` (poora text), \`re.findall\` (saare matches list mein), \`re.finditer\` (match objects), \`re.sub\` (replace), \`re.split\` (pattern par todo), \`re.compile\` (pattern dobara use). Flag \`re.IGNORECASE\` (\`re.I\`) case ignore karta hai.` },

    { h: { en: 'search, findall and fullmatch', hi: 'search, findall aur fullmatch' } },
    { title: { en: 'Finding numbers, hashtags and validating a PIN', hi: 'Numbers, hashtags dhoondhna aur PIN validate karna' },
      code: c`import re

text = "Order #4521 shipped on 15-08-2025 to PIN 221005. Total Rs 1,299. #fast #python"
m = re.search(r"\d+", text)
print(m.group(), m.start(), m.end())

print(re.findall(r"\d+", text))
print(re.findall(r"#\w+", text))
print(re.findall(r"\b\d{6}\b", text))

for pin in ["221005", "22100", "22100a", "0221005"]:
    print(pin, bool(re.fullmatch(r"[1-9]\d{5}", pin)))` },
    { how: { en: `- **Line 4** \`\\d+\` = one or more digits; \`search\` returns the **first** match as a match object: "4521" at positions 1–5.
- **Line 7** \`findall\` returns **every** match as a list of strings: ['4521', '15', '08', '2025', '221005', '1', '299'] (the comma splits 1,299).
- **Line 8** a # followed by word characters → ['#4521', '#fast', '#python'].
- **Line 9** \`\\b\\d{6}\\b\` = exactly six digits standing alone → ['221005'].
- **Lines 11–12** \`fullmatch\` checks the **whole** string: an Indian PIN is 6 digits not starting with 0 → True, False, False, False.`,
      hi: `- **Line 4** \`\\d+\` = ek ya zyada digits; \`search\` **pehla** match, match object ki tarah lautata hai: positions 1–5 par "4521".
- **Line 7** \`findall\` **har** match strings ki list mein lautata hai: ['4521', '15', '08', '2025', '221005', '1', '299'] (comma 1,299 ko tod deta hai).
- **Line 8** # ke baad word characters → ['#4521', '#fast', '#python'].
- **Line 9** \`\\b\\d{6}\\b\` = akele khade bilkul chhah digits → ['221005'].
- **Line 11–12** \`fullmatch\` **poori** string check karta hai: Indian PIN 6 digits ka hai jo 0 se shuru na ho → True, False, False, False.` } },

    { h: { en: 'Groups: pulling out the parts', hi: 'Groups: hisse nikaalna' } },
    { title: { en: 'Dates, emails and named groups', hi: 'Dates, emails aur named groups' },
      code: c`import re

m = re.search(r"(\d{2})-(\d{2})-(\d{4})", "Shipped on 15-08-2025 by road")
print(m.group(0), m.group(1), m.group(2), m.group(3), m.groups())

m = re.fullmatch(r"(?P<user>[\w.]+)@(?P<domain>[\w-]+\.[a-z]{2,})", "asha.devi@example.com")
print(m["user"], m["domain"], m.groupdict())

log = "ERROR 10:32 disk full; WARN 10:40 cpu high; ERROR 11:05 net down"
print(re.findall(r"(ERROR|WARN) (\d\d:\d\d)", log))
for m in re.finditer(r"ERROR (\d\d:\d\d) ([\w ]+)", log):
    print("At", m.group(1), "->", m.group(2))` },
    { how: { en: `- **Line 3** three groups in brackets capture day, month and year; \`group(0)\` is the whole match → 15-08-2025 15 08 2025 ('15', '08', '2025').
- **Line 6** **named groups** \`(?P<name>...)\` let you read parts by name → asha.devi example.com.
- **Line 10** with groups, \`findall\` returns **tuples** of the groups → [('ERROR', '10:32'), ('WARN', '10:40'), ('ERROR', '11:05')].
- **Lines 11–12** \`finditer\` gives full match objects one by one, so you can use positions and several groups.`,
      hi: `- **Line 3** brackets ke teen groups din, mahina aur saal pakadte hain; \`group(0)\` poora match → 15-08-2025 15 08 2025 ('15', '08', '2025').
- **Line 6** **named groups** \`(?P<name>...)\` hisson ko naam se padhne dete hain → asha.devi example.com.
- **Line 10** groups ke saath \`findall\` groups ke **tuples** lautata hai → [('ERROR', '10:32'), ('WARN', '10:40'), ('ERROR', '11:05')].
- **Line 11–12** \`finditer\` poore match objects ek-ek karke deta hai, taaki positions aur kai groups use kar sako.` } },

    { h: { en: 'sub and split: cleaning text', hi: 'sub aur split: text saaf karna' } },
    { title: { en: 'Replacing and splitting by pattern', hi: 'Pattern se replace aur split' },
      code: c`import re

messy = "  Python   is\tGREAT!!!   Learn it   now.  "
print(re.sub(r"\s+", " ", messy).strip())
print(re.sub(r"[^\w\s]", "", messy).lower().split())

phone = "My number is 98765-43210, office 0542 2370000"
print(re.sub(r"\d", "*", phone))
print(re.sub(r"(\d{5})-(\d{5})", r"\2-\1", phone))

print(re.split(r"[,;|]\s*", "apple, mango;kiwi |banana"))
print(re.sub(r"python", "Python", "python, PYTHON and Python", flags=re.I))` },
    { how: { en: `- **Line 4** squeeze every run of whitespace into one space.
- **Line 5** delete everything that's not a word character or space (punctuation), then lowercase and split into words: a typical NLP cleaning step.
- **Line 8** mask every digit.
- **Line 9** groups in the replacement: \`\\2-\\1\` swaps the two halves → 43210-98765.
- **Line 11** split on any of , ; | plus optional spaces → ['apple', 'mango', 'kiwi ', 'banana'] (note the space before | stays with "kiwi").
- **Line 12** \`flags=re.I\` ignores case → Python, Python and Python.`,
      hi: `- **Line 4** whitespace ke har silsile ko ek space banao.
- **Line 5** jo word character ya space nahi (punctuation) wo sab mitao, phir lowercase karke shabdon mein todo: NLP ka aam cleaning kadam.
- **Line 8** har digit chhupao.
- **Line 9** replacement mein groups: \`\\2-\\1\` dono hisse adla-badli karta hai → 43210-98765.
- **Line 11** , ; | mein se kisi par optional spaces samet todo → ['apple', 'mango', 'kiwi ', 'banana'] (dhyaan do | se pehle ka space "kiwi" ke saath reh jaata hai).
- **Line 12** \`flags=re.I\` case ignore karta hai → Python, Python and Python.` } },

    { h: { en: 'Greedy vs lazy, and compile', hi: 'Greedy vs lazy, aur compile' } },
    { title: { en: 'How much does .* take?', hi: '.* kitna leta hai?' },
      code: c`import re

html = "<b>Bold</b> and <i>italic</i>"
print(re.findall(r"<.*>", html))
print(re.findall(r"<.*?>", html))
print(re.findall(r"<(\w+)>", html))

email_re = re.compile(r"[\w.+-]+@[\w-]+\.[\w.]+")
for e in ["a@b.com", "bad@", "x.y+tag@mail.co.in"]:
    print(e, bool(email_re.fullmatch(e)))` },
    { how: { en: `- **Line 4** \`.*\` is **greedy**: it grabs as much as possible, from the first < to the **last** > → one big match.
- **Line 5** \`.*?\` is **lazy**: as little as possible → each tag separately ['<b>', '</b>', '<i>', '</i>'].
- **Line 6** opening tag names only → ['b', 'i'].
- **Lines 8–10** \`re.compile\` builds a pattern object once; use it many times (cleaner and slightly faster) → True False True. (Real email validation is very complex; patterns like this catch obvious mistakes.)`,
      hi: `- **Line 4** \`.*\` **greedy** hai: jitna ho sake utna leta hai, pehle < se **aakhri** > tak → ek bada match.
- **Line 5** \`.*?\` **lazy** hai: jitna kam ho sake → har tag alag ['<b>', '</b>', '<i>', '</i>'].
- **Line 6** sirf opening tag naam → ['b', 'i'].
- **Line 8–10** \`re.compile\` pattern object ek baar banata hai; kai baar use karo (saaf aur thoda tez) → True False True. (Asli email validation bahut complex hai; aise patterns saaf galtiyaan pakadte hain.)` } },
    { tip: { en: `Regex is powerful but hard to read. Prefer string methods (\`startswith\`, \`isdigit\`, \`split\`, \`replace\`) when they're enough, and test patterns on many examples (sites like regex101 explain each part). Use \`re.VERBOSE\` to write long patterns over several lines with comments.`,
      hi: `Regex taaqatwar hai par padhne mein mushkil. Jab string methods (\`startswith\`, \`isdigit\`, \`split\`, \`replace\`) kaafi hon to wahi use karo, aur patterns ko kai examples par test karo (regex101 jaisi sites har hissa samjhaati hain). Lambe patterns ko comments ke saath kai lines mein likhne ke liye \`re.VERBOSE\` use karo.` } },

    { h: { en: 'Practice: quick check', hi: 'Practice: jaldi check' } },
    { quiz: [
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'import re\nprint(re.findall(r"\\d+", "a1b22c333"))', answer: "['1', '22', '333']", out: true, why: { en: 'Runs of digits.', hi: 'Digits ke silsile.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'import re\nprint(bool(re.fullmatch(r"\\d{4}", "12345")))', answer: 'False', out: true, why: { en: 'fullmatch needs exactly 4 digits for the whole string.', hi: 'fullmatch ko poori string mein bilkul 4 digits chahiye.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'import re\nprint(bool(re.search(r"\\d{4}", "12345")))', answer: 'True', out: true, why: { en: 'search finds 4 digits somewhere.', hi: 'search kahin bhi 4 digits dhoondhta hai.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'import re\nprint(re.sub(r"\\s+", "-", "a  b   c"))', answer: 'a-b-c', out: true, why: { en: 'Each run of spaces becomes one dash.', hi: 'Spaces ka har silsila ek dash.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'import re\nm = re.search(r"(\\w+)@(\\w+)", "mail asha@site now")\nprint(m.group(2))', answer: 'site', out: true, why: { en: 'The second group.', hi: 'Doosra group.' } },
      { q: { en: 'Which pattern matches a literal dot?', hi: 'Kaunsa pattern asli dot match karta hai?' }, options: ['r"."', 'r"\\."', 'r"[.]+?"'], answer: 1, why: { en: 'A plain . means "any character"; escape it.', hi: 'Saada . matlab "koi bhi character"; escape karo.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'import re\nprint(re.findall(r"<.*?>", "<a><b>"))', answer: "['<a>', '<b>']", out: true, why: { en: 'Lazy matching takes the smallest match.', hi: 'Lazy matching sabse chhota match leta hai.' } },
    ] },

    { h: { en: 'Practice: write the code', hi: 'Practice: code likho' } },
    { exercise: { task: { en: 'Print all the numbers (runs of digits) in `text` as a list of ints.', hi: '`text` ke saare numbers (digits ke silsile) ints ki list ki tarah print karo.' }, starter: 'import re\ntext = "I bought 3 pens for 45 rupees and 12 pencils"\n',
      test: c`import re
for v in ["I bought 3 pens for 45 rupees and 12 pencils", "none here", "2025-08-15"]:
    assert rerun(text=v) == str([int(x) for x in re.findall(r"\d+", v)])`, solution: 'import re\ntext = "I bought 3 pens for 45 rupees and 12 pencils"\nprint([int(x) for x in re.findall(r"\\d+", text)])' } },
    { exercise: { task: { en: 'Print all hashtags in `post` (a # followed by word characters), lowercased, as a list.', hi: '`post` ke saare hashtags (# ke baad word characters) lowercase karke list ki tarah print karo.' }, starter: 'import re\npost = "Loving #Python and #DataScience! #100DaysOfCode #python"\n',
      test: c`import re
for v in ["Loving #Python and #DataScience! #100DaysOfCode #python", "no tags"]:
    assert rerun(post=v) == str([t.lower() for t in re.findall(r"#\w+", v)])`, solution: 'import re\npost = "Loving #Python and #DataScience! #100DaysOfCode #python"\nprint([t.lower() for t in re.findall(r"#\\w+", post)])' } },
    { exercise: { task: { en: 'Write `is_mobile(s)` returning True for a valid Indian mobile number: exactly 10 digits starting with 6, 7, 8 or 9, optionally preceded by `+91` or `0` (use `re.fullmatch`).', hi: '`is_mobile(s)` likho jo sahi Indian mobile number par True de: bilkul 10 digits jo 6, 7, 8 ya 9 se shuru hon, pehle optional `+91` ya `0` (`re.fullmatch` use karo).' }, starter: 'import re\n\ndef is_mobile(s):\n    pass\n',
      test: c`cases = {"9876543210": True, "+919876543210": True, "09876543210": True, "5876543210": False, "987654321": False, "98765 43210": False, "+91987654321a": False}
for s, w in cases.items():
    assert is_mobile(s) == w, f"is_mobile({s!r}) should be {w}"`, solution: 'import re\n\ndef is_mobile(s):\n    return bool(re.fullmatch(r"(\\+91|0)?[6-9]\\d{9}", s))' } },
    { exercise: { task: { en: 'Write `is_pan(s)` returning True if `s` matches the PAN pattern: 5 capital letters, 4 digits, 1 capital letter.', hi: '`is_pan(s)` likho jo `s` PAN pattern se match kare to True de: 5 capital letters, 4 digits, 1 capital letter.' }, starter: 'import re\n\ndef is_pan(s):\n    pass\n',
      test: c`for s, w in {"ABCDE1234F": True, "abcde1234f": False, "ABCD12345F": False, "ABCDE1234": False, "ABCDE1234FG": False}.items():
    assert is_pan(s) == w, f"is_pan({s!r}) should be {w}"`, solution: 'import re\n\ndef is_pan(s):\n    return bool(re.fullmatch(r"[A-Z]{5}\\d{4}[A-Z]", s))' } },
    { exercise: { task: { en: 'Extract every date written as `DD-MM-YYYY` in `text` and print them converted to `YYYY/MM/DD`, one per line (use groups).', hi: '`text` mein `DD-MM-YYYY` mein likhi har date nikaalo aur `YYYY/MM/DD` mein badal kar, har line mein ek print karo (groups use karo).' }, starter: 'import re\ntext = "Exam on 15-03-2025, result 30-04-2025, admission 01-06-2025."\n',
      test: c`import re
for v in ["Exam on 15-03-2025, result 30-04-2025, admission 01-06-2025.", "x 9-9-99 y 01-01-2000"]:
    assert rerun(text=v) == "\n".join(f"{y}/{m}/{d}" for d, m, y in re.findall(r"(\d{2})-(\d{2})-(\d{4})", v))`, solution: 'import re\ntext = "Exam on 15-03-2025, result 30-04-2025, admission 01-06-2025."\nfor d, m, y in re.findall(r"(\\d{2})-(\\d{2})-(\\d{4})", text):\n    print(f"{y}/{m}/{d}")' } },
    { exercise: { task: { en: 'Squeeze all runs of whitespace in `text` into single spaces and strip the ends, using `re.sub`. Print the result.', hi: '`re.sub` se `text` ke whitespace ke saare silsile ek space banao aur ends strip karo. Result print karo.' }, starter: 'import re\ntext = "  too    many \\t  spaces \\n here  "\n',
      test: c`for v in ["  too    many \t  spaces \n here  ", "ok"]:
    assert rerun(text=v) == " ".join(v.split())`, solution: 'import re\ntext = "  too    many \\t  spaces \\n here  "\nprint(re.sub(r"\\s+", " ", text).strip())' } },
    { exercise: { task: { en: 'Remove all punctuation from `review` (keep letters, digits and spaces) with `re.sub`, lowercase it, and print the list of words.', hi: '`re.sub` se `review` ki saari punctuation hatao (letters, digits aur spaces rakho), lowercase karo, aur shabdon ki list print karo.' }, starter: 'import re\nreview = "Great phone!!! Battery: 5000mAh, camera... superb :)"\n',
      test: c`import re
for v in ["Great phone!!! Battery: 5000mAh, camera... superb :)", "OK."]:
    assert rerun(review=v) == str(re.sub(r"[^\w\s]", "", v).lower().split())`, solution: 'import re\nreview = "Great phone!!! Battery: 5000mAh, camera... superb :)"\nprint(re.sub(r"[^\\w\\s]", "", review).lower().split())' } },
    { exercise: { task: { en: 'Mask every email address in `text` as `[email]` and every 10-digit number as `[phone]`. Print the result.', hi: '`text` ke har email address ko `[email]` aur har 10-digit number ko `[phone]` se chhupao. Result print karo.' }, starter: 'import re\ntext = "Contact asha@example.com or 9876543210, backup ravi.k@mail.in"\n',
      test: c`import re
v = "Contact asha@example.com or 9876543210, backup ravi.k@mail.in"
want = re.sub(r"\b\d{10}\b", "[phone]", re.sub(r"[\w.+-]+@[\w-]+\.[\w.]+", "[email]", v))
assert rerun() == want`, solution: 'import re\ntext = "Contact asha@example.com or 9876543210, backup ravi.k@mail.in"\ntext = re.sub(r"[\\w.+-]+@[\\w-]+\\.[\\w.]+", "[email]", text)\ntext = re.sub(r"\\b\\d{10}\\b", "[phone]", text)\nprint(text)' } },
    { exercise: { task: { en: 'Split `data` on commas, semicolons or pipes, each optionally followed by spaces, with `re.split`. Print the list.', hi: '`re.split` se `data` ko commas, semicolons ya pipes par todo, har ek ke baad optional spaces. List print karo.' }, starter: 'import re\ndata = "apple, mango;kiwi|  banana ,grape"\n',
      test: c`import re
assert rerun() == str(re.split(r"[,;|]\s*", "apple, mango;kiwi|  banana ,grape"))`, solution: 'import re\ndata = "apple, mango;kiwi|  banana ,grape"\nprint(re.split(r"[,;|]\\s*", data))' } },
    { exercise: { task: { en: 'Use `re.finditer` on `log` to print every ERROR time and message as `HH:MM message`, one per line.', hi: '`log` par `re.finditer` se har ERROR ka time aur message `HH:MM message` ki tarah, har line mein ek print karo.' }, starter: 'import re\nlog = "ERROR 10:32 disk full; WARN 10:40 cpu high; ERROR 11:05 net down"\n',
      test: c`assert rerun() == "10:32 disk full\n11:05 net down"`, solution: 'import re\nlog = "ERROR 10:32 disk full; WARN 10:40 cpu high; ERROR 11:05 net down"\nfor m in re.finditer(r"ERROR (\\d\\d:\\d\\d) ([\\w ]+)", log):\n    print(m.group(1), m.group(2))' } },
    { exercise: { task: { en: 'Parse `line` like `name=Asha; age=21; city=Delhi` into a dict with `re.findall(r"(\\w+)=(\\w+)", ...)` and print it.', hi: '`name=Asha; age=21; city=Delhi` jaisi `line` ko `re.findall(r"(\\w+)=(\\w+)", ...)` se dict mein padho aur print karo.' }, starter: 'import re\nline = "name=Asha; age=21; city=Delhi"\n',
      test: c`for v, w in [("name=Asha; age=21; city=Delhi", "{'name': 'Asha', 'age': '21', 'city': 'Delhi'}"), ("a=1", "{'a': '1'}")]:
    assert rerun(line=v) == w`, solution: 'import re\nline = "name=Asha; age=21; city=Delhi"\nprint(dict(re.findall(r"(\\w+)=(\\w+)", line)))' } },
    { exercise: { task: { en: 'Write `strong_password(p)` using regex searches: at least 8 characters, a lowercase letter, an uppercase letter, a digit and a symbol (`[^\\w\\s]`).', hi: 'Regex searches se `strong_password(p)` likho: kam se kam 8 characters, ek lowercase letter, ek uppercase letter, ek digit aur ek symbol (`[^\\w\\s]`).' }, starter: 'import re\n\ndef strong_password(p):\n    pass\n',
      test: c`cases = {"Abcdef1!": True, "abcdef1!": False, "ABCDEF1!": False, "Abcdefg!": False, "Abcdefg1": False, "Ab1!": False}
for p, w in cases.items():
    assert strong_password(p) == w, f"strong_password({p!r}) should be {w}"`, solution: 'import re\n\ndef strong_password(p):\n    return (len(p) >= 8 and bool(re.search(r"[a-z]", p)) and bool(re.search(r"[A-Z]", p))\n            and bool(re.search(r"\\d", p)) and bool(re.search(r"[^\\w\\s]", p)))' } },
    { exercise: { task: { en: 'Swap first and last names in `names` (each `First Last`) to `Last, First` using `re.sub` with groups. Print the result.', hi: '`re.sub` ke groups se `names` (har ek `First Last`) mein pehla aur aakhri naam `Last, First` mein badlo. Result print karo.' }, starter: 'import re\nnames = "Asha Devi\\nRavi Kumar\\nMeera Iyer"\n',
      test: c`assert rerun() == "Devi, Asha\nKumar, Ravi\nIyer, Meera"`, solution: 'import re\nnames = "Asha Devi\\nRavi Kumar\\nMeera Iyer"\nprint(re.sub(r"(\\w+) (\\w+)", r"\\2, \\1", names))' } },
    { exercise: { task: { en: 'Count how many times the word `data` appears in `text` as a whole word, ignoring case (use `\\b` and `re.I`). "database" should not count.', hi: '`text` mein shabd `data` poore shabd ki tarah, case ignore karke, kitni baar aata hai gino (`\\b` aur `re.I` use karo). "database" nahi ginna.' }, starter: 'import re\ntext = "Data is new oil. Big DATA needs a database. data, data!"\n',
      test: c`import re
for v in ["Data is new oil. Big DATA needs a database. data, data!", "metadata"]:
    assert rerun(text=v) == str(len(re.findall(r"\bdata\b", v, re.I)))`, solution: 'import re\ntext = "Data is new oil. Big DATA needs a database. data, data!"\nprint(len(re.findall(r"\\bdata\\b", text, re.I)))' } },
    { exercise: { task: { en: 'Extract all prices like `Rs 1,299` or `Rs 45.50` from `text`, convert them to floats (remove commas) and print their total rounded to 2 decimals.', hi: '`text` se `Rs 1,299` ya `Rs 45.50` jaise saare prices nikaalo, floats banao (commas hatao) aur unka total 2 decimal round karke print karo.' }, starter: 'import re\ntext = "Pen Rs 45.50, Bag Rs 1,299 and Book Rs 350"\n',
      test: c`import re
v = "Pen Rs 45.50, Bag Rs 1,299 and Book Rs 350"
vals = [float(x.replace(",", "")) for x in re.findall(r"Rs ([\d,]+(?:\.\d+)?)", v)]
assert rerun() == str(round(sum(vals), 2))`, solution: 'import re\ntext = "Pen Rs 45.50, Bag Rs 1,299 and Book Rs 350"\nprices = [float(p.replace(",", "")) for p in re.findall(r"Rs ([\\d,]+(?:\\.\\d+)?)", text)]\nprint(round(sum(prices), 2))' } },
    { exercise: { task: { en: 'Compile an email pattern once with `re.compile` and print the valid emails from `emails` as a list (use `fullmatch`).', hi: '`re.compile` se email pattern ek baar compile karo aur `emails` mein se valid emails list ki tarah print karo (`fullmatch` use karo).' }, starter: 'import re\nemails = ["a@b.com", "bad@", "x.y+tag@mail.co.in", "no at.com", "u@site.org"]\n',
      test: c`import linecache
assert "re.compile" in "".join(linecache.getlines("main.py")), "Use re.compile"
assert rerun() == "['a@b.com', 'x.y+tag@mail.co.in', 'u@site.org']"`, solution: 'import re\nemails = ["a@b.com", "bad@", "x.y+tag@mail.co.in", "no at.com", "u@site.org"]\npattern = re.compile(r"[\\w.+-]+@[\\w-]+\\.[\\w.]+")\nprint([e for e in emails if pattern.fullmatch(e)])' } },
  ],
};
