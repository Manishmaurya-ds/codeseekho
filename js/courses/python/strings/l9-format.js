// Python › Working with text › 9. Formatting: f-strings, format(), %. Original lesson written for CodeSeekho.
const c = String.raw;

export default {
  id: 'string-format',
  title: { en: 'Formatting output: f-strings, format() and the format spec', hi: 'Output formatting: f-strings, format() aur format spec' },
  blocks: [
    { en: `Almost every program ends by showing results: "Total: ₹1,250.00", "Accuracy: 93.47%", "Roll 007". **Formatting** controls exactly how values look: how many decimal places, commas in big numbers, percentages, padding, alignment, binary/hex.

Python has three ways to do it:
1. **f-strings** \`f"..."\` (Python 3.6+): the modern, fastest, most readable way. Use these.
2. **\`str.format()\`**: \`"{} scored {}".format(name, marks)\`. You'll see it in older code and when the template is stored separately from the values.
3. **\`%\` formatting**: \`"%s scored %d" % (name, marks)\`. The oldest style, still found in logging code and old tutorials.

All three share the same **format spec** mini-language (the part after \`:\`), so learning it once pays off everywhere, including in data-science libraries that print tables and charts.`,
      hi: `Lagbhag har program result dikha kar khatam hota hai: "Total: ₹1,250.00", "Accuracy: 93.47%", "Roll 007". **Formatting** tay karti hai ki values bilkul kaise dikhein: kitne decimal, bade numbers mein commas, percentages, padding, alignment, binary/hex.

Python mein teen tareeke hain:
1. **f-strings** \`f"..."\` (Python 3.6+): modern, sabse tez, sabse saaf tareeka. Yahi use karo.
2. **\`str.format()\`**: \`"{} scored {}".format(name, marks)\`. Purane code mein dikhega aur jab template values se alag rakha ho.
3. **\`%\` formatting**: \`"%s scored %d" % (name, marks)\`. Sabse purana style, logging code aur purane tutorials mein abhi bhi milta hai.

Teeno ek hi **format spec** mini-language share karte hain (\`:\` ke baad wala hissa), isliye ek baar seekhna har jagah kaam aata hai, data-science libraries ki tables aur charts mein bhi.` },

    { h: { en: 'f-strings: expressions inside { }', hi: 'f-strings: { } ke andar expressions' } },
    { en: `Inside \`{ }\` you can write **any expression**, not just a variable name: maths, method calls, indexing, function calls, even a conditional expression. Python evaluates it and inserts the result.

- To print a real brace, double it: \`{{\` and \`}}\`.
- \`f"{x=}"\` (Python 3.8+) prints the expression **and** its value, like \`x=42\`: a superb debugging shortcut.
- Quotes inside \`{ }\` should differ from the outer quotes in older Python versions: \`f"{d['key']}"\`.`,
      hi: `\`{ }\` ke andar **koi bhi expression** likh sakte ho, sirf variable naam nahi: maths, method calls, indexing, function calls, conditional expression bhi. Python use evaluate karke result daal deta hai.

- Asli brace print karne ke liye double karo: \`{{\` aur \`}}\`.
- \`f"{x=}"\` (Python 3.8+) expression **aur** uski value dono print karta hai, jaise \`x=42\`: debugging ka zabardast shortcut.
- Purane Python versions mein \`{ }\` ke andar ke quotes bahar wale quotes se alag hone chahiye: \`f"{d['key']}"\`.` },
    { title: { en: 'Expressions, braces and debugging', hi: 'Expressions, braces aur debugging' },
      code: c`name = "asha"
marks = [72, 88, 95]
print(f"{name.title()} scored {sum(marks)} in {len(marks)} tests")
print(f"Average: {sum(marks) / len(marks)}")
print(f"Best: {max(marks)}, first letter: {name[0].upper()}")
print(f"Result: {'Pass' if min(marks) >= 33 else 'Fail'}")

print(f"Use {{name}} to insert a value")
x = 42
print(f"{x=}", f"{x * 2 = }")` },
    { how: { en: `- **Line 3** a method call, \`sum\` and \`len\` inside the braces → Asha scored 255 in 3 tests.
- **Line 4** the raw average 85.0 (we'll control decimals next).
- **Line 5** \`max\` and indexing + upper → Best: 95, first letter: A.
- **Line 6** a conditional expression inside an f-string → Result: Pass.
- **Line 8** doubled braces print literally → Use {name} to insert a value.
- **Line 10** the "=" form shows the code and the value: \`x=42 x * 2 = 84\`.`,
      hi: `- **Line 3** braces ke andar method call, \`sum\` aur \`len\` → Asha scored 255 in 3 tests.
- **Line 4** kaccha average 85.0 (decimals aage control karenge).
- **Line 5** \`max\` aur indexing + upper → Best: 95, first letter: A.
- **Line 6** f-string ke andar conditional expression → Result: Pass.
- **Line 8** double braces seedhe print hote hain → Use {name} to insert a value.
- **Line 10** "=" wala form code aur value dono dikhata hai: \`x=42 x * 2 = 84\`.` } },

    { h: { en: 'The format spec: numbers and decimals', hi: 'Format spec: numbers aur decimals' } },
    { en: `After the value, a colon starts the **format spec**: \`f"{value:spec}"\`. The most used specs for numbers:

| Spec | Meaning | \`f"{1234.5678:spec}"\` |
|---|---|---|
| \`.2f\` | fixed point, 2 decimals (rounded) | \`1234.57\` |
| \`.0f\` | no decimals | \`1235\` |
| \`,\` | thousands separator | \`1,234.5678\` |
| \`,.2f\` | both | \`1,234.57\` |
| \`_\` | underscore separator | \`1_234.5678\` |
| \`.2%\` | multiply by 100, add % | (for 0.9347 → \`93.47%\`) |
| \`.2e\` | scientific notation | \`1.23e+03\` |
| \`.3g\` | "general": 3 significant digits | \`1.23e+03\` |
| \`+\` | always show the sign | \`+1234.5678\` |
| \`d\` | integer (ints only) | (for 42 → \`42\`) |

The rounding follows the same rules as \`round()\`. Note: Python's \`,\` groups in thousands (1,00,000 in the Indian system shows as 100,000).`,
      hi: `Value ke baad colon **format spec** shuru karta hai: \`f"{value:spec}"\`. Numbers ke sabse zyada use hone wale specs:

| Spec | Matlab | \`f"{1234.5678:spec}"\` |
|---|---|---|
| \`.2f\` | fixed point, 2 decimal (round) | \`1234.57\` |
| \`.0f\` | decimal nahi | \`1235\` |
| \`,\` | hazaar wala separator | \`1,234.5678\` |
| \`,.2f\` | dono | \`1,234.57\` |
| \`_\` | underscore separator | \`1_234.5678\` |
| \`.2%\` | 100 se guna, % jodo | (0.9347 ke liye → \`93.47%\`) |
| \`.2e\` | scientific notation | \`1.23e+03\` |
| \`.3g\` | "general": 3 significant digits | \`1.23e+03\` |
| \`+\` | sign hamesha dikhao | \`+1234.5678\` |
| \`d\` | integer (sirf ints) | (42 ke liye → \`42\`) |

Rounding \`round()\` jaise hi niyam maanti hai. Dhyaan do: Python ka \`,\` hazaaron mein group karta hai (Indian system ka 1,00,000 yahan 100,000 dikhta hai).` },
    { title: { en: 'Money, percentages and big numbers', hi: 'Paisa, percentages aur bade numbers' },
      code: c`price = 1234.5678
print(f"₹{price:.2f}")
print(f"₹{price:,.2f}")
print(f"{price:.0f}", f"{price:_}")

accuracy = 0.93467
print(f"Accuracy: {accuracy:.2%}")
print(f"Accuracy: {accuracy * 100:.1f}%")

population = 1428627663
print(f"{population:,}", f"{population:.2e}")
print(f"{5:+d} {-5:+d} {3.14159:.3g}")` },
    { how: { en: `- **Line 2** 2 decimals → ₹1234.57. **Line 3** with commas → ₹1,234.57.
- **Line 4** no decimals → 1235; underscores → 1_234.5678.
- **Line 7** \`%\` multiplies by 100 → Accuracy: 93.47%. This is exactly how ML results are printed.
- **Line 8** the same thing by hand, with 1 decimal → 93.5%.
- **Line 11** 1,428,627,663 and 1.43e+09 (scientific notation, as in many data tools).
- **Line 12** forced signs +5 -5 and 3 significant digits 3.14.`,
      hi: `- **Line 2** 2 decimal → ₹1234.57. **Line 3** commas ke saath → ₹1,234.57.
- **Line 4** decimal nahi → 1235; underscores → 1_234.5678.
- **Line 7** \`%\` 100 se guna karta hai → Accuracy: 93.47%. ML results bilkul aise print hote hain.
- **Line 8** wahi kaam haath se, 1 decimal → 93.5%.
- **Line 11** 1,428,627,663 aur 1.43e+09 (scientific notation, kai data tools ki tarah).
- **Line 12** zabardasti signs +5 -5 aur 3 significant digits 3.14.` } },

    { h: { en: 'Width, alignment and fill', hi: 'Width, alignment aur fill' } },
    { en: `The full pattern is \`[fill][align][sign][0][width][,][.precision][type]\`. For layout:

- \`<\` left, \`>\` right, \`^\` centre, followed by the **width**: \`f"{name:<10}"\`, \`f"{price:>8.2f}"\`, \`f"{title:^20}"\`.
- A **fill** character goes before the align sign: \`f"{title:*^20}"\`, \`f"{n:0>3}"\`.
- \`0\` before the width pads numbers with zeros (after the sign): \`f"{7:03d}"\` → 007, \`f"{-7:04d}"\` → -007.
- Defaults: strings align **left**, numbers align **right**.
- The width can come from a variable with nested braces: \`f"{name:<{w}}"\`.`,
      hi: `Poora pattern \`[fill][align][sign][0][width][,][.precision][type]\` hai. Layout ke liye:

- \`<\` left, \`>\` right, \`^\` beech, uske baad **width**: \`f"{name:<10}"\`, \`f"{price:>8.2f}"\`, \`f"{title:^20}"\`.
- **Fill** character align sign se pehle aata hai: \`f"{title:*^20}"\`, \`f"{n:0>3}"\`.
- Width se pehle \`0\` numbers ko zeros se pad karta hai (sign ke baad): \`f"{7:03d}"\` → 007, \`f"{-7:04d}"\` → -007.
- Default: strings **left**, numbers **right** align hote hain.
- Width variable se nested braces dwara aa sakti hai: \`f"{name:<{w}}"\`.` },
    { title: { en: 'A neat bill in three lines of code', hi: 'Teen lines mein saaf bill' },
      code: c`print(f"{'Item':<10}{'Qty':>5}{'Amount':>10}")
print(f"{'Tea':<10}{2:>5}{30:>10.2f}")
print(f"{'Samosa':<10}{6:>5}{120:>10.2f}")
print(f"{'TOTAL':*^25}")
print(f"{150:>25,.2f}")

w = 12
print(f"[{'left':<{w}}][{'right':>{w}}]")
print(f"{7:03d} {-7:04d} {42:0>5}")` },
    { how: { en: `- **Line 1** header: "Item" left in 10, "Qty" right in 5, "Amount" right in 10.
- **Lines 2–3** the same widths, with 2-decimal amounts → the columns line up.
- **Line 4** a centred title in 25, filled with stars.
- **Line 5** a right-aligned total with comma and 2 decimals.
- **Line 8** widths from the variable \`w\`.
- **Line 9** 007, -007 and 00042.`,
      hi: `- **Line 1** header: "Item" 10 mein left, "Qty" 5 mein right, "Amount" 10 mein right.
- **Line 2–3** wahi widths, 2-decimal amounts ke saath → columns seedhe.
- **Line 4** 25 mein beech ka title, stars se bhara.
- **Line 5** comma aur 2 decimal ke saath right-aligned total.
- **Line 8** widths variable \`w\` se.
- **Line 9** 007, -007 aur 00042.` } },

    { h: { en: 'Binary, octal, hex and characters', hi: 'Binary, octal, hex aur characters' } },
    { en: `Integer types: \`b\` binary, \`o\` octal, \`x\` / \`X\` hex (small / capital), \`c\` the character with that code. Add \`#\` to show the prefix (\`0b\`, \`0o\`, \`0x\`) and a width with \`0\` for fixed length: \`f"{5:08b}"\` → \`00000101\`. Colour codes are a nice example: \`f"#{255:02x}{136:02x}{0:02x}"\` → \`#ff8800\`.`,
      hi: `Integer types: \`b\` binary, \`o\` octal, \`x\` / \`X\` hex (small / capital), \`c\` us code wala character. Prefix (\`0b\`, \`0o\`, \`0x\`) dikhane ke liye \`#\` jodo aur fixed length ke liye \`0\` ke saath width: \`f"{5:08b}"\` → \`00000101\`. Colour codes accha example hain: \`f"#{255:02x}{136:02x}{0:02x}"\` → \`#ff8800\`.` },
    { title: { en: 'Number systems with format specs', hi: 'Format specs se number systems' },
      code: c`n = 202
print(f"{n:b} {n:o} {n:x} {n:X}")
print(f"{n:#b} {n:#x}")
print(f"{5:08b}")
r, g, b = 255, 136, 0
print(f"#{r:02x}{g:02x}{b:02x}")
print(f"{65:c}{66:c}{2309:c}")` },
    { how: { en: `- **Line 2** 11001010 312 ca CA. **Line 3** with prefixes 0b11001010 0xca.
- **Line 4** a full byte → 00000101.
- **Line 6** a web colour → #ff8800 (each part padded to 2 hex digits).
- **Line 7** characters from codes → AB and अ (code 2309).`,
      hi: `- **Line 2** 11001010 312 ca CA. **Line 3** prefixes ke saath 0b11001010 0xca.
- **Line 4** poora byte → 00000101.
- **Line 6** web colour → #ff8800 (har hissa 2 hex digits tak pad).
- **Line 7** codes se characters → AB aur अ (code 2309).` } },

    { h: { en: 'str.format() and format()', hi: 'str.format() aur format()' } },
    { en: `\`"template".format(values)\` fills the \`{}\` slots in order. You can number them (\`{0}\`, \`{1}\`, reuse allowed) or name them (\`{name}\`), and the same \`:spec\` works. It's useful when the **template is decided first** and the values arrive later, e.g. message templates in an app or a translation file.

The built-in \`format(value, spec)\` applies one spec to one value and returns a string: \`format(0.5, ".1%")\` → \`"50.0%"\`.`,
      hi: `\`"template".format(values)\` \`{}\` slots ko kram se bharta hai. Unhe number de sakte ho (\`{0}\`, \`{1}\`, dobara use allowed) ya naam (\`{name}\`), aur wahi \`:spec\` chalta hai. Jab **template pehle tay ho** aur values baad mein aayein, tab kaam ka, jaise app ke message templates ya translation file.

Built-in \`format(value, spec)\` ek value par ek spec lagakar string lautata hai: \`format(0.5, ".1%")\` → \`"50.0%"\`.` },
    { title: { en: 'Templates with format()', hi: 'format() ke saath templates' },
      code: c`print("{} scored {} marks".format("Asha", 91))
print("{0} vs {1}, and {0} wins".format("India", "Australia"))
print("{name} lives in {city}".format(city="Pune", name="Ravi"))
print("Total: {:,.2f}".format(1250))

template = "Dear {}, your order #{:05d} is {}."
print(template.format("Meera", 42, "shipped"))
print(format(0.5, ".1%"), format(1234567, ","), format(42, "b"))` },
    { how: { en: `- **Line 1** slots filled in order. **Line 2** numbered slots, "India" used twice.
- **Line 3** named slots; the order of arguments doesn't matter.
- **Line 4** specs work the same → Total: 1,250.00.
- **Lines 6–7** a reusable template → Dear Meera, your order #00042 is shipped.
- **Line 8** the \`format()\` function → 50.0% 1,234,567 101010.`,
      hi: `- **Line 1** slots kram se bhare. **Line 2** numbered slots, "India" do baar use.
- **Line 3** named slots; arguments ka kram maayne nahi.
- **Line 4** specs waise hi chalte hain → Total: 1,250.00.
- **Line 6–7** dobara use hone wala template → Dear Meera, your order #00042 is shipped.
- **Line 8** \`format()\` function → 50.0% 1,234,567 101010.` } },

    { h: { en: 'Old-style % formatting', hi: 'Purana % formatting' } },
    { en: `\`"format" % values\` uses placeholders: \`%s\` string (anything), \`%d\` integer, \`%f\` float (\`%.2f\` for 2 decimals), \`%x\` hex, \`%%\` a real percent sign. Several values go in a tuple: \`"%s is %d" % ("Asha", 21)\`. You should be able to **read** it (logging, older code), but write f-strings in new code.`,
      hi: `\`"format" % values\` placeholders use karta hai: \`%s\` string (kuch bhi), \`%d\` integer, \`%f\` float (2 decimal ke liye \`%.2f\`), \`%x\` hex, \`%%\` asli percent sign. Kai values tuple mein: \`"%s is %d" % ("Asha", 21)\`. Ise **padh** paana chahiye (logging, purana code), par naye code mein f-strings likho.` },
    { title: { en: 'Reading % formatting', hi: '% formatting padhna' },
      code: c`print("%s is %d years old" % ("Asha", 21))
print("Pi is about %.3f" % 3.14159)
print("Growth: %.1f%%" % 12.345)
print("%5d|%-5d|%05d" % (42, 42, 42))` },
    { how: { en: `- **Line 1** two values in a tuple. **Line 2** 3 decimals → 3.142.
- **Line 3** \`%%\` prints % → Growth: 12.3%.
- **Line 4** width 5 right, \`-\` for left, \`0\` for zeros → "   42|42   |00042".`,
      hi: `- **Line 1** tuple mein do values. **Line 2** 3 decimal → 3.142.
- **Line 3** \`%%\` % print karta hai → Growth: 12.3%.
- **Line 4** width 5 right, left ke liye \`-\`, zeros ke liye \`0\` → "   42|42   |00042".` } },
    { warn: { en: `\`f"{3.14159:.2}"\` (without \`f\`) means **2 significant digits** → 3.1, not 2 decimals. Always write \`.2f\` for decimal places. Also, \`d\` only works with ints: \`f"{3.5:d}"\` raises ValueError.`,
      hi: `\`f"{3.14159:.2}"\` (\`f\` ke bina) ka matlab **2 significant digits** → 3.1, 2 decimal nahi. Decimal places ke liye hamesha \`.2f\` likho. Aur \`d\` sirf ints ke saath chalta hai: \`f"{3.5:d}"\` ValueError deta hai.` } },

    { h: { en: 'Practice: quick check', hi: 'Practice: jaldi check' } },
    { quiz: [
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print(f"{3.14159:.2f}")', answer: '3.14', out: true, why: { en: 'Two decimal places.', hi: 'Do decimal.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print(f"{2.675:.1f}")', answer: '2.7', out: true, why: { en: 'Rounded to one decimal.', hi: 'Ek decimal tak round.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print(f"{1500000:,}")', answer: '1,500,000', out: true, why: { en: 'Comma every three digits.', hi: 'Har teen digits par comma.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print(f"{0.256:.1%}")', answer: '25.6%', out: true, why: { en: '% multiplies by 100.', hi: '% 100 se guna karta hai.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print(f"[{\'ab\':>5}]")', answer: '[   ab]', out: true, why: { en: 'Right-aligned in width 5.', hi: 'Width 5 mein right.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print(f"{7:03d}")', answer: '007', out: true, why: { en: 'Zero-padded to width 3.', hi: 'Width 3 tak zeros.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print(f"{10:b}")', answer: '1010', out: true, why: { en: 'b is binary.', hi: 'b binary hai.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'x = 5\nprint(f"{x=}")', answer: 'x=5', out: true, why: { en: 'The = form shows the name and the value.', hi: '= form naam aur value dikhata hai.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print("{1}-{0}".format("a", "b"))', answer: 'b-a', out: true, why: { en: 'Numbered slots.', hi: 'Numbered slots.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print("%d%%" % 50)', answer: '50%', out: true, why: { en: '%% is a literal percent sign.', hi: '%% asli percent sign hai.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print(f"{{x}}")', answer: '{x}', out: true, why: { en: 'Doubled braces are printed as braces.', hi: 'Double braces, braces ki tarah print.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print(f"{\'hi\':-^6}")', answer: '--hi--', out: true, why: { en: 'Fill "-", centre, width 6.', hi: 'Fill "-", beech, width 6.' } },
    ] },

    { h: { en: 'Practice: write the code', hi: 'Practice: code likho' } },
    { exercise: { task: { en: 'Print `price` with exactly 2 decimals after a rupee sign: `₹49.90`.', hi: '`price` ko rupee sign ke baad bilkul 2 decimal ke saath print karo: `₹49.90`.' }, starter: 'price = 49.9\n',
      test: c`for v in [49.9, 5, 1234.567]:
    assert rerun(price=v) == f"₹{v:.2f}"`, solution: 'price = 49.9\nprint(f"₹{price:.2f}")' } },
    { exercise: { task: { en: 'Print `amount` with commas between thousands and 2 decimals (`125000` → `125,000.00`).', hi: '`amount` ko hazaaron ke beech commas aur 2 decimal ke saath print karo (`125000` → `125,000.00`).' }, starter: 'amount = 125000\n',
      test: c`for v in [125000, 999.5, 1234567.891]:
    assert rerun(amount=v) == f"{v:,.2f}"`, solution: 'amount = 125000\nprint(f"{amount:,.2f}")' } },
    { exercise: { task: { en: 'A model got `correct` answers right out of `total`. Print `Accuracy: XX.X%` using the `%` format spec with 1 decimal.', hi: 'Model ne `total` mein se `correct` sahi kiye. `%` format spec se 1 decimal ke saath `Accuracy: XX.X%` print karo.' }, starter: 'correct = 187\ntotal = 200\n',
      test: c`for cc, t in [(187, 200), (1, 3), (50, 50)]:
    assert rerun(correct=cc, total=t) == f"Accuracy: {cc / t:.1%}"`, solution: 'correct = 187\ntotal = 200\nprint(f"Accuracy: {correct / total:.1%}")' } },
    { exercise: { task: { en: 'Print `name scored marks/total (PP%)` with the percentage rounded to a whole number, e.g. `Asha scored 456/500 (91%)`.', hi: '`name scored marks/total (PP%)` print karo, percentage poore number tak round, jaise `Asha scored 456/500 (91%)`.' }, starter: 'name = "Asha"\nmarks = 456\ntotal = 500\n',
      test: c`for n, m, t in [("Asha", 456, 500), ("Ravi", 1, 3), ("Meera", 500, 500)]:
    assert rerun(name=n, marks=m, total=t) == f"{n} scored {m}/{t} ({m / t:.0%})"`, solution: 'name = "Asha"\nmarks = 456\ntotal = 500\nprint(f"{name} scored {marks}/{total} ({marks / total:.0%})")' } },
    { exercise: { task: { en: 'Use the `=` debugging form to print both variables: `a=3 b=4` on one line.', hi: '`=` debugging form se dono variables print karo: ek line mein `a=3 b=4`.' }, starter: 'a = 3\nb = 4\n',
      test: c`import linecache
assert "=}" in "".join(linecache.getlines("main.py")), "Use f\"{a=}\""
for a, b in [(3, 4), (10, -1)]:
    assert rerun(a=a, b=b) == f"a={a} b={b}"`, solution: 'a = 3\nb = 4\nprint(f"{a=} {b=}")' } },
    { exercise: { task: { en: 'Print a table row: `item` left in 12 characters, `qty` right in 4, `price` right in 10 with 2 decimals (all on one line, no separators).', hi: 'Table row print karo: `item` 12 characters mein left, `qty` 4 mein right, `price` 10 mein right 2 decimal ke saath (ek line, koi separator nahi).' }, starter: 'item = "Samosa"\nqty = 6\nprice = 120\n',
      test: c`for i, q, p in [("Samosa", 6, 120), ("Tea", 2, 30.5), ("Paneer Tikka", 1, 250)]:
    assert rerun(item=i, qty=q, price=p) == f"{i:<12}{q:>4}{p:>10.2f}"`, solution: 'item = "Samosa"\nqty = 6\nprice = 120\nprint(f"{item:<12}{qty:>4}{price:>10.2f}")' } },
    { exercise: { task: { en: 'Print `title` centred in 30 characters, filled with `~`, using an f-string.', hi: 'f-string se `title` ko 30 characters ke beech `~` se bhar kar print karo.' }, starter: 'title = "Results"\n',
      test: c`import linecache
assert "center" not in "".join(linecache.getlines("main.py")), "Use the f-string format spec, not center()"
for v in ["Results", "Hi", "Python Course"]:
    assert rerun(title=v) == f"{v:~^30}"`, solution: 'title = "Results"\nprint(f"{title:~^30}")' } },
    { exercise: { task: { en: 'Print the order number `n` as `#` + 6 digits with leading zeros using a format spec (`42` → `#000042`).', hi: 'Format spec se order number `n` ko `#` + 6 digits shuru ke zeros ke saath print karo (`42` → `#000042`).' }, starter: 'n = 42\n',
      test: c`for v in [42, 1, 123456]:
    assert rerun(n=v) == f"#{v:06d}"`, solution: 'n = 42\nprint(f"#{n:06d}")' } },
    { exercise: { task: { en: 'Print `n` in binary, octal and hex (capital letters) separated by spaces, **with** prefixes: `0b1010 0o12 0XA`.', hi: '`n` ko binary, octal aur hex (capital letters) mein spaces se alag, prefixes **ke saath** print karo: `0b1010 0o12 0XA`.' }, starter: 'n = 10\n',
      test: c`for v in [10, 255, 1]:
    assert rerun(n=v) == f"{v:#b} {v:#o} {v:#X}"`, solution: 'n = 10\nprint(f"{n:#b} {n:#o} {n:#X}")' } },
    { exercise: { task: { en: 'Build a web colour code from `r`, `g`, `b` (0–255): `#` followed by each as 2 small hex digits (`255, 136, 0` → `#ff8800`).', hi: '`r`, `g`, `b` (0–255) se web colour code banao: `#` ke baad har ek 2 small hex digits (`255, 136, 0` → `#ff8800`).' }, starter: 'r = 255\ng = 136\nb = 0\n',
      test: c`for r, g, b in [(255, 136, 0), (0, 0, 0), (18, 52, 86)]:
    assert rerun(r=r, g=g, b=b) == f"#{r:02x}{g:02x}{b:02x}"`, solution: 'r = 255\ng = 136\nb = 0\nprint(f"#{r:02x}{g:02x}{b:02x}")' } },
    { exercise: { task: { en: 'Print the population with commas and, on the next line, in scientific notation with 2 decimals.', hi: 'Population ko commas ke saath aur agli line mein 2 decimal wale scientific notation mein print karo.' }, starter: 'population = 1428627663\n',
      test: c`for v in [1428627663, 1000, 98765]:
    assert rerun(population=v) == f"{v:,}\n{v:.2e}"`, solution: 'population = 1428627663\nprint(f"{population:,}")\nprint(f"{population:.2e}")' } },
    { exercise: { task: { en: 'Show the change in a stock price with a sign always shown and 2 decimals: `+12.50` or `-3.25`.', hi: 'Stock price ka badlaav hamesha sign aur 2 decimal ke saath dikhao: `+12.50` ya `-3.25`.' }, starter: 'change = 12.5\n',
      test: c`for v in [12.5, -3.25, 0]:
    assert rerun(change=v) == f"{v:+.2f}"`, solution: 'change = 12.5\nprint(f"{change:+.2f}")' } },
    { exercise: { task: { en: 'Use `str.format` with **named** slots to print `Ravi lives in Pune` from the variables.', hi: '**Named** slots wale `str.format` se variables se `Ravi lives in Pune` print karo.' }, starter: 'person = "Ravi"\nplace = "Pune"\n',
      test: c`import linecache
src = "".join(linecache.getlines("main.py"))
assert ".format(" in src and "=" in src[src.find(".format("):], "Use .format with named slots like {name}"
for p, pl in [("Ravi", "Pune"), ("Asha", "Goa")]:
    assert rerun(person=p, place=pl) == f"{p} lives in {pl}"`, solution: 'person = "Ravi"\nplace = "Pune"\nprint("{name} lives in {city}".format(name=person, city=place))' } },
    { exercise: { task: { en: 'Fill the stored `template` with `name`, `order` and `status` and print it.', hi: 'Rakhe hue `template` ko `name`, `order` aur `status` se bharo aur print karo.' }, starter: 'template = "Dear {}, your order #{:05d} is {}."\nname = "Meera"\norder = 42\nstatus = "shipped"\n',
      test: c`for n, o, s in [("Meera", 42, "shipped"), ("Asha", 12345, "delivered")]:
    assert rerun(name=n, order=o, status=s) == f"Dear {n}, your order #{o:05d} is {s}."`, solution: 'template = "Dear {}, your order #{:05d} is {}."\nname = "Meera"\norder = 42\nstatus = "shipped"\nprint(template.format(name, order, status))' } },
    { exercise: { task: { en: 'Print `name` left-aligned in a width stored in `w`, between `|` signs, using nested braces in the f-string.', hi: 'f-string mein nested braces se `name` ko `w` mein rakhi width mein left-align karke `|` signs ke beech print karo.' }, starter: 'name = "Asha"\nw = 10\n',
      test: c`for n, w in [("Asha", 10), ("Manish", 8), ("Al", 3)]:
    assert rerun(name=n, w=w) == f"|{n:<{w}}|"`, solution: 'name = "Asha"\nw = 10\nprint(f"|{name:<{w}}|")' } },
    { exercise: { task: { en: 'Rewrite the old `%` line as an f-string that prints exactly the same text.', hi: 'Purani `%` line ko aise f-string mein likho jo bilkul wahi text print kare.' }, starter: 'name = "Asha"\nage = 21\nheight = 1.6234\nprint("%s is %d years old and %.2f m tall" % (name, age, height))\n',
      test: c`import linecache
src = "".join(linecache.getlines("main.py"))
assert "%" not in src and ("f\"" in src or "f'" in src), "Use an f-string, without %"
for n, a, h in [("Asha", 21, 1.6234), ("Ravi", 30, 1.8)]:
    assert rerun(name=n, age=a, height=h) == f"{n} is {a} years old and {h:.2f} m tall"`, solution: 'name = "Asha"\nage = 21\nheight = 1.6234\nprint(f"{name} is {age} years old and {height:.2f} m tall")' } },
  ],
};
