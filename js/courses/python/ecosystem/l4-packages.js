// Python › Concurrency, the internet and packaging › 4. Modules, packages, pip, virtual environments, project layout and command-line tools. Original lesson for CodeSeekho.
const c = String.raw;

export default {
  id: 'packages-projects',
  title: { en: 'Real projects: modules and packages, pip and virtual environments, versions and command-line tools', hi: 'Asli projects: modules aur packages, pip aur virtual environments, versions aur command-line tools' },
  blocks: [
    { en: `Up to now most programs fitted in one file. Real projects are split into **modules** and **packages**, depend on other people's packages from **PyPI**, run inside a **virtual environment**, and are started from the **command line** with options.

| Idea | Meaning |
|---|---|
| **Module** | one \`.py\` file; \`import shop\` runs it **once** and caches it in \`sys.modules\` |
| **Package** | a folder of modules, usually with \`__init__.py\` (runs on import, can expose a tidy API and \`__version__\`) |
| \`sys.path\` | the list of folders Python searches for imports: the script's folder first, then installed packages |
| \`__name__\` | \`"__main__"\` when a file is run directly, its module name when imported; \`if __name__ == "__main__":\` holds "script only" code |
| \`__all__\` | the names \`from module import *\` exports |
| Relative imports | \`from . import utils\`, \`from .pricing import with_gst\` inside a package |
| **PyPI** | the Python Package Index: 500,000+ packages installed with **pip** |
| **Virtual environment** | a private folder of packages per project (\`python -m venv .venv\`) so projects don't fight over versions |
| **requirements.txt / pyproject.toml** | the list of a project's dependencies (and, in pyproject, its name, version, tools' settings) |
| **Semantic versioning** | MAJOR.MINOR.PATCH: breaking changes / new features / bug fixes |
| \`argparse\` | build command-line tools with options, help text and subcommands |

**A typical project layout**
\`\`\`
my-project/
├── pyproject.toml        # name, version, dependencies, tool settings
├── README.md
├── .gitignore            # .venv/, __pycache__/, .env
├── src/my_project/
│   ├── __init__.py
│   ├── cli.py            # command-line entry point
│   └── core.py
└── tests/
    └── test_core.py      # run with: pytest
\`\`\``,
      hi: `Ab tak zyaadatar programs ek file mein aa jaate the. Asli projects **modules** aur **packages** mein bante hain, **PyPI** se doosron ke packages par tike hote hain, **virtual environment** ke andar chalte hain, aur options ke saath **command line** se shuru hote hain.

| Vichaar | Matlab |
|---|---|
| **Module** | ek \`.py\` file; \`import shop\` ise **ek baar** chalata hai aur \`sys.modules\` mein cache karta hai |
| **Package** | modules ka folder, aam taur par \`__init__.py\` ke saath (import par chalta hai, saaf API aur \`__version__\` de sakta hai) |
| \`sys.path\` | folders ki list jahan Python imports dhoondhta hai: pehle script ka folder, phir installed packages |
| \`__name__\` | file seedha chalane par \`"__main__"\`, import hone par module ka naam; \`if __name__ == "__main__":\` mein "sirf script" wala code |
| \`__all__\` | \`from module import *\` kaunse naam deta hai |
| Relative imports | package ke andar \`from . import utils\`, \`from .pricing import with_gst\` |
| **PyPI** | Python Package Index: **pip** se install hone wale 5,00,000+ packages |
| **Virtual environment** | har project ka apna packages folder (\`python -m venv .venv\`) taaki projects versions par na ladein |
| **requirements.txt / pyproject.toml** | project ki dependencies ki list (aur pyproject mein uska naam, version, tools ki settings) |
| **Semantic versioning** | MAJOR.MINOR.PATCH: todne wale badlaav / naye features / bug fixes |
| \`argparse\` | options, help text aur subcommands wale command-line tools banana |

**Aam project ka dhaancha**
\`\`\`
my-project/
├── pyproject.toml        # naam, version, dependencies, tool settings
├── README.md
├── .gitignore            # .venv/, __pycache__/, .env
├── src/my_project/
│   ├── __init__.py
│   ├── cli.py            # command-line entry point
│   └── core.py
└── tests/
    └── test_core.py      # chalao: pytest
\`\`\`` },

    { h: { en: 'pip, venv and publishing (in a terminal)', hi: 'pip, venv aur publish karna (terminal mein)' } },
    { run: false, title: { en: 'Commands every Python developer uses', hi: 'Har Python developer ke commands' },
      code: c`# 1. A virtual environment per project
python -m venv .venv
source .venv/bin/activate          # Windows: .venv\Scripts\activate   (your prompt shows (.venv))
python -m pip install --upgrade pip

# 2. Install, inspect, freeze
pip install requests "pandas>=2.2,<3" "fastapi[standard]"
pip list                           # what's installed
pip show pandas                    # version, location, dependencies
pip freeze > requirements.txt      # exact versions, for reproducible installs
pip install -r requirements.txt    # on another computer / in Docker
pip uninstall requests
deactivate

# 3. Modern alternatives: uv (very fast), poetry, pipenv, conda (for data science with C libraries)
uv venv && uv pip install pandas

# 4. pyproject.toml for your own package
# [project]
# name = "codeseekho-shop"
# version = "1.2.0"
# dependencies = ["requests>=2.31"]
# [project.scripts]
# shop = "shopkit.cli:main"        # creates a 'shop' command when installed
pip install -e .                   # install your project in "editable" mode while developing
python -m build                    # makes dist/*.whl and dist/*.tar.gz
python -m twine upload dist/*      # publish to PyPI (test first on test.pypi.org)` },
    { how: { en: `- A **virtual environment** is just a folder with its own \`python\` and \`site-packages\`; activating it puts it first on your PATH. Every project gets its own, so project A can use pandas 1.5 while project B uses 2.2. Add \`.venv/\` to \`.gitignore\`.
- \`pip freeze\` writes exact versions (\`pandas==2.2.3\`) so others (and servers) install the same thing; \`pyproject.toml\` lists looser ranges for a library.
- Version specifiers: \`==2.2.3\` exact, \`>=2.2\` at least, \`<3\` below the next breaking release, \`~=2.2\` "compatible" (≥2.2, <3.0).
- \`[project.scripts]\` turns a function into a terminal command; that's how \`pytest\`, \`black\` and \`django-admin\` exist as commands.
- In Jupyter/Colab use \`%pip install package\`; in this website's editor, the common data packages are already available.`,
      hi: `- **Virtual environment** bas ek folder hai jisme apna \`python\` aur \`site-packages\` hota hai; activate karne se wo PATH mein pehle aata hai. Har project ka apna, isliye project A pandas 1.5 aur project B 2.2 use kar sakta hai. \`.venv/\` ko \`.gitignore\` mein daalo.
- \`pip freeze\` bilkul sahi versions (\`pandas==2.2.3\`) likhta hai taaki doosre (aur servers) wahi install karein; library ke liye \`pyproject.toml\` dheeli ranges likhta hai.
- Version specifiers: \`==2.2.3\` bilkul, \`>=2.2\` kam se kam, \`<3\` agle todne wale release se neeche, \`~=2.2\` "compatible" (≥2.2, <3.0).
- \`[project.scripts]\` function ko terminal command banata hai; isi tarah \`pytest\`, \`black\` aur \`django-admin\` commands ki tarah maujood hain.
- Jupyter/Colab mein \`%pip install package\`; is website ke editor mein aam data packages pehle se maujood hain.` } },

    { h: { en: 'A package, __name__, argparse and dependency order (runs here)', hi: 'Package, __name__, argparse aur dependency kram (yahin chalta hai)' } },
    { title: { en: 'Building and using a package', hi: 'Package banana aur use karna' },
      code: c`import argparse
import os
import sys
import textwrap
from graphlib import TopologicalSorter
from pathlib import Path

root = Path("demo_pkgs")
pkg = root / "shopkit"
pkg.mkdir(parents=True, exist_ok=True)
(pkg / "__init__.py").write_text('"""Tools for a small shop."""\nfrom .pricing import with_gst\n__version__ = "1.2.0"\n__all__ = ["with_gst"]\n')
(pkg / "pricing.py").write_text(textwrap.dedent('''\
    GST = 0.18

    def with_gst(price):
        return round(price * (1 + GST), 2)

    if __name__ == "__main__":
        print("pricing run as a script")
'''))
sys.path.insert(0, str(root.resolve()))
for name in [n for n in sys.modules if n == "shopkit" or n.startswith("shopkit.")]:
    del sys.modules[name]                         # start fresh if you run this twice

import shopkit
from shopkit import pricing
print(shopkit.__version__, shopkit.with_gst(100), pricing.GST, pricing.__name__)
print(shopkit.__doc__, "shopkit.pricing" in sys.modules)
ns = {}
exec("from shopkit import *", ns)
print(sorted(k for k in ns if not k.startswith("__")))

parser = argparse.ArgumentParser(prog="todo", description="A tiny to-do app")
parser.add_argument("--verbose", "-v", action="store_true")
sub = parser.add_subparsers(dest="command", required=True)
add = sub.add_parser("add", help="add a task")
add.add_argument("text")
add.add_argument("--priority", type=int, choices=[1, 2, 3], default=2)
ls = sub.add_parser("list", help="show tasks")
ls.add_argument("--done", action="store_true")
args = parser.parse_args(["-v", "add", "Buy milk", "--priority", "1"])
print(args.command, args.text, args.priority, args.verbose)
print(vars(parser.parse_args(["list"])))

print(sys.platform in ("linux", "win32", "darwin", "emscripten"), sys.version_info >= (3, 10), (os.cpu_count() or 1) >= 1)
deps = {"pandas": {"numpy", "python-dateutil"}, "python-dateutil": {"six"}, "numpy": set(), "six": set()}
print(list(TopologicalSorter(deps).static_order()))` },
    { how: { en: `- **Lines 8–20** we create a real package on disk: \`shopkit/__init__.py\` (docstring, a relative import, \`__version__\`, \`__all__\`) and \`shopkit/pricing.py\` with a \`__main__\` guard.
- **Line 21** put the folder containing the package on \`sys.path\` (normally your project folder is already there, or the package is installed with pip).
- **Lines 25–27** importing the package runs \`__init__.py\`, which pulls \`with_gst\` up to the top level. Inside an imported module, \`__name__\` is its dotted name, so the "script only" print never runs → 1.2.0 118.0 0.18 shopkit.pricing.
- **Line 28** the package docstring and the module cache → Tools for a small shop. True.
- **Lines 29–31** \`from shopkit import *\` imports only what \`__all__\` lists → ['with_gst']. (Avoid \`import *\` in real code: it hides where names come from.)
- **Lines 33–43** \`argparse\` with a global flag and two **subcommands** (like \`git add\` / \`git log\`). Passing a list to \`parse_args\` tests it without a terminal; normally it reads \`sys.argv[1:]\` → add Buy milk 1 True and {'verbose': False, 'command': 'list', 'done': False}. Bad input (like \`--priority 9\`) prints a usage message and exits with code 2; \`-h\` prints help built from your \`help=\` texts.
- **Line 45** facts about where the code runs: \`sys.platform\` (it's "emscripten" in this browser), \`sys.version_info\`, \`os.cpu_count()\` → True True True.
- **Lines 46–47** **dependency order**: \`graphlib.TopologicalSorter\` lists packages so that every dependency comes before the package that needs it, which is what pip does when installing → ['numpy', 'six', 'python-dateutil', 'pandas'].`,
      hi: `- **Line 8–20** disk par asli package banaate hain: \`shopkit/__init__.py\` (docstring, relative import, \`__version__\`, \`__all__\`) aur \`__main__\` guard wala \`shopkit/pricing.py\`.
- **Line 21** package wala folder \`sys.path\` par daalo (aam taur par project folder pehle se wahan hota hai, ya package pip se install hota hai).
- **Line 25–27** package import karne se \`__init__.py\` chalta hai, jo \`with_gst\` ko upar le aata hai. Import hue module ke andar \`__name__\` uska dotted naam hai, isliye "sirf script" wala print kabhi nahi chalta → 1.2.0 118.0 0.18 shopkit.pricing.
- **Line 28** package docstring aur module cache → Tools for a small shop. True.
- **Line 29–31** \`from shopkit import *\` sirf wahi import karta hai jo \`__all__\` mein hai → ['with_gst']. (Asli code mein \`import *\` se bacho: ye chhupata hai naam kahan se aaye.)
- **Line 33–43** global flag aur do **subcommands** (jaise \`git add\` / \`git log\`) wala \`argparse\`. \`parse_args\` ko list dene se bina terminal ke test hota hai; aam taur par ye \`sys.argv[1:]\` padhta hai → add Buy milk 1 True aur {'verbose': False, 'command': 'list', 'done': False}. Galat input (jaise \`--priority 9\`) usage message chhaap kar code 2 se exit karta hai; \`-h\` aapke \`help=\` texts se help banata hai.
- **Line 45** code kahan chal raha hai: \`sys.platform\` (is browser mein "emscripten"), \`sys.version_info\`, \`os.cpu_count()\` → True True True.
- **Line 46–47** **dependency kram**: \`graphlib.TopologicalSorter\` packages aise list karta hai ki har dependency use chahne wale package se pehle aaye, pip install karte waqt yahi karta hai → ['numpy', 'six', 'python-dateutil', 'pandas'].` } },

    { h: { en: 'Practice: quick check', hi: 'Practice: jaldi check' } },
    { quiz: [
      { q: { en: 'What is `__name__` inside a module that was imported as `shop.cart`?', hi: '`shop.cart` ki tarah import hue module ke andar `__name__` kya hai?' }, options: ['"shop.cart"', '"__main__"', '"cart.py"'], answer: 0, why: { en: '"__main__" only when run directly.', hi: '"__main__" sirf seedha chalane par.' } },
      { q: { en: 'Why use a virtual environment per project?', hi: 'Har project ka virtual environment kyun?' }, options: [{ en: 'Each project gets its own package versions without conflicts', hi: 'Har project ko bina takraav apne package versions milte hain' }, { en: 'It makes Python run faster', hi: 'Python tez chalta hai' }, { en: 'It is needed to use print()', hi: 'print() ke liye zaroori hai' }], answer: 0, why: { en: 'Isolation.', hi: 'Alag-thalag.' } },
      { q: { en: 'A library goes from 2.4.1 to 3.0.0. Under semantic versioning this means…', hi: 'Library 2.4.1 se 3.0.0 hoti hai. Semantic versioning mein iska matlab…' }, options: [{ en: 'Breaking changes: check your code before upgrading', hi: 'Todne wale badlaav: upgrade se pehle code jaancho' }, { en: 'Only bug fixes', hi: 'Sirf bug fixes' }, { en: 'Nothing changed', hi: 'Kuch nahi badla' }], answer: 0, why: { en: 'MAJOR changes may break things.', hi: 'MAJOR badlaav tod sakte hain.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'import argparse\np = argparse.ArgumentParser()\np.add_argument("--n", type=int, default=3)\np.add_argument("-q", action="store_true")\na = p.parse_args(["-q"])\nprint(a.n, a.q)', answer: '3 True', out: true, why: { en: 'Default used; flag set.', hi: 'Default laga; flag set.' } },
      { q: { en: 'Which file lists exact installed versions so a project can be reinstalled identically?', hi: 'Kaunsi file bilkul installed versions likhti hai taaki project waisa hi dobara install ho?' }, options: ['requirements.txt from pip freeze', 'README.md', '.gitignore'], answer: 0, why: { en: 'pip install -r requirements.txt.', hi: 'pip install -r requirements.txt.' } },
    ] },

    { h: { en: 'Practice: write the code', hi: 'Practice: code likho' } },
    { exercise: { task: { en: 'Write `make_package(root, name, modules)` that creates folder `root/name` with an `__init__.py` (containing `__version__ = "0.1.0"`) and one file per entry of the `modules` dict (file name → source code). Return the sorted list of file names inside the package folder.', hi: '`make_package(root, name, modules)` likho jo `root/name` folder banaye jisme `__init__.py` (`__version__ = "0.1.0"` ke saath) aur `modules` dict ki har entry (file name → source code) ki ek file ho. Package folder ke andar file names ki sorted list lautao.' }, starter: 'from pathlib import Path\n\ndef make_package(root, name, modules):\n    pass\n',
      test: c`import sys, importlib
files = make_package("pk1", "mathkit", {"ops.py": "def add(a, b):\n    return a + b\n", "consts.py": "PI = 3.14\n"})
assert files == ["__init__.py", "consts.py", "ops.py"]
sys.path.insert(0, "pk1")
for n in [m for m in sys.modules if m.startswith("mathkit")]: del sys.modules[n]
ops = importlib.import_module("mathkit.ops")
assert ops.add(2, 3) == 5 and importlib.import_module("mathkit").__version__ == "0.1.0"`, solution: 'from pathlib import Path\n\ndef make_package(root, name, modules):\n    pkg = Path(root) / name\n    pkg.mkdir(parents=True, exist_ok=True)\n    (pkg / "__init__.py").write_text(\'__version__ = "0.1.0"\\n\')\n    for filename, source in modules.items():\n        (pkg / filename).write_text(source)\n    return sorted(p.name for p in pkg.iterdir() if p.is_file())' } },
    { exercise: { task: { en: 'Write `run_as(source, name)` that executes module source code with `__name__` set to `name` (using `exec` with a fresh namespace dict) and returns everything it printed (use `contextlib.redirect_stdout` with `io.StringIO`). This shows how the `__main__` guard behaves.', hi: '`run_as(source, name)` likho jo module source code ko `__name__` = `name` ke saath chalaye (naye namespace dict ke saath `exec`) aur jo kuch print hua wo lautaye (`contextlib.redirect_stdout` aur `io.StringIO`). Isse `__main__` guard ka vyavhaar dikhta hai.' }, starter: 'import contextlib\nimport io\n\ndef run_as(source, name):\n    pass\n',
      test: c`src = 'print("loading")\ndef main():\n    print("running main")\nif __name__ == "__main__":\n    main()\n'
assert run_as(src, "__main__") == "loading\nrunning main\n" and run_as(src, "tools.cli") == "loading\n"`, solution: 'import contextlib\nimport io\n\ndef run_as(source, name):\n    buf = io.StringIO()\n    with contextlib.redirect_stdout(buf):\n        exec(source, {"__name__": name})\n    return buf.getvalue()' } },
    { exercise: { task: { en: 'Write `star_exports(source)` that runs module source in a namespace and returns the sorted names `from module import *` would give: the names in `__all__` if defined, otherwise every name not starting with "_" (ignore `__builtins__`).', hi: '`star_exports(source)` likho jo module source ko namespace mein chalaye aur `from module import *` jo naam dega unhe sorted lautaye: `__all__` ho to usme ke naam, warna "_" se shuru na hone wale har naam (`__builtins__` chhodo).' }, starter: 'def star_exports(source):\n    pass\n',
      test: c`assert star_exports("a = 1\n_b = 2\ndef c(): pass\n") == ["a", "c"]
assert star_exports("__all__ = ['c']\na = 1\ndef c(): pass\n") == ["c"]`, solution: 'def star_exports(source):\n    ns = {}\n    exec(source, ns)\n    if "__all__" in ns:\n        return sorted(ns["__all__"])\n    return sorted(k for k in ns if not k.startswith("_"))' } },
    { exercise: { task: { en: 'Semantic versions: `parse_version("1.10.2")` → `(1, 10, 2)` (missing parts are 0: "2.1" → (2, 1, 0)), and `newest(versions)` returns the highest version string. (Comparing strings would wrongly say "1.9" > "1.10".)', hi: 'Semantic versions: `parse_version("1.10.2")` → `(1, 10, 2)` (gayab hisse 0: "2.1" → (2, 1, 0)), aur `newest(versions)` sabse oonchi version string lautaye. (Strings compare karne se galti se "1.9" > "1.10" aata.)' }, starter: 'def parse_version(v):\n    pass\n\ndef newest(versions):\n    pass\n',
      test: c`assert parse_version("1.10.2") == (1, 10, 2) and parse_version("2.1") == (2, 1, 0) and parse_version("3") == (3, 0, 0)
assert newest(["1.9.9", "1.10.0", "1.2.11"]) == "1.10.0" and newest(["2.0", "2.0.1", "1.99"]) == "2.0.1"`, solution: 'def parse_version(v):\n    parts = [int(p) for p in v.split(".")]\n    return tuple(parts + [0] * (3 - len(parts)))\n\ndef newest(versions):\n    return max(versions, key=parse_version)' } },
    { exercise: { task: { en: 'Write `bump(version, part)` for semantic versioning: part "major" → (X+1).0.0, "minor" → X.(Y+1).0, "patch" → X.Y.(Z+1). Unknown part → ValueError.', hi: 'Semantic versioning ke liye `bump(version, part)` likho: part "major" → (X+1).0.0, "minor" → X.(Y+1).0, "patch" → X.Y.(Z+1). Anjaan part → ValueError.' }, starter: 'def bump(version, part):\n    pass\n',
      test: c`assert bump("1.4.7", "major") == "2.0.0" and bump("1.4.7", "minor") == "1.5.0" and bump("1.4.7", "patch") == "1.4.8" and bump("0.9.9", "patch") == "0.9.10"
try:
    bump("1.0.0", "huge"); ok = False
except ValueError:
    ok = True
assert ok`, solution: 'def bump(version, part):\n    major, minor, patch = (int(x) for x in version.split("."))\n    if part == "major":\n        return f"{major + 1}.0.0"\n    if part == "minor":\n        return f"{major}.{minor + 1}.0"\n    if part == "patch":\n        return f"{major}.{minor}.{patch + 1}"\n    raise ValueError(f"unknown part: {part}")' } },
    { exercise: { task: { en: 'Check version specifiers: `satisfies(version, spec)` where spec is comma-separated conditions using `==`, `>=`, `<=`, `>`, `<`, `!=` (e.g. ">=2.0,<3"). Compare as version tuples (reuse the idea of `parse_version`).', hi: 'Version specifiers jaancho: `satisfies(version, spec)` jahan spec `==`, `>=`, `<=`, `>`, `<`, `!=` wali comma se alag conditions hain (jaise ">=2.0,<3"). Version tuples ki tarah compare karo (`parse_version` ka vichaar dobara use karo).' }, starter: 'import operator\n\ndef satisfies(version, spec):\n    pass\n',
      test: c`assert satisfies("2.2.1", ">=2.0,<3") and not satisfies("3.0", ">=2.0,<3") and satisfies("1.10", ">1.9") and not satisfies("1.4.0", "!=1.4") and satisfies("2.0", "==2") and satisfies("5.1", "")`, solution: 'import operator\n\nOPS = [(">=", operator.ge), ("<=", operator.le), ("==", operator.eq), ("!=", operator.ne), (">", operator.gt), ("<", operator.lt)]\n\ndef _v(text):\n    parts = [int(p) for p in text.strip().split(".")]\n    return tuple(parts + [0] * (3 - len(parts)))\n\ndef satisfies(version, spec):\n    for cond in filter(None, (c.strip() for c in spec.split(","))):\n        for symbol, op in OPS:\n            if cond.startswith(symbol):\n                if not op(_v(version), _v(cond[len(symbol):])):\n                    return False\n                break\n    return True' } },
    { exercise: { task: { en: 'Read a requirements file: `parse_requirements(text)` returns a dict package (lower-case) → spec string ("" if none), ignoring blank lines, comments (whole-line "#" and anything after " #"), and lines starting with "-" (like "-r other.txt").', hi: 'Requirements file padho: `parse_requirements(text)` dict package (lowercase) → spec string (na ho to "") lautaye, khaali lines, comments (poori line "#" aur " #" ke baad sab), aur "-" se shuru lines (jaise "-r other.txt") chhod kar.' }, starter: 'import re\n\ndef parse_requirements(text):\n    pass\n',
      test: c`txt = """# web
requests>=2.31
Django==5.0.6   # pinned
-r dev.txt

numpy
pandas>=2.2,<3
"""
assert parse_requirements(txt) == {"requests": ">=2.31", "django": "==5.0.6", "numpy": "", "pandas": ">=2.2,<3"}`, solution: 'import re\n\ndef parse_requirements(text):\n    out = {}\n    for line in text.splitlines():\n        line = line.split(" #")[0].strip()\n        if not line or line.startswith(("#", "-")):\n            continue\n        m = re.match(r"([A-Za-z0-9_.\\-]+)\\s*(.*)", line)\n        out[m.group(1).lower()] = m.group(2).replace(" ", "")\n    return out' } },
    { exercise: { task: { en: 'Install order: `install_order(deps)` where deps maps package → set of packages it needs, returns an order in which every dependency comes before its dependents, using `graphlib.TopologicalSorter`. A cycle should raise `graphlib.CycleError`.', hi: 'Install kram: `install_order(deps)` jahan deps package → zaroori packages ka set hai, aisa kram lautaye jismein har dependency apne dependents se pehle aaye, `graphlib.TopologicalSorter` se. Cycle par `graphlib.CycleError` aana chahiye.' }, starter: 'from graphlib import TopologicalSorter\n\ndef install_order(deps):\n    pass\n',
      test: c`import graphlib
deps = {"app": {"flask", "sqlalchemy"}, "flask": {"werkzeug", "jinja2"}, "jinja2": {"markupsafe"}, "werkzeug": set(), "sqlalchemy": set(), "markupsafe": set()}
order = install_order(deps)
pos = {p: i for i, p in enumerate(order)}
assert set(order) == set(deps) and all(pos[d] < pos[p] for p, ds in deps.items() for d in ds)
try:
    install_order({"a": {"b"}, "b": {"a"}}); ok = False
except graphlib.CycleError:
    ok = True
assert ok`, solution: 'from graphlib import TopologicalSorter\n\ndef install_order(deps):\n    return list(TopologicalSorter(deps).static_order())' } },
    { exercise: { task: { en: 'Write `build_parser()` for a command-line tool "marks": a positional `file`, an option `--top` (int, default 3), a flag `--csv`, and `--sort` with choices "name"/"marks" (default "marks"). Return the parser; test with `parse_args([...])`.', hi: 'Command-line tool "marks" ke liye `build_parser()` likho: positional `file`, option `--top` (int, default 3), flag `--csv`, aur choices "name"/"marks" wala `--sort` (default "marks"). Parser lautao; `parse_args([...])` se test karo.' }, starter: 'import argparse\n\ndef build_parser():\n    pass\n',
      test: c`p = build_parser()
a = p.parse_args(["results.csv"])
assert (a.file, a.top, a.csv, a.sort) == ("results.csv", 3, False, "marks") and p.prog == "marks"
b = p.parse_args(["r.csv", "--top", "5", "--csv", "--sort", "name"])
assert (b.top, b.csv, b.sort) == (5, True, "name")
import contextlib, io
with contextlib.redirect_stderr(io.StringIO()):
    try:
        p.parse_args(["r.csv", "--sort", "age"]); ok = False
    except SystemExit as e:
        ok = e.code == 2
assert ok`, solution: 'import argparse\n\ndef build_parser():\n    p = argparse.ArgumentParser(prog="marks", description="Show top students from a marks file")\n    p.add_argument("file")\n    p.add_argument("--top", type=int, default=3)\n    p.add_argument("--csv", action="store_true")\n    p.add_argument("--sort", choices=["name", "marks"], default="marks")\n    return p' } },
    { exercise: { task: { en: 'Subcommands like git: `main(argv)` for a notes tool with `add TEXT` (appends to the global `NOTES` list, prints "added") and `list` (prints each note numbered "1. …"), and an optional global `--upper` flag that upper-cases printed output. Return 0 on success; if argparse rejects the arguments return its exit code (catch SystemExit).', hi: 'Git jaise subcommands: notes tool ke liye `main(argv)` jisme `add TEXT` (global `NOTES` list mein jode, "added" print kare) aur `list` (har note "1. …" numbered print kare) ho, aur optional global `--upper` flag jo print output upper-case kare. Safalta par 0; argparse arguments mana kare to uska exit code lautao (SystemExit pakdo).' }, starter: 'import argparse\n\nNOTES = []\n\ndef main(argv):\n    pass\n',
      test: c`import contextlib, io
assert main(["add", "buy milk"]) == 0 and main(["add", "learn argparse"]) == 0 and NOTES == ["buy milk", "learn argparse"]
out = io.StringIO()
with contextlib.redirect_stdout(out):
    assert main(["--upper", "list"]) == 0
assert out.getvalue() == "1. BUY MILK\n2. LEARN ARGPARSE\n"
with contextlib.redirect_stderr(io.StringIO()):
    assert main(["remove"]) == 2 and main([]) == 2`, solution: 'import argparse\n\nNOTES = []\n\ndef main(argv):\n    parser = argparse.ArgumentParser(prog="notes")\n    parser.add_argument("--upper", action="store_true")\n    sub = parser.add_subparsers(dest="command", required=True)\n    add = sub.add_parser("add")\n    add.add_argument("text")\n    sub.add_parser("list")\n    try:\n        args = parser.parse_args(argv)\n    except SystemExit as e:\n        return e.code\n    show = (lambda s: s.upper()) if args.upper else (lambda s: s)\n    if args.command == "add":\n        NOTES.append(args.text)\n        print(show("added"))\n    else:\n        for i, note in enumerate(NOTES, 1):\n            print(show(f"{i}. {note}"))\n    return 0' } },
    { exercise: { task: { en: 'Unix-style filter: `total_from(stream)` reads numbers, one per line, from a text stream (like `sys.stdin`), skipping blank lines and lines starting with "#", and returns their sum. Then `main()` would call `print(total_from(sys.stdin))` so it works with pipes: `cat marks.txt | python total.py`.', hi: 'Unix jaisa filter: `total_from(stream)` text stream (jaise `sys.stdin`) se har line ek number padhe, khaali aur "#" se shuru lines chhod kar, aur unka jod lautaye. Phir `main()` `print(total_from(sys.stdin))` bulaayega taaki pipes ke saath chale: `cat marks.txt | python total.py`.' }, starter: 'import sys\n\ndef total_from(stream):\n    pass\n',
      test: c`import io
assert total_from(io.StringIO("10\n20\n\n# comment\n12.5\n")) == 42.5 and total_from(io.StringIO("")) == 0`, solution: 'import sys\n\ndef total_from(stream):\n    total = 0\n    for line in stream:\n        line = line.strip()\n        if line and not line.startswith("#"):\n            total += float(line)\n    return total\n\ndef main():\n    print(total_from(sys.stdin))' } },
    { exercise: { task: { en: 'Write `env_report()` returning a dict: "platform" (friendly name: "Linux", "Windows", "macOS", "Browser (WebAssembly)" for sys.platform "linux"/"win32"/"darwin"/"emscripten", else the raw value), "python" ("3.12" style from `sys.version_info`), "cpus" (`os.cpu_count()` or 1).', hi: '`env_report()` likho jo dict lautaye: "platform" (dosti bhara naam: sys.platform "linux"/"win32"/"darwin"/"emscripten" ke liye "Linux", "Windows", "macOS", "Browser (WebAssembly)", warna kachchi value), "python" (`sys.version_info` se "3.12" jaisa), "cpus" (`os.cpu_count()` ya 1).' }, starter: 'import os\nimport sys\n\ndef env_report():\n    pass\n',
      test: c`import sys, os
r = env_report()
names = {"linux": "Linux", "win32": "Windows", "darwin": "macOS", "emscripten": "Browser (WebAssembly)"}
assert r["platform"] == names.get(sys.platform, sys.platform) and r["python"] == f"{sys.version_info.major}.{sys.version_info.minor}" and r["cpus"] == (os.cpu_count() or 1)`, solution: 'import os\nimport sys\n\nNAMES = {"linux": "Linux", "win32": "Windows", "darwin": "macOS", "emscripten": "Browser (WebAssembly)"}\n\ndef env_report():\n    return {\n        "platform": NAMES.get(sys.platform, sys.platform),\n        "python": f"{sys.version_info.major}.{sys.version_info.minor}",\n        "cpus": os.cpu_count() or 1,\n    }' } },
    { exercise: { task: { en: 'Project scaffold: `scaffold(root, name)` creates the standard layout: `pyproject.toml` (with `name = "<name>"` and `version = "0.1.0"` under `[project]`), `README.md` ("# <name>"), `.gitignore` (lines ".venv/", "__pycache__/", ".env"), `src/<name>/__init__.py`, `src/<name>/core.py`, `tests/test_core.py`. Return the sorted list of created file paths relative to root (with "/").', hi: 'Project scaffold: `scaffold(root, name)` standard dhaancha banaye: `pyproject.toml` (`[project]` ke neeche `name = "<name>"` aur `version = "0.1.0"`), `README.md` ("# <name>"), `.gitignore` (lines ".venv/", "__pycache__/", ".env"), `src/<name>/__init__.py`, `src/<name>/core.py`, `tests/test_core.py`. Root ke relative bani file paths ki sorted list ("/" ke saath) lautao.' }, starter: 'from pathlib import Path\n\ndef scaffold(root, name):\n    pass\n',
      test: c`import tomllib
from pathlib import Path
files = scaffold("proj1", "shopkit")
assert files == [".gitignore", "README.md", "pyproject.toml", "src/shopkit/__init__.py", "src/shopkit/core.py", "tests/test_core.py"]
meta = tomllib.loads(Path("proj1/pyproject.toml").read_text())["project"]
assert meta == {"name": "shopkit", "version": "0.1.0"} and ".env" in Path("proj1/.gitignore").read_text().split()`, solution: 'from pathlib import Path\n\ndef scaffold(root, name):\n    base = Path(root)\n    files = {\n        "pyproject.toml": f\'[project]\\nname = "{name}"\\nversion = "0.1.0"\\n\',\n        "README.md": f"# {name}\\n",\n        ".gitignore": ".venv/\\n__pycache__/\\n.env\\n",\n        f"src/{name}/__init__.py": "",\n        f"src/{name}/core.py": "",\n        "tests/test_core.py": "",\n    }\n    for rel, text in files.items():\n        path = base / rel\n        path.parent.mkdir(parents=True, exist_ok=True)\n        path.write_text(text)\n    return sorted(p.relative_to(base).as_posix() for p in base.rglob("*") if p.is_file())' } },
    { exercise: { task: { en: 'Lazy plugins: `load_plugins(names)` imports each module name with `importlib.import_module`, keeps those that import successfully and have a callable `register` attribute, and returns `(loaded, failed)` lists of names (failed = import errors or no `register`).', hi: 'Lazy plugins: `load_plugins(names)` har module naam `importlib.import_module` se import kare, jo safalta se import hon aur jinme callable `register` attribute ho unhe rakhe, aur naamon ki `(loaded, failed)` lists lautaye (failed = import errors ya `register` nahi).' }, starter: 'import importlib\n\ndef load_plugins(names):\n    pass\n',
      test: c`import sys, types
plug = types.ModuleType("plug_ok"); plug.register = lambda: "hi"; sys.modules["plug_ok"] = plug
bad = types.ModuleType("plug_noreg"); sys.modules["plug_noreg"] = bad
assert load_plugins(["plug_ok", "plug_noreg", "no_such_plugin_xyz", "json"]) == (["plug_ok"], ["plug_noreg", "no_such_plugin_xyz", "json"])`, solution: 'import importlib\n\ndef load_plugins(names):\n    loaded, failed = [], []\n    for name in names:\n        try:\n            module = importlib.import_module(name)\n        except ImportError:\n            failed.append(name)\n            continue\n        if callable(getattr(module, "register", None)):\n            loaded.append(name)\n        else:\n            failed.append(name)\n    return loaded, failed' } },
    { exercise: { task: { en: 'Relative imports, resolved: write `resolve(name, package)` turning a relative module name into an absolute one, the way Python does for `from .x import y` inside `package`: one leading dot = the package itself, each extra dot goes one level up ("..utils" in "shop.cart" → "shop.utils"). A name without dots is returned unchanged; going above the top raises ImportError.', hi: 'Relative imports hal karo: `resolve(name, package)` likho jo relative module naam ko absolute banaye, jaise Python `package` ke andar `from .x import y` ke liye karta hai: ek aage ka dot = package khud, har extra dot ek level upar ("shop.cart" mein "..utils" → "shop.utils"). Bina dots wala naam waisa hi lautao; sabse upar se upar jaane par ImportError.' }, starter: 'def resolve(name, package):\n    pass\n',
      test: c`import importlib.util
cases = [(".pricing", "shopkit"), ("..utils", "shop.cart"), (".", "shop.cart"), ("...core", "a.b.c"), ("json", "anything")]
assert [resolve(n, p) for n, p in cases] == ["shopkit.pricing", "shop.utils", "shop.cart", "a.core", "json"]
assert all(resolve(n, p) == importlib.util.resolve_name(n, p) for n, p in cases)
try:
    resolve("...x", "a.b"); ok = False
except ImportError:
    ok = True
assert ok`, solution: 'def resolve(name, package):\n    if not name.startswith("."):\n        return name\n    level = len(name) - len(name.lstrip("."))\n    parts = package.split(".")\n    if level - 1 >= len(parts):\n        raise ImportError("attempted relative import beyond top-level package")\n    base = parts[: len(parts) - (level - 1)]\n    rest = name[level:]\n    return ".".join(base + ([rest] if rest else []))' } },
  ],
};
