// Python › Files › 1. Reading and writing text files. Original lesson written for CodeSeekho.
const c = String.raw;

export default {
  id: 'files-read-write',
  title: { en: 'Files: reading and writing text with open() and with', hi: 'Files: open() aur with se text padhna aur likhna' },
  blocks: [
    { en: `Variables disappear when a program ends. **Files** keep data: logs, reports, saved settings, datasets, model results. Python's built-in \`open()\` reads and writes them.

\`\`\`
with open("notes.txt", "w", encoding="utf-8") as f:
    f.write("Hello\\n")
\`\`\`

- \`with ... as f:\` opens the file and **closes it automatically** at the end of the block, even if an error happens. Always use it.
- \`encoding="utf-8"\` makes Hindi, ₹ and emoji work the same on every computer.

| Mode | Meaning | If the file exists | If it doesn't |
|---|---|---|---|
| \`"r"\` (default) | read | read it | FileNotFoundError |
| \`"w"\` | write | **erases** it first | creates it |
| \`"a"\` | append | adds to the end | creates it |
| \`"x"\` | create | FileExistsError | creates it |
| add \`"b"\` | binary (images, zip, pickles): \`"rb"\`, \`"wb"\` | | |
| add \`"+"\` | read and write: \`"r+"\` | | |

Reading methods: \`f.read()\` (whole file as one string), \`f.readline()\` (one line), \`f.readlines()\` (list of lines), or best for big files, \`for line in f:\` (one line at a time, low memory). Writing: \`f.write(text)\` (returns the number of characters; **adds no new line** by itself), \`f.writelines(list_of_strings)\`, or \`print(..., file=f)\`.

On this site your files live in a private in-browser folder; in a real project they go to your disk.`,
      hi: `Program khatam hote hi variables gayab ho jaate hain. **Files** data rakhti hain: logs, reports, saved settings, datasets, model results. Python ka built-in \`open()\` unhe padhta aur likhta hai.

\`\`\`
with open("notes.txt", "w", encoding="utf-8") as f:
    f.write("Hello\\n")
\`\`\`

- \`with ... as f:\` file kholta hai aur block ke end mein **apne aap band** kar deta hai, error aaye tab bhi. Hamesha yahi use karo.
- \`encoding="utf-8"\` Hindi, ₹ aur emoji ko har computer par ek jaisa chalata hai.

| Mode | Matlab | File ho to | Na ho to |
|---|---|---|---|
| \`"r"\` (default) | padhna | padho | FileNotFoundError |
| \`"w"\` | likhna | pehle **mita** deta hai | bana deta hai |
| \`"a"\` | append | end mein jodta hai | bana deta hai |
| \`"x"\` | banana | FileExistsError | bana deta hai |
| \`"b"\` jodo | binary (images, zip, pickles): \`"rb"\`, \`"wb"\` | | |
| \`"+"\` jodo | padhna aur likhna: \`"r+"\` | | |

Padhne ke methods: \`f.read()\` (poori file ek string), \`f.readline()\` (ek line), \`f.readlines()\` (lines ki list), ya badi files ke liye sabse accha \`for line in f:\` (ek baar mein ek line, kam memory). Likhna: \`f.write(text)\` (characters ki ginti lautata hai; khud **nayi line nahi jodta**), \`f.writelines(list_of_strings)\`, ya \`print(..., file=f)\`.

Is site par aapki files browser ke private folder mein rehti hain; asli project mein disk par jaati hain.` },

    { h: { en: 'Writing and reading back', hi: 'Likhna aur wapas padhna' } },
    { title: { en: 'A small diary file', hi: 'Chhoti diary file' },
      code: c`with open("diary.txt", "w", encoding="utf-8") as f:
    f.write("Day 1: Learned print()\n")
    f.write("Day 2: Learned loops\n")
    print("Day 3: Learned files", file=f)

with open("diary.txt", encoding="utf-8") as f:
    content = f.read()
print(content)
print(repr(content[:23]), len(content.splitlines()), "lines")

with open("diary.txt", "a", encoding="utf-8") as f:
    f.write("Day 4: नमस्ते files! ✅\n")

with open("diary.txt", encoding="utf-8") as f:
    for number, line in enumerate(f, start=1):
        print(number, line.rstrip("\n"))` },
    { how: { en: `- **Lines 1–4** "w" creates (or empties) the file. \`write\` needs explicit \`\\n\`; \`print(..., file=f)\` adds it for you.
- **Lines 6–9** "r" is the default mode. \`read()\` returns everything as one string; \`repr\` shows the hidden \`\\n\`.
- **Lines 11–12** "a" appends to the end without erasing; UTF-8 handles Hindi and emoji.
- **Lines 14–16** looping over the file object gives one line at a time **including** its \`\\n\`, so strip it before printing (otherwise you get blank lines between them).`,
      hi: `- **Line 1–4** "w" file banata (ya khaali karta) hai. \`write\` ko \`\\n\` khud dena padta hai; \`print(..., file=f)\` khud jod deta hai.
- **Line 6–9** "r" default mode hai. \`read()\` sab kuch ek string mein lautata hai; \`repr\` chhupa \`\\n\` dikhata hai.
- **Line 11–12** "a" mitaaye bina end mein jodta hai; UTF-8 Hindi aur emoji sambhalta hai.
- **Line 14–16** file object par loop ek baar mein ek line deta hai **saath mein** uska \`\\n\`, isliye print se pehle strip karo (warna beech mein khaali lines aati hain).` } },
    { warn: { en: `Opening with \`"w"\` **erases the file immediately**, even if you never write anything. To add to a file use \`"a"\`; to protect an existing file use \`"x"\`.`,
      hi: `\`"w"\` se kholna file ko **turant mita deta hai**, chahe aap kuch na likho. File mein jodne ke liye \`"a"\`; maujooda file bachane ke liye \`"x"\`.` } },

    { h: { en: 'Reading line by line', hi: 'Line-by-line padhna' } },
    { title: { en: 'readline, readlines and processing records', hi: 'readline, readlines aur records process karna' },
      code: c`with open("marks.txt", "w", encoding="utf-8") as f:
    f.writelines(["Asha,91\n", "Ravi,78\n", "\n", "Meera,85\n"])

with open("marks.txt", encoding="utf-8") as f:
    first = f.readline()
    rest = f.readlines()
print(repr(first), rest)

total = 0
count = 0
with open("marks.txt", encoding="utf-8") as f:
    for line in f:
        line = line.strip()
        if not line:
            continue
        name, mark = line.split(",")
        total += int(mark)
        count += 1
print("Average:", round(total / count, 2))` },
    { how: { en: `- **Line 2** \`writelines\` writes each string as it is (include the \`\\n\` yourself).
- **Lines 4–7** \`readline\` reads the first line; \`readlines\` then reads the **rest** as a list (the file remembers its position).
- **Lines 11–18** the standard processing loop: strip, skip blank lines, split into fields, convert, accumulate → Average: 84.67.`,
      hi: `- **Line 2** \`writelines\` har string waisi hi likhta hai (\`\\n\` khud daalo).
- **Line 4–7** \`readline\` pehli line padhta hai; \`readlines\` phir **baaki** list ki tarah padhta hai (file apni position yaad rakhti hai).
- **Line 11–18** standard processing loop: strip, khaali lines chhodo, fields mein todo, badlo, jodo → Average: 84.67.` } },

    { h: { en: 'Missing files and safe opening', hi: 'Gayab files aur surakshit kholna' } },
    { title: { en: 'Handling FileNotFoundError', hi: 'FileNotFoundError sambhalna' },
      code: c`def read_lines(path):
    try:
        with open(path, encoding="utf-8") as f:
            return [line.rstrip("\n") for line in f]
    except FileNotFoundError:
        print(f"{path} not found, starting empty")
        return []

print(read_lines("marks.txt"))
print(read_lines("missing.txt"))

try:
    with open("marks.txt", "x") as f:
        f.write("oops")
except FileExistsError:
    print("marks.txt already exists, not overwritten")` },
    { how: { en: `- **Lines 1–7** a reusable helper: return the lines, or an empty list (with a message) if the file isn't there.
- **Lines 12–16** mode "x" refuses to overwrite an existing file, which protects your data.`,
      hi: `- **Line 1–7** dobara use hone wala helper: lines lautao, ya file na ho to (message ke saath) khaali list.
- **Line 12–16** mode "x" maujooda file overwrite karne se mana karta hai, jo aapka data bachata hai.` } },
    { tip: { en: `For very large files (GBs of logs or data), never \`read()\` everything; loop over the file line by line, or read in chunks with \`f.read(1_000_000)\`. pandas' \`read_csv(..., chunksize=...)\` uses the same idea.`,
      hi: `Bahut badi files (GBs ke logs ya data) ke liye kabhi sab \`read()\` mat karo; file par line-by-line loop karo, ya \`f.read(1_000_000)\` se tukdon mein padho. pandas ka \`read_csv(..., chunksize=...)\` yahi idea use karta hai.` } },

    { h: { en: 'Practice: quick check', hi: 'Practice: jaldi check' } },
    { quiz: [
      { q: { en: 'Which mode adds to the end of an existing file?', hi: 'Kaunsa mode maujooda file ke end mein jodta hai?' }, options: ['"r"', '"w"', '"a"', '"x"'], answer: 2, why: { en: 'a = append.', hi: 'a = append.' } },
      { q: { en: 'What happens to an existing file opened with "w"?', hi: '"w" se kholi maujooda file ka kya hota hai?' }, options: [{ en: 'it is erased first', hi: 'pehle mit jaati hai' }, { en: 'new text is added at the end', hi: 'end mein naya text judta hai' }, { en: 'an error', hi: 'error' }], answer: 0, why: { en: 'w truncates the file.', hi: 'w file khaali kar deta hai.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'with open("t.txt", "w") as f:\n    f.write("a")\n    f.write("b")\nprint(open("t.txt").read())', answer: 'ab', out: true, why: { en: 'write adds no new line.', hi: 'write nayi line nahi jodta.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'with open("t.txt", "w") as f:\n    print("x", file=f)\n    print("y", file=f)\nprint(open("t.txt").read().splitlines())', answer: "['x', 'y']", out: true, why: { en: 'print adds a new line each time.', hi: 'print har baar nayi line jodta hai.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'with open("t.txt", "w") as f:\n    n = f.write("hello")\nprint(n)', answer: '5', out: true, why: { en: 'write returns the number of characters written.', hi: 'write likhe characters ki ginti lautata hai.' } },
      { q: { en: 'Why use with open(...) as f?', hi: 'with open(...) as f kyun use karein?' }, options: [{ en: 'it is faster', hi: 'ye tez hai' }, { en: 'the file is closed automatically, even on errors', hi: 'file apne aap band hoti hai, errors par bhi' }, { en: 'it allows Hindi text', hi: 'ye Hindi text allow karta hai' }], answer: 1, why: { en: 'Automatic cleanup.', hi: 'Apne aap cleanup.' } },
    ] },

    { h: { en: 'Practice: write the code', hi: 'Practice: code likho' } },
    { exercise: { task: { en: 'Write the three lines `apple`, `mango`, `kiwi` to `fruits.txt` (one per line), then read the file and print its contents.', hi: '`fruits.txt` mein teen lines `apple`, `mango`, `kiwi` likho (har line mein ek), phir file padh kar content print karo.' }, starter: '',
      test: c`import os
assert rerun() == "apple\nmango\nkiwi"
assert open("fruits.txt", encoding="utf-8").read().splitlines() == ["apple", "mango", "kiwi"]`, solution: 'with open("fruits.txt", "w", encoding="utf-8") as f:\n    f.write("apple\\nmango\\nkiwi\\n")\n\nwith open("fruits.txt", encoding="utf-8") as f:\n    print(f.read())' } },
    { exercise: { task: { en: 'Write every item of `tasks` to `todo.txt`, one per line, using `print(..., file=f)` in a loop. Then print how many lines the file has.', hi: 'Loop mein `print(..., file=f)` se `tasks` ka har item `todo.txt` mein, har line mein ek, likho. Phir file mein kitni lines hain print karo.' }, starter: 'tasks = ["study", "practice", "sleep"]\n',
      test: c`for v in [["study", "practice", "sleep"], ["one"]]:
    assert rerun(tasks=v) == str(len(v))
    assert open("todo.txt", encoding="utf-8").read().splitlines() == v`, solution: 'tasks = ["study", "practice", "sleep"]\nwith open("todo.txt", "w", encoding="utf-8") as f:\n    for t in tasks:\n        print(t, file=f)\nwith open("todo.txt", encoding="utf-8") as f:\n    print(len(f.readlines()))' } },
    { exercise: { task: { en: 'The starter creates `log.txt`. Append the line `ERROR disk full` to it (don\'t erase the old lines), then print all its lines numbered like `1: ...`.', hi: 'Starter `log.txt` banata hai. Usme `ERROR disk full` line append karo (purani lines mat mitao), phir saari lines `1: ...` ki tarah number ke saath print karo.' }, starter: 'with open("log.txt", "w", encoding="utf-8") as f:\n    f.write("INFO started\\nINFO loaded\\n")\n',
      test: c`assert rerun() == "1: INFO started\n2: INFO loaded\n3: ERROR disk full"`, solution: 'with open("log.txt", "w", encoding="utf-8") as f:\n    f.write("INFO started\\nINFO loaded\\n")\n\nwith open("log.txt", "a", encoding="utf-8") as f:\n    f.write("ERROR disk full\\n")\n\nwith open("log.txt", encoding="utf-8") as f:\n    for i, line in enumerate(f, start=1):\n        print(f"{i}: {line.rstrip()}")' } },
    { exercise: { task: { en: 'The starter writes `marks.txt` (`name,mark` per line, with a blank line). Read it and print the average mark rounded to 1 decimal, skipping blank lines.', hi: 'Starter `marks.txt` likhta hai (har line `name,mark`, ek khaali line ke saath). Padho aur khaali lines chhod kar average mark 1 decimal round karke print karo.' }, starter: 'with open("marks.txt", "w", encoding="utf-8") as f:\n    f.write("Asha,91\\nRavi,78\\n\\nMeera,85\\n")\n',
      test: c`assert rerun() == str(round((91 + 78 + 85) / 3, 1))`, solution: 'with open("marks.txt", "w", encoding="utf-8") as f:\n    f.write("Asha,91\\nRavi,78\\n\\nMeera,85\\n")\n\ntotal = 0\ncount = 0\nwith open("marks.txt", encoding="utf-8") as f:\n    for line in f:\n        line = line.strip()\n        if not line:\n            continue\n        name, mark = line.split(",")\n        total += int(mark)\n        count += 1\nprint(round(total / count, 1))' } },
    { exercise: { task: { en: 'Count the lines, words and characters of the text in `story.txt` (like the `wc` command) and print them on one line.', hi: '`story.txt` ke text ki lines, words aur characters gino (`wc` command jaisa) aur ek line mein print karo.' }, starter: 'with open("story.txt", "w", encoding="utf-8") as f:\n    f.write("Once upon a time\\nthere was a coder\\nwho loved Python\\n")\n',
      test: c`t = "Once upon a time\nthere was a coder\nwho loved Python\n"
assert rerun() == f"{len(t.splitlines())} {len(t.split())} {len(t)}"`, solution: 'with open("story.txt", "w", encoding="utf-8") as f:\n    f.write("Once upon a time\\nthere was a coder\\nwho loved Python\\n")\n\nwith open("story.txt", encoding="utf-8") as f:\n    text = f.read()\nprint(len(text.splitlines()), len(text.split()), len(text))' } },
    { exercise: { task: { en: 'Write `read_lines(path)` that returns the list of lines without their new lines, or an empty list if the file doesn\'t exist (catch FileNotFoundError).', hi: '`read_lines(path)` likho jo nayi lines ke bina lines ki list return kare, ya file na ho to khaali list (FileNotFoundError pakdo).' }, starter: 'def read_lines(path):\n    pass\n',
      test: c`with open("x.txt", "w", encoding="utf-8") as f:
    f.write("a\nb\n")
assert read_lines("x.txt") == ["a", "b"]
assert read_lines("nope_does_not_exist.txt") == []`, solution: 'def read_lines(path):\n    try:\n        with open(path, encoding="utf-8") as f:\n            return [line.rstrip("\\n") for line in f]\n    except FileNotFoundError:\n        return []' } },
    { exercise: { task: { en: 'Copy only the lines containing `ERROR` from `server.log` into `errors.log`, then print how many were copied.', hi: '`server.log` ki sirf `ERROR` wali lines `errors.log` mein copy karo, phir kitni copy hui print karo.' }, starter: 'with open("server.log", "w", encoding="utf-8") as f:\n    f.write("INFO ok\\nERROR disk\\nWARN cpu\\nERROR net\\nINFO ok\\n")\n',
      test: c`assert rerun() == "2"
assert open("errors.log", encoding="utf-8").read().splitlines() == ["ERROR disk", "ERROR net"]`, solution: 'with open("server.log", "w", encoding="utf-8") as f:\n    f.write("INFO ok\\nERROR disk\\nWARN cpu\\nERROR net\\nINFO ok\\n")\n\ncount = 0\nwith open("server.log", encoding="utf-8") as src, open("errors.log", "w", encoding="utf-8") as dst:\n    for line in src:\n        if "ERROR" in line:\n            dst.write(line)\n            count += 1\nprint(count)' } },
    { exercise: { task: { en: 'Write the multiplication table of `n` (1 to 10) to `table.txt` as `n x i = result` lines, then print the last line of the file.', hi: '`n` ka pahaada (1 se 10) `table.txt` mein `n x i = result` lines ki tarah likho, phir file ki aakhri line print karo.' }, starter: 'n = 7\n',
      test: c`for v in [7, 12]:
    assert rerun(n=v) == f"{v} x 10 = {v * 10}"
    assert len(open("table.txt", encoding="utf-8").read().splitlines()) == 10`, solution: 'n = 7\nwith open("table.txt", "w", encoding="utf-8") as f:\n    for i in range(1, 11):\n        print(f"{n} x {i} = {n * i}", file=f)\nwith open("table.txt", encoding="utf-8") as f:\n    lines = f.read().splitlines()\nprint(lines[-1])' } },
    { exercise: { task: { en: 'Save the Hindi greeting `नमस्ते दुनिया` to `hindi.txt` with UTF-8 encoding, read it back, and print the text and its number of characters.', hi: 'Hindi greeting `नमस्ते दुनिया` ko UTF-8 encoding ke saath `hindi.txt` mein save karo, wapas padho, aur text aur uske characters ki ginti print karo.' }, starter: '',
      test: c`import linecache
assert "utf-8" in "".join(linecache.getlines("main.py")).lower(), "Use encoding=\"utf-8\""
assert rerun() == f"नमस्ते दुनिया {len('नमस्ते दुनिया')}"`, solution: 'text = "नमस्ते दुनिया"\nwith open("hindi.txt", "w", encoding="utf-8") as f:\n    f.write(text)\nwith open("hindi.txt", encoding="utf-8") as f:\n    back = f.read()\nprint(back, len(back))' } },
    { exercise: { task: { en: 'Find the longest line in `poem.txt` and print it (stripped) and its length.', hi: '`poem.txt` ki sabse lambi line dhoondho aur use (strip karke) aur uski lambai print karo.' }, starter: 'with open("poem.txt", "w", encoding="utf-8") as f:\n    f.write("Roses are red\\nPython is fun and easy\\nPractice daily\\n")\n',
      test: c`assert rerun() == "Python is fun and easy 22"`, solution: 'with open("poem.txt", "w", encoding="utf-8") as f:\n    f.write("Roses are red\\nPython is fun and easy\\nPractice daily\\n")\n\nlongest = ""\nwith open("poem.txt", encoding="utf-8") as f:\n    for line in f:\n        line = line.strip()\n        if len(line) > len(longest):\n            longest = line\nprint(longest, len(longest))' } },
    { exercise: { task: { en: 'Count how many times each word appears in `words.txt` (lowercase, ignore punctuation `.,!`) and print the 2 most common as a list of (word, count).', hi: '`words.txt` mein har shabd kitni baar aata hai gino (lowercase, punctuation `.,!` ignore) aur 2 sabse aam (word, count) list ki tarah print karo.' }, starter: 'with open("words.txt", "w", encoding="utf-8") as f:\n    f.write("Data is power. Data is money!\\nPython makes data easy.\\n")\n',
      test: c`from collections import Counter
t = "Data is power. Data is money!\nPython makes data easy.\n"
w = t.lower().translate(str.maketrans("", "", ".,!")).split()
assert rerun() == str(Counter(w).most_common(2))`, solution: 'from collections import Counter\n\nwith open("words.txt", "w", encoding="utf-8") as f:\n    f.write("Data is power. Data is money!\\nPython makes data easy.\\n")\n\nwith open("words.txt", encoding="utf-8") as f:\n    text = f.read().lower()\nwords = text.translate(str.maketrans("", "", ".,!")).split()\nprint(Counter(words).most_common(2))' } },
    { exercise: { task: { en: 'Try to create `config.txt` with mode `"x"` and write `v1`. Run the creation twice: the second time catch `FileExistsError` and print `exists`. Finally print the file content.', hi: 'Mode `"x"` se `config.txt` banane aur `v1` likhne ki koshish karo. Do baar chalao: doosri baar `FileExistsError` pakad kar `exists` print karo. Aakhir mein file content print karo.' }, starter: 'import os\nif os.path.exists("config.txt"):\n    os.remove("config.txt")\n',
      test: c`assert rerun() == "exists\nv1"`, solution: 'import os\nif os.path.exists("config.txt"):\n    os.remove("config.txt")\n\nfor attempt in range(2):\n    try:\n        with open("config.txt", "x", encoding="utf-8") as f:\n            f.write("v1")\n    except FileExistsError:\n        print("exists")\n\nwith open("config.txt", encoding="utf-8") as f:\n    print(f.read())' } },
    { exercise: { task: { en: 'Read the numbers (one per line) from `nums.txt`, and write `stats.txt` with three lines: `min=…`, `max=…`, `sum=…`. Print the content of `stats.txt`.', hi: '`nums.txt` se numbers (har line mein ek) padho, aur teen lines wali `stats.txt` likho: `min=…`, `max=…`, `sum=…`. `stats.txt` ka content print karo.' }, starter: 'with open("nums.txt", "w", encoding="utf-8") as f:\n    f.write("12\\n7\\n30\\n5\\n")\n',
      test: c`assert rerun() == "min=5\nmax=30\nsum=54"`, solution: 'with open("nums.txt", "w", encoding="utf-8") as f:\n    f.write("12\\n7\\n30\\n5\\n")\n\nwith open("nums.txt", encoding="utf-8") as f:\n    nums = [int(line) for line in f if line.strip()]\nwith open("stats.txt", "w", encoding="utf-8") as f:\n    f.write(f"min={min(nums)}\\nmax={max(nums)}\\nsum={sum(nums)}\\n")\nwith open("stats.txt", encoding="utf-8") as f:\n    print(f.read())' } },
    { exercise: { task: { en: 'Write `save_list(path, items)` that writes each item on its own line, and `load_list(path)` that reads them back as a list of strings. Save `["a", "b", "c"]`, load it, and print it.', hi: '`save_list(path, items)` likho jo har item alag line mein likhe, aur `load_list(path)` jo unhe strings ki list ki tarah wapas padhe. `["a", "b", "c"]` save karo, load karo, aur print karo.' }, starter: 'def save_list(path, items):\n    pass\n\ndef load_list(path):\n    pass\n',
      test: c`save_list("t1.txt", ["x", "y z"])
assert load_list("t1.txt") == ["x", "y z"]
save_list("t2.txt", [])
assert load_list("t2.txt") == []
assert rerun() == "['a', 'b', 'c']"`, solution: 'def save_list(path, items):\n    with open(path, "w", encoding="utf-8") as f:\n        for item in items:\n            f.write(f"{item}\\n")\n\ndef load_list(path):\n    with open(path, encoding="utf-8") as f:\n        return [line.rstrip("\\n") for line in f]\n\nsave_list("letters.txt", ["a", "b", "c"])\nprint(load_list("letters.txt"))' } },
    { exercise: { task: { en: 'A simple visit counter: read the number in `count.txt` (0 if the file is missing), add 1, write it back, and print `Visit number N`. The program runs the counter 3 times in a loop.', hi: 'Saada visit counter: `count.txt` ka number padho (file na ho to 0), 1 jodo, wapas likho, aur `Visit number N` print karo. Program loop mein counter 3 baar chalata hai.' }, starter: 'import os\nif os.path.exists("count.txt"):\n    os.remove("count.txt")\n\nfor _ in range(3):\n    pass  # read, add 1, write, print\n',
      test: c`assert rerun() == "Visit number 1\nVisit number 2\nVisit number 3"`, solution: 'import os\nif os.path.exists("count.txt"):\n    os.remove("count.txt")\n\nfor _ in range(3):\n    try:\n        with open("count.txt", encoding="utf-8") as f:\n            count = int(f.read())\n    except FileNotFoundError:\n        count = 0\n    count += 1\n    with open("count.txt", "w", encoding="utf-8") as f:\n        f.write(str(count))\n    print("Visit number", count)' } },
  ],
};
