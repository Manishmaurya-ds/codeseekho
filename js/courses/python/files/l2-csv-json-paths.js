// Python › Files › 2. CSV and JSON files, pathlib and os. Original lesson written for CodeSeekho.
const c = String.raw;

export default {
  id: 'files-csv-json-paths',
  title: { en: 'CSV and JSON files, folders and paths (csv, json, pathlib, os)', hi: 'CSV aur JSON files, folders aur paths (csv, json, pathlib, os)' },
  blocks: [
    { en: `Two file formats carry most of the world's data:
- **CSV** (comma-separated values): tables. Excel/Google Sheets export it, datasets on Kaggle use it, and pandas reads it with \`pd.read_csv\`. Python's \`csv\` module handles the tricky parts (commas or quotes **inside** a field, different separators).
- **JSON**: nested data (APIs, configs, saved app state). \`json.dump(data, f)\` writes a file, \`json.load(f)\` reads it.

And to work with files you need **paths and folders**: the modern way is \`pathlib.Path\` (\`Path("data") / "marks.csv"\`, \`.exists()\`, \`.read_text()\`, \`.glob("*.csv")\`, \`.mkdir()\`); the older \`os\` and \`os.path\` functions do the same and appear in lots of code.

| Task | Code |
|---|---|
| read CSV rows as lists | \`csv.reader(f)\` |
| read CSV rows as dicts | \`csv.DictReader(f)\` (uses the header row) |
| write CSV | \`csv.writer(f).writerow(row)\` / \`writerows(rows)\` |
| write dict rows | \`csv.DictWriter(f, fieldnames=[...])\` + \`writeheader()\` |
| save / load JSON | \`json.dump(obj, f, indent=2)\` / \`json.load(f)\` |
| join paths | \`Path("a") / "b.txt"\` |
| list files | \`Path(".").glob("*.txt")\`, \`os.listdir()\` |

Always open CSV files with \`newline=""\` (prevents blank lines on Windows) and \`encoding="utf-8"\`.`,
      hi: `Duniya ka zyadatar data do file formats mein chalta hai:
- **CSV** (comma-separated values): tables. Excel/Google Sheets ise export karte hain, Kaggle ke datasets ise use karte hain, aur pandas ise \`pd.read_csv\` se padhta hai. Python ka \`csv\` module mushkil hisse sambhalta hai (field ke **andar** comma ya quotes, alag separators).
- **JSON**: nested data (APIs, configs, app ki saved state). \`json.dump(data, f)\` file likhta hai, \`json.load(f)\` padhta hai.

Files ke saath kaam ke liye **paths aur folders** chahiye: modern tareeka \`pathlib.Path\` hai (\`Path("data") / "marks.csv"\`, \`.exists()\`, \`.read_text()\`, \`.glob("*.csv")\`, \`.mkdir()\`); purane \`os\` aur \`os.path\` functions yahi karte hain aur bahut code mein milte hain.

| Kaam | Code |
|---|---|
| CSV rows lists ki tarah padhna | \`csv.reader(f)\` |
| CSV rows dicts ki tarah padhna | \`csv.DictReader(f)\` (header row use karta hai) |
| CSV likhna | \`csv.writer(f).writerow(row)\` / \`writerows(rows)\` |
| dict rows likhna | \`csv.DictWriter(f, fieldnames=[...])\` + \`writeheader()\` |
| JSON save / load | \`json.dump(obj, f, indent=2)\` / \`json.load(f)\` |
| paths jodna | \`Path("a") / "b.txt"\` |
| files ki list | \`Path(".").glob("*.txt")\`, \`os.listdir()\` |

CSV files hamesha \`newline=""\` (Windows par khaali lines rokta hai) aur \`encoding="utf-8"\` ke saath kholo.` },

    { h: { en: 'Writing and reading CSV', hi: 'CSV likhna aur padhna' } },
    { title: { en: 'A marks table', hi: 'Marks ki table' },
      code: c`import csv

rows = [["name", "city", "marks"],
        ["Asha", "Delhi", 91],
        ["Ravi", "Pune, MH", 78],
        ["Meera", "Delhi", 85]]

with open("marks.csv", "w", newline="", encoding="utf-8") as f:
    csv.writer(f).writerows(rows)

print(open("marks.csv", encoding="utf-8").read())

with open("marks.csv", newline="", encoding="utf-8") as f:
    reader = csv.reader(f)
    header = next(reader)
    for name, city, marks in reader:
        print(f"{name:<6} {city:<9} {int(marks) + 5}")` },
    { how: { en: `- **Lines 8–9** \`writerows\` writes every row; the writer adds commas and new lines for you.
- **Line 11** look at the file: "Pune, MH" was automatically **quoted** because it contains a comma. Splitting lines with \`.split(",")\` would break here; the csv module doesn't.
- **Lines 13–17** \`next(reader)\` takes the header row; the loop unpacks each data row. CSV values are always **strings**, so convert numbers with \`int()\`.`,
      hi: `- **Line 8–9** \`writerows\` har row likhta hai; writer commas aur nayi lines khud jodta hai.
- **Line 11** file dekho: "Pune, MH" apne aap **quote** hua kyunki usme comma hai. \`.split(",")\` se lines todna yahan toot jaata; csv module nahi.
- **Line 13–17** \`next(reader)\` header row leta hai; loop har data row unpack karta hai. CSV values hamesha **strings** hoti hain, isliye numbers \`int()\` se badlo.` } },
    { title: { en: 'DictReader and DictWriter', hi: 'DictReader aur DictWriter' },
      files: { 'marks.csv': 'name,city,marks\nAsha,Delhi,91\nRavi,"Pune, MH",78\nMeera,Delhi,85\n' },
      code: c`import csv

with open("marks.csv", newline="", encoding="utf-8") as f:
    students = list(csv.DictReader(f))
print(students[0])
delhi = [s["name"] for s in students if s["city"] == "Delhi"]
print("Delhi:", delhi)
print("Average:", sum(int(s["marks"]) for s in students) / len(students))

toppers = [s for s in students if int(s["marks"]) >= 80]
with open("toppers.csv", "w", newline="", encoding="utf-8") as f:
    writer = csv.DictWriter(f, fieldnames=["name", "marks"], extrasaction="ignore")
    writer.writeheader()
    writer.writerows(toppers)
print(open("toppers.csv", encoding="utf-8").read())` },
    { how: { en: `- **Line 4** \`DictReader\` uses the header row as keys, so every row is a dict like {'name': 'Asha', 'city': 'Delhi', 'marks': '91'} — a list of dicts, exactly the "table" shape from the nested-data lesson.
- **Lines 6–8** filter and aggregate by column name → ['Asha', 'Meera'], 84.67.
- **Lines 11–14** write only some columns: \`fieldnames\` chooses them, \`extrasaction="ignore"\` skips the others, \`writeheader()\` writes the header line.`,
      hi: `- **Line 4** \`DictReader\` header row ko keys banata hai, isliye har row {'name': 'Asha', 'city': 'Delhi', 'marks': '91'} jaisi dict hai — dicts ki list, bilkul nested-data lesson wali "table" shakl.
- **Line 6–8** column naam se filter aur aggregate → ['Asha', 'Meera'], 84.67.
- **Line 11–14** sirf kuch columns likho: \`fieldnames\` unhe chunta hai, \`extrasaction="ignore"\` baaki chhodta hai, \`writeheader()\` header line likhta hai.` } },

    { h: { en: 'JSON files', hi: 'JSON files' } },
    { title: { en: 'Saving and loading app state', hi: 'App ki state save aur load karna' },
      code: c`import json

state = {"user": "Asha", "xp": 340, "badges": ["first-run", "loops"], "settings": {"lang": "hi", "dark": True}}

with open("state.json", "w", encoding="utf-8") as f:
    json.dump(state, f, indent=2, ensure_ascii=False)

with open("state.json", encoding="utf-8") as f:
    loaded = json.load(f)

loaded["xp"] += 20
loaded["badges"].append("files")
print(loaded["xp"], loaded["badges"], loaded["settings"]["dark"])
print(loaded == state)` },
    { how: { en: `- **Lines 5–6** \`json.dump\` (no "s") writes straight to a file; \`indent=2\` makes it readable; \`ensure_ascii=False\` keeps Hindi text readable.
- **Lines 8–9** \`json.load\` reads it back into normal dicts and lists.
- **Lines 11–14** change and use it like any dict → 360 [..., 'files'] True; after the change it no longer equals the original → False. Saving state to JSON is how many small apps (and this website's progress) remember things.`,
      hi: `- **Line 5–6** \`json.dump\` (bina "s") seedha file mein likhta hai; \`indent=2\` padhne layak banata hai; \`ensure_ascii=False\` Hindi text padhne layak rakhta hai.
- **Line 8–9** \`json.load\` wapas normal dicts aur lists mein padhta hai.
- **Line 11–14** kisi bhi dict ki tarah badlo aur use karo → 360 [..., 'files'] True; badlaav ke baad original ke barabar nahi → False. State ko JSON mein save karna kai chhote apps (aur is website ki progress) cheezein yaad rakhne ka tareeka hai.` } },

    { h: { en: 'Paths and folders with pathlib', hi: 'pathlib se paths aur folders' } },
    { title: { en: 'Creating a folder and listing files', hi: 'Folder banana aur files ki list' },
      code: c`from pathlib import Path

reports = Path("reports")
reports.mkdir(exist_ok=True)

for month in ["jan", "feb", "mar"]:
    (reports / f"{month}.txt").write_text(f"Sales report for {month}\n", encoding="utf-8")
(reports / "notes.md").write_text("misc", encoding="utf-8")

files = sorted(p.name for p in reports.glob("*.txt"))
print(files)

p = reports / "feb.txt"
print(p.exists(), p.name, p.stem, p.suffix, p.parent)
print(p.read_text(encoding="utf-8").strip())
print((reports / "dec.txt").exists())` },
    { how: { en: `- **Lines 3–4** a Path object; \`mkdir(exist_ok=True)\` creates the folder or does nothing if it's already there.
- **Line 7** the \`/\` operator **joins** paths correctly on every operating system (Windows uses \\, Linux/Mac /). \`write_text\` opens, writes and closes in one call.
- **Line 10** \`glob("*.txt")\` finds matching files (the .md file is left out) → ['feb.txt', 'jan.txt', 'mar.txt'].
- **Line 14** parts of a path: True feb.txt feb .txt reports.
- **Lines 15–16** \`read_text\` reads the whole file; checking a file that doesn't exist → False.`,
      hi: `- **Line 3–4** Path object; \`mkdir(exist_ok=True)\` folder banata hai ya pehle se ho to kuch nahi karta.
- **Line 7** \`/\` operator har operating system par paths sahi **jodta** hai (Windows \\, Linux/Mac /). \`write_text\` ek call mein kholta, likhta aur band karta hai.
- **Line 10** \`glob("*.txt")\` matching files dhoondhta hai (.md file chhoot jaati hai) → ['feb.txt', 'jan.txt', 'mar.txt'].
- **Line 14** path ke hisse: True feb.txt feb .txt reports.
- **Line 15–16** \`read_text\` poori file padhta hai; jo file nahi hai use check karna → False.` } },
    { tip: { en: `Equivalent \`os\` functions you'll see in older code: \`os.path.join("a", "b")\`, \`os.path.exists(p)\`, \`os.listdir(folder)\`, \`os.makedirs(folder, exist_ok=True)\`, \`os.remove(p)\`, \`os.path.splitext(name)\`, \`os.getcwd()\`. To delete with pathlib: \`p.unlink()\`; to rename: \`p.rename(new)\`.`,
      hi: `Purane code mein dikhne wale barabar \`os\` functions: \`os.path.join("a", "b")\`, \`os.path.exists(p)\`, \`os.listdir(folder)\`, \`os.makedirs(folder, exist_ok=True)\`, \`os.remove(p)\`, \`os.path.splitext(name)\`, \`os.getcwd()\`. pathlib se delete: \`p.unlink()\`; rename: \`p.rename(new)\`.` } },

    { h: { en: 'Practice: quick check', hi: 'Practice: jaldi check' } },
    { quiz: [
      { q: { en: 'What type are the values csv.reader gives you?', hi: 'csv.reader jo values deta hai unka type?' }, options: [{ en: 'numbers where possible', hi: 'jahan ho sake numbers' }, { en: 'always strings', hi: 'hamesha strings' }, { en: 'tuples', hi: 'tuples' }], answer: 1, why: { en: 'Convert numbers yourself.', hi: 'Numbers khud badlo.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'import csv, io\nf = io.StringIO(\'a,"b,c",d\\n\')\nprint(next(csv.reader(f)))', answer: "['a', 'b,c', 'd']", out: true, why: { en: 'The quoted field keeps its comma.', hi: 'Quoted field apna comma rakhta hai.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'from pathlib import Path\np = Path("data") / "sales.csv"\nprint(p.name, p.stem, p.suffix)', answer: 'sales.csv sales .csv', out: true, why: { en: 'Parts of a path.', hi: 'Path ke hisse.' } },
      { q: { en: 'Which writes a Python dict to an open file as JSON?', hi: 'Kaunsa Python dict ko khuli file mein JSON ki tarah likhta hai?' }, options: ['json.dumps(d)', 'json.dump(d, f)', 'json.load(f)', 'f.write(d)'], answer: 1, why: { en: 'dump writes to a file; dumps returns a string.', hi: 'dump file mein likhta hai; dumps string lautata hai.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'import csv, io\nf = io.StringIO("name,age\\nAsha,21\\n")\nprint(next(csv.DictReader(f)))', answer: "{'name': 'Asha', 'age': '21'}", out: true, why: { en: 'The header row becomes the keys.', hi: 'Header row keys ban jaati hai.' } },
    ] },

    { h: { en: 'Practice: write the code', hi: 'Practice: code likho' } },
    { exercise: { task: { en: 'Write the rows in `rows` to `people.csv` with `csv.writer`, then read the file back with `csv.reader` and print the number of data rows (excluding the header).', hi: '`csv.writer` se `rows` ki rows `people.csv` mein likho, phir `csv.reader` se wapas padho aur data rows ki ginti (header chhod kar) print karo.' }, starter: 'import csv\nrows = [["name", "age"], ["Asha", 21], ["Ravi", 25], ["Om", 19]]\n',
      test: c`import csv
assert rerun() == "3"
with open("people.csv", newline="", encoding="utf-8") as f:
    assert list(csv.reader(f))[1] == ["Asha", "21"]`, solution: 'import csv\nrows = [["name", "age"], ["Asha", 21], ["Ravi", 25], ["Om", 19]]\nwith open("people.csv", "w", newline="", encoding="utf-8") as f:\n    csv.writer(f).writerows(rows)\nwith open("people.csv", newline="", encoding="utf-8") as f:\n    reader = csv.reader(f)\n    next(reader)\n    print(sum(1 for _ in reader))' } },
    { exercise: { task: { en: 'The starter writes `sales.csv` (header `product,qty,price`). Read it with `csv.DictReader` and print the total revenue (qty × price summed).', hi: 'Starter `sales.csv` likhta hai (header `product,qty,price`). `csv.DictReader` se padho aur kul revenue (qty × price ka jod) print karo.' }, starter: 'import csv\nwith open("sales.csv", "w", newline="", encoding="utf-8") as f:\n    f.write("product,qty,price\\npen,10,5\\nbook,2,120\\nbag,1,700\\n")\n',
      test: c`assert rerun() == str(10 * 5 + 2 * 120 + 1 * 700)`, solution: 'import csv\nwith open("sales.csv", "w", newline="", encoding="utf-8") as f:\n    f.write("product,qty,price\\npen,10,5\\nbook,2,120\\nbag,1,700\\n")\n\nwith open("sales.csv", newline="", encoding="utf-8") as f:\n    total = sum(int(r["qty"]) * int(r["price"]) for r in csv.DictReader(f))\nprint(total)' } },
    { exercise: { task: { en: 'Read `marks.csv` (name,city,marks) and print the names of students from Delhi with marks ≥ 80, as a list.', hi: '`marks.csv` (name,city,marks) padho aur Delhi ke ≥ 80 marks wale students ke naam list ki tarah print karo.' }, starter: 'import csv\nwith open("marks.csv", "w", newline="", encoding="utf-8") as f:\n    csv.writer(f).writerows([["name", "city", "marks"], ["Asha", "Delhi", 91], ["Ravi", "Pune", 88], ["Meera", "Delhi", 72], ["Kabir", "Delhi", 80]])\n',
      test: c`assert rerun() == "['Asha', 'Kabir']"`, solution: 'import csv\nwith open("marks.csv", "w", newline="", encoding="utf-8") as f:\n    csv.writer(f).writerows([["name", "city", "marks"], ["Asha", "Delhi", 91], ["Ravi", "Pune", 88], ["Meera", "Delhi", 72], ["Kabir", "Delhi", 80]])\n\nwith open("marks.csv", newline="", encoding="utf-8") as f:\n    rows = list(csv.DictReader(f))\nprint([r["name"] for r in rows if r["city"] == "Delhi" and int(r["marks"]) >= 80])' } },
    { exercise: { task: { en: 'Write the list of dicts `students` to `students.csv` with `csv.DictWriter` (header first), then print the file content.', hi: '`csv.DictWriter` se dicts ki list `students` ko `students.csv` mein likho (pehle header), phir file content print karo.' }, starter: 'import csv\nstudents = [{"name": "Asha", "marks": 91}, {"name": "Ravi", "marks": 78}]\n',
      test: c`assert rerun() == "name,marks\nAsha,91\nRavi,78"`, solution: 'import csv\nstudents = [{"name": "Asha", "marks": 91}, {"name": "Ravi", "marks": 78}]\nwith open("students.csv", "w", newline="", encoding="utf-8") as f:\n    writer = csv.DictWriter(f, fieldnames=["name", "marks"])\n    writer.writeheader()\n    writer.writerows(students)\nwith open("students.csv", encoding="utf-8") as f:\n    print(f.read())' } },
    { exercise: { task: { en: 'Read `marks.csv` and write `results.csv` with columns `name,result`, where result is `Pass` (marks ≥ 33) or `Fail`. Print the content of results.csv.', hi: '`marks.csv` padho aur `name,result` columns wali `results.csv` likho, jahan result `Pass` (marks ≥ 33) ya `Fail` ho. results.csv ka content print karo.' }, starter: 'import csv\nwith open("marks.csv", "w", newline="", encoding="utf-8") as f:\n    f.write("name,marks\\nAsha,91\\nOm,20\\nRavi,33\\n")\n',
      test: c`assert rerun() == "name,result\nAsha,Pass\nOm,Fail\nRavi,Pass"`, solution: 'import csv\nwith open("marks.csv", "w", newline="", encoding="utf-8") as f:\n    f.write("name,marks\\nAsha,91\\nOm,20\\nRavi,33\\n")\n\nwith open("marks.csv", newline="", encoding="utf-8") as src, open("results.csv", "w", newline="", encoding="utf-8") as dst:\n    writer = csv.writer(dst)\n    writer.writerow(["name", "result"])\n    for row in csv.DictReader(src):\n        writer.writerow([row["name"], "Pass" if int(row["marks"]) >= 33 else "Fail"])\nwith open("results.csv", encoding="utf-8") as f:\n    print(f.read())' } },
    { exercise: { task: { en: 'Group the rows of `orders.csv` by city and print a dict `city → total amount` (amounts as ints).', hi: '`orders.csv` ki rows ko shehar se group karo aur dict `city → total amount` print karo (amounts ints).' }, starter: 'import csv\nwith open("orders.csv", "w", newline="", encoding="utf-8") as f:\n    f.write("id,city,amount\\n1,Pune,250\\n2,Delhi,400\\n3,Pune,100\\n4,Goa,90\\n")\n',
      test: c`assert rerun() == "{'Pune': 350, 'Delhi': 400, 'Goa': 90}"`, solution: 'import csv\nwith open("orders.csv", "w", newline="", encoding="utf-8") as f:\n    f.write("id,city,amount\\n1,Pune,250\\n2,Delhi,400\\n3,Pune,100\\n4,Goa,90\\n")\n\ntotals = {}\nwith open("orders.csv", newline="", encoding="utf-8") as f:\n    for row in csv.DictReader(f):\n        totals[row["city"]] = totals.get(row["city"], 0) + int(row["amount"])\nprint(totals)' } },
    { exercise: { task: { en: 'Read a semicolon-separated file `data.csv` (`name;score`) using `csv.reader(f, delimiter=";")` and print the highest scorer\'s name.', hi: '`csv.reader(f, delimiter=";")` se semicolon wali file `data.csv` (`name;score`) padho aur sabse zyada score wale ka naam print karo.' }, starter: 'import csv\nwith open("data.csv", "w", newline="", encoding="utf-8") as f:\n    f.write("name;score\\nAsha;72\\nRavi;95\\nMeera;88\\n")\n',
      test: c`import linecache
assert "delimiter" in "".join(linecache.getlines("main.py")), "Use delimiter=\";\""
assert rerun() == "Ravi"`, solution: 'import csv\nwith open("data.csv", "w", newline="", encoding="utf-8") as f:\n    f.write("name;score\\nAsha;72\\nRavi;95\\nMeera;88\\n")\n\nwith open("data.csv", newline="", encoding="utf-8") as f:\n    reader = csv.reader(f, delimiter=";")\n    next(reader)\n    best = max(reader, key=lambda r: int(r[1]))\nprint(best[0])' } },
    { exercise: { task: { en: 'Save `settings` to `settings.json` with `json.dump` (indent 2), load it back with `json.load`, change `"theme"` to `"dark"`, save it again, and finally print the loaded theme from a fresh load.', hi: '`json.dump` (indent 2) se `settings` ko `settings.json` mein save karo, `json.load` se wapas padho, `"theme"` ko `"dark"` karo, phir save karo, aur aakhir mein naye load se theme print karo.' }, starter: 'import json\nsettings = {"theme": "light", "font": 14}\n',
      test: c`import json
assert rerun() == "dark"
assert json.load(open("settings.json", encoding="utf-8")) == {"theme": "dark", "font": 14}`, solution: 'import json\nsettings = {"theme": "light", "font": 14}\nwith open("settings.json", "w", encoding="utf-8") as f:\n    json.dump(settings, f, indent=2)\nwith open("settings.json", encoding="utf-8") as f:\n    data = json.load(f)\ndata["theme"] = "dark"\nwith open("settings.json", "w", encoding="utf-8") as f:\n    json.dump(data, f, indent=2)\nwith open("settings.json", encoding="utf-8") as f:\n    print(json.load(f)["theme"])' } },
    { exercise: { task: { en: 'Write `load_json(path, default)` that returns the data in a JSON file, or `default` if the file is missing **or** contains invalid JSON (catch `FileNotFoundError` and `json.JSONDecodeError`).', hi: '`load_json(path, default)` likho jo JSON file ka data return kare, ya file gayab ho **ya** galat JSON ho to `default` (`FileNotFoundError` aur `json.JSONDecodeError` pakdo).' }, starter: 'import json\n\ndef load_json(path, default):\n    pass\n',
      test: c`import json
with open("good.json", "w") as f:
    f.write('{"a": 1}')
with open("bad.json", "w") as f:
    f.write("{oops")
assert load_json("good.json", {}) == {"a": 1}
assert load_json("bad.json", {}) == {}
assert load_json("missing_file.json", []) == []`, solution: 'import json\n\ndef load_json(path, default):\n    try:\n        with open(path, encoding="utf-8") as f:\n            return json.load(f)\n    except (FileNotFoundError, json.JSONDecodeError):\n        return default' } },
    { exercise: { task: { en: 'Keep a JSON "database" of tasks: load `tasks.json` (an empty list if missing), append `new_task` as `{"title": ..., "done": false}`, save it, and print the number of tasks. The program adds two tasks.', hi: 'Tasks ka JSON "database" rakho: `tasks.json` load karo (na ho to khaali list), `new_task` ko `{"title": ..., "done": false}` ki tarah jodo, save karo, aur tasks ki ginti print karo. Program do tasks jodta hai.' }, starter: 'import json, os\nif os.path.exists("tasks.json"):\n    os.remove("tasks.json")\n\ndef add_task(new_task):\n    pass\n\nadd_task("study")\nadd_task("practice")\n',
      test: c`import json
assert rerun() == "1\n2"
assert json.load(open("tasks.json", encoding="utf-8")) == [{"title": "study", "done": False}, {"title": "practice", "done": False}]`, solution: 'import json, os\nif os.path.exists("tasks.json"):\n    os.remove("tasks.json")\n\ndef add_task(new_task):\n    try:\n        with open("tasks.json", encoding="utf-8") as f:\n            tasks = json.load(f)\n    except FileNotFoundError:\n        tasks = []\n    tasks.append({"title": new_task, "done": False})\n    with open("tasks.json", "w", encoding="utf-8") as f:\n        json.dump(tasks, f)\n    print(len(tasks))\n\nadd_task("study")\nadd_task("practice")' } },
    { exercise: { task: { en: 'Convert `marks.csv` into `marks.json`: a list of dicts with `name` (str) and `marks` (int). Print the JSON text you wrote (no indent).', hi: '`marks.csv` ko `marks.json` mein badlo: `name` (str) aur `marks` (int) wali dicts ki list. Jo JSON text likha wo print karo (bina indent).' }, starter: 'import csv, json\nwith open("marks.csv", "w", newline="", encoding="utf-8") as f:\n    f.write("name,marks\\nAsha,91\\nRavi,78\\n")\n',
      test: c`assert rerun() == '[{"name": "Asha", "marks": 91}, {"name": "Ravi", "marks": 78}]'`, solution: 'import csv, json\nwith open("marks.csv", "w", newline="", encoding="utf-8") as f:\n    f.write("name,marks\\nAsha,91\\nRavi,78\\n")\n\nwith open("marks.csv", newline="", encoding="utf-8") as f:\n    data = [{"name": r["name"], "marks": int(r["marks"])} for r in csv.DictReader(f)]\nwith open("marks.json", "w", encoding="utf-8") as f:\n    json.dump(data, f)\nwith open("marks.json", encoding="utf-8") as f:\n    print(f.read())' } },
    { exercise: { task: { en: 'With `pathlib`, create the folder `notes`, write `a.txt`, `b.txt` and `c.md` inside it, then print the sorted names of the `.txt` files using `glob`.', hi: '`pathlib` se folder `notes` banao, usme `a.txt`, `b.txt` aur `c.md` likho, phir `glob` se `.txt` files ke sorted naam print karo.' }, starter: 'from pathlib import Path\n',
      test: c`assert rerun() == "['a.txt', 'b.txt']"`, solution: 'from pathlib import Path\nfolder = Path("notes")\nfolder.mkdir(exist_ok=True)\nfor name in ["a.txt", "b.txt", "c.md"]:\n    (folder / name).write_text("x", encoding="utf-8")\nprint(sorted(p.name for p in folder.glob("*.txt")))' } },
    { exercise: { task: { en: 'For each name in `files`, print its stem and its suffix (extension) using `Path(name).stem` and `.suffix`, as `stem suffix`.', hi: '`files` ke har naam ke liye `Path(name).stem` aur `.suffix` se stem aur suffix (extension) `stem suffix` ki tarah print karo.' }, starter: 'from pathlib import Path\nfiles = ["report.pdf", "data.tar.gz", "photo.JPG", "README"]\n',
      test: c`from pathlib import Path
want = "\n".join(f"{Path(n).stem} {Path(n).suffix}".strip() for n in ["report.pdf", "data.tar.gz", "photo.JPG", "README"])
assert rerun() == want`, solution: 'from pathlib import Path\nfiles = ["report.pdf", "data.tar.gz", "photo.JPG", "README"]\nfor name in files:\n    p = Path(name)\n    print(p.stem, p.suffix)' } },
    { exercise: { task: { en: 'Write `count_lines_in_folder(folder)` that returns a dict `filename → number of lines` for every `.txt` file in the folder. Test it on the folder created by the starter and print the result (sorted by filename).', hi: '`count_lines_in_folder(folder)` likho jo folder ki har `.txt` file ke liye dict `filename → lines ki ginti` return kare. Starter ke banaye folder par test karke result (filename se sorted) print karo.' }, starter: 'from pathlib import Path\nlogs = Path("logs")\nlogs.mkdir(exist_ok=True)\n(logs / "a.txt").write_text("1\\n2\\n3\\n", encoding="utf-8")\n(logs / "b.txt").write_text("x\\n", encoding="utf-8")\n(logs / "skip.csv").write_text("no\\n", encoding="utf-8")\n\ndef count_lines_in_folder(folder):\n    pass\n',
      test: c`assert dict(sorted(count_lines_in_folder("logs").items())) == {"a.txt": 3, "b.txt": 1}
assert rerun() == "{'a.txt': 3, 'b.txt': 1}"`, solution: 'from pathlib import Path\nlogs = Path("logs")\nlogs.mkdir(exist_ok=True)\n(logs / "a.txt").write_text("1\\n2\\n3\\n", encoding="utf-8")\n(logs / "b.txt").write_text("x\\n", encoding="utf-8")\n(logs / "skip.csv").write_text("no\\n", encoding="utf-8")\n\ndef count_lines_in_folder(folder):\n    result = {}\n    for p in Path(folder).glob("*.txt"):\n        result[p.name] = len(p.read_text(encoding="utf-8").splitlines())\n    return result\n\nprint(dict(sorted(count_lines_in_folder("logs").items())))' } },
    { exercise: { task: { en: 'Use `os.path.join`, `os.path.exists` and `os.makedirs` to create the folder `out/2025`, write `summary.txt` inside it containing `ok`, and print `os.path.exists(...)` for that file and for a missing file.', hi: '`os.path.join`, `os.path.exists` aur `os.makedirs` se folder `out/2025` banao, usme `ok` wali `summary.txt` likho, aur us file aur ek missing file ke liye `os.path.exists(...)` print karo.' }, starter: 'import os\n',
      test: c`import linecache
src = "".join(linecache.getlines("main.py"))
assert "os.path.join" in src and "makedirs" in src, "Use os.path.join and os.makedirs"
assert rerun() == "True False"`, solution: 'import os\nfolder = os.path.join("out", "2025")\nos.makedirs(folder, exist_ok=True)\npath = os.path.join(folder, "summary.txt")\nwith open(path, "w", encoding="utf-8") as f:\n    f.write("ok")\nprint(os.path.exists(path), os.path.exists(os.path.join(folder, "missing.txt")))' } },
  ],
};
