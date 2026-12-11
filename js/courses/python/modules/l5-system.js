// Python › Standard library modules › 5. os, shutil, glob, sys, time, argparse. Original lesson for CodeSeekho.
const c = String.raw;

export default {
  id: 'system-modules',
  title: { en: 'Working with the system: os, shutil, glob, sys, time and argparse', hi: 'System ke saath kaam: os, shutil, glob, sys, time aur argparse' },
  blocks: [
    { en: `Real programs don't only calculate: they create folders, find and move files, read settings, take command-line options and measure time. Python's standard library has a module for each job:

| Module | Use it to… |
|---|---|
| \`os\` / \`os.path\` | work with folders and paths, list files, read **environment variables** |
| \`pathlib\` | the object-oriented way to handle paths (covered in the Files section) |
| \`shutil\` | copy, move and delete files and whole folders |
| \`glob\` | find files by pattern: \`*.csv\`, \`**/*.py\` |
| \`sys\` | command-line arguments, exiting with a code, Python version, import path |
| \`time\` | timestamps, measuring durations, pausing |
| \`argparse\` | build proper command-line tools with \`--options\` and \`--help\` |
| \`subprocess\` | run other programs (git, ffmpeg…) from Python |

Typical uses: a script that organises your Downloads folder, a data pipeline that processes every CSV in a folder, an ML training script started with \`python train.py --epochs 20 --lr 0.001\`, and reading an AI API key from an environment variable instead of writing it in the code.

The examples here run in your browser's own private file system, so they're safe to try.`,
      hi: `Asli programs sirf calculate nahi karte: folders banate hain, files dhoondhte aur hilaate hain, settings padhte hain, command-line options lete hain aur samay naapte hain. Python ki standard library mein har kaam ka module hai:

| Module | Iska use… |
|---|---|
| \`os\` / \`os.path\` | folders aur paths, files ki list, **environment variables** padhna |
| \`pathlib\` | paths sambhalne ka object-oriented tareeka (Files section mein) |
| \`shutil\` | files aur poore folders copy, move aur delete karna |
| \`glob\` | pattern se files dhoondhna: \`*.csv\`, \`**/*.py\` |
| \`sys\` | command-line arguments, code ke saath exit, Python version, import path |
| \`time\` | timestamps, samay naapna, rukna |
| \`argparse\` | \`--options\` aur \`--help\` wale sahi command-line tools banana |
| \`subprocess\` | Python se doosre programs (git, ffmpeg…) chalana |

Aam use: Downloads folder vyavasthit karne wali script, folder ki har CSV process karne wali data pipeline, \`python train.py --epochs 20 --lr 0.001\` se shuru hone wali ML training script, aur AI API key code mein likhne ki jagah environment variable se padhna.

Yahan ke examples tumhare browser ke apne private file system mein chalte hain, isliye try karna surakshit hai.` },

    { h: { en: 'os: folders, files and paths', hi: 'os: folders, files aur paths' } },
    { title: { en: 'Creating and exploring a project folder', hi: 'Project folder banana aur dekhna' },
      code: c`import os
import tempfile

os.chdir(tempfile.mkdtemp())
os.makedirs("shop/data/raw", exist_ok=True)
os.makedirs("shop/reports", exist_ok=True)
for name, text in [("shop/data/raw/jan.csv", "a,b\n1,2\n"), ("shop/data/raw/feb.csv", "a,b\n3,4\n5,6\n"),
                   ("shop/reports/summary.txt", "ok"), ("shop/README.md", "# Shop")]:
    with open(name, "w") as f:
        f.write(text)

print(sorted(os.listdir("shop")))
path = os.path.join("shop", "data", "raw", "feb.csv")
print(path, os.path.exists(path), os.path.isfile(path), os.path.isdir("shop/data"))
print(os.path.basename(path), os.path.dirname(path), os.path.splitext(path)[1], os.path.getsize(path))

for folder, subfolders, files in os.walk("shop"):
    print(folder, sorted(subfolders), sorted(files))

os.rename("shop/reports/summary.txt", "shop/reports/summary_2025.txt")
os.remove("shop/README.md")
print(sorted(os.listdir("shop")), os.listdir("shop/reports"))` },
    { how: { en: `- **Line 4** work inside a fresh temporary folder (\`os.chdir\` changes the current folder; \`os.getcwd()\` shows it).
- **Lines 5–6** \`makedirs\` creates every missing folder in the path; \`exist_ok=True\` avoids an error if it's already there.
- **Line 12** \`listdir\` gives the names inside a folder (files and folders, in no particular order, so sort them) → ['README.md', 'data', 'reports'].
- **Line 13** \`os.path.join\` builds a path with the right separator for the system (\`/\` on Linux/Mac, \`\\\` on Windows).
- **Line 14** → shop/data/raw/feb.csv True True True.
- **Line 15** → feb.csv shop/data/raw .csv 12.
- **Lines 17–18** \`os.walk\` visits **every** folder below a starting point, giving (folder, its subfolders, its files) each time → shop ['data', 'reports'] ['README.md'] / shop/data ['raw'] [] / shop/data/raw [] ['feb.csv', 'jan.csv'] / shop/reports [] ['summary.txt'].
- **Lines 20–22** rename and delete → ['data', 'reports'] ['summary_2025.txt'].`,
      hi: `- **Line 4** naye temporary folder ke andar kaam karo (\`os.chdir\` maujooda folder badalta hai; \`os.getcwd()\` dikhata hai).
- **Line 5–6** \`makedirs\` path ke saare gayab folders banata hai; \`exist_ok=True\` pehle se ho to error se bachata hai.
- **Line 12** \`listdir\` folder ke andar ke naam deta hai (files aur folders, kisi khaas kram mein nahi, isliye sort karo) → ['README.md', 'data', 'reports'].
- **Line 13** \`os.path.join\` system ke sahi separator se path banata hai (Linux/Mac par \`/\`, Windows par \`\\\`).
- **Line 14** → shop/data/raw/feb.csv True True True.
- **Line 15** → feb.csv shop/data/raw .csv 12.
- **Line 17–18** \`os.walk\` shuru ki jagah se neeche ke **har** folder mein jaata hai, har baar (folder, uske subfolders, uski files) deta hai → shop ['data', 'reports'] ['README.md'] / shop/data ['raw'] [] / shop/data/raw [] ['feb.csv', 'jan.csv'] / shop/reports [] ['summary.txt'].
- **Line 20–22** rename aur delete → ['data', 'reports'] ['summary_2025.txt'].` } },

    { h: { en: 'shutil and glob: copying, moving, finding', hi: 'shutil aur glob: copy, move, dhoondhna' } },
    { title: { en: 'Finding files by pattern and moving them', hi: 'Pattern se files dhoondhna aur hilaana' },
      code: c`import glob
import os
import shutil
import tempfile

os.chdir(tempfile.mkdtemp())
os.makedirs("downloads/old")
for name in ["photo.jpg", "notes.txt", "marks.csv", "old/scan.jpg", "song.mp3"]:
    open(os.path.join("downloads", name), "w").close()

print(sorted(glob.glob("downloads/*.jpg")))
print(sorted(glob.glob("downloads/**/*.jpg", recursive=True)))
print(sorted(os.path.basename(p) for p in glob.glob("downloads/*.*")))

os.makedirs("backup", exist_ok=True)
shutil.copy("downloads/notes.txt", "backup/notes.txt")
shutil.move("downloads/song.mp3", "backup/")
shutil.copytree("downloads/old", "backup/old")
print(sorted(os.listdir("backup")), os.path.exists("downloads/song.mp3"))
shutil.rmtree("downloads/old")
print(sorted(os.listdir("downloads")))` },
    { how: { en: `- **Line 9** \`open(..., "w").close()\` creates an empty file.
- **Line 11** \`*\` matches any characters **within one folder** → ['downloads/photo.jpg'].
- **Line 12** \`**\` with \`recursive=True\` also searches subfolders → ['downloads/old/scan.jpg', 'downloads/photo.jpg'].
- **Line 13** \`*.*\` = names with a dot (files with an extension) → ['marks.csv', 'notes.txt', 'photo.jpg', 'song.mp3'].
- **Line 16** \`shutil.copy\` copies a file; \`move\` (line 17) moves it into a folder; \`copytree\` (line 18) copies a whole folder.
- **Line 19** → ['notes.txt', 'old', 'song.mp3'] False.
- **Line 20** \`rmtree\` deletes a folder **and everything inside it**, with no recycle bin. Use it carefully.
- **Line 21** → ['marks.csv', 'notes.txt', 'photo.jpg'].`,
      hi: `- **Line 9** \`open(..., "w").close()\` khaali file banata hai.
- **Line 11** \`*\` **ek folder ke andar** koi bhi characters match karta hai → ['downloads/photo.jpg'].
- **Line 12** \`recursive=True\` ke saath \`**\` subfolders mein bhi dhoondhta hai → ['downloads/old/scan.jpg', 'downloads/photo.jpg'].
- **Line 13** \`*.*\` = dot wale naam (extension wali files) → ['marks.csv', 'notes.txt', 'photo.jpg', 'song.mp3'].
- **Line 16** \`shutil.copy\` file copy karta hai; \`move\` (line 17) folder mein le jaata hai; \`copytree\` (line 18) poora folder copy karta hai.
- **Line 19** → ['notes.txt', 'old', 'song.mp3'] False.
- **Line 20** \`rmtree\` folder **aur uske andar ka sab kuch** delete karta hai, recycle bin nahi. Dhyaan se use karo.
- **Line 21** → ['marks.csv', 'notes.txt', 'photo.jpg'].` } },

    { h: { en: 'Environment variables: settings and secrets', hi: 'Environment variables: settings aur secrets' } },
    { title: { en: 'Reading configuration from the environment', hi: 'Environment se configuration padhna' },
      code: c`import os

os.environ["APP_MODE"] = "production"
os.environ["OPENAI_API_KEY"] = "sk-test-123"

mode = os.environ.get("APP_MODE", "development")
port = int(os.getenv("APP_PORT", "8000"))
debug = os.getenv("APP_DEBUG", "false").lower() in ("1", "true", "yes")
print(mode, port, debug)

key = os.environ.get("OPENAI_API_KEY")
print("key loaded:", key is not None, "| starts with", key[:3] + "...")
print("HOME_DIR" in os.environ)
try:
    os.environ["MISSING_SETTING"]
except KeyError as e:
    print("KeyError:", e)` },
    { how: { en: `- **Environment variables** are text settings that the operating system gives every program. You set them outside the code (in the terminal, a \`.env\` file, or your hosting dashboard), so the same code runs differently on your laptop and on a server.
- **Lines 3–4** setting them from Python only for this demo; normally you'd do \`export APP_MODE=production\` in the terminal.
- **Lines 6–8** \`os.environ\` works like a dict; \`os.getenv(name, default)\` is the same as \`.get\`. Values are always **strings**, so convert numbers and booleans yourself → production 8000 False.
- **Lines 11–12** **never put API keys or passwords in your code** (they end up on GitHub). Read them from the environment, and don't print them in full → key loaded: True | starts with sk-...
- **Lines 14–17** \`os.environ["X"]\` raises \`KeyError\` when it's missing → KeyError: 'MISSING_SETTING'.`,
      hi: `- **Environment variables** text settings hain jo operating system har program ko deta hai. Tum inhe code ke bahar set karte ho (terminal, \`.env\` file, ya hosting dashboard mein), taaki wahi code laptop aur server par alag tarah chale.
- **Line 3–4** sirf is demo ke liye Python se set kiye; aam taur par terminal mein \`export APP_MODE=production\` karte ho.
- **Line 6–8** \`os.environ\` dict jaisa chalta hai; \`os.getenv(name, default)\` \`.get\` jaisa hi hai. Values hamesha **strings** hoti hain, isliye numbers aur booleans khud convert karo → production 8000 False.
- **Line 11–12** **API keys ya passwords kabhi code mein mat likho** (wo GitHub par pahunch jaate hain). Environment se padho, aur poore print mat karo → key loaded: True | starts with sk-...
- **Line 14–17** gayab hone par \`os.environ["X"]\` \`KeyError\` deta hai → KeyError: 'MISSING_SETTING'.` } },

    { h: { en: 'sys and time', hi: 'sys aur time' } },
    { title: { en: 'Information about Python, exiting, and measuring time', hi: 'Python ki jaankari, exit, aur samay naapna' },
      code: c`import sys
import time

print(sys.version_info.major, sys.version_info >= (3, 10), type(sys.argv).__name__)
print(sys.getrecursionlimit(), sys.getsizeof([1, 2, 3]) > 0)

try:
    sys.exit("stopping: config file missing")
except SystemExit as e:
    print("SystemExit:", e.code)

start = time.perf_counter()
total = sum(i * i for i in range(200_000))
elapsed = time.perf_counter() - start
print(total, elapsed < 5)

stamp = 1_700_000_000
print(time.strftime("%Y-%m-%d %H:%M:%S", time.gmtime(stamp)))
print(time.time() > stamp)` },
    { how: { en: `- **Line 4** \`sys.version_info\` lets a script check the Python version; \`sys.argv\` is the **list** of command-line words (\`sys.argv[0]\` is the script name) → 3 True list.
- **Line 5** the recursion limit (usually 1000) and the size of an object in bytes → 1000 True.
- **Lines 7–10** \`sys.exit(...)\` stops the program by raising \`SystemExit\`. An int code (0 = success, anything else = failure) or a message (printed, code 1) tells other programs or scripts whether it worked → SystemExit: stopping: config file missing.
- **Lines 12–15** \`perf_counter\` is the clock for measuring how long code takes → 2666646666700000 True.
- **Lines 17–18** \`time.time()\` gives a **Unix timestamp**: seconds since 1 Jan 1970 (UTC). \`gmtime\` + \`strftime\` turn one into text → 2023-11-14 22:13:20. (For real date work prefer the \`datetime\` module.)
- **Line 19** → True. (\`time.sleep(seconds)\` pauses a program, for example between retries.)`,
      hi: `- **Line 4** \`sys.version_info\` se script Python version check kar sakti hai; \`sys.argv\` command-line shabdon ki **list** hai (\`sys.argv[0]\` script ka naam) → 3 True list.
- **Line 5** recursion limit (aam taur par 1000) aur object ka size bytes mein → 1000 True.
- **Line 7–10** \`sys.exit(...)\` \`SystemExit\` raise karke program rokta hai. Int code (0 = safal, baaki = fail) ya message (print hota hai, code 1) doosre programs ya scripts ko batata hai ki kaam hua ya nahi → SystemExit: stopping: config file missing.
- **Line 12–15** code kitna samay leta hai naapne ki ghadi \`perf_counter\` hai → 2666646666700000 True.
- **Line 17–18** \`time.time()\` **Unix timestamp** deta hai: 1 Jan 1970 (UTC) se seconds. \`gmtime\` + \`strftime\` use text banate hain → 2023-11-14 22:13:20. (Asli date kaam ke liye \`datetime\` module behtar hai.)
- **Line 19** → True. (\`time.sleep(seconds)\` program ko rokta hai, jaise retries ke beech.)` } },

    { h: { en: 'argparse: real command-line tools', hi: 'argparse: asli command-line tools' } },
    { title: { en: 'A training script\'s options', hi: 'Training script ke options' },
      code: c`import argparse


def build_parser():
    parser = argparse.ArgumentParser(description="Train a simple model")
    parser.add_argument("data", help="path to the CSV file")
    parser.add_argument("--epochs", type=int, default=10, help="number of passes over the data")
    parser.add_argument("--lr", type=float, default=0.001, help="learning rate")
    parser.add_argument("--model", choices=["linear", "tree"], default="linear")
    parser.add_argument("-v", "--verbose", action="store_true")
    return parser


parser = build_parser()
args = parser.parse_args(["marks.csv", "--epochs", "20", "-v"])
print(args.data, args.epochs, args.lr, args.model, args.verbose)
print(vars(args))
try:
    parser.parse_args(["marks.csv", "--model", "forest"])
except SystemExit as e:
    print("bad option, exit code", e.code)` },
    { how: { en: `- **Line 6** a **positional** argument (required, no dashes).
- **Lines 7–8** **optional** arguments with \`--\`; \`type=int\` converts the text for you and rejects bad values.
- **Line 9** \`choices\` limits the allowed values.
- **Line 10** \`action="store_true"\`: a flag that is False unless present; \`-v\` is the short form.
- **Line 15** on a real terminal you'd run \`python train.py marks.csv --epochs 20 -v\` and call \`parse_args()\` with no list (it reads \`sys.argv\`). Here we pass the words directly → marks.csv 20 0.001 linear True.
- **Line 17** → {'data': 'marks.csv', 'epochs': 20, 'lr': 0.001, 'model': 'linear', 'verbose': True}.
- **Lines 18–21** an invalid choice prints a usage message and exits with code 2 → bad option, exit code 2. For free you also get \`python train.py --help\` listing every option with its help text.`,
      hi: `- **Line 6** **positional** argument (zaroori, bina dashes).
- **Line 7–8** \`--\` wale **optional** arguments; \`type=int\` text ko khud convert karta hai aur galat values rokta hai.
- **Line 9** \`choices\` allowed values seemit karta hai.
- **Line 10** \`action="store_true"\`: flag jo maujood na ho to False; \`-v\` chhota roop.
- **Line 15** asli terminal par \`python train.py marks.csv --epochs 20 -v\` chalate aur \`parse_args()\` bina list bulate (wo \`sys.argv\` padhta hai). Yahan shabd seedha dete hain → marks.csv 20 0.001 linear True.
- **Line 17** → {'data': 'marks.csv', 'epochs': 20, 'lr': 0.001, 'model': 'linear', 'verbose': True}.
- **Line 18–21** galat choice usage message print karke code 2 se exit karti hai → bad option, exit code 2. Muft mein \`python train.py --help\` bhi milta hai jo har option uske help text ke saath dikhata hai.` } },
    { run: false, title: { en: 'Running other programs with subprocess (on your computer)', hi: 'subprocess se doosre programs chalana (apne computer par)' },
      code: c`import subprocess

result = subprocess.run(["git", "log", "--oneline", "-3"], capture_output=True, text=True)
print(result.returncode)      # 0 means success
print(result.stdout)          # the program's output as text
# a1b2c3d Add matrices lesson
# 9f8e7d6 Fix quiz answer
# 1234abc First commit

subprocess.run(["python", "train.py", "marks.csv", "--epochs", "5"], check=True)
# check=True raises CalledProcessError if the program fails` },
    { how: { en: `\`subprocess.run\` starts another program and waits for it. Pass the command as a **list** of words (safer than one string). \`capture_output=True, text=True\` collects what it prints. This doesn't work inside a browser, but it's how Python automates git, video tools, and other scripts on a real machine.`,
      hi: `\`subprocess.run\` doosra program shuru karke uska intezaar karta hai. Command ko shabdon ki **list** ki tarah do (ek string se surakshit). \`capture_output=True, text=True\` uska print kiya sab ikattha karta hai. Browser ke andar ye nahi chalta, par asli machine par Python isi se git, video tools aur doosri scripts automate karta hai.` } },

    { h: { en: 'Practice: quick check', hi: 'Practice: jaldi check' } },
    { quiz: [
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'import os\nprint(os.path.splitext("report.final.pdf"))', answer: "('report.final', '.pdf')", out: true, why: { en: 'Only the last extension is split off.', hi: 'Sirf aakhri extension alag hota hai.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'import os\nprint(os.path.basename("data/raw/jan.csv"), os.path.dirname("data/raw/jan.csv"))', answer: 'jan.csv data/raw', out: true, why: { en: 'basename = last part, dirname = the rest.', hi: 'basename = aakhri hissa, dirname = baaki.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'import os\nos.environ["N"] = "5"\nprint(os.environ["N"] * 2)', answer: '55', out: true, why: { en: 'Environment values are strings.', hi: 'Environment values strings hoti hain.' } },
      { q: { en: 'Which pattern finds .py files in all subfolders too?', hi: 'Kaunsa pattern subfolders mein bhi .py files dhoondhta hai?' }, options: ['glob("*.py")', 'glob("**/*.py", recursive=True)', 'glob("*/py")'], answer: 1, why: { en: '** with recursive=True goes into subfolders.', hi: 'recursive=True ke saath ** subfolders mein jaata hai.' } },
      { q: { en: 'Where should an API key go?', hi: 'API key kahan honi chahiye?' }, options: [{ en: 'In the code, as a constant', hi: 'Code mein, constant ki tarah' }, { en: 'In an environment variable (or a secrets manager)', hi: 'Environment variable (ya secrets manager) mein' }, { en: 'In a comment', hi: 'Comment mein' }], answer: 1, why: { en: 'Code gets shared; secrets must not.', hi: 'Code share hota hai; secrets nahi hone chahiye.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'import argparse\np = argparse.ArgumentParser()\np.add_argument("--n", type=int, default=3)\np.add_argument("--fast", action="store_true")\na = p.parse_args(["--n", "7"])\nprint(a.n * 2, a.fast)', answer: '14 False', out: true, why: { en: 'type=int converted "7"; the flag was not given.', hi: 'type=int ne "7" badla; flag diya nahi gaya.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'import sys\ntry:\n    sys.exit(3)\nexcept SystemExit as e:\n    print(e.code)', answer: '3', out: true, why: { en: 'sys.exit raises SystemExit with the code.', hi: 'sys.exit code ke saath SystemExit raise karta hai.' } },
    ] },

    { h: { en: 'Practice: write the code', hi: 'Practice: code likho' } },
    { exercise: { task: { en: 'Write `make_project(root)` that creates `root/src`, `root/tests`, `root/data/raw` and a file `root/README.md` containing `# <folder name>` (the last part of `root`). It must not fail if run twice.', hi: '`make_project(root)` likho jo `root/src`, `root/tests`, `root/data/raw` aur file `root/README.md` banaye jisme `# <folder ka naam>` (`root` ka aakhri hissa) ho. Do baar chalane par fail na ho.' }, starter: 'import os\n\ndef make_project(root):\n    pass\n',
      test: c`import os, tempfile
base = tempfile.mkdtemp()
root = os.path.join(base, "codeseekho")
make_project(root)
make_project(root)
for d in ["src", "tests", os.path.join("data", "raw")]:
    assert os.path.isdir(os.path.join(root, d)), f"Missing folder {d}"
assert open(os.path.join(root, "README.md")).read().strip() == "# codeseekho"`, solution: 'import os\n\ndef make_project(root):\n    for sub in ["src", "tests", os.path.join("data", "raw")]:\n        os.makedirs(os.path.join(root, sub), exist_ok=True)\n    with open(os.path.join(root, "README.md"), "w") as f:\n        f.write(f"# {os.path.basename(root)}\\n")' } },
    { exercise: { task: { en: 'Write `by_extension(folder)` returning a dict: lowercase extension without the dot (`""` for none) → sorted list of file names. Only files directly inside `folder` (ignore subfolders).', hi: '`by_extension(folder)` likho jo dict lautaye: bina dot ka lowercase extension (na ho to `""`) → file names ki sorted list. Sirf `folder` ke seedhe andar ki files (subfolders ignore).' }, starter: 'import os\n\ndef by_extension(folder):\n    pass\n',
      test: c`import os, tempfile
d = tempfile.mkdtemp()
os.makedirs(os.path.join(d, "sub.dir"))
for n in ["a.TXT", "b.txt", "pic.jpg", "Makefile", "data.csv"]:
    open(os.path.join(d, n), "w").close()
open(os.path.join(d, "sub.dir", "inner.txt"), "w").close()
assert by_extension(d) == {"txt": ["a.TXT", "b.txt"], "jpg": ["pic.jpg"], "": ["Makefile"], "csv": ["data.csv"]}, f"Got {by_extension(d)}"`, solution: 'import os\n\ndef by_extension(folder):\n    groups = {}\n    for name in sorted(os.listdir(folder)):\n        if not os.path.isfile(os.path.join(folder, name)):\n            continue\n        ext = os.path.splitext(name)[1][1:].lower()\n        groups.setdefault(ext, []).append(name)\n    return groups' } },
    { exercise: { task: { en: 'Write `total_size(folder)` that returns the total size in bytes of **all** files in `folder` and its subfolders (use `os.walk`).', hi: '`total_size(folder)` likho jo `folder` aur uske subfolders ki **saari** files ka kul size bytes mein lautaye (`os.walk` use karo).' }, starter: 'import os\n\ndef total_size(folder):\n    pass\n',
      test: c`import os, tempfile
d = tempfile.mkdtemp()
os.makedirs(os.path.join(d, "a", "b"))
for path, text in [("x.txt", "hello"), ("a/y.txt", "12345678"), ("a/b/z.txt", "")]:
    with open(os.path.join(d, path), "w") as f:
        f.write(text)
assert total_size(d) == 13, f"Got {total_size(d)}"
assert total_size(os.path.join(d, "a", "b")) == 0`, solution: 'import os\n\ndef total_size(folder):\n    total = 0\n    for root, dirs, files in os.walk(folder):\n        for name in files:\n            total += os.path.getsize(os.path.join(root, name))\n    return total' } },
    { exercise: { task: { en: 'Write `find_files(folder, pattern)` that uses `glob` to return a sorted list of paths **relative to folder** (with `/`) for files matching `pattern` anywhere inside `folder`, e.g. `find_files(d, "*.py")` → `["app.py", "tests/test_app.py"]`.', hi: '`find_files(folder, pattern)` likho jo `glob` se `folder` ke andar kahin bhi `pattern` se match hone wali files ke **folder ke relative** paths (`/` ke saath) ki sorted list lautaye, jaise `find_files(d, "*.py")` → `["app.py", "tests/test_app.py"]`.' }, starter: 'import glob\nimport os\n\ndef find_files(folder, pattern):\n    pass\n',
      test: c`import os, tempfile
d = tempfile.mkdtemp()
os.makedirs(os.path.join(d, "tests", "deep"))
for n in ["app.py", "notes.md", "tests/test_app.py", "tests/deep/util.py", "tests/data.csv"]:
    open(os.path.join(d, n), "w").close()
assert find_files(d, "*.py") == ["app.py", "tests/deep/util.py", "tests/test_app.py"], f"Got {find_files(d, '*.py')}"
assert find_files(d, "*.csv") == ["tests/data.csv"] and find_files(d, "*.zip") == []`, solution: 'import glob\nimport os\n\ndef find_files(folder, pattern):\n    paths = glob.glob(os.path.join(folder, "**", pattern), recursive=True)\n    return sorted(os.path.relpath(p, folder).replace(os.sep, "/") for p in paths)' } },
    { exercise: { task: { en: 'Write `organize(folder)` that moves every file directly in `folder` into a subfolder by type: `jpg/jpeg/png` → `images`, `pdf/docx/txt` → `docs`, everything else → `others` (create folders as needed, use `shutil.move`). Return a dict of how many files went to each subfolder.', hi: '`organize(folder)` likho jo `folder` ki har seedhi file ko type ke hisaab se subfolder mein le jaaye: `jpg/jpeg/png` → `images`, `pdf/docx/txt` → `docs`, baaki sab → `others` (zaroorat par folders banao, `shutil.move` use karo). Har subfolder mein kitni files gayi, wo dict lautao.' }, starter: 'import os\nimport shutil\n\ndef organize(folder):\n    pass\n',
      test: c`import os, tempfile
d = tempfile.mkdtemp()
for n in ["a.JPG", "b.png", "c.pdf", "d.txt", "e.mp3", "f"]:
    open(os.path.join(d, n), "w").close()
counts = organize(d)
assert counts == {"images": 2, "docs": 2, "others": 2}, f"Got {counts}"
assert sorted(os.listdir(os.path.join(d, "images"))) == ["a.JPG", "b.png"]
assert sorted(os.listdir(os.path.join(d, "others"))) == ["e.mp3", "f"]
assert sorted(os.listdir(d)) == ["docs", "images", "others"]`, solution: 'import os\nimport shutil\n\nGROUPS = {"jpg": "images", "jpeg": "images", "png": "images", "pdf": "docs", "docx": "docs", "txt": "docs"}\n\ndef organize(folder):\n    counts = {}\n    for name in os.listdir(folder):\n        path = os.path.join(folder, name)\n        if not os.path.isfile(path):\n            continue\n        ext = os.path.splitext(name)[1][1:].lower()\n        group = GROUPS.get(ext, "others")\n        os.makedirs(os.path.join(folder, group), exist_ok=True)\n        shutil.move(path, os.path.join(folder, group, name))\n        counts[group] = counts.get(group, 0) + 1\n    return counts' } },
    { exercise: { task: { en: 'Write `backup(src, dst)` that copies every `.txt` file directly in `src` into `dst` (create `dst` if needed), **skipping** files that already exist in `dst` with the same size. Return the sorted list of names it copied.', hi: '`backup(src, dst)` likho jo `src` ki har seedhi `.txt` file `dst` mein copy kare (`dst` na ho to banao), un files ko **chhod kar** jo `dst` mein same size ke saath pehle se hain. Copy ki gayi files ke naam sorted list mein lautao.' }, starter: 'import os\nimport shutil\n\ndef backup(src, dst):\n    pass\n',
      test: c`import os, tempfile
src = tempfile.mkdtemp()
dst = os.path.join(tempfile.mkdtemp(), "bk")
for n, t in [("a.txt", "aa"), ("b.txt", "bbb"), ("c.csv", "x")]:
    with open(os.path.join(src, n), "w") as f:
        f.write(t)
assert backup(src, dst) == ["a.txt", "b.txt"]
assert backup(src, dst) == [], "Unchanged files should be skipped"
with open(os.path.join(src, "b.txt"), "w") as f:
    f.write("changed!")
assert backup(src, dst) == ["b.txt"] and open(os.path.join(dst, "b.txt")).read() == "changed!"`, solution: 'import os\nimport shutil\n\ndef backup(src, dst):\n    os.makedirs(dst, exist_ok=True)\n    copied = []\n    for name in sorted(os.listdir(src)):\n        path = os.path.join(src, name)\n        if not (name.endswith(".txt") and os.path.isfile(path)):\n            continue\n        target = os.path.join(dst, name)\n        if os.path.exists(target) and os.path.getsize(target) == os.path.getsize(path):\n            continue\n        shutil.copy(path, target)\n        copied.append(name)\n    return copied' } },
    { exercise: { task: { en: 'Write `get_config()` that reads `APP_MODE` (default `"dev"`), `APP_PORT` (int, default 8000) and `APP_DEBUG` (True for `"1"`, `"true"`, `"yes"` in any case, else False) from the environment and returns a dict with keys `mode`, `port`, `debug`.', hi: '`get_config()` likho jo environment se `APP_MODE` (default `"dev"`), `APP_PORT` (int, default 8000) aur `APP_DEBUG` (`"1"`, `"true"`, `"yes"` kisi bhi case mein ho to True, warna False) padhe aur `mode`, `port`, `debug` keys wali dict lautaye.' }, starter: 'import os\n\ndef get_config():\n    pass\n',
      test: c`import os
for k in ["APP_MODE", "APP_PORT", "APP_DEBUG"]:
    os.environ.pop(k, None)
assert get_config() == {"mode": "dev", "port": 8000, "debug": False}
os.environ.update({"APP_MODE": "prod", "APP_PORT": "443", "APP_DEBUG": "TRUE"})
assert get_config() == {"mode": "prod", "port": 443, "debug": True}
os.environ["APP_DEBUG"] = "no"
assert get_config()["debug"] is False
for k in ["APP_MODE", "APP_PORT", "APP_DEBUG"]:
    os.environ.pop(k, None)`, solution: 'import os\n\ndef get_config():\n    return {\n        "mode": os.getenv("APP_MODE", "dev"),\n        "port": int(os.getenv("APP_PORT", "8000")),\n        "debug": os.getenv("APP_DEBUG", "").lower() in ("1", "true", "yes"),\n    }' } },
    { exercise: { task: { en: 'Write `require_env(name)` that returns the environment variable\'s value, or raises `RuntimeError` with the message `Missing environment variable NAME` if it\'s missing or empty.', hi: '`require_env(name)` likho jo environment variable ki value lautaye, ya wo gayab ya khaali ho to `Missing environment variable NAME` message ke saath `RuntimeError` de.' }, starter: 'import os\n\ndef require_env(name):\n    pass\n',
      test: c`import os
os.environ["CS_TOKEN"] = "abc"
assert require_env("CS_TOKEN") == "abc"
for setup in [lambda: os.environ.pop("CS_TOKEN", None), lambda: os.environ.__setitem__("CS_TOKEN", "")]:
    setup()
    try:
        require_env("CS_TOKEN")
        raise AssertionError("Should raise RuntimeError")
    except RuntimeError as e:
        assert str(e) == "Missing environment variable CS_TOKEN", f"Message was {e}"
os.environ.pop("CS_TOKEN", None)`, solution: 'import os\n\ndef require_env(name):\n    value = os.environ.get(name)\n    if not value:\n        raise RuntimeError(f"Missing environment variable {name}")\n    return value' } },
    { exercise: { task: { en: 'Write `build_parser()` returning an `ArgumentParser` with: a positional `file`; `-n/--lines` (int, default 10); `--upper` (a flag). E.g. `build_parser().parse_args(["log.txt", "-n", "5", "--upper"])`.', hi: '`build_parser()` likho jo `ArgumentParser` lautaye jisme: positional `file`; `-n/--lines` (int, default 10); `--upper` (flag) ho. Jaise `build_parser().parse_args(["log.txt", "-n", "5", "--upper"])`.' }, starter: 'import argparse\n\ndef build_parser():\n    pass\n',
      test: c`a = build_parser().parse_args(["log.txt", "-n", "5", "--upper"])
assert (a.file, a.lines, a.upper) == ("log.txt", 5, True)
b = build_parser().parse_args(["x.txt"])
assert (b.file, b.lines, b.upper) == ("x.txt", 10, False)
assert build_parser().parse_args(["y", "--lines", "3"]).lines == 3
try:
    build_parser().parse_args(["y", "-n", "many"])
    raise AssertionError("A non-number for -n should fail")
except SystemExit:
    pass`, solution: 'import argparse\n\ndef build_parser():\n    parser = argparse.ArgumentParser(description="Show lines of a file")\n    parser.add_argument("file")\n    parser.add_argument("-n", "--lines", type=int, default=10)\n    parser.add_argument("--upper", action="store_true")\n    return parser' } },
    { exercise: { task: { en: 'Write `main(argv)` for a calculator command: positional `numbers` (one or more floats, `nargs="+"`) and `--op` with choices `sum`, `mean`, `max` (default `sum`). Return the result. For example `main(["2", "4", "--op", "mean"])` → 3.0.', hi: 'Calculator command ke liye `main(argv)` likho: positional `numbers` (ek ya zyada floats, `nargs="+"`) aur `sum`, `mean`, `max` choices wala `--op` (default `sum`). Result lautao. Jaise `main(["2", "4", "--op", "mean"])` → 3.0.' }, starter: 'import argparse\n\ndef main(argv):\n    pass\n',
      test: c`assert main(["2", "4", "--op", "mean"]) == 3.0 and main(["1", "2", "3"]) == 6.0 and main(["--op", "max", "5", "9.5", "1"]) == 9.5
for bad in [[], ["1", "--op", "median"]]:
    try:
        main(bad)
        raise AssertionError(f"main({bad}) should exit with an error")
    except SystemExit:
        pass`, solution: 'import argparse\n\ndef main(argv):\n    parser = argparse.ArgumentParser(description="Tiny calculator")\n    parser.add_argument("numbers", type=float, nargs="+")\n    parser.add_argument("--op", choices=["sum", "mean", "max"], default="sum")\n    args = parser.parse_args(argv)\n    if args.op == "sum":\n        return sum(args.numbers)\n    if args.op == "mean":\n        return sum(args.numbers) / len(args.numbers)\n    return max(args.numbers)' } },
    { exercise: { task: { en: 'Write `safe_main(args)`: if `args` is empty, call `sys.exit("usage: app NAME")`; otherwise return `"Hello " + args[0]`. Then, in your own code, call it with `["Asha"]` and print the result, and call it with `[]` inside `try/except SystemExit` and print the exit code.', hi: '`safe_main(args)` likho: `args` khaali ho to `sys.exit("usage: app NAME")` bulao; warna `"Hello " + args[0]` lautao. Phir apne code mein ise `["Asha"]` ke saath bula kar result print karo, aur `[]` ke saath `try/except SystemExit` mein bula kar exit code print karo.' }, starter: 'import sys\n',
      test: c`assert safe_main(["Ravi"]) == "Hello Ravi"
try:
    safe_main([])
    raise AssertionError("Should call sys.exit")
except SystemExit as e:
    assert e.code == "usage: app NAME"
assert rerun() == "Hello Asha\nusage: app NAME"`, solution: 'import sys\n\n\ndef safe_main(args):\n    if not args:\n        sys.exit("usage: app NAME")\n    return "Hello " + args[0]\n\n\nprint(safe_main(["Asha"]))\ntry:\n    safe_main([])\nexcept SystemExit as e:\n    print(e.code)' } },
    { exercise: { task: { en: 'Write `stamp_to_text(ts)` that turns a Unix timestamp into `"YYYY-MM-DD HH:MM"` in **UTC** using `time.gmtime` and `time.strftime`.', hi: '`stamp_to_text(ts)` likho jo Unix timestamp ko `time.gmtime` aur `time.strftime` se **UTC** mein `"YYYY-MM-DD HH:MM"` bana de.' }, starter: 'import time\n\ndef stamp_to_text(ts):\n    pass\n',
      test: c`assert stamp_to_text(0) == "1970-01-01 00:00"
assert stamp_to_text(1_700_000_000) == "2023-11-14 22:13"
assert stamp_to_text(1_723_680_000) == "2024-08-15 00:00"`, solution: 'import time\n\ndef stamp_to_text(ts):\n    return time.strftime("%Y-%m-%d %H:%M", time.gmtime(ts))' } },
    { exercise: { task: { en: 'Write `measure(func, *args)` that returns a tuple `(result, seconds)`, timing the call with `time.perf_counter()`.', hi: '`measure(func, *args)` likho jo `time.perf_counter()` se call ka samay naap kar tuple `(result, seconds)` lautaye.' }, starter: 'import time\n\ndef measure(func, *args):\n    pass\n',
      test: c`res, secs = measure(sum, range(100000))
assert res == 4999950000 and isinstance(secs, float) and 0 <= secs < 5
assert measure(max, 3, 9, 4)[0] == 9`, solution: 'import time\n\ndef measure(func, *args):\n    start = time.perf_counter()\n    result = func(*args)\n    return result, time.perf_counter() - start' } },
    { exercise: { task: { en: 'Write `tail(path, n)` returning the last `n` lines of a text file (without the newline characters), reading the file **line by line** with a `deque(maxlen=n)` so even huge files use little memory.', hi: '`tail(path, n)` likho jo text file ki aakhri `n` lines (newline characters ke bina) lautaye, file ko `deque(maxlen=n)` ke saath **line by line** padh kar taaki badi files bhi kam memory lein.' }, starter: 'from collections import deque\n\ndef tail(path, n):\n    pass\n',
      test: c`import os, tempfile
p = os.path.join(tempfile.mkdtemp(), "log.txt")
with open(p, "w") as f:
    f.write("\n".join(f"line {i}" for i in range(1, 1001)) + "\n")
assert tail(p, 3) == ["line 998", "line 999", "line 1000"], f"Got {tail(p, 3)}"
assert tail(p, 1) == ["line 1000"]
import linecache
src = "".join(linecache.getlines("main.py"))
assert ".read()" not in src and "readlines" not in src, "Read line by line"`, solution: 'from collections import deque\n\ndef tail(path, n):\n    with open(path) as f:\n        return [line.rstrip("\\n") for line in deque(f, maxlen=n)]' } },
    { exercise: { task: { en: 'Write `number_photos(folder, prefix)` that renames every `.jpg` file in `folder` (sorted by name) to `<prefix>_001.jpg`, `<prefix>_002.jpg`, … and returns the new names in order. Other files stay as they are.', hi: '`number_photos(folder, prefix)` likho jo `folder` ki har `.jpg` file (naam se sorted) ko `<prefix>_001.jpg`, `<prefix>_002.jpg`, … naam de aur naye naam kram se lautaye. Baaki files waisi hi rahein.' }, starter: 'import os\n\ndef number_photos(folder, prefix):\n    pass\n',
      test: c`import os, tempfile
d = tempfile.mkdtemp()
for n in ["zoo.jpg", "beach.jpg", "notes.txt", "city.jpg"]:
    open(os.path.join(d, n), "w").close()
assert number_photos(d, "trip") == ["trip_001.jpg", "trip_002.jpg", "trip_003.jpg"]
assert sorted(os.listdir(d)) == ["notes.txt", "trip_001.jpg", "trip_002.jpg", "trip_003.jpg"]`, solution: 'import os\n\ndef number_photos(folder, prefix):\n    photos = sorted(n for n in os.listdir(folder) if n.lower().endswith(".jpg"))\n    new_names = []\n    for i, name in enumerate(photos, 1):\n        new = f"{prefix}_{i:03d}.jpg"\n        os.rename(os.path.join(folder, name), os.path.join(folder, new))\n        new_names.append(new)\n    return new_names' } },
    { exercise: { task: { en: 'Write `tree(folder)` returning a list of lines that draw the folder: folders end with `/`, each level is indented 4 more spaces, and names inside a folder are sorted. The first line is the folder\'s own name with `/`.', hi: '`tree(folder)` likho jo folder ka chitra banane wali lines ki list lautaye: folders `/` par khatam hon, har level 4 space zyada andar ho, aur folder ke andar ke naam sorted hon. Pehli line folder ka apna naam `/` ke saath.' }, starter: 'import os\n\ndef tree(folder):\n    pass\n',
      test: c`import os, tempfile
root = os.path.join(tempfile.mkdtemp(), "proj")
os.makedirs(os.path.join(root, "src", "utils"))
os.makedirs(os.path.join(root, "docs"))
for n in ["README.md", "src/app.py", "src/utils/helpers.py"]:
    open(os.path.join(root, n), "w").close()
want = ["proj/", "    README.md", "    docs/", "    src/", "        app.py", "        utils/", "            helpers.py"]
assert tree(root) == want, "Got:\n" + "\n".join(tree(root))`, solution: 'import os\n\ndef tree(folder, depth=0):\n    lines = ["    " * depth + os.path.basename(folder) + "/"]\n    for name in sorted(os.listdir(folder)):\n        path = os.path.join(folder, name)\n        if os.path.isdir(path):\n            lines += tree(path, depth + 1)\n        else:\n            lines.append("    " * (depth + 1) + name)\n    return lines' } },
  ],
};
