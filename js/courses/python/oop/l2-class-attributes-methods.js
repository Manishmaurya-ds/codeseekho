// Python › Classes and objects › 2. Class attributes, classmethod, staticmethod, encapsulation, properties. Original lesson for CodeSeekho.
const c = String.raw;

export default {
  id: 'class-attributes-methods',
  title: { en: 'Class attributes, class and static methods, and properties', hi: 'Class attributes, class aur static methods, aur properties' },
  blocks: [
    { en: `In the last lesson every piece of data belonged to **one object**. This lesson covers the other tools that classes give you:

| Tool | What it is | Typical use |
|---|---|---|
| **class attribute** | a variable defined in the class body, shared by all objects | constants, settings, counters |
| **instance method** (\`self\`) | works on one object | almost all methods |
| **\`@classmethod\`** (\`cls\`) | works on the class itself | **alternative constructors** like \`from_csv\` |
| **\`@staticmethod\`** | a plain function kept inside the class | helpers that need no object |
| **\`_name\`, \`__name\`** | "internal" attributes | hiding details from other code |
| **\`@property\`** | a method that looks like an attribute | computed values, validation |

You've already used many of these without knowing: \`date.fromisoformat("2025-08-15")\`, \`dict.fromkeys(...)\` and pandas' \`pd.DataFrame.from_dict(...)\` are **class methods**; \`df.shape\` and \`df.columns\` are **properties**.`,
      hi: `Pichhle lesson mein har data **ek object** ka tha. Is lesson mein classes ke baaki tools hain:

| Tool | Kya hai | Aam use |
|---|---|---|
| **class attribute** | class body mein likha variable, sab objects mein saanjha | constants, settings, counters |
| **instance method** (\`self\`) | ek object par kaam karta hai | lagbhag saare methods |
| **\`@classmethod\`** (\`cls\`) | class par khud kaam karta hai | \`from_csv\` jaise **alternative constructors** |
| **\`@staticmethod\`** | class ke andar rakha saada function | helpers jinhe object nahi chahiye |
| **\`_name\`, \`__name\`** | "andar ke" attributes | details doosre code se chhupana |
| **\`@property\`** | attribute jaisa dikhne wala method | calculated values, validation |

Inme se kai tum bina jaane use kar chuke ho: \`date.fromisoformat("2025-08-15")\`, \`dict.fromkeys(...)\` aur pandas ka \`pd.DataFrame.from_dict(...)\` **class methods** hain; \`df.shape\` aur \`df.columns\` **properties** hain.` },

    { h: { en: 'Class attributes vs instance attributes', hi: 'Class attributes vs instance attributes' } },
    { title: { en: 'Shared data and a counter', hi: 'Saanjha data aur counter' },
      code: c`class Student:
    school = "Govt Inter College"
    count = 0

    def __init__(self, name):
        self.name = name
        Student.count += 1


a = Student("Asha")
b = Student("Ravi")
print(a.school, "|", Student.school)
print(Student.count)

Student.school = "Kendriya Vidyalaya"
print(a.school, "|", b.school)

a.school = "DPS"
print(a.school, "|", b.school, "|", Student.school)
print(vars(a), vars(b))` },
    { how: { en: `- **Lines 2–3** variables in the class body are **class attributes**: stored once, on the class, shared by every object.
- **Line 7** we update the counter through the **class name** (\`Student.count\`), so the shared value changes.
- **Line 12** reading \`a.school\`: Python first looks in the object; not found, so it looks in the class → Govt Inter College | Govt Inter College.
- **Line 13** → 2.
- **Lines 15–16** changing the class attribute is seen by **all** objects → Kendriya Vidyalaya | Kendriya Vidyalaya.
- **Line 18** careful: assigning through an object **creates a new instance attribute** on that object only. It hides (shadows) the class one.
- **Lines 19–20** → DPS | Kendriya Vidyalaya | Kendriya Vidyalaya, and vars shows {'name': 'Asha', 'school': 'DPS'} {'name': 'Ravi'}.`,
      hi: `- **Line 2–3** class body ke variables **class attributes** hain: class par ek hi baar rakhe jaate hain, har object mein saanjhe.
- **Line 7** counter **class ke naam** (\`Student.count\`) se badhate hain, isliye saanjhi value badalti hai.
- **Line 12** \`a.school\` padhna: Python pehle object mein dhoondhta hai; nahi mila to class mein → Govt Inter College | Govt Inter College.
- **Line 13** → 2.
- **Line 15–16** class attribute badalna **sab** objects ko dikhta hai → Kendriya Vidyalaya | Kendriya Vidyalaya.
- **Line 18** dhyaan do: object ke zariye assign karne se sirf us object par **naya instance attribute** banta hai. Ye class wale ko chhupa (shadow) deta hai.
- **Line 19–20** → DPS | Kendriya Vidyalaya | Kendriya Vidyalaya, aur vars dikhata hai {'name': 'Asha', 'school': 'DPS'} {'name': 'Ravi'}.` } },
    { title: { en: 'The shared-list trap', hi: 'Saanjhi list ka jaal' },
      code: c`class Team:
    members = []                 # one list for ALL teams!

    def add(self, name):
        self.members.append(name)


red = Team()
blue = Team()
red.add("Asha")
blue.add("Ravi")
print(red.members, blue.members, red.members is blue.members)


class FixedTeam:
    def __init__(self):
        self.members = []        # a new list for each team

    def add(self, name):
        self.members.append(name)


red = FixedTeam()
blue = FixedTeam()
red.add("Asha")
blue.add("Ravi")
print(red.members, blue.members)` },
    { how: { en: `- **Line 2** a **mutable** class attribute (list, dict, set) is one object shared by every team.
- **Line 5** \`append\` changes that shared list (it doesn't assign, so no instance attribute is created).
- **Line 12** → ['Asha', 'Ravi'] ['Asha', 'Ravi'] True. A classic bug!
- **Line 17** the fix: create mutable data in \`__init__\`, so each object gets its own → ['Asha'] ['Ravi'].

Rule of thumb: class attributes for **constants and shared counters**, \`__init__\` for **everything that belongs to one object**.`,
      hi: `- **Line 2** **mutable** class attribute (list, dict, set) ek hi object hai jo har team mein saanjha hai.
- **Line 5** \`append\` usi saanjhi list ko badalta hai (assign nahi karta, isliye instance attribute nahi banta).
- **Line 12** → ['Asha', 'Ravi'] ['Asha', 'Ravi'] True. Mashhoor bug!
- **Line 17** fix: mutable data \`__init__\` mein banao, taaki har object ko apna mile → ['Asha'] ['Ravi'].

Seedha niyam: class attributes **constants aur saanjhe counters** ke liye, \`__init__\` **har us cheez ke liye jo ek object ki hai**.` } },

    { h: { en: '@classmethod: alternative constructors', hi: '@classmethod: alternative constructors' } },
    { title: { en: 'Creating objects from text and dicts', hi: 'Text aur dicts se objects banana' },
      code: c`class Student:
    def __init__(self, name, marks):
        self.name = name
        self.marks = marks

    @classmethod
    def from_csv(cls, line):
        name, marks = line.split(",")
        return cls(name.strip(), int(marks))

    @classmethod
    def from_dict(cls, data):
        return cls(data["name"], data["marks"])

    def __repr__(self):
        return f"Student({self.name!r}, {self.marks})"


rows = ["Asha, 92", "Ravi,78"]
print([Student.from_csv(r) for r in rows])
print(Student.from_dict({"name": "Meera", "marks": 88}))

from datetime import date
print(date.fromisoformat("2025-08-15"), dict.fromkeys("ab", 0), int.from_bytes(b"\x01\x00", "big"))` },
    { how: { en: `- **Line 6** \`@classmethod\` is a **decorator** (a label above a function that changes how it works; you'll learn to write your own later). It makes the method receive the **class** as its first argument, named \`cls\` by convention.
- **Lines 7–9** split the text, clean it, then \`cls(...)\` calls the normal constructor. Using \`cls\` instead of \`Student\` means child classes (next lesson) get objects of **their own** type.
- **Line 20** call it on the class: \`Student.from_csv(...)\` → [Student('Asha', 92), Student('Ravi', 78)]. \`!r\` in the f-string uses repr, so the name shows with quotes.
- **Line 21** → Student('Meera', 88).
- **Line 24** the standard library uses the same pattern: \`date.fromisoformat\`, \`dict.fromkeys\`, \`int.from_bytes\` → 2025-08-15 {'a': 0, 'b': 0} 256.

Python has only **one** \`__init__\` per class, so class methods are how you offer several ways to build an object.`,
      hi: `- **Line 6** \`@classmethod\` ek **decorator** hai (function ke upar laga label jo uska kaam badalta hai; apne decorators baad mein likhna seekhoge). Isse method ko pehla argument **class** milti hai, riwaaz se naam \`cls\`.
- **Line 7–9** text todo, saaf karo, phir \`cls(...)\` normal constructor bulata hai. \`Student\` ki jagah \`cls\` use karne se child classes (agla lesson) ko **apne** type ke objects milte hain.
- **Line 20** class par bulao: \`Student.from_csv(...)\` → [Student('Asha', 92), Student('Ravi', 78)]. f-string mein \`!r\` repr use karta hai, isliye naam quotes ke saath dikhta hai.
- **Line 21** → Student('Meera', 88).
- **Line 24** standard library bhi yahi pattern use karti hai: \`date.fromisoformat\`, \`dict.fromkeys\`, \`int.from_bytes\` → 2025-08-15 {'a': 0, 'b': 0} 256.

Python mein har class ka **ek hi** \`__init__\` hota hai, isliye object banane ke kai tareeke dene ke liye class methods use hote hain.` } },

    { h: { en: '@staticmethod: helpers that need no object', hi: '@staticmethod: helpers jinhe object nahi chahiye' } },
    { title: { en: 'A validator class', hi: 'Validator class' },
      code: c`class Validator:
    MOBILE_START = "6789"

    @staticmethod
    def is_pin(s):
        return len(s) == 6 and s.isdigit() and s[0] != "0"

    @classmethod
    def is_mobile(cls, s):
        return len(s) == 10 and s.isdigit() and s[0] in cls.MOBILE_START


print(Validator.is_pin("221005"), Validator.is_pin("012345"))
print(Validator.is_mobile("9876543210"), Validator.is_mobile("5876543210"))
v = Validator()
print(v.is_pin("110001"))` },
    { how: { en: `- **Lines 4–6** a \`@staticmethod\` gets **no** automatic first argument: neither \`self\` nor \`cls\`. It's an ordinary function that lives in the class because it belongs with it logically.
- **Lines 8–10** this check needs a class attribute, so it's a class method and reads \`cls.MOBILE_START\`.
- **Lines 13–16** both can be called on the class or on an object → True False / True False / True.

| Kind | First parameter | Can read object data? | Can read class data? |
|---|---|---|---|
| instance method | \`self\` | yes | yes (\`self.X\` or \`type(self).X\`) |
| \`@classmethod\` | \`cls\` | no | yes |
| \`@staticmethod\` | none | no | only by writing the class name |`,
      hi: `- **Line 4–6** \`@staticmethod\` ko **koi** apne aap wala pehla argument nahi milta: na \`self\` na \`cls\`. Ye saada function hai jo class mein isliye hai kyunki logically usi ka hai.
- **Line 8–10** is check ko class attribute chahiye, isliye ye class method hai aur \`cls.MOBILE_START\` padhta hai.
- **Line 13–16** dono class ya object par bulaye ja sakte hain → True False / True False / True.

| Prakaar | Pehla parameter | Object data padh sakta? | Class data padh sakta? |
|---|---|---|---|
| instance method | \`self\` | haan | haan (\`self.X\` ya \`type(self).X\`) |
| \`@classmethod\` | \`cls\` | nahi | haan |
| \`@staticmethod\` | koi nahi | nahi | sirf class naam likh kar |` } },

    { h: { en: 'Encapsulation: _internal and __private names', hi: 'Encapsulation: _internal aur __private naam' } },
    { title: { en: 'Hiding details', hi: 'Details chhupana' },
      code: c`class Account:
    def __init__(self, owner, pin):
        self.owner = owner
        self._balance = 0
        self.__pin = pin

    def check_pin(self, pin):
        return pin == self.__pin

    def deposit(self, amount):
        self._balance += amount


acc = Account("Asha", "4321")
acc.deposit(100)
print(acc._balance, acc.check_pin("4321"), acc.check_pin("0000"))
print(hasattr(acc, "__pin"), "_Account__pin" in vars(acc))
try:
    print(acc.__pin)
except AttributeError as e:
    print("AttributeError")` },
    { how: { en: `- **Line 4** one leading underscore means "**internal, please don't use from outside**". It's only a convention; Python doesn't stop you. Tools and teammates respect it.
- **Line 5** two leading underscores trigger **name mangling**: inside the class Python renames \`__pin\` to \`_Account__pin\`. This avoids accidental clashes with child classes.
- **Line 16** → 100 True False.
- **Line 17** → False True: the attribute really is stored as \`_Account__pin\`.
- **Lines 18–21** \`acc.__pin\` from outside fails → AttributeError.

Python has no truly private data (the community saying is "we're all consenting adults"). Use \`_name\` for internals, and keep \`__name\` for the rare case of avoiding name clashes in inheritance.`,
      hi: `- **Line 4** ek underscore aage matlab "**andar ka hai, bahar se use mat karo**". Sirf riwaaz hai; Python roakta nahi. Tools aur saathi ise maante hain.
- **Line 5** do underscores aage **name mangling** chalu karte hain: class ke andar Python \`__pin\` ka naam \`_Account__pin\` kar deta hai. Isse child classes ke saath galti se naam takraana bachta hai.
- **Line 16** → 100 True False.
- **Line 17** → False True: attribute sach mein \`_Account__pin\` naam se rakha hai.
- **Line 18–21** bahar se \`acc.__pin\` fail hota hai → AttributeError.

Python mein sach mein private data nahi hota (community kehti hai "hum sab samajhdaar log hain"). Andar ki cheezon ke liye \`_name\` use karo, aur \`__name\` sirf inheritance mein naam takraav se bachne ke kam aane wale case ke liye.` } },

    { h: { en: '@property: methods that look like attributes', hi: '@property: attribute jaise dikhne wale methods' } },
    { title: { en: 'Computed attributes', hi: 'Calculated attributes' },
      code: c`class Rectangle:
    def __init__(self, width, height):
        self.width = width
        self.height = height

    @property
    def area(self):
        return self.width * self.height

    @property
    def is_square(self):
        return self.width == self.height


r = Rectangle(3, 4)
print(r.area, r.is_square)
r.width = 4
print(r.area, r.is_square)
try:
    r.area = 100
except AttributeError:
    print("area is read-only")` },
    { how: { en: `- **Lines 6–8** \`@property\` turns a method into something you read **without brackets**: \`r.area\`, not \`r.area()\`.
- **Line 16** → 12 False.
- **Lines 17–18** the value is computed fresh every time, so it can never be out of date → 16 True. (If \`area\` were a normal attribute set in \`__init__\`, it would still say 12.)
- **Lines 19–22** a property with no setter is **read-only** → area is read-only.`,
      hi: `- **Line 6–8** \`@property\` method ko aisi cheez bana deta hai jise **bina brackets** padhte ho: \`r.area\`, \`r.area()\` nahi.
- **Line 16** → 12 False.
- **Line 17–18** value har baar nayi calculate hoti hai, isliye kabhi purani nahi hoti → 16 True. (Agar \`area\` \`__init__\` mein set kiya normal attribute hota to ab bhi 12 kehta.)
- **Line 19–22** bina setter wali property **read-only** hai → area is read-only.` } },
    { title: { en: 'A setter that validates', hi: 'Setter jo validate kare' },
      code: c`class Person:
    def __init__(self, name, age):
        self.name = name
        self.age = age

    @property
    def age(self):
        return self._age

    @age.setter
    def age(self, value):
        if not isinstance(value, int) or not 0 <= value <= 150:
            raise ValueError("age must be a whole number from 0 to 150")
        self._age = value


p = Person("Ravi", 20)
p.age += 1
print(p.age)
for bad in [-5, 200, "21"]:
    try:
        p.age = bad
    except ValueError as e:
        print(bad, "->", e)
print(p.age, vars(p))` },
    { how: { en: `- **Lines 6–8** the **getter**: reading \`p.age\` returns the hidden \`_age\`.
- **Lines 10–14** \`@age.setter\` defines what happens on \`p.age = value\`: check, then store in \`_age\`.
- **Line 4** even \`__init__\` goes through the setter, so an object can **never** be created with a bad age.
- **Line 18** \`p.age += 1\` reads (getter) then writes (setter) → 21.
- **Lines 20–24** all three bad values are rejected with the same message.
- **Line 25** → 21 {'name': 'Ravi', '_age': 21}.

The big win: you can start with a plain attribute and later turn it into a property **without changing any code that uses it**. That's why Python programmers don't write \`get_age()\`/\`set_age()\` methods.`,
      hi: `- **Line 6–8** **getter**: \`p.age\` padhne par chhupa \`_age\` milta hai.
- **Line 10–14** \`@age.setter\` batata hai \`p.age = value\` par kya ho: check karo, phir \`_age\` mein rakho.
- **Line 4** \`__init__\` bhi setter se guzarta hai, isliye galat age ke saath object **kabhi** nahi ban sakta.
- **Line 18** \`p.age += 1\` padhta hai (getter) phir likhta hai (setter) → 21.
- **Line 20–24** teeno galat values ek hi message ke saath rokti hain.
- **Line 25** → 21 {'name': 'Ravi', '_age': 21}.

Bada fayda: shuru mein saada attribute rakh sakte ho aur baad mein use property bana sakte ho, **use karne wale kisi code ko badle bina**. Isiliye Python programmers \`get_age()\`/\`set_age()\` methods nahi likhte.` } },
    { warn: { en: `Inside the getter/setter, store the value under a **different** name (\`self._age\`). Writing \`self.age = value\` inside the setter would call the setter again, forever, until Python stops with \`RecursionError\`.`,
      hi: `Getter/setter ke andar value **alag** naam (\`self._age\`) se rakho. Setter ke andar \`self.age = value\` likhoge to setter khud ko baar-baar bulayega, jab tak Python \`RecursionError\` se ruk na jaaye.` } },

    { h: { en: 'Practice: quick check', hi: 'Practice: jaldi check' } },
    { quiz: [
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'class A:\n    n = 0\n    def __init__(self):\n        A.n += 1\n\nA(); A(); A()\nprint(A.n)', answer: '3', out: true, why: { en: 'A shared class counter.', hi: 'Saanjha class counter.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'class A:\n    x = 1\n\na = A()\nb = A()\na.x = 5\nprint(a.x, b.x, A.x)', answer: '5 1 1', out: true, why: { en: 'Assigning through a creates an instance attribute on a only.', hi: 'a se assign karne par sirf a par instance attribute banta hai.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'class Bag:\n    items = []\n    def put(self, x):\n        self.items.append(x)\n\nb1 = Bag()\nb2 = Bag()\nb1.put(1)\nb2.put(2)\nprint(b1.items)', answer: '[1, 2]', out: true, why: { en: 'The class-level list is shared.', hi: 'Class level ki list saanjhi hai.' } },
      { q: { en: 'What is the first parameter of a @classmethod?', hi: '@classmethod ka pehla parameter kya hota hai?' }, options: [{ en: 'The object (self)', hi: 'Object (self)' }, { en: 'The class (cls)', hi: 'Class (cls)' }, { en: 'Nothing', hi: 'Kuch nahi' }], answer: 1, why: { en: 'Class methods receive the class.', hi: 'Class methods ko class milti hai.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'class Sq:\n    def __init__(self, s):\n        self.s = s\n    @property\n    def area(self):\n        return self.s * self.s\n\nq = Sq(3)\nq.s = 5\nprint(q.area)', answer: '25', out: true, why: { en: 'A property is computed each time it is read.', hi: 'Property har baar padhne par calculate hoti hai.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'class P:\n    def __init__(self):\n        self.__x = 1\n\np = P()\nprint(list(vars(p)))', answer: "['_P__x']", out: true, why: { en: 'Name mangling renames __x to _P__x.', hi: 'Name mangling __x ko _P__x kar deta hai.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'class M:\n    @staticmethod\n    def double(x):\n        return 2 * x\n\nprint(M.double(4), M().double(5))', answer: '8 10', out: true, why: { en: 'Static methods work from the class or an object.', hi: 'Static methods class ya object dono se chalte hain.' } },
      { q: { en: 'Which statements are true?', hi: 'Kaunsi baatein sahi hain?' }, options: [{ en: 'A property without a setter is read-only', hi: 'Bina setter wali property read-only hoti hai' }, { en: '_name makes an attribute truly private', hi: '_name attribute ko sach mein private bana deta hai' }, { en: 'Class methods are often used as alternative constructors', hi: 'Class methods aksar alternative constructors ki tarah use hote hain' }, { en: 'Mutable data for each object belongs in __init__', hi: 'Har object ka mutable data __init__ mein hona chahiye' }], answer: [0, 2, 3], why: { en: 'A single underscore is only a convention.', hi: 'Ek underscore sirf riwaaz hai.' } },
    ] },

    { h: { en: 'Practice: write the code', hi: 'Practice: code likho' } },
    { exercise: { task: { en: 'Write `Dog(name)` with a class attribute `species = "Canis familiaris"` and a class attribute `count` that goes up by 1 every time a dog is created.', hi: '`Dog(name)` likho jisme class attribute `species = "Canis familiaris"` ho aur class attribute `count` jo har dog banne par 1 badhe.' }, starter: 'class Dog:\n    pass\n',
      test: c`before = Dog.count
a = Dog("Tommy")
b = Dog("Sheru")
assert Dog.count == before + 2, "count should go up by 1 per dog"
assert a.name == "Tommy" and a.species == b.species == Dog.species == "Canis familiaris"
assert "count" not in vars(a), "Update the counter on the class (Dog.count), not on self"`, solution: 'class Dog:\n    species = "Canis familiaris"\n    count = 0\n\n    def __init__(self, name):\n        self.name = name\n        Dog.count += 1' } },
    { exercise: { task: { en: 'Fix the bug: every `Playlist` currently shares one list of songs. Make each playlist keep its own songs, without changing how `add` and `songs` are used.', hi: 'Bug theek karo: abhi har `Playlist` gaano ki ek hi list share karti hai. Har playlist ke apne gaane hon, `add` aur `songs` ke use ko badle bina.' }, starter: 'class Playlist:\n    songs = []\n\n    def add(self, song):\n        self.songs.append(song)\n',
      test: c`a = Playlist()
b = Playlist()
a.add("Kesariya")
b.add("Tum Hi Ho")
b.add("Raabta")
assert a.songs == ["Kesariya"], f"a.songs is {a.songs}; each playlist needs its own list"
assert b.songs == ["Tum Hi Ho", "Raabta"]`, solution: 'class Playlist:\n    def __init__(self):\n        self.songs = []\n\n    def add(self, song):\n        self.songs.append(song)' } },
    { exercise: { task: { en: 'Add a class method `from_csv(line)` to `Student` that turns text like `"Asha, 92"` into `Student("Asha", 92)` (strip spaces, marks as int).', hi: '`Student` mein class method `from_csv(line)` jodo jo `"Asha, 92"` jaise text ko `Student("Asha", 92)` bana de (spaces hatao, marks int).' }, starter: 'class Student:\n    def __init__(self, name, marks):\n        self.name = name\n        self.marks = marks\n',
      test: c`s = Student.from_csv("Asha, 92")
assert isinstance(s, Student) and s.name == "Asha" and s.marks == 92, "from_csv('Asha, 92') is wrong"
t = Student.from_csv("  Ravi Kumar ,78 ")
assert (t.name, t.marks) == ("Ravi Kumar", 78)
assert isinstance(Student.__dict__["from_csv"], classmethod), "Use @classmethod"`, solution: 'class Student:\n    def __init__(self, name, marks):\n        self.name = name\n        self.marks = marks\n\n    @classmethod\n    def from_csv(cls, line):\n        name, marks = line.split(",")\n        return cls(name.strip(), int(marks))' } },
    { exercise: { task: { en: 'Write `Duration(h, m, s)` with a class method `from_seconds(total)`, a method `to_seconds()` and `__str__` returning `HH:MM:SS`.', hi: '`Duration(h, m, s)` likho jisme class method `from_seconds(total)`, method `to_seconds()` aur `HH:MM:SS` lautane wala `__str__` ho.' }, starter: 'class Duration:\n    pass\n',
      test: c`d = Duration.from_seconds(3725)
assert (d.h, d.m, d.s) == (1, 2, 5), "3725 seconds is 1 h 2 m 5 s"
assert str(d) == "01:02:05", f"Got {str(d)!r}"
assert d.to_seconds() == 3725
assert str(Duration.from_seconds(59)) == "00:00:59"
assert Duration(2, 0, 0).to_seconds() == 7200`, solution: 'class Duration:\n    def __init__(self, h, m, s):\n        self.h = h\n        self.m = m\n        self.s = s\n\n    @classmethod\n    def from_seconds(cls, total):\n        h, rest = divmod(total, 3600)\n        m, s = divmod(rest, 60)\n        return cls(h, m, s)\n\n    def to_seconds(self):\n        return self.h * 3600 + self.m * 60 + self.s\n\n    def __str__(self):\n        return f"{self.h:02d}:{self.m:02d}:{self.s:02d}"' } },
    { exercise: { task: { en: 'Write `Temperature(celsius)` with a class method `from_fahrenheit(f)` that returns a `Temperature` (celsius rounded to 2 decimals) and a property `fahrenheit`.', hi: '`Temperature(celsius)` likho jisme class method `from_fahrenheit(f)` ho jo `Temperature` lautaye (celsius 2 decimal tak round) aur property `fahrenheit` ho.' }, starter: 'class Temperature:\n    pass\n',
      test: c`t = Temperature.from_fahrenheit(98.6)
assert isinstance(t, Temperature) and t.celsius == 37.0, f"98.6 F should be 37.0 C, got {getattr(t, 'celsius', None)}"
assert Temperature.from_fahrenheit(32).celsius == 0
assert Temperature(100).fahrenheit == 212
assert isinstance(Temperature.__dict__["fahrenheit"], property), "fahrenheit should be a property"`, solution: 'class Temperature:\n    def __init__(self, celsius):\n        self.celsius = celsius\n\n    @classmethod\n    def from_fahrenheit(cls, f):\n        return cls(round((f - 32) * 5 / 9, 2))\n\n    @property\n    def fahrenheit(self):\n        return self.celsius * 9 / 5 + 32' } },
    { exercise: { task: { en: 'Write a class `MathUtils` with static methods `is_prime(n)` and `gcd(a, b)` (Euclid\'s method; don\'t use the math module).', hi: 'Class `MathUtils` likho jisme static methods `is_prime(n)` aur `gcd(a, b)` (Euclid ka tareeka; math module mat use karo) hon.' }, starter: 'class MathUtils:\n    pass\n',
      test: c`import linecache
assert "math" not in "".join(linecache.getlines("main.py")).replace("MathUtils", ""), "Don't use the math module"
primes = [n for n in range(30) if MathUtils.is_prime(n)]
assert primes == [2, 3, 5, 7, 11, 13, 17, 19, 23, 29], f"Got {primes}"
assert MathUtils.gcd(48, 18) == 6 and MathUtils.gcd(17, 5) == 1 and MathUtils.gcd(10, 0) == 10
assert isinstance(MathUtils.__dict__["gcd"], staticmethod), "Use @staticmethod"`, solution: 'class MathUtils:\n    @staticmethod\n    def is_prime(n):\n        if n < 2:\n            return False\n        d = 2\n        while d * d <= n:\n            if n % d == 0:\n                return False\n            d += 1\n        return True\n\n    @staticmethod\n    def gcd(a, b):\n        while b:\n            a, b = b, a % b\n        return a' } },
    { exercise: { task: { en: 'Write `Pizza(size, toppings)` with class attribute `PRICES = {"S": 199, "M": 349, "L": 499}` and `TOPPING = 40`. Add `price()` (base price + 40 per topping) and a class method `margherita(size)` that makes a pizza with toppings `["cheese"]`.', hi: '`Pizza(size, toppings)` likho jisme class attribute `PRICES = {"S": 199, "M": 349, "L": 499}` aur `TOPPING = 40` hon. `price()` (base price + har topping ke 40) aur class method `margherita(size)` jodo jo toppings `["cheese"]` wala pizza banaye.' }, starter: 'class Pizza:\n    pass\n',
      test: c`p = Pizza("M", ["onion", "corn"])
assert p.price() == 429, "M with 2 toppings = 349 + 80"
m = Pizza.margherita("L")
assert isinstance(m, Pizza) and m.toppings == ["cheese"] and m.price() == 539
Pizza.TOPPING = 50
assert Pizza("S", ["a"]).price() == 249, "price() should read the class attribute TOPPING"
Pizza.TOPPING = 40`, solution: 'class Pizza:\n    PRICES = {"S": 199, "M": 349, "L": 499}\n    TOPPING = 40\n\n    def __init__(self, size, toppings):\n        self.size = size\n        self.toppings = toppings\n\n    def price(self):\n        return self.PRICES[self.size] + self.TOPPING * len(self.toppings)\n\n    @classmethod\n    def margherita(cls, size):\n        return cls(size, ["cheese"])' } },
    { exercise: { task: { en: 'Write `Circle(radius)` with a read-only property `area` and a property `diameter` that also has a **setter** (setting the diameter changes the radius).', hi: '`Circle(radius)` likho jisme read-only property `area` aur property `diameter` ho jiska **setter** bhi ho (diameter set karne se radius badle).' }, starter: 'import math\n\nclass Circle:\n    pass\n',
      test: c`import math
c1 = Circle(2)
assert abs(c1.area - math.pi * 4) < 1e-9 and c1.diameter == 4
c1.diameter = 10
assert c1.radius == 5, "Setting diameter to 10 should make radius 5"
assert abs(c1.area - math.pi * 25) < 1e-9
try:
    c1.area = 1
    raise AssertionError("area must be read-only")
except AttributeError:
    pass`, solution: 'import math\n\nclass Circle:\n    def __init__(self, radius):\n        self.radius = radius\n\n    @property\n    def area(self):\n        return math.pi * self.radius ** 2\n\n    @property\n    def diameter(self):\n        return 2 * self.radius\n\n    @diameter.setter\n    def diameter(self, value):\n        self.radius = value / 2' } },
    { exercise: { task: { en: 'Write `Person(name, age)` where `age` is a property whose setter raises `ValueError` unless the value is an `int` from 0 to 150. Creating a person with a bad age must also fail.', hi: '`Person(name, age)` likho jahan `age` property hai jiska setter `ValueError` de jab tak value 0 se 150 ka `int` na ho. Galat age ke saath person banana bhi fail ho.' }, starter: 'class Person:\n    pass\n',
      test: c`p = Person("Ravi", 20)
p.age += 1
assert p.age == 21
for bad in [-1, 151, "20", 20.5]:
    try:
        p.age = bad
        raise AssertionError(f"age = {bad!r} should raise ValueError")
    except ValueError:
        pass
assert p.age == 21
try:
    Person("X", 999)
    raise AssertionError("Person('X', 999) should raise ValueError")
except ValueError:
    pass`, solution: 'class Person:\n    def __init__(self, name, age):\n        self.name = name\n        self.age = age\n\n    @property\n    def age(self):\n        return self._age\n\n    @age.setter\n    def age(self, value):\n        if not isinstance(value, int) or not 0 <= value <= 150:\n            raise ValueError("age must be an int from 0 to 150")\n        self._age = value' } },
    { exercise: { task: { en: 'Write `Name(first, last)` with a read-only property `full_name` (`"First Last"`) and a property `initials` (`"F.L."`).', hi: '`Name(first, last)` likho jisme read-only property `full_name` (`"First Last"`) aur property `initials` (`"F.L."`) ho.' }, starter: 'class Name:\n    pass\n',
      test: c`n = Name("Manish", "Maurya")
assert n.full_name == "Manish Maurya" and n.initials == "M.M."
n.first = "Asha"
assert n.full_name == "Asha Maurya", "full_name must update when first changes"
try:
    n.full_name = "x"
    raise AssertionError("full_name must be read-only")
except AttributeError:
    pass`, solution: 'class Name:\n    def __init__(self, first, last):\n        self.first = first\n        self.last = last\n\n    @property\n    def full_name(self):\n        return f"{self.first} {self.last}"\n\n    @property\n    def initials(self):\n        return f"{self.first[0]}.{self.last[0]}."' } },
    { exercise: { task: { en: 'Write `Wallet(owner)` that keeps money in `_balance`, exposes a read-only property `balance`, and has `add(amount)` and `spend(amount)` (raise `ValueError` if amount <= 0 or not enough money).', hi: '`Wallet(owner)` likho jo paise `_balance` mein rakhe, read-only property `balance` de, aur `add(amount)` aur `spend(amount)` ho (amount <= 0 ya paise kam hon to `ValueError`).' }, starter: 'class Wallet:\n    pass\n',
      test: c`w = Wallet("Asha")
w.add(300)
w.spend(120)
assert w.balance == 180 and w._balance == 180
for bad in [lambda: w.spend(1000), lambda: w.add(0), lambda: w.spend(-3)]:
    try:
        bad()
        raise AssertionError("Invalid amounts must raise ValueError")
    except ValueError:
        pass
try:
    w.balance = 10 ** 6
    raise AssertionError("balance must be read-only")
except AttributeError:
    pass`, solution: 'class Wallet:\n    def __init__(self, owner):\n        self.owner = owner\n        self._balance = 0\n\n    @property\n    def balance(self):\n        return self._balance\n\n    def add(self, amount):\n        if amount <= 0:\n            raise ValueError("amount must be positive")\n        self._balance += amount\n\n    def spend(self, amount):\n        if amount <= 0 or amount > self._balance:\n            raise ValueError("invalid amount")\n        self._balance -= amount' } },
    { exercise: { task: { en: 'Write `Product(name, price)` with class attribute `tax_rate = 0.18`, a `price` property that rejects negative values with `ValueError`, and `price_with_tax()` rounded to 2 decimals. Changing `Product.tax_rate` must affect every product.', hi: '`Product(name, price)` likho jisme class attribute `tax_rate = 0.18`, negative values ko `ValueError` se rokne wali `price` property, aur 2 decimal tak round `price_with_tax()` ho. `Product.tax_rate` badalne se har product par asar pade.' }, starter: 'class Product:\n    pass\n',
      test: c`p = Product("Pen", 100)
q = Product("Bag", 999.99)
assert p.price_with_tax() == 118.0 and q.price_with_tax() == 1179.99
Product.tax_rate = 0.05
assert p.price_with_tax() == 105.0, "Use the class attribute tax_rate"
Product.tax_rate = 0.18
for bad in [lambda: Product("X", -1), lambda: setattr(p, "price", -5)]:
    try:
        bad()
        raise AssertionError("Negative price must raise ValueError")
    except ValueError:
        pass`, solution: 'class Product:\n    tax_rate = 0.18\n\n    def __init__(self, name, price):\n        self.name = name\n        self.price = price\n\n    @property\n    def price(self):\n        return self._price\n\n    @price.setter\n    def price(self, value):\n        if value < 0:\n            raise ValueError("price cannot be negative")\n        self._price = value\n\n    def price_with_tax(self):\n        return round(self.price * (1 + self.tax_rate), 2)' } },
    { exercise: { task: { en: 'Write `Ticket(passenger)` where each new ticket gets an automatic `id`: 1, 2, 3, … using a class attribute `next_id`.', hi: '`Ticket(passenger)` likho jahan har naye ticket ko class attribute `next_id` se apne aap `id` mile: 1, 2, 3, …' }, starter: 'class Ticket:\n    pass\n',
      test: c`start = Ticket.next_id
a = Ticket("Asha")
b = Ticket("Ravi")
assert a.id == start and b.id == start + 1, "ids should go up by 1"
assert Ticket.next_id == start + 2 and a.passenger == "Asha"`, solution: 'class Ticket:\n    next_id = 1\n\n    def __init__(self, passenger):\n        self.passenger = passenger\n        self.id = Ticket.next_id\n        Ticket.next_id += 1' } },
    { exercise: { task: { en: 'Write `Thermostat(celsius)` with a `fahrenheit` property that can be **read and set** (setting it updates `celsius`, rounded to 2 decimals).', hi: '`Thermostat(celsius)` likho jisme `fahrenheit` property **padhi aur set** dono ho sake (set karne par `celsius` 2 decimal tak round hokar badle).' }, starter: 'class Thermostat:\n    pass\n',
      test: c`t = Thermostat(25)
assert t.fahrenheit == 77
t.fahrenheit = 212
assert t.celsius == 100
t.fahrenheit = 100
assert t.celsius == 37.78, f"100 F should set celsius to 37.78, got {t.celsius}"`, solution: 'class Thermostat:\n    def __init__(self, celsius):\n        self.celsius = celsius\n\n    @property\n    def fahrenheit(self):\n        return self.celsius * 9 / 5 + 32\n\n    @fahrenheit.setter\n    def fahrenheit(self, value):\n        self.celsius = round((value - 32) * 5 / 9, 2)' } },
    { exercise: { task: { en: 'Write a class `Password` with a static method `strength(p)`. Count how many of these are true: length >= 8, has a digit, has an uppercase letter, has a symbol (not a letter or digit). Return `"weak"` for 0–1, `"medium"` for 2–3, `"strong"` for 4.', hi: 'Class `Password` likho jisme static method `strength(p)` ho. Gino inme se kitne sach hain: length >= 8, digit hai, uppercase letter hai, symbol hai (letter ya digit nahi). 0–1 par `"weak"`, 2–3 par `"medium"`, 4 par `"strong"` lautao.' }, starter: 'class Password:\n    pass\n',
      test: c`cases = {"abc": "weak", "abcdefgh": "weak", "abcdefg1": "medium", "Abcdefg1": "medium", "Abcdef1!": "strong", "A1!": "medium", "": "weak"}
for p, w in cases.items():
    assert Password.strength(p) == w, f"strength({p!r}) should be {w!r}"`, solution: 'class Password:\n    @staticmethod\n    def strength(p):\n        score = sum([\n            len(p) >= 8,\n            any(ch.isdigit() for ch in p),\n            any(ch.isupper() for ch in p),\n            any(not ch.isalnum() for ch in p),\n        ])\n        if score <= 1:\n            return "weak"\n        if score <= 3:\n            return "medium"\n        return "strong"' } },
    { exercise: { task: { en: 'Write `Config` with attribute `settings` (a dict), a class method `from_lines(lines)` that reads `key=value` lines (skip blank lines and lines starting with `#`, strip spaces), and `get(key, default=None)`.', hi: '`Config` likho jisme attribute `settings` (dict) ho, class method `from_lines(lines)` jo `key=value` lines padhe (khaali lines aur `#` se shuru lines chhodo, spaces hatao), aur `get(key, default=None)`.' }, starter: 'class Config:\n    pass\n',
      test: c`lines = ["# app settings", "theme = dark", "", "lang=hi", "  font_size = 16  "]
cfg = Config.from_lines(lines)
assert isinstance(cfg, Config)
assert cfg.settings == {"theme": "dark", "lang": "hi", "font_size": "16"}, f"Got {cfg.settings}"
assert cfg.get("lang") == "hi" and cfg.get("missing") is None and cfg.get("missing", 0) == 0`, solution: 'class Config:\n    def __init__(self, settings):\n        self.settings = settings\n\n    @classmethod\n    def from_lines(cls, lines):\n        settings = {}\n        for line in lines:\n            line = line.strip()\n            if not line or line.startswith("#"):\n                continue\n            key, value = line.split("=", 1)\n            settings[key.strip()] = value.strip()\n        return cls(settings)\n\n    def get(self, key, default=None):\n        return self.settings.get(key, default)' } },
  ],
};
