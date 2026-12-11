// Python › Classes and objects › 1. Classes, objects, __init__, self, methods, __str__/__repr__. Original lesson for CodeSeekho.
const c = String.raw;

export default {
  id: 'classes',
  title: { en: 'Classes and objects: making your own data types', hi: 'Classes aur objects: apne khud ke data types banana' },
  blocks: [
    { en: `So far you've used types Python gives you: \`str\`, \`list\`, \`dict\`. Each one bundles **data** (the characters, the items) with **behaviour** (\`.upper()\`, \`.append()\`, \`.get()\`). A **class** lets you make your own type the same way. This style is called **object-oriented programming (OOP)**.

- A **class** is a blueprint: "every student has a name and marks, and can work out a grade".
- An **object** (or **instance**) is one real thing made from the blueprint: Asha with 92 marks, Ravi with 78.
- **Attributes** are the data stored inside an object (\`asha.name\`).
- **Methods** are functions defined inside the class that work on that object's data (\`asha.grade()\`).

**Why bother?** When a program grows, keeping related data and functions together makes it easier to read, test and reuse. You already use classes everywhere:

| You write | What it is |
|---|---|
| \`"hi".upper()\` | \`str\` is a class; "hi" is an object; \`upper\` is a method |
| \`df = pd.DataFrame(data)\` | pandas' DataFrame is a class you create objects from |
| \`model = LinearRegression()\` then \`model.fit(X, y)\` | a scikit-learn model is an object; \`fit\` stores what it learned in attributes like \`model.coef_\` |
| \`class Net(nn.Module)\` | every PyTorch neural network is a class |
| Django \`class Product(models.Model)\` | each database table is described by a class |`,
      hi: `Ab tak tumne Python ke diye types use kiye: \`str\`, \`list\`, \`dict\`. Har ek **data** (characters, items) ko **behaviour** (\`.upper()\`, \`.append()\`, \`.get()\`) ke saath baandhta hai. **Class** se tum isi tarah apna khud ka type bana sakte ho. Is style ko **object-oriented programming (OOP)** kehte hain.

- **Class** ek blueprint (naksha) hai: "har student ka naam aur marks hote hain, aur wo apna grade nikaal sakta hai".
- **Object** (ya **instance**) blueprint se bani ek asli cheez hai: 92 marks wali Asha, 78 wala Ravi.
- **Attributes** object ke andar rakha data hai (\`asha.name\`).
- **Methods** class ke andar likhe functions hain jo us object ke data par kaam karte hain (\`asha.grade()\`).

**Kyun?** Program bada hone par jude hue data aur functions ko saath rakhne se use padhna, test karna aur dobara use karna aasaan hota hai. Classes tum pehle se har jagah use kar rahe ho:

| Tum likhte ho | Ye kya hai |
|---|---|
| \`"hi".upper()\` | \`str\` ek class hai; "hi" object; \`upper\` method |
| \`df = pd.DataFrame(data)\` | pandas ka DataFrame ek class hai jisse objects bante hain |
| \`model = LinearRegression()\` phir \`model.fit(X, y)\` | scikit-learn model ek object hai; \`fit\` seekhi hui cheezein \`model.coef_\` jaise attributes mein rakhta hai |
| \`class Net(nn.Module)\` | har PyTorch neural network ek class hai |
| Django \`class Product(models.Model)\` | har database table ek class se describe hoti hai |` },

    { h: { en: 'Your first class: __init__ and self', hi: 'Pehli class: __init__ aur self' } },
    { title: { en: 'A Student class', hi: 'Student class' },
      code: c`class Student:
    def __init__(self, name, marks):
        self.name = name
        self.marks = marks

    def grade(self):
        if self.marks >= 90:
            return "A"
        elif self.marks >= 75:
            return "B"
        return "C"

    def report(self):
        return f"{self.name}: {self.marks} ({self.grade()})"


asha = Student("Asha", 92)
ravi = Student("Ravi", 78)
print(asha.name, ravi.marks)
print(asha.grade(), ravi.grade())
print(asha.report())
print(type(asha).__name__, isinstance(ravi, Student))` },
    { how: { en: `- **Line 1** \`class Student:\` starts the blueprint. Class names use **CapitalWords** by convention.
- **Line 2** \`__init__\` (two underscores each side) is the **initializer**. Python calls it automatically when you create an object. Its first parameter, \`self\`, is the new object being set up.
- **Lines 3–4** \`self.name = name\` stores the argument **inside the object** as an attribute. Without \`self.\`, \`name\` would be a plain local variable that disappears when \`__init__\` ends.
- **Lines 6–11** a **method**: a function inside the class. It also receives \`self\`, so it can read this object's \`marks\`.
- **Line 13–14** methods can call other methods through \`self\`: \`self.grade()\`.
- **Line 17** \`Student("Asha", 92)\` creates a new object: Python makes an empty object, calls \`__init__(that_object, "Asha", 92)\`, and gives you the object.
- **Line 19** read attributes with a dot → Asha 78.
- **Line 20** call methods with a dot and brackets. You **don't** pass \`self\`; Python passes the object for you → A B.
- **Line 21** → Asha: 92 (A).
- **Line 22** the object's type is our class → Student True.`,
      hi: `- **Line 1** \`class Student:\` blueprint shuru karta hai. Class naam riwaaz se **CapitalWords** mein hote hain.
- **Line 2** \`__init__\` (dono taraf do underscores) **initializer** hai. Object banate hi Python ise apne aap bulata hai. Iska pehla parameter \`self\` wo naya object hai jo set ho raha hai.
- **Line 3–4** \`self.name = name\` argument ko **object ke andar** attribute ki tarah rakhta hai. \`self.\` ke bina \`name\` ek saada local variable hota jo \`__init__\` khatam hote hi gayab ho jaata.
- **Line 6–11** ek **method**: class ke andar ka function. Ise bhi \`self\` milta hai, isliye ye is object ke \`marks\` padh sakta hai.
- **Line 13–14** methods \`self\` se doosre methods bula sakte hain: \`self.grade()\`.
- **Line 17** \`Student("Asha", 92)\` naya object banata hai: Python khaali object banata hai, \`__init__(wo_object, "Asha", 92)\` bulata hai, aur object tumhe deta hai.
- **Line 19** attributes dot se padho → Asha 78.
- **Line 20** methods dot aur brackets se bulao. \`self\` tum **nahi** dete; Python object khud deta hai → A B.
- **Line 21** → Asha: 92 (A).
- **Line 22** object ka type hamari class hai → Student True.` } },
    { tip: { en: `\`asha.report()\` is just a short way of writing \`Student.report(asha)\`. That's the whole secret of \`self\`: it's the object before the dot. The name \`self\` is only a convention, but every Python programmer uses it, so you should too.`,
      hi: `\`asha.report()\` asal mein \`Student.report(asha)\` likhne ka chhota tareeka hai. \`self\` ka poora raaz yahi hai: dot se pehle wala object. \`self\` naam sirf riwaaz hai, par har Python programmer yahi use karta hai, to tum bhi karo.` } },
    { run: false, title: { en: 'Common mistake: forgetting self', hi: 'Aam galti: self bhool jaana' },
      code: c`class Dog:
    def bark():            # no self!
        return "Woof"

d = Dog()
print(d.bark())
# TypeError: Dog.bark() takes 0 positional arguments but 1 was given` },
    { how: { en: `Python always passes the object as the first argument, so a method with no parameters gets **one argument too many**. Fix: \`def bark(self):\`. A similar mistake is writing \`name = name\` instead of \`self.name = name\` in \`__init__\`; later \`d.name\` raises \`AttributeError\`.`,
      hi: `Python object ko hamesha pehle argument ki tarah deta hai, isliye bina parameter wale method ko **ek argument zyada** milta hai. Fix: \`def bark(self):\`. Isi tarah ki galti hai \`__init__\` mein \`self.name = name\` ki jagah \`name = name\` likhna; baad mein \`d.name\` \`AttributeError\` deta hai.` } },

    { h: { en: 'Every object has its own data', hi: 'Har object ka apna data' } },
    { title: { en: 'Changing state with methods', hi: 'Methods se state badalna' },
      code: c`class Counter:
    def __init__(self, start=0):
        self.count = start

    def click(self, step=1):
        self.count += step

    def reset(self):
        self.count = 0


a = Counter()
b = Counter(10)
a.click()
a.click()
b.click(5)
print(a.count, b.count)

c = a
c.click()
print(a.count, c is a, b is a)
a.reset()
print(a.count, c.count)` },
    { how: { en: `- **Line 2** \`__init__\` can have default values like any function: \`Counter()\` starts at 0, \`Counter(10)\` at 10.
- **Lines 5–6** a method that **changes** the object's data (its **state**). It returns nothing.
- **Lines 14–17** \`a\` and \`b\` are separate objects with separate counts → 2 15.
- **Line 19** \`c = a\` does **not** copy the object; both names point to the **same** object (just like lists).
- **Line 21** clicking through \`c\` changes \`a\` too → 3 True False.
- **Lines 22–23** → 0 0.`,
      hi: `- **Line 2** \`__init__\` mein kisi bhi function ki tarah default values ho sakti hain: \`Counter()\` 0 se, \`Counter(10)\` 10 se shuru.
- **Line 5–6** ek method jo object ka data (uski **state**) **badalta** hai. Kuch return nahi karta.
- **Line 14–17** \`a\` aur \`b\` alag objects hain, alag counts ke saath → 2 15.
- **Line 19** \`c = a\` object ki copy **nahi** banata; dono naam **ek hi** object ki taraf ishara karte hain (lists ki tarah).
- **Line 21** \`c\` se click karne se \`a\` bhi badalta hai → 3 True False.
- **Line 22–23** → 0 0.` } },

    { title: { en: 'A bank account that protects its rules', hi: 'Bank account jo apne niyam bachata hai' },
      code: c`class BankAccount:
    def __init__(self, owner, balance=0):
        self.owner = owner
        self.balance = balance
        self.history = []

    def deposit(self, amount):
        if amount <= 0:
            raise ValueError("Deposit must be positive")
        self.balance += amount
        self.history.append(("deposit", amount))
        return self.balance

    def withdraw(self, amount):
        if amount > self.balance:
            raise ValueError("Not enough balance")
        self.balance -= amount
        self.history.append(("withdraw", amount))
        return self.balance


acc = BankAccount("Meera", 500)
print(acc.deposit(250))
print(acc.withdraw(100))
try:
    acc.withdraw(5000)
except ValueError as e:
    print("Error:", e)
print(acc.balance, acc.history)` },
    { how: { en: `- **Line 5** each account gets its **own** empty history list, created inside \`__init__\`.
- **Lines 8–9** methods are the right place for **rules**: a deposit can't be zero or negative, so we raise an error (as you learned in the errors section).
- **Lines 12, 19** returning the new balance is handy for the caller.
- **Lines 22–24** → 750, then 650.
- **Lines 25–28** the failed withdrawal raises, the balance is untouched → Error: Not enough balance.
- **Line 29** → 650 [('deposit', 250), ('withdraw', 100)].

This is the core idea of OOP: the **object guards its own data**. Other code calls \`deposit\`/\`withdraw\` instead of changing \`balance\` directly, so the rules are always applied.`,
      hi: `- **Line 5** har account ko \`__init__\` ke andar bani **apni** khaali history list milti hai.
- **Line 8–9** **niyamon** ki sahi jagah methods hain: deposit zero ya negative nahi ho sakta, isliye error raise karte hain (errors section mein seekha tha).
- **Line 12, 19** naya balance lautana bulane wale ke liye kaam ka hai.
- **Line 22–24** → 750, phir 650.
- **Line 25–28** fail hua withdrawal error deta hai, balance waisa hi rehta hai → Error: Not enough balance.
- **Line 29** → 650 [('deposit', 250), ('withdraw', 100)].

OOP ka mool vichaar yahi hai: **object apne data ki raksha khud karta hai**. Baaki code \`balance\` seedha badalne ki jagah \`deposit\`/\`withdraw\` bulata hai, isliye niyam hamesha lagte hain.` } },

    { h: { en: 'Printing objects: __str__ and __repr__', hi: 'Objects print karna: __str__ aur __repr__' } },
    { en: `If you \`print\` an object of your own class, Python shows something like \`<__main__.Point object at 0x7f3a...>\`, which isn't useful. Two special methods fix this:

- \`__str__\`: the **friendly** text for users, used by \`print()\`, \`str()\` and f-strings.
- \`__repr__\`: the **developer** text, used in the shell, inside lists/dicts and by \`repr()\`. A good repr looks like the code that would recreate the object. If you write only one, write \`__repr__\`: Python falls back to it when there's no \`__str__\`.`,
      hi: `Apni class ka object \`print\` karoge to Python \`<__main__.Point object at 0x7f3a...>\` jaisa kuch dikhata hai, jo kaam ka nahi. Do special methods ise theek karte hain:

- \`__str__\`: users ke liye **dostana** text, \`print()\`, \`str()\` aur f-strings mein use hota hai.
- \`__repr__\`: **developer** wala text, shell mein, lists/dicts ke andar aur \`repr()\` mein use hota hai. Achha repr us code jaisa dikhta hai jo object dobara bana de. Agar ek hi likhna ho to \`__repr__\` likho: \`__str__\` na ho to Python usi ko use karta hai.` },
    { title: { en: 'A Point that prints nicely', hi: 'Point jo achhe se print ho' },
      code: c`class Point:
    def __init__(self, x, y):
        self.x = x
        self.y = y

    def __str__(self):
        return f"({self.x}, {self.y})"

    def __repr__(self):
        return f"Point({self.x}, {self.y})"

    def distance_to(self, other):
        return ((self.x - other.x) ** 2 + (self.y - other.y) ** 2) ** 0.5


p = Point(3, 4)
origin = Point(0, 0)
print(p)
print(str(p), repr(p))
print([p, origin])
print(f"Location: {p}, distance {p.distance_to(origin)}")` },
    { how: { en: `- **Line 18** \`print\` uses \`__str__\` → (3, 4).
- **Line 19** → (3, 4) Point(3, 4).
- **Line 20** a list shows its items with \`repr\` → [Point(3, 4), Point(0, 0)].
- **Line 12–13, 21** a method can take **another object** of the same class (\`other\`) and use its attributes → Location: (3, 4), distance 5.0.`,
      hi: `- **Line 18** \`print\` \`__str__\` use karta hai → (3, 4).
- **Line 19** → (3, 4) Point(3, 4).
- **Line 20** list apne items \`repr\` se dikhati hai → [Point(3, 4), Point(0, 0)].
- **Line 12–13, 21** method usi class ka **doosra object** (\`other\`) le kar uske attributes use kar sakta hai → Location: (3, 4), distance 5.0.` } },

    { h: { en: 'Looking inside objects', hi: 'Objects ke andar jhaankna' } },
    { title: { en: 'vars, getattr, setattr, hasattr', hi: 'vars, getattr, setattr, hasattr' },
      code: c`class Phone:
    def __init__(self, brand, price):
        self.brand = brand
        self.price = price


ph = Phone("Nokia", 4999)
print(vars(ph))
print(getattr(ph, "price"), getattr(ph, "colour", "unknown"))
setattr(ph, "price", 4499)
print(ph.price, hasattr(ph, "brand"), hasattr(ph, "colour"))

for field in ["brand", "price"]:
    print(field, "=", getattr(ph, field))

ph.colour = "blue"
print(vars(ph))` },
    { how: { en: `- **Line 8** \`vars(obj)\` returns the object's attributes as a dict (objects really store them in a dict called \`__dict__\`) → {'brand': 'Nokia', 'price': 4999}.
- **Line 9** \`getattr(obj, "name", default)\` reads an attribute **by its name as a string**; the default avoids an error → 4999 unknown.
- **Line 10** \`setattr\` sets one by name.
- **Line 11** → 4499 True False.
- **Lines 13–14** handy when field names come from data (a CSV header, a form, a config file).
- **Lines 16–17** Python lets you add attributes later, but it makes code confusing: set every attribute in \`__init__\` so readers see the full shape of the object in one place.`,
      hi: `- **Line 8** \`vars(obj)\` object ke attributes dict mein deta hai (objects asal mein unhe \`__dict__\` naam ki dict mein rakhte hain) → {'brand': 'Nokia', 'price': 4999}.
- **Line 9** \`getattr(obj, "name", default)\` attribute ko **uske naam (string) se** padhta hai; default error se bachata hai → 4999 unknown.
- **Line 10** \`setattr\` naam se set karta hai.
- **Line 11** → 4499 True False.
- **Line 13–14** jab field names data se aayein (CSV header, form, config file) tab kaam ka.
- **Line 16–17** Python baad mein attributes jodne deta hai, par isse code uljhta hai: har attribute \`__init__\` mein set karo taaki padhne wala object ka poora roop ek jagah dekhe.` } },

    { h: { en: 'Objects working together', hi: 'Objects mil kar kaam karte hain' } },
    { title: { en: 'A list of objects, and method chaining', hi: 'Objects ki list, aur method chaining' },
      code: c`class Item:
    def __init__(self, name, price):
        self.name = name
        self.price = price


class Cart:
    def __init__(self):
        self.items = []

    def add(self, name, price, qty=1):
        for _ in range(qty):
            self.items.append(Item(name, price))
        return self

    def total(self):
        return sum(item.price for item in self.items)

    def costliest(self):
        return max(self.items, key=lambda item: item.price).name


cart = Cart().add("pen", 10, 3).add("bag", 450).add("book", 120)
print(len(cart.items), cart.total(), cart.costliest())
for item in sorted(cart.items, key=lambda it: it.price, reverse=True)[:2]:
    print(item.name, item.price)` },
    { how: { en: `- **Line 9** a Cart **has** a list of Item objects. Objects can hold other objects; this is called **composition**.
- **Line 14** \`return self\` gives back the same cart, so calls can be **chained** (line 23). Libraries like pandas use this style: \`df.dropna().sort_values("age").head()\`.
- **Line 17** loop over the objects and read an attribute from each.
- **Line 20** \`max\` with a \`key\` function works on objects just like on tuples.
- **Line 24** → 5 600 bag.
- **Lines 25–26** sort objects by an attribute → bag 450, then book 120.`,
      hi: `- **Line 9** Cart ke paas Item objects ki list **hai**. Objects doosre objects rakh sakte hain; ise **composition** kehte hain.
- **Line 14** \`return self\` wahi cart lautata hai, isliye calls **chain** ho sakti hain (line 23). pandas jaisi libraries yahi style use karti hain: \`df.dropna().sort_values("age").head()\`.
- **Line 17** objects par loop karke har ek ka attribute padho.
- **Line 20** \`key\` function ke saath \`max\` objects par bhi tuples ki tarah chalta hai.
- **Line 24** → 5 600 bag.
- **Line 25–26** attribute se objects sort karo → bag 450, phir book 120.` } },
    { tip: { en: `**When should you write a class?** When several values always travel together and several functions work on them (a student and their marks, an account and its rules, a game player and their health). For a quick one-off calculation, a plain function is simpler. Don't force everything into classes.`,
      hi: `**Class kab likhein?** Jab kai values hamesha saath chalti hon aur kai functions un par kaam karte hon (student aur uske marks, account aur uske niyam, game player aur uski health). Ek baar ki chhoti calculation ke liye saada function aasaan hai. Har cheez zabardasti class mein mat daalo.` } },

    { h: { en: 'Practice: quick check', hi: 'Practice: jaldi check' } },
    { quiz: [
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'class Box:\n    def __init__(self, size):\n        self.size = size\n\nb = Box(5)\nprint(b.size * 2)', answer: '10', out: true, why: { en: 'size was stored on the object by __init__.', hi: '__init__ ne size object par rakha.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'class C:\n    def __init__(self):\n        self.n = 0\n    def up(self):\n        self.n += 1\n\na = C()\nb = a\nb.up()\na.up()\nprint(a.n, b.n)', answer: '2 2', out: true, why: { en: 'a and b are the same object.', hi: 'a aur b ek hi object hain.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'class C:\n    def __init__(self):\n        self.n = 0\n    def up(self):\n        self.n += 1\n\na = C()\nb = C()\nb.up()\nprint(a.n, b.n)', answer: '0 1', out: true, why: { en: 'Two separate objects.', hi: 'Do alag objects.' } },
      { q: { en: 'In `obj.method(5)`, what does `self` refer to inside the method?', hi: '`obj.method(5)` mein method ke andar `self` kisko darshata hai?' }, options: [{ en: 'The class', hi: 'Class ko' }, { en: 'The object obj', hi: 'Object obj ko' }, { en: 'The number 5', hi: 'Number 5 ko' }, { en: 'Nothing; self is optional', hi: 'Kuch nahi; self optional hai' }], answer: 1, why: { en: 'self is the object before the dot.', hi: 'self dot se pehle wala object hai.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'class P:\n    def __init__(self, n):\n        self.n = n\n    def __repr__(self):\n        return f"P({self.n})"\n\nprint([P(1), P(2)])', answer: '[P(1), P(2)]', out: true, why: { en: 'Lists show items with repr.', hi: 'Lists items repr se dikhati hain.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'class P:\n    def __init__(self, n):\n        self.n = n\n    def __str__(self):\n        return f"<{self.n}>"\n\np = P(7)\nprint(p, f"{p}!")', answer: '<7> <7>!', out: true, why: { en: 'print and f-strings use __str__.', hi: 'print aur f-strings __str__ use karte hain.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'class T:\n    def __init__(self, a):\n        self.a = a\n\nt = T(3)\nprint(vars(t), getattr(t, "b", "-"))', answer: "{'a': 3} -", out: true, why: { en: 'vars gives the attribute dict; getattr uses the default.', hi: 'vars attribute dict deta hai; getattr default use karta hai.' } },
      { q: { en: 'Which line inside __init__ correctly stores `name` on the object?', hi: '__init__ ke andar kaunsi line `name` ko object par sahi rakhti hai?' }, options: ['name = name', 'self.name = name', 'self = name', 'name.self = name'], answer: 1, why: { en: 'Attributes are set on self.', hi: 'Attributes self par set hote hain.' } },
    ] },

    { h: { en: 'Practice: write the code', hi: 'Practice: code likho' } },
    { exercise: { task: { en: 'Write a class `Rectangle` whose `__init__` takes `width` and `height`, with methods `area()` and `perimeter()`.', hi: 'Class `Rectangle` likho jiska `__init__` `width` aur `height` le, aur methods `area()` aur `perimeter()` hon.' }, starter: 'class Rectangle:\n    pass\n',
      test: c`for w, h in [(3, 4), (5, 5), (1, 10)]:
    r = Rectangle(w, h)
    assert (r.width, r.height) == (w, h), "Store width and height on self"
    assert r.area() == w * h, f"Rectangle({w}, {h}).area() should be {w*h}"
    assert r.perimeter() == 2 * (w + h), f"Rectangle({w}, {h}).perimeter() should be {2*(w+h)}"`, solution: 'class Rectangle:\n    def __init__(self, width, height):\n        self.width = width\n        self.height = height\n\n    def area(self):\n        return self.width * self.height\n\n    def perimeter(self):\n        return 2 * (self.width + self.height)' } },
    { exercise: { task: { en: 'Write a class `Circle` with attribute `radius` and methods `area()` and `circumference()` using `math.pi`.', hi: 'Class `Circle` likho, attribute `radius` ke saath, aur `math.pi` use karke methods `area()` aur `circumference()`.' }, starter: 'import math\n\nclass Circle:\n    pass\n',
      test: c`import math
for r in [1, 2.5, 10]:
    ci = Circle(r)
    assert ci.radius == r
    assert abs(ci.area() - math.pi * r * r) < 1e-9, f"Circle({r}).area() is wrong"
    assert abs(ci.circumference() - 2 * math.pi * r) < 1e-9, f"Circle({r}).circumference() is wrong"`, solution: 'import math\n\nclass Circle:\n    def __init__(self, radius):\n        self.radius = radius\n\n    def area(self):\n        return math.pi * self.radius ** 2\n\n    def circumference(self):\n        return 2 * math.pi * self.radius' } },
    { exercise: { task: { en: 'Write `Student(name, marks)` where `marks` is a list. Add `average()` (rounded to 2 decimals), `highest()` and `passed()` (True when the average is at least 40).', hi: '`Student(name, marks)` likho jahan `marks` ek list hai. `average()` (2 decimal tak round), `highest()` aur `passed()` (average kam se kam 40 ho to True) jodo.' }, starter: 'class Student:\n    pass\n',
      test: c`s = Student("Asha", [80, 91, 67])
assert s.name == "Asha"
assert s.average() == 79.33, "average of [80, 91, 67] should be 79.33"
assert s.highest() == 91
assert s.passed() is True
t = Student("Ravi", [30, 45, 20])
assert t.average() == 31.67 and t.highest() == 45 and t.passed() is False, "Check Ravi [30, 45, 20]"
assert Student("X", [40]).passed() is True, "An average of exactly 40 passes"`, solution: 'class Student:\n    def __init__(self, name, marks):\n        self.name = name\n        self.marks = marks\n\n    def average(self):\n        return round(sum(self.marks) / len(self.marks), 2)\n\n    def highest(self):\n        return max(self.marks)\n\n    def passed(self):\n        return self.average() >= 40' } },
    { exercise: { task: { en: 'Write `Counter` with attribute `count` (starts at 0), `increment(step=1)`, `decrement()` that never goes below 0, and `reset()`.', hi: '`Counter` likho jisme attribute `count` (0 se shuru), `increment(step=1)`, `decrement()` jo kabhi 0 se neeche na jaaye, aur `reset()` ho.' }, starter: 'class Counter:\n    pass\n',
      test: c`c = Counter()
assert c.count == 0
c.increment(); c.increment(5)
assert c.count == 6, "increment() then increment(5) should give 6"
for _ in range(10):
    c.decrement()
assert c.count == 0, "decrement must stop at 0"
c.increment(3); c.reset()
assert c.count == 0
d = Counter()
d.increment()
assert d.count == 1 and c.count == 0, "Each counter has its own count"`, solution: 'class Counter:\n    def __init__(self):\n        self.count = 0\n\n    def increment(self, step=1):\n        self.count += step\n\n    def decrement(self):\n        if self.count > 0:\n            self.count -= 1\n\n    def reset(self):\n        self.count = 0' } },
    { exercise: { task: { en: 'Write `BankAccount(owner, balance=0)`. `deposit(amount)` raises `ValueError` if amount <= 0; `withdraw(amount)` raises `ValueError` if amount <= 0 or more than the balance. Both return the new balance.', hi: '`BankAccount(owner, balance=0)` likho. `deposit(amount)` amount <= 0 par `ValueError` de; `withdraw(amount)` amount <= 0 ya balance se zyada ho to `ValueError` de. Dono naya balance lautayein.' }, starter: 'class BankAccount:\n    pass\n',
      test: c`a = BankAccount("Meera")
assert a.owner == "Meera" and a.balance == 0
assert a.deposit(500) == 500
assert a.withdraw(200) == 300
for bad in [lambda: a.deposit(0), lambda: a.deposit(-5), lambda: a.withdraw(1000), lambda: a.withdraw(-1)]:
    try:
        bad()
        raise AssertionError("Invalid amounts must raise ValueError")
    except ValueError:
        pass
assert a.balance == 300, "A failed call must not change the balance"
assert BankAccount("X", 50).balance == 50`, solution: 'class BankAccount:\n    def __init__(self, owner, balance=0):\n        self.owner = owner\n        self.balance = balance\n\n    def deposit(self, amount):\n        if amount <= 0:\n            raise ValueError("Deposit must be positive")\n        self.balance += amount\n        return self.balance\n\n    def withdraw(self, amount):\n        if amount <= 0 or amount > self.balance:\n            raise ValueError("Invalid withdrawal")\n        self.balance -= amount\n        return self.balance' } },
    { exercise: { task: { en: 'Write `Book(title, author, pages)` with `__str__` returning `Title by Author (N pages)` and `is_long()` returning True for more than 300 pages.', hi: '`Book(title, author, pages)` likho jiska `__str__` `Title by Author (N pages)` lautaye aur `is_long()` 300 se zyada pages par True de.' }, starter: 'class Book:\n    pass\n',
      test: c`b = Book("Godan", "Premchand", 312)
assert str(b) == "Godan by Premchand (312 pages)", f"Got {str(b)!r}"
assert b.is_long() is True
assert Book("Short", "Me", 300).is_long() is False, "Exactly 300 is not long"
assert f"{Book('A', 'B', 1)}" == "A by B (1 pages)"`, solution: 'class Book:\n    def __init__(self, title, author, pages):\n        self.title = title\n        self.author = author\n        self.pages = pages\n\n    def __str__(self):\n        return f"{self.title} by {self.author} ({self.pages} pages)"\n\n    def is_long(self):\n        return self.pages > 300' } },
    { exercise: { task: { en: 'Write `Point(x, y)` with `__repr__` returning `Point(x, y)`, `move(dx, dy)` that changes the point in place, and `distance_to(other)`.', hi: '`Point(x, y)` likho jiska `__repr__` `Point(x, y)` lautaye, `move(dx, dy)` point ko wahin badle, aur `distance_to(other)` ho.' }, starter: 'class Point:\n    pass\n',
      test: c`p = Point(1, 2)
assert repr(p) == "Point(1, 2)", f"Got {repr(p)!r}"
p.move(2, 2)
assert (p.x, p.y) == (3, 4), "move(2, 2) from (1, 2) should give (3, 4)"
assert p.distance_to(Point(0, 0)) == 5.0
assert str([Point(0, 0)]) == "[Point(0, 0)]"`, solution: 'class Point:\n    def __init__(self, x, y):\n        self.x = x\n        self.y = y\n\n    def __repr__(self):\n        return f"Point({self.x}, {self.y})"\n\n    def move(self, dx, dy):\n        self.x += dx\n        self.y += dy\n\n    def distance_to(self, other):\n        return ((self.x - other.x) ** 2 + (self.y - other.y) ** 2) ** 0.5' } },
    { exercise: { task: { en: 'Write `Temperature(celsius)` with `to_fahrenheit()` and `to_kelvin()` (C × 9/5 + 32 and C + 273.15), both rounded to 2 decimals.', hi: '`Temperature(celsius)` likho jisme `to_fahrenheit()` aur `to_kelvin()` hon (C × 9/5 + 32 aur C + 273.15), dono 2 decimal tak round.' }, starter: 'class Temperature:\n    pass\n',
      test: c`for cel in [0, 100, 37, -40, 21.5]:
    t = Temperature(cel)
    assert t.to_fahrenheit() == round(cel * 9 / 5 + 32, 2), f"{cel} C in F is wrong"
    assert t.to_kelvin() == round(cel + 273.15, 2), f"{cel} C in K is wrong"`, solution: 'class Temperature:\n    def __init__(self, celsius):\n        self.celsius = celsius\n\n    def to_fahrenheit(self):\n        return round(self.celsius * 9 / 5 + 32, 2)\n\n    def to_kelvin(self):\n        return round(self.celsius + 273.15, 2)' } },
    { exercise: { task: { en: 'Write `Clock(hours, minutes)` with `tick()` that adds one minute (23:59 becomes 00:00) and `__str__` returning `HH:MM` with leading zeros.', hi: '`Clock(hours, minutes)` likho jisme `tick()` ek minute jode (23:59 ke baad 00:00) aur `__str__` leading zeros ke saath `HH:MM` lautaye.' }, starter: 'class Clock:\n    pass\n',
      test: c`k = Clock(9, 5)
assert str(k) == "09:05", f"Got {str(k)!r}"
k.tick()
assert str(k) == "09:06"
k = Clock(10, 59)
k.tick()
assert str(k) == "11:00", "10:59 + 1 minute is 11:00"
k = Clock(23, 59)
k.tick()
assert str(k) == "00:00", "23:59 + 1 minute is 00:00"
for _ in range(61):
    k.tick()
assert str(k) == "01:01"`, solution: 'class Clock:\n    def __init__(self, hours, minutes):\n        self.hours = hours\n        self.minutes = minutes\n\n    def tick(self):\n        self.minutes += 1\n        if self.minutes == 60:\n            self.minutes = 0\n            self.hours = (self.hours + 1) % 24\n\n    def __str__(self):\n        return f"{self.hours:02d}:{self.minutes:02d}"' } },
    { exercise: { task: { en: 'Write `Cart` with `add(name, price, qty=1)` that returns `self` (so calls can be chained), `total()`, and `remove(name)` that removes that item completely. Store items in a dict `name -> [price, qty]`; adding an existing name increases its qty.', hi: '`Cart` likho jisme `add(name, price, qty=1)` `self` lautaye (taaki calls chain hon), `total()`, aur `remove(name)` jo wo item poora hata de. Items dict `name -> [price, qty]` mein rakho; maujood naam dobara jodne par qty badhe.' }, starter: 'class Cart:\n    pass\n',
      test: c`c = Cart()
assert c.add("pen", 10, 3) is c, "add must return self"
c.add("bag", 450).add("pen", 10, 2)
assert c.items["pen"] == [10, 5], "Adding pen again should raise its qty to 5"
assert c.total() == 500
c.remove("bag")
assert c.total() == 50 and "bag" not in c.items
assert Cart().total() == 0`, solution: 'class Cart:\n    def __init__(self):\n        self.items = {}\n\n    def add(self, name, price, qty=1):\n        if name in self.items:\n            self.items[name][1] += qty\n        else:\n            self.items[name] = [price, qty]\n        return self\n\n    def total(self):\n        return sum(price * qty for price, qty in self.items.values())\n\n    def remove(self, name):\n        del self.items[name]' } },
    { exercise: { task: { en: 'Write `TodoList` with `add(task)`, `complete(task)` (raises `KeyError` for an unknown task), `pending()` and `done()` returning lists of task names in the order they were added.', hi: '`TodoList` likho jisme `add(task)`, `complete(task)` (anjaan task par `KeyError`), `pending()` aur `done()` hon jo tasks ke naam jodne ke kram mein lists mein lautayein.' }, starter: 'class TodoList:\n    pass\n',
      test: c`t = TodoList()
for task in ["read", "code", "walk", "sleep"]:
    t.add(task)
t.complete("code")
t.complete("sleep")
assert t.pending() == ["read", "walk"], f"pending() gave {t.pending()}"
assert t.done() == ["code", "sleep"]
try:
    t.complete("swim")
    raise AssertionError("Unknown task should raise KeyError")
except KeyError:
    pass
assert TodoList().pending() == []`, solution: 'class TodoList:\n    def __init__(self):\n        self.tasks = {}\n\n    def add(self, task):\n        self.tasks[task] = False\n\n    def complete(self, task):\n        if task not in self.tasks:\n            raise KeyError(task)\n        self.tasks[task] = True\n\n    def pending(self):\n        return [t for t, done in self.tasks.items() if not done]\n\n    def done(self):\n        return [t for t, done in self.tasks.items() if done]' } },
    { exercise: { task: { en: 'Write `Inventory` with `add(item, qty)`, `remove(item, qty)` (raises `ValueError` if there isn\'t enough stock), `stock(item)` (0 for unknown items) and `report()` returning a list of `"item: qty"` strings sorted by item name, leaving out items with 0.', hi: '`Inventory` likho jisme `add(item, qty)`, `remove(item, qty)` (stock kam ho to `ValueError`), `stock(item)` (anjaan item par 0) aur `report()` ho jo item naam se sorted `"item: qty"` strings ki list lautaye, 0 wale chhod kar.' }, starter: 'class Inventory:\n    pass\n',
      test: c`inv = Inventory()
inv.add("rice", 10)
inv.add("dal", 4)
inv.add("rice", 5)
assert inv.stock("rice") == 15 and inv.stock("salt") == 0
inv.remove("dal", 4)
try:
    inv.remove("rice", 99)
    raise AssertionError("Removing too much should raise ValueError")
except ValueError:
    pass
inv.add("atta", 2)
assert inv.report() == ["atta: 2", "rice: 15"], f"report() gave {inv.report()}"`, solution: 'class Inventory:\n    def __init__(self):\n        self.items = {}\n\n    def add(self, item, qty):\n        self.items[item] = self.items.get(item, 0) + qty\n\n    def remove(self, item, qty):\n        if self.stock(item) < qty:\n            raise ValueError("Not enough stock")\n        self.items[item] -= qty\n\n    def stock(self, item):\n        return self.items.get(item, 0)\n\n    def report(self):\n        return [f"{k}: {v}" for k, v in sorted(self.items.items()) if v > 0]' } },
    { exercise: { task: { en: 'Write `Stack` with `push(x)`, `pop()` (raises `IndexError` when empty), `peek()` (top item without removing; `None` when empty), `is_empty()` and `size()`.', hi: '`Stack` likho jisme `push(x)`, `pop()` (khaali hone par `IndexError`), `peek()` (upar wala item bina hataye; khaali par `None`), `is_empty()` aur `size()` hon.' }, starter: 'class Stack:\n    pass\n',
      test: c`s = Stack()
assert s.is_empty() and s.size() == 0 and s.peek() is None
for x in [1, 2, 3]:
    s.push(x)
assert s.peek() == 3 and s.size() == 3
assert s.pop() == 3 and s.pop() == 2
assert s.size() == 1 and not s.is_empty()
s.pop()
try:
    s.pop()
    raise AssertionError("pop() on an empty stack should raise IndexError")
except IndexError:
    pass`, solution: 'class Stack:\n    def __init__(self):\n        self.items = []\n\n    def push(self, x):\n        self.items.append(x)\n\n    def pop(self):\n        if not self.items:\n            raise IndexError("pop from empty stack")\n        return self.items.pop()\n\n    def peek(self):\n        return self.items[-1] if self.items else None\n\n    def is_empty(self):\n        return not self.items\n\n    def size(self):\n        return len(self.items)' } },
    { exercise: { task: { en: 'Write `Queue` (first in, first out) using `collections.deque`, with `enqueue(x)`, `dequeue()` (raises `IndexError` when empty), `front()` and `size()`.', hi: '`collections.deque` se `Queue` (pehle aaya, pehle gaya) likho, jisme `enqueue(x)`, `dequeue()` (khaali par `IndexError`), `front()` aur `size()` hon.' }, starter: 'from collections import deque\n\nclass Queue:\n    pass\n',
      test: c`q = Queue()
for x in "abc":
    q.enqueue(x)
assert q.front() == "a" and q.size() == 3
assert q.dequeue() == "a" and q.dequeue() == "b"
q.enqueue("d")
assert q.dequeue() == "c" and q.dequeue() == "d" and q.size() == 0
try:
    q.dequeue()
    raise AssertionError("dequeue() on an empty queue should raise IndexError")
except IndexError:
    pass`, solution: 'from collections import deque\n\nclass Queue:\n    def __init__(self):\n        self.items = deque()\n\n    def enqueue(self, x):\n        self.items.append(x)\n\n    def dequeue(self):\n        if not self.items:\n            raise IndexError("dequeue from empty queue")\n        return self.items.popleft()\n\n    def front(self):\n        return self.items[0]\n\n    def size(self):\n        return len(self.items)' } },
    { exercise: { task: { en: 'Write `Employee(name, salary)` with `give_raise(percent)` (salary increases by that percent, rounded to the nearest whole number) and `annual()` (12 × salary). Then create the three employees in `staff`, give everyone a 10% raise, and print the names sorted by salary, highest first, one per line.', hi: '`Employee(name, salary)` likho jisme `give_raise(percent)` (salary utne percent badhe, poore number tak round) aur `annual()` (12 × salary) ho. Phir `staff` ke teen employees banao, sabko 10% raise do, aur naam salary ke hisaab se, sabse zyada pehle, har line mein ek print karo.' }, starter: 'class Employee:\n    pass\n\nstaff = [("Asha", 52000), ("Ravi", 61000), ("Meera", 48000)]\n',
      test: c`e = Employee("Z", 1000)
e.give_raise(15)
assert e.salary == 1150, "give_raise(15) on 1000 should give 1150"
assert e.annual() == 13800
assert rerun() == "Ravi\nAsha\nMeera"
assert rerun(staff=[("A", 10), ("B", 30), ("C", 20)]) == "B\nC\nA"`, solution: 'class Employee:\n    def __init__(self, name, salary):\n        self.name = name\n        self.salary = salary\n\n    def give_raise(self, percent):\n        self.salary = round(self.salary * (1 + percent / 100))\n\n    def annual(self):\n        return 12 * self.salary\n\nstaff = [("Asha", 52000), ("Ravi", 61000), ("Meera", 48000)]\npeople = [Employee(n, s) for n, s in staff]\nfor p in people:\n    p.give_raise(10)\nfor p in sorted(people, key=lambda p: p.salary, reverse=True):\n    print(p.name)' } },
    { exercise: { task: { en: 'Write `WordCounter(text)` that counts words (lowercased, split on spaces). Add `count(word)` (case-insensitive, 0 if missing) and `top(n)` returning the `n` most common `(word, count)` pairs, highest count first and ties in alphabetical order.', hi: '`WordCounter(text)` likho jo shabd gine (lowercase, spaces par split). `count(word)` (case ignore, na ho to 0) aur `top(n)` jodo jo `n` sabse aam `(word, count)` jode lautaye, sabse zyada pehle aur barabari mein alphabetical kram.' }, starter: 'class WordCounter:\n    pass\n',
      test: c`w = WordCounter("the cat and the dog and THE bird")
assert w.count("The") == 3 and w.count("and") == 2 and w.count("fish") == 0
assert w.top(2) == [("the", 3), ("and", 2)], f"top(2) gave {w.top(2)}"
assert w.top(4) == [("the", 3), ("and", 2), ("bird", 1), ("cat", 1)], "Ties go alphabetically"`, solution: 'class WordCounter:\n    def __init__(self, text):\n        self.counts = {}\n        for word in text.lower().split():\n            self.counts[word] = self.counts.get(word, 0) + 1\n\n    def count(self, word):\n        return self.counts.get(word.lower(), 0)\n\n    def top(self, n):\n        pairs = sorted(self.counts.items(), key=lambda p: (-p[1], p[0]))\n        return pairs[:n]' } },
  ],
};
