// Python › OOP › 7. How objects work inside: __dict__, __slots__, attribute hooks, descriptors, __new__, __init_subclass__, metaclasses, weakref. Original lesson for CodeSeekho.
const c = String.raw;

export default {
  id: 'oop-internals',
  title: { en: 'OOP internals: slots, attribute hooks, descriptors, __new__, metaclasses and weak references', hi: 'OOP ke andar: slots, attribute hooks, descriptors, __new__, metaclasses aur weak references' },
  blocks: [
    { en: `The earlier OOP lessons showed **how to use** classes. This one opens the bonnet: what really happens when you write \`obj.attr\` or create an object. These tools are what frameworks like **Django, SQLAlchemy, Pydantic, dataclasses and pytest** are built from, so knowing them lets you read library code and build your own powerful classes.

| Tool | What it controls | Typical use |
|---|---|---|
| \`__dict__\` | where an object's attributes live (a normal dict) | inspecting, \`vars(obj)\` |
| \`__slots__\` | a fixed list of attributes, no \`__dict__\` | millions of small objects use less memory; typos raise errors |
| \`__getattr__\` | called **only when** normal lookup fails | default values, proxies, wrapping APIs |
| \`__getattribute__\` | called for **every** attribute read | rarely needed; easy to cause infinite recursion |
| \`__setattr__\` / \`__delattr__\` | every attribute assignment / deletion | read-only objects, validation, change tracking |
| **Descriptors** (\`__get__\`, \`__set__\`, \`__set_name__\`) | a class attribute that manages access to an attribute | reusable validation (ORM fields, Pydantic), \`property\`, methods themselves |
| \`functools.cached_property\` | compute once, then store | expensive derived values |
| \`__new__\` | **creates** the object (before \`__init__\` fills it) | subclassing immutables (int, str, tuple), singletons, caching instances |
| \`__init_subclass__\` | runs when someone **subclasses** your class | plugin registries, checking subclasses |
| **Metaclasses** | how **classes themselves** are created | ORMs, enums, ABCs; prefer the simpler tools above first |
| \`weakref\` | references that don't keep objects alive | caches that free memory, avoiding reference cycles |

The attribute lookup order for \`obj.x\`: **data descriptors** on the class (like a property with a setter) → the object's own \`__dict__\` → **non-data descriptors** and plain class attributes (methods live here) → \`__getattr__\` if defined → AttributeError.`,
      hi: `Pichhle OOP lessons ne dikhaya classes **kaise use** karein. Ye lesson andar jhaankta hai: \`obj.attr\` likhne ya object banane par asal mein kya hota hai. **Django, SQLAlchemy, Pydantic, dataclasses aur pytest** jaise frameworks inhi tools se bane hain, isliye inhe jaanne se library code padh sakte ho aur apni taaqatwar classes bana sakte ho.

| Tool | Kya control karta hai | Aam use |
|---|---|---|
| \`__dict__\` | object ke attributes kahan rehte hain (saadha dict) | jaanchna, \`vars(obj)\` |
| \`__slots__\` | attributes ki fixed list, koi \`__dict__\` nahi | laakhon chhote objects kam memory lete hain; typos par error |
| \`__getattr__\` | **sirf tab** bulaya jaata hai jab saadha lookup fail ho | default values, proxies, APIs lapetna |
| \`__getattribute__\` | **har** attribute padhne par | kabhi-kabhi hi chahiye; anant recursion aasaani se |
| \`__setattr__\` / \`__delattr__\` | har attribute assignment / deletion | read-only objects, validation, badlaav track karna |
| **Descriptors** (\`__get__\`, \`__set__\`, \`__set_name__\`) | class attribute jo kisi attribute ka access sambhale | reusable validation (ORM fields, Pydantic), \`property\`, khud methods |
| \`functools.cached_property\` | ek baar nikaalo, phir rakh lo | mehngi nikali hui values |
| \`__new__\` | object **banata** hai (\`__init__\` ke bharne se pehle) | immutables (int, str, tuple) ko subclass karna, singletons, instances cache karna |
| \`__init_subclass__\` | jab koi aapki class ko **subclass** kare tab chalta hai | plugin registries, subclasses jaanchna |
| **Metaclasses** | **classes khud** kaise banti hain | ORMs, enums, ABCs; pehle upar ke saral tools chuno |
| \`weakref\` | aise references jo objects ko zinda nahi rakhte | memory chhodne wale caches, reference cycles se bachna |

\`obj.x\` ka attribute lookup kram: class par **data descriptors** (jaise setter wali property) → object ka apna \`__dict__\` → **non-data descriptors** aur saadhe class attributes (methods yahan rehte hain) → \`__getattr__\` agar bana ho → AttributeError.` },

    { h: { en: '__dict__, __slots__ and attribute hooks', hi: '__dict__, __slots__ aur attribute hooks' } },
    { title: { en: 'Where attributes live, and intercepting access', hi: 'Attributes kahan rehte hain, aur access beech mein pakadna' },
      code: c`import sys

class PointDict:
    def __init__(self, x, y):
        self.x, self.y = x, y

class PointSlots:
    __slots__ = ("x", "y")
    def __init__(self, x, y):
        self.x, self.y = x, y

a, b = PointDict(1, 2), PointSlots(1, 2)
print(a.__dict__, hasattr(b, "__dict__"))
a.z = 3
try:
    b.z = 3
except AttributeError as e:
    print(type(e).__name__)
print(sys.getsizeof(a) + sys.getsizeof(a.__dict__) > sys.getsizeof(b))

class Config:
    def __init__(self, **values):
        self._values = values

    def __getattr__(self, name):
        if name in self._values:
            return self._values[name]
        raise AttributeError(f"no setting {name!r}")

    def __setattr__(self, name, value):
        if name != "_values" and hasattr(self, "_values"):
            raise AttributeError("settings are read-only")
        super().__setattr__(name, value)

cfg = Config(debug=True, port=8000)
print(cfg.port, cfg.debug, getattr(cfg, "theme", "light"))
try:
    cfg.port = 1
except AttributeError as e:
    print("AttributeError:", e)` },
    { how: { en: `- **Line 13** a normal object keeps attributes in a dict → {'x': 1, 'y': 2}; a slotted one has no \`__dict__\` → False.
- **Lines 14–18** you can add any attribute to a normal object (even by a typo!), but a slotted object only accepts the listed names → AttributeError.
- **Line 19** slots save memory per object (no dict) → True. With millions of objects (points, pixels, events) that's a big saving; dataclasses support it with \`@dataclass(slots=True)\`.
- **Lines 25–28** \`__getattr__\` runs **only for missing** attributes, so \`cfg.port\` reads from \`_values\`. Raising AttributeError (not KeyError) keeps \`getattr(obj, name, default)\` and \`hasattr\` working → 8000 True light.
- **Lines 30–33** \`__setattr__\` runs for **every** assignment, including the one in \`__init__\`, so we allow \`_values\` once and then refuse. Use \`super().__setattr__\` to actually store, otherwise you'd call yourself forever → AttributeError: settings are read-only.`,
      hi: `- **Line 13** saadha object attributes dict mein rakhta hai → {'x': 1, 'y': 2}; slotted wale ke paas \`__dict__\` nahi → False.
- **Line 14–18** saadhe object mein koi bhi attribute jod sakte ho (typo se bhi!), par slotted object sirf likhe naam leta hai → AttributeError.
- **Line 19** slots har object ki memory bachate hain (koi dict nahi) → True. Laakhon objects (points, pixels, events) ke saath ye badi bachat hai; dataclasses \`@dataclass(slots=True)\` se support karti hain.
- **Line 25–28** \`__getattr__\` **sirf gayab** attributes ke liye chalta hai, isliye \`cfg.port\` \`_values\` se padhta hai. AttributeError (KeyError nahi) raise karne se \`getattr(obj, name, default)\` aur \`hasattr\` chalte rehte hain → 8000 True light.
- **Line 30–33** \`__setattr__\` **har** assignment par chalta hai, \`__init__\` wale par bhi, isliye \`_values\` ek baar allow karke phir mana. Asal mein rakhne ke liye \`super().__setattr__\` use karo, warna khud ko hamesha bulate rahoge → AttributeError: settings are read-only.` } },

    { h: { en: 'Descriptors: reusable attribute logic', hi: 'Descriptors: dobara use hone wala attribute logic' } },
    { title: { en: 'A validated field you can reuse on any class', hi: 'Kisi bhi class par dobara use hone wala validated field' },
      code: c`from functools import cached_property

class Range:
    def __init__(self, low, high):
        self.low, self.high = low, high

    def __set_name__(self, owner, name):
        self.name = "_" + name

    def __get__(self, obj, objtype=None):
        if obj is None:
            return self
        return getattr(obj, self.name)

    def __set__(self, obj, value):
        if not self.low <= value <= self.high:
            raise ValueError(f"{self.name[1:]} must be between {self.low} and {self.high}, got {value}")
        setattr(obj, self.name, value)

class Student:
    marks = Range(0, 100)
    age = Range(5, 100)

    def __init__(self, name, marks, age):
        self.name, self.marks, self.age = name, marks, age

s = Student("Asha", 91, 15)
print(s.marks, s.age, vars(s))
try:
    s.marks = 120
except ValueError as e:
    print(e)

class Report:
    def __init__(self, nums):
        self.nums = nums

    @cached_property
    def total(self):
        print("computing...")
        return sum(self.nums)

r = Report([1, 2, 3])
print(r.total, r.total, "total" in vars(r))

class Demo:
    def method(self):
        return 1

d = Demo()
print(type(Demo.__dict__["method"]).__name__, type(d.method).__name__, Demo.__dict__["method"].__get__(d)())` },
    { how: { en: `- A **descriptor** is an object with \`__get__\`/\`__set__\` stored as a **class attribute**. When you read or write \`s.marks\`, Python calls the descriptor instead.
- **Lines 7–8** \`__set_name__\` is called when the class is created, telling the descriptor its name ("marks"), so one class can serve many fields.
- **Lines 10–13** \`obj is None\` means it was accessed on the class (\`Student.marks\`), so return the descriptor itself.
- **Lines 15–18** validate, then store the real value in the object under "_marks".
- **Lines 27–28** → 91 15 {'name': 'Asha', '_marks': 91, '_age': 15}. **Lines 29–32** → marks must be between 0 and 100, got 120. This is exactly how Django model fields and Pydantic fields work, and \`property\` itself is a descriptor.
- **Lines 34–44** \`cached_property\` computes on first access and stores the result in the object's \`__dict__\`, so the second read is free → computing... then 6 6 True.
- **Lines 46–51** even **methods** are descriptors: a function in a class dict becomes a **bound method** when read from an instance (\`__get__\` binds \`self\`) → function method 1.`,
      hi: `- **Descriptor** \`__get__\`/\`__set__\` wala object hai jo **class attribute** ki tarah rakha jaata hai. \`s.marks\` padhne ya likhne par Python descriptor ko bulata hai.
- **Line 7–8** \`__set_name__\` class bante waqt bulaya jaata hai, descriptor ko uska naam ("marks") batata hai, taaki ek class kai fields sambhal sake.
- **Line 10–13** \`obj is None\` matlab class par access hua (\`Student.marks\`), to descriptor khud lautao.
- **Line 15–18** jaancho, phir asli value object mein "_marks" naam se rakho.
- **Line 27–28** → 91 15 {'name': 'Asha', '_marks': 91, '_age': 15}. **Line 29–32** → marks must be between 0 and 100, got 120. Django model fields aur Pydantic fields bilkul aise kaam karte hain, aur \`property\` khud ek descriptor hai.
- **Line 34–44** \`cached_property\` pehli baar par nikaal kar result object ke \`__dict__\` mein rakhta hai, isliye doosri baar muft → computing... phir 6 6 True.
- **Line 46–51** **methods** bhi descriptors hain: class dict ka function instance se padhne par **bound method** ban jaata hai (\`__get__\` \`self\` baandhta hai) → function method 1.` } },

    { h: { en: 'Creating objects and classes: __new__, __init_subclass__, metaclasses, weakref', hi: 'Objects aur classes banana: __new__, __init_subclass__, metaclasses, weakref' } },
    { title: { en: 'Controlling creation', hi: 'Banne ko control karna' },
      code: c`import gc
import json
import weakref

class Rupees(float):
    def __new__(cls, amount):
        return super().__new__(cls, round(amount, 2))
    def __repr__(self):
        return f"₹{float(self):,.2f}"

p = Rupees(1234.567)
print(repr(p), p + 1, isinstance(p, float))

class Settings:
    _instance = None
    def __new__(cls):
        if cls._instance is None:
            cls._instance = super().__new__(cls)
            cls._instance.theme = "light"
        return cls._instance

s1, s2 = Settings(), Settings()
s1.theme = "dark"
print(s1 is s2, s2.theme)

class Exporter:
    registry = {}
    def __init_subclass__(cls, fmt, **kwargs):
        super().__init_subclass__(**kwargs)
        Exporter.registry[fmt] = cls

class CSVExporter(Exporter, fmt="csv"):
    def export(self, rows):
        return "\n".join(",".join(map(str, r)) for r in rows)

class JSONExporter(Exporter, fmt="json"):
    def export(self, rows):
        return json.dumps(rows)

print(sorted(Exporter.registry), Exporter.registry["csv"]().export([[1, 2], [3, 4]]).splitlines())

Dog = type("Dog", (), {"sound": "woof", "speak": lambda self: self.sound})
print(Dog().speak(), type(Dog), type(type))

class UpperAttrs(type):
    def __new__(mcls, name, bases, ns):
        new_ns = {k if k.startswith("__") else k.upper(): v for k, v in ns.items()}
        return super().__new__(mcls, name, bases, new_ns)

class Const(metaclass=UpperAttrs):
    pi = 3.14
    g = 9.8

print(hasattr(Const, "PI"), hasattr(Const, "pi"), Const.G)

class Image:
    def __init__(self, name):
        self.name = name

cache = weakref.WeakValueDictionary()
img = Image("logo.png")
cache["logo"] = img
print(list(cache.keys()))
del img
gc.collect()
print(list(cache.keys()))` },
    { how: { en: `- **Lines 5–12** \`float\` is immutable, so its value must be set in \`__new__\` (by the time \`__init__\` runs it's too late). \`__new__\` receives the **class** and returns the new object → ₹1,234.57 1235.57 True.
- **Lines 14–24** a **singleton**: \`__new__\` returns the same object every time → True dark. (Simpler alternatives: a module-level object, or \`functools.cache\` on a factory function.)
- **Lines 26–40** \`__init_subclass__\` runs for each subclass, receiving keyword arguments from the class line (\`fmt="csv"\`). Subclasses **register themselves**: no list to update by hand → ['csv', 'json'] ['1,2', '3,4']. Plugin systems, serializers and command routers use this.
- **Lines 42–43** classes are objects too, made by **\`type\`**: \`type(name, bases, namespace)\` builds a class at runtime. The class of a class is \`type\` (a **metaclass**) → woof <class 'type'> <class 'type'>.
- **Lines 45–54** a custom metaclass changes how classes are built: here it renames attributes to upper case → True False 9.8. Enum, ABC and ORM base classes use metaclasses. The rule of thumb: if a class decorator or \`__init_subclass__\` can do it, use those.
- **Lines 56–66** a normal dict would keep the image alive forever; a \`WeakValueDictionary\` only remembers objects that are still used elsewhere. After \`del img\` the entry disappears → ['logo'] then []. Used for caches of big objects (images, models) and to break parent ↔ child reference cycles.`,
      hi: `- **Line 5–12** \`float\` immutable hai, isliye uski value \`__new__\` mein set honi chahiye (\`__init__\` chalne tak der ho chuki). \`__new__\` **class** leta hai aur naya object lautata hai → ₹1,234.57 1235.57 True.
- **Line 14–24** **singleton**: \`__new__\` har baar wahi object lautata hai → True dark. (Saral vikalp: module-level object, ya factory function par \`functools.cache\`.)
- **Line 26–40** \`__init_subclass__\` har subclass ke liye chalta hai, class line ke keyword arguments (\`fmt="csv"\`) leta hai. Subclasses **khud ko register** karti hain: haath se update karne ki list nahi → ['csv', 'json'] ['1,2', '3,4']. Plugin systems, serializers aur command routers ye use karte hain.
- **Line 42–43** classes bhi objects hain, **\`type\`** se bani: \`type(name, bases, namespace)\` runtime par class banata hai. Class ki class \`type\` hai (ek **metaclass**) → woof <class 'type'> <class 'type'>.
- **Line 45–54** custom metaclass classes banne ka tareeka badalta hai: yahan attributes ko upper case naam deta hai → True False 9.8. Enum, ABC aur ORM base classes metaclasses use karti hain. Niyam: agar class decorator ya \`__init_subclass__\` se ho sake, to wahi use karo.
- **Line 56–66** saadha dict image ko hamesha zinda rakhta; \`WeakValueDictionary\` sirf un objects ko yaad rakhta hai jo kahin aur use ho rahe hain. \`del img\` ke baad entry gayab → ['logo'] phir []. Bade objects (images, models) ke caches aur parent ↔ child reference cycles todne mein use.` } },

    { h: { en: 'Practice: quick check', hi: 'Practice: jaldi check' } },
    { quiz: [
      { q: { en: 'When is `__getattr__` called?', hi: '`__getattr__` kab bulaya jaata hai?' }, options: [{ en: 'Only when normal attribute lookup fails', hi: 'Sirf jab saadha attribute lookup fail ho' }, { en: 'For every attribute read', hi: 'Har attribute padhne par' }, { en: 'Only for methods', hi: 'Sirf methods ke liye' }], answer: 0, why: { en: '__getattribute__ is the one called every time.', hi: 'Har baar wala __getattribute__ hai.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'class P:\n    __slots__ = ("x",)\np = P()\np.x = 1\ntry:\n    p.y = 2\nexcept AttributeError:\n    print("no y")', answer: 'no y', out: true, why: { en: 'Only slot names are allowed.', hi: 'Sirf slot naam chalte hain.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'C = type("C", (), {"x": 5})\nprint(C.x, type(C).__name__)', answer: '5 type', out: true, why: { en: 'type builds classes.', hi: 'type classes banata hai.' } },
      { q: { en: 'Why must `__new__` be used to make a subclass of `int` that rounds or changes its value?', hi: '`int` ki aisi subclass jo value badle, uske liye `__new__` kyun zaroori?' }, options: [{ en: 'ints are immutable, so the value is fixed when the object is created', hi: 'ints immutable hain, value object bante hi fix ho jaati hai' }, { en: '__init__ does not exist for ints', hi: 'ints ke liye __init__ hota hi nahi' }], answer: 0, why: { en: '__init__ runs after creation.', hi: '__init__ banne ke baad chalta hai.' } },
      { q: { en: 'Which of these are descriptors?', hi: 'Inme se descriptors kaun hain?' }, options: ['property', { en: 'plain functions (methods)', hi: 'saadhe functions (methods)' }, 'classmethod', { en: 'an int class attribute', hi: 'int class attribute' }], answer: [0, 1, 2], why: { en: 'They define __get__.', hi: 'Ye __get__ banate hain.' } },
    ] },

    { h: { en: 'Practice: write the code', hi: 'Practice: code likho' } },
    { exercise: { task: { en: 'Write a class `Pixel` with `__slots__ = ("x", "y", "color")` and an `__init__` setting all three. Adding any other attribute must raise AttributeError.', hi: '`__slots__ = ("x", "y", "color")` wali class `Pixel` likho jiska `__init__` teeno set kare. Koi aur attribute jodne par AttributeError aana chahiye.' }, starter: 'class Pixel:\n    def __init__(self, x, y, color):\n        self.x, self.y, self.color = x, y, color\n',
      test: c`p = Pixel(1, 2, "red")
assert (p.x, p.y, p.color) == (1, 2, "red") and not hasattr(p, "__dict__")
try:
    p.alpha = 0.5; ok = False
except AttributeError:
    ok = True
assert ok`, solution: 'class Pixel:\n    __slots__ = ("x", "y", "color")\n\n    def __init__(self, x, y, color):\n        self.x, self.y, self.color = x, y, color' } },
    { exercise: { task: { en: 'Write `Defaults(defaults, **values)`: reading an attribute returns the value if given, else the default from the `defaults` dict, else raises AttributeError. Use `__getattr__`.', hi: '`Defaults(defaults, **values)` likho: attribute padhne par di gayi value, warna `defaults` dict se default, warna AttributeError. `__getattr__` use karo.' }, starter: 'class Defaults:\n    def __init__(self, defaults, **values):\n        pass\n',
      test: c`d = Defaults({"theme": "light", "lang": "en"}, lang="hi", size=12)
assert (d.lang, d.theme, d.size) == ("hi", "light", 12) and getattr(d, "missing", "x") == "x" and not hasattr(d, "nope")`, solution: 'class Defaults:\n    def __init__(self, defaults, **values):\n        self._defaults = defaults\n        self.__dict__.update(values)\n\n    def __getattr__(self, name):\n        if name in self._defaults:\n            return self._defaults[name]\n        raise AttributeError(name)' } },
    { exercise: { task: { en: 'Write a class `Frozen` whose `__init__(**fields)` sets the given attributes, after which any assignment or deletion raises AttributeError("frozen"). Use `__setattr__` and `__delattr__` (store with `object.__setattr__` inside `__init__`).', hi: 'Class `Frozen` likho jiska `__init__(**fields)` diye attributes set kare, uske baad koi bhi assignment ya deletion AttributeError("frozen") de. `__setattr__` aur `__delattr__` use karo (`__init__` ke andar `object.__setattr__` se rakho).' }, starter: 'class Frozen:\n    def __init__(self, **fields):\n        pass\n',
      test: c`f = Frozen(name="Asha", marks=91)
assert f.name == "Asha" and f.marks == 91
for action in (lambda: setattr(f, "marks", 0), lambda: setattr(f, "new", 1), lambda: delattr(f, "name")):
    try:
        action(); ok = False
    except AttributeError as e:
        ok = str(e) == "frozen"
    assert ok
assert f.marks == 91`, solution: 'class Frozen:\n    def __init__(self, **fields):\n        for k, v in fields.items():\n            object.__setattr__(self, k, v)\n\n    def __setattr__(self, name, value):\n        raise AttributeError("frozen")\n\n    def __delattr__(self, name):\n        raise AttributeError("frozen")' } },
    { exercise: { task: { en: 'Change tracking: class `Tracked` records the names of attributes changed **after** `__init__` in a set `self.changed` (use `__setattr__`; set a flag at the end of `__init__`).', hi: 'Badlaav track karna: class `Tracked` `__init__` ke **baad** badle attributes ke naam set `self.changed` mein rakhe (`__setattr__` use karo; `__init__` ke ant mein flag set karo).' }, starter: 'class Tracked:\n    def __init__(self, **fields):\n        pass\n',
      test: c`t = Tracked(name="Asha", city="Patna")
assert t.changed == set()
t.city = "Delhi"; t.city = "Pune"; t.phone = "98"
assert t.changed == {"city", "phone"} and t.city == "Pune"`, solution: 'class Tracked:\n    def __init__(self, **fields):\n        object.__setattr__(self, "_ready", False)\n        object.__setattr__(self, "changed", set())\n        for k, v in fields.items():\n            setattr(self, k, v)\n        object.__setattr__(self, "_ready", True)\n\n    def __setattr__(self, name, value):\n        if self._ready:\n            self.changed.add(name)\n        object.__setattr__(self, name, value)' } },
    { exercise: { task: { en: 'Proxy with logging: `LoggedProxy(obj)` forwards every attribute read to `obj` with `__getattr__`, appending the attribute name to `self.log` (a list).', hi: 'Logging wala proxy: `LoggedProxy(obj)` har attribute padhna `__getattr__` se `obj` ko aage bheje, attribute naam `self.log` (list) mein jodte hue.' }, starter: 'class LoggedProxy:\n    def __init__(self, obj):\n        pass\n',
      test: c`p = LoggedProxy([3, 1, 2])
p.append(0); p.sort()
assert p.log == ["append", "sort"] and p.count(1) == 1 and p.log[-1] == "count"`, solution: 'class LoggedProxy:\n    def __init__(self, obj):\n        self._obj = obj\n        self.log = []\n\n    def __getattr__(self, name):\n        self.log.append(name)\n        return getattr(self._obj, name)' } },
    { exercise: { task: { en: 'Write a descriptor `Positive` (with `__set_name__`, `__get__`, `__set__`) that only accepts numbers > 0, raising ValueError otherwise, and use it for `price` and `qty` in class `Item(name, price, qty)` with a `total()` method.', hi: 'Descriptor `Positive` likho (`__set_name__`, `__get__`, `__set__` ke saath) jo sirf > 0 numbers le, warna ValueError, aur class `Item(name, price, qty)` mein `price` aur `qty` ke liye use karo, `total()` method ke saath.' }, starter: 'class Positive:\n    pass\n\nclass Item:\n    pass\n',
      test: c`i = Item("pen", 10.5, 4)
assert i.total() == 42.0 and isinstance(Item.__dict__["price"], Positive) and isinstance(Item.__dict__["qty"], Positive)
for bad in [(lambda: Item("x", 0, 1)), (lambda: Item("x", 5, -2)), (lambda: setattr(i, "qty", 0))]:
    try:
        bad(); ok = False
    except ValueError:
        ok = True
    assert ok
assert i.qty == 4`, solution: 'class Positive:\n    def __set_name__(self, owner, name):\n        self.name = "_" + name\n\n    def __get__(self, obj, objtype=None):\n        if obj is None:\n            return self\n        return getattr(obj, self.name)\n\n    def __set__(self, obj, value):\n        if value <= 0:\n            raise ValueError(f"{self.name[1:]} must be positive")\n        setattr(obj, self.name, value)\n\nclass Item:\n    price = Positive()\n    qty = Positive()\n\n    def __init__(self, name, price, qty):\n        self.name, self.price, self.qty = name, price, qty\n\n    def total(self):\n        return self.price * self.qty' } },
    { exercise: { task: { en: 'Write a descriptor `Typed(kind)` that checks `isinstance(value, kind)` on assignment (raise TypeError otherwise), and class `User` with `name = Typed(str)` and `age = Typed(int)`.', hi: 'Descriptor `Typed(kind)` likho jo assignment par `isinstance(value, kind)` jaanche (warna TypeError), aur class `User` jisme `name = Typed(str)` aur `age = Typed(int)`.' }, starter: 'class Typed:\n    pass\n\nclass User:\n    pass\n',
      test: c`u = User("Asha", 21)
assert (u.name, u.age) == ("Asha", 21)
for bad in [(lambda: User(5, 21)), (lambda: User("Ravi", "21")), (lambda: setattr(u, "age", 2.5))]:
    try:
        bad(); ok = False
    except TypeError:
        ok = True
    assert ok`, solution: 'class Typed:\n    def __init__(self, kind):\n        self.kind = kind\n\n    def __set_name__(self, owner, name):\n        self.name = "_" + name\n\n    def __get__(self, obj, objtype=None):\n        return self if obj is None else getattr(obj, self.name)\n\n    def __set__(self, obj, value):\n        if not isinstance(value, self.kind):\n            raise TypeError(f"{self.name[1:]} must be {self.kind.__name__}")\n        setattr(obj, self.name, value)\n\nclass User:\n    name = Typed(str)\n    age = Typed(int)\n\n    def __init__(self, name, age):\n        self.name, self.age = name, age' } },
    { exercise: { task: { en: 'Use `functools.cached_property` for `Dataset.stats`, which returns `(min, max, mean rounded to 2)` of `self.values` and increments a class counter `Dataset.computations` each time it really computes.', hi: '`Dataset.stats` ke liye `functools.cached_property` use karo, jo `self.values` ka `(min, max, 2 round mean)` lautaye aur har baar asal mein nikaalne par class counter `Dataset.computations` badhaye.' }, starter: 'from functools import cached_property\n\nclass Dataset:\n    computations = 0\n\n    def __init__(self, values):\n        self.values = values\n',
      test: c`d = Dataset([4, 8, 6])
assert d.stats == (4, 8, 6.0) and d.stats == (4, 8, 6.0) and Dataset.computations == 1
e = Dataset([1, 2])
assert e.stats == (1, 2, 1.5) and Dataset.computations == 2`, solution: 'from functools import cached_property\n\nclass Dataset:\n    computations = 0\n\n    def __init__(self, values):\n        self.values = values\n\n    @cached_property\n    def stats(self):\n        Dataset.computations += 1\n        return min(self.values), max(self.values), round(sum(self.values) / len(self.values), 2)' } },
    { exercise: { task: { en: 'Subclass `str` with `__new__`: `Slug(text)` stores the text lower-cased, trimmed, with runs of non-letters/digits replaced by a single "-" and no leading/trailing "-" ("  Hello, World! 2025 " → "hello-world-2025"). It must still be a `str`.', hi: '`__new__` se `str` ki subclass: `Slug(text)` text ko lowercase, trim, aur letters/digits ke alawa silsilon ko ek "-" se badal kar rakhe, aage/peeche "-" nahi ("  Hello, World! 2025 " → "hello-world-2025"). Ye phir bhi `str` ho.' }, starter: 'import re\n\nclass Slug(str):\n    pass\n',
      test: c`s = Slug("  Hello, World! 2025 ")
assert s == "hello-world-2025" and isinstance(s, str) and type(s) is Slug and s.upper() == "HELLO-WORLD-2025" and Slug("Python & SQL") == "python-sql"`, solution: 'import re\n\nclass Slug(str):\n    def __new__(cls, text):\n        cleaned = re.sub(r"[^a-z0-9]+", "-", text.lower()).strip("-")\n        return super().__new__(cls, cleaned)' } },
    { exercise: { task: { en: 'Instance caching with `__new__`: `Color(name)` returns the **same object** for the same name (case-insensitive), storing objects in a class dict `_cache`. `__init__` should set `self.name` to the lower-case name.', hi: '`__new__` se instance caching: `Color(name)` same naam (case-insensitive) ke liye **wahi object** lautaye, objects class dict `_cache` mein rakh kar. `__init__` `self.name` ko lowercase naam set kare.' }, starter: 'class Color:\n    _cache = {}\n',
      test: c`a, b, c_ = Color("Red"), Color("red"), Color("blue")
assert a is b and a is not c_ and a.name == "red" and len(Color._cache) == 2`, solution: 'class Color:\n    _cache = {}\n\n    def __new__(cls, name):\n        key = name.lower()\n        if key not in cls._cache:\n            cls._cache[key] = super().__new__(cls)\n        return cls._cache[key]\n\n    def __init__(self, name):\n        self.name = name.lower()' } },
    { exercise: { task: { en: 'Plugin registry: base class `Command` uses `__init_subclass__(cls, name=None, **kw)` to register each subclass in `Command.commands` under `name` (or the lower-cased class name if not given). Write `run(command_name, *args)` that creates the right class and calls its `run(*args)`; unknown → "unknown command".', hi: 'Plugin registry: base class `Command` `__init_subclass__(cls, name=None, **kw)` se har subclass ko `Command.commands` mein `name` (na diya ho to lowercase class naam) se register kare. `run(command_name, *args)` likho jo sahi class bana kar uska `run(*args)` bulaye; anjaan → "unknown command".' }, starter: 'class Command:\n    commands = {}\n\ndef run(command_name, *args):\n    pass\n',
      test: c`class Hello(Command):
    def run(self, who): return f"hello {who}"
class Add(Command, name="plus"):
    def run(self, a, b): return a + b
assert set(Command.commands) >= {"hello", "plus"} and run("hello", "Asha") == "hello Asha" and run("plus", 2, 3) == 5 and run("nope") == "unknown command"`, solution: 'class Command:\n    commands = {}\n\n    def __init_subclass__(cls, name=None, **kw):\n        super().__init_subclass__(**kw)\n        Command.commands[name or cls.__name__.lower()] = cls\n\ndef run(command_name, *args):\n    cls = Command.commands.get(command_name)\n    if cls is None:\n        return "unknown command"\n    return cls().run(*args)' } },
    { exercise: { task: { en: 'Enforce rules on subclasses: base class `Shape` uses `__init_subclass__` to raise `TypeError` when a subclass doesn\'t define its own `area` method (check `"area" in cls.__dict__`).', hi: 'Subclasses par niyam laagu karo: base class `Shape` `__init_subclass__` se `TypeError` raise kare jab subclass apna `area` method na banaye (`"area" in cls.__dict__` jaancho).' }, starter: 'class Shape:\n    pass\n',
      test: c`class Square(Shape):
    def __init__(self, s): self.s = s
    def area(self): return self.s ** 2
assert Square(3).area() == 9
try:
    class Blob(Shape):
        pass
    ok = False
except TypeError:
    ok = True
assert ok`, solution: 'class Shape:\n    def __init_subclass__(cls, **kw):\n        super().__init_subclass__(**kw)\n        if "area" not in cls.__dict__:\n            raise TypeError(f"{cls.__name__} must define area()")' } },
    { exercise: { task: { en: 'Classes at runtime: `make_record_class(name, fields)` returns a new class built with `type()` whose `__init__` takes the fields as positional arguments and whose `__repr__` is like `Student(name=\'Asha\', marks=91)`.', hi: 'Runtime par classes: `make_record_class(name, fields)` `type()` se bani nayi class lautaye jiska `__init__` fields ko positional arguments ki tarah le aur `__repr__` `Student(name=\'Asha\', marks=91)` jaisa ho.' }, starter: 'def make_record_class(name, fields):\n    pass\n',
      test: c`import linecache
assert "type(" in "".join(linecache.getlines("main.py"))
Student = make_record_class("Student", ["name", "marks"])
s = Student("Asha", 91)
assert repr(s) == "Student(name='Asha', marks=91)" and s.marks == 91 and Student.__name__ == "Student"`, solution: 'def make_record_class(name, fields):\n    def __init__(self, *values):\n        for f, v in zip(fields, values):\n            setattr(self, f, v)\n\n    def __repr__(self):\n        inner = ", ".join(f"{f}={getattr(self, f)!r}" for f in fields)\n        return f"{name}({inner})"\n\n    return type(name, (), {"__init__": __init__, "__repr__": __repr__})' } },
    { exercise: { task: { en: 'A metaclass `Registry(type)` that keeps every class created with it (except the base itself, i.e. classes that have bases) in `Registry.classes` (a list of class names, in creation order).', hi: 'Metaclass `Registry(type)` jo apne se bani har class (base khud ko chhod kar, yaani jinke bases hain) ko `Registry.classes` (class naamon ki list, banne ke kram mein) mein rakhe.' }, starter: 'class Registry(type):\n    classes = []\n',
      test: c`class Model(metaclass=Registry):
    pass
class User(Model):
    pass
class Order(Model):
    pass
assert Registry.classes == ["User", "Order"] and type(User) is Registry`, solution: 'class Registry(type):\n    classes = []\n\n    def __new__(mcls, name, bases, ns):\n        cls = super().__new__(mcls, name, bases, ns)\n        if bases:\n            Registry.classes.append(name)\n        return cls' } },
    { exercise: { task: { en: 'Weak cache: write `ImageCache` with `get(name)` that returns a cached `Image` if it is still alive, otherwise creates `Image(name)`, stores it in a `weakref.WeakValueDictionary`, increments `self.loads`, and returns it.', hi: 'Weak cache: `ImageCache` likho jiska `get(name)` cache wali `Image` lautaye agar wo abhi zinda ho, warna `Image(name)` banaye, `weakref.WeakValueDictionary` mein rakhe, `self.loads` badhaye, aur lautaye.' }, starter: 'import weakref\n\nclass Image:\n    def __init__(self, name):\n        self.name = name\n\nclass ImageCache:\n    def __init__(self):\n        pass\n',
      test: c`import gc
c_ = ImageCache()
a = c_.get("logo"); b = c_.get("logo")
assert a is b and c_.loads == 1
del a, b
gc.collect()
c_.get("logo")
assert c_.loads == 2`, solution: 'import weakref\n\nclass Image:\n    def __init__(self, name):\n        self.name = name\n\nclass ImageCache:\n    def __init__(self):\n        self._items = weakref.WeakValueDictionary()\n        self.loads = 0\n\n    def get(self, name):\n        img = self._items.get(name)\n        if img is None:\n            img = Image(name)\n            self._items[name] = img\n            self.loads += 1\n        return img' } },
  ],
};
