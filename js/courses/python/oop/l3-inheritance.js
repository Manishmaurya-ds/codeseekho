// Python › Classes and objects › 3. Inheritance, super(), overriding, polymorphism, MRO, mixins, composition. Original lesson for CodeSeekho.
const c = String.raw;

export default {
  id: 'inheritance-in-depth',
  title: { en: 'Inheritance, super() and polymorphism', hi: 'Inheritance, super() aur polymorphism' },
  blocks: [
    { en: `**Inheritance** lets a new class **reuse and extend** an existing one. If a Dog **is an** Animal, then \`class Dog(Animal)\` gets everything Animal has, and only adds or changes what's different.

- The existing class is the **parent** (also *base* or *superclass*).
- The new class is the **child** (also *derived* or *subclass*).
- A child can **add** new methods, **override** (replace) a parent's method, or **extend** it by calling the parent version with \`super()\`.
- **Polymorphism** ("many forms"): different classes offer the same method name (\`area()\`, \`speak()\`), so one loop can handle all of them.

Where you'll meet it:

| Code | What's inherited |
|---|---|
| \`class NotEnoughStock(Exception)\` | every custom error inherits from \`Exception\` |
| \`class Net(nn.Module)\` with \`super().__init__()\` | PyTorch models inherit training machinery |
| \`class MyScaler(BaseEstimator, TransformerMixin)\` | scikit-learn custom steps inherit \`fit_transform\`, \`get_params\` |
| \`class HomeView(TemplateView)\` | Django views inherit request handling |
| \`bool\` inherits from \`int\` | that's why \`True + True == 2\` |`,
      hi: `**Inheritance** naye class ko maujooda class **dobara use aur aage badhaane** deta hai. Agar Dog ek Animal **hai**, to \`class Dog(Animal)\` ko Animal ka sab kuch milta hai, aur wo sirf jo alag hai wahi jodta ya badalta hai.

- Maujooda class **parent** hai (*base* ya *superclass* bhi).
- Nayi class **child** hai (*derived* ya *subclass* bhi).
- Child naye methods **jod** sakta hai, parent ka method **override** (badal) sakta hai, ya \`super()\` se parent wala bula kar use **badha** sakta hai.
- **Polymorphism** ("kai roop"): alag classes ek hi method naam (\`area()\`, \`speak()\`) deti hain, isliye ek loop sabko sambhal leta hai.

Kahan milega:

| Code | Kya inherit hota hai |
|---|---|
| \`class NotEnoughStock(Exception)\` | har custom error \`Exception\` se inherit karta hai |
| \`super().__init__()\` ke saath \`class Net(nn.Module)\` | PyTorch models training ka saamaan inherit karte hain |
| \`class MyScaler(BaseEstimator, TransformerMixin)\` | scikit-learn ke custom steps \`fit_transform\`, \`get_params\` inherit karte hain |
| \`class HomeView(TemplateView)\` | Django views request handling inherit karte hain |
| \`bool\` \`int\` se inherit karta hai | isiliye \`True + True == 2\` |` },

    { h: { en: 'Inheriting and overriding', hi: 'Inherit aur override karna' } },
    { title: { en: 'Animals that speak differently', hi: 'Alag-alag bolne wale animals' },
      code: c`class Animal:
    def __init__(self, name):
        self.name = name

    def speak(self):
        return "..."

    def intro(self):
        return f"I am {self.name} and I say {self.speak()}"


class Dog(Animal):
    def speak(self):
        return "Woof"


class Cat(Animal):
    def speak(self):
        return "Meow"


class Fish(Animal):
    pass


for pet in [Dog("Tommy"), Cat("Kitty"), Fish("Nemo")]:
    print(pet.intro())
print(isinstance(Dog("x"), Animal), issubclass(Cat, Animal), issubclass(Animal, Dog))
print(isinstance(True, int), issubclass(bool, int))` },
    { how: { en: `- **Line 12** \`class Dog(Animal)\`: the parent goes in brackets. Dog gets \`__init__\`, \`speak\` and \`intro\` for free.
- **Lines 13–14** Dog **overrides** \`speak\` with its own version.
- **Line 22–23** Fish adds nothing (\`pass\`), so it uses Animal's \`speak\`.
- **Line 9** the key trick: \`intro\` lives in Animal but calls \`self.speak()\`. Python looks up \`speak\` on the **actual object**, so a Dog's intro uses Dog's speak. One method in the parent works for every child.
- **Lines 26–27** → I am Tommy and I say Woof / I am Kitty and I say Meow / I am Nemo and I say ...
- **Line 28** a Dog **is an** Animal, Cat is a subclass of Animal, but an Animal isn't a Dog → True True False.
- **Line 29** → True True. Remember this when checking types: test \`bool\` **before** \`int\`.`,
      hi: `- **Line 12** \`class Dog(Animal)\`: parent brackets mein. Dog ko \`__init__\`, \`speak\` aur \`intro\` muft mein milte hain.
- **Line 13–14** Dog apne version se \`speak\` ko **override** karta hai.
- **Line 22–23** Fish kuch nahi jodta (\`pass\`), isliye Animal ka \`speak\` use karta hai.
- **Line 9** asli chaal: \`intro\` Animal mein hai par \`self.speak()\` bulata hai. Python \`speak\` ko **asli object** par dhoondhta hai, isliye Dog ka intro Dog ka speak use karta hai. Parent ka ek method har child ke liye chalta hai.
- **Line 26–27** → I am Tommy and I say Woof / I am Kitty and I say Meow / I am Nemo and I say ...
- **Line 28** Dog ek Animal **hai**, Cat Animal ki subclass hai, par Animal Dog nahi → True True False.
- **Line 29** → True True. Types check karte waqt yaad rakho: \`bool\` ko \`int\` se **pehle** check karo.` } },

    { h: { en: 'super(): extending the parent', hi: 'super(): parent ko aage badhaana' } },
    { title: { en: 'A Manager is an Employee with extras', hi: 'Manager ek Employee hai, kuch extra ke saath' },
      code: c`class Employee:
    def __init__(self, name, salary):
        self.name = name
        self.salary = salary

    def yearly(self):
        return self.salary * 12

    def describe(self):
        return f"{self.name} earns {self.yearly()} a year"


class Manager(Employee):
    def __init__(self, name, salary, team):
        super().__init__(name, salary)
        self.team = team

    def yearly(self):
        return super().yearly() + 50000

    def describe(self):
        return super().describe() + f" and leads {len(self.team)} people"


e = Employee("Asha", 50000)
m = Manager("Meera", 90000, ["Asha", "Ravi"])
print(e.describe())
print(m.describe())
print(vars(m))` },
    { how: { en: `- **Line 15** \`super().__init__(name, salary)\` runs the **parent's** \`__init__\`, which sets \`name\` and \`salary\`. Then line 16 adds what's new. Don't copy the parent's code; call it.
- **Line 19** extend a method: take the parent's result and add a bonus.
- **Line 22** same idea for text.
- **Line 27** → Asha earns 600000 a year.
- **Line 28** \`super().describe()\` runs Employee's describe, which calls \`self.yearly()\`, and since \`self\` is a Manager, that's **Manager's** yearly (1,080,000 + 50,000) → Meera earns 1130000 a year and leads 2 people.
- **Line 29** → {'name': 'Meera', 'salary': 90000, 'team': ['Asha', 'Ravi']}.`,
      hi: `- **Line 15** \`super().__init__(name, salary)\` **parent** ka \`__init__\` chalata hai, jo \`name\` aur \`salary\` set karta hai. Phir line 16 naya jodti hai. Parent ka code copy mat karo; use bulao.
- **Line 19** method badhaao: parent ka result lo aur bonus jodo.
- **Line 22** text ke liye wahi vichaar.
- **Line 27** → Asha earns 600000 a year.
- **Line 28** \`super().describe()\` Employee ka describe chalata hai, jo \`self.yearly()\` bulata hai, aur kyunki \`self\` Manager hai, wo **Manager** ka yearly hai (1,080,000 + 50,000) → Meera earns 1130000 a year and leads 2 people.
- **Line 29** → {'name': 'Meera', 'salary': 90000, 'team': ['Asha', 'Ravi']}.` } },
    { run: false, title: { en: 'Common mistake: forgetting super().__init__', hi: 'Aam galti: super().__init__ bhoolna' },
      code: c`class Manager(Employee):
    def __init__(self, name, salary, team):
        self.team = team          # parent __init__ never runs!

m = Manager("Meera", 90000, [])
print(m.describe())
# AttributeError: 'Manager' object has no attribute 'name'` },
    { how: { en: `Once a child defines its own \`__init__\`, the parent's one **no longer runs automatically**. Call \`super().__init__(...)\` (usually as the first line). The same rule applies in PyTorch: \`class Net(nn.Module)\` must call \`super().__init__()\` or it breaks.`,
      hi: `Jaise hi child apna \`__init__\` likhta hai, parent wala **apne aap nahi chalta**. \`super().__init__(...)\` bulao (aam taur par pehli line mein). PyTorch mein bhi yahi niyam: \`class Net(nn.Module)\` ko \`super().__init__()\` bulana hi padta hai, warna wo toot jaata hai.` } },

    { h: { en: 'Polymorphism and duck typing', hi: 'Polymorphism aur duck typing' } },
    { title: { en: 'One loop, many shapes', hi: 'Ek loop, kai shapes' },
      code: c`import math


class Shape:
    def area(self):
        raise NotImplementedError("Subclasses must implement area()")

    def describe(self):
        return f"{type(self).__name__} with area {self.area():.2f}"


class Circle(Shape):
    def __init__(self, r):
        self.r = r

    def area(self):
        return math.pi * self.r ** 2


class Rectangle(Shape):
    def __init__(self, w, h):
        self.w = w
        self.h = h

    def area(self):
        return self.w * self.h


class Square(Rectangle):
    def __init__(self, side):
        super().__init__(side, side)


shapes = [Circle(1), Rectangle(2, 3), Square(4)]
for s in shapes:
    print(s.describe())
print(round(sum(s.area() for s in shapes), 2))
biggest = max(shapes, key=lambda s: s.area())
print(type(biggest).__name__, isinstance(biggest, Rectangle))


class Plot:
    def area(self):
        return 10


print(sum(s.area() for s in [Square(1), Plot()]))` },
    { how: { en: `- **Lines 5–6** the parent says "every shape has an area" but can't compute one, so it raises \`NotImplementedError\` as a reminder for children. (Next lessons show a stricter tool: abstract base classes.)
- **Line 9** \`type(self).__name__\` gives the real class name of the object.
- **Lines 29–31** a Square **is a** Rectangle with equal sides, so it reuses Rectangle completely through \`super()\`.
- **Lines 35–36** the loop doesn't care which shape it gets: Circle with area 3.14 / Rectangle with area 6.00 / Square with area 16.00. This is **polymorphism**.
- **Line 37** → 25.14.
- **Lines 38–39** → Square True.
- **Lines 42–47** \`Plot\` isn't a Shape at all, but it has an \`area()\` method, so the code still works → 11. Python cares about **what an object can do**, not its family tree. This is **duck typing**: "if it walks like a duck and quacks like a duck, it's a duck".`,
      hi: `- **Line 5–6** parent kehta hai "har shape ka area hota hai" par khud nikaal nahi sakta, isliye children ko yaad dilaane ke liye \`NotImplementedError\` raise karta hai. (Aage ke lessons zyada sakht tool dikhayenge: abstract base classes.)
- **Line 9** \`type(self).__name__\` object ki asli class ka naam deta hai.
- **Line 29–31** Square barabar bhujaon wala Rectangle **hai**, isliye \`super()\` se Rectangle ko poora dobara use karta hai.
- **Line 35–36** loop ko farak nahi padta kaunsa shape mila: Circle with area 3.14 / Rectangle with area 6.00 / Square with area 16.00. Yahi **polymorphism** hai.
- **Line 37** → 25.14.
- **Line 38–39** → Square True.
- **Line 42–47** \`Plot\` Shape hai hi nahi, par uske paas \`area()\` method hai, isliye code phir bhi chalta hai → 11. Python dekhta hai **object kya kar sakta hai**, uska khaandaan nahi. Ise **duck typing** kehte hain: "jo batakh ki tarah chale aur batakh ki tarah bole, wo batakh hai".` } },

    { h: { en: 'Custom exception families', hi: 'Custom exception parivaar' } },
    { title: { en: 'Catching a whole family of errors', hi: 'Errors ka poora parivaar pakadna' },
      code: c`class BankError(Exception):
    pass


class InsufficientFunds(BankError):
    def __init__(self, needed, available):
        super().__init__(f"Need {needed}, have {available}")
        self.needed = needed
        self.available = available


class AccountLocked(BankError):
    pass


def withdraw(balance, amount, locked=False):
    if locked:
        raise AccountLocked("Too many wrong PINs")
    if amount > balance:
        raise InsufficientFunds(amount, balance)
    return balance - amount


for args in [(500, 100), (500, 900), (500, 100, True)]:
    try:
        print("Left:", withdraw(*args))
    except InsufficientFunds as e:
        print("Short by", e.needed - e.available, "|", e)
    except BankError as e:
        print(type(e).__name__, "|", e)` },
    { how: { en: `- **Line 1** one base error for the whole app. Callers can catch \`BankError\` to handle **any** banking problem.
- **Lines 6–9** a child error with extra data. \`super().__init__(message)\` gives it the normal error message; the extra attributes let the caller react precisely.
- **Line 26** → Left: 400.
- **Lines 27–28** the specific handler comes **first** → Short by 400 | Need 900, have 500.
- **Lines 29–30** \`AccountLocked\` is a \`BankError\`, so the general handler catches it → AccountLocked | Too many wrong PINs.

Python's own errors are built the same way: \`KeyError\` and \`IndexError\` are children of \`LookupError\`, and nearly everything is a child of \`Exception\`.`,
      hi: `- **Line 1** poore app ke liye ek base error. Bulane wale **koi bhi** banking problem sambhalne ke liye \`BankError\` pakad sakte hain.
- **Line 6–9** extra data wala child error. \`super().__init__(message)\` use normal error message deta hai; extra attributes se bulane wala sateek react kar sakta hai.
- **Line 26** → Left: 400.
- **Line 27–28** khaas handler **pehle** aata hai → Short by 400 | Need 900, have 500.
- **Line 29–30** \`AccountLocked\` ek \`BankError\` hai, isliye general handler use pakadta hai → AccountLocked | Too many wrong PINs.

Python ke apne errors bhi aise hi bane hain: \`KeyError\` aur \`IndexError\` \`LookupError\` ke bacche hain, aur lagbhag sab \`Exception\` ke bacche hain.` } },

    { h: { en: 'Multiple inheritance, MRO and mixins', hi: 'Multiple inheritance, MRO aur mixins' } },
    { title: { en: 'Method resolution order', hi: 'Method resolution order' },
      code: c`import json


class Flyer:
    def move(self):
        return "fly"


class Swimmer:
    def move(self):
        return "swim"

    def dive(self):
        return "dive"


class Duck(Flyer, Swimmer):
    pass


d = Duck()
print(d.move(), d.dive())
print([k.__name__ for k in Duck.__mro__])


class JsonMixin:
    def to_json(self):
        return json.dumps(vars(self), sort_keys=True)


class User(JsonMixin):
    def __init__(self, name, city):
        self.name = name
        self.city = city


print(User("Asha", "Varanasi").to_json())` },
    { how: { en: `- **Line 17** a class can have **several parents**.
- **Line 22** both parents have \`move\`. Python searches classes in a fixed order, the **MRO** (method resolution order): Duck, then Flyer, then Swimmer → fly dive.
- **Line 23** you can see the order → ['Duck', 'Flyer', 'Swimmer', 'object']. \`object\` is the ancestor of every class. \`super()\` follows this same order.
- **Lines 26–28** a **mixin** is a small class that adds one ability (here, saving to JSON) and isn't meant to be used alone. Any class can mix it in.
- **Line 37** → {"city": "Varanasi", "name": "Asha"}.

Keep multiple inheritance for mixins like this. Deep, tangled family trees are hard to follow.`,
      hi: `- **Line 17** class ke **kai parents** ho sakte hain.
- **Line 22** dono parents mein \`move\` hai. Python classes ko ek tay kram mein dhoondhta hai, **MRO** (method resolution order): Duck, phir Flyer, phir Swimmer → fly dive.
- **Line 23** kram dekh sakte ho → ['Duck', 'Flyer', 'Swimmer', 'object']. \`object\` har class ka poorvaj hai. \`super()\` bhi isi kram ko maanta hai.
- **Line 26–28** **mixin** ek chhoti class hai jo ek kaabiliyat jodti hai (yahan JSON mein save karna) aur akele use ke liye nahi hoti. Koi bhi class use mila sakti hai.
- **Line 37** → {"city": "Varanasi", "name": "Asha"}.

Multiple inheritance aise mixins ke liye rakho. Gehre, uljhe khaandaan samajhna mushkil hota hai.` } },

    { h: { en: 'Composition: "has a" instead of "is a"', hi: 'Composition: "is a" ki jagah "has a"' } },
    { title: { en: 'A Car has an Engine', hi: 'Car ke paas Engine hai' },
      code: c`class Engine:
    def __init__(self, hp):
        self.hp = hp
        self.running = False

    def start(self):
        self.running = True
        return "Vroom"


class Car:
    def __init__(self, brand, hp):
        self.brand = brand
        self.engine = Engine(hp)

    def start(self):
        return f"{self.brand}: {self.engine.start()}"


car = Car("Maruti", 90)
print(car.start(), car.engine.running, car.engine.hp)` },
    { how: { en: `- A car **is not** an engine, it **has** one. So \`Car\` stores an \`Engine\` object (line 14) and passes work to it (line 17). This is **composition**.
- **Line 21** → Maruti: Vroom True 90.

**Choosing:** "X is a Y" → inheritance (Dog is an Animal). "X has a Y" → composition (Car has an Engine, Cart has Items). When unsure, prefer composition: it keeps classes small and independent.`,
      hi: `- Car engine **nahi hai**, uske paas engine **hai**. Isliye \`Car\` ek \`Engine\` object rakhti hai (line 14) aur kaam use saunpti hai (line 17). Ise **composition** kehte hain.
- **Line 21** → Maruti: Vroom True 90.

**Chunna:** "X ek Y hai" → inheritance (Dog ek Animal hai). "X ke paas Y hai" → composition (Car ke paas Engine, Cart ke paas Items). Shak ho to composition chuno: isse classes chhoti aur azaad rehti hain.` } },

    { h: { en: 'Practice: quick check', hi: 'Practice: jaldi check' } },
    { quiz: [
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'class A:\n    def hi(self):\n        return "A"\nclass B(A):\n    pass\n\nprint(B().hi())', answer: 'A', out: true, why: { en: 'B inherits hi from A.', hi: 'B ko hi A se milta hai.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'class A:\n    def hi(self):\n        return "A"\nclass B(A):\n    def hi(self):\n        return "B" + super().hi()\n\nprint(B().hi())', answer: 'BA', out: true, why: { en: 'super().hi() runs the parent version.', hi: 'super().hi() parent wala chalata hai.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'class A:\n    def name(self):\n        return "A"\n    def show(self):\n        return self.name()\nclass B(A):\n    def name(self):\n        return "B"\n\nprint(A().show(), B().show())', answer: 'A B', out: true, why: { en: 'self.name() is looked up on the real object.', hi: 'self.name() asli object par dhoondha jaata hai.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'class X:\n    def f(self):\n        return "X"\nclass Y:\n    def f(self):\n        return "Y"\nclass Z(Y, X):\n    pass\n\nprint(Z().f())', answer: 'Y', out: true, why: { en: 'The MRO checks Y before X.', hi: 'MRO X se pehle Y check karta hai.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print(isinstance(True, int), isinstance(1, bool))', answer: 'True False', out: true, why: { en: 'bool is a child of int, not the other way round.', hi: 'bool int ka baccha hai, ulta nahi.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'class P:\n    def __init__(self):\n        self.a = 1\nclass C(P):\n    def __init__(self):\n        super().__init__()\n        self.b = 2\n\nprint(vars(C()))', answer: "{'a': 1, 'b': 2}", out: true, why: { en: 'super().__init__() set a, then b was added.', hi: 'super().__init__() ne a set kiya, phir b juda.' } },
      { q: { en: '"A Library has many Books." Which design fits best?', hi: '"Library ke paas kai Books hain." Kaunsa design sabse sahi hai?' }, options: [{ en: 'class Library(Book)', hi: 'class Library(Book)' }, { en: 'class Book(Library)', hi: 'class Book(Library)' }, { en: 'Library stores a list of Book objects', hi: 'Library Book objects ki list rakhe' }], answer: 2, why: { en: '"Has a" means composition.', hi: '"Has a" matlab composition.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'class AppError(Exception):\n    pass\nclass DBError(AppError):\n    pass\n\ntry:\n    raise DBError("down")\nexcept AppError as e:\n    print("app:", e)', answer: 'app: down', out: true, why: { en: 'A handler for the parent catches children.', hi: 'Parent ka handler bacchon ko bhi pakadta hai.' } },
    ] },

    { h: { en: 'Practice: write the code', hi: 'Practice: code likho' } },
    { exercise: { task: { en: 'Write `Animal(name)` with `speak()` returning `"..."` and `intro()` returning `"<name> says <sound>"`. Then `Dog` (speaks `"Woof"`) and `Cat` (speaks `"Meow"`) that inherit from it and only override `speak`.', hi: '`Animal(name)` likho jisme `speak()` `"..."` lautaye aur `intro()` `"<name> says <sound>"` lautaye. Phir usse inherit karne wale `Dog` (`"Woof"`) aur `Cat` (`"Meow"`) jo sirf `speak` override karein.' }, starter: 'class Animal:\n    pass\n',
      test: c`assert Dog("Tommy").intro() == "Tommy says Woof", f"Got {Dog('Tommy').intro()!r}"
assert Cat("Kitty").intro() == "Kitty says Meow"
assert Animal("Nemo").intro() == "Nemo says ..."
assert issubclass(Dog, Animal) and issubclass(Cat, Animal)
assert "intro" not in Dog.__dict__ and "__init__" not in Dog.__dict__, "Dog should only override speak"`, solution: 'class Animal:\n    def __init__(self, name):\n        self.name = name\n\n    def speak(self):\n        return "..."\n\n    def intro(self):\n        return f"{self.name} says {self.speak()}"\n\n\nclass Dog(Animal):\n    def speak(self):\n        return "Woof"\n\n\nclass Cat(Animal):\n    def speak(self):\n        return "Meow"' } },
    { exercise: { task: { en: 'Write `Vehicle(brand, wheels)` with `describe()` returning `"<brand> has <wheels> wheels"`. Write `Car(brand)` and `Bike(brand)` that call `super().__init__` with 4 and 2 wheels.', hi: '`Vehicle(brand, wheels)` likho jisme `describe()` `"<brand> has <wheels> wheels"` lautaye. `Car(brand)` aur `Bike(brand)` likho jo 4 aur 2 wheels ke saath `super().__init__` bulayein.' }, starter: 'class Vehicle:\n    pass\n',
      test: c`assert Car("Maruti").describe() == "Maruti has 4 wheels"
assert Bike("Hero").describe() == "Hero has 2 wheels"
assert Vehicle("Tempo", 3).describe() == "Tempo has 3 wheels"
assert issubclass(Car, Vehicle) and issubclass(Bike, Vehicle)
import linecache
assert "super()" in "".join(linecache.getlines("main.py")), "Use super().__init__"`, solution: 'class Vehicle:\n    def __init__(self, brand, wheels):\n        self.brand = brand\n        self.wheels = wheels\n\n    def describe(self):\n        return f"{self.brand} has {self.wheels} wheels"\n\n\nclass Car(Vehicle):\n    def __init__(self, brand):\n        super().__init__(brand, 4)\n\n\nclass Bike(Vehicle):\n    def __init__(self, brand):\n        super().__init__(brand, 2)' } },
    { exercise: { task: { en: 'Given `Employee`, write `Manager(name, salary, bonus)` that calls `super().__init__`, and overrides `yearly()` to return the parent\'s yearly pay plus `bonus`.', hi: 'Diye `Employee` se `Manager(name, salary, bonus)` likho jo `super().__init__` bulaye, aur `yearly()` override kare jo parent ki yearly pay plus `bonus` lautaye.' }, starter: 'class Employee:\n    def __init__(self, name, salary):\n        self.name = name\n        self.salary = salary\n\n    def yearly(self):\n        return self.salary * 12\n',
      test: c`m = Manager("Meera", 90000, 50000)
assert m.name == "Meera" and m.salary == 90000 and m.bonus == 50000
assert m.yearly() == 1130000, f"yearly() should be 1130000, got {m.yearly()}"
assert isinstance(m, Employee) and Employee("A", 10).yearly() == 120
import linecache
assert "super().yearly()" in "".join(linecache.getlines("main.py")), "Reuse the parent's yearly() with super()"`, solution: 'class Employee:\n    def __init__(self, name, salary):\n        self.name = name\n        self.salary = salary\n\n    def yearly(self):\n        return self.salary * 12\n\n\nclass Manager(Employee):\n    def __init__(self, name, salary, bonus):\n        super().__init__(name, salary)\n        self.bonus = bonus\n\n    def yearly(self):\n        return super().yearly() + self.bonus' } },
    { exercise: { task: { en: 'Write `Shape` whose `area()` raises `NotImplementedError`, and `Circle(r)`, `Rectangle(w, h)` and `Square(side)` (a child of Rectangle using `super()`). Then write `total_area(shapes)` returning the sum of areas rounded to 2 decimals.', hi: '`Shape` likho jiska `area()` `NotImplementedError` de, aur `Circle(r)`, `Rectangle(w, h)` aur `Square(side)` (Rectangle ka child, `super()` se). Phir `total_area(shapes)` likho jo areas ka jod 2 decimal tak round karke lautaye.' }, starter: 'import math\n\nclass Shape:\n    pass\n',
      test: c`import math
try:
    Shape().area()
    raise AssertionError("Shape().area() should raise NotImplementedError")
except NotImplementedError:
    pass
assert issubclass(Square, Rectangle) and issubclass(Circle, Shape) and issubclass(Rectangle, Shape)
assert Square(3).area() == 9 and Rectangle(2, 5).area() == 10
assert total_area([Circle(1), Rectangle(2, 3), Square(4)]) == 25.14
assert total_area([]) == 0`, solution: 'import math\n\nclass Shape:\n    def area(self):\n        raise NotImplementedError\n\n\nclass Circle(Shape):\n    def __init__(self, r):\n        self.r = r\n\n    def area(self):\n        return math.pi * self.r ** 2\n\n\nclass Rectangle(Shape):\n    def __init__(self, w, h):\n        self.w = w\n        self.h = h\n\n    def area(self):\n        return self.w * self.h\n\n\nclass Square(Rectangle):\n    def __init__(self, side):\n        super().__init__(side, side)\n\n\ndef total_area(shapes):\n    return round(sum(s.area() for s in shapes), 2)' } },
    { exercise: { task: { en: 'Given `Account`, write `SavingsAccount(owner, balance, rate)` with `add_interest()` (adds balance × rate / 100, rounded to 2 decimals) and `CurrentAccount(owner, balance, overdraft)` whose `withdraw` allows going negative down to `-overdraft` (raise `ValueError` beyond that).', hi: 'Diye `Account` se `SavingsAccount(owner, balance, rate)` likho jisme `add_interest()` ho (balance × rate / 100 jode, 2 decimal round), aur `CurrentAccount(owner, balance, overdraft)` jiska `withdraw` `-overdraft` tak negative jaane de (usse aage `ValueError`).' }, starter: 'class Account:\n    def __init__(self, owner, balance):\n        self.owner = owner\n        self.balance = balance\n\n    def withdraw(self, amount):\n        if amount > self.balance:\n            raise ValueError("Not enough balance")\n        self.balance -= amount\n',
      test: c`s = SavingsAccount("Asha", 1000, 4)
s.add_interest()
assert s.balance == 1040
s.add_interest()
assert s.balance == 1081.6, f"Second interest should give 1081.6, got {s.balance}"
try:
    s.withdraw(5000)
    raise AssertionError("SavingsAccount keeps the normal withdraw rule")
except ValueError:
    pass
cur = CurrentAccount("Ravi", 500, 1000)
cur.withdraw(1200)
assert cur.balance == -700
try:
    cur.withdraw(400)
    raise AssertionError("Going below -1000 should raise ValueError")
except ValueError:
    pass
assert cur.balance == -700 and isinstance(cur, Account) and isinstance(s, Account)`, solution: 'class Account:\n    def __init__(self, owner, balance):\n        self.owner = owner\n        self.balance = balance\n\n    def withdraw(self, amount):\n        if amount > self.balance:\n            raise ValueError("Not enough balance")\n        self.balance -= amount\n\n\nclass SavingsAccount(Account):\n    def __init__(self, owner, balance, rate):\n        super().__init__(owner, balance)\n        self.rate = rate\n\n    def add_interest(self):\n        self.balance = round(self.balance + self.balance * self.rate / 100, 2)\n\n\nclass CurrentAccount(Account):\n    def __init__(self, owner, balance, overdraft):\n        super().__init__(owner, balance)\n        self.overdraft = overdraft\n\n    def withdraw(self, amount):\n        if self.balance - amount < -self.overdraft:\n            raise ValueError("Overdraft limit crossed")\n        self.balance -= amount' } },
    { exercise: { task: { en: 'Create `ValidationError(Exception)` with two children `EmptyNameError` and `AgeError`. Write `register(name, age)` that raises `EmptyNameError` for a blank name, `AgeError` if age is below 18, and otherwise returns `"Registered <name>"`.', hi: '`ValidationError(Exception)` banao jiske do bacche `EmptyNameError` aur `AgeError` hon. `register(name, age)` likho jo khaali naam par `EmptyNameError`, age 18 se kam par `AgeError` de, warna `"Registered <name>"` lautaye.' }, starter: 'def register(name, age):\n    pass\n',
      test: c`assert register("Asha", 20) == "Registered Asha"
assert issubclass(EmptyNameError, ValidationError) and issubclass(AgeError, ValidationError) and issubclass(ValidationError, Exception)
for args, err in [(("  ", 30), EmptyNameError), (("Ravi", 15), AgeError)]:
    try:
        register(*args)
        raise AssertionError(f"register{args} should raise {err.__name__}")
    except err:
        pass
try:
    register("", 5)
except ValidationError:
    pass`, solution: 'class ValidationError(Exception):\n    pass\n\n\nclass EmptyNameError(ValidationError):\n    pass\n\n\nclass AgeError(ValidationError):\n    pass\n\n\ndef register(name, age):\n    if not name.strip():\n        raise EmptyNameError("Name is empty")\n    if age < 18:\n        raise AgeError("Must be 18 or older")\n    return f"Registered {name}"' } },
    { exercise: { task: { en: 'Write `kind(x)` returning `"bool"`, `"int"`, `"float"`, `"str"`, `"list"` or `"other"` using `isinstance`. Careful: `True` is also an `int`!', hi: '`isinstance` se `kind(x)` likho jo `"bool"`, `"int"`, `"float"`, `"str"`, `"list"` ya `"other"` lautaye. Dhyaan do: `True` bhi `int` hai!' }, starter: 'def kind(x):\n    pass\n',
      test: c`cases = [(True, "bool"), (False, "bool"), (5, "int"), (0, "int"), (2.5, "float"), ("hi", "str"), ([1], "list"), ((1,), "other"), (None, "other")]
for x, w in cases:
    assert kind(x) == w, f"kind({x!r}) should be {w!r}, got {kind(x)!r}"
import linecache
assert "type(" not in "".join(linecache.getlines("main.py")), "Use isinstance, not type()"`, solution: 'def kind(x):\n    if isinstance(x, bool):\n        return "bool"\n    if isinstance(x, int):\n        return "int"\n    if isinstance(x, float):\n        return "float"\n    if isinstance(x, str):\n        return "str"\n    if isinstance(x, list):\n        return "list"\n    return "other"' } },
    { exercise: { task: { en: 'Write a mixin `JsonMixin` with `to_json()` returning `json.dumps(vars(self), sort_keys=True)`. Use it in `User(name, age)` and `Item(title, price)`.', hi: 'Mixin `JsonMixin` likho jisme `to_json()` `json.dumps(vars(self), sort_keys=True)` lautaye. Ise `User(name, age)` aur `Item(title, price)` mein use karo.' }, starter: 'import json\n\nclass JsonMixin:\n    pass\n',
      test: c`assert User("Asha", 21).to_json() == '{"age": 21, "name": "Asha"}'
assert Item("Pen", 10).to_json() == '{"price": 10, "title": "Pen"}'
assert issubclass(User, JsonMixin) and issubclass(Item, JsonMixin)
assert "to_json" not in User.__dict__ and "to_json" not in Item.__dict__, "to_json should come from the mixin"`, solution: 'import json\n\nclass JsonMixin:\n    def to_json(self):\n        return json.dumps(vars(self), sort_keys=True)\n\n\nclass User(JsonMixin):\n    def __init__(self, name, age):\n        self.name = name\n        self.age = age\n\n\nclass Item(JsonMixin):\n    def __init__(self, title, price):\n        self.title = title\n        self.price = price' } },
    { exercise: { task: { en: 'Write a mixin `ReprMixin` whose `__repr__` builds `ClassName(attr=value, ...)` from `vars(self)` (values with `repr`, in the order they were set). Use it in `Point(x, y)` and `Student(name, marks)`.', hi: 'Mixin `ReprMixin` likho jiska `__repr__` `vars(self)` se `ClassName(attr=value, ...)` banaye (values `repr` se, set hone ke kram mein). Ise `Point(x, y)` aur `Student(name, marks)` mein use karo.' }, starter: 'class ReprMixin:\n    pass\n',
      test: c`assert repr(Point(1, 2)) == "Point(x=1, y=2)", f"Got {repr(Point(1, 2))!r}"
assert repr(Student("Asha", [90])) == "Student(name='Asha', marks=[90])"
assert "__repr__" not in Point.__dict__ and issubclass(Student, ReprMixin)`, solution: 'class ReprMixin:\n    def __repr__(self):\n        parts = ", ".join(f"{k}={v!r}" for k, v in vars(self).items())\n        return f"{type(self).__name__}({parts})"\n\n\nclass Point(ReprMixin):\n    def __init__(self, x, y):\n        self.x = x\n        self.y = y\n\n\nclass Student(ReprMixin):\n    def __init__(self, name, marks):\n        self.name = name\n        self.marks = marks' } },
    { exercise: { task: { en: 'Classes `A`, `B(A)`, `C(A)` and `D(B, C)` each have a method `who()`. `A.who()` returns `"A"`; every other class returns its own letter plus `super().who()`. Then `D().who()` should be `"DBCA"` (it follows the MRO).', hi: 'Classes `A`, `B(A)`, `C(A)` aur `D(B, C)` sabme method `who()` hai. `A.who()` `"A"` lautata hai; baaki har class apna letter plus `super().who()` lautati hai. Tab `D().who()` `"DBCA"` hona chahiye (MRO ke kram mein).' }, starter: 'class A:\n    def who(self):\n        return "A"\n',
      test: c`assert D().who() == "DBCA", f"D().who() gave {D().who()!r}"
assert B().who() == "BA" and C().who() == "CA"
assert [k.__name__ for k in D.__mro__] == ["D", "B", "C", "A", "object"]`, solution: 'class A:\n    def who(self):\n        return "A"\n\n\nclass B(A):\n    def who(self):\n        return "B" + super().who()\n\n\nclass C(A):\n    def who(self):\n        return "C" + super().who()\n\n\nclass D(B, C):\n    def who(self):\n        return "D" + super().who()' } },
    { exercise: { task: { en: 'Write `NumberList(list)`: it inherits from `list`, overrides `append` to raise `TypeError` for anything that isn\'t an `int` or `float` (bools not allowed), and adds `mean()`.', hi: '`NumberList(list)` likho: ye `list` se inherit kare, `append` override kare jo `int` ya `float` na hone par `TypeError` de (bools nahi chalenge), aur `mean()` jode.' }, starter: 'class NumberList(list):\n    pass\n',
      test: c`n = NumberList()
for v in [4, 8, 6.0]:
    n.append(v)
assert n == [4, 8, 6.0] and len(n) == 3 and n.mean() == 6.0
for bad in ["5", None, True]:
    try:
        n.append(bad)
        raise AssertionError(f"append({bad!r}) should raise TypeError")
    except TypeError:
        pass
assert n == [4, 8, 6.0] and sorted(n) == [4, 6.0, 8]`, solution: 'class NumberList(list):\n    def append(self, value):\n        if isinstance(value, bool) or not isinstance(value, (int, float)):\n            raise TypeError("Only numbers allowed")\n        super().append(value)\n\n    def mean(self):\n        return sum(self) / len(self)' } },
    { exercise: { task: { en: 'Use composition: write `Engine` with `running` (False at first), `start()` and `stop()`. Write `Car(brand)` that creates its own `Engine` in `self.engine` and has `start()`, `stop()` and `status()` returning `"<brand>: running"` or `"<brand>: stopped"`.', hi: 'Composition use karo: `Engine` likho jisme `running` (shuru mein False), `start()` aur `stop()` ho. `Car(brand)` likho jo `self.engine` mein apna `Engine` banaye aur `start()`, `stop()` aur `status()` ho jo `"<brand>: running"` ya `"<brand>: stopped"` lautaye.' }, starter: 'class Engine:\n    pass\n',
      test: c`car = Car("Maruti")
assert isinstance(car.engine, Engine) and not issubclass(Car, Engine), "A Car has an Engine; it is not one"
assert car.status() == "Maruti: stopped"
car.start()
assert car.engine.running and car.status() == "Maruti: running"
car.stop()
assert car.status() == "Maruti: stopped"
other = Car("Tata")
car.start()
assert other.status() == "Tata: stopped", "Each car needs its own engine"`, solution: 'class Engine:\n    def __init__(self):\n        self.running = False\n\n    def start(self):\n        self.running = True\n\n    def stop(self):\n        self.running = False\n\n\nclass Car:\n    def __init__(self, brand):\n        self.brand = brand\n        self.engine = Engine()\n\n    def start(self):\n        self.engine.start()\n\n    def stop(self):\n        self.engine.stop()\n\n    def status(self):\n        state = "running" if self.engine.running else "stopped"\n        return f"{self.brand}: {state}"' } },
    { exercise: { task: { en: 'Write `Payment` with `fee(amount)` returning 0 and `total(amount)` returning amount + fee. Children: `CardPayment` (fee = 2% of amount, rounded to 2 decimals), `CashOnDelivery` (fee = 40). `WalletPayment` adds nothing. Only override `fee`.', hi: '`Payment` likho jisme `fee(amount)` 0 lautaye aur `total(amount)` amount + fee lautaye. Bacche: `CardPayment` (fee = amount ka 2%, 2 decimal round), `CashOnDelivery` (fee = 40). `WalletPayment` kuch nahi jodta. Sirf `fee` override karo.' }, starter: 'class Payment:\n    pass\n',
      test: c`assert WalletPayment().total(500) == 500
assert CardPayment().total(500) == 510 and CardPayment().fee(333) == 6.66
assert CashOnDelivery().total(500) == 540
assert all(issubclass(k, Payment) for k in [CardPayment, CashOnDelivery, WalletPayment])
assert "total" not in CardPayment.__dict__ and "total" not in CashOnDelivery.__dict__, "Only override fee"
assert sum(p.total(100) for p in [CardPayment(), CashOnDelivery(), WalletPayment()]) == 342`, solution: 'class Payment:\n    def fee(self, amount):\n        return 0\n\n    def total(self, amount):\n        return amount + self.fee(amount)\n\n\nclass CardPayment(Payment):\n    def fee(self, amount):\n        return round(amount * 0.02, 2)\n\n\nclass CashOnDelivery(Payment):\n    def fee(self, amount):\n        return 40\n\n\nclass WalletPayment(Payment):\n    pass' } },
    { exercise: { task: { en: 'Given `Stack`, write `LimitedStack(capacity)` that inherits from it and overrides `push` to raise `OverflowError` when full (otherwise use the parent\'s push).', hi: 'Diye `Stack` se `LimitedStack(capacity)` likho jo usse inherit kare aur `push` override kare: bhar jaane par `OverflowError` de (warna parent ka push use kare).' }, starter: 'class Stack:\n    def __init__(self):\n        self.items = []\n\n    def push(self, x):\n        self.items.append(x)\n\n    def pop(self):\n        return self.items.pop()\n',
      test: c`s = LimitedStack(2)
s.push(1)
s.push(2)
try:
    s.push(3)
    raise AssertionError("A full LimitedStack should raise OverflowError")
except OverflowError:
    pass
assert s.items == [1, 2] and s.pop() == 2
s.push(9)
assert s.items == [1, 9] and isinstance(s, Stack)`, solution: 'class Stack:\n    def __init__(self):\n        self.items = []\n\n    def push(self, x):\n        self.items.append(x)\n\n    def pop(self):\n        return self.items.pop()\n\n\nclass LimitedStack(Stack):\n    def __init__(self, capacity):\n        super().__init__()\n        self.capacity = capacity\n\n    def push(self, x):\n        if len(self.items) >= self.capacity:\n            raise OverflowError("Stack is full")\n        super().push(x)' } },
    { exercise: { task: { en: 'Multilevel: `Person(name)` with `role()` → `"person"` and `__str__` → `"<name> (<role>)"`. `Student(name, course)` with role `"student of <course>"`. `TA(name, course, subject)` (a child of Student) with role `"<student role>, teaches <subject>"` built with `super().role()`.', hi: 'Multilevel: `Person(name)` jisme `role()` → `"person"` aur `__str__` → `"<name> (<role>)"`. `Student(name, course)` jiska role `"student of <course>"`. `TA(name, course, subject)` (Student ka child) jiska role `super().role()` se bana `"<student role>, teaches <subject>"`.' }, starter: 'class Person:\n    pass\n',
      test: c`assert str(Person("Asha")) == "Asha (person)"
assert str(Student("Ravi", "BS Data Science")) == "Ravi (student of BS Data Science)"
t = TA("Meera", "BS", "Python")
assert str(t) == "Meera (student of BS, teaches Python)", f"Got {str(t)!r}"
assert isinstance(t, Student) and isinstance(t, Person)
assert "__str__" not in Student.__dict__ and "__str__" not in TA.__dict__, "Only Person needs __str__"`, solution: 'class Person:\n    def __init__(self, name):\n        self.name = name\n\n    def role(self):\n        return "person"\n\n    def __str__(self):\n        return f"{self.name} ({self.role()})"\n\n\nclass Student(Person):\n    def __init__(self, name, course):\n        super().__init__(name)\n        self.course = course\n\n    def role(self):\n        return f"student of {self.course}"\n\n\nclass TA(Student):\n    def __init__(self, name, course, subject):\n        super().__init__(name, course)\n        self.subject = subject\n\n    def role(self):\n        return f"{super().role()}, teaches {self.subject}"' } },
    { exercise: { task: { en: 'Game: `Character(name, hp=100)` with `take_damage(n)` (hp never below 0) and `is_alive()`. `Warrior` takes only half the damage (rounded down with `//`). `Healer` adds `heal(n)` that can\'t raise hp above 100.', hi: 'Game: `Character(name, hp=100)` jisme `take_damage(n)` (hp kabhi 0 se neeche nahi) aur `is_alive()`. `Warrior` sirf aadha damage leta hai (`//` se neeche round). `Healer` `heal(n)` jodta hai jo hp 100 se upar na le jaaye.' }, starter: 'class Character:\n    pass\n',
      test: c`w = Warrior("Bheem")
w.take_damage(35)
assert w.hp == 83, f"Warrior takes 35 // 2 = 17 damage, hp should be 83, got {w.hp}"
h = Healer("Dhanvantari", 50)
h.take_damage(70)
assert h.hp == 0 and not h.is_alive()
h.heal(30)
assert h.hp == 30 and h.is_alive()
h.heal(500)
assert h.hp == 100
c1 = Character("Raju")
c1.take_damage(40)
assert c1.hp == 60 and isinstance(w, Character) and isinstance(h, Character)
assert "take_damage" in Warrior.__dict__ and "take_damage" not in Healer.__dict__`, solution: 'class Character:\n    def __init__(self, name, hp=100):\n        self.name = name\n        self.hp = hp\n\n    def take_damage(self, n):\n        self.hp = max(0, self.hp - n)\n\n    def is_alive(self):\n        return self.hp > 0\n\n\nclass Warrior(Character):\n    def take_damage(self, n):\n        super().take_damage(n // 2)\n\n\nclass Healer(Character):\n    def heal(self, n):\n        self.hp = min(100, self.hp + n)' } },
  ],
};
