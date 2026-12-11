// Python › Getting started › 1. Your first program and print() in depth. Original lesson written for CodeSeekho.
const c = String.raw;

export default {
  id: 'first-program',
  title: { en: 'Your first program: print() in depth', hi: 'Aapka pehla program: print() poori detail mein' },
  blocks: [
    { en: `A **program** is a list of instructions for the computer, written in a language the computer can follow. **Python** is one such language. It's famous for being easy to read, and it's used everywhere: websites (Instagram, YouTube), data science, artificial intelligence, automation scripts, and in exams like the IITM BS OPPE.

When you press **Run**, Python reads your instructions **from top to bottom, one line at a time**, and does each one. The very first instruction everyone learns is **\`print()\`**, which shows something on the screen (in the **Output** box under the editor).

In this lesson you'll learn \`print()\` completely: printing text and numbers, printing several things at once, controlling spaces and new lines with \`sep\` and \`end\`, special characters like \`\\n\` and \`\\t\`, printing quotes, multi-line text, comments, and the error messages beginners meet most often.`,
      hi: `**Program** computer ke liye instructions ki list hai, aisi language mein likhi jo computer samajh sake. **Python** aisi hi ek language hai. Ye padhne mein aasaan hone ke liye mashhoor hai, aur har jagah use hoti hai: websites (Instagram, YouTube), data science, artificial intelligence, automation scripts, aur IITM BS OPPE jaise exams mein.

Jab aap **Run** dabate ho, Python aapki instructions **upar se neeche, ek baar mein ek line** padhta hai aur har ek ko karta hai. Sabse pehli instruction jo sab seekhte hain wo hai **\`print()\`**, jo screen par kuch dikhati hai (editor ke neeche **Output** box mein).

Is lesson mein \`print()\` poori tarah seekhoge: text aur numbers print karna, ek saath kai cheezein print karna, \`sep\` aur \`end\` se spaces aur nayi lines control karna, \`\\n\` aur \`\\t\` jaise khaas characters, quotes print karna, kai lines ka text, comments, aur wo error messages jo beginners ko sabse zyada milte hain.` },

    { h: { en: 'Printing text', hi: 'Text print karna' } },
    { en: `To print text, put it inside **quotes** inside the brackets: \`print("Namaste")\`. The quotes tell Python where the text starts and ends. Text in quotes is called a **string**.

- You can use **double quotes** \`"..."\` or **single quotes** \`'...'\`. Both work the same; just start and end with the same kind.
- \`print\` is written in **small letters**, followed by **round brackets** \`( )\`.
- Each \`print()\` prints on a **new line**.`,
      hi: `Text print karne ke liye use brackets ke andar **quotes** mein rakho: \`print("Namaste")\`. Quotes Python ko batate hain ki text kahan shuru aur kahan khatam hota hai. Quotes wale text ko **string** kehte hain.

- **Double quotes** \`"..."\` ya **single quotes** \`'...'\` dono chalte hain; bas jis tarah ke quote se shuru karo, usi se khatam karo.
- \`print\` **small letters** mein likhte hain, uske baad **gol brackets** \`( )\`.
- Har \`print()\` **nayi line** mein print karta hai.` },
    { title: { en: 'Hello, world', hi: 'Hello, world' },
      code: c`print("Namaste, Python!")
print('I am learning to code.')
print("Line three")` },
    { how: { en: `- **Line 1** \`print\` is the instruction; the brackets hold what to show; the double quotes mark the text. Output: \`Namaste, Python!\` (without quotes: quotes are not printed).
- **Line 2** uses single quotes. Exactly the same result style.
- **Line 3** runs after line 2, so its text appears on the next line.
- Change any text inside the quotes and press Run again. Experimenting is the fastest way to learn.`,
      hi: `- **Line 1** \`print\` instruction hai; brackets mein wo hai jo dikhana hai; double quotes text ko mark karte hain. Output: \`Namaste, Python!\` (bina quotes ke: quotes print nahi hote).
- **Line 2** single quotes use karti hai. Bilkul waisa hi result.
- **Line 3** line 2 ke baad chalti hai, isliye uska text agli line mein aata hai.
- Quotes ke andar koi bhi text badlo aur dobara Run dabao. Experiment karna seekhne ka sabse tez tareeka hai.` } },

    { h: { en: 'Printing numbers and calculations', hi: 'Numbers aur calculations print karna' } },
    { en: `Numbers **don't need quotes**. Without quotes, Python treats \`2 + 3\` as maths and prints the answer, 5. With quotes, \`"2 + 3"\` is just text and is printed as it is. This difference (number vs text) is one of the most important ideas in programming.

Maths symbols in Python: \`+\` add, \`-\` subtract, \`*\` multiply, \`/\` divide (always gives a decimal), \`**\` power. You'll learn all operators in detail in the operators lesson.`,
      hi: `Numbers ko **quotes nahi chahiye**. Bina quotes ke Python \`2 + 3\` ko maths samajhta hai aur jawab 5 print karta hai. Quotes ke saath \`"2 + 3"\` sirf text hai aur waisa hi print hota hai. Ye farak (number bandaam text) programming ke sabse zaroori ideas mein se ek hai.

Python mein maths ke nishaan: \`+\` jodna, \`-\` ghatana, \`*\` guna, \`/\` bhaag (hamesha decimal deta hai), \`**\` power. Saare operators detail mein operators lesson mein seekhoge.` },
    { title: { en: 'Numbers versus text', hi: 'Numbers bandaam text' },
      code: c`print(7)
print(2 + 3)
print("2 + 3")
print(10 * 4)
print(15 / 4)
print(2 ** 10)` },
    { how: { en: `- **Line 1** prints the number 7.
- **Line 2** no quotes → Python calculates \`2 + 3\` and prints **5**.
- **Line 3** quotes → it's text → prints **2 + 3** exactly.
- **Line 4** \`*\` multiplies → **40**.
- **Line 5** \`/\` divides → **3.75** (a decimal).
- **Line 6** \`**\` is "to the power of": 2¹⁰ = **1024**.`,
      hi: `- **Line 1** number 7 print karti hai.
- **Line 2** quotes nahi → Python \`2 + 3\` calculate karke **5** print karta hai.
- **Line 3** quotes → ye text hai → bilkul **2 + 3** print hota hai.
- **Line 4** \`*\` guna karta hai → **40**.
- **Line 5** \`/\` bhaag karta hai → **3.75** (decimal).
- **Line 6** \`**\` matlab "ki power": 2¹⁰ = **1024**.` } },

    { h: { en: 'Several values in one print', hi: 'Ek print mein kai values' } },
    { en: `Give \`print()\` several values separated by **commas** and it prints them on one line with a **space** between each. You can mix text and numbers freely this way: \`print("Total:", 10 * 4)\`.`,
      hi: `\`print()\` ko **commas** laga ke kai values do, to wo unhe ek line mein, har ek ke beech ek **space** ke saath print karta hai. Is tarah text aur numbers aaraam se mila sakte ho: \`print("Total:", 10 * 4)\`.` },
    { title: { en: 'Commas put spaces between values', hi: 'Commas values ke beech space daalte hain' },
      code: c`print("Total:", 10 * 4)
print("Asha", "scored", 92, "marks")
print(1, 2, 3, 4, 5)
print("Price per pen:", 120 / 12, "rupees")` },
    { how: { en: `- **Line 1** two values: the text "Total:" and the result 40 → \`Total: 40\`. Notice you didn't type the space; the comma added it.
- **Line 2** four values → \`Asha scored 92 marks\`.
- **Line 3** five numbers with spaces → \`1 2 3 4 5\`.
- **Line 4** \`120 / 12\` is 10.0 → \`Price per pen: 10.0 rupees\`.`,
      hi: `- **Line 1** do values: text "Total:" aur result 40 → \`Total: 40\`. Dhyaan do, space aapne type nahi kiya; comma ne joda.
- **Line 2** chaar values → \`Asha scored 92 marks\`.
- **Line 3** paanch numbers spaces ke saath → \`1 2 3 4 5\`.
- **Line 4** \`120 / 12\` 10.0 hai → \`Price per pen: 10.0 rupees\`.` } },

    { h: { en: 'sep: what goes between the values', hi: 'sep: values ke beech kya aaye' } },
    { en: `By default the separator between values is a space. You can change it with **\`sep=\`** at the end inside the brackets: \`sep="-"\`, \`sep=", "\`, or \`sep=""\` for nothing at all. This is handy for dates, times, CSV-style lines and joining text.`,
      hi: `Default mein values ke beech separator ek space hai. Brackets ke andar end mein **\`sep=\`** se ise badal sakte ho: \`sep="-"\`, \`sep=", "\`, ya kuch bhi nahi ke liye \`sep=""\`. Dates, time, CSV jaisi lines aur text jodne ke liye kaam ka hai.` },
    { title: { en: 'Dates, times and CSV lines with sep', hi: 'sep se dates, time aur CSV lines' },
      code: c`print(11, 12, 2026, sep="-")
print(9, 30, 0, sep=":")
print("Asha", "Delhi", 92, sep=",")
print("co", "de", "seekho", sep="")
print("Python", "SQL", "HTML", sep=" | ")` },
    { how: { en: `- **Line 1** values joined with "-" → \`11-12-2026\`.
- **Line 2** joined with ":" → \`9:30:0\` (you'll learn to print \`09:30:00\` with formatting later).
- **Line 3** joined with "," → \`Asha,Delhi,92\`, a line of a CSV file.
- **Line 4** \`sep=""\` means no separator → \`codeseekho\`.
- **Line 5** a longer separator " | " → \`Python | SQL | HTML\`.`,
      hi: `- **Line 1** values "-" se judi → \`11-12-2026\`.
- **Line 2** ":" se judi → \`9:30:0\` (\`09:30:00\` print karna formatting mein baad mein seekhoge).
- **Line 3** "," se judi → \`Asha,Delhi,92\`, CSV file ki ek line.
- **Line 4** \`sep=""\` matlab koi separator nahi → \`codeseekho\`.
- **Line 5** lamba separator " | " → \`Python | SQL | HTML\`.` } },

    { h: { en: 'end: what comes after the line', hi: 'end: line ke baad kya aaye' } },
    { en: `After printing, \`print()\` normally moves to a **new line**. That's because its \`end\` is \`"\\n"\` (the new-line character) by default. Change it with **\`end=\`**: \`end=" "\` keeps the next print on the same line with a space, \`end=""\` adds nothing. An empty \`print()\` prints just a new line, which is a quick way to add a blank line.`,
      hi: `Print karne ke baad \`print()\` aam taur par **nayi line** par chala jaata hai. Wajah: default mein uska \`end\` \`"\\n"\` (nayi line ka character) hai. Ise **\`end=\`** se badlo: \`end=" "\` agle print ko space ke saath usi line par rakhta hai, \`end=""\` kuch nahi jodta. Khaali \`print()\` sirf ek nayi line print karta hai, khaali line daalne ka aasaan tareeka.` },
    { title: { en: 'Staying on the same line', hi: 'Usi line par rehna' },
      code: c`print("Loading", end="")
print("...", end="")
print("done")
print()
print("A", end=" -> ")
print("B", end=" -> ")
print("C")` },
    { how: { en: `- **Line 1** prints "Loading" and **doesn't** move to a new line (\`end=""\`).
- **Line 2** prints "..." right after it, still on the same line.
- **Line 3** prints "done" with the normal ending (new line) → the first line reads \`Loading...done\`.
- **Line 4** an empty \`print()\` → a blank line.
- **Lines 5–7** \`end=" -> "\` puts an arrow after A and B → \`A -> B -> C\`.`,
      hi: `- **Line 1** "Loading" print karti hai aur nayi line par **nahi** jaati (\`end=""\`).
- **Line 2** uske theek baad "..." print karti hai, usi line par.
- **Line 3** normal ending (nayi line) ke saath "done" → pehli line: \`Loading...done\`.
- **Line 4** khaali \`print()\` → ek khaali line.
- **Line 5–7** \`end=" -> "\` A aur B ke baad arrow lagata hai → \`A -> B -> C\`.` } },
    { title: { en: 'sep and end together', hi: 'sep aur end saath mein' },
      code: c`print(1, 2, 3, sep=", ", end=".\n")
print("x", "y", sep="", end="!\n")` },
    { how: { en: `- **Line 1** values joined by ", ", and the line ends with ".\\n" (a full stop, then a new line) → \`1, 2, 3.\`
- **Line 2** no separator, ends with "!" and a new line → \`xy!\`
- When you change \`end\`, include \`\\n\` yourself if you still want a new line.`,
      hi: `- **Line 1** values ", " se judi, aur line ".\\n" (full stop, phir nayi line) se khatam → \`1, 2, 3.\`
- **Line 2** separator nahi, "!" aur nayi line se khatam → \`xy!\`
- \`end\` badlo aur phir bhi nayi line chahiye, to \`\\n\` khud jodo.` } },

    { h: { en: 'Special characters: escape sequences', hi: 'Khaas characters: escape sequences' } },
    { en: `Inside a string, a **backslash \`\\\`** starts an **escape sequence**: two characters that together mean one special character.

| Escape | Meaning |
|---|---|
| \`\\n\` | new line |
| \`\\t\` | tab (a wide gap, useful for columns) |
| \`\\\\\` | one backslash |
| \`\\"\` | a double quote inside "..." |
| \`\\'\` | a single quote inside '...' |

Windows file paths like \`C:\\new\\table\` are a classic trap: \`\\n\` and \`\\t\` inside them become a new line and a tab! Write \`\\\\\` or use a **raw string** \`r"C:\\new\\table"\`, in which backslashes are kept as they are.`,
      hi: `String ke andar **backslash \`\\\`** ek **escape sequence** shuru karta hai: do characters jo milkar ek khaas character banate hain.

| Escape | Matlab |
|---|---|
| \`\\n\` | nayi line |
| \`\\t\` | tab (chauda gap, columns ke liye kaam ka) |
| \`\\\\\` | ek backslash |
| \`\\"\` | "..." ke andar double quote |
| \`\\'\` | '...' ke andar single quote |

\`C:\\new\\table\` jaise Windows file paths classic jaal hain: inke andar \`\\n\` aur \`\\t\` nayi line aur tab ban jaate hain! \`\\\\\` likho ya **raw string** \`r"C:\\new\\table"\` use karo, jisme backslash waise hi rehte hain.` },
    { title: { en: 'New lines, tabs and backslashes', hi: 'Nayi lines, tabs aur backslashes' },
      code: c`print("Line one\nLine two\nLine three")
print("Name\tMarks")
print("Asha\t92")
print("Ravi\t85")
print("Folder: C:\\Users\\Asha")
print(r"Raw: C:\new\table")` },
    { how: { en: `- **Line 1** one print, but each \`\\n\` starts a new line → three lines of output.
- **Lines 2–4** \`\\t\` jumps to the next tab stop, so the marks line up in a column like a small table.
- **Line 5** \`\\\\\` prints a single backslash → \`C:\\Users\\Asha\`.
- **Line 6** the \`r\` before the quotes makes a raw string: \`\\n\` and \`\\t\` stay as they are.`,
      hi: `- **Line 1** ek print, lekin har \`\\n\` nayi line shuru karta hai → output ki teen lines.
- **Line 2–4** \`\\t\` agle tab stop par koodta hai, isliye marks chhoti table ki tarah column mein aate hain.
- **Line 5** \`\\\\\` ek backslash print karta hai → \`C:\\Users\\Asha\`.
- **Line 6** quotes se pehle \`r\` raw string banata hai: \`\\n\` aur \`\\t\` waise hi rehte hain.` } },

    { h: { en: 'Printing quotes and long text', hi: 'Quotes aur lamba text print karna' } },
    { en: `How do you print a quote mark? Three ways:

1. Use the **other** kind of quotes outside: \`print('He said "Hi"')\` or \`print("It's fine")\`.
2. Escape it: \`print("He said \\"Hi\\"")\`.
3. Use **triple quotes** \`"""..."""\` or \`'''...'''\`, which can also hold text over **several lines** exactly as you typed it.`,
      hi: `Quote ka nishaan kaise print karein? Teen tareeke:

1. Bahar **doosri** tarah ke quotes use karo: \`print('He said "Hi"')\` ya \`print("It's fine")\`.
2. Escape karo: \`print("He said \\"Hi\\"")\`.
3. **Triple quotes** \`"""..."""\` ya \`'''...'''\` use karo, jo **kai lines** ka text bhi bilkul waise hi rakh sakte hain jaise type kiya.` },
    { title: { en: 'Quotes inside quotes', hi: 'Quotes ke andar quotes' },
      code: c`print('He said "Namaste"')
print("It's a sunny day")
print("She replied \"Thank you\"")
print('Don\'t give up')` },
    { how: { en: `- **Line 1** single quotes outside, so double quotes inside are just characters.
- **Line 2** double quotes outside, so the apostrophe in "It's" is fine.
- **Line 3** \`\\"\` puts a double quote inside a double-quoted string.
- **Line 4** \`\\'\` puts a single quote inside a single-quoted string.`,
      hi: `- **Line 1** bahar single quotes, isliye andar ke double quotes bas characters hain.
- **Line 2** bahar double quotes, isliye "It's" ka apostrophe theek hai.
- **Line 3** \`\\"\` double-quoted string ke andar double quote daalta hai.
- **Line 4** \`\\'\` single-quoted string ke andar single quote daalta hai.` } },
    { title: { en: 'A multi-line message with triple quotes', hi: 'Triple quotes se kai lines ka message' },
      code: c`print("""Dear Student,
Your exam is on Monday.
Best of luck!
- CodeSeekho""")` },
    { how: { en: `- Triple quotes start on line 1 and end on line 4. Everything between them, **including the line breaks**, is one string.
- So one \`print()\` shows four lines, exactly as typed. Handy for menus, letters, ASCII art and help text.`,
      hi: `- Triple quotes line 1 par shuru aur line 4 par khatam hote hain. Beech ka sab kuch, **line breaks ke saath**, ek string hai.
- Isliye ek \`print()\` chaar lines dikhata hai, bilkul jaise type kiya. Menus, letters, ASCII art aur help text ke liye kaam ka.` } },
    { title: { en: 'Drawing with print', hi: 'print se drawing' },
      code: c`print("  *  ")
print(" *** ")
print("*****")
print("  |  ")
print("=" * 20)
print("CodeSeekho".center(20))
print("=" * 20)` },
    { how: { en: `- **Lines 1–4** spaces and stars draw a small tree. Each print is one row.
- **Line 5** \`"=" * 20\` repeats the text 20 times: a line of 20 equals signs. (Multiplying a string repeats it.)
- **Line 6** \`.center(20)\` pads the text with spaces so it is centred in 20 characters. You'll learn many such string methods later.`,
      hi: `- **Line 1–4** spaces aur stars ek chhota ped banate hain. Har print ek row hai.
- **Line 5** \`"=" * 20\` text ko 20 baar dohrata hai: 20 equals signs ki line. (String ko guna karne se wo dohraata hai.)
- **Line 6** \`.center(20)\` text ke dono taraf spaces lagata hai taaki wo 20 characters ke beech aaye. Aise kai string methods baad mein seekhoge.` } },

    { h: { en: 'Comments: notes for humans', hi: 'Comments: insaanon ke liye notes' } },
    { en: `Anything after a **\`#\`** on a line is a **comment**. Python ignores it completely. Comments explain *why* the code does something, leave reminders (\`# TODO\`), or temporarily switch off a line ("commenting it out"). Good programmers write short, useful comments. For notes spanning several lines, start each line with \`#\`. (A triple-quoted string on its own line is also sometimes used as a note, especially at the top of files and functions, where it's called a *docstring*.)`,
      hi: `Line par **\`#\`** ke baad jo bhi hai wo **comment** hai. Python use poori tarah ignore karta hai. Comments samjhate hain ki code kuch *kyun* karta hai, reminders chhodte hain (\`# TODO\`), ya kisi line ko kuch der ke liye band karte hain ("comment out" karna). Achhe programmers chhote, kaam ke comments likhte hain. Kai lines ke notes ke liye har line \`#\` se shuru karo. (Apni line par akeli triple-quoted string bhi kabhi note ki tarah use hoti hai, khaas kar files aur functions ke upar, jahan use *docstring* kehte hain.)` },
    { title: { en: 'Comments are ignored', hi: 'Comments ignore hote hain' },
      code: c`# This program prints a shopping bill
print("Pen: 10")      # price of one pen
print("Book: 120")
# print("Bag: 900")   this line is switched off
print("Total: 130")` },
    { how: { en: `- **Line 1** is only a comment: nothing happens.
- **Line 2** prints, and the text after \`#\` is ignored.
- **Line 4** starts with \`#\`, so the whole \`print\` is ignored: "Bag" is not printed.
- Output: three lines, Pen, Book and Total.`,
      hi: `- **Line 1** sirf comment hai: kuch nahi hota.
- **Line 2** print karti hai, aur \`#\` ke baad ka text ignore hota hai.
- **Line 4** \`#\` se shuru hoti hai, isliye poora \`print\` ignore: "Bag" print nahi hota.
- Output: teen lines, Pen, Book aur Total.` } },

    { h: { en: 'Common mistakes and error messages', hi: 'Aam galtiyan aur error messages' } },
    { en: `When something is wrong, Python stops and shows an **error message**. It names the line and the kind of problem. Don't be scared of errors; read them.

| Mistake | Error |
|---|---|
| \`Print("Hi")\` (capital P) | \`NameError: name 'Print' is not defined\` |
| \`print("Hi)\` (quote not closed) | \`SyntaxError: unterminated string literal\` |
| \`print("Hi"\` (bracket not closed) | \`SyntaxError: '(' was never closed\` |
| \`print(Hi)\` (forgot quotes around text) | \`NameError: name 'Hi' is not defined\` |
| \`print "Hi"\` (Python 2 style, no brackets) | \`SyntaxError: Missing parentheses in call to 'print'\` |
| \` print("Hi")\` (space at the start) | \`IndentationError: unexpected indent\` |

Python is **case-sensitive**: \`print\`, \`Print\` and \`PRINT\` are three different names, and only \`print\` exists.`,
      hi: `Kuch galat ho to Python ruk kar **error message** dikhata hai. Usme line aur problem ka prakaar likha hota hai. Errors se daro mat; unhe padho.

| Galti | Error |
|---|---|
| \`Print("Hi")\` (capital P) | \`NameError: name 'Print' is not defined\` |
| \`print("Hi)\` (quote band nahi) | \`SyntaxError: unterminated string literal\` |
| \`print("Hi"\` (bracket band nahi) | \`SyntaxError: '(' was never closed\` |
| \`print(Hi)\` (text ke quotes bhool gaye) | \`NameError: name 'Hi' is not defined\` |
| \`print "Hi"\` (Python 2 jaisa, bina brackets) | \`SyntaxError: Missing parentheses in call to 'print'\` |
| \` print("Hi")\` (shuru mein space) | \`IndentationError: unexpected indent\` |

Python **case-sensitive** hai: \`print\`, \`Print\` aur \`PRINT\` teen alag naam hain, aur sirf \`print\` maujood hai.` },
    { run: false, code: c`Print("Hi")        # NameError: name 'Print' is not defined
print("Hi)         # SyntaxError: unterminated string literal
print("Hi"         # SyntaxError: '(' was never closed
print(Hi)          # NameError: name 'Hi' is not defined
print "Hi"         # SyntaxError: Missing parentheses in call to 'print'` },

    { h: { en: 'Practice: quick check', hi: 'Practice: jaldi check' } },
    { quiz: [
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print(4 + 5)', options: ['4 + 5', '9', '45', 'Error'], answer: 1, out: true,
        why: { en: 'No quotes, so Python calculates.', hi: 'Quotes nahi, isliye Python calculate karta hai.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print("4 + 5")', options: ['4 + 5', '9', '45'], answer: 0, out: true,
        why: { en: 'In quotes it is just text.', hi: 'Quotes mein ye sirf text hai.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print("a", "b", "c")', options: ['abc', 'a b c', 'a,b,c', '"a" "b" "c"'], answer: 1, out: true,
        why: { en: 'Commas put a space between values.', hi: 'Commas values ke beech space daalte hain.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print("a", "b", "c", sep="")', answer: 'abc', out: true,
        why: { en: 'sep="" removes the spaces.', hi: 'sep="" spaces hata deta hai.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print(5, 6, sep="-")', answer: '5-6', out: true,
        why: { en: 'The separator is "-".', hi: 'Separator "-" hai.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print("Hi", end=" ")\nprint("there")', options: ['Hi\nthere', 'Hi there', 'Hithere'], answer: 1, out: true,
        why: { en: 'end=" " keeps the next print on the same line after a space.', hi: 'end=" " agle print ko space ke baad usi line par rakhta hai.' } },
      { q: { en: 'How many lines does this print?', hi: 'Ye kitni lines print karega?' }, code: 'print("A\\nB\\nC")', answer: '3',
        why: { en: 'Each \\n starts a new line.', hi: 'Har \\n nayi line shuru karta hai.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print(7 / 2)', answer: '3.5', out: true,
        why: { en: '/ always gives a decimal result.', hi: '/ hamesha decimal result deta hai.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print("ab" * 3)', answer: 'ababab', out: true,
        why: { en: 'Multiplying a string repeats it.', hi: 'String ko guna karne se wo dohraati hai.' } },
      { q: { en: 'Which line prints: It\'s fine', hi: 'Kaunsi line print karegi: It\'s fine' }, options: ["print('It's fine')", 'print("It\'s fine")', 'print(It\'s fine)', "print(''It's fine'')"], answer: 1,
        why: { en: 'Double quotes outside allow the apostrophe inside.', hi: 'Bahar double quotes andar apostrophe allow karte hain.' } },
      { q: { en: 'What happens when you run `Print("Hello")`?', hi: '`Print("Hello")` chalane par kya hota hai?' }, options: [{ en: 'It prints Hello', hi: 'Hello print hota hai' }, { en: 'NameError, because Python is case-sensitive', hi: 'NameError, kyunki Python case-sensitive hai' }, { en: 'It prints nothing', hi: 'Kuch print nahi hota' }], answer: 1,
        why: { en: 'Only lowercase print exists.', hi: 'Sirf small letters wala print maujood hai.' } },
      { q: { en: 'What does Python do with a line that starts with `#`?', hi: '`#` se shuru hone wali line ke saath Python kya karta hai?' }, options: [{ en: 'Prints it', hi: 'Print karta hai' }, { en: 'Ignores it', hi: 'Ignore karta hai' }, { en: 'Shows an error', hi: 'Error dikhata hai' }], answer: 1,
        why: { en: 'It is a comment.', hi: 'Ye comment hai.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print(1, 2, 3, sep=", ", end=".\\n")', answer: '1, 2, 3.', out: true,
        why: { en: 'Values joined by ", " and the line ends with a full stop.', hi: 'Values ", " se judi aur line full stop se khatam.' } },
      { q: { en: 'Select all lines that print exactly: C:\\data', hi: 'Jo lines bilkul C:\\data print karti hain, sab chuno.' }, options: ['print("C:\\\\data")', 'print(r"C:\\data")', 'print("C:\\data")', 'print("C:/data")'], answer: [0, 1, 2],
        why: { en: '\\\\ is one backslash; r"..." keeps it; "\\d" is not a special escape, so it also stays, but Python 3.12+ shows a warning, so do not rely on it. "C:/data" uses a forward slash.', hi: '\\\\ ek backslash hai; r"..." use rakhta hai; "\\d" khaas escape nahi, isliye wo bhi rehta hai, lekin Python 3.12+ warning dikhata hai, isliye uspar bharosa mat karo. "C:/data" mein forward slash hai.' } },
    ] },

    { h: { en: 'Practice: write the code', hi: 'Practice: code likho' } },
    { exercise: { task: { en: 'Print `Hello, CodeSeekho!` exactly.', hi: 'Bilkul `Hello, CodeSeekho!` print karo.' }, starter: '# write your print here\n', expect: 'Hello, CodeSeekho!', solution: 'print("Hello, CodeSeekho!")' } },
    { exercise: { task: { en: 'Print your name on one line and your city on the next line (use `Asha` and `Delhi`).', hi: 'Ek line mein naam aur agli line mein city print karo (`Asha` aur `Delhi` use karo).' }, starter: '', expect: 'Asha\nDelhi', solution: 'print("Asha")\nprint("Delhi")' } },
    { exercise: { task: { en: 'Print the result of 345 + 678 (let Python calculate it).', hi: '345 + 678 ka result print karo (Python ko calculate karne do).' }, starter: '', expect: '1023', solution: 'print(345 + 678)' } },
    { exercise: { task: { en: 'Print `2 + 2 = 4` where the 4 is calculated by Python, using commas.', hi: '`2 + 2 = 4` print karo jahan 4 Python calculate kare, commas use karke.' }, starter: '', expect: '2 + 2 = 4', solution: 'print("2 + 2 =", 2 + 2)' } },
    { exercise: { task: { en: 'Print the date `11/12/2026` using **three numbers** and `sep`.', hi: '**Teen numbers** aur `sep` se date `11/12/2026` print karo.' }, starter: 'print(11, 12, 2026)\n', expect: '11/12/2026', solution: 'print(11, 12, 2026, sep="/")' } },
    { exercise: { task: { en: 'Print `Python-is-fun` from the three words `"Python"`, `"is"`, `"fun"` in one print with `sep`.', hi: 'Teen shabdon `"Python"`, `"is"`, `"fun"` se ek print aur `sep` ke saath `Python-is-fun` print karo.' }, starter: '', expect: 'Python-is-fun', solution: 'print("Python", "is", "fun", sep="-")' } },
    { exercise: { task: { en: 'Use **two** prints to show `Good morning!` on **one** line (first print `Good`, second print `morning!`).', hi: '**Do** prints se **ek** line mein `Good morning!` dikhao (pehla print `Good`, doosra `morning!`).' }, starter: 'print("Good")\nprint("morning!")\n', expect: 'Good morning!', solution: 'print("Good", end=" ")\nprint("morning!")' } },
    { exercise: { task: { en: 'Print three lines `Red`, `Green`, `Blue` using **one** print and `\\n`.', hi: '**Ek** print aur `\\n` se teen lines `Red`, `Green`, `Blue` print karo.' }, starter: '', expect: 'Red\nGreen\nBlue', test: null, solution: 'print("Red\\nGreen\\nBlue")' } },
    { exercise: { task: { en: 'Print a two-column table with a tab between columns:\n```\nItem\tPrice\nTea\t10\nSamosa\t15\n```', hi: 'Columns ke beech tab ke saath do-column table print karo:\n```\nItem\tPrice\nTea\t10\nSamosa\t15\n```' }, starter: '', expect: 'Item\tPrice\nTea\t10\nSamosa\t15', solution: 'print("Item\\tPrice")\nprint("Tea\\t10")\nprint("Samosa\\t15")' } },
    { exercise: { task: { en: 'Print exactly: `She said "Hello"` (with the double quotes).', hi: 'Bilkul print karo: `She said "Hello"` (double quotes ke saath).' }, starter: '', expect: 'She said "Hello"', solution: "print('She said \"Hello\"')" } },
    { exercise: { task: { en: "Print exactly: `I'm learning Python`.", hi: "Bilkul print karo: `I'm learning Python`." }, starter: '', expect: "I'm learning Python", solution: 'print("I\'m learning Python")' } },
    { exercise: { task: { en: 'Print the Windows path `C:\\Users\\Manish\\notes.txt` exactly.', hi: 'Windows path `C:\\Users\\Manish\\notes.txt` bilkul print karo.' }, starter: '', expect: 'C:\\Users\\Manish\\notes.txt', solution: 'print(r"C:\\Users\\Manish\\notes.txt")' } },
    { exercise: { task: { en: 'Print a line of **30** `-` characters using string multiplication (not by typing 30 dashes).', hi: 'String multiplication se **30** `-` characters ki line print karo (30 dash type karke nahi).' }, starter: '',
      test: c`import linecache
src = "".join(linecache.getlines("main.py"))
assert "-" * 10 not in src, "Use multiplication like '-' * 30"
assert rerun() == "-" * 30, "Print exactly 30 dashes"`, solution: 'print("-" * 30)' } },
    { exercise: { task: { en: 'Print this 3-line address with **one** print using triple quotes:\n```\nManish Kumar Maurya\nVillage Rampur\nUttar Pradesh\n```', hi: 'Triple quotes ke saath **ek** print se ye 3-line address print karo:\n```\nManish Kumar Maurya\nVillage Rampur\nUttar Pradesh\n```' }, starter: '',
      test: c`import linecache
src = "".join(linecache.getlines("main.py"))
assert src.count("print") == 1, "Use a single print"
assert rerun() == "Manish Kumar Maurya\nVillage Rampur\nUttar Pradesh"`, solution: 'print("""Manish Kumar Maurya\nVillage Rampur\nUttar Pradesh""")' } },
    { exercise: { task: { en: 'Print a receipt (the total must be calculated by Python):\n```\n==========\nPen x 3 = 30\nBook x 2 = 240\nTotal = 270\n==========\n```', hi: 'Receipt print karo (total Python calculate kare):\n```\n==========\nPen x 3 = 30\nBook x 2 = 240\nTotal = 270\n==========\n```' }, starter: '',
      test: c`import linecache
src = "".join(linecache.getlines("main.py"))
assert "270" not in src, "Let Python calculate the total (don't type 270)"
assert rerun() == "==========\nPen x 3 = 30\nBook x 2 = 240\nTotal = 270\n=========="`,
      solution: 'print("=" * 10)\nprint("Pen x 3 =", 3 * 10)\nprint("Book x 2 =", 2 * 120)\nprint("Total =", 3 * 10 + 2 * 120)\nprint("=" * 10)' } },
    { exercise: { task: { en: 'Fix all the mistakes so the program prints `Welcome` and then `to Python`.', hi: 'Saari galtiyan theek karo taaki program `Welcome` aur phir `to Python` print kare.' }, starter: 'Print("Welcome)\nprint(to Python)\n', expect: 'Welcome\nto Python', solution: 'print("Welcome")\nprint("to Python")' } },
    { exercise: { task: { en: 'Print this pyramid exactly (spaces matter):\n```\n   *\n  ***\n *****\n*******\n```', hi: 'Ye pyramid bilkul print karo (spaces maayne rakhte hain):\n```\n   *\n  ***\n *****\n*******\n```' }, starter: '', expect: '   *\n  ***\n *****\n*******', solution: 'print("   *")\nprint("  ***")\nprint(" *****")\nprint("*******")' } },
  ],
};
