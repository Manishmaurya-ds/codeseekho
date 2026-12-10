// Python, part 2: object-oriented Python in depth, and errors, testing and code quality. Original lessons.
const c = String.raw;

export const pyOop = {
  title: { en: 'Object-oriented Python in depth', hi: 'Object-oriented Python gehraai se' },
  lessons: [
    {
      id: 'oop-inheritance',
      title: { en: 'Inheritance, overriding, polymorphism and kinds of methods', hi: 'Inheritance, overriding, polymorphism aur methods ke prakaar' },
      blocks: [
        { en: `**Inheritance**: \`class Savings(Account):\` gets every attribute and method of \`Account\`. The child can:
- **extend**: add new methods and attributes;
- **override**: define a method with the same name to replace the parent's;
- **reuse** the parent's version inside the override with \`super().method(...)\`, which is how \`__init__\` usually starts: \`super().__init__(owner, balance)\`.

**Polymorphism**: different classes answering the same method call in their own way, so one loop can handle them all. Python goes further with **duck typing**: it doesn't care about the class, only whether the object has the method ("if it walks like a duck…").

\`isinstance(obj, Class)\` and \`issubclass(Child, Parent)\` check relationships. With **multiple inheritance** (\`class C(A, B)\`), Python searches methods in the **MRO** (method resolution order), shown by \`C.__mro__\`; \`super()\` follows it.

**Three kinds of methods**:
- instance methods get \`self\` (one object's data);
- \`@classmethod\` gets \`cls\` (the class), used for alternative constructors like \`Date.from_string("2026-01-26")\`;
- \`@staticmethod\` gets neither: a plain function kept inside the class because it belongs there.`,
          hi: `**Inheritance**: \`class Savings(Account):\` ko \`Account\` ka har attribute aur method milta hai. Child kar sakta hai:
- **extend**: naye methods aur attributes jodna;
- **override**: same naam ka method likh kar parent wale ko badalna;
- override ke andar parent wala \`super().method(...)\` se **dobara use**, \`__init__\` aksar aise shuru hota hai: \`super().__init__(owner, balance)\`.

**Polymorphism**: alag classes ka ek hi method call ka apne tareeke se jawab dena, taaki ek loop sab sambhal le. Python aur aage jaata hai **duck typing** se: use class ki parwah nahi, bas object ke paas method hai ya nahi ("agar batakh jaisa chalta hai…").

\`isinstance(obj, Class)\` aur \`issubclass(Child, Parent)\` rishte check karte hain. **Multiple inheritance** (\`class C(A, B)\`) mein Python methods ko **MRO** (method resolution order) mein dhundhta hai, \`C.__mro__\` dikhata hai; \`super()\` isi ko follow karta hai.

**Teen tarah ke methods**:
- instance methods ko \`self\` milta hai (ek object ka data);
- \`@classmethod\` ko \`cls\` (class) milta hai, doosre constructors ke liye jaise \`Date.from_string("2026-01-26")\`;
- \`@staticmethod\` ko dono nahi: class ke andar rakha saada function kyunki wahin ka hai.` },
        { code: c`class Account:
    interest_rate = 0.0                      # class attribute, shared

    def __init__(self, owner, balance=0):
        self.owner = owner                   # instance attributes
        self.balance = balance

    def deposit(self, amount):
        self.balance += amount
        return self

    def monthly_update(self):
        return self

    def __str__(self):
        return f"{type(self).__name__}({self.owner}, ₹{self.balance:,.0f})"

    @classmethod
    def from_string(cls, text):              # alternative constructor: "Asha:5000"
        owner, amount = text.split(":")
        return cls(owner, float(amount))

    @staticmethod
    def is_valid_amount(x):
        return x > 0

class Savings(Account):
    interest_rate = 0.04

    def monthly_update(self):                # override
        self.balance *= 1 + self.interest_rate / 12
        return self

class Current(Account):
    def __init__(self, owner, balance=0, overdraft=10_000):
        super().__init__(owner, balance)     # extend the parent's __init__
        self.overdraft = overdraft

    def monthly_update(self):
        if self.balance < 0:
            self.balance -= 250              # overdraft fee
        return super().monthly_update()

accounts = [Savings("Asha", 50_000), Current("Ravi", -2_000), Account.from_string("Zoya:1200")]
for acc in accounts:                         # polymorphism: same call, different behaviour
    print(acc.monthly_update())
print(Savings.from_string("Om:100"), Account.is_valid_amount(-5))
print(isinstance(accounts[0], Account), issubclass(Current, Savings), Savings.interest_rate, Account.interest_rate)

class Duck:
    def speak(self): return "Quack"
class Robot:
    def speak(self): return "Beep"
for thing in (Duck(), Robot()):                # duck typing: no common parent needed
    print(thing.speak())

class A:
    def hi(self): return "A"
class B(A):
    def hi(self): return "B → " + super().hi()
class C(A):
    def hi(self): return "C → " + super().hi()
class D(B, C):
    def hi(self): return "D → " + super().hi()
print(D().hi(), [k.__name__ for k in D.__mro__])` },
        {
          exercise: {
            task: { en: 'Write `Shape` with `area()` returning 0 and `describe()` returning `"<ClassName> with area <area to 1 decimal>"`. Then `Circle(r)` and `Square(side)` that override `area()`. `Square(2).describe()` → `"Square with area 4.0"`.', hi: '`Shape` likho jisme `area()` 0 lautaye aur `describe()` `"<ClassName> with area <area 1 decimal tak>"` lautaye. Phir `Circle(r)` aur `Square(side)` jo `area()` override karein. `Square(2).describe()` → `"Square with area 4.0"`.' },
            starter: 'import math\n\nclass Shape:\n    pass\n',
            test: 'assert Square(2).describe() == "Square with area 4.0"\nassert Circle(1).describe() == "Circle with area 3.1"\nassert Shape().describe() == "Shape with area 0.0"\nassert issubclass(Circle, Shape) and issubclass(Square, Shape)\nassert "describe" not in Circle.__dict__, "describe should be inherited, not copied"',
            solution: 'import math\n\nclass Shape:\n    def area(self):\n        return 0\n\n    def describe(self):\n        return f"{type(self).__name__} with area {self.area():.1f}"\n\nclass Circle(Shape):\n    def __init__(self, r):\n        self.r = r\n\n    def area(self):\n        return math.pi * self.r ** 2\n\nclass Square(Shape):\n    def __init__(self, side):\n        self.side = side\n\n    def area(self):\n        return self.side ** 2',
          },
        },
      ],
    },
    {
      id: 'dunder-methods',
      title: { en: 'Special (dunder) methods and operator overloading', hi: 'Special (dunder) methods aur operator overloading' },
      blocks: [
        { en: `"Dunder" (double underscore) methods let your objects work with Python's built-in syntax:

| You write | Python calls |
|---|---|
| \`print(obj)\`, \`str(obj)\`, f-strings | \`__str__\` (friendly text) |
| the REPL, lists, debugging | \`__repr__\` (unambiguous, ideally valid code) |
| \`a == b\`, \`a < b\` | \`__eq__\`, \`__lt__\` (and \`__le__\`, \`__gt__\`…) |
| \`a + b\`, \`a - b\`, \`a * 3\`, \`3 * a\` | \`__add__\`, \`__sub__\`, \`__mul__\`, \`__rmul__\` (reversed) |
| \`a += b\` | \`__iadd__\` (falls back to \`__add__\`) |
| \`len(obj)\`, \`bool(obj)\` | \`__len__\`, \`__bool__\` |
| \`obj[i]\`, \`obj[i] = v\`, \`x in obj\` | \`__getitem__\`, \`__setitem__\`, \`__contains__\` |
| \`for x in obj\` | \`__iter__\` (or \`__getitem__\` with 0, 1, 2…) |
| \`obj(args)\` | \`__call__\` |
| \`abs(obj)\`, \`-obj\` | \`__abs__\`, \`__neg__\` |
| \`hash(obj)\`, dict keys | \`__hash__\` (define it with \`__eq__\` for immutable objects) |
| \`with obj:\` | \`__enter__\`, \`__exit__\` |

Return \`NotImplemented\` from an operator method when the other value isn't a type you support, so Python can try the other object's method.`,
          hi: `"Dunder" (double underscore) methods aapke objects ko Python ke built-in syntax ke saath chalne dete hain:

| Aap likhte ho | Python call karta hai |
|---|---|
| \`print(obj)\`, \`str(obj)\`, f-strings | \`__str__\` (dostana text) |
| REPL, lists, debugging | \`__repr__\` (saaf, ho sake to valid code) |
| \`a == b\`, \`a < b\` | \`__eq__\`, \`__lt__\` (aur \`__le__\`, \`__gt__\`…) |
| \`a + b\`, \`a - b\`, \`a * 3\`, \`3 * a\` | \`__add__\`, \`__sub__\`, \`__mul__\`, \`__rmul__\` (ulta) |
| \`a += b\` | \`__iadd__\` (na ho to \`__add__\`) |
| \`len(obj)\`, \`bool(obj)\` | \`__len__\`, \`__bool__\` |
| \`obj[i]\`, \`obj[i] = v\`, \`x in obj\` | \`__getitem__\`, \`__setitem__\`, \`__contains__\` |
| \`for x in obj\` | \`__iter__\` (ya 0, 1, 2… ke saath \`__getitem__\`) |
| \`obj(args)\` | \`__call__\` |
| \`abs(obj)\`, \`-obj\` | \`__abs__\`, \`__neg__\` |
| \`hash(obj)\`, dict keys | \`__hash__\` (immutable objects ke liye \`__eq__\` ke saath likho) |
| \`with obj:\` | \`__enter__\`, \`__exit__\` |

Jab doosri value aapka support kiya type na ho to operator method se \`NotImplemented\` lautao, taaki Python doosre object ka method try kar sake.` },
        { code: c`class Money:
    def __init__(self, paise):
        self.paise = int(paise)
    @classmethod
    def rupees(cls, r):
        return cls(round(r * 100))
    def __repr__(self):
        return f"Money({self.paise})"
    def __str__(self):
        return f"₹{self.paise / 100:,.2f}"
    def __add__(self, other):
        if not isinstance(other, Money):
            return NotImplemented
        return Money(self.paise + other.paise)
    def __mul__(self, k):
        return Money(self.paise * k)
    __rmul__ = __mul__                         # so 3 * m works too
    def __eq__(self, other):
        return isinstance(other, Money) and self.paise == other.paise
    def __lt__(self, other):
        return self.paise < other.paise
    def __hash__(self):
        return hash(self.paise)
    def __bool__(self):
        return self.paise != 0

tea, samosa = Money.rupees(15), Money.rupees(12.5)
bill = 2 * tea + samosa * 3
print(bill, repr(bill), bill == Money(6750), sorted([tea, samosa]), bool(Money(0)))
print({tea: "tea"}[Money(1500)])
try:
    tea + 5
except TypeError as e:
    print("TypeError:", e)

class Playlist:
    def __init__(self, *songs):
        self.songs = list(songs)
    def __len__(self): return len(self.songs)
    def __getitem__(self, i): return self.songs[i]          # indexing, slicing AND iteration
    def __contains__(self, s): return s.lower() in (x.lower() for x in self.songs)
    def __call__(self, i): return f"Now playing: {self.songs[i]}"

p = Playlist("Kesariya", "Raataan Lambiyan", "Tum Hi Ho")
print(len(p), p[0], p[-1], p[1:], "tum hi ho" in p, p(1))
for song in p:
    print("-", song)` },
        {
          exercise: {
            task: { en: 'Write a `Vector(x, y)` class supporting `v1 + v2`, `v * k` and `k * v`, `v1 == v2`, `abs(v)` (length), and a `repr` like `Vector(3, 4)`.', hi: '`Vector(x, y)` class likho jo `v1 + v2`, `v * k` aur `k * v`, `v1 == v2`, `abs(v)` (lambai), aur `Vector(3, 4)` jaisa `repr` support kare.' },
            starter: 'class Vector:\n    def __init__(self, x, y):\n        self.x, self.y = x, y\n',
            test: 'v, w = Vector(3, 4), Vector(1, 2)\nassert v + w == Vector(4, 6)\nassert v * 2 == Vector(6, 8) and 2 * v == Vector(6, 8)\nassert abs(v) == 5.0\nassert repr(v) == "Vector(3, 4)"\nassert v != w',
            solution: 'import math\n\nclass Vector:\n    def __init__(self, x, y):\n        self.x, self.y = x, y\n\n    def __add__(self, other):\n        return Vector(self.x + other.x, self.y + other.y)\n\n    def __mul__(self, k):\n        return Vector(self.x * k, self.y * k)\n\n    __rmul__ = __mul__\n\n    def __eq__(self, other):\n        return isinstance(other, Vector) and (self.x, self.y) == (other.x, other.y)\n\n    def __abs__(self):\n        return math.hypot(self.x, self.y)\n\n    def __repr__(self):\n        return f"Vector({self.x}, {self.y})"',
          },
        },
      ],
    },
    {
      id: 'properties-descriptors',
      title: { en: 'Properties, descriptors, attribute access and __slots__', hi: 'Properties, descriptors, attribute access aur __slots__' },
      blocks: [
        { en: `**Properties** make a method look like an attribute, so you can add validation or computed values without changing how callers write \`obj.price\`:
\`\`\`python
@property
def price(self): return self._price
@price.setter
def price(self, value): ...validate...; self._price = value
\`\`\`
A property with no setter is read-only. A leading underscore (\`_price\`) means "internal, please don't touch"; a double underscore (\`__secret\`) triggers name mangling to \`_Class__secret\`.

**Descriptors** are the machinery behind properties: any class with \`__get__\`, \`__set__\` (and \`__set_name__\`) used as a class attribute controls access to that attribute. Write one descriptor (say, \`Positive()\`) and reuse it for many fields.

**Attribute access hooks**: \`__getattr__\` runs only when normal lookup **fails** (good for defaults and proxies); \`__setattr__\` runs on **every** assignment; \`getattr(obj, "name", default)\`, \`setattr\`, \`hasattr\`, \`delattr\` work with attribute names held in strings; \`vars(obj)\` shows the instance's \`__dict__\`.

**\`__slots__ = ("x", "y")\`** fixes which attributes an instance may have and drops the per-instance \`__dict__\`, saving memory when you create millions of small objects.

**Class vs instance attributes**: class attributes are shared; assigning through \`self\` creates an instance attribute that hides the class one.`,
          hi: `**Properties** method ko attribute jaisa dikhati hain, taaki call karne walon ke \`obj.price\` likhne ka tareeka badle bina validation ya computed values jod sako:
\`\`\`python
@property
def price(self): return self._price
@price.setter
def price(self, value): ...validate...; self._price = value
\`\`\`
Bina setter wali property read-only hoti hai. Shuru mein ek underscore (\`_price\`) ka matlab "andar ka, mat chhuo"; do underscore (\`__secret\`) naam ko \`_Class__secret\` bana deta hai (name mangling).

**Descriptors** properties ke peeche ki machinery hain: \`__get__\`, \`__set__\` (aur \`__set_name__\`) wali koi bhi class jab class attribute ki tarah use ho to us attribute ka access control karti hai. Ek descriptor (jaise \`Positive()\`) likho aur kai fields ke liye dobara use karo.

**Attribute access hooks**: \`__getattr__\` sirf tab chalta hai jab normal lookup **fail** ho (defaults aur proxies ke liye accha); \`__setattr__\` **har** assignment par chalta hai; \`getattr(obj, "name", default)\`, \`setattr\`, \`hasattr\`, \`delattr\` strings mein rakhe attribute naamon ke saath kaam karte hain; \`vars(obj)\` instance ka \`__dict__\` dikhata hai.

**\`__slots__ = ("x", "y")\`** tay karta hai ki instance ke kaunse attributes ho sakte hain aur har instance ka \`__dict__\` hata deta hai, lakhon chhote objects banate waqt memory bachata hai.

**Class vs instance attributes**: class attributes share hote hain; \`self\` ke through assign karne se instance attribute banta hai jo class wale ko chhupa deta hai.` },
        { code: c`class Product:
    def __init__(self, name, price):
        self.name = name
        self.price = price                 # goes through the setter

    @property
    def price(self):
        return self._price

    @price.setter
    def price(self, value):
        if value < 0:
            raise ValueError("price can't be negative")
        self._price = round(value, 2)

    @property
    def price_with_gst(self):              # computed, read-only
        return round(self.price * 1.18, 2)

p = Product("Lamp", 899)
p.price = 799.999
print(p.price, p.price_with_gst)
for bad in (lambda: setattr(p, "price", -1), lambda: setattr(p, "price_with_gst", 1)):
    try: bad()
    except (ValueError, AttributeError) as e: print(type(e).__name__, "-", e)

class Positive:                            # a reusable descriptor
    def __set_name__(self, owner, name):
        self.name = "_" + name
    def __get__(self, obj, objtype=None):
        return getattr(obj, self.name)
    def __set__(self, obj, value):
        if value <= 0:
            raise ValueError(f"{self.name[1:]} must be positive, got {value}")
        setattr(obj, self.name, value)

class Order:
    quantity = Positive()
    unit_price = Positive()
    def __init__(self, q, u):
        self.quantity, self.unit_price = q, u

o = Order(3, 50)
print(o.quantity * o.unit_price, vars(o))
try: Order(0, 10)
except ValueError as e: print(e)

class Settings:
    defaults = {"theme": "light", "lang": "en"}
    def __getattr__(self, name):           # only for missing attributes
        try: return self.defaults[name]
        except KeyError: raise AttributeError(name) from None

s = Settings(); s.theme = "dark"
print(s.theme, s.lang, getattr(s, "font", "system-ui"), hasattr(s, "lang"))

class Point:
    __slots__ = ("x", "y")
    def __init__(self, x, y): self.x, self.y = x, y
pt = Point(1, 2)
try: pt.z = 3
except AttributeError as e: print("slots:", e)

class Secret:
    def __init__(self): self.__pin = 1234
print([a for a in vars(Secret()) ])        # name mangling: _Secret__pin` },
        {
          exercise: {
            task: { en: 'Write `Temperature(celsius)` with a `celsius` property whose setter raises `ValueError` below -273.15, and a read-only `fahrenheit` property (`c * 9 / 5 + 32`).', hi: '`Temperature(celsius)` likho jisme `celsius` property ho jiska setter -273.15 se neeche `ValueError` de, aur read-only `fahrenheit` property (`c * 9 / 5 + 32`).' },
            starter: 'class Temperature:\n    def __init__(self, celsius):\n        self.celsius = celsius\n',
            test: 't = Temperature(100)\nassert t.fahrenheit == 212\nt.celsius = 0\nassert t.fahrenheit == 32\ntry:\n    t.celsius = -300\n    raise AssertionError("should reject -300")\nexcept ValueError:\n    pass\ntry:\n    Temperature(-500)\n    raise AssertionError("should reject -500")\nexcept ValueError:\n    pass\ntry:\n    t.fahrenheit = 50\n    raise AssertionError("fahrenheit must be read-only")\nexcept AttributeError:\n    pass',
            solution: 'class Temperature:\n    def __init__(self, celsius):\n        self.celsius = celsius\n\n    @property\n    def celsius(self):\n        return self._celsius\n\n    @celsius.setter\n    def celsius(self, value):\n        if value < -273.15:\n            raise ValueError("below absolute zero")\n        self._celsius = value\n\n    @property\n    def fahrenheit(self):\n        return self._celsius * 9 / 5 + 32',
          },
        },
      ],
    },
    {
      id: 'abc-mixins-metaclasses',
      title: { en: 'Abstract base classes, mixins, plugins and metaclasses', hi: 'Abstract base classes, mixins, plugins aur metaclasses' },
      blocks: [
        { en: `**Abstract base classes** (\`abc\` module) define an interface: methods marked \`@abstractmethod\` must be implemented by subclasses, and the abstract class itself can't be instantiated. This catches a missing method the moment you create an object, not later.

**Mixins** are small classes that add one capability (\`JsonMixin\` → \`to_json()\`, \`ReprMixin\` → a nice repr) and are combined through multiple inheritance: \`class User(JsonMixin, ReprMixin, Base)\`. They usually have no \`__init__\` of their own.

**Plugins and registries**: \`__init_subclass__\` runs whenever a class is subclassed, so a base class can automatically register every plugin that inherits from it.

**Metaclasses**: classes are objects too, made by a **metaclass** (\`type\` by default). \`type("Point", (), {"x": 0})\` builds a class at run time. A custom metaclass (\`class Meta(type)\`) can inspect or change classes as they're created. It's powerful but rarely needed: decorators and \`__init_subclass__\` cover most cases. ("Metaclasses are deeper magic than 99% of users should ever worry about.")`,
          hi: `**Abstract base classes** (\`abc\` module) ek interface tay karti hain: \`@abstractmethod\` wale methods subclasses ko likhne hi padte hain, aur abstract class ka khud ka object nahi ban sakta. Isse chhoota method object banate hi pakda jaata hai, baad mein nahi.

**Mixins** chhoti classes hain jo ek kaabiliyat jodti hain (\`JsonMixin\` → \`to_json()\`, \`ReprMixin\` → sundar repr) aur multiple inheritance se judti hain: \`class User(JsonMixin, ReprMixin, Base)\`. Aam taur par inka apna \`__init__\` nahi hota.

**Plugins aur registries**: \`__init_subclass__\` har baar chalta hai jab koi class subclass hoti hai, isliye base class usse inherit karne wale har plugin ko apne aap register kar sakti hai.

**Metaclasses**: classes bhi objects hain, jinhe **metaclass** banata hai (default \`type\`). \`type("Point", (), {"x": 0})\` run time par class banata hai. Custom metaclass (\`class Meta(type)\`) classes bante waqt unhe dekh ya badal sakta hai. Taakatwar hai lekin kam hi zaroorat padti hai: decorators aur \`__init_subclass__\` zyaadatar kaam kar dete hain.` },
        { code: c`from abc import ABC, abstractmethod
import json

class Notifier(ABC):
    @abstractmethod
    def send(self, to, message): ...

    def broadcast(self, people, message):      # a normal method using the abstract one
        return [self.send(p, message) for p in people]

class SMS(Notifier):
    def send(self, to, message): return f"SMS to {to}: {message}"

class BrokenEmail(Notifier):
    pass                                        # forgot send()

print(SMS().broadcast(["Asha", "Ravi"], "Class at 5"))
for cls in (Notifier, BrokenEmail):
    try: cls()
    except TypeError as e: print("TypeError:", e)

class JsonMixin:
    def to_json(self): return json.dumps(vars(self), ensure_ascii=False)
class ReprMixin:
    def __repr__(self):
        fields = ", ".join(f"{k}={v!r}" for k, v in vars(self).items())
        return f"{type(self).__name__}({fields})"
class Student(JsonMixin, ReprMixin):
    def __init__(self, name, city): self.name, self.city = name, city
s = Student("Meera", "Kochi")
print(s, s.to_json())

class Exporter:
    registry = {}
    def __init_subclass__(cls, fmt, **kw):
        super().__init_subclass__(**kw)
        Exporter.registry[fmt] = cls             # every subclass registers itself
class CsvExporter(Exporter, fmt="csv"):
    def export(self, rows): return "\n".join(",".join(map(str, r)) for r in rows)
class MdExporter(Exporter, fmt="md"):
    def export(self, rows): return "\n".join("| " + " | ".join(map(str, r)) + " |" for r in rows)
print(sorted(Exporter.registry))
print(Exporter.registry["md"]().export([("Asha", 91), ("Ravi", 85)]))

Point = type("Point", (), {"x": 0, "y": 0, "show": lambda self: f"({self.x}, {self.y})"})
print(Point().show(), type(Point), type(type))

class Uppercase(type):                            # a metaclass that renames methods
    def __new__(mcs, name, bases, ns):
        new_ns = {(k.upper() if callable(v) and not k.startswith("__") else k): v for k, v in ns.items()}
        return super().__new__(mcs, name, bases, new_ns)
class Shout(metaclass=Uppercase):
    def hello(self): return "hi"
print(Shout().HELLO(), hasattr(Shout, "hello"))` },
        {
          exercise: {
            task: { en: 'Create an abstract class `Payment` with an abstract method `pay(amount)`. Then `UpiPayment(upi_id)` whose `pay` returns `"Paid ₹<amount> via UPI <upi_id>"`. `Payment()` itself must raise `TypeError`.', hi: 'Abstract class `Payment` banao jisme abstract method `pay(amount)` ho. Phir `UpiPayment(upi_id)` jiska `pay` `"Paid ₹<amount> via UPI <upi_id>"` lautaye. Khud `Payment()` ko `TypeError` dena chahiye.' },
            starter: 'from abc import ABC, abstractmethod\n\nclass Payment:\n    def pay(self, amount):\n        pass\n',
            test: 'assert UpiPayment("asha@upi").pay(250) == "Paid ₹250 via UPI asha@upi"\ntry:\n    Payment()\n    raise AssertionError("Payment() should fail")\nexcept TypeError:\n    pass\nassert issubclass(UpiPayment, Payment)',
            solution: 'from abc import ABC, abstractmethod\n\nclass Payment(ABC):\n    @abstractmethod\n    def pay(self, amount):\n        ...\n\nclass UpiPayment(Payment):\n    def __init__(self, upi_id):\n        self.upi_id = upi_id\n\n    def pay(self, amount):\n        return f"Paid ₹{amount} via UPI {self.upi_id}"',
          },
        },
      ],
    },
    {
      id: 'enum-dataclasses',
      title: { en: 'Enums, dataclasses and named tuples', hi: 'Enums, dataclasses aur named tuples' },
      blocks: [
        { en: `**Enum** gives names to a fixed set of values, so you write \`Status.SHIPPED\` instead of magic strings that can be misspelt:
- \`class Status(Enum): PENDING = 1; SHIPPED = 2\`; \`auto()\` picks values for you.
- Each member has \`.name\` and \`.value\`; look up by value \`Status(2)\` or by name \`Status["SHIPPED"]\`; loop over the class.
- \`IntEnum\` / \`StrEnum\` members also behave like ints / strings; \`Flag\` members combine with \`|\` (permissions).

**dataclasses** write the boring parts of a class (\`__init__\`, \`__repr__\`, \`__eq__\`) from type-annotated fields:
- \`@dataclass(order=True)\` adds comparisons; \`frozen=True\` makes instances immutable (and hashable).
- Use \`field(default_factory=list)\` for mutable defaults, never \`= []\`.
- \`__post_init__\` validates or computes extra fields; \`asdict()\` converts to a dict.

**NamedTuple** (\`typing.NamedTuple\` or \`collections.namedtuple\`) is a lightweight immutable record: a tuple whose items also have names.`,
          hi: `**Enum** ek fixed set ki values ko naam deta hai, taaki galat spelling wale magic strings ki jagah \`Status.SHIPPED\` likho:
- \`class Status(Enum): PENDING = 1; SHIPPED = 2\`; \`auto()\` values khud chunta hai.
- Har member ke paas \`.name\` aur \`.value\` hai; value se \`Status(2)\` ya naam se \`Status["SHIPPED"]\` dhundho; class par loop karo.
- \`IntEnum\` / \`StrEnum\` members ints / strings ki tarah bhi chalte hain; \`Flag\` members \`|\` se judte hain (permissions).

**dataclasses** class ke boring hisse (\`__init__\`, \`__repr__\`, \`__eq__\`) type-annotated fields se likh dete hain:
- \`@dataclass(order=True)\` comparisons jodta hai; \`frozen=True\` instances ko immutable (aur hashable) banata hai.
- Mutable defaults ke liye \`field(default_factory=list)\`, kabhi \`= []\` nahi.
- \`__post_init__\` validate karta hai ya extra fields banata hai; \`asdict()\` dict mein badalta hai.

**NamedTuple** (\`typing.NamedTuple\` ya \`collections.namedtuple\`) halka immutable record hai: ek tuple jiske items ke naam bhi hain.` },
        { code: c`from enum import Enum, IntEnum, Flag, auto
from dataclasses import dataclass, field, asdict
from typing import NamedTuple
from collections import namedtuple

class Status(Enum):
    PENDING = auto()
    SHIPPED = auto()
    DELIVERED = auto()

class Priority(IntEnum):
    LOW = 1
    HIGH = 3

class Perm(Flag):
    READ = auto()
    WRITE = auto()
    DELETE = auto()

s = Status.SHIPPED
print(s, s.name, s.value, Status(3), Status["PENDING"], [m.name for m in Status])
print(s is Status.SHIPPED, Priority.HIGH > Priority.LOW, Priority.HIGH + 1)
p = Perm.READ | Perm.WRITE
print(p, Perm.WRITE in p, Perm.DELETE in p)

@dataclass(order=True)
class Student:
    marks: int
    name: str = field(compare=False)
    subjects: list = field(default_factory=list, compare=False)
    grade: str = field(init=False, compare=False)

    def __post_init__(self):
        if not 0 <= self.marks <= 100:
            raise ValueError("marks out of range")
        self.grade = "A" if self.marks >= 85 else "B"

a = Student(91, "Asha", ["maths"])
b = Student(78, "Ravi")
print(a, a == Student(91, "Asha2"), sorted([a, b])[0].name, asdict(b))

@dataclass(frozen=True)
class Point:
    x: float
    y: float
print({Point(1, 2): "home"}[Point(1, 2)])

class City(NamedTuple):
    name: str
    population: int
    state: str = "?"
c = City("Pune", 7_400_000, "Maharashtra")
print(c, c.name, c[1], c._replace(population=8_000_000), c._asdict())
Color = namedtuple("Color", "r g b")
print(Color(255, 128, 0).g)` },
        {
          exercise: {
            task: { en: 'Write a dataclass `Product` with `name: str`, `price: float`, `qty: int = 1`, and a method `total()` returning `price * qty`. Also write an `Enum` called `Size` with members `S`, `M`, `L`.', hi: 'Dataclass `Product` likho jisme `name: str`, `price: float`, `qty: int = 1` ho, aur method `total()` jo `price * qty` lautaye. `S`, `M`, `L` members wala `Size` naam ka `Enum` bhi likho.' },
            starter: 'from dataclasses import dataclass\nfrom enum import Enum\n\nclass Product:\n    pass\n',
            test: 'import dataclasses, enum\np = Product("Pen", 10.0, 3)\nassert dataclasses.is_dataclass(Product) and p.total() == 30.0\nassert Product("Bag", 999.0) == Product("Bag", 999.0) and Product("Bag", 999.0).qty == 1\nassert repr(p) == "Product(name=\'Pen\', price=10.0, qty=3)"\nassert issubclass(Size, enum.Enum) and [m.name for m in Size] == ["S", "M", "L"]',
            solution: 'from dataclasses import dataclass\nfrom enum import Enum, auto\n\n@dataclass\nclass Product:\n    name: str\n    price: float\n    qty: int = 1\n\n    def total(self):\n        return self.price * self.qty\n\nclass Size(Enum):\n    S = auto()\n    M = auto()\n    L = auto()',
          },
        },
      ],
    },
    {
      id: 'design-patterns-py',
      title: { en: 'Design patterns, the Pythonic way', hi: 'Design patterns, Pythonic tareeke se' },
      blocks: [
        { en: `Many classic patterns are built into Python or become one-liners:

| Pattern | Pythonic version |
|---|---|
| **Singleton** (one shared instance) | a module (imported once) or a module-level object; \`__new__\` if you must |
| **Factory** (choose which class to create) | a dict from names to classes, or a \`@classmethod\` constructor |
| **Strategy** (swap an algorithm) | pass a **function**: functions are objects |
| **Observer** (notify subscribers) | keep a list of callbacks and call them |
| **Decorator** (wrap behaviour) | the \`@decorator\` syntax |
| **Iterator** | generators with \`yield\` |
| **Template method** | a base class method calling overridable hooks |
| **Adapter** (make one interface look like another) | a small wrapper class, or \`__getattr__\` delegation |
| **Command** (actions as objects, undo) | callables stored in a list |

Use patterns to solve real problems, not to decorate code: the simplest design that works is the Pythonic one.`,
          hi: `Kai classic patterns Python mein pehle se bane hain ya ek line ke ho jaate hain:

| Pattern | Pythonic roop |
|---|---|
| **Singleton** (ek shared instance) | ek module (ek baar import hota hai) ya module-level object; zaroori ho to \`__new__\` |
| **Factory** (kaunsi class banani hai chuno) | naamon se classes ki dict, ya \`@classmethod\` constructor |
| **Strategy** (algorithm badlo) | **function** do: functions objects hain |
| **Observer** (subscribers ko batao) | callbacks ki list rakho aur call karo |
| **Decorator** (behaviour lapeto) | \`@decorator\` syntax |
| **Iterator** | \`yield\` wale generators |
| **Template method** | base class ka method jo override hone wale hooks call kare |
| **Adapter** (ek interface ko doosre jaisa dikhao) | chhoti wrapper class, ya \`__getattr__\` delegation |
| **Command** (actions objects ki tarah, undo) | list mein rakhe callables |

Patterns asli problems hal karne ke liye use karo, code sajane ke liye nahi: jo sabse saada design kaam kare wahi Pythonic hai.` },
        { code: c`# Singleton with __new__
class Config:
    _instance = None
    def __new__(cls):
        if cls._instance is None:
            cls._instance = super().__new__(cls)
            cls._instance.settings = {"theme": "light"}
        return cls._instance
Config().settings["theme"] = "dark"
print(Config().settings, Config() is Config())

# Factory with a dict
class PDF:
    def render(self): return "PDF bytes"
class HTML:
    def render(self): return "<html>…</html>"
FORMATS = {"pdf": PDF, "html": HTML}
def make_report(fmt): return FORMATS[fmt]()
print(make_report("html").render())

# Strategy: just pass functions
def flat(amount): return 40
def by_weight(amount): return 20 + amount * 0.02
def checkout(amount, shipping=flat): return amount + shipping(amount)
print(checkout(1000), checkout(1000, by_weight))

# Observer
class Newsletter:
    def __init__(self): self._subs = []
    def subscribe(self, fn): self._subs.append(fn); return fn
    def publish(self, msg): return [fn(msg) for fn in self._subs]
news = Newsletter()
@news.subscribe
def email(msg): return f"email: {msg}"
news.subscribe(lambda m: f"sms: {m[:10]}…")
print(news.publish("New Python lessons are live!"))

# Template method
class Report:
    def build(self): return "\n".join([self.header(), self.body(), "-- end --"])
    def header(self): return "REPORT"
    def body(self): raise NotImplementedError
class SalesReport(Report):
    def body(self): return "Sales: ₹1.2 lakh"
print(SalesReport().build())

# Adapter by delegation
class OldPrinter:
    def print_text(self, t): return f"[old printer] {t}"
class PrinterAdapter:
    def __init__(self, old): self._old = old
    def write(self, t): return self._old.print_text(t)
    def __getattr__(self, name): return getattr(self._old, name)
print(PrinterAdapter(OldPrinter()).write("Hello"))` },
        {
          exercise: {
            task: { en: 'Write `class EventBus` with `on(event, fn)` to subscribe a function to an event name, and `emit(event, data)` that calls every subscriber of that event with `data` and returns the list of their results (an empty list if none).', hi: '`class EventBus` likho jisme `on(event, fn)` kisi event naam par function subscribe kare, aur `emit(event, data)` us event ke har subscriber ko `data` ke saath call karke unke results ki list lautaye (koi na ho to khaali list).' },
            starter: 'class EventBus:\n    pass\n',
            test: 'bus = EventBus()\nbus.on("order", lambda d: f"mail {d}")\nbus.on("order", lambda d: f"sms {d}")\nbus.on("refund", lambda d: d * 2)\nassert bus.emit("order", 7) == ["mail 7", "sms 7"]\nassert bus.emit("refund", 5) == [10]\nassert bus.emit("nothing", 1) == []',
            solution: 'class EventBus:\n    def __init__(self):\n        self._handlers = {}\n\n    def on(self, event, fn):\n        self._handlers.setdefault(event, []).append(fn)\n\n    def emit(self, event, data):\n        return [fn(data) for fn in self._handlers.get(event, [])]',
          },
        },
      ],
    },
  ],
};

export const pyQuality = {
  title: { en: 'Errors, testing and code quality', hi: 'Errors, testing aur code quality' },
  lessons: [
    {
      id: 'exceptions-deep',
      title: { en: 'Exceptions in depth: hierarchy, custom errors, chaining, EAFP', hi: 'Exceptions gehraai se: hierarchy, custom errors, chaining, EAFP' },
      blocks: [
        { en: `Every error is an object whose class sits in a **hierarchy**: \`BaseException\` → \`Exception\` → \`ArithmeticError\` (→ \`ZeroDivisionError\`), \`LookupError\` (→ \`IndexError\`, \`KeyError\`), \`ValueError\`, \`TypeError\`, \`OSError\` (→ \`FileNotFoundError\`, \`PermissionError\`), \`AttributeError\`, \`NameError\`, \`ImportError\`, \`RuntimeError\`, \`StopIteration\`… Catching a parent catches all its children.

**The full statement**:
\`\`\`python
try:
    risky()
except (ValueError, TypeError) as e:   # one or more types
    handle(e)
else:                                  # runs only if nothing was raised
    celebrate()
finally:                               # always runs
    clean_up()
\`\`\`
- \`raise ValueError("message")\` raises; a bare \`raise\` inside \`except\` re-raises the current error.
- \`raise NewError(...) from err\` **chains** errors so the traceback shows the original cause.
- **Custom exceptions**: subclass \`Exception\` (build a small hierarchy for your app) and add attributes.
- Never write a bare \`except:\` or \`except Exception: pass\`: it hides bugs. Catch what you can handle.
- \`assert condition, "message"\` checks assumptions during development (it can be switched off with \`-O\`, so don't use it to validate user input).
- **EAFP** ("easier to ask forgiveness than permission": try it, catch the error) is the usual Python style; **LBYL** ("look before you leap": check first with \`if\`) is fine when the check is cheap and clear.
- \`warnings.warn("…", DeprecationWarning)\` signals a problem without stopping the program. Python 3.11 added \`ExceptionGroup\` and \`except*\` for several errors at once.`,
          hi: `Har error ek object hai jiski class ek **hierarchy** mein hai: \`BaseException\` → \`Exception\` → \`ArithmeticError\` (→ \`ZeroDivisionError\`), \`LookupError\` (→ \`IndexError\`, \`KeyError\`), \`ValueError\`, \`TypeError\`, \`OSError\` (→ \`FileNotFoundError\`, \`PermissionError\`), \`AttributeError\`, \`NameError\`, \`ImportError\`, \`RuntimeError\`, \`StopIteration\`… Parent pakadne se uske saare bachche pakde jaate hain.

**Poora statement**:
\`\`\`python
try:
    risky()
except (ValueError, TypeError) as e:   # ek ya kai types
    handle(e)
else:                                  # sirf tab jab kuch raise na hua
    celebrate()
finally:                               # hamesha chalta hai
    clean_up()
\`\`\`
- \`raise ValueError("message")\` error uthata hai; \`except\` ke andar akela \`raise\` abhi wala error dobara uthata hai.
- \`raise NewError(...) from err\` errors ko **chain** karta hai taaki traceback asli wajah dikhaye.
- **Custom exceptions**: \`Exception\` ko subclass karo (apni app ke liye chhoti hierarchy) aur attributes jodo.
- Kabhi akela \`except:\` ya \`except Exception: pass\` mat likho: bugs chhupa deta hai. Wahi pakdo jo sambhal sako.
- \`assert condition, "message"\` development ke dauran maanyataayein check karta hai (\`-O\` se band ho sakta hai, isliye user input validate karne ke liye mat use karo).
- **EAFP** ("ijaazat se maafi aasaan": karke dekho, error pakdo) Python ka aam style hai; **LBYL** ("koodne se pehle dekho": pehle \`if\` se check) tab theek hai jab check sasta aur saaf ho.
- \`warnings.warn("…", DeprecationWarning)\` program roke bina problem batata hai. Python 3.11 ne ek saath kai errors ke liye \`ExceptionGroup\` aur \`except*\` jode.` },
        { code: c`import warnings

def parse_marks(text):
    try:
        value = int(text)
    except ValueError as e:
        raise ValueError(f"'{text}' is not a whole number") from e
    else:
        if not 0 <= value <= 100:
            raise ValueError(f"{value} is out of range")
        return value
    finally:
        print(f"  (checked {text!r})")

for t in ["87", "abc", "150"]:
    try:
        print("ok:", parse_marks(t))
    except ValueError as e:
        print("error:", e, "| caused by:", repr(e.__cause__))

class ShopError(Exception):
    """Base class for all errors in our shop."""
class OutOfStock(ShopError):
    def __init__(self, item, wanted, left):
        super().__init__(f"only {left} {item} left, wanted {wanted}")
        self.item, self.wanted, self.left = item, wanted, left
class PaymentFailed(ShopError):
    pass

def buy(item, qty, stock):
    if qty > stock.get(item, 0):
        raise OutOfStock(item, qty, stock.get(item, 0))
    stock[item] -= qty
    return f"bought {qty} {item}"

stock = {"pen": 3}
for qty in (2, 5):
    try:
        print(buy("pen", qty, stock))
    except ShopError as e:                      # catches every shop error
        print(type(e).__name__, "-", e, "| left:", getattr(e, "left", None))

print(issubclass(KeyError, LookupError), issubclass(FileNotFoundError, OSError), ZeroDivisionError.__mro__[1].__name__)

d = {"a": 1}
value = d["b"] if "b" in d else None            # LBYL
try:
    value = d["b"]                              # EAFP
except KeyError:
    value = None
print(value)

with warnings.catch_warnings(record=True) as caught:
    warnings.simplefilter("always")
    warnings.warn("old_function() will be removed, use new_function()", DeprecationWarning)
    print("warning:", caught[0].message)

try:
    raise ExceptionGroup("several problems", [ValueError("bad value"), KeyError("missing")])
except* ValueError as group:
    print("value errors:", group.exceptions)
except* KeyError as group:
    print("key errors:", group.exceptions)` },
        {
          exercise: {
            task: { en: 'Create `InsufficientFunds(Exception)` storing `balance` and `amount` attributes. Write `withdraw(balance, amount)` that returns the new balance, or raises `InsufficientFunds` when `amount > balance`, and `ValueError` when `amount <= 0`.', hi: '`balance` aur `amount` attributes rakhne wala `InsufficientFunds(Exception)` banao. `withdraw(balance, amount)` likho jo naya balance lautaye, `amount > balance` ho to `InsufficientFunds` uthaye, aur `amount <= 0` ho to `ValueError`.' },
            starter: 'class InsufficientFunds(Exception):\n    pass\n\ndef withdraw(balance, amount):\n    return balance - amount\n',
            test: 'assert withdraw(500, 200) == 300\ntry:\n    withdraw(100, 250)\n    raise AssertionError("expected InsufficientFunds")\nexcept InsufficientFunds as e:\n    assert e.balance == 100 and e.amount == 250\ntry:\n    withdraw(100, 0)\n    raise AssertionError("expected ValueError")\nexcept ValueError:\n    pass\nassert issubclass(InsufficientFunds, Exception)',
            solution: 'class InsufficientFunds(Exception):\n    def __init__(self, balance, amount):\n        super().__init__(f"Need ₹{amount}, only ₹{balance} available")\n        self.balance = balance\n        self.amount = amount\n\ndef withdraw(balance, amount):\n    if amount <= 0:\n        raise ValueError("amount must be positive")\n    if amount > balance:\n        raise InsufficientFunds(balance, amount)\n    return balance - amount',
          },
        },
      ],
    },
    {
      id: 'debugging-logging',
      title: { en: 'Debugging and logging', hi: 'Debugging aur logging' },
      blocks: [
        { en: `**Debugging steps**: read the traceback from the **bottom** (the error type and message) up to the line in **your** file; reproduce the bug with the smallest input; print or log the values just before the failure; fix one thing at a time.

**Tools**
- \`print(f"{x=}")\` shows both the name and the value.
- \`breakpoint()\` (or \`import pdb; pdb.set_trace()\`) pauses the program in the **pdb** debugger on your computer. Commands: \`n\` next line, \`s\` step into, \`c\` continue, \`p expr\` print, \`l\` list code, \`w\` where, \`q\` quit. VS Code and PyCharm offer the same with clicks.
- The \`traceback\` module formats errors you catch: \`traceback.format_exc()\`.

**Logging** is \`print\` for real programs: messages have a **level**, a timestamp and a source, and can go to the screen, files or servers, all switchable without editing code.

| Level | Use for |
|---|---|
| \`DEBUG\` | detailed values while developing |
| \`INFO\` | normal milestones ("server started") |
| \`WARNING\` | something odd, but the program continues (the default threshold) |
| \`ERROR\` | an operation failed |
| \`CRITICAL\` | the program can't continue |

Configure once with \`logging.basicConfig(level=..., format=..., force=True)\`; create a logger per module with \`logging.getLogger(__name__)\`; inside \`except\`, \`logger.exception("msg")\` also logs the traceback. Pass values as arguments (\`log.info("user %s", name)\`) so formatting only happens if the message is shown.`,
          hi: `**Debugging ke kadam**: traceback ko **neeche** se padho (error type aur message) aur upar **aapki** file ki line tak jao; sabse chhote input se bug dobara karo; fail hone se theek pehle ki values print ya log karo; ek baar mein ek cheez theek karo.

**Tools**
- \`print(f"{x=}")\` naam aur value dono dikhata hai.
- \`breakpoint()\` (ya \`import pdb; pdb.set_trace()\`) aapke computer par program ko **pdb** debugger mein rokta hai. Commands: \`n\` agli line, \`s\` andar jao, \`c\` chalte raho, \`p expr\` print, \`l\` code dikhao, \`w\` kahan hain, \`q\` band. VS Code aur PyCharm yahi clicks se dete hain.
- \`traceback\` module pakde hue errors ko format karta hai: \`traceback.format_exc()\`.

**Logging** asli programs ka \`print\` hai: messages ka **level**, timestamp aur source hota hai, aur screen, files ya servers par ja sakte hain, sab code badle bina switch ho sakta hai.

| Level | Kab |
|---|---|
| \`DEBUG\` | development mein detailed values |
| \`INFO\` | normal padaav ("server started") |
| \`WARNING\` | kuch ajeeb, lekin program chalta hai (default seema) |
| \`ERROR\` | ek kaam fail hua |
| \`CRITICAL\` | program aage nahi chal sakta |

Ek baar \`logging.basicConfig(level=..., format=..., force=True)\` se configure karo; har module ke liye \`logging.getLogger(__name__)\` se logger banao; \`except\` ke andar \`logger.exception("msg")\` traceback bhi log karta hai. Values arguments ki tarah do (\`log.info("user %s", name)\`) taaki formatting tabhi ho jab message dikhana ho.` },
        { code: c`import logging, sys, traceback

logging.basicConfig(
    level=logging.DEBUG,
    format="%(asctime)s %(levelname)-8s %(name)s: %(message)s",
    datefmt="%H:%M:%S",
    stream=sys.stdout,
    force=True,                      # replace any earlier configuration
)
log = logging.getLogger("shop")

def apply_discount(price, pct):
    log.debug("apply_discount(price=%s, pct=%s)", price, pct)
    if pct > 50:
        log.warning("unusually large discount: %s%%", pct)
    return price * (100 - pct) / 100

log.info("shop starting")
print(apply_discount(1000, 10), apply_discount(1000, 70))
try:
    apply_discount(1000, "ten")
except TypeError:
    log.exception("discount failed")             # includes the traceback

logging.getLogger("shop").setLevel(logging.WARNING)
log.info("hidden now: below WARNING")
log.error("still shown")

x, items = 42, ["a", "b"]
print(f"{x=} {len(items)=}")
try:
    items[5]
except IndexError:
    print("short traceback:", traceback.format_exc().strip().splitlines()[-1])` },
        { run: false, code: c`# On your own computer: pause and inspect
def total(prices):
    result = 0
    for p in prices:
        breakpoint()          # opens pdb here: try  p p, p result, n, c
        result += p
    return result

total([10, 20, 30])

# Logging to a file and the screen with different levels
import logging
logger = logging.getLogger("app")
logger.setLevel(logging.DEBUG)
file_handler = logging.FileHandler("app.log", encoding="utf-8")
file_handler.setLevel(logging.DEBUG)
screen = logging.StreamHandler()
screen.setLevel(logging.WARNING)
fmt = logging.Formatter("%(asctime)s [%(levelname)s] %(name)s: %(message)s")
file_handler.setFormatter(fmt); screen.setFormatter(fmt)
logger.addHandler(file_handler); logger.addHandler(screen)` },
        {
          exercise: {
            task: { en: 'Configure logging to print to `sys.stdout` with the format `%(levelname)s:%(message)s` and level `INFO` (use `force=True`). Then log `Started` at INFO, `checking` at DEBUG, and `Low disk` at WARNING. Only two lines should appear.', hi: 'Logging ko `sys.stdout` par `%(levelname)s:%(message)s` format aur `INFO` level ke saath configure karo (`force=True` use karo). Phir INFO par `Started`, DEBUG par `checking`, aur WARNING par `Low disk` log karo. Sirf do lines dikhni chahiye.' },
            starter: 'import logging, sys\n\nprint("Started")\nprint("Low disk")\n',
            expect: 'INFO:Started\nWARNING:Low disk',
            solution: 'import logging, sys\n\nlogging.basicConfig(stream=sys.stdout, format="%(levelname)s:%(message)s", level=logging.INFO, force=True)\nlogging.info("Started")\nlogging.debug("checking")\nlogging.warning("Low disk")',
          },
        },
      ],
    },
    {
      id: 'testing',
      title: { en: 'Testing: unittest, doctest, pytest and mocks', hi: 'Testing: unittest, doctest, pytest aur mocks' },
      blocks: [
        { en: `Automated tests run your code with known inputs and check the results, so you can change code without fear of breaking it.

**unittest** (built in): put tests in a class inheriting \`unittest.TestCase\`; each method starting with \`test\` is one test.
- Checks: \`assertEqual\`, \`assertTrue\`, \`assertIn\`, \`assertAlmostEqual\` (floats), \`assertRaises\` (as a \`with\` block).
- \`setUp\` runs before every test (fresh data); \`tearDown\` after.
- Run with \`python -m unittest\` in a terminal, or from code with a \`TextTestRunner\`.

**doctest** runs the examples written in a docstring (\`>>> add(2, 3)\` followed by \`5\`) and checks the output: documentation that can't go out of date.

**pytest** (the most popular, \`pip install pytest\`) uses plain functions and plain \`assert\`, finds files named \`test_*.py\`, and adds fixtures and \`@pytest.mark.parametrize\`.

**Mocks**: \`unittest.mock\` replaces slow or external things (network, time, databases) with fake objects so tests stay fast and predictable.

**Test-driven development (TDD)**: write a failing test, write just enough code to pass, then tidy up.`,
          hi: `Automated tests aapke code ko jaane-pehchane inputs ke saath chala kar results check karte hain, taaki code bina todne ke dar ke badal sako.

**unittest** (built-in): tests ko \`unittest.TestCase\` se inherit karne wali class mein rakho; \`test\` se shuru hone wala har method ek test hai.
- Checks: \`assertEqual\`, \`assertTrue\`, \`assertIn\`, \`assertAlmostEqual\` (floats), \`assertRaises\` (\`with\` block ki tarah).
- \`setUp\` har test se pehle chalta hai (taaza data); \`tearDown\` baad mein.
- Terminal mein \`python -m unittest\` se chalao, ya code se \`TextTestRunner\` se.

**doctest** docstring mein likhe examples (\`>>> add(2, 3)\` ke baad \`5\`) chala kar output check karta hai: documentation jo purani nahi ho sakti.

**pytest** (sabse popular, \`pip install pytest\`) saade functions aur saada \`assert\` use karta hai, \`test_*.py\` naam ki files dhundhta hai, aur fixtures va \`@pytest.mark.parametrize\` jodta hai.

**Mocks**: \`unittest.mock\` dheemi ya bahari cheezon (network, time, databases) ko nakli objects se badal deta hai taaki tests tez aur andaaza lagane layak rahein.

**Test-driven development (TDD)**: fail hone wala test likho, pass karne jitna code likho, phir saaf karo.` },
        { code: c`import unittest, doctest, sys
from unittest import mock

def slugify(title):
    """Turn a title into a URL slug.

    >>> slugify("Learn Python Fast")
    'learn-python-fast'
    >>> slugify("  SQL   joins ")
    'sql-joins'
    """
    return "-".join(title.lower().split())

def price_after_discount(price, pct):
    if not 0 <= pct <= 100:
        raise ValueError("pct must be 0-100")
    return round(price * (100 - pct) / 100, 2)

class TestShop(unittest.TestCase):
    def setUp(self):
        self.cart = [100, 250]                      # fresh for every test

    def test_slug_basic(self):
        self.assertEqual(slugify("Hello World"), "hello-world")

    def test_discount(self):
        self.assertAlmostEqual(price_after_discount(999, 10), 899.1)

    def test_bad_discount(self):
        with self.assertRaises(ValueError):
            price_after_discount(100, 150)

    def test_cart_total(self):
        self.assertEqual(sum(self.cart), 350)
        self.assertIn(250, self.cart)

    def test_with_a_mock(self):
        fake_api = mock.Mock(return_value={"rate": 83.2})
        rate = fake_api("USD")["rate"]
        self.assertEqual(rate, 83.2)
        fake_api.assert_called_once_with("USD")

suite = unittest.defaultTestLoader.loadTestsFromTestCase(TestShop)
result = unittest.TextTestRunner(stream=sys.stdout, verbosity=2).run(suite)
print("all passed?", result.wasSuccessful())

doctest.run_docstring_examples(slugify, {"slugify": slugify}, verbose=True, name="slugify")   # runs the >>> examples` },
        { run: false, code: c`# test_shop.py — run with:  pytest -v
import pytest
from shop import slugify, price_after_discount

def test_slug():
    assert slugify("Hello World") == "hello-world"

@pytest.mark.parametrize("price, pct, expected", [(100, 0, 100), (100, 50, 50), (999, 10, 899.1)])
def test_discount(price, pct, expected):
    assert price_after_discount(price, pct) == expected

def test_bad_discount():
    with pytest.raises(ValueError):
        price_after_discount(100, 150)

@pytest.fixture
def cart():
    return [100, 250]

def test_cart(cart):
    assert sum(cart) == 350` },
        {
          exercise: {
            task: { en: 'Write a `unittest.TestCase` class named `TestIsEven` with **at least three** test methods for the given `is_even` function (an even number, an odd number, and zero or a negative number).', hi: 'Diye gaye `is_even` function ke liye `TestIsEven` naam ki `unittest.TestCase` class likho jisme **kam se kam teen** test methods hon (ek even number, ek odd number, aur zero ya negative number).' },
            starter: 'import unittest\n\ndef is_even(n):\n    return n % 2 == 0\n\nclass TestIsEven(unittest.TestCase):\n    pass\n',
            test: 'import unittest, io\nassert issubclass(TestIsEven, unittest.TestCase)\nsuite = unittest.defaultTestLoader.loadTestsFromTestCase(TestIsEven)\nres = unittest.TextTestRunner(stream=io.StringIO()).run(suite)\nassert res.testsRun >= 3, f"only {res.testsRun} tests"\nassert res.wasSuccessful(), "some of your tests fail"',
            solution: 'import unittest\n\ndef is_even(n):\n    return n % 2 == 0\n\nclass TestIsEven(unittest.TestCase):\n    def test_even(self):\n        self.assertTrue(is_even(4))\n\n    def test_odd(self):\n        self.assertFalse(is_even(7))\n\n    def test_zero_and_negative(self):\n        self.assertTrue(is_even(0))\n        self.assertTrue(is_even(-2))',
          },
        },
      ],
    },
    {
      id: 'profiling-performance',
      title: { en: 'Measuring speed and making Python faster', hi: 'Speed naapna aur Python ko tez banana' },
      blocks: [
        { en: `**Measure before optimising**. Most programs spend almost all their time in a few lines; find them first.

- \`time.perf_counter()\` before and after a block gives its duration.
- \`timeit.timeit(stmt, number=…)\` runs a small snippet many times for a reliable comparison.
- \`cProfile\` lists every function with how many times it was called and how long it took; \`pstats\` sorts the report.
- \`sys.getsizeof(obj)\` shows an object's memory; \`tracemalloc\` tracks memory use over time.

**Speed-ups that usually matter**
1. **The right data structure**: \`x in set\` or \`dict\` is instant; \`x in list\` scans the whole list.
2. **Better algorithms**: an O(n²) nested loop becomes O(n) with a set or dict (see the DSA course).
3. **Built-ins and the standard library** are written in C: \`sum\`, \`max\`, \`sorted\`, \`"".join\`, \`collections.Counter\`.
4. Comprehensions are faster than \`append\` in a loop; generators save memory for huge data.
5. **Cache** repeated work (\`functools.lru_cache\`), avoid repeating work inside loops, and use local variables in hot loops.
6. For number crunching, use **NumPy** (vectorised C code). For CPU-heavy parallel work, use \`multiprocessing\`; for waiting on networks, \`asyncio\` or threads.`,
          hi: `**Tez karne se pehle naapo**. Zyaadatar programs apna lagbhag saara samay kuch hi lines mein bitate hain; pehle unhe dhundho.

- Ek block se pehle aur baad \`time.perf_counter()\` uska samay deta hai.
- \`timeit.timeit(stmt, number=…)\` chhote snippet ko kai baar chala kar bharosemand tulna deta hai.
- \`cProfile\` har function ko list karta hai: kitni baar call hua aur kitna samay laga; \`pstats\` report sort karta hai.
- \`sys.getsizeof(obj)\` object ki memory dikhata hai; \`tracemalloc\` samay ke saath memory use track karta hai.

**Speed-ups jo aksar kaam aate hain**
1. **Sahi data structure**: \`x in set\` ya \`dict\` turant; \`x in list\` poori list scan karta hai.
2. **Behtar algorithms**: O(n²) nested loop set ya dict se O(n) ban jaata hai (DSA course dekho).
3. **Built-ins aur standard library** C mein likhe hain: \`sum\`, \`max\`, \`sorted\`, \`"".join\`, \`collections.Counter\`.
4. Comprehensions loop mein \`append\` se tez hain; bade data ke liye generators memory bachate hain.
5. Dohraaye kaam ko **cache** karo (\`functools.lru_cache\`), loops ke andar kaam mat dohrao, aur garam loops mein local variables use karo.
6. Number crunching ke liye **NumPy** (vectorised C code). CPU-bhaari parallel kaam ke liye \`multiprocessing\`; network ke intezaar ke liye \`asyncio\` ya threads.` },
        { code: c`import time, timeit, sys, cProfile, pstats, io

items = list(range(20_000))
as_set = set(items)
print("list lookup:", round(timeit.timeit(lambda: 19_999 in items, number=200), 4), "s")
print("set lookup: ", round(timeit.timeit(lambda: 19_999 in as_set, number=200), 6), "s")

def build_plus(n):
    s = ""
    for i in range(n):
        s += str(i)
    return s
def build_join(n):
    return "".join(str(i) for i in range(n))
for f in (build_plus, build_join):
    t = time.perf_counter(); f(50_000); print(f.__name__, f"{(time.perf_counter() - t) * 1000:.1f} ms")

print("loop+append:", round(timeit.timeit("r = []\nfor i in range(1000): r.append(i * i)", number=300), 4),
      "| comprehension:", round(timeit.timeit("[i * i for i in range(1000)]", number=300), 4))

print(sys.getsizeof([0] * 1000), "bytes for a list of 1000,", sys.getsizeof(x for x in range(10**6)), "bytes for a generator of a million")

def slow_unique(nums):
    out = []
    for n in nums:
        if n not in out:
            out.append(n)
    return out
def fast_unique(nums):
    return list(dict.fromkeys(nums))

data = [i % 500 for i in range(5000)]
profiler = cProfile.Profile()
profiler.enable(); slow_unique(data); fast_unique(data); profiler.disable()
report = io.StringIO()
pstats.Stats(profiler, stream=report).sort_stats("cumulative").print_stats(4)
print("\n".join(line for line in report.getvalue().splitlines() if "unique" in line or "ncalls" in line))` },
        {
          exercise: {
            task: { en: 'Make `has_duplicates(items)` fast: it must handle 3,000 items in well under 0.05 seconds. (The starter compares every pair, which is O(n²).)', hi: '`has_duplicates(items)` ko tez banao: 3,000 items 0.05 second se kaafi kam mein ho jaane chahiye. (Starter har jode ko compare karta hai, jo O(n²) hai.)' },
            starter: 'def has_duplicates(items):\n    for i in range(len(items)):\n        for j in range(i + 1, len(items)):\n            if items[i] == items[j]:\n                return True\n    return False\n',
            test: 'import time\nassert has_duplicates([1, 2, 3, 2]) and not has_duplicates([1, 2, 3]) and not has_duplicates([])\nbig = list(range(3000))\nt = time.perf_counter()\nassert not has_duplicates(big)\nassert time.perf_counter() - t < 0.05, "still too slow"',
            solution: 'def has_duplicates(items):\n    return len(set(items)) != len(items)',
          },
        },
      ],
    },
    {
      id: 'idioms-hidden',
      title: { en: 'Pythonic idioms, hidden features, anti-patterns and Python 2 vs 3', hi: 'Pythonic idioms, chhupe features, anti-patterns aur Python 2 vs 3' },
      blocks: [
        { en: `**Pythonic idioms** (the way experienced Python programmers write):

| Instead of | Write |
|---|---|
| \`for i in range(len(a)): a[i]\` | \`for x in a\`, or \`for i, x in enumerate(a)\` |
| \`if len(a) > 0\` / \`if x == True\` | \`if a\` / \`if x\` |
| \`if x == None\` | \`if x is None\` |
| \`type(x) == list\` | \`isinstance(x, list)\` |
| \`t = a; a = b; b = t\` | \`a, b = b, a\` |
| \`f = open(...)\` … \`f.close()\` | \`with open(...) as f:\` |
| \`d[k] if k in d else default\` | \`d.get(k, default)\` |
| \`s = s + piece\` in a loop | \`"".join(pieces)\` |
| \`x > 0 and x < 10\` | \`0 < x < 10\` |
| a flag variable to see if a loop found something | \`for … else\` or \`any(...)\` |

**Anti-patterns**: mutable default arguments (\`def f(x=[])\`), bare \`except:\`, \`from module import *\`, shadowing built-ins (\`list = …\`), huge functions, and catching errors only to print and continue.

**Handy hidden features**: \`...\` (Ellipsis) as a placeholder body like \`pass\`; \`_\` holds the last result in the interactive shell; \`iter(callable, sentinel)\` calls a function until it returns the sentinel; slice assignment \`a[1:3] = [9]\`; \`print(*items, sep=", ")\`; \`dict(zip(keys, values))\`; \`sum(lists, [])\`; the walrus \`:=\`; \`else\` on \`try\` and loops.

**\`pass\`** does nothing: a placeholder where Python needs a statement (an empty class, function or \`except\`).`,
          hi: `**Pythonic idioms** (anubhavi Python programmers ka likhne ka tareeka):

| Iski jagah | Ye likho |
|---|---|
| \`for i in range(len(a)): a[i]\` | \`for x in a\`, ya \`for i, x in enumerate(a)\` |
| \`if len(a) > 0\` / \`if x == True\` | \`if a\` / \`if x\` |
| \`if x == None\` | \`if x is None\` |
| \`type(x) == list\` | \`isinstance(x, list)\` |
| \`t = a; a = b; b = t\` | \`a, b = b, a\` |
| \`f = open(...)\` … \`f.close()\` | \`with open(...) as f:\` |
| \`d[k] if k in d else default\` | \`d.get(k, default)\` |
| loop mein \`s = s + piece\` | \`"".join(pieces)\` |
| \`x > 0 and x < 10\` | \`0 < x < 10\` |
| loop ne kuch paaya ya nahi uske liye flag variable | \`for … else\` ya \`any(...)\` |

**Anti-patterns**: mutable default arguments (\`def f(x=[])\`), akela \`except:\`, \`from module import *\`, built-ins chhupana (\`list = …\`), bahut bade functions, aur errors pakad kar sirf print karke aage badhna.

**Kaam ke chhupe features**: \`...\` (Ellipsis) \`pass\` jaisa placeholder body; interactive shell mein \`_\` aakhri result rakhta hai; \`iter(callable, sentinel)\` function ko tab tak call karta hai jab tak sentinel na lautaye; slice assignment \`a[1:3] = [9]\`; \`print(*items, sep=", ")\`; \`dict(zip(keys, values))\`; \`sum(lists, [])\`; walrus \`:=\`; \`try\` aur loops par \`else\`.

**\`pass\`** kuch nahi karta: jahan Python ko statement chahiye wahan placeholder (khaali class, function ya \`except\`).` },
        { code: c`def add_item_bad(item, basket=[]):          # the default list is created ONCE
    basket.append(item)
    return basket
print(add_item_bad("pen"), add_item_bad("book"))   # surprise: shared!

def add_item(item, basket=None):
    if basket is None:
        basket = []
    basket.append(item)
    return basket
print(add_item("pen"), add_item("book"))

class Todo: pass                              # pass as a placeholder
def later(): ...                              # Ellipsis works too

a = [1, 2, 3, 4, 5]
a[1:3] = [20, 30, 31]                         # slice assignment can change the length
print(a)
lines = iter(["first", "second", "", "never read"])
for line in iter(lambda: next(lines), ""):    # stop at the sentinel ""
    print("read:", line)
print(sum([[1, 2], [3], [4, 5]], []), dict(zip("abc", range(3))))
words = ["kiwi", "fig", "banana"]
print(any(len(w) > 5 for w in words), max(words, key=len))` },
        { en: `**Python 2 vs Python 3**: Python 2 ended in 2020, but you'll still find old tutorials and code. Main differences: \`print "x"\` → \`print("x")\`; \`3 / 2\` was \`1\`, now \`1.5\` (\`//\` for floor division); \`raw_input()\` → \`input()\`; strings were bytes by default, now Unicode text; \`range\`, \`map\`, \`zip\`, \`dict.keys()\` now return lazy views or iterators; \`xrange\` is gone; \`except E, e\` → \`except E as e\`. The old **2to3** tool converted most of it automatically.

**Python vs JavaScript**: similar-looking code, different meaning:

| Code | Python | JavaScript |
|---|---|---|
| \`[1, 2] + [3]\` | \`[1, 2, 3]\` | \`"1,23"\` |
| \`"5" + 3\` | TypeError | \`"53"\` |
| \`[] == []\` | \`True\` (same values) | \`false\` (different objects) |
| \`7 / 2\` | \`3.5\` | \`3.5\` (but \`7 // 2\` is a comment in JS!) |
| truthy \`[]\` / \`{}\` | falsy | truthy |
| \`a = b = []\` then change \`a\` | \`b\` changes too | same in JS |
| scope of a variable made in an \`if\` | the whole function | \`let\`: only that block |`,
          hi: `**Python 2 vs Python 3**: Python 2 2020 mein khatam hua, lekin purane tutorials aur code ab bhi milenge. Mukhya farak: \`print "x"\` → \`print("x")\`; \`3 / 2\` pehle \`1\` tha, ab \`1.5\` (floor division ke liye \`//\`); \`raw_input()\` → \`input()\`; strings default bytes thi, ab Unicode text; \`range\`, \`map\`, \`zip\`, \`dict.keys()\` ab lazy views ya iterators lautate hain; \`xrange\` gaya; \`except E, e\` → \`except E as e\`. Purana **2to3** tool zyaadatar apne aap badal deta tha.

**Python vs JavaScript**: dikhne mein same code, matlab alag:

| Code | Python | JavaScript |
|---|---|---|
| \`[1, 2] + [3]\` | \`[1, 2, 3]\` | \`"1,23"\` |
| \`"5" + 3\` | TypeError | \`"53"\` |
| \`[] == []\` | \`True\` (same values) | \`false\` (alag objects) |
| \`7 / 2\` | \`3.5\` | \`3.5\` (lekin JS mein \`7 // 2\` comment hai!) |
| truthy \`[]\` / \`{}\` | falsy | truthy |
| \`a = b = []\` phir \`a\` badlo | \`b\` bhi badalta hai | JS mein bhi same |
| \`if\` ke andar bane variable ka scope | poora function | \`let\`: sirf wo block |` },
        { run: false, code: c`# Python 2 (old)                      # Python 3
print "Total:", total                  # print("Total:", total)
name = raw_input("Name: ")             # name = input("Name: ")
for i in xrange(10): pass              # for i in range(10): pass
print 7 / 2                            # print(7 // 2)  → 3   (7 / 2 → 3.5)
except ValueError, e:                  # except ValueError as e:
d.has_key("a")                         # "a" in d
u"unicode text"                        # "unicode text"   (all str is Unicode)

# Convert an old file automatically (the 2to3 tool, removed in Python 3.13 but still in older installs):
#   2to3 -w old_script.py` },
        {
          exercise: {
            task: { en: 'Fix the classic bug: `add_tag(tag, tags=[])` keeps sharing one list between calls. Rewrite it so every call without `tags` starts with a fresh list.', hi: 'Classic bug theek karo: `add_tag(tag, tags=[])` calls ke beech ek hi list share karta rehta hai. Ise aise likho ki `tags` ke bina har call nayi list se shuru ho.' },
            starter: 'def add_tag(tag, tags=[]):\n    tags.append(tag)\n    return tags\n',
            test: 'assert add_tag("python") == ["python"]\nassert add_tag("sql") == ["sql"]\nmine = ["a"]\nassert add_tag("b", mine) == ["a", "b"] and mine == ["a", "b"]',
            solution: 'def add_tag(tag, tags=None):\n    if tags is None:\n        tags = []\n    tags.append(tag)\n    return tags',
          },
        },
      ],
    },
  ],
};
