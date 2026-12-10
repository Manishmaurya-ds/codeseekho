// Python, part 3: files, data formats and the system; concurrency, the internet and the wider ecosystem. Original lessons.
// Examples that need a real computer (threads, sockets, GUIs, servers) are shown with run: false.
const c = String.raw;

export const pyData = {
  title: { en: 'Files, data formats and the system', hi: 'Files, data formats aur system' },
  lessons: [
    {
      id: 'files-paths',
      title: { en: 'Files and folders: open, pathlib, os.path, tempfile, shutil', hi: 'Files aur folders: open, pathlib, os.path, tempfile, shutil' },
      blocks: [
        { en: `**Opening files**: \`open(path, mode, encoding="utf-8")\`, always inside \`with\` so the file closes even if an error happens.

| Mode | Means |
|---|---|
| \`"r"\` | read (default); error if missing |
| \`"w"\` | write; **empties** the file first, creates it if needed |
| \`"a"\` | append to the end |
| \`"x"\` | create; error if it already exists |
| \`"b"\` added (\`"rb"\`, \`"wb"\`) | binary bytes instead of text (images, PDFs) |
| \`"+"\` added (\`"r+"\`) | read and write |

Reading: \`f.read()\` (everything), \`f.readline()\` (one line), \`f.readlines()\` (list of lines), or best for big files, \`for line in f:\` (one line at a time). Writing: \`f.write(text)\` (add \`"\\n"\` yourself), \`f.writelines(list)\`, or \`print(..., file=f)\`.

**Paths with \`pathlib\`** (modern, recommended): \`Path("data") / "marks.csv"\` joins with \`/\`; \`.exists()\`, \`.is_file()\`, \`.is_dir()\`, \`.mkdir(parents=True, exist_ok=True)\`, \`.iterdir()\`, \`.glob("*.csv")\`, \`.rglob\`, \`.read_text()\`, \`.write_text()\`, \`.name\`, \`.stem\`, \`.suffix\`, \`.parent\`, \`.stat().st_size\`, \`.unlink()\`.

The older **\`os.path\`** functions do the same with strings: \`os.path.join\`, \`exists\`, \`isfile\`, \`isdir\`, \`basename\`, \`dirname\`, \`splitext\`, \`getsize\`, \`abspath\`; \`os.access(path, os.R_OK | os.W_OK)\` checks permissions.

**tempfile** makes throw-away files and folders that clean themselves up; **shutil** copies (\`copy\`, \`copytree\`), moves and deletes whole folders (\`rmtree\`, careful!).`,
          hi: `**Files kholna**: \`open(path, mode, encoding="utf-8")\`, hamesha \`with\` ke andar taaki error aane par bhi file band ho jaaye.

| Mode | Matlab |
|---|---|
| \`"r"\` | padho (default); na ho to error |
| \`"w"\` | likho; pehle file **khaali** karta hai, zaroorat ho to banata hai |
| \`"a"\` | end mein jodo |
| \`"x"\` | banao; pehle se ho to error |
| \`"b"\` joda (\`"rb"\`, \`"wb"\`) | text ki jagah binary bytes (images, PDFs) |
| \`"+"\` joda (\`"r+"\`) | padho aur likho |

Padhna: \`f.read()\` (sab), \`f.readline()\` (ek line), \`f.readlines()\` (lines ki list), ya badi files ke liye best \`for line in f:\` (ek baar mein ek line). Likhna: \`f.write(text)\` (\`"\\n"\` khud jodo), \`f.writelines(list)\`, ya \`print(..., file=f)\`.

**\`pathlib\` se paths** (naya, recommended): \`Path("data") / "marks.csv"\` \`/\` se jodta hai; \`.exists()\`, \`.is_file()\`, \`.is_dir()\`, \`.mkdir(parents=True, exist_ok=True)\`, \`.iterdir()\`, \`.glob("*.csv")\`, \`.rglob\`, \`.read_text()\`, \`.write_text()\`, \`.name\`, \`.stem\`, \`.suffix\`, \`.parent\`, \`.stat().st_size\`, \`.unlink()\`.

Purane **\`os.path\`** functions strings ke saath yahi karte hain: \`os.path.join\`, \`exists\`, \`isfile\`, \`isdir\`, \`basename\`, \`dirname\`, \`splitext\`, \`getsize\`, \`abspath\`; \`os.access(path, os.R_OK | os.W_OK)\` permissions check karta hai.

**tempfile** temporary files aur folders banata hai jo khud saaf ho jaate hain; **shutil** copy (\`copy\`, \`copytree\`), move aur poore folders delete (\`rmtree\`, dhyaan se!) karta hai.` },
        { code: c`from pathlib import Path
import os, shutil, tempfile

work = Path(tempfile.mkdtemp())                 # a fresh folder for this demo
notes = work / "notes" / "day1.txt"
notes.parent.mkdir(parents=True, exist_ok=True)

with open(notes, "w", encoding="utf-8") as f:
    f.write("Learnt loops\n")
    f.writelines(["Learnt files\n", "नमस्ते from UTF-8\n"])
    print("Learnt pathlib", file=f)
with open(notes, "a", encoding="utf-8") as f:
    f.write("(added later)\n")

with open(notes, encoding="utf-8") as f:
    for number, line in enumerate(f, start=1):   # memory-friendly, one line at a time
        print(number, line.rstrip())

print(notes.name, notes.stem, notes.suffix, notes.parent.name, notes.stat().st_size, "bytes")
(work / "notes" / "day2.txt").write_text("Practised SQL\n", encoding="utf-8")
print(sorted(p.name for p in (work / "notes").glob("*.txt")))
print(os.path.join("data", "2026", "marks.csv"), os.path.splitext("photo.final.jpg"), os.path.basename("/a/b/c.txt"))
print("exists?", os.path.exists(notes), "| readable and writable?", os.access(notes, os.R_OK | os.W_OK))

try:
    open(work / "missing.txt")
except FileNotFoundError as e:
    print("FileNotFoundError:", e.filename.split(os.sep)[-1])
try:
    with open(notes, "x") as f: pass
except FileExistsError:
    print("'x' mode refuses to overwrite")

with open(work / "pixel.bin", "wb") as f:
    f.write(bytes([255, 0, 128]))
print((work / "pixel.bin").read_bytes())

backup = shutil.copytree(work / "notes", work / "backup")
for root, dirs, files in os.walk(work):
    print(Path(root).name, sorted(files))
with tempfile.NamedTemporaryFile("w+", suffix=".txt", delete=True) as tmp:
    tmp.write("short-lived"); tmp.seek(0); print("temp file says:", tmp.read())
shutil.rmtree(work)
print("cleaned up:", not work.exists())` },
        {
          exercise: {
            task: { en: 'Write `count_lines(path)` that returns how many **non-empty** lines a text file has. Use `with open(...)` and loop over the file.', hi: '`count_lines(path)` likho jo text file ki **khaali nahi** wali lines ki ginti lautaye. `with open(...)` use karo aur file par loop karo.' },
            starter: 'def count_lines(path):\n    pass\n',
            test: 'import tempfile, os\nd = tempfile.mkdtemp()\np = os.path.join(d, "t.txt")\nwith open(p, "w", encoding="utf-8") as f:\n    f.write("one\\n\\ntwo\\n   \\nthree")\nassert count_lines(p) == 3\nopen(p, "w").close()\nassert count_lines(p) == 0',
            solution: 'def count_lines(path):\n    count = 0\n    with open(path, encoding="utf-8") as f:\n        for line in f:\n            if line.strip():\n                count += 1\n    return count',
          },
        },
      ],
    },
    {
      id: 'os-sys-argparse',
      title: { en: 'os, sys, the command line, argparse and __main__', hi: 'os, sys, command line, argparse aur __main__' },
      blocks: [
        { en: `**os** talks to the operating system: \`os.getcwd()\`, \`os.listdir()\`, \`os.makedirs(path, exist_ok=True)\`, \`os.remove\`, \`os.rename\`, \`os.environ.get("HOME")\` (environment variables, where apps keep secrets like API keys), \`os.sep\`, \`os.name\`, \`os.cpu_count()\`.

**sys** is about the running Python: \`sys.argv\` (command-line words), \`sys.version\`, \`sys.platform\`, \`sys.path\` (where imports are searched), \`sys.exit(code)\`, \`sys.stdin\`/\`stdout\`/\`stderr\`, \`sys.getrecursionlimit()\`.

**The interpreter**: \`python\` opens the interactive console (\`>>>\`); \`python script.py arg1 arg2\` runs a file; \`python -c "print(1 + 1)"\` runs a snippet; \`python -m module\` runs a module (\`python -m http.server\`, \`python -m venv .venv\`); \`python -i script.py\` runs then stays interactive. In the console, \`help(obj)\` and \`dir(obj)\` explore anything.

**\`if __name__ == "__main__":\`** — when a file is run directly its \`__name__\` is \`"__main__"\`; when it's imported, it's the module name. Put "run this when launched" code under that check so importing the file has no side effects.

**argparse** builds proper command-line tools: positional and optional arguments, types, defaults, choices, flags (\`action="store_true"\`), automatic \`--help\`, and **subcommands** (like \`git commit\` / \`git push\`) with \`add_subparsers\`.`,
          hi: `**os** operating system se baat karta hai: \`os.getcwd()\`, \`os.listdir()\`, \`os.makedirs(path, exist_ok=True)\`, \`os.remove\`, \`os.rename\`, \`os.environ.get("HOME")\` (environment variables, jahan apps API keys jaise secrets rakhti hain), \`os.sep\`, \`os.name\`, \`os.cpu_count()\`.

**sys** chal rahe Python ke baare mein hai: \`sys.argv\` (command-line shabd), \`sys.version\`, \`sys.platform\`, \`sys.path\` (imports kahan dhundhe jaate hain), \`sys.exit(code)\`, \`sys.stdin\`/\`stdout\`/\`stderr\`, \`sys.getrecursionlimit()\`.

**Interpreter**: \`python\` interactive console (\`>>>\`) kholta hai; \`python script.py arg1 arg2\` file chalata hai; \`python -c "print(1 + 1)"\` snippet chalata hai; \`python -m module\` module chalata hai (\`python -m http.server\`, \`python -m venv .venv\`); \`python -i script.py\` chala ke interactive rehta hai. Console mein \`help(obj)\` aur \`dir(obj)\` kuch bhi explore karte hain.

**\`if __name__ == "__main__":\`** — jab file seedhe chalti hai to uska \`__name__\` \`"__main__"\` hota hai; import hone par module ka naam. "Launch hone par chalao" wala code is check ke neeche rakho taaki file import karne ka koi side effect na ho.

**argparse** asli command-line tools banata hai: positional aur optional arguments, types, defaults, choices, flags (\`action="store_true"\`), apne aap \`--help\`, aur **subcommands** (jaise \`git commit\` / \`git push\`) \`add_subparsers\` se.` },
        { code: c`import os, sys, argparse

print("cwd:", os.path.basename(os.getcwd()) or "/", "| sep:", os.sep, "| os.name:", os.name)
print("Python", sys.version.split()[0], "on", sys.platform, "| recursion limit:", sys.getrecursionlimit())
print("API key set?", os.environ.get("CODESEEKHO_API_KEY") is not None, "| default:", os.environ.get("LANG_PREF", "en"))
print("__name__ here is", __name__)

parser = argparse.ArgumentParser(prog="greet", description="Greet someone from the command line.")
parser.add_argument("name", help="who to greet")
parser.add_argument("-t", "--times", type=int, default=1, help="how many times")
parser.add_argument("--lang", choices=["en", "hi"], default="en")
parser.add_argument("--shout", action="store_true", help="UPPERCASE output")

for argv in (["Asha"], ["Ravi", "--times", "2", "--lang", "hi", "--shout"]):
    args = parser.parse_args(argv)                # normally parse_args() reads sys.argv
    word = "Namaste" if args.lang == "hi" else "Hello"
    msg = f"{word}, {args.name}!"
    for _ in range(args.times):
        print(msg.upper() if args.shout else msg)

parser.print_help()

tool = argparse.ArgumentParser(prog="notes")
sub = tool.add_subparsers(dest="command", required=True)
add = sub.add_parser("add", help="add a note"); add.add_argument("text")
ls = sub.add_parser("list", help="list notes"); ls.add_argument("--limit", type=int, default=10)
for argv in (["add", "Buy milk"], ["list", "--limit", "3"]):
    print(vars(tool.parse_args(argv)))
try:
    tool.parse_args(["delete"])             # prints a usage error (to stderr), then exits
except SystemExit as e:
    print("argparse exits with code", e.code, "on bad input")` },
        { run: false, code: c`# greet.py
import argparse, sys

def main(argv=None):
    parser = argparse.ArgumentParser(description="Greet someone.")
    parser.add_argument("name")
    parser.add_argument("--times", type=int, default=1)
    args = parser.parse_args(argv)
    for _ in range(args.times):
        print(f"Hello, {args.name}!")
    return 0

if __name__ == "__main__":       # runs only when started directly, not when imported
    sys.exit(main())

# In a terminal:
#   python greet.py Asha --times 2
#   python greet.py --help
#   python -c "import sys; print(sys.argv)" a b c
#   python -m http.server 8000           # serve the current folder` },
        {
          exercise: {
            task: { en: 'Write `build_parser()` returning an `ArgumentParser` with a positional `file`, an optional `--lines` (int, default 10) and a flag `--numbers`.', hi: '`build_parser()` likho jo `ArgumentParser` lautaye jisme positional `file`, optional `--lines` (int, default 10) aur flag `--numbers` ho.' },
            starter: 'import argparse\n\ndef build_parser():\n    parser = argparse.ArgumentParser()\n    return parser\n',
            test: 'a = build_parser().parse_args(["log.txt"])\nassert a.file == "log.txt" and a.lines == 10 and a.numbers is False\nb = build_parser().parse_args(["x.py", "--lines", "5", "--numbers"])\nassert b.lines == 5 and isinstance(b.lines, int) and b.numbers is True',
            solution: 'import argparse\n\ndef build_parser():\n    parser = argparse.ArgumentParser()\n    parser.add_argument("file")\n    parser.add_argument("--lines", type=int, default=10)\n    parser.add_argument("--numbers", action="store_true")\n    return parser',
          },
        },
      ],
    },
    {
      id: 'serialization',
      title: { en: 'Saving data: JSON, pickle, shelve, base64 and binary struct', hi: 'Data save karna: JSON, pickle, shelve, base64 aur binary struct' },
      blocks: [
        { en: `**Serialisation** turns objects into bytes or text you can store or send, and back again.

| Format | Module | Good for | Watch out |
|---|---|---|---|
| JSON | \`json\` | APIs, config, data shared with other languages | only dict, list, str, int, float, bool, None |
| Pickle | \`pickle\` | any Python object, quickly, Python-to-Python | **never unpickle untrusted data**: it can run code |
| Shelve | \`shelve\` | a dict saved on disk, keys → pickled values | local use only |
| CSV | \`csv\` | tables for spreadsheets | everything becomes text |
| Base64 | \`base64\` | bytes as safe text (emails, data URLs, tokens) | ~33% bigger; **not** encryption |
| Struct | \`struct\` | fixed binary layouts (file headers, devices) | you define the format |

**json** details: \`dumps\`/\`loads\` work with strings, \`dump\`/\`load\` with files; \`indent=2\` pretty-prints; \`sort_keys=True\`; \`ensure_ascii=False\` keeps Hindi readable; \`default=\` converts unsupported types (dates, sets); \`object_hook=\` converts dicts back into objects.`,
          hi: `**Serialisation** objects ko bytes ya text mein badalta hai jise store ya bhej sako, aur wapas bhi.

| Format | Module | Kiske liye | Dhyaan do |
|---|---|---|---|
| JSON | \`json\` | APIs, config, doosri languages ke saath data | sirf dict, list, str, int, float, bool, None |
| Pickle | \`pickle\` | koi bhi Python object, jaldi, Python se Python | **anjaan data kabhi unpickle mat karo**: code chala sakta hai |
| Shelve | \`shelve\` | disk par save dict, keys → pickled values | sirf local use |
| CSV | \`csv\` | spreadsheets ke liye tables | sab text ban jaata hai |
| Base64 | \`base64\` | bytes ko surakshit text ki tarah (emails, data URLs, tokens) | ~33% bada; encryption **nahi** |
| Struct | \`struct\` | fixed binary layouts (file headers, devices) | format aap tay karte ho |

**json** details: \`dumps\`/\`loads\` strings ke saath, \`dump\`/\`load\` files ke saath; \`indent=2\` sundar print; \`sort_keys=True\`; \`ensure_ascii=False\` Hindi ko padhne layak rakhta hai; \`default=\` na chalne wale types (dates, sets) badalta hai; \`object_hook=\` dicts ko wapas objects banata hai.` },
        { code: c`import json, pickle, base64, struct, tempfile, os
from datetime import date

student = {"name": "प्रिया", "marks": [91, 88], "joined": date(2026, 1, 5), "tags": {"python", "sql"}}

def to_jsonable(obj):
    if isinstance(obj, date):
        return obj.isoformat()
    if isinstance(obj, set):
        return sorted(obj)
    raise TypeError(f"can't serialise {type(obj).__name__}")

text = json.dumps(student, default=to_jsonable, ensure_ascii=False, indent=2, sort_keys=True)
print(text)
back = json.loads(text, object_hook=lambda d: {**d, "joined": date.fromisoformat(d["joined"])} if "joined" in d else d)
print(back["joined"], type(back["joined"]).__name__)

path = os.path.join(tempfile.mkdtemp(), "students.json")
with open(path, "w", encoding="utf-8") as f:
    json.dump([{"id": 1, "name": "Asha"}], f)
with open(path, encoding="utf-8") as f:
    print(json.load(f))

blob = pickle.dumps(student)                     # keeps date and set as they are
print(len(blob), "bytes →", pickle.loads(blob)["tags"])

token = base64.b64encode("user:asha|exp:2026-12-31".encode())
print(token, base64.b64decode(token).decode(), base64.urlsafe_b64encode(b"\xfb\xff"))

record = struct.pack("<I f 8s", 501, 99.5, "ASHA".encode())    # little-endian int, float, 8 bytes
print(record, len(record), "bytes")
order_id, amount, name = struct.unpack("<I f 8s", record)
print(order_id, amount, name.rstrip(b"\0").decode())` },
        { run: false, code: c`# shelve: a dictionary that lives in a file (works on your computer)
import shelve

with shelve.open("progress") as db:          # creates progress.db (or several files)
    db["asha"] = {"xp": 120, "badges": ["first-run"]}
    db["ravi"] = {"xp": 40, "badges": []}

with shelve.open("progress") as db:
    print(sorted(db.keys()), db["asha"]["xp"])
    user = db["ravi"]
    user["xp"] += 10
    db["ravi"] = user                        # assign back to save the change` },
        {
          exercise: {
            task: { en: 'Write `to_json(obj)` that returns `json.dumps` of `obj`, converting any `date` to its ISO string (`"2026-01-26"`) and any `set` to a sorted list.', hi: '`to_json(obj)` likho jo `obj` ka `json.dumps` lautaye, har `date` ko ISO string (`"2026-01-26"`) aur har `set` ko sorted list mein badal kar.' },
            starter: 'import json\nfrom datetime import date\n\ndef to_json(obj):\n    return json.dumps(obj)\n',
            test: 'from datetime import date\nimport json\nout = to_json({"d": date(2026, 1, 26), "s": {3, 1, 2}, "n": 5})\nassert json.loads(out) == {"d": "2026-01-26", "s": [1, 2, 3], "n": 5}',
            solution: 'import json\nfrom datetime import date\n\ndef to_json(obj):\n    def convert(x):\n        if isinstance(x, date):\n            return x.isoformat()\n        if isinstance(x, set):\n            return sorted(x)\n        raise TypeError(type(x).__name__)\n    return json.dumps(obj, default=convert)',
          },
        },
      ],
    },
    {
      id: 'csv-zip-gzip',
      title: { en: 'CSV files, ZIP archives and gzip', hi: 'CSV files, ZIP archives aur gzip' },
      blocks: [
        { en: `**csv** reads and writes comma-separated tables safely (it handles quotes and commas inside values for you):
- \`csv.reader(f)\` gives each row as a list; \`csv.DictReader(f)\` gives dicts keyed by the header row.
- \`csv.writer(f).writerow(list)\` / \`writerows(rows)\`; \`csv.DictWriter(f, fieldnames=…)\` with \`writeheader()\`.
- Open CSV files with \`newline=""\`; use \`delimiter=";"\` or \`"\\t"\` for other separators.
- Every value comes back as **text**: convert numbers yourself (\`int(row["marks"])\`).
- \`io.StringIO\` lets the csv module read from or write to a string, handy for tests and web responses.

**zipfile** creates and reads \`.zip\` archives: \`ZipFile(path, "w", ZIP_DEFLATED)\`, \`.write(file)\`, \`.writestr(name, data)\`, \`.namelist()\`, \`.read(name)\`, \`.extractall(folder)\`.

**gzip** compresses a single file or stream: \`gzip.open("log.txt.gz", "wt")\` writes compressed text; \`gzip.compress(bytes)\` / \`decompress\`. (\`tarfile\` bundles many files into \`.tar.gz\`.)`,
          hi: `**csv** comma se alag tables ko surakshit padhta-likhta hai (values ke andar quotes aur commas khud sambhalta hai):
- \`csv.reader(f)\` har row list ki tarah deta hai; \`csv.DictReader(f)\` header row ki keys wali dicts.
- \`csv.writer(f).writerow(list)\` / \`writerows(rows)\`; \`fieldnames=…\` aur \`writeheader()\` ke saath \`csv.DictWriter(f, …)\`.
- CSV files \`newline=""\` ke saath kholo; doosre separators ke liye \`delimiter=";"\` ya \`"\\t"\`.
- Har value **text** ki tarah wapas aati hai: numbers khud badlo (\`int(row["marks"])\`).
- \`io.StringIO\` csv module ko string se padhne ya likhne deta hai, tests aur web responses ke liye kaam ka.

**zipfile** \`.zip\` archives banata aur padhta hai: \`ZipFile(path, "w", ZIP_DEFLATED)\`, \`.write(file)\`, \`.writestr(name, data)\`, \`.namelist()\`, \`.read(name)\`, \`.extractall(folder)\`.

**gzip** ek file ya stream compress karta hai: \`gzip.open("log.txt.gz", "wt")\` compressed text likhta hai; \`gzip.compress(bytes)\` / \`decompress\`. (\`tarfile\` kai files ko \`.tar.gz\` mein bandhta hai.)` },
        { code: c`import csv, io, zipfile, gzip, os, tempfile

rows = [
    {"name": "Asha", "city": "New Delhi", "marks": 91},
    {"name": "Ravi, Jr.", "city": "Pune", "marks": 85},     # a comma inside a value
    {"name": 'Zoya "Z"', "city": "Kochi", "marks": 78},     # quotes inside a value
]
folder = tempfile.mkdtemp()
path = os.path.join(folder, "marks.csv")
with open(path, "w", newline="", encoding="utf-8") as f:
    w = csv.DictWriter(f, fieldnames=["name", "city", "marks"])
    w.writeheader()
    w.writerows(rows)
print(open(path, encoding="utf-8").read())

with open(path, newline="", encoding="utf-8") as f:
    for row in csv.DictReader(f):
        print(row["name"], "→", int(row["marks"]) + 5)

text = "item;qty;price\npen;3;10\nbook;1;250\n"
reader = csv.reader(io.StringIO(text), delimiter=";")
header = next(reader)
print(header, sum(int(q) * int(p) for _, q, p in reader))

out = io.StringIO()
csv.writer(out).writerows([["x", "y"], [1, 2], [3, 4]])
print(repr(out.getvalue()))

zpath = os.path.join(folder, "backup.zip")
with zipfile.ZipFile(zpath, "w", zipfile.ZIP_DEFLATED) as z:
    z.write(path, arcname="marks.csv")
    z.writestr("readme.txt", "Exported from CodeSeekho\n" * 50)
with zipfile.ZipFile(zpath) as z:
    for info in z.infolist():
        print(info.filename, info.file_size, "→", info.compress_size, "bytes")
    print(z.read("readme.txt").decode().splitlines()[0])
    z.extractall(os.path.join(folder, "unzipped"))
print(os.listdir(os.path.join(folder, "unzipped")))

gpath = os.path.join(folder, "log.txt.gz")
with gzip.open(gpath, "wt", encoding="utf-8") as g:
    g.write("INFO started\n" * 1000)
print(os.path.getsize(gpath), "bytes compressed for", len("INFO started\n" * 1000), "bytes of text")
with gzip.open(gpath, "rt", encoding="utf-8") as g:
    print(g.readline().strip())
print(gzip.decompress(gzip.compress(b"hello hello hello")))` },
        {
          exercise: {
            task: { en: 'Write `total_amount(csv_text)` that reads CSV text (with a header row containing an `amount` column) and returns the sum of the amounts as a float.', hi: '`total_amount(csv_text)` likho jo CSV text padhe (header row mein `amount` column ho) aur amounts ka jod float ki tarah lautaye.' },
            starter: 'import csv, io\n\ndef total_amount(csv_text):\n    return 0\n',
            test: 'assert total_amount("id,amount\\n1,10.5\\n2,20\\n3,4.5\\n") == 35.0\nassert total_amount("amount,note\\n100,\\"rent, june\\"\\n") == 100.0\nassert total_amount("amount\\n") == 0',
            solution: 'import csv, io\n\ndef total_amount(csv_text):\n    return sum(float(row["amount"]) for row in csv.DictReader(io.StringIO(csv_text)))',
          },
        },
      ],
    },
    {
      id: 'sqlite-python',
      title: { en: 'Databases from Python: sqlite3 and friends', hi: 'Python se databases: sqlite3 aur saathi' },
      blocks: [
        { en: `Python ships with **sqlite3**, a complete SQL database in a single file (or in memory). Everything from the SQL course works here.

1. \`conn = sqlite3.connect("shop.db")\` (or \`":memory:"\`), then \`cur = conn.cursor()\` (or call \`conn.execute\` directly).
2. \`execute(sql, params)\` with **\`?\` placeholders**, never f-strings: that's what stops SQL injection. \`executemany\` inserts many rows; \`executescript\` runs several statements.
3. Read with \`fetchone()\`, \`fetchall()\`, \`fetchmany(n)\`, or loop over the cursor.
4. \`conn.commit()\` saves changes (\`with conn:\` commits automatically, or rolls back on error).
5. \`conn.row_factory = sqlite3.Row\` lets you read columns by name: \`row["title"]\`.

**Other databases** follow the same pattern (the DB-API): **PostgreSQL** with \`psycopg\`, **MySQL** with \`mysql-connector-python\` or \`PyMySQL\`, **SQL Server** with \`pyodbc\`. Their placeholder is usually \`%s\`. **SQLAlchemy** adds an ORM (tables as classes) on top, and **pandas** reads query results straight into a DataFrame with \`pd.read_sql\`.`,
          hi: `Python ke saath **sqlite3** aata hai, ek file (ya memory) mein poora SQL database. SQL course ka sab kuch yahan chalta hai.

1. \`conn = sqlite3.connect("shop.db")\` (ya \`":memory:"\`), phir \`cur = conn.cursor()\` (ya seedha \`conn.execute\`).
2. \`execute(sql, params)\` **\`?\` placeholders** ke saath, kabhi f-strings nahi: yahi SQL injection rokta hai. \`executemany\` kai rows daalta hai; \`executescript\` kai statements chalata hai.
3. \`fetchone()\`, \`fetchall()\`, \`fetchmany(n)\` se padho, ya cursor par loop karo.
4. \`conn.commit()\` badlaav save karta hai (\`with conn:\` apne aap commit, ya error par rollback karta hai).
5. \`conn.row_factory = sqlite3.Row\` se columns naam se padh sakte ho: \`row["title"]\`.

**Doosre databases** isi pattern par chalte hain (DB-API): **PostgreSQL** \`psycopg\` se, **MySQL** \`mysql-connector-python\` ya \`PyMySQL\` se, **SQL Server** \`pyodbc\` se. Inka placeholder aam taur par \`%s\` hai. **SQLAlchemy** upar ORM (tables classes ki tarah) jodta hai, aur **pandas** \`pd.read_sql\` se query results seedha DataFrame mein padhta hai.` },
        { code: c`import sqlite3

conn = sqlite3.connect(":memory:")
conn.row_factory = sqlite3.Row
conn.executescript("""
    CREATE TABLE books (id INTEGER PRIMARY KEY, title TEXT NOT NULL, author TEXT, price INTEGER);
    CREATE INDEX idx_author ON books(author);
""")
books = [("Malgudi Days", "R. K. Narayan", 250), ("The Blue Umbrella", "Ruskin Bond", 150),
         ("Swami and Friends", "R. K. Narayan", 199), ("Train to Pakistan", "Khushwant Singh", 299)]
with conn:                                            # commits at the end of the block
    conn.executemany("INSERT INTO books (title, author, price) VALUES (?, ?, ?)", books)

author = "R. K. Narayan"                              # imagine this came from a user
for row in conn.execute("SELECT title, price FROM books WHERE author = ? ORDER BY price", (author,)):
    print(row["title"], "₹", row["price"])

cur = conn.execute("SELECT COUNT(*), AVG(price) FROM books")
count, avg = cur.fetchone()
print(f"{count} books, average ₹{avg:.0f}")

with conn:
    conn.execute("UPDATE books SET price = price - 20 WHERE price > ?", (200,))
print([dict(r) for r in conn.execute("SELECT title, price FROM books ORDER BY id").fetchall()])

try:
    with conn:                                        # error → automatic rollback
        conn.execute("INSERT INTO books (title) VALUES (?)", ("Draft",))
        conn.execute("INSERT INTO books (title) VALUES (NULL)")   # NOT NULL fails
except sqlite3.IntegrityError as e:
    print("rolled back:", e)
print("still", conn.execute("SELECT COUNT(*) FROM books").fetchone()[0], "books")

evil = "x' OR '1'='1"
print("safe query finds:", conn.execute("SELECT COUNT(*) FROM books WHERE title = ?", (evil,)).fetchone()[0])
conn.close()` },
        { run: false, code: c`# PostgreSQL
import psycopg
with psycopg.connect("dbname=shop user=app password=secret host=localhost") as conn:
    rows = conn.execute("SELECT name, price FROM products WHERE price < %s", (500,)).fetchall()

# MySQL
import mysql.connector
conn = mysql.connector.connect(host="localhost", user="app", password="secret", database="shop")
cur = conn.cursor(dictionary=True)
cur.execute("SELECT * FROM orders WHERE customer_id = %s", (3,))
print(cur.fetchall()); conn.close()

# SQL Server
import pyodbc
conn = pyodbc.connect("DRIVER={ODBC Driver 18 for SQL Server};SERVER=localhost;DATABASE=shop;UID=app;PWD=secret")

# SQLAlchemy ORM
from sqlalchemy import create_engine, String
from sqlalchemy.orm import DeclarativeBase, Mapped, mapped_column, Session
class Base(DeclarativeBase): pass
class Book(Base):
    __tablename__ = "books"
    id: Mapped[int] = mapped_column(primary_key=True)
    title: Mapped[str] = mapped_column(String(200))
engine = create_engine("sqlite:///shop.db")
Base.metadata.create_all(engine)
with Session(engine) as s:
    s.add(Book(title="Godaan")); s.commit()` },
        {
          exercise: {
            task: { en: 'Create an in-memory table `items (name TEXT, price INTEGER)`, insert the three items with `executemany` and `?` placeholders, then print the name of the cheapest item.', hi: 'Memory mein `items (name TEXT, price INTEGER)` table banao, teen items `executemany` aur `?` placeholders se daalo, phir sabse saste item ka naam print karo.' },
            starter: 'import sqlite3\n\ndata = [("Pen", 20), ("Bag", 899), ("Eraser", 5)]\nconn = sqlite3.connect(":memory:")\n',
            expect: 'Eraser',
            solution: 'import sqlite3\n\ndata = [("Pen", 20), ("Bag", 899), ("Eraser", 5)]\nconn = sqlite3.connect(":memory:")\nconn.execute("CREATE TABLE items (name TEXT, price INTEGER)")\nconn.executemany("INSERT INTO items VALUES (?, ?)", data)\nprint(conn.execute("SELECT name FROM items ORDER BY price LIMIT 1").fetchone()[0])',
          },
        },
      ],
    },
    {
      id: 'xml-html',
      title: { en: 'XML and HTML parsing', hi: 'XML aur HTML parsing' },
      blocks: [
        { en: `**XML** stores data in nested tags with attributes, used by RSS feeds, office files, Android layouts and many older APIs. Python's \`xml.etree.ElementTree\`:
- \`ET.fromstring(text)\` or \`ET.parse(file).getroot()\` gives the root element.
- \`elem.tag\`, \`elem.text\`, \`elem.attrib\` / \`elem.get("id")\`.
- \`find("path")\` (first match), \`findall("path")\`, \`iter("tag")\` (all descendants), \`findtext("tag")\`; paths support \`.//\` and \`[@attr='value']\`.
- Build or change XML with \`ET.Element\`, \`ET.SubElement\`, \`elem.set\`, then \`ET.tostring\` or \`tree.write\`.
- For untrusted XML from the internet, use the \`defusedxml\` package.

**HTML** is messier, so use a forgiving parser. The standard library's \`html.parser.HTMLParser\` calls your methods for each start tag, end tag and piece of text. Most people use **Beautiful Soup** (\`pip install beautifulsoup4\`) for scraping: \`soup.find_all("a")\`, \`soup.select("div.price")\`, \`tag.get_text()\`. Check a site's terms and \`robots.txt\` before scraping it.`,
          hi: `**XML** data ko attributes wale nested tags mein rakhta hai, RSS feeds, office files, Android layouts aur kai purani APIs mein use hota hai. Python ka \`xml.etree.ElementTree\`:
- \`ET.fromstring(text)\` ya \`ET.parse(file).getroot()\` root element deta hai.
- \`elem.tag\`, \`elem.text\`, \`elem.attrib\` / \`elem.get("id")\`.
- \`find("path")\` (pehla match), \`findall("path")\`, \`iter("tag")\` (saare descendants), \`findtext("tag")\`; paths mein \`.//\` aur \`[@attr='value']\` chalte hain.
- \`ET.Element\`, \`ET.SubElement\`, \`elem.set\` se XML banao ya badlo, phir \`ET.tostring\` ya \`tree.write\`.
- Internet ke anjaan XML ke liye \`defusedxml\` package use karo.

**HTML** zyada bikhra hota hai, isliye maaf karne wala parser use karo. Standard library ka \`html.parser.HTMLParser\` har start tag, end tag aur text ke tukde par aapke methods call karta hai. Scraping ke liye zyaadatar log **Beautiful Soup** (\`pip install beautifulsoup4\`) use karte hain: \`soup.find_all("a")\`, \`soup.select("div.price")\`, \`tag.get_text()\`. Kisi site ko scrape karne se pehle uski terms aur \`robots.txt\` dekho.` },
        { code: c`import xml.etree.ElementTree as ET
from html.parser import HTMLParser

xml_text = """
<library city="Varanasi">
  <book id="b1" lang="hi"><title>Godaan</title><author>Premchand</author><price>180</price></book>
  <book id="b2" lang="en"><title>Wings of Fire</title><author>A. P. J. Abdul Kalam</author><price>299</price></book>
  <book id="b3" lang="en"><title>The Guide</title><author>R. K. Narayan</author><price>220</price></book>
</library>"""
root = ET.fromstring(xml_text)
print(root.tag, root.attrib)
for book in root.findall("book"):
    print(book.get("id"), book.findtext("title"), "-", int(book.findtext("price")))
print([t.text for t in root.iter("title")])
print(root.find(".//book[@lang='hi']/title").text)

new = ET.SubElement(root, "book", id="b4", lang="hi")
ET.SubElement(new, "title").text = "Madhushala"
ET.SubElement(new, "price").text = "150"
root.find("book[@id='b2']/price").text = "279"
print(ET.tostring(new, encoding="unicode"))
print(len(root), "books now")

class LinkFinder(HTMLParser):
    def __init__(self):
        super().__init__()
        self.links, self._in_a = [], False
    def handle_starttag(self, tag, attrs):
        if tag == "a":
            self._in_a, self._href = True, dict(attrs).get("href")
    def handle_data(self, data):
        if self._in_a and data.strip():
            self.links.append((data.strip(), self._href))
    def handle_endtag(self, tag):
        if tag == "a":
            self._in_a = False

page = '<p>Read the <a href="/python">Python course</a> or <a href="/sql">SQL<b>!</b></a> <br> unclosed <i>tags'
finder = LinkFinder(); finder.feed(page)
print(finder.links)` },
        { run: false, code: c`# Beautiful Soup + requests (on your computer)
import requests
from bs4 import BeautifulSoup

html = requests.get("https://example.com", timeout=10).text
soup = BeautifulSoup(html, "html.parser")
print(soup.title.get_text())
for link in soup.find_all("a", href=True):
    print(link.get_text(strip=True), link["href"])
prices = [p.get_text() for p in soup.select("div.product span.price")]` },
        {
          exercise: {
            task: { en: 'Write `cheap_titles(xml_text, limit)` that returns the titles of books whose `<price>` is **below** `limit`, in document order.', hi: '`cheap_titles(xml_text, limit)` likho jo un books ke titles lautaye jinka `<price>` `limit` se **kam** hai, document ke order mein.' },
            starter: 'import xml.etree.ElementTree as ET\n\ndef cheap_titles(xml_text, limit):\n    return []\n',
            test: 'x = "<shop><book><title>A</title><price>100</price></book><book><title>B</title><price>400</price></book><book><title>C</title><price>250</price></book></shop>"\nassert cheap_titles(x, 300) == ["A", "C"]\nassert cheap_titles(x, 50) == []',
            solution: 'import xml.etree.ElementTree as ET\n\ndef cheap_titles(xml_text, limit):\n    root = ET.fromstring(xml_text)\n    return [b.findtext("title") for b in root.iter("book") if float(b.findtext("price")) < limit]',
          },
        },
      ],
    },
    {
      id: 'config-text-tools',
      title: { en: 'Config files and text tools: configparser, textwrap, difflib, locale', hi: 'Config files aur text tools: configparser, textwrap, difflib, locale' },
      blocks: [
        { en: `**configparser** reads and writes **INI** files: \`[sections]\` holding \`key = value\` pairs, a common format for app settings. \`config.read_string(text)\` or \`config.read("app.ini")\`; then \`config["database"]["host"]\`, or typed getters \`getint\`, \`getfloat\`, \`getboolean\` (understands yes/no/on/off/true/false) with \`fallback=\`. A \`[DEFAULT]\` section provides values for every section. (Other config formats: JSON, YAML with PyYAML, TOML with the built-in \`tomllib\`.)

**Text tools**
- \`textwrap.fill(text, width=40)\` / \`wrap\`, \`dedent\` (remove common indentation from triple-quoted strings), \`shorten(text, 30)\`, \`indent\`.
- \`difflib.get_close_matches(word, options)\` powers "did you mean…?"; \`SequenceMatcher(None, a, b).ratio()\` measures similarity; \`unified_diff\` shows changes between texts like git.
- \`unicodedata.name("₹")\`, \`normalize("NFC", s)\` for comparing accented text.
- \`string.Template\` for safe user-editable templates (see the formatting lesson).
- **locale** formats numbers, money and dates the local way (\`locale.setlocale(locale.LC_ALL, "en_IN.UTF-8")\`, \`locale.currency(1234567.5, grouping=True)\`), but it depends on the locales installed on the machine. For reliable Indian grouping you can format yourself, as below.`,
          hi: `**configparser** **INI** files padhta-likhta hai: \`key = value\` jode rakhne wale \`[sections]\`, app settings ka aam format. \`config.read_string(text)\` ya \`config.read("app.ini")\`; phir \`config["database"]["host"]\`, ya typed getters \`getint\`, \`getfloat\`, \`getboolean\` (yes/no/on/off/true/false samajhta hai) \`fallback=\` ke saath. \`[DEFAULT]\` section har section ke liye values deta hai. (Doosre config formats: JSON, PyYAML se YAML, built-in \`tomllib\` se TOML.)

**Text tools**
- \`textwrap.fill(text, width=40)\` / \`wrap\`, \`dedent\` (triple-quoted strings se common indentation hatao), \`shorten(text, 30)\`, \`indent\`.
- \`difflib.get_close_matches(word, options)\` "kya aapka matlab…?" chalata hai; \`SequenceMatcher(None, a, b).ratio()\` milaap naapta hai; \`unified_diff\` git ki tarah do texts ke badlaav dikhata hai.
- \`unicodedata.name("₹")\`, accented text compare karne ke liye \`normalize("NFC", s)\`.
- User ke badalne layak surakshit templates ke liye \`string.Template\` (formatting lesson dekho).
- **locale** numbers, paisa aur dates ko local tareeke se format karta hai (\`locale.setlocale(locale.LC_ALL, "en_IN.UTF-8")\`, \`locale.currency(1234567.5, grouping=True)\`), lekin machine par install locales par nirbhar hai. Bharosemand Indian grouping ke liye khud format kar sakte ho, jaisa neeche.` },
        { code: c`import configparser, textwrap, difflib, unicodedata

ini = """
[DEFAULT]
timeout = 30

[database]
host = localhost
port = 5432
debug = yes

[app]
name = CodeSeekho
max_users = 1000
"""
config = configparser.ConfigParser()
config.read_string(ini)
db = config["database"]
print(config.sections(), db["host"], db.getint("port"), db.getboolean("debug"), db.getint("timeout"))
print(config.get("app", "theme", fallback="light"), config["app"].getint("max_users") + 1)
config["app"]["theme"] = "dark"

text = "Python is a friendly language used for websites, data science, automation, AI and much more, by beginners and experts alike."
print(textwrap.fill(text, width=40))
print(textwrap.shorten(text, width=45, placeholder=" …"))
code = """
    def hello():
        print("hi")
"""
print(textwrap.dedent(code).strip())
print(textwrap.indent("line one\nline two", "> "))

commands = ["install", "uninstall", "list", "freeze", "show"]
print(difflib.get_close_matches("instal", commands), difflib.get_close_matches("frez", commands))
print(round(difflib.SequenceMatcher(None, "colour", "color").ratio(), 2))
print("".join(difflib.unified_diff(["a\n", "b\n", "c\n"], ["a\n", "B\n", "c\n", "d\n"], "old.txt", "new.txt")))

print(unicodedata.name("₹"), unicodedata.name("अ"), unicodedata.category("9"))

def indian_format(n):
    whole, _, frac = f"{n:.2f}".partition(".")
    head, tail = whole[:-3], whole[-3:]
    groups = []
    while len(head) > 2:
        groups.insert(0, head[-2:]); head = head[:-2]
    if head: groups.insert(0, head)
    return "₹" + ",".join(groups + [tail]) + "." + frac
print(indian_format(1234567.5), indian_format(999), indian_format(10_00_00_000))` },
        {
          exercise: {
            task: { en: 'Write `db_settings(ini_text)` that reads INI text with `configparser` and returns a dict `{"host": str, "port": int, "ssl": bool}` from the `[database]` section; `ssl` defaults to `False` when missing.', hi: '`db_settings(ini_text)` likho jo `configparser` se INI text padhe aur `[database]` section se dict `{"host": str, "port": int, "ssl": bool}` lautaye; `ssl` na ho to default `False`.' },
            starter: 'import configparser\n\ndef db_settings(ini_text):\n    return {}\n',
            test: 'assert db_settings("[database]\\nhost = db.local\\nport = 3306\\nssl = on\\n") == {"host": "db.local", "port": 3306, "ssl": True}\nassert db_settings("[database]\\nhost=x\\nport=1\\n") == {"host": "x", "port": 1, "ssl": False}',
            solution: 'import configparser\n\ndef db_settings(ini_text):\n    cfg = configparser.ConfigParser()\n    cfg.read_string(ini_text)\n    db = cfg["database"]\n    return {"host": db["host"], "port": db.getint("port"), "ssl": db.getboolean("ssl", fallback=False)}',
          },
        },
      ],
    },
    {
      id: 'numbers-stats',
      title: { en: 'Maths in depth: math, cmath, decimal, fractions, statistics, random', hi: 'Ganit gehraai se: math, cmath, decimal, fractions, statistics, random' },
      blocks: [
        { en: `| Module | Highlights |
|---|---|
| \`math\` | \`floor\`, \`ceil\`, \`trunc\`, \`sqrt\`, \`isqrt\`, \`pow\`, \`exp\`, \`log(x, base)\`, \`log10\`, \`sin\`/\`cos\` (radians; \`radians()\`, \`degrees()\`), \`hypot\`, \`gcd\`, \`lcm\`, \`factorial\`, \`comb\`, \`perm\`, \`prod\`, \`fsum\` (accurate float sums), \`isclose\`, \`pi\`, \`tau\`, \`e\`, \`inf\` |
| \`cmath\` | the same for complex numbers: \`cmath.sqrt(-1)\` → \`1j\`, \`polar\`, \`rect\`, \`phase\` |
| \`decimal\` | exact decimal arithmetic for **money**: \`Decimal("0.10")\` (create from strings!), set precision, round with \`quantize(Decimal("0.01"), ROUND_HALF_UP)\` |
| \`fractions\` | exact fractions: \`Fraction(1, 3) + Fraction(1, 6)\` → \`1/2\` |
| \`statistics\` | \`mean\`, \`median\`, \`mode\`, \`multimode\`, \`stdev\`, \`pstdev\`, \`variance\`, \`quantiles\`, \`correlation\`, \`linear_regression\` |
| \`random\` | \`random()\`, \`randint\`, \`uniform\`, \`choice\`, \`choices(weights=…)\`, \`sample\`, \`shuffle\`, \`gauss\`; \`seed(42)\` makes results repeatable. Use \`secrets\` for anything security-related |`,
          hi: `| Module | Khaas cheezein |
|---|---|
| \`math\` | \`floor\`, \`ceil\`, \`trunc\`, \`sqrt\`, \`isqrt\`, \`pow\`, \`exp\`, \`log(x, base)\`, \`log10\`, \`sin\`/\`cos\` (radians; \`radians()\`, \`degrees()\`), \`hypot\`, \`gcd\`, \`lcm\`, \`factorial\`, \`comb\`, \`perm\`, \`prod\`, \`fsum\` (sahi float jod), \`isclose\`, \`pi\`, \`tau\`, \`e\`, \`inf\` |
| \`cmath\` | complex numbers ke liye yahi: \`cmath.sqrt(-1)\` → \`1j\`, \`polar\`, \`rect\`, \`phase\` |
| \`decimal\` | **paison** ke liye bilkul sahi decimal ganit: \`Decimal("0.10")\` (strings se banao!), precision set karo, \`quantize(Decimal("0.01"), ROUND_HALF_UP)\` se round |
| \`fractions\` | bilkul sahi bhinn: \`Fraction(1, 3) + Fraction(1, 6)\` → \`1/2\` |
| \`statistics\` | \`mean\`, \`median\`, \`mode\`, \`multimode\`, \`stdev\`, \`pstdev\`, \`variance\`, \`quantiles\`, \`correlation\`, \`linear_regression\` |
| \`random\` | \`random()\`, \`randint\`, \`uniform\`, \`choice\`, \`choices(weights=…)\`, \`sample\`, \`shuffle\`, \`gauss\`; \`seed(42)\` results dohrane layak banata hai. Security ke kaam ke liye \`secrets\` |` },
        { code: c`import math, cmath, random, statistics
from decimal import Decimal, ROUND_HALF_UP, getcontext
from fractions import Fraction

print(math.floor(-2.5), math.ceil(-2.5), math.trunc(-2.5), math.isqrt(99), math.sqrt(2))
print(math.gcd(84, 36), math.lcm(4, 6), math.factorial(10), math.comb(5, 2), math.perm(5, 2), math.prod([2, 3, 4]))
print(math.log(1000, 10), math.log2(1024), math.exp(1) == math.e, round(math.sin(math.radians(30)), 3), math.degrees(math.pi))
print(sum([0.1] * 10), math.fsum([0.1] * 10), math.isclose(sum([0.1] * 10), 1.0), math.hypot(3, 4))

print(cmath.sqrt(-4), abs(3 + 4j), cmath.polar(1j), cmath.rect(2, math.pi / 2))

print(0.1 + 0.2, Decimal("0.1") + Decimal("0.2"), Decimal(0.1))       # never Decimal(float)
price = Decimal("199.99") * 3 * Decimal("1.18")
print(price, price.quantize(Decimal("0.01"), rounding=ROUND_HALF_UP))
getcontext().prec = 50
print(Decimal(1) / Decimal(7))
getcontext().prec = 28

print(Fraction(1, 3) + Fraction(1, 6), Fraction("0.75"), Fraction(3, 4) * 2, float(Fraction(22, 7)))

marks = [72, 88, 95, 64, 88, 79, 91]
print(statistics.mean(marks), statistics.median(marks), statistics.mode(marks), round(statistics.stdev(marks), 2))
print(statistics.quantiles(marks, n=4), statistics.multimode([1, 1, 2, 2, 3]))
hours, scores = [1, 2, 3, 4, 5], [52, 60, 67, 75, 84]
fit = statistics.linear_regression(hours, scores)
print(f"score ≈ {fit.slope:.1f} × hours + {fit.intercept:.1f}; r = {statistics.correlation(hours, scores):.3f}")

random.seed(7)                                  # same "random" results every run
print(random.randint(1, 6), round(random.uniform(1, 2), 3), random.choice(["chai", "coffee"]))
print(random.choices(["win", "lose"], weights=[1, 9], k=5), random.sample(range(1, 50), 6))
deck = list("AKQJ"); random.shuffle(deck); print(deck, round(random.gauss(170, 8), 1))` },
        {
          exercise: {
            task: { en: 'Write `split_bill(total, people)` using `Decimal` that returns a list of shares rounded down to paise, with any leftover paise added to the **first** person, so the shares add up **exactly** to the total. `split_bill("100", 3)` → `[Decimal("33.34"), Decimal("33.33"), Decimal("33.33")]`.', hi: '`Decimal` se `split_bill(total, people)` likho jo paise tak neeche round kiye hisson ki list lautaye, aur bache hue paise **pehle** vyakti mein jode, taaki hisse milkar **bilkul** total banein. `split_bill("100", 3)` → `[Decimal("33.34"), Decimal("33.33"), Decimal("33.33")]`.' },
            starter: 'from decimal import Decimal\n\ndef split_bill(total, people):\n    share = Decimal(total) / people\n    return [share] * people\n',
            test: 'from decimal import Decimal\nassert split_bill("100", 3) == [Decimal("33.34"), Decimal("33.33"), Decimal("33.33")]\nfor t, p in [("999.99", 7), ("10", 4), ("0.05", 2)]:\n    s = split_bill(t, p)\n    assert sum(s) == Decimal(t) and len(s) == p and all(x == x.quantize(Decimal("0.01")) for x in s)',
            solution: 'from decimal import Decimal, ROUND_DOWN\n\ndef split_bill(total, people):\n    total = Decimal(total)\n    share = (total / people).quantize(Decimal("0.01"), rounding=ROUND_DOWN)\n    shares = [share] * people\n    shares[0] += total - share * people\n    return shares',
          },
        },
      ],
    },
  ],
};

export const pyEcosystem = {
  title: { en: 'Concurrency, the internet and the Python ecosystem', hi: 'Concurrency, internet aur Python ecosystem' },
  lessons: [
    {
      id: 'asyncio',
      title: { en: 'asyncio: async and await', hi: 'asyncio: async aur await' },
      blocks: [
        { en: `Most programs spend time **waiting**: for a web page, a database, a file. **asyncio** lets one thread juggle thousands of such waits: while one task waits, others run.

- \`async def fetch(): …\` defines a **coroutine function**. Calling it doesn't run it; it returns a coroutine object.
- \`await something\` pauses this coroutine until \`something\` finishes, letting others run meanwhile. Only usable inside \`async def\`.
- \`asyncio.run(main())\` starts the **event loop** and runs \`main\` to completion: the entry point of an async program.
- \`asyncio.gather(a(), b(), c())\` runs coroutines **concurrently** and returns all results; \`asyncio.create_task(coro)\` starts one in the background.
- \`asyncio.sleep(1)\` waits without blocking (never use \`time.sleep\` inside async code); \`asyncio.wait_for(coro, timeout=5)\` adds a timeout; \`asyncio.Queue\` passes work between tasks.
- Use async libraries for I/O: \`aiohttp\` or \`httpx\` (web), \`asyncpg\` (PostgreSQL). Async helps with waiting, **not** with heavy calculations (use processes for those).

Full asyncio programs need a real event loop, so the first example below is for your computer. The second one runs here and shows what \`await\` does under the hood.`,
          hi: `Zyaadatar programs **intezaar** mein samay bitate hain: web page, database, file ka. **asyncio** ek thread ko hazaaron aise intezaar sambhalne deta hai: jab ek task ruka hai, baaki chalte hain.

- \`async def fetch(): …\` **coroutine function** banata hai. Call karne se ye chalta nahi; coroutine object lautata hai.
- \`await something\` is coroutine ko \`something\` khatam hone tak rokta hai, beech mein doosron ko chalne deta hai. Sirf \`async def\` ke andar.
- \`asyncio.run(main())\` **event loop** shuru karke \`main\` ko poora chalata hai: async program ka entry point.
- \`asyncio.gather(a(), b(), c())\` coroutines ko **saath-saath** chalata hai aur saare results lautata hai; \`asyncio.create_task(coro)\` ek ko background mein shuru karta hai.
- \`asyncio.sleep(1)\` bina roke intezaar karta hai (async code mein \`time.sleep\` kabhi nahi); \`asyncio.wait_for(coro, timeout=5)\` timeout jodta hai; \`asyncio.Queue\` tasks ke beech kaam pahunchata hai.
- I/O ke liye async libraries: \`aiohttp\` ya \`httpx\` (web), \`asyncpg\` (PostgreSQL). Async intezaar mein madad karta hai, bhaari calculations mein **nahi** (unke liye processes).

Poore asyncio programs ko asli event loop chahiye, isliye neeche pehla example aapke computer ke liye hai. Doosra yahin chalta hai aur dikhata hai ki \`await\` andar se kya karta hai.` },
        { run: false, code: c`import asyncio, time

async def download(name, seconds):
    print(f"start {name}")
    await asyncio.sleep(seconds)              # waiting, but others can run
    print(f"done  {name}")
    return f"{name} ({seconds}s)"

async def main():
    t = time.perf_counter()
    results = await asyncio.gather(download("notes.pdf", 2), download("video.mp4", 3), download("quiz.json", 1))
    print(results, f"total {time.perf_counter() - t:.1f}s")   # about 3s, not 6s

    try:
        await asyncio.wait_for(download("huge.zip", 10), timeout=2)
    except TimeoutError:
        print("gave up after 2 seconds")

    queue = asyncio.Queue()
    async def worker(n):
        while True:
            job = await queue.get()
            await asyncio.sleep(0.1)
            print(f"worker {n} finished {job}")
            queue.task_done()
    workers = [asyncio.create_task(worker(i)) for i in range(3)]
    for job in range(6):
        queue.put_nowait(f"job-{job}")
    await queue.join()
    for w in workers:
        w.cancel()

asyncio.run(main())

# Real web requests concurrently with httpx
import httpx
async def fetch_all(urls):
    async with httpx.AsyncClient(timeout=10) as client:
        responses = await asyncio.gather(*(client.get(u) for u in urls))
        return [r.status_code for r in responses]` },
        { code: c`# What await really does: a coroutine is a pausable function.
# We drive several of them by hand with a tiny round-robin "event loop".
import types

@types.coroutine
def pause():
    yield "paused"                         # hands control back to our loop

async def task(name, steps):
    for i in range(1, steps + 1):
        print(f"{name}: step {i}")
        await pause()                      # like await asyncio.sleep(0)
    return f"{name} finished"

async def answer():
    return 42

coro = answer()
print(type(coro).__name__)
try:
    coro.send(None)                        # start it
except StopIteration as done:
    print("result:", done.value)

def run_all(*coros):                       # our mini event loop
    queue, results = list(coros), []
    while queue:
        c = queue.pop(0)
        try:
            c.send(None)                   # run until the next await
            queue.append(c)                # not done: back of the line
        except StopIteration as done:
            results.append(done.value)
    return results

print(run_all(task("A", 3), task("B", 2), task("C", 1)))` },
        {
          exercise: {
            task: { en: 'Write `async def add(a, b)` that returns `a + b`, and a function `run(coro)` that drives a coroutine to the end with `send(None)` and returns its result (catch `StopIteration`).', hi: '`async def add(a, b)` likho jo `a + b` lautaye, aur function `run(coro)` jo coroutine ko `send(None)` se ant tak chalaye aur uska result lautaye (`StopIteration` pakdo).' },
            starter: 'async def add(a, b):\n    pass\n\ndef run(coro):\n    pass\n',
            test: 'import inspect\nassert inspect.iscoroutinefunction(add)\nassert run(add(2, 3)) == 5\nassert run(add("a", "b")) == "ab"',
            solution: 'async def add(a, b):\n    return a + b\n\ndef run(coro):\n    try:\n        while True:\n            coro.send(None)\n    except StopIteration as done:\n        return done.value',
          },
        },
      ],
    },
    {
      id: 'threads-processes',
      title: { en: 'Threads, processes, the GIL and queues', hi: 'Threads, processes, GIL aur queues' },
      blocks: [
        { en: `**Concurrency options in Python**

| Tool | Runs | Best for |
|---|---|---|
| \`asyncio\` | many tasks in one thread, switching at \`await\` | lots of network waiting (thousands of connections) |
| \`threading\` / \`ThreadPoolExecutor\` | several threads in one process | I/O-bound work with ordinary (blocking) libraries: downloads, files, databases |
| \`multiprocessing\` / \`ProcessPoolExecutor\` | separate processes, each with its own Python | **CPU-bound** work: number crunching, image processing |

**The GIL** (Global Interpreter Lock): in standard CPython only one thread executes Python bytecode at a time. Threads still help when they spend time waiting (the GIL is released during I/O), but they don't speed up pure-Python calculations. Processes sidestep the GIL because each has its own interpreter. (Python 3.13 offers an experimental "free-threaded" build without the GIL; libraries like NumPy also release it during heavy C work.)

**Shared data**: threads share memory, so two threads updating the same variable can collide (a **race condition**). Protect shared state with a \`threading.Lock\`, or better, pass data through a thread-safe **\`queue.Queue\`**. Processes don't share memory; they communicate through queues and pipes.

\`concurrent.futures\` gives one simple API for both: \`with ThreadPoolExecutor(8) as ex: results = list(ex.map(fn, items))\`.

The browser can't start threads or processes, so these examples are for your computer; the queue demo runs here.`,
          hi: `**Python mein concurrency ke vikalp**

| Tool | Kaise chalta hai | Kiske liye best |
|---|---|---|
| \`asyncio\` | ek thread mein kai tasks, \`await\` par badalte hain | bahut saara network intezaar (hazaaron connections) |
| \`threading\` / \`ThreadPoolExecutor\` | ek process mein kai threads | aam (blocking) libraries ke saath I/O-bound kaam: downloads, files, databases |
| \`multiprocessing\` / \`ProcessPoolExecutor\` | alag processes, har ek ka apna Python | **CPU-bound** kaam: number crunching, image processing |

**GIL** (Global Interpreter Lock): standard CPython mein ek samay par sirf ek thread Python bytecode chalata hai. Threads tab bhi madad karte hain jab wo intezaar karte hain (I/O ke dauran GIL chhoot jaata hai), lekin pure-Python calculations tez nahi karte. Processes GIL se bach jaate hain kyunki har ek ka apna interpreter hai. (Python 3.13 bina GIL ka experimental "free-threaded" build deta hai; NumPy jaisi libraries bhaari C kaam ke dauran GIL chhod deti hain.)

**Shared data**: threads memory share karte hain, isliye ek hi variable update karte do threads takra sakte hain (**race condition**). Shared state ko \`threading.Lock\` se bachao, ya behtar, data thread-safe **\`queue.Queue\`** se pahunchao. Processes memory share nahi karte; queues aur pipes se baat karte hain.

\`concurrent.futures\` dono ke liye ek saral API deta hai: \`with ThreadPoolExecutor(8) as ex: results = list(ex.map(fn, items))\`.

Browser threads ya processes shuru nahi kar sakta, isliye ye examples aapke computer ke liye hain; queue demo yahan chalta hai.` },
        { run: false, code: c`import threading, time, requests
from concurrent.futures import ThreadPoolExecutor, ProcessPoolExecutor, as_completed
from multiprocessing import Pool

# 1. Threads for I/O: download pages at the same time
def fetch(url):
    return url, requests.get(url, timeout=10).status_code
urls = ["https://example.com", "https://python.org", "https://wikipedia.org"]
with ThreadPoolExecutor(max_workers=8) as ex:
    futures = [ex.submit(fetch, u) for u in urls]
    for f in as_completed(futures):
        print(f.result())

# 2. A race condition and its fix
counter = 0
lock = threading.Lock()
def add_many():
    global counter
    for _ in range(100_000):
        with lock:                    # remove the lock and the total may come out wrong
            counter += 1
threads = [threading.Thread(target=add_many) for _ in range(4)]
for t in threads: t.start()
for t in threads: t.join()
print(counter)                        # 400000

# 3. Processes for CPU-heavy work (guard required on Windows/macOS)
def count_primes(limit):
    return sum(all(n % d for d in range(2, int(n ** 0.5) + 1)) for n in range(2, limit))
if __name__ == "__main__":
    t = time.perf_counter()
    with ProcessPoolExecutor() as ex:
        print(list(ex.map(count_primes, [200_000] * 4)), f"{time.perf_counter() - t:.1f}s")
    with Pool(4) as pool:
        print(pool.map(count_primes, [50_000, 60_000]))

# 4. A daemon thread working through a queue
import queue
jobs = queue.Queue()
def worker():
    while True:
        item = jobs.get()
        print("processing", item)
        jobs.task_done()
threading.Thread(target=worker, daemon=True).start()
for i in range(5): jobs.put(i)
jobs.join()` },
        { code: c`import queue

q = queue.Queue()                # first in, first out
for job in ["resize photo", "send email", "backup"]:
    q.put(job)
while not q.empty():
    print("FIFO:", q.get())

stack = queue.LifoQueue()        # last in, first out
for page in ["home", "courses", "python"]:
    stack.put(page)
print("Back button goes to:", stack.get())

urgent = queue.PriorityQueue()   # smallest priority number first
urgent.put((3, "update docs"))
urgent.put((1, "server down!"))
urgent.put((2, "fix login bug"))
while not urgent.empty():
    priority, task = urgent.get()
    print(priority, task)

small = queue.Queue(maxsize=2)
small.put("a"); small.put("b")
try:
    small.put("c", block=False)
except queue.Full:
    print("queue full: producers must wait")` },
        {
          exercise: {
            task: { en: 'Write `order_jobs(jobs)` where `jobs` is a list of `(priority, name)` pairs. Use `queue.PriorityQueue` and return the names in priority order (smallest number first).', hi: '`order_jobs(jobs)` likho jahan `jobs` `(priority, name)` jodon ki list hai. `queue.PriorityQueue` use karo aur naam priority ke order mein lautao (sabse chhota number pehle).' },
            starter: 'import queue\n\ndef order_jobs(jobs):\n    return [name for _, name in jobs]\n',
            test: 'assert order_jobs([(3, "c"), (1, "a"), (2, "b")]) == ["a", "b", "c"]\nassert order_jobs([]) == []\nassert order_jobs([(5, "x"), (0, "urgent")]) == ["urgent", "x"]',
            solution: 'import queue\n\ndef order_jobs(jobs):\n    pq = queue.PriorityQueue()\n    for job in jobs:\n        pq.put(job)\n    result = []\n    while not pq.empty():\n        result.append(pq.get()[1])\n    return result',
          },
        },
      ],
    },
    {
      id: 'internet-python',
      title: { en: 'Python on the internet: URLs, requests, sockets, servers, Flask, WSGI', hi: 'Internet par Python: URLs, requests, sockets, servers, Flask, WSGI' },
      blocks: [
        { en: `**Working with URLs** (\`urllib.parse\`, runs anywhere): \`urlparse\`, \`parse_qs\` (query string → dict), \`urlencode\` (dict → query string), \`quote\`/\`unquote\` (escape spaces and special characters), \`urljoin\`.

**Making HTTP requests**: the popular **requests** library (\`pip install requests\`): \`requests.get(url, params=…, timeout=10)\`, \`.status_code\`, \`.json()\`, \`requests.post(url, json=data, headers=…)\`, sessions and authentication. The standard library's \`urllib.request\` works too, with more code.

**Lower level**: **sockets** send raw bytes between machines (\`socket.socket\`, \`bind\`, \`listen\`, \`accept\`, \`connect\`, \`sendall\`, \`recv\`). Everything else (HTTP, email, chat) is built on them.

**Serving**: \`python -m http.server\` serves a folder instantly. Web frameworks: **Flask** (small, flexible), **FastAPI** (fast, async, automatic API docs), **Django** (batteries included). All of them speak **WSGI** (or **ASGI** for async): a WSGI app is just a function \`app(environ, start_response)\` returning the body, which servers like Gunicorn call for every request.

**Live data**: **WebSockets** (\`websockets\` library) keep a two-way connection open; **Server-Sent Events** stream updates one way over plain HTTP. **Message queues** like RabbitMQ (with \`pika\` or \`AMQPStorm\`) pass jobs between services reliably. **SSH** to other machines with \`paramiko\`.`,
          hi: `**URLs ke saath kaam** (\`urllib.parse\`, har jagah chalta hai): \`urlparse\`, \`parse_qs\` (query string → dict), \`urlencode\` (dict → query string), \`quote\`/\`unquote\` (spaces aur special characters escape), \`urljoin\`.

**HTTP requests bhejna**: popular **requests** library (\`pip install requests\`): \`requests.get(url, params=…, timeout=10)\`, \`.status_code\`, \`.json()\`, \`requests.post(url, json=data, headers=…)\`, sessions aur authentication. Standard library ka \`urllib.request\` bhi chalta hai, zyada code ke saath.

**Neeche ka level**: **sockets** machines ke beech kachche bytes bhejte hain (\`socket.socket\`, \`bind\`, \`listen\`, \`accept\`, \`connect\`, \`sendall\`, \`recv\`). Baaki sab (HTTP, email, chat) inhi par bana hai.

**Serve karna**: \`python -m http.server\` turant ek folder serve karta hai. Web frameworks: **Flask** (chhota, lachila), **FastAPI** (tez, async, apne aap API docs), **Django** (sab kuch saath). Sab **WSGI** (ya async ke liye **ASGI**) bolte hain: WSGI app bas ek function \`app(environ, start_response)\` hai jo body lautata hai, jise Gunicorn jaise servers har request par call karte hain.

**Live data**: **WebSockets** (\`websockets\` library) do-taraf connection khula rakhte hain; **Server-Sent Events** saade HTTP par ek-taraf updates bhejte hain. RabbitMQ jaise **message queues** (\`pika\` ya \`AMQPStorm\` se) services ke beech kaam bharose se pahunchate hain. Doosri machines par **SSH** \`paramiko\` se.` },
        { code: c`from urllib.parse import urlparse, parse_qs, urlencode, quote, unquote, urljoin
from http import HTTPStatus
from wsgiref.util import setup_testing_defaults

u = urlparse("https://codeseekho.in:443/search?q=python+loops&page=2&tag=a&tag=b#results")
print(u.scheme, u.hostname, u.port, u.path, u.fragment)
print(parse_qs(u.query))
print(urlencode({"q": "sql joins", "lang": "hi", "page": 1}))
print(quote("नमस्ते duniya/ok"), unquote("%E0%A4%A8%E0%A4%AE"), urljoin("https://a.in/docs/intro.html", "../img/logo.png"))
print(HTTPStatus.NOT_FOUND.value, HTTPStatus(503).phrase)

# A complete WSGI web app is just a function
def app(environ, start_response):
    params = parse_qs(environ.get("QUERY_STRING", ""))
    name = params.get("name", ["world"])[0]
    if environ["PATH_INFO"] != "/hello":
        start_response("404 Not Found", [("Content-Type", "text/plain")])
        return [b"Not found"]
    start_response("200 OK", [("Content-Type", "text/plain; charset=utf-8")])
    return [f"Hello, {name}!".encode()]

def fake_request(path, query=""):                 # what a server like Gunicorn would do
    environ = {"PATH_INFO": path, "QUERY_STRING": query}
    setup_testing_defaults(environ)
    status = []
    body = b"".join(app(environ, lambda s, headers: status.append(s)))
    return status[0], body.decode()

print(fake_request("/hello", "name=Asha"), fake_request("/nope"))` },
        { run: false, code: c`# requests
import requests
r = requests.get("https://api.github.com/users/octocat", timeout=10)
r.raise_for_status()
print(r.status_code, r.json()["name"])
r = requests.post("https://httpbin.org/post", json={"course": "python"}, headers={"Authorization": "Bearer TOKEN"})

# urllib.request (standard library)
from urllib.request import urlopen
import json
with urlopen("https://api.github.com/users/octocat", timeout=10) as resp:
    print(json.load(resp)["public_repos"])

# A TCP echo server and client with sockets
import socket
with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as srv:
    srv.bind(("127.0.0.1", 5000)); srv.listen()
    conn, addr = srv.accept()
    with conn:
        data = conn.recv(1024)
        conn.sendall(b"echo: " + data)
# client (another terminal)
with socket.create_connection(("127.0.0.1", 5000)) as s:
    s.sendall(b"hi"); print(s.recv(1024))

# Flask: a web page and a JSON API
from flask import Flask, jsonify, request, render_template_string
app = Flask(__name__)
@app.get("/")
def home():
    return render_template_string("<h1>Hello {{ name }}</h1>", name=request.args.get("name", "world"))
@app.post("/api/notes")
def add_note():
    note = request.get_json()
    return jsonify(saved=True, note=note), 201
# run with:  flask --app app run --debug

# Server-Sent Events with Flask
from flask import Response
import time
@app.get("/stream")
def stream():
    def events():
        for i in range(5):
            yield f"data: tick {i}\n\n"; time.sleep(1)
    return Response(events(), mimetype="text/event-stream")

# WebSockets
import asyncio, websockets
async def echo(ws):
    async for message in ws:
        await ws.send(f"you said: {message}")
async def main():
    async with websockets.serve(echo, "localhost", 8765):
        await asyncio.Future()
asyncio.run(main())

# RabbitMQ with pika
import pika
conn = pika.BlockingConnection(pika.ConnectionParameters("localhost"))
ch = conn.channel(); ch.queue_declare(queue="emails")
ch.basic_publish(exchange="", routing_key="emails", body="send welcome mail to asha@mail.in")

# SSH with paramiko
import paramiko
ssh = paramiko.SSHClient(); ssh.set_missing_host_key_policy(paramiko.AutoAddPolicy())
ssh.connect("server.example.com", username="deploy", key_filename="~/.ssh/id_ed25519")
_, out, _ = ssh.exec_command("uptime"); print(out.read().decode()); ssh.close()` },
        {
          exercise: {
            task: { en: 'Write a WSGI function `app(environ, start_response)` that responds `200 OK` with the body `Total: <a + b>` using the query parameters `a` and `b` (e.g. `?a=2&b=3` → `Total: 5`).', hi: 'WSGI function `app(environ, start_response)` likho jo query parameters `a` aur `b` se `200 OK` aur body `Total: <a + b>` lautaye (jaise `?a=2&b=3` → `Total: 5`).' },
            starter: 'from urllib.parse import parse_qs\n\ndef app(environ, start_response):\n    start_response("200 OK", [("Content-Type", "text/plain")])\n    return [b"Total: ?"]\n',
            test: 'def call(q):\n    st = []\n    body = b"".join(app({"QUERY_STRING": q, "PATH_INFO": "/"}, lambda s, h: st.append(s)))\n    return st[0], body.decode()\nassert call("a=2&b=3") == ("200 OK", "Total: 5")\nassert call("b=10&a=-4") == ("200 OK", "Total: 6")',
            solution: 'from urllib.parse import parse_qs\n\ndef app(environ, start_response):\n    q = parse_qs(environ.get("QUERY_STRING", ""))\n    total = int(q["a"][0]) + int(q["b"][0])\n    start_response("200 OK", [("Content-Type", "text/plain")])\n    return [f"Total: {total}".encode()]',
          },
        },
      ],
    },
    {
      id: 'modules-packages',
      title: { en: 'Modules, packages, pip, virtual environments and distribution', hi: 'Modules, packages, pip, virtual environments aur distribution' },
      blocks: [
        { en: `**Modules and packages**
- A **module** is one \`.py\` file. A **package** is a folder of modules, traditionally with an \`__init__.py\` (which runs on import and can expose a tidy API).
- Import styles: \`import math\`, \`import numpy as np\`, \`from pathlib import Path\`, \`from . import utils\` (relative, inside a package). Avoid \`from x import *\`.
- Python searches \`sys.path\`: the script's folder, then installed packages. A module runs **once** on first import and is cached in \`sys.modules\` (\`importlib.reload\` re-runs it while experimenting).
- \`if __name__ == "__main__":\` separates "run as a script" from "imported as a module".

**Installing packages** from PyPI with **pip**: \`pip install requests\`, \`pip install "pandas>=2.2"\`, \`pip install -r requirements.txt\`, \`pip list\`, \`pip show\`, \`pip uninstall\`, \`pip freeze > requirements.txt\`.

**Virtual environments** keep each project's packages separate: \`python -m venv .venv\`, then activate (\`source .venv/bin/activate\` on Linux/macOS, \`.venv\\Scripts\\activate\` on Windows) and install inside it. Tools such as \`virtualenv\`, \`virtualenvwrapper\` (\`mkvirtualenv\`, \`workon\`; \`virtualenvwrapper-win\` on Windows), \`pipenv\`, \`poetry\`, \`uv\` and conda build on the same idea.

**Sharing your code**: describe the project in \`pyproject.toml\` (the modern replacement for \`setup.py\`), build with \`python -m build\`, upload to PyPI with \`twine\`. **PyInstaller** bundles a script into a single \`.exe\`/app for people without Python. **Deploying** web apps: a server running Gunicorn/Uvicorn behind Nginx, a container (Docker), or a platform service.`,
          hi: `**Modules aur packages**
- **Module** ek \`.py\` file hai. **Package** modules ka folder hai, paramparik roop se \`__init__.py\` ke saath (jo import par chalta hai aur saaf API dikha sakta hai).
- Import ke tareeke: \`import math\`, \`import numpy as np\`, \`from pathlib import Path\`, \`from . import utils\` (relative, package ke andar). \`from x import *\` se bacho.
- Python \`sys.path\` mein dhundhta hai: script ka folder, phir installed packages. Module pehle import par **ek baar** chalta hai aur \`sys.modules\` mein cache hota hai (experiment karte waqt \`importlib.reload\` dobara chalata hai).
- \`if __name__ == "__main__":\` "script ki tarah chalao" ko "module ki tarah import" se alag karta hai.

**Packages install karna** PyPI se **pip** ke saath: \`pip install requests\`, \`pip install "pandas>=2.2"\`, \`pip install -r requirements.txt\`, \`pip list\`, \`pip show\`, \`pip uninstall\`, \`pip freeze > requirements.txt\`.

**Virtual environments** har project ke packages alag rakhte hain: \`python -m venv .venv\`, phir activate karo (Linux/macOS par \`source .venv/bin/activate\`, Windows par \`.venv\\Scripts\\activate\`) aur andar install karo. \`virtualenv\`, \`virtualenvwrapper\` (\`mkvirtualenv\`, \`workon\`; Windows par \`virtualenvwrapper-win\`), \`pipenv\`, \`poetry\`, \`uv\` aur conda isi idea par bane hain.

**Apna code share karna**: project ko \`pyproject.toml\` mein batao (\`setup.py\` ki jagah naya tareeka), \`python -m build\` se build, \`twine\` se PyPI par upload. **PyInstaller** script ko bina Python wale logon ke liye ek \`.exe\`/app mein bandhta hai. Web apps **deploy** karna: Nginx ke peeche Gunicorn/Uvicorn chalata server, container (Docker), ya platform service.` },
        { code: c`import sys, os, importlib, textwrap, math as m
from pathlib import Path

for name in [m for m in sys.modules if m == "shop" or m.startswith("shop.")]:
    del sys.modules[name]                    # start fresh if you run this example twice
work = Path("mypkg_demo"); (work / "shop").mkdir(parents=True, exist_ok=True)
(work / "shop" / "__init__.py").write_text('from .pricing import with_gst\n__version__ = "1.0.0"\nprint("  (shop package imported)")\n')
(work / "shop" / "pricing.py").write_text(textwrap.dedent('''
    GST = 0.18
    def with_gst(price):
        return round(price * (1 + GST), 2)
    if __name__ == "__main__":
        print("pricing.py was run directly")
'''))
sys.path.insert(0, str(work.resolve()))      # let Python find our package

import shop
from shop.pricing import GST
print(shop.with_gst(100), GST, shop.__version__, shop.pricing.__name__)
import shop                                  # cached: the print above doesn't repeat
print("shop" in sys.modules, m.pi is __import__("math").pi)

(work / "shop" / "pricing.py").write_text("GST = 0.05\ndef with_gst(p): return round(p * 1.05, 2)\n")
importlib.reload(shop.pricing)
print("after reload:", shop.pricing.with_gst(100))
print(sys.path[0].endswith("mypkg_demo"), len(sys.path) > 1)` },
        { run: false, code: c`# Terminal: a project with its own environment
python -m venv .venv
source .venv/bin/activate            # Windows: .venv\Scripts\activate
pip install requests "pandas>=2.2"
pip freeze > requirements.txt
pip install -r requirements.txt      # on another machine
deactivate

# virtualenvwrapper
mkvirtualenv codeseekho && workon codeseekho && rmvirtualenv codeseekho

# pyproject.toml (modern packaging)
[build-system]
requires = ["setuptools>=69", "wheel"]
build-backend = "setuptools.build_meta"

[project]
name = "codeseekho-shop"
version = "1.0.0"
description = "GST helpers"
requires-python = ">=3.10"
dependencies = ["requests>=2.31"]

[project.scripts]
gst = "shop.cli:main"                # installs a "gst" command

# Old-style setup.py (still common)
from setuptools import setup, find_packages
setup(name="codeseekho-shop", version="1.0.0", packages=find_packages(), install_requires=["requests"])

# Build and publish
python -m build
twine upload dist/*

# A single executable
pip install pyinstaller
pyinstaller --onefile --name gst-calculator app.py     # → dist/gst-calculator(.exe)` },
        {
          exercise: {
            task: { en: 'Write a module file `greetings.py` (with `Path.write_text`) containing `def hello(name): return f"Hello, {name}!"`. Make Python able to import it from the current folder, then import it and print `greetings.hello("Asha")`.', hi: '`Path.write_text` se module file `greetings.py` likho jisme `def hello(name): return f"Hello, {name}!"` ho. Python ko current folder se import karne layak banao, phir import karke `greetings.hello("Asha")` print karo.' },
            starter: 'from pathlib import Path\nimport sys\n',
            expect: 'Hello, Asha!',
            solution: 'from pathlib import Path\nimport sys, os\n\nPath("greetings.py").write_text(\'def hello(name):\\n    return f"Hello, {name}!"\\n\')\nsys.path.insert(0, os.getcwd())\nimport greetings\nprint(greetings.hello("Asha"))',
          },
        },
      ],
    },
    {
      id: 'introspection-dynamic',
      title: { en: 'Introspection and dynamic code: dir, inspect, eval/exec, ast, dis, gc', hi: 'Introspection aur dynamic code: dir, inspect, eval/exec, ast, dis, gc' },
      blocks: [
        { en: `Python can look at, and even build, its own code while running.

**Introspection**: \`type\`, \`isinstance\`, \`dir(obj)\` (attribute names), \`vars(obj)\`, \`getattr\`, \`callable\`, \`help(obj)\`, \`id\`; the \`inspect\` module gives a function's \`signature\`, parameters, docstring and members.

**Dynamic code**: \`eval("2 + 3")\` evaluates an expression; \`exec(code_string, namespace)\` runs statements; \`compile()\` turns text into a code object. **Never use them on untrusted input**: \`eval(input())\` lets someone run \`__import__("os").remove(...)\`. To read Python literals safely (numbers, strings, lists, dicts) use **\`ast.literal_eval\`**.

**Abstract syntax trees**: \`ast.parse(code)\` turns source into a tree of nodes that tools (linters, formatters, code analysers) walk with \`ast.NodeVisitor\` or \`ast.walk\`. **Bytecode**: \`dis.dis(func)\` shows the low-level instructions the interpreter runs; \`func.__code__\` holds the compiled code.

**Memory and garbage collection**: CPython frees most objects instantly through **reference counting** (\`sys.getrefcount\`). Objects that point to each other in a loop (cycles) are found by the cyclic **garbage collector** (\`gc.collect()\`). \`weakref\` references don't keep objects alive, useful for caches.`,
          hi: `Python chalte-chalte apna code dekh, aur bana bhi sakta hai.

**Introspection**: \`type\`, \`isinstance\`, \`dir(obj)\` (attribute naam), \`vars(obj)\`, \`getattr\`, \`callable\`, \`help(obj)\`, \`id\`; \`inspect\` module function ka \`signature\`, parameters, docstring aur members deta hai.

**Dynamic code**: \`eval("2 + 3")\` expression ka hisaab lagata hai; \`exec(code_string, namespace)\` statements chalata hai; \`compile()\` text ko code object banata hai. **Anjaan input par kabhi mat use karo**: \`eval(input())\` kisi ko \`__import__("os").remove(...)\` chalane deta hai. Python literals (numbers, strings, lists, dicts) surakshit padhne ke liye **\`ast.literal_eval\`** use karo.

**Abstract syntax trees**: \`ast.parse(code)\` source ko nodes ke ped mein badalta hai jise tools (linters, formatters, code analysers) \`ast.NodeVisitor\` ya \`ast.walk\` se ghoomte hain. **Bytecode**: \`dis.dis(func)\` interpreter ke chalaye neeche ke level ke instructions dikhata hai; \`func.__code__\` compiled code rakhta hai.

**Memory aur garbage collection**: CPython zyaadatar objects ko **reference counting** (\`sys.getrefcount\`) se turant chhod deta hai. Ek doosre ki taraf loop mein ishara karne wale objects (cycles) ko cyclic **garbage collector** (\`gc.collect()\`) dhundhta hai. \`weakref\` references objects ko zinda nahi rakhte, caches ke liye kaam ke.` },
        { code: c`import inspect, ast, dis, gc, sys, weakref

def greet(name: str, times: int = 1, *, loud=False) -> str:
    """Return a greeting."""
    msg = f"Namaste {name}! " * times
    return msg.upper() if loud else msg

print([a for a in dir("abc") if not a.startswith("_")][:8])
sig = inspect.signature(greet)
print(sig, list(sig.parameters), sig.parameters["times"].default, inspect.getdoc(greet))
print(callable(greet), getattr(greet, "__name__"), greet.__code__.co_varnames[:3])

print(eval("2 ** 10 + len('abc')"))
scope = {}
exec("def square(x):\n    return x * x\nresult = square(12)", scope)
print(scope["result"], scope["square"](5))
print(ast.literal_eval("{'city': 'Pune', 'pins': [411001, 411002]}"))
try:
    ast.literal_eval("__import__('os').getcwd()")
except ValueError as e:
    print("literal_eval refused:", type(e).__name__)

tree = ast.parse("total = price * qty + tax(price)\nprint(total)")
print(ast.dump(tree.body[0].value, indent=1)[:180], "…")
calls = [n.func.id for n in ast.walk(tree) if isinstance(n, ast.Call)]
names = sorted({n.id for n in ast.walk(tree) if isinstance(n, ast.Name)})
print("calls:", calls, "| names:", names)

dis.dis(lambda x: x * 2 + 1)

data = [1, 2, 3]
print("refcount:", sys.getrefcount(data))
class Node:
    def __init__(self): self.other = None
a, b = Node(), Node()
a.other, b.other = b, a                     # a reference cycle
del a, b
print("collected objects:", gc.collect() >= 2)
class Big: pass
obj = Big(); ref = weakref.ref(obj)
print(ref() is obj); del obj; print(ref())` },
        {
          exercise: {
            task: { en: 'Write `safe_parse(text)` that returns the Python value written in `text` (numbers, strings, lists, dicts…) using `ast.literal_eval`, and returns `None` instead of raising for anything that isn\'t a plain literal.', hi: '`safe_parse(text)` likho jo `text` mein likhi Python value (numbers, strings, lists, dicts…) `ast.literal_eval` se lautaye, aur jo saada literal nahi uske liye error ki jagah `None` lautaye.' },
            starter: 'def safe_parse(text):\n    return eval(text)\n',
            test: 'assert safe_parse("[1, 2, 3]") == [1, 2, 3]\nassert safe_parse("{\'a\': (1, 2)}") == {"a": (1, 2)}\nassert safe_parse("__import__(\'os\').getcwd()") is None\nassert safe_parse("1 +") is None',
            solution: 'import ast\n\ndef safe_parse(text):\n    try:\n        return ast.literal_eval(text)\n    except (ValueError, SyntaxError):\n        return None',
          },
        },
      ],
    },
    {
      id: 'security-crypto',
      title: { en: 'Security and cryptography: secrets, hmac, password hashing', hi: 'Security aur cryptography: secrets, hmac, password hashing' },
      blocks: [
        { en: `**Randomness for security**: \`random\` is predictable; use **\`secrets\`**: \`token_hex(16)\`, \`token_urlsafe(32)\` (reset links, API keys), \`choice\` for passwords and OTPs, and \`compare_digest(a, b)\` to compare secrets without leaking timing.

**Hashes** (\`hashlib\`: \`sha256\`, \`blake2b\`) give a fixed fingerprint of data: file checksums, cache keys. A plain hash is **not** enough for passwords (attackers try billions per second).

**Passwords**: store a **slow, salted** hash. \`hashlib.pbkdf2_hmac("sha256", password, salt, 600_000)\` or \`hashlib.scrypt\` (built in), or the \`bcrypt\` / \`argon2-cffi\` packages. Use a new random **salt** per user, and compare with \`compare_digest\`.

**HMAC** (\`hmac\`) signs a message with a secret key so the receiver can check it wasn't changed: used for webhooks and signed cookies.

**Encryption** (making data unreadable without a key) needs a real library: \`cryptography\`'s **Fernet** for symmetric encryption, TLS (HTTPS) for data in transit. Base64 is encoding, not encryption.

**Common Python security mistakes**: \`eval\`/\`exec\` on input, \`pickle.loads\` on untrusted data, building SQL with f-strings (use \`?\`/\`%s\` placeholders), \`subprocess(..., shell=True)\` with user input, secrets hard-coded in source (use environment variables), \`yaml.load\` instead of \`yaml.safe_load\`, and disabled TLS checks (\`verify=False\`).`,
          hi: `**Security ke liye randomness**: \`random\` ka andaaza lag sakta hai; **\`secrets\`** use karo: \`token_hex(16)\`, \`token_urlsafe(32)\` (reset links, API keys), passwords aur OTP ke liye \`choice\`, aur timing leak kiye bina secrets compare karne ke liye \`compare_digest(a, b)\`.

**Hashes** (\`hashlib\`: \`sha256\`, \`blake2b\`) data ka fixed fingerprint dete hain: file checksums, cache keys. Passwords ke liye saada hash kaafi **nahi** (attackers second mein arabon try karte hain).

**Passwords**: **dheema, salted** hash rakho. \`hashlib.pbkdf2_hmac("sha256", password, salt, 600_000)\` ya \`hashlib.scrypt\` (built-in), ya \`bcrypt\` / \`argon2-cffi\` packages. Har user ke liye naya random **salt**, aur \`compare_digest\` se compare.

**HMAC** (\`hmac\`) message ko secret key se sign karta hai taaki paane wala check kar sake ki wo badla nahi gaya: webhooks aur signed cookies ke liye.

**Encryption** (bina key ke data na padha ja sake) ke liye asli library chahiye: symmetric encryption ke liye \`cryptography\` ka **Fernet**, raaste ke data ke liye TLS (HTTPS). Base64 encoding hai, encryption nahi.

**Python ki aam security galtiyan**: input par \`eval\`/\`exec\`, anjaan data par \`pickle.loads\`, f-strings se SQL banana (\`?\`/\`%s\` placeholders use karo), user input ke saath \`subprocess(..., shell=True)\`, source mein likhe secrets (environment variables use karo), \`yaml.safe_load\` ki jagah \`yaml.load\`, aur band kiye TLS checks (\`verify=False\`).` },
        { code: c`import secrets, string, hashlib, hmac, os, time

print(secrets.token_hex(8), secrets.token_urlsafe(12))
otp = "".join(secrets.choice(string.digits) for _ in range(6))
alphabet = string.ascii_letters + string.digits + "!@#$%"
password = "".join(secrets.choice(alphabet) for _ in range(14))
print("OTP:", otp, "| password:", password)

print(hashlib.sha256(b"CodeSeekho").hexdigest()[:16], hashlib.blake2b(b"CodeSeekho", digest_size=8).hexdigest())

def hash_password(pw, salt=None, rounds=200_000):
    salt = salt or os.urandom(16)
    return salt, hashlib.pbkdf2_hmac("sha256", pw.encode(), salt, rounds)

def check_password(pw, salt, stored):
    return hmac.compare_digest(hash_password(pw, salt)[1], stored)

t = time.perf_counter()
salt, stored = hash_password("chai@123")
print(f"hashing took {(time.perf_counter() - t) * 1000:.0f} ms (slow on purpose)")
print(check_password("chai@123", salt, stored), check_password("chai@124", salt, stored))
print("same password, different salt → different hash:", hash_password("chai@123")[1] != stored)

key = b"webhook-shared-secret"
body = b'{"order": 501, "status": "paid"}'
signature = hmac.new(key, body, hashlib.sha256).hexdigest()
tampered = b'{"order": 501, "status": "refunded"}'
print("signature ok?", hmac.compare_digest(signature, hmac.new(key, body, hashlib.sha256).hexdigest()),
      "| tampered ok?", hmac.compare_digest(signature, hmac.new(key, tampered, hashlib.sha256).hexdigest()))` },
        { run: false, code: c`# Encryption with the cryptography package
from cryptography.fernet import Fernet
key = Fernet.generate_key()            # keep this secret (environment variable, vault)
f = Fernet(key)
token = f.encrypt(b"Aadhaar: 1234 5678 9012")
print(f.decrypt(token))

# bcrypt for passwords
import bcrypt
hashed = bcrypt.hashpw(b"chai@123", bcrypt.gensalt())
print(bcrypt.checkpw(b"chai@123", hashed))

# Secrets from the environment, never in code
import os
API_KEY = os.environ["GEMINI_API_KEY"]

# Dangerous → safe
subprocess.run(f"ls {user_dir}", shell=True)          # ✗ injection
subprocess.run(["ls", user_dir])                       # ✓
yaml.load(text)                                        # ✗ can build objects
yaml.safe_load(text)                                   # ✓` },
        {
          exercise: {
            task: { en: 'Write `make_hash(password, salt)` returning `hashlib.pbkdf2_hmac("sha256", password.encode(), salt, 100_000)` and `verify(password, salt, stored)` that uses `hmac.compare_digest` to check a password.', hi: '`make_hash(password, salt)` likho jo `hashlib.pbkdf2_hmac("sha256", password.encode(), salt, 100_000)` lautaye, aur `verify(password, salt, stored)` jo password check karne ke liye `hmac.compare_digest` use kare.' },
            starter: 'import hashlib, hmac\n\ndef make_hash(password, salt):\n    return hashlib.sha256(password.encode()).digest()\n\ndef verify(password, salt, stored):\n    return make_hash(password, salt) == stored\n',
            test: 'import hashlib, os, inspect\ns = os.urandom(16)\nh = make_hash("pass123", s)\nassert h == hashlib.pbkdf2_hmac("sha256", b"pass123", s, 100_000)\nassert verify("pass123", s, h) and not verify("pass124", s, h)\nassert "compare_digest" in inspect.getsource(verify)',
            solution: 'import hashlib, hmac\n\ndef make_hash(password, salt):\n    return hashlib.pbkdf2_hmac("sha256", password.encode(), salt, 100_000)\n\ndef verify(password, salt, stored):\n    return hmac.compare_digest(make_hash(password, salt), stored)',
          },
        },
      ],
    },
    {
      id: 'gui-games',
      title: { en: 'Desktop apps and games: tkinter, pygame, kivy, curses, pyautogui', hi: 'Desktop apps aur games: tkinter, pygame, kivy, curses, pyautogui' },
      blocks: [
        { en: `Python can build windows, games and terminal apps. These open real windows on your computer, so they can't run in this browser; read the code, then try them locally (\`pip install pygame kivy pyautogui\`; tkinter and curses come with Python on most systems).

| Library | Builds | Notes |
|---|---|---|
| **tkinter** | simple desktop windows: buttons, entries, lists, canvas | built in; quick tools and school projects |
| **pygame** | 2D games: a loop that handles events, updates, draws ~60 times a second | great for learning game logic |
| **kivy** | touch-friendly apps for desktop, Android and iOS | its own widget system and \`.kv\` layout language |
| **curses** | full-screen text interfaces in the terminal | Linux/macOS (\`windows-curses\` on Windows) |
| **pyautogui** | automates *your* mouse and keyboard, takes screenshots | careful: it really moves the mouse |
| **turtle** | drawing with a moving pen | runs right here: see the turtle lessons |

The professional habit, whatever the UI: keep the **logic** (rules, scores, state) in plain functions you can test, and keep the UI thin. The exercise practises exactly that.`,
          hi: `Python windows, games aur terminal apps bana sakta hai. Ye aapke computer par asli windows kholte hain, isliye is browser mein nahi chal sakte; code padho, phir local try karo (\`pip install pygame kivy pyautogui\`; tkinter aur curses zyaadatar systems par Python ke saath aate hain).

| Library | Kya banati hai | Notes |
|---|---|---|
| **tkinter** | saadi desktop windows: buttons, entries, lists, canvas | built-in; jaldi tools aur school projects |
| **pygame** | 2D games: ek loop jo second mein ~60 baar events sambhale, update kare, draw kare | game logic seekhne ke liye badhiya |
| **kivy** | desktop, Android aur iOS ke liye touch-friendly apps | apna widget system aur \`.kv\` layout language |
| **curses** | terminal mein full-screen text interfaces | Linux/macOS (Windows par \`windows-curses\`) |
| **pyautogui** | *aapka* mouse aur keyboard automate karta hai, screenshots leta hai | dhyaan: sach mein mouse hilata hai |
| **turtle** | chalte pen se drawing | yahin chalta hai: turtle lessons dekho |

UI koi bhi ho, professional aadat: **logic** (niyam, score, state) ko saade functions mein rakho jinhe test kar sako, aur UI patli rakho. Exercise yahi practice karati hai.` },
        { run: false, code: c`# tkinter: a tiny counter app
import tkinter as tk
root = tk.Tk(); root.title("Counter")
count = tk.IntVar(value=0)
tk.Label(root, textvariable=count, font=("Arial", 32)).pack(padx=40, pady=10)
tk.Button(root, text="+1", command=lambda: count.set(count.get() + 1)).pack(side="left", padx=10, pady=10)
tk.Button(root, text="Reset", command=lambda: count.set(0)).pack(side="right", padx=10, pady=10)
name = tk.Entry(root); name.pack()
tk.Button(root, text="Greet", command=lambda: tk.messagebox.showinfo("Hi", f"Namaste {name.get()}")).pack()
root.mainloop()

# pygame: move a ball with the arrow keys
import pygame
pygame.init()
screen = pygame.display.set_mode((480, 320)); clock = pygame.time.Clock()
x, y, running = 240, 160, True
while running:
    for event in pygame.event.get():
        if event.type == pygame.QUIT:
            running = False
    keys = pygame.key.get_pressed()
    x += (keys[pygame.K_RIGHT] - keys[pygame.K_LEFT]) * 4
    y += (keys[pygame.K_DOWN] - keys[pygame.K_UP]) * 4
    screen.fill((20, 20, 30))
    pygame.draw.circle(screen, (255, 160, 10), (x, y), 20)
    pygame.display.flip()
    clock.tick(60)                       # 60 frames per second
pygame.quit()

# kivy: a button app that also runs on Android
from kivy.app import App
from kivy.uix.button import Button
class HelloApp(App):
    def build(self):
        return Button(text="Tap me", on_press=lambda b: setattr(b, "text", "Namaste!"))
HelloApp().run()

# curses: a full-screen terminal app
import curses
def main(stdscr):
    stdscr.addstr(0, 0, "Press any key (q quits)")
    while (key := stdscr.getkey()) != "q":
        stdscr.addstr(2, 0, f"You pressed {key!r}   ")
curses.wrapper(main)

# pyautogui: automate the mouse and keyboard (move the mouse to a corner to abort)
import pyautogui
pyautogui.FAILSAFE = True
print(pyautogui.size(), pyautogui.position())
pyautogui.moveTo(200, 200, duration=0.5)
pyautogui.write("Hello from Python", interval=0.05)
pyautogui.screenshot("screen.png")` },
        { code: c`# Game logic kept separate from any UI: this would power the pygame or tkinter version
GRID = 5

def move(pos, key):
    x, y = pos
    dx, dy = {"up": (0, -1), "down": (0, 1), "left": (-1, 0), "right": (1, 0)}.get(key, (0, 0))
    return (min(max(x + dx, 0), GRID - 1), min(max(y + dy, 0), GRID - 1))

def draw(pos, coin):
    for y in range(GRID):
        print(" ".join("P" if (x, y) == pos else "$" if (x, y) == coin else "." for x in range(GRID)))

pos, coin = (0, 0), (3, 2)
for key in ["right", "right", "down", "right", "down", "up", "down"]:
    pos = move(pos, key)
print("player at", pos, "| got the coin!" if pos == coin else "")
draw(pos, coin)` },
        {
          exercise: {
            task: { en: 'Write the game logic `move(pos, key, size)` for a `size × size` board: keys `"up"`, `"down"`, `"left"`, `"right"` move by one square, the player can\'t leave the board, and any other key leaves the position unchanged.', hi: '`size × size` board ke liye game logic `move(pos, key, size)` likho: keys `"up"`, `"down"`, `"left"`, `"right"` ek khaana chalati hain, player board se bahar nahi ja sakta, aur koi aur key position nahi badalti.' },
            starter: 'def move(pos, key, size):\n    x, y = pos\n    if key == "right":\n        x += 1\n    return (x, y)\n',
            test: 'assert move((0, 0), "right", 3) == (1, 0)\nassert move((0, 0), "left", 3) == (0, 0)\nassert move((2, 2), "down", 3) == (2, 2)\nassert move((1, 1), "up", 3) == (1, 0)\nassert move((1, 1), "jump", 3) == (1, 1)\nassert move((2, 0), "right", 3) == (2, 0)',
            solution: 'def move(pos, key, size):\n    x, y = pos\n    dx, dy = {"up": (0, -1), "down": (0, 1), "left": (-1, 0), "right": (1, 0)}.get(key, (0, 0))\n    x = min(max(x + dx, 0), size - 1)\n    y = min(max(y + dy, 0), size - 1)\n    return (x, y)',
          },
        },
      ],
    },
    {
      id: 'more-libraries',
      title: { en: 'A tour of more libraries: images, graphs, Excel, hardware, C and beyond', hi: 'Aur libraries ka safar: images, graphs, Excel, hardware, C aur aage' },
      blocks: [
        { en: `Python's real power is its ecosystem: over half a million packages on PyPI. Two run right here; the rest are for your computer.

**Run here**
- **Pillow** (\`PIL\`): open, create, resize, crop, rotate, filter and save images; draw text and shapes.
- **NetworkX**: graphs and networks (roads, friendships, dependencies): shortest paths, centrality, connected components. (\`graph-tool\` does similar work in C++ for huge graphs.)

**For your computer**

| Area | Libraries |
|---|---|
| Excel and office files | \`openpyxl\` (xlsx read/write, formulas, styles), \`xlsxwriter\`, \`python-docx\`, \`python-pptx\`, pandas \`read_excel\` |
| Databases | \`psycopg\` (PostgreSQL), \`pyodbc\` (SQL Server), \`py2neo\` / \`neo4j\` (graph database with Cypher queries) |
| Text from images (OCR) | \`pytesseract\` (+ Tesseract), \`easyocr\` |
| Audio | \`pyaudio\` (record/play), \`pydub\` (edit), \`librosa\` (analysis), \`wave\` (built in) |
| Hardware and IoT | \`pyserial\` (USB/serial devices, Arduino), \`RPi.GPIO\` / \`gpiozero\` (Raspberry Pi pins, sensors, LEDs), MicroPython on microcontrollers |
| Science | \`chempy\` (chemistry), \`sympy\` (algebra), \`astropy\`, \`biopython\`; \`arcpy\` for ArcGIS maps |
| Calling C and other languages | \`ctypes\` (call C libraries), C extensions / Cython / pybind11 (fast modules), \`pythonnet\` (.NET/C#), embedding Python in C# with Process or Python.NET |
| Parsing languages | \`ply\` (Python Lex-Yacc), \`lark\` |
| Windows | \`pywin32\` (Windows services, COM, Excel automation) |

**Other Python implementations**: CPython (the standard), **PyPy** (a JIT, often much faster for pure Python), **MicroPython**/CircuitPython (microcontrollers), **Jython** (JVM), **IronPython** (.NET), and **Pyodide** (CPython compiled to WebAssembly: what runs your code on this site!).`,
          hi: `Python ki asli taakat uska ecosystem hai: PyPI par paanch lakh se zyada packages. Do yahin chalte hain; baaki aapke computer ke liye.

**Yahan chalte hain**
- **Pillow** (\`PIL\`): images kholo, banao, resize, crop, rotate, filter aur save karo; text aur shapes banao.
- **NetworkX**: graphs aur networks (sadkein, dostiyan, dependencies): shortest paths, centrality, connected components. (Bahut bade graphs ke liye \`graph-tool\` C++ mein yahi karta hai.)

**Aapke computer ke liye**

| Kshetra | Libraries |
|---|---|
| Excel aur office files | \`openpyxl\` (xlsx padhna/likhna, formulas, styles), \`xlsxwriter\`, \`python-docx\`, \`python-pptx\`, pandas \`read_excel\` |
| Databases | \`psycopg\` (PostgreSQL), \`pyodbc\` (SQL Server), \`py2neo\` / \`neo4j\` (Cypher queries wala graph database) |
| Images se text (OCR) | \`pytesseract\` (+ Tesseract), \`easyocr\` |
| Audio | \`pyaudio\` (record/play), \`pydub\` (edit), \`librosa\` (analysis), \`wave\` (built-in) |
| Hardware aur IoT | \`pyserial\` (USB/serial devices, Arduino), \`RPi.GPIO\` / \`gpiozero\` (Raspberry Pi pins, sensors, LEDs), microcontrollers par MicroPython |
| Science | \`chempy\` (chemistry), \`sympy\` (algebra), \`astropy\`, \`biopython\`; ArcGIS maps ke liye \`arcpy\` |
| C aur doosri languages call karna | \`ctypes\` (C libraries call karo), C extensions / Cython / pybind11 (tez modules), \`pythonnet\` (.NET/C#), C# mein Process ya Python.NET se Python chalana |
| Languages parse karna | \`ply\` (Python Lex-Yacc), \`lark\` |
| Windows | \`pywin32\` (Windows services, COM, Excel automation) |

**Python ke doosre roop**: CPython (standard), **PyPy** (JIT, pure Python ke liye aksar kaafi tez), **MicroPython**/CircuitPython (microcontrollers), **Jython** (JVM), **IronPython** (.NET), aur **Pyodide** (WebAssembly mein compile hua CPython: isi site par aapka code yahi chalata hai!).` },
        { code: c`from PIL import Image, ImageDraw, ImageFilter, ImageOps
import matplotlib.pyplot as plt

img = Image.new("RGB", (320, 180), "#12355B")                # make an image
draw = ImageDraw.Draw(img)
for i in range(6):
    draw.ellipse((20 + i * 45, 50, 70 + i * 45, 100), fill=(255, 140 - i * 20, 30 + i * 35))
draw.rectangle((10, 130, 310, 170), outline="white", width=2)
draw.text((20, 140), "Made with Pillow in your browser", fill="white")

small = img.resize((160, 90))
gray = ImageOps.grayscale(img)
blurred = img.filter(ImageFilter.GaussianBlur(3))
rotated = img.rotate(15, expand=True, fillcolor="white")
print(img.size, img.mode, small.size, gray.mode, img.getpixel((45, 75)))

fig, axes = plt.subplots(1, 4, figsize=(10, 2.2))
for ax, (title, pic) in zip(axes, [("original", img), ("grayscale", gray), ("blur", blurred), ("rotated", rotated)]):
    ax.imshow(pic, cmap="gray" if pic.mode == "L" else None); ax.set_title(title); ax.axis("off")
plt.tight_layout(); plt.show()` },
        { code: c`import networkx as nx

roads = nx.Graph()
roads.add_weighted_edges_from([
    ("Delhi", "Agra", 233), ("Agra", "Lucknow", 335), ("Delhi", "Jaipur", 281),
    ("Jaipur", "Agra", 239), ("Lucknow", "Varanasi", 320), ("Agra", "Gwalior", 120),
    ("Gwalior", "Varanasi", 690),
])
path = nx.shortest_path(roads, "Delhi", "Varanasi", weight="weight")
km = nx.shortest_path_length(roads, "Delhi", "Varanasi", weight="weight")
print(" → ".join(path), f"({km} km)")
print("most connected:", max(roads.degree, key=lambda d: d[1]))
print("centrality:", {c: round(v, 2) for c, v in nx.betweenness_centrality(roads).items() if v > 0})
deps = nx.DiGraph([("app", "pandas"), ("pandas", "numpy"), ("app", "requests"), ("requests", "urllib3")])
print("install order:", list(reversed(list(nx.topological_sort(deps)))))` },
        { run: false, code: c`# Excel with openpyxl
from openpyxl import Workbook, load_workbook
wb = Workbook(); ws = wb.active; ws.title = "Marks"
ws.append(["Name", "Maths", "Science", "Total"])
for i, (n, m, s) in enumerate([("Asha", 91, 88), ("Ravi", 78, 85)], start=2):
    ws.append([n, m, s, f"=B{i}+C{i}"])
wb.save("marks.xlsx")
print(load_workbook("marks.xlsx")["Marks"]["A2"].value)

# Neo4j graph database
from neo4j import GraphDatabase
driver = GraphDatabase.driver("bolt://localhost:7687", auth=("neo4j", "password"))
with driver.session() as s:
    s.run("MERGE (a:Person {name:$a})-[:KNOWS]->(b:Person {name:$b})", a="Asha", b="Ravi")

# OCR
import pytesseract
from PIL import Image
print(pytesseract.image_to_string(Image.open("receipt.jpg"), lang="eng+hin"))

# Serial device (e.g. an Arduino sending sensor readings)
import serial
with serial.Serial("/dev/ttyUSB0", 9600, timeout=1) as port:
    print(port.readline().decode().strip())

# Raspberry Pi: blink an LED on GPIO 17
from gpiozero import LED
from time import sleep
led = LED(17)
for _ in range(5):
    led.on(); sleep(0.5); led.off(); sleep(0.5)

# Record 3 seconds of audio
import pyaudio, wave
pa = pyaudio.PyAudio()
stream = pa.open(format=pyaudio.paInt16, channels=1, rate=16000, input=True, frames_per_buffer=1024)
frames = [stream.read(1024) for _ in range(int(16000 / 1024 * 3))]
with wave.open("note.wav", "wb") as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(16000); w.writeframes(b"".join(frames))

# Call a C function with ctypes
import ctypes, ctypes.util
libc = ctypes.CDLL(ctypes.util.find_library("c"))
print(libc.abs(-42))

# Chemistry with ChemPy
from chempy import balance_stoichiometry
print(balance_stoichiometry({"H2", "O2"}, {"H2O"}))          # 2 H2 + O2 → 2 H2O

# A tiny lexer with PLY (Python Lex-Yacc)
import ply.lex as lex
tokens = ("NUMBER", "PLUS")
t_PLUS = r"\+"
t_ignore = " "
def t_NUMBER(t):
    r"\d+"
    t.value = int(t.value); return t
def t_error(t): t.lexer.skip(1)
lexer = lex.lex(); lexer.input("3 + 4")
print([tok.type for tok in lexer])` },
        {
          exercise: {
            task: { en: 'Using NetworkX, write `fewest_stops(edges, start, end)` that builds an undirected graph from a list of `(a, b)` pairs and returns the shortest path (fewest edges) as a list of nodes.', hi: 'NetworkX se `fewest_stops(edges, start, end)` likho jo `(a, b)` jodon ki list se undirected graph banaye aur sabse chhota raasta (sabse kam edges) nodes ki list ki tarah lautaye.' },
            starter: 'import networkx as nx\n\ndef fewest_stops(edges, start, end):\n    return [start, end]\n',
            test: 'e = [("A", "B"), ("B", "C"), ("C", "D"), ("A", "E"), ("E", "D")]\nassert fewest_stops(e, "A", "D") == ["A", "E", "D"]\nassert fewest_stops(e, "B", "C") == ["B", "C"]',
            solution: 'import networkx as nx\n\ndef fewest_stops(edges, start, end):\n    g = nx.Graph()\n    g.add_edges_from(edges)\n    return nx.shortest_path(g, start, end)',
          },
        },
      ],
    },
  ],
};
