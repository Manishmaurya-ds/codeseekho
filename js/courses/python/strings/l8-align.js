// Python › Working with text › 8. Alignment and padding. Original lesson written for CodeSeekho.
const c = String.raw;

export default {
  id: 'string-align',
  title: { en: 'Alignment and padding: center, ljust, rjust, zfill', hi: 'Alignment aur padding: center, ljust, rjust, zfill' },
  blocks: [
    { en: `When you print tables, bills, menus, scoreboards or reports in the terminal, columns only line up if every value takes the **same width**. These methods **pad** a string with extra characters until it reaches a given width:

| Method | Result for \`"42"\` and width 6 | Used for |
|---|---|---|
| \`s.ljust(6)\` | \`"42    "\` (text on the left) | names, labels |
| \`s.rjust(6)\` | \`"    42"\` (text on the right) | numbers, prices |
| \`s.center(6)\` | \`"  42  "\` (text in the middle) | titles, banners |
| \`s.zfill(6)\` | \`"000042"\` (zeros on the left) | IDs, roll numbers, invoice numbers |
| \`s.expandtabs(n)\` | turns each \`\\t\` into spaces up to the next multiple of n | aligning tab-separated text |

\`ljust\`, \`rjust\` and \`center\` take an optional **fill character** (exactly one character): \`"42".rjust(6, "*")\` → \`"****42"\`. If the string is already **longer** than the width, it is returned unchanged; these methods never cut text.`,
      hi: `Terminal mein tables, bills, menus, scoreboards ya reports print karte waqt columns tabhi seedhe aate hain jab har value **same width** le. Ye methods string ko extra characters se **pad** karte hain jab tak wo di gayi width tak na pahunch jaaye:

| Method | \`"42"\` aur width 6 ka result | Kahan use |
|---|---|---|
| \`s.ljust(6)\` | \`"42    "\` (text left mein) | naam, labels |
| \`s.rjust(6)\` | \`"    42"\` (text right mein) | numbers, prices |
| \`s.center(6)\` | \`"  42  "\` (text beech mein) | titles, banners |
| \`s.zfill(6)\` | \`"000042"\` (left mein zeros) | IDs, roll numbers, invoice numbers |
| \`s.expandtabs(n)\` | har \`\\t\` ko n ke agle multiple tak spaces bana deta hai | tab-separated text seedha karna |

\`ljust\`, \`rjust\` aur \`center\` ek optional **fill character** lete hain (bilkul ek character): \`"42".rjust(6, "*")\` → \`"****42"\`. Agar string pehle se width se **lambi** ho to bina badle wapas aati hai; ye methods text kabhi nahi kaatte.` },

    { h: { en: 'ljust and rjust', hi: 'ljust aur rjust' } },
    { title: { en: 'Lining up a small bill', hi: 'Chhota bill seedha karna' },
      code: c`print("Item".ljust(10) + "Price".rjust(8))
print("Tea".ljust(10) + "15".rjust(8))
print("Samosa".ljust(10) + "120".rjust(8))
print("Total".ljust(10, ".") + "135".rjust(8, "."))

print("[" + "Hi".ljust(5) + "]", "[" + "Hi".rjust(5) + "]")
print("[" + "Python".rjust(3) + "]")` },
    { how: { en: `- **Lines 1–3** every name takes 10 characters and every price 8, so the columns line up even though the words have different lengths. Prices are right-aligned so the digits line up.
- **Line 4** a dotted leader, like in a restaurant menu: \`Total.........135\`.
- **Line 6** brackets show the padding: [Hi   ] and [   Hi].
- **Line 7** the width 3 is shorter than "Python", so nothing changes → [Python].`,
      hi: `- **Line 1–3** har naam 10 characters aur har price 8 leta hai, isliye shabdon ki lambai alag hone par bhi columns seedhe aate hain. Prices right-aligned hain taaki digits seedhe rahein.
- **Line 4** restaurant menu jaisi dotted line: \`Total.........135\`.
- **Line 6** brackets padding dikhate hain: [Hi   ] aur [   Hi].
- **Line 7** width 3 "Python" se chhoti hai, isliye kuch nahi badla → [Python].` } },

    { h: { en: 'center', hi: 'center' } },
    { en: `\`s.center(width, fill)\` puts the text in the middle. When the extra space is odd, Python puts the extra character on the **right** for odd-length text (and on the left for even-length text). You rarely need to care, but tests sometimes do!`,
      hi: `\`s.center(width, fill)\` text ko beech mein rakhta hai. Jab bachi jagah odd ho, to odd-length text ke liye Python faltu character **right** mein daalta hai (aur even-length text ke liye left mein). Aksar fikar nahi karni padti, par tests kabhi-kabhi karte hain!` },
    { title: { en: 'Banners and titles', hi: 'Banners aur titles' },
      code: c`print("CodeSeekho".center(30, "="))
print(" Report ".center(30, "*"))
print("[" + "abc".center(6) + "]")
print("[" + "ab".center(5) + "]")

width = 24
print("+" + "-" * (width - 2) + "+")
print("|" + "Welcome".center(width - 2) + "|")
print("+" + "-" * (width - 2) + "+")` },
    { how: { en: `- **Line 1** ==========CodeSeekho========== (10 on each side).
- **Line 2** the spaces inside the quotes keep a gap around the word.
- **Lines 3–4** odd extra space: "abc" in 6 gets 1 left, 2 right → [ abc  ]; "ab" in 5 gets 2 left, 1 right → [  ab ].
- **Lines 6–9** a box around a centred word: the borders are \`width\` wide and the text area is \`width - 2\`.`,
      hi: `- **Line 1** ==========CodeSeekho========== (dono taraf 10).
- **Line 2** quotes ke andar ke spaces shabd ke aas-paas jagah rakhte hain.
- **Line 3–4** odd jagah: 6 mein "abc" ko 1 left, 2 right → [ abc  ]; 5 mein "ab" ko 2 left, 1 right → [  ab ].
- **Line 6–9** beech wale shabd ke chaaron taraf box: borders \`width\` chaude aur text area \`width - 2\`.` } },

    { h: { en: 'zfill', hi: 'zfill' } },
    { en: `\`s.zfill(width)\` pads with **zeros on the left**. It's smarter than \`rjust(width, "0")\` because it keeps a leading **sign** in front: \`"-42".zfill(5)\` → \`"-0042"\`. Used for roll numbers ("007"), invoice IDs ("INV-000123"), times ("09:05") and binary numbers of fixed length ("00001010"). It works on strings, so convert numbers with \`str()\` first.`,
      hi: `\`s.zfill(width)\` **left mein zeros** bharta hai. Ye \`rjust(width, "0")\` se samajhdaar hai kyunki aage ka **sign** sambhal kar rakhta hai: \`"-42".zfill(5)\` → \`"-0042"\`. Roll numbers ("007"), invoice IDs ("INV-000123"), time ("09:05") aur fixed-length binary numbers ("00001010") ke liye. Ye strings par chalta hai, isliye numbers ko pehle \`str()\` se badlo.` },
    { title: { en: 'Zero padding', hi: 'Zero padding' },
      code: c`print("7".zfill(3), "42".zfill(5), "12345".zfill(3))
print("-42".zfill(5), "-42".rjust(5, "0"))

roll = 7
print("Roll No:", str(roll).zfill(3))
print("INV-" + str(123).zfill(6))

h, m = 9, 5
print(str(h).zfill(2) + ":" + str(m).zfill(2))
print(bin(10)[2:].zfill(8))` },
    { how: { en: `- **Line 1** 007, 00042, and 12345 unchanged (already longer).
- **Line 2** zfill keeps the minus in front → -0042; rjust puts zeros before the sign → 00-42 (wrong!).
- **Lines 5–6** convert the number to text, then pad → Roll No: 007 and INV-000123.
- **Line 9** a clock time → 09:05.
- **Line 10** a full byte: 1010 padded to 8 bits → 00001010.`,
      hi: `- **Line 1** 007, 00042, aur 12345 waisa hi (pehle se lamba).
- **Line 2** zfill minus aage rakhta hai → -0042; rjust sign se pehle zeros daalta hai → 00-42 (galat!).
- **Line 5–6** number ko text banao, phir pad → Roll No: 007 aur INV-000123.
- **Line 9** ghadi ka time → 09:05.
- **Line 10** poora byte: 1010 ko 8 bits tak pad → 00001010.` } },

    { h: { en: 'expandtabs', hi: 'expandtabs' } },
    { en: `A tab \`\\t\` jumps to the next **tab stop**. \`s.expandtabs(n)\` replaces tabs with spaces, using stops every \`n\` columns (default 8). This gives you predictable spacing (screens and editors may show a raw tab with different widths).`,
      hi: `Tab \`\\t\` agle **tab stop** tak koodta hai. \`s.expandtabs(n)\` tabs ko spaces se badalta hai, har \`n\` columns par stop (default 8). Isse spacing pakki ho jaati hai (screens aur editors raw tab ko alag width mein dikha sakte hain).` },
    { title: { en: 'Tabs to spaces', hi: 'Tabs se spaces' },
      code: c`row = "Asha\t91\tDelhi"
print(row.expandtabs(10))
print("ab\tc".expandtabs(4), len("ab\tc".expandtabs(4)))` },
    { how: { en: `- **Line 2** tab stops at columns 10, 20: "Asha" + 6 spaces, "91" + 8 spaces, "Delhi".
- **Line 3** "ab" is 2 characters, so the tab adds 2 spaces to reach column 4 → "ab  c", length 5.`,
      hi: `- **Line 2** tab stops column 10, 20 par: "Asha" + 6 spaces, "91" + 8 spaces, "Delhi".
- **Line 3** "ab" 2 characters hai, isliye tab column 4 tak 2 spaces jodta hai → "ab  c", length 5.` } },
    { tip: { en: `f-strings can align too, often more neatly: \`f"{name:<10}{price:>8}"\`, \`f"{title:^30}"\`, \`f"{roll:03d}"\`. The next lesson covers this "format spec" in detail. Methods are handy when the width is in a variable or when you're building strings step by step.`,
      hi: `f-strings bhi align kar sakti hain, aksar zyada saaf: \`f"{name:<10}{price:>8}"\`, \`f"{title:^30}"\`, \`f"{roll:03d}"\`. Agla lesson is "format spec" ko detail mein sikhata hai. Jab width variable mein ho ya string kadam-dar-kadam ban rahi ho, tab methods kaam ke hain.` } },

    { h: { en: 'Practice: quick check', hi: 'Practice: jaldi check' } },
    { quiz: [
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print("[" + "ab".ljust(4) + "]")', answer: '[ab  ]', out: true, why: { en: 'Two spaces added on the right.', hi: 'Right mein do spaces.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print("[" + "ab".rjust(4) + "]")', answer: '[  ab]', out: true, why: { en: 'Two spaces added on the left.', hi: 'Left mein do spaces.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print("5".zfill(3))', answer: '005', out: true, why: { en: 'Zeros on the left up to width 3.', hi: 'Width 3 tak left mein zeros.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print("-5".zfill(4))', options: ['-005', '00-5', '-5000', '0-05'], answer: 0, out: true, why: { en: 'zfill keeps the sign in front.', hi: 'zfill sign aage rakhta hai.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print("hi".center(6, "*"))', answer: '**hi**', out: true, why: { en: '4 extra characters, 2 on each side.', hi: '4 faltu characters, dono taraf 2.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print("Python".rjust(3))', answer: 'Python', out: true, why: { en: 'Too short a width changes nothing.', hi: 'Chhoti width se kuch nahi badalta.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print(len("abc".ljust(10)))', answer: '10', out: true, why: { en: 'Padded to exactly 10.', hi: 'Bilkul 10 tak pad.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print("7".rjust(3, "0"))', answer: '007', out: true, why: { en: 'rjust with fill "0" also pads zeros.', hi: 'Fill "0" ke saath rjust bhi zeros bharta hai.' } },
      { q: { en: 'What happens?', hi: 'Kya hoga?' }, code: 'print("ab".center(6, "-="))', options: [{ en: 'TypeError: the fill must be exactly one character', hi: 'TypeError: fill bilkul ek character hona chahiye' }, { en: 'prints -=ab-=', hi: '-=ab-= print hoga' }, { en: 'prints --ab--', hi: '--ab-- print hoga' }], answer: 0, why: { en: 'The fill character must be one character long.', hi: 'Fill character ek hi character lamba hona chahiye.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print(str(42).zfill(6))', answer: '000042', out: true, why: { en: 'Convert to text, then pad.', hi: 'Text banao, phir pad.' } },
    ] },

    { h: { en: 'Practice: write the code', hi: 'Practice: code likho' } },
    { exercise: { task: { en: 'Print `word` padded with spaces on the right to width 10, between `|` signs: `|Python    |`.', hi: '`word` ko right mein spaces se width 10 tak pad karke `|` signs ke beech print karo: `|Python    |`.' }, starter: 'word = "Python"\n',
      test: c`for v in ["Python", "a", "LongerThanTen"]:
    assert rerun(word=v) == "|" + v.ljust(10) + "|"`, solution: 'word = "Python"\nprint("|" + word.ljust(10) + "|")' } },
    { exercise: { task: { en: 'Print `price` right-aligned in a width of 8, between `|` signs.', hi: '`price` ko width 8 mein right-align karke `|` signs ke beech print karo.' }, starter: 'price = "135.50"\n',
      test: c`for v in ["135.50", "5", "12345678"]:
    assert rerun(price=v) == "|" + v.rjust(8) + "|"`, solution: 'price = "135.50"\nprint("|" + price.rjust(8) + "|")' } },
    { exercise: { task: { en: 'Print `title` centred in a line of width `width`, filled with `=`.', hi: '`title` ko `width` chaudi line ke beech mein `=` se bhar kar print karo.' }, starter: 'title = "CodeSeekho"\nwidth = 30\n',
      test: c`for t, w in [("CodeSeekho", 30), ("Hi", 7), ("Report", 20)]:
    assert rerun(title=t, width=w) == t.center(w, "=")`, solution: 'title = "CodeSeekho"\nwidth = 30\nprint(title.center(width, "="))' } },
    { exercise: { task: { en: 'Print the roll number `roll` (an int) as a 3-digit code with leading zeros: `Roll: 007`.', hi: 'Roll number `roll` (int) ko shuru ke zeros ke saath 3-digit code ki tarah print karo: `Roll: 007`.' }, starter: 'roll = 7\n',
      test: c`for v in [7, 42, 123, 1234]:
    assert rerun(roll=v) == "Roll: " + str(v).zfill(3)`, solution: 'roll = 7\nprint("Roll: " + str(roll).zfill(3))' } },
    { exercise: { task: { en: 'Make an invoice ID: `INV-` followed by `n` padded to 6 digits (`n = 123` → `INV-000123`).', hi: 'Invoice ID banao: `INV-` ke baad `n` 6 digits tak pad (`n = 123` → `INV-000123`).' }, starter: 'n = 123\n',
      test: c`for v in [123, 1, 999999]:
    assert rerun(n=v) == "INV-" + str(v).zfill(6)`, solution: 'n = 123\nprint("INV-" + str(n).zfill(6))' } },
    { exercise: { task: { en: 'Print the time `h`:`m` as `HH:MM` with two digits each (`9`, `5` → `09:05`).', hi: 'Time `h`:`m` ko do-do digits ke saath `HH:MM` print karo (`9`, `5` → `09:05`).' }, starter: 'h = 9\nm = 5\n',
      test: c`for h, m in [(9, 5), (12, 30), (0, 0), (23, 9)]:
    assert rerun(h=h, m=m) == f"{h:02d}:{m:02d}"`, solution: 'h = 9\nm = 5\nprint(str(h).zfill(2) + ":" + str(m).zfill(2))' } },
    { exercise: { task: { en: 'Print `n` in binary as exactly 8 bits (with leading zeros).', hi: '`n` ko binary mein bilkul 8 bits (shuru ke zeros ke saath) print karo.' }, starter: 'n = 10\n',
      test: c`for v in [10, 0, 255, 128]:
    assert rerun(n=v) == bin(v)[2:].zfill(8)`, solution: 'n = 10\nprint(bin(n)[2:].zfill(8))' } },
    { exercise: { task: { en: 'Print the temperature `t` (may be negative) padded with zeros to width 4, keeping the sign in front (`-5` → `-005`).', hi: 'Temperature `t` (negative ho sakta hai) ko zeros se width 4 tak pad karo, sign aage rakh kar (`-5` → `-005`).' }, starter: 't = -5\n',
      test: c`for v in [-5, 5, -123, 42]:
    assert rerun(t=v) == str(v).zfill(4)`, solution: 't = -5\nprint(str(t).zfill(4))' } },
    { exercise: { task: { en: 'Print a menu line: `item` on the left and `price` on the right, filled with dots so that the whole line is exactly 20 characters (`Tea.............15`).', hi: 'Menu line print karo: `item` left mein aur `price` right mein, beech mein dots taaki poori line bilkul 20 characters ki ho (`Tea.............15`).' }, starter: 'item = "Tea"\nprice = "15"\n',
      test: c`for i, p in [("Tea", "15"), ("Samosa", "120"), ("Coffee", "9")]:
    out = rerun(item=i, price=p)
    assert len(out) == 20, "The line must be exactly 20 characters"
    assert out == i.ljust(20 - len(p), ".") + p`, solution: 'item = "Tea"\nprice = "15"\nprint(item.ljust(20 - len(price), ".") + price)' } },
    { exercise: { task: { en: 'Print a 3-line box of width `w`: `+---...---+`, then `|` + `text` centred + `|`, then the border again.', hi: '`w` width ka 3-line box print karo: `+---...---+`, phir `|` + beech mein `text` + `|`, phir border dobara.' }, starter: 'text = "Welcome"\nw = 20\n',
      test: c`for t, w in [("Welcome", 20), ("Hi", 8), ("Python", 12)]:
    border = "+" + "-" * (w - 2) + "+"
    assert rerun(text=t, w=w) == f"{border}\n|{t.center(w - 2)}|\n{border}"`, solution: 'text = "Welcome"\nw = 20\nborder = "+" + "-" * (w - 2) + "+"\nprint(border)\nprint("|" + text.center(w - 2) + "|")\nprint(border)' } },
    { exercise: { task: { en: 'Print a two-row table: the header `Name` / `Marks` and the row `name` / `marks`. Names take 10 characters (left), marks 5 (right).', hi: 'Do row ki table print karo: header `Name` / `Marks` aur row `name` / `marks`. Naam 10 characters (left), marks 5 (right).' }, starter: 'name = "Asha"\nmarks = 91\n',
      test: c`for n, m in [("Asha", 91), ("Ravi Kumar", 100), ("Al", 5)]:
    assert rerun(name=n, marks=m) == "Name".ljust(10) + "Marks".rjust(5) + "\n" + n.ljust(10) + str(m).rjust(5)`, solution: 'name = "Asha"\nmarks = 91\nprint("Name".ljust(10) + "Marks".rjust(5))\nprint(name.ljust(10) + str(marks).rjust(5))' } },
    { exercise: { task: { en: 'Mask a card number: keep the last 4 digits and replace the others with `*`, using `rjust` (`4386112233447788` → `************7788`).', hi: 'Card number mask karo: aakhri 4 digits rakho aur baaki ko `*` se badlo, `rjust` se (`4386112233447788` → `************7788`).' }, starter: 'card = "4386112233447788"\n',
      test: c`import linecache
assert "rjust" in "".join(linecache.getlines("main.py")), "Use rjust"
for v in ["4386112233447788", "12345678"]:
    assert rerun(card=v) == v[-4:].rjust(len(v), "*")`, solution: 'card = "4386112233447788"\nprint(card[-4:].rjust(len(card), "*"))' } },
    { exercise: { task: { en: 'Print a progress bar of width 20: `done` `#` signs followed by `-` up to 20, between `[` `]`, then the percentage (`done = 5` → `[#####---------------] 25%`).', hi: 'Width 20 ka progress bar print karo: `done` `#` signs, phir 20 tak `-`, `[` `]` ke beech, phir percentage (`done = 5` → `[#####---------------] 25%`).' }, starter: 'done = 5\n',
      test: c`for v in [5, 0, 20, 13]:
    assert rerun(done=v) == "[" + ("#" * v).ljust(20, "-") + "] " + str(v * 5) + "%"`, solution: 'done = 5\nprint("[" + ("#" * done).ljust(20, "-") + "] " + str(done * 5) + "%")' } },
    { exercise: { task: { en: 'Print a staircase of 4 lines made of `#`, right-aligned in width 4 and filled with `.` (line i has i signs): `...#`, `..##`, `.###`, `####`. Use `rjust`.', hi: '`#` se 4 lines ki seedhi print karo, width 4 mein right-aligned aur `.` se bhari (line i mein i signs): `...#`, `..##`, `.###`, `####`. `rjust` use karo.' }, starter: '',
      test: c`import linecache
assert "rjust" in "".join(linecache.getlines("main.py")), "Use rjust"
assert rerun() == "...#\n..##\n.###\n####"`, solution: 'print("#".rjust(4, "."))\nprint("##".rjust(4, "."))\nprint("###".rjust(4, "."))\nprint("####".rjust(4, "."))' } },
    { exercise: { task: { en: 'Read a name with `input()` and print it centred in a line of 20 `*` characters.', hi: '`input()` se naam lo aur use 20 `*` characters ki line ke beech mein print karo.' }, starter: 'name = input()\n', stdin: 'Asha',
      test: c`for v in ["Asha", "Manish", "Al"]:
    assert rerun(_input=[v]) == v.center(20, "*")`, solution: 'name = input()\nprint(name.center(20, "*"))' } },
    { exercise: { task: { en: 'Convert the tab-separated `row` so that tab stops are every 8 columns, and print it.', hi: 'Tab-separated `row` ko aise badlo ki har 8 columns par tab stop ho, aur print karo.' }, starter: 'row = "Asha\\t91\\tDelhi"\n',
      test: c`import linecache
assert "expandtabs" in "".join(linecache.getlines("main.py")), "Use expandtabs"
for v in ["Asha\t91\tDelhi", "a\tb"]:
    assert rerun(row=v) == v.expandtabs(8)`, solution: 'row = "Asha\\t91\\tDelhi"\nprint(row.expandtabs(8))' } },
  ],
};
