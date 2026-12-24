// DSA › Getting ready › Classes for data structures: objects, operators, iterators, inheritance. Original lesson for CodeSeekho.
import { c, p, h, tip, warn, ex, quiz, mcq, out, fn, cls, prog, lesson } from '../kit.js';

const withRun = (stub, sol, runner) => ({
  starter: `${stub.trim()}\n\n\n# test helper: leave this part as it is\n${runner.trim()}\n`,
  sol: `${sol.trim()}\n\n\n${runner.trim()}`,
});

// A small given base class used by several inheritance exercises.
const SERIES = c`class Series:
    """0, 1, 2, ... ; subclasses change how the next value is made by overriding _advance."""

    def __init__(self, start=0):
        self._current = start

    def _advance(self):
        self._current += 1

    def __next__(self):
        if self._current is None:
            raise StopIteration
        answer = self._current
        self._advance()
        return answer

    def __iter__(self):
        return self
`;

const KHATA = c`class Khata:
    """A shop's credit notebook page for one customer."""

    def __init__(self, name, limit, balance=0):
        self._name = name
        self._limit = limit
        self._balance = balance

    def balance(self):
        return self._balance

    def buy(self, amount):
        """Add amount if it stays within the limit. Return True or False."""
        if self._balance + amount > self._limit:
            return False
        self._balance += amount
        return True

    def pay(self, amount):
        self._balance -= amount
`;

export default lesson('classes-for-dsa', 'Classes for data structures: objects, operators, iterators and inheritance', 'Data structures ke liye classes: objects, operators, iterators aur inheritance',
  p(`From now on you won't only *use* lists and dicts, you'll **build** your own structures: stacks, queues, trees, heaps. In Python you build a new kind of thing with a **class**.

Picture a **cookie cutter** and cookies. The class is the cutter: it says what shape every cookie has. Each cookie you make is an **object** (or *instance*). All cookies have the same shape, but each has its own chocolate chips.

- **Attributes** are the data inside one object (\`self._balance\`).
- **Methods** are functions that work on that object (\`account.pay(50)\`).
- \`__init__\` runs when an object is created and fills in its first data.
- \`self\` is "the object this method was called on". In \`a.pay(50)\`, self is a.

Three ideas guide every good design:

1. **Abstraction**: say *what* a thing does, not *how*. "A stack lets you push and pop." That description is called an **abstract data type (ADT)**.
2. **Encapsulation**: hide the inner details. In Python a leading underscore (\`_balance\`) says "private, please don't touch from outside".
3. **Modularity**: split a program into small parts that can be tested alone.

And three goals: programs should be **robust** (survive bad input), **adaptable** (easy to change when needs change) and **reusable** (the same class works in many programs).`,
    `Ab se tum lists aur dicts sirf *use* nahi karoge, apne khud ke structures **banaoge**: stacks, queues, trees, heaps. Python mein nayi tarah ki cheez **class** se banti hai.

**Cookie cutter** aur cookies socho. Class cutter hai: wo batati hai har cookie ka shape kya hoga. Tum jo har cookie banaate ho wo ek **object** (ya *instance*) hai. Sab cookies ka shape same hai, lekin har ek ke apne chocolate chips hain.

- **Attributes** ek object ke andar ka data hain (\`self._balance\`).
- **Methods** wo functions hain jo us object par kaam karte hain (\`account.pay(50)\`).
- \`__init__\` object bante hi chalta hai aur uska pehla data bharta hai.
- \`self\` matlab "wo object jis par method bulaya gaya". \`a.pay(50)\` mein self a hai.

Teen ideas har acchi design ko raasta dikhate hain:

1. **Abstraction**: batao cheez *kya* karti hai, *kaise* nahi. "Stack push aur pop karne deta hai." Aise varnan ko **abstract data type (ADT)** kehte hain.
2. **Encapsulation**: andar ki details chhupao. Python mein aage ka underscore (\`_balance\`) kehta hai "private, bahar se mat chhuo".
3. **Modularity**: program ko chhote hisson mein baanto jo akele test ho saken.

Aur teen lakshya: program **robust** ho (galat input jhel le), **adaptable** ho (zaroorat badle to aasaani se badle) aur **reusable** ho (wahi class kai programs mein chale).`),

  h('Your first class', 'Tumhari pehli class'),
  ex('A shop credit notebook (khata)', 'Dukaan ka khata', c`class Khata:
    def __init__(self, name, limit):
        self._name = name            # data that belongs to this one customer
        self._limit = limit
        self._balance = 0            # how much the customer owes

    def balance(self):
        return self._balance

    def buy(self, amount):
        if self._balance + amount > self._limit:
            return False             # refuse: it would cross the limit
        self._balance += amount
        return True

    def pay(self, amount):
        self._balance -= amount

asha = Khata("Asha", 1000)
ravi = Khata("Ravi", 300)
print(asha.buy(800), ravi.buy(400))
asha.pay(500)
print(asha.balance(), ravi.balance())`,
    `- \`Khata("Asha", 1000)\` creates an object and calls \`__init__\` with self = the new object.
- \`asha\` and \`ravi\` share the methods, but each has its own \`_balance\`. Ravi's refused purchase does not touch Asha.
- \`buy\` protects the rule "never above the limit". Because outside code uses \`buy\` and \`pay\`, not \`_balance\`, the rule can't be broken by accident. That is encapsulation at work.`,
    `- \`Khata("Asha", 1000)\` object banata hai aur \`__init__\` bulata hai, jahan self = naya object.
- \`asha\` aur \`ravi\` ke methods same hain, par har ek ka apna \`_balance\` hai. Ravi ki mana hui khareed Asha ko nahi chhooti.
- \`buy\` niyam "limit se upar kabhi nahi" ko bachata hai. Bahar ka code \`_balance\` nahi, \`buy\` aur \`pay\` use karta hai, isliye niyam galti se nahi tootta. Yahi encapsulation hai.`),

  h('Special methods: making +, len() and [] work', 'Special methods: +, len() aur [] ko chalana'),
  p(`When you write \`a + b\`, Python actually calls \`a.__add__(b)\`. Methods with two underscores on both sides are **special methods**. Define them and your objects behave like built-in ones.

| You write | Python calls |
|---|---|
| \`len(x)\` | \`x.__len__()\` |
| \`x[i]\`, \`x[i] = v\` | \`x.__getitem__(i)\`, \`x.__setitem__(i, v)\` |
| \`v in x\` | \`x.__contains__(v)\` |
| \`a + b\`, \`a - b\`, \`-a\` | \`a.__add__(b)\`, \`a.__sub__(b)\`, \`a.__neg__()\` |
| \`a * 3\` and \`3 * a\` | \`a.__mul__(3)\` and \`a.__rmul__(3)\` |
| \`a == b\`, \`a < b\` | \`a.__eq__(b)\`, \`a.__lt__(b)\` |
| \`str(x)\`, \`print(x)\` | \`x.__str__()\` |
| \`for v in x\` | \`iter(x)\`, then \`next(...)\` again and again |

The "r" methods help when your object is on the **right**: for \`3 * a\` Python first asks the number 3, which doesn't know your class, and then tries \`a.__rmul__(3)\`.`,
    `Jab tum \`a + b\` likhte ho, Python asal mein \`a.__add__(b)\` bulata hai. Dono taraf do underscores wale methods **special methods** hain. Inhe banao aur tumhare objects built-in jaise chalte hain.

| Tum likhte ho | Python bulata hai |
|---|---|
| \`len(x)\` | \`x.__len__()\` |
| \`x[i]\`, \`x[i] = v\` | \`x.__getitem__(i)\`, \`x.__setitem__(i, v)\` |
| \`v in x\` | \`x.__contains__(v)\` |
| \`a + b\`, \`a - b\`, \`-a\` | \`a.__add__(b)\`, \`a.__sub__(b)\`, \`a.__neg__()\` |
| \`a * 3\` aur \`3 * a\` | \`a.__mul__(3)\` aur \`a.__rmul__(3)\` |
| \`a == b\`, \`a < b\` | \`a.__eq__(b)\`, \`a.__lt__(b)\` |
| \`str(x)\`, \`print(x)\` | \`x.__str__()\` |
| \`for v in x\` | \`iter(x)\`, phir baar-baar \`next(...)\` |

"r" methods tab madad karte hain jab tumhara object **right** mein ho: \`3 * a\` ke liye Python pehle number 3 se poochta hai, jo tumhari class ko nahi jaanta, phir \`a.__rmul__(3)\` try karta hai.`),
  ex('A little matrix-row class with +, [] and ==', '+, [] aur == wali chhoti row class', c`class Row:
    def __init__(self, values):
        self._v = list(values)          # our own copy, so outside changes can't reach it

    def __len__(self):
        return len(self._v)

    def __getitem__(self, i):
        return self._v[i]

    def __add__(self, other):
        if len(self) != len(other):
            raise ValueError("lengths must match")
        return Row(a + b for a, b in zip(self, other))

    def __eq__(self, other):
        return self._v == list(other)

    def __str__(self):
        return "<" + ", ".join(map(str, self._v)) + ">"

r = Row([1, 2, 3]) + [10, 20, 30]
print(r, len(r), r[0], r == Row([11, 22, 33]))
print(sum(r), [x * 2 for x in r])`,
    `- \`__add__\` returns a **new** Row; the two inputs stay as they were, just like 2 + 3 does not change 2.
- We only need \`len(other)\` and looping over \`other\`, so a plain list works on the right side too. Using what an object can *do* instead of checking its type is called **duck typing**.
- We never wrote \`__iter__\`, but looping works: with \`__len__\` and \`__getitem__\` Python can walk through indexes 0, 1, 2, … by itself.`,
    `- \`__add__\` **naya** Row deta hai; dono inputs waise hi rehte hain, jaise 2 + 3 se 2 nahi badalta.
- Hume sirf \`len(other)\` aur \`other\` par loop chahiye, isliye right mein saadi list bhi chalti hai. Type dekhne ki jagah object kya *kar sakta* hai use karna **duck typing** kehlata hai.
- Humne \`__iter__\` nahi likha, phir bhi loop chalta hai: \`__len__\` aur \`__getitem__\` se Python khud indexes 0, 1, 2, … par chal leta hai.`),

  h('Iterators: objects that remember where they are', 'Iterators: jo yaad rakhte hain kahan hain'),
  p(`An **iterator** is an object with a \`__next__\` method: each call returns the next value and moves forward, and when nothing is left it raises \`StopIteration\`. A \`for\` loop is just: get an iterator, call \`next\` again and again, stop at StopIteration.

A bookmark is a good picture: the book (the list) stays the same, and the bookmark (the iterator) remembers your page. Two readers can use two bookmarks in one book.`,
    `**Iterator** wo object hai jisme \`__next__\` method hai: har call agli value deta hai aur aage badhta hai, aur kuch na bache to \`StopIteration\` deta hai. \`for\` loop bas itna hai: iterator lo, baar-baar \`next\` bulao, StopIteration par ruko.

Bookmark acchi tasveer hai: kitaab (list) waisi hi rehti hai, aur bookmark (iterator) tumhara page yaad rakhta hai. Do log ek hi kitaab mein do bookmarks rakh sakte hain.`),

  h('Inheritance: building on an existing class', 'Inheritance: bani hui class par aage banana'),
  p(`A **subclass** starts with everything its **base class** has, and then adds or changes things. \`class Bus(Vehicle)\` means "a Bus is a Vehicle, with extras".

- **Override**: write a method with the same name to replace the inherited one.
- **super()**: call the base class version, so you don't repeat its code.
- **Dynamic dispatch**: when you call a method, Python looks in the object's own class first, then its base class, and so on upwards. The first one found is used.
- **Abstract base class**: a class that only describes what subclasses must provide. With the \`abc\` module, Python refuses to create an object until every \`@abstractmethod\` is written. This is how you write down an ADT in code.
- **Template method**: the base class writes the general steps and leaves one step for subclasses. The example below does exactly that.`,
    `**Subclass** apni **base class** ki har cheez ke saath shuru hoti hai, phir kuch jodti ya badalti hai. \`class Bus(Vehicle)\` matlab "Bus ek Vehicle hai, kuch extra ke saath".

- **Override**: same naam ka method likh kar inherited wale ko badlo.
- **super()**: base class ka version bulao, taaki uska code dohraana na pade.
- **Dynamic dispatch**: method bulaane par Python pehle object ki apni class mein dekhta hai, phir uski base class mein, aur upar. Jo pehle mile wahi chalta hai.
- **Abstract base class**: aisi class jo sirf batati hai subclasses ko kya dena hi hoga. \`abc\` module ke saath Python tab tak object nahi banne deta jab tak har \`@abstractmethod\` likha na ho. Code mein ADT aise hi likhte hain.
- **Template method**: base class aam steps likhti hai aur ek step subclasses ke liye chhod deti hai. Neeche ka example bilkul yahi karta hai.`),
  ex('One base class, many number series', 'Ek base class, kai number series', c`class Series:
    def __init__(self, start=0):
        self._current = start

    def _advance(self):                 # the one step subclasses may change
        self._current += 1

    def __next__(self):
        answer = self._current
        self._advance()
        return answer

    def __iter__(self):
        return self

class StepSeries(Series):
    def __init__(self, step, start=0):
        super().__init__(start)         # let the base class store the start
        self._step = step

    def _advance(self):
        self._current += self._step

class TimesSeries(Series):
    def __init__(self, factor, start=1):
        super().__init__(start)
        self._factor = factor

    def _advance(self):
        self._current *= self._factor

for s in (Series(), StepSeries(4, 10), TimesSeries(3)):
    print(type(s).__name__, [next(s) for _ in range(5)])`,
    `- \`__next__\` is written once, in the base class. It calls \`self._advance()\`, and dynamic dispatch picks the version of the actual object. That is the template method pattern.
- \`super().__init__(start)\` reuses the base constructor. If you forget it, \`_current\` never exists.
- Each new series needs only a few lines, because everything common is inherited.`,
    `- \`__next__\` sirf ek baar likha hai, base class mein. Wo \`self._advance()\` bulata hai, aur dynamic dispatch asli object ka version chunta hai. Yahi template method pattern hai.
- \`super().__init__(start)\` base constructor dobara use karta hai. Bhool gaye to \`_current\` banega hi nahi.
- Har nayi series ko kuch hi lines chahiye, kyunki saanjhi cheezein inherit hoti hain.`),

  h('Shallow copy and deep copy', 'Shallow copy aur deep copy'),
  ex('Copying a list of lists', 'Lists ki list copy karna', c`import copy

board = [["X", "."], [".", "O"]]
same = board                    # no copy at all
shallow = list(board)           # new outer list, same inner lists
deep = copy.deepcopy(board)     # everything new

board[0][0] = "#"               # change inside an inner list
board.append(["new", "row"])    # change the outer list
print(same)
print(shallow)
print(deep)`,
    `- \`same\` is another name: it shows every change.
- \`shallow\` has its own outer list, so the new row is missing, but the inner lists are shared: the "#" shows up.
- \`deep\` shares nothing. Use \`copy.deepcopy\` when a structure contains other mutable objects and you need a truly independent copy.`,
    `- \`same\` doosra naam hai: har badlaav dikhata hai.
- \`shallow\` ki bahar wali list apni hai, isliye nayi row nahi hai, lekin andar ki lists saanjhi hain: "#" dikhta hai.
- \`deep\` kuch bhi share nahi karta. Jab structure ke andar doosre mutable objects hon aur sach mein alag copy chahiye, to \`copy.deepcopy\` use karo.`),
  tip(`Design a class on paper first with three short lists: what it **knows** (attributes), what it **can do** (methods), and which rules must **always be true** (for example "balance never above limit"). Then write the code.`,
    `Class ko pehle kaagaz par teen chhoti lists se design karo: wo kya **jaanti** hai (attributes), kya **kar sakti** hai (methods), aur kaunse niyam **hamesha sach** hone chahiye (jaise "balance limit se upar kabhi nahi"). Phir code likho.`),
  warn(`Never write \`def __init__(self, items=[])\`. The default list is created once and shared by **all** objects. Use \`items=None\` and create a new list inside.`,
    `\`def __init__(self, items=[])\` kabhi mat likho. Default list ek hi baar banti hai aur **saare** objects use share karte hain. \`items=None\` likho aur andar nayi list banao.`),

  quiz(
    mcq('In `cart.add("pen")`, what is `self` inside the method?', '`cart.add("pen")` mein method ke andar `self` kya hai?', [['The object cart', 'Object cart'], ['The string "pen"', 'String "pen"'], ['The class itself', 'Khud class']], 0, 'self is the object the method was called on.', 'self wo object hai jis par method bulaya gaya.'),
    mcq('Software that controls a heart machine must above all be…', 'Dil ki machine chalane wala software sabse pehle hona chahiye…', [['Robust: safe even with unexpected input', 'Robust: anjaane input par bhi surakshit'], ['Colourful', 'Rangeen'], ['As short as possible', 'Jitna chhota ho sake']], 0, 'Pacemakers, aircraft autopilots and car brakes are life-critical: a crash can kill.', 'Pacemaker, hawai jahaaz ka autopilot aur car ke brakes jaan se jude hain: crash jaan le sakta hai.'),
    mcq('An app that worked only on one phone model disappeared when that phone did. Which goal was missed?', 'Ek app sirf ek phone model par chalti thi aur us phone ke saath gayab ho gayi. Kaunsa lakshya chhoot gaya?', [['Adaptability', 'Adaptability'], ['Encapsulation', 'Encapsulation'], ['Inheritance', 'Inheritance']], 0, 'Software lives long only if it can move to new conditions.', 'Software lamba tabhi jeeta hai jab naye haalat mein dhal sake.'),
    mcq('A "scroll bar" object in an editor should hide which part?', 'Editor ke "scroll bar" object ko kya chhupana chahiye?', [['How it stores and calculates its position', 'Wo apni position kaise rakhta aur ginta hai'], ['The method scroll_to(line)', 'Method scroll_to(line)'], ['The fact that it exists', 'Ye ki wo hai']], 0, 'Encapsulation: show the methods, hide the details.', 'Encapsulation: methods dikhao, details chhupao.'),
    mcq('Very deep inheritance (A ← B ← C ← … 20 levels) makes method calls slower because…', 'Bahut gehri inheritance (A ← B ← C ← … 20 levels) mein method calls dheemi hoti hain kyunki…', [['Python may have to look through many classes to find the method', 'Python ko method dhoondhne ke liye kai classes dekhni pad sakti hain'], ['Each level copies the object', 'Har level object copy karta hai'], ['Deep classes use no memory', 'Gehri classes memory nahi leti']], 0, 'The lookup walks up the chain; changes high up can also break everything below.', 'Khoj chain mein upar chalti hai; upar ka badlaav neeche sab kuch tod bhi sakta hai.'),
    mcq('Hundreds of unrelated classes all directly under one base class often means…', 'Ek hi base class ke seedhe neeche sainkdon anjaan classes ka aksar matlab…', [['Common code is repeated in many of them instead of being shared', 'Saanjha code share hone ki jagah kai classes mein dohraaya gaya hai'], ['Faster programs', 'Tez programs'], ['Python will refuse to run', 'Python chalne se mana karega']], 0, 'Middle classes could hold the shared parts once.', 'Beech ki classes saanjhe hisse ek hi baar rakh sakti thi.'),
    mcq('Class Boat(Vehicle) overrides start(). For b = Boat(), which start() does b.start() run?', 'Class Boat(Vehicle) start() ko override karti hai. b = Boat() ke liye b.start() kaunsa chalata hai?', [['The one in Boat', 'Boat wala'], ['The one in Vehicle', 'Vehicle wala'], ['Both, one after the other', 'Dono, ek ke baad ek']], 0, 'Lookup starts at the object\'s own class. Boat can call super().start() if it wants both.', 'Khoj object ki apni class se shuru hoti hai. Dono chahiye to Boat super().start() bula sakti hai.'),
    mcq('range(start, stop, step) with step > 0 has max(0, (stop − start + step − 1) // step) items. Why add step − 1?', 'step > 0 wale range(start, stop, step) mein max(0, (stop − start + step − 1) // step) items hain. step − 1 kyun jodte hain?', [['To round the division up, so a last partial step still counts', 'Division ko upar round karne ke liye, taaki aakhri adhoora step bhi gine'], ['To include stop', 'stop ko shaamil karne ke liye'], ['To avoid division by zero', 'Zero division se bachne ke liye']], 0, 'range(0, 7, 3) has 0, 3, 6: 7/3 is 2.33, rounded up is 3.', 'range(0, 7, 3) mein 0, 3, 6 hain: 7/3 = 2.33, upar round karke 3.'),
    out('class A:\n    def hi(self):\n        return "A"\nclass B(A):\n    def hi(self):\n        return "B" + super().hi()\nclass C(B):\n    pass\nprint(C().hi())', 'BA', 'C has no hi, so B\'s runs, which adds the result of A\'s.', 'C mein hi nahi hai, isliye B ka chalta hai, jo A ka result jodta hai.'),
    out('import copy\na = [[1], 2]\nb = copy.copy(a)\nb[0].append(9)\nb[1] = 5\nprint(a)', '[[1, 9], 2]', 'The inner list is shared; the outer slots are not.', 'Andar ki list saanjhi hai; bahar ke slots nahi.'),
  ),

  h('Practice: simple classes', 'Practice: saral classes'),
  cls({ name: 'Plant', en: 'Write a class `Plant(name, leaves, price)` for a nursery: a string, an integer and a float. Give it `get_name()`, `get_leaves()`, `get_price()`, and `set_name(s)`, `set_leaves(n)`, `set_price(x)`. `set_leaves` and `set_price` must raise `ValueError` for a negative value and leave the old value in place.', hi: 'Nursery ke liye class `Plant(name, leaves, price)` likho: string, integer aur float. `get_name()`, `get_leaves()`, `get_price()`, aur `set_name(s)`, `set_leaves(n)`, `set_price(x)` banao. `set_leaves` aur `set_price` negative value par `ValueError` den aur purani value rehne den.',
    starter: c`class Plant:
    def __init__(self, name, leaves, price):
        pass
`,
    sol: c`class Plant:
    def __init__(self, name, leaves, price):
        self._name = name
        self._leaves = leaves
        self._price = price

    def get_name(self):
        return self._name

    def get_leaves(self):
        return self._leaves

    def get_price(self):
        return self._price

    def set_name(self, s):
        self._name = s

    def set_leaves(self, n):
        if n < 0:
            raise ValueError("leaves cannot be negative")
        self._leaves = n

    def set_price(self, x):
        if x < 0:
            raise ValueError("price cannot be negative")
        self._price = x`,
    ops: '[[("tulsi", 40, 30.0), ("get_name",), ("set_leaves", 55), ("get_leaves",), ("set_price", -1.0), ("get_price",), ("set_name", "neem"), ("get_name",)]]',
    gen: '[("mint", R.randint(0, 90), 12.5)] + [R.choice([("get_name",), ("get_leaves",), ("get_price",), ("set_name", R.choice(["aloe", "rose"])), ("set_leaves", R.randint(-5, 50)), ("set_price", R.randint(-5, 50) * 1.0)]) for _ in range(R.randint(1, 8))]' }),
  cls({ name: 'SafeKhata', en: 'Improve the khata class. `SafeKhata(name, limit, balance=0)`: the optional third argument is an opening balance. `buy(amount)` returns True/False as before, `pay(amount)` lowers the balance, `balance()` returns it. Both `buy` and `pay` must raise `TypeError` if amount is not an `int` or `float`, and `ValueError` if it is negative.', hi: 'Khata class ko behtar karo. `SafeKhata(name, limit, balance=0)`: optional teesra argument shuruaati balance hai. `buy(amount)` pehle jaisa True/False, `pay(amount)` balance ghatata hai, `balance()` use return karta hai. `buy` aur `pay` dono `TypeError` den agar amount `int` ya `float` na ho, aur negative ho to `ValueError`.', hint: ['isinstance(amount, (int, float)) checks the type.', 'isinstance(amount, (int, float)) type jaanchta hai.'],
    starter: c`class SafeKhata:
    def __init__(self, name, limit, balance=0):
        pass

    def balance(self):
        pass

    def buy(self, amount):
        pass

    def pay(self, amount):
        pass
`,
    sol: c`class SafeKhata:
    def __init__(self, name, limit, balance=0):
        self._name, self._limit, self._balance = name, limit, balance

    def _check(self, amount):
        if not isinstance(amount, (int, float)):
            raise TypeError("amount must be a number")
        if amount < 0:
            raise ValueError("amount cannot be negative")

    def balance(self):
        return self._balance

    def buy(self, amount):
        self._check(amount)
        if self._balance + amount > self._limit:
            return False
        self._balance += amount
        return True

    def pay(self, amount):
        self._check(amount)
        self._balance -= amount`,
    ops: '[[("Asha", 100), ("buy", 60), ("buy", 50), ("pay", "20"), ("pay", -5), ("pay", 20), ("balance",)], [("Ravi", 100, 90), ("balance",), ("buy", 10), ("buy", 1)]]',
    gen: '[R.choice([("A", 50), ("B", 80, R.randint(0, 80))])] + [R.choice([("buy", R.choice([R.randint(-3, 40), "12", 2.5])), ("pay", R.choice([R.randint(-3, 40), None])), ("balance",)]) for _ in range(R.randint(1, 9))]' }),
  fn({ en: 'Several customers buy in rounds. In round r (1, 2, 3, …, `rounds`) customer i tries to add r·(i + 1) rupees to their khata. `limits[i]` is customer i\'s limit. Return the pair `(customer index, round)` of the **first** refused purchase (customers are served in order 0, 1, 2, … inside a round), or `None` if nobody is ever refused.', hi: 'Kai customers rounds mein khareedte hain. Round r (1, 2, 3, …, `rounds`) mein customer i apne khate mein r·(i + 1) rupaye jodne ki koshish karta hai. `limits[i]` customer i ki limit hai. **Pehli** mana hui khareed ki jodi `(customer index, round)` return karo (round ke andar customers 0, 1, 2, … kram se), ya kisi ko mana na ho to `None`.', sig: 'first_refused(limits, rounds)',
    sol: c`def first_refused(limits, rounds):
    owed = [0] * len(limits)
    for r in range(1, rounds + 1):
        for i, limit in enumerate(limits):
            amount = r * (i + 1)
            if owed[i] + amount > limit:
                return i, r
            owed[i] += amount
    return None`, gen: '([R.randint(5, 120) for _ in range(R.randint(1, 4))], R.randint(1, 12))', ex: ['first_refused([100, 30, 90], 10) == (1, 6)', 'first_refused([100], 3) is None'] }),

  h('Practice: operators', 'Practice: operators'),
  fn({ en: 'Write class `Vec(values)` for points with any number of coordinates. Support `u + v`, `u - v` and `-u`, each returning a **new** Vec, plus `len(u)`, `u[i]` and `u == v`. Different lengths in + or − must raise `ValueError`.', hi: 'Kitne bhi coordinates wale points ke liye class `Vec(values)` likho. `u + v`, `u - v` aur `-u` chalein, har ek **naya** Vec de, saath mein `len(u)`, `u[i]` aur `u == v`. + ya − mein alag lengths par `ValueError`.', sig: 'run(a, b)',
    ...withRun(c`class Vec:
    def __init__(self, values):
        self._c = list(values)`, c`class Vec:
    def __init__(self, values):
        self._c = list(values)

    def __len__(self):
        return len(self._c)

    def __getitem__(self, i):
        return self._c[i]

    def __eq__(self, other):
        return self._c == other._c

    def _same_length(self, other):
        if len(self) != len(other):
            raise ValueError("dimensions must agree")

    def __add__(self, other):
        self._same_length(other)
        return Vec(x + y for x, y in zip(self._c, other._c))

    def __sub__(self, other):
        self._same_length(other)
        return Vec(x - y for x, y in zip(self._c, other._c))

    def __neg__(self):
        return Vec(-x for x in self._c)`, c`def run(a, b):
    u, v = Vec(a), Vec(b)
    plus, minus, neg = u + v, u - v, -u
    same = lambda w: [w[i] for i in range(len(w))]
    return same(plus), same(minus), same(neg), u - v == -(v - u), same(u)`), gen: '(lambda n, m: (rand_list(R, n), rand_list(R, m)))(*(lambda n: (n, n if R.random() < 0.8 else n + 1))(R.randint(1, 5)))', ex: ['run([1, 2], [5, 9]) == ([6, 11], [-4, -7], [-1, -2], True, [1, 2])'] }),
  fn({ en: 'Make `Vec` friendlier: `Vec(3)` creates three zeros, while `Vec([4, 7, 5])` (or any iterable) uses those values. Adding a plain list must work on **both** sides: `v + [1, 2]` and `[1, 2] + v`.', hi: '`Vec` ko aur aasaan banao: `Vec(3)` teen zeros banata hai, jabki `Vec([4, 7, 5])` (ya koi bhi iterable) wahi values leta hai. Saadi list jodna **dono** taraf chale: `v + [1, 2]` aur `[1, 2] + v`.', sig: 'run(arg, extra)', hint: ['For [1, 2] + v Python tries list first, then v.__radd__([1, 2]).', '[1, 2] + v ke liye Python pehle list se poochta hai, phir v.__radd__([1, 2]).'],
    ...withRun(c`class Vec:
    def __init__(self, arg):
        pass`, c`class Vec:
    def __init__(self, arg):
        self._c = [0] * arg if isinstance(arg, int) else list(arg)

    def __len__(self):
        return len(self._c)

    def __getitem__(self, i):
        return self._c[i]

    def __add__(self, other):
        if len(self) != len(other):
            raise ValueError("dimensions must agree")
        return Vec([x + y for x, y in zip(self, other)])

    __radd__ = __add__            # addition gives the same result from either side`, c`def run(arg, extra):
    v = Vec(arg)
    show = lambda w: [w[i] for i in range(len(w))]
    return show(v), show(v + extra), show(extra + v), isinstance(extra + v, Vec)`), gen: '(lambda n: (R.choice([n, rand_list(R, n), tuple(rand_list(R, n))]), rand_list(R, n)))(R.randint(1, 5))', ex: ['run(3, [1, 2, 3]) == ([0, 0, 0], [1, 2, 3], [1, 2, 3], True)', 'run([4, 7], [1, 1]) == ([4, 7], [5, 8], [5, 8], True)'] }),
  fn({ en: 'Add multiplication by a number to `Vec`: both `v * 3` and `3 * v` return a new Vec with every coordinate multiplied.', hi: '`Vec` mein number se guna jodo: `v * 3` aur `3 * v` dono naya Vec den jisme har coordinate guna ho.', sig: 'run(values, k)',
    ...withRun(c`class Vec:
    def __init__(self, values):
        self._c = list(values)

    def values(self):
        return self._c[:]`, c`class Vec:
    def __init__(self, values):
        self._c = list(values)

    def values(self):
        return self._c[:]

    def __mul__(self, k):
        return Vec(k * x for x in self._c)

    def __rmul__(self, k):            # used for 3 * v
        return self * k`, c`def run(values, k):
    v = Vec(values)
    return (v * k).values(), (k * v).values(), v.values()`), gen: '(rand_list(R, R.randint(1, 5)), R.randint(-4, 9))', ex: ['run([1, 5], 3) == ([3, 15], [3, 15], [1, 5])'] }),
  fn({ en: 'Let one operator do two jobs. `u * v` for two `Vec` objects returns their **dot product** (a number: the sum of products of matching coordinates; `ValueError` if lengths differ), while `u * k` for a number returns a scaled `Vec`. Decide with `isinstance`.', hi: 'Ek operator se do kaam lo. Do `Vec` objects ke liye `u * v` unka **dot product** de (number: matching coordinates ke products ka jod; lengths alag hon to `ValueError`), jabki number ke liye `u * k` scaled `Vec` de. `isinstance` se tay karo.', sig: 'run(a, b, k)',
    ...withRun(c`class Vec:
    def __init__(self, values):
        self._c = list(values)

    def values(self):
        return self._c[:]

    def __mul__(self, other):
        pass`, c`class Vec:
    def __init__(self, values):
        self._c = list(values)

    def values(self):
        return self._c[:]

    def __mul__(self, other):
        if isinstance(other, Vec):
            if len(self._c) != len(other._c):
                raise ValueError("dimensions must agree")
            return sum(x * y for x, y in zip(self._c, other._c))
        return Vec(x * other for x in self._c)`, c`def run(a, b, k):
    u, v = Vec(a), Vec(b)
    return u * v, (u * k).values()`), gen: '(lambda n: (rand_list(R, n), rand_list(R, n if R.random() < 0.85 else n + 1), R.randint(-5, 5)))(R.randint(1, 5))', ex: ['run([1, 2, 3], [4, 5, 6], 2) == (32, [2, 4, 6])'] }),
  fn({ en: 'Write class `Playlist(songs)` with `__len__` and `__getitem__`, plus `__eq__` (same songs in the same order) and `__lt__` (dictionary-style comparison: compare song by song; if all are equal so far, the shorter playlist is smaller). Do the comparison with your own loop.', hi: 'Class `Playlist(songs)` likho jisme `__len__` aur `__getitem__` hon, saath mein `__eq__` (same songs same kram mein) aur `__lt__` (dictionary jaisa comparison: song dar song compare; ab tak sab barabar hon to chhoti playlist chhoti hai). Comparison apne loop se karo.', sig: 'run(a, b)',
    ...withRun(c`class Playlist:
    def __init__(self, songs):
        self._songs = tuple(songs)`, c`class Playlist:
    def __init__(self, songs):
        self._songs = tuple(songs)

    def __len__(self):
        return len(self._songs)

    def __getitem__(self, i):
        return self._songs[i]

    def __eq__(self, other):
        if len(self) != len(other):
            return False
        for i in range(len(self)):
            if self[i] != other[i]:
                return False
        return True

    def __lt__(self, other):
        for i in range(min(len(self), len(other))):
            if self[i] != other[i]:
                return self[i] < other[i]      # the first difference decides
        return len(self) < len(other)          # one is the beginning of the other`, c`def run(a, b):
    p, q = Playlist(a), Playlist(b)
    return p == q, p < q, q < p, len(p)`), gen: '(lambda a: R.choice([(a, a[:]), (a, a + ["z"]), (a, [R.choice("abc") for _ in range(R.randint(0, 4))])]))([R.choice("abc") for _ in range(R.randint(0, 4))])', ex: ['run(["a", "b"], ["a", "c"]) == (False, True, False, 2)', 'run(["a"], ["a", "b"]) == (False, True, False, 1)'] }),

  h('Practice: iterators and lazy ranges', 'Practice: iterators aur lazy ranges'),
  fn({ en: 'Write an iterator class `Backwards(seq)`: the first `next` gives the **last** item of the sequence, then the one before it, and so on; then `StopIteration`. Use only `len(seq)` and `seq[i]` (no copying, no `reversed`).', hi: 'Iterator class `Backwards(seq)` likho: pehla `next` sequence ka **aakhri** item de, phir usse pehle wala, aur aage; phir `StopIteration`. Sirf `len(seq)` aur `seq[i]` use karo (copy nahi, `reversed` nahi).', sig: 'run(seq)', one: true, forbid: ['reversed', '::'],
    ...withRun(c`class Backwards:
    def __init__(self, seq):
        pass

    def __next__(self):
        raise StopIteration

    def __iter__(self):
        return self`, c`class Backwards:
    def __init__(self, seq):
        self._seq = seq
        self._k = len(seq)              # next item to give is at _k - 1

    def __next__(self):
        if self._k == 0:
            raise StopIteration
        self._k -= 1
        return self._seq[self._k]

    def __iter__(self):
        return self`, c`def run(seq):
    it = Backwards(seq)
    first = next(it, "nothing")
    return first, list(it), next(it, "nothing")`), gen: 'R.choice([rand_list(R, nmax=6), rand_str(R, nmax=6)])', ex: ['run([1, 2, 3]) == (3, [2, 1], "nothing")', 'run("") == ("nothing", [], "nothing")'] }),
  cls({ name: 'Steps', en: 'Build your own lazy range. `Steps(start, stop, step)` (step may be negative, never 0) stores only those three numbers. Give it `__len__`, `__getitem__(i)` (negative indexes allowed; `IndexError` when out of range) and a **constant-time** `__contains__(v)`: no loop, just arithmetic.', hi: 'Apna lazy range banao. `Steps(start, stop, step)` (step negative ho sakta hai, 0 kabhi nahi) sirf wahi teen numbers rakhta hai. `__len__`, `__getitem__(i)` (negative indexes allowed; range se bahar `IndexError`) aur **constant-time** `__contains__(v)` do: loop nahi, sirf arithmetic.', forbid: ['range', 'for', 'while', 'list'], hint: ['v is in the range if it is a whole number of steps from start and that number is between 0 and len − 1.', 'v range mein hai agar wo start se poore steps door ho aur wo ginti 0 aur len − 1 ke beech ho.'],
    starter: c`class Steps:
    def __init__(self, start, stop, step):
        pass

    def __len__(self):
        pass

    def __getitem__(self, i):
        pass

    def __contains__(self, v):
        pass
`,
    sol: c`class Steps:
    def __init__(self, start, stop, step):
        self._start, self._step = start, step
        if step > 0:
            self._n = max(0, (stop - start + step - 1) // step)   # division rounded up
        else:
            self._n = max(0, (start - stop - step - 1) // -step)

    def __len__(self):
        return self._n

    def __getitem__(self, i):
        if i < 0:
            i += self._n
        if not 0 <= i < self._n:
            raise IndexError("index out of range")
        return self._start + i * self._step

    def __contains__(self, v):
        jump = v - self._start
        return jump % self._step == 0 and 0 <= jump // self._step < self._n`,
    ref: c`class Steps:
    def __init__(self, start, stop, step):
        self._r = range(start, stop, step)

    def __len__(self):
        return len(self._r)

    def __getitem__(self, i):
        return self._r[i]

    def __contains__(self, v):
        return v in self._r`,
    ops: '[[(8, 100, 7), ("__len__",), ("__getitem__", 0), ("__getitem__", -1), ("__contains__", 15), ("__contains__", 16), ("__getitem__", 50)], [(10, 0, -3), ("__len__",), ("__getitem__", 3), ("__contains__", 1), ("__contains__", 0)]]',
    gen: '[(R.randint(-10, 20), R.randint(-10, 20), R.choice([-4, -3, -1, 1, 2, 5]))] + [("__len__",)] + [R.choice([("__getitem__", R.randint(-6, 6)), ("__contains__", R.randint(-12, 22))]) for _ in range(8)]' }),

  h('Practice: inheritance', 'Practice: inheritance'),
  fn({ en: 'Class names and their bases are given as a dict, e.g. `{"Animal": None, "Bird": "Animal"}`, and `methods` maps a class name to the list of methods written **in that class**. Return the name of the class whose version runs when `method` is called on an object of class `cls`, or `None` if it doesn\'t exist. (You are writing dynamic dispatch by hand.)', hi: 'Class names aur unki bases dict mein hain, jaise `{"Animal": None, "Bird": "Animal"}`, aur `methods` class name se **usi class mein likhe** methods ki list deta hai. Jab class `cls` ke object par `method` bulaya jaaye to kis class ka version chalega, uska naam return karo, na ho to `None`. (Tum dynamic dispatch haath se likh rahe ho.)', sig: 'find_method(bases, methods, cls, method)',
    sol: c`def find_method(bases, methods, cls, method):
    while cls is not None:
        if method in methods.get(cls, []):
            return cls
        cls = bases[cls]                 # not here: look in the base class
    return None`, gen: '(lambda: ({"Vehicle": None, "Boat": "Vehicle", "Bus": "Vehicle", "Ferry": "Boat"}, {"Vehicle": R.sample(["start", "stop", "honk"], R.randint(0, 3)), "Boat": R.sample(["start", "sail"], R.randint(0, 2)), "Ferry": R.sample(["load", "stop"], R.randint(0, 2))}, R.choice(["Vehicle", "Boat", "Bus", "Ferry"]), R.choice(["start", "stop", "honk", "sail", "load"])))()', ex: ['find_method({"Vehicle": None, "Boat": "Vehicle"}, {"Vehicle": ["start"], "Boat": ["sail"]}, "Boat", "start") == "Vehicle"', 'find_method({"Vehicle": None}, {}, "Vehicle", "fly") is None'] }),
  fn({ en: 'The class `Series` is given. Write `AddLastTwo(first, second)`, a subclass where every value is the sum of the previous two (like Fibonacci, with any two starting values). Override `_advance` and use `super().__init__`.', hi: 'Class `Series` di hai. Subclass `AddLastTwo(first, second)` likho jisme har value pichhli do ka jod ho (Fibonacci jaisa, koi bhi do shuruaati values). `_advance` override karo aur `super().__init__` use karo.', sig: 'run(first, second, count)',
    ...withRun(SERIES + c`

class AddLastTwo(Series):
    pass`, SERIES + c`

class AddLastTwo(Series):
    def __init__(self, first, second):
        super().__init__(first)
        self._after = second             # the value that comes next

    def _advance(self):
        self._current, self._after = self._after, self._current + self._after`, c`def run(first, second, count):
    s = AddLastTwo(first, second)
    return [next(s) for _ in range(count)], isinstance(s, Series), "__next__" in AddLastTwo.__dict__`), gen: '(R.randint(0, 5), R.randint(0, 5), R.randint(1, 10))', ex: ['run(1, 3, 6)[0] == [1, 3, 4, 7, 11, 18]', 'run(2, 2, 8)[0][-1] == 42'] }),
  fn({ en: 'Another subclass of `Series`: `GapSeries(first=3, second=150)`, where every value after the first two is the **absolute difference** of the previous two.', hi: '`Series` ki ek aur subclass: `GapSeries(first=3, second=150)`, jisme pehli do ke baad har value pichhli do ka **absolute difference** ho.', sig: 'run(args, count)',
    ...withRun(SERIES + c`

class GapSeries(Series):
    pass`, SERIES + c`

class GapSeries(Series):
    def __init__(self, first=3, second=150):
        super().__init__(first)
        self._after = second

    def _advance(self):
        self._current, self._after = self._after, abs(self._current - self._after)`, c`def run(args, count):
    s = GapSeries(*args)
    return [next(s) for _ in range(count)]`), gen: '(R.choice([(), (R.randint(0, 9), R.randint(0, 60)), (R.randint(0, 9),)]), R.randint(1, 12))', ex: ['run((), 6) == [3, 150, 147, 3, 144, 141]', 'run((5, 5), 4) == [5, 5, 0, 5]'] }),
  fn({ en: 'And one more: `RootSeries(start=6561)`, where every value is the **square root** of the one before.', hi: 'Aur ek: `RootSeries(start=6561)`, jisme har value pichhli ka **square root** ho.', sig: 'run(args, count)',
    ...withRun(SERIES + c`

class RootSeries(Series):
    pass`, SERIES + c`

class RootSeries(Series):
    def __init__(self, start=6561):
        super().__init__(start)

    def _advance(self):
        self._current = self._current ** 0.5`, c`def run(args, count):
    s = RootSeries(*args)
    return [round(next(s), 6) for _ in range(count)]`), gen: '(R.choice([(), (R.randint(1, 10**6),)]), R.randint(1, 7))', ex: ['run((), 4) == [6561, 81.0, 9.0, 3.0]'] }),
  fn({ en: 'A series starts at `start` and grows by `step` (> 0) each time. How many values must be taken with `next` until one of them is **at least** `limit` (that value included)? The numbers can be as big as 2⁶³, so use arithmetic, not a loop.', hi: 'Series `start` se shuru hoti hai aur har baar `step` (> 0) badhti hai. `next` se kitni values leni hongi jab tak koi value **kam se kam** `limit` ho (wo value bhi gino)? Numbers 2⁶³ jitne bade ho sakte hain, isliye loop nahi, arithmetic use karo.', sig: 'calls_until(start, step, limit)', forbid: ['while', 'for'],
    sol: c`def calls_until(start, step, limit):
    if start >= limit:
        return 1
    jumps = (limit - start + step - 1) // step     # rounded up
    return jumps + 1                               # the first value needs no jump`, ref: c`def calls_until(start, step, limit):
    calls, v = 1, start
    while v < limit:
        v += step
        calls += 1
    return calls`, gen: '(R.randint(0, 20), R.randint(1, 9), R.randint(0, 90))', ex: ['calls_until(0, 10, 35) == 5', 'calls_until(7, 3, 7) == 1'] }),
  cls({ name: 'StrictKhata', en: 'The class `Khata` is given. Write the subclass `StrictKhata(name, limit)` for a stricter shop: a refused `buy` adds a ₹5 fine to the balance (and still returns False); from the **11th** successful or refused `buy` call of a month on, every call adds an extra ₹1; `end_month()` adds 2% interest on a positive balance, rounded with `round(..., 2)`, and restarts the call counter. Reuse the parent with `super()`.', hi: 'Class `Khata` di hai. Sakht dukaan ke liye subclass `StrictKhata(name, limit)` likho: mana hui `buy` balance mein ₹5 fine jodti hai (aur phir bhi False deti hai); mahine ki **11th** `buy` call se (chahe safal ya mana) har call par ₹1 extra judta hai; `end_month()` positive balance par 2% byaaj jodta hai, `round(..., 2)` se round karke, aur call counter dobara shuru karta hai. Parent ko `super()` se dobara use karo.',
    starter: KHATA + c`

class StrictKhata(Khata):
    pass
`,
    sol: KHATA + c`

class StrictKhata(Khata):
    def __init__(self, name, limit):
        super().__init__(name, limit)
        self._calls = 0

    def buy(self, amount):
        ok = super().buy(amount)          # the normal rule first
        if not ok:
            self._balance += 5
        self._calls += 1
        if self._calls > 10:
            self._balance += 1
        return ok

    def end_month(self):
        if self._balance > 0:
            self._balance = round(self._balance * 1.02, 2)
        self._calls = 0`,
    ops: '[[("Asha", 100), ("buy", 90), ("buy", 20), ("balance",), ("end_month",), ("balance",), ("pay", 50), ("balance",)], [("Ravi", 1000)] + [("buy", 1)] * 12 + [("balance",), ("end_month",), ("buy", 1), ("balance",)]]',
    gen: '[("C", 200)] + [R.choice([("buy", R.randint(1, 60)), ("buy", R.randint(1, 60)), ("buy", 2), ("pay", R.randint(1, 50)), ("balance",), ("end_month",)]) for _ in range(25)]' }),
  cls({ name: 'MinDueKhata', en: 'Extend the given `Khata` with a **minimum payment**. `MinDueKhata(name, limit, percent, late_fee)`: `end_month()` first checks last month: if the payments made since the previous `end_month()` are less than the minimum that was due, add `late_fee`. Then the new minimum due becomes `round(balance * percent / 100, 2)` (0 if the balance is not positive) and is returned. Nothing is due before the first `end_month()`. Change the balance only through a "protected" method `_set_balance(b)` that you add to the subclass.', hi: 'Diye gaye `Khata` mein **minimum payment** jodo. `MinDueKhata(name, limit, percent, late_fee)`: `end_month()` pehle pichhla mahina dekhta hai: agar pichhle `end_month()` ke baad ki payments us waqt ke due minimum se kam hain to `late_fee` jodo. Phir naya minimum due `round(balance * percent / 100, 2)` (balance positive na ho to 0) banta hai aur return hota hai. Pehle `end_month()` se pehle kuch due nahi. Balance sirf subclass mein jode "protected" method `_set_balance(b)` se badlo.',
    starter: KHATA + c`

class MinDueKhata(Khata):
    pass
`,
    sol: KHATA + c`

class MinDueKhata(Khata):
    def __init__(self, name, limit, percent, late_fee):
        super().__init__(name, limit)
        self._percent, self._late_fee = percent, late_fee
        self._due = 0
        self._paid = 0                       # payments since the last month end

    def _set_balance(self, b):               # one single place that changes the balance
        self._balance = b

    def pay(self, amount):
        self._set_balance(self.balance() - amount)
        self._paid += amount

    def end_month(self):
        if self._paid < self._due:
            self._set_balance(self.balance() + self._late_fee)
        self._paid = 0
        self._due = round(max(0, self.balance()) * self._percent / 100, 2)
        return self._due`,
    ops: '[[("Asha", 1000, 10, 25), ("buy", 500), ("end_month",), ("pay", 20), ("end_month",), ("balance",), ("pay", 100), ("end_month",), ("balance",)]]',
    gen: '[("D", 500, R.choice([5, 10, 20]), 30)] + [R.choice([("buy", R.randint(10, 200)), ("pay", R.randint(1, 60)), ("balance",), ("end_month",)]) for _ in range(14)]' }),
  fn({ en: 'Write an abstract base class `Shape` (module `abc`) with abstract methods `area()` and `perimeter()` and a normal method `describe()` returning `(class name, round(area, 2), round(perimeter, 2))`. Then write `Rectangle(w, h)`, `Square(side)` as a subclass of Rectangle, `Triangle(a, b, c)` using Heron\'s formula √(s(s−a)(s−b)(s−c)) with s = half the perimeter, and `Equilateral(side)` as a subclass of Triangle. The helper also checks that `Shape()` itself cannot be created.', hi: 'Abstract base class `Shape` (module `abc`) likho jisme abstract methods `area()` aur `perimeter()` hon aur ek normal method `describe()` jo `(class name, round(area, 2), round(perimeter, 2))` de. Phir `Rectangle(w, h)`, Rectangle ki subclass `Square(side)`, Heron\'s formula √(s(s−a)(s−b)(s−c)), s = aadha perimeter, se `Triangle(a, b, c)`, aur Triangle ki subclass `Equilateral(side)` likho. Helper ye bhi jaanchta hai ki khud `Shape()` nahi ban sakta.', sig: 'run(kind, sides)',
    ...withRun(c`from abc import ABC, abstractmethod


class Shape(ABC):
    pass


class Rectangle(Shape):
    pass


class Square(Rectangle):
    pass


class Triangle(Shape):
    pass


class Equilateral(Triangle):
    pass`, c`from abc import ABC, abstractmethod


class Shape(ABC):
    @abstractmethod
    def area(self):
        """Every shape must know its area."""

    @abstractmethod
    def perimeter(self):
        """Every shape must know its perimeter."""

    def describe(self):                  # works for every subclass
        return type(self).__name__, round(self.area(), 2), round(self.perimeter(), 2)


class Rectangle(Shape):
    def __init__(self, w, h):
        self._w, self._h = w, h

    def area(self):
        return self._w * self._h

    def perimeter(self):
        return 2 * (self._w + self._h)


class Square(Rectangle):
    def __init__(self, side):
        super().__init__(side, side)


class Triangle(Shape):
    def __init__(self, a, b, c):
        self._sides = (a, b, c)

    def perimeter(self):
        return sum(self._sides)

    def area(self):
        s = self.perimeter() / 2
        a, b, c = self._sides
        return (s * (s - a) * (s - b) * (s - c)) ** 0.5


class Equilateral(Triangle):
    def __init__(self, side):
        super().__init__(side, side, side)`, c`def run(kind, sides):
    try:
        Shape()
        return "Shape must be abstract"
    except TypeError:
        pass
    made = {"rectangle": Rectangle, "square": Square, "triangle": Triangle, "equilateral": Equilateral}[kind](*sides)
    return made.describe(), isinstance(made, Shape)`), gen: 'R.choice([("rectangle", (R.randint(1, 9), R.randint(1, 9))), ("square", (R.randint(1, 9),)), ("triangle", (lambda a, b: (a, b, a + b - 1))(R.randint(2, 9), R.randint(2, 9))), ("equilateral", (R.randint(1, 9),))])', ex: ['run("square", (4,)) == (("Square", 16, 16), True)', 'run("triangle", (3, 4, 5)) == (("Triangle", 6.0, 12), True)'] }),
  fn({ en: 'A polygon is given by its corner points in order. Return `(area, perimeter)`, both rounded to 2 decimals. Area by the **shoelace** rule: half of |Σ (xᵢ·yᵢ₊₁ − xᵢ₊₁·yᵢ)|, going around the corners.', hi: 'Polygon apne kone kram se deta hai. `(area, perimeter)` return karo, dono 2 decimals tak round. Area **shoelace** niyam se: |Σ (xᵢ·yᵢ₊₁ − xᵢ₊₁·yᵢ)| ka aadha, konon ke ird-gird ghoomte hue.', sig: 'polygon_measure(points)', one: true,
    sol: c`def polygon_measure(points):
    n, twice, around = len(points), 0, 0.0
    for i in range(n):
        x1, y1 = points[i]
        x2, y2 = points[(i + 1) % n]       # after the last corner comes the first
        twice += x1 * y2 - x2 * y1
        around += ((x2 - x1) ** 2 + (y2 - y1) ** 2) ** 0.5
    return round(abs(twice) / 2, 2), round(around, 2)`, gen: '[[(0, 0), (R.randint(1, 9), 0), (R.randint(1, 9), R.randint(1, 9))], [(0, 0), (6, 0), (6, 4), (3, R.randint(5, 9)), (0, 4)]][R.randint(0, 1)]', ex: ['polygon_measure([(0, 0), (4, 0), (4, 3)]) == (6.0, 12.0)', 'polygon_measure([(0, 0), (2, 0), (2, 2), (0, 2)]) == (4.0, 8.0)'] }),
  fn({ en: 'Two triangles are given by their three side lengths. They are **similar** if one is a scaled copy of the other: after sorting, all three ratios are equal. Return `True` or `False` using only integer arithmetic (compare a·y == b·x instead of dividing).', hi: 'Do triangles apni teen bhujaaon se diye hain. Wo **similar** hain agar ek doosre ki scaled copy ho: sort karne ke baad teeno ratios barabar. Sirf integer arithmetic se `True` ya `False` return karo (divide karne ki jagah a·y == b·x compare karo).', sig: 'similar_triangles(t1, t2)',
    sol: c`def similar_triangles(t1, t2):
    a, b, c = sorted(t1)
    x, y, z = sorted(t2)
    return a * y == b * x and b * z == c * y`, gen: '(lambda t, k: R.choice([(t, R.sample([k * s for s in t], 3)), (t, [3, 4, 5])]))([R.randint(5, 9) for _ in range(3)], R.randint(1, 4))', ex: ['similar_triangles([3, 4, 5], [10, 6, 8]) is True', 'similar_triangles([3, 4, 5], [5, 5, 5]) is False'] }),

  h('Practice: small simulations and tools', 'Practice: chhote simulations aur tools'),
  prog({ en: '**Differentiate a polynomial.** Read a polynomial in x such as `3x^4 - x^2 + 7x - 5` (integer coefficients, powers in decreasing order, terms separated by ` + ` or ` - `; the first term may start with `-`). Print its derivative in the same style: a coefficient 1 is not shown before x, `^1` is not written, and a zero result prints `0`. Rule: c·xⁿ becomes (c·n)·xⁿ⁻¹.', hi: '**Polynomial ka derivative.** x ka polynomial padho jaise `3x^4 - x^2 + 7x - 5` (integer coefficients, powers ghatte kram mein, terms ` + ` ya ` - ` se alag; pehla term `-` se shuru ho sakta hai). Uska derivative usi style mein print karo: x se pehle coefficient 1 nahi dikhta, `^1` nahi likhte, aur zero result `0` print karta hai. Niyam: c·xⁿ banta hai (c·n)·xⁿ⁻¹.',
    sol: c`text = input().replace(" ", "").replace("-", "+-")
terms = []                               # (coefficient, power) of the derivative
for part in text.split("+"):
    if not part:
        continue
    if "x" in part:
        left, _, right = part.partition("x")
        coef = {"": 1, "-": -1}.get(left)
        coef = int(left) if coef is None else coef
        power = int(right[1:]) if right else 1
        terms.append((coef * power, power - 1))
    # a plain number disappears

out = ""
for coef, power in terms:
    size = abs(coef)
    if power == 0:
        body = str(size)
    else:
        body = ("" if size == 1 else str(size)) + "x" + (f"^{power}" if power > 1 else "")
    if not out:
        out = ("-" if coef < 0 else "") + body
    else:
        out += (" - " if coef < 0 else " + ") + body
print(out or "0")`, inputs: ['3x^4 - x^2 + 7x - 5', '8', '-x', '5x^2 + 1'], gen: '(lambda ps: (lambda ts: (ts[0][1:] if ts[0][0] == "+" else ts[0]) + "".join(f" {t[0]} {t[1:]}" for t in ts[1:]))([R.choice("+-") + (str(R.randint(1, 9)) if p == 0 else R.choice(["", "2", "5", "9"]) + "x" + (f"^{p}" if p > 1 else "")) for p in ps]))(sorted(R.sample(range(7), R.randint(1, 4)), reverse=True))' }),
  prog({ en: '**Letter chart.** Read all lines of a text. For every letter that occurs (ignore case and everything that is not a–z), print a line `letter | ####` with one `#` per occurrence, in alphabetical order.', hi: '**Letter chart.** Text ki saari lines padho. Jo bhi letter aaye (upper/lower ek samjho, a–z ke alawa sab chhodo), uske liye line `letter | ####` print karo, har occurrence ka ek `#`, alphabetical kram mein.',
    sol: c`import sys
count = {}
for ch in sys.stdin.read().lower():
    if "a" <= ch <= "z":
        count[ch] = count.get(ch, 0) + 1
for ch in sorted(count):
    print(ch, "|", "#" * count[ch])`, inputs: ['Banana Bread', 'To be,\nor not to be!'], gen: '"\\n".join(rand_str(R, R.randint(1, 15), "abcAB ,!z") + "a" for _ in range(R.randint(1, 3)))' }),
  fn({ en: '**Message delivery simulation.** Meera writes one message every `write` minutes (at minutes write, 2·write, …), numbered 1, 2, 3, …, into her outbox. A network process runs every `carry` minutes and moves **all** messages waiting in the outbox to Kabir\'s inbox. Kabir looks every `read` minutes and reads and deletes **one** message, the oldest, if there is any. In one minute the order is: write, carry, read. Simulate minutes 1..`minutes` and return the list of `(minute, message)` that Kabir reads.', hi: '**Message delivery simulation.** Meera har `write` minute mein (minutes write, 2·write, … par) ek message likhti hai, number 1, 2, 3, …, apne outbox mein. Network process har `carry` minute chalta hai aur outbox ke **saare** messages Kabir ke inbox mein le jaata hai. Kabir har `read` minute dekhta hai aur sabse purana **ek** message, ho to, padhkar delete karta hai. Ek minute mein kram: write, carry, read. Minutes 1..`minutes` simulate karo aur Kabir jo padhta hai uski list `(minute, message)` return karo.', sig: 'deliver(write, carry, read, minutes)',
    sol: c`from collections import deque

class Meera:
    def __init__(self, every):
        self.every, self.outbox, self.count = every, [], 0

    def act(self, minute):
        if minute % self.every == 0:
            self.count += 1
            self.outbox.append(self.count)

class Network:
    def __init__(self, every, sender, receiver):
        self.every, self.sender, self.receiver = every, sender, receiver

    def act(self, minute):
        if minute % self.every == 0:
            self.receiver.inbox.extend(self.sender.outbox)
            self.sender.outbox.clear()

class Kabir:
    def __init__(self, every):
        self.every, self.inbox, self.log = every, deque(), []

    def act(self, minute):
        if minute % self.every == 0 and self.inbox:
            self.log.append((minute, self.inbox.popleft()))

def deliver(write, carry, read, minutes):
    meera, kabir = Meera(write), Kabir(read)
    actors = [meera, Network(carry, meera, kabir), kabir]
    for minute in range(1, minutes + 1):
        for a in actors:                  # every object has act(): same call, different behaviour
            a.act(minute)
    return kabir.log`, gen: '(R.randint(1, 5), R.randint(1, 6), R.randint(1, 5), R.randint(0, 30))', ex: ['deliver(2, 3, 4, 12) == [(4, 1), (8, 2), (12, 3)]', 'deliver(1, 5, 1, 6) == [(5, 1), (6, 2)]'] }),
  fn({ en: '**Pond simulation, one step.** `cells` is a row of `"D"` (duck), `"F"` (frog) or `None`. `moves[i]` is −1, 0 or +1 for cell i. Handle cells from left to right, using each animal that was there at the start of the step (skip one that has already been removed or has moved in from the left): it wants to go to i + moves[i]. If that is outside the row or the move is 0, it stays. If the target is empty, it moves. If the target holds the **same** kind, both stay and a baby of that kind appears in the first empty cell (if any). If the kinds differ, the frog disappears: a duck moving onto a frog takes its place, a frog moving onto a duck is simply removed. Return the new row.', hi: '**Talaab simulation, ek step.** `cells` `"D"` (battakh), `"F"` (mendhak) ya `None` ki row hai. `moves[i]` cell i ke liye −1, 0 ya +1 hai. Cells left se right lo, sirf un jaanwaron ko jo step ke shuru mein wahan the (jo hat chuka ya left se aaya use chhodo): wo i + moves[i] par jaana chahta hai. Wo row se bahar ho ya move 0 ho to wahin rahe. Target khaali ho to jaaye. Target mein **same** kism ho to dono wahin rahen aur us kism ka bachcha pehle khaali cell mein aaye (ho to). Kism alag ho to mendhak gayab: battakh mendhak par jaaye to uski jagah leti hai, mendhak battakh par jaaye to bas hat jaata hai. Nayi row return karo.', sig: 'pond_step(cells, moves)', hint: ['Keep a parallel list that marks animals which already acted or arrived during this step.', 'Ek saath wali list rakho jo un jaanwaron ko mark kare jo is step mein kaam kar chuke ya aaye hain.'],
    sol: c`def pond_step(cells, moves):
    row = cells[:]
    waiting = [x is not None for x in row]      # animals that still have to act in this step
    for i in range(len(row)):
        if not waiting[i]:
            continue
        waiting[i] = False
        me, j = row[i], i + moves[i]
        if j == i or not 0 <= j < len(row):
            continue
        if row[j] is None:
            row[i], row[j] = None, me
        elif row[j] == me:
            if None in row:
                k = row.index(None)
                row[k] = me                     # the baby acts from the next step on
        elif me == "D":                         # duck lands on a frog
            row[i], row[j] = None, "D"
            waiting[j] = False                  # that frog is gone
        else:                                   # frog jumps onto a duck
            row[i] = None
    return row`, gen: '(lambda n: ([R.choice(["D", "F", None, None]) for _ in range(n)], [R.choice([-1, 0, 1]) for _ in range(n)]))(R.randint(1, 8))', n: 40, ex: ['pond_step(["D", "F", None], [1, 0, 0]) == [None, "D", None]', 'pond_step(["F", "F", None], [1, 0, 0]) == ["F", "F", "F"]', 'pond_step(["F", None, "D"], [1, 0, -1]) == [None, "D", None]'] }),
  fn({ en: '**When animals meet.** Write base class `Animal(kind, female, strength)` with a method `meet(other)` that returns what happens when `self` walks into the cell of `other`: `"baby"` if they are the same kind and one is female and the other male; if they are the same kind and the same sex, `"self stays"` when self is stronger, otherwise `"other stays"` (equal strength: other stays). Different kinds are decided by the subclasses: `Tiger.meet(Deer)` returns `"self stays"`, `Deer.meet(Tiger)` returns `"other stays"`. The helper builds the animals and calls `meet`.', hi: '**Milne ke niyam.** Base class `Animal(kind, female, strength)` likho jisme method `meet(other)` bataye ki jab `self`, `other` ke cell mein jaaye to kya hota hai: same kism aur ek female, ek male ho to `"baby"`; same kism aur same sex ho to self zyada strong ho to `"self stays"`, warna `"other stays"` (barabar strength: other stays). Alag kism subclasses tay karti hain: `Tiger.meet(Deer)` `"self stays"` deta hai, `Deer.meet(Tiger)` `"other stays"`. Helper jaanwar banakar `meet` bulata hai.', sig: 'run(a, b)',
    ...withRun(c`class Animal:
    def __init__(self, female, strength):
        self.female, self.strength = female, strength

    def meet(self, other):
        pass


class Tiger(Animal):
    pass


class Deer(Animal):
    pass`, c`class Animal:
    def __init__(self, female, strength):
        self.female, self.strength = female, strength

    def meet(self, other):
        if type(self) is not type(other):
            return self.meet_other_kind(other)      # subclasses decide
        if self.female != other.female:
            return "baby"
        return "self stays" if self.strength > other.strength else "other stays"

    def meet_other_kind(self, other):
        raise NotImplementedError


class Tiger(Animal):
    def meet_other_kind(self, other):
        return "self stays"


class Deer(Animal):
    def meet_other_kind(self, other):
        return "other stays"`, c`def run(a, b):
    make = lambda spec: {"tiger": Tiger, "deer": Deer}[spec[0]](spec[1], spec[2])
    return make(a).meet(make(b))`), gen: '((R.choice(["tiger", "deer"]), R.random() < 0.5, R.randint(1, 5) / 2), (R.choice(["tiger", "deer"]), R.random() < 0.5, R.randint(1, 5) / 2))', n: 40, ex: ['run(("tiger", True, 1.0), ("deer", True, 9.0)) == "self stays"', 'run(("deer", True, 2.0), ("deer", False, 1.0)) == "baby"', 'run(("deer", True, 2.0), ("deer", True, 2.0)) == "other stays"'] }),
  cls({ name: 'Reader', en: '**E-book app.** Design it as: the shop has a catalogue, the user has a shelf, and each bought book remembers its page. `Reader(catalogue)` gets a dict title → list of pages (strings). `buy(title)` returns True, or False if the title doesn\'t exist or is already bought. `shelf()` returns the bought titles in the order of purchase. `read(title)` returns the next page of a bought book and moves its bookmark, `"THE END"` after the last page (then it starts again from page 1), and raises `KeyError` if the book was not bought.', hi: '**E-book app.** Design: dukaan ka catalogue, user ki shelf, aur har khareedi book apna page yaad rakhti hai. `Reader(catalogue)` ko dict title → pages (strings) ki list milti hai. `buy(title)` True deta hai, ya title na ho ya pehle se khareeda ho to False. `shelf()` khareede titles khareedne ke kram mein. `read(title)` khareedi book ka agla page deta hai aur bookmark aage badhata hai, aakhri page ke baad `"THE END"` (phir page 1 se dobara), aur book na khareedi ho to `KeyError`.',
    starter: c`class Reader:
    def __init__(self, catalogue):
        pass

    def buy(self, title):
        pass

    def shelf(self):
        pass

    def read(self, title):
        pass
`,
    sol: c`class Book:
    """One bought copy: the pages plus a bookmark."""

    def __init__(self, pages):
        self._pages, self._mark = pages, 0

    def next_page(self):
        if self._mark == len(self._pages):
            self._mark = 0
            return "THE END"
        page = self._pages[self._mark]
        self._mark += 1
        return page


class Reader:
    def __init__(self, catalogue):
        self._catalogue = catalogue
        self._bought = {}                  # title -> Book (dicts keep insertion order)

    def buy(self, title):
        if title not in self._catalogue or title in self._bought:
            return False
        self._bought[title] = Book(self._catalogue[title])
        return True

    def shelf(self):
        return list(self._bought)

    def read(self, title):
        return self._bought[title].next_page()     # KeyError if it was never bought`,
    ops: '[[({"Maps": ["m1", "m2"], "Birds": ["b1"]},), ("buy", "Birds"), ("buy", "Fish"), ("buy", "Birds"), ("buy", "Maps"), ("shelf",), ("read", "Maps"), ("read", "Maps"), ("read", "Maps"), ("read", "Maps"), ("read", "Fish")]]',
    gen: '[({"A": ["a1", "a2"], "B": ["b1"], "C": ["c1", "c2", "c3"]},)] + [R.choice([("buy", R.choice("ABCD")), ("read", R.choice("ABC")), ("shelf",)]) for _ in range(14)]' }),
);
