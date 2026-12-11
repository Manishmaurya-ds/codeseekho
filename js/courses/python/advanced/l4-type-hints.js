// Python › Advanced Python › 4. Type hints. Original lesson for CodeSeekho.
const c = String.raw;

export default {
  id: 'type-hints-in-depth',
  title: { en: 'Type hints: saying what types your code expects', hi: 'Type hints: batana ki code kaunse types chahta hai' },
  blocks: [
    { en: `**Type hints** (also called *annotations*) are labels that say what type a variable, parameter or return value should have:

\`def average(marks: list[float]) -> float:\`

Python **does not check them when the program runs**: the code above still runs if you pass a string (and then fails somewhere inside). So why write them?

- **Documentation that can't go out of date**: the reader sees at once what goes in and what comes out.
- **Editors help more**: autocomplete knows \`name\` is a \`str\` and suggests \`.upper()\`.
- **Bugs caught before running**: tools like **mypy** and **pyright** read the hints and report mistakes, like passing a string where a list is expected.
- **Libraries use them at runtime**: \`@dataclass\` reads them to find fields; **FastAPI** and **pydantic** read them to validate and convert incoming JSON; Typer builds command-line tools from them.

Most professional Python code (and nearly all AI/ML libraries) now uses type hints, so you need to read them comfortably.

| Hint | Meaning |
|---|---|
| \`int\`, \`float\`, \`str\`, \`bool\`, \`bytes\` | a simple type |
| \`list[int]\`, \`set[str]\` | a list of ints, a set of strings |
| \`dict[str, float]\` | keys are str, values are float |
| \`tuple[int, int]\` / \`tuple[str, ...]\` | exactly two ints / any number of strs |
| \`int \\| float\` | either type (a *union*) |
| \`str \\| None\` (old style \`Optional[str]\`) | a str, or None |
| \`Any\` | anything; checking is switched off |
| \`Callable[[int, int], int]\` | a function taking two ints and returning an int |
| \`Iterable[int]\`, \`Sequence[str]\`, \`Mapping[str, int]\` | "anything list-like / dict-like" (accept the most general type) |
| \`-> None\` | the function returns nothing |`,
      hi: `**Type hints** (*annotations* bhi kehte hain) labels hain jo batate hain ki variable, parameter ya return value ka type kya hona chahiye:

\`def average(marks: list[float]) -> float:\`

Python **program chalte waqt inhe check nahi karta**: upar wala code string dene par bhi chalta hai (aur phir andar kahin fail hota hai). To likhein kyun?

- **Kabhi purana na hone wala documentation**: padhne wala turant dekhta hai kya andar jaata hai aur kya bahar aata hai.
- **Editors zyada madad karte hain**: autocomplete jaanta hai \`name\` \`str\` hai aur \`.upper()\` sujhaata hai.
- **Chalane se pehle bugs pakde jaate hain**: **mypy** aur **pyright** jaise tools hints padh kar galtiyaan batate hain, jaise list ki jagah string dena.
- **Libraries runtime par inhe use karti hain**: \`@dataclass\` fields dhoondhne ke liye padhta hai; **FastAPI** aur **pydantic** aane wale JSON ko validate aur convert karne ke liye padhte hain; Typer inse command-line tools banata hai.

Zyaadatar professional Python code (aur lagbhag saari AI/ML libraries) ab type hints use karte hain, isliye inhe aaram se padhna aana chahiye.

| Hint | Matlab |
|---|---|
| \`int\`, \`float\`, \`str\`, \`bool\`, \`bytes\` | saada type |
| \`list[int]\`, \`set[str]\` | ints ki list, strings ka set |
| \`dict[str, float]\` | keys str, values float |
| \`tuple[int, int]\` / \`tuple[str, ...]\` | bilkul do ints / kitne bhi strs |
| \`int \\| float\` | dono mein se koi (*union*) |
| \`str \\| None\` (purana style \`Optional[str]\`) | str, ya None |
| \`Any\` | kuch bhi; checking band |
| \`Callable[[int, int], int]\` | function jo do ints le aur int lautaye |
| \`Iterable[int]\`, \`Sequence[str]\`, \`Mapping[str, int]\` | "koi bhi list jaisi / dict jaisi" (sabse general type lo) |
| \`-> None\` | function kuch nahi lautata |` },

    { h: { en: 'Basics: parameters, return values, variables', hi: 'Buniyaad: parameters, return values, variables' } },
    { title: { en: 'Hints are labels, not rules', hi: 'Hints labels hain, niyam nahi' },
      code: c`def greet(name: str, times: int = 1) -> str:
    return ("Hello " + name + "! ") * times


def double(x: int) -> int:
    return x * 2


count: int = 0
print(greet("Asha", 2))
print(greet.__annotations__)
print(double("ha"))
count = "not a number"
print(count)` },
    { how: { en: `- **Line 1** each parameter gets \`: type\`; the default comes after (\`times: int = 1\`); the return type goes after \`->\`.
- **Line 9** variables can be annotated too, though it's usually only done when the type isn't obvious.
- **Line 10** → Hello Asha! Hello Asha! (with a space at the end).
- **Line 11** hints are stored in \`__annotations__\` → {'name': <class 'str'>, 'times': <class 'int'>, 'return': <class 'str'>}.
- **Lines 12–14** no error! Python ignores hints at runtime → haha, then not a number. A checker like mypy would flag both lines; that's the point of running one.`,
      hi: `- **Line 1** har parameter ko \`: type\` milta hai; default uske baad (\`times: int = 1\`); return type \`->\` ke baad.
- **Line 9** variables ko bhi annotate kar sakte ho, par aam taur par tabhi jab type saaf na ho.
- **Line 10** → Hello Asha! Hello Asha! (ant mein space ke saath).
- **Line 11** hints \`__annotations__\` mein rakhe jaate hain → {'name': <class 'str'>, 'times': <class 'int'>, 'return': <class 'str'>}.
- **Line 12–14** koi error nahi! Python runtime par hints ignore karta hai → haha, phir not a number. mypy jaisa checker dono lines pakadta; isiliye use chalana chahiye.` } },
    { run: false, title: { en: 'What a type checker reports', hi: 'Type checker kya batata hai' },
      code: c`# app.py
def average(marks: list[float]) -> float:
    return sum(marks) / len(marks)

result: str = average([80, 90])
average("80, 90")

# $ pip install mypy
# $ mypy app.py
# app.py:5: error: Incompatible types in assignment (expression has type "float", variable has type "str")
# app.py:6: error: Argument 1 to "average" has incompatible type "str"; expected "list[float]"
# Found 2 errors in 1 file (checked 1 source file)` },
    { how: { en: `mypy reads the file **without running it** and finds both mistakes. Editors like VS Code (with Pylance/pyright) show the same errors as red underlines while you type. Note that \`[80, 90]\` (ints) is accepted for \`list[float]\`: type checkers allow an \`int\` wherever a \`float\` is expected.`,
      hi: `mypy file ko **bina chalaye** padhta hai aur dono galtiyaan dhoondh leta hai. VS Code jaise editors (Pylance/pyright ke saath) type karte waqt yahi errors laal underline mein dikhate hain. Dhyaan do, \`list[float]\` ke liye \`[80, 90]\` (ints) chal jaata hai: type checkers \`float\` ki jagah \`int\` maan lete hain.` } },

    { h: { en: 'Collections and optional values', hi: 'Collections aur optional values' } },
    { title: { en: 'list[...], dict[...], tuple[...] and X | None', hi: 'list[...], dict[...], tuple[...] aur X | None' },
      code: c`def average(marks: list[float]) -> float:
    return sum(marks) / len(marks)


def find_student(roll: int, students: dict[int, str]) -> str | None:
    return students.get(roll)


def min_max(nums: list[int]) -> tuple[int, int]:
    return min(nums), max(nums)


students: dict[int, str] = {1: "Asha", 2: "Ravi"}
print(average([80, 90.5]), min_max([4, 1, 7]))
print(find_student(2, students), find_student(9, students))

name = find_student(9, students)
if name is not None:
    print(name.upper())
else:
    print("not found")` },
    { how: { en: `- **Line 1** \`list[float]\`: the square brackets say what's **inside** the container.
- **Line 5** \`dict[int, str]\`: key type, then value type. \`str | None\` says the function might return None, which warns every caller to check.
- **Line 9** a tuple's hint lists each position's type.
- **Lines 14–15** → 85.25 (1, 7), then Ravi None.
- **Lines 17–21** because the hint says "might be None", type checkers make you check before calling \`.upper()\`. This prevents the famous \`AttributeError: 'NoneType' object has no attribute 'upper'\` → not found.`,
      hi: `- **Line 1** \`list[float]\`: square brackets batate hain container ke **andar** kya hai.
- **Line 5** \`dict[int, str]\`: pehle key type, phir value type. \`str | None\` batata hai ki function None lauta sakta hai, jo har bulane wale ko check karne ki chetaavni deta hai.
- **Line 9** tuple ka hint har position ka type batata hai.
- **Line 14–15** → 85.25 (1, 7), phir Ravi None.
- **Line 17–21** kyunki hint kehta hai "None ho sakta hai", type checkers \`.upper()\` se pehle check karwaate hain. Isse mashhoor \`AttributeError: 'NoneType' object has no attribute 'upper'\` bachta hai → not found.` } },
    { title: { en: 'Functions as values, general containers and aliases', hi: 'Values ki tarah functions, general containers aur aliases' },
      code: c`from collections.abc import Callable, Iterable

Vector = list[float]


def apply(f: Callable[[float], float], v: Vector) -> Vector:
    return [f(x) for x in v]


def total(items: Iterable[int]) -> int:
    return sum(items)


print(apply(abs, [-1.5, 2.0]))
print(total([1, 2]), total(range(5)), total({3, 4}), total(x * x for x in [1, 2]))` },
    { how: { en: `- **Line 3** a **type alias**: a short name for a longer type. (Python 3.12 also has \`type Vector = list[float]\`.)
- **Line 6** \`Callable[[float], float]\`: "a function that takes one float and returns a float".
- **Line 10** \`Iterable[int]\` accepts a list, range, set, generator… anything you can loop over. **Accept the most general type you can, return a specific one.**
- **Line 14** → [1.5, 2.0].
- **Line 15** → 3 10 7 5.`,
      hi: `- **Line 3** **type alias**: lambe type ka chhota naam. (Python 3.12 mein \`type Vector = list[float]\` bhi hai.)
- **Line 6** \`Callable[[float], float]\`: "function jo ek float le aur float lautaye".
- **Line 10** \`Iterable[int]\` list, range, set, generator… jis par bhi loop chale sab leta hai. **Jitna general ho sake utna lo, khaas type lautao.**
- **Line 14** → [1.5, 2.0].
- **Line 15** → 3 10 7 5.` } },

    { h: { en: 'TypedDict, Literal, Final, generics and Protocol', hi: 'TypedDict, Literal, Final, generics aur Protocol' } },
    { title: { en: 'Describing JSON-like data and fixed choices', hi: 'JSON jaisa data aur tay choices batana' },
      code: c`from typing import TypedDict, Literal, Final, get_args


class Movie(TypedDict):
    title: str
    year: int


Mode = Literal["train", "eval"]
MAX_EPOCHS: Final = 100


def describe(m: Movie) -> str:
    return f"{m['title']} ({m['year']})"


def run(mode: Mode, epochs: int = 10) -> str:
    return f"{mode} for {min(epochs, MAX_EPOCHS)} epochs"


film: Movie = {"title": "Lagaan", "year": 2001}
print(describe(film), type(film).__name__)
print(run("train", 500), get_args(Mode))` },
    { how: { en: `- **Lines 4–6** \`TypedDict\` describes a dict with fixed keys and value types, perfect for JSON from an API. At runtime it's an ordinary dict.
- **Line 9** \`Literal[...]\`: only these exact values are allowed; a checker would reject \`run("test")\`.
- **Line 10** \`Final\`: a constant that must not be reassigned.
- **Line 22** → Lagaan (2001) dict.
- **Line 23** → train for 100 epochs ('train', 'eval'). \`get_args\` reads the allowed values at runtime, handy for validation.`,
      hi: `- **Line 4–6** \`TypedDict\` tay keys aur value types wali dict batata hai, API se aaye JSON ke liye badhiya. Runtime par ye saadi dict hai.
- **Line 9** \`Literal[...]\`: sirf yahi values chalengi; checker \`run("test")\` ko rok dega.
- **Line 10** \`Final\`: constant jise dobara assign nahi karna.
- **Line 22** → Lagaan (2001) dict.
- **Line 23** → train for 100 epochs ('train', 'eval'). \`get_args\` runtime par allowed values padhta hai, validation mein kaam ka.` } },
    { title: { en: 'Generic functions and structural typing', hi: 'Generic functions aur structural typing' },
      code: c`from typing import TypeVar, Protocol

T = TypeVar("T")


def first(items: list[T]) -> T:
    return items[0]


def last[U](items: list[U]) -> U:
    return items[-1]


class HasArea(Protocol):
    def area(self) -> float: ...


class Square:
    def __init__(self, side: float) -> None:
        self.side = side

    def area(self) -> float:
        return self.side ** 2


class Plot:
    def area(self) -> float:
        return 100.0


def total_area(shapes: list[HasArea]) -> float:
    return sum(s.area() for s in shapes)


print(first([3, 1]), last(["a", "b"]))
print(total_area([Square(2), Plot()]))` },
    { how: { en: `- **Lines 3–7** a **TypeVar** links types together: "whatever type is in the list, that's the type returned". For \`first([3, 1])\` a checker knows the result is an \`int\`; for a list of str, a \`str\`.
- **Lines 10–11** the same idea in the new Python 3.12 syntax: \`def last[U](...)\`.
- **Lines 14–15** a \`Protocol\` describes **what an object can do** (has an \`area()\` method returning float), not what it inherits from. It's duck typing that type checkers understand.
- **Lines 18–28** neither class mentions HasArea, yet both fit it.
- **Lines 35–36** → 3 b, then 104.0.`,
      hi: `- **Line 3–7** **TypeVar** types ko jodta hai: "list mein jo bhi type ho, wahi type lautega". \`first([3, 1])\` ke liye checker jaanta hai result \`int\` hai; str ki list ke liye \`str\`.
- **Line 10–11** wahi vichaar naye Python 3.12 syntax mein: \`def last[U](...)\`.
- **Line 14–15** \`Protocol\` batata hai **object kya kar sakta hai** (float lautane wala \`area()\` method hai), na ki kisse inherit karta hai. Ye duck typing hai jo type checkers samajhte hain.
- **Line 18–28** dono classes HasArea ka naam nahi leti, phir bhi dono fit hoti hain.
- **Line 35–36** → 3 b, phir 104.0.` } },

    { h: { en: 'Using hints while the program runs', hi: 'Program chalte waqt hints use karna' } },
    { title: { en: 'A tiny runtime type checker', hi: 'Chhota sa runtime type checker' },
      code: c`import functools
import inspect
from typing import get_type_hints


def checked(func):
    hints = get_type_hints(func)
    sig = inspect.signature(func)

    @functools.wraps(func)
    def wrapper(*args, **kwargs):
        bound = sig.bind(*args, **kwargs)
        for name, value in bound.arguments.items():
            expected = hints.get(name)
            if isinstance(expected, type) and not isinstance(value, expected):
                raise TypeError(f"{name} must be {expected.__name__}, got {type(value).__name__}")
        return func(*args, **kwargs)
    return wrapper


@checked
def make_user(name: str, age: int) -> dict:
    return {"name": name, "age": age}


print(make_user("Asha", 21))
try:
    make_user("Ravi", "21")
except TypeError as e:
    print("TypeError:", e)` },
    { how: { en: `- **Line 7** \`get_type_hints(func)\` returns the hints as a dict (more reliable than \`__annotations__\`).
- **Line 8** \`inspect.signature\` knows the parameter names; \`sig.bind\` (line 12) matches the call's arguments to those names, positional or keyword.
- **Lines 13–16** check each value against its hint (only plain classes like \`int\`/\`str\` here; real libraries handle \`list[int]\` and more).
- **Line 26** → {'name': 'Asha', 'age': 21}.
- **Lines 27–30** → TypeError: age must be int, got str.

This, scaled up, is what **pydantic** does. FastAPI uses pydantic, so a hint like \`age: int\` on an API endpoint automatically rejects bad input with a clear error message.`,
      hi: `- **Line 7** \`get_type_hints(func)\` hints ko dict mein deta hai (\`__annotations__\` se zyada bharosemand).
- **Line 8** \`inspect.signature\` parameter names jaanta hai; \`sig.bind\` (line 12) call ke arguments ko un naamon se milata hai, positional ho ya keyword.
- **Line 13–16** har value ko uske hint se check karo (yahan sirf \`int\`/\`str\` jaisi saadi classes; asli libraries \`list[int]\` aur aage bhi sambhalti hain).
- **Line 26** → {'name': 'Asha', 'age': 21}.
- **Line 27–30** → TypeError: age must be int, got str.

Bade paimaane par yahi **pydantic** karta hai. FastAPI pydantic use karta hai, isliye API endpoint par \`age: int\` jaisa hint galat input ko apne aap saaf error message ke saath rok deta hai.` } },
    { tip: { en: `Start simple: hint function parameters and return values; let the checker work out local variables. Turn on type checking in your editor (VS Code: Python extension → "Type Checking Mode: basic") and fix what it reports. Don't overuse \`Any\`, which switches checking off.`,
      hi: `Saral shuruaat karo: function parameters aur return values par hints lagao; local variables checker khud samajh lega. Editor mein type checking chalu karo (VS Code: Python extension → "Type Checking Mode: basic") aur jo bataye theek karo. \`Any\` ka zyada use mat karo, ye checking band kar deta hai.` } },

    { h: { en: 'Practice: quick check', hi: 'Practice: jaldi check' } },
    { quiz: [
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'def f(x: int) -> int:\n    return x * 3\n\nprint(f("ab"))', answer: 'ababab', out: true, why: { en: 'Hints are not enforced at runtime.', hi: 'Runtime par hints lagu nahi hote.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'def f(a: str, b: int = 0) -> bool:\n    return True\n\nprint(list(f.__annotations__))', answer: "['a', 'b', 'return']", out: true, why: { en: 'The return hint is stored under "return".', hi: 'Return hint "return" naam se rakha jaata hai.' } },
      { q: { en: 'Which hint means "a dict with string keys and list-of-int values"?', hi: 'Kaunsa hint matlab "string keys aur int-list values wali dict"?' }, options: ['dict[str, int]', 'dict[str, list[int]]', 'list[dict[str, int]]', 'dict[list[int], str]'], answer: 1, why: { en: 'Key type first, then value type.', hi: 'Pehle key type, phir value type.' } },
      { q: { en: 'A function sometimes returns None. Which return hint is right?', hi: 'Function kabhi-kabhi None lautata hai. Kaunsa return hint sahi hai?' }, options: ['-> str', '-> None', '-> str | None', '-> Any'], answer: 2, why: { en: 'A union with None says "might be None".', hi: 'None ke saath union kehta hai "None ho sakta hai".' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'from typing import Literal, get_args\nColor = Literal["red", "green"]\nprint(get_args(Color))', answer: "('red', 'green')", out: true, why: { en: 'get_args reads the allowed values.', hi: 'get_args allowed values padhta hai.' } },
      { q: { en: 'Which tool checks type hints without running your program?', hi: 'Kaunsa tool program chalaye bina type hints check karta hai?' }, options: ['pip', 'mypy', 'black', 'python -m venv'], answer: 1, why: { en: 'mypy (and pyright) are static type checkers.', hi: 'mypy (aur pyright) static type checkers hain.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'from typing import TypedDict\nclass P(TypedDict):\n    x: int\np: P = {"x": 1}\nprint(type(p).__name__)', answer: 'dict', out: true, why: { en: 'A TypedDict is a plain dict at runtime.', hi: 'TypedDict runtime par saadi dict hai.' } },
    ] },

    { h: { en: 'Practice: write the code', hi: 'Practice: code likho' } },
    { exercise: { task: { en: 'Add type hints to `area(width, height)`: both parameters and the return value are `float`.', hi: '`area(width, height)` mein type hints jodo: dono parameters aur return value `float` hain.' }, starter: 'def area(width, height):\n    return width * height\n',
      test: c`from typing import get_type_hints
assert get_type_hints(area) == {"width": float, "height": float, "return": float}, f"Got {get_type_hints(area)}"
assert area(2.5, 4) == 10.0`, solution: 'def area(width: float, height: float) -> float:\n    return width * height' } },
    { exercise: { task: { en: 'Write `full_name(first: str, last: str, middle: str | None = None) -> str` returning `"First Middle Last"`, or `"First Last"` when there\'s no middle name.', hi: '`full_name(first: str, last: str, middle: str | None = None) -> str` likho jo `"First Middle Last"` lautaye, ya middle name na ho to `"First Last"`.' }, starter: 'def full_name(first, last, middle=None):\n    pass\n',
      test: c`from typing import get_type_hints
assert get_type_hints(full_name) == {"first": str, "last": str, "middle": str | None, "return": str}, f"Got {get_type_hints(full_name)}"
assert full_name("Manish", "Maurya") == "Manish Maurya" and full_name("Mohandas", "Gandhi", "Karamchand") == "Mohandas Karamchand Gandhi"`, solution: 'def full_name(first: str, last: str, middle: str | None = None) -> str:\n    if middle is None:\n        return f"{first} {last}"\n    return f"{first} {middle} {last}"' } },
    { exercise: { task: { en: 'Write `count_words(text: str) -> dict[str, int]` counting lowercased words.', hi: 'Lowercase shabd ginne wala `count_words(text: str) -> dict[str, int]` likho.' }, starter: 'def count_words(text):\n    pass\n',
      test: c`from typing import get_type_hints
assert get_type_hints(count_words) == {"text": str, "return": dict[str, int]}
assert count_words("Ram ram RAM sita") == {"ram": 3, "sita": 1} and count_words("") == {}`, solution: 'def count_words(text: str) -> dict[str, int]:\n    counts: dict[str, int] = {}\n    for word in text.lower().split():\n        counts[word] = counts.get(word, 0) + 1\n    return counts' } },
    { exercise: { task: { en: 'Write `parse_point(text: str) -> tuple[int, int]` that turns `"3, -4"` into `(3, -4)`.', hi: '`parse_point(text: str) -> tuple[int, int]` likho jo `"3, -4"` ko `(3, -4)` bana de.' }, starter: 'def parse_point(text):\n    pass\n',
      test: c`from typing import get_type_hints
assert get_type_hints(parse_point) == {"text": str, "return": tuple[int, int]}
assert parse_point("3, -4") == (3, -4) and parse_point("10,20") == (10, 20)`, solution: 'def parse_point(text: str) -> tuple[int, int]:\n    x, y = text.split(",")\n    return int(x), int(y)' } },
    { exercise: { task: { en: 'Write `find_index(items: list[str], target: str) -> int | None` returning the index of `target` (ignoring case), or `None` if it isn\'t there.', hi: '`find_index(items: list[str], target: str) -> int | None` likho jo `target` ka index lautaye (case ignore), ya na mile to `None`.' }, starter: 'def find_index(items, target):\n    pass\n',
      test: c`from typing import get_type_hints
assert get_type_hints(find_index) == {"items": list[str], "target": str, "return": int | None}
assert find_index(["Chai", "Coffee"], "coffee") == 1 and find_index(["a"], "b") is None and find_index([], "x") is None`, solution: 'def find_index(items: list[str], target: str) -> int | None:\n    for i, item in enumerate(items):\n        if item.lower() == target.lower():\n            return i\n    return None' } },
    { exercise: { task: { en: 'Write `apply_twice(f: Callable[[int], int], x: int) -> int` (import `Callable` from `collections.abc`) that returns `f(f(x))`.', hi: '`apply_twice(f: Callable[[int], int], x: int) -> int` likho (`Callable` `collections.abc` se import karo) jo `f(f(x))` lautaye.' }, starter: 'def apply_twice(f, x):\n    pass\n',
      test: c`import collections.abc
from typing import get_type_hints, get_origin, get_args
h = get_type_hints(apply_twice)
assert get_origin(h["f"]) is collections.abc.Callable and get_args(h["f"]) == ([int], int), f"f hint is {h.get('f')}"
assert h["x"] is int and h["return"] is int
assert apply_twice(lambda n: n + 3, 1) == 7 and apply_twice(lambda n: n * n, 3) == 81`, solution: 'from collections.abc import Callable\n\n\ndef apply_twice(f: Callable[[int], int], x: int) -> int:\n    return f(f(x))' } },
    { exercise: { task: { en: 'Define a `TypedDict` `Student` with `name: str` and `marks: list[int]`. Write `topper(students: list[Student]) -> str` returning the name with the highest total marks.', hi: '`TypedDict` `Student` banao jisme `name: str` aur `marks: list[int]` ho. `topper(students: list[Student]) -> str` likho jo sabse zyada kul marks wale ka naam lautaye.' }, starter: 'from typing import TypedDict\n',
      test: c`from typing import get_type_hints, is_typeddict
assert is_typeddict(Student) and get_type_hints(Student) == {"name": str, "marks": list[int]}
assert get_type_hints(topper) == {"students": list[Student], "return": str}
data = [{"name": "Asha", "marks": [90, 80]}, {"name": "Ravi", "marks": [95, 70]}, {"name": "Meera", "marks": [85, 99]}]
assert topper(data) == "Meera"`, solution: 'from typing import TypedDict\n\n\nclass Student(TypedDict):\n    name: str\n    marks: list[int]\n\n\ndef topper(students: list[Student]) -> str:\n    return max(students, key=lambda s: sum(s["marks"]))["name"]' } },
    { exercise: { task: { en: 'Create `Direction = Literal["up", "down", "left", "right"]` and write `move(direction: Direction, x: int, y: int) -> tuple[int, int]` (up means y + 1). At runtime, raise `ValueError` if the direction isn\'t one of the allowed values (use `get_args(Direction)`).', hi: '`Direction = Literal["up", "down", "left", "right"]` banao aur `move(direction: Direction, x: int, y: int) -> tuple[int, int]` likho (up matlab y + 1). Runtime par direction allowed values mein na ho to `ValueError` do (`get_args(Direction)` use karo).' }, starter: 'from typing import Literal, get_args\n',
      test: c`from typing import get_type_hints, get_args
assert set(get_args(Direction)) == {"up", "down", "left", "right"}
assert get_type_hints(move)["direction"] == Direction and get_type_hints(move)["return"] == tuple[int, int]
assert [move(d, 0, 0) for d in ["up", "down", "left", "right"]] == [(0, 1), (0, -1), (-1, 0), (1, 0)]
try:
    move("jump", 0, 0)
    raise AssertionError("Unknown direction should raise ValueError")
except ValueError:
    pass`, solution: 'from typing import Literal, get_args\n\nDirection = Literal["up", "down", "left", "right"]\n\n\ndef move(direction: Direction, x: int, y: int) -> tuple[int, int]:\n    if direction not in get_args(Direction):\n        raise ValueError(f"Unknown direction {direction}")\n    dx, dy = {"up": (0, 1), "down": (0, -1), "left": (-1, 0), "right": (1, 0)}[direction]\n    return x + dx, y + dy' } },
    { exercise: { task: { en: 'Write a generic `first_or_none(items: list[T]) -> T | None` using a `TypeVar` named `T`: return the first item, or None for an empty list.', hi: '`T` naam ke `TypeVar` se generic `first_or_none(items: list[T]) -> T | None` likho: pehla item lautao, ya khaali list par None.' }, starter: 'from typing import TypeVar\n',
      test: c`from typing import get_type_hints, TypeVar, get_args
h = get_type_hints(first_or_none)
assert isinstance(T, TypeVar) and h["items"] == list[T], "items should be list[T]"
assert set(get_args(h["return"])) == {T, type(None)}, "return should be T | None"
assert first_or_none([5, 6]) == 5 and first_or_none(["x"]) == "x" and first_or_none([]) is None`, solution: 'from typing import TypeVar\n\nT = TypeVar("T")\n\n\ndef first_or_none(items: list[T]) -> T | None:\n    return items[0] if items else None' } },
    { exercise: { task: { en: 'Define a `Protocol` `Speaker` with a method `speak(self) -> str`. Write two classes `Parrot` (says `"Hello!"`) and `Robot` (says `"Beep."`) that do **not** inherit from it, and `chorus(speakers: list[Speaker]) -> str` that joins their speech with spaces.', hi: '`Protocol` `Speaker` banao jisme method `speak(self) -> str` ho. Do classes `Parrot` (`"Hello!"` bole) aur `Robot` (`"Beep."` bole) likho jo usse inherit **na** karein, aur `chorus(speakers: list[Speaker]) -> str` jo unki baatein spaces se jode.' }, starter: 'from typing import Protocol\n',
      test: c`from typing import Protocol, get_type_hints
assert Protocol in Speaker.__mro__, "Speaker should be a Protocol"
assert Speaker not in Parrot.__mro__ and Speaker not in Robot.__mro__, "Don't inherit from the Protocol"
assert get_type_hints(chorus) == {"speakers": list[Speaker], "return": str}
assert chorus([Parrot(), Robot(), Parrot()]) == "Hello! Beep. Hello!"`, solution: 'from typing import Protocol\n\n\nclass Speaker(Protocol):\n    def speak(self) -> str: ...\n\n\nclass Parrot:\n    def speak(self) -> str:\n        return "Hello!"\n\n\nclass Robot:\n    def speak(self) -> str:\n        return "Beep."\n\n\ndef chorus(speakers: list[Speaker]) -> str:\n    return " ".join(s.speak() for s in speakers)' } },
    { exercise: { task: { en: 'Create the alias `Matrix = list[list[float]]` and write `transpose(m: Matrix) -> Matrix`.', hi: 'Alias `Matrix = list[list[float]]` banao aur `transpose(m: Matrix) -> Matrix` likho.' }, starter: 'def transpose(m):\n    pass\n',
      test: c`from typing import get_type_hints
assert Matrix == list[list[float]] and get_type_hints(transpose) == {"m": list[list[float]], "return": list[list[float]]}
assert transpose([[1, 2, 3], [4, 5, 6]]) == [[1, 4], [2, 5], [3, 6]] and transpose([[7]]) == [[7]]`, solution: 'Matrix = list[list[float]]\n\n\ndef transpose(m: Matrix) -> Matrix:\n    return [list(col) for col in zip(*m)]' } },
    { exercise: { task: { en: 'Write `total_price(prices: Iterable[float], tax: float = TAX) -> float` where `TAX: Final = 0.18` (import `Iterable` from `collections.abc`). Return the total with tax, rounded to 2 decimals. It must accept any iterable, even a generator.', hi: '`total_price(prices: Iterable[float], tax: float = TAX) -> float` likho jahan `TAX: Final = 0.18` (`Iterable` `collections.abc` se import karo). Tax samet total 2 decimal round karke lautao. Ye koi bhi iterable le, generator bhi.' }, starter: 'from typing import Final\n',
      test: c`import collections.abc
from typing import get_type_hints
h = get_type_hints(total_price)
assert h["prices"] == collections.abc.Iterable[float] and h["tax"] is float and h["return"] is float
assert TAX == 0.18 and total_price([100, 200]) == 354.0 and total_price((p for p in [50.5]), tax=0) == 50.5 and total_price([]) == 0`, solution: 'from collections.abc import Iterable\nfrom typing import Final\n\nTAX: Final = 0.18\n\n\ndef total_price(prices: Iterable[float], tax: float = TAX) -> float:\n    return round(sum(prices) * (1 + tax), 2)' } },
    { exercise: { task: { en: 'Write `describe_hints(func) -> list[str]` that returns lines like `"name: str"` for each hint of `func` (including `"return: ..."`). Use the class name for plain classes (`int`, not `<class \'int\'>`) and `str(hint)` for others (like `list[int]`).', hi: '`describe_hints(func) -> list[str]` likho jo `func` ke har hint ke liye `"name: str"` jaisi lines lautaye (`"return: ..."` samet). Saadi classes ke liye class ka naam (`int`, `<class \'int\'>` nahi) aur baaki ke liye `str(hint)` (jaise `list[int]`).' }, starter: 'from typing import get_type_hints\n\ndef describe_hints(func):\n    pass\n',
      test: c`def sample(a: int, b: list[str], c: dict[str, float] | None = None) -> bool:
    return True
assert describe_hints(sample) == ["a: int", "b: list[str]", "c: dict[str, float] | None", "return: bool"], f"Got {describe_hints(sample)}"
assert describe_hints(lambda x: x) == []`, solution: 'from typing import get_type_hints\n\n\ndef describe_hints(func) -> list[str]:\n    lines = []\n    for name, hint in get_type_hints(func).items():\n        text = hint.__name__ if isinstance(hint, type) else str(hint)\n        lines.append(f"{name}: {text}")\n    return lines' } },
    { exercise: { task: { en: 'Write a decorator `checked` that uses `get_type_hints` and `inspect.signature` to raise `TypeError` when an argument isn\'t an instance of its hint (only check hints that are plain classes). `bool` should not be accepted where `int` is expected.', hi: 'Decorator `checked` likho jo `get_type_hints` aur `inspect.signature` se argument apne hint ka instance na ho to `TypeError` de (sirf saadi class wale hints check karo). `int` ki jagah `bool` nahi chalna chahiye.' }, starter: 'import functools\nimport inspect\nfrom typing import get_type_hints\n\ndef checked(func):\n    pass\n',
      test: c`@checked
def make_user(name: str, age: int, tags: list[str] | None = None) -> dict:
    return {"name": name, "age": age}
assert make_user("Asha", 21) == {"name": "Asha", "age": 21} and make_user(name="Ravi", age=30, tags=["x"])["age"] == 30
for bad in [lambda: make_user("Asha", "21"), lambda: make_user(5, 1), lambda: make_user("A", age=True)]:
    try:
        bad()
        raise AssertionError("Wrong types should raise TypeError")
    except TypeError:
        pass
assert make_user.__name__ == "make_user"`, solution: 'import functools\nimport inspect\nfrom typing import get_type_hints\n\n\ndef checked(func):\n    hints = get_type_hints(func)\n    sig = inspect.signature(func)\n\n    @functools.wraps(func)\n    def wrapper(*args, **kwargs):\n        bound = sig.bind(*args, **kwargs)\n        for name, value in bound.arguments.items():\n            expected = hints.get(name)\n            if not isinstance(expected, type):\n                continue\n            if expected is int and isinstance(value, bool):\n                raise TypeError(f"{name} must be int, got bool")\n            if not isinstance(value, expected):\n                raise TypeError(f"{name} must be {expected.__name__}, got {type(value).__name__}")\n        return func(*args, **kwargs)\n    return wrapper' } },
    { exercise: { task: { en: 'Write a dataclass `Reading` with `sensor: str`, `value: float` and `unit: Literal["C", "F"] = "C"`, plus a method `to_celsius(self) -> float` (rounded to 1 decimal). Then print the readings in `raw` converted to Celsius as a list.', hi: 'Dataclass `Reading` likho jisme `sensor: str`, `value: float` aur `unit: Literal["C", "F"] = "C"` ho, aur method `to_celsius(self) -> float` (1 decimal round). Phir `raw` ki readings Celsius mein badal kar list ki tarah print karo.' }, starter: 'from dataclasses import dataclass\nfrom typing import Literal\n\nraw = [("s1", 30.0, "C"), ("s2", 98.6, "F"), ("s3", 212, "F")]\n',
      test: c`from typing import get_type_hints, Literal
h = get_type_hints(Reading)
assert h["sensor"] is str and h["value"] is float and h["unit"] == Literal["C", "F"]
assert Reading("x", 25).unit == "C" and get_type_hints(Reading.to_celsius)["return"] is float
assert rerun() == "[30.0, 37.0, 100.0]"`, solution: 'from dataclasses import dataclass\nfrom typing import Literal\n\n\n@dataclass\nclass Reading:\n    sensor: str\n    value: float\n    unit: Literal["C", "F"] = "C"\n\n    def to_celsius(self) -> float:\n        if self.unit == "F":\n            return round((self.value - 32) * 5 / 9, 1)\n        return round(self.value, 1)\n\n\nraw = [("s1", 30.0, "C"), ("s2", 98.6, "F"), ("s3", 212, "F")]\nprint([Reading(*r).to_celsius() for r in raw])' } },
  ],
};
