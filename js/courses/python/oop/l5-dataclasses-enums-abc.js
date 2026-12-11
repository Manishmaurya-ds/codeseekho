// Python › Classes and objects › 5. Dataclasses, enums and abstract base classes. Original lesson for CodeSeekho.
const c = String.raw;

export default {
  id: 'dataclasses-enums-abc',
  title: { en: 'Dataclasses, enums and abstract classes', hi: 'Dataclasses, enums aur abstract classes' },
  blocks: [
    { en: `Three tools from the standard library save you from writing the same class code again and again:

- **\`@dataclass\`** (module \`dataclasses\`): for classes that mainly **hold data**. You list the fields; Python writes \`__init__\`, \`__repr__\` and \`__eq__\` for you (and ordering, hashing and immutability if you ask).
- **\`Enum\`** (module \`enum\`): a fixed set of named choices, like order statuses or days of the week. Safer than loose strings such as \`"shiped"\` with a typo.
- **\`ABC\` + \`@abstractmethod\`** (module \`abc\`): a parent class that **forces** children to implement certain methods, and can't be created itself.

Where they're used: ML training settings are often a dataclass (\`TrainConfig(lr=0.001, epochs=10)\`); FastAPI and pydantic models use the same "list your fields" idea; \`http.HTTPStatus.NOT_FOUND\` is an enum; \`collections.abc.Iterable\` and scikit-learn's base classes are abstract classes.

Dataclasses use **type hints**: \`name: str\` means "this field should hold a str". Python **doesn't check** hints when the program runs; they document the code and let editors and tools like mypy catch mistakes. (A later lesson covers type hints in depth.)`,
      hi: `Standard library ke teen tools tumhe ek hi class code baar-baar likhne se bachate hain:

- **\`@dataclass\`** (module \`dataclasses\`): un classes ke liye jo mukhya roop se **data rakhti hain**. Tum fields likho; Python tumhare liye \`__init__\`, \`__repr__\` aur \`__eq__\` likh deta hai (aur maango to ordering, hashing aur immutability bhi).
- **\`Enum\`** (module \`enum\`): naam wale choices ka tay set, jaise order statuses ya hafte ke din. \`"shiped"\` jaisi typo wali khuli strings se surakshit.
- **\`ABC\` + \`@abstractmethod\`** (module \`abc\`): parent class jo bacchon ko kuch methods likhne par **majboor** karti hai, aur khud nahi ban sakti.

Kahan use hote hain: ML training settings aksar dataclass hoti hain (\`TrainConfig(lr=0.001, epochs=10)\`); FastAPI aur pydantic models wahi "fields likho" vichaar use karte hain; \`http.HTTPStatus.NOT_FOUND\` ek enum hai; \`collections.abc.Iterable\` aur scikit-learn ki base classes abstract classes hain.

Dataclasses **type hints** use karti hain: \`name: str\` matlab "is field mein str hona chahiye". Program chalte waqt Python hints **check nahi karta**; ye code ko samjhaate hain aur editors aur mypy jaise tools galtiyaan pakadte hain. (Aage ka lesson type hints gehraai se sikhayega.)` },

    { h: { en: '@dataclass basics', hi: '@dataclass ki buniyaad' } },
    { title: { en: 'Fields in, methods out', hi: 'Fields do, methods pao' },
      code: c`from dataclasses import dataclass


@dataclass
class Student:
    name: str
    marks: int
    city: str = "Varanasi"


a = Student("Asha", 92)
b = Student("Asha", 92)
print(a)
print(a == b, a is b, a.city)
a.marks += 3
print(a)
print(Student(name="Ravi", marks=78, city="Pune"))` },
    { how: { en: `- **Lines 4–8** that's the whole class. Each \`name: type\` line is a **field**; \`city\` has a default, so it's optional. Fields with defaults must come **after** fields without.
- Python generated \`__init__(self, name, marks, city="Varanasi")\`, a \`__repr__\` and an \`__eq__\` that compares all fields.
- **Line 13** → Student(name='Asha', marks=92, city='Varanasi').
- **Line 14** equal values, different objects → True False Varanasi.
- **Lines 15–16** it's a normal class: attributes can change → Student(name='Asha', marks=95, city='Varanasi').
- **Line 17** keyword arguments work too → Student(name='Ravi', marks=78, city='Pune').

The same class written by hand would need about 15 lines.`,
      hi: `- **Line 4–8** yahi poori class hai. Har \`name: type\` line ek **field** hai; \`city\` ka default hai, isliye optional hai. Default wale fields bina default walon ke **baad** aane chahiye.
- Python ne \`__init__(self, name, marks, city="Varanasi")\`, ek \`__repr__\` aur saare fields compare karne wala \`__eq__\` bana diya.
- **Line 13** → Student(name='Asha', marks=92, city='Varanasi').
- **Line 14** barabar values, alag objects → True False Varanasi.
- **Line 15–16** ye normal class hai: attributes badal sakte hain → Student(name='Asha', marks=95, city='Varanasi').
- **Line 17** keyword arguments bhi chalte hain → Student(name='Ravi', marks=78, city='Pune').

Yahi class haath se likhne mein lagbhag 15 lines lagti.` } },

    { title: { en: 'Lists, validation and computed fields', hi: 'Lists, validation aur calculated fields' },
      code: c`from dataclasses import dataclass, field, asdict, replace


@dataclass
class Order:
    customer: str
    items: list = field(default_factory=list)
    discount: float = 0.0
    total: float = field(init=False)

    def __post_init__(self):
        if not 0 <= self.discount <= 0.5:
            raise ValueError("discount must be between 0 and 0.5")
        self.total = round(sum(price for _, price in self.items) * (1 - self.discount), 2)


o = Order("Meera", [("pen", 10), ("bag", 450)], 0.1)
print(o.total)
print(asdict(o))
o2 = replace(o, discount=0.0)
print(o2.total, o.total)
print(Order("Ravi").items is Order("Ravi").items)
try:
    Order("X", discount=0.9)
except ValueError as e:
    print("Error:", e)` },
    { how: { en: `- **Line 7** \`field(default_factory=list)\` calls \`list()\` for **each** new object, so every order gets its own empty list. (Writing \`items: list = []\` is refused with a \`ValueError\`, which protects you from the shared-list trap.)
- **Line 9** \`init=False\`: not an \`__init__\` parameter; we fill it ourselves.
- **Lines 11–14** \`__post_init__\` runs right after the generated \`__init__\`: the place for **validation** and **computed fields**.
- **Line 18** 460 × 0.9 → 414.0.
- **Line 19** \`asdict\` turns it into a plain dict (ready for JSON) → {'customer': 'Meera', 'items': [('pen', 10), ('bag', 450)], 'discount': 0.1, 'total': 414.0}.
- **Lines 20–21** \`replace\` makes a **copy with some fields changed** (the original is untouched; \`__post_init__\` runs again) → 460.0 414.0.
- **Line 22** → False: separate lists.
- **Lines 23–26** → Error: discount must be between 0 and 0.5.`,
      hi: `- **Line 7** \`field(default_factory=list)\` **har** naye object ke liye \`list()\` bulata hai, isliye har order ko apni khaali list milti hai. (\`items: list = []\` likhna \`ValueError\` se mana ho jaata hai, jo tumhe saanjhi list ke jaal se bachata hai.)
- **Line 9** \`init=False\`: \`__init__\` ka parameter nahi; ise hum khud bharte hain.
- **Line 11–14** \`__post_init__\` bane hue \`__init__\` ke turant baad chalta hai: **validation** aur **calculated fields** ki jagah.
- **Line 18** 460 × 0.9 → 414.0.
- **Line 19** \`asdict\` ise saadi dict bana deta hai (JSON ke liye taiyaar) → {'customer': 'Meera', 'items': [('pen', 10), ('bag', 450)], 'discount': 0.1, 'total': 414.0}.
- **Line 20–21** \`replace\` **kuch fields badal kar copy** banata hai (original waisa hi; \`__post_init__\` phir chalta hai) → 460.0 414.0.
- **Line 22** → False: alag lists.
- **Line 23–26** → Error: discount must be between 0 and 0.5.` } },

    { title: { en: 'Sortable, frozen dataclasses', hi: 'Sort hone wali, frozen dataclasses' },
      code: c`from dataclasses import dataclass, field, FrozenInstanceError


@dataclass(order=True, frozen=True)
class Version:
    major: int
    minor: int = 0
    patch: int = 0


vs = [Version(1, 10), Version(1, 2, 5), Version(2)]
print(sorted(vs)[0])
print(max(vs))
print({Version(1, 0), Version(1)})
try:
    vs[0].major = 9
except FrozenInstanceError:
    print("frozen: cannot change")


@dataclass(order=True)
class Ranked:
    score: int
    name: str = field(compare=False)


print(sorted([Ranked(80, "Ravi"), Ranked(95, "Asha"), Ranked(80, "Meera")]))
print(Ranked(80, "A") == Ranked(80, "B"))` },
    { how: { en: `- **Line 4** \`order=True\` adds \`<\`, \`<=\`, \`>\`, \`>=\` that compare fields **in order** (like tuples): major, then minor, then patch. \`frozen=True\` makes objects **read-only**, and therefore safely **hashable**.
- **Lines 12–13** → Version(major=1, minor=2, patch=5) and Version(major=2, minor=0, patch=0).
- **Line 14** equal frozen objects collapse in a set → {Version(major=1, minor=0, patch=0)}.
- **Lines 15–18** → frozen: cannot change.
- **Lines 21–24** \`field(compare=False)\` leaves a field out of \`==\` and ordering, so ranking is by score only.
- **Line 27** sorting is stable, so the two 80s keep their order → [Ranked(score=80, name='Ravi'), Ranked(score=80, name='Meera'), Ranked(score=95, name='Asha')].
- **Line 28** → True.`,
      hi: `- **Line 4** \`order=True\` \`<\`, \`<=\`, \`>\`, \`>=\` jodta hai jo fields **kram se** compare karte hain (tuples ki tarah): major, phir minor, phir patch. \`frozen=True\` objects ko **read-only** banata hai, aur isliye surakshit roop se **hashable**.
- **Line 12–13** → Version(major=1, minor=2, patch=5) aur Version(major=2, minor=0, patch=0).
- **Line 14** barabar frozen objects set mein ek ho jaate hain → {Version(major=1, minor=0, patch=0)}.
- **Line 15–18** → frozen: cannot change.
- **Line 21–24** \`field(compare=False)\` field ko \`==\` aur ordering se bahar rakhta hai, isliye ranking sirf score se.
- **Line 27** sorting stable hai, isliye dono 80 apna kram rakhte hain → [Ranked(score=80, name='Ravi'), Ranked(score=80, name='Meera'), Ranked(score=95, name='Asha')].
- **Line 28** → True.` } },
    { tip: { en: `**Which container for records?**

| Choice | Good for |
|---|---|
| \`dict\` | quick, flexible data from JSON; no fixed fields |
| \`namedtuple\` / \`typing.NamedTuple\` | small, read-only records that also act like tuples |
| \`@dataclass\` | records with defaults, validation and methods (the usual choice) |
| plain class | objects with lots of behaviour and rules |
| \`pydantic.BaseModel\` (outside library) | data from users or APIs that must be validated |`,
      hi: `**Records ke liye kaunsa container?**

| Chunaav | Kis kaam ka |
|---|---|
| \`dict\` | JSON se aaya jaldi, lachila data; tay fields nahi |
| \`namedtuple\` / \`typing.NamedTuple\` | chhote, read-only records jo tuple ki tarah bhi chalein |
| \`@dataclass\` | defaults, validation aur methods wale records (aam chunaav) |
| saadi class | bahut behaviour aur niyamon wale objects |
| \`pydantic.BaseModel\` (bahar ki library) | users ya APIs se aaya data jise validate karna ho |` } },

    { h: { en: 'Enum: a fixed set of choices', hi: 'Enum: choices ka tay set' } },
    { title: { en: 'Order statuses', hi: 'Order statuses' },
      code: c`from enum import Enum, auto


class Status(Enum):
    PENDING = "pending"
    SHIPPED = "shipped"
    DELIVERED = "delivered"
    CANCELLED = "cancelled"


s = Status.SHIPPED
print(s, s.name, s.value)
print(Status("delivered"), Status["PENDING"])
print([st.name for st in Status], len(Status))
print(s is Status.SHIPPED, s == "shipped", s.value == "shipped")
try:
    Status("shiped")
except ValueError as e:
    print("ValueError:", e)


class Level(Enum):
    LOW = auto()
    MEDIUM = auto()
    HIGH = auto()


print([(lv.name, lv.value) for lv in Level])` },
    { how: { en: `- **Lines 4–8** each member has a **name** (SHIPPED) and a **value** ("shipped"). Names are written in CAPITALS.
- **Line 12** → Status.SHIPPED SHIPPED shipped.
- **Line 13** look up a member **by value** with \`Status(...)\` (e.g. text from a database) or **by name** with \`Status[...]\` → Status.DELIVERED Status.PENDING.
- **Line 14** enums can be looped over in definition order → ['PENDING', 'SHIPPED', 'DELIVERED', 'CANCELLED'] 4.
- **Line 15** each member exists exactly once, so compare with \`is\` or \`==\`. A member is **not** equal to its plain value → True False True.
- **Lines 16–19** typos are caught immediately → ValueError: 'shiped' is not a valid Status.
- **Lines 22–25** \`auto()\` numbers members for you when the value doesn't matter → [('LOW', 1), ('MEDIUM', 2), ('HIGH', 3)].`,
      hi: `- **Line 4–8** har member ka ek **name** (SHIPPED) aur **value** ("shipped") hai. Names CAPITALS mein likhe jaate hain.
- **Line 12** → Status.SHIPPED SHIPPED shipped.
- **Line 13** \`Status(...)\` se member **value se** dhoondho (jaise database se aaya text) ya \`Status[...]\` se **naam se** → Status.DELIVERED Status.PENDING.
- **Line 14** enums par likhne ke kram mein loop chal sakta hai → ['PENDING', 'SHIPPED', 'DELIVERED', 'CANCELLED'] 4.
- **Line 15** har member bilkul ek baar hota hai, isliye \`is\` ya \`==\` se compare karo. Member apni saadi value ke barabar **nahi** hota → True False True.
- **Line 16–19** typo turant pakdi jaati hai → ValueError: 'shiped' is not a valid Status.
- **Line 22–25** jab value se farak na pade to \`auto()\` members ko number de deta hai → [('LOW', 1), ('MEDIUM', 2), ('HIGH', 3)].` } },
    { title: { en: 'Enums with methods, IntEnum and StrEnum', hi: 'Methods wale enums, IntEnum aur StrEnum' },
      code: c`from enum import Enum, IntEnum, StrEnum
from http import HTTPStatus


class Light(Enum):
    RED = "red"
    GREEN = "green"
    YELLOW = "yellow"

    def next(self):
        members = list(Light)
        return members[(members.index(self) + 1) % len(members)]

    def can_go(self):
        return self is Light.GREEN


light = Light.RED
for _ in range(4):
    print(light.name, light.can_go(), end=" | ")
    light = light.next()
print()


class Priority(IntEnum):
    LOW = 1
    MEDIUM = 2
    HIGH = 3


class Color(StrEnum):
    RED = "red"
    BLUE = "blue"


print(Priority.HIGH > Priority.LOW, Priority.HIGH + 1, sorted([Priority.HIGH, Priority.LOW]))
print(Color.RED == "red", Color.BLUE.upper())
print(HTTPStatus.NOT_FOUND.value, HTTPStatus(200).phrase)` },
    { how: { en: `- **Lines 10–15** enums are classes, so they can have methods. \`self\` is the member.
- **Lines 18–22** → RED False | GREEN True | YELLOW False | RED False |.
- **Lines 25–28** \`IntEnum\` members **are** ints: they compare and calculate with numbers → True 4 [<Priority.LOW: 1>, <Priority.HIGH: 3>].
- **Lines 31–33** \`StrEnum\` (Python 3.11+) members **are** strings → True BLUE.
- **Line 38** the standard library's HTTP status codes are an IntEnum → 404 OK.

Use plain \`Enum\` by default; reach for \`IntEnum\`/\`StrEnum\` when members must mix with ints or strings (APIs, databases, JSON).`,
      hi: `- **Line 10–15** enums classes hain, isliye unme methods ho sakte hain. \`self\` member hai.
- **Line 18–22** → RED False | GREEN True | YELLOW False | RED False |.
- **Line 25–28** \`IntEnum\` members ints **hain**: numbers ke saath compare aur calculate hote hain → True 4 [<Priority.LOW: 1>, <Priority.HIGH: 3>].
- **Line 31–33** \`StrEnum\` (Python 3.11+) members strings **hain** → True BLUE.
- **Line 38** standard library ke HTTP status codes IntEnum hain → 404 OK.

Default mein saada \`Enum\` use karo; jab members ko ints ya strings ke saath milna ho (APIs, databases, JSON) tab \`IntEnum\`/\`StrEnum\`.` } },
    { warn: { en: `Two members with the **same value** don't make two members: the second becomes an **alias** of the first (\`class A(Enum): X = 1; Y = 1\` → \`A.Y is A.X\`). Add the \`@enum.unique\` decorator to turn that into an error.`,
      hi: `**Ek hi value** wale do members do members nahi banate: doosra pehle ka **alias** ban jaata hai (\`class A(Enum): X = 1; Y = 1\` → \`A.Y is A.X\`). Ise error banane ke liye \`@enum.unique\` decorator lagao.` } },

    { h: { en: 'Abstract base classes', hi: 'Abstract base classes' } },
    { title: { en: 'Forcing children to implement methods', hi: 'Bacchon ko methods likhne par majboor karna' },
      code: c`from abc import ABC, abstractmethod
import math


class Shape(ABC):
    @abstractmethod
    def area(self):
        ...

    @abstractmethod
    def perimeter(self):
        ...

    def describe(self):
        return f"{type(self).__name__}: area {self.area():.1f}, perimeter {self.perimeter():.1f}"


class Circle(Shape):
    def __init__(self, r):
        self.r = r

    def area(self):
        return math.pi * self.r ** 2

    def perimeter(self):
        return 2 * math.pi * self.r


class Line(Shape):
    def area(self):
        return 0


for make in [Shape, Line, lambda: Circle(1)]:
    try:
        print(make().describe())
    except TypeError:
        print("TypeError: can't create", make.__name__)` },
    { how: { en: `- **Line 5** inheriting from \`ABC\` makes Shape an **abstract base class**.
- **Lines 6–12** \`@abstractmethod\` marks methods that every child **must** implement. The body \`...\` (Ellipsis) just means "nothing here".
- **Lines 14–15** abstract classes can still have normal methods that rely on the abstract ones.
- **Line 34** the loop tries to create each class:
  - \`Shape()\` → TypeError: abstract classes can't be created.
  - \`Line()\` → TypeError: it forgot \`perimeter\`. The mistake shows up **when you create the object**, not later deep inside some calculation.
  - \`Circle(1)\` works → Circle: area 3.1, perimeter 6.3.
- The printed lines are: TypeError: can't create Shape / TypeError: can't create Line / Circle: area 3.1, perimeter 6.3.

Compare with the last lesson's \`raise NotImplementedError\`: that only fails when the missing method is **called**; an ABC fails as soon as the object is made.`,
      hi: `- **Line 5** \`ABC\` se inherit karne par Shape **abstract base class** ban jaati hai.
- **Line 6–12** \`@abstractmethod\` un methods ko chinhit karta hai jo har bacche ko **likhne hi** padenge. Body \`...\` (Ellipsis) ka matlab bas "yahan kuch nahi".
- **Line 14–15** abstract classes mein normal methods bhi ho sakte hain jo abstract walon par tike hon.
- **Line 34** loop har class banane ki koshish karta hai:
  - \`Shape()\` → TypeError: abstract classes nahi ban sakti.
  - \`Line()\` → TypeError: ye \`perimeter\` bhool gayi. Galti **object banate hi** dikhti hai, baad mein kisi calculation ke andar nahi.
  - \`Circle(1)\` chalta hai → Circle: area 3.1, perimeter 6.3.
- Print hui lines: TypeError: can't create Shape / TypeError: can't create Line / Circle: area 3.1, perimeter 6.3.

Pichhle lesson ke \`raise NotImplementedError\` se tulna karo: wo sirf tab fail hota hai jab gayab method **bulaya** jaaye; ABC object bante hi fail hota hai.` } },
    { tip: { en: `The module \`collections.abc\` has ready-made abstract classes describing what an object can do: \`isinstance(x, Iterable)\`, \`isinstance(x, Mapping)\`, \`isinstance(x, Callable)\`. They're handy in functions that accept "anything list-like" or "anything dict-like".`,
      hi: `Module \`collections.abc\` mein bani-banayi abstract classes hain jo batati hain object kya kar sakta hai: \`isinstance(x, Iterable)\`, \`isinstance(x, Mapping)\`, \`isinstance(x, Callable)\`. Ye un functions mein kaam aati hain jo "koi bhi list jaisi" ya "koi bhi dict jaisi" cheez lete hain.` } },

    { h: { en: 'Practice: quick check', hi: 'Practice: jaldi check' } },
    { quiz: [
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'from dataclasses import dataclass\n\n@dataclass\nclass P:\n    x: int\n    y: int = 0\n\nprint(P(3))', answer: 'P(x=3, y=0)', out: true, why: { en: 'The generated __repr__ shows every field.', hi: 'Bana hua __repr__ har field dikhata hai.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'from dataclasses import dataclass\n\n@dataclass\nclass P:\n    x: int\n\nprint(P(1) == P(1), P(1) is P(1))', answer: 'True False', out: true, why: { en: '__eq__ compares fields.', hi: '__eq__ fields compare karta hai.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'from dataclasses import dataclass, replace\n\n@dataclass\nclass C:\n    lr: float = 0.1\n    epochs: int = 5\n\na = C()\nb = replace(a, epochs=20)\nprint(a.epochs, b.epochs)', answer: '5 20', out: true, why: { en: 'replace returns a changed copy.', hi: 'replace badli hui copy lautata hai.' } },
      { q: { en: 'Why use `field(default_factory=list)` instead of `= []`?', hi: '`= []` ki jagah `field(default_factory=list)` kyun?' }, options: [{ en: 'It is faster', hi: 'Ye tez hai' }, { en: 'Each object gets its own new list', hi: 'Har object ko apni nayi list milti hai' }, { en: 'It sorts the list', hi: 'Ye list sort karta hai' }], answer: 1, why: { en: 'A plain [] default would be shared, so dataclasses forbid it.', hi: 'Saada [] default saanjha hota, isliye dataclasses ise mana karti hain.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'from enum import Enum\n\nclass Size(Enum):\n    S = "small"\n    L = "large"\n\nprint(Size("large").name, Size.S.value)', answer: 'L small', out: true, why: { en: 'Size(value) looks up by value.', hi: 'Size(value) value se dhoondhta hai.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'from enum import Enum\n\nclass Size(Enum):\n    S = "small"\n\nprint(Size.S == "small")', answer: 'False', out: true, why: { en: 'A plain Enum member is not equal to its value.', hi: 'Saada Enum member apni value ke barabar nahi.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'from enum import IntEnum\n\nclass P(IntEnum):\n    LOW = 1\n    HIGH = 3\n\nprint(P.HIGH * 2, P.LOW < 2)', answer: '6 True', out: true, why: { en: 'IntEnum members are ints.', hi: 'IntEnum members ints hain.' } },
      { q: { en: 'What happens on `Shape()` when `Shape(ABC)` has an `@abstractmethod`?', hi: '`Shape(ABC)` mein `@abstractmethod` ho to `Shape()` par kya hota hai?' }, options: [{ en: 'It works normally', hi: 'Normal chalta hai' }, { en: 'TypeError: cannot instantiate', hi: 'TypeError: object nahi ban sakta' }, { en: 'NotImplementedError when created', hi: 'Banate waqt NotImplementedError' }], answer: 1, why: { en: 'Abstract classes cannot be created.', hi: 'Abstract classes nahi ban sakti.' } },
    ] },

    { h: { en: 'Practice: write the code', hi: 'Practice: code likho' } },
    { exercise: { task: { en: 'Write a dataclass `Book` with fields `title: str`, `author: str` and `pages: int = 100`.', hi: 'Dataclass `Book` likho jisme fields `title: str`, `author: str` aur `pages: int = 100` hon.' }, starter: 'from dataclasses import dataclass\n',
      test: c`import dataclasses
assert dataclasses.is_dataclass(Book), "Use @dataclass"
b = Book("Godan", "Premchand", 312)
assert repr(b) == "Book(title='Godan', author='Premchand', pages=312)", f"Got {b!r}"
assert Book("A", "B") == Book("A", "B", 100) and Book("A", "B").pages == 100`, solution: 'from dataclasses import dataclass\n\n\n@dataclass\nclass Book:\n    title: str\n    author: str\n    pages: int = 100' } },
    { exercise: { task: { en: 'Write a frozen dataclass `Point(x: float, y: float)` with a method `distance_to(other)`. Being frozen, points must be hashable and unchangeable.', hi: 'Frozen dataclass `Point(x: float, y: float)` likho jisme method `distance_to(other)` ho. Frozen hone se points hashable aur na-badalne wale hon.' }, starter: 'from dataclasses import dataclass\n',
      test: c`import dataclasses
p = Point(3, 4)
assert p.distance_to(Point(0, 0)) == 5.0
assert len({Point(1, 2), Point(1, 2), Point(2, 1)}) == 2
try:
    p.x = 10
    raise AssertionError("Point should be frozen")
except dataclasses.FrozenInstanceError:
    pass`, solution: 'from dataclasses import dataclass\n\n\n@dataclass(frozen=True)\nclass Point:\n    x: float\n    y: float\n\n    def distance_to(self, other):\n        return ((self.x - other.x) ** 2 + (self.y - other.y) ** 2) ** 0.5' } },
    { exercise: { task: { en: 'Write a dataclass `Cart` with `owner: str` and `items: list` defaulting to a new empty list (`default_factory`). Add `add(name, price)` (stores a tuple) and `total()`.', hi: 'Dataclass `Cart` likho jisme `owner: str` aur `items: list` ho jiska default nayi khaali list (`default_factory`) ho. `add(name, price)` (tuple rakhe) aur `total()` jodo.' }, starter: 'from dataclasses import dataclass, field\n',
      test: c`a = Cart("Asha")
b = Cart("Ravi")
a.add("pen", 10)
a.add("book", 120)
assert a.total() == 130 and a.items == [("pen", 10), ("book", 120)]
assert b.items == [] and b.total() == 0, "Each cart needs its own list"
assert repr(Cart("X")) == "Cart(owner='X', items=[])"`, solution: 'from dataclasses import dataclass, field\n\n\n@dataclass\nclass Cart:\n    owner: str\n    items: list = field(default_factory=list)\n\n    def add(self, name, price):\n        self.items.append((name, price))\n\n    def total(self):\n        return sum(price for _, price in self.items)' } },
    { exercise: { task: { en: 'Write a dataclass `Product(name: str, price: float, qty: int = 1)` whose `__post_init__` raises `ValueError` if price is negative or qty is less than 1. Add a property `total` (price × qty).', hi: 'Dataclass `Product(name: str, price: float, qty: int = 1)` likho jiska `__post_init__` price negative ya qty 1 se kam hone par `ValueError` de. Property `total` (price × qty) jodo.' }, starter: 'from dataclasses import dataclass\n',
      test: c`assert Product("Pen", 10, 3).total == 30 and Product("Bag", 450).total == 450
for args in [("X", -1), ("Y", 10, 0)]:
    try:
        Product(*args)
        raise AssertionError(f"Product{args} should raise ValueError")
    except ValueError:
        pass`, solution: 'from dataclasses import dataclass\n\n\n@dataclass\nclass Product:\n    name: str\n    price: float\n    qty: int = 1\n\n    def __post_init__(self):\n        if self.price < 0:\n            raise ValueError("price cannot be negative")\n        if self.qty < 1:\n            raise ValueError("qty must be at least 1")\n\n    @property\n    def total(self):\n        return self.price * self.qty' } },
    { exercise: { task: { en: 'Write a dataclass `Rectangle(width: float, height: float)` with a field `area: float = field(init=False)` that `__post_init__` fills in.', hi: 'Dataclass `Rectangle(width: float, height: float)` likho jisme field `area: float = field(init=False)` ho jise `__post_init__` bhare.' }, starter: 'from dataclasses import dataclass, field\n',
      test: c`r = Rectangle(3, 4)
assert r.area == 12 and repr(r) == "Rectangle(width=3, height=4, area=12)", f"Got {r!r}"
try:
    Rectangle(1, 2, 3)
    raise AssertionError("area must not be an __init__ parameter")
except TypeError:
    pass`, solution: 'from dataclasses import dataclass, field\n\n\n@dataclass\nclass Rectangle:\n    width: float\n    height: float\n    area: float = field(init=False)\n\n    def __post_init__(self):\n        self.area = self.width * self.height' } },
    { exercise: { task: { en: 'Write `@dataclass(order=True)` class `Ranked` with `score: int` and `name: str = field(compare=False)`, so ranking uses the score only. Then print the names in `players` (a list of `(name, score)`) from highest to lowest score, one per line; equal scores keep their original order.', hi: '`@dataclass(order=True)` class `Ranked` likho jisme `score: int` aur `name: str = field(compare=False)` ho, taaki ranking sirf score se ho. Phir `players` (`(name, score)` ki list) ke naam sabse zyada se sabse kam score tak, har line mein ek print karo; barabar score apna asli kram rakhein.' }, starter: 'from dataclasses import dataclass, field\n\nplayers = [("Ravi", 80), ("Asha", 95), ("Meera", 80), ("Kabir", 60)]\n',
      test: c`assert Ranked(80, "A") == Ranked(80, "B") and Ranked(70, "Z") < Ranked(80, "A")
assert rerun() == "Asha\nRavi\nMeera\nKabir", f"Got {rerun()!r}"
assert rerun(players=[("x", 1), ("y", 2)]) == "y\nx"`, solution: 'from dataclasses import dataclass, field\n\n\n@dataclass(order=True)\nclass Ranked:\n    score: int\n    name: str = field(compare=False)\n\n\nplayers = [("Ravi", 80), ("Asha", 95), ("Meera", 80), ("Kabir", 60)]\nranked = sorted((Ranked(s, n) for n, s in players), key=lambda r: -r.score)\nfor r in ranked:\n    print(r.name)' } },
    { exercise: { task: { en: 'Write a dataclass `TrainConfig` with `lr: float = 0.001`, `epochs: int = 10` and `batch_size: int = 32`. Then write `grid(cfg, lrs)` returning a list of copies of `cfg`, one per learning rate, made with `replace`.', hi: 'Dataclass `TrainConfig` likho jisme `lr: float = 0.001`, `epochs: int = 10` aur `batch_size: int = 32` ho. Phir `grid(cfg, lrs)` likho jo `replace` se bani `cfg` ki copies ki list lautaye, har learning rate ke liye ek.' }, starter: 'from dataclasses import dataclass, replace, asdict\n',
      test: c`base = TrainConfig(epochs=20)
runs = grid(base, [0.1, 0.01])
assert [asdict(r) for r in runs] == [{"lr": 0.1, "epochs": 20, "batch_size": 32}, {"lr": 0.01, "epochs": 20, "batch_size": 32}]
assert base.lr == 0.001, "The original config must not change"
assert grid(base, []) == []`, solution: 'from dataclasses import dataclass, replace, asdict\n\n\n@dataclass\nclass TrainConfig:\n    lr: float = 0.001\n    epochs: int = 10\n    batch_size: int = 32\n\n\ndef grid(cfg, lrs):\n    return [replace(cfg, lr=lr) for lr in lrs]' } },
    { exercise: { task: { en: 'Write an Enum `Weekday` with MONDAY = 1 … SUNDAY = 7 and a method `is_weekend()` (Saturday and Sunday).', hi: 'Enum `Weekday` likho jisme MONDAY = 1 … SUNDAY = 7 ho aur method `is_weekend()` (Saturday aur Sunday).' }, starter: 'from enum import Enum\n',
      test: c`assert [d.name for d in Weekday] == ["MONDAY", "TUESDAY", "WEDNESDAY", "THURSDAY", "FRIDAY", "SATURDAY", "SUNDAY"]
assert Weekday(6) is Weekday.SATURDAY and Weekday.SUNDAY.is_weekend() and not Weekday.FRIDAY.is_weekend()
assert [d.value for d in Weekday if d.is_weekend()] == [6, 7]`, solution: 'from enum import Enum\n\n\nclass Weekday(Enum):\n    MONDAY = 1\n    TUESDAY = 2\n    WEDNESDAY = 3\n    THURSDAY = 4\n    FRIDAY = 5\n    SATURDAY = 6\n    SUNDAY = 7\n\n    def is_weekend(self):\n        return self in (Weekday.SATURDAY, Weekday.SUNDAY)' } },
    { exercise: { task: { en: 'Write an Enum `Light` with RED, GREEN, YELLOW (values `"red"`, `"green"`, `"yellow"`) and a method `next()` that cycles RED → GREEN → YELLOW → RED.', hi: 'Enum `Light` likho jisme RED, GREEN, YELLOW (values `"red"`, `"green"`, `"yellow"`) ho aur method `next()` jo RED → GREEN → YELLOW → RED ghoome.' }, starter: 'from enum import Enum\n',
      test: c`assert Light.RED.next() is Light.GREEN and Light.GREEN.next() is Light.YELLOW and Light.YELLOW.next() is Light.RED
assert Light("green") is Light.GREEN`, solution: 'from enum import Enum\n\n\nclass Light(Enum):\n    RED = "red"\n    GREEN = "green"\n    YELLOW = "yellow"\n\n    def next(self):\n        members = list(Light)\n        return members[(members.index(self) + 1) % len(members)]' } },
    { exercise: { task: { en: 'Write an Enum `OrderStatus` (PLACED, SHIPPED, DELIVERED, CANCELLED) with a method `can_move_to(new)`. Allowed: PLACED → SHIPPED or CANCELLED, SHIPPED → DELIVERED. Nothing else.', hi: 'Enum `OrderStatus` (PLACED, SHIPPED, DELIVERED, CANCELLED) likho jisme method `can_move_to(new)` ho. Ijaazat: PLACED → SHIPPED ya CANCELLED, SHIPPED → DELIVERED. Aur kuch nahi.' }, starter: 'from enum import Enum, auto\n',
      test: c`S = OrderStatus
ok = {(S.PLACED, S.SHIPPED), (S.PLACED, S.CANCELLED), (S.SHIPPED, S.DELIVERED)}
for a in S:
    for b in S:
        assert a.can_move_to(b) == ((a, b) in ok), f"{a.name} -> {b.name} should be {(a, b) in ok}"`, solution: 'from enum import Enum, auto\n\n\nclass OrderStatus(Enum):\n    PLACED = auto()\n    SHIPPED = auto()\n    DELIVERED = auto()\n    CANCELLED = auto()\n\n    def can_move_to(self, new):\n        allowed = {\n            OrderStatus.PLACED: {OrderStatus.SHIPPED, OrderStatus.CANCELLED},\n            OrderStatus.SHIPPED: {OrderStatus.DELIVERED},\n        }\n        return new in allowed.get(self, set())' } },
    { exercise: { task: { en: 'Given the `Status` enum, write `parse_status(text)` that ignores spaces and capitals (`"  Shipped "` → `Status.SHIPPED`) and raises `ValueError` for unknown text.', hi: 'Diye `Status` enum se `parse_status(text)` likho jo spaces aur capitals ignore kare (`"  Shipped "` → `Status.SHIPPED`) aur anjaan text par `ValueError` de.' }, starter: 'from enum import Enum\n\nclass Status(Enum):\n    PENDING = "pending"\n    SHIPPED = "shipped"\n    DELIVERED = "delivered"\n\ndef parse_status(text):\n    pass\n',
      test: c`assert parse_status("  Shipped ") is Status.SHIPPED and parse_status("PENDING") is Status.PENDING
try:
    parse_status("lost")
    raise AssertionError("Unknown text should raise ValueError")
except ValueError:
    pass`, solution: 'from enum import Enum\n\nclass Status(Enum):\n    PENDING = "pending"\n    SHIPPED = "shipped"\n    DELIVERED = "delivered"\n\ndef parse_status(text):\n    return Status(text.strip().lower())' } },
    { exercise: { task: { en: 'Using the `Status` enum, count the statuses in `rows` (values as text) and print `NAME: count` for **every** member in definition order (including 0).', hi: '`Status` enum use karke `rows` (text values) ke statuses gino aur **har** member ke liye definition ke kram mein `NAME: count` print karo (0 samet).' }, starter: 'from enum import Enum\n\nclass Status(Enum):\n    PENDING = "pending"\n    SHIPPED = "shipped"\n    DELIVERED = "delivered"\n\nrows = ["shipped", "pending", "shipped", "shipped"]\n',
      test: c`assert rerun() == "PENDING: 1\nSHIPPED: 3\nDELIVERED: 0"
assert rerun(rows=[]) == "PENDING: 0\nSHIPPED: 0\nDELIVERED: 0"`, solution: 'from enum import Enum\n\nclass Status(Enum):\n    PENDING = "pending"\n    SHIPPED = "shipped"\n    DELIVERED = "delivered"\n\nrows = ["shipped", "pending", "shipped", "shipped"]\ncounts = {s: 0 for s in Status}\nfor r in rows:\n    counts[Status(r)] += 1\nfor s in Status:\n    print(f"{s.name}: {counts[s]}")' } },
    { exercise: { task: { en: 'Make `Shape` an abstract base class with abstract methods `area()` and `perimeter()`. Implement `Circle(r)` and `Square(side)`.', hi: '`Shape` ko abstract base class banao jisme abstract methods `area()` aur `perimeter()` hon. `Circle(r)` aur `Square(side)` likho.' }, starter: 'from abc import ABC, abstractmethod\nimport math\n\nclass Shape:\n    pass\n',
      test: c`import math
for bad in [lambda: Shape()]:
    try:
        bad()
        raise AssertionError("Shape() must raise TypeError (make it abstract)")
    except TypeError:
        pass
class Half(Shape):
    def area(self):
        return 1
try:
    Half()
    raise AssertionError("A child missing perimeter() must not be creatable")
except TypeError:
    pass
assert Square(3).area() == 9 and Square(3).perimeter() == 12
assert abs(Circle(1).area() - math.pi) < 1e-9 and abs(Circle(1).perimeter() - 2 * math.pi) < 1e-9`, solution: 'from abc import ABC, abstractmethod\nimport math\n\n\nclass Shape(ABC):\n    @abstractmethod\n    def area(self):\n        ...\n\n    @abstractmethod\n    def perimeter(self):\n        ...\n\n\nclass Circle(Shape):\n    def __init__(self, r):\n        self.r = r\n\n    def area(self):\n        return math.pi * self.r ** 2\n\n    def perimeter(self):\n        return 2 * math.pi * self.r\n\n\nclass Square(Shape):\n    def __init__(self, side):\n        self.side = side\n\n    def area(self):\n        return self.side ** 2\n\n    def perimeter(self):\n        return 4 * self.side' } },
    { exercise: { task: { en: 'Write an abstract `Notifier` with abstract `send(to, msg)`. `EmailNotifier.send` returns `"Email to <to>: <msg>"`; `SMSNotifier.send` returns `"SMS to <to>: <msg>"` but cuts `msg` to its first 20 characters. Then write `notify_all(notifiers, to, msg)` returning the list of results.', hi: 'Abstract `Notifier` likho jisme abstract `send(to, msg)` ho. `EmailNotifier.send` `"Email to <to>: <msg>"` lautaye; `SMSNotifier.send` `"SMS to <to>: <msg>"` lautaye par `msg` ko pehle 20 characters tak kaat de. Phir `notify_all(notifiers, to, msg)` likho jo results ki list lautaye.' }, starter: 'from abc import ABC, abstractmethod\n',
      test: c`msg = "Your order has been shipped today"
out = notify_all([EmailNotifier(), SMSNotifier()], "Asha", msg)
assert out == ["Email to Asha: Your order has been shipped today", "SMS to Asha: Your order has been "], f"Got {out}"
try:
    Notifier()
    raise AssertionError("Notifier must be abstract")
except TypeError:
    pass`, solution: 'from abc import ABC, abstractmethod\n\n\nclass Notifier(ABC):\n    @abstractmethod\n    def send(self, to, msg):\n        ...\n\n\nclass EmailNotifier(Notifier):\n    def send(self, to, msg):\n        return f"Email to {to}: {msg}"\n\n\nclass SMSNotifier(Notifier):\n    def send(self, to, msg):\n        return f"SMS to {to}: {msg[:20]}"\n\n\ndef notify_all(notifiers, to, msg):\n    return [n.send(to, msg) for n in notifiers]' } },
    { exercise: { task: { en: 'Write an abstract `Employee(name)` with an abstract **property** `monthly_pay` (stack `@property` above `@abstractmethod`) and a normal method `yearly()` = 12 × monthly_pay. `Salaried(name, annual)` pays annual / 12 rounded to 2 decimals; `Hourly(name, rate, hours)` pays rate × hours.', hi: 'Abstract `Employee(name)` likho jisme abstract **property** `monthly_pay` ho (`@abstractmethod` ke upar `@property`) aur normal method `yearly()` = 12 × monthly_pay. `Salaried(name, annual)` annual / 12 (2 decimal round) deta hai; `Hourly(name, rate, hours)` rate × hours.' }, starter: 'from abc import ABC, abstractmethod\n',
      test: c`s = Salaried("Asha", 700000)
h = Hourly("Ravi", 250, 120)
assert s.monthly_pay == 58333.33 and h.monthly_pay == 30000 and h.yearly() == 360000
assert s.name == "Asha" and round(s.yearly(), 2) == 699999.96
try:
    Employee("X")
    raise AssertionError("Employee must be abstract")
except TypeError:
    pass`, solution: 'from abc import ABC, abstractmethod\n\n\nclass Employee(ABC):\n    def __init__(self, name):\n        self.name = name\n\n    @property\n    @abstractmethod\n    def monthly_pay(self):\n        ...\n\n    def yearly(self):\n        return 12 * self.monthly_pay\n\n\nclass Salaried(Employee):\n    def __init__(self, name, annual):\n        super().__init__(name)\n        self.annual = annual\n\n    @property\n    def monthly_pay(self):\n        return round(self.annual / 12, 2)\n\n\nclass Hourly(Employee):\n    def __init__(self, name, rate, hours):\n        super().__init__(name)\n        self.rate = rate\n        self.hours = hours\n\n    @property\n    def monthly_pay(self):\n        return self.rate * self.hours' } },
    { exercise: { task: { en: 'Write an `IntEnum` `Priority` (LOW = 1, MEDIUM = 2, HIGH = 3). `tasks` is a list of `(task, priority name)`. Print the tasks from highest to lowest priority as `HIGH: task`, one per line (equal priorities keep their order).', hi: '`IntEnum` `Priority` (LOW = 1, MEDIUM = 2, HIGH = 3) likho. `tasks` `(task, priority name)` ki list hai. Tasks sabse oonchi se sabse neechi priority tak `HIGH: task` ki tarah, har line mein ek print karo (barabar priority apna kram rakhe).' }, starter: 'from enum import IntEnum\n\ntasks = [("email", "LOW"), ("bug fix", "HIGH"), ("review", "MEDIUM"), ("deploy", "HIGH")]\n',
      test: c`assert Priority.HIGH > Priority.MEDIUM > Priority.LOW and Priority.HIGH == 3
assert rerun() == "HIGH: bug fix\nHIGH: deploy\nMEDIUM: review\nLOW: email"
assert rerun(tasks=[("a", "LOW")]) == "LOW: a"`, solution: 'from enum import IntEnum\n\n\nclass Priority(IntEnum):\n    LOW = 1\n    MEDIUM = 2\n    HIGH = 3\n\n\ntasks = [("email", "LOW"), ("bug fix", "HIGH"), ("review", "MEDIUM"), ("deploy", "HIGH")]\nfor task, p in sorted(tasks, key=lambda t: Priority[t[1]], reverse=True):\n    print(f"{p}: {task}")' } },
  ],
};
