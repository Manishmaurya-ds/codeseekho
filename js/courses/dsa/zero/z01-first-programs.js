// DSA › Chapter 0 › First programs: print, strings, comments and error messages.
// Original lesson written for CodeSeekho, for people who have never written a line of code.
import { c, p, h, tip, warn, ex, show, quiz, mcq, out, say, lesson } from '../kit.js';

export default lesson('zero-print', '0.1 Your first programs: print, text and error messages', '0.1 Tumhare pehle programs: print, text aur error messages',
  p(`**Never written code before? Perfect, this chapter is for you.** Chapter 0 teaches exactly the Python that data structures and algorithms need, and nothing extra. Finish it once, and every later lesson will make sense.

| Part | What you learn | Why DSA needs it |
|---|---|---|
| 0.1 – 0.3 | print, variables, numbers, input | every program reads something and shows something |
| 0.4 – 0.7 | if, while, for, loop patterns | an algorithm is decisions + repetition |
| 0.8 | functions | almost every DSA problem says "write a function" |
| 0.9 – 0.15 | strings, lists, grids, tuples, dicts, sets | these are your first data structures |
| 0.16 – 0.18 | errors, classes, useful modules | debugging, and building linked lists and trees |
| 0.19 – 0.22 | exam style practice | IITM Python OPPE pattern questions |
| 0.23 | readiness test | tells you if you can start DSA |

**How to study:** read a small part, press **Run** on the example, change something in it and run again, then solve the exercises without looking. Do two parts a day and you are done in under two weeks.

**Already know Python?** Open the readiness test (0.23) first. If you can solve 20 of its problems on your own, go straight to the next section. If not, the test shows you which parts to study.`,
    `**Kabhi code nahi likha? Bahut badhiya, ye chapter tumhare liye hi hai.** Chapter 0 bas utni Python sikhata hai jitni data structures aur algorithms ko chahiye, faltu kuch nahi. Ise ek baar poora karo, phir aage ka har lesson samajh aayega.

| Part | Kya seekhoge | DSA ko kyun chahiye |
|---|---|---|
| 0.1 – 0.3 | print, variables, numbers, input | har program kuch padhta hai aur kuch dikhata hai |
| 0.4 – 0.7 | if, while, for, loop patterns | algorithm = faisle + dohraana |
| 0.8 | functions | lagbhag har DSA problem kehti hai "function likho" |
| 0.9 – 0.15 | strings, lists, grids, tuples, dicts, sets | ye tumhare pehle data structures hain |
| 0.16 – 0.18 | errors, classes, kaam ke modules | debugging, aur linked list / tree banana |
| 0.19 – 0.22 | exam jaisi practice | IITM Python OPPE pattern ke sawaal |
| 0.23 | taiyaari ka test | batata hai ki DSA shuru kar sakte ho ya nahi |

**Kaise padhna hai:** thoda sa padho, example par **Run** dabao, usme kuch badal kar dobara chalao, phir bina dekhe exercises karo. Roz do part karo to do hafte se pehle poora ho jaayega.

**Python pehle se aati hai?** Pehle taiyaari ka test (0.23) kholo. Usme 20 problems khud se kar lo to seedha agle section par jao. Na ho paaye to test khud bata dega ki kaunsa part padhna hai.`),

  h('What is a program?', 'Program kya hota hai?'),
  p(`A **program** is a list of instructions for the computer. Python reads your file from the **top line to the bottom line**, one line at a time, and does exactly what each line says. It never guesses what you meant. That sounds strict, but it is good news: if you know the rules, you always know what will happen.

The first instruction to learn is \`print\`. It shows something on the screen.

\`print("Hello")\` has three pieces:

- \`print\` is the **name** of the action (all small letters).
- The round brackets \`( )\` hold what you give to the action.
- \`"Hello"\` is **text**. Text always sits between quotes, single \`'...'\` or double \`"..."\`. In programming, text is called a **string**.

Numbers don't need quotes. \`print(5 + 3)\` calculates and shows 8, but \`print("5 + 3")\` shows the characters 5 + 3, because quotes mean "show exactly this".`,
    `**Program** computer ke liye instructions ki list hai. Python tumhari file ko **upar ki line se neeche ki line tak** padhta hai, ek baar mein ek line, aur bilkul wahi karta hai jo line kehti hai. Wo kabhi andaaza nahi lagata ki tum kya chahte the. Sakht lagta hai, par ye acchi baat hai: rules pata hon to hamesha pata hoga ki kya hoga.

Pehla instruction hai \`print\`. Ye screen par kuch dikhata hai.

\`print("Hello")\` ke teen hisse hain:

- \`print\` kaam ka **naam** hai (sab chhote letters).
- Round brackets \`( )\` mein wo cheez hoti hai jo tum is kaam ko dete ho.
- \`"Hello"\` **text** hai. Text hamesha quotes ke beech hota hai, single \`'...'\` ya double \`"..."\`. Programming mein text ko **string** kehte hain.

Numbers ko quotes nahi chahiye. \`print(5 + 3)\` hisaab karke 8 dikhata hai, par \`print("5 + 3")\` 5 + 3 ye characters hi dikhata hai, kyunki quotes ka matlab hai "bilkul yahi dikhao".`),
  ex('Text, numbers and order', 'Text, numbers aur kram', c`print("Python reads from top to bottom")
print("This is the second line")
print(5 + 3)
print("5 + 3")
print("5 + 3 =", 5 + 3)`,
    `- Line 1 and line 2 print two pieces of text. Each \`print\` ends its line, so the next one starts on a new line.
- Line 3 has no quotes, so Python calculates first and prints \`8\`.
- Line 4 has quotes, so nothing is calculated.
- Line 5 gives \`print\` **two** things separated by a comma: a text and a calculation. \`print\` shows both with one space between them.`,
    `- Line 1 aur 2 do text print karti hain. Har \`print\` apni line khatam karta hai, isliye agla nayi line se shuru hota hai.
- Line 3 mein quotes nahi hain, isliye Python pehle hisaab karta hai aur \`8\` print karta hai.
- Line 4 mein quotes hain, isliye koi hisaab nahi hota.
- Line 5 \`print\` ko comma se alag **do** cheezein deti hai: ek text aur ek hisaab. \`print\` dono ko beech mein ek space ke saath dikhata hai.`),

  h('sep and end: control the space and the new line', 'sep aur end: space aur nayi line tumhare haath mein'),
  p(`\`print\` does two things by itself:

1. it puts **one space** between the things you separate with commas,
2. it goes to a **new line** when it finishes.

You can change both:

- \`sep="..."\` (separator) is what goes **between** the things.
- \`end="..."\` is what goes **after** the last thing, instead of a new line.

Inside text, \`\\n\` means "new line here". To print a real backslash, write it twice: \`\\\\\`.

DSA problems often want output like \`3 5 9\` or \`3,5,9\` or \`3 -> 5 -> 9\`, so you will use \`sep\` and \`end\` all the time. If the format differs by even one space, an online judge says "wrong answer".`,
    `\`print\` apne aap do kaam karta hai:

1. comma se alag ki hui cheezon ke beech **ek space** daalta hai,
2. khatam hone par **nayi line** par chala jaata hai.

Dono badal sakte ho:

- \`sep="..."\` (separator) wo hai jo cheezon ke **beech** aata hai.
- \`end="..."\` wo hai jo aakhri cheez ke **baad** aata hai, nayi line ki jagah.

Text ke andar \`\\n\` ka matlab hai "yahan nayi line". Asli backslash print karna ho to do baar likho: \`\\\\\`.

DSA problems aksar output \`3 5 9\` ya \`3,5,9\` ya \`3 -> 5 -> 9\` jaisa maangti hain, isliye \`sep\` aur \`end\` baar-baar kaam aayenge. Format mein ek space ka bhi fark ho to online judge "wrong answer" bol deta hai.`),
  ex('Changing sep and end', 'sep aur end badalna', c`print(3, 5, 9)
print(3, 5, 9, sep=",")
print(3, 5, 9, sep="")
print("Loading", end="...")
print("done")
print("one\ntwo")
print("a backslash looks like this: \\")`,
    `- Line 1: the normal separator is one space, so \`3 5 9\`.
- Line 2: the comma goes between the numbers and there are no spaces: \`3,5,9\`.
- Line 3: an empty separator joins them: \`359\`.
- Lines 4 and 5 make **one** line on the screen, because the first \`print\` ends with three dots instead of a new line.
- Line 6 is one \`print\` but two lines on the screen.
- Line 7: two backslashes in the code, one on the screen.`,
    `- Line 1: aam separator ek space hai, isliye \`3 5 9\`.
- Line 2: numbers ke beech comma aata hai, space nahi: \`3,5,9\`.
- Line 3: khaali separator unhe jod deta hai: \`359\`.
- Line 4 aur 5 screen par **ek** line banati hain, kyunki pehla \`print\` nayi line ki jagah teen dots par khatam hota hai.
- Line 6 ek \`print\` hai par screen par do lines.
- Line 7: code mein do backslash, screen par ek.`),

  h('Repeating text, and comments', 'Text dohraana, aur comments'),
  p(`\`"=" * 20\` makes a text with 20 equal signs. Text times a whole number means "repeat". \`"ab" + "cd"\` glues two texts: \`abcd\`.

A **comment** starts with \`#\`. Python ignores everything after \`#\` on that line. Comments are notes for humans: what does this part do, and why?

You can also put \`#\` in front of a line of code to switch it off for a while. This is called "commenting out" and it is very handy when you search for a mistake.`,
    `\`"=" * 20\` 20 equal signs wala text banata hai. Text guna poora number matlab "dohrao". \`"ab" + "cd"\` do text ko chipka deta hai: \`abcd\`.

**Comment** \`#\` se shuru hota hai. Us line par \`#\` ke baad ka sab Python chhod deta hai. Comments insaanon ke liye notes hain: ye hissa kya karta hai, aur kyun?

Code ki line ke aage \`#\` lagakar use thodi der band bhi kar sakte ho. Ise "comment out" karna kehte hain, aur galti dhoondhte waqt ye bahut kaam aata hai.`),
  ex('A small banner', 'Ek chhota banner', c`# draw a banner that is 20 characters wide
print("=" * 20)
print("   MY DSA DIARY")
print("=" * 20)
# print("this line is switched off")
print("Day " + "1")`,
    `- The first line is a comment, so nothing happens.
- \`"=" * 20\` builds the text first; then \`print\` shows it.
- The spaces inside the quotes are part of the text, so the title moves to the right.
- The commented-out \`print\` does not run.
- \`+\` between two texts joins them. Both sides must be text: \`"Day " + 1\` would be an error.`,
    `- Pehli line comment hai, isliye kuch nahi hota.
- \`"=" * 20\` pehle text banata hai; phir \`print\` use dikhata hai.
- Quotes ke andar ke spaces text ka hissa hain, isliye title thoda right mein aata hai.
- Comment kiya hua \`print\` nahi chalta.
- Do text ke beech \`+\` unhe jodta hai. Dono taraf text hona chahiye: \`"Day " + 1\` error dega.`),

  h('Errors are messages, not punishment', 'Error saza nahi, message hai'),
  p(`Everyone gets errors, every day, even people with 20 years of experience. When Python can't follow a line, it stops and tells you **where** and **why**. Read the **last line** of the message first.

| Message | Usual reason | Fix |
|---|---|---|
| \`SyntaxError: unterminated string literal\` | a quote was not closed | add the missing quote |
| \`SyntaxError: '(' was never closed\` | a bracket is missing | add \`)\` |
| \`NameError: name 'Print' is not defined\` | wrong spelling or capital letter | write \`print\` |
| \`NameError: name 'hello' is not defined\` | quotes forgotten around text | write \`"hello"\` |
| \`TypeError: can only concatenate str\` | text + number | make both text, or use a comma |
| \`IndentationError: unexpected indent\` | extra spaces at the start of a line | remove them |`,
    `Errors sabko aate hain, roz, 20 saal ke experience walon ko bhi. Jab Python koi line follow nahi kar paata to wo rukta hai aur batata hai **kahan** aur **kyun**. Message ki **aakhri line** pehle padho.

| Message | Aam wajah | Theek kaise karein |
|---|---|---|
| \`SyntaxError: unterminated string literal\` | quote band nahi kiya | chhoota hua quote lagao |
| \`SyntaxError: '(' was never closed\` | bracket nahi hai | \`)\` lagao |
| \`NameError: name 'Print' is not defined\` | spelling ya capital letter galat | \`print\` likho |
| \`NameError: name 'hello' is not defined\` | text ke quotes bhool gaye | \`"hello"\` likho |
| \`TypeError: can only concatenate str\` | text + number | dono text banao, ya comma use karo |
| \`IndentationError: unexpected indent\` | line ke shuru mein extra spaces | unhe hatao |`),
  show('Three broken lines and their repairs', 'Teen tooti lines aur unki marammat', c`Print("Hi")          # NameError: Python has print, not Print
print("Hi)           # SyntaxError: the text never ends
print(Hi)            # NameError: without quotes, Hi looks like a name

print("Hi")          # correct`,
    `- Capital and small letters are different for Python: \`Print\` and \`print\` are two different names.
- In line 2 the closing quote is missing, so Python thinks the rest of the line is still text.
- In line 3 there are no quotes, so Python looks for something **named** Hi and doesn't find it.`,
    `- Python ke liye capital aur chhote letters alag hain: \`Print\` aur \`print\` do alag naam hain.
- Line 2 mein band karne wala quote nahi hai, isliye Python ko lagta hai baaki line bhi text hai.
- Line 3 mein quotes nahi hain, isliye Python Hi **naam** ki koi cheez dhoondhta hai aur use nahi milti.`),
  tip(`**Run** shows what your code prints. **Check** compares it with the expected answer. When Check says no, compare the two outputs character by character: spaces, commas and capital letters all count.`,
    `**Run** dikhata hai ki tumhara code kya print karta hai. **Check** use sahi jawab se milata hai. Check na bole to dono output ko ek-ek character milao: space, comma, capital letter, sab ginte hain.`),

  quiz(
    mcq('In which order does Python run the lines of a program?', 'Python program ki lines kis kram mein chalata hai?', [['From top to bottom', 'Upar se neeche'], ['The shortest line first', 'Sabse chhoti line pehle'], ['All lines at the same time', 'Sab lines ek saath']], 0, 'One line at a time, from the top.', 'Ek baar mein ek line, upar se.'),
    out('print("2 + 2")', '2 + 2', 'Quotes mean: show exactly this text.', 'Quotes ka matlab: bilkul yahi text dikhao.'),
    out('print(2 + 2, 3)', '4 3', 'The first thing is calculated; the comma gives one space.', 'Pehli cheez ka hisaab hota hai; comma ek space deta hai.'),
    out('print("a", "b", sep="-", end="!")', 'a-b!', 'sep goes between, end goes after.', 'sep beech mein aata hai, end baad mein.'),
    out('print("ab" * 3)', 'ababab', 'Text times a number repeats the text.', 'Text guna number text ko dohrata hai.'),
    mcq('What does # do?', '# kya karta hai?', [['Everything after it on that line is ignored', 'Us line par uske baad ka sab chhod diya jaata hai'], ['It prints the line', 'Line print karta hai'], ['It ends the program', 'Program khatam karta hai']], 0, 'It starts a comment.', 'Ye comment shuru karta hai.'),
    mcq('Python says `NameError: name \'Hello\' is not defined` for `print(Hello)`. What is missing?', 'Python `print(Hello)` par kehta hai `NameError: name \'Hello\' is not defined`. Kya chhoot gaya?', [['The quotes around Hello', 'Hello ke quotes'], ['A semicolon', 'Semicolon'], ['A space before print', 'print se pehle space']], 0, 'Without quotes, Python thinks Hello is the name of something.', 'Quotes ke bina Python Hello ko kisi cheez ka naam samajhta hai.'),
    mcq('How many lines does `print("x\\ny\\nz")` show?', '`print("x\\ny\\nz")` kitni lines dikhata hai?', ['1', '2', '3'], 2, 'Two \\n inside the text make three lines.', 'Text ke andar do \\n teen lines banate hain.'),
  ),

  h('Practice: 16 small programs', 'Practice: 16 chhote programs'),
  say({ en: 'Print exactly this sentence: `I am starting DSA today`', hi: 'Bilkul ye sentence print karo: `I am starting DSA today`', sol: c`print("I am starting DSA today")`, hint: ['Text needs quotes, and the spelling must match.', 'Text ko quotes chahiye, aur spelling bilkul same ho.'] }),
  say({ en: 'Print the three steps of solving a problem, each on its own line: `Read`, `Think`, `Code`.', hi: 'Problem hal karne ke teen steps print karo, har ek apni line par: `Read`, `Think`, `Code`.', sol: c`print("Read")
print("Think")
print("Code")` }),
  say({ en: 'Print `17 x 23 = 391`, but let Python calculate the 391. Use a comma.', hi: '`17 x 23 = 391` print karo, par 391 Python se nikalwao. Comma use karo.', sol: c`print("17 x 23 =", 17 * 23)`, forbid: ['391'] }),
  say({ en: 'A **linked list** is often drawn like this: `10 -> 20 -> 30 -> None`. Print it by giving `print` the numbers 10, 20, 30 and the text `None`, and the right `sep`.', hi: '**Linked list** aksar aise dikhayi jaati hai: `10 -> 20 -> 30 -> None`. `print` ko numbers 10, 20, 30 aur text `None` do, aur sahi `sep` lagao.', sol: c`print(10, 20, 30, "None", sep=" -> ")`, hint: ['The separator is a space, an arrow and a space.', 'Separator hai: space, teer, space.'] }),
  say({ en: 'A **stack** is a pile. Print this pile with **one** `print` and `\\n`:\n\n```\n| 30 |\n| 20 |\n| 10 |\n+----+\n```', hi: '**Stack** ek dher hai. Ye dher **ek** `print` aur `\\n` se print karo:\n\n```\n| 30 |\n| 20 |\n| 10 |\n+----+\n```', sol: c`print("| 30 |\n| 20 |\n| 10 |\n+----+")` }),
  say({ en: 'A **queue** is a waiting line. Print `front [ A B C ] rear` using **three** prints: the first prints `front [ `, the second prints the letters A, B, C (separated by commas in the code), the last prints ` ] rear`. Use `end` in the first two.', hi: '**Queue** intezaar ki line hai. `front [ A B C ] rear` **teen** prints se print karo: pehla `front [ `, doosra letters A, B, C (code mein comma se alag), aakhri ` ] rear`. Pehle do mein `end` use karo.', sol: c`print("front [ ", end="")
print("A", "B", "C", end="")
print(" ] rear")`, hint: ['`end=""` means: add nothing after the text.', '`end=""` matlab: text ke baad kuch mat jodo.'] }),
  say({ en: 'A **tree** has a root on top and children below. Print this picture (watch the spaces and the backslash):\n\n```\n    8\n   / \\\n  3   9\n```', hi: '**Tree** mein root upar aur children neeche hote hain. Ye tasveer print karo (spaces aur backslash dhyan se):\n\n```\n    8\n   / \\\n  3   9\n```', sol: c`print("    8")
print("   / \\")
print("  3   9")`, hint: ['Write two backslashes in the code to get one on the screen.', 'Screen par ek backslash ke liye code mein do likho.'] }),
  say({ en: 'Print this sentence with its double quotes: `The answer is "O(n)", not "fast".`', hi: 'Ye sentence double quotes ke saath print karo: `The answer is "O(n)", not "fast".`', sol: c`print('The answer is "O(n)", not "fast".')`, hint: ['If the text contains double quotes, put it between single quotes.', 'Text mein double quotes hon to use single quotes ke beech rakho.'] }),
  say({ en: 'Print the countdown `3...2...1...Go!` on one line, giving `print` the numbers 3, 2, 1 and the text `Go!`.', hi: 'Countdown `3...2...1...Go!` ek line mein print karo; `print` ko numbers 3, 2, 1 aur text `Go!` do.', sol: c`print(3, 2, 1, "Go!", sep="...")` }),
  say({ en: 'A list has positions (indexes) that start at 0. Print two lines: `index: 0 1 2 3` and `value: 7 4 9 2`. Give the numbers to `print` as numbers.', hi: 'List ki positions (indexes) 0 se shuru hoti hain. Do lines print karo: `index: 0 1 2 3` aur `value: 7 4 9 2`. Numbers ko number ki tarah do.', sol: c`print("index:", 0, 1, 2, 3)
print("value:", 7, 4, 9, 2)` }),
  say({ en: 'Print a title box: a line of 24 `*` signs, then `* CHAPTER ZERO COMPLETE *`, then 24 `*` again. Don\'t type the 24 stars by hand.', hi: 'Title box print karo: 24 `*` ki line, phir `* CHAPTER ZERO COMPLETE *`, phir 24 `*`. 24 stars haath se mat type karo.', sol: c`print("*" * 24)
print("* CHAPTER ZERO COMPLETE *")
print("*" * 24)` }),
  say({ en: 'Fix the program. It should print `Ready`, `Set`, `Go` on three lines. There are three mistakes.', hi: 'Program theek karo. Ise `Ready`, `Set`, `Go` teen lines par print karna chahiye. Teen galtiyan hain.', starter: 'Print("Ready")\nprint("Set)\nprint(Go)\n', sol: c`print("Ready")
print("Set")
print("Go")` }),
  say({ en: 'The program prints one line too many. Switch the wrong line **off with a comment** (don\'t delete it), so that only `Total: 30` is printed.', hi: 'Program ek line zyada print karta hai. Galat line ko **comment se band** karo (delete mat karo), taaki sirf `Total: 30` print ho.', starter: 'print("Total:", 10 * 20)\nprint("Total:", 10 + 20)\n', sol: c`# print("Total:", 10 * 20)
print("Total:", 10 + 20)` }),
  say({ en: 'Brackets change the order of a calculation. Print the results of 6 + 4 × 5 and (6 + 4) × 5 on **one** line, separated by ` and `.', hi: 'Brackets hisaab ka kram badal dete hain. 6 + 4 × 5 aur (6 + 4) × 5 ke jawab **ek** line mein ` and ` se alag karke print karo.', sol: c`print(6 + 4 * 5, (6 + 4) * 5, sep=" and ")`, forbid: ['26', '50'] }),
  say({ en: 'Print a staircase of 4 steps made of `#`: 1, 2, 3 and 4 signs. Use `"#" * number` in each line.', hi: '`#` ki 4 seedhiyan print karo: 1, 2, 3 aur 4 signs. Har line mein `"#" * number` use karo.', sol: c`print("#" * 1)
print("#" * 2)
print("#" * 3)
print("#" * 4)`, forbid: ['##'] }),
  say({ en: 'Print how many seconds there are in a day, a week and a (365-day) year. Three lines: `day 86400`, `week 604800`, `year 31536000`. Let Python multiply.', hi: 'Ek din, ek hafte aur (365 din ke) ek saal mein kitne second hote hain, print karo. Teen lines: `day 86400`, `week 604800`, `year 31536000`. Guna Python se karwao.', sol: c`print("day", 24 * 60 * 60)
print("week", 7 * 24 * 60 * 60)
print("year", 365 * 24 * 60 * 60)`, forbid: ['86400', '604800', '31536000'] }),
);
