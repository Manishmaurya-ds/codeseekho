// Python › Working with text › 2. Indexing and slicing. Original lesson written for CodeSeekho.
const c = String.raw;

export default {
  id: 'string-indexing',
  title: { en: 'Indexing and slicing strings', hi: 'Strings ki indexing aur slicing' },
  blocks: [
    { en: `Every character in a string has a **position number** called its **index**. With indexes you can pick out one character (\`s[0]\`) or cut out a piece (\`s[2:5]\`, called a **slice**). This is how programs read the first letter of a name, the last 4 digits of a card number, the year from a date like "2025-08-15", or the file extension from "photo.jpg".

The exact same indexing and slicing rules work on **lists, tuples** and later on NumPy arrays and pandas data, so learning them well here pays off everywhere.`,
      hi: `String ke har character ka ek **position number** hota hai jise **index** kehte hain. Index se ek character nikaal sakte ho (\`s[0]\`) ya ek tukda kaat sakte ho (\`s[2:5]\`, ise **slice** kehte hain). Programs isi se naam ka pehla letter, card number ke aakhri 4 digits, "2025-08-15" jaisi date se saal, ya "photo.jpg" se file extension padhte hain.

Bilkul yahi indexing aur slicing niyam **lists, tuples** aur aage NumPy arrays aur pandas data par bhi chalte hain, isliye yahan acche se seekhna har jagah kaam aayega.` },

    { h: { en: 'Positive and negative indexes', hi: 'Positive aur negative indexes' } },
    { en: `Indexes **start at 0**, not 1. For \`s = "PYTHON"\`:

| Character | P | Y | T | H | O | N |
|---|---|---|---|---|---|---|
| Index from the start | 0 | 1 | 2 | 3 | 4 | 5 |
| Index from the end | -6 | -5 | -4 | -3 | -2 | -1 |

- \`s[0]\` → "P" (first), \`s[3]\` → "H".
- **Negative** indexes count from the end: \`s[-1]\` → "N" (always the last character), \`s[-2]\` → "O".
- The last positive index is \`len(s) - 1\`. Asking for \`s[6]\` here gives **IndexError: string index out of range**.`,
      hi: `Index **0 se shuru** hota hai, 1 se nahi. \`s = "PYTHON"\` ke liye:

| Character | P | Y | T | H | O | N |
|---|---|---|---|---|---|---|
| Shuru se index | 0 | 1 | 2 | 3 | 4 | 5 |
| End se index | -6 | -5 | -4 | -3 | -2 | -1 |

- \`s[0]\` → "P" (pehla), \`s[3]\` → "H".
- **Negative** index end se ginta hai: \`s[-1]\` → "N" (hamesha aakhri character), \`s[-2]\` → "O".
- Aakhri positive index \`len(s) - 1\` hai. Yahan \`s[6]\` maangne par **IndexError: string index out of range** aata hai.` },
    { title: { en: 'Picking single characters', hi: 'Ek-ek character nikaalna' },
      code: c`s = "PYTHON"
print(s[0], s[1], s[5])
print(s[-1], s[-2], s[-6])
print(s[len(s) - 1])

name = "Manish"
print("Initial:", name[0])
print("Last letter:", name[-1])` },
    { how: { en: `- **Line 2** positions 0, 1, 5 → P Y N.
- **Line 3** from the end: −1 is N, −2 is O, −6 is P (the first).
- **Line 4** \`len(s) - 1\` = 5, the last valid index → N. \`s[-1]\` is the shorter way.
- **Lines 7–8** first and last letter of a name: M and h.`,
      hi: `- **Line 2** position 0, 1, 5 → P Y N.
- **Line 3** end se: −1 N hai, −2 O, −6 P (pehla).
- **Line 4** \`len(s) - 1\` = 5, aakhri sahi index → N. \`s[-1]\` chhota tareeka hai.
- **Line 7–8** naam ka pehla aur aakhri letter: M aur h.` } },
    { run: false, title: { en: 'Error: index out of range', hi: 'Error: index range ke bahar' },
      code: c`s = "PYTHON"
print(s[6])
# IndexError: string index out of range` },

    { h: { en: 'Slicing: s[start:stop]', hi: 'Slicing: s[start:stop]' } },
    { en: `\`s[start:stop]\` gives the characters **from \`start\` up to, but not including, \`stop\`**. The number of characters you get is \`stop - start\`.

- \`s[1:4]\` → positions 1, 2, 3.
- Leave out \`start\` to begin at the start: \`s[:3]\` = the first 3 characters.
- Leave out \`stop\` to go to the end: \`s[3:]\` = everything from position 3.
- \`s[:]\` is a copy of the whole string.
- \`s[:n] + s[n:]\` always gives back \`s\`. That's why "stop is not included" is so handy.
- Slices **never** raise IndexError: \`s[2:100]\` simply stops at the end, and \`s[10:20]\` on a short string is just \`""\`.`,
      hi: `\`s[start:stop]\` **\`start\` se \`stop\` tak, par \`stop\` ko chhod kar** characters deta hai. Kitne characters milenge = \`stop - start\`.

- \`s[1:4]\` → position 1, 2, 3.
- \`start\` chhod do to shuru se: \`s[:3]\` = pehle 3 characters.
- \`stop\` chhod do to end tak: \`s[3:]\` = position 3 se sab kuch.
- \`s[:]\` poori string ki copy.
- \`s[:n] + s[n:]\` hamesha \`s\` wapas deta hai. Isiliye "stop shaamil nahi" itna kaam ka hai.
- Slices **kabhi** IndexError nahi dete: \`s[2:100]\` end par ruk jaata hai, aur chhoti string par \`s[10:20]\` bas \`""\` hai.` },
    { title: { en: 'Cutting pieces out', hi: 'Tukde kaatna' },
      code: c`s = "PYTHON"
print(s[1:4])
print(s[:3], s[3:])
print(s[:3] + s[3:])
print(s[2:100], "|" + s[10:20] + "|")

date = "2025-08-15"
print("Year:", date[:4])
print("Month:", date[5:7])
print("Day:", date[8:])` },
    { how: { en: `- **Line 2** positions 1–3 → YTH (3 characters = 4 − 1).
- **Line 3** first three PYT and the rest HON.
- **Line 4** the two halves join back into PYTHON.
- **Line 5** a stop past the end is fine → THON; a slice completely outside → empty string (shown between the bars).
- **Lines 8–10** a date in a fixed format: year is positions 0–3, month 5–6, day 8 to the end. Data scientists slice dates and IDs like this all the time.`,
      hi: `- **Line 2** position 1–3 → YTH (3 characters = 4 − 1).
- **Line 3** pehle teen PYT aur baaki HON.
- **Line 4** dono hisse jud kar phir PYTHON.
- **Line 5** end se aage stop chalta hai → THON; poori tarah bahar slice → empty string (bars ke beech).
- **Line 8–10** fixed format ki date: saal position 0–3, mahina 5–6, din 8 se end tak. Data scientists dates aur IDs aise hi slice karte hain.` } },

    { h: { en: 'Negative numbers in slices', hi: 'Slices mein negative numbers' } },
    { en: `Negative indexes work in slices too, which is perfect for "the last few characters":

- \`s[-3:]\` → the **last 3** characters.
- \`s[:-3]\` → everything **except** the last 3.
- \`s[1:-1]\` → drop the first and the last character (e.g. remove brackets or quotes around text).`,
      hi: `Slices mein bhi negative index chalte hain, "aakhri kuch characters" ke liye perfect:

- \`s[-3:]\` → **aakhri 3** characters.
- \`s[:-3]\` → aakhri 3 **chhod kar** sab.
- \`s[1:-1]\` → pehla aur aakhri character hatao (jaise text ke aas-paas brackets ya quotes hatana).` },
    { title: { en: 'Last digits, extensions and brackets', hi: 'Aakhri digits, extensions aur brackets' },
      code: c`card = "4386112233447788"
print("Card ending in", card[-4:])
print("*" * 12 + card[-4:])

file = "report.pdf"
print(file[-3:], file[:-4])

tag = "[python]"
print(tag[1:-1])` },
    { how: { en: `- **Line 2** the last 4 digits: 7788. **Line 3** a masked card number, as payment apps show it: 12 stars + 7788.
- **Line 6** the last 3 characters are the extension "pdf"; everything except the last 4 (".pdf") is the name "report".
- **Line 9** removes the first "[" and last "]" → python.`,
      hi: `- **Line 2** aakhri 4 digits: 7788. **Line 3** masked card number, jaise payment apps dikhate hain: 12 stars + 7788.
- **Line 6** aakhri 3 characters extension "pdf"; aakhri 4 (".pdf") chhod kar naam "report".
- **Line 9** pehla "[" aur aakhri "]" hatata hai → python.` } },

    { h: { en: 'Steps: s[start:stop:step]', hi: 'Steps: s[start:stop:step]' } },
    { en: `A third number, the **step**, says how far to jump each time (default 1):

- \`s[::2]\` → every 2nd character (positions 0, 2, 4, ...).
- \`s[1::2]\` → every 2nd character starting at position 1.
- \`s[::-1]\` → step backwards through the whole string: **the string reversed**. This is the famous one-line way to reverse text and to check palindromes.
- With a negative step, start should be bigger than stop: \`s[4:1:-1]\` → positions 4, 3, 2.`,
      hi: `Teesra number **step** batata hai ki har baar kitna koodna hai (default 1):

- \`s[::2]\` → har doosra character (position 0, 2, 4, ...).
- \`s[1::2]\` → position 1 se shuru karke har doosra character.
- \`s[::-1]\` → poori string mein peeche ki taraf chalo: **string ulti**. Text ulta karne aur palindrome check karne ka mashhoor ek-line tareeka.
- Negative step mein start, stop se bada hona chahiye: \`s[4:1:-1]\` → position 4, 3, 2.` },
    { title: { en: 'Skipping and reversing', hi: 'Chhodna aur ulta karna' },
      code: c`s = "ABCDEFGH"
print(s[::2], s[1::2])
print(s[::3])
print(s[::-1])
print(s[4:1:-1])
print(s[-1:-4:-1])

word = "level"
print(word == word[::-1])
word = "python"
print(word == word[::-1])` },
    { how: { en: `- **Line 2** even positions ACEG, odd positions BDFH.
- **Line 3** every 3rd: ADG.
- **Line 4** reversed: HGFEDCBA.
- **Line 5** positions 4, 3, 2 → EDC.
- **Line 6** the last three in reverse → HGF.
- **Lines 9 and 11** a word is a **palindrome** if it equals its reverse: "level" is (True), "python" isn't (False).`,
      hi: `- **Line 2** even positions ACEG, odd positions BDFH.
- **Line 3** har teesra: ADG.
- **Line 4** ulta: HGFEDCBA.
- **Line 5** position 4, 3, 2 → EDC.
- **Line 6** aakhri teen ulte → HGF.
- **Line 9 aur 11** shabd **palindrome** hai agar wo apne ulte ke barabar ho: "level" hai (True), "python" nahi (False).` } },
    { title: { en: 'Rotating a string', hi: 'String ko rotate karna' },
      code: c`s = "abcdef"
k = 2
print(s[k:] + s[:k])
print(s[-k:] + s[:-k])

print("bcdefa" in s + s)` },
    { how: { en: `- **Line 3** rotate left by 2: move the first 2 characters to the end → cdefab.
- **Line 4** rotate right by 2: move the last 2 to the front → efabcd.
- **Line 6** a classic interview trick: every rotation of \`s\` appears inside \`s + s\` ("abcdefabcdef"), so checking "is B a rotation of A?" takes one line.`,
      hi: `- **Line 3** 2 se left rotate: pehle 2 characters end mein → cdefab.
- **Line 4** 2 se right rotate: aakhri 2 aage → efabcd.
- **Line 6** interview ki classic trick: \`s\` ka har rotation \`s + s\` ("abcdefabcdef") mein milta hai, isliye "kya B, A ka rotation hai?" ek line mein.` } },
    { tip: { en: `Slices create **new** strings; the original never changes (strings are immutable). To "edit" position i, build a new string: \`s[:i] + "X" + s[i+1:]\`.`,
      hi: `Slices **nayi** strings banate hain; original kabhi nahi badalta (strings immutable). Position i ko "badalne" ke liye nayi string banao: \`s[:i] + "X" + s[i+1:]\`.` } },

    { h: { en: 'Practice: quick check', hi: 'Practice: jaldi check' } },
    { quiz: [
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 's = "CodeSeekho"\nprint(s[4])', answer: 'S', out: true, why: { en: 'C=0, o=1, d=2, e=3, S=4.', hi: 'C=0, o=1, d=2, e=3, S=4.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 's = "CodeSeekho"\nprint(s[-2])', answer: 'h', out: true, why: { en: '-1 is o, -2 is h.', hi: '-1 o hai, -2 h.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 's = "CodeSeekho"\nprint(s[0:4])', options: ['Code', 'CodeS', 'ode', 'odeS'], answer: 0, out: true, why: { en: 'Positions 0 to 3; 4 is not included.', hi: 'Position 0 se 3; 4 shaamil nahi.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 's = "CodeSeekho"\nprint(s[4:])', answer: 'Seekho', out: true, why: { en: 'From position 4 to the end.', hi: 'Position 4 se end tak.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 's = "abcdef"\nprint(s[-3:])', answer: 'def', out: true, why: { en: 'The last three characters.', hi: 'Aakhri teen characters.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 's = "abcdef"\nprint(s[::2])', options: ['ace', 'bdf', 'ab', 'abcdef'], answer: 0, out: true, why: { en: 'Positions 0, 2, 4.', hi: 'Position 0, 2, 4.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print("stressed"[::-1])', answer: 'desserts', out: true, why: { en: 'Step -1 reverses the string.', hi: 'Step -1 string ulti karta hai.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 's = "abc"\nprint(s[1:50])', options: ['bc', 'IndexError', 'abc', 'b'], answer: 0, out: true, why: { en: 'Slices stop at the end; they never raise IndexError.', hi: 'Slices end par ruk jaate hain; IndexError nahi dete.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 's = "abcdef"\nprint(len(s[1:4]))', answer: '3', out: true, why: { en: 'stop − start = 4 − 1.', hi: 'stop − start = 4 − 1.' } },
      { q: { en: 'Which expressions give the last character of a non-empty string s? (choose all)', hi: 'Non-empty string s ka aakhri character kaun dete hain? (sab chuno)' }, options: ['s[-1]', 's[len(s) - 1]', 's[len(s)]', 's[-1:]'], answer: [0, 1, 3], why: { en: 's[len(s)] is one past the end → IndexError. s[-1:] is a slice of length 1, the same text.', hi: 's[len(s)] end se ek aage → IndexError. s[-1:] length 1 ka slice, wahi text.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 's = "python"\nprint(s[:2] + s[2:] == s)', options: ['True', 'False'], answer: 0, out: true, why: { en: 's[:n] + s[n:] always rebuilds s.', hi: 's[:n] + s[n:] hamesha s wapas banata hai.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 's = "0123456789"\nprint(s[8:2:-2])', answer: '864', out: true, why: { en: 'Positions 8, 6, 4 (stop 2 is not included).', hi: 'Position 8, 6, 4 (stop 2 shaamil nahi).' } },
    ] },

    { h: { en: 'Practice: write the code', hi: 'Practice: code likho' } },
    { exercise: { task: { en: 'Print the first and the last character of `word`, separated by a space.', hi: '`word` ka pehla aur aakhri character space ke saath print karo.' }, starter: 'word = "Python"\n',
      test: c`for v in ["Python", "a", "CodeSeekho"]:
    assert rerun(word=v) == f"{v[0]} {v[-1]}"`, solution: 'word = "Python"\nprint(word[0], word[-1])' } },
    { exercise: { task: { en: 'Print the initials of `first` and `last` names joined with a dot, e.g. `M.M.`', hi: '`first` aur `last` naam ke initials dot ke saath print karo, jaise `M.M.`' }, starter: 'first = "Manish"\nlast = "Maurya"\n',
      test: c`for f, l in [("Manish", "Maurya"), ("asha", "devi"), ("R", "K")]:
    assert rerun(first=f, last=l) == f"{f[0]}.{l[0]}."`, solution: 'first = "Manish"\nlast = "Maurya"\nprint(first[0] + "." + last[0] + ".")' } },
    { exercise: { task: { en: 'Print the **middle** character of `word` (its length is odd). Hint: the middle index is `len(word) // 2`.', hi: '`word` ka **beech** wala character print karo (length odd hai). Hint: beech ka index `len(word) // 2`.' }, starter: 'word = "radar"\n',
      test: c`for v in ["radar", "abcdefg", "x", "python!"]:
    assert rerun(word=v) == v[len(v) // 2]`, solution: 'word = "radar"\nprint(word[len(word) // 2])' } },
    { exercise: { task: { en: 'Print the first 3 characters of `s`, then on the next line everything after the first 3.', hi: '`s` ke pehle 3 characters, phir agli line mein pehle 3 ke baad ka sab print karo.' }, starter: 's = "Bengaluru"\n',
      test: c`for v in ["Bengaluru", "abcd", "Python"]:
    assert rerun(s=v) == f"{v[:3]}\n{v[3:]}"`, solution: 's = "Bengaluru"\nprint(s[:3])\nprint(s[3:])' } },
    { exercise: { task: { en: 'Show only the last 4 digits of the phone number: print `******` followed by them (6 stars + last 4).', hi: 'Phone number ke sirf aakhri 4 digits dikhao: `******` ke baad wo print karo (6 stars + aakhri 4).' }, starter: 'phone = "9876543210"\n',
      test: c`for v in ["9876543210", "1234567890"]:
    assert rerun(phone=v) == "******" + v[-4:]`, solution: 'phone = "9876543210"\nprint("******" + phone[-4:])' } },
    { exercise: { task: { en: '`date` is written as `DD-MM-YYYY`. Print it as `YYYY/MM/DD`.', hi: '`date` `DD-MM-YYYY` mein likhi hai. Use `YYYY/MM/DD` ki tarah print karo.' }, starter: 'date = "15-08-2025"\n',
      test: c`for v in ["15-08-2025", "01-01-2000", "31-12-1999"]:
    assert rerun(date=v) == f"{v[6:]}/{v[3:5]}/{v[:2]}"`, solution: 'date = "15-08-2025"\nprint(date[6:] + "/" + date[3:5] + "/" + date[:2])' } },
    { exercise: { task: { en: '`time` is `HH:MM` in 24-hour format. Print the total number of minutes since midnight (e.g. `09:30` → `570`).', hi: '`time` 24-ghante format mein `HH:MM` hai. Aadhi raat se kul minute print karo (jaise `09:30` → `570`).' }, starter: 'time = "09:30"\n',
      test: c`for v in ["09:30", "00:00", "23:59", "12:05"]:
    assert rerun(time=v) == str(int(v[:2]) * 60 + int(v[3:]))`, solution: 'time = "09:30"\nprint(int(time[:2]) * 60 + int(time[3:]))' } },
    { exercise: { task: { en: 'Print `word` reversed.', hi: '`word` ulta print karo.' }, starter: 'word = "Python"\n',
      test: c`for v in ["Python", "a", "", "racecar", "Hello World"]:
    assert rerun(word=v) == v[::-1]`, solution: 'word = "Python"\nprint(word[::-1])' } },
    { exercise: { task: { en: 'Print `True` if `word` is a palindrome (reads the same backwards), otherwise `False`. Ignore capital letters: `Madam` is a palindrome.', hi: 'Agar `word` palindrome hai (ulta padhne par same) to `True`, warna `False`. Capital letters ignore karo: `Madam` palindrome hai.' }, starter: 'word = "Madam"\n',
      test: c`for v in ["Madam", "level", "Python", "Aa", "ab", "x"]:
    w = v.lower()
    assert rerun(word=v) == str(w == w[::-1]), f"For {v!r}"`, solution: 'word = "Madam"\nw = word.lower()\nprint(w == w[::-1])' } },
    { exercise: { task: { en: 'Print the characters of `s` at even positions (0, 2, 4, ...) on one line and those at odd positions on the next.', hi: '`s` ke even positions (0, 2, 4, ...) wale characters ek line mein aur odd positions wale agli line mein print karo.' }, starter: 's = "ABCDEFG"\n',
      test: c`for v in ["ABCDEFG", "ab", "python"]:
    assert rerun(s=v) == f"{v[::2]}\n{v[1::2]}"`, solution: 's = "ABCDEFG"\nprint(s[::2])\nprint(s[1::2])' } },
    { exercise: { task: { en: 'Remove the first and the last character of `s` and print the rest (e.g. `"hello"` with quotes → `hello`).', hi: '`s` ka pehla aur aakhri character hatao aur baaki print karo (jaise quotes wala `"hello"` → `hello`).' }, starter: 's = \'"hello"\'\n',
      test: c`for v in ['"hello"', "(abc)", "[x]", "ab"]:
    assert rerun(s=v) == v[1:-1]`, solution: 's = \'"hello"\'\nprint(s[1:-1])' } },
    { exercise: { task: { en: 'Rotate `s` to the **left** by `k` positions and print it (`abcdef`, k=2 → `cdefab`). `k` is less than the length.', hi: '`s` ko `k` positions **left** rotate karke print karo (`abcdef`, k=2 → `cdefab`). `k` length se kam hai.' }, starter: 's = "abcdef"\nk = 2\n',
      test: c`for s, k in [("abcdef", 2), ("abcdef", 0), ("python", 5), ("ab", 1)]:
    assert rerun(s=s, k=k) == s[k:] + s[:k]`, solution: 's = "abcdef"\nk = 2\nprint(s[k:] + s[:k])' } },
    { exercise: { task: { en: 'Replace the character at position `i` of `s` with `ch` (build a new string) and print it.', hi: '`s` ki position `i` wale character ko `ch` se badlo (nayi string banao) aur print karo.' }, starter: 's = "python"\ni = 0\nch = "J"\n',
      test: c`for s, i, ch in [("python", 0, "J"), ("cat", 1, "u"), ("dog", 2, "t")]:
    assert rerun(s=s, i=i, ch=ch) == s[:i] + ch + s[i + 1:]`, solution: 's = "python"\ni = 0\nch = "J"\nprint(s[:i] + ch + s[i + 1:])' } },
    { exercise: { task: { en: 'Print the file name **without** its 3-letter extension and dot, and on the next line the extension only (`photo.jpg` → `photo`, `jpg`).', hi: 'File ka naam uske 3-letter extension aur dot **ke bina**, aur agli line mein sirf extension print karo (`photo.jpg` → `photo`, `jpg`).' }, starter: 'file = "photo.jpg"\n',
      test: c`for v in ["photo.jpg", "notes.txt", "a.csv"]:
    assert rerun(file=v) == f"{v[:-4]}\n{v[-3:]}"`, solution: 'file = "photo.jpg"\nprint(file[:-4])\nprint(file[-3:])' } },
    { exercise: { task: { en: 'Swap the first and the last character of `s` (length at least 2) and print the result (`python` → `nythop`).', hi: '`s` (length kam se kam 2) ka pehla aur aakhri character badlo aur print karo (`python` → `nythop`).' }, starter: 's = "python"\n',
      test: c`for v in ["python", "ab", "hello"]:
    assert rerun(s=v) == v[-1] + v[1:-1] + v[0]`, solution: 's = "python"\nprint(s[-1] + s[1:-1] + s[0])' } },
    { exercise: { task: { en: 'Print `True` if `b` is a rotation of `a` (same length and `b` appears inside `a + a`), otherwise `False`.', hi: 'Agar `b`, `a` ka rotation hai (same length aur `b`, `a + a` ke andar milta hai) to `True`, warna `False`.' }, starter: 'a = "abcde"\nb = "cdeab"\n',
      test: c`for a, b in [("abcde", "cdeab"), ("abcde", "abced"), ("aa", "a"), ("abc", "abc")]:
    want = str(len(a) == len(b) and b in a + a)
    assert rerun(a=a, b=b) == want, f"For {a!r}, {b!r} print {want}"`, solution: 'a = "abcde"\nb = "cdeab"\nprint(len(a) == len(b) and b in a + a)' } },
    { exercise: { task: { en: 'A PAN-like ID has 5 letters, 4 digits, 1 letter (e.g. `ABCDE1234F`). Print the letter part, the digit part and the last letter on three lines.', hi: 'PAN jaisi ID mein 5 letters, 4 digits, 1 letter hote hain (jaise `ABCDE1234F`). Letter wala hissa, digit wala hissa aur aakhri letter teen lines mein print karo.' }, starter: 'pan = "ABCDE1234F"\n',
      test: c`for v in ["ABCDE1234F", "QWERT9876Z"]:
    assert rerun(pan=v) == f"{v[:5]}\n{v[5:9]}\n{v[9]}"`, solution: 'pan = "ABCDE1234F"\nprint(pan[:5])\nprint(pan[5:9])\nprint(pan[9])' } },
    { exercise: { task: { en: 'Print the last `n` characters of `s` reversed (`python`, n=3 → `noh`).', hi: '`s` ke aakhri `n` characters ulte print karo (`python`, n=3 → `noh`).' }, starter: 's = "python"\nn = 3\n',
      test: c`for s, n in [("python", 3), ("abcdef", 1), ("abc", 3)]:
    assert rerun(s=s, n=n) == s[-n:][::-1]`, solution: 's = "python"\nn = 3\nprint(s[-n:][::-1])' } },
  ],
};
