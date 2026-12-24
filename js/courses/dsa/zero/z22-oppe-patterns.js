// DSA › Chapter 0 › Python OPPE pattern, section 3b: patterns to print and text (file) processing.
// All problems are original, written for CodeSeekho.
import { c, p, h, tip, warn, ex, exIn, quiz, mcq, out, fn, prog, lesson } from '../kit.js';

export default lesson('zero-oppe-patterns', '0.22 Python OPPE practice 4: patterns, texts and files', '0.22 Python OPPE practice 4: patterns, texts aur files',
  p(`The last task of an exam is often a **pattern** to print or a **text file** to process. Both reward calm work with formulas.

**A method for every letter-shaped or grid-shaped pattern:** think of a grid with rows r = 0 … R − 1 and columns c = 0 … C − 1, and ask one question: *in which cells is there a sign?* Write that as a condition with r and c.

| Shape in an n × n grid | Condition for a sign |
|---|---|
| main diagonal \\ | \`r == c\` |
| other diagonal / | \`r + c == n - 1\` |
| border | \`r in (0, n - 1) or c in (0, n - 1)\` |
| first / last column | \`c == 0\`, \`c == n - 1\` |
| below the diagonal | \`c <= r\` |

Combine these with \`or\` and you can draw X, Z, N, and many more.`,
    `Exam ka aakhri kaam aksar print karne wala **pattern** ya process karne wali **text file** hota hai. Dono mein formulas ke saath aaram se kaam karna faydemand hai.

**Har letter ya grid jaise pattern ka tareeka:** rows r = 0 … R − 1 aur columns c = 0 … C − 1 wala grid socho, aur ek hi sawaal poocho: *kin cells mein nishaan hai?* Use r aur c ki condition mein likho.

| n × n grid mein shakal | Nishaan ki condition |
|---|---|
| main diagonal \\ | \`r == c\` |
| doosra diagonal / | \`r + c == n - 1\` |
| border | \`r in (0, n - 1) or c in (0, n - 1)\` |
| pehla / aakhri column | \`c == 0\`, \`c == n - 1\` |
| diagonal ke neeche | \`c <= r\` |

Inhe \`or\` se jodo aur X, Z, N aur bahut kuch bana lo.`),
  exIn('The letter N with one condition', 'Ek condition se letter N', '5', c`n = int(input())
for r in range(n):
    line = ""
    for c in range(n):
        if c == 0 or c == n - 1 or r == c:
            line += "*"
        else:
            line += " "
    print(line.rstrip())`,
    `- An N is the first column, the last column and the main diagonal: three conditions joined with \`or\`.
- \`rstrip()\` removes the spaces at the right end. Many judges compare exactly, so this line saves marks.
- To check a formula, write down the cells of one row by hand: for r = 1 and n = 5 the signs are at c = 0, 1 and 4.`,
    `- N yaani pehla column, aakhri column aur main diagonal: \`or\` se judi teen conditions.
- \`rstrip()\` right ke spaces hata deta hai. Kai judges bilkul exact milate hain, isliye ye line marks bachati hai.
- Formula check karne ke liye ek row ke cells haath se likho: r = 1 aur n = 5 par nishaan c = 0, 1 aur 4 par hain.`),
  h('Files are just lines', 'Files bas lines hain'),
  p(`Reading a file looks like this:

\`with open("marks.txt") as f:\`
\`    for line in f:\`
\`        line = line.strip()\`

\`with\` closes the file for you, \`for line in f\` gives one line after the other, and \`strip()\` removes the invisible new-line sign at the end. To write: \`with open("out.txt", "w") as f:\` and \`f.write(text + "\\n")\`; the mode \`"a"\` adds at the end instead of starting again.

Only the first two lines are special to files. What you do with the lines is the same as always. In the exercises here the function therefore gets the **lines as a list** (or the program reads them with \`input()\`), so you practise the part that is worth the marks.`,
    `File padhna aisa dikhta hai:

\`with open("marks.txt") as f:\`
\`    for line in f:\`
\`        line = line.strip()\`

\`with\` file khud band karta hai, \`for line in f\` ek ke baad ek line deta hai, aur \`strip()\` ant ka na dikhne wala new-line nishaan hatata hai. Likhne ke liye: \`with open("out.txt", "w") as f:\` aur \`f.write(text + "\\n")\`; mode \`"a"\` naya shuru karne ki jagah ant mein jodta hai.

Files mein sirf pehli do lines khaas hain. Lines ke saath kya karna hai wo hamesha jaisa hi hai. Isliye yahan exercises mein function ko **lines ki list** milti hai (ya program unhe \`input()\` se padhta hai), taaki tum wo hissa practice karo jiske marks hain.`),
  ex('Writing and reading a file', 'File likhna aur padhna', c`with open("notes.txt", "w") as f:
    f.write("heap: 3\n")
    f.write("\n")
    f.write("tree: 5\n")

total = 0
with open("notes.txt") as f:
    for number, line in enumerate(f, 1):
        line = line.strip()
        if not line:
            print("line", number, "is empty")
            continue
        name, value = line.split(": ")
        total += int(value)
print("total", total)`,
    `- The first block creates the file; \`"w"\` would erase an old file with the same name.
- \`enumerate(f, 1)\` counts the lines from 1.
- Empty lines are the usual trap in file tasks: skip them with \`continue\`.`,
    `- Pehla block file banata hai; \`"w"\` usi naam ki purani file mita deta hai.
- \`enumerate(f, 1)\` lines 1 se ginta hai.
- File wale kaam mein khaali lines aam jaal hain: \`continue\` se chhod do.`),
  quiz(
    mcq('In an n × n grid, which cells satisfy r + c == n − 1?', 'n × n grid mein kaunse cells r + c == n − 1 hain?', [['the diagonal from top right to bottom left', 'upar right se neeche left wala diagonal'], ['the main diagonal', 'main diagonal'], ['the last row', 'aakhri row']], 0, 'r = 0 gives c = n − 1, the top right corner.', 'r = 0 par c = n − 1, upar right kona.'),
    mcq('Which mode adds text to the end of a file?', 'Kaunsa mode file ke ant mein text jodta hai?', ['`"a"`', '`"w"`', '`"r"`'], 0, 'a = append; w starts a new, empty file.', 'a = append; w nayi, khaali file shuru karta hai.'),
    out('print(repr("ab\\n".strip()))', "'ab'", 'strip removes the new-line sign too.', 'strip new-line nishaan bhi hata deta hai.'),
  ),

  h('Patterns with signs', 'Nishaan wale patterns'),
  p(`In all patterns: no spaces at the end of a line.`, `Sab patterns mein: line ke ant mein space nahi.`),
  prog({ en: 'Read an odd `n` ≥ 3 and print an `X` of size n × n made of `*`.', hi: 'Odd `n` ≥ 3 padho aur `*` ka n × n `X` print karo.', inputs: ['5'], gen: 'str(R.randint(1, 7) * 2 + 1)', sol: c`n = int(input())
for r in range(n):
    line = ""
    for c in range(n):
        line += "*" if r == c or r + c == n - 1 else " "
    print(line.rstrip())` }),
  prog({ en: 'Read `n` ≥ 3 and print a `Z` of size n × n made of `#`: full top row, full bottom row, and the diagonal between them.', hi: '`n` ≥ 3 padho aur `#` ka n × n `Z` print karo: poori upar wali row, poori neeche wali row, aur beech ka diagonal.', inputs: ['5'], gen: 'str(R.randint(3, 12))', sol: c`n = int(input())
for r in range(n):
    if r == 0 or r == n - 1:
        print("#" * n)
    else:
        print(" " * (n - 1 - r) + "#")` }),
  prog({ en: 'Read `n` ≥ 2 (number of rows) and print a letter `V` of `*`: in the top row the stars are at both ends of a width of 2n − 1, in the bottom row there is one star.\n\n```\n*   *\n * *\n  *\n```', hi: '`n` ≥ 2 (rows) padho aur `*` ka `V` print karo: upar ki row mein stars 2n − 1 chaudai ke dono siron par, neeche ek star.\n\n```\n*   *\n * *\n  *\n```', inputs: ['3', '2'], gen: 'str(R.randint(2, 9))', sol: c`n = int(input())
for r in range(n):
    inner = 2 * (n - 1 - r) - 1
    if inner > 0:
        print(" " * r + "*" + " " * inner + "*")
    else:
        print(" " * r + "*")` }),
  prog({ en: 'Two V-shapes side by side make a `W`. Read `n` ≥ 2 and print it with `*`; the two middle arms share the star at the top.\n\n```\n*   *   *\n * * * *\n  *   *\n```', hi: 'Do V saath-saath `W` banate hain. `n` ≥ 2 padho aur `*` se print karo; beech ke do haath upar ka star saanjha karte hain.\n\n```\n*   *   *\n * * * *\n  *   *\n```', inputs: ['3', '2'], gen: 'str(R.randint(2, 7))', sol: c`n = int(input())
width = 4 * (n - 1) + 1
for r in range(n):
    line = ""
    for c in range(width):
        pos = c % (2 * (n - 1))            # position inside one V
        line += "*" if pos == r or pos == 2 * (n - 1) - r or (r == 0 and pos == 0) else " "
    print(line.rstrip())`, hint: ['Each V is 2(n − 1) columns wide until it repeats. Use c % that width.', 'Har V 2(n − 1) columns ke baad dohrata hai. c % us chaudai use karo.'] }),
  prog({ en: 'Read `n` ≥ 3 and print a hollow pyramid of n rows with `*`; only the outline is drawn, the bottom row is full.\n\n```\n   *\n  * *\n *   *\n*******\n```', hi: '`n` ≥ 3 padho aur `*` ka khokhla pyramid n rows ka print karo; sirf kinaara, neeche ki row poori.\n\n```\n   *\n  * *\n *   *\n*******\n```', inputs: ['4', '3'], gen: 'str(R.randint(3, 10))', sol: c`n = int(input())
for r in range(n):
    if r == 0:
        print(" " * (n - 1) + "*")
    elif r == n - 1:
        print("*" * (2 * n - 1))
    else:
        print(" " * (n - 1 - r) + "*" + " " * (2 * r - 1) + "*")` }),
  prog({ en: '**Rings.** Read `n` ≥ 1 and print an n × n square of numbers: the outermost ring is 1, the next ring 2, and so on (no spaces). For 5 the middle row is `12321`.', hi: '**Rings.** `n` ≥ 1 padho aur n × n numbers ka square print karo: sabse bahar ka ring 1, agla 2, aise hi (spaces nahi). 5 ke liye beech ki row `12321`.', inputs: ['5', '4'], gen: 'str(R.randint(1, 12))', sol: c`n = int(input())
for r in range(n):
    line = ""
    for c in range(n):
        line += str(min(r, c, n - 1 - r, n - 1 - c) + 1)
    print(line)`, hint: ['The ring number is the distance to the nearest border, plus 1.', 'Ring number sabse paas ke border ki doori plus 1 hai.'] }),
  prog({ en: 'Read `n` ≥ 1. Print an arrow pointing right made of `>`: 1, 2, …, n, …, 2, 1 signs per row.', hi: '`n` ≥ 1 padho. `>` se right ki taraf teer print karo: har row mein 1, 2, …, n, …, 2, 1 nishaan.', inputs: ['4', '1'], gen: 'str(R.randint(1, 10))', sol: c`n = int(input())
for k in list(range(1, n + 1)) + list(range(n - 1, 0, -1)):
    print(">" * k)` }),
  prog({ en: 'Read `w h t`: draw a picture frame of width w and height h whose border is `t` signs thick (`#`), the inside is `.`. (w and h are larger than 2t.)', hi: '`w h t` padho: w chaudai aur h height ka photo frame banao jiska border `t` nishaan (`#`) mota ho, andar `.`. (w aur h 2t se bade hain.)', inputs: ['7 5 1', '9 6 2'], gen: '(lambda t: f"{2 * t + R.randint(1, 5)} {2 * t + R.randint(1, 4)} {t}")(R.randint(1, 3))', sol: c`w, h, t = map(int, input().split())
for r in range(h):
    if r < t or r >= h - t:
        print("#" * w)
    else:
        print("#" * t + "." * (w - 2 * t) + "#" * t)` }),

  h('Patterns with numbers', 'Numbers wale patterns'),
  prog({ en: 'Read `n` (1–9) and print a number pyramid; row i shows 1 … i … 1, centred.\n\n```\n  1\n 121\n12321\n```', hi: '`n` (1–9) padho aur number pyramid print karo; row i mein 1 … i … 1, beech mein.\n\n```\n  1\n 121\n12321\n```', inputs: ['3', '1'], gen: 'str(R.randint(1, 9))', sol: c`n = int(input())
for i in range(1, n + 1):
    up = "".join(str(x) for x in range(1, i + 1))
    print(" " * (n - i) + up + up[:-1][::-1])`, hint: ['Build the rising half; the falling half is the same text without its last digit, reversed.', 'Badhta hua aadha banao; ghatta aadha wahi text hai, aakhri digit ke bina, ulta.'] }),
  prog({ en: 'An **hourglass** of numbers: read `n` (1–9). The first row shows 1 … n … 1, each next row is one step smaller and moved in, down to `1`, then it grows again.\n\n```\n12321\n 121\n  1\n 121\n12321\n```', hi: 'Numbers ka **hourglass**: `n` (1–9) padho. Pehli row 1 … n … 1, har agli row ek kadam chhoti aur andar khiski, `1` tak, phir badhti hai.\n\n```\n12321\n 121\n  1\n 121\n12321\n```', inputs: ['3', '1'], gen: 'str(R.randint(1, 9))', sol: c`n = int(input())
def row(i):
    up = "".join(str(x) for x in range(1, i + 1))
    return " " * (n - i) + up + up[:-1][::-1]

for i in range(n, 0, -1):
    print(row(i))
for i in range(2, n + 1):
    print(row(i))` }),
  prog({ en: 'Read `r c`. Fill the grid with 1, 2, 3, … **column by column**: down the first column, **up** the second, down the third, and so on. Print the rows with numbers separated by one space.', hi: '`r c` padho. Grid ko **column by column** 1, 2, 3, … se bharo: pehla column neeche, doosra **upar**, teesra neeche, aise hi. Rows ko ek space ke saath print karo.', inputs: ['3 4'], gen: 'f"{R.randint(1, 5)} {R.randint(1, 5)}"', sol: c`rows, cols = map(int, input().split())
grid = [[0] * cols for _ in range(rows)]
x = 1
for c in range(cols):
    order = range(rows) if c % 2 == 0 else range(rows - 1, -1, -1)
    for r in order:
        grid[r][c] = x
        x += 1
for row in grid:
    print(*row)` }),
  prog({ en: 'Read `n` ≥ 1 and print a triangle whose rows run in turn left → right and right → left with the numbers 1, 2, 3, … :\n\n```\n1\n3 2\n4 5 6\n10 9 8 7\n```', hi: '`n` ≥ 1 padho aur triangle print karo jiski rows baari-baari left → right aur right → left chalti hain, numbers 1, 2, 3, … :\n\n```\n1\n3 2\n4 5 6\n10 9 8 7\n```', inputs: ['4', '1'], gen: 'str(R.randint(1, 9))', sol: c`n = int(input())
x = 1
for i in range(1, n + 1):
    row = list(range(x, x + i))
    x += i
    if i % 2 == 0:
        row.reverse()
    print(*row)` }),
  prog({ en: 'Read `n` and `k` (n rows, k ≤ 9). In row i (from 1) print the digit `i % k` exactly i times, right-aligned in a width of n.', hi: '`n` aur `k` padho (n rows, k ≤ 9). Row i (1 se) mein digit `i % k` theek i baar print karo, n ki chaudai mein right-aligned.', inputs: ['5 3'], gen: 'f"{R.randint(1, 12)} {R.randint(1, 9)}"', sol: c`n, k = map(int, input().split())
for i in range(1, n + 1):
    print((str(i % k) * i).rjust(n))` }),
  prog({ en: 'A horizontal bar chart: read `n`, then `n` lines `name value` (0 ≤ value ≤ 20). Print each as `name | ##### 5`, all names padded on the right to the longest name; a bar of 0 is `name | 0`.', hi: 'Leta hua bar chart: `n` padho, phir `n` lines `name value` (0 ≤ value ≤ 20). Har ek `name | ##### 5` ki tarah print karo, sab naam right mein spaces se sabse lambe naam jitne; 0 ka bar `name | 0`.', inputs: ['3\nasha 5\nom 0\nravina 3'], gen: '(lambda n: f"{n}\\n" + "\\n".join(f"{x} {R.randint(0, 12)}" for x in R.sample(["asha", "om", "ravina", "dev", "bhavna"], n)))(R.randint(1, 5))', sol: c`n = int(input())
rows = []
for _ in range(n):
    name, value = input().split()
    rows.append((name, int(value)))
width = max(len(name) for name, value in rows)
for name, value in rows:
    if value == 0:
        print(f"{name:<{width}} | 0")
    else:
        print(f"{name:<{width}} | {'#' * value} {value}")`, hint: ['A width can stand in braces inside the format: `{name:<{width}}`.', 'Format ke andar width bhi braces mein aa sakti hai: `{name:<{width}}`.'] }),
  prog({ en: 'Read three lines of three characters (`X`, `O` or `.`) and print the board nicely; `.` becomes a space:\n\n```\n X | O | X\n---+---+---\n   | X |  \n---+---+---\n O |   | O\n```\n\nEvery cell is a space, the sign; cells are joined with ` |`. Remove spaces at the end of a line.', hi: 'Teen characters (`X`, `O` ya `.`) ki teen lines padho aur board saaf print karo; `.` space ban jaaye:\n\n```\n X | O | X\n---+---+---\n   | X |  \n---+---+---\n O |   | O\n```\n\nHar cell: ek space, phir nishaan; cells ` |` se jude. Line ke ant ke spaces hatao.', inputs: ['XOX\n.X.\nO.O'], gen: '"\\n".join("".join(R.choice("XO.") for _ in range(3)) for _ in range(3))', sol: c`rows = [input() for _ in range(3)]
for i, row in enumerate(rows):
    if i > 0:
        print("---+---+---")
    cells = [" " if ch == "." else ch for ch in row]
    print((" " + " | ".join(cells)).rstrip())` }),

  h('Texts and files', 'Texts aur files'),
  fn({ en: 'A secret language: before **every vowel sound** (a group of vowels standing together) insert `ob`: `"beach"` → `"bobeach"`, `"idea"` → `"obidobea"`. Small letters only.', hi: 'Ek secret bhasha: **har vowel awaaz** (saath khade vowels ka group) se pehle `ob` lagao: `"beach"` → `"bobeach"`, `"idea"` → `"obidobea"`. Sirf chhote letters.', sig: 'ob_language(word)', one: true, sol: c`def ob_language(word):
    out = []
    prev_vowel = False
    for ch in word:
        vowel = ch in "aeiou"
        if vowel and not prev_vowel:
            out.append("ob")
        out.append(ch)
        prev_vowel = vowel
    return "".join(out)`, gen: 'rand_str(R, R.randint(0, 9), "aeibcd")', ex: ['ob_language("beach") == "bobeach"', 'ob_language("idea") == "obidobea"'] }),
  fn({ en: 'A very simple word shortener. Apply the **first** rule that fits: ends with `ies` → replace by `y`; ends with `ing` and has more than 5 letters → drop `ing`; ends with `ed` and has more than 4 letters → drop `ed`; ends with `s` but not `ss` → drop `s`; otherwise unchanged.', hi: 'Bahut saada word chhota karne wala. Jo rule **pehle** lage wahi lagao: `ies` par khatam → `y` se badlo; `ing` par khatam aur 5 se zyada letters → `ing` hatao; `ed` par khatam aur 4 se zyada letters → `ed` hatao; `s` par khatam par `ss` nahi → `s` hatao; warna waisa hi.', sig: 'short_form(word)', one: true, sol: c`def short_form(word):
    if word.endswith("ies"):
        return word[:-3] + "y"
    if word.endswith("ing") and len(word) > 5:
        return word[:-3]
    if word.endswith("ed") and len(word) > 4:
        return word[:-2]
    if word.endswith("s") and not word.endswith("ss"):
        return word[:-1]
    return word`, gen: 'R.choice(["stud", "play", "s", "k", "gla", "bu", "r", "tre", ""]) + R.choice(["ies", "ing", "ed", "s", "ss", "", "e"])', ex: ['short_form("studies") == "study"', 'short_form("sing") == "sing"', 'short_form("class") == "class"', 'short_form("needed") == "need"'] }),
  fn({ en: 'The lines of a file got mixed up. Each line begins with its number and a colon: `"3: end"`. Return the texts (without number, colon and the following space) in the right order. Skip empty lines.', hi: 'File ki lines mix ho gayi. Har line apne number aur colon se shuru hoti hai: `"3: end"`. Texts (number, colon aur uske baad ke space ke bina) sahi kram mein return karo. Khaali lines chhod do.', sig: 'repair_order(lines)', one: true, sol: c`def repair_order(lines):
    rows = []
    for line in lines:
        if line.strip() == "":
            continue
        number, text = line.split(": ", 1)
        rows.append((int(number), text))
    return [text for number, text in sorted(rows)]`, gen: '(lambda n: R.sample([f"{i}: {R.choice([\'go\', \'stop: now\', \'end\'])}" for i in range(1, n + 1)] + [""] * R.randint(0, 2), n) if n else [])(R.randint(0, 11))', ex: ['repair_order(["2: b", "", "10: c: d", "1: a"]) == ["a", "b", "c: d"]'], hint: ['Sort by the number, not by the text: "10" would come before "2".', 'Number se sort karo, text se nahi: "10" "2" se pehle aa jaata.'] }),
  fn({ en: 'A table is written with bars: the first line holds the column names, the second line only dashes, then the rows:\n\n```\n| item | jan | feb |\n|---|---|---|\n| tea | 10 | 20 |\n```\n\nReturn a dict column name → sum for all columns **except the first**. `lines` is a list of texts; the values are whole numbers.', hi: 'Table bars se likhi hai: pehli line mein column ke naam, doosri mein sirf dashes, phir rows:\n\n```\n| item | jan | feb |\n|---|---|---|\n| tea | 10 | 20 |\n```\n\n**Pehle ko chhod kar** har column ka dict naam → jod return karo. `lines` texts ki list hai; values poore numbers.', sig: 'bar_table_sums(lines)', one: true, sol: c`def bar_table_sums(lines):
    def cells(line):
        return [x.strip() for x in line.strip().strip("|").split("|")]
    names = cells(lines[0])[1:]
    sums = {name: 0 for name in names}
    for line in lines[2:]:
        for name, value in zip(names, cells(line)[1:]):
            sums[name] += int(value)
    return sums`, gen: '(lambda k: ["| item | " + " | ".join(["jan", "feb", "mar"][:k]) + " |", "|---" * (k + 1) + "|"] + [f"| {R.choice([\'tea\', \'bun\'])} | " + " | ".join(str(R.randint(0, 50)) for _ in range(k)) + " |" for _ in range(R.randint(0, 4))])(R.randint(1, 3))', ex: ['bar_table_sums(["| item | jan |", "|---|---|", "| tea | 10 |", "| bun | 5 |"]) == {"jan": 15}'] }),
  fn({ en: 'Write every `k`-th vowel of the text as a capital letter (count all vowels from the left; capitals count too); everything else stays.', hi: 'Text ka har `k`-va vowel capital karo (sab vowels left se gino; capital bhi ginte hain); baaki waisa hi.', sig: 'shout_kth_vowel(text, k)', sol: c`def shout_kth_vowel(text, k):
    out = []
    count = 0
    for ch in text:
        if ch.lower() in "aeiou":
            count += 1
            if count % k == 0:
                ch = ch.upper()
        out.append(ch)
    return "".join(out)`, gen: '(rand_str(R, R.randint(0, 10), "aeibcA "), R.randint(1, 4))', ex: ['shout_kth_vowel("data structure", 2) == "datA structUre"'] }),
  fn({ en: 'A form has gaps written as `__`. Replace the gaps from left to right by the given `words`. If there are more gaps than words, the remaining gaps stay; words that are left over are ignored.', hi: 'Form mein khaali jagah `__` hai. Khaali jagahein left se right diye gaye `words` se bharo. Jagah zyada hon to bachi hui waisi hi; bache words chhod do.', sig: 'fill_gaps(text, words)', sol: c`def fill_gaps(text, words):
    parts = text.split("__")
    out = parts[0]
    for i, part in enumerate(parts[1:]):
        out += (words[i] if i < len(words) else "__") + part
    return out`, gen: '(" ".join(R.choice(["a", "__", "is", "__."]) for _ in range(R.randint(1, 7))), [R.choice(["sun", "big", "__"]) for _ in range(R.randint(0, 4))])', ex: ['fill_gaps("A __ is a __.", ["heap", "tree"]) == "A heap is a tree."', 'fill_gaps("__ + __", ["1"]) == "1 + __"'] }),
  fn({ en: 'Cinema rows are lines of `x` (taken) and `o` (free). Return `(row, start, length)` for the longest group of free seats side by side; ties: the first row, then the leftmost. If no seat is free return `None`. Rows and seats are counted from 1.', hi: 'Cinema ki rows `x` (bhari) aur `o` (khaali) ki lines hain. Saath-saath khaali seats ke sabse lambe group ke liye `(row, start, length)` return karo; barabar: pehli row, phir sabse left. Koi khaali na ho to `None`. Rows aur seats 1 se gini jaati hain.', sig: 'best_free_block(rows)', one: true, sol: c`def best_free_block(rows):
    best = None
    for r, row in enumerate(rows, 1):
        run = 0
        for s, ch in enumerate(row, 1):
            run = run + 1 if ch == "o" else 0
            if run > 0 and (best is None or run > best[2]):
                best = (r, s - run + 1, run)
    return best`, gen: '(lambda c: [rand_str(R, c, "xo") for _ in range(R.randint(1, 4))])(R.randint(1, 7))', ex: ['best_free_block(["xoox", "ooox"]) == (2, 1, 3)', 'best_free_block(["xx"]) is None'] }),
  fn({ en: 'A log file has lines such as `"2026-12-24 ERROR disk full"`. Return a dict day → number of `ERROR` lines, only for days with errors. The word must be the level (the second word), not a word in the message.', hi: 'Log file mein `"2026-12-24 ERROR disk full"` jaisi lines hain. Dict day → `ERROR` lines ki ginti return karo, sirf error wale din. Ye word level (doosra word) hona chahiye, message ke andar ka nahi.', sig: 'errors_per_day(lines)', one: true, sol: c`def errors_per_day(lines):
    count = {}
    for line in lines:
        parts = line.split()
        if len(parts) >= 2 and parts[1] == "ERROR":
            count[parts[0]] = count.get(parts[0], 0) + 1
    return count`, gen: '[f"2026-12-{R.randint(20, 23)} {R.choice([\'ERROR\', \'INFO\', \'WARN\'])} {R.choice([\'disk full\', \'no ERROR found\', \'ok\'])}" for _ in range(R.randint(0, 8))]', ex: ['errors_per_day(["2026-12-24 ERROR disk full", "2026-12-24 INFO no ERROR"]) == {"2026-12-24": 1}'] }),
  fn({ en: 'File listing: lines `name size` with sizes such as `500B`, `20KB` or `3MB` (1 KB = 1024 B, 1 MB = 1024 KB). Return the total size in **bytes** of all pictures (`.png`, `.jpg`, `.jpeg`, any capitals).', hi: 'File listing: lines `name size`, size jaise `500B`, `20KB` ya `3MB` (1 KB = 1024 B, 1 MB = 1024 KB). Sab tasveeron (`.png`, `.jpg`, `.jpeg`, capital kuch bhi) ka kul size **bytes** mein return karo.', sig: 'picture_bytes(lines)', one: true, sol: c`def picture_bytes(lines):
    total = 0
    for line in lines:
        name, size = line.split()
        if not name.lower().endswith((".png", ".jpg", ".jpeg")):
            continue
        if size.endswith("MB"):
            total += int(size[:-2]) * 1024 * 1024
        elif size.endswith("KB"):
            total += int(size[:-2]) * 1024
        else:
            total += int(size[:-1])
    return total`, gen: '[f"{R.choice([\'a.png\', \'b.JPG\', \'c.txt\', \'d.jpeg\', \'png.doc\'])} {R.randint(1, 900)}{R.choice([\'B\', \'KB\', \'MB\'])}" for _ in range(R.randint(0, 6))]', ex: ['picture_bytes(["a.png 2KB", "b.txt 9MB", "c.JPG 10B"]) == 2058'], hint: ['Test "MB" and "KB" before "B", because all three end with B.', '"MB" aur "KB" ko "B" se pehle check karo, kyunki teeno B par khatam hote hain.'] }),
  fn({ en: 'Write the text in a zigzag over `k` ≥ 2 lines (down, then diagonally up, and so on) and return the lines as a list of strings without spaces. `"HEAPSORT"` with k = 3 → `["HS", "EPOT", "AR"]`.', hi: 'Text ko `k` ≥ 2 lines par zigzag likho (neeche, phir tirchha upar, aise hi) aur lines ko strings ki list mein bina spaces return karo. `"HEAPSORT"`, k = 3 → `["HS", "EPOT", "AR"]`.', sig: 'zigzag_lines(text, k)', sol: c`def zigzag_lines(text, k):
    lines = [""] * k
    r, step = 0, 1
    for ch in text:
        lines[r] += ch
        if r == 0:
            step = 1
        elif r == k - 1:
            step = -1
        r += step
    return lines`, gen: '(rand_str(R, R.randint(0, 12), "abcdef"), R.randint(2, 5))', ex: ['zigzag_lines("HEAPSORT", 3) == ["HS", "EPOT", "AR"]'], hint: ['Keep the current line and a direction that turns around at the first and the last line.', 'Abhi ki line aur ek direction rakho jo pehli aur aakhri line par palat jaaye.'] }),
);
