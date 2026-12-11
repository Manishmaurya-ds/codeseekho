// Python › Advanced Python › 8. Introspection, dynamic imports, functools/operator power tools, eval/exec and the ast module. Original lesson for CodeSeekho.
const c = String.raw;

export default {
  id: 'introspection-dynamic',
  title: { en: 'Introspection and dynamic code: inspect, importlib, partial, singledispatch, operator, eval/exec and ast', hi: 'Introspection aur dynamic code: inspect, importlib, partial, singledispatch, operator, eval/exec aur ast' },
  blocks: [
    { en: `Python can **look at itself while it runs**: what type is this object, what methods does it have, what parameters does this function take, what does this code look like as a tree? This is called **introspection**, and together with **dynamic code** (importing modules by name, building functions on the fly) it is how frameworks work:

- **FastAPI** reads your function's parameters and type hints (with \`inspect\`) to build an API and its documentation automatically.
- **pytest** finds functions whose names start with \`test_\` and inspects their parameters to supply fixtures.
- **Django** and plugin systems import modules **by name** from settings (\`importlib.import_module\`).
- Linters, formatters and security scanners (**pylint, black, ruff, bandit**) read code as a syntax tree with the \`ast\` module.

| Tool | Gives you |
|---|---|
| \`type\`, \`isinstance\`, \`dir\`, \`vars\`, \`callable\`, \`hasattr\`/\`getattr\`/\`setattr\` | basic facts about any object (Built-in functions lesson) |
| \`inspect\` | signatures, parameters, docstrings, source, members of classes/modules |
| \`importlib.import_module("name")\`, \`sys.modules\` | import by a name known only at runtime; see what's loaded |
| \`functools.partial\` | a new function with some arguments pre-filled |
| \`functools.singledispatch\` | one function name, different code per argument **type** |
| \`operator\` (\`itemgetter\`, \`attrgetter\`, \`methodcaller\`, \`add\`, \`mul\`…) | fast ready-made functions instead of small lambdas |
| \`eval\`, \`exec\`, \`compile\` | run Python code from a string (**dangerous with user input**) |
| \`ast\` | parse code into a tree you can analyse or change, safely |`,
      hi: `Python **chalte waqt khud ko dekh sakta hai**: ye object kis type ka hai, iske methods kya hain, ye function kaunse parameters leta hai, ye code tree ki tarah kaisa dikhta hai? Ise **introspection** kehte hain, aur **dynamic code** (naam se modules import karna, turant functions banana) ke saath yahi frameworks ka tareeka hai:

- **FastAPI** aapke function ke parameters aur type hints (\`inspect\` se) padh kar API aur uska documentation apne aap banata hai.
- **pytest** \`test_\` se shuru hone wale functions dhoondhta hai aur fixtures dene ke liye unke parameters jaanchta hai.
- **Django** aur plugin systems settings se **naam se** modules import karte hain (\`importlib.import_module\`).
- Linters, formatters aur security scanners (**pylint, black, ruff, bandit**) \`ast\` module se code ko syntax tree ki tarah padhte hain.

| Tool | Kya deta hai |
|---|---|
| \`type\`, \`isinstance\`, \`dir\`, \`vars\`, \`callable\`, \`hasattr\`/\`getattr\`/\`setattr\` | kisi bhi object ki buniyaadi baatein (Built-in functions lesson) |
| \`inspect\` | signatures, parameters, docstrings, source, classes/modules ke members |
| \`importlib.import_module("name")\`, \`sys.modules\` | sirf runtime par pata naam se import; kya load hai dekhna |
| \`functools.partial\` | kuch arguments pehle se bhare naya function |
| \`functools.singledispatch\` | ek function naam, argument ke **type** ke hisaab se alag code |
| \`operator\` (\`itemgetter\`, \`attrgetter\`, \`methodcaller\`, \`add\`, \`mul\`…) | chhote lambdas ki jagah tez bane-banaye functions |
| \`eval\`, \`exec\`, \`compile\` | string se Python code chalana (**user input ke saath khatarnaak**) |
| \`ast\` | code ko tree mein parse karna jise surakshit roop se jaancha ya badla ja sake |` },

    { h: { en: 'inspect and importlib', hi: 'inspect aur importlib' } },
    { title: { en: 'Reading functions and importing by name', hi: 'Functions padhna aur naam se import karna' },
      code: c`import importlib
import inspect
import sys

def pay(amount: float, method: str = "upi", *, notify=True) -> str:
    """Charge the customer."""
    return f"{amount} via {method}"

sig = inspect.signature(pay)
print(list(sig.parameters), sig.parameters["method"].default, sig.return_annotation.__name__)
for name, p in sig.parameters.items():
    print(name, p.kind.name, p.annotation.__name__ if p.annotation is not inspect.Parameter.empty else "-")
print(inspect.getdoc(pay), pay.__name__)

bound = sig.bind(100, notify=False)
bound.apply_defaults()
print(bound.arguments)

math_mod = importlib.import_module("math")
median = getattr(importlib.import_module("statistics"), "median")
print(math_mod.sqrt(16), median([3, 1, 2]), "math" in sys.modules)

class Calc:
    def add(self, a, b): return a + b
    def mul(self, a, b): return a * b
    def _secret(self): pass

public = [n for n, m in inspect.getmembers(Calc, inspect.isfunction) if not n.startswith("_")]
print(public, getattr(Calc(), "mul")(3, 4), hasattr(Calc, "div"))` },
    { how: { en: `- **Line 9** \`inspect.signature\` describes a function's parameters → ['amount', 'method', 'notify'] upi str.
- **Lines 11–12** each parameter has a **kind** (positional-or-keyword, keyword-only after \`*\`, var-positional \`*args\`…), a default and an annotation → amount POSITIONAL_OR_KEYWORD float / method POSITIONAL_OR_KEYWORD str / notify KEYWORD_ONLY -.
- **Line 13** the docstring and name → Charge the customer. pay.
- **Lines 15–17** \`bind\` matches arguments to parameters exactly like a real call would (raising TypeError if they don't fit), then \`apply_defaults\` fills the rest → {'amount': 100, 'method': 'upi', 'notify': False}. Web frameworks do this to turn URL/query values into function arguments.
- **Lines 19–21** \`import_module\` takes the module name as a **string** (from a config file, a command-line option…), and \`getattr\` fetches a function by name → 4.0 2 True. \`sys.modules\` is the dict of modules already loaded.
- **Lines 23–29** list a class's public methods and call one chosen by name → ['add', 'mul'] 12 False. A command-line tool can map the word the user typed to a method this way (check it's allowed first!).`,
      hi: `- **Line 9** \`inspect.signature\` function ke parameters batata hai → ['amount', 'method', 'notify'] upi str.
- **Line 11–12** har parameter ka **kind** (positional-or-keyword, \`*\` ke baad keyword-only, var-positional \`*args\`…), default aur annotation hota hai → amount POSITIONAL_OR_KEYWORD float / method POSITIONAL_OR_KEYWORD str / notify KEYWORD_ONLY -.
- **Line 13** docstring aur naam → Charge the customer. pay.
- **Line 15–17** \`bind\` arguments ko parameters se bilkul asli call ki tarah milaata hai (fit na hon to TypeError), phir \`apply_defaults\` baaki bharta hai → {'amount': 100, 'method': 'upi', 'notify': False}. Web frameworks URL/query values ko function arguments banane ke liye yahi karte hain.
- **Line 19–21** \`import_module\` module ka naam **string** mein leta hai (config file, command-line option…), aur \`getattr\` naam se function laata hai → 4.0 2 True. \`sys.modules\` pehle se load modules ka dict hai.
- **Line 23–29** class ke public methods ki list aur naam se chuna ek bulao → ['add', 'mul'] 12 False. Command-line tool user ke type kiye shabd ko aise method se jod sakta hai (pehle jaancho ki allowed hai!).` } },

    { h: { en: 'functools and operator power tools', hi: 'functools aur operator ke taaqatwar tools' } },
    { title: { en: 'partial, singledispatch, itemgetter, attrgetter, methodcaller', hi: 'partial, singledispatch, itemgetter, attrgetter, methodcaller' },
      code: c`from collections import namedtuple
from functools import partial, reduce, singledispatch
from operator import add, attrgetter, itemgetter, methodcaller, mul

students = [("Asha", 91, "Patna"), ("Ravi", 78, "Delhi"), ("Meena", 91, "Agra")]
print(sorted(students, key=itemgetter(1, 0)))
print(list(map(itemgetter(0), students)))

P = namedtuple("P", "name age")
people = [P("Kiran", 30), P("Arjun", 25)]
print([p.name for p in sorted(people, key=attrgetter("age"))])
print(list(map(methodcaller("replace", "a", "@"), ["banana", "data"])))
print(reduce(mul, range(1, 6)), reduce(add, [[1], [2, 3]]))

from_binary = partial(int, base=2)
print(from_binary("1010"), from_binary.keywords)

@singledispatch
def describe(x):
    return f"something: {x!r}"

@describe.register
def _(x: int):
    return f"int with {len(str(abs(x)))} digits"

@describe.register
def _(x: list):
    return f"list of {len(x)}"

@describe.register(str)
def _(x):
    return f"text '{x}'"

print([describe(v) for v in [12345, [1, 2], "hi", 2.5, True]])` },
    { how: { en: `- **Line 6** \`itemgetter(1, 0)\` = \`lambda s: (s[1], s[0])\`: sort by marks, then name → [('Ravi', 78, 'Delhi'), ('Asha', 91, 'Patna'), ('Meena', 91, 'Agra')].
- **Line 7** pick one field from each row → ['Asha', 'Ravi', 'Meena'].
- **Line 11** \`attrgetter("age")\` reads an attribute (works with dotted paths like "address.city") → ['Arjun', 'Kiran'].
- **Line 12** \`methodcaller("replace", "a", "@")\` = \`lambda s: s.replace("a", "@")\` → ['b@n@n@', 'd@t@'].
- **Line 13** operator functions are the operators as functions: 5! = 120 and list concatenation → 120 [1, 2, 3].
- **Lines 15–16** \`partial\` fixes some arguments, giving a new function: a "from binary" converter → 10 {'base': 2}. Common with callbacks (\`button.on_click(partial(save, file="a.txt"))\`) and \`map\`.
- **Lines 18–33** \`singledispatch\` chooses the implementation by the **type of the first argument**; register with a type hint or \`register(type)\`. Unregistered types use the base function. Note \`True\` is an \`int\` (bool is a subclass) → ['int with 5 digits', 'list of 2', "text 'hi'", 'something: 2.5', 'int with 1 digits']. It replaces long \`if isinstance(...) elif isinstance(...)\` chains, and lets other modules add support for their own types. (\`functools.singledispatchmethod\` does the same for methods.)`,
      hi: `- **Line 6** \`itemgetter(1, 0)\` = \`lambda s: (s[1], s[0])\`: marks phir naam se sort → [('Ravi', 78, 'Delhi'), ('Asha', 91, 'Patna'), ('Meena', 91, 'Agra')].
- **Line 7** har row se ek field → ['Asha', 'Ravi', 'Meena'].
- **Line 11** \`attrgetter("age")\` attribute padhta hai ("address.city" jaise dotted paths bhi) → ['Arjun', 'Kiran'].
- **Line 12** \`methodcaller("replace", "a", "@")\` = \`lambda s: s.replace("a", "@")\` → ['b@n@n@', 'd@t@'].
- **Line 13** operator functions operators hi hain functions ki tarah: 5! = 120 aur list jodna → 120 [1, 2, 3].
- **Line 15–16** \`partial\` kuch arguments fix karke naya function deta hai: "binary se" converter → 10 {'base': 2}. Callbacks (\`button.on_click(partial(save, file="a.txt"))\`) aur \`map\` ke saath aam.
- **Line 18–33** \`singledispatch\` **pehle argument ke type** se implementation chunta hai; type hint ya \`register(type)\` se register karo. Bina register types base function use karte hain. Dhyaan do \`True\` \`int\` hai (bool subclass hai) → ['int with 5 digits', 'list of 2', "text 'hi'", 'something: 2.5', 'int with 1 digits']. Ye lambi \`if isinstance(...) elif isinstance(...)\` chains ki jagah leta hai, aur doosre modules ko apne types ka support jodne deta hai. (\`functools.singledispatchmethod\` methods ke liye yahi karta hai.)` } },

    { h: { en: 'eval, exec and the ast module', hi: 'eval, exec aur ast module' } },
    { title: { en: 'Code as text, and code as a tree', hi: 'Code text ki tarah, aur code tree ki tarah' },
      code: c`import ast

print(eval("2 * (3 + 4)"), eval("x * 2", {"__builtins__": {}}, {"x": 21}))
ns = {}
exec("total = 0\nfor i in range(5):\n    total += i", ns)
print(ns["total"])
formula = compile("a + b", "<formula>", "eval")
print(eval(formula, {"a": 2, "b": 3}))

source = '''
import os
def area(r):
    return 3.14 * r * r
def greet(name):
    print("hi", name)
class Shape:
    def perimeter(self):
        return 0
'''
tree = ast.parse(source)
funcs = [n.name for n in ast.walk(tree) if isinstance(n, ast.FunctionDef)]
imports = [a.name for n in ast.walk(tree) if isinstance(n, ast.Import) for a in n.names]
calls = sorted({n.func.id for n in ast.walk(tree) if isinstance(n, ast.Call) and isinstance(n.func, ast.Name)})
print(funcs, imports, calls)
print(type(ast.parse("x + 1", mode="eval").body).__name__)
print(ast.unparse(ast.parse("y=(1+2)*x")))` },
    { how: { en: `- **Line 3** \`eval\` computes an **expression** from a string → 14. The second argument is the globals: emptying \`__builtins__\` blocks names like \`open\`, but this is **not** a real sandbox: clever input can still escape. Never \`eval\` text from users; use \`ast.literal_eval\` for data or a proper parser.
- **Lines 4–6** \`exec\` runs **statements** (loops, assignments) inside a namespace dict → 10. Used by tools like Jupyter and template engines; again, never on untrusted text.
- **Lines 7–8** \`compile\` turns text into a code object once, so it can be run many times faster (a formula in a spreadsheet app) → 5.
- **Lines 10–24** \`ast.parse\` turns code into a **tree of nodes** **without running it**. \`ast.walk\` visits every node, so we can list function definitions, imports and the names of called functions → ['area', 'greet', 'perimeter'] ['os'] ['print']. That's how a linter warns "unused import" or a security scanner finds \`eval(\` calls.
- **Line 25** an expression's tree: \`x + 1\` is a **BinOp** (binary operation) node → BinOp.
- **Line 26** \`ast.unparse\` turns a tree back into tidy code → y = (1 + 2) * x. Code formatters and refactoring tools change the tree and write it back.`,
      hi: `- **Line 3** \`eval\` string se **expression** nikaalta hai → 14. Doosra argument globals hai: \`__builtins__\` khaali karne se \`open\` jaise naam ruk jaate hain, par ye asli sandbox **nahi** hai: chalaak input phir bhi nikal sakta hai. Users ke text par kabhi \`eval\` mat karo; data ke liye \`ast.literal_eval\` ya sahi parser use karo.
- **Line 4–6** \`exec\` namespace dict ke andar **statements** (loops, assignments) chalata hai → 10. Jupyter aur template engines jaise tools use karte hain; phir se, anjaan text par kabhi nahi.
- **Line 7–8** \`compile\` text ko ek baar code object banata hai, taaki kai baar tez chale (spreadsheet app ka formula) → 5.
- **Line 10–24** \`ast.parse\` code ko **chalaaye bina** **nodes ke tree** mein badalta hai. \`ast.walk\` har node par jaata hai, isliye function definitions, imports aur bulaye functions ke naam nikaal sakte hain → ['area', 'greet', 'perimeter'] ['os'] ['print']. Linter isi tarah "unused import" chetaata hai ya security scanner \`eval(\` calls dhoondhta hai.
- **Line 25** expression ka tree: \`x + 1\` ek **BinOp** (binary operation) node → BinOp.
- **Line 26** \`ast.unparse\` tree ko wapas saaf code banata hai → y = (1 + 2) * x. Code formatters aur refactoring tools tree badal kar wapas likhte hain.` } },

    { title: { en: 'Under the hood: bytecode, reference counts, tracebacks and C libraries', hi: 'Andar se: bytecode, reference counts, tracebacks aur C libraries' },
      code: c`import dis
import sys
import traceback

def add_gst(price):
    return price * 1.18

names = [ins.opname for ins in dis.get_instructions(add_gst)]
print("BINARY_OP" in names or "BINARY_MULTIPLY" in names, names[-1])

data = [1, 2, 3]
alias = data
print(sys.getrefcount(data) >= 3)          # data, alias, and the call's own temporary reference

try:
    {"a": 1}["b"]
except KeyError:
    report = traceback.format_exc()
print(report.strip().splitlines()[-1])` },
    { how: { en: `- **Lines 8–9** Python first compiles your code to **bytecode**, simple instructions for its virtual machine; \`dis.dis(add_gst)\` prints them (\`LOAD_FAST price\`, \`BINARY_OP *\`, \`RETURN_VALUE\`…). Exact names change between Python versions, so we only check that a multiply instruction exists and see the last one → True RETURN_VALUE.
- **Lines 11–13** CPython frees an object when nothing refers to it any more (**reference counting**, plus a garbage collector for cycles); \`sys.getrefcount\` shows the current count → True. \`weakref\` (OOP internals lesson) refers to an object **without** increasing this count.
- **Lines 15–19** \`traceback.format_exc()\` turns the current exception into the text you normally see on screen, ready to write to a log file or send to an error-tracking service → KeyError: 'b'.
- **C libraries:** the \`ctypes\` module (on your computer) can call functions inside C libraries directly, e.g. \`ctypes.CDLL(ctypes.util.find_library("c")).abs(-5)\`; bigger projects use Cython, pybind11 or Rust (PyO3) to write fast extensions. This is how NumPy and pandas get their speed.
- \`importlib.reload(module)\` re-runs an already imported module, handy in a notebook after you edit its file.`,
      hi: `- **Line 8–9** Python pehle aapke code ko **bytecode** mein compile karta hai, apni virtual machine ke saadhe instructions; \`dis.dis(add_gst)\` unhe print karta hai (\`LOAD_FAST price\`, \`BINARY_OP *\`, \`RETURN_VALUE\`…). Sahi naam Python versions ke beech badalte hain, isliye sirf jaanchte hain ki guna wala instruction hai aur aakhri dekhte hain → True RETURN_VALUE.
- **Line 11–13** CPython object ko tab free karta hai jab use koi refer na kare (**reference counting**, cycles ke liye garbage collector bhi); \`sys.getrefcount\` abhi ki ginti dikhata hai → True. \`weakref\` (OOP internals lesson) object ko ye ginti **badhaaye bina** refer karta hai.
- **Line 15–19** \`traceback.format_exc()\` abhi ke exception ko wahi text banata hai jo aam taur par screen par dikhta hai, log file mein likhne ya error-tracking service ko bhejne ke liye taiyaar → KeyError: 'b'.
- **C libraries:** \`ctypes\` module (apne computer par) C libraries ke andar ke functions seedhe bula sakta hai, jaise \`ctypes.CDLL(ctypes.util.find_library("c")).abs(-5)\`; bade projects tez extensions ke liye Cython, pybind11 ya Rust (PyO3) use karte hain. NumPy aur pandas ki speed yahin se aati hai.
- \`importlib.reload(module)\` pehle se import module dobara chalata hai, notebook mein uski file badalne ke baad kaam ka.` } },

    { h: { en: 'Practice: quick check', hi: 'Practice: jaldi check' } },
    { quiz: [
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'from operator import itemgetter\nprint(sorted([(2, "b"), (1, "z"), (2, "a")], key=itemgetter(0)))', answer: "[(1, 'z'), (2, 'b'), (2, 'a')]", out: true, why: { en: 'Stable sort by the first item only.', hi: 'Sirf pehle item se stable sort.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'from functools import partial\npower = partial(pow, exp=2)\nprint(power(base=7))', answer: '49', out: true, why: { en: 'exp is fixed to 2.', hi: 'exp 2 par fix hai.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'import inspect\ndef f(a, b=2, *args, c, **kw): pass\nprint(list(inspect.signature(f).parameters))', answer: "['a', 'b', 'args', 'c', 'kw']", out: true, why: { en: 'All parameters in order.', hi: 'Saare parameters kram se.' } },
      { q: { en: 'Which is safe for turning user text like "[1, 2]" into a list?', hi: '"[1, 2]" jaise user text ko list banane ke liye surakshit kaunsa?' }, options: ['ast.literal_eval', 'eval', 'exec'], answer: 0, why: { en: 'It accepts only literals.', hi: 'Ye sirf literals leta hai.' } },
      { q: { en: 'What does `ast.parse(code)` do with the code?', hi: '`ast.parse(code)` code ke saath kya karta hai?' }, options: [{ en: 'Builds a syntax tree without running it', hi: 'Chalaaye bina syntax tree banata hai' }, { en: 'Runs it', hi: 'Chalata hai' }, { en: 'Compiles it to machine code', hi: 'Machine code banata hai' }], answer: 0, why: { en: 'Nothing is executed.', hi: 'Kuch nahi chalta.' } },
    ] },

    { h: { en: 'Practice: write the code', hi: 'Practice: code likho' } },
    { exercise: { task: { en: 'Write `describe_function(func)` returning a list of strings, one per parameter, like `"amount: float = (required)"` / `"method: str = upi"` (use "any" when there is no annotation and "(required)" when there is no default).', hi: '`describe_function(func)` likho jo har parameter ki ek string ki list lautaye, jaise `"amount: float = (required)"` / `"method: str = upi"` (annotation na ho to "any", default na ho to "(required)").' }, starter: 'import inspect\n\ndef describe_function(func):\n    pass\n',
      test: c`def pay(amount: float, method: str = "upi", note=None): pass
assert describe_function(pay) == ["amount: float = (required)", "method: str = upi", "note: any = None"]
assert describe_function(lambda: 0) == []`, solution: 'import inspect\n\ndef describe_function(func):\n    out = []\n    for name, p in inspect.signature(func).parameters.items():\n        kind = p.annotation.__name__ if p.annotation is not inspect.Parameter.empty else "any"\n        default = "(required)" if p.default is inspect.Parameter.empty else p.default\n        out.append(f"{name}: {kind} = {default}")\n    return out' } },
    { exercise: { task: { en: 'Mini FastAPI: `call_with_query(func, query)` converts string values from a query dict into the types given by the function\'s annotations (int, float, bool where "true"/"1" is True, str), ignores unknown keys, uses defaults for missing optional parameters, and calls the function.', hi: 'Mini FastAPI: `call_with_query(func, query)` query dict ki string values ko function ke annotations ke types (int, float, bool jahan "true"/"1" True ho, str) mein badle, anjaan keys chhode, gayab optional parameters ke defaults use kare, aur function bulaye.' }, starter: 'import inspect\n\ndef call_with_query(func, query):\n    pass\n',
      test: c`def search(q: str, page: int = 1, price_max: float = 1e9, in_stock: bool = False):
    return (q, page, price_max, in_stock)
assert call_with_query(search, {"q": "pen", "page": "3", "in_stock": "true", "junk": "x"}) == ("pen", 3, 1e9, True)
assert call_with_query(search, {"q": "bag", "price_max": "499.5", "in_stock": "0"}) == ("bag", 1, 499.5, False)`, solution: 'import inspect\n\ndef _convert(value, kind):\n    if kind is bool:\n        return value.lower() in ("true", "1", "yes")\n    if kind in (int, float, str):\n        return kind(value)\n    return value\n\ndef call_with_query(func, query):\n    kwargs = {}\n    for name, p in inspect.signature(func).parameters.items():\n        if name in query:\n            kwargs[name] = _convert(query[name], p.annotation)\n    return func(**kwargs)' } },
    { exercise: { task: { en: 'Write `run_tests(namespace)` like a tiny pytest: find every callable in the dict whose name starts with "test_", call each (sorted by name), and return `(passed_names, failed_names)` where a test fails if it raises AssertionError.', hi: 'Chhote pytest jaisa `run_tests(namespace)` likho: dict mein "test_" se shuru hone wale har callable ko dhoondho, har ek bulao (naam ke kram se), aur `(passed_names, failed_names)` lautao jahan AssertionError dene wala test fail hai.' }, starter: 'def run_tests(namespace):\n    pass\n',
      test: c`def test_add(): assert 1 + 1 == 2
def test_bad(): assert 2 * 2 == 5
def helper(): raise RuntimeError("not a test")
test_value = 5
assert run_tests({"test_add": test_add, "test_bad": test_bad, "helper": helper, "test_value": test_value}) == (["test_add"], ["test_bad"])`, solution: 'def run_tests(namespace):\n    passed, failed = [], []\n    for name in sorted(namespace):\n        obj = namespace[name]\n        if name.startswith("test_") and callable(obj):\n            try:\n                obj()\n                passed.append(name)\n            except AssertionError:\n                failed.append(name)\n    return passed, failed' } },
    { exercise: { task: { en: 'Dynamic import: `load_function("module.path:function")` imports the module with `importlib.import_module` and returns the function (e.g. "statistics:median"). Raise ImportError with a clear message if the function doesn\'t exist.', hi: 'Dynamic import: `load_function("module.path:function")` `importlib.import_module` se module import kare aur function lautaye (jaise "statistics:median"). Function na ho to saaf message ke saath ImportError.' }, starter: 'import importlib\n\ndef load_function(spec):\n    pass\n',
      test: c`assert load_function("statistics:median")([5, 1, 3]) == 3 and load_function("os.path:join")("a", "b").endswith("b")
for bad in ["math:nothing", "no_such_module_xyz:f"]:
    try:
        load_function(bad); ok = False
    except ImportError:
        ok = True
    assert ok, bad`, solution: 'import importlib\n\ndef load_function(spec):\n    module_name, func_name = spec.split(":")\n    module = importlib.import_module(module_name)\n    try:\n        return getattr(module, func_name)\n    except AttributeError:\n        raise ImportError(f"{module_name} has no {func_name}") from None' } },
    { exercise: { task: { en: 'Command dispatcher by name: class `Shell` has methods `do_greet(name)` and `do_add(a, b)`. Write `Shell.run(line)` that splits the line, finds the method `do_<first word>` with `getattr` and calls it with the remaining words (numbers converted with int where possible); unknown → "unknown: <word>". Also `commands()` returning the sorted command names using `dir`.', hi: 'Naam se command dispatcher: class `Shell` mein `do_greet(name)` aur `do_add(a, b)` methods hain. `Shell.run(line)` likho jo line todkar `getattr` se `do_<pehla shabd>` method dhoondhe aur baaki shabdon ke saath bulaye (ho sake to numbers int mein); anjaan → "unknown: <word>". Saath mein `commands()` jo `dir` se sorted command naam lautaye.' }, starter: 'class Shell:\n    def do_greet(self, name):\n        return f"hello {name}"\n\n    def do_add(self, a, b):\n        return a + b\n',
      test: c`s = Shell()
assert s.run("greet Asha") == "hello Asha" and s.run("add 2 40") == 42 and s.run("fly away") == "unknown: fly" and s.commands() == ["add", "greet"]`, solution: 'class Shell:\n    def do_greet(self, name):\n        return f"hello {name}"\n\n    def do_add(self, a, b):\n        return a + b\n\n    def run(self, line):\n        word, *args = line.split()\n        method = getattr(self, f"do_{word}", None)\n        if method is None:\n            return f"unknown: {word}"\n        return method(*[int(a) if a.lstrip("-").isdigit() else a for a in args])\n\n    def commands(self):\n        return sorted(n[3:] for n in dir(self) if n.startswith("do_"))' } },
    { exercise: { task: { en: 'Use `itemgetter` (no lambda) to write `rank(rows)` sorting `(name, marks, age)` tuples by marks descending, then age ascending. Hint: sort twice (stable sort) or sort by age first then by marks with reverse.', hi: '`itemgetter` se (bina lambda) `rank(rows)` likho jo `(name, marks, age)` tuples ko marks ghatte kram, phir age badhte kram mein sort kare. Hint: do baar sort (stable sort) ya pehle age se phir marks se reverse.' }, starter: 'from operator import itemgetter\n\ndef rank(rows):\n    pass\n',
      test: c`import linecache
assert "lambda" not in "".join(linecache.getlines("main.py"))
rows = [("A", 90, 20), ("B", 95, 22), ("C", 90, 18), ("D", 95, 19)]
assert [r[0] for r in rank(rows)] == ["D", "B", "C", "A"]`, solution: 'from operator import itemgetter\n\ndef rank(rows):\n    by_age = sorted(rows, key=itemgetter(2))\n    return sorted(by_age, key=itemgetter(1), reverse=True)' } },
    { exercise: { task: { en: 'Write `cities(people)` returning the sorted unique cities of objects with a nested `address.city` attribute, using `attrgetter("address.city")` with `map`.', hi: '`attrgetter("address.city")` aur `map` se `cities(people)` likho jo nested `address.city` attribute wale objects ke sorted unique shahar lautaye.' }, starter: 'from operator import attrgetter\n\ndef cities(people):\n    pass\n',
      test: c`import linecache
assert "attrgetter(" in "".join(linecache.getlines("main.py"))
from types import SimpleNamespace as NS
ps = [NS(name="A", address=NS(city="Patna")), NS(name="B", address=NS(city="Agra")), NS(name="C", address=NS(city="Patna"))]
assert cities(ps) == ["Agra", "Patna"]`, solution: 'from operator import attrgetter\n\ndef cities(people):\n    return sorted(set(map(attrgetter("address.city"), people)))' } },
    { exercise: { task: { en: 'Write `clean_all(texts)` that applies `str.strip`, then `str.lower`, then replaces spaces with "_" to every text using `map` with `methodcaller` (no lambda, no comprehension).', hi: '`map` aur `methodcaller` se (bina lambda, bina comprehension) `clean_all(texts)` likho jo har text par `str.strip`, phir `str.lower`, phir spaces ko "_" se badle.' }, starter: 'from operator import methodcaller\n\ndef clean_all(texts):\n    pass\n',
      test: c`import linecache
src = "".join(linecache.getlines("main.py"))
assert "lambda" not in src and " for " not in src and "methodcaller(" in src
assert clean_all(["  Hello World ", "PYTHON  Rocks"]) == ["hello_world", "python__rocks"]`, solution: 'from operator import methodcaller\n\ndef clean_all(texts):\n    step1 = map(methodcaller("strip"), texts)\n    step2 = map(methodcaller("lower"), step1)\n    step3 = map(methodcaller("replace", " ", "_"), step2)\n    return list(step3)' } },
    { exercise: { task: { en: 'Use `functools.partial` to create `gst5`, `gst12` and `gst18` from `add_gst(amount, rate)` (returns amount × (1 + rate/100) rounded to 2), and `apply_all(amount)` returning a dict "5" / "12" / "18" → result.', hi: '`add_gst(amount, rate)` (amount × (1 + rate/100) 2 round) se `functools.partial` dwara `gst5`, `gst12` aur `gst18` banao, aur `apply_all(amount)` jo dict "5" / "12" / "18" → result lautaye.' }, starter: 'from functools import partial\n\ndef add_gst(amount, rate):\n    return round(amount * (1 + rate / 100), 2)\n',
      test: c`from functools import partial
assert isinstance(gst18, partial) and gst18(100) == 118.0 and gst5(200) == 210.0 and gst12(50) == 56.0
assert apply_all(1000) == {"5": 1050.0, "12": 1120.0, "18": 1180.0}`, solution: 'from functools import partial\n\ndef add_gst(amount, rate):\n    return round(amount * (1 + rate / 100), 2)\n\ngst5 = partial(add_gst, rate=5)\ngst12 = partial(add_gst, rate=12)\ngst18 = partial(add_gst, rate=18)\n\ndef apply_all(amount):\n    return {"5": gst5(amount), "12": gst12(amount), "18": gst18(amount)}' } },
    { exercise: { task: { en: 'Use `@singledispatch` to write `to_json_value(x)`: dates → ISO string, `Decimal` → float, sets → sorted list, lists/tuples → list of converted items, dicts → dict with converted values, anything else unchanged.', hi: '`@singledispatch` se `to_json_value(x)` likho: dates → ISO string, `Decimal` → float, sets → sorted list, lists/tuples → converted items ki list, dicts → converted values wala dict, baaki sab waisa hi.' }, starter: 'from datetime import date\nfrom decimal import Decimal\nfrom functools import singledispatch\n\ndef to_json_value(x):\n    pass\n',
      test: c`import json
from datetime import date
from decimal import Decimal
data = {"when": date(2025, 8, 15), "price": Decimal("99.50"), "tags": {"b", "a"}, "items": (1, [date(2024, 1, 2)]), "n": None}
assert to_json_value(data) == {"when": "2025-08-15", "price": 99.5, "tags": ["a", "b"], "items": [1, ["2024-01-02"]], "n": None}
assert json.loads(json.dumps(to_json_value(data)))["price"] == 99.5`, solution: 'from datetime import date\nfrom decimal import Decimal\nfrom functools import singledispatch\n\n@singledispatch\ndef to_json_value(x):\n    return x\n\n@to_json_value.register\ndef _(x: date):\n    return x.isoformat()\n\n@to_json_value.register\ndef _(x: Decimal):\n    return float(x)\n\n@to_json_value.register\ndef _(x: set):\n    return sorted(x)\n\n@to_json_value.register(list)\n@to_json_value.register(tuple)\ndef _(x):\n    return [to_json_value(i) for i in x]\n\n@to_json_value.register\ndef _(x: dict):\n    return {k: to_json_value(v) for k, v in x.items()}' } },
    { exercise: { task: { en: 'Safe calculator: `calculate(expr)` evaluates arithmetic with numbers, + - * / ** and brackets by **walking the AST** (`ast.parse(expr, mode="eval")`): handle `ast.Constant` (numbers only), `ast.BinOp` and `ast.UnaryOp` (minus). Anything else → ValueError. No `eval`.', hi: 'Surakshit calculator: `calculate(expr)` numbers, + - * / ** aur brackets wala hisaab **AST par chal kar** nikaale (`ast.parse(expr, mode="eval")`): `ast.Constant` (sirf numbers), `ast.BinOp` aur `ast.UnaryOp` (minus) sambhalo. Baaki sab → ValueError. `eval` nahi.' }, starter: 'import ast\nimport operator\n\ndef calculate(expr):\n    pass\n',
      test: c`import linecache
assert "eval(" not in "".join(linecache.getlines("main.py")).replace('mode="eval"', "")
assert calculate("2 * (3 + 4)") == 14 and calculate("-2 ** 2") == -4 and calculate("10 / 4") == 2.5 and calculate("1.5 + 2") == 3.5
for bad in ["__import__('os')", "x + 1", "'a' * 3", "[1, 2]"]:
    try:
        calculate(bad); ok = False
    except ValueError:
        ok = True
    assert ok, bad`, solution: 'import ast\nimport operator\n\nOPS = {ast.Add: operator.add, ast.Sub: operator.sub, ast.Mult: operator.mul, ast.Div: operator.truediv, ast.Pow: operator.pow}\n\ndef _calc(node):\n    if isinstance(node, ast.Constant) and type(node.value) in (int, float):\n        return node.value\n    if isinstance(node, ast.BinOp) and type(node.op) in OPS:\n        return OPS[type(node.op)](_calc(node.left), _calc(node.right))\n    if isinstance(node, ast.UnaryOp) and isinstance(node.op, ast.USub):\n        return -_calc(node.operand)\n    raise ValueError("not allowed")\n\ndef calculate(expr):\n    try:\n        tree = ast.parse(expr, mode="eval")\n    except SyntaxError as e:\n        raise ValueError("bad syntax") from e\n    return _calc(tree.body)' } },
    { exercise: { task: { en: 'Mini linter: `lint(source)` parses code with `ast` and returns a list of warnings sorted by line number: `"line N: avoid eval"` for calls to `eval`/`exec`, `"line N: bare except"` for `except:` without a type, and `"line N: function too long: name"` for functions with more than 5 statements in their body.', hi: 'Mini linter: `lint(source)` `ast` se code parse kare aur line number ke kram mein warnings ki list lautaye: `eval`/`exec` calls ke liye `"line N: avoid eval"`, bina type ke `except:` ke liye `"line N: bare except"`, aur body mein 5 se zyada statements wale functions ke liye `"line N: function too long: name"`.' }, starter: 'import ast\n\ndef lint(source):\n    pass\n',
      test: c`src = """x = eval(input())
def short():
    return 1
def long_one():
    a = 1
    b = 2
    c = 3
    d = 4
    e = 5
    return a
try:
    pass
except:
    exec("y = 1")
"""
assert lint(src) == ["line 1: avoid eval", "line 4: function too long: long_one", "line 13: bare except", "line 14: avoid eval"]
assert lint("print('ok')") == []`, solution: 'import ast\n\ndef lint(source):\n    found = []\n    for node in ast.walk(ast.parse(source)):\n        if isinstance(node, ast.Call) and isinstance(node.func, ast.Name) and node.func.id in ("eval", "exec"):\n            found.append((node.lineno, "avoid eval"))\n        elif isinstance(node, ast.ExceptHandler) and node.type is None:\n            found.append((node.lineno, "bare except"))\n        elif isinstance(node, ast.FunctionDef) and len(node.body) > 5:\n            found.append((node.lineno, f"function too long: {node.name}"))\n    return [f"line {n}: {msg}" for n, msg in sorted(found)]' } },
    { exercise: { task: { en: 'Write `code_summary(source)` returning a dict with sorted lists `"functions"`, `"classes"`, `"imports"` (module names from both `import x` and `from x import y`) and the number of `"lines"` of the source.', hi: '`code_summary(source)` likho jo dict lautaye jisme sorted lists `"functions"`, `"classes"`, `"imports"` (`import x` aur `from x import y` dono se module naam) aur source ki `"lines"` ki ginti ho.' }, starter: 'import ast\n\ndef code_summary(source):\n    pass\n',
      test: c`src = "import os, sys\nfrom collections import Counter\nclass A:\n    def m(self): pass\ndef f(): pass\nasync def g(): pass\n"
assert code_summary(src) == {"functions": ["f", "g", "m"], "classes": ["A"], "imports": ["collections", "os", "sys"], "lines": 6}`, solution: 'import ast\n\ndef code_summary(source):\n    tree = ast.parse(source)\n    functions, classes, imports = [], [], set()\n    for node in ast.walk(tree):\n        if isinstance(node, (ast.FunctionDef, ast.AsyncFunctionDef)):\n            functions.append(node.name)\n        elif isinstance(node, ast.ClassDef):\n            classes.append(node.name)\n        elif isinstance(node, ast.Import):\n            imports.update(a.name for a in node.names)\n        elif isinstance(node, ast.ImportFrom):\n            imports.add(node.module)\n    return {"functions": sorted(functions), "classes": sorted(classes), "imports": sorted(imports), "lines": len(source.splitlines())}' } },
    { exercise: { task: { en: 'Rename a variable with an `ast.NodeTransformer`: `rename(source, old, new)` returns new source (via `ast.unparse`) where every `ast.Name` with id `old` becomes `new` (function parameters named `old` too, via `ast.arg`).', hi: '`ast.NodeTransformer` se variable ka naam badlo: `rename(source, old, new)` naya source (`ast.unparse` se) lautaye jahan id `old` wala har `ast.Name` `new` ban jaaye (`old` naam ke function parameters bhi, `ast.arg` se).' }, starter: 'import ast\n\ndef rename(source, old, new):\n    pass\n',
      test: c`src = "def area(r):\n    return 3.14 * r * r\nr = 5\nprint(area(r))"
out = rename(src, "r", "radius")
assert out == "def area(radius):\n    return 3.14 * radius * radius\nradius = 5\nprint(area(radius))"
ns = {}
exec(out.replace("print", "result ="), ns)
assert round(ns["result"], 2) == 78.5`, solution: 'import ast\n\nclass _Renamer(ast.NodeTransformer):\n    def __init__(self, old, new):\n        self.old, self.new = old, new\n\n    def visit_Name(self, node):\n        if node.id == self.old:\n            node.id = self.new\n        return node\n\n    def visit_arg(self, node):\n        if node.arg == self.old:\n            node.arg = self.new\n        return node\n\ndef rename(source, old, new):\n    tree = _Renamer(old, new).visit(ast.parse(source))\n    return ast.unparse(tree)' } },
    { exercise: { task: { en: 'Formula engine for a spreadsheet: `compile_formula(text)` compiles an expression once with `compile(text, "<formula>", "eval")` and returns a function `f(**cells)` that evaluates it with **only** the cell values and the safe functions `min`, `max`, `round`, `abs` available (globals `{"__builtins__": {}}` plus those). Raise ValueError if the formula contains "__" (a simple guard).', hi: 'Spreadsheet ka formula engine: `compile_formula(text)` expression ko `compile(text, "<formula>", "eval")` se ek baar compile kare aur function `f(**cells)` lautaye jo **sirf** cell values aur surakshit functions `min`, `max`, `round`, `abs` ke saath use evaluate kare (globals `{"__builtins__": {}}` plus ye). Formula mein "__" ho to ValueError (saadha bachav).' }, starter: 'def compile_formula(text):\n    pass\n',
      test: c`total = compile_formula("round((a + b) * (1 + gst / 100), 2)")
assert total(a=100, b=50, gst=18) == 177.0 and total(a=1, b=1, gst=0) == 2
assert compile_formula("max(a, b) - min(a, b)")(a=3, b=10) == 7
try:
    compile_formula("open('x')")(); ok = False
except NameError:
    ok = True
assert ok
try:
    compile_formula("().__class__"); ok = False
except ValueError:
    ok = True
assert ok`, solution: 'SAFE = {"min": min, "max": max, "round": round, "abs": abs}\n\ndef compile_formula(text):\n    if "__" in text:\n        raise ValueError("not allowed")\n    code = compile(text, "<formula>", "eval")\n\n    def f(**cells):\n        return eval(code, {"__builtins__": {}, **SAFE}, cells)\n\n    return f' } },
    { exercise: { task: { en: 'Error logging: `run_logged(func, log)` calls `func()`; on any exception it appends the **full** traceback text (`traceback.format_exc()`) to the list `log` and returns None; otherwise returns func\'s result. Then `last_errors(log)` returns the last line of each logged traceback (e.g. "ZeroDivisionError: division by zero").', hi: 'Error logging: `run_logged(func, log)` `func()` bulaye; kisi bhi exception par **poora** traceback text (`traceback.format_exc()`) list `log` mein jode aur None lautaye; warna func ka result. Phir `last_errors(log)` har logged traceback ki aakhri line lautaye (jaise "ZeroDivisionError: division by zero").' }, starter: 'import traceback\n\ndef run_logged(func, log):\n    pass\n\ndef last_errors(log):\n    pass\n',
      test: c`log = []
assert run_logged(lambda: 10 // 2, log) == 5 and run_logged(lambda: 1 / 0, log) is None and run_logged(lambda: int("x"), log) is None
assert len(log) == 2 and log[0].startswith("Traceback") and last_errors(log) == ["ZeroDivisionError: division by zero", "ValueError: invalid literal for int() with base 10: 'x'"]`, solution: 'import traceback\n\ndef run_logged(func, log):\n    try:\n        return func()\n    except Exception:\n        log.append(traceback.format_exc())\n        return None\n\ndef last_errors(log):\n    return [entry.strip().splitlines()[-1] for entry in log]' } },
  ],
};
